import{$ as WQ,aa as aH,ba as rH,ca as cH,da as nH,fa as vK}from"./main-5hwkcv8e.js";import{ja as i6,la as tH}from"./main-gwa3x7k4.js";import"./main-wbf3my1d.js";import{Ba as y8,Da as KW,Ia as gH,Ua as JW,Xa as pH,ib as mH,ra as yH,ta as fH,ua as bH,va as hH,wa as xH,xa as TK,ya as XQ}from"./main-1nmf8h3f.js";import{mb as iJ}from"./main-e9smhekx.js";import"./main-nmpwbvk4.js";import{Ub as zK,Vb as CK,Wb as SH,Xb as PK,Zb as wH,_b as jH,ac as vH}from"./main-b2bh0hc0.js";import{cc as uH,ec as dH,ic as lH}from"./main-a9fhaaas.js";import"./main-evdee40a.js";import"./main-7crkckzf.js";import{Rc as TH,Sc as F6}from"./main-tm5ek7nw.js";import"./main-e2teye01.js";import"./main-fyk0bd8g.js";var jZ="187";var vZ=0,pQ=1,yZ=2;var k8=1,fZ=2,$6=3,U8=0,K9=1,zJ=2,B8=0,H8=1,X9=2,mQ=3,uQ=4,bZ=5;var K6=100,hZ=101,xZ=102,gZ=103,pZ=104,mZ=200,uZ=201,dZ=202,lZ=203,cZ=204,nZ=205,sZ=206,iZ=207,oZ=208,aZ=209,rZ=210,tZ=211,eZ=212,JU=213,QU=214,$U=0,KU=1,ZU=2,C6=3,UU=4,HU=5,WU=6,XU=7,qU=0,FU=1,YU=2,w9=0,dQ=1,lQ=2,cQ=3,nQ=4,sQ=5,iQ=6,P6=7;var T6=301,Z6=302,I7=303,_7=304,A8=1000,I8=1001,NU=1002,i0=1003,GU=1004;var S6=1005;var R9=1006,z7=1007;var W8=1008;var C9=1009,OU=1010,EU=1011,w6=1012,oQ=1013,X8=1014,c9=1015,j9=1016,aQ=1017,rQ=1018,_8=1020,DU=35902,VU=35899,RU=1021,MU=1022,n9=1023,U6=1026,q8=1027,LU=1028,tQ=1029,z8=1030,eQ=1031;var J$=1033,C7=33776,P7=33777,T7=33778,S7=33779,Q$=35840,$$=35841,K$=35842,Z$=35843,U$=36196,H$=37492,W$=37496,X$=37488,q$=37489,w7=37490,F$=37491,Y$=37808,N$=37809,G$=37810,O$=37811,E$=37812,D$=37813,V$=37814,R$=37815,M$=37816,L$=37817,k$=37818,B$=37819,A$=37820,I$=37821,_$=36492,z$=36494,C$=36495,P$=36283,T$=36284,j7=36285,S$=36286;var w$=0,kU=1,C8="",CJ="srgb",j$="srgb-linear",v$="linear",SJ="srgb";var BU=512,AU=513,IU=514,y$=515,_U=516,zU=517,f$=518,b$=519;var h$="300 es",x$=2000;function FW(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function YW(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function I6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function CU(){let J=I6("canvas");return J.style.display="block",J}var rK={},Q6=null;function _6(...J){let Q="THREE."+J.shift();if(Q6)Q6("log",Q,...J);else console.log(Q,...J)}function PU(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function d0(...J){J=PU(J);let Q="THREE."+J.shift();if(Q6)Q6("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function l0(...J){J=PU(J);let Q="THREE."+J.shift();if(Q6)Q6("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function k6(...J){let Q=J.join(" ");if(Q in rK)return;rK[Q]=!0,d0(...J)}function TU(J,Q,$){return new Promise(function(K,Z){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:K()}}setTimeout(U,$)})}var SU={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class s9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,U=K.length;Z<U;Z++)K[Z].call(this,J);J.target=null}}}var Q9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var NQ=Math.PI/180,A7=180/Math.PI;function P8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(Q9[J&255]+Q9[J>>8&255]+Q9[J>>16&255]+Q9[J>>24&255]+"-"+Q9[Q&255]+Q9[Q>>8&255]+"-"+Q9[Q>>16&15|64]+Q9[Q>>24&255]+"-"+Q9[$&63|128]+Q9[$>>8&255]+"-"+Q9[$>>16&255]+Q9[$>>24&255]+Q9[K&255]+Q9[K>>8&255]+Q9[K>>16&255]+Q9[K>>24&255]).toLowerCase()}function XJ(J,Q,$){return Math.max(Q,Math.min($,J))}function NW(J,Q){return(J%Q+Q)%Q}function GQ(J,Q,$){return(1-$)*J+$*Q}function wU(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function v7(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jU(J,Q){if(Q.constructor===Float32Array)return J;let $=v7(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function vU(J,Q){if(Q.constructor===Float32Array)return J;let $=v7(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class C0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=XJ(this.x,J.x,Q.x),this.y=XJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=XJ(this.x,J,Q),this.y=XJ(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(XJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(XJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,U=this.y-J.y;return this.x=Z*$-U*K+J.x,this.y=Z*K+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class i9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,U,H){let W=$[K+0],X=$[K+1],q=$[K+2],G=$[K+3],Y=Z[U+0],F=Z[U+1],N=Z[U+2],V=Z[U+3];if(G!==V||W!==Y||X!==F||q!==N){let M=W*Y+X*F+q*N+G*V;if(M<0)Y=-Y,F=-F,N=-N,V=-V,M=-M;let E=1-H;if(M<0.9995){let D=Math.acos(M),L=Math.sin(D);E=Math.sin(E*D)/L,H=Math.sin(H*D)/L,W=W*E+Y*H,X=X*E+F*H,q=q*E+N*H,G=G*E+V*H}else{W=W*E+Y*H,X=X*E+F*H,q=q*E+N*H,G=G*E+V*H;let D=1/Math.sqrt(W*W+X*X+q*q+G*G);W*=D,X*=D,q*=D,G*=D}}J[Q]=W,J[Q+1]=X,J[Q+2]=q,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,K,Z,U){let H=$[K],W=$[K+1],X=$[K+2],q=$[K+3],G=Z[U],Y=Z[U+1],F=Z[U+2],N=Z[U+3];return J[Q]=H*N+q*G+W*F-X*Y,J[Q+1]=W*N+q*Y+X*G-H*F,J[Q+2]=X*N+q*F+H*Y-W*G,J[Q+3]=q*N-H*G-W*Y-X*F,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:U}=J,H=Math.cos,W=Math.sin,X=H($/2),q=H(K/2),G=H(Z/2),Y=W($/2),F=W(K/2),N=W(Z/2);switch(U){case"XYZ":this._x=Y*q*G+X*F*N,this._y=X*F*G-Y*q*N,this._z=X*q*N+Y*F*G,this._w=X*q*G-Y*F*N;break;case"YXZ":this._x=Y*q*G+X*F*N,this._y=X*F*G-Y*q*N,this._z=X*q*N-Y*F*G,this._w=X*q*G+Y*F*N;break;case"ZXY":this._x=Y*q*G-X*F*N,this._y=X*F*G+Y*q*N,this._z=X*q*N+Y*F*G,this._w=X*q*G-Y*F*N;break;case"ZYX":this._x=Y*q*G-X*F*N,this._y=X*F*G+Y*q*N,this._z=X*q*N-Y*F*G,this._w=X*q*G+Y*F*N;break;case"YZX":this._x=Y*q*G+X*F*N,this._y=X*F*G+Y*q*N,this._z=X*q*N-Y*F*G,this._w=X*q*G-Y*F*N;break;case"XZY":this._x=Y*q*G-X*F*N,this._y=X*F*G-Y*q*N,this._z=X*q*N+Y*F*G,this._w=X*q*G+Y*F*N;break;default:d0("Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],U=Q[1],H=Q[5],W=Q[9],X=Q[2],q=Q[6],G=Q[10],Y=$+H+G;if(Y>0){let F=0.5/Math.sqrt(Y+1);this._w=0.25/F,this._x=(q-W)*F,this._y=(Z-X)*F,this._z=(U-K)*F}else if($>H&&$>G){let F=2*Math.sqrt(1+$-H-G);this._w=(q-W)/F,this._x=0.25*F,this._y=(K+U)/F,this._z=(Z+X)/F}else if(H>G){let F=2*Math.sqrt(1+H-$-G);this._w=(Z-X)/F,this._x=(K+U)/F,this._y=0.25*F,this._z=(W+q)/F}else{let F=2*Math.sqrt(1+G-$-H);this._w=(U-K)/F,this._x=(Z+X)/F,this._y=(W+q)/F,this._z=0.25*F}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(XJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,H=Q._x,W=Q._y,X=Q._z,q=Q._w;return this._x=$*q+U*H+K*X-Z*W,this._y=K*q+U*W+Z*H-$*X,this._z=Z*q+U*X+$*W-K*H,this._w=U*q-$*H-K*W-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,H=this.dot(J);if(H<0)$=-$,K=-K,Z=-Z,U=-U,H=-H;let W=1-Q;if(H<0.9995){let X=Math.acos(H),q=Math.sin(X);W=Math.sin(W*X)/q,Q=Math.sin(Q*X)/q,this._x=this._x*W+$*Q,this._y=this._y*W+K*Q,this._z=this._z*W+Z*Q,this._w=this._w*W+U*Q,this._onChangeCallback()}else this._x=this._x*W+$*Q,this._y=this._y*W+K*Q,this._z=this._z*W+Z*Q,this._w=this._w*W+U*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(tK.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(tK.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,U=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*U,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*U,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,U=J.y,H=J.z,W=J.w,X=2*(U*K-H*$),q=2*(H*Q-Z*K),G=2*(Z*$-U*Q);return this.x=Q+W*X+U*G-H*q,this.y=$+W*q+H*X-Z*G,this.z=K+W*G+Z*q-U*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=XJ(this.x,J.x,Q.x),this.y=XJ(this.y,J.y,Q.y),this.z=XJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=XJ(this.x,J,Q),this.y=XJ(this.y,J,Q),this.z=XJ(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(XJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,U=Q.x,H=Q.y,W=Q.z;return this.x=K*W-Z*H,this.y=Z*U-$*W,this.z=$*H-K*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return OQ.copy(this).projectOnVector(J),this.sub(OQ)}reflect(J){return this.sub(OQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(XJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var OQ=new y,tK=new i9;class r0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,K,Z,U,H,W,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,H,W,X)}set(J,Q,$,K,Z,U,H,W,X){let q=this.elements;return q[0]=J,q[1]=K,q[2]=H,q[3]=Q,q[4]=Z,q[5]=W,q[6]=$,q[7]=U,q[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],H=$[3],W=$[6],X=$[1],q=$[4],G=$[7],Y=$[2],F=$[5],N=$[8],V=K[0],M=K[3],E=K[6],D=K[1],L=K[4],k=K[7],R=K[2],B=K[5],_=K[8];return Z[0]=U*V+H*D+W*R,Z[3]=U*M+H*L+W*B,Z[6]=U*E+H*k+W*_,Z[1]=X*V+q*D+G*R,Z[4]=X*M+q*L+G*B,Z[7]=X*E+q*k+G*_,Z[2]=Y*V+F*D+N*R,Z[5]=Y*M+F*L+N*B,Z[8]=Y*E+F*k+N*_,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8];return Q*U*q-Q*H*X-$*Z*q+$*H*W+K*Z*X-K*U*W}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8],G=q*U-H*X,Y=H*W-q*Z,F=X*Z-U*W,N=Q*G+$*Y+K*F;if(N===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/N;return J[0]=G*V,J[1]=(K*X-q*$)*V,J[2]=(H*$-K*U)*V,J[3]=Y*V,J[4]=(q*Q-K*W)*V,J[5]=(K*Z-H*Q)*V,J[6]=F*V,J[7]=($*W-X*Q)*V,J[8]=(U*Q-$*Z)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,U,H){let W=Math.cos(Z),X=Math.sin(Z);return this.set($*W,$*X,-$*(W*U+X*H)+U+J,-K*X,K*W,-K*(-X*U+W*H)+H+Q,0,0,1),this}scale(J,Q){return k6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(EQ.makeScale(J,Q)),this}rotate(J){return k6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(EQ.makeRotation(-J)),this}translate(J,Q){return k6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(EQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var EQ=new r0,eK=new r0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),JZ=new r0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function GW(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,U,H){if(this.enabled===!1||U===H||!U||!H)return Z;if(this.spaces[U].transfer==="srgb")Z.r=l9(Z.r),Z.g=l9(Z.g),Z.b=l9(Z.b);if(this.spaces[U].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[U].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=J6(Z.r),Z.g=J6(Z.g),Z.b=J6(Z.b);return Z},workingToColorSpace:function(Z,U){return this.convert(Z,this.workingColorSpace,U)},colorSpaceToWorking:function(Z,U){return this.convert(Z,U,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,U=this.workingColorSpace){return Z.fromArray(this.spaces[U].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,U,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[U].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:eK,fromXYZ:JZ,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:eK,fromXYZ:JZ,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var YJ=GW();function l9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function J6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var b8;class g${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(b8===void 0)b8=I6("canvas");b8.width=J.width,b8.height=J.height;let K=b8.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=b8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=I6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let U=0;U<Z.length;U++)Z[U]=l9(Z[U]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(l9(Q[$]/255)*255);else Q[$]=l9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return d0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var OW=0;class j6{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:OW++}),this.uuid=P8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let U=0,H=K.length;U<H;U++)if(K[U].isDataTexture)Z.push(DQ(K[U].image));else Z.push(DQ(K[U]))}else Z=DQ(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function DQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return g$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return d0("Texture: Unable to serialize Texture."),{}}var EW=0,VQ=new y;class uJ extends s9{constructor(J=uJ.DEFAULT_IMAGE,Q=uJ.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,U=1008,H=1023,W=1009,X=uJ.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:EW++}),this.uuid=P8(),this.name="",this.source=new j6(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=U,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=W,this.offset=new C0(0,0),this.repeat=new C0(1,1),this.center=new C0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new r0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(VQ).x}get height(){return this.source.getSize(VQ).y}get depth(){return this.source.getSize(VQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){d0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){d0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}uJ.DEFAULT_IMAGE=null;uJ.DEFAULT_MAPPING=300;uJ.DEFAULT_ANISOTROPY=1;class hJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,K=1){this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K+U[12]*Z,this.y=U[1]*Q+U[5]*$+U[9]*K+U[13]*Z,this.z=U[2]*Q+U[6]*$+U[10]*K+U[14]*Z,this.w=U[3]*Q+U[7]*$+U[11]*K+U[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,U=0.01,H=0.1,W=J.elements,X=W[0],q=W[4],G=W[8],Y=W[1],F=W[5],N=W[9],V=W[2],M=W[6],E=W[10];if(Math.abs(q-Y)<0.01&&Math.abs(G-V)<0.01&&Math.abs(N-M)<0.01){if(Math.abs(q+Y)<0.1&&Math.abs(G+V)<0.1&&Math.abs(N+M)<0.1&&Math.abs(X+F+E-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let L=(X+1)/2,k=(F+1)/2,R=(E+1)/2,B=(q+Y)/4,_=(G+V)/4,O=(N+M)/4;if(L>k&&L>R)if(L<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(L),K=B/$,Z=_/$;else if(k>R)if(k<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(k),$=B/K,Z=O/K;else if(R<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(R),$=_/Z,K=O/Z;return this.set($,K,Z,Q),this}let D=Math.sqrt((M-N)*(M-N)+(G-V)*(G-V)+(Y-q)*(Y-q));if(Math.abs(D)<0.001)D=1;return this.x=(M-N)/D,this.y=(G-V)/D,this.z=(Y-q)/D,this.w=Math.acos((X+F+E-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=XJ(this.x,J.x,Q.x),this.y=XJ(this.y,J.y,Q.y),this.z=XJ(this.z,J.z,Q.z),this.w=XJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=XJ(this.x,J,Q),this.y=XJ(this.y,J,Q),this.z=XJ(this.z,J,Q),this.w=XJ(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(XJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class p$ extends s9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new hJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new hJ(0,0,J,Q),this.textures=[];let K=$.count;for(let Z=0;Z<K;Z++)this.textures[Z]=new uJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,Z=this.textures.length;K<Z;K++)if(this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=$,this.textures[K].isData3DTexture!==!0)this.textures[K].isArrayTexture=this.textures[K].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new j6(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class M9 extends p${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class y7 extends uJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class m$ extends uJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class DJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,K,Z,U,H,W,X,q,G,Y,F,N,V,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,H,W,X,q,G,Y,F,N,V,M)}set(J,Q,$,K,Z,U,H,W,X,q,G,Y,F,N,V,M){let E=this.elements;return E[0]=J,E[4]=Q,E[8]=$,E[12]=K,E[1]=Z,E[5]=U,E[9]=H,E[13]=W,E[2]=X,E[6]=q,E[10]=G,E[14]=Y,E[3]=F,E[7]=N,E[11]=V,E[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new DJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,K=1/h8.setFromMatrixColumn(J,0).length(),Z=1/h8.setFromMatrixColumn(J,1).length(),U=1/h8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,U=Math.cos($),H=Math.sin($),W=Math.cos(K),X=Math.sin(K),q=Math.cos(Z),G=Math.sin(Z);if(J.order==="XYZ"){let Y=U*q,F=U*G,N=H*q,V=H*G;Q[0]=W*q,Q[4]=-W*G,Q[8]=X,Q[1]=F+N*X,Q[5]=Y-V*X,Q[9]=-H*W,Q[2]=V-Y*X,Q[6]=N+F*X,Q[10]=U*W}else if(J.order==="YXZ"){let Y=W*q,F=W*G,N=X*q,V=X*G;Q[0]=Y+V*H,Q[4]=N*H-F,Q[8]=U*X,Q[1]=U*G,Q[5]=U*q,Q[9]=-H,Q[2]=F*H-N,Q[6]=V+Y*H,Q[10]=U*W}else if(J.order==="ZXY"){let Y=W*q,F=W*G,N=X*q,V=X*G;Q[0]=Y-V*H,Q[4]=-U*G,Q[8]=N+F*H,Q[1]=F+N*H,Q[5]=U*q,Q[9]=V-Y*H,Q[2]=-U*X,Q[6]=H,Q[10]=U*W}else if(J.order==="ZYX"){let Y=U*q,F=U*G,N=H*q,V=H*G;Q[0]=W*q,Q[4]=N*X-F,Q[8]=Y*X+V,Q[1]=W*G,Q[5]=V*X+Y,Q[9]=F*X-N,Q[2]=-X,Q[6]=H*W,Q[10]=U*W}else if(J.order==="YZX"){let Y=U*W,F=U*X,N=H*W,V=H*X;Q[0]=W*q,Q[4]=V-Y*G,Q[8]=N*G+F,Q[1]=G,Q[5]=U*q,Q[9]=-H*q,Q[2]=-X*q,Q[6]=F*G+N,Q[10]=Y-V*G}else if(J.order==="XZY"){let Y=U*W,F=U*X,N=H*W,V=H*X;Q[0]=W*q,Q[4]=-G,Q[8]=X*q,Q[1]=Y*G+V,Q[5]=U*q,Q[9]=F*G-N,Q[2]=N*G-F,Q[6]=H*q,Q[10]=V*G+Y}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(DW,J,VW)}lookAt(J,Q,$){let K=this.elements;if(N9.subVectors(J,Q),N9.lengthSq()===0)N9.z=1;if(N9.normalize(),e9.crossVectors($,N9),e9.lengthSq()===0){if(Math.abs($.z)===1)N9.x+=0.0001;else N9.z+=0.0001;N9.normalize(),e9.crossVectors($,N9)}return e9.normalize(),r6.crossVectors(N9,e9),K[0]=e9.x,K[4]=r6.x,K[8]=N9.x,K[1]=e9.y,K[5]=r6.y,K[9]=N9.y,K[2]=e9.z,K[6]=r6.z,K[10]=N9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],H=$[4],W=$[8],X=$[12],q=$[1],G=$[5],Y=$[9],F=$[13],N=$[2],V=$[6],M=$[10],E=$[14],D=$[3],L=$[7],k=$[11],R=$[15],B=K[0],_=K[4],O=K[8],A=K[12],P=K[1],j=K[5],C=K[9],w=K[13],p=K[2],S=K[6],d=K[10],s=K[14],b=K[3],n=K[7],x=K[11],g=K[15];return Z[0]=U*B+H*P+W*p+X*b,Z[4]=U*_+H*j+W*S+X*n,Z[8]=U*O+H*C+W*d+X*x,Z[12]=U*A+H*w+W*s+X*g,Z[1]=q*B+G*P+Y*p+F*b,Z[5]=q*_+G*j+Y*S+F*n,Z[9]=q*O+G*C+Y*d+F*x,Z[13]=q*A+G*w+Y*s+F*g,Z[2]=N*B+V*P+M*p+E*b,Z[6]=N*_+V*j+M*S+E*n,Z[10]=N*O+V*C+M*d+E*x,Z[14]=N*A+V*w+M*s+E*g,Z[3]=D*B+L*P+k*p+R*b,Z[7]=D*_+L*j+k*S+R*n,Z[11]=D*O+L*C+k*d+R*x,Z[15]=D*A+L*w+k*s+R*g,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],U=J[1],H=J[5],W=J[9],X=J[13],q=J[2],G=J[6],Y=J[10],F=J[14],N=J[3],V=J[7],M=J[11],E=J[15],D=W*F-X*Y,L=H*F-X*G,k=H*Y-W*G,R=U*F-X*q,B=U*Y-W*q,_=U*G-H*q;return Q*(V*D-M*L+E*k)-$*(N*D-M*R+E*B)+K*(N*L-V*R+E*_)-Z*(N*k-V*B+M*_)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[1],U=J[5],H=J[9],W=J[2],X=J[6],q=J[10];return Q*(U*q-H*X)-$*(Z*q-H*W)+K*(Z*X-U*W)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8],G=J[9],Y=J[10],F=J[11],N=J[12],V=J[13],M=J[14],E=J[15],D=Q*H-$*U,L=Q*W-K*U,k=Q*X-Z*U,R=$*W-K*H,B=$*X-Z*H,_=K*X-Z*W,O=q*V-G*N,A=q*M-Y*N,P=q*E-F*N,j=G*M-Y*V,C=G*E-F*V,w=Y*E-F*M,p=D*w-L*C+k*j+R*P-B*A+_*O;if(p===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/p;return J[0]=(H*w-W*C+X*j)*S,J[1]=(K*C-$*w-Z*j)*S,J[2]=(V*_-M*B+E*R)*S,J[3]=(Y*B-G*_-F*R)*S,J[4]=(W*P-U*w-X*A)*S,J[5]=(Q*w-K*P+Z*A)*S,J[6]=(M*k-N*_-E*L)*S,J[7]=(q*_-Y*k+F*L)*S,J[8]=(U*C-H*P+X*O)*S,J[9]=($*P-Q*C-Z*O)*S,J[10]=(N*B-V*k+E*D)*S,J[11]=(G*k-q*B-F*D)*S,J[12]=(H*A-U*j-W*O)*S,J[13]=(Q*j-$*A+K*O)*S,J[14]=(V*L-N*R-M*D)*S,J[15]=(q*R-G*L+Y*D)*S,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,U=J.x,H=J.y,W=J.z,X=Z*U,q=Z*H;return this.set(X*U+$,X*H-K*W,X*W+K*H,0,X*H+K*W,q*H+$,q*W-K*U,0,X*W-K*H,q*W+K*U,Z*W*W+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,U){return this.set(1,$,Z,0,J,1,U,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,U=Q._y,H=Q._z,W=Q._w,X=Z+Z,q=U+U,G=H+H,Y=Z*X,F=Z*q,N=Z*G,V=U*q,M=U*G,E=H*G,D=W*X,L=W*q,k=W*G,R=$.x,B=$.y,_=$.z;return K[0]=(1-(V+E))*R,K[1]=(F+k)*R,K[2]=(N-L)*R,K[3]=0,K[4]=(F-k)*B,K[5]=(1-(Y+E))*B,K[6]=(M+D)*B,K[7]=0,K[8]=(N+L)*_,K[9]=(M-D)*_,K[10]=(1-(Y+V))*_,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let U=h8.set(K[0],K[1],K[2]).length(),H=h8.set(K[4],K[5],K[6]).length(),W=h8.set(K[8],K[9],K[10]).length();if(Z<0)U=-U;I9.copy(this);let X=1/U,q=1/H,G=1/W;return I9.elements[0]*=X,I9.elements[1]*=X,I9.elements[2]*=X,I9.elements[4]*=q,I9.elements[5]*=q,I9.elements[6]*=q,I9.elements[8]*=G,I9.elements[9]*=G,I9.elements[10]*=G,Q.setFromRotationMatrix(I9),$.x=U,$.y=H,$.z=W,this}makePerspective(J,Q,$,K,Z,U,H=2000,W=!1){let X=this.elements,q=2*Z/(Q-J),G=2*Z/($-K),Y=(Q+J)/(Q-J),F=($+K)/($-K),N,V;if(W)N=Z/(U-Z),V=U*Z/(U-Z);else if(H===2000)N=-(U+Z)/(U-Z),V=-2*U*Z/(U-Z);else if(H===2001)N=-U/(U-Z),V=-U*Z/(U-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=q,X[4]=0,X[8]=Y,X[12]=0,X[1]=0,X[5]=G,X[9]=F,X[13]=0,X[2]=0,X[6]=0,X[10]=N,X[14]=V,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,K,Z,U,H=2000,W=!1){let X=this.elements,q=2/(Q-J),G=2/($-K),Y=-(Q+J)/(Q-J),F=-($+K)/($-K),N,V;if(W)N=1/(U-Z),V=U/(U-Z);else if(H===2000)N=-2/(U-Z),V=-(U+Z)/(U-Z);else if(H===2001)N=-1/(U-Z),V=-Z/(U-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=q,X[4]=0,X[8]=0,X[12]=Y,X[1]=0,X[5]=G,X[9]=0,X[13]=F,X[2]=0,X[6]=0,X[10]=N,X[14]=V,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var h8=new y,I9=new DJ,DW=new y(0,0,0),VW=new y(1,1,1),e9=new y,r6=new y,N9=new y,QZ=new DJ,$Z=new i9;class S9{constructor(J=0,Q=0,$=0,K=S9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],U=K[4],H=K[8],W=K[1],X=K[5],q=K[9],G=K[2],Y=K[6],F=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(XJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-q,F),this._z=Math.atan2(-U,Z);else this._x=Math.atan2(Y,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-XJ(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(H,F),this._z=Math.atan2(W,X);else this._y=Math.atan2(-G,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(XJ(Y,-1,1)),Math.abs(Y)<0.9999999)this._y=Math.atan2(-G,F),this._z=Math.atan2(-U,X);else this._y=0,this._z=Math.atan2(W,Z);break;case"ZYX":if(this._y=Math.asin(-XJ(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(Y,F),this._z=Math.atan2(W,Z);else this._x=0,this._z=Math.atan2(-U,X);break;case"YZX":if(this._z=Math.asin(XJ(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-q,X),this._y=Math.atan2(-G,Z);else this._x=0,this._y=Math.atan2(H,F);break;case"XZY":if(this._z=Math.asin(-XJ(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(Y,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-q,F),this._y=0;break;default:d0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return QZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(QZ,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return $Z.setFromEuler(this),this.setFromQuaternion($Z,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}S9.DEFAULT_ORDER="XYZ";class v6{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var RW=0,KZ=new y,x8=new i9,g9=new DJ,t6=new y,N6=new y,MW=new y,LW=new i9,ZZ=new y(1,0,0),UZ=new y(0,1,0),HZ=new y(0,0,1),WZ={type:"added"},kW={type:"removed"},g8={type:"childadded",child:null},RQ={type:"childremoved",child:null};class VJ extends s9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:RW++}),this.uuid=P8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=VJ.DEFAULT_UP.clone();let J=new y,Q=new S9,$=new i9,K=new y(1,1,1);function Z(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new DJ},normalMatrix:{value:new r0}}),this.matrix=new DJ,this.matrixWorld=new DJ,this.matrixAutoUpdate=VJ.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=VJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new v6,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return x8.setFromAxisAngle(J,Q),this.quaternion.multiply(x8),this}rotateOnWorldAxis(J,Q){return x8.setFromAxisAngle(J,Q),this.quaternion.premultiply(x8),this}rotateX(J){return this.rotateOnAxis(ZZ,J)}rotateY(J){return this.rotateOnAxis(UZ,J)}rotateZ(J){return this.rotateOnAxis(HZ,J)}translateOnAxis(J,Q){return KZ.copy(J).applyQuaternion(this.quaternion),this.position.add(KZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(ZZ,J)}translateY(J){return this.translateOnAxis(UZ,J)}translateZ(J){return this.translateOnAxis(HZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(g9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)t6.copy(J);else t6.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),N6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)g9.lookAt(N6,t6,this.up);else g9.lookAt(t6,N6,this.up);if(this.quaternion.setFromRotationMatrix(g9),K)g9.extractRotation(K.matrixWorld),x8.setFromRotationMatrix(g9),this.quaternion.premultiply(x8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return l0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(WZ),g8.child=J,this.dispatchEvent(g8),g8.child=null;else l0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(kW),RQ.child=J,this.dispatchEvent(RQ),RQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),g9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),g9.multiply(J.parent.matrixWorld);return J.applyMatrix4(g9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(WZ),g8.child=J,this.dispatchEvent(g8),g8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(N6,J,MW),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(N6,LW,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:K}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*K,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*K,Z[14]+=K-Z[2]*Q-Z[6]*$-Z[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let K=this.parent;if(J===!0&&K!==null)K.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let U=0,H=Z.length;U<H;U++)Z[U].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((H)=>({...H})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Z(H,W){if(H[W.uuid]===void 0)H[W.uuid]=W.toJSON(J);return W.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let W=H.shapes;if(Array.isArray(W))for(let X=0,q=W.length;X<q;X++){let G=W[X];Z(J.shapes,G)}else Z(J.shapes,W)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let W=0,X=this.material.length;W<X;W++)H.push(Z(J.materials,this.material[W]));K.material=H}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let H=0;H<this.children.length;H++)K.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let H=0;H<this.animations.length;H++){let W=this.animations[H];K.animations.push(Z(J.animations,W))}}if(Q){let H=U(J.geometries),W=U(J.materials),X=U(J.textures),q=U(J.images),G=U(J.shapes),Y=U(J.skeletons),F=U(J.animations),N=U(J.nodes);if(H.length>0)$.geometries=H;if(W.length>0)$.materials=W;if(X.length>0)$.textures=X;if(q.length>0)$.images=q;if(G.length>0)$.shapes=G;if(Y.length>0)$.skeletons=Y;if(F.length>0)$.animations=F;if(N.length>0)$.nodes=N}return $.object=K,$;function U(H){let W=[];for(let X in H){let q=H[X];delete q.metadata,W.push(q)}return W}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}VJ.DEFAULT_UP=new y(0,1,0);VJ.DEFAULT_MATRIX_AUTO_UPDATE=!0;VJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class f0 extends VJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var BW={type:"move"};class y6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new f0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new f0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new f0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,U=null,H=this._targetRay,W=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){U=!0;for(let V of J.hand.values()){let M=Q.getJointPose(V,$),E=this._getHandJoint(X,V);if(M!==null)E.matrix.fromArray(M.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=M.radius;E.visible=M!==null}let q=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],Y=q.position.distanceTo(G.position),F=0.02,N=0.005;if(X.inputState.pinching&&Y>F+N)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&Y<=F-N)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(W!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;if(W.eventsEnabled)W.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,K.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(K.linearVelocity);else H.hasLinearVelocity=!1;if(K.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(K.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(BW)}}}if(H!==null)H.visible=K!==null;if(W!==null)W.visible=Z!==null;if(X!==null)X.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new f0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var yU={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},J8={h:0,s:0,l:0},e6={h:0,s:0,l:0};function MQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class B0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,YJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,K=YJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,YJ.colorSpaceToWorking(this,K),this}setHSL(J,Q,$,K=YJ.workingColorSpace){if(J=NW(J,1),Q=XJ(Q,0,1),$=XJ($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-Z;this.r=MQ(U,Z,J+0.3333333333333333),this.g=MQ(U,Z,J),this.b=MQ(U,Z,J-0.3333333333333333)}return YJ.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)d0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,U=K[1],H=K[2];switch(U){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:d0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],U=Z.length;if(U===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(Z,16),Q);else d0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=yU[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else d0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=l9(J.r),this.g=l9(J.g),this.b=l9(J.b),this}copyLinearToSRGB(J){return this.r=J6(J.r),this.g=J6(J.g),this.b=J6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return YJ.workingToColorSpace($9.copy(this),J),Math.round(XJ($9.r*255,0,255))*65536+Math.round(XJ($9.g*255,0,255))*256+Math.round(XJ($9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=YJ.workingColorSpace){YJ.workingToColorSpace($9.copy(this),Q);let{r:$,g:K,b:Z}=$9,U=Math.max($,K,Z),H=Math.min($,K,Z),W,X,q=(H+U)/2;if(H===U)W=0,X=0;else{let G=U-H;switch(X=q<=0.5?G/(U+H):G/(2-U-H),U){case $:W=(K-Z)/G+(K<Z?6:0);break;case K:W=(Z-$)/G+2;break;case Z:W=($-K)/G+4;break}W/=6}return J.h=W,J.s=X,J.l=q,J}getRGB(J,Q=YJ.workingColorSpace){return YJ.workingToColorSpace($9.copy(this),Q),J.r=$9.r,J.g=$9.g,J.b=$9.b,J}getStyle(J="srgb"){YJ.workingToColorSpace($9.copy(this),J);let{r:Q,g:$,b:K}=$9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(J8),this.setHSL(J8.h+J,J8.s+Q,J8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(J8),J.getHSL(e6);let $=GQ(J8.h,e6.h,Q),K=GQ(J8.s,e6.s,Q),Z=GQ(J8.l,e6.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var $9=new B0;B0.NAMES=yU;class f6{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new B0(J),this.density=Q}clone(){return new f6(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class f7 extends VJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new S9,this.environmentIntensity=1,this.environmentRotation=new S9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var _9=new y,p9=new y,LQ=new y,m9=new y,p8=new y,m8=new y,XZ=new y,kQ=new y,BQ=new y,AQ=new y,IQ=new hJ,_Q=new hJ,zQ=new hJ;class O9{constructor(J=new y,Q=new y,$=new y){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),_9.subVectors(J,Q),K.cross(_9);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){_9.subVectors(K,Q),p9.subVectors($,Q),LQ.subVectors(J,Q);let U=_9.dot(_9),H=_9.dot(p9),W=_9.dot(LQ),X=p9.dot(p9),q=p9.dot(LQ),G=U*X-H*H;if(G===0)return Z.set(0,0,0),null;let Y=1/G,F=(X*W-H*q)*Y,N=(U*q-H*W)*Y;return Z.set(1-F-N,N,F)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,m9)===null)return!1;return m9.x>=0&&m9.y>=0&&m9.x+m9.y<=1}static getInterpolation(J,Q,$,K,Z,U,H,W){if(this.getBarycoord(J,Q,$,K,m9)===null){if(W.x=0,W.y=0,"z"in W)W.z=0;if("w"in W)W.w=0;return null}return W.setScalar(0),W.addScaledVector(Z,m9.x),W.addScaledVector(U,m9.y),W.addScaledVector(H,m9.z),W}static getInterpolatedAttribute(J,Q,$,K,Z,U){return IQ.setScalar(0),_Q.setScalar(0),zQ.setScalar(0),IQ.fromBufferAttribute(J,Q),_Q.fromBufferAttribute(J,$),zQ.fromBufferAttribute(J,K),U.setScalar(0),U.addScaledVector(IQ,Z.x),U.addScaledVector(_Q,Z.y),U.addScaledVector(zQ,Z.z),U}static isFrontFacing(J,Q,$,K){return _9.subVectors($,Q),p9.subVectors(J,Q),_9.cross(p9).dot(K)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return _9.subVectors(this.c,this.b),p9.subVectors(this.a,this.b),_9.cross(p9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return O9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return O9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return O9.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return O9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return O9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,U,H;p8.subVectors(K,$),m8.subVectors(Z,$),kQ.subVectors(J,$);let W=p8.dot(kQ),X=m8.dot(kQ);if(W<=0&&X<=0)return Q.copy($);BQ.subVectors(J,K);let q=p8.dot(BQ),G=m8.dot(BQ);if(q>=0&&G<=q)return Q.copy(K);let Y=W*G-q*X;if(Y<=0&&W>=0&&q<=0&&W-q>0)return U=W/(W-q),Q.copy($).addScaledVector(p8,U);AQ.subVectors(J,Z);let F=p8.dot(AQ),N=m8.dot(AQ);if(N>=0&&F<=N)return Q.copy(Z);let V=F*X-W*N;if(V<=0&&X>=0&&N<=0)return H=X/(X-N),Q.copy($).addScaledVector(m8,H);let M=q*N-F*G;if(M<=0&&G-q>=0&&F-N>=0)return XZ.subVectors(Z,K),H=(G-q)/(G-q+(F-N)),Q.copy(K).addScaledVector(XZ,H);let E=1/(M+V+Y);return U=V*E,H=Y*E,Q.copy($).addScaledVector(p8,U).addScaledVector(m8,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class o9{constructor(J=new y(1/0,1/0,1/0),Q=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(z9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(z9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=z9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let U=0,H=Z.count;U<H;U++){if(J.isMesh===!0)J.getVertexPosition(U,z9);else z9.fromBufferAttribute(Z,U);z9.applyMatrix4(J.matrixWorld),this.expandByPoint(z9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();J7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();J7.copy($.boundingBox)}J7.applyMatrix4(J.matrixWorld),this.union(J7)}}let K=J.children;for(let Z=0,U=K.length;Z<U;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,z9),z9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(G6),Q7.subVectors(this.max,G6),u8.subVectors(J.a,G6),d8.subVectors(J.b,G6),l8.subVectors(J.c,G6),Q8.subVectors(d8,u8),$8.subVectors(l8,d8),D8.subVectors(u8,l8);let Q=[0,-Q8.z,Q8.y,0,-$8.z,$8.y,0,-D8.z,D8.y,Q8.z,0,-Q8.x,$8.z,0,-$8.x,D8.z,0,-D8.x,-Q8.y,Q8.x,0,-$8.y,$8.x,0,-D8.y,D8.x,0];if(!CQ(Q,u8,d8,l8,Q7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!CQ(Q,u8,d8,l8,Q7))return!1;return $7.crossVectors(Q8,$8),Q=[$7.x,$7.y,$7.z],CQ(Q,u8,d8,l8,Q7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,z9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(z9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return u9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),u9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),u9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),u9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),u9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),u9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),u9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),u9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(u9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var u9=[new y,new y,new y,new y,new y,new y,new y,new y],z9=new y,J7=new o9,u8=new y,d8=new y,l8=new y,Q8=new y,$8=new y,D8=new y,G6=new y,Q7=new y,$7=new y,V8=new y;function CQ(J,Q,$,K,Z){for(let U=0,H=J.length-3;U<=H;U+=3){V8.fromArray(J,U);let W=Z.x*Math.abs(V8.x)+Z.y*Math.abs(V8.y)+Z.z*Math.abs(V8.z),X=Q.dot(V8),q=$.dot(V8),G=K.dot(V8);if(Math.max(-Math.max(X,q,G),Math.min(X,q,G))>W)return!1}return!0}var mJ=new y,K7=new C0,AW=0;class jJ extends s9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:AW++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?v7(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)K7.fromBufferAttribute(this,Q),K7.applyMatrix3(J),this.setXY(Q,K7.x,K7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)mJ.fromBufferAttribute(this,Q),mJ.applyMatrix3(J),this.setXYZ(Q,mJ.x,mJ.y,mJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)mJ.fromBufferAttribute(this,Q),mJ.applyMatrix4(J),this.setXYZ(Q,mJ.x,mJ.y,mJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)mJ.fromBufferAttribute(this,Q),mJ.applyNormalMatrix(J),this.setXYZ(Q,mJ.x,mJ.y,mJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)mJ.fromBufferAttribute(this,Q),mJ.transformDirection(J),this.setXYZ(Q,mJ.x,mJ.y,mJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):jU(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):vU(J,this.array)}}class b7 extends jJ{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class h7 extends jJ{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class $J extends jJ{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var IW=new o9,O6=new y,PQ=new y;class F8{constructor(J=new y,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else IW.setFromPoints(J).getCenter($);let K=0;for(let Z=0,U=J.length;Z<U;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;O6.subVectors(J,this.center);let Q=O6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(O6,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else PQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(O6.copy(J.center).add(PQ)),this.expandByPoint(O6.copy(J.center).sub(PQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var _W=0,D9=new DJ,TQ=new VJ,c8=new y,G9=new o9,E6=new o9,sJ=new y;class vJ extends s9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_W++}),this.uuid=P8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((FW(J))?h7:b7)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new r0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return D9.makeRotationFromQuaternion(J),this.applyMatrix4(D9),this}rotateX(J){return D9.makeRotationX(J),this.applyMatrix4(D9),this}rotateY(J){return D9.makeRotationY(J),this.applyMatrix4(D9),this}rotateZ(J){return D9.makeRotationZ(J),this.applyMatrix4(D9),this}translate(J,Q,$){return D9.makeTranslation(J,Q,$),this.applyMatrix4(D9),this}scale(J,Q,$){return D9.makeScale(J,Q,$),this.applyMatrix4(D9),this}lookAt(J){return TQ.lookAt(J),TQ.updateMatrix(),this.applyMatrix4(TQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(c8).negate(),this.translate(c8.x,c8.y,c8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new $J($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)d0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new o9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){l0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(G9.setFromBufferAttribute(Z),this.morphTargetsRelative)sJ.addVectors(this.boundingBox.min,G9.min),this.boundingBox.expandByPoint(sJ),sJ.addVectors(this.boundingBox.max,G9.max),this.boundingBox.expandByPoint(sJ);else this.boundingBox.expandByPoint(G9.min),this.boundingBox.expandByPoint(G9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))l0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new F8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){l0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(J){let $=this.boundingSphere.center;if(G9.setFromBufferAttribute(J),Q)for(let Z=0,U=Q.length;Z<U;Z++){let H=Q[Z];if(E6.setFromBufferAttribute(H),this.morphTargetsRelative)sJ.addVectors(G9.min,E6.min),G9.expandByPoint(sJ),sJ.addVectors(G9.max,E6.max),G9.expandByPoint(sJ);else G9.expandByPoint(E6.min),G9.expandByPoint(E6.max)}G9.getCenter($);let K=0;for(let Z=0,U=J.count;Z<U;Z++)sJ.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(sJ));if(Q)for(let Z=0,U=Q.length;Z<U;Z++){let H=Q[Z],W=this.morphTargetsRelative;for(let X=0,q=H.count;X<q;X++){if(sJ.fromBufferAttribute(H,X),W)c8.fromBufferAttribute(J,X),sJ.add(c8);K=Math.max(K,$.distanceToSquared(sJ))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))l0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){l0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q,U=this.getAttribute("tangent");if(U===void 0||U.count!==$.count)U=new jJ(new Float32Array(4*$.count),4),this.setAttribute("tangent",U);let H=[],W=[],X=new Uint8Array($.count);for(let A=0;A<$.count;A++)H[A]=new y,W[A]=new y;let q=new y,G=new y,Y=new y,F=new C0,N=new C0,V=new C0,M=new y,E=new y;function D(A,P,j){X[A]=X[P]=X[j]=1,q.fromBufferAttribute($,A),G.fromBufferAttribute($,P),Y.fromBufferAttribute($,j),F.fromBufferAttribute(Z,A),N.fromBufferAttribute(Z,P),V.fromBufferAttribute(Z,j),G.sub(q),Y.sub(q),N.sub(F),V.sub(F);let C=1/(N.x*V.y-V.x*N.y);if(!isFinite(C))return;M.copy(G).multiplyScalar(V.y).addScaledVector(Y,-N.y).multiplyScalar(C),E.copy(Y).multiplyScalar(N.x).addScaledVector(G,-V.x).multiplyScalar(C),H[A].add(M),H[P].add(M),H[j].add(M),W[A].add(E),W[P].add(E),W[j].add(E)}let L=this.groups;if(L.length===0)L=[{start:0,count:J.count}];for(let A=0,P=L.length;A<P;++A){let j=L[A],C=j.start,w=j.count;for(let p=C,S=C+w;p<S;p+=3)D(J.getX(p+0),J.getX(p+1),J.getX(p+2))}let k=new y,R=new y,B=new y,_=new y;function O(A){B.fromBufferAttribute(K,A),_.copy(B);let P=H[A];k.copy(P),k.sub(B.multiplyScalar(B.dot(P))).normalize(),R.crossVectors(_,P);let C=R.dot(W[A])<0?-1:1;U.setXYZW(A,k.x,k.y,k.z,C)}for(let A=0,P=$.count;A<P;++A)if(X[A])O(A);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new jJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let Y=0,F=$.count;Y<F;Y++)$.setXYZ(Y,0,0,0);let K=new y,Z=new y,U=new y,H=new y,W=new y,X=new y,q=new y,G=new y;if(J)for(let Y=0,F=J.count;Y<F;Y+=3){let N=J.getX(Y+0),V=J.getX(Y+1),M=J.getX(Y+2);K.fromBufferAttribute(Q,N),Z.fromBufferAttribute(Q,V),U.fromBufferAttribute(Q,M),q.subVectors(U,Z),G.subVectors(K,Z),q.cross(G),H.fromBufferAttribute($,N),W.fromBufferAttribute($,V),X.fromBufferAttribute($,M),H.add(q),W.add(q),X.add(q),$.setXYZ(N,H.x,H.y,H.z),$.setXYZ(V,W.x,W.y,W.z),$.setXYZ(M,X.x,X.y,X.z)}else for(let Y=0,F=Q.count;Y<F;Y+=3)K.fromBufferAttribute(Q,Y+0),Z.fromBufferAttribute(Q,Y+1),U.fromBufferAttribute(Q,Y+2),q.subVectors(U,Z),G.subVectors(K,Z),q.cross(G),$.setXYZ(Y+0,q.x,q.y,q.z),$.setXYZ(Y+1,q.x,q.y,q.z),$.setXYZ(Y+2,q.x,q.y,q.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)sJ.fromBufferAttribute(J,Q),sJ.normalize(),J.setXYZ(Q,sJ.x,sJ.y,sJ.z)}toNonIndexed(){function J(H,W){let{array:X,itemSize:q,normalized:G}=H,Y=new X.constructor(W.length*q),F=0,N=0;for(let V=0,M=W.length;V<M;V++){if(H.isInterleavedBufferAttribute)F=W[V]*H.data.stride+H.offset;else F=W[V]*q;for(let E=0;E<q;E++)Y[N++]=X[F++]}return new jJ(Y,q,G)}if(this.index===null)return d0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new vJ,$=this.index.array,K=this.attributes;for(let H in K){let W=K[H],X=J(W,$);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let W=[],X=Z[H];for(let q=0,G=X.length;q<G;q++){let Y=X[q],F=J(Y,$);W.push(F)}Q.morphAttributes[H]=W}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let H=0,W=U.length;H<W;H++){let X=U[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let W=this.parameters;for(let X in W)if(W[X]!==void 0)J[X]=W[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let W in $){let X=$[W];J.data.attributes[W]=X.toJSON(J.data)}let K={},Z=!1;for(let W in this.morphAttributes){let X=this.morphAttributes[W],q=[];for(let G=0,Y=X.length;G<Y;G++){let F=X[G];q.push(F.toJSON(J.data))}if(q.length>0)K[W]=q,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let X in K){let q=K[X];this.setAttribute(X,q.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let q=[],G=Z[X];for(let Y=0,F=G.length;Y<F;Y++)q.push(G[Y].clone(Q));this.morphAttributes[X]=q}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let X=0,q=U.length;X<q;X++){let G=U[X];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let W=J.boundingSphere;if(W!==null)this.boundingSphere=W.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class u${constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=P8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let K=0,Z=this.stride;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=qZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor($,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=qZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function qZ(J){if(J.buffer._uuid===void 0)J.buffer._uuid=P8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var H9=new y;class z6{constructor(J,Q,$,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=K,this._normalizationScale=J!==void 0?v7(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.applyMatrix4(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.applyNormalMatrix(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.transformDirection(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){_6("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return new jJ(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new z6(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){_6("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):jU(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):vU(J,this.data.array)}}var SQ=new y,zW=new y,CW=new r0;class V9{constructor(J=new y(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=SQ.subVectors($,Q).cross(zW.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let K=J.delta(SQ),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let U=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(U<0||U>1))return null;return Q.copy(J.start).addScaledVector(K,U)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||CW.getNormalMatrix(J),K=this.coplanarPoint(SQ).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var PW=0;class v9 extends s9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:PW++}),this.uuid=P8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){d0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){d0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let U=[];for(let H in Z){let W=Z[H];delete W.metadata,U.push(W)}return U}if(Q){let Z=K(J.textures),U=K(J.images);if(Z.length>0)$.textures=Z;if(U.length>0)$.images=U}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new B0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new V9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new C0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new C0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class b6 extends v9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new B0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var n8,D6=new y,s8=new y,i8=new y,o8=new C0,V6=new C0,fU=new DJ,Z7=new y,R6=new y,U7=new y,FZ=new C0,wQ=new C0,YZ=new C0;class x7 extends VJ{constructor(J=new b6){super();if(this.isSprite=!0,this.type="Sprite",n8===void 0){n8=new vJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new u$(Q,5);n8.setIndex([0,1,2,0,2,3]),n8.setAttribute("position",new z6($,3,0,!1)),n8.setAttribute("uv",new z6($,2,3,!1))}this.geometry=n8,this.material=J,this.center=new C0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)l0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(s8.setFromMatrixScale(this.matrixWorld),fU.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),i8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)s8.multiplyScalar(-i8.z);let $=this.material.rotation,K,Z;if($!==0)Z=Math.cos($),K=Math.sin($);let U=this.center;H7(Z7.set(-0.5,-0.5,0),i8,U,s8,K,Z),H7(R6.set(0.5,-0.5,0),i8,U,s8,K,Z),H7(U7.set(0.5,0.5,0),i8,U,s8,K,Z),FZ.set(0,0),wQ.set(1,0),YZ.set(1,1);let H=J.ray.intersectTriangle(Z7,R6,U7,!1,D6);if(H===null){if(H7(R6.set(-0.5,0.5,0),i8,U,s8,K,Z),wQ.set(0,1),H=J.ray.intersectTriangle(Z7,U7,R6,!1,D6),H===null)return}let W=J.ray.origin.distanceTo(D6);if(W<J.near||W>J.far)return;Q.push({distance:W,point:D6.clone(),uv:O9.getInterpolation(D6,Z7,R6,U7,FZ,wQ,YZ,new C0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function H7(J,Q,$,K,Z,U){if(o8.subVectors(J,$).addScalar(0.5).multiply(K),Z!==void 0)V6.x=U*o8.x-Z*o8.y,V6.y=Z*o8.x+U*o8.y;else V6.copy(o8);J.copy(Q),J.x+=V6.x,J.y+=V6.y,J.applyMatrix4(fU)}var d9=new y,jQ=new y,W7=new y,X7=new y;class h6{constructor(J=new y,Q=new y(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,d9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=d9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return d9.copy(this.origin).addScaledVector(this.direction,Q),d9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){jQ.copy(J).add(Q).multiplyScalar(0.5),W7.copy(Q).sub(J).normalize(),X7.copy(this.origin).sub(jQ);let Z=J.distanceTo(Q)*0.5,U=-this.direction.dot(W7),H=X7.dot(this.direction),W=-X7.dot(W7),X=X7.lengthSq(),q=Math.abs(1-U*U),G,Y,F,N;if(q>0)if(G=U*W-H,Y=U*H-W,N=Z*q,G>=0)if(Y>=-N)if(Y<=N){let V=1/q;G*=V,Y*=V,F=G*(G+U*Y+2*H)+Y*(U*G+Y+2*W)+X}else Y=Z,G=Math.max(0,-(U*Y+H)),F=-G*G+Y*(Y+2*W)+X;else Y=-Z,G=Math.max(0,-(U*Y+H)),F=-G*G+Y*(Y+2*W)+X;else if(Y<=-N)G=Math.max(0,-(-U*Z+H)),Y=G>0?-Z:Math.min(Math.max(-Z,-W),Z),F=-G*G+Y*(Y+2*W)+X;else if(Y<=N)G=0,Y=Math.min(Math.max(-Z,-W),Z),F=Y*(Y+2*W)+X;else G=Math.max(0,-(U*Z+H)),Y=G>0?Z:Math.min(Math.max(-Z,-W),Z),F=-G*G+Y*(Y+2*W)+X;else Y=U>0?-Z:Z,G=Math.max(0,-(U*Y+H)),F=-G*G+Y*(Y+2*W)+X;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(K)K.copy(jQ).addScaledVector(W7,Y);return F}intersectSphere(J,Q){if(J.radius<0)return null;d9.subVectors(J.center,this.origin);let $=d9.dot(this.direction),K=d9.dot(d9)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let U=Math.sqrt(Z-K),H=$-U,W=$+U;if(W<0)return null;if(H<0)return this.at(W,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,U,H,W,X=1/this.direction.x,q=1/this.direction.y,G=1/this.direction.z,Y=this.origin;if(X>=0)$=(J.min.x-Y.x)*X,K=(J.max.x-Y.x)*X;else $=(J.max.x-Y.x)*X,K=(J.min.x-Y.x)*X;if(q>=0)Z=(J.min.y-Y.y)*q,U=(J.max.y-Y.y)*q;else Z=(J.max.y-Y.y)*q,U=(J.min.y-Y.y)*q;if($>U||Z>K)return null;if(Z>$||isNaN($))$=Z;if(U<K||isNaN(K))K=U;if(G>=0)H=(J.min.z-Y.z)*G,W=(J.max.z-Y.z)*G;else H=(J.max.z-Y.z)*G,W=(J.min.z-Y.z)*G;if($>W||H>K)return null;if(H>$||$!==$)$=H;if(W<K||K!==K)K=W;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,d9)!==null}intersectTriangle(J,Q,$,K,Z){let U=this.origin,H=this.direction,W=H.x,X=H.y,q=H.z,G=J.x-U.x,Y=J.y-U.y,F=J.z-U.z,N=Q.x-U.x,V=Q.y-U.y,M=Q.z-U.z,E=$.x-U.x,D=$.y-U.y,L=$.z-U.z,k=Math.abs(W),R=Math.abs(X),B=Math.abs(q),_,O,A,P,j,C,w,p,S,d,s,b;if(k>=R&&k>=B)if(A=W,C=G,S=N,b=E,W>=0)_=X,O=q,P=Y,j=F,w=V,p=M,d=D,s=L;else _=q,O=X,P=F,j=Y,w=M,p=V,d=L,s=D;else if(R>=B)if(A=X,C=Y,S=V,b=D,X>=0)_=q,O=W,P=F,j=G,w=M,p=N,d=L,s=E;else _=W,O=q,P=G,j=F,w=N,p=M,d=E,s=L;else if(A=q,C=F,S=M,b=L,q>=0)_=W,O=X,P=G,j=Y,w=N,p=V,d=E,s=D;else _=X,O=W,P=Y,j=G,w=V,p=N,d=D,s=E;if(A===0)return null;let n=_/A,x=O/A,g=1/A,e=P-n*C,q0=j-x*C,a=w-n*S,r=p-x*S,U0=d-n*b,K0=s-x*b,X0=U0*r-K0*a,J0=e*K0-q0*U0,H0=a*q0-r*e;if(K){if(X0<0||J0<0||H0<0)return null}else if((X0<0||J0<0||H0<0)&&(X0>0||J0>0||H0>0))return null;let E0=X0+J0+H0;if(E0===0)return null;let k0=g*(X0*C+J0*S+H0*b);if(E0>0?k0<0:k0>0)return null;return this.at(k0/E0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class h0 extends v9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new B0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new S9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var NZ=new DJ,R8=new h6,q7=new F8,GZ=new y,F7=new y,Y7=new y,N7=new y,vQ=new y,G7=new y,OZ=new y,O7=new y;class m extends VJ{constructor(J=new vJ,Q=new h0){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let H=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,K=$.attributes.position,Z=$.morphAttributes.position,U=$.morphTargetsRelative;Q.fromBufferAttribute(K,J);let H=this.morphTargetInfluences;if(Z&&H){G7.set(0,0,0);for(let W=0,X=Z.length;W<X;W++){let q=H[W],G=Z[W];if(q===0)continue;if(vQ.fromBufferAttribute(G,J),U)G7.addScaledVector(vQ,q);else G7.addScaledVector(vQ.sub(Q),q)}Q.add(G7)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(q7.copy($.boundingSphere),q7.applyMatrix4(Z),R8.copy(J.ray).recast(J.near),q7.containsPoint(R8.origin)===!1){if(R8.intersectSphere(q7,GZ)===null)return;if(R8.origin.distanceToSquared(GZ)>(J.far-J.near)**2)return}if(NZ.copy(Z).invert(),R8.copy(J.ray).applyMatrix4(NZ),$.boundingBox!==null){if(R8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,R8)}_computeIntersections(J,Q,$){let K,Z=this.geometry,U=this.material,H=Z.index,W=Z.attributes.position,X=Z.attributes.uv,q=Z.attributes.uv1,G=Z.attributes.normal,Y=Z.groups,F=Z.drawRange;if(H!==null)if(Array.isArray(U))for(let N=0,V=Y.length;N<V;N++){let M=Y[N],E=U[M.materialIndex],D=Math.max(M.start,F.start),L=Math.min(H.count,Math.min(M.start+M.count,F.start+F.count));for(let k=D,R=L;k<R;k+=3){let B=H.getX(k),_=H.getX(k+1),O=H.getX(k+2);if(K=E7(this,E,J,$,X,q,G,B,_,O),K)K.faceIndex=Math.floor(k/3),K.face.materialIndex=M.materialIndex,Q.push(K)}}else{let N=Math.max(0,F.start),V=Math.min(H.count,F.start+F.count);for(let M=N,E=V;M<E;M+=3){let D=H.getX(M),L=H.getX(M+1),k=H.getX(M+2);if(K=E7(this,U,J,$,X,q,G,D,L,k),K)K.faceIndex=Math.floor(M/3),Q.push(K)}}else if(W!==void 0)if(Array.isArray(U))for(let N=0,V=Y.length;N<V;N++){let M=Y[N],E=U[M.materialIndex],D=Math.max(M.start,F.start),L=Math.min(W.count,Math.min(M.start+M.count,F.start+F.count));for(let k=D,R=L;k<R;k+=3){let B=k,_=k+1,O=k+2;if(K=E7(this,E,J,$,X,q,G,B,_,O),K)K.faceIndex=Math.floor(k/3),K.face.materialIndex=M.materialIndex,Q.push(K)}}else{let N=Math.max(0,F.start),V=Math.min(W.count,F.start+F.count);for(let M=N,E=V;M<E;M+=3){let D=M,L=M+1,k=M+2;if(K=E7(this,U,J,$,X,q,G,D,L,k),K)K.faceIndex=Math.floor(M/3),Q.push(K)}}}}function TW(J,Q,$,K,Z,U,H,W){let X;if(Q.side===1)X=K.intersectTriangle(H,U,Z,!0,W);else X=K.intersectTriangle(Z,U,H,Q.side===0,W);if(X===null)return null;O7.copy(W),O7.applyMatrix4(J.matrixWorld);let q=$.ray.origin.distanceTo(O7);if(q<$.near||q>$.far)return null;return{distance:q,point:O7.clone(),object:J}}function E7(J,Q,$,K,Z,U,H,W,X,q){J.getVertexPosition(W,F7),J.getVertexPosition(X,Y7),J.getVertexPosition(q,N7);let G=TW(J,Q,$,K,F7,Y7,N7,OZ);if(G){let Y=new y;if(O9.getBarycoord(OZ,F7,Y7,N7,Y),Z)G.uv=O9.getInterpolatedAttribute(Z,W,X,q,Y,new C0);if(U)G.uv1=O9.getInterpolatedAttribute(U,W,X,q,Y,new C0);if(H){if(G.normal=O9.getInterpolatedAttribute(H,W,X,q,Y,new y),G.normal.dot(K.direction)>0)G.normal.multiplyScalar(-1)}let F={a:W,b:X,c:q,normal:new y,materialIndex:0};O9.getNormal(F7,Y7,N7,F.normal),G.face=F,G.barycoord=Y}return G}class g7 extends uJ{constructor(J=null,Q=1,$=1,K,Z,U,H,W,X=1003,q=1003,G,Y){super(null,U,H,W,X,q,K,Z,G,Y);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Z8 extends jJ{constructor(J,Q,$,K=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=K}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var a8=new DJ,EZ=new DJ,D7=[],DZ=new o9,SW=new DJ,M6=new m,L6=new F8;class yJ extends m{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new Z8(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let K=0;K<$;K++)this.setMatrixAt(K,SW)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new o9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,a8),DZ.copy(J.boundingBox).applyMatrix4(a8),this.boundingBox.union(DZ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new F8;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,a8),L6.copy(J.boundingSphere).applyMatrix4(a8),this.boundingSphere.union(L6)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,K=this.morphTexture.source.data.data,Z=$.length+1,U=J*Z+1;for(let H=0;H<$.length;H++)$[H]=K[U+H]}raycast(J,Q){let $=this.matrixWorld,K=this.count;if(M6.geometry=this.geometry,M6.material=this.material,M6.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(L6.copy(this.boundingSphere),L6.applyMatrix4($),J.ray.intersectsSphere(L6)===!1)return;for(let Z=0;Z<K;Z++){this.getMatrixAt(Z,a8),EZ.multiplyMatrices($,a8),M6.matrixWorld=EZ,M6.raycast(J,D7);for(let U=0,H=D7.length;U<H;U++){let W=D7[U];W.instanceId=Z,W.object=this,Q.push(W)}D7.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new Z8(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,K=$.length+1;if(this.morphTexture===null)this.morphTexture=new g7(new Float32Array(K*this.count),K,this.count,1028,1015);let Z=this.morphTexture.source.data.data,U=0;for(let X=0;X<$.length;X++)U+=$[X];let H=this.geometry.morphTargetsRelative?1:1-U,W=K*J;return Z[W]=H,Z.set($,W+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var M8=new F8,wW=new C0(0.5,0.5),V7=new y;class L8{constructor(J=new V9,Q=new V9,$=new V9,K=new V9,Z=new V9,U=new V9){this.planes=[J,Q,$,K,Z,U]}set(J,Q,$,K,Z,U){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(K),H[4].copy(Z),H[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let K=this.planes,Z=J.elements,U=Z[0],H=Z[1],W=Z[2],X=Z[3],q=Z[4],G=Z[5],Y=Z[6],F=Z[7],N=Z[8],V=Z[9],M=Z[10],E=Z[11],D=Z[12],L=Z[13],k=Z[14],R=Z[15];if(K[0].setComponents(X-U,F-q,E-N,R-D).normalize(),K[1].setComponents(X+U,F+q,E+N,R+D).normalize(),K[2].setComponents(X+H,F+G,E+V,R+L).normalize(),K[3].setComponents(X-H,F-G,E-V,R-L).normalize(),$)K[4].setComponents(W,Y,M,k).normalize(),K[5].setComponents(X-W,F-Y,E-M,R-k).normalize();else if(K[4].setComponents(X-W,F-Y,E-M,R-k).normalize(),Q===2000)K[5].setComponents(X+W,F+Y,E+M,R+k).normalize();else if(Q===2001)K[5].setComponents(W,Y,M,k).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();M8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();M8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(M8)}intersectsSprite(J){M8.center.set(0,0,0);let Q=wW.distanceTo(J.center);return M8.radius=0.7071067811865476+Q,M8.applyMatrix4(J.matrixWorld),this.intersectsSphere(M8)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(V7.x=K.normal.x>0?J.max.x:J.min.x,V7.y=K.normal.y>0?J.max.y:J.min.y,V7.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(V7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var VZ=new DJ;class p7{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let K=0;K<Q.length;K++){let Z=Q[K];if(VZ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[K]===void 0)$[K]=new L8;$[K].setFromProjectionMatrix(VZ,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new L8;Q[K].copy($[K])}return this._count=J._count,this}clone(){return new p7().copy(this)}}class d$ extends v9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new B0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var RZ=new DJ,xQ=new h6,R7=new F8,M7=new y;class x6 extends VJ{constructor(J=new vJ,Q=new d$){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Points.threshold,U=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(R7.copy($.boundingSphere),R7.applyMatrix4(K),R7.radius+=Z,J.ray.intersectsSphere(R7)===!1)return;RZ.copy(K).invert(),xQ.copy(J.ray).applyMatrix4(RZ);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),W=H*H,X=$.index,G=$.attributes.position;if(X!==null){let Y=Math.max(0,U.start),F=Math.min(X.count,U.start+U.count);for(let N=Y,V=F;N<V;N++){let M=X.getX(N);M7.fromBufferAttribute(G,M),MZ(M7,M,W,K,J,Q,this)}}else{let Y=Math.max(0,U.start),F=Math.min(G.count,U.start+U.count);for(let N=Y,V=F;N<V;N++)M7.fromBufferAttribute(G,N),MZ(M7,N,W,K,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let H=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function MZ(J,Q,$,K,Z,U,H){let W=xQ.distanceSqToPoint(J);if(W<$){let X=new y;xQ.closestPointToPoint(J,X),X.applyMatrix4(K);let q=Z.ray.origin.distanceTo(X);if(q<Z.near||q>Z.far)return;U.push({distance:q,distanceToRay:Math.sqrt(W),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class m7 extends uJ{constructor(J=[],Q=301,$,K,Z,U,H,W,X,q){super(J,Q,$,K,Z,U,H,W,X,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class BJ extends uJ{constructor(J,Q,$,K,Z,U,H,W,X){super(J,Q,$,K,Z,U,H,W,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Y8 extends uJ{constructor(J,Q,$=1014,K,Z,U,H=1003,W=1003,X,q=1026,G=1){if(q!==1026&&q!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Y={width:J,height:Q,depth:G};super(Y,K,Z,U,H,W,q,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new j6(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class u7 extends Y8{constructor(J,Q=1014,$=301,K,Z,U=1003,H=1003,W,X=1026){let q={width:J,height:J,depth:1},G=[q,q,q,q,q,q];super(J,J,Q,$,K,Z,U,H,W,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class d7 extends uJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class M0 extends vJ{constructor(J=1,Q=1,$=1,K=1,Z=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:U};let H=this;K=Math.floor(K),Z=Math.floor(Z),U=Math.floor(U);let W=[],X=[],q=[],G=[],Y=0,F=0;N("z","y","x",-1,-1,$,Q,J,U,Z,0),N("z","y","x",1,-1,$,Q,-J,U,Z,1),N("x","z","y",1,1,J,$,Q,K,U,2),N("x","z","y",1,-1,J,$,-Q,K,U,3),N("x","y","z",1,-1,J,Q,$,K,Z,4),N("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(W),this.setAttribute("position",new $J(X,3)),this.setAttribute("normal",new $J(q,3)),this.setAttribute("uv",new $J(G,2));function N(V,M,E,D,L,k,R,B,_,O,A){let P=k/_,j=R/O,C=k/2,w=R/2,p=B/2,S=_+1,d=O+1,s=0,b=0,n=new y;for(let x=0;x<d;x++){let g=x*j-w;for(let e=0;e<S;e++){let q0=e*P-C;n[V]=q0*D,n[M]=g*L,n[E]=p,X.push(n.x,n.y,n.z),n[V]=0,n[M]=0,n[E]=B>0?1:-1,q.push(n.x,n.y,n.z),G.push(e/_),G.push(1-x/O),s+=1}}for(let x=0;x<O;x++)for(let g=0;g<_;g++){let e=Y+g+S*x,q0=Y+g+S*(x+1),a=Y+(g+1)+S*(x+1),r=Y+(g+1)+S*x;W.push(e,q0,r),W.push(q0,a,r),b+=6}H.addGroup(F,b,A),F+=b,Y+=s}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class E9 extends vJ{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let Z=[],U=[],H=[],W=[],X=new y,q=new C0;U.push(0,0,0),H.push(0,0,1),W.push(0.5,0.5);for(let G=0,Y=3;G<=Q;G++,Y+=3){let F=$+G/Q*K;X.x=J*Math.cos(F),X.y=J*Math.sin(F),U.push(X.x,X.y,X.z),H.push(0,0,1),q.x=(U[Y]/J+1)/2,q.y=(U[Y+1]/J+1)/2,W.push(q.x,q.y)}for(let G=1;G<=Q;G++)Z.push(G,G+1,0);this.setIndex(Z),this.setAttribute("position",new $J(U,3)),this.setAttribute("normal",new $J(H,3)),this.setAttribute("uv",new $J(W,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new E9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class c0 extends vJ{constructor(J=1,Q=1,$=1,K=32,Z=1,U=!1,H=0,W=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:Z,openEnded:U,thetaStart:H,thetaLength:W};let X=this;K=Math.floor(K),Z=Math.floor(Z);let q=[],G=[],Y=[],F=[],N=0,V=[],M=$/2,E=0;if(D(),U===!1){if(J>0)L(!0);if(Q>0)L(!1)}this.setIndex(q),this.setAttribute("position",new $J(G,3)),this.setAttribute("normal",new $J(Y,3)),this.setAttribute("uv",new $J(F,2));function D(){let k=new y,R=new y,B=0,_=(Q-J)/$;for(let O=0;O<=Z;O++){let A=[],P=O/Z,j=P*(Q-J)+J;for(let C=0;C<=K;C++){let w=C/K,p=w*W+H,S=Math.sin(p),d=Math.cos(p);R.x=j*S,R.y=-P*$+M,R.z=j*d,G.push(R.x,R.y,R.z),k.set(S,_,d).normalize(),Y.push(k.x,k.y,k.z),F.push(w,1-P),A.push(N++)}V.push(A)}for(let O=0;O<K;O++)for(let A=0;A<Z;A++){let P=V[A][O],j=V[A+1][O],C=V[A+1][O+1],w=V[A][O+1];if(J>0||A!==0)q.push(P,j,w),B+=3;if(Q>0||A!==Z-1)q.push(j,C,w),B+=3}X.addGroup(E,B,0),E+=B}function L(k){let R=N,B=new C0,_=new y,O=0,A=k===!0?J:Q,P=k===!0?1:-1;for(let C=1;C<=K;C++)G.push(0,M*P,0),Y.push(0,P,0),F.push(0.5,0.5),N++;let j=N;for(let C=0;C<=K;C++){let p=C/K*W+H,S=Math.cos(p),d=Math.sin(p);_.x=A*d,_.y=M*P,_.z=A*S,G.push(_.x,_.y,_.z),Y.push(0,P,0),B.x=S*0.5+0.5,B.y=d*0.5*P+0.5,F.push(B.x,B.y),N++}for(let C=0;C<K;C++){let w=R+C,p=j+C;if(k===!0)q.push(p,p+1,w);else q.push(p+1,p,w);O+=3}X.addGroup(E,O,k===!0?1:2),E+=O}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new c0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class tJ extends c0{constructor(J=1,Q=1,$=32,K=1,Z=!1,U=0,H=Math.PI*2){super(0,J,Q,$,K,Z,U,H);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:K,openEnded:Z,thetaStart:U,thetaLength:H}}static fromJSON(J){return new tJ(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class l7 extends vJ{constructor(J=[],Q=[],$=1,K=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:K};let Z=[],U=[];if(H(K),X($),q(),this.setAttribute("position",new $J(Z,3)),this.setAttribute("normal",new $J(Z.slice(),3)),this.setAttribute("uv",new $J(U,2)),K===0)this.computeVertexNormals();else this.normalizeNormals();function H(D){let L=new y,k=new y,R=new y;for(let B=0;B<Q.length;B+=3)F(Q[B+0],L),F(Q[B+1],k),F(Q[B+2],R),W(L,k,R,D)}function W(D,L,k,R){let B=R+1,_=[];for(let O=0;O<=B;O++){_[O]=[];let A=D.clone().lerp(k,O/B),P=L.clone().lerp(k,O/B),j=B-O;for(let C=0;C<=j;C++)if(C===0&&O===B)_[O][C]=A;else _[O][C]=A.clone().lerp(P,C/j)}for(let O=0;O<B;O++)for(let A=0;A<2*(B-O)-1;A++){let P=Math.floor(A/2);if(A%2===0)Y(_[O][P+1]),Y(_[O+1][P]),Y(_[O][P]);else Y(_[O][P+1]),Y(_[O+1][P+1]),Y(_[O+1][P])}}function X(D){let L=new y;for(let k=0;k<Z.length;k+=3)L.x=Z[k+0],L.y=Z[k+1],L.z=Z[k+2],L.normalize().multiplyScalar(D),Z[k+0]=L.x,Z[k+1]=L.y,Z[k+2]=L.z}function q(){let D=new y;for(let L=0;L<Z.length;L+=3){D.x=Z[L+0],D.y=Z[L+1],D.z=Z[L+2];let k=M(D)/2/Math.PI+0.5,R=E(D)/Math.PI+0.5;U.push(k,1-R)}N(),G()}function G(){for(let D=0;D<U.length;D+=6){let L=U[D+0],k=U[D+2],R=U[D+4],B=Math.max(L,k,R),_=Math.min(L,k,R);if(B>0.9&&_<0.1){if(L<0.2)U[D+0]+=1;if(k<0.2)U[D+2]+=1;if(R<0.2)U[D+4]+=1}}}function Y(D){Z.push(D.x,D.y,D.z)}function F(D,L){let k=D*3;L.x=J[k+0],L.y=J[k+1],L.z=J[k+2]}function N(){let D=new y,L=new y,k=new y,R=new y,B=new C0,_=new C0,O=new C0;for(let A=0,P=0;A<Z.length;A+=9,P+=6){D.set(Z[A+0],Z[A+1],Z[A+2]),L.set(Z[A+3],Z[A+4],Z[A+5]),k.set(Z[A+6],Z[A+7],Z[A+8]),B.set(U[P+0],U[P+1]),_.set(U[P+2],U[P+3]),O.set(U[P+4],U[P+5]),R.copy(D).add(L).add(k).divideScalar(3);let j=M(R);V(B,P+0,D,j),V(_,P+2,L,j),V(O,P+4,k,j)}}function V(D,L,k,R){if(R<0&&D.x===1)U[L]=D.x-1;if(k.x===0&&k.z===0)U[L]=R/2/Math.PI+0.5}function M(D){return Math.atan2(D.z,-D.x)}function E(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new l7(J.vertices,J.indices,J.radius,J.detail)}}class P9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){d0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),Z=0;Q.push(0);for(let U=1;U<=J;U++)$=this.getPoint(U/J),Z+=$.distanceTo(K),Q.push(Z),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),K=0,Z=$.length,U;if(Q)U=Q;else U=J*$[Z-1];let H=0,W=Z-1,X;while(H<=W)if(K=Math.floor(H+(W-H)/2),X=$[K]-U,X<0)H=K+1;else if(X>0)W=K-1;else{W=K;break}if(K=W,$[K]===U)return K/(Z-1);let q=$[K],Y=$[K+1]-q,F=(U-q)/Y;return(K+F)/(Z-1)}getTangent(J,Q){let K=J-0.0001,Z=J+0.0001;if(K<0)K=0;if(Z>1)Z=1;let U=this.getPoint(K),H=this.getPoint(Z),W=Q||(U.isVector2?new C0:new y);return W.copy(H).sub(U).normalize(),W}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new y,K=[],Z=[],U=[],H=new y,W=new DJ;for(let F=0;F<=J;F++){let N=F/J;K[F]=this.getTangentAt(N,new y)}Z[0]=new y,U[0]=new y;let X=Number.MAX_VALUE,q=Math.abs(K[0].x),G=Math.abs(K[0].y),Y=Math.abs(K[0].z);if(q<=X)X=q,$.set(1,0,0);if(G<=X)X=G,$.set(0,1,0);if(Y<=X)$.set(0,0,1);H.crossVectors(K[0],$).normalize(),Z[0].crossVectors(K[0],H),U[0].crossVectors(K[0],Z[0]);for(let F=1;F<=J;F++){if(Z[F]=Z[F-1].clone(),U[F]=U[F-1].clone(),H.crossVectors(K[F-1],K[F]),H.length()>Number.EPSILON){H.normalize();let N=Math.acos(XJ(K[F-1].dot(K[F]),-1,1));Z[F].applyMatrix4(W.makeRotationAxis(H,N))}U[F].crossVectors(K[F],Z[F])}if(Q===!0){let F=Math.acos(XJ(Z[0].dot(Z[J]),-1,1));if(F/=J,K[0].dot(H.crossVectors(Z[0],Z[J]))>0)F=-F;for(let N=1;N<=J;N++)Z[N].applyMatrix4(W.makeRotationAxis(K[N],F*N)),U[N].crossVectors(K[N],Z[N])}return{tangents:K,normals:Z,binormals:U}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class c7 extends P9{constructor(J=0,Q=0,$=1,K=1,Z=0,U=Math.PI*2,H=!1,W=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=Z,this.aEndAngle=U,this.aClockwise=H,this.aRotation=W}getPoint(J,Q=new C0){let $=Q,K=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,U=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=K;while(Z>K)Z-=K;if(Z<Number.EPSILON)if(U)Z=0;else Z=K;if(this.aClockwise===!0&&!U)if(Z===K)Z=-K;else Z=Z-K;let H=this.aStartAngle+J*Z,W=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let q=Math.cos(this.aRotation),G=Math.sin(this.aRotation),Y=W-this.aX,F=X-this.aY;W=Y*q-F*G+this.aX,X=Y*G+F*q+this.aY}return $.set(W,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class l$ extends c7{constructor(J,Q,$,K,Z,U){super(J,Q,$,$,K,Z,U);this.isArcCurve=!0,this.type="ArcCurve"}}function c$(){let J=0,Q=0,$=0,K=0;function Z(U,H,W,X){J=U,Q=W,$=-3*U+3*H-2*W-X,K=2*U-2*H+W+X}return{initCatmullRom:function(U,H,W,X,q){Z(H,W,q*(W-U),q*(X-H))},initNonuniformCatmullRom:function(U,H,W,X,q,G,Y){let F=(H-U)/q-(W-U)/(q+G)+(W-H)/G,N=(W-H)/G-(X-H)/(G+Y)+(X-W)/Y;F*=G,N*=G,Z(H,W,F,N)},calc:function(U){let H=U*U,W=H*U;return J+Q*U+$*H+K*W}}}var LZ=new y,kZ=new y,yQ=new c$,fQ=new c$,bQ=new c$;class n$ extends P9{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new y){let $=Q,K=this.points,Z=K.length,U=(Z-(this.closed?0:1))*J,H=Math.floor(U),W=U-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Z)+1)*Z;else if(W===0&&H===Z-1)H=Z-2,W=1;let X,q;if(this.closed||H>0)X=K[(H-1)%Z];else kZ.subVectors(K[0],K[1]).add(K[0]),X=kZ;let G=K[H%Z],Y=K[(H+1)%Z];if(this.closed||H+2<Z)q=K[(H+2)%Z];else LZ.subVectors(K[Z-1],K[Z-2]).add(K[Z-1]),q=LZ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let F=this.curveType==="chordal"?0.5:0.25,N=Math.pow(X.distanceToSquared(G),F),V=Math.pow(G.distanceToSquared(Y),F),M=Math.pow(Y.distanceToSquared(q),F);if(V<0.0001)V=1;if(N<0.0001)N=V;if(M<0.0001)M=V;yQ.initNonuniformCatmullRom(X.x,G.x,Y.x,q.x,N,V,M),fQ.initNonuniformCatmullRom(X.y,G.y,Y.y,q.y,N,V,M),bQ.initNonuniformCatmullRom(X.z,G.z,Y.z,q.z,N,V,M)}else if(this.curveType==="catmullrom")yQ.initCatmullRom(X.x,G.x,Y.x,q.x,this.tension),fQ.initCatmullRom(X.y,G.y,Y.y,q.y,this.tension),bQ.initCatmullRom(X.z,G.z,Y.z,q.z,this.tension);return $.set(yQ.calc(W),fQ.calc(W),bQ.calc(W)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new y().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function BZ(J,Q,$,K,Z){let U=(K-Q)*0.5,H=(Z-$)*0.5,W=J*J,X=J*W;return(2*$-2*K+U+H)*X+(-3*$+3*K-2*U-H)*W+U*J+$}function jW(J,Q){let $=1-J;return $*$*Q}function vW(J,Q){return 2*(1-J)*J*Q}function yW(J,Q){return J*J*Q}function B6(J,Q,$,K){return jW(J,Q)+vW(J,$)+yW(J,K)}function fW(J,Q){let $=1-J;return $*$*$*Q}function bW(J,Q){let $=1-J;return 3*$*$*J*Q}function hW(J,Q){return 3*(1-J)*J*J*Q}function xW(J,Q){return J*J*J*Q}function A6(J,Q,$,K,Z){return fW(J,Q)+bW(J,$)+hW(J,K)+xW(J,Z)}class s$ extends P9{constructor(J=new C0,Q=new C0,$=new C0,K=new C0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new C0){let $=Q,K=this.v0,Z=this.v1,U=this.v2,H=this.v3;return $.set(A6(J,K.x,Z.x,U.x,H.x),A6(J,K.y,Z.y,U.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class i$ extends P9{constructor(J=new y,Q=new y,$=new y,K=new y){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new y){let $=Q,K=this.v0,Z=this.v1,U=this.v2,H=this.v3;return $.set(A6(J,K.x,Z.x,U.x,H.x),A6(J,K.y,Z.y,U.y,H.y),A6(J,K.z,Z.z,U.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class o$ extends P9{constructor(J=new C0,Q=new C0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new C0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new C0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class a$ extends P9{constructor(J=new y,Q=new y){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new y){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new y){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class r$ extends P9{constructor(J=new C0,Q=new C0,$=new C0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new C0){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(B6(J,K.x,Z.x,U.x),B6(J,K.y,Z.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class H6 extends P9{constructor(J=new y,Q=new y,$=new y){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new y){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(B6(J,K.x,Z.x,U.x),B6(J,K.y,Z.y,U.y),B6(J,K.z,Z.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class t$ extends P9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new C0){let $=Q,K=this.points,Z=(K.length-1)*J,U=Math.floor(Z),H=Z-U,W=K[U===0?U:U-1],X=K[U],q=K[U>K.length-2?K.length-1:U+1],G=K[U>K.length-3?K.length-1:U+2];return $.set(BZ(H,W.x,X.x,q.x,G.x),BZ(H,W.y,X.y,q.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new C0().fromArray(K))}return this}}var gW=Object.freeze({__proto__:null,ArcCurve:l$,CatmullRomCurve3:n$,CubicBezierCurve:s$,CubicBezierCurve3:i$,EllipseCurve:c7,LineCurve:o$,LineCurve3:a$,QuadraticBezierCurve:r$,QuadraticBezierCurve3:H6,SplineCurve:t$});class a9 extends l7{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],K=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,K,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new a9(J.radius,J.detail)}}class NJ extends vJ{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,U=Q/2,H=Math.floor($),W=Math.floor(K),X=H+1,q=W+1,G=J/H,Y=Q/W,F=[],N=[],V=[],M=[];for(let E=0;E<q;E++){let D=E*Y-U;for(let L=0;L<X;L++){let k=L*G-Z;N.push(k,-D,0),V.push(0,0,1),M.push(L/H),M.push(1-E/W)}}for(let E=0;E<W;E++)for(let D=0;D<H;D++){let L=D+X*E,k=D+X*(E+1),R=D+1+X*(E+1),B=D+1+X*E;F.push(L,k,B),F.push(k,R,B)}this.setIndex(F),this.setAttribute("position",new $J(N,3)),this.setAttribute("normal",new $J(V,3)),this.setAttribute("uv",new $J(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new NJ(J.width,J.height,J.widthSegments,J.heightSegments)}}class Y9 extends vJ{constructor(J=0.5,Q=1,$=32,K=1,Z=0,U=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:K,thetaStart:Z,thetaLength:U},$=Math.max(3,$),K=Math.max(1,K);let H=[],W=[],X=[],q=[],G=J,Y=(Q-J)/K,F=new y,N=new C0;for(let V=0;V<=K;V++){for(let M=0;M<=$;M++){let E=Z+M/$*U;F.x=G*Math.cos(E),F.y=G*Math.sin(E),W.push(F.x,F.y,F.z),X.push(0,0,1),N.x=(F.x/Q+1)/2,N.y=(F.y/Q+1)/2,q.push(N.x,N.y)}G+=Y}for(let V=0;V<K;V++){let M=V*($+1);for(let E=0;E<$;E++){let D=E+M,L=D,k=D+$+1,R=D+$+2,B=D+1;H.push(L,k,B),H.push(k,R,B)}}this.setIndex(H),this.setAttribute("position",new $J(W,3)),this.setAttribute("normal",new $J(X,3)),this.setAttribute("uv",new $J(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Y9(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class PJ extends vJ{constructor(J=1,Q=32,$=16,K=0,Z=Math.PI*2,U=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:Z,thetaStart:U,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let W=Math.min(U+H,Math.PI),X=0,q=[],G=new y,Y=new y,F=[],N=[],V=[],M=[];for(let E=0;E<=$;E++){let D=[],L=E/$,k=U+L*H,R=J*Math.cos(k),B=Math.sqrt(J*J-R*R),_=0;if(E===0&&U===0)_=0.5/Q;else if(E===$&&W===Math.PI)_=-0.5/Q;for(let O=0;O<=Q;O++){let A=O/Q,P=K+A*Z;G.x=-B*Math.cos(P),G.y=R,G.z=B*Math.sin(P),N.push(G.x,G.y,G.z),Y.copy(G).normalize(),V.push(Y.x,Y.y,Y.z),M.push(A+_,1-L),D.push(X++)}q.push(D)}for(let E=0;E<$;E++)for(let D=0;D<Q;D++){let L=q[E][D+1],k=q[E][D],R=q[E+1][D],B=q[E+1][D+1];if(E!==0||U>0)F.push(L,k,B);if(E!==$-1||W<Math.PI)F.push(k,R,B)}this.setIndex(F),this.setAttribute("position",new $J(N,3)),this.setAttribute("normal",new $J(V,3)),this.setAttribute("uv",new $J(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new PJ(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class g6 extends vJ{constructor(J=1,Q=0.4,$=12,K=48,Z=Math.PI*2,U=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:Z,thetaStart:U,thetaLength:H},$=Math.floor($),K=Math.floor(K);let W=[],X=[],q=[],G=[],Y=new y,F=new y,N=new y;for(let V=0;V<=$;V++){let M=U+V/$*H;for(let E=0;E<=K;E++){let D=E/K*Z;F.x=(J+Q*Math.cos(M))*Math.cos(D),F.y=(J+Q*Math.cos(M))*Math.sin(D),F.z=Q*Math.sin(M),X.push(F.x,F.y,F.z),Y.x=J*Math.cos(D),Y.y=J*Math.sin(D),N.subVectors(F,Y).normalize(),q.push(N.x,N.y,N.z),G.push(E/K),G.push(V/$)}}for(let V=1;V<=$;V++)for(let M=1;M<=K;M++){let E=(K+1)*V+M-1,D=(K+1)*(V-1)+M-1,L=(K+1)*(V-1)+M,k=(K+1)*V+M;W.push(E,D,k),W.push(D,L,k)}this.setIndex(W),this.setAttribute("position",new $J(X,3)),this.setAttribute("normal",new $J(q,3)),this.setAttribute("uv",new $J(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new g6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class p6 extends vJ{constructor(J=new H6(new y(-1,-1,0),new y(-1,1,0),new y(1,1,0)),Q=64,$=1,K=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:K,closed:Z};let U=J.computeFrenetFrames(Q,Z);this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals;let H=new y,W=new y,X=new C0,q=new y,G=[],Y=[],F=[],N=[];V(),this.setIndex(N),this.setAttribute("position",new $J(G,3)),this.setAttribute("normal",new $J(Y,3)),this.setAttribute("uv",new $J(F,2));function V(){for(let L=0;L<Q;L++)M(L);M(Z===!1?Q:0),D(),E()}function M(L){q=J.getPointAt(L/Q,q);let k=U.normals[L],R=U.binormals[L];for(let B=0;B<=K;B++){let _=B/K*Math.PI*2,O=Math.sin(_),A=-Math.cos(_);W.x=A*k.x+O*R.x,W.y=A*k.y+O*R.y,W.z=A*k.z+O*R.z,W.normalize(),Y.push(W.x,W.y,W.z),H.x=q.x+$*W.x,H.y=q.y+$*W.y,H.z=q.z+$*W.z,G.push(H.x,H.y,H.z)}}function E(){for(let L=1;L<=Q;L++)for(let k=1;k<=K;k++){let R=(K+1)*(L-1)+(k-1),B=(K+1)*L+(k-1),_=(K+1)*L+k,O=(K+1)*(L-1)+k;N.push(R,B,O),N.push(B,_,O)}}function D(){for(let L=0;L<=Q;L++)for(let k=0;k<=K;k++)X.x=L/Q,X.y=k/K,F.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new p6(new gW[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function T8(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(AZ(Z))if(Z.isRenderTargetTexture)d0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))if(AZ(Z[0])){let U=[];for(let H=0,W=Z.length;H<W;H++)U[H]=Z[H].clone();Q[$][K]=U}else Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function Z9(J){let Q={};for(let $=0;$<J.length;$++){let K=T8(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function AZ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function pW(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function e$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return YJ.workingColorSpace}var bU={clone:T8,merge:Z9},mW=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uW=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class q9 extends v9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mW,this.fragmentShader=uW,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=T8(J.uniforms),this.uniformsGroups=pW(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let U=this.uniforms[K].value;if(U&&U.isTexture)Q.uniforms[K]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[K]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[K]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[K]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[K]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[K]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[K]={type:"m4",value:U.toArray()};else Q.uniforms[K]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Q[K.value]||null;break;case"c":this.uniforms[$].value=new B0().setHex(K.value);break;case"v2":this.uniforms[$].value=new C0().fromArray(K.value);break;case"v3":this.uniforms[$].value=new y().fromArray(K.value);break;case"v4":this.uniforms[$].value=new hJ().fromArray(K.value);break;case"m3":this.uniforms[$].value=new r0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new DJ().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class JK extends q9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class m0 extends v9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new B0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new C0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new S9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class o0 extends v9{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new B0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new C0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new S9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class QK extends v9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class $K extends v9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function r8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function L7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class S8{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let U;Q:{K:if(!(J<K)){for(let H=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=K,K=Q[++$],J<K)break J}U=Q.length;break Q}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let W=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===W)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}U=$,$=0;break Q}break $}while($<U){let H=$+U>>>1;if(J<Q[H])U=H;else $=H+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let U=0;U!==K;++U)Q[U]=$[Z+U];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class KK extends S8{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,U=J+1,H=K[Z],W=K[U];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=K.length-2,H=Q+K[Z]-K[Z+1];break;default:Z=J,H=$}if(W===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,W=2*$-Q;break;case 2402:U=1,W=$+K[1]-K[0];break;default:U=J-1,W=Q}let X=($-Q)*0.5,q=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(W-$),this._offsetPrev=Z*q,this._offsetNext=U*q}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=this._offsetPrev,G=this._offsetNext,Y=this._weightPrev,F=this._weightNext,N=($-Q)/(K-Q),V=N*N,M=V*N,E=-Y*M+2*Y*V-Y*N,D=(1+Y)*M+(-1.5-2*Y)*V+(-0.5+Y)*N+1,L=(-1-F)*M+(1.5+F)*V+0.5*N,k=F*M-F*V;for(let R=0;R!==H;++R)Z[R]=E*U[q+R]+D*U[X+R]+L*U[W+R]+k*U[G+R];return Z}}class ZK extends S8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=($-Q)/(K-Q),G=1-q;for(let Y=0;Y!==H;++Y)Z[Y]=U[X+Y]*G+U[W+Y]*q;return Z}}class UK extends S8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class HK extends S8{interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=this.inTangents,G=this.outTangents;if(!q||!G){let N=($-Q)/(K-Q),V=1-N;for(let M=0;M!==H;++M)Z[M]=U[X+M]*V+U[W+M]*N;return Z}let Y=H*2,F=J-1;for(let N=0;N!==H;++N){let V=U[X+N],M=U[W+N],E=F*Y+N*2,D=G[E],L=G[E+1],k=J*Y+N*2,R=q[k],B=q[k+1],_=lW($,Q,D,R,K);Z[N]=hU(_,V,L,B,M)}return Z}}function hU(J,Q,$,K,Z){let U=1-J;return U*U*U*Q+3*U*U*J*$+3*U*J*J*K+J*J*J*Z}function dW(J,Q,$,K,Z){let U=1-J;return 3*U*U*($-Q)+6*U*J*(K-$)+3*J*J*(Z-K)}function lW(J,Q,$,K,Z){let U=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let W=hU(U,Q,$,K,Z)-J;if(Math.abs(W)<0.0000000001)break;let X=dW(U,Q,$,K,Z);if(Math.abs(X)<0.0000000001)break;U=Math.max(0,Math.min(1,U-W/X))}return U}class L9{constructor(J,Q,$,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=r8(Q,this.TimeBufferType),this.values=r8($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:r8(J.times,Array),values:r8(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(L7(J.settings))$.settings={inTangents:r8(J.settings.inTangents,Array),outTangents:r8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new UK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new ZK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new KK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new HK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return d0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J;if(L7(this.settings))IZ(this.settings.inTangents,J),IZ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J;if(L7(this.settings))_Z(this.settings.inTangents,J),_Z(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,U=K-1;while(Z!==K&&$[Z]<J)++Z;while(U!==-1&&$[U]>Q)--U;if(++U,Z!==0||U!==K){if(Z>=U)U=Math.max(U,1),Z=U-1;let H=this.getValueSize();this.times=$.slice(Z,U),this.values=this.values.slice(Z*H,U*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)l0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)l0("KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let H=0;H!==Z;H++){let W=$[H];if(typeof W==="number"&&isNaN(W)){l0("KeyframeTrack: Time is not a valid number.",this,H,W),J=!1;break}if(U!==null&&U>W){l0("KeyframeTrack: Out of order keys.",this,H,W,U),J=!1;break}U=W}if(K!==void 0){if(YW(K))for(let H=0,W=K.length;H!==W;++H){let X=K[H];if(isNaN(X)){l0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,U=1;for(let H=1;H<Z;++H){let W=!1,X=J[H],q=J[H+1];if(X!==q&&(H!==1||X!==J[0]))if(!K){let G=H*$,Y=G-$,F=G+$;for(let N=0;N!==$;++N){let V=Q[G+N];if(V!==Q[Y+N]||V!==Q[F+N]){W=!0;break}}}else W=!0;if(W){if(H!==U){J[U]=J[H];let G=H*$,Y=U*$;for(let F=0;F!==$;++F)Q[Y+F]=Q[G+F]}++U}}if(Z>0){J[U]=J[Z];for(let H=Z*$,W=U*$,X=0;X!==$;++X)Q[W+X]=Q[H+X];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,L7(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function IZ(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]+=Q}function _Z(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Q}L9.prototype.ValueTypeName="";L9.prototype.TimeBufferType=Float32Array;L9.prototype.ValueBufferType=Float32Array;L9.prototype.DefaultInterpolation=2301;class w8 extends L9{constructor(J,Q,$){super(J,Q,$)}}w8.prototype.ValueTypeName="bool";w8.prototype.ValueBufferType=Array;w8.prototype.DefaultInterpolation=2300;w8.prototype.InterpolantFactoryMethodLinear=void 0;w8.prototype.InterpolantFactoryMethodSmooth=void 0;class WK extends L9{constructor(J,Q,$,K){super(J,Q,$,K)}}WK.prototype.ValueTypeName="color";class XK extends L9{constructor(J,Q,$,K){super(J,Q,$,K)}}XK.prototype.ValueTypeName="number";class qK extends S8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=($-Q)/(K-Q),X=J*H;for(let q=X+H;X!==q;X+=4)i9.slerpFlat(Z,0,U,X-H,U,X,W);return Z}}class n7 extends L9{constructor(J,Q,$,K){super(J,Q,$,K)}InterpolantFactoryMethodLinear(J){return new qK(this.times,this.values,this.getValueSize(),J)}}n7.prototype.ValueTypeName="quaternion";n7.prototype.InterpolantFactoryMethodSmooth=void 0;class j8 extends L9{constructor(J,Q,$){super(J,Q,$)}}j8.prototype.ValueTypeName="string";j8.prototype.ValueBufferType=Array;j8.prototype.DefaultInterpolation=2300;j8.prototype.InterpolantFactoryMethodLinear=void 0;j8.prototype.InterpolantFactoryMethodSmooth=void 0;class FK extends L9{constructor(J,Q,$,K){super(J,Q,$,K)}}FK.prototype.ValueTypeName="vector";class YK{constructor(J,Q,$){let K=this,Z=!1,U=0,H=0,W=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(q){if(H++,Z===!1){if(K.onStart!==void 0)K.onStart(q,U,H)}Z=!0},this.itemEnd=function(q){if(U++,K.onProgress!==void 0)K.onProgress(q,U,H);if(U===H){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(q){if(K.onError!==void 0)K.onError(q)},this.resolveURL=function(q){if(q=q.normalize("NFC"),W)return W(q);return q},this.setURLModifier=function(q){return W=q,this},this.addHandler=function(q,G){return X.push(q,G),this},this.removeHandler=function(q){let G=X.indexOf(q);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(q){for(let G=0,Y=X.length;G<Y;G+=2){let F=X[G],N=X[G+1];if(F.global)F.lastIndex=0;if(F.test(q))return N}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var xU=new YK;class NK{constructor(J){if(this.manager=J!==void 0?J:xU,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}NK.DEFAULT_MATERIAL_NAME="__DEFAULT";class m6 extends VJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new B0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class s7 extends m6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(VJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var hQ=new DJ,zZ=new y,CZ=new y;class i7{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new C0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new DJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new L8,this._frameExtents=new C0(1,1),this._viewportCount=1,this._viewports=[new hJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;zZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(zZ),CZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(CZ),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,K){hQ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(hQ,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,U=K?K.z/Z.x:1,H=K?K.w/Z.y:1,W=K?K.x/Z.x:0,X=K?K.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*U,0,0,0.5*U+W,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*U,0,0,0.5*U+W,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(hQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var k7=new y,B7=new i9,T9=new y;class o7 extends VJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new DJ,this.projectionMatrix=new DJ,this.projectionMatrixInverse=new DJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(k7,B7,T9),T9.x===1&&T9.y===1&&T9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(k7,B7,T9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(k7,B7,T9),T9.x===1&&T9.y===1&&T9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(k7,B7,T9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var K8=new y,PZ=new C0,TZ=new C0;class W9 extends o7{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=A7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(NQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return A7*2*Math.atan(Math.tan(NQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){K8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(K8.x,K8.y).multiplyScalar(-J/K8.z),K8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(K8.x,K8.y).multiplyScalar(-J/K8.z)}getViewSize(J,Q){return this.getViewBounds(J,PZ,TZ),Q.subVectors(TZ,PZ)}setViewOffset(J,Q,$,K,Z,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(NQ*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:W,fullHeight:X}=U;Z+=U.offsetX*K/W,Q-=U.offsetY*$/X,K*=U.width/W,$*=U.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class gU extends i7{constructor(){super(new W9(90,1,0.5,500));this.isPointLightShadow=!0}}class a7 extends m6{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new gU}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class r7 extends o7{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,U=$+J,H=K+Q,W=K-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,U=Z+X*this.view.width,H-=q*this.view.offsetY,W=H-q*this.view.height}this.projectionMatrix.makeOrthographic(Z,U,H,W,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class pU extends i7{constructor(){super(new r7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class t7 extends m6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(VJ.DEFAULT_UP),this.updateMatrix(),this.target=new VJ,this.shadow=new pU}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var t8=-90,e8=1;class u6 extends VJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new W9(t8,e8,J,Q);K.layers=this.layers,this.add(K);let Z=new W9(t8,e8,J,Q);Z.layers=this.layers,this.add(Z);let U=new W9(t8,e8,J,Q);U.layers=this.layers,this.add(U);let H=new W9(t8,e8,J,Q);H.layers=this.layers,this.add(H);let W=new W9(t8,e8,J,Q);W.layers=this.layers,this.add(W);let X=new W9(t8,e8,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,U,H,W]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),W.up.set(0,1,0),W.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),W.up.set(0,-1,0),W.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,U,H,W,X,q]=this.children,G=J.getRenderTarget(),Y=J.getActiveCubeFace(),F=J.getActiveMipmapLevel(),N=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,2,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,4,K),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=V,J.setRenderTarget($,5,K),M&&J.autoClear===!1)J.clearDepth();J.render(Q,q),J.setRenderTarget(G,Y,F),J.xr.enabled=N,$.texture.needsPMREMUpdate=!0}}class GK extends W9{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var OK="\\[\\]\\.:\\/",cW=new RegExp("["+OK+"]","g"),EK="[^"+OK+"]",nW="[^"+OK.replace("\\.","")+"]",sW=/((?:WC+[\/:])*)/.source.replace("WC",EK),iW=/(WCOD+)?/.source.replace("WCOD",nW),oW=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",EK),aW=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",EK),rW=new RegExp("^"+sW+iW+oW+aW+"$"),tW=["material","materials","bones","map"];class mU{constructor(J,Q,$){let K=$||kJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class kJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||kJ.parseTrackName(Q),this.node=kJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new kJ(J,Q,$);else return new kJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(cW,"")}static parseTrackName(J){let Q=rW.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(tW.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let U=0;U<Z.length;U++){let H=Z[U];if(H.name===Q||H.uuid===Q)return H;let W=$(H.children);if(W)return W}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=kJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){d0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){l0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){l0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){l0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===X){X=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){l0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){l0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){l0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){l0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let U=J[K];if(U===void 0){let X=Q.nodeName;l0("PropertyBinding: Trying to update property for track: "+X+"."+K+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let W=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){l0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){l0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}W=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=Z}else if(U.fromArray!==void 0&&U.toArray!==void 0)W=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))W=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=K;this.getValue=this.GetterByBindingType[W],this.setValue=this.SetterByBindingTypeAndVersioning[W][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}kJ.Composite=mU;kJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kJ.prototype.GetterByBindingType=[kJ.prototype._getValue_direct,kJ.prototype._getValue_array,kJ.prototype._getValue_arrayElement,kJ.prototype._getValue_toArray];kJ.prototype.SetterByBindingTypeAndVersioning=[[kJ.prototype._setValue_direct,kJ.prototype._setValue_direct_setNeedsUpdate,kJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kJ.prototype._setValue_array,kJ.prototype._setValue_array_setNeedsUpdate,kJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kJ.prototype._setValue_arrayElement,kJ.prototype._setValue_arrayElement_setNeedsUpdate,kJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kJ.prototype._setValue_fromArray,kJ.prototype._setValue_fromArray_setNeedsUpdate,kJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y1=new Float32Array(1);var SZ=new DJ;class e7{constructor(J,Q,$=0,K=1/0){this.ray=new h6(J,Q),this.near=$,this.far=K,this.camera=null,this.layers=new v6,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else l0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return SZ.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(SZ),this}intersectObject(J,Q=!0,$=[]){return gQ(J,this,$,Q),$.sort(wZ),$}intersectObjects(J,Q=!0,$=[]){for(let K=0,Z=J.length;K<Z;K++)gQ(J[K],this,$,Q);return $.sort(wZ),$}}function wZ(J,Q){return J.distance-Q.distance}function gQ(J,Q,$,K){let Z=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)Z=!1}if(Z===!0&&K===!0){let U=J.children;for(let H=0,W=U.length;H<W;H++)gQ(U[H],Q,$,!0)}}class uU{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,K){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=K,this}}function DK(J,Q,$,K){let Z=eW(K);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function eW(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)d0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function FH(){let J=null,Q=!1,$=null,K=null;function Z(U,H){K=J.requestAnimationFrame(Z),$(U,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function J5(J){let Q=new WeakMap;function $(W,X){let{array:q,usage:G}=W,Y=q.byteLength,F=J.createBuffer();J.bindBuffer(X,F),J.bufferData(X,q,G),W.onUploadCallback();let N;if(q instanceof Float32Array)N=J.FLOAT;else if(typeof Float16Array<"u"&&q instanceof Float16Array)N=J.HALF_FLOAT;else if(q instanceof Uint16Array)if(W.isFloat16BufferAttribute)N=J.HALF_FLOAT;else N=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)N=J.SHORT;else if(q instanceof Uint32Array)N=J.UNSIGNED_INT;else if(q instanceof Int32Array)N=J.INT;else if(q instanceof Int8Array)N=J.BYTE;else if(q instanceof Uint8Array)N=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)N=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:F,type:N,bytesPerElement:q.BYTES_PER_ELEMENT,version:W.version,size:Y}}function K(W,X,q){let{array:G,updateRanges:Y}=X;if(J.bindBuffer(q,W),Y.length===0)J.bufferSubData(q,0,G);else{Y.sort((N,V)=>N.start-V.start);let F=0;for(let N=1;N<Y.length;N++){let V=Y[F],M=Y[N];if(M.start<=V.start+V.count+1)V.count=Math.max(V.count,M.start+M.count-V.start);else++F,Y[F]=M}Y.length=F+1;for(let N=0,V=Y.length;N<V;N++){let M=Y[N];J.bufferSubData(q,M.start*G.BYTES_PER_ELEMENT,G,M.start,M.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(W){if(W.isInterleavedBufferAttribute)W=W.data;return Q.get(W)}function U(W){if(W.isInterleavedBufferAttribute)W=W.data;let X=Q.get(W);if(X)J.deleteBuffer(X.buffer),Q.delete(W)}function H(W,X){if(W.isInterleavedBufferAttribute)W=W.data;if(W.isGLBufferAttribute){let G=Q.get(W);if(!G||G.version<W.version)Q.set(W,{buffer:W.buffer,type:W.type,bytesPerElement:W.elementSize,version:W.version});return}let q=Q.get(W);if(q===void 0)Q.set(W,$(W,X));else if(q.version<W.version){if(q.size!==W.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(q.buffer,W,X),q.version=W.version}}return{get:Z,remove:U,update:H}}var Q5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$5=`#ifdef USE_ALPHAHASH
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
#endif`,K5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W5=`#ifdef USE_AOMAP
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
#endif`,X5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q5=`#ifdef USE_BATCHING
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
#endif`,F5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O5=`#ifdef USE_IRIDESCENCE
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
#endif`,E5=`#ifdef USE_BUMPMAP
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
#endif`,D5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I5=`#define PI 3.141592653589793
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
} // validated`,_5=`vec3 transformedNormal = objectNormal;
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
#endif`,z5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S5="gl_FragColor = linearToOutputTexel( gl_FragColor );",w5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j5=`#ifdef USE_ENVMAP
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
#endif`,v5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y5=`#ifdef USE_ENVMAP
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
#endif`,f5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b5=`#ifdef USE_ENVMAP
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
#endif`,h5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m5=`#ifdef USE_GRADIENTMAP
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
}`,u5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c5=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,n5=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,s5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r5=`PhysicalMaterial material;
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
#endif`,t5=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,e5=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,JX=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,QX=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$X=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,KX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WX=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XX=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qX=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,FX=`#if defined( USE_POINTS_UV )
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
#endif`,YX=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NX=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,OX=`#if defined( USE_MORPHCOLORS )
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
#endif`,EX=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DX=`#ifdef USE_MORPHTARGETS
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
#endif`,VX=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RX=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,MX=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,LX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BX=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,AX=`#ifdef USE_NORMALMAP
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
#endif`,IX=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_X=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zX=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CX=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PX=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TX=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jX=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yX=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fX=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xX=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gX=`float getShadowMask() {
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
}`,pX=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mX=`#ifdef USE_SKINNING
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
#endif`,uX=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dX=`#ifdef USE_SKINNING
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
#endif`,lX=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cX=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nX=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sX=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iX=`#ifdef USE_TRANSMISSION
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
#endif`,oX=`#ifdef USE_TRANSMISSION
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
#endif`,aX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eX=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jq=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qq=`uniform sampler2D t2D;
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
}`,$q=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kq=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uq=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hq=`#include <common>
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
}`,Wq=`#if DEPTH_PACKING == 3200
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
}`,Xq=`#define DISTANCE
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
}`,qq=`#define DISTANCE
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
}`,Fq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yq=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nq=`uniform float scale;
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
}`,Gq=`uniform vec3 diffuse;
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
}`,Oq=`#include <common>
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
}`,Eq=`uniform vec3 diffuse;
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
}`,Dq=`#define LAMBERT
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
}`,Vq=`#define LAMBERT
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
}`,Rq=`#define MATCAP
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
}`,Mq=`#define MATCAP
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
}`,Lq=`#define NORMAL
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
}`,kq=`#define NORMAL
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
}`,Bq=`#define PHONG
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
}`,Aq=`#define PHONG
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
}`,Iq=`#define STANDARD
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
}`,_q=`#define STANDARD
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
}`,zq=`#define TOON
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
}`,Cq=`#define TOON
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
}`,Pq=`uniform float size;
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
}`,Tq=`uniform vec3 diffuse;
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
}`,Sq=`#include <common>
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
}`,wq=`uniform vec3 color;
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
}`,jq=`uniform float rotation;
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
}`,vq=`uniform vec3 diffuse;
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
}`,HJ={alphahash_fragment:Q5,alphahash_pars_fragment:$5,alphamap_fragment:K5,alphamap_pars_fragment:Z5,alphatest_fragment:U5,alphatest_pars_fragment:H5,aomap_fragment:W5,aomap_pars_fragment:X5,batching_pars_vertex:q5,batching_vertex:F5,begin_vertex:Y5,beginnormal_vertex:N5,bsdfs:G5,iridescence_fragment:O5,bumpmap_pars_fragment:E5,clipping_planes_fragment:D5,clipping_planes_pars_fragment:V5,clipping_planes_pars_vertex:R5,clipping_planes_vertex:M5,color_fragment:L5,color_pars_fragment:k5,color_pars_vertex:B5,color_vertex:A5,common:I5,defaultnormal_vertex:_5,displacementmap_pars_vertex:z5,displacementmap_vertex:C5,emissivemap_fragment:P5,emissivemap_pars_fragment:T5,colorspace_fragment:S5,colorspace_pars_fragment:w5,envmap_fragment:j5,envmap_common_pars_fragment:v5,envmap_pars_fragment:y5,envmap_pars_vertex:f5,envmap_physical_pars_fragment:n5,envmap_vertex:b5,fog_vertex:h5,fog_pars_vertex:x5,fog_fragment:g5,fog_pars_fragment:p5,gradientmap_pars_fragment:m5,lightmap_pars_fragment:u5,lights_lambert_fragment:d5,lights_lambert_pars_fragment:l5,lights_pars_begin:c5,lights_toon_fragment:s5,lights_toon_pars_fragment:i5,lights_phong_fragment:o5,lights_phong_pars_fragment:a5,lights_physical_fragment:r5,lights_physical_pars_fragment:t5,lights_fragment_begin:e5,lights_fragment_maps:JX,lights_fragment_end:QX,lightprobes_pars_fragment:$X,logdepthbuf_fragment:KX,logdepthbuf_pars_fragment:ZX,logdepthbuf_pars_vertex:UX,logdepthbuf_vertex:HX,map_fragment:WX,map_pars_fragment:XX,map_particle_fragment:qX,map_particle_pars_fragment:FX,metalnessmap_fragment:YX,metalnessmap_pars_fragment:NX,morphinstance_vertex:GX,morphcolor_vertex:OX,morphnormal_vertex:EX,morphtarget_pars_vertex:DX,morphtarget_vertex:VX,normal_fragment_begin:RX,normal_fragment_maps:MX,normal_pars_fragment:LX,normal_pars_vertex:kX,normal_vertex:BX,normalmap_pars_fragment:AX,clearcoat_normal_fragment_begin:IX,clearcoat_normal_fragment_maps:_X,clearcoat_pars_fragment:zX,iridescence_pars_fragment:CX,opaque_fragment:PX,packing:TX,premultiplied_alpha_fragment:SX,project_vertex:wX,dithering_fragment:jX,dithering_pars_fragment:vX,roughnessmap_fragment:yX,roughnessmap_pars_fragment:fX,shadowmap_pars_fragment:bX,shadowmap_pars_vertex:hX,shadowmap_vertex:xX,shadowmask_pars_fragment:gX,skinbase_vertex:pX,skinning_pars_vertex:mX,skinning_vertex:uX,skinnormal_vertex:dX,specularmap_fragment:lX,specularmap_pars_fragment:cX,tonemapping_fragment:nX,tonemapping_pars_fragment:sX,transmission_fragment:iX,transmission_pars_fragment:oX,uv_pars_fragment:aX,uv_pars_vertex:rX,uv_vertex:tX,worldpos_vertex:eX,background_vert:Jq,background_frag:Qq,backgroundCube_vert:$q,backgroundCube_frag:Kq,cube_vert:Zq,cube_frag:Uq,depth_vert:Hq,depth_frag:Wq,distance_vert:Xq,distance_frag:qq,equirect_vert:Fq,equirect_frag:Yq,linedashed_vert:Nq,linedashed_frag:Gq,meshbasic_vert:Oq,meshbasic_frag:Eq,meshlambert_vert:Dq,meshlambert_frag:Vq,meshmatcap_vert:Rq,meshmatcap_frag:Mq,meshnormal_vert:Lq,meshnormal_frag:kq,meshphong_vert:Bq,meshphong_frag:Aq,meshphysical_vert:Iq,meshphysical_frag:_q,meshtoon_vert:zq,meshtoon_frag:Cq,points_vert:Pq,points_frag:Tq,shadow_vert:Sq,shadow_frag:wq,sprite_vert:jq,sprite_frag:vq},A0={common:{diffuse:{value:new B0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new r0}},envmap:{envMap:{value:null},envMapRotation:{value:new r0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new r0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new r0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new r0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new r0},normalScale:{value:new C0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new r0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new r0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new r0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new r0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new B0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new B0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0},uvTransform:{value:new r0}},sprite:{diffuse:{value:new B0(16777215)},opacity:{value:1},center:{value:new C0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new r0},alphaMap:{value:null},alphaMapTransform:{value:new r0},alphaTest:{value:0}}},f9={basic:{uniforms:Z9([A0.common,A0.specularmap,A0.envmap,A0.aomap,A0.lightmap,A0.fog]),vertexShader:HJ.meshbasic_vert,fragmentShader:HJ.meshbasic_frag},lambert:{uniforms:Z9([A0.common,A0.specularmap,A0.envmap,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.fog,A0.lights,{emissive:{value:new B0(0)},envMapIntensity:{value:1}}]),vertexShader:HJ.meshlambert_vert,fragmentShader:HJ.meshlambert_frag},phong:{uniforms:Z9([A0.common,A0.specularmap,A0.envmap,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.fog,A0.lights,{emissive:{value:new B0(0)},specular:{value:new B0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:HJ.meshphong_vert,fragmentShader:HJ.meshphong_frag},standard:{uniforms:Z9([A0.common,A0.envmap,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.roughnessmap,A0.metalnessmap,A0.fog,A0.lights,{emissive:{value:new B0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:HJ.meshphysical_vert,fragmentShader:HJ.meshphysical_frag},toon:{uniforms:Z9([A0.common,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.gradientmap,A0.fog,A0.lights,{emissive:{value:new B0(0)}}]),vertexShader:HJ.meshtoon_vert,fragmentShader:HJ.meshtoon_frag},matcap:{uniforms:Z9([A0.common,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.fog,{matcap:{value:null}}]),vertexShader:HJ.meshmatcap_vert,fragmentShader:HJ.meshmatcap_frag},points:{uniforms:Z9([A0.points,A0.fog]),vertexShader:HJ.points_vert,fragmentShader:HJ.points_frag},dashed:{uniforms:Z9([A0.common,A0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:HJ.linedashed_vert,fragmentShader:HJ.linedashed_frag},depth:{uniforms:Z9([A0.common,A0.displacementmap]),vertexShader:HJ.depth_vert,fragmentShader:HJ.depth_frag},normal:{uniforms:Z9([A0.common,A0.bumpmap,A0.normalmap,A0.displacementmap,{opacity:{value:1}}]),vertexShader:HJ.meshnormal_vert,fragmentShader:HJ.meshnormal_frag},sprite:{uniforms:Z9([A0.sprite,A0.fog]),vertexShader:HJ.sprite_vert,fragmentShader:HJ.sprite_frag},background:{uniforms:{uvTransform:{value:new r0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:HJ.background_vert,fragmentShader:HJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new r0}},vertexShader:HJ.backgroundCube_vert,fragmentShader:HJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:HJ.cube_vert,fragmentShader:HJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:HJ.equirect_vert,fragmentShader:HJ.equirect_frag},distance:{uniforms:Z9([A0.common,A0.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:HJ.distance_vert,fragmentShader:HJ.distance_frag},shadow:{uniforms:Z9([A0.lights,A0.fog,{color:{value:new B0(0)},opacity:{value:1}}]),vertexShader:HJ.shadow_vert,fragmentShader:HJ.shadow_frag}};f9.physical={uniforms:Z9([f9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new r0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new r0},clearcoatNormalScale:{value:new C0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new r0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new r0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new r0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new r0},sheen:{value:0},sheenColor:{value:new B0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new r0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new r0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new r0},transmissionSamplerSize:{value:new C0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new r0},attenuationDistance:{value:0},attenuationColor:{value:new B0(0)},specularColor:{value:new B0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new r0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new r0},anisotropyVector:{value:new C0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new r0}}]),vertexShader:HJ.meshphysical_vert,fragmentShader:HJ.meshphysical_frag};var JQ={r:0,b:0,g:0},yq=new DJ,YH=new r0;YH.set(-1,0,0,0,1,0,0,0,1);function fq(J,Q,$,K,Z,U){let H=new B0(0),W=Z===!0?0:1,X,q,G=null,Y=0,F=null;function N(L){let k=L.isScene===!0?L.background:null;if(k&&k.isTexture){let R=L.backgroundBlurriness>0;k=Q.get(k,R)}return k}function V(L){let k=!1,R=N(L);if(R===null)E(H,W);else if(R&&R.isColor)E(R,1),k=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")$.buffers.color.setClear(0,0,0,1,U);else if(B==="alpha-blend")$.buffers.color.setClear(0,0,0,0,U);if(J.autoClear||k)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function M(L,k){let R=N(k);if(R&&R.isCubeTexture){if(q===void 0)q=new m(new M0(1,1,1),new q9({name:"BackgroundCubeMaterial",uniforms:T8(f9.backgroundCube.uniforms),vertexShader:f9.backgroundCube.vertexShader,fragmentShader:f9.backgroundCube.fragmentShader,side:K9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(B,_,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(q);if(q.material.uniforms.envMap.value=R,q.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(yq.makeRotationFromEuler(k.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1)q.material.uniforms.backgroundRotation.value.premultiply(YH);if(q.material.toneMapped=YJ.getTransfer(R.colorSpace)!==SJ,G!==R||Y!==R.version||F!==J.toneMapping)q.material.needsUpdate=!0,G=R,Y=R.version,F=J.toneMapping;q.layers.enableAll(),L.unshift(q,q.geometry,q.material,0,0,null)}else if(R&&R.isTexture){if(X===void 0)X=new m(new NJ(2,2),new q9({name:"BackgroundMaterial",uniforms:T8(f9.background.uniforms),vertexShader:f9.background.vertexShader,fragmentShader:f9.background.fragmentShader,side:U8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(X);if(X.material.uniforms.t2D.value=R,X.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,X.material.toneMapped=YJ.getTransfer(R.colorSpace)!==SJ,R.matrixAutoUpdate===!0)R.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(R.matrix),G!==R||Y!==R.version||F!==J.toneMapping)X.material.needsUpdate=!0,G=R,Y=R.version,F=J.toneMapping;X.layers.enableAll(),L.unshift(X,X.geometry,X.material,0,0,null)}}function E(L,k){L.getRGB(JQ,e$(J)),$.buffers.color.setClear(JQ.r,JQ.g,JQ.b,k,U)}function D(){if(q!==void 0)q.geometry.dispose(),q.material.dispose(),q=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(L,k=1){H.set(L),W=k,E(H,W)},getClearAlpha:function(){return W},setClearAlpha:function(L){W=L,E(H,W)},render:V,addToRenderList:M,dispose:D}}function bq(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=F(null),U=Z,H=!1;function W(C,w,p,S,d){let s=!1,b=Y(C,S,p,w);if(U!==b)U=b,q(U.object);if(s=N(C,S,p,d),s)V(C,S,p,d);if(d!==null)Q.update(d,J.ELEMENT_ARRAY_BUFFER);if(s||H){if(H=!1,R(C,w,p,S),d!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(d).buffer)}}function X(){return J.createVertexArray()}function q(C){return J.bindVertexArray(C)}function G(C){return J.deleteVertexArray(C)}function Y(C,w,p,S){let d=S.wireframe===!0,s=K[w.id];if(s===void 0)s={},K[w.id]=s;let b=C.isInstancedMesh===!0?C.id:0,n=s[b];if(n===void 0)n={},s[b]=n;let x=n[p.id];if(x===void 0)x={},n[p.id]=x;let g=x[d];if(g===void 0)g=F(X()),x[d]=g;return g}function F(C){let w=[],p=[],S=[];for(let d=0;d<$;d++)w[d]=0,p[d]=0,S[d]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:p,attributeDivisors:S,object:C,attributes:{},index:null}}function N(C,w,p,S){let d=U.attributes,s=w.attributes,b=0,n=p.getAttributes();for(let x in n)if(n[x].location>=0){let e=d[x],q0=s[x];if(q0===void 0){if(x==="instanceMatrix"&&C.instanceMatrix)q0=C.instanceMatrix;if(x==="instanceColor"&&C.instanceColor)q0=C.instanceColor}if(e===void 0)return!0;if(e.attribute!==q0)return!0;if(q0&&e.data!==q0.data)return!0;b++}if(U.attributesNum!==b)return!0;if(U.index!==S)return!0;return!1}function V(C,w,p,S){let d={},s=w.attributes,b=0,n=p.getAttributes();for(let x in n)if(n[x].location>=0){let e=s[x];if(e===void 0){if(x==="instanceMatrix"&&C.instanceMatrix)e=C.instanceMatrix;if(x==="instanceColor"&&C.instanceColor)e=C.instanceColor}let q0={};if(q0.attribute=e,e&&e.data)q0.data=e.data;d[x]=q0,b++}U.attributes=d,U.attributesNum=b,U.index=S}function M(){let C=U.newAttributes;for(let w=0,p=C.length;w<p;w++)C[w]=0}function E(C){D(C,0)}function D(C,w){let{newAttributes:p,enabledAttributes:S,attributeDivisors:d}=U;if(p[C]=1,S[C]===0)J.enableVertexAttribArray(C),S[C]=1;if(d[C]!==w)J.vertexAttribDivisor(C,w),d[C]=w}function L(){let{newAttributes:C,enabledAttributes:w}=U;for(let p=0,S=w.length;p<S;p++)if(w[p]!==C[p])J.disableVertexAttribArray(p),w[p]=0}function k(C,w,p,S,d,s,b){if(b===!0)J.vertexAttribIPointer(C,w,p,d,s);else J.vertexAttribPointer(C,w,p,S,d,s)}function R(C,w,p,S){M();let d=S.attributes,s=p.getAttributes(),b=w.defaultAttributeValues;for(let n in s){let x=s[n];if(x.location>=0){let g=d[n];if(g===void 0){if(n==="instanceMatrix"&&C.instanceMatrix)g=C.instanceMatrix;if(n==="instanceColor"&&C.instanceColor)g=C.instanceColor}if(g!==void 0){let{normalized:e,itemSize:q0}=g,a=Q.get(g);if(a===void 0)continue;let{buffer:r,type:U0,bytesPerElement:K0}=a,X0=U0===J.INT||U0===J.UNSIGNED_INT||g.gpuType===oQ;if(g.isInterleavedBufferAttribute){let J0=g.data,H0=J0.isInterleavedBuffer===!0?J0.stride:J0.itemSize,E0=g.offset;if(J0.isInstancedInterleavedBuffer||J0.isInstancedBufferAttribute){for(let k0=0;k0<x.locationSize;k0++)D(x.location+k0,J0.meshPerAttribute);if(C.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=J0.meshPerAttribute*J0.count}else for(let k0=0;k0<x.locationSize;k0++)E(x.location+k0);J.bindBuffer(J.ARRAY_BUFFER,r);for(let k0=0;k0<x.locationSize;k0++)k(x.location+k0,q0/x.locationSize,U0,e,H0*K0,(E0+q0/x.locationSize*k0)*K0,X0)}else{if(g.isInstancedBufferAttribute){for(let J0=0;J0<x.locationSize;J0++)D(x.location+J0,g.meshPerAttribute);if(C.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=g.meshPerAttribute*g.count}else for(let J0=0;J0<x.locationSize;J0++)E(x.location+J0);J.bindBuffer(J.ARRAY_BUFFER,r);for(let J0=0;J0<x.locationSize;J0++)k(x.location+J0,q0/x.locationSize,U0,e,q0*K0,q0/x.locationSize*J0*K0,X0)}}else if(b!==void 0){let e=b[n];if(e!==void 0)switch(e.length){case 2:J.vertexAttrib2fv(x.location,e);break;case 3:J.vertexAttrib3fv(x.location,e);break;case 4:J.vertexAttrib4fv(x.location,e);break;default:J.vertexAttrib1fv(x.location,e)}}}}L()}function B(){P();for(let C in K){let w=K[C];for(let p in w){let S=w[p];for(let d in S){let s=S[d];for(let b in s)G(s[b].object),delete s[b];delete S[d]}}delete K[C]}}function _(C){if(K[C.id]===void 0)return;let w=K[C.id];for(let p in w){let S=w[p];for(let d in S){let s=S[d];for(let b in s)G(s[b].object),delete s[b];delete S[d]}}delete K[C.id]}function O(C){for(let w in K){let p=K[w];for(let S in p){let d=p[S];if(d[C.id]===void 0)continue;let s=d[C.id];for(let b in s)G(s[b].object),delete s[b];delete d[C.id]}}}function A(C){for(let w in K){let p=K[w],S=C.isInstancedMesh===!0?C.id:0,d=p[S];if(d===void 0)continue;for(let s in d){let b=d[s];for(let n in b)G(b[n].object),delete b[n];delete d[s]}if(delete p[S],Object.keys(p).length===0)delete K[w]}}function P(){if(j(),H=!0,U===Z)return;U=Z,q(U.object)}function j(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:W,reset:P,resetDefaultState:j,dispose:B,releaseStatesOfGeometry:_,releaseStatesOfObject:A,releaseStatesOfProgram:O,initAttributes:M,enableAttribute:E,disableUnusedAttributes:L}}function hq(J,Q,$){let K;function Z(X){K=X}function U(X,q){J.drawArrays(K,X,q),$.update(q,K,1)}function H(X,q,G){if(G===0)return;J.drawArraysInstanced(K,X,q,G),$.update(q,K,G)}function W(X,q,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,X,0,q,0,G);let F=0;for(let N=0;N<G;N++)F+=q[N];$.update(F,K,1)}this.setMode=Z,this.render=U,this.renderInstances=H,this.renderMultiDraw=W}function xq(J,Q,$,K){let Z;function U(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let O=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(O){if(O!==n9&&K.convert(O)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function W(O){let A=O===j9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(O!==C9&&O!==c9&&!A&&K.convert(O)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(O){if(O==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";O="mediump"}if(O==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=$.precision!==void 0?$.precision:"highp",G=X(q);if(G!==q)d0("WebGLRenderer:",q,"not supported, using",G,"instead."),q=G;let Y=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),F=$.logarithmicDepthBuffer===!0&&Y===!1;if($.reversedDepthBuffer===!0&&Y===!1)d0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&Y===!0)d0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let N=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),E=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),L=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),k=J.getParameter(J.MAX_VARYING_VECTORS),R=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),B=J.getParameter(J.MAX_SAMPLES),_=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:W,precision:q,logarithmicDepthBuffer:F,reversedDepthBuffer:Y,maxTextures:N,maxVertexTextures:V,maxTextureSize:M,maxCubemapSize:E,maxAttributes:D,maxVertexUniforms:L,maxVaryings:k,maxFragmentUniforms:R,maxSamples:B,samples:_}}function gq(J){let Q=this,$=null,K=0,Z=!1,U=!1,H=new V9,W=new r0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(Y,F){let N=Y.length!==0||F||K!==0||Z;return Z=F,K=Y.length,N},this.beginShadows=function(){U=!0,G(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(Y,F){$=G(Y,F,0)},this.setState=function(Y,F,N){let{clippingPlanes:V,clipIntersection:M,clipShadows:E}=Y,D=J.get(Y);if(!Z||V===null||V.length===0||U&&!E)if(U)G(null);else q();else{let L=U?0:K,k=L*4,R=D.clippingState||null;X.value=R,R=G(V,F,k,N);for(let B=0;B!==k;++B)R[B]=$[B];D.clippingState=R,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=L}};function q(){if(X.value!==$)X.value=$,X.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function G(Y,F,N,V){let M=Y!==null?Y.length:0,E=null;if(M!==0){if(E=X.value,V!==!0||E===null){let D=N+M*4,L=F.matrixWorldInverse;if(W.getNormalMatrix(L),E===null||E.length<D)E=new Float32Array(D);for(let k=0,R=N;k!==M;++k,R+=4)H.copy(Y[k]).applyMatrix4(L,W),H.normal.toArray(E,R),E[R+3]=H.constant}X.value=E,X.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,E}}class KQ extends M9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new m7(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new M0(5,5,5),Z=new q9({name:"CubemapFromEquirect",uniforms:T8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:K9,blending:B8});Z.uniforms.tEquirect.value=Q;let U=new m(K,Z),H=Q.minFilter;if(Q.minFilter===W8)Q.minFilter=R9;return new u6(1,10,this).update(J,U),Q.minFilter=H,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q=!0,$=!0,K=!0){let Z=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,K);J.setRenderTarget(Z)}}var dU=256,pq=3,mq=20,NH=256,GH=16,uq=3,dq=new y,lq=new B0;class $Q{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new u6(1,10,null),this._boxMesh=new m(new M0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,K=100,Z={}){let{size:U=256,position:H=dq}=Z,W=this._renderer;this._setSize(U);let X=this._allocateTarget(),q=this._getSourceTarget(!0);if(Q>0)q.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:Y,autoClearDepth:F,autoClearStencil:N}=W,V=J.background;if(W.autoClear=!0,W.autoClearColor=!0,W.autoClearDepth=!0,W.autoClearStencil=!0,V===null)J.background=W.getClearColor(lq);let M=new u6($,K,q);if(M.position.copy(H),M.update(W,J),W.autoClear=G,W.autoClearColor=Y,W.autoClearDepth=F,W.autoClearStencil=N,J.background=V,Q>0)q.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=nU(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=cU(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(dU,wU(J))}_fromTexture(J,Q){if(J.mapping===T6||J.mapping===Z6)this._setSize(J.image.length===0?dU:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=lU(J,!1,!1),$=Math.log2(J)-pq;for(let K=0;K<=$;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=lU(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let K=this._boxMesh,Z=this._cubeCamera;K.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let U=J.width>>Q;J.viewport.set(0,0,U,U),Z.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===T6||J.mapping===Z6){if(this._cubemapMaterial===null)this._cubemapMaterial=nU();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=cU();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=cq(),this._integrationMaterial=nq();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/GH);for(let U=0;U<=$;U++){let H=$Q.lodToRoughness(U,$);if(U>$-uq)Z.roughness.value=H,this._renderCube(J,U,this._integrationMaterial);else{let W=H>0?Math.log2(Q)+0.5*Math.log2(6/(NH*Math.pow(H,4)))+0.5:0;K.roughness.value=H,K.lodBias.value=W,this._renderCube(J,U,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=sq();let $=this._blurMaterial,K=$.uniforms,Z=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=Z.texture,this._renderCube(J,0,$),K.envMap.value=J.texture,this._renderCube(Z,0,$)}}function lU(J,Q,$){return new KQ(J,{minFilter:W8,generateMipmaps:Q,type:j9,colorSpace:j$,depthBuffer:$})}function n6(J,Q,$){return new q9({name:J,uniforms:Q,vertexShader:HJ.cube_vert,fragmentShader:$,side:K9,blending:B8,depthTest:!1,depthWrite:!1})}function cq(){return n6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${NH}u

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
	`)}function nq(){return n6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:GH}},`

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
	`)}function sq(){return n6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mq}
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
	`)}function cU(){return n6("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nU(){return n6("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iq(J){let Q=new WeakMap,$=new WeakMap,K=null;function Z(F,N=!1){if(F===null||F===void 0)return null;if(N)return H(F);return U(F)}function U(F){if(F&&F.isTexture){let N=F.mapping;if(N===I7||N===_7)if(Q.has(F)){let V=Q.get(F).texture;return W(V,F.mapping)}else{let V=F.image;if(V&&V.height>0){let M=new KQ(V.height);return M.fromEquirectangularTexture(J,F),Q.set(F,M),F.addEventListener("dispose",q),W(M.texture,F.mapping)}else return null}}return F}function H(F){if(F&&F.isTexture&&F.isPMREMTexture!==!0){let N=F.mapping,V=N===I7||N===_7,M=N===T6||N===Z6;if(V||M){let E=$.get(F),D=E!==void 0?E.texture.pmremVersion:0;if(F.isRenderTargetTexture&&F.pmremVersion!==D){if(K===null)K=new $Q(J);return E=V?K.fromEquirectangular(F,E):K.fromCubemap(F,E),E.texture.pmremVersion=F.pmremVersion,$.set(F,E),E.texture}else if(E!==void 0)return E.texture;else{let L=F.image;if(V&&L&&L.height>0||M&&L&&X(L)){if(K===null)K=new $Q(J);return E=V?K.fromEquirectangular(F):K.fromCubemap(F),E.texture.pmremVersion=F.pmremVersion,$.set(F,E),F.addEventListener("dispose",G),E.texture}else return null}}}return F}function W(F,N){if(N===I7)F.mapping=T6;else if(N===_7)F.mapping=Z6;return F}function X(F){let N=0,V=6;for(let M=0;M<V;M++)if(F[M]!==void 0)N++;return N===V}function q(F){let N=F.target;N.removeEventListener("dispose",q);let V=Q.get(N);if(V!==void 0)Q.delete(N),V.dispose()}function G(F){let N=F.target;N.removeEventListener("dispose",G);let V=$.get(N);if(V!==void 0)$.delete(N),V.dispose()}function Y(){if(Q=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:Y}}function oq(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z=J.getExtension(K);return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)k6("WebGLRenderer: "+K+" extension not supported.");return Z}}}function aq(J,Q,$,K){let Z={},U=new WeakMap,H=new FinalizationRegistry((V)=>delete Z[V]);function W(V){X(V.target)}function X(V){if(V.index!==null)Q.remove(V.index);for(let E in V.attributes)Q.remove(V.attributes[E]);V.removeEventListener("dispose",W),delete Z[V.id],H.unregister(V);let M=U.get(V);if(M)Q.remove(M),U.delete(V);if(K.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;$.memory.geometries--}function q(V,M){if(Z[M.id]!==void 0)return M;return M.addEventListener("dispose",W),Z[M.id]=new WeakRef(M),H.register(M,M.id,M),$.memory.geometries++,M}function G(V){let M=V.attributes;for(let E in M)Q.update(M[E],J.ARRAY_BUFFER)}function Y(V){let M=V.index,E=V.attributes.position,D=0;if(E===void 0)return;let L=M!==null?M.array.length:E.array.length/3-1,R=new(E.count>=65535?h7:b7)(Math.ceil(L/3)*6,1),B=R.array;if(M!==null){let O=M.array;D=M.version;for(let A=0,P=0;A<L;A+=3){let j=O[A+0],C=O[A+1],w=O[A+2];B[P++]=j,B[P++]=C,B[P++]=C,B[P++]=w,B[P++]=w,B[P++]=j}}else{D=E.version;for(let O=0,A=0;O<L;O+=3){let P=O+0,j=O+1,C=O+2;B[A++]=P,B[A++]=j,B[A++]=j,B[A++]=C,B[A++]=C,B[A++]=P}}R.version=D;let _=U.get(V);if(_)Q.remove(_);U.set(V,R)}function F(V){let M=U.get(V);if(M){let E=V.index;if(E!==null){if(M.version<E.version)Y(V)}}else Y(V);return U.get(V)}function N(){for(let V in Z){let M=Z[V].deref();if(M!==void 0)X(M)}}return{get:q,update:G,getWireframeAttribute:F,dispose:N}}function rq(J,Q,$){let K;function Z(Y){K=Y}let U,H;function W(Y){U=Y.type,H=Y.bytesPerElement}function X(Y,F){J.drawElements(K,F,U,Y*H),$.update(F,K,1)}function q(Y,F,N){if(N===0)return;J.drawElementsInstanced(K,F,U,Y*H,N),$.update(F,K,N)}function G(Y,F,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,F,0,U,Y,0,N);let M=0;for(let E=0;E<N;E++)M+=F[E];$.update(M,K,1)}this.setMode=Z,this.setIndex=W,this.render=X,this.renderInstances=q,this.renderMultiDraw=G}function tq(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(U,H,W){switch($.calls++,H){case J.TRIANGLES:$.triangles+=W*(U/3);break;case J.LINES:$.lines+=W*(U/2);break;case J.LINE_STRIP:$.lines+=W*(U-1);break;case J.LINE_LOOP:$.lines+=W*U;break;case J.POINTS:$.points+=W*U;break;default:l0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function eq(J,Q,$){let K=new WeakMap,Z=new hJ;function U(H,W,X){let q=H.morphTargetInfluences,G=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Y=G!==void 0?G.length:0,F=K.get(W);if(F===void 0||F.count!==Y){let P=function(){O.dispose(),K.delete(W),W.removeEventListener("dispose",P)};if(F!==void 0)F.texture.dispose();let N=W.morphAttributes.position!==void 0,V=W.morphAttributes.normal!==void 0,M=W.morphAttributes.color!==void 0,E=W.morphAttributes.position||[],D=W.morphAttributes.normal||[],L=W.morphAttributes.color||[],k=0;if(N===!0)k=1;if(V===!0)k=2;if(M===!0)k=3;let R=W.attributes.position.count*k,B=1;if(R>Q.maxTextureSize)B=Math.ceil(R/Q.maxTextureSize),R=Q.maxTextureSize;let _=new Float32Array(R*B*4*Y),O=new y7(_,R,B,Y);O.type=c9,O.needsUpdate=!0;let A=k*4;for(let j=0;j<Y;j++){let C=E[j],w=D[j],p=L[j],S=R*B*4*j;for(let d=0;d<C.count;d++){let s=d*A;if(N===!0)Z.fromBufferAttribute(C,d),_[S+s+0]=Z.x,_[S+s+1]=Z.y,_[S+s+2]=Z.z,_[S+s+3]=0;if(V===!0)Z.fromBufferAttribute(w,d),_[S+s+4]=Z.x,_[S+s+5]=Z.y,_[S+s+6]=Z.z,_[S+s+7]=0;if(M===!0)Z.fromBufferAttribute(p,d),_[S+s+8]=Z.x,_[S+s+9]=Z.y,_[S+s+10]=Z.z,_[S+s+11]=p.itemSize===4?Z.w:1}}F={count:Y,texture:O,size:new C0(R,B)},K.set(W,F),W.addEventListener("dispose",P)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let N=0;for(let M=0;M<q.length;M++)N+=q[M];let V=W.morphTargetsRelative?1:1-N;X.getUniforms().setValue(J,"morphTargetBaseInfluence",V),X.getUniforms().setValue(J,"morphTargetInfluences",q)}X.getUniforms().setValue(J,"morphTargetsTexture",F.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",F.size)}return{update:U}}function JF(J,Q,$,K,Z){let U=new WeakMap;function H(q){let G=Z.render.frame,Y=q.geometry,F=Q.get(q,Y);if(U.get(F)!==G)Q.update(F),U.set(F,G);if(q.isInstancedMesh){if(q.hasEventListener("dispose",X)===!1)q.addEventListener("dispose",X);if(U.get(q)!==G){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);U.set(q,G)}}if(q.isSkinnedMesh){let N=q.skeleton;if(U.get(N)!==G)N.update(),U.set(N,G)}return F}function W(){U=new WeakMap}function X(q){let G=q.target;if(G.removeEventListener("dispose",X),K.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:H,dispose:W}}var QF={[dQ]:"LINEAR_TONE_MAPPING",[lQ]:"REINHARD_TONE_MAPPING",[cQ]:"CINEON_TONE_MAPPING",[nQ]:"ACES_FILMIC_TONE_MAPPING",[iQ]:"AGX_TONE_MAPPING",[P6]:"NEUTRAL_TONE_MAPPING",[sQ]:"CUSTOM_TONE_MAPPING"};function $F(J,Q,$,K,Z,U){let H=new M9(Q,$,{type:J,depthBuffer:Z,stencilBuffer:U,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),W=null,X=null,q=null,G=new vJ;G.setAttribute("position",new $J([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new $J([0,2,0,0,2,0],2));let Y=new JK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),F=new m(G,Y),N=new r7(-1,1,1,-1,0,1),V=null,M=null,E=!1,D,L=null,k=[],R=!1;this.setSize=function(B,_){if(H.setSize(B,_),W!==null)W.setSize(B,_);if(X!==null)X.setSize(B,_);for(let O=0;O<k.length;O++){let A=k[O];if(A.setSize)A.setSize(B,_)}},this.setEffects=function(B){k=B,R=k.length>0&&k[0].isRenderPass===!0;let{width:_,height:O}=H;if(k.length>0&&W===null)W=new M9(_,O,{type:j9,depthBuffer:!1,stencilBuffer:!1}),X=new M9(_,O,{type:j9,depthBuffer:!1,stencilBuffer:!1});let A=Z===!0&&k.some((P)=>P.needsDepthTexture===!0);if(A!==(H.depthTexture!==null)){if(A===!0&&q===null){if(q=new Y8(_,O),U===!0)q.format=q8,q.type=_8}H.dispose(),H.depthTexture=A?q:null,H.resolveDepthBuffer=A,H.storeMultisampledDepthBuffer=A}for(let P=0;P<k.length;P++){let j=k[P];if(j.setSize)j.setSize(_,O);if(A&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(q)}},this.begin=function(B,_){if(E)return!1;if(B.toneMapping===w9&&k.length===0)return!1;if(L=_,_!==null){let{width:O,height:A}=_;if(H.width!==O||H.height!==A)this.setSize(O,A)}if(R===!1)B.setRenderTarget(H);return D=B.toneMapping,B.toneMapping=w9,!0},this.hasRenderPass=function(){return R},this.end=function(B,_){B.toneMapping=D,E=!0;let O=H,A=W;for(let P=0;P<k.length;P++){let j=k[P];if(j.enabled===!1)continue;if(j.render(B,A,O,_),j.needsSwap!==!1)O=A,A=A===W?X:W}if(V!==B.outputColorSpace||M!==B.toneMapping){if(V=B.outputColorSpace,M=B.toneMapping,Y.defines={},YJ.getTransfer(V)===SJ)Y.defines.SRGB_TRANSFER="";let P=QF[M];if(P)Y.defines[P]="";Y.needsUpdate=!0}Y.uniforms.tDiffuse.value=O.texture,B.setRenderTarget(L),B.render(F,N),L=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){if(H.dispose(),W!==null)W.dispose();if(X!==null)X.dispose();G.dispose(),Y.dispose()}}var OH=new uJ,EH=new Y8(1,1),DH=new u7(1),VH=new y7,RH=new m$,MH=new m7,sU=[],iU=[],oU=new Float32Array(16),aU=new Float32Array(9),rU=new Float32Array(4);function W6(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,U=sU[Z];if(U===void 0)U=new Float32Array(Z),sU[Z]=U;if(Q!==0){K.toArray(U,0);for(let H=1,W=0;H!==Q;++H)W+=$,J[H].toArray(U,W)}return U}function dJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function lJ(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function ZQ(J,Q){let $=iU[Q];if($===void 0)$=new Int32Array(Q),iU[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function KF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function ZF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(dJ($,Q))return;J.uniform2fv(this.addr,Q),lJ($,Q)}}function UF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(dJ($,Q))return;J.uniform3fv(this.addr,Q),lJ($,Q)}}function HF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(dJ($,Q))return;J.uniform4fv(this.addr,Q),lJ($,Q)}}function WF(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(dJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),lJ($,Q)}else{if(dJ($,K))return;rU.set(K),J.uniformMatrix2fv(this.addr,!1,rU),lJ($,K)}}function XF(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(dJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),lJ($,Q)}else{if(dJ($,K))return;aU.set(K),J.uniformMatrix3fv(this.addr,!1,aU),lJ($,K)}}function qF(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(dJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),lJ($,Q)}else{if(dJ($,K))return;oU.set(K),J.uniformMatrix4fv(this.addr,!1,oU),lJ($,K)}}function FF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function YF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(dJ($,Q))return;J.uniform2iv(this.addr,Q),lJ($,Q)}}function NF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(dJ($,Q))return;J.uniform3iv(this.addr,Q),lJ($,Q)}}function GF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(dJ($,Q))return;J.uniform4iv(this.addr,Q),lJ($,Q)}}function OF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function EF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(dJ($,Q))return;J.uniform2uiv(this.addr,Q),lJ($,Q)}}function DF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(dJ($,Q))return;J.uniform3uiv(this.addr,Q),lJ($,Q)}}function VF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(dJ($,Q))return;J.uniform4uiv(this.addr,Q),lJ($,Q)}}function UQ(J){if(J.version===0)J.compareFunction=b$,J.needsUpdate=!0;return J}function RF(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_2D_SHADOW)U=UQ(EH);else U=OH;$.setTexture2D(Q||U,Z)}function MF(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||RH,Z)}function LF(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_CUBE_SHADOW)U=UQ(DH);else U=MH;$.setTextureCube(Q||U,Z)}function kF(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||VH,Z)}function BF(J){switch(J){case 5126:return KF;case 35664:return ZF;case 35665:return UF;case 35666:return HF;case 35674:return WF;case 35675:return XF;case 35676:return qF;case 5124:case 35670:return FF;case 35667:case 35671:return YF;case 35668:case 35672:return NF;case 35669:case 35673:return GF;case 5125:return OF;case 36294:return EF;case 36295:return DF;case 36296:return VF;case 35678:case 36198:case 36298:case 36306:case 35682:return RF;case 35679:case 36299:case 36307:return MF;case 35680:case 36300:case 36308:case 36293:return LF;case 36289:case 36303:case 36311:case 36292:return kF}}function AF(J,Q){J.uniform1fv(this.addr,Q)}function IF(J,Q){let $=W6(Q,this.size,2);J.uniform2fv(this.addr,$)}function _F(J,Q){let $=W6(Q,this.size,3);J.uniform3fv(this.addr,$)}function zF(J,Q){let $=W6(Q,this.size,4);J.uniform4fv(this.addr,$)}function CF(J,Q){let $=W6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function PF(J,Q){let $=W6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function TF(J,Q){let $=W6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function SF(J,Q){J.uniform1iv(this.addr,Q)}function wF(J,Q){J.uniform2iv(this.addr,Q)}function jF(J,Q){J.uniform3iv(this.addr,Q)}function vF(J,Q){J.uniform4iv(this.addr,Q)}function yF(J,Q){J.uniform1uiv(this.addr,Q)}function fF(J,Q){J.uniform2uiv(this.addr,Q)}function bF(J,Q){J.uniform3uiv(this.addr,Q)}function hF(J,Q){J.uniform4uiv(this.addr,Q)}function xF(J,Q,$){let K=this.cache,Z=Q.length,U=ZQ($,Z);if(!dJ(K,U))J.uniform1iv(this.addr,U),lJ(K,U);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=UQ(EH);else H=OH;for(let W=0;W!==Z;++W)$.setTexture2D(Q[W]||H,U[W])}function gF(J,Q,$){let K=this.cache,Z=Q.length,U=ZQ($,Z);if(!dJ(K,U))J.uniform1iv(this.addr,U),lJ(K,U);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||RH,U[H])}function pF(J,Q,$){let K=this.cache,Z=Q.length,U=ZQ($,Z);if(!dJ(K,U))J.uniform1iv(this.addr,U),lJ(K,U);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=UQ(DH);else H=MH;for(let W=0;W!==Z;++W)$.setTextureCube(Q[W]||H,U[W])}function mF(J,Q,$){let K=this.cache,Z=Q.length,U=ZQ($,Z);if(!dJ(K,U))J.uniform1iv(this.addr,U),lJ(K,U);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||VH,U[H])}function uF(J){switch(J){case 5126:return AF;case 35664:return IF;case 35665:return _F;case 35666:return zF;case 35674:return CF;case 35675:return PF;case 35676:return TF;case 5124:case 35670:return SF;case 35667:case 35671:return wF;case 35668:case 35672:return jF;case 35669:case 35673:return vF;case 5125:return yF;case 36294:return fF;case 36295:return bF;case 36296:return hF;case 35678:case 36198:case 36298:case 36306:case 35682:return xF;case 35679:case 36299:case 36307:return gF;case 35680:case 36300:case 36308:case 36293:return pF;case 36289:case 36303:case 36311:case 36292:return mF}}class LH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=BF(Q.type)}}class kH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=uF(Q.type)}}class BH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,U=K.length;Z!==U;++Z){let H=K[Z];H.setValue(J,Q[H.id],$)}}}var VK=/(\w+)(\])?(\[|\.)?/g;function tU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function dF(J,Q,$){let K=J.name,Z=K.length;VK.lastIndex=0;while(!0){let U=VK.exec(K),H=VK.lastIndex,W=U[1],X=U[2]==="]",q=U[3];if(X)W=W|0;if(q===void 0||q==="["&&H+2===Z){tU($,q===void 0?new LH(W,J,Q):new kH(W,J,Q));break}else{let Y=$.map[W];if(Y===void 0)Y=new BH(W),tU($,Y);$=Y}}}class c6{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let U=0;U<$;++U){let H=J.getActiveUniform(Q,U),W=J.getUniformLocation(Q,H.name);dF(H,W,this)}let K=[],Z=[];for(let U of this.seq)if(U.type===J.SAMPLER_2D_SHADOW||U.type===J.SAMPLER_CUBE_SHADOW||U.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(U);else Z.push(U);if(K.length>0)this.seq=K.concat(Z)}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,U=Q.length;Z!==U;++Z){let H=Q[Z],W=$[H.id];if(W.needsUpdate!==!1)H.setValue(J,W.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let U=J[K];if(U.id in Q)$.push(U)}return $}}function eU(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var lF=37297,cF=0;function nF(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let H=Z;H<U;H++){let W=H+1;K.push(`${W===Q?">":" "} ${W}: ${$[H]}`)}return K.join(`
`)}var JH=new r0;function sF(J){YJ._getMatrix(JH,YJ.workingColorSpace,J);let Q=`mat3( ${JH.elements.map(($)=>$.toFixed(4))} )`;switch(YJ.getTransfer(J)){case v$:return[Q,"LinearTransferOETF"];case SJ:return[Q,"sRGBTransferOETF"];default:return d0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function QH(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),U=(J.getShaderInfoLog(Q)||"").trim();if(K&&U==="")return"";let H=/ERROR: 0:(\d+)/.exec(U);if(H){let W=parseInt(H[1]);return $.toUpperCase()+`

`+U+`

`+nF(J.getShaderSource(Q),W)}else return U}function iF(J,Q){let $=sF(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oF={[dQ]:"Linear",[lQ]:"Reinhard",[cQ]:"Cineon",[nQ]:"ACESFilmic",[iQ]:"AgX",[P6]:"Neutral",[sQ]:"Custom"};function aF(J,Q){let $=oF[Q];if($===void 0)return d0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var QQ=new y;function rF(){YJ.getLuminanceCoefficients(QQ);let J=QQ.x.toFixed(4),Q=QQ.y.toFixed(4),$=QQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function tF(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(l6).join(`
`)}function eF(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function JY(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let U=J.getActiveAttrib(Q,Z),H=U.name,W=1;if(U.type===J.FLOAT_MAT2)W=2;if(U.type===J.FLOAT_MAT3)W=3;if(U.type===J.FLOAT_MAT4)W=4;$[H]={type:U.type,location:J.getAttribLocation(Q,H),locationSize:W}}return $}function l6(J){return J!==""}function $H(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function KH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var QY=/^[ \t]*#include +<([\w\d./]+)>/gm;function MK(J){return J.replace(QY,$Y)}function $Y(J,Q){let $=HJ[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return MK($)}var KY=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ZH(J){return J.replace(KY,ZY)}function ZY(J,Q,$,K){let Z="";for(let U=parseInt(Q);U<parseInt($);U++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return Z}function UH(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var UY={[k8]:"SHADOWMAP_TYPE_PCF",[$6]:"SHADOWMAP_TYPE_VSM"};function HY(J){return UY[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var WY={[Z6]:"ENVMAP_MODE_REFRACTION"};function XY(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return WY[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qY={[qU]:"ENVMAP_BLENDING_MULTIPLY",[FU]:"ENVMAP_BLENDING_MIX",[YU]:"ENVMAP_BLENDING_ADD"};function FY(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return qY[J.combine]||"ENVMAP_BLENDING_NONE"}function YY(J,Q,$,K){let Z=J.getContext(),U=$.defines,H=$.vertexShader,W=$.fragmentShader,X=HY($),q=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=XY($),Y=FY($),F=tF($),N=eF(U),V=Z.createProgram(),M,E,D=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N].filter(l6).join(`
`),M.length>0)M+=`
`;if(E=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N].filter(l6).join(`
`),E.length>0)E+=`
`}else M=[UH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(l6).join(`
`),E=[UH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.envMap?"#define "+G:"",$.envMap?"#define "+Y:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==w9?"#define TONE_MAPPING":"",$.toneMapping!==w9?HJ.tonemapping_pars_fragment:"",$.toneMapping!==w9?aF("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",HJ.colorspace_pars_fragment,iF("linearToOutputTexel",$.outputColorSpace),rF(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(l6).join(`
`);if(H=MK(H),H=$H(H,$),H=KH(H,$),W=MK(W),W=$H(W,$),W=KH(W,$),H=ZH(H),W=ZH(W),$.isRawShaderMaterial!==!0)D=`#version 300 es
`,M=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,E=["#define varying in",$.glslVersion===h$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===h$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E;let L=D+M+H,k=D+E+W,R=eU(Z,Z.VERTEX_SHADER,L),B=eU(Z,Z.FRAGMENT_SHADER,k);if(Z.attachShader(V,R),Z.attachShader(V,B),$.index0AttributeName!==void 0)Z.bindAttribLocation(V,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(V,0,"position");Z.linkProgram(V);function _(j){if(J.debug.checkShaderErrors){let C=Z.getProgramInfoLog(V)||"",w=Z.getShaderInfoLog(R)||"",p=Z.getShaderInfoLog(B)||"",S=C.trim(),d=w.trim(),s=p.trim(),b=!0,n=!0;if(Z.getProgramParameter(V,Z.LINK_STATUS)===!1)if(b=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,V,R,B);else{let x=QH(Z,R,"vertex"),g=QH(Z,B,"fragment");l0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(V,Z.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+S+`
`+x+`
`+g)}else if(S!=="")d0("WebGLProgram: Program Info Log:",S);else if(d===""||s==="")n=!1;if(n)j.diagnostics={runnable:b,programLog:S,vertexShader:{log:d,prefix:M},fragmentShader:{log:s,prefix:E}}}Z.deleteShader(R),Z.deleteShader(B),O=new c6(Z,V),A=JY(Z,V)}let O;this.getUniforms=function(){if(O===void 0)_(this);return O};let A;this.getAttributes=function(){if(A===void 0)_(this);return A};let P=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=Z.getProgramParameter(V,lF);return P},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=cF++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=R,this.fragmentShader=B,this}var NY=0;class AH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new IH(J),Q.set(J,$);return $}}class IH{constructor(J){this.id=NY++,this.code=J,this.usedTimes=0}}function GY(J){return J===z8||J===w7||J===j7}function OY(J,Q,$,K,Z,U){let H=new v6,W=new AH,X=new Set,q=[],G=new Map,Y=K.logarithmicDepthBuffer,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function N(O){if(X.add(O),O===0)return"uv";return`uv${O}`}function V(O,A,P,j,C,w){let p=j.fog,S=C.geometry,d=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?j.environment:null,s=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,b=Q.get(O.envMap||d,s),n=F[O.type],x=K.precision;if(O.precision!==null){if(x=K.getMaxPrecision(O.precision),x!==O.precision)d0("WebGLProgram.getParameters:",O.precision,"not supported, using",x,"instead.")}let g=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,e=g!==void 0?g.length:0,q0=0;if(S.morphAttributes.position!==void 0)q0=1;if(S.morphAttributes.normal!==void 0)q0=2;if(S.morphAttributes.color!==void 0)q0=3;let a,r,U0,K0;if(n){let _0=f9[n];a=_0.vertexShader,r=_0.fragmentShader}else{a=O.vertexShader,r=O.fragmentShader;let _0=W.getVertexShaderStage(O),_J=W.getFragmentShaderStage(O);W.update(O,_0,_J),U0=_0.id,K0=_J.id}let X0=J.getRenderTarget(),J0=J.state.buffers.depth.getReversed(),H0=C.isInstancedMesh===!0,E0=C.isBatchedMesh===!0,k0=!!O.map,y0=!!O.matcap,x0=!!b,n0=x0&&b.isPMREMTexture===!0,u0=!!O.aoMap,a0=!!O.lightMap,RJ=!!O.bumpMap&&O.wireframe===!1,QJ=!!O.normalMap,GJ=!!O.displacementMap,WJ=!!O.emissiveMap,IJ=!!O.metalnessMap,xJ=!!O.roughnessMap,h=O.anisotropy>0,OJ=O.clearcoat>0,s0=O.diffuseRoughness>0,fJ=O.dispersion>0,V0=O.retroreflectivity>0,t0=O.iridescence>0,w0=O.sheen>0,p0=O.transmission>0,gJ=h&&!!O.anisotropyMap,T=OJ&&!!O.clearcoatMap,I=OJ&&!!O.clearcoatNormalMap,u=OJ&&!!O.clearcoatRoughnessMap,W0=s0&&!!O.diffuseRoughnessMap,Z0=t0&&!!O.iridescenceMap,F0=t0&&!!O.iridescenceThicknessMap,D0=w0&&!!O.sheenColorMap,i=w0&&!!O.sheenRoughnessMap,Q0=!!O.specularMap,O0=!!O.specularColorMap,v=!!O.specularIntensityMap,$0=p0&&!!O.transmissionMap,t=p0&&!!O.thicknessMap,Y0=!!O.gradientMap,G0=!!O.alphaMap,N0=O.alphaTest>0,b0=!!O.alphaHash,j0=!!O.extensions,I0=w9;if(O.toneMapped){if(X0===null||X0.isXRRenderTarget===!0)I0=J.toneMapping}let g0=n0?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ZJ={shaderID:n,shaderType:O.type,shaderName:O.name,vertexShader:a,fragmentShader:r,defines:O.defines,customVertexShaderID:U0,customFragmentShaderID:K0,isRawShaderMaterial:O.isRawShaderMaterial===!0,glslVersion:O.glslVersion,precision:x,batching:E0,batchingColor:E0&&C._colorsTexture!==null,instancing:H0,instancingColor:H0&&C.instanceColor!==null,instancingMorph:H0&&C.morphTexture!==null,outputColorSpace:X0===null?J.outputColorSpace:X0.isXRRenderTarget===!0?X0.texture.colorSpace:YJ.workingColorSpace,alphaToCoverage:!!O.alphaToCoverage,map:k0,matcap:y0,envMap:x0,envMapMode:x0&&b.mapping,envMapPMREM:n0,envMapMaxLod:n0?g0.length-1:null,envMapSize:n0?g0[0].width:null,aoMap:u0,lightMap:a0,bumpMap:RJ,normalMap:QJ,displacementMap:GJ,emissiveMap:WJ,normalMapObjectSpace:QJ&&O.normalMapType===kU,normalMapTangentSpace:QJ&&O.normalMapType===w$,packedNormalMap:QJ&&O.normalMapType===w$&&GY(O.normalMap.format),metalnessMap:IJ,roughnessMap:xJ,anisotropy:h,anisotropyMap:gJ,clearcoat:OJ,clearcoatMap:T,clearcoatNormalMap:I,clearcoatRoughnessMap:u,diffuseRoughness:s0,diffuseRoughnessMap:W0,dispersion:fJ,retroreflection:V0,iridescence:t0,iridescenceMap:Z0,iridescenceThicknessMap:F0,sheen:w0,sheenColorMap:D0,sheenRoughnessMap:i,specularMap:Q0,specularColorMap:O0,specularIntensityMap:v,transmission:p0,transmissionMap:$0,thicknessMap:t,gradientMap:Y0,opaque:O.transparent===!1&&O.blending===H8&&O.alphaToCoverage===!1,alphaMap:G0,alphaTest:N0,alphaHash:b0,combine:O.combine,mapUv:k0&&N(O.map.channel),aoMapUv:u0&&N(O.aoMap.channel),lightMapUv:a0&&N(O.lightMap.channel),bumpMapUv:RJ&&N(O.bumpMap.channel),normalMapUv:QJ&&N(O.normalMap.channel),displacementMapUv:GJ&&N(O.displacementMap.channel),emissiveMapUv:WJ&&N(O.emissiveMap.channel),metalnessMapUv:IJ&&N(O.metalnessMap.channel),roughnessMapUv:xJ&&N(O.roughnessMap.channel),anisotropyMapUv:gJ&&N(O.anisotropyMap.channel),clearcoatMapUv:T&&N(O.clearcoatMap.channel),clearcoatNormalMapUv:I&&N(O.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:u&&N(O.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W0&&N(O.diffuseRoughnessMap.channel),iridescenceMapUv:Z0&&N(O.iridescenceMap.channel),iridescenceThicknessMapUv:F0&&N(O.iridescenceThicknessMap.channel),sheenColorMapUv:D0&&N(O.sheenColorMap.channel),sheenRoughnessMapUv:i&&N(O.sheenRoughnessMap.channel),specularMapUv:Q0&&N(O.specularMap.channel),specularColorMapUv:O0&&N(O.specularColorMap.channel),specularIntensityMapUv:v&&N(O.specularIntensityMap.channel),transmissionMapUv:$0&&N(O.transmissionMap.channel),thicknessMapUv:t&&N(O.thicknessMap.channel),alphaMapUv:G0&&N(O.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(QJ||h),vertexNormals:!!S.attributes.normal,vertexColors:O.vertexColors,vertexAlphas:O.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!S.attributes.uv&&(k0||G0),fog:!!p,useFog:O.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:O.wireframe===!1&&(O.flatShading===!0||S.attributes.normal===void 0&&QJ===!1&&(O.isMeshLambertMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isMeshPhysicalMaterial)),sizeAttenuation:O.sizeAttenuation===!0,logarithmicDepthBuffer:Y,reversedDepthBuffer:J0,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:e,morphTextureStride:q0,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:w.filter((_0)=>_0.texture!==null).length,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:O.dithering,shadowMapEnabled:J.shadowMap.enabled&&P.length>0,shadowMapType:J.shadowMap.type,toneMapping:I0,decodeVideoTexture:k0&&O.map.isVideoTexture===!0&&YJ.getTransfer(O.map.colorSpace)===SJ,decodeVideoTextureEmissive:WJ&&O.emissiveMap.isVideoTexture===!0&&YJ.getTransfer(O.emissiveMap.colorSpace)===SJ,premultipliedAlpha:O.premultipliedAlpha,doubleSided:O.side===zJ,flipSided:O.side===K9,useDepthPacking:O.depthPacking>=0,depthPacking:O.depthPacking||0,index0AttributeName:O.index0AttributeName,extensionClipCullDistance:j0&&O.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j0&&O.extensions.multiDraw===!0||E0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:O.customProgramCacheKey()};return ZJ.vertexUv1s=X.has(1),ZJ.vertexUv2s=X.has(2),ZJ.vertexUv3s=X.has(3),X.clear(),ZJ}function M(O){let A=[];if(O.shaderID)A.push(O.shaderID);else A.push(O.customVertexShaderID),A.push(O.customFragmentShaderID);if(O.defines!==void 0)for(let P in O.defines)A.push(P),A.push(O.defines[P]);if(O.isRawShaderMaterial===!1)E(A,O),D(A,O),A.push(J.outputColorSpace);return A.push(O.customProgramCacheKey),A.join()}function E(O,A){O.push(A.precision),O.push(A.outputColorSpace),O.push(A.envMapMode),O.push(A.envMapPMREM),O.push(A.envMapMaxLod),O.push(A.envMapSize),O.push(A.mapUv),O.push(A.alphaMapUv),O.push(A.lightMapUv),O.push(A.aoMapUv),O.push(A.bumpMapUv),O.push(A.normalMapUv),O.push(A.displacementMapUv),O.push(A.emissiveMapUv),O.push(A.metalnessMapUv),O.push(A.roughnessMapUv),O.push(A.anisotropyMapUv),O.push(A.clearcoatMapUv),O.push(A.clearcoatNormalMapUv),O.push(A.clearcoatRoughnessMapUv),O.push(A.diffuseRoughnessMapUv),O.push(A.iridescenceMapUv),O.push(A.iridescenceThicknessMapUv),O.push(A.sheenColorMapUv),O.push(A.sheenRoughnessMapUv),O.push(A.specularMapUv),O.push(A.specularColorMapUv),O.push(A.specularIntensityMapUv),O.push(A.transmissionMapUv),O.push(A.thicknessMapUv),O.push(A.combine),O.push(A.fogExp2),O.push(A.sizeAttenuation),O.push(A.morphTargetsCount),O.push(A.numSunLights),O.push(A.numDirLights),O.push(A.numPointLights),O.push(A.numSpotLights),O.push(A.numSpotLightMaps),O.push(A.numHemiLights),O.push(A.numRectAreaLights),O.push(A.numSunLightShadows),O.push(A.numDirLightShadows),O.push(A.numPointLightShadows),O.push(A.numSpotLightShadows),O.push(A.numSpotLightShadowsWithMaps),O.push(A.numLightProbes),O.push(A.numLightProbeGrids),O.push(A.shadowMapType),O.push(A.toneMapping),O.push(A.numClippingPlanes),O.push(A.numClipIntersection),O.push(A.depthPacking)}function D(O,A){if(H.disableAll(),A.instancing)H.enable(0);if(A.instancingColor)H.enable(1);if(A.instancingMorph)H.enable(2);if(A.matcap)H.enable(3);if(A.envMap)H.enable(4);if(A.normalMapObjectSpace)H.enable(5);if(A.normalMapTangentSpace)H.enable(6);if(A.clearcoat)H.enable(7);if(A.iridescence)H.enable(8);if(A.alphaTest)H.enable(9);if(A.vertexColors)H.enable(10);if(A.vertexAlphas)H.enable(11);if(A.vertexUv1s)H.enable(12);if(A.vertexUv2s)H.enable(13);if(A.vertexUv3s)H.enable(14);if(A.vertexTangents)H.enable(15);if(A.anisotropy)H.enable(16);if(A.alphaHash)H.enable(17);if(A.batching)H.enable(18);if(A.dispersion)H.enable(19);if(A.retroreflection)H.enable(24);if(A.diffuseRoughness)H.enable(25);if(A.batchingColor)H.enable(20);if(A.gradientMap)H.enable(21);if(A.packedNormalMap)H.enable(22);if(A.vertexNormals)H.enable(23);if(O.push(H.mask),H.disableAll(),A.fog)H.enable(0);if(A.useFog)H.enable(1);if(A.flatShading)H.enable(2);if(A.logarithmicDepthBuffer)H.enable(3);if(A.reversedDepthBuffer)H.enable(4);if(A.skinning)H.enable(5);if(A.morphTargets)H.enable(6);if(A.morphNormals)H.enable(7);if(A.morphColors)H.enable(8);if(A.premultipliedAlpha)H.enable(9);if(A.shadowMapEnabled)H.enable(10);if(A.doubleSided)H.enable(11);if(A.flipSided)H.enable(12);if(A.useDepthPacking)H.enable(13);if(A.dithering)H.enable(14);if(A.transmission)H.enable(15);if(A.sheen)H.enable(16);if(A.opaque)H.enable(17);if(A.pointsUvs)H.enable(18);if(A.decodeVideoTexture)H.enable(19);if(A.decodeVideoTextureEmissive)H.enable(20);if(A.alphaToCoverage)H.enable(21);if(A.numLightProbeGrids>0)H.enable(22);if(A.hasPositionAttribute)H.enable(23);O.push(H.mask)}function L(O){let A=F[O.type],P;if(A){let j=f9[A];P=bU.clone(j.uniforms)}else P=O.uniforms;return P}function k(O,A){let P=G.get(A);if(P!==void 0)++P.usedTimes;else P=new YY(J,A,O,Z),q.push(P),G.set(A,P);return P}function R(O){if(--O.usedTimes===0){let A=q.indexOf(O);q[A]=q[q.length-1],q.pop(),G.delete(O.cacheKey),O.destroy()}}function B(O){W.remove(O)}function _(){W.dispose()}return{getParameters:V,getProgramCacheKey:M,getUniforms:L,acquireProgram:k,releaseProgram:R,releaseShaderCache:B,programs:q,dispose:_}}function EY(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let W=J.get(H);if(W===void 0)W={},J.set(H,W);return W}function K(H){J.delete(H)}function Z(H,W,X){J.get(H)[W]=X}function U(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:U}}function DY(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function HH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function WH(){let J=[],Q=0,$=[],K=[],Z=[];function U(){Q=0,$.length=0,K.length=0,Z.length=0}function H(F){let N=0;if(F.isInstancedMesh)N+=2;if(F.isSkinnedMesh)N+=1;return N}function W(F,N,V,M,E,D){let L=J[Q];if(L===void 0)L={id:F.id,object:F,geometry:N,material:V,materialVariant:H(F),groupOrder:M,renderOrder:F.renderOrder,z:E,group:D},J[Q]=L;else L.id=F.id,L.object=F,L.geometry=N,L.material=V,L.materialVariant=H(F),L.groupOrder=M,L.renderOrder=F.renderOrder,L.z=E,L.group=D;return Q++,L}function X(F,N,V,M,E,D,L){if(L.reversedDepth===!0)E=-E;let k=W(F,N,V,M,E,D);if(V.transmission>0)K.push(k);else if(V.transparent===!0)Z.push(k);else $.push(k)}function q(F,N,V,M,E,D){let L=W(F,N,V,M,E,D);if(V.transmission>0)K.unshift(L);else if(V.transparent===!0)Z.unshift(L);else $.unshift(L)}function G(F,N){if($.length>1)$.sort(F||DY);if(K.length>1)K.sort(N||HH);if(Z.length>1)Z.sort(N||HH)}function Y(){for(let F=Q,N=J.length;F<N;F++){let V=J[F];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:U,push:X,unshift:q,finish:Y,sort:G}}function VY(){let J=new WeakMap;function Q(K,Z){let U=J.get(K),H;if(U===void 0)H=new WH,J.set(K,[H]);else if(Z>=U.length)H=new WH,U.push(H);else H=U[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function RY(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new y,color:new B0};break;case"SpotLight":$={position:new y,direction:new y,color:new B0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new y,color:new B0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new y,skyColor:new B0,groundColor:new B0};break;case"RectAreaLight":$={color:new B0,position:new y,halfWidth:new y,halfHeight:new y};break}return J[Q.id]=$,$}}}function MY(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var LY=0;function kY(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function BY(J){let Q=new RY,$=MY(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)K.probe.push(new y);let Z=new y,U=new DJ,H=new DJ;function W(q){let G=0,Y=0,F=0;for(let w=0;w<9;w++)K.probe[w].set(0,0,0);let N=0,V=0,M=0,E=0,D=0,L=0,k=0,R=0,B=0,_=0,O=0,A=0,P=0,j=0;q.sort(kY);for(let w=0,p=q.length;w<p;w++){let S=q[w],d=S.color,s=S.intensity,b=S.distance,n=null;if(S.shadow&&S.shadow.map)if(S.shadow.map.texture.format===z8)n=S.shadow.map.texture;else n=S.shadow.map.depthTexture||S.shadow.map.texture;if(S.isAmbientLight)G+=d.r*s,Y+=d.g*s,F+=d.b*s;else if(S.isLightProbe){for(let x=0;x<9;x++)K.probe[x].addScaledVector(S.sh.coefficients[x],s);j++}else if(S.isSunLight){let x=Q.get(S);if(x.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let g=S.shadow,e=$.get(S);e.shadowIntensity=g.intensity,e.shadowBias=g.bias,e.shadowNormalBias=g.normalBias,e.shadowRadius=g.radius,e.shadowMapSize.copy(g.mapSize).multiply(g.getFrameExtents()),K.sunShadow[V]=e,K.sunShadowMap[V]=n;let q0=g.getViewportCount();for(let a=0;a<q0;a++)K.sunShadowMatrix[M+a]=g.getMatrix(a),K.sunShadowCascade[M+a]=g._cascadeData[a];M+=q0,V++}K.sun[N]=x,N++}else if(S.isDirectionalLight){let x=Q.get(S);if(x.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let g=S.shadow,e=$.get(S);e.shadowIntensity=g.intensity,e.shadowBias=g.bias,e.shadowNormalBias=g.normalBias,e.shadowRadius=g.radius,e.shadowMapSize=g.mapSize,K.directionalShadow[E]=e,K.directionalShadowMap[E]=n,K.directionalShadowMatrix[E]=S.shadow.matrix,B++}K.directional[E]=x,E++}else if(S.isSpotLight){let x=Q.get(S);x.position.setFromMatrixPosition(S.matrixWorld),x.color.copy(d).multiplyScalar(s),x.distance=b,x.coneCos=Math.cos(S.angle),x.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),x.decay=S.decay,K.spot[L]=x;let g=S.shadow;if(S.map){if(K.spotLightMap[A]=S.map,A++,g.updateMatrices(S),S.castShadow)P++}if(K.spotLightMatrix[L]=g.matrix,S.castShadow){let e=$.get(S);e.shadowIntensity=g.intensity,e.shadowBias=g.bias,e.shadowNormalBias=g.normalBias,e.shadowRadius=g.radius,e.shadowMapSize=g.mapSize,K.spotShadow[L]=e,K.spotShadowMap[L]=n,O++}L++}else if(S.isRectAreaLight){let x=Q.get(S);x.color.copy(d).multiplyScalar(s),x.halfWidth.set(S.width*0.5,0,0),x.halfHeight.set(0,S.height*0.5,0),K.rectArea[k]=x,k++}else if(S.isPointLight){let x=Q.get(S);if(x.color.copy(S.color).multiplyScalar(S.intensity),x.distance=S.distance,x.decay=S.decay,S.castShadow){let g=S.shadow,e=$.get(S);e.shadowIntensity=g.intensity,e.shadowBias=g.bias,e.shadowNormalBias=g.normalBias,e.shadowRadius=g.radius,e.shadowMapSize=g.mapSize,e.shadowCameraNear=g.camera.near,e.shadowCameraFar=g.camera.far,K.pointShadow[D]=e,K.pointShadowMap[D]=n,K.pointShadowMatrix[D]=S.shadow.matrix,_++}K.point[D]=x,D++}else if(S.isHemisphereLight){let x=Q.get(S);x.skyColor.copy(S.color).multiplyScalar(s),x.groundColor.copy(S.groundColor).multiplyScalar(s),K.hemi[R]=x,R++}}if(k>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=A0.LTC_FLOAT_1,K.rectAreaLTC2=A0.LTC_FLOAT_2;else K.rectAreaLTC1=A0.LTC_HALF_1,K.rectAreaLTC2=A0.LTC_HALF_2;K.ambient[0]=G,K.ambient[1]=Y,K.ambient[2]=F;let C=K.hash;if(C.sunLength!==N||C.directionalLength!==E||C.pointLength!==D||C.spotLength!==L||C.rectAreaLength!==k||C.hemiLength!==R||C.numSunShadows!==V||C.numDirectionalShadows!==B||C.numPointShadows!==_||C.numSpotShadows!==O||C.numSpotMaps!==A||C.numLightProbes!==j)K.sun.length=N,K.directional.length=E,K.spot.length=L,K.rectArea.length=k,K.point.length=D,K.hemi.length=R,K.sunShadow.length=V,K.sunShadowMap.length=V,K.sunShadowMatrix.length=M,K.sunShadowCascade.length=M,K.directionalShadow.length=B,K.directionalShadowMap.length=B,K.directionalShadowMatrix.length=B,K.pointShadow.length=_,K.pointShadowMap.length=_,K.pointShadowMatrix.length=_,K.spotShadow.length=O,K.spotShadowMap.length=O,K.spotLightMatrix.length=O+A-P,K.spotLightMap.length=A,K.numSpotLightShadowsWithMaps=P,K.numLightProbes=j,C.sunLength=N,C.directionalLength=E,C.pointLength=D,C.spotLength=L,C.rectAreaLength=k,C.hemiLength=R,C.numSunShadows=V,C.numDirectionalShadows=B,C.numPointShadows=_,C.numSpotShadows=O,C.numSpotMaps=A,C.numLightProbes=j,K.version=LY++}function X(q,G){let Y=0,F=0,N=0,V=0,M=0,E=0,D=G.matrixWorldInverse;for(let L=0,k=q.length;L<k;L++){let R=q[L];if(R.isSunLight){let B=K.sun[Y];B.direction.setFromMatrixPosition(R.matrixWorld),B.direction.transformDirection(D),Y++}else if(R.isDirectionalLight){let B=K.directional[F];B.direction.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(R.target.matrixWorld),B.direction.sub(Z),B.direction.transformDirection(D),F++}else if(R.isSpotLight){let B=K.spot[V];B.position.setFromMatrixPosition(R.matrixWorld),B.position.applyMatrix4(D),B.direction.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(R.target.matrixWorld),B.direction.sub(Z),B.direction.transformDirection(D),V++}else if(R.isRectAreaLight){let B=K.rectArea[M];B.position.setFromMatrixPosition(R.matrixWorld),B.position.applyMatrix4(D),H.identity(),U.copy(R.matrixWorld),U.premultiply(D),H.extractRotation(U),B.halfWidth.set(R.width*0.5,0,0),B.halfHeight.set(0,R.height*0.5,0),B.halfWidth.applyMatrix4(H),B.halfHeight.applyMatrix4(H),M++}else if(R.isPointLight){let B=K.point[N];B.position.setFromMatrixPosition(R.matrixWorld),B.position.applyMatrix4(D),N++}else if(R.isHemisphereLight){let B=K.hemi[E];B.direction.setFromMatrixPosition(R.matrixWorld),B.direction.transformDirection(D),E++}}}return{setup:W,setupView:X,state:K}}function XH(J){let Q=new BY(J),$=[],K=[],Z=[];function U(Y){G.camera=Y,$.length=0,K.length=0,Z.length=0}function H(Y){if(Y.isLightProbeGrid)Z.push(Y);else $.push(Y)}function W(Y){K.push(Y)}function X(){Q.setup($),Z.sort((Y,F)=>Y.priority-F.priority||Y.id-F.id)}function q(Y){Q.setupView($,Y)}let G={lightsArray:$,shadowsArray:K,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:U,state:G,setupLights:X,setupLightsView:q,pushLight:H,pushShadow:W}}function AY(J){let Q=new WeakMap;function $(Z,U=0){let H=Q.get(Z),W;if(H===void 0)W=new XH(J),Q.set(Z,[W]);else if(U>=H.length)W=new XH(J),H.push(W);else W=H[U];return W}function K(){Q=new WeakMap}return{get:$,dispose:K}}var IY=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_Y=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zY=[new y(1,0,0),new y(-1,0,0),new y(0,1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1)],CY=[new y(0,-1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1),new y(0,-1,0),new y(0,-1,0)],qH=new DJ,d6=new y,RK=new y;function PY(J,Q,$){let K=new L8,Z=new C0,U=new C0,H=new hJ,W=new QK,X=new $K,q={},G=$.maxTextureSize,Y={[U8]:K9,[K9]:U8,[zJ]:zJ},F=new q9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new C0},radius:{value:4}},vertexShader:IY,fragmentShader:_Y}),N=F.clone();N.defines.HORIZONTAL_PASS=1;let V=new vJ;V.setAttribute("position",new jJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new m(V,F),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=k8;let D=this.type;this.render=function(_,O,A){if(E.enabled===!1)return;if(E.autoUpdate===!1&&E.needsUpdate===!1)return;if(_.length===0)return;if(this.type===fZ)d0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=k8;let P=J.getRenderTarget(),j=J.getActiveCubeFace(),C=J.getActiveMipmapLevel(),w=J.state;if(w.setBlending(B8),w.buffers.depth.getReversed()===!0)w.buffers.color.setClear(0,0,0,0);else w.buffers.color.setClear(1,1,1,1);w.buffers.depth.setTest(!0),w.setScissorTest(!1);let p=D!==this.type;if(p)O.traverse(function(S){if(S.material)if(Array.isArray(S.material))S.material.forEach((d)=>d.needsUpdate=!0);else S.material.needsUpdate=!0});for(let S=0,d=_.length;S<d;S++){let s=_[S],b=s.shadow;if(b===void 0){d0("WebGLShadowMap:",s,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;Z.copy(b.mapSize);let n=b.getFrameExtents();if(Z.multiply(n),U.copy(b.mapSize),Z.x>G||Z.y>G){if(Z.x>G)U.x=Math.floor(G/n.x),Z.x=U.x*n.x,b.mapSize.x=U.x;if(Z.y>G)U.y=Math.floor(G/n.y),Z.y=U.y*n.y,b.mapSize.y=U.y}let x=J.state.buffers.depth.getReversed();if(b.camera._reversedDepth=x,b.map===null||p===!0){if(b.map!==null){if(b.map.depthTexture!==null)b.map.depthTexture.dispose(),b.map.depthTexture=null;b.map.dispose()}if(this.type===$6){if(s.isPointLight){d0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new M9(Z.x,Z.y,{format:z8,type:j9,minFilter:R9,magFilter:R9,generateMipmaps:!1}),b.map.texture.name=s.name+".shadowMap",b.map.depthTexture=new Y8(Z.x,Z.y,c9),b.map.depthTexture.name=s.name+".shadowMapDepth",b.map.depthTexture.format=U6,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=i0,b.map.depthTexture.magFilter=i0}else{if(s.isPointLight)b.map=new KQ(Z.x),b.map.depthTexture=new u7(Z.x,X8);else b.map=new M9(Z.x,Z.y),b.map.depthTexture=new Y8(Z.x,Z.y,X8);if(b.map.depthTexture.name=s.name+".shadowMap",b.map.depthTexture.format=U6,this.type===k8)b.map.depthTexture.compareFunction=x?f$:y$,b.map.depthTexture.minFilter=R9,b.map.depthTexture.magFilter=R9;else b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=i0,b.map.depthTexture.magFilter=i0}b.camera.updateProjectionMatrix()}if(b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==Z.x||b.map.height!==Z.y))b.map.setSize(Z.x,Z.y);let g=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();if(s.isPointLight!==!0)b.updateMatrices(s,A);let e=(b.camera.layers.mask&4294967294)!==0?b.camera.layers:A.layers;for(let q0=0;q0<g;q0++){let a=b.getCamera(q0);if(s.isPointLight){let{camera:r,matrix:U0}=b,K0=s.distance||r.far;if(K0!==r.far)r.far=K0,r.updateProjectionMatrix();d6.setFromMatrixPosition(s.matrixWorld),r.position.copy(d6),RK.copy(r.position),RK.add(zY[q0]),r.up.copy(CY[q0]),r.lookAt(RK),r.updateMatrixWorld(),U0.makeTranslation(-d6.x,-d6.y,-d6.z),qH.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),b._frustum.setFromProjectionMatrix(qH,r.coordinateSystem,r.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)J.setRenderTarget(b.map,q0),J.clear();else{if(q0===0)J.setRenderTarget(b.map),J.clear();let r=b.getViewport(q0);H.set(U.x*r.x,U.y*r.y,U.x*r.z,U.y*r.w),w.viewport(H)}K=b.getFrustum(q0),R(O,A,a,s,e,this.type)}if(b.isPointLightShadow!==!0&&this.type===$6)L(b,A);b.needsUpdate=!1}D=this.type,E.needsUpdate=!1,J.setRenderTarget(P,j,C)};function L(_,O){let A=Q.update(M);if(F.defines.VSM_SAMPLES!==_.blurSamples)F.defines.VSM_SAMPLES=_.blurSamples,N.defines.VSM_SAMPLES=_.blurSamples,F.needsUpdate=!0,N.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new M9(Z.x,Z.y,{format:z8,type:j9});else if(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)_.mapPass.setSize(_.map.width,_.map.height);F.uniforms.shadow_pass.value=_.map.depthTexture,F.uniforms.resolution.value.set(_.map.width,_.map.height),F.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(O,null,A,F,M,null),N.uniforms.shadow_pass.value=_.mapPass.texture,N.uniforms.resolution.value.set(_.map.width,_.map.height),N.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(O,null,A,N,M,null)}function k(_,O,A,P){let j=null,C=A.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)j=C;else if(j=A.isPointLight===!0?X:W,J.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let w=j.uuid,p=O.uuid,S=q[w];if(S===void 0)S={},q[w]=S;let d=S[p];if(d===void 0)d=j.clone(),S[p]=d,O.addEventListener("dispose",B);j=d}if(j.visible=O.visible,j.wireframe=O.wireframe,P===$6)j.side=O.shadowSide!==null?O.shadowSide:O.side;else j.side=O.shadowSide!==null?O.shadowSide:Y[O.side];if(j.alphaMap=O.alphaMap,j.alphaTest=O.alphaToCoverage===!0?0.5:O.alphaTest,j.map=O.map,j.clipShadows=O.clipShadows,j.clippingPlanes=O.clippingPlanes,j.clipIntersection=O.clipIntersection,j.displacementMap=O.displacementMap,j.displacementScale=O.displacementScale,j.displacementBias=O.displacementBias,j.wireframeLinewidth=O.wireframeLinewidth,j.linewidth=O.linewidth,A.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let w=J.properties.get(j);w.light=A}return j}function R(_,O,A,P,j,C){if(_.visible===!1)return;if(_.layers.test(j)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&C===$6)&&(!_.frustumCulled||_.intersectsFrustum(K))){_.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,_.matrixWorld);let S=Q.update(_),d=_.material;if(Array.isArray(d)){let s=S.groups;for(let b=0,n=s.length;b<n;b++){let x=s[b],g=d[x.materialIndex];if(g&&g.visible){let e=k(_,g,P,C);_.onBeforeShadow(J,_,O,A,S,e,x),J.renderBufferDirect(A,null,S,e,_,x),_.onAfterShadow(J,_,O,A,S,e,x)}}}else if(d.visible){let s=k(_,d,P,C);_.onBeforeShadow(J,_,O,A,S,s,null),J.renderBufferDirect(A,null,S,s,_,null),_.onAfterShadow(J,_,O,A,S,s,null)}}}let p=_.children;for(let S=0,d=p.length;S<d;S++)R(p[S],O,A,P,j,C)}function B(_){_.target.removeEventListener("dispose",B);for(let A in q){let P=q[A],j=_.target.uuid;if(j in P)P[j].dispose(),delete P[j]}}}function TY(J,Q){function $(){let v=!1,$0=new hJ,t=null,Y0=new hJ(0,0,0,0);return{setMask:function(G0){if(t!==G0&&!v)J.colorMask(G0,G0,G0,G0),t=G0},setLocked:function(G0){v=G0},setClear:function(G0,N0,b0,j0,I0){if(I0===!0)G0*=j0,N0*=j0,b0*=j0;if($0.set(G0,N0,b0,j0),Y0.equals($0)===!1)J.clearColor(G0,N0,b0,j0),Y0.copy($0)},reset:function(){v=!1,t=null,Y0.set(-1,0,0,0)}}}function K(){let v=!1,$0=!1,t=null,Y0=null,G0=null;return{setReversed:function(N0){if($0!==N0){let b0=Q.get("EXT_clip_control");if(N0)b0.clipControlEXT(b0.LOWER_LEFT_EXT,b0.ZERO_TO_ONE_EXT);else b0.clipControlEXT(b0.LOWER_LEFT_EXT,b0.NEGATIVE_ONE_TO_ONE_EXT);$0=N0;let j0=G0;G0=null,this.setClear(j0)}},getReversed:function(){return $0},setTest:function(N0){if(N0)J0(J.DEPTH_TEST);else H0(J.DEPTH_TEST)},setMask:function(N0){if(t!==N0&&!v)J.depthMask(N0),t=N0},setFunc:function(N0){if($0)N0=SU[N0];if(Y0!==N0){switch(N0){case $U:J.depthFunc(J.NEVER);break;case KU:J.depthFunc(J.ALWAYS);break;case ZU:J.depthFunc(J.LESS);break;case C6:J.depthFunc(J.LEQUAL);break;case UU:J.depthFunc(J.EQUAL);break;case HU:J.depthFunc(J.GEQUAL);break;case WU:J.depthFunc(J.GREATER);break;case XU:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Y0=N0}},setLocked:function(N0){v=N0},setClear:function(N0){if(G0!==N0){if(G0=N0,$0)N0=1-N0;J.clearDepth(N0)}},reset:function(){v=!1,t=null,Y0=null,G0=null,$0=!1}}}function Z(){let v=!1,$0=null,t=null,Y0=null,G0=null,N0=null,b0=null,j0=null,I0=null;return{setTest:function(g0){if(!v)if(g0)J0(J.STENCIL_TEST);else H0(J.STENCIL_TEST)},setMask:function(g0){if($0!==g0&&!v)J.stencilMask(g0),$0=g0},setFunc:function(g0,ZJ,_0){if(t!==g0||Y0!==ZJ||G0!==_0)J.stencilFunc(g0,ZJ,_0),t=g0,Y0=ZJ,G0=_0},setOp:function(g0,ZJ,_0){if(N0!==g0||b0!==ZJ||j0!==_0)J.stencilOp(g0,ZJ,_0),N0=g0,b0=ZJ,j0=_0},setLocked:function(g0){v=g0},setClear:function(g0){if(I0!==g0)J.clearStencil(g0),I0=g0},reset:function(){v=!1,$0=null,t=null,Y0=null,G0=null,N0=null,b0=null,j0=null,I0=null}}}let U=new $,H=new K,W=new Z,X={},q=new WeakMap,G={},Y={},F={},N=new WeakMap,V=[],M=null,E=!1,D=null,L=null,k=null,R=null,B=null,_=null,O=null,A=new B0(0,0,0),P=0,j=!1,C=null,w=null,p=null,S=null,d=null,s=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,n=0,x=J.getParameter(J.VERSION);if(x.indexOf("WebGL")!==-1)n=parseFloat(/^WebGL (\d)/.exec(x)[1]),b=n>=1;else if(x.indexOf("OpenGL ES")!==-1)n=parseFloat(/^OpenGL ES (\d)/.exec(x)[1]),b=n>=2;let g=null,e={},q0=J.getParameter(J.SCISSOR_BOX),a=J.getParameter(J.VIEWPORT),r=new hJ().fromArray(q0),U0=new hJ().fromArray(a);function K0(v,$0,t,Y0){let G0=new Uint8Array(4),N0=J.createTexture();J.bindTexture(v,N0),J.texParameteri(v,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(v,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let b0=0;b0<t;b0++)if(v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texImage3D($0,0,J.RGBA,1,1,Y0,0,J.RGBA,J.UNSIGNED_BYTE,G0);else J.texImage2D($0+b0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,G0);return N0}let X0={};X0[J.TEXTURE_2D]=K0(J.TEXTURE_2D,J.TEXTURE_2D,1),X0[J.TEXTURE_CUBE_MAP]=K0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),X0[J.TEXTURE_2D_ARRAY]=K0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),X0[J.TEXTURE_3D]=K0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),H.setClear(1),W.setClear(0),J0(J.DEPTH_TEST),H.setFunc(C6),RJ(!1),QJ(pQ),J0(J.CULL_FACE),u0(B8);function J0(v){if(G[v]!==!0)J.enable(v),G[v]=!0}function H0(v){if(G[v]!==!1)J.disable(v),G[v]=!1}function E0(v,$0){if(F[v]!==$0){if(J.bindFramebuffer(v,$0),F[v]=$0,v===J.DRAW_FRAMEBUFFER)F[J.FRAMEBUFFER]=$0;if(v===J.FRAMEBUFFER)F[J.DRAW_FRAMEBUFFER]=$0;return!0}return!1}function k0(v,$0){let t=V,Y0=!1;if(v){if(t=N.get($0),t===void 0)t=[],N.set($0,t);let G0=v.textures;if(t.length!==G0.length||t[0]!==J.COLOR_ATTACHMENT0){for(let N0=0,b0=G0.length;N0<b0;N0++)t[N0]=J.COLOR_ATTACHMENT0+N0;t.length=G0.length,Y0=!0}}else if(t[0]!==J.BACK)t[0]=J.BACK,Y0=!0;if(Y0)J.drawBuffers(t)}function y0(v){if(M!==v)return J.useProgram(v),M=v,!0;return!1}let x0={[K6]:J.FUNC_ADD,[hZ]:J.FUNC_SUBTRACT,[xZ]:J.FUNC_REVERSE_SUBTRACT};x0[gZ]=J.MIN,x0[pZ]=J.MAX;let n0={[mZ]:J.ZERO,[uZ]:J.ONE,[dZ]:J.SRC_COLOR,[cZ]:J.SRC_ALPHA,[rZ]:J.SRC_ALPHA_SATURATE,[oZ]:J.DST_COLOR,[sZ]:J.DST_ALPHA,[lZ]:J.ONE_MINUS_SRC_COLOR,[nZ]:J.ONE_MINUS_SRC_ALPHA,[aZ]:J.ONE_MINUS_DST_COLOR,[iZ]:J.ONE_MINUS_DST_ALPHA,[tZ]:J.CONSTANT_COLOR,[eZ]:J.ONE_MINUS_CONSTANT_COLOR,[JU]:J.CONSTANT_ALPHA,[QU]:J.ONE_MINUS_CONSTANT_ALPHA};function u0(v,$0,t,Y0,G0,N0,b0,j0,I0,g0){if(v===B8){if(E===!0)H0(J.BLEND),E=!1;return}if(E===!1)J0(J.BLEND),E=!0;if(v!==bZ){if(v!==D||g0!==j){if(L!==K6||B!==K6)J.blendEquation(J.FUNC_ADD),L=K6,B=K6;if(g0)switch(v){case H8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case X9:J.blendFunc(J.ONE,J.ONE);break;case mQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case uQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:l0("WebGLState: Invalid blending: ",v);break}else switch(v){case H8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case X9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case mQ:l0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uQ:l0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:l0("WebGLState: Invalid blending: ",v);break}k=null,R=null,_=null,O=null,A.set(0,0,0),P=0,D=v,j=g0}return}if(G0=G0||$0,N0=N0||t,b0=b0||Y0,$0!==L||G0!==B)J.blendEquationSeparate(x0[$0],x0[G0]),L=$0,B=G0;if(t!==k||Y0!==R||N0!==_||b0!==O)J.blendFuncSeparate(n0[t],n0[Y0],n0[N0],n0[b0]),k=t,R=Y0,_=N0,O=b0;if(j0.equals(A)===!1||I0!==P)J.blendColor(j0.r,j0.g,j0.b,I0),A.copy(j0),P=I0;D=v,j=!1}function a0(v,$0){v.side===zJ?H0(J.CULL_FACE):J0(J.CULL_FACE);let t=v.side===K9;if($0)t=!t;RJ(t),v.blending===H8&&v.transparent===!1?u0(B8):u0(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),H.setFunc(v.depthFunc),H.setTest(v.depthTest),H.setMask(v.depthWrite),U.setMask(v.colorWrite);let Y0=v.stencilWrite;if(W.setTest(Y0),Y0)W.setMask(v.stencilWriteMask),W.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),W.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass);WJ(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?J0(J.SAMPLE_ALPHA_TO_COVERAGE):H0(J.SAMPLE_ALPHA_TO_COVERAGE)}function RJ(v){if(C!==v){if(v)J.frontFace(J.CW);else J.frontFace(J.CCW);C=v}}function QJ(v){if(v!==vZ){if(J0(J.CULL_FACE),v!==w)if(v===pQ)J.cullFace(J.BACK);else if(v===yZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else H0(J.CULL_FACE);w=v}function GJ(v){if(v!==p){if(b)J.lineWidth(v);p=v}}function WJ(v,$0,t){if(v){if(J0(J.POLYGON_OFFSET_FILL),S!==$0||d!==t){if(S=$0,d=t,H.getReversed())$0=-$0,t=-t;J.polygonOffset($0,t)}}else H0(J.POLYGON_OFFSET_FILL)}function IJ(v){if(v)J0(J.SCISSOR_TEST);else H0(J.SCISSOR_TEST)}function xJ(v){if(v===void 0)v=J.TEXTURE0+s-1;if(g!==v)J.activeTexture(v),g=v}function h(v,$0,t){if(t===void 0)if(g===null)t=J.TEXTURE0+s-1;else t=g;let Y0=e[t];if(Y0===void 0)Y0={type:void 0,texture:void 0},e[t]=Y0;if(Y0.type!==v||Y0.texture!==$0){if(g!==t)J.activeTexture(t),g=t;J.bindTexture(v,$0||X0[v]),Y0.type=v,Y0.texture=$0}}function OJ(){let v=e[g];if(v!==void 0&&v.type!==void 0)J.bindTexture(v.type,null),v.type=void 0,v.texture=void 0}function s0(){try{J.compressedTexImage2D(...arguments)}catch(v){l0("WebGLState:",v)}}function fJ(){try{J.compressedTexImage3D(...arguments)}catch(v){l0("WebGLState:",v)}}function V0(){try{J.texSubImage2D(...arguments)}catch(v){l0("WebGLState:",v)}}function t0(){try{J.texSubImage3D(...arguments)}catch(v){l0("WebGLState:",v)}}function w0(){try{J.compressedTexSubImage2D(...arguments)}catch(v){l0("WebGLState:",v)}}function p0(){try{J.compressedTexSubImage3D(...arguments)}catch(v){l0("WebGLState:",v)}}function gJ(){try{J.texStorage2D(...arguments)}catch(v){l0("WebGLState:",v)}}function T(){try{J.texStorage3D(...arguments)}catch(v){l0("WebGLState:",v)}}function I(){try{J.texImage2D(...arguments)}catch(v){l0("WebGLState:",v)}}function u(){try{J.texImage3D(...arguments)}catch(v){l0("WebGLState:",v)}}function W0(v){if(Y[v]!==void 0)return Y[v];else return J.getParameter(v)}function Z0(v,$0){if(Y[v]!==$0)J.pixelStorei(v,$0),Y[v]=$0}function F0(v){if(r.equals(v)===!1)J.scissor(v.x,v.y,v.z,v.w),r.copy(v)}function D0(v){if(U0.equals(v)===!1)J.viewport(v.x,v.y,v.z,v.w),U0.copy(v)}function i(v,$0){let t=q.get($0);if(t===void 0)t=new WeakMap,q.set($0,t);let Y0=t.get(v);if(Y0===void 0)Y0=J.getUniformBlockIndex($0,v.name),J.uniformBlockBinding($0,Y0,Y0),t.set(v,Y0)}function Q0(v,$0,t){let G0=q.get($0).get(v);if(X[G0]!==t)J.bindBufferBase(J.UNIFORM_BUFFER,G0,t),X[G0]=t}function O0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},Y={},g=null,e={},F={},X={},N=new WeakMap,V=[],M=null,E=!1,D=null,L=null,k=null,R=null,B=null,_=null,O=null,A=new B0(0,0,0),P=0,j=!1,C=null,w=null,p=null,S=null,d=null,r.set(0,0,J.canvas.width,J.canvas.height),U0.set(0,0,J.canvas.width,J.canvas.height),U.reset(),H.reset(),W.reset()}return{buffers:{color:U,depth:H,stencil:W},enable:J0,disable:H0,bindFramebuffer:E0,drawBuffers:k0,useProgram:y0,setBlending:u0,setMaterial:a0,setFlipSided:RJ,setCullFace:QJ,setLineWidth:GJ,setPolygonOffset:WJ,setScissorTest:IJ,activeTexture:xJ,bindTexture:h,unbindTexture:OJ,compressedTexImage2D:s0,compressedTexImage3D:fJ,texImage2D:I,texImage3D:u,pixelStorei:Z0,getParameter:W0,updateUBOMapping:i,uniformBlockBinding:Q0,texStorage2D:gJ,texStorage3D:T,texSubImage2D:V0,texSubImage3D:t0,compressedTexSubImage2D:w0,compressedTexSubImage3D:p0,scissor:F0,viewport:D0,reset:O0}}function SY(J,Q,$,K,Z,U,H){let W=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new C0,G=new WeakMap,Y=new Set,F,N=new WeakMap,V=new Set,M=new FinalizationRegistry((T)=>V.delete(T)),E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function D(T,I){return E?new OffscreenCanvas(T,I):I6("canvas")}function L(T,I,u){let W0=1,Z0=gJ(T);if(Z0.width>u||Z0.height>u)W0=u/Math.max(Z0.width,Z0.height);if(W0<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let F0=Math.floor(W0*Z0.width),D0=Math.floor(W0*Z0.height);if(F===void 0)F=D(F0,D0);let i=I?D(F0,D0):F;return i.width=F0,i.height=D0,i.getContext("2d").drawImage(T,0,0,F0,D0),d0("WebGLRenderer: Texture has been resized from ("+Z0.width+"x"+Z0.height+") to ("+F0+"x"+D0+")."),i}else{if("data"in T)d0("WebGLRenderer: Image in DataTexture is too big ("+Z0.width+"x"+Z0.height+").");return T}return T}function k(T){return T.generateMipmaps}function R(T){J.generateMipmap(T)}function B(T){if(T.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function _(T,I,u,W0,Z0,F0=!1){if(T!==null){if(J[T]!==void 0)return J[T];d0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let D0;if(W0){if(D0=Q.get("EXT_texture_norm16"),!D0)d0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let i=I;if(I===J.RED){if(u===J.FLOAT)i=J.R32F;if(u===J.HALF_FLOAT)i=J.R16F;if(u===J.UNSIGNED_BYTE)i=J.R8;if(u===J.UNSIGNED_SHORT&&D0)i=D0.R16_EXT;if(u===J.SHORT&&D0)i=D0.R16_SNORM_EXT}if(I===J.RED_INTEGER){if(u===J.UNSIGNED_BYTE)i=J.R8UI;if(u===J.UNSIGNED_SHORT)i=J.R16UI;if(u===J.UNSIGNED_INT)i=J.R32UI;if(u===J.BYTE)i=J.R8I;if(u===J.SHORT)i=J.R16I;if(u===J.INT)i=J.R32I}if(I===J.RG){if(u===J.FLOAT)i=J.RG32F;if(u===J.HALF_FLOAT)i=J.RG16F;if(u===J.UNSIGNED_BYTE)i=J.RG8;if(u===J.UNSIGNED_SHORT&&D0)i=D0.RG16_EXT;if(u===J.SHORT&&D0)i=D0.RG16_SNORM_EXT}if(I===J.RG_INTEGER){if(u===J.UNSIGNED_BYTE)i=J.RG8UI;if(u===J.UNSIGNED_SHORT)i=J.RG16UI;if(u===J.UNSIGNED_INT)i=J.RG32UI;if(u===J.BYTE)i=J.RG8I;if(u===J.SHORT)i=J.RG16I;if(u===J.INT)i=J.RG32I}if(I===J.RGB_INTEGER){if(u===J.UNSIGNED_BYTE)i=J.RGB8UI;if(u===J.UNSIGNED_SHORT)i=J.RGB16UI;if(u===J.UNSIGNED_INT)i=J.RGB32UI;if(u===J.BYTE)i=J.RGB8I;if(u===J.SHORT)i=J.RGB16I;if(u===J.INT)i=J.RGB32I}if(I===J.RGBA_INTEGER){if(u===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(u===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(u===J.UNSIGNED_INT)i=J.RGBA32UI;if(u===J.BYTE)i=J.RGBA8I;if(u===J.SHORT)i=J.RGBA16I;if(u===J.INT)i=J.RGBA32I}if(I===J.RGB){if(u===J.UNSIGNED_SHORT&&D0)i=D0.RGB16_EXT;if(u===J.SHORT&&D0)i=D0.RGB16_SNORM_EXT;if(u===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5;if(u===J.UNSIGNED_INT_10F_11F_11F_REV)i=J.R11F_G11F_B10F}if(I===J.RGBA){let Q0=F0?v$:YJ.getTransfer(Z0);if(u===J.FLOAT)i=J.RGBA32F;if(u===J.HALF_FLOAT)i=J.RGBA16F;if(u===J.UNSIGNED_BYTE)i=Q0===SJ?J.SRGB8_ALPHA8:J.RGBA8;if(u===J.UNSIGNED_SHORT&&D0)i=D0.RGBA16_EXT;if(u===J.SHORT&&D0)i=D0.RGBA16_SNORM_EXT;if(u===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(u===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Q.get("EXT_color_buffer_float");return i}function O(T,I){let u;if(T){if(I===null||I===X8||I===_8)u=J.DEPTH24_STENCIL8;else if(I===c9)u=J.DEPTH32F_STENCIL8;else if(I===w6)u=J.DEPTH24_STENCIL8,d0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(I===null||I===X8||I===_8)u=J.DEPTH_COMPONENT24;else if(I===c9)u=J.DEPTH_COMPONENT32F;else if(I===w6)u=J.DEPTH_COMPONENT16;return u}function A(T,I){if(k(T)===!0||T.isFramebufferTexture&&T.minFilter!==i0&&T.minFilter!==R9)return Math.log2(Math.max(I.width,I.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return I.mipmaps.length;else return 1}function P(T){let I=new WeakRef(T);K.get(T).__ref=I,V.add(I),M.register(T,I,I)}function j(T){let I=K.get(T).__ref;if(I===void 0)return;V.delete(I),M.unregister(I)}function C(T){p(T.target)}function w(T){S(T.target)}function p(T){if(T.removeEventListener("dispose",C),j(T),s(T),T.isVideoTexture)G.delete(T);if(T.isHTMLTexture)Y.delete(T)}function S(T){T.removeEventListener("dispose",w),j(T),n(T)}function d(){for(let T of V){let I=T.deref();if(I===void 0)continue;if(I.isRenderTarget===!0)S(I);else p(I)}V.clear(),Y.clear()}function s(T){let I=K.get(T);if(I.__webglInit===void 0)return;let u=T.source,W0=N.get(u);if(W0){let Z0=W0[I.__cacheKey];if(Z0.usedTimes--,Z0.usedTimes===0)b(T);if(Object.keys(W0).length===0)N.delete(u)}K.remove(T)}function b(T){let I=K.get(T);J.deleteTexture(I.__webglTexture);let u=T.source,W0=N.get(u);delete W0[I.__cacheKey],H.memory.textures--}function n(T){let I=K.get(T);if(I.__depthDisposeCallback)I.__depthDisposeCallback();let u=T.depthTexture;if(u&&u.renderTarget===T)p(u);if(T.isWebGLCubeRenderTarget)for(let Z0=0;Z0<6;Z0++){if(Array.isArray(I.__webglFramebuffer[Z0]))for(let F0=0;F0<I.__webglFramebuffer[Z0].length;F0++)J.deleteFramebuffer(I.__webglFramebuffer[Z0][F0]);else J.deleteFramebuffer(I.__webglFramebuffer[Z0]);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer[Z0])}else{if(Array.isArray(I.__webglFramebuffer))for(let Z0=0;Z0<I.__webglFramebuffer.length;Z0++)J.deleteFramebuffer(I.__webglFramebuffer[Z0]);else J.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer);if(I.__webglMultisampledFramebuffer)J.deleteFramebuffer(I.__webglMultisampledFramebuffer);if(I.__webglColorRenderbuffer){for(let Z0=0;Z0<I.__webglColorRenderbuffer.length;Z0++)if(I.__webglColorRenderbuffer[Z0])J.deleteRenderbuffer(I.__webglColorRenderbuffer[Z0])}if(I.__webglDepthRenderbuffer)J.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let W0=T.textures;for(let Z0=0,F0=W0.length;Z0<F0;Z0++){let D0=K.get(W0[Z0]);if(D0.__webglTexture)J.deleteTexture(D0.__webglTexture),H.memory.textures--;K.remove(W0[Z0])}K.remove(T)}let x=0;function g(){x=0}function e(){return x}function q0(T){x=T}function a(){let T=x;if(T>=Z.maxTextures)d0("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+Z.maxTextures);return x+=1,T}function r(T){let I=[];return I.push(T.wrapS),I.push(T.wrapT),I.push(T.wrapR||0),I.push(T.magFilter),I.push(T.minFilter),I.push(T.anisotropy),I.push(T.internalFormat),I.push(T.format),I.push(T.type),I.push(T.generateMipmaps),I.push(T.mipmapsAutoUpdate),I.push(T.premultiplyAlpha),I.push(T.flipY),I.push(T.unpackAlignment),I.push(T.colorSpace),I.join()}function U0(T,I){let u=K.get(T);if(T.isVideoTexture)w0(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&u.__version!==T.version){let W0=T.image;if(W0===null)d0("WebGLRenderer: Texture marked for update but no image data found.");else if(W0.complete===!1)d0("WebGLRenderer: Texture marked for update but image is incomplete");else{a0(u,T,I);return}}else if(T.isExternalTexture)u.__webglTexture=T.sourceTexture?T.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,u.__webglTexture,J.TEXTURE0+I)}function K0(T,I){let u=K.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&u.__version!==T.version){a0(u,T,I);return}else if(T.isExternalTexture)u.__webglTexture=T.sourceTexture?T.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,u.__webglTexture,J.TEXTURE0+I)}function X0(T,I){let u=K.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&u.__version!==T.version){a0(u,T,I);return}$.bindTexture(J.TEXTURE_3D,u.__webglTexture,J.TEXTURE0+I)}function J0(T,I){let u=K.get(T);if(T.version>0&&u.__version!==T.version){RJ(u,T,I);return}$.bindTexture(J.TEXTURE_CUBE_MAP,u.__webglTexture,J.TEXTURE0+I)}let H0={[A8]:J.REPEAT,[I8]:J.CLAMP_TO_EDGE,[NU]:J.MIRRORED_REPEAT},E0={[i0]:J.NEAREST,[GU]:J.NEAREST_MIPMAP_NEAREST,[S6]:J.NEAREST_MIPMAP_LINEAR,[R9]:J.LINEAR,[z7]:J.LINEAR_MIPMAP_NEAREST,[W8]:J.LINEAR_MIPMAP_LINEAR},k0={[BU]:J.NEVER,[b$]:J.ALWAYS,[AU]:J.LESS,[y$]:J.LEQUAL,[IU]:J.EQUAL,[f$]:J.GEQUAL,[_U]:J.GREATER,[zU]:J.NOTEQUAL};function y0(T,I){if(I.type===c9&&Q.has("OES_texture_float_linear")===!1&&(I.magFilter===R9||I.magFilter===z7||I.magFilter===S6||I.magFilter===W8||I.minFilter===R9||I.minFilter===z7||I.minFilter===S6||I.minFilter===W8))d0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(T,J.TEXTURE_WRAP_S,H0[I.wrapS]),J.texParameteri(T,J.TEXTURE_WRAP_T,H0[I.wrapT]),T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texParameteri(T,J.TEXTURE_WRAP_R,H0[I.wrapR]);if(J.texParameteri(T,J.TEXTURE_MAG_FILTER,E0[I.magFilter]),J.texParameteri(T,J.TEXTURE_MIN_FILTER,E0[I.minFilter]),I.compareFunction)J.texParameteri(T,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(T,J.TEXTURE_COMPARE_FUNC,k0[I.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===i0)return;if(I.minFilter!==S6&&I.minFilter!==W8)return;if(I.type===c9&&Q.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||K.get(I).__currentAnisotropy){let u=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(T,u.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,Z.getMaxAnisotropy())),K.get(I).__currentAnisotropy=I.anisotropy}}}function x0(T,I){let u=!1;if(T.__webglInit===void 0)T.__webglInit=!0,I.addEventListener("dispose",C),P(I);let W0=I.source,Z0=N.get(W0);if(Z0===void 0)Z0={},N.set(W0,Z0);let F0=r(I);if(F0!==T.__cacheKey){if(Z0[F0]===void 0)Z0[F0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,u=!0;Z0[F0].usedTimes++;let D0=Z0[T.__cacheKey];if(D0!==void 0){if(Z0[T.__cacheKey].usedTimes--,D0.usedTimes===0)b(I)}T.__cacheKey=F0,T.__webglTexture=Z0[F0].texture}return u}function n0(T,I,u){return Math.floor(Math.floor(T/u)/I)}function u0(T,I,u,W0){let F0=T.updateRanges;if(F0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,I.width,I.height,u,W0,I.data);else{F0.sort((v,$0)=>v.start-$0.start);let D0=0;for(let v=1;v<F0.length;v++){let $0=F0[D0],t=F0[v],Y0=$0.start+$0.count,G0=n0(t.start,I.width,4),N0=n0($0.start,I.width,4);if(t.start<=Y0+1&&G0===N0&&n0(t.start+t.count-1,I.width,4)===G0)$0.count=Math.max($0.count,t.start+t.count-$0.start);else++D0,F0[D0]=t}F0.length=D0+1;let i=$.getParameter(J.UNPACK_ROW_LENGTH),Q0=$.getParameter(J.UNPACK_SKIP_PIXELS),O0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,I.width);for(let v=0,$0=F0.length;v<$0;v++){let t=F0[v],Y0=Math.floor(t.start/4),G0=Math.ceil(t.count/4),N0=Y0%I.width,b0=Math.floor(Y0/I.width),j0=G0,I0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,N0),$.pixelStorei(J.UNPACK_SKIP_ROWS,b0),$.texSubImage2D(J.TEXTURE_2D,0,N0,b0,j0,1,u,W0,I.data)}T.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,i),$.pixelStorei(J.UNPACK_SKIP_PIXELS,Q0),$.pixelStorei(J.UNPACK_SKIP_ROWS,O0)}}function a0(T,I,u){let W0=J.TEXTURE_2D;if(I.isDataArrayTexture||I.isCompressedArrayTexture)W0=J.TEXTURE_2D_ARRAY;if(I.isData3DTexture)W0=J.TEXTURE_3D;let Z0=x0(T,I),F0=I.source;$.bindTexture(W0,T.__webglTexture,J.TEXTURE0+u);let D0=K.get(F0);if(F0.version!==D0.__version||Z0===!0){if($.activeTexture(J.TEXTURE0+u),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let I0=YJ.getPrimaries(YJ.workingColorSpace),g0=I.colorSpace===C8?null:YJ.getPrimaries(I.colorSpace),ZJ=I.colorSpace===C8||I0===g0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,ZJ)}$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment);let Q0=L(I.image,!1,Z.maxTextureSize);Q0=p0(I,Q0);let O0=U.convert(I.format,I.colorSpace),v=U.convert(I.type),$0=_(I.internalFormat,O0,v,I.normalized,I.colorSpace,I.isVideoTexture);y0(W0,I);let t,Y0=I.mipmaps,G0=I.isVideoTexture!==!0,N0=D0.__version===void 0||Z0===!0,b0=F0.dataReady,j0=A(I,Q0);if(I.isDepthTexture){if($0=O(I.format===q8,I.type),N0)if(G0)$.texStorage2D(J.TEXTURE_2D,1,$0,Q0.width,Q0.height);else $.texImage2D(J.TEXTURE_2D,0,$0,Q0.width,Q0.height,0,O0,v,null)}else if(I.isDataTexture)if(Y0.length>0){if(G0&&N0)$.texStorage2D(J.TEXTURE_2D,j0,$0,Y0[0].width,Y0[0].height);for(let I0=0,g0=Y0.length;I0<g0;I0++)if(t=Y0[I0],G0){if(b0)$.texSubImage2D(J.TEXTURE_2D,I0,0,0,t.width,t.height,O0,v,t.data)}else $.texImage2D(J.TEXTURE_2D,I0,$0,t.width,t.height,0,O0,v,t.data);I.generateMipmaps=!1}else if(G0){if(N0)$.texStorage2D(J.TEXTURE_2D,j0,$0,Q0.width,Q0.height);if(b0)u0(I,Q0,O0,v)}else $.texImage2D(J.TEXTURE_2D,0,$0,Q0.width,Q0.height,0,O0,v,Q0.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){if(G0&&N0)$.texStorage3D(J.TEXTURE_2D_ARRAY,j0,$0,Y0[0].width,Y0[0].height,Q0.depth);for(let I0=0,g0=Y0.length;I0<g0;I0++)if(t=Y0[I0],I.format!==n9)if(O0!==null)if(G0){if(b0)if(I.layerUpdates.size>0){let ZJ=DK(t.width,t.height,I.format,I.type);for(let _0 of I.layerUpdates){let _J=t.data.subarray(_0*ZJ/t.data.BYTES_PER_ELEMENT,(_0+1)*ZJ/t.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,I0,0,0,_0,t.width,t.height,1,O0,_J)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,I0,0,0,0,t.width,t.height,Q0.depth,O0,t.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,I0,$0,t.width,t.height,Q0.depth,0,t.data,0,0);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(G0){if(b0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,I0,0,0,0,t.width,t.height,Q0.depth,O0,v,t.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,I0,$0,t.width,t.height,Q0.depth,0,O0,v,t.data);if(I.layerUpdates.size>0)I.clearLayerUpdates()}else{if(G0&&N0)$.texStorage2D(J.TEXTURE_2D,j0,$0,Y0[0].width,Y0[0].height);for(let I0=0,g0=Y0.length;I0<g0;I0++)if(t=Y0[I0],I.format!==n9)if(O0!==null)if(G0){if(b0)$.compressedTexSubImage2D(J.TEXTURE_2D,I0,0,0,t.width,t.height,O0,t.data)}else $.compressedTexImage2D(J.TEXTURE_2D,I0,$0,t.width,t.height,0,t.data);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(G0){if(b0)$.texSubImage2D(J.TEXTURE_2D,I0,0,0,t.width,t.height,O0,v,t.data)}else $.texImage2D(J.TEXTURE_2D,I0,$0,t.width,t.height,0,O0,v,t.data)}else if(I.isDataArrayTexture)if(G0){if(N0)$.texStorage3D(J.TEXTURE_2D_ARRAY,j0,$0,Q0.width,Q0.height,Q0.depth);if(b0)if(I.layerUpdates.size>0){let I0=DK(Q0.width,Q0.height,I.format,I.type);for(let g0 of I.layerUpdates){let ZJ=Q0.data.subarray(g0*I0/Q0.data.BYTES_PER_ELEMENT,(g0+1)*I0/Q0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,g0,Q0.width,Q0.height,1,O0,v,ZJ)}I.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,Q0.width,Q0.height,Q0.depth,O0,v,Q0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,$0,Q0.width,Q0.height,Q0.depth,0,O0,v,Q0.data);else if(I.isData3DTexture)if(G0){if(N0)$.texStorage3D(J.TEXTURE_3D,j0,$0,Q0.width,Q0.height,Q0.depth);if(b0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,Q0.width,Q0.height,Q0.depth,O0,v,Q0.data)}else $.texImage3D(J.TEXTURE_3D,0,$0,Q0.width,Q0.height,Q0.depth,0,O0,v,Q0.data);else if(I.isFramebufferTexture){if(N0)if(G0)$.texStorage2D(J.TEXTURE_2D,j0,$0,Q0.width,Q0.height);else{let{width:I0,height:g0}=Q0;for(let ZJ=0;ZJ<j0;ZJ++)$.texImage2D(J.TEXTURE_2D,ZJ,$0,I0,g0,0,O0,v,null),I0>>=1,g0>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in J){let I0=J.canvas;if(!I0.hasAttribute("layoutsubtree"))I0.setAttribute("layoutsubtree","true");if(Q0.parentNode!==I0){I0.appendChild(Q0),Y.add(I),I0.onpaint=(g0)=>{let ZJ=g0.changedElements;for(let _0 of Y)if(ZJ.includes(_0.image))_0.needsUpdate=!0},I0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,Q0);else{let{RGBA:ZJ,RGBA:_0,UNSIGNED_BYTE:_J}=J;J.texElementImage2D(J.TEXTURE_2D,0,ZJ,_0,_J,Q0)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(Y0.length>0){if(G0&&N0){let I0=gJ(Y0[0]);$.texStorage2D(J.TEXTURE_2D,j0,$0,I0.width,I0.height)}for(let I0=0,g0=Y0.length;I0<g0;I0++)if(t=Y0[I0],G0){if(b0)$.texSubImage2D(J.TEXTURE_2D,I0,0,0,O0,v,t)}else $.texImage2D(J.TEXTURE_2D,I0,$0,O0,v,t);I.generateMipmaps=!1}else if(G0){if(N0){let I0=gJ(Q0);$.texStorage2D(J.TEXTURE_2D,j0,$0,I0.width,I0.height)}if(b0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,O0,v,Q0)}else $.texImage2D(J.TEXTURE_2D,0,$0,O0,v,Q0);if(k(I)&&I.mipmapsAutoUpdate===!0)R(W0);if(D0.__version=F0.version,I.onUpdate)I.onUpdate(I)}T.__version=I.version}function RJ(T,I,u){if(I.image.length!==6)return;let W0=x0(T,I),Z0=I.source;$.bindTexture(J.TEXTURE_CUBE_MAP,T.__webglTexture,J.TEXTURE0+u);let F0=K.get(Z0);if(Z0.version!==F0.__version||W0===!0){$.activeTexture(J.TEXTURE0+u);let D0=YJ.getPrimaries(YJ.workingColorSpace),i=I.colorSpace===C8?null:YJ.getPrimaries(I.colorSpace),Q0=I.colorSpace===C8||D0===i?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q0);let O0=I.isCompressedTexture||I.image[0].isCompressedTexture,v=I.image[0]&&I.image[0].isDataTexture,$0=[];for(let _0=0;_0<6;_0++){if(!O0&&!v)$0[_0]=L(I.image[_0],!0,Z.maxCubemapSize);else $0[_0]=v?I.image[_0].image:I.image[_0];$0[_0]=p0(I,$0[_0])}let t=$0[0],Y0=U.convert(I.format,I.colorSpace),G0=U.convert(I.type),N0=_(I.internalFormat,Y0,G0,I.normalized,I.colorSpace),b0=I.isVideoTexture!==!0,j0=F0.__version===void 0||W0===!0,I0=Z0.dataReady,g0=A(I,t);y0(J.TEXTURE_CUBE_MAP,I);let ZJ;if(I.isDepthTexture){if(N0=O(I.format===q8,I.type),j0)if(b0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,N0,t.width,t.height);else for(let _0=0;_0<6;_0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,N0,t.width,t.height,0,Y0,G0,null)}else if(O0){if(b0&&j0)$.texStorage2D(J.TEXTURE_CUBE_MAP,g0,N0,t.width,t.height);for(let _0=0;_0<6;_0++){ZJ=$0[_0].mipmaps;for(let _J=0;_J<ZJ.length;_J++){let cJ=ZJ[_J];if(I.format!==n9)if(Y0!==null)if(b0){if(I0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J,0,0,cJ.width,cJ.height,Y0,cJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J,N0,cJ.width,cJ.height,0,cJ.data);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(b0){if(I0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J,0,0,cJ.width,cJ.height,Y0,G0,cJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J,N0,cJ.width,cJ.height,0,Y0,G0,cJ.data)}}}else{if(ZJ=I.mipmaps,b0&&j0){if(ZJ.length>0)g0++;let _0=gJ($0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,g0,N0,_0.width,_0.height)}for(let _0=0;_0<6;_0++)if(v){if(b0){if(I0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,0,0,$0[_0].width,$0[_0].height,Y0,G0,$0[_0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,N0,$0[_0].width,$0[_0].height,0,Y0,G0,$0[_0].data);for(let _J=0;_J<ZJ.length;_J++){let h9=ZJ[_J].image[_0].image;if(b0){if(I0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J+1,0,0,h9.width,h9.height,Y0,G0,h9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J+1,N0,h9.width,h9.height,0,Y0,G0,h9.data)}}else{if(b0){if(I0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,0,0,Y0,G0,$0[_0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,N0,Y0,G0,$0[_0]);for(let _J=0;_J<ZJ.length;_J++){let cJ=ZJ[_J];if(b0){if(I0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J+1,0,0,Y0,G0,cJ.image[_0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J+1,N0,Y0,G0,cJ.image[_0])}}}if(k(I)&&I.mipmapsAutoUpdate===!0)R(J.TEXTURE_CUBE_MAP);if(F0.__version=Z0.version,I.onUpdate)I.onUpdate(I)}T.__version=I.version}function QJ(T,I,u,W0,Z0,F0){let D0=U.convert(u.format,u.colorSpace),i=U.convert(u.type),Q0=_(u.internalFormat,D0,i,u.normalized,u.colorSpace),O0=K.get(I),v=K.get(u);if(v.__renderTarget=I,!O0.__hasExternalTextures){let $0=Math.max(1,I.width>>F0),t=Math.max(1,I.height>>F0);if(Z0===J.TEXTURE_3D||Z0===J.TEXTURE_2D_ARRAY)$.texImage3D(Z0,F0,Q0,$0,t,I.depth,0,D0,i,null);else $.texImage2D(Z0,F0,Q0,$0,t,0,D0,i,null)}if($.bindFramebuffer(J.FRAMEBUFFER,T),t0(I))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,W0,Z0,v.__webglTexture,0,V0(I));else if(Z0===J.TEXTURE_2D||Z0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&Z0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,W0,Z0,v.__webglTexture,F0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function GJ(T,I,u){if(J.bindRenderbuffer(J.RENDERBUFFER,T),I.depthBuffer){let W0=I.depthTexture,Z0=W0&&W0.isDepthTexture?W0.type:null,F0=O(I.stencilBuffer,Z0),D0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(t0(I))W.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,V0(I),F0,I.width,I.height);else if(u)J.renderbufferStorageMultisample(J.RENDERBUFFER,V0(I),F0,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,F0,I.width,I.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,T)}else{let W0=I.textures;for(let Z0=0;Z0<W0.length;Z0++){let F0=W0[Z0],D0=U.convert(F0.format,F0.colorSpace),i=U.convert(F0.type),Q0=_(F0.internalFormat,D0,i,F0.normalized,F0.colorSpace);if(t0(I))W.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,V0(I),Q0,I.width,I.height);else if(u)J.renderbufferStorageMultisample(J.RENDERBUFFER,V0(I),Q0,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,Q0,I.width,I.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function WJ(T,I,u){let W0=I.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,T),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z0=K.get(I.depthTexture);Z0.__renderTarget=I;let F0=W0?I.depthTexture.image[0]:I.depthTexture.image;if(!Z0.__webglTexture||F0.width!==I.width||F0.height!==I.height)F0.width=I.width,F0.height=I.height,I.depthTexture.needsUpdate=!0;if(W0)J0(I.depthTexture,0);else U0(I.depthTexture,0);let D0=Z0.__webglTexture,i=V0(I),Q0=W0?J.TEXTURE_CUBE_MAP_POSITIVE_X+u:J.TEXTURE_2D,O0=I.depthTexture.format===q8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(I.depthTexture.format===U6)if(t0(I))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,O0,Q0,D0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,O0,Q0,D0,0);else if(I.depthTexture.format===q8)if(t0(I))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,O0,Q0,D0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,O0,Q0,D0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function IJ(T){let I=K.get(T),u=T.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==T.depthTexture){let W0=T.depthTexture;if(I.__depthDisposeCallback)I.__depthDisposeCallback();if(W0){let Z0=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,W0.removeEventListener("dispose",Z0)};W0.addEventListener("dispose",Z0),I.__depthDisposeCallback=Z0}I.__boundDepthTexture=W0}if(T.depthTexture&&!I.__autoAllocateDepthBuffer)if(u)for(let W0=0;W0<6;W0++)WJ(I.__webglFramebuffer[W0],T,W0);else if(T.texture.mipmaps.length>0)WJ(I.__webglFramebuffer[0],T,0);else WJ(I.__webglFramebuffer,T,0);else if(u){I.__webglDepthbuffer=[];for(let W0=0;W0<6;W0++)if($.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[W0]),I.__webglDepthbuffer[W0]===void 0)I.__webglDepthbuffer[W0]=J.createRenderbuffer(),GJ(I.__webglDepthbuffer[W0],T,!1);else{let Z0=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=I.__webglDepthbuffer[W0];J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,Z0,J.RENDERBUFFER,F0)}}else{if(T.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer);if(I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=J.createRenderbuffer(),GJ(I.__webglDepthbuffer,T,!1);else{let Z0=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=I.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,Z0,J.RENDERBUFFER,F0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function xJ(T,I,u){let W0=K.get(T);if(I!==void 0)QJ(W0.__webglFramebuffer,T,T.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(u!==void 0)IJ(T)}function h(T){let I=T.texture,u=K.get(T),W0=K.get(I);T.addEventListener("dispose",w),P(T);let Z0=T.textures,F0=T.isWebGLCubeRenderTarget===!0,D0=Z0.length>1;if(!D0){if(W0.__webglTexture===void 0)W0.__webglTexture=J.createTexture();W0.__version=I.version,H.memory.textures++}if(F0){u.__webglFramebuffer=[];for(let i=0;i<6;i++)if(I.mipmaps.length>0){u.__webglFramebuffer[i]=[];for(let Q0=0;Q0<I.mipmaps.length;Q0++)u.__webglFramebuffer[i][Q0]=J.createFramebuffer()}else u.__webglFramebuffer[i]=J.createFramebuffer()}else{if(I.mipmaps.length>0){u.__webglFramebuffer=[];for(let i=0;i<I.mipmaps.length;i++)u.__webglFramebuffer[i]=J.createFramebuffer()}else u.__webglFramebuffer=J.createFramebuffer();if(D0)for(let i=0,Q0=Z0.length;i<Q0;i++){let O0=K.get(Z0[i]);if(O0.__webglTexture===void 0)O0.__webglTexture=J.createTexture(),H.memory.textures++}if(T.samples>0&&t0(T)===!1){u.__webglMultisampledFramebuffer=J.createFramebuffer(),u.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,u.__webglMultisampledFramebuffer);for(let i=0;i<Z0.length;i++){let Q0=Z0[i];u.__webglColorRenderbuffer[i]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,u.__webglColorRenderbuffer[i]);let O0=U.convert(Q0.format,Q0.colorSpace),v=U.convert(Q0.type),$0=_(Q0.internalFormat,O0,v,Q0.normalized,Q0.colorSpace,T.isXRRenderTarget===!0),t=V0(T);J.renderbufferStorageMultisample(J.RENDERBUFFER,t,$0,T.width,T.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+i,J.RENDERBUFFER,u.__webglColorRenderbuffer[i])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),T.depthBuffer)u.__webglDepthRenderbuffer=J.createRenderbuffer(),GJ(u.__webglDepthRenderbuffer,T,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(F0){$.bindTexture(J.TEXTURE_CUBE_MAP,W0.__webglTexture),y0(J.TEXTURE_CUBE_MAP,I);for(let i=0;i<6;i++)if(I.mipmaps.length>0)for(let Q0=0;Q0<I.mipmaps.length;Q0++)QJ(u.__webglFramebuffer[i][Q0],T,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,Q0);else QJ(u.__webglFramebuffer[i],T,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);if(k(I))R(J.TEXTURE_CUBE_MAP);else if(I.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}else if(D0){for(let i=0,Q0=Z0.length;i<Q0;i++){let O0=Z0[i],v=K.get(O0),$0=J.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)$0=T.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture($0,v.__webglTexture),y0($0,O0),QJ(u.__webglFramebuffer,T,O0,J.COLOR_ATTACHMENT0+i,$0,0),k(O0))R($0)}$.unbindTexture()}else{let i=J.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)i=T.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(i,W0.__webglTexture),y0(i,I),I.mipmaps.length>0)for(let Q0=0;Q0<I.mipmaps.length;Q0++)QJ(u.__webglFramebuffer[Q0],T,I,J.COLOR_ATTACHMENT0,i,Q0);else QJ(u.__webglFramebuffer,T,I,J.COLOR_ATTACHMENT0,i,0);if(k(I))R(i);else if(I.mipmaps.length>0)J.texParameteri(i,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}if(T.depthBuffer)IJ(T)}function OJ(T){let I=T.textures;for(let u=0,W0=I.length;u<W0;u++){let Z0=I[u];if(k(Z0)&&Z0.mipmapsAutoUpdate===!0){let F0=B(T),D0=K.get(Z0).__webglTexture;$.bindTexture(F0,D0),R(F0),$.unbindTexture()}}}let s0=[];function fJ(T){if(T.samples>0){if(t0(T)===!1){let{textures:I,width:u,height:W0}=T,Z0=J.COLOR_BUFFER_BIT,F0=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=K.get(T),i=I.length>1;if(i)for(let O0=0;O0<I.length;O0++)$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,D0.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer);for(let O0=0;O0<I.length;O0++){if(T.resolveDepthBuffer){if(T.depthBuffer)Z0|=J.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)Z0|=J.STENCIL_BUFFER_BIT}if(i){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[O0]);let v=K.get(I[O0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,v,0)}if(J.blitFramebuffer(0,0,u,W0,0,0,u,W0,Z0,J.NEAREST),X===!0){if(s0.length=0,s0.push(J.COLOR_ATTACHMENT0+O0),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)s0.push(F0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,s0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),i)for(let O0=0;O0<I.length;O0++){$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[O0]);let v=K.get(I[O0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.TEXTURE_2D,v,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&X){let I=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[I])}}}function V0(T){return Math.min(Z.maxSamples,T.samples)}function t0(T){let I=K.get(T);return T.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function w0(T){let I=H.render.frame;if(G.get(T)!==I)G.set(T,I),T.update()}function p0(T,I){let{colorSpace:u,format:W0,type:Z0}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return I;if(u!==j$&&u!==C8)if(YJ.getTransfer(u)===SJ){if(W0!==n9||Z0!==C9)d0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else l0("WebGLTextures: Unsupported texture color space:",u);return I}function gJ(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)q.width=T.naturalWidth||T.width,q.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)q.width=T.displayWidth,q.height=T.displayHeight;else q.width=T.width,q.height=T.height;return q}this.allocateTextureUnit=a,this.resetTextureUnits=g,this.getTextureUnits=e,this.setTextureUnits=q0,this.setTexture2D=U0,this.setTexture2DArray=K0,this.setTexture3D=X0,this.setTextureCube=J0,this.rebindTextures=xJ,this.setupRenderTarget=h,this.updateRenderTargetMipmap=OJ,this.updateMultisampleRenderTarget=fJ,this.setupDepthRenderbuffer=IJ,this.setupFrameBufferTexture=QJ,this.useMultisampledRTT=t0,this.dispose=d}function wY(J,Q){function $(K,Z=C8){let U,H=YJ.getTransfer(Z);if(K===C9)return J.UNSIGNED_BYTE;if(K===aQ)return J.UNSIGNED_SHORT_4_4_4_4;if(K===rQ)return J.UNSIGNED_SHORT_5_5_5_1;if(K===DU)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===VU)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===OU)return J.BYTE;if(K===EU)return J.SHORT;if(K===w6)return J.UNSIGNED_SHORT;if(K===oQ)return J.INT;if(K===X8)return J.UNSIGNED_INT;if(K===c9)return J.FLOAT;if(K===j9)return J.HALF_FLOAT;if(K===RU)return J.ALPHA;if(K===MU)return J.RGB;if(K===n9)return J.RGBA;if(K===U6)return J.DEPTH_COMPONENT;if(K===q8)return J.DEPTH_STENCIL;if(K===LU)return J.RED;if(K===tQ)return J.RED_INTEGER;if(K===z8)return J.RG;if(K===eQ)return J.RG_INTEGER;if(K===J$)return J.RGBA_INTEGER;if(K===C7||K===P7||K===T7||K===S7)if(H===SJ)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(K===C7)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===P7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===T7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===S7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(K===C7)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===P7)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===T7)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===S7)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===Q$||K===$$||K===K$||K===Z$)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(K===Q$)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===$$)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===K$)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===Z$)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===U$||K===H$||K===W$||K===X$||K===q$||K===w7||K===F$)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(K===U$||K===H$)return H===SJ?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(K===W$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC;if(K===X$)return U.COMPRESSED_R11_EAC;if(K===q$)return U.COMPRESSED_SIGNED_R11_EAC;if(K===w7)return U.COMPRESSED_RG11_EAC;if(K===F$)return U.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===Y$||K===N$||K===G$||K===O$||K===E$||K===D$||K===V$||K===R$||K===M$||K===L$||K===k$||K===B$||K===A$||K===I$)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(K===Y$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===N$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===G$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===O$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===E$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===D$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===V$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===R$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===M$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===L$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===k$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===B$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===A$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===I$)return H===SJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===_$||K===z$||K===C$)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(K===_$)return H===SJ?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===z$)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===C$)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===P$||K===T$||K===j7||K===S$)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(K===P$)return U.COMPRESSED_RED_RGTC1_EXT;if(K===T$)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===j7)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===S$)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===_8)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var jY=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vY=`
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

}`;class _H{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new d7(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new q9({vertexShader:jY,fragmentShader:vY,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new m(new NJ(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zH extends s9{constructor(J,Q){super();let $=this,K=null,Z=1,U=null,H="local-floor",W=1,X=null,q=null,G=null,Y=null,F=null,N=null,V=typeof XRWebGLBinding<"u",M=new _H,E={},D=Q.getContextAttributes(),L=null,k=null,R=[],B=[],_=new C0,O=null,A=null,P=new W9;P.viewport=new hJ;let j=new W9;j.viewport=new hJ;let C=[P,j],w=new GK,p=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let r=R[a];if(r===void 0)r=new y6,R[a]=r;return r.getTargetRaySpace()},this.getControllerGrip=function(a){let r=R[a];if(r===void 0)r=new y6,R[a]=r;return r.getGripSpace()},this.getHand=function(a){let r=R[a];if(r===void 0)r=new y6,R[a]=r;return r.getHandSpace()};function d(a){let r=B.indexOf(a.inputSource);if(r===-1)return;let U0=R[r];if(U0!==void 0)U0.update(a.inputSource,a.frame,X||U),U0.dispatchEvent({type:a.type,data:a.inputSource})}function s(){K.removeEventListener("select",d),K.removeEventListener("selectstart",d),K.removeEventListener("selectend",d),K.removeEventListener("squeeze",d),K.removeEventListener("squeezestart",d),K.removeEventListener("squeezeend",d),K.removeEventListener("end",s),K.removeEventListener("inputsourceschange",b);for(let a=0;a<R.length;a++){let r=B[a];if(r===null)continue;B[a]=null,R[a].disconnect(r)}p=null,S=null,M.reset();for(let a in E)delete E[a];if(J.setRenderTarget(L),F=null,Y=null,G=null,K=null,k=null,q0.stop(),$.isPresenting=!1,J.setPixelRatio(O),J.setSize(_.width,_.height,!1),A!==null){let a=A.camera;a.fov=A.fov,a.zoom=A.zoom,a.updateProjectionMatrix(),A=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){if(Z=a,$.isPresenting===!0)d0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){if(H=a,$.isPresenting===!0)d0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||U},this.setReferenceSpace=function(a){X=a},this.getBaseLayer=function(){return Y!==null?Y:F},this.getBinding=function(){if(G===null&&V)G=new XRWebGLBinding(K,Q);return G},this.getFrame=function(){return N},this.getSession=function(){return K},this.setSession=async function(a){if(K=a,K!==null){if(L=J.getRenderTarget(),K.addEventListener("select",d),K.addEventListener("selectstart",d),K.addEventListener("selectend",d),K.addEventListener("squeeze",d),K.addEventListener("squeezestart",d),K.addEventListener("squeezeend",d),K.addEventListener("end",s),K.addEventListener("inputsourceschange",b),D.xrCompatible!==!0)await Q.makeXRCompatible();if(O=J.getPixelRatio(),J.getSize(_),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let U0={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:Z};F=new XRWebGLLayer(K,Q,U0),K.updateRenderState({baseLayer:F}),J.setPixelRatio(1),J.setSize(F.framebufferWidth,F.framebufferHeight,!1),k=new M9(F.framebufferWidth,F.framebufferHeight,{format:n9,type:C9,colorSpace:J.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}else{let U0=null,K0=null,X0=null;if(D.depth)X0=D.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,U0=D.stencil?q8:U6,K0=D.stencil?_8:X8;let J0={colorFormat:Q.RGBA8,depthFormat:X0,scaleFactor:Z};G=this.getBinding(),Y=G.createProjectionLayer(J0),K.updateRenderState({layers:[Y]}),J.setPixelRatio(1),J.setSize(Y.textureWidth,Y.textureHeight,!1),k=new M9(Y.textureWidth,Y.textureHeight,{format:n9,type:C9,depthTexture:new Y8(Y.textureWidth,Y.textureHeight,K0,void 0,void 0,void 0,void 0,void 0,void 0,U0),stencilBuffer:D.stencil,colorSpace:J.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:Y.ignoreDepthValues===!1,resolveStencilBuffer:Y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:Y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:Y.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(W),X=null,U=await K.requestReferenceSpace(H),q0.setContext(K),q0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function b(a){for(let r=0;r<a.removed.length;r++){let U0=a.removed[r],K0=B.indexOf(U0);if(K0>=0)B[K0]=null,R[K0].disconnect(U0)}for(let r=0;r<a.added.length;r++){let U0=a.added[r],K0=B.indexOf(U0);if(K0===-1){for(let J0=0;J0<R.length;J0++)if(J0>=B.length){B.push(U0),K0=J0;break}else if(B[J0]===null){B[J0]=U0,K0=J0;break}if(K0===-1)break}let X0=R[K0];if(X0)X0.connect(U0)}}function n(a,r){if(r===null)a.matrixWorld.copy(a.matrix);else a.matrixWorld.multiplyMatrices(r.matrixWorld,a.matrix);a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if(K===null)return;let{near:r,far:U0}=a;if(M.texture!==null){if(M.depthNear>0)r=M.depthNear;if(M.depthFar>0)U0=M.depthFar}if(w.near=j.near=P.near=r,w.far=j.far=P.far=U0,p!==w.near||S!==w.far)K.updateRenderState({depthNear:w.near,depthFar:w.far}),p=w.near,S=w.far;w.layers.mask=a.layers.mask|6,P.layers.mask=w.layers.mask&-5,j.layers.mask=w.layers.mask&-3;let K0=a.parent,X0=w.cameras;n(w,K0);for(let J0=0;J0<X0.length;J0++)n(X0[J0],K0);if(w.projectionMatrix.copy(P.projectionMatrix),w.projectionMatrixInverse.copy(P.projectionMatrixInverse),A===null&&a.isPerspectiveCamera)A={camera:a,fov:a.fov,zoom:a.zoom};x(a,w,K0)};function x(a,r,U0){if(U0===null)a.matrix.copy(r.matrixWorld);else a.matrix.copy(U0.matrixWorld),a.matrix.invert(),a.matrix.multiply(r.matrixWorld);if(a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy(r.projectionMatrix),a.projectionMatrixInverse.copy(r.projectionMatrixInverse),a.isPerspectiveCamera)a.fov=A7*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1}this.getCamera=function(){return w},this.getFoveation=function(){if(Y===null&&F===null)return;return W},this.setFoveation=function(a){if(W=a,Y!==null)Y.fixedFoveation=a;if(F!==null&&F.fixedFoveation!==void 0)F.fixedFoveation=a},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(w)},this.getCameraTexture=function(a){return E[a]};let g=null;function e(a,r){if(q=r.getViewerPose(X||U),N=r,q!==null){let U0=q.views;if(F!==null)J.setRenderTargetFramebuffer(k,F.framebuffer),J.setRenderTarget(k);let K0=!1;if(U0.length!==w.cameras.length)w.cameras.length=0,K0=!0;for(let E0=0;E0<U0.length;E0++){let k0=U0[E0],y0=null;if(F!==null)y0=F.getViewport(k0);else{let n0=G.getViewSubImage(Y,k0);if(y0=n0.viewport,E0===0)J.setRenderTargetTextures(k,n0.colorTexture,n0.depthStencilTexture),J.setRenderTarget(k)}let x0=C[E0];if(x0===void 0)x0=new W9,x0.layers.enable(E0),x0.viewport=new hJ,C[E0]=x0;if(x0.matrix.fromArray(k0.transform.matrix),x0.matrix.decompose(x0.position,x0.quaternion,x0.scale),x0.projectionMatrix.fromArray(k0.projectionMatrix),x0.projectionMatrixInverse.copy(x0.projectionMatrix).invert(),x0.viewport.set(y0.x,y0.y,y0.width,y0.height),E0===0)w.matrix.copy(x0.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale);if(K0===!0)w.cameras.push(x0)}let X0=K.enabledFeatures;if(X0&&X0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&V){G=$.getBinding();let E0=G.getDepthInformation(U0[0]);if(E0&&E0.isValid&&E0.texture)M.init(E0,K.renderState)}if(X0&&X0.includes("camera-access")&&V){J.state.unbindTexture(),G=$.getBinding();for(let E0=0;E0<U0.length;E0++){let k0=U0[E0].camera;if(k0){let y0=E[k0];if(!y0)y0=new d7,E[k0]=y0;let x0=G.getCameraImage(k0);y0.sourceTexture=x0}}}}for(let U0=0;U0<R.length;U0++){let K0=B[U0],X0=R[U0];if(K0!==null&&X0!==void 0)X0.update(K0,r,X||U)}if(g)g(a,r);if(r.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:r});N=null}let q0=new FH;q0.setAnimationLoop(e),this.setAnimationLoop=function(a){g=a},this.dispose=function(){}}}var yY=new DJ,CH=new r0;CH.set(-1,0,0,0,1,0,0,0,1);function fY(J,Q){function $(E,D){if(E.matrixAutoUpdate===!0)E.updateMatrix();D.value.copy(E.matrix)}function K(E,D){if(D.color.getRGB(E.fogColor.value,e$(J)),D.isFog)E.fogNear.value=D.near,E.fogFar.value=D.far;else if(D.isFogExp2)E.fogDensity.value=D.density}function Z(E,D,L,k,R){if(D.isNodeMaterial)D.uniformsNeedUpdate=!1;else if(D.isMeshBasicMaterial)U(E,D);else if(D.isMeshLambertMaterial){if(U(E,D),D.envMap)E.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshToonMaterial)U(E,D),Y(E,D);else if(D.isMeshPhongMaterial){if(U(E,D),G(E,D),D.envMap)E.envMapIntensity.value=D.envMapIntensity}else if(D.isMeshStandardMaterial){if(U(E,D),F(E,D),D.isMeshPhysicalMaterial)N(E,D,R)}else if(D.isMeshMatcapMaterial)U(E,D),V(E,D);else if(D.isMeshDepthMaterial)U(E,D);else if(D.isMeshDistanceMaterial)U(E,D),M(E,D);else if(D.isMeshNormalMaterial)U(E,D);else if(D.isLineBasicMaterial){if(H(E,D),D.isLineDashedMaterial)W(E,D)}else if(D.isPointsMaterial)X(E,D,L,k);else if(D.isSpriteMaterial)q(E,D);else if(D.isShadowMaterial)E.color.value.copy(D.color),E.opacity.value=D.opacity;else if(D.isShaderMaterial)D.uniformsNeedUpdate=!1}function U(E,D){if(E.opacity.value=D.opacity,D.color)E.diffuse.value.copy(D.color);if(D.emissive)E.emissive.value.copy(D.emissive).multiplyScalar(D.emissiveIntensity);if(D.map)E.map.value=D.map,$(D.map,E.mapTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.bumpMap){if(E.bumpMap.value=D.bumpMap,$(D.bumpMap,E.bumpMapTransform),E.bumpScale.value=D.bumpScale,D.side===K9)E.bumpScale.value*=-1}if(D.normalMap){if(E.normalMap.value=D.normalMap,$(D.normalMap,E.normalMapTransform),E.normalScale.value.copy(D.normalScale),D.side===K9)E.normalScale.value.negate()}if(D.displacementMap)E.displacementMap.value=D.displacementMap,$(D.displacementMap,E.displacementMapTransform),E.displacementScale.value=D.displacementScale,E.displacementBias.value=D.displacementBias;if(D.emissiveMap)E.emissiveMap.value=D.emissiveMap,$(D.emissiveMap,E.emissiveMapTransform);if(D.specularMap)E.specularMap.value=D.specularMap,$(D.specularMap,E.specularMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest;let L=Q.get(D),k=L.envMap,R=L.envMapRotation;if(k){if(E.envMap.value=k,E.envMapRotation.value.setFromMatrix4(yY.makeRotationFromEuler(R)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1)E.envMapRotation.value.premultiply(CH);E.reflectivity.value=D.reflectivity,E.ior.value=D.ior,E.refractionRatio.value=D.refractionRatio}if(D.lightMap)E.lightMap.value=D.lightMap,E.lightMapIntensity.value=D.lightMapIntensity,$(D.lightMap,E.lightMapTransform);if(D.aoMap)E.aoMap.value=D.aoMap,E.aoMapIntensity.value=D.aoMapIntensity,$(D.aoMap,E.aoMapTransform)}function H(E,D){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,D.map)E.map.value=D.map,$(D.map,E.mapTransform)}function W(E,D){E.dashSize.value=D.dashSize,E.totalSize.value=D.dashSize+D.gapSize,E.scale.value=D.scale}function X(E,D,L,k){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,E.size.value=D.size*L,E.scale.value=k*0.5,D.map)E.map.value=D.map,$(D.map,E.uvTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest}function q(E,D){if(E.diffuse.value.copy(D.color),E.opacity.value=D.opacity,E.rotation.value=D.rotation,D.map)E.map.value=D.map,$(D.map,E.mapTransform);if(D.alphaMap)E.alphaMap.value=D.alphaMap,$(D.alphaMap,E.alphaMapTransform);if(D.alphaTest>0)E.alphaTest.value=D.alphaTest}function G(E,D){E.specular.value.copy(D.specular),E.shininess.value=Math.max(D.shininess,0.0001)}function Y(E,D){if(D.gradientMap)E.gradientMap.value=D.gradientMap}function F(E,D){if(E.metalness.value=D.metalness,D.metalnessMap)E.metalnessMap.value=D.metalnessMap,$(D.metalnessMap,E.metalnessMapTransform);if(E.roughness.value=D.roughness,D.roughnessMap)E.roughnessMap.value=D.roughnessMap,$(D.roughnessMap,E.roughnessMapTransform);if(D.envMap)E.envMapIntensity.value=D.envMapIntensity}function N(E,D,L){if(E.ior.value=D.ior,D.diffuseRoughness>0){if(E.diffuseRoughness.value=D.diffuseRoughness,D.diffuseRoughnessMap)E.diffuseRoughnessMap.value=D.diffuseRoughnessMap,$(D.diffuseRoughnessMap,E.diffuseRoughnessMapTransform)}if(D.sheen>0){if(E.sheenColor.value.copy(D.sheenColor).multiplyScalar(D.sheen),E.sheenRoughness.value=D.sheenRoughness,D.sheenColorMap)E.sheenColorMap.value=D.sheenColorMap,$(D.sheenColorMap,E.sheenColorMapTransform);if(D.sheenRoughnessMap)E.sheenRoughnessMap.value=D.sheenRoughnessMap,$(D.sheenRoughnessMap,E.sheenRoughnessMapTransform)}if(D.clearcoat>0){if(E.clearcoat.value=D.clearcoat,E.clearcoatRoughness.value=D.clearcoatRoughness,D.clearcoatMap)E.clearcoatMap.value=D.clearcoatMap,$(D.clearcoatMap,E.clearcoatMapTransform);if(D.clearcoatRoughnessMap)E.clearcoatRoughnessMap.value=D.clearcoatRoughnessMap,$(D.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform);if(D.clearcoatNormalMap){if(E.clearcoatNormalMap.value=D.clearcoatNormalMap,$(D.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(D.clearcoatNormalScale),D.side===K9)E.clearcoatNormalScale.value.negate()}}if(D.dispersion>0)E.dispersion.value=D.dispersion;if(D.retroreflectivity>0)E.retroreflectivity.value=D.retroreflectivity;if(D.iridescence>0){if(E.iridescence.value=D.iridescence,E.iridescenceIOR.value=D.iridescenceIOR,E.iridescenceThicknessMinimum.value=D.iridescenceThicknessMinimum,E.iridescenceThicknessMaximum.value=D.iridescenceThicknessMaximum,D.iridescenceMap)E.iridescenceMap.value=D.iridescenceMap,$(D.iridescenceMap,E.iridescenceMapTransform);if(D.iridescenceThicknessMap)E.iridescenceThicknessMap.value=D.iridescenceThicknessMap,$(D.iridescenceThicknessMap,E.iridescenceThicknessMapTransform)}if(D.transmission>0){if(E.transmission.value=D.transmission,E.transmissionSamplerMap.value=L.texture,E.transmissionSamplerSize.value.set(L.width,L.height),D.transmissionMap)E.transmissionMap.value=D.transmissionMap,$(D.transmissionMap,E.transmissionMapTransform);if(E.thickness.value=D.thickness,D.thicknessMap)E.thicknessMap.value=D.thicknessMap,$(D.thicknessMap,E.thicknessMapTransform);E.attenuationDistance.value=D.attenuationDistance,E.attenuationColor.value.copy(D.attenuationColor)}if(D.anisotropy>0){if(E.anisotropyVector.value.set(D.anisotropy*Math.cos(D.anisotropyRotation),D.anisotropy*Math.sin(D.anisotropyRotation)),D.anisotropyMap)E.anisotropyMap.value=D.anisotropyMap,$(D.anisotropyMap,E.anisotropyMapTransform)}if(E.specularIntensity.value=D.specularIntensity,E.specularColor.value.copy(D.specularColor),D.specularColorMap)E.specularColorMap.value=D.specularColorMap,$(D.specularColorMap,E.specularColorMapTransform);if(D.specularIntensityMap)E.specularIntensityMap.value=D.specularIntensityMap,$(D.specularIntensityMap,E.specularIntensityMapTransform)}function V(E,D){if(D.matcap)E.matcap.value=D.matcap}function M(E,D){let L=Q.get(D).light;E.referencePosition.value.setFromMatrixPosition(L.matrixWorld),E.nearDistance.value=L.shadow.camera.near,E.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function bY(J,Q,$,K){let Z={},U={};function H(L,k){let R=k.program;K.uniformBlockBinding(L,R,Z[L.id])}function W(L,k){let R=Z[L.id];if(R===void 0)V(L),R=X(L),Z[L.id]=R,L.addEventListener("dispose",E);let B=k.program;K.updateUBOMapping(L,B);let _=Q.render.frame;if(U[L.id]!==_)q(L),U[L.id]=_}function X(L){let k=J.createBuffer(),R=L.__size,B=L.usage;return J.bindBuffer(J.UNIFORM_BUFFER,k),J.bufferData(J.UNIFORM_BUFFER,R,B),J.bindBuffer(J.UNIFORM_BUFFER,null),k}function q(L){let k=Z[L.id],R=L.uniforms,B=L.__cache;J.bindBuffer(J.UNIFORM_BUFFER,k);for(let _=0,O=R.length;_<O;_++){let A=R[_];if(Array.isArray(A))for(let P=0,j=A.length;P<j;P++)G(A[P],_,P,B);else G(A,_,0,B)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(L,k,R,B){if(F(L,k,R,B)===!0){let{__offset:_,value:O}=L;if(Array.isArray(O)){let A=0;for(let P=0;P<O.length;P++){let j=O[P],C=M(j,!0);Y(j,L.__data,A),A+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else Y(O,L.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,_,L.__data)}}function Y(L,k,R){if(typeof L==="number"||typeof L==="boolean")k[R]=L;else if(L.isMatrix3)k[R]=L.elements[0],k[R+1]=L.elements[1],k[R+2]=L.elements[2],k[R+3]=0,k[R+4]=L.elements[3],k[R+5]=L.elements[4],k[R+6]=L.elements[5],k[R+7]=0,k[R+8]=L.elements[6],k[R+9]=L.elements[7],k[R+10]=L.elements[8],k[R+11]=0;else if(ArrayBuffer.isView(L))k.set(L.subarray(0,k.length-R),R);else L.toArray(k,R)}function F(L,k,R,B){let _=L.value,O=k+"_"+R;if(Array.isArray(_)){if(B[O]===void 0)B[O]=[];let A=B[O],P=!1;for(let j=0;j<_.length;j++)if(N(_[j],A,j)===!0)P=!0;return P}return N(_,B,O)}function N(L,k,R){if(k[R]===void 0){if(typeof L==="number"||typeof L==="boolean")k[R]=L;else if(ArrayBuffer.isView(L))k[R]=L.slice();else k[R]=L.clone();return!0}else{let B=k[R];if(typeof L==="number"||typeof L==="boolean"){if(B!==L)return k[R]=L,!0}else if(ArrayBuffer.isView(L))return!0;else if(B.equals(L)===!1)return B.copy(L),!0}return!1}function V(L){let k=L.uniforms,R=0,B=16;for(let O=0,A=k.length;O<A;O++){let P=Array.isArray(k[O])?k[O]:[k[O]];for(let j=0,C=P.length;j<C;j++){let w=P[j],p=Array.isArray(w.value)?w.value:[w.value],S=Array.isArray(k[O])||Array.isArray(w.value),d=R;for(let b=0,n=p.length;b<n;b++){let x=p[b],g=M(x,S),e=R%B,q0=e%g.boundary,a=e+q0;if(R+=q0,a!==0&&B-a<g.storage)R+=B-a;if(b===0)d=R;R+=g.storage}let s=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new s((R-d)/Float32Array.BYTES_PER_ELEMENT),w.__offset=d}}let _=R%B;if(_>0)R+=B-_;return L.__size=R,L.__cache={},this}function M(L,k){let R={boundary:0,storage:0};if(typeof L==="number"||typeof L==="boolean")R.boundary=4,R.storage=4;else if(L.isVector2)R.boundary=8,R.storage=8;else if(L.isVector3||L.isColor)R.boundary=16,R.storage=12;else if(L.isVector4)R.boundary=16,R.storage=16;else if(L.isMatrix3)R.boundary=16,R.storage=48;else if(L.isMatrix4)R.boundary=16,R.storage=64;else if(L.isTexture)d0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(L))R.boundary=16,R.storage=L.byteLength;else d0("WebGLRenderer: Unsupported uniform value type.",L);if(k===!0)R.boundary=16,R.storage=Math.ceil(R.storage/16)*16;return R}function E(L){let k=L.target;k.removeEventListener("dispose",E),J.deleteBuffer(Z[k.id]),delete Z[k.id],delete U[k.id]}function D(){for(let L in Z)J.deleteBuffer(Z[L]);Z={},U={}}return{bind:H,update:W,dispose:D}}var hY=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),y9=null;function xY(){if(y9===null)y9=new g7(hY,16,16,z8,j9),y9.name="DFG_LUT",y9.minFilter=R9,y9.magFilter=R9,y9.wrapS=I8,y9.wrapT=I8,y9.generateMipmaps=!1,y9.needsUpdate=!0;return y9}class LK{constructor(J={}){let{canvas:Q=CU(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:U=!1,antialias:H=!1,premultipliedAlpha:W=!0,preserveDrawingBuffer:X=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:Y=!1,outputBufferType:F=C9}=J;this.isWebGLRenderer=!0;let N;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");N=$.getContextAttributes().alpha}else N=U;let V=F,M=new Set([J$,eQ,tQ]),E=new Set([C9,X8,w6,_8,aQ,rQ]),D=new Uint32Array(4),L=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[]},R=null,B=null,_=[],O=[],A=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=w9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,j=!1,C=null,w=null,p=null,S=null;this._outputColorSpace=CJ;let d=0,s=0,b=null,n=-1,x=null,g=new hJ,e=new hJ,q0=null,a=new B0(0),r=0,U0=Q.width,K0=Q.height,X0=1,J0=null,H0=null,E0=new hJ(0,0,U0,K0),k0=new hJ(0,0,U0,K0),y0=!1,x0=new L8,n0=new p7,u0=!1,a0=!1,RJ=new DJ,QJ=new y,GJ=new hJ,WJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},IJ=!1;function xJ(){return b===null?X0:1}let h=$;function OJ(z,f){return Q.getContext(z,f)}let s0,fJ,V0,t0,w0,p0,gJ,T,I,u,W0,Z0,F0,D0,i,Q0,O0,v,$0,t,Y0,G0,N0;try{let z={alpha:!0,depth:K,stencil:Z,antialias:H,premultipliedAlpha:W,preserveDrawingBuffer:X,powerPreference:q,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${jZ}`);if(Q.addEventListener("webglcontextlost",I0,!1),Q.addEventListener("webglcontextrestored",g0,!1),Q.addEventListener("webglcontextcreationerror",ZJ,!1),h===null){if(h=OJ("webgl2",z),h===null)if(OJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}b0()}catch(z){throw Q.removeEventListener("webglcontextlost",I0,!1),Q.removeEventListener("webglcontextrestored",g0,!1),Q.removeEventListener("webglcontextcreationerror",ZJ,!1),l0("WebGLRenderer: "+z.message),z}function b0(){if(s0=new oq(h),s0.init(),Y0=new wY(h,s0),fJ=new xq(h,s0,J,Y0),V0=new TY(h,s0),fJ.reversedDepthBuffer&&Y)V0.buffers.depth.setReversed(!0);w=h.createFramebuffer(),p=h.createFramebuffer(),S=h.createFramebuffer(),t0=new tq(h),w0=new EY,p0=new SY(h,s0,V0,w0,fJ,Y0,t0),gJ=new iq(P),T=new J5(h),G0=new bq(h,T),I=new aq(h,T,t0,G0),u=new JF(h,I,T,G0,t0),v=new eq(h,fJ,p0),i=new gq(w0),W0=new OY(P,gJ,s0,fJ,G0,i),Z0=new fY(P,w0),F0=new VY,D0=new AY(s0),O0=new fq(P,gJ,V0,u,N,W),Q0=new PY(P,u,fJ),N0=new bY(h,t0,fJ,V0),$0=new hq(h,s0,t0),t=new rq(h,s0,t0),t0.programs=W0.programs,P.capabilities=fJ,P.extensions=s0,P.properties=w0,P.renderLists=F0,P.shadowMap=Q0,P.state=V0,P.info=t0}if(V!==C9)A=new $F(V,Q.width,Q.height,H,K,Z);let j0=new zH(P,h);this.xr=j0,this.getContext=function(){return h},this.getContextAttributes=function(){return h.getContextAttributes()},this.forceContextLoss=function(){let z=s0.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=s0.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return X0},this.setPixelRatio=function(z){if(z===void 0)return;X0=z,this.setSize(U0,K0,!1)},this.getSize=function(z){return z.set(U0,K0)},this.setSize=function(z,f,o=!0){if(j0.isPresenting){d0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(U0=z,K0=f,Q.width=Math.floor(z*X0),Q.height=Math.floor(f*X0),o===!0)Q.style.width=z+"px",Q.style.height=f+"px";if(A!==null)A.setSize(Q.width,Q.height);this.setViewport(0,0,z,f)},this.getDrawingBufferSize=function(z){return z.set(U0*X0,K0*X0).floor()},this.setDrawingBufferSize=function(z,f,o){U0=z,K0=f,X0=o,Q.width=Math.floor(z*o),Q.height=Math.floor(f*o),this.setViewport(0,0,z,f)},this.setEffects=function(z){if(V===C9){l0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let f=0;f<z.length;f++)if(z[f].isOutputPass===!0){d0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(g)},this.getViewport=function(z){return z.copy(E0)},this.setViewport=function(z,f,o,l){if(z.isVector4)E0.set(z.x,z.y,z.z,z.w);else E0.set(z,f,o,l);V0.viewport(g.copy(E0).multiplyScalar(xJ()).round())},this.getScissor=function(z){return z.copy(k0)},this.setScissor=function(z,f,o,l){if(z.isVector4)k0.set(z.x,z.y,z.z,z.w);else k0.set(z,f,o,l);V0.scissor(e.copy(k0).multiplyScalar(xJ()).round())},this.getScissorTest=function(){return y0},this.setScissorTest=function(z){V0.setScissorTest(y0=z)},this.setOpaqueSort=function(z){J0=z},this.setTransparentSort=function(z){H0=z},this.getClearColor=function(z){return z.copy(O0.getClearColor())},this.setClearColor=function(){O0.setClearColor(...arguments)},this.getClearAlpha=function(){return O0.getClearAlpha()},this.setClearAlpha=function(){O0.setClearAlpha(...arguments)},this.clear=function(z=!0,f=!0,o=!0){let l=0;if(z){let c=!1;if(b!==null){let L0=b.texture.format;c=M.has(L0)}if(c){let L0=b.texture.type,P0=E.has(L0),R0=O0.getClearColor(),z0=O0.getClearAlpha(),v0=R0.r,e0=R0.g,qJ=R0.b;if(P0)D[0]=v0,D[1]=e0,D[2]=qJ,D[3]=z0,h.clearBufferuiv(h.COLOR,0,D);else L[0]=v0,L[1]=e0,L[2]=qJ,L[3]=z0,h.clearBufferiv(h.COLOR,0,L)}else l|=h.COLOR_BUFFER_BIT}if(f)l|=h.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(o)l|=h.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(l!==0)h.clear(l)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),C=z},this.dispose=function(){Q.removeEventListener("webglcontextlost",I0,!1),Q.removeEventListener("webglcontextrestored",g0,!1),Q.removeEventListener("webglcontextcreationerror",ZJ,!1),O0.dispose(),F0.dispose(),D0.dispose(),p0.dispose(),w0.dispose(),gJ.dispose(),u.dispose(),I.dispose(),G0.dispose(),N0.dispose(),W0.dispose(),j0.dispose(),j0.removeEventListener("sessionstart",mK),j0.removeEventListener("sessionend",uK),G8.stop()};function I0(z){z.preventDefault(),_6("WebGLRenderer: Context Lost."),j=!0}function g0(){_6("WebGLRenderer: Context Restored."),j=!1;let z=t0.autoReset,f=Q0.enabled,o=Q0.autoUpdate,l=Q0.needsUpdate,c=Q0.type;b0(),t0.autoReset=z,Q0.enabled=f,Q0.autoUpdate=o,Q0.needsUpdate=l,Q0.type=c}function ZJ(z){l0("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function _0(z){let f=z.target;f.removeEventListener("dispose",_0),_J(f)}function _J(z){cJ(z),w0.remove(z)}function cJ(z){let f=w0.get(z).programs;if(f!==void 0){if(f.forEach(function(o){W0.releaseProgram(o)}),z.isShaderMaterial)W0.releaseShaderCache(z)}}this.renderBufferDirect=function(z,f,o,l,c,L0){if(f===null)f=WJ;let P0=c.isMesh&&c.matrixWorld.determinantAffine()<0,R0=WW(z,f,o,l,c);V0.setMaterial(l,P0);let z0=o.index,v0=1;if(l.wireframe===!0){if(z0=I.getWireframeAttribute(o),z0===void 0)return;v0=2}let e0=o.drawRange,qJ=o.attributes.position,T0=e0.start*v0,FJ=(e0.start+e0.count)*v0;if(L0!==null)T0=Math.max(T0,L0.start*v0),FJ=Math.min(FJ,(L0.start+L0.count)*v0);if(z0!==null)T0=Math.max(T0,0),FJ=Math.min(FJ,z0.count);else if(qJ!==void 0&&qJ!==null)T0=Math.max(T0,0),FJ=Math.min(FJ,qJ.count);let pJ=FJ-T0;if(pJ<0||pJ===1/0)return;G0.setup(c,l,R0,o,z0);let wJ,TJ=$0;if(z0!==null)wJ=T.get(z0),TJ=t,TJ.setIndex(wJ);if(c.isMesh)if(l.wireframe===!0)V0.setLineWidth(l.wireframeLinewidth*xJ()),TJ.setMode(h.LINES);else TJ.setMode(h.TRIANGLES);else if(c.isLine){let eJ=l.linewidth;if(eJ===void 0)eJ=1;if(V0.setLineWidth(eJ*xJ()),c.isLineSegments)TJ.setMode(h.LINES);else if(c.isLineLoop)TJ.setMode(h.LINE_LOOP);else TJ.setMode(h.LINE_STRIP)}else if(c.isPoints)TJ.setMode(h.POINTS);else if(c.isSprite)TJ.setMode(h.TRIANGLES);if(c.isBatchedMesh)if(!s0.get("WEBGL_multi_draw")){let{_multiDrawStarts:eJ,_multiDrawCounts:S0,_multiDrawCount:U9}=c,MJ=z0?T.get(z0).bytesPerElement:1,O8=w0.get(l).currentProgram.getUniforms();for(let J9=0;J9<U9;J9++)O8.setValue(h,"_gl_DrawID",J9),TJ.render(eJ[J9]/MJ,S0[J9])}else TJ.renderMultiDraw(c._multiDrawStarts,c._multiDrawCounts,c._multiDrawCount);else if(c.isInstancedMesh)TJ.renderInstances(T0,pJ,c.count);else if(o.isInstancedBufferGeometry){let eJ=o._maxInstanceCount!==void 0?o._maxInstanceCount:1/0,S0=Math.min(o.instanceCount,eJ);TJ.renderInstances(T0,pJ,S0)}else TJ.render(T0,pJ)};function h9(z,f,o,l){if(C!==null&&z.isNodeMaterial)C.setObject(l,z);if(u0===!0)i.setState(z,o,!1);if(z.transparent===!0&&z.side===zJ&&z.forceSinglePass===!1)z.side=K9,z.needsUpdate=!0,Y6(z,f,l),z.side=U8,z.needsUpdate=!0,Y6(z,f,l),z.side=zJ;else Y6(z,f,l)}this.compile=function(z,f,o=null){if(o===null)o=z;if(C!==null)C.renderStart(z,f,o);if(B=D0.get(o),B.init(f),O.push(B),o.traverseVisible(function(c){if(c.isLight&&c.layers.test(f.layers)){if(B.pushLight(c),c.castShadow)B.pushShadow(c)}}),z!==o)z.traverseVisible(function(c){if(c.isLight&&c.layers.test(f.layers)){if(B.pushLight(c),c.castShadow)B.pushShadow(c)}});if(B.setupLights(),C!==null)C.updateLights(B.state.lightsArray);if(a0=this.localClippingEnabled,u0=i.init(this.clippingPlanes,a0),u0===!0)i.setGlobalState(this.clippingPlanes,f);if(C!==null)Q0.render(B.state.shadowsArray,o,f);let l=new Set;if(z.traverse(function(c){if(!(c.isMesh||c.isPoints||c.isLine||c.isSprite))return;let L0=c.material;if(L0)if(Array.isArray(L0))for(let P0=0;P0<L0.length;P0++){let R0=L0[P0];h9(R0,o,f,c),l.add(R0)}else h9(L0,o,f,c),l.add(L0)}),B=O.pop(),C!==null)C.renderEnd();return l},this.compileAsync=function(z,f,o=null){let l=this.compile(z,f,o);return new Promise((c)=>{function L0(){if(l.forEach(function(P0){let z0=w0.get(P0).currentProgram;if(z0===void 0||z0.isReady())l.delete(P0)}),l.size===0){c(z);return}setTimeout(L0,10)}if(s0.get("KHR_parallel_shader_compile")!==null)L0();else setTimeout(L0,10)})};let FQ=null;function UW(z){if(FQ)FQ(z)}function mK(){G8.stop()}function uK(){G8.start()}let G8=new FH;if(G8.setAnimationLoop(UW),typeof self<"u")G8.setContext(self);this.setAnimationLoop=function(z){FQ=z,j0.setAnimationLoop(z),z===null?G8.stop():G8.start()},j0.addEventListener("sessionstart",mK),j0.addEventListener("sessionend",uK),this.render=function(z,f){if(f!==void 0&&f.isCamera!==!0){l0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(C!==null)C.renderStart(z,f);let o=j0.enabled===!0&&j0.isPresenting===!0,l=A!==null&&(b===null||o)&&A.begin(P,b);if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(f.parent===null&&f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(j0.enabled===!0&&j0.isPresenting===!0&&(A===null||A.isCompositing()===!1)){if(j0.cameraAutoUpdate===!0)j0.updateCamera(f);f=j0.getCamera()}if(z.isScene===!0)z.onBeforeRender(P,z,f,b);if(B=D0.get(z,O.length),B.init(f),B.state.textureUnits=p0.getTextureUnits(),O.push(B),RJ.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),f.isArrayCamera)n0.setFromArrayCamera(f);else x0.setFromProjectionMatrix(RJ,x$,f.reversedDepth);if(a0=this.localClippingEnabled,u0=i.init(this.clippingPlanes,a0),R=F0.get(z,_.length),R.init(),_.push(R),this.info.render.frame++,j0.enabled===!0&&j0.isPresenting===!0){let P0=P.xr.getDepthSensingMesh();if(P0!==null)YQ(P0,f,-1/0,P.sortObjects)}if(YQ(z,f,0,P.sortObjects),R.finish(),C!==null)C.updateLights(B.state.lightsArray);if(P.sortObjects===!0)R.sort(J0,H0);if(IJ=j0.enabled===!1||j0.isPresenting===!1||j0.hasDepthSensing()===!1,IJ)O0.addToRenderList(R,z);if(this.info.autoReset===!0)this.info.reset();if(u0===!0)i.beginShadows();let c=B.state.shadowsArray;if(Q0.render(c,z,f),u0===!0)i.endShadows();if((l&&A.hasRenderPass())===!1){let{opaque:P0,transmissive:R0}=R;if(B.setupLights(),f.isArrayCamera){let z0=f.cameras;if(R0.length>0)for(let v0=0,e0=z0.length;v0<e0;v0++){let qJ=z0[v0];lK(P0,R0,z,qJ)}if(IJ)O0.render(z);for(let v0=0,e0=z0.length;v0<e0;v0++){let qJ=z0[v0];dK(R,z,qJ,qJ.viewport)}}else{if(R0.length>0)lK(P0,R0,z,f);if(IJ)O0.render(z);dK(R,z,f)}}if(b!==null&&s===0)p0.updateMultisampleRenderTarget(b),p0.updateRenderTargetMipmap(b);if(l)A.end(P);if(z.isScene===!0)z.onAfterRender(P,z,f);if(G0.resetDefaultState(),n=-1,x=null,O.pop(),O.length>0){if(B=O[O.length-1],p0.setTextureUnits(B.state.textureUnits),u0===!0)i.setGlobalState(P.clippingPlanes,B.state.camera)}else B=null;if(_.pop(),_.length>0)R=_[_.length-1];else R=null;if(C!==null)C.renderEnd()};function YQ(z,f,o,l){if(z.visible===!1)return;if(z.layers.test(f.layers)){if(z.isGroup)o=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(f)}else if(z.isLight){if(B.pushLight(z),z.castShadow)B.pushShadow(z)}else if(z.isSprite){let P0=f.isArrayCamera?n0:x0;if(!z.frustumCulled||z.intersectsFrustum(P0)){if(l)GJ.setFromMatrixPosition(z.matrixWorld).applyMatrix4(RJ);let R0=u.update(z),z0=z.material;if(z0.visible)R.push(z,R0,z0,o,GJ.z,null,f)}}else if(z.isMesh||z.isLine||z.isPoints){let P0=f.isArrayCamera?n0:x0;if(!z.frustumCulled||z.intersectsFrustum(P0)){let R0=u.update(z),z0=z.material;if(l){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();GJ.copy(z.boundingSphere.center)}else{if(R0.boundingSphere===null)R0.computeBoundingSphere();GJ.copy(R0.boundingSphere.center)}GJ.applyMatrix4(z.matrixWorld).applyMatrix4(RJ)}if(Array.isArray(z0)){let v0=R0.groups;for(let e0=0,qJ=v0.length;e0<qJ;e0++){let T0=v0[e0],FJ=z0[T0.materialIndex];if(FJ&&FJ.visible)R.push(z,R0,FJ,o,GJ.z,T0,f)}}else if(z0.visible)R.push(z,R0,z0,o,GJ.z,null,f)}}}let L0=z.children;for(let P0=0,R0=L0.length;P0<R0;P0++)YQ(L0[P0],f,o,l)}function dK(z,f,o,l){let{opaque:c,transmissive:L0,transparent:P0}=z;if(B.setupLightsView(o),u0===!0)i.setGlobalState(P.clippingPlanes,o);if(l)V0.viewport(g.copy(l));if(c.length>0)o6(c,f,o);if(L0.length>0)o6(L0,f,o);if(P0.length>0)o6(P0,f,o);V0.buffers.depth.setTest(!0),V0.buffers.depth.setMask(!0),V0.buffers.color.setMask(!0),V0.setPolygonOffset(!1)}function lK(z,f,o,l){if((o.isScene===!0?o.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[l.id]===void 0){let T0=s0.has("EXT_color_buffer_half_float")||s0.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[l.id]=new M9(1,1,{generateMipmaps:!0,type:T0?j9:C9,minFilter:W8,samples:Math.max(4,fJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:YJ.workingColorSpace})}let L0=B.state.transmissionRenderTarget[l.id],P0=l.viewport||g;L0.setSize(P0.z*P.transmissionResolutionScale,P0.w*P.transmissionResolutionScale);let R0=P.getRenderTarget(),z0=P.getActiveCubeFace(),v0=P.getActiveMipmapLevel();if(P.setRenderTarget(L0),P.getClearColor(a),r=P.getClearAlpha(),r<1)P.setClearColor(16777215,0.5);if(P.clear(),IJ)O0.render(o);let e0=P.toneMapping;P.toneMapping=w9;let qJ=l.viewport;if(l.viewport!==void 0)l.viewport=void 0;if(B.setupLightsView(l),u0===!0)i.setGlobalState(P.clippingPlanes,l);if(o6(z,o,l),p0.updateMultisampleRenderTarget(L0),p0.updateRenderTargetMipmap(L0),s0.has("WEBGL_multisampled_render_to_texture")===!1){let T0=!1;for(let FJ=0,pJ=f.length;FJ<pJ;FJ++){let wJ=f[FJ],{object:TJ,geometry:eJ,material:S0,group:U9}=wJ;if(S0.side===zJ&&TJ.layers.test(l.layers)){let MJ=S0.side;S0.side=K9,S0.needsUpdate=!0,cK(TJ,o,l,eJ,S0,U9),S0.side=MJ,S0.needsUpdate=!0,T0=!0}}if(T0===!0)p0.updateMultisampleRenderTarget(L0),p0.updateRenderTargetMipmap(L0)}if(P.setRenderTarget(R0,z0,v0),P.setClearColor(a,r),qJ!==void 0)l.viewport=qJ;P.toneMapping=e0}function o6(z,f,o){let l=f.isScene===!0?f.overrideMaterial:null;for(let c=0,L0=z.length;c<L0;c++){let P0=z[c],{object:R0,geometry:z0,group:v0}=P0,e0=P0.material;if(e0.allowOverride===!0&&l!==null)e0=l;if(R0.layers.test(o.layers))cK(R0,f,o,z0,e0,v0)}}function cK(z,f,o,l,c,L0){if(C!==null&&c.isNodeMaterial)C.setObject(z,c);if(z.onBeforeRender(P,f,o,l,c,L0),z.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),c.onBeforeRender(P,f,o,l,z,L0),c.transparent===!0&&c.side===zJ&&c.forceSinglePass===!1)c.side=K9,c.needsUpdate=!0,P.renderBufferDirect(o,f,l,c,z,L0),c.side=U8,c.needsUpdate=!0,P.renderBufferDirect(o,f,l,c,z,L0),c.side=zJ;else P.renderBufferDirect(o,f,l,c,z,L0);z.onAfterRender(P,f,o,l,c,L0)}function nK(z){let f=0;for(let o of z)if(o.texture!==null)f++;return f}function Y6(z,f,o){if(f.isScene!==!0)f=WJ;let l=w0.get(z),c=B.state.lights,L0=B.state.shadowsArray,P0=c.state.version,R0=W0.getParameters(z,c.state,L0,f,o,B.state.lightProbeGridArray),z0=W0.getProgramCacheKey(R0),v0=l.programs;l.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?f.environment:null,l.fog=f.fog;let e0=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;if(l.envMap=gJ.get(z.envMap||l.environment,e0),l.envMapRotation=l.environment!==null&&z.envMap===null?f.environmentRotation:z.envMapRotation,v0===void 0)z.addEventListener("dispose",_0),v0=new Map,l.programs=v0,l.programVariants=new Map;let qJ=v0.get(z0);if(qJ!==void 0){if(l.currentProgram===qJ&&l.lightsStateVersion===P0)return iK(z,R0),qJ}else{if(R0.uniforms=W0.getUniforms(z),C!==null&&z.isNodeMaterial)C.build(z,o,R0);z.onBeforeCompile(R0,P),qJ=W0.acquireProgram(R0,z0),v0.set(z0,qJ),l.uniforms=R0.uniforms}let T0=l.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)T0.clippingPlanes=i.uniform;if(iK(z,R0),l.needsLights=qW(z),l.lightsStateVersion=P0,l.needsLights)T0.ambientLightColor.value=c.state.ambient,T0.lightProbe.value=c.state.probe,T0.sunLights.value=c.state.sun,T0.sunLightShadows.value=c.state.sunShadow,T0.directionalLights.value=c.state.directional,T0.directionalLightShadows.value=c.state.directionalShadow,T0.spotLights.value=c.state.spot,T0.spotLightShadows.value=c.state.spotShadow,T0.rectAreaLights.value=c.state.rectArea,T0.ltc_1.value=c.state.rectAreaLTC1,T0.ltc_2.value=c.state.rectAreaLTC2,T0.pointLights.value=c.state.point,T0.pointLightShadows.value=c.state.pointShadow,T0.hemisphereLights.value=c.state.hemi,T0.sunShadowMatrix.value=c.state.sunShadowMatrix,T0.sunShadowCascade.value=c.state.sunShadowCascade,T0.directionalShadowMatrix.value=c.state.directionalShadowMatrix,T0.spotLightMatrix.value=c.state.spotLightMatrix,T0.spotLightMap.value=c.state.spotLightMap,T0.pointShadowMatrix.value=c.state.pointShadowMatrix;return l.numLightProbeGrids=nK(B.state.lightProbeGridArray),l.currentProgram=qJ,l.uniformsList=null,qJ}function HW(z,f,o,l,c){let L0=w0.get(z),P0=L0.currentProgram.id+","+l+","+c,R0=L0.programVariants.get(P0);if(R0===void 0)R0=Y6(z,f,o),L0.programVariants.set(P0,R0);else L0.currentProgram=R0,L0.uniformsList=null,L0.outputColorSpace=l,L0.toneMapping=c;return R0}function sK(z){if(z.uniformsList===null){let f=z.currentProgram.getUniforms();z.uniformsList=c6.seqWithValue(f.seq,z.uniforms)}return z.uniformsList}function iK(z,f){let o=w0.get(z);o.outputColorSpace=f.outputColorSpace,o.batching=f.batching,o.batchingColor=f.batchingColor,o.instancing=f.instancing,o.instancingColor=f.instancingColor,o.instancingMorph=f.instancingMorph,o.skinning=f.skinning,o.morphTargets=f.morphTargets,o.morphNormals=f.morphNormals,o.morphColors=f.morphColors,o.morphTargetsCount=f.morphTargetsCount,o.numClippingPlanes=f.numClippingPlanes,o.numIntersection=f.numClipIntersection,o.vertexAlphas=f.vertexAlphas,o.vertexTangents=f.vertexTangents,o.toneMapping=f.toneMapping}function WW(z,f,o,l,c){if(f.isScene!==!0)f=WJ;p0.resetTextureUnits();let L0=f.fog,P0=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?f.environment:null,R0=b===null?P.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:YJ.workingColorSpace,z0=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,v0=gJ.get(l.envMap||P0,z0),e0=l.vertexColors===!0&&!!o.attributes.color&&o.attributes.color.itemSize===4,qJ=!!o.attributes.tangent&&(!!l.normalMap||l.anisotropy>0),T0=!!o.morphAttributes.position,FJ=!!o.morphAttributes.normal,pJ=!!o.morphAttributes.color,wJ=w9;if(l.toneMapped){if(b===null||b.isXRRenderTarget===!0)wJ=P.toneMapping}let TJ=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,eJ=TJ!==void 0?TJ.length:0,S0=w0.get(l),U9=B.state.lights;if(u0===!0){if(a0===!0||z!==x){let bJ=z===x&&l.id===n;i.setState(l,z,bJ)}}let MJ=!1,O8=!1;if(l.version===S0.__version){if(S0.needsLights&&S0.lightsStateVersion!==U9.state.version)MJ=!0;else if(c.isBatchedMesh&&S0.batching===!1)MJ=!0;else if(!c.isBatchedMesh&&S0.batching===!0)MJ=!0;else if(c.isBatchedMesh&&S0.batchingColor===!0&&c._colorsTexture===null)MJ=!0;else if(c.isBatchedMesh&&S0.batchingColor===!1&&c._colorsTexture!==null)MJ=!0;else if(c.isInstancedMesh&&S0.instancing===!1)MJ=!0;else if(!c.isInstancedMesh&&S0.instancing===!0)MJ=!0;else if(c.isSkinnedMesh&&S0.skinning===!1)MJ=!0;else if(!c.isSkinnedMesh&&S0.skinning===!0)MJ=!0;else if(c.isInstancedMesh&&S0.instancingColor===!0&&c.instanceColor===null)MJ=!0;else if(c.isInstancedMesh&&S0.instancingColor===!1&&c.instanceColor!==null)MJ=!0;else if(c.isInstancedMesh&&S0.instancingMorph===!0&&c.morphTexture===null)MJ=!0;else if(c.isInstancedMesh&&S0.instancingMorph===!1&&c.morphTexture!==null)MJ=!0;else if(S0.envMap!==v0)MJ=!0;else if(l.fog===!0&&S0.fog!==L0)MJ=!0;else if(S0.numClippingPlanes!==void 0&&(S0.numClippingPlanes!==i.numPlanes||S0.numIntersection!==i.numIntersection))MJ=!0;else if(S0.vertexAlphas!==e0)MJ=!0;else if(S0.vertexTangents!==qJ)MJ=!0;else if(S0.morphTargets!==T0)MJ=!0;else if(S0.morphNormals!==FJ)MJ=!0;else if(S0.morphColors!==pJ)MJ=!0;else if(S0.morphTargetsCount!==eJ)MJ=!0;else if(S0.numLightProbeGrids!==nK(B.state.lightProbeGridArray))MJ=!0;else if(S0.outputColorSpace!==R0||S0.toneMapping!==wJ)O8=!0}else MJ=!0,S0.__version=l.version;let J9=S0.currentProgram;if(MJ===!0||O8===!0){if(J9=O8===!0?HW(l,f,c,R0,wJ):Y6(l,f,c),C&&l.isNodeMaterial)C.onUpdateProgram(l,J9,S0)}let a6=!1,t9=!1,E8=!1,EJ=J9.getUniforms(),rJ=S0.uniforms;if(V0.useProgram(J9.program))a6=!0,t9=!0,E8=!0;if(l.id!==n)n=l.id,t9=!0;if(a6||x!==z){if(V0.buffers.depth.getReversed()&&z.reversedDepth!==!0)z._reversedDepth=!0,z.updateProjectionMatrix();EJ.setValue(h,"projectionMatrix",z.projectionMatrix),EJ.setValue(h,"viewMatrix",z.matrixWorldInverse);let nJ=EJ.map.cameraPosition;if(nJ!==void 0)nJ.setValue(h,QJ.setFromMatrixPosition(z.matrixWorld));if(fJ.logarithmicDepthBuffer)EJ.setValue(h,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(l.isMeshPhongMaterial||l.isMeshToonMaterial||l.isMeshLambertMaterial||l.isMeshBasicMaterial||l.isMeshStandardMaterial||l.isShaderMaterial)EJ.setValue(h,"isOrthographic",z.isOrthographicCamera===!0);if(x!==z)x=z,t9=!0,E8=!0}if(S0.needsLights){if(U9.state.sunShadowMap.length>0)EJ.setValue(h,"sunShadowMap",U9.state.sunShadowMap,p0);if(U9.state.directionalShadowMap.length>0)EJ.setValue(h,"directionalShadowMap",U9.state.directionalShadowMap,p0);if(U9.state.spotShadowMap.length>0)EJ.setValue(h,"spotShadowMap",U9.state.spotShadowMap,p0);if(U9.state.pointShadowMap.length>0)EJ.setValue(h,"pointShadowMap",U9.state.pointShadowMap,p0)}if(c.isSkinnedMesh){EJ.setOptional(h,c,"bindMatrix"),EJ.setOptional(h,c,"bindMatrixInverse");let bJ=c.skeleton;if(bJ){if(bJ.boneTexture===null)bJ.computeBoneTexture();EJ.setValue(h,"boneTexture",bJ.boneTexture,p0)}}if(c.isBatchedMesh){if(EJ.setOptional(h,c,"batchingTexture"),EJ.setValue(h,"batchingTexture",c._matricesTexture,p0),EJ.setOptional(h,c,"batchingIdTexture"),EJ.setValue(h,"batchingIdTexture",c._indirectTexture,p0),EJ.setOptional(h,c,"batchingColorTexture"),c._colorsTexture!==null)EJ.setValue(h,"batchingColorTexture",c._colorsTexture,p0)}let A9=o.morphAttributes;if(A9.position!==void 0||A9.normal!==void 0||A9.color!==void 0)v.update(c,o,J9);if(t9||S0.receiveShadow!==c.receiveShadow)S0.receiveShadow=c.receiveShadow,EJ.setValue(h,"receiveShadow",c.receiveShadow);if((l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial)&&l.envMap===null&&f.environment!==null)rJ.envMapIntensity.value=f.environmentIntensity;if(rJ.dfgLUT!==void 0)rJ.dfgLUT.value=xY();if(t9){if(EJ.setValue(h,"toneMappingExposure",P.toneMappingExposure),S0.needsLights)XW(rJ,E8);if(L0&&l.fog===!0)Z0.refreshFogUniforms(rJ,L0);if(Z0.refreshMaterialUniforms(rJ,l,X0,K0,B.state.transmissionRenderTarget[z.id]),S0.needsLights&&S0.numLightProbeGrids>0){let bJ=k,nJ=0;for(let x9 of B.state.lightProbeGridArray){if(x9.texture===null)continue;bJ.textures[nJ]=x9.texture,bJ.min[nJ]=x9.boundingBox.min,bJ.max[nJ]=x9.boundingBox.max,bJ.resolution[nJ]=x9.resolution,nJ++}for(let x9 in bJ)bJ[x9].length=nJ;rJ.probesSH.value=bJ.textures,rJ.probesMin.value=bJ.min,rJ.probesMax.value=bJ.max,rJ.probesResolution.value=bJ.resolution}c6.upload(h,sK(S0),rJ,p0)}if(l.isShaderMaterial&&l.uniformsNeedUpdate===!0)c6.upload(h,sK(S0),rJ,p0),l.uniformsNeedUpdate=!1;if(l.isSpriteMaterial)EJ.setValue(h,"center",c.center);if(EJ.setValue(h,"modelViewMatrix",c.modelViewMatrix),EJ.setValue(h,"normalMatrix",c.normalMatrix),EJ.setValue(h,"modelMatrix",c.matrixWorld),l.uniformsGroups!==void 0){let bJ=l.uniformsGroups;for(let nJ=0,x9=bJ.length;nJ<x9;nJ++){let aK=bJ[nJ];N0.update(aK,J9),N0.bind(aK,J9)}}return J9}function XW(z,f){z.ambientLightColor.needsUpdate=f,z.lightProbe.needsUpdate=f,z.sunLights.needsUpdate=f,z.sunLightShadows.needsUpdate=f,z.directionalLights.needsUpdate=f,z.directionalLightShadows.needsUpdate=f,z.pointLights.needsUpdate=f,z.pointLightShadows.needsUpdate=f,z.spotLights.needsUpdate=f,z.spotLightShadows.needsUpdate=f,z.rectAreaLights.needsUpdate=f,z.hemisphereLights.needsUpdate=f}function qW(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return d},this.getActiveMipmapLevel=function(){return s},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(z,f,o){let l=w0.get(z);if(l.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,l.__autoAllocateDepthBuffer===!1)l.__useRenderToTexture=!1;w0.get(z.texture).__webglTexture=f,w0.get(z.depthTexture).__webglTexture=l.__autoAllocateDepthBuffer?void 0:o,l.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,f){let o=w0.get(z);o.__webglFramebuffer=f,o.__useDefaultFramebuffer=f===void 0},this.setRenderTarget=function(z,f=0,o=0){b=z,d=f,s=o;let l=null,c=!1,L0=!1;if(z){let R0=w0.get(z);if(R0.__useDefaultFramebuffer!==void 0){V0.bindFramebuffer(h.FRAMEBUFFER,R0.__webglFramebuffer),g.copy(z.viewport),e.copy(z.scissor),q0=z.scissorTest,V0.viewport(g),V0.scissor(e),V0.setScissorTest(q0),n=-1;return}else if(R0.__webglFramebuffer===void 0)p0.setupRenderTarget(z);else if(R0.__hasExternalTextures)p0.rebindTextures(z,w0.get(z.texture).__webglTexture,w0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let e0=z.depthTexture;if(R0.__boundDepthTexture!==e0){if(e0!==null&&w0.has(e0)&&(z.width!==e0.image.width||z.height!==e0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");p0.setupDepthRenderbuffer(z)}}let z0=z.texture;if(z0.isData3DTexture||z0.isDataArrayTexture||z0.isCompressedArrayTexture)L0=!0;let v0=w0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(v0[f]))l=v0[f][o];else l=v0[f];c=!0}else if(z.samples>0&&p0.useMultisampledRTT(z)===!1)l=w0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(v0))l=v0[o];else l=v0;g.copy(z.viewport),e.copy(z.scissor),q0=z.scissorTest}else g.copy(E0).multiplyScalar(X0).floor(),e.copy(k0).multiplyScalar(X0).floor(),q0=y0;if(o!==0)l=w;if(V0.bindFramebuffer(h.FRAMEBUFFER,l))V0.drawBuffers(z,l);if(V0.viewport(g),V0.scissor(e),V0.setScissorTest(q0),c){let R0=w0.get(z.texture);h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_CUBE_MAP_POSITIVE_X+f,R0.__webglTexture,o)}else if(L0){let R0=f;for(let z0=0;z0<z.textures.length;z0++){let v0=w0.get(z.textures[z0]);h.framebufferTextureLayer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+z0,v0.__webglTexture,o,R0)}}else if(z!==null&&o!==0){let R0=w0.get(z.texture);h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,R0.__webglTexture,o)}n=-1};function oK(z){let f=w0.get(z);if(f.__readFormat!==z.format||f.__readType!==z.type)f.__readFormat=z.format,f.__readType=z.type,f.__formatReadable=fJ.textureFormatReadable(z.format),f.__typeReadable=fJ.textureTypeReadable(z.type);return f}if(this.readRenderTargetPixels=function(z,f,o,l,c,L0,P0,R0=0){if(!(z&&z.isWebGLRenderTarget)){l0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let z0=w0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&P0!==void 0){if(z0=z0[P0],Array.isArray(z0))z0=z0[0]}if(z0){V0.bindFramebuffer(h.FRAMEBUFFER,z0);try{let v0=z.textures[R0],e0=v0.format,qJ=v0.type;if(z.textures.length>1)h.readBuffer(h.COLOR_ATTACHMENT0+R0);let T0=oK(v0);if(T0.__formatReadable===!1){l0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(T0.__typeReadable===!1){l0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(f>=0&&f<=z.width-l&&(o>=0&&o<=z.height-c))h.readPixels(f,o,l,c,Y0.convert(e0),Y0.convert(qJ),L0)}finally{let v0=b!==null?w0.get(b).__webglFramebuffer:null;V0.bindFramebuffer(h.FRAMEBUFFER,v0)}}},this.readRenderTargetPixelsAsync=async function(z,f,o,l,c,L0,P0,R0=0){if(!(z&&z.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let z0=w0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&P0!==void 0){if(z0=z0[P0],Array.isArray(z0))z0=z0[0]}if(z0)if(f>=0&&f<=z.width-l&&(o>=0&&o<=z.height-c)){V0.bindFramebuffer(h.FRAMEBUFFER,z0);let v0=z.textures[R0],e0=v0.format,qJ=v0.type;if(z.textures.length>1)h.readBuffer(h.COLOR_ATTACHMENT0+R0);let T0=oK(v0);if(T0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(T0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let FJ=h.createBuffer();h.bindBuffer(h.PIXEL_PACK_BUFFER,FJ),h.bufferData(h.PIXEL_PACK_BUFFER,L0.byteLength,h.STREAM_READ),h.readPixels(f,o,l,c,Y0.convert(e0),Y0.convert(qJ),0),h.bindBuffer(h.PIXEL_PACK_BUFFER,null);let pJ=b!==null?w0.get(b).__webglFramebuffer:null;V0.bindFramebuffer(h.FRAMEBUFFER,pJ);let wJ=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0);return h.flush(),await TU(h,wJ,4),h.bindBuffer(h.PIXEL_PACK_BUFFER,FJ),h.getBufferSubData(h.PIXEL_PACK_BUFFER,0,L0),h.bindBuffer(h.PIXEL_PACK_BUFFER,null),h.deleteBuffer(FJ),h.deleteSync(wJ),L0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,f=null,o=0){let l=Math.pow(2,-o),c=Math.floor(z.image.width*l),L0=Math.floor(z.image.height*l),P0=f!==null?f.x:0,R0=f!==null?f.y:0;p0.setTexture2D(z,0),h.copyTexSubImage2D(h.TEXTURE_2D,o,0,0,P0,R0,c,L0),V0.unbindTexture()},this.copyTextureToTexture=function(z,f,o=null,l=null,c=0,L0=0){let P0,R0,z0,v0,e0,qJ,T0,FJ,pJ,wJ=z.isCompressedTexture?z.mipmaps[L0]:z.image;if(o!==null)P0=o.max.x-o.min.x,R0=o.max.y-o.min.y,z0=o.isBox3?o.max.z-o.min.z:1,v0=o.min.x,e0=o.min.y,qJ=o.isBox3?o.min.z:0;else{let EJ=Math.pow(2,-c);if(P0=Math.floor(wJ.width*EJ),R0=Math.floor(wJ.height*EJ),z.isDataArrayTexture)z0=wJ.depth;else if(z.isData3DTexture)z0=Math.floor(wJ.depth*EJ);else z0=1;v0=0,e0=0,qJ=0}if(l!==null)T0=l.x,FJ=l.y,pJ=l.z;else T0=0,FJ=0,pJ=0;let TJ=Y0.convert(f.format),eJ=Y0.convert(f.type),S0;if(f.isData3DTexture)p0.setTexture3D(f,0),S0=h.TEXTURE_3D;else if(f.isDataArrayTexture||f.isCompressedArrayTexture)p0.setTexture2DArray(f,0),S0=h.TEXTURE_2D_ARRAY;else p0.setTexture2D(f,0),S0=h.TEXTURE_2D;V0.activeTexture(h.TEXTURE0),V0.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,f.flipY),V0.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),V0.pixelStorei(h.UNPACK_ALIGNMENT,f.unpackAlignment);let U9=V0.getParameter(h.UNPACK_ROW_LENGTH),MJ=V0.getParameter(h.UNPACK_IMAGE_HEIGHT),O8=V0.getParameter(h.UNPACK_SKIP_PIXELS),J9=V0.getParameter(h.UNPACK_SKIP_ROWS),a6=V0.getParameter(h.UNPACK_SKIP_IMAGES);V0.pixelStorei(h.UNPACK_ROW_LENGTH,wJ.width),V0.pixelStorei(h.UNPACK_IMAGE_HEIGHT,wJ.height),V0.pixelStorei(h.UNPACK_SKIP_PIXELS,v0),V0.pixelStorei(h.UNPACK_SKIP_ROWS,e0),V0.pixelStorei(h.UNPACK_SKIP_IMAGES,qJ);let t9=z.isDataArrayTexture||z.isData3DTexture,E8=f.isDataArrayTexture||f.isData3DTexture;if(z.isDepthTexture){let EJ=w0.get(z),rJ=w0.get(f),A9=w0.get(EJ.__renderTarget),bJ=w0.get(rJ.__renderTarget);V0.bindFramebuffer(h.READ_FRAMEBUFFER,A9.__webglFramebuffer),V0.bindFramebuffer(h.DRAW_FRAMEBUFFER,bJ.__webglFramebuffer);for(let nJ=0;nJ<z0;nJ++){if(t9)h.framebufferTextureLayer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,w0.get(z).__webglTexture,c,qJ+nJ),h.framebufferTextureLayer(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,w0.get(f).__webglTexture,L0,pJ+nJ);h.blitFramebuffer(v0,e0,v0+P0,e0+R0,T0,FJ,T0+P0,FJ+R0,h.DEPTH_BUFFER_BIT,h.NEAREST)}V0.bindFramebuffer(h.READ_FRAMEBUFFER,null),V0.bindFramebuffer(h.DRAW_FRAMEBUFFER,null)}else if(c!==0||z.isRenderTargetTexture||w0.has(z)){let EJ=w0.get(z),rJ=w0.get(f);V0.bindFramebuffer(h.READ_FRAMEBUFFER,p),V0.bindFramebuffer(h.DRAW_FRAMEBUFFER,S);for(let A9=0;A9<z0;A9++){if(t9)h.framebufferTextureLayer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,EJ.__webglTexture,c,qJ+A9);else h.framebufferTexture2D(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,EJ.__webglTexture,c);if(E8)h.framebufferTextureLayer(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,rJ.__webglTexture,L0,pJ+A9);else h.framebufferTexture2D(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,rJ.__webglTexture,L0);if(c!==0)h.blitFramebuffer(v0,e0,v0+P0,e0+R0,T0,FJ,T0+P0,FJ+R0,h.COLOR_BUFFER_BIT,h.NEAREST);else if(E8)h.copyTexSubImage3D(S0,L0,T0,FJ,pJ+A9,v0,e0,P0,R0);else h.copyTexSubImage2D(S0,L0,T0,FJ,v0,e0,P0,R0)}V0.bindFramebuffer(h.READ_FRAMEBUFFER,null),V0.bindFramebuffer(h.DRAW_FRAMEBUFFER,null)}else if(E8)if(z.isDataTexture||z.isData3DTexture)h.texSubImage3D(S0,L0,T0,FJ,pJ,P0,R0,z0,TJ,eJ,wJ.data);else if(f.isCompressedArrayTexture)h.compressedTexSubImage3D(S0,L0,T0,FJ,pJ,P0,R0,z0,TJ,wJ.data);else h.texSubImage3D(S0,L0,T0,FJ,pJ,P0,R0,z0,TJ,eJ,wJ);else if(z.isDataTexture)h.texSubImage2D(h.TEXTURE_2D,L0,T0,FJ,P0,R0,TJ,eJ,wJ.data);else if(z.isCompressedTexture)h.compressedTexSubImage2D(h.TEXTURE_2D,L0,T0,FJ,wJ.width,wJ.height,TJ,wJ.data);else h.texSubImage2D(h.TEXTURE_2D,L0,T0,FJ,P0,R0,TJ,eJ,wJ);if(V0.pixelStorei(h.UNPACK_ROW_LENGTH,U9),V0.pixelStorei(h.UNPACK_IMAGE_HEIGHT,MJ),V0.pixelStorei(h.UNPACK_SKIP_PIXELS,O8),V0.pixelStorei(h.UNPACK_SKIP_ROWS,J9),V0.pixelStorei(h.UNPACK_SKIP_IMAGES,a6),L0===0&&f.generateMipmaps===!0&&f.mipmapsAutoUpdate===!0)h.generateMipmap(S0);V0.unbindTexture()},this.initRenderTarget=function(z){if(w0.get(z).__webglFramebuffer===void 0)p0.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)p0.setTextureCube(z,0);else if(z.isData3DTexture)p0.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)p0.setTexture2DArray(z,0);else p0.setTexture2D(z,0);V0.unbindTexture()},this.resetState=function(){d=0,s=0,b=null,V0.reset(),G0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return x$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=YJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=YJ._getUnpackColorSpace()}}var JJ=32,F9=-0.34,B9=0.24,AJ=0,X6=4.35;function UJ(J){return J+0.5}function KJ(J){return-(J+0.5)}function BK(J){return J-0.5}function AK(J){return-J-0.5}function PH(J,Q,$){let K=BK(J),Z=AK(Q),U=$.originY+$.height-1;return{x:(K+0.5-$.originX)*$.tileSize,y:(U-Z+0.5)*$.tileSize}}function q6(J,Q,$){let K=$.originY+$.height-1,Z=J/$.tileSize+$.originX-0.5,U=K+0.5-Q/$.tileSize;return{x:UJ(Z),z:KJ(U)}}function HQ(J,Q){let $;switch(J){case 0:$=0;break;case 2:$=Math.PI*0.5;break;case 3:$=Math.PI;break;case 1:$=-Math.PI*0.5;break;default:$=0;break}let K=$-Q;if(K=Math.atan2(Math.sin(K),Math.cos(K)),K>=-Math.PI*0.25&&K<Math.PI*0.25)return 0;if(K>=Math.PI*0.25&&K<Math.PI*0.75)return 2;if(K<=-Math.PI*0.25&&K>-Math.PI*0.75)return 1;return 3}var r9={diorama:{pitch:0.74,dist:15.8,fov:38},scenic:{pitch:0.46,dist:12.6,fov:44},overview:{pitch:1.06,dist:24.5,fov:36}},IK=["diorama","scenic","overview"];class _K{camera;target=new y(0.5,0.3,-0.5);desiredTarget=new y(0.5,0.3,-0.5);yaw=0;desiredYaw=0;pitch=r9.diorama.pitch;desiredPitch=r9.diorama.pitch;dist=r9.diorama.dist;desiredDist=r9.diorama.dist;preset="diorama";snappedOnce=!1;raycaster=new e7;ndc=new C0;groundPlane=new V9(new y(0,1,0),0);hitPt=new y;projScratch=new y;projOut={x:0,y:0,visible:!1};cachedRect=null;constructor(){this.camera=new W9(r9.diorama.fov,1,1.2,260),this.applyCameraPose(0,0)}setCachedRect(J){this.cachedRect=J}getYawRad(){return this.yaw}getPreset(){return this.preset}getDistance(){return this.dist}setAspect(J){this.camera.aspect=Math.max(0.2,J),this.camera.updateProjectionMatrix()}cyclePreset(){let J=IK.indexOf(this.preset);this.preset=IK[(J+1)%IK.length];let Q=r9[this.preset];return this.desiredPitch=Q.pitch,this.desiredDist=Q.dist,this.camera.fov=Q.fov,this.camera.updateProjectionMatrix(),this.preset}rotateYaw(J){this.desiredYaw+=J}tiltPitch(J){this.desiredPitch=Math.max(0.32,Math.min(1.25,this.desiredPitch+J))}zoomBy(J){this.desiredDist=Math.max(7.5,Math.min(36,this.desiredDist+J))}reset(){this.preset="diorama",this.desiredYaw=0,this.desiredPitch=r9.diorama.pitch,this.desiredDist=r9.diorama.dist,this.camera.fov=r9.diorama.fov,this.camera.updateProjectionMatrix()}snapToTile(J,Q,$=0.35){let K=UJ(J),Z=KJ(Q);this.target.set(K,$,Z),this.desiredTarget.set(K,$,Z),this.snappedOnce=!0,this.applyCameraPose(0,0)}snapTo2DPx(J,Q,$){let K=q6(J,Q,$);this.target.set(K.x,0.35,K.z),this.desiredTarget.set(K.x,0.35,K.z),this.snappedOnce=!0,this.applyCameraPose(0,0)}update(J,Q,$,K,Z,U,H,W){let X=W.originX+2,q=W.originX+W.width-2,G=W.originY+2,Y=W.originY+W.height-2,F=Math.max(X,Math.min(q,Q)),N=Math.max(G,Math.min(Y,$));if(this.desiredTarget.set(UJ(F),K,KJ(N)),!this.snappedOnce)this.target.copy(this.desiredTarget),this.yaw=this.desiredYaw,this.pitch=this.desiredPitch,this.dist=this.desiredDist,this.snappedOnce=!0;else{let V=1-Math.exp(-J*(Z?10:7.5)),M=1-Math.exp(-J*14);this.target.lerp(this.desiredTarget,V),this.yaw+=(this.desiredYaw-this.yaw)*M,this.pitch+=(this.desiredPitch-this.pitch)*M,this.dist+=(this.desiredDist-this.dist)*M}this.applyCameraPose(U*0.025,H*0.025)}applyCameraPose(J,Q){let $=this.dist*Math.cos(this.pitch),K=this.target.x+$*Math.sin(this.yaw)+J,Z=this.target.y+this.dist*Math.sin(this.pitch)+Q,U=this.target.z+$*Math.cos(this.yaw);this.camera.position.set(K,Z,U),this.camera.lookAt(this.target.x,this.target.y+0.15,this.target.z),this.camera.updateMatrixWorld()}viewTiles(){let J=Math.max(18,this.dist*1.65);return{w:J*Math.max(1,this.camera.aspect),h:J*1.2}}screenToGround(J,Q,$){let K=this.cachedRect&&this.cachedRect.width>1?this.cachedRect:$.getBoundingClientRect();if(this.ndc.x=(J-K.left)/Math.max(1,K.width)*2-1,this.ndc.y=-((Q-K.top)/Math.max(1,K.height))*2+1,this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.groundPlane,this.hitPt))return this.hitPt;return this.target}screenToTile(J,Q,$){let K=this.screenToGround(J,Q,$);return{x:Math.round(BK(K.x)),y:Math.round(AK(K.z))}}screenToWorldPx(J,Q,$,K){let Z=this.screenToGround(J,Q,$);return PH(Z.x,Z.z,K)}projectWorldToClientScratch(J,Q,$,K){return this.projScratch.set(J,Q,$).project(this.camera),this.projOut.x=K.left+(this.projScratch.x*0.5+0.5)*K.width,this.projOut.y=K.top+(-this.projScratch.y*0.5+0.5)*K.height,this.projOut.visible=this.projScratch.z>=-1&&this.projScratch.z<=1,this.projOut}projectWorldToClient(J,Q,$,K){let Z=this.projectWorldToClientScratch(J,Q,$,K);return{x:Z.x,y:Z.y,visible:Z.visible}}}var gY=["✎ •","✎ ••","✎ •••"];class SK{textures;group=new f0;busPassengers=[];cablePassengers=[];pool=[];labelPool=[];labelCount=0;activeCount=0;textWidthCache=new Map;shadowGeo=new E9(0.34,14);shadowMat=new h0({color:592656,transparent:!0,opacity:0.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});fallbackMat=new h0({color:16111470,side:zJ});constructor(J){this.textures=J;this.group.name="Characters3D",this.shadowGeo.rotateX(-Math.PI/2)}allocSlot(J){let Q=this.pool[J];if(!Q){let $=new f0,K=new NJ(1.06,1.06),Z=new m(K,this.fallbackMat);Z.castShadow=!0,Z.receiveShadow=!1,Z.position.set(0,0.54,0);let U=new m(this.shadowGeo,this.shadowMat);U.position.set(0,0.022,0),U.renderOrder=2;let H=new m(new NJ(zK/JJ,CK/JJ),this.fallbackMat),W=new m(new NJ(zK/JJ,CK/JJ),this.fallbackMat);H.castShadow=!0;let X=new m(this.accGeo,this.fallbackMat);X.visible=!1,Z.add(X),$.add(U,H,W,Z),this.group.add($),Q={root:$,spriteMesh:Z,spriteGeo:K,shadowMesh:U,accMesh:X,rideBack:H,rideFront:W,rideKey:-1,lastSprite:"",lastCol:-1,lastRow:-1,lastSx:-1,lastSy:-1,lastCrop:0},this.pool.push(Q)}return Q.root.visible=!0,Q}accGeo=new NJ(1,1);accMats=new Map;accessoryMat(J){let Q=this.accMats.get(J);if(!Q){let $=new BJ(TK(J));$.colorSpace=CJ,$.magFilter=$.minFilter=i0,$.generateMipmaps=!1,Q=new h0({map:$,alphaTest:0.5,side:zJ}),this.accMats.set(J,Q)}return Q}pushLabel(J,Q,$,K,Z,U,H,W,X,q){let G=this.labelPool[this.labelCount];if(!G)G={wx:J,wy:Q,wz:$,name:K,chat:Z,isLocal:U,isNpc:H,talking:W,thought:X,distSq:q},this.labelPool.push(G);else G.wx=J,G.wy=Q,G.wz=$,G.name=K,G.chat=Z,G.isLocal=U,G.isNpc=H,G.talking=W,G.thought=X,G.distSq=q;this.labelCount++}groundElevation(J,Q,$){if(!$)return AJ;let K=Math.round(J),Z=Math.round(Q);if(iJ($,K,Z)!=="B")return AJ;let H=(G)=>G!=="W"&&G!=="B"&&G!=="R",W=J-K+0.5,X=Q-Z+0.5,q=1;if(H(iJ($,K,Z+1)))q=Math.min(q,Math.max(0.08,1-X));if(H(iJ($,K,Z-1)))q=Math.min(q,Math.max(0.08,X));if(H(iJ($,K-1,Z)))q=Math.min(q,Math.max(0.08,W));if(H(iJ($,K+1,Z)))q=Math.min(q,Math.max(0.08,1-W));return AJ+B9*q}update(J,Q,$,K=30){let{now:Z,skins:U,sprites:H,entities:W,local:X,renderX:q,renderY:G,myName:Y,mySkinIdx:F,myVehicle:N,myTyping:V,mySitting:M,dialogueOpen:E,transport:D,busSystem:L,easterEggs:k,tilemap:R}=J,B=R?.getData()??null,_=Math.sin(Q),O=Math.cos(Q),A=Boolean(J.weather?.sunlit(Z));this.activeCount=0,this.labelCount=0,this.busPassengers.length=0,this.cablePassengers.length=0;let P=(C,w,p,S,d,s,b,n,x,g,e,q0,a,r,U0,K0,X0,J0)=>{let H0=this.allocSlot(this.activeCount++),E0=(J0%17-8)*0.0026,k0=x?0.14:0,y0=UJ(C)+_*E0,x0=KJ(w)+k0+O*E0,n0=this.groundElevation(C,w,B);H0.root.position.set(y0,n0,x0);let u0=yH(p,U0,d);if(u0)y0=UJ(u0.bx)+u0.dx/JJ,x0=KJ(u0.by)+0.62,n0+=u0.up/JJ-0.3,H0.root.position.set(y0,n0,x0);H0.root.scale.setScalar(g);let a0=HQ(S,Q),RJ=1,QJ=wH(n),GJ=x?0:QJ.crop;if(!x&&(n===0||QJ.walks)&&d&&b<0.65)RJ=s?2:0;let WJ=H.get(p),IJ=p.startsWith("touhou/"),xJ=IJ&&WJ?WJ.h/JJ-1.06:0;if(WJ){let I=this.textures.getLitAtlasMaterial(WJ.img,"char");if(H0.spriteMesh.material!==I)H0.spriteMesh.material=I;if(H0.lastSprite!==p||H0.lastCol!==RJ||H0.lastRow!==a0||H0.lastSx!==WJ.sx||H0.lastSy!==WJ.sy||H0.lastCrop!==GJ){if(IJ)this.textures.applySpriteRefUV(H0.spriteGeo,WJ);else this.textures.applyCharFrameUV(H0.spriteGeo,WJ,RJ,a0,GJ);H0.spriteMesh.scale.set(IJ?WJ.w/JJ/1.06:1,IJ?WJ.h/JJ/1.06:1-GJ/32,1),H0.lastSprite=p,H0.lastCol=RJ,H0.lastRow=a0,H0.lastSx=WJ.sx,H0.lastSy=WJ.sy,H0.lastCrop=GJ}}let h=n!==0&&!x?J.toys?.riding?.fx.leanOf(r?0:J0)??0:0;H0.spriteMesh.rotation.set(0,Q,-h);let OJ=hH(p,U0,d,K0,n!==0||x,A);if(H0.accMesh.visible=OJ!==null,OJ){let I=TK(OJ),u=xH(OJ,S,Z);H0.accMesh.material=this.accessoryMat(OJ),H0.accMesh.scale.set(I.width/JJ,I.height/JJ,1),H0.accMesh.position.set((u.x+I.width/2)/JJ,-(u.y+I.height/2)/JJ,0.02)}let s0=!x&&n!==0,fJ=s0&&QJ.hover?Math.sin($*0.004+C)*0.045:0,V0=s0?(QJ.lift+GJ/2)/JJ:0,t0=x?0.18:0;H0.spriteMesh.position.y=0.54+xJ/2+e+V0+fJ+t0,H0.shadowMesh.visible=!x&&!u0,H0.shadowMesh.scale.setScalar(s0?1.28:Math.max(0.55,1-e*0.35));let w0=!s0?0:a0===2?QJ.seat:a0===1?-QJ.seat:0;H0.spriteMesh.position.x=O*w0/JJ,H0.spriteMesh.position.z=-_*w0/JJ;let p0=s0?jH((I)=>H.get(I),n):null;if(H0.rideBack.visible=H0.rideFront.visible=p0!==null,p0){let I=d&&b>=0.5?1:0,u=n*16+a0*2+I;for(let W0 of[!1,!0]){let Z0=W0?H0.rideFront:H0.rideBack;if(H0.rideKey!==u)Z0.material=this.textures.getLitAtlasMaterial(p0.img,"char"),this.textures.applySpriteRefUV(Z0.geometry,vH(p0,a0,I,W0),a0===1);let F0=W0?0.024:-0.024;Z0.position.set(_*F0,SH/JJ+e+fJ,O*F0),Z0.rotation.set(0,Q,-h)}H0.rideKey=u}let gJ=C-q,T=w-G;this.pushLabel(y0,n0+1.24*Math.max(0.6,g>1||r?g:1)+Math.max(0,xJ)+e+V0+t0+(OJ==="parasol"?bH/JJ:0)+(J.toys?J.toys.headroom(r?0:J0)/JJ:0),x0,q0,a,r,U0,K0,X0,gJ*gJ+T*T)};for(let C of W.values()){if(C.isNpc&&C.sitting){let s=F6(U,C.skinIdx),b=Z<C.chatUntil?C.chatText:"";if(C.moving){let n=gH(C.vehicle,C.stepParity);this.cablePassengers.push({lineIdx:n.lineIdx,cabinIdx:n.cabinIdx,name:C.name,sprite:s,chat:b})}else{let n=mH(C.vehicle,C.stepParity);this.busPassengers.push({busIdx:n.busIdx,seatIdx:n.seatIdx,name:C.name,sprite:s,chat:b})}continue}if(J.toys?.isAloft(C.id))continue;if(Math.abs(C.x-q)>K||Math.abs(C.y-G)>K)continue;let w=pH(C.name,C.isNpc);if(w&&(J.unnoticedAlpha??1)<0.4)continue;if(J.toys&&J.toys.alphaOf(C.id,Z)<0.3)continue;let p=(Z-C.spawnedAt)/180,S=p>=1?1:1-Math.pow(1-Math.max(0,p),3),d=F6(U,C.skinIdx);P(C.x,C.y,d,J.toys?J.toys.dirOf(C.id,C.dir,Z):C.dir,C.moving,C.stepParity,C.animTime%1,C.sitting?C.vehicle:PK(C.vehicle,C.id,Z,C.kit),C.sitting,J.toys?S*J.toys.sizeOf(C.id,Z):S,J.toys?(J.toys.hopPx(C.id,Z)+(J.toys.riding?.fx.hopPx(C.id,Z)??0))/JJ:0,w||TH(C.skinIdx)?"":C.name,Z<C.chatUntil?C.chatText:fH(d,C.isNpc,C.moving||C.talking),!1,C.isNpc,C.talking,C.thought&&!w,C.id)}if(!(Boolean(D?.hidesGroundPlayer())||Boolean(L?.isRiding()))){let C=(k?k.getPlayerBouncePx(Z):0)+(J.toys?J.toys.hopPx(0,Z)+(J.toys.riding?.fx.hopPx(0,Z)??0):0),w=F6(U,F);P(q,G,w,J.toys?J.toys.dirOf(0,X.dir,Z):X.dir,X.moving,X.stepParity,X.stepProgress,PK(N,0,Z),M,J.toys?J.toys.sizeOf(0,Z):1,C/JJ,Y,Z<X.chatUntil?X.chatText:"",!0,!1,E,V,0)}for(let C=this.activeCount;C<this.pool.length;C++)this.pool[C].root.visible=!1}measureCached(J,Q,$){let K=this.textWidthCache.get(Q);if(K!==void 0)return K;if(this.textWidthCache.size>400)this.textWidthCache.clear();let Z=Math.ceil(J.measureText($).width);return this.textWidthCache.set(Q,Z),Z}drawHudOverlay(J,Q,$,K,Z,U,H,W){J.setTransform(K,0,0,K,0,0),J.clearRect(0,0,Q,$);let X=this.labelCount>26?260:580,q=document.body.classList.contains("talking");J.font="700 12px ui-monospace, Menlo, monospace",J.textAlign="center",J.textBaseline="middle";for(let Y=0;Y<this.labelCount;Y++){let F=this.labelPool[Y];if(!F.name)continue;if(!F.isLocal&&!F.chat&&F.distSq>X)continue;let N=U.projectWorldToClientScratch(F.wx,F.wy,F.wz,Z);if(!N.visible)continue;let V=N.x-Z.left,M=N.y-Z.top;if(V<-80||V>Q+80||M<46||M>$+20)continue;J.lineJoin="round",J.lineWidth=4,J.strokeStyle="#2b2020",J.strokeText(F.name,V,M+0.5),J.fillStyle=F.isLocal?"#fde68a":F.isNpc?"#fffaf0":"#c9ecff",J.fillText(F.name,V,M+0.5)}J.font="600 11.5px system-ui, -apple-system, sans-serif";let G=(Y,F,N)=>{let V=N.length>52?`${N.slice(0,51)}…`:N,M=this.measureCached(J,`b:${V}`,V),E=Math.min(270,M+16),D=22,L=Math.round(Y-E/2),k=Math.round(F-22-12);J.fillStyle="#f7efdc",J.strokeStyle="#2b2020",J.lineWidth=1.25,J.beginPath(),J.roundRect(L,k,E,22,2),J.fill(),J.stroke(),J.beginPath(),J.moveTo(Y-4,k+22),J.lineTo(Y+4,k+22),J.lineTo(Y,k+22+5),J.closePath(),J.fill(),J.fillStyle="#1c1917",J.fillText(V,Y,k+11+0.5,E-10)};for(let Y=0;Y<this.labelCount;Y++){let F=this.labelPool[Y],N=F.chat?F.chat:F.thought?gY[Math.floor(H/350)%3]:F.talking&&!(q&&(F.isLocal||F.isNpc&&F.distSq<12))?"•••":"";if(!N)continue;let V=U.projectWorldToClientScratch(F.wx,F.wy+0.12,F.wz,Z);if(!V.visible)continue;let M=V.x-Z.left,E=V.y-Z.top;if(M<-120||M>Q+120||E<52||E>$)continue;G(M,E,N)}if(W)for(let Y=0;Y<W.length;Y++){let F=W[Y],N=U.projectWorldToClientScratch(F.wx,F.wy,F.wz,Z);if(!N.visible)continue;let V=N.x-Z.left,M=N.y-Z.top;if(V<-120||V>Q+120||M<52||M>$)continue;G(V,M,`${F.speaker}: ${F.text}`)}}dispose(){for(let J of this.pool)J.spriteGeo.dispose();this.pool.length=0,this.shadowGeo.dispose(),this.accGeo.dispose();for(let J of this.accMats.values())J.map?.dispose(),J.dispose();this.shadowMat.dispose(),this.fallbackMat.dispose();for(let J of this.pool)J.rideBack.geometry.dispose(),J.rideFront.geometry.dispose()}}function oJ(J,Q=!1,$=!0){if(J.length===0)return null;let K=0,Z=0;for(let N=0;N<J.length;N++){let V=J[N],M=V.attributes.position;if(!M)continue;K+=M.count,Z+=V.index?V.index.count:M.count}if(K===0)return null;let U=new Float32Array(K*3),H=new Float32Array(K*3),W=$?new Float32Array(K*2):null,X=Q?new Float32Array(K*3):null,q=new Uint32Array(Z),G=0,Y=0;for(let N=0;N<J.length;N++){let V=J[N],M=V.attributes.position;if(!M)continue;let E=M.count;for(let L=0;L<E;L++){let k=(G+L)*3;U[k]=M.getX(L),U[k+1]=M.getY(L),U[k+2]=M.getZ(L)}let D=V.attributes.normal;if(D)for(let L=0;L<E;L++){let k=(G+L)*3;H[k]=D.getX(L),H[k+1]=D.getY(L),H[k+2]=D.getZ(L)}else for(let L=0;L<E;L++)H[(G+L)*3+1]=1;if(W){let L=V.attributes.uv;if(L)for(let k=0;k<E;k++){let R=(G+k)*2;W[R]=L.getX(k),W[R+1]=L.getY(k)}}if(X){let L=V.attributes.color;if(L)for(let k=0;k<E;k++){let R=(G+k)*3;X[R]=L.getX(k),X[R+1]=L.getY(k),X[R+2]=L.getZ(k)}else for(let k=0;k<E;k++){let R=(G+k)*3;X[R]=1,X[R+1]=1,X[R+2]=1}}if(V.index){let L=V.index;for(let k=0;k<L.count;k++)q[Y++]=L.getX(k)+G}else for(let L=0;L<E;L++)q[Y++]=G+L;G+=E}let F=new vJ;if(F.setAttribute("position",new jJ(U,3)),F.setAttribute("normal",new jJ(H,3)),W)F.setAttribute("uv",new jJ(W,2));if(X)F.setAttribute("color",new jJ(X,3));return F.setIndex(new jJ(q,1)),F}function v8(J,Q){let $=J.attributes.position.count,K=new B0(Q),Z=new Float32Array($*3);for(let U=0;U<$;U++)Z[U*3]=K.r,Z[U*3+1]=K.g,Z[U*3+2]=K.b;return J.setAttribute("color",new jJ(Z,3)),J}function wK(J,Q,$){let K=J.attributes.uv;if(!K)return J;for(let Z=0;Z<K.count;Z++)K.setXY(Z,K.getX(Z)*Q,K.getY(Z)*$);return K.needsUpdate=!0,J}function LJ(J){J.updateMatrixWorld(!0),J.traverse((Q)=>{Q.matrixAutoUpdate=!1})}function pY(J){return Boolean(J&&(J.endsWith("lotus_boat.png")||J.endsWith("ice_floe.png")||J.endsWith("yukari_gap_rift.png")))}function mY(J){return Boolean(J&&(J.endsWith("ice_floe.png")||J.endsWith("lotus_boat.png")||J.endsWith("geyser_vent.png")))}function uY(J){return Boolean(J&&(J.endsWith("floating_torii.png")||J.endsWith("gap_station.png")||J.endsWith("palanquin_anchor.png")||J.endsWith("dragon_statue.png")||J.endsWith("hisoutensoku_statue.png")||J.endsWith("hakurei_onsen.png")||J.endsWith("sunflower_arbor.png")||J.endsWith("festival_yagura.png")||J.endsWith("saigyou_gazebo.png")||J.endsWith("myouren_bell_pavilion.png")||J.endsWith("scarlet_gatehouse.png")))}function dY(J){return Boolean(J&&(J.endsWith("torii_gate.png")||J.endsWith("garden_fence.png")||J.endsWith("festival_dango_stall.png")||J.endsWith("kingyo_stall.png")||J.endsWith("suzunaan_bookstall.png")||J.endsWith("terakoya_desk.png")||J.endsWith("outside_vending.png")||J.endsWith("ema_wish_rack.png")||J.endsWith("notice_board.png")||J.endsWith("kappa_waterwheel.png")||J.endsWith("boat_pier.png")||J.endsWith("fishing_deck.png")))}function lY(J){return Boolean(J&&(J.endsWith("hakurei_onsen.png")||J.endsWith("sunflower_arbor.png")))}class jK{textures;group=new f0;lightAnchors=[];dragonEyeMat=new h0({color:16777215});buildVersion=0;buildingsGroup=new f0;propsGroup=new f0;doorsGroup=new f0;clickRingMesh;clickRingMat;flatBobbers=[];billboardUniforms=[];doorMats=[];doorChevronsInst=null;builtWorldVer=-1;builtSpriteVer=-1;builtDoorsVer=-1;shadowGeo=new E9(0.5,14);windowGroup=new f0;windowMats=[];windowTextures=[];shadowMat=new h0({color:592656,transparent:!0,opacity:0.27,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});ownedGeos=[];ownedMats=[];ownedInstanced=[];doorGeos=[];bespokeBuilder=null;onBeforeRebuild=null;constructor(J){this.textures=J;this.group.name="Entities3D",this.shadowGeo.rotateX(-Math.PI/2),this.group.add(this.buildingsGroup),this.group.add(this.propsGroup),this.group.add(this.doorsGroup);let Q=new Y9(0.18,0.34,24);Q.rotateX(-Math.PI/2),this.clickRingMat=new h0({color:16777215,transparent:!0,opacity:0,side:zJ,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),this.clickRingMesh=new m(Q,this.clickRingMat),this.clickRingMesh.visible=!1,this.clickRingMesh.renderOrder=5,this.group.add(this.clickRingMesh,this.windowGroup)}setBespokeLandmarkBuilder(J,Q){this.bespokeBuilder=J,this.onBeforeRebuild=Q??null,this.builtWorldVer=-1}clearGroup(J){while(J.children.length>0)J.remove(J.children[0])}disposeOwned(){for(let J of this.ownedInstanced)J.dispose();for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();this.ownedInstanced.length=0,this.ownedGeos.length=0,this.ownedMats.length=0}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}addWindowPane(J,Q,$,K,Z){let U=cH(J,Q);if(!U)return;let H=new BJ(U);H.colorSpace=CJ,H.magFilter=H.minFilter=i0,H.generateMipmaps=!1;let W=this.trackMat(new h0({map:H,transparent:!0,opacity:0,depthWrite:!1})),X=Q.w/JJ,q=Q.h/JJ,G=new m(this.trackGeo(new NJ(X,q)),W);G.position.set($,K+q*0.5,Z+0.012),LJ(G),this.windowTextures.push(H),this.windowMats.push(W),this.windowGroup.add(G)}trackInst(J){return this.ownedInstanced.push(J),J}ensureBuilt(J,Q,$,K,Z){let U=$.loadedVersion,H=dH();if(this.builtDoorsVer!==H)this.builtDoorsVer=H,this.rebuildDoors();if(this.builtWorldVer===Z&&this.builtSpriteVer===U)return;this.builtWorldVer=Z,this.builtSpriteVer=U,this.buildVersion++,this.clearGroup(this.buildingsGroup),this.clearGroup(this.propsGroup),this.clearGroup(this.windowGroup);for(let R of this.windowTextures)R.dispose();this.windowTextures.length=0,this.windowMats.length=0,this.disposeOwned(),this.onBeforeRebuild?.(),this.flatBobbers.length=0,this.billboardUniforms.length=0,this.lightAnchors.length=0;let W=[],X=[],q=[],G=new Map,Y=[],F=[],N=[],V=[],M=new Map,E=new Map,D=new Map,L=new VJ,k=(R,B,_,O,A)=>{L.position.set(R,B,_),L.rotation.set(0,0,0),L.scale.set(O,1,A),L.updateMatrix(),W.push(L.matrix.clone())};for(let R=0;R<J.length;R++){let B=J[R],_=B.sprite;if(!_)continue;let O=$.get(_),A=UJ(B.x+(B.offX??0)),P=KJ(B.y+(B.offY??0)),j=this.tileBaseY(B.x,B.y,K);if(this.bespokeBuilder){let U0=this.bespokeBuilder(B,A,j,P,O,this.textures);if(U0){if(LJ(U0),this.buildingsGroup.add(U0),this.collectLightAnchor(_,A,j,P),O&&!_.endsWith("scarlet_clock_tower.png"))this.addWindowPane(_,O,A,j,P+0.46);continue}}if(!O)continue;let C=B.footprint??[[0,0]],w=0,p=0,S=0,d=0;for(let[U0,K0]of C){if(U0<w)w=U0;if(U0>p)p=U0;if(K0<S)S=K0;if(K0>d)d=K0}let s=Math.max(1,p-w+1),b=Math.max(1.4,d-S+1),n=KJ(B.y+S+(B.offY??0))+0.42,x=n-b*0.5,g=O.w/JJ,e=O.h/JJ,q0=lY(_)?P-0.14:n+0.04,a=new NJ(g,e);this.textures.applySpriteRefUV(a,O,Boolean(B.flipX)),a.translate(A,j+e*0.5,q0);let r=G.get(O.img);if(!r)r=[],G.set(O.img,r);if(r.push(a),this.addWindowPane(_,O,A,j,q0),_.endsWith("dragon_statue.png"))for(let[U0,K0]of nH){let X0=new m(this.trackGeo(new NJ(3/JJ,2/JJ)),this.dragonEyeMat);X0.position.set(A+(U0+1.5-O.w/2)/JJ,j+(O.h-K0-1)/JJ,q0+0.02),this.buildingsGroup.add(X0)}if(!uY(_)){let U0=this.textures.sampleBuildingPalette(_,O),K0=Math.max(1.2,Math.min(g*0.86,s*0.94)),X0=Math.max(1.35,b*0.92),J0=e*0.52,H0=e*0.28,E0=A,k0=X0+0.06,y0=Math.min(x-0.04,n-0.04-k0*0.5),x0=new M0(K0+0.14,0.16,k0);x0.translate(E0,j+0.08,y0),Y.push(x0);let n0=Math.min(x-0.06,n-0.04-X0*0.5),u0=new M0(K0,J0,X0);wK(u0,Math.max(1,Math.round(K0*0.5)),1),v8(u0,U0.wallHex),u0.translate(E0,j+0.12+J0*0.5,n0),F.push(u0);let a0=Math.max(0.28,Math.min(K0,X0)*0.28),RJ=Math.max(K0,X0)*0.74,QJ=new c0(a0,RJ,H0,4,1);QJ.rotateY(Math.PI/4);let GJ=(K0+0.34)/(Math.max(K0,X0)*1.04),WJ=(X0+0.12)/(Math.max(K0,X0)*1.04);QJ.scale(GJ,1,WJ);let IJ=RJ*Math.SQRT1_2*WJ,xJ=Math.min(n0,n-0.04-IJ);wK(QJ,Math.max(1,Math.round(K0*0.65)),Math.max(1,Math.round(X0*0.65))),v8(QJ,U0.roofHex),QJ.translate(E0,j+0.12+J0+H0*0.48,xJ),N.push(QJ);let h=Math.max(0.4,a0*1.35*GJ),OJ=new M0(h,0.11,0.16);v8(OJ,U0.accentHex),OJ.translate(E0,j+0.12+J0+H0+0.02,xJ),V.push(OJ),k(E0,j+0.014,x,K0*1.12,X0*1.12)}else k(A,j+0.014,n-0.35,Math.max(1.2,g*0.72),Math.max(1,b*0.7));this.collectLightAnchor(_,A,j,n)}for(let[R,B]of G){let _=oJ(B,!1,!0);for(let O of B)O.dispose();if(_){let O=new m(this.trackGeo(_),this.textures.getLitAtlasMaterial(R,"bldg"));O.castShadow=!1,O.receiveShadow=!1,LJ(O),this.buildingsGroup.add(O)}}if(Y.length>0){let R=oJ(Y,!1,!1);for(let B of Y)B.dispose();if(R){let B=this.trackMat(new o0({color:6709594})),_=new m(this.trackGeo(R),B);_.receiveShadow=!0,LJ(_),this.buildingsGroup.add(_)}}if(F.length>0){let R=oJ(F,!0,!0);for(let B of F)B.dispose();if(R){let B=this.trackMat(new o0({map:this.textures.getNeutralWallTexture(),vertexColors:!0})),_=new m(this.trackGeo(R),B);_.castShadow=!0,_.receiveShadow=!0,LJ(_),this.buildingsGroup.add(_)}}if(N.length>0){let R=oJ(N,!0,!0);for(let B of N)B.dispose();if(R){let B=this.trackMat(new o0({map:this.textures.getNeutralRoofTexture(),vertexColors:!0})),_=new m(this.trackGeo(R),B);_.castShadow=!0,_.receiveShadow=!0,LJ(_),this.buildingsGroup.add(_)}}if(V.length>0){let R=oJ(V,!0,!1);for(let B of V)B.dispose();if(R){let B=this.trackMat(new o0({vertexColors:!0})),_=new m(this.trackGeo(R),B);LJ(_),this.buildingsGroup.add(_)}}for(let R=0;R<Q.length;R++){let B=Q[R],_=B.sprite;if(!_)continue;let O=UJ(B.x+(B.offX??0)),A=KJ(B.y+(B.offY??0)),P=this.tileBaseY(B.x,B.y,K);if(_.endsWith("wooden_bench.png")){X.push({wx:O,by:P,wz:A}),k(O,P+0.014,A,1.32,0.56);continue}if(_.endsWith("kappa_cable_tower.png")){q.push({wx:O,by:P,wz:A});continue}let j=$.get(_);if(this.bespokeBuilder){let n=this.bespokeBuilder(B,O,P,A,j,this.textures);if(n){LJ(n),this.propsGroup.add(n),this.collectLightAnchor(_,O,P,A);continue}}if(!j)continue;let C=j.w/JJ,w=j.h/JJ,p=mY(_),S=pY(_),d=_.endsWith("yukari_gap_rift.png"),s=((B.x*73+B.y*137+R*19&31)-15.5)*0.0029,b=A+s;if(p){let n=new NJ(C,w);this.textures.applySpriteRefUV(n,j,Boolean(B.flipX)),n.rotateX(-Math.PI/2);let x=P<AJ-0.05?P+0.068:P+0.038;if(S){let g=new m(this.trackGeo(n),this.textures.getFlatDecalAtlasMaterial(j.img));g.position.set(O,x,A),g.renderOrder=4,this.propsGroup.add(g),this.flatBobbers.push({mesh:g,baseY:x,phase:B.x*0.9+B.y*0.5})}else{n.translate(O,x,A);let g=E.get(j.img);if(!g)g=[],E.set(j.img,g);g.push(n)}}else if(dY(_)){let n=_.endsWith("notice_board.png")||_.endsWith("ema_wish_rack.png")?0.08:0,x=new NJ(C,w);this.textures.applySpriteRefUV(x,j,Boolean(B.flipX)),x.translate(O,P+w*0.5,b+n);let g=M.get(j.img);if(!g)g=[],M.set(j.img,g);if(g.push(x),!d&&P>=AJ-0.05)k(O,P+0.014,A,Math.max(0.45,C*0.58),Math.max(0.38,C*0.4))}else{let n=this.textures.getDrawableDimensions(j.img),x=0.25/n.w,g=0.25/n.h,e=j.sx/n.w+x,q0=(j.sx+j.w)/n.w-x;if(B.flipX){let K0=e;e=q0,q0=K0}let a=j.sy/n.h+g,r=(j.sy+j.h)/n.h-g,U0=D.get(j.img);if(!U0)U0=[],D.set(j.img,U0);if(U0.push({wx:O,wy:P+w*0.5,wz:b,w:C,h:w,u0:e,vTop:a,u1:q0,vBot:r,bobPhase:S?B.x*0.9+B.y*0.4:-1000,unlit:d}),!d&&P>=AJ-0.05&&K&&iJ(K,B.x,B.y)!=="R")k(O,P+0.014,A,Math.max(0.45,C*0.56),Math.max(0.38,C*0.4))}this.collectLightAnchor(_,O,P,A)}for(let[R,B]of M){let _=oJ(B,!1,!0);for(let O of B)O.dispose();if(_){let O=new m(this.trackGeo(_),this.textures.getLitAtlasMaterial(R,"prop"));O.castShadow=!1,O.receiveShadow=!1,LJ(O),this.propsGroup.add(O)}}for(let[R,B]of E){let _=oJ(B,!1,!0);for(let O of B)O.dispose();if(_){let O=new m(this.trackGeo(_),this.textures.getFlatDecalAtlasMaterial(R));O.renderOrder=4,O.castShadow=!1,O.receiveShadow=!1,LJ(O),this.propsGroup.add(O)}}for(let[R,B]of D){let _=B.filter((A)=>!A.unlit),O=B.filter((A)=>A.unlit);if(_.length>0)this.emitInstancedBillboards(R,_,!1);if(O.length>0)this.emitInstancedBillboards(R,O,!0)}if(X.length>0)this.emitInstancedBenches(X);if(q.length>0)this.emitInstancedCableTowers(q);if(W.length>0){let R=this.trackInst(new yJ(this.shadowGeo,this.shadowMat,W.length));for(let B=0;B<W.length;B++)R.setMatrixAt(B,W[B]);R.renderOrder=1,R.frustumCulled=!1,LJ(R),this.propsGroup.add(R)}}emitInstancedBillboards(J,Q,$){let K=Q.length;if(K===0)return;let Z=this.trackGeo(new NJ(1,1)),U=new Float32Array(K*2),H=new Float32Array(K*4),W=new Float32Array(K);for(let N=0;N<K;N++){let V=Q[N];U[N*2]=V.w,U[N*2+1]=V.h,H[N*4]=V.u0,H[N*4+1]=V.vTop,H[N*4+2]=V.u1,H[N*4+3]=V.vBot,W[N]=V.bobPhase}Z.setAttribute("aSize",new Z8(U,2)),Z.setAttribute("aUvRect",new Z8(H,4)),Z.setAttribute("aBobPhase",new Z8(W,1));let X={uCamYaw:{value:0},uBobTime:{value:0}};this.billboardUniforms.push(X);let q=this.textures.getTextureForDrawable(J),G=this.trackMat($?new h0({map:q,alphaTest:0.42,transparent:!1,side:zJ}):new o0({map:q,alphaTest:0.42,transparent:!1,side:zJ}));G.onBeforeCompile=(N)=>{N.uniforms.uCamYaw=X.uCamYaw,N.uniforms.uBobTime=X.uBobTime;let V=`attribute vec2 aSize;
attribute vec4 aUvRect;
attribute float aBobPhase;
uniform float uCamYaw;
uniform float uBobTime;
`+N.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
             #ifdef USE_MAP
               vMapUv = vec2(mix(aUvRect.x, aUvRect.z, uv.x), mix(aUvRect.w, aUvRect.y, uv.y));
             #endif`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position.x * aSize.x, position.y * aSize.y, 0.0);
             float _cy = cos(uCamYaw);
             float _sy = sin(uCamYaw);
             transformed.xz = vec2(transformed.x * _cy, -transformed.x * _sy);
             if (aBobPhase > -900.0) transformed.y += sin(uBobTime + aBobPhase) * 0.055;`);if(!$)V=V.replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(sin(uCamYaw), 0.0, cos(uCamYaw));");N.vertexShader=V},G.customProgramCacheKey=()=>$?"hd2d_inst_billboard_unlit_v1":"hd2d_inst_billboard_v1";let Y=this.trackInst(new yJ(Z,G,K)),F=new VJ;for(let N=0;N<K;N++){let V=Q[N];F.position.set(V.wx,V.wy,V.wz),F.rotation.set(0,0,0),F.scale.set(1,1,1),F.updateMatrix(),Y.setMatrixAt(N,F.matrix)}Y.castShadow=!1,Y.receiveShadow=!1,Y.frustumCulled=!1,LJ(Y),this.propsGroup.add(Y)}emitInstancedBenches(J){let Q=[],$=new M0(1.24,0.06,0.16);$.translate(0,0.34,0.08);let K=new M0(1.24,0.06,0.16);K.translate(0,0.34,-0.1);let Z=new M0(1.24,0.11,0.05);Z.rotateX(-0.14),Z.translate(0,0.54,-0.2);let U=new M0(1.24,0.11,0.05);U.rotateX(-0.14),U.translate(0,0.68,-0.22),Q.push($,K,Z,U);let H=[];for(let G of[-0.52,0.52]){let Y=new M0(0.06,0.34,0.06);Y.translate(G,0.17,0.14);let F=new M0(0.06,0.72,0.06);F.translate(G,0.36,-0.18);let N=new M0(0.06,0.05,0.38);N.translate(G,0.48,-0.02),H.push(Y,F,N)}let W=oJ(Q,!1,!1),X=oJ(H,!1,!1);for(let G of Q)G.dispose();for(let G of H)G.dispose();let q=new VJ;if(W){let G=this.trackMat(new o0({color:10117684})),Y=this.trackInst(new yJ(this.trackGeo(W),G,J.length));for(let F=0;F<J.length;F++){let N=J[F];q.position.set(N.wx,N.by,N.wz),q.rotation.set(0,0,0),q.scale.set(1,1,1),q.updateMatrix(),Y.setMatrixAt(F,q.matrix)}Y.castShadow=!0,Y.receiveShadow=!0,Y.frustumCulled=!1,LJ(Y),this.propsGroup.add(Y)}if(X){let G=this.trackMat(new o0({color:3359061})),Y=this.trackInst(new yJ(this.trackGeo(X),G,J.length));for(let F=0;F<J.length;F++){let N=J[F];q.position.set(N.wx,N.by,N.wz),q.rotation.set(0,0,0),q.scale.set(1,1,1),q.updateMatrix(),Y.setMatrixAt(F,q.matrix)}Y.castShadow=!1,Y.receiveShadow=!0,Y.frustumCulled=!1,LJ(Y),this.propsGroup.add(Y)}}emitInstancedCableTowers(J){let K=new M0(1.25,0.22,1.15);K.translate(0,0.11,0);let Z=[];for(let[N,V]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let M=new M0(0.11,4.1,0.11);M.rotateZ(N*0.055),M.rotateX(-V*0.055),M.translate(N*0.3,2.23,V*0.3),Z.push(M)}for(let N of[0.3,0.62,0.9]){let V=1.08-N*0.34,M=new M0(0.76*V,0.09,0.76*V);M.translate(0,0.2+4.1*N,0),Z.push(M)}let U=oJ(Z,!1,!1);for(let N of Z)N.dispose();let H=[],W=new M0(0.98,0.14,0.24);W.translate(0,4.35,0),H.push(W);let X=new c0(0.32,0.32,0.1,12);X.rotateX(Math.PI/2),X.translate(0,4.43,0),H.push(X);for(let N of[-0.38,0.38]){let V=new c0(0.18,0.18,0.08,10);V.rotateX(Math.PI/2),V.translate(N,4.39,0),H.push(V)}let q=oJ(H,!1,!1);for(let N of H)N.dispose();let G=new PJ(0.15,8,6);G.translate(-0.46,1.65,0.32);let Y=new VJ,F=(N,V,M)=>{if(!N)return;let E=this.trackInst(new yJ(this.trackGeo(N),this.trackMat(V),J.length));for(let D=0;D<J.length;D++){let L=J[D];Y.position.set(L.wx,L.by,L.wz),Y.rotation.set(0,0,0),Y.scale.set(1,1,1),Y.updateMatrix(),E.setMatrixAt(D,Y.matrix)}E.castShadow=M,E.receiveShadow=!0,E.frustumCulled=!1,LJ(E),this.propsGroup.add(E)};F(K,new o0({color:8737580}),!0),F(U,new o0({color:6044190}),!0),F(q,new m0({color:14251782,roughness:0.35,metalness:0.65}),!1),F(G,new h0({color:3462041}),!1)}rebuildDoors(){for(let X of this.doorsGroup.children)if(X instanceof yJ)X.dispose();this.clearGroup(this.doorsGroup);for(let X of this.doorGeos)X.dispose();for(let X of this.doorMats)X.dispose();this.doorGeos.length=0,this.doorMats.length=0,this.doorChevronsInst=null;let J=[];for(let X of uH)if(X.buildingId)J.push(X.returnDoor);for(let X of lH())J.push({x:X.door.x,y:X.door.y});if(J.length===0)return;let Q=new NJ(0.76,0.5);Q.rotateX(-Math.PI/2);let $=new tJ(0.16,0.28,4);$.rotateX(-Math.PI/2),this.doorGeos.push(Q,$);let K=new h0({color:16436245,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Z=new h0({color:16707722,transparent:!0,opacity:0.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.doorMats.push(K,Z);let U=new yJ(Q,K,J.length),H=new yJ($,Z,J.length),W=new VJ;for(let X=0;X<J.length;X++){let q=J[X],G=UJ(q.x),Y=KJ(q.y);W.position.set(G,0.03,Y),W.rotation.set(0,0,0),W.scale.set(1,1,1),W.updateMatrix(),U.setMatrixAt(X,W.matrix),W.position.set(G,0.05,Y-0.04),W.updateMatrix(),H.setMatrixAt(X,W.matrix)}U.renderOrder=3,H.renderOrder=4,U.frustumCulled=!1,H.frustumCulled=!1,LJ(U),this.doorsGroup.add(U,H),this.doorChevronsInst=H}tileBaseY(J,Q,$){if(!$)return AJ;let K=iJ($,J,Q);if(K==="W")return F9;if(K==="B"||K==="R")return B9;return AJ}collectLightAnchor(J,Q,$,K){if(J.endsWith("paper_lantern_post.png"))this.lightAnchors.push({x:Q,y:$+1.35,z:K,color:16762477,intensity:1,kind:"lantern"});else if(J.endsWith("stone_lantern.png"))this.lightAnchors.push({x:Q,y:$+0.85,z:K,color:16766340,intensity:0.78,kind:"lantern"});else if(J.endsWith("autumn_bonfire.png"))this.lightAnchors.push({x:Q,y:$+0.7,z:K,color:16743209,intensity:1.5,kind:"bonfire"});else if(J.endsWith("witch_cauldron.png"))this.lightAnchors.push({x:Q,y:$+0.65,z:K,color:12616956,intensity:1.1,kind:"cauldron"});else if(J.endsWith("outside_vending.png"))this.lightAnchors.push({x:Q,y:$+1,z:K+0.25,color:8246268,intensity:1.15,kind:"vending"});else if(J.endsWith("festival_dango_stall.png")||J.endsWith("kingyo_stall.png")||J.endsWith("festival_yagura.png")||J.endsWith("mystia_izakaya.png"))this.lightAnchors.push({x:Q,y:$+1.5,z:K+0.2,color:16628340,intensity:1.25,kind:"stall"})}update(J,Q,$,K,Z=null,U=0){for(let X=0;X<this.windowMats.length;X++)this.windowMats[X].opacity=U;this.windowGroup.visible=U>0.02;let H=Q*0.0022;for(let X=0;X<this.billboardUniforms.length;X++){let q=this.billboardUniforms[X];q.uCamYaw.value=$,q.uBobTime.value=H}for(let X=0;X<this.flatBobbers.length;X++){let q=this.flatBobbers[X];q.mesh.position.y=q.baseY+Math.sin(H+q.phase)*0.022}let W=0.55+0.35*Math.sin(Q*0.005);if(this.doorMats.length>=2)this.doorMats[0].opacity=W*0.28,this.doorMats[1].opacity=W*0.92;if(this.doorChevronsInst)this.doorChevronsInst.position.y=Math.abs(Math.sin(Q*0.005))*0.035;if(K&&J<K.until){let X=Math.max(0,Math.min(1,(K.until-J)/450)),q=0.7+(1-X)*1.15,Y=(Z?iJ(Z,K.x,K.y):"")==="B"?B9+0.048:0.048;this.clickRingMesh.visible=!0,this.clickRingMesh.position.set(UJ(K.x),Y,KJ(K.y)),this.clickRingMesh.scale.setScalar(q),this.clickRingMat.color.setHex(K.ok?16777215:15680580),this.clickRingMat.opacity=X*0.9}else this.clickRingMesh.visible=!1}dispose(){for(let J of this.windowTextures)J.dispose();for(let J of this.doorsGroup.children)if(J instanceof yJ)J.dispose();this.clearGroup(this.buildingsGroup),this.clearGroup(this.propsGroup),this.clearGroup(this.doorsGroup),this.disposeOwned();for(let J of this.doorGeos)J.dispose();for(let J of this.doorMats)J.dispose();this.doorGeos.length=0,this.doorMats.length=0,this.dragonEyeMat.dispose(),this.shadowGeo.dispose(),this.shadowMat.dispose(),this.clickRingMesh.geometry.dispose(),this.clickRingMat.dispose()}}var cY=[15680580,16347926,16436245,2278750,3718648,6514417,14239471],nY=8,sH=180,iH=48;class yK{group=new f0;spellRings=[];spellOrbs;trailOrbs;flandreWings;rabbits=[];kois=[];dolls=[];myons=[];crows=[];periscopeGroup;wakasagiRing;dummy=new VJ;tmpColor=new B0;ownedGeos=[];ownedMats=[];constructor(){this.group.name="Fx3D";let J=this.trackGeo(new g6(1,0.055,8,28));J.rotateX(Math.PI/2);for(let E=0;E<nY;E++){let D=this.trackMat(new h0({color:16007006,transparent:!0,opacity:0,blending:X9,depthWrite:!1})),L=new m(J,D);L.visible=!1,this.group.add(L),this.spellRings.push({mesh:L,mat:D})}let Q=this.trackGeo(new a9(0.16,0)),$=this.trackMat(new h0({color:16777215,transparent:!0,opacity:0.94,blending:X9,depthWrite:!1}));this.spellOrbs=new yJ(Q,$,sH),this.spellOrbs.frustumCulled=!1,this.spellOrbs.count=0,this.group.add(this.spellOrbs);let K=this.trackGeo(new a9(0.11,0)),Z=this.trackMat(new h0({color:16777215,transparent:!0,opacity:0.9,blending:X9,depthWrite:!1}));this.trailOrbs=new yJ(K,Z,iH),this.trailOrbs.frustumCulled=!1,this.trailOrbs.count=0,this.group.add(this.trailOrbs),this.flandreWings=new f0;let U=this.trackGeo(new a9(0.11,0)),H=this.trackMat(new h0({color:1973067})),W=this.trackGeo(new M0(1.5,0.035,0.035)),X=new m(W,H);X.position.set(0,0.72,-0.18),this.flandreWings.add(X);for(let E=-1;E<=1;E+=2)for(let D=0;D<7;D++){let L=this.trackMat(new h0({color:cY[D],transparent:!0,opacity:0.92})),k=new m(U,L);k.position.set(E*(0.28+D*0.14),0.56+Math.sin(D/6*Math.PI)*0.28,-0.2),k.scale.set(0.75,1.35,0.75),this.flandreWings.add(k)}this.flandreWings.visible=!1,this.group.add(this.flandreWings),this.periscopeGroup=new f0;let q=this.trackMat(new m0({color:14251782,roughness:0.35,metalness:0.65})),G=this.trackMat(new h0({color:3718648})),Y=new m(this.trackGeo(new c0(0.08,0.09,0.85,8)),q);Y.position.set(0,0.4,0);let F=new m(this.trackGeo(new M0(0.24,0.18,0.18)),q);F.position.set(0.06,0.82,0);let N=new m(this.trackGeo(new PJ(0.075,8,6)),G);N.position.set(0.18,0.82,0),this.periscopeGroup.add(Y,F,N),this.periscopeGroup.visible=!1,this.group.add(this.periscopeGroup);let V=this.trackGeo(new Y9(0.46,0.58,22));V.rotateX(-Math.PI/2);let M=this.trackMat(new h0({color:6809849,transparent:!0,opacity:0.62,blending:X9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));this.wakasagiRing=new m(V,M),this.wakasagiRing.visible=!1,this.wakasagiRing.renderOrder=2,this.group.add(this.wakasagiRing)}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}ensureRabbitPool(J){if(this.rabbits.length>=J)return;let Q=this.trackMat(new o0({color:16317180})),$=this.trackMat(new o0({color:16361684})),K=this.trackGeo(new PJ(0.18,8,6)),Z=this.trackGeo(new PJ(0.13,8,6)),U=this.trackGeo(new M0(0.05,0.22,0.05)),H=this.trackGeo(new PJ(0.07,6,5));while(this.rabbits.length<J){let W=new f0,X=new m(K,Q);X.scale.set(1.15,0.9,0.95),X.position.set(0,0.16,0);let q=new m(Z,Q);q.position.set(0.14,0.28,0);let G=new m(U,$);G.position.set(0.12,0.44,-0.05);let Y=new m(U,$);Y.position.set(0.12,0.44,0.05);let F=new m(H,Q);F.position.set(-0.2,0.16,0),W.add(X,q,G,Y,F),this.group.add(W),this.rabbits.push({root:W})}}ensureKoiPool(J,Q){if(this.kois.length>=J)return;let $=this.trackGeo(new tJ(0.11,0.42,6));$.rotateZ(-Math.PI/2);let K=this.trackGeo(new tJ(0.09,0.18,4));K.rotateZ(Math.PI/2);while(this.kois.length<J){let Z=this.kois.length,U=new f0,H=this.trackMat(new o0({color:Q?.[Z]?.color??16347926})),W=new m($,H),X=new m(K,H);X.position.set(-0.24,0,0),U.add(W,X),this.group.add(U),this.kois.push({root:U,bodyMat:H})}}ensureDollPool(J){if(this.dolls.length>=J)return;let Q=this.trackMat(new o0({color:16638023})),$=this.trackGeo(new tJ(0.16,0.34,8)),K=this.trackGeo(new PJ(0.11,8,6));while(this.dolls.length<J){let Z=new f0,U=this.trackMat(new o0({color:this.dolls.length%2===0?3900150:15485081})),H=new m($,U);H.position.set(0,0.17,0);let W=new m(K,Q);W.position.set(0,0.4,0),Z.add(H,W),this.group.add(Z),this.dolls.push({root:Z})}}ensureMyonPool(J){if(this.myons.length>=J)return;let Q=this.trackGeo(new PJ(0.16,10,8)),$=this.trackMat(new h0({color:15661311,transparent:!0,opacity:0.88}));while(this.myons.length<J){let K=new f0;K.rotation.order="YXZ";for(let[Z,U,H]of[[0,0,1],[0.15,0.03,0.78],[0.29,0.08,0.55],[0.41,0.15,0.36],[0.5,0.24,0.2]]){let W=new m(Q,$);W.position.set(0,U,Z),W.scale.setScalar(H),K.add(W)}this.group.add(K),this.myons.push(K)}}ensureCrowPool(J){if(this.crows.length>=J)return;let Q=this.trackMat(new o0({color:1579035})),$=this.trackGeo(new M0(0.42,0.12,0.18)),K=this.trackGeo(new M0(0.22,0.04,0.46));while(this.crows.length<J){let Z=new f0,U=new m($,Q),H=new m(K,Q);H.position.set(0,0.02,-0.26);let W=new m(K,Q);W.position.set(0,0.02,0.26),Z.add(U,H,W),this.group.add(Z),this.crows.push({root:Z,wingL:H,wingR:W})}}update(J,Q,$,K,Z,U,H,W,X){if(H){let q=H.get3DState();for(let Y=0;Y<this.spellRings.length;Y++){let F=this.spellRings[Y],N=q.rings[Y];if(!N||!N.active){F.mesh.visible=!1;continue}let V=Math.min(1,N.age/Math.max(0.01,N.maxAge)),M=q6(N.px,N.py,$),E=vK[N.styleIdx]??vK[0];F.mesh.visible=!0,F.mesh.position.set(M.x,0.35+V*1.4,M.z),F.mesh.scale.setScalar(0.35+V*2.8),F.mat.color.set(E.ringColor),F.mat.opacity=(1-V)*0.88}let G=0;for(let Y=0;Y<q.particles.length&&G<sH;Y++){let F=q.particles[Y];if(!F.active)continue;let N=Math.min(1,F.age/Math.max(0.01,F.maxAge)),V=q6(F.px,F.py,$),M=0.65+Math.sin(N*Math.PI)*2.35+Y%5*0.14;this.dummy.position.set(V.x,M,V.z),this.dummy.rotation.set(N*4,N*5+Y,0);let E=Math.max(0.1,(1-N*0.75)*(0.75+F.size*0.08));this.dummy.scale.setScalar(E),this.dummy.updateMatrix(),this.spellOrbs.setMatrixAt(G,this.dummy.matrix),this.tmpColor.set(F.color),this.spellOrbs.setColorAt(G,this.tmpColor),G++}if(this.spellOrbs.count=G,G>0){if(this.spellOrbs.instanceMatrix.needsUpdate=!0,this.spellOrbs.instanceColor)this.spellOrbs.instanceColor.needsUpdate=!0}}else{for(let q of this.spellRings)q.mesh.visible=!1;this.spellOrbs.count=0}if(W){let q=W.getTrail(),G=W.get3DTrailParticles(),Y=0;for(let F=0;F<G.length&&Y<iH;F++){let N=G[F];if(!N.active)continue;let V=Math.min(1,N.age/Math.max(0.01,N.maxAge)),M=q6(N.px,N.py,$);this.dummy.position.set(M.x,0.32+V*0.95,M.z),this.dummy.rotation.set(0,J*0.005+F,V*2),this.dummy.scale.setScalar(Math.max(0.15,(1-V)*1.15)),this.dummy.updateMatrix(),this.trailOrbs.setMatrixAt(Y,this.dummy.matrix),this.tmpColor.set(N.color),this.trailOrbs.setColorAt(Y,this.tmpColor),Y++}if(this.trailOrbs.count=Y,Y>0){if(this.trailOrbs.instanceMatrix.needsUpdate=!0,this.trailOrbs.instanceColor)this.trailOrbs.instanceColor.needsUpdate=!0}if(q==="flandre"&&!U)this.flandreWings.visible=!0,this.flandreWings.position.set(UJ(K),AJ+Math.sin(J*0.005)*0.06,KJ(Z)),this.flandreWings.rotation.y=Q;else this.flandreWings.visible=!1}else this.trailOrbs.count=0,this.flandreWings.visible=!1;if(X){let q=X.get3DState(),G=32;this.ensureRabbitPool(q.rabbits.length);for(let Y=0;Y<q.rabbits.length;Y++){let F=q.rabbits[Y],N=this.rabbits[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){N.root.visible=!1;continue}N.root.visible=!0;let V=F.hopping?Math.min(1,F.hopAge/Math.max(0.05,F.hopDur)):0,M=F.hopping?Math.sin(V*Math.PI)*0.42:0;N.root.position.set(UJ(F.x),AJ+M,KJ(F.y)),N.root.rotation.y=F.facingX>=0?0:Math.PI}this.ensureKoiPool(q.kois.length,q.kois);for(let Y=0;Y<q.kois.length;Y++){let F=q.kois[Y],N=this.kois[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){N.root.visible=!1;continue}N.root.visible=!0,N.root.position.set(UJ(F.x),F9+0.035,KJ(F.y)),N.root.rotation.y=-F.heading}if(q.periscope.active){let Y=UJ(q.periscope.x),F=KJ(q.periscope.y),N=Math.min(1,q.periscope.age/Math.max(0.1,q.periscope.dur)),V=Math.sin(N*Math.PI);this.periscopeGroup.visible=!0,this.periscopeGroup.position.set(Y,F9-0.35+V*0.65,F),this.periscopeGroup.rotation.y=Math.sin(J*0.003)*1.4}else this.periscopeGroup.visible=!1;if(q.wakasagi.active){let Y=UJ(q.wakasagi.x),F=KJ(q.wakasagi.y),N=Math.min(1,q.wakasagi.age/Math.max(0.1,q.wakasagi.dur)),V=Math.sin(N*Math.PI);this.wakasagiRing.visible=!0,this.wakasagiRing.position.set(Y,F9+0.045,F),this.wakasagiRing.scale.setScalar(0.65+V*1.45)}else this.wakasagiRing.visible=!1;this.ensureDollPool(q.dolls.length);for(let Y=0;Y<q.dolls.length;Y++){let F=q.dolls[Y],N=this.dolls[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){N.root.visible=!1;continue}N.root.visible=!0,N.root.position.set(UJ(F.x),0.72+Math.sin(J*0.004+F.phase)*0.16,KJ(F.y)),N.root.rotation.y=J*0.0025+Y}this.ensureMyonPool(q.myons.length);for(let Y=0;Y<q.myons.length;Y++){let F=q.myons[Y],N=this.myons[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){N.visible=!1;continue}N.visible=!0,N.position.set(UJ(F.x),0.95+Math.sin(J*0.003+F.phase)*0.32,KJ(F.y));let V=F.speed>=0?1:-1;N.rotation.y=Math.atan2(Math.sin(F.angle)*V,Math.cos(F.angle)*V),N.scale.setScalar(0.92+0.12*Math.sin(J*0.005+F.phase))}this.ensureCrowPool(q.crows.length);for(let Y=0;Y<q.crows.length;Y++){let F=q.crows[Y],N=this.crows[Y];if(Math.abs(F.x-K)>42||Math.abs(F.y-Z)>42){N.root.visible=!1;continue}N.root.visible=!0,N.root.position.set(UJ(F.x),6.2+Math.sin(J*0.002+Y)*0.45,KJ(F.y)),N.root.rotation.y=Math.atan2(F.vy,F.vx);let V=Math.sin(F.flapPhase*2.2)*0.55;N.wingL.rotation.x=V,N.wingR.rotation.x=-V}}}dispose(){this.spellOrbs.dispose(),this.trailOrbs.dispose();for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();this.ownedGeos.length=0,this.ownedMats.length=0}}class fK{geos=[];mats=[];texs=[];sharedMats={};clockFaceTex=null;buntingTex=null;trackGeo(J){return this.geos.push(J),J}trackMat(J){return this.mats.push(J),J}mat(J,Q){let $=this.sharedMats[J];if(!$)$=this.trackMat(Q()),this.sharedMats[J]=$;return $}getClockFaceTexture(){if(this.clockFaceTex)return this.clockFaceTex;let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#fef3c7",Q.beginPath(),Q.arc(32,32,30,0,Math.PI*2),Q.fill(),Q.strokeStyle="#78350f",Q.lineWidth=4,Q.stroke(),Q.fillStyle="#1c1917";for(let K=0;K<12;K++){let Z=K/12*Math.PI*2;Q.fillRect(30+Math.cos(Z)*22,30+Math.sin(Z)*22,4,4)}Q.strokeStyle="#1c1917",Q.lineWidth=3,Q.beginPath(),Q.moveTo(32,32),Q.lineTo(20,22),Q.moveTo(32,32),Q.lineTo(46,20),Q.stroke();let $=new BJ(J);return $.colorSpace=CJ,$.magFilter=i0,$.minFilter=i0,this.texs.push($),this.clockFaceTex=$,$}getBuntingTexture(){if(this.buntingTex)return this.buntingTex;let J=document.createElement("canvas");J.width=64,J.height=32;let Q=J.getContext("2d");for(let K=0;K<64;K+=8)Q.fillStyle=K/8%2===0?"#dc2626":"#fafaf9",Q.fillRect(K,0,8,32);Q.fillStyle="#991b1b",Q.fillRect(0,0,64,3),Q.fillRect(0,29,64,3);let $=new BJ(J);return $.colorSpace=CJ,$.magFilter=i0,$.minFilter=i0,this.texs.push($),this.buntingTex=$,$}build(J,Q,$,K,Z,U){let H=J.sprite;if(!H)return null;if(H.endsWith("floating_torii.png"))return this.buildFloatingTorii(Q,$,K);if(H.endsWith("scarlet_clock_tower.png"))return this.buildScarletClockTower(Q,$,K);if(H.endsWith("myouren_bell_pavilion.png"))return this.buildBellPavilion(Q,$,K);if(H.endsWith("hisoutensoku_statue.png"))return this.buildHisoutensoku(Q,$,K);if(H.endsWith("festival_yagura.png"))return this.buildFestivalYagura(Q,$,K);if(H.endsWith("kappa_catapult.png"))return this.buildKappaCatapult(Q,$,K);if(H.endsWith("hakurei_shrine.png")&&Z)return this.buildHakureiShrine(Q,$,K,Z,U);if(H.endsWith("boundary_hall.png")&&Z)return this.buildBoundaryHall(Q,$,K,Z,U);return null}buildFloatingTorii(J,Q,$){let K=new f0;K.position.set(J,Q,$);let Z=this.mat("vermilion",()=>new m0({color:13380388,roughness:0.55})),U=this.mat("toriiCap",()=>new m0({color:2237738,roughness:0.75})),H=this.mat("stone",()=>new m0({color:7041664,roughness:0.92})),W=this.mat("gold",()=>new m0({color:16106818,roughness:0.35,metalness:0.65})),X=this.mat("rope",()=>new m0({color:14069867,roughness:0.9})),q=this.mat("paper",()=>new m0({color:16317180,roughness:0.85})),G=this.mat("foam",()=>new h0({color:14742270,transparent:!0,opacity:0.58,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Y=this.trackGeo(new c0(0.19,0.23,3.35,10)),F=this.trackGeo(new c0(0.32,0.38,0.65,8)),N=this.trackGeo(new Y9(0.36,0.56,16));N.rotateX(-Math.PI/2);for(let B of[-1.05,1.05]){let _=new m(F,H);_.position.set(B,0.3,0);let O=new m(Y,Z);O.position.set(B,1.95,0),O.castShadow=!0;let A=new m(N,G);A.position.set(B,0.04,0),A.renderOrder=2,K.add(_,O,A)}let V=new m(this.trackGeo(new M0(3.15,0.24,0.24)),Z);V.position.set(0,2.75,0),V.castShadow=!0;let M=new m(this.trackGeo(new M0(3.65,0.28,0.36)),Z);M.position.set(0,3.48,0),M.castShadow=!0;let E=new m(this.trackGeo(new M0(3.82,0.14,0.42)),U);E.position.set(0,3.68,0);for(let B of[-1.88,1.88]){let _=new m(this.trackGeo(new M0(0.45,0.16,0.4)),U);_.position.set(B,3.74,0),_.rotation.z=B<0?-0.28:0.28,K.add(_)}let D=new m(this.trackGeo(new M0(0.48,0.64,0.14)),W);D.position.set(0,3.12,0);let L=new m(this.trackGeo(new M0(0.36,0.5,0.16)),U);L.position.set(0,3.12,0);let k=new m(this.trackGeo(new c0(0.08,0.11,1.95,8)),X);k.rotation.z=Math.PI/2,k.position.set(0,2.52,0.12);let R=this.trackGeo(new M0(0.11,0.26,0.04));for(let B of[-0.55,-0.18,0.18,0.55]){let _=new m(R,q);_.position.set(B,2.32,0.14),_.rotation.z=B<0?0.12:-0.12,K.add(_)}return K.add(V,M,E,D,L,k),K}buildScarletClockTower(J,Q,$){let K=new f0;K.position.set(J,Q,$-0.5);let Z=this.mat("scarletBrick",()=>new m0({color:9380914,roughness:0.82})),U=this.mat("scarletTrim",()=>new m0({color:14077890,roughness:0.88})),H=this.mat("scarletSlate",()=>new m0({color:2501691,roughness:0.68})),W=this.mat("gold",()=>new m0({color:16106818,roughness:0.35,metalness:0.65})),X=this.mat("clockFace",()=>new m0({map:this.getClockFaceTexture(),emissive:16708551,emissiveMap:this.getClockFaceTexture(),emissiveIntensity:0.45,roughness:0.4})),q=new m(this.trackGeo(new M0(2.35,1,2.05)),U);q.position.set(0,0.5,0),q.castShadow=!0,q.receiveShadow=!0;let G=new m(this.trackGeo(new M0(1.92,3.6,1.72)),Z);G.position.set(0,2.75,0),G.castShadow=!0,G.receiveShadow=!0;let Y=new m(this.trackGeo(new M0(2.24,0.24,2.02)),U);Y.position.set(0,4.58,0);let F=new m(this.trackGeo(new tJ(1.45,2.25,4)),H);F.rotation.y=Math.PI/4,F.position.set(0,5.8,0),F.castShadow=!0;let N=new m(this.trackGeo(new c0(0.03,0.08,0.85,6)),W);N.position.set(0,7.1,0);let V=this.trackGeo(new E9(0.56,18)),M=new m(V,X);M.position.set(0,3.72,0.88);let E=new m(V,X);E.position.set(0,3.72,-0.88),E.rotation.y=Math.PI;let D=new m(V,X);D.position.set(0.98,3.72,0),D.rotation.y=Math.PI/2;let L=new m(V,X);return L.position.set(-0.98,3.72,0),L.rotation.y=-Math.PI/2,K.add(q,G,Y,F,N,M,E,D,L),K}buildBellPavilion(J,Q,$){let K=new f0;K.position.set(J,Q,$-0.45);let Z=this.mat("bellStone",()=>new m0({color:10265519,roughness:0.92})),U=this.mat("bellCedar",()=>new m0({color:7029286,roughness:0.85})),H=this.mat("bellSlate",()=>new m0({color:3359061,roughness:0.72})),W=this.mat("bronze",()=>new m0({color:4945766,roughness:0.42,metalness:0.58})),X=new m(this.trackGeo(new M0(2.7,0.36,2.3)),Z);X.position.set(0,0.18,0),X.receiveShadow=!0,X.castShadow=!0;let q=this.trackGeo(new c0(0.12,0.14,2.2,8));for(let[M,E]of[[-0.95,-0.78],[0.95,-0.78],[-0.95,0.78],[0.95,0.78]]){let D=new m(q,U);D.position.set(M,1.42,E),D.castShadow=!0,K.add(D)}let G=this.trackGeo(new c0(0.45,2.2,1.15,4));G.rotateY(Math.PI/4);let Y=new m(G,H);Y.scale.set(1.08,1,0.92),Y.position.set(0,2.98,0),Y.castShadow=!0;let F=new m(this.trackGeo(new PJ(0.46,12,8)),W);F.position.set(0,1.98,0);let N=new m(this.trackGeo(new c0(0.46,0.58,1.02,14)),W);N.position.set(0,1.48,0),N.castShadow=!0;let V=new m(this.trackGeo(new c0(0.06,0.06,0.55,6)),U);return V.position.set(0,2.35,0),K.add(X,Y,F,N,V),K}buildHisoutensoku(J,Q,$){let K=new f0;K.position.set(J,Q,$-0.35);let Z=this.mat("hisouStone",()=>new m0({color:7041664,roughness:0.9})),U=this.mat("hisouIron",()=>new m0({color:4674921,roughness:0.55,metalness:0.45})),H=this.mat("hisouArmor",()=>new m0({color:9741240,roughness:0.5,metalness:0.4})),W=this.mat("vermilion",()=>new m0({color:13380388,roughness:0.55})),X=this.mat("hisouVisor",()=>new h0({color:16707722})),q=new m(this.trackGeo(new M0(2.3,0.5,1.9)),Z);q.position.set(0,0.25,0),q.receiveShadow=!0;let G=this.trackGeo(new M0(0.54,1.35,0.6)),Y=new m(G,U);Y.position.set(-0.46,1.15,0),Y.castShadow=!0;let F=new m(G,U);F.position.set(0.46,1.15,0),F.castShadow=!0;let N=new m(this.trackGeo(new M0(1.65,1.55,1.05)),H);N.position.set(0,2.55,0),N.castShadow=!0;let V=new m(this.trackGeo(new M0(0.85,0.52,1.12)),W);V.position.set(0,2.75,0);let M=this.trackGeo(new M0(0.45,1.45,0.52)),E=new m(M,U);E.position.set(-1.1,2.42,0),E.castShadow=!0;let D=new m(M,U);D.position.set(1.1,2.42,0),D.castShadow=!0;let L=new m(this.trackGeo(new M0(0.9,0.78,0.85)),H);L.position.set(0,3.72,0),L.castShadow=!0;let k=new m(this.trackGeo(new M0(0.16,0.52,0.92)),W);k.position.set(0,4.12,0);let R=new m(this.trackGeo(new M0(0.68,0.16,0.08)),X);return R.position.set(0,3.74,0.44),K.add(q,Y,F,N,V,E,D,L,k,R),K}buildFestivalYagura(J,Q,$){let K=new f0;K.position.set(J,Q,$-0.45);let Z=this.mat("yaguraWood",()=>new m0({color:8736030,roughness:0.85})),U=this.mat("vermilion",()=>new m0({color:13380388,roughness:0.55})),H=this.mat("bunting",()=>new m0({map:this.getBuntingTexture(),roughness:0.85})),W=this.mat("taikoSkin",()=>new m0({color:16708551,roughness:0.8})),X=this.mat("festLantern",()=>new h0({color:16628340})),q=this.trackGeo(new M0(0.18,3.45,0.18));for(let[M,E]of[[-0.95,-0.82],[0.95,-0.82],[-0.95,0.82],[0.95,0.82]]){let D=new m(q,Z);D.position.set(M,1.72,E),D.castShadow=!0,K.add(D)}let G=new m(this.trackGeo(new M0(2.25,0.72,1.98)),H);G.position.set(0,1.85,0),G.castShadow=!0;let Y=new m(this.trackGeo(new c0(0.42,0.42,0.65,12)),Z);Y.rotation.x=Math.PI/2,Y.position.set(0,2.58,0);let F=new m(this.trackGeo(new c0(0.36,0.36,0.68,12)),W);F.rotation.x=Math.PI/2,F.position.set(0,2.58,0);let N=new m(this.trackGeo(new c0(0.35,1.95,0.88,4)),U);N.rotation.y=Math.PI/4,N.position.set(0,3.82,0),N.castShadow=!0;let V=this.trackGeo(new PJ(0.16,8,6));for(let[M,E]of[[-1.12,-0.96],[1.12,-0.96],[-1.12,0.96],[1.12,0.96]]){let D=new m(V,X);D.position.set(M,3.24,E),K.add(D)}return K.add(G,Y,F,N),K}buildKappaCatapult(J,Q,$){let K=new f0;K.position.set(J,Q,$);let Z=this.mat("catWood",()=>new o0({color:8145444})),U=this.mat("catTeal",()=>new o0({color:1013358})),H=this.mat("catBrass",()=>new m0({color:14251782,roughness:0.35,metalness:0.65})),W=this.mat("catCushion",()=>new o0({color:13117483})),X=this.mat("catWheel",()=>new o0({color:3876374})),q=new m(this.trackGeo(new M0(1.38,0.14,0.14)),Z);q.position.set(0,0.24,-0.34);let G=new m(this.trackGeo(new M0(1.38,0.14,0.14)),Z);G.position.set(0,0.24,0.34);let Y=new m(this.trackGeo(new M0(1.15,0.08,0.62)),U);Y.position.set(0,0.24,0),Y.castShadow=!0;let F=this.trackGeo(new c0(0.2,0.2,0.1,10));F.rotateX(Math.PI/2);let N=this.trackGeo(new c0(0.07,0.07,0.12,8));N.rotateX(Math.PI/2);for(let[O,A]of[[-0.45,-0.42],[-0.45,0.42],[0.45,-0.42],[0.45,0.42]]){let P=new m(F,X);P.position.set(O,0.2,A);let j=new m(N,H);j.position.set(O,0.2,A),K.add(P,j)}let V=this.trackGeo(new M0(0.11,0.85,0.11)),M=new m(V,Z);M.position.set(0.28,0.65,-0.32);let E=new m(V,Z);E.position.set(0.28,0.65,0.32);let D=new m(this.trackGeo(new M0(0.14,0.12,0.78)),H);D.position.set(0.28,1.02,0);let L=new m(this.trackGeo(new c0(0.16,0.16,0.66,10)),H);L.rotation.x=Math.PI/2,L.position.set(-0.18,0.38,0);let k=new f0;k.position.set(-0.18,0.38,0),k.rotation.z=0.62;let R=new m(this.trackGeo(new M0(1.18,0.1,0.12)),Z);R.position.set(-0.48,0.08,0),R.castShadow=!0;let B=new m(this.trackGeo(new c0(0.28,0.2,0.18,10)),H);B.position.set(-0.98,0.16,0);let _=new m(this.trackGeo(new PJ(0.22,10,8)),W);return _.scale.set(1,0.55,1),_.position.set(-0.98,0.22,0),k.add(R,B,_),K.add(q,G,Y,M,E,D,L,k),K}buildHakureiShrine(J,Q,$,K,Z){let U=new f0,H=$+0.42,W=H-1.05,X=K.w/JJ,q=K.h/JJ,G=this.trackGeo(new NJ(X,q));Z.applySpriteRefUV(G,K,!1);let Y=new m(G,Z.getLitAtlasMaterial(K.img,"bldg"));Y.position.set(J,Q+q*0.5,H+0.04),Y.castShadow=!1,Y.receiveShadow=!1,U.add(Y);let F=this.mat("vermilion",()=>new m0({color:13380388,roughness:0.55})),N=this.mat("hakureiRoof",()=>new m0({color:5191206,roughness:0.84})),V=this.mat("gold",()=>new m0({color:16106818,roughness:0.35,metalness:0.65})),M=this.mat("hakureiDeck",()=>new m0({color:9067835,roughness:0.88})),E=new m(this.trackGeo(new M0(5.1,0.36,1.9)),M);E.position.set(J,Q+0.18,H-1),E.receiveShadow=!0;let D=new m(this.trackGeo(new M0(4.5,2.2,1.8)),F);D.position.set(J,Q+1.45,H-1.02),D.castShadow=!0;let L=this.trackGeo(new c0(1.1,3.6,1.45,4));L.rotateY(Math.PI/4);let k=new m(L,N);k.scale.set(1.08,1,0.38),k.position.set(J,Q+3.22,H-1.1),k.castShadow=!0;let R=new m(this.trackGeo(new M0(3.4,0.18,0.24)),V);return R.position.set(J,Q+3.98,H-1.1),U.add(E,D,k,R),U}buildBoundaryHall(J,Q,$,K,Z){let U=new f0,H=$+0.42,W=K.w/JJ,X=K.h/JJ,q=this.trackGeo(new NJ(W,X));Z.applySpriteRefUV(q,K,!1);let G=new m(q,Z.getLitAtlasMaterial(K.img,"bldg"));G.position.set(J,Q+X*0.5,H+0.04),G.castShadow=!1,G.receiveShadow=!1,U.add(G);let Y=this.mat("bhWall",()=>new m0({color:15129285,roughness:0.85})),F=this.mat("vermilion",()=>new m0({color:13380388,roughness:0.55})),N=this.mat("bhRoof",()=>new m0({color:2372684,roughness:0.68,metalness:0.12})),V=this.mat("gold",()=>new m0({color:16106818,roughness:0.35,metalness:0.65})),M=new m(this.trackGeo(new M0(5.6,0.3,2)),Y);M.position.set(J,Q+0.15,H-1.04),M.receiveShadow=!0;let E=new m(this.trackGeo(new M0(5.2,2.3,1.92)),Y);E.position.set(J,Q+1.45,H-1.06),E.castShadow=!0;let D=this.trackGeo(new c0(1.8,4.1,1.05,4));D.rotateY(Math.PI/4);let L=new m(D,N);L.scale.set(1.04,1,0.36),L.position.set(J,Q+3.05,H-1.15),L.castShadow=!0;let k=new m(this.trackGeo(new c0(0.92,1.02,1.1,8)),F);k.position.set(J,Q+3.95,H-1.15),k.castShadow=!0;let R=new m(this.trackGeo(new tJ(1.26,1.05,8)),N);R.position.set(J,Q+4.95,H-1.15),R.castShadow=!0;let B=new m(this.trackGeo(new PJ(0.18,10,8)),V);return B.position.set(J,Q+5.56,H-1.15),U.add(M,E,L,k,R,B),U}clearGeometries(){for(let J of this.geos)J.dispose();this.geos.length=0}dispose(){this.clearGeometries();for(let J of this.mats)J.dispose();for(let J of this.texs)J.dispose();this.mats.length=0,this.texs.length=0,this.sharedMats={},this.clockFaceTex=null,this.buntingTex=null}}var sY=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,iY=`
  uniform float uTime;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uGlintColor;
  uniform float uMoonGlow;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  varying vec3 vWorldPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    // Crisp 16-bit inspired elongated horizontal water ripples
    vec2 p = vec2(floor(vWorldPos.x * 5.0) / 5.0, floor(vWorldPos.z * 16.0) / 16.0);
    float w1 = sin(vWorldPos.x * 1.15 + uTime * 1.25 + sin(vWorldPos.z * 0.75) * 1.1);
    float w2 = cos(vWorldPos.z * 1.55 - uTime * 0.95 + vWorldPos.x * 0.55);
    float wave = (w1 + w2) * 0.5;

    float depthMix = clamp(0.48 + wave * 0.14 + sin(vWorldPos.x * 0.12 + vWorldPos.z * 0.1) * 0.12, 0.0, 1.0);
    vec3 col = mix(uDeepColor, uShallowColor, depthMix);

    // Fine 16-bit pixel shimmer dashes attenuated with camera distance (zero distant speckle aliasing)
    float dist = length(cameraPosition - vWorldPos);
    float shimmerFade = smoothstep(38.0, 12.0, dist);
    float dashHash = hash21(p * 1.37);
    float dashPulse = sin(uTime * 1.7 + fract(dashHash * 73.13) * 6.2831);
    float shimmer = step(0.86, dashHash) * smoothstep(0.35, 0.85, dashPulse) * shimmerFade;
    col = mix(col, uGlintColor, shimmer * 0.42);

    // Subtle secondary gentle ripple bands
    float band = smoothstep(0.62, 0.92, sin(vWorldPos.z * 3.8 + sin(vWorldPos.x * 0.9) * 1.5 + uTime * 1.1));
    col = mix(col, uGlintColor, band * 0.08 * shimmerFade);

    // Imperishable Night organic shimmering moonbeam reflection ribbon across Misty Lake center
    if (uMoonGlow > 0.01) {
      float dx = abs(vWorldPos.x + 2.5);
      float moonRibbon = exp(-dx * dx * 0.014) * smoothstep(28.0, -32.0, vWorldPos.z);
      float rowHash = hash21(vec2(floor(vWorldPos.x * 2.2), floor(vWorldPos.z * 14.0)));
      float bandSparkle = smoothstep(0.35, 0.92, sin(vWorldPos.z * 7.5 + uTime * 2.2 + rowHash * 6.2831));
      col += vec3(0.98, 0.94, 0.78) * uMoonGlow * moonRibbon * (0.2 + bandSparkle * 0.56);
    }

    // Match scene FogExp2 smoothly
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
  }
`,oH=14871532,s6=14;function oY(J,Q,$){return b9(J,Q,J.height-1-$)}function N8(J){return J==="W"||J==="B"||J==="R"}function b9(J,Q,$){if(Q<0||$<0||Q>=J.width||$>=J.height)return"N";return J.rows[$]?.[Q]??"N"}class bK{group=new f0;landMesh=null;wallMesh=null;bridgeMesh=null;railGroup=new f0;horizonGroup=new f0;waterMesh;waterMat;terrainCanvas;terrainCtx;terrainTex;builtKey="";bakedTileRev=-1;curMoonGlow=0;tmpWaterA=new B0;tmpWaterB=new B0;tmpWaterC=new B0;horizonInst=null;horizonTex=null;treeYaw={value:0};horizonGeos=[];horizonMats=[];railGeos=[];railMats=[];mistTex;mistMat;mistInst;mistDummy=new VJ;constructor(){this.group.name="Terrain3D",this.terrainCanvas=document.createElement("canvas"),this.terrainCanvas.width=256,this.terrainCanvas.height=256,this.terrainCtx=this.terrainCanvas.getContext("2d",{alpha:!1}),this.terrainTex=new BJ(this.terrainCanvas),this.terrainTex.colorSpace=CJ,this.terrainTex.magFilter=i0,this.terrainTex.minFilter=i0,this.terrainTex.generateMipmaps=!1,this.waterMat=new q9({vertexShader:sY,fragmentShader:iY,transparent:!1,uniforms:{uTime:{value:0},uShallowColor:{value:new B0(4956372)},uDeepColor:{value:new B0(2647958)},uGlintColor:{value:new B0(14480639)},uMoonGlow:{value:0},uFogColor:{value:new B0(12115445)},uFogDensity:{value:0.0085}}});let J=new NJ(1,1);J.rotateX(-Math.PI/2),this.waterMesh=new m(J,this.waterMat),this.waterMesh.position.set(0,F9,0),this.waterMesh.renderOrder=1,this.group.add(this.waterMesh),this.group.add(this.railGroup),this.group.add(this.horizonGroup),this.mistTex=new BJ(aH()),this.mistTex.colorSpace=CJ,this.mistTex.magFilter=i0,this.mistMat=new h0({map:this.mistTex,transparent:!0,depthWrite:!1,side:zJ}),this.mistInst=new yJ(new NJ(1,1),this.mistMat,WQ.length),this.mistInst.frustumCulled=!1,this.mistInst.renderOrder=6,this.group.add(this.mistInst)}updateMist(J,Q,$,K){this.mistMat.opacity=0.8*$,this.mistMat.color.setHex(16777215).lerp(K,0.35);let Z=this.mistDummy;for(let U=0;U<WQ.length;U++){let H=WQ[U];Z.position.set(UJ(rH(U,J)),F9+0.55,KJ(H.y)),Z.rotation.set(-0.5,Q,0,"YXZ"),Z.scale.set(H.w,H.h,1),Z.updateMatrix(),this.mistInst.setMatrixAt(U,Z.matrix)}this.mistInst.instanceMatrix.needsUpdate=!0}buildHiddenForest(J){let Q=UJ(J.origin.x)-0.5,$=Q+J.width,K=KJ(J.origin.y)+0.5,Z=K-J.height,U=170;this.waterMesh.scale.set(J.width-i6*2,1,J.height-i6*2),this.waterMesh.position.set((Q+$)/2,F9,(Z+K)/2);let H=[],W=(k,R,B,_)=>{let O=new NJ(R-k,_-B).toNonIndexed();O.rotateX(-Math.PI/2),O.translate((k+R)/2,AJ,(B+_)/2),v8(O,oH),H.push(O)};W(Q-170,$+170,Z-170,Z),W(Q-170,$+170,K,K+170),W(Q-170,Q,Z,K),W($,$+170,Z,K);for(let[k,R,B,_]of[[56,-66,30,24],[78,-52,26,19],[32,-72,28,16],[88,-28,26,13]]){let O=new tJ(B,_,7).toNonIndexed();O.rotateY(k*0.13),O.translate(k,_*0.46,R),O.computeVertexNormals(),v8(O,10335416),H.push(O)}let X=oJ(H,!0,!1);for(let k of H)k.dispose();if(X){let k=new o0({vertexColors:!0});this.horizonGeos.push(X),this.horizonMats.push(k);let R=new m(X,k);LJ(R),this.horizonGroup.add(R)}let q=[],G=(k,R,B)=>{let _=Math.sin(k*127.1+R*311.7+B*74.7)*43758.5453;return _-Math.floor(_)};for(let k=-s6;k<J.height+s6;k++)for(let R=-s6;R<J.width+s6;R++){let B=-Math.min(R,k,J.width-1-R,J.height-1-k);if(B<1-i6||oY(J,R,k)!=="N")continue;if(G(R,k,1)>(B<=1?0.95:0.8-B*0.03))continue;q.push({x:Q+R+0.2+G(R,k,2)*0.6,z:Z+k+0.2+G(R,k,3)*0.6,out:B+i6-1,r:0.72+G(R,k,4)*0.5})}if(q.length===0)return;let Y=new BJ(tH());Y.colorSpace=CJ,Y.magFilter=Y.minFilter=i0,Y.generateMipmaps=!1,this.horizonTex=Y;let F=new NJ(2.1,2.1);F.translate(0,1,0),F.setAttribute("normal",new $J([0,1,0,0,1,0,0,1,0,0,1,0],3));let N=new o0({map:Y,alphaTest:0.5});N.onBeforeCompile=(k)=>{k.uniforms.uYaw=this.treeYaw,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
uniform float uYaw;`).replace("#include <begin_vertex>","vec3 transformed = vec3(position.x * cos(uYaw), position.y, -position.x * sin(uYaw));")};let V=new yJ(F,N,q.length),M=new VJ,E=new B0(5933670),D=new B0(oH),L=new B0;q.forEach((k,R)=>{M.position.set(k.x,AJ-0.12,k.z),M.scale.set(k.r,k.r*(0.95+R%5*0.09),k.r),M.updateMatrix(),V.setMatrixAt(R,M.matrix),V.setColorAt(R,L.copy(E).lerp(D,Math.min(0.96,(k.out/(s6*0.6))**0.8)))}),this.horizonGeos.push(F),this.horizonMats.push(N),this.horizonInst=V,V.frustumCulled=!1,LJ(V),this.horizonGroup.add(V)}clearHorizon(){this.horizonGroup.clear(),this.horizonInst?.dispose(),this.horizonInst=null,this.horizonTex?.dispose(),this.horizonTex=null;for(let J of this.horizonGeos)J.dispose();for(let J of this.horizonMats)J.dispose();this.horizonGeos.length=0,this.horizonMats.length=0}clearBuilt(){if(this.landMesh)this.group.remove(this.landMesh),this.landMesh.geometry.dispose(),this.landMesh.material.dispose(),this.landMesh=null;if(this.wallMesh)this.group.remove(this.wallMesh),this.wallMesh.geometry.dispose(),this.wallMesh.material.dispose(),this.wallMesh=null;if(this.bridgeMesh)this.group.remove(this.bridgeMesh),this.bridgeMesh.geometry.dispose(),this.bridgeMesh.material.dispose(),this.bridgeMesh=null;while(this.railGroup.children.length>0){let J=this.railGroup.children[0];if(this.railGroup.remove(J),J instanceof yJ)J.dispose()}for(let J of this.railGeos)J.dispose();for(let J of this.railMats)J.dispose();this.railGeos.length=0,this.railMats.length=0}ensureBuilt(J,Q){if(!J)return;let $=J.getData(),K=`${Q}:${$.width}x${$.height}`,Z=J.revision;if(this.bakedTileRev!==Z||this.builtKey!==K){this.bakedTileRev=Z;let{widthPx:w,heightPx:p}=J;if(this.terrainCanvas.width!==w||this.terrainCanvas.height!==p)this.terrainCanvas.width=w,this.terrainCanvas.height=p;this.terrainCtx.imageSmoothingEnabled=!1,J.draw(this.terrainCtx,0,0,w,p,0,!0),this.terrainTex.needsUpdate=!0}if(this.builtKey===K)return;this.builtKey=K,this.clearBuilt(),this.clearHorizon(),this.buildHiddenForest($);let U=[],H=[],W=[],X=[],q=[],G=[],Y=[],F=[],N=[],V=[],M=[],E=[],D=(w,p,S,d,s,b,n,x,g,e,q0,a,r,U0,K0,X0)=>{let J0=w.length/3;w.push(s,g,n,b,e,n,s,q0,x,b,a,x),p.push(0,1,0,0,1,0,0,1,0,0,1,0),S.push(r,K0,U0,K0,r,X0,U0,X0),d.push(J0,J0+2,J0+1,J0+1,J0+2,J0+3)},L=(w,p,S,d,s,b,n,x,g,e)=>{let q0=N.length/3;N.push(w,s,p,S,s,d,w,b,p,S,b,d),V.push(n,0,x,n,0,x,n,0,x,n,0,x),M.push(g[0],g[1],g[2],g[0],g[1],g[2],e[0],e[1],e[2],e[0],e[1],e[2]),E.push(q0,q0+2,q0+1,q0+1,q0+2,q0+3)},k=F9-0.16,R=[0.58,0.56,0.51],B=[0.24,0.28,0.3],_=[0.46,0.28,0.18],O=[0.24,0.14,0.09],A=(w,p)=>{let S=b9($,w-1,p-1),d=b9($,w,p-1),s=b9($,w-1,p),b=b9($,w,p);if(!N8(S)||!N8(d)||!N8(s)||!N8(b))return AJ+0.015;return B9},P=[];for(let w=0;w<$.height;w++){let p=$.origin.y+w,S=$.height-1-w,d=1-S/$.height,s=1-(S+1)/$.height,b=KJ(p),n=b-0.5,x=b+0.5;for(let g=0;g<$.width;g++){let e=b9($,g,w);if(e==="W")continue;let q0=$.origin.x+g,a=g/$.width,r=(g+1)/$.width,U0=UJ(q0),K0=U0-0.5,X0=U0+0.5,J0=b9($,g,w+1),H0=b9($,g,w-1),E0=b9($,g-1,w),k0=b9($,g+1,w);if(e==="B"){let y0=A(g,w+1),x0=A(g+1,w+1),n0=A(g,w),u0=A(g+1,w);D(q,G,Y,F,K0,X0,n,x,y0,x0,n0,u0,a,r,d,s);let a0=0.16;if(J0==="W"||J0==="R")L(X0,n,K0,n,x0,Math.min(x0,y0)-a0,0,-1,_,O);if(H0==="W"||H0==="R")L(K0,x,X0,x,n0,Math.min(n0,u0)-a0,0,1,_,O);if(E0==="W"||E0==="R")L(K0,n,K0,x,y0,Math.min(y0,n0)-a0,-1,0,_,O);if(k0==="W"||k0==="R")L(X0,x,X0,n,u0,Math.min(u0,x0)-a0,1,0,_,O);continue}if(e==="R"){let y0=E0==="R"||k0==="R",x0=0.22,n0=E0==="B"?K0:U0-0.22,u0=k0==="B"?X0:U0+0.22,a0=J0==="B"?n:b-0.22,RJ=H0==="B"?x:b+0.22,QJ=A(g,w+1),GJ=A(g+1,w+1),WJ=A(g,w),IJ=A(g+1,w),xJ=(QJ+GJ+WJ+IJ)*0.25,h=[0.64,0.46,0.3],OJ=N.length/3;N.push(n0,QJ,a0,u0,GJ,a0,n0,WJ,RJ,u0,IJ,RJ),V.push(0,1,0,0,1,0,0,1,0,0,1,0),M.push(...h,...h,...h,...h),E.push(OJ,OJ+2,OJ+1,OJ+1,OJ+2,OJ+3);let s0=0.18;L(u0,a0,n0,a0,GJ,GJ-s0,0,-1,_,O),L(n0,RJ,u0,RJ,WJ,WJ-s0,0,1,_,O),L(n0,a0,n0,RJ,QJ,QJ-s0,-1,0,_,O),L(u0,RJ,u0,a0,IJ,IJ-s0,1,0,_,O),P.push({wx:U0,wz:b,yBase:xJ,horiz:y0,post:(g+w&1)===0||xJ<B9-0.02});continue}if(D(U,H,W,X,K0,X0,n,x,AJ,AJ,AJ,AJ,a,r,d,s),N8(J0))L(X0,n,K0,n,AJ,k,0,-1,R,B);if(N8(H0))L(K0,x,X0,x,AJ,k,0,1,R,B);if(N8(E0))L(K0,n,K0,x,AJ,k,-1,0,R,B);if(N8(k0))L(X0,x,X0,n,AJ,k,1,0,R,B)}}let j=new vJ;j.setAttribute("position",new $J(U,3)),j.setAttribute("normal",new $J(H,3)),j.setAttribute("uv",new $J(W,2)),j.setIndex(X);let C=new o0({map:this.terrainTex});if(this.landMesh=new m(j,C),this.landMesh.receiveShadow=!0,LJ(this.landMesh),this.group.add(this.landMesh),q.length>0){let w=new vJ;w.setAttribute("position",new $J(q,3)),w.setAttribute("normal",new $J(G,3)),w.setAttribute("uv",new $J(Y,2)),w.setIndex(F);let p=new o0({map:this.terrainTex});this.bridgeMesh=new m(w,p),this.bridgeMesh.receiveShadow=!0,this.bridgeMesh.castShadow=!0,LJ(this.bridgeMesh),this.group.add(this.bridgeMesh)}if(N.length>0){let w=new vJ;w.setAttribute("position",new $J(N,3)),w.setAttribute("normal",new $J(V,3)),w.setAttribute("color",new $J(M,3)),w.setIndex(E);let p=new o0({vertexColors:!0});this.wallMesh=new m(w,p),this.wallMesh.receiveShadow=!0,LJ(this.wallMesh),this.group.add(this.wallMesh)}if(P.length>0){let w=new o0({color:13186347}),p=new m0({color:16173381,roughness:0.35,metalness:0.6}),S=new o0({color:6044712});this.railMats.push(w,p,S);let d=new M0(0.18,0.72,0.18),s=new PJ(0.12,8,6),b=new M0(1,0.11,0.12),n=new c0(0.11,0.13,0.72,6);this.railGeos.push(d,s,b,n);let x=new yJ(d,w,P.length),g=new yJ(s,p,P.length),e=new yJ(b,w,P.length),q0=new yJ(b,w,P.length),a=new yJ(n,S,P.length),r=new VJ;for(let U0=0;U0<P.length;U0++){let K0=P[U0],X0=K0.yBase;r.position.set(K0.wx,X0+0.36,K0.wz),r.rotation.set(0,0,0),r.scale.set(1,K0.post?1.08:0.92,1),r.updateMatrix(),x.setMatrixAt(U0,r.matrix),r.position.set(K0.wx,X0+(K0.post?0.78:0.7),K0.wz),r.scale.setScalar(K0.post?1.05:0.75),r.updateMatrix(),g.setMatrixAt(U0,r.matrix),r.rotation.set(0,K0.horiz?0:Math.PI/2,0),r.scale.set(1,1,1),r.position.set(K0.wx,X0+0.58,K0.wz),r.updateMatrix(),e.setMatrixAt(U0,r.matrix),r.position.set(K0.wx,X0+0.28,K0.wz),r.updateMatrix(),q0.setMatrixAt(U0,r.matrix),r.rotation.set(0,0,0),r.position.set(K0.wx,X0-0.36,K0.wz),r.scale.setScalar(K0.post?1:0.001),r.updateMatrix(),a.setMatrixAt(U0,r.matrix)}x.castShadow=!0,e.castShadow=!0,LJ(x),LJ(g),LJ(e),LJ(q0),LJ(a),this.railGroup.add(x,g,e,q0,a)}}update(J,Q,$,K,Z,U=0,H=0){this.updateMist(Q*0.001,U,H,K),this.treeYaw.value=U,this.waterMat.uniforms.uTime.value=Q*0.001,this.waterMat.uniforms.uFogColor.value.copy(K),this.waterMat.uniforms.uFogDensity.value=Z;let W=this.waterMat.uniforms.uShallowColor.value,X=this.waterMat.uniforms.uDeepColor.value,q=this.waterMat.uniforms.uGlintColor.value,G=0;if($==="scarlet")this.tmpWaterA.setHex(9193310),this.tmpWaterB.setHex(4857138),this.tmpWaterC.setHex(16762836);else if($==="night")this.tmpWaterA.setHex(2179435),this.tmpWaterB.setHex(991293),this.tmpWaterC.setHex(12573694),G=1;else if($==="snow")this.tmpWaterA.setHex(6530764),this.tmpWaterB.setHex(3829654),this.tmpWaterC.setHex(16317180);else this.tmpWaterA.setHex(4956372),this.tmpWaterB.setHex(2647958),this.tmpWaterC.setHex(14480639);let Y=Math.min(1,1-Math.exp(-Math.max(0.016,J)*3.2));W.lerp(this.tmpWaterA,Y),X.lerp(this.tmpWaterB,Y),q.lerp(this.tmpWaterC,Y),this.curMoonGlow+=(G-this.curMoonGlow)*Y,this.waterMat.uniforms.uMoonGlow.value=this.curMoonGlow}dispose(){this.clearBuilt(),this.terrainTex.dispose(),this.waterMesh.geometry.dispose(),this.waterMat.dispose(),this.mistInst.geometry.dispose(),this.mistInst.dispose(),this.mistMat.dispose(),this.mistTex.dispose(),this.clearHorizon()}}class hK{drawableTexMap=new WeakMap;spriteMatCache=new Map;flatDecalMatCache=new Map;unlitSpriteMatCache=new Map;paletteCache=new Map;neutralWallTex=null;neutralRoofTex=null;sampleCanvas;sampleCtx;ownedTextures=[];ownedMaterials=[];constructor(){this.sampleCanvas=document.createElement("canvas"),this.sampleCanvas.width=48,this.sampleCanvas.height=48,this.sampleCtx=this.sampleCanvas.getContext("2d",{willReadFrequently:!0})}getTextureForDrawable(J){let Q=this.drawableTexMap.get(J);if(!Q)Q=new uJ(J),Q.flipY=!1,Q.colorSpace=CJ,Q.magFilter=i0,Q.minFilter=i0,Q.generateMipmaps=!1,Q.wrapS=I8,Q.wrapT=I8,Q.needsUpdate=!0,this.drawableTexMap.set(J,Q),this.ownedTextures.push(Q);return Q}getDrawableDimensions(J){if("naturalWidth"in J&&J.naturalWidth>0)return{w:J.naturalWidth,h:J.naturalHeight};return{w:J.width||1,h:J.height||1}}applySpriteRefUV(J,Q,$=!1){let K=this.getDrawableDimensions(Q.img),Z=0.25/K.w,U=0.25/K.h,H=Q.sx/K.w+Z,W=(Q.sx+Q.w)/K.w-Z,X=Q.sy/K.h+U,q=(Q.sy+Q.h)/K.h-U,G=$?W:H,Y=$?H:W,F=J.attributes.uv;F.setXY(0,G,X),F.setXY(1,Y,X),F.setXY(2,G,q),F.setXY(3,Y,q),F.needsUpdate=!0}applyCharFrameUV(J,Q,$,K,Z=0){let U=this.getDrawableDimensions(Q.img),H=Q.w/3,W=Q.h/4,X=0.3/U.w,q=0.3/U.h,G=Q.sx+$*H,Y=Q.sy+K*W,F=G/U.w+X,N=(G+H)/U.w-X,V=Y/U.h+q,M=(Y+W-Z)/U.h-q,E=J.attributes.uv;E.setXY(0,F,V),E.setXY(1,N,V),E.setXY(2,F,M),E.setXY(3,N,M),E.needsUpdate=!0}getLitAtlasMaterial(J,Q="std"){let $=this.getTextureForDrawable(J),K=`${$.uuid}:${Q}`,Z=this.spriteMatCache.get(K);if(!Z)Z=new o0({map:$,alphaTest:0.42,transparent:!1,side:zJ}),this.spriteMatCache.set(K,Z),this.ownedMaterials.push(Z);return Z}getFlatDecalAtlasMaterial(J){let Q=this.getTextureForDrawable(J),$=this.flatDecalMatCache.get(Q.uuid);if(!$)$=new o0({map:Q,alphaTest:0.42,transparent:!1,side:zJ,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.flatDecalMatCache.set(Q.uuid,$),this.ownedMaterials.push($);return $}getUnlitAtlasMaterial(J,Q=!1){let $=this.getTextureForDrawable(J),K=`${$.uuid}:${Q?"tr":"at"}`,Z=this.unlitSpriteMatCache.get(K);if(!Z)Z=new h0({map:$,alphaTest:Q?0.05:0.42,transparent:Q,side:zJ}),this.unlitSpriteMatCache.set(K,Z),this.ownedMaterials.push(Z);return Z}getNeutralWallTexture(){if(this.neutralWallTex)return this.neutralWallTex;let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#e8e8e8",Q.fillRect(0,0,64,64),Q.fillStyle="#b0b0b0",Q.fillRect(0,0,64,5),Q.fillRect(0,58,64,6),Q.fillRect(0,0,4,64),Q.fillRect(60,0,4,64),Q.fillRect(30,0,4,64),Q.fillRect(0,30,64,3),Q.fillStyle="#ffffff",Q.fillRect(10,12,14,12),Q.fillRect(40,12,14,12),Q.strokeStyle="#989898",Q.lineWidth=2,Q.strokeRect(10,12,14,12),Q.strokeRect(40,12,14,12);let $=new BJ(J);return $.colorSpace=CJ,$.magFilter=i0,$.minFilter=i0,$.wrapS=A8,$.wrapT=A8,$.needsUpdate=!0,this.neutralWallTex=$,this.ownedTextures.push($),$}getNeutralRoofTexture(){if(this.neutralRoofTex)return this.neutralRoofTex;let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#dcdcdc",Q.fillRect(0,0,64,64),Q.fillStyle="#a6a6a6";for(let K=0;K<64;K+=8)Q.fillRect(0,K,64,2);Q.fillStyle="#f4f4f4";for(let K=2;K<64;K+=8)for(let Z=K%16===2?0:4;Z<64;Z+=8)Q.fillRect(Z,K,3,2);let $=new BJ(J);return $.colorSpace=CJ,$.magFilter=i0,$.minFilter=i0,$.wrapS=A8,$.wrapT=A8,$.needsUpdate=!0,this.neutralRoofTex=$,this.ownedTextures.push($),$}sampleBuildingPalette(J,Q){let $=this.paletteCache.get(J);if($)return $;let K=32,Z=32,U=this.sampleCtx;U.clearRect(0,0,K,Z);try{U.drawImage(Q.img,Q.sx,Q.sy,Q.w,Q.h,0,0,K,Z);let H=U.getImageData(0,0,K,Z).data,W=0,X=0,q=0,G=0,Y=0,F=0,N=0,V=0;for(let R=2;R<Z-2;R++)for(let B=4;B<K-4;B++){let _=(R*K+B)*4;if(H[_+3]<200)continue;let A=H[_],P=H[_+1],j=H[_+2];if(A+P+j<75)continue;if(R<Z*0.42)W+=A,X+=P,q+=j,G++;else Y+=A,F+=P,N+=j,V++}let M=(R,B,_,O,A)=>{if(O<4)return A;let P=Math.max(28,Math.min(240,Math.round(R/O))),j=Math.max(28,Math.min(240,Math.round(B/O))),C=Math.max(28,Math.min(240,Math.round(_/O)));return P<<16|j<<8|C},E=M(W,X,q,G,3885144),D=M(Y,F,N,V,10256998),L=J.includes("hakurei")||J.includes("scarlet")||J.includes("torii")?12072492:J.includes("moriya")||J.includes("kappa")?3112302:8149566,k={wallHex:D,roofHex:E,accentHex:L};return this.paletteCache.set(J,k),k}catch{let H={wallHex:10256998,roofHex:3885144,accentHex:8149566};return this.paletteCache.set(J,H),H}}dispose(){for(let J of this.ownedMaterials)J.dispose();for(let J of this.ownedTextures)J.dispose();this.ownedMaterials.length=0,this.ownedTextures.length=0,this.spriteMatCache.clear(),this.flatDecalMatCache.clear(),this.unlitSpriteMatCache.clear(),this.paletteCache.clear(),this.neutralWallTex=null,this.neutralRoofTex=null}}var eH=260;class xK{textures;group=new f0;skids=new yJ(new NJ(0.1,0.07).rotateX(-Math.PI/2),new h0({color:2761776,transparent:!0,opacity:0.32,depthWrite:!1}),eH);at=new DJ;slots=[];constructor(J){this.textures=J;this.skids.count=0,this.skids.frustumCulled=!1,this.skids.renderOrder=1,this.group.add(this.skids)}drawSkids(J,Q){let $=Q?.riding?.fx,K=0;if($)for(let Z of $.marks){let U=$.markAlpha(Z,J);if(U<=0||K>=eH)continue;let H=U/0.34;this.at.makeScale(H,1,H).setPosition(UJ(Z.x),0.021,KJ(Z.y)),this.skids.setMatrixAt(K++,this.at)}if(K>0||this.skids.count>0)this.skids.instanceMatrix.needsUpdate=!0;this.skids.count=K}update(J,Q,$,K,Z,U){this.drawSkids(J,U);let H=0;if(U){let{list:W,count:X}=U.collect(J,$,K,Z);for(let q=0;q<X;q++){let G=W[q],Y=G.ref??Z.get(G.sheet);if(!Y||G.alpha<0.25)continue;let F=G.sheet.startsWith("characters/"),N=this.slots[H]??=this.make();H++,N.mesh.visible=!0,N.mesh.material=this.textures.getLitAtlasMaterial(Y.img,"char");let V=F&&G.heading===JW?HQ(G.dir,Q):0,M=`${V}:${G.sheet}:${Y.sx}:${Y.sy}:${Y.w}:${Y.h}`;if(N.key!==M)if(N.key=M,F)this.textures.applyCharFrameUV(N.geo,Y,1,V);else this.textures.applySpriteRefUV(N.geo,Y);N.mesh.position.set(UJ(G.x),0.1+G.z/JJ,KJ(G.y)+0.05+q*0.002),N.mesh.rotation.set(0,Q,-G.rot),N.mesh.scale.set(G.w/JJ,G.h/JJ,1)}}for(let W=H;W<this.slots.length;W++)this.slots[W].mesh.visible=!1}make(){let J=new NJ(1,1),Q=new m(J);return Q.rotation.order="YXZ",this.group.add(Q),{mesh:Q,geo:J,key:""}}dispose(){for(let J of this.slots)J.geo.dispose();this.skids.geometry.dispose(),this.skids.material.dispose(),this.skids.dispose()}}var QW=new B0(4863269);function aY(J){switch(J){case 2:return 0;case 1:return Math.PI;case 3:return Math.PI/2;case 0:return-Math.PI/2;default:return 0}}function rY(J,Q,$){let K=(Q-J+Math.PI)%(Math.PI*2)-Math.PI;if(K<-Math.PI)K+=Math.PI*2;return J+K*$}function tY(J){let Q=J==="hakurei",$=document.createElement("canvas");$.width=128,$.height=64;let K=$.getContext("2d"),Z=document.createElement("canvas");Z.width=128,Z.height=64;let U=Z.getContext("2d");U.fillStyle="#000000",U.fillRect(0,0,128,64),K.fillStyle=Q?"#faf3e0":"#e2ecec",K.fillRect(0,0,128,34),K.fillStyle=Q?"#b91c1c":"#0f766e",K.fillRect(0,34,128,30),K.fillStyle="#29201a",K.fillRect(0,0,128,2),K.fillRect(0,62,128,2),K.fillRect(0,0,2,64),K.fillRect(126,0,2,64),K.fillStyle=Q?"#f59e0b":"#d97706",K.fillRect(2,33,124,3),K.fillStyle=Q?"#7f1d1d":"#115e59";for(let q=22;q<110;q+=22)K.fillRect(q,38,1,22);K.fillStyle="#18181b",K.fillRect(18,50,20,14),K.fillRect(88,50,20,14),K.strokeStyle="#3f2e21",K.lineWidth=2,K.strokeRect(108,10,14,48),K.fillStyle="#475569",K.fillRect(114,10,2,48);let H=[8,33,58,83];for(let q=0;q<H.length;q++){let G=H[q];if(K.fillStyle="#292524",K.fillRect(G-1,7,21,22),K.fillStyle="#fef3c7",K.fillRect(G,8,19,20),U.fillStyle="#fde68a",U.fillRect(G,8,19,20),q===1||q===2)K.fillStyle=q===1?Q?"#dc2626":"#2563eb":Q?"#7c3aed":"#059669",K.fillRect(G+6,17,7,11),K.fillStyle="#fde4cf",K.fillRect(G+6,12,7,6),K.fillStyle=q===1?"#1e1b4b":"#92400e",K.fillRect(G+5,11,9,3),U.fillStyle="#92400e",U.fillRect(G+6,12,7,15);K.fillStyle="#ffffff",K.fillRect(G+2,10,3,6),K.fillRect(G+5,10,2,3)}K.fillStyle="#fef3c7",K.fillRect(110,12,10,16),U.fillStyle="#fde68a",U.fillRect(110,12,10,16),K.fillStyle="#fef9c3",K.fillRect(48,42,30,11),K.strokeStyle="#78350f",K.lineWidth=1,K.strokeRect(48,42,30,11),K.fillStyle=Q?"#b91c1c":"#0f766e",K.fillRect(51,46,24,3);let W=new BJ($);W.colorSpace=CJ,W.magFilter=i0,W.minFilter=i0,W.needsUpdate=!0;let X=new BJ(Z);return X.colorSpace=CJ,X.magFilter=i0,X.minFilter=i0,X.needsUpdate=!0,{map:W,emissiveMap:X}}function $W(J,Q){let $=J==="hakurei",K=document.createElement("canvas");K.width=64,K.height=64;let Z=K.getContext("2d"),U=document.createElement("canvas");U.width=64,U.height=64;let H=U.getContext("2d");if(H.fillStyle="#000000",H.fillRect(0,0,64,64),Z.fillStyle=$?"#faf3e0":"#e2ecec",Z.fillRect(0,0,64,34),Z.fillStyle=$?"#b91c1c":"#0f766e",Z.fillRect(0,34,64,30),Z.fillStyle="#29201a",Z.fillRect(0,0,64,2),Z.fillRect(0,62,64,2),Z.fillStyle="#f59e0b",Z.fillRect(2,33,60,3),Z.fillStyle="#292524",Z.fillRect(7,8,50,21),Z.fillStyle="#fef3c7",Z.fillRect(9,10,21,17),Z.fillRect(34,10,21,17),H.fillStyle="#fde68a",H.fillRect(9,10,21,17),H.fillRect(34,10,21,17),Q){Z.fillStyle="#1c1917",Z.fillRect(16,2,32,6),Z.fillStyle="#fef08a",Z.fillRect(18,3,28,4),H.fillStyle="#fef08a",H.fillRect(18,3,28,4),Z.fillStyle="#334155",Z.fillRect(20,42,24,14),Z.fillStyle="#cbd5e1";for(let q=44;q<55;q+=3)Z.fillRect(22,q,20,1)}else Z.fillStyle="#ef4444",Z.fillRect(8,44,8,6),Z.fillRect(48,44,8,6),H.fillStyle="#ef4444",H.fillRect(8,44,8,6),H.fillRect(48,44,8,6),Z.fillStyle="#fef9c3",Z.fillRect(24,46,16,8);let W=new BJ(K);W.colorSpace=CJ,W.magFilter=i0,W.minFilter=i0,W.needsUpdate=!0;let X=new BJ(U);return X.colorSpace=CJ,X.magFilter=i0,X.minFilter=i0,X.needsUpdate=!0,{map:W,emissiveMap:X}}function eY(){let J=document.createElement("canvas");J.width=48,J.height=32;let Q=J.getContext("2d"),$=document.createElement("canvas");$.width=48,$.height=32;let K=$.getContext("2d");K.fillStyle="#000000",K.fillRect(0,0,48,32),Q.fillStyle="#3b2110",Q.fillRect(0,0,48,32),Q.fillStyle="#7c451c",Q.fillRect(2,16,44,14),Q.fillStyle="#5c3214";for(let H=6;H<46;H+=5)Q.fillRect(H,16,1,14);Q.fillStyle="#f59e0b",Q.fillRect(1,14,46,2),Q.fillStyle="#fde68a",Q.fillRect(3,14,2,2),Q.fillRect(43,14,2,2);for(let[H,W]of[[4,11],[18,12],[33,11]])Q.fillStyle="#fef3c7",Q.fillRect(H,3,W,10),K.fillStyle="#fde68a",K.fillRect(H,3,W,10),Q.fillStyle="#ffffff",Q.fillRect(H+1,4,2,4);let Z=new BJ(J);Z.colorSpace=CJ,Z.magFilter=i0,Z.minFilter=i0,Z.needsUpdate=!0;let U=new BJ($);return U.colorSpace=CJ,U.magFilter=i0,U.minFilter=i0,U.needsUpdate=!0,{map:Z,emissiveMap:U}}function J1(){let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#8c572b",Q.fillRect(0,0,64,64);for(let K=0;K<64;K+=8)Q.fillStyle=K%16===0?"#9c6334":"#7c4b23",Q.fillRect(0,K,64,7),Q.fillStyle="#4e2d14",Q.fillRect(0,K+7,64,1);Q.fillStyle="#5c3618";for(let K=14;K<64;K+=18)Q.fillRect(K,0,3,64);let $=new BJ(J);return $.colorSpace=CJ,$.magFilter=i0,$.minFilter=i0,$.needsUpdate=!0,$}function Q1(){let J=document.createElement("canvas");J.width=128,J.height=128;let Q=J.getContext("2d");Q.clearRect(0,0,128,128),Q.fillStyle="#a855f7",Q.beginPath(),Q.ellipse(64,64,48,28,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#4c1d95",Q.beginPath(),Q.ellipse(64,64,42,22,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#09040e",Q.beginPath(),Q.ellipse(64,64,36,17,0,0,Math.PI*2),Q.fill();for(let[Z,U,H]of[[46,62,7],[66,66,8],[82,60,6]])Q.fillStyle="#fef9c3",Q.beginPath(),Q.ellipse(Z,U,H,H*0.55,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#dc2626",Q.beginPath(),Q.ellipse(Z,U,H*0.45,H*0.48,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#09040e",Q.fillRect(Z-1,U-H*0.45,2,H*0.9);let $=(Z,U)=>{Q.fillStyle="#dc2626",Q.fillRect(Z-10,U-5,8,8),Q.fillRect(Z+2,U-5,8,8),Q.fillStyle="#f43f5e",Q.fillRect(Z-8,U-3,5,4),Q.fillRect(Z+3,U-3,5,4),Q.fillStyle="#fef08a",Q.fillRect(Z-2,U-3,4,5)};$(32,42),$(96,42),$(32,86),$(96,86);let K=new BJ(J);return K.colorSpace=CJ,K.magFilter=i0,K.minFilter=i0,K.needsUpdate=!0,K}function $1(){let J=document.createElement("canvas");J.width=16,J.height=64;let Q=J.getContext("2d"),$=Q.createLinearGradient(0,0,0,64);$.addColorStop(0,"rgba(255,255,255,0.95)"),$.addColorStop(0.45,"rgba(255,255,255,0.38)"),$.addColorStop(1,"rgba(255,255,255,0.0)"),Q.fillStyle=$,Q.fillRect(0,0,16,64);let K=new BJ(J);return K.needsUpdate=!0,K}function K1(J,Q,$){if(!$)return AJ;let K=Math.round(J),Z=Math.round(Q);if(iJ($,K,Z)!=="B")return AJ;let U=(q)=>q!=="W"&&q!=="B"&&q!=="R",H=J-K+0.5,W=Q-Z+0.5,X=1;if(U(iJ($,K,Z+1)))X=Math.min(X,Math.max(0.08,1-W));if(U(iJ($,K,Z-1)))X=Math.min(X,Math.max(0.08,W));if(U(iJ($,K-1,Z)))X=Math.min(X,Math.max(0.08,H));if(U(iJ($,K+1,Z)))X=Math.min(X,Math.max(0.08,1-H));return AJ+B9*X}class gK{textures;group=new f0;busesGroup=new f0;cablesGroup=new f0;cableMat=null;gondolasGroup=new f0;boatGroup=new f0;catapultGroup=new f0;gapGroup=new f0;busVisuals=[];gondolaVisuals=[];playerGondola;gondolaTex;headlightFadeTex;gTrolleyGeo;gRoofGeo;gChimneyGeo;gBodyGeo;gBumperGeo;gLanternGeo;gShadowGeo;gSteamGeo;gBrassMat;gCopperMat;gFloorMat;gLanternMat;gShadowMat;boatRoot;leftOarPivot;rightOarPivot;boatRiderMesh;boatRiderGeo;boatWakeGroup;boatRiderLastKey="";arcBeads=[];arcBeadMatA;arcBeadMatB;reticleOuter;reticleInner;reticleMat;flyRiderMesh;flyRiderGeo;flyShadowMesh;flyRiderLastKey="";gapTearMesh;gapHaloMesh;ownedGeos=[];ownedMats=[];ownedTexs=[];constructor(J){this.textures=J;this.group.name="Transit3D",this.group.add(this.busesGroup,this.cablesGroup,this.gondolasGroup,this.boatGroup,this.catapultGroup,this.gapGroup),this.gondolaTex=eY(),this.trackTex(this.gondolaTex.map),this.trackTex(this.gondolaTex.emissiveMap),this.headlightFadeTex=this.trackTex($1());let Q=[],$=new M0(0.44,0.08,0.11);$.translate(0,0.04,0),Q.push($);for(let E of[-0.15,0.15]){let D=new c0(0.08,0.08,0.07,8);D.rotateX(Math.PI/2),D.translate(E,0.09,0),Q.push(D)}let K=new c0(0.022,0.024,0.68,6);K.rotateZ(-0.24),K.translate(-0.08,-0.32,0);let Z=new c0(0.022,0.024,0.68,6);Z.rotateZ(0.24),Z.translate(0.08,-0.32,0),Q.push(K,Z),this.gTrolleyGeo=this.trackGeo(oJ(Q,!1,!1));for(let E of Q)E.dispose();this.gRoofGeo=this.trackGeo(new c0(0.32,0.62,0.2,4)),this.gRoofGeo.rotateY(Math.PI/4),this.gChimneyGeo=this.trackGeo(new c0(0.045,0.055,0.26,7)),this.gBodyGeo=this.trackGeo(new M0(0.88,0.62,0.64)),this.gBumperGeo=this.trackGeo(new M0(0.94,0.06,0.7)),this.gLanternGeo=this.trackGeo(new PJ(0.085,8,6)),this.gShadowGeo=this.trackGeo(new E9(0.46,14)),this.gShadowGeo.rotateX(-Math.PI/2),this.gSteamGeo=this.trackGeo(new PJ(0.09,6,5)),this.gBrassMat=this.trackMat(new m0({color:14251782,roughness:0.35,metalness:0.65})),this.gCopperMat=this.trackMat(new m0({color:11817737,roughness:0.4,metalness:0.55})),this.gFloorMat=this.trackMat(new o0({color:4137745})),this.gLanternMat=this.trackMat(new h0({color:16707722})),this.gShadowMat=this.trackMat(new h0({color:592656,transparent:!0,opacity:0.24,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.busVisuals.push(this.createBusVisual("hakurei")),this.busVisuals.push(this.createBusVisual("kappa"));for(let E of this.busVisuals)this.busesGroup.add(E.root);this.buildCableLines();let U=y8.length*XQ;for(let E=0;E<U;E++){let D=new B0(y8[Math.floor(E/XQ)].color);D.lerp(QW,0.32);let L=this.createGondolaVisual(D.getHex());this.gondolaVisuals.push(L),this.gondolasGroup.add(L.root,L.groundShadow)}this.playerGondola=this.createGondolaVisual(11817737),this.playerGondola.root.visible=!1,this.playerGondola.groundShadow.visible=!1,this.gondolasGroup.add(this.playerGondola.root,this.playerGondola.groundShadow);let H=this.createBoatVisual();this.boatRoot=H.root,this.leftOarPivot=H.leftOarPivot,this.rightOarPivot=H.rightOarPivot,this.boatRiderMesh=H.riderMesh,this.boatRiderGeo=H.riderGeo,this.boatWakeGroup=H.wakeGroup,this.boatRoot.visible=!1,this.boatGroup.add(this.boatRoot);let W=this.trackGeo(new a9(0.13,0));this.arcBeadMatA=this.trackMat(new h0({color:16638023})),this.arcBeadMatB=this.trackMat(new h0({color:3003583}));for(let E=0;E<20;E++){let D=new m(W,E%2===0?this.arcBeadMatA:this.arcBeadMatB);D.visible=!1,this.arcBeads.push(D),this.catapultGroup.add(D)}let X=this.trackGeo(new Y9(0.48,0.68,24));X.rotateX(-Math.PI/2);let q=this.trackGeo(new Y9(0.14,0.26,16));q.rotateX(-Math.PI/2),this.reticleMat=this.trackMat(new h0({color:4906624,side:zJ,transparent:!0,opacity:0.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.reticleOuter=new m(X,this.reticleMat),this.reticleInner=new m(q,this.reticleMat),this.reticleOuter.visible=!1,this.reticleInner.visible=!1,this.reticleOuter.renderOrder=5,this.reticleInner.renderOrder=5,this.catapultGroup.add(this.reticleOuter,this.reticleInner),this.flyRiderGeo=this.trackGeo(new NJ(1.15,1.15));let G=this.trackMat(new h0({color:16707722,side:zJ}));this.flyRiderMesh=new m(this.flyRiderGeo,G),this.flyRiderMesh.visible=!1,this.catapultGroup.add(this.flyRiderMesh);let Y=this.trackGeo(new E9(0.45,16));Y.rotateX(-Math.PI/2);let F=this.trackMat(new h0({color:592656,transparent:!0,opacity:0.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));this.flyShadowMesh=new m(Y,F),this.flyShadowMesh.visible=!1,this.flyShadowMesh.renderOrder=4,this.catapultGroup.add(this.flyShadowMesh);let N=this.trackTex(Q1()),V=this.trackMat(new h0({map:N,transparent:!0,alphaTest:0.08,side:zJ,depthWrite:!1}));this.gapTearMesh=new m(this.trackGeo(new NJ(2.1,2.1)),V);let M=this.trackMat(new h0({color:12616956,transparent:!0,opacity:0.42,blending:X9,depthWrite:!1}));this.gapHaloMesh=new m(this.trackGeo(new Y9(0.75,1.12,24)),M),this.gapHaloMesh.position.z=-0.04,this.gapGroup.add(this.gapHaloMesh,this.gapTearMesh),this.gapGroup.visible=!1}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}trackTex(J){return this.ownedTexs.push(J),J}createBusVisual(J){let Q=new f0,$=J==="hakurei",K=tY(J),Z=$W(J,!0),U=$W(J,!1);this.trackTex(K.map),this.trackTex(K.emissiveMap),this.trackTex(Z.map),this.trackTex(Z.emissiveMap),this.trackTex(U.map),this.trackTex(U.emissiveMap);let H=this.trackMat(new m0({map:K.map,emissive:16708551,emissiveMap:K.emissiveMap,emissiveIntensity:0.22,roughness:0.62,metalness:0.08})),W=this.trackMat(new m0({map:Z.map,emissive:16708551,emissiveMap:Z.emissiveMap,emissiveIntensity:0.28,roughness:0.6,metalness:0.08})),X=this.trackMat(new m0({map:U.map,emissive:16765120,emissiveMap:U.emissiveMap,emissiveIntensity:0.35,roughness:0.62,metalness:0.08})),q=this.trackMat(new o0({color:$?10033947:1138265})),G=this.trackMat(new o0({color:$?16446432:14870768})),Y=this.trackMat(new o0({color:2042167})),F=this.trackMat(new m0({color:13751771,roughness:0.3,metalness:0.72})),N=this.trackMat(new m0({color:16096779,roughness:0.3,metalness:0.7})),V=this.trackMat(new o0({color:1579035})),M=new m(this.trackGeo(new M0(2.34,1.12,1.16)),[W,X,G,Y,H,H]);M.position.set(0,0.78,0),M.castShadow=!0,M.receiveShadow=!0,Q.add(M);let E=new m(this.trackGeo(new M0(2.38,0.1,1.2)),q);E.position.set(0,1.38,0),E.castShadow=!0;let D=new m(this.trackGeo(new M0(2.04,0.09,0.96)),G);D.position.set(-0.04,1.46,0),Q.add(E,D);let L=this.trackGeo(new M0(0.1,0.11,1.24)),k=new m(L,F);k.position.set(1.19,0.28,0);let R=new m(L,F);R.position.set(-1.19,0.28,0);let B=this.trackGeo(new M0(0.06,0.16,0.12)),_=new m(B,F);_.position.set(1.12,1.06,-0.64);let O=new m(B,F);O.position.set(1.12,1.06,0.64),Q.add(k,R,_,O);let A=new m(this.trackGeo(new c0(0.12,0.12,0.06,10)),N);A.rotation.z=Math.PI/2,A.position.set(1.18,0.56,0);let P=this.trackMat(new h0({color:16707722})),j=this.trackGeo(new PJ(0.085,8,6)),C=new m(j,P);C.position.set(1.18,0.44,-0.38);let w=new m(j,P);w.position.set(1.18,0.44,0.38),Q.add(A,C,w);let p=this.trackMat(new h0({color:16096779})),S=this.trackGeo(new PJ(0.065,6,5)),d=[];for(let[X0,J0]of[[1.14,-0.52],[1.14,0.52],[-1.14,-0.52],[-1.14,0.52]]){let H0=new m(S,p);H0.position.set(X0,1.44,J0),H0.visible=!1,Q.add(H0),d.push(H0)}let s=[];if($){let X0=new m(this.trackGeo(new M0(0.42,0.08,0.36)),q);X0.position.set(0.18,1.54,0);let J0=new m(this.trackGeo(new c0(0.18,0.18,0.08,12)),N);J0.rotation.x=Math.PI/2,J0.position.set(0.18,1.72,0),Q.add(X0,J0)}else{let X0=new m(this.trackGeo(new c0(0.075,0.1,0.48,8)),N);X0.position.set(-0.62,1.72,0.24);let J0=new m(this.trackGeo(new c0(0.12,0.08,0.08,8)),N);J0.position.set(-0.62,1.96,0.24),Q.add(X0,J0);let H0=this.trackGeo(new PJ(0.15,7,5));for(let E0=0;E0<3;E0++){let k0=this.trackMat(new h0({color:15857145,transparent:!0,opacity:0.65,depthWrite:!1})),y0=new m(H0,k0);y0.position.set(-0.62,2.08+E0*0.22,0.24),Q.add(y0),s.push(y0)}}let b=new f0,n=this.trackGeo(new tJ(0.54,3,14,1,!0));n.rotateZ(Math.PI/2);let x=this.trackMat(new h0({color:16708551,alphaMap:this.headlightFadeTex,transparent:!0,opacity:0.28,blending:X9,depthWrite:!1,side:U8})),g=new m(n,x);g.position.set(2.65,0.36,-0.35),g.rotation.z=-0.07;let e=new m(n,x);e.position.set(2.65,0.36,0.35),e.rotation.z=-0.07,b.add(g,e),b.visible=!1,Q.add(b);let q0=this.trackGeo(new c0(0.24,0.24,0.14,12));q0.rotateX(Math.PI/2);let a=this.trackGeo(new c0(0.11,0.11,0.16,8));a.rotateX(Math.PI/2);let r=[];for(let[X0,J0]of[[-0.72,-0.56],[-0.72,0.56],[0.72,-0.56],[0.72,0.56]]){let H0=new m(q0,V);H0.position.set(X0,0.24,J0);let E0=new m(a,N);H0.add(E0),Q.add(H0),r.push(H0)}let U0=this.trackGeo(new E9(1,16));U0.rotateX(-Math.PI/2);let K0=new m(U0,this.gShadowMat);return K0.scale.set(1.38,1,0.72),K0.position.set(0,0.025,0),K0.renderOrder=2,Q.add(K0),{root:Q,wheels:r,headlightCones:b,headlightMat:x,bodyMats:[H,W,X],hazardFlashers:d,steamPuffs:s,curYaw:0,initedYaw:!1}}buildCableLines(){let J=[];for(let $ of y8)for(let K=0;K<$.stations.length-1;K++){let Z=$.stations[K],U=$.stations[K+1],H=UJ(Z.x),W=KJ(Z.y),X=UJ(U.x),q=KJ(U.y),G=new H6(new y(H,X6,W),new y((H+X)*0.5,X6-0.84,(W+q)*0.5),new y(X,X6,q));J.push(new p6(G,14,0.013,4,!1))}let Q=oJ(J,!1,!1);for(let $ of J)$.dispose();if(Q){let $=this.trackMat(new h0({color:15262936,transparent:!0,opacity:0.5,depthWrite:!1}));this.cableMat=$;let K=new m(this.trackGeo(Q),$);LJ(K),this.cablesGroup.add(K)}}createGondolaVisual(J){let Q=new f0,$=new f0;Q.add($);let K=this.trackMat(new o0({color:J})),Z=this.trackMat(new m0({map:this.gondolaTex.map,emissive:16639626,emissiveMap:this.gondolaTex.emissiveMap,emissiveIntensity:0.22,roughness:0.65})),U=Z,H=new m(this.gTrolleyGeo,this.gBrassMat),W=new m(this.gRoofGeo,K);W.scale.set(1.26,1,0.96),W.position.set(0,-0.68,0);let X=new m(this.gChimneyGeo,this.gCopperMat);X.position.set(-0.24,-0.52,0.14);let q=this.trackMat(new h0({color:15857145,transparent:!0,opacity:0.55,depthWrite:!1})),G=new m(this.gSteamGeo,q);G.position.set(-0.24,-0.34,0.14);let Y=new m(this.gBodyGeo,[U,U,this.gFloorMat,this.gFloorMat,Z,Z]);Y.position.set(0,-1.07,0),Y.castShadow=!0;let F=new m(this.gBumperGeo,this.gBrassMat);F.position.set(0,-1.35,0);let N=new m(this.gLanternGeo,this.gLanternMat);N.position.set(0,-1.46,0),$.add(H,W,X,G,Y,F,N);let V=new m(this.gShadowGeo,this.gShadowMat);return V.renderOrder=1,{root:Q,cabinPivot:$,roofMat:K,sideMat:Z,endMat:U,steamPuff:G,groundShadow:V}}createBoatVisual(){let J=new f0,Q=this.trackTex(J1()),$=this.trackMat(new o0({map:Q})),K=this.trackMat(new o0({color:6043160})),Z=this.trackMat(new o0({color:14427686})),U=this.trackMat(new m0({color:14251782,roughness:0.35,metalness:0.65})),H=this.trackMat(new o0({color:13935466})),W=this.trackMat(new h0({color:16707722})),X=[],q=new M0(1.38,0.08,0.62);q.translate(0,0.06,0);let G=new M0(1.42,0.24,0.08);G.rotateX(0.18),G.translate(0,0.18,-0.34);let Y=new M0(1.42,0.24,0.08);Y.rotateX(-0.18),Y.translate(0,0.18,0.34);let F=new M0(0.1,0.24,0.66);F.rotateZ(0.2),F.translate(-0.72,0.19,0);let N=new tJ(0.4,0.56,4);N.rotateZ(-Math.PI/2),N.rotateX(Math.PI/4),N.scale(1,0.52,0.94),N.translate(0.92,0.22,0),X.push(q,G,Y,F,N);let V=this.trackGeo(oJ(X,!1,!0));for(let q0 of X)q0.dispose();let M=new m(V,$);M.castShadow=!0;let E=new m(this.trackGeo(new M0(0.32,0.06,0.64)),K);E.position.set(-0.04,0.24,0);let D=new m(this.trackGeo(new M0(0.24,0.06,0.5)),K);D.position.set(0.46,0.24,0);let L=new m(this.trackGeo(new M0(0.28,0.06,0.34)),Z);L.position.set(-0.04,0.29,0);let k=new m(this.trackGeo(new c0(0.022,0.026,0.52,6)),U);k.position.set(0.84,0.44,0);let R=new m(this.trackGeo(new M0(0.22,0.03,0.03)),U);R.position.set(0.94,0.68,0);let B=new m(this.trackGeo(new c0(0.095,0.095,0.18,10)),W);B.position.set(1.02,0.56,0);let _=this.trackGeo(new c0(0.105,0.105,0.03,10)),O=new m(_,K);O.position.set(1.02,0.66,0);let A=new m(_,K);A.position.set(1.02,0.46,0);let P=(q0)=>{let a=new f0;a.position.set(0.06,0.28,q0*0.36);let r=new m(this.trackGeo(new c0(0.03,0.03,0.08,6)),U),U0=new m(this.trackGeo(new c0(0.022,0.024,0.92,6)),H);U0.rotation.x=Math.PI/2,U0.position.set(0,-0.02,q0*0.34);let K0=new m(this.trackGeo(new M0(0.14,0.025,0.36)),H);return K0.position.set(0,-0.04,q0*0.86),a.add(r,U0,K0),a},j=P(-1),C=P(1),w=this.trackGeo(new NJ(0.96,0.96)),p=this.trackMat(new h0({color:16777215,side:zJ})),S=new m(w,p);S.position.set(-0.04,0.72,0);let d=new f0,s=this.trackMat(new h0({color:14742270,transparent:!0,opacity:0.44,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),b=this.trackGeo(new Y9(0.68,0.86,20));b.rotateX(-Math.PI/2);let n=new m(b,s);n.renderOrder=2;let x=this.trackGeo(new NJ(0.95,0.14));x.rotateX(-Math.PI/2);let g=new m(x,s);g.position.set(-1.12,0,-0.34),g.rotation.y=0.32,g.renderOrder=2;let e=new m(x,s);return e.position.set(-1.12,0,0.34),e.rotation.y=-0.32,e.renderOrder=2,d.add(n,g,e),J.add(M,E,D,L,k,R,B,O,A,j,C,S,d),{root:J,leftOarPivot:j,rightOarPivot:C,riderMesh:S,riderGeo:w,wakeGroup:d}}spanYawAndY(J,Q,$,K){let Z=y8[J];if(!Z||Z.stations.length<2)return{yaw:0,y:X6};let U=0,H=K??0,W=!1;for(let q=0;q<Z.stations.length-1;q++){let G=Z.stations[q],Y=Z.stations[q+1],F=Y.x-G.x,N=Y.y-G.y,V=F*F+N*N||1,M=((Q-G.x)*F+($-G.y)*N)/V;if(M>=-0.03&&M<=1.03){let E=Math.max(0,Math.min(1,M)),D=G.x+F*E,L=G.y+N*E;if(Math.hypot(Q-D,$-L)<=1.2){U=Math.atan2(N,F),H=K!==void 0?Math.max(0,Math.min(1,K)):E,W=!0;break}}}let X=W?H:K!==void 0?Math.max(0,Math.min(1,K)):0;return{yaw:U,y:X6-2*X*(1-X)*0.84}}update(J,Q,$,K,Z,U,H,W,X,q,G,Y,F){let N=Z==="night"?0.34:Z==="scarlet"?0.16:0,V=Z==="night"?1.05:Z==="scarlet"?0.55:0.22;if(X){let L=Math.floor(Q/360)%2===0;for(let k=0;k<X.buses.length&&k<this.busVisuals.length;k++){let R=X.buses[k],B=this.busVisuals[k],_=UJ(R.x),O=KJ(R.y),A=K1(R.x,R.y,U),P=R.speed>0.2?Math.sin(Q*0.018+k)*0.02:0;B.root.position.set(_,A+P,O);let j=aY(R.dir);if(!B.initedYaw)B.curYaw=j,B.initedYaw=!0;else B.curYaw=rY(B.curYaw,j,1-Math.exp(-$*10));B.root.rotation.y=B.curYaw,B.headlightCones.visible=N>0.01,B.headlightMat.opacity=N;for(let p of B.bodyMats)p.emissiveIntensity=V;let C=R.speed<0.15;for(let p of B.hazardFlashers)p.visible=C&&L;for(let p of B.wheels)p.rotation.z=-R.wheelPhase*1.4;for(let p=0;p<B.steamPuffs.length;p++){let S=B.steamPuffs[p],d=(Q*0.0018+p/3)%1;S.position.set(-0.62-d*0.55,2.02+d*0.72,0.24),S.scale.setScalar(0.55+d*1.05),S.material.opacity=(1-d)*0.62}let w=0;for(let p of G)if(p.busIdx===k&&p.chat)F.push({wx:_,wy:A+1.92+w*0.45,wz:O,speaker:p.name,text:p.chat}),w++}}let M=q?q.get3DSnapshot(J):null,E=M?M.clockSec:Q*0.001,D=0;for(let L=0;L<y8.length;L++)for(let k=0;k<XQ;k++){let R=this.gondolaVisuals[D++],B=KW(E,L,k),_=UJ(B.x),O=KJ(B.y),A=this.spanYawAndY(L,B.x,B.y,B.segT);R.root.position.set(_,A.y,O),R.root.rotation.y=A.yaw,R.cabinPivot.rotation.x=Math.sin(Q*0.0024+L*1.9+k*3.1)*0.055,R.cabinPivot.rotation.z=Math.cos(Q*0.0018+L+k)*0.028,R.sideMat.emissiveIntensity=V;let P=(Q*0.002+L*0.37+k*0.5)%1;R.steamPuff.position.set(-0.24-P*0.22,-0.34+P*0.44,0.14),R.steamPuff.scale.setScalar(0.5+P*0.9),R.steamPuff.material.opacity=(1-P)*0.5;let j=U?iJ(U,Math.round(B.x),Math.round(B.y)):"",C=j==="W"?F9+0.03:j==="B"?B9+0.02:0.018;R.groundShadow.position.set(_,C,O);let w=0;for(let p of Y)if(p.lineIdx===L&&p.cabinIdx===k&&p.chat)F.push({wx:_,wy:A.y+0.25+w*0.45,wz:O,speaker:p.name,text:p.chat}),w++}if(this.cableMat)this.cableMat.opacity=M?.mode==="cablecar"?0.95:0.5;if(M&&M.mode==="cablecar"){let L=Math.max(0,M.rideLineIdx);this.playerGondola.root.visible=!0,this.playerGondola.groundShadow.visible=!0;let k=UJ(M.rideCurX),R=KJ(M.rideCurY),B=this.spanYawAndY(L,M.rideCurX,M.rideCurY);this.playerGondola.root.position.set(k,B.y,R),this.playerGondola.root.rotation.y=B.yaw,this.playerGondola.cabinPivot.rotation.x=Math.sin(Q*0.0028)*0.06;let _=y8[L];if(_)this.playerGondola.roofMat.color.set(_.color).lerp(QW,0.3);this.playerGondola.sideMat.emissiveIntensity=Math.max(0.45,V);let O=Q*0.0022%1;this.playerGondola.steamPuff.position.set(-0.24-O*0.22,-0.34+O*0.44,0.14),this.playerGondola.steamPuff.scale.setScalar(0.55+O*0.9),this.playerGondola.steamPuff.material.opacity=(1-O)*0.55;let A=U?iJ(U,Math.round(M.rideCurX),Math.round(M.rideCurY)):"";this.playerGondola.groundShadow.position.set(k,A==="W"?F9+0.03:A==="B"?B9+0.02:0.018,R)}else this.playerGondola.root.visible=!1,this.playerGondola.groundShadow.visible=!1;if(M&&M.mode==="boat"){this.boatRoot.visible=!0;let L=UJ(M.boatX),k=KJ(M.boatY),R=Math.sin(Q*0.004)*0.028;this.boatRoot.position.set(L,F9+0.05+R,k),this.boatRoot.rotation.y=M.boatHeading;let B=Math.sin(M.boatOarPhase)*0.52,_=Math.cos(M.boatOarPhase)*0.18;this.leftOarPivot.rotation.set(-_,B,0),this.rightOarPivot.rotation.set(_,-B,0),this.boatWakeGroup.position.y=-0.015-R,this.boatWakeGroup.scale.setScalar(M.boatBoosted?1.38+Math.sin(Q*0.02)*0.12:1),this.boatRiderMesh.rotation.y=K-M.boatHeading;let O=H.get(W);if(O){let A=this.textures.getLitAtlasMaterial(O.img,"char");if(this.boatRiderMesh.material!==A)this.boatRiderMesh.material=A;let P=`${W}:${O.sx}:${O.sy}`;if(this.boatRiderLastKey!==P)this.textures.applyCharFrameUV(this.boatRiderGeo,O,1,0),this.boatRiderLastKey=P}}else this.boatRoot.visible=!1;if(M&&M.mode==="catapult_aim"){let L=UJ(M.catOriginX),k=KJ(M.catOriginY),R=UJ(M.targetX),B=KJ(M.targetY),_=Math.hypot(R-L,B-k),O=Math.max(2.6,Math.min(8.5,_*0.34));this.arcBeadMatA.color.setHex(M.aimGap?12616956:M.targetValid?16638023:16281969),this.arcBeadMatB.color.setHex(M.aimGap?16007006:M.targetValid?3003583:15680580);for(let A=0;A<this.arcBeads.length;A++){let P=(A+Q*0.002%1)/this.arcBeads.length,j=this.arcBeads[A];j.visible=!0,j.position.set(L+(R-L)*P,0.55+4*O*P*(1-P),k+(B-k)*P),j.rotation.set(Q*0.004+A,Q*0.005,0),j.scale.setScalar(0.75+Math.sin(P*Math.PI)*0.45)}this.reticleOuter.visible=!0,this.reticleInner.visible=!0,this.reticleOuter.position.set(R,0.048,B),this.reticleInner.position.set(R,0.049,B),this.reticleOuter.scale.setScalar(1+Math.sin(Q*0.01)*0.12),this.reticleOuter.rotation.y=Q*0.003,this.reticleMat.color.setHex(M.aimGap?11032055:M.targetValid?4906624:15680580),this.flyRiderMesh.visible=!1,this.flyShadowMesh.visible=!1}else if(M&&M.mode==="catapult_fly"){for(let _ of this.arcBeads)_.visible=!1;this.reticleOuter.visible=!1,this.reticleInner.visible=!1;let L=UJ(M.flyCurX),k=KJ(M.flyCurY),R=Math.max(0.55,M.flyCurZ/JJ+0.55);this.flyRiderMesh.visible=!M.astride,this.flyRiderMesh.position.set(L,R,k),this.flyRiderMesh.rotation.set(0,K,M.flySpin);let B=H.get(W);if(B){let _=this.textures.getLitAtlasMaterial(B.img,"char");if(this.flyRiderMesh.material!==_)this.flyRiderMesh.material=_;let O=`${W}:${B.sx}:${B.sy}`;if(this.flyRiderLastKey!==O){if(W.startsWith("touhou/"))this.textures.applySpriteRefUV(this.flyRiderGeo,B);else this.textures.applyCharFrameUV(this.flyRiderGeo,B,1,0);this.flyRiderLastKey=O}}this.flyShadowMesh.visible=!0,this.flyShadowMesh.position.set(L,0.038,k),this.flyShadowMesh.scale.setScalar(Math.max(0.32,1-R*0.09))}else{for(let L of this.arcBeads)L.visible=!1;this.reticleOuter.visible=!1,this.reticleInner.visible=!1,this.flyRiderMesh.visible=!1,this.flyShadowMesh.visible=!1}if(M&&M.mode==="gap_warp"){this.gapGroup.visible=!0;let L=M.gapProgress,k=L<0.5?M.gapFromX:M.gapToX,R=L<0.5?M.gapFromY:M.gapToY;this.gapGroup.position.set(UJ(k),1.18,KJ(R)),this.gapGroup.rotation.y=K;let B=Math.sin(L*Math.PI);this.gapGroup.scale.setScalar(0.32+B*1.05),this.gapHaloMesh.rotation.z=Q*0.008}else this.gapGroup.visible=!1}dispose(){for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();for(let J of this.ownedTexs)J.dispose();this.ownedGeos.length=0,this.ownedMats.length=0,this.ownedTexs.length=0}}var Z1=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = clip.xyww;
  }
`,U1=`
  uniform vec3 uTopColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uBottomColor;
  uniform float uStarAmount;
  uniform float uTime;
  varying vec3 vDir;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  void main() {
    float h = clamp(vDir.y, -1.0, 1.0);
    vec3 col = h >= 0.0
      ? mix(uHorizonColor, uTopColor, pow(h, 0.58))
      : mix(uHorizonColor, uBottomColor, clamp(-h * 2.5, 0.0, 1.0));

    if (uStarAmount > 0.01 && h > -0.02) {
      vec3 cell = floor(vDir * 95.0);
      float r = hash31(cell);
      if (r > 0.991) {
        float twinkle = 0.55 + 0.45 * sin(uTime * 2.4 + r * 80.0);
        col += vec3(0.95, 0.97, 1.0) * uStarAmount * twinkle * smoothstep(-0.02, 0.14, h);
      }
    }
    gl_FragColor = vec4(col, 1.0);
  }
`,H1=`
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aIntensity;
  attribute float aPhase;
  uniform float uTime;
  uniform float uLanternGlow;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    float flick = 0.9 + 0.12 * sin(uTime * 6.0 + aPhase);
    vAlpha = clamp(uLanternGlow * aIntensity * 0.72 * flick, 0.0, 0.95);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((aSize * 320.0 * uPixelRatio) / max(1.0, -mvPos.z), 4.0, 140.0);
  }
`,W1=`
  uniform sampler2D uMap;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor * tex.rgb, a);
  }
`,X1=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform vec3 uCamTarget;
  uniform float uSpan;
  uniform float uFallSpeed;
  uniform float uWindX;
  uniform float uIsNight;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vColor;

  void main() {
    float seed = aSeed.x;
    float spd = aSeed.y;
    float mixT = aSeed.z;
    float drift = aSeed.w;
    vColor = mix(uColorA, uColorB, mixT);

    float halfSpan = uSpan * 0.5;
    vec3 p = position;
    if (uIsNight > 0.5) {
      p.x += sin(uTime * 0.9 + seed) * 1.4;
      p.y = 0.65 + mod(position.y + cos(uTime * 1.2 + seed * 1.3) * 0.5, 3.6);
      p.z += cos(uTime * 0.8 + seed * 0.7) * 1.4;
    } else {
      p.x += uTime * uWindX * spd + sin(uTime * 1.4 + seed) * 0.6;
      p.y = 0.2 + mod(position.y - uTime * uFallSpeed * spd, 9.6);
      p.z += uTime * drift * 0.35 + cos(uTime * 1.2 + seed) * 0.45;
    }

    // True GPU modulo wrap around camera target (instant teleport-safe!)
    p.x = uCamTarget.x + mod(p.x - uCamTarget.x + halfSpan, uSpan) - halfSpan;
    p.z = uCamTarget.z + mod(p.z - uCamTarget.z + halfSpan, uSpan) - halfSpan;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((uSize * 300.0 * uPixelRatio) / max(1.0, -mvPos.z), 2.0, 26.0);
  }
`,q1=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying vec3 vColor;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * uOpacity;
    if (a < 0.05) discard;
    gl_FragColor = vec4(vColor * tex.rgb, a);
  }
`,aJ={clear:{skyTop:3903444,skyHorizon:12444410,skyBottom:8171732,fogHex:12378359,fogDensity:0.0062,sunHex:16774620,sunIntensity:1.55,hemiSky:14676735,hemiGround:6058834,hemiIntensity:1.05,starAmount:0,moonOpacity:0,lanternGlow:0,particleColorA:16758741,particleColorB:16639626,particleSize:0.24},scarlet:{skyTop:6033448,skyHorizon:14047853,skyBottom:4985892,fogHex:12733022,fogDensity:0.0145,sunHex:16752296,sunIntensity:1.18,hemiSky:16754360,hemiGround:5054253,hemiIntensity:0.9,starAmount:0.08,moonOpacity:0.18,lanternGlow:0.58,particleColorA:16478597,particleColorB:16622767,particleSize:0.3},night:{skyTop:462116,skyHorizon:1715802,skyBottom:792368,fogHex:1385802,fogDensity:0.0108,sunHex:12113151,sunIntensity:0.62,hemiSky:5008560,hemiGround:1383988,hemiIntensity:0.62,starAmount:1,moonOpacity:1,lanternGlow:1,particleColorA:16707722,particleColorB:8843180,particleSize:0.28},snow:{skyTop:8365260,skyHorizon:15331064,skyBottom:12176610,fogHex:14674421,fogDensity:0.0112,sunHex:16120319,sunIntensity:1.32,hemiSky:16317180,hemiGround:8162464,hemiIntensity:1.08,starAmount:0,moonOpacity:0,lanternGlow:0.35,particleColorA:16777215,particleColorB:16502760,particleSize:0.26}},ZW={...aJ.clear,skyTop:5926840,skyHorizon:16757611,skyBottom:13208170,fogHex:15907210,fogDensity:0.0078,sunHex:16755036,sunIntensity:1.5,hemiSky:16765869,hemiGround:5917269,hemiIntensity:0.86,lanternGlow:0.42},qQ=320,f8=3;function F1(){let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d"),$=Q.createRadialGradient(32,32,2,32,32,32);$.addColorStop(0,"rgba(255, 255, 255, 1.0)"),$.addColorStop(0.32,"rgba(255, 244, 210, 0.72)"),$.addColorStop(0.68,"rgba(255, 210, 140, 0.22)"),$.addColorStop(1,"rgba(255, 180, 100, 0.0)"),Q.fillStyle=$,Q.fillRect(0,0,64,64);let K=new BJ(J);return K.needsUpdate=!0,K}class pK{group=new f0;skyMesh;skyMat;moonGroup=new f0;moonDiscGeo;moonDiscMat;moonHaloMat;glowTex;petalTex;pointLights=[];bestIdxScratch=new Int32Array(f8);bestD2Scratch=new Float64Array(f8);haloPoints=null;haloMat;builtAnchorVer=-1;pointLightsEnabled=!0;particles;partMat;lastParticleWeather=null;curSkyTop=new B0(aJ.clear.skyTop);curSkyHorizon=new B0(aJ.clear.skyHorizon);curSkyBottom=new B0(aJ.clear.skyBottom);curFog=new B0(aJ.clear.fogHex);curSun=new B0(aJ.clear.sunHex);curHemiSky=new B0(aJ.clear.hemiSky);curHemiGround=new B0(aJ.clear.hemiGround);curFogDensity=aJ.clear.fogDensity;curSunIntensity=aJ.clear.sunIntensity;curHemiIntensity=aJ.clear.hemiIntensity;curStar=0;curMoon=0;curLanternGlow=aJ.clear.lanternGlow;tmpColor=new B0;tmpColor2=new B0;targetColor(J,Q,$){let K=this.tmpColor.setHex(Q[J]);if($){if($.golden>0)K.lerp(this.tmpColor2.setHex(ZW[J]),$.golden);if($.night>0)K.lerp(this.tmpColor2.setHex(aJ.night[J]),$.night)}return K}targetValue(J,Q,$){let K=Q[J];if($)K+=(ZW[J]-K)*$.golden,K+=(aJ.night[J]-K)*$.night;return K}constructor(){this.group.name="Weather3D",this.glowTex=F1();let J=document.createElement("canvas");J.width=16,J.height=16;let Q=J.getContext("2d");Q.fillStyle="#ffffff",Q.beginPath(),Q.ellipse(8,8,6,4.5,Math.PI/6,0,Math.PI*2),Q.fill(),this.petalTex=new BJ(J),this.petalTex.needsUpdate=!0,this.skyMat=new q9({vertexShader:Z1,fragmentShader:U1,side:K9,depthTest:!0,depthWrite:!1,depthFunc:C6,uniforms:{uTopColor:{value:this.curSkyTop.clone()},uHorizonColor:{value:this.curSkyHorizon.clone()},uBottomColor:{value:this.curSkyBottom.clone()},uStarAmount:{value:0},uTime:{value:0}}}),this.skyMesh=new m(new PJ(185,24,16),this.skyMat),this.skyMesh.renderOrder=999,this.skyMesh.frustumCulled=!1,this.group.add(this.skyMesh),this.moonDiscMat=new h0({color:16775388,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.moonDiscGeo=new PJ(7.6,18,14);let $=new m(this.moonDiscGeo,this.moonDiscMat);this.moonHaloMat=new b6({map:this.glowTex,color:16707722,transparent:!0,opacity:0,blending:X9,depthWrite:!1,fog:!1});let K=new x7(this.moonHaloMat);K.scale.set(36,36,1),this.moonGroup.add($,K),this.moonGroup.visible=!1,this.group.add(this.moonGroup);for(let W=0;W<f8;W++){let X=new a7(16762477,0,12,1.7);this.pointLights.push(X),this.group.add(X)}this.haloMat=new q9({vertexShader:H1,fragmentShader:W1,transparent:!0,depthWrite:!1,blending:X9,uniforms:{uMap:{value:this.glowTex},uTime:{value:0},uLanternGlow:{value:0},uPixelRatio:{value:1}}});let Z=new Float32Array(qQ*3),U=new Float32Array(qQ*4);for(let W=0;W<qQ;W++)Z[W*3]=(Math.random()-0.5)*34,Z[W*3+1]=Math.random()*9.6,Z[W*3+2]=(Math.random()-0.5)*34,U[W*4]=Math.random()*Math.PI*2,U[W*4+1]=0.6+Math.random()*0.9,U[W*4+2]=Math.random(),U[W*4+3]=(Math.random()-0.5)*2;let H=new vJ;H.setAttribute("position",new jJ(Z,3)),H.setAttribute("aSeed",new jJ(U,4)),this.partMat=new q9({vertexShader:X1,fragmentShader:q1,transparent:!0,depthWrite:!1,blending:H8,uniforms:{uMap:{value:this.petalTex},uTime:{value:0},uCamTarget:{value:new y},uSpan:{value:34},uFallSpeed:{value:0.72},uWindX:{value:0.45},uIsNight:{value:0},uSize:{value:0.24},uPixelRatio:{value:1},uOpacity:{value:0.8},uColorA:{value:new B0(aJ.clear.particleColorA)},uColorB:{value:new B0(aJ.clear.particleColorB)}}}),this.particles=new x6(H,this.partMat),this.particles.frustumCulled=!1,this.group.add(this.particles)}setPointLightsEnabled(J){if(this.pointLightsEnabled=J,!J)for(let Q of this.pointLights)Q.intensity=0}setParticleBudgetRatio(J){this.particles.geometry.setDrawRange(0,Math.max(40,Math.round(qQ*J)))}syncHalos(J,Q){if(this.builtAnchorVer===Q)return;if(this.builtAnchorVer=Q,this.haloPoints)this.group.remove(this.haloPoints),this.haloPoints.geometry.dispose(),this.haloPoints=null;if(J.length===0)return;let $=J.length,K=new Float32Array($*3),Z=new Float32Array($*3),U=new Float32Array($),H=new Float32Array($),W=new Float32Array($),X=new B0;for(let G=0;G<$;G++){let Y=J[G];K[G*3]=Y.x,K[G*3+1]=Y.y,K[G*3+2]=Y.z,X.setHex(Y.color),Z[G*3]=X.r,Z[G*3+1]=X.g,Z[G*3+2]=X.b,U[G]=Y.kind==="bonfire"?2.6:Y.kind==="stall"?2.2:1.75,H[G]=Y.intensity,W[G]=G*1.73}let q=new vJ;q.setAttribute("position",new jJ(K,3)),q.setAttribute("aColor",new jJ(Z,3)),q.setAttribute("aSize",new jJ(U,1)),q.setAttribute("aIntensity",new jJ(H,1)),q.setAttribute("aPhase",new jJ(W,1)),this.haloPoints=new x6(q,this.haloMat),this.haloPoints.frustumCulled=!1,this.group.add(this.haloPoints)}configureParticles(J){if(this.lastParticleWeather===J)return;this.lastParticleWeather=J;let Q=aJ[J],$=J==="night",K=J==="clear"||J==="snow";this.partMat.uniforms.uMap.value=K?this.petalTex:this.glowTex,this.partMat.uniforms.uFallSpeed.value=$?0:J==="snow"?1.85:J==="scarlet"?0.35:0.72,this.partMat.uniforms.uWindX.value=$?0.32:J==="snow"?-0.95:J==="scarlet"?0.75:0.45,this.partMat.uniforms.uIsNight.value=$?1:0,this.partMat.uniforms.uSize.value=Q.particleSize,this.partMat.uniforms.uOpacity.value=K?0.8:0.94,this.partMat.uniforms.uColorA.value.setHex(Q.particleColorA),this.partMat.uniforms.uColorB.value.setHex(Q.particleColorB),this.partMat.blending=K?H8:X9,this.partMat.needsUpdate=!0}update(J,Q,$,K,Z,U,H,W,X,q,G=0,Y=1,F=null){let N=aJ[$],V=Math.min(1,1-Math.exp(-J*3.2));if(this.curSkyTop.lerp(this.targetColor("skyTop",N,F),V),this.curSkyHorizon.lerp(this.targetColor("skyHorizon",N,F),V),this.curSkyBottom.lerp(this.targetColor("skyBottom",N,F),V),this.curFog.lerp(this.targetColor("fogHex",N,F),V),this.curSun.lerp(this.targetColor("sunHex",N,F),V),this.curHemiSky.lerp(this.targetColor("hemiSky",N,F),V),this.curHemiGround.lerp(this.targetColor("hemiGround",N,F),V),this.curFogDensity+=(this.targetValue("fogDensity",N,F)-this.curFogDensity)*V,this.curSunIntensity+=(this.targetValue("sunIntensity",N,F)-this.curSunIntensity)*V,this.curHemiIntensity+=(this.targetValue("hemiIntensity",N,F)-this.curHemiIntensity)*V,this.curStar+=(this.targetValue("starAmount",N,F)-this.curStar)*V,this.curMoon+=(this.targetValue("moonOpacity",N,F)-this.curMoon)*V,this.curLanternGlow+=(this.targetValue("lanternGlow",N,F)-this.curLanternGlow)*V,H.color.copy(this.curFog),H.density=this.curFogDensity,U.background instanceof B0)U.background.copy(this.curFog);W.color.copy(this.curSun),W.intensity=this.curSunIntensity,X.color.copy(this.curHemiSky),X.groundColor.copy(this.curHemiGround),X.intensity=this.curHemiIntensity;let M=Q*0.001;if(this.skyMesh.position.copy(Z),this.skyMat.uniforms.uTopColor.value.copy(this.curSkyTop),this.skyMat.uniforms.uHorizonColor.value.copy(this.curSkyHorizon),this.skyMat.uniforms.uBottomColor.value.copy(this.curSkyBottom),this.skyMat.uniforms.uStarAmount.value=this.curStar,this.skyMat.uniforms.uTime.value=M,this.moonGroup.visible=this.curMoon>0.02,this.moonGroup.visible)this.moonGroup.position.set(Z.x-10,Z.y+10,Z.z-132),this.moonDiscMat.opacity=this.curMoon,this.moonHaloMat.opacity=this.curMoon*0.65;if(this.syncHalos(q,G),this.haloPoints){let D=this.curLanternGlow>0.06;if(this.haloPoints.visible=D,D)this.haloMat.uniforms.uTime.value=M,this.haloMat.uniforms.uLanternGlow.value=this.curLanternGlow,this.haloMat.uniforms.uPixelRatio.value=Y}let E=Q*0.006;if(this.pointLightsEnabled&&this.curLanternGlow>0.2&&q.length>0){let D=this.bestIdxScratch,L=this.bestD2Scratch;for(let k=0;k<f8;k++)D[k]=-1,L[k]=1/0;for(let k=0;k<q.length;k++){let R=q[k],B=R.x-K.x,_=R.z-K.z,O=B*B+_*_;if(O>420)continue;let A=0;for(let P=1;P<f8;P++)if(L[P]>L[A])A=P;if(O<L[A])L[A]=O,D[A]=k}for(let k=0;k<f8;k++){let R=this.pointLights[k],B=D[k];if(B>=0){let _=q[B],O=_.kind==="bonfire"?0.88+0.22*Math.sin(E*2.4+B):0.96+0.04*Math.sin(E+B);R.position.set(_.x,_.y+0.25,_.z),R.color.setHex(_.color),R.intensity=this.curLanternGlow*4.4*_.intensity*O}else R.intensity=0}}else for(let D=0;D<f8;D++)this.pointLights[D].intensity=0;this.configureParticles(F&&F.night>0.55?"night":$),this.partMat.uniforms.uTime.value=M,this.partMat.uniforms.uCamTarget.value.copy(K),this.partMat.uniforms.uPixelRatio.value=Y}dispose(){if(this.skyMesh.geometry.dispose(),this.skyMat.dispose(),this.moonDiscGeo.dispose(),this.moonDiscMat.dispose(),this.moonHaloMat.dispose(),this.glowTex.dispose(),this.petalTex.dispose(),this.haloPoints)this.haloPoints.geometry.dispose();this.haloMat.dispose(),this.particles.geometry.dispose(),this.partMat.dispose()}}function vE(J){let{canvas:Q,hudCanvas:$,onContextLost:K}=J,Z=$.getContext("2d"),U=new LK({canvas:Q,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});U.outputColorSpace=CJ,U.toneMapping=P6,U.toneMappingExposure=1.08,U.shadowMap.enabled=!0,U.shadowMap.type=k8,U.shadowMap.autoUpdate=!1,U.shadowMap.needsUpdate=!0;let H=(J0)=>{J0.preventDefault(),K?.()};Q.addEventListener("webglcontextlost",H);let W=new f7,X=new B0(12378359),q=new f6(X.getHex(),0.0085);W.background=X.clone(),W.fog=q;let G=new s7(14676735,6058834,1.05);W.add(G);let Y=new t7(16774624,1.55);Y.position.set(18,28,16),Y.castShadow=!0,Y.shadow.mapSize.width=1024,Y.shadow.mapSize.height=1024,Y.shadow.camera.near=4,Y.shadow.camera.far=84,Y.shadow.camera.left=-20,Y.shadow.camera.right=20,Y.shadow.camera.top=20,Y.shadow.camera.bottom=-20,Y.shadow.bias=-0.0005,Y.shadow.normalBias=0.035,W.add(Y),W.add(Y.target);let F=new _K,N=new hK,V=new bK,M=new fK,E=new jK(N);E.setBespokeLandmarkBuilder((J0,H0,E0,k0,y0,x0)=>M.build(J0,H0,E0,k0,y0,x0),()=>M.clearGeometries());let D=new SK(N),L=new gK(N),k=new xK(N),R=new pK,B=new yK,_=[];W.add(R.group),W.add(V.group),W.add(E.group),W.add(D.group),W.add(L.group),W.add(k.group),W.add(B.group);let O=window.innerWidth||1,A=window.innerHeight||1,P=1,j=1,C=0,w=0,p=NaN,S=NaN,d=NaN,s=-1,b=Q.getBoundingClientRect(),n=null,x=0,g=!1,e=60,q0=0,a=0,r=0,U0=document.getElementById("perf-hud"),K0=()=>{if(Q.style.display==="none")return;O=window.innerWidth||1,A=window.innerHeight||1;let J0=Math.min(window.devicePixelRatio||1,1.75),E0=Math.sqrt(2073600/Math.max(1,O*A)),k0=J0*j;if(k0>E0)k0=Math.max(0.75,E0);P=Math.max(0.5,k0),U.setPixelRatio(P),U.setSize(O,A,!1),$.width=Math.max(2,Math.floor(O*P)),$.height=Math.max(2,Math.floor(A*P)),$.style.width=`${O}px`,$.style.height=`${A}px`,F.setAspect(O/A);let y0=Q.getBoundingClientRect();if(y0.width>1&&y0.height>1)b=y0,F.setCachedRect(y0)};return K0(),window.addEventListener("resize",K0),{render:(J0)=>{let H0=performance.now(),{now:E0,dt:k0,simMs:y0,rttMs:x0,jitterMs:n0,slowLine:u0,grid:a0,tilemap:RJ,sprites:QJ,worldVersion:GJ,buildingList:WJ,objectList:IJ,local:xJ,renderX:h,renderY:OJ,transport:s0,busSystem:fJ,easterEggs:V0,weather:t0}=J0;n=a0;let w0=V0?V0.getFxNow(E0):E0,p0=t0?t0.mode:"clear",gJ=t0?t0.visualMode():"clear";if(k0>0)e=e*0.9+1/k0*0.1;V.ensureBuilt(RJ,GJ);let T=RJ?.getData()??null;E.ensureBuilt(WJ,IJ,QJ,T,GJ);let I=s0?.getCameraTarget()??fJ?.getCameraTarget()??null,u=I?I.x:h,W0=I?I.y:OJ,Z0=s0?.mode==="cablecar"?3.8:s0?.mode==="catapult_fly"?2.4:0.35,F0=0,D0=0;if(s0){let N0=s0.getShakeOffset(E0);F0+=N0.sx,D0+=N0.sy}if(V0){let N0=V0.getShakeOffset(E0);F0+=N0.sx,D0+=N0.sy}F.update(k0,u,W0,Z0,Boolean(I),F0,D0,a0);let i=F.getYawRad(),Q0=Math.round(F.target.x),O0=Math.round(F.target.z),v=Math.round((t0?t0.sunEast:0.9)*40)/40,$0=Q0!==p||O0!==d||v!==S;if($0)p=Q0,d=O0,S=v,Y.target.position.set(Q0,0,O0),Y.position.set(Q0+v*20,28-Math.abs(v)*6,O0+16);if(U.shadowMap.enabled){let N0=C>=1?3:2;if($0||E.buildVersion!==s||++w>=N0)s=E.buildVersion,w=0,U.shadowMap.needsUpdate=!0}if(R.update(k0,w0,p0,F.target,F.camera.position,W,q,Y,G,E.lightAnchors,E.buildVersion,P,t0?t0.natural:null),V.update(k0,w0,gJ,q.color,q.density,i,t0?t0.lakeMist(w0):0),t0)E.dragonEyeMat.color.set(t0.dragonEye());E.update(E0,w0,i,xJ.clickRing,T,t0?t0.darkness(w0):0);let t=F.getPreset()==="overview"?36:26;D.update(J0,i,w0,t);let Y0=Boolean(s0?.hidesGroundPlayer())||Boolean(fJ?.isRiding());B.update(w0,i,a0,h,OJ,Y0,J0.spellFx,J0.passport,J0.critters),_.length=0;let G0=F6(J0.skins,J0.mySkinIdx);if(L.update(E0,w0,k0,i,gJ,T,QJ,G0,fJ,s0,D.busPassengers,D.cablePassengers,_),k.update(E0,i,h,OJ,QJ,J0.toys),U.render(W,F.camera),b.width<=1)b=Q.getBoundingClientRect();if(D.drawHudOverlay(Z,O,A,P,b,F,E0,_),V0?.isTimeStopped(E0))Z.setTransform(P,0,0,P,0,0),Z.fillStyle="rgba(148, 163, 184, 0.24)",Z.fillRect(0,0,O,A),Z.strokeStyle="rgba(199, 210, 254, 0.55)",Z.lineWidth=4,Z.strokeRect(2,2,O-4,A-4);if(x>0.01){if(Z.setTransform(P,0,0,P,0,0),Z.fillStyle="#0c0a09",Z.globalAlpha=x,Z.fillRect(0,0,O,A),Z.globalAlpha=1,!g)x=Math.max(0,x-k0*4.5)}if(U0&&U0.classList.contains("open")){let N0=performance.now()-H0;if(q0=q0*0.85+y0*0.15,a=a*0.85+N0*0.15,E0-r>200){r=E0;let b0=n0!==void 0?` (jit ${Math.round(n0)} ms)`:"",j0=U.info.render;U0.textContent=`MODE  : 3D HD-2D (${F.getPreset()})
FPS   : ${Math.round(e)}
Sim   : ${q0.toFixed(2)} ms
Draw  : ${a.toFixed(2)} ms (${j0.calls} calls / ${j0.triangles} tris)
RTT   : ${Math.round(x0)} ms${b0}
DPR   : ${P.toFixed(2)} (Q ${Math.round(j*100)}%)`+(u0?`
${u0}`:"")}}},resize:K0,setActive(J0){if(J0)K0();else Z.setTransform(1,0,0,1,0,0),Z.clearRect(0,0,$.width,$.height)},snapCamera(J0,H0,E0){let k0=E0??n;if(!k0)return;F.snapTo2DPx(J0,H0,k0)},viewTiles(){return F.viewTiles()},screenToWorldPx(J0,H0,E0){let k0=E0??n;if(!k0){let y0=F.screenToGround(J0,H0,Q);return{x:y0.x*32,y:y0.z*32}}return F.screenToWorldPx(J0,H0,Q,k0)},screenToTile(J0,H0,E0){return F.screenToTile(J0,H0,Q)},projectTileToClient(J0,H0,E0=0){if(b.width<=1)b=Q.getBoundingClientRect();return F.projectWorldToClient(UJ(J0),E0,KJ(H0),b)},getCameraYawRad:()=>F.getYawRad(),getPreset:()=>F.getPreset(),cyclePreset:()=>F.cyclePreset(),rotateYaw:(J0)=>F.rotateYaw(J0),tiltPitch:(J0)=>F.tiltPitch(J0),zoomBy:(J0)=>F.zoomBy(J0),resetCamera:()=>F.reset(),stepDownQuality(){if(C>=2)return!1;if(C++,C===1)j=0.75,R.setParticleBudgetRatio(0.6);else j=0.6,U.shadowMap.enabled=!1,R.setPointLightsEnabled(!1),R.setParticleBudgetRatio(0.4);return K0(),!0},triggerFade(){g=!1,x=1},holdFade(){x=1,g=!0},releaseFade(){g=!1},captureFrameToCanvas(J0,H0,E0,k0,y0,x0,n0,u0,a0){try{return U.render(W,F.camera),J0.drawImage(Q,H0,E0,k0,y0,x0,n0,u0,a0),J0.drawImage($,H0,E0,k0,y0,x0,n0,u0,a0),!0}catch{return!1}},dispose(){window.removeEventListener("resize",K0),Q.removeEventListener("webglcontextlost",H),R.dispose(),L.dispose(),k.dispose(),B.dispose(),V.dispose(),E.dispose(),M.dispose(),D.dispose(),N.dispose(),U.dispose()}}}export{vE as createCampus3DRenderer};
