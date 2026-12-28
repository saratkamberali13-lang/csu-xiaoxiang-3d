(()=>{var Ap=0,yf=1,Ep=2;var vf=1,nu=2,Fr=3,Jr=0,Yn=1,An=2,ss=0,lo=1,os=2,_f=3,bf=4,Cp=5,Ds=100,Rp=101,Ip=102,Pp=103,Lp=104,Dp=200,Up=201,kp=202,Np=203,Ec=204,Cc=205,Fp=206,Bp=207,Op=208,zp=209,Vp=210,Gp=211,Hp=212,Wp=213,Xp=214,iu=0,ru=1,su=2,co=3,ou=4,au=5,lu=6,cu=7,Ml=0,qp=1,$p=2,as=0,Yp=1,Zp=2,Kp=3,uu=4,jp=5,Jp=6,Qp=7,of="attached",t0="detached",Mf=300,yo=301,vo=302,hu=303,fu=304,Sl=306,Rc=1e3,Ls=1001,Ic=1002,Hi=1003,e0=1004;var wl=1005;var qi=1006,du=1007;var Os=1008;var wr=1009,Sf=1010,wf=1011,pa=1012,pu=1013,zs=1014,or=1015,Vs=1016,mu=1017,gu=1018,ma=1020,Tf=35902,Af=1021,Ef=1022,Ii=1023,la=1026,ga=1027,xu=1028,yu=1029,Cf=1030,vu=1031;var _u=1033,Tl=33776,Al=33777,El=33778,Cl=33779,bu=35840,Mu=35841,Su=35842,wu=35843,Tu=36196,Au=37492,Eu=37496,Cu=37808,Ru=37809,Iu=37810,Pu=37811,Lu=37812,Du=37813,Uu=37814,ku=37815,Nu=37816,Fu=37817,Bu=37818,Ou=37819,zu=37820,Vu=37821,Rl=36492,Gu=36494,Hu=36495,Rf=36283,Wu=36284,Xu=36285,qu=36286;var Qa=2300,Pc=2301,Ac=2302,af=2400,lf=2401,cf=2402;var n0=3200,i0=3201;var Il=0,r0=1,ls="",Tn="srgb",Qr="srgb-linear",tl="linear",cn="srgb";var ao=7680;var uf=519,s0=512,o0=513,a0=514,If=515,l0=516,c0=517,u0=518,h0=519,hf=35044,xa=35048;var Pf="300 es",br=2e3,el=2001;var ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,Za=Math.PI/180,uo=180/Math.PI;function _o(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mi[n&255]+mi[n>>8&255]+mi[n>>16&255]+mi[n>>24&255]+"-"+mi[t&255]+mi[t>>8&255]+"-"+mi[t>>16&15|64]+mi[t>>24&255]+"-"+mi[e&63|128]+mi[e>>8&255]+"-"+mi[e>>16&255]+mi[e>>24&255]+mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]).toLowerCase()}function Ve(n,t,e){return Math.max(t,Math.min(e,n))}function Lf(n,t){return(n%t+t)%t}function V1(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function G1(n,t,e){return n!==t?(e-n)/(t-n):0}function Ka(n,t,e){return(1-e)*n+e*t}function H1(n,t,e,i){return Ka(n,t,1-Math.exp(-e*i))}function W1(n,t=1){return t-Math.abs(Lf(n,t*2)-t)}function X1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function q1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Y1(n,t){return n+Math.random()*(t-n)}function Z1(n){return n*(.5-Math.random())}function K1(n){n!==void 0&&(qd=n);let t=qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function j1(n){return n*Za}function J1(n){return n*uo}function Q1(n){return(n&n-1)===0&&n!==0}function t2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function e2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function n2(n,t,e,i,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),f=o((t+i)/2),u=s((t-i)/2),d=o((t-i)/2),h=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*f,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*f,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*f,a*l);break;case"XZX":n.set(a*f,c*g,c*h,a*l);break;case"YXY":n.set(c*h,a*f,c*g,a*l);break;case"ZYZ":n.set(c*g,c*h,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function oa(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ai(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var sn={DEG2RAD:Za,RAD2DEG:uo,generateUUID:_o,clamp:Ve,euclideanModulo:Lf,mapLinear:V1,inverseLerp:G1,lerp:Ka,damp:H1,pingpong:W1,smoothstep:X1,smootherstep:q1,randInt:$1,randFloat:Y1,randFloatSpread:Z1,seededRandom:K1,degToRad:j1,radToDeg:J1,isPowerOfTwo:Q1,ceilPowerOfTwo:t2,floorPowerOfTwo:e2,setQuaternionFromProperEuler:n2,normalize:Ai,denormalize:oa},pe=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3],d=s[o+0],h=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==h||f!==g){let p=1-a,m=c*d+l*h+f*g+u*v,E=m>=0?1:-1,A=1-m*m;if(A>Number.EPSILON){let M=Math.sqrt(A),y=Math.atan2(M,m*E);p=Math.sin(p*y)/M,a=Math.sin(a*y)/M}let x=a*E;if(c=c*p+d*x,l=l*p+h*x,f=f*p+g*x,u=u*p+v*x,p===1-a){let M=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=M,l*=M,f*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[o],d=s[o+1],h=s[o+2],g=s[o+3];return t[e]=a*g+f*u+c*h-l*d,t[e+1]=c*g+f*d+l*u-a*h,t[e+2]=l*g+f*h+a*d-c*u,t[e+3]=f*g-a*u-c*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),u=a(s/2),d=c(i/2),h=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*f*u+l*h*g,this._y=l*h*u-d*f*g,this._z=l*f*g+d*h*u,this._w=l*f*u-d*h*g;break;case"YXZ":this._x=d*f*u+l*h*g,this._y=l*h*u-d*f*g,this._z=l*f*g-d*h*u,this._w=l*f*u+d*h*g;break;case"ZXY":this._x=d*f*u-l*h*g,this._y=l*h*u+d*f*g,this._z=l*f*g+d*h*u,this._w=l*f*u-d*h*g;break;case"ZYX":this._x=d*f*u-l*h*g,this._y=l*h*u+d*f*g,this._z=l*f*g-d*h*u,this._w=l*f*u+d*h*g;break;case"YZX":this._x=d*f*u+l*h*g,this._y=l*h*u+d*f*g,this._z=l*f*g-d*h*u,this._w=l*f*u-d*h*g;break;case"XZY":this._x=d*f*u-l*h*g,this._y=l*h*u-d*f*g,this._z=l*f*g+d*h*u,this._w=l*f*u+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],u=e[10],d=i+a+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-c)*h,this._y=(s-l)*h,this._z=(o-r)*h}else if(i>a&&i>u){let h=2*Math.sqrt(1+i-a-u);this._w=(f-c)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-i-u);this._w=(s-l)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(c+f)/h}else{let h=2*Math.sqrt(1+u-i-a);this._w=(o-r)/h,this._x=(s+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*i+e*this._x,this._y=h*r+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-e)*f)/l,d=Math.sin(e*f)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($d.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),f=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*f,this.y=i+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this.z=Ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this.z=Ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ph.copy(this).projectOnVector(t),this.sub(Ph)}reflect(t){return this.sub(Ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ph=new $,$d=new On,Ce=class n{constructor(t,e,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=r,f[2]=a,f[3]=e,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],d=i[2],h=i[5],g=i[8],v=r[0],p=r[3],m=r[6],E=r[1],A=r[4],x=r[7],M=r[2],y=r[5],S=r[8];return s[0]=o*v+a*E+c*M,s[3]=o*p+a*A+c*y,s[6]=o*m+a*x+c*S,s[1]=l*v+f*E+u*M,s[4]=l*p+f*A+u*y,s[7]=l*m+f*x+u*S,s[2]=d*v+h*E+g*M,s[5]=d*p+h*A+g*y,s[8]=d*m+h*x+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=f*o-a*l,d=a*c-f*s,h=l*s-o*c,g=e*u+i*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(r*l-f*i)*v,t[2]=(a*i-r*o)*v,t[3]=d*v,t[4]=(f*e-r*c)*v,t[5]=(r*s-a*e)*v,t[6]=h*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lh.makeScale(t,e)),this}rotate(t){return this.premultiply(Lh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lh=new Ce;function Df(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function nl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function f0(){let n=nl("canvas");return n.style.display="block",n}var Yd={};function ho(n){n in Yd||(Yd[n]=!0,console.warn(n))}function d0(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Zd=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i2(){let n={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===cn&&(r.r=jr(r.r),r.g=jr(r.g),r.b=jr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===cn&&(r.r=aa(r.r),r.g=aa(r.g),r.b=aa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ls?tl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qr]:{primaries:t,whitePoint:i,transfer:tl,toXYZ:Zd,fromXYZ:Kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:i,transfer:cn,toXYZ:Zd,fromXYZ:Kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var Je=i2();function jr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function aa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $o,Lc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$o===void 0&&($o=nl("canvas")),$o.width=t.width,$o.height=t.height;let r=$o.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=$o}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=jr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(jr(e[i]/255)*255):e[i]=jr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},r2=0,ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=_o(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Dh(r[o].image)):s.push(Dh(r[o]))}else s=Dh(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Dh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var s2=0,Uh=new $,Ei=class n extends ts{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ls,r=Ls,s=qi,o=Os,a=Ii,c=wr,l=n.DEFAULT_ANISOTROPY,f=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s2++}),this.uuid=_o(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rc:t.x=t.x-Math.floor(t.x);break;case Ls:t.x=t.x<0?0:1;break;case Ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rc:t.y=t.y-Math.floor(t.y);break;case Ls:t.y=t.y<0?0:1;break;case Ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ei.DEFAULT_IMAGE=null;Ei.DEFAULT_MAPPING=Mf;Ei.DEFAULT_ANISOTROPY=1;var Ye=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],f=c[4],u=c[8],d=c[1],h=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,x=(h+1)/2,M=(m+1)/2,y=(f+d)/4,S=(u+v)/4,T=(g+p)/4;return A>x&&A>M?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=y/i,s=S/i):x>M?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=y/r,s=T/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=S/s,r=T/s),this.set(i,r,s,e),this}let E=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(u-v)/E,this.z=(d-f)/E,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ve(this.x,t.x,e.x),this.y=Ve(this.y,t.y,e.y),this.z=Ve(this.z,t.z,e.z),this.w=Ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ve(this.x,t,e),this.y=Ve(this.y,t,e),this.z=Ve(this.z,t,e),this.w=Ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends ts{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new Ei(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:qi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ca(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ir=class extends Dc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},il=class extends Ei{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Hi,this.minFilter=Hi,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends Ei{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Hi,this.minFilter=Hi,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xr):xr.fromBufferAttribute(s,o),xr.applyMatrix4(t.matrixWorld),this.expandByPoint(xr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ic.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ic.copy(i.boundingBox)),ic.applyMatrix4(t.matrixWorld),this.union(ic)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xr),xr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ga),rc.subVectors(this.max,Ga),Yo.subVectors(t.a,Ga),Zo.subVectors(t.b,Ga),Ko.subVectors(t.c,Ga),As.subVectors(Zo,Yo),Es.subVectors(Ko,Zo),io.subVectors(Yo,Ko);let e=[0,-As.z,As.y,0,-Es.z,Es.y,0,-io.z,io.y,As.z,0,-As.x,Es.z,0,-Es.x,io.z,0,-io.x,-As.y,As.x,0,-Es.y,Es.x,0,-io.y,io.x,0];return!kh(e,Yo,Zo,Ko,rc)||(e=[1,0,0,0,1,0,0,0,1],!kh(e,Yo,Zo,Ko,rc))?!1:(sc.crossVectors(As,Es),e=[sc.x,sc.y,sc.z],kh(e,Yo,Zo,Ko,rc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qr=[new $,new $,new $,new $,new $,new $,new $,new $],xr=new $,ic=new li,Yo=new $,Zo=new $,Ko=new $,As=new $,Es=new $,io=new $,Ga=new $,rc=new $,sc=new $,ro=new $;function kh(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ro.fromArray(n,s);let a=r.x*Math.abs(ro.x)+r.y*Math.abs(ro.y)+r.z*Math.abs(ro.z),c=t.dot(ro),l=e.dot(ro),f=i.dot(ro);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var o2=new li,Ha=new $,Nh=new $,Ci=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):o2.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ha.subVectors(t,this.center);let e=Ha.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ha,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ha.copy(t.center).add(Nh)),this.expandByPoint(Ha.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$r=new $,Fh=new $,oc=new $,Cs=new $,Bh=new $,ac=new $,Oh=new $,es=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$r)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$r.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($r.copy(this.origin).addScaledVector(this.direction,e),$r.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Fh.copy(t).add(e).multiplyScalar(.5),oc.copy(e).sub(t).normalize(),Cs.copy(this.origin).sub(Fh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(oc),a=Cs.dot(this.direction),c=-Cs.dot(oc),l=Cs.lengthSq(),f=Math.abs(1-o*o),u,d,h,g;if(f>0)if(u=o*c-a,d=o*a-c,g=s*f,u>=0)if(d>=-g)if(d<=g){let v=1/f;u*=v,d*=v,h=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),h=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),h=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),h=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Fh).addScaledVector(oc,d),h}intersectSphere(t,e){$r.subVectors(t.center,this.origin);let i=$r.dot(this.direction),r=$r.dot($r)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),f>=0?(s=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(s=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,$r)!==null}intersectTriangle(t,e,i,r,s){Bh.subVectors(e,t),ac.subVectors(i,t),Oh.crossVectors(Bh,ac);let o=this.direction.dot(Oh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cs.subVectors(this.origin,t);let c=a*this.direction.dot(ac.crossVectors(Cs,ac));if(c<0)return null;let l=a*this.direction.dot(Bh.cross(Cs));if(l<0||c+l>o)return null;let f=-a*Cs.dot(Oh);return f<0?null:this.at(f/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class n{constructor(t,e,i,r,s,o,a,c,l,f,u,d,h,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,f,u,d,h,g,v,p)}set(t,e,i,r,s,o,a,c,l,f,u,d,h,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=u,m[14]=d,m[3]=h,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/jo.setFromMatrixColumn(t,0).length(),s=1/jo.setFromMatrixColumn(t,1).length(),o=1/jo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*f,h=o*u,g=a*f,v=a*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=h+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+h*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*f,h=c*u,g=l*f,v=l*u;e[0]=d+v*a,e[4]=g*a-h,e[8]=o*l,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=h*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*f,h=c*u,g=l*f,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*f,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*f,h=o*u,g=a*f,v=a*u;e[0]=c*f,e[4]=g*l-h,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=h*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*f,e[4]=v-d*u,e[8]=g*u+h,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=h*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,h=o*l,g=a*c,v=a*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=d*u+v,e[5]=o*f,e[9]=h*u-g,e[2]=g*u-h,e[6]=a*f,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a2,t,l2)}lookAt(t,e,i){let r=this.elements;return Wi.subVectors(t,e),Wi.lengthSq()===0&&(Wi.z=1),Wi.normalize(),Rs.crossVectors(i,Wi),Rs.lengthSq()===0&&(Math.abs(i.z)===1?Wi.x+=1e-4:Wi.z+=1e-4,Wi.normalize(),Rs.crossVectors(i,Wi)),Rs.normalize(),lc.crossVectors(Wi,Rs),r[0]=Rs.x,r[4]=lc.x,r[8]=Wi.x,r[1]=Rs.y,r[5]=lc.y,r[9]=Wi.y,r[2]=Rs.z,r[6]=lc.z,r[10]=Wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],d=i[9],h=i[13],g=i[2],v=i[6],p=i[10],m=i[14],E=i[3],A=i[7],x=i[11],M=i[15],y=r[0],S=r[4],T=r[8],b=r[12],_=r[1],w=r[5],D=r[9],F=r[13],B=r[2],V=r[6],I=r[10],N=r[14],U=r[3],Q=r[7],ot=r[11],Et=r[15];return s[0]=o*y+a*_+c*B+l*U,s[4]=o*S+a*w+c*V+l*Q,s[8]=o*T+a*D+c*I+l*ot,s[12]=o*b+a*F+c*N+l*Et,s[1]=f*y+u*_+d*B+h*U,s[5]=f*S+u*w+d*V+h*Q,s[9]=f*T+u*D+d*I+h*ot,s[13]=f*b+u*F+d*N+h*Et,s[2]=g*y+v*_+p*B+m*U,s[6]=g*S+v*w+p*V+m*Q,s[10]=g*T+v*D+p*I+m*ot,s[14]=g*b+v*F+p*N+m*Et,s[3]=E*y+A*_+x*B+M*U,s[7]=E*S+A*w+x*V+M*Q,s[11]=E*T+A*D+x*I+M*ot,s[15]=E*b+A*F+x*N+M*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],u=t[6],d=t[10],h=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+s*c*u-r*l*u-s*a*d+i*l*d+r*a*h-i*c*h)+v*(+e*c*h-e*l*d+s*o*d-r*o*h+r*l*f-s*c*f)+p*(+e*l*u-e*a*h-s*o*u+i*o*h+s*a*f-i*l*f)+m*(-r*a*f-e*c*u+e*a*d+r*o*u-i*o*d+i*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=t[9],d=t[10],h=t[11],g=t[12],v=t[13],p=t[14],m=t[15],E=u*p*l-v*d*l+v*c*h-a*p*h-u*c*m+a*d*m,A=g*d*l-f*p*l-g*c*h+o*p*h+f*c*m-o*d*m,x=f*v*l-g*u*l+g*a*h-o*v*h-f*a*m+o*u*m,M=g*u*c-f*v*c-g*a*d+o*v*d+f*a*p-o*u*p,y=e*E+i*A+r*x+s*M;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/y;return t[0]=E*S,t[1]=(v*d*s-u*p*s-v*r*h+i*p*h+u*r*m-i*d*m)*S,t[2]=(a*p*s-v*c*s+v*r*l-i*p*l-a*r*m+i*c*m)*S,t[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*h-i*c*h)*S,t[4]=A*S,t[5]=(f*p*s-g*d*s+g*r*h-e*p*h-f*r*m+e*d*m)*S,t[6]=(g*c*s-o*p*s-g*r*l+e*p*l+o*r*m-e*c*m)*S,t[7]=(o*d*s-f*c*s+f*r*l-e*d*l-o*r*h+e*c*h)*S,t[8]=x*S,t[9]=(g*u*s-f*v*s-g*i*h+e*v*h+f*i*m-e*u*m)*S,t[10]=(o*v*s-g*a*s+g*i*l-e*v*l-o*i*m+e*a*m)*S,t[11]=(f*a*s-o*u*s-f*i*l+e*u*l+o*i*h-e*a*h)*S,t[12]=M*S,t[13]=(f*v*r-g*u*r+g*i*d-e*v*d-f*i*p+e*u*p)*S,t[14]=(g*a*r-o*v*r-g*i*c+e*v*c+o*i*p-e*a*p)*S,t[15]=(o*u*r-f*a*r+f*i*c-e*u*c-o*i*d+e*a*d)*S,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,f=o+o,u=a+a,d=s*l,h=s*f,g=s*u,v=o*f,p=o*u,m=a*u,E=c*l,A=c*f,x=c*u,M=i.x,y=i.y,S=i.z;return r[0]=(1-(v+m))*M,r[1]=(h+x)*M,r[2]=(g-A)*M,r[3]=0,r[4]=(h-x)*y,r[5]=(1-(d+m))*y,r[6]=(p+E)*y,r[7]=0,r[8]=(g+A)*S,r[9]=(p-E)*S,r[10]=(1-(d+v))*S,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=jo.set(r[0],r[1],r[2]).length(),o=jo.set(r[4],r[5],r[6]).length(),a=jo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],yr.copy(this);let l=1/s,f=1/o,u=1/a;return yr.elements[0]*=l,yr.elements[1]*=l,yr.elements[2]*=l,yr.elements[4]*=f,yr.elements[5]*=f,yr.elements[6]*=f,yr.elements[8]*=u,yr.elements[9]*=u,yr.elements[10]*=u,e.setFromRotationMatrix(yr),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=br,c=!1){let l=this.elements,f=2*s/(e-t),u=2*s/(i-r),d=(e+t)/(e-t),h=(i+r)/(i-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===br)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===el)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=br,c=!1){let l=this.elements,f=2/(e-t),u=2/(i-r),d=-(e+t)/(e-t),h=-(i+r)/(i-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===br)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===el)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},jo=new $,yr=new Ee,a2=new $(0,0,0),l2=new $(1,1,1),Rs=new $,lc=new $,Wi=new $,jd=new Ee,Jd=new On,qn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],d=r[6],h=r[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},c2=0,Qd=new $,Jo=new On,Yr=new Ee,cc=new $,Wa=new $,u2=new $,h2=new On,tp=new $(1,0,0),ep=new $(0,1,0),np=new $(0,0,1),ip={type:"added"},f2={type:"removed"},Qo={type:"childadded",child:null},zh={type:"childremoved",child:null},fn=class n extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new qn,i=new On,r=new $(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Ce}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jo.setFromAxisAngle(t,e),this.quaternion.multiply(Jo),this}rotateOnWorldAxis(t,e){return Jo.setFromAxisAngle(t,e),this.quaternion.premultiply(Jo),this}rotateX(t){return this.rotateOnAxis(tp,t)}rotateY(t){return this.rotateOnAxis(ep,t)}rotateZ(t){return this.rotateOnAxis(np,t)}translateOnAxis(t,e){return Qd.copy(t).applyQuaternion(this.quaternion),this.position.add(Qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tp,t)}translateY(t){return this.translateOnAxis(ep,t)}translateZ(t){return this.translateOnAxis(np,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?cc.copy(t):cc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yr.lookAt(Wa,cc,this.up):Yr.lookAt(cc,Wa,this.up),this.quaternion.setFromRotationMatrix(Yr),r&&(Yr.extractRotation(r.matrixWorld),Jo.setFromRotationMatrix(Yr),this.quaternion.premultiply(Jo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ip),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(f2),zh.child=t,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ip),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,t,u2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,h2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),u=o(t.shapes),d=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};fn.DEFAULT_UP=new $(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vr=new $,Zr=new $,Vh=new $,Kr=new $,ta=new $,ea=new $,rp=new $,Gh=new $,Hh=new $,Wh=new $,Xh=new Ye,qh=new Ye,$h=new Ye,_r=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),vr.subVectors(t,e),r.cross(vr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){vr.subVectors(r,e),Zr.subVectors(i,e),Vh.subVectors(t,e);let o=vr.dot(vr),a=vr.dot(Zr),c=vr.dot(Vh),l=Zr.dot(Zr),f=Zr.dot(Vh),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(l*c-a*f)*d,g=(o*f-a*c)*d;return s.set(1-h-g,g,h)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Kr)===null?!1:Kr.x>=0&&Kr.y>=0&&Kr.x+Kr.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,Kr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Kr.x),c.addScaledVector(o,Kr.y),c.addScaledVector(a,Kr.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return Xh.setScalar(0),qh.setScalar(0),$h.setScalar(0),Xh.fromBufferAttribute(t,e),qh.fromBufferAttribute(t,i),$h.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Xh,s.x),o.addScaledVector(qh,s.y),o.addScaledVector($h,s.z),o}static isFrontFacing(t,e,i,r){return vr.subVectors(i,e),Zr.subVectors(t,e),vr.cross(Zr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vr.subVectors(this.c,this.b),Zr.subVectors(this.a,this.b),vr.cross(Zr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;ta.subVectors(r,i),ea.subVectors(s,i),Gh.subVectors(t,i);let c=ta.dot(Gh),l=ea.dot(Gh);if(c<=0&&l<=0)return e.copy(i);Hh.subVectors(t,r);let f=ta.dot(Hh),u=ea.dot(Hh);if(f>=0&&u<=f)return e.copy(r);let d=c*u-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(ta,o);Wh.subVectors(t,s);let h=ta.dot(Wh),g=ea.dot(Wh);if(g>=0&&h<=g)return e.copy(s);let v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(ea,a);let p=f*g-h*u;if(p<=0&&u-f>=0&&h-g>=0)return rp.subVectors(s,r),a=(u-f)/(u-f+(h-g)),e.copy(r).addScaledVector(rp,a);let m=1/(p+v+d);return o=v*m,a=d*m,e.copy(i).addScaledVector(ta,o).addScaledVector(ea,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},p0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},uc={h:0,s:0,l:0};function Yh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Je.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Je.workingColorSpace){return this.r=t,this.g=e,this.b=i,Je.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Je.workingColorSpace){if(t=Lf(t,1),e=Ve(e,0,1),i=Ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Yh(o,s,t+1/3),this.g=Yh(o,s,t),this.b=Yh(o,s,t-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(t,e=Tn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let i=p0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}copyLinearToSRGB(t){return this.r=aa(t.r),this.g=aa(t.g),this.b=aa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return Je.workingToColorSpace(gi.copy(this),t),Math.round(Ve(gi.r*255,0,255))*65536+Math.round(Ve(gi.g*255,0,255))*256+Math.round(Ve(gi.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Je.workingColorSpace){Je.workingToColorSpace(gi.copy(this),e);let i=gi.r,r=gi.g,s=gi.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=Je.workingColorSpace){return Je.workingToColorSpace(gi.copy(this),e),t.r=gi.r,t.g=gi.g,t.b=gi.b,t}getStyle(t=Tn){Je.workingToColorSpace(gi.copy(this),t);let e=gi.r,i=gi.g,r=gi.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Is),this.setHSL(Is.h+t,Is.s+e,Is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Is),t.getHSL(uc);let i=Ka(Is.h,uc.h,e),r=Ka(Is.s,uc.s,e),s=Ka(Is.l,uc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new ae;ae.NAMES=p0;var d2=0,Mr=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d2++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=lo,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Cc,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(i.blending=this.blending),this.side!==Jr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ec&&(i.blendSrc=this.blendSrc),this.blendDst!==Cc&&(i.blendDst=this.blendDst),this.blendEquation!==Ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ao&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ao&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ao&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ue=class extends Mr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fn=new $,hc=new pe,p2=0,un=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hf,this.updateRanges=[],this.gpuType=or,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)hc.fromBufferAttribute(this,e),hc.applyMatrix3(t),this.setXY(e,hc.x,hc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix3(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=oa(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ai(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=oa(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ai(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=oa(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ai(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=oa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ai(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=oa(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ai(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ai(e,this.array),i=Ai(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Ai(e,this.array),i=Ai(i,this.array),r=Ai(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Ai(e,this.array),i=Ai(i,this.array),r=Ai(r,this.array),s=Ai(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hf&&(t.usage=this.usage),t}};var fo=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var rl=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var we=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},m2=0,er=new Ee,Zh=new fn,na=new $,Xi=new li,Xa=new li,ti=new $,He=class n extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?rl:fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ce().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return er.makeRotationFromQuaternion(t),this.applyMatrix4(er),this}rotateX(t){return er.makeRotationX(t),this.applyMatrix4(er),this}rotateY(t){return er.makeRotationY(t),this.applyMatrix4(er),this}rotateZ(t){return er.makeRotationZ(t),this.applyMatrix4(er),this}translate(t,e,i){return er.makeTranslation(t,e,i),this.applyMatrix4(er),this}scale(t,e,i){return er.makeScale(t,e,i),this.applyMatrix4(er),this}lookAt(t){return Zh.lookAt(t),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Xi.setFromBufferAttribute(s),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Xi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Xa.setFromBufferAttribute(a),this.morphTargetsRelative?(ti.addVectors(Xi.min,Xa.min),Xi.expandByPoint(ti),ti.addVectors(Xi.max,Xa.max),Xi.expandByPoint(ti)):(Xi.expandByPoint(Xa.min),Xi.expandByPoint(Xa.max))}Xi.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)ti.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(ti));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)ti.fromBufferAttribute(a,l),c&&(na.fromBufferAttribute(t,l),ti.add(na)),r=Math.max(r,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new $,c[T]=new $;let l=new $,f=new $,u=new $,d=new pe,h=new pe,g=new pe,v=new $,p=new $;function m(T,b,_){l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,T),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,_),f.sub(l),u.sub(l),h.sub(d),g.sub(d);let w=1/(h.x*g.y-g.x*h.y);isFinite(w)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(u,-h.y).multiplyScalar(w),p.copy(u).multiplyScalar(h.x).addScaledVector(f,-g.x).multiplyScalar(w),a[T].add(v),a[b].add(v),a[_].add(v),c[T].add(p),c[b].add(p),c[_].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let T=0,b=E.length;T<b;++T){let _=E[T],w=_.start,D=_.count;for(let F=w,B=w+D;F<B;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let A=new $,x=new $,M=new $,y=new $;function S(T){M.fromBufferAttribute(r,T),y.copy(M);let b=a[T];A.copy(b),A.sub(M.multiplyScalar(M.dot(b))).normalize(),x.crossVectors(y,b);let w=x.dot(c[T])<0?-1:1;o.setXYZW(T,A.x,A.y,A.z,w)}for(let T=0,b=E.length;T<b;++T){let _=E[T],w=_.start,D=_.count;for(let F=w,B=w+D;F<B;F+=3)S(t.getX(F+0)),S(t.getX(F+1)),S(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let r=new $,s=new $,o=new $,a=new $,c=new $,l=new $,f=new $,u=new $;if(t)for(let d=0,h=t.count;d<h;d+=3){let g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,h=e.count;d<h;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,u=a.normalized,d=new l.constructor(c.length*f),h=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*f;for(let m=0;m<f;m++)d[g++]=l[h++]}return new un(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){let d=l[f],h=t(d,i);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];f.push(h.toJSON(t.data))}f.length>0&&(r[c]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let f=r[l];this.setAttribute(l,f.clone(e))}let s=t.morphAttributes;for(let l in s){let f=[],u=s[l];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sp=new Ee,so=new es,fc=new Ci,op=new $,dc=new $,pc=new $,mc=new $,Kh=new $,gc=new $,ap=new $,xc=new $,oe=class extends fn{constructor(t=new He,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){gc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let f=a[c],u=s[c];f!==0&&(Kh.fromBufferAttribute(u,t),o?gc.addScaledVector(Kh,f):gc.addScaledVector(Kh.sub(e),f))}e.add(gc)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(s),so.copy(t.ray).recast(t.near),!(fc.containsPoint(so.origin)===!1&&(so.intersectSphere(fc,op)===null||so.origin.distanceToSquared(op)>(t.far-t.near)**2))&&(sp.copy(s).invert(),so.copy(t.ray).applyMatrix4(sp),!(i.boundingBox!==null&&so.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,so)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],E=Math.max(p.start,h.start),A=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=E,M=A;x<M;x+=3){let y=a.getX(x),S=a.getX(x+1),T=a.getX(x+2);r=yc(this,m,t,i,l,f,u,y,S,T),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let p=g,m=v;p<m;p+=3){let E=a.getX(p),A=a.getX(p+1),x=a.getX(p+2);r=yc(this,o,t,i,l,f,u,E,A,x),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],m=o[p.materialIndex],E=Math.max(p.start,h.start),A=Math.min(c.count,Math.min(p.start+p.count,h.start+h.count));for(let x=E,M=A;x<M;x+=3){let y=x,S=x+1,T=x+2;r=yc(this,m,t,i,l,f,u,y,S,T),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let p=g,m=v;p<m;p+=3){let E=p,A=p+1,x=p+2;r=yc(this,o,t,i,l,f,u,E,A,x),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}};function g2(n,t,e,i,r,s,o,a){let c;if(t.side===Yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Jr,a),c===null)return null;xc.copy(a),xc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(xc);return l<e.near||l>e.far?null:{distance:l,point:xc.clone(),object:n}}function yc(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,dc),n.getVertexPosition(c,pc),n.getVertexPosition(l,mc);let f=g2(n,t,e,i,dc,pc,mc,ap);if(f){let u=new $;_r.getBarycoord(ap,dc,pc,mc,u),r&&(f.uv=_r.getInterpolatedAttribute(r,a,c,l,u,new pe)),s&&(f.uv1=_r.getInterpolatedAttribute(s,a,c,l,u,new pe)),o&&(f.normal=_r.getInterpolatedAttribute(o,a,c,l,u,new $),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new $,materialIndex:0};_r.getNormal(dc,pc,mc,d.normal),f.face=d,f.barycoord=u}return f}var Ze=class n extends He{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],f=[],u=[],d=0,h=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(u,2));function g(v,p,m,E,A,x,M,y,S,T,b){let _=x/S,w=M/T,D=x/2,F=M/2,B=y/2,V=S+1,I=T+1,N=0,U=0,Q=new $;for(let ot=0;ot<I;ot++){let Et=ot*w-F;for(let mt=0;mt<V;mt++){let G=mt*_-D;Q[v]=G*E,Q[p]=Et*A,Q[m]=B,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[p]=0,Q[m]=y>0?1:-1,f.push(Q.x,Q.y,Q.z),u.push(mt/S),u.push(1-ot/T),N+=1}}for(let ot=0;ot<T;ot++)for(let Et=0;Et<S;Et++){let mt=d+Et+V*ot,G=d+Et+V*(ot+1),it=d+(Et+1)+V*(ot+1),Y=d+(Et+1)+V*ot;c.push(mt,G,Y),c.push(G,it,Y),U+=6}a.addGroup(h,U,b),h+=U,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function vi(n){let t={};for(let e=0;e<n.length;e++){let i=bo(n[e]);for(let r in i)t[r]=i[r]}return t}function x2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Uf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Je.workingColorSpace}var m0={clone:bo,merge:vi},y2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends Mr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y2,this.fragmentShader=v2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bo(t.uniforms),this.uniformsGroups=x2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},sl=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=br,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ps=new $,lp=new pe,cp=new pe,Bn=class extends sl{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,lp,cp),e.subVectors(cp,lp)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Za*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ia=-90,ra=1,kc=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bn(ia,ra,t,e);r.layers=this.layers,this.add(r);let s=new Bn(ia,ra,t,e);s.layers=this.layers,this.add(s);let o=new Bn(ia,ra,t,e);o.layers=this.layers,this.add(o);let a=new Bn(ia,ra,t,e);a.layers=this.layers,this.add(a);let c=new Bn(ia,ra,t,e);c.layers=this.layers,this.add(c);let l=new Bn(ia,ra,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===br)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===el)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(e,f),t.setRenderTarget(u,d,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ol=class extends Ei{constructor(t=[],e=yo,i,r,s,o,a,c,l,f){super(t,e,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nc=class extends ir{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new ol(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ze(5,5,5),s=new xi({name:"CubemapFromEquirect",uniforms:bo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:ss});s.uniforms.tEquirect.value=e;let o=new oe(r,s),a=e.minFilter;return e.minFilter===Os&&(e.minFilter=qi),new kc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Pe=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_2={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},al=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ae(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ll=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var up=new $,hp=new Ye,fp=new Ye,b2=new $,dp=new Ee,vc=new $,jh=new Ci,pp=new Ee,Jh=new es,cl=class extends oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=of,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,vc),this.boundingBox.expandByPoint(vc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ci),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,vc),this.boundingSphere.expandByPoint(vc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jh.copy(this.boundingSphere),jh.applyMatrix4(r),t.ray.intersectsSphere(jh)!==!1&&(pp.copy(r).invert(),Jh.copy(t.ray).applyMatrix4(pp),!(this.boundingBox!==null&&Jh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Jh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ye,e=this.geometry.attributes.skinWeight;for(let i=0,r=e.count;i<r;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===of?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===t0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,r=this.geometry;hp.fromBufferAttribute(r.attributes.skinIndex,t),fp.fromBufferAttribute(r.attributes.skinWeight,t),up.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=fp.getComponent(s);if(o!==0){let a=hp.getComponent(s);dp.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(b2.copy(up).applyMatrix4(dp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},fa=class extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}},po=class extends Ei{constructor(t=null,e=1,i=1,r,s,o,a,c,l=Hi,f=Hi,u,d){super(null,o,a,c,l,f,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mp=new Ee,M2=new Ee,ul=class n{constructor(t=[],e=[]){this.uuid=_o(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Ee;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:M2;mp.multiplyMatrices(a,e[s]),mp.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new po(e,t,t,Ii,or);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,r=t.bones.length;i<r;i++){let s=t.bones[i],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new fa),this.bones.push(o),this.boneInverses.push(new Ee().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let r=0,s=e.length;r<s;r++){let o=e[r];t.bones.push(o.uuid);let a=i[r];t.boneInverses.push(a.toArray())}return t}},Us=class extends un{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sa=new Ee,gp=new Ee,_c=[],xp=new li,S2=new Ee,qa=new oe,$a=new Ci,Sr=class extends oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Us(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,S2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sa),xp.copy(t.boundingBox).applyMatrix4(sa),this.boundingBox.union(xp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sa),$a.copy(t.boundingSphere).applyMatrix4(sa),this.boundingSphere.union($a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(i),t.ray.intersectsSphere($a)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,sa),gp.multiplyMatrices(i,sa),qa.matrixWorld=gp,qa.raycast(t,_c);for(let o=0,a=_c.length;o<a;o++){let c=_c[o];c.instanceId=s,c.object=this,e.push(c)}_c.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new po(new Float32Array(r*this.count),r,this.count,xu,or));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qh=new $,w2=new $,T2=new Ce,nr=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Qh.subVectors(i,e).cross(w2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Qh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||T2.getNormalMatrix(t),r=this.coplanarPoint(Qh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},oo=new Ci,A2=new pe(.5,.5),bc=new $,da=class{constructor(t=new nr,e=new nr,i=new nr,r=new nr,s=new nr,o=new nr){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=br,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],u=s[5],d=s[6],h=s[7],g=s[8],v=s[9],p=s[10],m=s[11],E=s[12],A=s[13],x=s[14],M=s[15];if(r[0].setComponents(l-o,h-f,m-g,M-E).normalize(),r[1].setComponents(l+o,h+f,m+g,M+E).normalize(),r[2].setComponents(l+a,h+u,m+v,M+A).normalize(),r[3].setComponents(l-a,h-u,m-v,M-A).normalize(),i)r[4].setComponents(c,d,p,x).normalize(),r[5].setComponents(l-c,h-d,m-p,M-x).normalize();else if(r[4].setComponents(l-c,h-d,m-p,M-x).normalize(),e===br)r[5].setComponents(l+c,h+d,m+p,M+x).normalize();else if(e===el)r[5].setComponents(c,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oo)}intersectsSprite(t){oo.center.set(0,0,0);let e=A2.distanceTo(t.center);return oo.radius=.7071067811865476+e,oo.applyMatrix4(t.matrixWorld),this.intersectsSphere(oo)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(bc.x=r.normal.x>0?t.max.x:t.min.x,bc.y=r.normal.y>0?t.max.y:t.min.y,bc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(bc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ks=class extends Mr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yp=new Ee,ff=new es,Mc=new Ci,Sc=new $,ns=class extends fn{constructor(t=new He,e=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mc.copy(i.boundingSphere),Mc.applyMatrix4(r),Mc.radius+=s,t.ray.intersectsSphere(Mc)===!1)return;yp.copy(r).invert(),ff.copy(t.ray).applyMatrix4(yp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let g=d,v=h;g<v;g++){let p=l.getX(g);Sc.fromBufferAttribute(u,p),vp(Sc,p,c,r,t,e,this)}}else{let d=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let g=d,v=h;g<v;g++)Sc.fromBufferAttribute(u,g),vp(Sc,g,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function vp(n,t,e,i,r,s,o){let a=ff.distanceSqToPoint(n);if(a<e){let c=new $;ff.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yi=class extends Ei{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},hl=class extends Ei{constructor(t,e,i=zs,r,s,o,a=Hi,c=Hi,l,f=la,u=1){if(f!==la&&f!==ga)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ca(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var mo=class n extends He{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new $,f=new pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let h=i+u/e*r;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,c.push(f.x,f.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gn=class n extends He{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let f=[],u=[],d=[],h=[],g=0,v=[],p=i/2,m=0;E(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(h,2));function E(){let x=new $,M=new $,y=0,S=(e-t)/i;for(let T=0;T<=s;T++){let b=[],_=T/s,w=_*(e-t)+t;for(let D=0;D<=r;D++){let F=D/r,B=F*c+a,V=Math.sin(B),I=Math.cos(B);M.x=w*V,M.y=-_*i+p,M.z=w*I,u.push(M.x,M.y,M.z),x.set(V,S,I).normalize(),d.push(x.x,x.y,x.z),h.push(F,1-_),b.push(g++)}v.push(b)}for(let T=0;T<r;T++)for(let b=0;b<s;b++){let _=v[b][T],w=v[b+1][T],D=v[b+1][T+1],F=v[b][T+1];(t>0||b!==0)&&(f.push(_,w,F),y+=3),(e>0||b!==s-1)&&(f.push(w,D,F),y+=3)}l.addGroup(m,y,0),m+=y}function A(x){let M=g,y=new pe,S=new $,T=0,b=x===!0?t:e,_=x===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,p*_,0),d.push(0,_,0),h.push(.5,.5),g++;let w=g;for(let D=0;D<=r;D++){let B=D/r*c+a,V=Math.cos(B),I=Math.sin(B);S.x=b*I,S.y=p*_,S.z=b*V,u.push(S.x,S.y,S.z),d.push(0,_,0),y.x=V*.5+.5,y.y=I*.5*_+.5,h.push(y.x,y.y),g++}for(let D=0;D<r;D++){let F=M+D,B=w+D;x===!0?f.push(B,B+1,F):f.push(B+1,B,F),T+=3}l.addGroup(m,T,x===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},is=class n extends gn{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let f=i[r],d=i[r+1]-f,h=(o-f)/d;return(r+h)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new pe:new $);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,r=[],s=[],o=[],a=new $,c=new Ee;for(let h=0;h<=t;h++){let g=h/t;r[h]=this.getTangentAt(g,new $)}s[0]=new $,o[0]=new $;let l=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ve(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(e===!0){let h=Math.acos(Ve(s[0].dot(s[t]),-1,1));h/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fl=class extends rr{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pe){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*f-h*u+this.aX,l=d*u+h*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fc=class extends fl{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kf(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,u){let d=(o-s)/l-(a-s)/(l+f)+(a-o)/f,h=(a-o)/f-(c-o)/(f+u)+(c-a)/u;d*=f,h*=f,r(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var wc=new $,tf=new kf,ef=new kf,nf=new kf,Ns=class extends rr{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new $){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(wc.subVectors(r[0],r[1]).add(r[0]),l=wc);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(wc.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=wc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),h),v=Math.pow(u.distanceToSquared(d),h),p=Math.pow(d.distanceToSquared(f),h);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),tf.initNonuniformCatmullRom(l.x,u.x,d.x,f.x,g,v,p),ef.initNonuniformCatmullRom(l.y,u.y,d.y,f.y,g,v,p),nf.initNonuniformCatmullRom(l.z,u.z,d.z,f.z,g,v,p)}else this.curveType==="catmullrom"&&(tf.initCatmullRom(l.x,u.x,d.x,f.x,this.tension),ef.initCatmullRom(l.y,u.y,d.y,f.y,this.tension),nf.initCatmullRom(l.z,u.z,d.z,f.z,this.tension));return i.set(tf.calc(c),ef.calc(c),nf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new $().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _p(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function E2(n,t){let e=1-n;return e*e*t}function C2(n,t){return 2*(1-n)*n*t}function R2(n,t){return n*n*t}function ja(n,t,e,i){return E2(n,t)+C2(n,e)+R2(n,i)}function I2(n,t){let e=1-n;return e*e*e*t}function P2(n,t){let e=1-n;return 3*e*e*n*t}function L2(n,t){return 3*(1-n)*n*n*t}function D2(n,t){return n*n*n*t}function Ja(n,t,e,i,r){return I2(n,t)+P2(n,e)+L2(n,i)+D2(n,r)}var Bc=class extends rr{constructor(t=new pe,e=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new pe){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ja(t,r.x,s.x,o.x,a.x),Ja(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oc=class extends rr{constructor(t=new $,e=new $,i=new $,r=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new $){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ja(t,r.x,s.x,o.x,a.x),Ja(t,r.y,s.y,o.y,a.y),Ja(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zc=class extends rr{constructor(t=new pe,e=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pe){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pe){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vc=class extends rr{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gc=class extends rr{constructor(t=new pe,e=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pe){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ja(t,r.x,s.x,o.x),ja(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends rr{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(ja(t,r.x,s.x,o.x),ja(t,r.y,s.y,o.y),ja(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends rr{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pe){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],f=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(_p(a,c.x,l.x,f.x,u.x),_p(a,c.y,l.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new pe().fromArray(r))}return this}},U2=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Ns,CubicBezierCurve:Bc,CubicBezierCurve3:Oc,EllipseCurve:fl,LineCurve:zc,LineCurve3:Vc,QuadraticBezierCurve:Gc,QuadraticBezierCurve3:dl,SplineCurve:Hc});var pl=class n extends He{constructor(t=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Ve(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],f=1/e,u=new $,d=new pe,h=new $,g=new $,v=new $,p=0,m=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:p=t[E+1].x-t[E].x,m=t[E+1].y-t[E].y,h.x=m*1,h.y=-p,h.z=m*0,v.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[E+1].x-t[E].x,m=t[E+1].y-t[E].y,h.x=m*1,h.y=-p,h.z=m*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),c.push(h.x,h.y,h.z),v.copy(g)}for(let E=0;E<=e;E++){let A=i+E*f*r,x=Math.sin(A),M=Math.cos(A);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*x,u.y=t[y].y,u.z=t[y].x*M,o.push(u.x,u.y,u.z),d.x=E/e,d.y=y/(t.length-1),a.push(d.x,d.y);let S=c[3*y+0]*x,T=c[3*y+1],b=c[3*y+0]*M;l.push(S,T,b)}}for(let E=0;E<e;E++)for(let A=0;A<t.length-1;A++){let x=A+E*t.length,M=x,y=x+t.length,S=x+t.length+1,T=x+1;s.push(M,y,T),s.push(S,T,y)}this.setIndex(s),this.setAttribute("position",new we(o,3)),this.setAttribute("uv",new we(a,2)),this.setAttribute("normal",new we(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var yn=class n extends He{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,u=t/a,d=e/c,h=[],g=[],v=[],p=[];for(let m=0;m<f;m++){let E=m*d-o;for(let A=0;A<l;A++){let x=A*u-s;g.push(x,-E,0),v.push(0,0,1),p.push(A/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let E=0;E<a;E++){let A=E+l*m,x=E+l*(m+1),M=E+1+l*(m+1),y=E+1+l*m;h.push(A,x,y),h.push(x,M,y)}this.setIndex(h),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ml=class n extends He{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],f=[],u=t,d=(e-t)/r,h=new $,g=new pe;for(let v=0;v<=r;v++){for(let p=0;p<=i;p++){let m=s+p/i*o;h.x=u*Math.cos(m),h.y=u*Math.sin(m),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,f.push(g.x,g.y)}u+=d}for(let v=0;v<r;v++){let p=v*(i+1);for(let m=0;m<i;m++){let E=m+p,A=E,x=E+i+1,M=E+i+2,y=E+1;a.push(A,x,y),a.push(x,M,y)}}this.setIndex(a),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ci=class n extends He{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],u=new $,d=new $,h=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let E=[],A=m/i,x=0;m===0&&o===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let y=M/e;u.x=-t*Math.cos(r+y*s)*Math.sin(o+A*a),u.y=t*Math.cos(o+A*a),u.z=t*Math.sin(r+y*s)*Math.sin(o+A*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(y+x,1-A),E.push(l++)}f.push(E)}for(let m=0;m<i;m++)for(let E=0;E<e;E++){let A=f[m][E+1],x=f[m][E],M=f[m+1][E],y=f[m+1][E+1];(m!==0||o>0)&&h.push(A,x,y),(m!==i-1||c<Math.PI)&&h.push(x,M,y)}this.setIndex(h),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sr=class n extends He{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],f=new $,u=new $,d=new $;for(let h=0;h<=i;h++)for(let g=0;g<=r;g++){let v=g/r*s,p=h/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=r;g++){let v=(r+1)*h+g-1,p=(r+1)*(h-1)+g-1,m=(r+1)*(h-1)+g,E=(r+1)*h+g;o.push(v,p,E),o.push(p,m,E)}this.setIndex(o),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var gl=class n extends He{constructor(t=new dl(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new $,c=new $,l=new pe,f=new $,u=[],d=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(h,2));function v(){for(let A=0;A<e;A++)p(A);p(s===!1?e:0),E(),m()}function p(A){f=t.getPointAt(A/e,f);let x=o.normals[A],M=o.binormals[A];for(let y=0;y<=r;y++){let S=y/r*Math.PI*2,T=Math.sin(S),b=-Math.cos(S);c.x=b*x.x+T*M.x,c.y=b*x.y+T*M.y,c.z=b*x.z+T*M.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let A=1;A<=e;A++)for(let x=1;x<=r;x++){let M=(r+1)*(A-1)+(x-1),y=(r+1)*A+(x-1),S=(r+1)*A+x,T=(r+1)*(A-1)+x;g.push(M,y,T),g.push(y,S,T)}}function E(){for(let A=0;A<=e;A++)for(let x=0;x<=r;x++)l.x=A/e,l.y=x/r,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new U2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Xe=class extends Mr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $n=class extends Mr{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ae(16777215),this.specular=new ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ri=class extends Mr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wc=class extends Mr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xc=class extends Mr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function k2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var go=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qc=class extends go{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:af,endingEnd:af}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case lf:s=t,a=2*e-i;break;case cf:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lf:o=t,c=2*i-e;break;case cf:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(i-e)/(r-e),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,E=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,A=(-1-h)*p+(1.5+h)*v+.5*g,x=h*p-h*v;for(let M=0;M!==a;++M)s[M]=m*o[f+M]+E*o[l+M]+A*o[c+M]+x*o[u+M];return s}},$c=class extends go{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(i-e)/(r-e),u=1-f;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*f;return s}},Yc=class extends go{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},$i=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tc(e,this.TimeBufferType),this.values=Tc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Tc(t.times,Array),values:Tc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qa:e=this.InterpolantFactoryMethodDiscrete;break;case Pc:e=this.InterpolantFactoryMethodLinear;break;case Ac:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Pc;case this.InterpolantFactoryMethodSmooth:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&k2(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ac,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(r)c=!0;else{let u=a*i,d=u-i,h=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[h+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let h=0;h!==i;++h)e[d+h]=e[u+h]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};$i.prototype.ValueTypeName="";$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=Pc;var Fs=class extends $i{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Qa;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends $i{constructor(t,e,i,r){super(t,e,i,r)}};Zc.prototype.ValueTypeName="color";var Kc=class extends $i{constructor(t,e,i,r){super(t,e,i,r)}};Kc.prototype.ValueTypeName="number";var jc=class extends go{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(r-e),l=t*a;for(let f=l+a;l!==f;l+=4)On.slerpFlat(s,0,o,l-a,o,l,c);return s}},xl=class extends $i{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};xl.prototype.ValueTypeName="quaternion";xl.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends $i{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Qa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends $i{constructor(t,e,i,r){super(t,e,i,r)}};Jc.prototype.ValueTypeName="vector";var Qc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],g=l[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},g0=new Qc,tu=class{constructor(t){this.manager=t!==void 0?t:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};tu.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},yl=class extends xo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rf=new Ee,bp=new $,Mp=new $,vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=wr,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new da,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;bp.setFromMatrixPosition(t.matrixWorld),e.position.copy(bp),Mp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mp),e.updateMatrixWorld(),rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},df=class extends vl{constructor(){super(new Bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=uo*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},_l=class extends xo{constructor(t,e,i=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new df}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Sp=new Ee,Ya=new $,sf=new $,pf=class extends vl{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ya.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ya),sf.copy(i.position),sf.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(sf),i.updateMatrixWorld(),r.makeTranslation(-Ya.x,-Ya.y,-Ya.z),Sp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sp,i.coordinateSystem,i.reversedDepth)}},Yi=class extends xo{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new pf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},bl=class extends sl{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mf=class extends vl{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new mf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var eu=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Nf="\\[\\]\\.:\\/",N2=new RegExp("["+Nf+"]","g"),Ff="[^"+Nf+"]",F2="[^"+Nf.replace("\\.","")+"]",B2=/((?:WC+[\/:])*)/.source.replace("WC",Ff),O2=/(WCOD+)?/.source.replace("WCOD",F2),z2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ff),V2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ff),G2=new RegExp("^"+B2+O2+z2+V2+"$"),H2=["material","materials","bones","map"],gf=class{constructor(t,e,i){let r=i||wn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},wn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N2,"")}static parseTrackName(t){let e=G2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);H2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wn.Composite=gf;wn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wn.prototype.GetterByBindingType=[wn.prototype._getValue_direct,wn.prototype._getValue_array,wn.prototype._getValue_arrayElement,wn.prototype._getValue_toArray];wn.prototype.SetterByBindingTypeAndVersioning=[[wn.prototype._setValue_direct,wn.prototype._setValue_direct_setNeedsUpdate,wn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_array,wn.prototype._setValue_array_setNeedsUpdate,wn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_arrayElement,wn.prototype._setValue_arrayElement_setNeedsUpdate,wn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_fromArray,wn.prototype._setValue_fromArray_setNeedsUpdate,wn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _b=new Float32Array(1);var wp=new Ee,rs=class{constructor(t,e,i=0,r=1/0){this.ray=new es(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wp),this}intersectObject(t,e=!0,i=[]){return xf(t,this,i,e),i.sort(Tp),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)xf(t[r],this,i,e);return i.sort(Tp),i}};function Tp(n,t){return n.distance-t.distance}function xf(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)xf(s[o],t,e,!0)}}function Bf(n,t,e,i){let r=W2(i);switch(e){case Af:return n*t;case xu:return n*t/r.components*r.byteLength;case yu:return n*t/r.components*r.byteLength;case Cf:return n*t*2/r.components*r.byteLength;case vu:return n*t*2/r.components*r.byteLength;case Ef:return n*t*3/r.components*r.byteLength;case Ii:return n*t*4/r.components*r.byteLength;case _u:return n*t*4/r.components*r.byteLength;case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case El:case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mu:case wu:return Math.max(n,16)*Math.max(t,8)/4;case bu:case Su:return Math.max(n,8)*Math.max(t,8)/2;case Tu:case Au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ru:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Du:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ku:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Gu:case Hu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rf:case Wu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xu:case qu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W2(n){switch(n){case wr:case Sf:return{byteLength:1,components:1};case pa:case wf:case Vs:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case zs:case pu:case or:return{byteLength:4,components:1};case Tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function z0(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function j2(n){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,f),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let f=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,f);else{u.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<u.length;h++){let g=u[d],v=u[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let h=0,g=u.length;h<g;h++){let v=u[h];n.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var J2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q2=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rg=`#ifdef USE_AOMAP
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
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,Mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Kg=`struct PhysicalMaterial {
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
}`,jg=`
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ax=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`#include <common>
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
}`,ry=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,sy=`#define DISTANCE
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
}`,oy=`#define DISTANCE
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`uniform float scale;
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
}`,uy=`uniform vec3 diffuse;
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
}`,hy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#define LAMBERT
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
}`,py=`#define LAMBERT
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
}`,my=`#define MATCAP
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
}`,gy=`#define MATCAP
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
}`,xy=`#define NORMAL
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
}`,yy=`#define NORMAL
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
}`,vy=`#define PHONG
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
}`,_y=`#define PHONG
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
}`,by=`#define STANDARD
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
}`,My=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,wy=`#define TOON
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
}`,Ty=`uniform float size;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,Cy=`uniform vec3 color;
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
}`,Ry=`uniform float rotation;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:J2,alphahash_pars_fragment:Q2,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:rg,aomap_pars_fragment:sg,batching_pars_vertex:og,batching_vertex:ag,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:ug,iridescence_fragment:hg,bumpmap_pars_fragment:fg,clipping_planes_fragment:dg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:yg,color_pars_vertex:vg,color_vertex:_g,common:bg,cube_uv_reflection_fragment:Mg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:wg,displacementmap_vertex:Tg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Eg,colorspace_fragment:Cg,colorspace_pars_fragment:Rg,envmap_fragment:Ig,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Lg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ug,fog_vertex:kg,fog_pars_vertex:Ng,fog_fragment:Fg,fog_pars_fragment:Bg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:zg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Hg,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:$g,lights_phong_pars_fragment:Yg,lights_physical_fragment:Zg,lights_physical_pars_fragment:Kg,lights_fragment_begin:jg,lights_fragment_maps:Jg,lights_fragment_end:Qg,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:nx,logdepthbuf_vertex:ix,map_fragment:rx,map_pars_fragment:sx,map_particle_fragment:ox,map_particle_pars_fragment:ax,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphinstance_vertex:ux,morphcolor_vertex:hx,morphnormal_vertex:fx,morphtarget_pars_vertex:dx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:xx,normal_pars_vertex:yx,normal_vertex:vx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:wx,opaque_fragment:Tx,packing:Ax,premultiplied_alpha_fragment:Ex,project_vertex:Cx,dithering_fragment:Rx,dithering_pars_fragment:Ix,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Ux,shadowmap_vertex:kx,shadowmask_pars_fragment:Nx,skinbase_vertex:Fx,skinning_pars_vertex:Bx,skinning_vertex:Ox,skinnormal_vertex:zx,specularmap_fragment:Vx,specularmap_pars_fragment:Gx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Wx,transmission_fragment:Xx,transmission_pars_fragment:qx,uv_pars_fragment:$x,uv_pars_vertex:Yx,uv_vertex:Zx,worldpos_vertex:Kx,background_vert:jx,background_frag:Jx,backgroundCube_vert:Qx,backgroundCube_frag:ty,cube_vert:ey,cube_frag:ny,depth_vert:iy,depth_frag:ry,distanceRGBA_vert:sy,distanceRGBA_frag:oy,equirect_vert:ay,equirect_frag:ly,linedashed_vert:cy,linedashed_frag:uy,meshbasic_vert:hy,meshbasic_frag:fy,meshlambert_vert:dy,meshlambert_frag:py,meshmatcap_vert:my,meshmatcap_frag:gy,meshnormal_vert:xy,meshnormal_frag:yy,meshphong_vert:vy,meshphong_frag:_y,meshphysical_vert:by,meshphysical_frag:My,meshtoon_vert:Sy,meshtoon_frag:wy,points_vert:Ty,points_frag:Ay,shadow_vert:Ey,shadow_frag:Cy,sprite_vert:Ry,sprite_frag:Iy},le={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},Br={basic:{uniforms:vi([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:vi([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ae(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:vi([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:vi([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:vi([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new ae(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:vi([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:vi([le.points,le.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:vi([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:vi([le.common,le.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:vi([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:vi([le.sprite,le.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:vi([le.common,le.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:vi([le.lights,le.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Br.physical={uniforms:vi([Br.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var $u={r:0,b:0,g:0},Mo=new qn,Py=new Ee;function Ly(n,t,e,i,r,s,o){let a=new ae(0),c=s===!0?0:1,l,f,u=null,d=0,h=null;function g(A){let x=A.isScene===!0?A.background:null;return x&&x.isTexture&&(x=(A.backgroundBlurriness>0?e:t).get(x)),x}function v(A){let x=!1,M=g(A);M===null?m(a,c):M&&M.isColor&&(m(M,1),x=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(A,x){let M=g(x);M&&(M.isCubeTexture||M.mapping===Sl)?(f===void 0&&(f=new oe(new Ze(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:bo(Br.backgroundCube.uniforms),vertexShader:Br.backgroundCube.vertexShader,fragmentShader:Br.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(y,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Mo.copy(x.backgroundRotation),Mo.x*=-1,Mo.y*=-1,Mo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mo.y*=-1,Mo.z*=-1),f.material.uniforms.envMap.value=M,f.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Py.makeRotationFromEuler(Mo)),f.material.toneMapped=Je.getTransfer(M.colorSpace)!==cn,(u!==M||d!==M.version||h!==n.toneMapping)&&(f.material.needsUpdate=!0,u=M,d=M.version,h=n.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new oe(new yn(2,2),new xi({name:"BackgroundMaterial",uniforms:bo(Br.background.uniforms),vertexShader:Br.background.vertexShader,fragmentShader:Br.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Je.getTransfer(M.colorSpace)!==cn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function m(A,x){A.getRGB($u,Uf(n)),i.buffers.color.setClear($u.r,$u.g,$u.b,x,o)}function E(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,x=1){a.set(A),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,m(a,c)},render:v,addToRenderList:p,dispose:E}}function Dy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(_,w,D,F,B){let V=!1,I=u(F,D,w);s!==I&&(s=I,l(s.object)),V=h(_,F,D,B),V&&g(_,F,D,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(_,w,D,F),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function f(_){return n.deleteVertexArray(_)}function u(_,w,D){let F=D.wireframe===!0,B=i[_.id];B===void 0&&(B={},i[_.id]=B);let V=B[w.id];V===void 0&&(V={},B[w.id]=V);let I=V[F];return I===void 0&&(I=d(c()),V[F]=I),I}function d(_){let w=[],D=[],F=[];for(let B=0;B<e;B++)w[B]=0,D[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:F,object:_,attributes:{},index:null}}function h(_,w,D,F){let B=s.attributes,V=w.attributes,I=0,N=D.getAttributes();for(let U in N)if(N[U].location>=0){let ot=B[U],Et=V[U];if(Et===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(Et=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(Et=_.instanceColor)),ot===void 0||ot.attribute!==Et||Et&&ot.data!==Et.data)return!0;I++}return s.attributesNum!==I||s.index!==F}function g(_,w,D,F){let B={},V=w.attributes,I=0,N=D.getAttributes();for(let U in N)if(N[U].location>=0){let ot=V[U];ot===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor));let Et={};Et.attribute=ot,ot&&ot.data&&(Et.data=ot.data),B[U]=Et,I++}s.attributes=B,s.attributesNum=I,s.index=F}function v(){let _=s.newAttributes;for(let w=0,D=_.length;w<D;w++)_[w]=0}function p(_){m(_,0)}function m(_,w){let D=s.newAttributes,F=s.enabledAttributes,B=s.attributeDivisors;D[_]=1,F[_]===0&&(n.enableVertexAttribArray(_),F[_]=1),B[_]!==w&&(n.vertexAttribDivisor(_,w),B[_]=w)}function E(){let _=s.newAttributes,w=s.enabledAttributes;for(let D=0,F=w.length;D<F;D++)w[D]!==_[D]&&(n.disableVertexAttribArray(D),w[D]=0)}function A(_,w,D,F,B,V,I){I===!0?n.vertexAttribIPointer(_,w,D,B,V):n.vertexAttribPointer(_,w,D,F,B,V)}function x(_,w,D,F){v();let B=F.attributes,V=D.getAttributes(),I=w.defaultAttributeValues;for(let N in V){let U=V[N];if(U.location>=0){let Q=B[N];if(Q===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){let ot=Q.normalized,Et=Q.itemSize,mt=t.get(Q);if(mt===void 0)continue;let G=mt.buffer,it=mt.type,Y=mt.bytesPerElement,lt=it===n.INT||it===n.UNSIGNED_INT||Q.gpuType===pu;if(Q.isInterleavedBufferAttribute){let tt=Q.data,X=tt.stride,ft=Q.offset;if(tt.isInstancedInterleavedBuffer){for(let O=0;O<U.locationSize;O++)m(U.location+O,tt.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let O=0;O<U.locationSize;O++)p(U.location+O);n.bindBuffer(n.ARRAY_BUFFER,G);for(let O=0;O<U.locationSize;O++)A(U.location+O,Et/U.locationSize,it,ot,X*Y,(ft+Et/U.locationSize*O)*Y,lt)}else{if(Q.isInstancedBufferAttribute){for(let tt=0;tt<U.locationSize;tt++)m(U.location+tt,Q.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let tt=0;tt<U.locationSize;tt++)p(U.location+tt);n.bindBuffer(n.ARRAY_BUFFER,G);for(let tt=0;tt<U.locationSize;tt++)A(U.location+tt,Et/U.locationSize,it,ot,Et*Y,Et/U.locationSize*tt*Y,lt)}}else if(I!==void 0){let ot=I[N];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(U.location,ot);break;case 3:n.vertexAttrib3fv(U.location,ot);break;case 4:n.vertexAttrib4fv(U.location,ot);break;default:n.vertexAttrib1fv(U.location,ot)}}}}E()}function M(){T();for(let _ in i){let w=i[_];for(let D in w){let F=w[D];for(let B in F)f(F[B].object),delete F[B];delete w[D]}delete i[_]}}function y(_){if(i[_.id]===void 0)return;let w=i[_.id];for(let D in w){let F=w[D];for(let B in F)f(F[B].object),delete F[B];delete w[D]}delete i[_.id]}function S(_){for(let w in i){let D=i[w];if(D[_.id]===void 0)continue;let F=D[_.id];for(let B in F)f(F[B].object),delete F[B];delete D[_.id]}}function T(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:p,disableUnusedAttributes:E}}function Uy(n,t,e){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),e.update(f,i,u))}function a(l,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let h=0;for(let g=0;g<u;g++)h+=f[g];e.update(h,i,1)}function c(l,f,u,d){if(u===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],f[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,f,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=f[v]*d[v];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ky(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Ii&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==wr&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==or&&!T)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:A,maxFragmentUniforms:x,vertexTextures:M,maxSamples:y}}function Ny(n){let t=this,e=null,i=0,r=!1,s=!1,o=new nr,a=new Ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||i!==0||r;return r=d,i=u.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=f(u,d,0)},this.setState=function(u,d,h){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!r||g===null||g.length===0||s&&!p)s?f(null):l();else{let E=s?0:i,A=E*4,x=m.clippingState||null;c.value=x,x=f(g,d,A,h);for(let M=0;M!==A;++M)x[M]=e[M];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,d,h,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=h+v*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,x=h;A!==v;++A,x+=4)o.copy(u[A]).applyMatrix4(E,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Fy(n){let t=new WeakMap;function e(o,a){return a===hu?o.mapping=yo:a===fu&&(o.mapping=vo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===hu||a===fu)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Nc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var va=4,x0=[.125,.215,.35,.446,.526,.582],To=20,Of=new bl,y0=new ae,zf=null,Vf=0,Gf=0,Hf=!1,wo=(1+Math.sqrt(5))/2,ya=1/wo,v0=[new $(-wo,ya,0),new $(wo,ya,0),new $(-ya,0,wo),new $(ya,0,wo),new $(0,wo,-ya),new $(0,wo,ya),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],By=new $,Ku=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=By}=s;zf=this._renderer.getRenderTarget(),Vf=this._renderer.getActiveCubeFace(),Gf=this._renderer.getActiveMipmapLevel(),Hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=M0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zf,Vf,Gf),this._renderer.xr.enabled=Hf,t.scissorTest=!1,Yu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yo||t.mapping===vo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zf=this._renderer.getRenderTarget(),Vf=this._renderer.getActiveCubeFace(),Gf=this._renderer.getActiveMipmapLevel(),Hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qi,minFilter:qi,generateMipmaps:!1,type:Vs,format:Ii,colorSpace:Qr,depthBuffer:!1},r=_0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_0(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Oy(s)),this._blurMaterial=zy(s,t,e)}return r}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Of)}_sceneToCubeUV(t,e,i,r,s){let c=new Bn(90,1,e,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(y0),u.toneMapping=as,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new Ue({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),p=new oe(new Ze,v),m=!1,E=t.background;E?E.isColor&&(v.color.copy(E),t.background=null,m=!0):(v.color.copy(y0),m=!0);for(let A=0;A<6;A++){let x=A%3;x===0?(c.up.set(0,l[A],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[A],s.y,s.z)):x===1?(c.up.set(0,0,l[A]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[A],s.z)):(c.up.set(0,l[A],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[A]));let M=this._cubeSize;Yu(r,x*M,A>2?M:0,M,M),u.setRenderTarget(r),m&&u.render(p,c),u.render(t,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=E}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===yo||t.mapping===vo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=M0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=b0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;Yu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Of)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=v0[(r-s-1)%v0.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new oe(this._lodPlanes[r],l),d=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*To-1),v=s/g,p=isFinite(s)?1+Math.floor(f*v):To;p>To&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${To}`);let m=[],E=0;for(let S=0;S<To;++S){let T=S/v,b=Math.exp(-T*T/2);m.push(b),S===0?E+=b:S<p&&(E+=2*b)}for(let S=0;S<m.length;S++)m[S]=m[S]/E;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:A}=this;d.dTheta.value=g,d.mipInt.value=A-i;let x=this._sizeLods[r],M=3*x*(r>A-va?r-A+va:0),y=4*(this._cubeSize-x);Yu(e,M,y,3*x,2*x),c.setRenderTarget(e),c.render(u,Of)}};function Oy(n){let t=[],e=[],i=[],r=n,s=n-va+1+x0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>n-va?c=x0[o-n+va-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,u=1+l,d=[f,f,u,f,u,u,f,f,u,u,f,u],h=6,g=6,v=3,p=2,m=1,E=new Float32Array(v*g*h),A=new Float32Array(p*g*h),x=new Float32Array(m*g*h);for(let y=0;y<h;y++){let S=y%3*2/3-1,T=y>2?0:-1,b=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];E.set(b,v*g*y),A.set(d,p*g*y);let _=[y,y,y,y,y,y];x.set(_,m*g*y)}let M=new He;M.setAttribute("position",new un(E,v)),M.setAttribute("uv",new un(A,p)),M.setAttribute("faceIndex",new un(x,m)),t.push(M),r>va&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _0(n,t,e){let i=new ir(n,t,e);return i.texture.mapping=Sl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yu(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function zy(n,t,e){let i=new Float32Array(To),r=new $(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:To,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Qf(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function b0(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qf(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function M0(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Qf(){return`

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
	`}function Vy(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===hu||c===fu,f=c===yo||c===vo;if(l||f){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ku(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let h=a.image;return l&&h&&h.height>0||f&&h&&r(h)?(e===null&&(e=new Ku(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Gy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&ho("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Hy(n,t,e,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let h=s.get(d);h&&(t.remove(h),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let h in d)t.update(d[h],n.ARRAY_BUFFER)}function l(u){let d=[],h=u.index,g=u.attributes.position,v=0;if(h!==null){let E=h.array;v=h.version;for(let A=0,x=E.length;A<x;A+=3){let M=E[A+0],y=E[A+1],S=E[A+2];d.push(M,y,y,S,S,M)}}else if(g!==void 0){let E=g.array;v=g.version;for(let A=0,x=E.length/3-1;A<x;A+=3){let M=A+0,y=A+1,S=A+2;d.push(M,y,y,S,S,M)}}else return;let p=new(Df(d)?rl:fo)(d,1);p.version=v;let m=s.get(u);m&&t.remove(m),s.set(u,p)}function f(u){let d=s.get(u);if(d){let h=u.index;h!==null&&d.version<h.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function Wy(n,t,e){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,h){n.drawElements(i,h,s,d*o),e.update(h,i,1)}function l(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,d*o,g),e.update(h,i,g))}function f(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=h[m];e.update(p,i,1)}function u(d,h,g,v){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,h[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,h,0,s,d,0,v,0,g);let m=0;for(let E=0;E<g;E++)m+=h[E]*v[E];e.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Xy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function qy(n,t,e){let i=new WeakMap,r=new Ye;function s(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],A=0;h===!0&&(A=1),g===!0&&(A=2),v===!0&&(A=3);let x=a.attributes.position.count*A,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let y=new Float32Array(x*M*4*u),S=new il(y,x,M,u);S.type=or,S.needsUpdate=!0;let T=A*4;for(let _=0;_<u;_++){let w=p[_],D=m[_],F=E[_],B=x*M*4*_;for(let V=0;V<w.count;V++){let I=V*T;h===!0&&(r.fromBufferAttribute(w,V),y[B+I+0]=r.x,y[B+I+1]=r.y,y[B+I+2]=r.z,y[B+I+3]=0),g===!0&&(r.fromBufferAttribute(D,V),y[B+I+4]=r.x,y[B+I+5]=r.y,y[B+I+6]=r.z,y[B+I+7]=0),v===!0&&(r.fromBufferAttribute(F,V),y[B+I+8]=r.x,y[B+I+9]=r.y,y[B+I+10]=r.z,y[B+I+11]=F.itemSize===4?r.w:1)}}d={count:u,texture:S,size:new pe(x,M)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function $y(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}var V0=new Ei,S0=new hl(1,1),G0=new il,H0=new Uc,W0=new ol,w0=[],T0=[],A0=new Float32Array(16),E0=new Float32Array(9),C0=new Float32Array(4);function ba(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=w0[r];if(s===void 0&&(s=new Float32Array(r),w0[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Zn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Kn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qu(n,t){let e=T0[t];e===void 0&&(e=new Int32Array(t),T0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2fv(this.addr,t),Kn(e,t)}}function Ky(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Zn(e,t))return;n.uniform3fv(this.addr,t),Kn(e,t)}}function jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4fv(this.addr,t),Kn(e,t)}}function Jy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Kn(e,t)}else{if(Zn(e,i))return;C0.set(i),n.uniformMatrix2fv(this.addr,!1,C0),Kn(e,i)}}function Qy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Kn(e,t)}else{if(Zn(e,i))return;E0.set(i),n.uniformMatrix3fv(this.addr,!1,E0),Kn(e,i)}}function t3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Kn(e,t)}else{if(Zn(e,i))return;A0.set(i),n.uniformMatrix4fv(this.addr,!1,A0),Kn(e,i)}}function e3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function n3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2iv(this.addr,t),Kn(e,t)}}function i3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Zn(e,t))return;n.uniform3iv(this.addr,t),Kn(e,t)}}function r3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4iv(this.addr,t),Kn(e,t)}}function s3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function o3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2uiv(this.addr,t),Kn(e,t)}}function a3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Zn(e,t))return;n.uniform3uiv(this.addr,t),Kn(e,t)}}function l3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4uiv(this.addr,t),Kn(e,t)}}function c3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(S0.compareFunction=If,s=S0):s=V0,e.setTexture2D(t||s,r)}function u3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||H0,r)}function h3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||W0,r)}function f3(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||G0,r)}function d3(n){switch(n){case 5126:return Yy;case 35664:return Zy;case 35665:return Ky;case 35666:return jy;case 35674:return Jy;case 35675:return Qy;case 35676:return t3;case 5124:case 35670:return e3;case 35667:case 35671:return n3;case 35668:case 35672:return i3;case 35669:case 35673:return r3;case 5125:return s3;case 36294:return o3;case 36295:return a3;case 36296:return l3;case 35678:case 36198:case 36298:case 36306:case 35682:return c3;case 35679:case 36299:case 36307:return u3;case 35680:case 36300:case 36308:case 36293:return h3;case 36289:case 36303:case 36311:case 36292:return f3}}function p3(n,t){n.uniform1fv(this.addr,t)}function m3(n,t){let e=ba(t,this.size,2);n.uniform2fv(this.addr,e)}function g3(n,t){let e=ba(t,this.size,3);n.uniform3fv(this.addr,e)}function x3(n,t){let e=ba(t,this.size,4);n.uniform4fv(this.addr,e)}function y3(n,t){let e=ba(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function v3(n,t){let e=ba(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _3(n,t){let e=ba(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function b3(n,t){n.uniform1iv(this.addr,t)}function M3(n,t){n.uniform2iv(this.addr,t)}function S3(n,t){n.uniform3iv(this.addr,t)}function w3(n,t){n.uniform4iv(this.addr,t)}function T3(n,t){n.uniform1uiv(this.addr,t)}function A3(n,t){n.uniform2uiv(this.addr,t)}function E3(n,t){n.uniform3uiv(this.addr,t)}function C3(n,t){n.uniform4uiv(this.addr,t)}function R3(n,t,e){let i=this.cache,r=t.length,s=Qu(e,r);Zn(i,s)||(n.uniform1iv(this.addr,s),Kn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||V0,s[o])}function I3(n,t,e){let i=this.cache,r=t.length,s=Qu(e,r);Zn(i,s)||(n.uniform1iv(this.addr,s),Kn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||H0,s[o])}function P3(n,t,e){let i=this.cache,r=t.length,s=Qu(e,r);Zn(i,s)||(n.uniform1iv(this.addr,s),Kn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||W0,s[o])}function L3(n,t,e){let i=this.cache,r=t.length,s=Qu(e,r);Zn(i,s)||(n.uniform1iv(this.addr,s),Kn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||G0,s[o])}function D3(n){switch(n){case 5126:return p3;case 35664:return m3;case 35665:return g3;case 35666:return x3;case 35674:return y3;case 35675:return v3;case 35676:return _3;case 5124:case 35670:return b3;case 35667:case 35671:return M3;case 35668:case 35672:return S3;case 35669:case 35673:return w3;case 5125:return T3;case 36294:return A3;case 36295:return E3;case 36296:return C3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return I3;case 35680:case 36300:case 36308:case 36293:return P3;case 36289:case 36303:case 36311:case 36292:return L3}}var Xf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=d3(e.type)}},qf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D3(e.type)}},$f=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Wf=/(\w+)(\])?(\[|\.)?/g;function R0(n,t){n.seq.push(t),n.map[t.id]=t}function U3(n,t,e){let i=n.name,r=i.length;for(Wf.lastIndex=0;;){let s=Wf.exec(i),o=Wf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){R0(e,l===void 0?new Xf(a,n,t):new qf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new $f(a),R0(e,u)),e=u}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);U3(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function I0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var k3=37297,N3=0;function F3(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var P0=new Ce;function B3(n){Je._getMatrix(P0,Je.workingColorSpace,n);let t=`mat3( ${P0.elements.map(e=>e.toFixed(4))} )`;switch(Je.getTransfer(n)){case tl:return[t,"LinearTransferOETF"];case cn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function L0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+F3(n.getShaderSource(t),a)}else return s}function O3(n,t){let e=B3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z3(n,t){let e;switch(t){case Yp:e="Linear";break;case Zp:e="Reinhard";break;case Kp:e="Cineon";break;case uu:e="ACESFilmic";break;case Jp:e="AgX";break;case Qp:e="Neutral";break;case jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zu=new $;function V3(){Je.getLuminanceCoefficients(Zu);let n=Zu.x.toFixed(4),t=Zu.y.toFixed(4),e=Zu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pl).join(`
`)}function H3(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function W3(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Pl(n){return n!==""}function D0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function U0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yf(n){return n.replace(X3,$3)}var q3=new Map;function $3(n,t){let e=Be[t];if(e===void 0){let i=q3.get(t);if(i!==void 0)e=Be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Yf(e)}var Y3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k0(n){return n.replace(Y3,Z3)}function Z3(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function N0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function K3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===nu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fr&&(t="SHADOWMAP_TYPE_VSM"),t}function j3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yo:case vo:t="ENVMAP_TYPE_CUBE";break;case Sl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J3(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case vo:t="ENVMAP_MODE_REFRACTION";break}return t}function Q3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ml:t="ENVMAP_BLENDING_MULTIPLY";break;case qp:t="ENVMAP_BLENDING_MIX";break;case $p:t="ENVMAP_BLENDING_ADD";break}return t}function tv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ev(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=K3(e),l=j3(e),f=J3(e),u=Q3(e),d=tv(e),h=G3(e),g=H3(s),v=r.createProgram(),p,m,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pl).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pl).join(`
`),m.length>0&&(m+=`
`)):(p=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pl).join(`
`),m=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?Be.tonemapping_pars_fragment:"",e.toneMapping!==as?z3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,O3("linearToOutputTexel",e.outputColorSpace),V3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pl).join(`
`)),o=Yf(o),o=D0(o,e),o=U0(o,e),a=Yf(a),a=D0(a,e),a=U0(a,e),o=k0(o),a=k0(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=E+p+o,x=E+m+a,M=I0(r,r.VERTEX_SHADER,A),y=I0(r,r.FRAGMENT_SHADER,x);r.attachShader(v,M),r.attachShader(v,y),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(w){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(v)||"",F=r.getShaderInfoLog(M)||"",B=r.getShaderInfoLog(y)||"",V=D.trim(),I=F.trim(),N=B.trim(),U=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,M,y);else{let ot=L0(r,M,"vertex"),Et=L0(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+V+`
`+ot+`
`+Et)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(I===""||N==="")&&(Q=!1);Q&&(w.diagnostics={runnable:U,programLog:V,vertexShader:{log:I,prefix:p},fragmentShader:{log:N,prefix:m}})}r.deleteShader(M),r.deleteShader(y),T=new _a(r,v),b=W3(r,v)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,k3)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N3++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=y,this}var nv=0,Zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Kf(t),e.set(t,i)),i}},Kf=class{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}};function iv(n,t,e,i,r,s,o){let a=new ua,c=new Zf,l=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,_,w,D,F){let B=D.fog,V=F.geometry,I=b.isMeshStandardMaterial?D.environment:null,N=(b.isMeshStandardMaterial?e:t).get(b.envMap||I),U=N&&N.mapping===Sl?N.image.height:null,Q=g[b.type];b.precision!==null&&(h=r.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Et=ot!==void 0?ot.length:0,mt=0;V.morphAttributes.position!==void 0&&(mt=1),V.morphAttributes.normal!==void 0&&(mt=2),V.morphAttributes.color!==void 0&&(mt=3);let G,it,Y,lt;if(Q){let xe=Br[Q];G=xe.vertexShader,it=xe.fragmentShader}else G=b.vertexShader,it=b.fragmentShader,c.update(b),Y=c.getVertexShaderID(b),lt=c.getFragmentShaderID(b);let tt=n.getRenderTarget(),X=n.state.buffers.depth.getReversed(),ft=F.isInstancedMesh===!0,O=F.isBatchedMesh===!0,Kt=!!b.map,Nt=!!b.matcap,K=!!N,At=!!b.aoMap,dt=!!b.lightMap,bt=!!b.bumpMap,st=!!b.normalMap,Tt=!!b.displacementMap,pt=!!b.emissiveMap,Gt=!!b.metalnessMap,ie=!!b.roughnessMap,ye=b.anisotropy>0,H=b.clearcoat>0,L=b.dispersion>0,nt=b.iridescence>0,Rt=b.sheen>0,It=b.transmission>0,Z=ye&&!!b.anisotropyMap,Yt=H&&!!b.clearcoatMap,Pt=H&&!!b.clearcoatNormalMap,qt=H&&!!b.clearcoatRoughnessMap,$t=nt&&!!b.iridescenceMap,Ft=nt&&!!b.iridescenceThicknessMap,Jt=Rt&&!!b.sheenColorMap,de=Rt&&!!b.sheenRoughnessMap,se=!!b.specularMap,Vt=!!b.specularColorMap,ct=!!b.specularIntensityMap,W=It&&!!b.transmissionMap,Mt=It&&!!b.thicknessMap,Ct=!!b.gradientMap,Ot=!!b.alphaMap,Ut=b.alphaTest>0,xt=!!b.alphaHash,te=!!b.extensions,Wt=as;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Wt=n.toneMapping);let ue={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:G,fragmentShader:it,defines:b.defines,customVertexShaderID:Y,customFragmentShaderID:lt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:O,batchingColor:O&&F._colorsTexture!==null,instancing:ft,instancingColor:ft&&F.instanceColor!==null,instancingMorph:ft&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Qr,alphaToCoverage:!!b.alphaToCoverage,map:Kt,matcap:Nt,envMap:K,envMapMode:K&&N.mapping,envMapCubeUVHeight:U,aoMap:At,lightMap:dt,bumpMap:bt,normalMap:st,displacementMap:d&&Tt,emissiveMap:pt,normalMapObjectSpace:st&&b.normalMapType===r0,normalMapTangentSpace:st&&b.normalMapType===Il,metalnessMap:Gt,roughnessMap:ie,anisotropy:ye,anisotropyMap:Z,clearcoat:H,clearcoatMap:Yt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:qt,dispersion:L,iridescence:nt,iridescenceMap:$t,iridescenceThicknessMap:Ft,sheen:Rt,sheenColorMap:Jt,sheenRoughnessMap:de,specularMap:se,specularColorMap:Vt,specularIntensityMap:ct,transmission:It,transmissionMap:W,thicknessMap:Mt,gradientMap:Ct,opaque:b.transparent===!1&&b.blending===lo&&b.alphaToCoverage===!1,alphaMap:Ot,alphaTest:Ut,alphaHash:xt,combine:b.combine,mapUv:Kt&&v(b.map.channel),aoMapUv:At&&v(b.aoMap.channel),lightMapUv:dt&&v(b.lightMap.channel),bumpMapUv:bt&&v(b.bumpMap.channel),normalMapUv:st&&v(b.normalMap.channel),displacementMapUv:Tt&&v(b.displacementMap.channel),emissiveMapUv:pt&&v(b.emissiveMap.channel),metalnessMapUv:Gt&&v(b.metalnessMap.channel),roughnessMapUv:ie&&v(b.roughnessMap.channel),anisotropyMapUv:Z&&v(b.anisotropyMap.channel),clearcoatMapUv:Yt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:de&&v(b.sheenRoughnessMap.channel),specularMapUv:se&&v(b.specularMap.channel),specularColorMapUv:Vt&&v(b.specularColorMap.channel),specularIntensityMapUv:ct&&v(b.specularIntensityMap.channel),transmissionMapUv:W&&v(b.transmissionMap.channel),thicknessMapUv:Mt&&v(b.thicknessMap.channel),alphaMapUv:Ot&&v(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(st||ye),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Kt||Ot),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:X,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:mt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Kt&&b.map.isVideoTexture===!0&&Je.getTransfer(b.map.colorSpace)===cn,decodeVideoTextureEmissive:pt&&b.emissiveMap.isVideoTexture===!0&&Je.getTransfer(b.emissiveMap.colorSpace)===cn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===An,flipSided:b.side===Yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:te&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&b.extensions.multiDraw===!0||O)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function m(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let w in b.defines)_.push(w),_.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(E(_,b),A(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function E(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function A(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let _=g[b.type],w;if(_){let D=Br[_];w=m0.clone(D.uniforms)}else w=b.uniforms;return w}function M(b,_){let w;for(let D=0,F=f.length;D<F;D++){let B=f[D];if(B.cacheKey===_){w=B,++w.usedTimes;break}}return w===void 0&&(w=new ev(n,_,b,s),f.push(w)),w}function y(b){if(--b.usedTimes===0){let _=f.indexOf(b);f[_]=f[f.length-1],f.pop(),b.destroy()}}function S(b){c.remove(b)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:f,dispose:T}}function rv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function sv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function F0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function B0(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,d,h,g,v,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:h,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=h,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,d,h,g,v,p){let m=o(u,d,h,g,v,p);h.transmission>0?i.push(m):h.transparent===!0?r.push(m):e.push(m)}function c(u,d,h,g,v,p){let m=o(u,d,h,g,v,p);h.transmission>0?i.unshift(m):h.transparent===!0?r.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||sv),i.length>1&&i.sort(d||F0),r.length>1&&r.sort(d||F0)}function f(){for(let u=t,d=n.length;u<d;u++){let h=n[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function ov(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new B0,n.set(i,[o])):r>=s.length?(o=new B0,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function av(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new ae};break;case"SpotLight":e={position:new $,direction:new $,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function lv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var cv=0;function uv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function hv(n){let t=new av,e=lv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new $);let r=new $,s=new Ee,o=new Ee;function a(l){let f=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,g=0,v=0,p=0,m=0,E=0,A=0,x=0,M=0,y=0,S=0;l.sort(uv);for(let b=0,_=l.length;b<_;b++){let w=l[b],D=w.color,F=w.intensity,B=w.distance,V=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)f+=D.r*F,u+=D.g*F,d+=D.b*F;else if(w.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(w.sh.coefficients[I],F);S++}else if(w.isDirectionalLight){let I=t.get(w);if(I.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let N=w.shadow,U=e.get(w);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,i.directionalShadow[h]=U,i.directionalShadowMap[h]=V,i.directionalShadowMatrix[h]=w.shadow.matrix,E++}i.directional[h]=I,h++}else if(w.isSpotLight){let I=t.get(w);I.position.setFromMatrixPosition(w.matrixWorld),I.color.copy(D).multiplyScalar(F),I.distance=B,I.coneCos=Math.cos(w.angle),I.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),I.decay=w.decay,i.spot[v]=I;let N=w.shadow;if(w.map&&(i.spotLightMap[M]=w.map,M++,N.updateMatrices(w),w.castShadow&&y++),i.spotLightMatrix[v]=N.matrix,w.castShadow){let U=e.get(w);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=V,x++}v++}else if(w.isRectAreaLight){let I=t.get(w);I.color.copy(D).multiplyScalar(F),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),i.rectArea[p]=I,p++}else if(w.isPointLight){let I=t.get(w);if(I.color.copy(w.color).multiplyScalar(w.intensity),I.distance=w.distance,I.decay=w.decay,w.castShadow){let N=w.shadow,U=e.get(w);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,U.shadowCameraNear=N.camera.near,U.shadowCameraFar=N.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=w.shadow.matrix,A++}i.point[g]=I,g++}else if(w.isHemisphereLight){let I=t.get(w);I.skyColor.copy(w.color).multiplyScalar(F),I.groundColor.copy(w.groundColor).multiplyScalar(F),i.hemi[m]=I,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==h||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==p||T.hemiLength!==m||T.numDirectionalShadows!==E||T.numPointShadows!==A||T.numSpotShadows!==x||T.numSpotMaps!==M||T.numLightProbes!==S)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=x+M-y,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=S,T.directionalLength=h,T.pointLength=g,T.spotLength=v,T.rectAreaLength=p,T.hemiLength=m,T.numDirectionalShadows=E,T.numPointShadows=A,T.numSpotShadows=x,T.numSpotMaps=M,T.numLightProbes=S,i.version=cv++)}function c(l,f){let u=0,d=0,h=0,g=0,v=0,p=f.matrixWorldInverse;for(let m=0,E=l.length;m<E;m++){let A=l[m];if(A.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),u++}else if(A.isSpotLight){let x=i.spot[h];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),h++}else if(A.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(A.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(A.width*.5,0,0),x.halfHeight.set(0,A.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(A.matrixWorld),x.position.applyMatrix4(p),d++}else if(A.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(A.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function O0(n){let t=new hv(n),e=[],i=[];function r(f){l.camera=f,e.length=0,i.length=0}function s(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function fv(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new O0(n),t.set(r,[a])):s>=o.length?(a=new O0(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
}`;function mv(n,t,e){let i=new da,r=new pe,s=new pe,o=new Ye,a=new Wc({depthPacking:i0}),c=new Xc,l={},f=e.maxTextureSize,u={[Jr]:Yn,[Yn]:Jr,[An]:An},d=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:dv,fragmentShader:pv}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new oe(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vf;let m=this.type;this.render=function(y,S,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;let b=n.getRenderTarget(),_=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ss),D.buffers.depth.getReversed()?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=m!==Fr&&this.type===Fr,B=m===Fr&&this.type!==Fr;for(let V=0,I=y.length;V<I;V++){let N=y[V],U=N.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let Q=U.getFrameExtents();if(r.multiply(Q),s.copy(U.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Q.x),r.x=s.x*Q.x,U.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Q.y),r.y=s.y*Q.y,U.mapSize.y=s.y)),U.map===null||F===!0||B===!0){let Et=this.type!==Fr?{minFilter:Hi,magFilter:Hi}:{};U.map!==null&&U.map.dispose(),U.map=new ir(r.x,r.y,Et),U.map.texture.name=N.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let ot=U.getViewportCount();for(let Et=0;Et<ot;Et++){let mt=U.getViewport(Et);o.set(s.x*mt.x,s.y*mt.y,s.x*mt.z,s.y*mt.w),D.viewport(o),U.updateMatrices(N,Et),i=U.getFrustum(),x(S,T,U.camera,N,this.type)}U.isPointLightShadow!==!0&&this.type===Fr&&E(U,T),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(b,_,w)};function E(y,S){let T=t.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new ir(r.x,r.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(S,null,T,d,v,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(S,null,T,h,v,null)}function A(y,S,T,b){let _=null,w=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(w!==void 0)_=w;else if(_=T.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=_.uuid,F=S.uuid,B=l[D];B===void 0&&(B={},l[D]=B);let V=B[F];V===void 0&&(V=_.clone(),B[F]=V,S.addEventListener("dispose",M)),_=V}if(_.visible=S.visible,_.wireframe=S.wireframe,b===Fr?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=n.properties.get(_);D.light=T}return _}function x(y,S,T,b,_){if(y.visible===!1)return;if(y.layers.test(S.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&_===Fr)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let F=t.update(y),B=y.material;if(Array.isArray(B)){let V=F.groups;for(let I=0,N=V.length;I<N;I++){let U=V[I],Q=B[U.materialIndex];if(Q&&Q.visible){let ot=A(y,Q,b,_);y.onBeforeShadow(n,y,S,T,F,ot,U),n.renderBufferDirect(T,null,F,ot,y,U),y.onAfterShadow(n,y,S,T,F,ot,U)}}}else if(B.visible){let V=A(y,B,b,_);y.onBeforeShadow(n,y,S,T,F,V,null),n.renderBufferDirect(T,null,F,V,y,null),y.onAfterShadow(n,y,S,T,F,V,null)}}let D=y.children;for(let F=0,B=D.length;F<B;F++)x(D[F],S,T,b,_)}function M(y){y.target.removeEventListener("dispose",M);for(let T in l){let b=l[T],_=y.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var gv={[iu]:ru,[su]:lu,[ou]:cu,[co]:au,[ru]:iu,[lu]:su,[cu]:ou,[au]:co};function xv(n,t){function e(){let W=!1,Mt=new Ye,Ct=null,Ot=new Ye(0,0,0,0);return{setMask:function(Ut){Ct!==Ut&&!W&&(n.colorMask(Ut,Ut,Ut,Ut),Ct=Ut)},setLocked:function(Ut){W=Ut},setClear:function(Ut,xt,te,Wt,ue){ue===!0&&(Ut*=Wt,xt*=Wt,te*=Wt),Mt.set(Ut,xt,te,Wt),Ot.equals(Mt)===!1&&(n.clearColor(Ut,xt,te,Wt),Ot.copy(Mt))},reset:function(){W=!1,Ct=null,Ot.set(-1,0,0,0)}}}function i(){let W=!1,Mt=!1,Ct=null,Ot=null,Ut=null;return{setReversed:function(xt){if(Mt!==xt){let te=t.get("EXT_clip_control");xt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Mt=xt;let Wt=Ut;Ut=null,this.setClear(Wt)}},getReversed:function(){return Mt},setTest:function(xt){xt?tt(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(xt){Ct!==xt&&!W&&(n.depthMask(xt),Ct=xt)},setFunc:function(xt){if(Mt&&(xt=gv[xt]),Ot!==xt){switch(xt){case iu:n.depthFunc(n.NEVER);break;case ru:n.depthFunc(n.ALWAYS);break;case su:n.depthFunc(n.LESS);break;case co:n.depthFunc(n.LEQUAL);break;case ou:n.depthFunc(n.EQUAL);break;case au:n.depthFunc(n.GEQUAL);break;case lu:n.depthFunc(n.GREATER);break;case cu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ot=xt}},setLocked:function(xt){W=xt},setClear:function(xt){Ut!==xt&&(Mt&&(xt=1-xt),n.clearDepth(xt),Ut=xt)},reset:function(){W=!1,Ct=null,Ot=null,Ut=null,Mt=!1}}}function r(){let W=!1,Mt=null,Ct=null,Ot=null,Ut=null,xt=null,te=null,Wt=null,ue=null;return{setTest:function(xe){W||(xe?tt(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(xe){Mt!==xe&&!W&&(n.stencilMask(xe),Mt=xe)},setFunc:function(xe,Le,We){(Ct!==xe||Ot!==Le||Ut!==We)&&(n.stencilFunc(xe,Le,We),Ct=xe,Ot=Le,Ut=We)},setOp:function(xe,Le,We){(xt!==xe||te!==Le||Wt!==We)&&(n.stencilOp(xe,Le,We),xt=xe,te=Le,Wt=We)},setLocked:function(xe){W=xe},setClear:function(xe){ue!==xe&&(n.clearStencil(xe),ue=xe)},reset:function(){W=!1,Mt=null,Ct=null,Ot=null,Ut=null,xt=null,te=null,Wt=null,ue=null}}}let s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap,f={},u={},d=new WeakMap,h=[],g=null,v=!1,p=null,m=null,E=null,A=null,x=null,M=null,y=null,S=new ae(0,0,0),T=0,b=!1,_=null,w=null,D=null,F=null,B=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,N=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=N>=1):U.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=N>=2);let Q=null,ot={},Et=n.getParameter(n.SCISSOR_BOX),mt=n.getParameter(n.VIEWPORT),G=new Ye().fromArray(Et),it=new Ye().fromArray(mt);function Y(W,Mt,Ct,Ot){let Ut=new Uint8Array(4),xt=n.createTexture();n.bindTexture(W,xt),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<Ct;te++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,Ot,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(Mt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return xt}let lt={};lt[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),lt[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),lt[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(co),bt(!1),st(yf),tt(n.CULL_FACE),At(ss);function tt(W){f[W]!==!0&&(n.enable(W),f[W]=!0)}function X(W){f[W]!==!1&&(n.disable(W),f[W]=!1)}function ft(W,Mt){return u[W]!==Mt?(n.bindFramebuffer(W,Mt),u[W]=Mt,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Mt),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function O(W,Mt){let Ct=h,Ot=!1;if(W){Ct=d.get(Mt),Ct===void 0&&(Ct=[],d.set(Mt,Ct));let Ut=W.textures;if(Ct.length!==Ut.length||Ct[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,te=Ut.length;xt<te;xt++)Ct[xt]=n.COLOR_ATTACHMENT0+xt;Ct.length=Ut.length,Ot=!0}}else Ct[0]!==n.BACK&&(Ct[0]=n.BACK,Ot=!0);Ot&&n.drawBuffers(Ct)}function Kt(W){return g!==W?(n.useProgram(W),g=W,!0):!1}let Nt={[Ds]:n.FUNC_ADD,[Rp]:n.FUNC_SUBTRACT,[Ip]:n.FUNC_REVERSE_SUBTRACT};Nt[Pp]=n.MIN,Nt[Lp]=n.MAX;let K={[Dp]:n.ZERO,[Up]:n.ONE,[kp]:n.SRC_COLOR,[Ec]:n.SRC_ALPHA,[Vp]:n.SRC_ALPHA_SATURATE,[Op]:n.DST_COLOR,[Fp]:n.DST_ALPHA,[Np]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[zp]:n.ONE_MINUS_DST_COLOR,[Bp]:n.ONE_MINUS_DST_ALPHA,[Gp]:n.CONSTANT_COLOR,[Hp]:n.ONE_MINUS_CONSTANT_COLOR,[Wp]:n.CONSTANT_ALPHA,[Xp]:n.ONE_MINUS_CONSTANT_ALPHA};function At(W,Mt,Ct,Ot,Ut,xt,te,Wt,ue,xe){if(W===ss){v===!0&&(X(n.BLEND),v=!1);return}if(v===!1&&(tt(n.BLEND),v=!0),W!==Cp){if(W!==p||xe!==b){if((m!==Ds||x!==Ds)&&(n.blendEquation(n.FUNC_ADD),m=Ds,x=Ds),xe)switch(W){case lo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case os:n.blendFunc(n.ONE,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case lo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _f:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}E=null,A=null,M=null,y=null,S.set(0,0,0),T=0,p=W,b=xe}return}Ut=Ut||Mt,xt=xt||Ct,te=te||Ot,(Mt!==m||Ut!==x)&&(n.blendEquationSeparate(Nt[Mt],Nt[Ut]),m=Mt,x=Ut),(Ct!==E||Ot!==A||xt!==M||te!==y)&&(n.blendFuncSeparate(K[Ct],K[Ot],K[xt],K[te]),E=Ct,A=Ot,M=xt,y=te),(Wt.equals(S)===!1||ue!==T)&&(n.blendColor(Wt.r,Wt.g,Wt.b,ue),S.copy(Wt),T=ue),p=W,b=!1}function dt(W,Mt){W.side===An?X(n.CULL_FACE):tt(n.CULL_FACE);let Ct=W.side===Yn;Mt&&(Ct=!Ct),bt(Ct),W.blending===lo&&W.transparent===!1?At(ss):At(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let Ot=W.stencilWrite;a.setTest(Ot),Ot&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),pt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(W){_!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),_=W)}function st(W){W!==Ap?(tt(n.CULL_FACE),W!==w&&(W===yf?n.cullFace(n.BACK):W===Ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),w=W}function Tt(W){W!==D&&(I&&n.lineWidth(W),D=W)}function pt(W,Mt,Ct){W?(tt(n.POLYGON_OFFSET_FILL),(F!==Mt||B!==Ct)&&(n.polygonOffset(Mt,Ct),F=Mt,B=Ct)):X(n.POLYGON_OFFSET_FILL)}function Gt(W){W?tt(n.SCISSOR_TEST):X(n.SCISSOR_TEST)}function ie(W){W===void 0&&(W=n.TEXTURE0+V-1),Q!==W&&(n.activeTexture(W),Q=W)}function ye(W,Mt,Ct){Ct===void 0&&(Q===null?Ct=n.TEXTURE0+V-1:Ct=Q);let Ot=ot[Ct];Ot===void 0&&(Ot={type:void 0,texture:void 0},ot[Ct]=Ot),(Ot.type!==W||Ot.texture!==Mt)&&(Q!==Ct&&(n.activeTexture(Ct),Q=Ct),n.bindTexture(W,Mt||lt[W]),Ot.type=W,Ot.texture=Mt)}function H(){let W=ot[Q];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function L(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $t(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ft(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Jt(W){G.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),G.copy(W))}function de(W){it.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),it.copy(W))}function se(W,Mt){let Ct=l.get(Mt);Ct===void 0&&(Ct=new WeakMap,l.set(Mt,Ct));let Ot=Ct.get(W);Ot===void 0&&(Ot=n.getUniformBlockIndex(Mt,W.name),Ct.set(W,Ot))}function Vt(W,Mt){let Ot=l.get(Mt).get(W);c.get(Mt)!==Ot&&(n.uniformBlockBinding(Mt,Ot,W.__bindingPointIndex),c.set(Mt,Ot))}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},Q=null,ot={},u={},d=new WeakMap,h=[],g=null,v=!1,p=null,m=null,E=null,A=null,x=null,M=null,y=null,S=new ae(0,0,0),T=0,b=!1,_=null,w=null,D=null,F=null,B=null,G.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:X,bindFramebuffer:ft,drawBuffers:O,useProgram:Kt,setBlending:At,setMaterial:dt,setFlipSided:bt,setCullFace:st,setLineWidth:Tt,setPolygonOffset:pt,setScissorTest:Gt,activeTexture:ie,bindTexture:ye,unbindTexture:H,compressedTexImage2D:L,compressedTexImage3D:nt,texImage2D:$t,texImage3D:Ft,updateUBOMapping:se,uniformBlockBinding:Vt,texStorage2D:Pt,texStorage3D:qt,texSubImage2D:Rt,texSubImage3D:It,compressedTexSubImage2D:Z,compressedTexSubImage3D:Yt,scissor:Jt,viewport:de,reset:ct}}function yv(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,f=new WeakMap,u,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,L){return h?new OffscreenCanvas(H,L):nl("canvas")}function v(H,L,nt){let Rt=1,It=ye(H);if((It.width>nt||It.height>nt)&&(Rt=nt/Math.max(It.width,It.height)),Rt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Z=Math.floor(Rt*It.width),Yt=Math.floor(Rt*It.height);u===void 0&&(u=g(Z,Yt));let Pt=L?g(Z,Yt):u;return Pt.width=Z,Pt.height=Yt,Pt.getContext("2d").drawImage(H,0,0,Z,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+It.width+"x"+It.height+") to ("+Z+"x"+Yt+")."),Pt}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+It.width+"x"+It.height+")."),H;return H}function p(H){return H.generateMipmaps}function m(H){n.generateMipmap(H)}function E(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(H,L,nt,Rt,It=!1){if(H!==null){if(n[H]!==void 0)return n[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Z=L;if(L===n.RED&&(nt===n.FLOAT&&(Z=n.R32F),nt===n.HALF_FLOAT&&(Z=n.R16F),nt===n.UNSIGNED_BYTE&&(Z=n.R8)),L===n.RED_INTEGER&&(nt===n.UNSIGNED_BYTE&&(Z=n.R8UI),nt===n.UNSIGNED_SHORT&&(Z=n.R16UI),nt===n.UNSIGNED_INT&&(Z=n.R32UI),nt===n.BYTE&&(Z=n.R8I),nt===n.SHORT&&(Z=n.R16I),nt===n.INT&&(Z=n.R32I)),L===n.RG&&(nt===n.FLOAT&&(Z=n.RG32F),nt===n.HALF_FLOAT&&(Z=n.RG16F),nt===n.UNSIGNED_BYTE&&(Z=n.RG8)),L===n.RG_INTEGER&&(nt===n.UNSIGNED_BYTE&&(Z=n.RG8UI),nt===n.UNSIGNED_SHORT&&(Z=n.RG16UI),nt===n.UNSIGNED_INT&&(Z=n.RG32UI),nt===n.BYTE&&(Z=n.RG8I),nt===n.SHORT&&(Z=n.RG16I),nt===n.INT&&(Z=n.RG32I)),L===n.RGB_INTEGER&&(nt===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),nt===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),nt===n.UNSIGNED_INT&&(Z=n.RGB32UI),nt===n.BYTE&&(Z=n.RGB8I),nt===n.SHORT&&(Z=n.RGB16I),nt===n.INT&&(Z=n.RGB32I)),L===n.RGBA_INTEGER&&(nt===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),nt===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),nt===n.UNSIGNED_INT&&(Z=n.RGBA32UI),nt===n.BYTE&&(Z=n.RGBA8I),nt===n.SHORT&&(Z=n.RGBA16I),nt===n.INT&&(Z=n.RGBA32I)),L===n.RGB&&nt===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),L===n.RGBA){let Yt=It?tl:Je.getTransfer(Rt);nt===n.FLOAT&&(Z=n.RGBA32F),nt===n.HALF_FLOAT&&(Z=n.RGBA16F),nt===n.UNSIGNED_BYTE&&(Z=Yt===cn?n.SRGB8_ALPHA8:n.RGBA8),nt===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),nt===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(H,L){let nt;return H?L===null||L===zs||L===ma?nt=n.DEPTH24_STENCIL8:L===or?nt=n.DEPTH32F_STENCIL8:L===pa&&(nt=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===zs||L===ma?nt=n.DEPTH_COMPONENT24:L===or?nt=n.DEPTH_COMPONENT32F:L===pa&&(nt=n.DEPTH_COMPONENT16),nt}function M(H,L){return p(H)===!0||H.isFramebufferTexture&&H.minFilter!==Hi&&H.minFilter!==qi?Math.log2(Math.max(L.width,L.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?L.mipmaps.length:1}function y(H){let L=H.target;L.removeEventListener("dispose",y),T(L),L.isVideoTexture&&f.delete(L)}function S(H){let L=H.target;L.removeEventListener("dispose",S),_(L)}function T(H){let L=i.get(H);if(L.__webglInit===void 0)return;let nt=H.source,Rt=d.get(nt);if(Rt){let It=Rt[L.__cacheKey];It.usedTimes--,It.usedTimes===0&&b(H),Object.keys(Rt).length===0&&d.delete(nt)}i.remove(H)}function b(H){let L=i.get(H);n.deleteTexture(L.__webglTexture);let nt=H.source,Rt=d.get(nt);delete Rt[L.__cacheKey],o.memory.textures--}function _(H){let L=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let Rt=0;Rt<6;Rt++){if(Array.isArray(L.__webglFramebuffer[Rt]))for(let It=0;It<L.__webglFramebuffer[Rt].length;It++)n.deleteFramebuffer(L.__webglFramebuffer[Rt][It]);else n.deleteFramebuffer(L.__webglFramebuffer[Rt]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[Rt])}else{if(Array.isArray(L.__webglFramebuffer))for(let Rt=0;Rt<L.__webglFramebuffer.length;Rt++)n.deleteFramebuffer(L.__webglFramebuffer[Rt]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Rt=0;Rt<L.__webglColorRenderbuffer.length;Rt++)L.__webglColorRenderbuffer[Rt]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[Rt]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let nt=H.textures;for(let Rt=0,It=nt.length;Rt<It;Rt++){let Z=i.get(nt[Rt]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(nt[Rt])}i.remove(H)}let w=0;function D(){w=0}function F(){let H=w;return H>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+r.maxTextures),w+=1,H}function B(H){let L=[];return L.push(H.wrapS),L.push(H.wrapT),L.push(H.wrapR||0),L.push(H.magFilter),L.push(H.minFilter),L.push(H.anisotropy),L.push(H.internalFormat),L.push(H.format),L.push(H.type),L.push(H.generateMipmaps),L.push(H.premultiplyAlpha),L.push(H.flipY),L.push(H.unpackAlignment),L.push(H.colorSpace),L.join()}function V(H,L){let nt=i.get(H);if(H.isVideoTexture&&Gt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&nt.__version!==H.version){let Rt=H.image;if(Rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(nt,H,L);return}}else H.isExternalTexture&&(nt.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture,n.TEXTURE0+L)}function I(H,L){let nt=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&nt.__version!==H.version){lt(nt,H,L);return}e.bindTexture(n.TEXTURE_2D_ARRAY,nt.__webglTexture,n.TEXTURE0+L)}function N(H,L){let nt=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&nt.__version!==H.version){lt(nt,H,L);return}e.bindTexture(n.TEXTURE_3D,nt.__webglTexture,n.TEXTURE0+L)}function U(H,L){let nt=i.get(H);if(H.version>0&&nt.__version!==H.version){tt(nt,H,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+L)}let Q={[Rc]:n.REPEAT,[Ls]:n.CLAMP_TO_EDGE,[Ic]:n.MIRRORED_REPEAT},ot={[Hi]:n.NEAREST,[e0]:n.NEAREST_MIPMAP_NEAREST,[wl]:n.NEAREST_MIPMAP_LINEAR,[qi]:n.LINEAR,[du]:n.LINEAR_MIPMAP_NEAREST,[Os]:n.LINEAR_MIPMAP_LINEAR},Et={[s0]:n.NEVER,[h0]:n.ALWAYS,[o0]:n.LESS,[If]:n.LEQUAL,[a0]:n.EQUAL,[u0]:n.GEQUAL,[l0]:n.GREATER,[c0]:n.NOTEQUAL};function mt(H,L){if(L.type===or&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===qi||L.magFilter===du||L.magFilter===wl||L.magFilter===Os||L.minFilter===qi||L.minFilter===du||L.minFilter===wl||L.minFilter===Os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,Q[L.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,Q[L.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,Q[L.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,ot[L.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,ot[L.minFilter]),L.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,Et[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Hi||L.minFilter!==wl&&L.minFilter!==Os||L.type===or&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function G(H,L){let nt=!1;H.__webglInit===void 0&&(H.__webglInit=!0,L.addEventListener("dispose",y));let Rt=L.source,It=d.get(Rt);It===void 0&&(It={},d.set(Rt,It));let Z=B(L);if(Z!==H.__cacheKey){It[Z]===void 0&&(It[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),It[Z].usedTimes++;let Yt=It[H.__cacheKey];Yt!==void 0&&(It[H.__cacheKey].usedTimes--,Yt.usedTimes===0&&b(L)),H.__cacheKey=Z,H.__webglTexture=It[Z].texture}return nt}function it(H,L,nt){return Math.floor(Math.floor(H/nt)/L)}function Y(H,L,nt,Rt){let Z=H.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,nt,Rt,L.data);else{Z.sort((Ft,Jt)=>Ft.start-Jt.start);let Yt=0;for(let Ft=1;Ft<Z.length;Ft++){let Jt=Z[Yt],de=Z[Ft],se=Jt.start+Jt.count,Vt=it(de.start,L.width,4),ct=it(Jt.start,L.width,4);de.start<=se+1&&Vt===ct&&it(de.start+de.count-1,L.width,4)===Vt?Jt.count=Math.max(Jt.count,de.start+de.count-Jt.start):(++Yt,Z[Yt]=de)}Z.length=Yt+1;let Pt=n.getParameter(n.UNPACK_ROW_LENGTH),qt=n.getParameter(n.UNPACK_SKIP_PIXELS),$t=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let Ft=0,Jt=Z.length;Ft<Jt;Ft++){let de=Z[Ft],se=Math.floor(de.start/4),Vt=Math.ceil(de.count/4),ct=se%L.width,W=Math.floor(se/L.width),Mt=Vt,Ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,ct,W,Mt,Ct,nt,Rt,L.data)}H.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,$t)}}function lt(H,L,nt){let Rt=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Rt=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Rt=n.TEXTURE_3D);let It=G(H,L),Z=L.source;e.bindTexture(Rt,H.__webglTexture,n.TEXTURE0+nt);let Yt=i.get(Z);if(Z.version!==Yt.__version||It===!0){e.activeTexture(n.TEXTURE0+nt);let Pt=Je.getPrimaries(Je.workingColorSpace),qt=L.colorSpace===ls?null:Je.getPrimaries(L.colorSpace),$t=L.colorSpace===ls||Pt===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Ft=v(L.image,!1,r.maxTextureSize);Ft=ie(L,Ft);let Jt=s.convert(L.format,L.colorSpace),de=s.convert(L.type),se=A(L.internalFormat,Jt,de,L.colorSpace,L.isVideoTexture);mt(Rt,L);let Vt,ct=L.mipmaps,W=L.isVideoTexture!==!0,Mt=Yt.__version===void 0||It===!0,Ct=Z.dataReady,Ot=M(L,Ft);if(L.isDepthTexture)se=x(L.format===ga,L.type),Mt&&(W?e.texStorage2D(n.TEXTURE_2D,1,se,Ft.width,Ft.height):e.texImage2D(n.TEXTURE_2D,0,se,Ft.width,Ft.height,0,Jt,de,null));else if(L.isDataTexture)if(ct.length>0){W&&Mt&&e.texStorage2D(n.TEXTURE_2D,Ot,se,ct[0].width,ct[0].height);for(let Ut=0,xt=ct.length;Ut<xt;Ut++)Vt=ct[Ut],W?Ct&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,Vt.width,Vt.height,Jt,de,Vt.data):e.texImage2D(n.TEXTURE_2D,Ut,se,Vt.width,Vt.height,0,Jt,de,Vt.data);L.generateMipmaps=!1}else W?(Mt&&e.texStorage2D(n.TEXTURE_2D,Ot,se,Ft.width,Ft.height),Ct&&Y(L,Ft,Jt,de)):e.texImage2D(n.TEXTURE_2D,0,se,Ft.width,Ft.height,0,Jt,de,Ft.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){W&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,se,ct[0].width,ct[0].height,Ft.depth);for(let Ut=0,xt=ct.length;Ut<xt;Ut++)if(Vt=ct[Ut],L.format!==Ii)if(Jt!==null)if(W){if(Ct)if(L.layerUpdates.size>0){let te=Bf(Vt.width,Vt.height,L.format,L.type);for(let Wt of L.layerUpdates){let ue=Vt.data.subarray(Wt*te/Vt.data.BYTES_PER_ELEMENT,(Wt+1)*te/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,Wt,Vt.width,Vt.height,1,Jt,ue)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,0,Vt.width,Vt.height,Ft.depth,Jt,Vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ut,se,Vt.width,Vt.height,Ft.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,0,Vt.width,Vt.height,Ft.depth,Jt,de,Vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ut,se,Vt.width,Vt.height,Ft.depth,0,Jt,de,Vt.data)}else{W&&Mt&&e.texStorage2D(n.TEXTURE_2D,Ot,se,ct[0].width,ct[0].height);for(let Ut=0,xt=ct.length;Ut<xt;Ut++)Vt=ct[Ut],L.format!==Ii?Jt!==null?W?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ut,0,0,Vt.width,Vt.height,Jt,Vt.data):e.compressedTexImage2D(n.TEXTURE_2D,Ut,se,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Ct&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,Vt.width,Vt.height,Jt,de,Vt.data):e.texImage2D(n.TEXTURE_2D,Ut,se,Vt.width,Vt.height,0,Jt,de,Vt.data)}else if(L.isDataArrayTexture)if(W){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,se,Ft.width,Ft.height,Ft.depth),Ct)if(L.layerUpdates.size>0){let Ut=Bf(Ft.width,Ft.height,L.format,L.type);for(let xt of L.layerUpdates){let te=Ft.data.subarray(xt*Ut/Ft.data.BYTES_PER_ELEMENT,(xt+1)*Ut/Ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xt,Ft.width,Ft.height,1,Jt,de,te)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ft.width,Ft.height,Ft.depth,Jt,de,Ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,se,Ft.width,Ft.height,Ft.depth,0,Jt,de,Ft.data);else if(L.isData3DTexture)W?(Mt&&e.texStorage3D(n.TEXTURE_3D,Ot,se,Ft.width,Ft.height,Ft.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ft.width,Ft.height,Ft.depth,Jt,de,Ft.data)):e.texImage3D(n.TEXTURE_3D,0,se,Ft.width,Ft.height,Ft.depth,0,Jt,de,Ft.data);else if(L.isFramebufferTexture){if(Mt)if(W)e.texStorage2D(n.TEXTURE_2D,Ot,se,Ft.width,Ft.height);else{let Ut=Ft.width,xt=Ft.height;for(let te=0;te<Ot;te++)e.texImage2D(n.TEXTURE_2D,te,se,Ut,xt,0,Jt,de,null),Ut>>=1,xt>>=1}}else if(ct.length>0){if(W&&Mt){let Ut=ye(ct[0]);e.texStorage2D(n.TEXTURE_2D,Ot,se,Ut.width,Ut.height)}for(let Ut=0,xt=ct.length;Ut<xt;Ut++)Vt=ct[Ut],W?Ct&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,Jt,de,Vt):e.texImage2D(n.TEXTURE_2D,Ut,se,Jt,de,Vt);L.generateMipmaps=!1}else if(W){if(Mt){let Ut=ye(Ft);e.texStorage2D(n.TEXTURE_2D,Ot,se,Ut.width,Ut.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Jt,de,Ft)}else e.texImage2D(n.TEXTURE_2D,0,se,Jt,de,Ft);p(L)&&m(Rt),Yt.__version=Z.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function tt(H,L,nt){if(L.image.length!==6)return;let Rt=G(H,L),It=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+nt);let Z=i.get(It);if(It.version!==Z.__version||Rt===!0){e.activeTexture(n.TEXTURE0+nt);let Yt=Je.getPrimaries(Je.workingColorSpace),Pt=L.colorSpace===ls?null:Je.getPrimaries(L.colorSpace),qt=L.colorSpace===ls||Yt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let $t=L.isCompressedTexture||L.image[0].isCompressedTexture,Ft=L.image[0]&&L.image[0].isDataTexture,Jt=[];for(let xt=0;xt<6;xt++)!$t&&!Ft?Jt[xt]=v(L.image[xt],!0,r.maxCubemapSize):Jt[xt]=Ft?L.image[xt].image:L.image[xt],Jt[xt]=ie(L,Jt[xt]);let de=Jt[0],se=s.convert(L.format,L.colorSpace),Vt=s.convert(L.type),ct=A(L.internalFormat,se,Vt,L.colorSpace),W=L.isVideoTexture!==!0,Mt=Z.__version===void 0||Rt===!0,Ct=It.dataReady,Ot=M(L,de);mt(n.TEXTURE_CUBE_MAP,L);let Ut;if($t){W&&Mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,ct,de.width,de.height);for(let xt=0;xt<6;xt++){Ut=Jt[xt].mipmaps;for(let te=0;te<Ut.length;te++){let Wt=Ut[te];L.format!==Ii?se!==null?W?Ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te,0,0,Wt.width,Wt.height,se,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te,ct,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te,0,0,Wt.width,Wt.height,se,Vt,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te,ct,Wt.width,Wt.height,0,se,Vt,Wt.data)}}}else{if(Ut=L.mipmaps,W&&Mt){Ut.length>0&&Ot++;let xt=ye(Jt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,ct,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Ft){W?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Jt[xt].width,Jt[xt].height,se,Vt,Jt[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,Jt[xt].width,Jt[xt].height,0,se,Vt,Jt[xt].data);for(let te=0;te<Ut.length;te++){let ue=Ut[te].image[xt].image;W?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te+1,0,0,ue.width,ue.height,se,Vt,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te+1,ct,ue.width,ue.height,0,se,Vt,ue.data)}}else{W?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,se,Vt,Jt[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,se,Vt,Jt[xt]);for(let te=0;te<Ut.length;te++){let Wt=Ut[te];W?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te+1,0,0,se,Vt,Wt.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te+1,ct,se,Vt,Wt.image[xt])}}}p(L)&&m(n.TEXTURE_CUBE_MAP),Z.__version=It.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function X(H,L,nt,Rt,It,Z){let Yt=s.convert(nt.format,nt.colorSpace),Pt=s.convert(nt.type),qt=A(nt.internalFormat,Yt,Pt,nt.colorSpace),$t=i.get(L),Ft=i.get(nt);if(Ft.__renderTarget=L,!$t.__hasExternalTextures){let Jt=Math.max(1,L.width>>Z),de=Math.max(1,L.height>>Z);It===n.TEXTURE_3D||It===n.TEXTURE_2D_ARRAY?e.texImage3D(It,Z,qt,Jt,de,L.depth,0,Yt,Pt,null):e.texImage2D(It,Z,qt,Jt,de,0,Yt,Pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),pt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,It,Ft.__webglTexture,0,Tt(L)):(It===n.TEXTURE_2D||It>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&It<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Rt,It,Ft.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(H,L,nt){if(n.bindRenderbuffer(n.RENDERBUFFER,H),L.depthBuffer){let Rt=L.depthTexture,It=Rt&&Rt.isDepthTexture?Rt.type:null,Z=x(L.stencilBuffer,It),Yt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=Tt(L);pt(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,Z,L.width,L.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,Z,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Z,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Yt,n.RENDERBUFFER,H)}else{let Rt=L.textures;for(let It=0;It<Rt.length;It++){let Z=Rt[It],Yt=s.convert(Z.format,Z.colorSpace),Pt=s.convert(Z.type),qt=A(Z.internalFormat,Yt,Pt,Z.colorSpace),$t=Tt(L);nt&&pt(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,qt,L.width,L.height):pt(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t,qt,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,qt,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function O(H,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Rt=i.get(L.depthTexture);Rt.__renderTarget=L,(!Rt.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),V(L.depthTexture,0);let It=Rt.__webglTexture,Z=Tt(L);if(L.depthTexture.format===la)pt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,It,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,It,0);else if(L.depthTexture.format===ga)pt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,It,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,It,0);else throw new Error("Unknown depthTexture format")}function Kt(H){let L=i.get(H),nt=H.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==H.depthTexture){let Rt=H.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Rt){let It=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Rt.removeEventListener("dispose",It)};Rt.addEventListener("dispose",It),L.__depthDisposeCallback=It}L.__boundDepthTexture=Rt}if(H.depthTexture&&!L.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");let Rt=H.texture.mipmaps;Rt&&Rt.length>0?O(L.__webglFramebuffer[0],H):O(L.__webglFramebuffer,H)}else if(nt){L.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[Rt]),L.__webglDepthbuffer[Rt]===void 0)L.__webglDepthbuffer[Rt]=n.createRenderbuffer(),ft(L.__webglDepthbuffer[Rt],H,!1);else{let It=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=L.__webglDepthbuffer[Rt];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,Z)}}else{let Rt=H.texture.mipmaps;if(Rt&&Rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),ft(L.__webglDepthbuffer,H,!1);else{let It=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(H,L,nt){let Rt=i.get(H);L!==void 0&&X(Rt.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),nt!==void 0&&Kt(H)}function K(H){let L=H.texture,nt=i.get(H),Rt=i.get(L);H.addEventListener("dispose",S);let It=H.textures,Z=H.isWebGLCubeRenderTarget===!0,Yt=It.length>1;if(Yt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture()),Rt.__version=L.version,o.memory.textures++),Z){nt.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(L.mipmaps&&L.mipmaps.length>0){nt.__webglFramebuffer[Pt]=[];for(let qt=0;qt<L.mipmaps.length;qt++)nt.__webglFramebuffer[Pt][qt]=n.createFramebuffer()}else nt.__webglFramebuffer[Pt]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Pt=0;Pt<L.mipmaps.length;Pt++)nt.__webglFramebuffer[Pt]=n.createFramebuffer()}else nt.__webglFramebuffer=n.createFramebuffer();if(Yt)for(let Pt=0,qt=It.length;Pt<qt;Pt++){let $t=i.get(It[Pt]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&pt(H)===!1){nt.__webglMultisampledFramebuffer=n.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Pt=0;Pt<It.length;Pt++){let qt=It[Pt];nt.__webglColorRenderbuffer[Pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,nt.__webglColorRenderbuffer[Pt]);let $t=s.convert(qt.format,qt.colorSpace),Ft=s.convert(qt.type),Jt=A(qt.internalFormat,$t,Ft,qt.colorSpace,H.isXRRenderTarget===!0),de=Tt(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,Jt,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,nt.__webglColorRenderbuffer[Pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(nt.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(nt.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,Rt.__webglTexture),mt(n.TEXTURE_CUBE_MAP,L);for(let Pt=0;Pt<6;Pt++)if(L.mipmaps&&L.mipmaps.length>0)for(let qt=0;qt<L.mipmaps.length;qt++)X(nt.__webglFramebuffer[Pt][qt],H,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,qt);else X(nt.__webglFramebuffer[Pt],H,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);p(L)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let Pt=0,qt=It.length;Pt<qt;Pt++){let $t=It[Pt],Ft=i.get($t),Jt=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Jt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Jt,Ft.__webglTexture),mt(Jt,$t),X(nt.__webglFramebuffer,H,$t,n.COLOR_ATTACHMENT0+Pt,Jt,0),p($t)&&m(Jt)}e.unbindTexture()}else{let Pt=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Pt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Pt,Rt.__webglTexture),mt(Pt,L),L.mipmaps&&L.mipmaps.length>0)for(let qt=0;qt<L.mipmaps.length;qt++)X(nt.__webglFramebuffer[qt],H,L,n.COLOR_ATTACHMENT0,Pt,qt);else X(nt.__webglFramebuffer,H,L,n.COLOR_ATTACHMENT0,Pt,0);p(L)&&m(Pt),e.unbindTexture()}H.depthBuffer&&Kt(H)}function At(H){let L=H.textures;for(let nt=0,Rt=L.length;nt<Rt;nt++){let It=L[nt];if(p(It)){let Z=E(H),Yt=i.get(It).__webglTexture;e.bindTexture(Z,Yt),m(Z),e.unbindTexture()}}}let dt=[],bt=[];function st(H){if(H.samples>0){if(pt(H)===!1){let L=H.textures,nt=H.width,Rt=H.height,It=n.COLOR_BUFFER_BIT,Z=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=i.get(H),Pt=L.length>1;if(Pt)for(let $t=0;$t<L.length;$t++)e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);let qt=H.texture.mipmaps;qt&&qt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let $t=0;$t<L.length;$t++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(It|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(It|=n.STENCIL_BUFFER_BIT)),Pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[$t]);let Ft=i.get(L[$t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,nt,Rt,0,0,nt,Rt,It,n.NEAREST),c===!0&&(dt.length=0,bt.length=0,dt.push(n.COLOR_ATTACHMENT0+$t),H.depthBuffer&&H.resolveDepthBuffer===!1&&(dt.push(Z),bt.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,bt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pt)for(let $t=0;$t<L.length;$t++){e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[$t]);let Ft=i.get(L[$t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let L=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Tt(H){return Math.min(r.maxSamples,H.samples)}function pt(H){let L=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Gt(H){let L=o.render.frame;f.get(H)!==L&&(f.set(H,L),H.update())}function ie(H,L){let nt=H.colorSpace,Rt=H.format,It=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||nt!==Qr&&nt!==ls&&(Je.getTransfer(nt)===cn?(Rt!==Ii||It!==wr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),L}function ye(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=I,this.setTexture3D=N,this.setTextureCube=U,this.rebindTextures=Nt,this.setupRenderTarget=K,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=X,this.useMultisampledRTT=pt}function vv(n,t){function e(i,r=ls){let s,o=Je.getTransfer(r);if(i===wr)return n.UNSIGNED_BYTE;if(i===mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sf)return n.BYTE;if(i===wf)return n.SHORT;if(i===pa)return n.UNSIGNED_SHORT;if(i===pu)return n.INT;if(i===zs)return n.UNSIGNED_INT;if(i===or)return n.FLOAT;if(i===Vs)return n.HALF_FLOAT;if(i===Af)return n.ALPHA;if(i===Ef)return n.RGB;if(i===Ii)return n.RGBA;if(i===la)return n.DEPTH_COMPONENT;if(i===ga)return n.DEPTH_STENCIL;if(i===xu)return n.RED;if(i===yu)return n.RED_INTEGER;if(i===Cf)return n.RG;if(i===vu)return n.RG_INTEGER;if(i===_u)return n.RGBA_INTEGER;if(i===Tl||i===Al||i===El||i===Cl)if(o===cn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Tl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Tl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Al)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===El)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bu||i===Mu||i===Su||i===wu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Su)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tu||i===Au||i===Eu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Tu||i===Au)return o===cn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Eu)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cu||i===Ru||i===Iu||i===Pu||i===Lu||i===Du||i===Uu||i===ku||i===Nu||i===Fu||i===Bu||i===Ou||i===zu||i===Vu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Cu)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ru)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Iu)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pu)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lu)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Du)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uu)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ku)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nu)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fu)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bu)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ou)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zu)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vu)return o===cn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Gu||i===Hu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Rl)return o===cn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rf||i===Wu||i===Xu||i===qu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ma?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ju=class extends Ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}},_v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ju(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xi({vertexShader:_v,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jf=class extends ts{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,d=null,h=null,g=null,v=new jf,p={},m=e.getContextAttributes(),E=null,A=null,x=[],M=[],y=new pe,S=null,T=new Bn;T.viewport=new Ye;let b=new Bn;b.viewport=new Ye;let _=[T,b],w=new eu,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let lt=x[Y];return lt===void 0&&(lt=new ha,x[Y]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Y){let lt=x[Y];return lt===void 0&&(lt=new ha,x[Y]=lt),lt.getGripSpace()},this.getHand=function(Y){let lt=x[Y];return lt===void 0&&(lt=new ha,x[Y]=lt),lt.getHandSpace()};function B(Y){let lt=M.indexOf(Y.inputSource);if(lt===-1)return;let tt=x[lt];tt!==void 0&&(tt.update(Y.inputSource,Y.frame,l||o),tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",I);for(let Y=0;Y<x.length;Y++){let lt=M[Y];lt!==null&&(M[Y]=null,x[Y].disconnect(lt))}D=null,F=null,v.reset();for(let Y in p)delete p[Y];t.setRenderTarget(E),h=null,d=null,u=null,r=null,A=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(E=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",V),r.addEventListener("inputsourceschange",I),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(r,e)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,X=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?ga:la,X=m.stencil?ma:zs);let O={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:s};d=u.createProjectionLayer(O),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new ir(d.textureWidth,d.textureHeight,{format:Ii,type:wr,depthTexture:new hl(d.textureWidth,d.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,e,tt),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),A=new ir(h.framebufferWidth,h.framebufferHeight,{format:Ii,type:wr,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),it.setContext(r),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(Y){for(let lt=0;lt<Y.removed.length;lt++){let tt=Y.removed[lt],X=M.indexOf(tt);X>=0&&(M[X]=null,x[X].disconnect(tt))}for(let lt=0;lt<Y.added.length;lt++){let tt=Y.added[lt],X=M.indexOf(tt);if(X===-1){for(let O=0;O<x.length;O++)if(O>=M.length){M.push(tt),X=O;break}else if(M[O]===null){M[O]=tt,X=O;break}if(X===-1)break}let ft=x[X];ft&&ft.connect(tt)}}let N=new $,U=new $;function Q(Y,lt,tt){N.setFromMatrixPosition(lt.matrixWorld),U.setFromMatrixPosition(tt.matrixWorld);let X=N.distanceTo(U),ft=lt.projectionMatrix.elements,O=tt.projectionMatrix.elements,Kt=ft[14]/(ft[10]-1),Nt=ft[14]/(ft[10]+1),K=(ft[9]+1)/ft[5],At=(ft[9]-1)/ft[5],dt=(ft[8]-1)/ft[0],bt=(O[8]+1)/O[0],st=Kt*dt,Tt=Kt*bt,pt=X/(-dt+bt),Gt=pt*-dt;if(lt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Gt),Y.translateZ(pt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ft[10]===-1)Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let ie=Kt+pt,ye=Nt+pt,H=st-Gt,L=Tt+(X-Gt),nt=K*Nt/ye*ie,Rt=At*Nt/ye*ie;Y.projectionMatrix.makePerspective(H,L,nt,Rt,ie,ye),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ot(Y,lt){lt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(lt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let lt=Y.near,tt=Y.far;v.texture!==null&&(v.depthNear>0&&(lt=v.depthNear),v.depthFar>0&&(tt=v.depthFar)),w.near=b.near=T.near=lt,w.far=b.far=T.far=tt,(D!==w.near||F!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,F=w.far),w.layers.mask=Y.layers.mask|6,T.layers.mask=w.layers.mask&3,b.layers.mask=w.layers.mask&5;let X=Y.parent,ft=w.cameras;ot(w,X);for(let O=0;O<ft.length;O++)ot(ft[O],X);ft.length===2?Q(w,T,b):w.projectionMatrix.copy(T.projectionMatrix),Et(Y,w,X)};function Et(Y,lt,tt){tt===null?Y.matrix.copy(lt.matrixWorld):(Y.matrix.copy(tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(lt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=uo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)},this.getCameraTexture=function(Y){return p[Y]};let mt=null;function G(Y,lt){if(f=lt.getViewerPose(l||o),g=lt,f!==null){let tt=f.views;h!==null&&(t.setRenderTargetFramebuffer(A,h.framebuffer),t.setRenderTarget(A));let X=!1;tt.length!==w.cameras.length&&(w.cameras.length=0,X=!0);for(let Nt=0;Nt<tt.length;Nt++){let K=tt[Nt],At=null;if(h!==null)At=h.getViewport(K);else{let bt=u.getViewSubImage(d,K);At=bt.viewport,Nt===0&&(t.setRenderTargetTextures(A,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(A))}let dt=_[Nt];dt===void 0&&(dt=new Bn,dt.layers.enable(Nt),dt.viewport=new Ye,_[Nt]=dt),dt.matrix.fromArray(K.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(K.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(At.x,At.y,At.width,At.height),Nt===0&&(w.matrix.copy(dt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),X===!0&&w.cameras.push(dt)}let ft=r.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let Nt=u.getDepthInformation(tt[0]);Nt&&Nt.isValid&&Nt.texture&&v.init(Nt,r.renderState)}if(ft&&ft.includes("camera-access")&&(t.state.unbindTexture(),u))for(let Nt=0;Nt<tt.length;Nt++){let K=tt[Nt].camera;if(K){let At=p[K];At||(At=new ju,p[K]=At);let dt=u.getCameraImage(K);At.sourceTexture=dt}}}for(let tt=0;tt<x.length;tt++){let X=M[tt],ft=x[tt];X!==null&&ft!==void 0&&ft.update(X,lt,l||o)}mt&&mt(Y,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),g=null}let it=new z0;it.setAnimationLoop(G),this.setAnimationLoop=function(Y){mt=Y},this.dispose=function(){}}},So=new qn,Mv=new Ee;function Sv(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Uf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,E,A,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),f(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,E,A):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Yn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Yn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=t.get(m),A=E.envMap,x=E.envMapRotation;A&&(p.envMap.value=A,So.copy(x),So.x*=-1,So.y*=-1,So.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(So.y*=-1,So.z*=-1),p.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(So)),p.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,E,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,E){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let E=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wv(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,A){let x=A.program;i.uniformBlockBinding(E,x)}function l(E,A){let x=r[E.id];x===void 0&&(g(E),x=f(E),r[E.id]=x,E.addEventListener("dispose",p));let M=A.program;i.updateUBOMapping(E,M);let y=t.render.frame;s[E.id]!==y&&(d(E),s[E.id]=y)}function f(E){let A=u();E.__bindingPointIndex=A;let x=n.createBuffer(),M=E.__size,y=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,x),x}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let A=r[E.id],x=E.uniforms,M=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let y=0,S=x.length;y<S;y++){let T=Array.isArray(x[y])?x[y]:[x[y]];for(let b=0,_=T.length;b<_;b++){let w=T[b];if(h(w,y,b,M)===!0){let D=w.__offset,F=Array.isArray(w.value)?w.value:[w.value],B=0;for(let V=0;V<F.length;V++){let I=F[V],N=v(I);typeof I=="number"||typeof I=="boolean"?(w.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,D+B,w.__data)):I.isMatrix3?(w.__data[0]=I.elements[0],w.__data[1]=I.elements[1],w.__data[2]=I.elements[2],w.__data[3]=0,w.__data[4]=I.elements[3],w.__data[5]=I.elements[4],w.__data[6]=I.elements[5],w.__data[7]=0,w.__data[8]=I.elements[6],w.__data[9]=I.elements[7],w.__data[10]=I.elements[8],w.__data[11]=0):(I.toArray(w.__data,B),B+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,A,x,M){let y=E.value,S=A+"_"+x;if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:M[S]=y.clone(),!0;{let T=M[S];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[S]=y,!0}else if(T.equals(y)===!1)return T.copy(y),!0}return!1}function g(E){let A=E.uniforms,x=0,M=16;for(let S=0,T=A.length;S<T;S++){let b=Array.isArray(A[S])?A[S]:[A[S]];for(let _=0,w=b.length;_<w;_++){let D=b[_],F=Array.isArray(D.value)?D.value:[D.value];for(let B=0,V=F.length;B<V;B++){let I=F[B],N=v(I),U=x%M,Q=U%N.boundary,ot=U+Q;x+=Q,ot!==0&&M-ot<N.storage&&(x+=M-ot),D.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=N.storage}}}let y=x%M;return y>0&&(x+=M-y),E.__size=x,E.__cache={},this}function v(E){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=48,A.storage=48):E.isMatrix4?(A.boundary=64,A.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),A}function p(E){let A=E.target;A.removeEventListener("dispose",p);let x=o.indexOf(A.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function m(){for(let E in r)n.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}var Ju=class{constructor(t={}){let{canvas:e=f0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,m=null,E=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Tn;let y=0,S=0,T=null,b=-1,_=null,w=new Ye,D=new Ye,F=null,B=new ae(0),V=0,I=e.width,N=e.height,U=1,Q=null,ot=null,Et=new Ye(0,0,I,N),mt=new Ye(0,0,I,N),G=!1,it=new da,Y=!1,lt=!1,tt=new Ee,X=new $,ft=new Ye,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Nt(){return T===null?U:1}let K=i;function At(P,et){return e.getContext(P,et)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"179"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),K===null){let et="webgl2";if(K=At(et,P),K===null)throw At(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let dt,bt,st,Tt,pt,Gt,ie,ye,H,L,nt,Rt,It,Z,Yt,Pt,qt,$t,Ft,Jt,de,se,Vt,ct;function W(){dt=new Gy(K),dt.init(),se=new vv(K,dt),bt=new ky(K,dt,t,se),st=new xv(K,dt),bt.reversedDepthBuffer&&d&&st.buffers.depth.setReversed(!0),Tt=new Xy(K),pt=new rv,Gt=new yv(K,dt,st,pt,bt,se,Tt),ie=new Fy(x),ye=new Vy(x),H=new j2(K),Vt=new Dy(K,H),L=new Hy(K,H,Tt,Vt),nt=new $y(K,L,H,Tt),Ft=new qy(K,bt,Gt),Pt=new Ny(pt),Rt=new iv(x,ie,ye,dt,bt,Vt,Pt),It=new Sv(x,pt),Z=new ov,Yt=new fv(dt),$t=new Ly(x,ie,ye,st,nt,h,c),qt=new mv(x,nt,bt),ct=new wv(K,Tt,bt,st),Jt=new Uy(K,dt,Tt),de=new Wy(K,dt,Tt),Tt.programs=Rt.programs,x.capabilities=bt,x.extensions=dt,x.properties=pt,x.renderLists=Z,x.shadowMap=qt,x.state=st,x.info=Tt}W();let Mt=new Jf(x,K);this.xr=Mt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let P=dt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=dt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(P){P!==void 0&&(U=P,this.setSize(I,N,!1))},this.getSize=function(P){return P.set(I,N)},this.setSize=function(P,et,rt=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=P,N=et,e.width=Math.floor(P*U),e.height=Math.floor(et*U),rt===!0&&(e.style.width=P+"px",e.style.height=et+"px"),this.setViewport(0,0,P,et)},this.getDrawingBufferSize=function(P){return P.set(I*U,N*U).floor()},this.setDrawingBufferSize=function(P,et,rt){I=P,N=et,U=rt,e.width=Math.floor(P*rt),e.height=Math.floor(et*rt),this.setViewport(0,0,P,et)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(Et)},this.setViewport=function(P,et,rt,at){P.isVector4?Et.set(P.x,P.y,P.z,P.w):Et.set(P,et,rt,at),st.viewport(w.copy(Et).multiplyScalar(U).round())},this.getScissor=function(P){return P.copy(mt)},this.setScissor=function(P,et,rt,at){P.isVector4?mt.set(P.x,P.y,P.z,P.w):mt.set(P,et,rt,at),st.scissor(D.copy(mt).multiplyScalar(U).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(P){st.setScissorTest(G=P)},this.setOpaqueSort=function(P){Q=P},this.setTransparentSort=function(P){ot=P},this.getClearColor=function(P){return P.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(P=!0,et=!0,rt=!0){let at=0;if(P){let k=!1;if(T!==null){let ut=T.texture.format;k=ut===_u||ut===vu||ut===yu}if(k){let ut=T.texture.type,vt=ut===wr||ut===zs||ut===pa||ut===ma||ut===mu||ut===gu,J=$t.getClearColor(),yt=$t.getClearAlpha(),q=J.r,gt=J.g,wt=J.b;vt?(g[0]=q,g[1]=gt,g[2]=wt,g[3]=yt,K.clearBufferuiv(K.COLOR,0,g)):(v[0]=q,v[1]=gt,v[2]=wt,v[3]=yt,K.clearBufferiv(K.COLOR,0,v))}else at|=K.COLOR_BUFFER_BIT}et&&(at|=K.DEPTH_BUFFER_BIT),rt&&(at|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),$t.dispose(),Z.dispose(),Yt.dispose(),pt.dispose(),ie.dispose(),ye.dispose(),nt.dispose(),Vt.dispose(),ct.dispose(),Rt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",We),Mt.removeEventListener("sessionend",Sn),Se.stop()};function Ct(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=Tt.autoReset,et=qt.enabled,rt=qt.autoUpdate,at=qt.needsUpdate,k=qt.type;W(),Tt.autoReset=P,qt.enabled=et,qt.autoUpdate=rt,qt.needsUpdate=at,qt.type=k}function Ut(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function xt(P){let et=P.target;et.removeEventListener("dispose",xt),te(et)}function te(P){Wt(P),pt.remove(P)}function Wt(P){let et=pt.get(P).programs;et!==void 0&&(et.forEach(function(rt){Rt.releaseProgram(rt)}),P.isShaderMaterial&&Rt.releaseShaderCache(P))}this.renderBufferDirect=function(P,et,rt,at,k,ut){et===null&&(et=O);let vt=k.isMesh&&k.matrixWorld.determinant()<0,J=Bt(P,et,rt,at,k);st.setMaterial(at,vt);let yt=rt.index,q=1;if(at.wireframe===!0){if(yt=L.getWireframeAttribute(rt),yt===void 0)return;q=2}let gt=rt.drawRange,wt=rt.attributes.position,Dt=gt.start*q,Zt=(gt.start+gt.count)*q;ut!==null&&(Dt=Math.max(Dt,ut.start*q),Zt=Math.min(Zt,(ut.start+ut.count)*q)),yt!==null?(Dt=Math.max(Dt,0),Zt=Math.min(Zt,yt.count)):wt!=null&&(Dt=Math.max(Dt,0),Zt=Math.min(Zt,wt.count));let ee=Zt-Dt;if(ee<0||ee===1/0)return;Vt.setup(k,at,J,rt,yt);let ve,Me=Jt;if(yt!==null&&(ve=H.get(yt),Me=de,Me.setIndex(ve)),k.isMesh)at.wireframe===!0?(st.setLineWidth(at.wireframeLinewidth*Nt()),Me.setMode(K.LINES)):Me.setMode(K.TRIANGLES);else if(k.isLine){let fe=at.linewidth;fe===void 0&&(fe=1),st.setLineWidth(fe*Nt()),k.isLineSegments?Me.setMode(K.LINES):k.isLineLoop?Me.setMode(K.LINE_LOOP):Me.setMode(K.LINE_STRIP)}else k.isPoints?Me.setMode(K.POINTS):k.isSprite&&Me.setMode(K.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))Me.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let fe=k._multiDrawStarts,$e=k._multiDrawCounts,ke=k._multiDrawCount,In=yt?H.get(yt).bytesPerElement:1,gr=pt.get(at).currentProgram.getUniforms();for(let si=0;si<ke;si++)gr.setValue(K,"_gl_DrawID",si),Me.render(fe[si]/In,$e[si])}else if(k.isInstancedMesh)Me.renderInstances(Dt,ee,k.count);else if(rt.isInstancedBufferGeometry){let fe=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,$e=Math.min(rt.instanceCount,fe);Me.renderInstances(Dt,ee,$e)}else Me.render(Dt,ee)};function ue(P,et,rt){P.transparent===!0&&P.side===An&&P.forceSinglePass===!1?(P.side=Yn,P.needsUpdate=!0,tn(P,et,rt),P.side=Jr,P.needsUpdate=!0,tn(P,et,rt),P.side=An):tn(P,et,rt)}this.compile=function(P,et,rt=null){rt===null&&(rt=P),m=Yt.get(rt),m.init(et),A.push(m),rt.traverseVisible(function(k){k.isLight&&k.layers.test(et.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),P!==rt&&P.traverseVisible(function(k){k.isLight&&k.layers.test(et.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let at=new Set;return P.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ut=k.material;if(ut)if(Array.isArray(ut))for(let vt=0;vt<ut.length;vt++){let J=ut[vt];ue(J,rt,k),at.add(J)}else ue(ut,rt,k),at.add(ut)}),m=A.pop(),at},this.compileAsync=function(P,et,rt=null){let at=this.compile(P,et,rt);return new Promise(k=>{function ut(){if(at.forEach(function(vt){pt.get(vt).currentProgram.isReady()&&at.delete(vt)}),at.size===0){k(P);return}setTimeout(ut,10)}dt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let xe=null;function Le(P){xe&&xe(P)}function We(){Se.stop()}function Sn(){Se.start()}let Se=new z0;Se.setAnimationLoop(Le),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(P){xe=P,Mt.setAnimationLoop(P),P===null?Se.stop():Se.start()},Mt.addEventListener("sessionstart",We),Mt.addEventListener("sessionend",Sn),this.render=function(P,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(et),et=Mt.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,et,T),m=Yt.get(P,A.length),m.init(et),A.push(m),tt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),it.setFromProjectionMatrix(tt,br,et.reversedDepth),lt=this.localClippingEnabled,Y=Pt.init(this.clippingPlanes,lt),p=Z.get(P,E.length),p.init(),E.push(p),Mt.enabled===!0&&Mt.isPresenting===!0){let ut=x.xr.getDepthSensingMesh();ut!==null&&Ke(ut,et,-1/0,x.sortObjects)}Ke(P,et,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Q,ot),Kt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Kt&&$t.addToRenderList(p,P),this.info.render.frame++,Y===!0&&Pt.beginShadows();let rt=m.state.shadowsArray;qt.render(rt,P,et),Y===!0&&Pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=p.opaque,k=p.transmissive;if(m.setupLights(),et.isArrayCamera){let ut=et.cameras;if(k.length>0)for(let vt=0,J=ut.length;vt<J;vt++){let yt=ut[vt];pn(at,k,P,yt)}Kt&&$t.render(P);for(let vt=0,J=ut.length;vt<J;vt++){let yt=ut[vt];Qe(p,P,yt,yt.viewport)}}else k.length>0&&pn(at,k,P,et),Kt&&$t.render(P),Qe(p,P,et);T!==null&&S===0&&(Gt.updateMultisampleRenderTarget(T),Gt.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(x,P,et),Vt.resetDefaultState(),b=-1,_=null,A.pop(),A.length>0?(m=A[A.length-1],Y===!0&&Pt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?p=E[E.length-1]:p=null};function Ke(P,et,rt,at){if(P.visible===!1)return;if(P.layers.test(et.layers)){if(P.isGroup)rt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(et);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||it.intersectsSprite(P)){at&&ft.setFromMatrixPosition(P.matrixWorld).applyMatrix4(tt);let vt=nt.update(P),J=P.material;J.visible&&p.push(P,vt,J,rt,ft.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||it.intersectsObject(P))){let vt=nt.update(P),J=P.material;if(at&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ft.copy(P.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ft.copy(vt.boundingSphere.center)),ft.applyMatrix4(P.matrixWorld).applyMatrix4(tt)),Array.isArray(J)){let yt=vt.groups;for(let q=0,gt=yt.length;q<gt;q++){let wt=yt[q],Dt=J[wt.materialIndex];Dt&&Dt.visible&&p.push(P,vt,Dt,rt,ft.z,wt)}}else J.visible&&p.push(P,vt,J,rt,ft.z,null)}}let ut=P.children;for(let vt=0,J=ut.length;vt<J;vt++)Ke(ut[vt],et,rt,at)}function Qe(P,et,rt,at){let k=P.opaque,ut=P.transmissive,vt=P.transparent;m.setupLightsView(rt),Y===!0&&Pt.setGlobalState(x.clippingPlanes,rt),at&&st.viewport(w.copy(at)),k.length>0&&hn(k,et,rt),ut.length>0&&hn(ut,et,rt),vt.length>0&&hn(vt,et,rt),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function pn(P,et,rt,at){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[at.id]===void 0&&(m.state.transmissionRenderTarget[at.id]=new ir(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Vs:wr,minFilter:Os,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ut=m.state.transmissionRenderTarget[at.id],vt=at.viewport||w;ut.setSize(vt.z*x.transmissionResolutionScale,vt.w*x.transmissionResolutionScale);let J=x.getRenderTarget(),yt=x.getActiveCubeFace(),q=x.getActiveMipmapLevel();x.setRenderTarget(ut),x.getClearColor(B),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Kt&&$t.render(rt);let gt=x.toneMapping;x.toneMapping=as;let wt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),m.setupLightsView(at),Y===!0&&Pt.setGlobalState(x.clippingPlanes,at),hn(P,rt,at),Gt.updateMultisampleRenderTarget(ut),Gt.updateRenderTargetMipmap(ut),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let Zt=0,ee=et.length;Zt<ee;Zt++){let ve=et[Zt],Me=ve.object,fe=ve.geometry,$e=ve.material,ke=ve.group;if($e.side===An&&Me.layers.test(at.layers)){let In=$e.side;$e.side=Yn,$e.needsUpdate=!0,Gi(Me,rt,at,fe,$e,ke),$e.side=In,$e.needsUpdate=!0,Dt=!0}}Dt===!0&&(Gt.updateMultisampleRenderTarget(ut),Gt.updateRenderTargetMipmap(ut))}x.setRenderTarget(J,yt,q),x.setClearColor(B,V),wt!==void 0&&(at.viewport=wt),x.toneMapping=gt}function hn(P,et,rt){let at=et.isScene===!0?et.overrideMaterial:null;for(let k=0,ut=P.length;k<ut;k++){let vt=P[k],J=vt.object,yt=vt.geometry,q=vt.group,gt=vt.material;gt.allowOverride===!0&&at!==null&&(gt=at),J.layers.test(rt.layers)&&Gi(J,et,rt,yt,gt,q)}}function Gi(P,et,rt,at,k,ut){P.onBeforeRender(x,et,rt,at,k,ut),P.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),k.onBeforeRender(x,et,rt,at,P,ut),k.transparent===!0&&k.side===An&&k.forceSinglePass===!1?(k.side=Yn,k.needsUpdate=!0,x.renderBufferDirect(rt,et,at,k,P,ut),k.side=Jr,k.needsUpdate=!0,x.renderBufferDirect(rt,et,at,k,P,ut),k.side=An):x.renderBufferDirect(rt,et,at,k,P,ut),P.onAfterRender(x,et,rt,at,k,ut)}function tn(P,et,rt){et.isScene!==!0&&(et=O);let at=pt.get(P),k=m.state.lights,ut=m.state.shadowsArray,vt=k.state.version,J=Rt.getParameters(P,k.state,ut,et,rt),yt=Rt.getProgramCacheKey(J),q=at.programs;at.environment=P.isMeshStandardMaterial?et.environment:null,at.fog=et.fog,at.envMap=(P.isMeshStandardMaterial?ye:ie).get(P.envMap||at.environment),at.envMapRotation=at.environment!==null&&P.envMap===null?et.environmentRotation:P.envMapRotation,q===void 0&&(P.addEventListener("dispose",xt),q=new Map,at.programs=q);let gt=q.get(yt);if(gt!==void 0){if(at.currentProgram===gt&&at.lightsStateVersion===vt)return zt(P,J),gt}else J.uniforms=Rt.getUniforms(P),P.onBeforeCompile(J,x),gt=Rt.acquireProgram(J,yt),q.set(yt,gt),at.uniforms=J.uniforms;let wt=at.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(wt.clippingPlanes=Pt.uniform),zt(P,J),at.needsLights=Qt(P),at.lightsStateVersion=vt,at.needsLights&&(wt.ambientLightColor.value=k.state.ambient,wt.lightProbe.value=k.state.probe,wt.directionalLights.value=k.state.directional,wt.directionalLightShadows.value=k.state.directionalShadow,wt.spotLights.value=k.state.spot,wt.spotLightShadows.value=k.state.spotShadow,wt.rectAreaLights.value=k.state.rectArea,wt.ltc_1.value=k.state.rectAreaLTC1,wt.ltc_2.value=k.state.rectAreaLTC2,wt.pointLights.value=k.state.point,wt.pointLightShadows.value=k.state.pointShadow,wt.hemisphereLights.value=k.state.hemi,wt.directionalShadowMap.value=k.state.directionalShadowMap,wt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,wt.spotShadowMap.value=k.state.spotShadowMap,wt.spotLightMatrix.value=k.state.spotLightMatrix,wt.spotLightMap.value=k.state.spotLightMap,wt.pointShadowMap.value=k.state.pointShadowMap,wt.pointShadowMatrix.value=k.state.pointShadowMatrix),at.currentProgram=gt,at.uniformsList=null,gt}function kt(P){if(P.uniformsList===null){let et=P.currentProgram.getUniforms();P.uniformsList=_a.seqWithValue(et.seq,P.uniforms)}return P.uniformsList}function zt(P,et){let rt=pt.get(P);rt.outputColorSpace=et.outputColorSpace,rt.batching=et.batching,rt.batchingColor=et.batchingColor,rt.instancing=et.instancing,rt.instancingColor=et.instancingColor,rt.instancingMorph=et.instancingMorph,rt.skinning=et.skinning,rt.morphTargets=et.morphTargets,rt.morphNormals=et.morphNormals,rt.morphColors=et.morphColors,rt.morphTargetsCount=et.morphTargetsCount,rt.numClippingPlanes=et.numClippingPlanes,rt.numIntersection=et.numClipIntersection,rt.vertexAlphas=et.vertexAlphas,rt.vertexTangents=et.vertexTangents,rt.toneMapping=et.toneMapping}function Bt(P,et,rt,at,k){et.isScene!==!0&&(et=O),Gt.resetTextureUnits();let ut=et.fog,vt=at.isMeshStandardMaterial?et.environment:null,J=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Qr,yt=(at.isMeshStandardMaterial?ye:ie).get(at.envMap||vt),q=at.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,gt=!!rt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),wt=!!rt.morphAttributes.position,Dt=!!rt.morphAttributes.normal,Zt=!!rt.morphAttributes.color,ee=as;at.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ee=x.toneMapping);let ve=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Me=ve!==void 0?ve.length:0,fe=pt.get(at),$e=m.state.lights;if(Y===!0&&(lt===!0||P!==_)){let Qn=P===_&&at.id===b;Pt.setState(at,P,Qn)}let ke=!1;at.version===fe.__version?(fe.needsLights&&fe.lightsStateVersion!==$e.state.version||fe.outputColorSpace!==J||k.isBatchedMesh&&fe.batching===!1||!k.isBatchedMesh&&fe.batching===!0||k.isBatchedMesh&&fe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&fe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&fe.instancing===!1||!k.isInstancedMesh&&fe.instancing===!0||k.isSkinnedMesh&&fe.skinning===!1||!k.isSkinnedMesh&&fe.skinning===!0||k.isInstancedMesh&&fe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&fe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&fe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&fe.instancingMorph===!1&&k.morphTexture!==null||fe.envMap!==yt||at.fog===!0&&fe.fog!==ut||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==Pt.numPlanes||fe.numIntersection!==Pt.numIntersection)||fe.vertexAlphas!==q||fe.vertexTangents!==gt||fe.morphTargets!==wt||fe.morphNormals!==Dt||fe.morphColors!==Zt||fe.toneMapping!==ee||fe.morphTargetsCount!==Me)&&(ke=!0):(ke=!0,fe.__version=at.version);let In=fe.currentProgram;ke===!0&&(In=tn(at,et,k));let gr=!1,si=!1,tr=!1,mn=In.getUniforms(),oi=fe.uniforms;if(st.useProgram(In.program)&&(gr=!0,si=!0,tr=!0),at.id!==b&&(b=at.id,si=!0),gr||_!==P){st.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),mn.setValue(K,"projectionMatrix",P.projectionMatrix),mn.setValue(K,"viewMatrix",P.matrixWorldInverse);let Nn=mn.map.cameraPosition;Nn!==void 0&&Nn.setValue(K,X.setFromMatrixPosition(P.matrixWorld)),bt.logarithmicDepthBuffer&&mn.setValue(K,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&mn.setValue(K,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,si=!0,tr=!0)}if(k.isSkinnedMesh){mn.setOptional(K,k,"bindMatrix"),mn.setOptional(K,k,"bindMatrixInverse");let Qn=k.skeleton;Qn&&(Qn.boneTexture===null&&Qn.computeBoneTexture(),mn.setValue(K,"boneTexture",Qn.boneTexture,Gt))}k.isBatchedMesh&&(mn.setOptional(K,k,"batchingTexture"),mn.setValue(K,"batchingTexture",k._matricesTexture,Gt),mn.setOptional(K,k,"batchingIdTexture"),mn.setValue(K,"batchingIdTexture",k._indirectTexture,Gt),mn.setOptional(K,k,"batchingColorTexture"),k._colorsTexture!==null&&mn.setValue(K,"batchingColorTexture",k._colorsTexture,Gt));let ai=rt.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&Ft.update(k,rt,In),(si||fe.receiveShadow!==k.receiveShadow)&&(fe.receiveShadow=k.receiveShadow,mn.setValue(K,"receiveShadow",k.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(oi.envMap.value=yt,oi.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&et.environment!==null&&(oi.envMapIntensity.value=et.environmentIntensity),si&&(mn.setValue(K,"toneMappingExposure",x.toneMappingExposure),fe.needsLights&&Ht(oi,tr),ut&&at.fog===!0&&It.refreshFogUniforms(oi,ut),It.refreshMaterialUniforms(oi,at,U,N,m.state.transmissionRenderTarget[P.id]),_a.upload(K,kt(fe),oi,Gt)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(_a.upload(K,kt(fe),oi,Gt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&mn.setValue(K,"center",k.center),mn.setValue(K,"modelViewMatrix",k.modelViewMatrix),mn.setValue(K,"normalMatrix",k.normalMatrix),mn.setValue(K,"modelMatrix",k.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Qn=at.uniformsGroups;for(let Nn=0,Wr=Qn.length;Nn<Wr;Nn++){let Xr=Qn[Nn];ct.update(Xr,In),ct.bind(Xr,In)}}return In}function Ht(P,et){P.ambientLightColor.needsUpdate=et,P.lightProbe.needsUpdate=et,P.directionalLights.needsUpdate=et,P.directionalLightShadows.needsUpdate=et,P.pointLights.needsUpdate=et,P.pointLightShadows.needsUpdate=et,P.spotLights.needsUpdate=et,P.spotLightShadows.needsUpdate=et,P.rectAreaLights.needsUpdate=et,P.hemisphereLights.needsUpdate=et}function Qt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,et,rt){let at=pt.get(P);at.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),pt.get(P.texture).__webglTexture=et,pt.get(P.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:rt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,et){let rt=pt.get(P);rt.__webglFramebuffer=et,rt.__useDefaultFramebuffer=et===void 0};let re=K.createFramebuffer();this.setRenderTarget=function(P,et=0,rt=0){T=P,y=et,S=rt;let at=!0,k=null,ut=!1,vt=!1;if(P){let yt=pt.get(P);if(yt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(K.FRAMEBUFFER,null),at=!1;else if(yt.__webglFramebuffer===void 0)Gt.setupRenderTarget(P);else if(yt.__hasExternalTextures)Gt.rebindTextures(P,pt.get(P.texture).__webglTexture,pt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let wt=P.depthTexture;if(yt.__boundDepthTexture!==wt){if(wt!==null&&pt.has(wt)&&(P.width!==wt.image.width||P.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(P)}}let q=P.texture;(q.isData3DTexture||q.isDataArrayTexture||q.isCompressedArrayTexture)&&(vt=!0);let gt=pt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(gt[et])?k=gt[et][rt]:k=gt[et],ut=!0):P.samples>0&&Gt.useMultisampledRTT(P)===!1?k=pt.get(P).__webglMultisampledFramebuffer:Array.isArray(gt)?k=gt[rt]:k=gt,w.copy(P.viewport),D.copy(P.scissor),F=P.scissorTest}else w.copy(Et).multiplyScalar(U).floor(),D.copy(mt).multiplyScalar(U).floor(),F=G;if(rt!==0&&(k=re),st.bindFramebuffer(K.FRAMEBUFFER,k)&&at&&st.drawBuffers(P,k),st.viewport(w),st.scissor(D),st.setScissorTest(F),ut){let yt=pt.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt.__webglTexture,rt)}else if(vt){let yt=et;for(let q=0;q<P.textures.length;q++){let gt=pt.get(P.textures[q]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+q,gt.__webglTexture,rt,yt)}}else if(P!==null&&rt!==0){let yt=pt.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,yt.__webglTexture,rt)}b=-1},this.readRenderTargetPixels=function(P,et,rt,at,k,ut,vt,J=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&vt!==void 0&&(yt=yt[vt]),yt){st.bindFramebuffer(K.FRAMEBUFFER,yt);try{let q=P.textures[J],gt=q.format,wt=q.type;if(!bt.textureFormatReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=P.width-at&&rt>=0&&rt<=P.height-k&&(P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+J),K.readPixels(et,rt,at,k,se.convert(gt),se.convert(wt),ut))}finally{let q=T!==null?pt.get(T).__webglFramebuffer:null;st.bindFramebuffer(K.FRAMEBUFFER,q)}}},this.readRenderTargetPixelsAsync=async function(P,et,rt,at,k,ut,vt,J=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&vt!==void 0&&(yt=yt[vt]),yt)if(et>=0&&et<=P.width-at&&rt>=0&&rt<=P.height-k){st.bindFramebuffer(K.FRAMEBUFFER,yt);let q=P.textures[J],gt=q.format,wt=q.type;if(!bt.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Dt),K.bufferData(K.PIXEL_PACK_BUFFER,ut.byteLength,K.STREAM_READ),P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+J),K.readPixels(et,rt,at,k,se.convert(gt),se.convert(wt),0);let Zt=T!==null?pt.get(T).__webglFramebuffer:null;st.bindFramebuffer(K.FRAMEBUFFER,Zt);let ee=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await d0(K,ee,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Dt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,ut),K.deleteBuffer(Dt),K.deleteSync(ee),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,et=null,rt=0){let at=Math.pow(2,-rt),k=Math.floor(P.image.width*at),ut=Math.floor(P.image.height*at),vt=et!==null?et.x:0,J=et!==null?et.y:0;Gt.setTexture2D(P,0),K.copyTexSubImage2D(K.TEXTURE_2D,rt,0,0,vt,J,k,ut),st.unbindTexture()};let ne=K.createFramebuffer(),_t=K.createFramebuffer();this.copyTextureToTexture=function(P,et,rt=null,at=null,k=0,ut=null){ut===null&&(k!==0?(ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=k,k=0):ut=0);let vt,J,yt,q,gt,wt,Dt,Zt,ee,ve=P.isCompressedTexture?P.mipmaps[ut]:P.image;if(rt!==null)vt=rt.max.x-rt.min.x,J=rt.max.y-rt.min.y,yt=rt.isBox3?rt.max.z-rt.min.z:1,q=rt.min.x,gt=rt.min.y,wt=rt.isBox3?rt.min.z:0;else{let ai=Math.pow(2,-k);vt=Math.floor(ve.width*ai),J=Math.floor(ve.height*ai),P.isDataArrayTexture?yt=ve.depth:P.isData3DTexture?yt=Math.floor(ve.depth*ai):yt=1,q=0,gt=0,wt=0}at!==null?(Dt=at.x,Zt=at.y,ee=at.z):(Dt=0,Zt=0,ee=0);let Me=se.convert(et.format),fe=se.convert(et.type),$e;et.isData3DTexture?(Gt.setTexture3D(et,0),$e=K.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(Gt.setTexture2DArray(et,0),$e=K.TEXTURE_2D_ARRAY):(Gt.setTexture2D(et,0),$e=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,et.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,et.unpackAlignment);let ke=K.getParameter(K.UNPACK_ROW_LENGTH),In=K.getParameter(K.UNPACK_IMAGE_HEIGHT),gr=K.getParameter(K.UNPACK_SKIP_PIXELS),si=K.getParameter(K.UNPACK_SKIP_ROWS),tr=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,ve.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ve.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,q),K.pixelStorei(K.UNPACK_SKIP_ROWS,gt),K.pixelStorei(K.UNPACK_SKIP_IMAGES,wt);let mn=P.isDataArrayTexture||P.isData3DTexture,oi=et.isDataArrayTexture||et.isData3DTexture;if(P.isDepthTexture){let ai=pt.get(P),Qn=pt.get(et),Nn=pt.get(ai.__renderTarget),Wr=pt.get(Qn.__renderTarget);st.bindFramebuffer(K.READ_FRAMEBUFFER,Nn.__webglFramebuffer),st.bindFramebuffer(K.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let Xr=0;Xr<yt;Xr++)mn&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,pt.get(P).__webglTexture,k,wt+Xr),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,pt.get(et).__webglTexture,ut,ee+Xr)),K.blitFramebuffer(q,gt,vt,J,Dt,Zt,vt,J,K.DEPTH_BUFFER_BIT,K.NEAREST);st.bindFramebuffer(K.READ_FRAMEBUFFER,null),st.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(k!==0||P.isRenderTargetTexture||pt.has(P)){let ai=pt.get(P),Qn=pt.get(et);st.bindFramebuffer(K.READ_FRAMEBUFFER,ne),st.bindFramebuffer(K.DRAW_FRAMEBUFFER,_t);for(let Nn=0;Nn<yt;Nn++)mn?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ai.__webglTexture,k,wt+Nn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ai.__webglTexture,k),oi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Qn.__webglTexture,ut,ee+Nn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Qn.__webglTexture,ut),k!==0?K.blitFramebuffer(q,gt,vt,J,Dt,Zt,vt,J,K.COLOR_BUFFER_BIT,K.NEAREST):oi?K.copyTexSubImage3D($e,ut,Dt,Zt,ee+Nn,q,gt,vt,J):K.copyTexSubImage2D($e,ut,Dt,Zt,q,gt,vt,J);st.bindFramebuffer(K.READ_FRAMEBUFFER,null),st.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else oi?P.isDataTexture||P.isData3DTexture?K.texSubImage3D($e,ut,Dt,Zt,ee,vt,J,yt,Me,fe,ve.data):et.isCompressedArrayTexture?K.compressedTexSubImage3D($e,ut,Dt,Zt,ee,vt,J,yt,Me,ve.data):K.texSubImage3D($e,ut,Dt,Zt,ee,vt,J,yt,Me,fe,ve):P.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,ut,Dt,Zt,vt,J,Me,fe,ve.data):P.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,ut,Dt,Zt,ve.width,ve.height,Me,ve.data):K.texSubImage2D(K.TEXTURE_2D,ut,Dt,Zt,vt,J,Me,fe,ve);K.pixelStorei(K.UNPACK_ROW_LENGTH,ke),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,In),K.pixelStorei(K.UNPACK_SKIP_PIXELS,gr),K.pixelStorei(K.UNPACK_SKIP_ROWS,si),K.pixelStorei(K.UNPACK_SKIP_IMAGES,tr),ut===0&&et.generateMipmaps&&K.generateMipmap($e),st.unbindTexture()},this.copyTextureToTexture3D=function(P,et,rt=null,at=null,k=0){return ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,et,rt,at,k)},this.initRenderTarget=function(P){pt.get(P).__webglFramebuffer===void 0&&Gt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Gt.setTextureCube(P,0):P.isData3DTexture?Gt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Gt.setTexture2DArray(P,0):Gt.setTexture2D(P,0),st.unbindTexture()},this.resetState=function(){y=0,S=0,T=null,st.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(t),e.unpackColorSpace=Je._getUnpackColorSpace()}};function q0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new He,l=0;for(let f=0;f<n.length;++f){let u=n[f],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in u.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(u.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in u.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(u.morphAttributes[h])}if(t){let h;if(e)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,f),l+=h}}if(e){let f=0,u=[];for(let d=0;d<n.length;++d){let h=n[d].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+f);f+=n[d].attributes.position.count}c.setIndex(u)}for(let f in s){let u=X0(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){let h=[];for(let v=0;v<o[f].length;++v)h.push(o[f][v][d]);let g=X0(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function X0(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){let f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*e}let o=new t(s),a=new un(o,e,i),c=0;for(let l=0;l<n.length;++l){let f=n[l];if(f.isInterleavedBufferAttribute){let u=c/e;for(let d=0,h=f.count;d<h;d++)for(let g=0;g<e;g++){let v=f.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(f.array,c);c+=f.count*e}return r!==void 0&&(a.gpuType=r),a}var on={yuelu:[-648.25,7,-1163.61],lunan:[0,0,0],xiaoxiang:[493,.1,1139]},cs=[-1450,1340,-1730,1500],Tv=[{id:"yuelu",name:"岳麓山校区",bounds:[-791,515,-554,733],places:[{name:"南校门",x:283.5,z:720,type:"gate",to:null,yaw:.17671,pitch:.136,door:[283,716]},{name:"和平楼",x:268,z:6,type:"class",to:null,yaw:.10674,pitch:.2,door:[267.5,2]},{name:"本部图书馆",x:211,z:197,type:"library",to:null,yaw:.02381,pitch:.235,door:[211,193]},{name:"荷花池",x:42,z:-141,type:"cafe",to:null,yaw:-.48251,pitch:.04,door:[45,-143.5]},{name:"升华大道",x:9,z:24,type:"landmark",to:null,yaw:-.07677,pitch:.085,door:[9.5,20]},{name:"观云池",x:248,z:401,type:"landmark",to:null,yaw:.15326,pitch:.03,door:[247.5,400.5]},{name:"运动场",x:-153,z:-29,type:"range",to:null,yaw:-.19469,pitch:.04,door:[-152,-33]},{name:"往麓南 · 麓山南路",x:283.5,z:715,type:"lunan",to:"lunan",routeId:"lushannan",yaw:3.07917,pitch:-.03,door:[283.5,719]}]},{id:"xiaoxiang",name:"潇湘校区",bounds:[-907,837,-1252,347],places:[{name:"东门",x:771,z:-172,type:"gate",to:null,yaw:2.0452,pitch:.096,door:[767.5,-170]},{name:"九孔桥",x:415,z:-86,type:"landmark",to:null,yaw:1.8483,pitch:.05,door:[411,-85]},{name:"图书馆",x:173,z:-38,type:"library",to:null,yaw:-1.43573,pitch:.303,door:[210.8,-43.3]},{name:"D 座",x:0,z:135,type:"studio",to:null,yaw:0,pitch:.107,door:[0,131]},{name:"滨水步道",x:99,z:134,type:"landmark",to:null,yaw:-.73997,pitch:.04,door:[101.5,131]},{name:"情人坡",x:113,z:112.5,type:"landmark",to:null,yaw:-.85844,pitch:.04,door:[116,110]},{name:"一食堂",x:-114,z:-30.5,type:"cafe",to:null,yaw:2.59673,pitch:.21,door:[-116,-27]},{name:"体育场",x:-605,z:-454,type:"range",to:null,yaw:1.74703,pitch:.057,door:[-609,-453.5]},{name:"宿舍建设区",x:-386,z:98,type:"landmark",to:null,yaw:-.33324,pitch:.14,door:[-383.5,94]},{name:"A 座",x:0,z:-109,type:"class",to:null,yaw:0,pitch:.17,door:[0,-117.85]},{name:"B 座",x:23,z:-46,type:"study",to:null,yaw:0,pitch:.2,door:[23,-50]},{name:"C 座",x:-12,z:-18,type:"gallery",to:null,yaw:-2.55359,pitch:.18,door:[-10,-14.5]},{name:"数学与统计学院",x:362,z:238.5,type:"math",to:null,yaw:-1.17471,pitch:.24,door:[365.5,237]},{name:"物理学院",x:349,z:207,type:"physics",to:null,yaw:-1.1842,pitch:.24,door:[352.5,205.5]},{name:"往麓南 · 校内路线（问渠/体育场）",x:-560,z:-760,type:"lunan",to:"lunan",routeId:"campus_inner",yaw:-2.42,pitch:-.03,door:[-555,-752]},{name:"建筑与艺术学院",x:352.5,z:88.5,type:"art",to:null,yaw:-1.19746,pitch:.22,door:[366.72,82.93]},{name:"往麓南 · 校外路线（北二门/后湖）",x:0,z:-225,type:"lunan",to:"lunan",routeId:"qingshui_outer",yaw:0,pitch:-.03,door:[0,-229]}]},{id:"lunan",name:"麓南校区",bounds:[-324,384,-577,505],places:[{name:"半月湖",x:172,z:-162.5,type:"landmark",to:null,yaw:.93737,pitch:.02,door:[169,-162.5]},{name:"文法楼",x:98,z:-145,type:"class",to:null,yaw:2.973,pitch:.095,door:[97.5,-141]},{name:"荷风亭",x:165,z:-222,type:"cafe",to:null,yaw:2.5346,pitch:.006,door:[162.5,-218.5]},{name:"升华园",x:-179,z:61,type:"landmark",to:null,yaw:-1.15257,pitch:.025,door:[-175.5,59.5]},{name:"楚怡路",x:91,z:-299,type:"library",to:null,yaw:-.4869,pitch:.095,door:[93,-302.5]},{name:"南校体育场",x:201,z:-45,type:"range",to:null,yaw:-.93911,pitch:.025,door:[204,-47.5]},{name:"往岳麓山 · 麓山南路",x:43,z:-557,type:"yuelu",to:"yuelu",routeId:"lushannan",yaw:.09967,pitch:-.03,door:[42.5,-561]},{name:"往潇湘 · 校内路线（升华南门）",x:-4.4,z:379.6,type:"xiaoxiang",to:"xiaoxiang",routeId:"campus_inner",yaw:-2.95,pitch:-.035,door:[-2.5,388]},{name:"第二教学楼",x:154,z:-285,type:"study",to:null,yaw:0,pitch:.18,door:[154,-289.5]},{name:"往潇湘 · 校外路线（清水路/后湖）",x:-2.2,z:390.5,type:"xiaoxiang",to:"xiaoxiang",routeId:"qingshui_outer",yaw:-2.72,pitch:-.035,door:[2,404]}]}],Vn=Tv.map(n=>{let[t,e,i]=on[n.id],[r,s,o,a]=n.bounds;return{id:n.id,name:n.name,origin:on[n.id],localBounds:n.bounds,bounds:[r+t,s+t,o+i,a+i],places:n.places.map((c,l)=>({...c,campusId:n.id,campusName:n.name,localIndex:l,x:+(c.x+t).toFixed(2),z:+(c.z+i).toFixed(2),door:[+(c.door[0]+t).toFixed(2),+(c.door[1]+i).toFixed(2)]}))}}),Ll=Vn.flatMap(n=>n.places);var th=on,eh=[{id:"lushannan",a:"yuelu",b:"lunan",name:"麓山南路",shortName:"麓山南路（市政）",mode:"municipal",halfWidth:4.5,color:"#38bdf8",desc:"岳麓山南校门 ⇄ 麓南楚怡路北口（市政主干道 · 红绿灯与交警查头盔）",points:[[-364.55,5.1,-445.61],[-364,5.11,-438.8],[-355.5,5.14,-437.8],[-339,5.17,-441.5],[-322.5,5.22,-443.4],[-312.47,5.27,-445.5],[-262.66,5.52,-456.51],[-237.23,5.63,-461.46],[-204.07,5.7,-468.9],[-185.15,5.75,-474.3],[-165.83,5.79,-481.49],[-81.56,5.44,-523.21],[-36.49,5.21,-543.03],[-14.92,5.13,-552.2],[9.1,5.04,-560.99],[29.87,4.98,-568.4],[39.9,4.96,-571.4],[42.1,4.85,-566.8],[42.6,4.77,-562.5]]},{id:"campus_inner",a:"lunan",b:"xiaoxiang",name:"校内路线 · 问渠长廊",shortName:"校内路线（不查头盔）",mode:"campus",halfWidth:4.2,color:"#34d399",desc:"升华公寓南门出大门右拐 ⇄ 问渠长廊 / 副体育场 / 体育馆 / 鸟巢 → A/B/C/D座（校内不查头盔）",points:[[-4.4,.08,379.6],[-2.2,.1,390.5],[-2.5,.12,404.5],[-15.5,.13,413.2],[-35,.14,412],[-52.5,.14,401.5],[-62.5,.15,389.5],[-67,.15,379]]},{id:"qingshui_outer",a:"lunan",b:"xiaoxiang",name:"清水路 · 后湖校外路线",shortName:"校外路线（查头盔）",mode:"municipal",halfWidth:4.8,color:"#fbbf24",desc:"升华南门出大门左拐清水路 → 升华天桥 → 后湖小区（中南最大食堂）→ 靳江路红绿灯与交警 → 潇湘北二门（A座）",points:[[-4.4,.08,379.6],[-2.2,.1,390.5],[3.5,.13,408],[22,.16,434],[56,.18,466],[108,.2,498],[178,.22,526],[264,.22,566],[352,.21,618],[426,.2,682],[472,.18,756],[490.5,.16,836],[493,.15,914]]}],us=eh.map(n=>{let t=new Ns(n.points.map(c=>new $(...c))),e=t.getLength(),i=Math.max(18,Math.ceil(e/2)),r=t.getSpacedPoints(i),s=n.halfWidth,o=r.map((c,l)=>{let f=r[Math.min(l+1,i)].clone().sub(r[Math.max(0,l-1)]).normalize();return{c,dir:f,side:new $(f.z,0,-f.x).normalize(),t:l/i}});function a(c,l){let f=1/0,u=0,d=0,h=1;for(let g=0;g<i;g++){let v=r[g],p=r[g+1],m=p.x-v.x,E=p.z-v.z,A=c-v.x,x=l-v.z;if(Math.abs(A)>32||Math.abs(x)>32)continue;let M=m*m+E*E,y=M>1e-6?sn.clamp((A*m+x*E)/M,0,1):0,S=(A-y*m)**2+(x-y*E)**2;S<f&&(f=S,u=v.y+(p.y-v.y)*y,d=(g+y)/i,h=Math.sign(E*A-m*x))}return{d:Math.sqrt(f),h:u,t:d,side:h,w:s}}return{...n,S:o,n:i,len:e,width:s,at:a,lights:[]}});function Y0(n,t,e){let i=th[n];if(!i)return[t.slice(),e.slice()];let r=[],s=[],o=(c,l)=>n==="lunan"?c<-330||c>390||l<-585||l>495:n==="yuelu"?l>-425||c>-125:n==="xiaoxiang"?l<365&&c>-330:!1;for(let c=0;c<t.length;c+=5){let l=i[0]+t[c]/10,f=i[2]+t[c+2]/10;if(o(l,f)){t[c+1]=-3e4,t[c+3]=1;continue}for(let u of us){let d=Math.min(u.S[0].c.z,u.S[u.n].c.z)-60,h=Math.max(u.S[0].c.z,u.S[u.n].c.z)+60;if(f<d||f>h)continue;let g=u.at(l,f);if(g.d<g.w+5.5){t[c+1]=-3e4,t[c+3]=1;break}}}for(let c of us)if(c.a===n){if(c.id==="campus_inner")continue;let l=10,f=c.n-8,u=7,d=11;for(let h=l;h<f;h++)for(let g of[-1,1]){if(c.id==="qingshui_outer"&&g===1&&c.S[h].t>.4&&c.S[h].t<.7)continue;let v=p=>c.S[h].c.clone().addScaledVector(c.S[h].side,g*p).sub(new $(...i));if(h%u===0){let p=v(c.width+2.8);r.push(Math.round(p.x*10),Math.round(p.y*50),Math.round(p.z*10),Math.round(740+83*Math.sin(h+g)),h%35===0?5:2)}if(h%d===1){let p=v(c.width-.75);s.push(Math.round(p.x*10),Math.round((p.y+4.6)*50),Math.round(p.z*10))}}}let a=(c,l)=>{let f=new Int16Array(c.length+l.length);return f.set(c),f.set(l,c.length),f};return[a(t,r),a(e,s)]}function $0(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let r=new yi(i);return r.colorSpace=Tn,r}function Av(n,t){let e=new Pe,i=new Xe({color:1516884,roughness:.65}),r=new Xe({color:12513892,emissive:5078031,emissiveIntensity:.45,roughness:.4}),s=new Xe({color:16317180,roughness:.5}),o=new Xe({color:15843995,roughness:.72}),a=new oe(new gn(.17,.19,.86,8),i);a.position.y=.43,e.add(a);let c=new oe(new Ze(.48,.58,.28),r);c.position.y=1.14,e.add(c);let l=new oe(new ci(.16,12,10),o);l.position.y=1.58,e.add(l);let f=new oe(new gn(.19,.17,.11,12),s);f.position.y=1.73,e.add(f);let u=new oe(new Ze(.12,.46,.12),r);u.position.set(.32,1.35,.1),u.rotation.z=-.75,e.add(u);let d=new Xe({color:16347926,emissive:8138002,emissiveIntensity:.25,roughness:.55});for(let h of[-1.2,1.2]){let g=new oe(new is(.2,.55,10),d);g.position.set(-.6,.275,h),e.add(g)}return e.position.copy(n),e.rotation.y=t,e}function Ev(n,t){let{S:e,width:i}=n,r=new Pe,s=e[t].c,o=e[t].dir,a=Math.atan2(o.x,o.z),c=new Xe({color:3359061,roughness:.55,metalness:.2}),l=new Xe({color:988970,roughness:.5}),f=i*2+1.2,u=new oe(new Ze(f,.18,.18),c);u.position.set(0,5.2,0),r.add(u);for(let g of[-1,1]){let v=new oe(new gn(.09,.13,5.3,10),c);v.position.set(g*(f/2),2.65,0),r.add(v)}let d={red:new Ue({color:3870479}),yellow:new Ue({color:3878667}),green:new Ue({color:2278750})};for(let g of[-1,1])for(let v of[-1.8,1.8]){let p=new oe(new Ze(.44,1.18,.26),l);p.position.set(v,5.05,g*.16),r.add(p);for(let[m,E]of[["red",.34],["yellow",0],["green",-.34]]){let A=new oe(new mo(.13,14),d[m]);A.position.set(v,5.05+E,g*.3),g<0&&(A.rotation.y=Math.PI),r.add(A)}}let h=new Ue({color:15857145});for(let g=-i+.6;g<=i-.6;g+=1.05){let v=new oe(new yn(.46,2.8),h);v.rotation.x=-Math.PI/2,v.position.set(g,.03,0),r.add(v)}return r.position.copy(s),r.rotation.y=a,{group:r,mats:d}}function Cv(n){let{S:t,n:e,width:i}=n,r=new Pe,s=[[],[]],o=n.mode==="campus",a=o?5068379:4147022,c=14210498,l=4019292,f=(y,S=0,T=0)=>t[y].c.clone().addScaledVector(t[y].side,S).add(new $(0,T,0));function u(y,S,T=0){let b=new ae(S),_=new Float32Array(y.attributes.position.count*3);for(let w=0;w<_.length;w+=3)b.toArray(_,w);y.setAttribute("color",new un(_,3)),y.deleteAttribute("uv"),s[T].push(y.index?y.toNonIndexed():y)}function d(y,S,T,b,_,w,D,F=0){let B=f(y,S,T),V=t[y].dir;u(new Ze(b,_,w).rotateY(Math.atan2(V.x,V.z)).translate(...B),D,F)}function h(y,S,T,b,_=0,w=e){let D=[],F=[];for(let V=_;V<=w;V++)if(D.push(...f(V,y,T),...f(V,S,T)),V!==w){let I=(V-_)*2;F.push(I,I+2,I+1,I+2,I+3,I+1)}let B=new He;B.setAttribute("position",new we(D,3)),B.setIndex(F),B.computeVertexNormals(),u(B,b)}h(-i,i,.01,a);for(let y of[-1,1]){h(y*(i-.22),y*(i-.1),.022,c),h(y*i,y*(i+1.9),.04,o?10396573:9866110,1,e-1),o||h(y*(i+1.9),y*(i+26),-.14,6255687,4,e-4);for(let S=2;S<e-2;S++)d(S,y*(i+.08),.03,.16,.13,1.95,c),S%10===2&&(d(S,y*(i+.26),2.35,.11,4.7,.11,l),d(S,y*(i-.34),4.7,1.25,.11,.17,l),d(S,y*(i-.86),4.6,.6,.1,.34,16773050,1)),o&&S%2===0&&S>3&&S<e-3&&d(S,y*(i-.08),.45,.09,.82,1.65,14870768)}for(let y=2;y<e-2;y++)o?y%2===0&&h(-.08,.08,.024,3462041,y,y+1):y%3===0&&h(-.07,.07,.024,16436245,y,y+1);if(o){for(let y=-i+.6;y<=i-.6;y+=1.05)d(2,y,.028,.45,.02,2.4,16317180,1),d(e-2,y,.028,.45,.02,2.4,16317180,1);d(5,0,.04,i*1.7,.06,.38,16436245),d(e-5,0,.04,i*1.7,.06,.38,16436245),d(Math.round(e*.32),i+1.35,1.35,2.2,2.7,2.4,15857145),d(Math.round(e*.32),i+1.35,2.78,2.6,.22,2.8,1013358),d(Math.round(e*.32),i+1.35,1.55,2.26,.9,1.6,3718648,1)}if(n.id==="qingshui_outer"){let y=Math.round(e*.2);d(y,0,5.35,i*2+3.8,1.15,3.2,2450411),d(y,0,6.15,i*2+3.8,.22,3.4,9684477),d(y,-(i+2),2.65,.75,5.3,2.6,6583435),d(y,i+2,2.65,.75,5.3,2.6,6583435),d(y,-(i+3.5),1.8,2.2,3.6,5.2,4674921),d(y,i+3.5,1.8,2.2,3.6,5.2,4674921);let S=[16115411,15326409,15853016,14673899,15984850],T=[15680580,16096779,1096065,3900150,15485081,16347926],b=0;for(let w=Math.round(e*.42);w<=Math.round(e*.68);w+=7){let D=S[b%S.length],F=T[b%T.length],B=7.2+b%3*2.2;d(w,i+6.2,B/2,7.4,B,10.5,D),d(w,i+2.45,3.4,.35,1.05,9.6,F,1),d(w,i+2.55,1.4,.22,2.6,8.2,16708551,1),b++}for(let w=Math.round(e*.4);w<=Math.round(e*.72);w+=2)d(w,0,.46,.12,.88,1.8,15857145);for(let w=Math.round(e*.32);w<=Math.round(e*.56);w+=12)d(w,-(i+7.5),3.2,7,6.4,11,14078929),d(w,-(i+7.5),6.6,7.4,.38,11.4,1013358);let _=Math.max(4,e-6);d(_,-(i+1.2),2.4,1.4,4.8,1.6,14078929),d(_,i+1.2,2.4,1.4,4.8,1.6,14078929),d(_,0,5,i*2+3.6,.85,1.5,805486)}for(let y=0;y<2;y++){if(!s[y].length)continue;let S=y?new Ue({vertexColors:!0}):new Xe({vertexColors:!0,side:An,roughness:.74}),T=new oe(q0(s[y]),S);T.receiveShadow=T.castShadow=!y,T.name=y?"道灯与招牌":"联络路 · 沥青与街景",r.add(T)}function g(y,S,T,b,_,w,D){let F=$0(1024,256,(V,I,N)=>{V.fillStyle=_,V.fillRect(0,0,I,N),V.strokeStyle=w,V.lineWidth=8,V.strokeRect(12,12,I-24,N-24),V.fillStyle="#f8fffe",V.textAlign="center",V.font="bold 78px Microsoft YaHei",V.fillText(T,I/2,114),V.font="bold 46px Microsoft YaHei",V.fillStyle=D,V.fillText(b,I/2,196)}),B=new oe(new yn(5.6,1.4),new Ue({map:F}));B.position.copy(f(y,0,4.85)).addScaledVector(t[y].dir,-S*.14),B.lookAt(f(Math.max(0,Math.min(e,y-S)),0,4.85)),r.add(B)}let v={lunan:"麓南校区",yuelu:"岳麓山校区",xiaoxiang:"潇湘校区"},p=n.id==="campus_inner"?[3,Math.round(e/2),e-3]:[6,Math.round(e*.5),e-6],m=new Xe({color:l,roughness:.6}),E=o?"#065f46":"#0c4a6e",A=o?"#6ee7b7":"#7dd3fc",x=o?"#a7f3d0":"#fde047",M=o?"校内路线 · 限速25 · 不查头盔":"校外市政路 · 查头盔（按U）· 罚款¥20";for(let y of p){let S=i*2+1,T=new oe(new Ze(S,.16,.16),m);T.position.copy(f(y,0,4.82)),T.rotation.y=Math.atan2(t[y].dir.x,t[y].dir.z),r.add(T);for(let w of[-1,1]){let D=new oe(new gn(.08,.12,4.85,9),m);D.position.copy(f(y,w*(S/2),2.42)),r.add(D)}let b=n.id==="qingshui_outer"?"↑ 潇湘北二门（直达A座）":n.id==="campus_inner"?"↑ 潇湘·问渠/体育场（校内）":"↑ "+v[n.b],_=n.id==="qingshui_outer"?"↑ 麓南·升华公寓（经后湖）":n.id==="campus_inner"?"↑ 麓南·升华南门（校内）":"↑ "+v[n.a];g(y,1,b,M,E,A,x),g(y,-1,_,M,E,A,x)}if(n.id==="qingshui_outer"){let y=Math.round(e*.55),S=$0(768,192,(b,_,w)=>{b.fillStyle="#9a3412",b.fillRect(0,0,_,w),b.strokeStyle="#fed7aa",b.lineWidth=8,b.strokeRect(10,10,_-20,w-20),b.fillStyle="#fff7ed",b.textAlign="center",b.font="bold 64px Microsoft YaHei",b.fillText("后湖小区 · 小吃街",_/2,86),b.font="42px Microsoft YaHei",b.fillStyle="#fde68a",b.fillText("“中南最大的食堂” · 前方北二门直通A座",_/2,152)}),T=new oe(new yn(4.8,1.2),new Ue({map:S}));T.position.copy(f(y,i+1.9,3.6)),T.rotation.y=Math.atan2(t[y].dir.x,t[y].dir.z)-Math.PI/2,r.add(T)}if(n.lights=[],!o){let y=n.id==="qingshui_outer"?[Math.round(e*.34),Math.round(e*.78)]:[Math.round(e*.48)];for(let S of y){let T=Ev(n,S);r.add(T.group),n.lights.push(T.mats);let b=f(S,i-.85,0),_=Math.atan2(-t[S].side.x,-t[S].side.z);r.add(Av(b,_))}}return r}function Z0(n,t,{toast:e}){let i=new Pe;n.add(i);for(let d of us)d.group=Cv(d),i.add(d.group);let r=null;function s(d,h){let g=!1;for(let v of us){let p=v.at(d,h);if(p.d<p.w-.05)return p.h;p.d<p.w+1.15&&p.t>.035&&p.t<.965&&(g=!0)}return g?-999:null}function o(d,h,g=24){for(let v of us)if(v.at(d,h).d<v.width+g)return!0;return!1}function a(d,h,g,v,p=9.5){let m=d.geometry?.boundingBox;if(!m)return!1;let E=m.min.x+h,A=m.max.x+h,x=m.max.y+g,M=m.min.z+v,y=m.max.z+v;if(x<g+1)return!1;let S=[];for(let _ of us){let w=!1;for(let D=2;D<=_.n-2;D+=3){let F=_.S[D].c,B=_.width+p+4;if(F.x>=E-B&&F.x<=A+B&&F.z>=M-B&&F.z<=y+B){w=!0;break}}w&&S.push(_)}if(!S.length)return!1;let T=d.geometry.attributes.position.array,b=T.length>18e3?9:3;for(let _=0;_<T.length;_+=b){let w=T[_]+h,D=T[_+1]+g,F=T[_+2]+v;for(let B of S){let V=B.at(w,F),I=B.id==="qingshui_outer"&&V.t>.36&&V.t<.74?p+5.5:p;if(V.t>.025&&V.t<.975&&V.d<V.w+I&&D>V.h+.65)return!0}}return!1}function c(d,h=null){if(!th[t.id]||!th[d]||t.id===d)return null;let g=t.id==="lunan"?d:"lunan",v=t.campuses.find(p=>p.id===t.id)?.places||[];if(h){let p=v.find(m=>m.to===g&&m.routeId===h);if(p)return p}return v.find(p=>p.to===g)||null}function l(d,h,g=null){let v=d.places[h];if(!v)return!1;if(t.id===d.id&&!g)return r=null,t.nav=v,e("导航至 "+v.name),!0;let p=c(d.id,g);if(!p)return r=null,t.nav=v,e("跨校直连导航至 "+d.name+" · "+v.name),!0;r={row:d,index:h,routeId:g||p.routeId||null},t.nav=p;let m=p.routeId==="campus_inner"?"（校内路线 · 不查头盔）":p.routeId==="qingshui_outer"?"（校外清水路/后湖 · 需戴头盔）":"";return e("已导航至 "+p.name+m+" · 沿路无缝直达 "+d.name),!0}function f(){let d=t.signalState?.color||"green";for(let h of us)if(!(!h.group?.visible||!h.lights?.length))for(let g of h.lights)g.red.color.setHex(d==="red"?15680580:3870479),g.yellow.color.setHex(d==="yellow"?16436245:3878667),g.green.color.setHex(d==="green"?2278750:998174)}function u(){if(i.visible=!t.room,t.street=null,t.campusRouteText="",!t.room){for(let d of us){if(!d.group)continue;let h=d.at(t.x,t.z);if(d.group.visible=t.sky||h.d<1150,!(t.sky||t.rush||h.d>=h.w+.35)&&h.t>.012&&h.t<.988){let v=-Math.sin(t.yaw)*d.S[Math.round(h.t*d.n)].dir.x-Math.cos(t.yaw)*d.S[Math.round(h.t*d.n)].dir.z>=0,p=v?d.b:d.a,m=Math.round((v?1-h.t:h.t)*d.len),E=t.campuses.find(A=>A.id===p)?.name||p;d.mode==="municipal"?(t.street=d.name,t.roadText=`沿 ${d.name} 前往 ${E}　·　${m} m（校外路需戴头盔）`):t.campusRouteText=`校内路线（不查头盔）前往 ${E}　·　${m} m`}}if(r){if(t.id===r.row.id)t.nav=r.row.places[r.index],r=null;else if(t.nav?.to&&Math.hypot(t.x-t.nav.x,t.z-t.nav.z)<14){let d=c(r.row.id,r.routeId);d&&d!==t.nav&&(t.nav=d)}}f()}}return{group:i,paths:us,origins:th,specs:eh,groundAt:s,nearAnyRoad:o,chunkIntrudesRoad:a,update:u,navigate:l,clear:()=>{r=null},reset:()=>{r=null,t.street=null,t.campusRouteText=""},attach:()=>{}}}var Dl=Math.PI*2,Ma;function Dn(){return Ma=Math.imul(1664525,Ma)+1013904223>>>0,Ma/4294967296}function Rv(){Ma=608;let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");function e(r,s,o,a,c){let l=r+o*Math.cos(a),f=s+o*Math.sin(a);if(c>0&&(t.strokeStyle="#bdd594",t.lineWidth=.45+c*.29,t.beginPath(),t.moveTo(r,s),t.lineTo(l,f),t.stroke()),c>0){for(let u of[-1,1])e(l,f,o*(.62+.14*Dn()),a+u*(.15+Dn()*.8),c-1);c%2===0&&e(l,f,.73*o,a+.14*Dn(),c-1)}else for(let u=0;u<13;u++){let d=.69+Dn()*.31;t.fillStyle="rgb("+[236*d,255*d,211*d].join(",")+")",t.beginPath(),t.ellipse(l+Dn()*34-17,f+Dn()*32-16,3+5*Dn(),1.45+2.25*Dn(),a+2*Dn()-1,0,Dl),t.fill()}}for(let r=0;r<7;r++)e(128,137,33,Dl*r/7,3);let i=new yi(n);return i.anisotropy=2,i}var Iv=[5534777,11877212,6522430,9085255,6916167,11290159,4745540];function Pv(n,t,e=!1){Ma=987+n*120;let i=[],r=[],s=[],o=[],a=new ae(Iv[n]),c=new ae(7361344),l=n<=1;function f(p,m,E,A,x=0,M=0){i.push(p,m,E),r.push(A.r,A.g,A.b),s.push(x,M)}function u(p,m,E,A,x){if(e)return;let M=m.clone().sub(p).normalize(),y=new $(.18,.14,1).cross(M).normalize(),S=y.clone().cross(M),T=t===0?7:4,b,_;for(let w=0;w<=T;w++){let D=y.clone().multiplyScalar(Math.cos(Dl*w/T)).addScaledVector(S,Math.sin(Dl*w/T)),F=p.clone().addScaledVector(D,E),B=m.clone().addScaledVector(D,A);if(w)for(let V of[b,_,B,B,F,b])f(V.x,V.y,V.z,x);b=F,_=B}}function d(p,m,E,A,x,M,y){if(o.push([i.length/3,p,m,E,A,x,M]),e){for(let _=0;_<5;_++){let w=_*2.4+p*32,D=.68+.83*Dn(),F=p+A*.73*Math.cos(w),B=E+M*.73*Math.sin(w),V=m+x*(Dn()*.95-.32);for(let[I,N]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let U=I*Math.sin(w)+N*Math.cos(w)*Math.cos(D),Q=-I*Math.cos(w)+N*Math.sin(w)*Math.cos(D);f(F+U*A*.94,V+N*x*1.06*Math.sin(D),B+Q*M*.94,y,(I+1)/2,(N+1)/2)}}o[o.length-1].push(i.length/3);return}let S=t>=2?5:6,T=t?3:4,b;for(let _=0;_<=T;_++){let w=Math.PI*(_/T-.5),D=[];for(let F=0;F<S;F++){let B=Dl*(F+.34*_)/S,V=Math.sin(w),I=(.82+.42*Dn())*Math.cos(w),N=y.clone().multiplyScalar(.61+V*.22+Dn()*.33);D.push([p+A*I*Math.cos(B),m+x*V,E+M*I*Math.sin(B),N])}if(b)for(let F=0;F<S;F++){let B=(F+1)%S;if(_>1)for(let V of[b[F],D[F],b[B]])f(...V);if(_<T)for(let V of[D[F],D[B],b[B]])f(...V)}b=D}o[o.length-1].push(i.length/3)}let h=(p,m,E)=>new $(p,m,E);if(!l&&t!==3){let p=h(.002,.36,-.002);u(h(0,-.045,0),p,.024,.014,c),u(p,h(.015,.8,.008),.015,.005,c),t===0&&u(h(0,-.025,0),h(7e-4,.12,-7e-4),.025,.022,new ae(13684160))}if(t===3){let p=n===4?.21:.43;l||u(h(0,-.045,0),h(.013,.44,0),.027,.012,c),d(.01,l?.48:.65,0,p,l?.48:.37,p,a)}let g=t===0?l?11:26:t===1?14:t===3?0:6;for(let p=0;p<g;p++){Ma=987+n*120+Math.imul(p,31943);let m=p/g,E=2.39996*p,A=(l?.35:n===4?.115:.265)*Math.sqrt(1-m)*(.6+Dn()*.65),x=Math.sin(E)*A,M=Math.cos(E)*A,y=(l?.297:n===3?.488:.526)+m*(l?.42:.36)+(Dn()-.5)*.105;t===0&&!l&&u(h(.003,.26+m*.4,0),h(x,y,M),.009,.002,c);let S=(l?.395:n===4?.133:.176)*(.89+Dn()*.39)*(t===2?1.38:1),T=n===3&&m<.44?.226:l?.32:n===4?.206:.168,b=a.clone().multiplyScalar((.64+m*.46+Dn()*.33)*(e?1.46:1));if(b.r*=.84+Dn()*.39,d(x,y,M,S,T,M?S*.96:S,b),n===3&&p<g*.55&&t===0&&!e)for(let _=0;_<12;_++){let w=x+Dn()*.17-.085,D=M+Dn()*.17-.085;u(h(w,y,D),h(w+.019,.1+.26*Dn(),D-.015),.0041,.0012,b)}}let v=new He;if(v.setAttribute("position",new we(i,3)),v.setAttribute("color",new we(r,3)),e&&v.setAttribute("uv",new we(s,2)),v.computeVertexNormals(),t!==3){let p=v.attributes.normal,m=new $;for(let[E,A,x,M,y,S,T,b]of o)for(let _=E;_<b;_++)m.set((i[3*_]-A)/y,(i[3*_+1]-x)/S+.18,(i[3*_+2]-M)/T).normalize(),p.setXYZ(_,m.x,m.y,m.z)}return v}function Lv(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,r]of[[0,1],[.055,.87],[.12,.4],[.27,.137],[.59,.04],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+r+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new yi(n)}function K0(n,t){let e=new Pe,i={value:0},r={value:.03},s={value:0},o=Rv(),a=[!1,!0].map(y=>{let S=new Ri({vertexColors:!0,side:An,map:y?o:null,alphaTest:y?.38:0});return S.onBeforeCompile=T=>{Object.assign(T.uniforms,{roamTime:i,wind:r,snow:s}),T.vertexShader=`uniform float roamTime,wind,snow;
`+T.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float flex=smoothstep(.24,1.,position.y);
    transformed.x+=flex*wind*sin(2.4*roamTime+position.y*2.9+instanceMatrix[3].z);
    transformed.z+=flex*wind*.36*sin(1.78*roamTime+instanceMatrix[3].x);
    vColor.rgb=mix(vColor.rgb,vec3(.83,.91,.99),snow*flex*max(.0,normal.y*.8+.27));
   `)},S}),c=[],l=new fn,f=new ae;for(let y=0;y<7;y++){let S=[154,210,385,113,[900,300,5200,600,1200,800,3600][y]];c[y]=S.map((T,b)=>{let _=new Sr(Pv(y,b===3?0:b===4?3:b,b===3),a[b===3?1:0],T);_.frustumCulled=!1,_.count=0,_.castShadow=b<2,_.receiveShadow=!0;let w=new Us(new Float32Array(T*3),3);return _.instanceColor=w,e.add(_),_})}let u=Lv(),d=new He,h=[];for(let y=0;y<t.length;y+=3)h.push(t[y]/10,t[y+1]/50-.03,t[y+2]/10);d.setAttribute("position",new we(h,3));let g=new ns(d,new ks({color:16764803,size:3.97,transparent:!0,depthWrite:!1,map:u,blending:os}));e.add(g);let v=Array.from({length:4},()=>new Yi(16764041,0,15,1.85));v.forEach(y=>e.add(y));let p=9999,m=9999,E=-1,A=0,x=[];function M(y,S,T,b,_,w,D){i.value=b,r.value=D,s.value=w,g.visible=_>.025,g.material.opacity=_*.78;let F=e.userData.sky||0;if(Math.abs(y-p)+Math.abs(S-m)>(F?12:4)||T!==E||F!==A){p=y,m=S,E=T,A=F,c.forEach(N=>N.forEach(U=>U.count=0));let B=[.66,1,1.26][T],V=[];for(let N=0;N<n.length;N+=5){let U=n[N]*.1,Q=n[N+2]*.1,ot=Math.hypot(y-U,S-Q)/B;ot<(n[N+3]<250?F?145:107:F?808:279)&&V.push([ot,N,U,Q])}V.sort((N,U)=>N[0]-U[0]);let I=N=>{N.count>=N.instanceMatrix.count||(N.setMatrixAt(N.count,l.matrix),N.setColorAt(N.count++,f))};for(let[N,U,Q,ot]of V){let Et=n[U+3]/100,mt=n[U+4];l.position.set(Q,n[U+1]/50-.04,ot),l.scale.set(Et*(.93+.15*Math.sin(U)),Et,Et),l.rotation.y=U*8.19,l.updateMatrix(),f.setRGB(.8+.32*Math.sin(U*63),.89+.18*Math.sin(U),.82+.26*Math.cos(U*.4));let G=F?Math.hypot(N,F):N;I(c[mt][G<34?0:G<91?1:F&&G>147?4:2]),T&&G<65&&I(c[mt][3])}c.forEach(N=>N.forEach(U=>{U.visible=U.count>0,U.instanceMatrix.needsUpdate=!0,U.instanceColor.needsUpdate=!0})),x=[];for(let N=0;N<h.length;N+=3){let U=Math.abs(y-h[N])+Math.abs(S-h[N+2]);U<28&&h[N+1]<80&&x.push([U,N])}x.sort((N,U)=>N[0]-U[0]),x=x.slice(0,4)}v.forEach((B,V)=>{let I=x[V];if(B.intensity=I&&V<T+2?_*48:0,I){let N=I[1];B.position.set(h[N],h[N+1]-.38,h[N+2])}})}return{group:e,update:M,dispose(){c.forEach(y=>y.forEach(S=>{S.geometry.dispose(),S.dispose()})),o.dispose(),a.forEach(y=>y.dispose()),u.dispose(),d.dispose(),g.material.dispose()}}}var j0=()=>new Promise(n=>requestAnimationFrame(n)),J0=Promise.resolve();function Dv(n){let t=J0.then(()=>Uv(n));return J0=t.catch(()=>{}),t}function Uv(n){return new Promise((t,e)=>{let i=document.createElement("script"),r=()=>{i.remove(),delete window.ROAM_ZONE};window.ROAM_ZONE=(s,o)=>{if(r(),s!==n)return e(Error("校区数据错误"));let a=atob(o),c=new Uint8Array(a.length);for(let l=0;l<a.length;l++)c[l]=a.charCodeAt(l);t(new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())},i.src="data/"+n+".js",i.onerror=()=>{r(),e(Error("找不到 "+i.src))},document.head.appendChild(i)})}async function Q0(n,t,e){let i=new Pe,r=[];e(.08);let s=await Dv(n);e(.26);let o=new DataView(s).getUint32(0,!0)+4,a=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,o-4))),{w:c,h:l,trees:f,lights:u,chunks:d,bounds:h,rate:g}=a,v=a.faceMaterials==="u16";if(v&&!Array.isArray(a.materials))throw Error("缺少校区材质表");let p=new Int16Array(s,o,c*l).slice();o+=c*l*2;let m=new Int16Array(s,o,f*5);o+=f*10;let E=new Int16Array(s,o,u*3);o+=u*6;function A(_,w){let D=Math.round((_-h[0])*g),F=Math.round((w-h[2])*g);return D<1||F<1||D>=c-1||F>=l-1?-999:p[D+F*c]/100}function x(_,w,D=.32,F=10){for(let B=0;B<F*26;B++){let V=B*2.399963,I=B===0?0:Math.sqrt(B/26*F),N=_+Math.sin(V)*I,U=w+Math.cos(V)*I,Q=b.ground(N,U);if(!(Q<-200)&&[[D,0],[-D,0],[0,D],[0,-D]].every(([ot,Et])=>Math.abs(b.ground(N+ot,U+Et)-Q)<.48))return[N,U,Q]}return null}await j0();for(let _=0;_<d.length;_++){let[w,D,F,B,V,I,N,U]=d[_],Q=new Uint16Array(s,o,w*9);o+=w*18;let ot=new Uint8Array(s,o,w*4);o+=w*4;let Et=v?new Uint16Array(s,o,w):null;if(v&&(o+=w*2),D===2&&w<5)continue;let mt=new Float32Array(w*9),G=new Uint8Array(w*12);for(let X=0,ft=0,O=0;X<w;X++,O+=4)for(let Kt=0;Kt<3;Kt++){mt[ft]=Q[ft]*I+F,mt[ft+1]=Q[ft+1]*N+B,mt[ft+2]=Q[ft+2]*U+V,ft+=3;let Nt=X*12+Kt*4;G[Nt]=ot[O],G[Nt+1]=ot[O+1],G[Nt+2]=ot[O+2],G[Nt+3]=ot[O+3]}let it=new He;it.setAttribute("position",new un(mt,3)),it.setAttribute("tint",new un(G,4,!0)),Et&&(it.userData.materialIds=Et.slice(),it.userData.materialNames=a.materials),it.boundingBox=new li(new $(F,B,V),new $(F+65535*I,B+65535*N,V+65535*U)).expandByScalar(.004),it.computeBoundingSphere();let Y=new oe(it,t);Y.receiveShadow=!0,Y.castShadow=D<2;let{center:lt,radius:tt}=it.boundingSphere;i.add(Y),r.push({mesh:Y,x:lt.x,z:lt.z,radius:tt,tier:D}),_%120===60&&(e(.3+.45*_/d.length),await j0())}if(o!==s.byteLength)throw Error("模型校验失败");e(.8);let M=K0(...Y0(n,m,E)),y={time:0,wind:.03};M.group.traverse(_=>{_.isInstancedMesh&&(_.userData.parkTree=!0,_.userData.parkMotion=y)}),i.add(M.group);function S(_,w,D,F,B,V,I){let N=[.64,1,1.42][D];for(let U=0;U<r.length;U++){let Q=r[U],ot=[408,156,55,129,490][Q.tier]*N+Q.radius;Q.mesh.visible=(Q.x-_)**2+(Q.z-w)**2<ot*ot}M.update(_,w,D,F,B,V,I),y.time=F,y.wind=I}function T(){for(let _ of r)_.mesh.geometry.dispose();M.dispose(),i.clear()}let b={root:i,ground:A,near:x,update:S,dispose:T,tiles:r,park:M,grid:p,H:a};return b}var Sa={yuelu:[-780,-1070],lunan:[25,-40],xiaoxiang:[420,960]};function nh(n,t,e,i,r=0){let[s,,o]=on[n],a=e-s,c=i-o,l=t.H.bounds;if(a<l[0]-r||a>l[1]+r||c<l[2]-r||c>l[3]+r)return!1;let f=sn.clamp(a,l[0]+1,l[1]-1),u=sn.clamp(c,l[2]+1,l[3]-1);return t.ground(f,u)<-100?!1:n==="xiaoxiang"?c>=-260-r||a<=-340+r&&c>=-860-r:!0}async function tm(n,t,e){let i=new Pe,r={},s=["yuelu","lunan","xiaoxiang"],o={yuelu:"岳麓山校区",lunan:"麓南校区",xiaoxiang:"潇湘校区"};for(let x=0;x<s.length;x++){let M=s[x],y=x/s.length,S=1/s.length,T=await Q0(M,n,D=>e(y+D*S*.92,`正在融合 ${o[M]} (${x+1}/3)`)),[b,_,w]=on[M];T.id=M,T.origin=on[M],T.root.position.set(b,_,w);for(let D of T.tiles)D.cid=M,D.wx=D.x+b,D.wz=D.z+w,D.culled=!1;r[M]=T,i.add(T.root)}e(.94,"正在缝合三校区边界并剔除重叠外围块");let a=[],c=0;for(let x of s){let M=r[x],[y,S,T]=on[x];for(let b of M.tiles){if(b.tier===4){a.push(b);continue}if(nh(x,M,b.wx,b.wz,0)){if(x==="xiaoxiang"&&nh("lunan",r.lunan,b.wx,b.wz,18)){b.culled=!0,b.mesh.visible=!1,c++;continue}}else{let w=!1;for(let D of s)if(D!==x&&nh(D,r[D],b.wx,b.wz,48)){w=!0;break}if(!w){let D=Math.hypot(b.wx-Sa[x][0],b.wz-Sa[x][1]);for(let F of s){if(F===x)continue;if(Math.hypot(b.wx-Sa[F][0],b.wz-Sa[F][1])+40<D){w=!0;break}}}if(!w&&t?.chunkIntrudesRoad?.(b.mesh,y,S,T,10.5)&&(w=!0),w){b.culled=!0,b.mesh.visible=!1,c++;continue}}a.push(b)}}let l=null;function f(x){l=x}function u(x,M){if(t){let y=t.groundAt(x,M);if(y!==null)return y}if(l){let y=l(x,M);if(y>0)return on.xiaoxiang[1]+y}for(let y of["lunan","yuelu","xiaoxiang"]){let S=r[y],[T,b,_]=on[y],w=x-T,D=M-_,F=S.H.bounds;if(w<F[0]||w>F[1]||D<F[2]||D>F[3])continue;let B=S.ground(w,D);if(B>-100){if(y==="xiaoxiang"&&D<-260&&w>-340)continue;return B+b}}{let y=r.xiaoxiang,[S,T,b]=on.xiaoxiang,_=y.ground(x-S,M-b);if(_>-100)return _+T}return-999}function d(x,M,y=.32,S=10){for(let T=0;T<S*26;T++){let b=T*2.399963,_=T===0?0:Math.sqrt(T/26*S),w=x+Math.sin(b)*_,D=M+Math.cos(b)*_,F=u(w,D);if(!(F<-200)&&[[y,0],[-y,0],[0,y],[0,-y]].every(([B,V])=>Math.abs(u(w+B,D+V)-F)<.48))return[w,D,F]}return null}function h(x,M){for(let T of["lunan","yuelu","xiaoxiang"])if(nh(T,r[T],x,M,12))return T;let y="lunan",S=1/0;for(let T of s){let b=Math.hypot(x-Sa[T][0],M-Sa[T][1]);b<S&&(S=b,y=T)}return y}function g(x,M,y,S,T,b,_){let w=[.64,1,1.42][y];for(let D of s){let F=r[D],[B,,V]=on[D],I=x-B,N=M-V,U=F.H.bounds,Q=I<U[0]?U[0]-I:I>U[1]?I-U[1]:0,ot=N<U[2]?U[2]-N:N>U[3]?N-U[3]:0,Et=Math.hypot(Q,ot);if(F.root.visible=Et<1250,!!F.root.visible){for(let mt=0;mt<F.tiles.length;mt++){let G=F.tiles[mt];if(G.culled){G.mesh.visible=!1;continue}if(G.tier===4&&D==="xiaoxiang"&&M<220){G.mesh.visible=!1;continue}let it=[460,170,58,136,560][G.tier]*w+G.radius;G.mesh.visible=(G.wx-x)**2+(G.wz-M)**2<it*it}F.park.group.visible=Et<460,F.park.group.visible&&F.park.update(I,N,y,S,T,b,_)}}}function v(x){for(let M of s){let y=r[M];y.root.visible=!0,y.park.group.visible=!0,y.park.group.userData.sky=x}}function p(){for(let x of s)r[x].dispose();i.clear()}let m=a.map(x=>({mesh:x.mesh,x:x.wx,z:x.wz,radius:x.radius,tier:x.tier,cid:x.cid})),E={id:"unified",bounds:cs},A={group:{userData:{sky:0}}};return e(1,"三校区统一大世界构建完成"),{root:i,zones:r,ground:u,near:d,campusAt:h,update:g,setSkyLOD:v,setHillProvider:f,dispose:p,tiles:m,park:A,H:E}}var ih=(...n)=>new $(...n),w5=sn.clamp,nm=`
float rnd(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z); }
float noiz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),f.x),f.y); }
float fbm(vec2 p){
 mat2 r=mat2(1.6,-1.2,1.2,1.6); float v=.5*noiz(p);p=r*p;v+=.25*noiz(p);p=r*p;v+=.125*noiz(p);p=r*p;v+=.0625*noiz(p);return v; }
`,im=`
uniform vec3 skyHigh, horizon, sunDir, sunTint;
uniform float track;
uniform float night, rain, snow, dusk, aurora, storm, glow, t;
vec3 horizonAt(vec3 rd){
 float u=clamp(rd.y,0.,1.);
 float s=max(0.,dot(rd,sunDir));
 vec3 col=mix(horizon,skyHigh,pow(smoothstep(-.015,.81,u),.42));
 return col+sunTint*glow*(.59*pow(s,8.)+.9*pow(s,83.)+3.5*pow(s,811.)+16.*smoothstep(.99982,.99991,s));
}
vec3 auroras(vec3 rd) {
 float x=atan(rd.x,rd.z);
 float arc=rd.y-.34-.128*sin(3.*x+.23*t)-.057*sin(9.*x+.3*t);
 float band=exp(-abs(arc)*6.)*smoothstep(-.062,.046,arc)*(.72+.28*sin(x*6.+.28*t));
 return vec3(.065,.88,.62)*band*(.48+.73*noiz(vec2(x*76.+t,.07*t))) + vec3(.27,.12,.49)*exp(-abs(arc-.21)*9.)*.55;
}
`,kv=`varying vec3 ray;
`+nm+im+`
void main(){
 vec3 d=normalize(ray);
 vec3 col=horizonAt(d);
 float height=max(d.y,.018);
 vec2 co=d.xz/(height+.10);
 if(d.y>0.){
  float star=rnd(floor(co*135.));
  col+=night*(1.-rain)*smoothstep(.99945,1.,star)*pow(max(.0,sin(d.y*3.)),.6)*1.8;
  col+=aurora*auroras(d);
  vec2 w=co*1.48+vec2(.012*t*(1.+storm*5.),.005*t);
  float density=fbm(w*vec2(.73,1.15))+.09*fbm(w*4.);
  float cover=clamp(.21+rain*.61+snow*.62+storm*.2,0.,1.);
  float alpha=smoothstep(.61-cover*.48,.89-cover*.4,density);
  vec3 high=mix(vec3(1.32,1.4,1.45),vec3(1.55,.52,.23),dusk);
  high=mix(high,vec3(.134,.18,.26),rain);
  high=mix(high,vec3(.028,.04,.082),night);
  col=mix(col,high*(1.32-density*.67)+sunTint*glow*.14*max(dot(sunDir,d),0.),alpha*(1.-aurora*.78)*smoothstep(0.,.12,d.y));
 }
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;function Nv(n){let t=new Xe({side:An,flatShading:!0,roughness:.8});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=`attribute vec4 tint; varying vec4 trace; varying vec3 posW;
`+e.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);").replace("#include <begin_vertex>",`
   #include <begin_vertex>
   trace=tint;posW=(modelMatrix*vec4(position,1.)).xyz;
  `),e.fragmentShader=`varying vec4 trace; varying vec3 posW; uniform sampler2D reflection;uniform mat4 projector;uniform float plane,reflecting;
`+nm+im+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
   int tag=int(trace.w*255.+.5);
   vec3 b=trace.rgb*trace.rgb;
   vec3 n=normalize(cross(dFdx(posW),dFdy(posW)));
   vec3 V=normalize(posW-cameraPosition);float dist=distance(posW,cameraPosition);
   float up=max(n.y,0.);float rnd1=noiz(posW.xz*.38);
   vec2 uv=abs(n.y)>.62?posW.xz:vec2(abs(n.z)>abs(n.x)?posW.x:posW.z,posW.y);
   float grain=noiz(uv*47.);
   float slope=0.;
   float wet=rain*smoothstep(.67,.95,up);
   if(tag==1||tag==9){
    b*=.46+.61*fbm(uv*.57)+grain*.45;
    b*=mix(vec3(.66,.8,.72),vec3(1.13,1.02,.9),noiz(uv*.13));
    wet*=.15;
   }else if(tag==3){b*=.69+.26*grain+.23*rnd1;}
   else if(tag==4||tag==7||tag==8){
    vec2 tile=uv*(tag==7?vec2(3.25,7.8):tag==4?vec2(1.37,2.06):vec2(.61,1.12));
    if(tag==7)tile.x+=.5*mod(floor(tile.y),2.);
    vec2 border=abs(fract(tile)-.5);
    vec2 aaf=max(fwidth(tile),vec2(.0001));
    float seam=max(smoothstep(.483-aaf.x,.499+aaf.x,border.x),smoothstep(.483-aaf.y,.499+aaf.y,border.y));
    b*=.88+.105*rnd(floor(tile))+.082*grain;
    b*=1.-.41*seam*(1.-smoothstep(.01,.15,max(aaf.x,aaf.y)));
   }else if(tag==10)b*=.65+.52*noiz(uv*vec2(2.,52.));
   float frost=snow*(.83+.35*rnd1)*smoothstep(.41,.93,up);
   if(tag==3||tag==11)frost*=.48;
   if(tag==2||tag==6||tag==5)frost=0.;
   b=mix(b,vec3(.83,.883,.92),clamp(frost,0.,1.));
   b*=1.-.32*wet;
   diffuseColor.rgb=b;
  `),e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=tag==2?.155:tag==5?.24:mix(.84,.15+.2*rnd1,wet);
  `),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 R=reflect(V,n);
   vec3 refl=horizonAt(normalize(vec3(R.x,max(.0,R.y),R.z)));
   outgoingLight+=night*vec3(.017,.023,.041)*b*2.7; if(track>.02){
    vec2 field=abs(posW.xz-vec2(-148.92,740.52));
    float amt=1.-smoothstep(60.,97.,length(vec2(field.x,max(field.y-42.,0.))));
    outgoingLight+=track*amt*b*vec3(.46,.57,.67)*(.46+.58*up);
   }
   if(tag==6)outgoingLight+=trace.g<.37?vec3(2.9,.06,.01):night*vec3(4.8,3.45,1.88)+vec3(.17);
   if(tag==5){
    float sideU=abs(n.x)>abs(n.z)?posW.z:posW.x;
    vec2 co=vec2(sideU*.344,(posW.y-.66)*.262);
    float cell=rnd(floor(co));
    float shade=1.-.16*step(.7,fract(co.y*5.));
    vec3 warm=mix(vec3(1.83,1.05,.48),vec3(1.33,1.5,1.74),smoothstep(.7,1.,cell));
    vec3 inside=warm*(.30+.56*cell)*shade*(.82+.21*sin(co.x*19.));
    float lit=smoothstep(.27,.32,cell);
    outgoingLight=outgoingLight*.55+refl*(.135+.53*pow(1.-abs(dot(n,V)),3.))+night*inside*lit;
   }
   if(tag==2||wet>.09){
    float wv=tag==2?.033:.005*wet;
    vec2 p=posW.xz;
    float dx=noiz(p*vec2(1.9,14.2)+vec2(t*.42,t*.77))-.5;
    float dz=noiz(p*vec2(7.5,1.3)+vec2(t*-.46,t*.56))-.5;
    R.xz+=wv*vec2(dx,dz)*6.;
    vec3 skyRefl=horizonAt(normalize(R))+aurora*auroras(normalize(R));
    vec4 view=projector*vec4(posW.x,plane,posW.z,1.);
    vec2 scr=view.xy/max(.001,view.w)*.5+.5+wv*vec2(dx,dz);
    vec3 mir=skyRefl;
    if(reflecting>.1&&min(scr.x,scr.y)>.006&&max(scr.x,scr.y)<.994&&abs(plane-posW.y)<.52)mir=texture2D(reflection,scr).rgb;
    float f=pow(1.-abs(dot(V,n)),3.);
    if(tag==2)outgoingLight=mix(vec3(.012,.083,.082)*mix(.85,.11,night),mir,.44+.49*f);
    else outgoingLight=mix(outgoingLight,mir,wet*min(.68,.108+.10*rnd1+.5*f));
   }
   #include <opaque_fragment>
  `)},t}function em(){let n=new Float32Array(11400);for(let r=0;r<n.length;r++)n[r]=(Math.random()-.5)*[32,21,32][r%3];let t=new He;t.setAttribute("position",new un(n,3));let e=new xi({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},snow:{value:0},storm:{value:0},density:{value:1}},vertexShader:`
 uniform float t,snow,storm;varying float alpha;
 void main(){
  vec3 p=position; p-=cameraPosition;
  p.y-=t*mix(12.,1.43,snow);
  p.x+=t*(1.+storm*3.)+sin(t*1.7+p.y*.4)*snow*.6;
  p=mod(p+vec3(16.,10.5,16.),vec3(32.,21.,32.))-vec3(16.,10.5,16.);
  vec4 mv=viewMatrix*vec4(cameraPosition+p,1.);alpha=1.-smoothstep(7.,16.,length(p));
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(130./max(.1,-mv.z),2.,37.)*mix(1.,.42,snow);
 }`,fragmentShader:`
 varying float alpha;uniform float snow,storm,density;
 void main(){
  vec2 v=gl_PointCoord-.5;
  float a=snow>.1?(1.-smoothstep(.08,.48,length(v)))*.935:(1.-smoothstep(.012,.054,abs(v.x-v.y*(.1+.26*storm))))*.43;
  gl_FragColor=vec4(.85,.93,1.,a*alpha*density);
 }`}),i=new ns(t,e);return i.frustumCulled=!1,i.renderOrder=4,i}function rm(n,t,e){let i=new Nr(16773071,3.25),r=new yl(14216703,9277838,1.42),s=new ae,o=new ae,a=new ae,c=ih(),l={track:0,skyHigh:s,horizon:o,sunTint:a,sunDir:c,night:0,rain:0,snow:0,dusk:0,aurora:0,storm:0,glow:1,t:0,projector:new Ee,plane:-1,reflecting:0,reflection:null},f=Object.fromEntries(Object.entries(l).map(([V,I])=>[V,{value:I}])),u=new oe(new ci(1250,48,24),new xi({uniforms:f,side:Yn,depthWrite:!1,vertexShader:`
  varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:kv}));u.frustumCulled=!1,u.renderOrder=8;let d=em(),h=em();n.add(i,i.target,r,u,d,h),i.shadow.mapSize.set(2048,2048),i.shadow.bias=-29e-5,i.shadow.normalBias=.058,Object.assign(i.shadow.camera,{near:.4,far:240,left:-53,right:53,top:53,bottom:-53}),i.shadow.camera.updateProjectionMatrix();let g=new al(13163755,.0029),v=Nv(f),p=new _l(16773336,0,35,.39,.61,1.48);e.add(p,p.target),p.position.set(.14,-.1,-.18),p.target.position.set(0,0,-9);let m=new ir(780,438,{type:Vs}),E=new Bn,A=ih(),x=ih(),M=new nr(ih(0,1,0),0),y=new Ye,S=new Ye,T=0;function b(V,I,N){let U=e.position;if(f.reflecting.value=0,!(!I||U.y<V+.08)){if(T++%(I===2?1:2)===0){let Q=I===2?960:600;m.setSize(Q,Math.floor(Q/e.aspect)),E.copy(e,!1),E.position.y=V*2-U.y,e.getWorldDirection(x),x.y*=-1,E.up.copy(A.set(0,1,0).applyQuaternion(e.quaternion)),E.up.y*=-1,E.lookAt(x.add(E.position)),E.updateMatrixWorld(),f.projector.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),M.setComponents(0,1,0,-V-.045).applyMatrix4(E.matrixWorldInverse),y.set(M.normal.x,M.normal.y,M.normal.z,M.constant);let ot=E.projectionMatrix.elements;S.set((Math.sign(y.x)+ot[8])/ot[0],(Math.sign(y.y)+ot[9])/ot[5],-1,(1+ot[10])/ot[14]),y.multiplyScalar(2/y.dot(S)),ot[2]=y.x,ot[6]=y.y,ot[10]=y.z+1,ot[14]=y.w,f.reflection.value=null,t.setRenderTarget(m),t.render(n,E),t.setRenderTarget(null),f.reflection.value=m.texture}f.reflecting.value=1,f.plane.value=V}}let _,w,D,F=1;function B(V,I,N){let{weather:U,quality:Q}=V,ot=[V.hour,+(U==="雨夜"||U==="雷暴"),+(U==="飘雪"),+(U==="雷暴"),+(U==="极光")];U!==_&&(w=D||ot,F=D?0:1,_=U),F=Math.min(1,F+N/1.28);let Et=F*F*(3-2*F);D=ot.map((st,Tt)=>w[Tt]+Et*(st-w[Tt]));let[mt,G,it,Y,lt]=D,tt=(mt-6.28)*Math.PI/12.41,X=Math.sin(tt)*.85,ft=1-sn.smoothstep(X,-.166,.14),O=1-sn.smoothstep(Math.abs(X),.027,.32),Kt=Y*(Math.pow(Math.max(0,Math.cos(I*.813)),1160)+.54*Math.pow(Math.max(0,Math.cos(I*.813-.135)),980)),Nt=(1-G)*(.99-.96*it)*(1-ft*.92),K=new ae;s.set(4427476).lerp(K.set(4281990),O).lerp(K.set(7440023),G).lerp(K.set(10728131),it).lerp(K.set(464176),ft),o.set(14477551).lerp(K.set(16754793),O).lerp(K.set(10006207),G).lerp(K.set(14280170),it).lerp(K.set(3491173),ft).multiplyScalar(1+Kt*4),a.set(16772559).lerp(K.set(16750676),O*.88),c.set(Math.cos(tt),X,.37+.33*Math.sin(tt)).normalize();let At=!!V.room;n.fog=At?null:g,g.color.copy(o),g.density=(.0028+ft*.0014+G*.0051+it*.0062)*[1.48,1,.8][Q],u.visible=!At,u.position.copy(e.position),i.visible=!At,i.castShadow=!At&&Q>0;let dt=Math.round(e.position.x),bt=Math.round(e.position.z);i.target.position.set(dt,Math.round(e.position.y)-2,bt),i.position.copy(i.target.position).addScaledVector(ft>.65?A.set(-.67,.56,.42).normalize():c,110),i.intensity=(3.51*(1-.5*O)*(1-ft)+.14*ft)*(1-G*.94)*(1-it*.74)+Kt*1.83,i.color.copy(a).lerp(K.set(9615103),ft),r.color.set(14413311).lerp(K.set(9680114),ft),r.groundColor.set(11248021).lerp(K.set(7433874),ft),r.intensity=(1.36-.3*O+.3*it)*(1-ft*.56)*(1-.13*G)+Kt*2,At&&(r.color.set(16777215),r.groundColor.set(16774383),r.intensity=1.25),p.intensity=V.flashlight?190:0,t.toneMappingExposure=At?1.12:1.07+ft*.18;for(let[st,Tt]of Object.entries({track:V.id==="xiaoxiang"?ft:0,night:Math.min(1,ft+O*.31),rain:G,snow:it,dusk:O,storm:Y,aurora:lt,glow:Nt,t:I}))f[st].value=Tt;for(let st of[d,h]){let Tt=st===d,pt=Tt?it:G;st.visible=!At&&pt>.001;let Gt=st.material.uniforms;Gt.t.value=I,Gt.snow.value=+Tt,Gt.storm.value=Y,Gt.density.value=pt}return{night:f.night.value,wind:.012+.065*Y+.011*G,snow:it,rain:G}}return{update:B,reflect:b,material:v,U:f}}var sm={map:"M3 5 9 3 15 6 21 4v15l-6 2-6-3-6 2ZM9 3v15m6-12v15",nav:"M20.6 3.4 3 10.7l7.3 3 3 7.3z",pin:"M19 9.6C19 15 12 21 12 21S5 15 5 9.6a7 7 0 1 1 14 0ZM14.5 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",cross:"M6 6l12 12M6 18 18 6",plus:"M5 12h14M12 5v14",minus:"M5 12h14",down:"m6 9 6 6 6-6",forward:"M4 12h15m-6-6 6 6-6 6",next:"m9 6 6 6-6 6",tick:"m4.5 12 5 5 10-10",ok:"M21 12a9 9 0 1 1-9-9q2.5 0 4 1M8 11l4 4 9-10",full:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",exit:"M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5",locate:"M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM12 2v3m0 14v3M2 12h3m14 0h3m-7 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",sound:"M11 4 6 9H3v6h3l5 5ZM15 8q4 4 0 8M18 5q6.8 7 0 14",mute:"M11 4 6 9H3v6h3l5 5ZM15 10l5 5m-5 0 5-5",sun:"M16.4 12a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 0 1 8.8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",rain:"M5.3 14A4.4 4.4 0 0 1 6 5.6a6.5 6.5 0 0 1 12.2 2.8 3.2 3.2 0 0 1 .6 6.3M9 14l-1.5 5m6-5-2 7M17 16l-1 3",snow:"M12 2v20m-3-18 3 3 3-3M9 20l3-3 3 3M3 7l18 10M3 17 21 7M3 10l4-1-1-4M18 19l-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1",sunset:"M2 17h20M6 21h12M6 14a6 6 0 0 1 12 0M12 3v2M4 6l2 2m12 0 2-2M2 12l1.5.5M22 12l-1.5.5",moon:"M20.7 13.4A9.1 9.1 0 0 1 10.6 3.3a9 9 0 1 0 10.1 10.1ZM18 2v6m-3-3h6",storm:"M6 16H5a4.1 4.1 0 0 1 .7-8.2 6.5 6.5 0 0 1 12.5.2A4 4 0 0 1 19 16h-2m-4-6-4 6h5l-4 6",clock:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2",tune:"M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",view:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",mouse:"M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 6v4",help:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9.5a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1-1.5 2.1m0 2.6v.2",key:"M2 5h20v14H2ZM5 9h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4m-14 3h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4M8 15h8",coin:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 8l3 4 3-4M9 12h6m-6 3h6m-3-3v5",stamp:"M8 6.5a4 4 0 1 1 8 0c0 2-1.8 3.6-1.8 5.5H18q3 0 3 3v2H3v-2q0-3 3-3h3.8C9.8 10.1 8 8.5 8 6.5ZM5 21h14",target:"M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 1v3h3",talk:"M20 13a5 5 0 0 1-5 5h-4l-6 3 .8-4A5 5 0 0 1 3 13V9a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5ZM7.5 11h.3m3.6 0h.3m3.6 0h.3",bike:"M8 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM4 12h4l2 4h2q4 0 4-7L15 5h-3M4 8h5",scanner:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5M2 12h20",camera:"M3 7h4l2-3h6l2 3h4v13H3Zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",coffee:"M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Zm14 1h1a3 3 0 1 1 0 6h-1M6 3v2m4-2v2m4-2v2",flash:"M7 3h10v4l-2 4v10H9V11L7 7Zm0 4h10m-5 6v2",book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",gate:"M2 7h20M4 4h16M2 20h4V7H3v13m19 0h-4V7h3v13M7 7v4h10V7",art:"M2 8l10-5 10 5ZM4 11v7m5-7v7m6-7v7m5-7v7M2 21h20",leaf:"M5 17C1 7 12 8 20 3c2 11-3 20-13 16M3 21l12-10",home:"M3 11 12 3l9 8m-16-1v10h5v-6h4v6h5V10",flag:"M5 22V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0"},Re=(n,t=20)=>`<svg aria-hidden="true" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${sm[n]||sm.pin}"/></svg>`,om=`<svg class="r-logo" viewBox="0 0 52 52" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M3 14L17 20 33 14 48 20V45L33 39 17 45 3 39ZM17 20v25m16-31v25" stroke="currentColor" stroke-width="2.25"/>
 <path d="M32 3a10 10 0 0 0-10 10c0 7 10 16 10 16s10-9 10-16A10 10 0 0 0 32 3Z" fill="var(--mint)"/><circle cx="32" cy="13" r="4.3" fill="#123445"/></svg>`,td={晴日:"sun",晚霞:"sunset",雨夜:"rain",飘雪:"snow",极光:"moon",雷暴:"storm"},ed=["收起","扫描仪","AK47","运动手枪","相机","饮品"],nd=["流畅","均衡","精致"],Gn=n=>String(n??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),rh=n=>String(n).padStart(2,"0"),id=n=>Math.round(n*60)%1440,Ul=n=>rh(Math.floor(n/60))+":"+rh(n%60),Pi=(n,t,e)=>Math.min(e,Math.max(t,n)),rd=n=>n>999?(n/1e3).toFixed(1)+" km":Math.round(n)+" m";function qe(n,t){t=String(t??""),n.textContent!==t&&(n.textContent=t)}function Ao(n,t,e){n.classList.contains(t)!==!!e&&n.classList.toggle(t,!!e)}function jn(n,t){n.hidden!==!!t&&(n.hidden=!!t)}function Gs(n,t){Ao(n,"r-active",t),n.getAttribute("aria-pressed")!==String(!!t)&&n.setAttribute("aria-pressed",!!t)}var en=(n,t,e,i="")=>`<button type="button" data-cmd="${n}" class="${i}" aria-label="${Gn(t)}" title="${Gn(t)}">${e}</button>`,Zi=n=>`<kbd>${Gn(n)}</kbd>`;function Fv(n){let t={art:"手作",math:"建模",physics:"实验",studio:"排练",gallery:"展览",study:"自习",lunan:"通行",yuelu:"通行",xiaoxiang:"通行",class:"教室",library:"阅览室",range:"靶场",cafe:"咖啡店"}[n.type];return t?"<em>"+t+"</em>":""}function Bv(n){return{gate:"gate",class:"book",library:"book",range:"target",cafe:"coffee",park:"leaf",shop:"coffee",pond:"leaf",garden:"leaf",sport:"target",stadium:"target",home:"home"}[n?.type]||(/门/.test(n?.name)?"gate":/湖|塘|池|亭|山|坡|桥|滨水/.test(n?.name)?"leaf":"art")}var kl=(n,t,e)=>`<header class="r-titlebar"><span class="r-title-icon">${Re(n,23)}</span><h2>${t}</h2><small>${e}</small>
  ${en("close","关闭 (Esc)",Zi("Esc")+Re("cross"),"r-exit")}</header>`;function Ov(n){let t=["#489fdd","#855080","#243753","#738fa8","#202953","#28334a"][n],e=["#c4e9fc","#ff9c5e","#466789","#e2edf3","#5987ad","#8985a1"][n],i='<path d="M15 31q13-6 21-5c5-9 11-2 18-2 11 0 14 4 18 7M110 22q20-5 32-2l22 2" fill="white" opacity=".5"/>',r=n===3,s=n===2||n===5,o=Array.from({length:38},(a,c)=>{let l=(41*c+33+c*c*8)%164,f=(c*89+23)%76;return s?`<path d="M${l} ${f}l-4 9" stroke="#bfe8ff" stroke-width=".8"/>`:`<circle cx="${l}" cy="${f}" r="${r?c%3*.7+.5:.65}" fill="white"/>`}).join("");return`<svg class="r-sketch" viewBox="0 0 164 96" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs>
    <linearGradient id="shine${n}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${t}"/><stop offset=".6" stop-color="${e}"/></linearGradient>
    ${n===4?'<linearGradient id="curtain" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6efde2" stop-opacity=".1"/><stop offset="1" stop-color="#60ffbb"/></linearGradient>':""}</defs>
    <rect width="164" height="96" fill="url(#shine${n})"/>
    ${n===0||n===1?`<circle cx="41" cy="${n?40:25}" r="12" fill="#fff5d8"/>${i}`:""}
    ${n===4?'<path d="M-10 38C50 73 80-33 169 39V-1H-10Z" fill="url(#curtain)" opacity=".88"/><path d="M-10 29C60 43 110 0 164 42V-1H-10Z" fill="url(#curtain)" opacity=".5"/>':""}
    ${n===5?'<path d="M60 0 35 32l12-2-10 23 21-29-14 2L63 0Z" fill="#eefbff"/>':""}
    <path d="M-1 36 18 38 40 52 63 44 86 50 118 27 129 32 143 25 165 32V97H0Z" fill="${r?"#91aac0":"#23415d"}" opacity=".58"/>
    <path d="M0 45Q30 60 50 59Q80 68 100 50Q130 42 165 46V96H0Z" fill="${r?"#b6cedb":"#1f3242"}"/>
    <g fill="${r?"#63778d":"#182a38"}">
      <path d="M87 58v-16l-6-2h41l-6 2v16h-3V42H90v16zM96 40v-8h11v8h-2v-5h-7v5z"/>
      <path d="M79 41q14 0 22.5-16 8.5 16 22.5 16l-1.5 1H79zM95 42h13v15H95z"/>
      <path d="M0 56Q35 72 68 59T165 55V96H0Z"/>
    </g>
    <path d="M88 56h27v2H88ZM78 40h47v1H78Z" fill="${r?"#fff":"#293f4a"}"/>
    <g opacity="${r?.96:.55}">${r||s||n===4?o:""}</g>
  </svg>`}function zv(){let n=Array.from({length:36},(t,e)=>`<path transform="rotate(${e*10} 48 48)" d="M48 5v${e%9===0?8:e%3===0?5:2}"/>`).join("");return`<div class="r-optics" hidden>
    <div class="r-thirds"><i></i><i></i><i></i><i></i></div>
    <div class="r-safe"><b></b><b></b><b></b><b></b></div>
    <div class="r-photo-head">
      <div class="r-body-name">${Re("camera",21)}<strong>湘行</strong><span>PNG</span></div>
      <div class="r-photo-where">${Re("pin",17)}<span></span><time></time></div>
    </div>
    <div class="r-exposure">
      <div class="r-focal" title="35 mm 等效焦距"><small>等效焦距</small><span><strong></strong> mm</span></div>
      <div class="r-shoot">
        <i></i><strong></strong><em>滚轮变焦</em><em>按住右键拉近</em>
      </div>
      <div class="r-fold">${Zi("C")}<span>隐藏</span>${en("fold","收起相机 (Q)",Zi("Q")+"收起")}</div>
    </div>
    <div class="r-snap" hidden>${Re("tick",16)}已拍摄</div>
    <div class="r-curtain" hidden></div>
  </div>
  <div class="r-meter" hidden>
    <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="48" cy="48" r="37" stroke-width=".9" opacity=".35"/>
      <g stroke-width="1.25" opacity=".75">${n}</g>
      <g stroke-width="2.2" stroke-linecap="round" stroke="var(--signal)">
        <path d="M28 38V28h10m20 0h10v10m0 20v10H58m-20 0H28V58"/>
        <circle cx="48" cy="48" r="1.6" fill="var(--signal)" stroke-width="1"/>
      </g>
    </svg>
    <div class="r-surface">
      <div><i></i><span></span></div>
      <div><strong></strong><em>m</em><small></small></div>
    </div>
  </div>`}function Vv(n){let t=E=>n.querySelector(E),e=t(".r-hud"),i=t(".r-optics"),r=t(".r-focal strong"),s=t(".r-photo-where span"),o=t(".r-photo-where time"),a=t(".r-shoot strong"),c=t(".r-snap"),l=t(".r-curtain"),f=t(".r-meter"),u=t(".r-surface i"),d=t(".r-surface span"),h=t(".r-surface strong"),g=t(".r-surface small"),v=0,p=0,m="";return E=>{let A=E.item===4,x=E.item===1;if(jn(i,!A),jn(f,!x),Ao(e,"r-camera",A),A){let M=Pi(Number(E.photoFov)||65,1,175),y=window.innerWidth/Math.max(1,window.innerHeight),S=Math.hypot(36,24)/(2*Math.tan(M*Math.PI/360)*Math.hypot(y,1));qe(r,Math.round(S)),qe(s,E.place?`${E.campus}　/　${E.place}`:E.campus),qe(o,Ul(id(E.hour))),qe(a,E.locked?"左键快门":"左键快门 · 右键锁定"),Ao(i,"r-ready",E.locked);let T=Pi(Number(E.shutter)||0,0,1);return v!==T&&(T>v&&(p=performance.now()+950),jn(l,!T),l.style.opacity=String(.46*T),v=T),jn(c,performance.now()>p),!0}if(x){let M=E.scan,y=!!M?.label&&Number.isFinite(M.distance)&&M.distance>=0;Ao(f,"r-sampled",y);let S=y&&/^#[a-f0-9]{6}$/i.test(M.color)?M.color.toUpperCase():"";m!==S&&(u.style.backgroundColor=S,m=S),qe(d,y?M.label:"未命中表面"),qe(h,y?M.distance.toFixed(M.distance<10?2:M.distance<100?1:0):"—"),qe(g,S)}return!1}}function Gv(){let n=[1,2,3,4,5].map(t=>en("item"+t,ed[t]+" ("+t+")",Zi(t)+`<span>${ed[t]}</span>`,"r-gear")).join("");return`<div class="r-hud">
    <div class="r-place">${om}<div><div class="r-campus"><span id="r-campus"></span><i></i><span id="r-mode"></span></div><h1 id="r-place"></h1></div></div>
    <div class="r-objective" hidden>${Re("flag",16)}<span></span></div>
    <div class="r-toolbar">
      ${en("settings","时间、天气与画质 (Tab)",'<span id="r-meteo"></span><span id="r-weather"></span><time></time>'+Re("down",15),"r-square r-condition")}
      ${en("mute","切换声音",Re("sound"),"r-square r-audio")}
      ${en("fullscreen","切换全屏",Re("full"),"r-square r-full")}
      ${en("help","查看操作 (H)",Re("help"),"r-square r-help")}
      ${en("playmenu","校园玩法 (P)",Re("flag")+"<span>玩法</span>"+Zi("P"),"r-square r-mapbtn")}
      ${en("map","校园地图 (M)",Re("map")+"<span>导航</span>"+Zi("M"),"r-square r-mapbtn")}
    </div>
    <div class="r-status"><div id="r-money">${Re("coin",16)}<b></b></div><div id="r-count">${Re("stamp",16)}<b></b></div></div>
    <div class="r-mark" hidden>${Re("pin",20)}<span></span><small></small></div>
    <div class="r-combat" hidden>${Re("target")}<span></span></div>
    <div class="r-reticle" hidden></div>${zv()}
    <div class="r-bottom">
      <div class="r-hint">${Re("mouse",16)}<span id="r-how"></span><i></i><span id="r-move">WASD 移动</span><i></i>${en("view","切换人称 (V)","V 切换视角")}<i></i>${en("help","操作指南 (H)","H 操作")}</div>
      <div class="r-bar">${n}<i></i>${en("item0","收起道具 (Q)",Zi("Q")+"<span>收起</span>","r-gear")}
        <div class="r-light">${Zi("F")+Re("flash",17)}<span>照明</span></div></div>
    </div>
    <div class="r-readout" hidden><span id="r-readout-title"></span><div><strong></strong><small></small></div></div>
    ${en("interact","互动 (E)",Zi("E")+"<span></span>","r-prompt")}
  </div>`}function Hv(){let n=Array.from({length:18},(t,e)=>`<path d="M-50 ${255-e*8} C 259 ${585-e*16} 496 ${46-e*6} 1010 ${320-e*16} S1350 ${304-e*22} 1550 ${260-e*20}"/>`).join("");return`<div class="r-intro" hidden role="status">
    <svg class="r-contours" width="100%" height="100%" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#64e2cd">
      <g opacity=".11">${n}</g><g transform="translate(1440 820) rotate(180)" opacity=".14">${n}</g>
    </svg>
    <div class="r-wordmark">${om}<b>湘行</b><strong>ROAM</strong><span>中南大学 · 三校区漫游</span></div>
    <div class="r-progress"><div><span></span><b></b></div><div><i></i></div>
    <p>${Zi("M")}校园地图 ${Zi("G")}叫车 ${Zi("H")}操作指南</p></div>
  </div>`}function Wv(){let n=[["玩法 / 空中沙盒","P","L"],["移动","W","A","S","D"],["奔跑","Shift"],["跳跃 / 骑行手刹","空格"],["互动 / 上下车","E"],["叫车 / 车铃","G","B"],["离开室内","X"],["潇湘体育场计时赛","J"],["切换第一、第三人称","V"],["切换照明","F"],["转向","移动鼠标"]],t=[["使用道具 / 拍照","左键"],["保存当前画面","K"],["瞄准 / 临时拉近","右键"],["扫描仪 / 相机 / 饮品","1","4","5"],["AK47 / 运动手枪","2","3"],["换弹 / 收起","R","Q"],["校园地图 / 设置","M","Tab"],["切换天气","N"],["昼夜循环","T"],["隐藏界面 / 操作指南","C","H"],["释放鼠标 / 关闭面板","Esc"]],e=(i,r,s)=>`<section><h3>${Re(i)}${r}</h3>${s.map(([o,...a])=>`<div class="r-bind"><span>${Gn(o)}</span>${a.map(Zi).join("")}</div>`).join("")}</section>`;return`${kl("key","操作指南","CONTROLS")}
    <div class="r-bindings">${e("bike","移动与骑行",n)}${e("scanner","道具与菜单",t)}</div>
    <div class="r-guide">
      <p>${Re("map")}<span>点击画面锁定鼠标，移动鼠标转向。按 M 选地标导航或传送，下车后可进入室内。</span></p>
        <p>${Re("camera")}<span>按 4 取景，滚轮变焦，左键保存无界面的 PNG 照片，按 Q 收起。</span></p>
      <p>${Re("scanner")}<span>按 1 查看准心处的材质与距离，靠近地标后按左键收集印章。</span></p>
      <p>${Re("target")}<span>AK47 和运动手枪仅有无伤特效，前往运动靶场可挑战计分。</span></p>
    </div>
    <div class="r-actions">${en("settings","漫游设置",Re("tune",18)+"漫游设置","r-btn")}${en("map","校园地图",Re("map",18)+"校园地图","r-btn r-primary")}</div>`}function Xv(){return`${kl("tune","漫游设置","SETTINGS")}
    <div class="r-controls">
      <h3>${Re("sun",18)}天气</h3>
      <div class="r-cards">${Object.keys(td).map((n,t)=>en("weather"+t,n,Ov(t)+`<span>${n}</span><i>${Re("tick",15)}</i>`,"r-card")).join("")}</div>
      <h3>${Re("clock",18)}时间${en("cycle","切换时间流动 (T)","<i></i>昼夜循环","r-cycle")}<time></time></h3>
      <input id="r-hour" type="range" min="0" max="1439" step="1" aria-label="时刻">
      <div class="r-ticks"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
      <hr>
      <div class="r-choice"><h3>${Re("view",18)}视角</h3><div>${["第一人称","第三人称"].map((n,t)=>en("view"+t,n,n)).join("")}</div></div>
      <div class="r-choice"><h3>${Re("tune",18)}画质<small id="r-fps"></small></h3><div>${nd.map((n,t)=>en("quality"+t,n,n)).join("")}</div></div>
      <div class="r-choice">${en("mute","切换声音",'<span class="r-vic"></span>音量<small id="r-volume-val"></small>',"r-mute")}
        <input id="r-volume" type="range" min="0" max="100" step="1" aria-label="音量">
      </div>
    </div>
    <div class="r-actions">${en("spawn","传送到当前校区的第一个地标",Re("home",17)+"回到出生点","r-btn")}${en("help","操作指南",Re("key",18)+"操作指南","r-btn")}</div>`}function qv(){return`${kl("map","中南大学三校区全景大地图","UNIFIED 3-CAMPUS MAP")}
    <div class="r-tabs" role="group" aria-label="视角范围"></div>
    <div class="r-map-layout">
      <div class="r-map-world">
        <div class="r-layer"></div>
        <svg class="r-routes-svg" aria-hidden="true"></svg>
        <div class="r-player"><i></i></div>
        <div class="r-markers"></div>
        <div class="r-compass"><b>N</b><svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1 2 22l8-6Z" fill="#8ef5db"/><path d="M10 1 18 22l-8-6Z" fill="#e9fffa"/></svg></div>
        <div class="r-map-legend">
          <span><i style="background:#38bdf8"></i>麓山南路</span>
          <span><i style="background:#34d399"></i>校内路线(免盔)</span>
          <span><i style="background:#fbbf24"></i>清水路/后湖(查盔)</span>
        </div>
        <div class="r-scale"><b></b><span></span></div>
        <div class="r-map-controls">
          ${en("locate","回到我的位置",Re("locate",19))}
          ${en("fit","三校全景全览",Re("full",19))}
          ${en("in","放大",Re("plus",20))}
          ${en("out","缩小",Re("minus",20))}
        </div>
        <div class="r-you"><i></i>我的位置</div>
          <small class="r-source">© OpenStreetMap contributors · ODbL 1.0</small>
      </div>
      <aside>
        <h3>地标<span id="r-sum"></span></h3>
        <div class="r-places"></div>
        <div class="r-destination"><strong></strong><span></span></div>
        <div class="r-actions">${en("nav","开始导航",Re("nav",17)+"导航","r-btn")}${en("teleport","瞬移直达选中地标","瞬移直达"+Re("forward",18),"r-btn r-primary")}</div>
      </aside>
    </div>`}function $v(n,t,e){let i=G=>n.querySelector(G),r=G=>[...n.querySelectorAll(G)],s=i(".r-map-world"),o=i(".r-layer"),a=i(".r-routes-svg"),c=i(".r-player"),l=t().campuses,f=l.flatMap(G=>G.places),u=["xiaoxiang","yuelu","lunan"].map(G=>l.find(it=>it.id===G)).filter(Boolean);o.innerHTML=u.map(G=>`<img class="r-campus-tile" data-cid="${Gn(G.id)}" src="data/${encodeURIComponent(G.id)}.png" draggable="false" alt="${Gn(G.name)}">`).join("");let d=u.map(G=>({z:G,el:o.querySelector(`[data-cid="${G.id}"]`)})),h="all",g=f,v=-1,p=[],m=[],E=[],A=1,x=0,M=0,y=1,S=1,T=1,b=null,_=()=>{if(h==="all")return cs;let G=l.find(it=>it.id===h);return G?G.bounds:cs};function w(G,it){return[(G-x)*y+S/2,(it-M)*y+T/2]}function D(G,it,Y){G.style.transform=`translate3d(${Math.round(it)}px,${Math.round(Y)}px,0)`}function F(G){if(S<=1||T<=1)return;let it=g[v],Y=eh.map(X=>{let ft=X.points.map(([K,,At])=>w(K,At).map(dt=>dt.toFixed(1)).join(",")).join(" "),O=X.points[Math.floor(X.points.length/2)],[Kt,Nt]=w(O[0],O[2]);return`<polyline points="${ft}" fill="none" stroke="${X.color}" stroke-width="${Math.max(2.5,Math.min(6,y*9))}" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>`+(A>=1.6?`<text x="${Kt.toFixed(1)}" y="${(Nt-7).toFixed(1)}" fill="${X.color}" font-size="11" font-weight="700" text-anchor="middle" stroke="#061621" stroke-width="3" paint-order="stroke">${Gn(X.shortName)}</text>`:"")}).join(""),lt=it?(()=>{let[X,ft]=w(G.x,G.z),[O,Kt]=w(it.x,it.z);return`<line x1="${X.toFixed(1)}" y1="${ft.toFixed(1)}" x2="${O.toFixed(1)}" y2="${Kt.toFixed(1)}" stroke="#83f6d9" stroke-width="2" stroke-dasharray="6 5" opacity="0.78"/>`})():"",tt=l.map(X=>{let[ft,O,Kt,Nt]=X.bounds,[K,At]=w((ft+O)/2,(Kt+Nt)/2);return`<text x="${K.toFixed(1)}" y="${At.toFixed(1)}" fill="#d8fff6" fill-opacity="${A>2?.22:.52}" font-size="${A>2?13:15}" font-weight="700" letter-spacing="2" text-anchor="middle" stroke="#061824" stroke-width="4" paint-order="stroke">${Gn(X.name)}</text>`}).join("");a.setAttribute("viewBox",`0 0 ${S} ${T}`),a.innerHTML=Y+lt+tt}function B(){let G=t();jn(c,!1),jn(i(".r-you"),!1),D(c,...w(G.x,G.z)),c.firstElementChild.style.transform=`rotate(${-G.yaw}rad)`;let it=g[v];if(!it)return;let Y=Math.hypot(G.x-it.x,G.z-it.z);qe(i(".r-destination span"),`${it.campusName} · 距你 ${rd(Y)}`)}function V(){S=s.clientWidth,T=s.clientHeight;let[G,it,Y,lt]=cs,tt=it-G,X=lt-Y;if(y=Pi(Math.min((S-56)/tt,(T-56)/X),.001,500)*A,S<=1||T<=1)return;x=tt*y<S*.67?(G+it)/2:Pi(x,G+S*.22/y,it-S*.22/y),M=X*y<T*.67?(Y+lt)/2:Pi(M,Y+T*.22/y,lt-T*.22/y);for(let{z:dt,el:bt}of d){let[st,Tt,pt,Gt]=dt.bounds,[ie,ye]=w(st,pt);bt.style.width=(Tt-st)*y+"px",bt.style.height=(Gt-pt)*y+"px",D(bt,ie,ye)}F(t());let ft=g.map(dt=>w(dt.x,dt.z)),O=ft.map(([dt,bt])=>[dt,bt]),Kt=S>420?30:26,Nt=S>425?62:45;for(let dt=0;dt<18;dt++){let bt=!1;if(O.forEach((st,Tt)=>{A===1&&(st[0]=Pi(st[0],20,S-20),st[1]=Pi(st[1],20,T-20),st[1]>T-194&&st[0]>S-Nt-18&&(st[0]=S-Nt-18));for(let pt=Tt+1;pt<O.length;pt++){let Gt=O[pt],ie=st[0]-Gt[0],ye=st[1]-Gt[1],H=Math.hypot(ie,ye);if(H<Kt-.01){let L=(Kt-H)/2,nt=H?L*ie/H:L,Rt=H?L*ye/H:0;st[0]+=nt,st[1]+=Rt,Gt[0]-=nt,Gt[1]-=Rt,bt=!0}}}),!bt)break}let K=(dt,bt,st,Tt,pt)=>O.some(([Gt,ie],ye)=>pt!==ye&&Gt>dt-15&&Gt<dt+st+15&&ie>bt-15&&ie<bt+Tt+15);O.forEach(([dt,bt],st)=>{let Tt=p[st],pt=Tt.querySelector("em"),Gt=Tt.querySelector("span");D(Tt,dt,bt);let ie=ft[st][0]-dt,ye=ft[st][1]-bt,H=Math.hypot(ie,ye);jn(pt,H<11),H>=11&&(pt.style.transform=`rotate(${Math.atan2(ye,ie)}rad) scaleX(${H})`);let L=g[st].name.length*14+28,nt=30,Rt=Pi(dt-L/2,5,Math.max(5,S-L-5)),It=[[Rt,bt-55],[Rt,bt+25],[dt+25,bt-15],[dt-L-25,bt-15]],[Z,Yt]=It.find(([Pt,qt])=>qt>2&&qt+nt<T-2&&Pt>2&&Pt+L<S-2&&!K(Pt,qt,L,nt,st)&&!(Pt+L>S-Nt&&qt>T-185))||It[bt<60?1:0];Gt.style.left=Z-dt+13+L/2+"px",Gt.style.top=Yt-bt+13+"px"}),B();let At=[1,2,5,10,20,25,50,100,200,250,500,1e3,2e3].filter(dt=>dt*y<Math.min(110,S*.25)).pop()||1;i(".r-scale b").style.width=At*y+"px",qe(i(".r-scale span"),rd(At)),i('button[data-cmd="in"]').disabled=A>=10,i('button[data-cmd="out"]').disabled=A<=1}function I(G,it=S/2,Y=T/2){let lt=Pi(A*G,1,10),tt=lt/A;x+=(it-S/2)/y*(1-1/tt),M+=(Y-T/2)/y*(1-1/tt),A=lt,A<=1?N("all"):V()}function N(G=h){S=s.clientWidth||800,T=s.clientHeight||600;let[it,Y,lt,tt]=cs,X=Math.min((S-56)/(Y-it),(T-56)/(tt-lt)),ft=G==="all"?cs:l.find(O=>O.id===G)?.bounds||cs;if(x=(ft[0]+ft[1])/2,M=(ft[2]+ft[3])/2,G==="all")A=1;else{let O=Math.min((S-80)/(ft[1]-ft[0]),(T-80)/(ft[3]-ft[2]));A=Pi(O/Math.max(1e-4,X),1,8)}V()}function U(G,it=!1){v=G;let Y=g[G];if(!Y)return;p.forEach((X,ft)=>Gs(X,ft===G)),m.forEach((X,ft)=>Gs(X,ft===G)),qe(i(".r-destination strong"),Y.name);let lt=i(".r-places"),tt=m[G];tt&&(tt.offsetTop<lt.scrollTop||tt.offsetTop+tt.offsetHeight>lt.scrollTop+lt.clientHeight)&&(lt.scrollTop=tt.offsetTop-lt.clientHeight/2+tt.offsetHeight/2),it&&A>1.15&&(x=Y.x,M=Y.z),V()}function Q(G){let it=t();h=G,g=G==="all"?f:l.find(tt=>tt.id===G)?.places||f,E.forEach(tt=>Gs(tt,tt.dataset.scope===G)),qe(i("#r-sum"),`已收集 ${g.filter(tt=>tt.collected).length} / ${g.length}`),i(".r-places").innerHTML=g.map((tt,X)=>en("dest"+X,tt.name,Re(Bv(tt),17)+`<span>${Gn(tt.name)}</span>${G==="all"?"<em>"+Gn(tt.campusName.replace("校区",""))+"</em>":Fv(tt)}`+(tt.collected?Re("ok",16):`<small>${rh(X+1)}</small>`),"r-row"+(tt.collected?" r-done":""))).join(""),i(".r-markers").innerHTML=g.map((tt,X)=>en("dest"+X,tt.name,`<em></em><i>${tt.collected?Re("tick",15):rh(X+1)}</i><span>${Gn(tt.campusName.replace("校区",""))} · ${Gn(tt.name)}</span>`,"r-point"+(tt.collected?" r-done":""))).join(""),m=r(".r-row"),p=r(".r-point"),v=-1,N(G);let Y=0,lt=1/0;g.forEach((tt,X)=>{let ft=Math.hypot(tt.x-it.x,tt.z-it.z);ft<lt&&(Y=X,lt=ft)}),U(Y)}function ot(G){let it=t();if(G==="zone_all"&&Q("all"),G.startsWith("zone_id_")&&Q(G.slice(8)),G.startsWith("dest")&&U(+G.slice(4),!0),G==="in"&&I(1.45),G==="out"&&I(1/1.45),G==="fit"&&N("all"),G==="locate"&&(A=3.2,x=it.x,M=it.z,V()),(G==="teleport"||G==="nav")&&v>=0){let Y=g[v];Y&&e(G,{campus:Y.campusId,index:Y.localIndex})}}let Et=t();i(".r-tabs").innerHTML=['<button type="button" data-cmd="zone_all" data-scope="all" aria-label="三校全景"><span>三校全景（大地图）</span></button>',...l.map(G=>`<button type="button" data-cmd="zone_id_${Gn(G.id)}" data-scope="${Gn(G.id)}" aria-label="${Gn(G.name)}">${G.id===Et.id?"<i></i>":""}<span>${Gn(G.name)}</span></button>`)].join(""),E=r(".r-tabs button"),Q("all"),s.addEventListener("wheel",G=>{G.preventDefault(),G.stopPropagation();let it=s.getBoundingClientRect();I(Math.pow(1.22,-Math.sign(G.deltaY)),G.clientX-it.left,G.clientY-it.top)},{passive:!1}),s.addEventListener("pointerdown",G=>{G.target.closest("button")||G.button!==0||(s.setPointerCapture(G.pointerId),b=[G.clientX,G.clientY,x,M,G.pointerId],Ao(s,"r-moving",!0))}),s.addEventListener("pointermove",G=>{!b||b[4]!==G.pointerId||(x=b[2]-(G.clientX-b[0])/y,M=b[3]-(G.clientY-b[1])/y,V())}),s.addEventListener("lostpointercapture",()=>{b=null,Ao(s,"r-moving",!1)});let mt=new ResizeObserver(V);return mt.observe(s),{onCommand:ot,dispose(){mt.disconnect()},current:B}}function am(n){let t=document.createElement("div");t.id="roam-ui",t.innerHTML=Gv()+`<div class="roam-panels" hidden><div class="r-panel" role="dialog" aria-modal="true" tabindex="-1"></div></div>
    <div class="r-toast" role="status" hidden>${Re("ok",20)}<span></span></div>`+Hv(),document.body.appendChild(t);let e=Z=>t.querySelector(Z),i=e(".r-hud"),r=e(".roam-panels"),s=e(".r-panel"),o=e(".r-intro"),a=e(".r-toast"),c=Vv(t),l=e(".r-reticle"),f=e("#r-weather"),u=e("#r-meteo"),d=e(".r-toolbar time"),h=e(".r-audio"),g=e(".r-full"),v=e("#r-campus"),p=e("#r-mode"),m=e("#r-place"),E=e(".r-objective"),A=e(".r-objective span"),x=e(".r-mark"),M=e(".r-mark span"),y=e(".r-mark small"),S=e("#r-money b"),T=e("#r-count b"),b=e("#r-how"),_=e("#r-move"),w=[...t.querySelectorAll(".r-gear")],D=e(".r-light"),F=e(".r-prompt"),B=e(".r-prompt span"),V=e(".r-combat"),I=e(".r-combat span"),N=e(".r-readout"),U=e("#r-readout-title"),Q=e(".r-readout strong"),ot=e(".r-readout small"),Et=e(".r-progress i"),mt=e(".r-progress span"),G=e(".r-progress b"),it=Object.keys(td),Y,lt="",tt=null,X=[],ft,O=!0,Kt=!0,Nt=0,K=-1,At=null,dt,bt=-1,st=!1;function Tt(){jn(i,!!lt||!O||!Kt),jn(r,!lt),jn(o,Kt)}function pt(){lt&&(tt?.dispose(),tt=null,X=[],lt="",s.innerHTML="",r.className="roam-panels",Tt())}function Gt(Z,Yt){pt(),lt=Z,L(""),r.className="roam-panels r-"+Z,s.innerHTML=Yt,s.setAttribute("aria-label",s.querySelector("h2")?.textContent||""),Tt(),s.scrollTop=0,s.focus({preventScroll:!0}),s.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"translateY(0px)"}],{duration:155,easing:"ease-out"})}function ie(){let Z=Y,Yt=id(Z.hour);qe(e(".r-controls time"),Ul(Yt)),Gs(e(".r-cycle"),Z.cycle);let Pt=e("#r-hour"),qt=e("#r-volume");+Pt.value!==Yt&&(Pt.value=Yt),Pt.setAttribute("aria-valuetext",Ul(Yt));let $t=Pi(Math.round(Z.volume*100),0,100);+qt.value!==$t&&(qt.value=$t),qt.style.setProperty("--volume",$t+"%");let Ft=e(".r-vic");Ft.dataset.muted!==String(!$t)&&(Ft.innerHTML=Re($t?"sound":"mute",18),Ft.dataset.muted=String(!$t)),qe(e("#r-volume-val"),$t+"%"),qe(e("#r-fps"),Z.fps?Math.round(Z.fps)+" FPS":""),t.querySelectorAll(".r-card").forEach((Jt,de)=>Gs(Jt,it[de]===Z.weather)),t.querySelectorAll("[data-cmd^=quality]").forEach((Jt,de)=>Gs(Jt,Z.quality===nd[de])),t.querySelectorAll(".r-controls [data-cmd^=view]").forEach((Jt,de)=>Gs(Jt,Z.first===(de===0)))}function ye(Z,Yt=Y){if(Y=Yt,!!Yt)switch(Z){case"games":{let Pt=Yt.flags.slope,qt=Pt?.step??0,$t=[["charge","bolt","最后一个插座","等到空位，或拔下满电车的插头，给自己的车充电。"],["traffic","bike","下课高峰","跟着车流穿过拥堵路口，骑回升华园。"],["story","leaf","晚风有信","和林遥的四次相遇　·　"+(Pt?.done?"已结局":"第 "+(qt+1)+" 幕")+"　·　结局 "+(Pt?.ends?.length||0)+"/3"],["music","sound","草地音乐会","去 D 座排练，听辨旋律，解锁情人坡安可曲。"],["labs","book","开放日","A 座上课、解题、调试光路，或去看展。"],["hill","camera","情人坡小憩","上坡坐看晚霞。可切到第三人称拍合影。"],["route","nav","三校骑行","沿麓山南路、清水路直接跨校区。"],["sky","map","空中沙盒","拖动俯瞰校园，点选建筑飞近。按 L 随时降落。"]];Gt(Z,kl("flag","校园玩法","CAMPUS LIFE")+'<div class="r-playlist">'+$t.map(([Ft,Jt,de,se],Vt)=>en("play."+Ft,de,"<i>"+Re(Jt,21)+"</i><span><strong>"+de+"</strong><small>"+Gn(se)+"</small></span><b>0"+(Vt+1)+"</b>","r-gamecard")).join("")+"</div>");break}case"map":Gt(Z,qv()),tt=$v(s,()=>Y,n);break;case"settings":Gt(Z,Xv()),ie();break;case"help":Gt(Z,Wv());break}}function H(Z,Yt,Pt=[]){let qt=Array.isArray(Pt)&&Pt.length?Pt:[{label:"知道了"}];Gt("dialog",kl("talk",Gn(Z),"")+`<p class="r-line">${Gn(Yt)}</p><div class="r-options">${qt.map(($t,Ft)=>en("do"+Ft,$t.label,`<span>${Gn($t.label)}</span>`+Re("next",16),"r-btn")).join("")}</div>`),X=qt}function L(Z){if(clearTimeout(ft),!Z||!O&&!lt||Y?.item===4&&!lt){jn(a,!0);return}qe(a.lastElementChild,Z),jn(a,!1);let Yt=Pi(String(Z).length*106,2150,5400);a.animate([{opacity:0,transform:"translate(-50%,8px)"},{opacity:1,transform:"translate(-50%,0)"}],{duration:140}),ft=setTimeout(()=>jn(a,!0),Yt)}function nt(Z,Yt=0){Kt=!Z,Kt||(L(""),pt(),qe(mt,Z),Yt=Pi(Yt,0,1),Et.style.transform=`scaleX(${Yt})`,qe(G,Math.round(Yt*100)+"%")),Tt()}function Rt(Z){O=!!Z,O||L(""),Tt(),O&&Y&&It(Y)}function It(Z){if(Y=Z,!Kt)return;if(lt){let Ft=performance.now();Ft>=Nt+100&&(Nt=Ft,lt==="settings"&&ie(),lt==="map"&&tt.current());return}if(!O||c(Z))return;qe(v,Z.campus),qe(p,Z.seated?.outdoor?"观景中":Z.ride?"骑行中":Z.first?"第一人称":"第三人称"),qe(m,Z.place||"自由探索"),qe(A,Z.objective),jn(E,!Z.objective),Z.weather!==dt&&(dt=Z.weather,qe(f,Z.weather),u.innerHTML=Re(td[Z.weather]||"sun"));let Yt=id(Z.hour);bt!==Yt&&(bt=Yt,qe(d,Ul(Yt))),At!==!Z.volume&&(At=!Z.volume,h.innerHTML=Re(Z.volume?"sound":"mute"));let Pt=!!document.fullscreenElement;Pt!==st&&(st=Pt,g.innerHTML=Re(Pt?"exit":"full")),qe(S,Z.coins),qe(T,`${Z.stamps} / ${Z.total}`),qe(_,Z.item===1&&!Z.room?"左键收集地标":Z.ride?"WASD 骑行":"WASD 移动"),qe(b,Z.locked?"鼠标转向　·　Esc 释放":"点击画面锁定鼠标"),qe(I,Z.challenge),jn(V,!Z.challenge),K!==Z.item&&(K=Z.item,w.forEach(Ft=>Gs(Ft,Ft.dataset.cmd==="item"+Z.item))),Ao(D,"r-active",Z.flashlight);let qt=Z.item===2||Z.item===3;jn(l,!Z.locked||Z.ride||!qt),jn(N,!Z.ride&&!qt),N.hidden||(qe(U,Z.ride?"骑行速度":Z.room==="range"?ed[Z.item]:"无伤特效　·　R 换弹"),qe(Q,Z.ride?Math.round(Math.abs(Z.speed)*3.6):Z.ammo),qe(ot,Z.ride?"km/h":"/ "+Z.reserve)),jn(F,!Z.prompt),qe(B,Z.prompt);let $t=Z.focus;if(jn(x,!$t),$t){qe(M,$t.label),qe(y,rd($t.distance));let Ft=Pi($t.x,99,window.innerWidth-99),Jt=Pi($t.y,99,window.innerHeight-80),de=`translate3d(${Math.round(Ft)}px,${Math.round(Jt)}px,0) translate(-50%,-130%)`;x.dataset.tr!==de&&(x.style.transform=de,x.dataset.tr=de)}}t.addEventListener("input",Z=>{if(Z.target.id==="r-hour"){let Yt=+Z.target.value;qe(e(".r-controls time"),Ul(Yt)),n("hour",Yt/60)}Z.target.id==="r-volume"&&(qe(e("#r-volume-val"),Z.target.value+"%"),Z.target.style.setProperty("--volume",Z.target.value+"%"),n("volume",+Z.target.value/100))}),t.addEventListener("click",Z=>{if(Z.stopPropagation(),Z.target===r){n("close");return}let Yt=Z.target.closest("button");if(!Yt||Yt.disabled)return;let Pt=Yt.dataset.cmd;if(Pt==="settings"||Pt==="map"||Pt==="help")n("panel",Pt);else if(Pt==="playmenu")n("playmenu");else if(Pt.startsWith("play."))n("play",Pt.slice(5));else if(Pt==="cycle")n("cycle",!Y.cycle);else if(Pt==="spawn")n("teleport",{campus:Y.id,index:0});else if(Pt==="mute"||Pt==="fullscreen"||Pt==="close"||Pt==="interact"||Pt==="view")n(Pt);else if(Pt.startsWith("view"))Y.first!==(Pt==="view0")&&n("view");else if(Pt.startsWith("do")){let qt=X[+Pt.slice(2)]?.run;n("close"),qt?.()}else Pt==="fold"?n("item",0):Pt.startsWith("item")?n("item",+Pt.slice(4)):Pt.startsWith("weather")?n("weather",it[+Pt.slice(7)]):Pt.startsWith("quality")?n("quality",nd[+Pt.slice(7)]):tt?.onCommand(Pt);Yt.isConnected&&!lt&&Yt.blur()});for(let Z of["mousedown","pointerdown","wheel"])t.addEventListener(Z,Yt=>Yt.stopPropagation());return{update:It,open:ye,close:pt,dialog:H,toast:L,loading:nt,visible:Rt}}var Nl=new $;function ar(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Nl.copy(t),Nl[i]=0,Nl.normalize();let l=.5*o/(o+a),f=1-Nl.angleTo(n)/c;return Math.sign(Nl[e])===1?f*l:a/(o+a)+l+l*(1-f)}var Hs=class n extends Ze{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new $,l=new $,f=new $(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=u.length/6,v=new $,p=.5/o;for(let m=0,E=0;m<u.length;m+=3,E+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[m+0]=f.x*Math.sign(c.x)+l.x*s,u[m+1]=f.y*Math.sign(c.y)+l.y*s,u[m+2]=f.z*Math.sign(c.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:v.set(1,0,0),h[E+0]=ar(v,l,"z","y",s,i),h[E+1]=1-ar(v,l,"y","z",s,e);break;case 1:v.set(-1,0,0),h[E+0]=1-ar(v,l,"z","y",s,i),h[E+1]=1-ar(v,l,"y","z",s,e);break;case 2:v.set(0,1,0),h[E+0]=1-ar(v,l,"x","z",s,t),h[E+1]=ar(v,l,"z","x",s,i);break;case 3:v.set(0,-1,0),h[E+0]=1-ar(v,l,"x","z",s,t),h[E+1]=1-ar(v,l,"z","x",s,i);break;case 4:v.set(0,0,1),h[E+0]=1-ar(v,l,"x","y",s,t),h[E+1]=1-ar(v,l,"y","x",s,e);break;case 5:v.set(0,0,-1),h[E+0]=ar(v,l,"x","y",s,t),h[E+1]=1-ar(v,l,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Cn=Math.PI,vn=Cn/2,Eo=2*Cn,Yv=sn.clamp,lm=new $(0,1,0),Zv='"Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif',dn=(n,t,e,i,r,s,o=600,a="left",c=Zv)=>{n.font=o+" "+r+"px "+c,n.textAlign=a,n.textBaseline="middle",n.fillStyle=s,n.fillText(t,e,i)},Te=(n,t,e,i,r,s)=>{n.fillStyle=s,n.fillRect(t,e,i,r)},Ki=(n,t,e,i,r,s,o)=>{n.beginPath(),n.moveTo(t,e),n.lineTo(i,r),n.lineWidth=s,n.strokeStyle=o,n.stroke()},hs=(n,t,e,i,r)=>{n.beginPath(),n.arc(t,e,i,0,Eo),n.fillStyle=r,n.fill()},sd=(n,t,e,i=50,r=600)=>(s,o,a)=>{Te(s,0,0,o,a,t),dn(s,n,o*.5,a*.51,i,e,r,"center")};function Ws(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d")}function Xs(n){let t=new yi(n.canvas);return t.colorSpace=Tn,t.anisotropy=4,t}function cm(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Kv(n){let t=Ws(2048,768),e=t.createLinearGradient(0,0,0,610);e.addColorStop(0,"#77b0dc"),e.addColorStop(.55,"#e6f1f5"),e.addColorStop(.76,"#fdf0cd"),e.addColorStop(1,"#617a4d"),Te(t,0,0,2048,768,e);for(let s=0;s<3;s++){t.beginPath(),t.moveTo(0,760);for(let o=0;o<2064;o+=16)t.lineTo(o,320+32*s+24*Math.sin(o*.012+s)+15*Math.cos(o*.018+s)+8*n());t.lineTo(2048,760),t.fillStyle=["#d4e1e0","#b5c8c6","#98afa5"][s],t.fill()}for(let s=0;s<40;s++){let o=s*57-8,a=273+144*n(),c=46+150*n();Te(t,o,a,c,250,s%3?"#dac9b3":"#e0e3df"),Te(t,o+c-16,a,16,250,"#8d9c9f"),Te(t,o-3,a,c+8,5,"#fff8e7");for(let l=a+10;l<510;l+=15){Te(t,o,l,c-16,9,"#768695");for(let f=o+3;f<o+c-16;f+=9)Te(t,f,l,3,9,"#ded2c4");Te(t,o,l+9,c-16,2,"#fff2d9")}}Te(t,0,520,2048,248,"#adbb8d");let i=(s,o,a,c,l,f)=>{let u=a/180;Ki(t,s,o,s+.02*a,o-a*.8,6*u,"#625548"),Ki(t,s,o,s+.004*a,o-a*.18,7*u,"#dedbd3");for(let d=0;d<27;d++){let h=u*18,g=d*2.4,v=Math.sqrt(n())*a*.36,p=s+Math.cos(g)*v,m=o-a*.72+Math.sin(g)*v*.72;Ki(t,s,o-a*.36,p,m,2*u,"#625548"),hs(t,p,m,h,c);for(let E=0;E<28;E++){let A=n()*Eo,x=n()*h*1.8,M=Math.cos(A)*x,y=Math.sin(A)*x;hs(t,p+M,m+y,h*(.11+.29*n()),y<-h*.3&&n()>.34?f:y<h*.58?l:c)}}};for(let s=0;s<18;s++)i(s*128+n()*26,522,100+102*n(),"#456653","#8ba15a","#c1be69");for(let s=0;s<11;s++)i(s*214+n()*38,602,164+172*n(),"#294c3d","#5c883f","#9ebc52");n=cm(1479);let r=t.createLinearGradient(0,606,0,768);r.addColorStop(0,"#779590"),r.addColorStop(.47,"#8dafaa"),r.addColorStop(1,"#c1d6d5"),Te(t,0,607,2048,161,r),t.save(),t.globalAlpha=.37;for(let s=0;s<133;s++)t.drawImage(t.canvas,0,604-s,2048,1,(n()-.5)*12,607+s,2048,1);t.restore();for(let s=0;s<1180;s++){let o=609+n()*130;Te(t,n()*2048,o,8+n()*41,.54+n()*.91,s%2?"#d5f1ec55":"#214a4640")}return Te(t,0,739,2048,29,"#b8c39a"),Te(t,0,737,2048,5,"#fdf9e9"),t.filter="blur(1.8px)",t.drawImage(t.canvas,0,0),t.filter="none",Te(t,0,0,2048,768,"#eef5fa73"),Xs(t)}function jv(n){let t=Ws(512,128);Te(t,0,0,512,128,"#f3f1eb");for(let e=0;e<510;e++){let i=n()*132-2,r=n()*800-310;t.beginPath(),t.moveTo(r,i),t.bezierCurveTo(r+85,i-2,r+92,i+1,r+265,i-.3),t.lineWidth=.2+n()*1.2,t.strokeStyle=e%2?"#ffffff45":"#62290012",t.stroke()}return Xs(t)}var od=class{constructor(t,e){this.material=t,this.name=e,this.p=[],this.n=[],this.c=[],this.u=[],this.i=[],this.mat=new Ee,this.normal=new Ce,this.pos=new $,this.size=new $,this.v=new $,this.color=new ae}add(t,e,i,r,s,o,a,c,l,f){let{p:u,n:d,c:h,u:g,i:v,mat:p,v:m,normal:E}=this,A=t.attributes,x=u.length/3;p.compose(this.pos.set(e,i,r),c,this.size.set(s,o,a)),E.getNormalMatrix(p);let M=this.color.set(l);for(let y=0;y<A.position.count;y++){m.fromBufferAttribute(A.position,y).applyMatrix4(p),u.push(m.x,m.y,m.z),m.fromBufferAttribute(A.normal,y).applyMatrix3(E).normalize(),d.push(m.x,m.y,m.z);let S=this.material.isMeshBasicMaterial?1:.9+.1*m.y;if(h.push(M.r*S,M.g*S,M.b*S),this.material.map){let T=A.uv.getX(y),b=A.uv.getY(y);g.push(f?f[0]+T*f[2]:T,f?f[1]+b*f[3]:b)}}if(t.index)for(let y=0;y<t.index.count;y++)v.push(x+t.index.getX(y));else for(let y=0;y<A.position.count;y++)v.push(x+y)}flush(t){if(!this.p.length)return;let e=new He;for(let[r,s,o]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])s.length&&e.setAttribute(r,new we(s,o));e.setIndex(this.i);let i=new oe(e,this.material);i.name=this.name,t.add(i),this.p=this.c=this.u=this.i=this.n=null}};function um(n="潇湘校区"){let t="library",u=new Pe;u.name=n+" · 图书馆";let d=[-26.35,5.6,0],h=[-33+.22,33-.22,-30+.22,30-.22],g=[],v=[],p=[],m=[],E=[],A=[],x=cm(t.length*177+41),M=C=>C[Math.floor(x()*C.length)],y=[],S=[],T=(C,z)=>{C.vertexColors=!0;let j=new od(C,z);return y.push(j),j},b=T(new $n({shininess:28,specular:1710618}),"建筑与家具"),_=T(new Ri,"软装与绿植"),w=T(new $n({map:jv(x),specular:2434081,shininess:19}),"木饰面"),D=T(new $n({specular:9541273,shininess:70}),"金属"),F=T(new $n({opacity:.18,transparent:!0,specular:16777215,shininess:45,depthWrite:!1}),"玻璃"),B=T(new Ue({toneMapped:!1}),"灯具"),V=new Ze,I=new gn(1,1,1,16),N=new ci(1,12,8),U=new gn(1,1,1,6),Q=new ci(1,7,4),ot=new yn,Et=new sr(1,.082,6,24),mt=new gn(1,.72,1,14),G=new On,it=new On,Y=new qn,lt=new $,tt=(C=0,z=0,j=0)=>C||z||j?it.setFromEuler(Y.set(z,C,j,"YXZ")):G;function X(C,z,j,ht,St,Lt,Xt,jt=0,he=b,ge=0,Ae=0){he.add(V,C,z,j,ht,St,Lt,tt(jt,ge,Ae),Xt)}function ft(C,z,j,ht,St,Lt,Xt,jt,he=b,ge=0){he.add(new Hs(ht,St,Lt,1,Xt),C,z,j,1,1,1,tt(ge),jt)}function O(C,z,j,ht,St,Lt,Xt=b,jt=I){Xt.add(jt,C,z,j,ht,St,ht,G,Lt)}function Kt(C,z,j,ht,St,Lt=b){Lt.add(N,C,z,j,ht,ht,ht,G,St)}function Nt(C,z,j,ht,St=b,Lt=U){lt.set(z[0]-C[0],z[1]-C[1],z[2]-C[2]);let Xt=lt.length();Xt<1e-4||(it.setFromUnitVectors(lm,lt.normalize()),St.add(Lt,(C[0]+z[0])/2,(C[1]+z[1])/2,(C[2]+z[2])/2,j,Xt,j,it,ht))}function K(C,z,j,ht,St,Lt=b,Xt=0,jt=0){Lt.add(Et,C,z,j,ht,ht,ht,tt(Xt,jt),St)}function At(C,z,j,ht,St,Lt){let Xt=new Yi(ht,St,Lt,1.75);return Xt.position.set(C,z,j),u.add(Xt),Xt}function dt(C,z,j,ht,St,Lt=0,Xt){let jt={x:j,z:ht,kind:C,label:z,r:St,yaw:Lt};return Xt&&(jt.seat=Xt),v.push(jt),jt}let bt=(C,z,j,ht=0,St=!1)=>p.push({seed:C,x:z,z:j,yaw:ht,sit:St}),st=(C,z,j,ht)=>g.push([C-j*.5,C+j*.5,z-ht*.5,z+ht*.5]),Tt,pt,Gt,ie,ye;function H(C,z,j,ht,St,Lt,Xt,jt,he,ge=0){Gt+Xt+4>2048&&(Gt=4,ie+=ye+8,ye=0),(!pt||ie+jt+4>2048)&&(pt=Ws(2048,2048),Tt=T(new Ue({map:Xs(pt),toneMapped:!1,alphaTest:.26}),"室内标识"),Gt=4,ie=4,ye=0),pt.save(),pt.translate(Gt,ie),pt.beginPath(),pt.rect(0,0,Xt,jt),pt.clip(),he(pt,Xt,jt),pt.restore(),Tt.add(ot,C,z,j,ht,St,1,tt(Lt,ge),16777215,[(Gt+.5)/2048,1-(ie+jt-.5)/2048,(Xt-1)/2048,(jt-1)/2048]),Gt+=Xt+8,ye=Math.max(ye,jt)}let L=2048,nt=Ws(L,L);nt.scale(L/66,L/60),nt.translate(66/2,60/2);function Rt(C,z,j,ht,St=.4,Lt=.19,Xt="8,13,16"){nt.save(),nt.shadowColor="rgba("+Xt+","+St+")",nt.shadowBlur=Lt*L/66,nt.shadowOffsetX=L*2,Te(nt,C-j/2-132,z-ht/2,j,ht,"#000"),nt.restore()}function It(C,z,j,ht,St){nt.save(),nt.translate(C,z),nt.scale(j,ht);let Lt=nt.createRadialGradient(0,0,.01,0,0,1);Lt.addColorStop(0,St),Lt.addColorStop(1,"#ffffff00"),Te(nt,-1,-1,2,2,Lt),nt.restore()}let Z=3490633,Yt=1646887,Pt=13539666,qt=11975871,$t=16772548;function Ft(C,z,j=1,ht=0,St=14472902,Lt=!0){O(C,ht+.215*j,z,.226*j,.43*j,St,_,mt),O(C,ht+.426*j,z,.233*j,.05*j,St,b),O(C,ht+.455*j,z,.204*j,.009*j,4273185,_);for(let Xt=0;Xt<23;Xt++){let jt=2.39*Xt,he=.64+x()*.93,ge=.08+(1.63-he)*.34,Ae=Math.sin(jt)*j*ge,Fe=Math.cos(jt)*j*ge,ln=[C,ht+.41*j,z],Ge=[C+Ae*.5,ht+j*(he-.094),z+Fe*.5],ze=[C+Ae,ht+j*he,z+Fe];Nt(ln,ze,.006*j,5793592,_);let di=lt.set(ze[0]-Ge[0],ze[1]-Ge[1],ze[2]-Ge[2]);it.setFromUnitVectors(lm,di.normalize()),_.add(Q,...ze,j*.076,j*(.16+x()*.13),j*.026,it,M([3503437,3892767,8562506,6323764]))}ht===0&&(Rt(C,z,j*.44,j*.44,.6,.2),Lt&&st(C,z,j*.53,j*.53))}function Jt(C,z,j,ht,St,Lt,Xt){X(C,z+Lt*.5,j,ht-.008,Lt-.005,St-.007,15391940);for(let jt of[.002,Lt-.002])X(C,z+jt,j,ht,.004,St,Xt);X(C-ht/2+.003,z+Lt/2,j,.007,Lt,St,Xt)}function de(C,z,j,ht=Z){X(C,z+.01,j,.34,.018,.231,ht,0,D),X(C,z+.02,j-.032,.31,.005,.112,Yt);for(let St=0;St<5;St++)X(C,z+.023,j-.072+St*.021,.31,.002,.003,ht);X(C,z+.022,j+.063,.124,.003,.074,8620428),X(C,z+.128,j-.134,.34,.217,.015,ht,0,D,-.226),X(C,z+.128,j-.124,.315,.188,.004,3297121,0,B,-.226);for(let St=0;St<5;St++)X(C-.017,z+.162-.021*St,j-.127+St*.0047,.19-St%2*.055,.007,.003,St%2?15248755:8961740,0,B,-.226)}function se(C,z,j,ht){O(C,z+.109,j,.036,.218,ht,b),O(C,z+.213,j,.038,.009,qt,D),O(C,z+.233,j,.037,.034,Yt),O(C,z+.255,j,.016,.01,Yt)}let Vt=16777215,ct=16184559,W=13882318,Mt=11709859,Ct=10856614,Ot=6178358,Ut=12488016,xt=T(new Ri,"白石幕墙"),te=T(new Ue({toneMapped:!1}),"柔光与灯槽"),Wt=new gn(1,1,1,72),ue=new Ue({map:Kv(x),toneMapped:!1}),xe=T(ue,"山景 · 仅游戏"),Le=3.95,We=[-15,-9,-3,3,9,15,21,27],Sn=[16579835,16775921,16777210],Se=[7358522,12412460,3428187,7900550,3702912,11967350,15721164,9124645,7431253,3882564,15656923,14727798,15068405,16643820,11576985];Te(nt,-33,-30,66,60,"#a3a4a0");for(let C=-33;C<33;C+=1.2)for(let z=-30;z<30;z+=1.2)Te(nt,C+.008,z+.009,1.185,1.184,M(["#deded9","#e3e2dd","#dbdcd9","#e0e0db","#e4e5e1"]));for(let C=0;C<53e3;C++)Te(nt,x()*66-33,x()*60-30,.015+x()*.05,.024,x()>.5?"#63625c23":"#fbf6f04d");for(let C=-29;C<29;C+=3)It(-31,C,11,2.9,"#fffefea0");nt.save(),nt.translate(-33,-30),nt.transform(1,-.293,0,1,0,0);let Ke=nt.createLinearGradient(0,0,14.39,0);Ke.addColorStop(0,"#6c737a52"),Ke.addColorStop(.77,"#807e7339"),Ke.addColorStop(1,"#a29d9300");for(let C=0;C<=40;C++){let z=C%4?.123:.66;Te(nt,0,C*1.5-z*.5,14.4,z,Ke)}nt.restore();for(let C=-14;C<34;C+=6)It(C,2,5,8,"#fffaf19f");function Qe(C,z,j,ht,St=.42){st(C,z,j,ht),Rt(C,z,j+.03,ht+.03,St,.24),Rt(C,z,j+.07,ht+.07,St*.5,.69)}function pn(C,z,j=Le,ht=.82,St=.82){X(C,j/2,z,ht,j,St,Vt,0,xt),X(C,.063,z,ht+.014,.126,St+.014,Mt,0,D),X(C,.135,z,ht+.017,.01,St+.017,9469286,0,D),Qe(C,z,ht,St)}function hn(C,z,j=Le){X(C,j-.009,z,1.3,.026,.43,9342344);for(let ht=-4;ht<=4;ht++)X(C,j-.027,z+ht*.043,1.28,.018,.027,W);O(C+1.35,j-.035,z,.095,.069,W),O(C+1.35,j-.076,z,.075,.026,ct),O(C+1.35,j-.095,z,.029,.016,12671563)}function Gi(C,z,j,ht){X(C,z+.55,j,.031,1.1,ht,13166061,0,F),X(C,z+1.13,j,.067,.06,ht+.04,Ct,0,D),X(C,z+.054,j,.112,.106,ht,qt,0,D);for(let St=0;St<=ht;St+=1.5)X(C,z+.55,j-ht/2+St,.053,1.11,.042,Ct,0,D),X(C,z+.29,j-ht/2+St,.084,.52,.07,qt,0,D)}let tn=Ws(128,128);for(let C=0;C<7;C++){let z=59+Math.cos(C*2.4)*(C?38:0),j=66+Math.sin(C*2.4)*(C?41:0);Ki(tn,68,120,z,j,2,"#9a9780"),tn.save(),tn.translate(z,j),tn.rotate(C*2.4+.34);let ht=tn.createLinearGradient(-24,0,22,0);ht.addColorStop(0,"#9a9e8a"),ht.addColorStop(.48,"#c4c7ba"),ht.addColorStop(.51,"#eef1e8"),ht.addColorStop(1,"#dadcc6"),tn.beginPath(),tn.moveTo(0,-30),tn.bezierCurveTo(22,-13,20,15,0,27),tn.bezierCurveTo(-21,14,-21,-18,0,-30),tn.fillStyle=ht,tn.fill(),tn.restore()}let kt=T(new Ri({map:Xs(tn),side:An,alphaTest:.36}),"绿植 · 细枝叶");function zt(C,z,j,ht=.52){let St=[C,ht,z],Lt=j;for(let Xt=0;Xt<8;Xt++){let jt=Xt*2.4,he=[C+Math.cos(jt)*Lt*.24,ht+Lt*(.26+.19*x()),z+Math.sin(jt)*Lt*.24],ge=[C+Math.cos(jt)*Lt*(.9+x()*.37),ht+Lt*(1.34+x()*.57),z+Math.sin(jt)*Lt*(.9+x()*.37)],Ae=he.map((Fe,ln)=>Fe+(ge[ln]-Fe)*.54+(ln===1?.09:.27)*Lt*(x()-.5));Nt(St,he,.031*Lt,6706244,w),Nt(he,Ae,.021*Lt,5851969,w),Nt(Ae,ge,.011*Lt,5391157,_);for(let Fe=0;Fe<8;Fe++){let ln=x()*Eo,Ge=.22+x()*.36,ze=[ge[0]+Math.cos(ln)*Lt*Ge,ge[1]+Lt*(x()-.41)*.89,ge[2]+Math.sin(ln)*Lt*Ge];Nt(Fe%3?ge:Ae,ze,.005*Lt,6378040,_);for(let di=0;di<47;di++){let pi=x()*Eo,kr=Lt*.27*Math.sqrt(x()),ws=ze[0]+kr*Math.sin(pi),no=ze[1]+Lt*(x()-.5)*.31,Ts=ze[2]+kr*Math.cos(pi),qo=M([3498058,3895352,5800768,6782774,9218635,3163688,5006639,6918983,9875307]);kt.add(ot,ws,no,Ts,Lt*(.117+x()*.055),Lt*(.127+x()*.051),1,tt(pi,(x()-.5)*Cn,.5-x()),qo)}}}}_.material.side=An,X(-26.5,8.6+.1,0,13.3,.2,60,Vt,0,xt),X(-4.5,8.6+.1,0,31,.2,60,ct,0,xt),X(16.5,8.6+.1,13,11,.2,34,ct,0,xt),X(27.5,8.6+.1,0,11,.2,60,ct,0,xt),X(-26.5,8.6/2,30.13,13,8.6,.26,ct,0,xt),X(0,4.3,-30.12,66,8.6,.24,ct,0,xt),X(33.12,4.3,0,.24,8.6,60,Vt,0,xt),X(6.5,4.3,30.12,53,8.6,.24,Vt,0,xt);let Bt=(C,z,j,ht)=>{X(C,4.12,z,j,.34,ht,ct,0,xt),X(C,4.31,z,j,.04,ht,W)};Bt(-4.5,0,31,60),Bt(16.5,13,11,34),Bt(27.5,0,11,60),X(-20.06,4.18,0,.17,.79,60,Vt,0,xt),Gi(-20.08,4.44,0,60);for(let C=-27;C<30;C+=6){pn(-19.49,C,8.6,.97,.98),X(-32.67,4.3,C,.65,8.6,.74,15658730,0,xt),Qe(-32.67,C,.65,.74);for(let z=0;z<4;z++){let j=C-2.25+z*1.5;for(let ht of[2.07,6.4])ht<4&&j>-3&&j<3||(X(-32.95,ht,j,.043,4.18,1.49,13492974,0,F),X(-32.92,ht,j-.75,.127,4.18,.072,7892834,0,D),X(-32.88,ht+.81,j,.086,.052,1.51,Ct,0,D))}X(-32.84,4.29,C,.31,.41,6,14079440,0,D),C!==0&&X(-32.83,.09,C,.26,.18,6,qt,0,D),X(-14.4,7.06,C,.41,2.79,5.37,6911611);for(let z=0;z<6;z++)X(-14.66,7.06,C-2.5+z,.083,2.82,.067,qt,0,D);X(-15,5.04,C,1.67,1.52,6,13682618,0,w),X(-17.3,8.55,C,.12,.06,5.32,Vt,0,B)}for(let C=0;C<2;C++)xe.add(ot,-33.88,5.48,-15+30*C,30,14.85,1,tt(vn),Vt);for(let C of[-2.49,2.49]){X(-32.79,1.56,C,.044,3.09,.97,13036284,0,F);for(let z of[-.5,.5])X(-32.79,1.56,C+z,.11,3.12,.058,qt,0,D);X(-32.74,1.27,C,.02,.093,.94,14477289)}X(-32.72,3.61,0,.34,1.16,5.7,14539991),H(-32.54,3.49,0,3.65,.42,vn,688,82,sd("出  口     EXIT     ｜     返回校园","#3d574e","#fcfef8",42)),dt("exit","离开图书馆",-32,0,1.72,vn);for(let C of[-7.5,-6.28,-5.06,-3.84,3.84,5.06,6.28,7.5])ft(-30.1,.45,C,1.64,.9,.21,.064,qt,D),X(-30.1,.17,C,1.55,.25,.217,8752014,0,D),X(-30.1,.905,C,1.46,.02,.175,3686467,0,D),X(-30.1+.52,1.02,C,.063,.28,.15,Yt,0,D,0,.19),X(-30.1+.554,1.02,C,.011,.24,.125,10012633,0,B,0,.19),X(-30.1+.827,.62,C,.025,.074,.098,2418076,0,B),X(-30.1-.69,.917,C,.16,.012,.14,7591598,0,B),Qe(-30.1,C,1.64,.21);X(-26.5,4.25,-19.24,12.2,8.5,.34,Vt,0,xt),Qe(-26.5,-19.24,12.45,.34);for(let C=0;C<6;C++){let z=-31.25+1.9*C;X(z,8.6-.034,6.37,.145,.08,46.63,14802646),X(z,8.6-.081,6.37,.104,.026,46.63,Vt,0,B),X(z,3.19,-18.99,.101,6.39,.032,Vt,0,B)}for(let C=0;C<20;C++){let z=(C+.5)*vn/20,j=6.48+2.12*Math.cos(z),ht=-16.945-2.12*Math.sin(z);X(-26.48,j+.039,ht,12.51,.111,.174,Vt,0,xt,-z);for(let St=0;St<6;St++)X(-31.25+1.9*St,j-.067*Math.cos(z),ht+.067*Math.sin(z),.103,.045,.167,Vt,0,B,-z)}X(-26.5,3.56,-18.87,6.8,7.12,.2,14201217,0,w),H(-26.5,3.58,-18.752,6.72,7.01,0,608,652,(C,z,j)=>{let ht=C.createLinearGradient(0,0,0,j);ht.addColorStop(0,"#dfb57c"),ht.addColorStop(.33,"#fae4c2"),ht.addColorStop(1,"#a67d55"),Te(C,0,0,z,j,ht);for(let St=5;St<z;St+=7)for(let Lt=5;Lt<j;Lt+=7)hs(C,St,Lt,1.45+Math.cos(.017*St+.01*Lt),"#866640");for(let St=0;St<z;St+=76)Ki(C,St,0,St,j,.9,"#ac8767")}),O(-26.5,.19,-15.2,2.54,.38,W,b,Wt),O(-26.5,.435,-15.2,2.66,.132,Vt,b,Wt),O(-26.5,.509,-15.2,2.16,.02,5457195,b,Wt);for(let C=0;C<120;C++){let z=C*2.4,j=1+1.03*x();_.add(Q,-26.5+j*Math.sin(z),.543,-15.2+j*Math.cos(z),.22,.11,.19,G,M([4353848,6386998,4412212]))}zt(-26.5,-15.2,2.51),st(-26.5,-15.2,4.84,4.84),It(-26.5,-15.2,3.86,3.86,"#221f14ea"),dt("sit","树下静坐",-26.5,-11.99,1.65,Cn,[-26.5,-12.74,Cn]),bt(18,-12.38,9.31,0),bt(109,-24.1,-15.06,-vn,!0);let Ht=Ws(2048,1024),Qt=["中国建筑史","结构力学","古典园林","列车设计","论语","河流地理","湖湘文库","算法","唐诗三百首","长沙志","沉积岩","医学新论","桥梁工程","计算机视觉","材料科学","文学读本","中南大学学报","城市空间","哲学","山水画集"];for(let C=0;C<16;C++){let z=C%4*512,j=Math.floor(C/4)*256;Te(Ht,z,j,512,256,"#37271d");let ht=z+6;for(;ht<z+491&&(x()>.96&&(ht+=23),!(ht>=z+491));){let Lt=Math.min(13+Math.floor(x()*23),z+510-ht),Xt=159+Math.floor(x()*77),jt=j+251-Xt,he=new ae(M(Se)),ge=he.r>.48?"#473b2a":"#f2dec3";Te(Ht,ht,jt,Lt-1,Xt,"#"+he.getHexString()),Te(Ht,ht+2,jt+1,1,Xt-2,"#fffffb40"),Te(Ht,ht+Lt-3,jt+1,2,Xt-1,"#18110c45");let Ae=0;for(let Fe of M(Qt))dn(Ht,Fe,ht+Lt/2,jt+17+16*Ae++,Math.min(Lt-3,14),ge,500,"center");Te(Ht,ht+1,j+214,Lt-3,22,"#eee4d5");for(let Fe=0;Fe<3;Fe++)Te(Ht,ht+4,j+217+Fe*5,Lt-9,1.8,"#334444");Te(Ht,ht+4,j+239,Lt-9,3,ge),ht+=Lt}let St=Ht.createLinearGradient(z,j,z,j+256);St.addColorStop(0,"#120907dd"),St.addColorStop(.32,"#140b0614"),St.addColorStop(.77,"#ffffff00"),St.addColorStop(1,"#18100644"),Te(Ht,z,j,512,256,St)}let re=T(new Ri({map:Xs(Ht)}),"中外文藏书");function ne(C,z,j,ht=4,St=6,Lt=0,Xt=!0,jt=!0){let ge=.27+.357*St,Ae=ht*.865+.055,Fe=Math.cos(j),ln=Math.sin(j),Ge=(ze,di,pi,kr,ws,no,Ts,qo=w)=>X(C+Fe*ze+ln*pi,Lt+di,z-ln*ze+Fe*pi,kr,ws,no,Ts,j,qo);Ge(0,ge/2,0,Ae,ge,.049,5980719),Ge(0,.083,0,Ae,.166,.575,6900014);for(let ze=0;ze<=ht;ze++)Ge((ze-ht/2)*.865,ge/2,0,.055,ge,.693,9069118);for(let ze=0;ze<=St;ze++)Ge(0,.177+.357*ze,0,Ae,.045,.665,9792844);Ge(0,ge-.02,0,Ae,.081,.72,6898477);for(let ze=0;ze<St;ze++)for(let di=0;di<ht;di++)for(let pi of jt?[1,-1]:[1]){let kr=Math.floor(x()*16),ws=(di-ht*.5+.5)*.865,no=.36+.357*ze,Ts=pi*(.238+x()*.066);if(re.add(ot,C+Fe*ws+ln*Ts,Lt+no,z-ln*ws+Fe*Ts,.819,.324,1,tt(j+(pi===-1?Cn:0)),Vt,[(kr%4*512+2)/2048,1-(Math.floor(kr/4)*256+254)/1024,508/2048,252/1024]),x()>.71){let qo=ws+(x()-.5)*.7;Ge(qo,no-.022,Ts,.04,.266,.046,M(Se),b),Ge(qo,no-.11,Ts+.021*pi,.039,.028,.005,ct,b)}}for(let ze of[-1,1]){let di=ze*(Ae/2+.003);Ge(di,ge*.67,0,.015,.45,.57,13875858),H(C+Fe*(di+.011*ze),Lt+ge*.67,z-ln*(di+.011*ze),.48,.35,j+ze*vn,128,94,(pi,kr,ws)=>{dn(pi,"阅 读",kr/2,20,23,"#563e2c",600,"center"),Ki(pi,8,39,120,39,2,"#766046"),dn(pi,M(["文学","人文","科技","自然","艺术","地理"]),kr/2,64,29,"#503b27",500,"center")})}if(!Lt&&(Qe(C,z,Math.abs(Fe)*Ae+Math.abs(ln)*.7,Math.abs(ln)*Ae+Math.abs(Fe)*.7),Xt))for(let ze of jt?[1,-1]:[1])dt("read","翻阅馆藏",C+ze*ln,z+ze*Fe,Math.max(1.48,Ae*.46),j+(ze<0?Cn:0))}for(let C of[-24,-12,-6,6,12,18,24]){ne(-19.49,C,-vn,5,10,0,!0,!1),X(-19.04,1.966,C,.17,3.93,5,6178101,0,w),st(-19.04,C,.17,5);for(let z of[.24,3.84])X(-19.855,z,C,.01,.035,4.31,16770222,0,B)}for(let C of[-19,0,29])for(let z of[-24,-28])Ft(z,C===-19?-18.18:C===0?28.84:11.4,.94);H(-26.55,3.8,29.962,8.38,2.25,Cn,890,238,(C,z,j)=>{dn(C,"中 南 大 学 图 书 馆",z/2,91,94,"#574632",500,"center","KaiTi,serif"),dn(C,"CENTRAL SOUTH UNIVERSITY LIBRARY",z/2,186,31,"#957251",500,"center","Georgia,serif")});for(let C=0;C<8;C++){let z=-16.3+C*6.43;for(let j of[-3.3,3.3])X(z,Le-.065,2+j,6.39,.167,.36,ct,0,xt),X(z,Le-.086,2+j-Math.sign(j)*.264,6.18,.02,.125,Vt,0,B);for(let j of[-3.11,3.11])X(z+j,Le-.067,2,.212,.159,6.42,ct,0,xt),X(z+j-Math.sign(j)*.183,Le-.082,2,.094,.024,6.027,Vt,0,B);hn(z+.87,.17);for(let j of[-2.68,2.68])for(let ht of[-2.6,2.6])O(z+ht,Le-.061,2+j,.069,.045,$t,B)}let _t=["信仰","理想","志向","笃学","青春","创新","求真","报国","阅读","明德","厚积","博雅","修身","传承","探索","求知"],P=new He;P.setAttribute("position",new we([-.5,0,0,.5,0,0,.5,1,0,-.5,.4,0],3)),P.setIndex([0,1,2,2,3,0]),P.computeVertexNormals();let et=["中南大学","博学","慎思","明辨","笃行","天下","独立","求索","自由","梦想","以人为本","经世致用","认识","知行合一","创新","自强不息","时代","传承","求真","求实","前行"];for(let C=0;C<7;C++)for(let z of[-1,1]){let j=-14.7+C*6.45,ht=2+z*3.52,St=z===1?Cn:0,Lt=C*2+(z>0?1:0);pn(j,ht,Le,.92,.83);let Xt=ht-z*.65;ft(j,1.43,Xt,.962,2.84,.53,.046,16316659);for(let jt of[-1,1])H(j+.485*jt,1.47,Xt,.514,2.7,jt*vn,74,371,(he,ge,Ae)=>{Te(he,0,0,ge,Ae,"#fff7e6"),dn(he,String(Lt+1).padStart(2,"0"),ge/2,64,32,"#967a51",400,"center","Georgia, serif");for(let Fe=0;Fe<2;Fe++)dn(he,_t[Lt][Fe],ge/2,119+Fe*26,24,"#aa976e",500,"center");Ki(he,37,168,37,322,.9,"#d9ccac")});if(H(j,1.468,Xt-z*.268,.932,2.73,St,195,566,(jt,he,ge)=>{let Ae=jt.createLinearGradient(0,0,he,ge);Ae.addColorStop(0,"#fff4db"),Ae.addColorStop(.45,"#fffcf7"),Ae.addColorStop(1,"#fff0d7"),Te(jt,0,0,he,ge,Ae);for(let Fe=0;Fe<215;Fe++){let ln=x()*he,Ge=x()*ge;Ge>116&&Ge<264||dn(jt,M(et),ln,Ge,8+x()*8,M(["#b8a99896","#b7b1a360","#9e897b75"]),500,"center")}dn(jt,_t[Lt],he/2,178,57,"#81643c",500,"center","SimSun,serif"),dn(jt,"中 南 大 学 图 书 馆",he/2,238,13,"#b18d5f",500,"center")}),xt.add(P,j,.012,Xt-z*.282,.966,1.109,1,tt(St),15132388),Qe(j,Xt,.97,.59),(C%2===1||z<0)&&Ft(j+.984,Xt,1.14,0,Vt),It(j,Xt-.42*z,1.71,2.2,"#fff4dc84"),C%2===0&&C<6){let jt=j+3.05;X(jt,.366,ht,2.07,.732,.64,Vt),X(jt,.876,ht,2.044,.311,.601,12049132,0,F);for(let he=0;he<3;he++)Jt(jt-.62+he*.62,.741,ht,.33,.412,.056,M(Se));for(let he of[-1,1])for(let ge of[-.297,.297])X(jt+he,.876,ht+ge,.016,.331,.016,qt,0,D);Qe(jt,ht,2.08,.64)}}H(32.936,1.972,2,5.9,3.19,-vn,830,456,(C,z,j)=>{Te(C,0,0,z,j,"#f7f6ed"),dn(C,"L1",54,133,115,"#243f3e",500),dn(C,"潇湘校区图书馆",56,242,27,"#37514c",600),dn(C,"楼层索引",56,296,31,"#b99565",500),dn(C,"FLOOR DIRECTORY",57,336,16,"#957a55",500);let ht=["流通借还、咨询、自助服务","自然科学图书  TP – Z","自然科学图书  N – TN","社会科学图书  I – K","读者自习区、研讨间","社会科学图书  F – H","社会科学图书  A – E、外文图书"];for(let St=0;St<7;St++)Ki(C,302,65+54*St,792,65+54*St,1,"#b2b4ad"),dn(C,"L"+(7-St),305,91+54*St,24,"#a98758",600),dn(C,ht[6-St],383,91+54*St,23,"#274542",500)});for(let C of[-.5,4.5])Ft(31.9,C,1.45,0,Vt);function rt(C,z,j,ht){X(C,3.15,z,3.81,.513,.087,6839114,j);for(let St of[-1,1])O(C+1.42*St*Math.cos(j),3.65,z-1.42*St*Math.sin(j),.009,.57,qt,D);for(let St of[-1,1])H(C+St*.046*Math.sin(j),3.159,z+St*.046*Math.cos(j),3.76,.459,j+(St<0?Cn:0),482,58,sd(ht,"#455551","#f7f4e9",24,500))}rt(-18.27,1.34,-vn,"咨询 · 借还     /     自助服务     /     书庭"),rt(16.68,-3.56,0,"书庭     ·     READING COURT"),rt(2.23,-5,0,"阅览空间     ·     READING ROOM");let at=-12.8,k=8.43;ft(at,.482,k,7.76,.934,1.06,.154,16118764),ft(at,.946,k,7.86,.098,1.14,.046,14139808,w);for(let C=0;C<128;C++)X(at-3.47+C*.0545,.487,k-.548,.026,.664,.039,14272686,0,w);X(at,.175,k-.576,7.061,.027,.017,16768925,0,B),H(at,.56,k-.578,3.4,.38,Cn,525,61,sd("借  还  ·  咨  询      INFORMATION","#a58259","#fff7e5",28)),Qe(at,k,7.81,1.11),st(-12.38,9.31,.46,.5),dt("read","办理借阅",at,k-1.07,2.09,Cn);for(let C of[-15.15,-12.8,-10.42])X(C,1.015,k,.27,.031,.197,Z),O(C,1.136,k,.031,.27,Ct,D),X(C,1.29,k,.526,.334,.057,Z),X(C,1.298,k+.031,.497,.29,.011,7913682,0,B),X(C,1.007,k+.292,.427,.028,.158,Yt),Jt(C-.625,.997,k-.174,.214,.271,.035,M(Se)),X(C+.457,1.024,k-.32,.198,.069,.196,Z),X(C+.457,1.062,k-.32,.146,.011,.158,12116929,0,B);for(let C of[-16.24,-9.37])Ft(C,k,.37,1,Vt,!1);function ut(C,z,j){let ht=Math.sin(j),St=Math.cos(j);ft(C,.052,z,.757,.104,.527,.04,Ct,D,j),X(C,.553,z,.568,1,.295,Vt,j),ft(C,1.32,z,.762,.776,.186,.059,W,b,j),H(C+ht*.099,1.372,z+St*.099,.662,.546,j,220,182,(Lt,Xt,jt)=>{Te(Lt,0,0,Xt,jt,"#194f51"),dn(Lt,"中南大学图书馆",14,27,16,"#d8e8e5"),dn(Lt,"自助借还",14,72,31,"#faf7eb"),Te(Lt,15,122,188,39,"#d6c49e"),dn(Lt,"请刷校园卡",110,141,19,"#204740",600,"center")}),X(C+.19*ht,.973,z+.19*St,.823,.063,.515,Vt,j),X(C+.23*ht,1.012,z+.23*St,.262,.018,.202,Z,j),X(C+.23*ht,1.024,z+.23*St,.19,.009,.133,9625005,j,B),Qe(C,z,.841,.663),dt("read","自助借阅",C+ht,z+St,1.32,j)}ut(-21.46,9.42,-vn),ut(-21.46,10.83,-vn),ut(-21.46,12.24,-vn),ut(-21.46,-4.83,-vn),ut(-21.46,-6.24,-vn);function vt(C,z,j){let ht=(St,Lt,Xt,jt)=>{hs(C,St+Xt*.33,Lt+Xt*.5,Xt*1.05,"#102d23a5");for(let he=0;he<28;he++){let ge=Eo*x(),Ae=Xt*Math.sqrt(x()),Fe=Lt+Ae*Math.cos(ge),ln=St+Ae*Math.sin(ge),Ge=Xt*(.12+x()*.21);hs(C,ln,Fe,Ge,jt),hs(C,ln-Ge*.23,Fe-Ge*.32,Ge*.77,M(["#82ad5088","#4a892f82","#c0d2646a"]));for(let ze=0;ze<7;ze++)hs(C,ln+Ge*x(),Fe-Ge*x(),Ge*.24,M(["#b0b94f66","#46652480","#d7d4796f"]))}};Te(C,0,0,z,j,"#28432b"),Te(C,0,j*.2,z,j*.57,"#b1bfa1"),Te(C,0,j*.37,z,j*.24,"#747e79"),Ki(C,0,j*.486,z,j*.486,2,"#ffe092"),Ki(C,0,j*.503,z,j*.503,2,"#ffe092");for(let St=0;St<34;St++)for(let Lt of[0,1])Ki(C,St*38,j*(.421+Lt*.133),St*38+17,j*(.421+Lt*.133),1.5,"#f5f7ed");for(let St=0;St<15;St++){let Lt=z*x(),Xt=j*(.407+.15*(St%2));Te(C,Lt+2,Xt+3,24,12,"#424d47"),Te(C,Lt,Xt,24,12,M(["#edf2e3","#b7997d","#ca6444","#49535c"])),Te(C,Lt+4,Xt+1,4,10,"#364242"),Te(C,Lt+16,Xt+1,4,10,"#364242")}for(let St of[0,1])for(let Lt=0;Lt<45;Lt++){let Xt=j*(.23+.52*St)+x()*25-12;ht(z*Lt/44,Xt,22+x()*16,M(["#346926","#419029","#718f2a","#509233"])),ht(z*Lt/44,j*(.11+.77*St)+x()*28-14,43+x()*17,M(["#224531","#256428","#528425","#2a7235"]))}Te(C,0,0,z,j,"#10343125"),dn(C,"麓 山 之 夏",z*.048,j*.18,j*.091,"#faf8e9",600),dn(C,"A  L A N E  I N  S U M M E R",z*.05,j*.278,j*.029,"#f9f3df",500)}let J=-6.13;X(J,1.935,29.871,15.08,3.87,.19,16316663),X(J,2.047,29.744,8.44,3.14,.087,7494726),H(J,2.046,29.684,8.31,3.017,Cn,1178,425,vt);for(let C of[-12.17,.01])Ft(C,28.44,1.51,0,Vt);for(let C of[-16.66,4.31])for(let z of[15.07,20.67,26.27])ne(C,z,C<0?vn:-vn,5,9);function yt(C,z){for(let ht of[.067,.392])X(C,ht,z,.691,.095,.483,16579835);for(let ht of[-.29,.29])X(C+ht,.233,z,.091,.278,.483,16579835);X(C,.019,z,.635,.038,.433,Ct),Qe(C,z,.699,.494,.64)}for(let C=0;C<5;C++)for(let z=0;z<8;z++){let j=J+(z-3.5)*1.256+(z>3?.44:-.44),ht=16.48+C*1.85;yt(j,ht),C===2&&z===6||C===3&&z===4?bt(39+z,j,ht,Cn,!0):(z===3||z===4||z===0||z===7)&&dt("sit","在展区坐下",j,ht-.659,1.08,Cn,[j,ht,Cn])}for(let C of[15.7,20.51,25.55])X(-14.23,1.19,C,.332,2.377,1.576,15986922),X(-14.23,.104,C,.791,.21,1.737,W),Qe(-14.23,C,.78,1.751),H(-14.056,1.32,C,1.38,1.863,vn,214,307,(z,j,ht)=>{let St=C<18?0:C<22?1:2;Te(z,0,0,j,ht,["#36554c","#9f5734","#355461"][St]),dn(z,"0"+(St+1),17,64,74,"#eadcbb",400,"left","Georgia,serif"),dn(z,["山水之间","书香校园","湖畔四时"][St],18,145,34,"#fdfffe",500),Ki(z,17,176,196,176,1,"#e8f2ea"),dn(z,"中南大学  ·  主题摄影展",18,203,15,"#fff3d0",400),dn(z,"潇湘校区图书馆",18,268,13,"#fff3d0",400)});function q(C,z,j,ht=!1){let St=ht?8871999:11041099;for(let Xt of[-.186,.186])for(let jt of[-.191,.191])Nt([C+Xt*1.12,.029,z+jt*1.12],[C+Xt,.45,z+jt],.019,ht?Z:Ct,D);X(C,.426,z,.487,.066,.486,St,0,w);let Lt=z+j*.211;for(let Xt of[-.202,.202])Nt([C+Xt,.418,Lt],[C+Xt,.852,Lt+j*.074],.018,Z,D);if(ht)for(let Xt=0;Xt<4;Xt++)X(C,.59+Xt*.087,Lt+j*(.02+.014*Xt),.462,.063,.032,St,0,w,.15*j);else X(C,.731,Lt+j*.059,.482,.251,.044,10714198,0,w,.17*j);Qe(C,z,.486,.555,.31)}function gt(C,z,j){X(C,.726,z,4.42,.084,1.51,13213291,0,w),X(C,.669,z,4.42-.11,.044,1.51-.104,7494199,0,w);for(let Lt of[-1.989,0,1.989])for(let Xt of[-.57,.57])X(C+Lt,.33,z+Xt,.083,.66,.078,7758675,0,D);X(C,1.029,z,4.42-.13,.47,.064,13024423),X(C,1.273,z,4.42-.116,.043,.092,10390899);for(let Lt of[-1.96,1.96])O(C+Lt,1.258,z,.023,.93,Z,D),O(C+Lt,.798,z,.084,.04,Z,D);X(C,1.718,z,4.174,.09,.253,10519646,0,D),X(C,1.67,z,4.123,.01,.22,16770723,0,B),Qe(C,z,4.42,1.51);for(let Lt=-1;Lt<=1;Lt++)for(let Xt of[-1,1]){let jt=C+Lt*1.418,he=z+Xt*1.166,ge=Xt>0?0:Cn;q(jt,he,Xt),Lt===0&&Xt===1&&j%2===0?bt(28+j,jt,he,ge,!0):Lt!==0&&dt("sit","落座自习",jt,he+Xt*.76,1.076,ge,[jt,he,ge]),Lt===0&&Xt===1?de(jt,.77,z+.471):(Jt(jt,.77,z+Xt*.405,.215,.293,.042,M(Se)),x()>.61&&Jt(jt+.23,.77,z+Xt*.394,.215,.292,.044,M(Se)),X(jt-.237,.779,z+Xt*.49,.015,.015,.174,Z)),x()>.73&&se(jt+.506,.77,z+Xt*.19,M([1787451,16447723,5848111,6594492])),X(jt,1.01,z+Xt*.042,.142,.059,.013,Vt)}}let wt=0;for(let C of[-9.7,-16,-22.3])for(let z of[-13.73,-6.93,.19,7.27])gt(z,C,wt++);for(let C of[-26,-13.74,-6.95,.19,7.28,27.47])ne(C,-28.872,0,6,8,0,!0,!1);for(let C of[-10.2,-3.26,3.77])for(let z of[-12.82,-19.13,-25.44])pn(C,z);for(let C of[8.93,15.57,22.25,28.99])for(let z of[13.27,19.79,26.32])ne(C,z,vn,5,6);for(let C of[-9.44,-17.2,-25.14])gt(27.6,C,wt++);for(let C of[-7,-13,-19,-25,7,14,21,28])C!==-7&&X(-6.24,Le-.031,C,24.84,.066,.113,Vt,0,B),X(27.5,Le-.031,C,10.86,.066,.113,Vt,0,B);for(let C=-17.72;C<32;C+=2.72){X(C,Le-.024,18.12,.078,.049,22.784,16776952,0,B),(C<10.56||C>22.11)&&X(C,Le-.024,-16.79,.076,.049,25.32,16775660,0,B);for(let z of[12.4,22.78,27.35])O(C+.48,Le-.069,z,.113,.138,ct),O(C+.48,Le-.144,z,.072,.025,16771783,B)}for(let C of[-14,-7,0,7,15,22,29])for(let z of[12.11,26.55])hn(C,z);for(let C of[-14,-7,0,7,27])for(let z of[-8.1,-20.18])hn(C,z);let Dt=T(new Ue({toneMapped:!1}),"天光 · 仅游戏");X(16.5,18.03,-17,11.32,.1,26.31,15858687,0,Dt);let Zt=Ws(1024,2048);Zt.scale(1024/11,2048/26),Te(Zt,0,0,11,26,"#403025");for(let C=0;C<55;C++)for(let z=-1;z<5;z++){let j=.2*C,ht=z*5.2+C%3*1.7;Te(Zt,j+.003,ht,.193,5.189,M(["#87624d","#8b6453","#765139","#8f6a52","#7a5a49","#835f4b"]));for(let St=0;St<21;St++){let Lt=j+.007+x()*.178,Xt=ht+x()*5;Ki(Zt,Lt,Xt,Lt+.008,Xt+.15+x()*.81,.009,St%3?"#52381a1c":"#f1e8bc1e")}hs(Zt,j+.043,ht+.068,.012,"#443528"),hs(Zt,j+.164,ht+.068,.012,"#443528")}function ee(C,z,j,ht,St){Zt.save(),Zt.translate(C-11,z+30),Zt.scale(j,ht);let Lt=Zt.createRadialGradient(0,0,0,0,0,1);Lt.addColorStop(0,"rgba(27,19,14,"+St+")"),Lt.addColorStop(.42,"rgba(27,19,14,"+St*.6+")"),Lt.addColorStop(1,"rgba(17,12,8,0)"),Te(Zt,-1,-1,2,2,Lt),Zt.restore()}for(let C of[11.2,21.8])ee(C,-17,1.3,19,.69);let ve=new oe(new yn(11,26),new $n({map:Xs(Zt),specular:3420980,shininess:39}));ve.rotation.x=-vn,ve.position.set(16.5,.016,-17),ve.name="书庭 · 木地板",u.add(ve);function Me(C,z,j,ht,St){let Lt=Math.cos(j),Xt=Math.sin(j),jt=(ge,Ae,Fe,ln,Ge,ze,di,pi=xt)=>X(C+Lt*ge+Xt*Fe,Ae,z-Xt*ge+Lt*Fe,ln,Ge,ze,di,j,pi),he=(ht===10?11:26)/ht;for(let ge=0;ge<ht;ge++){let Ae=(ge-(ht-1)/2)*he;St&&Math.abs(Ae)<2.19||(jt(Ae,1.976,0,he,3.932,.042,11916510,F),jt(Ae,.125,0,he,.25,.177,Mt),jt(Ae,1.966,-he*.012,.072,3.94,.165,Z,D),jt(Ae,3.219,0,he,.083,.13,Z,D));for(let ln=0;ln<3;ln++){let Ge=4+ln*4.31;jt(Ae,Ge+.93,0,he-.016,1.839,.174,ct),jt(Ae,Ge+3.09,-.098,he-.005,2.439,.037,M([5004900,6979720,6517627,5334643]),D),jt(Ae-he/2,Ge+3.093,-.039,.055,2.461,.094,Z,D),jt(Ae,Ge+3.763,-.039,he,.061,.083,Z,D),jt(Ae,Ge+4.309,.073,he,.142,.35,14802648),jt(Ae,Ge+4.122,.031,he-.021,.033,.032,16768932,B),(ge+2*ln)%6===0&&jt(Ae,Ge+3.974,-.055,.7,.046,.036,16772026,B)}jt(Ae,17.421,.018,he-.016,.826,.227,Vt)}if(St)for(let ge of[-1,1])jt(ge*2.284,1.947,.022,.177,3.893,.24,qt,D),jt(ge*2.993,1.913,.139,1.42,3.79,.04,13756397,F);jt(0,3.857,0,ht*he,.174,.39,W),jt(0,17.877,0,ht*he,.093,.57,Ct)}Me(11,-17,vn,20,!1),Me(22,-17,-vn,20,!1),Me(16.5,-30,0,10,!1),Me(16.5,-4,Cn,10,!0),st(11,-17,.29,26),st(22,-17,.29,26);for(let C of[12.648,20.352])st(C,-4,3.296,.39);function fe(C,z,j,ht){ee(C,z,1.641,2.388,.66),ee(C+.64,z-.3,2,1.89,j?.58:.16);for(let jt of[-.56,.56])for(let he of[-.46,.46])ee(C+jt,z+he,.146,.171,.64);for(let jt of[-1,1])for(let he of[-.206,.206])for(let ge of[-.22,.22])ee(C+he,z+jt*.953+ge,.095,.14,.78);X(C,.743,z,1.33,.039,1.12,Z,0,D);for(let jt=0;jt<9;jt++)X(C,.773,z-.51+jt*.127,1.388,.053,.121,10778451,0,w);for(let jt of[-.55,.55])for(let he of[-.451,.451])X(C+jt,.378,z+he,.047,.75,.047,Z,0,D);if(Qe(C,z,1.386,1.148),q(C,z-.953,-1,!0),q(C,z+.953,1,!0),dt("sit","坐在书庭",C+ht*.848,z+.986,1.23,0,[C,z+.953,0]),Jt(C-.33,.804,z+.26,.221,.271,.031,3232586),se(C+.36,.804,z+.26,15197918),!j)return;O(C,1.436,z,.035,2.89,10977621,w),O(C,.06,z,.294,.095,Z,D);let St=1.975,Lt=new is(St,.696,10,1,!0),Xt=16445915;_.add(Lt,C,2.626,z,1,1,1,G,Xt);for(let jt=0;jt<10;jt++){let he=jt*Eo/10,ge=Math.sin(he)*St,Ae=Math.cos(he)*St;Nt([C,2.921,z],[C+ge,2.257,z+Ae],.014,10651488,w),Nt([C,2.24,z],[C+.49*ge,2.568,z+.49*Ae],.011,8218696,w),X(C+Math.sin(he+Cn/10)*St*.951,2.215,z+Math.cos(he+Cn/10)*St*.951,1.224,.134,.012,Xt,he+Cn/10,_)}O(C,2.994,z,.053,.105,12161382,w)}for(let C of[-1,1]){let z=16.5+C*3.13;fe(z,-8.03,C<0,-C),fe(z,-12.14,C>0,-C),fe(z,-17.19,C<0,-C),fe(z,-23.25,C>0,-C);for(let j of[-6,-14.66,-20.23,-26.69]){let ht=16.5+C*4.45;X(ht,.377,j,1.041,.684,1.705,6045993,0,w);for(let St=0;St<5;St++)X(ht,.121+.128*St,j,1.086,.108,1.746,9068601,0,w);X(ht,.736,j,1.08,.046,1.79,12820344,0,w),X(ht,.764,j,.937,.026,1.623,4207137);for(let St=0;St<22;St++){let Lt=x()*Eo,Xt=x()*.47,jt=ht+Math.cos(Lt)*Xt,he=j+Math.sin(Lt)*Xt*1.48;for(let ge=-1;ge<=1;ge++)kt.add(ot,jt,.906,he,.342,.48,1,tt(Lt+ge*.5,.8*x(),ge*.6),M([9482585,5274945,5281091]));St%2===0&&_.add(Q,jt,1.18,he,.061,.043,.059,G,M([15779278,16768225,16775927]))}(j===-20.23||j===-6&&C>0)&&zt(ht-C*.18,j,.912,.78),st(ht,j,1.08,1.79),ee(ht,j,1.36,2,.88)}}let $e=[];for(let C=0;C<7;C++){let z=[11,4.92,-5-C*3.33];for(let j=1;j<=19;j++){let ht=j/19,St=11+ht*11,Lt=4.92-1.52*Math.sin(ht*Cn),Xt=-5-C*3.33-ht*2.25;Nt(z,[St,Lt,Xt],.01,3223338),O(St,Lt-.063,Xt,.018,.13,Z),Kt(St,Lt-.166,Xt,.047,16768903,B),$e.push(St,Lt-.166,Xt),z=[St,Lt,Xt]}}bt(48,13.37,-9,Cn,!0),bt(74,19.63,-13.093,Cn,!0),bt(59,-28.92,4.93,vn),bt(32,-21.41,18.75,-vn),bt(96,6.68,18.42,-vn);for(let C of p)C.x>11&&C.x<22&&C.z<-4?ee(C.x,C.z,.93,1.18,.68):It(C.x,C.z,.727,.826,"#1f151088");X(16.5,2.04,-29.78,6.62,3.54,.26,11703150,0,w);for(let C=0;C<58;C++)X(13.28+C*.113,2.041,-29.58,.038,3.46,.135,7885108,0,w);X(16.5,1.882,-29.456,3.273,1.224,.125,3430732),H(16.5,1.88,-29.389,3.24,1.204,0,424,157,(C,z,j)=>{Te(C,0,0,z,j,"#355548"),dn(C,"书   庭",z/2,59,58,"#fffce6",500,"center","KaiTi,serif"),dn(C,"R  E  A  D  I  N  G      C  O  U  R  T",z/2,118,14,"#e8cd96",500,"center")}),st(16.5,-29.72,6.64,.68);for(let C of[13.83,19.17])Ft(C,-28.81,1.594,0,Vt);let ke=new Nr(16775405,1.78);ke.position.set(-4,7.3,2.6),u.add(ke);let In=new Nr(14807039,.93);In.position.set(6,3,-5),u.add(In),At(-25.9,6.83,-9.46,16768953,37,14.74),At(-29,5.75,3.1,16317951,64,19.84),At(-9,3.21,10,16768935,22,10);let gr=At(15.47,5.03,-12.6,16767915,43,18.51),si=Ws(96,96),tr=si.createRadialGradient(48,48,0,48,48,48);tr.addColorStop(0,"#fffffaff"),tr.addColorStop(.1,"#ffffecca"),tr.addColorStop(.27,"#ffcc7047"),tr.addColorStop(.63,"#ffb04712"),tr.addColorStop(1,"#ffaf4400"),Te(si,0,0,96,96,tr);let mn=new He;mn.setAttribute("position",new we($e,3));let oi=new ks({map:Xs(si),size:1.1,toneMapped:!1,transparent:!0,depthWrite:!1,blending:os}),ai=new ns(mn,oi);ai.name="庭院灯晕 · 仅游戏",ai.userData.hallPreview=!0,ai.renderOrder=3,u.add(ai),S.push(mn,oi,oi.map);let Qn={value:1};function Nn(C){C.uniforms.xxDay=Qn,C.vertexShader=`varying vec3 xxRoomPos;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
xxRoomPos=position;`),C.fragmentShader=`varying vec3 xxRoomPos; uniform float xxDay;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 p=xxRoomPos;
      float high=1.0 - smoothstep(-20.5,-19.9,p.x);
      float terrace=step(10.7,p.x)*step(p.x,22.3)*step(p.z,-3.85);
      float ceiling=mix(3.95,8.6,high);
      float edge=min(32.98-abs(p.x),29.89-abs(p.z));
      float threshold=smoothstep(.02,.64,p.y);
      float head=smoothstep(.0,.91,abs(p.y-ceiling));
      float shade=(.61+.39*threshold)*(.74+.26*smoothstep(.0,.93,edge));
      float gallery=1.-.14*(1.-head)*(1.-step(ceiling-.06,p.y));
      float band=abs(fract((p.x+31.25)/1.9+.5)-.5);
      float bright=mix(.16,.87,high)*(1.-smoothstep(.0,.24,band));
      float bounce=step(ceiling-.06,p.y)*step(p.y,ceiling+.14)*(.31+bright);
      float grad=sin(p.z*.93)*.038+sin(p.x*1.11)*.041;
      outgoingLight*=shade*gallery*(.92+grad+bounce);
      outgoingLight*=mix(vec3(1.),vec3(1.04,1.012,.96),1.-high);
      outgoingLight*=mix(vec3(1.),mix(vec3(.66,.47,.31),vec3(.091,.15,.3),smoothstep(1.,9.,p.y)),terrace*(1.-xxDay));
      #include <opaque_fragment>
    `)}xt.material.onBeforeCompile=Nn,b.material.onBeforeCompile=Nn,w.material.onBeforeCompile=Nn,D.material.onBeforeCompile=Nn,_.material.onBeforeCompile=Nn;for(let C of y)C.flush(u);let Wr=new Pe;Wr.name="地坪反射 · 仅游戏",Wr.scale.y=-1,Wr.userData.hallPreview=!0;let Xr=[xt,B,te,b,w,xe,re,_,D,kt];for(let C of u.children){if(!C.isMesh||((C.material===ue||C.material===Dt.material)&&(C.userData.hallPreview=!0),!Xr.some(ht=>ht.material===C.material)&&C.name!=="室内标识"))continue;let z=new Ue({map:C.material.map,vertexColors:!0,toneMapped:!1,side:C.material.side,alphaTest:C.material.alphaTest});C.material===ue&&(z.color=ue.color),C.material===xt.material&&z.color.setRGB(.55,.56,.57);let j=new oe(C.geometry,z);j.name="反射 · "+C.name,Wr.add(j)}u.add(Wr);let Hd=new $n({map:Xs(nt),specular:3420979,shininess:60,opacity:.798,transparent:!0,depthWrite:!1});Hd.color.setRGB(.854,.854,.854);let Va=new oe(new yn(66,60),Hd);Va.rotation.x=-vn,Va.name="水磨石 · 通体地砖",Va.renderOrder=-2,Va.userData.hallFloor=!0,u.add(Va);let Wd={light:-1};E.push(C=>{let z=Yv(Math.min(C-5.55,19.76-C)*.75,0,1);Math.abs(z-Wd.light)<.003||(Wd.light=z,Qn.value=z,gr.intensity=25+27*z,oi.opacity=1-.69*z,ve.material.color.setRGB(.49+.51*z,.36+.64*z,.31+.69*z),ke.intensity=1.39+.39*z,In.intensity=.59+.34*z,ue.color.setRGB(.029+1.21*z,.047+1.208*z,.099+1.179*z),Dt.material.color.setRGB(.012+1.11*z,.037+1.1*z,.118+1.07*z))});let Xo=new Set(S);u.traverse(C=>{C.isMesh&&(Xo.add(C.geometry),Xo.add(C.material),C.material.map&&Xo.add(C.material.map))});for(let C of y)Xo.has(C.material)||(C.material.map&&C.material.map.dispose(),C.material.dispose());function Xd(C=0,z=0,j=15){for(let ht of E)ht(j);for(let ht of A)ht(C,z)}function z1(){u.removeFromParent();for(let C of Xo)C.dispose();Xo.clear()}return Xd(),{group:u,spawn:d,bounds:h,boxes:g,spots:v,people:p,targets:m,update:Xd,dispose:z1,cameraCeiling:(C,z)=>C<-22.5?8.2:C>13&&C<20&&z<-6?8:3.68}}var ld={stone:"石材",concrete:"混凝土",asphalt:"沥青路面",brick:"砌筑砖",soil:"泥土",wood:"木材",metal:"金属",glass:"玻璃",ceramic:"陶瓷",water:"水面",grass:"草地",plant:"绿植",plastic:"塑料",fabric:"织物",paper:"纸张",light:"灯具",rubber:"橡胶",paint:"涂装面",target:"运动靶"},hm=["","grass","water","asphalt","stone","glass","light","brick","concrete","grass","wood","paint"],fm={XX_stone_pale:["stone","浅色石材"],XX_glass_dark:["glass","深色玻璃"],XX_metal_aluminium:["metal","铝合金"],XX_metal_alu:["metal","铝合金"],XX_metal_nickel:["metal","镍色金属"],XX_metal_silver:["metal","银色金属"],XX_metal_gold:["metal","金色金属"],XX_wood_cedar:["wood","杉木"],XX_glass_frost:["glass","磨砂玻璃"],XX_glass_ice:["glass","浅色玻璃"],XX_glass_mirror:["glass","镜面玻璃"],XX_glass_blue:["glass","蓝色玻璃"],XX_glass_pane:["glass","平板玻璃"],XX_stone_slate:["stone","板岩"],XX_stone_base:["stone","基座石"],XX_stone_step:["stone","石阶"],XX_stone_buff:["stone","米黄石材"],XX_stone_grey:["stone","灰色石材"],XX_concrete_joint:["concrete","混凝土接缝"],XX_paint_verm:["paint","朱红漆"],XX_paint_jade:["paint","青绿漆"],XX_paint_indigo:["paint","靛蓝漆"],XX_paint_label:["paint","印刷标识"],XX_plant_leaves:["plant","枝叶"],XX_light_led:["light","发光二极管"],XX_light_night:["light","夜景照明"],asphalt:["asphalt"],bank:["stone","驳岸石"],bark:["wood","树皮"],brick:["brick"],concrete:["concrete"],grass:["grass"],d_grass:["grass","草坡"],park:["grass"],greenroof:["grass","屋顶绿化"],meadow:["grass","草甸"],hedge:["plant","绿篱"],forest:["plant","林木"],gravel:["stone","砾石"],marble:["stone","大理石"],mud:["soil"],water:["water"],wood:["wood"],metal:["metal"],rail:["metal","金属栏杆"],tin:["metal","金属板"],steel:["metal","钢材"],d_zinc:["metal","锌板"],tile:["ceramic","面砖"],stone:["stone"],mark:["paint","路面标线"],yellow:["paint","道路标线"],walk:["stone","步道铺装"],paving:["stone","铺路石"],plaza:["stone","广场铺装"],cs_buff:["stone","浅色饰面石"],cs_weathered:["concrete","风化墙面"],cs_red:["brick","红砖"],ln_porcelain:["ceramic","瓷砖"],ln_library_stone:["stone","石材饰面"],ln_ochre:["paint","赭色涂层"],wall:["concrete","墙体"],ivory:["stone","浅色石材"],trim:["stone","装饰线脚"],roof:["concrete","屋面"],white:["metal","白色涂层金属"],dark:["paint","深色饰面"],cs_net:["fabric","围网"],clear_dining:["glass","玻璃幕墙"],clear_stair:["glass","楼梯间玻璃"],auto_glass:["glass","车窗玻璃"],river_granite:["stone","花岗岩"],river_seat:["stone","石凳"],river_coping:["stone","压顶石"],river_rubber:["rubber","塑胶跑道"],river_gilt:["metal","鎏金饰面"],river_pier:["concrete","桥墩"],river_tiles:["ceramic","陶瓦"],river_blue:["paint","蓝色彩绘"],river_red:["paint","朱红漆"],river_paint:["paint","涂装面"],river_oxide:["paint","氧化铁红漆"],river_stone:["stone","石料"],river_wood:["wood","木构件"],石缝木色:["wood","木饰面"],餐桌:["wood","餐桌面"],软椅:["fabric","坐垫"],瓷缝:["ceramic","瓷砖接缝"],金墨:["paint","金色题字"],分区黄管:["metal","黄漆管道"],止步带:["rubber","止步带"],"基坑 · 红壤与石屑":["soil","红壤与石屑"],砖红织物:["fabric","砖红织物"],"书庭 · 木地板":["wood","木地板"],建筑与家具:["paint","室内饰面"],室内标识:["paint","印刷标识"],柔光与灯槽:["light","灯槽"],白石幕墙:["stone","白石幕墙"],"水磨石 · 通体地砖":["stone","水磨石地砖"]},Jv=[[/灯|^glow_|^lit_/i,"light","照明灯具"],[/glass|window|mirr|玻|釉背板/i,"glass","建筑玻璃"],[/花岗石|花岗岩/,"stone","花岗岩"],[/白砂石/,"stone","白砂石"],[/石|磨光/,"stone","石材饰面"],[/timber|木/i,"wood","木饰面"],[/brick|砖/i,"brick","墙砖"],[/黄铜/,"metal","黄铜"],[/铝/,"metal","铝合金"],[/钢|锌|金属|车架|支架/,"metal","金属构件"],[/leaf_|绿植|枝叶|^hill/i,"plant","植物"],[/混凝土/,"concrete"],[/藏书|纸张/,"paper","书刊"],[/密目网|帘|织物|布/,"fabric"],[/红壤/,"soil","红壤"],[/瓦|瓷/,"ceramic"],[/^#|^东门|shadow/,"paint","装饰面"]];function Qv(n,t,e,i,r){let s=n.userData;if(s.parkTree)return!t.alphaTest&&r.r>r.g*1.2&&r.g>r.b*1.12&&r.r<.32?["wood","树干"]:["plant","枝叶"];if(s.lane||s.hit||/^运动靶 \d/.test(n.name))return["target","运动靶"];let o=(e||t.name||n.name||"").replace(/\.\d{3}$/,""),a=s.surfaceType||t.userData?.surfaceType||o.match(/^XX_([a-z]+)(?:_|$)/)?.[1];if(Object.hasOwn(fm,o))return fm[o];if(a&&Object.hasOwn(ld,a))return[a];if(o==="软装与绿植")return r.g>r.r*1.04&&r.g>r.b*1.1?["plant","绿植"]:["fabric","软装织物"];if(o.startsWith("地坪")){let c=n.parent?.name||"";return c.includes("靶场")?["rubber","橡胶地坪"]:c.includes("咖啡")?["wood","木地板"]:["ceramic","地砖"]}for(let[c,l,f]of Jv)if(c.test(o))return[l,f];return Object.hasOwn(ld,o)?[o]:hm[i]?[hm[i]]:t.isMeshPhysicalMaterial&&t.transmission>0?["glass"]:t.metalness>.46?["metal"]:t.isMeshBasicMaterial&&t.toneMapped===!1?["light"]:["concrete","建筑表面"]}var qs=192,dm=new WeakMap,pm=new WeakMap;function t_(n){let t=n.attributes.position,e=n.index,i=e?e.count:t.count;if(i<=qs*2||t.isInterleavedBufferAttribute||t.normalized)return null;let r=dm.get(n);if(r&&r.version===t.version&&r.indices===e?.version)return r.boxes;let s=t.array,o=e?.array,a=new Float32Array(Math.ceil(i/qs)*6);for(let c=0,l=0;c<i;c+=qs,l+=6){let f=1/0,u=f,d=f,h=-f,g=h,v=h;for(let p=c,m=Math.min(i,c+qs);p<m;p++){let E=(o?o[p]:p)*3,A=s[E],x=s[E+1],M=s[E+2];A<f&&(f=A),A>h&&(h=A),x<u&&(u=x),x>g&&(g=x),M<d&&(d=M),M>v&&(v=M)}a[l]=f,a[l+1]=u,a[l+2]=d,a[l+3]=h,a[l+4]=g,a[l+5]=v}return dm.set(n,{version:t.version,indices:e?.version,boxes:a}),a}var sh=new pe,oh=new ae,Co=new ae;function e_(n){let t=n.image;if(!t?.width||!t?.height)return null;let e=pm.get(n);if(e&&e.version===n.version)return e.pixels;let i=null;if(t.data?.length===t.width*t.height*4&&t.data.BYTES_PER_ELEMENT===1)i=t;else if(typeof document<"u"&&!t.data)try{let r=document.createElement("canvas"),s=Math.min(1,768/Math.max(t.width,t.height));r.width=Math.max(1,Math.round(t.width*s)),r.height=Math.max(1,Math.round(t.height*s));let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height),i=o.getImageData(0,0,r.width,r.height)}catch{}return pm.set(n,{version:n.version,pixels:i}),i}function Fl(n,t,e,i,r,s){return n.getComponent(t,s)*r.x+n.getComponent(e,s)*r.y+n.getComponent(i,s)*r.z}function n_(n,t,e,i,r,s,o,a){let c=t.attributes;if(c.tint){let f=c.tint,u=f.normalized||f.array.BYTES_PER_ELEMENT>1?1:1/255;Co.setRGB((u*f.getX(e))**2,(u*f.getY(e))**2,(u*f.getZ(e))**2)}else n.color?Co.copy(n.color):Co.setRGB(1,1,1),n.vertexColors&&c.color&&Co.multiply(oh.setRGB(Fl(c.color,e,i,r,s,0),Fl(c.color,e,i,r,s,1),Fl(c.color,e,i,r,s,2))),o&&o.instanceColor&&(o.getColorAt(a,oh),Co.multiply(oh));let l=n.map;if(l&&c.uv){let f=e_(l);if(f){sh.set(Fl(c.uv,e,i,r,s,0),Fl(c.uv,e,i,r,s,1)),l.matrixAutoUpdate&&l.updateMatrix(),l.transformUv(sh);let u=sn.clamp(Math.floor(sh.x*f.width),0,f.width-1),d=sn.clamp(Math.floor(sh.y*f.height),0,f.height-1),h=(u+d*f.width)*4,g=f.data,v=g[h+3]/255*n.opacity;if(v<n.alphaTest||n.transparent&&v<.015)return!1;Co.multiply(oh.setRGB(g[h]/255,g[h+1]/255,g[h+2]/255,l.colorSpace||Qr))}}return!0}var ei=new rs,i_=new pe,Ea=new li,wa=new Ci,r_=new Ee,ad=new Ee,Ca=new Ee,Ro=new Ee,mm=new Ce,ah=new $,lh=new $,Bl=new $,Ta=new $,Aa=new $,gm=new $,fs=new es,s_=/反射 ·|远景 ·|仅游戏|人群|行人|前景道具|短时光效|回收壳|粒子|(?:^|[ _])(?:hud|npc|actor|avatar|particle|proxy|skybox|player)(?:[ _]|$)/i;function o_(n){let t=n.userData;return!n.visible||n.isSkinnedMesh||t.noTrace||t.hallPreview||t.shotPose||t.eyeHeight||t.isNPC||t.hud||t.particle||s_.test(n.name)}function xm(n){return!n||!n.visible||n.opacity<=0||!n.colorWrite||n.blending===os}function ym(n,t){if(!o_(n)){if(n.isMesh&&n.layers.test(ei.layers)&&n.geometry?.attributes.position){let e=n.geometry;if(n.isInstancedMesh){e.boundingSphere||e.computeBoundingSphere();let i=1.064*Math.abs(n.userData.parkMotion?.wind||0);for(let r=0;r<n.count;r++)if(n.getMatrixAt(r,Ca),Ro.multiplyMatrices(n.matrixWorld,Ca),wa.copy(e.boundingSphere),wa.radius+=i,wa.applyMatrix4(Ro),ei.ray.intersectsSphere(wa)){let s=ei.ray.origin.distanceTo(wa.center)-wa.radius;s<=ei.far&&t.push({o:n,i:r,d:s})}}else{e.boundingBox||e.computeBoundingBox();let i=n.matrixWorld.equals(r_)?e.boundingBox:Ea.copy(e.boundingBox).applyMatrix4(n.matrixWorld),r=i.containsPoint(ei.ray.origin)?0:ei.ray.intersectBox(i,lh)?lh.distanceTo(ei.ray.origin):1/0;Number.isFinite(r)&&r<=ei.far&&t.push({o:n,i:-1,d:r})}}if(!n.userData.hit)for(let e of n.children)ym(e,t)}}function a_(n,t){let{o:e,i}=n,r=e.geometry,s=r.attributes.position,o=r.index;if(!Array.isArray(e.material)&&xm(e.material))return;i>=0?(e.getMatrixAt(i,Ca),Ro.multiplyMatrices(e.matrixWorld,Ca)):Ro.copy(e.matrixWorld),ad.copy(Ro).invert(),fs.origin.copy(ei.ray.origin).applyMatrix4(ad),fs.direction.copy(ei.ray.direction).applyMatrix3(mm.setFromMatrix4(ad));let a=fs.direction.length();if(!a)return;fs.direction.multiplyScalar(1/a);let c=t_(r),l=o?o.count:s.count,f=ei.near*a,u=Math.max(0,r.drawRange.start),d=Math.min(l,u+r.drawRange.count),h=t.depth*a,g=e.userData.parkMotion,v=g?.wind||0,p=v?2.4*g.time+Ca.elements[14]:0,m=v?.36*Math.sin(1.78*g.time+Ca.elements[12]):0;function E(x){let M=v*sn.smoothstep(x.y,.24,1);x.x+=M*Math.sin(p+2.9*x.y),x.z+=M*m}function A(x,M,y){if(xm(y))return;let S=y.side===Yn,T=y.side!==An;for(let b=x-x%qs;b<M;b+=qs){if(c){let _=b*6/qs;if(Ea.min.fromArray(c,_),Ea.max.fromArray(c,_+3),v&&Ea.expandByScalar(Math.abs(v)),!Ea.containsPoint(fs.origin)&&(!fs.intersectBox(Ea,lh)||lh.distanceToSquared(fs.origin)>h*h))continue}for(let _=Math.max(x,b),w=Math.min(M,b+qs);_+2<w;_+=3){let D=o?o.getX(_):_,F=o?o.getX(_+1):_+1,B=o?o.getX(_+2):_+2;if(Bl.fromBufferAttribute(s,D),Ta.fromBufferAttribute(s,F),Aa.fromBufferAttribute(s,B),v&&(E(Bl),E(Ta),E(Aa)),!fs.intersectTriangle(Bl,S?Aa:Ta,S?Ta:Aa,T,ah))continue;let V=ah.distanceTo(fs.origin);if(V<f||V>h)continue;let I=r.userData.materialNames?.[r.userData.materialIds?.[Math.floor(_/3)]];if(I==="雨 · 斜向雨幕"||I==="雪 · 随风飘落"||!_r.getBarycoord(ah,Bl,Ta,Aa,gm)||!n_(y,r,D,F,B,gm,i>=0?e:null,i))continue;h=V,t.depth=V/a,t.point.copy(ah).applyMatrix4(Ro),_r.getNormal(Bl,Ta,Aa,t.normal).applyNormalMatrix(mm.getNormalMatrix(Ro)),t.normal.dot(ei.ray.direction)>0&&t.normal.negate(),t.source=I;let N=r.attributes.tint;t.tag=N?Math.round(N.getW(D)*(N.normalized?255:1)):0,t.material=y,t.mesh=e,t.color.copy(Co)}}}if(Array.isArray(e.material))for(let x of r.groups)A(Math.max(u,x.start),Math.min(d,x.start+x.count),e.material[x.materialIndex]);else A(u,d,e.material)}function vm(n,t,e){if(!n||!t)return null;n.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!0,!0),ei.layers.mask=n.layers.mask,ei.near=Math.max(.001,n.near||0),ei.far=n.far||1/0,ei.setFromCamera(i_,n);let i=[];ym(t,i),i.sort((l,f)=>l.d-f.d);let r={point:new $,normal:new $,depth:ei.far,color:new ae};for(let l of i){if(l.d>r.depth)break;a_(l,r)}if(!r.mesh)return null;let[s,o]=Qv(r.mesh,r.material,r.source,r.tag,r.color),{point:a,normal:c}=r;return{point:a,normal:c,distance:a.distanceTo(e||ei.ray.origin),type:s,label:o||ld[s],color:"#"+r.color.getHexString()}}function _m(n,t,e){let{shell:i,windows:r,door:s,strip:o,wallClock:a,plant:c,box:l,post:f,rod:u,ring:d,panel:h,fill:g,text:v,line:p,disk:m,spot:E,person:A,block:x,shadow:M,laptop:y,tumbler:S,wood:T,shine:b,glow:_,volume:w}=t,{s:D,dialog:F,play:B,save:V,toast:I}=e,[N,U,Q]={art:["模型工作室","ARCHITECTURE   /   STUDIO",7029040],math:["数学建模工坊","MATHEMATICAL MODELLING",1395016],physics:["光学实验室","OPTICS   /   LIGHT & COLOUR",1980500],study:["静读室","STUDY HALL",6508865],studio:["排练室","REHEARSAL   /   玉带草地音乐会",4533819],gallery:["四季来信","CAMPUS PHOTO EXHIBITION",2506318]}[n],ot=2635585,Et=13805433,mt=11187895,G=15328731,it=16186098,Y=n==="studio",lt=n==="gallery",tt=n==="study",X=(At,dt)=>({label:At,run:dt});function ft(At,dt){let bt="club."+At,st=!D.flags[bt];D.flags[bt]=!0,st&&(D.coins+=20),V(),B("scan"),I(dt+(st?"　+20 校园币":"　·　已完成"))}let O=(At,dt,bt,st,Tt=1.86)=>Object.assign(E("event",At,dt,bt,Tt),{run:st});i(Y?11439224:lt?14802385:G,16119023,ot),r(G,ot,5,.91,3.5,.54),s(Et,ot);for(let At=-2;At<3;At++)for(let dt=-1;dt<2;dt++)o(4*dt,At*2.7,3.72,2.84,.16,ot,Y||tt?16769196:15925240);a(6.2,2.9,-7.21,0,.37),c(-5.93,-6.07,1.4),c(5.9,6.15,1.25);for(let At of[-1,1]){for(let dt=0;dt<19;dt++)l(At*(4.24+dt*.14),2.04,-7.4,.091,4.04,.132,Et,0,T);l(At*5.4,2.93,-7.26,.5,.83,.32,ot);for(let dt of[2.78,3.12])d(At*5.4,dt,-7.085,.102,mt,b,0,Math.PI/2)}l(0,2.27,-7.43,8.13,3.02,.14,ot),h(0,2.27,-7.335,7.98,2.87,0,1530,550,(At,dt,bt)=>{g(At,0,0,dt,bt,"#"+Q.toString(16));for(let st=0;st<50;st++)p(At,30*st,0,30*st,bt,1,"#ffffff0e"),p(At,0,30*st,dt,30*st,1,"#ffffff0e");if(v(At,U,62,88,32,"#a3e4d8"),v(At,N,57,212,87,"#fff8e4"),v(At,{art:"为湖边的小亭挑一款屋面。",physics:"改变入射角，观察光路。",math:"寻找环线上的最短路。",study:"慢一点，读完这一页。",studio:"记住旋律，接上最后一小节。",gallery:"同一条河，四种不同的天气。"}[n],62,330,37,"#eff5f1",400),v(At,"CENTRAL SOUTH UNIVERSITY     /     "+D.nearest.name,62,481,24,"#f1ce9d"),n==="physics")At.beginPath(),At.moveTo(1080,80),At.lineTo(895,430),At.lineTo(1265,430),At.closePath(),At.lineWidth=4,At.strokeStyle="#c9f8ff",At.stroke(),p(At,728,325,979,271,7,"white"),["#fa7658","#ffb15a","#fff183","#59ebab","#83cbff","#bb8fed"].forEach((st,Tt)=>{p(At,979,271,1173,255+Tt*8,5,st),p(At,1173,255+Tt*8,1472,291+Tt*33,7,st)});else if(Y){for(let st=0;st<5;st++)p(At,869,202+st*28,1450,202+st*28,2,"#edd4b2");[4,3,2,4,1,3].forEach((st,Tt)=>{let pt=910+Tt*98,Gt=202+st*28;m(At,pt,Gt,14,"#ffd38d"),p(At,pt+13,Gt,pt+13,Gt-106,4,"#ffd38d")})}else if(n==="math"){let st=[[894,289],[1165,109],[1190,412],[1435,260]];for(let[Tt,pt,Gt]of[[0,1,3],[0,2,8],[1,2,2],[1,3,9],[2,3,4]]){let[ie,ye]=st[Tt],[H,L]=st[pt];p(At,ie,ye,H,L,4,"#acceca"),v(At,Gt,(ie+H)/2+13,(ye+L)/2-8,35,"#f3c992")}st.forEach(([Tt,pt],Gt)=>{m(At,Tt,pt,35,"#b9e6cb"),v(At,"ABCD"[Gt],Tt-14,pt+12,36,"#144646")})}else for(let st=0;st<32;st++){let Tt=58+Math.sin(st*17)*43+Math.sin(st*.18)*57;g(At,865+st*18,340-Tt,14,Tt,"#c3e8de"),g(At,865+st*18,349,14,Tt*.47,"#81a4ad")}});function Kt(At,dt,bt,st,Tt=Et){l(At,.766,dt,bt,.073,st,Tt,0,T),x(At,dt,bt,st);for(let pt of[-1,1])for(let Gt of[-1,1])l(At+pt*(bt*.5-.14),.38,dt+Gt*(st*.5-.12),.068,.76,.068,ot);M(At,dt,bt+.42,st+.31,.36)}function Nt(At,dt){l(At,.449,dt,.51,.07,.48,ot),l(At,.71,dt+.223,.5,.48,.053,Q,0,T);for(let bt of[-1,1])for(let st of[-1,1])l(At+bt*.187,.213,dt+st*.176,.037,.43,.037,mt,0,b);x(At,dt,.46,.46),M(At,dt,.69,.66)}function K(At,dt,bt,st,Tt){F(At,dt,bt.map((pt,Gt)=>X(pt,()=>Gt===st?ft(n,Tt):F("再试一次",n==="physics"?"角度以镜面的法线为基准，两侧对称。":"沿线相加。经过更多节点，也可能比直达更快。",[X("继续",()=>K(At,dt,bt,st,Tt)),X("回到室内")]))))}if(n==="art"){Kt(0,.69,4.21,2.96),l(0,.83,.69,4,.061,2.76,it),l(0,.87,.69,3.79,.029,2.54,8697532);for(let Tt=0;Tt<3;Tt++)l(0,.91+Tt*.064,.69,1.68-.12*Tt,.084,1.42-.12*Tt,15126428);for(let Tt=0;Tt<6;Tt++){let pt=Tt*Math.PI/3;f(.57*Math.sin(pt),1.382,.69+.57*Math.cos(pt),.033,.68,9124645)}let At=[["青瓦",3425876],["朱漆",10830125],["鎏金",15117635]],dt=new Pe,bt=new $n({color:At[D.flags.roof||0][1],shininess:48});for(let Tt=0;Tt<8;Tt++){let pt=new oe(new gn(.89*(7-Tt)/8,.93*(8-Tt)/8,.083,6),bt);pt.position.y=1.718+.026*Tt+.005*Tt*Tt,dt.add(pt)}dt.position.z=.69,t.group.add(dt);for(let Tt=0;Tt<16;Tt++){let pt=Tt*2.399,Gt=Math.cos(pt)*1.43,ie=.69+Math.sin(pt)*.93;ie>1.52||(f(Gt,1,ie,.018,.27,Et),f(Gt,1.21,ie,.093+.016*Math.sin(Tt),.27,6719333))}for(let Tt of[-1,1]){Kt(4.61*Tt,-3,2.66,1.58,G),y(4.61*Tt,.803,-3),Nt(4.61*Tt,-1.85),c(5.58*Tt,3.96,1.03);for(let pt=0;pt<6;pt++)l(4.61*Tt-.85,.82+pt*.038,-3,.53,.036,.38,pt%2?G:Et,pt*.08);for(let pt=0;pt<4;pt++){let Gt=Tt*(1.1+pt*.84);l(Gt,.098,-5.41,.73,.187,1.13,it),l(Gt,.234,-5.41,.59,.096,.76,Et);for(let ie=0;ie<3+pt;ie++)l(Gt,.36+ie*.166,-5.41,.54,.158,.58,it,ie*(pt+1)*.118)}}A(1,-4.61,-1.85,0,!0),O("改造湖心亭 · 选材",0,3.19,()=>F("玉带河 · 湖心亭","选一种屋面，看它在自然光下的颜色。当前作品会保存在本机。",At.map(([Tt,pt],Gt)=>X(Tt,()=>{D.flags.roof=Gt,bt.color.setHex(pt),ft("art","试作完成 · "+Tt)}))),2.42),O("阅读设计手册",0,-4.52,()=>F("纸上造楼","用同样的一叠方形卡片，逐层转过不同的角度。试着从侧面看这四座白模，哪一座的轮廓最接近螺旋线？",[X("到另一侧看看")]))}else if(Y){let At=function(){let dt=[[0,2,4,2],[4,2,0,2],[2,0,2,4]],bt=dt[Math.floor(Math.random()*3)];function st(){bt.forEach((pt,Gt)=>setTimeout(()=>B("note",{index:pt}),350*Gt)),F("草地音乐会 · 合奏","听四个音，弹回同一句旋律。低音是 1，中音是 3，高音是 5。",[X("听一遍示范音阶",()=>{[0,2,4].forEach((pt,Gt)=>setTimeout(()=>B("note",{index:pt}),300*Gt)),F("示范音阶","低、中、高分别对应 1、3、5。准备好之后，再听一次要弹的旋律。",[X("重听旋律",st),X("开始弹奏",()=>Tt(0,[]))])}),X("开始弹奏",()=>Tt(0,[])),X("重听",st)])}function Tt(pt,Gt){F("合奏　"+(pt+1)+" / 4","琴键　"+Gt.concat(Array(4-pt).fill("—")).join("   "),[0,2,4].map((ie,ye)=>X(["1　低音","3　中音","5　高音"][ye],()=>{B("note",{index:ie});let H=Gt.concat(ie+1);if(pt<3)return Tt(pt+1,H);H.every((L,nt)=>L===bt[nt]+1)?ft("studio","排练成功 · 情人坡解锁安可曲"):F("错过了半拍","原曲　"+bt.map(L=>L+1).join("   ")+`
演奏　`+H.join("   "),[X("再来一次",st),X("稍后再试")])})))}st()};Kt(0,-3.41,3.38,.85,ot),l(0,.858,-3.42,3.2,.15,.78,1645340);for(let dt=0;dt<36;dt++){let bt=-1.493+dt*.0855;l(bt,.958,-3.31,.081,.052,.52,it),![2,6].includes(dt%7)&&dt<35&&l(bt+.043,.999,-3.397,.048,.062,.339,1644825)}for(let dt of[-1,1]){for(let bt=0;bt<3;bt++){let st=dt*(2.92+bt*.78),Tt=-.44+bt*.46;f(st,.57,Tt,.024,1.14,ot),f(st,.036,Tt,.24,.062,ot),l(st,1.26,Tt,.62,.37,.044,ot,0,void 0,-.37),l(st,1.27,Tt+.025,.49,.3,.015,G,0,void 0,-.37),Nt(st,Tt+.88)}for(let bt=0;bt<7;bt++)l(6.93,2,-6+bt*1.84,.1,2.99,1.61,bt%2?7423035:8475719,0,T)}A(1,-2.92,.44,0,!0),A(2,3.7,.9,0,!0),O("弹奏 · 草地音乐会",0,-2.24,At,2.65),O("打开乐谱",0,4.75,()=>F("缺一名键盘手","我们要去情人坡演出。到电子琴前试弹四个音，演奏成功就能在坡上听到安可曲。",[X("去试试")]))}else if(lt){let At=[["朝雾","有人等一班早车，有人在等第一束光。",11324103],["午后","连廊下的风，把笔记翻到了下一章。",6270426],["晚霞","桥上的人停下来，水面也跟着静了。",15832672],["夜雨","最后一间亮灯的教室，倒映在路面上。",3359592]];for(let dt=0;dt<4;dt++){let Gt=function(ie){return(1+Math.sin(ie*474.42))*.5},[bt,st,Tt]=At[dt],pt=4.92-dt*3.37;l(3.86,1.7,pt,.38,3.4,2.94,ot),x(3.86,pt,.38,2.94),h(3.652,1.96,pt,2.59,1.66,-Math.PI/2,804,510,(ie,ye,H)=>{let L=ie.createLinearGradient(0,0,0,H);L.addColorStop(0,"#"+Tt.toString(16)),L.addColorStop(.6,dt===3?"#566787":"#ffe2bf"),L.addColorStop(.61,"#718c91"),L.addColorStop(1,"#273948"),g(ie,0,0,ye,H,L),m(ie,178+dt*134,152+dt*29,42,"#fff1cb");for(let nt=0;nt<17;nt++){let Rt=Gt(nt*dt+3+nt)*65+12;g(ie,nt*50,303-Rt,47,Rt,"#243841"),g(ie,nt*50,315,43,Rt*.86,"#415563")}for(let nt=0;nt<155;nt++)g(ie,Gt(nt*.546)*ye,315+Gt(nt)*189,83,2,"#ffefcc44");v(ie,bt,40,69,44,"white")}),O("赏画 · "+bt,2.32,pt,()=>{D.flags["gallery"+dt]=!0,V();let ie=At.filter((ye,H)=>D.flags["gallery"+H]).length;F(bt+"　"+ie+" / 4",st,[X(ie===4?"集齐四季明信片":"收好明信片",()=>{ie===4&&ft(n,"四季来信")})])},1.57),dt%2&&(l(-2.32,.25,pt,1.33,.5,2.91,Et,0,T),x(-2.32,pt,1.33,2.91),E("sit","坐下赏画",-1.1,pt,1.19,0,[-1.95,pt,-Math.PI/2]))}A(1,2,-4,-Math.PI/2)}else{for(let At=0;At<3;At++)for(let dt of[-1,1]){let bt=dt*3.26,st=3.5-At*3.63;Kt(bt,st,4,1.39,n==="physics"?12111051:Et);for(let Tt of[-1,1])Nt(bt+Tt*.91,st+1.13);if(At===1&&A(1,bt+.91,st+1.13,0,!0),n==="physics"){l(bt,.834,st,3.62,.056,.39,ot);for(let Tt=0;Tt<4;Tt++){let pt=bt-1.38+Tt*.94;f(pt,1.086,st,.03,.44,mt,b),l(pt,.904,st,.266,.103,.356,mt),Tt===0?l(pt,1.342,st,.39,.18,.23,11949623):Tt===3?l(pt,1.33,st,.043,.65,.61,it):d(pt,1.34,st,.213,ot,b,Math.PI/2)}l(bt,1.34,st,2.91,.011,.011,16734283,0,_)}else{y(bt+.91,.803,st+.12),S(bt+.45,.803,st-.18,6001278);for(let Tt=0;Tt<4;Tt++)l(bt-.97,.829+Tt*.049,st,.44,.047,.31,[6585732,14733486,10042421,G][Tt],Tt*.033);tt&&(f(bt,1.114,st,.024,.61,mt),l(bt,1.428,st,2.61,.088,.14,ot),l(bt,1.376,st,2.51,.024,.113,16773571,0,_))}E("sit","坐下自习",bt-.94,st+1.72,.94,0,[bt-.91,st+1.13,0])}n==="math"&&O("推演 · 最短路",0,4.95,()=>K("给骑手指路","下课前从 A 送到 D。路线用时依次为 AB 3 分、AC 8 分、BC 2 分、BD 9 分、CD 4 分。选哪条最快？",["A → B → D","A → B → C → D","A → C → D"],1,"最快只用 9 分钟")),n==="physics"&&O("调试 · 反射镜",0,4.95,()=>K("光路偏转","入射光与镜面夹角为 30°，请按相对法线的角度设置反射接收器。",["30°","45°","60°"],2,"接收器对准了反射光")),tt&&E("read","翻阅桌上的笔记",0,4.95,1.6);for(let At=0;At<4;At++){let dt=-5+At*3.15;l(6.73,1.13,dt,.47,2.26,2.66,ot),x(6.73,dt,.47,2.66);for(let bt=0;bt<5;bt++)for(let st=0;st<18;st++)l(6.49,.24+.42*bt,dt-1.16+.135*st,.105,.3+.071*Math.sin(st*bt),.12,[13282176,9808035,15261642,7114395][(bt+st)%4])}}}var _i=Math.PI,rn=_i/2,Io=2*_i,bm=sn.clamp,Mm=new $(0,1,0),l_='"Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif',Ie=(n,t,e,i,r,s,o=600,a="left",c=l_)=>{n.font=o+" "+r+"px "+c,n.textAlign=a,n.textBaseline="middle",n.fillStyle=s,n.fillText(t,e,i)},Ne=(n,t,e,i,r,s)=>{n.fillStyle=s,n.fillRect(t,e,i,r)},Pn=(n,t,e,i,r,s,o)=>{n.beginPath(),n.moveTo(t,e),n.lineTo(i,r),n.lineWidth=s,n.strokeStyle=o,n.stroke()},Li=(n,t,e,i,r)=>{n.beginPath(),n.arc(t,e,i,0,Io),n.fillStyle=r,n.fill()},ds=(n,t,e,i=50,r=600)=>(s,o,a)=>{Ne(s,0,0,o,a,t),Ie(s,n,o*.5,a*.51,i,e,r,"center")};function Ra(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d")}function Ia(n){let t=new yi(n.canvas);return t.colorSpace=Tn,t.anisotropy=4,t}function c_(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function u_(n){let t=Ra(2048,768),e=t.createLinearGradient(0,0,0,610);e.addColorStop(0,"#77b0dc"),e.addColorStop(.55,"#e6f1f5"),e.addColorStop(.76,"#fdf0cd"),e.addColorStop(1,"#617a4d"),Ne(t,0,0,2048,768,e);for(let r=0;r<3;r++){t.beginPath(),t.moveTo(0,760);for(let s=0;s<2064;s+=16)t.lineTo(s,320+32*r+24*Math.sin(s*.012+r)+15*Math.cos(s*.018+r)+8*n());t.lineTo(2048,760),t.fillStyle=["#d4e1e0","#b5c8c6","#98afa5"][r],t.fill()}for(let r=0;r<40;r++){let s=r*57-8,o=273+144*n(),a=46+150*n();Ne(t,s,o,a,250,r%3?"#dac9b3":"#e0e3df"),Ne(t,s+a-16,o,16,250,"#8d9c9f"),Ne(t,s-3,o,a+8,5,"#fff8e7");for(let c=o+10;c<510;c+=15){Ne(t,s,c,a-16,9,"#768695");for(let l=s+3;l<s+a-16;l+=9)Ne(t,l,c,3,9,"#ded2c4");Ne(t,s,c+9,a-16,2,"#fff2d9")}}Ne(t,0,520,2048,248,"#adbb8d");let i=(r,s,o,a,c,l)=>{let f=o/180;Pn(t,r,s,r+.02*o,s-o*.8,6*f,"#625548"),Pn(t,r,s,r+.004*o,s-o*.18,7*f,"#dedbd3");for(let u=0;u<27;u++){let d=f*18,h=u*2.4,g=Math.sqrt(n())*o*.36,v=r+Math.cos(h)*g,p=s-o*.72+Math.sin(h)*g*.72;Pn(t,r,s-o*.36,v,p,2*f,"#625548"),Li(t,v,p,d,a);for(let m=0;m<28;m++){let E=n()*Io,A=n()*d*1.8,x=Math.cos(E)*A,M=Math.sin(E)*A;Li(t,v+x,p+M,d*(.11+.29*n()),M<-d*.3&&n()>.34?l:M<d*.58?c:a)}}};for(let r=0;r<18;r++)i(r*128+n()*26,522,100+102*n(),"#456653","#8ba15a","#c1be69");for(let r=0;r<11;r++)i(r*214+n()*38,602,164+172*n(),"#294c3d","#5c883f","#9ebc52");return Ia(t)}function h_(n){let t=Ra(512,128);Ne(t,0,0,512,128,"#f3f1eb");for(let e=0;e<510;e++){let i=n()*132-2,r=n()*800-310;t.beginPath(),t.moveTo(r,i),t.bezierCurveTo(r+85,i-2,r+92,i+1,r+265,i-.3),t.lineWidth=.2+n()*1.2,t.strokeStyle=e%2?"#ffffff45":"#62290012",t.stroke()}return Ia(t)}var cd=class{constructor(t,e){this.material=t,this.name=e,this.p=[],this.n=[],this.c=[],this.u=[],this.i=[],this.mat=new Ee,this.normal=new Ce,this.pos=new $,this.size=new $,this.v=new $,this.color=new ae}add(t,e,i,r,s,o,a,c,l,f){let{p:u,n:d,c:h,u:g,i:v,mat:p,v:m,normal:E}=this,A=t.attributes,x=u.length/3;p.compose(this.pos.set(e,i,r),c,this.size.set(s,o,a)),E.getNormalMatrix(p);let M=this.color.set(l);for(let y=0;y<A.position.count;y++){m.fromBufferAttribute(A.position,y).applyMatrix4(p),u.push(m.x,m.y,m.z),m.fromBufferAttribute(A.normal,y).applyMatrix3(E).normalize(),d.push(m.x,m.y,m.z);let S=this.material.isMeshBasicMaterial?1:.9+.1*m.y;if(h.push(M.r*S,M.g*S,M.b*S),this.material.map){let T=A.uv.getX(y),b=A.uv.getY(y);g.push(f?f[0]+T*f[2]:T,f?f[1]+b*f[3]:b)}}if(t.index)for(let y=0;y<t.index.count;y++)v.push(x+t.index.getX(y));else for(let y=0;y<A.position.count;y++)v.push(x+y)}flush(t){if(!this.p.length)return;let e=new He;for(let[r,s,o]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])s.length&&e.setAttribute(r,new we(s,o));e.setIndex(this.i);let i=new oe(e,this.material);i.name=this.name,t.add(i),this.p=this.c=this.u=this.i=this.n=null}};function Sm(n,t="中南大学",e){let i={...Object.fromEntries(["art","studio","math","physics","gallery","study"].map(kt=>[kt,[14,15,4.2,0,5.25]])),class:[13.2,15.6,4.1,0,5.42],cafe:[11.6,13.4,4.2,0,4.13],library:[16,18,7.05,0,6.55],range:[14,27,5.25,0,9.35]};if(!Object.hasOwn(i,n))throw new Error("Unknown room "+n);let[r,s,o,a,c]=i[n],l=-r/2,f=r/2,u=-s/2,d=s/2,h=new Pe;h.name=t+" · "+{class:"教室",library:"图书馆",range:"运动靶场",cafe:"麓隅咖啡"}[n];let g=[a,c,0],v=[l+.22,f-.22,u+.22,d-.22],p=[],m=[],E=[],A=[],x=[],M=[],y=c_(n.length*177+41),S=kt=>kt[Math.floor(y()*kt.length)],T=[],b=[],_=(kt,zt)=>{kt.vertexColors=!0;let Bt=new cd(kt,zt);return T.push(Bt),Bt},w=_(new $n({shininess:28,specular:1710618}),"建筑与家具"),D=_(new Ri,"软装与绿植"),F=_(new $n({map:h_(y),specular:2434081,shininess:19}),"木饰面"),B=_(new $n({specular:9541273,shininess:70}),"金属"),V=_(new $n({opacity:.18,transparent:!0,specular:16777215,shininess:45,depthWrite:!1}),"玻璃"),I=_(new Ue({toneMapped:!1}),"灯具"),N=new Ze,U=new gn(1,1,1,16),Q=new ci(1,12,8),ot=new gn(1,1,1,6),Et=new ci(1,7,4),mt=new yn,G=new sr(1,.082,6,24),it=new gn(1,.72,1,14),Y=new On,lt=new On,tt=new qn,X=new $,ft=(kt=0,zt=0,Bt=0)=>kt||zt||Bt?lt.setFromEuler(tt.set(zt,kt,Bt,"YXZ")):Y;function O(kt,zt,Bt,Ht,Qt,re,ne,_t=0,P=w,et=0,rt=0){P.add(N,kt,zt,Bt,Ht,Qt,re,ft(_t,et,rt),ne)}function Kt(kt,zt,Bt,Ht,Qt,re,ne,_t,P=w,et=0){P.add(new Hs(Ht,Qt,re,1,ne),kt,zt,Bt,1,1,1,ft(et),_t)}function Nt(kt,zt,Bt,Ht,Qt,re,ne=w,_t=U){ne.add(_t,kt,zt,Bt,Ht,Qt,Ht,Y,re)}function K(kt,zt,Bt,Ht,Qt,re=w){re.add(Q,kt,zt,Bt,Ht,Ht,Ht,Y,Qt)}function At(kt,zt,Bt,Ht,Qt=w,re=ot){X.set(zt[0]-kt[0],zt[1]-kt[1],zt[2]-kt[2]);let ne=X.length();ne<1e-4||(lt.setFromUnitVectors(Mm,X.normalize()),Qt.add(re,(kt[0]+zt[0])/2,(kt[1]+zt[1])/2,(kt[2]+zt[2])/2,Bt,ne,Bt,lt,Ht))}function dt(kt,zt,Bt,Ht,Qt,re=w,ne=0,_t=0){re.add(G,kt,zt,Bt,Ht,Ht,Ht,ft(ne,_t),Qt)}function bt(kt,zt,Bt,Ht,Qt,re){let ne=new Yi(Ht,Qt,re,1.75);return ne.position.set(kt,zt,Bt),h.add(ne),ne}function st(kt,zt,Bt,Ht,Qt,re=0,ne){let _t={x:Bt,z:Ht,kind:kt,label:zt,r:Qt,yaw:re};return ne&&(_t.seat=ne),m.push(_t),_t}let Tt=(kt,zt,Bt,Ht=0,Qt=!1)=>E.push({seed:kt,x:zt,z:Bt,yaw:Ht,sit:Qt}),pt=(kt,zt,Bt,Ht)=>p.push([kt-Bt*.5,kt+Bt*.5,zt-Ht*.5,zt+Ht*.5]),Gt,ie,ye,H,L;function nt(kt,zt,Bt,Ht,Qt,re,ne,_t,P,et=0){ye+ne+4>2048&&(ye=4,H+=L+8,L=0),(!ie||H+_t+4>2048)&&(ie=Ra(2048,2048),Gt=_(new Ue({map:Ia(ie),toneMapped:!1,alphaTest:.26}),"室内标识"),ye=4,H=4,L=0),ie.save(),ie.translate(ye,H),ie.beginPath(),ie.rect(0,0,ne,_t),ie.clip(),P(ie,ne,_t),ie.restore(),Gt.add(mt,kt,zt,Bt,Ht,Qt,1,ft(re,et),16777215,[(ye+.5)/2048,1-(H+_t-.5)/2048,(ne-1)/2048,(_t-1)/2048]),ye+=ne+8,L=Math.max(L,_t)}let Rt=1536,It=Ra(Rt,Rt);It.scale(Rt/r,Rt/s),It.translate(r/2,s/2);function Z(kt,zt,Bt,Ht,Qt=.4,re=.19,ne="8,13,16"){It.save(),It.shadowColor="rgba("+ne+","+Qt+")",It.shadowBlur=re*Rt/r,It.shadowOffsetX=Rt*2,Ne(It,kt-Bt/2-2*r,zt-Ht/2,Bt,Ht,"#000"),It.restore()}function Yt(kt,zt,Bt,Ht,Qt){It.save(),It.translate(kt,zt),It.scale(Bt,Ht);let re=It.createRadialGradient(0,0,.01,0,0,1);re.addColorStop(0,Qt),re.addColorStop(1,"#ffffff00"),Ne(It,-1,-1,2,2,re),It.restore()}function Pt(){let kt=n==="cafe"?[1.9,.17,"#877564",["#aa805b","#b99169","#b0845f","#b8906e"]]:n==="library"?[.92,.92,"#918878",["#c0b6a4","#bfb6a3","#c5bba9","#c2bbac"]]:n!=="range"?[.82,.82,"#aaa99f",["#c9c8be","#c4c4bf","#c1c5bd","#c7c6bf"]]:[1.2,1.2,"#171d23",["#303b41","#313d42","#354045"]],[zt,Bt,Ht,Qt]=kt;Ne(It,l,u,r,s,Ht);for(let re=u;re<d;re+=Bt)for(let ne=l-(n==="cafe"?y()*zt:0);ne<f;ne+=zt)if(Ne(It,ne,re,zt-.007,Bt-.007,S(Qt)),n==="cafe")for(let _t=0;_t<10;_t++)Ne(It,ne+y()*.78,re+y()*.16,y(),.006,S(["#521e000d","#ffffff08"]));for(let re=0;re<24e3;re++)Ne(It,y()*r+l,y()*s+u,.013,.012,re%2?"#26150014":"#ffffff18");for(let re of[-1,1])Z(0,re*d,r,.3,.72,.5),Z(re*f,0,.3,s,.7,.45)}Pt();let qt=3490633,$t=1646887,Ft=13539666,Jt=11975871,de=16772548;function se(kt,zt,Bt,Ht,Qt,re,ne,_t=0,P=w){O(kt,zt,Bt,Ht,Qt,re,ne,_t,P)}function Vt(kt,zt,Bt){se(0,o/2,d+.1,r,o,.2,kt,0,D),se(0,o/2,u-.1,r,o,.2,kt,0,D),se(f+.1,o/2,0,.2,o,s,kt,0,D),se(0,o+.08,0,r,.16,s,zt,0,D),n==="range"&&se(l-.1,o/2,0,.2,o,s,kt);for(let Ht of[-1,1])O(0,.065,Ht*(d-.023),r,.13,.048,Bt),O(Ht*(f-.023),.065,0,.048,.13,s,Bt),O(Ht*(f-.052),o-.12,0,.108,.24,s,Bt);O(0,o-.1,d-.046,r,.2,.093,Bt)}function ct(kt,zt){O(0,1.315,d-.058,2.42,2.63,.128,zt);for(let Bt of[-1,1]){O(Bt*.545,1.25,d-.141,1.07,2.5,.07,kt,0,F),O(Bt*.56,1.67,d-.182,.68,1.19,.018,zt),O(Bt*.56,1.67,d-.2,.61,1.125,.025,6847872),O(Bt*.56,1.87,d-.218,.61,.035,.01,Jt),O(Bt*.56,1.48,d-.218,.61,.035,.01,Jt),At([Bt*.126,.77,d-.254],[Bt*.126,1.36,d-.254],.021,Jt,B,U);for(let Ht of[.81,1.32])O(Bt*.126,Ht,d-.221,.03,.03,.066,Jt,0,B);O(Bt*.547,.163,d-.186,1.062,.3,.017,zt)}O(0,2.86,d-.085,1.01,.297,.17,zt),nt(0,2.86,d-.172,.94,.235,_i,408,105,ds("↖  出 口  EXIT","#0b6951","#ddfff2",51)),O(0,1.77,d-.219,.843,.289,.027,zt),nt(0,1.77,d-.236,.8,.26,_i,480,152,ds("回到校园","#143536","#f0f5e6",61)),Z(0,d-.27,2.5,.3,.45,.28),st("exit","返回校园",0,d-.65,1.46,_i)}function W(kt,zt,Bt=1,Ht=0,Qt=14472902,re=!0){Nt(kt,Ht+.215*Bt,zt,.226*Bt,.43*Bt,Qt,D,it),Nt(kt,Ht+.426*Bt,zt,.233*Bt,.05*Bt,Qt,w),Nt(kt,Ht+.455*Bt,zt,.204*Bt,.009*Bt,4273185,D);for(let ne=0;ne<23;ne++){let _t=2.39*ne,P=.64+y()*.93,et=.08+(1.63-P)*.34,rt=Math.sin(_t)*Bt*et,at=Math.cos(_t)*Bt*et,k=[kt,Ht+.41*Bt,zt],ut=[kt+rt*.5,Ht+Bt*(P-.094),zt+at*.5],vt=[kt+rt,Ht+Bt*P,zt+at];At(k,vt,.006*Bt,5793592,D);let J=X.set(vt[0]-ut[0],vt[1]-ut[1],vt[2]-ut[2]);lt.setFromUnitVectors(Mm,J.normalize()),D.add(Et,...vt,Bt*.076,Bt*(.16+y()*.13),Bt*.026,lt,S([3503437,3892767,8562506,6323764]))}Ht===0&&(Z(kt,zt,Bt*.44,Bt*.44,.6,.2),re&&pt(kt,zt,Bt*.53,Bt*.53))}function Mt(kt,zt,Bt,Ht,Qt,re,ne){O(kt,zt+re*.5,Bt,Ht-.008,re-.005,Qt-.007,15391940);for(let _t of[.002,re-.002])O(kt,zt+_t,Bt,Ht,.004,Qt,ne);O(kt-Ht/2+.003,zt+re/2,Bt,.007,re,Qt,ne)}function Ct(kt,zt,Bt,Ht=qt){O(kt,zt+.01,Bt,.34,.018,.231,Ht,0,B),O(kt,zt+.02,Bt-.032,.31,.005,.112,$t);for(let Qt=0;Qt<5;Qt++)O(kt,zt+.023,Bt-.072+Qt*.021,.31,.002,.003,Ht);O(kt,zt+.022,Bt+.063,.124,.003,.074,8620428),O(kt,zt+.128,Bt-.134,.34,.217,.015,Ht,0,B,-.226),O(kt,zt+.128,Bt-.124,.315,.188,.004,3297121,0,I,-.226);for(let Qt=0;Qt<5;Qt++)O(kt-.017,zt+.162-.021*Qt,Bt-.127+Qt*.0047,.19-Qt%2*.055,.007,.003,Qt%2?15248755:8961740,0,I,-.226)}function Ot(kt,zt,Bt,Ht){Nt(kt,zt+.109,Bt,.036,.218,Ht,w),Nt(kt,zt+.213,Bt,.038,.009,Jt,B),Nt(kt,zt+.233,Bt,.037,.034,$t),Nt(kt,zt+.255,Bt,.016,.01,$t)}function Ut(kt,zt,Bt,Ht,Qt,re){se(l-.1,Ht*.5,0,.2,Ht,s,kt),se(l-.1,(o+Qt)*.5,0,.2,o-Qt,s,kt);let ne=s-.9,_t=ne/Bt,P=Qt-Ht,et=new Ue({map:u_(y),toneMapped:!1}),rt={value:0};et.customProgramCacheKey=()=>"roam-window-lights",et.onBeforeCompile=gt=>{gt.uniforms.duskWindows=rt,gt.fragmentShader=`uniform float duskWindows;
`+gt.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec2 roomCell=floor(vMapUv*vec2(126.,52.));
        float useLight=step(.48,fract(sin(dot(roomCell,vec2(5.871,11.121)))*4649.5));
        float windowMask=1.-smoothstep(.028,.065,length(sampledDiffuseColor.rgb-vec3(.181,.238,.301)));
        diffuseColor.rgb+=vec3(.96,.637,.23)*windowMask*useLight*duskWindows;`)};let at=new oe(new yn(s*4.8,12),et);at.name="远景 · 校园",at.rotation.y=rn,at.position.set(l-3.4,2.18,0),h.add(at);for(let gt=0;gt<=Bt;gt++){let wt=-ne*.5+gt*_t,Dt=gt===0||gt===Bt,Zt=Dt?.92:.28;O(l-.025,(Qt+Ht)*.5,wt,.25,P,Zt,kt),!Dt&&O(l+.113,(Qt+Ht)*.5,wt,.043,P,.12,zt)}let k=Qt-P*.23;for(let gt=0;gt<Bt;gt++){let wt=(gt+.5-Bt/2)*_t;O(l+.053,k,wt,.093,.084,_t,zt),O(l+.055,Ht+.026,wt,.09,.052,_t,zt),O(l-.002,Ht+P*.5,wt,.012,P,_t-.12,13032676,0,V);for(let Dt=-2;Dt<=2;Dt++){let Zt=wt+Dt*(_t-.23)/4;O(l+.055,Ht+P*.5,Zt,.098,P,Dt===0?.088:.038,zt),Math.abs(Dt)===1&&(O(l+.115,Ht+.64,Zt+.038,.04,.114,.027,qt,0,B),O(l+.143,Ht+.68,Zt+.01,.017,.025,.08,$t,0,B))}if(re){let Dt=re+y()*.25;for(let Zt=0;Zt<Math.floor(Dt/.068);Zt++)O(l+.167,Qt-.08-Zt*.068,wt,.078,.025,_t-.17,15591901,0,w,0,.59);for(let Zt of[-.31,.31])O(l+.205,Qt-Dt/2,wt+_t*Zt,.009,Dt,.013,13026742)}}O(l+.089,Ht-.027,0,.4,.07,s,zt),O(l+.093,Qt,0,.31,.14,s,kt),n==="library"&&O(l+.06,3.7,0,.2,.28,s,zt);let ut=bt(l+.87,Math.min(3.3,o-.52),.3,16772561,31,11),vt=new Nr(16771273,.67);vt.position.set(-4,5,-3),h.add(vt);let J=new ae(2373473),yt=new ae(16757637),q=new ae(16777215);x.push(gt=>{let wt=Math.cos((gt-12.4)*_i/12),Dt=bm((wt+.16)*3,0,1),Zt=bm(1-Math.abs(wt)*3,0,1);rt.value=1-Dt,et.color.copy(J).lerp(q,Dt).lerp(yt,Zt*.58),ut.intensity=(n==="cafe"?3:4)+Dt*17,ut.color.copy(q).lerp(yt,.32+Zt*.65),Sn.value=Dt*1.33,vt.intensity=.16+Dt*.37,vt.color.set(16773089).lerp(yt,Zt*.7)})}function xt(kt,zt,Bt,Ht,Qt){let re=new $(kt,zt,Bt),ne=new $(Math.sin(Ht),0,Math.cos(Ht));w.add(U,kt,zt,Bt,Qt,.088,Qt,ft(Ht,rn),$t),re.addScaledVector(ne,.048),nt(...re,Qt*1.93,Qt*1.93,Ht,256,256,(et,rt,at)=>{Li(et,128,128,127,"#fbf8f0");for(let k=0;k<60;k++){let ut=k*Io/60,vt=k%5?119:109;Pn(et,128+vt*Math.cos(ut),128+vt*Math.sin(ut),128+124*Math.cos(ut),128+124*Math.sin(ut),k%5?1:3,"#213539"),k%5===0&&Ie(et,String(k/5||12),128+89*Math.sin(ut),128-89*Math.cos(ut),25,"#233237",650,"center")}});let _t=new Pe;_t.position.copy(re),_t.rotation.y=Ht,h.add(_t);let P=[.42,.72].map((et,rt)=>{let at=new Ze(.053*Qt,et*Qt,.01);at.translate(0,et*Qt/2,0);let k=new oe(at,new Ue({color:rt?13192498:1057576}));return k.position.z=.011+rt*.012,_t.add(k),k});x.push(et=>{P[0].rotation.z=-et*Io/12,P[1].rotation.z=-et*Io})}function te(kt,zt,Bt,Ht,Qt,re=qt,ne=de){for(let _t of[-1,1])O(kt+Ht*.4*_t,(o+Bt)*.5,zt+Qt*.3*_t,.015,o-Bt,.015,re);O(kt,Bt,zt,Ht,.084,Qt,re),O(kt,Bt-.044,zt,Ht-.055,.013,Qt-.048,ne,0,I)}function Wt(kt,zt,Bt,Ht){O(kt,o-.049,zt,Bt,.098,Ht,15132379),O(kt,o-.1,zt,Bt-.11,.028,Ht-.11,3226682),O(kt,o-.117,zt,Bt-.32,.02,Ht-.32,14079949);for(let Qt=0;Qt<6;Qt++)O(kt,o-.128,zt-.09+Qt*.036,Bt-.45,.009,.011,11121068)}function ue(){Vt(15460833,15132641,7634816),Ut(15460833,6515563,4,.91,3.62,.44),ct(12618585,qt);for(let _t=0;_t<8;_t++)O(0,o-.012,u+_t*2,r,.031,.02,12895935);for(let _t of[-5.35,-2.04,1.41,4.71])for(let P of[-4.26,0,4.26])te(P,_t,3.52,2.46,.23,12699071,16776948);te(0,u+.77,3.55,7.7,.14,5662309);for(let _t of[-2.11,2.11])for(let P of[-3.51,3.13])Wt(_t,P,1.08,1.08);O(0,1.925,u+.093,10.38,2.47,.173,qt),O(0,1.92,u+.191,10.21,2.34,.035,1393725);for(let _t of[.749,3.101])O(0,_t,u+.214,10.37,.059,.069,Jt,0,B);O(0,.722,u+.287,10.45,.045,.174,Jt,0,B);for(let _t of[-1,1]){let P=_t*3.86;O(P,1.93,u+.232,.028,2.28,.013,5272681),O(P,.78,u+.298,.22,.071,.08,12434584);for(let et of[0,1,2])O(P+_t*(.31+et*.08),.76,u+.312,.067,.021,.019,et?16249823:16768145,et*.62,D);O(_t*5.56,2.66,u+.22,.371,.731,.36,qt);for(let et of[2.53,2.84])w.add(U,_t*5.56,et,u+.409,.13,.035,.13,ft(0,rn),$t),dt(_t*5.56,et,u+.438,.106,6711398)}nt(-3.845,1.91,u+.263,2.265,2.051,0,520,474,(_t,P,et)=>{let rt="#c1d2b5",at="#f7d895";_t.rotate(-.022),Ie(_t,"01   空 气 阻 力",15,54,35,at),Pn(_t,15,84,325,84,2,at),Ie(_t,"Fᴅ  =   ½ ρ v² Cᴅ A",31,153,43,rt,400,"left","Georgia"),Ie(_t,"若速度提高 20% …",31,237,29,rt,400),Ie(_t,"F₂ / F₁ = 1.2² = 1.44",31,314,36,rt,400,"left","Georgia"),Ie(_t,"∴  阻力增加 44%",31,398,33,at)}),nt(3.872,1.91,u+.263,2.228,2.051,0,516,474,(_t,P,et)=>{let rt="#c1d2b5",at="#f7d895";Ie(_t,"02   阻力与速度",24,54,33,at),Pn(_t,47,102,47,386,2,rt),Pn(_t,47,386,434,386,2,rt),Ie(_t,"F",21,114,31,rt),Ie(_t,"v",445,384,31,rt),_t.beginPath(),_t.moveTo(47,386),_t.quadraticCurveTo(248,385,398,115),_t.strokeStyle=at,_t.lineWidth=3,_t.stroke(),_t.setLineDash([6,8]),Pn(_t,47,240,312,240,1,rt),Pn(_t,312,240,312,386,1,rt),Li(_t,312,240,5,at),Ie(_t,"F ∝ v²",139,151,37,rt,500)}),O(0,2.038,u+.305,5.099,2.745,.084,2240310),O(0,3.46,u+.315,5.17,.12,.146,Jt),nt(0,2.046,u+.351,4.98,2.63,0,1080,576,(_t,P,et)=>{let rt=_t.createLinearGradient(0,0,P,et);rt.addColorStop(0,"#0f2c47"),rt.addColorStop(1,"#16596b"),Ne(_t,0,0,P,et,rt);for(let at=0;at<42;at++)Pn(_t,0,at*23,P,at*23,1,"#b0e1ec10");for(let at=0;at<48;at++)Pn(_t,at*23,0,at*23,et,1,"#b0e1ec10");Ie(_t,"轨道交通工程     /     公开课",58,59,25,"#87d8e5",400),Ie(_t,"高速列车与空气动力学",54,143,66,"#fffcf1",700),Ie(_t,"AERODYNAMICS  OF  HIGH-SPEED  TRAINS",59,205,21,"#9ddbdc",500),Ie(_t,"01",1012,61,28,"#eba968",600,"right"),Pn(_t,62,248,137,248,5,"#ffc274");for(let at=0;at<9;at++)_t.beginPath(),_t.moveTo(49,304+at*20),_t.bezierCurveTo(514,304+at*20,481,249+at*7,1057,259+at*9),_t.strokeStyle=at%3?"#73cbc5":"#f6b663",_t.lineWidth=2,_t.stroke();_t.beginPath(),_t.moveTo(P,351),_t.lineTo(875,351),_t.bezierCurveTo(760,351,736,359,604,429),_t.bezierCurveTo(500,489,487,500,571,506),_t.lineTo(P,506),_t.closePath(),_t.fillStyle="#eaf0ea",_t.fill(),_t.beginPath(),_t.moveTo(629,423),_t.lineTo(739,374),_t.lineTo(789,374),_t.lineTo(734,423),_t.closePath(),_t.fillStyle="#1e374a",_t.fill(),Ne(_t,848,378,232,45,"#24384a");for(let at=0;at<4;at++)Ne(_t,896+48*at,378,6,45,"#ebefea");Ne(_t,608,448,472,7,"#cc4c37"),Pn(_t,451,521,P,521,5,"#a2bcc7"),Ie(_t,"中 南 大 学    ·    "+t,56,525,23,"#f0f5df",500)}),xt(4.238,3.592,u+.134,0,.272),Nt(0,3.78,-3.19,.044,.62,qt),Kt(0,3.403,-3.19,.55,.155,.411,.031,15198435),w.add(U,.11,3.406,-3.41,.06,.052,.06,ft(0,rn),$t),I.add(U,.11,3.406,-3.44,.042,.022,.042,ft(0,rn),11460607);for(let _t=0;_t<10;_t++)O(-.198+.039*_t,3.391,-2.982,.018,.059,.01,6385779);let Qt=-1.89,re=-5.69;pt(Qt,re,1.88,.787),Z(Qt,re,1.98,.84,.64,.21),O(Qt,.51,re,1.72,1.02,.696,qt),O(Qt,.531,re+.36,1.61,.844,.059,13343591,0,F),O(Qt,1.04,re,1.91,.081,.804,8016180,0,F),nt(Qt,.57,re+.393,1.17,.33,0,460,122,ds("中 南 大 学","#82532c","#ffe6ae",57)),O(Qt-.38,1.18,re,.065,.231,.062,$t),O(Qt-.38,1.391,re,.622,.347,.045,$t,0,w,-.2),At([Qt+.51,1.072,re+.04],[Qt+.51,1.408,re-.09],.014,$t),At([Qt+.51,1.408,re-.09],[Qt+.51,1.453,re-.232],.025,$t),Mt(Qt+.182,1.083,re,.226,.3,.032,2250613),Tt(19,-1.37,-6.449,_i),W(-5.684,-6.29,1.244),W(5.629,-6.91,1.513);let ne=0;for(let _t=0;_t<6;_t++){let P=-3.436+_t*1.47;for(let et of[-1,1])for(let rt=0;rt<2;rt++){let at=et*(1.935+rt*2.481),k=1.937;pt(at,P+.206,k,1.078),Z(at,P+.197,k,1.013,.29,.288),O(at,.751,P,k,.057,.486,14923128,0,F),O(at,.569,P-.194,k-.049,.259,.029,13411945,0,F),O(at,.582,P,k-.13,.024,.288,7634816);for(let ut of[-1,1]){let vt=at+ut*.468,J=at+ut*.838;O(J,.385,P,.056,.725,.09,7634816),O(J,.031,P+.191,.077,.056,.952,7634816),O(J,.229,P+.456,.054,.432,.071,7634816),O(vt,.434,P+.484,.752,.05,.411,13211482,0,F),O(vt,.746,P+.68,.758,.289,.05,14397046,0,F,-.134);for(let q of[-1,1])O(vt+.265*q,.566,P+.641,.028,.494,.034,7634816,0,w,-.134);(_t+rt+(ut===-1?1:0)+(et===1?2:0))%4===0&&!(_t===5&&rt===0)?(Tt(2+ne++,vt,P+.476,0,!0),y()<.31?Ct(vt,.781,P,7634816):Mt(vt,.781,P,.224,.299,.018,15000791),Ot(vt+.32,.781,P-.069,S([5869210,13421755,8738122]))):y()>.84&&Mt(vt-.116,.781,P-.039,.17,.244,.024,S([1393725,7040653,10048328]))}}}for(let _t=0;_t<3;_t++){let P=-3.41+_t*3.46;O(f-.052,2.46,P,.095,1.48,1.076,8741696);let et=["列车风","微压波","减 阻"][_t];nt(f-.104,2.46,P,1.006,1.399,-rn,279,383,(rt,at,k)=>{Ne(rt,0,0,at,k,"#e4e3ce"),Ie(rt,"RAIL    /    0"+(_t+1),21,36,17,"#5c6a6e"),Ie(rt,et,20,99,51,"#21495b");for(let ut=0;ut<21;ut++)rt.beginPath(),rt.moveTo(0,198+ut*7),rt.bezierCurveTo(127,153+ut*9,121,308+ut*4,at,158+ut*6),rt.strokeStyle=ut%4?"#32808f":"#e49746",rt.lineWidth=3,rt.stroke()})}st("lesson","听课 · 高速列车与空气动力学",0,-4.75,1.93),st("lesson","听课 · 高速列车与空气动力学",0,.1,1.78),st("lesson","听课 · 高速列车与空气动力学",0,4.24,1.94),st("sit","入座自习",2.89,4.981,1.41,0,[2.4,4.393,0]),bt(-2.1,3.2,-4.033,16775147,22,10),bt(3.12,3.2,1.63,16776698,30,11),bt(0,3.17,5.14,16775916,21,9),Yt(0,-5.3,4,1.9,"#ffffe441")}function xe(){let ne="#f8cd8e",_t="#16382f",P="#f6edda";Vt(14140582,9796452,8410172),Ut(14799289,4144432,4,.69,3.74,.31),ct(8410172,4471601);function et(J,yt,q,gt=1,wt=!0){let Dt=gt;Nt(J,yt+.006*Dt,q,.104*Dt,.01*Dt,15787475,w),Nt(J,yt+.061*Dt,q,.066*Dt,.104*Dt,15787475,w,it),Nt(J,yt+.114*Dt,q,.059*Dt,.004*Dt,8999725),wt&&dt(J+.068*Dt,yt+.064*Dt,q,.029*Dt,15787475);for(let Zt=-1;Zt<=1;Zt++)w.add(Et,J+Zt*.017*Dt,yt+.116*Dt,q,.012*Dt,.002*Dt,.025*Dt,ft(Zt*-.56),16311491)}function rt(J,yt,q,gt=.168){Nt(J,o-.066,yt,gt*.43,.127,qt),Nt(J,(q+o)*.5,yt,.009,o-q,$t),Nt(J,q+gt*.93,yt,gt*.38,gt*.41,Ft,B),K(J,q,yt,gt,16768418,I),dt(J,q-.023,yt,gt*.996,Ft,B,0,rn)}for(let J=-11;J<=11;J++)O(J*.488,o-.157,0,.113,.31,s,7160358,0,F);for(let J of[-4.14,3.99])for(let yt of[-.35,2.31,4.8])rt(J,yt,2.471,.167);for(let J=-2;J<=2;J++)rt(J*1.59,-3.35,J%2?3.368:3.572,.157);O(0,1.9,u+.067,r-.18,3.8,.142,8542009,0,F),O(0,1.291,u+.202,10.8,1.293,.154,3429961);for(let J=-30;J<=30;J++)O(J*.174,1.385,u+.301,.008,1.052,.021,8231302);for(let J=0;J<7;J++)O(0,.926+J*.163,u+.305,10.73,.006,.013,8231302);O(0,.466,u+.564,10.64,.932,.979,8410172,0,F),O(0,.954,u+.58,10.78,.094,1.04,15129284),pt(0,u+.558,10.76,1.11);for(let J=-6;J<=6;J++)O(J*.8,.47,u+1.062,.778,.746,.041,8541490,0,F),O(J*.8,.71,u+1.103,.22,.026,.056,Ft,0,B);let at=(J,yt,q)=>{Ne(J,0,0,yt,q,_t),J.strokeStyle=ne,J.lineWidth=4,J.beginPath(),J.arc(yt*.5,q*.325,q*.2,_i*.96,2.04*_i),J.stroke(),J.beginPath();for(let[gt,wt]of[[.293,.355],[.408,.251],[.47,.336],[.547,.181],[.63,.307],[.73,.349]])J.lineTo(yt*gt,q*wt);J.stroke();for(let gt=0;gt<3;gt++)J.beginPath(),J.moveTo(yt*.31,q*(.37+.027*gt)),J.bezierCurveTo(yt*.47,q*(.298+.04*gt),yt*.59,q*(.465+.017*gt),yt*.69,q*(.356+.029*gt)),J.stroke();Ie(J,"麓   隅",yt*.5,q*.614,q*.24,ne,500,"center",'"STSong","SimSun",serif'),Ie(J,"L U Y U    C O F F E E",yt*.5,q*.823,q*.059,P,600,"center")};O(0,2.67,u+.283,2.486,2.198,.183,Ft,0,B),nt(0,2.67,u+.381,2.433,2.146,0,630,550,at);for(let J of[-1,1]){let yt=J*3.44;O(yt,2.524,u+.178,3.875,2.089,.13,4204832,0,F);for(let q of[1.58,2.208,2.844,3.472])O(yt,q,u+.452,3.96,.071,.474,12686177,0,F),O(yt,q-.042,u+.593,3.831,.025,.055,16767879,0,I);for(let q=0;q<3;q++)for(let gt=-6;gt<=6;gt++){let wt=yt+gt*.27,Dt=1.619+.632*q,Zt=u+.429;if((gt+q+1)%3===0)for(let ee=0;ee<3;ee++)Nt(wt,Dt+ee*.096+.056,Zt,.079,.109,ee%2?15129284:15787987,w,it);else{let ee=.271+y()*.128;O(wt,Dt+ee*.5,Zt,.189,ee,.112,S([14729626,5400921,10118992,14996915,9195828])),O(wt,Dt+ee-.022,Zt,.204,.027,.131,10584654),O(wt,Dt+ee*.516,Zt+.058,.113,.116,.013,15129284),O(wt,Dt+ee*.569,Zt+.068,.077,.019,.01,5454373)}}}for(let J=-2;J<=2;J++)Nt(-1.11+.149*J,1.193,u+.669,.063,.386,7619372);let k=-3.491;pt(0,k,7.93,1.042),Z(0,k,8.16,1.22,.81,.29),Kt(0,.504,k,7.7,.973,.917,.113,2247748),Kt(0,1.032,k,7.95,.116,1.032,.057,15787475),O(0,.103,k+.457,7.53,.109,.022,Ft,0,B);for(let J=-52;J<=52;J++)Nt(J*.071,.521,k+.464,.024,.79,J%3===0?9132345:9987908,F,ot);O(0,.952,k+.493,7.47,.032,.018,16767379,0,I),O(.01,.571,k+.51,2.42,.671,.072,2247748),nt(.01,.571,k+.551,2.367,.628,0,746,199,(J,yt,q)=>{Ne(J,0,0,yt,q,_t),Ie(J,"麓 隅",41,94,99,ne,500),Pn(J,317,37,317,155,3,ne),Ie(J,"L U Y U    C O F F E E",358,74,29,P),Ie(J,"中 南 大 学   /   "+t,358,128,26,ne,500)});let ut=-2.252;Kt(ut,1.382,k-.097,1.204,.587,.597,.061,2247748),O(ut,1.279,k+.222,1.161,.314,.057,$t),O(ut,1.127,k+.3,1.143,.074,.303,Jt,0,B),O(ut,1.594,k+.214,1.157,.046,.03,Ft,0,B);for(let J=0;J<3;J++){let yt=ut+(J-1)*.347;Nt(yt,1.394,k+.308,.067,.105,Jt,B),At([yt,1.357,k+.307],[yt+.069,1.371,k+.468],.023,$t),et(yt,1.164,k+.319,.82);for(let q=0;q<3;q++)Nt(yt,1.727+q*.062,k-.079,.065,.09,15787475,w,it);O(yt,1.524,k+.223,.092,.035,.008,16770711,0,I)}Nt(ut-.906,1.295,k,.132,.411,$t),Nt(ut-.906,1.64,k,.145,.281,5453350,w,it),Nt(ut-.906,1.797,k,.156,.037,Jt,B);for(let J=0;J<4;J++)et(-1.331+J*.216,1.093,k+.167,.965);O(.364,1.204,k,.045,.229,.048,qt),O(.364,1.401,k,.472,.328,.044,$t,0,w,-.29),nt(.364,1.411,k+.027,.425,.265,0,309,181,(J,yt,q)=>{Ne(J,0,0,yt,q,_t),Ie(J,"在 这 里 点 单",24,54,31,P),Ne(J,23,97,264,2,ne),Ie(J,"ORDER   HERE",25,133,21,ne)},-.29);let vt=2.485;for(let J of[1.125,1.423,1.736])O(vt,J,k,2.05,.041,.753,Ft,0,B);for(let J of[-1,1]){for(let yt of[-1,1])Nt(vt+J,1.429,k+yt*.355,.018,.611,Ft,B);O(vt,1.432,k+.361*J,1.974,.591,.009,14612218,0,V)}for(let J=0;J<2;J++)for(let yt=0;yt<6;yt++){let q=vt-.785+yt*.314,gt=1.15+J*.293,wt=k+.069;if(Nt(q,gt,wt,.131,.014,15129284),J===0)Nt(q,gt+.063,wt,.083,.102,11164716),Nt(q,gt+.114,wt,.087,.027,15787475),K(q,gt+.148,wt,.024,13127982);else for(let Dt=-2;Dt<=2;Dt++){let Zt=1-Math.abs(Dt)*.21;D.add(Q,q+Dt*.043,gt+.039,wt+.012*Dt*Dt,.035,.059*Zt,.098*Zt,ft(-Dt*.12),Dt%2?16757317:14125364)}}for(let J of[-1,1]){let yt=J*2.854;for(let q of[-1,1])Nt(yt+.955*q,3.718,-4.889,.012,.976,$t);O(yt,2.724,-4.889,2.589,1.141,.082,Ft,0,B),nt(yt,2.724,-4.842,2.523,1.074,0,674,287,(q,gt,wt)=>{Ne(q,0,0,gt,wt,_t),J===1?(Ie(q,"咖  啡  与  抹  茶",31,42,28,ne),Ie(q,"MENU",gt-28,43,26,ne,600,"right"),Pn(q,30,73,642,73,2,"#7f8a68"),[["冰拿铁","Iced latte","12"],["美式","Americano","9"],["抹茶","Matcha","15"]].forEach(([Dt,Zt,ee],ve)=>{let Me=112+ve*63;Ie(q,Dt,29,Me,37,P),Ie(q,Zt,203,Me+1,26,P,400),Ie(q,"¥ "+ee,638,Me,37,ne,700,"right")})):(Ie(q,"每日手作",28,42,30,ne),Ie(q,"FRESHLY  BREWED",640,43,22,ne,600,"right"),Pn(q,30,73,642,73,2,"#7f8a68"),Ie(q,"今天也要好好喝咖啡",26,141,44,P,500),Ie(q,"豆香  /  坚果   ·   可可   ·   蜂蜜",28,225,30,ne,500))})}Tt(4,-.271,-4.337,_i),st("buy","麓隅咖啡 · 点单",0,-2.329,2.14),O(l+.556,.764,.983,.786,.09,8.964,12686177,0,F),pt(l+.556,.974,.846,8.977),O(l+.41,.378,.983,.215,.757,8.463,2247748);for(let J=0;J<6;J++){let yt=l+1.355,q=-2.742+J*1.411;Nt(yt,.417,q,.231,.079,8865065,F),dt(yt,.194,q,.191,Ft,B,0,rn);for(let gt=0;gt<4;gt++){let wt=(gt+.5)*rn,Dt=Math.sin(wt),Zt=Math.cos(wt);At([yt+.214*Dt,.013,q+.214*Zt],[yt+.162*Dt,.391,q+.162*Zt],.021,4469034)}Z(yt,q,.421,.409,.47,.196),pt(yt,q,.406,.406),J%2?et(yt-.681,.81,q):W(yt-.881,q+.236,.381,.81,15129284)}Kt(f-.481,.252,.886,.885,.441,8.371,.072,4810841),Kt(f-.123,.931,.886,.243,.912,8.489,.095,2247748),O(f-.197,1.418,.886,.417,.065,8.508,8410172,0,F);for(let J=0;J<38;J++)O(f-.255,1.002,-3.266+J*.223,.024,.687,.015,3695188);pt(f-.484,.858,.934,8.412);for(let J=0;J<3;J++){let q=-1.441+J*2.462,gt=3.882-.951;Nt(3.882,.021,q,.349,.041,qt),Nt(3.882,.4,q,.051,.76,Ft,B),Nt(3.882,.756,q,.62,.067,15787475),Nt(3.882,.719,q,.612,.025,8410172,F),pt(3.882,q,1.156,1.14),Z(3.882,q,1.187,1.153,.416,.27),et(3.882+.269,.794,q-.159),J===0?(Mt(3.882-.168,.791,q,.22,.304,.042,2247748),Mt(3.882-.232,.835,q,.179,.239,.024,11756600)):et(3.882-.28,.793,q+.023),W(3.882,.38+q-.09,.21,.794,2247748,!1),Kt(gt,.411,q,.623,.128,.62,.06,12088395),Kt(gt-.25,.732,q,.138,.567,.62,.061,12353367);for(let wt of[-1,1])for(let Dt of[-1,1])At([gt+wt*.262,.01,q+Dt*.27],[gt+wt*.22,.401,q+Dt*.211],.023,8410172);pt(gt,q,.601,.637),Z(gt,q,.613,.677,.55,.189),J===1&&Tt(6,5.033,q,rn,!0),J===2&&Tt(14,gt,q,-rn,!0),nt(f-.024,2.721,q,1.626,1.977,-rn,376,464,(wt,Dt,Zt)=>{Ne(wt,0,0,Dt,Zt,"#f1ddaf"),Li(wt,181,184,151,["#155549","#aa5132","#db9549"][J]),Li(wt,181,191,89,_t),Li(wt,181,191,78,"#ecd5a2"),Li(wt,181,191,66,J===0?"#bc7347":J===1?"#533125":"#87974a"),Ie(wt,["冰拿铁","美式","抹茶"][J],27,374,42,_t),Ie(wt,["ICED LATTE","AMERICANO","MATCHA"][J],29,427,22,_t)})}st("sit","坐下 · 临窗座",-3.764,1.478,1.21,rn,[l+1.355,1.491,rn]),st("sit","坐下 · 双人桌",2.017,-1.43,1.159,-rn,[2.931,-1.441,-rn]),W(-4.39,5.913,1.29),W(4.479,5.882,1.43),W(-4.815,-4.712,1.428);for(let J of[-2.03,1.584,4.328])Yt(3.342,J,1.32,1.46,"#ffe2a628");Z(f-.63,.887,.921,8.54,.57,.283),Z(l+.53,.9,.997,8.911,.44,.317),xt(-2.289,2.409,d-.072,_i,.478),bt(0,2.78,-4.391,16764815,30,9),bt(3.171,2.469,.234,16758883,16,8),bt(-2.362,2.712,3.243,16768157,15,8)}function Le(){Vt(4543841,2238513,1647403),ct(4543841,$t);let ne=7.42;v[2]=ne+.37,Z(0,ne,13.5,.91,.74,.33);for(let q=0;q<24;q++){let gt=u+.47+q*.901;for(let wt of[-1,1]){let Dt=(f-.14)*wt;O(Dt,2.384,gt,.264,4.77,.869,q%2?2570309:3162698,0,D),O(Dt-wt*.164,.53,gt,.093,.075,.863,q%3===1?8122082:15770444,0,I),O(Dt-wt*.164,3.12,gt,.093,.025,.863,8122082,0,I);for(let Zt=0;Zt<4;Zt++)O(Dt-wt*.157,1.934,gt+.172*Zt-.28,.054,2.178,.057,1647403,0,D)}q%2===0&&(O(0,o-.37,gt,r-.36,.681,.66,q%4===0?1647403:3490636,0,D,.31),q%4===0&&O(0,o-.73,gt-.074,r-.62,.032,.132,14679039,0,I))}for(let q=0;q<28;q++)O(-6.75+q*.5,2.404,u+.185,.477,4.79,.352,q%2?1647403:1120542);for(let q of[-1,1])O(0,q===-1?.32:3.85,u+.396,r-.384,.062,.055,9232088,0,I),O(q*6.29,2.06,u+.419,.079,3.77,.083,15770444,0,I);let _t=[-4.869,-2.419,0,2.419,4.869];for(let q of[-6.102,-3.648,-1.209,1.209,3.648,6.102]){O(q,.046,-2.98,.099,.093,20.77,4543841),O(q,.099,-2.98,.037,.013,20.77,7912373,0,I);for(let gt=0;gt<15;gt++)O(q,.111,6.649-gt*1.39,.072,.015,.229,11862005,0,I)}for(let q=0;q<9;q++)Ne(It,-6.279,6-q*2,12.56,.038,q%2?"#69747a":"#a5aea9");for(let q of[-1,1])O(0,4.382+.236*q,-3,r-.5,.083,.095,1647403);function P(q,gt){let wt="#fff3df",Dt="#111b27",Zt="#72ffff";Li(q,256,256,256,wt),Li(q,256,256,245,gt?Zt:Dt),Li(q,256,256,235,wt);for(let ee=9;ee>=1;ee--){let ve=ee*24;Li(q,256,256,ve,ee>6?Dt:wt),Li(q,256,256,ve-2.2,ee>6?wt:ee>3?Dt:gt?"#1ea599":"#e94e2e")}for(let ee=1;ee<=9;ee++){let ve=ee*24-11;if(ee!==1)for(let Me of[-1,1])Ie(q,String(11-ee),256+Me*ve,256,13,ee>6?Dt:wt,700,"center")}if(gt)Pn(q,193,263,240,306,17,wt),Pn(q,229,307,334,189,17,wt);else{Li(q,256,256,9,wt);for(let ee=0;ee<4;ee++){let ve=Math.cos(ee*rn),Me=Math.sin(ee*rn);Pn(q,256+ve*240,256+Me*240,256+ve*198,256+Me*198,10,Dt)}}}function et(q){let gt=Ra(512,512);return P(gt,q),new Ue({map:Ia(gt),toneMapped:!1})}let rt=et(!1),at=et(!0),k=new mo(1,56);k.attributes.position.setXY(0,.175,.049),k.attributes.uv.setXY(0,.5875,.5245);let ut=new Ze(1,1,1),vt=new $n({color:4543841,shininess:72}),J=new Ue({color:8122082,toneMapped:!1}),yt=new sr(1,.016,8,48);_t.forEach((q,gt)=>{let wt=[-1.391,-4.66,-9.874,-4.66,-1.391][gt],Dt=[.679,.79,.98,.79,.679][gt],Zt=3.718;O(q,Zt+.042,wt,2.29,.141,.17,10005178),O(q,Zt,wt+.103,2.199,.071,.07,1647403);for(let $e of[-1,1])O(q+.711*$e,4.127,wt,.051,.819,.072,4543841);O(q,Zt-.069,wt+.072,2.013,.037,.061,gt===2?15770444:8122082,0,I),O(q,Zt+.358,wt+.152,.833,.52,.131,1120542),nt(q,Zt+.358,wt+.229,.774,.459,0,178,108,ds("0"+(gt+1),"#101b23",gt===2?"#ffb64f":"#a6fff4",76,700));let ee=new oe(k,rt);ee.name="运动靶 0"+(gt+1),ee.scale.setScalar(Dt),ee.userData.lane=gt+1,ee.userData.radius=Dt,h.add(ee),A.push(ee);let ve=new oe(ut,vt);h.add(ve);let Me=new oe(yt,J);Me.visible=!1,ee.add(Me);let fe=0;ee.userData.hit=()=>{fe=.43,ee.material=at,Me.visible=!0,Me.scale.setScalar(1.031)},M.push(($e,ke)=>{let In=(gt===2?1.65:1.563)+(.135+.051*(gt%2))*Math.cos(.78*$e+gt*2.51),gr=q+(gt===2?.154:.383)*Math.sin($e*(1.006+gt*.123)+gt*1.691);ee.position.set(gr,In,wt+.208),ve.scale.set(.093,Zt-In,.069),ve.position.set(gr,(In+Zt)*.5,wt+.095),fe>0&&(fe=Math.max(0,fe-Math.max(ke,0)),Me.scale.setScalar(1.027+.257*(1-fe/.43)),fe===0&&(ee.material=rt,Me.visible=!1))}),Yt(q,wt,.916,1.753,gt===2?"#e197615e":"#34c8ce60"),O(q,.437,ne,2.342,.856,.309,1647403),O(q,.922,ne,2.365,.085,.637,10005178),O(q,.978,ne,2.231,.029,.566,1120542),O(q,.836,ne+.169,2.094,.024,.024,gt===2?15770444:8122082,0,I),O(q-1.139,.319,ne+.125,.076,.619,.119,4543841),nt(q,.521,ne+.172,.827,.293,0,282,102,ds("LANE   0"+(gt+1),"#182831","#cfe9e4",48,600)),Nt(q+.93,1.028,ne,.061,.069,qt),Nt(q+.93,1.071,ne,.045,.037,gt===2?15770444:8122082,I)});for(let q of[-1,1]){let gt=q*6.511;Kt(gt,1.341,10.921,.803,2.662,3.742,.072,1647403),pt(gt,10.921,.823,3.756);for(let wt=0;wt<6;wt++)for(let Dt=0;Dt<2;Dt++){let Zt=9.392+wt*.614,ee=.731+1.241*Dt;O(gt-q*.433,ee,Zt,.081,1.194,.577,4543841),O(gt-q*.498,ee,Zt+.186,.056,.251,.041,qt),O(gt-q*.481,ee+.466,Zt,.012,.061,.414,$t);for(let ve=0;ve<3;ve++)O(gt-q*.477,ee-.44+ve*.051,Zt,.017,.031,.32,1647403)}nt(gt-q*.485,3.18,10.932,3.612,.796,-q*rn,646,146,ds("装 备 柜    /    LOCKERS","#142832","#b6f2ed",44));for(let wt=0;wt<14;wt++){let Dt=q*(1.399+wt*.355);O(Dt,1.85,d-.057,.322,3.67,.097,wt%2?qt:1647403)}}nt(0,3.674,d-.146,6.301,.795,_i,978,126,ds("运 动 射 击    /    VIRTUAL  RANGE","#0e1d25","#b5ece8",52)),nt(-3.901,1.926,d-.122,3.308,1.853,_i,571,326,(q,gt,wt)=>{Ne(q,0,0,gt,wt,"#0b1d28"),Ie(q,"计时挑战",32,59,44,"#ffd29c"),Pn(q,32,105,537,105,4,"#70ccc0"),Ie(q,"站在射击台前，瞄准移动圆靶。",32,164,32,"#eef9f1",500),Ie(q,"击中后靶心会亮起绿光。",32,218,32,"#eef9f1",500),Ie(q,"S P O R T    ·    0 1   —   0 5",32,288,20,"#70ccc0")});for(let q of[-3.744,0,3.744])te(q,10.61,4.365,3.45,.21,1647403,11857646);for(let q of[-4.049,4.049])O(q,o-.319,10.87,.102,.201,4.612,15770444,0,B),bt(q,3.206,9.448,12447743,19,9);bt(0,3.273,-5.338,13297663,42,14),bt(0,3.033,3.529,16765857,29,12),Ne(It,-6.72,8.14,13.44,.082,"#eeb668"),Ne(It,-6.72,8.33,13.44,.024,"#d9ba79");for(let q=-14;q<=14;q++)Pn(It,.449*q,7.816,.449*q+.29,8.128,.157,"#e2a14e");for(let q of[-1,1])Ne(It,q*1.185,8.398,.044,2.776,"#59b1ac");st("shoot","开始打靶挑战",0,9.26,1.921),b.push(rt,at,rt.map,at.map)}function We(){let ne=[9396309,3498341,8009266,5204054,13679753,11830849,14930856,5797254,4804708,9915190,10843474];Vt(14800055,7491645,6306340),Ut(15655370,6306340,5,.953,6.629,0),ct(7554353,3352863);for(let k=-10;k<=10;k++)O(k*.759,o-.121,0,.125,.241,s,5124125,0,F),k%4===0&&O(k*.759,o-.248,0,.055,.02,s-.1,16768149,0,I);let _t=Ra(976,572);Ne(_t,0,0,976,572,"#241817");for(let k=0;k<6;k++){let ut=0;for(;ut<970;){let vt=5+y()*12,J=53+y()*32,yt=(k+1)*95;Ne(_t,ut,yt-J,vt-1,J,"#"+S(ne).toString(16)),Ne(_t,ut+1,yt-13,vt-3,6,"#d6bc8a"),Ne(_t,ut+1,yt-J+5,vt-3,3,"#c5b692"),ut+=vt}}let P=_(new Ri({map:Ia(_t)}),"夹层 · 藏书");function et(k,ut,vt,J,yt,q=2.04){let gt=Math.sign(k),wt=vt;O(k,1.34,ut,q,2.65,.518,6306340,wt,F),O(k-gt*.281,1.329,ut,q-.107,2.47,.083,3481880,wt);for(let Dt=0;Dt<=6;Dt++){let Zt=.122+.367*Dt;if(O(k-gt*.322,Zt,ut,q,.043,.584,12224080,wt,F),Dt===6)continue;let ee=-q*.5+.075;for(;ee<q*.5-.091;){let ve=.031+y()*.047,Me=.172+y()*.143,fe=.178+y()*.057,$e=ut+(ee+ve*.5),ke=Zt+.023,In=k-gt*(.328+.5*fe);O(In,ke+Me*.5,$e,ve-.003,Me,fe,S(ne),wt,D),O(k-gt*(.33+fe),ke+.045,$e,ve-.005,.033,.008,y()>.19?14010022:11241795,wt,D),y()>.56&&O(k-gt*(.33+fe),ke+Me-.026,$e,ve-.009,.009,.006,13014612,wt),ee+=ve}}for(let Dt of[-1,1])O(k-gt*.295,1.239,ut+Dt*(q*.5-.027),.058,2.46,.599,12224080,wt,F);O(k-gt*.282,2.488,ut,q,.309,.645,6306340,wt,F),O(k-gt*.612,2.354,ut,q-.02,.023,.043,16767894,wt,I),nt(k-gt*.611,2.523,ut,q-.18,.212,wt,433,57,ds("0"+yt+"   /   "+J,"#462d1e","#f9dd9e",35)),pt(k-gt*.118,ut,.97,q),Z(k-gt*.199,ut,1.211,q,.789,.282)}for(let k of[-1,1]){let ut=k*6.695;O(ut,3.249,0,2.61,.22,s,12224080,0,F),O(k*5.424,3.275,0,.204,.36,s,6306340,0,F),O(k*5.422,3.086,0,.069,.029,s-.382,16771004,0,I),O(k*5.451,4.37,0,.097,.115,s,12224080,0,F);for(let vt=0;vt<=60;vt++)O(k*5.457,3.823,-8.928+vt*.296,.028,1.04,.029,Ft,0,B);for(let vt=0;vt<4;vt++){let J=-6.32+vt*4.069;if(Nt(k*5.987,1.627,J,.182,3.254,6306340,F),Nt(k*5.987,.153,J,.245,.306,13014612),Nt(k*5.987,3.041,J,.264,.176,13014612),pt(k*5.987,J,.42,.42),Z(k*5.987,J,.523,.539,.67,.31),k===1||vt%2===0){let yt=k*7.65;O(yt,4.694,J,.516,2.635,2.95,6306340,0,F),P.add(mt,yt-k*.262,4.686,J,2.821,2.439,1,ft(-k*rn),15658990);for(let q=0;q<=6;q++)O(yt-k*.392,3.476+.403*q,J,.349,.055,2.946,12224080,0,F);for(let q of[-1,1])O(yt-k*.283,4.702,J+1.443*q,.47,2.64,.077,12224080,0,F)}}for(let vt=0;vt<3;vt++){let J=-4.674+vt*4.141,yt=k===1?["建 筑 与 工 程","医 学 与 健 康","交 通 运 输"][vt]:["文 学 与 艺 术","历 史 与 地 理","自 然 科 学"][vt];et(k*7.462,J,-k*rn,yt,k===1?vt+4:vt+1,2.416),te(k*6.674,J,2.936,.137,2.28,13014612,16770220)}}O(0,3.211,d-.73,10.868,.275,1.46,12224080,0,F),O(0,3.213,d-1.464,10.86,.328,.109,6306340,0,F),O(0,3.046,d-1.464,10.706,.017,.045,16771500,0,I),O(0,4.354,d-1.417,10.816,.106,.104,12224080,0,F);for(let k=0;k<37;k++)O(-5.38+k*.298,3.839,d-1.421,.032,1.003,.034,Ft);for(let k of[-1,1])for(let ut=0;ut<2;ut++){let vt=k*(1.31+2.71*ut);P.add(mt,vt,4.779,d-.125,2.56,2.489,1,ft(_i),16379095);for(let J=0;J<7;J++)O(vt,3.53+.413*J,d-.206,2.691,.067,.383,12224080,0,F);O(vt+k*1.301,4.772,d-.205,.075,2.543,.361,6306340,0,F)}O(0,3.299,u+.091,10.892,6.597,.18,6306340,0,F);for(let k=-30;k<=30;k++)O(k*.17,3.241,u+.209,.054,6.4,.07,8540984,0,F);O(0,2.76,u+.342,6.19,5.519,.213,13014612,0,B),nt(0,2.798,u+.459,6.063,5.323,0,903,793,(k,ut,vt)=>{Ne(k,0,0,ut,vt,"#12352f"),k.strokeStyle="#b79661",k.lineWidth=3,k.beginPath(),k.arc(ut/2,261,210,_i,Io),k.stroke();for(let J=0;J<4;J++){let yt=108+J*23;k.beginPath(),k.moveTo(ut/2-98,yt+51),k.quadraticCurveTo(ut/2-31,yt+39,ut/2,yt+82),k.quadraticCurveTo(ut/2+31,yt+39,ut/2+98,yt+51),k.stroke()}Ie(k,"中 南 大 学 图 书 馆",ut/2,337,68,"#f3d3a2",600,"center",'"STSong","SimSun",serif'),Ie(k,"CENTRAL SOUTH UNIVERSITY  ·  LIBRARY",ut/2,405,24,"#e1c498",500,"center"),Pn(k,259,460,644,460,2,"#bc9c70"),Ie(k,"知 行 合 一      经 世 致 用",ut/2,529,36,"#efdaac",500,"center");for(let J=0;J<13;J++)k.strokeStyle="#386252",k.lineWidth=2,k.beginPath(),k.moveTo(0,611+14*J),k.bezierCurveTo(155,511+18*J,241,789+6*J,496,641+13*J),k.bezierCurveTo(688,543+16*J,777,682+11*J,903,594+11*J),k.stroke()});for(let k of[-1,1]){for(let ut=0;ut<3;ut++)O(k*(3.766+.462*ut),3.232,u+.294,.059,5.877,.073,13014612,0,B);W(k*4.326,u+1.626,1.828,0,12032109)}xt(0,6.056,u+.366,0,.419);let rt=-6.061;Kt(0,.509,rt,5.83,.991,.967,.103,6306340,F),Kt(0,1.056,rt,6.014,.117,1.091,.054,15655370),O(0,.129,rt+.491,5.624,.034,.034,13014612,0,B),O(0,.934,rt+.494,5.636,.038,.027,16768920,0,I),nt(0,.541,rt+.499,3.06,.546,0,699,125,ds("借 阅 服 务    /    LOANS","#462f20","#f6d59c",53)),pt(0,rt,6.09,1.112),Z(0,rt,6.173,1.253,.82,.209);for(let k of[-1,1]){let ut=1.833*k;O(ut,1.302,rt,.071,.371,.074,$t),O(ut,1.497,rt,.623,.395,.054,qt,0,w,-.125),nt(ut,1.506,rt+.029,.581,.335,0,255,149,(vt,J,yt)=>{Ne(vt,0,0,J,yt,"#0c413d"),Ie(vt,"图书检索",19,34,28,"#f2d39b"),Ne(vt,18,66,212,23,"#d7e3dd"),Ie(vt,"书名  /  作者  /  索书号",19,114,15,"#a7ccc4",400)},-.125);for(let vt=0;vt<4;vt++)Mt((1.211+vt*.009)*k,1.116+.043*vt,rt+.178,.247,.341,.041,S(ne));W(2.55*k,rt,.321,1.114,1588536)}Tt(13,0,rt-.919,_i),st("read","借阅图书",0,rt+1.267,2.249);function at(k,ut){Nt(k,.808,ut,.121,.027,13014612,B),Nt(k,.999,ut,.021,.381,13014612,B),At([k,1.195,ut-.159],[k,1.195,ut+.159],.013,13014612,B,U);for(let vt of[-1,1])At([k,1.18,ut+vt*.159],[k,1.296,ut+vt*.159],.013,13014612,B);Kt(k,1.312,ut,.197,.135,.324,.064,2384198),O(k,1.241,ut,.163,.016,.29,16768928,0,I),dt(k,1.24,ut+.174,.02,13014612,B)}for(let k of[-1,1])for(let ut of[0,1]){let vt=3.02*k,J=-1.868+ut*5.066;O(vt,.739,J,1.482,.099,3.952,13080668,0,F),O(vt,.629,J,1.329,.158,3.882,6306340,0,F),pt(vt,J,1.482,3.96),Z(vt,J,1.742,4.21,.399,.41);for(let yt of[-1,1])for(let q of[-1,1])O(vt+.606*yt,.327,J+1.779*q,.122,.652,.117,6306340,0,F);for(let yt=-1;yt<=1;yt++){let q=J+yt*1.278;at(vt,q);for(let gt of[-1,1]){let wt=vt+gt*1.019;O(wt,.394,q,.531,.079,.531,6306340,0,F),Kt(wt,.445,q,.534,.072,.532,.035,3629394),O(wt+gt*.207,.751,q,.076,.51,.571,6306340,0,F),Kt(wt+gt*.18,.852,q,.131,.248,.537,.043,3496787);for(let Zt of[-1,1])for(let ee of[-1,1])O(wt+.197*Zt,.192,q+ee*.208,.047,.384,.048,6306340);pt(wt,q,.518,.561),Z(wt,q,.587,.573,.38,.19);let Dt=gt===k&&yt===0||gt!==k&&yt===(ut?1:-1)&&k===1;if(Dt&&Tt(8+Math.floor(7*y()),wt,q,gt*rn,!0),Dt||y()>.52){let Zt=vt+.419*gt;Mt(Zt,.79,q,.281,.231,.041,S(ne)),Dt&&(Mt(Zt,.834,q-.031,.239,.18,.018,16050897),Ot(Zt+.066,.79,q+.338,S([1588536,13014612,9935258])))}}}te(vt,J,3.65,.197,3.76,6306340,16774359),k===-1&&st("sit","入座阅读",-1.104,J,1.045,rn,[-2.004,J,rn])}for(let k of[-3.241,2.926])for(let vt of[1.19,.97]){let J=4.769+(vt-1)*1.73;dt(0,J,k,vt,13014612,B,0,rn),dt(0,J-.069,k,vt*.981,16772029,I,0,rn);for(let yt=0;yt<5;yt++){let q=yt*Io/5;Nt(Math.cos(q)*vt,(J+o)/2,k+Math.sin(q)*vt,.012,o-J,Ft,B)}}for(let k of[-3.188,2.877])bt(0,4.262,k,16768939,53,12);bt(0,3.723,-6.948,16763772,31,8);for(let k of[-1,1])bt(k*5.233,2.793,.038,16768427,13,7.63);for(let k of[-1.241,1.241])Ne(It,k-.013,-5.335,.026,13.911,"#9e7f4b");st("read","翻阅书架",5.947,-.539,1.445,-rn),st("read","翻阅书架",-5.947,-.539,1.445,rn),st("read","翻阅书架",5.947,3.624,1.445,-rn),st("read","翻阅书架",-5.947,3.624,1.445,rn)}let Sn={value:0},Se={class:ue,cafe:xe,library:We,range:Le}[n];Se?Se():_m(n,{group:h,shell:Vt,windows:Ut,door:ct,strip:te,wallClock:xt,plant:W,box:O,post:Nt,rod:At,ring:dt,panel:nt,fill:Ne,text:Ie,line:Pn,disk:Li,spot:st,person:Tt,block:pt,shadow:Z,laptop:Ct,tumbler:Ot,wood:F,shine:B,glow:I,volume:Mt},e);let Ke=new yn(r,s),Qe=new $n({map:Ia(It),specular:n==="range"?2633008:4670781,shininess:31}),pn=new oe(Ke,Qe);pn.rotation.x=-rn,pn.name="地坪 · 静态阴影",h.add(pn);for(let kt of T)kt.flush(h);if(n!=="range"){let kt=f_(h,r,s,o,Sn);b.push(kt)}let hn=new Set(b);h.traverse(kt=>{kt.isMesh&&(hn.add(kt.geometry),hn.add(kt.material),kt.material.map&&hn.add(kt.material.map))});for(let kt of T)hn.has(kt.material)||(kt.material.map&&kt.material.map.dispose(),kt.material.dispose());function Gi(kt=0,zt=0,Bt=15){for(let Ht of x)Ht(Bt);for(let Ht of M)Ht(kt,zt)}function tn(){h.removeFromParent();for(let kt of hn)kt.dispose();hn.clear()}return Gi(),{group:h,spawn:g,bounds:v,boxes:p,spots:m,people:E,targets:A,update:Gi,dispose:tn}}function f_(n,t,e,i,r){let o=new Uint8Array(4194304),a=1024/t,c=1024/e,l=255/i,f=new Float32Array(3),u=new Float32Array(3),d=new Float32Array(3),h=1.86,g=.66;function v(x,M,y,S,T){let b=f,_=u,w=d,D=x[3*M+1],F=x[3*y+1],B=x[3*S+1];if(!T&&Math.min(D,F,B)>2.732)return;w[0]=D*l,w[1]=F*l,w[2]=B*l,b[0]=(x[3*M]+T*D*h)*a+1024*.5,b[1]=(x[3*y]+T*F*h)*a+1024*.5,b[2]=(x[3*S]+T*B*h)*a+1024*.5,_[0]=(x[3*M+2]+T*D*g)*c+1024*.5,_[1]=(x[3*y+2]+T*F*g)*c+1024*.5,_[2]=(x[3*S+2]+T*B*g)*c+1024*.5;let V=b[1]-b[0],I=b[2]-b[0],N=_[1]-_[0],U=_[2]-_[0],Q=V*U-I*N;if(Math.abs(Q)<.01)return;let ot=Math.max(0,Math.floor(Math.min(b[0],b[1],b[2]))),Et=Math.min(1023,Math.ceil(Math.max(b[0],b[1],b[2]))),mt=Math.max(0,Math.floor(Math.min(_[0],_[1],_[2]))),G=Math.min(1023,Math.ceil(Math.max(_[0],_[1],_[2]))),it=U/Q,Y=-I/Q,lt=-N/Q,tt=V/Q;for(let X=mt;X<=G;X++){let ft=ot+.5-b[0],O=X+.5-_[0],Kt=it*ft+Y*O,Nt=lt*ft+tt*O,K=(X*1024+ot)*4+T;for(let At=ot;At<=Et;At++,Kt+=it,Nt+=lt,K+=4){if(Kt<0||Nt<0||Kt+Nt>1)continue;let dt=w[0]+Kt*(w[1]-w[0])+Nt*(w[2]-w[0]);dt>o[K]&&(o[K]=Math.min(255,dt+.5))}}}let p=new po(o,1024,1024,Ii);p.minFilter=p.magFilter=qi,p.needsUpdate=!0;let m={value:new $(t,i,e)};for(let x of n.children)if(!(!x.isMesh||x.material.transparent||x.material.isMeshBasicMaterial)){if(x.geometry.isBufferGeometry&&x.geometry.attributes.color){let M=x.geometry.attributes.position.array,y=x.geometry.index.array;for(let S=0;S<y.length;S+=3)v(M,y[S],y[S+1],y[S+2],0),v(M,y[S],y[S+1],y[S+2],1)}x.material.customProgramCacheKey=()=>"roam-interior-v2",x.material.onBeforeCompile=M=>{M.uniforms.roomDepth={value:p},M.uniforms.roomSize=m,M.uniforms.roomSun=r;let y=`varying vec3 pRoom; varying vec3 nRoom;
`;M.vertexShader=y+M.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        pRoom=(modelMatrix*vec4(transformed,1.0)).xyz;
        nRoom=mat3(modelMatrix)*normal;`),M.fragmentShader=y+`
        uniform sampler2D roomDepth;
        uniform vec3 roomSize;
        uniform float roomSun;
        float roomContact(vec2 coord,float height){
          float diff=texture2D(roomDepth,coord).r*roomSize.y-height;
          return smoothstep(.025,.105,diff)*(1.-.54*smoothstep(.38,1.9,diff));
        }
        float roomLight(vec2 coord,float height){
          return 1.-smoothstep(.062,.105,texture2D(roomDepth,coord).g*roomSize.y-height);
        }
      `+M.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 nr=normalize(nRoom);
        vec3 p=pRoom+nr*.022;
        vec2 uvR=p.xz/roomSize.xz+.5;
        vec2 da=vec2(.028,.016)/roomSize.xz;
        vec2 db=vec2(-.019,.03)/roomSize.xz;
        float high=roomContact(uvR,p.y);
        float occ=high*.32+.17*(roomContact(uvR+da,p.y)+roomContact(uvR-da,p.y)+roomContact(uvR+db,p.y)+roomContact(uvR-db,p.y));
        occ*=.13+.57*max(nr.y,0.);
        if(pRoom.y<.01)occ=dot(texture2D(roomDepth,uvR).ba,vec2(.64,.29));
        vec2 rayPixel=(p.xz+p.y*vec2(1.86,.66))/roomSize.xz+.5;
        vec2 a1=vec2(.012,.009)/roomSize.xz;
        vec2 a2=vec2(-.009,.012)/roomSize.xz;
        float lit=.25*(roomLight(rayPixel+a1,p.y)+roomLight(rayPixel-a1,p.y)
                        +roomLight(rayPixel+a2,p.y)+roomLight(rayPixel-a2,p.y));
        lit*=1.-smoothstep(.97,1.,max(rayPixel.x,rayPixel.y));
        float incidence=max(0.,dot(nr,normalize(vec3(-1.86,1.,-.66))));
        float vgn=1.-.22*exp(-max(0.,p.y)*4.)-.13*exp(-max(0.,roomSize.y-p.y)*4.);
        outgoingLight*=vgn*(.836-.476*occ);
        outgoingLight+=vec3(1.,.833,.539)*roomSun*lit*incidence*diffuseColor.rgb;
        #include <opaque_fragment>`)}}let E=new Uint8Array(1024*1024);for(let x=0;x<o.length;x+=4)o[x+2]=Math.min(o[x]*11,255),o[x+3]=Math.min(o[x]*24,255);function A(x,M){let y=1/(M*2+1);for(let S=0;S<1024;S++){let T=0,b=S*1024;for(let _=0;_<M;_++)T+=o[4*(b+_)+x];for(let _=0;_<1024;_++)_+M<1024&&(T+=o[4*(b+_+M)+x]),_>M&&(T-=o[4*(b+_-M-1)+x]),E[b+_]=T*y+.5}for(let S=0;S<1024;S++){let T=0;for(let b=0;b<M;b++)T+=E[S+b*1024];for(let b=0;b<1024;b++)b+M<1024&&(T+=E[S+(b+M)*1024]),b>M&&(T-=E[S+(b-M-1)*1024]),o[4*(S+b*1024)+x]=T*y+.5}}return A(2,10),A(2,7),A(3,3),p}var Ys=Math.PI,La=Ys*.5,Ks=Ys*2,an=Math.sin,Un=Math.cos,lr=sn.clamp,Pa=(n,t,e)=>n+(t-n)*e,Hn=(n=0,t=0,e=0)=>new $(n,t,e),xn=1713715,Vl=989474,ji=1581099,En=3722939,Om=16278329,ms=15591900,be=[.83,.02,0],_e=[.3,.49,.008],De=[.28,.2,.012],me=[.75,.06,.008],gs=[.13,.34,.03],Ji=[.47,.06,.1],Jn=[.21,.06,1.22],uh=[.19,.08,2.6],d_=Hn(0,1,0),wm=Hn(0,-1,0),ud=new Map;function zm(n){return typeof n!="number"?n:(ud.has(n)||ud.set(n,new ae(n)),ud.get(n))}var _n=(n,t)=>zm(n).clone().multiplyScalar(t);function Vm(n=!1){let t=new Xe({vertexColors:!0,roughness:1,metalness:0});return t.name=n?"前景道具 · 拉丝与漆面":"行旅 · 校园装备",t.customProgramCacheKey=()=>n?"roam_foreground_v2":"roam_outfit_v2",t.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 finish; varying vec3 finishV;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
finishV = finish;`),n&&(e.uniforms.propFit=hh,e.vertexShader=`uniform float propFit; varying vec3 propCoord;
`+e.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    propCoord = position;
    gl_Position.xy*=propFit;
    gl_Position.z=mix(-gl_Position.w,gl_Position.z,.12);`),e.fragmentShader=`varying vec3 propCoord;
`+e.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    if (abs(finishV.y-.183)<.001) {
      float d=propCoord.y+sin(19.*propCoord.z+propCoord.x*9.)*.0018+propCoord.x*.135;
      float t=d*1575.+1.27*sin(35.*propCoord.z)+sin(d*3227.);
      float contrast=1.-smoothstep(.7,3.,fwidth(d)*1575.);
      diffuseColor.rgb*=.91+.08*sin(d*290.)+contrast*(.075*sin(t)+.061*cos(.7*t));
    }`).replace("#include <opaque_fragment>",`
    vec3 rayV=normalize(vViewPosition);
    vec3 skyV=reflect(-rayV,normal);
    float edge=pow(clamp(1.-dot(rayV,normal),0.,1.),3.);
    float polish=(1.-finishV.x)*(1.-finishV.x);
    float glow=smoothstep(.02,.62,skyV.y)*.029+.105*pow(max(0.,dot(skyV,vec3(-.81,.48,.335))),16.);
    outgoingLight+=vec3(.53,.78,1.)*(polish*glow+edge*(.022+.105*polish));
    outgoingLight+=diffuseColor.rgb*.058;
    #include <opaque_fragment>`)),e.fragmentShader=`varying vec3 finishV;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=finishV.x;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=finishV.y; totalEmissiveRadiance+=diffuseColor.rgb*finishV.z;`)},t}var hh={value:1},Gm=Vm(),p_=Vm(!0),hd=new Map,fd=new Map;function zl(n,t){return hd.has(n)||hd.set(n,t()),hd.get(n)}var m_=zl("box",()=>new Ze(1,1,1)),Wn=[La,0,0],Zs=[0,0,La],ce=[0,0,0],Tm=[1,1,1],pd=class{constructor(){this.xyz=[],this.rgb=[],this.nrm=[],this.idx=[],this.fin=[],this.rig=[],this.org=Hn(),this.joint=-1}anchor(t,e){this.joint=t.indexOf(e),e.updateWorldMatrix(!0,!1),this.org.setFromMatrixPosition(e.matrixWorld)}point(t,e,i,r,s,o,a,c){this.xyz.push(t+this.org.x,e+this.org.y,i+this.org.z),this.nrm.push(r,s,o),a=zm(a),this.rgb.push(a.r,a.g,a.b),this.fin.push(c[0],c[1],c[2]),this.joint>=0&&this.rig.push(this.joint,0,0,0)}add(t,e,i,r,s=be,o=ce){let a=o.isQuaternion?o:new On().setFromEuler(new qn(...o)),c=t.attributes.position,l=t.attributes.normal,f=Hn(),u=Hn(),d=this.xyz.length/3;for(let h=0;h<c.count;h++)f.set(c.getX(h)*i[0],c.getY(h)*i[1],c.getZ(h)*i[2]).applyQuaternion(a),u.set(l.getX(h)/i[0],l.getY(h)/i[1],l.getZ(h)/i[2]).normalize().applyQuaternion(a),this.point(e[0]+f.x,e[1]+f.y,e[2]+f.z,u.x,u.y,u.z,r,s);if(t.index)for(let h of t.index.array)this.idx.push(h+d);else for(let h=0;h<c.count;h++)this.idx.push(h+d)}box(t,e,i,r=be,s=ce,o=0){if(o>0){let a=zl("box"+[e,o].join(","),()=>new Hs(...e,1,o));this.add(a,t,Tm,i,r,s)}else this.add(m_,t,e,i,r,s)}ball(t,e,i,r=be,s=ce,o=8){let a=zl("sphere"+o,()=>new ci(1,o,Math.max(4,Math.round(o*.56))));this.add(a,t,e,i,r,s)}cyl(t,e,i,r,s=be,o=ce,a=14,c=1){let l=zl("cyl"+a+"-"+c,()=>new gn(c,1,1,a));this.add(l,t,[e,i,e],r,s,o)}ring(t,e,i,r,s=_e,o=ce,a=24,c=6,l=Ks){let f=zl("ring"+[e,i,a,c,l].join(","),()=>new sr(e,i,c,a,l));this.add(f,t,Tm,r,s,o)}rod(t,e,i,r,s=be,o=8,a=1){let c=Hn(...e).sub(Hn(...t)),l=c.length();if(l<1e-6)return;let f=c.multiplyScalar(.5).add(Hn(...t));this.cyl(f.toArray(),i,l,r,s,new On().setFromUnitVectors(d_,c.sub(Hn(...t)).normalize()),o,a)}line(t,e,i,r=be,s=6){for(let o=1;o<t.length;o++)this.rod(t[o-1],t[o],e,i,r,s)}loft(t,e,i=be,r=12){let s=this.xyz.length/3;for(let a=0;a<t.length;a++){let c=t[a],l=t[Math.max(a-1,0)],f=t[Math.min(a+1,t.length-1)];for(let u=0;u<r;u++){let d=u*Ks/r,h=an(d),g=Un(d),v=Hn(h/c[1],0,g/c[2]);if(v.y=-(v.x*((f[1]-l[1])*h+(f[5]||0)-(l[5]||0))+v.z*((f[2]-l[2])*g+(f[3]||0)-(l[3]||0)))/Math.max(1e-4,f[0]-l[0]),v.normalize(),this.point((c[5]||0)+c[1]*h,c[0],(c[3]||0)+c[2]*g,v.x,v.y,v.z,_n(e,c[4]??1),i),a>0){let p=s+(a-1)*r+u,m=s+(a-1)*r+(u+1)%r;this.idx.push(p,m,p+r,m,m+r,p+r)}}}let o=s+(t.length-1)*r;for(let a=1;a<r-1;a++)this.idx.push(s,s+a+1,s+a,o,o+a,o+a+1)}bake(){let t=new He;for(let[e,i]of[["position",this.xyz],["normal",this.nrm],["color",this.rgb],["finish",this.fin]])t.setAttribute(e,new we(i,3));if(t.setIndex(this.idx),this.rig.length){let e=new Float32Array(this.rig.length);for(let i=0;i<e.length;i+=4)e[i]=1;t.setAttribute("skinIndex",new fo(this.rig,4)),t.setAttribute("skinWeight",new un(e,4))}return t.computeBoundingSphere(),t}};function md(n,t){if(!fd.has(n)){let e=new pd;t(e),fd.set(n,e.bake())}return fd.get(n)}function Tr(n,t,e=!1){let i=new oe(md(n,t),e?p_:Gm);return i.castShadow=i.receiveShadow=!e,e&&(i.renderOrder=39,i.frustumCulled=!1),i.name=n,i}function Ui(n,t,e=0,i=0,r=0){return t.position.set(e,i,r),n.add(t),t}function dh(n){let t=new Pe;return t.name=n,t}var g_=[[1595747,1583931,1516854,En,2505035],[15128761,2572901,2563888,15167060,9983815],[8791871,2106936,2892320,15981468,3555415],[2570078,5591109,2629164,13757679,3420474],[10338761,3160913,3679796,16315611,3495015],[7570771,2107705,2826540,15123296,1977386],[14722432,3750218,5321510,10107961,15457734],[15789803,4018802,2104616,3372423,3162201],[3229020,12293487,3287089,14053985,8607545],[4613468,3224384,4732209,9165508,1649453],[12305108,3295579,2368564,3231872,10051390],[14257463,1848904,2169123,3826040,2699579],[3229846,3356229,3744554,16242348,2568774]];function x_(n){let[t,e,i,r,s]=g_[n],o=[15578768,15182467,13798757,15710871,15844518][n%5],a=[1,3,4,6,9,11].includes(n);return{top:t,pants:e,hair:i,trim:r,bag:s,skin:o,s:n,woman:a,cap:n%5===0,pack:n%4!==2,hood:n%4===1}}function y_(n,t){let{skin:e,hair:i,s:r,cap:s,trim:o,woman:a}=t;n.loft([[-.005,.043,.044,-.023,.71],[.019,.079,.078,-.021,.92],[.092,.106,.098,-.016],[.151,.105,.109,-.009],[.208,.072,.08],[.218,.025,.027]],e,me,14);let c=_n(i,.6);for(let l of[-1,1])n.ball([l*.102,.088,-.002],[.015,.025,.017],e,be,ce,6),n.ball([l*.042,.103,-.105],[.014,.018,.006],c,me,[0,-l*.4,0],8),n.ball([l*.04,.109,-.112],[.004,.004,.002],ms,Ji,ce,5),n.rod([l*.024,.134,-.115],[l*.061,.134,-.097],.0045,i,be,5,.75),a&&n.ball([l*.055,.076,-.099],[.021,.008,.004],15308675,be,[0,-l*.5,0],6),r%4===3&&n.ring([l*.044,.099,-.118],.035,.0036,xn,De,[0,-l*.14,0],12,4);r%4===3&&n.box([0,.101,-.12],[.023,.005,.006],xn,_e),n.ball([0,.08,-.111],[.012,.014,.012],_n(e,.87),be,ce,6);for(let l of[-1,1])n.rod([0,.047,-.109],[l*.023,.05,-.106],.0034,9128002,be,5,.7);n.ball([0,.16,.011],[.116,.094,.123],i,be,ce,12),n.ball([0,.103,.06],[.107,.095,.075],i,be,ce,10);for(let l=-1;l<2;l++)n.ball([.059*l,.184-l*.013,-.089],[.065,.047,.044],_n(i,1+l*.12),be,[.11,-l*.44,-.31],8);a&&r%3!==1?n.loft([[-.073,.104,.074,.07,.58],[-.059,.124,.08,.06],[.06,.127,.109,.035],[.166,.112,.1,.028]],i,be,10):a&&(n.ball([0,.201,.125],[.074,.068,.06],i,be,ce,10),n.ball([0,.104,.15],[.046,.121,.048],_n(i,.94),be,[-.24,0,-.22]),n.ball([0,.184,.143],[.056,.025,.04],o,be));for(let l of[-1,1])n.ball([.098*l,.14,-.023],[.02,a?.091:.058,.067],_n(i,.86),be,[0,l*.17,0],8);s&&(n.loft([[.159,.126,.126,.004,.72],[.176,.132,.14,0],[.216,.12,.128],[.25,.082,.081],[.264,.025,.029]],t.bag,be),n.ball([0,.168,-.12],[.12,.012,.091],t.bag,be,[-.1,0,0],12),n.ball([0,.266,0],[.012,.01,.012],o,De),n.box([0,.206,-.136],[.035,.029,.006],o,Ji,[-.27,0,.78]))}function v_(n,t,e,i){let{s:r,skin:s,hair:o,top:a,pants:c,trim:l,bag:f,woman:u,pack:d,hood:h}=t;if(n.ball([0,.545,0],[.066,.099,.069],_n(s,.82),me),n.loft([[-.012,.181,.117,0,.58],[.043,.192,.13],[.083,.187,.119],[.179,u?.148:.166,.101,0,.88],[.343,.187,.125,-.009],[.443,.215,.116],[.486,.204,.101],[.52,.124,.084],[.532,.075,.071]],a),n.loft([[-.01,.193,.124,0,.74],[.037,.197,.132,0,.72]],a,be),n.cyl([0,.515,0],.107,.044,_n(a,.62),be,ce,14,.9),n.cyl([0,.541,0],.084,.013,l,be,ce,14),h){n.ball([0,.493,.08],[.189,.084,.119],_n(a,.78),be);for(let g of[-1,1])n.line([[g*.03,.524,-.09],[g*.032,.459,-.125],[g*.046,.334,-.135]],.0055,ms,be,5),n.cyl([g*.046,.33,-.135],.0068,.022,l,De,ce,6)}else n.line([[0,.037,-.124],[0,.179,-.106],[0,.343,-.137],[0,.45,-.121],[0,.529,-.1]],.0046,_n(a,.48),me,5),n.box([0,.395,-.137],[.008,.034,.007],l,De),r%3===2&&n.box([0,.353,-.131],[.22,.051,.009],l,be);if(n.box([.075,.39,-.123],[.037,.037,.006],l,be,[0,-.27,.785]),!!d){n.anchor(e,i),n.box([0,.264,.147],[.286,.409,.14],f,be,ce,.042),n.box([0,.215,.219],[.245,.235,.075],_n(f,1.32),me,ce,.025),n.box([0,.289,.26],[.203,.01,.009],_n(f,.48),me),n.box([.071,.28,.267],[.009,.032,.008],l,De,[0,0,-.14]),n.box([0,.382,.22],[.07,.04,.008],l,be,ce,.004),n.box([-.016,.382,.225],[.016,.016,.004],f,be,[0,0,.785]);for(let g=0;g<3;g++)n.box([.011,.371+g*.009,.225],[.027,.004,.004],f,be);if(n.box([0,.19,.259],[.219,.017,.008],_n(f,.64),me),r===0){for(let g of[-1,1])n.box([g*.081,.19,.265],[.034,.009,.005],En,Ji),n.rod([g*.121,.121,.238],[g*.121,.314,.238],.003,5466233,me);n.box([-.076,.239,.261],[.044,.029,.007],14190420,me,[0,0,.131],.003),n.box([-.076,.239,.266],[.032,.005,.004],ms,Ji,[0,0,.131])}for(let g of[-1,1])n.line([[g*.087,.423,.16],[g*.12,.515,.05],[g*.12,.505,-.063],[g*.125,.367,-.105],[g*.157,.157,-.059],[g*.139,.094,.116]],.022,_n(f,.91),be,6),n.box([g*.14,.252,-.085],[.047,.035,.042],l,me,[.16,-g*.3,g*.12])}}function __(n,t,e){let{skin:i,pants:r,trim:s,top:o,s:a}=t,c=a===0?15589324:o,l=f=>n.anchor(e.bones,f);l(e.leg),n.loft([[-.45,.054,.06,0,.7],[-.423,.072,.075],[-.274,.075,.08],[.031,.095,.109],[.064,.062,.061,0,.74]],r,be,9),l(e.calf),n.loft([[-.37,.046,.052,0,.76],[-.329,.054,.057],[-.192,.069,.074,.01],[-.025,.068,.072],[.03,.063,.063,0,.88]],r,be,9),n.cyl([0,-.379,0],.045,.093,ms,be,ce,8),n.cyl([0,-.368,0],.047,.012,s,be,ce,8),a%3===0&&(n.rod([e.a*.065,-.056,0],[e.a*.055,-.318,0],.008,_n(r,2.1),be,5),n.rod([e.a*.064,-.039,.023],[e.a*.055,-.322,.02],.008,_n(r,2.1),be,5)),l(e.foot),n.loft([[-.082,.056,.126,-.052,.81],[-.072,.061,.133,-.054],[-.053,.061,.136,-.054]],ms,me,10),n.loft([[-.052,.06,.135,-.055,.79],[-.016,.056,.116,-.047],[.018,.049,.062,0],[.029,.046,.055,0,.76]],a%2===0?_n(r,1.4):ms,be,10),n.rod([e.a*.054,-.043,-.074],[e.a*.051,-.013,-.022],.009,s,be,6),n.rod([-.033,.003,-.09],[.033,.003,-.09],.007,ms,be,5),l(e.arm),n.loft([[-.319,.052,.052,0,.8],[-.276,.067,.066],[-.075,.077,.076],[.009,.074,.07],[.05,.05,.052],[.068,.019,.025]],c,be,9),n.cyl([0,-.132,0],.078,.047,s,be,ce,9),a===0&&n.cyl([0,-.17,0],.077,.018,o,be,ce,9),l(e.fore),n.loft([[-.267,.048,.046,0,.84],[-.22,.058,.057],[-.165,.061,.061],[-.024,.064,.064],[.02,.053,.052]],c,be,9),n.cyl([0,-.249,0],.056,.042,_n(o,.74),be,ce,9),l(e.hand),n.ball([0,-.045,0],[.038,.076,.041],a===0?ji:i,me,ce,8),n.ball([-e.a*.02,-.04,-.032],[.021,.039,.018],a===0?xn:i,me,[-.21,0,0],6)}var Po=Hn(),Am=Hn(),dd=Hn(),Em=Hn(),b_=new On,Cm=new On,Di=Hn();function Rm(n,t,e,i,r,s,o){Po.copy(i).sub(n.position);let a=lr(Po.length(),Math.abs(s-o)+.001,s+o-1e-4);Po.normalize(),Am.copy(r).addScaledVector(Po,-r.dot(Po)).normalize();let c=(s*s+a*a-o*o)/(2*a);dd.copy(Po).multiplyScalar(c).addScaledVector(Am,Math.sqrt(Math.max(0,s*s-c*c))),Em.copy(Po).multiplyScalar(a).sub(dd).normalize(),n.quaternion.setFromUnitVectors(wm,dd.normalize()),t.quaternion.setFromUnitVectors(wm,Em),e.quaternion.copy(t.quaternion).invert(),t.quaternion.premultiply(b_.copy(n.quaternion).invert())}var M_=Hn(0,0,-1);function S_(n,t){let e=-t*.27,i=.285*n;return[Un(e)*i+.105*an(e),1.057,-.56+.105*Un(e)-an(e)*i]}var Im={1:[[.111,.347,-.357],[.18,.305,-.324]],2:[[-.002,.427,-.519],[.156,.38,-.249]],3:[[.038,.399,-.492],[.105,.412,-.492]],4:[[-.077,.512,-.344],[.111,.515,-.34]],5:[[.024,.326,-.29],[.159,.339,-.275]]};function w_(n,t,e,i){switch(t){case 1:n.position.set(.159,.337,-.357),n.rotation.set(-.09,-.17,.06);break;case 2:n.position.set(.122,.43,-.343),n.rotation.set(-.13+e*.16,.39,-.06);break;case 3:n.position.set(.084,.446,-.508),n.rotation.set(-.06+e*.24,.1,.02);break;case 4:n.position.set(.009,.487+i*.075,-.347),n.rotation.set(-.11,0,0);break;case 5:n.position.set(.095,.319+i*.226,-.285+i*.1),n.rotation.set(.035+i*.77,0,0);break}}var Pm=.423,Lm=.414,Dm=.294,Um=.27;function Or(n=0){let t=n===0?0:1+(Math.abs(Math.trunc(n))-1)%12,e=x_(t),i=dh(t===0?"行者 · 玩家":"同学 "+n),r=[];function s(A,x,M=0,y=0,S=0){let T=new fa;return r.push(T),T.name=A,x&&Ui(x,T,M,y,S),T}let o=s("骨盆"),a=s("肩背",o),c=s("颈",a,0,.566,-.007),l=s("行囊",a),f=[-1,1].map(A=>{let x=A<0?"左":"右",M=s(x+"髋",o,.089*A),y=s(x+"膝",M,0,-Pm),S=s(x+"足",y,0,-Lm),T=s(x+"肩",a,.21*A,.456,0),b=s(x+"肘",T,0,-Dm),_=s(x+"腕",b,0,-Um);return{a:A,leg:M,calf:y,foot:S,arm:T,fore:b,hand:_,bones:r,pole:Hn(A*.37,0,1)}}),u=md("student"+t,A=>{A.anchor(r,o),A.ball([0,.032,0],[.181,.103,.106],e.pants),A.anchor(r,a),v_(A,e,r,l),A.anchor(r,c),y_(A,e);for(let x of f)__(A,e,x)}),d=Ui(i,new cl(u,Gm));d.add(o),d.castShadow=!0,d.receiveShadow=!0,d.bind(new ul(r)),d.boundingSphere=new Ci(Hn(0,.86,0),1.24);let h=t===0?1:(e.woman?.949:1.004)+.026*an(n*31.17),g=t===0?0:n*2.4,v=0,p=null,m={};function E(A={}){let{time:x=0,speed:M=0,dt:y=0,turn:S=0,ride:T=!1,sit:b=!1,jump:_=!1,chat:w=!1,kick:D=0,aim:F=0}=A,B=!T&&t===0&&A.item||0;B!==v&&(p&&(p.visible=!1),Im[B]?(p=m[B]||=Ui(a,Xm(B)),p.visible=!0):p=null,v=B),p&&w_(p,B,D,F);let V=T?1:h;d.scale.set(V,V,V),l.scale.setScalar(b?.001:1);let I=x+n*1.974,N=.005*an(I*2.7),U=A.run?1:lr((Math.abs(M)-2.48)/2,0,1),Q=T||b||_?0:lr(Math.abs(M)*.84,0,1),ot=.286+U*.145;g=(g+lr(y,0,.12)*Ks*lr(M/(ot*4),-2.46,2.46))%Ks;let Et=an(g),mt=Un(g*2),G=Q*(.012+.024*U),it=T?.807:b?.45/V+.067:_?.913:.903-Q*(.029+.064*U)+mt*G+U*Q*.043*Et**6;o.position.set(Q*.022*Un(g),it,T?.105:0),a.rotation.set(T?-.129:b?-.02:-.032-Q*(.02+.127*U)+N,T?-.21*S:-Et*Q*.098,T?S*.085:.016*Q*Un(g)),Cm.copy(a.quaternion).invert(),c.rotation.set((T?.12:.032)+(w?.127*an(8.9*I):N),T?-.37*S:w?.105*an(3*I):.147*an(.96*I)+Et*.086*Q,.03*Un(2*I));for(let Y of f){let lt=Y.a,tt=g+(lt===1?0:Ys),X=an(tt),ft=Math.max(0,-Un(tt));T?Di.set(.114*lt,.284,-.128).sub(o.position):b?Di.set(.104*lt,.087,-.46).sub(o.position):_?Di.set(.12*lt,-.61+lt*.055,.185-lt*.152):Di.set(.103*lt,.083+ft*(.162+.124*U)*Q,-.018+X*ot*Q).sub(o.position),Rm(Y.leg,Y.calf,Y.foot,Di,M_,Pm,Lm),Y.foot.rotation.x+=_?-.28:T?.035:-.26*ft*Q,T?(Di.set(...S_(lt,S)).sub(o.position).applyQuaternion(Cm),Di.y+=.045):p?(Di.set(...Im[B][lt<0?0:1]),Di.y+=B===4?F*.075:B===5?F*.22:0,B===5&&(Di.z+=F*.1)):b?Di.set(.138*lt,.16,-.327):_?Di.set(.513*lt,.318,.216*lt):w&&lt===1?Di.set(.331,.324+.066*an(5.1*I),-.317):Di.set(lt*(.242+.009*Un(I)),-.09+.158*U*Q+Q*.062*X*X+N,-.044-X*Q*(.227+.091*U)-Q*.148*U),T||p||b||w?Y.pole.set(lt*.42,-.95,.49):Y.pole.set(lt*.37,0,1),Rm(Y.arm,Y.fore,Y.hand,Di,Y.pole,Dm,Um)}}return i.userData.animate=E,i.userData.shotPose=(A,x)=>p&&qm(p,v,A,x),i.userData.eyeHeight=h*1.583,i.userData.dispose=()=>d.skeleton.dispose(),E(),i}var Ar=10267315,cr=3688018,fh=15199454,km=[2528129,13653826,3827863,15321463,15854817,5465975,3368531];function Nm(n){let t=[0,La,0];n.ring(ce,.165,.053,1515046,me,t,24,9),n.cyl(ce,.127,.057,cr,De,Zs,24);for(let e of[-1,1]){n.ring([e*.038,0,0],.131,.009,Ar,_e,t),n.ring([e*.049,0,0],.168,.004,3688019,me,t),n.cyl([e*.034,0,0],.064,.025,Ar,_e,Zs,16),n.cyl([e*.044,0,0],.026,.019,xn,_e,Zs,12);for(let i=0;i<7;i++){let r=Ks*i/7;n.rod([e*.028,.064*an(r),.064*Un(r)],[e*.03,.124*an(r+.22),.124*Un(r+.22)],.014,xn,De,6)}}for(let e=0;e<28;e++){let i=Ks*e/28;n.box([0,.213*Un(i),.213*an(i)],[.062,.011,.01],2106666,me,[i,.11*(-1)**e,0])}}function T_(n,t){n.loft([[.25,.098,.165,.197,.55],[.344,.125,.201,.231,.66],[.493,.153,.337,.242],[.604,.161,.355,.251],[.661,.14,.331,.247]],t,De,20),n.loft([[.584,.164,.346,.258],[.613,.166,.35,.258],[.63,.163,.342,.258]],_n(t,.66),De,18),n.loft([[.633,.145,.311,.227],[.671,.155,.317,.223],[.728,.144,.311,.221],[.749,.113,.272,.218]],2435893,me,18),n.loft([[.69,.151,.318,.223],[.699,.152,.317,.223]],7890514,me,18),n.box([0,.623,.31],[.039,.057,.538],_n(Vl,.9),me),n.box([0,.487,.552],[.156,.065,.18],Vl,me,[.22,0,0],.019),n.box([0,.449,.68],[.175,.117,.015],12310719,me,[.22,0,0],.009);for(let e of[-1,1])n.rod([e*.086,.213,.48],[e*.084,.51,.18],.032,cr,De),n.rod([e*.079,.224,.479],[e*.112,.553,.448],.019,Ar,_e),n.rod([e*.096,.33,.449],[e*.111,.55,.448],.027,xn,De),n.cyl([e*.082,.22,.48],.029,.038,Ar,_e,Zs,10),n.box([e*.151,.544,.199],[.006,.024,.164],ms,De,[-.176,0,0]),n.box([e*.151,.529,.298],[.008,.025,.02],En,Ji,[-.176,0,0]),n.line([[e*.109,.635,.416],[e*.16,.72,.469],[e*.144,.709,.626],[0,.71,.64]],.014,cr,De,8),n.box([e*.083,.46,.686],[.034,.021,.014],16760365,Jn);n.box([0,.549,.612],[.17,.067,.041],9639698,De,ce,.017),n.box([0,.555,.635],[.142,.022,.008],15414817,Jn,ce,.004),n.box([0,.162,-.164],[.326,.077,.564],xn,me,ce,.036),n.box([0,.174,-.164],[.337,.039,.546],t,De,ce,.017);for(let e=-4;e<=4;e++)n.box([.03*e,.201,-.181],[.012,.007,.38],cr,me);n.loft([[.156,.101,.056,-.346],[.228,.16,.086,-.356],[.389,.163,.096,-.432],[.601,.176,.104,-.533],[.72,.159,.118,-.562],[.786,.143,.088,-.556],[.803,.103,.065,-.55]],t,De,18),n.box([0,.664,-.664],[.066,.072,.021],_n(t,.56),De,[-.07,0,0],.014),n.box([0,.663,-.676],[.035,.035,.006],fh,Ji,[-.07,0,.785]);for(let e of[-1,1])n.rod([e*.112,.546,-.603],[e*.104,.719,-.655],.016,fh,Jn,7,.61),n.rod([e*.137,.682,-.62],[e*.127,.726,-.62],.016,16224550,Jn)}function A_(n,t){for(let e of[-1,1])n.rod([e*.071,.218,0],[e*.071,.632,.021],.018,Ar,_e),n.rod([e*.071,.224,0],[e*.071,.377,.013],.026,cr,_e),n.cyl([e*.072,.218,0],.025,.039,Ar,_e,Zs,8);n.ball([0,.449,-.021],[.093,.043,.199],t,De,[.1,0,0],14),n.rod([0,.698,0],[0,1.026,.08],.031,cr,De),n.cyl([0,.979,.016],.113,.118,xn,De,Wn,20),n.cyl([0,.979,-.05],.105,.03,Ar,_e,Wn,20),n.cyl([0,.979,-.067],.093,.013,11988219,gs,Wn,20),n.ring([0,.979,-.076],.08,.008,fh,uh),n.cyl([0,.979,-.079],.041,.009,16774360,uh,Wn,16),n.box([0,1.05,.118],[.18,.083,.119],Vl,me,[-.28,0,0],.025),n.box([0,1.084,.129],[.147,.021,.088],ji,gs,[-.28,0,0],.01);for(let e=0;e<6;e++)n.box([(e-2.5)*.017,1.098,.135],[.013,.003,.025],En,Jn,[-.28,0,0]);for(let e of[-1,1])n.line([[0,1.021,.08],[e*.171,1.057,.083],[e*.344,1.057,.112]],.016,Ar,_e),n.rod([e*.214,1.057,.095],[e*.35,1.057,.113],.023,ji,me,10),n.box([e*.202,1.057,.092],[.041,.059,.056],xn,De,ce,.006),n.rod([e*.182,1.061,.069],[e*.324,1.046,.043],.007,Ar,_e),n.line([[e*.18,1.077,.085],[e*.202,1.2,.051],[e*.272,1.243,.043]],.009,cr,_e),n.ball([e*.292,1.249,.043],[.069,.047,.02],_n(t,.66),De,[0,e*.2,e*.31],10),n.ball([e*.292,1.25,.051],[.066,.043,.019],10270400,gs,[0,e*.2,e*.31],10)}function Hl(n=0){let t=dh("校园电驴 "+n),e=km[Math.abs(Math.trunc(n))%km.length],i=Ui(t,Tr("电瓶车 · "+e,a=>T_(a,e))),r=Ui(t,Tr("方向柱 · "+e,a=>A_(a,e)),0,0,-.56),s=Ui(t,Tr("电机轮",Nm),0,.218,.48),o=Ui(r,Tr("电机轮",Nm),0,.218);return t.userData.animate=({time:a=0,dt:c=0,speed:l=0,turn:f=0}={})=>{o.rotation.x=s.rotation.x=(s.rotation.x-l*c/.218)%Ks,r.rotation.y=-f*.27,i.position.y=.004*an(a*18)*Math.min(1,Math.abs(l)*.16)},t}var bi=2239800,ni=3424588,Gl=8491935,ch=12018230,$s=1054755,Lo=16547637;function Hm(n,t,e,i=.0043){n.cyl(t,i,.0027,Gl,_e,Zs,8),n.cyl([t[0]+e*.0016,t[1],t[2]],i*.47,.0013,$s,me,Zs,6)}function Ol(n,t,e,i,r=0){n.box(t,e,i,[.405,.183,.08],[r,0,0],Math.min(e[0],e[1])*.24);let[s,o,a]=t,[c,l,f]=e;for(let u=0;u<6;u++){let d=(u/5-.5)*.47*l,h=f*(.32+.57*(an(u*3.64)+1)*.5),g=(f-h)*.33*Un(u*8.87);for(let v of[-1,1])n.box([s+v*(c*.5+8e-5),o+d*Un(r)-g*an(r),a+d*an(r)+g*Un(r)],[37e-5,72e-5+38e-5*Un(u*2.31),h],_n(i,.78+.24*an(u*5.36)),De,[r+.0055*Un(u),0,0])}}function E_(n){n.cyl([0,.011,-.388],.011,.275,bi,_e,Wn,20),n.cyl([0,.011,-.543],.015,.048,Lo,De,Wn,20),n.cyl([0,.011,-.511],.016,.02,Vl,me,Wn,20),n.cyl([0,.011,-.473],.017,.033,ni,_e,Wn,20),n.box([0,.03,-.471],[.019,.049,.037],bi,_e,ce,.004);for(let e of[-1,1])n.rod([e*.007,.047,-.47],[e*.015,.071,-.47],.005,$s,_e,9),n.rod([e*.015,.07,-.47],[e*.012,.084,-.47],.0048,$s,_e,9);n.cyl([0,.063,-.47],.0028,.024,ni,_e,ce,9),n.ball([0,.076,-.47],[.0029,.0029,.003],Lo,Jn),n.cyl([0,.035,-.304],.0097,.104,bi,_e,Wn,18),n.rod([0,.017,-.367],[0,.035,-.34],.013,ni,_e,10),n.box([0,.011,-.289],[.055,.066,.027],ni,_e,ce,.008),Ol(n,[0,-.006,-.215],[.063,.048,.159],ch),Ol(n,[0,.028,-.209],[.057,.038,.153],_n(ch,.92));for(let e of[-1,1]){n.box([e*.0314,.01,-.219],[.004,.008,.131],$s,me,ce,.002);for(let i=0;i<4;i++)n.box([e*.0319,.014,-.26+i*.03],[.004,.012,.013],bi,De,ce,.0019)}n.box([0,.003,-.124],[.069,.081,.029],bi,_e,ce,.007),n.box([0,-.013,.012],[.062,.073,.253],bi,_e,ce,.006),n.cyl([0,.022,.017],.033,.235,ni,_e,Wn,28),n.box([0,.049,-.083],[.051,.021,.092],bi,_e,ce,.004),n.box([0,.061,-.06],[.039,.008,.071],ni,_e,[.096,0,0],.002),n.box([0,.064,-.029],[.041,.015,.013],$s,_e,ce,.002),n.box([0,.069,-.029],[.011,.009,.018],ni,me,ce,.001);for(let e of[-1,1]){n.box([e*.014,.068,-.022],[.007,.003,.003],ms,Ji),n.box([e*.032,.002,.024],[.004,.009,.208],ni,_e,ce,.001),n.box([e*.033,-.015,-.049],[.003,.019,.088],$s,_e,ce,.001),n.box([e*.034,-.017,-.049],[.003,.013,.074],bi,me,ce,.001);for(let[i,r]of[[-.023,-.1],[.013,-.1],[-.033,.001],[-.024,.072],[-.017,.117],[.018,.115]])Hm(n,[e*.033,i,r],e);n.box([e*.033,-.014,.043],[.003,.006,.029],_n(Gl,.54),Ji);for(let i=0;i<8;i++)n.box([e*.033,-.022,.03+i*.0036],[.003,.003,.002],i%2?ni:Gl,me)}for(let e of[-.015,.041,.093])n.ring([0,.022,e],.032,.0026,bi,_e,ce,20,5,Ys);n.cyl([0,.022,.123],.034,.025,bi,_e,Wn,20),n.box([0,.032,.141],[.023,.015,.018],ni,_e,ce,.005);let t=[0,-.037,-.059];for(let e=1;e<=7;e++){let i=.65*e/7,r=.65*(e-.5)/7,s=[0,-.037-.29*an(i),-.059-.29*(1-Un(i))],o=s.map((a,c)=>(a+t[c])*.5);n.box(o,[.047,.033,.075],bi,_e,[r,0,0],.003);for(let a of[-1,1])for(let c of[-1,0,1])n.box([a*.024,o[1]-an(r)*.017*c,o[2]+Un(r)*.017*c],[.004,.031,.007],ni,_e,[r,0,0],.0016);t=s}n.box(t,[.053,.019,.081],ni,_e,[.65,0,0],.003),n.box([0,-.067,.021],[.014,.043,.015],$s,_e,[.25,0,0],.004),n.line([[0,-.034,-.009],[0,-.091,-.005],[0,-.093,.056],[0,-.055,.077]],.0064,ni,_e),Ol(n,[0,-.104,.087],[.044,.126,.053],7616798,0),Ol(n,[0,-.015,.251],[.058,.075,.245],ch,.153),Ol(n,[0,-.041,.372],[.061,.109,.092],_n(ch,.9)),n.box([0,-.041,.419],[.061,.112,.015],ji,me,ce,.007),n.box([0,-.004,.177],[.063,.079,.014],En,me,[.153,0,0],.006),n.box([0,-.004,.161],[.062,.078,.018],xn,me,[.153,0,0],.004)}function C_(n){n.box([0,-.056,.041],[.046,.13,.052],ji,me,[-.17,0,0],.011),n.box([0,-.11,.051],[.05,.021,.057],ni,_e,ce,.006),n.box([0,-.111,.051],[.051,.007,.058],En,De,ce,.003),n.box([0,-.003,-.024],[.052,.038,.196],xn,De,ce,.008),n.box([0,.026,-.025],[.049,.039,.204],ni,_e,ce,.007),n.box([0,.029,-.125],[.048,.032,.011],Lo,De,ce,.004),n.line([[0,-.016,-.054],[0,-.058,-.046],[0,-.057,.019]],.006,bi,_e,8),n.box([0,.045,-.092],[.012,.017,.013],bi,_e,ce,.001),n.box([0,.053,-.091],[.005,.005,.014],Lo,Jn);for(let t of[-1,1]){n.box([t*.014,.05,.053],[.017,.014,.017],$s,De,ce,.003),n.ball([t*.014,.051,.062],[.003,.003,.002],En,Jn);for(let e=0;e<8;e++)n.box([t*.024,.024,.004+e*.008],[.004,.028,.004],bi,_e,[-.3,0,0]);n.box([t*.025,.024,-.052],[.002,.004,.059],En,Ji),Hm(n,[t*.026,-.005,.035],t)}}function R_(n){n.box([0,-.042,.021],[.063,.133,.053],xn,me,[-.15,0,0],.014),n.box([0,.016,-.019],[.119,.125,.151],3758178,De,[.061,0,0],.017),n.box([0,.014,-.067],[.127,.117,.045],14214367,De,ce,.019),n.cyl([0,.032,-.124],.043,.106,xn,_e,Wn,24),n.cyl([0,.032,-.161],.046,.019,En,Jn,Wn,24),n.cyl([0,.032,-.176],.047,.019,xn,me,Wn,24);for(let t of[-1,1])n.box([t*.06,.022,-.001],[.008,.097,.014],En,De,ce,.003),n.cyl([t*.061,.026,.023],.012,.009,xn,_e,Zs);n.box([0,.028,.052],[.129,.104,.039],ji,me,[-.11,0,0],.009),n.box([0,.03,.072],[.111,.083,.005],799036,gs,[-.11,0,0],.002);for(let t=1;t<4;t++)n.ring([-.012,.031,.076],t*.011,87e-5,3775885,Jn,[-.11,0,0]);for(let t of[-1,1])n.box([-.012,.031,.077],[.076,.001,.001],En,Jn,[-.11,0,t*Ys*.25]),n.box([t*.047,.063,.073],[.009,.004,.003],t===1?En:Lo,Jn);for(let t=0;t<6;t++)n.box([.041,.007+.0068*t,.079-6e-4*t],[.013,.0041,.002],t<4?En:4810616,t<4?Jn:me);n.cyl([.035,.088,.011],.019,.018,Lo,De),n.rod([-.036,.051,-.017],[-.036,.134,-.047],.008,xn,me,10,.75),n.ball([-.036,.133,-.047],[.008,.008,.008],En,Jn)}function I_(n){n.box([0,0,0],[.168,.099,.06],ji,me,ce,.011),n.box([0,.032,0],[.171,.028,.061],Gl,_e,ce,.005),n.box([.073,-.005,-.017],[.042,.091,.082],8603436,me,ce,.012),n.box([-.006,.048,.002],[.058,.036,.058],ni,_e,ce,.004),n.box([-.006,.051,.032],[.049,.031,.02],xn,me,ce,.006),n.box([-.006,.051,.043],[.032,.019,.007],2373206,gs),n.box([-.017,-.006,.034],[.126,.082,.018],xn,De,ce,.006),n.box([-.017,-.006,.044],[.115,.071,.003],1458513,gs);for(let t of[-1,1])n.box([t*.019-.017,-.006,.046],[77e-5,.068,.001],7048084,Ji),n.box([-.017,t*.012-.006,.046],[.112,77e-5,.001],7048084,Ji),n.cyl([t*.058,.052,-.002],.017,.015,cr,_e,ce,24),n.cyl([t*.058,.059,-.002],.012,.005,Gl,_e,ce,24);for(let t=0;t<4;t++)n.box([-.017+.012*an(t*La),-.006+.012*Un(t*La),.047],[.024,.001,.001],En,Jn,[0,0,t*La]);n.cyl([.071,.043,-.043],.011,.008,Lo,De);for(let t=0;t<4;t++)n.cyl([.062,.019-t*.017,.031],.006,.007,ni,_e,Wn);n.cyl([-.009,0,-.082],.051,.112,bi,me,Wn,32);for(let t=0;t<8;t++)n.cyl([-.009,0,-.05-t*.011],.053,.006,t===4?En:ni,De,Wn,32);n.cyl([-.009,0,-.138],.044,.005,2374747,gs,Wn,32)}function P_(n){n.loft([[-.086,.035,.035,0,.81],[-.077,.04,.04],[.067,.052,.052],[.07,.052,.052]],16379354,be,32),n.cyl([0,-.007,0],.046,.072,1408624,me,ce,32,1.091),n.cyl([0,.028,0],.051,.004,En,be,ce,32),n.cyl([0,.071,0],.056,.01,4337450,De,ce,32),n.cyl([0,.083,0],.055,.016,5650483,me,ce,32,.9),n.ring([0,.09,0],.042,.006,5255978,De,Wn,32),n.box([0,.094,.039],[.02,.005,.008],Vl,De,ce,.002);for(let t of[-1,1])n.box([0,-.003,t*.05],[.029,.029,.004],fh,be,[-t*.08,0,.785]),n.box([0,-.002,t*.052],[.012,.012,.004],En,Ji,[-t*.08,0,.785])}var Wm=["","扫描仪","训练器 · AK47","运动手枪","相机","咖啡"],L_=[null,R_,E_,C_,I_,P_];function Xm(n,t=!1){return Tr(Wm[n],L_[n],t)}function qm(n,t,e,i,r){if(t!==2&&t!==3)return!1;t===2?(e.set(0,.011,-.578),i.set(.035,.024,-.029)):(e.set(0,.028,-.139),i.set(.024,.037,-.017)),n.updateWorldMatrix(!0,!1);for(let s of[e,i])s.applyMatrix4(n.matrixWorld),r?.isCamera&&(s.applyMatrix4(r.matrixWorldInverse),s.x*=hh.value,s.y*=hh.value,s.applyMatrix4(r.matrixWorld));return!0}function ps(n,t,e,i=1,r=0){let s=i,o=Hn(...t),a=Hn(...e),c=a.clone().sub(o).normalize(),l=(g,v,p)=>[t[0]+g*s,t[1]+v,t[2]+p],f=g=>o.clone().addScaledVector(c,g).toArray(),u=o.distanceTo(a),d=2508371,h=2502718;if(n.rod(f(.077),e,.057,d,be,22,1.62),n.rod(f(u*.57),f(u*.67),.082,En,be,22),n.rod(f(.047),f(.116),.064,h,me,22,1.09),n.rod(f(.101),f(.119),.07,En,De,22),n.rod(f(.036),f(.073),.062,ji,me,20),n.ball(f(.002),[.056,.054,.064],ji,me,ce,14),n.ball(l(.018,.004,-.016),[.048,.053,.056],xn,me,[0,.15*s,.12],14),n.ball(l(.048,.008,-.017),[.022,.039,.042],2701639,me,[0,-s*.11,0],12),n.box(l(.063,.008,-.021),[.006,.03,.005],4485487,De,[.35,-s*.11,0],.002),r===1){for(let g=0;g<4;g++){let v=-.047+g*.023;n.ball(l(-.013,-.027,v),[.058,.022,.014],g%2?xn:ji,me,[0,0,s*.19],10),n.ball(l(-.052,-.018,v),[.022,.027,.014],xn,me,ce,9)}n.ball(l(.022,.047,-.03),[.024,.026,.046],cr,me,[.36,.16*s,0],12),n.ball(l(.023,.059,-.054),[.022,.024,.028],xn,me,ce,10)}else if(r===2){n.ball(l(0,.016,-.039),[.07,.042,.046],ji,me,ce,14);for(let g=0;g<4;g++)n.ball(l((g-1.5)*.026,-.004,-.067),[.014,.043,.028],xn,me,[.47,0,0],10);n.ball(l(-.048,-.023,-.023),[.025,.021,.043],cr,me,ce,10)}else{for(let g=0;g<4;g++){let v=.034-g*.021;n.ball(l(-.015,v,-.049),[.052,.013,.023],xn,me,[0,.31*s,0],10),n.ball(l(-.044,v,-.032),[.017,.013,.028],ji,me,[0,.58*s,0],10)}n.ball(l(-.037,.031,.008),[.022,.021,.051],cr,me,[.36,-.44*s,0],12)}}function D_(n){n.rod([-.33,0,0],[.33,0,0],.018,Ar,_e,16);for(let t of[-1,1])n.rod([.225*t,0,0],[.351*t,0,0],.027,xn,me,14),n.box([.194*t,.001,.004],[.067,.071,.072],ji,De,ce,.014),n.box([.191*t,.007,.04],[.027,.019,.009],t===1?Om:En,De,ce,.005),n.line([[.187*t,.028,-.016],[.267*t,.129,-.049],[.327*t,.137,-.072]],.008,bi,_e,12),n.ball([.344*t,.14,-.073],[.082,.053,.023],xn,me,[.01,-t*.18,t*.14],16),n.ball([.344*t,.14,-.067],[.073,.047,.025],7245982,gs,[.01,-t*.18,t*.14],16),n.rod([.173*t,.021,-.031],[.325*t,.023,-.078],.009,Ar,_e,12),ps(n,[t*.285,.013,.035],[t*.463,-.31,.41],t,2);n.cyl([0,-.099,-.008],.045,.17,cr,De),n.box([0,.019,0],[.306,.183,.111],2319197,De,[-.37,0,0],.042),n.box([0,.021,.014],[.283,.164,.11],xn,me,[-.37,0,0],.037),n.box([0,.041,.071],[.235,.129,.011],795700,gs,[-.37,0,0],.005),n.box([-.075,.069,.072],[.024,.024,.004],En,Jn,[-.37,0,.785]);for(let t=0;t<6;t++)n.box([.034+t*.011,.067,.073],[.008,.018,.003],En,Jn,[-.37,0,0]);for(let t=0;t<15;t++)n.box([-.084+.012*t,.011,.092],[.008,.017,.003],t<12?6650761:11826518,Ji,[-.37,0,0])}function U_(n,t){switch(t){case 1:ps(n,[.038,-.064,.041],[.153,-.324,.29]);break;case 2:ps(n,[-.044,-.058,-.201],[-.361,-.385,.16],-1,1),ps(n,[.049,-.094,.111],[.228,-.304,.426]);break;case 3:ps(n,[.042,-.057,.052],[.224,-.301,.355]),ps(n,[-.035,-.088,.022],[-.24,-.36,.223],-1);break;case 4:ps(n,[.109,-.029,.021],[.222,-.253,.27]),ps(n,[-.111,-.043,.019],[-.254,-.27,.29],-1);break;case 5:ps(n,[.071,-.037,.009],[.232,-.321,.229]);break}}var Fm=[null,[.228,-.152,-.429,.107,-.198,-.063,.118,-.124,-.388,.11,-.07,-.035],[.23,-.136,-.44,.048,-.079,-.009,0,-.081,-.4,.002,0,0],[.217,-.153,-.446,.132,.101,-.097,0,-.056,-.421,.002,0,0],[.214,-.167,-.416,.121,-.198,-.03,0,-.116,-.296,.065,0,0],[.177,-.144,-.358,.094,-.109,-.049,.017,-.104,-.158,.84,.04,.03],[0,-.293,-.622,.092,0,0,0,-.293,-.622,.092,0,0]];function Bm(n,t){let e=[[0,1,1],[1,.5,0],[1,-.5,0],[0,-1,1],[-1,-.5,0],[-1,.5,0],[0,0,1]],i=[63,6,91,79,102,109,125,7,127,111][t];e.forEach(([r,s,o],a)=>{n.box([.01*r,.018*s,0],[o?.017:.004,o?.004:.013,.001],i&1<<a?12910573:1124147,i&1<<a?Jn:me)})}function k_(n){let t=dh(n===6?"仪表":Wm[n]);if(n===6){Ui(t,Tr("驾驶",D_,!0));let e=Ui(t,Tr("速度",s=>{for(let o=0;o<15;o++)s.box([.006+o*.012,0,0],[.009,.017,.003],o<12?En:Om,Jn,[-.37,0,0])},!0),-.09,.011,.094);t.userData.bars=e;let i=Array.from({length:10},(s,o)=>md("速度码 "+o,a=>Bm(a,o))),r=[-.028,.004].map(s=>Ui(t,Tr("速度码 0",o=>Bm(o,0),!0),s,.063,.079));r.forEach(s=>s.rotation.x=-.37),t.userData.kph=s=>{r[0].geometry=i[Math.floor(s*.1)],r[1].geometry=i[s%10]}}else if(Ui(t,Xm(n,!0)),Ui(t,Tr("手套 "+n,e=>U_(e,n),!0)),n===1){let e=Ui(t,Tr("周波",r=>r.rod([0,0,0],[0,.032,0],.0014,En,uh,7,.5),!0),-.012,.031,.08),i=Ui(t,Tr("回声",r=>r.cyl([0,0,0],.003,.002,16508060,uh,Wn,9),!0),-.027,.021,.085);t.userData.pin=e,t.userData.stub=i}return t}function $m(){let n=dh("近景 · 双手"),t={},e=-1,i=null,r=1,s=0;return n.userData.shotPose=(o,a)=>i&&qm(i,e,o,a,n.parent),n.userData.animate=({time:o=0,dt:a=0,speed:c=0,turn:l=0,ride:f=!1,run:u=!1,item:d=0,kick:h=0,aim:g=0,reload:v=0,jump:p=!1,fov:m=66}={})=>{hh.value=Math.pow(Math.tan(lr(m,24,120)*Ys/360)/Math.tan(Ys*66/360),.78);let E=f?6:Fm[d]?+d:0;if(e!==E&&(r=e<0||f||h>0?1:0,i&&(i.visible=!1),e=E,i=E?t[E]||=Ui(n,k_(E)):null,i&&(i.visible=!0)),!i)return;r=h>0?1:Math.min(1,r+Math.min(.08,a)*6.5);let A=Fm[E],x=f?0:lr(g,0,1),M=lr(h,0,1),y=E===2||E===3?M*(E===3?1.05:.8)*(1-x*.42):0,S=an(Ys*lr(v,0,1)),T=(1-x*.92)*(f?.13:1),b=lr(Math.abs(c)*.39,0,1)*T,_=u&&!f?(1-x)*b:0,w=(1-r)**2;s=(s+Math.min(.08,a)*Math.min(13.7,Math.abs(c)*5.32))%Ks;let D=an(s)*b*.011+an(o*1.96)*T*.0025,F=Un(2*s)*b*.008+an(o*2.7)*T*.0025;i.position.set(Pa(A[0],A[6],x)+D-.066*S+.034*w,Pa(A[1],A[7],x)+F-.21*w-.043*_-.075*S+.009*y-(p?.014:0),Pa(A[2],A[8],x)+.044*y-.039*S-.032*w),i.rotation.set(Pa(A[3],A[9],x)+.127*y-.32*w+.28*S-.09*_+.004*T*an(2.7*o),Pa(A[4],A[10],x)+.17*_+.36*S+(f?-.11*l:0)+.012*y*an(o*38),Pa(A[5],A[11],x)+.014*b*an(s)-.15*w-.12*_-.64*S+(f?l*.16:0)-.034*y,"YXZ"),E===6&&(i.userData.kph(lr(Math.round(Math.abs(c)*3.6),0,99)),i.userData.bars.geometry.setDrawRange(0,36*lr(Math.round(Math.abs(c)*15/11),0,15))),E===1&&(i.userData.pin.rotation.set(-.11,0,-o*3.1,"XYZ"),i.userData.stub.scale.setScalar(1+.3*an(o*5)+M*.4))},n}var[gd,,Ym]=on.xiaoxiang,Do=Math.sin,Uo=Math.cos,N_=Math.PI,bn=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),F_=["陈同学","小宇","杜学姐","周同学","阿梧","叶子","蒋学长","林老师","小齐","白同学","阿祺","姚同学","夏学姐","顾同学","季同学","彭同学","邵同学","罗同学"];function Zm(n){let t=new Pe;n.add(t);let e=Array.from({length:5},(u,d)=>{let h=Hl(d);return t.add(h),{mesh:h,x:0,y:0,z:0,yaw:0,active:!1,owner:null}}),i=(u,d,h)=>d>=202.58+gd&&d<=219.1+gd&&h<-26.65+Ym&&h>-59.98+Ym,r=Array.from({length:18},(u,d)=>{let h=Or(d+1);return t.add(h),{mesh:h,key:d,name:F_[d],active:!1}}),s=null;function o(u,d,h,g){let v=u.key<4,p=u.key===0||u.key===4,m=d.id==="yuelu"&&d.nearest?.name==="南校门",E=d.yaw+(m&&p?u.key===0?.66:-.78:(Math.random()>.5?1:-1)*(.45+Math.random()*3.8)),A=g?27+Math.random()*14:m&&p?u.key===4?2.85:5.6:p?6.5+Math.random()*12:9+Math.random()*32,x=h.near(d.x-Do(E)*A,d.z-Uo(E)*A,.35,6);if(x&&v&&i(d,x[0],x[1])&&(x=h.near(196+gd-u.key*1.8,x[1],.35,5)),u.active=!!x,!x)return;let[M,y,S]=x,T=u.key===0?d.yaw+Math.PI:Math.random()*2*N_;Object.assign(u,{x:M,y:S,z:y,yaw:T,angle:T,bike:v&&!u.lost?e[u.key+1]:null,wait:u.key===0?3.5:u.key===4?5:Math.random()*2,next:2+Math.random()*6,vel:0,chat:!1,sit:!1}),u.bike&&Object.assign(u.bike,{owner:u,active:!0,x:M,y:S,z:y,yaw:T})}function a(u,d){s=null,e.forEach(h=>{h.active=!1,h.owner=null,h.mesh.visible=!1});for(let h of r)h.lost=!1,o(h,u,d,!1);if(u.id==="xiaoxiang"&&u.nearest?.name==="体育场")for(let h of r)h.bike&&(h.bike.active=!1,h.bike.owner=null,h.bike=null,h.lost=!0)}function c(u,d,h){if(!h){h=e[0];let v=d.near(u.x,u.z,.34,3);if(!v)return;Object.assign(h,{active:!0,x:v[0],z:v[1],y:v[2],yaw:u.yaw})}let g=h.owner;if(g){g.bike=null,g.lost=!0,g.wait=4,g.angle=u.yaw,g.yaw=u.yaw,g.vel=0;let v=d.near(h.x+1.2*Uo(h.yaw),h.z-1.2*Do(h.yaw),.28,3);v&&(g.x=v[0],g.z=v[1],g.y=v[2]),h.owner=null}return g&&(h.yaw=u.yaw),Object.assign(u,{x:h.x,z:h.z,y:h.y,yaw:h.yaw,ride:!0,vehicle:h,drive:h.yaw,speed:0,velocity:0,item:0}),g}function l(u,d){let h=u.vehicle;if(!h)return;Object.assign(h,{x:u.x,z:u.z,y:u.y,yaw:u.drive});let g=d.near(h.x+1.18*Uo(h.yaw),h.z-1.18*Do(h.yaw),.35,4);g&&([u.x,u.z,u.y]=g),Object.assign(u,{vehicle:null,ride:!1,speed:0,velocity:0})}function f(u,d,h,g,v){s=v;for(let p of r){let m=p.key;if(s){let _=s.people[m];if(p.mesh.visible=!!_,!_)continue;p.mesh.position.set(_.x,0,_.z),p.mesh.rotation.y=_.yaw,p.mesh.userData.animate({time:h+m,dt:d,sit:_.sit,chat:m===0||u.talk===p});continue}if((!p.active||bn(u,p)>62)&&o(p,u,g,!0),p.mesh.visible=p.active,!p.active)continue;let E=!!p.bike;p.wait-=d,p.next-=d,p.next<0&&(p.angle+=Math.random()*3.3-1.65,p.next=3+Math.random()*6,!E&&Math.random()<.36&&(p.wait=2+Math.random()*5)),bn(u,p)<(E?2.1:1.48)&&p.wait<0&&(p.wait=.45,p.angle=Math.atan2(u.x-p.x,u.z-p.z)),u.talk===p&&(p.yaw=p.angle=Math.atan2(p.x-u.x,p.z-u.z)),p.yaw+=Math.atan2(Do(p.angle-p.yaw),Uo(p.angle-p.yaw))*Math.min(1,d*5);let x=p.wait>0||u.talk===p?0:E?3.65+m*.31:u.id==="xiaoxiang"&&u.nearest?.name==="体育场"?2.86:m%3===0?1.59:1.07;p.vel+=(x-p.vel)*Math.min(1,d*8);let M=p.x-Do(p.yaw)*p.vel*d,y=p.z-Uo(p.yaw)*p.vel*d,S=g.ground(M,y),T=g.ground(M-Do(p.yaw)*.46,y-Uo(p.yaw)*.46);!(E&&i(u,M-Do(p.yaw)*.9,y-Uo(p.yaw)*.9))&&Math.abs(p.y-S)<.43&&Math.abs(p.y-T)<.54?(p.x=M,p.z=y,p.y=S):p.wait<0&&(p.angle=p.yaw+2.61+Math.random()*.86,p.wait=.52,p.vel=0),E&&Object.assign(p.bike,{x:p.x,y:p.y,z:p.z,yaw:p.yaw}),p.mesh.position.set(p.x,p.y,p.z),p.mesh.rotation.y=p.yaw,p.mesh.userData.animate({time:h+m*.58,dt:d,ride:E,speed:p.vel,chat:u.talk===p||p.lost&&p.wait>0})}for(let p of e){let m=p===u.vehicle;m&&Object.assign(p,{x:u.x,z:u.z,y:u.y,yaw:u.drive}),p.mesh.visible=!s&&p.active&&(!m||!u.first),p.mesh.visible&&(p.mesh.position.set(p.x,p.y,p.z),p.mesh.rotation.y=p.yaw,p.mesh.userData.animate({time:h,dt:d,speed:m?u.velocity:p.owner?.vel||0,turn:m?u.turn:0}))}}return{list:r,bikes:e,update:f,reset:a,mount:c,stop:l,group:t}}var ui=()=>new $,jm=Math.random,Xn=(n,t)=>n+(t-n)*jm(),Km={stone:[14797998,16761966],concrete:[13288885,16764034],asphalt:[10063746,16757861],brick:[13011035,16165493],soil:[10716773,14068341],wood:[12092756,16767889],metal:[11385020,16757579],glass:[12118783,15138815],ceramic:[16248031,16762495],water:[12709375,15204351],grass:[8689236,13092728],plant:[4752982,11719282],plastic:[13484984,16444605],fabric:[11246469,14737357],paper:[14735549,16774111],light:[16185037,16777164],rubber:[7435644,11250864],paint:[14474186,16772272],target:[10944485,16764520]},xd=new Map,B_=n=>(xd.has(n)||xd.set(n,new ae(n)),xd.get(n)),O_=`
attribute vec4 shade;
attribute vec2 detail;
varying vec4 rgba;
varying vec2 coord;
varying vec2 info;
void main(){
 rgba=shade; coord=uv; info=detail;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 if(detail.x>3.5&&detail.x<4.5) gl_Position.z=mix(-gl_Position.w,gl_Position.z,.088);
}`,z_=`
varying vec4 rgba;
varying vec2 coord;
varying vec2 info;
void main(){
 vec2 p=coord;
 float d=length(p),phase=info.y;
 vec3 col=rgba.rgb;
 float a=rgba.a;
 if(info.x>.5&&info.x<1.5){
   float cloud=sin(7.*p.x+phase)*sin(5.*p.y-phase)+.5*cos(15.*p.x-8.*p.y+phase);
   a*=1.-smoothstep(.03,1.,d+.095*cloud);
 }else if(info.x>1.5&&info.x<2.5){
   a*=1.-smoothstep(.016,.127,abs(d-.8));
 }else if(info.x>2.5&&info.x<3.5){
   a*=smoothstep(-1.,-.7,p.x)*(1.-smoothstep(.25,1.,p.x))*(1.-smoothstep(.15,1.,abs(p.y)));
 }else if(info.x>=3.5){
   float ang=atan(p.y,p.x)+phase;
   float spikes=pow(max(0.,cos(5.*ang)),10.)*.33+pow(max(0.,sin(9.*ang+1.2)),7.)*.17;
   float core=1.-smoothstep(.09,.38+spikes,d);
   col=mix(vec3(1.,.18,.025),vec3(1.,.87,.45),core);
   a*=min(1.,.75*core+.47*(1.-smoothstep(.25+spikes,.9,d)));
 }else{
   a*=1.-smoothstep(.45,.95,d);
 }
 if(a<.009)discard;
 gl_FragColor=vec4(col,a);
 #include <colorspace_fragment>
}`;function V_(n){let e=new He,i=[],r=[];function s(g,v){let p=new un(new Float32Array(1360*v),v).setUsage(xa);return e.setAttribute(g,p),p}let o=s("position",3),a=s("shade",4),c=s("detail",2);for(let g=0;g<340*4;g+=4)i.push(g,g+1,g+2,g,g+2,g+3),r.push(-1,-1,1,-1,1,1,-1,1);e.setIndex(i),e.setAttribute("uv",new we(r,2));let l=new xi({vertexShader:O_,fragmentShader:z_,side:An,transparent:!0,depthWrite:!1,toneMapped:!1});l.forceSinglePass=!0;let f=new oe(e,l);f.name="短时光效 · 尘、火光、波纹",f.frustumCulled=!1,f.renderOrder=43,f.visible=!1,n.add(f);let u=0;function d(g,v,p,m,E,A,x,M,y=0){if(u>=340||x<.006)return;let S=B_(A);for(let T=0;T<4;T++){let b=u*4+T,_=T===0||T===3?-m:m,w=T<2?-E:E;o.setXYZ(b,g.x+_*v.x+w*p.x,g.y+_*v.y+w*p.y,g.z+_*v.z+w*p.z),a.setXYZW(b,S.r,S.g,S.b,x),c.setXY(b,M,y)}u++}function h(g){if(f.visible=u>0&&g,f.visible){e.setDrawRange(0,u*6);for(let v of[o,a,c])v.clearUpdateRanges(),v.addUpdateRange(0,u*4*v.itemSize),v.needsUpdate=!0}u=0}return{add:d,submit:h}}function Jm(n,{scene:t,camera:e,hands:i,hero:r}){if(!t||!e)return{emit(){},frame(){},clear(){}};let s=V_(t),o=new Yi(16757603,0,3.2,1.5);o.name="训练器 · 暖色脉冲",t.add(o);let a=new Xe({color:15445589,emissive:5255945,metalness:.41,roughness:.3}),c=new pl([[0,-.0205],[.0079,-.0205],[.0081,-.0192],[.0066,-.0187],[.0066,-.0175],[.0078,-.0167],[.0073,.0125],[.0058,.0159],[.0058,.0205],[.0048,.0205],[.0048,.0125],[0,.01]].map(([it,Y])=>new pe(it,Y)),12),l=new Sr(c,a,16);l.name="回收壳",l.count=0,l.frustumCulled=!1,l.instanceMatrix.setUsage(xa),t.add(l);let f=Array.from({length:260},()=>({pos:ui(),vel:ui(),dir:ui(),age:1,life:0})),u=ui().set(0,1,0),d=ui(),h=ui(),g=ui(),v=ui(),p=ui(),m=ui(),E=ui(),A=ui(),x=ui(),M=ui(),y=ui(),S=ui(),T=new fn,b=0,_,w=1,D=0,F=0,B=!1,V=ui(),I=!1;function N(it,Y,lt,tt,X,ft=0){let O=f[b++%f.length];return O.pos.copy(Y),O.dir.copy(u),O.vel.set(0,0,0),Object.assign(O,{kind:it,age:0,life:tt,size:X,color:lt,gravity:ft,turn:Xn(-9,9),alpha:1,floor:n.y+.012,bounced:!1}),O}function U(it){let Y=it.type||"concrete",[lt,tt]=Km[Y]||Km.concrete,X=Y==="water",ft=/plant|grass|fabric|paper|soil|rubber/.test(Y),O=/metal|glass|light|ceramic|target/.test(Y);it.normal?.isVector3?E.copy(it.normal).normalize():E.copy(g).negate(),E.dot(g)>0&&E.negate(),X&&E.copy(u);let Kt=sn.clamp((it.distance||1)*.038+.73,.47,2.8);m.copy(it.point).addScaledVector(E,.018*Kt);let Nt=n.quality==="流畅"||n.quality===0?8:O?21:14;for(let At=0;At<Nt;At++){let dt=N(!ft&&(O||At<4)?3:0,m,At%3===0?lt:tt,Xn(.15,.41),Xn(.014,.039)*Kt,X?10:6.5);dt.vel.set(Xn(-1,1),Xn(-1,1),Xn(-1,1)).normalize(),dt.vel.addScaledVector(E,Math.abs(E.dot(dt.vel))*1.25+.33).multiplyScalar(Xn(.54,O?3.68:2.26)*Kt),X&&(dt.vel.y=Xn(.74,2.79)),dt.alpha=ft?.84:1}for(let At=0;At<(X?2:4);At++){let dt=N(1,m,lt,Xn(.28,.68),Xn(.14,.28)*Kt);dt.vel.copy(E).multiplyScalar(Xn(.25,.73)),dt.vel.y+=.23,dt.vel.x+=Xn(-.26,.26),dt.alpha=O?.22:.4}let K=N(2,m,X?tt:lt,X?.68:.21,Kt*(X?.57:.196));K.dir.copy(E),K.alpha=X?.77:.54}function Q(it,Y){_={n:it,hit:Y?.point?.isVector3&&Number.isFinite(Y.point.x)?{type:Y.type,point:Y.point.clone(),normal:Y.normal?.clone?.(),distance:Y.distance}:null}}function ot(){(B?i:r)?.userData.shotPose?.(v,p)||(v.copy(e.position).addScaledVector(g,.7).addScaledVector(h,-.13).addScaledVector(d,.19),p.copy(v).addScaledVector(g,-.24))}function Et(){let{n:it,hit:Y}=_;_=null,F=it,w=0,B=!!n.first,D=jm()*6,ot(),I=!!Y,Y&&(V.copy(Y.point),U(Y));for(let tt=0;tt<3;tt++){let X=N(1,v,12961732,Xn(.22,.48),Xn(.074,.12));X.vel.copy(g).multiplyScalar(Xn(.26,.75)).addScaledVector(d,Xn(-.13,.18)),X.vel.y+=Xn(.17,.54),X.alpha=.19}let lt=N(5,p,16777215,1.01,1,8.9);lt.vel.copy(d).multiplyScalar(Xn(.73,1.21)).addScaledVector(g,Xn(.44,.84)),lt.vel.y+=Xn(1.04,1.49)}function mt(){for(let it of f)it.life=0;_=null,w=1,o.intensity=0,l.count=0,s.submit(!1)}function G(it,Y=!1){e.getWorldDirection(g),d.setFromMatrixColumn(e.matrixWorld,0),h.setFromMatrixColumn(e.matrixWorld,1),_&&Et(),l.count=0;for(let lt=0;lt<f.length;lt++){let tt=f[(b+lt)%f.length];if(tt.age>=tt.life)continue;let X=tt.age/tt.life,ft=1-X,O=tt.alpha*ft*ft,Kt=tt.size;if(tt.kind===5){if(l.count<16){T.position.copy(tt.pos),T.scale.setScalar(Math.min(1,ft*4));let Nt=tt.bounced?Math.PI/2:tt.age*17+tt.turn;T.rotation.set(tt.bounced?0:tt.age*23,tt.turn+tt.age*8,Nt),T.updateMatrix(),l.setMatrixAt(l.count++,T.matrix)}}else tt.kind===3?(y.copy(tt.vel).normalize(),S.crossVectors(y,g).normalize(),s.add(tt.pos,y,S,Kt*3,Kt*.38,tt.color,ft,3)):tt.kind===2?(x.crossVectors(tt.dir,Math.abs(tt.dir.y)>.89?d:u).normalize(),M.crossVectors(tt.dir,x).normalize(),Kt*=.18+X,s.add(tt.pos,x,M,Kt,Kt,tt.color,O,2)):(Kt*=tt.kind===1?.25+1.48*X:1-.5*X,s.add(tt.pos,d,h,Kt,Kt,tt.color,O,tt.kind,tt.turn+X*1.8));tt.vel.y-=it*tt.gravity,tt.pos.addScaledVector(tt.vel,it),tt.age+=it,tt.kind===5&&tt.pos.y<tt.floor&&(tt.pos.y=tt.floor,tt.vel.multiplyScalar(.54),tt.vel.y=tt.bounced?0:-tt.vel.y*.46,tt.bounced=!0)}if(l.count&&(l.instanceMatrix.needsUpdate=!0),l.visible=!Y&&l.count>0,o.intensity=0,w<.094&&B===!!n.first&&F===n.item&&!Y){ot();let lt=1-w/.094,tt=lt*lt,X=(F===2?.166:.103)*(.86+.07*Math.sin(D))*(1-.35*n.aim);if(o.position.copy(v).addScaledVector(g,.106).addScaledVector(h,.048),o.intensity=tt*(n.room?.64:.86),I&&w<.064&&V.distanceToSquared(v)>.58){y.subVectors(V,v);let ft=Math.min(y.length(),32);y.normalize(),S.subVectors(e.position,v).cross(y).normalize(),A.copy(v).addScaledVector(y,ft*.5),s.add(A,y,S,ft*.5,.0075,16767113,.54*tt,3)}s.add(v,d,h,X,X,16762483,Math.min(1,lt*1.2),B?4:5,D+w*22)}w+=it,s.submit(!Y)}return{emit:Q,frame:G,clear:mt}}var xs={art:"模型工作室",math:"数学建模工坊",physics:"光学实验室",study:"自习室",studio:"音乐排练室",gallery:"影像展厅",class:"多媒体教室",library:"阅览室",cafe:"麓隅咖啡",range:"运动靶场"},G_=[["光影与建筑","当太阳贴近山脊，墙面的小起伏会拖出很长的影子。傍晚回到南校门，让石柱遮住半个太阳，试试低机位。"],["列车与风","列车提速后，空气阻力在总阻力中往往更显著。若空气密度、阻力系数与迎风面积不变，阻力与速度的平方成正比。"],["半月湖散记","在半月湖边停下来听一听。水面收住了风，荷风亭的红柱在倒影里接成了两排。沿着曲桥走，几步就换了一个画框。"],["夜航手记","夜幕降临时，桥面最先藏进蓝色。等到图书馆的第一扇窗亮起，岸线就有了另一条轮廓。"]],H_={yuelu:"去和平楼看看吧，刚过蓝调时刻，入口的三扇拱窗很漂亮。",xiaoxiang:"从 D 座走到情人坡，沿红色步道就能找到临水栈道和亭子。",lunan:"在半月湖边顺着红栏杆找荷风亭。雪天过桥时不妨放慢一点。",tianxin:"从铁路园看蒸汽机车，再去世纪楼下，抬头看楼顶的线条。",xinglin:"从文化长廊到福庆楼，我最喜欢雨夜里灯光映在水上的那一段。",kaifu:"沿湘雅路到老校门，走进林荫道，记得回头看看红砖和树影。"},ph=n=>n===2||n===3;function Qm(n,t){let{open:e,toast:i,play:r,save:s,travel:o,enter:a,leave:c,seat:l,stop:f,ride:u,still:d}=t,h=(G,it=()=>{})=>({label:G,run:it}),g=0,v=0,p=0,m=0,E=Jm(n,t),A=[0,0,30,12],x=[0,0,120,72];function M(G,it){n.coins=Math.min(99999,n.coins+G),s(),r("scan"),i(it+"　+"+G+" 校园币")}function y(G,it,Y){n.flags[G]?i(Y):(n.flags[G]=!0,M(it,Y))}function S(G){if(n.quest&&n.quest.kind===G)return n.quest=null,M(24,"委托完成"),!0}function T(G){if(!G||bn(n,G)>25)return i("靠近地标 25 米以内再扫描");if(G.collected){i("已收录 · "+G.name),r("hit");return}G.collected=!0,n.stamps++,M(8,"已盖章　"+G.name+"　"+n.stamps+" / "+n.total),n.stamps===n.total&&M(188,"六校区全收集 · 校园行者"),S("scan")}function b(){r("bell"),e("高速列车与空气动力学",`同样的迎风面积、空气密度和阻力系数下，空气阻力和速度的平方成正比。

一列车的速度从 250 km/h 提到 300 km/h，空气阻力大约增加多少？`,[h("增加 20%",()=>e("再算一次","先求速度的比值，再把比值平方。",[h("重新作答",b)])),h("增加 44%",()=>{y("lesson"+n.id,26,"课堂测验通过"),S("lesson"),e("回答正确",`300 ÷ 250 = 1.2，平方后是 1.44。原来的 100% 之外多出 44%。

你已修完这节课。`,[h("下课")])}),h("增加 80%",()=>e("提示","如果速度翻倍，阻力会变为四倍。这次的速度比为 1.2。",[h("重新作答",b)]))])}function _(){e("麓隅咖啡",`欢迎光临。带上饮品后，按 5 拿出，单击左键品尝。喝完可获得 90 秒奔跑加速。

余额　`+n.coins+" 校园币",[["冰拿铁",12],["美式",9],["抹茶",15]].map(([G,it])=>h(G+"  ·  "+it,()=>{if(n.coins<it)return i("余额不足。扫描新地标或听课可以赚取校园币");n.coins-=it,n.drinks.push(G),n.item=5,r("bell"),s(),i(G+" 已取餐　·　左键品尝"),S("buy")})))}function w(){e("馆藏书架","挑一本书带走。阅读笔记会保留在本机，每本初读可获得 10 校园币。",G_.map(([G,it],Y)=>h("《"+G+"》"+(n.flags["book"+Y]?"　已读":""),()=>e(G,it,[h("记入阅读笔记",()=>{y("book"+Y,10,"已读 · "+G),S("read")})]))))}function D(G){let it=[["lesson","去教室完成一次测验"],["read","去图书馆写一条阅读笔记"],["scan","用扫描仪收集一枚新地标印章"],["buy","在麓隅咖啡买杯饮品"],["range","完成一轮靶场挑战并至少命中一次"]][G.key%5],Y=n.stamps===n.total&&it[0]==="scan"?["lesson","去教室参加测验"]:it;n.talk=G;let lt=n.quest?"委托进行中　"+n.quest.text:"帮个忙吧　"+Y[1]+"，奖励 24 校园币。";e(G.name,(G.lost?"刚才那辆车是我的！横穿校园，别忘了减速。":H_[n.id])+`

`+lt,[h(n.quest?"放弃委托":"接受委托",()=>{n.quest=n.quest?null:{kind:Y[0],text:Y[1]},s(),i(n.quest?"已接受 · "+Y[1]:"委托已取消")}),h("校园小贴士",()=>e("路过的建议",`按 M 找到各校区地标。点传送快速到达，或选导航沿路探索。

运动场可以体验室内靶场，图书馆和教室也有互动。按 G 可以随时叫车。`,[h("谢谢")])),h("再见")])}function F(G){if(n.ride)return i("请先按 E 下车");if(G===5&&!n.drinks.length)return i("去咖啡店买一杯饮品吧");n.item=G,p=0,n.aim=0,n.kick=0,r("switch"),ph(G)&&n.room!=="range"&&i((G===2?"按住左键连发":"单击左键点射")+"　·　右键瞄准　·　R 换弹　·　无伤特效"),G===1&&i("对附近地标按左键收集印章"),G===4&&i("滚轮变焦　·　左键按快门")}function B(){n.round||(n.item=2,A[2]=30,A[3]=12,x[2]=120,x[3]=72,p=0,n.round={t:30,score:0,hits:0,shots:0,streak:0},r("bell"),i("30 秒挑战　·　击中移动靶，越靠近靶心分数越高"))}function V(){let G=n.round;n.round=null,n.challenge="";let it=Math.max(n.best,G.score);n.best=it,s(),G.hits&&(M(Math.min(46,Math.ceil(G.score/7)),"挑战结算"),S("range")),e("运动靶场　/　"+G.score+" 分","命中 "+G.hits+" 次　·　命中率 "+Math.round(100*G.hits/Math.max(1,G.shots))+"%　·　个人最佳 "+it+" 分",[h("再来一轮",B),h("结束训练")])}function I(){if(!(!ph(n.item)||p)&&A[n.item]!==(n.item===2?30:12)){if(x[n.item]<=0){if(n.round){m||(m=1.55,i("弹匣已用完，可切换另一把训练器材"));return}x[n.item]=n.item===2?120:72}p=1.22,r("reload")}}let N=new rs;function U(G=!1){if(n.ride){G||r("bell");return}let it=n.item;if(G&&it!==2||g>0||p>0)return;if(!it){!G&&!n.lap&&t.interact();return}if(it===1){!n.room&&bn(n,n.nearest)<=25?T(n.nearest):n.scan?i(n.scan.label+"　·　"+n.scan.distance.toFixed(2)+" m"):i("对准表面读取材质"),n.kick=1;return}if(it===4){d(),r("snap");return}if(it===5){if(n.drinks.length&&v<=0){let X=n.drinks.shift();v=1.13,n.boost=90,r("drink"),s(),i("喝下"+X+"　·　奔跑加速 90 秒")}return}if(!ph(it))return;if(A[it]<1){I();return}g=it===2?.128:.214,A[it]--,n.kick=1,n.ammo=A[it],n.reserve=x[it];let Y=n.room==="range"&&n.z>=7.7,lt=null;Y&&(n.round&&n.round.shots++,N.setFromCamera({x:0,y:0},t.camera),lt=N.intersectObjects(t.inside().targets,!1)[0]);let tt=lt?{point:lt.point,normal:N.ray.direction.clone().negate(),distance:lt.distance,type:"target"}:t.trace?.();if(E.emit(it,tt),r("shot",{pistol:it===3,inside:!!n.room,material:tt?.type,distance:tt?.distance}),!!Y)if(lt){let X=lt.object,ft=X.userData;ft.hit(),r("hit");let O=X.getWorldPosition(new $),Kt=Math.max(1,10-Math.floor(10*O.distanceTo(lt.point)/(ft.radius||.72)));n.round?(n.round.hits++,n.round.score+=Kt+Math.min(4,Math.floor(n.round.streak++/3))):i("第 "+ft.lane+" 靶　·　"+Kt+" 环")}else n.round&&(n.round.streak=0)}function Q(G){if(G.run){G.run();return}switch(G.kind){case"exit":c();break;case"lesson":b();break;case"sit":l(G.seat);break;case"read":w();break;case"buy":_();break;case"shoot":B();break}}function ot(){if(n.seated){l(null);return}if(n.ride){f();return}let G=n.target;if(!G){i("靠近同学、车辆或地图地标后互动");return}switch(G.kind){case"special":G.p.run();break;case"walk":T(G.p);break;case"building":a(G.p);break;case"person":D(G.p);break;case"bike":u(G.p);break;default:Q(G.p)}}function Et(G){if(g=Math.max(0,g-G),n.kick=Math.max(0,n.kick-G*7.8),m=Math.max(0,m-G),n.boost=Math.max(0,n.boost-G),v>0&&(v-=G,v<=0&&n.item===5&&!n.drinks.length&&(n.item=0)),n.drinking=v>0?Math.sin(Math.PI*v/1.13):0,p>0&&(p=Math.max(0,p-G),!p&&ph(n.item))){let it=n.item,Y=Math.min(x[it],(it===2?30:12)-A[it]);A[it]+=Y,x[it]-=Y}if(n.reload=p/1.22,n.ammo=A[n.item]||0,n.reserve=x[n.item]||0,n.round){let it=n.round;it.t=Math.max(0,it.t-G),n.challenge=Math.ceil(it.t)+"s　"+it.score+" 分　·　"+it.hits+" 中",it.t<=0&&V()}else n.challenge=n.room==="range"?"自由练习　·　最佳 "+n.best+" 分":""}function mt(){p=g=0,n.kick=n.reload=0,E.clear()}return{use:U,action:ot,choose:F,reload:I,update:Et,begin:B,stamp:T,talk:D,spot:Q,finish:V,frameFX:E.frame,clearFX:mt}}var[W_,mh,X_]=on.xiaoxiang,gh=-641.92+W_,xh=-398.48+X_,vs=Math.PI,js=41.37,ys=42.195,t1=4*ys+vs*2*js;function yd(n,t=0){let e=js+t,i=n*t1,r,s,o;return i<=ys?(r=e,s=-i,o=0):(i-=ys)<=vs*js?(o=i/js,r=e*Math.cos(o),s=-ys-e*Math.sin(o)):(i-=vs*js)<=2*ys?(r=-e,s=-ys+i,o=vs):(i-=2*ys)<=vs*js?(o=vs+i/js,r=e*Math.cos(o),s=ys-e*Math.sin(o)):(r=e,s=ys-(i-vs*js),o=2*vs),{x:r+gh,z:s+xh,yaw:o}}function e1(n,t,{play:e,toast:i,save:r,stop:s,ride:o,dialog:a}){let c=document.createElement("canvas");c.width=896,c.height=376;let l=new yi(c);l.colorSpace=Tn;let f=c.getContext("2d"),u=new Pe,d=new yn(17.36,7.25),h=new Ue({map:l,toneMapped:!1});n.add(u),u.visible=!1;for(let b of[-1,1]){let _=new oe(d,h);_.position.set(gh,15.11+mh,xh+103.49*b),_.rotation.y=b<0?0:vs,u.add(_)}let g="";function v(){if(u.visible=!t.room&&Math.hypot(t.x-gh,t.z-xh)<255,!u.visible)return;let b=t.lap,_=b?Math.max(0,b.elapsed).toFixed(1)+" s":"C S U",w=b?"CHECKPOINT    "+String(b.count).padStart(2,"0")+"   /   24":"中  南  大  学    ·    校  园  田  径",D=Math.floor(t.hour*60);_+w+D!==g&&(g=_+w+D,f.fillStyle="#0c2027",f.fillRect(0,0,896,376),f.fillStyle="#82f8cf",f.fillRect(39,86,818,4),f.font="bold 35px Arial",f.textAlign="left",f.fillText("ROAM     /     TRACK & FIELD",39,61),f.textAlign="right",f.fillText(String(Math.floor(D/60)).padStart(2,"0")+":"+String(D%60).padStart(2,"0"),854,61),f.textAlign="center",f.fillStyle="#ffc579",f.font="bold 150px Arial",f.fillText(_,448,244),f.font="bold 42px Microsoft YaHei",f.fillStyle="#c5fffb",f.fillText(w,448,329),l.needsUpdate=!0)}let p=new Pe;n.add(p),p.visible=!1;let m=[],E=null;function A(){let b=new sr(2.78,.075,7,56),_=new Ue({color:5304274}),w=new Ue({color:16764006}),D=new Ue({color:6401469,transparent:!0,opacity:.29,depthWrite:!1});for(let F=0;F<24;F++){let B=yd((F+1)/24),V=new oe(b,_);V.position.set(B.x,.32+mh,B.z),V.rotation.y=B.yaw,p.add(V),m.push({mesh:V,p:B,a:_,b:w,c:D})}E=Array.from({length:3},(F,B)=>{let V=Or(1+B*3);return p.add(V),V})}function x(){return!t.room&&Math.hypot(t.x-gh,t.z-xh)<108}function M(b){t.lap&&!b&&i("已结束计时"),t.lap=null,p.visible=!1,t.challenge=""}function y(b){E||A(),t.ride&&s();let _=yd(0);Object.assign(t,_,{pitch:-.02,y:.17+mh,item:0,jump:0,vy:0,speed:0,velocity:0,nav:null}),b&&o(),t.lap={bike:b,count:0,elapsed:-2.96,tick:0},p.visible=!0}function S(){if(t.lap){M();return}if(!x())return i("先在地图前往潇湘校区 · 体育场");let b=_=>_?_.toFixed(2)+" 秒":"暂无纪录";a("环场计时赛",`沿跑道逆时针穿过 24 道光门。按 J 可中止。赛前会自动对齐起点。

跑步个人最佳　`+b(t.flags.runBest)+`
骑行个人最佳　`+b(t.flags.bikeBest),[{label:"跑步　·　Shift 冲刺",run:()=>y(!1)},{label:"骑行　·　A / D 转弯",run:()=>y(!0)}])}function T(b,_){v();let w=t.lap;if(!w)return;if(w.bike!==t.ride||!x()){M();return}let D=w.elapsed+=b;if(D<0){let V=Math.ceil(-D);w.tick!==V&&(w.tick=V,e("click")),t.challenge="准备　"+V}else w.tick!==0&&(e("bell"),w.tick=0),t.challenge=(w.bike?"骑行":"跑步")+"　"+D.toFixed(2)+" 秒　·　"+w.count+" / 24";E.forEach((V,I)=>{let N=w.bike?5.63-I*.44:5.23+I*.42,U=yd(Math.max(0,D*N/t1)%1,[-3.08,-1.65,2.75][I]);V.position.set(U.x,.17+mh,U.z),V.rotation.y=U.yaw,V.userData.animate({time:_+I*.31,dt:b,run:D>0,speed:D<0?0:N})});let F=m[w.count].p,B=Math.hypot(t.x-F.x,t.z-F.z);if(D>=0&&B<3.35&&(w.count++,e("hit"),w.count===24)){let V=w.bike?"bikeBest":"runBest",I=!t.flags[V]||D<t.flags[V];I&&(t.flags[V]=D);let N=I?64:32;t.coins+=N,r(),M(!0),t.ride&&s(),e("scan"),a("冲线　·　"+D.toFixed(2)+" 秒",(I?"刷新个人纪录！":"完成一整圈！")+`

穿过全部 24 道光门，获得 `+N+" 校园币。",[{label:"再来一次",run:()=>y(w.bike)},{label:"休息一下",run:()=>{}}]);return}for(let V=0;V<24;V++){let{mesh:I,a:N,b:U,c:Q}=m[V];I.visible=V>=w.count&&V<w.count+5,I.material=V===w.count?V===23?U:N:Q}}return{ask:S,valid:x,update:T,cancel:M}}var n1={yuelu:[["采矿楼",42.4,417.6,26.4,98,34],["文法楼",105.7,396.2,34.8,47,30],["物理楼",92.6,349.2,30.7,71,23],["管理楼",83.7,280,31.6,69,33],["甘棠1栋",310.7,383.6,19.1,23,39],["高家坪18栋",330.1,340.1,21.7,25,18],["机械楼",-2.8,285.9,28.2,66,24],["特冶楼",-17.1,232,28.3,103,33],["地信学院",92.6,231.5,28.3,93,58],["冶金馆",29.9,177,24.9,117,36],["化学楼",-80,91.4,28,81,30],["一办",105.6,68.3,24.1,64,23],["力学馆",-76.7,134.7,23.1,80,22],["理学楼",15.9,78.2,28.1,84,30],["升华北楼",-1.6,-54,28.6,81,30],["饮食文化城",-38.4,-322.6,32.5,95,84],["学生3舍",-31.2,-256.8,31,80,37],["学生2舍",-21,-201.3,28.8,81,37],["教工1舍",160.3,-252.7,35.6,70,24],["教工4舍",116.7,-206,30,76,28],["教工2舍",118.1,-178.7,29,80,28],["教工3舍",96.2,-115.3,29,89,36],["三办",169.3,-126.8,24.6,45,21],["计算机楼",178.9,-47.7,24.7,46,22],["生物楼",284.5,23.6,28.2,69,71],["九食堂",305.4,281.7,14.9,37,47],["三一研究院大楼",-301.6,-38.1,32.5,63,85],["米塔尔金属工业研究院",-320.2,25.3,27.2,127,45],["电力科场",-464.7,22.1,11.6,39,18],["新研究生公寓",-97.8,-419.9,43.8,101,32],["学生14舍",-137.7,-470.5,46.6,43,61],["桃花学生公寓A",-250.5,-487.7,45.2,97,34],["桃花学生公寓B",-239.5,-527.3,49.9,80,33],["桃花学生公寓C",-312.2,-517.4,45.6,61,30],["学生13舍",-195,-448.1,42.1,51,34],["学生15舍",-326.9,-213,34.5,61,33],["玉兰餐厅遗址",-371.1,-229.6,16.1,27,24],["学生10舍",-248.7,-237.7,30.2,77,28],["科技楼",134.2,308.5,32.4,29,88],["职工医院",271.4,-157.2,29.9,58,24],["云麓山庄",194.9,-200.6,32.2,59,52],["国际报告厅",-76.9,-25.5,20.1,36,34],["科教北楼",-104,-92.7,30.9,76,33],["科教南楼",-89.7,9.4,32.5,78,51],["宿舍楼",-150.3,459.9,20.6,42,17],["建设新村13栋",-412.5,83.8,23.5,44,18],["胜利1村3栋",386.7,572.6,20.4,30,14],["甘棠9栋",380.9,441.1,20.3,45,20],["学生5舍",-136.7,-372.1,32.2,70,32],["学生4舍",-45.9,-390.2,43.2,69,30],["汽车队",155.8,449.6,6.8,73,64],["学生11舍",-335.7,-256.7,28.8,55,23],["学生6舍",-133.3,-337.8,32.8,76,25],["院落附楼 · 9715",-314.6,-148.3,16.6,51,31],["逸夫楼",-112,-44.2,28.6,46,79],["静宜园 1 栋",199.2,654,23.7,58,22],["静宜园7栋",193.9,625,23.7,57,21],["静宜园2栋",247.6,638.4,21.4,24,23],["静宜园3栋",241.3,601.8,21.4,26,25],["湖南省工程研究中心",-367.6,-12.7,25.6,51,21],["湖南省工程研究中心 · 2",-368,-39.1,25.9,48,22],["湖南省工程研究中心 · 3",-368.9,-63.4,25.9,46,23],["后勤保障部能源管理中心",-454.1,-27.6,22.5,72,33],["静宜园8栋",189.9,596.3,23.7,57,21],["静宜园4栋",235.8,564.4,21.4,26,25],["静宜园9栋",190.3,565.5,23.7,57,21],["静宜园5栋",230.6,525.4,21.4,26,25],["静宜园10栋",188.4,533.7,23.7,53,21],["静宜园11栋",196.8,497.7,25.8,60,20],["静宜园12栋",154.9,492.6,24.2,26,27],["出版社",288.1,148.4,21.5,39,42],["高坪6栋",325.5,129.9,27.9,37,16],["高坪5栋",321.7,103.9,29.2,37,16],["高家坪17栋",366.4,99,33,46,17],["高家坪16栋",381.1,120.3,32.9,54,20],["高家坪15栋",400.9,144.2,32.8,31,17],["高家坪14栋",411.1,169.5,31.9,43,18],["高坪7栋",343.9,155,29.2,70,28],["高坪8栋",365.1,179.4,29.5,35,16],["高家坪20栋",368.4,202.1,29.1,42,17],["高家坪12栋",372.6,226.9,29,42,17],["甘棠2栋",303.9,332.2,19.3,23,39],["高坪10栋",313,208.8,25.2,69,25],["高坪9栋",310.1,185.5,25.1,69,25],["高坪11栋",316.3,236.4,25.3,69,25],["高家坪11栋",361.3,253.6,28.3,72,23],["高家坪10栋",365.9,276.3,28.1,72,23],["高家坪9栋",366.7,301.9,27.5,66,24],["高家坪8栋",379.8,326.2,27.4,54,24],["高家坪7栋",368,361.6,25.6,93,28],["高家坪6栋",372.6,385.7,25,93,26],["高家坪1栋",441,404.1,25.8,79,23],["高家坪2栋",461.2,352.2,29.2,81,29],["高家坪3栋",460.4,327.5,30.6,88,28],["高家坪4栋",462.1,301.3,31.6,96,30],["高家坪5栋",458.9,276.3,32,96,30],["高家坪19栋",442.1,255.6,31.4,69,25],["甘棠8栋",449,377.9,24.2,45,20],["甘棠6栋",429.3,459.6,20.1,27,15],["甘棠7栋",425.7,435.3,21,27,15],["甘棠3栋",464.7,428.9,21.9,36,17],["甘棠4栋",469.6,455.7,20.7,38,18],["甘棠5栋",434.8,483.6,18.7,61,23],["院落附楼 · 1124",-96.1,-268.4,23.2,18,15],["胜利3村3栋",376.8,483.2,18.1,30,15],["胜利3村2栋",382.8,514.5,17.4,39,20],["胜利3村1栋",386,545.2,18.3,39,18],["胜利4村9栋",304.3,469.2,21.8,75,23],["胜利4村10栋",318.9,501.2,18.7,54,19],["胜利1村2栋",389.6,595.2,20.4,30,15],["胜利1村1栋",393.6,616.3,20.1,31,15],["胜利1村4栋",425.7,589.2,20.1,31,15],["幼儿园综合楼",418.8,564.6,8.4,25,15],["胜利1村6栋",457.1,562.4,20.4,41,15],["老年活动中心",48.1,457.8,23.1,47,34],["职工医院 · 2",272.6,-110.9,22.5,44,16],["学生7舍",-263.3,-356.9,27.2,75,28],["学生8舍",-258.6,-310.7,29.6,79,29],["学生9舍",-247.5,-273.5,29.3,68,26],["宏远楼",-142.2,417.7,10.5,17,14],["教学楼",-182.4,389.8,15.5,82,28],["院落附楼 · 1398",-186.6,430.8,8.8,29,12],["院落附楼 · 1399",-198.6,313,19.1,91,26],["建设新村11栋",-155,160.4,26.6,54,22],["建设新村1栋",-185.6,86.9,30.8,43,19],["建设新村6栋",-182.2,115,29.6,43,19],["建设新村2栋",-262.1,96.8,30.6,43,19],["建设新村7栋",-259.3,125.1,28.9,42,18],["建设新村3栋",-311.5,104.4,29.3,42,17],["建设新村4栋",-361.4,109.7,26.7,42,18],["建设新村5栋",-404.9,115.1,23.1,32,19],["建设新村8栋",-308.8,132.2,26,42,16],["建设新村9栋",-358.8,138.8,26.1,42,19],["建设新村10栋",-217.2,151.1,27.7,56,21],["建设新村12栋",-360.2,168.5,26,32,19],["建设新村14栋",-313.4,164.9,27.3,46,15],["建设新村15栋",-267.9,159.1,27.2,32,15],["桃花村4栋",-615.9,117.7,20.1,57,18],["桃花村3栋",-619.1,146.3,19.7,57,17],["桃花村2栋",-630,175.4,19.3,38,16],["桃花村1栋",-632,202.9,19.6,44,20],["桃花村6栋",-562.6,195.5,20.8,83,26],["桃花村7栋",-561.9,167.5,20,75,22],["桃花村8栋",-555.3,140.1,20.4,58,19],["桃花村9栋",-553.6,110.8,20.8,45,18],["研究生公寓北楼",-197.3,-394.2,37.2,49,38],["研究生公寓南楼",-197.7,-365.4,37.2,39,23],["学生12舍北",-322.9,-305.3,30.8,33,26],["学生12舍南",-339.5,-282.5,30.8,38,24],["商业街",15.3,-305.3,26.5,19,127],["商业街 · 2",30.5,-286.1,29.4,12,30],["中南MALL",-90.6,-225.4,25.5,25,74],["能源楼",-31.2,423.2,23,50,34],["院落附楼 · 3169",-42.5,451,14.6,25,12],["院落附楼 · 3179",-513.4,185.1,9.8,11,22],["院落附楼 · 3180",-498.4,146.8,15,20,31],["院落附楼 · 3181",-465.2,120.7,7.5,32,19],["资源循环研究院",-188.3,236.6,20.9,47,20],["和平村1栋",221.4,-86.5,31.9,30,14],["和平村2栋",212.8,-141.5,34.5,30,14],["院落附楼 · 2039",305.8,-103.8,18.6,19,35],["院落附楼 · 2040",305.5,-132,18.6,11,23],["院落附楼 · 2041",301.3,-63.4,26.1,30,36],["院落附楼 · 2042",294.1,-82.8,16.4,13,12],["院落附楼 · 2043",275.7,-207.7,34.7,39,53],["院落附楼 · 5502",-437.4,9,19,57,30],["院落附楼 · 5503",-354.6,-191.4,23.5,117,60],["院落附楼 · 5504",-387.1,-212,18.4,22,13],["院落附楼 · 5505",-304.7,-118.6,25.4,56,44],["院落附楼 · 5506",-368.8,-102.3,23.5,47,33],["院落附楼 · 5507",-375,-134.8,25.5,45,19],["科技园 1 栋",-729.9,38.2,22.2,60,57],["院落附楼 · 4321",98.8,-250,27.1,34,22],["院落附楼 · 4322",51.5,-246.1,34.5,36,27],["院落附楼 · 4323",76.2,-243,27.1,17,12],["院落附楼 · 1235",110.7,311.3,15,33,20],["幼儿园",439.3,520.3,13.7,64,51],["科技园 7 栋",-710.9,252.4,17.6,37,55],["科技园 6 栋",-700.6,187.9,19.9,40,35],["科技园 5 栋",-689.4,130.5,19.9,40,34],["科技园 4 栋",-736,142.2,17.6,36,45],["院落附楼 · 2552",-717,134.3,13.9,30,34],["院落附楼 · 2553",-692,158.3,16.2,14,28],["院落附楼 · 2554",-705.1,214.5,16.2,13,24],["院落附楼 · 2228",-12.3,-426.6,46.4,58,14],["院落附楼 · 2229",-30.6,-453.7,40.3,15,32],["院落附楼 · 2230",-9.4,-444,41.3,24,13],["院落附楼 · 2231",-35.1,-413.9,39,11,14],["南校门",282.3,694.8,7.5,22,44],["本部图书馆",208.9,148.9,49.6,80,98],["民主楼",109.4,-13.3,23.6,102,75],["和平楼",263.4,-35.3,23.6,102,75],["第二办公楼",194.8,52.2,32.2,88,45],["升华楼",4.2,-15.2,28.7,86,64],["科教楼",-93.3,37.9,36.8,22,14],["老体育馆",-103.7,337.1,21.3,57,73],["室外游泳池",-93,416.4,7.4,73,98],["交叉学科大楼（在建）",346,628.6,15.7,45,54],["观云池",229.6,359.7,24.2,76,169],["荷花池",27.8,-156.4,20.8,79,88],["憩园亭",-153.6,-222.2,23.2,7,14],["西门",-637.7,81.2,3,6,15],["运动场",-187.9,-40.7,27.2,107,180],["南运动场",-201.1,279.1,10.6,81,49],["升华大道",81,13,10,140,16]],xiaoxiang:[["图书馆",241.3,-44,33.1,57,64],["中南讲堂",235.6,9.4,15.9,56,47],["图书馆北翼",215.8,-84.8,22.5,40,51],["九孔桥",376.5,-72.1,3,173,63],["副田径场",-757.5,-746.6,15.2,110,148],["体育场",-646.7,-398.5,37.4,173,222],["综合体育馆",-446.1,-519.6,29.1,107,161],["游泳馆与羽毛球馆",-534.8,-558.7,18.2,79,89],["网球场",-729.7,-657.4,12.1,122,33],["室外篮排球场",-698.2,-593,12.3,156,84],["南岸东院",165,237.8,23.7,84,55],["南岸中院",-110.4,198.9,27.7,100,128],["南岸西院",-202.3,192.5,23.7,104,140],["综合实验楼",-138,-90.6,23.7,65,79],["西北院楼",-246.1,-99.9,27.7,104,73],["西侧临水楼",-217.4,20.5,23.7,64,56],["桥北院楼",475.3,-168,19.7,68,68],["东门南院",589.2,-93.7,27.7,108,41],["东门展厅",604.5,-142.1,15.7,144,92],["北端院楼",-843.8,-1116.5,27.7,90,82],["北端科研辅楼",-833.8,-933.8,27.7,100,242],["西侧场馆",-688.9,-99.7,17.2,157,169],["西侧服务亭",-369.1,37.6,11.7,41,83],["一食堂",-138,20.5,24.1,53,59],["新宿舍 · 01",-554,125.1,28.6,56,21],["新宿舍 · 02",-493,123,32.2,56,17],["新宿舍 · 03",-430,125.1,32.1,56,21],["新宿舍 · 04",-568,82,28.5,54,17],["新宿舍 · 05",-579,45.1,32.2,56,22],["新宿舍 · 06",-583,3.6,28.5,56,18],["新宿舍 · 07",-507,6.1,28.7,55,21],["新宿舍 · 08",-507,45,32.1,55,17],["新宿舍 · 09",-438,4,32.2,55,17],["新宿舍 · 10",-438,47.1,28.6,55,21],["新宿舍 · 11",-441,85,28.1,54,17],["六角亭",149.2,75.3,7,7,8],["东门",729.9,-151.8,7.8,22,40],["数学与统计学院",396.2,229.9,28,70,41],["物理学院",379.7,189.1,28,70,41],["建筑与艺术学院",386,60,23,86,93],["院系配楼 · 北",438,119,20,32,42],["院系配楼 · 南",454,257,20,20,44],["A 座",2,-131,23,146,43],["B 座",1,-71,26,181,49],["C 座",1,1,29,191,19],["D 座",0,72,21,179,99],["情人坡",105,100,3,22,16],["滨水步道",122,137,3,47,18]],lunan:[["文法楼",91.5,-82.5,19.2,108,63],["马克思主义学院",-53.2,-69.8,25.3,54,33],["第二教学楼",154.8,-315.8,18.8,103,35],["二食堂",-67.3,120.6,18,81,65],["七食堂",144.9,135.9,18,52,62],["八食堂",91.8,338.8,18,87,41],["超微结构与超快过程研究所",149,-259,13.6,39,21],["综合实验楼",4,-79.9,20.8,60,23],["教学附房",-32.6,24.6,11.8,53,26],["鸿业楼",28.5,-266.9,18.9,49,20],["南校区29栋",-69,-141.7,11.8,29,25],["研究生1舍",351.4,-167.1,22.5,38,51],["后勤保障部修建服务中心",109,-452.1,14.6,47,31],["唱克音乐吧",33.6,-299.4,12.2,36,53],["南校礼堂",127,-363.9,19.1,69,37],["楚怡路北口",50.1,-543,9.3,26,8],["升华公寓 24栋",19.4,100.3,25.6,56,23],["升华公寓 21栋",12.4,137.4,25.6,58,24],["升华公寓 7栋",-33.8,315.5,25.6,49,21],["升华公寓 8栋",78.5,302.3,25.6,29,25],["升华公寓 32栋",-245.8,-38.3,26.6,76,31],["升华公寓 14栋",-121.1,193.3,25.4,92,55],["升华公寓 13栋",-59.8,249.8,25.6,77,22],["升华公寓 28栋南",-230.7,42,23.1,78,31],["升华公寓 6栋",-7.1,351.4,25.6,30,25],["升华公寓 28栋北",-236.2,3.1,23.2,78,32],["升华公寓 29栋",-112.4,26.5,22.4,37,22],["升华公寓 12栋",-57.9,283.7,25.6,79,21],["升华公寓 15栋",-156.8,157,25.4,95,44],["升华公寓 20栋",12.9,175.6,25.6,56,22],["升华公寓 1栋南",141.8,472.1,25.6,53,23],["升华公寓 11栋",5.9,272.5,25.6,29,25],["升华公寓 1栋北",144.3,433,25.6,64,23],["升华公寓 33栋",-253,-77.5,26.8,76,30],["升华公寓 26栋",-94.8,65.1,22.4,38,23],["升华公寓 5栋",34.4,368.3,25.6,29,25],["升华公寓 17栋",49.4,254.2,15.9,29,25],["升华公寓 2栋",132.6,395,25.6,53,23],["升华公寓 31栋",-125.6,-48.8,25.6,71,23],["升华公寓 18栋",12.7,234.9,25.6,29,25],["升华公寓 9栋",117.1,303.3,25.6,29,25],["升华公寓 16栋",-182.9,118.4,25.4,98,42],["升华公寓 30栋",-121.9,-11,25.6,56,22],["升华公寓 27栋",-216.6,80.8,22.8,76,31],["升华公寓 10栋",21,307.5,25.6,30,26],["升华公寓 25栋",-39.6,67,22.4,56,23],["升华公寓 42栋",197.7,98.4,19.2,47,26],["升华公寓 36栋",-252.4,-119.1,20.3,74,31],["升华公寓 34栋",-131.1,-92.8,19.2,72,24],["升华公寓 35栋",-144.1,-135.3,19.2,72,23],["升华公寓 39栋",-179.6,-208.8,19.2,65,23],["升华公寓 38栋",-184.4,-169.4,19.2,41,23],["升华公寓 37栋",-130.2,-170.2,19.2,57,24],["升华公寓 44栋",254.8,119.5,19.2,51,27],["升华公寓 43栋",202,139.4,19.2,47,26],["升华公寓 4栋",81.2,391.3,23.6,42,31],["升华公寓 19栋",-44.6,207.2,23.6,42,31],["升华公寓 3栋",88.7,436,23.6,44,31],["南校区19栋",255.5,-255.5,22.4,60,21],["南校区25栋",252.4,-224.3,22.4,49,20],["南校区18栋",253.6,-284.1,22.3,63,25],["南校区27栋",254.8,-315.4,22.8,50,24],["南校区26栋",256.7,-194.1,22.6,51,20],["留学生公寓1栋",-258.3,-156.1,27.4,74,30],["留学生公寓2栋",-265.4,-198.6,27.6,73,30],["南校区6舍",261.5,76.8,22.1,64,29],["南校区5舍",259.8,36.2,22.1,76,29],["南校区2舍",195.6,56.4,22.1,44,22],["南校区1舍",193.3,24.1,22.1,43,22],["南校区1栋",99.9,-547.5,27,39,20],["南校区2栋",102,-523,26.3,39,18],["南校区4栋",153,-552.9,27.1,39,19],["南校区5栋",155.3,-528,26.4,39,18],["南校区28栋",104.2,-488.5,26.1,49,22],["南校区20栋",112.5,-427.5,21.2,50,17],["南校区6栋",159.2,-505.6,22.3,36,15],["南校区7栋",162.6,-473.4,21.8,36,15],["南校区21栋",167.6,-434.1,21.4,50,18],["云麓园社区公共服务中心",215.2,-435.5,14.7,37,25],["南校区10栋",208.8,-458.1,18.3,36,16],["南校区9栋",206.4,-476.9,21.9,37,16],["教工之家",238.6,-406.1,24.2,34,29],["南校区15栋",182.7,-406.3,17.1,57,16],["南校区11栋",121.2,-398.5,17.2,61,18],["南校区8舍",215.4,183.4,22.1,70,25],["南校区14栋",249.6,-341.4,16.4,33,15],["南校区13栋",246.5,-361.8,16.8,34,15],["南校区12栋",244.7,-381.4,17.1,34,15],["24栋",188.7,-376.5,23.7,55,23],["南校区8栋",164.9,-452.4,21.5,35,15],["南校区17栋",3.9,-240.1,22.6,30,19],["南校区16栋",37.1,-240.2,22.1,33,20],["南校区31栋",30.6,-206,22.3,53,18],["南校区30栋",-60.5,-173.5,22.1,33,19],["升华服务部",-100.1,100.3,6.8,14,15],["附房 · 396",87.3,-457.1,9.7,12,18],["附房 · 398",119.2,-462,7.7,9,9],["附房 · 399",107.4,-471.5,13.2,33,15],["南校区23栋",278.4,-352,23.4,31,21],["南校区22栋",274.7,-383.9,24.5,32,20],["南校区32栋",-30.4,-211.9,14.8,20,20],["附房 · 403",-4.7,-144.8,10.1,37,14],["附房 · 144",-31.4,-6.7,15,62,14],["附房 · 145",-37.8,-33.4,11.9,32,13],["附房 · 146",8,-49.8,12,47,14],["附房 · 948",-192.8,-188.9,12.3,14,13],["附房 · 953",185.3,119.6,12.3,14,24],["公共教学楼（在建）",76.1,33.1,23,144,112],["南校体育场",261,-72.9,18.6,98,177],["升华园",-143,46,12,125,109],["半月湖",169,-192,3,76,62],["荷风亭",143,-189,8,9,9],["楚怡路",89,-302,4,26,110]],tianxin:[["春华秋实",-72.9,-117,10,17,11],["西大门广场",-328.4,-91.7,24.2,68,70],["西大门",-385,-92,3.9,7,39],["华表",288,-362.2,14.1,19,19],["詹天佑铜像",357.3,-361.8,5.4,5,3],["办公楼",305.3,-424,18.5,84,17],["北侧附房",320,-448,10.2,25,30],["荷花村西侧住宅",25.2,-358.3,26.1,38,17],["1栋",153.3,-343.5,25.5,49,16],["2栋",98.7,-356.4,25.5,23,14],["建工楼",217.8,-325.8,18,43,21],["球场北侧附楼",77.8,-311.9,10.5,27,12],["六食堂",360.2,-270.2,14.3,68,46],["铁三舍",267.7,-228.6,26.1,78,21],["新四舍",184.6,-228.3,26.1,72,19],["铁一舍",271.6,-186.8,22.8,70,16],["铁二舍",186.2,-184.4,22.8,75,19],["铁十一舍",186.2,-147.4,19.5,43,14],["铁十舍",185.7,-111.9,19.5,44,18],["青年路生活服务楼",345.8,-219.9,18,41,18],["东侧商业街",330.7,-196.8,10.5,10,33],["电子楼",-182.8,-158.2,25.5,92,24],["新五舍 · 北翼",259.9,-144.4,26.1,55,22],["新五舍 · 南翼",260.7,-108,26.1,57,18],["生活服务 · 西北",132,-127.3,10.5,9,14],["生活服务 · 西南",130.4,-100.3,10.5,10,13],["生活服务 · 东南",142.6,-99,10.5,15,8],["第二综合楼",-207.7,-23.5,25.5,72,33],["梅岭路东侧建筑",242.6,-59.9,22.8,44,53],["新1舍",64.2,-9.8,26.1,92,22],["创业路餐饮服务",142.1,3.2,10.5,22,21],["职工医院 · 南楼",178.4,4.7,18,43,16],["职工医院配套",166.6,-18.9,10.5,8,23],["科研配楼 · 北",-149.6,8.4,18,30,21],["新舍附楼",94.7,9,22.8,17,18],["新型动力楼",10.2,23.8,14.3,26,20],["新2舍",70.8,29.2,26.1,79,23],["四食堂北楼",177.4,36.1,14.3,41,19],["科研配楼 · 南",-153.2,43.4,18,32,19],["高速列车研究中心南楼",-63.9,56.8,21.8,70,16],["四食堂",159.5,60.4,14.3,41,21],["新3舍",71.8,64.1,26.1,79,23],["攀登路东侧实验楼",10,69.3,18,27,34],["结构实验室",75.8,95.7,14.3,84,25],["结构实验室南配楼",73.2,124.9,10.5,30,18],["能源中心",2.8,186.1,10.5,28,15],["高铁片区 · 北侧实验楼",-58.3,196.9,18,41,20],["桩基检测培训基地",2,206.2,10.5,27,13],["积雪结冰风洞实验室",.3,228.5,10.5,24,20],["高铁3号楼",-61.7,228.5,18,67,24],["高铁7号楼",3.8,261.4,14.3,32,27],["高铁8号楼",35.3,380.2,14.3,72,40],["高铁9号楼",52,409.9,14.3,58,34],["高铁9号楼辅助建筑",72.5,416.1,6.8,28,19],["铁道学科发展大楼 · 南塔",53.6,-124.6,55.3,94,21],["铁道学科发展大楼 · 北塔",53.2,-170.1,60,94,21],["荷花村",36.6,-335.6,17.6,71,62],["创业路服务中心",143,-118,8.4,14,31],["职工医院北楼",179.6,-31.7,12.2,43,24],["梅岭路围合庭院",231.3,-2.5,17.8,43,45],["高速列车研究中心北楼",-64.4,21.9,24.5,63,26],["高铁2号楼",-63.2,268,19.7,67,42],["高铁1号楼",-48,329.4,18.4,36,50],["高铁6号楼",25.8,293.5,15.6,76,34],["高铁5号楼",28.6,337.8,16.2,80,34],["世纪楼",-73.8,-143.6,75.2,53,32],["第一综合楼",-187,-76,26.5,83,34],["图书馆",-74.7,-59,27.2,107,44],["攀登楼",34.2,-55.8,22.4,35,40],["交通楼",-185.3,-205.7,21.1,89,28],["礼堂",358.6,-325.7,14.9,57,43],["体育馆",86.7,-257.4,14.9,28,53],["复兴号车头展示",-237.8,-259.6,4.1,9,32],["建设 JS1953",87.5,-58.1,5.2,24,4],["东风4",151.1,-71.4,4.8,20,12],["韶山3",145.4,-36.2,5.7,16,17],["铁路园",99.2,-58.3,5.7,67,39],["田径场",-310,-270.9,18.4,94,175],["东田径场",-63.2,-272.4,17.9,92,170],["梧桐路",8,-93,4,116,14]],xinglin:[["湘雅图书馆",-63.8,-75.9,24.8,93,50],["体育馆",-147.8,170.1,21.6,43,72],["福庆楼 · 西翼",42.4,33.1,24.2,42,61],["福庆楼 · 东翼",214,31.8,24.2,41,59],["留学生公寓",-177.3,-58.9,24.6,96,26],["国际教育学院",-154.8,-23.5,21.2,48,17],["学生食堂与后勤院",-91.3,-152.5,14.4,49,49],["孝骞楼",128,-18.1,34.9,202,51],["福庆楼",127.7,24.7,23.5,145,51],["田径场",-56.4,123.6,18.7,96,178],["药学与生命科学大楼",53.4,130.1,30.1,75,86],["护理与公共卫生大楼",202.6,130,30.1,75,91],["南门",171.6,196.7,4.5,120,8],["湘雅四贤",-7.1,-104.8,5.2,31,7],["文化长廊",73.7,57.6,3.8,17,11],["杏林学生公寓（在建）",-184.6,183.4,52.9,24,64],["湘雅学生公寓4号楼",-207.4,-161.7,26.1,41,19],["湘雅学生公寓-5号楼",-210.4,-128.5,26.1,48,19],["校舍 · 11",58.2,-181.1,21.8,59,20],["医学形态楼",118.3,-195.3,21.8,39,17],["校舍 · 13",55.5,-152.8,21.8,50,23],["病理学楼",121.8,-159,21.8,46,20],["校舍 · 15",56.9,-119.2,18,49,16],["实验动物楼",119,-106.5,21.8,41,29],["校舍 · 17",70,-95.1,18,26,18],["北院服务用房",-20.7,-161.4,21.8,54,45],["湘雅学生公寓-1号楼",-92.9,-198.1,26.1,64,19],["湘雅学生宿舍2号楼",-150.2,-195.9,26.1,45,18],["湘雅学生宿舍3号楼",-201,-196.1,26.1,45,19],["校舍 · 30",-23.3,-205,18,63,12],["校舍 · 31",88,-116.5,8.4,8,14],["实验动物学部",166.4,-146,25.5,23,73],["校舍 · 37",4.6,-117,18,19,20],["西区宿舍",-211.6,-91.4,26.1,48,19],["饮食中心-十二食堂",-154.8,-92.5,18,50,31]],kaifu:[["湘雅校门",-53.5,200.7,9.9,39,6],["孝骞楼",71.3,71.6,12.9,45,30],["福庆礼堂",119.1,73.8,14,49,22],["湘雅学术楼",-12.7,188.1,54.5,40,29],["校舍 · 00",-44.1,-113.8,22.8,54,24],["校舍 · 01",-25.1,-174.5,25.6,49,19],["校舍 · 02",28.9,-208.3,22.7,72,29],["校舍 · 03",32.1,-181.8,22.8,55,23],["校舍 · 04",-197.4,168.8,26.1,53,21],["校舍 · 05",-249.4,164.2,22.8,38,21],["校舍 · 06",-126,44,22.4,71,13],["校舍 · 07",-186.6,43,22.2,43,12],["校舍 · 10",-243.2,118.7,26.1,39,17],["校舍 · 11",-191.3,123.1,26.1,58,18],["校舍 · 12",-187,95.4,22.8,49,16],["校舍 · 19",147.5,169.6,22.4,58,21],["校舍 · 22",162.9,96,25.5,48,30],["校舍 · 26",186,65,21.8,46,21],["校舍 · 18",173.8,205.6,18,16,34],["校舍 · 20",148.4,155.2,10.5,18,14],["院区楼群 · 01",-172,-2.7,26,53,16],["院区楼群 · 02",-225,-7.1,22.8,34,19],["院区楼群 · 03",-235,32,25.5,18,38],["院区楼群 · 04",-131,93.5,26.6,46,18],["院区楼群 · 05",-131,121.4,26.1,45,19],["院区楼群 · 06",-129,162.5,29.3,39,18],["院区楼群 · 07",-88,176.6,25.5,31,18],["院区楼群 · 08",-76,94.8,23,20,25],["院区楼群 · 09",-121,20.6,22.8,48,14],["院区楼群 · 10",-131,-27.7,23.3,44,19],["院区楼群 · 11",-74,-18,26.1,49,20],["院区楼群 · 12",-49,-59,22.8,37,25],["院区楼群 · 13",-39,-89,22.8,40,22],["院区楼群 · 14",-30,-146,22.8,41,20],["院区楼群 · 15",22,-146,22.2,41,22],["院区楼群 · 16",17,-91.9,19.5,38,19],["院区楼群 · 17",8,-52.9,25.5,36,20],["院区楼群 · 18",4,-24.9,21.8,43,17],["院区楼群 · 19",0,-3,17.7,47,18],["院区楼群 · 20",-2,42.3,21.8,40,18],["院区楼群 · 21",-6,66.6,21.8,42,18],["院区楼群 · 22",91,-141,22.8,42,30],["院区楼群 · 23",115,-112,26.1,79,47],["院区楼群 · 24",119,-81,26.1,74,41],["院区楼群 · 25",124,-42,21.8,65,25],["院区楼群 · 26",107,-12,21.8,50,22],["院区楼群 · 27",88,20,21.8,44,20],["院区楼群 · 28",152,26,21.8,42,22],["院区楼群 · 29",155,-2.9,21.8,21,19],["院区楼群 · 30",234,-35,25.5,67,28],["院区楼群 · 31",233,-67,21.8,40,31],["院区楼群 · 32",62,117.1,18,42,17],["院区楼群 · 33",102,129.6,21.8,29,17],["院区楼群 · 34",79,47.4,18,25,16],["院区楼群 · 35",-82,136,21.8,16,45],["临街医疗楼 · 近邻",73,304,33,110,39],["南院 · 东翼",129.5,358.3,40.5,39,109],["医院西侧 · 科研楼",-61,397,48,50,68],["临街红砖教学楼",58.2,193.7,19.2,67,26],["教学区南翼",53.8,159.5,22.9,80,23],["口腔医学教学楼",-24.4,152.8,19.2,46,18],["教学区横楼",11.3,95.4,22.9,96,24],["东南侧实验楼",129.2,209.2,22.9,61,21],["东侧科研楼",157.9,127.1,22.9,70,30],["湘雅红楼",30.4,391.5,26.9,106,45],["湘雅路",-56,220,4,116,19],["林荫道",-54,130,3,17,97]]};var i1={yuelu:{南校门:"粉色门楼横跨入口，抬头可见门楣和校名。沿中轴向北飞，山麓与观云池渐渐展开。",和平楼:"灰瓦屋面、三联拱窗和开阔前庭组成临街主立面。向西望去，可以找到与它相呼应的民主楼。",民主楼:"双翼围合起前庭，中央连续的拱窗把视线引向入口。试试从和平楼沿轴线飞过来。",升华楼:"两片弧形翼楼以空中连桥相接。沿升华大道掠过时，楼体弧线格外清晰。",升华大道:"沿路展开的是本部老建筑与林荫庭院。把镜头朝东，和平楼就在这条轴线上。",本部图书馆:"位于观云池以北，正面朝向开阔中轴。从池畔慢慢升高，可以看清屋顶与山坡之间的层次。",观云池:"水面向北衔接图书馆前的中轴广场。试着在晚霞中沿池边向南回望校门。",荷花池:"曲桥串起两座临水小亭。拉低视角时，可以在树林之间寻找桥面折转的路线。",第二办公楼:"入口的一排连拱托起红瓦屋面。转到正面，可以数一数五个相邻的拱口。",老体育馆:"弧面钢屋盖跨过比赛空间，向南是室外泳池。俯拍最容易辨认这组相邻的体育设施。",运动场:"跑道围合中央草坪，西侧校舍沿着坡地展开。切换至步行，可以进入场地周围探索。"},xiaoxiang:{东门:"双侧门厅与弧形柱列围出入口。沿道路向西，九孔桥和图书馆依次出现在视野里。",图书馆:"西侧台阶通往正门，雨棚上方是细密的竖向遮阳格栅。落地后可进入大厅和阅览区。风景模式下不妨绕到东面看幕墙。",图书馆北翼:"北翼贴着主楼展开，垂直遮阳构件与主楼呼应。沿西侧广场向南可以到达主入口。",中南讲堂:"位于图书馆南侧，柱廊、金色题字和转角挑台是辨认讲堂的线索。",九孔桥:"九跨桥拱连接两岸。贴着水面侧看，可以分辨桥腹、连续栏板和岸边的林荫路。","A 座":"综合教学楼最北面的一排。北入口的菱形格栅罩着玻璃雨篷，南侧经连廊通往 B 座。走进多媒体教室，坐下听课，再试一次随堂测验。","B 座":"南门高廊把东西两个院落连在一起，中庭上方是采光顶。去自习室找一盏亮着的桌灯，翻翻桌上的笔记。","C 座":"两翼间嵌着一座圆厅，棋盘状采光顶从空中就能认出。走进「四季来信」影像展，收集玉带河的四张明信片。","D 座":"弧形外廊和放射梁在湖边展开，像一把打开的折扇。到排练室听一段旋律，接对最后一小节，去情人坡听安可曲。",一食堂:"浅色石框围出临水幕墙，北侧入口藏在架空层下。傍晚从露台方向看暖光亮起，也可以落地买杯饮料。",情人坡:"D 座东侧的开阔草坡。落地后向西北走上草坡，靠近长椅按 E 坐下，等晚霞映上玉带河。",滨水步道:"红色慢行道旁是一段亲水木栈道。顺着水岸向北，能走到垂柳、拱桥和六角亭。",六角亭:"青石台基托着朱柱与攒尖屋顶，两座小拱桥串联起亭边小径。看夕阳时，试试把亭檐留在画面一角。",体育场:"环形看台包围足球场和跑道，西看台上方悬着月牙形大挑檐。俯瞰时可以看到屋面的放射状桁架。",综合体育馆:"连续折线屋脊覆盖室内场地。转到玻璃门廊一侧，可以看到主馆和副馆的错位关系。",游泳馆与羽毛球馆:"主馆旁较低的场馆组，沿斜向轴线展开。南侧踏步通往场馆外的开放空间。",副田径场:"主场以北的训练场地。跑道围着中央草地，边缘排列着球门和高杆灯。",数学与统计学院:"数理楼南院。西侧石墙上的竖排院名引向玻璃门厅，升高后能看到连廊和三角天井。建模工坊有一道路线题，替骑手算算哪条路最快。",物理学院:"数理楼北院与南侧数统院共用一条中脊。三层玻璃门厅旁排着细长的深窗，内院留出球场。进入光学实验室，试着把接收器对准反射光。",建筑与艺术学院:"沿东南岸向北飞，折线屋面和长廊围出院落。绕到西侧可见悬挑雨棚和异形窗，模型工作室就在这一站。"},lunan:{半月湖:"水岸向内弯成弧线，岸边有曲桥和绿瓦亭。把视角转向南，便是文法楼的北立面。",荷风亭:"重檐攒尖，亭下设月洞门。沿曲桥从水面一侧看，绿瓦顶和红栏杆会重叠在一起。",文法楼:"北侧主入口面向半月湖方向。贴着外廊飞过，再慢慢升高，就能看清第一教学楼的平面轮廓。",第二教学楼:"教学楼沿楚怡路东侧横向展开，北面就是南校礼堂。课间来这里自习，可以坐下读几页书。",马克思主义学院:"第三教学楼位于文法楼西侧，立面上成排的窗格形成有规律的节奏。",升华园:"楼栋之间留出步道、水景与生活空间。沿屋顶正上方的编号，可以找到每一栋学生公寓。",南校体育场:"田径跑道和足球场占据开阔空间。紧邻的围网内，可以分辨小球场与集中的运动设施。",楚怡路:"顺着路口向北看，第二教学楼和南校礼堂依次展开。这里连接教学片区与北侧出入口。","公共教学楼（在建）":"新教学组团的两翼之间预留连廊。模型保留施工期的结构层和外部防护。"},tianxin:{铁路园:"三段展线分别陈列蒸汽、内燃和电力机车。拉近后，轨枕与道床的变化也值得看看。","建设 JS1953":"在木枕展线上寻找大直径动轮、锅炉和煤水车。这是铁路园蒸汽机车一侧。",东风4:"内燃机车所在的混凝土轨枕展线。靠近车头可对比驾驶室与相邻蒸汽机车的轮廓。",韶山3:"电力机车停在无砟道床上。转到上方，观察车顶和身旁两条展线的不同。",世纪楼:"主塔高出左右两翼的阶梯教室。转到楼前广场，试试把“春华秋实”雕塑收入画面。",西大门:"花岗石校名墙与传达室守在校区西侧。入口正前方是广场地球仪和东西向的林荫道。",图书馆:"原馆、新馆与阅览连廊组成一组相连的建筑。向北看，世纪楼的高塔是清晰的方向标。",梧桐路:"平行于教学组团的树荫路。由这里向东，可以转到铁路园观赏机车展线。",攀登楼:"两端的八角形楼体在俯视下格外清楚。沿着侧翼飞一圈，再去看旁边的铁路园。"},xinglin:{南门:"伸缩门、校名墙和入口前庭组成校区南侧界面。顺着中轴，可以看到福庆楼的门廊。",福庆楼:"折线弧墙在两翼之间展开，中间是玻璃抱厦和桁架门廊。在正面减速，观察高低不同的塔翼。",孝骞楼:"转向北面能看到圆角玻璃楼梯。拉高视点，孝骞楼和福庆楼共同围出教学区的中庭。",文化长廊:"院训长廊位于福庆楼前庭一侧，沿着短廊可以转向田径场。",湘雅图书馆:"阅览空间上方有架空天幕与采光锥。从屋面俯瞰，再滑向侧面，可以对照天幕和主楼的高度。",湘雅四贤:"浮雕石墙与阶前铜像构成一处纪念空间。靠近地面，从正面观察人物与背景的层次。",田径场:"跑道两侧设有看台，体育馆在场地西南。高空适合俯拍两翼看台的布局。"},kaifu:{湘雅校门:"三开间石牌坊面朝湘雅路，校训石碑分列内侧。通过中门，便进入树荫道。",孝骞楼:"红砖墙、橘瓦屋脊与通长回廊围出入口前庭。向东看，福庆礼堂就在不远处。",福庆礼堂:"山花与长窗构成礼堂正面，屋面边角轻轻扬起。从孝骞楼方向望来，两者尺度接近。",湘雅红楼:"位于湘雅路另一侧，中央主楼与左右双翼对称展开。晚霞下，红色墙面的明暗变化尤为清楚。",湘雅路:"牌坊与南院之间的道路。飞向南侧可以找到湘雅红楼，朝北则是林荫道。",林荫道:"两侧树列和木条座椅一路相伴，沿路向南可以回到校门和校训石。",湘雅学术楼:"高出周边街区的学术楼靠近校门，弧形转角和连续带窗是它的识别点。"}};function r1(n){return/宿舍|公寓|舍|住宅|\d栋|\d村|荷花村/.test(n.name)?"居住":/体育|场$|游泳/.test(n.name)&&!n.name.includes("广场")?"运动":/门$|池$|亭$|园$|大道|湖$|坡$|道$|路$|桥$|铜像|四贤|车头|春华秋实|长廊|JS1953|东风4|韶山3|华表/.test(n.name)?"景观":/医院|医疗|食堂|服务|后勤|商业|餐饮|MALL|院区/.test(n.name)?"生活":"校舍"}function s1(n,t){if(n.note)return n.note;let e=c=>Math.hypot(c.x-n.x,c.z-n.z),i=t.filter(c=>c!==n&&c.note&&e(c)>12).sort((c,l)=>e(c)-e(l))[0],s=["东","东南","南","西南","西","西北","北","东北"][(Math.round(Math.atan2(i.z-n.z,i.x-n.x)*4/Math.PI)+8)%8],o=n.w>1.6*n.d?"东西向展开":n.d>1.6*n.w?"南北向延伸":"平面较为方整";return(/校舍 ·|附楼 ·|附房 ·|院区楼群 ·|新宿舍 ·/.test(n.name)?"编号仅用于在模型内区分楼栋。":/在建/.test(n.name)?"此处展示的是施工阶段的体量。":/升华公寓/.test(n.name)?"升华园学生生活区的一栋公寓。":/食堂/.test(n.name)?"校园里的餐饮去处。":"")+"从空中看，建筑"+o+"。朝"+s+"约 "+Math.round(e(i))+" 米是"+i.name+"。"}var o1=`
#roam-ui .r-square.r-airbtn{width:auto;padding:0 12px;color:#bcffee}
#roam-ui .r-airbtn kbd{height:20px;min-width:20px;font-size:11px}
#roam-ui .sky-active.sky-clean~.r-toast{display:none!important}
#roam-ui .sky-active>.r-toolbar{z-index:4}
#roam-ui .sky-active>:not(.r-toolbar):not(.sky-layer){display:none!important}
#roam-ui .sky-active .r-airbtn{background:#8bf5db;color:#0e2b33;border-color:#82fadf}
#roam-ui .sky-active .r-airbtn kbd{color:#0e2b33;border-color:#102a3652}
#roam-ui .sky-active.sky-clean>:is(.r-toolbar,.sky-layer){display:none!important}
.sky-layer{position:absolute;inset:0;pointer-events:none;font-size:clamp(13px,.85vw,17px);--sk-glass:linear-gradient(120deg,#081d2cf2,#0e2a39e0);--sk-hair:#d8fff02e}
.sky-layer svg{width:1.35em;height:1.35em}
.sky-upper,.sky-lower{position:absolute;left:var(--edge);display:flex;align-items:center;gap:10px}
.sky-upper{top:var(--inset);z-index:3}
.sky-lower{bottom:var(--inset);max-width:calc(100vw - var(--edge)*2)}
.sky-layer :is(.sky-box,.sky-options),#roam-ui .sky-layer button.sky-box{display:flex;align-items:center;gap:10px;background:var(--sk-glass);padding:0 15px;height:clamp(39px,2.85vw,55px);border-radius:10px;border:1px solid var(--sk-hair);box-shadow:var(--small-shadow)}
.sky-name svg,.sky-box svg{color:var(--mint)}
.sky-name strong{font-size:1.11em;letter-spacing:.07em}
.sky-name span{border-left:1px solid var(--sk-hair);padding-left:11px;font-weight:400;color:#aeeedc;letter-spacing:.14em}
#roam-ui .sky-layer .sky-box:hover,#roam-ui .sky-layer button.sky-box[aria-pressed=true]{background:#103947;color:var(--mint);border-color:#95f2df87}
.sky-labels{position:absolute;inset:0;z-index:0;overflow:hidden}
#roam-ui .sky-labels button{position:absolute;top:0;left:0;background:#112936e6;box-shadow:0 1px 4px #081f3845;border:1px solid #d8eaf935;gap:6px;padding:5px 10px;font-size:1em;line-height:1.25;font-weight:550;letter-spacing:.02em;color:white;border-radius:6px;max-width:260px;will-change:transform}
#roam-ui .sky-labels button::before{content:"";position:absolute;background:linear-gradient(#fcfffd9e,#f8fffe);height:12px;width:1px;top:100%;left:50%}
#roam-ui .sky-labels button::after{content:"";position:absolute;background:white;box-shadow:0 0 0 1px #05131a50,0 1px 5px #07192880;width:5px;height:5px;border-radius:50%;top:calc(100% + 11px);left:calc(50% - 2px)}
#roam-ui .sky-labels button.sky-pin{border-color:#82efcf78;background:#0a303de8}
#roam-ui .sky-labels button.sky-pin i{width:6px;height:6px;border-radius:50%;background:var(--mint)}
#roam-ui .sky-labels button:is(:hover,:focus-visible,.sky-sel){background:#89f5da;color:#08232b;z-index:2;border-color:white}
#roam-ui .sky-labels button:is(:hover,:focus-visible,.sky-sel) i{background:#0e5d60}
#roam-ui .sky-labels button.sky-spot{height:10px;width:10px;border-radius:100%;background:#d3fff6;border:2px solid #1a4151;color:transparent;padding:0;overflow:hidden}
#roam-ui .sky-labels button.sky-spot:hover{color:#093344;width:auto;border-radius:5px;overflow:visible;height:auto;padding:4px 10px;z-index:3}
#roam-ui .sky-labels button.sky-spot:not(:hover) i{display:none}
.sky-layer .sky-box.sky-meter{height:36px;color:#cce4eb;font-size:.96em}
.sky-meter b{min-width:3ch;text-align:right;color:#fff;font:600 1.2em var(--mono)}
.sky-meter i{width:1px;background:var(--sk-hair);height:15px}
.sky-compass{color:var(--mint)}
.sky-options{pointer-events:auto}
.sky-layer .sky-hints{font-weight:500;text-shadow:0 1px 3px #00162d,0 0 9px #011025;letter-spacing:.04em;color:white;margin-left:6px}
.sky-layer .sky-hints strong{font-weight:700;color:#d7fff5}
.sky-layer .sky-panel{position:absolute;bottom:calc(var(--inset) + 59px);left:var(--edge);overflow:hidden;width:min(348px,calc(100vw - 2*var(--edge)));background:var(--sk-glass);border:1px solid var(--sk-hair);box-shadow:0 8px 30px #0018274a;border-radius:16px;pointer-events:auto;line-height:1.72;backdrop-filter:blur(15px)}
.sky-layer .sky-card{padding:18px 20px}
.sky-card small{display:flex;align-items:center;gap:8px;color:#a9eadc;font-size:.9em;letter-spacing:.1em}
.sky-card small::before{content:'';background:var(--mint);width:7px;height:7px;border-radius:100%}
.sky-card h2{font-size:1.59em;line-height:1.24;letter-spacing:.036em;padding:8px 0}
.sky-card p{font-size:1.01em;color:#deedf0;text-wrap:pretty}
#roam-ui .sky-layer .sky-enter{display:flex;width:100%;justify-content:flex-start;text-align:left;margin-top:12px;padding:8px 12px;border:1px solid #a1f5e456;border-radius:8px;color:var(--mint);background:#9af6e419;font-size:.98em}
#roam-ui .sky-layer .sky-enter::after{content:"›";margin-left:auto;font-size:1.4em;line-height:1}
#roam-ui .sky-layer .sky-enter:hover{background:#b2ffee39;border-color:var(--mint)}
#roam-ui .sky-layer .sky-filter{position:absolute;top:14px;right:50px;font-size:.85em;border:1px solid #affee443;color:#bdffef;padding:3px 10px;border-radius:7px}
#roam-ui .sky-layer .sky-filter:hover,#roam-ui .sky-layer .sky-filter[aria-pressed=true]{color:#092633;background:var(--mint)}
.sky-card footer{display:flex;align-items:center;gap:8px;margin-top:15px}
#roam-ui .sky-layer .sky-action{border-radius:8px;height:36px;font-weight:550;padding:0 13px;background:var(--mint);color:#092633;flex:1}
#roam-ui .sky-layer .sky-action:hover{background:#c2fff1}
#roam-ui .sky-layer .sky-secondary{background:#ddfff21a;color:white}
#roam-ui .sky-layer .sky-secondary:hover,#roam-ui .sky-layer .sky-secondary[aria-pressed=true]{background:#ddfff235;color:var(--mint)}
#roam-ui .sky-layer .sky-x{position:absolute;right:11px;top:10px;width:32px;height:32px;border-radius:8px;color:#c0d3d8}
#roam-ui .sky-layer .sky-x:hover{background:#ffffff22;color:white}
.sky-layer .sky-panel.sky-list{width:min(307px,calc(100vw - 2*var(--edge)));top:calc(var(--inset) + clamp(49px,3.7vw,71px));max-height:600px;display:flex;flex-direction:column;border-radius:12px;z-index:3}
.sky-list h2{padding:15px 18px 11px;font-size:1.11em}
.sky-list label{background:#ccfff211;margin:0 14px 10px;padding:6px 10px;border-radius:8px;display:flex;gap:8px;color:var(--mint);align-items:center;border:1px solid #ffffff25}
#roam-ui .sky-list input{min-width:0;width:100%;color:white;cursor:text}
#roam-ui .sky-list input:focus{outline:none}
#roam-ui .sky-list label:focus-within{border-color:var(--mint)}
#roam-ui .sky-list input::placeholder{color:#abc2cc}
.sky-list section{overflow:auto;padding:0 8px 10px;scrollbar-gutter:stable}
#roam-ui .sky-list section button{width:100%;padding:8px 11px;display:flex;text-align:left;white-space:normal;justify-content:space-between;border-radius:6px;line-height:1.4}
#roam-ui .sky-list section button small{color:#98c6ca;white-space:nowrap}
#roam-ui .sky-list section button:hover,#roam-ui .sky-list section button:focus-visible{background:#90ffd723;color:var(--mint)}
#roam-ui .sky-list section p{padding:5px 12px 14px;color:#cce6e8}
@media(max-width:1470px){#roam-ui .r-airbtn kbd,.sky-layer .sky-hints em{display:none}}
@media(max-width:1280px){#roam-ui .r-square.r-airbtn{padding:0 10px}#roam-ui .r-airbtn span{display:none}}
@media(max-width:1100px){.sky-layer .sky-hints{font-size:12px}.sky-layer .sky-box.sky-meter{display:none}}
@media(max-width:960px){.sky-name span{display:none}.sky-layer .sky-hints{display:none}#roam-ui .r-airbtn span{display:none}}
@media(max-width:800px){#roam-ui .r-square.r-airbtn{padding:0 8px}.sky-upper{top:calc(var(--inset) + 41px)}.sky-layer .sky-panel.sky-list{top:calc(var(--inset) + 85px)}}
@media(max-width:620px){.sky-layer .sky-box,#roam-ui .sky-layer button.sky-box{height:33px;padding:0 9px;gap:6px;font-size:12px}.sky-layer .sky-panel{bottom:calc(var(--inset) + 44px)}.sky-layer .sky-card{padding:13px}.sky-layer .sky-card p{font-size:12px}.sky-layer .sky-card h2{font-size:18px}}
@media(max-height:520px){.sky-layer .sky-panel{max-height:53vh;overflow:auto}.sky-layer .sky-card{padding:11px 13px}.sky-card footer{margin-top:8px}.sky-card h2{font-size:1.28em}}
`;var q_={air:"M22 2 13 22 10 14 2 11Z M10 14 22 2",shoe:"M8 4v5l-3 7m3-7 5 4 2 8M8 9l5-1 3 3h4M8 9 5 10l-2 3 M11 3a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",home:"M3 9 12 4 21 9 12 14Z M3 13 12 18 21 13 M3 17 12 22 21 17",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",search:"M20 20l-5-5 M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0",pin:"M4 10a8 8 0 1 1 16 0c0 5-8 12-8 12s-8-7-8-12 M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0",north:"M12 2 20 21 12 17 4 21Z M12 2V17",close:"M6 6l12 12 M6 18 18 6",orbit:"M6 6 7 10 3 11 M4 10a9 5 0 1 1 0 5 M11 12h2",door:"M10 3h10v18H10 M3 12h12 M10 7l5 5-5 5",height:"M8 6 12 2 16 6 M12 2V17M4 21H20"},Qi=n=>'<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+q_[n]+'"/></svg>',{sin:ki,cos:Mi,hypot:ko,atan2:Wl,max:Rn,min:Ni,abs:hi,round:ur}=Math,fi=sn.clamp,a1=n=>Wl(ki(n),Mi(n)),Da=n=>n.replace(/[\s·（）]/g,"").toLowerCase(),$_={图书馆:-1.64,东门:1.33,九孔桥:.32,一食堂:-.3,孝骞楼:0,文法楼:Math.PI,南校门:.12,物理学院:-1.04,数学与统计学院:-1.25,建筑与艺术学院:-1.16,中南讲堂:-1.13,情人坡:-1.01,六角亭:-.85,"D 座":.23,荷风亭:.52,体育场:1.25,和平楼:-.22,民主楼:.15,世纪楼:.26,湘雅校门:.18,湘雅红楼:Math.PI+.25},l1={数学与统计学院:"数统院 数学学院",物理学院:"物理与电子学院 物院",建筑与艺术学院:"建艺院 建筑学院","A 座":"教学楼A座","B 座":"教学楼B座","C 座":"教学楼C座","D 座":"教学楼D座"},c1={yuelu:[-45+on.yuelu[0],32+on.yuelu[2],670],xiaoxiang:[-30+on.xiaoxiang[0],-271+on.xiaoxiang[2],843],lunan:[20,-21,500]},vd=new WeakMap;function Y_(n){if(vd.has(n))return vd.get(n);let[t,e,i,r]=n.H.bounds,s=14,o=t-215,a=i-215,c=Math.ceil((e-o+215)/s),l=Math.ceil((r-a+215)/s),f=new Float32Array(c*l);for(let{tier:d,mesh:h,cid:g}of n.tiles){if(d!==0)continue;let[v,p,m]=on[g]||[0,0,0],E=h.geometry.attributes.position.array;for(let A=0;A<E.length;A+=3){let x=E[A+1]+p;if(x<7)continue;let M=ur((E[A]+v-o)/s),y=ur((E[A+2]+m-a)/s);if(M<0||y<0||M>=c||y>=l)continue;let S=M+y*c;f[S]<x&&(f[S]=x)}}function u(d,h){let g=(d-o)/s,v=(h-a)/s,p=Rn(0,ur(g)-5),m=Ni(c-1,ur(g)+5),E=Rn(0,ur(v)-5),A=Ni(l-1,ur(v)+5),x=0;for(let M=E;M<=A;M++)for(let y=p;y<=m;y++){let S=f[M*c+y];S+9>x&&(x=Rn(x,S+9-.62*s*Math.sqrt((y-g)**2+(M-v)**2)))}return x}return vd.set(n,u),u}function u1({s:n,camera:t,scene:e,canvas:i,keys:r,zone:s,command:o,land:a}){let c=document.querySelector(".r-hud"),l=c.querySelector(".r-toolbar"),f=document.createElement("style");f.textContent=o1,document.head.append(f);let u=document.createElement("button");u.type="button",u.className="r-square r-airbtn",u.dataset.cmd="sky",l.insertBefore(u,l.querySelector(".r-mapbtn")),u.addEventListener("click",ct=>{ct.stopPropagation(),o("sky"),u.blur()});let d=document.createElement("div");d.hidden=!0,d.className="sky-layer",d.innerHTML=`
 <div class="sky-labels"></div>
 <div class="sky-upper">
  <button class="sky-box sky-name" data-sky="list" title="浏览或搜索本校区所有建筑">${Qi("list")}<strong></strong><span>空中沙盒</span></button>
  <div class="sky-box sky-meter">${Qi("height")}<b></b> m<i></i><div class="sky-compass">${Qi("north")}</div>N</div>
 </div>
 <div class="sky-lower">
  <button class="sky-box" data-sky="home" title="全校区俯瞰">${Qi("home")}全景</button>
  <button class="sky-box" data-sky="pins" aria-pressed="true" title="显示或隐藏楼名 (B)">${Qi("pin")}楼名</button>
  <button class="sky-box" data-sky="search" title="所有建筑与景观">${Qi("search")}找楼</button>
  <div class="sky-hints">拖拽转向　滚轮推拉　<strong>WASD</strong> 飞行　<strong>Q / E</strong> 降升　<strong>L</strong> 步行<em style="font-style:normal">　<strong>C</strong> 纯净画面</em></div>
 </div>
 <article class="sky-panel sky-card" hidden>
  <button class="sky-x" data-sky="close" title="关闭介绍">${Qi("close")}</button>
  <small></small><h2></h2><p></p>
  <button class="sky-enter" data-sky="room" hidden>${Qi("door")}<span></span></button>
  <footer>
   <button class="sky-action sky-secondary" data-sky="orbit" aria-pressed="false">${Qi("orbit")}<span>环绕</span></button>
   <button class="sky-action" data-sky="walk">${Qi("shoe")}在此步行</button>
  </footer>
 </article>
 <aside class="sky-panel sky-list" hidden>
  <button class="sky-x" data-sky="dismiss" title="收起目录">${Qi("close")}</button>
  <h2></h2>
  <button class="sky-filter" data-sky="filter" aria-pressed="false">可进入</button>
  <label>${Qi("search")}<input placeholder="输入楼名或类别" aria-label="搜索建筑" maxlength="40" autocomplete="off" spellcheck="false"></label>
  <section></section>
 </aside>`,c.append(d);let h=ct=>d.querySelector(ct),g=h(".sky-card"),v=h(".sky-list"),p=h("input"),m=h(".sky-labels"),E=h(".sky-meter b"),A=h(".sky-compass"),x=h('[data-sky="pins"]'),M=h('[data-sky="orbit"]'),y=h(".sky-enter"),S=h(".sky-filter"),T=new $,b=new $,_=new rs,w=e.children.find(ct=>ct.isMesh&&ct.geometry?.type==="SphereGeometry"&&ct.material.isShaderMaterial&&ct.renderOrder===8),D=null;function F(){if(!D){let ct=new yn(11e3,11e3).rotateX(-Math.PI/2),W=new Uint8Array(ct.attributes.position.count*4);for(let Mt=0;Mt<W.length;Mt+=4)W.set([91,113,71,1],Mt);ct.setAttribute("tint",new un(W,4,!0)),D=new oe(ct,s().tiles[0].mesh.material),D.position.y=-28,D.renderOrder=1,e.add(D)}D.visible=!0}let B=[],V=null,I=!0,N=null,U=null,Q=null,ot=null,Et=0,mt=0,G=0,it=0,Y=!1,lt=0,tt=0,X=0,ft=0,O=0,Kt="",Nt=null,K=!0;function At(ct){let W=ct?"步行":"沙盒";u.innerHTML=Qi(ct?"shoe":"air")+"<span>"+W+"</span><kbd>L</kbd>",u.title=(ct?"落地步行":"空中沙盒")+" (L)",u.setAttribute("aria-label",u.title),u.setAttribute("aria-pressed",String(ct))}At(!1);function dt(){m.replaceChildren(),B=[];let ct=0;for(let W of n.campuses){let Mt=W.id,[Ct,Ot,Ut]=on[Mt]||[0,0,0],xt=W.places,te=n1[Mt]||[];for(let[Wt,ue,xe,Le,We,Sn]of te){let Se=ue+Ct,Ke=xe+Ut,Qe=Le+Ot,pn=i1[Mt]?.[Wt],hn=xt.find(Qt=>Da(Wt)===Da(Qt.name)||l1[Wt]?.split(" ").some(re=>Da(re)===Da(Qt.name))),Gi=s().ground(Se,Ke)>-100?s().ground(Se,Ke):Ot,tn=new li(new $(Se-We*.45,Ni(Gi,Qe-1),Ke-Sn*.45),new $(Se+We*.45,Qe,Ke+Sn*.45)),kt=hn?0:pn?1:/^校舍 ·|^院区楼群|^院落附楼|附房|新宿舍|升华公寓|村|\d栋/.test(Wt)?3:2,zt=document.createElement("button");zt.dataset.site=ct,zt.type="button",zt.title="飞向 "+W.name+" · "+Wt,zt.hidden=!0,zt.setAttribute("aria-label",Wt);let Bt=Wt.length>13?Wt.slice(0,12)+"…":Wt;zt.innerHTML=(kt<2?"<i></i>":"")+Bt,m.append(zt);let Ht={id:ct++,cid:Mt,campusName:W.name,name:Wt,x:Se,z:Ke,top:Qe,w:We,d:Sn,hub:hn,room:xs[hn?.type],base:Gi,rank:kt,note:pn,box:tn,btn:zt,wide:[...Bt].reduce((Qt,re)=>Qt+(re.charCodeAt(0)>255?1:.58),0)};Ht.category=r1(Ht),B.push(Ht)}}B.sort((W,Mt)=>W.rank-Mt.rank||W.name.localeCompare(Mt.name,"zh-CN",{numeric:!0})),B.forEach((W,Mt)=>{W.id=Mt,W.btn.dataset.site=Mt}),h(".sky-name strong").textContent="中南三校大世界",h(".sky-list h2").textContent="三校区建筑与景观 · "+B.length,S.textContent="可进入 "+B.filter(W=>W.room).length,S.setAttribute("aria-pressed","false")}function bt(ct){v.hidden=!ct,ct?(p.value="",st(),p.focus({preventScroll:!0}),r.clear(),g.hidden=!0):(p.blur(),g.hidden=!V),K=!0}function st(){let ct=Da(p.value),W=h(".sky-list section"),Mt=S.getAttribute("aria-pressed")==="true";W.innerHTML=B.filter(Ct=>(!Mt||Ct.room)&&Da(Ct.name+" "+Ct.category+" "+(l1[Ct.name]||"")+" "+(Ct.room||"")).includes(ct)).map(Ct=>'<button data-site="'+Ct.id+'">'+Ct.name+"<small>"+(Ct.room||Ct.category)+"</small></button>").join("")||"<p>没有匹配地点。试试更短的楼名，或关闭「可进入」筛选。</p>",W.scrollTop=0}function Tt(){U=null,M.setAttribute("aria-pressed","false"),M.querySelector("span").textContent="环绕"}function pt(){V=null,g.hidden=!0,Tt(),K=!0}function Gt(ct){V=ct,bt(!1),Tt(),h(".sky-card small").textContent=(ct.campusName||n.campus)+"　/　"+ct.category,h(".sky-card h2").textContent=ct.name,h(".sky-card p").textContent=s1(ct,B),y.hidden=!ct.room,y.querySelector("span").textContent=ct.room?"进入"+ct.room:"",g.hidden=!1,matchMedia("(prefers-reduced-motion:reduce)").matches||g.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:215,easing:"ease-out"});let W=(ct.cid!=="xiaoxiang"&&ct.name==="图书馆"?Math.PI+.28:$_[ct.name])??.38;ye(ie(ct,W))}function ie(ct,W,Mt,Ct){let Ot=Rn(0,ct.top-ct.base),Ut=hi(Mi(W))*ct.w+hi(ki(W))*ct.d,xt=hi(ki(W))*ct.w+hi(Mi(W))*ct.d,te=Mt||fi(Rn(Ut/Rn(1,t.aspect*1.12)+xt*.43,Ot*1.35)*1.46,36,228),Wt=ct.x+ki(W)*te,ue=ct.z+Mi(W)*te,xe=Rn(Ct||ct.top+.33*te,Z(Wt,ue));return{x:Wt,y:xe,z:ue,yaw:W,pitch:-Wl(xe-ct.base-.45*Ot,te)}}function ye(ct){let{x:W,y:Mt,z:Ct,yaw:Ot,pitch:Ut}=n,xt=ko(ct.x-W,ct.y-Mt,ct.z-Ct);Et=mt=G=it=0,N={x:W,y:Mt,z:Ct,yaw:Ot,pitch:Ut,goal:ct,age:0,duration:matchMedia("(prefers-reduced-motion:reduce)").matches?.001:fi(.69+xt/690,.81,2.06)}}function H(){bt(!1),pt();let ct=B.map(xt=>xt.x),W=B.map(xt=>xt.z),Mt=(Ni(...ct)+Rn(...ct))*.5,Ct=(Ni(...W)+Rn(...W))*.5,Ot=Rn((Rn(...ct)-Ni(...ct))/(.91*t.aspect),(Rn(...W)-Ni(...W))/.74),Ut=Ni(3600,Ot+80);ye({x:Mt,y:Ut,z:Ct+.006*Ut,yaw:0,pitch:-1.546})}function L(){I=!I,m.hidden=!I,x.setAttribute("aria-pressed",String(I)),K=!0}function nt(){Y=!Y,c.classList.toggle("sky-clean",Y),K=!0}function Rt(){if(n.sky||!s())return;ot={x:n.x,y:n.y,z:n.z,yaw:n.yaw,pitch:n.pitch,place:n.place,nearest:n.nearest,nav:n.nav,flashlight:n.flashlight,near:t.near,far:t.far,fov:t.fov},t.near=.62,t.far=6800,t.fov=56,w?.scale.setScalar(4.8),F();let ct=c.parentElement.querySelector(".r-toast");ct&&(ct.hidden=!0),Object.assign(n,{sky:!0,nav:null,focus:null,flashlight:!1,prompt:"",target:null}),d.hidden=!1,c.classList.add("sky-active"),At(!0),I=!0,m.hidden=!1,x.setAttribute("aria-pressed","true"),dt();let[W,Mt]=c1[n.id],Ct=Wl(n.x-W,n.z-Mt),Ot=-1.04,Ut=Ni(254,c1[n.id][2]*.49),xt=n.x+ki(Ct)*Ut*.35,te=n.z+Mi(Ct)*Ut*.35;n.y=Rn(n.y+11,Z(n.x,n.z)),ye({x:xt,z:te,y:n.y+Ut,yaw:Ct,pitch:Ot}),i.focus({preventScroll:!0})}function It(){if(!n.sky)return;Y&&nt(),pt(),bt(!1),At(!1),c.classList.remove("sky-active"),d.hidden=!0,m.replaceChildren(),h(".sky-list section").replaceChildren(),B=[],Q=N=null,Et=mt=G=it=0,r.clear();let{near:ct,far:W,fov:Mt,...Ct}=ot;Object.assign(t,{near:ct,far:W,fov:Mt}),t.updateProjectionMatrix(),w?.scale.setScalar(1),D&&(D.visible=!1),Object.assign(n,Ct,{sky:!1}),s()?.setSkyLOD?s().setSkyLOD(0):s()?.park&&(s().park.group.userData.sky=0),i.style.cursor=""}function Z(ct,W){let Mt=Rn(15,s().ground(ct,W)+10,Y_(s())(ct,W));for(let Ct of B){let Ot=hi(Ct.x-ct)-Ct.w*.52,Ut=hi(Ct.z-W)-Ct.d*.52;Ot>80||Ut>80||(Mt=Rn(Mt,Ct.top+7-Rn(0,Ot,Ut)*.75))}return Mt}function Yt(ct,W){let Mt=s().ground,Ct=Mt(ct,W);if(Ct<-200)return!1;for(let Ot of[.224,.55,1.1])for(let[Ut,xt]of[[Ot,0],[-Ot,0],[0,Ot],[0,-Ot],[Ot,Ot],[-Ot,-Ot],[Ot,-Ot],[-Ot,Ot]])if(hi(Mt(ct+Ut,W+xt)-Ct)>.44)return!1;return!0}function Pt(ct=V){let W=s().ground;if(ct?.hub){let{x:Se,z:Ke,pitch:Qe,yaw:pn}=ct.hub;if(Yt(Se,Ke))return{x:Se,y:W(Se,Ke),z:Ke,pitch:Qe,yaw:pn}}let[Mt,Ct,Ot,Ut]=s().H.bounds,xt=ct?0:fi((n.y-2)/Math.tan(-n.pitch),0,155),te=fi(ct?.x??n.x-ki(n.yaw)*xt,Mt+2,Ct-2),Wt=fi(ct?.z??n.z-Mi(n.yaw)*xt,Ot+2,Ut-2);for(let Se=0;Se<3900;Se++){let Ke=n.yaw+Se*2.399963,Qe=Se===0?0:Se<40?5+Se*.6:Math.sqrt(Se-40)*2.15,pn=te+Qe*ki(Ke),hn=Wt+Qe*Mi(Ke);if(!(ct&&hi(pn-ct.x)<ct.w*.46&&hi(hn-ct.z)<ct.d*.46)&&Yt(pn,hn))return{x:pn,y:W(pn,hn),z:hn,yaw:ct?Wl(pn-ct.x,hn-ct.z):n.yaw,pitch:ct?.11:0}}let ue=[...n.campuses.find(Se=>Se.id===n.id).places].sort((Se,Ke)=>ko(Se.x-te,Se.z-Wt)-ko(Ke.x-te,Ke.z-Wt)).find(Se=>Yt(Se.x,Se.z)),{x:xe,z:Le,yaw:We,pitch:Sn}=ue||ot;return{x:xe,y:W(xe,Le),z:Le,yaw:We,pitch:Sn}}function qt(){if(!n.sky)return;let ct=Pt(),W=V?.name;It(),Object.assign(n,ct,{nav:null,place:W||n.place,nearest:null,drive:ct.yaw}),a(),i.focus({preventScroll:!0})}let $t=(...ct)=>ct.some(W=>r.has(W));function Ft(ct){if(!n.sky)return;let[W,Mt,Ct,Ot]=s().H.bounds;if(ct){let xt=+$t("KeyW","ArrowUp")-$t("KeyS","ArrowDown"),te=+$t("KeyD","ArrowRight")-$t("KeyA","ArrowLeft"),Wt=+$t("KeyE","Space")-$t("KeyQ","ControlLeft","ControlRight");if((xt||te||Wt||hi(Et)>.02)&&(N=null,pt()),N){let ue=N,xe=ue.goal,Le=Ni(1,(ue.age+=ct)/ue.duration),We=Le*Le*(3-2*Le);for(let Sn of["x","z","y","pitch"])n[Sn]=ue[Sn]+(xe[Sn]-ue[Sn])*We;n.yaw=ue.yaw+a1(xe.yaw-ue.yaw)*We,n.y+=Ni(92,.12*ko(xe.x-ue.x,xe.z-ue.z))*ki(Math.PI*We),Le===1&&(N=null)}else if(U&&V)U.yaw+=ct*.27,Object.assign(n,ie(V,U.yaw,U.r,U.y));else{let ue=fi(.42*n.y,18,139)*($t("ShiftLeft","ShiftRight")?2.45:1),xe=ue/Rn(1,ko(xt,te)),Le=1-Math.exp(-10*ct),We=Et*Le;mt+=((te*Mi(n.yaw)-xt*ki(n.yaw))*xe-mt)*Le,it+=((-te*ki(n.yaw)-xt*Mi(n.yaw))*xe-it)*Le,G+=(Wt*ue*.81-G)*Le,n.x+=mt*ct-ki(n.yaw)*Mi(n.pitch)*We,n.y+=G*ct+ki(n.pitch)*We,n.z+=it*ct-Mi(n.yaw)*Mi(n.pitch)*We,Et-=We,n.yaw=a1(n.yaw)}n.x=fi(n.x,W-240,Mt+240),n.z=fi(n.z,Ct-240,Ot+240),n.y=fi(n.y,Z(n.x,n.z),3600),n.pitch=fi(n.pitch,-1.549,-.045)}t.position.set(n.x,n.y,n.z),t.rotation.set(n.pitch,n.yaw,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld();let Ut=fi(ur(n.y/25)*25,24,168);s()?.setSkyLOD?s().setSkyLOD(Ut):s().park.group.userData.sky=Ut,!n.panel&&!Y&&Jt()}function Jt(){let ct=innerWidth,W=innerHeight,Mt=ct+"-"+W;if(!K&&V===Nt&&Mt===Kt&&hi(lt-n.x)+hi(tt-n.z)+hi(O-n.y)<.012&&hi(X-n.pitch)+hi(ft-n.yaw)<7e-5||(lt=n.x,tt=n.z,O=n.y,X=n.pitch,ft=n.yaw,Kt=Mt,Nt=V,K=!1,E.textContent=ur(n.y),A.style.transform="rotate("+n.yaw+"rad)",!I))return;let Ct=[],Ot=[],Ut=fi(ct*.0085,13,17),xt=fi(ct*.032,22,84),te=fi(W*.045,18,68);g.hidden||Ot.push([xt-12,xt+364,W-te-385,W]),v.hidden||Ot.push([0,xt+325,0,W]);for(let Wt of B){let{x:ue,z:xe,top:Le}=Wt,We=T.set(ue,Le+1.8,xe).project(t),Sn=ur((We.x+1)*ct*.5),Se=ur((1-We.y)*W*.5),Ke=ko(ue-n.x,xe-n.z);if(!(We.z>0&&We.z<1&&Sn>14&&Sn<ct-14&&Se>(ct<801?129:te+84)&&Se<W-te-56&&Ke<Rn(410,n.y*2.24)&&(!V||V===Wt||Ke<Rn(275,n.y*2.15)))){Wt.btn.hidden=!0;continue}Wt.u=Sn,Wt.v=Se,Wt.dist=Ke,Wt.score=(Wt===V?-1:Wt.rank)*1400+Ke,Ct.push(Wt)}Ct.sort((Wt,ue)=>Wt.score-ue.score);for(let Wt of Ct){let ue=Wt.u,xe=Wt.v,Le=Ni(260,Ut*Wt.wide+26+(Wt.rank<2?12:0)),We=Le*.5,Sn=ue-We,Se=ue+We,Ke=xe+2,Qe=xe-Ut*1.25-32,pn=Sn<5||Se>ct-5||Ot.some(tn=>Sn<tn[1]&&Se>tn[0]&&Qe<tn[3]&&Ke>tn[2]);if(pn&&Ot.some(tn=>ue>tn[0]-4&&ue<tn[1]+4&&xe>tn[2]-5&&xe<tn[3]+5)){Wt.btn.hidden=!0;continue}pn||Ot.push([Sn-6,Se+6,Qe-4,Ke+3]);let hn=(Wt===V?"sky-sel ":"")+(Wt.rank<2?"sky-pin ":"")+(pn?"sky-spot":""),Gi="translate3d("+ue+"px,"+(xe-(pn?0:13))+"px,0) translate(-50%,"+(pn?"-50%":"-100%")+")";Wt.btn.className!==hn&&(Wt.btn.className=hn),Wt.last!==Gi&&(Wt.btn.style.transform=Gi,Wt.last=Gi),Wt.btn.hidden=!1}}function de(ct){let W=s(),Mt=n.y;e.fog&&(e.fog.density=Ni(.00278,e.fog.density*.75)/(1+Mt*.0054));let Ct=[.73,1,1.16][ct],Ot=Rn(620,Ni(3400,(480+Mt*2.1)*Ct)),Ut=Ni(.48*Ot,Rn(0,(Mt-14)*Mi(n.pitch))),xt=n.x-ki(n.yaw)*Ut,te=n.z-Mi(n.yaw)*Ut;for(let Wt of W.tiles){let ue=[Ot,Mt<360?Rn(131,Ot*.46):0,Mt<126?80:-1,Mt<131?87:-1,Ot][Wt.tier];Wt.mesh.visible=ue>0&&(Wt.x-xt)**2+(Wt.z-te)**2<(ue+Wt.radius)**2}for(let Wt of e.children)if(Wt.isDirectionalLight&&Wt.castShadow){let ue=Wt.target.position;Wt.position.sub(ue),V?ue.set(V.x,V.base,V.z):ue.set(ur(xt),Rn(0,W.ground(xt,te)),ur(te)),Wt.position.add(ue)}}let se=()=>!!n.sky&&!n.panel;function Vt(){Q=null,n.sky&&(i.style.cursor="grab")}return i.addEventListener("pointerdown",ct=>{if(se()){if(i.focus({preventScroll:!0}),!v.hidden){bt(!1);return}Q={x:ct.clientX,y:ct.clientY,button:ct.button,dragged:!1},i.setPointerCapture?.(ct.pointerId),i.style.cursor="grabbing"}}),i.addEventListener("pointermove",ct=>{if(!se()||!Q)return;let W=ct.clientX-Q.x,Mt=ct.clientY-Q.y;if(!(!Q.dragged&&hi(W)+hi(Mt)<3))if(Q.dragged=!0,Q.x=ct.clientX,Q.y=ct.clientY,N=null,Tt(),Q.button===0)n.yaw-=W*.004,n.pitch=fi(n.pitch-Mt*.0037,-1.549,-.045);else{pt();let Ct=Rn(10,n.y)/innerHeight;n.x-=Ct*(W*Mi(n.yaw)+Mt*ki(n.yaw)),n.z-=Ct*(Mt*Mi(n.yaw)-W*ki(n.yaw))}}),i.addEventListener("pointerup",ct=>{if(se()&&Q&&!Q.dragged&&Q.button===0&&!Y){_.setFromCamera({x:ct.clientX/innerWidth*2-1,y:1-2*ct.clientY/innerHeight},t);let W=null,Mt=1/0;for(let Ct of B){if(!_.ray.intersectBox(Ct.box,b))continue;let Ot=b.distanceTo(t.position);Ot<Mt&&(Mt=Ot,W=Ct)}W?Gt(W):pt()}Vt()}),addEventListener("blur",Vt),i.addEventListener("pointercancel",Vt),i.addEventListener("wheel",ct=>{se()&&(ct.preventDefault(),N=null,Tt(),Et=fi(Et-fi(ct.deltaY*(ct.deltaMode?14:1),-196,196)*n.y*.00155,-585,585))},{passive:!1}),p.addEventListener("input",st),addEventListener("keydown",ct=>{if(se()){if(ct.target===p){if(ct.stopImmediatePropagation(),ct.isComposing)return;ct.code==="Escape"&&(ct.preventDefault(),bt(!1)),ct.code==="Enter"&&(ct.preventDefault(),h(".sky-list section button")?.click());return}ct.repeat||(ct.code==="Escape"&&(Y||V||!v.hidden)&&(ct.stopImmediatePropagation(),Y?nt():v.hidden?(N=null,pt()):bt(!1)),ct.code==="KeyB"&&L(),ct.code==="KeyC"&&nt(),ct.code==="Home"&&H())}},!0),d.addEventListener("click",ct=>{ct.stopPropagation();let W=ct.target.closest("button");if(!(!W||!se())){if(W.blur(),W.dataset.site!==void 0){Gt(B[+W.dataset.site]);return}switch(W.dataset.sky){case"search":case"list":bt(v.hidden);break;case"filter":S.setAttribute("aria-pressed",String(S.getAttribute("aria-pressed")!=="true")),st();break;case"dismiss":bt(!1);break;case"close":N=null,pt();break;case"home":H();break;case"pins":L();break;case"walk":qt();break;case"room":V?.room&&(qt(),o("interact"));break;case"orbit":if(U)Tt();else if(V){let{x:Mt,z:Ct,y:Ot}=N?.goal||n,Ut=Mt-V.x,xt=Ct-V.z;U={yaw:Wl(Ut,xt),r:ko(Ut,xt),y:Ot},M.setAttribute("aria-pressed","true"),M.querySelector("span").textContent="暂停"}break}}}),{start:Rt,cancel:It,land:qt,update:Ft,prepare:de,overview:H,landing:Pt,choose:Gt,get sites(){return B},get selected(){return V}}}var _d=Math.PI,bd=_d/2,Ua=7993045,hr=1388096,No=14870758,vh={x:-68,z:8.3,ground:.046,step:2.06,depth:5.2},Xl=new fn;function Er(n,t,e,i,r=!0){let s=new Sr(t,e,i);return s.castShadow=r,s.receiveShadow=r,s.frustumCulled=!1,s.instanceMatrix.setUsage(xa),s.count=0,n.add(s),s}function ii(n,t,e,i,r=0,s=1,o=1,a=1,c,l=0){Xl.position.set(t,e,i),Xl.rotation.set(l,r,0,"YXZ"),Xl.scale.set(s,o,a),Xl.updateMatrix(),n.setMatrixAt(n.count,Xl.matrix),c!=null&&n.setColorAt(n.count,new ae(c)),++n.count}function Md(n){n.visible=!!n.count,n.visible&&(n.instanceMatrix.needsUpdate=!0)}function Sd(n,t){let e=document.createElement("canvas");e.width=n,e.height=t;let i=new yi(e);return i.colorSpace=Tn,i.anisotropy=4,{mat:new Ue({map:i,toneMapped:!1}),ctx:e.getContext("2d"),map:i}}function h1(n,t,e,i,r,s,o,a=0,c=null){let l=new yn(s,o);if(c){let u=l.attributes.uv;for(let d=0;d<4;d++)u.setXY(d,c[0]+c[2]*u.getX(d),c[1]+c[3]*u.getY(d))}let f=new oe(l,t);return f.position.set(e,i,r),f.rotation.y=a,n.add(f),f}function ql(n,t,e,i,r,s="#f4fafb",o="center",a=700){n.fillStyle=s,n.font=a+" "+r+'px "Microsoft YaHei", sans-serif',n.textBaseline="middle",n.textAlign=o,n.fillText(t,e,i)}function f1(n){let t=new Pe;t.name="下课潮 · 行人和车流",n.add(t);let e=new Map,i=[],r=[],s=Sd(64,64),o=s.ctx.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(10,15,23,.46)"),o.addColorStop(.6,"rgba(12,19,27,.22)"),o.addColorStop(1,"rgba(13,20,28,0)"),s.ctx.fillStyle=o,s.ctx.fillRect(0,0,64,64),Object.assign(s.mat,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});let a=Er(t,new yn,s.mat,512,!1);r.push(a);let c=Hl(0).children[2],l=Er(t,c.geometry,c.material,512);r.push(l);let f=Array.from({length:7},(g,v)=>{let[p,m]=Hl(v).children,E=Er(t,p.geometry,p.material,96),A=Er(t,m.geometry,m.material,96);return r.push(E,A),{frame:E,fork:A}}),u=0;function d(g,v,p,m,E,A,x,M,y,S=!1){let T=e.get(g);T||(T=i.pop()||Or(g),e.set(g,T),T.parent||t.add(T)),T.userData.tick=u,T.visible=!0,T.position.set(v,p,m),T.rotation.y=E,T.userData.animate({time:M+g*.123,dt:y,speed:A,ride:x,chat:S}),x||ii(a,v,p+.012,m,E,.944,1.01,1,null,-bd)}function h(g,v,p,m,E,A=0){let{frame:x,fork:M}=f[g%7];ii(x,v,p,m,E),ii(a,v,p+.012,m,E,.96,2.2,1,null,-bd);let y=Math.sin(E),S=Math.cos(E);ii(M,v-.56*y,p,m-.56*S,E);for(let T of[-.56,.48])ii(l,v+T*y,p+.218,m+T*S,E,1,1,1,null,A)}return{group:t,body:d,bike:h,begin(){u++;for(let g of r)g.count=0},end(){for(let[g,v]of e)v.userData.tick!==u&&(v.visible=!1,i.push(v),e.delete(g));for(let g of r)Md(g)}}}function d1(n){let{x:t,z:e,step:i,depth:r}=vh,s=new Pe;s.name="升华园 · 夜航充电棚",n.add(s);let o=new Ze,a=new Xe({roughness:.59,metalness:.15}),c=Er(s,o,a,700),l=Er(s,o,new Ue({toneMapped:!1}),100,!1),f=new gl(new Ns([[0,1.34,0],[.04,1.19,.13],[.14,.57,.18],[.2,.34,.46],[.23,.39,.68],[.24,.53,1.13],[.155,.54,1.27]].map(M=>new $(...M))),14,.018,6,!1),u=Er(s,f,new Xe({color:2766394}),20),d=(M,y,S,T,b,_,w,D=0,F=0)=>ii(c,t+M,y,e+S,D,T,b,_,w,F),h=(M,y,S,T,b,_,w)=>ii(l,t+M,y,e+S,0,T,b,_,w);d(0,.005,0,27,.08,14.5,7831429);for(let M=-1;M<=1;M++)d(M*8,.048,0,.022,.006,14.4,4477788);for(let M of[-1,1]){d(0,.05,3.94*M,20.6,.01,3.11,4810088),d(0,.061,3.53*M,20.6,.014,.063,No),d(0,.065,M*6.68,20.6,.25,.44,9871266),d(0,.04,2.38*M,20.6,.025,.049,15064236),d(0,.068,M*7.03,26,.062,.16,No);for(let y=-5;y<=5;y++){let S=y*i;d(S,.062,M*5.08,.06,.018,3.1,No),y%2&&(d(S,.31,M*6.73,.36,.56,.38,16759127),d(S,.36,M*6.73,.37,.12,.39,hr),d(S,1.78,M*6.73,.165,2.82,.21,No),d(S,2.79,M*5.21,.14,.14,3.45,hr,0,M*.123),d(S,2.53,M*6.13,.117,.1,1.35,hr,0,M*.683))}d(0,1.18,M*6.72,20.5,1.99,.07,2971996),d(0,2.636,M*3.52,20.81,.13,.175,hr),d(0,2.826,M*5.246,20.97,.097,3.96,12569299,0,M*.126);for(let y=0;y<39;y++)d((y-19)*.547,2.91,M*5.246,.044,.126,3.97,9018019,0,M*.126);if(d(0,2.102,M*6.401,20.72,.257,.17,hr),h(0,2.55,M*3.52,20.66,.045,.12,16381672),h(0,2.08,M*6.289,20.6,.059,.046,Ua),M===1)for(let y=-5;y<=5;y++)d(y*1.81,.064,0,.74,.012,.063,No);for(let y of[-1,1])for(let S of[-1,1])d(y*11.67,.052,M*1.38+S*.13,.62,.018,.077,No,-M*S*.51)}let g=[];for(let M of[-8.24,0,8.24]){for(let S of[-1,1])d(M,2.888,S*3.422,.114,.72,.123,hr),d(M,2.977,S*3.023,.087,.074,1.155,hr,0,-S*.478);d(M,3.24,0,.151,.122,6.965,hr),d(M,3.136,0,.427,.107,1.64,7306115),h(M,3.07,0,.393,.033,1.574,16772824);let y=new Yi(16771785,18,10,1.8);y.position.set(t+M,3.01,e),s.add(y),g.push(y)}let{mat:v,ctx:p,map:m}=Sd(1024,640),E=Er(s,o,new Ue({toneMapped:!1}),80,!1),A=[];for(let M=0;M<20;M++){let y=M<10?-1:1,S=y<0?0:_d,T=(M%10-4.5)*i;d(T,1.062,y*6.58,.16,1.707,.241,hr),d(T,1.28,y*6.411,.49,.72,.253,No),d(T,1.39,y*6.274,.389,.321,.04,hr),d(T,1.09,y*6.26,.238,.177,.062,2375252),h(T,1.483,y*6.235,.28,.05,.028,Ua),d(T,2.215,y*3.597,1.94,.738,.119,hr),h1(s,v,t+T,2.185,e+y*3.531,1.865,.632,S,[M%4*.25,.8-.2*Math.floor(M/4),.25,.2]),A.push({x:t+T,z:e+y*r,yaw:S,side:y,sign:(y<0?"A":"B")+String(M%10+1).padStart(2,"0")})}function x(M,y){let S=1-sn.smoothstep(Math.sin((y-6)*_d/12),-.15,.15);for(let b of g)b.intensity=1.2+24*S;let T=!1;E.count=u.count=0,M.forEach((b,_)=>{let{x:w,z:D,side:F,sign:B,yaw:V}=A[_],I=b.state,N={free:"#7df6c1",full:"#73d6ff",busy:"#ffb871",leave:"#b4c5d2",arrive:"#f7c3b6",mine:"#9cfcab"}[I],U={free:"空闲",full:"已满",busy:"充电",leave:"驶离",arrive:"入位",mine:"我的车"}[I],Q=Math.min(100,Math.floor(b.battery)),ot=I==="full"||I==="busy"||I==="mine";ot&&ii(u,w,.01,e+F*6.25,V),ii(E,w,1.34,e+F*6.235,0,.197,.088,.042,N),ii(E,w,1.85,e+F*3.484,0,1.865,.049,.018,N),(I==="free"||I==="mine")&&(ii(E,w,.075,e+F*3.82,0,1.66,.02,.19,N),ii(E,w,2.905,e+F*3.51,0,.42,.45,.187,N));let Et=I+(ot?Q:"");A[_].key!==Et&&(T=!0,A[_].key=Et,p.save(),p.translate(_%4*256,Math.floor(_/4)*128),p.fillStyle="#0b1e2a",p.fillRect(0,0,256,128),p.fillStyle=N,p.fillRect(11,12,4,100),ql(p,B,27,37,39,"#ecf2f7","left"),ql(p,U,242,38,I==="mine"?31:39,N,"right"),ot?(p.fillStyle="#284255",p.fillRect(25,85,116,15),p.fillStyle=N,p.fillRect(25,85,1.16*Q,15),ql(p,Q+"%",240,93,31,N,"right")):ql(p,I==="free"?"可接入":"请让行",135,92,31,N),p.restore())}),T&&(m.needsUpdate=!0),Md(E),E.instanceColor.needsUpdate=!0,Md(u)}return{group:s,cells:A,show:x}}var yh=[[8,-125.4],[2,-123.6],[-8,-120.6],[-18,-117.9],[-32,-115.8],[-48,-114],[-69,-113.25],[-99,-114.6],[-120,-115.3],[-134,-115],[-162,-113.6],[-180,-111.7],[-194,-110]];function Fi(n){let t=1;for(;t<yh.length-1&&n<yh[t][0];)t++;let[e,i]=yh[t-1],[r,s]=yh[t];return i+(s-i)*(n-e)/(r-e)}var Si=-162;function p1(n){let t=new Pe;t.name="升华公寓 · 导行灯",n.add(t);let{mat:e,ctx:i}=Sd(768,128);i.fillStyle="#103746",i.fillRect(0,0,768,128),i.fillStyle="#88f1cd",i.fillRect(12,12,9,104),ql(i,"升华公寓    34 栋",384,66,78),h1(t,e,Si,3.96,Fi(Si),6.7,1.12,bd);let r=new Ze,s=Er(t,r,new Xe({color:hr}),6),o=Er(t,r,new Ue({toneMapped:!1}),128,!1);ii(s,Si-.11,3.96,Fi(Si),0,.18,1.3,7.16);for(let l of[-1,1])ii(s,Si,1.87,Fi(Si)+l*3.59,0,.19,3.76,.19),ii(o,Si+.11,1.87,Fi(Si)+l*3.59,0,.035,3.76,.119,Ua),l===1&&ii(o,Si,3.28,Fi(Si),0,.156,.053,7.16,Ua);for(let l=0;l<14;l++)ii(o,Si,.092,Fi(Si)-3.24+.5*l,0,1,.03,.25,Ua);let a=[[-30,-2.22],[-60,1.82],[-90,-2.22],[-120,1.92]],c=a.map(([l,f])=>{let u=Er(t,r,new Ue({toneMapped:!1}),16,!1);for(let d of[-1,1])for(let h=0;h<3;h++){let g=l+h*.92;ii(u,g,.092,Fi(g)+f+d*.53,d*.533,.25,.034,1.25,Ua)}return u});return{group:t,markers:a,show(l,f){c.forEach((u,d)=>{u.visible=d>=l,u.material.color.setScalar(l===d?.87+.13*Math.sin(6*f):.65)})}}}var Cr=Math.PI/2,$l=Math.sin,_h=Math.cos,bh=(n,t,e)=>Math.max(t,Math.min(n,e)),Yl=(n,t,e)=>n+(t-n)*e,wd=n=>n*n*(3-2*n),{x:_s,z:Rr,ground:Z_}=vh,Zl={charge:["最后一个插座",50,`升华园的车棚几乎满了。W 前行，A / D 或鼠标转向，空格刹车。靠近一侧的桩，看清编号按 E。

绿灯可直接接入。蓝灯表示已经充满，按 E 拔下插头，等车主挪开，再按 E 接上自己的车。橙灯还在充，不要拔。

50 秒内让电量恢复到 20%。同学也会抢空位，听到铃声留意两侧。`],traffic:["下课高峰",64,`从三教旁的路口向西骑，64 秒内穿过车流，到升华公寓 34 栋的绿色终点。

W 加速，空格刹车，鼠标或 A / D 转向。人多时按 B 打铃，请前方同学让出空隙。

路上有四组薄荷绿箭头，骑过一组多得 6 枚校园币。没赶上也能回宿舍。`]};function K_(n){let t=Math.floor(Math.random()*10);return n.cells.map((e,i)=>{let r=(i*7+t)%20,s=r===0?"free":r===1||r===12?"full":"busy",o=s==="free"?3.6:s==="full"?4.2+i%3:1.3+r*1.14;return{...e,i,state:s,timer:o,battery:s==="full"?100:s==="free"?0:100-o*3.7,id:1+(i+t)%6,priority:0}})}function j_(){let n=[];for(let t=0;t<5;t++){let e=[1.53,3.07,2.21,3.83,1.26][t],i=-69*e-11-Math.random()*3;for(;i<198;){i>-4&&i<2.6&&(i=2.6+Math.random()*2.1);let r=t>0&&t<4;n.push({id:n.length+1,lane:t,ride:r,u:i,speed:e,v:(t-2)*1.36}),i+=r?2.72+Math.random()*2.54:1.66+Math.random()*2.39}}return n}function m1(n,t,{play:e,toast:i,dialog:r,save:s,ride:o,stop:a,crowd:c,travel:l,zone:f,ground:u}){let d,h,g,v=I=>t.flags["rush_"+I],p=I=>v(I)?"最快 "+v(I).toFixed(1)+" 秒":"尚未通关",m=(I,N)=>f().ground(I,N);function E(I){if(!Zl[I])return;let[N,,U]=Zl[I];r(N,U+`

`+p(I)+"　·　X 退出挑战",[{label:"开始挑战",run:()=>A(I)},{label:"先逛逛",run:()=>{}}])}async function A(I){let N=t.campuses.find(it=>it.id==="lunan");if(!N||!Zl[I])return;let U=N.places.findIndex(it=>it.name==="升华园");if((t.id!==N.id||t.room||t.lap||t.seated||t.rush||t.item||t.jump||t.ride||Math.hypot(t.x+65,t.z+64)>250)&&await l(N,U<0?0:U),t.id!==N.id||t.room||t.lap||t.seated)return;t.rush&&x(!0),t.ride&&a(),d||=f1(n),d.group.visible=!0;let Q=I==="charge",ot=Q?_s+11.76:1.2,Et=Q?Rr:Fi(ot),mt=Q?Cr:Cr+.287;if(Object.assign(t,{x:ot,z:Et,y:m(ot,Et),yaw:mt,drive:mt,pitch:-.02,turn:0,speed:0,velocity:0,jump:0,vy:0,item:0,nav:null,focus:null,target:null,prompt:""}),c.reset(t,f()),u(t.y),o(),!t.ride){d.group.visible=!1,i("请重新进入升华园后重试");return}let G=t.rush={kind:I,t:0,limit:Zl[I][1],actors:[],warn:0,nextBell:0,tip:"",tipEnd:0};Q?(h||=d1(n),h.group.visible=!0,G.slots=K_(h),G.departures=[],G.prefer=null,G.walkers=Array.from({length:14},(it,Y)=>({x:_s+(Y%2?1:-1)*(Y*1.95-13.65),side:Y%2?1:-1,v:1.47})),t.pitch=-.07,i("靠向左排或右排　·　E 接线　·　空格刹车")):(g||=p1(n),g.group.visible=!0,Object.assign(G,{flow:j_(),next:0,bonuses:0,split:2,yieldUntil:-1}),t.pitch=-.105,i("沿路西行至绿色终点　·　B 打铃请人让路")),e("bell"),V(0,0)}function x(I=!1){let N=t.rush;if(N){if(t.rush=null,d.group.visible=!1,h&&(h.group.visible=!1),g&&(g.group.visible=!1),N.dock&&!t.ride){let U=N.dock.slot;Object.assign(c.bikes[0],{active:!0,owner:null,x:U.x,y:m(U.x,U.z),z:U.z,yaw:U.yaw})}t.y=m(t.x,t.z),u(t.y),Object.assign(t,{challenge:"",prompt:"",target:null,objective:"",speed:0,velocity:0,turn:0}),I||i("挑战已结束，继续自由探索")}}function M(I){let N=t.rush,U=N.kind,Q=I&&(!v(U)||N.t<v(U)),ot=I?32+(Q?18:0)+6*(N.bonuses||0):0;I&&(t.coins+=ot,Q&&(t.flags["rush_"+U]=N.t),t.flags["rush_"+U+"_wins"]=(t.flags["rush_"+U+"_wins"]||0)+1,s());let Et=U==="charge"?I?N.dock.slot.sign+" 号桩已接通，你的电瓶车恢复到 20% 电量。":"先看蓝灯。已满的车可以挪走，空位会为你短暂保留。":I?"顺利回到升华公寓 34 栋。通过 "+N.bonuses+" / 4 组奖励箭头。":"距离宿舍还剩 "+Math.ceil(Math.max(0,t.x-Si))+" 米。下次早点按 B，顺着空隙穿过去。";x(!0),e(I?"scan":"switch"),i(""),r(I?U==="charge"?"充上电了！":"到宿舍了！":"时间到了",Et+`

`+(I?"用时 "+N.t.toFixed(1)+" 秒　·　+"+ot+` 校园币
`:"")+(Q?"刷新纪录！　":"")+p(U),[{label:"再试一次",run:()=>A(U)},{label:U==="charge"?"挑战下课高峰":"挑战充电桩",run:()=>E(U==="charge"?"traffic":"charge")},{label:"继续逛校园",run:()=>{}}])}function y(I,N=2.1){let U=t.rush;U.tip=I,U.tipEnd=U.t+N}function S(){let I=t.rush;if(!I||I.kind!=="traffic"||I.nextBell>I.t)return;let N=t.z-Fi(t.x);I.split=bh(Math.round(N/1.1+2.5),1,4),I.yieldUntil=I.t+3.2,I.nextBell=I.t+5.8;let U=(I.split-2.5)*1.1-N;y("同学正在让行　·　"+(Math.abs(U)<.32?"沿空隙通过":U<0?"向右靠一点":"向左靠一点"),2.4)}function T(I,N){let U=t.rush;if(!U)return!0;if(U.kind==="charge"){if(U.dock||Math.abs(I-_s)>12.87||Math.abs(N-Rr)>2.04)return!1}else if(I>4.4||Math.abs(N-Fi(I))>3.35)return!1;for(let Q of U.actors){let ot=Math.abs(I-Q.x),Et=N-Q.z,mt=Q.ride?1.47:.92,G=Q.ride?.692:.625;if(ot>mt||Math.abs(Et)>G)continue;let it=(ot/mt)**2+(Et/G)**2;if(it<1&&it<((t.x-Q.x)/mt)**2+((t.z-Q.z)/G)**2)return U.warn=U.t+.67,!1}return!0}function b(I,N){let U=t.rush;I.state="leave",I.timer=1.18,I.priority=N?5.6:0,N&&(y("等车主移开，再按 E 接线"),e("switch"),U.prefer=I)}function _(I){let N=t.z-Rr,U=Math.abs(N)>.48?Math.sign(N):Math.abs(_h(t.yaw))>.29?-Math.sign(_h(t.yaw)):0,Q=Math.round((t.x-_s)/vh.step+4.5);return Q<0||Q>9||!U?null:I.slots[(U>0?10:0)+Q]}function w(){let I=t.rush;if(!I||t.panel)return;if(I.kind==="traffic"){y("先骑回宿舍　·　按 X 可退出");return}if(I.dock)return;let N=_(I);if(!N){y("靠向一侧，停在有编号的桩旁");return}if(N.state==="full"){b(N,!0);return}if(N.state!=="free"){y({busy:"还在充电，看看别的桩吧",arrive:"同学抢先一步，换个桩试试",leave:"正在挪车，等绿灯再按 E"}[N.state],1.8),e("click");return}e("switch");let U=Math.min(12.6+N.side*(N.x-_s),4.4*N.timer);I.departures.push({x:N.x-N.side*U,z:Rr+N.side*2.85,id:N.id,side:N.side,i:N.i}),N.state="mine",N.battery=3,N.id=0,I.dock={x:t.x,z:t.z,yaw:t.yaw,slot:N,at:I.t},I.tipEnd=0,t.velocity=t.speed=t.turn=0}function D(I){let N=I.dock,U=N.slot,Q=bh((I.t-N.at)/.88,0,1);if(Q<1){let ot=wd(Q),Et=U.yaw-N.yaw;t.x=Yl(N.x,U.x,ot),t.z=Yl(N.z,U.z,ot),t.yaw=t.drive=N.yaw+ot*Math.atan2($l(Et),_h(Et)),t.velocity=t.speed=t.turn=0}else t.ride&&(t.vehicle.active=!1,t.vehicle.mesh.visible=!1,Object.assign(t,{x:U.x,z:Rr+U.side*1.21,vehicle:null,ride:!1,pitch:-.061,yaw:U.yaw,velocity:0,speed:0,turn:0}),e("bell")),U.battery=bh(3+(I.t-N.at-.88)*7,3,20);t.objective=U.sign+" 接入中　·　电量 "+Math.floor(U.battery)+" / 20%"}function F(I,N,U){I.dock&&D(I);let Q=0,ot=0,Et=Z_+.015;for(let mt of I.slots){let{x:G,z:it,yaw:Y,side:lt}=mt;if(mt.timer-=N,mt.priority=Math.max(0,mt.priority-N),mt.state==="busy"?(mt.battery=Math.min(100,mt.battery+3.7*N),(mt.battery>=100||mt.timer<=0)&&(mt.state="full",mt.battery=100,mt.timer=2.1+Math.random()*3.3)):mt.state==="full"?mt.timer<0&&b(mt,!1):mt.state==="leave"?mt.timer<=0&&(I.departures.push({x:G,z:Rr+lt*2.85,id:mt.id,side:lt,i:mt.i}),mt.state="free",mt.timer=Math.max(mt.priority,1.1+Math.random()*2.8),Math.abs(G-t.x)<7&&!I.dock&&e("bell")):mt.state==="free"?mt.timer<=0&&(mt.id=1+(mt.id+Math.floor(Math.random()*5))%6,mt.state="arrive",mt.timer=.88,mt.battery=8+Math.random()*24):mt.state==="arrive"&&mt.timer<=0&&(mt.state="busy",mt.timer=(100-mt.battery)/3.7),mt.state==="full"&&ot++,mt.state==="free"){Q++;let tt=Math.min(12.6+lt*(G-_s),4.4*mt.timer),X=G-lt*tt;d.bike(mt.id,X,Et,Rr+lt*2.85,-lt*Cr,-tt/.218),d.body(101+mt.i,X,Et,Rr+lt*2.85,-lt*Cr,tt<4.4*mt.timer?0:4.4,!0,U,N)}else if(mt.state==="leave"||mt.state==="arrive"){let tt=mt.state==="leave"?wd(1-mt.timer/1.18):wd(mt.timer/.88),X=Yl(it,Rr+lt*2.85,tt),ft=Y+tt*Cr;d.bike(mt.id,G,Et,X,ft,tt*6),d.body(101+mt.i,G,Et,X,ft,1.9,!0,U,N)}else(mt.state!=="mine"||!t.ride)&&(d.bike(mt.id,G,Et,it,Y),mt.state!=="mine"&&(mt.i%3===0||mt.state==="full")&&d.body(101+mt.i,G+.688,Et,it+lt*.274,Cr-.21*lt,0,!1,U,N,!0))}for(let mt=I.departures.length-1;mt>=0;mt--){let G=I.departures[mt];if(G.x+=G.side*4.4*N,Math.abs(G.x-_s)>13){I.departures.splice(mt,1);continue}d.bike(G.id,G.x,Et,G.z,-G.side*Cr,-I.t*19.85),d.body(G.i+157,G.x,Et,G.z,-G.side*Cr,4.4,!0,U,N)}for(let mt=0;mt<I.walkers.length;mt++){let G=I.walkers[mt],it=G.side,Y=(t.x-G.x)*it,lt=(t.z-Rr)*it,tt=Y>-1.5&&Y<3.7&&lt>.49,X=lt<1.4?2.13:.63,ft=tt?X:1.47+.09*$l(mt+.94*U);G.v=Yl(G.v,ft,1-Math.exp(-N*4.6));let O=1.14+mt%2*.24;Y>.02&&Y<1.12&&Math.abs(G.v-lt)<.71&&(O=0),G.x+=it*O*N,(G.x-_s)*it>13.55&&(G.x=_s-13.55*it);let Kt=G.x,Nt=Rr+it*G.v;I.actors.push({x:Kt,z:Nt,ride:!1}),d.body(mt+32,Kt,Et,Nt,-it*Cr,O,!1,U,N)}if(h.show(I.slots,t.hour),!I.dock){let mt=_(I),G=I.prefer?.priority>0?I.prefer.sign+" 留位 "+I.prefer.priority.toFixed(1)+" 秒":"绿灯 "+Q+"　·　蓝灯 "+ot;if(t.objective=G+"　·　靠边按 E　·　X 退出",mt){let it={free:"接上我的车",busy:"充电中 "+Math.floor(mt.battery)+"%",full:"已满，拔下插头",arrive:"有人入位",leave:"等待挪车"}[mt.state];t.prompt=mt.sign+"　"+it}}}function B(I,N,U){let Q=-t.x,ot=t.z-Fi(t.x),Et=I.yieldUntil>I.t,mt=t.quality==="流畅"?30:t.quality==="精致"?58:41,G=$l(t.yaw),it=G>.59?-10:-mt,Y=G<-.59?10:mt;for(let ft of I.flow){let O=ft.u-Q,Kt=ft.lane,Nt=I.flow[ft.id];if(O>Y+6||O<it-6){let ie=Nt?.lane===Kt?Nt.u-(ft.ride?2.09:1.28):1/0;ft.u+=Math.max(0,Math.min(N*ft.speed,ie-ft.u));continue}let K=Et&&O<22&&O>-3,At=.083*$l(U*1.85+ft.id),dt=K?(Kt-2)*1.08+(Kt<I.split?-.58:.58):(Kt-2)*1.36+At,bt=ft.speed*(1+.24*$l(I.t*1.33+Kt*1.38));if(Nt?.lane===Kt&&(bt=Math.min(bt,Math.max(0,(Nt.u-ft.u-(ft.ride?2.09:1.28))*3.2))),O<=0&&Math.abs(ft.v-ot)<.79&&(bt=Math.min(bt,Math.max(0,(-O-(ft.ride?1.69:1.15))*4))),ft.u+=bt*N,O<it||O>Y||ft.u<-5.6)continue;Math.abs(O)<1.48&&Math.abs(dt-ot)<.74&&(dt=ot+(ft.v>=ot?.76:-.76)),ft.v=Yl(ft.v,dt,1-Math.exp(-N*6.5));let st=-ft.u,Tt=Fi(st)+ft.v,pt=m(st,Tt);if(pt<-1||ft.u>184)continue;let Gt=Cr+Math.atan((Fi(st-.6)-Fi(st+.6))/1.2);Math.abs(O)<4&&I.actors.push({x:st,z:Tt,ride:ft.ride}),d.body(ft.id+210,st,pt,Tt,Gt,bt,ft.ride,U,N),ft.ride&&d.bike((ft.id*5+Kt)%7,st,pt,Tt,Gt,-ft.u/.218)}let lt=g.markers[I.next];lt&&t.x<=lt[0]&&(Math.abs(ot-lt[1])<1.27&&(I.bonuses++,e("hit"),y("顺路奖励　+6 校园币",1.37)),I.next++),g.show(I.next,U);let tt=Math.ceil(t.x-Si),X=I.nextBell-I.t;t.objective="34 栋 "+Math.max(0,tt)+" m　·　奖励 "+I.bonuses+"/4　·　"+(X>0?"车铃 "+X.toFixed(1)+"s":"B 打铃")+"　·　X 退出",_h(t.yaw-Cr)<0?t.objective="方向反了，掉头向西":I.warn>I.t?t.objective="先刹车，轻转向找空隙　·　"+(X>0?"车铃 "+X.toFixed(1)+"s":"按 B 打铃"):lt&&t.x-lt[0]<17&&(t.objective+=lt[1]>0?"　← 左侧奖励":"　右侧奖励 →")}function V(I,N){let U=t.rush;if(!U)return;if(t.room||t.id!=="lunan"||!t.ride&&!U.dock){x(!0);return}for(let ot of c.list)ot.mesh.visible=!1;for(let ot of c.bikes)ot!==t.vehicle&&(ot.mesh.visible=!1);U.t+=I,U.actors.length=0;let Q=U.kind==="charge";t.velocity=bh(t.velocity,-2.45,Q?2.75:6.2),t.place=Zl[U.kind][0],t.focus=null,t.prompt="",t.target=null,d.begin(),Q?F(U,I,N):B(U,I,N),d.end(),U.tipEnd>U.t&&(t.objective=U.tip),t.challenge=Math.max(0,U.limit-U.t).toFixed(1)+" s",I>0&&((Q?U.dock?.slot.battery>=20:t.x<=Si)?M(!0):U.t>=U.limit&&M(!1))}return{ask:E,begin:A,cancel:x,pass:T,interact:w,bell:S,update:V}}var Js=[[9,"课间的后排",`林遥把一张乐谱翻过来，背面是刚才的受力图。
“最后那步我没跟上，你待会儿赶时间吗？”`,[["“你先说说卡在哪儿？”",2,"她把笔递过来。“就是这根箭头，刚才一直画反了。”你们在纸上给列车添了两只翅膀。"],["把笔记留给她，晚点再聊。",1,"“那我先拍下来，谢啦。晚上我在图书馆还你。”"],["“这么简单都不会？”",-2,"她合上笔记。“没事，我再听一遍回放。”"]]],[2,"借书单",`图书馆西门，林遥抱着两本厚书，压低声音说，
“草地音乐会想让我弹开场曲。我有点怕，能陪我练一次吗？”`,[["“我替你报了名，大家都等着呢。”",-2,"“我只是想先试一试。”她收起借书单，没再接话。"],["“我在门外等你。练哪段、弹多久都听你的。”",2,"“那就四个音吧，别笑我。”她哼了一小段，你在借书单上画了四颗星。"],["“今晚有事，明天一起去 D 座？”",1,"“好，那我把谱子留一份给你。”她把时间写在书签上。"]]],[6,"午餐高峰",`一食堂门口的雨越下越大。林遥收到一条消息，排练室临时被占了。
“今天想一个人静一会儿。”`,[["追着问清每件事。",-2,"她退到屋檐下。“我说了，想先自己待会儿。”"],["把伞留下，发消息说随时能找你。",2,"傍晚，一段四小节的录音发了过来。最后一个音落下，你听见了雨。"],["“好，等你有空再联系。”",1,"雨小了。手机亮了一下，是一枚小小的音符。"]]],[4,"散场以后",`玉带河畔，最后一首曲子刚刚结束。
“我好像弹错了一个音，但刚才真的很开心。”`,[["“我把失误那段发到大群了。”",-3,"她请求你撤回那段录音。人群散去，她也离开了。"],["“开心就好。要不要一起去坡上看晚霞？”",2,"她低头看着水里的灯。风吹起乐谱的一角。"],["“下次演出见，我先去还琴。”",0,"你们相互挥了挥手，朝不同的方向走去。"]]]],Td=["各自的路","下一首歌","同一片晚霞"],wi=(n,t)=>({label:n,run:t}),[J_,Ad,Q_]=on.xiaoxiang,kn={x:105+J_,z:100+Q_,yaw:-1.06};function ka(n,t){let e=((n-kn.x)/10.6)**2+((t-kn.z)/8.2)**2;return e>=1?0:2.12*(1-sn.smoothstep(e,.03,1))}function tb(){let n=new Pe,t=new yn(21.2,16.4,75,60).rotateX(-Math.PI/2),e=t.attributes.position,i=[],r=new ae;for(let h=0;h<e.count;h++){let g=e.getX(h),v=e.getZ(h),p=ka(kn.x+g,kn.z+v);e.setY(h,p-.016),r.setHex(7377724).multiplyScalar(.8+.23*Math.sin(g*1.4)*Math.cos(1.55*v)+.09*Math.sin(h*119)),i.push(...r)}t.setAttribute("color",new we(i,3)),t.computeVertexNormals();let s=new oe(t,new Xe({vertexColors:!0}));s.receiveShadow=!0,s.name="坡地 · 草坪",n.add(s);let o=new Pe;o.rotation.y=kn.yaw,n.add(o);let a=new Ze(1,1,1),c=new Xe({color:7751982}),l=new Xe({color:2505538});function f(h,g,v,p,m,E,A){let x=new oe(a,A);x.position.set(h,g+2.12,v),x.scale.set(p,m,E),x.castShadow=x.receiveShadow=!0,o.add(x)}for(let h=0;h<5;h++)f(0,.42,-.23+h*.114,2.44,.072,.104,c);for(let h=0;h<2;h++)f(0,.565+.147*h,.247,2.44,.117,.063,c);for(let h of[-1,1])f(h*1.03,.15,0,.102,.57,.46,l),f(h*1.03,.334,.29,.065,.92,.08,l);let u=new Sr(new is(.035,.21,4),new Ri({color:7510086}),2e3),d=new fn;for(let h=0;h<2e3;h++){let g=h*2.39996,v=Math.sqrt((h+1)/2e3)*.72+.2,p=10.57*v*Math.sin(g),m=8.18*v*Math.cos(g);d.position.set(p,ka(p+kn.x,m+kn.z)+.024,m),d.rotation.set(.29*Math.cos(h),g,.65*Math.sin(g)),d.scale.set(1,.44+.36*Math.sin(h*3.13),1),d.updateMatrix(),u.setMatrixAt(h,d.matrix)}return n.add(u),n.position.set(kn.x,Ad,kn.z),n}function g1(n,t,{travel:e,toast:i,play:r,dialog:s,save:o,seat:a,zone:c,ground:l}){let f=t.campuses.find(I=>I.id==="xiaoxiang"),u=t.flags.slope??={step:0,score:0,done:!1,active:!1,ends:[],path:[]},d=Or(3),h=tb();d.visible=h.visible=!1,n.add(d,h);let g=new $,v=I=>[kn.x+I*Math.cos(kn.yaw),kn.z-I*Math.sin(kn.yaw),kn.yaw],p=!1,m=0,E=-1;function A(I){if(I.H.id!=="xiaoxiang"||I.hill)return;I.hill=!0;let N=I.ground;I.ground=(U,Q)=>{let ot=ka(U,Q);return ot>0?ot:N(U,Q)}}function x(){p=!1,E=-1,d.visible=!1,t.storyText=""}function M(I=!1){if(t.ride)return i("先停车，再到长椅旁坐下");p=I,t.item=0,t.first=!1,t.cycle=!1,t.weather="晚霞",t.hour=18.28,a(v(I?-.45:0)),t.y=Ad+ka(t.x,t.z),t.seated.outdoor=!0,l(t.y),t.pitch=-.056,t.yaw+=.33,m=0,E=0,r("bell"),o(),i(I?"林遥把借书单折成一只小船。　·　E 起身":"坐看晚霞　·　移动鼠标环顾　·　E 起身")}function y(){let I=u.ends.includes(2);s("情人坡","长椅面朝玉带河。坐下后可以转动视角，按 V 切换人称。"+(t.flags["club.studio"]?`
已解锁音乐会安可曲。`:""),[wi("坐下来等晚霞",()=>M()),...I?[wi("邀请林遥一起看风景",()=>M(!0))]:[],wi("继续走走")])}function S(){if(t.seated&&a(null),t.id==="xiaoxiang"&&!t.room&&!t.ride&&!t.lap&&bn(t,kn)<14)return y();e(f,5).then(()=>{t.id==="xiaoxiang"&&(t.nav={name:"坡顶长椅",...kn},t.yaw=Math.atan2(t.x-kn.x,t.z-kn.z),t.pitch=.074,i("沿草坡走到长椅，按 E 坐下"))})}function T(I){u.done=!0,u.active=!1,u.result=I,u.ends.includes(I)||(u.ends.push(I),t.coins+=[6,18,36][I]),o(),x();let N=["林遥在走廊把伞还给你。你们后来仍在同一间教室上课，但那张乐谱没有再翻到背面。","“下次我们和乐队一起去吧。”第二周，你收到了印着四颗星的节目单。你们成了会互相留座的朋友。","“好。那四个音，我其实是写给你的。”她收起谱子，牵着你的手往坡上走。"][I];s("晚风有信 · "+Td[I],N+`

已解锁 `+u.ends.length+" / 3 个结局。",[...I===2?[wi("一起坐下看晚霞",b)]:[],wi("重读故事",D),wi("回到校园")])}async function b(){await e(f,5),t.id==="xiaoxiang"&&M(!0)}function _(){if(!u.active||u.done||!Js[u.step]||t.ride)return;let I=u.step,[N,U,Q,ot]=Js[I];t.storyDialog=g.clone(),s("林遥　·　"+U,Q,ot.map(([Et,mt,G],it)=>wi(Et,()=>{if(u.step!==I)return;if(u.score+=mt,u.path.push(it),u.step++,r("note",{index:mt>0?5:1}),u.step===4){let lt=u.score>=5&&it===1?2:u.score<=0||it===0?0:1;return T(lt)}o();let Y=f.places[Js[u.step][0]];t.nav=Y,s(U,G+`

下一幕　`+Y.name+" · "+Js[u.step][1],[wi("前往"+Y.name,w),wi("沿导航自己走")])})))}async function w(){let I=u.step,N=Js[I];N&&(await e(f,N[0]),!(t.id!=="xiaoxiang"||u.step!==I)&&(t.weather=["晴日","晴日","雷暴","晚霞"][I],t.hour=[9.2,15.52,12.75,17.83][I],t.cycle=!1,t.first=!0,t.pitch=-.065,t.yaw+=.03,o(),i("靠近林遥，按 E 交谈　·　已自动保存")))}function D(){Object.assign(u,{step:0,active:!0,done:!1,path:[],score:0}),o(),w()}function F(I){if(I==="hill")return S();let N=u.ends.length?`
已收集　`+u.ends.map(U=>Td[U]).join(" / "):"";s("晚风有信",`四次相遇，从 A 座的最后一排开始。听一听同学林遥说的话，你的选择会改变最后的邀请。

`+(u.done?"上次结局　"+Td[u.result]:u.active?"进度　"+(u.step+1)+" / 4　·　"+Js[u.step][1]:"故事中的人物和事件均为虚构。")+N,[...u.active?[wi("继续 · "+f.places[Js[u.step][0]].name,w),wi("暂停故事，保留进度",()=>{u.active=!1,t.nav=null,o(),x()})]:!u.done&&u.step?[wi("继续上次进度",()=>{u.active=!0,o(),w()})]:[],...u.ends.includes(2)?[wi("重温双人晚霞",b)]:[],wi(u.step?"从头重玩，保留结局":"开始故事",()=>u.step&&!u.done?s("重读故事","清除本次选择，保留所有已收集的结局。",[wi("确认重读",D),wi("返回",()=>F("story"))]):D())])}function B(I){if(t.id!=="xiaoxiang")return;bn(t,kn)<4.5&&I("special",{run:y},"情人坡 · 坐看晚霞",-1),d.visible&&!p&&bn(t,g)<4.4&&I("special",{run:_},"和林遥交谈",-2)}function V(I,N){if(t.storyText="",d.visible=!1,h.visible=t.id==="xiaoxiang"&&!t.room&&(!t.sky||bn(t,kn)<400),!h.visible||t.sky||t.lap||t.rush)return;let U=t.seated?.outdoor;if(U){if(E>=0){m+=I;let mt=t.flags["club.studio"]?[0,2,4,2,1,3,5,4,2,4,5,7,5,2,1,0]:[0,2,4,2];m>=E*.51+.48&&E<mt.length&&r("note",{index:mt[E++]})}if(!p)return;let[Q,ot,Et]=v(.45);d.position.set(Q,Ad+ka(Q,ot),ot),d.rotation.y=Et+.12*Math.sin(N*.8),t.storyText="晚风有信　·　同一片晚霞"}else{if(!u.active||u.done)return;let Q=f.places[Js[u.step][0]];if(t.storyText="晚风有信　"+(u.step+1)+" / 4　·　"+Q.name+" 找林遥　"+Math.round(bn(t,Q))+" m",bn(t,Q)>58)return;let ot=c().near(Q.x-2.07*Math.sin(Q.yaw+.34),Q.z-2.07*Math.cos(Q.yaw+.34),.29,4);if(!ot)return;g.set(ot[0],ot[2],ot[1]),d.position.copy(g),d.rotation.y=Math.atan2(g.x-t.x,g.z-t.z)}d.visible=!0,d.userData.animate({time:N,dt:I,sit:!!U,chat:t.panel==="dialog"})}return{menu:F,target:B,update:V,attach:A,stop:x,hill:kn,hillHeight:ka}}function x1(){let n,t,e=.65,i,r,s,o,a,c,l=0,f=0,u=2,d=0,h=0;function g(){if(n){n.state==="suspended"&&n.resume().catch(()=>{});return}if(!window.AudioContext)return;n=new AudioContext,t=n.createGain(),t.gain.value=e*.62,t.connect(n.destination),o=n.createBuffer(1,n.sampleRate*4,n.sampleRate);let x=o.getChannelData(0);for(let y=0;y<x.length;y++)x[y]=Math.random()*2-1;function M(y,S){let T=n.createBufferSource(),b=n.createGain(),_=n.createBiquadFilter();return T.buffer=o,T.loop=!0,b.gain.value=0,_.type=y,_.frequency.value=S,T.connect(_).connect(b).connect(t),T.start(),b}i=M("lowpass",440),r=M("highpass",690),s=n.createOscillator(),a=n.createGain(),a.gain.value=0,s.connect(a).connect(t),s.start()}function v(x,M=.22,y=.15,S=x,T=0,b="sine"){if(!n)return;let _=n.createOscillator(),w=n.createGain(),D=n.currentTime+T;_.type=b,_.frequency.value=x,_.frequency.exponentialRampToValueAtTime(S,D+M),w.gain.setValueAtTime(0,D),w.gain.linearRampToValueAtTime(y,D+Math.min(.024,M*.08)),w.gain.exponentialRampToValueAtTime(1e-4,D+M),_.connect(w).connect(t),_.start(D),_.stop(D+M+.03)}function p(x,M,y,S=0,T=0){if(!n)return;let b=n.createBufferSource(),_=n.createBiquadFilter(),w=n.createGain(),D=n.currentTime+S;if(b.buffer=o,_.type="lowpass",_.frequency.value=x,w.gain.setValueAtTime(y,D),w.gain.exponentialRampToValueAtTime(1e-4,D+M),b.connect(_).connect(w),T&&n.createStereoPanner){let F=n.createStereoPanner();F.pan.value=T,w.connect(F).connect(t)}else w.connect(t);b.start(D,Math.random()*1.21),b.stop(D+M+.04)}function m({pistol:x=!1,inside:M=!1,material:y,distance:S=0}={}){if(!n)return;let T=.93+Math.random()*.14,b=x?.79:1;if(p((x?6200:4380)*T,.104,.61,0,.12),v((x?208:142)*T,x?.155:.21,.279*b,43,0,"triangle"),p(795,.206,.49*b,.017),p(3110,.06,.137,.033,.37),v(1270*T,.065,.048,911*T,.035),p(1555,M?.197:.29,M?.181:.128,M?.042:.09,-.47),p(930,M?.286:.45,M?.137:.105,M?.073:.14,.36),M||y==="asphalt"||y==="concrete"){let D=.665+Math.random()*.061;p(6800,.059,.052,D,.59),v(2810*T,.076,.012,2490*T,D)}if(!y||y==="target")return;let _=.013+Math.min(.16,S*.003),w=1/(1+.033*Math.max(0,S));y==="water"?(p(2290,.27,.227*w,_),v(326*T,.129,.118*w,654*T,_+.051)):/metal|glass|ceramic|light/.test(y)?(p(6210,.091,.184*w,_),v(2130*T,.23,.066*w,1848*T,_),v(3380*T,.135,.032*w,3400*T,_+.022)):/plant|grass|paper|fabric|soil/.test(y)?(p(2460,.32,.147*w,_),p(3280,.159,.097*w,_+.028,-.15)):(p(1750,.173,.259*w,_),v((y==="wood"?406:296)*T,.126,.075*w,124,_,"triangle"))}function E(x,M){switch(x){case"note":{let y=[293.66,329.63,392,440,493.88,587.33,659.25,783.99][M.index];v(y,.94,.125),v(y*2,.46,.033),v(y*.5,1.14,.045);break}case"snap":p(3700,.069,.44),p(2e3,.08,.29,.083);break;case"shot":m(M);break;case"hit":v(930,.22,.14),v(1480,.31,.105,1480,.035);break;case"scan":for(let y=0;y<4;y++)v(392*[1,1.5,2,2.5][y],.8,.13,392*[1,1.5,2,2.5][y],y*.082);break;case"bell":v(987,.46,.12),v(1244,.51,.1,1244,.154);break;case"switch":p(1340,.075,.15),v(470,.168,.09,685);break;case"step":p(590,.136,.23),v(88,.064,.058,41);break;case"drink":p(920,.29,.15),v(517,.106,.05,741,.32);break;case"reload":p(4e3,.12,.22),p(3200,.17,.36,.45),p(2800,.144,.22,.87);break;default:v(627,.108,.068,565)}}function A(x,M,y){if(!n)return;let S=n.currentTime,T=!x.room&&!x.panel,b=["雷暴","雨夜"].includes(x.weather);if(x.volume!==e&&(e=x.volume,t.gain.setTargetAtTime(e*.62,S,.035)),i.gain.setTargetAtTime(T?.082+x.speed*.015:.011,S,.16),r.gain.setTargetAtTime(b?x.room?.015:x.weather==="雷暴"?.16:.096:0,S,.25),s.frequency.setTargetAtTime(66+x.speed*14,S,.05),a.gain.setTargetAtTime(x.ride?.027+x.speed*.004:0,S,.16),T&&x.weather==="雷暴"&&Math.cos(y*.813-.36)>.993&&S>h&&(h=S+4,p(133,2.4,.8),p(175,1.65,.58,.4)),S>d&&x.speed>.62&&!x.ride&&!x.jump&&!x.panel&&(E("step"),d=S+(x.speed>4?.284:.45)),S>u&&T&&!b&&x.hour<18.6&&x.hour>5.4&&(u=S+4+Math.random()*5,v(1920,.184,.021,3190),v(2792,.25,.022,1906,.195)),S>f&&!x.round){let _=[62,69,76,78,74,69,64,0,59,66,73,74,78,76,66,0,55,62,69,71,74,69,62,0,57,64,71,73,76,71,64,0],w=_[l],D=440*Math.pow(2,(w-69)/12);w&&(v(D,1.44,.032),v(2*D,.5,.006),l%8===0&&v(D*.5,3.6,.051)),f=S+.51+(l===31?3:0),l=(l+1)%_.length}}return{start:g,play:E,update:A}}var y1="csu.openworld.gta.v2";function v1(n,{toast:t,play:e}){let i={};try{i=JSON.parse(localStorage.getItem(y1)||"{}")}catch{}n.gtaMode=i.gtaMode==="gta"?"gta":"campus",n.helmet=!!i.helmet,n.wanted=0,n.wantedEscape=0,n.kmh=0,n.signalState=null,n.lawAlert="";function r(){try{localStorage.setItem(y1,JSON.stringify({gtaMode:n.gtaMode,helmet:n.helmet}))}catch{}}function s(){n.gtaMode=n.gtaMode==="gta"?"campus":"gta",n.gtaMode==="campus"?(n.wanted=0,n.wantedEscape=0,n.lawAlert="",t("已切换：校园模式（限速 25 km/h · 保安文明劝导）")):t("已切换：GTA 模式（解禁 45 km/h · Shift 加速 · 追击星级）"),e("switch"),r()}function o(){n.helmet=!n.helmet,t(n.helmet?"已佩戴安全头盔（出校上主干道可免查）":"已摘下安全头盔"),e("click"),r()}function a(u=1,d=""){if(n.gtaMode!=="gta")return;let h=n.wanted;n.wanted=Math.min(3,Math.max(0,n.wanted+u)),n.wantedEscape=18,n.wanted>h&&d&&(t(`★${n.wanted} 保卫处追击：${d}`),e("bell"))}function c(u=""){n.wanted=0,n.wantedEscape=0,n.lawAlert="",u&&t(u)}function l(u=!1){return n.gtaMode==="gta"?u?14.2:12.5:6.94}function f(u,d){return d?u?3.2:1.9:u?n.boost>0?5.6:4.8:1.9}return{toggleMode:s,toggleHelmet:o,addWanted:a,clearWanted:c,maxBikeSpeed:l,walkRate:f}}var _1=[14870768,3900150,1096065,16096779,6583435,15680580],eb={yuelu:[[280,680],[260,405],[220,200],[255,16],[52,-120],[15,28],[130,210],[235,420]],xiaoxiang:[[735,-165],[420,-88],[210,-48],[18,-108],[-110,-28],[4,126],[115,118],[350,92],[360,225],[430,-40]],lunan:[[168,-162],[100,-146],[92,-296],[154,-282],[198,-48],[12,330],[-165,60],[38,-220]]},nb=[[[-355,-438],[-262,-456],[-165,-481],[-36,-543],[36,-569],[-36,-540],[-165,-478],[-262,-453]],[[18,406],[102,498],[238,608],[398,724],[485,848],[488,844],[395,720],[235,604],[99,494]]];function ib(n){let t=new Pe,e=new Xe({color:n,roughness:.45,metalness:.18}),i=new Xe({color:1976635,roughness:.7}),r=new Xe({color:9741240,roughness:.2,metalness:.3}),s=new Ue({color:16707722}),o=new Ue({color:16007006}),a=new oe(new Ze(1.78,.62,3.85),e);a.position.y=.52,a.castShadow=!0,a.receiveShadow=!0,t.add(a);let c=new oe(new Ze(1.52,.56,1.95),r);c.position.set(0,1.05,-.15),c.castShadow=!0,t.add(c);let l=new gn(.32,.32,.22,12);l.rotateZ(Math.PI/2);for(let[f,u]of[[-.86,1.18],[.86,1.18],[-.86,-1.18],[.86,-1.18]]){let d=new oe(l,i);d.position.set(f,.32,u),t.add(d)}for(let f of[-.58,.58]){let u=new oe(new Ze(.28,.14,.08),s);u.position.set(f,.56,1.94),t.add(u);let d=new oe(new Ze(.3,.14,.08),o);d.position.set(f,.56,-1.94),t.add(d)}return t}function rb(n){let t=[],e=n.length;for(let i=0;i<e;i++){let r=n[i],s=n[(i+1)%e],o=Math.hypot(s[0]-r[0],s[1]-r[1]),a=Math.max(4,Math.ceil(o/18));for(let c=0;c<a;c++){let l=c/a;t.push([r[0]+(s[0]-r[0])*l,r[1]+(s[1]-r[1])*l])}}return t}function b1(n,t,{onCollision:e}){let i=new Pe;n.add(i);let r=[],s=!1,o=0,a=0;function c(d,h,g,v,p){let m=rb(d);for(let E=0;E<h;E++){let A=Math.floor(E/h*m.length),[x,M]=m[A],[y,S]=m[(A+1)%m.length],T=ib(_1[(E+v)%_1.length]),b=g.ground(x,M),_=b>-100?b:0,w=Math.atan2(y-x,S-M);T.position.set(x,_,M),T.rotation.y=w,i.add(T),r.push({mesh:T,path:m,idx:A,t:0,x,y:_,z:M,yaw:w,maxSpeed:p+E%3*.9,speed:5.5})}}function l(d){for(let g of r)i.remove(g.mesh);if(r=[],!d)return;let h=0;for(let[g,v]of Object.entries(eb)){let[p,,m]=on[g],E=v.map(([A,x])=>[A+p,x+m]);c(E,6,d,h,8.6),h+=2}for(let g of nb)c(g,2,d,h,10.2),h+=1;s=!0}function f(d,h){!s&&h&&l(h)}function u(d,h,g,v){if(i.visible=!g&&!t.sky,!(g||t.sky||!h||d<=0)){s||l(h),o=Math.max(0,o-d),a=Math.max(0,a-d);for(let p=0;p<r.length;p++){let m=r[p],E=Math.hypot(m.x-t.x,m.z-t.z);if(m.mesh.visible=E<420,E>520)continue;let A=m.path[m.idx],x=m.path[(m.idx+1)%m.path.length],M=x[0]-A[0],y=x[1]-A[1],S=Math.max(1,Math.hypot(M,y)),T=M/S,b=y/S,_=m.maxSpeed;for(let it=0;it<r.length;it++){if(p===it)continue;let Y=r[it],lt=Y.x-m.x,tt=Y.z-m.z,X=lt*T+tt*b,ft=Math.abs(lt*b-tt*T);X>0&&X<13&&ft<2.2&&(_=Math.min(_,X<6.5?0:m.maxSpeed*((X-6.5)/6.5)))}let w=t.x-m.x,D=t.z-m.z,F=w*T+D*b,B=Math.abs(w*b-D*T);F>.5&&F<11.5&&B<2.3&&(_=Math.min(_,F<5.2?0:_*.35));let V=_<m.speed?12:3.2;for(m.speed+=(_-m.speed)*Math.min(1,d*V),m.t+=m.speed*d/S;m.t>=1;)m.t-=1,m.idx=(m.idx+1)%m.path.length;let I=m.path[m.idx],N=m.path[(m.idx+1)%m.path.length];m.x=I[0]+(N[0]-I[0])*m.t,m.z=I[1]+(N[1]-I[1])*m.t;let U=h.ground(m.x,m.z);U>-100&&(m.y+=(U-m.y)*Math.min(1,d*10));let Q=Math.atan2(N[0]-I[0],N[1]-I[1]),ot=Math.atan2(Math.sin(Q-m.yaw),Math.cos(Q-m.yaw));m.yaw+=ot*Math.min(1,d*6),m.mesh.position.set(m.x,m.y,m.z),m.mesh.rotation.y=m.yaw;let Et=t.x-m.x,mt=t.z-m.z,G=Math.hypot(Et,mt);if(G<2.05&&G>.01){let it=2.08-G,Y=Et/G,lt=mt/G;t.x+=Y*it,t.z+=lt*it,t.ride&&(t.velocity*=-.32),a<=0&&(t.speed>2.2||m.speed>2.2)&&(a=2.2,e?.({kind:"car",speed:Math.max(t.speed,m.speed)}))}}if(v?.list&&(t.ride||t.speed>2.8))for(let p of v.list){if(!p.active)continue;let m=t.x-p.x,E=t.z-p.z,A=Math.hypot(m,E),x=t.ride?1.05:.72;if(A>.01&&A<x){let M=m/A,y=E/A,S=x-A;if(t.x+=M*S*.55,t.z+=y*S*.55,p.x-=M*S*.9,p.z-=y*S*.9,p.wait=Math.max(p.wait||0,1.8),t.ride){let T=Math.abs(t.velocity);t.velocity*=.25,o<=0&&T>3.5&&(o=2.6,e?.({kind:"pedestrian",name:p.name,speed:T}))}}}}}return{init:l,reset:f,update:u,group:i}}function sb(){let n=new Pe,t=new Xe({color:1981023,roughness:.7}),e=new Xe({color:10741301,emissive:4153874,emissiveIntensity:.35,roughness:.45}),i=new Xe({color:15843995,roughness:.75}),r=new Xe({color:988970,roughness:.5}),s=new oe(new gn(.18,.2,.85,8),t);s.position.y=.42,n.add(s);let o=new oe(new Ze(.46,.58,.28),e);o.position.y=1.12,o.castShadow=!0,n.add(o);let a=new oe(new ci(.16,12,10),i);a.position.y=1.56,n.add(a);let c=new oe(new gn(.17,.17,.1,12),r);c.position.y=1.71,n.add(c);let l=new oe(new ml(.55,.75,24),new Ue({color:15680580,side:An,transparent:!0,opacity:.75}));return l.rotation.x=-Math.PI/2,l.position.y=.06,l.visible=!1,n.add(l),n.userData.ring=l,n}function M1(n,t,e,{toast:i,play:r,save:s}){let o=new Pe;n.add(o);let a=Array.from({length:3},()=>{let m=sb();return m.visible=!1,o.add(m),{mesh:m,x:0,y:0,z:0,active:!1}}),c=0,l=0,f=0,u=0;function d(m,E){t.coins=Math.max(0,(t.coins||0)-m),s?.(),r("bell"),i(`${E}：校园卡扣款 ¥${m}（余额 ¥${t.coins}）`)}function h({kind:m,name:E,speed:A}){if(t.gtaMode==="gta")e.addWanted(m==="pedestrian"?2:1,m==="pedestrian"?`撞倒${E||"行人"}`:"撞击校内车辆"),g();else if(l<=0){l=5;let x=m==="pedestrian"?`校内碰撞${E||"行人"}，保卫处现场处置`:"校内车辆刮蹭，保卫处现场处置";d(20,x),t.lawAlert="保卫处已现场登记（¥20）"}}function g(){let m=Math.min(3,Math.max(1,t.wanted));for(let E=0;E<a.length;E++){let A=a[E];if(E<m&&!A.active){let x=t.yaw+(E-1)*.9+Math.PI;A.x=t.x-Math.sin(x)*(16+E*5),A.z=t.z-Math.cos(x)*(16+E*5),A.y=t.y,A.active=!0,A.mesh.visible=!0}}}function v(){for(let m of a)m.active=!1,m.mesh.visible=!1;c=0,t.lawAlert="",t.signalState=null}function p(m,E,A){if(A||t.sky||!E||m<=0){o.visible=!1,t.signalState=null;return}if(o.visible=!0,l=Math.max(0,l-m),u=Math.max(0,u-m),t.street){f=(f+m)%26;let x=f<14?"green":f<16?"yellow":"red",M=Math.ceil(x==="green"?14-f:x==="yellow"?16-f:26-f);if(t.signalState={color:x,left:M,street:t.street},x==="red"&&t.ride&&Math.abs(t.velocity)>4.2&&u<=0&&(u=8,t.gtaMode==="gta"?(e.addWanted(1,`${t.street}闯红灯`),g()):d(20,`${t.street}路口闯红灯`)),t.ride&&!t.helmet&&Math.abs(t.velocity)>1.2){c+=m;let y=Math.max(0,3.5-c);t.lawAlert=`校外路线交警查头盔：请按 U 戴盔（${y.toFixed(1)}s）· 抓到罚 ¥20`,c>=3.5&&l<=0&&(c=0,l=7,t.gtaMode==="gta"?(e.addWanted(1,"校外路线未戴头盔逃逸"),g()):d(20,`${t.street}未戴头盔被交警查获`))}else c=0,t.lawAlert.startsWith("校外路线交警")&&(t.lawAlert="")}else t.signalState=null,c=0,t.lawAlert.startsWith("校外路线交警")&&(t.lawAlert="");if(t.gtaMode==="gta"&&t.wanted>0){g();let x=1/0;for(let M=0;M<a.length;M++){let y=a[M];if(y.active=M<t.wanted,y.mesh.visible=y.active,!y.active)continue;let S=t.x-y.x,T=t.z-y.z,b=Math.hypot(S,T);if(x=Math.min(x,b),b>58){let _=t.yaw+Math.PI+(M-1)*.7;y.x=t.x-Math.sin(_)*34,y.z=t.z-Math.cos(_)*34}else if(b>1.35){let _=4.6+t.wanted*.75;y.x+=S/b*_*m,y.z+=T/b*_*m}if(y.y=E.ground(y.x,y.z),y.mesh.position.set(y.x,y.y,y.z),y.mesh.rotation.y=Math.atan2(S,T),y.mesh.userData.ring.visible=!0,b<1.65&&Math.abs(t.velocity)<5.5&&l<=0){l=5,d(20*t.wanted,"被保卫处保安拦停"),e.clearWanted("已接受保卫处处理，通缉解除");break}}t.wanted>0&&(x>24?(t.wantedEscape=Math.max(0,t.wantedEscape-m),t.lawAlert=`脱逃倒计时 ${Math.ceil(t.wantedEscape)}s`,t.wantedEscape<=0&&e.clearWanted("已甩脱保卫处视线，通缉解除！")):(t.wantedEscape=18,t.lawAlert=`保卫处追击中（最近 ${Math.round(x)}m）`))}else for(let x of a)x.active=!1,x.mesh.visible=!1}return{onCollision:h,update:p,reset:v}}var S1="csu.openworld.story.v2",Fo=[{ch:1,title:"岳麓初逢",campus:"yuelu",place:0,reward:15,brief:"在岳麓山南校门报到，开启三校区开放世界之旅。"},{ch:2,title:"红砖早八",campus:"yuelu",place:1,reward:18,brief:"前往红砖建筑和平楼完成第一节专业课打卡。"},{ch:3,title:"墨香书海",campus:"yuelu",place:2,reward:18,brief:"去本部图书馆查阅中南校史与课程资料。"},{ch:4,title:"荷塘午歇",campus:"yuelu",place:3,reward:20,brief:"在荷花池畔小憩，与学长敲定跨校区骑行路线。"},{ch:5,title:"南下麓山",campus:"yuelu",place:7,reward:22,brief:"按 U 戴好安全头盔，经麓山南路出口南下前往麓南。"},{ch:6,title:"半月湖风",campus:"lunan",place:0,reward:22,brief:"抵达麓南校区，打卡风景宜人的半月湖。"},{ch:7,title:"升华之约",campus:"lunan",place:3,reward:24,brief:"前往升华园给宿舍队友送去竞赛调试配件。"},{ch:8,title:"清水穿行",campus:"lunan",place:7,reward:26,brief:"从升华园南经清水路通道直奔潇湘校区。"},{ch:9,title:"九孔映月",campus:"xiaoxiang",place:1,reward:26,brief:"骑行穿过潇湘九孔桥，俯瞰新校区中轴线。"},{ch:10,title:"书山冲刺",campus:"xiaoxiang",place:2,reward:28,brief:"抵达潇湘图书馆提交项目答辩终稿。"},{ch:11,title:"一食夜宵",campus:"xiaoxiang",place:6,reward:30,brief:"直奔潇湘一食堂和队友举杯庆功。"},{ch:12,title:"湘行终章",campus:"xiaoxiang",place:5,reward:50,brief:"傍晚登上情人坡看晚霞，完成大中南三校区漫游。"}];function w1(n,{campuses:t,travel:e,toast:i,play:r,save:s}){let o=0;try{let h=JSON.parse(localStorage.getItem(S1)||"{}");Number.isInteger(h.step)&&h.step>=0&&h.step<=Fo.length&&(o=h.step)}catch{}function a(){try{localStorage.setItem(S1,JSON.stringify({step:o}))}catch{}}function c(){return o<Fo.length?Fo[o]:null}function l(h){let g=t.find(v=>v.id===h.campus);return g?{row:g,place:g.places[h.place]}:null}function f(h=o,g=!0){let v=Fo[h];if(!v)return;let p=l(v);p?.place&&(n.id===v.campus?(n.nav=p.place,i(`第 ${v.ch} 章「${v.title}」：已导航至 ${p.place.name}`),r("click")):g?(e(p.row,0,v.place),i(`已前往 ${p.row.name}，导航至 ${p.place.name}`)):i(`目标在 ${p.row.name} · ${p.place.name}，可骑车跨校或点击一键前往`))}function u(){o=0,a(),i("已重置 12 章主线剧情进度")}function d(){let h=c();if(!h||n.room||n.sky||n.id!==h.campus)return;let g=l(h);if(!g?.place)return;if(Math.hypot(n.x-g.place.x,n.z-g.place.z)<8.5)if(n.coins=(n.coins||0)+h.reward,o++,a(),s?.(),r("bell"),o>=Fo.length)n.nav=null,i(`🎉 恭喜通关全部 12 章主线剧情！奖励 ¥${h.reward}`);else{let p=Fo[o],m=l(p);p.campus===n.id&&m?.place?n.nav=m.place:n.nav=null,i(`✅ 第 ${h.ch} 章「${h.title}」完成（+¥${h.reward}）→ 下一章：${p.title}`)}}return{chapters:Fo,getStep:()=>o,current:c,guideTo:f,reset:u,update:d}}var T1="csu.openworld.life.v2",A1=[{id:"chayan",name:"茶颜悦色 · 幽兰拿铁",price:16,boost:45},{id:"bawang",name:"霸王茶姬 · 伯牙绝弦",price:18,boost:55},{id:"tangyou",name:"麓山南路糖油粑粑",price:8,boost:25},{id:"canteen",name:"校园食堂两荤一素",price:14,boost:40}],ob={yuelu:1,lunan:1,xiaoxiang:9},ab={yuelu:3,lunan:2,xiaoxiang:6};function E1(n,{campuses:t,toast:e,play:i,save:r}){let s={deliveriesDone:0,earlyDone:0};try{s={...s,...JSON.parse(localStorage.getItem(T1)||"{}")}}catch{}let o=null;function a(){try{localStorage.setItem(T1,JSON.stringify(s))}catch{}}function c(){let d=t.find(m=>m.id===n.id);if(!d)return;let h=ab[n.id]??0,g=d.places.map((m,E)=>({p:m,i:E})).filter(m=>m.i!==h&&!m.p.to),v=g[Math.floor(Math.random()*g.length)]||{p:d.places[0],i:0},p=16+Math.floor(Math.random()*13);o={kind:"delivery",campus:n.id,targetIdx:v.i,targetName:v.p.name,reward:p,label:`外卖跑腿 → ${v.p.name} (+¥${p})`},n.nav=v.p,i("click"),e(`已接单：送往 ${d.name} · ${v.p.name}，送达奖励 ¥${p}`)}function l(){let d=t.find(v=>v.id===n.id);if(!d)return;let h=ob[n.id]??0,g=d.places[h];g&&(o={kind:"early",campus:n.id,targetIdx:h,targetName:g.name,reward:15,label:`早八签到 → ${g.name} (+¥15)`},n.nav=g,i("click"),e(`早八签到开启：请火速赶往 ${g.name}！`))}function f(d){let h=A1.find(g=>g.id===d);if(h){if((n.coins||0)<h.price){e(`校园卡余额不足（需 ¥${h.price}，可接外卖或跑主线赚取）`);return}n.coins-=h.price,n.boost=Math.max(n.boost||0,h.boost),r?.(),i("bell"),e(`已消费 ${h.name}（-¥${h.price}），获得活力加速 ${h.boost}s！`)}}function u(){if(!o||n.room||n.sky||n.id!==o.campus)return;let h=t.find(g=>g.id===o.campus)?.places[o.targetIdx];if(h&&Math.hypot(n.x-h.x,n.z-h.z)<8){n.coins=(n.coins||0)+o.reward,o.kind==="delivery"?s.deliveriesDone++:s.earlyDone++;let g=o;o=null,n.nav=null,a(),r?.(),i("bell"),e(`✅ ${g.kind==="delivery"?"外卖送达":"早八签到成功"}（${g.targetName}），校园卡 +¥${g.reward}`)}}return{shops:A1,getOrder:()=>o,getStats:()=>s,startDelivery:c,startEarlyClass:l,buyShop:f,update:u}}var lb=`
#csu-gta-bar {
  position: fixed; top: 14px; left: 50%; transform: translateX(-50%); z-index: 42;
  display: flex; align-items: center; gap: 4px; padding: 4px 7px;
  border-radius: 999px; background: rgba(12, 32, 43, 0.80);
  border: 1px solid rgba(137, 240, 203, 0.24); backdrop-filter: blur(14px);
  color: #e6f6f2; font: 600 11.5px/1 "Microsoft YaHei UI", system-ui, sans-serif;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28); pointer-events: auto;
  max-width: calc(100vw - 24px); flex-wrap: nowrap; justify-content: center;
}
#csu-gta-bar.is-hidden,
.cg-wanted[hidden],
.cg-signal[hidden],
.cg-campus-route[hidden],
#csu-gta-alert[hidden] { display: none !important; }
.cg-pill {
  display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 8px;
  border-radius: 999px; border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.06); color: #e6f6f2; cursor: pointer;
  font: inherit; transition: background .15s, border-color .15s, transform .12s;
  white-space: nowrap;
}
.cg-pill:hover { background: rgba(137, 240, 203, 0.16); border-color: rgba(137, 240, 203, 0.45); transform: translateY(-1px); }
.cg-pill kbd {
  font: 700 10px/1 Consolas, monospace; padding: 2px 4px; border-radius: 4px;
  background: rgba(255,255,255,0.12); color: #89f0cb;
}
.cg-pill.is-gta { background: rgba(244, 63, 94, 0.24); border-color: rgba(251, 113, 133, 0.65); color: #fecdd3; }
.cg-pill.is-gta kbd { background: rgba(244, 63, 94, 0.4); color: #fff; }
.cg-pill.is-helmet-on { border-color: rgba(52, 211, 153, 0.55); color: #a7f3d0; }
.cg-pill.is-warn { background: rgba(239, 68, 68, 0.32); border-color: #f87171; color: #fff; }
.cg-pill.is-route { border-color: rgba(56, 189, 248, 0.48); background: rgba(14, 165, 233, 0.16); color: #e0f2fe; }
.cg-speed { font: 800 12px/1 Consolas, monospace; color: #89f0cb; padding: 0 5px; min-width: 54px; text-align: center; white-space: nowrap; flex-shrink: 0; }
.cg-wanted {
  display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 9px;
  border-radius: 999px; background: rgba(220, 38, 38, 0.85); color: #fef08a; font-weight: 800;
  white-space: nowrap; flex-shrink: 0;
}
.cg-signal {
  display: inline-flex; align-items: center; gap: 5px; height: 26px; padding: 0 9px;
  border-radius: 999px; background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(255,255,255,0.2);
  white-space: nowrap; flex-shrink: 0;
}
.cg-campus-route {
  display: inline-flex; align-items: center; gap: 5px; height: 26px; padding: 0 9px;
  border-radius: 999px; background: rgba(6, 95, 70, 0.85); border: 1px solid rgba(110, 231, 183, 0.55); color: #d1fae5;
  white-space: nowrap; flex-shrink: 0;
}
.cg-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
.cg-dot.green { background: #22c55e; box-shadow: 0 0 8px #22c55e; }
.cg-dot.yellow { background: #eab308; box-shadow: 0 0 8px #eab308; }
.cg-dot.red { background: #ef4444; box-shadow: 0 0 8px #ef4444; }
#csu-gta-alert {
  position: fixed; top: 58px; left: 50%; transform: translateX(-50%); z-index: 41;
  padding: 6px 14px; border-radius: 999px; background: rgba(185, 28, 28, 0.90);
  color: #fff; font: 700 12.5px/1.3 "Microsoft YaHei UI", sans-serif;
  box-shadow: 0 6px 18px rgba(0,0,0,0.3); pointer-events: none;
}
#csu-gta-modal {
  position: fixed; inset: 0; z-index: 90; display: grid; place-items: center;
  background: rgba(6, 16, 22, 0.62); backdrop-filter: blur(8px);
}
#csu-gta-modal[hidden] { display: none; }
.cg-card {
  width: min(680px, calc(100vw - 28px)); max-height: min(84vh, 720px);
  display: flex; flex-direction: column; border-radius: 18px; overflow: hidden;
  background: #0d222d; border: 1px solid rgba(137, 240, 203, 0.25);
  color: #e6f6f2; box-shadow: 0 28px 64px rgba(0, 0, 0, 0.55);
}
.cg-card-head {
  display: flex; align-items: center; justify-content: space-between; padding: 15px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}
.cg-card-head h3 { margin: 0; font-size: 16px; font-weight: 800; color: #fff; }
.cg-card-body { padding: 14px 20px 18px; overflow-y: auto; display: grid; gap: 10px; }
.cg-row {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px 14px; border-radius: 12px; background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.09);
}
.cg-row.is-active { border-color: rgba(137, 240, 203, 0.65); background: rgba(137, 240, 203, 0.11); }
.cg-row.is-done { opacity: 0.58; }
.cg-row-info { display: grid; gap: 4px; min-width: 0; }
.cg-row-info strong { font-size: 13.5px; color: #fff; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.cg-row-info span { font-size: 12px; color: #9cc4be; line-height: 1.45; }
.cg-tag { font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 999px; }
.cg-tag.is-safe { background: rgba(16, 185, 129, 0.22); color: #6ee7b7; border: 1px solid rgba(110, 231, 183, 0.45); }
.cg-tag.is-cop { background: rgba(245, 158, 11, 0.22); color: #fde68a; border: 1px solid rgba(251, 191, 36, 0.5); }
.cg-actions { display: flex; gap: 6px; flex-shrink: 0; flex-wrap: wrap; justify-content: flex-end; }
.cg-btn {
  height: 30px; padding: 0 11px; border-radius: 8px; border: 0; cursor: pointer;
  background: #89f0cb; color: #09202b; font: 700 12px/1 "Microsoft YaHei UI", sans-serif;
  white-space: nowrap; flex-shrink: 0;
}
.cg-btn.is-ghost { background: rgba(255,255,255,0.1); color: #e6f6f2; }
.cg-btn:hover { filter: brightness(1.08); }
@media (max-width: 1480px) {
  #csu-gta-bar { top: 96px; }
  #csu-gta-alert { top: 138px; }
}
`,Ir=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),C1=[{id:"campus_inner",title:"校内路线 · 麓南 ⇄ 潇湘",tag:"校内不查头盔",safe:!0,desc:"升华公寓南门直行过斑马线与保安亭 → 问渠长廊 / 副体育场 / 室内体育馆 / 鸟巢体育场 → 外语楼 → A/B/C/D座。限速 25，绝不查头盔！",fromA:{campus:"lunan",label:"从麓南升华南门出发",destCampus:"xiaoxiang",destPlace:9},fromB:{campus:"xiaoxiang",label:"从潇湘问渠北口出发",destCampus:"lunan",destPlace:3}},{id:"qingshui_outer",title:"校外路线 · 清水路 / 后湖小区 ⇄ 北二门（A座）",tag:"交警查头盔 · 罚¥20",safe:!1,desc:"升华公寓南门左拐清水路 → 升华蓝色天桥 → 后湖国际艺术园 & 后湖小区（中南最大食堂）→ 靳江路红绿灯与交警执勤 → 潇湘北二门直冲 A 座与图书馆！",fromA:{campus:"lunan",label:"从麓南清水路口出发",destCampus:"xiaoxiang",destPlace:9},fromB:{campus:"xiaoxiang",label:"从潇湘北二门出发",destCampus:"lunan",destPlace:3}},{id:"lushannan",title:"麓山南路 · 岳麓山 ⇄ 麓南",tag:"交警查头盔 · 红绿灯",safe:!1,desc:"岳麓山校区南校门 ⇄ 麓山南路市政主干道（含红绿灯与交警查头盔）⇄ 麓南校区楚怡路北口。",fromA:{campus:"yuelu",label:"从岳麓山南校门出发",destCampus:"lunan",destPlace:0},fromB:{campus:"lunan",label:"从麓南楚怡路出发",destCampus:"yuelu",destPlace:1}}];function R1(n,{gta:t,story:e,life:i,links:r,campuses:s,travel:o,ride:a,release:c,toast:l}){let f=document.createElement("style");f.textContent=lb,document.head.appendChild(f);let u=document.createElement("div");u.id="csu-gta-bar",u.innerHTML=`
    <button type="button" class="cg-pill" data-cg="mode"><kbd>Z</kbd><span data-cg-mode>校园 25</span></button>
    <span class="cg-speed" data-cg-speed>0 km/h</span>
    <button type="button" class="cg-pill" data-cg="helmet"><kbd>U</kbd><span data-cg-helmet>头盔:关</span></button>
    <button type="button" class="cg-pill is-route" data-cg="routes"><kbd>Y</kbd><span>跨校</span></button>
    <button type="button" class="cg-pill" data-cg="story"><kbd>O</kbd><span data-cg-story>剧情 1/12</span></button>
    <button type="button" class="cg-pill" data-cg="life"><kbd>I</kbd><span data-cg-life>¥55 日常</span></button>
    <span class="cg-wanted" data-cg-wanted hidden></span>
    <span class="cg-campus-route" data-cg-campus-route hidden></span>
    <span class="cg-signal" data-cg-signal hidden></span>
  `,document.body.appendChild(u);let d=document.createElement("div");d.id="csu-gta-alert",d.hidden=!0,document.body.appendChild(d);let h=document.createElement("div");h.id="csu-gta-modal",h.hidden=!0,h.innerHTML='<div class="cg-card"><div class="cg-card-head"><h3 data-cg-title></h3><button type="button" class="cg-btn is-ghost" data-cg-close>关闭 Esc</button></div><div class="cg-card-body" data-cg-body></div></div>',document.body.appendChild(h);let g="";function v(){g="",h.hidden=!0}function p(V,I){let N=s?.find(Q=>Q.id===V);if(!N)return{row:null,idx:-1};let U=N.places.findIndex(Q=>Q.routeId===I);return{row:N,idx:U}}function m(V,I,N){let U=C1.find(G=>G.id===V);if(!U)return;let Q=I==="B"?U.fromB:U.fromA,{row:ot,idx:Et}=p(Q.campus,V),mt=s?.find(G=>G.id===Q.destCampus);!ot||Et<0||!mt||(v(),N?o(ot,Et).then(()=>{r?.navigate(mt,Q.destPlace,V),l?.(`已直达「${ot.places[Et].name}」，按 G 叫车沿前方道路即可无缝跨校！`)}):n.id===ot.id?r?.navigate(mt,Q.destPlace,V):r?.navigate(ot,Et,V))}function E(){if(!g)return;let V=h.querySelector("[data-cg-title]"),I=h.querySelector("[data-cg-body]");if(g==="routes"){V.textContent=`三校区跨校路线 · 当前在「${n.campus}」`;let N=n.helmet?"✅ 已佩戴安全头盔，可畅行校内路线与校外清水路 / 麓山南路":"⚠ 当前未戴头盔：走「校内路线」不查头盔；走「校外路线 / 麓山南路」请先按 U 戴头盔（抓到罚 ¥20）";I.innerHTML=`
        <div class="cg-row is-active">
          <div class="cg-row-info">
            <strong>无缝步行 / 骑车跨校区说明</strong>
            <span>${Ir(N)}<br>沿任意跨校路线向前通过校界即可无缝进入相邻校区（保留车速、天气与视角，无需读条）。</span>
          </div>
          ${n.helmet?"":'<button type="button" class="cg-btn" data-cg-wear-helmet>立即戴盔 (U)</button>'}
        </div>
        ${C1.map(U=>{let Q=n.id===U.fromA.campus,ot=n.id===U.fromB.campus;return`<div class="cg-row${Q||ot?" is-active":""}">
            <div class="cg-row-info">
              <strong>${Ir(U.title)} <span class="cg-tag ${U.safe?"is-safe":"is-cop"}">${Ir(U.tag)}</span></strong>
              <span>${Ir(U.desc)}</span>
            </div>
            <div class="cg-actions">
              ${Q?`<button type="button" class="cg-btn" data-cg-route-nav="${U.id}:A">导航去入口</button>`:""}
              ${ot?`<button type="button" class="cg-btn" data-cg-route-nav="${U.id}:B">导航去入口</button>`:""}
              <button type="button" class="cg-btn ${Q||ot?"is-ghost":""}" data-cg-route-go="${U.id}:A">${Ir(U.fromA.label)}</button>
              <button type="button" class="cg-btn is-ghost" data-cg-route-go="${U.id}:B">${Ir(U.fromB.label)}</button>
            </div>
          </div>`}).join("")}
      `}else if(g==="story"){let N=e.getStep();V.textContent=`12 章三校区主线剧情（${Math.min(N,12)}/12）`,I.innerHTML=e.chapters.map((U,Q)=>{let ot=Q<N,Et=Q===N,mt={yuelu:"岳麓山",lunan:"麓南",xiaoxiang:"潇湘"}[U.campus];return`<div class="cg-row${Et?" is-active":""}${ot?" is-done":""}">
          <div class="cg-row-info">
            <strong>第 ${U.ch} 章 · ${Ir(U.title)}（${mt} · +¥${U.reward}）</strong>
            <span>${Ir(U.brief)}</span>
          </div>
          ${ot?'<span class="cg-btn is-ghost">已完成</span>':`<button type="button" class="cg-btn" data-cg-go-story="${Q}">${Et?"前往导航":"直达"}</button>`}
        </div>`}).join("")+'<div style="display:flex;justify-content:flex-end;margin-top:4px"><button type="button" class="cg-btn is-ghost" data-cg-reset-story>重置进度</button></div>'}else if(g==="life"){let N=i.getOrder(),U=i.getStats();V.textContent=`校园日常与钱包（余额 ¥${n.coins||0}）`,I.innerHTML=`
        <div class="cg-row is-active">
          <div class="cg-row-info">
            <strong>${N?Ir(N.label):"外卖跑腿 · 校园勤工俭学"}</strong>
            <span>累计完成外卖 ${U.deliveriesDone} 单 · 早八签到 ${U.earlyDone} 次</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="cg-btn" data-cg-delivery>接外卖单</button>
            <button type="button" class="cg-btn is-ghost" data-cg-early>早八签到</button>
          </div>
        </div>
        ${i.shops.map(Q=>`<div class="cg-row">
          <div class="cg-row-info">
            <strong>${Ir(Q.name)}</strong>
            <span>¥${Q.price} · 活力加速 ${Q.boost}s</span>
          </div>
          <button type="button" class="cg-btn" data-cg-buy="${Ir(Q.id)}">购买 ¥${Q.price}</button>
        </div>`).join("")}
      `}}function A(V){if(g===V){v();return}c?.(),g=V,h.hidden=!1,E()}u.addEventListener("click",V=>{let I=V.target.closest("[data-cg]");if(!I)return;let N=I.dataset.cg;N==="mode"?t.toggleMode():N==="helmet"?t.toggleHelmet():N==="routes"?A("routes"):N==="story"?A("story"):N==="life"&&A("life")}),h.addEventListener("click",V=>{if(V.target===h||V.target.closest("[data-cg-close]")){v();return}if(V.target.closest("[data-cg-wear-helmet]")){n.helmet||t.toggleHelmet(),E();return}let I=V.target.closest("[data-cg-route-nav]");if(I){let[ot,Et]=I.dataset.cgRouteNav.split(":");m(ot,Et,!1);return}let N=V.target.closest("[data-cg-route-go]");if(N){let[ot,Et]=N.dataset.cgRouteGo.split(":");m(ot,Et,!0);return}let U=V.target.closest("[data-cg-go-story]");if(U){e.guideTo(Number(U.dataset.cgGoStory),!0),v();return}if(V.target.closest("[data-cg-reset-story]")){e.reset(),E();return}if(V.target.closest("[data-cg-delivery]")){i.startDelivery(),v();return}if(V.target.closest("[data-cg-early]")){i.startEarlyClass(),v();return}let Q=V.target.closest("[data-cg-buy]");Q&&(i.buyShop(Q.dataset.cgBuy),E())});let x=u.querySelector('[data-cg="mode"]'),M=u.querySelector("[data-cg-mode]"),y=u.querySelector("[data-cg-speed]"),S=u.querySelector('[data-cg="helmet"]'),T=u.querySelector("[data-cg-helmet]"),b=u.querySelector("[data-cg-story]"),_=u.querySelector("[data-cg-life]"),w=u.querySelector("[data-cg-wanted]"),D=u.querySelector("[data-cg-campus-route]"),F=u.querySelector("[data-cg-signal]");function B(){u.classList.toggle("is-hidden",!n.visible||!!n.panel);let V=n.gtaMode==="gta";x.classList.toggle("is-gta",V),M.textContent=V?"GTA 45":"校园 25",y.textContent=`${Math.round(n.kmh||0)} km/h`,S.classList.toggle("is-helmet-on",!!n.helmet),S.classList.toggle("is-warn",!!(n.street&&n.ride&&!n.helmet)),T.textContent=n.helmet?"头盔:开":"头盔:关";let I=e.getStep();if(b.textContent=I>=12?"剧情通关":`剧情 ${I+1}/12`,_.textContent=`¥${n.coins||0} 日常`,n.wanted>0?(w.hidden=!1,w.textContent="★".repeat(n.wanted)):w.hidden=!0,n.campusRouteText&&!n.street?(D.hidden=!1,D.textContent="校内 · 免盔"):D.hidden=!0,n.signalState){F.hidden=!1;let N={green:"绿灯",yellow:"黄灯",red:"红灯"}[n.signalState.color]||"信号";F.innerHTML=`<i class="cg-dot ${n.signalState.color}"></i><span>${N} ${n.signalState.left}s</span>`}else F.hidden=!0;n.lawAlert&&n.visible&&!n.panel?(d.hidden=!1,d.textContent=n.lawAlert):d.hidden=!0}return{openModal:A,closeModal:v,isOpen:()=>!!g,update:B}}var Dr=document.getElementById("game"),Pr=Math.sin,fr=Math.cos,Th=sn.clamp,dr=new Ju({canvas:Dr,antialias:!0,powerPreference:"high-performance",alpha:!1});dr.outputColorSpace=Tn;dr.toneMapping=uu;dr.shadowMap.enabled=!0;dr.shadowMap.type=nu;var ri=new ll,nn=new Bn(66,innerWidth/innerHeight,.035,2800);ri.background=new ae(11388635);ri.add(nn);var Bo=rm(ri,dr,nn),Fa=x1(),Ms=Or(0),Oo=$m(),Gr=Zm(ri);ri.add(Ms);nn.add(Oo);var Oa=new Set,D1={晴日:15.75,晚霞:18.09,雨夜:21.2,飘雪:13.05,极光:22.25,雷暴:17.38},U1="xiangxing.save.1",cb=["流畅","均衡","精致"],R={campuses:Vn,campus:"岳麓山校区",id:"yuelu",place:"南校门",speed:0,x:0,y:0,z:0,yaw:0,pitch:0,jump:0,vy:0,turn:0,ride:!1,first:!0,vehicle:null,drive:0,velocity:0,room:"",prompt:"",panel:"",nearest:null,objective:"",challenge:"",focus:null,locked:!1,flashlight:!1,volume:.59,weather:"晴日",hour:16.47,quality:"均衡",fps:0,boost:0,ammo:0,reserve:0,drink:0,reload:0,kick:0,item:0,aim:0,coins:55,stamps:0,total:Vn.reduce((n,t)=>n+t.places.length,0),drinks:[],flags:{},best:0,quest:null,round:null,nav:null,visible:!0,cycle:!1},je=null,Oe=null,Oi=Vn[0],Ur=!0,Ah=null,k1=!1,jl=!1,tc=!1,I1=.59,zo=!1,Dd=0,Vo={};try{Vo=JSON.parse(localStorage.getItem(U1)||"{}");for(let n of["coins","flags","volume","best","quality","quest","drinks","hour","weather","first","cycle"])Vo[n]!=null&&(R[n]=Vo[n]);for(let n of Vn)n.places.forEach((t,e)=>{t.collected=!!Vo.stamps?.includes(n.id+e),t.collected&&R.stamps++})}catch{}function Vi(){let n={id:R.id,index:Dd,stamps:[]};for(let t of["coins","flags","volume","best","quality","quest","drinks","hour","weather","first","cycle"])n[t]=R[t];for(let t of Vn)t.places.forEach((e,i)=>{e.collected&&n.stamps.push(t.id+i)});try{localStorage.setItem(U1,JSON.stringify(n))}catch{}}var Ti=am(Go);document.getElementById("init").style.display="none";var Mn=n=>Ti.toast(n),Ln=(...n)=>Fa.play(...n),wh=49,Sh=0,Ud=()=>vm(nn,Oe?.group||je.root,new $(R.x,mr+(R.seated?1.17:1.64)+R.jump,R.z)),zi=Qm(R,{open:Ho,toast:Mn,play:Ln,save:Vi,travel:pr,enter:zd,leave:Wo,seat:Vd,stop:nc,ride:za,still:B1,interact:()=>R.rush?Lr.interact():zi.action(),camera:nn,scene:ri,hero:Ms,hands:Oo,trace:Ud,inside:()=>Oe}),Eh=e1(ri,R,{play:Ln,toast:Mn,save:Vi,stop:nc,ride:za,dialog:Ho}),Vr=u1({s:R,camera:nn,scene:ri,canvas:Dr,keys:Oa,zone:()=>je,command:Go,land:()=>{let n=je.campusAt(R.x,R.z);Oi=Vn.find(t=>t.id===n)||Vn[0],R.id=Oi.id,R.campus=Oi.name,R.nearest=Ll.reduce((t,e)=>bn(R,t)<bn(R,e)?t:e),Dd=Math.max(0,Oi.places.indexOf(R.nearest)),mr=R.y,Gr.reset(R,je),eo(),Ti.visible(R.visible),Vi()}}),Lr=m1(ri,R,{play:Ln,toast:Mn,dialog:Ho,save:Vi,ride:za,stop:nc,crowd:Gr,travel:pr,zone:()=>je,ground:n=>mr=n}),Ss=g1(ri,R,{play:Ln,toast:Mn,dialog:Ho,save:Vi,travel:pr,seat:Vd,zone:()=>je,ground:n=>mr=n}),Hr=Z0(ri,R,{toast:Mn}),to=v1(R,{toast:Mn,play:Ln}),Ch=M1(ri,R,to,{toast:Mn,play:Ln,save:Vi}),kd=b1(ri,R,{onCollision:n=>Ch.onCollision(n)}),Nd=w1(R,{campuses:Vn,travel:pr,toast:Mn,play:Ln,save:Vi}),Fd=E1(R,{campuses:Vn,toast:Mn,play:Ln,save:Vi}),zr=R1(R,{gta:to,story:Nd,life:Fd,links:Hr,campuses:Vn,travel:pr,ride:za,release:ec,toast:Mn});function N1(){if(R.sky){Vr.land();return}R.panel&&Ba(),Oe&&Wo(),R.ride&&nc(),R.seated&&Vd(null),ec(),Rh(),Hr.clear(),R.nav=null,Ti.visible(!0),Vr.start()}function ub(n){if(R.panel&&Ba(),n==="sky")return N1();if(R.sky&&Vr.land(),n==="charge"||n==="traffic")return Lr.ask(n);let t=Vn.find(e=>e.id==="xiaoxiang");if(n==="music")return pr(t,3).then(()=>{!Ur&&R.id===t.id&&zd(t.places[3])});if(n==="labs"){Ho("开放日","走近建筑按 E 进入，X 可随时返回校园。",[9,10,11,12,13,15].map(e=>({label:t.places[e].name+"　·　"+xs[t.places[e].type],run:()=>pr(t,e)})));return}if(n==="route"){Ho("三校骑行（校内 / 校外双线）",`选择跨校路线，将导航标放到对应出口。按 G 叫车，沿指路龙门架即可无缝跨过校界。

· 校内路线（问渠/体育场）：限速 25，不查头盔
· 校外路线（清水路/后湖、麓山南路）：有红绿灯与交警查头盔（按 U 戴盔）`,Vn.flatMap(e=>e.places.flatMap((i,r)=>i.to?[{label:e.name+"　→　"+i.name.slice(1),run:()=>{let s=Vn.find(c=>c.id===i.to),o=s.id==="lunan"?0:s.id==="xiaoxiang"?9:1,a=()=>{Hr.navigate(s,o,i.routeId)};R.id===e.id?(Oe&&Wo(),a()):pr(e,r).then(a)}}]:[])));return}Ss.menu(n)}var Bd=()=>Math.max(0,cb.indexOf(R.quality)),Qs=1,Od=!0;function Jl(){Od=!0}function hb(){Od=!1;let n=Bd(),t=[1180,1680,2560][n],e=Math.min(devicePixelRatio,t/innerWidth,Math.sqrt(t*t*9/(16*innerWidth*innerHeight)));dr.setDrawingBufferSize(innerWidth,innerHeight,Math.max(.32,e*Qs)),nn.aspect=innerWidth/innerHeight,nn.updateProjectionMatrix()}addEventListener("resize",Jl);Jl();function eo(){jl=tc=!1,Oa.clear()}function ec(){eo(),document.pointerLockElement===Dr&&document.exitPointerLock()}function Ba(){R.panel="",R.talk=null,R.storyDialog=null,Ti.close(),eo(),Dr.focus({preventScroll:!0})}function Id(n){if(R.panel===n)return Ba();ec(),R.storyDialog=null,R.panel=n,Ti.open(n,n==="map"&&Oe?{...R,...Ah}:R),Ln("click")}function Ho(n,t,e){ec(),R.panel="dialog",Ti.dialog(n,t,e)}function Go(n,t){if(!Ur){if(Fa.start(),n==="close"){Ba();return}if(n==="panel"){Id(t);return}if(n==="playmenu"||n==="play"||n==="sky"){if(R.rush)return Mn("按 X 结束当前挑战后切换");n==="playmenu"?Id("games"):n==="sky"?N1():ub(t);return}if(R.rush&&["teleport","nav","item","interact"].includes(n)){n==="interact"?Lr.interact():Mn("按 X 结束挑战后再操作");return}if(!(R.sky&&["item","interact","view"].includes(n))){if(n==="teleport"||n==="nav"){let e=Vn.find(i=>i.id===t.campus);if(!e?.places[t.index])return;if(Ba(),Hr.clear(),n==="teleport"){let i=R.sky;pr(e,t.index).then(()=>{i&&!Ur&&!R.room&&R.id===e.id&&(Ti.visible(!0),Vr.start())})}else R.id!==t.campus?(R.sky&&Vr.land(),Oe&&Wo(),Hr.navigate(e,t.index)||pr(e,0,t.index)):(R.sky&&Vr.land(),Oe&&Wo(),R.nav=e.places[t.index],Mn("导航至 "+R.nav.name));return}if(n==="interact"){R.lap||(Ih(),zi.action());return}if(n==="item"){zi.choose(t);return}n==="mute"&&(R.volume>.001?(I1=R.volume,R.volume=0):R.volume=I1),n==="volume"&&(R.volume=Th(t,0,1)),n==="hour"&&(R.hour=t),n==="cycle"&&(R.cycle=!!t,Ln("switch")),n==="quality"&&(R.quality=t,Qs=1,Jl()),n==="view"&&(R.first=!R.first,Ln("click")),n==="weather"&&(R.weather=t,R.hour=D1[t],Ln("switch")),n==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Mn("请使用 F11 全屏"))),Vi(),Ti.update(R)}}}function Rh(){R.rush&&Lr.cancel(!0),Ss.stop(),zi.clearFX(),R.scan=null,Sh=0,zo=!1,R.shutter=0,R.lap&&Eh.cancel(!0),Object.assign(R,{speed:0,turn:0,jump:0,vy:0,velocity:0,ride:!1,seated:null,vehicle:null,round:null,item:0,challenge:"",kick:0,aim:0,talk:null,target:null}),eo()}function F1(){Oe&&(ri.remove(Oe.group),Oe.dispose(),Oe=null,R.room="",je.root.visible=!0)}var Pd=()=>new Promise(n=>requestAnimationFrame(n));async function fb(n,t){Ur=!0,ec(),Ti.loading("中南大学三校区无缝开放大世界",.02),await Pd();try{je=await tm(Bo.material,Hr,(e,i)=>Ti.loading(i||"中南大学三校区无缝开放大世界",e)),je.setHillProvider(Ss.hillHeight),ri.add(je.root),kd.init(je),await pr(n,t,-1,!0),Ti.loading("",0),Ur=!1}catch(e){console.error(e),Ti.loading("读取三校区数据失败，请检查 runtime/data 目录",0),showError(e.message)}}async function pr(n,t,e=-1,i=!1){if(!n||!n.places[t]||!je)return;R.sky&&(Vr.cancel(),Ti.visible(R.visible)),Hr.clear(),F1(),Rh();let r=n.places[t];Oi=n,Dd=t,Object.assign(R,{id:n.id,campus:n.name,place:r.name,x:r.x,z:r.z,y:je.ground(r.x,r.z),pitch:r.pitch,yaw:r.yaw,nearest:r,nav:n.places[e]||null,focus:null}),mr=R.y,Gr.reset(R,je),Ch.reset(),i&&(await Pd(),Gd(.016,!0),await Pd()),Ln("bell"),Vi(),Mn(e>=0?R.nav?"导航至 "+R.nav.name:"已到达 "+r.name:xs[r.type]?"已直达 "+n.name+" · "+r.name+"（按 E 进入"+xs[r.type]+"）":"已无缝抵达 "+n.name+" · "+r.name+"　·　G 叫车 · M 大地图 · Y 跨校路线")}function za(n=null){if(Oe||R.seated||R.jump>.15)return Mn("请先回到室外平地");if(R.ride){nc();return}let t=Gr.mount(R,je,n);Ln("bell"),R.ride&&(R.pitch=-.065,t?(R.gtaMode==="gta"&&to.addWanted(1,"强行征用路过电瓶车"),Mn("已抢到电瓶车　·　"+t.name+" 正朝你喊话")):Mn("W 加速　S 倒车　A/D 转向　空格刹车　Z 切换 25/45km/h　U 头盔　E 下车"))}function nc(){Gr.stop(R,je),Ln("switch"),Mn("车辆已停放　·　靠近按 E 可继续骑行")}function zd(n){R.ride||Oe||R.lap||!xs[n.type]||(Ah={x:R.x,z:R.z,y:R.y,yaw:R.yaw,pitch:R.pitch},Oe=R.id==="xiaoxiang"&&n.type==="library"?um(Oi.name):Sm(n.type,Oi.name,{s:R,dialog:Ho,play:Ln,save:Vi,toast:Mn}),je.root.visible=!1,ri.add(Oe.group),Rh(),R.room=n.type,[R.x,R.z,R.yaw]=Oe.spawn,R.y=0,R.pitch=R.room==="range"?-.003:-.04,R.place=xs[R.room],mr=0,R.room==="range"&&zi.choose(2),Ln("switch"),Mn(R.room==="range"?"按 E 开始计分　·　2 / 3 切换器材　·　X 离开":"沿房间走动，靠近设施按 E　·　X 返回校园"))}function Wo(){Oe&&(F1(),Rh(),Object.assign(R,Ah),mr=R.y,R.place=R.nearest.name,Ln("switch"))}function Vd(n){n?(R.seated={x:R.x,y:R.y,z:R.z,yaw:R.yaw,pitch:R.pitch},[R.x,R.z,R.yaw]=n,R.pitch=-.08,R.jump=R.vy=R.speed=0):R.seated&&(Object.assign(R,R.seated),R.seated=null,mr=R.y,Ss.stop())}function B1(){zo=!0}function P1(){let n=document.createElement("a");n.download="湘行_"+R.campus+"_"+R.place+"_"+Date.now()+".png",n.href=Dr.toDataURL("image/png"),document.body.appendChild(n),n.click(),n.remove(),R.shutter=1,zo=!1}function Ql(n,t,e=.224){if(Oe){let[r,s,o,a]=Oe.bounds;if(n<r||n>s||t<o||t>a)return!1;for(let[c,l,f,u]of Oe.boxes)if(n>c-e&&n<l+e&&t>f-e&&t<u+e)return!1;return!0}let i=r=>Math.abs(r-R.y)<.455+Math.min(.29,R.jump*.53);return i(je.ground(n,t))&&i(je.ground(n+e,t))&&i(je.ground(n-e,t))&&i(je.ground(n,t+e))&&i(je.ground(n,t-e))}var bs=(...n)=>n.some(t=>Oa.has(t)),Kl=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),db=n=>Math.atan2(Pr(n),fr(n)),mr=0,O1=0;function pb(n){if(R.seated||R.lap?.elapsed<0)return;let t=(bs("KeyW","ArrowUp")?1:0)-(bs("KeyS","ArrowDown")?1:0),e=(bs("KeyD","ArrowRight")?1:0)-(bs("KeyA","ArrowLeft")?1:0),i=0,r=0;if(R.turn=Kl(R.turn,e,8,n),R.ride){let l=to.maxBikeSpeed(bs("ShiftLeft","ShiftRight"));R.velocity=Kl(R.velocity,bs("Space")?0:t*(t>0?l:4.1),bs("Space")?10:t?1.55:2.15,n);let f=R.turn*(R.velocity<-.1?1:-1)*n*(1.37+.78/(1+Math.abs(R.velocity)));R.yaw+=f,R.drive=R.yaw,i=-Pr(R.drive)*R.velocity,r=-fr(R.drive)*R.velocity}else{let l=bs("ShiftLeft","ShiftRight"),f=to.walkRate(l,Oe),u=(tc?.52:1)*f/Math.max(1,Math.hypot(t,e));i=(-Pr(R.yaw)*t+fr(R.yaw)*e)*u,r=(-fr(R.yaw)*t-Pr(R.yaw)*e)*u,R.vy-=16.3*n,R.jump+=R.vy*n,R.jump<0&&(R.jump=R.vy=0)}let s=Math.max(1,Math.ceil(Math.hypot(i,r)*n/.165)),o=R.x,a=R.z;for(let l=0;l<s;l++){let f=R.x+i*n/s,u=R.z+r*n/s;(!R.rush||Lr.pass(f,R.z))&&Ql(f,R.z,R.ride?.31:.209)&&(R.x=f),(!R.rush||Lr.pass(R.x,u))&&Ql(R.x,u,R.ride?.31:.209)&&(R.z=u),R.y=Oe?0:je.ground(R.x,R.z)}let c=Math.hypot(R.x-o,R.z-a);R.ride&&c<Math.abs(R.velocity)*n*.38&&(R.velocity*=.62),R.speed=Kl(R.speed,c/Math.max(.001,n),17,n),R.kmh=(R.ride?Math.abs(R.velocity):R.speed)*3.6,O1+=n*R.speed*2.85,mr=Kl(mr,R.y,18,n)}function mb(n){R.aim=Kl(R.aim,tc&&!R.ride&&R.item>0?1:0,16,n);let t=R.seated?1.17:R.ride?1.51:1.64,e=mr+t+R.jump,i=Th(R.pitch+R.kick*.018,-1.33,1.33),r=R.first&&!R.ride&&R.jump===0?.023*Pr(O1)*Math.min(1,R.speed*.3):0;if(nn.position.set(R.x,e+r,R.z),nn.rotation.set(i,R.yaw,R.ride?-R.turn*R.speed*.003:0,"YXZ"),!R.first&&R.item!==4){let o=(Oe?2.22:R.ride?4.76:R.seated?.outdoor?3.15:3.63)-R.aim*.98,a=R.yaw,c=.16;for(;c<o;c+=.115){let l=R.x+Pr(a)*c*fr(i),f=R.z+fr(a)*c*fr(i);if(!R.seated?.outdoor&&!Ql(l,f,.126))break}if(c=Math.max(.14,c-.14),Oe&&(c=Math.min(c,Math.max(.18,(({class:3.88,cafe:3.98,library:Oe.cameraCeiling?.(R.x,R.z)??6.7,range:5.01}[R.room]??4)-e)/Math.max(.01,.27-Pr(i))))),nn.position.x+=Pr(a)*c*fr(i),nn.position.y+=c*(.27-Pr(i)),nn.position.z+=fr(a)*c*fr(i),nn.position.y=Math.max(nn.position.y,R.y+.37),R.seated?.outdoor&&(nn.position.y+=.34),nn.rotation.x=i-(R.room==="range"&&(R.item===2||R.item===3)?Math.atan2(.27*c,19+c):.169),(R.item===2||R.item===3)&&R.room!=="range"&&c>.65){let l=.455*Math.min(1,c/1.65),f=nn.position.x+fr(a)*l,u=nn.position.z-Pr(a)*l;Ql(f,u,.177)&&(nn.position.x=f,nn.position.z=u)}Ms.visible=c>.53}else Ms.visible=!1;if(nn.fov=R.item===4?R.photoFov=wh*(1-.46*R.aim):66+R.speed*(R.ride?.68:.29)-R.aim*22,R.seated?.outdoor&&!R.first&&R.item!==4&&(nn.fov=58),R.storyDialog&&R.panel==="dialog"){let s=R.storyDialog.x-R.x,o=R.storyDialog.z-R.z;nn.rotation.set(-.33,Math.atan2(-s,-o)-.3,0,"YXZ"),nn.fov=53}nn.updateProjectionMatrix(),nn.updateMatrixWorld()}function Ih(){R.nav&&bn(R,R.nav)<(R.nav.to?2:4.3)&&!Oe&&(Mn("到达 "+R.nav.name),R.nav=null,Ln("bell"));let n=1/0,t=null,e=(i,r,s,o)=>{o<n&&(n=o,t={kind:i,p:r,label:s})};if(!Oe&&!R.sky){let i=je.campusAt(R.x,R.z);i&&i!==R.id&&(Oi=Vn.find(r=>r.id===i)||Oi,R.id=Oi.id,R.campus=Oi.name,Mn("已无缝进入 "+R.campus),Vi())}if(R.seated)e("up",null,R.seated.outdoor?"起身　·　K 留影":"起身",0);else if(R.ride)e("down",null,"停车下车",0);else if(Oe)for(let i of Oe.spots){let r=bn(R,i);r>i.r||i.kind==="shoot"&&R.round||e("indoor",i,i.label,r+(i.kind==="exit"?.48:0))}else{let i=Ll[0],r=1/0;for(let u of Ll){let d=bn(R,u);d<r&&(i=u,r=d)}R.nearest=i,R.place=i.name;let[s,o]=i.door,a=Math.hypot(R.x-s,R.z-o),c=i.campusId==="xiaoxiang"&&i.type==="library",l=c?"图书馆西门":xs[i.type];l&&(a<(c?7.2:5.7)||r<5.5)?e("building",i,"进入"+l,r<1.49?-.1:2.66):r<18&&!i.collected&&e("walk",i,"收集地标印章",3.1),Ss.target(e);let f=u=>((R.x-u.x)*Pr(R.yaw)+(R.z-u.z)*fr(R.yaw))/Math.max(.001,bn(R,u));for(let u of Gr.bikes)u.active&&bn(R,u)<(u.owner?3.9:3.15)&&f(u)>-.62&&e("bike",u,u.owner?"抢下电瓶车":"骑电瓶车",bn(R,u)*.51+.52*(1-f(u)));for(let u of Gr.list)u.active&&!u.bike&&bn(R,u)<3.1&&f(u)>.35&&e("person",u,"和"+u.name+"交谈",bn(R,u)*.75+.41*(1-f(u)))}if(R.ride){let i=Ll.reduce((r,s)=>bn(R,r)<bn(R,s)?r:s);R.nearest=i,R.place=i.name}if(R.target=t,R.prompt=t?.label||"",R.lap&&(R.prompt="",R.target=null),R.objective=Eh.valid()?R.lap?"按 J 结束计时赛":"按 J 参加环场计时赛":R.quest?R.quest.text:R.boost>0?"活力加速　"+Math.ceil(R.boost)+" s":"",R.street?(R.place=R.street,R.objective=R.roadText):R.campusRouteText&&(R.place="校内跨校通道",R.objective=R.campusRouteText),R.storyText&&!R.lap&&!R.street&&!R.campusRouteText&&(R.objective=R.storyText),R.focus=null,R.nav&&!R.street&&!Oe){let i=R.nav,r=bn(R,i),s=new $(i.x,je.ground(i.x,i.z)+2.8,i.z).project(nn);(s.z>1||s.z<0)&&(s.x=db(Math.atan2(R.x-i.x,R.z-i.z)-R.yaw)>0?-1:1,s.y=0),R.focus={x:innerWidth*(1+s.x)/2,y:innerHeight*(1-s.y)/2,label:i.name,distance:r}}}function gb(n){if(Ur||n.ctrlKey||n.metaKey||n.altKey)return;let t=n.code;if((t==="Tab"||t==="Space"||t.startsWith("Arrow"))&&n.preventDefault(),!n.repeat){if(Fa.start(),t==="Escape"){if(eo(),zr.isOpen()){zr.closeModal();return}R.panel&&Ba();return}if(t==="KeyZ"&&!R.panel&&!zr.isOpen()){to.toggleMode();return}if(t==="KeyU"&&!R.panel&&!zr.isOpen()){to.toggleHelmet();return}if(t==="KeyO"&&!R.panel){zr.openModal("story");return}if(t==="KeyI"&&!R.panel){zr.openModal("life");return}if(t==="KeyY"&&!R.panel){zr.openModal("routes");return}if(!zr.isOpen()){if(t==="KeyH"||t==="Tab"||t==="KeyM"){Id(t==="KeyH"?"help":t==="Tab"?"settings":"map");return}if(!R.panel){if(t==="KeyP"){Go("playmenu");return}if(t==="KeyL"){Go("sky");return}if(Oa.add(t),t==="KeyK"){B1(),Ln("snap");return}if(!(R.sky&&!["KeyN","KeyT"].includes(t))&&!(R.rush&&(t==="KeyE"&&Lr.interact(),t==="KeyX"&&Lr.cancel(),t==="KeyB"&&(Lr.bell(),Ln("bell")),!["KeyF","KeyN","KeyV","KeyT","KeyC"].includes(t)))&&(t==="Space"&&!R.ride&&!R.jump&&!R.seated&&(R.vy=5.65,R.jump=.01),t==="KeyJ"&&Eh.ask(),t==="KeyE"&&!R.lap&&(Ih(),zi.action()),t==="KeyG"&&!R.lap&&za(),t==="KeyF"&&(R.flashlight=!R.flashlight,Ln("click")),t==="KeyV"&&Go("view"),t==="KeyC"&&(R.visible=!R.visible,Ti.visible(R.visible)),t==="KeyX"&&Oe&&Wo(),(t==="KeyQ"||t==="Digit0")&&zi.choose(0),/^Digit[1-5]$/.test(t)&&zi.choose(+t.slice(-1)),t==="KeyR"&&zi.reload(),t==="KeyB"&&R.ride&&Ln("bell"),t==="KeyT"&&(R.cycle=!R.cycle,Mn(R.cycle?"时间流动　·　10 分钟一昼夜":"已定格时刻"),Vi()),t==="KeyN")){let e=Object.keys(D1);Go("weather",e[(e.indexOf(R.weather)+1)%e.length]),Mn(R.weather)}}}}}addEventListener("keydown",gb);addEventListener("keyup",n=>Oa.delete(n.code));addEventListener("blur",eo);document.addEventListener("visibilitychange",()=>{k1=document.hidden,eo()});document.addEventListener("pointerlockchange",()=>{R.locked=document.pointerLockElement===Dr,R.locked||eo()});Dr.addEventListener("contextmenu",n=>n.preventDefault());Dr.addEventListener("wheel",n=>{Ur||R.item!==4||R.panel||(n.preventDefault(),wh=Th(wh*Math.exp(n.deltaY*(n.deltaMode===1?.027:.0014)),13,79))},{passive:!1});Dr.addEventListener("mousedown",n=>{if(!(R.sky||R.panel||Ur)){if(Fa.start(),!R.locked){Dr.requestPointerLock?.()?.catch(()=>{}),n.button===0&&[1,2,3,4].includes(R.item)&&(jl=!0,zi.use());return}n.button===2&&(tc=!0),n.button===0&&!R.ride&&(jl=!0,zi.use())}});addEventListener("mouseup",n=>{n.button===0&&(jl=!1),n.button===2&&(tc=!1)});document.addEventListener("mousemove",n=>{if(R.sky||R.panel||Ur||!R.locked&&!(R.ride&&n.buttons&1))return;let t=.00214*(1-.49*R.aim)*(R.item===4?wh/66:1);R.yaw-=n.movementX*t,R.ride&&(R.drive=R.yaw,bs("KeyA","KeyD","ArrowLeft","ArrowRight")||(R.turn=0)),R.pitch=Th(R.pitch-n.movementY*t,-1.39,1.39)});var xb=[0,0,0],Ed=0,Cd=0,Rd=0,Bi=0,Na=0,Mh=0;function Gd(n,t=!1){if(!je)return;Od&&hb();let e=Bd(),i=R.panel?0:n;if(R.cycle&&i&&(R.hour=(R.hour+i*.04)%24),R.sky){Bi+=i,Vr.update(i);let l=je.campusAt(R.x,R.z);l&&l!==R.id&&(Oi=Vn.find(h=>h.id===l)||Oi,R.id=Oi.id,R.campus=Oi.name);let{night:f,wind:u,snow:d}=Bo.update({...R,quality:e},Bi,n);je.update(R.x,R.z,e,Bi,f,d,u),Hr.update(),Ss.update(0,Bi),Vr.prepare(e),Bo.U.reflecting.value=0,Ms.visible=Oo.visible=!1,dr.shadowMap.needsUpdate=Na%4===0,dr.render(ri,nn),zo&&(P1(),R.shutter=0,Mn("已保存航拍画面")),Ti.update(R),Fa.update(R,n,Bi),Na++;return}t||(Bi+=i,zi.update(i),i&&(pb(i),kd.update(i,je,Oe,Gr),Ch.update(i,je,Oe),Nd.update(),Fd.update())),Hr.update(),Ss.update(i,Bi),mb(n),jl&&i&&zi.use(!0);let{night:r,wind:s,snow:o,rain:a}=Bo.update({...R,quality:e},Bi,n);xb=[r,o,s],Oe?Oe.update(Bi,i,R.hour):je.update(R.x,R.z,e,Bi,r,o,s),Gr.update(R,i,Bi,je,Oe),Eh.update(i,Bi),Ih(),R.rush&&Lr.update(i,Bi);let c={time:Bi,dt:i,speed:R.speed,ride:R.ride,run:R.speed>4,turn:R.turn,item:R.item,kick:R.kick,aim:Math.max(R.aim,R.drinking||0),reload:R.reload,sit:!!R.seated,jump:R.jump>.04,fov:nn.fov};if(Ms.position.set(R.x,mr+R.jump,R.z),Ms.rotation.y=R.ride?R.drive:R.seated?.outdoor?Ss.hill.yaw:R.yaw,Ms.userData.animate(c),Oo.userData.animate(c),Oo.visible=!1,!Oe&&e){let l={yuelu:R.z<on.yuelu[2]?18.6:8.87,lunan:-.51,xiaoxiang:-1.1}[R.id],f=l!=null&&Math.abs(R.y-l)<2.45;a||f?Bo.reflect(a?R.y:l,e,je):Bo.U.reflecting.value=0}else Bo.U.reflecting.value=0;Oo.visible=R.first&&!zo&&R.item!==4,zi.frameFX(i,zo),R.shutter=Math.max(0,(R.shutter||0)-n*3.6),R.item!==1?(R.scan=null,Sh=0):(Sh-=n)<=0&&(R.scan=Ud(),Sh=.065),dr.shadowMap.needsUpdate=t||!!Oe||Na%(e===2?2:4)===0,dr.render(ri,nn),zo&&P1(),Ti.update(R.panel==="map"&&Oe?{...R,...Ah}:R),zr.update(),Fa.update(R,n,Bi),Na++}function Ld(n){if(window.verify?.manual){Rd=n,requestAnimationFrame(Ld);return}let t=Math.min(.064,(n-Rd)*.001||.016);Rd=n,!Ur&&!k1&&(!R.panel||Na%3===0||R.panel==="settings"?(Gd(t),Ed++):Na++,n-Cd>1400&&(R.fps=Math.round(Ed*1e3/(n-Cd)),Cd=n,Ed=0,!R.panel&&Bd()===1&&(R.fps<37?Mh++:Mh=0,Mh>=2&&Qs>.7&&(Qs=Math.max(.69,Qs-.105),Mh=0,Jl()),R.fps>58&&Qs<1&&(Qs=Math.min(1,Qs+.043),Jl())))),requestAnimationFrame(Ld)}dr.shadowMap.autoUpdate=!1;addEventListener("pagehide",Vi);Dr.addEventListener("webglcontextlost",n=>{n.preventDefault(),Vi(),showError("显卡上下文丢失，请按 Ctrl+R 重载后切换至流畅画质。")});yb()&&(window.verify={s:R,sky:Vr,links:Hr,rush:Lr,stroll:Ss,trace:Ud,keys:Oa,command:Go,act:zi,crowd:Gr,camera:nn,hero:Ms,hands:Oo,renderer:dr,controls:Ih,pass:Ql,draw:Gd,travel:pr,leave:Wo,ride:za,enter:zd,inside:()=>Oe,zone:()=>je,ready:()=>!Ur,gta:to,gtaTraffic:kd,gtaLaw:Ch,gtaStory:Nd,gtaLife:Fd,gtaHud:zr});function yb(){return new URLSearchParams(window.location.search).has("verify")}var L1=Vn.find(n=>n.id===Vo.id)||Vn[0];fb(L1,L1.places[Vo.index]?Vo.index:0).then(()=>requestAnimationFrame(Ld));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
