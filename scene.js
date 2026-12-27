(()=>{var Qa=0,Vr=1,ja=2;var Hr=1,to=2,je=3,dn=0,Se=1,tn=2,gn=0,Vn=1,s0=2,Gr=3,Wr=4,eo=5,wn=100,no=101,io=102,so=103,ro=104,ao=200,oo=201,lo=202,co=203,z0=204,k0=205,ho=206,uo=207,fo=208,po=209,mo=210,go=211,_o=212,xo=213,vo=214,cs=0,hs=1,us=2,Hn=3,ds=4,fs=5,ps=6,ms=7,Xr=0,yo=1,Mo=2,_n=0,So=1,bo=2,Eo=3,To=4,Ao=5,wo=6,Co=7;var qr=300,Yn=301,Zn=302,gs=303,_s=304,r0=306,V0=1e3,An=1001,H0=1002,Ne=1003,Ro=1004;var a0=1005;var He=1006,xs=1007;var Ln=1008;var Ye=1009,Yr=1010,Zr=1011,bi=1012,vs=1013,Dn=1014,en=1015,Ei=1016,ys=1017,Ms=1018,Ti=1020,Jr=35902,$r=35899,Kr=1021,Qr=1022,Fe=1023,pi=1026,Ai=1027,jr=1028,Ss=1029,ta=1030,bs=1031;var Es=1033,o0=33776,l0=33777,c0=33778,h0=33779,Ts=35840,As=35841,ws=35842,Cs=35843,Rs=36196,Is=37492,Ps=37496,Ls=37808,Ds=37809,Us=37810,Ns=37811,Fs=37812,Os=37813,Bs=37814,zs=37815,ks=37816,Vs=37817,Hs=37818,Gs=37819,Ws=37820,Xs=37821,qs=36492,Ys=36494,Zs=36495,Js=36283,$s=36284,Ks=36285,Qs=36286;var Bi=2300,G0=2301,B0=2302,Lr=2400,Dr=2401,Ur=2402;var Io=3200,Po=3201;var ea=0,Lo=1,xn="",Me="srgb",Gn="srgb-linear",zi="linear",Zt="srgb";var kn=7680;var Nr=519,Do=512,Uo=513,No=514,na=515,Fo=516,Oo=517,Bo=518,zo=519,Fr=35044;var ia="300 es",Ve=2e3,ki=2001;var fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var or=Math.PI/180,W0=180/Math.PI;function u0(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ge[i&255]+ge[i>>8&255]+ge[i>>16&255]+ge[i>>24&255]+"-"+ge[t&255]+ge[t>>8&255]+"-"+ge[t>>16&15|64]+ge[t>>24&255]+"-"+ge[e&63|128]+ge[e>>8&255]+"-"+ge[e>>16&255]+ge[e>>24&255]+ge[n&255]+ge[n>>8&255]+ge[n>>16&255]+ge[n>>24&255]).toLowerCase()}function kt(i,t,e){return Math.max(t,Math.min(e,i))}function Tl(i,t){return(i%t+t)%t}function lr(i,t,e){return(1-e)*i+e*t}function Li(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],p=r[a+1],_=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=v;return}if(d!==v||c!==f||l!==p||u!==_){let m=1-o,h=c*f+l*p+u*_+d*v,E=h>=0?1:-1,A=1-h*h;if(A>Number.EPSILON){let R=Math.sqrt(A),w=Math.atan2(R,h*E);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}let S=o*E;if(c=c*m+f*S,l=l*m+p*S,u=u*m+_*S,d=d*m+v*S,m===1-o){let R=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=R,l*=R,u*=R,d*=R}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],f=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+u*d+c*p-l*f,t[e+1]=c*_+u*f+l*d-o*p,t[e+2]=l*_+u*p+o*f-c*d,t[e+3]=u*_-o*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),f=c(n/2),p=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"YZX":this._x=f*u*d+l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d-f*p*_;break;case"XZY":this._x=f*u*d-l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ia.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ia.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cr.copy(this).projectOnVector(t),this.sub(cr)}reflect(t){return this.sub(cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cr=new U,Ia=new pn,Dt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],p=n[5],_=n[8],v=s[0],m=s[3],h=s[6],E=s[1],A=s[4],S=s[7],R=s[2],w=s[5],P=s[8];return r[0]=a*v+o*E+c*R,r[3]=a*m+o*A+c*w,r[6]=a*h+o*S+c*P,r[1]=l*v+u*E+d*R,r[4]=l*m+u*A+d*w,r[7]=l*h+u*S+d*P,r[2]=f*v+p*E+_*R,r[5]=f*m+p*A+_*w,r[8]=f*h+p*S+_*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,f=o*c-u*r,p=l*r-a*c,_=e*d+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=d*v,t[1]=(s*l-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(hr.makeScale(t,e)),this}rotate(t){return this.premultiply(hr.makeRotation(-t)),this}translate(t,e){return this.premultiply(hr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hr=new Dt;function sa(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ko(){let i=Vi("canvas");return i.style.display="block",i}var Pa={};function mi(i){i in Pa||(Pa[i]=!0,console.warn(i))}function Vo(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var La=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Da=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Al(){let i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=un(s.r),s.g=un(s.g),s.b=un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xn?zi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return mi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return mi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:t,whitePoint:n,transfer:zi,toXYZ:La,fromXYZ:Da,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:Zt,toXYZ:La,fromXYZ:Da,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),i}var Vt=Al();function un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ei,X0=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ei===void 0&&(ei=Vi("canvas")),ei.width=t.width,ei.height=t.height;let s=ei.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ei}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(un(e[n]/255)*255):e[n]=un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wl=0,gi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wl++}),this.uuid=u0(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ur(s[a].image)):r.push(ur(s[a]))}else r=ur(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ur(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?X0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cl=0,dr=new U,Te=class i extends fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=An,s=An,r=He,a=Ln,o=Fe,c=Ye,l=i.DEFAULT_ANISOTROPY,u=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cl++}),this.uuid=u0(),this.name="",this.source=new gi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dr).x}get height(){return this.source.getSize(dr).y}get depth(){return this.source.getSize(dr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case V0:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case H0:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case V0:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case H0:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=qr;Te.DEFAULT_ANISOTROPY=1;var Yt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],_=c[9],v=c[2],m=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,S=(p+1)/2,R=(h+1)/2,w=(u+f)/4,P=(d+v)/4,F=(_+m)/4;return A>S&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=P/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=F/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=P/r,s=F/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-_)*(m-_)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(d-v)/E,this.z=(f-u)/E,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this.w=kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this.w=kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},q0=class extends fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Te(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends q0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hi=class extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Y0=class extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Be.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Be.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Be.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Be):Be.fromBufferAttribute(r,a),Be.applyMatrix4(t.matrixWorld),this.expandByPoint(Be);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),x0.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),x0.copy(n.boundingBox)),x0.applyMatrix4(t.matrixWorld),this.union(x0)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Be),Be.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Di),v0.subVectors(this.max,Di),ni.subVectors(t.a,Di),ii.subVectors(t.b,Di),si.subVectors(t.c,Di),vn.subVectors(ii,ni),yn.subVectors(si,ii),Fn.subVectors(ni,si);let e=[0,-vn.z,vn.y,0,-yn.z,yn.y,0,-Fn.z,Fn.y,vn.z,0,-vn.x,yn.z,0,-yn.x,Fn.z,0,-Fn.x,-vn.y,vn.x,0,-yn.y,yn.x,0,-Fn.y,Fn.x,0];return!fr(e,ni,ii,si,v0)||(e=[1,0,0,0,1,0,0,0,1],!fr(e,ni,ii,si,v0))?!1:(y0.crossVectors(vn,yn),e=[y0.x,y0.y,y0.z],fr(e,ni,ii,si,v0))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Be).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Be).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},an=[new U,new U,new U,new U,new U,new U,new U,new U],Be=new U,x0=new Cn,ni=new U,ii=new U,si=new U,vn=new U,yn=new U,Fn=new U,Di=new U,v0=new U,y0=new U,On=new U;function fr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){On.fromArray(i,r);let o=s.x*Math.abs(On.x)+s.y*Math.abs(On.y)+s.z*Math.abs(On.z),c=t.dot(On),l=e.dot(On),u=n.dot(On);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Rl=new Cn,Ui=new U,pr=new U,Wn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rl.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ui.subVectors(t,this.center);let e=Ui.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ui,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ui.copy(t.center).add(pr)),this.expandByPoint(Ui.copy(t.center).sub(pr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},on=new U,mr=new U,M0=new U,Mn=new U,gr=new U,S0=new U,_r=new U,Gi=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mr.copy(t).add(e).multiplyScalar(.5),M0.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(mr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(M0),o=Mn.dot(this.direction),c=-Mn.dot(M0),l=Mn.lengthSq(),u=Math.abs(1-a*a),d,f,p,_;if(u>0)if(d=a*c-o,f=a*o-c,_=r*u,d>=0)if(f>=-_)if(f<=_){let v=1/u;d*=v,f*=v,p=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mr).addScaledVector(M0,f),p}intersectSphere(t,e){on.subVectors(t.center,this.origin);let n=on.dot(this.direction),s=on.dot(on)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,n,s,r){gr.subVectors(e,t),S0.subVectors(n,t),_r.crossVectors(gr,S0);let a=this.direction.dot(_r),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mn.subVectors(this.origin,t);let c=o*this.direction.dot(S0.crossVectors(Mn,S0));if(c<0)return null;let l=o*this.direction.dot(gr.cross(Mn));if(l<0||c+l>a)return null;let u=-o*Mn.dot(_r);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,a,o,c,l,u,d,f,p,_,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,f,p,_,v,m)}set(t,e,n,s,r,a,o,c,l,u,d,f,p,_,v,m){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=_,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ri.setFromMatrixColumn(t,0).length(),r=1/ri.setFromMatrixColumn(t,1).length(),a=1/ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*d,_=o*u,v=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+_*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=_+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,p=c*d,_=l*u,v=l*d;e[0]=f+v*o,e[4]=_*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-_,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,p=c*d,_=l*u,v=l*d;e[0]=f-v*o,e[4]=-a*d,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,p=a*d,_=o*u,v=o*d;e[0]=c*u,e[4]=_*l-p,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=p*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,_=o*c,v=o*l;e[0]=c*u,e[4]=v-f*d,e[8]=_*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=p*d+_,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*c,p=a*l,_=o*c,v=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+v,e[5]=a*u,e[9]=p*d-_,e[2]=_*d-p,e[6]=o*u,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Il,t,Pl)}lookAt(t,e,n){let s=this.elements;return Re.subVectors(t,e),Re.lengthSq()===0&&(Re.z=1),Re.normalize(),Sn.crossVectors(n,Re),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Re.x+=1e-4:Re.z+=1e-4,Re.normalize(),Sn.crossVectors(n,Re)),Sn.normalize(),b0.crossVectors(Re,Sn),s[0]=Sn.x,s[4]=b0.x,s[8]=Re.x,s[1]=Sn.y,s[5]=b0.y,s[9]=Re.y,s[2]=Sn.z,s[6]=b0.z,s[10]=Re.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],p=n[13],_=n[2],v=n[6],m=n[10],h=n[14],E=n[3],A=n[7],S=n[11],R=n[15],w=s[0],P=s[4],F=s[8],M=s[12],y=s[1],I=s[5],k=s[9],H=s[13],W=s[2],Z=s[6],q=s[10],V=s[14],O=s[3],nt=s[7],it=s[11],ut=s[15];return r[0]=a*w+o*y+c*W+l*O,r[4]=a*P+o*I+c*Z+l*nt,r[8]=a*F+o*k+c*q+l*it,r[12]=a*M+o*H+c*V+l*ut,r[1]=u*w+d*y+f*W+p*O,r[5]=u*P+d*I+f*Z+p*nt,r[9]=u*F+d*k+f*q+p*it,r[13]=u*M+d*H+f*V+p*ut,r[2]=_*w+v*y+m*W+h*O,r[6]=_*P+v*I+m*Z+h*nt,r[10]=_*F+v*k+m*q+h*it,r[14]=_*M+v*H+m*V+h*ut,r[3]=E*w+A*y+S*W+R*O,r[7]=E*P+A*I+S*Z+R*nt,r[11]=E*F+A*k+S*q+R*it,r[15]=E*M+A*H+S*V+R*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],p=t[14],_=t[3],v=t[7],m=t[11],h=t[15];return _*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*p-n*c*p)+v*(+e*c*p-e*l*f+r*a*f-s*a*p+s*l*u-r*c*u)+m*(+e*l*d-e*o*p-r*a*d+n*a*p+r*o*u-n*l*u)+h*(-s*o*u-e*c*d+e*o*f+s*a*d-n*a*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],_=t[12],v=t[13],m=t[14],h=t[15],E=d*m*l-v*f*l+v*c*p-o*m*p-d*c*h+o*f*h,A=_*f*l-u*m*l-_*c*p+a*m*p+u*c*h-a*f*h,S=u*v*l-_*d*l+_*o*p-a*v*p-u*o*h+a*d*h,R=_*d*c-u*v*c-_*o*f+a*v*f+u*o*m-a*d*m,w=e*E+n*A+s*S+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return t[0]=E*P,t[1]=(v*f*r-d*m*r-v*s*p+n*m*p+d*s*h-n*f*h)*P,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*h+n*c*h)*P,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*p-n*c*p)*P,t[4]=A*P,t[5]=(u*m*r-_*f*r+_*s*p-e*m*p-u*s*h+e*f*h)*P,t[6]=(_*c*r-a*m*r-_*s*l+e*m*l+a*s*h-e*c*h)*P,t[7]=(a*f*r-u*c*r+u*s*l-e*f*l-a*s*p+e*c*p)*P,t[8]=S*P,t[9]=(_*d*r-u*v*r-_*n*p+e*v*p+u*n*h-e*d*h)*P,t[10]=(a*v*r-_*o*r+_*n*l-e*v*l-a*n*h+e*o*h)*P,t[11]=(u*o*r-a*d*r-u*n*l+e*d*l+a*n*p-e*o*p)*P,t[12]=R*P,t[13]=(u*v*s-_*d*s+_*n*f-e*v*f-u*n*m+e*d*m)*P,t[14]=(_*o*s-a*v*s-_*n*c+e*v*c+a*n*m-e*o*m)*P,t[15]=(a*d*s-u*o*s+u*n*c-e*d*c-a*n*f+e*o*f)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,f=r*l,p=r*u,_=r*d,v=a*u,m=a*d,h=o*d,E=c*l,A=c*u,S=c*d,R=n.x,w=n.y,P=n.z;return s[0]=(1-(v+h))*R,s[1]=(p+S)*R,s[2]=(_-A)*R,s[3]=0,s[4]=(p-S)*w,s[5]=(1-(f+h))*w,s[6]=(m+E)*w,s[7]=0,s[8]=(_+A)*P,s[9]=(m-E)*P,s[10]=(1-(f+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ri.set(s[0],s[1],s[2]).length(),a=ri.set(s[4],s[5],s[6]).length(),o=ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ze.copy(this);let l=1/r,u=1/a,d=1/o;return ze.elements[0]*=l,ze.elements[1]*=l,ze.elements[2]*=l,ze.elements[4]*=u,ze.elements[5]*=u,ze.elements[6]*=u,ze.elements[8]*=d,ze.elements[9]*=d,ze.elements[10]*=d,e.setFromRotationMatrix(ze),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ve,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),_,v;if(c)_=r/(a-r),v=a*r/(a-r);else if(o===Ve)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ki)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ve,c=!1){let l=this.elements,u=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),_,v;if(c)_=1/(a-r),v=a/(a-r);else if(o===Ve)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===ki)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ri=new U,ze=new re,Il=new U(0,0,0),Pl=new U(1,1,1),Sn=new U,b0=new U,Re=new U,Ua=new re,Na=new pn,Ge=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ua.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ua,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Na.setFromEuler(this),this.setFromQuaternion(Na,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var Wi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ll=0,Fa=new U,ai=new pn,ln=new re,E0=new U,Ni=new U,Dl=new U,Ul=new pn,Oa=new U(1,0,0),Ba=new U(0,1,0),za=new U(0,0,1),ka={type:"added"},Nl={type:"removed"},oi={type:"childadded",child:null},xr={type:"childremoved",child:null},pe=class i extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ll++}),this.uuid=u0(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Ge,n=new pn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Dt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.multiply(ai),this}rotateOnWorldAxis(t,e){return ai.setFromAxisAngle(t,e),this.quaternion.premultiply(ai),this}rotateX(t){return this.rotateOnAxis(Oa,t)}rotateY(t){return this.rotateOnAxis(Ba,t)}rotateZ(t){return this.rotateOnAxis(za,t)}translateOnAxis(t,e){return Fa.copy(t).applyQuaternion(this.quaternion),this.position.add(Fa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oa,t)}translateY(t){return this.translateOnAxis(Ba,t)}translateZ(t){return this.translateOnAxis(za,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?E0.copy(t):E0.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(Ni,E0,this.up):ln.lookAt(E0,Ni,this.up),this.quaternion.setFromRotationMatrix(ln),s&&(ln.extractRotation(s.matrixWorld),ai.setFromRotationMatrix(ln),this.quaternion.premultiply(ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ka),oi.child=t,this.dispatchEvent(oi),oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nl),xr.child=t,this.dispatchEvent(xr),xr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ka),oi.child=t,this.dispatchEvent(oi),oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,t,Dl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,Ul,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};pe.DEFAULT_UP=new U(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=new U,cn=new U,vr=new U,hn=new U,li=new U,ci=new U,Va=new U,yr=new U,Mr=new U,Sr=new U,br=new Yt,Er=new Yt,Tr=new Yt,Tn=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ke.subVectors(t,e),s.cross(ke);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ke.subVectors(s,e),cn.subVectors(n,e),vr.subVectors(t,e);let a=ke.dot(ke),o=ke.dot(cn),c=ke.dot(vr),l=cn.dot(cn),u=cn.dot(vr),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*u)*f,_=(a*u-o*c)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hn.x),c.addScaledVector(a,hn.y),c.addScaledVector(o,hn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return br.setScalar(0),Er.setScalar(0),Tr.setScalar(0),br.fromBufferAttribute(t,e),Er.fromBufferAttribute(t,n),Tr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(br,r.x),a.addScaledVector(Er,r.y),a.addScaledVector(Tr,r.z),a}static isFrontFacing(t,e,n,s){return ke.subVectors(n,e),cn.subVectors(t,e),ke.cross(cn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ke.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),ke.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;li.subVectors(s,n),ci.subVectors(r,n),yr.subVectors(t,n);let c=li.dot(yr),l=ci.dot(yr);if(c<=0&&l<=0)return e.copy(n);Mr.subVectors(t,s);let u=li.dot(Mr),d=ci.dot(Mr);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(li,a);Sr.subVectors(t,r);let p=li.dot(Sr),_=ci.dot(Sr);if(_>=0&&p<=_)return e.copy(r);let v=p*l-c*_;if(v<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(ci,o);let m=u*_-p*d;if(m<=0&&d-u>=0&&p-_>=0)return Va.subVectors(r,s),o=(d-u)/(d-u+(p-_)),e.copy(s).addScaledVector(Va,o);let h=1/(m+v+f);return a=v*h,o=f*h,e.copy(n).addScaledVector(li,a).addScaledVector(ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ho={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},T0={h:0,s:0,l:0};function Ar(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Vt.workingColorSpace){if(t=Tl(t,1),e=kt(e,0,1),n=kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ar(a,r,t+1/3),this.g=Ar(a,r,t),this.b=Ar(a,r,t-1/3)}return Vt.colorSpaceToWorking(this,s),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=Ho[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}copyLinearToSRGB(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Vt.workingToColorSpace(_e.copy(this),t),Math.round(kt(_e.r*255,0,255))*65536+Math.round(kt(_e.g*255,0,255))*256+Math.round(kt(_e.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.workingToColorSpace(_e.copy(this),e);let n=_e.r,s=_e.g,r=_e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Vt.workingColorSpace){return Vt.workingToColorSpace(_e.copy(this),e),t.r=_e.r,t.g=_e.g,t.b=_e.b,t}getStyle(t=Me){Vt.workingToColorSpace(_e.copy(this),t);let e=_e.r,n=_e.g,s=_e.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(T0);let n=lr(bn.h,T0.h,e),s=lr(bn.s,T0.s,e),r=lr(bn.l,T0.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_e=new Bt;Bt.NAMES=Ho;var Fl=0,mn=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fl++}),this.uuid=u0(),this.name="",this.type="Material",this.blending=Vn,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=z0,this.blendDst=k0,this.blendEquation=wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Hn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kn,this.stencilZFail=kn,this.stencilZPass=kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vn&&(n.blending=this.blending),this.side!==dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==z0&&(n.blendSrc=this.blendSrc),this.blendDst!==k0&&(n.blendDst=this.blendDst),this.blendEquation!==wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==kn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==kn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xn=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Xr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var le=new U,A0=new Ht,Ol=0,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ol++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fr,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)A0.fromBufferAttribute(this,e),A0.applyMatrix3(t),this.setXY(e,A0.x,A0.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix3(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix4(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyNormalMatrix(t),this.setXYZ(e,le.x,le.y,le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.transformDirection(t),this.setXYZ(e,le.x,le.y,le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fr&&(t.usage=this.usage),t}};var Xi=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qi=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ke=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bl=0,Ue=new re,wr=new pe,hi=new U,Ie=new Cn,Fi=new Cn,de=new U,We=class i extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bl++}),this.uuid=u0(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sa(t)?qi:Xi)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ue.makeRotationFromQuaternion(t),this.applyMatrix4(Ue),this}rotateX(t){return Ue.makeRotationX(t),this.applyMatrix4(Ue),this}rotateY(t){return Ue.makeRotationY(t),this.applyMatrix4(Ue),this}rotateZ(t){return Ue.makeRotationZ(t),this.applyMatrix4(Ue),this}translate(t,e,n){return Ue.makeTranslation(t,e,n),this.applyMatrix4(Ue),this}scale(t,e,n){return Ue.makeScale(t,e,n),this.applyMatrix4(Ue),this}lookAt(t){return wr.lookAt(t),wr.updateMatrix(),this.applyMatrix4(wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hi).negate(),this.translate(hi.x,hi.y,hi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ie.setFromBufferAttribute(r),this.morphTargetsRelative?(de.addVectors(this.boundingBox.min,Ie.min),this.boundingBox.expandByPoint(de),de.addVectors(this.boundingBox.max,Ie.max),this.boundingBox.expandByPoint(de)):(this.boundingBox.expandByPoint(Ie.min),this.boundingBox.expandByPoint(Ie.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Ie.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fi.setFromBufferAttribute(o),this.morphTargetsRelative?(de.addVectors(Ie.min,Fi.min),Ie.expandByPoint(de),de.addVectors(Ie.max,Fi.max),Ie.expandByPoint(de)):(Ie.expandByPoint(Fi.min),Ie.expandByPoint(Fi.max))}Ie.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)de.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(de));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)de.fromBufferAttribute(o,l),c&&(hi.fromBufferAttribute(t,l),de.add(hi)),s=Math.max(s,n.distanceToSquared(de))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let F=0;F<n.count;F++)o[F]=new U,c[F]=new U;let l=new U,u=new U,d=new U,f=new Ht,p=new Ht,_=new Ht,v=new U,m=new U;function h(F,M,y){l.fromBufferAttribute(n,F),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,M),_.fromBufferAttribute(r,y),u.sub(l),d.sub(l),p.sub(f),_.sub(f);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(I),o[F].add(v),o[M].add(v),o[y].add(v),c[F].add(m),c[M].add(m),c[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,M=E.length;F<M;++F){let y=E[F],I=y.start,k=y.count;for(let H=I,W=I+k;H<W;H+=3)h(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let A=new U,S=new U,R=new U,w=new U;function P(F){R.fromBufferAttribute(s,F),w.copy(R);let M=o[F];A.copy(M),A.sub(R.multiplyScalar(R.dot(M))).normalize(),S.crossVectors(w,M);let I=S.dot(c[F])<0?-1:1;a.setXYZW(F,A.x,A.y,A.z,I)}for(let F=0,M=E.length;F<M;++F){let y=E[F],I=y.start,k=y.count;for(let H=I,W=I+k;H<W;H+=3)P(t.getX(H+0)),P(t.getX(H+1)),P(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,u=new U,d=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)de.fromBufferAttribute(t,e),de.normalize(),t.setXYZ(e,de.x,de.y,de.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),p=0,_=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*u;for(let h=0;h<u;h++)f[_++]=l[p++]}return new xe(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=t(f,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ha=new re,Bn=new Gi,w0=new Wn,Ga=new U,C0=new U,R0=new U,I0=new U,Cr=new U,P0=new U,Wa=new U,L0=new U,Ae=class extends pe{constructor(t=new We,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){P0.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Cr.fromBufferAttribute(d,t),a?P0.addScaledVector(Cr,u):P0.addScaledVector(Cr.sub(e),u))}e.add(P0)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),w0.copy(n.boundingSphere),w0.applyMatrix4(r),Bn.copy(t.ray).recast(t.near),!(w0.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(w0,Ga)===null||Bn.origin.distanceToSquared(Ga)>(t.far-t.near)**2))&&(Ha.copy(r).invert(),Bn.copy(t.ray).applyMatrix4(Ha),!(n.boundingBox!==null&&Bn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let m=f[_],h=a[m.materialIndex],E=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,R=A;S<R;S+=3){let w=o.getX(S),P=o.getX(S+1),F=o.getX(S+2);s=D0(this,h,t,n,l,u,d,w,P,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=_,h=v;m<h;m+=3){let E=o.getX(m),A=o.getX(m+1),S=o.getX(m+2);s=D0(this,a,t,n,l,u,d,E,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let m=f[_],h=a[m.materialIndex],E=Math.max(m.start,p.start),A=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,R=A;S<R;S+=3){let w=S,P=S+1,F=S+2;s=D0(this,h,t,n,l,u,d,w,P,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=_,h=v;m<h;m+=3){let E=m,A=m+1,S=m+2;s=D0(this,a,t,n,l,u,d,E,A,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zl(i,t,e,n,s,r,a,o){let c;if(t.side===Se?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===dn,o),c===null)return null;L0.copy(o),L0.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(L0);return l<e.near||l>e.far?null:{distance:l,point:L0.clone(),object:i}}function D0(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,C0),i.getVertexPosition(c,R0),i.getVertexPosition(l,I0);let u=zl(i,t,e,n,C0,R0,I0,Wa);if(u){let d=new U;Tn.getBarycoord(Wa,C0,R0,I0,d),s&&(u.uv=Tn.getInterpolatedAttribute(s,o,c,l,d,new Ht)),r&&(u.uv1=Tn.getInterpolatedAttribute(r,o,c,l,d,new Ht)),a&&(u.normal=Tn.getInterpolatedAttribute(a,o,c,l,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Tn.getNormal(C0,R0,I0,f.normal),u.face=f,u.barycoord=d}return u}var Xe=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(d,2));function _(v,m,h,E,A,S,R,w,P,F,M){let y=S/P,I=R/F,k=S/2,H=R/2,W=w/2,Z=P+1,q=F+1,V=0,O=0,nt=new U;for(let it=0;it<q;it++){let ut=it*I-H;for(let wt=0;wt<Z;wt++){let Gt=wt*y-k;nt[v]=Gt*E,nt[m]=ut*A,nt[h]=W,l.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[h]=w>0?1:-1,u.push(nt.x,nt.y,nt.z),d.push(wt/P),d.push(1-it/F),V+=1}}for(let it=0;it<F;it++)for(let ut=0;ut<P;ut++){let wt=f+ut+Z*it,Gt=f+ut+Z*(it+1),Kt=f+(ut+1)+Z*(it+1),Wt=f+(ut+1)+Z*it;c.push(wt,Gt,Wt),c.push(Gt,Kt,Wt),O+=6}o.addGroup(p,O,M),p+=O,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Jn(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ve(i){let t={};for(let e=0;e<i.length;e++){let n=Jn(i[e]);for(let s in n)t[s]=n[s]}return t}function kl(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ra(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var Go={clone:Jn,merge:ve},Vl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vl,this.fragmentShader=Hl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jn(t.uniforms),this.uniformsGroups=kl(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Yi=class extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Ve,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},En=new U,Xa=new Ht,qa=new Ht,fe=class extends Yi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=W0*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return W0*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,Xa,qa),e.subVectors(qa,Xa)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(or*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ui=-90,di=1,Z0=class extends pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fe(ui,di,t,e);s.layers=this.layers,this.add(s);let r=new fe(ui,di,t,e);r.layers=this.layers,this.add(r);let a=new fe(ui,di,t,e);a.layers=this.layers,this.add(a);let o=new fe(ui,di,t,e);o.layers=this.layers,this.add(o);let c=new fe(ui,di,t,e);c.layers=this.layers,this.add(c);let l=new fe(ui,di,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ve)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ki)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Zi=class extends Te{constructor(t=[],e=Yn,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},J0=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zi(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xe(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Jn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:gn});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===Ln&&(e.minFilter=He),new Z0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},$e=class extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gl={type:"move"},_i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),h=this._getHandJoint(l,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gl)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ji=class extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Rr=new U,Wl=new U,Xl=new Dt,Je=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rr.subVectors(n,e).cross(Wl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Rr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xl.getNormalMatrix(t),s=this.coplanarPoint(Rr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zn=new Wn,ql=new Ht(.5,.5),U0=new U,xi=class{constructor(t=new Je,e=new Je,n=new Je,s=new Je,r=new Je,a=new Je){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ve,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],_=r[8],v=r[9],m=r[10],h=r[11],E=r[12],A=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-a,p-u,h-_,R-E).normalize(),s[1].setComponents(l+a,p+u,h+_,R+E).normalize(),s[2].setComponents(l+o,p+d,h+v,R+A).normalize(),s[3].setComponents(l-o,p-d,h-v,R-A).normalize(),n)s[4].setComponents(c,f,m,S).normalize(),s[5].setComponents(l-c,p-f,h-m,R-S).normalize();else if(s[4].setComponents(l-c,p-f,h-m,R-S).normalize(),e===Ve)s[5].setComponents(l+c,p+f,h+m,R+S).normalize();else if(e===ki)s[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(t){zn.center.set(0,0,0);let e=ql.distanceTo(t.center);return zn.radius=.7071067811865476+e,zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(U0.x=s.normal.x>0?t.max.x:t.min.x,U0.y=s.normal.y>0?t.max.y:t.min.y,U0.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(U0)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var vi=class extends mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ya=new re,Or=new Gi,N0=new Wn,F0=new U,$i=class extends pe{constructor(t=new We,e=new vi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),N0.copy(n.boundingSphere),N0.applyMatrix4(s),N0.radius+=r,t.ray.intersectsSphere(N0)===!1)return;Ya.copy(s).invert(),Or.copy(t.ray).applyMatrix4(Ya);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let _=f,v=p;_<v;_++){let m=l.getX(_);F0.fromBufferAttribute(d,m),Za(F0,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,v=p;_<v;_++)F0.fromBufferAttribute(d,_),Za(F0,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Za(i,t,e,n,s,r,a){let o=Or.distanceSqToPoint(i);if(o<e){let c=new U;Or.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ki=class extends Te{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qi=class extends Te{constructor(t,e,n=Dn,s,r,a,o=Ne,c=Ne,l,u=pi,d=1){if(u!==pi&&u!==Ai)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ji=class extends Te{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Rn=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,f=e/c,p=[],_=[],v=[],m=[];for(let h=0;h<u;h++){let E=h*f-a;for(let A=0;A<l;A++){let S=A*d-r;_.push(S,-E,0),v.push(0,0,1),m.push(A/o),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let E=0;E<o;E++){let A=E+l*h,S=E+l*(h+1),R=E+1+l*(h+1),w=E+1+l*h;p.push(A,S,w),p.push(S,R,w)}this.setIndex(p),this.setAttribute("position",new Ke(_,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var yi=class extends mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $0=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Io,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},K0=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function O0(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yl(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Q0=class extends qn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lr,endingEnd:Lr}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dr:r=t,o=2*e-n;break;case Ur:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dr:a=t,c=2*n-e;break;case Ur:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),v=_*_,m=v*_,h=-f*m+2*f*v-f*_,E=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*_+1,A=(-1-p)*m+(1.5+p)*v+.5*_,S=p*m-p*v;for(let R=0;R!==o;++R)r[R]=h*a[u+R]+E*a[l+R]+A*a[c+R]+S*a[d+R];return r}},j0=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},ts=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=O0(e,this.TimeBufferType),this.values=O0(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:O0(t.times,Array),values:O0(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ts(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new j0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Q0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bi:e=this.InterpolantFactoryMethodDiscrete;break;case G0:e=this.InterpolantFactoryMethodLinear;break;case B0:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bi;case this.InterpolantFactoryMethodLinear:return G0;case this.InterpolantFactoryMethodSmooth:return B0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Yl(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===B0,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,p=d+n;for(let _=0;_!==n;++_){let v=e[d+_];if(v!==e[f+_]||v!==e[p+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pe.prototype.ValueTypeName="";Pe.prototype.TimeBufferType=Float32Array;Pe.prototype.ValueBufferType=Float32Array;Pe.prototype.DefaultInterpolation=G0;var In=class extends Pe{constructor(t,e,n){super(t,e,n)}};In.prototype.ValueTypeName="bool";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=Bi;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Pe{constructor(t,e,n,s){super(t,e,n,s)}};es.prototype.ValueTypeName="color";var ns=class extends Pe{constructor(t,e,n,s){super(t,e,n,s)}};ns.prototype.ValueTypeName="number";var is=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},t0=class extends Pe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new is(this.times,this.values,this.getValueSize(),t)}};t0.prototype.ValueTypeName="quaternion";t0.prototype.InterpolantFactoryMethodSmooth=void 0;var Pn=class extends Pe{constructor(t,e,n){super(t,e,n)}};Pn.prototype.ValueTypeName="string";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=Bi;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Pe{constructor(t,e,n,s){super(t,e,n,s)}};ss.prototype.ValueTypeName="vector";var rs=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],_=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wo=new rs,as=class{constructor(t){this.manager=t!==void 0?t:Wo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi=class extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},e0=class extends Mi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ir=new re,Ja=new U,$a=new U,os=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ja.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ja),$a.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($a),e.updateMatrixWorld(),Ir.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ir,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ir)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ka=new re,Oi=new U,Pr=new U,Br=class extends os{constructor(){super(new fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ht(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Oi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Oi),Pr.copy(n.position),Pr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pr),n.updateMatrixWorld(),s.makeTranslation(-Oi.x,-Oi.y,-Oi.z),Ka.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka,n.coordinateSystem,n.reversedDepth)}},Si=class extends Mi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Br}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},n0=class extends Yi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zr=class extends os{constructor(){super(new n0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},i0=class extends Mi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new zr}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ls=class extends fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var aa="\\[\\]\\.:\\/",Zl=new RegExp("["+aa+"]","g"),oa="[^"+aa+"]",Jl="[^"+aa.replace("\\.","")+"]",$l=/((?:WC+[\/:])*)/.source.replace("WC",oa),Kl=/(WCOD+)?/.source.replace("WCOD",Jl),Ql=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oa),jl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oa),tc=new RegExp("^"+$l+Kl+Ql+jl+"$"),ec=["material","materials","bones","map"],kr=class{constructor(t,e,n){let s=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zl,"")}static parseTrackName(t){let e=tc.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ec.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};te.Composite=kr;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ud=new Float32Array(1);function la(i,t,e,n){let s=nc(n);switch(e){case Kr:return i*t;case jr:return i*t/s.components*s.byteLength;case Ss:return i*t/s.components*s.byteLength;case ta:return i*t*2/s.components*s.byteLength;case bs:return i*t*2/s.components*s.byteLength;case Qr:return i*t*3/s.components*s.byteLength;case Fe:return i*t*4/s.components*s.byteLength;case Es:return i*t*4/s.components*s.byteLength;case o0:case l0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case c0:case h0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case As:case Cs:return Math.max(i,16)*Math.max(t,8)/4;case Ts:case ws:return Math.max(i,8)*Math.max(t,8)/2;case Rs:case Is:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ps:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ls:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ds:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Us:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ns:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fs:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Os:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bs:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zs:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ks:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vs:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hs:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gs:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ws:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xs:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qs:case Ys:case Zs:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Js:case $s:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ks:case Qs:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nc(i){switch(i){case Ye:case Yr:return{byteLength:1,components:1};case bi:case Zr:case Ei:return{byteLength:2,components:1};case ys:case Ms:return{byteLength:2,components:4};case Dn:case vs:case en:return{byteLength:4,components:1};case Jr:case $r:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sc(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){let _=d[f],v=d[p];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let v=d[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var rc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ac=`#ifdef USE_ALPHAHASH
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
#endif`,oc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uc=`#ifdef USE_AOMAP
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
#endif`,dc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fc=`#ifdef USE_BATCHING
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
#endif`,pc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_c=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xc=`#ifdef USE_IRIDESCENCE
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
#endif`,vc=`#ifdef USE_BUMPMAP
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
#endif`,yc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ec=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ac=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cc=`#define PI 3.141592653589793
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
} // validated`,Rc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ic=`vec3 transformedNormal = objectNormal;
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
#endif`,Pc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Oc=`#ifdef USE_ENVMAP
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
#endif`,Bc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zc=`#ifdef USE_ENVMAP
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
#endif`,kc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vc=`#ifdef USE_ENVMAP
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
#endif`,Hc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qc=`#ifdef USE_GRADIENTMAP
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
}`,Yc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$c=`uniform bool receiveShadow;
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
#endif`,Kc=`#ifdef USE_ENVMAP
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
#endif`,Qc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,th=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nh=`PhysicalMaterial material;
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
#endif`,ih=`struct PhysicalMaterial {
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
}`,sh=`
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
#endif`,rh=`#if defined( RE_IndirectDiffuse )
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
#endif`,ah=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ch=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ph=`#if defined( USE_POINTS_UV )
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
#endif`,mh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_h=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yh=`#ifdef USE_MORPHTARGETS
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
#endif`,Mh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Th=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ah=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wh=`#ifdef USE_NORMALMAP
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
#endif`,Ch=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ih=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ph=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gh=`float getShadowMask() {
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
}`,Wh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xh=`#ifdef USE_SKINNING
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
#endif`,qh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yh=`#ifdef USE_SKINNING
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
#endif`,Zh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$h=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qh=`#ifdef USE_TRANSMISSION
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
#endif`,jh=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`#include <common>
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
}`,u1=`#if DEPTH_PACKING == 3200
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
}`,d1=`#define DISTANCE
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
}`,f1=`#define DISTANCE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#define LAMBERT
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
}`,M1=`#define LAMBERT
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
}`,S1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,E1=`#define NORMAL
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
}`,T1=`#define NORMAL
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
}`,A1=`#define PHONG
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
}`,w1=`#define PHONG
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
}`,C1=`#define STANDARD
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
}`,R1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,P1=`#define TOON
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
}`,L1=`uniform float size;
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
}`,D1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,N1=`uniform vec3 color;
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
}`,F1=`uniform float rotation;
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
}`,O1=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:rc,alphahash_pars_fragment:ac,alphamap_fragment:oc,alphamap_pars_fragment:lc,alphatest_fragment:cc,alphatest_pars_fragment:hc,aomap_fragment:uc,aomap_pars_fragment:dc,batching_pars_vertex:fc,batching_vertex:pc,begin_vertex:mc,beginnormal_vertex:gc,bsdfs:_c,iridescence_fragment:xc,bumpmap_pars_fragment:vc,clipping_planes_fragment:yc,clipping_planes_pars_fragment:Mc,clipping_planes_pars_vertex:Sc,clipping_planes_vertex:bc,color_fragment:Ec,color_pars_fragment:Tc,color_pars_vertex:Ac,color_vertex:wc,common:Cc,cube_uv_reflection_fragment:Rc,defaultnormal_vertex:Ic,displacementmap_pars_vertex:Pc,displacementmap_vertex:Lc,emissivemap_fragment:Dc,emissivemap_pars_fragment:Uc,colorspace_fragment:Nc,colorspace_pars_fragment:Fc,envmap_fragment:Oc,envmap_common_pars_fragment:Bc,envmap_pars_fragment:zc,envmap_pars_vertex:kc,envmap_physical_pars_fragment:Kc,envmap_vertex:Vc,fog_vertex:Hc,fog_pars_vertex:Gc,fog_fragment:Wc,fog_pars_fragment:Xc,gradientmap_pars_fragment:qc,lightmap_pars_fragment:Yc,lights_lambert_fragment:Zc,lights_lambert_pars_fragment:Jc,lights_pars_begin:$c,lights_toon_fragment:Qc,lights_toon_pars_fragment:jc,lights_phong_fragment:th,lights_phong_pars_fragment:eh,lights_physical_fragment:nh,lights_physical_pars_fragment:ih,lights_fragment_begin:sh,lights_fragment_maps:rh,lights_fragment_end:ah,logdepthbuf_fragment:oh,logdepthbuf_pars_fragment:lh,logdepthbuf_pars_vertex:ch,logdepthbuf_vertex:hh,map_fragment:uh,map_pars_fragment:dh,map_particle_fragment:fh,map_particle_pars_fragment:ph,metalnessmap_fragment:mh,metalnessmap_pars_fragment:gh,morphinstance_vertex:_h,morphcolor_vertex:xh,morphnormal_vertex:vh,morphtarget_pars_vertex:yh,morphtarget_vertex:Mh,normal_fragment_begin:Sh,normal_fragment_maps:bh,normal_pars_fragment:Eh,normal_pars_vertex:Th,normal_vertex:Ah,normalmap_pars_fragment:wh,clearcoat_normal_fragment_begin:Ch,clearcoat_normal_fragment_maps:Rh,clearcoat_pars_fragment:Ih,iridescence_pars_fragment:Ph,opaque_fragment:Lh,packing:Dh,premultiplied_alpha_fragment:Uh,project_vertex:Nh,dithering_fragment:Fh,dithering_pars_fragment:Oh,roughnessmap_fragment:Bh,roughnessmap_pars_fragment:zh,shadowmap_pars_fragment:kh,shadowmap_pars_vertex:Vh,shadowmap_vertex:Hh,shadowmask_pars_fragment:Gh,skinbase_vertex:Wh,skinning_pars_vertex:Xh,skinning_vertex:qh,skinnormal_vertex:Yh,specularmap_fragment:Zh,specularmap_pars_fragment:Jh,tonemapping_fragment:$h,tonemapping_pars_fragment:Kh,transmission_fragment:Qh,transmission_pars_fragment:jh,uv_pars_fragment:t1,uv_pars_vertex:e1,uv_vertex:n1,worldpos_vertex:i1,background_vert:s1,background_frag:r1,backgroundCube_vert:a1,backgroundCube_frag:o1,cube_vert:l1,cube_frag:c1,depth_vert:h1,depth_frag:u1,distanceRGBA_vert:d1,distanceRGBA_frag:f1,equirect_vert:p1,equirect_frag:m1,linedashed_vert:g1,linedashed_frag:_1,meshbasic_vert:x1,meshbasic_frag:v1,meshlambert_vert:y1,meshlambert_frag:M1,meshmatcap_vert:S1,meshmatcap_frag:b1,meshnormal_vert:E1,meshnormal_frag:T1,meshphong_vert:A1,meshphong_frag:w1,meshphysical_vert:C1,meshphysical_frag:R1,meshtoon_vert:I1,meshtoon_frag:P1,points_vert:L1,points_frag:D1,shadow_vert:U1,shadow_frag:N1,sprite_vert:F1,sprite_frag:O1},ot={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},nn={basic:{uniforms:ve([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:ve([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:ve([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:ve([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:ve([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:ve([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:ve([ot.points,ot.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:ve([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:ve([ot.common,ot.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:ve([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:ve([ot.sprite,ot.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:ve([ot.common,ot.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:ve([ot.lights,ot.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};nn.physical={uniforms:ve([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var js={r:0,b:0,g:0},$n=new Ge,B1=new re;function z1(i,t,e,n,s,r,a){let o=new Bt(0),c=r===!0?0:1,l,u,d=null,f=0,p=null;function _(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?e:t).get(S)),S}function v(A){let S=!1,R=_(A);R===null?h(o,c):R&&R.isColor&&(h(R,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,S){let R=_(S);R&&(R.isCubeTexture||R.mapping===r0)?(u===void 0&&(u=new Ae(new Xe(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Jn(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),$n.copy(S.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler($n)),u.material.toneMapped=Vt.getTransfer(R.colorSpace)!==Zt,(d!==R||f!==R.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=R,f=R.version,p=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ae(new Rn(2,2),new qe({name:"BackgroundMaterial",uniforms:Jn(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(R.colorSpace)!==Zt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||f!==R.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=R,f=R.version,p=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function h(A,S){A.getRGB(js,ra(i)),n.buffers.color.setClear(js.r,js.g,js.b,S,a)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),c=S,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,h(o,c)},render:v,addToRenderList:m,dispose:E}}function k1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,I,k,H,W){let Z=!1,q=d(H,k,I);r!==q&&(r=q,l(r.object)),Z=p(y,H,k,W),Z&&_(y,H,k,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(y,I,k,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function d(y,I,k){let H=k.wireframe===!0,W=n[y.id];W===void 0&&(W={},n[y.id]=W);let Z=W[I.id];Z===void 0&&(Z={},W[I.id]=Z);let q=Z[H];return q===void 0&&(q=f(c()),Z[H]=q),q}function f(y){let I=[],k=[],H=[];for(let W=0;W<e;W++)I[W]=0,k[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:H,object:y,attributes:{},index:null}}function p(y,I,k,H){let W=r.attributes,Z=I.attributes,q=0,V=k.getAttributes();for(let O in V)if(V[O].location>=0){let it=W[O],ut=Z[O];if(ut===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),it===void 0||it.attribute!==ut||ut&&it.data!==ut.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function _(y,I,k,H){let W={},Z=I.attributes,q=0,V=k.getAttributes();for(let O in V)if(V[O].location>=0){let it=Z[O];it===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));let ut={};ut.attribute=it,it&&it.data&&(ut.data=it.data),W[O]=ut,q++}r.attributes=W,r.attributesNum=q,r.index=H}function v(){let y=r.newAttributes;for(let I=0,k=y.length;I<k;I++)y[I]=0}function m(y){h(y,0)}function h(y,I){let k=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;k[y]=1,H[y]===0&&(i.enableVertexAttribArray(y),H[y]=1),W[y]!==I&&(i.vertexAttribDivisor(y,I),W[y]=I)}function E(){let y=r.newAttributes,I=r.enabledAttributes;for(let k=0,H=I.length;k<H;k++)I[k]!==y[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function A(y,I,k,H,W,Z,q){q===!0?i.vertexAttribIPointer(y,I,k,W,Z):i.vertexAttribPointer(y,I,k,H,W,Z)}function S(y,I,k,H){v();let W=H.attributes,Z=k.getAttributes(),q=I.defaultAttributeValues;for(let V in Z){let O=Z[V];if(O.location>=0){let nt=W[V];if(nt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){let it=nt.normalized,ut=nt.itemSize,wt=t.get(nt);if(wt===void 0)continue;let Gt=wt.buffer,Kt=wt.type,Wt=wt.bytesPerElement,Y=Kt===i.INT||Kt===i.UNSIGNED_INT||nt.gpuType===vs;if(nt.isInterleavedBufferAttribute){let $=nt.data,at=$.stride,bt=nt.offset;if($.isInstancedInterleavedBuffer){for(let vt=0;vt<O.locationSize;vt++)h(O.location+vt,$.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let vt=0;vt<O.locationSize;vt++)m(O.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let vt=0;vt<O.locationSize;vt++)A(O.location+vt,ut/O.locationSize,Kt,it,at*Wt,(bt+ut/O.locationSize*vt)*Wt,Y)}else{if(nt.isInstancedBufferAttribute){for(let $=0;$<O.locationSize;$++)h(O.location+$,nt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let $=0;$<O.locationSize;$++)m(O.location+$);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let $=0;$<O.locationSize;$++)A(O.location+$,ut/O.locationSize,Kt,it,ut*Wt,ut/O.locationSize*$*Wt,Y)}}else if(q!==void 0){let it=q[V];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(O.location,it);break;case 3:i.vertexAttrib3fv(O.location,it);break;case 4:i.vertexAttrib4fv(O.location,it);break;default:i.vertexAttrib1fv(O.location,it)}}}}E()}function R(){F();for(let y in n){let I=n[y];for(let k in I){let H=I[k];for(let W in H)u(H[W].object),delete H[W];delete I[k]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let k in I){let H=I[k];for(let W in H)u(H[W].object),delete H[W];delete I[k]}delete n[y.id]}function P(y){for(let I in n){let k=n[I];if(k[y.id]===void 0)continue;let H=k[y.id];for(let W in H)u(H[W].object),delete H[W];delete k[y.id]}}function F(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function V1(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];e.update(p,n,1)}function c(l,u,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)a(l[_],u[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let _=0;for(let v=0;v<d;v++)_+=u[v]*f[v];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function H1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Fe&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let F=P===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ye&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==en&&!F)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:E,maxVaryings:A,maxFragmentUniforms:S,vertexTextures:R,maxSamples:w}}function G1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Je,o=new Dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,p){let _=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,h=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?u(null):l();else{let E=r?0:n,A=E*4,S=h.clippingState||null;c.value=S,S=u(_,f,A,p);for(let R=0;R!==A;++R)S[R]=e[R];h.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,p,_){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,_!==!0||m===null){let h=p+v*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<h)&&(m=new Float32Array(h));for(let A=0,S=p;A!==v;++A,S+=4)a.copy(d[A]).applyMatrix4(E,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function W1(i){let t=new WeakMap;function e(a,o){return o===gs?a.mapping=Yn:o===_s&&(a.mapping=Zn),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===gs||o===_s)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new J0(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ci=4,Xo=[.125,.215,.35,.446,.526,.582],jn=20,ca=new n0,qo=new Bt,ha=null,ua=0,da=0,fa=!1,Qn=(1+Math.sqrt(5))/2,wi=1/Qn,Yo=[new U(-Qn,wi,0),new U(Qn,wi,0),new U(-wi,0,Qn),new U(wi,0,Qn),new U(0,Qn,-wi),new U(0,Qn,wi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],X1=new U,nr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=X1}=r;ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$o(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ha,ua,da),this._renderer.xr.enabled=fa,t.scissorTest=!1,tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yn||t.mapping===Zn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:Ei,format:Fe,colorSpace:Gn,depthBuffer:!1},s=Zo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zo(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q1(r)),this._blurMaterial=Y1(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,ca)}_sceneToCubeUV(t,e,n,s,r){let c=new fe(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(qo),d.toneMapping=_n,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let v=new Xn({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),m=new Ae(new Xe,v),h=!1,E=t.background;E?E.isColor&&(v.color.copy(E),t.background=null,h=!0):(v.color.copy(qo),h=!0);for(let A=0;A<6;A++){let S=A%3;S===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[A],r.y,r.z)):S===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[A]));let R=this._cubeSize;tr(s,S*R,A>2?R:0,R,R),d.setRenderTarget(s),h&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Yn||t.mapping===Zn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$o()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jo());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;tr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ca)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yo[(s-r-1)%Yo.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ae(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*jn-1),v=r/_,m=isFinite(r)?1+Math.floor(u*v):jn;m>jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${jn}`);let h=[],E=0;for(let P=0;P<jn;++P){let F=P/v,M=Math.exp(-F*F/2);h.push(M),P===0?E+=M:P<m&&(E+=2*M)}for(let P=0;P<h.length;P++)h[P]=h[P]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:A}=this;f.dTheta.value=_,f.mipInt.value=A-n;let S=this._sizeLods[s],R=3*S*(s>A-Ci?s-A+Ci:0),w=4*(this._cubeSize-S);tr(e,R,w,3*S,2*S),c.setRenderTarget(e),c.render(d,ca)}};function q1(i){let t=[],e=[],n=[],s=i,r=i-Ci+1+Xo.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ci?c=Xo[a-i+Ci-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,v=3,m=2,h=1,E=new Float32Array(v*_*p),A=new Float32Array(m*_*p),S=new Float32Array(h*_*p);for(let w=0;w<p;w++){let P=w%3*2/3-1,F=w>2?0:-1,M=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];E.set(M,v*_*w),A.set(f,m*_*w);let y=[w,w,w,w,w,w];S.set(y,h*_*w)}let R=new We;R.setAttribute("position",new xe(E,v)),R.setAttribute("uv",new xe(A,m)),R.setAttribute("faceIndex",new xe(S,h)),t.push(R),s>Ci&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zo(i,t,e){let n=new Qe(i,t,e);return n.texture.mapping=r0,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Y1(i,t,e){let n=new Float32Array(jn),s=new U(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ba(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Jo(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ba(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function $o(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function ba(){return`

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
	`}function Z1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===gs||c===_s,u=c===Yn||c===Zn;if(l||u){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new nr(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new nr(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function J1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $1(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,_=d.attributes.position,v=0;if(p!==null){let E=p.array;v=p.version;for(let A=0,S=E.length;A<S;A+=3){let R=E[A+0],w=E[A+1],P=E[A+2];f.push(R,w,w,P,P,R)}}else if(_!==void 0){let E=_.array;v=_.version;for(let A=0,S=E.length/3-1;A<S;A+=3){let R=A+0,w=A+1,P=A+2;f.push(R,w,w,P,P,R)}}else return;let m=new(sa(f)?qi:Xi)(f,1);m.version=v;let h=r.get(d);h&&t.remove(h),r.set(d,m)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function K1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function l(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*a,_),e.update(p,n,_))}function u(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let m=0;for(let h=0;h<_;h++)m+=p[h];e.update(m,n,1)}function d(f,p,_,v){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)l(f[h]/a,p[h],v[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,_);let h=0;for(let E=0;E<_;E++)h+=p[E]*v[E];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Q1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function j1(i,t,e){let n=new WeakMap,s=new Yt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let M=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],A=0;p===!0&&(A=1),_===!0&&(A=2),v===!0&&(A=3);let S=o.attributes.position.count*A,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*R*4*d),P=new Hi(w,S,R,d);P.type=en,P.needsUpdate=!0;let F=A*4;for(let y=0;y<d;y++){let I=m[y],k=h[y],H=E[y],W=S*R*4*y;for(let Z=0;Z<I.count;Z++){let q=Z*F;p===!0&&(s.fromBufferAttribute(I,Z),w[W+q+0]=s.x,w[W+q+1]=s.y,w[W+q+2]=s.z,w[W+q+3]=0),_===!0&&(s.fromBufferAttribute(k,Z),w[W+q+4]=s.x,w[W+q+5]=s.y,w[W+q+6]=s.z,w[W+q+7]=0),v===!0&&(s.fromBufferAttribute(H,Z),w[W+q+8]=s.x,w[W+q+9]=s.y,w[W+q+10]=s.z,w[W+q+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:P,size:new Ht(S,R)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function tu(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ml=new Te,Ko=new Qi(1,1),gl=new Hi,_l=new Y0,xl=new Zi,Qo=[],jo=[],tl=new Float32Array(16),el=new Float32Array(9),nl=new Float32Array(4);function Ii(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qo[s];if(r===void 0&&(r=new Float32Array(s),Qo[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function he(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sr(i,t){let e=jo[t];e===void 0&&(e=new Int32Array(t),jo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function eu(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2fv(this.addr,t),he(e,t)}}function iu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ce(e,t))return;i.uniform3fv(this.addr,t),he(e,t)}}function su(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4fv(this.addr,t),he(e,t)}}function ru(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),he(e,t)}else{if(ce(e,n))return;nl.set(n),i.uniformMatrix2fv(this.addr,!1,nl),he(e,n)}}function au(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),he(e,t)}else{if(ce(e,n))return;el.set(n),i.uniformMatrix3fv(this.addr,!1,el),he(e,n)}}function ou(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),he(e,t)}else{if(ce(e,n))return;tl.set(n),i.uniformMatrix4fv(this.addr,!1,tl),he(e,n)}}function lu(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2iv(this.addr,t),he(e,t)}}function hu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;i.uniform3iv(this.addr,t),he(e,t)}}function uu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4iv(this.addr,t),he(e,t)}}function du(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2uiv(this.addr,t),he(e,t)}}function pu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;i.uniform3uiv(this.addr,t),he(e,t)}}function mu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4uiv(this.addr,t),he(e,t)}}function gu(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ko.compareFunction=na,r=Ko):r=ml,e.setTexture2D(t||r,s)}function _u(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_l,s)}function xu(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xl,s)}function vu(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gl,s)}function yu(i){switch(i){case 5126:return eu;case 35664:return nu;case 35665:return iu;case 35666:return su;case 35674:return ru;case 35675:return au;case 35676:return ou;case 5124:case 35670:return lu;case 35667:case 35671:return cu;case 35668:case 35672:return hu;case 35669:case 35673:return uu;case 5125:return du;case 36294:return fu;case 36295:return pu;case 36296:return mu;case 35678:case 36198:case 36298:case 36306:case 35682:return gu;case 35679:case 36299:case 36307:return _u;case 35680:case 36300:case 36308:case 36293:return xu;case 36289:case 36303:case 36311:case 36292:return vu}}function Mu(i,t){i.uniform1fv(this.addr,t)}function Su(i,t){let e=Ii(t,this.size,2);i.uniform2fv(this.addr,e)}function bu(i,t){let e=Ii(t,this.size,3);i.uniform3fv(this.addr,e)}function Eu(i,t){let e=Ii(t,this.size,4);i.uniform4fv(this.addr,e)}function Tu(i,t){let e=Ii(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Au(i,t){let e=Ii(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wu(i,t){let e=Ii(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cu(i,t){i.uniform1iv(this.addr,t)}function Ru(i,t){i.uniform2iv(this.addr,t)}function Iu(i,t){i.uniform3iv(this.addr,t)}function Pu(i,t){i.uniform4iv(this.addr,t)}function Lu(i,t){i.uniform1uiv(this.addr,t)}function Du(i,t){i.uniform2uiv(this.addr,t)}function Uu(i,t){i.uniform3uiv(this.addr,t)}function Nu(i,t){i.uniform4uiv(this.addr,t)}function Fu(i,t,e){let n=this.cache,s=t.length,r=sr(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ml,r[a])}function Ou(i,t,e){let n=this.cache,s=t.length,r=sr(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_l,r[a])}function Bu(i,t,e){let n=this.cache,s=t.length,r=sr(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||xl,r[a])}function zu(i,t,e){let n=this.cache,s=t.length,r=sr(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gl,r[a])}function ku(i){switch(i){case 5126:return Mu;case 35664:return Su;case 35665:return bu;case 35666:return Eu;case 35674:return Tu;case 35675:return Au;case 35676:return wu;case 5124:case 35670:return Cu;case 35667:case 35671:return Ru;case 35668:case 35672:return Iu;case 35669:case 35673:return Pu;case 5125:return Lu;case 36294:return Du;case 36295:return Uu;case 36296:return Nu;case 35678:case 36198:case 36298:case 36306:case 35682:return Fu;case 35679:case 36299:case 36307:return Ou;case 35680:case 36300:case 36308:case 36293:return Bu;case 36289:case 36303:case 36311:case 36292:return zu}}var ma=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yu(e.type)}},ga=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ku(e.type)}},_a=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},pa=/(\w+)(\])?(\[|\.)?/g;function il(i,t){i.seq.push(t),i.map[t.id]=t}function Vu(i,t,e){let n=i.name,s=n.length;for(pa.lastIndex=0;;){let r=pa.exec(n),a=pa.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){il(e,l===void 0?new ma(o,i,t):new ga(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new _a(o),il(e,d)),e=d}}}var Ri=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Vu(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function sl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hu=37297,Gu=0;function Wu(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rl=new Dt;function Xu(i){Vt._getMatrix(rl,Vt.workingColorSpace,i);let t=`mat3( ${rl.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(i)){case zi:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function al(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wu(i.getShaderSource(t),o)}else return r}function qu(i,t){let e=Xu(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yu(i,t){let e;switch(t){case So:e="Linear";break;case bo:e="Reinhard";break;case Eo:e="Cineon";break;case To:e="ACESFilmic";break;case wo:e="AgX";break;case Co:e="Neutral";break;case Ao:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var er=new U;function Zu(){Vt.getLuminanceCoefficients(er);let i=er.x.toFixed(4),t=er.y.toFixed(4),e=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ju(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(d0).join(`
`)}function $u(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ku(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function d0(i){return i!==""}function ol(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ll(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qu=/^[ \t]*#include +<([\w\d./]+)>/gm;function xa(i){return i.replace(Qu,td)}var ju=new Map;function td(i,t){let e=Ft[t];if(e===void 0){let n=ju.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xa(e)}var ed=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cl(i){return i.replace(ed,nd)}function nd(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function id(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hr?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===to?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===je&&(t="SHADOWMAP_TYPE_VSM"),t}function sd(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yn:case Zn:t="ENVMAP_TYPE_CUBE";break;case r0:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rd(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zn&&(t="ENVMAP_MODE_REFRACTION"),t}function ad(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xr:t="ENVMAP_BLENDING_MULTIPLY";break;case yo:t="ENVMAP_BLENDING_MIX";break;case Mo:t="ENVMAP_BLENDING_ADD";break}return t}function od(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ld(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=id(e),l=sd(e),u=rd(e),d=ad(e),f=od(e),p=Ju(e),_=$u(r),v=s.createProgram(),m,h,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(d0).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(d0).join(`
`),h.length>0&&(h+=`
`)):(m=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(d0).join(`
`),h=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?Ft.tonemapping_pars_fragment:"",e.toneMapping!==_n?Yu("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,qu("linearToOutputTexel",e.outputColorSpace),Zu(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(d0).join(`
`)),a=xa(a),a=ol(a,e),a=ll(a,e),o=xa(o),o=ol(o,e),o=ll(o,e),a=cl(a),o=cl(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===ia?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ia?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let A=E+m+a,S=E+h+o,R=sl(s,s.VERTEX_SHADER,A),w=sl(s,s.FRAGMENT_SHADER,S);s.attachShader(v,R),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v)||"",H=s.getShaderInfoLog(R)||"",W=s.getShaderInfoLog(w)||"",Z=k.trim(),q=H.trim(),V=W.trim(),O=!0,nt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,w);else{let it=al(s,R,"vertex"),ut=al(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Z+`
`+it+`
`+ut)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(q===""||V==="")&&(nt=!1);nt&&(I.diagnostics={runnable:O,programLog:Z,vertexShader:{log:q,prefix:m},fragmentShader:{log:V,prefix:h}})}s.deleteShader(R),s.deleteShader(w),F=new Ri(s,v),M=Ku(s,v)}let F;this.getUniforms=function(){return F===void 0&&P(this),F};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Hu)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gu++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}var cd=0,va=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ya(t),e.set(t,n)),n}},ya=class{constructor(t){this.id=cd++,this.code=t,this.usedTimes=0}};function hd(i,t,e,n,s,r,a){let o=new Wi,c=new va,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,I,k,H){let W=k.fog,Z=H.geometry,q=M.isMeshStandardMaterial?k.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||q),O=V&&V.mapping===r0?V.image.height:null,nt=_[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let it=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ut=it!==void 0?it.length:0,wt=0;Z.morphAttributes.position!==void 0&&(wt=1),Z.morphAttributes.normal!==void 0&&(wt=2),Z.morphAttributes.color!==void 0&&(wt=3);let Gt,Kt,Wt,Y;if(nt){let qt=nn[nt];Gt=qt.vertexShader,Kt=qt.fragmentShader}else Gt=M.vertexShader,Kt=M.fragmentShader,c.update(M),Wt=c.getVertexShaderID(M),Y=c.getFragmentShaderID(M);let $=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),bt=H.isInstancedMesh===!0,vt=H.isBatchedMesh===!0,Ot=!!M.map,me=!!M.matcap,T=!!V,ee=!!M.aoMap,Lt=!!M.lightMap,Rt=!!M.bumpMap,gt=!!M.normalMap,ne=!!M.displacementMap,_t=!!M.emissiveMap,Nt=!!M.metalnessMap,ue=!!M.roughnessMap,oe=M.anisotropy>0,b=M.clearcoat>0,g=M.dispersion>0,N=M.iridescence>0,X=M.sheen>0,K=M.transmission>0,G=oe&&!!M.anisotropyMap,St=b&&!!M.clearcoatMap,st=b&&!!M.clearcoatNormalMap,xt=b&&!!M.clearcoatRoughnessMap,yt=N&&!!M.iridescenceMap,tt=N&&!!M.iridescenceThicknessMap,ht=X&&!!M.sheenColorMap,Ct=X&&!!M.sheenRoughnessMap,Mt=!!M.specularMap,lt=!!M.specularColorMap,Ut=!!M.specularIntensityMap,C=K&&!!M.transmissionMap,et=K&&!!M.thicknessMap,rt=!!M.gradientMap,ft=!!M.alphaMap,Q=M.alphaTest>0,J=!!M.alphaHash,mt=!!M.extensions,Pt=_n;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Pt=i.toneMapping);let Qt={shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:Gt,fragmentShader:Kt,defines:M.defines,customVertexShaderID:Wt,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:vt,batchingColor:vt&&H._colorsTexture!==null,instancing:bt,instancingColor:bt&&H.instanceColor!==null,instancingMorph:bt&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Gn,alphaToCoverage:!!M.alphaToCoverage,map:Ot,matcap:me,envMap:T,envMapMode:T&&V.mapping,envMapCubeUVHeight:O,aoMap:ee,lightMap:Lt,bumpMap:Rt,normalMap:gt,displacementMap:f&&ne,emissiveMap:_t,normalMapObjectSpace:gt&&M.normalMapType===Lo,normalMapTangentSpace:gt&&M.normalMapType===ea,metalnessMap:Nt,roughnessMap:ue,anisotropy:oe,anisotropyMap:G,clearcoat:b,clearcoatMap:St,clearcoatNormalMap:st,clearcoatRoughnessMap:xt,dispersion:g,iridescence:N,iridescenceMap:yt,iridescenceThicknessMap:tt,sheen:X,sheenColorMap:ht,sheenRoughnessMap:Ct,specularMap:Mt,specularColorMap:lt,specularIntensityMap:Ut,transmission:K,transmissionMap:C,thicknessMap:et,gradientMap:rt,opaque:M.transparent===!1&&M.blending===Vn&&M.alphaToCoverage===!1,alphaMap:ft,alphaTest:Q,alphaHash:J,combine:M.combine,mapUv:Ot&&v(M.map.channel),aoMapUv:ee&&v(M.aoMap.channel),lightMapUv:Lt&&v(M.lightMap.channel),bumpMapUv:Rt&&v(M.bumpMap.channel),normalMapUv:gt&&v(M.normalMap.channel),displacementMapUv:ne&&v(M.displacementMap.channel),emissiveMapUv:_t&&v(M.emissiveMap.channel),metalnessMapUv:Nt&&v(M.metalnessMap.channel),roughnessMapUv:ue&&v(M.roughnessMap.channel),anisotropyMapUv:G&&v(M.anisotropyMap.channel),clearcoatMapUv:St&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:st&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(M.sheenRoughnessMap.channel),specularMapUv:Mt&&v(M.specularMap.channel),specularColorMapUv:lt&&v(M.specularColorMap.channel),specularIntensityMapUv:Ut&&v(M.specularIntensityMap.channel),transmissionMapUv:C&&v(M.transmissionMap.channel),thicknessMapUv:et&&v(M.thicknessMap.channel),alphaMapUv:ft&&v(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(gt||oe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(Ot||ft),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:H.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:wt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Ot&&M.map.isVideoTexture===!0&&Vt.getTransfer(M.map.colorSpace)===Zt,decodeVideoTextureEmissive:_t&&M.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(M.emissiveMap.colorSpace)===Zt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===tn,flipSided:M.side===Se,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:mt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&M.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function h(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)y.push(I),y.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(E(y,M),A(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function E(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function A(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function S(M){let y=_[M.type],I;if(y){let k=nn[y];I=Go.clone(k.uniforms)}else I=M.uniforms;return I}function R(M,y){let I;for(let k=0,H=u.length;k<H;k++){let W=u[k];if(W.cacheKey===y){I=W,++I.usedTimes;break}}return I===void 0&&(I=new ld(i,y,M,r),u.push(I)),I}function w(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function P(M){c.remove(M)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:S,acquireProgram:R,releaseProgram:w,releaseShaderCache:P,programs:u,dispose:F}}function ud(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ul(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,p,_,v,m){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:v,group:m},i[t]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=_,h.renderOrder=d.renderOrder,h.z=v,h.group=m),t++,h}function o(d,f,p,_,v,m){let h=a(d,f,p,_,v,m);p.transmission>0?n.push(h):p.transparent===!0?s.push(h):e.push(h)}function c(d,f,p,_,v,m){let h=a(d,f,p,_,v,m);p.transmission>0?n.unshift(h):p.transparent===!0?s.unshift(h):e.unshift(h)}function l(d,f){e.length>1&&e.sort(d||dd),n.length>1&&n.sort(f||ul),s.length>1&&s.sort(f||ul)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function fd(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new dl,i.set(n,[a])):s>=r.length?(a=new dl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function pd(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Bt};break;case"SpotLight":e={position:new U,direction:new U,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function md(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gd=0;function _d(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xd(i){let t=new pd,e=md(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new re,a=new re;function o(l){let u=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,_=0,v=0,m=0,h=0,E=0,A=0,S=0,R=0,w=0,P=0;l.sort(_d);for(let M=0,y=l.length;M<y;M++){let I=l[M],k=I.color,H=I.intensity,W=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=k.r*H,d+=k.g*H,f+=k.b*H;else if(I.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(I.sh.coefficients[q],H);P++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,O=e.get(I);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=I.shadow.matrix,E++}n.directional[p]=q,p++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(k).multiplyScalar(H),q.distance=W,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[v]=q;let V=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,V.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[v]=V.matrix,I.castShadow){let O=e.get(I);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=Z,S++}v++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(k).multiplyScalar(H),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=q,m++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let V=I.shadow,O=e.get(I);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,O.shadowCameraNear=V.camera.near,O.shadowCameraFar=V.camera.far,n.pointShadow[_]=O,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=I.shadow.matrix,A++}n.point[_]=q,_++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(H),q.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[h]=q,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let F=n.hash;(F.directionalLength!==p||F.pointLength!==_||F.spotLength!==v||F.rectAreaLength!==m||F.hemiLength!==h||F.numDirectionalShadows!==E||F.numPointShadows!==A||F.numSpotShadows!==S||F.numSpotMaps!==R||F.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=_,n.hemi.length=h,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=S+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,F.directionalLength=p,F.pointLength=_,F.spotLength=v,F.rectAreaLength=m,F.hemiLength=h,F.numDirectionalShadows=E,F.numPointShadows=A,F.numSpotShadows=S,F.numSpotMaps=R,F.numLightProbes=P,n.version=gd++)}function c(l,u){let d=0,f=0,p=0,_=0,v=0,m=u.matrixWorldInverse;for(let h=0,E=l.length;h<E;h++){let A=l[h];if(A.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(A.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(A.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),f++}else if(A.isHemisphereLight){let S=n.hemi[v];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function fl(i){let t=new xd(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function vd(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fl(i),t.set(s,[o])):r>=a.length?(o=new fl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var yd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Md=`uniform sampler2D shadow_pass;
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
}`;function Sd(i,t,e){let n=new xi,s=new Ht,r=new Ht,a=new Yt,o=new $0({depthPacking:Po}),c=new K0,l={},u=e.maxTextureSize,d={[dn]:Se,[Se]:dn,[tn]:tn},f=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:yd,fragmentShader:Md}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new We;_.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ae(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let h=this.type;this.render=function(w,P,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(gn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let H=h!==je&&this.type===je,W=h===je&&this.type!==je;for(let Z=0,q=w.length;Z<q;Z++){let V=w[Z],O=V.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let nt=O.getFrameExtents();if(s.multiply(nt),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,O.mapSize.y=r.y)),O.map===null||H===!0||W===!0){let ut=this.type!==je?{minFilter:Ne,magFilter:Ne}:{};O.map!==null&&O.map.dispose(),O.map=new Qe(s.x,s.y,ut),O.map.texture.name=V.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let it=O.getViewportCount();for(let ut=0;ut<it;ut++){let wt=O.getViewport(ut);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),k.viewport(a),O.updateMatrices(V,ut),n=O.getFrustum(),S(P,F,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===je&&E(O,F),O.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,I)};function E(w,P){let F=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Qe(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(P,null,F,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(P,null,F,p,v,null)}function A(w,P,F,M){let y=null,I=F.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=F.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let k=y.uuid,H=P.uuid,W=l[k];W===void 0&&(W={},l[k]=W);let Z=W[H];Z===void 0&&(Z=y.clone(),W[H]=Z,P.addEventListener("dispose",R)),y=Z}if(y.visible=P.visible,y.wireframe=P.wireframe,M===je?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:d[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,F.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=i.properties.get(y);k.light=F}return y}function S(w,P,F,M,y){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===je)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,w.matrixWorld);let H=t.update(w),W=w.material;if(Array.isArray(W)){let Z=H.groups;for(let q=0,V=Z.length;q<V;q++){let O=Z[q],nt=W[O.materialIndex];if(nt&&nt.visible){let it=A(w,nt,M,y);w.onBeforeShadow(i,w,P,F,H,it,O),i.renderBufferDirect(F,null,H,it,w,O),w.onAfterShadow(i,w,P,F,H,it,O)}}}else if(W.visible){let Z=A(w,W,M,y);w.onBeforeShadow(i,w,P,F,H,Z,null),i.renderBufferDirect(F,null,H,Z,w,null),w.onAfterShadow(i,w,P,F,H,Z,null)}}let k=w.children;for(let H=0,W=k.length;H<W;H++)S(k[H],P,F,M,y)}function R(w){w.target.removeEventListener("dispose",R);for(let F in l){let M=l[F],y=w.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var bd={[cs]:hs,[us]:ps,[ds]:ms,[Hn]:fs,[hs]:cs,[ps]:us,[ms]:ds,[fs]:Hn};function Ed(i,t){function e(){let C=!1,et=new Yt,rt=null,ft=new Yt(0,0,0,0);return{setMask:function(Q){rt!==Q&&!C&&(i.colorMask(Q,Q,Q,Q),rt=Q)},setLocked:function(Q){C=Q},setClear:function(Q,J,mt,Pt,Qt){Qt===!0&&(Q*=Pt,J*=Pt,mt*=Pt),et.set(Q,J,mt,Pt),ft.equals(et)===!1&&(i.clearColor(Q,J,mt,Pt),ft.copy(et))},reset:function(){C=!1,rt=null,ft.set(-1,0,0,0)}}}function n(){let C=!1,et=!1,rt=null,ft=null,Q=null;return{setReversed:function(J){if(et!==J){let mt=t.get("EXT_clip_control");J?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),et=J;let Pt=Q;Q=null,this.setClear(Pt)}},getReversed:function(){return et},setTest:function(J){J?$(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(J){rt!==J&&!C&&(i.depthMask(J),rt=J)},setFunc:function(J){if(et&&(J=bd[J]),ft!==J){switch(J){case cs:i.depthFunc(i.NEVER);break;case hs:i.depthFunc(i.ALWAYS);break;case us:i.depthFunc(i.LESS);break;case Hn:i.depthFunc(i.LEQUAL);break;case ds:i.depthFunc(i.EQUAL);break;case fs:i.depthFunc(i.GEQUAL);break;case ps:i.depthFunc(i.GREATER);break;case ms:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=J}},setLocked:function(J){C=J},setClear:function(J){Q!==J&&(et&&(J=1-J),i.clearDepth(J),Q=J)},reset:function(){C=!1,rt=null,ft=null,Q=null,et=!1}}}function s(){let C=!1,et=null,rt=null,ft=null,Q=null,J=null,mt=null,Pt=null,Qt=null;return{setTest:function(qt){C||(qt?$(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(qt){et!==qt&&!C&&(i.stencilMask(qt),et=qt)},setFunc:function(qt,rn,Ze){(rt!==qt||ft!==rn||Q!==Ze)&&(i.stencilFunc(qt,rn,Ze),rt=qt,ft=rn,Q=Ze)},setOp:function(qt,rn,Ze){(J!==qt||mt!==rn||Pt!==Ze)&&(i.stencilOp(qt,rn,Ze),J=qt,mt=rn,Pt=Ze)},setLocked:function(qt){C=qt},setClear:function(qt){Qt!==qt&&(i.clearStencil(qt),Qt=qt)},reset:function(){C=!1,et=null,rt=null,ft=null,Q=null,J=null,mt=null,Pt=null,Qt=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],_=null,v=!1,m=null,h=null,E=null,A=null,S=null,R=null,w=null,P=new Bt(0,0,0),F=0,M=!1,y=null,I=null,k=null,H=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,V=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),q=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),q=V>=2);let nt=null,it={},ut=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Gt=new Yt().fromArray(ut),Kt=new Yt().fromArray(wt);function Wt(C,et,rt,ft){let Q=new Uint8Array(4),J=i.createTexture();i.bindTexture(C,J),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<rt;mt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(et+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return J}let Y={};Y[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Hn),Rt(!1),gt(Vr),$(i.CULL_FACE),ee(gn);function $(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function at(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function bt(C,et){return d[C]!==et?(i.bindFramebuffer(C,et),d[C]=et,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=et),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=et),!0):!1}function vt(C,et){let rt=p,ft=!1;if(C){rt=f.get(et),rt===void 0&&(rt=[],f.set(et,rt));let Q=C.textures;if(rt.length!==Q.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let J=0,mt=Q.length;J<mt;J++)rt[J]=i.COLOR_ATTACHMENT0+J;rt.length=Q.length,ft=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(rt)}function Ot(C){return _!==C?(i.useProgram(C),_=C,!0):!1}let me={[wn]:i.FUNC_ADD,[no]:i.FUNC_SUBTRACT,[io]:i.FUNC_REVERSE_SUBTRACT};me[so]=i.MIN,me[ro]=i.MAX;let T={[ao]:i.ZERO,[oo]:i.ONE,[lo]:i.SRC_COLOR,[z0]:i.SRC_ALPHA,[mo]:i.SRC_ALPHA_SATURATE,[fo]:i.DST_COLOR,[ho]:i.DST_ALPHA,[co]:i.ONE_MINUS_SRC_COLOR,[k0]:i.ONE_MINUS_SRC_ALPHA,[po]:i.ONE_MINUS_DST_COLOR,[uo]:i.ONE_MINUS_DST_ALPHA,[go]:i.CONSTANT_COLOR,[_o]:i.ONE_MINUS_CONSTANT_COLOR,[xo]:i.CONSTANT_ALPHA,[vo]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(C,et,rt,ft,Q,J,mt,Pt,Qt,qt){if(C===gn){v===!0&&(at(i.BLEND),v=!1);return}if(v===!1&&($(i.BLEND),v=!0),C!==eo){if(C!==m||qt!==M){if((h!==wn||S!==wn)&&(i.blendEquation(i.FUNC_ADD),h=wn,S=wn),qt)switch(C){case Vn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case s0:i.blendFunc(i.ONE,i.ONE);break;case Gr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wr:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Vn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case s0:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gr:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}E=null,A=null,R=null,w=null,P.set(0,0,0),F=0,m=C,M=qt}return}Q=Q||et,J=J||rt,mt=mt||ft,(et!==h||Q!==S)&&(i.blendEquationSeparate(me[et],me[Q]),h=et,S=Q),(rt!==E||ft!==A||J!==R||mt!==w)&&(i.blendFuncSeparate(T[rt],T[ft],T[J],T[mt]),E=rt,A=ft,R=J,w=mt),(Pt.equals(P)===!1||Qt!==F)&&(i.blendColor(Pt.r,Pt.g,Pt.b,Qt),P.copy(Pt),F=Qt),m=C,M=!1}function Lt(C,et){C.side===tn?at(i.CULL_FACE):$(i.CULL_FACE);let rt=C.side===Se;et&&(rt=!rt),Rt(rt),C.blending===Vn&&C.transparent===!1?ee(gn):ee(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ft=C.stencilWrite;o.setTest(ft),ft&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),_t(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(C){y!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),y=C)}function gt(C){C!==Qa?($(i.CULL_FACE),C!==I&&(C===Vr?i.cullFace(i.BACK):C===ja?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),I=C}function ne(C){C!==k&&(q&&i.lineWidth(C),k=C)}function _t(C,et,rt){C?($(i.POLYGON_OFFSET_FILL),(H!==et||W!==rt)&&(i.polygonOffset(et,rt),H=et,W=rt)):at(i.POLYGON_OFFSET_FILL)}function Nt(C){C?$(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function ue(C){C===void 0&&(C=i.TEXTURE0+Z-1),nt!==C&&(i.activeTexture(C),nt=C)}function oe(C,et,rt){rt===void 0&&(nt===null?rt=i.TEXTURE0+Z-1:rt=nt);let ft=it[rt];ft===void 0&&(ft={type:void 0,texture:void 0},it[rt]=ft),(ft.type!==C||ft.texture!==et)&&(nt!==rt&&(i.activeTexture(rt),nt=rt),i.bindTexture(C,et||Y[C]),ft.type=C,ft.texture=et)}function b(){let C=it[nt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function X(){try{i.texSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{i.texSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function st(){try{i.texStorage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function xt(){try{i.texStorage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function yt(){try{i.texImage2D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function tt(){try{i.texImage3D(...arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ht(C){Gt.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Gt.copy(C))}function Ct(C){Kt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Kt.copy(C))}function Mt(C,et){let rt=l.get(et);rt===void 0&&(rt=new WeakMap,l.set(et,rt));let ft=rt.get(C);ft===void 0&&(ft=i.getUniformBlockIndex(et,C.name),rt.set(C,ft))}function lt(C,et){let ft=l.get(et).get(C);c.get(et)!==ft&&(i.uniformBlockBinding(et,ft,C.__bindingPointIndex),c.set(et,ft))}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},nt=null,it={},d={},f=new WeakMap,p=[],_=null,v=!1,m=null,h=null,E=null,A=null,S=null,R=null,w=null,P=new Bt(0,0,0),F=0,M=!1,y=null,I=null,k=null,H=null,W=null,Gt.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:at,bindFramebuffer:bt,drawBuffers:vt,useProgram:Ot,setBlending:ee,setMaterial:Lt,setFlipSided:Rt,setCullFace:gt,setLineWidth:ne,setPolygonOffset:_t,setScissorTest:Nt,activeTexture:ue,bindTexture:oe,unbindTexture:b,compressedTexImage2D:g,compressedTexImage3D:N,texImage2D:yt,texImage3D:tt,updateUBOMapping:Mt,uniformBlockBinding:lt,texStorage2D:st,texStorage3D:xt,texSubImage2D:X,texSubImage3D:K,compressedTexSubImage2D:G,compressedTexSubImage3D:St,scissor:ht,viewport:Ct,reset:Ut}}function Td(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,g){return p?new OffscreenCanvas(b,g):Vi("canvas")}function v(b,g,N){let X=1,K=oe(b);if((K.width>N||K.height>N)&&(X=N/Math.max(K.width,K.height)),X<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let G=Math.floor(X*K.width),St=Math.floor(X*K.height);d===void 0&&(d=_(G,St));let st=g?_(G,St):d;return st.width=G,st.height=St,st.getContext("2d").drawImage(b,0,0,G,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+G+"x"+St+")."),st}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function m(b){return b.generateMipmaps}function h(b){i.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(b,g,N,X,K=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let G=g;if(g===i.RED&&(N===i.FLOAT&&(G=i.R32F),N===i.HALF_FLOAT&&(G=i.R16F),N===i.UNSIGNED_BYTE&&(G=i.R8)),g===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.R8UI),N===i.UNSIGNED_SHORT&&(G=i.R16UI),N===i.UNSIGNED_INT&&(G=i.R32UI),N===i.BYTE&&(G=i.R8I),N===i.SHORT&&(G=i.R16I),N===i.INT&&(G=i.R32I)),g===i.RG&&(N===i.FLOAT&&(G=i.RG32F),N===i.HALF_FLOAT&&(G=i.RG16F),N===i.UNSIGNED_BYTE&&(G=i.RG8)),g===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RG8UI),N===i.UNSIGNED_SHORT&&(G=i.RG16UI),N===i.UNSIGNED_INT&&(G=i.RG32UI),N===i.BYTE&&(G=i.RG8I),N===i.SHORT&&(G=i.RG16I),N===i.INT&&(G=i.RG32I)),g===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RGB8UI),N===i.UNSIGNED_SHORT&&(G=i.RGB16UI),N===i.UNSIGNED_INT&&(G=i.RGB32UI),N===i.BYTE&&(G=i.RGB8I),N===i.SHORT&&(G=i.RGB16I),N===i.INT&&(G=i.RGB32I)),g===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),N===i.UNSIGNED_INT&&(G=i.RGBA32UI),N===i.BYTE&&(G=i.RGBA8I),N===i.SHORT&&(G=i.RGBA16I),N===i.INT&&(G=i.RGBA32I)),g===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),g===i.RGBA){let St=K?zi:Vt.getTransfer(X);N===i.FLOAT&&(G=i.RGBA32F),N===i.HALF_FLOAT&&(G=i.RGBA16F),N===i.UNSIGNED_BYTE&&(G=St===Zt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function S(b,g){let N;return b?g===null||g===Dn||g===Ti?N=i.DEPTH24_STENCIL8:g===en?N=i.DEPTH32F_STENCIL8:g===bi&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Dn||g===Ti?N=i.DEPTH_COMPONENT24:g===en?N=i.DEPTH_COMPONENT32F:g===bi&&(N=i.DEPTH_COMPONENT16),N}function R(b,g){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ne&&b.minFilter!==He?Math.log2(Math.max(g.width,g.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?g.mipmaps.length:1}function w(b){let g=b.target;g.removeEventListener("dispose",w),F(g),g.isVideoTexture&&u.delete(g)}function P(b){let g=b.target;g.removeEventListener("dispose",P),y(g)}function F(b){let g=n.get(b);if(g.__webglInit===void 0)return;let N=b.source,X=f.get(N);if(X){let K=X[g.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(b),Object.keys(X).length===0&&f.delete(N)}n.remove(b)}function M(b){let g=n.get(b);i.deleteTexture(g.__webglTexture);let N=b.source,X=f.get(N);delete X[g.__cacheKey],a.memory.textures--}function y(b){let g=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(g.__webglFramebuffer[X]))for(let K=0;K<g.__webglFramebuffer[X].length;K++)i.deleteFramebuffer(g.__webglFramebuffer[X][K]);else i.deleteFramebuffer(g.__webglFramebuffer[X]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[X])}else{if(Array.isArray(g.__webglFramebuffer))for(let X=0;X<g.__webglFramebuffer.length;X++)i.deleteFramebuffer(g.__webglFramebuffer[X]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let X=0;X<g.__webglColorRenderbuffer.length;X++)g.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[X]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let N=b.textures;for(let X=0,K=N.length;X<K;X++){let G=n.get(N[X]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(N[X])}n.remove(b)}let I=0;function k(){I=0}function H(){let b=I;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),I+=1,b}function W(b){let g=[];return g.push(b.wrapS),g.push(b.wrapT),g.push(b.wrapR||0),g.push(b.magFilter),g.push(b.minFilter),g.push(b.anisotropy),g.push(b.internalFormat),g.push(b.format),g.push(b.type),g.push(b.generateMipmaps),g.push(b.premultiplyAlpha),g.push(b.flipY),g.push(b.unpackAlignment),g.push(b.colorSpace),g.join()}function Z(b,g){let N=n.get(b);if(b.isVideoTexture&&Nt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){let X=b.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(N,b,g);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+g)}function q(b,g){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){Y(N,b,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+g)}function V(b,g){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){Y(N,b,g);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+g)}function O(b,g){let N=n.get(b);if(b.version>0&&N.__version!==b.version){$(N,b,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+g)}let nt={[V0]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[H0]:i.MIRRORED_REPEAT},it={[Ne]:i.NEAREST,[Ro]:i.NEAREST_MIPMAP_NEAREST,[a0]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[xs]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},ut={[Do]:i.NEVER,[zo]:i.ALWAYS,[Uo]:i.LESS,[na]:i.LEQUAL,[No]:i.EQUAL,[Bo]:i.GEQUAL,[Fo]:i.GREATER,[Oo]:i.NOTEQUAL};function wt(b,g){if(g.type===en&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===He||g.magFilter===xs||g.magFilter===a0||g.magFilter===Ln||g.minFilter===He||g.minFilter===xs||g.minFilter===a0||g.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,nt[g.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,nt[g.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,nt[g.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,it[g.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,it[g.minFilter]),g.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ut[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ne||g.minFilter!==a0&&g.minFilter!==Ln||g.type===en&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Gt(b,g){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,g.addEventListener("dispose",w));let X=g.source,K=f.get(X);K===void 0&&(K={},f.set(X,K));let G=W(g);if(G!==b.__cacheKey){K[G]===void 0&&(K[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),K[G].usedTimes++;let St=K[b.__cacheKey];St!==void 0&&(K[b.__cacheKey].usedTimes--,St.usedTimes===0&&M(g)),b.__cacheKey=G,b.__webglTexture=K[G].texture}return N}function Kt(b,g,N){return Math.floor(Math.floor(b/N)/g)}function Wt(b,g,N,X){let G=b.updateRanges;if(G.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,N,X,g.data);else{G.sort((tt,ht)=>tt.start-ht.start);let St=0;for(let tt=1;tt<G.length;tt++){let ht=G[St],Ct=G[tt],Mt=ht.start+ht.count,lt=Kt(Ct.start,g.width,4),Ut=Kt(ht.start,g.width,4);Ct.start<=Mt+1&&lt===Ut&&Kt(Ct.start+Ct.count-1,g.width,4)===lt?ht.count=Math.max(ht.count,Ct.start+Ct.count-ht.start):(++St,G[St]=Ct)}G.length=St+1;let st=i.getParameter(i.UNPACK_ROW_LENGTH),xt=i.getParameter(i.UNPACK_SKIP_PIXELS),yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let tt=0,ht=G.length;tt<ht;tt++){let Ct=G[tt],Mt=Math.floor(Ct.start/4),lt=Math.ceil(Ct.count/4),Ut=Mt%g.width,C=Math.floor(Mt/g.width),et=lt,rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,C),e.texSubImage2D(i.TEXTURE_2D,0,Ut,C,et,rt,N,X,g.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,st),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function Y(b,g,N){let X=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(X=i.TEXTURE_3D);let K=Gt(b,g),G=g.source;e.bindTexture(X,b.__webglTexture,i.TEXTURE0+N);let St=n.get(G);if(G.version!==St.__version||K===!0){e.activeTexture(i.TEXTURE0+N);let st=Vt.getPrimaries(Vt.workingColorSpace),xt=g.colorSpace===xn?null:Vt.getPrimaries(g.colorSpace),yt=g.colorSpace===xn||st===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let tt=v(g.image,!1,s.maxTextureSize);tt=ue(g,tt);let ht=r.convert(g.format,g.colorSpace),Ct=r.convert(g.type),Mt=A(g.internalFormat,ht,Ct,g.colorSpace,g.isVideoTexture);wt(X,g);let lt,Ut=g.mipmaps,C=g.isVideoTexture!==!0,et=St.__version===void 0||K===!0,rt=G.dataReady,ft=R(g,tt);if(g.isDepthTexture)Mt=S(g.format===Ai,g.type),et&&(C?e.texStorage2D(i.TEXTURE_2D,1,Mt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Mt,tt.width,tt.height,0,ht,Ct,null));else if(g.isDataTexture)if(Ut.length>0){C&&et&&e.texStorage2D(i.TEXTURE_2D,ft,Mt,Ut[0].width,Ut[0].height);for(let Q=0,J=Ut.length;Q<J;Q++)lt=Ut[Q],C?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,lt.width,lt.height,ht,Ct,lt.data):e.texImage2D(i.TEXTURE_2D,Q,Mt,lt.width,lt.height,0,ht,Ct,lt.data);g.generateMipmaps=!1}else C?(et&&e.texStorage2D(i.TEXTURE_2D,ft,Mt,tt.width,tt.height),rt&&Wt(g,tt,ht,Ct)):e.texImage2D(i.TEXTURE_2D,0,Mt,tt.width,tt.height,0,ht,Ct,tt.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){C&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Mt,Ut[0].width,Ut[0].height,tt.depth);for(let Q=0,J=Ut.length;Q<J;Q++)if(lt=Ut[Q],g.format!==Fe)if(ht!==null)if(C){if(rt)if(g.layerUpdates.size>0){let mt=la(lt.width,lt.height,g.format,g.type);for(let Pt of g.layerUpdates){let Qt=lt.data.subarray(Pt*mt/lt.data.BYTES_PER_ELEMENT,(Pt+1)*mt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Pt,lt.width,lt.height,1,ht,Qt)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,lt.width,lt.height,tt.depth,ht,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Mt,lt.width,lt.height,tt.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,lt.width,lt.height,tt.depth,ht,Ct,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Mt,lt.width,lt.height,tt.depth,0,ht,Ct,lt.data)}else{C&&et&&e.texStorage2D(i.TEXTURE_2D,ft,Mt,Ut[0].width,Ut[0].height);for(let Q=0,J=Ut.length;Q<J;Q++)lt=Ut[Q],g.format!==Fe?ht!==null?C?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,lt.width,lt.height,ht,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Mt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,lt.width,lt.height,ht,Ct,lt.data):e.texImage2D(i.TEXTURE_2D,Q,Mt,lt.width,lt.height,0,ht,Ct,lt.data)}else if(g.isDataArrayTexture)if(C){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Mt,tt.width,tt.height,tt.depth),rt)if(g.layerUpdates.size>0){let Q=la(tt.width,tt.height,g.format,g.type);for(let J of g.layerUpdates){let mt=tt.data.subarray(J*Q/tt.data.BYTES_PER_ELEMENT,(J+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,tt.width,tt.height,1,ht,Ct,mt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ht,Ct,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,tt.width,tt.height,tt.depth,0,ht,Ct,tt.data);else if(g.isData3DTexture)C?(et&&e.texStorage3D(i.TEXTURE_3D,ft,Mt,tt.width,tt.height,tt.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ht,Ct,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Mt,tt.width,tt.height,tt.depth,0,ht,Ct,tt.data);else if(g.isFramebufferTexture){if(et)if(C)e.texStorage2D(i.TEXTURE_2D,ft,Mt,tt.width,tt.height);else{let Q=tt.width,J=tt.height;for(let mt=0;mt<ft;mt++)e.texImage2D(i.TEXTURE_2D,mt,Mt,Q,J,0,ht,Ct,null),Q>>=1,J>>=1}}else if(Ut.length>0){if(C&&et){let Q=oe(Ut[0]);e.texStorage2D(i.TEXTURE_2D,ft,Mt,Q.width,Q.height)}for(let Q=0,J=Ut.length;Q<J;Q++)lt=Ut[Q],C?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ht,Ct,lt):e.texImage2D(i.TEXTURE_2D,Q,Mt,ht,Ct,lt);g.generateMipmaps=!1}else if(C){if(et){let Q=oe(tt);e.texStorage2D(i.TEXTURE_2D,ft,Mt,Q.width,Q.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Ct,tt)}else e.texImage2D(i.TEXTURE_2D,0,Mt,ht,Ct,tt);m(g)&&h(X),St.__version=G.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function $(b,g,N){if(g.image.length!==6)return;let X=Gt(b,g),K=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+N);let G=n.get(K);if(K.version!==G.__version||X===!0){e.activeTexture(i.TEXTURE0+N);let St=Vt.getPrimaries(Vt.workingColorSpace),st=g.colorSpace===xn?null:Vt.getPrimaries(g.colorSpace),xt=g.colorSpace===xn||St===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let yt=g.isCompressedTexture||g.image[0].isCompressedTexture,tt=g.image[0]&&g.image[0].isDataTexture,ht=[];for(let J=0;J<6;J++)!yt&&!tt?ht[J]=v(g.image[J],!0,s.maxCubemapSize):ht[J]=tt?g.image[J].image:g.image[J],ht[J]=ue(g,ht[J]);let Ct=ht[0],Mt=r.convert(g.format,g.colorSpace),lt=r.convert(g.type),Ut=A(g.internalFormat,Mt,lt,g.colorSpace),C=g.isVideoTexture!==!0,et=G.__version===void 0||X===!0,rt=K.dataReady,ft=R(g,Ct);wt(i.TEXTURE_CUBE_MAP,g);let Q;if(yt){C&&et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Ut,Ct.width,Ct.height);for(let J=0;J<6;J++){Q=ht[J].mipmaps;for(let mt=0;mt<Q.length;mt++){let Pt=Q[mt];g.format!==Fe?Mt!==null?C?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,Pt.width,Pt.height,Mt,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,Ut,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,Pt.width,Pt.height,Mt,lt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,Ut,Pt.width,Pt.height,0,Mt,lt,Pt.data)}}}else{if(Q=g.mipmaps,C&&et){Q.length>0&&ft++;let J=oe(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Ut,J.width,J.height)}for(let J=0;J<6;J++)if(tt){C?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ht[J].width,ht[J].height,Mt,lt,ht[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ut,ht[J].width,ht[J].height,0,Mt,lt,ht[J].data);for(let mt=0;mt<Q.length;mt++){let Qt=Q[mt].image[J].image;C?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Qt.width,Qt.height,Mt,lt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,Ut,Qt.width,Qt.height,0,Mt,lt,Qt.data)}}else{C?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Mt,lt,ht[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ut,Mt,lt,ht[J]);for(let mt=0;mt<Q.length;mt++){let Pt=Q[mt];C?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Mt,lt,Pt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,Ut,Mt,lt,Pt.image[J])}}}m(g)&&h(i.TEXTURE_CUBE_MAP),G.__version=K.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function at(b,g,N,X,K,G){let St=r.convert(N.format,N.colorSpace),st=r.convert(N.type),xt=A(N.internalFormat,St,st,N.colorSpace),yt=n.get(g),tt=n.get(N);if(tt.__renderTarget=g,!yt.__hasExternalTextures){let ht=Math.max(1,g.width>>G),Ct=Math.max(1,g.height>>G);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,G,xt,ht,Ct,g.depth,0,St,st,null):e.texImage2D(K,G,xt,ht,Ct,0,St,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,K,tt.__webglTexture,0,ne(g)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,K,tt.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(b,g,N){if(i.bindRenderbuffer(i.RENDERBUFFER,b),g.depthBuffer){let X=g.depthTexture,K=X&&X.isDepthTexture?X.type:null,G=S(g.stencilBuffer,K),St=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=ne(g);_t(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,G,g.width,g.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,G,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,G,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,b)}else{let X=g.textures;for(let K=0;K<X.length;K++){let G=X[K],St=r.convert(G.format,G.colorSpace),st=r.convert(G.type),xt=A(G.internalFormat,St,st,G.colorSpace),yt=ne(g);N&&_t(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,xt,g.width,g.height):_t(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,xt,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,xt,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(b,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(g.depthTexture);X.__renderTarget=g,(!X.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Z(g.depthTexture,0);let K=X.__webglTexture,G=ne(g);if(g.depthTexture.format===pi)_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(g.depthTexture.format===Ai)_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ot(b){let g=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==b.depthTexture){let X=b.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),X){let K=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,X.removeEventListener("dispose",K)};X.addEventListener("dispose",K),g.__depthDisposeCallback=K}g.__boundDepthTexture=X}if(b.depthTexture&&!g.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let X=b.texture.mipmaps;X&&X.length>0?vt(g.__webglFramebuffer[0],b):vt(g.__webglFramebuffer,b)}else if(N){g.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[X]),g.__webglDepthbuffer[X]===void 0)g.__webglDepthbuffer[X]=i.createRenderbuffer(),bt(g.__webglDepthbuffer[X],b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=g.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,G)}}else{let X=b.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),bt(g.__webglDepthbuffer,b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,G)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(b,g,N){let X=n.get(b);g!==void 0&&at(X.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ot(b)}function T(b){let g=b.texture,N=n.get(b),X=n.get(g);b.addEventListener("dispose",P);let K=b.textures,G=b.isWebGLCubeRenderTarget===!0,St=K.length>1;if(St||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=g.version,a.memory.textures++),G){N.__webglFramebuffer=[];for(let st=0;st<6;st++)if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer[st]=[];for(let xt=0;xt<g.mipmaps.length;xt++)N.__webglFramebuffer[st][xt]=i.createFramebuffer()}else N.__webglFramebuffer[st]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer=[];for(let st=0;st<g.mipmaps.length;st++)N.__webglFramebuffer[st]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(St)for(let st=0,xt=K.length;st<xt;st++){let yt=n.get(K[st]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&_t(b)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let st=0;st<K.length;st++){let xt=K[st];N.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[st]);let yt=r.convert(xt.format,xt.colorSpace),tt=r.convert(xt.type),ht=A(xt.internalFormat,yt,tt,xt.colorSpace,b.isXRRenderTarget===!0),Ct=ne(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,ht,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,N.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(N.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),wt(i.TEXTURE_CUBE_MAP,g);for(let st=0;st<6;st++)if(g.mipmaps&&g.mipmaps.length>0)for(let xt=0;xt<g.mipmaps.length;xt++)at(N.__webglFramebuffer[st][xt],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,xt);else at(N.__webglFramebuffer[st],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(g)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let st=0,xt=K.length;st<xt;st++){let yt=K[st],tt=n.get(yt),ht=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ht=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,tt.__webglTexture),wt(ht,yt),at(N.__webglFramebuffer,b,yt,i.COLOR_ATTACHMENT0+st,ht,0),m(yt)&&h(ht)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(st=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,X.__webglTexture),wt(st,g),g.mipmaps&&g.mipmaps.length>0)for(let xt=0;xt<g.mipmaps.length;xt++)at(N.__webglFramebuffer[xt],b,g,i.COLOR_ATTACHMENT0,st,xt);else at(N.__webglFramebuffer,b,g,i.COLOR_ATTACHMENT0,st,0);m(g)&&h(st),e.unbindTexture()}b.depthBuffer&&Ot(b)}function ee(b){let g=b.textures;for(let N=0,X=g.length;N<X;N++){let K=g[N];if(m(K)){let G=E(b),St=n.get(K).__webglTexture;e.bindTexture(G,St),h(G),e.unbindTexture()}}}let Lt=[],Rt=[];function gt(b){if(b.samples>0){if(_t(b)===!1){let g=b.textures,N=b.width,X=b.height,K=i.COLOR_BUFFER_BIT,G=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(b),st=g.length>1;if(st)for(let yt=0;yt<g.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer);let xt=b.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let yt=0;yt<g.length;yt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[yt]);let tt=n.get(g[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,N,X,0,0,N,X,K,i.NEAREST),c===!0&&(Lt.length=0,Rt.length=0,Lt.push(i.COLOR_ATTACHMENT0+yt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Lt.push(G),Rt.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let yt=0;yt<g.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,St.__webglColorRenderbuffer[yt]);let tt=n.get(g[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let g=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function ne(b){return Math.min(s.maxSamples,b.samples)}function _t(b){let g=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Nt(b){let g=a.render.frame;u.get(b)!==g&&(u.set(b,g),b.update())}function ue(b,g){let N=b.colorSpace,X=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==Gn&&N!==xn&&(Vt.getTransfer(N)===Zt?(X!==Fe||K!==Ye)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),g}function oe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=V,this.setTextureCube=O,this.rebindTextures=me,this.setupRenderTarget=T,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=at,this.useMultisampledRTT=_t}function Ad(i,t){function e(n,s=xn){let r,a=Vt.getTransfer(s);if(n===Ye)return i.UNSIGNED_BYTE;if(n===ys)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ms)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jr)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$r)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yr)return i.BYTE;if(n===Zr)return i.SHORT;if(n===bi)return i.UNSIGNED_SHORT;if(n===vs)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===Kr)return i.ALPHA;if(n===Qr)return i.RGB;if(n===Fe)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===jr)return i.RED;if(n===Ss)return i.RED_INTEGER;if(n===ta)return i.RG;if(n===bs)return i.RG_INTEGER;if(n===Es)return i.RGBA_INTEGER;if(n===o0||n===l0||n===c0||n===h0)if(a===Zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===o0)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===l0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===c0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===h0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===o0)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===l0)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===c0)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===h0)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ts||n===As||n===ws||n===Cs)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ts)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===As)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ws)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cs)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rs||n===Is||n===Ps)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rs||n===Is)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ps)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ls||n===Ds||n===Us||n===Ns||n===Fs||n===Os||n===Bs||n===zs||n===ks||n===Vs||n===Hs||n===Gs||n===Ws||n===Xs)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ls)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ds)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Us)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ns)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fs)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Os)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bs)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zs)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ks)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vs)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hs)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gs)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ws)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xs)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qs||n===Ys||n===Zs)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qs)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ys)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zs)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Js||n===$s||n===Ks||n===Qs)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Js)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$s)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ks)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qs)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ti?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cd=`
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

}`,Ma=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ji(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:wd,fragmentShader:Cd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sa=class extends fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,_=null,v=typeof XRWebGLBinding<"u",m=new Ma,h={},E=e.getContextAttributes(),A=null,S=null,R=[],w=[],P=new Ht,F=null,M=new fe;M.viewport=new Yt;let y=new fe;y.viewport=new Yt;let I=[M,y],k=new ls,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=R[Y];return $===void 0&&($=new _i,R[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=R[Y];return $===void 0&&($=new _i,R[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=R[Y];return $===void 0&&($=new _i,R[Y]=$),$.getHandSpace()};function Z(Y){let $=w.indexOf(Y.inputSource);if($===-1)return;let at=R[$];at!==void 0&&(at.update(Y.inputSource,Y.frame,l||a),at.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<R.length;Y++){let $=w[Y];$!==null&&(w[Y]=null,R[Y].disconnect($))}H=null,W=null,m.reset();for(let Y in h)delete h[Y];t.setRenderTarget(A),p=null,f=null,d=null,s=null,S=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",V),E.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,bt=null,vt=null;E.depth&&(vt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=E.stencil?Ai:pi,bt=E.stencil?Ti:Dn);let Ot={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Qe(f.textureWidth,f.textureHeight,{format:Fe,type:Ye,depthTexture:new Qi(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let at={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Qe(p.framebufferWidth,p.framebufferHeight,{format:Fe,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let $=0;$<Y.removed.length;$++){let at=Y.removed[$],bt=w.indexOf(at);bt>=0&&(w[bt]=null,R[bt].disconnect(at))}for(let $=0;$<Y.added.length;$++){let at=Y.added[$],bt=w.indexOf(at);if(bt===-1){for(let Ot=0;Ot<R.length;Ot++)if(Ot>=w.length){w.push(at),bt=Ot;break}else if(w[Ot]===null){w[Ot]=at,bt=Ot;break}if(bt===-1)break}let vt=R[bt];vt&&vt.connect(at)}}let O=new U,nt=new U;function it(Y,$,at){O.setFromMatrixPosition($.matrixWorld),nt.setFromMatrixPosition(at.matrixWorld);let bt=O.distanceTo(nt),vt=$.projectionMatrix.elements,Ot=at.projectionMatrix.elements,me=vt[14]/(vt[10]-1),T=vt[14]/(vt[10]+1),ee=(vt[9]+1)/vt[5],Lt=(vt[9]-1)/vt[5],Rt=(vt[8]-1)/vt[0],gt=(Ot[8]+1)/Ot[0],ne=me*Rt,_t=me*gt,Nt=bt/(-Rt+gt),ue=Nt*-Rt;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ue),Y.translateZ(Nt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let oe=me+Nt,b=T+Nt,g=ne-ue,N=_t+(bt-ue),X=ee*T/b*oe,K=Lt*T/b*oe;Y.projectionMatrix.makePerspective(g,N,X,K,oe,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ut(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,at=Y.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(at=m.depthFar)),k.near=y.near=M.near=$,k.far=y.far=M.far=at,(H!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),H=k.near,W=k.far),k.layers.mask=Y.layers.mask|6,M.layers.mask=k.layers.mask&3,y.layers.mask=k.layers.mask&5;let bt=Y.parent,vt=k.cameras;ut(k,bt);for(let Ot=0;Ot<vt.length;Ot++)ut(vt[Ot],bt);vt.length===2?it(k,M,y):k.projectionMatrix.copy(M.projectionMatrix),wt(Y,k,bt)};function wt(Y,$,at){at===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(at.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=W0*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Y){return h[Y]};let Gt=null;function Kt(Y,$){if(u=$.getViewerPose(l||a),_=$,u!==null){let at=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let bt=!1;at.length!==k.cameras.length&&(k.cameras.length=0,bt=!0);for(let T=0;T<at.length;T++){let ee=at[T],Lt=null;if(p!==null)Lt=p.getViewport(ee);else{let gt=d.getViewSubImage(f,ee);Lt=gt.viewport,T===0&&(t.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(S))}let Rt=I[T];Rt===void 0&&(Rt=new fe,Rt.layers.enable(T),Rt.viewport=new Yt,I[T]=Rt),Rt.matrix.fromArray(ee.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(ee.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),T===0&&(k.matrix.copy(Rt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),bt===!0&&k.cameras.push(Rt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let T=d.getDepthInformation(at[0]);T&&T.isValid&&T.texture&&m.init(T,s.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let T=0;T<at.length;T++){let ee=at[T].camera;if(ee){let Lt=h[ee];Lt||(Lt=new ji,h[ee]=Lt);let Rt=d.getCameraImage(ee);Lt.sourceTexture=Rt}}}}for(let at=0;at<R.length;at++){let bt=w[at],vt=R[at];bt!==null&&vt!==void 0&&vt.update(bt,$,l||a)}Gt&&Gt(Y,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),_=null}let Wt=new pl;Wt.setAnimationLoop(Kt),this.setAnimationLoop=function(Y){Gt=Y},this.dispose=function(){}}},Kn=new Ge,Rd=new re;function Id(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,ra(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,E,A,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,S)):h.isMeshMatcapMaterial?(r(m,h),_(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),v(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?c(m,h,E,A):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Se&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Se&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let E=t.get(h),A=E.envMap,S=E.envMapRotation;A&&(m.envMap.value=A,Kn.copy(S),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),m.envMapRotation.value.setFromMatrix4(Rd.makeRotationFromEuler(Kn)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,E,A){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*E,m.scale.value=A*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,E){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Se&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){let E=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pd(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,A){let S=A.program;n.uniformBlockBinding(E,S)}function l(E,A){let S=s[E.id];S===void 0&&(_(E),S=u(E),s[E.id]=S,E.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(E,R);let w=t.render.frame;r[E.id]!==w&&(f(E),r[E.id]=w)}function u(E){let A=d();E.__bindingPointIndex=A;let S=i.createBuffer(),R=E.__size,w=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,S),S}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let A=s[E.id],S=E.uniforms,R=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,P=S.length;w<P;w++){let F=Array.isArray(S[w])?S[w]:[S[w]];for(let M=0,y=F.length;M<y;M++){let I=F[M];if(p(I,w,M,R)===!0){let k=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],W=0;for(let Z=0;Z<H.length;Z++){let q=H[Z],V=v(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,k+W,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,W),W+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,A,S,R){let w=E.value,P=A+"_"+S;if(R[P]===void 0)return typeof w=="number"||typeof w=="boolean"?R[P]=w:R[P]=w.clone(),!0;{let F=R[P];if(typeof w=="number"||typeof w=="boolean"){if(F!==w)return R[P]=w,!0}else if(F.equals(w)===!1)return F.copy(w),!0}return!1}function _(E){let A=E.uniforms,S=0,R=16;for(let P=0,F=A.length;P<F;P++){let M=Array.isArray(A[P])?A[P]:[A[P]];for(let y=0,I=M.length;y<I;y++){let k=M[y],H=Array.isArray(k.value)?k.value:[k.value];for(let W=0,Z=H.length;W<Z;W++){let q=H[W],V=v(q),O=S%R,nt=O%V.boundary,it=O+nt;S+=nt,it!==0&&R-it<V.storage&&(S+=R-it),k.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=V.storage}}}let w=S%R;return w>0&&(S+=R-w),E.__size=S,E.__cache={},this}function v(E){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=48,A.storage=48):E.isMatrix4?(A.boundary=64,A.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),A}function m(E){let A=E.target;A.removeEventListener("dispose",m);let S=a.indexOf(A.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function h(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}var ir=class{constructor(t={}){let{canvas:e=ko(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=new Uint32Array(4),v=new Int32Array(4),m=null,h=null,E=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,R=!1;this._outputColorSpace=Me;let w=0,P=0,F=null,M=-1,y=null,I=new Yt,k=new Yt,H=null,W=new Bt(0),Z=0,q=e.width,V=e.height,O=1,nt=null,it=null,ut=new Yt(0,0,q,V),wt=new Yt(0,0,q,V),Gt=!1,Kt=new xi,Wt=!1,Y=!1,$=new re,at=new U,bt=new Yt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function me(){return F===null?O:1}let T=n;function ee(x,L){return e.getContext(x,L)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",Q,!1),T===null){let L="webgl2";if(T=ee(L,x),T===null)throw ee(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Lt,Rt,gt,ne,_t,Nt,ue,oe,b,g,N,X,K,G,St,st,xt,yt,tt,ht,Ct,Mt,lt,Ut;function C(){Lt=new J1(T),Lt.init(),Mt=new Ad(T,Lt),Rt=new H1(T,Lt,t,Mt),gt=new Ed(T,Lt),Rt.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),ne=new Q1(T),_t=new ud,Nt=new Td(T,Lt,gt,_t,Rt,Mt,ne),ue=new W1(S),oe=new Z1(S),b=new sc(T),lt=new k1(T,b),g=new $1(T,b,ne,lt),N=new tu(T,g,b,ne),tt=new j1(T,Rt,Nt),st=new G1(_t),X=new hd(S,ue,oe,Lt,Rt,lt,st),K=new Id(S,_t),G=new fd,St=new vd(Lt),yt=new z1(S,ue,oe,gt,N,p,c),xt=new Sd(S,N,Rt),Ut=new Pd(T,ne,Rt,gt),ht=new V1(T,Lt,ne),Ct=new K1(T,Lt,ne),ne.programs=X.programs,S.capabilities=Rt,S.extensions=Lt,S.properties=_t,S.renderLists=G,S.shadowMap=xt,S.state=gt,S.info=ne}C();let et=new Sa(S,T);this.xr=et,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let x=Lt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Lt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(x){x!==void 0&&(O=x,this.setSize(q,V,!1))},this.getSize=function(x){return x.set(q,V)},this.setSize=function(x,L,B=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=x,V=L,e.width=Math.floor(x*O),e.height=Math.floor(L*O),B===!0&&(e.style.width=x+"px",e.style.height=L+"px"),this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set(q*O,V*O).floor()},this.setDrawingBufferSize=function(x,L,B){q=x,V=L,O=B,e.width=Math.floor(x*B),e.height=Math.floor(L*B),this.setViewport(0,0,x,L)},this.getCurrentViewport=function(x){return x.copy(I)},this.getViewport=function(x){return x.copy(ut)},this.setViewport=function(x,L,B,z){x.isVector4?ut.set(x.x,x.y,x.z,x.w):ut.set(x,L,B,z),gt.viewport(I.copy(ut).multiplyScalar(O).round())},this.getScissor=function(x){return x.copy(wt)},this.setScissor=function(x,L,B,z){x.isVector4?wt.set(x.x,x.y,x.z,x.w):wt.set(x,L,B,z),gt.scissor(k.copy(wt).multiplyScalar(O).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(x){gt.setScissorTest(Gt=x)},this.setOpaqueSort=function(x){nt=x},this.setTransparentSort=function(x){it=x},this.getClearColor=function(x){return x.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(x=!0,L=!0,B=!0){let z=0;if(x){let D=!1;if(F!==null){let j=F.texture.format;D=j===Es||j===bs||j===Ss}if(D){let j=F.texture.type,ct=j===Ye||j===Dn||j===bi||j===Ti||j===ys||j===Ms,pt=yt.getClearColor(),dt=yt.getClearAlpha(),At=pt.r,It=pt.g,Et=pt.b;ct?(_[0]=At,_[1]=It,_[2]=Et,_[3]=dt,T.clearBufferuiv(T.COLOR,0,_)):(v[0]=At,v[1]=It,v[2]=Et,v[3]=dt,T.clearBufferiv(T.COLOR,0,v))}else z|=T.COLOR_BUFFER_BIT}L&&(z|=T.DEPTH_BUFFER_BIT),B&&(z|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),yt.dispose(),G.dispose(),St.dispose(),_t.dispose(),ue.dispose(),oe.dispose(),N.dispose(),lt.dispose(),Ut.dispose(),X.dispose(),et.dispose(),et.removeEventListener("sessionstart",Ze),et.removeEventListener("sessionend",Ea),Un.stop()};function rt(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let x=ne.autoReset,L=xt.enabled,B=xt.autoUpdate,z=xt.needsUpdate,D=xt.type;C(),ne.autoReset=x,xt.enabled=L,xt.autoUpdate=B,xt.needsUpdate=z,xt.type=D}function Q(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function J(x){let L=x.target;L.removeEventListener("dispose",J),mt(L)}function mt(x){Pt(x),_t.remove(x)}function Pt(x){let L=_t.get(x).programs;L!==void 0&&(L.forEach(function(B){X.releaseProgram(B)}),x.isShaderMaterial&&X.releaseShaderCache(x))}this.renderBufferDirect=function(x,L,B,z,D,j){L===null&&(L=vt);let ct=D.isMesh&&D.matrixWorld.determinant()<0,pt=vl(x,L,B,z,D);gt.setMaterial(z,ct);let dt=B.index,At=1;if(z.wireframe===!0){if(dt=g.getWireframeAttribute(B),dt===void 0)return;At=2}let It=B.drawRange,Et=B.attributes.position,zt=It.start*At,Jt=(It.start+It.count)*At;j!==null&&(zt=Math.max(zt,j.start*At),Jt=Math.min(Jt,(j.start+j.count)*At)),dt!==null?(zt=Math.max(zt,0),Jt=Math.min(Jt,dt.count)):Et!=null&&(zt=Math.max(zt,0),Jt=Math.min(Jt,Et.count));let ae=Jt-zt;if(ae<0||ae===1/0)return;lt.setup(D,z,pt,B,dt);let jt,$t=ht;if(dt!==null&&(jt=b.get(dt),$t=Ct,$t.setIndex(jt)),D.isMesh)z.wireframe===!0?(gt.setLineWidth(z.wireframeLinewidth*me()),$t.setMode(T.LINES)):$t.setMode(T.TRIANGLES);else if(D.isLine){let Tt=z.linewidth;Tt===void 0&&(Tt=1),gt.setLineWidth(Tt*me()),D.isLineSegments?$t.setMode(T.LINES):D.isLineLoop?$t.setMode(T.LINE_LOOP):$t.setMode(T.LINE_STRIP)}else D.isPoints?$t.setMode(T.POINTS):D.isSprite&&$t.setMode(T.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)mi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$t.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))$t.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Tt=D._multiDrawStarts,ie=D._multiDrawCounts,Xt=D._multiDrawCount,we=dt?b.get(dt).bytesPerElement:1,ti=_t.get(z).currentProgram.getUniforms();for(let Ce=0;Ce<Xt;Ce++)ti.setValue(T,"_gl_DrawID",Ce),$t.render(Tt[Ce]/we,ie[Ce])}else if(D.isInstancedMesh)$t.renderInstances(zt,ae,D.count);else if(B.isInstancedBufferGeometry){let Tt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ie=Math.min(B.instanceCount,Tt);$t.renderInstances(zt,ae,ie)}else $t.render(zt,ae)};function Qt(x,L,B){x.transparent===!0&&x.side===tn&&x.forceSinglePass===!1?(x.side=Se,x.needsUpdate=!0,_0(x,L,B),x.side=dn,x.needsUpdate=!0,_0(x,L,B),x.side=tn):_0(x,L,B)}this.compile=function(x,L,B=null){B===null&&(B=x),h=St.get(B),h.init(L),A.push(h),B.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(h.pushLight(D),D.castShadow&&h.pushShadow(D))}),x!==B&&x.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(h.pushLight(D),D.castShadow&&h.pushShadow(D))}),h.setupLights();let z=new Set;return x.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let j=D.material;if(j)if(Array.isArray(j))for(let ct=0;ct<j.length;ct++){let pt=j[ct];Qt(pt,B,D),z.add(pt)}else Qt(j,B,D),z.add(j)}),h=A.pop(),z},this.compileAsync=function(x,L,B=null){let z=this.compile(x,L,B);return new Promise(D=>{function j(){if(z.forEach(function(ct){_t.get(ct).currentProgram.isReady()&&z.delete(ct)}),z.size===0){D(x);return}setTimeout(j,10)}Lt.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let qt=null;function rn(x){qt&&qt(x)}function Ze(){Un.stop()}function Ea(){Un.start()}let Un=new pl;Un.setAnimationLoop(rn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(x){qt=x,et.setAnimationLoop(x),x===null?Un.stop():Un.start()},et.addEventListener("sessionstart",Ze),et.addEventListener("sessionend",Ea),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(L),L=et.getCamera()),x.isScene===!0&&x.onBeforeRender(S,x,L,F),h=St.get(x,A.length),h.init(L),A.push(h),$.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Kt.setFromProjectionMatrix($,Ve,L.reversedDepth),Y=this.localClippingEnabled,Wt=st.init(this.clippingPlanes,Y),m=G.get(x,E.length),m.init(),E.push(m),et.enabled===!0&&et.isPresenting===!0){let j=S.xr.getDepthSensingMesh();j!==null&&rr(j,L,-1/0,S.sortObjects)}rr(x,L,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(nt,it),Ot=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ot&&yt.addToRenderList(m,x),this.info.render.frame++,Wt===!0&&st.beginShadows();let B=h.state.shadowsArray;xt.render(B,x,L),Wt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,D=m.transmissive;if(h.setupLights(),L.isArrayCamera){let j=L.cameras;if(D.length>0)for(let ct=0,pt=j.length;ct<pt;ct++){let dt=j[ct];Aa(z,D,x,dt)}Ot&&yt.render(x);for(let ct=0,pt=j.length;ct<pt;ct++){let dt=j[ct];Ta(m,x,dt,dt.viewport)}}else D.length>0&&Aa(z,D,x,L),Ot&&yt.render(x),Ta(m,x,L);F!==null&&P===0&&(Nt.updateMultisampleRenderTarget(F),Nt.updateRenderTargetMipmap(F)),x.isScene===!0&&x.onAfterRender(S,x,L),lt.resetDefaultState(),M=-1,y=null,A.pop(),A.length>0?(h=A[A.length-1],Wt===!0&&st.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function rr(x,L,B,z){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)B=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(L);else if(x.isLight)h.pushLight(x),x.castShadow&&h.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Kt.intersectsSprite(x)){z&&bt.setFromMatrixPosition(x.matrixWorld).applyMatrix4($);let ct=N.update(x),pt=x.material;pt.visible&&m.push(x,ct,pt,B,bt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Kt.intersectsObject(x))){let ct=N.update(x),pt=x.material;if(z&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),bt.copy(x.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),bt.copy(ct.boundingSphere.center)),bt.applyMatrix4(x.matrixWorld).applyMatrix4($)),Array.isArray(pt)){let dt=ct.groups;for(let At=0,It=dt.length;At<It;At++){let Et=dt[At],zt=pt[Et.materialIndex];zt&&zt.visible&&m.push(x,ct,zt,B,bt.z,Et)}}else pt.visible&&m.push(x,ct,pt,B,bt.z,null)}}let j=x.children;for(let ct=0,pt=j.length;ct<pt;ct++)rr(j[ct],L,B,z)}function Ta(x,L,B,z){let D=x.opaque,j=x.transmissive,ct=x.transparent;h.setupLightsView(B),Wt===!0&&st.setGlobalState(S.clippingPlanes,B),z&&gt.viewport(I.copy(z)),D.length>0&&g0(D,L,B),j.length>0&&g0(j,L,B),ct.length>0&&g0(ct,L,B),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Aa(x,L,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[z.id]===void 0&&(h.state.transmissionRenderTarget[z.id]=new Qe(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?Ei:Ye,minFilter:Ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let j=h.state.transmissionRenderTarget[z.id],ct=z.viewport||I;j.setSize(ct.z*S.transmissionResolutionScale,ct.w*S.transmissionResolutionScale);let pt=S.getRenderTarget(),dt=S.getActiveCubeFace(),At=S.getActiveMipmapLevel();S.setRenderTarget(j),S.getClearColor(W),Z=S.getClearAlpha(),Z<1&&S.setClearColor(16777215,.5),S.clear(),Ot&&yt.render(B);let It=S.toneMapping;S.toneMapping=_n;let Et=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),h.setupLightsView(z),Wt===!0&&st.setGlobalState(S.clippingPlanes,z),g0(x,B,z),Nt.updateMultisampleRenderTarget(j),Nt.updateRenderTargetMipmap(j),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Jt=0,ae=L.length;Jt<ae;Jt++){let jt=L[Jt],$t=jt.object,Tt=jt.geometry,ie=jt.material,Xt=jt.group;if(ie.side===tn&&$t.layers.test(z.layers)){let we=ie.side;ie.side=Se,ie.needsUpdate=!0,wa($t,B,z,Tt,ie,Xt),ie.side=we,ie.needsUpdate=!0,zt=!0}}zt===!0&&(Nt.updateMultisampleRenderTarget(j),Nt.updateRenderTargetMipmap(j))}S.setRenderTarget(pt,dt,At),S.setClearColor(W,Z),Et!==void 0&&(z.viewport=Et),S.toneMapping=It}function g0(x,L,B){let z=L.isScene===!0?L.overrideMaterial:null;for(let D=0,j=x.length;D<j;D++){let ct=x[D],pt=ct.object,dt=ct.geometry,At=ct.group,It=ct.material;It.allowOverride===!0&&z!==null&&(It=z),pt.layers.test(B.layers)&&wa(pt,L,B,dt,It,At)}}function wa(x,L,B,z,D,j){x.onBeforeRender(S,L,B,z,D,j),x.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),D.onBeforeRender(S,L,B,z,x,j),D.transparent===!0&&D.side===tn&&D.forceSinglePass===!1?(D.side=Se,D.needsUpdate=!0,S.renderBufferDirect(B,L,z,D,x,j),D.side=dn,D.needsUpdate=!0,S.renderBufferDirect(B,L,z,D,x,j),D.side=tn):S.renderBufferDirect(B,L,z,D,x,j),x.onAfterRender(S,L,B,z,D,j)}function _0(x,L,B){L.isScene!==!0&&(L=vt);let z=_t.get(x),D=h.state.lights,j=h.state.shadowsArray,ct=D.state.version,pt=X.getParameters(x,D.state,j,L,B),dt=X.getProgramCacheKey(pt),At=z.programs;z.environment=x.isMeshStandardMaterial?L.environment:null,z.fog=L.fog,z.envMap=(x.isMeshStandardMaterial?oe:ue).get(x.envMap||z.environment),z.envMapRotation=z.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,At===void 0&&(x.addEventListener("dispose",J),At=new Map,z.programs=At);let It=At.get(dt);if(It!==void 0){if(z.currentProgram===It&&z.lightsStateVersion===ct)return Ra(x,pt),It}else pt.uniforms=X.getUniforms(x),x.onBeforeCompile(pt,S),It=X.acquireProgram(pt,dt),At.set(dt,It),z.uniforms=pt.uniforms;let Et=z.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Et.clippingPlanes=st.uniform),Ra(x,pt),z.needsLights=Ml(x),z.lightsStateVersion=ct,z.needsLights&&(Et.ambientLightColor.value=D.state.ambient,Et.lightProbe.value=D.state.probe,Et.directionalLights.value=D.state.directional,Et.directionalLightShadows.value=D.state.directionalShadow,Et.spotLights.value=D.state.spot,Et.spotLightShadows.value=D.state.spotShadow,Et.rectAreaLights.value=D.state.rectArea,Et.ltc_1.value=D.state.rectAreaLTC1,Et.ltc_2.value=D.state.rectAreaLTC2,Et.pointLights.value=D.state.point,Et.pointLightShadows.value=D.state.pointShadow,Et.hemisphereLights.value=D.state.hemi,Et.directionalShadowMap.value=D.state.directionalShadowMap,Et.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Et.spotShadowMap.value=D.state.spotShadowMap,Et.spotLightMatrix.value=D.state.spotLightMatrix,Et.spotLightMap.value=D.state.spotLightMap,Et.pointShadowMap.value=D.state.pointShadowMap,Et.pointShadowMatrix.value=D.state.pointShadowMatrix),z.currentProgram=It,z.uniformsList=null,It}function Ca(x){if(x.uniformsList===null){let L=x.currentProgram.getUniforms();x.uniformsList=Ri.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function Ra(x,L){let B=_t.get(x);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.batchingColor=L.batchingColor,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function vl(x,L,B,z,D){L.isScene!==!0&&(L=vt),Nt.resetTextureUnits();let j=L.fog,ct=z.isMeshStandardMaterial?L.environment:null,pt=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Gn,dt=(z.isMeshStandardMaterial?oe:ue).get(z.envMap||ct),At=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,It=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Et=!!B.morphAttributes.position,zt=!!B.morphAttributes.normal,Jt=!!B.morphAttributes.color,ae=_n;z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ae=S.toneMapping);let jt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$t=jt!==void 0?jt.length:0,Tt=_t.get(z),ie=h.state.lights;if(Wt===!0&&(Y===!0||x!==y)){let ye=x===y&&z.id===M;st.setState(z,x,ye)}let Xt=!1;z.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ie.state.version||Tt.outputColorSpace!==pt||D.isBatchedMesh&&Tt.batching===!1||!D.isBatchedMesh&&Tt.batching===!0||D.isBatchedMesh&&Tt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Tt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Tt.instancing===!1||!D.isInstancedMesh&&Tt.instancing===!0||D.isSkinnedMesh&&Tt.skinning===!1||!D.isSkinnedMesh&&Tt.skinning===!0||D.isInstancedMesh&&Tt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Tt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Tt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Tt.instancingMorph===!1&&D.morphTexture!==null||Tt.envMap!==dt||z.fog===!0&&Tt.fog!==j||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==st.numPlanes||Tt.numIntersection!==st.numIntersection)||Tt.vertexAlphas!==At||Tt.vertexTangents!==It||Tt.morphTargets!==Et||Tt.morphNormals!==zt||Tt.morphColors!==Jt||Tt.toneMapping!==ae||Tt.morphTargetsCount!==$t)&&(Xt=!0):(Xt=!0,Tt.__version=z.version);let we=Tt.currentProgram;Xt===!0&&(we=_0(z,L,D));let ti=!1,Ce=!1,Pi=!1,se=we.getUniforms(),Le=Tt.uniforms;if(gt.useProgram(we.program)&&(ti=!0,Ce=!0,Pi=!0),z.id!==M&&(M=z.id,Ce=!0),ti||y!==x){gt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),se.setValue(T,"projectionMatrix",x.projectionMatrix),se.setValue(T,"viewMatrix",x.matrixWorldInverse);let be=se.map.cameraPosition;be!==void 0&&be.setValue(T,at.setFromMatrixPosition(x.matrixWorld)),Rt.logarithmicDepthBuffer&&se.setValue(T,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&se.setValue(T,"isOrthographic",x.isOrthographicCamera===!0),y!==x&&(y=x,Ce=!0,Pi=!0)}if(D.isSkinnedMesh){se.setOptional(T,D,"bindMatrix"),se.setOptional(T,D,"bindMatrixInverse");let ye=D.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),se.setValue(T,"boneTexture",ye.boneTexture,Nt))}D.isBatchedMesh&&(se.setOptional(T,D,"batchingTexture"),se.setValue(T,"batchingTexture",D._matricesTexture,Nt),se.setOptional(T,D,"batchingIdTexture"),se.setValue(T,"batchingIdTexture",D._indirectTexture,Nt),se.setOptional(T,D,"batchingColorTexture"),D._colorsTexture!==null&&se.setValue(T,"batchingColorTexture",D._colorsTexture,Nt));let De=B.morphAttributes;if((De.position!==void 0||De.normal!==void 0||De.color!==void 0)&&tt.update(D,B,we),(Ce||Tt.receiveShadow!==D.receiveShadow)&&(Tt.receiveShadow=D.receiveShadow,se.setValue(T,"receiveShadow",D.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Le.envMap.value=dt,Le.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&L.environment!==null&&(Le.envMapIntensity.value=L.environmentIntensity),Ce&&(se.setValue(T,"toneMappingExposure",S.toneMappingExposure),Tt.needsLights&&yl(Le,Pi),j&&z.fog===!0&&K.refreshFogUniforms(Le,j),K.refreshMaterialUniforms(Le,z,O,V,h.state.transmissionRenderTarget[x.id]),Ri.upload(T,Ca(Tt),Le,Nt)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ri.upload(T,Ca(Tt),Le,Nt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&se.setValue(T,"center",D.center),se.setValue(T,"modelViewMatrix",D.modelViewMatrix),se.setValue(T,"normalMatrix",D.normalMatrix),se.setValue(T,"modelMatrix",D.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let ye=z.uniformsGroups;for(let be=0,ar=ye.length;be<ar;be++){let Nn=ye[be];Ut.update(Nn,we),Ut.bind(Nn,we)}}return we}function yl(x,L){x.ambientLightColor.needsUpdate=L,x.lightProbe.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function Ml(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(x,L,B){let z=_t.get(x);z.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),_t.get(x.texture).__webglTexture=L,_t.get(x.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,L){let B=_t.get(x);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0};let Sl=T.createFramebuffer();this.setRenderTarget=function(x,L=0,B=0){F=x,w=L,P=B;let z=!0,D=null,j=!1,ct=!1;if(x){let dt=_t.get(x);if(dt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(T.FRAMEBUFFER,null),z=!1;else if(dt.__webglFramebuffer===void 0)Nt.setupRenderTarget(x);else if(dt.__hasExternalTextures)Nt.rebindTextures(x,_t.get(x.texture).__webglTexture,_t.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Et=x.depthTexture;if(dt.__boundDepthTexture!==Et){if(Et!==null&&_t.has(Et)&&(x.width!==Et.image.width||x.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(x)}}let At=x.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(ct=!0);let It=_t.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(It[L])?D=It[L][B]:D=It[L],j=!0):x.samples>0&&Nt.useMultisampledRTT(x)===!1?D=_t.get(x).__webglMultisampledFramebuffer:Array.isArray(It)?D=It[B]:D=It,I.copy(x.viewport),k.copy(x.scissor),H=x.scissorTest}else I.copy(ut).multiplyScalar(O).floor(),k.copy(wt).multiplyScalar(O).floor(),H=Gt;if(B!==0&&(D=Sl),gt.bindFramebuffer(T.FRAMEBUFFER,D)&&z&&gt.drawBuffers(x,D),gt.viewport(I),gt.scissor(k),gt.setScissorTest(H),j){let dt=_t.get(x.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+L,dt.__webglTexture,B)}else if(ct){let dt=L;for(let At=0;At<x.textures.length;At++){let It=_t.get(x.textures[At]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+At,It.__webglTexture,B,dt)}}else if(x!==null&&B!==0){let dt=_t.get(x.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,dt.__webglTexture,B)}M=-1},this.readRenderTargetPixels=function(x,L,B,z,D,j,ct,pt=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=_t.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(dt=dt[ct]),dt){gt.bindFramebuffer(T.FRAMEBUFFER,dt);try{let At=x.textures[pt],It=At.format,Et=At.type;if(!Rt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=x.width-z&&B>=0&&B<=x.height-D&&(x.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+pt),T.readPixels(L,B,z,D,Mt.convert(It),Mt.convert(Et),j))}finally{let At=F!==null?_t.get(F).__webglFramebuffer:null;gt.bindFramebuffer(T.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(x,L,B,z,D,j,ct,pt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=_t.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(dt=dt[ct]),dt)if(L>=0&&L<=x.width-z&&B>=0&&B<=x.height-D){gt.bindFramebuffer(T.FRAMEBUFFER,dt);let At=x.textures[pt],It=At.format,Et=At.type;if(!Rt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,zt),T.bufferData(T.PIXEL_PACK_BUFFER,j.byteLength,T.STREAM_READ),x.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+pt),T.readPixels(L,B,z,D,Mt.convert(It),Mt.convert(Et),0);let Jt=F!==null?_t.get(F).__webglFramebuffer:null;gt.bindFramebuffer(T.FRAMEBUFFER,Jt);let ae=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Vo(T,ae,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,zt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,j),T.deleteBuffer(zt),T.deleteSync(ae),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,L=null,B=0){let z=Math.pow(2,-B),D=Math.floor(x.image.width*z),j=Math.floor(x.image.height*z),ct=L!==null?L.x:0,pt=L!==null?L.y:0;Nt.setTexture2D(x,0),T.copyTexSubImage2D(T.TEXTURE_2D,B,0,0,ct,pt,D,j),gt.unbindTexture()};let bl=T.createFramebuffer(),El=T.createFramebuffer();this.copyTextureToTexture=function(x,L,B=null,z=null,D=0,j=null){j===null&&(D!==0?(mi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=D,D=0):j=0);let ct,pt,dt,At,It,Et,zt,Jt,ae,jt=x.isCompressedTexture?x.mipmaps[j]:x.image;if(B!==null)ct=B.max.x-B.min.x,pt=B.max.y-B.min.y,dt=B.isBox3?B.max.z-B.min.z:1,At=B.min.x,It=B.min.y,Et=B.isBox3?B.min.z:0;else{let De=Math.pow(2,-D);ct=Math.floor(jt.width*De),pt=Math.floor(jt.height*De),x.isDataArrayTexture?dt=jt.depth:x.isData3DTexture?dt=Math.floor(jt.depth*De):dt=1,At=0,It=0,Et=0}z!==null?(zt=z.x,Jt=z.y,ae=z.z):(zt=0,Jt=0,ae=0);let $t=Mt.convert(L.format),Tt=Mt.convert(L.type),ie;L.isData3DTexture?(Nt.setTexture3D(L,0),ie=T.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Nt.setTexture2DArray(L,0),ie=T.TEXTURE_2D_ARRAY):(Nt.setTexture2D(L,0),ie=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,L.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,L.unpackAlignment);let Xt=T.getParameter(T.UNPACK_ROW_LENGTH),we=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ti=T.getParameter(T.UNPACK_SKIP_PIXELS),Ce=T.getParameter(T.UNPACK_SKIP_ROWS),Pi=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,jt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,jt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,At),T.pixelStorei(T.UNPACK_SKIP_ROWS,It),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Et);let se=x.isDataArrayTexture||x.isData3DTexture,Le=L.isDataArrayTexture||L.isData3DTexture;if(x.isDepthTexture){let De=_t.get(x),ye=_t.get(L),be=_t.get(De.__renderTarget),ar=_t.get(ye.__renderTarget);gt.bindFramebuffer(T.READ_FRAMEBUFFER,be.__webglFramebuffer),gt.bindFramebuffer(T.DRAW_FRAMEBUFFER,ar.__webglFramebuffer);for(let Nn=0;Nn<dt;Nn++)se&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_t.get(x).__webglTexture,D,Et+Nn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_t.get(L).__webglTexture,j,ae+Nn)),T.blitFramebuffer(At,It,ct,pt,zt,Jt,ct,pt,T.DEPTH_BUFFER_BIT,T.NEAREST);gt.bindFramebuffer(T.READ_FRAMEBUFFER,null),gt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(D!==0||x.isRenderTargetTexture||_t.has(x)){let De=_t.get(x),ye=_t.get(L);gt.bindFramebuffer(T.READ_FRAMEBUFFER,bl),gt.bindFramebuffer(T.DRAW_FRAMEBUFFER,El);for(let be=0;be<dt;be++)se?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,De.__webglTexture,D,Et+be):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,De.__webglTexture,D),Le?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ye.__webglTexture,j,ae+be):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ye.__webglTexture,j),D!==0?T.blitFramebuffer(At,It,ct,pt,zt,Jt,ct,pt,T.COLOR_BUFFER_BIT,T.NEAREST):Le?T.copyTexSubImage3D(ie,j,zt,Jt,ae+be,At,It,ct,pt):T.copyTexSubImage2D(ie,j,zt,Jt,At,It,ct,pt);gt.bindFramebuffer(T.READ_FRAMEBUFFER,null),gt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Le?x.isDataTexture||x.isData3DTexture?T.texSubImage3D(ie,j,zt,Jt,ae,ct,pt,dt,$t,Tt,jt.data):L.isCompressedArrayTexture?T.compressedTexSubImage3D(ie,j,zt,Jt,ae,ct,pt,dt,$t,jt.data):T.texSubImage3D(ie,j,zt,Jt,ae,ct,pt,dt,$t,Tt,jt):x.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,j,zt,Jt,ct,pt,$t,Tt,jt.data):x.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,j,zt,Jt,jt.width,jt.height,$t,jt.data):T.texSubImage2D(T.TEXTURE_2D,j,zt,Jt,ct,pt,$t,Tt,jt);T.pixelStorei(T.UNPACK_ROW_LENGTH,Xt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,we),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ti),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ce),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Pi),j===0&&L.generateMipmaps&&T.generateMipmap(ie),gt.unbindTexture()},this.initRenderTarget=function(x){_t.get(x).__webglFramebuffer===void 0&&Nt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Nt.setTextureCube(x,0):x.isData3DTexture?Nt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Nt.setTexture2DArray(x,0):Nt.setTexture2D(x,0),gt.unbindTexture()},this.resetState=function(){w=0,P=0,F=null,gt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ve}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}};var f0=new U;function Oe(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;f0.copy(t),f0[n]=0,f0.normalize();let l=.5*a/(a+o),u=1-f0.angleTo(i)/c;return Math.sign(f0[e])===1?u*l:o/(a+o)+l+l*(1-u)}var p0=class i extends Xe{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new U,l=new U,u=new U(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,_=d.length/6,v=new U,m=.5/a;for(let h=0,E=0;h<d.length;h+=3,E+=2)switch(c.fromArray(d,h),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[h+0]=u.x*Math.sign(c.x)+l.x*r,d[h+1]=u.y*Math.sign(c.y)+l.y*r,d[h+2]=u.z*Math.sign(c.z)+l.z*r,f[h+0]=l.x,f[h+1]=l.y,f[h+2]=l.z,Math.floor(h/_)){case 0:v.set(1,0,0),p[E+0]=Oe(v,l,"z","y",r,n),p[E+1]=1-Oe(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),p[E+0]=1-Oe(v,l,"z","y",r,n),p[E+1]=1-Oe(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),p[E+0]=1-Oe(v,l,"x","z",r,t),p[E+1]=Oe(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),p[E+0]=1-Oe(v,l,"x","z",r,t),p[E+1]=1-Oe(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),p[E+0]=1-Oe(v,l,"x","y",r,t),p[E+1]=1-Oe(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),p[E+0]=Oe(v,l,"x","y",r,t),p[E+1]=1-Oe(v,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var m0=[-.0265,.1343,0,-.1506,.1813,0,.0675,.0271,1,.053,.1464,0,.1952,-.1982,1,.1024,-.1645,0,-.0651,-.1813,0,.2398,-.0898,1,.0373,.0633,1,.3157,.162,0,-.2831,-.1934,0,.2819,.2066,0,-.253,-.103,1,.112,-.1488,0,.3084,.2488,0,.0699,-.1608,0,-.2831,.0187,0,-.2602,.0464,0,-.1277,.156,0,-.2699,-.0223,0,-.2012,.2042,0,.3313,.2114,0,.353,.209,0,-.2458,-.2392,0,.2687,.2235,0,.0952,-.0922,0,.0771,.0572,1,.2289,-.138,1,-.1892,.2054,0,-.2795,-.2259,0,-.2205,.0524,0,.1482,-.1536,0,-.2554,-.1994,0,.3482,.044,0,.3253,-.0488,0,.0747,.0452,1,-.2639,.0548,0,-.3639,-.1729,1,-.2566,6e-4,0,-.1434,.2114,0,.1422,-.1319,0,-.2325,.1572,0,-.294,.0898,0,-.0904,-.0042,1,-.1627,.144,0,.3024,-.0355,0,-.1434,-.203,0,.2253,-.138,1,-.4337,-.209,1,-.2337,.0861,0,-.2663,-.0102,0,-.0072,.0054,1,-.112,-.2018,0,-.1639,-.2066,0,.1518,-.1066,0,.0277,.2018,0,-.1494,-.1873,0,-.2398,.0355,0,-.3157,-.1199,1,-.3108,-.1307,1,-.2928,.1018,0,.1313,-.0741,0,.1012,-.2596,1,.1337,-.0837,0,.3867,.1669,0,.0855,-.1548,0,-.1145,-.209,0,-.1241,.1524,0,-.247,.1102,0,-.2458,-.2199,0,.1205,-.1066,0,-.2542,-.0789,1,-.2048,-.1946,0,-.0205,.2054,0,.0699,-.1789,0,-.2771,.1946,0,.1446,-.0139,0,.288,-.1066,0,-.2904,.1042,0,.2675,.1066,0,-.1711,-.2042,0,.2928,.0488,0,.3241,.2199,0,-.2614,.0741,0,-.0759,-.2367,0,.1181,-.256,1,-.0012,.044,1,-.2627,-.1199,1,-.2711,-.2139,0,-.1627,-.0476,1,.2928,-.0572,0,.0735,-.1717,0,.1687,.0175,1,.1229,-.2536,1,.2554,.2343,0,-.3,-.0958,1,-.2169,-.2127,0,.3602,.1392,0,-.0759,-.2175,0,.2036,.0681,0,-.2614,-.1428,0,-.1084,.1861,0,.1976,-.1873,1,-.2566,-.0717,1,.112,.0741,1,-.4361,-.2066,1,-.2241,-.1295,0,-.2,-.191,0,-.2096,-.062,1,-.259,-.1307,0,-.1675,-.05,1,.2964,.2512,0,-.059,-.2355,0,-.2928,-.238,0,.1542,-.0343,0,-.2373,-.1717,0,-.0277,.2066,0,.1482,.0464,1,-.2108,.0982,0,.0602,-.2801,1,.3759,.0958,0,.1,.1633,0,.1386,.0271,1,-.1157,.203,0,-.1217,.1765,0,-.1711,.1681,0,-.2759,.2151,0,-.2241,-.1681,0,-.0675,.2175,0,.1133,.0078,0,-.0675,.0307,1,-.0506,.0175,1,-.2313,.1512,0,-.3048,.091,0,.2602,-.0476,1,-.0711,6e-4,1,.2771,.1777,0,.341,.1078,0,-.2169,.1139,0,.1145,.0271,1,.1687,-.2247,1,.0807,.1066,0,-.2904,.0139,0,-.2349,-.003,0,-.2337,-.1693,0,.0867,-.0259,0,-.041,-.1994,0,-.1084,-.1825,0,.0602,.1488,0,.2663,.2102,0,-.247,-.0175,0,.2988,-.0982,0,.2976,-.0464,0,.2229,-.1367,1,.2699,.0886,0,.0313,.0247,1,.1386,.1524,0,.1012,.0283,1,-.047,-.2102,0,.1723,.0645,1,.1494,-.1476,0,.3301,.2127,0,.2,.05,1,.3253,.2151,0,.088,-.1114,0,-.2663,.1247,0,-.2325,.2006,0,.1795,.1139,0,.2169,-.1608,1,-.4084,-.2078,1,.1096,-.1428,0,-.259,-.2428,0,.0277,.0536,1,-.2843,-.2163,0,.0952,-.1657,0,-.1916,.0512,0,-.1795,-.2223,0,-.1663,.2042,0,-.2602,-.109,1,.3084,-.0247,0,-.1964,-.1428,0,.3084,.1849,0,.2542,-.0054,1,.2422,.1416,0,-.2687,.0608,0,-.1024,.1922,0,-.2301,-.0127,0,-.0349,.1765,0,.0289,.1729,0,.3205,-.0151,0,-.0976,-.0054,1,-.2193,.1151,0,.1398,-.1319,0,.3289,.0295,0,.147,.138,0,.294,.2259,0,.0687,.1994,0,-.2096,.056,0,.0747,-.1729,0,.3446,.1042,0,.0277,-.209,0,-.0867,.1994,0,-.2855,-.0886,1,-.2783,.0729,0,-.2518,-.0512,1,.0566,.1584,0,.341,.0681,0,.2241,-.1488,1,-.259,.0813,0,.2108,-.1958,1,-.0325,.1548,0,.0795,-.103,0,-.2169,-.0042,0,-.0602,-.2054,0,.0265,-.2018,0,-.1157,.2151,0,-.2747,-.0295,0,-.2337,-.1175,0,.2,.0078,1,-.288,.2139,0,.0361,.1163,0,.1169,.0729,1,.3145,-.0307,0,.2651,.1343,0,-.1916,-.0428,1,.1578,-.1452,0,.2771,.0608,0,-.2181,.0187,0,-.1711,.1596,0,.0783,-.0898,0,.1253,-.2512,1,-.1542,-.0476,1,-.2012,-.2319,0,-.406,-.191,1,.1434,-.2295,1,.3542,.0428,0,-.0217,.1801,0,-.1916,.197,0,-.3048,.1669,0,.0313,.1355,0,.1458,.1054,0,-.2108,.1078,0,-.1434,-.2355,0,.188,.0608,1,-.306,.0175,0,.1108,-.0355,0,.0265,-.2066,0,.1398,-.0753,0,-.2904,-.0428,0,-.188,-.044,1,-.0277,.1488,0,-.2952,-6e-4,0,-.0217,.0416,1,.0133,-.1934,0,.3301,.1343,0,-.0795,.1548,0,.1024,-.0247,0,-.0663,.1982,0,-.2771,-.1223,1,.2795,.1753,0,.0916,-.091,0,.2361,.1247,0,-.0145,.1416,0,.2024,-.044,0,.3084,.1488,0,-.2639,-.0886,1,.094,.1729,0,.0795,-.2729,1,.1277,.0512,1,-.053,.1693,0,-.0988,.0187,1,-.2072,-.0717,1,.2422,-.003,1,-.212,-.2319,0,.1,.1488,0,-.3988,-.1717,1,.3048,.0114,0,-.188,.1524,0,-.0988,.1934,0,.3253,-.003,0,.3494,.2199,0,-.0711,.2175,0,.1265,.1633,0,.0265,-.1295,0,-.2458,.1476,0,.4289,.1982,0,.1855,.0886,0,-.2133,.038,0,.253,-.1367,1,.3518,.1127,0,-.1024,.1476,0,.1145,-.1657,0,.3133,.1078,0,-.0482,.0367,1,.2614,.1151,0,.0639,.156,0,.0639,-.1512,0,.0771,-.0886,0,-.1277,-.2404,0,.241,-.0018,1,.0952,-.2717,1,.0855,.0283,1,-.1289,-.1849,0,.2976,-.0187,0,-.1916,.1572,0,.0952,.0657,1,-.2747,-.0223,0,.2542,.1982,0,-.253,.2066,0,-.1277,.2211,0,.241,-.003,1,-.2036,-.0247,1,-.3735,-.1657,1,.1398,-.1042,0,-.2831,-.0187,0,.147,-.1127,0,-.1964,.1813,0,.3169,.1813,0,-.2952,-.0223,0,.1313,-.1693,0,-.2373,.15,0,.094,.0307,1,.059,.0584,1,-.1313,-.2404,0,-.0566,-.1789,0,-.1819,-.0608,1,.2831,.0247,0,.3398,.0934,0,-.1867,-.2392,0,.1663,.0657,1,.2337,-.0127,1,.3193,.0753,0,-.0193,.0331,1,.2446,-.0657,1,-.1711,.1693,0,-.0759,.0078,1,.0048,.1645,0,.0253,-.1633,0,-.2506,.1633,0,-.2795,-.0428,0,-.2193,.0476,0,.2542,-.103,1,-.0795,-.0127,1,.0145,.197,0,.1108,-.0307,0,.2771,.0898,0,.1096,-.0211,0,.1602,-.009,0,-.2819,.0331,0,-.1819,-.038,1,.0663,.1572,0,-.0687,-.2416,0,.3627,.1633,0,.0988,.0343,1,-.2639,.0536,0,-.0289,.2127,0,.1916,.0355,1,.153,-.1163,0,-.1084,.1753,0,-.2892,.0175,0,.0253,.1765,0,.3084,.1741,0,-.1361,.2114,0,.441,.2223,0,.2036,6e-4,1,.1277,-.0645,0,-.0747,-.197,0,-.0831,-.1789,0,.0542,.1187,0,.0627,.1572,0,.0554,-.203,0,-.1904,-.0319,1,.3783,.1729,0,-.412,-.2102,1,-.2181,.1018,0,-.2855,.0958,0,-.2217,.1223,0,.3108,.1295,0,.2458,-.0235,1,.1313,-.0114,0,.1422,.1536,0,-.0867,-.2139,0,-.0398,-.0018,1,-.1976,.1404,0,.2771,.0669,0,.3554,.1295,0,.147,-.2428,1,.353,.2042,0,-.2711,-.0211,0,.1578,.0681,1,.3639,.0982,0,-.2675,-.0066,0,.0711,-.1488,0,.1373,-.2343,1,.3759,.1163,0,-.2916,.191,0,.3169,.0331,0,-.259,.0283,0,.4205,.1813,0,.0651,-.162,0,.0675,-.1464,0,.0988,-.2633,1,.1434,.0307,1,-.2578,-.2392,0,-.3651,-.156,1,-.1904,-.2355,0,-.1253,-.1681,0,.2795,.2211,0,-.3325,-.1102,1,.2711,-.0416,1,-.1831,.0247,0,.0711,-.191,0,-.1759,.209,0,-.2651,-.1331,0,-.0289,.2139,0,.2952,.1825,0,.1,-.0596,0,.2627,.1319,0,.0205,.1416,0,.3289,.1319,0,.2916,.0247,0,.1904,.0114,1,-.3361,-.1127,1,-.306,-.1163,1,.0867,.103,0,-.0482,.1645,0,-.0566,.0428,1,.212,-.191,1,.3458,.2295,0,.1349,.0982,0,.1663,-.2259,1,.312,-.0211,0,-.112,-.203,0,-.2843,-.1548,0,-.2964,.0488,0,-.006,.0392,1,.2458,-.0175,1,.0036,-.1982,0,-.0747,-.1861,0,.1012,.05,1,-.2325,-.1283,0,-.1181,-.0404,1,.0072,.0127,1,.1217,.0548,1,.2867,.1922,0,.341,.1765,0,-.0133,-.2114,0,-.2313,-.0765,1,-.2663,.1139,0,-.0313,-.2114,0,-.2193,.0693,0,.3337,-.0163,0,.3157,-.0054,0,-.0398,-.0066,1,-.2096,-.0801,1,-.2133,.109,0,-.3,-.1765,0,-.212,.1669,0,.006,.1428,0,-.2145,-.2139,0,-.2301,-.0873,1,.1349,.0994,0,.1084,.1175,0,.3024,.0307,0,.1373,-.1428,0,-.2012,.056,0,-.259,.1886,0,-.0108,-.1982,0,.2904,-.1066,0,-.2904,-.0524,0,-.188,-.0958,0,-.4253,-.2151,1,.3578,.1102,0,-.0699,-.2416,0,-.094,.197,0,-.0916,-.2223,0,-.2783,.1633,0,.1036,.0271,1,.0976,.1572,0,.1639,.0187,1,-.0181,.1681,0,-.0072,.1307,0,.0301,.1693,0,-.0337,-.1608,0,-.2855,.0367,0,.153,-.0934,0,.2145,-.1488,1,.0651,-.1114,0,.3446,.1102,0,-.2133,-.0295,1,-.3639,-.1548,1,-.188,.1404,0,-.2482,-.1934,0,-.306,.0608,0,-.1289,.1452,0,.0253,-.1476,0,-.288,-.2319,0,.1205,-.1235,0,.1072,.1464,0,.2181,-.003,1,-.194,.0102,0,.0361,.0319,1,-.306,-.0898,1,.259,.2404,0,-.2361,.0861,0,-.047,-.2259,0,.0253,-.1548,0,-.2867,.2114,0,-.1313,.2042,0,.2205,.0367,1,.1193,.0235,1,.1578,.0669,1,.347,.103,0,.3084,.0054,0,.0651,.1235,0,-.4518,-.2404,1,-.2651,.0729,0,-.1916,.0139,0,-.0554,-.0163,1,-.2675,.0295,0,-.0289,-.162,0,-.1892,.1066,0,-.0458,-.2428,0,-.1578,-.062,1,.2229,-.1946,1,-.3458,-.1367,1,.1253,.144,0,.1265,.0645,1,.1301,-.0946,0,-.2711,.0681,0,-.0422,.0054,1,-.0578,.1524,0,-.2578,.209,0,.1012,.1464,0,-.0675,.2187,0,-.0747,-.2428,0,-.0831,-.0042,1,.2241,.1331,0,.3253,.1741,0,-.2783,-.203,0,.1193,-.0825,0,.1145,-.0163,0,-.2482,-.1536,0,.0795,-.2042,0,-.2012,-.062,1,-.0373,-.2259,0,.2301,-.0271,1,.312,.256,0,.3398,.1428,0,-.2313,-.1584,0,.1217,-.1645,0,-.2807,-.0548,0,-.2735,-.0114,0,-.1771,-.2367,0,.0807,-.1139,0,.0892,-.0428,0,.1952,-.1958,1,-.2855,.1488,0,.147,-.0873,0,.1639,-.0934,0,-.1976,.0693,0,.3181,.2416,0,-.2108,.0102,0,-.2434,-.2114,0,-.1916,.0753,0,-.2349,-.1741,0,-.1855,-.2163,0,-.2096,-.1247,0,-.0795,-.0114,1,-.3024,.1042,0,.0699,-.1645,0,-.0566,-.2283,0,.2819,.0777,0,.2361,-.0645,1,-.4301,-.2247,1,.3048,.2428,0,.1157,-.1018,0,-.3482,-.1428,1,.288,-.1199,0,.1542,-.0392,0,.294,.1789,0,-.2518,-.197,0,-.2386,.0319,0,.2241,6e-4,1,.3169,.2127,0,.0831,-.1223,0,.2506,.1175,0,.0892,-.1114,0,-.0904,.0163,1,.3627,.0982,0,.3783,.1753,0,-.247,.2211,0,-.1566,-.0536,1,-.2783,.0199,0,-.2265,-.1271,0,-.0614,-.2416,0,-.1458,-.0102,1,.3434,.1211,0,-.0795,-.1741,0,-.2904,.0235,0,-.3916,-.191,1,.1229,.1054,0,-.0988,-.1777,0,.0205,-.2102,0,-.2133,.1934,0,.1554,.0163,1,.006,-.2102,0,-.0675,.1584,0,-.241,-.1392,0,.3843,.1777,0,.1735,-.0596,0,-.0627,.1789,0,-.0217,-.1584,0,-.2277,.2127,0,.1036,.1102,0,-.0434,-.2078,0,.1819,.1127,0,-.0361,.162,0,.2458,-.1163,1,.3289,.0127,0,.2241,-.0102,1,.1096,.0645,1,-.1325,-.2259,0,.1253,.0657,1,.141,.0404,1,.3084,-.0367,0,.0916,.0175,1,-.1458,.1777,0,.1181,.1741,0,.0325,-.2211,0,.1711,-.0753,0,.2301,-.1777,1,-.0675,-.2114,0,.0819,.191,0,.2554,.1066,0,.1627,-.0042,0,-.3012,.0163,0,-.1735,-.0608,1,-.0205,.044,1,.2687,-.1054,1,.1795,-.1139,0,.1458,.103,0,-.1024,-.1898,0,-.2361,.0235,0,-.0988,-.0331,1,.1361,.0524,1,.147,.0247,1,-.2783,.0343,0,-.2181,.2042,0,.0735,-.1175,0,-.1012,-.0211,1,.2386,-.1476,1,.106,.0319,1,.0988,.0175,1,-.2169,.0861,0,-.0422,.1753,0,.1422,.109,0,-.241,-.1596,0,-.1928,.1235,0,.0735,.0223,1,.2181,-.1717,1,-.1843,-.2247,0,.0313,.1114,0,.3687,.1319,0,.1578,.1319,0,-.3639,-.1572,1,.0892,-.0669,0,.088,-.0151,0,.1711,-.1151,0,.1735,.038,1,-.0145,.1476,0,-.1976,.0669,0,.0904,-.0114,0,-.2494,.1777,0,-.0133,.1536,0,-.0241,.0476,1,-.253,-.1114,1,-.2928,-.0259,0,.2145,-.1958,1,-.241,.1572,0,.2614,.0898,0,.3506,.1946,0,.3386,.1873,0,-.0506,.2102,0,.0639,.0572,1,.2639,.2018,0,-.1904,-.1982,0,.0072,-.2259,0,-.241,-.1584,0,-.2373,-.0464,1,-.2434,.0127,0,.1,.1464,0,.2952,.103,0,.0566,.1608,0,.0566,.0524,1,.1759,-.1139,0,-.2747,.0428,0,-.012,-.1982,0,-.3831,-.1657,1,.3072,-.0873,0,.2687,.1066,0,-.2675,.044,0,.1602,.0416,1,-.2012,.0054,0,.0795,-.1741,0,.1145,-.2476,1,-.3217,-.103,1,.3313,.062,0,-.188,-.1669,0,-.2133,.0247,0,.2518,-.0331,1,-.0916,-.1994,0,.3193,.1512,0,.0518,.0596,1,.3157,.1717,0,.0482,.1934,0,-.2325,.2163,0,.3253,.2367,0,-.0952,-.1873,0,.1554,-.0235,0,.0952,-.0946,0,-.047,.003,1,-.2952,.0789,0,-.3325,-.1151,1,.1289,.1139,0,-.2892,.1199,0,-.2422,.2042,0,-.306,.2163,0,.153,-.0994,0,-.1988,.1259,0,-.2386,-.2404,0,.3422,.1861,0,.159,-.0898,0,-.2952,.0271,0,.0169,.138,0,-.1675,.1705,0,-.4072,-.1753,1,-.2566,-.0102,0,-.1048,.2175,0,-.1867,.2006,0,-.1482,-.2343,0,-.2976,.1825,0,-.2916,-.2235,0,.1542,.1392,0,.0434,.1958,0,-.0277,.0139,1,-.0988,.1464,0,.0301,-.1488,0,-.0783,.1633,0,.0916,.0861,0,-.1386,.2066,0,-.0169,-.2018,0,.1217,.138,0,-.1036,.009,1,.3578,.0849,0,-.2337,-.1633,0,-.2867,-.103,1,.1265,-.0331,0,.3386,.0187,0,-.0651,.0235,1,-.0277,.0355,1,.2024,.0343,1,.0542,.1837,0,.2783,.1006,0,.1108,-.0536,0,-.2711,-.1452,0,-.2916,-.2211,0,.4181,.1837,0,.2627,-.0572,1,.1494,-.2464,1,.1048,-.1283,0,-.1795,-.2355,0,.3675,.0753,0,-.4614,-.2343,1,.0627,-.1404,0,-.2373,.1765,0,.0181,.0187,1,-.1229,.1753,0,.0373,.0295,1,-.1205,.1596,0,-.2277,.1211,0,.2843,.1849,0,.2988,.0705,0,.2349,-.144,1,.3265,.1946,0,-.0446,.1886,0,-.0205,.1633,0,-.1096,-.2127,0,.0217,-.1789,0,-.0398,-.203,0,.2542,-.0777,1,.1386,.1584,0,.1289,-.0175,0,-.2807,.197,0,-.094,.1404,0,-.3036,-.2295,0,.294,.203,0,-.3349,-.1596,1,-.1892,.1392,0,.0795,-.109,0,-.2711,-.162,0,-.1096,.209,0,.0145,-.2223,0,-.2289,.0163,0,-.2867,.1633,0,.0771,.0307,1,-.253,-.0295,0,.0446,.1669,0,-.2843,-.009,0,-.0771,.2018,0,.1325,-.0958,0,-.0229,.1849,0,.347,.0235,0,-.306,-.0187,0,.0253,.138,0,.0892,.0235,1,.0759,-.091,0,-.194,.1464,0,-.1217,-.0102,1,.4024,.162,0,-.3012,-.1416,1,.1916,.0343,1,-.012,-.2042,0,.1506,.0681,1,.2482,-.0331,1,.2687,-.0416,1,-.2976,-.2102,0,.0843,-.1042,0,.2145,-.1873,1,.0506,.1548,0,-.194,.138,0,-.306,-.1645,0,-.2277,-.2223,0,-.0771,-.2187,0,-.1892,-.2331,0,-.3024,.2042,0,-.2602,-6e-4,0,.0566,.1163,0,.2614,.0741,0,.3,-.0777,0,.1398,-.1018,0,-.2012,-.2199,0,-.1988,-.0283,1,.1361,.1596,0,.2229,-.1247,1,.1747,-.0488,0,-.1759,.1404,0,-.1663,.1801,0,-.2494,.1946,0,-.2422,-.0078,0,-.0084,-.2307,0,-.1422,-.0187,1,-.3614,-.1343,1,.1446,-.0054,0,-.2639,-.0235,0,-.1855,-.0572,1,.288,.0151,0,-.2928,-.0295,0,-.0699,-.2187,0,-.0614,-.203,0,.3349,.2259,0,-.4494,-.2247,1,.1446,.144,0,.1747,.1235,0,.2506,-.0211,1,-.1807,-.0295,1,.2398,-.0307,1,-.0542,.1777,0,-.0482,-.1669,0,.0036,.009,1,-.3831,-.1873,1,.1988,-.1681,1,.1157,-.0705,0,.1855,-.091,0,-.0096,.1717,0,-.1157,.1861,0,.0422,.1343,0,-.2386,.191,0,-.2386,-.2223,0,.0795,-.1958,0,.1494,.0295,1,.1831,.0343,1,.2639,-.0416,1,.294,-.0669,0,.1783,-.0777,0,.0663,-.1175,0,.2542,-.0127,1,.2361,-.1753,1,-.1349,-.044,1,-.094,-.2295,0,.1627,-.2078,1,-.2458,.1066,0,-.1783,.2054,0,.0482,.1235,0,.1133,.0307,1,.2711,.0536,0,.1542,.1355,0,.294,.15,0,.3747,.0922,0,-.2361,-.1271,0,.3434,.191,0,.1193,.1584,0,-.2747,-.244,0,.1506,.0199,1,.2096,.1536,0,.2036,.0693,0,-.0265,.0223,1,-.1337,.1789,0,-.253,-.2247,0,.094,.1717,0,.0446,.1753,0,-.2759,.056,0,.0458,.1018,0,-.0807,-.2114,0,-.2819,-.1488,0,-.0301,.2114,0,.1386,-.0753,0,-.153,-.1922,0,-.1361,.0054,1,.3349,.0548,0,-.2855,.0729,0,.0373,-.197,0,-.012,.0416,1,.1036,-.1416,0,.0711,-.1669,0,.1422,-.0741,0,.1614,-.2416,1,.0771,.0873,0,-.0542,-.1886,0,.0072,.1753,0,-.0072,.0259,1,.2277,-.1223,1,.3687,.0729,0,.4386,.2271,0,-.1386,-.2295,0,.2988,-.091,0,-.1096,-.2139,0,-.0253,-.1922,0,.0193,.1729,0,.094,-.1187,0,-.0614,-.2102,0,.1518,-.1416,0,.1253,-.056,0,-.141,-.1717,0,.453,.2331,0,-.2614,.0861,0,-.1072,-.0066,1,.3036,.2355,0,-.0831,-.238,0,.141,.1452,0,.1108,-.009,0,-.2193,-.2127,0,.1663,-.0199,0,-.0952,-.2404,0,-.0253,.0066,1,-.0627,-.2235,0,.0795,-.1271,0,-.0482,-.2392,0,-.441,-.2175,1,.1446,-.1235,0,-.2506,-.0139,0,.2361,-.1669,1,-.2627,-.009,0,-.2867,.1367,0,-.4048,-.2078,1,.1024,-.1596,0,-.2855,.1295,0,.1048,-.2693,1,.1687,.1114,0,-.2096,.0283,0,.2663,.2223,0,.0807,-.1404,0,.059,.2006,0,.2578,-.0753,1,.1566,-.1367,0,-.312,-.1175,1,.2928,.0078,0,-.212,.2139,0,-.2554,.1633,0,.2988,.1645,0,.3048,.238,0,.1807,-.0946,0,.0241,.0175,1,.1072,-.1753,0,-.0566,.0151,1,.0723,-.0813,0,-.2867,-.1886,0,-.2687,-.0404,0,.2542,-.1006,1,-.3639,-.1705,1,.2904,.1476,0,-.0711,-.1898,0,-.2855,-.0596,0,.347,.1271,0,.241,-.1307,1,.0181,.1235,0,-.2651,.2139,0,.0554,.103,0,.0675,.0235,1,-.2193,-.0753,1,.0614,.1404,0,-.0687,.003,1,.2373,-.1283,1,-.1988,.0247,0,-.2663,-.2139,0,-.0277,.003,1,.1205,-.1367,0,-.0012,.0139,1,-.2229,-.15,0,.1205,-.0392,0,.0747,-.191,0,.1446,.0584,1,-.1723,-.1958,0,.2398,-.1163,1,-.1904,-.1416,0,.0289,.1633,0,-.3,.1801,0,-.2747,.138,0,-.2133,.0669,0,-.2096,.1223,0,.0157,.0464,1,-.1169,.2078,0,.2916,.156,0,.0241,.0283,1,.088,.1175,0,-.288,-.1873,0,.0337,.1584,0,-.2313,-.1139,0,-.2084,.0886,0,.3289,.2452,0,-.0747,.1645,0,.0506,-.144,0,-.1072,.1898,0,.1084,-.2657,1,.1783,.056,1,-.1518,-.2319,0,.1024,-.138,0,.2699,-.05,1,-.2313,.1922,0,.2181,.156,0,.1337,-.1355,0,-.3,.1452,0,.0205,.0199,1,-.306,.009,0,.188,.097,0,-.3783,-.1873,1,-.0289,.1922,0,.1699,.0596,1,-.1036,.1657,0,-.2831,-.103,1,.2253,.1428,0,-.3036,-.1633,0,.3373,-.0018,0,-.306,-.209,0,-.0675,-.2006,0,.0663,-.1066,0,.0867,.1476,0,.0398,-.1861,0,-.1892,.1536,0,.3398,.1235,0,.1819,-.0982,0,.3169,.0729,0,.1855,.1078,0,-.4193,-.2199,1,-.2976,.0247,0,-.3084,-.1331,1,-.2325,-.2343,0,-.1108,.0018,1,-.4024,-.197,1,-.2301,-.2428,0,-.3024,.0584,0,.1157,-.0404,0,.2048,-.191,1,.0711,.156,0,.3193,.2259,0,-.2867,-.0512,0,.1663,.0187,1,-.0084,.1861,0,-.1578,-.238,0,.088,-.156,0,.1602,-.0066,0,.0072,.1572,0,.3422,.0476,0,-.2446,-.209,0,-.247,.0127,0,-.0651,.0163,1,-.0289,.0331,1,.1446,-.1271,0,.0422,.1235,0,.0867,.138,0,-.0843,.0259,1,.1554,.0801,0,-.2735,-.1235,1,.0627,.1849,0,-.2928,-.2307,0,-.2831,-.2102,0,.2518,.1235,0,.1108,-.1295,0,-.1205,.0163,1,.1976,.009,1,-.1747,-.1873,0,.1855,-.0114,0,.006,.0187,1,-.188,-.1958,0,.2976,.0596,0,-.3024,-.2018,0,-.2446,-.0753,1,-.0723,-.1801,0,.0289,.0367,1,.1554,-.0416,0,.0976,.0994,0,.0578,.0946,0,.2398,-.1657,1,-.0651,-.2319,0,-.2639,.1223,0,-.1108,-.2054,0,.1229,-.0295,0,-.0096,-.2259,0,.2422,.1343,0,.3253,.0608,0,.1072,-.0199,0,.0735,-.197,0,-.0928,-.1873,0,.2012,-.0331,0,.3024,.1464,0,-.2771,.1392,0,.3494,.1307,0,-.0361,.0259,1,.0904,.05,1,.2614,.1657,0,-.4614,-.2367,1,.3205,.191,0,.0578,.103,0,.0807,.1476,0,.0036,.0488,1,-.2976,.0741,0,.0747,-.2042,0,-.2181,-.0139,0,-.3627,-.1392,1,.2639,-.0307,1,.3313,.2404,0,-.1301,.2127,0,-.0904,-.0114,1,-.2289,.0536,0,.3795,.1681,0,-.2277,.05,0,-.306,.0078,0,.306,-.044,0,.094,.0175,1,-.1542,-.2175,0,.0928,-.0898,0,-.1,.2102,0,.0795,.144,0,.1361,-.0331,0,-.2217,-.0512,1,.0916,.1307,0,-.1892,.1488,0,-.2867,.0295,0,.3783,.1283,0,.0048,.197,0,-.2289,-.0512,1,-.2602,.1717,0,.2687,.1633,0,.2735,.156,0,.2193,-.0066,1,.2217,-.0211,1,.3133,.0319,0,.188,.0175,1,-.0651,-.2271,0,.1566,.191,0,-.2578,-.0681,1,-.0169,.2042,0,.0373,.1717,0,-.2012,.1307,0,.0566,-.1139,0,.188,-.0801,0,.1639,.0367,1,.3169,.162,0,.2373,-.0319,1,-.0145,.0139,1,.2542,.2271,0,-.2627,-.2151,0,-.1253,-.0259,1,.0313,.15,0,-.2855,-.0572,0,.3819,.1416,0,.2373,.0163,1,.2458,-.1199,1,-.0663,.1633,0,-.2458,-.2259,0,-.059,-.1837,0,.2807,-.1343,0,-.1446,-.2331,0,-.2916,-.1078,1,-.0277,-.0078,1,.0976,.0548,1,.1169,-.009,0,.1024,-.262,1,.0651,.1355,0,-.2434,.1873,0,-.0819,-.209,0,-.1108,.1512,0,.1916,.1006,0,.2012,.038,1,-.006,.0584,1,-.2663,-.1512,0,-.2699,.0127,0,-.1964,-.244,0,-.1506,.2127,0,.2048,.0307,1,-.459,-.2367,1,.1916,.0163,1,-.4361,-.2283,1,-.012,.0223,1,-.2783,-.1825,0,-.2687,.1404,0,-.288,-.1187,1,-.2446,.1548,0,-.2205,-.0825,1,.0181,.1777,0,-.0771,-.2416,0,.1048,-.0693,0,-.2434,-.2428,0,.0181,-.2078,0,-.2566,.2042,0,-.1096,-.0139,1,.1012,-.1608,0,.3349,.1367,0,.106,.1175,0,-.0518,.1741,0,-.2663,.1283,0,-.2024,.0572,0,.0386,-.1898,0,-.206,-.0392,1,.1012,-.0717,0,.1952,-6e-4,1,.0349,.1139,0,.053,.1175,0,-.3036,-.0934,1,-.2446,-.156,0,-.2157,-.1211,0,.0349,.1464,0,-.2096,.1259,0,-.3036,.0163,0,.1386,-.003,0,.3241,.2271,0,-.0542,-.2343,0,.2952,.2223,0,-.253,.1355,0,.1651,-.0898,0,.1289,.1572,0,-.388,-.1729,1,-.2711,.2042,0,-.3434,-.1488,1,-.359,-.1392,1,-.241,.0114,0,.1819,-.0777,0,.2337,-.1235,1,.1578,-.1211,0,-.106,-.1741,0,.2422,.1886,0,.1084,.1584,0,-.0048,-.1801,0,-.0904,.1994,0,.4759,.2584,0,-.1928,.1958,0,.3988,.1512,0,.1337,.1307,0,-.2181,-.2283,0,-.2241,-.209,0,.1916,-.0608,0,.1819,.0163,1,.2663,-.0608,1,-.0639,-.1825,0,.1229,.0343,1,-.0506,.038,1,-.2807,.1536,0,-.2446,-.0633,1,.1265,.1151,0,.212,.1476,0,-.1349,.197,0,-.1265,-.0187,1,-.3217,-.1392,1,.0976,-.05,0,.112,.0283,1,-.253,.1861,0,-.1831,-.1512,0,.1096,-.1307,0,-.2169,-.0861,1,-.247,-.0645,1,.212,-.0018,1,-.2771,-.0452,0,-.2373,-.1572,0,-.2145,.0392,0,.0241,-.2175,0,.2458,.1271,0,-.1373,.1861,0,-.1723,-.0452,1,-.1578,.1488,0,-.0446,-.2127,0,.0952,.103,0,-.0928,-.2404,0,.0892,-.1922,0,.2602,-.044,1,.0241,.144,0,-.088,.2114,0,-.1398,-.1873,0,.2855,.0645,0,.1241,-.0946,0,.0542,.1006,0,.0663,-.1114,0,.0337,.0476,1,.3867,.1584,0,.0831,.0319,1,-.1602,-.0392,1,.3289,-.0319,0,-.3675,-.1741,1,.1892,-.1801,1,-.2602,-.0777,1,-.2759,-.197,0,.3096,.0825,0,-.3325,-.1488,1,-.388,-.1572,1,-.3349,-.1139,1,-.053,-.2392,0,.394,.1452,0,-.1494,-.1934,0,-.2422,.0187,0,.0482,.1416,0,.0675,.1223,0,-.0602,.2199,0,-.2747,-.0861,1,-.1976,-.1307,0,.2952,.1524,0,-.0892,.2078,0,.0241,.1741,0,.259,.0934,0,-.0325,-.1717,0,-.288,-.0873,1,-.2337,-.2042,0,-.1386,.0018,1,.0241,.1175,0,.088,.1187,0,.0434,-.2223,0,-.2193,.1536,0,-.0843,.0271,1,-.0687,.2139,0,.1916,-.1753,1,.1783,-.1102,0,.2807,.0476,0,-.294,-.2355,0,-.2627,-.1042,1,.4554,.2367,0,-.1012,-.2416,0,-.094,.0307,1,.0735,-.1392,0,.2482,.1151,0,.1916,.097,0,-.2277,-.0464,1,.2964,.0392,0,-.094,.1729,0,.1663,-.2331,1,-.2398,.1127,0,-.3036,.0994,0,.1482,-.0849,0,-.1169,.2114,0,-.0217,-.2127,0,.1602,.0572,1,-.2205,-.144,0,.1373,.0416,1,-.1735,.197,0,-.1289,-.2151,0,.1325,.0861,0,-.0843,-.2054,0,-.2205,-.2343,0,.4133,.1729,0,-.059,.0319,1,-.2012,-.1127,0,-.2458,-.1765,0,-.159,.1452,0,.3337,.1922,0,.0639,-.0994,0,.0904,.1645,0,-.1458,.1608,0,-.0446,-.1861,0,-.1398,-.2175,0,.3108,.0392,0,.2819,.2199,0,.3398,.2127,0,-.3639,-.1777,1,-.0265,.0102,1,-.2602,-.1319,0,.0506,.1078,0,.0892,.1355,0,.1831,-.0223,0,-.088,-.2319,0,-.2819,-.1645,0,.1867,-.203,1,-.3554,-.1343,1,-.3024,.1066,0,.1723,-.109,0,.0928,-.1018,0,.0747,.0729,1,.1819,-.1982,1,.2145,.0102,1,-.1759,-.0657,1,.1145,.1211,0,-.259,.0235,0,-.0349,.009,1,.241,.1006,0,-.0361,.1681,0,.2639,-.0657,1,.1867,-.0392,0,.1542,.1283,0,.0458,.0247,1,.0494,.0271,1,.3024,.0295,0,-.188,-.0536,1,.141,-.0958,0,-.1855,.009,0,.1084,-.1777,0,.2687,.2187,0,.3072,.1235,0,.106,.138,0,-.2157,.0283,0,-.2373,.0488,0,.2928,.0789,0,-.1193,.1765,0,.1578,-.2343,1,.3373,.0765,0,-.1,-.2404,0,.1506,-.1452,0,-.0458,.038,1,.0133,.1307,0,-.0349,-.1729,0,.1554,-.1042,0,.3687,.0801,0,.3145,.1693,0,.3916,.1729,0,.1602,.1199,0,-.2241,.1849,0,-.3048,.2042,0,-.3133,-.1211,1,.2952,-.0934,0,.1181,-.1331,0,-.2072,.1319,0,.3373,.1392,0,-.0506,-.2355,0,-.0723,-.244,0,-.1084,.1741,0,-.2145,.0367,0,.2976,-.0922,0,.0867,.1307,0,-.0337,.0042,1,.359,.0717,0,.0446,-.1114,0,-.1867,-.062,1,-.2747,.097,0,.1133,.05,1,-.1096,-.0054,1,.0193,.1271,0,.241,-.0512,1,.0627,-.1958,0,-.2699,-.2331,0,-.094,-6e-4,1,-.2578,.1645,0,-.2639,-.0066,0,.0916,.0645,1,-.1807,-.1753,0,-.0133,.2114,0,-.0675,6e-4,1,.1289,.156,0,-.2349,-.1596,0,.0133,.0271,1,.0048,.1849,0,-.2807,.1886,0,.1819,-.0199,0,.0771,.1139,0,.3843,.1367,0,.3,.156,0,.1277,.15,0,.1241,-.1512,0,-.2651,.0331,0,.2024,.0657,0,-.0193,-.2054,0,-.4325,-.209,1,-.312,-.1114,1,.0506,.144,0,-.2554,.0608,0,-.2578,-.0958,1,-.0169,-.2163,0,.3952,.1355,0,-.0795,.0271,1,.4518,.2428,0,-.2506,.0717,0,-.2602,-.0886,1,-.094,-.1886,0,-.1663,-.2428,0,-.0012,.0452,1,.206,.0187,1,.0024,.1994,0,-.253,.1066,0,.0277,-.2042,0,-.306,.0428,0,.1193,-.1259,0,.0036,.0139,1,-.3301,-.138,1,.1446,-.1127,0,-.0506,.0151,1,-.4253,-.1982,1,.3639,.1596,0,-.2337,.138,0,.1795,.0898,0,-.088,.2163,0,.0711,-.1681,0,.3084,.1946,0,-.094,-.1934,0,.2783,.0596,0,-.2181,-.1078,0,-.0012,-.2355,0,.2566,-.0392,1,.1036,.0355,1,.3928,.162,0,.3795,.1729,0,-.006,.1958,0,-.2193,-.1392,0,.2181,-.1572,1,.0663,.0873,0,-.2253,.1018,0,-.2458,-.2042,0,-.1855,.0861,0,-.1627,-.2102,0,-.2578,-.097,1,.0361,-.2199,0,.2711,-.0657,1,-.206,.0777,0,.1807,.044,1,-.2578,-.0657,1,-.2807,.1801,0,.294,-.044,0,.3289,.1898,0,-.1386,-.1717,0,-.0518,.1946,0,.3398,.0994,0,.3482,.1247,0,-.0795,.0042,1,.0181,-.1789,0,.2795,.1958,0,-.0651,-.203,0,-.1627,.1801,0,.1,-.1102,0,.3205,.1633,0,-.3277,-.1151,1,-.0036,-.2114,0,.1458,-.0078,0,.1506,-.1078,0,.3205,.0187,0,.2735,-.056,1,-.047,-.1801,0,-.1253,.191,0,-.0831,-.1849,0,-.0434,.2151,0,.159,-.1428,0,.3108,-.0102,0,.3349,-.0211,0,-.2747,.1223,0,-.1205,.0102,1,.2735,.1801,0,-.1831,-.0669,1,.2205,-.1307,1,.0602,-.1042,0,-.1542,-.2187,0,.2651,.2102,0,-.1554,.1488,0,-.241,.1994,0,-.0892,-.2271,0,-.1241,.2175,0,.059,.1572,0,-.1289,-.0355,1,-.1976,-.0404,1,.2518,-.0753,1,.0506,-.2837,1,.0072,.2018,0,.1855,-.0777,0,-.1096,.1741,0,-.0048,.1681,0,-.0855,-.2367,0,-.2313,-.162,0,-.1349,-.038,1,.194,-.2018,1,-.1133,-.2416,0,.2687,.2428,0,.3783,.1139,0,.2446,-.0283,1,-.2253,-.0669,1,.0807,.0596,1,.3313,.1259,0,.0036,.1235,0,-.1386,.1524,0,.1687,-.1187,0,.3,-.0211,0,-.0458,-.209,0,.153,-.1367,0,.0735,-.0657,0,-.1976,-.0452,1,-.0867,.0235,1,.3108,-.0753,0,-.0301,.1994,0,-.0386,.1813,0,.0699,.0331,1,.0819,.0199,1,-.2229,-.1114,0,.0795,-.2741,1,-.1024,.0054,1,-.094,.1681,0,.1831,.1741,0,-.2783,.1042,0,.0904,.0187,1,.1096,-.1295,0,-.153,.1681,0,-.2048,.1404,0,-.0494,.0066,1,.0506,-.2825,1,-.288,.0211,0,-.2446,.0416,0,.3169,.0633,0,-.006,.1584,0,.288,.0114,0,-.088,-.1873,0,-.2048,.1922,0,-.4301,-.2127,1,.1542,-.0078,0,-.1988,.0693,0,-.2458,-.2416,0,.3072,.1741,0,.0687,-.2789,1,.1361,-.0199,0,.1843,-.0428,0,-.2253,-.0042,0,.0325,-.2151,0,.106,.1355,0,-.2554,.2006,0,-.2602,-.1584,0,-.1976,-.0705,1,-.1301,.1994,0,-.2928,.2054,0,.1422,-.0199,0,.2458,-.1331,1,-.2108,.1102,0,-.1205,.197,0,.012,-.2235,0,.259,-.1404,1,.3024,.0922,0,.3012,.0777,0,.2193,.044,1,.3566,.1488,0,.0373,.138,0,-.4301,-.2078,1,-.247,.1428,0,-.1988,.0187,0,-.1783,-.1717,0,.1807,.0789,0,.3229,.1873,0,.1578,-.0669,0,-.3723,-.1705,1,.1904,-.038,0,-.2084,-.0596,1,.2831,.0548,0,.3145,.2235,0,-.2602,.2175,0,-.0036,-.1934,0,-.1771,.203,0,.1831,.1102,0,.0518,.0283,1,.3325,.1982,0,.259,.2235,0,.3554,.0464,0,.4072,.1681,0,-.0506,-.2223,0,-.1952,.1018,0,-.3024,.2006,0,-.112,-.2259,0,.3482,.0741,0,.3554,.0645,0,.1386,-.1584,0,-.0566,.0018,1,-.0506,.0355,1,.0446,-.1946,0,.0277,-.2066,0,-.2843,-.0801,1,.1783,-.0283,0,-.1892,-.1054,0,.3988,.1753,0,-.2036,.0801,0,.1518,.0946,0,.0602,.0886,0,.2108,-.0042,1,-.2145,-.1428,0,-.0301,-.1825,0,.247,-.0693,1,-.0867,.2102,0,.0578,-.1922,0,.2783,.2127,0,.0759,.1548,0,.0181,-.1488,0,-.2325,-.0476,1,-.2771,-.0428,0,-.1422,.1741,0,-.2578,-.1367,0,-.1867,.0801,0,-.1289,-.2139,0,-.2289,-.1982,0,.0735,-.2741,1,-.0494,-.203,0,.059,-.1849,0,-.2687,-.1657,0,.1916,-.1801,1,.0627,.109,0,-.2253,.0175,0,-.0048,-.2223,0,.2386,-.0078,1,.1398,-.1102,0,-.047,-.2367,0,.3036,.0247,0,.1675,.0271,1,.2614,-.0151,1,-.0325,.2175,0,-.0687,.1934,0,.1277,-.1705,0,.1157,-.1705,0,-.2916,-.0608,0,-.0108,.044,1,-.253,-.209,0,.094,-.1596,0,.2639,.0645,0,.0723,-.1837,0,-.1663,-.0392,1,.3916,.1271,0,-.2349,-.0958,1,-.188,-.1536,0,-.1446,.1873,0,-.2807,.15,0,.2361,-.0608,1,.3265,.2271,0,.3373,.0271,0,.1566,-.238,1,-.2145,.1873,0,-.2133,-.0127,0,.2627,-.0886,1,.306,.2175,0,-.1181,-.0283,1,.0807,-.0416,0,.259,-.0139,1,-.2024,.0645,0,-.0554,.1693,0,.1554,-.0319,0,.0916,.1452,0,-.2928,.1789,0,-.0217,.1392,0,-.2988,-.003,0,.288,-.1247,0,.1651,-.044,0,.1349,.044,1,-.2699,.2066,0,.2651,.0934,0,-.0386,-.2054,0,-.2337,-.0729,1,-.0458,-.009,1,.1337,-.0018,0,-.2711,-.0886,1,.0193,-.1367,0,-.2446,-.2247,0,-.2783,-.1741,0,-.0964,.1741,0,.1988,.0753,0,-.2759,-.1235,1,-.3024,.044,0,-.1434,.1958,0,.3036,.038,0,-.2145,.05,0,.1072,.0355,1,-.3301,-.109,1,.1193,-.0898,0,.1072,.0633,1,.3157,.1211,0,-.1386,-.0066,1,.094,-.0657,0,.4627,.2524,0,.2145,-.0127,1,.1313,-.1596,0,-.0831,-.2006,0,.0964,.1042,0,-.2904,.1247,0,-.012,.2042,0,.0771,-.0789,0,-.3229,-.1536,1,.153,-.0452,0,.0072,-.2127,0,-.1976,-.0223,1,-.188,.15,0,.1554,-6e-4,0,.141,-.2536,1,-.2229,.0114,0,-.3361,-.1464,1,-.2651,.2199,0,-.1855,-.0163,1,.3759,.1669,0,-.0096,-.1958,0,-.2892,.1476,0,-.0325,-.203,0,.0181,.0536,1,-.2482,.0199,0,.2518,-.1524,1,.1048,-.0813,0,-.0361,.0452,1,-.1578,.1873,0,-.0458,.156,0,-.2651,-.2151,0,-.1434,-.2139,0,-.1277,-.2114,0,.2446,.1114,0,.0831,-6e-4,0,.3277,.1922,0,-.2253,.1777,0,.1675,.056,1,.2916,.244,0,.0012,.1825,0,.0639,-.1392,0,-.2855,.2114,0,.4024,.1801,0,.0964,.1873,0,.3193,.2247,0,.3157,.2018,0,-.2265,-.2355,0,-.1807,-.0428,1,.3072,-.0355,0,-.0831,.2139,0,.2675,.2247,0,.0855,.062,1,-.0446,-.1789,0,.3036,.0741,0,-.3036,.0187,0,.1602,-.003,0,.0783,-.2777,1,-.0627,-.2199,0,-.0265,.0295,1,-.0614,.0428,1,.1205,.0934,0,-.3024,.062,0,.241,-.1042,1,-.0759,.1837,0,.0723,.0392,1,-.3759,-.1681,1,-.2265,.2006,0,.2651,-.0343,1,-.2566,-.0307,0,-.2096,-.1223,0,.0482,.1452,0,-.0494,.2163,0,.0711,.091,0,-.0602,-.2066,0,.2578,.162,0,-.2289,.091,0,.2747,.056,0,.0337,.05,1,.2614,.0994,0,.1349,-.0102,0,.3795,.1596,0,.312,.1849,0,-.0759,-.0187,1,.3807,.1259,0,-.2422,.1813,0,-.3904,-.1596,1,.1229,.1223,0,.0976,.0452,1,.2964,.1958,0,.2398,.0042,1,.1988,-.0476,0,.0241,.1849,0,-.0422,.1645,0,-.0096,-.1584,0,.341,.0741,0,.0349,.0476,1,.0916,.091,0,-.1277,.1452,0,-.2482,.1849,0,.3446,.0717,0,-.2096,.1873,0,.0169,.1476,0,-.0313,.1657,0,.3036,.0548,0,.2012,.0042,1,.2157,.0295,1,.0096,-.2247,0,.0337,-.1392,0,.1735,.0319,1,.1024,.0295,1,.3349,.0813,0,-.1193,-.0295,1,.241,-.0536,1,.1614,-.062,0,.2373,-.1681,1,.1831,-.0934,0,.2916,-.0982,0,-.006,.1645,0,-.194,.0343,0,-.3904,-.1946,1,-.2,-.0476,1,.0554,.097,0,-.0506,.1488,0,-.1867,.038,0,-.1277,.1753,0,.1398,-.1524,0,.1916,.0114,1,-.0494,-.2295,0,-.1,-.0102,1,.2542,-.038,1,-.247,-.0789,1,.0976,-.1247,0,-.2614,-.1705,0,.1795,-.0705,0,.1434,-.056,0,.3157,-.0199,0,-.206,-.1102,0,.2361,-.1801,1,-.1566,-.2114,0,-.1434,.2151,0,.2651,-.0777,1,.1325,.1404,0,-.0735,-.009,1,.0398,.1066,0,-.141,-.009,1,-.053,.1404,0,.1229,-.2572,1,-.2434,.1223,0,.1241,.1078,0,.2241,-.1705,1,-.3,.1199,0,.2807,.1343,0,-.1867,.1127,0,-.1145,.1705,0,.2349,.0283,1,.0639,.0416,1,.0855,-.0608,0,-.0831,-.0199,1,.3518,.1042,0,.3361,.0114,0,-.3904,-.1825,1,-.0494,-.0151,1,-.2964,.1717,0,-.3253,-.1452,1,-.1928,.1187,0,.0964,-.2693,1,.2735,-.0572,1,.2205,-.1645,1,-.2843,.1524,0,.1169,.1175,0,.3012,-.0199,0,.0542,.1777,0,.2699,.0898,0,-.4193,-.1873,1,-.1145,-.2319,0,.3458,.2018,0,-.2819,.1922,0,.2747,.0849,0,.1,-.0608,0,.1072,-.0729,0,-.4253,-.209,1,.247,-.0596,1,-.2193,-.2054,0,.0783,-.0837,0,.241,-.0452,1,.3964,.1452,0,-.2976,.091,0,.0735,-.0849,0,-.0614,.203,0,.1759,.0163,1,.1133,.0633,1,.3133,.1825,0,.1711,.0331,1,-.1133,-.0307,1,.2337,-.1175,1,-.2422,.0343,0,-.2554,-.0657,1,-.0096,.191,0,-.2566,.044,0,.0892,6e-4,0,.259,.2307,0,.1627,.0801,0,.0614,.1596,0,.3639,.1343,0,.3386,.0524,0,.0843,-.0765,0,.1964,-.2066,1,-.2169,.0187,0,.0518,.1295,0,-.2301,.1114,0,.1325,.0476,1,-.3024,.1729,0,.1759,-.0163,0,-.4277,-.2114,1,-.4145,-.2102,1,-.1265,-.2367,0,-.0843,-.2392,0,-.2711,-.1488,0,-.3783,-.156,1,.006,-.2114,0,-.2506,-.1837,0,.1855,.0934,0,-.2325,-.2127,0,-.2434,-.0608,1,.2048,.0801,0,-.3699,-.15,1,-.1108,.1741,0,.1928,.0114,1,.0892,.0681,1,-.2036,.0464,0,.0253,.1283,0,.2566,.1355,0,-.3012,.0645,0,-.2349,.2114,0,-.2795,.1102,0,.0494,-.191,0,-.2181,-.0693,1,.1217,.0922,0,-.0614,.191,0,.1675,-.0657,0,.2795,.1693,0,.1687,.0404,1,.1012,.062,1,-.141,.1657,0,-.0036,-.1572,0,.1843,.0789,0,-.2434,-.0464,1,-.2687,.109,0,.3506,.2151,0,-.2157,.056,0,-.2639,-.0211,0,-.106,-.1873,0,.0458,.2006,0,-.1831,.1886,0,-.2289,-.0741,1,.0759,-.2018,0,.0759,-.0536,0,.3831,.1343,0,-.1771,-.1934,0,-.1759,-.2114,0,-.2518,-.0235,0,.2361,-.0163,1,-.1446,-.0223,1,.0627,.1645,0,.0699,-.1873,0,-.1627,-.0416,1,-.2831,-.1319,1,.3217,.1765,0,.1012,.0223,1,-.206,.1813,0,-.188,-.0271,1,.0145,.2139,0,.1542,.0958,0,.1819,-.0307,0,-.2759,.0488,0,.294,-.0175,0,.2361,.0223,1,.3422,.0295,0,-.2843,-.0127,0,.2084,-.1922,1,.0723,-.1319,0,-.047,.2199,0,-.2277,-.003,0,-.2349,.1114,0,.1687,6e-4,0,-.2783,.191,0,-.0241,.1476,0,.0819,-.1476,0,-.3783,-.1476,1,-.2687,.056,0,.1783,.0102,1,.2964,-.0608,0,-.288,-.1982,0,.1855,.0078,1,-.2904,.0259,0,.1494,.103,0,-.3012,-.0271,0,.2325,.1283,0,.0904,-.056,0,-.1422,.1608,0,-.2542,-.1114,1,-.188,-.062,1,-.2398,-.2211,0,-.2157,.0837,0,-.2928,-.1102,1,.0253,-.1645,0,.1205,.1223,0,.2096,-.1873,1,-.1904,.0355,0,.0181,.1994,0,-.2458,.0319,0,.3892,.1717,0,-.1,.1765,0,-.259,.1982,0,-.306,-.2187,0,-.0542,-.2078,0,-.2458,-.1813,0,.0976,-.1898,0,.1169,-.0307,0,.0253,-.2187,0,-.2627,.1042,0,-.4,-.2006,1,.247,-.1114,1,-.0639,.2187,0,.0687,-.0982,0,-.0024,-.1657,0,.0699,.109,0,.2687,-.0813,1,.2614,.1898,0,.2398,-.0753,1,.1277,-.0572,0,.1133,-.1536,0,.2229,.0404,1,.1265,-.2452,1,-.1675,-.0102,1,.3289,.1657,0,.2458,-.1572,1,.1108,-.062,0,-.2072,.0801,0,.1024,.1127,0,.0663,.1343,0,-.2663,-.1584,0,.4217,.1946,0,.0855,-.0705,0,.1518,-.0404,0,.0639,.1018,0,.0229,-.1946,0,-.2446,-.1861,0,.2614,.2259,0,.0904,.0428,1,-.1952,.1837,0,.0795,-.1596,0,-.3024,.1102,0,-.2277,-.2102,0,-.2639,.0645,0,-.1904,-.1151,0,.0614,-.1765,0,.0373,.1428,0,-.2337,-.0199,0,.1024,.0223,1,.2747,.1319,0,-.1952,.1054,0,.1699,-.0331,0,.0711,.1367,0,.2795,.0958,0,-.2759,-.2283,0,-.1,-.0139,1,.1819,.0428,1,-.2253,-.144,0,-.3783,-.1789,1,-.2892,-.1717,0,.059,-.2102,0,-.0687,-.0163,1,.1723,.1054,0,-.1253,-.2187,0,-.0048,-.2078,0,.2578,-.0139,1,.2735,.0669,0,-.0157,.0066,1,.2313,.1187,0,.2542,.2319,0,-.1301,-.044,1,-.1687,.1452,0,.1024,-.1416,0,-.2386,-.091,1,-.1217,-.2127,0,.147,.097,0,-.294,-.156,0,.0759,-.1645,0,-.1554,-.2307,0,-.2181,-.1584,0,-.253,-.0705,1,.0988,.0669,1,-.2157,.1873,0,-.1494,.1669,0,.394,.1536,0,.1108,.1596,0,-.1325,-.2355,0,.3012,-.0994,0,-.253,.1319,0,-.3,-.1596,0,-.1855,-.1114,0,.3518,.0946,0,-.2337,-.1837,0,-.1988,-.1645,0,.1771,-.2199,1,.2831,.2006,0,.3566,.0825,0,-.3036,-.1657,0,-.1458,-.1934,0,-.2771,-.103,1,.1518,6e-4,0,.2,-.0524,0,.0952,.1018,0,-.1253,.0139,1,.2566,.0958,0,-.1578,.2066,0,.3036,.1837,0,-.1458,.1801,0,.094,-.2705,1,.2133,.0464,1,.2133,-.1608,1,-.1771,-.0235,1,.106,-.1572,0,-.2819,-.0392,0,.4012,.1572,0,.1699,-.1006,0,-.2892,.1873,0,-.2566,-.1789,0,.0133,.0102,1,.1361,-.1247,0,-.1301,-.1765,0,.1976,-.0343,0,.0542,-.2078,0,-.2904,.1596,0,.1205,.1102,0,-.2349,-.1163,0,.1337,-.238,1,-.3072,-.144,1,.1084,-.1849,0,-.088,-.2066,0,.2831,.1235,0,.1337,-.0235,0,.2723,.1259,0,.2494,-.0536,1,-.2819,.1319,0,.1771,.0825,0,.0735,.05,1,-.2494,.0572,0,.0904,-.1681,0,.1012,.1175,0,.3578,.156,0,.1012,.156,0,.0277,-.1416,0,-.1169,.1886,0,-.0325,-.1681,0,.2277,.1211,0,.0795,-.0837,0,-.1831,-.0259,1,.3313,.009,0,-.2639,-.1127,1,-.1928,.2175,0,.2916,-.0994,0,-.012,-.1922,0,.0651,-.1608,0,.3108,-.0078,0,.294,-.009,0,.0566,-.0994,0,.3181,-.0175,0,.3422,.0018,0,.3386,.1018,0,-.1313,.1572,0,-.3892,-.1946,1,-.2386,.0958,0,-.394,-.162,1,.2855,.1199,0,-.0506,-.1717,0,-.2988,.1536,0,-.1735,-.2355,0,.0506,.1428,0,-.0253,-.2331,0,.3108,-.0223,0,-.159,-.0211,1,-.2518,-.1982,0,.2747,-.044,1,.253,-.0235,1,.0843,-.1741,0,-.0831,-.0271,1,.2265,-.1898,1,.0735,-.1078,0,.1349,-.2331,1,.1325,.056,1,.3313,.109,0,-.2759,.0367,0,-.2819,-.2343,0,.3193,.0741,0,.1723,.0343,1,.2759,.1898,0,.1711,-.0247,0,-.0807,.1825,0,-.1313,-.0319,1,.2217,-.1355,1,.0229,.2054,0,.1855,-.0476,0,.2663,-.0645,1,.2747,-.0669,1,-.2494,-.1247,0,.2024,.0645,0,-.106,.0018,1,-.1988,.05,0,-.1771,-.0187,1,.1277,-.1114,0,.2964,-.0958,0,-.2976,.0994,0,.2627,.2259,0,-.2855,-.1018,1,-.2976,-.0548,0,.0964,.0524,1,.0711,.0428,1,.2783,.1801,0,-.2024,-.0247,1,-.2928,-.097,1,-.2446,.0693,0,.1108,-.0018,0,.3133,.1608,0,.0988,-.15,0,.4518,.2416,0,.2542,-.0548,1,.0253,.162,0,-.2157,-.1235,0,.2566,.1199,0,-.2241,.15,0,-.0301,-.2307,0,.347,.097,0,-.1699,-.044,1,.1614,.1271,0,.1181,-.0849,0,-.3,-.1536,0,-.188,-.0295,1,.1386,-.2392,1,-.0518,-.2211,0,.3072,.0114,0,-.2036,.0645,0,.3639,.0825,0,.0398,.1151,0,.341,.1102,0,-.259,-.2355,0,.3181,.1139,0,-.1928,.1247,0,.0759,.1452,0,-.3458,-.1584,1,-.4229,-.2211,1,-.0133,.138,0,.0337,-.1476,0,.3458,.1355,0,.2554,-.0367,1,.3229,-.0211,0,.3795,.1331,0,.3024,.2127,0,-.3024,-.0645,0,.3398,.1018,0,.0217,.0488,1,-.1916,.0416,0,.1819,-.1994,1,-.0096,-.1934,0,-.0542,.2018,0,.1133,.1645,0,.2518,.1355,0,-.2578,-.2307,0,-.0675,-.1789,0,.1735,.1283,0,.1566,.0645,1,.2602,-.0657,1,.0855,.1319,0,.3072,.009,0,.1193,-.0524,0,-.1699,.1801,0,-.3169,-.0958,1,-.188,-.1837,0,.2482,.2054,0,-.2518,-.2271,0,-.1711,-.1741,0,-.2253,.0777,0,.3458,.038,0,-.2145,.0669,0,.2711,.2367,0,.0855,-.0102,0,-.1639,.1958,0,-.0217,.0187,1,.0181,-.2175,0,.3048,.0873,0,-.2506,.1753,0,-.1699,.1536,0,-.0217,.1512,0,-.2024,-.1151,0,-.1892,-.0355,1,.0855,.1548,0,-.1157,-.2211,0,-.3988,-.1898,1,-.1265,.0078,1,.1566,.1283,0,-.1843,-.1476,0,-.2578,-.0801,1,.2627,-.0524,1,-.294,-.0958,1,.0639,-.1271,0,.0145,-.1524,0,.1205,-.0753,0,.1133,-.2608,1,-.2759,.0669,0,.306,.0801,0,-.0313,.1801,0,.3892,.1271,0,-.2325,.0392,0,-.0036,.038,1,-.2723,.0367,0,.2651,-.1066,1,-.1289,-.1705,0,-.3313,-.1572,1,.1012,.1608,0,-.1639,.1873,0,.1313,.103,0,.0313,-.2247,0,.2578,.2283,0,-.0133,.1946,0,.0723,-.1464,0,.2325,.0102,1,-.3145,-.1319,1,-.1855,.1355,0,.147,.0416,1,-.2398,-.0837,1,.0446,-.1307,0,.1349,-.0452,0,-.147,.1922,0,-.406,-.2078,1,-.306,-.1693,0,.353,.1392,0,.0205,-.2211,0,.0819,-.0705,0,.0169,.1837,0,-.1651,.1464,0,.2072,.0343,1,-.1639,.1416,0,.2458,-.1524,1,.1699,.1235,0,.247,.2139,0,.2422,-.0717,1,-.0024,.138,0,.2952,.1223,0,-.2578,.0018,0,-.0663,.209,0,-.0277,-.1813,0,.2783,.2078,0,-.2747,-.1898,0,-.0193,.1789,0,-.2361,-.1476,0,.2795,.1633,0,-.3675,-.1801,1,-.1084,-.2416,0,.0181,-.203,0,-.0253,.1596,0,.088,.1392,0,.1337,-.2355,1,-.1964,-.2428,0,-.1952,-.1259,0,.0795,.0367,1,.1795,-.2211,1,-.2867,-.091,1,.0542,-.1849,0,.3084,-.0211,0,.141,-.1536,0,-.3036,.1464,0,.0169,.1789,0,.3482,.0633,0,.2566,-.0765,1,-.0542,.1548,0,-.2446,.1596,0,.0904,-.0596,0,-.2265,.1536,0,-.2928,.0789,0,.388,.1512,0,-.0048,.1657,0,.3277,.2428,0,-.2578,-.2127,0,-.3807,-.1488,1,.3012,.0428,0,.0554,.1633,0,.2494,-.0127,1,.2036,-.1922,1,.0108,.1825,0,.088,-.1452,0,.1157,-.0054,0,.059,-.1054,0,-.0349,.197,0,-.2072,.2054,0,.0241,.0114,1,-.2301,-.1861,0,-.2301,.0548,0,-.0578,.0175,1,-.1855,-.0259,1,.0916,-.1849,0,.1169,-.1572,0,-.3012,-.2319,0,.0084,.1873,0,.0253,.0175,1,-.3012,-.2139,0,.1855,.1018,0,.2289,-.1536,1,.0325,-.1693,0,.3145,-.003,0,.094,.0934,0,.1819,-.0247,0,-.094,-.2102,0,-.3349,-.1127,1,.1072,-.1295,0,.1096,-.1127,0,-.0048,-.1849,0,.0663,.0536,1,-.2386,-.0127,0,-.1446,.2151,0,-.1325,.1813,0,-.3012,.1235,0,.0193,-.197,0,-.0265,.1476,0,.3108,-.0645,0,.3108,.0247,0,-.1843,-.0151,1,-.4482,-.2392,1,.2361,-.009,1,.3434,.1319,0,.1277,.1536,0,-.2964,-.2042,0,.1157,.1319,0,-.1024,-.1693,0,.2602,.1994,0,.2434,-.1608,1,-.4072,-.1801,1,-.1277,-.0295,1,-.0651,-.2392,0,.2976,-.0789,0,-.041,.2175,0,-.2639,.0717,0,-.041,.0175,1,-.194,.1801,0,-.1133,-.1741,0,-.306,.0054,0,-.0494,.2199,0,.2048,.0199,1,-.2795,-.2042,0,-.0916,.2114,0,.0482,-.1163,0,-.0217,.15,0,-.3048,.1584,0,.1639,-.0259,0,-.2819,-.1633,0,.0723,.1633,0,.0566,-.2006,0,-.0229,-.2271,0,-.1892,-.0476,1,-.2145,.1946,0,.1988,.0886,0,.1205,.1054,0,-.2916,.1861,0,.1422,.1476,0,.0108,.1958,0,-.1446,.1464,0,-.0157,-.2271,0,-.1518,-.0114,1,-.2434,.0729,0,.3145,.1127,0,-.1253,-.2307,0,.1627,.1223,0,.088,.0476,1,-.2964,.056,0,.0855,.1645,0,-.1867,-.2054,0,.1205,-.0572,0,.1277,-.1512,0,-.0687,.0187,1,.0783,.1343,0,.112,.0042,0,.006,.0319,1,.2892,.1777,0,-.1928,.0199,0,.259,.1861,0,-.0578,.2114,0,-.3711,-.1488,1,-.0783,.0066,1,.2253,-.1825,1,.1133,-.138,0,.1157,-.1524,0,.341,.1789,0,.1386,.091,0,-.2518,.0584,0,-.1229,.2018,0,-.3747,-.1464,1,-.2229,-.1307,0,-.1759,-.0596,1,.1096,-.0596,0,-.0289,-.2114,0,-.1831,.1235,0,.1434,.097,0,-.2133,.0488,0,.1024,.0464,1,-.2108,.1837,0,.294,-.0717,0,-.0602,.1789,0,-.0108,-.162,0,-.1096,-.0259,1,-.194,.056,0,-.0193,.0548,1,-.2663,.0247,0,.3554,.1187,0,-.241,-.2199,0,.1687,-.0922,0,.3566,.1536,0,.0578,-.1849,0,.3012,.25,0,-.0904,-.1813,0,-.1663,-.0175,1,.2386,.0223,1,.3386,6e-4,0,-.2072,.0645,0,-.0361,.1355,0,.1916,-.091,0,.4084,.2018,0,.2566,-.0934,1,-.0349,-.1705,0,-.2904,-.2331,0,-.2084,.209,0,.1157,.1367,0,-.3036,.044,0,-.0892,-.197,0,.0771,.1584,0,-.2277,-.0042,0,.0012,-.1524,0,.1325,.0729,1,-.0157,-.2151,0,.3096,-.0367,0,-.1542,.1584,0,.2349,.0319,1,.3434,.0367,0,-.0771,-.1958,0,.0193,.1476,0,.2458,.0982,0,-.0482,-.1994,0,.2651,-.0633,1,-.3373,-.15,1,-.188,-.1151,0,.0904,-.138,0,.3265,.2102,0,.0446,-.1139,0,.2928,.1295,0,.2578,-.1416,1,.088,.1404,0,.3337,.1837,0,.2373,-6e-4,1,-.3048,-.1018,1,.0289,-.1464,0,.1036,.1608,0,-.2434,.0717,0,-.2783,.0151,0,-.088,-.1861,0,.3145,.0211,0,-.0205,-.209,0,.053,.1536,0,-.0988,-.0295,1,.1434,.1199,0,-.2446,-.2355,0,-.112,.0235,1,-.1518,.209,0,.0349,.1596,0,.0747,-.0789,0,.2108,-.1681,1,-.1108,.0199,1,-.1048,.1608,0,-.0289,.0054,1,-.2145,.1307,0,.412,.1681,0,.2843,-.1211,0,.1554,-.091,0,-.0542,.2066,0,-.0398,-.1861,0,.006,.138,0,.1699,-.1042,0,.0133,-.1958,0,.3265,.044,0,-.2759,-.2102,0,.0253,.2066,0,.2976,-.0849,0,.0181,.1825,0,.1506,-.1259,0,.0843,.1681,0,.0265,.0307,1,.2699,.1982,0,-.4012,-.1693,1,.0036,.1681,0,.0867,-.0018,0,.2398,.1982,0,.1759,-.0512,0,-.0735,.1958,0,-.2096,.1777,0,.288,.1753,0,-.2265,.1934,0,-.1048,-.0127,1,-.306,-.0596,0,-.1867,-.0139,1,-.1639,.1633,0,0,-.2343,0,-.059,-.1801,0,.3169,-.062,0,-.1675,-.0307,1,.1771,.1042,0,.1783,-.0596,0,-.2988,-.2247,0,.0434,.0307,1,.1386,-.0307,0,.1675,.044,1,.0651,.0319,1,-.0157,.056,1,-.1651,-.0163,1,.3036,-.0114,0,.1494,-.2331,1,-.2711,-.0271,0,-.2976,-.009,0,.2976,.238,0,-.2169,.0283,0,-.2747,.0452,0,.3072,.1247,0,.0337,.0367,1,.0578,.1127,0,.3289,.1681,0,-.2012,.0235,0,.2398,-.1127,1,-.2639,.0705,0,.0422,.1319,0,-.2723,.109,0,-.1554,.1741,0,-.2313,-.0211,0,.0892,-.0982,0,-.2145,.062,0,.0229,.1151,0,-.2096,.1982,0,.2337,-.1608,1,-.2855,.0572,0,.1602,-.1151,0,.2096,.15,0,-.1614,-.0163,1,.2976,.0548,0,-.2904,6e-4,0,-.3735,-.162,1,-.2831,-.0404,0,-.112,.1681,0,-.1446,.1777,0,-.1205,.1765,0,.0855,.0452,1,.0699,.1452,0,-.2795,-.2223,0,-.1446,-.1753,0,-.1651,-.1717,0,.3193,.2223,0,-.3048,.1066,0,-.2325,-.1717,0,.0904,-.1488,0,-.2193,-.238,0,-.1614,.1512,0,-.2337,.0837,0,-.1976,.2163,0,.0747,.0355,1,-.241,-.0139,0,.1566,.0596,1,.0277,-.2175,0,.3133,-.0018,0,-.1434,-.0139,1,.1964,.0211,1,-.1554,-.0536,1,.1313,.0199,1,.1133,.003,0,-.0759,.1922,0,-.1747,.2054,0,-.1289,.2211,0,.012,-.1572,0,-.0904,.1958,0,.0566,.0669,1,.288,.1729,0,.2253,-.0199,1,.059,-.1669,0,.1482,-.0102,0,.1012,.1488,0,.0651,.0331,1,.3819,.1512,0,-.2831,.0825,0,.3422,.2054,0,.2964,.0813,0,-.2687,.1331,0,-.2265,.2078,0,.0795,-.156,0,-.2759,.2054,0,-.2253,.0476,0,-.1747,-.1837,0,.3494,.103,0,-.0928,-.2295,0,.2807,.2247,0,.2084,.0512,1,.2952,.1319,0,-.2771,.1813,0,-.0542,.2163,0,.3916,.1331,0,-.1819,-.0247,1,-.2976,.1669,0,-.0145,-.2163,0,-.2193,-.2367,0,.3337,.0235,0,.3482,.0813,0,.0964,-.1127,0,.447,.2283,0,-.2072,-.2416,0,.1723,.009,1,.1542,-.056,0,.2012,.0247,1,-.1699,-.2404,0,.2494,-.097,1,.2301,-.1187,1,-.453,-.2283,1,.0253,-.2259,0,-.1361,-.2307,0,-.0843,-.1765,0,-.2458,.009,0,-.2819,.1645,0,.0651,.0958,0,.0711,-.1861,0,-.2084,-.1078,0,.059,.1355,0,-.294,.0645,0,.0229,-.2235,0,-.2747,.2078,0,-.1024,-.2163,0,.2892,.1898,0,.2651,-.0211,1,.3675,.1271,0,-.2386,.0548,0,.3325,-.0223,0,-.288,-.1114,1,-.0482,.197,0,.2325,-.1235,1,-.3771,-.1837,1,-.0614,-.2042,0,-.1434,.1801,0,-.006,.2018,0,-.2349,.1367,0,.2831,-.1259,0,-.2072,-.244,0,-.3157,-.103,1,-.0458,-.2416,0,-.2217,.0151,0,.006,.1946,0,-.206,.056,0,-.2012,.0813,0,.1446,-.0102,0,.1096,-.091,0,-.0386,-.0066,1,-.4301,-.2175,1,-.1783,.2102,0,-.0964,.0187,1,.3289,.0861,0,-.1229,-.2331,0,-.2663,-.2199,0,-.041,-.2307,0,-.2253,.1114,0,.2928,.0464,0,.1289,.1657,0,-.2434,.062,0,.3277,.1102,0,-.1072,.1886,0,.0675,-.1175,0,.1048,.0066,0,.2735,.2175,0,-.241,.1211,0,.0265,.1584,0,.2928,.1982,0,.041,-.1464,0,-.2807,-.1837,0,.2602,.1006,0,.1229,.056,1,-.1446,-.1789,0,-.1651,.1524,0,.0795,-.1199,0,.1988,.0512,1,-.0434,.1813,0,.0542,.1404,0,-.1928,-.0416,1,.1759,-.2066,1,-.294,-.1837,0,.0434,-.197,0,-.4096,-.2127,1,-.2807,-.0753,1,.0867,-.1488,0,-.0084,.0319,1,.2217,-.1584,1,.2458,-.1187,1,-.1711,-.0608,1,.1506,-.0982,0,-.2373,.0464,0,-.2217,-.0873,1,-.0542,.1536,0,-.2819,.0946,0,.3036,-.0476,0,-.2072,.1729,0,-.2337,.2078,0,.088,-.1355,0,-.2952,-.1982,0,-.3036,.1825,0,-.0988,-.1729,0,-.0313,.1512,0,.1699,.0428,1,-.2482,-.1693,0,.3012,-.0548,0,.0542,-.2114,0,.0084,.1633,0,.3241,-.038,0,-.1976,.1994,0,.0012,.0114,1,-.1518,-.2223,0,.2325,-.038,1,-.0422,.138,0,.1819,.1078,0,-.2205,-.1464,0,.2494,-.0163,1,.0699,-.1584,0,.0458,.0355,1,-.4157,-.1946,1,-.2855,-.0958,1,-.1145,.2066,0,.0012,-.203,0,-.0361,.0271,1,-.2157,.003,0,-.0904,.0235,1,-.0518,.209,0,.3205,.1681,0,.088,-.0283,0,-.047,-.2139,0,-.2024,.0946,0,-.2241,.0548,0,.0892,-.0018,0,-.2867,.1693,0,-.2639,.1042,0,.0169,-.1693,0,.1614,-.0801,0,-.3301,-.1139,1,-.2771,-.1681,0,-.1265,-.1813,0,.0446,.156,0,.0048,-.1934,0,-.1301,.1681,0,-.1301,.2018,0,-.2542,.1837,0,-.0819,.2139,0,.2795,.2006,0,-.0193,.0175,1,-.1193,-.0163,1,.1494,.0994,0,.1759,-.2343,1,-.0181,-.1849,0,.241,-.0404,1,-.1663,.2151,0,-.2277,-.1693,0,.1422,-.0452,0,.2831,.0404,0,.0627,.0488,1,-.2458,-.05,1,-.1157,.1849,0,-.1675,.2102,0,.2157,-.156,1,.194,-.2114,1,.2639,.0765,0,-.312,-.1078,1,.1627,.1199,0,.3193,.097,0,-.1855,.044,0,-.188,.1693,0,-.2048,-.109,0,-.0639,.197,0,.3651,.1018,0,-.1976,-.0247,1,.2639,.238,0,.212,-.1681,1,-.0843,-.2355,0,.0386,.1114,0,.3253,.1994,0,-.2566,-.1392,0,.0711,.0524,1,.2145,.0259,1,.1602,-.2175,1,.147,-.1536,0,.0867,.0873,0,-.1325,.197,0,.159,-.0873,0,.1458,-.1259,0,.1108,-.1127,0,-.1108,-.2114,0,-.2735,-.1428,0,-.0855,.0151,1,.0386,-.1584,0,.088,-.0404,0,.4157,.2102,0,.0313,.1717,0,.0145,-.1813,0,.0446,-.1355,0,.3458,.1127,0,.247,-.1464,1,.2723,.1139,0,.1386,-.2404,1,.0096,-.209,0,-.406,-.209,1,-.1639,-.2054,0,-.2169,.103,0,.0506,.0187,1,.2614,-.1283,1,-.3892,-.1886,1,-.0651,.0042,1,.0831,-.0512,0,-.1542,-.1705,0,.1663,-.1114,0,.1313,-.0861,0,.306,.0042,0,.0627,.038,1,-.2193,-.0645,1,.1361,-.2392,1,-.2578,-.2428,0,-.0096,-.2283,0,.312,.05,0,-.2313,.0199,0,-.1277,.2127,0,-.0614,.1753,0,-.0675,.0211,1,-.2506,-.103,1,.2964,.1139,0,.1506,.0211,1,.3301,.0295,0,.0964,-.1946,0,-.1386,.2163,0,-.3036,.1139,0,-.1337,-.1898,0,.0928,.1512,0,.1663,.0548,1,.341,.1211,0,.3723,.15,0,.1723,-.0958,0,.1627,.1861,0,.2602,.103,0,-.2699,.1777,0,-.0759,.1608,0,-.2096,-.1789,0,-.4819,-.2633,1,-.2518,-.1789,0,.006,.209,0,-.106,.1849,0,-.2699,.0151,0,.0265,.1898,0,-.1723,-.2271,0,-.0337,-.1813,0,.2,.0657,0,-.2036,-.0608,1,.1313,-.1536,0,.0988,.1512,0,-.2855,-.0428,0,.2542,-.0223,1,.1084,-.0934,0,.088,-.1018,0,-.1482,6e-4,1,.3289,.1693,0,.0181,.0464,1,.0386,-.1572,0,-.1434,-.0536,1,-.2325,-.144,0,.059,-.1476,0,-.2735,-.1524,0,.1747,.0898,0,-.2771,.1211,0,-.0349,.1886,0,-.2988,-.0343,0,.0783,-.056,0,.1024,-.0861,0,.0253,.1789,0,-.0904,-.0223,1,-.2422,.0982,0,.0229,.1259,0,.2325,.1488,0,-.2988,-.2295,0,.2012,.0693,0,-.0506,-.1849,0,-.2976,.0428,0,.259,-.0633,1,.1807,-.2247,1,.1542,.1127,0,.2867,.0705,0,-.2289,-.0066,0,-.2843,.103,0,.2687,.1319,0,-.3241,-.1151,1,.2494,-.1416,1,.2024,-.1934,1,.1578,-.0548,0,-.1108,.2018,0,-.0639,-.2295,0,.3313,.1741,0,-.1892,.209,0,.1446,-.0753,0,.2205,.0319,1,.0687,.1175,0,-.253,.0596,0,.0711,-.1102,0,-.2133,-.1596,0,-.0337,-.2102,0,.312,.0151,0,-.2458,-.1428,0,-.1759,-.0416,1,-.1145,-.1886,0,.1337,-.044,0,-.247,.1693,0,.0301,.1873,0,.0313,.1307,0,-.2711,-.1801,0,.1012,.0994,0,-.1422,.1633,0,.3169,.2271,0,-.0783,.1801,0,-.2795,.209,0,-.3024,.0922,0,.2904,.0102,0,-.2205,.0813,0,-.0157,-.1729,0,-.2747,-.1175,1,-.1024,-.2392,0,-.1542,-.2114,0,-.3036,.0151,0,.1663,.0211,1,.1518,-.0958,0,.3843,.1548,0,.112,-.109,0,-.2108,-.1753,0,-.0506,.0367,1,.1072,.1765,0,.1349,-.0175,0,-.0133,.1343,0,.0133,.2078,0,.1663,-.0886,0,-.0349,.1861,0,-.0313,6e-4,1,-.1506,-.0488,1,-.2157,.2151,0,.1337,-.1548,0,.3024,-.0211,0,-.2771,.2211,0,.1771,-.2295,1,.253,-.0199,1,-.006,.1898,0,.0446,-.162,0,.1265,.1596,0,-.3337,-.1404,1,.1735,-.1211,0,.0181,.1428,0,-.0181,.2151,0,-.1976,.2199,0,.2422,-.1235,1,-.1904,-.0524,1,.3735,.1006,0,-.2301,-.1199,0,-.1265,.197,0,.3434,.1283,0,-.0807,.0042,1,-.4458,-.2163,1,-.3084,-.1271,1,.3651,.109,0,.0205,-.1789,0,.1169,-.0018,0,.3301,.2018,0,-.2614,-.1042,1,-.2422,-.2367,0,-.3193,-.1283,1,-.2675,.1247,0,-.2928,-.0283,0,-.1482,-.1681,0,.0783,-.1066,0,.2181,.1416,0,-.3048,-.2054,0,.4157,.1717,0,-.2145,-.1066,0,.1506,.0235,1,-.259,-.1054,1,.2084,-.1934,1,-.2892,.2018,0,.1325,6e-4,0,-.2289,.1139,0,.0108,.0175,1,.1349,-.1006,0,.2506,.0139,1,-.0699,.1416,0,.188,.0271,1,.2747,.2247,0,-.0012,.1452,0,.1386,.1536,0,-.412,-.1789,1,.0699,.1211,0,.0313,-.1765,0,.3337,.038,0,.3205,.0404,0,.3277,.197,0,.0145,.05,1,-.0373,.1705,0,-.0133,.1524,0,-.1361,.1596,0,-.0807,.1994,0,.0133,.1488,0,-.1711,.1946,0,.2952,.0295,0,.112,-.1307,0,-.241,.1247,0,.3217,-.05,0,.0145,.1488,0,.3133,.191,0,.288,-.1018,0,.0566,.0512,1,.3518,.1151,0,.1482,-.2331,1,.3687,.1042,0,.3157,-.056,0,-.2566,-.1127,1,-.2241,-.2127,0,.2988,.1042,0,.1133,-.0295,0,-.447,-.2283,1,-.1181,.1765,0,.2458,.191,0,.4446,.2175,0,-.088,-.0054,1,.2771,.1584,0,.0145,-.1657,0,-.1265,.1657,0,.3012,.2572,0,-.0602,.1922,0,.1048,.0078,0,-.4807,-.2596,1,-.212,-.0114,0,-.2108,.0271,0,-.0831,-.1717,0,.1193,-.0946,0,-.1627,.1464,0,.0398,.0512,1,-.3048,-.0127,0,.2241,.1416,0,-.1759,-.2102,0,.0723,-.203,0,-.2735,.209,0,.0928,-.0729,0,-.1976,-.162,0,-.2048,.1608,0,-.2651,-.1476,0,-.2349,.1175,0,-.1313,.0127,1,-.2988,-.0825,1,.3337,.0295,0,-.212,.062,0,.1084,-.0319,0,.0554,.1295,0,-.2627,.0512,0,.3325,.2295,0,.3494,.0464,0,.0518,-.1886,0,-.2205,-.0645,1,.1012,.1404,0,.2253,-.1235,1,.1349,-.0464,0,-.2157,-.144,0,.0048,-.156,0,-.0554,.15,0,.1771,.0307,1,.0205,.1886,0,.1639,-.2247,1,.1518,-.003,0,-.2892,-.2151,0,-.2964,-.0235,0,.2735,.0753,0,.359,.0657,0,.0831,.0464,1,.159,.0367,1,-.2663,-.0861,1,-.2241,-.0512,1,-.0506,.0259,1,.2699,.2512,0,.0807,-.1958,0,-.1554,-.2078,0,-.2205,.1295,0,.0627,-.144,0,-.0651,-.1898,0,-.2699,.1633,0,-.4386,-.2163,1,-.2578,.0114,0,-.247,.1572,0,.041,.0548,1,.0386,.1524,0,-.2482,-.1428,0,.1651,-.1199,0,-.0048,.1283,0,.3458,.1488,0,-.2771,-.156,0,-.2843,-.2175,0,.0145,.0572,1,.0687,.1127,0,.1253,.0584,1,.2157,.0151,1,-.2614,-.0729,1,.3325,-.0295,0,.0904,-.0512,0,.1217,.0295,1,-.2952,.1223,0,-.0602,.2042,0,.3337,.0536,0,.2133,.0259,1,-.0554,-.1886,0,-.0747,-.2331,0,-.0651,.2163,0,.1759,-.0452,0,-.2482,.2151,0,-.2265,.1006,0,.1277,.0729,1,-.2229,.0235,0,-.306,.0452,0,.1783,.1753,0,-.2446,-.1428,0,.1349,-.0765,0,.2735,-.0777,1,.3554,.0873,0,.3289,.2392,0,.1434,-.1054,0,-.2036,-.0428,1,.1181,-.0331,0,.1,-.1259,0,.159,-.0464,0,.2361,.0259,1,.0542,-.1175,0,-.306,.0114,0,.2795,.1741,0,-.2133,-.1536,0,-.2422,.0512,0,-.1386,-.1813,0,-.1506,-.05,1,.1301,.0066,0,-.1193,.2054,0,-.0783,.1536,0,-.006,-.2283,0,-.294,.1873,0,.1506,.1042,0,.1843,.05,1,-.2373,-.2331,0,.247,-.1548,1,.1699,-.0018,0,.2301,-.1392,1,.1217,-.1127,0,.3313,.2392,0,.412,.1789,0,-.2988,-.1114,1,.0458,.1199,0,.106,.0657,1,.0096,-.1825,0,-.288,-.1078,1,.0807,-.197,0,.0096,.1584,0,-.1904,-.1259,0,-.2627,.109,0,-.2193,-.197,0,-.2,.0584,0,.2518,-.0139,1,.0386,.2006,0,.341,-.0054,0,-.2205,-.0018,0,-.2675,.1307,0,-.2,.0295,0,-.1072,-.2139,0,-.0795,-.0102,1,.0687,-.1837,0,.1422,.1355,0,.0807,-.1524,0,.1084,-.0367,0,-.1036,-.2199,0,.2663,-.0247,1,-.2542,.062,0,-.0843,.0102,1,.2855,.1982,0,-.2506,-.0163,0,-.1096,-.2042,0,-.1651,-.003,1,-.3024,-.2006,0,-.2361,-.0066,0,.2157,.0211,1,-.1988,.1139,0,-.1867,.0211,0,-.3036,-.038,0,.3096,.1235,0,.188,.0247,1,.1518,-.0994,0,-.3747,-.1584,1,-.0566,-.1982,0,.1904,.1066,0,.2892,-.0946,0,.0699,.1982,0,-.1325,.162,0,.3361,.0681,0,.1843,-.0211,0,-.0361,.1898,0,-.0614,-.2211,0,.0843,-.0114,0,-.2687,.197,0,-.2904,-.1319,1,.2012,.1524,0,.3301,-.0271,0,-.159,.2211,0,.2482,-.0476,1,-.0434,.0367,1,.2723,-.0584,1,.159,-.2175,1,-.2843,-.1512,0,.3277,.038,0,-.0012,-.2187,0,-.0337,.1681,0,-.047,.203,0,.1892,-.038,0,.0072,.2139,0,-.1386,.2078,0,.1831,.1066,0,0,.0078,1,.3614,.0645,0,.0349,-.1452,0,.212,.0018,1,-.2831,.109,0,-.1325,.1946,0,-.1434,.1982,0,.1795,-.103,0,-.2373,-.2392,0,-.2072,.15,0,-.2434,-.091,1,.2566,.003,1,0,-.1524,0,.2687,.191,0,-.0253,.0464,1,.1602,-.0367,0,.0241,-.1355,0,-.0735,-.1922,0,.194,.0705,0,-.1181,-.2114,0,-.1482,.1645,0,-.2578,-.0404,0,-.1892,-.1199,0,.3289,.097,0,.0699,.0416,1,-.1133,-.2163,0,-.0747,-.191,0,-.141,.1753,0,-.2554,-.1355,0,.0892,-.109,0,.1434,.056,1,.288,.0271,0,.288,.2512,0,-.2458,.0066,0,-.0795,.203,0,.006,.0235,1,-.1096,.1669,0,-.2241,.0958,0,-.2446,.0283,0,-.2337,-.1645,0,-.2361,-.1512,0,-.1229,.1572,0,-.306,-.0054,0,-.2494,.1873,0,-.0627,-.1849,0,.3627,.1006,0,-.2157,.0271,0,.1036,-.2596,1,.0807,.0645,1,-.2614,.1404,0,-.1675,.1958,0,-.194,-.1139,0,.0518,-.2825,1,.447,.2223,0,-.4145,-.2054,1,.2506,-.0042,1,.4542,.2464,0,.2964,-.0922,0,.2988,-.0428,0,-.0446,.1596,0,.0735,.0259,1,.3289,.1127,0,.1952,.0741,0,-.0157,.1753,0,.0916,.1006,0,-.2494,-.0873,1,-.1133,-.2283,0,-.0554,.2102,0,-.2145,.0536,0,.1602,-.1211,0,.3289,.2404,0,-.2494,-.2259,0,-.2169,-.1319,0,-.2506,.0994,0,.2759,.1886,0,-.3048,-.1102,1,-.2831,-.1307,1,-.2976,.0849,0,.3349,.1151,0,.0602,.0524,1,.0928,.1633,0,-.0108,-.1669,0,-.4566,-.238,1,.1398,-.2416,1,-.1482,-.038,1,.1181,.0307,1,.3205,.0849,0,-.0952,-.2078,0,.3349,.0271,0,-.3157,-.1018,1,.3518,.0331,0,.2313,-6e-4,1,-.2434,.0247,0,.1265,.1247,0,.2265,.0199,1,-.3012,-.0681,0,.2133,.0127,1,-.3952,-.203,1,-.2217,.0548,0,.2651,.0873,0,-.1108,-.2343,0,.0048,.2114,0,.3831,.1548,0,.3434,.056,0,.2892,.0127,0,.3096,.1066,0,.1084,-.0259,0,.1771,.0548,1,.1157,.1114,0,.0012,.203,0,.006,.0548,1,-.2048,-.1006,0,-.0096,.0223,1,.3325,.0259,0,-.2229,.0608,0,-.2145,.0223,0,.0952,-.0849,0,-.2819,.1958,0,.059,.203,0,-.2494,.1187,0,.2181,-.1994,1,.1241,-.1524,0,.1651,-.0078,0,.3072,-.0729,0,-.1976,-.1211,0,.1108,-.0608,0,-.1964,.0765,0,-.2711,.003,0,-.2747,.0078,0,.241,.0211,1,-.2024,-.1898,0,.0265,.1199,0,-.2928,-.062,0,.2976,.1295,0,-.2735,-.103,1,-.1928,.1825,0,-.1337,.1753,0,.0518,.0235,1,.4072,.1741,0,.041,-.197,0,.3482,.0657,0,.0422,-.1681,0,.3169,-.0127,0,-.2349,.197,0,.1205,-.0404,0,.4494,.2404,0,.0795,-.1476,0,-.3012,-.1404,1,-.2747,-.0741,1,.1976,-.191,1,.2024,.0825,0,.0446,-.1488,0,.2964,-.1042,0,.194,.0018,1,-.2602,.1596,0,.4024,.1705,0,-.2,.1127,0,.1386,-.0404,0,.1831,-.0717,0,-.1952,-.0934,0,-.0386,.1428,0,.0855,-.0861,0,.412,.1898,0,.0289,-.15,0,.2759,.0729,0,.2277,.15,0,.0048,.0464,1,.0952,-.1849,0,-.3096,-.0958,1,.3614,.103,0,.0506,.1355,0,-.2807,.0536,0,.3675,.1608,0,-.2904,-.0512,0,-.1253,-.0271,1,-.0193,-.2066,0,-.3446,-.156,1,.0578,.1078,0,.1181,-.0886,0,.088,-.1898,0,.259,.0922,0,-.1012,.1994,0,-.206,-.2054,0,.3434,.0765,0,.0675,.0307,1,-.0217,.1367,0,-.0301,.1452,0,-.1133,.2187,0,.3313,.238,0,.147,-.0801,0,-.0988,.0042,1,-.306,.0584,0,-.0916,.1873,0,.3349,-.0163,0,-.2301,.1235,0,.1602,.1404,0,.0542,.1789,0,.3494,.1175,0,-.2036,-.1343,0,-.1169,.0175,1,.3506,.138,0,.088,.1753,0,-.1976,.0825,0,.3639,.1139,0,-.2446,-.1331,0,.0747,.0572,1,.2892,-.1054,0,.1458,-.238,1,-.0386,-.1946,0,-.2578,.1018,0,-.2988,.1801,0,.1843,-.2006,1,-.2265,.0355,0,.0277,.1753,0,.1627,.1211,0,-.1843,.0343,0,.2699,.0873,0,.2373,.1247,0,.1133,-.256,1,-.2349,.0235,0,-.0398,.1801,0,.2627,-.0801,1,.3205,.1717,0,.3157,-.0596,0,-.0747,-.2259,0,-.3,.009,0,.312,.097,0,-.3928,-.1801,1,-.2096,-.15,0,.0795,.0536,1,-.2422,.1404,0,-.0687,.1464,0,.241,-.1512,1,-.2241,-.1452,0,-.2325,-.0753,1,.1904,.0512,1,-.1831,-.1596,0,-.2795,-.1054,1,.2422,-.0355,1,-.2867,.0922,0,-.1976,.1886,0,-.2265,.191,0,.1831,-.0741,0,-.2084,-.1753,0,.1482,.1127,0,-.2386,-.1777,0,.3084,-.0813,0,.2012,-.056,0,.2976,.1175,0,.0614,-.1705,0,.1988,.0729,0,-.0795,-.244,0,-.0578,-.1849,0,-.0819,-.2331,0,-.1325,.0066,1,.3096,.0657,0,.0181,.1404,0,-.1928,.0536,0,.0843,.0066,0,-.1952,.1536,0,.2747,.1657,0,.3036,.0488,0,.1566,-.1404,0,.1904,-.2114,1,.1627,.0596,1,-.1566,-.0078,1,.0867,-.1958,0,-.0349,.1825,0,.1434,-.0849,0,.0651,.0693,1,.2916,.1886,0,.3325,-.0139,0,-.0928,-.0066,1,-.3,.062,0,-.2108,-.1452,0,-.2976,.2187,0,-.1518,-.1705,0,-.1759,-.0295,1,.1651,-.1355,0,.3096,.0355,0,.3205,.1548,0,.2771,.1066,0,-.1313,-.2066,0,-.0699,.1898,0,.1,-.0934,0,.1542,.1114,0,-.1,.2151,0,-.0711,-.2139,0,-.206,-.1994,0,-.0855,-.191,0,-.188,-.0765,1,.088,-.2633,1,.0627,-.1428,0,-.2747,.2054,0,-.241,-.1524,0,.1253,-.1018,0,.2759,.0404,0,-.4349,-.2175,1,.3036,.2271,0,.3217,.1958,0,-.194,.0741,0,.1687,-.0199,0,-.0964,.2006,0,.1337,.1343,0,-.0048,-.1548,0,-.2205,.097,0,.0373,-.1669,0,-.2976,.1247,0,-.2313,.1271,0,.0518,.0295,1,-.1024,-.2054,0,-.2229,-.0934,1,-.0867,.162,0,-.2386,-.2127,0,.0663,.1428,0,.0386,.1765,0,.2458,-.0946,1,-.0048,-.1898,0,-.2759,-.0741,1,.3048,.0633,0,-.0181,.1994,0,-.006,-.2271,0,.1277,-.1247,0,.0133,.0536,1,.1072,-.1873,0,-.2964,.0765,0,.3446,.1066,0,-.0313,.0404,1,-.1988,.0777,0,-.4434,-.2283,1,.2422,-.0416,1,.306,-.0054,0,.0072,-.1849,0,.0241,-.2066,0,-.0096,.0416,1,.2819,.0608,0,.3036,.0078,0,.012,.1428,0,-.2145,.2211,0,.4157,.2006,0,.1133,-.0199,0,-.1325,.1645,0,-.0614,-.2259,0,-.2024,.097,0,-.3735,-.1705,1,-.0904,-.238,0,.1253,.1705,0,-.3265,-.1259,1,-.3012,.1295,0,-.1361,-.2416,0,.4193,.1958,0,.3723,.1307,0,.1819,-.0235,0,-.2602,-.0645,1,.0084,-.1669,0,.2614,.0861,0,-.206,-.1151,0,-.1289,-.1753,0,.0904,.1669,0,.1337,-.1078,0,-.206,-.0729,1,.3301,.2223,0,-.2373,.0042,0,.153,.062,1,.1181,-.0608,0,-.2084,-.0837,1,-.0566,.1608,0,.0482,-.1608,0,-.3361,-.1211,1,-.1084,-.0127,1,-.2036,.1018,0,-.1614,-.0066,1,.0422,.0548,1,.1783,-.0331,0,.1675,-.0355,0,.306,.062,0,-.0217,.197,0,-.0795,.1898,0,-.1301,.2139,0,.341,.0946,0,.0265,-.1741,0,-.1843,-.0283,1,-.3048,.1994,0,.2157,.0199,1,-.1277,-.2235,0,-.2458,.0151,0,.2578,.1801,0,.0422,.0307,1,-.0855,.2199,0,.0325,.138,0,-.2542,-.1295,0,.1145,-.0512,0,-.2349,.0163,0,.1711,-.2006,1,-.0976,.1982,0,-.2711,-.0982,1,.2807,.1512,0,-.1084,-.0114,1,-.1988,-.1355,0,.0301,.0319,1,.088,.0464,1,-.4169,-.2175,1,-.2277,-.1524,0,.1542,.0211,1,-.1639,.2211,0,.2928,.2343,0,.1325,.1211,0,-.2578,-.1837,0,.3434,.1235,0,.3072,-.0536,0,-.1964,.1717,0,-.2855,.0319,0,-.4892,-.2729,1,.106,.1187,0,-.1988,.1355,0,-.3277,-.1163,1,-.2602,.1307,0,.2711,-.0331,1,-.1976,.0813,0,-.2687,.138,0,.3048,.1331,0,.2337,.1476,0,.0867,.1404,0,.4241,.203,0,.0253,.0102,1,-.2578,.0139,0,-.2398,-.0572,1,.3265,.2295,0,.0373,.1259,0,.4349,.2259,0,.0554,.1813,0,-.3494,-.1705,1,.1277,-.1488,0,.1819,-.1114,0,-.1518,-.0151,1,.3072,.1355,0,-.2976,-.1054,1,-.2639,-.1428,0,-.1699,-.0657,1,.0325,-.1633,0,.1747,-.0536,0,.2048,-6e-4,1,-.1843,-.1837,0,.3048,.091,0,.0446,.0175,1,.259,.2271,0,.2181,-.0163,1,.3072,.0464,0,.0506,.1886,0,-.0759,-.2018,0,-.1012,.1837,0,.4518,.2295,0,-.2831,.1705,0,-.2578,-.1753,0,.2651,.2464,0,.2108,.0343,1,-.2855,.1355,0,.0663,-.1054,0,.2458,-.1006,1,.1904,.0524,1,.0337,.0114,1,.3747,.0934,0,.1506,.056,1,-.2217,.1633,0,-.2855,-.0343,0,-.2759,-.0512,0,.2614,.1669,0,.2337,.144,0,.0301,.0452,1,.359,.0693,0,.1289,-.0319,0,.0494,-.1633,0,-.3024,.1681,0,.0542,-.1476,0,.2518,-.0608,1,-.2518,.109,0,-.2108,.0946,0,.3976,.1572,0,.2542,-.0584,1,-.2663,.091,0,-.0687,-.197,0,-.2494,.1705,0,-.3843,-.1705,1,.0675,-.1476,0,-.3012,.0548,0,-.0554,.1813,0,.2759,.1789,0,.0795,.0295,1,.0651,-.1054,0,.259,-.0753,1,.2627,-.0295,1,.1217,-.1464,0,-.2759,-.2163,0,-.0446,.1765,0,.1229,.0861,0,.1458,-.1271,0,.1831,-.0512,0,-.1373,-.2247,0,.2024,-.05,0,-.0699,.1452,0,-.2687,-.1633,0,-.212,-.0331,1,.4434,.2259,0,.1675,.05,1,.1181,-.0102,0,-.3289,-.1271,1,.294,.1307,0,.1795,.0849,0,-.0108,.0102,1,.059,-.209,0,.0627,.1934,0,-.2506,.1114,0,.1795,-.0151,0,.288,.1861,0,-.2711,.15,0,.1518,.0199,1,-.1494,.15,0,-.2446,.0958,0,.0699,-.1669,0,-.0916,.0319,1,-.1819,-.1789,0,-.2506,-.1476,0,-.0422,.1873,0,.0614,.1295,0,-.2048,-.197,0,-.2169,-.0657,1,.1675,-.2042,1,-.0976,-6e-4,1,.0651,-.0849,0,-.1205,.1645,0,-.2675,-.1536,0,-.0277,.138,0,.0361,-.209,0,-.2916,.0428,0,.1458,-.144,0,-.1181,-.1922,0,-.2928,.1813,0,-.2747,-.0681,1,-.1072,-.2295,0,-.441,-.2199,1,.0904,.091,0,.0687,.1825,0,.0699,.0693,1,.3482,.0873,0,-.1398,.2139,0,-.206,-.0512,1,.312,.0404,0,.147,.0392,1,-.0867,-.2247,0,-.2337,-.2247,0,.2843,-.1259,0,.1241,-.1307,0,-.2024,.109,0,-.2831,.0416,0,.294,.256,0,.0518,-.2102,0,-.447,-.2307,1,.0916,.1861,0,-.2157,.1175,0,-.4831,-.2596,1,.3928,.1645,0,-.0807,.209,0,.0193,.1283,0,-.2904,-.2428,0,-.2518,.0187,0,.1458,.0464,1,-.247,-.0669,1,.247,-.0355,1,.0602,.1319,0,.2867,.162,0,.3482,.0271,0,.0964,-.1283,0,-.253,-.0608,1,.1145,-.2572,1,.1699,.1825,0,-.1952,-.1717,0,.0386,.1994,0,.3,-.0187,0,.1578,-.0163,0,.3181,-.0066,0,-.2892,-.103,1,-.0723,-.0127,1,-.1916,-.097,0,.0446,-.1886,0,-.1602,-.003,1,.0964,.1452,0,-.2518,.2199,0,-.2157,.1536,0,.0193,-.1404,0,-.2855,.1741,0,-.2012,.0645,0,-.0506,.1428,0,.3361,.2235,0,.3108,.0343,0,.0434,-.1789,0,.012,.1765,0,.0964,.0608,1,.1843,-.044,0,-.2337,.0584,0,-.0193,.0042,1,-.1988,-.1765,0,-.2012,-.1765,0,-.2614,-.2102,0,.2663,.0633,0,.2253,-.1741,1,.1048,-.0861,0,-.0795,.1681,0,-.1193,.2042,0,-.2277,.1741,0,-.1,-.0078,1,.0639,-.1645,0,-.2627,.0681,0,.1301,-.003,0,-.2988,-.1307,1,-.2,.091,0,-.3205,-.109,1,.2699,-.0837,1,-.3614,-.1753,1,.3349,.0536,0,.0759,.0331,1,.0542,-.197,0,-.2145,.2175,0,.3072,-6e-4,0,-.194,.0175,0,.006,-.1825,0,-.0036,-.197,0,.1952,-.056,0,-.2458,.1512,0,.0976,.1452,0,.1205,.0596,1,.006,-.162,0,.0855,-.1006,0,-.012,.0584,1,-.359,-.138,1,-.0325,.1825,0,-.188,.0994,0,.2735,-.0982,1,-.1952,-.1416,0,.0639,-.0825,0,-.0663,-.2235,0,.3675,.1295,0,.3976,.1789,0,.0048,-.2114,0,.0289,.1139,0,.3422,.1946,0,-.2699,.0608,0,-.0096,-.2042,0,-.2843,-.2416,0,-.1253,-.1765,0,.1807,-.0151,0,-.0711,-.0078,1,-.0807,-.1837,0,.0988,.1343,0,-.2904,.2114,0,-.3855,-.1669,1,.0181,-.15,0,-.1337,-.0488,1,-.3253,-.1524,1,.1518,-.0693,0,.0373,.056,1,-.0928,.0163,1,.2892,.0705,0,.2277,-.1729,1,-.0964,-.1825,0,-.3265,-.1319,1,.206,.0054,1,.1976,.0114,1,-.006,-.1596,0,.2602,.1801,0,-.2988,.15,0,.3301,-.0283,0,-.0301,-.1633,0,-.0373,.003,1,-.0108,-.2175,0,.2831,.0488,0,.1663,-.209,1,-.2373,-.0247,0,.0482,.0319,1,.3867,.1187,0,.0506,.1163,0,-.2434,.0271,0,.0145,.0319,1,.2337,-.1271,1,.4241,.2054,0,.2289,-.1452,1,-.2253,-.1127,0,.194,.05,1,-.0096,.1331,0,-.241,.1753,0,-.259,.1669,0,-.194,.109,0,-.1181,-.1789,0,.3217,.0548,0,.1072,-6e-4,0,.1325,-.1042,0,-.2012,.0175,0,.4506,.2283,0,-.1145,.0054,1,.0446,.1223,0,.2265,.1452,0,-.2446,-.1476,0,.3325,.0078,0,-.0867,-.0078,1,.2578,-.1343,1,.1554,.1235,0,.1313,.1596,0,.1181,.109,0,-.1735,-.2175,0,.0916,-.1922,0,.2735,-.1488,0,.3108,.1512,0,-.2265,.1849,0,-.2663,-.0645,1,.1494,-.0223,0,.1904,-.0127,0,-.0193,.2006,0,-.2759,-.0127,0,-.3867,-.1669,1,.2663,.2042,0,.1422,-.0476,0,.141,.0054,0,.0759,.0608,1,-.0169,.0211,1,.0518,.0139,1,.3157,.1066,0,-.1373,.003,1,-.0554,-.2114,0,.1012,-.0416,0,.1289,.1645,0,-.1373,.2006,0,.0819,.1392,0,.0494,.1367,0,-.2952,-.0958,1,-.147,-.0271,1,-.2361,-.0428,1,.0795,-.1801,0,.3253,.1078,0,-.2337,-.0018,0,-.2349,.2066,0,.0084,.0199,1,.2518,.2151,0,-.4687,-.2416,1,-.1048,.2102,0,-.2048,-.1367,0,-.1759,-.2367,0,-.041,-.1753,0,-.4325,-.2102,1,.0988,-.1018,0,-.0699,.1536,0,-.1771,.1416,0,.3422,.2163,0,-.1349,-.2018,0,.0855,-.0584,0,-.1036,.203,0,-.3325,-.1259,1,-.1277,-.1813,0,-.4663,-.2404,1,-.1133,-.0235,1,.2735,.0873,0,.0627,.1404,0,-.1771,-.1813,0,.0084,-.1801,0,.288,.0307,0,-.206,-.1488,0,-.4277,-.2151,1,-.0458,.1572,0,.1434,-.1319,0,.2386,-.1669,1,.1759,-.2151,1,.088,-.003,0,-.0145,.162,0,-.2892,.1886,0,-.259,-.1404,0,-.2313,.1187,0,.1843,-.0548,0,.4048,.1693,0,-.2422,-.1705,0,.2735,.1512,0,.1807,-.0343,0,.0289,.1572,0,.3518,.0705,0,-.1723,-.0223,1,.1277,.1151,0,.3096,.1139,0,-.2783,-.0343,0,-.0988,.1693,0,-.1831,.0645,0,-.1241,-.0018,1,.1831,-.1946,1,-.3867,-.1741,1,-.4217,-.203,1,-.3663,-.1608,1,.1084,-.0982,0,.0892,-.0705,0,.1831,-.2211,1,-.2205,-.2235,0,-.2554,-.1837,0,-.288,.1006,0,.0964,.1283,0,.4783,.2645,0,.1928,.1006,0,.1289,-.0139,0,-.2084,.0982,0,.1084,.1223,0,.0241,.0657,1,-.0217,.1343,0,.2783,.0355,0,.0867,-.1705,0,.1373,.1319,0,-.2699,.1669,0,.2169,-.1898,1,-.2687,-.2078,0,.1434,-.2536,1,.3024,-.1018,0,.1373,-.1078,0,.0554,-.1404,0,-.0651,-.2416,0,-.0964,-.2054,0,.3325,.009,0,.0193,-.1849,0,.1012,.1416,0,-.259,.0765,0,-.2699,-.0886,1,-.2855,.2006,0,.3386,.0139,0,-.2373,.1295,0,.0554,-.156,0,-.2277,.056,0,-.294,.1175,0,.1602,-.103,0,-.2301,-.1584,0,.006,.1825,0,.1446,-.0512,0,.2627,.1175,0,-.0229,.0042,1,-.1952,-.1946,0,-.1325,-.0343,1,-.2928,.1801,0,.1639,-.1066,0,.2578,.1753,0,-.1072,.1741,0,.4795,.2693,0,.3181,.2054,0,.2819,.1741,0,-.0639,.1657,0,-.2386,.1367,0,.1325,-.256,1,.0205,.0295,1,-.0988,.1825,0,-.2566,.0645,0,-.341,-.1476,1,-.2735,-.0416,0,.2494,.0102,1,.2988,-.0596,0,.3373,.0741,0,.0723,.1151,0,-.3229,-.1259,1,.0313,.1705,0,.2759,-.0584,1,-.1892,.1476,0,-.1952,-.1392,0,.0566,-.1657,0,.1337,-.0367,0,-.1916,-.2042,0,.3783,.1572,0,-.2036,.2211,0,-.1614,.1861,0,-.2494,-.1235,0,-.1904,.062,0,.0747,.0717,1,-.2675,.1777,0,.1807,.1139,0,-.0048,-.1693,0,-.2831,-.2139,0,.288,.2102,0,-.1157,-.0307,1,-.2313,-.003,0,.3181,-.0151,0,.1217,-.1669,0,-.1928,.1886,0,-.1554,.1946,0,-.2964,.0018,0,-.2916,.1139,0,-.1771,.209,0,.2482,-.0199,1,.3205,.2102,0,-.2663,.1235,0,.2289,.0295,1,.0783,.1536,0,-.1843,.0428,0,-.0217,.0259,1,-.1325,-.1982,0,-.2048,-.2018,0,.3337,.0849,0,-.2554,.1717,0,-.2988,.1367,0,-.0554,.0042,1,.3494,.2054,0,.2819,.0416,0,.2434,.1163,0,.1193,.1006,0,.1217,.0355,1,-.1578,-.1729,0,.2771,.2428,0,.2904,.0801,0,.3133,-.0717,0,-.2084,.1042,0,-.1892,.0163,0,-.1,.1608,0,.2952,.1705,0,-.288,-.0078,0,-.0506,.044,1,.2398,-.0861,1,-.1602,-.0054,1,-.153,-.2428,0,-.2542,.1331,0,.1422,-.0078,0,.0578,.1307,0,-.1494,-.0054,1,.1373,-.2307,1,-.2819,.144,0,-.1024,-.0066,1,.0301,-.2211,0,-.0928,.1572,0,.0398,.0645,1,.0217,-.156,0,.1422,-.1139,0,.3807,.1596,0,-.2759,.2042,0,.1325,-.109,0,-.2096,-.1849,0,.2916,.2283,0,.1711,-.0018,0,.0783,-.1789,0,-.1036,-.1789,0,.1289,.0958,0,.3193,.0645,0,-.059,-.1849,0,.1072,-.2548,1,-.2494,.0741,0,-.1892,-.2319,0,.0831,.0488,1,.0614,.1319,0,.0795,-.1488,0,-.2964,.0753,0,-.2783,-.0717,1,-.1843,-.1958,0,.0651,.0476,1,-.2663,.191,0,-.2928,.1476,0,.1108,-.0693,0,-.147,.1789,0,-.0205,.1958,0,.0639,.0608,1,-.3494,-.1488,1,.1337,-.0343,0,.088,-.1223,0,.2145,-.1572,1,-.0663,-.1729,0,-.0361,-.1645,0,.1843,-.0789,0,-.0386,.1982,0,-.3012,.0693,0,-.2301,.0235,0,.1157,.138,0,-.2602,-.2175,0,-.0229,.1524,0,.1542,-.1307,0,.2639,.0741,0,.2506,-.0307,1,.194,.156,0,.3265,.2367,0,-.0241,.0512,1,.3578,.0765,0,.1217,-.0958,0,-.2976,.0801,0,.2446,-.009,1,.3313,-.0139,0,-.2205,-.0837,1,.2723,.2066,0,-.0301,.0307,1,-.2663,.0102,0,-.2265,-.0114,0,.1036,.0946,0,.1181,.1488,0,.2542,.2175,0,.3241,-.0512,0,.1277,.1187,0,-.306,-.103,1,-.2506,-.1958,0,-.0988,-.1693,0,.0795,.15,0,-.1904,.0488,0,.3217,-.0548,0,-.0205,.1825,0,.0651,.1693,0,-.053,.0367,1,-.2747,.103,0,.206,.0777,0,.0349,-.144,0,-.2145,.1295,0,.1867,-.0886,0,.2566,-.1151,1,.2602,-.056,1,.1145,.1693,0,-.1554,.1994,0,-.4639,-.2476,1,-.0108,-.1693,0,-.2072,-.0584,1,.2506,.003,1,.2361,-.0801,1,.3229,-.0319,0,.3012,-.0825,0,.3205,.2211,0,.0904,.1488,0,-.2361,-.0994,1,.3133,-.0078,0,-.0976,.0139,1,.0711,.1849,0,-.041,-.2114,0,-.294,-.1873,0,-.0735,.0114,1,-.2313,.1886,0,-.0843,-.1958,0,-.1482,-.0223,1,-.3386,-.1452,1,.0819,-.1693,0,-.1614,-.2127,0,-.2566,.0536,0,-.2301,.1042,0,-.0747,-.2114,0,.0699,.197,0,.2928,-.1151,0,-.0229,.0259,1,.3361,.0849,0,-.2542,-.0199,0,-.294,.0717,0,-.1012,.15,0,.2711,.1078,0,.0687,-.1367,0,.0361,-.138,0,-.0759,.0283,1,.3241,.1392,0,-.1169,.162,0,-.1012,.0247,1,-.1831,.038,0,-.0566,.009,1,.1096,.0922,0,-.1687,-.1681,0,.1614,-.1416,0,-.206,.2151,0,.3,.1271,0,-.0928,-.0114,1,-.0024,-.2102,0,.3422,.1319,0,-.2325,.1283,0,.1012,-.1271,0,.3518,.2006,0,-.0916,-.1777,0,.0386,-.2078,0,-.4169,-.1994,1,.0578,-.2163,0,.2614,.1946,0,-.1916,-.0994,0,-.1337,.1536,0,.294,-.0018,0,-.2253,-.1295,0,-.2096,-.1753,0,-.2795,.1524,0,.0036,-.2295,0,-.2723,-.144,0,.1157,-.1259,0,.2434,.2078,0,.2349,.0223,1,.0229,.1825,0,-.2458,-6e-4,0,-.2843,.0235,0,-.2867,-.0295,0,.0518,-.2066,0,-.2976,.2054,0,.3458,.1307,0,-.1855,-.2416,0,.0735,.1873,0,.1831,.056,1,-.3024,-.0211,0,.0663,.1596,0,.0301,.1102,0,-.2783,-.009,0,.2265,-.1283,1,-.2325,-.2187,0,.3892,.1283,0,-.2313,.1705,0,-.3012,-.2223,0,-.2771,-.1994,0,-.2349,-.2199,0,-.1783,.1813,0,.2783,-.1416,0,-.2229,.1223,0,-.0277,-.1729,0,.2361,-.1211,1,.3108,-.0307,0,-.2193,.0066,0,.2036,-.2006,1,-.1699,.1717,0,.0024,-.2271,0,.2542,.1343,0,.4361,.2151,0,.1855,.1657,0,.0867,.0681,1,-.259,-.0705,1,-.241,-.1873,0,-.212,-.2151,0,.0494,.1235,0,.0819,.1006,0,-.0337,.1355,0,-.3614,-.1416,1,-.188,.1934,0,.1217,-.0608,0,-.2506,-.0175,0,-.0892,.0295,1,.1904,-.0657,0,.1373,-.0777,0,.1904,-.0151,0,-.2169,-.1223,0,.1614,-.1127,0,.041,-.1837,0,-.294,-.1548,0,.253,-.0753,1,.1735,-.0295,0,.1157,-.1283,0,.1217,.1211,0,-.1867,.1355,0,.1855,-.1849,1,.2024,.0307,1,-.0916,.0283,1,-.3169,-.144,1,-.2892,-.1813,0,-.2988,.191,0,.3108,-.0018,0,-.2229,-.2283,0,-.0614,-.197,0,-.2807,-.0488,0,.006,-.1982,0,-.006,.1367,0,.1181,-.162,0,-.2651,.1259,0,.0602,-.1825,0,.0205,.1211,0,.1735,.044,1,-.1831,-.0367,1,-.2386,.1765,0,.1434,-.0717,0,.2759,.1054,0,-.3361,-.1367,1,-.2831,-.1259,1,.2108,-.0102,1,-.294,.0163,0,.094,.0536,1,-.2747,.2211,0,-.2819,-.1873,0,.2723,-.062,1,.3361,.0223,0,.188,-.191,1,-.2482,-.1066,1,.2145,-.1717,1,-.1373,.1934,0,-.312,-.144,1,-.0181,.0283,1,.0554,-.1922,0,-.2916,-.2283,0,-.2301,.1223,0,.0904,-.0259,0,.0325,.1235,0,-.2663,.0669,0,.1157,-.0922,0,.1,.144,0,.2928,.1512,0,-.2976,-.0259,0,-.188,.1271,0,-.0253,-.1789,0,-.2386,-.2199,0,-.0193,-.1645,0,.041,-.2235,0,.1265,.1187,0,-.4205,-.1982,1,.1398,.1175,0,.4229,.1837,0,.3145,.0873,0,.1578,-.1127,0,-.153,-.038,1,-.2133,-.1934,0,.2241,.0018,1,-.2386,.1994,0,-.247,-.1524,0,.1855,.1705,0,.3578,.0596,0,.253,.2078,0,-.3,-.0247,0,.0639,-.1199,0,-.1337,-6e-4,1,-.2012,.0331,0,.3229,-.0066,0,-.3783,-.1488,1,.2578,-.0536,1,.2048,-.1572,1,-.147,-.0283,1,-.1928,.0102,0,.3952,.1452,0,.1,-.0801,0,-.1446,.2018,0,-.0614,.0018,1,.2675,.0705,0,.1289,.1524,0,-.006,.0247,1,-.194,.2151,0,-.0988,.0247,1,-.2627,-.038,0,.059,.1512,0,.1494,-.1127,0,.0506,-.1729,0,-.0795,-.003,1,-.1301,-.244,0,.0133,.009,1,.106,-.0813,0,.2639,.1271,0,.0855,-.1958,0,-.1904,.1849,0,-.0313,.1548,0,-.3072,-.0898,1,.2337,-.1596,1,.2639,-.0175,1,.288,.2307,0,-.2084,-.1777,0,-.0205,.0416,1,.1157,.1331,0,-.1627,-.0187,1,.0952,.1223,0,-.206,.0693,0,-.1096,-.191,0,-.2434,.103,0,.241,.0078,1,.2988,-.0476,0,.0349,.0657,1,-.1795,.1825,0,-.3036,-.1693,0,-.3024,.0114,0,-.1819,-.1753,0,.1072,-.1729,0,-.3867,-.1801,1,.1301,-.0717,0,-.306,-.144,1,.059,-.1392,0,-.2398,.1777,0,.1108,.05,1,.306,-.0476,0,-.2928,.1861,0,.2337,-.0283,1,-.1759,.1548,0,.2651,-.0946,1,-.1229,-.2428,0,.0506,-.2018,0,-.1036,-.0343,1,.1072,.1283,0,.1301,.0705,1,-.1711,.1777,0,-.212,.0175,0,.0663,-.1994,0,-.1988,-.1922,0,-.1639,-.1789,0,.3181,-.0223,0,-.0771,-.1765,0,-.2711,-.2416,0,.0169,.1705,0,-.4145,-.197,1,.3373,.009,0,-.1699,-.244,0,-.1723,.1488,0,.1024,.1367,0,-.3313,-.1331,1,0,.162,0,.2976,.1271,0,.1337,-.0934,0,-.2169,.1596,0,-.2578,-.1404,0,-.2181,.1247,0,.3024,.2416,0,.1181,.15,0,.3096,.1572,0,.0108,.1693,0,-.2976,-.0343,0,-.2229,.1416,0,-.2373,-.0837,1,-.2422,-.1331,0,.2434,-.1078,1,.0349,.1741,0,.1265,-.1295,0,.2386,-.1657,1,.3096,-.0066,0,-.2687,-.1524,0,-.3819,-.1572,1,-.3036,-.1127,1,-.2771,-.2428,0,.1494,.1355,0,.0181,-.1705,0,-.3012,-.1861,0,.1012,-.0994,0,-.1313,.1536,0,-.2602,.0102,0,.1337,.1295,0,-.2277,.0199,0,-.2639,.1946,0,-.1361,.1608,0,-.2337,.1078,0,-.1349,.2006,0,.3157,.2392,0,-.1602,-.0307,1,-.1795,-.0416,1,.0602,.197,0,.2904,.1127,0,.0988,-.138,0,.1373,-.1548,0,-.0819,.2151,0,.0494,-.1476,0,.1108,-.2645,1,.1422,-.1163,0,.3627,.144,0,.0819,-.109,0,.2627,.1861,0,-.1783,.2066,0,.1145,.1331,0,.0651,.038,1,-.2663,-.2066,0,-.4145,-.1922,1,.2675,-.103,1,-.0651,-.0187,1,-.0386,.1392,0,-.1542,.0018,1,.0241,.1307,0,.3024,.1307,0,.241,.1295,0,.1687,.1259,0,.041,.0404,1,.3253,.0765,0,-.1771,.2042,0,.0578,.0608,1,-.2084,-.1946,0,-.294,-.1717,0,-.2289,-.0705,1,-.3988,-.1801,1,.2325,-.144,1,-.0241,-.2283,0,.2892,.2584,0,-.3217,-.1367,1,.0663,.0392,1,-.2566,-.0898,1,-.1928,.0187,0,.288,.2078,0,-.006,-.2235,0,-.3024,-.0283,0,.1337,.1524,0,.0193,-.2127,0,.2904,.0343,0,-.2723,-.1452,0,.1193,.0259,1,.3506,.1392,0,-.1988,-.2199,0,.1169,-.1777,0,.1108,-.25,1,.2566,-.0741,1,.1506,.0295,1,-.0892,.144,0,-.047,.1633,0,.1867,-.0536,0,.1361,-.1199,0,-.3843,-.1584,1,-.2578,-.0717,1,.1,-.138,0,-.2494,-.2078,0,.147,-.1548,0,-.0048,-.2018,0,.1518,-.0861,0,-.212,-.2343,0,.0386,.2066,0,.0446,.1922,0,-.2446,-.1934,0,.3265,-.0259,0,.1217,.0452,1,.2,.156,0,-.2843,.2127,0,.3361,.1729,0,-.2831,.0958,0,-.2012,-.1837,0,-.1627,.1428,0,.1494,.0452,1,.3542,.1271,0,-.2964,-.1729,0,-.2446,.1729,0,-.2723,.1066,0,-.1916,.009,0,-.2133,-.1825,0,-.1843,-.0717,1,.3,.0898,0,.3361,.044,0,-.2687,.1946,0,.1663,-6e-4,0,-.2554,-.1596,0,-.2133,-.2416,0,-.1627,-.1681,0,-.2518,.0066,0,.341,.0343,0,.341,.2211,0,.0964,-.0102,0,-.2012,-.1801,0,.2301,.1235,0,.3494,.0765,0,-.241,.0777,0,.1554,.0946,0,-.2687,-.0127,0,-.1892,.1753,0,.0434,.0259,1,-.3265,-.1054,1,-.0843,-.009,1,-.2747,.0946,0,-.2735,-.1693,0,-.2133,-.1127,0,.112,.162,0,.2386,-.062,1,.0072,.0452,1,.288,.2452,0,-.1277,-.238,0,.2422,.1102,0,-.2614,-.1693,0,.3398,.1416,0,-.1084,.0066,1,-.2783,-.0994,1,.1386,.1235,0,-.1313,-.0404,1,.1265,-.0464,0,.2976,.0307,0,.2988,.244,0,-.2771,.1271,0,.3072,.0886,0,.2169,.0259,1,.3072,.0608,0,.3205,.2331,0,-.0964,.1849,0,.2675,.2006,0,.1253,-.1717,0,.2048,.0054,1,.1747,.0524,1,-.4277,-.2223,1,-.1422,.1512,0,-.0675,.1717,0,-.2,.1223,0,.1036,.0705,1,.3735,.0982,0,.0012,.2042,0,-.2952,-.1524,0,-.1976,.1163,0,-.2795,.103,0,.0024,-.156,0,-.0892,-.0247,1,.3169,.1898,0,.0542,-.162,0,-.253,-.2042,0,-.2964,-.0633,0,-.1325,.003,1,.3373,.1404,0,-.4639,-.2416,1,.1578,-.2199,1,-.0747,.1886,0,.0217,.0355,1,-.0976,.1488,0,.0747,-.1669,0,-.094,-.1958,0,.2036,.0464,1,-.2108,-.2139,0,-.0831,-.0211,1,-.1663,.15,0,.2506,-.0114,1,-.2651,.1211,0,.2325,-.1355,1,-.0494,.0199,1,.3687,.1488,0,-.241,.2139,0,.447,.2404,0,-.2819,-.2042,0,.1639,.0922,0,.2639,.1861,0,.1157,-.0307,0,.3012,.1151,0,-.1096,.1958,0,.047,.2018,0,-.0554,.2054,0,-.1145,.0223,1,-.2205,.0319,0,-.1494,.2042,0,-.2795,-6e-4,0,-.0313,-.1886,0,-.1229,-.2018,0,-.2301,-.0416,1,-.2482,.0741,0,-.2566,-.056,1,-.0337,.1645,0,.1651,-.0777,0,.2663,.1271,0,-.1675,-.0657,1,.3434,.0825,0,-.1988,-.1741,0,.253,-.0886,1,.1072,-.1633,0,.294,-.05,0,.0036,.1717,0,.1072,.0331,1,-.2193,.0428,0,.0157,.1608,0,.2783,.0416,0,.2988,.1657,0,-.1506,-.0175,1,-.141,-.2211,0,.0675,-.0777,0,-.2578,.1693,0,.3349,.144,0,.1771,-.0657,0,-.2169,.0307,0,-.2205,.0054,0,-.0651,-.0151,1,-.1627,.1416,0,.3181,.1078,0,-.2904,-.1223,1,.2819,.062,0,-.0337,-.1753,0,.2169,.1331,0,-.2506,.0777,0,-.2169,.1705,0,.0759,-.15,0,.012,.1753,0,.0639,-.0922,0,-.2169,.1187,0,.2807,.0355,0,.2181,-.0078,1,-.1843,.0259,0,-.0301,-.1861,0,.1735,-.0982,0,-.1313,.1464,0,.0952,.1524,0,.312,-.0645,0,.2446,-.1681,1,-.0964,-.1886,0,-.3265,-.109,1,-.2072,.0608,0,.1205,-.0367,0,.2434,.1223,0,-.1133,.0175,1,.3036,-.0283,0,-.2976,.0789,0,-.2928,.1934,0,-.2,-.1175,0,.1675,.0199,1,-.0904,-.0259,1,-.2494,.1355,0,.0831,.0693,1,-.2458,-.0825,1,-.1241,-.1801,0,-.0928,-.0283,1,.3108,.1958,0,.094,.1873,0,-.1639,-.1717,0,-.2494,.1343,0,.2325,-.1681,1,-.2434,-.2018,0,-.2807,-.2102,0,-.2952,.0596,0,-.0169,.0102,1,.3108,.0259,0,.2398,.1175,0,-.0337,.0054,1,-.2349,.1452,0,-.1325,-.0223,1,.0639,.0512,1,-.1241,-.0452,1,.1265,-.0175,0,.2735,.0789,0,.0422,.144,0,-.247,-.1319,0,-.2253,.062,0,.0289,-.1367,0,.0386,.1355,0,.0554,-.2114,0,.153,-.2283,1,-.1771,.1645,0,-.3108,-.1018,1,-.1301,.2054,0,-.1988,-.0982,0,.0265,.1307,0,-.2506,-.1078,1,-.306,-.05,0,.0578,-.2151,0,.2361,-.1102,1,.3843,.1259,0,.0229,.162,0,.1627,-.2211,1,.0361,.0452,1,-.2506,.0741,0,-.2325,-.1922,0,.2301,-.1813,1,.2458,-.0886,1,-.1831,-.0223,1,-.2614,.0283,0,.2892,.2247,0,-.0265,-.2259,0,-.1349,-.2223,0,.1566,.0235,1,-.2434,.209,0,.0964,-.0922,0,.0373,-.2199,0,.1084,-.1066,0,.3373,.1271,0,-.2422,.1042,0,-.2193,.0235,0,.2036,.1584,0,.0373,.1488,0,.0434,-.1849,0,.1783,-.1187,0,.4048,.1886,0,-.2988,-.1934,0,-.0904,.1693,0,-.1687,.1705,0,.1494,-.0404,0,-.2373,-.0982,1,-.2843,-.0476,0,-.2301,-.0608,1,-.2843,.0295,0,.0012,.0367,1,-.2892,-.1259,1,-.2313,.1319,0,.3446,.0536,0,-.3048,-.1163,1,.2614,.1934,0,-.0458,.0331,1,.1976,.0886,0,.3193,.1247,0,-.2157,-.0428,1,-.2253,.0886,0,.1036,.1524,0,-.3,.0645,0,.0843,-.1367,0,-.1133,.1886,0,-.141,-.2127,0,.1819,-.0355,0,-.1289,-.2343,0,.1988,-.0669,0,-.2193,-.0536,1,.2253,-.1524,1,.0723,.0476,1,-.1831,-.0548,1,.3072,-.091,0,.2663,.1765,0,.0988,.05,1,-.3976,-.1789,1,-.041,.1392,0,-.2048,-.0765,1,-.2422,.162,0,-.3048,-.1753,0,-.1976,-.2151,0,-.2145,-.1343,0,.1133,-.0873,0,-.2699,.0211,0,.3205,.1753,0,-.3867,-.1717,1,-.1639,-.1777,0,.3482,.1235,0,.0482,.0211,1,-.1807,.2175,0,-.2807,-.2259,0,.1578,-.0681,0,-.2518,-.1404,0,-.2398,.0404,0,.3133,-.0548,0,.0036,-.1765,0,-.3602,-.1572,1,-.2373,-.2187,0,-.1771,.2199,0,.3711,.1271,0,.153,.038,1,.0422,.1584,0,.1783,.05,1,.2482,.0151,1,.1398,-.0717,0,.2711,.0512,0,.3217,.0922,0,-.259,-.1608,0,-.2145,-.0633,1,-.2108,-.0753,1,-.1241,.1982,0,.0723,.0934,0,-.2759,-.1018,1,-.1952,-.2295,0,.3096,-.0572,0,.1807,-.0512,0,-.2819,-.1247,1,-.1313,-.009,1,.1867,-.209,1,.0771,.0235,1,.0699,.1693,0,.241,.1886,0,.4024,.156,0,.2313,.0175,1,-.0795,-.0151,1,.0193,.0608,1,-.3639,-.144,1,.2783,.0741,0,-.2976,.0331,0,-.2494,.009,0,.2747,.1633,0,.0795,-.1331,0,.1229,-.1054,0,.0651,-.2066,0,.2241,.003,1,.2,-6e-4,1,.0458,-.191,0,-.2675,.162,0,.2494,-.1283,1,-.241,.05,0,.1904,.0741,0,-.2301,-.1886,0,-.0169,.144,0,.012,-.2139,0,.0964,-.0645,0,-.2434,-.2416,0,-.1181,.1681,0,.0084,.2042,0,-.0602,.1693,0,-.1024,-.0271,1,-.2325,.0343,0,.0145,-.1584,0,-.1687,.1633,0,.2904,.0837,0,.2494,.203,0,.0072,-.1572,0,-.194,.1355,0,-.0217,.1669,0,.0506,-.1801,0,-.2831,.1801,0,.3012,.191,0,.1554,.1271,0,-.2771,-.1982,0,.1229,.1416,0,-.2711,-.1982,0,-.1964,-.1524,0,.0627,-.1861,0,-.2602,-.003,0,-.2506,.2199,0,.1048,.0307,1,-.0759,-.2416,0,-.1988,.1452,0,.0048,.1633,0,-.3036,-.2319,0,.1494,-.0717,0,-.2988,.2018,0,-.259,.0428,0,-.247,-.2367,0,.1205,.1211,0,-.041,.2114,0,-.2747,-.0922,1,-.2386,.1958,0,-.2783,.1355,0,.1169,-.0367,0,.1036,-.0946,0,-.0277,.1753,0,-.0361,-.1657,0,-.1361,-.0139,1,-.2819,-.0319,0,.3048,.0669,0,.2554,-.1428,1,.0072,-.1898,0,.2747,.1813,0,.3012,-.091,0,.3217,.2392,0,.3639,.1548,0,-.2133,-.009,0,-.3024,.0536,0,-.288,-.0886,1,-.0964,.2187,0,-.2229,.1729,0,.3145,.1645,0,.1108,.0355,1,.4108,.1825,0,-.212,-.1355,0,-.0855,-.2247,0,.1036,-.162,0,-.0855,-.0163,1,.0542,-.2054,0,-.0024,.1271,0,.2157,-.197,1,-.1157,-.191,0,-.2663,-.0753,1,.1,.1223,0,.1349,-.2512,1,.288,.1476,0,.0819,.0669,1,.2904,.0187,0,-.059,-.2392,0,-.2036,.2175,0,.0675,-.1994,0,-.2687,-.1681,0,.088,.1271,0,-.2386,-.0211,0,-.2169,-.1151,0,.0759,-.1572,0,.2904,.0151,0,-.1169,-.1717,0,.2699,-.0777,1,-.3084,-.1114,1,.0289,.1681,0,-.0277,.2114,0,.2964,.0584,0,.1229,-.262,1,-.2976,.0512,0,.0301,.0331,1,.1265,-.0512,0,-.2892,-.15,0,-.2675,.1596,0,-.2651,.1681,0,-.1217,.2054,0,-.2036,.0428,0,.3181,-.0343,0,.0253,.038,1,-.1843,.0729,0,-.2663,-.2271,0,-.2193,.1102,0,.1181,-.2608,1,.0819,.1681,0,-.0518,-.2102,0,.1217,.1127,0,-.0855,.1825,0,-.294,-.0078,0,.294,.0307,0,.2482,-.0367,1,-.2422,-.0524,1,-.2542,-.1404,0,.0807,-.0801,0,.3639,.0681,0,.4699,.2524,0,-.1855,-.2018,0,-.3012,.1367,0,.0542,.097,0,.0663,-.0922,0,.2699,.2488,0,-.2373,.0934,0,-.2506,.2151,0,-.1169,.0199,1,-.2036,-.0729,1,.2687,.056,0,.0554,-.1223,0,.2012,.0873,0,.1024,.0355,1,.0265,-.1343,0,.0771,.0705,1,-.347,-.1319,1,.1614,-.0898,0,.3036,.1958,0,.1602,.1042,0,.3217,.2524,0,.153,.0657,1,-.1253,.1572,0,-.2639,.1849,0,.3361,6e-4,0,.2434,.1247,0,.1289,-.2488,1,.0518,-.1066,0,.1361,.0922,0,.2783,.1066,0,.3506,.1114,0,-.1807,-.2127,0,.1277,.1247,0,.0241,-.2018,0,-.2904,.1645,0,-.2458,-.1633,0,.1446,.0934,0,.3108,.003,0,.0169,.0187,1,.1542,-.0536,0,-.0072,-.1584,0,.3,.0367,0,-.2819,.1946,0,-.253,.0464,0,.0036,.056,1,.0084,.0175,1,-.2771,.038,0,.0928,-.1464,0,.2482,.009,1,-.0434,.0416,1,-.0614,-.1946,0,-.3193,-.1271,1,.1133,.0717,1,-.1193,-.1717,0,.2036,-.2127,1,-.0554,-.2271,0,.1699,-.0199,0,.3084,.1934,0,.1253,.044,1,.2988,.0524,0,-.0325,-.2367,0,-.2867,.1175,0,.2578,-.1392,1,.0096,.1428,0,-.1422,-.2416,0,.3843,.1753,0,-.2663,-.1331,0,-.3627,-.1428,1,-.1892,-.2127,0,-.2566,-.0922,1,-.2458,-.1717,0,-.1386,.1608,0,-.247,.0705,0,.3458,.1849,0,-.2867,-.1042,1,.0217,.0645,1,-.1084,-.2428,0,-.2217,.062,0,-.2398,-.1488,0,-.0892,-.2235,0,.2036,-.2114,1,-.3735,-.1813,1,-.2735,-.0837,1,.3,.1548,0,.0783,-.0861,0,.2193,-.0018,1,-.2205,-.209,0,.3096,-.0741,0,.1639,-.0175,0,-.2398,.0994,0,.0434,-.138,0,-.206,-.2404,0,-.0084,.0331,1,.1566,.0861,0,.3012,.1741,0,.306,.0488,0,-.0566,.1669,0,-.1024,.0271,1,-.2952,-.1367,1,-.2096,.0512,0,.2217,-.1958,1,-.2735,.0259,0,-.2699,.2018,0,-.2145,-.1078,0,-.2386,-.0488,1,.0759,-.1163,0,.0783,-.1753,0,-.2145,-.1331,0,.1964,.0693,0,-.0458,.1873,0,-.1145,.0042,1,.0675,.044,1,-.2325,.1211,0,.2916,.1283,0,-.1783,-.0404,1,-.2253,-.238,0,.0952,-.0042,0,-.2771,-.1669,0,.2229,-.1416,1,.1747,-.0078,0,.2723,-.0825,1,-.3036,-.0187,0,-.3048,.0235,0,-.2554,.0476,0,-.0518,-.1681,0,.1398,-.1078,0,.0831,-.0331,0,.3181,.1994,0,.2771,.0633,0,.0759,.1608,0,.1036,.1331,0,.2181,.0331,1,-.1687,-.056,1,.0398,.1271,0,-.188,-.203,0,.2205,-.162,1,-.259,-.1139,1,.3361,.0307,0,-.2663,.2187,0,-.2602,-.1331,0,.2566,-.0199,1,.312,.1283,0,.259,-.0223,1,.0566,.1777,0,.312,.0669,0,.1663,-.0982,0,.1735,.0633,1,-.3313,-.1151,1,.0012,-.2102,0,.3687,.1645,0,-.2771,-.1789,0,.0867,.062,1,.147,.15,0,.3795,.1319,0,-.2277,-.091,1,-.1084,.15,0,.1337,-.0982,0,.0241,-.2163,0,.1048,.0343,1,-.194,-.1777,0,-.3892,-.1898,1,-.2952,-.2416,0,-.0217,.1693,0,.2916,.1127,0,.2892,.2343,0,.1193,-.0572,0,-.0831,.1861,0,-.3795,-.1729,1,.1554,.1331,0,.0651,-.2018,0,-.288,-.0958,1,.0735,.0717,1,.0651,.0873,0,-.1458,.1825,0,-.212,-.044,1,.353,.0789,0,-.1133,-.1861,0,-.2566,.0078,0,.0663,.097,0,.1048,-.2548,1,-.2386,-.2006,0,-.1169,-.2066,0,-.2639,-.2259,0,.1229,-.1331,0,.2542,.1922,0,-.2602,.1175,0,-.1928,.0837,0,-.241,.2211,0,-.3024,-.0139,0,-.3386,-.1355,1,.3145,.1765,0,.3337,.0922,0,.4289,.2102,0,.1711,-.0861,0,.2506,.0018,1,.0434,-.2102,0,.0711,.1235,0,-.2205,.0042,0,.059,.1319,0,.053,.1042,0,.1566,-.0054,0,-.0518,-.209,0,.0253,.0428,1,.1157,-.0139,0,-.3566,-.1645,1,.1157,.062,1,-.106,-.209,0,.153,.0813,0,-.2675,.1886,0,-.3012,.0669,0,-.2398,-.0861,1,.3133,-.0307,0,.2735,-.0608,1,.0855,-.0946,0,-.0723,.1946,0,.1373,-.109,0,.394,.1657,0,.1229,.1163,0,-.0157,-.197,0,-.1916,.1187,0,-.2157,-.0572,1,-.2807,-.0151,0,.3771,.0958,0,-.253,.197,0,-.0928,-.1886,0,.1964,-.1729,1,.2602,-.0608,1,-.1952,-.0488,1,-.1434,-.0512,1,-.1988,-.2151,0,-.0169,-.2367,0,-.0181,.056,1,-.2313,-.2416,0,.3325,.1355,0,-.0398,.0367,1,-.2265,-.1307,0,-.112,.1813,0,-.0217,.038,1,.1759,.0259,1,-.0578,-.0066,1,.141,-.2319,1,-.0855,-.1753,0,-.1434,-.038,1,.0892,-.1584,0,.2892,.2163,0,-.0301,-.1958,0,-.2675,-.1934,0,-.2193,.1355,0,.0289,.2078,0,-.2072,-.1416,0,.1699,-.0994,0,.359,.0898,0,.0024,.0042,1,.2434,-.0873,1,.2831,.0861,0,-.1928,-.1139,0,-.2506,.2078,0,.0795,.0355,1,.0614,-.1898,0,-.2747,-.044,0,.2458,-.0681,1,-.0036,-.1608,0,-.1337,-.0151,1,.2807,.1717,0,-.0759,.1849,0,-.0494,-.2175,0,.106,-.0199,0,.1253,.1163,0,-.0012,.1331,0,-.0036,.1886,0,-.2434,-.0681,1,.0434,.0367,1,-.0398,.1958,0,.2819,.2018,0,-.0988,.2175,0,-.0289,-.1849,0,-.0759,-.1717,0,-.1253,-.1777,0,.2373,-.1452,1,-.1952,.0355,0,.0494,-.1211,0,-.2277,.0994,0,-.2494,.1548,0,-.2386,.0355,0,.3434,.0054,0,.2265,-.0102,1,-.294,.0452,0,.0289,.209,0,-.2964,.1536,0,.2614,.0681,0,-.3458,-.1464,1,-.1,.0042,1,-.2578,-.1994,0,-.2386,.0078,0,-.1386,-.0127,1,-.1663,.1512,0,-.3952,-.1777,1,.0976,.0078,0,.2337,-.0175,1,.159,-.0163,0,-.2349,-.2367,0,.1735,-.0428,0,-.1422,.2006,0,.2265,-.0042,1,.3446,.0789,0,.0976,.0271,1,.2313,-.1753,1,-.0241,-.2042,0,-.0434,-.2283,0,.3157,.0524,0,.2578,.2428,0,-.1783,-.1705,0,.3024,.1512,0,-.2735,.1801,0,.0518,-.1428,0,.2699,-.0572,1,.3169,.0295,0,-.1759,.1958,0,.3169,.1307,0,-.4325,-.2066,1,-.0783,-.0114,1,.1217,-.0837,0,.312,-.0464,0,-.2,-.1139,0,.1747,.097,0,-.1627,.1886,0,-.3723,-.1789,1,.2,-.0295,0,.3627,.1114,0,.1036,.0464,1,-.159,-.1873,0,.1639,.1114,0,.1,-.1428,0,-.2084,-.244,0,-.194,-.1127,0,-.2337,.1512,0,-.1205,-.0175,1,.0096,.1633,0,.0542,-.1717,0,.0446,.1114,0,.1048,-.1512,0,.0566,-.1946,0,.3627,.1307,0,-.147,.1813,0,-.0614,.2042,0,-.4458,-.2319,1,.0675,-.1861,0,-.0373,-.2355,0,-.2916,.1355,0,.1301,.0392,1,.0542,.1946,0,-.2012,-.2355,0,.2518,-.0078,1,.2361,-.1295,1,-.2458,-.1753,0,.1807,.0259,1,.1687,-.0524,0,.041,-.2151,0,.2494,-.0717,1,-.1663,.2018,0,.1157,.0958,0,-.2831,-.144,0,.2964,.0524,0,-.012,-.1994,0,-.2807,-.0801,1,-.0229,.0283,1,-.0084,.0355,1,.3373,.1801,0,-.2084,.0235,0,.3253,-6e-4,0,-.3048,-.2139,0,-.1988,.2018,0,-.0108,-.0018,1,-.2855,-.1861,0,-.1867,-.1886,0,-.2711,.1102,0,-.2096,.162,0,-.2253,-.2283,0,.112,-.25,1,.2831,.0753,0,-.0675,-.2211,0,.1289,.0042,0,.3349,.1801,0,-.2627,.0488,0,.1036,.1054,0,.0241,.1259,0,-.3301,-.15,1,.0916,-.0187,0,-.1988,.0741,0,-.2289,-.1765,0,.0831,.091,0,.4687,.256,0,.2952,.0717,0,-.1723,.1898,0,-.0096,.2151,0,.0386,.1729,0,-.2422,-.0994,1,.2651,-.0669,1,-.2783,-.1536,0,.1108,.0886,0,.0602,.1127,0,.3349,.238,0,-.3422,-.1428,1,.3145,.2042,0,-.2675,.0331,0,.0747,.1825,0,-.2458,-.1066,1,.1458,.15,0,-.2446,-.0777,1,-.259,-.0837,1,.2771,.1355,0,-.2952,-.0922,1,.3807,.162,0,.1952,-.0223,0,-.1145,-.1946,0,.3084,.2416,0,.0843,-.1777,0,-.212,.0416,0,.0771,-.1187,0,-.0205,.1705,0,.2458,-.1488,1,.3,-.0849,0,.241,.2139,0,.1627,-.0476,0,.0072,-.2139,0,-.1253,-.0018,1,-.2494,.044,0,.0916,-.1127,0,-.0554,-.1994,0,-.3398,-.1199,1,.1904,-.0765,0,.2566,.191,0,-.0253,.1825,0,-.2904,-.1235,1,-.3301,-.1452,1,.1096,.1163,0,-.2325,.1259,0,-.1904,-.0343,1,.3084,.0861,0,.1048,.1295,0,-.0349,-.1958,0,-.2482,-.1295,0,-.1759,-.0187,1,.3337,.2343,0,.2699,-.0717,1,.2651,-.0681,1,.0157,.1705,0,-.2687,-.0958,1,.1133,.1367,0,.0566,.2006,0,.2988,.1295,0,-.0253,.191,0,.2289,-.0139,1,-.3024,.0199,0,-.2566,-.0367,0,-.141,.197,0,-.2759,.1705,0,.3398,.1404,0,-.2566,.1319,0,-.0133,.038,1,-.247,-.0223,0,-.2855,.062,0,.2349,.1163,0,.0193,-.1596,0,.2843,.0753,0,.2651,-.1235,1,-.241,-.0813,1,.0831,.1367,0,.088,-.0163,0,-.2964,.0922,0,-.1506,-.1729,0,-.0916,.209,0,-.2988,.097,0,.1361,.144,0,.3133,.2042,0,.059,.1295,0,-.3325,-.1307,1,-.0614,-6e-4,1,-.0699,-.2127,0,.0554,.0608,1,.2855,.1861,0,.0024,.1765,0,-.0157,-.2223,0,-.4241,-.2139,1,-.3036,-.238,0,.0663,-.1404,0,-.088,.0175,1,-.2337,-.1801,0,-.2422,-.1572,0,-.0506,-.1765,0,-.1193,.1693,0,.1627,-.0464,0,-.0325,.1536,0,.2361,-.0066,1,.0217,.0464,1,.0446,.1946,0,.294,.0404,0,.0289,.1476,0,.2843,.0681,0,.259,.097,0,-.2181,-.1066,0,.2518,-.1199,1,.1133,.1392,0,.1518,.0452,1,.2024,.0669,0,-.2904,-.1934,0,.2843,.1199,0,.3542,.1476,0,.0988,-.0946,0,-.2229,-.1608,0,-.1807,-.0645,1,-.3036,.2114,0,-.2892,-.1886,0,-.2518,-.1934,0,.2518,.1849,0,-.2578,.0307,0,-.0819,.0054,1,.0651,.1018,0,-.247,-.2078,0,-.0699,-.1789,0,-.2518,.1777,0,-.0855,-.0223,1,.4012,.1669,0,-.3024,.0223,0,-.2373,-.009,0,-.2133,.138,0,-.2831,-.2428,0,-.2072,.1837,0,.1205,-.0199,0,-.2687,.1705,0,.1723,-.2018,1,.1084,.138,0,.2843,.103,0,-.1542,.209,0,.1446,-.2319,1,.306,.2572,0,-.1542,.1825,0,.0337,.1777,0,-.0313,-.2367,0,.0747,-.0669,0,-.0458,-.1849,0,.0807,.1922,0,-.4506,-.2235,1,.153,-.2307,1,-.2301,.1717,0,-.3542,-.1693,1,.259,.2151,0,.2325,.0127,1,-.1602,-.0608,1,-.3,-.1645,0,.0988,.1705,0,-.1795,-.0512,1,.4084,.1813,0,.1048,.1006,0,-.2434,.0982,0,.2663,.2392,0,-.3337,-.109,1,.2711,.0825,0,.1964,.0512,1,.1723,.1187,0,-.194,-.1922,0,-.1554,.1428,0,.3133,-.0512,0,-.2759,-.2223,0,.2036,-.1946,1,.1108,.156,0,-.2289,-.238,0,.3518,.0994,0,.2036,-.2018,1,.2639,-.0139,1,.1133,.1596,0,.212,-.0066,1,.3855,.1657,0,.2916,.1476,0,.1687,-.0259,0,-.0036,-.2343,0,.0301,-.1572,0,-.1952,.0018,0,-.2325,-.156,0,-.1145,.0018,1,-.412,-.2078,1,.2193,-.1548,1,-.4506,-.2307,1,-.2145,-.1741,0,-.2506,.1223,0,-.0614,-.0102,1,.2916,.0175,0,-.2193,.1717,0,.2072,.0042,1,-.1687,.2018,0,.0855,-.1102,0,-.2277,-.1946,0,.1325,-.0271,0,.1976,.0223,1,.0386,.144,0,.2518,.0018,1,-.2964,-.1524,0,-.1964,.0524,0,.3024,.0355,0,.294,-.103,0,-.1614,-.238,0,.0795,.1753,0,-.2916,-.1175,1,-.1699,.1404,0,.2072,.0283,1,-.1627,.1958,0,.1325,.0283,1,-.0386,.0416,1,-.2759,-.0428,0,.2783,.1705,0,.0422,.0247,1,.1651,-.0922,0,-.0566,.1548,0,.012,.1367,0,.0614,.0367,1,-.3928,-.1922,1,-.2747,-.0283,0,-.0084,-.1741,0,-.1916,-.1223,0,-.2084,.1693,0,-.1241,-.2102,0,-.206,-.1789,0,-.0337,.2006,0,-.3265,-.1512,1,-.2434,.0753,0,.0494,-.1078,0,.1434,.0235,1,-.2518,.1392,0,.1157,.1355,0,.1819,-.0873,0,.3169,.1873,0,.3398,.2151,0,.3952,.1886,0,-.3349,-.1572,1,.3277,.2416,0,-.206,-.05,1,-.4434,-.2151,1,.0831,-.1608,0,-.2855,-.0307,0,.3084,.091,0,.1614,.0645,1,-.3434,-.1572,1,.1795,.0596,1,.3072,.0741,0,.141,-.1018,0,-.1506,-.0355,1,.1,-.1584,0,-.2373,.009,0,.3422,.0139,0,.1614,.1127,0,-.053,.1657,0,.1518,-.2476,1,-.1627,.1765,0,-.2277,-.2271,0,.2289,-.1861,1,-.0386,-.2416,0,.1711,.0355,1,.2699,.1608,0,-.0205,-.2018,0,-.347,-.1657,1,-.0506,-.2066,0,-.1759,-.2428,0,.1301,.1078,0,.3096,.15,0,.1205,-.0283,0,.0205,-.2199,0,.0843,-.0873,0,.3434,.0512,0,-.2518,-.2199,0,.3627,.1608,0,.059,-.1657,0,.359,.0476,0,-.053,.15,0,-.0627,.1657,0,.1976,-.1837,1,.1036,.0295,1,-.1241,-.2139,0,-.0771,-.009,1,-.1904,.2127,0,.1916,-.0367,0,.1639,-.0958,0,.3301,.0355,0,.047,.1199,0,.1831,-.203,1,-.2627,-.1645,0,.347,.1789,0,.0024,-.1837,0,-.0205,.0259,1,.1723,-.1247,0,-.1795,-.238,0,.3831,.1789,0,-.3048,.1428,0,.1349,-.0958,0,.353,.1464,0,.1277,.0187,1,-.1855,-.0886,0,-.2157,.203,0,.3361,.1633,0,-.0506,-.2416,0,.1566,-.0476,0,.0614,.1741,0,.0578,-.1054,0,-.2867,-.1801,0,.0759,-.1861,0,.0916,.1163,0,-.2663,-.1151,1,-.0771,.1958,0,-.112,.0223,1,.1012,-.1127,0,-.2482,-.1054,1,.1843,-.097,0,.2373,-.1669,1,-.1831,.2163,0,-.2434,.0355,0,.1361,-.2343,1,.3,.1753,0,-.259,-.2018,0,.2578,-.1187,1,-.2892,.0633,0,.3807,.1536,0,-.1386,-.1741,0,.2614,.0789,0,-.3289,-.1199,1,.2325,-.1211,1,-.247,-.1512,0,-.253,.2078,0,-.0916,.0078,1,-.0145,.2114,0,-.2446,.1946,0,-.2458,-.1922,0,.1253,-.1343,0,.3639,.138,0,.0807,.0994,0,.147,.0873,0,.0265,-.2054,0,-.2265,-.0861,1,-.1,.0054,1,-.2651,.1705,0,.1157,-.2524,1,-.1325,.1958,0,-.3024,-.1295,1,.3373,.1259,0,-.1361,-.1777,0,.2747,.1151,0,.2518,-.0042,1,.2831,.1982,0,-.1506,-.0078,1,.3313,-6e-4,0,.0422,.2042,0,-.4349,-.2223,1,.1735,-.0307,0,.2133,-.0018,1,-.3048,.203,0,.206,-.1922,1,-.2289,.1657,0,.3651,.1114,0,.1434,-.0946,0,-.141,-.197,0,.1325,.0211,1,0,-.1645,0,.4398,.2114,0,.3422,.2018,0,-.0542,-.003,1,-.1108,.191,0,-.2229,-.0512,1,-.2759,.0741,0,.3253,-.0452,0,-.2759,.0946,0,0,.0343,1,-.0795,.1633,0,-.1012,.197,0,-.2361,.1608,0,.1675,.1187,0,.2169,-.0127,1,-.3048,-.0211,0,-.1627,-.197,0,-.0289,-.1825,0,-.1542,.2114,0,.0675,-.097,0,-.1386,-.2416,0,.1108,-.0898,0,.3193,.0428,0,-.1361,-.2235,0,.0349,.1283,0,.0916,-.2705,1,.012,.1548,0,.094,-.1331,0,-.2687,-.0982,1,.1386,.0512,1,.2807,.2259,0,-.1843,-.0211,1,-.2096,-.1259,0,.2446,-.1006,1,.3072,.056,0,-.2181,.1355,0,-.2614,-.1536,0,.2964,.0994,0,-.2663,.1512,0,.212,.15,0,-.1024,-.0054,1,.3747,.1006,0,.1108,-.056,0,.0169,-.1813,0,-.1867,-.2006,0,-.094,-.2247,0,.094,.0187,1,-.0253,.038,1,-.1024,.1765,0,-.4265,-.2102,1,-.2542,-.0295,0,-.0012,.0343,1,.1422,.0548,1,.3494,.0223,0,.1325,.1127,0,-.241,.1367,0,.1675,.1861,0,.2157,-.1741,1,-.2663,-.062,1,.2169,.1392,0,.1386,.0319,1,.2482,-.0102,1,.306,.197,0,.1386,-.1404,0,-.2325,-.197,0,.0361,.1886,0,.1096,.1018,0,.0639,-.0886,0,.0663,-.2006,0,.088,-.0175,0,-.0554,-.0127,1,.0157,.0102,1,.0241,.1151,0,-.2494,-.0633,1,-.2048,-.2283,0,-.2446,-.0765,1,.2181,-.1452,1,.2229,.0367,1,.1542,-.0693,0,-.1964,.1608,0,-.2602,-.0572,1,-.1988,.0355,0,.3253,.1801,0,.3,-.0729,0,-.2133,-.2319,0,-.2386,-.0163,0,.2566,.1958,0,.1747,-.0584,0,-.1699,-.2175,0,-.294,.2187,0,.0867,-.097,0,-.3,.1596,0,.2651,.2476,0,.2807,.2476,0,.1904,.097,0,-.0542,-.1741,0,.3518,.1524,0,.0554,.0572,1,.2723,-.0813,1,-.2494,.1789,0,.1819,-.2114,1,.1084,.1319,0,.1518,-.1151,0,.2795,.0922,0,.1253,-.1536,0,-.0964,.1608,0,-.1831,-.2151,0,.1699,.0151,1,.0446,-.1861,0,-.2747,.0934,0,.0699,-.0837,0,-.2337,.1211,0,-.1482,.144,0,.2193,.1355,0,-.159,.1717,0,.0506,-.1102,0,-.2,.0934,0,-.2566,.05,0,-.0759,.003,1,.2759,.1536,0,-.0747,.191,0,-.0169,.056,1,.3325,.2331,0,.0807,.0584,1,-.288,.2187,0,-.2614,-.1584,0,.2759,.0849,0,-.247,-.0861,1,.2337,-.0042,1,.388,.1235,0,-.1325,-.0428,1,.1157,-.0801,0,.2398,-.0886,1,-.0422,.1524,0,-.2434,.0813,0,.3157,.2271,0,-.2699,-.1392,0,-.1904,-.162,0,-.2651,.0825,0,.0747,.109,0,.2747,.2114,0,-.0843,-.203,0,-.0446,.0211,1,.1651,.044,1,.2855,.1693,0,-.0651,.1801,0,.3783,.1307,0,.1699,.0319,1,-.2482,.038,0,-.2627,-.244,0,.0819,-.0669,0,.1663,-.2187,1,-.112,.2139,0,.0422,-.2127,0,-.2373,.0765,0,-.3759,-.1657,1,-.1988,.203,0,-.0373,.1584,0,-.306,.1006,0,-.2494,-.1271,0,.0349,.1392,0,.0807,-.191,0,-.147,-.2066,0,.1867,.0464,1,-.0627,.038,1,-.0675,.1861,0,-.2265,-.0801,1,-.2976,.1054,0,.1,-.2572,1,.3133,.1114,0,.0759,-.1476,0,-.212,.0331,0,.0289,.0175,1,.1229,-.05,0,.147,-.2343,1,.0867,.0705,1,.1072,-.003,0,-.0108,.0404,1,-.0783,.156,0,.1446,-.2428,1,.0494,.197,0,.0904,-.0331,0,.2265,-.0114,1,-.1867,.097,0,.3831,.1416,0,-.2928,-.1295,1,-.1867,-.2428,0,.1373,.0054,0,-.0518,.2102,0,.1506,-.2307,1,-.188,.0319,0,.4361,.2066,0,.0819,-.0223,0,-.0976,-.1849,0,-.1542,.1898,0,.3506,.0693,0,.047,-.1139,0,.0157,.1584,0,-.006,-.156,0,.153,-.1199,0,-.4048,-.1982,1,.1675,-.2355,1,-.3048,.0705,0,.3217,.1536,0,.1783,.0837,0,.3157,.1006,0,-.2494,.0247,0,.3313,.0223,0,.4482,.2295,0,.0277,.1789,0,.2422,-.0982,1,.1325,.0849,0,-.2,-.2066,0,.3277,-.0355,0,.1795,.0139,1,-.1855,.0681,0,.1952,-.1849,1,-.259,.1235,0,.0843,-.1669,0,.3193,.197,0,.1301,-.091,0,-.0133,-.2102,0,-.2892,-.109,1,.2867,-.1163,0,.2892,.1873,0,.2687,.1837,0,.1964,.0018,1,-.1699,-.0584,1,.2157,.0428,1,.2024,.0789,0,-.2952,-.1729,0,-.1928,-.1801,0,.059,-.1789,0,.0096,.1994,0,-.4687,-.2524,1,-.2253,.0849,0,.0229,.1464,0,-.2892,-.0259,0,-.0614,-.0066,1,.1434,-.144,0,.2253,.0319,1,.0867,.1163,0,.2976,.0114,0,-.2542,.0187,0,.1072,-.2669,1,.0819,-.0837,0,.3024,.1536,0,.3,-.0645,0,-.2783,-.1416,0,-.2699,-.2078,0,.0265,-.1404,0,-.3831,-.1669,1,.0048,-.1861,0,.041,.0512,1,-.1795,.1584,0,.341,.0994,0,-.1494,-.2163,0,-.3819,-.1669,1,-.1145,-.1777,0,.2747,.1861,0,-.0361,.156,0,.312,.1681,0,-.2964,-.1163,1,-.3373,-.1139,1,.2313,.0199,1,.1458,.0849,0,.0831,-.1958,0,-.294,-.0633,0,.1639,-.0849,0,-.1072,-.2367,0,.1783,-.2066,1,.359,.15,0,.4337,.2199,0,.1831,.0404,1,-.0398,-.1934,0,.1747,-.097,0,-.2253,.0211,0,-.1024,.0187,1,-.1229,.1669,0,.3831,.1127,0,-.2518,.1584,0,.0518,.1898,0,-.3036,.0608,0,-.2012,-.0488,1,.0855,.0958,0,.3036,.1018,0,.1614,6e-4,0,-.1735,.1476,0,.1735,.0428,1,.2639,.2175,0,.0759,-.1343,0,-.2916,.0018,0,-.1831,.1163,0,.2313,.1259,0,.2169,.1355,0,.3072,-.0307,0,-.4771,-.2548,1,.1373,.0861,0,-.0578,.1428,0,-.1795,-.038,1,.0133,-.197,0,.1422,.0717,1,-.112,-.0175,1,-.0554,.1982,0,.3578,.0861,0,.1434,.0994,0,.3205,-.0331,0,.0458,-.2066,0,.2602,.0861,0,-.2313,.0837,0,-.2277,-.1404,0,.2229,.1512,0,.2265,-.0295,1,.2217,.0175,1,.3,.2464,0,-.2831,-.2054,0,-.3,-.0102,0,-.2843,-.0946,1,-.2048,-.2367,0,.0578,-.0982,0,-.3205,-.1199,1,-.0169,.1813,0,.2325,-.0211,1,.1349,-.0392,0,.1157,.1343,0,.3048,.0247,0,.2,.0187,1,.0361,-.1572,0,-.2,.1139,0,.2313,-.1729,1,.1807,.0849,0,-.3036,-.0958,1,.0711,-.1789,0,.0952,.162,0,.1217,.144,0,.3361,.0898,0,.1554,.0259,1,-.1048,-.0151,1,.0819,-.1259,0,-.3,-.003,0,.2482,-.0054,1,-.3048,.0741,0,.1193,-.062,0,.1048,.138,0,-.1843,.0584,0,-.1386,-.2367,0,-.1253,.1548,0,-.2012,-.1476,0,.1337,.0572,1,.0783,.0223,1,-.2373,-.2319,0,-.0639,-.2319,0,-.0229,.0404,1,.2253,.1367,0,-.294,.1777,0,.1482,-.0404,0,-.2663,.1886,0,-.3554,-.162,1,.3313,.0307,0,.1,.1849,0,-.241,.1849,0,-.2988,.0331,0,.4181,.2006,0,.2361,-.0584,1,-.0699,.162,0,-.2807,.1054,0,.2988,.0958,0,.1988,.0849,0,.059,.0886,0,.4241,.1958,0,-.1783,-.2066,0,-.2627,-.2163,0,-.1928,.2199,0,.2831,-.1235,0,-.2988,-.1982,0,-.0241,.1837,0,-.459,-.2392,1,-.0482,.038,1,-.4494,-.2211,1,.1554,.038,1,-.1301,.1524,0,.2482,-.0283,1,-.1916,-.1428,0,.2892,.0994,0,-.194,.203,0,-.2217,-.2151,0,.2518,-.0982,1,-.2687,-.0114,0,.1108,-.0584,0,-.1458,.2042,0,-.3819,-.1729,1,-.1627,-.0452,1,.1289,-.0982,0,.1205,-.1536,0,-.2614,-.2018,0,-.2096,-.1825,0,.2373,-.0596,1,-.2518,.1102,0,-.2313,-.1536,0,-.2506,.1825,0,-.2819,-.2235,0,.1952,-.0319,0,.3277,.0247,0,.0747,.1922,0,-.0446,.2042,0,.0723,-.0958,0,-.2133,-.1837,0,.2988,.0789,0,.0699,-.103,0,-.0831,-.2404,0,.012,-.1777,0,-.2217,.097,0,.0337,.0488,1,-.0988,-.2139,0,-.1229,.1837,0,-.2169,-.1271,0,-.1349,-.1681,0,.3145,.2548,0,.1795,.0765,0,.2663,.1934,0,.1687,-.1102,0,-.2566,.1741,0,-.2639,-.2247,0,-.2687,-.1175,1,.3169,.1295,0,.0892,.05,1,.0867,-.1139,0,-.1771,-.0428,1,.3458,.0657,0,-.0723,.156,0,.0759,-.1018,0,.112,-.0211,0,.0036,.203,0,.0928,.1729,0,.1313,.0717,1,.3169,-.0536,0,.1747,-.056,0,-.2024,-.144,0,.1699,-.0114,0,.1518,-.1512,0,-.1169,-.0018,1,-.2904,-.2066,0,-.2687,.1127,0,.3145,.1066,0,-.1458,-.2139,0,-.2422,.1343,0,-.2602,.2187,0,.3108,.2572,0,-.294,-.1524,0,.0205,.0584,1,.0735,.0524,1,.088,-.1548,0,-.2843,.1596,0,.453,.2295,0,.0422,-.1524,0,.3783,.1151,0,.1193,-.2633,1,.3096,.003,0,.2,-.2151,1,-.0759,-.1741,0,-.2976,.0898,0,-.3096,-.1042,1,-.2711,.0837,0,-.1422,6e-4,1,.1386,-.0211,0,.4,.1488,0,.2241,.1464,0,.388,.1464,0,-.0277,-.1898,0,.047,.1898,0,.0687,-.0958,0,.3193,-.0596,0,-.2325,.1536,0,-.006,-.1753,0,.0446,.0187,1,-.0157,.1849,0,.3084,-.0307,0,.0506,-.1536,0,.0265,.1416,0,-.2542,-.0163,0,-.2181,-.1717,0,.0169,.1922,0,-.0651,.1404,0,-.2699,.0018,0,-.3,-.2295,0,-.2012,.1488,0,-.288,.1428,0,-.1783,.1693,0,-.3205,-.1452,1,.2229,-.1464,1,-.1687,-.209,0,.0241,.1669,0,.0494,-.1392,0,.0807,-.0608,0,.153,.1066,0,-.288,-.197,0,-.1373,-.2018,0,-.4048,-.209,1,-.1904,-.1307,0,.1,-.0018,0,-.112,-.1741,0,-.0578,-.1777,0,.1289,.0367,1,.112,.0645,1,.1627,-.2343,1,.1482,.0837,0,.2506,.1367,0,.2434,.1825,0,.2313,.0114,1,.4349,.2187,0,.2169,-.1572,1,-.3747,-.1645,1,.3361,.1006,0,-.2458,.0645,0,.2096,.0018,1,-.4651,-.244,1,.1265,-.009,0,.0349,.1259,0,-.2145,.1669,0,.3036,.0922,0,-.1506,-.2283,0,.388,.1645,0,-.1831,.1078,0,-.2446,.1042,0,.1096,.1066,0,.3398,.0608,0,.0578,-.138,0,-.1867,.0283,0,.2952,.1199,0,-.0434,.044,1,-.212,-.1307,0,-.1277,-.0319,1,-.2193,.2199,0,.0928,.0452,1,-.194,.1042,0,.2325,-6e-4,1,.2663,.1861,0,-.0205,.15,0,-.294,.0488,0,-.2807,.2042,0,.0578,-.1428,0,.3024,.2392,0,.2,-.2163,1,-.2145,.2018,0,.3325,.1018,0,-.0169,.2139,0,-.0349,-.2343,0,-.2976,-.156,0,-.3566,-.1404,1,-.2337,.1247,0,.1277,-.0705,0,.2675,-.1151,1,.3036,.05,0,.094,-.1982,0,-.088,.009,1,.2373,.144,0,-.2145,-.2042,0,-.2398,.0018,0,.2518,.2102,0,-.0723,-.0018,1,-.0133,-.2235,0,.0349,.1825,0,.2133,.0042,1,.0723,.1873,0,-.2831,.162,0,.2988,-.0777,0,.1036,-.0608,0,.2855,.1488,0,-.0711,-.2054,0,-.2301,-.1657,0,-.2241,.0127,0,-.0169,.2018,0,-.2627,.1861,0,-.2373,.0139,0,.2699,-.0416,1,.1639,-.0524,0,.1169,.0343,1,-.1337,.0078,1,-.0554,-.1946,0,.3,.0211,0,.2482,.1789,0,.0699,.0464,1,.1361,-.1235,0,.2602,-.091,1,-.3012,.1114,0,-.2036,-.1717,0,-.3325,-.1512,1,-.2398,.0524,0,-.1867,-.1705,0,.0566,-.2127,0,-.006,.1693,0,.2108,-.2078,1,.2446,-.1078,1,-.2711,-.091,1,-.2157,.0873,0,.1241,.0729,1,-.0494,.1994,0,.2988,.1283,0,-.112,-.1705,0,-.3024,-.056,0,-.2241,-.0572,1,.2988,.162,0,.1024,.0283,1,-.288,.0367,0,.188,-.0235,0,.0916,-.0151,0,.2807,.2151,0,.0964,.0271,1,-.2771,-.1512,0,-.1217,-.1693,0,.0639,.0199,1,.1747,-.044,0,-.1735,.1681,0,.4325,.2199,0,-.0313,.0175,1,.2193,-.1416,1,.2446,.1187,0,.1795,.0452,1,-.2771,-.0801,1,.0964,-.097,0,.3277,.238,0,-.2807,.0404,0,-.1386,-.2428,0,.2506,.1006,0,.0349,.0524,1,.0831,.1452,0,.3614,.0849,0,-.2699,.1608,0,-.2771,.0825,0,.0867,.0452,1,-.0783,.1958,0,.2241,-.1295,1,.1639,-.0452,0,.1169,.1271,0,-.259,.2187,0,.2313,-.1765,1,.041,.0572,1,-.0313,.2018,0,-.2036,.1572,0,.0072,.2006,0,.0976,.0886,0,-.247,-.0584,1,.1193,-.0861,0,.1819,.0572,1,.2337,-.0223,1,.1,-.1042,0,.2988,6e-4,0,.3542,.1042,0,.1024,-6e-4,0,.1747,-.0139,0,-.112,.009,1,.1843,-.0681,0,.2108,.0476,1,-.2482,.0536,0,-.0651,.1452,0,.3048,-.0873,0,.0265,.1283,0,-.1663,-.0657,1,-.0434,.0054,1,-.1627,-.056,1,-.0928,-.2247,0,.1819,-.0608,0,-.0771,.1886,0,-.1663,-.2223,0,.2614,.1861,0,-.2988,.1633,0,.1398,-.15,0,-.0807,-.2235,0,-.2494,-.062,1,-.2096,-.238,0,.2988,.038,0,-.1494,-.0114,1,-.259,-.2187,0,-.0627,.0042,1,.1482,-.0982,0,-.2614,-.2163,0,-.0494,-.2428,0,-.294,-.0271,0,.1012,.1078,0,.1711,.1235,0,-.2289,-.2343,0,-.1663,.1572,0,.247,.1211,0,.1916,.0524,1,-.0506,-.009,1,-.2651,-.1512,0,.1108,-.138,0,.0108,.0211,1,-.1578,-.2054,0,-.2361,-.0729,1,.3373,-.0139,0,.012,-.1584,0,-.3024,-.1633,0,-.0072,.1861,0,-.159,-.1693,0,.0518,-.1259,0,.4807,.2681,0,.2205,.1428,0,-.0928,-.0054,1,-.0482,-.203,0,.0759,.0946,0,.0602,.1753,0,.2916,.15,0,.2988,.0392,0,-.2253,-.0693,1,.0627,-.1633,0,.2651,-.0729,1,.3,.0018,0,.2337,.1223,0,-.2542,.0102,0,-.0819,.156,0,.159,.1392,0,.0482,-.1934,0,.241,-.0343,1,.1108,-.2512,1,-.2964,-.0572,0,.0145,.1994,0,-.2518,.1861,0,-.053,.1464,0,.0843,.0922,0,.1843,-.1994,1,-.1795,-.1693,0,-.0988,-.209,0,.0361,.162,0,.1711,-.1211,0,-.2084,.1825,0,.0916,.1223,0,-.112,.1753,0,-.0711,-.0102,1,-.2988,.2199,0,.0072,-.1717,0,-.3036,.0355,0,-.306,.0572,0,.2253,.138,0,.0771,-.1211,0,.3241,.1367,0,.288,.1235,0,.3831,.1175,0,-.1614,-.0584,1,-.1566,.1861,0,.1723,-.0801,0,-.1024,.2054,0,-.1108,-.1994,0,0,-.1669,0,.3663,.1633,0,.3506,.2018,0,.0566,-.1633,0,-.247,.1319,0,.2337,-.0934,1,.188,.0199,1,.2783,.1837,0,.2759,.1994,0,.1783,-.2223,1,.2627,.1994,0,.1096,.0524,1,-.1928,.0066,0,-.1133,-.2247,0,-.2723,.1452,0,-.2349,-.0114,0,-.2807,.091,0,-.1108,.2006,0,.3145,.1536,0,-.1783,-.1861,0,.1229,.1235,0,-.2819,.0271,0,-.1916,.1476,0,.094,.1681,0,.2964,-.0319,0,-.2313,.1355,0,-.053,.0452,1,-.2337,.0476,0,.2687,-.0392,1,.106,-.156,0,.0843,-.0524,0,-.2663,.2199,0,-.241,.0139,0,.0843,-.2729,1,-.1964,.091,0,-.1012,.2175,0,-.453,-.2452,1,.0723,-.0777,0,-.2795,-.003,0,.353,.1054,0,-.2313,.2199,0,.0518,-.1946,0,.3735,.1078,0,-.3036,-.0693,0,-.0663,-.2054,0,.188,-.0717,0,-.0614,-.2018,0,-.1048,-.1813,0,-.2988,-.0488,0,.1398,-.1235,0,.388,.1596,0,-.2241,.1729,0,-.0361,.1584,0,-.2458,.0464,0,.1651,-.0283,0,.0747,.0669,1,-.0157,.1994,0,-.1193,.1837,0,.359,.0536,0,.0952,-.1331,0,.2494,-.0861,1,.2518,.1898,0,-.0325,.1898,0,.0518,-.1488,0,-.188,.0102,0,.2542,-.0837,1,.2783,.1753,0,.3602,.156,0,.1422,-.0319,0,-.2916,.0958,0,-.2843,-.0524,0,.2373,-.1006,1,-.1892,-.1777,0,.2337,.1151,0,.2687,.1006,0,.0542,-.1355,0,-.1602,-.1813,0,.1904,.0873,0,-.0241,.2078,0,-.3988,-.203,1,.3361,.1151,0,.1747,.0765,0,-.2458,.0922,0,.4072,.1705,0,-.0651,.2078,0,.0072,.1645,0,.341,.0861,0,-.2699,-.1681,0,.3205,.0259,0,-.2928,.1825,0,.1301,-.1127,0,.2976,.0175,0,.0482,-.138,0,.0205,.0404,1,-.0133,-.1669,0,-.2964,.1416,0,.2916,.1777,0,.3398,.062,0,.2048,.0657,0,-.1614,.2042,0,.2422,.1006,0,.2614,-.1271,1,.0253,-.1934,0,-.259,-.156,0,.1723,-.0343,0,.2904,.0982,0,.1904,.0849,0,.0253,-.1367,0,-.1108,.162,0,.0867,-.0922,0,-.2205,-.0705,1,-.1988,-.0681,1,.3253,.1669,0,-.0771,-.2163,0,-.2458,-.1729,0,-.0663,-.2271,0,.2518,.2283,0,-.2614,.0789,0,-.2133,.009,0,-.2084,-.062,1,.1771,-.0645,0,-.0313,.2066,0,.0892,.0886,0,-.2506,.0331,0,.0518,-.1416,0,.0867,-.0283,0,.1542,-.0765,0,.2337,-.156,1,.2193,-.1741,1,.0458,.1512,0,-.147,.2006,0,.3494,.0645,0,-.2398,-.0464,1,-.2711,.1717,0,.0277,-.1476,0,-.2349,.0283,0,.1205,.0355,1,-.0831,.1849,0,-.0723,-.0163,1,.4096,.162,0,-.053,-.0163,1,.2916,.1247,0,.0952,-.1464,0,.1518,-.0669,0,.0072,-.2163,0,-.2,.1681,0,-.247,-.0127,0,-.1301,.1753,0,-.1928,-.1584,0,-.3807,-.1861,1,.0566,.1102,0,-.2602,.038,0,.4639,.2548,0,-.1265,-.2307,0,.0434,.2054,0,-.3012,.0753,0,-.2554,.062,0,-.2759,-.0319,0,.1313,.1633,0,-.2759,-.103,1,.0602,-.1259,0,-.1988,-.2102,0,-.2181,-.0886,1,.2024,-.0452,0,.2494,-.0886,1,.2349,-.1536,1,-.3024,.0066,0,-.0205,-.2139,0,.3133,-.0608,0,.1831,.0861,0,.3325,.1307,0,-.0482,-.2355,0,-.041,-.0054,1,-.4554,-.2404,1,-.0916,.1608,0,.0663,-.1922,0,-.2783,-.0548,0,.1614,-.1102,0,-.259,.091,0,.2446,.203,0,-.2289,.1669,0,.2169,-.1958,1,-.0386,.1837,0,-.3133,-.1066,1,.2759,.1187,0,.3783,.1331,0,-.2783,.0922,0,.0494,-.2127,0,-.0349,.1777,0,.259,-.1066,1,-.2337,.0825,0,-.2747,-.2199,0,.112,-.1054,0,.1627,-.0596,0,-.3337,-.1307,1,.3157,.1018,0,.0458,-.1223,0,-.2892,.0127,0,-.1928,.0428,0,.1904,-.0837,0,-.2361,-.2187,0,.294,.2271,0,-.2988,-.0018,0,.1916,.003,1,-.0373,-.203,0,.1892,.0187,1,.2361,.1259,0,.3614,.0681,0,-.0349,-.1765,0,-.147,.1982,0,.1952,.0163,1,.3843,.1488,0,.0602,.1657,0,.0639,.1898,0,-.2072,.1789,0,-.1157,-.2006,0,.3024,.1343,0,-.1229,-.1922,0,-.0831,-.1741,0,.2434,-.1018,1,-.1928,.0488,0,.0446,.1886,0,.1663,-.1307,0,.1024,.1054,0,-.0783,.1886,0,.0904,6e-4,0,.241,-.1681,1,.3217,.1946,0,-.2265,.1175,0,.2133,-.2042,1,.3723,.0861,0,.3217,.0657,0,.0771,.1127,0,-.1904,.0596,0,-.147,.1404,0,-.0325,.2139,0,.2458,-.0849,1,.2506,-.1199,1];var sn=document.getElementById("scene");try{let A=function(V){let O=Math.floor(V/4)%3,[nt,it,ut,wt,Gt,Kt]=m[O],Wt=V%4/4;_.fillStyle="#0a0f2c",_.fillRect(0,0,1024,640),E(0,0,1024,70,"#121a44",0),h("DHYVEN SOLUTIONS",30,46,28,"#fff",800),m.forEach((at,bt)=>{E(640+bt*125,24,110,22,bt===O?at[3]:"#2a3470",11)}),h(nt,30,135,48,wt,800),h(it,30,178,26,"#b9c2ee",400),_.save(),_.beginPath(),_.rect(30,205,420,340),_.clip();for(let at=0;at<8;at++){let bt=V*45%68,vt=(at+Math.floor(V*45/68))%ut.length,Ot=205+at*68-bt;E(30,Ot,420,56,"#161f52"),E(48,Ot+18,20,20,wt,6),h(ut[vt],86,Ot+37,26)}_.restore(),E(475,205,519,215,"#121a44");for(let at=0;at<14;at++){let bt=35+130*Math.abs(Math.sin(V*1.4+at*.55));E(497+at*35,400-bt,22,bt,wt,5)}E(475,435,240,110,"#121a44"),h(String(Gt),497,515,64,"#fff",800),h(Kt,497,465,21,"#b9c2ee",400),E(730,435,264,110,"#121a44"),_.lineWidth=12,_.strokeStyle="#2a3470",_.beginPath(),_.arc(785,490,34,0,7),_.stroke(),_.strokeStyle=wt,_.beginPath(),_.arc(785,490,34,-1.57,-1.57+Wt*6.28),_.stroke(),h("Live",845,499,28),E(0,570,1024,70,"#121a44",0);let Y="Discover  \u2022  Plan  \u2022  Execute  \u2022  Review  \u2022  Support  \u2022  ";_.font="600 30px system-ui,sans-serif";let $=_.measureText(Y).width;for(let at=-(V*110%$);at<1024;at+=$)h(Y,at,616,30,"#8fe9ff");v.needsUpdate=!0},i=new ir({antialias:!0,alpha:!0});i.setPixelRatio(Math.min(devicePixelRatio,2)),sn.appendChild(i.domElement);let t=new Ji,e=new fe(36,1,.1,100);t.add(new e0(14674175,2759253,2));let n=new i0(16777215,2.2);n.position.set(3,5,6),t.add(n);let s=new Si(16728016,30);s.position.set(5,1,1),t.add(s);let r=new Si(2283775,30);r.position.set(-5,0,2),t.add(r);let a=m0.length/3,o=new Float32Array(a*3),c=new Float32Array(a*3),l=new Float32Array(a*3),u=new Bt;for(let V=0;V<a;V++)c.set([m0[V*3]*7.6,m0[V*3+1]*7.6,(Math.random()-.5)*.6],V*3),o.set([(Math.random()-.5)*14,(Math.random()-.5)*10,(Math.random()-.5)*8],V*3),u.set(m0[V*3+2]?Math.random()<.2?16773288:16760366:Math.random()<.3?3528447:5077247),l.set([u.r,u.g,u.b],V*3);let d=new We;d.setAttribute("position",new xe(o,3)),d.setAttribute("color",new xe(l,3));let f=new $i(d,new vi({size:.045,vertexColors:!0,transparent:!0,blending:s0,depthWrite:!1}));f.position.set(.3,2.5,-5.5),f.scale.setScalar(1.05),t.add(f);let p=document.createElement("canvas");p.width=1024,p.height=640;let _=p.getContext("2d"),v=new Ki(p);v.colorSpace=Me,v.anisotropy=8;let m=[["HR & Recruitment","Hiring, handled end to end",["Sourcing","Screening","Onboarding","Campus drives","Bulk hiring","Entry-level roles"],"#22d8ff",9,"Recruitment Services"],["Digital Marketing","Brands that show up consistently",["Strategy","Content","Creative","Content calendar","Posting","Lead generation"],"#ffbe2e",10,"Marketing Services"],["Career Services","Ready for the room before you walk in",["Resumes","Profiles","Interview practice","Prep roadmap","Coaching","Confidence"],"#c58bff",9,"Career Services"]],h=(V,O,nt,it,ut="#fff",wt=600)=>{_.font=`${wt} ${it}px system-ui,sans-serif`,_.fillStyle=ut,_.fillText(V,O,nt)},E=(V,O,nt,it,ut,wt=14)=>{_.fillStyle=ut,_.beginPath(),_.roundRect(V,O,nt,it,wt),_.fill()},S=new $e;t.add(S);let R=new yi({color:10134724,metalness:.8,roughness:.32}),w=new yi({color:1382958,metalness:.4,roughness:.55}),P=(V,O,nt,it,ut,wt)=>{let Gt=new Ae(O,nt);return Gt.position.set(it,ut,wt),V.add(Gt),Gt};P(S,new p0(5,.2,3.3,4,.09),R,0,0,0);let F=new Xe(.29,.04,.27);for(let V=0;V<5;V++)for(let O=0;O<13;O++)P(S,F,w,-2.04+O*.34,.11,-1.25+V*.33);P(S,new Xe(1.7,.02,.85),w,0,.105,.95);let M=new $e;M.position.set(0,.1,-1.6),M.rotation.x=-.22,S.add(M),P(M,new p0(5,3.2,.12,4,.05),R,0,1.6,0),P(M,new Rn(4.82,3.04),w,0,1.6,.062),P(M,new Rn(4.64,2.9),new Xn({map:v,toneMapped:!1}),0,1.6,.065),S.position.y=-1.5;let y=0,I=null;sn.addEventListener("pointerdown",V=>{I=V.clientX,sn.setPointerCapture(V.pointerId)}),sn.addEventListener("pointermove",V=>{I!==null&&(y+=(V.clientX-I)*.008,I=V.clientX)}),["pointerup","pointercancel"].forEach(V=>sn.addEventListener(V,()=>I=null));let k=()=>{let V=sn.clientWidth,O=sn.clientHeight;i.setSize(V,O),e.aspect=V/O,e.position.set(0,1.9,11.2*Math.max(1,1.1/e.aspect)),e.lookAt(0,.25,0),e.updateProjectionMatrix()};new ResizeObserver(k).observe(sn),k();let H=matchMedia("(prefers-reduced-motion: reduce)").matches,W=0,Z=performance.now(),q=0;H&&o.set(c),A(0),i.setAnimationLoop(V=>{let O=Math.max(0,Math.min((V-Z)/1e3,.05));if(Z=V,!H){W+=O,++q%2===0&&A(W);let nt=1-Math.exp(-O*2);for(let it=0;it<a*3;it+=3){for(let ut=0;ut<3;ut++)o[it+ut]+=(c[it+ut]-o[it+ut])*nt;o[it+2]+=Math.sin(W*2+c[it]*2+c[it+1])*.003}d.attributes.position.needsUpdate=!0}I===null&&(y*=.985),S.rotation.y=y+Math.sin(W*.55)*.55-.2,S.position.y=-1.5+Math.sin(W*1.2)*.08,f.rotation.y=Math.sin(W*.4)*.35,i.render(t,e)})}catch{sn.classList.add("no3d"),sn.innerHTML='<img src="logo.png" alt="Dhyven Solutions" style="max-width:80%;background:#fff;padding:20px;border-radius:20px">'}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
