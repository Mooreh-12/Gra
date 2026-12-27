(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const zl="180",td=0,_c=1,nd=2,Vh=1,Wh=2,Jn=3,ti=0,Zt=1,St=2,ui=0,ds=1,zo=2,vc=3,xc=4,id=5,Pi=100,sd=101,rd=102,ad=103,od=104,ld=200,cd=201,hd=202,ud=203,Oo=204,ko=205,dd=206,fd=207,pd=208,md=209,gd=210,_d=211,vd=212,xd=213,Md=214,Bo=0,Ho=1,Go=2,vs=3,Vo=4,Wo=5,Xo=6,$o=7,Xh=0,yd=1,Sd=2,di=0,bd=1,wd=2,Ed=3,$h=4,Td=5,Ad=6,Rd=7,qh=300,xs=301,Ms=302,qo=303,Yo=304,Sa=306,js=1e3,Ii=1001,Zo=1002,dn=1003,Cd=1004,gr=1005,Nn=1006,La=1007,Di=1008,kn=1009,Yh=1010,Zh=1011,Qs=1012,Ol=1013,Ui=1014,Fn=1015,ur=1016,kl=1017,Bl=1018,er=1020,Jh=35902,Kh=35899,jh=1021,Qh=1022,Pn=1023,tr=1026,nr=1027,Hl=1028,Gl=1029,eu=1030,Vl=1031,Wl=1033,sa=33776,ra=33777,aa=33778,oa=33779,Jo=35840,Ko=35841,jo=35842,Qo=35843,el=36196,tl=37492,nl=37496,il=37808,sl=37809,rl=37810,al=37811,ol=37812,ll=37813,cl=37814,hl=37815,ul=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,_l=36492,vl=36494,xl=36495,Ml=36283,yl=36284,Sl=36285,bl=36286,Pd=3200,Ld=3201,tu=0,Id=1,Qn="",Vt="srgb",ys="srgb-linear",ha="linear",ht="srgb",Hi=7680,Mc=519,Dd=512,Ud=513,Nd=514,nu=515,Fd=516,zd=517,Od=518,kd=519,wl=35044,yc=35048,Sc="300 es",zn=2e3,ua=2001;class Es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bc=1234567;const $s=Math.PI/180,ir=180/Math.PI;function On(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function Xl(n,e){return(n%e+e)%e}function Bd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Hd(n,e,t){return n!==e?(t-n)/(e-n):0}function qs(n,e,t){return(1-t)*n+t*e}function Gd(n,e,t,i){return qs(n,e,1-Math.exp(-t*i))}function Vd(n,e=1){return e-Math.abs(Xl(n,e*2)-e)}function Wd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Xd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $d(n,e){return n+Math.floor(Math.random()*(e-n+1))}function qd(n,e){return n+Math.random()*(e-n)}function Yd(n){return n*(.5-Math.random())}function Zd(n){n!==void 0&&(bc=n);let e=bc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jd(n){return n*$s}function Kd(n){return n*ir}function jd(n){return(n&n-1)===0&&n!==0}function Qd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ef(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tf(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function An(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Rn={DEG2RAD:$s,RAD2DEG:ir,generateUUID:On,clamp:Ze,euclideanModulo:Xl,mapLinear:Bd,inverseLerp:Hd,lerp:qs,damp:Gd,pingpong:Vd,smoothstep:Wd,smootherstep:Xd,randInt:$d,randFloat:qd,randFloatSpread:Yd,seededRandom:Zd,degToRad:Jd,radToDeg:Kd,isPowerOfTwo:jd,ceilPowerOfTwo:Qd,floorPowerOfTwo:ef,setQuaternionFromProperEuler:tf,normalize:ot,denormalize:An};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ts{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const w=Math.sqrt(v),T=Math.atan2(w,p*b);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}const M=o*b;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ia.copy(this).projectOnVector(e),this.sub(Ia)}reflect(e){return this.sub(Ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ia=new L,wc=new Ts;class Xe{constructor(e,t,i,s,r,a,o,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],v=s[4],M=s[7],w=s[2],T=s[5],A=s[8];return r[0]=a*_+o*b+l*w,r[3]=a*m+o*v+l*T,r[6]=a*p+o*M+l*A,r[1]=c*_+h*b+u*w,r[4]=c*m+h*v+u*T,r[7]=c*p+h*M+u*A,r[2]=d*_+f*b+g*w,r[5]=d*m+f*v+g*T,r[8]=d*p+f*M+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Da.makeScale(e,t)),this}rotate(e){return this.premultiply(Da.makeRotation(-e)),this}translate(e,t){return this.premultiply(Da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Da=new Xe;function iu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nf(){const n=sr("canvas");return n.style.display="block",n}const Ec={};function rr(n){n in Ec||(Ec[n]=!0,console.warn(n))}function sf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Tc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){const n={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ys]:{primaries:e,whitePoint:i,transfer:ha,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}const st=rf();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Gi;class af{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gi===void 0&&(Gi=sr("canvas")),Gi.width=e.width,Gi.height=e.height;const s=Gi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ei(t[i]/255)*255):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let of=0;class $l{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ua(s[a].image)):r.push(Ua(s[a]))}else r=Ua(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ua(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?af.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lf=0;const Na=new L;class kt extends Es{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,i=Ii,s=Ii,r=Nn,a=Di,o=Pn,l=kn,c=kt.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=On(),this.name="",this.source=new $l(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Na).x}get height(){return this.source.getSize(Na).y}get depth(){return this.source.getSize(Na).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=qh;kt.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,i=0,s=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,M=(f+1)/2,w=(p+1)/2,T=(h+d)/4,A=(u+_)/4,y=(g+m)/4;return v>M&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=A/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=y/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=A/r,s=y/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cf extends Es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new kt(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new $l(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends cf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class su extends kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hf extends kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ki{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_r.copy(i.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),vr.subVectors(this.max,Ps),Vi.subVectors(e.a,Ps),Wi.subVectors(e.b,Ps),Xi.subVectors(e.c,Ps),ni.subVectors(Wi,Vi),ii.subVectors(Xi,Wi),_i.subVectors(Vi,Xi);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-_i.z,_i.y,ni.z,0,-ni.x,ii.z,0,-ii.x,_i.z,0,-_i.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-_i.y,_i.x,0];return!Fa(t,Vi,Wi,Xi,vr)||(t=[1,0,0,0,1,0,0,0,1],!Fa(t,Vi,Wi,Xi,vr))?!1:(xr.crossVectors(ni,ii),t=[xr.x,xr.y,xr.z],Fa(t,Vi,Wi,Xi,vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xn=[new L,new L,new L,new L,new L,new L,new L,new L],Sn=new L,_r=new ki,Vi=new L,Wi=new L,Xi=new L,ni=new L,ii=new L,_i=new L,Ps=new L,vr=new L,xr=new L,vi=new L;function Fa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vi.fromArray(n,r);const o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),h=i.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const uf=new ki,Ls=new L,za=new L;class dr{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):uf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);const t=Ls.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ls,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(za)),this.expandByPoint(Ls.copy(e.center).sub(za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const $n=new L,Oa=new L,Mr=new L,si=new L,ka=new L,yr=new L,Ba=new L;class df{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Oa.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),si.copy(this.origin).sub(Oa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=si.dot(this.direction),l=-si.dot(Mr),c=si.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oa).addScaledVector(Mr,d),f}intersectSphere(e,t){$n.subVectors(e.center,this.origin);const i=$n.dot(this.direction),s=$n.dot($n)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,i,s,r){ka.subVectors(t,e),yr.subVectors(i,e),Ba.crossVectors(ka,yr);let a=this.direction.dot(Ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,e);const l=o*this.direction.dot(yr.crossVectors(si,yr));if(l<0)return null;const c=o*this.direction.dot(ka.cross(si));if(c<0||l+c>a)return null;const h=-o*si.dot(Ba);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,g,_,m){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,_,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),a=1/$i.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,pf)}lookAt(e,t,i){const s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ri.crossVectors(i,sn),ri.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ri.crossVectors(i,sn)),ri.normalize(),Sr.crossVectors(sn,ri),s[0]=ri.x,s[4]=Sr.x,s[8]=sn.x,s[1]=ri.y,s[5]=Sr.y,s[9]=sn.y,s[2]=ri.z,s[6]=Sr.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],v=i[7],M=i[11],w=i[15],T=s[0],A=s[4],y=s[8],x=s[12],S=s[1],C=s[5],D=s[9],z=s[13],U=s[2],O=s[6],F=s[10],W=s[14],N=s[3],G=s[7],Y=s[11],$=s[15];return r[0]=a*T+o*S+l*U+c*N,r[4]=a*A+o*C+l*O+c*G,r[8]=a*y+o*D+l*F+c*Y,r[12]=a*x+o*z+l*W+c*$,r[1]=h*T+u*S+d*U+f*N,r[5]=h*A+u*C+d*O+f*G,r[9]=h*y+u*D+d*F+f*Y,r[13]=h*x+u*z+d*W+f*$,r[2]=g*T+_*S+m*U+p*N,r[6]=g*A+_*C+m*O+p*G,r[10]=g*y+_*D+m*F+p*Y,r[14]=g*x+_*z+m*W+p*$,r[3]=b*T+v*S+M*U+w*N,r[7]=b*A+v*C+M*O+w*G,r[11]=b*y+v*D+M*F+w*Y,r[15]=b*x+v*z+M*W+w*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+_*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,v=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,M=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,w=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,T=t*b+i*v+s*M+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=b*A,e[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*A,e[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*p+i*l*p)*A,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*A,e[4]=v*A,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*A,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*A,e[8]=M*A,e[9]=(g*u*r-h*_*r-g*i*f+t*_*f+h*i*p-t*u*p)*A,e[10]=(a*_*r-g*o*r+g*i*c-t*_*c-a*i*p+t*o*p)*A,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*f-t*o*f)*A,e[12]=w*A,e[13]=(h*_*s-g*u*s+g*i*d-t*_*d-h*i*m+t*u*m)*A,e[14]=(g*o*s-a*_*s-g*i*l+t*_*l+a*i*m-t*o*m)*A,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*A,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,b=l*c,v=l*h,M=l*u,w=i.x,T=i.y,A=i.z;return s[0]=(1-(_+p))*w,s[1]=(f+M)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+v)*A,s[9]=(m-b)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=$i.set(s[0],s[1],s[2]).length();const a=$i.set(s[4],s[5],s[6]).length(),o=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bn.copy(this);const c=1/r,h=1/a,u=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=zn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===zn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ua)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=zn,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===zn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ua)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const $i=new L,bn=new rt,ff=new L(0,0,0),pf=new L(1,1,1),ri=new L,Sr=new L,sn=new L,Rc=new rt,Cc=new Ts;class Bn{constructor(e=0,t=0,i=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class ru{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mf=0;const Pc=new L,qi=new Ts,qn=new rt,br=new L,Is=new L,gf=new L,_f=new Ts,Lc=new L(1,0,0),Ic=new L(0,1,0),Dc=new L(0,0,1),Uc={type:"added"},vf={type:"removed"},Yi={type:"childadded",child:null},Ha={type:"childremoved",child:null};class It extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new L,t=new Bn,i=new Ts,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Xe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(Lc,e)}rotateY(e){return this.rotateOnAxis(Ic,e)}rotateZ(e){return this.rotateOnAxis(Dc,e)}translateOnAxis(e,t){return Pc.copy(e).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lc,e)}translateY(e){return this.translateOnAxis(Ic,e)}translateZ(e){return this.translateOnAxis(Dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?br.copy(e):br.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Is,br,this.up):qn.lookAt(br,Is,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(qn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,_f,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}It.DEFAULT_UP=new L(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new L,Yn=new L,Ga=new L,Zn=new L,Zi=new L,Ji=new L,Nc=new L,Va=new L,Wa=new L,Xa=new L,$a=new Et,qa=new Et,Ya=new Et;class Mn{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wn.subVectors(e,t),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wn.subVectors(s,t),Yn.subVectors(i,t),Ga.subVectors(e,t);const a=wn.dot(wn),o=wn.dot(Yn),l=wn.dot(Ga),c=Yn.dot(Yn),h=Yn.dot(Ga),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return $a.setScalar(0),qa.setScalar(0),Ya.setScalar(0),$a.fromBufferAttribute(e,t),qa.fromBufferAttribute(e,i),Ya.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($a,r.x),a.addScaledVector(qa,r.y),a.addScaledVector(Ya,r.z),a}static isFrontFacing(e,t,i,s){return wn.subVectors(i,t),Yn.subVectors(e,t),wn.cross(Yn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),wn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Mn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Zi.subVectors(s,i),Ji.subVectors(r,i),Va.subVectors(e,i);const l=Zi.dot(Va),c=Ji.dot(Va);if(l<=0&&c<=0)return t.copy(i);Wa.subVectors(e,s);const h=Zi.dot(Wa),u=Ji.dot(Wa);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Zi,a);Xa.subVectors(e,r);const f=Zi.dot(Xa),g=Ji.dot(Xa);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ji,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Nc.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Nc,o);const p=1/(m+_+d);return a=_*p,o=d*p,t.copy(i).addScaledVector(Zi,a).addScaledVector(Ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Za(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ce{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=Xl(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Za(a,r,e+1/3),this.g=Za(a,r,e),this.b=Za(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const i=au[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return st.workingToColorSpace(Gt.copy(this),e),Math.round(Ze(Gt.r*255,0,255))*65536+Math.round(Ze(Gt.g*255,0,255))*256+Math.round(Ze(Gt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Gt.copy(this),t);const i=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Vt){st.workingToColorSpace(Gt.copy(this),e);const t=Gt.r,i=Gt.g,s=Gt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(wr);const i=qs(ai.h,wr.h,t),s=qs(ai.s,wr.s,t),r=qs(ai.l,wr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new Ce;Ce.NAMES=au;let xf=0;class As extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=On(),this.name="",this.type="Material",this.blending=ds,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=ko,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oo&&(i.blendSrc=this.blendSrc),this.blendDst!==ko&&(i.blendDst=this.blendDst),this.blendEquation!==Pi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class en extends As{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new L,Er=new ge;let Mf=0;class Bt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wl,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=An(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wl&&(e.usage=this.usage),e}}class ou extends Bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class lu extends Bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qe extends Bt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let yf=0;const mn=new rt,Ja=new It,Ki=new L,rn=new ki,Ds=new ki,zt=new L;class Pt extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?lu:ou)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return Ja.lookAt(e),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(rn.min,Ds.min),rn.expandByPoint(zt),zt.addVectors(rn.max,Ds.max),rn.expandByPoint(zt)):(rn.expandByPoint(Ds.min),rn.expandByPoint(Ds.max))}rn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zt.fromBufferAttribute(o,c),l&&(Ki.fromBufferAttribute(e,c),zt.add(Ki)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new L,l[y]=new L;const c=new L,h=new L,u=new L,d=new ge,f=new ge,g=new ge,_=new L,m=new L;function p(y,x,S){c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,y),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[y].add(_),o[x].add(_),o[S].add(_),l[y].add(m),l[x].add(m),l[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let y=0,x=b.length;y<x;++y){const S=b[y],C=S.start,D=S.count;for(let z=C,U=C+D;z<U;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const v=new L,M=new L,w=new L,T=new L;function A(y){w.fromBufferAttribute(s,y),T.copy(w);const x=o[y];v.copy(x),v.sub(w.multiplyScalar(w.dot(x))).normalize(),M.crossVectors(T,x);const C=M.dot(l[y])<0?-1:1;a.setXYZW(y,v.x,v.y,v.z,C)}for(let y=0,x=b.length;y<x;++y){const S=b[y],C=S.start,D=S.count;for(let z=C,U=C+D;z<U;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fc=new rt,xi=new df,Tr=new dr,zc=new L,Ar=new L,Rr=new L,Cr=new L,Ka=new L,Pr=new L,Oc=new L,Lr=new L;class Ye extends It{constructor(e=new Pt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ka.fromBufferAttribute(u,e),a?Pr.addScaledVector(Ka,h):Pr.addScaledVector(Ka.sub(t),h))}t.add(Pr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(Tr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Tr,zc)===null||xi.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(Fc.copy(r).invert(),xi.copy(e.ray).applyMatrix4(Fc),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,w=v;M<w;M+=3){const T=o.getX(M),A=o.getX(M+1),y=o.getX(M+2);s=Ir(this,p,e,i,c,h,u,T,A,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);s=Ir(this,a,e,i,c,h,u,b,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,w=v;M<w;M+=3){const T=M,A=M+1,y=M+2;s=Ir(this,p,e,i,c,h,u,T,A,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const b=m,v=m+1,M=m+2;s=Ir(this,a,e,i,c,h,u,b,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Sf(n,e,t,i,s,r,a,o){let l;if(e.side===Zt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ti,o),l===null)return null;Lr.copy(o),Lr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Lr);return c<t.near||c>t.far?null:{distance:c,point:Lr.clone(),object:n}}function Ir(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ar),n.getVertexPosition(l,Rr),n.getVertexPosition(c,Cr);const h=Sf(n,e,t,i,Ar,Rr,Cr,Oc);if(h){const u=new L;Mn.getBarycoord(Oc,Ar,Rr,Cr,u),s&&(h.uv=Mn.getInterpolatedAttribute(s,o,l,c,u,new ge)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,o,l,c,u,new ge)),a&&(h.normal=Mn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};Mn.getNormal(Ar,Rr,Cr,d.normal),h.face=d,h.barycoord=u}return h}class _t extends Pt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(_,m,p,b,v,M,w,T,A,y,x){const S=M/A,C=w/y,D=M/2,z=w/2,U=T/2,O=A+1,F=y+1;let W=0,N=0;const G=new L;for(let Y=0;Y<F;Y++){const $=Y*C-z;for(let B=0;B<O;B++){const j=B*S-D;G[_]=j*b,G[m]=$*v,G[p]=U,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[p]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(B/A),u.push(1-Y/y),W+=1}}for(let Y=0;Y<y;Y++)for(let $=0;$<A;$++){const B=d+$+O*Y,j=d+$+O*(Y+1),ee=d+($+1)+O*(Y+1),de=d+($+1)+O*Y;l.push(B,j,de),l.push(j,ee,de),N+=6}o.addGroup(f,N,x),f+=N,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ss(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function $t(n){const e={};for(let t=0;t<n.length;t++){const i=Ss(n[t]);for(const s in i)e[s]=i[s]}return e}function bf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const wf={clone:Ss,merge:$t};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends As{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=bf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class hu extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new L,kc=new ge,Bc=new ge;class vn extends hu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,kc,Bc),t.subVectors(Bc,kc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($s*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ji=-90,Qi=1;class Af extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(ji,Qi,e,t);s.layers=this.layers,this.add(s);const r=new vn(ji,Qi,e,t);r.layers=this.layers,this.add(r);const a=new vn(ji,Qi,e,t);a.layers=this.layers,this.add(a);const o=new vn(ji,Qi,e,t);o.layers=this.layers,this.add(o);const l=new vn(ji,Qi,e,t);l.layers=this.layers,this.add(l);const c=new vn(ji,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class uu extends kt{constructor(e=[],t=xs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rf extends Ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new uu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _t(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:ui});r.uniforms.tEquirect.value=t;const a=new Ye(s,r),o=t.minFilter;return t.minFilter===Di&&(t.minFilter=Nn),new Af(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class ke extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cf={type:"move"};class ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class ql{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new ql(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class du extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Pf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wl,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new L;class da{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=An(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new da(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class bs extends As{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let es;const Us=new L,ts=new L,ns=new L,is=new ge,Ns=new ge,fu=new rt,Dr=new L,Fs=new L,Ur=new L,Hc=new ge,Qa=new ge,Gc=new ge;class ar extends It{constructor(e=new bs){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new Pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pf(t,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new da(i,3,0,!1)),es.setAttribute("uv",new da(i,2,3,!1))}this.geometry=es,this.material=e,this.center=new ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),fu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-ns.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Nr(Dr.set(-.5,-.5,0),ns,a,ts,s,r),Nr(Fs.set(.5,-.5,0),ns,a,ts,s,r),Nr(Ur.set(.5,.5,0),ns,a,ts,s,r),Hc.set(0,0),Qa.set(1,0),Gc.set(1,1);let o=e.ray.intersectTriangle(Dr,Fs,Ur,!1,Us);if(o===null&&(Nr(Fs.set(-.5,.5,0),ns,a,ts,s,r),Qa.set(0,1),o=e.ray.intersectTriangle(Dr,Ur,Fs,!1,Us),o===null))return;const l=e.ray.origin.distanceTo(Us);l<e.near||l>e.far||t.push({distance:l,point:Us.clone(),uv:Mn.getInterpolation(Us,Dr,Fs,Ur,Hc,Qa,Gc,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Nr(n,e,t,i,s,r){is.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ns.x=r*is.x-s*is.y,Ns.y=s*is.x+r*is.y):Ns.copy(is),n.copy(e),n.x+=Ns.x,n.y+=Ns.y,n.applyMatrix4(fu)}class Lf extends kt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=dn,h=dn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vc extends Bt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ss=new rt,Wc=new rt,Fr=[],Xc=new ki,If=new rt,zs=new Ye,Os=new dr;class Yl extends Ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,If)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),Xc.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(Xc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),Os.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(i),e.ray.intersectsSphere(Os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),Wc.multiplyMatrices(i,ss),zs.matrixWorld=Wc,zs.raycast(e,Fr);for(let a=0,o=Fr.length;a<o;a++){const l=Fr[a];l.instanceId=r,l.object=this,t.push(l)}Fr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lf(new Float32Array(s*this.count),s,this.count,Hl,Fn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const eo=new L,Df=new L,Uf=new Xe;class Ri{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=eo.subVectors(i,t).cross(Df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(eo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Uf.getNormalMatrix(e),s=this.coplanarPoint(eo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new dr,Nf=new ge(.5,.5),zr=new L;class Zl{constructor(e=new Ri,t=new Ri,i=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],v=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,p-g,w-b).normalize(),s[1].setComponents(c+a,f+h,p+g,w+b).normalize(),s[2].setComponents(c+o,f+u,p+_,w+v).normalize(),s[3].setComponents(c-o,f-u,p-_,w-v).normalize(),i)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,p-m,w-M).normalize();else if(s[4].setComponents(c-l,f-d,p-m,w-M).normalize(),t===zn)s[5].setComponents(c+l,f+d,p+m,w+M).normalize();else if(t===ua)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=Nf.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(zr.x=s.normal.x>0?e.max.x:e.min.x,zr.y=s.normal.y>0?e.max.y:e.min.y,zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pu extends kt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mu extends kt{constructor(e,t,i=Ui,s,r,a,o=dn,l=dn,c,h=tr,u=1){if(h!==tr&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $l(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class gu extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Cn extends Pt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=i*2+r,_=s+1,m=new L,p=new L;for(let b=0;b<=g;b++){let v=0,M=0,w=0,T=0;if(b<=i){const x=b/i,S=x*Math.PI/2;M=-h-e*Math.cos(S),w=e*Math.sin(S),T=-e*Math.cos(S),v=x*u}else if(b<=i+r){const x=(b-i)/r;M=-h+x*t,w=e,T=0,v=u+x*d}else{const x=(b-i-r)/i,S=x*Math.PI/2;M=h+e*Math.sin(S),w=e*Math.cos(S),T=e*Math.sin(S),v=u+d+x*u}const A=Math.max(0,Math.min(1,v/f));let y=0;b===0?y=.5/s:b===g&&(y=-.5/s);for(let x=0;x<=s;x++){const S=x/s,C=S*Math.PI*2,D=Math.sin(C),z=Math.cos(C);p.x=-w*z,p.y=M,p.z=w*D,o.push(p.x,p.y,p.z),m.set(-w*z,T,w*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+y,A)}if(b>0){const x=(b-1)*_;for(let S=0;S<s;S++){const C=x+S,D=x+S+1,z=b*_+S,U=b*_+S+1;a.push(C,D,z),a.push(D,U,z)}}}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cn(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class pi extends Pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,h=new ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Yt extends Pt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=i/2;let p=0;b(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function b(){const M=new L,w=new L;let T=0;const A=(t-e)/i;for(let y=0;y<=r;y++){const x=[],S=y/r,C=S*(t-e)+e;for(let D=0;D<=s;D++){const z=D/s,U=z*l+o,O=Math.sin(U),F=Math.cos(U);w.x=C*O,w.y=-S*i+m,w.z=C*F,u.push(w.x,w.y,w.z),M.set(O,A,F).normalize(),d.push(M.x,M.y,M.z),f.push(z,1-S),x.push(g++)}_.push(x)}for(let y=0;y<s;y++)for(let x=0;x<r;x++){const S=_[x][y],C=_[x+1][y],D=_[x+1][y+1],z=_[x][y+1];(e>0||x!==0)&&(h.push(S,C,z),T+=3),(t>0||x!==r-1)&&(h.push(C,D,z),T+=3)}c.addGroup(p,T,0),p+=T}function v(M){const w=g,T=new ge,A=new L;let y=0;const x=M===!0?e:t,S=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const C=g;for(let D=0;D<=s;D++){const U=D/s*l+o,O=Math.cos(U),F=Math.sin(U);A.x=x*F,A.y=m*S,A.z=x*O,u.push(A.x,A.y,A.z),d.push(0,S,0),T.x=O*.5+.5,T.y=F*.5*S+.5,f.push(T.x,T.y),g++}for(let D=0;D<s;D++){const z=w+D,U=C+D;M===!0?h.push(U,U+1,z):h.push(U+1,U,z),y+=3}c.addGroup(p,y,M===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ps extends Yt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ps(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jl extends Pt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const v=new L,M=new L,w=new L;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],M),f(t[T+2],w),l(v,M,w,b)}function l(b,v,M,w){const T=w+1,A=[];for(let y=0;y<=T;y++){A[y]=[];const x=b.clone().lerp(M,y/T),S=v.clone().lerp(M,y/T),C=T-y;for(let D=0;D<=C;D++)D===0&&y===T?A[y][D]=x:A[y][D]=x.clone().lerp(S,D/C)}for(let y=0;y<T;y++)for(let x=0;x<2*(T-y)-1;x++){const S=Math.floor(x/2);x%2===0?(d(A[y][S+1]),d(A[y+1][S]),d(A[y][S])):(d(A[y][S+1]),d(A[y+1][S+1]),d(A[y+1][S]))}}function c(b){const v=new L;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(b),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){const b=new L;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];const M=m(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;a.push(M,1-w)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){const v=a[b+0],M=a[b+2],w=a[b+4],T=Math.max(v,M,w),A=Math.min(v,M,w);T>.9&&A<.1&&(v<.2&&(a[b+0]+=1),M<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,v){const M=b*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function g(){const b=new L,v=new L,M=new L,w=new L,T=new ge,A=new ge,y=new ge;for(let x=0,S=0;x<r.length;x+=9,S+=6){b.set(r[x+0],r[x+1],r[x+2]),v.set(r[x+3],r[x+4],r[x+5]),M.set(r[x+6],r[x+7],r[x+8]),T.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),y.set(a[S+4],a[S+5]),w.copy(b).add(v).add(M).divideScalar(3);const C=m(w);_(T,S+0,b,C),_(A,S+2,v,C),_(y,S+4,M,C)}}function _(b,v,M,w){w<0&&b.x===1&&(a[v]=b.x-1),M.x===0&&M.z===0&&(a[v]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jl(e.vertices,e.indices,e.radius,e.details)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ge:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new L,s=[],r=[],a=[],o=new L,l=new rt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Kl extends Vn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ff extends Kl{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function jl(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Or=new L,to=new jl,no=new jl,io=new jl;class Ql extends Vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Or.subVectors(s[0],s[1]).add(s[0]),c=Or);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Or.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Or),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),to.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),no.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),io.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(to.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),no.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),io.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(to.calc(l),no.calc(l),io.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $c(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function zf(n,e){const t=1-n;return t*t*e}function Of(n,e){return 2*(1-n)*n*e}function kf(n,e){return n*n*e}function Ys(n,e,t,i){return zf(n,e)+Of(n,t)+kf(n,i)}function Bf(n,e){const t=1-n;return t*t*t*e}function Hf(n,e){const t=1-n;return 3*t*t*n*e}function Gf(n,e){return 3*(1-n)*n*n*e}function Vf(n,e){return n*n*n*e}function Zs(n,e,t,i,s){return Bf(n,e)+Hf(n,t)+Gf(n,i)+Vf(n,s)}class _u extends Vn{constructor(e=new ge,t=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ge){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Zs(e,s.x,r.x,a.x,o.x),Zs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wf extends Vn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Zs(e,s.x,r.x,a.x,o.x),Zs(e,s.y,r.y,a.y,o.y),Zs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vu extends Vn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xf extends Vn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends Vn{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ys(e,s.x,r.x,a.x),Ys(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ba extends Vn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ys(e,s.x,r.x,a.x),Ys(e,s.y,r.y,a.y),Ys(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mu extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set($c(o,l.x,c.x,h.x,u.x),$c(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var El=Object.freeze({__proto__:null,ArcCurve:Ff,CatmullRomCurve3:Ql,CubicBezierCurve:_u,CubicBezierCurve3:Wf,EllipseCurve:Kl,LineCurve:vu,LineCurve3:Xf,QuadraticBezierCurve:xu,QuadraticBezierCurve3:ba,SplineCurve:Mu});class $f extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new El[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new El[s.type]().fromJSON(s))}return this}}class qc extends $f{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new vu(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new xu(this.currentPoint.clone(),new ge(e,t),new ge(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new _u(this.currentPoint.clone(),new ge(e,t),new ge(i,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Mu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new Kl(e,t,i,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class yu extends qc{constructor(e){super(e),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new qc().fromJSON(s))}return this}}function qf(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Su(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=jf(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){const f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return or(r,a,t,o,l,c,0),a}function Su(n,e,t,i,s){let r;if(s===cp(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Yc(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Yc(a/i|0,n[a],n[a+1],r);return r&&ws(r,r.next)&&(cr(r),r=r.next),r}function Fi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ws(t,t.next)||bt(t.prev,t,t.next)===0)){if(cr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function or(n,e,t,i,s,r,a){if(!n)return;!a&&r&&ip(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Zf(n,i,s,r):Yf(n)){e.push(l.i,n.i,c.i),cr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Jf(Fi(n),e),or(n,e,t,i,s,r,2)):a===2&&Kf(n,e,t,i,s,r):or(Fi(n),e,t,i,s,r,1);break}}}function Yf(n){const e=n.prev,t=n,i=n.next;if(bt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Vs(s,o,r,l,a,c,g.x,g.y)&&bt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zf(n,e,t,i){const s=n.prev,r=n,a=n.next;if(bt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),p=Tl(f,g,e,t,i),b=Tl(_,m,e,t,i);let v=n.prevZ,M=n.nextZ;for(;v&&v.z>=p&&M&&M.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Vs(o,h,l,u,c,d,v.x,v.y)&&bt(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Vs(o,h,l,u,c,d,M.x,M.y)&&bt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Vs(o,h,l,u,c,d,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Vs(o,h,l,u,c,d,M.x,M.y)&&bt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Jf(n,e){let t=n;do{const i=t.prev,s=t.next.next;!ws(i,s)&&wu(i,t,t.next,s)&&lr(i,s)&&lr(s,i)&&(e.push(i.i,t.i,s.i),cr(t),cr(t.next),t=n=s),t=t.next}while(t!==n);return Fi(t)}function Kf(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ap(a,o)){let l=Eu(a,o);a=Fi(a,a.next),l=Fi(l,l.next),or(a,e,t,i,s,r,0),or(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function jf(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Su(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(rp(c))}s.sort(Qf);for(let r=0;r<s.length;r++)t=ep(s[r],t);return t}function Qf(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function ep(n,e){const t=tp(n,e);if(!t)return e;const i=Eu(t,n);return Fi(i,i.next),Fi(t,t.next)}function tp(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(ws(n,t))return t;do{if(ws(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&bu(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);lr(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&np(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function np(n,e){return bt(n.prev,n,e.prev)<0&&bt(e.next,n,n.next)<0}function ip(n,e,t,i){let s=n;do s.z===0&&(s.z=Tl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,sp(s)}function sp(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Tl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function rp(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function bu(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Vs(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&bu(n,e,t,i,s,r,a,o)}function ap(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!op(n,e)&&(lr(n,e)&&lr(e,n)&&lp(n,e)&&(bt(n.prev,n,e.prev)||bt(n,e.prev,e))||ws(n,e)&&bt(n.prev,n,n.next)>0&&bt(e.prev,e,e.next)>0)}function bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ws(n,e){return n.x===e.x&&n.y===e.y}function wu(n,e,t,i){const s=Br(bt(n,e,t)),r=Br(bt(n,e,i)),a=Br(bt(t,i,n)),o=Br(bt(t,i,e));return!!(s!==r&&a!==o||s===0&&kr(n,t,e)||r===0&&kr(n,i,e)||a===0&&kr(t,n,i)||o===0&&kr(t,e,i))}function kr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Br(n){return n>0?1:n<0?-1:0}function op(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&wu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function lr(n,e){return bt(n.prev,n,n.next)<0?bt(n,e,n.next)>=0&&bt(n,n.prev,e)>=0:bt(n,e,n.prev)<0||bt(n,n.next,e)<0}function lp(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Eu(n,e){const t=Al(n.i,n.x,n.y),i=Al(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Yc(n,e,t,i){const s=Al(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function cr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Al(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cp(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class hp{static triangulate(e,t,i=2){return qf(e,t,i)}}class Js{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Js.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Zc(e),Jc(i,e);let a=e.length;t.forEach(Zc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Jc(i,t[l]);const o=hp.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Zc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Jc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class wa extends Jl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wa(e.radius,e.detail)}}class xt extends Pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*d-a;for(let v=0;v<c;v++){const M=v*u-r;g.push(M,-b,0),_.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const v=b+c*p,M=b+c*(p+1),w=b+1+c*(p+1),T=b+1+c*p;f.push(v,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.width,e.height,e.widthSegments,e.heightSegments)}}class yn extends Pt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,f=new L,g=new ge;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const b=p+m,v=b,M=b+i+1,w=b+i+2,T=b+1;o.push(v,M,T),o.push(M,w,T)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ec extends Pt{constructor(e=new yu([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(r,3)),this.setAttribute("uv",new Qe(a,2));function c(h){const u=s.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;Js.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const b=g[m];Js.isClockWise(b)===!0&&(g[m]=b.reverse())}const _=Js.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const b=g[m];f=f.concat(b)}for(let m=0,p=f.length;m<p;m++){const b=f[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){const b=_[m],v=b[0]+u,M=b[1]+u,w=b[2]+u;i.push(v,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return up(t,e)}static fromJSON(e,t){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];i.push(a)}return new ec(i,e.curveSegments)}}function up(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class gt extends Pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const b=[],v=p/i;let M=0;p===0&&a===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){const T=w/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+M,1-v),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){const v=h[p][b+1],M=h[p][b],w=h[p+1][b],T=h[p+1][b+1];(p!==0||a>0)&&f.push(v,M,T),(p!==i-1||l<Math.PI)&&f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fi extends Pt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;a.push(_,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ea extends Pt{constructor(e=new ba(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new L,l=new L,c=new ge;let h=new L;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function _(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),b(),p()}function m(v){h=e.getPointAt(v/t,h);const M=a.normals[v],w=a.binormals[v];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,y=Math.sin(A),x=-Math.cos(A);l.x=x*M.x+y*w.x,l.y=x*M.y+y*w.y,l.z=x*M.z+y*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){const w=(s+1)*(v-1)+(M-1),T=(s+1)*v+(M-1),A=(s+1)*v+M,y=(s+1)*(v-1)+M;g.push(w,T,y),g.push(T,A,y)}}function b(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)c.x=v/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ea(new El[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class je extends As{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fa extends je{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class dp extends As{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fp extends As{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const so={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class pp{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const mp=new pp;class tc{constructor(e){this.manager=e!==void 0?e:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}tc.DEFAULT_MATERIAL_NAME="__DEFAULT";const rs=new WeakMap;class gp extends tc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=so.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=rs.get(a);u===void 0&&(u=[],rs.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=sr("img");function l(){h(),t&&t(this);const u=rs.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}rs.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),so.remove(`image:${e}`);const d=rs.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}rs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),so.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class _p extends tc{constructor(e){super(e)}load(e,t,i,s){const r=new kt,a=new gp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class Tu extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class vp extends Tu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ro=new rt,Kc=new L,jc=new L;class xp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zl,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Kc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kc),jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jc),t.updateMatrixWorld(),ro.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ro,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Au extends hu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mp extends xp{constructor(){super(new Au(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qc extends Tu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Mp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class yp extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function eh(n,e,t,i){const s=Sp(i);switch(t){case jh:return n*e;case Hl:return n*e/s.components*s.byteLength;case Gl:return n*e/s.components*s.byteLength;case eu:return n*e*2/s.components*s.byteLength;case Vl:return n*e*2/s.components*s.byteLength;case Qh:return n*e*3/s.components*s.byteLength;case Pn:return n*e*4/s.components*s.byteLength;case Wl:return n*e*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ko:case Qo:return Math.max(n,16)*Math.max(e,8)/4;case Jo:case jo:return Math.max(n,8)*Math.max(e,8)/2;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _l:case vl:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ml:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sl:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sp(n){switch(n){case kn:case Yh:return{byteLength:1,components:1};case Qs:case Zh:case ur:return{byteLength:2,components:1};case kl:case Bl:return{byteLength:2,components:4};case Ui:case Ol:case Fn:return{byteLength:4,components:1};case Jh:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);function Ru(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function bp(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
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
#endif`,S0=`struct PhysicalMaterial {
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef OPAQUE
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,$m=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,Jm=`#define TOON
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
}`,Km=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:wp,alphahash_pars_fragment:Ep,alphamap_fragment:Tp,alphamap_pars_fragment:Ap,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Pp,aomap_pars_fragment:Lp,batching_pars_vertex:Ip,batching_vertex:Dp,begin_vertex:Up,beginnormal_vertex:Np,bsdfs:Fp,iridescence_fragment:zp,bumpmap_pars_fragment:Op,clipping_planes_fragment:kp,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Gp,color_fragment:Vp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:$p,common:qp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Jp,displacementmap_vertex:Kp,emissivemap_fragment:jp,emissivemap_pars_fragment:Qp,colorspace_fragment:e0,colorspace_pars_fragment:t0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:s0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:g0,envmap_vertex:a0,fog_vertex:o0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:d0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:_0,lights_toon_pars_fragment:v0,lights_phong_fragment:x0,lights_phong_pars_fragment:M0,lights_physical_fragment:y0,lights_physical_pars_fragment:S0,lights_fragment_begin:b0,lights_fragment_maps:w0,lights_fragment_end:E0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:C0,map_fragment:P0,map_pars_fragment:L0,map_particle_fragment:I0,map_particle_pars_fragment:D0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:N0,morphinstance_vertex:F0,morphcolor_vertex:z0,morphnormal_vertex:O0,morphtarget_pars_vertex:k0,morphtarget_vertex:B0,normal_fragment_begin:H0,normal_fragment_maps:G0,normal_pars_fragment:V0,normal_pars_vertex:W0,normal_vertex:X0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:J0,opaque_fragment:K0,packing:j0,premultiplied_alpha_fragment:Q0,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:_m,transmission_pars_fragment:vm,uv_pars_fragment:xm,uv_pars_vertex:Mm,uv_vertex:ym,worldpos_vertex:Sm,background_vert:bm,background_frag:wm,backgroundCube_vert:Em,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distanceRGBA_vert:Lm,distanceRGBA_frag:Im,equirect_vert:Dm,equirect_frag:Um,linedashed_vert:Nm,linedashed_frag:Fm,meshbasic_vert:zm,meshbasic_frag:Om,meshlambert_vert:km,meshlambert_frag:Bm,meshmatcap_vert:Hm,meshmatcap_frag:Gm,meshnormal_vert:Vm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:$m,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Zm,meshtoon_frag:Jm,points_vert:Km,points_frag:jm,shadow_vert:Qm,shadow_frag:eg,sprite_vert:tg,sprite_frag:ng},me={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Un={basic:{uniforms:$t([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:$t([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ce(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:$t([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:$t([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:$t([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ce(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:$t([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:$t([me.points,me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:$t([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:$t([me.common,me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:$t([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:$t([me.sprite,me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:$t([me.common,me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:$t([me.lights,me.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Un.physical={uniforms:$t([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Hr={r:0,b:0,g:0},yi=new Bn,ig=new rt;function sg(n,e,t,i,s,r,a){const o=new Ce(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?t:e).get(M)),M}function _(v){let M=!1;const w=g(v);w===null?p(o,l):w&&w.isColor&&(p(w,1),M=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,M){const w=g(M);w&&(w.isCubeTexture||w.mapping===Sa)?(h===void 0&&(h=new Ye(new _t(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ss(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(M.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(yi)),h.material.toneMapped=st.getTransfer(w.colorSpace)!==ht,(u!==w||d!==w.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ye(new xt(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ss(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=st.getTransfer(w.colorSpace)!==ht,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,M){v.getRGB(Hr,cu(n)),i.buffers.color.setClear(Hr.r,Hr.g,Hr.b,M,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:_,addToRenderList:m,dispose:b}}function rg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(S,C,D,z,U){let O=!1;const F=u(z,D,C);r!==F&&(r=F,c(r.object)),O=f(S,z,D,U),O&&g(S,z,D,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(S,C,D,z),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,C,D){const z=D.wireframe===!0;let U=i[S.id];U===void 0&&(U={},i[S.id]=U);let O=U[C.id];O===void 0&&(O={},U[C.id]=O);let F=O[z];return F===void 0&&(F=d(l()),O[z]=F),F}function d(S){const C=[],D=[],z=[];for(let U=0;U<t;U++)C[U]=0,D[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,C,D,z){const U=r.attributes,O=C.attributes;let F=0;const W=D.getAttributes();for(const N in W)if(W[N].location>=0){const Y=U[N];let $=O[N];if($===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),Y===void 0||Y.attribute!==$||$&&Y.data!==$.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function g(S,C,D,z){const U={},O=C.attributes;let F=0;const W=D.getAttributes();for(const N in W)if(W[N].location>=0){let Y=O[N];Y===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));const $={};$.attribute=Y,Y&&Y.data&&($.data=Y.data),U[N]=$,F++}r.attributes=U,r.attributesNum=F,r.index=z}function _(){const S=r.newAttributes;for(let C=0,D=S.length;C<D;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const D=r.newAttributes,z=r.enabledAttributes,U=r.attributeDivisors;D[S]=1,z[S]===0&&(n.enableVertexAttribArray(S),z[S]=1),U[S]!==C&&(n.vertexAttribDivisor(S,C),U[S]=C)}function b(){const S=r.newAttributes,C=r.enabledAttributes;for(let D=0,z=C.length;D<z;D++)C[D]!==S[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function v(S,C,D,z,U,O,F){F===!0?n.vertexAttribIPointer(S,C,D,U,O):n.vertexAttribPointer(S,C,D,z,U,O)}function M(S,C,D,z){_();const U=z.attributes,O=D.getAttributes(),F=C.defaultAttributeValues;for(const W in O){const N=O[W];if(N.location>=0){let G=U[W];if(G===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){const Y=G.normalized,$=G.itemSize,B=e.get(G);if(B===void 0)continue;const j=B.buffer,ee=B.type,de=B.bytesPerElement,H=ee===n.INT||ee===n.UNSIGNED_INT||G.gpuType===Ol;if(G.isInterleavedBufferAttribute){const K=G.data,ne=K.stride,ce=G.offset;if(K.isInstancedInterleavedBuffer){for(let he=0;he<N.locationSize;he++)p(N.location+he,K.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<N.locationSize;he++)m(N.location+he);n.bindBuffer(n.ARRAY_BUFFER,j);for(let he=0;he<N.locationSize;he++)v(N.location+he,$/N.locationSize,ee,Y,ne*de,(ce+$/N.locationSize*he)*de,H)}else{if(G.isInstancedBufferAttribute){for(let K=0;K<N.locationSize;K++)p(N.location+K,G.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let K=0;K<N.locationSize;K++)m(N.location+K);n.bindBuffer(n.ARRAY_BUFFER,j);for(let K=0;K<N.locationSize;K++)v(N.location+K,$/N.locationSize,ee,Y,$*de,$/N.locationSize*K*de,H)}}else if(F!==void 0){const Y=F[W];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(N.location,Y);break;case 3:n.vertexAttrib3fv(N.location,Y);break;case 4:n.vertexAttrib4fv(N.location,Y);break;default:n.vertexAttrib1fv(N.location,Y)}}}}b()}function w(){y();for(const S in i){const C=i[S];for(const D in C){const z=C[D];for(const U in z)h(z[U].object),delete z[U];delete C[D]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const C=i[S.id];for(const D in C){const z=C[D];for(const U in z)h(z[U].object),delete z[U];delete C[D]}delete i[S.id]}function A(S){for(const C in i){const D=i[C];if(D[S.id]===void 0)continue;const z=D[S.id];for(const U in z)h(z[U].object),delete z[U];delete D[S.id]}}function y(){x(),a=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function ag(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function og(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Pn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const y=A===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!y)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:w,maxSamples:T}}function lg(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Ri,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:i,v=b*4;let M=p.clippingState||null;l.value=M,M=h(g,d,v,f);for(let w=0;w!==v;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=f;v!==_;++v,M+=4)a.copy(u[v]).applyMatrix4(b,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function cg(n){let e=new WeakMap;function t(a,o){return o===qo?a.mapping=xs:o===Yo&&(a.mapping=Ms),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===qo||o===Yo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Rf(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const us=4,th=[.125,.215,.35,.446,.526,.582],Li=20,ao=new Au,nh=new Ce;let oo=null,lo=0,co=0,ho=!1;const Ci=(1+Math.sqrt(5))/2,as=1/Ci,ih=[new L(-Ci,as,0),new L(Ci,as,0),new L(-as,0,Ci),new L(as,0,Ci),new L(0,Ci,-as),new L(0,Ci,as),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],hg=new L;class Rl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=hg}=r;oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(oo,lo,co),this._renderer.xr.enabled=ho,e.scissorTest=!1,Gr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:ur,format:Pn,colorSpace:ys,depthBuffer:!1},s=sh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sh(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(r)),this._blurMaterial=dg(r,e,t)}return s}_compileMaterial(e){const t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,ao)}_sceneToCubeUV(e,t,i,s,r){const l=new vn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(nh),u.toneMapping=di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new en({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),m=new Ye(new _t,_);let p=!1;const b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,p=!0):(_.color.copy(nh),p=!0);for(let v=0;v<6;v++){const M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));const w=this._cubeSize;Gr(s,M*w,v>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===xs||e.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ye(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Gr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ao)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ih[(s-r-1)%ih.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ye(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Li-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);const p=[];let b=0;for(let A=0;A<Li;++A){const y=A/_,x=Math.exp(-y*y/2);p.push(x),A===0?b+=x:A<m&&(b+=2*x)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;const M=this._sizeLods[s],w=3*M*(s>v-us?s-v+us:0),T=4*(this._cubeSize-M);Gr(t,w,T,3*M,2*M),l.setRenderTarget(t),l.render(u,ao)}}function ug(n){const e=[],t=[],i=[];let s=n;const r=n-us+1+th.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-us?l=th[a-n+us-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),v=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,y=T>2?0:-1,x=[A,y,0,A+2/3,y,0,A+2/3,y+1,0,A,y,0,A+2/3,y+1,0,A,y+1,0];b.set(x,_*g*T),v.set(d,m*g*T);const S=[T,T,T,T,T,T];M.set(S,p*g*T)}const w=new Pt;w.setAttribute("position",new Bt(b,_)),w.setAttribute("uv",new Bt(v,m)),w.setAttribute("faceIndex",new Bt(M,p)),e.push(w),s>us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function sh(n,e,t){const i=new Ni(n,e,t);return i.texture.mapping=Sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function dg(n,e,t){const i=new Float32Array(Li),s=new L(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function rh(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function ah(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function fg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===qo||l===Yo,h=l===xs||l===Ms;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Rl(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Rl(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function pg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function mg(n,e,t,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],n.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let v=0,M=b.length;v<M;v+=3){const w=b[v+0],T=b[v+1],A=b[v+2];d.push(w,T,T,A,A,w)}}else if(g!==void 0){const b=g.array;_=g.version;for(let v=0,M=b.length/3-1;v<M;v+=3){const w=v+0,T=v+1,A=v+2;d.push(w,T,T,A,A,w)}}else return;const m=new(iu(d)?lu:ou)(d,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function gg(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _g(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function vg(n,e,t){const i=new WeakMap,s=new Et;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let S=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let w=o.attributes.position.count*M,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const A=new Float32Array(w*T*4*u),y=new su(A,w,T,u);y.type=Fn,y.needsUpdate=!0;const x=M*4;for(let C=0;C<u;C++){const D=p[C],z=b[C],U=v[C],O=w*T*4*C;for(let F=0;F<D.count;F++){const W=F*x;g===!0&&(s.fromBufferAttribute(D,F),A[O+W+0]=s.x,A[O+W+1]=s.y,A[O+W+2]=s.z,A[O+W+3]=0),_===!0&&(s.fromBufferAttribute(z,F),A[O+W+4]=s.x,A[O+W+5]=s.y,A[O+W+6]=s.z,A[O+W+7]=0),m===!0&&(s.fromBufferAttribute(U,F),A[O+W+8]=s.x,A[O+W+9]=s.y,A[O+W+10]=s.z,A[O+W+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new ge(w,T)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function xg(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Cu=new kt,oh=new mu(1,1),Pu=new su,Lu=new hf,Iu=new uu,lh=[],ch=[],hh=new Float32Array(16),uh=new Float32Array(9),dh=new Float32Array(4);function Rs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=lh[s];if(r===void 0&&(r=new Float32Array(s),lh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ta(n,e){let t=ch[e];t===void 0&&(t=new Int32Array(e),ch[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function wg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;dh.set(i),n.uniformMatrix2fv(this.addr,!1,dh),Ut(t,i)}}function Eg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;uh.set(i),n.uniformMatrix3fv(this.addr,!1,uh),Ut(t,i)}}function Tg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;hh.set(i),n.uniformMatrix4fv(this.addr,!1,hh),Ut(t,i)}}function Ag(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function Cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function Pg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function Lg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ig(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function Dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function Ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function Ng(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(oh.compareFunction=nu,r=oh):r=Cu,t.setTexture2D(e||r,s)}function Fg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Lu,s)}function zg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Iu,s)}function Og(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pu,s)}function kg(n){switch(n){case 5126:return Mg;case 35664:return yg;case 35665:return Sg;case 35666:return bg;case 35674:return wg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Ig;case 36295:return Dg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Og}}function Bg(n,e){n.uniform1fv(this.addr,e)}function Hg(n,e){const t=Rs(e,this.size,2);n.uniform2fv(this.addr,t)}function Gg(n,e){const t=Rs(e,this.size,3);n.uniform3fv(this.addr,t)}function Vg(n,e){const t=Rs(e,this.size,4);n.uniform4fv(this.addr,t)}function Wg(n,e){const t=Rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xg(n,e){const t=Rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $g(n,e){const t=Rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qg(n,e){n.uniform1iv(this.addr,e)}function Yg(n,e){n.uniform2iv(this.addr,e)}function Zg(n,e){n.uniform3iv(this.addr,e)}function Jg(n,e){n.uniform4iv(this.addr,e)}function Kg(n,e){n.uniform1uiv(this.addr,e)}function jg(n,e){n.uniform2uiv(this.addr,e)}function Qg(n,e){n.uniform3uiv(this.addr,e)}function e_(n,e){n.uniform4uiv(this.addr,e)}function t_(n,e,t){const i=this.cache,s=e.length,r=Ta(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Cu,r[a])}function n_(n,e,t){const i=this.cache,s=e.length,r=Ta(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lu,r[a])}function i_(n,e,t){const i=this.cache,s=e.length,r=Ta(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Iu,r[a])}function s_(n,e,t){const i=this.cache,s=e.length,r=Ta(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pu,r[a])}function r_(n){switch(n){case 5126:return Bg;case 35664:return Hg;case 35665:return Gg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return $g;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Kg;case 36294:return jg;case 36295:return Qg;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}class a_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kg(t.type)}}class o_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r_(t.type)}}class l_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const uo=/(\w+)(\])?(\[|\.)?/g;function fh(n,e){n.seq.push(e),n.map[e.id]=e}function c_(n,e,t){const i=n.name,s=i.length;for(uo.lastIndex=0;;){const r=uo.exec(i),a=uo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fh(t,c===void 0?new a_(o,n,e):new o_(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new l_(o),fh(t,u)),t=u}}}class la{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);c_(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function ph(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const h_=37297;let u_=0;function d_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const mh=new Xe;function f_(n){st._getMatrix(mh,st.workingColorSpace,n);const e=`mat3( ${mh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case ha:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+d_(n.getShaderSource(e),o)}else return r}function p_(n,e){const t=f_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function m_(n,e){let t;switch(e){case bd:t="Linear";break;case wd:t="Reinhard";break;case Ed:t="Cineon";break;case $h:t="ACESFilmic";break;case Ad:t="AgX";break;case Rd:t="Neutral";break;case Td:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vr=new L;function g_(){st.getLuminanceCoefficients(Vr);const n=Vr.x.toFixed(4),e=Vr.y.toFixed(4),t=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function v_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function x_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ws(n){return n!==""}function _h(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(n){return n.replace(M_,S_)}const y_=new Map;function S_(n,e){let t=qe[e];if(t===void 0){const i=y_.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Cl(t)}const b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(n){return n.replace(b_,w_)}function w_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function E_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function T_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xs:case Ms:e="ENVMAP_TYPE_CUBE";break;case Sa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function A_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ms&&(e="ENVMAP_MODE_REFRACTION"),e}function R_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xh:e="ENVMAP_BLENDING_MULTIPLY";break;case yd:e="ENVMAP_BLENDING_MIX";break;case Sd:e="ENVMAP_BLENDING_ADD";break}return e}function C_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function P_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=E_(t),c=T_(t),h=A_(t),u=R_(t),d=C_(t),f=__(t),g=v_(r),_=s.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(m=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?qe.tonemapping_pars_fragment:"",t.toneMapping!==di?m_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,p_("linearToOutputTexel",t.outputColorSpace),g_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),a=Cl(a),a=_h(a,t),a=vh(a,t),o=Cl(o),o=_h(o,t),o=vh(o,t),a=xh(a),o=xh(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=b+m+a,M=b+p+o,w=ph(s,s.VERTEX_SHADER,v),T=ph(s,s.FRAGMENT_SHADER,M);s.attachShader(_,w),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(T)||"",O=D.trim(),F=z.trim(),W=U.trim();let N=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,T);else{const Y=gh(s,w,"vertex"),$=gh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+Y+`
`+$)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||W==="")&&(G=!1);G&&(C.diagnostics={runnable:N,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(w),s.deleteShader(T),y=new la(s,_),x=x_(s,_)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,h_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}let L_=0;class I_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new D_(e),t.set(e,i)),i}}class D_{constructor(e){this.id=L_++,this.code=e,this.usedTimes=0}}function U_(n,e,t,i,s,r,a){const o=new ru,l=new I_,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,C,D,z){const U=D.fog,O=z.geometry,F=x.isMeshStandardMaterial?D.environment:null,W=(x.isMeshStandardMaterial?t:e).get(x.envMap||F),N=W&&W.mapping===Sa?W.image.height:null,G=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const Y=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,$=Y!==void 0?Y.length:0;let B=0;O.morphAttributes.position!==void 0&&(B=1),O.morphAttributes.normal!==void 0&&(B=2),O.morphAttributes.color!==void 0&&(B=3);let j,ee,de,H;if(G){const at=Un[G];j=at.vertexShader,ee=at.fragmentShader}else j=x.vertexShader,ee=x.fragmentShader,l.update(x),de=l.getVertexShaderID(x),H=l.getFragmentShaderID(x);const K=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),ce=z.isInstancedMesh===!0,he=z.isBatchedMesh===!0,Ue=!!x.map,Je=!!x.matcap,I=!!W,et=!!x.aoMap,ze=!!x.lightMap,Pe=!!x.bumpMap,ye=!!x.normalMap,dt=!!x.displacementMap,we=!!x.emissiveMap,$e=!!x.metalnessMap,Ft=!!x.roughnessMap,Tt=x.anisotropy>0,P=x.clearcoat>0,E=x.dispersion>0,q=x.iridescence>0,te=x.sheen>0,se=x.transmission>0,Q=Tt&&!!x.anisotropyMap,Ne=P&&!!x.clearcoatMap,ue=P&&!!x.clearcoatNormalMap,Le=P&&!!x.clearcoatRoughnessMap,Ie=q&&!!x.iridescenceMap,oe=q&&!!x.iridescenceThicknessMap,xe=te&&!!x.sheenColorMap,He=te&&!!x.sheenRoughnessMap,De=!!x.specularMap,_e=!!x.specularColorMap,We=!!x.specularIntensityMap,k=se&&!!x.transmissionMap,le=se&&!!x.thicknessMap,fe=!!x.gradientMap,Ee=!!x.alphaMap,re=x.alphaTest>0,ie=!!x.alphaHash,Ae=!!x.extensions;let Ve=di;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ve=n.toneMapping);const ft={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:j,fragmentShader:ee,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:he,batchingColor:he&&z._colorsTexture!==null,instancing:ce,instancingColor:ce&&z.instanceColor!==null,instancingMorph:ce&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ys,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:Je,envMap:I,envMapMode:I&&W.mapping,envMapCubeUVHeight:N,aoMap:et,lightMap:ze,bumpMap:Pe,normalMap:ye,displacementMap:d&&dt,emissiveMap:we,normalMapObjectSpace:ye&&x.normalMapType===Id,normalMapTangentSpace:ye&&x.normalMapType===tu,metalnessMap:$e,roughnessMap:Ft,anisotropy:Tt,anisotropyMap:Q,clearcoat:P,clearcoatMap:Ne,clearcoatNormalMap:ue,clearcoatRoughnessMap:Le,dispersion:E,iridescence:q,iridescenceMap:Ie,iridescenceThicknessMap:oe,sheen:te,sheenColorMap:xe,sheenRoughnessMap:He,specularMap:De,specularColorMap:_e,specularIntensityMap:We,transmission:se,transmissionMap:k,thicknessMap:le,gradientMap:fe,opaque:x.transparent===!1&&x.blending===ds&&x.alphaToCoverage===!1,alphaMap:Ee,alphaTest:re,alphaHash:ie,combine:x.combine,mapUv:Ue&&_(x.map.channel),aoMapUv:et&&_(x.aoMap.channel),lightMapUv:ze&&_(x.lightMap.channel),bumpMapUv:Pe&&_(x.bumpMap.channel),normalMapUv:ye&&_(x.normalMap.channel),displacementMapUv:dt&&_(x.displacementMap.channel),emissiveMapUv:we&&_(x.emissiveMap.channel),metalnessMapUv:$e&&_(x.metalnessMap.channel),roughnessMapUv:Ft&&_(x.roughnessMap.channel),anisotropyMapUv:Q&&_(x.anisotropyMap.channel),clearcoatMapUv:Ne&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:He&&_(x.sheenRoughnessMap.channel),specularMapUv:De&&_(x.specularMap.channel),specularColorMapUv:_e&&_(x.specularColorMap.channel),specularIntensityMapUv:We&&_(x.specularIntensityMap.channel),transmissionMapUv:k&&_(x.transmissionMap.channel),thicknessMapUv:le&&_(x.thicknessMap.channel),alphaMapUv:Ee&&_(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||Tt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(Ue||Ee),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:B,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===ht,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===St,flipSided:x.side===Zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ae&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&x.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function p(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(b(S,x),v(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function b(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function v(x,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){const S=g[x.type];let C;if(S){const D=Un[S];C=wf.clone(D.uniforms)}else C=x.uniforms;return C}function w(x,S){let C;for(let D=0,z=h.length;D<z;D++){const U=h[D];if(U.cacheKey===S){C=U,++C.usedTimes;break}}return C===void 0&&(C=new P_(n,S,x,r),h.push(C)),C}function T(x){if(--x.usedTimes===0){const S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),x.destroy()}}function A(x){l.remove(x)}function y(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:y}}function N_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function F_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function yh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,g,_,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||F_),i.length>1&&i.sort(d||yh),s.length>1&&s.sort(d||yh)}function h(){for(let u=e,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function z_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Sh,n.set(i,[a])):s>=r.length?(a=new Sh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function O_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ce};break;case"SpotLight":t={position:new L,direction:new L,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function k_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let B_=0;function H_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function G_(n){const e=new O_,t=k_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const s=new L,r=new rt,a=new rt;function o(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,v=0,M=0,w=0,T=0,A=0;c.sort(H_);for(let x=0,S=c.length;x<S;x++){const C=c[x],D=C.color,z=C.intensity,U=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*z,u+=D.g*z,d+=D.b*z;else if(C.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(C.sh.coefficients[F],z);A++}else if(C.isDirectionalLight){const F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,N=t.get(C);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,i.directionalShadow[f]=N,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=C.shadow.matrix,b++}i.directional[f]=F,f++}else if(C.isSpotLight){const F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(D).multiplyScalar(z),F.distance=U,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,i.spot[_]=F;const W=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,W.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[_]=W.matrix,C.castShadow){const N=t.get(C);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,i.spotShadow[_]=N,i.spotShadowMap[_]=O,M++}_++}else if(C.isRectAreaLight){const F=e.get(C);F.color.copy(D).multiplyScalar(z),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=F,m++}else if(C.isPointLight){const F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){const W=C.shadow,N=t.get(C);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,N.shadowCameraNear=W.camera.near,N.shadowCameraFar=W.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=F,g++}else if(C.isHemisphereLight){const F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(z),F.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const y=i.hash;(y.directionalLength!==f||y.pointLength!==g||y.spotLength!==_||y.rectAreaLength!==m||y.hemiLength!==p||y.numDirectionalShadows!==b||y.numPointShadows!==v||y.numSpotShadows!==M||y.numSpotMaps!==w||y.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=M+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,y.directionalLength=f,y.pointLength=g,y.spotLength=_,y.rectAreaLength=m,y.hemiLength=p,y.numDirectionalShadows=b,y.numPointShadows=v,y.numSpotShadows=M,y.numSpotMaps=w,y.numLightProbes=A,i.version=B_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const v=c[p];if(v.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(v.isSpotLight){const M=i.spot[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function bh(n){const e=new G_(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function V_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new bh(n),e.set(s,[o])):r>=a.length?(o=new bh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`;function $_(n,e,t){let i=new Zl;const s=new ge,r=new ge,a=new Et,o=new dp({depthPacking:Ld}),l=new fp,c={},h=t.maxTextureSize,u={[ti]:Zt,[Zt]:ti,[St]:St},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Pt;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ye(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vh;let p=this.type;this.render=function(T,A,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const x=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ui),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=p!==Jn&&this.type===Jn,U=p===Jn&&this.type!==Jn;for(let O=0,F=T.length;O<F;O++){const W=T[O],N=W.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const G=N.getFrameExtents();if(s.multiply(G),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,N.mapSize.y=r.y)),N.map===null||z===!0||U===!0){const $=this.type!==Jn?{minFilter:dn,magFilter:dn}:{};N.map!==null&&N.map.dispose(),N.map=new Ni(s.x,s.y,$),N.map.texture.name=W.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();const Y=N.getViewportCount();for(let $=0;$<Y;$++){const B=N.getViewport($);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),D.viewport(a),N.updateMatrices(W,$),i=N.getFrustum(),M(A,y,N.camera,W,this.type)}N.isPointLightShadow!==!0&&this.type===Jn&&b(N,y),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,S,C)};function b(T,A){const y=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ni(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,y,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,y,f,_,null)}function v(T,A,y,x){let S=null;const C=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)S=C;else if(S=y.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const D=S.uuid,z=A.uuid;let U=c[D];U===void 0&&(U={},c[D]=U);let O=U[z];O===void 0&&(O=S.clone(),U[z]=O,A.addEventListener("dispose",w)),S=O}if(S.visible=A.visible,S.wireframe=A.wireframe,x===Jn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=n.properties.get(S);D.light=y}return S}function M(T,A,y,x,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Jn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);const z=e.update(T),U=T.material;if(Array.isArray(U)){const O=z.groups;for(let F=0,W=O.length;F<W;F++){const N=O[F],G=U[N.materialIndex];if(G&&G.visible){const Y=v(T,G,x,S);T.onBeforeShadow(n,T,A,y,z,Y,N),n.renderBufferDirect(y,null,z,Y,T,N),T.onAfterShadow(n,T,A,y,z,Y,N)}}}else if(U.visible){const O=v(T,U,x,S);T.onBeforeShadow(n,T,A,y,z,O,null),n.renderBufferDirect(y,null,z,O,T,null),T.onAfterShadow(n,T,A,y,z,O,null)}}const D=T.children;for(let z=0,U=D.length;z<U;z++)M(D[z],A,y,x,S)}function w(T){T.target.removeEventListener("dispose",w);for(const y in c){const x=c[y],S=T.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}const q_={[Bo]:Ho,[Go]:Xo,[Vo]:$o,[vs]:Wo,[Ho]:Bo,[Xo]:Go,[$o]:Vo,[Wo]:vs};function Y_(n,e){function t(){let k=!1;const le=new Et;let fe=null;const Ee=new Et(0,0,0,0);return{setMask:function(re){fe!==re&&!k&&(n.colorMask(re,re,re,re),fe=re)},setLocked:function(re){k=re},setClear:function(re,ie,Ae,Ve,ft){ft===!0&&(re*=Ve,ie*=Ve,Ae*=Ve),le.set(re,ie,Ae,Ve),Ee.equals(le)===!1&&(n.clearColor(re,ie,Ae,Ve),Ee.copy(le))},reset:function(){k=!1,fe=null,Ee.set(-1,0,0,0)}}}function i(){let k=!1,le=!1,fe=null,Ee=null,re=null;return{setReversed:function(ie){if(le!==ie){const Ae=e.get("EXT_clip_control");ie?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),le=ie;const Ve=re;re=null,this.setClear(Ve)}},getReversed:function(){return le},setTest:function(ie){ie?K(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(ie){fe!==ie&&!k&&(n.depthMask(ie),fe=ie)},setFunc:function(ie){if(le&&(ie=q_[ie]),Ee!==ie){switch(ie){case Bo:n.depthFunc(n.NEVER);break;case Ho:n.depthFunc(n.ALWAYS);break;case Go:n.depthFunc(n.LESS);break;case vs:n.depthFunc(n.LEQUAL);break;case Vo:n.depthFunc(n.EQUAL);break;case Wo:n.depthFunc(n.GEQUAL);break;case Xo:n.depthFunc(n.GREATER);break;case $o:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=ie}},setLocked:function(ie){k=ie},setClear:function(ie){re!==ie&&(le&&(ie=1-ie),n.clearDepth(ie),re=ie)},reset:function(){k=!1,fe=null,Ee=null,re=null,le=!1}}}function s(){let k=!1,le=null,fe=null,Ee=null,re=null,ie=null,Ae=null,Ve=null,ft=null;return{setTest:function(at){k||(at?K(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(at){le!==at&&!k&&(n.stencilMask(at),le=at)},setFunc:function(at,Wn,In){(fe!==at||Ee!==Wn||re!==In)&&(n.stencilFunc(at,Wn,In),fe=at,Ee=Wn,re=In)},setOp:function(at,Wn,In){(ie!==at||Ae!==Wn||Ve!==In)&&(n.stencilOp(at,Wn,In),ie=at,Ae=Wn,Ve=In)},setLocked:function(at){k=at},setClear:function(at){ft!==at&&(n.clearStencil(at),ft=at)},reset:function(){k=!1,le=null,fe=null,Ee=null,re=null,ie=null,Ae=null,Ve=null,ft=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,v=null,M=null,w=null,T=null,A=new Ce(0,0,0),y=0,x=!1,S=null,C=null,D=null,z=null,U=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,W=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=W>=1):N.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=W>=2);let G=null,Y={};const $=n.getParameter(n.SCISSOR_BOX),B=n.getParameter(n.VIEWPORT),j=new Et().fromArray($),ee=new Et().fromArray(B);function de(k,le,fe,Ee){const re=new Uint8Array(4),ie=n.createTexture();n.bindTexture(k,ie),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<fe;Ae++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(le+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ie}const H={};H[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc(vs),Pe(!1),ye(_c),K(n.CULL_FACE),et(ui);function K(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function ne(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function ce(k,le){return u[k]!==le?(n.bindFramebuffer(k,le),u[k]=le,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=le),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=le),!0):!1}function he(k,le){let fe=f,Ee=!1;if(k){fe=d.get(le),fe===void 0&&(fe=[],d.set(le,fe));const re=k.textures;if(fe.length!==re.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,Ae=re.length;ie<Ae;ie++)fe[ie]=n.COLOR_ATTACHMENT0+ie;fe.length=re.length,Ee=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(fe)}function Ue(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const Je={[Pi]:n.FUNC_ADD,[sd]:n.FUNC_SUBTRACT,[rd]:n.FUNC_REVERSE_SUBTRACT};Je[ad]=n.MIN,Je[od]=n.MAX;const I={[ld]:n.ZERO,[cd]:n.ONE,[hd]:n.SRC_COLOR,[Oo]:n.SRC_ALPHA,[gd]:n.SRC_ALPHA_SATURATE,[pd]:n.DST_COLOR,[dd]:n.DST_ALPHA,[ud]:n.ONE_MINUS_SRC_COLOR,[ko]:n.ONE_MINUS_SRC_ALPHA,[md]:n.ONE_MINUS_DST_COLOR,[fd]:n.ONE_MINUS_DST_ALPHA,[_d]:n.CONSTANT_COLOR,[vd]:n.ONE_MINUS_CONSTANT_COLOR,[xd]:n.CONSTANT_ALPHA,[Md]:n.ONE_MINUS_CONSTANT_ALPHA};function et(k,le,fe,Ee,re,ie,Ae,Ve,ft,at){if(k===ui){_===!0&&(ne(n.BLEND),_=!1);return}if(_===!1&&(K(n.BLEND),_=!0),k!==id){if(k!==m||at!==x){if((p!==Pi||M!==Pi)&&(n.blendEquation(n.FUNC_ADD),p=Pi,M=Pi),at)switch(k){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zo:n.blendFunc(n.ONE,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,v=null,w=null,T=null,A.set(0,0,0),y=0,m=k,x=at}return}re=re||le,ie=ie||fe,Ae=Ae||Ee,(le!==p||re!==M)&&(n.blendEquationSeparate(Je[le],Je[re]),p=le,M=re),(fe!==b||Ee!==v||ie!==w||Ae!==T)&&(n.blendFuncSeparate(I[fe],I[Ee],I[ie],I[Ae]),b=fe,v=Ee,w=ie,T=Ae),(Ve.equals(A)===!1||ft!==y)&&(n.blendColor(Ve.r,Ve.g,Ve.b,ft),A.copy(Ve),y=ft),m=k,x=!1}function ze(k,le){k.side===St?ne(n.CULL_FACE):K(n.CULL_FACE);let fe=k.side===Zt;le&&(fe=!fe),Pe(fe),k.blending===ds&&k.transparent===!1?et(ui):et(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const Ee=k.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),we(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(k){S!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),S=k)}function ye(k){k!==td?(K(n.CULL_FACE),k!==C&&(k===_c?n.cullFace(n.BACK):k===nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),C=k}function dt(k){k!==D&&(F&&n.lineWidth(k),D=k)}function we(k,le,fe){k?(K(n.POLYGON_OFFSET_FILL),(z!==le||U!==fe)&&(n.polygonOffset(le,fe),z=le,U=fe)):ne(n.POLYGON_OFFSET_FILL)}function $e(k){k?K(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function Ft(k){k===void 0&&(k=n.TEXTURE0+O-1),G!==k&&(n.activeTexture(k),G=k)}function Tt(k,le,fe){fe===void 0&&(G===null?fe=n.TEXTURE0+O-1:fe=G);let Ee=Y[fe];Ee===void 0&&(Ee={type:void 0,texture:void 0},Y[fe]=Ee),(Ee.type!==k||Ee.texture!==le)&&(G!==fe&&(n.activeTexture(fe),G=fe),n.bindTexture(k,le||H[k]),Ee.type=k,Ee.texture=le)}function P(){const k=Y[G];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(k){j.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),j.copy(k))}function He(k){ee.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ee.copy(k))}function De(k,le){let fe=c.get(le);fe===void 0&&(fe=new WeakMap,c.set(le,fe));let Ee=fe.get(k);Ee===void 0&&(Ee=n.getUniformBlockIndex(le,k.name),fe.set(k,Ee))}function _e(k,le){const Ee=c.get(le).get(k);l.get(le)!==Ee&&(n.uniformBlockBinding(le,Ee,k.__bindingPointIndex),l.set(le,Ee))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},G=null,Y={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,v=null,M=null,w=null,T=null,A=new Ce(0,0,0),y=0,x=!1,S=null,C=null,D=null,z=null,U=null,j.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:ne,bindFramebuffer:ce,drawBuffers:he,useProgram:Ue,setBlending:et,setMaterial:ze,setFlipSided:Pe,setCullFace:ye,setLineWidth:dt,setPolygonOffset:we,setScissorTest:$e,activeTexture:Ft,bindTexture:Tt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:Ie,texImage3D:oe,updateUBOMapping:De,uniformBlockBinding:_e,texStorage2D:ue,texStorage3D:Le,texSubImage2D:te,texSubImage3D:se,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ne,scissor:xe,viewport:He,reset:We}}function Z_(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):sr("canvas")}function _(P,E,q){let te=1;const se=Tt(P);if((se.width>q||se.height>q)&&(te=q/Math.max(se.width,se.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(te*se.width),Ne=Math.floor(te*se.height);u===void 0&&(u=g(Q,Ne));const ue=E?g(Q,Ne):u;return ue.width=Q,ue.height=Ne,ue.getContext("2d").drawImage(P,0,0,Q,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+Ne+")."),ue}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,E,q,te,se=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=E;if(E===n.RED&&(q===n.FLOAT&&(Q=n.R32F),q===n.HALF_FLOAT&&(Q=n.R16F),q===n.UNSIGNED_BYTE&&(Q=n.R8)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.R8UI),q===n.UNSIGNED_SHORT&&(Q=n.R16UI),q===n.UNSIGNED_INT&&(Q=n.R32UI),q===n.BYTE&&(Q=n.R8I),q===n.SHORT&&(Q=n.R16I),q===n.INT&&(Q=n.R32I)),E===n.RG&&(q===n.FLOAT&&(Q=n.RG32F),q===n.HALF_FLOAT&&(Q=n.RG16F),q===n.UNSIGNED_BYTE&&(Q=n.RG8)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RG8UI),q===n.UNSIGNED_SHORT&&(Q=n.RG16UI),q===n.UNSIGNED_INT&&(Q=n.RG32UI),q===n.BYTE&&(Q=n.RG8I),q===n.SHORT&&(Q=n.RG16I),q===n.INT&&(Q=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),q===n.UNSIGNED_INT&&(Q=n.RGB32UI),q===n.BYTE&&(Q=n.RGB8I),q===n.SHORT&&(Q=n.RGB16I),q===n.INT&&(Q=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),q===n.UNSIGNED_INT&&(Q=n.RGBA32UI),q===n.BYTE&&(Q=n.RGBA8I),q===n.SHORT&&(Q=n.RGBA16I),q===n.INT&&(Q=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),E===n.RGBA){const Ne=se?ha:st.getTransfer(te);q===n.FLOAT&&(Q=n.RGBA32F),q===n.HALF_FLOAT&&(Q=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Q=Ne===ht?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function M(P,E){let q;return P?E===null||E===Ui||E===er?q=n.DEPTH24_STENCIL8:E===Fn?q=n.DEPTH32F_STENCIL8:E===Qs&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ui||E===er?q=n.DEPTH_COMPONENT24:E===Fn?q=n.DEPTH_COMPONENT32F:E===Qs&&(q=n.DEPTH_COMPONENT16),q}function w(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==Nn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function T(P){const E=P.target;E.removeEventListener("dispose",T),y(E),E.isVideoTexture&&h.delete(E)}function A(P){const E=P.target;E.removeEventListener("dispose",A),S(E)}function y(P){const E=i.get(P);if(E.__webglInit===void 0)return;const q=P.source,te=d.get(q);if(te){const se=te[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&x(P),Object.keys(te).length===0&&d.delete(q)}i.remove(P)}function x(P){const E=i.get(P);n.deleteTexture(E.__webglTexture);const q=P.source,te=d.get(q);delete te[E.__cacheKey],a.memory.textures--}function S(P){const E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let se=0;se<E.__webglFramebuffer[te].length;se++)n.deleteFramebuffer(E.__webglFramebuffer[te][se]);else n.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)n.deleteFramebuffer(E.__webglFramebuffer[te]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=P.textures;for(let te=0,se=q.length;te<se;te++){const Q=i.get(q[te]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(q[te])}i.remove(P)}let C=0;function D(){C=0}function z(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function U(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function O(P,E){const q=i.get(P);if(P.isVideoTexture&&$e(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const te=P.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function F(P,E){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){H(q,P,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function W(P,E){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){H(q,P,E);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function N(P,E){const q=i.get(P);if(P.version>0&&q.__version!==P.version){K(q,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}const G={[js]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[Zo]:n.MIRRORED_REPEAT},Y={[dn]:n.NEAREST,[Cd]:n.NEAREST_MIPMAP_NEAREST,[gr]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[La]:n.LINEAR_MIPMAP_NEAREST,[Di]:n.LINEAR_MIPMAP_LINEAR},$={[Dd]:n.NEVER,[kd]:n.ALWAYS,[Ud]:n.LESS,[nu]:n.LEQUAL,[Nd]:n.EQUAL,[Od]:n.GEQUAL,[Fd]:n.GREATER,[zd]:n.NOTEQUAL};function B(P,E){if(E.type===Fn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Nn||E.magFilter===La||E.magFilter===gr||E.magFilter===Di||E.minFilter===Nn||E.minFilter===La||E.minFilter===gr||E.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,G[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,G[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,G[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Y[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Y[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,$[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===dn||E.minFilter!==gr&&E.minFilter!==Di||E.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function j(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",T));const te=E.source;let se=d.get(te);se===void 0&&(se={},d.set(te,se));const Q=U(E);if(Q!==P.__cacheKey){se[Q]===void 0&&(se[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),se[Q].usedTimes++;const Ne=se[P.__cacheKey];Ne!==void 0&&(se[P.__cacheKey].usedTimes--,Ne.usedTimes===0&&x(E)),P.__cacheKey=Q,P.__webglTexture=se[Q].texture}return q}function ee(P,E,q){return Math.floor(Math.floor(P/q)/E)}function de(P,E,q,te){const Q=P.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,te,E.data);else{Q.sort((oe,xe)=>oe.start-xe.start);let Ne=0;for(let oe=1;oe<Q.length;oe++){const xe=Q[Ne],He=Q[oe],De=xe.start+xe.count,_e=ee(He.start,E.width,4),We=ee(xe.start,E.width,4);He.start<=De+1&&_e===We&&ee(He.start+He.count-1,E.width,4)===_e?xe.count=Math.max(xe.count,He.start+He.count-xe.start):(++Ne,Q[Ne]=He)}Q.length=Ne+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),Le=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let oe=0,xe=Q.length;oe<xe;oe++){const He=Q[oe],De=Math.floor(He.start/4),_e=Math.ceil(He.count/4),We=De%E.width,k=Math.floor(De/E.width),le=_e,fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,We,k,le,fe,q,te,E.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function H(P,E,q){let te=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=n.TEXTURE_3D);const se=j(P,E),Q=E.source;t.bindTexture(te,P.__webglTexture,n.TEXTURE0+q);const Ne=i.get(Q);if(Q.version!==Ne.__version||se===!0){t.activeTexture(n.TEXTURE0+q);const ue=st.getPrimaries(st.workingColorSpace),Le=E.colorSpace===Qn?null:st.getPrimaries(E.colorSpace),Ie=E.colorSpace===Qn||ue===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let oe=_(E.image,!1,s.maxTextureSize);oe=Ft(E,oe);const xe=r.convert(E.format,E.colorSpace),He=r.convert(E.type);let De=v(E.internalFormat,xe,He,E.colorSpace,E.isVideoTexture);B(te,E);let _e;const We=E.mipmaps,k=E.isVideoTexture!==!0,le=Ne.__version===void 0||se===!0,fe=Q.dataReady,Ee=w(E,oe);if(E.isDepthTexture)De=M(E.format===nr,E.type),le&&(k?t.texStorage2D(n.TEXTURE_2D,1,De,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,De,oe.width,oe.height,0,xe,He,null));else if(E.isDataTexture)if(We.length>0){k&&le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,We[0].width,We[0].height);for(let re=0,ie=We.length;re<ie;re++)_e=We[re],k?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,_e.width,_e.height,xe,He,_e.data):t.texImage2D(n.TEXTURE_2D,re,De,_e.width,_e.height,0,xe,He,_e.data);E.generateMipmaps=!1}else k?(le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,oe.width,oe.height),fe&&de(E,oe,xe,He)):t.texImage2D(n.TEXTURE_2D,0,De,oe.width,oe.height,0,xe,He,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,De,We[0].width,We[0].height,oe.depth);for(let re=0,ie=We.length;re<ie;re++)if(_e=We[re],E.format!==Pn)if(xe!==null)if(k){if(fe)if(E.layerUpdates.size>0){const Ae=eh(_e.width,_e.height,E.format,E.type);for(const Ve of E.layerUpdates){const ft=_e.data.subarray(Ve*Ae/_e.data.BYTES_PER_ELEMENT,(Ve+1)*Ae/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Ve,_e.width,_e.height,1,xe,ft)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,_e.width,_e.height,oe.depth,xe,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,De,_e.width,_e.height,oe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,_e.width,_e.height,oe.depth,xe,He,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,De,_e.width,_e.height,oe.depth,0,xe,He,_e.data)}else{k&&le&&t.texStorage2D(n.TEXTURE_2D,Ee,De,We[0].width,We[0].height);for(let re=0,ie=We.length;re<ie;re++)_e=We[re],E.format!==Pn?xe!==null?k?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,_e.width,_e.height,xe,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,re,De,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,_e.width,_e.height,xe,He,_e.data):t.texImage2D(n.TEXTURE_2D,re,De,_e.width,_e.height,0,xe,He,_e.data)}else if(E.isDataArrayTexture)if(k){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,De,oe.width,oe.height,oe.depth),fe)if(E.layerUpdates.size>0){const re=eh(oe.width,oe.height,E.format,E.type);for(const ie of E.layerUpdates){const Ae=oe.data.subarray(ie*re/oe.data.BYTES_PER_ELEMENT,(ie+1)*re/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,oe.width,oe.height,1,xe,He,Ae)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,xe,He,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,oe.width,oe.height,oe.depth,0,xe,He,oe.data);else if(E.isData3DTexture)k?(le&&t.texStorage3D(n.TEXTURE_3D,Ee,De,oe.width,oe.height,oe.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,xe,He,oe.data)):t.texImage3D(n.TEXTURE_3D,0,De,oe.width,oe.height,oe.depth,0,xe,He,oe.data);else if(E.isFramebufferTexture){if(le)if(k)t.texStorage2D(n.TEXTURE_2D,Ee,De,oe.width,oe.height);else{let re=oe.width,ie=oe.height;for(let Ae=0;Ae<Ee;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,De,re,ie,0,xe,He,null),re>>=1,ie>>=1}}else if(We.length>0){if(k&&le){const re=Tt(We[0]);t.texStorage2D(n.TEXTURE_2D,Ee,De,re.width,re.height)}for(let re=0,ie=We.length;re<ie;re++)_e=We[re],k?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe,He,_e):t.texImage2D(n.TEXTURE_2D,re,De,xe,He,_e);E.generateMipmaps=!1}else if(k){if(le){const re=Tt(oe);t.texStorage2D(n.TEXTURE_2D,Ee,De,re.width,re.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,He,oe)}else t.texImage2D(n.TEXTURE_2D,0,De,xe,He,oe);m(E)&&p(te),Ne.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function K(P,E,q){if(E.image.length!==6)return;const te=j(P,E),se=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);const Q=i.get(se);if(se.version!==Q.__version||te===!0){t.activeTexture(n.TEXTURE0+q);const Ne=st.getPrimaries(st.workingColorSpace),ue=E.colorSpace===Qn?null:st.getPrimaries(E.colorSpace),Le=E.colorSpace===Qn||Ne===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Ie=E.isCompressedTexture||E.image[0].isCompressedTexture,oe=E.image[0]&&E.image[0].isDataTexture,xe=[];for(let ie=0;ie<6;ie++)!Ie&&!oe?xe[ie]=_(E.image[ie],!0,s.maxCubemapSize):xe[ie]=oe?E.image[ie].image:E.image[ie],xe[ie]=Ft(E,xe[ie]);const He=xe[0],De=r.convert(E.format,E.colorSpace),_e=r.convert(E.type),We=v(E.internalFormat,De,_e,E.colorSpace),k=E.isVideoTexture!==!0,le=Q.__version===void 0||te===!0,fe=se.dataReady;let Ee=w(E,He);B(n.TEXTURE_CUBE_MAP,E);let re;if(Ie){k&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,We,He.width,He.height);for(let ie=0;ie<6;ie++){re=xe[ie].mipmaps;for(let Ae=0;Ae<re.length;Ae++){const Ve=re[Ae];E.format!==Pn?De!==null?k?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,0,0,Ve.width,Ve.height,De,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,We,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,0,0,Ve.width,Ve.height,De,_e,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae,We,Ve.width,Ve.height,0,De,_e,Ve.data)}}}else{if(re=E.mipmaps,k&&le){re.length>0&&Ee++;const ie=Tt(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,We,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(oe){k?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,xe[ie].width,xe[ie].height,De,_e,xe[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,We,xe[ie].width,xe[ie].height,0,De,_e,xe[ie].data);for(let Ae=0;Ae<re.length;Ae++){const ft=re[Ae].image[ie].image;k?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,0,0,ft.width,ft.height,De,_e,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,We,ft.width,ft.height,0,De,_e,ft.data)}}else{k?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,De,_e,xe[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,We,De,_e,xe[ie]);for(let Ae=0;Ae<re.length;Ae++){const Ve=re[Ae];k?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,0,0,De,_e,Ve.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae+1,We,De,_e,Ve.image[ie])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),Q.__version=se.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ne(P,E,q,te,se,Q){const Ne=r.convert(q.format,q.colorSpace),ue=r.convert(q.type),Le=v(q.internalFormat,Ne,ue,q.colorSpace),Ie=i.get(E),oe=i.get(q);if(oe.__renderTarget=E,!Ie.__hasExternalTextures){const xe=Math.max(1,E.width>>Q),He=Math.max(1,E.height>>Q);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,Q,Le,xe,He,E.depth,0,Ne,ue,null):t.texImage2D(se,Q,Le,xe,He,0,Ne,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),we(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,se,oe.__webglTexture,0,dt(E)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,se,oe.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(P,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){const te=E.depthTexture,se=te&&te.isDepthTexture?te.type:null,Q=M(E.stencilBuffer,se),Ne=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=dt(E);we(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,Q,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,P)}else{const te=E.textures;for(let se=0;se<te.length;se++){const Q=te[se],Ne=r.convert(Q.format,Q.colorSpace),ue=r.convert(Q.type),Le=v(Q.internalFormat,Ne,ue,Q.colorSpace),Ie=dt(E);q&&we(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Le,E.width,E.height):we(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Le,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Le,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(E.depthTexture);te.__renderTarget=E,(!te.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);const se=te.__webglTexture,Q=dt(E);if(E.depthTexture.format===tr)we(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(E.depthTexture.format===nr)we(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ue(P){const E=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const te=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){const se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",se)};te.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=te}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const te=P.texture.mipmaps;te&&te.length>0?he(E.__webglFramebuffer[0],P):he(E.__webglFramebuffer,P)}else if(q){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=n.createRenderbuffer(),ce(E.__webglDepthbuffer[te],P,!1);else{const se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Q)}}else{const te=P.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ce(E.__webglDepthbuffer,P,!1);else{const se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(P,E,q){const te=i.get(P);E!==void 0&&ne(te.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Ue(P)}function I(P){const E=P.texture,q=i.get(P),te=i.get(E);P.addEventListener("dispose",A);const se=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Ne=se.length>1;if(Ne||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=E.version,a.memory.textures++),Q){q.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[ue]=[];for(let Le=0;Le<E.mipmaps.length;Le++)q.__webglFramebuffer[ue][Le]=n.createFramebuffer()}else q.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let ue=0;ue<E.mipmaps.length;ue++)q.__webglFramebuffer[ue]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let ue=0,Le=se.length;ue<Le;ue++){const Ie=i.get(se[ue]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&we(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ue=0;ue<se.length;ue++){const Le=se[ue];q.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ue]);const Ie=r.convert(Le.format,Le.colorSpace),oe=r.convert(Le.type),xe=v(Le.internalFormat,Ie,oe,Le.colorSpace,P.isXRRenderTarget===!0),He=dt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,xe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,q.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),B(n.TEXTURE_CUBE_MAP,E);for(let ue=0;ue<6;ue++)if(E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)ne(q.__webglFramebuffer[ue][Le],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le);else ne(q.__webglFramebuffer[ue],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ue=0,Le=se.length;ue<Le;ue++){const Ie=se[ue],oe=i.get(Ie);let xe=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,oe.__webglTexture),B(xe,Ie),ne(q.__webglFramebuffer,P,Ie,n.COLOR_ATTACHMENT0+ue,xe,0),m(Ie)&&p(xe)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,te.__webglTexture),B(ue,E),E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)ne(q.__webglFramebuffer[Le],P,E,n.COLOR_ATTACHMENT0,ue,Le);else ne(q.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,ue,0);m(E)&&p(ue),t.unbindTexture()}P.depthBuffer&&Ue(P)}function et(P){const E=P.textures;for(let q=0,te=E.length;q<te;q++){const se=E[q];if(m(se)){const Q=b(P),Ne=i.get(se).__webglTexture;t.bindTexture(Q,Ne),p(Q),t.unbindTexture()}}}const ze=[],Pe=[];function ye(P){if(P.samples>0){if(we(P)===!1){const E=P.textures,q=P.width,te=P.height;let se=n.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(P),ue=E.length>1;if(ue)for(let Ie=0;Ie<E.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);const Le=P.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);const oe=i.get(E[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,q,te,0,0,q,te,se,n.NEAREST),l===!0&&(ze.length=0,Pe.length=0,ze.push(n.COLOR_ATTACHMENT0+Ie),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ze.push(Q),Pe.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Ie=0;Ie<E.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);const oe=i.get(E[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function dt(P){return Math.min(s.maxSamples,P.samples)}function we(P){const E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function $e(P){const E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Ft(P,E){const q=P.colorSpace,te=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==ys&&q!==Qn&&(st.getTransfer(q)===ht?(te!==Pn||se!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Tt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=W,this.setTextureCube=N,this.rebindTextures=Je,this.setupRenderTarget=I,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=we}function J_(n,e){function t(i,s=Qn){let r;const a=st.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yh)return n.BYTE;if(i===Zh)return n.SHORT;if(i===Qs)return n.UNSIGNED_SHORT;if(i===Ol)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===ur)return n.HALF_FLOAT;if(i===jh)return n.ALPHA;if(i===Qh)return n.RGB;if(i===Pn)return n.RGBA;if(i===tr)return n.DEPTH_COMPONENT;if(i===nr)return n.DEPTH_STENCIL;if(i===Hl)return n.RED;if(i===Gl)return n.RED_INTEGER;if(i===eu)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Wl)return n.RGBA_INTEGER;if(i===sa||i===ra||i===aa||i===oa)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jo||i===Ko||i===jo||i===Qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===el||i===tl||i===nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===el||i===tl)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===il)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===al)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ol)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ll)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ul)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ml)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===vl||i===xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_l)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ml||i===yl||i===Sl||i===bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`;class Q_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new gu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Hn({vertexShader:K_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new xt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ev extends Es{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Q_,p={},b=t.getContextAttributes();let v=null,M=null;const w=[],T=[],A=new ge;let y=null;const x=new vn;x.viewport=new Et;const S=new vn;S.viewport=new Et;const C=[x,S],D=new yp;let z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=w[H];return K===void 0&&(K=new ja,w[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=w[H];return K===void 0&&(K=new ja,w[H]=K),K.getGripSpace()},this.getHand=function(H){let K=w[H];return K===void 0&&(K=new ja,w[H]=K),K.getHandSpace()};function O(H){const K=T.indexOf(H.inputSource);if(K===-1)return;const ne=w[K];ne!==void 0&&(ne.update(H.inputSource,H.frame,c||a),ne.dispatchEvent({type:H.type,data:H.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let H=0;H<w.length;H++){const K=T[H];K!==null&&(T[H]=null,w[H].disconnect(K))}z=null,U=null,m.reset();for(const H in p)delete p[H];e.setRenderTarget(v),f=null,d=null,u=null,s=null,M=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ce=null,he=null;b.depth&&(he=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=b.stencil?nr:tr,ce=b.stencil?er:Ui);const Ue={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ni(d.textureWidth,d.textureHeight,{format:Pn,type:kn,depthTexture:new mu(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ne={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ni(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(H){for(let K=0;K<H.removed.length;K++){const ne=H.removed[K],ce=T.indexOf(ne);ce>=0&&(T[ce]=null,w[ce].disconnect(ne))}for(let K=0;K<H.added.length;K++){const ne=H.added[K];let ce=T.indexOf(ne);if(ce===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=T.length){T.push(ne),ce=Ue;break}else if(T[Ue]===null){T[Ue]=ne,ce=Ue;break}if(ce===-1)break}const he=w[ce];he&&he.connect(ne)}}const N=new L,G=new L;function Y(H,K,ne){N.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(ne.matrixWorld);const ce=N.distanceTo(G),he=K.projectionMatrix.elements,Ue=ne.projectionMatrix.elements,Je=he[14]/(he[10]-1),I=he[14]/(he[10]+1),et=(he[9]+1)/he[5],ze=(he[9]-1)/he[5],Pe=(he[8]-1)/he[0],ye=(Ue[8]+1)/Ue[0],dt=Je*Pe,we=Je*ye,$e=ce/(-Pe+ye),Ft=$e*-Pe;if(K.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ft),H.translateZ($e),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),he[10]===-1)H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Tt=Je+$e,P=I+$e,E=dt-Ft,q=we+(ce-Ft),te=et*I/P*Tt,se=ze*I/P*Tt;H.projectionMatrix.makePerspective(E,q,te,se,Tt,P),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function $(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let K=H.near,ne=H.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),D.near=S.near=x.near=K,D.far=S.far=x.far=ne,(z!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,U=D.far),D.layers.mask=H.layers.mask|6,x.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;const ce=H.parent,he=D.cameras;$(D,ce);for(let Ue=0;Ue<he.length;Ue++)$(he[Ue],ce);he.length===2?Y(D,x,S):D.projectionMatrix.copy(x.projectionMatrix),B(H,D,ce)};function B(H,K,ne){ne===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(ne.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ir*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(H){return p[H]};let j=null;function ee(H,K){if(h=K.getViewerPose(c||a),g=K,h!==null){const ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ce=!1;ne.length!==D.cameras.length&&(D.cameras.length=0,ce=!0);for(let I=0;I<ne.length;I++){const et=ne[I];let ze=null;if(f!==null)ze=f.getViewport(et);else{const ye=u.getViewSubImage(d,et);ze=ye.viewport,I===0&&(e.setRenderTargetTextures(M,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(M))}let Pe=C[I];Pe===void 0&&(Pe=new vn,Pe.layers.enable(I),Pe.viewport=new Et,C[I]=Pe),Pe.matrix.fromArray(et.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(et.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(ze.x,ze.y,ze.width,ze.height),I===0&&(D.matrix.copy(Pe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ce===!0&&D.cameras.push(Pe)}const he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const I=u.getDepthInformation(ne[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<ne.length;I++){const et=ne[I].camera;if(et){let ze=p[et];ze||(ze=new gu,p[et]=ze);const Pe=u.getCameraImage(et);ze.sourceTexture=Pe}}}}for(let ne=0;ne<w.length;ne++){const ce=T[ne],he=w[ne];ce!==null&&he!==void 0&&he.update(ce,K,c||a)}j&&j(H,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const de=new Ru;de.setAnimationLoop(ee),this.setAnimationLoop=function(H){j=H},this.dispose=function(){}}}const Si=new Bn,tv=new rt;function nv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,cu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),v=b.envMap,M=b.envMapRotation;v&&(m.envMap.value=v,Si.copy(M),Si.x*=-1,Si.y*=-1,Si.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(Si)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iv(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){const M=v.program;i.uniformBlockBinding(b,M)}function c(b,v){let M=s[b.id];M===void 0&&(g(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",m));const w=v.program;i.updateUBOMapping(b,w);const T=e.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function h(b){const v=u();b.__bindingPointIndex=v;const M=n.createBuffer(),w=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const v=s[b.id],M=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,A=M.length;T<A;T++){const y=Array.isArray(M[T])?M[T]:[M[T]];for(let x=0,S=y.length;x<S;x++){const C=y[x];if(f(C,T,x,w)===!0){const D=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let U=0;for(let O=0;O<z.length;O++){const F=z[O],W=_(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,D+U,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,U),U+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,v,M,w){const T=b.value,A=v+"_"+M;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{const y=w[A];if(typeof T=="number"||typeof T=="boolean"){if(y!==T)return w[A]=T,!0}else if(y.equals(T)===!1)return y.copy(T),!0}return!1}function g(b){const v=b.uniforms;let M=0;const w=16;for(let A=0,y=v.length;A<y;A++){const x=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,C=x.length;S<C;S++){const D=x[S],z=Array.isArray(D.value)?D.value:[D.value];for(let U=0,O=z.length;U<O;U++){const F=z[U],W=_(F),N=M%w,G=N%W.boundary,Y=N+G;M+=G,Y!==0&&w-Y<W.storage&&(M+=w-Y),D.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=W.storage}}}const T=M%w;return T>0&&(M+=w-T),b.__size=M,b.__cache={},this}function _(b){const v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){const v=b.target;v.removeEventListener("dispose",m);const M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class sv{constructor(e={}){const{canvas:t=nf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let w=!1;this._outputColorSpace=Vt;let T=0,A=0,y=null,x=-1,S=null;const C=new Et,D=new Et;let z=null;const U=new Ce(0);let O=0,F=t.width,W=t.height,N=1,G=null,Y=null;const $=new Et(0,0,F,W),B=new Et(0,0,F,W);let j=!1;const ee=new Zl;let de=!1,H=!1;const K=new rt,ne=new L,ce=new Et,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function Je(){return y===null?N:1}let I=i;function et(R,V){return t.getContext(R,V)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zl}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",re,!1),I===null){const V="webgl2";if(I=et(V,R),I===null)throw et(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ze,Pe,ye,dt,we,$e,Ft,Tt,P,E,q,te,se,Q,Ne,ue,Le,Ie,oe,xe,He,De,_e,We;function k(){ze=new pg(I),ze.init(),De=new J_(I,ze),Pe=new og(I,ze,e,De),ye=new Y_(I,ze),Pe.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),dt=new _g(I),we=new N_,$e=new Z_(I,ze,ye,we,Pe,De,dt),Ft=new cg(M),Tt=new fg(M),P=new bp(I),_e=new rg(I,P),E=new mg(I,P,dt,_e),q=new xg(I,E,P,dt),oe=new vg(I,Pe,$e),ue=new lg(we),te=new U_(M,Ft,Tt,ze,Pe,_e,ue),se=new nv(M,we),Q=new z_,Ne=new V_(ze),Ie=new sg(M,Ft,Tt,ye,q,f,l),Le=new $_(M,q,Pe),We=new iv(I,dt,Pe,ye),xe=new ag(I,ze,dt),He=new gg(I,ze,dt),dt.programs=te.programs,M.capabilities=Pe,M.extensions=ze,M.properties=we,M.renderLists=Q,M.shadowMap=Le,M.state=ye,M.info=dt}k();const le=new ev(M,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=ze.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ze.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(F,W,!1))},this.getSize=function(R){return R.set(F,W)},this.setSize=function(R,V,Z=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,W=V,t.width=Math.floor(R*N),t.height=Math.floor(V*N),Z===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(F*N,W*N).floor()},this.setDrawingBufferSize=function(R,V,Z){F=R,W=V,N=Z,t.width=Math.floor(R*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy($)},this.setViewport=function(R,V,Z,J){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,V,Z,J),ye.viewport(C.copy($).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(B)},this.setScissor=function(R,V,Z,J){R.isVector4?B.set(R.x,R.y,R.z,R.w):B.set(R,V,Z,J),ye.scissor(D.copy(B).multiplyScalar(N).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(R){ye.setScissorTest(j=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,Z=!0){let J=0;if(R){let X=!1;if(y!==null){const ae=y.texture.format;X=ae===Wl||ae===Vl||ae===Gl}if(X){const ae=y.texture.type,ve=ae===kn||ae===Ui||ae===Qs||ae===er||ae===kl||ae===Bl,Te=Ie.getClearColor(),Se=Ie.getClearAlpha(),Be=Te.r,Ge=Te.g,Fe=Te.b;ve?(g[0]=Be,g[1]=Ge,g[2]=Fe,g[3]=Se,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Be,_[1]=Ge,_[2]=Fe,_[3]=Se,I.clearBufferiv(I.COLOR,0,_))}else J|=I.COLOR_BUFFER_BIT}V&&(J|=I.DEPTH_BUFFER_BIT),Z&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ie.dispose(),Q.dispose(),Ne.dispose(),we.dispose(),Ft.dispose(),Tt.dispose(),q.dispose(),_e.dispose(),We.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",In),le.removeEventListener("sessionend",uc),mi.stop()};function fe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const R=dt.autoReset,V=Le.enabled,Z=Le.autoUpdate,J=Le.needsUpdate,X=Le.type;k(),dt.autoReset=R,Le.enabled=V,Le.autoUpdate=Z,Le.needsUpdate=J,Le.type=X}function re(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){const V=R.target;V.removeEventListener("dispose",ie),Ae(V)}function Ae(R){Ve(R),we.remove(R)}function Ve(R){const V=we.get(R).programs;V!==void 0&&(V.forEach(function(Z){te.releaseProgram(Z)}),R.isShaderMaterial&&te.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Z,J,X,ae){V===null&&(V=he);const ve=X.isMesh&&X.matrixWorld.determinant()<0,Te=Zu(R,V,Z,J,X);ye.setMaterial(J,ve);let Se=Z.index,Be=1;if(J.wireframe===!0){if(Se=E.getWireframeAttribute(Z),Se===void 0)return;Be=2}const Ge=Z.drawRange,Fe=Z.attributes.position;let Ke=Ge.start*Be,lt=(Ge.start+Ge.count)*Be;ae!==null&&(Ke=Math.max(Ke,ae.start*Be),lt=Math.min(lt,(ae.start+ae.count)*Be)),Se!==null?(Ke=Math.max(Ke,0),lt=Math.min(lt,Se.count)):Fe!=null&&(Ke=Math.max(Ke,0),lt=Math.min(lt,Fe.count));const wt=lt-Ke;if(wt<0||wt===1/0)return;_e.setup(X,J,Te,Z,Se);let pt,ut=xe;if(Se!==null&&(pt=P.get(Se),ut=He,ut.setIndex(pt)),X.isMesh)J.wireframe===!0?(ye.setLineWidth(J.wireframeLinewidth*Je()),ut.setMode(I.LINES)):ut.setMode(I.TRIANGLES);else if(X.isLine){let Oe=J.linewidth;Oe===void 0&&(Oe=1),ye.setLineWidth(Oe*Je()),X.isLineSegments?ut.setMode(I.LINES):X.isLineLoop?ut.setMode(I.LINE_LOOP):ut.setMode(I.LINE_STRIP)}else X.isPoints?ut.setMode(I.POINTS):X.isSprite&&ut.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Oe=X._multiDrawStarts,Mt=X._multiDrawCounts,nt=X._multiDrawCount,tn=Se?P.get(Se).bytesPerElement:1,Bi=we.get(J).currentProgram.getUniforms();for(let nn=0;nn<nt;nn++)Bi.setValue(I,"_gl_DrawID",nn),ut.render(Oe[nn]/tn,Mt[nn])}else if(X.isInstancedMesh)ut.renderInstances(Ke,wt,X.count);else if(Z.isInstancedBufferGeometry){const Oe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Mt=Math.min(Z.instanceCount,Oe);ut.renderInstances(Ke,wt,Mt)}else ut.render(Ke,wt)};function ft(R,V,Z){R.transparent===!0&&R.side===St&&R.forceSinglePass===!1?(R.side=Zt,R.needsUpdate=!0,mr(R,V,Z),R.side=ti,R.needsUpdate=!0,mr(R,V,Z),R.side=St):mr(R,V,Z)}this.compile=function(R,V,Z=null){Z===null&&(Z=R),p=Ne.get(Z),p.init(V),v.push(p),Z.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==Z&&R.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const J=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ae=X.material;if(ae)if(Array.isArray(ae))for(let ve=0;ve<ae.length;ve++){const Te=ae[ve];ft(Te,Z,X),J.add(Te)}else ft(ae,Z,X),J.add(ae)}),p=v.pop(),J},this.compileAsync=function(R,V,Z=null){const J=this.compile(R,V,Z);return new Promise(X=>{function ae(){if(J.forEach(function(ve){we.get(ve).currentProgram.isReady()&&J.delete(ve)}),J.size===0){X(R);return}setTimeout(ae,10)}ze.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let at=null;function Wn(R){at&&at(R)}function In(){mi.stop()}function uc(){mi.start()}const mi=new Ru;mi.setAnimationLoop(Wn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(R){at=R,le.setAnimationLoop(R),R===null?mi.stop():mi.start()},le.addEventListener("sessionstart",In),le.addEventListener("sessionend",uc),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(V),V=le.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,V,y),p=Ne.get(R,v.length),p.init(V),v.push(p),K.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ee.setFromProjectionMatrix(K,zn,V.reversedDepth),H=this.localClippingEnabled,de=ue.init(this.clippingPlanes,H),m=Q.get(R,b.length),m.init(),b.push(m),le.enabled===!0&&le.isPresenting===!0){const ae=M.xr.getDepthSensingMesh();ae!==null&&Ca(ae,V,-1/0,M.sortObjects)}Ca(R,V,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(G,Y),Ue=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ue&&Ie.addToRenderList(m,R),this.info.render.frame++,de===!0&&ue.beginShadows();const Z=p.state.shadowsArray;Le.render(Z,R,V),de===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,X=m.transmissive;if(p.setupLights(),V.isArrayCamera){const ae=V.cameras;if(X.length>0)for(let ve=0,Te=ae.length;ve<Te;ve++){const Se=ae[ve];fc(J,X,R,Se)}Ue&&Ie.render(R);for(let ve=0,Te=ae.length;ve<Te;ve++){const Se=ae[ve];dc(m,R,Se,Se.viewport)}}else X.length>0&&fc(J,X,R,V),Ue&&Ie.render(R),dc(m,R,V);y!==null&&A===0&&($e.updateMultisampleRenderTarget(y),$e.updateRenderTargetMipmap(y)),R.isScene===!0&&R.onAfterRender(M,R,V),_e.resetDefaultState(),x=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],de===!0&&ue.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ca(R,V,Z,J){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ee.intersectsSprite(R)){J&&ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(K);const ve=q.update(R),Te=R.material;Te.visible&&m.push(R,ve,Te,Z,ce.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ee.intersectsObject(R))){const ve=q.update(R),Te=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ce.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ce.copy(ve.boundingSphere.center)),ce.applyMatrix4(R.matrixWorld).applyMatrix4(K)),Array.isArray(Te)){const Se=ve.groups;for(let Be=0,Ge=Se.length;Be<Ge;Be++){const Fe=Se[Be],Ke=Te[Fe.materialIndex];Ke&&Ke.visible&&m.push(R,ve,Ke,Z,ce.z,Fe)}}else Te.visible&&m.push(R,ve,Te,Z,ce.z,null)}}const ae=R.children;for(let ve=0,Te=ae.length;ve<Te;ve++)Ca(ae[ve],V,Z,J)}function dc(R,V,Z,J){const X=R.opaque,ae=R.transmissive,ve=R.transparent;p.setupLightsView(Z),de===!0&&ue.setGlobalState(M.clippingPlanes,Z),J&&ye.viewport(C.copy(J)),X.length>0&&pr(X,V,Z),ae.length>0&&pr(ae,V,Z),ve.length>0&&pr(ve,V,Z),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function fc(R,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Ni(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?ur:kn,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ae=p.state.transmissionRenderTarget[J.id],ve=J.viewport||C;ae.setSize(ve.z*M.transmissionResolutionScale,ve.w*M.transmissionResolutionScale);const Te=M.getRenderTarget(),Se=M.getActiveCubeFace(),Be=M.getActiveMipmapLevel();M.setRenderTarget(ae),M.getClearColor(U),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),Ue&&Ie.render(Z);const Ge=M.toneMapping;M.toneMapping=di;const Fe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),de===!0&&ue.setGlobalState(M.clippingPlanes,J),pr(R,Z,J),$e.updateMultisampleRenderTarget(ae),$e.updateRenderTargetMipmap(ae),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let lt=0,wt=V.length;lt<wt;lt++){const pt=V[lt],ut=pt.object,Oe=pt.geometry,Mt=pt.material,nt=pt.group;if(Mt.side===St&&ut.layers.test(J.layers)){const tn=Mt.side;Mt.side=Zt,Mt.needsUpdate=!0,pc(ut,Z,J,Oe,Mt,nt),Mt.side=tn,Mt.needsUpdate=!0,Ke=!0}}Ke===!0&&($e.updateMultisampleRenderTarget(ae),$e.updateRenderTargetMipmap(ae))}M.setRenderTarget(Te,Se,Be),M.setClearColor(U,O),Fe!==void 0&&(J.viewport=Fe),M.toneMapping=Ge}function pr(R,V,Z){const J=V.isScene===!0?V.overrideMaterial:null;for(let X=0,ae=R.length;X<ae;X++){const ve=R[X],Te=ve.object,Se=ve.geometry,Be=ve.group;let Ge=ve.material;Ge.allowOverride===!0&&J!==null&&(Ge=J),Te.layers.test(Z.layers)&&pc(Te,V,Z,Se,Ge,Be)}}function pc(R,V,Z,J,X,ae){R.onBeforeRender(M,V,Z,J,X,ae),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(M,V,Z,J,R,ae),X.transparent===!0&&X.side===St&&X.forceSinglePass===!1?(X.side=Zt,X.needsUpdate=!0,M.renderBufferDirect(Z,V,J,X,R,ae),X.side=ti,X.needsUpdate=!0,M.renderBufferDirect(Z,V,J,X,R,ae),X.side=St):M.renderBufferDirect(Z,V,J,X,R,ae),R.onAfterRender(M,V,Z,J,X,ae)}function mr(R,V,Z){V.isScene!==!0&&(V=he);const J=we.get(R),X=p.state.lights,ae=p.state.shadowsArray,ve=X.state.version,Te=te.getParameters(R,X.state,ae,V,Z),Se=te.getProgramCacheKey(Te);let Be=J.programs;J.environment=R.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(R.isMeshStandardMaterial?Tt:Ft).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",ie),Be=new Map,J.programs=Be);let Ge=Be.get(Se);if(Ge!==void 0){if(J.currentProgram===Ge&&J.lightsStateVersion===ve)return gc(R,Te),Ge}else Te.uniforms=te.getUniforms(R),R.onBeforeCompile(Te,M),Ge=te.acquireProgram(Te,Se),Be.set(Se,Ge),J.uniforms=Te.uniforms;const Fe=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=ue.uniform),gc(R,Te),J.needsLights=Ku(R),J.lightsStateVersion=ve,J.needsLights&&(Fe.ambientLightColor.value=X.state.ambient,Fe.lightProbe.value=X.state.probe,Fe.directionalLights.value=X.state.directional,Fe.directionalLightShadows.value=X.state.directionalShadow,Fe.spotLights.value=X.state.spot,Fe.spotLightShadows.value=X.state.spotShadow,Fe.rectAreaLights.value=X.state.rectArea,Fe.ltc_1.value=X.state.rectAreaLTC1,Fe.ltc_2.value=X.state.rectAreaLTC2,Fe.pointLights.value=X.state.point,Fe.pointLightShadows.value=X.state.pointShadow,Fe.hemisphereLights.value=X.state.hemi,Fe.directionalShadowMap.value=X.state.directionalShadowMap,Fe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Fe.spotShadowMap.value=X.state.spotShadowMap,Fe.spotLightMatrix.value=X.state.spotLightMatrix,Fe.spotLightMap.value=X.state.spotLightMap,Fe.pointShadowMap.value=X.state.pointShadowMap,Fe.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Ge,J.uniformsList=null,Ge}function mc(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=la.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function gc(R,V){const Z=we.get(R);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Zu(R,V,Z,J,X){V.isScene!==!0&&(V=he),$e.resetTextureUnits();const ae=V.fog,ve=J.isMeshStandardMaterial?V.environment:null,Te=y===null?M.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:ys,Se=(J.isMeshStandardMaterial?Tt:Ft).get(J.envMap||ve),Be=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ge=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Fe=!!Z.morphAttributes.position,Ke=!!Z.morphAttributes.normal,lt=!!Z.morphAttributes.color;let wt=di;J.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(wt=M.toneMapping);const pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ut=pt!==void 0?pt.length:0,Oe=we.get(J),Mt=p.state.lights;if(de===!0&&(H===!0||R!==S)){const Wt=R===S&&J.id===x;ue.setState(J,R,Wt)}let nt=!1;J.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Mt.state.version||Oe.outputColorSpace!==Te||X.isBatchedMesh&&Oe.batching===!1||!X.isBatchedMesh&&Oe.batching===!0||X.isBatchedMesh&&Oe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Oe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Oe.instancing===!1||!X.isInstancedMesh&&Oe.instancing===!0||X.isSkinnedMesh&&Oe.skinning===!1||!X.isSkinnedMesh&&Oe.skinning===!0||X.isInstancedMesh&&Oe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Oe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Oe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Oe.instancingMorph===!1&&X.morphTexture!==null||Oe.envMap!==Se||J.fog===!0&&Oe.fog!==ae||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ue.numPlanes||Oe.numIntersection!==ue.numIntersection)||Oe.vertexAlphas!==Be||Oe.vertexTangents!==Ge||Oe.morphTargets!==Fe||Oe.morphNormals!==Ke||Oe.morphColors!==lt||Oe.toneMapping!==wt||Oe.morphTargetsCount!==ut)&&(nt=!0):(nt=!0,Oe.__version=J.version);let tn=Oe.currentProgram;nt===!0&&(tn=mr(J,V,X));let Bi=!1,nn=!1,Cs=!1;const yt=tn.getUniforms(),fn=Oe.uniforms;if(ye.useProgram(tn.program)&&(Bi=!0,nn=!0,Cs=!0),J.id!==x&&(x=J.id,nn=!0),Bi||S!==R){ye.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),yt.setValue(I,"projectionMatrix",R.projectionMatrix),yt.setValue(I,"viewMatrix",R.matrixWorldInverse);const Jt=yt.map.cameraPosition;Jt!==void 0&&Jt.setValue(I,ne.setFromMatrixPosition(R.matrixWorld)),Pe.logarithmicDepthBuffer&&yt.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&yt.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,nn=!0,Cs=!0)}if(X.isSkinnedMesh){yt.setOptional(I,X,"bindMatrix"),yt.setOptional(I,X,"bindMatrixInverse");const Wt=X.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),yt.setValue(I,"boneTexture",Wt.boneTexture,$e))}X.isBatchedMesh&&(yt.setOptional(I,X,"batchingTexture"),yt.setValue(I,"batchingTexture",X._matricesTexture,$e),yt.setOptional(I,X,"batchingIdTexture"),yt.setValue(I,"batchingIdTexture",X._indirectTexture,$e),yt.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&yt.setValue(I,"batchingColorTexture",X._colorsTexture,$e));const pn=Z.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&oe.update(X,Z,tn),(nn||Oe.receiveShadow!==X.receiveShadow)&&(Oe.receiveShadow=X.receiveShadow,yt.setValue(I,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(fn.envMap.value=Se,fn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(fn.envMapIntensity.value=V.environmentIntensity),nn&&(yt.setValue(I,"toneMappingExposure",M.toneMappingExposure),Oe.needsLights&&Ju(fn,Cs),ae&&J.fog===!0&&se.refreshFogUniforms(fn,ae),se.refreshMaterialUniforms(fn,J,N,W,p.state.transmissionRenderTarget[R.id]),la.upload(I,mc(Oe),fn,$e)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(la.upload(I,mc(Oe),fn,$e),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&yt.setValue(I,"center",X.center),yt.setValue(I,"modelViewMatrix",X.modelViewMatrix),yt.setValue(I,"normalMatrix",X.normalMatrix),yt.setValue(I,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Wt=J.uniformsGroups;for(let Jt=0,Pa=Wt.length;Jt<Pa;Jt++){const gi=Wt[Jt];We.update(gi,tn),We.bind(gi,tn)}}return tn}function Ju(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Ku(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(R,V,Z){const J=we.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),we.get(R.texture).__webglTexture=V,we.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){const Z=we.get(R);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const ju=I.createFramebuffer();this.setRenderTarget=function(R,V=0,Z=0){y=R,T=V,A=Z;let J=!0,X=null,ae=!1,ve=!1;if(R){const Se=we.get(R);if(Se.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(Se.__webglFramebuffer===void 0)$e.setupRenderTarget(R);else if(Se.__hasExternalTextures)$e.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Fe=R.depthTexture;if(Se.__boundDepthTexture!==Fe){if(Fe!==null&&we.has(Fe)&&(R.width!==Fe.image.width||R.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(R)}}const Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ve=!0);const Ge=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[V])?X=Ge[V][Z]:X=Ge[V],ae=!0):R.samples>0&&$e.useMultisampledRTT(R)===!1?X=we.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?X=Ge[Z]:X=Ge,C.copy(R.viewport),D.copy(R.scissor),z=R.scissorTest}else C.copy($).multiplyScalar(N).floor(),D.copy(B).multiplyScalar(N).floor(),z=j;if(Z!==0&&(X=ju),ye.bindFramebuffer(I.FRAMEBUFFER,X)&&J&&ye.drawBuffers(R,X),ye.viewport(C),ye.scissor(D),ye.setScissorTest(z),ae){const Se=we.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Se.__webglTexture,Z)}else if(ve){const Se=V;for(let Be=0;Be<R.textures.length;Be++){const Ge=we.get(R.textures[Be]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Be,Ge.__webglTexture,Z,Se)}}else if(R!==null&&Z!==0){const Se=we.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Se.__webglTexture,Z)}x=-1},this.readRenderTargetPixels=function(R,V,Z,J,X,ae,ve,Te=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){ye.bindFramebuffer(I.FRAMEBUFFER,Se);try{const Be=R.textures[Te],Ge=Be.format,Fe=Be.type;if(!Pe.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-J&&Z>=0&&Z<=R.height-X&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Te),I.readPixels(V,Z,J,X,De.convert(Ge),De.convert(Fe),ae))}finally{const Be=y!==null?we.get(y).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,V,Z,J,X,ae,ve,Te=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(V>=0&&V<=R.width-J&&Z>=0&&Z<=R.height-X){ye.bindFramebuffer(I.FRAMEBUFFER,Se);const Be=R.textures[Te],Ge=Be.format,Fe=Be.type;if(!Pe.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ke),I.bufferData(I.PIXEL_PACK_BUFFER,ae.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Te),I.readPixels(V,Z,J,X,De.convert(Ge),De.convert(Fe),0);const lt=y!==null?we.get(y).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,lt);const wt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sf(I,wt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ke),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ae),I.deleteBuffer(Ke),I.deleteSync(wt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,Z=0){const J=Math.pow(2,-Z),X=Math.floor(R.image.width*J),ae=Math.floor(R.image.height*J),ve=V!==null?V.x:0,Te=V!==null?V.y:0;$e.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,ve,Te,X,ae),ye.unbindTexture()};const Qu=I.createFramebuffer(),ed=I.createFramebuffer();this.copyTextureToTexture=function(R,V,Z=null,J=null,X=0,ae=null){ae===null&&(X!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=X,X=0):ae=0);let ve,Te,Se,Be,Ge,Fe,Ke,lt,wt;const pt=R.isCompressedTexture?R.mipmaps[ae]:R.image;if(Z!==null)ve=Z.max.x-Z.min.x,Te=Z.max.y-Z.min.y,Se=Z.isBox3?Z.max.z-Z.min.z:1,Be=Z.min.x,Ge=Z.min.y,Fe=Z.isBox3?Z.min.z:0;else{const pn=Math.pow(2,-X);ve=Math.floor(pt.width*pn),Te=Math.floor(pt.height*pn),R.isDataArrayTexture?Se=pt.depth:R.isData3DTexture?Se=Math.floor(pt.depth*pn):Se=1,Be=0,Ge=0,Fe=0}J!==null?(Ke=J.x,lt=J.y,wt=J.z):(Ke=0,lt=0,wt=0);const ut=De.convert(V.format),Oe=De.convert(V.type);let Mt;V.isData3DTexture?($e.setTexture3D(V,0),Mt=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?($e.setTexture2DArray(V,0),Mt=I.TEXTURE_2D_ARRAY):($e.setTexture2D(V,0),Mt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);const nt=I.getParameter(I.UNPACK_ROW_LENGTH),tn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Bi=I.getParameter(I.UNPACK_SKIP_PIXELS),nn=I.getParameter(I.UNPACK_SKIP_ROWS),Cs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,pt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Be),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ge),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fe);const yt=R.isDataArrayTexture||R.isData3DTexture,fn=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){const pn=we.get(R),Wt=we.get(V),Jt=we.get(pn.__renderTarget),Pa=we.get(Wt.__renderTarget);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Jt.__webglFramebuffer),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,Pa.__webglFramebuffer);for(let gi=0;gi<Se;gi++)yt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,we.get(R).__webglTexture,X,Fe+gi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,we.get(V).__webglTexture,ae,wt+gi)),I.blitFramebuffer(Be,Ge,ve,Te,Ke,lt,ve,Te,I.DEPTH_BUFFER_BIT,I.NEAREST);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||we.has(R)){const pn=we.get(R),Wt=we.get(V);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Qu),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,ed);for(let Jt=0;Jt<Se;Jt++)yt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pn.__webglTexture,X,Fe+Jt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pn.__webglTexture,X),fn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,ae,wt+Jt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,ae),X!==0?I.blitFramebuffer(Be,Ge,ve,Te,Ke,lt,ve,Te,I.COLOR_BUFFER_BIT,I.NEAREST):fn?I.copyTexSubImage3D(Mt,ae,Ke,lt,wt+Jt,Be,Ge,ve,Te):I.copyTexSubImage2D(Mt,ae,Ke,lt,Be,Ge,ve,Te);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else fn?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Mt,ae,Ke,lt,wt,ve,Te,Se,ut,Oe,pt.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(Mt,ae,Ke,lt,wt,ve,Te,Se,ut,pt.data):I.texSubImage3D(Mt,ae,Ke,lt,wt,ve,Te,Se,ut,Oe,pt):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ae,Ke,lt,ve,Te,ut,Oe,pt.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ae,Ke,lt,pt.width,pt.height,ut,pt.data):I.texSubImage2D(I.TEXTURE_2D,ae,Ke,lt,ve,Te,ut,Oe,pt);I.pixelStorei(I.UNPACK_ROW_LENGTH,nt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,tn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Bi),I.pixelStorei(I.UNPACK_SKIP_ROWS,nn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Cs),ae===0&&V.generateMipmaps&&I.generateMipmap(Mt),ye.unbindTexture()},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&$e.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$e.setTextureCube(R,0):R.isData3DTexture?$e.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$e.setTexture2DArray(R,0):$e.setTexture2D(R,0),ye.unbindTexture()},this.resetState=function(){T=0,A=0,y=null,ye.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const bi={bound:55,start:{x:-17.5,z:6.55,heading:Math.PI}},pa=[{id:"labrador",name:"Labrador",size:.84,length:1,girth:1.06,leg:.98,ear:"floppy",earSize:1,tail:"straight",coat:"#c48a4a",coat2:"#d9a96c",accent:"#ecd0a0",muzzle:"#e4c08d",nose:"#241a14",fluffy:.25,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.8},{id:"golden",name:"Golden Retriever",size:.9,length:1.02,girth:1.06,leg:.98,ear:"floppy",earSize:1.05,tail:"feather",coat:"#d5a25e",coat2:"#e6bd82",accent:"#f3dcb2",muzzle:"#efd3a2",nose:"#2a1d16",fluffy:.85,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.72},{id:"owczarek",name:"Owczarek niemiecki",size:1,length:1.04,girth:1.04,leg:1.05,ear:"pointy",earSize:1,tail:"saber",coat:"#a77440",coat2:"#4c3423",accent:"#d8b17c",muzzle:"#30241d",nose:"#17120f",fluffy:.45,saddle:!0,mask:!1,socks:!1,flat:!1,tug:1.02},{id:"husky",name:"Husky",size:.9,length:1,girth:1,leg:1.02,ear:"pointy",earSize:.9,tail:"curl",coat:"#707b87",coat2:"#3d454e",accent:"#f2efe8",muzzle:"#f6f3ed",nose:"#1a1716",fluffy:.85,saddle:!0,mask:!0,socks:!0,flat:!1,tug:1.25},{id:"border",name:"Border Collie",size:.84,length:1,girth:.95,leg:1.02,ear:"semi",earSize:.85,tail:"feather",coat:"#25272a",coat2:"#151719",accent:"#f1eee6",muzzle:"#f4f1eb",nose:"#141212",fluffy:.65,saddle:!1,mask:!0,socks:!0,flat:!1,tug:1.18},{id:"beagle",name:"Beagle",size:.7,length:1.04,girth:1.02,leg:.84,ear:"floppy",earSize:1.25,tail:"saber",coat:"#b5763c",coat2:"#392a20",accent:"#f2ede2",muzzle:"#f6f1e7",nose:"#211915",fluffy:.2,saddle:!0,mask:!1,socks:!0,flat:!1,tug:1},{id:"corgi",name:"Corgi",size:.66,length:1.12,girth:1.14,leg:.66,ear:"pointy",earSize:1.25,tail:"pom",coat:"#d08a42",coat2:"#ebd7b8",accent:"#f8f1e4",muzzle:"#faf4e9",nose:"#201916",fluffy:.6,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.8},{id:"jamnik",name:"Jamnik",size:.62,length:1.38,girth:.9,leg:.6,ear:"floppy",earSize:1.3,tail:"straight",coat:"#70452d",coat2:"#523120",accent:"#b98254",muzzle:"#a56e44",nose:"#1d1511",fluffy:.15,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.65},{id:"pudel",name:"Pudel miniaturowy",size:.72,length:.96,girth:.9,leg:1.02,ear:"floppy",earSize:1.15,tail:"pom",coat:"#e6d8c4",coat2:"#d2bfa8",accent:"#faf5ec",muzzle:"#f2e7d7",nose:"#231c19",fluffy:1,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.72},{id:"buldog",name:"Buldog francuski",size:.7,length:.9,girth:1.24,leg:.82,ear:"bat",earSize:1.15,tail:"pom",coat:"#c9a17a",coat2:"#e4cfb4",accent:"#f4e9d8",muzzle:"#3d3531",nose:"#171312",fluffy:.15,saddle:!1,mask:!0,socks:!1,flat:!0,tug:.45},{id:"shih",name:"Shih tzu",size:.62,length:.92,girth:1.04,leg:.78,ear:"floppy",earSize:1.12,tail:"pom",coat:"#eee6d8",coat2:"#d3c3ab",accent:"#fffdf8",muzzle:"#e3d6c3",nose:"#211a18",fluffy:1,saddle:!1,mask:!1,socks:!1,flat:!0,tug:.42},{id:"chocolate",name:"Labrador czekoladowy",size:.84,length:1,girth:1.06,leg:.98,ear:"floppy",earSize:1,tail:"straight",coat:"#5f3c29",coat2:"#7c5238",accent:"#b38259",muzzle:"#ae7d54",nose:"#150f0d",fluffy:.25,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.82}],wh=["Burek","Łatek","Luna","Bella","Figa","Tosia","Rocky","Bruno","Fifi","Oreo","Kropka","Maksio","Daisy","Nala","Gucio","Lola","Milo","Szarik","Reksio","Piorun","Czekolada","Puszek","Mokka","Frytka","Bąbel","Saba","Kubuś","Pestka","Rudi","Węgielek"],Du={Burek:{acc:"Burka",g:"m"},Łatek:{acc:"Łatka",g:"m"},Luna:{acc:"Lunę",g:"f"},Bella:{acc:"Bellę",g:"f"},Figa:{acc:"Figę",g:"f"},Tosia:{acc:"Tosię",g:"f"},Rocky:{acc:"Rocky'ego",g:"m"},Bruno:{acc:"Bruna",g:"m"},Fifi:{acc:"Fifi",g:"f"},Oreo:{acc:"Oreo",g:"m"},Kropka:{acc:"Kropkę",g:"f"},Maksio:{acc:"Maksia",g:"m"},Daisy:{acc:"Daisy",g:"f"},Nala:{acc:"Nalę",g:"f"},Gucio:{acc:"Gucia",g:"m"},Lola:{acc:"Lolę",g:"f"},Milo:{acc:"Milo",g:"m"},Szarik:{acc:"Szarika",g:"m"},Reksio:{acc:"Reksia",g:"m"},Piorun:{acc:"Pioruna",g:"m"},Czekolada:{acc:"Czekoladę",g:"f"},Puszek:{acc:"Puszka",g:"m"},Mokka:{acc:"Mokkę",g:"f"},Frytka:{acc:"Frytkę",g:"f"},Bąbel:{acc:"Bąbla",g:"m"},Saba:{acc:"Sabę",g:"f"},Kubuś:{acc:"Kubusia",g:"m"},Pestka:{acc:"Pestkę",g:"f"},Rudi:{acc:"Rudiego",g:"m"},Węgielek:{acc:"Węgielka",g:"m"}};function hi(n){return Du[n]?.acc??n}function fo(n,e,t){return Du[n]?.g==="f"?t:e}const Eh=[{label:"Spokojny",desc:"Lubi równy krok i spokojne otoczenie.",tug:.82,poop:1},{label:"Ciekawski",desc:"Węszy w każdą stronę i sprawdza każdy krzak.",tug:1.14,poop:1.05},{label:"Energiczny",desc:"Rwie do przodu, więc trzymaj smycz pewnie.",tug:1.3,poop:.95},{label:"Pieszczoch",desc:"Trzyma się blisko nogi i szuka głaskania.",tug:.72,poop:1.1},{label:"Wędrowiec",desc:"Co chwilę zmienia kierunek, jakby miał plan.",tug:1.2,poop:1},{label:"Nieśmiały",desc:"Potrzebuje spokojnego tempa i łagodnego głosu.",tug:.68,poop:1.15}],ms=[{id:0,name:"Pani Kowalska",short:"Pani Kowalska",gen:"Pani Kowalskiej",houseNo:"2",x:-44,doorOffset:-1.25,wallColor:"#f2dfc6",roof:"clay",doorColor:"#2e6a60",shutterColor:"#3c6b60",fenceColor:"#f4eee2"},{id:1,name:"Pan Marek",short:"Pan Marek",gen:"Pana Marka",houseNo:"4",x:-28,doorOffset:1.25,wallColor:"#efd9be",roof:"grey",doorColor:"#7b3b2d",shutterColor:"#70463a",fenceColor:"#e9e2d4"},{id:2,name:"Rodzina Nowaków",short:"Pani Nowak",gen:"Pani Nowak",houseNo:"6",x:-12,doorOffset:-1.25,wallColor:"#f1e1c8",roof:"clay",doorColor:"#274f6b",shutterColor:"#365a70",fenceColor:"#f5efe5"},{id:3,name:"Pani Basia",short:"Pani Basia",gen:"Pani Basi",houseNo:"8",x:4,doorOffset:1.25,wallColor:"#d5dfc8",roof:"grey",doorColor:"#8a4b2f",shutterColor:"#516a4a",fenceColor:"#f0eadf"},{id:4,name:"Pan Tomek",short:"Pan Tomek",gen:"Pana Tomka",houseNo:"10",x:20,doorOffset:-1.25,wallColor:"#efd3c2",roof:"clay",doorColor:"#38624b",shutterColor:"#6d4a3a",fenceColor:"#f3ede2"},{id:5,name:"Pani Ola",short:"Pani Ola",gen:"Pani Oli",houseNo:"12",x:36,doorOffset:1.25,wallColor:"#d6e0e3",roof:"grey",doorColor:"#b1672f",shutterColor:"#3f5e74",fenceColor:"#f6f1e7"},{id:6,name:"Pan Jacek",short:"Pan Jacek",gen:"Pana Jacka",houseNo:"14",x:51,doorOffset:-1.25,wallColor:"#f3e7d0",roof:"clay",doorColor:"#5b3a5e",shutterColor:"#5e4a69",fenceColor:"#f1ebde"}],ca=[{id:"fontanna",name:"Fontanna",area:"Plac Fontanny",x:-33,z:-34,radius:8.2,markerY:.1,icon:"fontanna"},{id:"staw",name:"Staw Łabędzi",area:"Staw Łabędzi",x:-39.6,z:-21,radius:4.6,markerY:.1,icon:"staw"},{id:"plac",name:"Plac Zabaw",area:"Plac Zabaw",x:-19.1,z:-45.1,radius:5.6,markerY:.1,icon:"plac"},{id:"wybieg",name:"Psi Wybieg",area:"Psi Wybieg",x:-46.2,z:-45,radius:5.8,markerY:.1,icon:"wybieg"}],ma=[{id:"shoes",name:"Buty biegowe",icon:"👟",tag:"TEMPO",desc:"Lżejszy krok i szybsze tempo spaceru.",effect:"+11% prędkości",costs:[70,160,300,480],color:"#e39a31"},{id:"capacity",name:"Dodatkowa smycz",icon:"🦮",tag:"PAKIET",desc:"Zabieraj na spacer o jednego psa więcej.",effect:"+1 pies w pakiecie",costs:[120,290],color:"#258078"},{id:"treats",name:"Smaczki trenera",icon:"🦴",tag:"OPANOWANIE",desc:"Psy mniej ciągną w różne strony i wolniej tracisz tempo.",effect:"−18% ciągnięcia",costs:[60,150,280],color:"#c46345"},{id:"bags",name:"Worek na odpady",icon:"🧤",tag:"NAPIWKI",desc:"Większy zasięg sprzątania i wyższy napiwek za każdą kupę.",effect:"+2 zł napiwku, +0,25 m zasięgu",costs:[50,130,250],color:"#748646"},{id:"marketing",name:"Wizytówki u sąsiadów",icon:"📣",tag:"STAWKA",desc:"Sąsiedzi płacą więcej za każde zlecenie.",effect:"+12% wynagrodzenia",costs:[90,210,380],color:"#84599e"}],rv={shoes:0,capacity:0,treats:0,bags:0,marketing:0},on={startCash:30,speedBase:4.15,maxAds:4,packBonusPerDog:.15,packSlowPerDog:.14,incidentPenalty:.08,baseTip:3,bagsTip:2,bagsRadius:.25};function Qt(n){return`${Math.round(n)} zł`}function av(n){return n===1?"1 pies":n>=2&&n<=4?`${n} psy`:`${n} psów`}const ov={asphalt:"asphalt",pavers:"pavers",grass:"grass",gravel:"gravel",plaster:"plaster",roofClay:"roof_clay",roofGrey:"roof_grey",bark:"bark",wood:"wood",brick:"brick",concrete:"concrete"};async function lv(n,e=()=>{}){const i="./".endsWith("/")?"./":".//",s=new _p,r=Math.min(8,n.capabilities.getMaxAnisotropy()),a={},o=[];let l=0,c=0;for(const[h,u]of Object.entries(ov)){a[h]={};for(const d of["diff","nor","arm"]){l+=1;const f=`${i}textures/${u}_${d}.jpg`;o.push(s.loadAsync(f).then(g=>{g.wrapS=g.wrapT=js,g.anisotropy=r,g.colorSpace=d==="diff"?Vt:Qn,g.name=`${h}_${d}`,a[h][d]=g}).catch(g=>{console.warn(`Nie udało się wczytać tekstury ${f}`,g),a[h][d]=null}).finally(()=>{c+=1,e(c/l)}))}}return await Promise.all(o),a}function Ks(n,e=1,t=1,i=0,s=0,r=0){if(!n)return null;const a=n.clone();return a.repeat.set(e,t),a.rotation=i,a.offset.set(s,r),a.needsUpdate=!0,a}function Ct(n,e,t={}){const i=n[e]||{},s=t.repeat?.[0]??1,r=t.repeat?.[1]??1,a=t.rotation??0,o=t.offset?.[0]??0,l=t.offset?.[1]??0,c=t.normalScale??1,h=new je({map:Ks(i.diff,s,r,a,o,l),normalMap:Ks(i.nor,s,r,a,o,l),roughnessMap:Ks(i.arm,s,r,a,o,l),color:t.color??16777215,roughness:t.roughness??1,metalness:t.metalness??0,normalScale:new ge(c,c),side:t.side??ti,transparent:t.transparent??!1,opacity:t.opacity??1,envMapIntensity:t.envMapIntensity??.75});return t.polygonOffset&&(h.polygonOffset=!0,h.polygonOffsetFactor=-1,h.polygonOffsetUnits=-1),h}function be(n,e=.8,t=0,i={}){return new je({color:n,roughness:e,metalness:t,...i})}function cv(n,e=.35,t=.4,i={}){return new fa({color:n,roughness:e,metalness:t,clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:1.15,...i})}function Gn(n=1234567){let e=n>>>0;return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Nt(n,e,t,i={}){const s=document.createElement("canvas");s.width=n,s.height=e;const r=s.getContext("2d");t(r,n,e);const a=new pu(s);return i.srgb!==!1&&(a.colorSpace=Vt),i.wrap&&(a.wrapS=a.wrapT=js),a.anisotropy=i.anisotropy??4,a.needsUpdate=!0,a}const po=new Map;function hv(n,e,t=700,i=1){const s=`${n}_${e}_${t}_${i}`;if(po.has(s))return po.get(s);const r=Nt(256,256,(a,o,l)=>{a.fillStyle=n,a.fillRect(0,0,o,l);const c=Gn(i*7919+13);for(let h=0;h<t;h++){const u=c()*o,d=c()*l,f=4+c()*11,g=(c()-.5)*3;a.strokeStyle=c()>.42?e:n,a.globalAlpha=.12+c()*.3,a.lineWidth=.8+c()*1.1,a.beginPath(),a.moveTo(u,d),a.quadraticCurveTo(u+g,d+f*.5,u+g*1.5,d+f),a.stroke()}a.globalAlpha=1},{wrap:!0});return po.set(s,r),r}function Wr(n,e,t,i,s=.035,r=.92){const a=hv(n,e,t,i);return new je({map:a,bumpMap:a,bumpScale:s,roughness:r,metalness:0,color:16777215,envMapIntensity:.35})}let Xr=null;function Th(){return Xr||(Xr=Nt(256,256,(n,e,t)=>{n.fillStyle="#8a8a8a",n.fillRect(0,0,e,t);const i=Gn(4242);for(let s=0;s<1500;s++){const r=i()*e,a=i()*t,o=2+i()*6,l=90+Math.floor(i()*140);n.fillStyle=`rgba(${l},${l},${l},${.35+i()*.35})`,n.beginPath(),n.ellipse(r,a,o,o*(.45+i()*.4),i()*Math.PI,0,Math.PI*2),n.fill()}},{srgb:!1,wrap:!0}),Xr)}function uv(n,e={}){return Nt(256,64,(t,i,s)=>{t.fillStyle=e.bg??"#f6f4ee",t.fillRect(0,0,i,s),t.strokeStyle="#1b2a5c",t.lineWidth=5,t.strokeRect(4,4,i-8,s-8),e.eu!==!1&&(t.fillStyle="#1e4ea6",t.fillRect(8,8,36,s-16),t.fillStyle="#ffd84a",t.font="700 22px Arial",t.textAlign="center",t.fillText("PL",26,40)),t.fillStyle="#1b1d26",t.font="800 40px Arial",t.textAlign="center",t.textBaseline="middle",t.fillText(n,i/2+16,s/2+3)})}let $r=null;function dv(){return $r||($r=Nt(256,128,(n,e,t)=>{n.clearRect(0,0,e,t);const i=Gn(9001);for(let s=0;s<22;s++){const r=34+i()*(e-68),a=52+i()*38,o=24+i()*30,l=n.createRadialGradient(r,a,2,r,a,o);l.addColorStop(0,"rgba(255,255,255,0.5)"),l.addColorStop(.55,"rgba(255,255,255,0.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=l,n.beginPath(),n.arc(r,a,o,0,Math.PI*2),n.fill()}}),$r)}const ks=new L;function gn(n,e,t,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ks.copy(e),ks[i]=0,ks.normalize();const c=.5*a/(a+o),h=1-ks.angleTo(n)/l;return Math.sign(ks[t])===1?h*c:o/(a+o)+c+c*(1-h)}class it extends _t{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new L,c=new L,h=new L(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new L,m=.5/a;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[b+0]=gn(_,c,"z","y",r,i),f[b+1]=1-gn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[b+0]=1-gn(_,c,"z","y",r,i),f[b+1]=1-gn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[b+0]=1-gn(_,c,"x","z",r,e),f[b+1]=gn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[b+0]=1-gn(_,c,"x","z",r,e),f[b+1]=1-gn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[b+0]=1-gn(_,c,"x","y",r,e),f[b+1]=1-gn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[b+0]=gn(_,c,"x","y",r,e),f[b+1]=1-gn(_,c,"y","x",r,t);break}}static fromJSON(e){return new it(e.width,e.height,e.depth,e.segments,e.radius)}}function qr(n,e,t){let i=!1;for(let s=0;s<t.length;s++){const r=t[s];if(!r.off)if(r.type==="circle"){const a=n.x-r.x,o=n.z-r.z,l=r.r+e,c=a*a+o*o;if(c<l*l){const h=Math.sqrt(c);if(h>1e-5){const u=l-h;n.x+=a/h*u,n.z+=o/h*u}else n.x+=l;i=!0}}else{const a=Math.max(r.minX,Math.min(n.x,r.maxX)),o=Math.max(r.minZ,Math.min(n.z,r.maxZ)),l=n.x-a,c=n.z-o,h=l*l+c*c;if(h<e*e){if(h>1e-8){const u=Math.sqrt(h),d=e-u;n.x+=l/u*d,n.z+=c/u*d}else{const u=n.x-r.minX,d=r.maxX-n.x,f=n.z-r.minZ,g=r.maxZ-n.z,_=Math.min(u,d,f,g);_===u?n.x=r.minX-e:_===d?n.x=r.maxX+e:_===f?n.z=r.minZ-e:n.z=r.maxZ+e}i=!0}}}return i}const Yr=new L(.44,.72,.52).normalize();function fv(n,e,t){const i=[],s=[],r=Gn(778899),a=new _t(1,1,1),o=new gt(1,12,10),l=Ks(Th(),3,3),c=(U,O=.93)=>new je({color:U,roughness:O,metalness:0,bumpMap:l,bumpScale:.09,envMapIntensity:.35}),h=Ks(Th(),5,2),u={grass:Ct(t,"grass",{repeat:[40,40],color:13623465,normalScale:.85}),road:Ct(t,"asphalt",{repeat:[30,2.2],color:9409176,normalScale:1,roughness:1}),sidewalk:Ct(t,"pavers",{repeat:[42,1.08],color:15920095,normalScale:.9}),walkway:Ct(t,"pavers",{repeat:[1.15,4.2],color:15920095,normalScale:.9}),lot:Ct(t,"asphalt",{repeat:[6.5,5.4],color:9014418,normalScale:1}),path:Ct(t,"gravel",{repeat:[1,1],color:15984855,normalScale:.9,side:St,polygonOffset:!0}),plaza:Ct(t,"concrete",{repeat:[7,7],color:14076603,rotation:.35}),concrete:Ct(t,"concrete",{repeat:[2,2],color:13354942}),stone:Ct(t,"concrete",{repeat:[2.5,2.5],color:12893873,normalScale:1.15}),curb:Ct(t,"concrete",{repeat:[28,.25],color:13947078}),brick:Ct(t,"brick",{repeat:[3,1.5],color:14532530}),roofClay:Ct(t,"roofClay",{repeat:[4.5,1.7],color:16115935,normalScale:1.1}),roofGrey:Ct(t,"roofGrey",{repeat:[4.5,1.7],color:13225162,normalScale:1.1}),bark:Ct(t,"bark",{repeat:[1,2],color:13482145,normalScale:1.1}),wood:Ct(t,"wood",{repeat:[2,1],color:14200969}),benchWood:Ct(t,"wood",{repeat:[1.6,.7],color:14727050}),hedge:new je({color:4023603,roughness:.95,bumpMap:h,bumpScale:.13,envMapIntensity:.3}),leafA:c(4615985),leafB:c(5537593),leafC:c(6524739),leafD:c(4022832),leafWarm:c(8097086),trim:be(15525077,.62),frame:be(15855075,.55),glass:new fa({color:2045763,roughness:.07,metalness:.28,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.55}),warmGlass:new fa({color:12094290,roughness:.16,metalness:.15,clearcoat:1,clearcoatRoughness:.08,emissive:7226133,emissiveIntensity:.38,envMapIntensity:.85}),iron:be(2042406,.55,.45),metal:be(10133923,.35,.75),chrome:be(14146524,.18,.9),brass:be(12950083,.3,.8),terracotta:be(11887939,.86),soil:be(4994856,.96),lineWhite:be(15657178,.78),lineYellow:be(15053884,.75),lampGlow:be(16770221,.4,0,{emissive:16760418,emissiveIntensity:1.25}),darkGreen:be(1522994,.62),brandAmber:be(15771179,.55),shopCream:be(15787730,.8),red:be(12864053,.6),yellow:be(15382079,.58),teal:be(2195581,.5,.15),blue:be(2909852,.52,.15),sand:new je({color:14138764,roughness:.97,envMapIntensity:.3}),mulch:new je({color:8084030,roughness:.98,envMapIntensity:.25}),waterPipe:be(13156520,.9)},d=(U,O,F,W=0,N=0,G=0,Y=!1,$=!0)=>{const B=new Ye(O,F);return B.position.set(W,N,G),B.castShadow=Y,B.receiveShadow=$,U.add(B),B},f=(U,O,F,W,N,G=0,Y=0,$=0,B={})=>{const j=new Ye(a,O);return j.scale.set(F,W,N),j.position.set(G,Y,$),B.rot&&j.rotation.set(B.rot[0],B.rot[1],B.rot[2]),j.castShadow=B.cast??!1,j.receiveShadow=B.recv??!0,U.add(j),j},g=(U,O,F,W,N,G,Y=0,$=0,B=0,j={})=>{const ee=new Ye(new Yt(F,W,N,G,1,j.open??!1),O);return ee.position.set(Y,$,B),j.rot&&ee.rotation.set(j.rot[0],j.rot[1],j.rot[2]),ee.castShadow=j.cast??!1,ee.receiveShadow=j.recv??!0,U.add(ee),ee},_=(U,O,F,W,N,G=0,Y=0,$=0,B={})=>{const j=new Ye(o,O);return j.scale.set(F,W,N),j.position.set(G,Y,$),B.rot&&j.rotation.set(B.rot[0],B.rot[1],B.rot[2]),j.castShadow=B.cast??!0,j.receiveShadow=B.recv??!0,U.add(j),j},m=(U,O,F,W,N,G,Y=0,$=0,B=0,j={})=>{const ee=new Ye(new it(F,W,N,j.seg??2,G),O);return ee.position.set(Y,$,B),j.rot&&ee.rotation.set(j.rot[0],j.rot[1],j.rot[2]),ee.castShadow=j.cast??!0,ee.receiveShadow=j.recv??!0,U.add(ee),ee},p=(U,O,F,W,N,G,Y=8,$=!0)=>{const B=new L().subVectors(W,F),j=B.length(),ee=new Ye(new Yt(G,N,j,Y),O);return ee.position.copy(F).addScaledVector(B,.5),ee.quaternion.setFromUnitVectors(new L(0,1,0),B.normalize()),ee.castShadow=$,ee.receiveShadow=!0,U.add(ee),ee},b=(U,O,F,W,N="")=>{const G={type:"box",minX:U,maxX:O,minZ:F,maxZ:W,tag:N};return i.push(G),G},v=(U,O,F,W="")=>{const N={type:"circle",x:U,z:O,r:F,tag:W};return i.push(N),N},M=(U,O,F,W,N,G,Y={})=>{const $=Y.y??0;for(let B=0;B<N;B++){const j=r()*Math.PI*2,ee=Math.sqrt(r());s.push({x:U+Math.cos(j)*F*ee,z:O+Math.sin(j)*W*ee,y:$+.16+r()*.16,s:.045+r()*.04,color:G[Math.floor(r()*G.length)]})}if(Y.bed!==!1){const B=_(n,u.hedge,F*.95,.12,W*.95,U,$+.06,O,{cast:!1});B.receiveShadow=!0;const j=_(n,u.soil,F,.08,W,U,$+.03,O,{cast:!1});j.position.y=$+.025}},w={topColor:{value:new Ce("#3f80cf")},horizonColor:{value:new Ce("#d9e8f2")},lowColor:{value:new Ce("#c2d4dc")},sunColor:{value:new Ce("#fff1cf")},sunDir:{value:Yr.clone()}},T=new Hn({uniforms:w,side:Zt,depthWrite:!1,fog:!1,vertexShader:`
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
    `}),A=new Ye(new gt(260,32,18),T);A.frustumCulled=!1,A.renderOrder=-10,n.add(A);const y=dv(),x=Gn(5511);for(let U=0;U<13;U++){const O=U/13*Math.PI*2+x()*.35,F=105+x()*75,W=new bs({map:y,transparent:!0,opacity:.42+x()*.3,depthWrite:!1,fog:!1,color:16777215}),N=new ar(W);N.position.set(Math.cos(O)*F,42+x()*34,Math.sin(O)*F);const G=38+x()*36;N.scale.set(G,G*.4,1),N.renderOrder=-8,n.add(N)}const S=new vp(14281727,7827804,.92);n.add(S);const C=new Qc(16773330,2.65);C.castShadow=!0,C.shadow.mapSize.set(2048,2048),C.shadow.camera.left=-34,C.shadow.camera.right=34,C.shadow.camera.top=34,C.shadow.camera.bottom=-34,C.shadow.camera.near=1,C.shadow.camera.far=160,C.shadow.bias=-35e-5,C.shadow.normalBias=.035,C.shadow.radius=2.2,n.add(C),n.add(C.target);const D=new Qc(12441599,.35);D.position.set(-25,30,-35),n.add(D),n.fog=new ql(12966374,.0049);try{const U=new Rl(e),O=new du,F=new Ye(new gt(60,24,12),T);O.add(F);const W=new Ye(new xt(200,200),new en({color:7633762}));W.rotation.x=-Math.PI/2,W.position.y=-2,O.add(W);const N=U.fromScene(O,.02,.1,150);n.environment=N.texture,n.environmentIntensity=.72,U.dispose(),F.geometry.dispose(),W.geometry.dispose(),W.material.dispose()}catch(U){console.warn("Nie udało się wygenerować środowiska PBR",U)}const z=(U,O)=>{C.target.position.set(U,0,O),C.position.set(U+Yr.x*70,Yr.y*70,O+Yr.z*70),C.target.updateMatrixWorld()};return z(0,0),{scene:n,renderer:e,assets:t,colliders:i,flowerData:s,rng:r,mats:u,unitBox:a,unitSphere:o,mesh:d,box:f,cyl:g,sphere:_,rbox:m,limb:p,addBoxCol:b,addCircleCol:v,addFlowerPatch:M,updateSun:z,sun:C,hemi:S,sky:A,skyMat:T,skyUniforms:w}}const jt={x:-33,z:-34,r:8.9,ringR:7.45};function Bs(n,e,t,i,s,r={}){const a=!!r.closed,o=r.samples??84,l=new Ql(e.map(b=>new L(b[0],0,b[1])),a,"centripetal");l.arcLengthDivisions=240;const c=[],h=[],u=[],d=t/2;let f=0,g=null;const _=new L;for(let b=0;b<=o;b++){const v=b/o,M=l.getPointAt(v),w=l.getTangentAt(v);if(_.set(-w.z,0,w.x).normalize(),g&&(f+=M.distanceTo(g)),g=M,c.push(M.x+_.x*d,i,M.z+_.z*d,M.x-_.x*d,i,M.z-_.z*d),h.push(0,f/1.45,t/1.45,f/1.45),b>0){const T=(b-1)*2,A=T+1,y=b*2,x=y+1;u.push(T,y,A,A,y,x)}}const m=new Pt;m.setAttribute("position",new Qe(c,3)),m.setAttribute("uv",new Qe(h,2)),m.setIndex(u),m.computeVertexNormals();const p=n.mesh(n.scene,m,s,0,0,0,!1,!0);return p.renderOrder=1,p}function pv(){return Nt(1024,160,(n,e,t)=>{n.fillStyle="#173d32",n.fillRect(0,0,e,t),n.strokeStyle="#e9b04a",n.lineWidth=6,n.strokeRect(9,9,e-18,t-18),n.fillStyle="#f3c462";const i=96,s=96;n.beginPath(),n.ellipse(i,s+12,24,20,0,0,Math.PI*2),n.fill();for(const[r,a,o]of[[-26,-14,10],[-9,-27,10],[9,-27,10],[26,-14,10]])n.beginPath(),n.ellipse(i+r,s+a,o,o*1.2,0,0,Math.PI*2),n.fill();n.fillStyle="#f6efe1",n.textAlign="left",n.textBaseline="middle",n.font='700 70px "Fraunces Variable", Georgia, serif',n.fillText("Park Czterech Łap",160,76),n.fillStyle="#e9b04a",n.font='700 21px "Manrope Variable", Arial, sans-serif',n.fillText("OSIEDLE ZIELONE WZGÓRZE  •  EST. 1998",164,128)})}function mv(){return Nt(128,128,(n,e,t)=>{n.fillStyle="#1d5da8",n.beginPath(),n.roundRect(4,4,e-8,t-8,12),n.fill(),n.strokeStyle="#f7f7f2",n.lineWidth=5,n.stroke(),n.fillStyle="#f7f7f2",n.beginPath(),n.moveTo(64,18),n.lineTo(112,104),n.lineTo(16,104),n.closePath(),n.fill(),n.fillStyle="#1a1c20",n.beginPath(),n.arc(64,50,7,0,Math.PI*2),n.fill(),n.lineWidth=6,n.strokeStyle="#1a1c20",n.lineCap="round",n.beginPath(),n.moveTo(64,59),n.lineTo(62,78),n.lineTo(53,95),n.moveTo(62,78),n.lineTo(73,95),n.moveTo(63,63),n.lineTo(50,72),n.moveTo(63,63),n.lineTo(77,70),n.stroke(),n.fillStyle="#1a1c20";for(let i=0;i<4;i++)n.fillRect(40+i*13,97,8,4)})}function gv(){return Nt(128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.fillStyle="#3b3a38",n.beginPath(),n.arc(64,64,61,0,Math.PI*2),n.fill(),n.strokeStyle="#5b5954",n.lineWidth=4,n.beginPath(),n.arc(64,64,54,0,Math.PI*2),n.stroke(),n.strokeStyle="#2b2a28",n.lineWidth=3;for(let i=-3;i<=3;i++)n.beginPath(),n.moveTo(64+i*12,22),n.lineTo(64+i*12,106),n.stroke();n.beginPath(),n.arc(64,64,20,0,Math.PI*2),n.stroke()})}function _v(n){const{scene:e,mats:t}=n,i=n.mesh(e,new xt(170,170),t.grass,0,0,0,!1,!0);i.rotation.x=-Math.PI/2,i.receiveShadow=!0;const s=n.mesh(e,new xt(140,8.6),t.road,0,.028,0,!1,!0);s.rotation.x=-Math.PI/2;for(const w of[-1,1])n.box(e,t.sidewalk,128,.09,3.08,0,.012,w*5.84,{recv:!0}),n.box(e,t.curb,128,.2,.2,0,.045,w*4.29,{recv:!0,cast:!0}),n.box(e,t.lineWhite,128,.012,.09,0,.041,w*3.68,{recv:!0});n.box(e,t.lineWhite,128,.012,.09,0,.041,-3.68,{recv:!0});const r=[-17.5,40.6];for(let w=-62;w<=62;w+=5.2)r.some(T=>Math.abs(w-T)<3.4)||n.box(e,t.lineWhite,2.25,.012,.13,w,.041,0,{recv:!0});for(const w of r){for(let T=-3.3;T<=3.31;T+=1.1)n.box(e,t.lineWhite,3.35,.012,.56,w,.042,T,{recv:!0});n.box(e,t.lineWhite,.32,.012,3.5,w-3.1,.041,2.05,{recv:!0}),n.box(e,t.lineWhite,.32,.012,3.5,w+3.1,.041,-2.05,{recv:!0})}const a=new je({map:gv(),transparent:!0,roughness:.62,metalness:.5,depthWrite:!1});for(const[w,T]of[[-7,1.15],[9,-1.2],[27,1.2],[50,-1.1]]){const A=n.mesh(e,new pi(.37,24),a,w,.043,T,!1,!1);A.rotation.x=-Math.PI/2}const o=new je({map:mv(),roughness:.55,metalness:.15}),l=(w,T,A)=>{const y=new ke;y.position.set(w,0,T),y.rotation.y=A,e.add(y),n.cyl(y,t.metal,.034,.04,2.75,8,0,1.4,0,{cast:!0}),n.box(y,t.frame,.62,.62,.035,0,2.72,.025,{cast:!0});const x=n.mesh(y,new xt(.56,.56),o,0,2.72,.047,!1,!1);x.castShadow=!1,n.addCircleCol(w,T,.13,"sign")};for(const w of r)l(w-3.8,4.92,0),l(w+3.8,-4.92,Math.PI);const c=new _t(.034,1.05,.034),h=(w,T,A,y,x={})=>{const S=A-w,C=y-T,D=Math.hypot(S,C),z=new ke;z.position.set((w+A)/2,0,(T+y)/2),z.rotation.y=Math.atan2(-C,S),e.add(z),n.box(z,t.stone,D,.34,.32,0,.17,0,{cast:!0}),n.box(z,t.iron,D,.07,.055,0,1.5,0,{cast:!0}),n.box(z,t.iron,D,.05,.05,0,.43,0,{});const U=Math.max(2,Math.round(D/.34)),O=new Yl(c,t.iron,U),F=new rt;for(let W=0;W<U;W++){const N=-D/2+(W+.5)*(D/U);F.makeTranslation(N,.96,0),O.setMatrixAt(W,F)}if(O.instanceMatrix.needsUpdate=!0,O.castShadow=!0,O.receiveShadow=!0,z.add(O),x.pillars!==!1){const W=Math.max(1,Math.round(D/10));for(let N=0;N<=W;N++){if(!x.ends&&(N===0||N===W))continue;const G=-D/2+N/W*D;n.box(z,t.stone,.5,1.72,.5,G,.86,0,{cast:!0}),n.box(z,t.concrete,.62,.13,.62,G,1.78,0,{cast:!0}),n.sphere(z,t.concrete,.18,.15,.18,G,1.96,0,{cast:!0})}}x.collider!==!1&&(Math.abs(S)<.01?n.addBoxCol(w-.22,w+.22,Math.min(T,y),Math.max(T,y),"park-fence"):n.addBoxCol(Math.min(w,A),Math.max(w,A),T-.22,T+.22,"park-fence"))};h(-56,-8.55,-20.55,-8.55,{ends:!0,pillars:!1}),h(-14.45,-8.55,-9.55,-8.55,{ends:!0,pillars:!1}),h(-9.55,-8.55,-9.55,-56,{ends:!0}),h(-56,-8.55,-56,-56,{ends:!0,pillars:!1}),h(-56,-56,-9.55,-56,{ends:!0});const u=-8.55,d=[-20.55,-14.45];for(const w of d)n.box(e,t.stone,.86,.45,.86,w,.225,u,{cast:!0}),n.box(e,t.stone,.68,2.35,.68,w,1.6,u,{cast:!0}),n.box(e,t.concrete,.84,.16,.84,w,2.85,u,{cast:!0}),n.box(e,t.concrete,.62,.12,.62,w,2.98,u,{cast:!0}),n.box(e,t.iron,.3,.06,.3,w,3.08,u,{cast:!0}),n.sphere(e,t.lampGlow,.14,.17,.14,w,3.25,u,{cast:!1,recv:!1}),n.cyl(e,t.iron,.03,.21,.13,4,w,3.48,u,{rot:[0,Math.PI/4,0],cast:!0}),n.sphere(e,t.brass,.045,.05,.045,w,3.58,u,{cast:!1}),n.addCircleCol(w,u,.48,"gate");const f=new ba(new L(d[0],2.98,u),new L(-17.5,3.82,u),new L(d[1],2.98,u)),g=n.mesh(e,new Ea(f,28,.055,7,!1),t.iron,0,0,0,!0,!1);g.castShadow=!0;for(const w of[-19.2,-15.8])n.box(e,t.iron,.035,.42,.035,w,3.2,u,{});const _=pv(),m=new je({map:_,roughness:.62,metalness:.05});n.box(e,t.darkGreen,4.62,.72,.11,-17.5,2.99,u,{cast:!0});const p=n.mesh(e,new xt(4.52,.67),m,-17.5,2.99,u+.06,!1,!1),b=n.mesh(e,new xt(4.52,.67),m,-17.5,2.99,u-.06,!1,!1);b.rotation.y=Math.PI,p.castShadow=!1,b.castShadow=!1;const v=n.mesh(e,new pi(jt.r,64),t.plaza,jt.x,.05,jt.z,!1,!0);v.rotation.x=-Math.PI/2;const M=[];for(let w=0;w<20;w++){const T=w/20*Math.PI*2;M.push([jt.x+Math.cos(T)*jt.ringR,jt.z+Math.sin(T)*jt.ringR])}return Bs(n,M,2.4,.074,t.path,{closed:!0,samples:120}),Bs(n,[[-17.5,-8.35],[-17.65,-11.6],[-19.3,-14.9],[-22.3,-18.2],[-24.8,-21.9],[-26.1,-25.3],[-27.55,-28.95]],2.7,.07,t.path,{samples:70}),Bs(n,[[-38.15,-28.55],[-38.15,-25.1],[-38.75,-22],[-39.1,-18.7],[-39.9,-15.5],[-41.7,-12.6]],2.5,.07,t.path,{samples:60}),Bs(n,[[-27.2,-38.68],[-25.2,-40.65],[-22.6,-42.2],[-20.4,-43.15],[-19.2,-43.95]],2.5,.07,t.path,{samples:44}),Bs(n,[[-38.7,-38.8],[-41.5,-40.75],[-43.8,-42.55],[-45.1,-43.65],[-46.15,-44.2]],2.5,.07,t.path,{samples:44}),{ground:i,road:s,crosswalks:r,PLAZA:jt}}function Aa(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Pt;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Ah(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const g=Ah(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ah(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Bt(a,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const ic=new rt,mo=new rt;function sc(n,e,t){for(const i of n.children)e.has(i)||(i.isMesh&&t.push(i),i.children&&i.children.length&&sc(i,e,t))}function Uu(n){const e=n.geometry;if(!e||!e.attributes||!e.attributes.position)return null;const t=e.index?e.toNonIndexed():e.clone();for(const s of Object.keys(t.attributes))s!=="position"&&s!=="normal"&&t.deleteAttribute(s);if(t.attributes.normal||t.computeVertexNormals(),mo.multiplyMatrices(ic,n.matrixWorld),t.applyMatrix4(mo),mo.determinant()<0){const s=t.index;if(s)for(let r=0;r<s.count;r+=3){const a=s.getX(r+1);s.setX(r+1,s.getX(r+2)),s.setX(r+2,a)}else{const r=t.attributes.position.array,a=t.attributes.normal.array;for(let o=0;o<r.length;o+=9)for(let l=0;l<3;l++){let c=o+3+l,h=o+6+l,u=r[c];r[c]=r[h],r[h]=u,u=a[c],a[c]=a[h],a[h]=u}}}return t}let go=null;function vv(){return go||(go=new je({vertexColors:!0,roughness:.8,metalness:.04,side:St})),go}function xv(n,e=vv()){const t=new Set(n),i=[];for(const s of n){s.updateWorldMatrix(!0,!0),ic.copy(s.matrixWorld).invert();const r=[];sc(s,t,r);const a=r.filter(h=>{const u=h.material;return u&&!Array.isArray(u)&&!u.map&&!u.transparent&&u.color&&!h.isInstancedMesh});if(!a.length)continue;const o=[];for(const h of a){const u=Uu(h);if(!u)continue;const d=h.material.color,f=u.attributes.position.count,g=new Float32Array(f*3);for(let _=0;_<f;_++)g[_*3]=d.r,g[_*3+1]=d.g,g[_*3+2]=d.b;u.setAttribute("color",new Bt(g,3)),o.push(u)}if(!o.length)continue;const l=Aa(o,!1);for(const h of o)h.dispose();if(!l)continue;l.computeBoundingBox(),l.computeBoundingSphere();const c=new Ye(l,e);c.castShadow=!0,c.receiveShadow=!0,s.add(c);for(const h of a)h.parent&&h.parent.remove(h);i.push(c)}return i}function ga(n){const e=new Set(n),t=[];for(const i of n){i.updateWorldMatrix(!0,!0),ic.copy(i.matrixWorld).invert();const s=[];sc(i,e,s);const r=new Map;for(const a of s){const o=a.material;if(!o||Array.isArray(o)||o.transparent||!a.geometry||!a.geometry.attributes||!a.geometry.attributes.position)continue;const l=`${o.uuid}|${a.castShadow?1:0}|${a.receiveShadow?1:0}`;let c=r.get(l);c||(c={mat:o,cast:a.castShadow,recv:a.receiveShadow,meshes:[]},r.set(l,c)),c.meshes.push(a)}for(const a of r.values()){if(a.meshes.length<2)continue;const o=[];for(const h of a.meshes){const u=Uu(h);u&&o.push(u)}if(o.length<2){o.forEach(h=>h.dispose());continue}const l=Aa(o,!1);for(const h of o)h.dispose();if(!l)continue;l.computeBoundingBox(),l.computeBoundingSphere();const c=new Ye(l,a.mat);c.castShadow=a.cast,c.receiveShadow=a.recv,i.add(c);for(const h of a.meshes)h.parent&&h.parent.remove(h);t.push(c)}}return t}function Mv(n,e){const t=new Ce(e),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return n.setAttribute("color",new Bt(s,3)),n}const _o={x:-33,z:-34},Zr={x:-47,z:-19,r:6};function yv(){return new Hn({transparent:!0,depthWrite:!1,side:St,uniforms:{time:{value:0},deepColor:{value:new Ce("#1e545d")},shallowColor:{value:new Ce("#71b0a4")},skyColor:{value:new Ce("#c2ddf0")},sunColor:{value:new Ce("#fff1cf")}},vertexShader:`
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
    `})}function vo(n,e){const t=new ke,i=new je({color:e,roughness:.85}),s=new je({color:15242030,roughness:.6});n.sphere(t,i,.26,.19,.42,0,.16,0,{cast:!0}),n.sphere(t,i,.15,.12,.22,0,.2,-.3,{cast:!0,rot:[-.5,0,0]});const r=n.cyl(t,i,.075,.1,.28,10,0,.34,.27,{cast:!0});r.rotation.x=.25,n.sphere(t,i,.13,.13,.14,0,.5,.33,{cast:!0});const a=n.mesh(t,new ps(.065,.18,10),s,0,.48,.49,!0,!1);a.rotation.x=Math.PI/2;const o=new je({color:1446416,roughness:.3});return n.sphere(t,o,.018,.018,.018,-.085,.54,.4,{cast:!1}),n.sphere(t,o,.018,.018,.018,.085,.54,.4,{cast:!1}),ga([t]),t}function Sv(n){const{scene:e,mats:t}=n,i=Gn(98765),s=yv(),r=new pi(1,48),a=(N,G,Y,$)=>{const B=n.mesh(e,r,s,N,G,Y,!1,!1);return B.scale.set($,$,1),B.rotation.x=-Math.PI/2,B.renderOrder=2,B},o=_o.x,l=_o.z;n.cyl(e,t.stone,3.18,3.36,.62,48,o,.36,l,{cast:!0});const c=n.mesh(e,new fi(3.14,.16,10,56),t.concrete,o,.7,l,!0,!0);c.rotation.x=Math.PI/2,c.scale.z=1,n.cyl(e,t.stone,2.9,2.9,.08,48,o,.1,l,{cast:!1}),a(o,.665,l,2.88);const h=new en({color:15924223,transparent:!0,opacity:.22,depthWrite:!1}),u=n.mesh(e,new yn(2.68,2.86,56),h,o,.674,l,!1,!1);u.rotation.x=-Math.PI/2,n.cyl(e,t.stone,.92,1.08,.22,28,o,.23,l,{cast:!0}),n.cyl(e,t.concrete,.42,.6,.86,24,o,.76,l,{cast:!0}),n.cyl(e,t.stone,1.32,.94,.28,36,o,1.25,l,{cast:!0});const d=n.mesh(e,new fi(1.28,.065,8,40),t.concrete,o,1.385,l,!0,!0);d.rotation.x=Math.PI/2,a(o,1.39,l,1.21),n.cyl(e,t.stone,.25,.36,.96,20,o,1.86,l,{cast:!0}),n.cyl(e,t.stone,1,.72,.24,32,o,2.44,l,{cast:!0});const f=n.mesh(e,new fi(.97,.055,8,36),t.concrete,o,2.56,l,!0,!0);f.rotation.x=Math.PI/2,a(o,2.565,l,.89),n.cyl(e,t.stone,.09,.16,.34,14,o,2.76,l,{cast:!0}),n.sphere(e,t.concrete,.17,.19,.17,o,2.99,l,{cast:!0}),n.cyl(e,t.brass,.025,.06,.2,10,o,3.2,l,{cast:!0}),n.addCircleCol(o,l,3.38,"fountain");const g=new en({color:15333119,transparent:!0,opacity:.5,depthWrite:!1}),_=new ke;e.add(_);const m=(N,G,Y,$,B,j,ee,de,H,K=.032)=>{const ne=new ba(new L(N,G,Y),new L($,B,j),new L(ee,de,H)),ce=n.mesh(_,new Ea(ne,14,K,6,!1),g,0,0,0,!1,!1);return ce.renderOrder=3,ce};for(let N=0;N<8;N++){const G=N/8*Math.PI*2+.2,Y=Math.cos(G),$=Math.sin(G);m(o+Y*.12,3.18,l+$*.12,o+Y*1.28,4.12,l+$*1.28,o+Y*2.08,.74,l+$*2.08,.034)}for(let N=0;N<6;N++){const G=N/6*Math.PI*2+.5,Y=Math.cos(G),$=Math.sin(G);m(o+Y*.22,2.1,l+$*.22,o+Y*.72,2.32,l+$*.72,o+Y*1.1,1.46,l+$*1.1,.022)}const p=n.mesh(_,new Yt(.035,.06,.8,10),g,o,3.55,l,!1,!1);p.renderOrder=3,n.sphere(_,g,.1,.14,.1,o,3.96,l,{cast:!1,recv:!1});const b=Zr.x,v=Zr.z,M=Zr.r;a(b,.086,v,M);const w=n.mesh(e,new yn(M-.02,M+.62,64),t.stone,b,.064,v,!1,!0);w.rotation.x=-Math.PI/2;const T=n.mesh(e,new yn(M-.55,M-.02,64),new en({color:15333119,transparent:!0,opacity:.12,depthWrite:!1}),b,.092,v,!1,!1);T.rotation.x=-Math.PI/2;const A=new wa(1,1);for(let N=0;N<20;N++){const G=N/20*Math.PI*2+i()*.16,Y=M+.58+i()*.15,$=.24+i()*.24,B=n.sphere(e,N%3===0?t.concrete:t.stone,$*(1+i()*.4),$*.62,$,b+Math.cos(G)*Y,.1+$*.18,v+Math.sin(G)*Y,{cast:N%2===0});B.geometry=A,B.rotation.set(i()*.5,i()*Math.PI,i()*.4)}n.addCircleCol(b,v,M+.18,"pond");const y=new je({color:5211976,roughness:.72,side:St}),x=[[-45.4,-20.9,.42],[-48.9,-17.5,.36],[-46.2,-22.9,.34],[-50.6,-21.2,.44],[-45.2,-16.9,.3],[-49.8,-15.4,.35],[-44.4,-19.1,.27],[-48.4,-22.6,.3]];for(let N=0;N<x.length;N++){const[G,Y,$]=x[N],B=n.mesh(e,new pi($,16,.35,Math.PI*2-.5),y,G,.1+N*.001,Y,!1,!0);if(B.rotation.x=-Math.PI/2,B.rotation.z=i()*Math.PI*2,N===1||N===4){const j=new ke;j.position.set(G,.13,Y);const ee=new je({color:N===1?16037058:16180146,roughness:.7});for(let de=0;de<6;de++){const H=de/6*Math.PI*2,K=n.sphere(j,ee,.075,.035,.16,Math.cos(H)*.08,.06,Math.sin(H)*.08,{cast:!1});K.rotation.y=-H+Math.PI/2,K.rotation.x=-.45}n.sphere(j,t.yellow,.06,.045,.06,0,.08,0,{cast:!1}),e.add(j)}}const S=new Yt(.018,.026,1.5,5),C=new je({color:6126654,roughness:.9}),D=new je({color:5913895,roughness:.9});for(const[N,G,Y]of[[-52.6,-15.6,9],[-51.8,-23.4,8],[-48.8,-13,7],[-42.6,-25,6]])for(let $=0;$<Y;$++){const B=N+(i()-.5)*1.3,j=G+(i()-.5)*1.3,ee=1+i()*.8,de=n.mesh(e,S,C,B,.06+ee*.45,j,!1,!1);de.scale.set(1,ee/1.5,1),de.rotation.z=(i()-.5)*.18,de.rotation.x=(i()-.5)*.18,$%2===0&&n.cyl(e,D,.055,.055,.3,7,B+.02,.1+ee*.86,j,{cast:!1})}const z=[],U=vo(n,16052452),O=vo(n,15326402),F=vo(n,10255706);for(const N of[U,O,F])N.userData.dynamic=!0;return e.add(U,O,F),z.push({g:U,r:2.2,speed:.085,phase:.4,dir:1,scale:1},{g:O,r:2.7,speed:-.07,phase:3.1,dir:-1,scale:.95},{g:F,r:1.5,speed:.06,phase:5,dir:1,scale:.72}),{waterMat:s,update:(N,G)=>{s.uniforms.time.value=G;const Y=.42+Math.sin(G*3.1)*.08;g.opacity=Y,p.scale.y=1+Math.sin(G*5.5)*.06;for(const $ of z){const B=$.phase+G*$.speed,j=b+Math.cos(B)*$.r,ee=v+Math.sin(B)*$.r*.8;$.g.position.set(j,.06+Math.sin(G*1.8+$.phase)*.018,ee);const de=-Math.sin(B)*$.r*$.speed,H=Math.cos(B)*$.r*.8*$.speed;$.g.rotation.y=Math.atan2(de,H),$.g.rotation.z=Math.sin(G*1.3+$.phase)*.05,$.g.rotation.x=Math.sin(G*1.1+$.phase*2)*.04,$.g.scale.setScalar($.scale)}},FOUNTAIN:_o,POND:Zr}}const _a=[14966126,15764028,15976523,16052195,13199285,14832959,16099517],bv=new it(.085,.62,.036,1,.015);function wv(n){return Nt(160,128,(e,t,i)=>{e.clearRect(0,0,t,i),e.fillStyle="#1b4036",e.beginPath(),e.roundRect(6,6,t-12,i-12,18),e.fill(),e.strokeStyle="#e3b054",e.lineWidth=5,e.stroke(),e.fillStyle="#f6efe1",e.font='700 82px "Fraunces Variable", Georgia, serif',e.textAlign="center",e.textBaseline="middle",e.fillText(String(n),t/2,i/2+4)})}function Jr(n,e,t,i,s,r,a,o={}){const l=r-i,c=a-s,h=Math.hypot(l,c);if(h<.2)return;const u=new ke;u.position.set((i+r)/2,0,(s+a)/2),u.rotation.y=Math.atan2(-c,l),e.add(u),n.box(u,t,h,.055,.045,0,.24,0,{cast:!1}),n.box(u,t,h,.055,.045,0,.52,0,{cast:!1});const d=Math.max(2,Math.floor(h/.205)),f=Math.atan2(-c,l),g=Math.cos(f),_=Math.sin(f),m=e.position.x+(i+r)/2,p=e.position.z+(s+a)/2,b=n._picketList||(n._picketList=[]);for(let v=0;v<d;v++){const M=-h/2+(v+.5)*(h/d),w=new rt().makeRotationY(f);w.setPosition(m+g*M,.42,p-_*M),b.push({m:w,mat:t})}if(o.posts!==!1)for(const v of[-h/2,h/2])n.rbox(u,t,.13,.86,.13,.025,v,.43,0,{cast:!0}),n.rbox(u,t,.19,.07,.19,.025,v,.88,0,{cast:!0})}function xo(n,e,t,i={}){const s=new ke,{mats:r}=n;if(n.box(s,r.frame,e+.2,t+.2,.1,0,0,-.02,{}),n.box(s,i.warm?r.warmGlass:r.glass,e,t,.055,0,0,-.08,{recv:!1}),n.box(s,r.frame,.055,t,.045,0,0,-.112,{}),n.box(s,r.frame,e,.055,.045,0,0,-.112,{}),e>1.25&&(n.box(s,r.frame,.04,t,.04,-e*.24,0,-.114,{}),n.box(s,r.frame,.04,t,.04,e*.24,0,-.114,{})),n.box(s,r.concrete,e+.36,.09,.22,0,-t/2-.15,-.08,{cast:!1}),i.shutter)for(const a of[-1,1]){n.rbox(s,i.shutter,.34,t+.14,.075,.025,a*(e/2+.33),0,-.045,{cast:!1});for(let o=-2;o<=2;o++)n.box(s,i.shutterDark,.245,.025,.022,a*(e/2+.33),o*(t*.16),-.09,{recv:!1})}if(i.flowerBox){n.rbox(s,r.wood,e*.82,.2,.26,.035,0,-t/2-.31,-.2,{cast:!1});for(let a=0;a<5;a++){const o=(a-2)*(e*.16);n.sphere(s,r.hedge,.12,.1,.13,o,-t/2-.16,-.2,{cast:!1});const l=new je({color:_a[(a+(i.seed??0))%_a.length],roughness:.75});n.sphere(s,l,.045,.045,.045,o+.03,-t/2-.1,-.24,{cast:!1})}}return s}function Mo(n,e,t=0){const{scene:i,mats:s,assets:r,colliders:a}=n,o=Gn(1e3+t*97+Math.round((e.x+60)*13)),l=e.detailed!==!1,c=e.width??8.4,h=e.depth??7.1,u=e.wallH??5.3,d=e.doorOffset??0,f=e.x,g=e.z,_=new ke;_.position.set(f,0,g),i.add(_);const m=Ct(r,"plaster",{repeat:[Math.max(2,c/2.8),Math.max(2,u/2.5)],color:e.wallColor,normalScale:.7}),p=Ct(r,"plaster",{repeat:[1.8,1.1],color:e.wallColor,normalScale:.7,side:St}),b=e.roof==="grey"?s.roofGrey:s.roofClay,v=be(e.doorColor??3038542,.58),M=be(new Ce(e.doorColor??3038542).multiplyScalar(.72),.65),w=be(e.shutterColor??3959648,.72),T=be(new Ce(e.shutterColor??3959648).multiplyScalar(.72),.78),A=be(e.fenceColor??15788508,.74),y=.42,x=y+u,S=e.roofRise??2.15,C=x+S;n.box(_,s.concrete,c+.16,y+.06,h+.16,0,(y+.06)/2,0,{cast:!0}),n.box(_,m,c,u,h,0,y+u/2,0,{cast:!0});const D=Math.atan2(S,h/2),z=h/2+.42,U=x-.42*Math.tan(D),O=Math.hypot(z,C-U),F=(C+U)/2;n.box(_,b,c+.72,.16,O,0,F,z/2,{rot:[D,0,0],cast:!0}),n.box(_,b,c+.72,.16,O,0,F,-z/2,{rot:[-D,0,0],cast:!0}),n.box(_,e.roof==="grey"?be(6843758,.6,.2):be(11622967,.65),c+.84,.15,.34,0,C+.03,0,{cast:!0});const W=new yu;W.moveTo(-h/2,0),W.lineTo(h/2,0),W.lineTo(0,S),W.closePath();const N=new ec(W);for(const ne of[-1,1]){const ce=n.mesh(_,N,p,ne*(c/2+.012),x,0,!1,!0);ce.rotation.y=Math.PI/2}const G=o()>.5?c*.27:-c*.27,Y=-.7;n.box(_,s.brick,.62,1.75,.62,G,C-.35,Y,{cast:!0}),n.box(_,s.concrete,.78,.12,.78,G,C+.55,Y,{cast:!0}),n.cyl(_,s.terracotta,.11,.13,.32,10,G-.16,C+.75,Y,{cast:!0}),n.cyl(_,s.terracotta,.11,.13,.32,10,G+.16,C+.75,Y,{cast:!0});const $=-h/2;if(n.box(_,s.brick,c+.02,.55,.07,0,y+.3,$-.035,{}),l){for(const ce of[-1,1])n.box(_,s.trim,.2,u,.07,ce*(c/2-.1),y+u/2,$-.04,{});n.box(_,s.trim,c+.12,.16,.11,0,x-.12,$-.055,{}),n.box(_,s.metal,c+.74,.1,.14,0,U-.02,$-.24,{cast:!0}),n.cyl(_,s.metal,.05,.05,u-.12,8,c/2+.14,y+(u-.12)/2,$-.12,{cast:!0});const ne=n.cyl(_,s.metal,.05,.05,.32,8,c/2+.14,y+.1,$-.25,{cast:!1});ne.rotation.x=.95}const B=$-.015,j=x-1.32,ee=y+1.58,de=-Math.sign(d||1)*1.25;if(l){const ne=xo(n,1.55,1.5,{shutter:w,shutterDark:T,flowerBox:!0,seed:t});ne.position.set(de,ee,B),_.add(ne);const ce=xo(n,.72,1.42,{});ce.position.set(Math.sign(d||1)*3.12,ee,B),_.add(ce);for(let he=0;he<3;he++){const Ue=(he-1)*2.48,Je=he!==1,I=xo(n,1.1,1.28,{shutter:Je?w:null,shutterDark:T,flowerBox:Je&&he===(t%2===0?0:2),warm:he===1&&t%2===0,seed:t+he});I.position.set(Ue,j,B),_.add(I)}}else for(const[ne,ce,he,Ue]of[[-2.4,j,1.25,1.3],[0,j,1.25,1.3],[2.4,j,1.25,1.3],[de,ee,1.6,1.45]])n.box(_,s.frame,he+.2,Ue+.2,.09,ne,ce,$-.04,{}),n.box(_,o()>.75?s.warmGlass:s.glass,he,Ue,.05,ne,ce,$-.095,{recv:!1}),n.box(_,s.frame,.05,Ue,.04,ne,ce,$-.125,{});const H=new ke;if(H.position.set(d,0,$),_.add(H),n.box(H,s.trim,1.34,2.44,.14,0,1.56,-.03,{cast:!1}),n.rbox(H,v,1.08,2.2,.12,.035,0,1.55,-.115,{cast:!1}),l){n.rbox(H,M,.78,.72,.035,.02,0,2.02,-.185,{cast:!1}),n.rbox(H,M,.78,.82,.035,.02,0,1.08,-.185,{cast:!1}),n.rbox(H,s.brass,.055,.09,.05,.02,.38,1.55,-.215,{cast:!1}),n.rbox(H,s.brass,.22,.045,.045,.02,.25,1.55,-.22,{cast:!1}),n.box(H,s.brass,.86,.035,.035,0,.52,-.19,{recv:!1}),n.box(H,s.darkGreen,2.05,.11,1,0,3.28,-.5,{rot:[.14,0,0],cast:!0}),n.box(H,s.trim,2.1,.07,.12,0,3.18,-.015,{});for(const ce of[-.86,.86]){const he=new L(ce,3.08,-.04),Ue=new L(ce,3.04,-.86);n.limb(H,s.trim,he,Ue,.045,.04,6,!0)}for(const ce of[-.92,.92])n.box(H,s.iron,.13,.2,.12,ce,2.42,-.1,{cast:!1}),n.sphere(H,s.lampGlow,.055,.08,.055,ce,2.42,-.17,{cast:!1,recv:!1});const ne=n.mesh(H,new xt(.3,.24),new je({map:wv(e.houseNo??""),transparent:!0,roughness:.5}),.84,1.95,-.105,!1,!1);ne.renderOrder=1,n.rbox(H,s.iron,.32,.38,.13,.035,-.85,1.58,-.13,{cast:!1}),n.box(H,s.brass,.22,.025,.025,-.85,1.66,-.2,{recv:!1})}if(n.box(_,s.concrete,1.9,.14,1,d,.33,$-.46,{cast:!1}),n.box(_,s.concrete,2.08,.1,.48,d,.2,$-1.02,{cast:!1}),n.box(_,s.darkGreen,1,.025,.55,d,.415,$-.46,{recv:!0}),l){for(const[ye,dt,we]of[[d-1.95,$-.65,.5],[d+1.95,$-.65,.48],[de+1.15,$-.5,.34]])n.sphere(_,s.hedge,we*1.25,we,we*1.05,ye,we*.85,dt,{cast:!0});const ne=g+$-.72;n.addFlowerPatch(f+d-2.25,ne,.82,.34,16,_a,{}),n.addFlowerPatch(f+d+2.25,ne,.82,.34,16,_a,{});const ce=$-1.22,he=-h/2-5.3,Ue=Math.abs(he-ce),Je=(ce+he)/2;n.box(_,s.walkway,1.34,.055,Ue,d,.047,Je,{recv:!0}),n.box(_,s.concrete,.07,.1,Ue,d-.7,.05,Je,{}),n.box(_,s.concrete,.07,.1,Ue,d+.7,.05,Je,{});const I=-h/2-5.3,et=d-1,ze=d+1;Jr(n,_,A,-4.12,I,et,I,{posts:!0}),Jr(n,_,A,ze,I,4.12,I,{posts:!0}),Jr(n,_,A,-4.12,I,-4.12,-h/2-.55,{posts:!0}),Jr(n,_,A,4.12,I,4.12,-h/2-.55,{posts:!0});for(const ye of[et,ze])n.rbox(_,s.brick,.2,.98,.2,.03,ye,.49,I,{cast:!0}),n.rbox(_,s.concrete,.27,.08,.27,.03,ye,1.02,I,{cast:!0});const Pe=g+I;n.addBoxCol(f-4.12,f+et,Pe-.12,Pe+.12,"fence"),n.addBoxCol(f+ze,f+4.12,Pe-.12,Pe+.12,"fence");for(const ye of[-4.12,4.12])n.addBoxCol(f+ye-.1,f+ye+.1,Pe,g-h/2-.55,"fence")}n.addBoxCol(f-c/2-.08,f+c/2+.08,g-h/2-.08,g+h/2+.08,"house");const K=l?{x:f+d,z:g+$-1.87}:{x:f,z:g+h/2+2};return{group:_,pickup:K,frontZ:g+$,doorX:f+d,width:c,depth:h,wallTop:x,rng:o}}function Ev(n){const{scene:e,mats:t,colliders:i}=n,s=[];for(let o=0;o<ms.length;o++){const l=ms[o],c=Mo(n,{x:l.x,z:16.4,width:8.4,depth:7.1,wallH:5.3,doorOffset:l.doorOffset,wallColor:l.wallColor,roof:l.roof,doorColor:l.doorColor,shutterColor:l.shutterColor,fenceColor:l.fenceColor,houseNo:l.houseNo,detailed:!0},o);if(s.push({...c,neighbor:l,index:o,pickup:c.pickup}),o%2===0){const h=l.x+(l.doorOffset>0?-2.95:2.95),u=16.4-7.1/2-3.35;n.addCircleCol(h,u,.25,"yard-tree"),n._yardTrees=n._yardTrees||[],n._yardTrees.push({x:h,z:u,scale:.46+o%3*.04,seed:o})}}const r=["#ead8bf","#d8dfcd","#efd0be","#d5dfe2","#f0e4cb"],a=["clay","grey","clay","grey","clay"];for(let o=0;o<5;o++)Mo(n,{x:-43+o*21.5,z:43.2,width:10.2,depth:7.4,wallH:4.7,doorOffset:o%2?1.6:-1.6,wallColor:r[o],roof:a[o],doorColor:o%2?"#38515f":"#5e3a30",houseNo:String(20+o*2),detailed:!1,roofRise:2},20+o);for(let o=0;o<2;o++)Mo(n,{x:20+o*24,z:-41.5,width:11,depth:7.6,wallH:4.8,doorOffset:o?1.7:-1.7,wallColor:o?"#e8d5bf":"#d9e0cf",roof:o?"clay":"grey",doorColor:"#3b5d52",houseNo:String(1+o*2),detailed:!1,roofRise:2.05},40+o);if(n._picketList&&n._picketList.length){const o=new Map;for(const l of n._picketList){let c=o.get(l.mat.uuid);c||(c={mat:l.mat,items:[]},o.set(l.mat.uuid,c)),c.items.push(l.m)}for(const l of o.values()){const c=new Yl(bv,l.mat,l.items.length);for(let h=0;h<l.items.length;h++)c.setMatrixAt(h,l.items[h]);c.instanceMatrix.needsUpdate=!0,c.castShadow=!0,c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}delete n._picketList}return s}const xn={x:20.9,z:-18.95,w:17.4,d:13.5,h:4.85,frontZ:-12.2},Lt={xMin:32.9,xMax:55.1,zMin:-26.9,zMax:-8.65,vanX:40.85,vanZ:-24.15,parked:[34.57,44,47.13,53.41]};function Tv(){return Nt(1536,180,(n,e,t)=>{n.fillStyle="#15392f",n.fillRect(0,0,e,t),n.fillStyle="#e9ad45",n.beginPath(),n.arc(92,90,60,0,Math.PI*2),n.fill(),n.fillStyle="#15392f",n.beginPath(),n.ellipse(92,103,25,21,0,0,Math.PI*2),n.fill();for(const[i,s]of[[-27,-13],[-10,-27],[10,-27],[27,-13]])n.beginPath(),n.ellipse(92+i,96+s,10,12.5,0,0,Math.PI*2),n.fill();n.fillStyle="#f5eddc",n.textAlign="left",n.textBaseline="middle",n.font='700 108px "Fraunces Variable", Georgia, serif',n.fillText("Psi Raj",178,92),n.fillStyle="#e9ad45",n.font='700 25px "Manrope Variable", Arial, sans-serif',n.fillText("SKLEP ZOOLOGICZNY",650,68),n.fillStyle="#f5eddc",n.font='600 23px "Manrope Variable", Arial, sans-serif',n.fillText("KARMA  •  PRZYSMAKI  •  AKCESORIA  •  PROSTO OD SĄSIADÓW",650,110)})}function Av(n){return Nt(768,512,(e,t,i)=>{if(e.clearRect(0,0,t,i),e.strokeStyle="rgba(246,239,225,0.9)",e.fillStyle="rgba(246,239,225,0.92)",n==="paw"){e.lineWidth=10,e.beginPath(),e.arc(t/2,180,96,0,Math.PI*2),e.stroke(),e.beginPath(),e.ellipse(t/2,200,40,34,0,0,Math.PI*2),e.fill();for(const[s,r]of[[-46,-24],[-18,-48],[18,-48],[46,-24]])e.beginPath(),e.ellipse(t/2+s,188+r,15,20,0,0,Math.PI*2),e.fill();e.textAlign="center",e.font='700 38px "Fraunces Variable", Georgia, serif',e.fillText("Witamy w Psie Raju",t/2,356),e.font='600 21px "Manrope Variable", Arial, sans-serif',e.fillText("wszystko, czego potrzebuje Twój pies",t/2,396)}else e.textAlign="center",e.font='700 46px "Fraunces Variable", Georgia, serif',e.fillText("Nowości",t/2,96),e.font='800 96px "Manrope Variable", Arial, sans-serif',e.fillStyle="#f4bb52",e.fillText("−10%",t/2,222),e.fillStyle="rgba(246,239,225,0.92)",e.font='600 27px "Manrope Variable", Arial, sans-serif',e.fillText("na przysmaki i zabawki",t/2,282),e.fillText("dla stałych bywalców parku",t/2,320)})}function Rv(){return Nt(512,128,(n,e,t)=>{for(let s=0;s<8;s++)n.fillStyle=s%2===0?"#e7a63d":"#f4ead7",n.fillRect(s/8*e,0,e/8+1,t);const i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"rgba(0,0,0,0.06)"),i.addColorStop(1,"rgba(0,0,0,0.22)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function Cv(){return Nt(128,128,(n,e,t)=>{n.fillStyle="#1d5da8",n.beginPath(),n.roundRect(4,4,e-8,t-8,16),n.fill(),n.strokeStyle="#f5f5f0",n.lineWidth=6,n.stroke(),n.fillStyle="#f5f5f0",n.textAlign="center",n.textBaseline="middle",n.font='800 94px "Manrope Variable", Arial, sans-serif',n.fillText("P",e/2,t/2+4)})}function Pv(n){const{scene:e,mats:t,assets:i}=n,s=xn.x,r=xn.z,a=xn.w,o=xn.d,l=xn.h,c=xn.frontZ,h=new ke;h.position.set(s,0,r),e.add(h);const u=c-r,d=Ct(i,"plaster",{repeat:[6,2],color:15392713,normalScale:.6}),f=.3,g=f+l;n.box(h,t.concrete,a+.12,f+.06,o+.12,0,(f+.06)/2,0,{cast:!0}),n.box(h,d,a,l,o,0,f+l/2,0,{cast:!0}),n.box(h,t.brick,a+.02,.62,.07,0,f+.34,u-.035,{}),n.box(h,t.darkGreen,a+.34,.24,o+.34,0,g+.04,0,{cast:!0}),n.box(h,t.trim,a+.5,.12,o+.5,0,g+.2,0,{cast:!0});const _=Ct(i,"wood",{repeat:[3.2,.45],color:7163189});n.box(h,_,a-.1,.95,.14,0,3.9,u-.09,{cast:!1});const m=2.18,p=2.12,b=(B,j,ee)=>{n.box(h,t.darkGreen,j+.26,p+.26,.18,B,m,u-.1,{cast:!1}),n.box(h,t.warmGlass,j,p,.06,B,m,u-.21,{recv:!1});const de=Math.max(1,Math.round(j/1.35));for(let ce=1;ce<de;ce++)n.box(h,t.darkGreen,.085,p,.08,B-j/2+ce/de*j,m,u-.25,{cast:!1});n.box(h,t.darkGreen,j,.09,.08,B,m+.35,u-.25,{cast:!1}),n.box(h,t.darkGreen,j+.26,.62,.2,B,.72,u-.12,{cast:!1}),n.box(h,t.wood,j+.06,.44,.05,B,.72,u-.23,{cast:!1});const H=new je({map:Av(ee),transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),K=n.mesh(h,new xt(2.05,1.37),H,B,m+.06,u-.248,!1,!1);K.renderOrder=2;const ne=new je({map:Rv(),roughness:.82,side:St});n.box(h,ne,j+.55,.07,1.25,B,3.46,u-.6,{rot:[.34,0,0],cast:!0});for(const ce of[-1,1])n.limb(h,t.iron,new L(B+ce*(j/2+.1),3.08,u-.04),new L(B+ce*(j/2+.1),3.29,u-1.08),.03,.03,6,!1)};b(-4.55,5.6,"paw"),b(4.55,5.6,"promo"),n.box(h,t.darkGreen,3,3.06,.22,0,1.86,u-.11,{cast:!1});for(const B of[-.68,.68])n.box(h,t.warmGlass,1.08,2.25,.06,B,1.78,u-.24,{recv:!1}),n.box(h,t.darkGreen,.065,2.25,.07,B,1.78,u-.28,{cast:!1}),n.box(h,t.brass,.045,.65,.055,B*.16,1.55,u-.31,{cast:!1}),n.box(h,t.darkGreen,1.1,.16,.08,B,2.95,u-.27,{cast:!1});n.box(h,t.darkGreen,1.42,.62,.09,0,.85,u-.27,{cast:!1}),n.box(h,t.darkGreen,1.56,.085,.12,0,2.93,u-.28,{cast:!1}),n.box(h,t.iron,2.5,.035,1.15,0,.085,u-.95,{recv:!0});for(const B of[-2.25,2.25])n.cyl(h,t.terracotta,.36,.27,.62,14,B,.39,u-.62,{cast:!0}),n.sphere(h,t.hedge,.44,.52,.44,B,.98,u-.62,{cast:!0}),n.sphere(h,t.hedge,.28,.3,.28,B+.13,1.3,u-.58,{cast:!1});n.cyl(h,t.metal,.28,.3,.09,16,-3.25,.3,u-1.1,{cast:!0}),n.cyl(h,t.metal,.05,.05,.32,8,-3.25,.15,u-1.1,{cast:!0}),n.cyl(h,new je({color:4889528,roughness:.15,metalness:.2}),.24,.24,.02,16,-3.25,.35,u-1.1,{cast:!1}),n.rbox(h,t.darkGreen,10.4,1.28,.2,.06,.4,4.68,u-.22,{cast:!0});const v=new je({map:Tv(),roughness:.5,metalness:.05});n.mesh(h,new xt(10.2,1.17),v,.4,4.68,u-.33,!1,!1);for(const B of[-4.2,-1.5,1.2,3.9])n.cyl(h,t.iron,.02,.02,.42,6,B,5.36,u-.35,{rot:[1.15,0,0],cast:!1}),n.sphere(h,t.lampGlow,.09,.07,.09,B,5.29,u-.55,{cast:!1,recv:!1});n.rbox(h,t.metal,1.9,.85,1.25,.06,-4.8,g+.62,-2,{cast:!0}),n.rbox(h,t.concrete,1.2,.65,1.1,.06,4.6,g+.52,2.2,{cast:!0}),n.cyl(h,t.metal,.1,.1,.65,10,5.6,g+.52,-2.4,{cast:!0});const M=Nt(256,384,(B,j,ee)=>{B.fillStyle="#183d33",B.fillRect(0,0,j,ee),B.strokeStyle="#e8ad45",B.lineWidth=10,B.strokeRect(10,10,j-20,ee-20),B.textAlign="center",B.fillStyle="#f5eddc",B.font='700 42px "Fraunces Variable", Georgia, serif',B.fillText("Psi Raj",j/2,78),B.font='600 23px "Manrope Variable", Arial, sans-serif',B.fillStyle="#e8ad45",B.fillText("DZISIAJ",j/2,128),B.font='800 82px "Manrope Variable", Arial, sans-serif',B.fillStyle="#f5eddc",B.fillText("−10%",j/2,216),B.font='600 22px "Manrope Variable", Arial, sans-serif',B.fillText("na przysmaki",j/2,264),B.fillText("i zabawki",j/2,294),B.fillStyle="#e8ad45",B.font='800 64px "Fraunces Variable", Georgia, serif',B.fillText("🐾",j/2,350)}),w=new je({map:M,roughness:.7}),T=new ke;T.position.set(s-3.3,0,c-1.15),T.rotation.y=.14,e.add(T);for(const B of[-1,1]){n.box(T,t.wood,.7,1.02,.055,0,.55,B*.17,{rot:[B*-.25,0,0],cast:!0});const j=n.mesh(T,new xt(.62,.92),w,0,.56,B*.205+B*.02,!1,!1);B<0&&(j.rotation.y=Math.PI),j.rotation.x=B<0?.25:-.25,j.castShadow=!1}n.addCircleCol(s-3.3,c-1.15,.45,"sign"),n.box(e,t.walkway,2.7,.06,4.95,s,.052,-9.85,{recv:!0}),n.addBoxCol(s-a/2-.1,s+a/2+.1,c-.1,c+o+.1,"shop");const A=Lt.xMin,y=Lt.xMax,x=Lt.zMin,S=Lt.zMax,C=y-A,D=S-x,z=(A+y)/2,U=(x+S)/2,O=n.mesh(e,new xt(C,D),t.lot,z,.056,U,!1,!0);O.rotation.x=-Math.PI/2,n.box(e,t.lot,7,.055,1.55,41.1,.045,-7.95,{recv:!0}),n.box(e,t.curb,.22,.19,D+.3,A-.1,.075,U,{cast:!0}),n.box(e,t.curb,.22,.19,D+.3,y+.1,.075,U,{cast:!0}),n.box(e,t.curb,C+.4,.19,.22,z,.075,x-.12,{cast:!0});const F=33,W=3.14,N=5.25;for(let B=0;B<=7;B++)n.box(e,t.lineWhite,.1,.012,N,F+B*W,.067,-24.15,{recv:!0});n.box(e,t.lineWhite,7*W,.012,.1,F+3.5*W,.067,-21.5,{recv:!0});for(const B of[34.57,37.71,44,47.13,50.27,53.41])n.rbox(e,t.concrete,1.7,.13,.22,.04,B,.12,-22.05,{cast:!0});n.rbox(e,t.hedge,22.4,1,.85,.22,z,.52,x-.72,{cast:!0}),n.addBoxCol(A-.2,y+.2,x-1.2,x-.25,"hedge"),n.rbox(e,t.hedge,.85,1,14.1,.22,30.8,.52,-19.9,{cast:!0}),n.addBoxCol(30.3,31.3,-27,-12.8,"hedge");for(const B of[33.25,54.75]){const j=new ke;j.position.set(B,0,-18.6),e.add(j),n.cyl(j,t.iron,.07,.11,4.7,10,0,2.35,0,{cast:!0}),n.box(j,t.iron,1.2,.07,.08,0,4.68,0,{cast:!0});for(const ee of[-.55,.55])n.sphere(j,t.lampGlow,.14,.07,.2,ee,4.6,0,{cast:!1,recv:!1});n.addCircleCol(B,-18.6,.2,"lamp")}const G=Cv(),Y=new je({map:G,roughness:.5}),$=new ke;return $.position.set(45.2,0,-8.95),e.add($),n.cyl($,t.metal,.035,.04,2.55,8,0,1.28,0,{cast:!0}),n.box($,t.frame,.58,.58,.035,0,2.55,.02,{cast:!0}),n.mesh($,new xt(.52,.52),Y,0,2.55,.042,!1,!1),n.mesh($,new xt(.52,.52),Y,0,2.55,-.002,!1,!1).rotation.y=Math.PI,n.addCircleCol(45.2,-8.95,.14,"sign"),{sign:v}}const Hs=[15097198,15829821,15976779,16183524,13133234,14832703,16033725];function Lv(){const n=new wa(1,2),e=n.attributes.position,t=new L;for(let i=0;i<e.count;i++){t.fromBufferAttribute(e,i);const s=1+.075*Math.sin(t.x*4.1+1.7)+.06*Math.cos(t.y*5.3+t.z*3.7)+.045*Math.sin(t.z*6.3);t.multiplyScalar(s),e.setXYZ(i,t.x,t.y,t.z)}return n.computeVertexNormals(),n}let yo=null;function Kr(n,e,t,i=1,s={}){const{scene:r,mats:a}=n;yo||(yo=Lv());const o=Gn(Math.round(e*131+t*67+11)),l=new ke;l.position.set(e,0,t),l.scale.setScalar(i),l.rotation.y=s.rotY??o()*Math.PI*2,r.add(l);const c=s.cast!==!1,h=!!s.simple,u=3.1;n.cyl(l,a.bark,.19,.33,u,10,0,u/2,0,{cast:c,recv:!0}),n.cyl(l,a.bark,.33,.52,.34,10,0,.17,0,{cast:c,recv:!0});const d=h?[{p:[0,4.55,0],s:[2.05,1.85,2],m:"leafA"},{p:[1.25,4.05,.3],s:[1.45,1.25,1.35],m:"leafB"},{p:[-1.25,4.1,-.2],s:[1.42,1.25,1.35],m:"leafC"},{p:[.15,5.2,-.75],s:[1.35,1.15,1.3],m:"leafB"},{p:[-.25,3.9,.95],s:[1.25,1.05,1.2],m:"leafD"}]:[{p:[0,4.55,0],s:[2,1.78,1.95],m:"leafA"},{p:[1.25,4.05,.35],s:[1.45,1.22,1.35],m:"leafB"},{p:[-1.28,4.1,-.2],s:[1.42,1.24,1.36],m:"leafC"},{p:[.22,5.2,-.78],s:[1.36,1.12,1.28],m:"leafB"},{p:[-.35,3.82,1.02],s:[1.24,1.02,1.18],m:"leafD"},{p:[.98,5.32,.78],s:[1.1,.95,1.06],m:"leafA"}];for(const f of d){const g=n.mesh(l,yo,a[f.m],f.p[0],f.p[1],f.p[2],c,!0);g.scale.set(f.s[0],f.s[1],f.s[2]),g.rotation.set(o()*.6,o()*Math.PI*2,o()*.6)}if(!h){const f=[[1.05,3.8,.35],[-1.05,3.85,-.25],[.25,3.95,-.95],[-.3,3.65,1]];for(const g of f)n.limb(l,a.bark,new L(0,2.3,0),new L(g[0],g[1],g[2]),.115,.06,7,c)}if(s.pit){const f=n.mesh(r,new yn(.52,.82,22),a.iron,e,.092,t,!1,!1);f.rotation.x=-Math.PI/2}return s.collider!==!1&&n.addCircleCol(e,t,(s.trunkR??.36)*i+.12,"tree"),l}function So(n,e,t,i,s={}){const{scene:r,mats:a}=n,o=new ke;o.position.set(e,0,t),o.rotation.y=i,r.add(o);for(const l of[-.2,-.04,.12])n.rbox(o,a.benchWood,1.72,.055,.13,.02,0,.47,l,{cast:!0});for(const l of[.64,.8,.96])n.rbox(o,a.benchWood,1.72,.125,.055,.018,0,l,-.295-(l-.64)*.12,{cast:!0,rot:[-.13,0,0]});for(const l of[-.76,.76])n.limb(o,a.iron,new L(l,.04,-.24),new L(l,.47,-.24),.036,.032,7,!0),n.limb(o,a.iron,new L(l,.04,.22),new L(l,.47,.22),.036,.032,7,!0),n.limb(o,a.iron,new L(l,.46,-.3),new L(l,.46,.27),.04,.04,7,!0),n.limb(o,a.iron,new L(l,.46,-.29),new L(l,1.02,-.345),.035,.032,7,!0),n.limb(o,a.iron,new L(l,.66,.25),new L(l,.66,-.33),.035,.035,7,!0),n.limb(o,a.iron,new L(l,.48,.23),new L(l,.66,.25),.03,.03,6,!0);if(s.collider!==!1){const c=Math.cos(i),h=Math.sin(i);for(const u of[-.48,.48])n.addCircleCol(e+c*u,t-h*u,.56,"bench")}return o}function Rh(n,e,t){const{scene:i,mats:s}=n,r=new ke;return r.position.set(e,0,t),i.add(r),n.cyl(r,s.darkGreen,.26,.22,.72,14,0,.4,0,{cast:!0}),n.cyl(r,s.iron,.29,.29,.075,14,0,.79,0,{cast:!0}),n.sphere(r,s.iron,.11,.08,.11,0,.87,0,{cast:!0}),n.box(r,s.darkGreen,.38,.06,.3,0,.05,0,{cast:!0}),n.addCircleCol(e,t,.34,"bin"),r}function Ch(n,e,t,i={}){const{scene:s,mats:r}=n,a=i.height??3.7,o=new ke;o.position.set(e,0,t),s.add(o),n.cyl(o,r.iron,.16,.22,.26,10,0,.13,0,{cast:!0}),n.cyl(o,r.iron,.045,.085,a,10,0,.26+a/2,0,{cast:!0}),n.cyl(o,r.iron,.12,.06,.12,10,0,.26+a+.04,0,{cast:!0});const l=.26+a+.3;return n.cyl(o,r.lampGlow,.15,.2,.36,6,0,l,0,{cast:!1,recv:!1}),n.cyl(o,r.iron,.035,.25,.17,6,0,l+.27,0,{cast:!0}),n.sphere(o,r.brass,.045,.055,.045,0,l+.39,0,{cast:!1}),n.cyl(o,r.iron,.19,.09,.08,6,0,l-.21,0,{cast:!0}),i.collider!==!1&&n.addCircleCol(e,t,.2,"lamp"),o}function Iv(){return Nt(512,384,(n,e,t)=>{n.fillStyle="#f2e9d5",n.fillRect(0,0,e,t),n.fillStyle="#1c4338",n.fillRect(0,0,e,64),n.fillStyle="#f5eddc",n.textAlign="center",n.textBaseline="middle",n.font='700 32px "Fraunces Variable", Georgia, serif',n.fillText("Park Czterech Łap",e/2,33),n.fillStyle="#cfe0b3",n.fillRect(18,78,e-36,t-96),n.strokeStyle="#1c4338",n.lineWidth=3,n.strokeRect(18,78,e-36,t-96),n.fillStyle="#7db9c6",n.beginPath(),n.ellipse(95,148,46,34,0,0,Math.PI*2),n.fill(),n.fillStyle="#ead8bd",n.beginPath(),n.arc(248,212,52,0,Math.PI*2),n.fill(),n.fillStyle="#5b9eae",n.beginPath(),n.arc(248,212,18,0,Math.PI*2),n.fill(),n.strokeStyle="#d8b88c",n.lineWidth=13,n.lineCap="round",n.beginPath(),n.arc(248,212,44,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(382,354),n.lineTo(315,286),n.lineTo(290,244),n.stroke(),n.beginPath(),n.moveTo(205,200),n.lineTo(152,178),n.lineTo(105,180),n.stroke(),n.beginPath(),n.moveTo(258,258),n.lineTo(322,308),n.lineTo(392,318),n.stroke(),n.beginPath(),n.moveTo(212,206),n.lineTo(140,250),n.lineTo(88,304),n.stroke(),n.fillStyle="#1c3b31",n.font='700 15px "Manrope Variable", Arial, sans-serif',n.fillText("Staw",95,148),n.fillText("Fontanna",248,212),n.fillText("Plac zabaw",392,300),n.fillText("Psi wybieg",88,326),n.fillText("Wejście",392,360),n.fillStyle="#c45b3a",n.beginPath(),n.arc(382,354,6,0,Math.PI*2),n.fill(),n.fillStyle="#1c4338",n.font='700 13px "Manrope Variable", Arial, sans-serif',n.textAlign="left",n.fillText("Jesteś tutaj",300,374)})}function Ph(n,e,t,i,s,r={}){const{scene:a,mats:o}=n,l=new ke;l.position.set(e,0,t),l.rotation.y=i,a.add(l),n.cyl(l,o.wood,.045,.055,2.15,8,0,1.08,0,{cast:!0});const c=Nt(480,120,(u,d,f)=>{u.fillStyle="#1b4338",u.beginPath(),u.roundRect(0,0,d,f,16),u.fill(),u.strokeStyle="#e3b054",u.lineWidth=6,u.stroke(),u.fillStyle="#f6efe1",u.textAlign="center",u.textBaseline="middle",u.font='700 38px "Manrope Variable", Arial, sans-serif',u.fillText(s,d/2,f/2+3)}),h=new je({map:c,roughness:.65});return n.rbox(l,o.wood,1.52,.4,.07,.05,0,1.92,.05,{cast:!0}),n.mesh(l,new xt(1.46,.36),h,0,1.92,.092,!1,!1),n.mesh(l,new xt(1.46,.36),h,0,1.92,.006,!1,!1).rotation.y=Math.PI,r.collider!==!1&&n.addCircleCol(e,t,.2,"sign"),l}function Dv(n,e,t,i){const{scene:s,mats:r}=n,a=new ke;a.position.set(e,0,t),a.rotation.y=i,s.add(a),n.cyl(a,r.iron,.045,.06,1.35,8,0,.68,0,{cast:!0}),n.rbox(a,r.darkGreen,.46,.62,.3,.04,0,1.15,0,{cast:!0}),n.box(a,r.frame,.32,.32,.02,0,1.18,.165,{recv:!1}),n.cyl(a,r.wood,.09,.09,.34,10,.43,1.22,.02,{rot:[Math.PI/2,0,0],cast:!1});const o=Nt(256,128,(l,c,h)=>{l.fillStyle="#f4ecdc",l.beginPath(),l.roundRect(0,0,c,h,12),l.fill(),l.fillStyle="#1c4338",l.textAlign="center",l.textBaseline="middle",l.font='800 27px "Manrope Variable", Arial, sans-serif',l.fillText("WORKI",c/2,44),l.fillText("NA KUPĘ",c/2,84)});return n.mesh(a,new xt(.4,.24),new je({map:o,roughness:.6}),0,1.45,.19,!1,!1),n.addCircleCol(e,t,.2,"station"),a}function Uv(n){const e=n.flowerData;if(!e.length)return;const t=new gt(1,7,5),i=new je({roughness:.7,metalness:0,envMapIntensity:.3}),s=new Yl(t,i,e.length),r=new rt,a=new Ts,o=new L,l=new L,c=new Ce;for(let h=0;h<e.length;h++){const u=e[h];o.set(u.x,u.y,u.z),l.set(u.s,u.s*1.25,u.s),r.compose(o,a,l),s.setMatrixAt(h,r),s.setColorAt(h,c.setHex(u.color))}s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=!1,s.receiveShadow=!1,n.scene.add(s)}function Nv(n,e,t){const{scene:i,mats:s}=n,r=t.x,a=t.z,o=[[-11.9,-12,1.02],[-29,-13,.95],[-38.5,-12.2,.9],[-54,-12.5,.82],[-12.8,-25,1.05],[-53.2,-29,.95],[-43.3,-30.5,.9],[-26.8,-54,1],[-36,-53.3,.88],[-53.8,-54.5,.95],[-11.6,-38.5,1],[-11.7,-51.5,.92],[-31.5,-10.7,.78]];for(const[f,g,_]of o)Kr(n,f,g,_);const l=[[-36.5,6.82,.95],[-21,6.82,1],[-5.2,6.82,.92],[11,6.82,1],[27.3,6.82,.96],[43,6.82,.94],[54,6.82,.86],[-5.9,-6.82,.95],[8.8,-6.82,.9],[31.2,-6.82,.96],[48.7,-6.82,.88]];for(const[f,g,_]of l)Kr(n,f,g,_,{pit:!0});if(n._yardTrees)for(const f of n._yardTrees)Kr(n,f.x,f.z,f.scale,{collider:!1,simple:!0});const c=[[-62,-58,1.6],[-50,-62,1.45],[-34,-63,1.55],[-16,-62,1.5],[2,-63,1.65],[22,-63,1.5],[42,-62,1.6],[58,-58,1.55],[63,-40,1.5],[63,-22,1.65],[63,-2,1.5],[63,20,1.6],[62,42,1.5],[58,60,1.55],[40,63,1.6],[20,62,1.5],[0,63,1.65],[-20,62,1.5],[-40,63,1.6],[-58,60,1.5],[-63,42,1.55],[-63,20,1.6],[-62,0,1.5],[-62,-22,1.65],[-62,-42,1.55]];for(const[f,g,_]of c)Kr(n,f,g,_,{simple:!0,cast:!1,collider:!1,rotY:(f*.7+g)%6.28});const h=[0,Math.PI/2,Math.PI,Math.PI*1.5];for(const f of h){const g=r+Math.cos(f)*10,_=a+Math.sin(f)*10;So(n,g,_,Math.atan2(-Math.cos(f),-Math.sin(f)));const m=11.75,p=r+Math.cos(f)*m,b=a+Math.sin(f)*m,v=Math.abs(Math.cos(f))>.5?1.35:.46,M=Math.abs(Math.cos(f))>.5?.46:1.35;n.addFlowerPatch(p,b,v,M,24,Hs)}for(const f of[67.5,112.5,247.5,292.5]){const g=f*Math.PI/180;Ch(n,r+Math.cos(g)*9.42,a+Math.sin(g)*9.42)}So(n,-36.2,-22.1,Math.atan2(-10.8,3.1)),Rh(n,-35,-23),Ch(n,-37.2,-26.6,{height:3.4}),So(n,-8.4,8.9,Math.PI),Rh(n,-7.3,8.9);const u=new ke;u.position.set(-13.35,0,-9.3),u.rotation.y=-.22,i.add(u),n.cyl(u,s.wood,.055,.065,2.05,8,-.62,1.02,0,{cast:!0}),n.cyl(u,s.wood,.055,.065,2.05,8,.62,1.02,0,{cast:!0}),n.rbox(u,s.wood,1.58,1.14,.09,.035,0,1.52,0,{cast:!0});const d=new je({map:Iv(),roughness:.6});n.mesh(u,new xt(1.46,1.06),d,0,1.52,.052,!1,!1),n.mesh(u,new xt(1.46,1.06),d,0,1.52,-.052,!1,!1).rotation.y=Math.PI,n.rbox(u,s.darkGreen,1.66,.1,.24,.03,0,2.16,0,{cast:!0}),n.addBoxCol(-14.2,-12.5,-9.48,-9.12,"map"),Dv(n,-15.25,-10.4,.3),Ph(n,-22.8,-15.4,Math.PI-.25,"← Staw   •   Fontanna →"),Ph(n,-27.9,-25.6,.35,"↑ Fontanna   •   Psi wybieg ←"),n.addFlowerPatch(-22.6,-10.6,1.35,.55,26,Hs),n.addFlowerPatch(-12.6,-11.4,1,.5,18,Hs),n.addFlowerPatch(-24.5,-40.7,.75,.4,12,Hs),n.addFlowerPatch(-39.4,-40,.7,.4,12,Hs),Uv(n)}function Fv(n){n.updateMatrixWorld(!0);const e=new Map,t=r=>{let a=r;for(;a;){if(a.userData&&(a.userData.noBatch||a.userData.dynamic))return!0;a=a.parent}return!1};n.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||r.isSkinnedMesh||t(r))return;const a=r.material;if(!a||Array.isArray(a)||a.transparent||a.depthWrite===!1||r.renderOrder!==0||r.matrixWorld.determinant()<=1e-6)return;const l=r.geometry;if(!l||!l.attributes||!l.attributes.position||l.morphAttributes&&Object.keys(l.morphAttributes).length>0)return;const c=Object.keys(l.attributes).sort().map(d=>`${d}:${l.attributes[d].itemSize}:${l.attributes[d].normalized?1:0}`).join(","),h=`${a.uuid}|${r.castShadow?1:0}|${r.receiveShadow?1:0}|${c}|${r.renderOrder}`;let u=e.get(h);u||(u={mat:a,cast:r.castShadow,recv:r.receiveShadow,order:r.renderOrder,meshes:[]},e.set(h,u)),u.meshes.push(r)});let i=0,s=0;for(const r of e.values()){if(r.meshes.length<2)continue;const a=[];let o=!1;for(const h of r.meshes){const u=h.geometry;let d=u.index?u.toNonIndexed():u.clone();u.index,d.applyMatrix4(h.matrixWorld),a.push(d)}const l=Aa(a,!1);if(!l){o=!0,a.forEach(h=>h.dispose());continue}if(a.forEach(h=>h.dispose()),o)continue;l.computeBoundingBox(),l.computeBoundingSphere();const c=new Ye(l,r.mat);c.castShadow=r.cast,c.receiveShadow=r.recv,c.renderOrder=r.order,c.matrixAutoUpdate=!1,c.userData.batched=!0,n.add(c);for(const h of r.meshes)h.parent&&h.parent.remove(h),i+=1;s+=1}return{removed:i,created:s,groups:e.size}}class zv{constructor(e=!0){this.enabled=e,this.ctx=null,this.master=null}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.55,this.master.connect(this.ctx.destination)}catch(t){console.warn("Audio niedostępne",t)}}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setEnabled(e){this.enabled=e,e&&this.unlock()}_tone({freq:e=440,to:t=null,dur:i=.15,type:s="sine",gain:r=.08,delay:a=0,attack:o=.012}){if(!this.enabled||!this.ctx||!this.master)return;const l=this.ctx.currentTime+a,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=s,c.frequency.setValueAtTime(e,l),t&&c.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+i),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+o),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(this.master),c.start(l),c.stop(l+i+.03)}_noise({dur:e=.12,gain:t=.08,freq:i=1200,q:s=.9,delay:r=0}){if(!this.enabled||!this.ctx||!this.master)return;const a=this.ctx.currentTime+r,o=Math.max(1,Math.floor(this.ctx.sampleRate*e)),l=this.ctx.createBuffer(1,o,this.ctx.sampleRate),c=l.getChannelData(0);for(let f=0;f<o;f++)c[f]=(Math.random()*2-1)*(1-f/o);const h=this.ctx.createBufferSource();h.buffer=l;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=i,u.Q.value=s;const d=this.ctx.createGain();d.gain.value=t,h.connect(u).connect(d).connect(this.master),h.start(a)}click(){this._tone({freq:640,to:520,dur:.07,type:"triangle",gain:.045})}deny(){this._tone({freq:200,to:150,dur:.16,type:"sawtooth",gain:.04})}accept(){this._tone({freq:523,dur:.12,type:"triangle",gain:.07}),this._tone({freq:784,dur:.18,type:"triangle",gain:.07,delay:.09})}pickup(){this._tone({freq:440,dur:.1,type:"sine",gain:.08}),this._tone({freq:660,dur:.16,type:"sine",gain:.08,delay:.08}),this._noise({dur:.08,gain:.03,freq:800})}deliver(){[523,659,784,1047].forEach((e,t)=>this._tone({freq:e,dur:.2,type:"triangle",gain:.075,delay:t*.085})),this._tone({freq:1047,dur:.4,type:"sine",gain:.05,delay:.36})}clean(){this._noise({dur:.09,gain:.05,freq:1500,q:1.4}),this._tone({freq:320,to:560,dur:.11,type:"sine",gain:.06})}upgrade(){[392,523,659,880].forEach((e,t)=>this._tone({freq:e,dur:.22,type:"triangle",gain:.065,delay:t*.075}))}bark(){this._tone({freq:260,to:140,dur:.14,type:"sawtooth",gain:.09}),this._tone({freq:230,to:120,dur:.16,type:"sawtooth",gain:.075,delay:.19}),this._tone({freq:280,to:150,dur:.12,type:"sawtooth",gain:.06,delay:.42}),this._noise({dur:.1,gain:.04,freq:520,q:.7,delay:.01})}horn(){this._tone({freq:392,dur:.3,type:"square",gain:.028}),this._tone({freq:494,dur:.3,type:"square",gain:.024})}greet(){this._tone({freq:660,dur:.09,type:"sine",gain:.03}),this._tone({freq:880,dur:.12,type:"sine",gain:.03,delay:.08})}}const Ov=new L,kv=new L,Bv=new L,ct=new L,an=new L,Lh=new L,wi=new L,bo=new L;class Nu{constructor(e,t="#d24b34",i=.013){this.scene=e,this.radius=i,this.material=new je({color:t,roughness:.72,metalness:.02,envMapIntensity:.4}),this.segments=10,this.radial=5;const s=(this.segments+1)*(this.radial+1);this._positions=new Float32Array(s*3),this._normals=new Float32Array(s*3);const r=[];for(let c=1;c<=this.segments;c++)for(let h=1;h<=this.radial;h++){const u=(this.radial+1)*(c-1)+(h-1),d=(this.radial+1)*c+(h-1),f=(this.radial+1)*c+h,g=(this.radial+1)*(c-1)+h;r.push(u,d,g,d,f,g)}const a=new Pt,o=new Bt(this._positions,3);o.setUsage(yc);const l=new Bt(this._normals,3);l.setUsage(yc),a.setAttribute("position",o),a.setAttribute("normal",l),a.setIndex(r),this._geo=a,this.mesh=new Ye(a,this.material),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,e.add(this.mesh),this._initialized=!1}update(e,t,i=1){const s=Ov,r=kv,a=Bv;s.copy(e),a.copy(t);const o=s.distanceTo(a);if(o<1e-4)return;const l=Rn.clamp(.06+o*.05,.03,.55)*i;r.copy(s).add(a).multiplyScalar(.5),r.y=(s.y+a.y)*.5-l*2;const c=this.segments,h=this.radial,u=this._positions,d=this._normals,f=this.radius;ct.subVectors(r,s).multiplyScalar(2),ct.lengthSq()<1e-8&&ct.set(0,1,0),ct.normalize();const g=Math.abs(ct.x),_=Math.abs(ct.y),m=Math.abs(ct.z);g<=_&&g<=m?an.set(0,-ct.z,ct.y):_<=m?an.set(-ct.z,0,ct.x):an.set(-ct.y,ct.x,0),an.normalize(),bo.copy(ct);for(let p=0;p<=c;p++){const b=p/c,v=1-b,M=v*v*s.x+2*v*b*r.x+b*b*a.x,w=v*v*s.y+2*v*b*r.y+b*b*a.y,T=v*v*s.z+2*v*b*r.z+b*b*a.z;if(ct.set((r.x-s.x)*2*v+(a.x-r.x)*2*b,(r.y-s.y)*2*v+(a.y-r.y)*2*b,(r.z-s.z)*2*v+(a.z-r.z)*2*b),ct.lengthSq()<1e-8?ct.copy(bo):ct.normalize(),p>0){const A=an.dot(ct);an.addScaledVector(ct,-A),an.lengthSq()<1e-8&&(g<=_&&g<=m?an.set(0,-ct.z,ct.y):_<=m?an.set(-ct.z,0,ct.x):an.set(-ct.y,ct.x,0)),an.normalize()}Lh.crossVectors(ct,an).normalize(),bo.copy(ct);for(let A=0;A<=h;A++){const y=A/h*Math.PI*2,x=Math.cos(y),S=Math.sin(y);wi.set(0,0,0).addScaledVector(an,x).addScaledVector(Lh,S);const C=(p*(h+1)+A)*3;u[C]=M+wi.x*f,u[C+1]=w+wi.y*f,u[C+2]=T+wi.z*f,d[C]=wi.x,d[C+1]=wi.y,d[C+2]=wi.z}}this._geo.attributes.position.needsUpdate=!0,this._geo.attributes.normal.needsUpdate=!0,this._initialized=!0}dispose(){this.scene.remove(this.mesh),this._geo.dispose(),this.material.dispose()}}const Ih=[{jacket:"#e2a13a",pants:"#27364c",beanie:"#1e6a70",pom:"#f3e4c6",shoes:"#7b593c",sole:"#ece3d2"},{jacket:"#3f6f8c",pants:"#3c3f48",beanie:null,hair:"#3a2a20",shoes:"#4e4238",sole:"#d9d1c4"},{jacket:"#8c5a46",pants:"#4a4e57",beanie:null,hair:"#6e6258",shoes:"#3f3933",sole:"#cfc7b8"},{jacket:"#d86b4b",pants:"#24262c",beanie:null,hair:"#2c211b",shoes:"#e8e0d3",sole:"#f6f2ea"},{jacket:"#d9b13f",pants:"#202b41",beanie:null,hair:"#4b3425",shoes:"#3d3c3f",sole:"#e8e3da"},{jacket:"#7f5c91",pants:"#2f3440",beanie:null,hair:"#8c5d3a",shoes:"#5b4032",sole:"#d8d0c3"},{jacket:"#557a5a",pants:"#6a655a",beanie:null,hair:"#bfb7aa",shoes:"#5d4a3a",sole:"#d9d1c1"}];function Fu(n={}){const e={jacket:14852410,pants:2569804,skin:14132093,hair:3811872,beanie:1993328,pom:15983814,shoes:8083772,sole:15524818,backpack:3491644,hasBackpack:!1,bag:null,scale:1,cap:null,...n},t=new ke,i=new ke;t.add(i);const s={jacket:be(e.jacket,.86),jacketDark:be(new Ce(e.jacket).multiplyScalar(.72),.9),pants:be(e.pants,.92),skin:be(e.skin,.66),skinShade:be(new Ce(e.skin).multiplyScalar(.84),.7),hair:be(e.hair,.86),shoes:be(e.shoes,.7),sole:be(e.sole,.8),dark:be(2369066,.55),white:be(15986920,.4),iris:be(3877406,.35),lip:be(9129541,.7),band:be(15460058,.55,.15,{emissive:3354924,emissiveIntensity:.35})},r=(y,x,S,C=0,D=0,z=0)=>{const U=new Ye(x,S);return U.position.set(C,D,z),U.castShadow=!0,U.receiveShadow=!0,y.add(U),U},a=y=>{const x=new ke;x.position.set(y*.095,.91,0),i.add(x),r(x,new Cn(.077,.25,3,7),s.pants,0,-.21,0);const S=new ke;return S.position.set(0,-.42,0),x.add(S),r(S,new Cn(.062,.25,3,7),s.pants,0,-.19,0),r(S,new it(.125,.11,.265,2,.045),s.shoes,0,-.378,.055),r(S,new it(.132,.036,.275,1,.018),s.sole,0,-.432,.055),r(S,new it(.11,.055,.07,1,.025),s.sole,0,-.405,.178),{hip:x,knee:S}},o=a(-1),l=a(1);r(i,new it(.335,.23,.235,2,.085),s.pants,0,.945,0);const c=new ke;c.position.set(0,1.255,0),i.add(c),r(c,new it(.425,.56,.255,3,.115),s.jacket,0,0,0);const h=y=>y-1.255;r(c,new it(.418,.075,.25,2,.035),s.jacketDark,0,h(.995),0),r(c,new _t(.018,.49,.015),s.dark,0,0,.128),r(c,new _t(.034,.055,.024),s.band,0,h(1.47),.132),r(c,new _t(.39,.034,.012),s.band,0,h(1.165),.13),r(c,new _t(.39,.034,.012),s.band,0,h(1.14),.13);const u=r(c,new _t(.085,.058,.012),s.jacketDark,-.125,h(1.365),.132);r(u,new _t(.045,.012,.014),s.band,0,0,.004),r(c,new it(.11,.075,.02,1,.02),s.jacketDark,-.115,h(1.075),.126),r(c,new it(.11,.075,.02,1,.02),s.jacketDark,.115,h(1.075),.126);const d=r(c,new fi(.1,.035,6,14),s.jacketDark,0,h(1.53),-.005);d.rotation.x=Math.PI/2,d.scale.set(1.08,.95,1);let f=null;if(e.hasBackpack){f=new ke,i.add(f),r(f,new it(.34,.42,.19,2,.085),be(e.backpack,.88),0,1.27,-.215),r(f,new it(.26,.2,.075,1,.04),be(new Ce(e.backpack).multiplyScalar(.8),.9),0,1.18,-.32),r(f,new it(.3,.055,.2,1,.03),be(new Ce(e.backpack).multiplyScalar(.7),.9),0,1.48,-.215);for(const x of[-1,1])r(f,new _t(.04,.46,.03),s.jacketDark,x*.13,1.34,-.11),r(f,new _t(.038,.42,.028),be(2964018,.9),x*.135,1.3,.118);const y=r(f,new Yt(.042,.042,.24,8),be(7314522,.85),-.195,1.07,-.265);y.rotation.z=Math.PI/2}const g=y=>{const x=new ke;x.position.set(y*.25,1.435,0),x.rotation.z=y*.1,i.add(x),r(x,new gt(.078,8,6),s.jacket,0,.005,0),r(x,new Cn(.062,.215,2,7),s.jacket,0,-.15,0);const S=new ke;return S.position.set(0,-.305,0),x.add(S),r(S,new Cn(.054,.21,2,7),s.jacket,0,-.145,0),r(S,new Yt(.058,.058,.045,8),s.jacketDark,0,-.27,0),r(S,new gt(.06,8,6),s.skin,0,-.33,.008).scale.set(.84,1.12,.94),{shoulder:x,elbow:S}},_=g(-1),m=g(1);r(i,new Yt(.052,.06,.12,8),s.skin,0,1.55,0);const p=new ke;p.position.set(0,1.56,0),i.add(p),r(p,new gt(.125,16,12),s.skin,0,.095,.005).scale.set(1,1.13,.98),r(p,new gt(.075,10,8),s.skin,0,.035,.05).scale.set(1,.82,.92);for(const y of[-1,1]){r(p,new gt(.034,8,6),s.skinShade,y*.123,.095,-.002).scale.set(.52,1,.8);const x=r(p,new gt(.022,8,6),s.white,y*.044,.118,.108);x.scale.set(1,.9,.5),x.castShadow=!1;const S=r(p,new gt(.0115,6,5),s.iris,y*.044,.118,.119);S.scale.set(1,1,.45),S.castShadow=!1;const C=r(p,new _t(.05,.01,.013),s.hair,y*.044,.153,.114);C.rotation.z=-y*.1,C.castShadow=!1}r(p,new gt(.022,8,6),s.skinShade,0,.087,.128).scale.set(.8,1,.95),r(p,new _t(.045,.007,.012),s.lip,0,.048,.121).castShadow=!1;const M=s.hair;r(p,new gt(.131,14,10),M,0,.136,-.038).scale.set(1.03,.98,1);for(const y of[-1,1])r(p,new gt(.042,8,6),M,y*.112,.065,-.02).scale.set(.65,1.15,1);const T=r(p,new gt(.105,10,6),M,0,.19,.035);T.scale.set(1.12,.45,.72),T.castShadow=!1;let A=null;if(e.beanie){A=new ke,p.add(A),r(A,new gt(.139,14,10,0,Math.PI*2,0,Math.PI*.62),be(e.beanie,.94,0,{side:St}),0,.13,-.008).scale.set(1.02,1.05,1.03);const x=r(A,new fi(.128,.03,6,16),be(new Ce(e.beanie).multiplyScalar(1.14),.95),0,.138,-.008);x.rotation.x=Math.PI/2,x.scale.set(1,.97,1),r(A,new gt(.042,8,6),be(e.pom,.95),0,.315,-.012).scale.set(1,.95,1),T.visible=!1}else if(e.cap){A=new ke,p.add(A),r(A,new gt(.136,12,8,0,Math.PI*2,0,Math.PI*.5),be(e.cap,.88),0,.14,-.005).scale.set(1.02,.92,1.04);const x=r(A,new Yt(.13,.13,.018,12,1,!1,0,Math.PI),be(new Ce(e.cap).multiplyScalar(.85),.9),0,.155,.095);x.rotation.y=-Math.PI/2,x.rotation.x=.12,x.scale.set(1,1,.95),T.visible=!1}if(e.bag){const y=be(e.bag,.85);r(i,new it(.085,.29,.3,2,.035),y,-.335,.92,0),r(i,new _t(.025,.46,.03),be(new Ce(e.bag).multiplyScalar(.62),.86),-.31,1.2,-.05).rotation.x=-.05,r(i,new _t(.025,.46,.03),be(new Ce(e.bag).multiplyScalar(.62),.86),-.31,1.2,.05).rotation.x=.05}return t.scale.setScalar(e.scale),t.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),xv([i,c,p,o.hip,l.hip,o.knee,l.knee,_.shoulder,m.shoulder,_.elbow,m.elbow]),{root:t,visual:i,torso:c,head:p,hat:A,backpack:f,legL:o.hip,legR:l.hip,kneeL:o.knee,kneeR:l.knee,armL:_.shoulder,armR:m.shoulder,elbowL:_.elbow,elbowR:m.elbow,phase:0,amp:0,time:0,bend:0,opts:e,height:1.8*e.scale}}function zu(n,e,t,i={}){const s=i.time??0,r=t>.15,a=t>5||i.run,o=a?.74:.62,l=r?Math.min(1.25,t/(a?5.2:3.9))*o:0;n.amp=Rn.lerp(n.amp,l,1-Math.exp(-10*e));const c=r?2.4+Math.min(t,7.2)*1.78:0;n.phase+=e*c,n.time=s;const h=Math.sin(n.phase),u=Math.cos(n.phase),d=n.amp,f=Math.min(1,d/.25);n.legL.rotation.x=h*d,n.legR.rotation.x=-h*d,n.kneeL.rotation.x=.05+Math.max(0,-u)*d*1.35*f,n.kneeR.rotation.x=.05+Math.max(0,u)*d*1.35*f,n.armL.rotation.x=-h*d*.72,n.armR.rotation.x=h*d*.72,n.elbowL.rotation.x=-.22-Math.max(0,-h)*d*.55,n.elbowR.rotation.x=-.22-Math.max(0,h)*d*.55,n.armL.rotation.z=-.1-d*.02,n.armR.rotation.z=.1+d*.02,n.torso.rotation.y=h*d*.085,n.torso.rotation.x=.025+d*.035,n.head.rotation.y=-h*d*.045,n.head.rotation.x=-.02*d+Math.sin(s*.8+1.3)*.02*(1-f);const g=Math.abs(Math.sin(n.phase))*.032*d+Math.sin(s*1.9)*.005*(1-f);n.visual.position.y=g,n.visual.rotation.z=h*d*.022,n.bend=Rn.lerp(n.bend,i.bend??0,1-Math.exp(-12*e)),n.visual.rotation.x=n.bend*.55,n.visual.position.y-=n.bend*.07,n.bend>.02&&(n.armL.rotation.x-=n.bend*.85,n.armR.rotation.x-=n.bend*.85)}const _n=new gt(1,14,10),Kt=new gt(1,10,7),Dh=[13846578,2063236,14000173,7163292,3829680,12079231];function Ou(n,e={}){const t=e.seed??1,i=new ke,s=new ke;i.add(s),i.scale.setScalar(n.size);const r=n.length,a=n.girth,o=n.leg,l=Wr(n.coat,n.coat2,700,t,.045),c=Wr(n.coat2,n.coat,760,t+3,.045),h=Wr(n.accent,n.coat,620,t+7,.035),u=Wr(n.muzzle,n.coat2,500,t+11,.03),d=be(1511951,.32,.05),f=be(788744,.16,.1),g=be(Dh[(t+(e.collarShift??0))%Dh.length],.62),_=be(15122522,.3,.85),m=(ee,de,H,K=1,ne=1,ce=1,he=0,Ue=0,Je=0)=>{const I=new Ye(de,H);return I.scale.set(K,ne,ce),I.position.set(he,Ue,Je),I.castShadow=!0,I.receiveShadow=!0,ee.add(I),I},p=(ee,de,H,K=1,ne=1,ce=1,he=0,Ue=0,Je=0)=>{const I=m(ee,de,H,K,ne,ce,he,Ue,Je);return I.castShadow=!1,I},b=(1-o)*.46,v=new ke;v.position.y=.56-b,s.add(v);const M=v.position.y;m(v,_n,l,.205*a,.225*a,.4*r,0,0,0),m(v,_n,l,.212*a,.25*a,.24*r,0,.035,.19*r),m(v,_n,l,.208*a,.238*a,.24*r,0,.015,-.21*r),p(v,_n,h,.15*a,.145*a,.31*r,0,-.095*a,.03),n.saddle&&m(v,_n,c,.18*a,.168*a,.3*r,0,.093*a,-.09*r),n.socks;const w=m(v,new Cn(.108*a,.19,3,7),l,1,1,1,0,.2,.31*r);w.rotation.x=.74,m(v,_n,h,.125*a,.17*a,.12*r,0,.115,.35*r);const T=m(v,new Yt(.118*a+.008,.128*a+.008,.06,10,1,!0),g,1,1,1,0,.255,.39*r);T.rotation.x=.74;const A=m(v,new gt(.03,6,5),_,1,.55,1,.02,.165,.47*r);A.castShadow=!1;const y=new It;y.position.set(0,.245,.43*r),v.add(y);const x=new ke;if(x.position.set(0,.31,.44*r),v.add(x),e.headTilt&&(x.rotation.z=e.headTilt),m(x,_n,l,.157,.158,.165,0,.04,.055),n.fluffy>.5){const ee=n.fluffy;m(x,Kt,h,.135,.125,.125,0,0,.1),m(x,Kt,l,.08,.08,.075,-.09,.08,.075),m(x,Kt,l,.08,.08,.075,.09,.08,.075),m(x,Kt,h,.07*ee,.065*ee,.07*ee,0,.19,.04)}n.mask&&(m(x,_n,h,.062,.085,.07,-.058,.03,.14),m(x,_n,h,.062,.085,.07,.058,.03,.14),m(x,_n,h,.032,.13,.065,0,.095,.128));const S=m(x,_n,u,.09,.077,.135,0,0,.205);n.flat?(S.scale.set(.115,.07,.09),S.position.z=.195,m(x,Kt,u,.092,.048,.06,0,-.03,.215)):m(x,Kt,u,.073,.043,.1,0,-.043,.225);const C=n.flat?.278:.328,D=p(x,Kt,d,.05,.038,.036,0,.022,C);D.castShadow=!0;const z=be(16777215,.2);for(const ee of[-1,1]){p(x,Kt,h,.036,.02,.03,ee*.078,.135,.152);const de=p(x,Kt,f,.027,.03,.025,ee*.076,.085,.172);de.castShadow=!1,p(x,Kt,z,.0075,.0085,.006,ee*.068,.098,.193);const H=p(x,Kt,h,.033,.014,.022,ee*.074,.137,.15);H.rotation.z=-ee*.25}const U=be(10250848,.9),O=[];for(const ee of[-1,1]){const de=new ke;if(de.position.set(ee*.118,.105,.045),x.add(de),n.ear==="floppy"){const H=n.earSize,K=m(de,new it(.085*H,.23*H,.05,2,.028),c,1,1,1,ee*.018,-.095*H,.005);K.rotation.z=ee*.16,K.rotation.x=.1}else if(n.ear==="bat"){const H=n.earSize,K=m(de,_n,l,.07*H,.145*H,.045,ee*.025,.085*H,0);K.rotation.z=-ee*.3}else if(n.ear==="semi"){const H=m(de,new ps(.066,.18,8),l,1,1,.75,ee*.018,.075,0);H.rotation.z=-ee*.52}else{const H=n.earSize,K=m(de,new ps(.077*H,.21*H,8),l,1,1,.8,ee*.012,.105*H,-.005);K.rotation.z=-ee*.2,K.rotation.x=-.08;const ne=p(de,new ps(.045*H,.145*H,7),U,1,1,.45,ee*.012,.098*H,.015);ne.rotation.z=-ee*.2,ne.rotation.x=-.08}O.push(de)}const F=new ke;F.position.set(0,.12,-.42*r),F.rotation.order="YXZ",v.add(F);const W=n.tail;if(W==="pom")m(F,new Cn(.045,.08,2,6),l,1,1,1,0,.07,0),m(F,Kt,n.fluffy>.5?h:l,.085,.09,.085,0,.17,0),F.rotation.x=-.35;else if(W==="curl"){const ee=m(F,new fi(.145,.052,6,12,Math.PI*1.3),l);ee.rotation.set(0,Math.PI/2,Math.PI*.52),ee.position.set(0,.09,-.035),F.rotation.x=0}else{const ee=W==="feather",de=W==="saber",H=de?-1.02:W==="curl"?-.8:-1.12;F.rotation.x=H;const K=ee?.36:de?.37:.31;m(F,new Cn(ee||de?.058:.047,K,2,7),l,1,1,1,0,.05+K*.5,0),ee?m(F,Kt,h,.085,.16,.085,0,.05+K*.86,0):de&&m(F,Kt,c,.062,.11,.062,0,.06+K*.9,0)}const N=.125*a+.006,G=.265*r,Y=-.275*r,$=.062*(.84+.16*a),B=[],j=[[-N,G,"FL",0],[N,G,"FR",Math.PI],[-N,Y,"BL",Math.PI],[N,Y,"BR",0]];for(const[ee,de,H,K]of j){const ne=new ke;ne.position.set(ee,.46*o,de),s.add(ne);const ce=.2*o,he=.19*o,Ue=$*(.86+.14*o);m(ne,new Cn(Ue,ce,2,7),l,1,1,1,0,-ce*.5-.02,0);const Je=new ke;Je.position.set(0,-ce-.02,0),ne.add(Je);const I=n.socks&&(H==="FL"||H==="FR"||H==="BR")?h:l;m(Je,new Cn(Ue*.82,he,2,7),I,1,1,1,0,-he*.5,0);const et=m(Je,new it(.115*(.9+.1*a),.068,.165,2,.032),n.socks?h:l,1,1,1,0,-he-.012,.03);et.castShadow=!0,B.push({pivot:ne,knee:Je,name:H,off:K,upper:ce,lower:he})}return i.traverse(ee=>{ee.isMesh&&(ee.castShadow=!0)}),ga([v,x,F,...O,...B.flatMap(ee=>[ee.pivot,ee.knee])]),{root:i,visual:s,body:v,head:x,tail:F,ears:O,legs:B,leashAnchor:y,breed:n,size:n.size,bodyBaseY:M,phase:Math.random()*Math.PI*2,seed:t,bodyDrop:b,fur:l}}function Pl(n,e,t,i={}){const s=i.time??0,r=Rn.clamp(t/2,0,1.18),a=i.pose??"walk",o=i.excite??0;n.phase+=e*(5.2+Math.min(t,6.5)*2.15);const l=n.phase,c=.62*r;for(const m of n.legs){const p=Math.sin(l+m.off);m.pivot.rotation.x=p*c,m.knee.rotation.x=Math.max(0,Math.sin(l+m.off+Math.PI/2))*c*.95}const h=Math.sin(s*1.7+n.seed*1.3)*.0035;let u=n.bodyBaseY+Math.abs(Math.sin(l))*.017*r+h,d=0,f=Math.sin(l)*.025*r,g=0;a==="poop"&&(u-=.065,d=-.16),o>.01&&(u+=Math.abs(Math.sin(s*11))*.015*o),n.body.position.y=u,n.body.position.x=g,n.body.rotation.x=Rn.lerp(n.body.rotation.x,d,1-Math.exp(-12*e)),n.body.rotation.z=f,n.head.rotation.x=Math.sin(l*2)*.028*r+(a==="poop"?.16:0),n.head.rotation.y=Math.sin(s*.72+n.seed*2.1)*.16*(1-Math.min(1,r)),n.head.position.y=.31+Math.sin(l*2+.6)*.012*r;const _=7.5+o*8;n.tail.rotation.y=Math.sin(s*_+n.seed)*(.38+.25*o+.1*r)*(a==="poop"?.35:1);for(let m=0;m<n.ears.length;m++){const p=n.ears[m],b=Math.sin(l*2+m*1.2)*.05*r+Math.sin(s*2+m)*.02;p.rotation.x=Rn.lerp(p.rotation.x,b,1-Math.exp(-10*e))}}let wo=null;function Hv(){if(wo)return wo;const n=document.createElement("canvas");n.width=128,n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,10,64,64,62);t.addColorStop(0,"#ffb23e"),t.addColorStop(1,"#e2662c"),e.fillStyle=t,e.beginPath(),e.arc(64,64,56,0,Math.PI*2),e.fill(),e.lineWidth=8,e.strokeStyle="#fff7e8",e.stroke(),e.fillStyle="#fff7e8",e.font="900 86px Manrope, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("!",64,68);const i=new pu(n);return i.colorSpace=Vt,wo=i,i}const Uh={hatch:{len:3.95,wid:1.74,bodyH:.62,cabinLen:2.05,cabinH:.6,cabinZ:-.3,wheelR:.32},sedan:{len:4.5,wid:1.78,bodyH:.6,cabinLen:2,cabinH:.56,cabinZ:-.18,wheelR:.32},suv:{len:4.35,wid:1.84,bodyH:.78,cabinLen:2.3,cabinH:.72,cabinZ:-.32,wheelR:.36},van:{len:4.95,wid:1.94,bodyH:1.18,cabinLen:2.95,cabinH:.86,cabinZ:-.28,wheelR:.36}},ls=["#c64f3d","#2f6b8f","#e0ad46","#5c7a5a","#ece6da","#414a55","#8d5b9a","#d97b4a","#3c8a86","#b33a4a"];let Gv=1e3;const Eo=new Map;let To=null;function Vv(){return To||(To=new je({vertexColors:!0,roughness:.7,metalness:.32})),To}function Wv(n,e){if(Eo.has(n))return Eo.get(n);const{wheelR:t}=e,i=[],s=(l,c)=>{let h=l.index?l.toNonIndexed():l;for(const u of Object.keys(h.attributes))u!=="position"&&u!=="normal"&&h.deleteAttribute(u);Mv(h,c),i.push(h)},r=new Yt(t,t,.23,14);r.rotateZ(Math.PI/2),s(r,1381911);const a=new Yt(t*.56,t*.56,.238,8);a.rotateZ(Math.PI/2),s(a,12172736);for(let l=0;l<5;l++){const c=l/5*Math.PI,h=new _t(.245,.045,.045);h.translate(0,Math.cos(c)*t*.3,Math.sin(c)*t*.3),s(h,2106152)}const o=Aa(i,!1);return i.forEach(l=>l.dispose()),o.computeBoundingBox(),o.computeBoundingSphere(),Eo.set(n,o),o}function Nh(n,e={}){const t=Uh[e.type??"hatch"]||Uh.hatch,{len:i,wid:s,bodyH:r,cabinLen:a,cabinH:o,cabinZ:l,wheelR:c}=t,h=e.color??ls[0],u=new ke,d=new ke;u.add(d);const f=cv(h,.3,.42,{envMapIntensity:1.25,clearcoat:.9,clearcoatRoughness:.1}),g=be(new Ce(h).multiplyScalar(.62),.55,.3),_=be(2106152,.62,.25),m=new fa({color:1582639,roughness:.06,metalness:.35,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.6}),p=be(12172736,.32,.82),b=be(16775394,.25,.1,{emissive:16770989,emissiveIntensity:1.25}),v=be(10230294,.35,.1,{emissive:16722460,emissiveIntensity:.55}),M=new je({map:uv(`WX ${Gv++%9e3+1e3+(e.plateOffset??0)}`),roughness:.5,metalness:.05}),w=(Y,$,B,j=0,ee=0,de=0,H=!0,K=!0)=>{const ne=new Ye($,B);return ne.position.set(j,ee,de),ne.castShadow=H,ne.receiveShadow=K,Y.add(ne),ne},T=.34,A=T+r*.5;w(d,new it(s,r,i,2,.2),f,0,A,0),w(d,new it(s+.03,.2,i*.98,1,.07),g,0,T+.52,0,!1,!0);const y=i/2-.03;w(d,new it(s*.99,.22,.18,2,.07),_,0,T+.36,y,!0,!0),w(d,new it(s*.99,.22,.18,2,.07),_,0,T+.36,-y,!0,!0),w(d,new it(s*.46,.17,.06,1,.025),_,0,T+.72,i/2+.005,!1,!1);for(let Y=-1;Y<=1;Y++)w(d,new _t(s*.42,.018,.02),p,0,T+.72+Y*.045,i/2+.04,!1,!1);const x=s/2-.32,S=T+r*.72;for(const Y of[-1,1])w(d,new it(.34,.15,.07,1,.035),b,Y*x,S,i/2+.012,!1,!1),w(d,new it(.31,.14,.07,1,.035),v,Y*x,S,-i/2-.012,!1,!1),(e.type==="van"||e.type==="suv")&&w(d,new it(.26,.1,.05,1,.025),b,Y*x,S-.16,i/2+.015,!1,!1);const C=w(d,new xt(.5,.125),M,0,T+.42,i/2+.078,!1,!1);C.castShadow=!1;const D=w(d,new xt(.5,.125),M,0,T+.55,-i/2-.078,!1,!1);D.rotation.y=Math.PI,D.castShadow=!1;const z=A+r/2+o/2-.04;w(d,new it(s*.85,o,a,2,.19),m,0,z,l,!0,!0);const U=A+r/2+o-.02;w(d,new it(s*.83,.1,a*.9,2,.055),f,0,U,l-.02,!0,!0);for(const Y of[-1,1]){const $=Y*(s*.425+.004);for(const B of[l+a*.43,l-a*.43,l+.02])w(d,new _t(.045,o*.92,B===l+.02?.09:.11),f,$,z,B,!1,!1);w(d,new it(.14,.1,.2,1,.04),f,Y*(s/2+.09),A+r/2+.14,l+a*.36,!0,!0)}for(const Y of[-.5,.5])for(const $ of[l+.1,l-a*.3])w(d,new _t(.02,.035,.16),p,Y*s*.93,A+.1,$,!1,!1);if(e.type==="suv")for(const Y of[-1,1])w(d,new it(.05,.06,a*.76,1,.025),p,Y*s*.33,U+.07,l,!0,!0);e.type==="van"&&(w(d,new it(s*.035,.34,i*.5,1,.02),be(14257964,.5),s/2+.005,A+.12,.1,!1,!1),w(d,new it(s*.035,.34,i*.5,1,.02),be(14257964,.5),-s/2-.005,A+.12,.1,!1,!1));const O=[],F=i/2-.86,W=s/2-.085,N=Wv(e.type??"hatch",t),G=Vv();for(const Y of[-1,1])for(const $ of[-F,F]){const B=new ke;B.position.set(Y*W,c,$),u.add(B);const j=new Ye(N,G);j.castShadow=!0,j.receiveShadow=!0,B.add(j),O.push(B)}return ga([d]),e.static&&ga([u]),{root:u,body:d,wheels:O,paint:f,headMat:b,tailMat:v,dims:t,len:i,wid:s,setBrake(Y){v.emissiveIntensity=Y?1.9:.55}}}function Xv(n,e={}){const t=Gn(654321),i=new ke;n.scene.add(i);const s=e.getPlayer??(()=>null),r=e.getPedestrians??(()=>[]),a=e.onHorn??(()=>{}),o=[-17.5,40.6],l=[{x:Lt.parked[0],type:"hatch",color:"#d7d1c5"},{x:Lt.parked[1],type:"suv",color:"#3c6e8f"},{x:Lt.parked[2],type:"sedan",color:"#a9433a"},{x:Lt.parked[3],type:"hatch",color:"#e0ad46"},{x:Lt.vanX,type:"van",color:"#ece6da"}];for(let g=0;g<l.length;g++){const _=l[g],m=Nh(n,{type:_.type,color:_.color,plateOffset:300+g*17,static:!0}),p=_.x+(t()-.5)*.16,b=Lt.vanZ-.05+(t()-.5)*.1;m.root.position.set(p,.055,b),m.root.rotation.y=Math.PI+(t()-.5)*.05,m.setBrake(!1),i.add(m.root),n.addBoxCol(p-m.wid/2-.12,p+m.wid/2+.12,b-m.len/2-.12,b+m.len/2+.12,"parked-car")}const c=2,h=[],u=["hatch","sedan","suv","hatch","sedan"],d=[{dir:1,x:-48},{dir:1,x:-10},{dir:1,x:28},{dir:-1,x:46},{dir:-1,x:4}];for(let g=0;g<d.length;g++){const _=ls[(g*3+1)%ls.length],m=u[g%u.length],p=Nh(n,{type:m,color:_,plateOffset:500+g*23});p.root.rotation.y=d[g].dir>0?Math.PI/2:-Math.PI/2,i.add(p.root);const b=7.4+t()*2.6,v={mesh:p,dir:d[g].dir,laneZ:d[g].dir>0?c:-c,x:d[g].x,speed:b*.8,cruise:b,hornTimer:0,wait:0,colorIdx:(g*3+1)%ls.length,typeIdx:g%u.length};p.root.position.set(v.x,.052,v.laneZ),h.push(v)}return new ke,{update:(g,_)=>{const m=[],p=s();p&&m.push({x:p.x,z:p.z,isPlayer:!0});for(const v of r())m.push({x:v.x,z:v.z,isPlayer:!1});const b=v=>m.some(M=>Math.abs(M.x-v)<2.7&&Math.abs(M.z)<5.4);for(const v of h){if(v.wait>0){v.wait-=g,v.mesh.root.visible=!1,v.wait<=0&&(v.dir=t()>.5?1:-1,v.laneZ=v.dir>0?c:-c,v.x=-v.dir*(70+t()*4),v.cruise=7.4+t()*2.8,v.speed=v.cruise,v.colorIdx=Math.floor(t()*ls.length),v.typeIdx=Math.floor(t()*u.length),v.mesh.paint.color.set(ls[v.colorIdx]),v.mesh.root.rotation.y=v.dir>0?Math.PI/2:-Math.PI/2,v.hornTimer=0,v.mesh.root.visible=!0,v.mesh.root.position.set(v.x,.052,v.laneZ));continue}const M=v.mesh.len/2;let w=v.cruise,T=1/0,A=!1;for(const S of o){const D=(S-v.dir*(1.75+M+.35)-v.x)*v.dir;if(!(D<-1.2||D>14)&&b(S)&&D>-1.2){T=Math.min(T,Math.max(0,D-.25));const z=Math.max(0,(D-.5)*.85);z<w&&(w=z,A=!0)}}for(const S of m){if(Math.abs(S.z-v.laneZ)>1.55)continue;const z=(S.x-v.x)*v.dir-M;if(z>-.4&&z<9.5){const U=Math.max(0,(z-1.7)*1.05);U<w&&(w=U,A=!0),z>1.2?T=Math.min(T,Math.max(0,z-1.25)):T=0}}w<v.speed?v.speed=Math.max(w,v.speed-12*g):v.speed=Math.min(w,v.speed+3.2*g),T!==1/0&&T<=.001&&(v.speed=Math.min(v.speed,.4));let y=v.speed*g;T!==1/0&&(y=Math.min(y,T)),y<=1e-4&&(y=0,v.speed=Math.min(v.speed,.15)),v.x+=v.dir*y,v.mesh.setBrake(A||v.speed<.4),v.mesh.root.position.set(v.x,.052,v.laneZ);const x=y/v.mesh.dims.wheelR;for(const S of v.mesh.wheels)S.rotation.x+=x;if(p&&v.speed<.3){const S=(p.x-v.x)*v.dir;S>0&&S<M+5&&Math.abs(p.z-v.laneZ)<1.7?(v.hornTimer+=g,v.hornTimer>1.6&&(v.hornTimer=-3,a(v))):v.hornTimer>0&&(v.hornTimer=0)}else v.hornTimer>0&&(v.hornTimer=0);Math.abs(v.x)>70&&(v.wait=1.2+t()*2.8,v.mesh.root.visible=!1)}},traffic:h,parkedRoot:i}}const Ll=2.9,Xs=1.55,Ao=Ll+.35,Ei=.075,Fh=new Ce;class Ro{constructor(e,t=!0){this.pts=e.map(r=>Array.isArray(r)?{x:r[0],z:r[1]}:{x:r.x,z:r.z}),this.closed=t,this.cum=[0];for(let r=1;r<this.pts.length;r++){const a=this.pts[r-1],o=this.pts[r];this.cum[r]=this.cum[r-1]+Math.hypot(o.x-a.x,o.z-a.z)}const i=this.pts[this.pts.length-1],s=this.pts[0];this.length=this.cum[this.cum.length-1]+(t?Math.hypot(s.x-i.x,s.z-i.z):0)}at(e,t){let i=e%this.length;i<0&&(i+=this.length);const s=this.pts.length;let r=0,a=s-1;for(;r<a;){const f=r+a+1>>1;this.cum[f]<=i?r=f:a=f-1}const o=r,l=this.pts[o];let c,h=this.cum[o],u;o<s-1?(c=this.pts[o+1],u=this.cum[o+1]-h):this.closed?(c=this.pts[0],u=this.length-h):(c=l,u=1);const d=u>1e-6?Math.min(1,Math.max(0,(i-h)/u)):0;return t.x=l.x+(c.x-l.x)*d,t.z=l.z+(c.z-l.z)*d,t.heading=Math.atan2(c.x-l.x,c.z-l.z),t}}function $v(n,e){const t=new Ql(n.map(([s,r])=>new L(s,0,r)),!1,"centripetal"),i=[];for(let s=0;s<=e;s++){const r=t.getPointAt(s/e);i.push({x:r.x,z:r.z})}return i}function qv(){const n=new Ro([[-17.5,5.62],[40.6,5.62],[40.6,-5.62],[-17.5,-5.62]],!0),e=[],t=7.2,i=40;for(let u=0;u<i;u++){const d=u/i*Math.PI*2;e.push({x:jt.x+Math.cos(d)*t,z:jt.z+Math.sin(d)*t})}const s=new Ro(e,!0),a=$v([[-17.5,-9.4],[-17.65,-11.6],[-19.3,-14.9],[-22.3,-18.2],[-24.8,-21.9],[-26.1,-25.3],[-27.72,-29.11]],34),o=Math.atan2(-29.11-jt.z,-27.72-jt.x),l=[];for(let u=1;u<36;u++){const d=o+u/36*Math.PI*2;l.push({x:jt.x+Math.cos(d)*t,z:jt.z+Math.sin(d)*t})}const c=a.slice(0,-1).reverse(),h=new Ro([...a,...l,...c],!0);return{sidewalk:n,plazaRing:s,gateLoop:h}}const Il=["Dzień dobry!","Miłego spaceru!","Śliczne pieski!","Piękny dziś dzień!"];let jr=null;function Yv(){return jr||(jr=Il.map(n=>Nt(512,192,(e,t,i)=>{e.clearRect(0,0,t,i);const s=16,r=10,a=t-32,o=130,l=38;e.beginPath(),e.roundRect(s,r,a,o,l),e.fillStyle="#fffaf0",e.fill(),e.strokeStyle="#1b4338",e.lineWidth=7,e.stroke(),e.beginPath(),e.moveTo(t/2-34,r+o-5),e.lineTo(t/2,r+o+40),e.lineTo(t/2+34,r+o-5),e.closePath(),e.fillStyle="#fffaf0",e.fill(),e.beginPath(),e.moveTo(t/2-34,r+o+1),e.lineTo(t/2,r+o+40),e.lineTo(t/2+34,r+o+1),e.stroke(),e.fillStyle="#1b3b32",e.font='700 54px "Fraunces Variable", Georgia, serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n,t/2,r+o/2+3)})),jr)}function Co(n,e,t,i){const s=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+s*(1-Math.exp(-t*i))}function Zv(n,e={}){const{scene:t}=n,i=e.getPlayer??(()=>({x:0,z:0})),s=e.getHasDogs??(()=>!1),r=e.onIncident??(()=>{}),a=e.onGreet??(()=>{}),o=qv(),l=Hv(),c=Yv(),h=new yn(Ll-.07,Ll+.04,72),u=new yn(Xs-.055,Xs+.025,56),d=new yn(.58,.69,40),f=[{kind:"dog",route:"sidewalk",dist:6,dir:1,speed:1.16,pal:2,scale:1,bag:null,dogBreed:"owczarek",dogSeed:11},{kind:"neutral",route:"sidewalk",dist:40,dir:1,speed:1.28,pal:3,scale:.97,bag:"#8a6b4a"},{kind:"dog",route:"sidewalk",dist:76,dir:-1,speed:1.06,pal:6,scale:.98,bag:null,dogBreed:"husky",dogSeed:23},{kind:"neutral",route:"sidewalk",dist:112,dir:-1,speed:1.2,pal:4,scale:1.03,bag:"#3f5f8a"},{kind:"dog",route:"plazaRing",dist:11,dir:1,speed:.96,pal:5,scale:.96,bag:"#8a6b4a",dogBreed:"border",dogSeed:37},{kind:"neutral",route:"plazaRing",dist:30,dir:-1,speed:1.04,pal:1,scale:1.02,bag:null},{kind:"dog",route:"gateLoop",dist:18,dir:1,speed:1.02,pal:1,scale:1.01,bag:null,dogBreed:"beagle",dogSeed:41},{kind:"neutral",route:"gateLoop",dist:68,dir:-1,speed:1.12,pal:2,scale:.99,bag:"#6f5a3e"}],g=[],_=[];for(let M=0;M<f.length;M++){const w=f[M],T=o[w.route],A=T.at(w.dist,{}),y=Ih[w.pal%Ih.length],x=Fu({jacket:y.jacket,pants:y.pants,hair:y.hair??"#3a2a20",beanie:null,shoes:y.shoes,sole:y.sole,scale:w.scale,hasBackpack:!1,bag:w.bag??null,skin:["#d7a37d","#c58f68","#e2b592","#b67e59"][M%4]});x.root.position.set(A.x,Ei,A.z),x.root.rotation.y=A.heading+(w.dir<0?Math.PI:0),t.add(x.root);const S={id:M,kind:w.kind,route:T,dist:w.dist,dir:w.dir,speed:w.speed,baseSpeed:w.speed,x:A.x,z:A.z,heading:A.heading+(w.dir<0?Math.PI:0),scale:w.scale,rig:x,pal:w.pal,bag:w.bag??null,alert:0,alertActive:!1,incidentCd:0,lungeTimer:0,greetCd:2+M*1.7,greetTimer:0,bubbleVariant:0,wavePhase:M*1.3,_sample:{}};if(w.kind==="dog"){const C=new en({color:15246906,transparent:!0,opacity:.16,depthWrite:!1,side:St}),D=new Ye(h,C);D.rotation.x=-Math.PI/2,D.position.set(A.x,.105,A.z),D.renderOrder=1,t.add(D);const z=new en({color:14172975,transparent:!0,opacity:0,depthWrite:!1,side:St}),U=new Ye(u,z);U.rotation.x=-Math.PI/2,U.position.set(A.x,.108,A.z),U.renderOrder=2,t.add(U);const O=new bs({map:l,transparent:!0,opacity:.55,depthWrite:!1,depthTest:!1}),F=new ar(O);F.position.set(A.x,2.55*w.scale,A.z),F.scale.set(.58,.58,1),F.renderOrder=30,t.add(F),S.ring=D,S.ringMat=C,S.hitRing=U,S.hitMat=z,S.icon=F,S.iconMat=O;const W=pa.find(de=>de.id===w.dogBreed)??pa[0],N=Ou(W,{seed:w.dogSeed,collarShift:M});N.root.scale.setScalar(W.size*.96),t.add(N.root);const G=Math.cos(S.heading),Y=-Math.sin(S.heading),$=Math.sin(S.heading),B=Math.cos(S.heading),j=A.x+G*.62+$*.3,ee=A.z+Y*.62+B*.3;N.root.position.set(j,Ei,ee),N.root.rotation.y=S.heading,S.dog={rig:N,x:j,z:ee,heading:S.heading,speed:0,leash:new Nu(t,"#b34a35",.012),breed:W},_.push(S)}else{const C=new en({color:8839360,transparent:!0,opacity:0,depthWrite:!1,side:St}),D=new Ye(d,C);D.rotation.x=-Math.PI/2,D.position.set(A.x,.105,A.z),D.renderOrder=1,t.add(D),S.ring=D,S.ringMat=C;const z=new bs({map:c[0],transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),U=new ar(z);U.position.set(A.x,2.5*w.scale,A.z),U.scale.set(1.9,.71,1),U.renderOrder=30,U.visible=!1,t.add(U),S.bubble=U,S.bubbleMat=z}g.push(S)}const m=new L,p=new L,b={};return{update:(M,w)=>{const T=i(),A=s();for(const y of g){const x=y.kind==="dog";let S=Math.hypot(T.x-y.x,T.z-y.z),C=!1,D=null;if(x){y.incidentCd>0&&(y.incidentCd=Math.max(0,y.incidentCd-M)),y.lungeTimer>0&&(y.lungeTimer=Math.max(0,y.lungeTimer-M));const U=S<Ao;y.alertActive=U;const O=U?Rn.clamp((Ao+.4-S)/(Ao+.4-Xs),.3,1):0;y.alert+=(O-y.alert)*(1-Math.exp(-9*M)),U&&(C=!0,D=Math.atan2(T.x-y.x,T.z-y.z)),S<Xs&&y.incidentCd<=0&&(y.incidentCd=7,y.lungeTimer=.85,y.alert=1,r(y,S))}if(C)D!==null&&(y.heading=Co(y.heading,D,8,M));else{y.dist+=y.dir*y.baseSpeed*M,y.route.at(y.dist,b);const U=b.x,O=b.z,F=b.heading+(y.dir<0?Math.PI:0);y.x+=(U-y.x)*(1-Math.exp(-14*M)),y.z+=(O-y.z)*(1-Math.exp(-14*M)),y.heading=Co(y.heading,F,7,M)}y.rig.root.position.set(y.x,Ei,y.z),y.rig.root.rotation.y=y.heading;const z=C?0:y.baseSpeed;if(zu(y.rig,M,z,{time:w}),!x){y.greetCd>0&&(y.greetCd-=M),y.greetTimer>0&&(y.greetTimer-=M);const U=S<4.4;if(U&&y.greetTimer<=0&&y.greetCd<=0&&!y.bubble.visible){y.greetTimer=2.4,y.greetCd=15;let F;A&&Math.random()<.55?F=2:F=Math.floor(Math.random()*Il.length),F===2&&!A&&(F=0),y.bubbleVariant=F,y.bubbleMat.map=c[F],y.bubbleMat.needsUpdate=!0,y.bubble.visible=!0,a(y,Il[F])}if(y.bubble.visible){const F=y.greetTimer>0;y.bubbleMat.opacity+=((F?1:0)-y.bubbleMat.opacity)*(1-Math.exp(-10*M)),!F&&y.bubbleMat.opacity<.02&&(y.bubble.visible=!1,y.bubbleMat.opacity=0),y.bubble.position.set(y.x,Ei+2.52*y.scale+Math.sin(w*2.2+y.id)*.04,y.z)}if(y.greetTimer>.15){const F=Math.sin(w*9+y.wavePhase)*.28;y.rig.armR.rotation.x=-2.25+F,y.rig.armR.rotation.z=.34,y.rig.elbowR.rotation.x=-.55+F*.7}const O=Rn.clamp((12-S)/12,0,1)*(U?.42:.22);y.ringMat.opacity+=(O-y.ringMat.opacity)*(1-Math.exp(-6*M)),y.ring.position.set(y.x,.105,y.z)}if(x){y.ring.position.set(y.x,.105,y.z),y.hitRing.position.set(y.x,.108,y.z);const U=Rn.clamp((22-S)/8,0,1),O=U*(.1+y.alert*.5+(y.alertActive?Math.sin(w*9)*.06:0));y.ringMat.opacity=Math.max(0,O),Fh.setHSL(Rn.lerp(.105,.015,y.alert),.82,.54),y.ringMat.color.copy(Fh),y.hitMat.opacity=U*y.alert*(.26+Math.sin(w*10)*.08),y.ring.visible=O>.004,y.hitRing.visible=y.hitMat.opacity>.004;const F=y.alertActive||S<9,W=y.alertActive?.95+Math.sin(w*11)*.05:Rn.clamp((9-S)/9,0,1)*.5;y.iconMat.opacity+=((F?W:0)-y.iconMat.opacity)*(1-Math.exp(-10*M)),y.icon.visible=y.iconMat.opacity>.02;const N=y.alertActive?1+Math.sin(w*10)*.07:1;y.icon.position.set(y.x,Ei+2.42*y.scale+Math.sin(w*2.4+y.id)*.05,y.z),y.icon.scale.set(.58*N,.58*N,1);const G=y.dog,Y=Math.sin(y.heading),$=Math.cos(y.heading),B=Math.cos(y.heading),j=-Math.sin(y.heading);let ee,de;if(y.alertActive){const et=T.x-y.x,ze=T.z-y.z,Pe=Math.hypot(et,ze)||1;ee=y.x+et/Pe*1.05+B*.22,de=y.z+ze/Pe*1.05+j*.22}else ee=y.x+B*.62+Y*.32,de=y.z+j*.62+$*.32;const H=ee-G.x,K=de-G.z,ne=Math.hypot(H,K),ce=G.x,he=G.z;if(ne>3.2)G.x=ee,G.z=de,G._speed=0;else if(ne>.04){const et=y.alertActive?4.4:Math.max(2.6,y.baseSpeed*1.9),ze=Math.min(et,ne*3.4);G._speed=(G._speed??0)+(ze-(G._speed??0))*(1-Math.exp(-10*M));const Pe=Math.min(ne,G._speed*M);G.x+=H/ne*Pe,G.z+=K/ne*Pe}else G._speed=0;const Ue=M>0?Math.min(6,Math.hypot(G.x-ce,G.z-he)/M):0;G.speed=Ue;let Je;y.alertActive?Je=Math.atan2(T.x-G.x,T.z-G.z):ne>.25?Je=Math.atan2(H,K):Je=y.heading,G.heading=Co(G.heading,Je,10,M),G.rig.root.position.set(G.x,Ei,G.z),G.rig.root.rotation.y=G.heading,Pl(G.rig,M,Ue,{time:w+y.id,excite:y.alertActive?.9:.25,pose:"walk"});const I=y.scale;m.set(y.x+B*.31*I+Y*.08,Ei+1.02*I,y.z+j*.31*I+$*.08),G.rig.leashAnchor.getWorldPosition(p),G.leash.update(m,p,.9)}}},pedestrians:g,dogWalkers:_,routes:o}}const rc="lapa-w-lape-save-v1",Ti=.075,Jv={pickup:"#efb04a",walk:"#39a99a",return:"#63aa62"},Po=[{x:-.78,back:.42},{x:.78,back:.42},{x:-1.28,back:1.15},{x:1.28,back:1.15}];function Dn(n,e,t){return Math.max(e,Math.min(t,n))}function os(n,e,t,i){return n+(e-n)*(1-Math.exp(-t*i))}function Qr(n,e,t,i){const s=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+s*(1-Math.exp(-t*i))}function Kv(){const n={v:1,cash:on.startCash,upgrades:{...rv},stats:{jobs:0,earned:0,spent:0,poopsCleaned:0,incidents:0,distance:0},sound:!0,discovered:[]};try{const e=localStorage.getItem(rc);if(!e)return n;const t=JSON.parse(e);if(!t||typeof t!="object")return n;n.cash=Number.isFinite(t.cash)?Math.max(0,Math.round(t.cash)):n.cash,n.sound=t.sound!==!1,n.discovered=Array.isArray(t.discovered)?t.discovered.filter(i=>typeof i=="string"):[];for(const i of ma){const s=t.upgrades?.[i.id];n.upgrades[i.id]=Number.isFinite(s)?Dn(Math.floor(s),0,i.costs.length):0}for(const i of Object.keys(n.stats))Number.isFinite(t.stats?.[i])&&(n.stats[i]=t.stats[i]);return n}catch{return n}}function jv(n){try{localStorage.setItem(rc,JSON.stringify(n))}catch{}}function Qv(n,e,t,i,s){n.save(),n.fillStyle=s,n.beginPath(),n.ellipse(e,t+11*i,21*i,17*i,0,0,Math.PI*2),n.fill();for(const[r,a,o]of[[-24,-10,9],[-9,-23,9.5],[9,-23,9.5],[24,-10,9]])n.beginPath(),n.ellipse(e+r*i,t+a*i,o*i,o*1.28*i,0,0,Math.PI*2),n.fill();n.restore()}function e1(n,e,t){return Nt(512,160,(i,s,r)=>{i.clearRect(0,0,s,r),i.beginPath(),i.roundRect(6,6,s-12,r-12,34),i.fillStyle="rgba(15, 36, 30, 0.93)",i.fill(),i.strokeStyle=t,i.lineWidth=5,i.stroke(),i.beginPath(),i.arc(72,80,44,0,Math.PI*2),i.fillStyle=t,i.fill(),Qv(i,72,78,1.05,"#15392f"),i.textAlign="left",i.textBaseline="middle";let a=38;for(i.font=`700 ${a}px "Fraunces Variable", Georgia, serif`;i.measureText(n).width>348&&a>24;)a-=2,i.font=`700 ${a}px "Fraunces Variable", Georgia, serif`;i.fillStyle="#fbf4e4",i.fillText(n,132,64),i.font='600 22px "Manrope Variable", Arial, sans-serif',i.fillStyle="rgba(251, 244, 228, 0.78)",i.fillText(e,133,107,352)})}let ea=null;function t1(){return ea||(ea=Nt(96,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.lineCap="round";const i=[[26,"#9bd06c"],[48,"#e9f5c9"],[70,"#9bd06c"]];for(let s=0;s<i.length;s++){const[r,a]=i[s];n.strokeStyle=a,n.globalAlpha=.85,n.lineWidth=6,n.beginPath(),n.moveTo(r,t-8),n.bezierCurveTo(r-14,t*.72,r+14,t*.5,r,t*.28),n.bezierCurveTo(r-10,t*.14,r+8,t*.06,r+2,4),n.stroke()}n.globalAlpha=1}),ea)}class n1{constructor({scene:e,camera:t,ctx:i,houses:s,housesWorld:r,water:a,audio:o}){this.scene=e,this.camera=t,this.ctx=i,this.colliders=i.colliders,this.audio=o,this.water=a,this.houses=s,this.housePickups=s.map(h=>({x:h.pickup.x,z:h.pickup.z})),this.rng=Gn(20251226),this.state=Kv(),this.soundOn=this.state.sound!==!1,o&&o.setEnabled(this.soundOn),this.onToast=null,this.onFloat=null,this.onInteractionChange=null,this.simTime=0,this.uiVersion=0,this.adSeq=0,this.jobSeq=0,this.poopSeq=0,this.activeJobs=[],this.ads=[],this.pack=[],this.waitingDogs=new Map,this.poops=[],this.interaction=null,this.nearPoop=null,this.warning={active:!1,level:0,distance:0},this.incidentFlash=0,this.incidentLock=-10,this.discovered=new Set(this.state.discovered),this._poopHintShown=!1,this._tmpPos={x:0,z:0},this._tmpV=new L;const l=bi.start,c=Fu({jacket:"#e2a13a",pants:"#27364c",beanie:"#1e6a70",pom:"#f3e4c6",shoes:"#7b593c",sole:"#ece3d2",hasBackpack:!0,backpack:"#35473c",skin:"#d7a37d",hair:"#3a2a20"});this.scene.add(c.root),this.player={x:l.x,z:l.z,heading:l.heading,speed:0,rig:c,bend:0,cleanTimer:0,moving:!1},c.root.position.set(this.player.x,Ti,this.player.z),c.root.rotation.y=this.player.heading,this.input={x:0,y:0},this.cam={yaw:0,pitch:.34,dist:6.3,lastInput:-10,obstruct:1,target:new L(this.player.x,1.34,this.player.z)},this.markerGeos={ring:new yn(1.16,1.42,48),inner:new yn(.56,.65,40),disc:new pi(1.12,40),beam:new Yt(.42,.74,5.6,22,1,!0)},this.poopAssets={blob:new gt(1,14,10),mat:new je({color:5913124,roughness:.62,metalness:.02,envMapIntensity:.45}),mat2:new je({color:7227437,roughness:.58,metalness:.02,envMapIntensity:.5}),shadowGeo:new pi(.22,18),shadowMat:new en({color:1713180,transparent:!0,opacity:.24,depthWrite:!1}),ringGeo:new yn(.42,.53,28),ringMat:new en({color:16765803,transparent:!0,opacity:.92,depthWrite:!1,side:St}),stinkMat:new bs({map:t1(),transparent:!0,opacity:.72,depthWrite:!1})},this.npc=Zv(i,{getPlayer:()=>this.player,getHasDogs:()=>this.pack.length>0,onIncident:(h,u)=>this.handleIncident(h,u),onGreet:()=>{this.audio&&this.audio.greet()}}),this.traffic=Xv(i,{getPlayer:()=>this.player,getPedestrians:()=>this.npc.pedestrians,onHorn:()=>{this.audio&&this.audio.horn()}}),this.refreshAds(),this.updateCamera(.016,1)}get capacity(){return 2+(this.state.upgrades.capacity??0)}save(){this.state.discovered=[...this.discovered],jv(this.state)}setSound(e){this.soundOn=!!e,this.state.sound=this.soundOn,this.audio&&this.audio.setEnabled(this.soundOn),this.save()}resetProgress(){try{localStorage.removeItem(rc)}catch{}}payoutInfo(e){const t=this.state.upgrades,i=Math.max(1,this.pack.length),s=1+on.packBonusPerDog*Math.max(0,i-1),r=1+.12*t.marketing,a=e.basePay*s*r;let o=0;for(const c of this.poops)c.ownerJobId===e.id&&(o+=1);const l=Math.min(.6,on.incidentPenalty*(e.incidents+o));return{gross:Math.round(a),leftovers:o,penaltyRate:l,payout:Math.max(0,Math.round(a*(1-l))),packBonus:s,marketing:r,packCount:i}}makeAd(e,t){const i=this.rng,s=ms.filter(_=>!e.has(_.id)),r=(s.length?s:ms)[Math.floor(i()*(s.length||ms.length))];let a,o,l,c,h=0;do a=pa[Math.floor(i()*pa.length)],o=wh[Math.floor(i()*wh.length)],l=Eh[Math.floor(i()*Eh.length)],c=o,h+=1;while(t.has(c)&&h<40);t.add(c);const u=ca[Math.floor(i()*ca.length)],d=this.housePickups[r.id],f=Math.hypot(u.x-d.x,u.z-d.z),g=Math.max(14,Math.round((12+f*.34+a.size*4)/2)*2);return{id:`ad${++this.adSeq}`,owner:r,ownerIndex:r.id,dog:{name:o,breed:a,temperament:l},poi:u,dist:Math.round(f),basePay:g,seed:1+Math.floor(i()*99999),accepted:!1}}refreshAds(){const e=new Set,t=new Set;for(const i of this.activeJobs)e.add(i.ownerIndex),t.add(i.dog.name);this.ads=this.ads.filter(i=>!i.accepted);for(const i of this.ads)e.add(i.ownerIndex),t.add(i.dog.name);for(;this.ads.length<on.maxAds;){const i=this.makeAd(e,t);this.ads.push(i),e.add(i.ownerIndex)}}acceptAd(e){const t=this.ads.find(s=>s.id===e&&!s.accepted);if(!t)return{ok:!1,reason:"missing",message:"To ogłoszenie nie jest już aktualne."};if(this.activeJobs.length>=this.capacity){this.audio&&this.audio.deny();const s=`Twój pakiet jest pełny (${this.activeJobs.length}/${this.capacity}). Odprowadź psa albo kup dodatkową smycz.`;return this.onToast?.(s,"warn"),{ok:!1,reason:"full",message:s}}t.accepted=!0;const i={id:`job${++this.jobSeq}`,adId:t.id,owner:t.owner,ownerIndex:t.ownerIndex,dog:t.dog,poi:t.poi,basePay:t.basePay,seed:t.seed,dist:t.dist,state:"pickup",incidents:0,cleaned:0,pickedUp:!1,markerState:null,marker:null,mapColorState:null,acceptedAt:this.simTime};return this.activeJobs.push(i),this.spawnWaitingDog(i),this.syncMarkers(),this.refreshAds(),this.uiVersion+=1,this.audio&&this.audio.accept(),this.onToast?.(`Przyjęto zlecenie: ${i.dog.name} (${i.dog.breed.name}). Odbierz psa od ${i.owner.gen??i.owner.short}, dom nr ${i.owner.houseNo}.`,"good"),this.save(),{ok:!0,job:i}}buyUpgrade(e){const t=ma.find(a=>a.id===e);if(!t)return{ok:!1,reason:"missing"};const i=this.state.upgrades[e]??0;if(i>=t.costs.length)return{ok:!1,reason:"max"};const s=t.costs[i];if(this.state.cash<s)return this.audio&&this.audio.deny(),{ok:!1,reason:"cash",message:`Brakuje ${Qt(s-this.state.cash)} na „${t.name}”.`};this.state.cash-=s,this.state.upgrades[e]=i+1,this.state.stats.spent+=s,this.uiVersion+=1,this.audio&&this.audio.upgrade();const r=e==="capacity"?` Możesz teraz prowadzić ${av(this.capacity)} naraz.`:"";return this.onToast?.(`${t.name}: poziom ${i+1}. ${t.effect}.${r}`,"good"),this.save(),{ok:!0,level:i+1,cost:s}}createMarker(){const e=new ke;e.visible=!1,this.scene.add(e);const t=new en({color:16777215,transparent:!0,opacity:.9,side:St,depthWrite:!1}),i=new en({color:16777215,transparent:!0,opacity:.12,side:St,depthWrite:!1}),s=new en({color:16777215,transparent:!0,opacity:.15,side:St,depthWrite:!1,blending:zo}),r=new Ye(this.markerGeos.ring,t);r.rotation.x=-Math.PI/2,r.position.y=.13,r.renderOrder=3,e.add(r);const a=new Ye(this.markerGeos.inner,t);a.rotation.x=-Math.PI/2,a.position.y=.135,a.renderOrder=3,e.add(a);const o=new Ye(this.markerGeos.disc,i);o.rotation.x=-Math.PI/2,o.position.y=.115,o.renderOrder=2,e.add(o);const l=new Ye(this.markerGeos.beam,s);l.position.y=3,l.renderOrder=4,e.add(l);const c=new bs({transparent:!0,depthTest:!1,depthWrite:!1}),h=new ar(c);return h.position.y=3.55,h.scale.set(3.3,1.03,1),h.renderOrder=40,e.add(h),{group:e,ring:r,inner:a,disc:o,beam:l,sprite:h,ringMat:t,discMat:i,beamMat:s,spriteMat:c,colorState:null}}ensureMarker(e){if(e.marker||(e.marker=this.createMarker()),e.markerState===e.state)return;e.markerState=e.state;const t=e.marker,i=Jv[e.state],s=new Ce(i);t.ringMat.color.copy(s),t.discMat.color.copy(s),t.beamMat.color.copy(s);let r,a;e.state==="pickup"?(r=`Odbiór: ${e.dog.name}`,a=`${e.owner.short} • dom nr ${e.owner.houseNo}`):e.state==="walk"?(r=`Cel: ${e.poi.name}`,a=`${e.dog.name} • ${e.dog.breed.name}`):(r=`Odprowadzenie: ${e.dog.name}`,a=`${e.owner.short} • dom nr ${e.owner.houseNo}`);const o=e1(r,a,i);t.spriteMat.map&&t.spriteMat.map.dispose(),t.spriteMat.map=o,t.spriteMat.needsUpdate=!0;const l=e.state==="walk"?1.18:1;t.ring.userData.baseScale=l,t.inner.userData.baseScale=l}syncMarkers(){const e=new Set(this.activeJobs.map(t=>t.id));for(const t of this.activeJobs)this.ensureMarker(t);for(const t of[...this._markerCleanup??[]])!e.has(t.id)&&t.marker&&this.disposeMarker(t);this._markerCleanup=[]}disposeMarker(e){const t=e.marker;t&&(this.scene.remove(t.group),t.ringMat.dispose(),t.discMat.dispose(),t.beamMat.dispose(),t.spriteMat.map&&t.spriteMat.map.dispose(),t.spriteMat.dispose(),e.marker=null)}targetForJob(e){if(e.state==="walk")return{x:e.poi.x,z:e.poi.z,radius:e.poi.radius};const t=this.housePickups[e.ownerIndex];return{x:t.x,z:t.z,radius:2.35}}updateMarkers(e){for(const t of this.activeJobs){const i=t.marker;if(!i)continue;const s=this.targetForJob(t);i.group.visible=!0,i.group.position.set(s.x,0,s.z);const r=i.ring.userData.baseScale??1,a=(1+Math.sin(e*3.1+t.seed)*.055)*r;i.ring.scale.set(a,a,1),i.inner.scale.setScalar(1+Math.sin(e*3.1+t.seed+1.2)*.12),i.inner.rotation.z=e*.55,i.beam.rotation.y=e*.4,i.beamMat.opacity=.12+Math.sin(e*2.7+t.seed)*.035,i.sprite.position.y=3.55+Math.sin(e*2.1+t.seed)*.08}}spawnWaitingDog(e){const t=this.housePickups[e.ownerIndex],i=t.x+.52,s=t.z-.38,r=Ou(e.dog.breed,{seed:e.seed,headTilt:e.seed%2?.06:-.05});r.root.position.set(i,Ti,s),r.root.rotation.y=.25,this.scene.add(r.root),this.waitingDogs.set(e.id,{rig:r,x:i,z:s,heading:.25,baseHeading:.25,seed:e.seed,jobId:e.id,job:e})}updateWaitingDogs(e,t){const i=this.player;for(const s of this.waitingDogs.values()){const r=Math.hypot(i.x-s.x,i.z-s.z);let a=s.baseHeading;r<8.5&&(a=Math.atan2(i.x-s.x,i.z-s.z)),s.heading=Qr(s.heading,a,4.5,e),s.rig.root.position.set(s.x,Ti,s.z),s.rig.root.rotation.y=s.heading,Pl(s.rig,e,0,{time:t+s.seed*.1,excite:r<5?.85:.32,pose:"walk"})}}pickupJob(e){if(e.state!=="pickup")return;const t=this.waitingDogs.get(e.id);if(this.waitingDogs.delete(e.id),!t)return;const i=t.rig;e.state="walk",e.pickedUp=!0,e.pickedAt=this.simTime;const s={job:e,rig:i,x:t.x,z:t.z,heading:t.heading,speed:0,slot:this.pack.length%Po.length,seed:e.seed,pullPhase:e.seed%100*.63+this.pack.length*1.9,tug:e.dog.breed.tug*e.dog.temperament.tug,poopDist:0,poopThreshold:(24+e.seed%12)/Math.max(.8,e.dog.temperament.poop),poseTimer:0,poopPending:!1,excite:.9,leash:new Nu(this.scene,"#c9573e",.012)};this.pack.push(s),this.syncMarkers(),this.uiVersion+=1,this.audio&&this.audio.pickup(),this.onFloat?.({x:t.x,y:1.75,z:t.z},`${e.dog.name} dołącza!`,"info"),this.onToast?.(`${e.dog.name} dołącza do spaceru. Zaprowadź pupila do miejsca „${e.poi.name}”, a potem odprowadź pod dom.`,"good")}deliverJob(e){if(e.state!=="return")return;const t=this.payoutInfo(e),i=this.pack.findIndex(r=>r.job===e);if(i>=0){const r=this.pack[i];r.leash.dispose(),this.scene.remove(r.rig.root),this.pack.splice(i,1)}this.disposeMarker(e),this.activeJobs=this.activeJobs.filter(r=>r!==e),e.state="done",this.state.cash+=t.payout,this.state.stats.jobs+=1,this.state.stats.earned+=t.payout,this.uiVersion+=1,this.audio&&this.audio.deliver(),this.onFloat?.({x:this.player.x,y:2.05,z:this.player.z},`+${Qt(t.payout)}`,"money");let s=`${e.dog.name} ${fo(e.dog.name,"wrócił","wróciła")} do ${e.owner.gen??e.owner.short}. Wynagrodzenie: ${Qt(t.payout)}.`;if(t.penaltyRate>.001){const r=[];e.incidents>0&&r.push(`incydenty: ${e.incidents}`),t.leftovers>0&&r.push(`niesprzątnięte kupy: ${t.leftovers}`),s+=` Potrącono ${Math.round(t.penaltyRate*100)}% (${r.join(", ")}).`}this.onToast?.(s,t.penaltyRate>.001?"warn":"money"),this.refreshAds(),this.interaction=null,this.onInteractionChange?.(null),this.save()}spawnPoop(e){const i=Math.sin(e.heading),s=Math.cos(e.heading),r=Math.cos(e.heading),a=-Math.sin(e.heading),o=e.x-i*.3+r*.1+(this.rng()-.5)*.12,l=e.z-s*.3+a*.1+(this.rng()-.5)*.12,c=this.poopAssets,h=new ke;h.position.set(o,Ti,l);const u=new Ye(c.shadowGeo,c.shadowMat);u.rotation.x=-Math.PI/2,u.position.y=.012,h.add(u);const d=new Ye(c.blob,c.mat);d.scale.set(.115,.085,.115),d.position.y=.075,d.castShadow=!0,h.add(d);const f=new Ye(c.blob,c.mat2);f.scale.set(.078,.07,.078),f.position.set(.025,.145,-.015),f.rotation.y=.5,f.castShadow=!0,h.add(f);const g=new Ye(c.blob,c.mat);g.scale.set(.046,.048,.046),g.position.set(0,.205,0),g.castShadow=!0,h.add(g);const _=new Ye(c.ringGeo,c.ringMat);_.rotation.x=-Math.PI/2,_.position.y=.02,_.visible=!1,_.renderOrder=3,h.add(_);const m=new ar(c.stinkMat);m.position.set(.03,.62,0),m.scale.set(.34,.46,1),h.add(m),this.scene.add(h);const p={id:++this.poopSeq,group:h,sprite:m,ring:_,x:o,z:l,ownerJobId:e.job.id,ownerName:e.job.dog.name,job:e.job,age:0,cleaned:!1,phase:this.rng()*6.28};for(this.poops.push(p);this.poops.length>28;){const b=this.poops.shift();this.scene.remove(b.group),this.nearPoop===b&&(this.nearPoop=null)}this._poopHintShown||(this._poopHintShown=!0,this.onToast?.(`${e.job.dog.name} ${fo(e.job.dog.name,"zrobił","zrobiła")} kupę! Podejdź i posprzątaj, żeby dostać napiwek i uniknąć potrącenia.`,"info"))}cleanPoop(e){if(e.cleaned)return;e.cleaned=!0,this.scene.remove(e.group),this.poops=this.poops.filter(s=>s!==e),this.nearPoop===e&&(this.nearPoop=null);const t=this.state.upgrades,i=on.baseTip+on.bagsTip*(t.bags??0);this.state.cash+=i,this.state.stats.poopsCleaned+=1,e.job&&(e.job.cleaned+=1),this.player.cleanTimer=.55;for(const s of this.pack)s.excite=Math.max(s.excite,.75);this.uiVersion+=1,this.audio&&this.audio.clean(),this.onFloat?.({x:e.x,y:.55,z:e.z},`+${Qt(i)}`,"money"),this.onToast?.(`Posprzątano kupę (${e.ownerName}). Napiwek: +${Qt(i)}.`,"money"),this.interaction=null,this.onInteractionChange?.(null),this.save()}updatePoops(e,t){for(const i of this.poops){i.age+=e,i.sprite.position.y=.6+Math.sin(t*2.1+i.phase)*.035,i.sprite.position.x=Math.sin(t*1.3+i.phase)*.025,i.sprite.material.rotation=0;const s=this.nearPoop===i;if(i.ring.visible=s,s){const r=1+Math.sin(t*5.5)*.09;i.ring.scale.set(r,r,1),i.ring.rotation.z=t*1.1}}}updatePlayer(e,t){const i=this.player,s=this.state.upgrades,r=this.input.x,a=this.input.y;let o=Math.hypot(r,a);const l=o>.06&&i.cleanTimer<=.15;o>1&&(this.input.x/=o,this.input.y/=o,o=1);const c=this.cam.yaw,h=-Math.sin(c),u=-Math.cos(c),d=Math.cos(c),f=-Math.sin(c),g=this.pack.length,_=Math.max(.1,1-.18*(s.treats??0)),m=on.speedBase*(1+.11*(s.shoes??0)),p=Dn(1-on.packSlowPerDog*Math.max(0,g-1)*_,.48,1),b=m*p;let v=0,M=0;if(l){const A=r/(o||1)*o,y=a/(o||1)*o;v=h*y+d*A,M=u*y+f*A;let x=0,S=0;for(const D of this.pack){const z=.6+.25*Math.sin(t*.41+D.pullPhase*1.7);x+=Math.sin(t*.63+D.pullPhase)*z*D.tug,S+=Math.cos(t*.47+D.pullPhase*1.25)*.6*z*D.tug}v+=d*x*.072*_+h*S*.035*_,M+=f*x*.072*_+u*S*.035*_;const C=Math.hypot(v,M)||1;v/=C,M/=C}const w=l?b*o:0;if(i.speed=os(i.speed,w,l?10:14,e),i.speed<.01&&!l&&(i.speed=0),i.moving=i.speed>.15,i.moving){const A=i.speed*e,y=this._tmpPos;y.x=i.x+v*A,y.z=i.z+M*A,qr(y,.36,this.colliders),qr(y,.36,this.colliders),y.x=Dn(y.x,-54,bi.bound-1),y.z=Dn(y.z,-54,bi.bound-1);const x=Math.hypot(y.x-i.x,y.z-i.z);this.state.stats.distance+=x,i.x=y.x,i.z=y.z;const S=Math.atan2(v,M);i.heading=Qr(i.heading,S,11,e)}i.cleanTimer>0&&(i.cleanTimer=Math.max(0,i.cleanTimer-e));const T=i.cleanTimer>0?1:0;i.bend=os(i.bend,T,14,e),i.rig.root.position.set(i.x,Ti,i.z),i.rig.root.rotation.y=i.heading,zu(i.rig,e,i.speed,{time:t,bend:i.bend});for(const A of ca)this.discovered.has(A.id)||Math.hypot(i.x-A.x,i.z-A.z)<A.radius&&(this.discovered.add(A.id),this.onToast?.(`Odkryto: ${A.area}. To dobre miejsce na spacer z psem!`,"info"),this.uiVersion+=1,this.save())}updatePack(e,t){const i=this.player,s=this.state.upgrades,r=Math.max(.1,1-.18*(s.treats??0)),a=Math.sin(i.heading),o=Math.cos(i.heading),l=Math.cos(i.heading),c=-Math.sin(i.heading),h=1;for(let u=0;u<this.pack.length;u++){const d=this.pack[u];d.slot=u;const f=Po[Math.min(u,Po.length-1)],g=Math.sin(t*.85+d.pullPhase)*.2*(.55+d.tug*.5)*(.45+.55*r)+Math.sin(t*.45+d.seed)*.09,_=Math.sin(t*.6+d.pullPhase*1.4)*.13*d.tug,m=i.x-a*(f.back-_)+l*(f.x+g),p=i.z-o*(f.back-_)+c*(f.x+g),b=d.x,v=d.z;let M=m-d.x,w=p-d.z;const T=Math.hypot(M,w);if(T>5.4)d.x=m,d.z=p,d.speed=0;else if(T>.03){const C=Math.max(4.1,i.speed*1.75+1),D=Math.min(C,T*3.2);d.speed=os(d.speed,D,8,e);let z=Math.min(T,d.speed*e);d.poseTimer>0&&(z*=.35),d.x+=M/T*z,d.z+=w/T*z;const U=this._tmpPos;U.x=d.x,U.z=d.z,qr(U,.2,this.colliders),d.x=Dn(U.x,-55+1.5,bi.bound-1.5),d.z=Dn(U.z,-55+1.5,bi.bound-1.5)}else d.speed=os(d.speed,0,10,e);const A=e>0?Math.min(6.5,Math.hypot(d.x-b,d.z-v)/e):0;let y=i.heading;A>.3&&(y=Math.atan2(d.x-b,d.z-v)),d.heading=Qr(d.heading,y,9,e),A>.7&&d.poseTimer<=0&&(d.poopDist+=A*e,d.poopDist>=d.poopThreshold&&(d.poopDist=0,d.poopThreshold=(24+this.rng()*13)/Math.max(.8,d.job.dog.temperament.poop),d.poseTimer=.95,d.poopPending=!0)),d.poseTimer>0&&(d.poseTimer-=e,d.poseTimer<=0&&(d.poseTimer=0,d.poopPending&&(d.poopPending=!1,this.spawnPoop(d)))),d.excite=os(d.excite,.26+(A>.5?.08:0),2.5,e),d.rig.root.position.set(d.x,Ti,d.z),d.rig.root.rotation.y=d.heading,Pl(d.rig,e,A,{time:t+d.seed*.01,excite:d.excite,pose:d.poseTimer>0?"poop":"walk"});const x=this._tmpV;x.set(i.x+l*.31*h+a*.08,Ti+1.03,i.z+c*.31*h+o*.08);const S=this._tmpAnchorV||(this._tmpAnchorV=new L);d.rig.leashAnchor.getWorldPosition(S),d.leash.update(x,S,.95)}}updateJobsProgress(){const e=this.player;for(const t of this.activeJobs)t.state==="walk"&&Math.hypot(e.x-t.poi.x,e.z-t.poi.z)<=t.poi.radius&&(t.state="return",this.ensureMarker(t),this.uiVersion+=1,this.audio&&this.audio.pickup(),this.onFloat?.({x:e.x,y:2.05,z:e.z},"Cel osiągnięty!","good"),this.onToast?.(`${t.dog.name} ${fo(t.dog.name,"dotarł","dotarła")} do miejsca „${t.poi.name}”. Odprowadź ${hi(t.dog.name)} teraz do ${t.owner.gen??t.owner.short}.`,"good"))}handleIncident(e,t){if(this.simTime-this.incidentLock<.5)return;this.incidentLock=this.simTime,this.audio&&this.audio.bark(),this.state.stats.incidents+=1;const i=this.player,s=i.x-e.x,r=i.z-e.z,a=Math.hypot(s,r)||1,o=Math.max(.7,2.25-t),l={x:i.x+s/a*o,z:i.z+r/a*o};qr(l,.36,this.colliders),i.x=Dn(l.x,-54,bi.bound-1),i.z=Dn(l.z,-54,bi.bound-1),this.incidentFlash=1,this.uiVersion+=1;const c=Math.round(on.incidentPenalty*100);if(this.activeJobs.length>0){for(const h of this.activeJobs)h.incidents=Math.min(5,h.incidents+1);this.onToast?.(`Konflikt z psem przechodnia! Twoje psy są roztrzęsione — ${c}% potrącenia z wynagrodzenia każdego zlecenia. Odejdź od niego!`,"bad")}else this.state.cash=Math.max(0,this.state.cash-2),this.onToast?.("Konflikt z psem przechodnia! Trzymaj dystans — grzywna 2 zł.","bad");this.onFloat?.({x:i.x,y:2.15,z:i.z},"Uwaga!","bad"),this.save()}updateWarning(e){const t=this.player;let i=null,s=1/0;for(const r of this.npc.dogWalkers){const a=Math.hypot(t.x-r.x,t.z-r.z);r.alertActive&&a<s&&(s=a,i=r)}i?this.warning={active:!0,level:i.alert,distance:s,walker:i}:this.warning={active:!1,level:0,distance:0,walker:null},this.incidentFlash>0&&(this.incidentFlash=Math.max(0,this.incidentFlash-e*1.6))}updateInteraction(){const e=this.player,t=this.interaction?.key??"";let i=null,s=1/0;for(const c of this.activeJobs){if(c.state!=="return")continue;const h=this.housePickups[c.ownerIndex],u=Math.hypot(e.x-h.x,e.z-h.z);if(u<2.4&&u<s){s=u;const d=this.payoutInfo(c);i={type:"deliver",job:c,key:`deliver:${c.id}`,label:`Odprowadź ${hi(c.dog.name)}`,short:`Odprowadź ${hi(c.dog.name)}`,sub:`${c.owner.gen??c.owner.short} • +${Qt(d.payout)}`}}}if(!i){s=1/0;for(const c of this.activeJobs){if(c.state!=="pickup")continue;const h=this.housePickups[c.ownerIndex],u=Math.hypot(e.x-h.x,e.z-h.z);u<2.55&&u<s&&(s=u,i={type:"pickup",job:c,key:`pickup:${c.id}`,label:`Odbierz ${hi(c.dog.name)}`,short:`Odbierz ${hi(c.dog.name)}`,sub:`${c.owner.gen??c.owner.short} • dom nr ${c.owner.houseNo}`})}}const r=1.55+on.bagsRadius*(this.state.upgrades.bags??0);let a=null,o=r;for(const c of this.poops){const h=Math.hypot(e.x-c.x,e.z-c.z);h<o&&(o=h,a=c)}if(this.nearPoop=a,!i&&a){const c=this.state.upgrades,h=on.baseTip+on.bagsTip*(c.bags??0);i={type:"poop",poop:a,key:`poop:${a.id}`,label:"Posprzątaj kupę",short:"Posprzątaj",sub:`${a.ownerName} • napiwek +${Qt(h)}`}}this.interaction=i,(i?.key??"")!==t&&this.onInteractionChange?.(i)}interact(){const e=this.interaction;return e?(e.type==="pickup"?this.pickupJob(e.job):e.type==="deliver"?this.deliverJob(e.job):e.type==="poop"&&this.cleanPoop(e.poop),this.updateInteraction(),!0):!1}rotateCamera(e,t){this.cam.yaw-=e*.0046,this.cam.pitch=Dn(this.cam.pitch+t*.0032,.12,1.02),this.cam.lastInput=performance.now()/1e3}zoomCamera(e){this.cam.dist=Dn(this.cam.dist+e*.0024,3.7,10.5)}updateCamera(e,t=1){const i=this.player,s=this.cam,r=performance.now()/1e3,a=Math.hypot(this.input.x,this.input.y)>.3&&this.input.y>.2;if(t>0&&a&&r-s.lastInput>2.2){const x=i.heading+Math.PI;s.yaw=Qr(s.yaw,x,1.4,e)}const o=new L(i.x,1.34,i.z);s.target.lerp(o,1-Math.exp(-12*e));const l=Math.cos(s.pitch),c=Math.sin(s.pitch),h=Math.sin(s.yaw)*l*s.dist,u=Math.cos(s.yaw)*l*s.dist,d=c*s.dist;let f=1;const g=.32,_=s.target.x,m=s.target.z,p=h,b=u;for(const x of this.colliders){if(x.type!=="box"||x.tag!=="house"&&x.tag!=="shop")continue;const S=x.minX-g,C=x.maxX+g,D=x.minZ-g,z=x.maxZ+g;let U=0,O=1,F=!0;if(Math.abs(p)<1e-6)(_<S||_>C)&&(F=!1);else{let W=(S-_)/p,N=(C-_)/p;if(W>N){const G=W;W=N,N=G}U=Math.max(U,W),O=Math.min(O,N),U>O&&(F=!1)}if(F)if(Math.abs(b)<1e-6)(m<D||m>z)&&(F=!1);else{let W=(D-m)/b,N=(z-m)/b;if(W>N){const G=W;W=N,N=G}U=Math.max(U,W),O=Math.min(O,N),U>O&&(F=!1)}F&&U<f&&(f=Math.max(0,U))}const v=p*p+b*b;if(v>1e-6)for(const x of this.colliders){if(x.type!=="circle"||x.tag!=="tree")continue;const S=x.r+1.05,C=_-x.x,D=m-x.z,z=C*C+D*D-S*S;if(z<=0)continue;const U=2*(C*p+D*b),O=U*U-4*v*z;if(O<=0)continue;const F=(-U-Math.sqrt(O))/(2*v);F>0&&F<f&&(f=F)}const M=1.9/s.dist;f=Math.max(f,M),f<s.obstruct||t===0?s.obstruct=Math.min(s.obstruct,f):s.obstruct=os(s.obstruct,f,3.2,e),Math.abs(s.obstruct-f)<.002&&(s.obstruct=f);const w=s.obstruct,T=s.target.x+h*w,A=Math.max(.7,s.target.y+d*w),y=s.target.z+u*w;this.camera.position.set(T,A,y),this.camera.lookAt(s.target.x,s.target.y+.12,s.target.z)}update(e,t,i=!1){if(this.rawDt=e,this.time=t,!i){const s=Math.min(e,.05);this.simTime+=s,this.updatePlayer(s,this.simTime),this.updateJobsProgress(),this.updatePack(s,this.simTime),this.updateWaitingDogs(s,this.simTime),this.updateMarkers(this.simTime),this.npc.update(s,this.simTime),this.traffic.update(s,this.simTime),this.updateWarning(s),this.updateInteraction(),this.updatePoops(s,this.simTime)}this.water?.update(i?0:Math.min(e,.05),this.simTime),this.ctx.updateSun(this.player.x,this.player.z),this.updateCamera(e,i?0:1)}}const Rt=(n,e="0 0 24 24")=>`<svg class="ico" viewBox="${e}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,i1='<ellipse cx="16" cy="21.2" rx="7.5" ry="6.1" fill="currentColor" stroke="none"/><ellipse cx="7.4" cy="13.4" rx="3.1" ry="4.1" fill="currentColor" stroke="none" transform="rotate(-18 7.4 13.4)"/><ellipse cx="12.9" cy="7.3" rx="3.1" ry="4.2" fill="currentColor" stroke="none" transform="rotate(-6 12.9 7.3)"/><ellipse cx="19.1" cy="7.3" rx="3.1" ry="4.2" fill="currentColor" stroke="none" transform="rotate(6 19.1 7.3)"/><ellipse cx="24.6" cy="13.4" rx="3.1" ry="4.1" fill="currentColor" stroke="none" transform="rotate(18 24.6 13.4)"/>',un={paw:`<svg class="ico ico-paw" viewBox="0 0 32 32" fill="none" aria-hidden="true">${i1}</svg>`,dog:Rt('<path d="M4 10.5 6 6l3 1.5h6L18 6l2 4.5-.8 4.2a4.7 4.7 0 0 1-4.4 3.8H9.2a4.7 4.7 0 0 1-4.4-3.8L4 10.5Z"/><circle cx="9.6" cy="14" r=".85" fill="currentColor" stroke="none"/><circle cx="14.4" cy="14" r=".85" fill="currentColor" stroke="none"/><path d="M10.3 17.2h3.4l-.8 1.5h-1.8l-.8-1.5Z" fill="currentColor" stroke="none"/><path d="M12 17.5v1.8"/>'),ads:Rt('<rect x="8" y="3" width="8" height="4" rx="1.2"/><path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M8 11h8M8 15h5.5"/>'),upgrade:Rt('<circle cx="12" cy="12" r="9"/><path d="M12 16.5V7.8M8.3 11.2 12 7.5l3.7 3.7"/>'),help:Rt('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.55 2.55 0 1 1 4.1 2c-.9.6-1.6 1.1-1.6 2.3"/><circle cx="12" cy="17.1" r=".85" fill="currentColor" stroke="none"/>'),soundOn:Rt('<path d="M4 9.5v5h3.2l4.3 3.6V5.9L7.2 9.5H4Z"/><path d="M15.4 9.2a4.1 4.1 0 0 1 0 5.6M17.9 6.7a7.6 7.6 0 0 1 0 10.6"/>'),soundOff:Rt('<path d="M4 9.5v5h3.2l4.3 3.6V5.9L7.2 9.5H4Z"/><path d="m15.8 9.6 4.7 4.8m0-4.8-4.7 4.8"/>'),close:Rt('<path d="M6 6l12 12M18 6 6 18"/>'),arrow:Rt('<path d="M4 12h15M13 6l6 6-6 6"/>'),warn:Rt('<path d="M12 3.8 21.6 20H2.4L12 3.8Z"/><path d="M12 9.6v4.6"/><circle cx="12" cy="16.9" r=".8" fill="currentColor" stroke="none"/>'),pin:Rt('<path d="M12 21s7-5.8 7-11.4A7 7 0 0 0 5 9.6C5 15.2 12 21 12 21Z"/><circle cx="12" cy="9.6" r="2.5"/>'),check:Rt('<path d="m4.5 12.5 5 5L19.5 6.5"/>'),reset:Rt('<path d="M4 4v6h6"/><path d="M5.4 15a7.5 7.5 0 1 0 1.7-7.9L4 10"/>'),flag:Rt('<path d="M5 21V4M5 4h11l-2 3.6L16 11H5"/>'),clock:Rt('<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>'),heart:Rt('<path d="M12 20.2S4 15.6 4 9.6a4.2 4.2 0 0 1 8-1.6 4.2 4.2 0 0 1 8 1.6c0 6-8 10.6-8 10.6Z"/>'),wallet:Rt('<path d="M3.5 8.5A2.5 2.5 0 0 1 6 6h11.5A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5v-8Z"/><path d="M15 11.5h5v3h-5a1.5 1.5 0 0 1 0-3Z"/>'),clean:Rt('<path d="M9 3.5h6l1 3.2H8L9 3.5Z"/><path d="M8.2 6.7h7.6l1 11.1a2 2 0 0 1-2 2.2H9.2a2 2 0 0 1-2-2.2l1-11.1Z"/><path d="M10 10.5v5.5M14 10.5v5.5"/>'),menu:Rt('<path d="M4 7h16M4 12h16M4 17h16"/>'),sparkle:Rt('<path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18l-1.8-5.4L4.5 10.8 10.2 9 12 3.5Z"/><path d="m18.6 16.4.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"/>'),coin:Rt('<circle cx="12" cy="12" r="8.6"/><path d="M14.7 9.4c-.6-.8-1.6-1.2-2.8-1.2-1.6 0-2.7.8-2.7 2 0 2.9 5.8 1.3 5.8 4.2 0 1.3-1.2 2.2-3.1 2.2-1.3 0-2.4-.5-3.1-1.4M12 6.6v10.8"/>')},Re=n=>document.getElementById(n),tt=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ai=()=>new Promise(n=>requestAnimationFrame(()=>n())),Dl=n=>Math.max(0,Math.min(1,n)),Ra=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0;Ra&&document.body.classList.add("touch");const pe={started:!1,menuOpen:!1,helpOpen:!1,sheetOpen:!1,activeTab:"jobs",lastVersion:-1,lastCash:null,lastPromptKey:"",warningShown:!1,resetArmed:!1,resetTimer:0,frozen:!1,sigs:{ads:"",jobs:"",upgrades:""}};let vt=null,ci=null,Ln=null,En=null,Me=null,Ot=null;const va={pickup:{label:"Odbiór",color:"#efb04a",bg:"rgba(239,176,74,0.22)",fg:"#7a4b07",step:0},walk:{label:"Spacer",color:"#39a99a",bg:"rgba(57,169,154,0.18)",fg:"#145f57",step:1},return:{label:"Odprowadzenie",color:"#63aa62",bg:"rgba(99,170,98,0.2)",fg:"#2b6a33",step:2}},s1=["Odbiór","Spacer","Powrót"],zh=["#2a7868","#a65d3a","#3b6790","#7b5a3c","#8a4b6a","#4f7a44","#9a6a24"],r1={good:un.check,money:un.coin,warn:un.warn,bad:un.warn,info:un.pin};function a1(n=document){n.querySelectorAll("[data-icon]").forEach(e=>{const t=e.dataset.icon;un[t]&&(e.innerHTML=un[t])})}function o1(n){const e=String(n).trim().split(/\s+/).filter(Boolean);return e.length?e.length===1?e[0].slice(0,2).toUpperCase():(e[0][0]+e[1][0]).toUpperCase():"?"}function Tn(n,e="Wczytywanie osiedla…"){const t=Math.round(Dl(n)*100),i=Re("loadBar"),s=Re("loadText");i&&(i.style.width=`${t}%`),s&&(s.textContent=`${e} ${t}%`)}function ku(n){console.error(n);const e=document.querySelector(".loading-card");if(!e)return;const t=n&&n.message?String(n.message):String(n||"Nieznany błąd");e.innerHTML=`
    <span class="big-mark" style="font-size:34px;font-weight:800">!</span>
    <h1>Nie udało się uruchomić gry</h1>
    <p>Twoja przeglądarka nie mogła utworzyć sceny WebGL. Włącz akcelerację sprzętową lub otwórz grę w aktualnej wersji Chrome, Edge albo Safari.</p>
    <small style="opacity:.6;word-break:break-word">${tt(t)}</small>`}async function l1(){if(!document.fonts)return;const n="Łapa w Łapę ąćęłńóśźż ĄĆĘŁŃÓŚŹŻ";try{await Promise.all([document.fonts.load('700 32px "Fraunces Variable"',n),document.fonts.load('600 24px "Fraunces Variable"',n),document.fonts.load('800 24px "Manrope Variable"',n),document.fonts.load('600 16px "Manrope Variable"',n)]),await document.fonts.ready}catch{}}function gs(n,e="info"){const t=["good","money","warn","bad","info"].includes(e)?e:"info",i=Re("toasts");if(!i)return;const s=document.createElement("div");s.className=`toast toast-${t}`;const r=document.createElement("span");r.className="toast-ico",r.innerHTML=r1[t]||un.pin;const a=document.createElement("span");for(a.textContent=String(n),s.append(r,a),i.appendChild(s);i.children.length>4;)i.firstElementChild.remove();requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add("show"))),window.setTimeout(()=>{s.classList.remove("show"),window.setTimeout(()=>s.remove(),340)},t==="info"?5400:4800)}const _s=[],Gs=new L;function c1(n,e,t="info"){if(!n)return;const i=Re("floatLayer");if(!i)return;const s=document.createElement("div");s.className=`float-text float-${t}`,s.textContent=e,s.style.opacity="0",i.appendChild(s),_s.length>14&&_s.shift().el.remove(),_s.push({el:s,x:n.x,y:n.y,z:n.z,born:performance.now(),life:1650})}function Bu(n){if(!Ln)return;const e=window.innerWidth,t=window.innerHeight;for(let i=_s.length-1;i>=0;i--){const s=_s[i],r=(n-s.born)/s.life;if(r>=1){s.el.remove(),_s.splice(i,1);continue}if(Gs.set(s.x,s.y+r*.8,s.z).project(Ln),Gs.z>1||Gs.z<-1){s.el.style.opacity="0";continue}const a=(Gs.x*.5+.5)*e,o=(-Gs.y*.5+.5)*t,l=r<.12?r/.12:r>.72?Math.max(0,(1-r)/.28):1,c=.82+Math.min(1,r/.16)*.18;s.el.style.opacity=l.toFixed(3),s.el.style.transform=`translate(${a.toFixed(1)}px, ${o.toFixed(1)}px) translate(-50%, -50%) scale(${c.toFixed(3)})`}}function h1(n=!1){const e=Me.ads,t=Me.activeJobs.length>=Me.capacity,i=`${e.map(r=>r.id).join(",")}|${t?1:0}|${Me.activeJobs.length}`;if(!n&&i===pe.sigs.ads)return;pe.sigs.ads=i;const s=Re("adsList");if(!e.length){s.innerHTML='<div class="ad-card"><div class="job-goal">Wszystkie ogłoszenia są chwilowo zajęte. Dokończ aktywne zlecenie, a sąsiedzi znów się odezwą.</div></div>';return}s.innerHTML=e.map(r=>{const a=r.dog.temperament,o=r.dog.breed.tug*a.tug,l=o>1.15?"Ciągnie mocno":o<.72?"Spokojny chód":"Lubi równy krok";return`<article class="ad-card">
      <div class="ad-top">
        <div class="owner">
          <span class="avatar" style="--tint:${zh[r.ownerIndex%zh.length]}">${tt(o1(r.owner.short))}</span>
          <div>
            <b>${tt(r.owner.short)}</b>
            <small>Dom nr ${tt(r.owner.houseNo)} • ${Math.round(r.dist)} m trasy</small>
          </div>
        </div>
        <div class="pay">+${tt(Qt(r.basePay))}<small>podstawa</small></div>
      </div>
      <div class="dog-row">
        <span class="breed-dot" style="background:${tt(r.dog.breed.coat)}"></span>
        <div>
          <b>${tt(r.dog.name)}</b>
          <span>${tt(r.dog.breed.name)}</span>
        </div>
        <span class="pill temp" title="${tt(a.desc)}">${tt(a.label)}</span>
      </div>
      <div class="ad-meta">
        <span class="poi-chip">${un.pin}${tt(r.poi.name)}</span>
      </div>
      <div class="card-foot">
        <span class="hint">${l}</span>
        <button class="btn btn-accept" data-accept="${tt(r.id)}" ${t?"disabled":""}>${t?"Pełny pakiet":"Przyjmij zlecenie"}</button>
      </div>
    </article>`}).join("")}function u1(n=!1){const e=Me.activeJobs,i=`${e.map(r=>{const a=Me.payoutInfo(r);return`${r.id}:${r.state}:${r.incidents}:${a.payout}:${a.leftovers}`}).join("|")}#${Me.pack.length}/${Me.capacity}`;if(!n&&i===pe.sigs.jobs)return;pe.sigs.jobs=i;const s=Re("activeJobsSection");s.hidden=e.length===0,Re("activeCount").textContent=String(e.length),Re("activeJobsList").innerHTML=e.map(r=>{const a=va[r.state]||va.pickup,o=Me.payoutInfo(r);let l;r.state==="pickup"?l=`Idź do domu <b>${tt(r.owner.gen??r.owner.short)}</b> (nr ${tt(r.owner.houseNo)}) i odbierz <b>${tt(hi(r.dog.name))}</b>.`:r.state==="walk"?l=`Zaprowadź <b>${tt(hi(r.dog.name))}</b> do miejsca <b>${tt(r.poi.name)}</b>.`:l=`Odprowadź <b>${tt(hi(r.dog.name))}</b> pod dom <b>${tt(r.owner.gen??r.owner.short)}</b>.`;const c=s1.map((f,g)=>`<span class="jstep ${g<a.step?"done":g===a.step?"current":""}"><span class="jdot">${g<a.step?"✓":g+1}</span>${f}</span>`).join(""),h=on.incidentPenalty*100,u=[];r.incidents>0&&u.push(`Incydenty: ${r.incidents} (−${Math.round(h*r.incidents)}%)`),o.leftovers>0&&u.push(`Kupy: ${o.leftovers} (−${Math.round(h*o.leftovers)}%)`);const d=u.length?`<span class="job-warn">${u.join(" • ")}</span>`:`<span>Stawka bazowa: ${tt(Qt(r.basePay))}</span>`;return`<article class="job-card" style="--jc:${a.color}">
      <div class="job-top">
        <div class="job-dog">
          <b>${tt(r.dog.name)}</b>
          <small>${tt(r.dog.breed.name)} • ${tt(r.owner.short)}</small>
        </div>
        <span class="state-pill" style="background:${a.bg};color:${a.fg}">${a.label}</span>
      </div>
      <div class="job-steps">${c}</div>
      <div class="job-goal">${l}</div>
      <div class="job-meta">${d}<span class="job-pay">Wypłata: ${tt(Qt(o.payout))}</span></div>
    </article>`}).join("")}function d1(n=!1){const e=Me.state.upgrades,t=Me.state.cash,i=`${t}|${ma.map(s=>e[s.id]??0).join(",")}`;!n&&i===pe.sigs.upgrades||(pe.sigs.upgrades=i,Re("walletLine").innerHTML=`W portfelu masz <b>${tt(Qt(t))}</b>. Ulepszenia działają od razu i zapisują się automatycznie.`,Re("upgradesList").innerHTML=ma.map(s=>{const r=e[s.id]??0,a=r>=s.costs.length,o=a?null:s.costs[r],l=o!==null&&t>=o,c=s.costs.map((d,f)=>`<i class="${f<r?"on":""}"></i>`).join(""),h=a?"MAX":`Poziom ${r+1} / ${s.costs.length}`,u=a?"Ulepszone":`Ulepsz • ${Qt(o)}`;return`<article class="upgrade-card ${a?"maxed":""}" style="--accent:${s.color}">
      <div class="up-head">
        <span class="up-ico">${s.icon}</span>
        <div class="up-title"><b>${tt(s.name)}</b><small>${tt(s.tag)}</small></div>
        <span class="lvl">${h}</span>
      </div>
      <p class="up-desc">${tt(s.desc)}</p>
      <div class="up-pips">${c}</div>
      <div class="up-foot">
        <span class="up-effect">${tt(s.effect)}</span>
        <button class="btn btn-upgrade" data-upgrade="${tt(s.id)}" ${a||!l?"disabled":""}>${tt(u)}</button>
      </div>
    </article>`}).join(""))}function zi(n=!1){if(Me){if(n)pe.sigs.ads=pe.sigs.jobs=pe.sigs.upgrades="",pe.lastVersion=Me.uiVersion;else if(Me.uiVersion!==pe.lastVersion)pe.lastVersion=Me.uiVersion;else{Oh();return}u1(n),h1(n),d1(n),pe.menuOpen&&Wu(),cc(),Oh()}}function Oh(){if(!Me)return;const n=Me.state.cash;if(n!==pe.lastCash){const i=Re("cashVal");i.textContent=Qt(n),pe.lastCash!==null&&(i.classList.remove("bump"),i.offsetWidth,i.classList.add("bump")),pe.lastCash=n}Re("packVal").textContent=`${Me.pack.length} / ${Me.capacity}`;const e=Me.ads.length;Re("adsBadge").textContent=String(e);const t=Re("navAdsBadge");t.textContent=String(e),t.hidden=e===0}function Hu(){if(!Me)return;const n=Me.interaction,e=n?`${n.key}|${n.label}|${n.sub}`:"";if(e===pe.lastPromptKey)return;pe.lastPromptKey=e;const t=Re("prompt"),i=Re("btnInteractTouch");if(!n){t.hidden=!0,i.hidden=!0;return}Re("promptKey").textContent="E",Re("promptLabel").textContent=n.label,Re("promptSub").textContent=n.sub,t.hidden=!1,Re("touchLabel").textContent=n.short||n.label,i.hidden=!1}function Gu(){if(!Me)return;const n=Me.warning,e=!!n.active,t=Re("warningBanner");if(e!==pe.warningShown&&(pe.warningShown=e,t.hidden=!e,document.body.classList.toggle("has-warning",e),e||t.classList.remove("critical")),e){const a=Dl(n.level||0);Re("warnFill").style.transform=`scaleX(${a.toFixed(3)})`;const o=n.distance<Xs+.45;t.classList.toggle("critical",o),Re("warnText").textContent=o?"Za blisko! Odsuń się natychmiast":`Odejdź od psa przechodnia • ${n.distance.toFixed(1)} m`}const i=Re("dangerVignette"),s=Me.incidentFlash||0,r=Math.max(s*.9,e?(n.level||0)*.36:0);i.style.opacity=Dl(r).toFixed(3)}const xa=Re("minimap"),kh=xa?xa.getContext("2d"):null,Lo=59;let Io=-1;function Do(n,e,t,i,s,r){const a=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+a,t),n.lineTo(e+i-a,t),n.quadraticCurveTo(e+i,t,e+i,t+a),n.lineTo(e+i,t+s-a),n.quadraticCurveTo(e+i,t+s,e+i-a,t+s),n.lineTo(e+a,t+s),n.quadraticCurveTo(e,t+s,e,t+s-a),n.lineTo(e,t+a),n.quadraticCurveTo(e,t,e+a,t),n.closePath()}let li=null;function f1(n,e,t,i,s,r){const a=n.createLinearGradient(0,0,e,t);a.addColorStop(0,"#88a56b"),a.addColorStop(1,"#628151"),n.fillStyle=a,n.fillRect(0,0,e,t),n.strokeStyle="rgba(255,255,255,0.05)",n.lineWidth=1;for(let l=1;l<8;l++){const c=e/8*l;n.beginPath(),n.moveTo(c,0),n.lineTo(c,t),n.stroke(),n.beginPath(),n.moveTo(0,c),n.lineTo(e,c),n.stroke()}Do(n,s(-57.5),r(-57.5),47.5*i,49.6*i,10*i),n.fillStyle="rgba(56, 100, 61, 0.58)",n.fill(),n.fillStyle="#474d55",n.fillRect(0,r(-4.2),e,8.4*i),n.strokeStyle="rgba(244, 205, 105, 0.8)",n.lineWidth=Math.max(1.4,.32*i),n.setLineDash([3*i,3*i]),n.beginPath(),n.moveTo(0,r(0)),n.lineTo(e,r(0)),n.stroke(),n.setLineDash([]),n.fillStyle="rgba(236, 227, 210, 0.9)",n.fillRect(0,r(4.2),e,3.2*i),n.fillRect(0,r(-7.4),e,3.2*i),n.fillStyle="#fbf6ea";for(const l of[-17.5,40.6])for(let c=-2;c<=2;c++)n.fillRect(s(l-1.35),r(c*1.55-.36),2.7*i,.72*i);n.strokeStyle="rgba(240, 230, 211, 0.85)",n.lineWidth=2.1*i,n.lineCap="round",n.lineJoin="round";const o=l=>{n.beginPath(),l.forEach(([c,h],u)=>u===0?n.moveTo(s(c),r(h)):n.lineTo(s(c),r(h))),n.stroke()};o([[-17.5,-7.4],[-17.6,-12],[-21,-18],[-26,-25],[-32,-33]]),o([[-33,-34],[-27,-39],[-19.1,-45.1]]),o([[-33,-34],[-40,-39],[-46.2,-45]]),n.beginPath(),n.ellipse(s(-47),r(-19),6.1*i,5*i,0,0,Math.PI*2),n.fillStyle="#4f93ad",n.fill(),n.strokeStyle="rgba(240, 247, 240, 0.5)",n.lineWidth=1.5,n.stroke(),n.beginPath(),n.arc(s(-33),r(-34),8.9*i,0,Math.PI*2),n.fillStyle="#dcd0bb",n.fill(),n.beginPath(),n.arc(s(-33),r(-34),3.3*i,0,Math.PI*2),n.fillStyle="#63a6bf",n.fill(),n.strokeStyle="rgba(255, 255, 255, 0.7)",n.lineWidth=1.5,n.stroke(),n.beginPath(),n.arc(s(-19.1),r(-45.1),5.6*i,0,Math.PI*2),n.fillStyle="rgba(216, 190, 141, 0.92)",n.fill(),n.beginPath(),n.arc(s(-46.2),r(-45),5.8*i,0,Math.PI*2),n.fillStyle="rgba(154, 186, 113, 0.88)",n.fill(),n.strokeStyle="rgba(255, 255, 255, 0.42)",n.lineWidth=1.5,n.stroke(),n.fillStyle="#555b62",n.fillRect(s(Lt.xMin),r(Lt.zMin),(Lt.xMax-Lt.xMin)*i,(Lt.zMax-Lt.zMin)*i),n.fillStyle="rgba(255, 255, 255, 0.5)";for(let l=Lt.xMin+1.5;l<Lt.xMax-1;l+=3.4)n.fillRect(s(l),r(Lt.zMin+1.2),.22*i,3.2*i);Do(n,s(xn.x-xn.w/2),r(xn.z-xn.d/2),xn.w*i,xn.d*i,2.6*i),n.fillStyle="#f2e7d2",n.fill(),n.strokeStyle="rgba(21, 57, 47, 0.5)",n.lineWidth=1.4,n.stroke();for(const l of ms){const c=8.4*i,h=7.1*i;Do(n,s(l.x)-c/2,r(16.4)-h/2,c,h,2.4*i),n.fillStyle=l.roof==="clay"?"#e8c4a8":"#d8dad3",n.fill(),n.strokeStyle="rgba(21, 57, 47, 0.52)",n.lineWidth=1.3,n.stroke(),n.fillStyle=l.doorColor,n.fillRect(s(l.x+l.doorOffset)-1.4,r(12.85)-1.6,2.8,3.2)}for(const l of ca)n.beginPath(),n.arc(s(l.x),r(l.z),1.15*i,0,Math.PI*2),n.fillStyle="#fff6e4",n.fill(),n.strokeStyle="#15392f",n.lineWidth=1.8,n.stroke(),n.beginPath(),n.arc(s(l.x),r(l.z),.46*i,0,Math.PI*2),n.fillStyle="#2a9088",n.fill();n.strokeStyle="rgba(10, 28, 22, 0.26)",n.lineWidth=3,n.strokeRect(1.5,1.5,e-3,t-3)}function ac(n){if(!kh||!Me||Io>=0&&n-Io<1/30)return;Io=n;const e=kh,t=xa.width,i=xa.height,s=t/(Lo*2),r=w=>(w+Lo)*s,a=w=>(w+Lo)*s;(!li||li.width!==t||li.height!==i)&&(li=document.createElement("canvas"),li.width=t,li.height=i,f1(li.getContext("2d"),t,i,s,r,a)),e.drawImage(li,0,0);const o=.5+.5*Math.sin(n*4.2);for(const w of Me.activeJobs){const T=Me.targetForJob(w),A=(va[w.state]||va.pickup).color,y=r(T.x),x=a(T.z),S=(1.9+o*.9)*s;e.beginPath(),e.arc(y,x,S+1.5*s,0,Math.PI*2),e.strokeStyle="rgba(10, 28, 22, 0.5)",e.lineWidth=4,e.stroke(),e.beginPath(),e.arc(y,x,S,0,Math.PI*2),e.fillStyle="rgba(255, 255, 255, 0.22)",e.fill(),e.strokeStyle=A,e.lineWidth=3.2,e.stroke(),e.beginPath(),e.arc(y,x,1*s,0,Math.PI*2),e.fillStyle=A,e.fill()}for(const w of Me.npc.pedestrians){const T=r(w.x),A=a(w.z);if(w.kind==="dog"){const y=w.alertActive,x=(y?1.35+o*.45:1.05)*s;e.beginPath(),e.arc(T,A,x+1.5*s,0,Math.PI*2),e.fillStyle=y?"rgba(255, 80, 50, 0.3)":"rgba(255, 138, 69, 0.22)",e.fill(),e.beginPath(),e.arc(T,A,x,0,Math.PI*2),e.fillStyle=y?"#ff5a3c":"#ff9a4c",e.fill(),e.strokeStyle="#fff3e3",e.lineWidth=1.4,e.stroke()}else e.beginPath(),e.arc(T,A,.9*s,0,Math.PI*2),e.fillStyle="#7fe3cb",e.fill(),e.strokeStyle="rgba(15, 44, 36, 0.65)",e.lineWidth=1.2,e.stroke()}const l=Me.player,c=r(l.x),h=a(l.z),u=Math.sin(l.heading),d=Math.cos(l.heading),f=d,g=-u,_=c+u*2.6*s,m=h+d*2.6*s,p=c-u*1.45*s-f*1.65*s,b=h-d*1.45*s-g*1.65*s,v=c-u*1.45*s+f*1.65*s,M=h-d*1.45*s+g*1.65*s;e.beginPath(),e.arc(c,h,3.6*s,0,Math.PI*2),e.fillStyle="rgba(239, 176, 74, 0.2)",e.fill(),e.beginPath(),e.moveTo(_,m),e.lineTo(p,b),e.lineTo(v,M),e.closePath(),e.fillStyle="#ffc45c",e.fill(),e.strokeStyle="#12362c",e.lineWidth=2.4,e.lineJoin="round",e.stroke(),e.beginPath(),e.arc(c,h,.62*s,0,Math.PI*2),e.fillStyle="#12362c",e.fill()}function fr(){return!pe.started||pe.menuOpen||pe.helpOpen||pe.sheetOpen}function oc(){ln.clear(),cs(),hs()}function Uo(){pe.helpOpen=!0,oc();const n=Re("helpModal");n.classList.remove("hidden"),n.setAttribute("aria-hidden","false")}function Vu(){if(!pe.helpOpen)return;pe.helpOpen=!1;const n=Re("helpModal");n.classList.add("hidden"),n.setAttribute("aria-hidden","true")}function Wu(){if(!Me)return;const n=Me.state.stats,e=n.distance>=1e3?`${(n.distance/1e3).toFixed(2).replace(".",",")} km`:`${Math.round(n.distance)} m`,t=[["Wykonane zlecenia",String(n.jobs)],["Zarobione razem",Qt(n.earned)],["Posprzątane kupy",String(n.poopsCleaned)],["Incydenty z psami",String(n.incidents)],["Przebyty dystans",e],["Psy w pakiecie",`${Me.pack.length} / ${Me.capacity}`]];Re("menuStats").innerHTML=t.map(([i,s])=>`<div class="stat"><small>${tt(i)}</small><b>${tt(s)}</b></div>`).join("")}function Xu(){if(!Me||!pe.started)return;oc(),pe.sheetOpen&&Oi(),pe.menuOpen=!0,hc(),Wu(),cc();const n=Re("menuModal");n.classList.remove("hidden"),n.setAttribute("aria-hidden","false")}function $u(){if(!pe.menuOpen)return;pe.menuOpen=!1,hc();const n=Re("menuModal");n.classList.add("hidden"),n.setAttribute("aria-hidden","true")}function Ul(n){pe.activeTab=n==="upgrades"?"upgrades":"jobs",document.querySelectorAll(".tab").forEach(e=>{const t=e.dataset.tab===pe.activeTab;e.classList.toggle("active",t),e.setAttribute("aria-selected",t?"true":"false")}),Re("pane-jobs").hidden=pe.activeTab!=="jobs",Re("pane-upgrades").hidden=pe.activeTab!=="upgrades",Re("sheetTitle").textContent=pe.activeTab==="jobs"?"Zlecenia":"Ulepszenia",lc()}function lc(){document.querySelectorAll(".nav-btn").forEach(n=>{n.classList.toggle("active",pe.sheetOpen&&n.dataset.tab===pe.activeTab)})}function p1(n){n&&Ul(n),oc(),pe.sheetOpen=!0,document.body.classList.add("sheet-open"),lc()}function Oi(){pe.sheetOpen&&(pe.sheetOpen=!1,document.body.classList.remove("sheet-open"),lc())}function m1(n){pe.sheetOpen&&pe.activeTab===n?Oi():p1(n)}function cc(){if(!Me)return;const n=Me.soundOn,e=Re("btnSound");e.innerHTML=n?un.soundOn:un.soundOff,e.setAttribute("aria-pressed",n?"true":"false"),e.title=n?"Wycisz dźwięk":"Włącz dźwięk";const t=Re("menuSoundBtn");t&&(t.textContent=`Dźwięk: ${n?"włączony":"wyłączony"}`)}function Bh(){Me&&(Me.setSound(!Me.soundOn),cc(),Me.soundOn&&Ot&&(Ot.unlock(),Ot.click()),gs(Me.soundOn?"Dźwięk włączony.":"Dźwięk wyłączony.","info"))}function hc(){pe.resetArmed=!1,pe.resetTimer&&(window.clearTimeout(pe.resetTimer),pe.resetTimer=0);const n=Re("btnReset");n&&(n.classList.remove("confirm"),n.textContent="Rozpocznij od nowa")}function g1(){const n=Re("btnReset");!n||!Me||(pe.resetArmed?(Me.resetProgress(),window.location.reload()):(pe.resetArmed=!0,n.classList.add("confirm"),n.textContent="Kliknij ponownie, aby skasować postęp",pe.resetTimer&&window.clearTimeout(pe.resetTimer),pe.resetTimer=window.setTimeout(hc,4500)))}function _1(){if(pe.started||!Me)return;pe.started=!0,document.body.classList.add("started");const n=Re("startOverlay");n.classList.add("hidden"),n.setAttribute("aria-hidden","true"),Ot&&(Ot.unlock(),Me.soundOn&&Ot.accept()),pe.sheetOpen&&Oi(),zi(!0),window.setTimeout(()=>{gs("Wybierz ogłoszenie w panelu „Zlecenia” i idź do domu sąsiada oznaczonego żółtym znacznikiem.","info")},700),window.setTimeout(()=>{pe.started&&gs(Ra?"Lewy drążek służy do ruchu, a przeciąganie ekranu obraca kamerę.":"Wskazówka: trzymaj W, aby iść przed siebie — kamera po chwili podąży za Tobą.","info")},5600)}function Nl(){!Me||fr()||Me.interact()&&zi(!0)}const ln=new Set,v1=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),mt={active:!1,id:null,x:0,y:0,cx:0,cy:0,radius:38},qt={active:!1,id:null,lastX:0,lastY:0};let hn=null,hr=null,cn=null;function x1(n){if(!hn||mt.active)return;n.preventDefault(),mt.active=!0,mt.id=n.pointerId;const e=hn.getBoundingClientRect();mt.cx=e.left+e.width/2,mt.cy=e.top+e.height/2,mt.radius=e.width*.31;try{hn.setPointerCapture(n.pointerId)}catch{}hn.classList.add("active"),qu(n)}function qu(n){if(!mt.active||n.pointerId!==mt.id)return;n.preventDefault();let e=n.clientX-mt.cx,t=n.clientY-mt.cy;const i=Math.hypot(e,t),s=mt.radius;i>s&&(e=e/i*s,t=t/i*s),hr&&(hr.style.transform=`translate(-50%, -50%) translate(${e.toFixed(1)}px, ${t.toFixed(1)}px)`);const r=e/s,a=-t/s,o=Math.hypot(r,a),l=.14;if(o<l)mt.x=0,mt.y=0;else{const c=Math.min(1,(o-l)/(1-l));mt.x=r/o*c,mt.y=a/o*c}}function cs(n){mt.active&&(n&&n.pointerId!==void 0&&n.pointerId!==mt.id||(mt.active=!1,mt.id=null,mt.x=0,mt.y=0,hn&&hn.classList.remove("active"),hr&&(hr.style.transform="translate(-50%, -50%)")))}function hs(n){qt.active&&(n&&n.pointerId!==void 0&&n.pointerId!==qt.id||(qt.active=!1,qt.id=null,cn&&cn.classList.remove("dragging")))}function Yu(){if(!Me)return;if(fr()){Me.input.x=0,Me.input.y=0;return}let n=0,e=0;(ln.has("KeyD")||ln.has("ArrowRight"))&&(n+=1),(ln.has("KeyA")||ln.has("ArrowLeft"))&&(n-=1),(ln.has("KeyW")||ln.has("ArrowUp"))&&(e+=1),(ln.has("KeyS")||ln.has("ArrowDown"))&&(e-=1),(mt.x!==0||mt.y!==0)&&(n=mt.x,e=mt.y);const t=Math.hypot(n,e);t>1&&(n/=t,e/=t),Me.input.x=n,Me.input.y=e}function M1(n){const e=n.target;if(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable))return;if(v1.has(n.code)){pe.started&&!pe.menuOpen&&!pe.helpOpen&&!pe.sheetOpen&&(ln.add(n.code),n.preventDefault());return}if(n.repeat)return;if(n.code==="Escape"){pe.helpOpen?(n.preventDefault(),Vu()):pe.menuOpen?(n.preventDefault(),$u()):pe.sheetOpen?(n.preventDefault(),Oi()):pe.started&&(n.preventDefault(),Xu());return}const t=e&&(e.tagName==="BUTTON"||e.tagName==="A"||e.getAttribute?.("role")==="tab");(n.code==="KeyE"||n.code==="Space"&&!t)&&pe.started&&!pe.menuOpen&&!pe.helpOpen&&!pe.sheetOpen&&(n.preventDefault(),Nl())}function y1(n){ln.delete(n.code)}function S1(n){if(!(!pe.started||pe.menuOpen||pe.helpOpen||pe.sheetOpen)&&!(n.pointerType==="mouse"&&n.button!==0)&&!qt.active&&(qt.active=!0,qt.id=n.pointerId,qt.lastX=n.clientX,qt.lastY=n.clientY,cn)){cn.classList.add("dragging");try{cn.setPointerCapture(n.pointerId)}catch{}}}function b1(n){if(!qt.active||n.pointerId!==qt.id)return;const e=n.clientX-qt.lastX,t=n.clientY-qt.lastY;if(qt.lastX=n.clientX,qt.lastY=n.clientY,Me&&!fr()){const i=n.pointerType==="touch"?1.2:1;Me.rotateCamera(e*i,t*i)}}function w1(){cn=Re("scene"),hn=Re("joystick"),hr=Re("joyKnob"),Re("btnHelp").innerHTML=un.help,Re("btnMenu").innerHTML=un.menu,Re("btnStart").addEventListener("click",_1),Re("btnStartHelp").addEventListener("click",Uo),Re("btnHelp").addEventListener("click",()=>{Ot&&Ot.click(),Uo()}),Re("btnMenu").addEventListener("click",()=>{Ot&&Ot.click(),Xu()}),Re("btnSound").addEventListener("click",Bh),Re("menuSoundBtn").addEventListener("click",Bh),Re("menuHelpBtn").addEventListener("click",Uo),Re("btnReset").addEventListener("click",g1),document.querySelectorAll("[data-close]").forEach(n=>{n.addEventListener("click",()=>{const e=n.dataset.close;e==="help"?Vu():e==="menu"&&$u()})}),document.querySelectorAll(".tab").forEach(n=>{n.addEventListener("click",()=>{Ot&&Ot.click(),Ul(n.dataset.tab)})}),document.querySelectorAll(".nav-btn").forEach(n=>{n.addEventListener("click",()=>{Ot&&Ot.click(),m1(n.dataset.tab)})}),Re("sheetClose").addEventListener("click",Oi),Re("sheetBackdrop").addEventListener("click",Oi),Re("adsList").addEventListener("click",n=>{const e=n.target.closest("[data-accept]");if(!e||e.disabled||!Me)return;const t=Me.acceptAd(e.dataset.accept);t&&t.ok&&zi(!0)}),Re("upgradesList").addEventListener("click",n=>{const e=n.target.closest("[data-upgrade]");if(!e||e.disabled||!Me)return;const t=Me.buyUpgrade(e.dataset.upgrade);t&&!t.ok&&t.message&&gs(t.message,"warn"),zi(!0)}),Re("prompt").addEventListener("click",Nl),Re("btnInteractTouch").addEventListener("click",n=>{n.preventDefault(),Nl()}),window.addEventListener("keydown",M1),window.addEventListener("keyup",y1),window.addEventListener("blur",()=>{ln.clear(),cs(),hs()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(ln.clear(),cs(),hs())}),cn.addEventListener("pointerdown",S1),cn.addEventListener("pointermove",b1),cn.addEventListener("pointerup",hs),cn.addEventListener("pointercancel",hs),cn.addEventListener("lostpointercapture",hs),cn.addEventListener("wheel",n=>{Me&&!fr()&&(n.preventDefault(),Me.zoomCamera(n.deltaY))},{passive:!1}),cn.addEventListener("contextmenu",n=>n.preventDefault()),hn&&(hn.addEventListener("pointerdown",x1),hn.addEventListener("pointermove",qu),hn.addEventListener("pointerup",cs),hn.addEventListener("pointercancel",cs),hn.addEventListener("lostpointercapture",cs)),Ul("jobs")}const E1=()=>Math.min(window.devicePixelRatio||1,Ra?1.5:2),Hh=.65;let Kn=1,jn=1,Gh=0,ta=0,No=0,na=0,ia=0;function Ma(){vt&&(vt.setPixelRatio(Math.max(.75,E1()*Kn)),vt.setSize(window.innerWidth,window.innerHeight,!1))}function T1(n,e){if(!vt||e||document.hidden||(ta+=n,No+=1,ta<1.2))return;const t=ta/No;if(ta=0,No=0,t>.027){if(ia=0,na+=1,na<2)return;na=0,jn===1&&Kn<=.9?jn=2:Kn>Hh?(Kn=Math.max(Hh,Kn-.15),Ma()):jn===1&&(jn=2)}else if(t<.0175){if(na=0,ia+=1,ia<4)return;ia=0,jn>1?jn=1:Kn<1&&(Kn=Math.min(1,Kn+.1),Ma())}}function Fo(){if(!vt||!Ln)return;const n=window.innerWidth,e=window.innerHeight;Ma(),Ln.aspect=n/Math.max(1,e),Ln.updateProjectionMatrix(),n>920&&pe.sheetOpen&&Oi()}let ya=performance.now();function Fl(n){if(pe.frozen||requestAnimationFrame(Fl),!Me)return;const e=Math.max(.001,(n-ya)/1e3),t=Math.min(.05,e);ya=n;const i=n/1e3,s=fr();jn>1?(vt.shadowMap.autoUpdate=!1,vt.shadowMap.needsUpdate=Gh%jn===0):vt.shadowMap.autoUpdate||(vt.shadowMap.autoUpdate=!0),Gh+=1,Yu(),Me.update(t,i,s),vt.render(ci,Ln),T1(Math.min(e,.1),s),zi(),Hu(),Gu(),Bu(n),ac(i)}function A1(n=1/60,e={}){if(!Me)return;const{render:t=!0,paused:i=!1,update:s=!0}=e,r=Math.max(1,Math.round(n*60)),a=performance.now();for(let o=0;o<r;o++)if(s){const l=(a+o*1e3/60)/1e3;Yu(),Me.update(1/60,l,i)}t&&(vt.shadowMap.autoUpdate||(vt.shadowMap.needsUpdate=!0),vt.render(ci,Ln)),zi(),Hu(),Gu(),Bu(performance.now()),ac(performance.now()/1e3)}async function R1(){a1(),Tn(.02,"Przygotowanie sceny…"),await l1();try{vt=new sv({canvas:Re("scene"),antialias:!0,powerPreference:"high-performance"})}catch(o){ku(o);return}Ma(),vt.outputColorSpace=Vt,vt.toneMapping=$h,vt.toneMappingExposure=1.03,vt.shadowMap.enabled=!0,vt.shadowMap.type=Wh,ci=new du,Ln=new vn(50,window.innerWidth/Math.max(1,window.innerHeight),.1,420),Tn(.06,"Wczytywanie tekstur PBR…");const n=await lv(vt,o=>Tn(.06+o*.56,"Wczytywanie tekstur PBR…"));if(Tn(.64,"Budowanie terenu i ulic…"),await Ai(),En=fv(ci,vt,n),En.sun&&En.sun.shadow){const o=Ra?1024:2048;En.sun.shadow.mapSize.set(o,o)}const e=_v(En);Tn(.7,"Wlewanie wody do fontanny i stawu…"),await Ai();const t=Sv(En);Tn(.76,"Budowanie domów sąsiadów…"),await Ai();const i=Ev(En);Tn(.83,"Otwieranie sklepu Psi Raj…"),await Ai(),Pv(En),Tn(.89,"Sadzenie drzew i kwiatów w parku…"),await Ai(),Nv(En,e.PLAZA,t.FOUNTAIN),Tn(.92,"Optymalizacja osiedla…"),await Ai();const s=Fv(ci);Tn(.95,"Sprowadzanie przechodniów i samochodów…"),await Ai(),Ot=new zv(!0),Me=new n1({scene:ci,camera:Ln,ctx:En,houses:i,water:t,audio:Ot}),Me.onToast=gs,Me.onFloat=c1,Me.onInteractionChange=()=>{pe.lastPromptKey="__force__"},window.__lapa={game:Me,renderer:vt,scene:ci,camera:Ln,ctx:En,audio:Ot,ui:pe,world:{terrain:e,water:t},batchStats:s,freeze(){pe.frozen=!0},resume(){pe.frozen=!1,ya=performance.now(),requestAnimationFrame(Fl)},step(o=1/60,l={}){A1(o,l)},get quality(){return{pxScale:Kn,shadowEvery:jn,pixelRatio:vt.getPixelRatio()}}},w1(),zi(!0),window.addEventListener("resize",Fo),window.addEventListener("orientationchange",()=>window.setTimeout(Fo,220)),Fo(),Tn(1,"Gotowe!"),Me.update(.016,performance.now()/1e3,!0),vt.render(ci,Ln),ac(performance.now()/1e3),await new Promise(o=>window.setTimeout(o,260));const r=Re("loadingOverlay");r.classList.add("hidden"),r.setAttribute("aria-hidden","true");const a=Re("startOverlay");a.classList.remove("hidden"),a.setAttribute("aria-hidden","false"),ya=performance.now(),requestAnimationFrame(Fl)}R1().catch(ku);
