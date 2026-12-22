import{R as TH,S as zK,U as UQ,W as yH,X as fH}from"./main-2q5ks65s.js";import"./main-xx1rnwkd.js";import{ba as AH,oa as IH,pa as HQ,sa as f8,ua as xH,za as _H}from"./main-cpebr63j.js";import{Ga as s6,Ia as vH}from"./main-71nmz3h1.js";import{Ka as iJ}from"./main-3vnwnmxc.js";import"./main-p114qeqj.js";import{Db as PH,xb as zH,zb as CH}from"./main-6y1911xq.js";import"./main-g66dgzp9.js";import"./main-x8s8wcvz.js";import"./main-2ka7eych.js";var IZ="187";var _Z=0,xQ=1,zZ=2;var k8=1,CZ=2,K6=3,U8=0,$9=1,zJ=2,B8=0,H8=1,X9=2,gQ=3,pQ=4,PZ=5;var Z6=100,TZ=101,SZ=102,wZ=103,jZ=104,vZ=200,yZ=201,fZ=202,hZ=203,bZ=204,xZ=205,gZ=206,pZ=207,mZ=208,uZ=209,dZ=210,lZ=211,cZ=212,nZ=213,sZ=214,iZ=0,oZ=1,aZ=2,C6=3,rZ=4,tZ=5,eZ=6,JU=7,QU=0,$U=1,KU=2,j9=0,mQ=1,uQ=2,dQ=3,lQ=4,cQ=5,nQ=6,P6=7;var T6=301,U6=302,A7=303,I7=304,A8=1000,I8=1001,ZU=1002,s0=1003,UU=1004;var S6=1005;var R9=1006,_7=1007;var W8=1008;var C9=1009,HU=1010,WU=1011,w6=1012,sQ=1013,X8=1014,n9=1015,v9=1016,iQ=1017,oQ=1018,_8=1020,XU=35902,qU=35899,FU=1021,YU=1022,s9=1023,H6=1026,q8=1027,NU=1028,aQ=1029,z8=1030,rQ=1031;var tQ=1033,z7=33776,C7=33777,P7=33778,T7=33779,eQ=35840,J$=35841,Q$=35842,$$=35843,K$=36196,Z$=37492,U$=37496,H$=37488,W$=37489,S7=37490,X$=37491,q$=37808,F$=37809,Y$=37810,N$=37811,E$=37812,O$=37813,G$=37814,D$=37815,V$=37816,R$=37817,M$=37818,L$=37819,k$=37820,B$=37821,A$=36492,I$=36494,_$=36495,z$=36283,C$=36284,w7=36285,P$=36286;var T$=0,EU=1,C8="",AJ="srgb",S$="srgb-linear",w$="linear",CJ="srgb";var OU=512,GU=513,DU=514,j$=515,VU=516,RU=517,v$=518,y$=519;var f$="300 es",h$=2000;function cH(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function nH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function I6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function MU(){let J=I6("canvas");return J.style.display="block",J}var dK={},$6=null;function _6(...J){let Q="THREE."+J.shift();if($6)$6("log",Q,...J);else console.log(Q,...J)}function LU(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function u0(...J){J=LU(J);let Q="THREE."+J.shift();if($6)$6("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function d0(...J){J=LU(J);let Q="THREE."+J.shift();if($6)$6("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function k6(...J){let Q=J.join(" ");if(Q in dK)return;dK[Q]=!0,u0(...J)}function kU(J,Q,$){return new Promise(function(K,Z){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:K()}}setTimeout(U,$)})}var BU={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class i9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,U=K.length;Z<U;Z++)K[Z].call(this,J);J.target=null}}}var J9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var FQ=Math.PI/180,B7=180/Math.PI;function P8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(J9[J&255]+J9[J>>8&255]+J9[J>>16&255]+J9[J>>24&255]+"-"+J9[Q&255]+J9[Q>>8&255]+"-"+J9[Q>>16&15|64]+J9[Q>>24&255]+"-"+J9[$&63|128]+J9[$>>8&255]+"-"+J9[$>>16&255]+J9[$>>24&255]+J9[K&255]+J9[K>>8&255]+J9[K>>16&255]+J9[K>>24&255]).toLowerCase()}function ZJ(J,Q,$){return Math.max(Q,Math.min($,J))}function sH(J,Q){return(J%Q+Q)%Q}function YQ(J,Q,$){return(1-$)*J+$*Q}function AU(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function j7(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function IU(J,Q){if(Q.constructor===Float32Array)return J;let $=j7(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function _U(J,Q){if(Q.constructor===Float32Array)return J;let $=j7(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class C0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=ZJ(this.x,J.x,Q.x),this.y=ZJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=ZJ(this.x,J,Q),this.y=ZJ(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(ZJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(ZJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,U=this.y-J.y;return this.x=Z*$-U*K+J.x,this.y=Z*K+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class o9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,U,H){let W=$[K+0],X=$[K+1],q=$[K+2],E=$[K+3],Y=Z[U+0],F=Z[U+1],N=Z[U+2],V=Z[U+3];if(E!==V||W!==Y||X!==F||q!==N){let L=W*Y+X*F+q*N+E*V;if(L<0)Y=-Y,F=-F,N=-N,V=-V,L=-L;let D=1-H;if(L<0.9995){let G=Math.acos(L),M=Math.sin(G);D=Math.sin(D*G)/M,H=Math.sin(H*G)/M,W=W*D+Y*H,X=X*D+F*H,q=q*D+N*H,E=E*D+V*H}else{W=W*D+Y*H,X=X*D+F*H,q=q*D+N*H,E=E*D+V*H;let G=1/Math.sqrt(W*W+X*X+q*q+E*E);W*=G,X*=G,q*=G,E*=G}}J[Q]=W,J[Q+1]=X,J[Q+2]=q,J[Q+3]=E}static multiplyQuaternionsFlat(J,Q,$,K,Z,U){let H=$[K],W=$[K+1],X=$[K+2],q=$[K+3],E=Z[U],Y=Z[U+1],F=Z[U+2],N=Z[U+3];return J[Q]=H*N+q*E+W*F-X*Y,J[Q+1]=W*N+q*Y+X*E-H*F,J[Q+2]=X*N+q*F+H*Y-W*E,J[Q+3]=q*N-H*E-W*Y-X*F,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:U}=J,H=Math.cos,W=Math.sin,X=H($/2),q=H(K/2),E=H(Z/2),Y=W($/2),F=W(K/2),N=W(Z/2);switch(U){case"XYZ":this._x=Y*q*E+X*F*N,this._y=X*F*E-Y*q*N,this._z=X*q*N+Y*F*E,this._w=X*q*E-Y*F*N;break;case"YXZ":this._x=Y*q*E+X*F*N,this._y=X*F*E-Y*q*N,this._z=X*q*N-Y*F*E,this._w=X*q*E+Y*F*N;break;case"ZXY":this._x=Y*q*E-X*F*N,this._y=X*F*E+Y*q*N,this._z=X*q*N+Y*F*E,this._w=X*q*E-Y*F*N;break;case"ZYX":this._x=Y*q*E-X*F*N,this._y=X*F*E+Y*q*N,this._z=X*q*N-Y*F*E,this._w=X*q*E+Y*F*N;break;case"YZX":this._x=Y*q*E+X*F*N,this._y=X*F*E+Y*q*N,this._z=X*q*N-Y*F*E,this._w=X*q*E-Y*F*N;break;case"XZY":this._x=Y*q*E-X*F*N,this._y=X*F*E-Y*q*N,this._z=X*q*N+Y*F*E,this._w=X*q*E+Y*F*N;break;default:u0("Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],U=Q[1],H=Q[5],W=Q[9],X=Q[2],q=Q[6],E=Q[10],Y=$+H+E;if(Y>0){let F=0.5/Math.sqrt(Y+1);this._w=0.25/F,this._x=(q-W)*F,this._y=(Z-X)*F,this._z=(U-K)*F}else if($>H&&$>E){let F=2*Math.sqrt(1+$-H-E);this._w=(q-W)/F,this._x=0.25*F,this._y=(K+U)/F,this._z=(Z+X)/F}else if(H>E){let F=2*Math.sqrt(1+H-$-E);this._w=(Z-X)/F,this._x=(K+U)/F,this._y=0.25*F,this._z=(W+q)/F}else{let F=2*Math.sqrt(1+E-$-H);this._w=(U-K)/F,this._x=(Z+X)/F,this._y=(W+q)/F,this._z=0.25*F}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(ZJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,H=Q._x,W=Q._y,X=Q._z,q=Q._w;return this._x=$*q+U*H+K*X-Z*W,this._y=K*q+U*W+Z*H-$*X,this._z=Z*q+U*X+$*W-K*H,this._w=U*q-$*H-K*W-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,H=this.dot(J);if(H<0)$=-$,K=-K,Z=-Z,U=-U,H=-H;let W=1-Q;if(H<0.9995){let X=Math.acos(H),q=Math.sin(X);W=Math.sin(W*X)/q,Q=Math.sin(Q*X)/q,this._x=this._x*W+$*Q,this._y=this._y*W+K*Q,this._z=this._z*W+Z*Q,this._w=this._w*W+U*Q,this._onChangeCallback()}else this._x=this._x*W+$*Q,this._y=this._y*W+K*Q,this._z=this._z*W+Z*Q,this._w=this._w*W+U*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(lK.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(lK.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,U=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*U,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*U,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,U=J.y,H=J.z,W=J.w,X=2*(U*K-H*$),q=2*(H*Q-Z*K),E=2*(Z*$-U*Q);return this.x=Q+W*X+U*E-H*q,this.y=$+W*q+H*X-Z*E,this.z=K+W*E+Z*q-U*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=ZJ(this.x,J.x,Q.x),this.y=ZJ(this.y,J.y,Q.y),this.z=ZJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=ZJ(this.x,J,Q),this.y=ZJ(this.y,J,Q),this.z=ZJ(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(ZJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,U=Q.x,H=Q.y,W=Q.z;return this.x=K*W-Z*H,this.y=Z*U-$*W,this.z=$*H-K*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return NQ.copy(this).projectOnVector(J),this.sub(NQ)}reflect(J){return this.sub(NQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(ZJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var NQ=new y,lK=new o9;class o0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,K,Z,U,H,W,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,H,W,X)}set(J,Q,$,K,Z,U,H,W,X){let q=this.elements;return q[0]=J,q[1]=K,q[2]=H,q[3]=Q,q[4]=Z,q[5]=W,q[6]=$,q[7]=U,q[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],H=$[3],W=$[6],X=$[1],q=$[4],E=$[7],Y=$[2],F=$[5],N=$[8],V=K[0],L=K[3],D=K[6],G=K[1],M=K[4],k=K[7],R=K[2],B=K[5],I=K[8];return Z[0]=U*V+H*G+W*R,Z[3]=U*L+H*M+W*B,Z[6]=U*D+H*k+W*I,Z[1]=X*V+q*G+E*R,Z[4]=X*L+q*M+E*B,Z[7]=X*D+q*k+E*I,Z[2]=Y*V+F*G+N*R,Z[5]=Y*L+F*M+N*B,Z[8]=Y*D+F*k+N*I,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8];return Q*U*q-Q*H*X-$*Z*q+$*H*W+K*Z*X-K*U*W}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8],E=q*U-H*X,Y=H*W-q*Z,F=X*Z-U*W,N=Q*E+$*Y+K*F;if(N===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/N;return J[0]=E*V,J[1]=(K*X-q*$)*V,J[2]=(H*$-K*U)*V,J[3]=Y*V,J[4]=(q*Q-K*W)*V,J[5]=(K*Z-H*Q)*V,J[6]=F*V,J[7]=($*W-X*Q)*V,J[8]=(U*Q-$*Z)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,U,H){let W=Math.cos(Z),X=Math.sin(Z);return this.set($*W,$*X,-$*(W*U+X*H)+U+J,-K*X,K*W,-K*(-X*U+W*H)+H+Q,0,0,1),this}scale(J,Q){return k6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(EQ.makeScale(J,Q)),this}rotate(J){return k6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(EQ.makeRotation(-J)),this}translate(J,Q){return k6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(EQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var EQ=new o0,cK=new o0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),nK=new o0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function iH(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,U,H){if(this.enabled===!1||U===H||!U||!H)return Z;if(this.spaces[U].transfer==="srgb")Z.r=c9(Z.r),Z.g=c9(Z.g),Z.b=c9(Z.b);if(this.spaces[U].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[U].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=Q6(Z.r),Z.g=Q6(Z.g),Z.b=Q6(Z.b);return Z},workingToColorSpace:function(Z,U){return this.convert(Z,this.workingColorSpace,U)},colorSpaceToWorking:function(Z,U){return this.convert(Z,U,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,U=this.workingColorSpace){return Z.fromArray(this.spaces[U].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,U,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[U].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:cK,fromXYZ:nK,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:cK,fromXYZ:nK,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var XJ=iH();function c9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function Q6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var b8;class b${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(b8===void 0)b8=I6("canvas");b8.width=J.width,b8.height=J.height;let K=b8.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=b8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=I6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let U=0;U<Z.length;U++)Z[U]=c9(Z[U]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(c9(Q[$]/255)*255);else Q[$]=c9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return u0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var oH=0;class j6{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oH++}),this.uuid=P8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let U=0,H=K.length;U<H;U++)if(K[U].isDataTexture)Z.push(OQ(K[U].image));else Z.push(OQ(K[U]))}else Z=OQ(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function OQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return b$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return u0("Texture: Unable to serialize Texture."),{}}var aH=0,GQ=new y;class uJ extends i9{constructor(J=uJ.DEFAULT_IMAGE,Q=uJ.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,U=1008,H=1023,W=1009,X=uJ.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:aH++}),this.uuid=P8(),this.name="",this.source=new j6(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=U,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=W,this.offset=new C0(0,0),this.repeat=new C0(1,1),this.center=new C0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new o0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(GQ).x}get height(){return this.source.getSize(GQ).y}get depth(){return this.source.getSize(GQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){u0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){u0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}uJ.DEFAULT_IMAGE=null;uJ.DEFAULT_MAPPING=300;uJ.DEFAULT_ANISOTROPY=1;class bJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,K=1){this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K+U[12]*Z,this.y=U[1]*Q+U[5]*$+U[9]*K+U[13]*Z,this.z=U[2]*Q+U[6]*$+U[10]*K+U[14]*Z,this.w=U[3]*Q+U[7]*$+U[11]*K+U[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,U=0.01,H=0.1,W=J.elements,X=W[0],q=W[4],E=W[8],Y=W[1],F=W[5],N=W[9],V=W[2],L=W[6],D=W[10];if(Math.abs(q-Y)<0.01&&Math.abs(E-V)<0.01&&Math.abs(N-L)<0.01){if(Math.abs(q+Y)<0.1&&Math.abs(E+V)<0.1&&Math.abs(N+L)<0.1&&Math.abs(X+F+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let M=(X+1)/2,k=(F+1)/2,R=(D+1)/2,B=(q+Y)/4,I=(E+V)/4,O=(N+L)/4;if(M>k&&M>R)if(M<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(M),K=B/$,Z=I/$;else if(k>R)if(k<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(k),$=B/K,Z=O/K;else if(R<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(R),$=I/Z,K=O/Z;return this.set($,K,Z,Q),this}let G=Math.sqrt((L-N)*(L-N)+(E-V)*(E-V)+(Y-q)*(Y-q));if(Math.abs(G)<0.001)G=1;return this.x=(L-N)/G,this.y=(E-V)/G,this.z=(Y-q)/G,this.w=Math.acos((X+F+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=ZJ(this.x,J.x,Q.x),this.y=ZJ(this.y,J.y,Q.y),this.z=ZJ(this.z,J.z,Q.z),this.w=ZJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=ZJ(this.x,J,Q),this.y=ZJ(this.y,J,Q),this.z=ZJ(this.z,J,Q),this.w=ZJ(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(ZJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class x$ extends i9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new bJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new bJ(0,0,J,Q),this.textures=[];let K=$.count;for(let Z=0;Z<K;Z++)this.textures[Z]=new uJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,Z=this.textures.length;K<Z;K++)if(this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=$,this.textures[K].isData3DTexture!==!0)this.textures[K].isArrayTexture=this.textures[K].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new j6(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class M9 extends x${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class v7 extends uJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class g$ extends uJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class GJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,K,Z,U,H,W,X,q,E,Y,F,N,V,L){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,H,W,X,q,E,Y,F,N,V,L)}set(J,Q,$,K,Z,U,H,W,X,q,E,Y,F,N,V,L){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=K,D[1]=Z,D[5]=U,D[9]=H,D[13]=W,D[2]=X,D[6]=q,D[10]=E,D[14]=Y,D[3]=F,D[7]=N,D[11]=V,D[15]=L,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new GJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,K=1/x8.setFromMatrixColumn(J,0).length(),Z=1/x8.setFromMatrixColumn(J,1).length(),U=1/x8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,U=Math.cos($),H=Math.sin($),W=Math.cos(K),X=Math.sin(K),q=Math.cos(Z),E=Math.sin(Z);if(J.order==="XYZ"){let Y=U*q,F=U*E,N=H*q,V=H*E;Q[0]=W*q,Q[4]=-W*E,Q[8]=X,Q[1]=F+N*X,Q[5]=Y-V*X,Q[9]=-H*W,Q[2]=V-Y*X,Q[6]=N+F*X,Q[10]=U*W}else if(J.order==="YXZ"){let Y=W*q,F=W*E,N=X*q,V=X*E;Q[0]=Y+V*H,Q[4]=N*H-F,Q[8]=U*X,Q[1]=U*E,Q[5]=U*q,Q[9]=-H,Q[2]=F*H-N,Q[6]=V+Y*H,Q[10]=U*W}else if(J.order==="ZXY"){let Y=W*q,F=W*E,N=X*q,V=X*E;Q[0]=Y-V*H,Q[4]=-U*E,Q[8]=N+F*H,Q[1]=F+N*H,Q[5]=U*q,Q[9]=V-Y*H,Q[2]=-U*X,Q[6]=H,Q[10]=U*W}else if(J.order==="ZYX"){let Y=U*q,F=U*E,N=H*q,V=H*E;Q[0]=W*q,Q[4]=N*X-F,Q[8]=Y*X+V,Q[1]=W*E,Q[5]=V*X+Y,Q[9]=F*X-N,Q[2]=-X,Q[6]=H*W,Q[10]=U*W}else if(J.order==="YZX"){let Y=U*W,F=U*X,N=H*W,V=H*X;Q[0]=W*q,Q[4]=V-Y*E,Q[8]=N*E+F,Q[1]=E,Q[5]=U*q,Q[9]=-H*q,Q[2]=-X*q,Q[6]=F*E+N,Q[10]=Y-V*E}else if(J.order==="XZY"){let Y=U*W,F=U*X,N=H*W,V=H*X;Q[0]=W*q,Q[4]=-E,Q[8]=X*q,Q[1]=Y*E+V,Q[5]=U*q,Q[9]=F*E-N,Q[2]=N*E-F,Q[6]=H*q,Q[10]=V*E+Y}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(rH,J,tH)}lookAt(J,Q,$){let K=this.elements;if(N9.subVectors(J,Q),N9.lengthSq()===0)N9.z=1;if(N9.normalize(),e9.crossVectors($,N9),e9.lengthSq()===0){if(Math.abs($.z)===1)N9.x+=0.0001;else N9.z+=0.0001;N9.normalize(),e9.crossVectors($,N9)}return e9.normalize(),a6.crossVectors(N9,e9),K[0]=e9.x,K[4]=a6.x,K[8]=N9.x,K[1]=e9.y,K[5]=a6.y,K[9]=N9.y,K[2]=e9.z,K[6]=a6.z,K[10]=N9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],H=$[4],W=$[8],X=$[12],q=$[1],E=$[5],Y=$[9],F=$[13],N=$[2],V=$[6],L=$[10],D=$[14],G=$[3],M=$[7],k=$[11],R=$[15],B=K[0],I=K[4],O=K[8],A=K[12],C=K[1],j=K[5],T=K[9],w=K[13],p=K[2],S=K[6],u=K[10],s=K[14],h=K[3],d=K[7],g=K[11],m=K[15];return Z[0]=U*B+H*C+W*p+X*h,Z[4]=U*I+H*j+W*S+X*d,Z[8]=U*O+H*T+W*u+X*g,Z[12]=U*A+H*w+W*s+X*m,Z[1]=q*B+E*C+Y*p+F*h,Z[5]=q*I+E*j+Y*S+F*d,Z[9]=q*O+E*T+Y*u+F*g,Z[13]=q*A+E*w+Y*s+F*m,Z[2]=N*B+V*C+L*p+D*h,Z[6]=N*I+V*j+L*S+D*d,Z[10]=N*O+V*T+L*u+D*g,Z[14]=N*A+V*w+L*s+D*m,Z[3]=G*B+M*C+k*p+R*h,Z[7]=G*I+M*j+k*S+R*d,Z[11]=G*O+M*T+k*u+R*g,Z[15]=G*A+M*w+k*s+R*m,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],U=J[1],H=J[5],W=J[9],X=J[13],q=J[2],E=J[6],Y=J[10],F=J[14],N=J[3],V=J[7],L=J[11],D=J[15],G=W*F-X*Y,M=H*F-X*E,k=H*Y-W*E,R=U*F-X*q,B=U*Y-W*q,I=U*E-H*q;return Q*(V*G-L*M+D*k)-$*(N*G-L*R+D*B)+K*(N*M-V*R+D*I)-Z*(N*k-V*B+L*I)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[1],U=J[5],H=J[9],W=J[2],X=J[6],q=J[10];return Q*(U*q-H*X)-$*(Z*q-H*W)+K*(Z*X-U*W)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8],E=J[9],Y=J[10],F=J[11],N=J[12],V=J[13],L=J[14],D=J[15],G=Q*H-$*U,M=Q*W-K*U,k=Q*X-Z*U,R=$*W-K*H,B=$*X-Z*H,I=K*X-Z*W,O=q*V-E*N,A=q*L-Y*N,C=q*D-F*N,j=E*L-Y*V,T=E*D-F*V,w=Y*D-F*L,p=G*w-M*T+k*j+R*C-B*A+I*O;if(p===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/p;return J[0]=(H*w-W*T+X*j)*S,J[1]=(K*T-$*w-Z*j)*S,J[2]=(V*I-L*B+D*R)*S,J[3]=(Y*B-E*I-F*R)*S,J[4]=(W*C-U*w-X*A)*S,J[5]=(Q*w-K*C+Z*A)*S,J[6]=(L*k-N*I-D*M)*S,J[7]=(q*I-Y*k+F*M)*S,J[8]=(U*T-H*C+X*O)*S,J[9]=($*C-Q*T-Z*O)*S,J[10]=(N*B-V*k+D*G)*S,J[11]=(E*k-q*B-F*G)*S,J[12]=(H*A-U*j-W*O)*S,J[13]=(Q*j-$*A+K*O)*S,J[14]=(V*M-N*R-L*G)*S,J[15]=(q*R-E*M+Y*G)*S,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,U=J.x,H=J.y,W=J.z,X=Z*U,q=Z*H;return this.set(X*U+$,X*H-K*W,X*W+K*H,0,X*H+K*W,q*H+$,q*W-K*U,0,X*W-K*H,q*W+K*U,Z*W*W+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,U){return this.set(1,$,Z,0,J,1,U,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,U=Q._y,H=Q._z,W=Q._w,X=Z+Z,q=U+U,E=H+H,Y=Z*X,F=Z*q,N=Z*E,V=U*q,L=U*E,D=H*E,G=W*X,M=W*q,k=W*E,R=$.x,B=$.y,I=$.z;return K[0]=(1-(V+D))*R,K[1]=(F+k)*R,K[2]=(N-M)*R,K[3]=0,K[4]=(F-k)*B,K[5]=(1-(Y+D))*B,K[6]=(L+G)*B,K[7]=0,K[8]=(N+M)*I,K[9]=(L-G)*I,K[10]=(1-(Y+V))*I,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let U=x8.set(K[0],K[1],K[2]).length(),H=x8.set(K[4],K[5],K[6]).length(),W=x8.set(K[8],K[9],K[10]).length();if(Z<0)U=-U;I9.copy(this);let X=1/U,q=1/H,E=1/W;return I9.elements[0]*=X,I9.elements[1]*=X,I9.elements[2]*=X,I9.elements[4]*=q,I9.elements[5]*=q,I9.elements[6]*=q,I9.elements[8]*=E,I9.elements[9]*=E,I9.elements[10]*=E,Q.setFromRotationMatrix(I9),$.x=U,$.y=H,$.z=W,this}makePerspective(J,Q,$,K,Z,U,H=2000,W=!1){let X=this.elements,q=2*Z/(Q-J),E=2*Z/($-K),Y=(Q+J)/(Q-J),F=($+K)/($-K),N,V;if(W)N=Z/(U-Z),V=U*Z/(U-Z);else if(H===2000)N=-(U+Z)/(U-Z),V=-2*U*Z/(U-Z);else if(H===2001)N=-U/(U-Z),V=-U*Z/(U-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=q,X[4]=0,X[8]=Y,X[12]=0,X[1]=0,X[5]=E,X[9]=F,X[13]=0,X[2]=0,X[6]=0,X[10]=N,X[14]=V,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,K,Z,U,H=2000,W=!1){let X=this.elements,q=2/(Q-J),E=2/($-K),Y=-(Q+J)/(Q-J),F=-($+K)/($-K),N,V;if(W)N=1/(U-Z),V=U/(U-Z);else if(H===2000)N=-2/(U-Z),V=-(U+Z)/(U-Z);else if(H===2001)N=-1/(U-Z),V=-Z/(U-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=q,X[4]=0,X[8]=0,X[12]=Y,X[1]=0,X[5]=E,X[9]=0,X[13]=F,X[2]=0,X[6]=0,X[10]=N,X[14]=V,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var x8=new y,I9=new GJ,rH=new y(0,0,0),tH=new y(1,1,1),e9=new y,a6=new y,N9=new y,sK=new GJ,iK=new o9;class w9{constructor(J=0,Q=0,$=0,K=w9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],U=K[4],H=K[8],W=K[1],X=K[5],q=K[9],E=K[2],Y=K[6],F=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(ZJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-q,F),this._z=Math.atan2(-U,Z);else this._x=Math.atan2(Y,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ZJ(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(H,F),this._z=Math.atan2(W,X);else this._y=Math.atan2(-E,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(ZJ(Y,-1,1)),Math.abs(Y)<0.9999999)this._y=Math.atan2(-E,F),this._z=Math.atan2(-U,X);else this._y=0,this._z=Math.atan2(W,Z);break;case"ZYX":if(this._y=Math.asin(-ZJ(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(Y,F),this._z=Math.atan2(W,Z);else this._x=0,this._z=Math.atan2(-U,X);break;case"YZX":if(this._z=Math.asin(ZJ(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-q,X),this._y=Math.atan2(-E,Z);else this._x=0,this._y=Math.atan2(H,F);break;case"XZY":if(this._z=Math.asin(-ZJ(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(Y,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-q,F),this._y=0;break;default:u0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return sK.makeRotationFromQuaternion(J),this.setFromRotationMatrix(sK,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return iK.setFromEuler(this),this.setFromQuaternion(iK,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}w9.DEFAULT_ORDER="XYZ";class v6{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var eH=0,oK=new y,g8=new o9,p9=new GJ,r6=new y,N6=new y,JW=new y,QW=new o9,aK=new y(1,0,0),rK=new y(0,1,0),tK=new y(0,0,1),eK={type:"added"},$W={type:"removed"},p8={type:"childadded",child:null},DQ={type:"childremoved",child:null};class EJ extends i9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:eH++}),this.uuid=P8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=EJ.DEFAULT_UP.clone();let J=new y,Q=new w9,$=new o9,K=new y(1,1,1);function Z(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new GJ},normalMatrix:{value:new o0}}),this.matrix=new GJ,this.matrixWorld=new GJ,this.matrixAutoUpdate=EJ.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=EJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new v6,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return g8.setFromAxisAngle(J,Q),this.quaternion.multiply(g8),this}rotateOnWorldAxis(J,Q){return g8.setFromAxisAngle(J,Q),this.quaternion.premultiply(g8),this}rotateX(J){return this.rotateOnAxis(aK,J)}rotateY(J){return this.rotateOnAxis(rK,J)}rotateZ(J){return this.rotateOnAxis(tK,J)}translateOnAxis(J,Q){return oK.copy(J).applyQuaternion(this.quaternion),this.position.add(oK.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(aK,J)}translateY(J){return this.translateOnAxis(rK,J)}translateZ(J){return this.translateOnAxis(tK,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(p9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)r6.copy(J);else r6.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),N6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)p9.lookAt(N6,r6,this.up);else p9.lookAt(r6,N6,this.up);if(this.quaternion.setFromRotationMatrix(p9),K)p9.extractRotation(K.matrixWorld),g8.setFromRotationMatrix(p9),this.quaternion.premultiply(g8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return d0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(eK),p8.child=J,this.dispatchEvent(p8),p8.child=null;else d0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent($W),DQ.child=J,this.dispatchEvent(DQ),DQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),p9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),p9.multiply(J.parent.matrixWorld);return J.applyMatrix4(p9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(eK),p8.child=J,this.dispatchEvent(p8),p8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(N6,J,JW),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(N6,QW,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:K}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*K,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*K,Z[14]+=K-Z[2]*Q-Z[6]*$-Z[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let K=this.parent;if(J===!0&&K!==null)K.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let U=0,H=Z.length;U<H;U++)Z[U].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((H)=>({...H})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Z(H,W){if(H[W.uuid]===void 0)H[W.uuid]=W.toJSON(J);return W.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let W=H.shapes;if(Array.isArray(W))for(let X=0,q=W.length;X<q;X++){let E=W[X];Z(J.shapes,E)}else Z(J.shapes,W)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let W=0,X=this.material.length;W<X;W++)H.push(Z(J.materials,this.material[W]));K.material=H}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let H=0;H<this.children.length;H++)K.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let H=0;H<this.animations.length;H++){let W=this.animations[H];K.animations.push(Z(J.animations,W))}}if(Q){let H=U(J.geometries),W=U(J.materials),X=U(J.textures),q=U(J.images),E=U(J.shapes),Y=U(J.skeletons),F=U(J.animations),N=U(J.nodes);if(H.length>0)$.geometries=H;if(W.length>0)$.materials=W;if(X.length>0)$.textures=X;if(q.length>0)$.images=q;if(E.length>0)$.shapes=E;if(Y.length>0)$.skeletons=Y;if(F.length>0)$.animations=F;if(N.length>0)$.nodes=N}return $.object=K,$;function U(H){let W=[];for(let X in H){let q=H[X];delete q.metadata,W.push(q)}return W}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}EJ.DEFAULT_UP=new y(0,1,0);EJ.DEFAULT_MATRIX_AUTO_UPDATE=!0;EJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class j0 extends EJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var KW={type:"move"};class y6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new j0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new j0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new j0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,U=null,H=this._targetRay,W=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){U=!0;for(let V of J.hand.values()){let L=Q.getJointPose(V,$),D=this._getHandJoint(X,V);if(L!==null)D.matrix.fromArray(L.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=L.radius;D.visible=L!==null}let q=X.joints["index-finger-tip"],E=X.joints["thumb-tip"],Y=q.position.distanceTo(E.position),F=0.02,N=0.005;if(X.inputState.pinching&&Y>F+N)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&Y<=F-N)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(W!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;if(W.eventsEnabled)W.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,K.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(K.linearVelocity);else H.hasLinearVelocity=!1;if(K.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(K.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(KW)}}}if(H!==null)H.visible=K!==null;if(W!==null)W.visible=Z!==null;if(X!==null)X.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new j0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var zU={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},J8={h:0,s:0,l:0},t6={h:0,s:0,l:0};function VQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class k0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,XJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,K=XJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,XJ.colorSpaceToWorking(this,K),this}setHSL(J,Q,$,K=XJ.workingColorSpace){if(J=sH(J,1),Q=ZJ(Q,0,1),$=ZJ($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-Z;this.r=VQ(U,Z,J+0.3333333333333333),this.g=VQ(U,Z,J),this.b=VQ(U,Z,J-0.3333333333333333)}return XJ.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)u0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,U=K[1],H=K[2];switch(U){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:u0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],U=Z.length;if(U===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(Z,16),Q);else u0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=zU[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else u0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=c9(J.r),this.g=c9(J.g),this.b=c9(J.b),this}copyLinearToSRGB(J){return this.r=Q6(J.r),this.g=Q6(J.g),this.b=Q6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return XJ.workingToColorSpace(Q9.copy(this),J),Math.round(ZJ(Q9.r*255,0,255))*65536+Math.round(ZJ(Q9.g*255,0,255))*256+Math.round(ZJ(Q9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=XJ.workingColorSpace){XJ.workingToColorSpace(Q9.copy(this),Q);let{r:$,g:K,b:Z}=Q9,U=Math.max($,K,Z),H=Math.min($,K,Z),W,X,q=(H+U)/2;if(H===U)W=0,X=0;else{let E=U-H;switch(X=q<=0.5?E/(U+H):E/(2-U-H),U){case $:W=(K-Z)/E+(K<Z?6:0);break;case K:W=(Z-$)/E+2;break;case Z:W=($-K)/E+4;break}W/=6}return J.h=W,J.s=X,J.l=q,J}getRGB(J,Q=XJ.workingColorSpace){return XJ.workingToColorSpace(Q9.copy(this),Q),J.r=Q9.r,J.g=Q9.g,J.b=Q9.b,J}getStyle(J="srgb"){XJ.workingToColorSpace(Q9.copy(this),J);let{r:Q,g:$,b:K}=Q9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(J8),this.setHSL(J8.h+J,J8.s+Q,J8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(J8),J.getHSL(t6);let $=YQ(J8.h,t6.h,Q),K=YQ(J8.s,t6.s,Q),Z=YQ(J8.l,t6.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Q9=new k0;k0.NAMES=zU;class f6{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new k0(J),this.density=Q}clone(){return new f6(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class y7 extends EJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new w9,this.environmentIntensity=1,this.environmentRotation=new w9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var _9=new y,m9=new y,RQ=new y,u9=new y,m8=new y,u8=new y,JZ=new y,MQ=new y,LQ=new y,kQ=new y,BQ=new bJ,AQ=new bJ,IQ=new bJ;class O9{constructor(J=new y,Q=new y,$=new y){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),_9.subVectors(J,Q),K.cross(_9);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){_9.subVectors(K,Q),m9.subVectors($,Q),RQ.subVectors(J,Q);let U=_9.dot(_9),H=_9.dot(m9),W=_9.dot(RQ),X=m9.dot(m9),q=m9.dot(RQ),E=U*X-H*H;if(E===0)return Z.set(0,0,0),null;let Y=1/E,F=(X*W-H*q)*Y,N=(U*q-H*W)*Y;return Z.set(1-F-N,N,F)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,u9)===null)return!1;return u9.x>=0&&u9.y>=0&&u9.x+u9.y<=1}static getInterpolation(J,Q,$,K,Z,U,H,W){if(this.getBarycoord(J,Q,$,K,u9)===null){if(W.x=0,W.y=0,"z"in W)W.z=0;if("w"in W)W.w=0;return null}return W.setScalar(0),W.addScaledVector(Z,u9.x),W.addScaledVector(U,u9.y),W.addScaledVector(H,u9.z),W}static getInterpolatedAttribute(J,Q,$,K,Z,U){return BQ.setScalar(0),AQ.setScalar(0),IQ.setScalar(0),BQ.fromBufferAttribute(J,Q),AQ.fromBufferAttribute(J,$),IQ.fromBufferAttribute(J,K),U.setScalar(0),U.addScaledVector(BQ,Z.x),U.addScaledVector(AQ,Z.y),U.addScaledVector(IQ,Z.z),U}static isFrontFacing(J,Q,$,K){return _9.subVectors($,Q),m9.subVectors(J,Q),_9.cross(m9).dot(K)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return _9.subVectors(this.c,this.b),m9.subVectors(this.a,this.b),_9.cross(m9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return O9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return O9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return O9.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return O9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return O9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,U,H;m8.subVectors(K,$),u8.subVectors(Z,$),MQ.subVectors(J,$);let W=m8.dot(MQ),X=u8.dot(MQ);if(W<=0&&X<=0)return Q.copy($);LQ.subVectors(J,K);let q=m8.dot(LQ),E=u8.dot(LQ);if(q>=0&&E<=q)return Q.copy(K);let Y=W*E-q*X;if(Y<=0&&W>=0&&q<=0&&W-q>0)return U=W/(W-q),Q.copy($).addScaledVector(m8,U);kQ.subVectors(J,Z);let F=m8.dot(kQ),N=u8.dot(kQ);if(N>=0&&F<=N)return Q.copy(Z);let V=F*X-W*N;if(V<=0&&X>=0&&N<=0)return H=X/(X-N),Q.copy($).addScaledVector(u8,H);let L=q*N-F*E;if(L<=0&&E-q>=0&&F-N>=0)return JZ.subVectors(Z,K),H=(E-q)/(E-q+(F-N)),Q.copy(K).addScaledVector(JZ,H);let D=1/(L+V+Y);return U=V*D,H=Y*D,Q.copy($).addScaledVector(m8,U).addScaledVector(u8,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class a9{constructor(J=new y(1/0,1/0,1/0),Q=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(z9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(z9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=z9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let U=0,H=Z.count;U<H;U++){if(J.isMesh===!0)J.getVertexPosition(U,z9);else z9.fromBufferAttribute(Z,U);z9.applyMatrix4(J.matrixWorld),this.expandByPoint(z9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();e6.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();e6.copy($.boundingBox)}e6.applyMatrix4(J.matrixWorld),this.union(e6)}}let K=J.children;for(let Z=0,U=K.length;Z<U;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,z9),z9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(E6),J7.subVectors(this.max,E6),d8.subVectors(J.a,E6),l8.subVectors(J.b,E6),c8.subVectors(J.c,E6),Q8.subVectors(l8,d8),$8.subVectors(c8,l8),D8.subVectors(d8,c8);let Q=[0,-Q8.z,Q8.y,0,-$8.z,$8.y,0,-D8.z,D8.y,Q8.z,0,-Q8.x,$8.z,0,-$8.x,D8.z,0,-D8.x,-Q8.y,Q8.x,0,-$8.y,$8.x,0,-D8.y,D8.x,0];if(!_Q(Q,d8,l8,c8,J7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!_Q(Q,d8,l8,c8,J7))return!1;return Q7.crossVectors(Q8,$8),Q=[Q7.x,Q7.y,Q7.z],_Q(Q,d8,l8,c8,J7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,z9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(z9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return d9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),d9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),d9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),d9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),d9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),d9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),d9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),d9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(d9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var d9=[new y,new y,new y,new y,new y,new y,new y,new y],z9=new y,e6=new a9,d8=new y,l8=new y,c8=new y,Q8=new y,$8=new y,D8=new y,E6=new y,J7=new y,Q7=new y,V8=new y;function _Q(J,Q,$,K,Z){for(let U=0,H=J.length-3;U<=H;U+=3){V8.fromArray(J,U);let W=Z.x*Math.abs(V8.x)+Z.y*Math.abs(V8.y)+Z.z*Math.abs(V8.z),X=Q.dot(V8),q=$.dot(V8),E=K.dot(V8);if(Math.max(-Math.max(X,q,E),Math.min(X,q,E))>W)return!1}return!0}var pJ=new y,$7=new C0,ZW=0;class wJ extends i9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ZW++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?j7(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)$7.fromBufferAttribute(this,Q),$7.applyMatrix3(J),this.setXY(Q,$7.x,$7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)pJ.fromBufferAttribute(this,Q),pJ.applyMatrix3(J),this.setXYZ(Q,pJ.x,pJ.y,pJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)pJ.fromBufferAttribute(this,Q),pJ.applyMatrix4(J),this.setXYZ(Q,pJ.x,pJ.y,pJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)pJ.fromBufferAttribute(this,Q),pJ.applyNormalMatrix(J),this.setXYZ(Q,pJ.x,pJ.y,pJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)pJ.fromBufferAttribute(this,Q),pJ.transformDirection(J),this.setXYZ(Q,pJ.x,pJ.y,pJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):IU(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):_U(J,this.array)}}class f7 extends wJ{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class h7 extends wJ{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class r0 extends wJ{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var UW=new a9,O6=new y,zQ=new y;class F8{constructor(J=new y,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else UW.setFromPoints(J).getCenter($);let K=0;for(let Z=0,U=J.length;Z<U;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;O6.subVectors(J,this.center);let Q=O6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(O6,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else zQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(O6.copy(J.center).add(zQ)),this.expandByPoint(O6.copy(J.center).sub(zQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var HW=0,D9=new GJ,CQ=new EJ,n8=new y,E9=new a9,G6=new a9,sJ=new y;class jJ extends i9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:HW++}),this.uuid=P8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((cH(J))?h7:f7)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new o0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return D9.makeRotationFromQuaternion(J),this.applyMatrix4(D9),this}rotateX(J){return D9.makeRotationX(J),this.applyMatrix4(D9),this}rotateY(J){return D9.makeRotationY(J),this.applyMatrix4(D9),this}rotateZ(J){return D9.makeRotationZ(J),this.applyMatrix4(D9),this}translate(J,Q,$){return D9.makeTranslation(J,Q,$),this.applyMatrix4(D9),this}scale(J,Q,$){return D9.makeScale(J,Q,$),this.applyMatrix4(D9),this}lookAt(J){return CQ.lookAt(J),CQ.updateMatrix(),this.applyMatrix4(CQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(n8).negate(),this.translate(n8.x,n8.y,n8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new r0($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)u0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new a9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){d0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(E9.setFromBufferAttribute(Z),this.morphTargetsRelative)sJ.addVectors(this.boundingBox.min,E9.min),this.boundingBox.expandByPoint(sJ),sJ.addVectors(this.boundingBox.max,E9.max),this.boundingBox.expandByPoint(sJ);else this.boundingBox.expandByPoint(E9.min),this.boundingBox.expandByPoint(E9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))d0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new F8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){d0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(J){let $=this.boundingSphere.center;if(E9.setFromBufferAttribute(J),Q)for(let Z=0,U=Q.length;Z<U;Z++){let H=Q[Z];if(G6.setFromBufferAttribute(H),this.morphTargetsRelative)sJ.addVectors(E9.min,G6.min),E9.expandByPoint(sJ),sJ.addVectors(E9.max,G6.max),E9.expandByPoint(sJ);else E9.expandByPoint(G6.min),E9.expandByPoint(G6.max)}E9.getCenter($);let K=0;for(let Z=0,U=J.count;Z<U;Z++)sJ.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(sJ));if(Q)for(let Z=0,U=Q.length;Z<U;Z++){let H=Q[Z],W=this.morphTargetsRelative;for(let X=0,q=H.count;X<q;X++){if(sJ.fromBufferAttribute(H,X),W)n8.fromBufferAttribute(J,X),sJ.add(n8);K=Math.max(K,$.distanceToSquared(sJ))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))d0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){d0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q,U=this.getAttribute("tangent");if(U===void 0||U.count!==$.count)U=new wJ(new Float32Array(4*$.count),4),this.setAttribute("tangent",U);let H=[],W=[],X=new Uint8Array($.count);for(let A=0;A<$.count;A++)H[A]=new y,W[A]=new y;let q=new y,E=new y,Y=new y,F=new C0,N=new C0,V=new C0,L=new y,D=new y;function G(A,C,j){X[A]=X[C]=X[j]=1,q.fromBufferAttribute($,A),E.fromBufferAttribute($,C),Y.fromBufferAttribute($,j),F.fromBufferAttribute(Z,A),N.fromBufferAttribute(Z,C),V.fromBufferAttribute(Z,j),E.sub(q),Y.sub(q),N.sub(F),V.sub(F);let T=1/(N.x*V.y-V.x*N.y);if(!isFinite(T))return;L.copy(E).multiplyScalar(V.y).addScaledVector(Y,-N.y).multiplyScalar(T),D.copy(Y).multiplyScalar(N.x).addScaledVector(E,-V.x).multiplyScalar(T),H[A].add(L),H[C].add(L),H[j].add(L),W[A].add(D),W[C].add(D),W[j].add(D)}let M=this.groups;if(M.length===0)M=[{start:0,count:J.count}];for(let A=0,C=M.length;A<C;++A){let j=M[A],T=j.start,w=j.count;for(let p=T,S=T+w;p<S;p+=3)G(J.getX(p+0),J.getX(p+1),J.getX(p+2))}let k=new y,R=new y,B=new y,I=new y;function O(A){B.fromBufferAttribute(K,A),I.copy(B);let C=H[A];k.copy(C),k.sub(B.multiplyScalar(B.dot(C))).normalize(),R.crossVectors(I,C);let T=R.dot(W[A])<0?-1:1;U.setXYZW(A,k.x,k.y,k.z,T)}for(let A=0,C=$.count;A<C;++A)if(X[A])O(A);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new wJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let Y=0,F=$.count;Y<F;Y++)$.setXYZ(Y,0,0,0);let K=new y,Z=new y,U=new y,H=new y,W=new y,X=new y,q=new y,E=new y;if(J)for(let Y=0,F=J.count;Y<F;Y+=3){let N=J.getX(Y+0),V=J.getX(Y+1),L=J.getX(Y+2);K.fromBufferAttribute(Q,N),Z.fromBufferAttribute(Q,V),U.fromBufferAttribute(Q,L),q.subVectors(U,Z),E.subVectors(K,Z),q.cross(E),H.fromBufferAttribute($,N),W.fromBufferAttribute($,V),X.fromBufferAttribute($,L),H.add(q),W.add(q),X.add(q),$.setXYZ(N,H.x,H.y,H.z),$.setXYZ(V,W.x,W.y,W.z),$.setXYZ(L,X.x,X.y,X.z)}else for(let Y=0,F=Q.count;Y<F;Y+=3)K.fromBufferAttribute(Q,Y+0),Z.fromBufferAttribute(Q,Y+1),U.fromBufferAttribute(Q,Y+2),q.subVectors(U,Z),E.subVectors(K,Z),q.cross(E),$.setXYZ(Y+0,q.x,q.y,q.z),$.setXYZ(Y+1,q.x,q.y,q.z),$.setXYZ(Y+2,q.x,q.y,q.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)sJ.fromBufferAttribute(J,Q),sJ.normalize(),J.setXYZ(Q,sJ.x,sJ.y,sJ.z)}toNonIndexed(){function J(H,W){let{array:X,itemSize:q,normalized:E}=H,Y=new X.constructor(W.length*q),F=0,N=0;for(let V=0,L=W.length;V<L;V++){if(H.isInterleavedBufferAttribute)F=W[V]*H.data.stride+H.offset;else F=W[V]*q;for(let D=0;D<q;D++)Y[N++]=X[F++]}return new wJ(Y,q,E)}if(this.index===null)return u0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new jJ,$=this.index.array,K=this.attributes;for(let H in K){let W=K[H],X=J(W,$);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let W=[],X=Z[H];for(let q=0,E=X.length;q<E;q++){let Y=X[q],F=J(Y,$);W.push(F)}Q.morphAttributes[H]=W}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let H=0,W=U.length;H<W;H++){let X=U[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let W=this.parameters;for(let X in W)if(W[X]!==void 0)J[X]=W[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let W in $){let X=$[W];J.data.attributes[W]=X.toJSON(J.data)}let K={},Z=!1;for(let W in this.morphAttributes){let X=this.morphAttributes[W],q=[];for(let E=0,Y=X.length;E<Y;E++){let F=X[E];q.push(F.toJSON(J.data))}if(q.length>0)K[W]=q,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let X in K){let q=K[X];this.setAttribute(X,q.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let q=[],E=Z[X];for(let Y=0,F=E.length;Y<F;Y++)q.push(E[Y].clone(Q));this.morphAttributes[X]=q}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let X=0,q=U.length;X<q;X++){let E=U[X];this.addGroup(E.start,E.count,E.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let W=J.boundingSphere;if(W!==null)this.boundingSphere=W.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class p${constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=P8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let K=0,Z=this.stride;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=QZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor($,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=QZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function QZ(J){if(J.buffer._uuid===void 0)J.buffer._uuid=P8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var H9=new y;class z6{constructor(J,Q,$,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=K,this._normalizationScale=J!==void 0?j7(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.applyMatrix4(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.applyNormalMatrix(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.transformDirection(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){_6("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return new wJ(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new z6(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){_6("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):IU(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):_U(J,this.data.array)}}var PQ=new y,WW=new y,XW=new o0;class V9{constructor(J=new y(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=PQ.subVectors($,Q).cross(WW.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let K=J.delta(PQ),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let U=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(U<0||U>1))return null;return Q.copy(J.start).addScaledVector(K,U)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||XW.getNormalMatrix(J),K=this.coplanarPoint(PQ).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var qW=0;class y9 extends i9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:qW++}),this.uuid=P8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new k0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){u0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){u0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let U=[];for(let H in Z){let W=Z[H];delete W.metadata,U.push(W)}return U}if(Q){let Z=K(J.textures),U=K(J.images);if(Z.length>0)$.textures=Z;if(U.length>0)$.images=U}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new k0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new V9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new C0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new C0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class h6 extends y9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new k0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var s8,D6=new y,i8=new y,o8=new y,a8=new C0,V6=new C0,CU=new GJ,K7=new y,R6=new y,Z7=new y,$Z=new C0,TQ=new C0,KZ=new C0;class b7 extends EJ{constructor(J=new h6){super();if(this.isSprite=!0,this.type="Sprite",s8===void 0){s8=new jJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new p$(Q,5);s8.setIndex([0,1,2,0,2,3]),s8.setAttribute("position",new z6($,3,0,!1)),s8.setAttribute("uv",new z6($,2,3,!1))}this.geometry=s8,this.material=J,this.center=new C0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)d0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(i8.setFromMatrixScale(this.matrixWorld),CU.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),o8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)i8.multiplyScalar(-o8.z);let $=this.material.rotation,K,Z;if($!==0)Z=Math.cos($),K=Math.sin($);let U=this.center;U7(K7.set(-0.5,-0.5,0),o8,U,i8,K,Z),U7(R6.set(0.5,-0.5,0),o8,U,i8,K,Z),U7(Z7.set(0.5,0.5,0),o8,U,i8,K,Z),$Z.set(0,0),TQ.set(1,0),KZ.set(1,1);let H=J.ray.intersectTriangle(K7,R6,Z7,!1,D6);if(H===null){if(U7(R6.set(-0.5,0.5,0),o8,U,i8,K,Z),TQ.set(0,1),H=J.ray.intersectTriangle(K7,Z7,R6,!1,D6),H===null)return}let W=J.ray.origin.distanceTo(D6);if(W<J.near||W>J.far)return;Q.push({distance:W,point:D6.clone(),uv:O9.getInterpolation(D6,K7,R6,Z7,$Z,TQ,KZ,new C0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function U7(J,Q,$,K,Z,U){if(a8.subVectors(J,$).addScalar(0.5).multiply(K),Z!==void 0)V6.x=U*a8.x-Z*a8.y,V6.y=Z*a8.x+U*a8.y;else V6.copy(a8);J.copy(Q),J.x+=V6.x,J.y+=V6.y,J.applyMatrix4(CU)}var l9=new y,SQ=new y,H7=new y,W7=new y;class b6{constructor(J=new y,Q=new y(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,l9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=l9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return l9.copy(this.origin).addScaledVector(this.direction,Q),l9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){SQ.copy(J).add(Q).multiplyScalar(0.5),H7.copy(Q).sub(J).normalize(),W7.copy(this.origin).sub(SQ);let Z=J.distanceTo(Q)*0.5,U=-this.direction.dot(H7),H=W7.dot(this.direction),W=-W7.dot(H7),X=W7.lengthSq(),q=Math.abs(1-U*U),E,Y,F,N;if(q>0)if(E=U*W-H,Y=U*H-W,N=Z*q,E>=0)if(Y>=-N)if(Y<=N){let V=1/q;E*=V,Y*=V,F=E*(E+U*Y+2*H)+Y*(U*E+Y+2*W)+X}else Y=Z,E=Math.max(0,-(U*Y+H)),F=-E*E+Y*(Y+2*W)+X;else Y=-Z,E=Math.max(0,-(U*Y+H)),F=-E*E+Y*(Y+2*W)+X;else if(Y<=-N)E=Math.max(0,-(-U*Z+H)),Y=E>0?-Z:Math.min(Math.max(-Z,-W),Z),F=-E*E+Y*(Y+2*W)+X;else if(Y<=N)E=0,Y=Math.min(Math.max(-Z,-W),Z),F=Y*(Y+2*W)+X;else E=Math.max(0,-(U*Z+H)),Y=E>0?Z:Math.min(Math.max(-Z,-W),Z),F=-E*E+Y*(Y+2*W)+X;else Y=U>0?-Z:Z,E=Math.max(0,-(U*Y+H)),F=-E*E+Y*(Y+2*W)+X;if($)$.copy(this.origin).addScaledVector(this.direction,E);if(K)K.copy(SQ).addScaledVector(H7,Y);return F}intersectSphere(J,Q){if(J.radius<0)return null;l9.subVectors(J.center,this.origin);let $=l9.dot(this.direction),K=l9.dot(l9)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let U=Math.sqrt(Z-K),H=$-U,W=$+U;if(W<0)return null;if(H<0)return this.at(W,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,U,H,W,X=1/this.direction.x,q=1/this.direction.y,E=1/this.direction.z,Y=this.origin;if(X>=0)$=(J.min.x-Y.x)*X,K=(J.max.x-Y.x)*X;else $=(J.max.x-Y.x)*X,K=(J.min.x-Y.x)*X;if(q>=0)Z=(J.min.y-Y.y)*q,U=(J.max.y-Y.y)*q;else Z=(J.max.y-Y.y)*q,U=(J.min.y-Y.y)*q;if($>U||Z>K)return null;if(Z>$||isNaN($))$=Z;if(U<K||isNaN(K))K=U;if(E>=0)H=(J.min.z-Y.z)*E,W=(J.max.z-Y.z)*E;else H=(J.max.z-Y.z)*E,W=(J.min.z-Y.z)*E;if($>W||H>K)return null;if(H>$||$!==$)$=H;if(W<K||K!==K)K=W;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,l9)!==null}intersectTriangle(J,Q,$,K,Z){let U=this.origin,H=this.direction,W=H.x,X=H.y,q=H.z,E=J.x-U.x,Y=J.y-U.y,F=J.z-U.z,N=Q.x-U.x,V=Q.y-U.y,L=Q.z-U.z,D=$.x-U.x,G=$.y-U.y,M=$.z-U.z,k=Math.abs(W),R=Math.abs(X),B=Math.abs(q),I,O,A,C,j,T,w,p,S,u,s,h;if(k>=R&&k>=B)if(A=W,T=E,S=N,h=D,W>=0)I=X,O=q,C=Y,j=F,w=V,p=L,u=G,s=M;else I=q,O=X,C=F,j=Y,w=L,p=V,u=M,s=G;else if(R>=B)if(A=X,T=Y,S=V,h=G,X>=0)I=q,O=W,C=F,j=E,w=L,p=N,u=M,s=D;else I=W,O=q,C=E,j=F,w=N,p=L,u=D,s=M;else if(A=q,T=F,S=L,h=M,q>=0)I=W,O=X,C=E,j=Y,w=N,p=V,u=D,s=G;else I=X,O=W,C=Y,j=E,w=V,p=N,u=G,s=D;if(A===0)return null;let d=I/A,g=O/A,m=1/A,e=C-d*T,q0=j-g*T,o=w-d*S,r=p-g*S,Z0=u-d*h,U0=s-g*h,J0=Z0*r-U0*o,H0=e*U0-q0*Z0,W0=o*q0-r*e;if(K){if(J0<0||H0<0||W0<0)return null}else if((J0<0||H0<0||W0<0)&&(J0>0||H0>0||W0>0))return null;let V0=J0+H0+W0;if(V0===0)return null;let z0=m*(J0*T+H0*S+W0*h);if(V0>0?z0<0:z0>0)return null;return this.at(z0/V0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class h0 extends y9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new k0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new w9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var ZZ=new GJ,R8=new b6,X7=new F8,UZ=new y,q7=new y,F7=new y,Y7=new y,wQ=new y,N7=new y,HZ=new y,E7=new y;class x extends EJ{constructor(J=new jJ,Q=new h0){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let H=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,K=$.attributes.position,Z=$.morphAttributes.position,U=$.morphTargetsRelative;Q.fromBufferAttribute(K,J);let H=this.morphTargetInfluences;if(Z&&H){N7.set(0,0,0);for(let W=0,X=Z.length;W<X;W++){let q=H[W],E=Z[W];if(q===0)continue;if(wQ.fromBufferAttribute(E,J),U)N7.addScaledVector(wQ,q);else N7.addScaledVector(wQ.sub(Q),q)}Q.add(N7)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(X7.copy($.boundingSphere),X7.applyMatrix4(Z),R8.copy(J.ray).recast(J.near),X7.containsPoint(R8.origin)===!1){if(R8.intersectSphere(X7,UZ)===null)return;if(R8.origin.distanceToSquared(UZ)>(J.far-J.near)**2)return}if(ZZ.copy(Z).invert(),R8.copy(J.ray).applyMatrix4(ZZ),$.boundingBox!==null){if(R8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,R8)}_computeIntersections(J,Q,$){let K,Z=this.geometry,U=this.material,H=Z.index,W=Z.attributes.position,X=Z.attributes.uv,q=Z.attributes.uv1,E=Z.attributes.normal,Y=Z.groups,F=Z.drawRange;if(H!==null)if(Array.isArray(U))for(let N=0,V=Y.length;N<V;N++){let L=Y[N],D=U[L.materialIndex],G=Math.max(L.start,F.start),M=Math.min(H.count,Math.min(L.start+L.count,F.start+F.count));for(let k=G,R=M;k<R;k+=3){let B=H.getX(k),I=H.getX(k+1),O=H.getX(k+2);if(K=O7(this,D,J,$,X,q,E,B,I,O),K)K.faceIndex=Math.floor(k/3),K.face.materialIndex=L.materialIndex,Q.push(K)}}else{let N=Math.max(0,F.start),V=Math.min(H.count,F.start+F.count);for(let L=N,D=V;L<D;L+=3){let G=H.getX(L),M=H.getX(L+1),k=H.getX(L+2);if(K=O7(this,U,J,$,X,q,E,G,M,k),K)K.faceIndex=Math.floor(L/3),Q.push(K)}}else if(W!==void 0)if(Array.isArray(U))for(let N=0,V=Y.length;N<V;N++){let L=Y[N],D=U[L.materialIndex],G=Math.max(L.start,F.start),M=Math.min(W.count,Math.min(L.start+L.count,F.start+F.count));for(let k=G,R=M;k<R;k+=3){let B=k,I=k+1,O=k+2;if(K=O7(this,D,J,$,X,q,E,B,I,O),K)K.faceIndex=Math.floor(k/3),K.face.materialIndex=L.materialIndex,Q.push(K)}}else{let N=Math.max(0,F.start),V=Math.min(W.count,F.start+F.count);for(let L=N,D=V;L<D;L+=3){let G=L,M=L+1,k=L+2;if(K=O7(this,U,J,$,X,q,E,G,M,k),K)K.faceIndex=Math.floor(L/3),Q.push(K)}}}}function FW(J,Q,$,K,Z,U,H,W){let X;if(Q.side===1)X=K.intersectTriangle(H,U,Z,!0,W);else X=K.intersectTriangle(Z,U,H,Q.side===0,W);if(X===null)return null;E7.copy(W),E7.applyMatrix4(J.matrixWorld);let q=$.ray.origin.distanceTo(E7);if(q<$.near||q>$.far)return null;return{distance:q,point:E7.clone(),object:J}}function O7(J,Q,$,K,Z,U,H,W,X,q){J.getVertexPosition(W,q7),J.getVertexPosition(X,F7),J.getVertexPosition(q,Y7);let E=FW(J,Q,$,K,q7,F7,Y7,HZ);if(E){let Y=new y;if(O9.getBarycoord(HZ,q7,F7,Y7,Y),Z)E.uv=O9.getInterpolatedAttribute(Z,W,X,q,Y,new C0);if(U)E.uv1=O9.getInterpolatedAttribute(U,W,X,q,Y,new C0);if(H){if(E.normal=O9.getInterpolatedAttribute(H,W,X,q,Y,new y),E.normal.dot(K.direction)>0)E.normal.multiplyScalar(-1)}let F={a:W,b:X,c:q,normal:new y,materialIndex:0};O9.getNormal(q7,F7,Y7,F.normal),E.face=F,E.barycoord=Y}return E}class x7 extends uJ{constructor(J=null,Q=1,$=1,K,Z,U,H,W,X=1003,q=1003,E,Y){super(null,U,H,W,X,q,K,Z,E,Y);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Z8 extends wJ{constructor(J,Q,$,K=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=K}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var r8=new GJ,WZ=new GJ,G7=[],XZ=new a9,YW=new GJ,M6=new x,L6=new F8;class yJ extends x{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new Z8(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let K=0;K<$;K++)this.setMatrixAt(K,YW)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new a9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,r8),XZ.copy(J.boundingBox).applyMatrix4(r8),this.boundingBox.union(XZ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new F8;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,r8),L6.copy(J.boundingSphere).applyMatrix4(r8),this.boundingSphere.union(L6)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,K=this.morphTexture.source.data.data,Z=$.length+1,U=J*Z+1;for(let H=0;H<$.length;H++)$[H]=K[U+H]}raycast(J,Q){let $=this.matrixWorld,K=this.count;if(M6.geometry=this.geometry,M6.material=this.material,M6.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(L6.copy(this.boundingSphere),L6.applyMatrix4($),J.ray.intersectsSphere(L6)===!1)return;for(let Z=0;Z<K;Z++){this.getMatrixAt(Z,r8),WZ.multiplyMatrices($,r8),M6.matrixWorld=WZ,M6.raycast(J,G7);for(let U=0,H=G7.length;U<H;U++){let W=G7[U];W.instanceId=Z,W.object=this,Q.push(W)}G7.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new Z8(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,K=$.length+1;if(this.morphTexture===null)this.morphTexture=new x7(new Float32Array(K*this.count),K,this.count,1028,1015);let Z=this.morphTexture.source.data.data,U=0;for(let X=0;X<$.length;X++)U+=$[X];let H=this.geometry.morphTargetsRelative?1:1-U,W=K*J;return Z[W]=H,Z.set($,W+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var M8=new F8,NW=new C0(0.5,0.5),D7=new y;class L8{constructor(J=new V9,Q=new V9,$=new V9,K=new V9,Z=new V9,U=new V9){this.planes=[J,Q,$,K,Z,U]}set(J,Q,$,K,Z,U){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(K),H[4].copy(Z),H[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let K=this.planes,Z=J.elements,U=Z[0],H=Z[1],W=Z[2],X=Z[3],q=Z[4],E=Z[5],Y=Z[6],F=Z[7],N=Z[8],V=Z[9],L=Z[10],D=Z[11],G=Z[12],M=Z[13],k=Z[14],R=Z[15];if(K[0].setComponents(X-U,F-q,D-N,R-G).normalize(),K[1].setComponents(X+U,F+q,D+N,R+G).normalize(),K[2].setComponents(X+H,F+E,D+V,R+M).normalize(),K[3].setComponents(X-H,F-E,D-V,R-M).normalize(),$)K[4].setComponents(W,Y,L,k).normalize(),K[5].setComponents(X-W,F-Y,D-L,R-k).normalize();else if(K[4].setComponents(X-W,F-Y,D-L,R-k).normalize(),Q===2000)K[5].setComponents(X+W,F+Y,D+L,R+k).normalize();else if(Q===2001)K[5].setComponents(W,Y,L,k).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();M8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();M8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(M8)}intersectsSprite(J){M8.center.set(0,0,0);let Q=NW.distanceTo(J.center);return M8.radius=0.7071067811865476+Q,M8.applyMatrix4(J.matrixWorld),this.intersectsSphere(M8)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(D7.x=K.normal.x>0?J.max.x:J.min.x,D7.y=K.normal.y>0?J.max.y:J.min.y,D7.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(D7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var qZ=new GJ;class g7{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let K=0;K<Q.length;K++){let Z=Q[K];if(qZ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[K]===void 0)$[K]=new L8;$[K].setFromProjectionMatrix(qZ,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new L8;Q[K].copy($[K])}return this._count=J._count,this}clone(){return new g7().copy(this)}}class m$ extends y9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new k0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var FZ=new GJ,hQ=new b6,V7=new F8,R7=new y;class x6 extends EJ{constructor(J=new jJ,Q=new m$){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Points.threshold,U=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(V7.copy($.boundingSphere),V7.applyMatrix4(K),V7.radius+=Z,J.ray.intersectsSphere(V7)===!1)return;FZ.copy(K).invert(),hQ.copy(J.ray).applyMatrix4(FZ);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),W=H*H,X=$.index,E=$.attributes.position;if(X!==null){let Y=Math.max(0,U.start),F=Math.min(X.count,U.start+U.count);for(let N=Y,V=F;N<V;N++){let L=X.getX(N);R7.fromBufferAttribute(E,L),YZ(R7,L,W,K,J,Q,this)}}else{let Y=Math.max(0,U.start),F=Math.min(E.count,U.start+U.count);for(let N=Y,V=F;N<V;N++)R7.fromBufferAttribute(E,N),YZ(R7,N,W,K,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let H=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function YZ(J,Q,$,K,Z,U,H){let W=hQ.distanceSqToPoint(J);if(W<$){let X=new y;hQ.closestPointToPoint(J,X),X.applyMatrix4(K);let q=Z.ray.origin.distanceTo(X);if(q<Z.near||q>Z.far)return;U.push({distance:q,distanceToRay:Math.sqrt(W),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class p7 extends uJ{constructor(J=[],Q=301,$,K,Z,U,H,W,X,q){super(J,Q,$,K,Z,U,H,W,X,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class LJ extends uJ{constructor(J,Q,$,K,Z,U,H,W,X){super(J,Q,$,K,Z,U,H,W,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Y8 extends uJ{constructor(J,Q,$=1014,K,Z,U,H=1003,W=1003,X,q=1026,E=1){if(q!==1026&&q!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Y={width:J,height:Q,depth:E};super(Y,K,Z,U,H,W,q,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new j6(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class m7 extends Y8{constructor(J,Q=1014,$=301,K,Z,U=1003,H=1003,W,X=1026){let q={width:J,height:J,depth:1},E=[q,q,q,q,q,q];super(J,J,Q,$,K,Z,U,H,W,X);this.image=E,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class u7 extends uJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class N0 extends jJ{constructor(J=1,Q=1,$=1,K=1,Z=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:U};let H=this;K=Math.floor(K),Z=Math.floor(Z),U=Math.floor(U);let W=[],X=[],q=[],E=[],Y=0,F=0;N("z","y","x",-1,-1,$,Q,J,U,Z,0),N("z","y","x",1,-1,$,Q,-J,U,Z,1),N("x","z","y",1,1,J,$,Q,K,U,2),N("x","z","y",1,-1,J,$,-Q,K,U,3),N("x","y","z",1,-1,J,Q,$,K,Z,4),N("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(W),this.setAttribute("position",new r0(X,3)),this.setAttribute("normal",new r0(q,3)),this.setAttribute("uv",new r0(E,2));function N(V,L,D,G,M,k,R,B,I,O,A){let C=k/I,j=R/O,T=k/2,w=R/2,p=B/2,S=I+1,u=O+1,s=0,h=0,d=new y;for(let g=0;g<u;g++){let m=g*j-w;for(let e=0;e<S;e++){let q0=e*C-T;d[V]=q0*G,d[L]=m*M,d[D]=p,X.push(d.x,d.y,d.z),d[V]=0,d[L]=0,d[D]=B>0?1:-1,q.push(d.x,d.y,d.z),E.push(e/I),E.push(1-g/O),s+=1}}for(let g=0;g<O;g++)for(let m=0;m<I;m++){let e=Y+m+S*g,q0=Y+m+S*(g+1),o=Y+(m+1)+S*(g+1),r=Y+(m+1)+S*g;W.push(e,q0,r),W.push(q0,o,r),h+=6}H.addGroup(F,h,A),F+=h,Y+=s}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class G9 extends jJ{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let Z=[],U=[],H=[],W=[],X=new y,q=new C0;U.push(0,0,0),H.push(0,0,1),W.push(0.5,0.5);for(let E=0,Y=3;E<=Q;E++,Y+=3){let F=$+E/Q*K;X.x=J*Math.cos(F),X.y=J*Math.sin(F),U.push(X.x,X.y,X.z),H.push(0,0,1),q.x=(U[Y]/J+1)/2,q.y=(U[Y+1]/J+1)/2,W.push(q.x,q.y)}for(let E=1;E<=Q;E++)Z.push(E,E+1,0);this.setIndex(Z),this.setAttribute("position",new r0(U,3)),this.setAttribute("normal",new r0(H,3)),this.setAttribute("uv",new r0(W,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new G9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class b0 extends jJ{constructor(J=1,Q=1,$=1,K=32,Z=1,U=!1,H=0,W=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:Z,openEnded:U,thetaStart:H,thetaLength:W};let X=this;K=Math.floor(K),Z=Math.floor(Z);let q=[],E=[],Y=[],F=[],N=0,V=[],L=$/2,D=0;if(G(),U===!1){if(J>0)M(!0);if(Q>0)M(!1)}this.setIndex(q),this.setAttribute("position",new r0(E,3)),this.setAttribute("normal",new r0(Y,3)),this.setAttribute("uv",new r0(F,2));function G(){let k=new y,R=new y,B=0,I=(Q-J)/$;for(let O=0;O<=Z;O++){let A=[],C=O/Z,j=C*(Q-J)+J;for(let T=0;T<=K;T++){let w=T/K,p=w*W+H,S=Math.sin(p),u=Math.cos(p);R.x=j*S,R.y=-C*$+L,R.z=j*u,E.push(R.x,R.y,R.z),k.set(S,I,u).normalize(),Y.push(k.x,k.y,k.z),F.push(w,1-C),A.push(N++)}V.push(A)}for(let O=0;O<K;O++)for(let A=0;A<Z;A++){let C=V[A][O],j=V[A+1][O],T=V[A+1][O+1],w=V[A][O+1];if(J>0||A!==0)q.push(C,j,w),B+=3;if(Q>0||A!==Z-1)q.push(j,T,w),B+=3}X.addGroup(D,B,0),D+=B}function M(k){let R=N,B=new C0,I=new y,O=0,A=k===!0?J:Q,C=k===!0?1:-1;for(let T=1;T<=K;T++)E.push(0,L*C,0),Y.push(0,C,0),F.push(0.5,0.5),N++;let j=N;for(let T=0;T<=K;T++){let p=T/K*W+H,S=Math.cos(p),u=Math.sin(p);I.x=A*u,I.y=L*C,I.z=A*S,E.push(I.x,I.y,I.z),Y.push(0,C,0),B.x=S*0.5+0.5,B.y=u*0.5*C+0.5,F.push(B.x,B.y),N++}for(let T=0;T<K;T++){let w=R+T,p=j+T;if(k===!0)q.push(p,p+1,w);else q.push(p+1,p,w);O+=3}X.addGroup(D,O,k===!0?1:2),D+=O}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new b0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class mJ extends b0{constructor(J=1,Q=1,$=32,K=1,Z=!1,U=0,H=Math.PI*2){super(0,J,Q,$,K,Z,U,H);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:K,openEnded:Z,thetaStart:U,thetaLength:H}}static fromJSON(J){return new mJ(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class d7 extends jJ{constructor(J=[],Q=[],$=1,K=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:K};let Z=[],U=[];if(H(K),X($),q(),this.setAttribute("position",new r0(Z,3)),this.setAttribute("normal",new r0(Z.slice(),3)),this.setAttribute("uv",new r0(U,2)),K===0)this.computeVertexNormals();else this.normalizeNormals();function H(G){let M=new y,k=new y,R=new y;for(let B=0;B<Q.length;B+=3)F(Q[B+0],M),F(Q[B+1],k),F(Q[B+2],R),W(M,k,R,G)}function W(G,M,k,R){let B=R+1,I=[];for(let O=0;O<=B;O++){I[O]=[];let A=G.clone().lerp(k,O/B),C=M.clone().lerp(k,O/B),j=B-O;for(let T=0;T<=j;T++)if(T===0&&O===B)I[O][T]=A;else I[O][T]=A.clone().lerp(C,T/j)}for(let O=0;O<B;O++)for(let A=0;A<2*(B-O)-1;A++){let C=Math.floor(A/2);if(A%2===0)Y(I[O][C+1]),Y(I[O+1][C]),Y(I[O][C]);else Y(I[O][C+1]),Y(I[O+1][C+1]),Y(I[O+1][C])}}function X(G){let M=new y;for(let k=0;k<Z.length;k+=3)M.x=Z[k+0],M.y=Z[k+1],M.z=Z[k+2],M.normalize().multiplyScalar(G),Z[k+0]=M.x,Z[k+1]=M.y,Z[k+2]=M.z}function q(){let G=new y;for(let M=0;M<Z.length;M+=3){G.x=Z[M+0],G.y=Z[M+1],G.z=Z[M+2];let k=L(G)/2/Math.PI+0.5,R=D(G)/Math.PI+0.5;U.push(k,1-R)}N(),E()}function E(){for(let G=0;G<U.length;G+=6){let M=U[G+0],k=U[G+2],R=U[G+4],B=Math.max(M,k,R),I=Math.min(M,k,R);if(B>0.9&&I<0.1){if(M<0.2)U[G+0]+=1;if(k<0.2)U[G+2]+=1;if(R<0.2)U[G+4]+=1}}}function Y(G){Z.push(G.x,G.y,G.z)}function F(G,M){let k=G*3;M.x=J[k+0],M.y=J[k+1],M.z=J[k+2]}function N(){let G=new y,M=new y,k=new y,R=new y,B=new C0,I=new C0,O=new C0;for(let A=0,C=0;A<Z.length;A+=9,C+=6){G.set(Z[A+0],Z[A+1],Z[A+2]),M.set(Z[A+3],Z[A+4],Z[A+5]),k.set(Z[A+6],Z[A+7],Z[A+8]),B.set(U[C+0],U[C+1]),I.set(U[C+2],U[C+3]),O.set(U[C+4],U[C+5]),R.copy(G).add(M).add(k).divideScalar(3);let j=L(R);V(B,C+0,G,j),V(I,C+2,M,j),V(O,C+4,k,j)}}function V(G,M,k,R){if(R<0&&G.x===1)U[M]=G.x-1;if(k.x===0&&k.z===0)U[M]=R/2/Math.PI+0.5}function L(G){return Math.atan2(G.z,-G.x)}function D(G){return Math.atan2(-G.y,Math.sqrt(G.x*G.x+G.z*G.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new d7(J.vertices,J.indices,J.radius,J.detail)}}class P9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){u0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),Z=0;Q.push(0);for(let U=1;U<=J;U++)$=this.getPoint(U/J),Z+=$.distanceTo(K),Q.push(Z),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),K=0,Z=$.length,U;if(Q)U=Q;else U=J*$[Z-1];let H=0,W=Z-1,X;while(H<=W)if(K=Math.floor(H+(W-H)/2),X=$[K]-U,X<0)H=K+1;else if(X>0)W=K-1;else{W=K;break}if(K=W,$[K]===U)return K/(Z-1);let q=$[K],Y=$[K+1]-q,F=(U-q)/Y;return(K+F)/(Z-1)}getTangent(J,Q){let K=J-0.0001,Z=J+0.0001;if(K<0)K=0;if(Z>1)Z=1;let U=this.getPoint(K),H=this.getPoint(Z),W=Q||(U.isVector2?new C0:new y);return W.copy(H).sub(U).normalize(),W}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new y,K=[],Z=[],U=[],H=new y,W=new GJ;for(let F=0;F<=J;F++){let N=F/J;K[F]=this.getTangentAt(N,new y)}Z[0]=new y,U[0]=new y;let X=Number.MAX_VALUE,q=Math.abs(K[0].x),E=Math.abs(K[0].y),Y=Math.abs(K[0].z);if(q<=X)X=q,$.set(1,0,0);if(E<=X)X=E,$.set(0,1,0);if(Y<=X)$.set(0,0,1);H.crossVectors(K[0],$).normalize(),Z[0].crossVectors(K[0],H),U[0].crossVectors(K[0],Z[0]);for(let F=1;F<=J;F++){if(Z[F]=Z[F-1].clone(),U[F]=U[F-1].clone(),H.crossVectors(K[F-1],K[F]),H.length()>Number.EPSILON){H.normalize();let N=Math.acos(ZJ(K[F-1].dot(K[F]),-1,1));Z[F].applyMatrix4(W.makeRotationAxis(H,N))}U[F].crossVectors(K[F],Z[F])}if(Q===!0){let F=Math.acos(ZJ(Z[0].dot(Z[J]),-1,1));if(F/=J,K[0].dot(H.crossVectors(Z[0],Z[J]))>0)F=-F;for(let N=1;N<=J;N++)Z[N].applyMatrix4(W.makeRotationAxis(K[N],F*N)),U[N].crossVectors(K[N],Z[N])}return{tangents:K,normals:Z,binormals:U}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class l7 extends P9{constructor(J=0,Q=0,$=1,K=1,Z=0,U=Math.PI*2,H=!1,W=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=Z,this.aEndAngle=U,this.aClockwise=H,this.aRotation=W}getPoint(J,Q=new C0){let $=Q,K=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,U=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=K;while(Z>K)Z-=K;if(Z<Number.EPSILON)if(U)Z=0;else Z=K;if(this.aClockwise===!0&&!U)if(Z===K)Z=-K;else Z=Z-K;let H=this.aStartAngle+J*Z,W=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let q=Math.cos(this.aRotation),E=Math.sin(this.aRotation),Y=W-this.aX,F=X-this.aY;W=Y*q-F*E+this.aX,X=Y*E+F*q+this.aY}return $.set(W,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class u$ extends l7{constructor(J,Q,$,K,Z,U){super(J,Q,$,$,K,Z,U);this.isArcCurve=!0,this.type="ArcCurve"}}function d$(){let J=0,Q=0,$=0,K=0;function Z(U,H,W,X){J=U,Q=W,$=-3*U+3*H-2*W-X,K=2*U-2*H+W+X}return{initCatmullRom:function(U,H,W,X,q){Z(H,W,q*(W-U),q*(X-H))},initNonuniformCatmullRom:function(U,H,W,X,q,E,Y){let F=(H-U)/q-(W-U)/(q+E)+(W-H)/E,N=(W-H)/E-(X-H)/(E+Y)+(X-W)/Y;F*=E,N*=E,Z(H,W,F,N)},calc:function(U){let H=U*U,W=H*U;return J+Q*U+$*H+K*W}}}var NZ=new y,EZ=new y,jQ=new d$,vQ=new d$,yQ=new d$;class l$ extends P9{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new y){let $=Q,K=this.points,Z=K.length,U=(Z-(this.closed?0:1))*J,H=Math.floor(U),W=U-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Z)+1)*Z;else if(W===0&&H===Z-1)H=Z-2,W=1;let X,q;if(this.closed||H>0)X=K[(H-1)%Z];else EZ.subVectors(K[0],K[1]).add(K[0]),X=EZ;let E=K[H%Z],Y=K[(H+1)%Z];if(this.closed||H+2<Z)q=K[(H+2)%Z];else NZ.subVectors(K[Z-1],K[Z-2]).add(K[Z-1]),q=NZ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let F=this.curveType==="chordal"?0.5:0.25,N=Math.pow(X.distanceToSquared(E),F),V=Math.pow(E.distanceToSquared(Y),F),L=Math.pow(Y.distanceToSquared(q),F);if(V<0.0001)V=1;if(N<0.0001)N=V;if(L<0.0001)L=V;jQ.initNonuniformCatmullRom(X.x,E.x,Y.x,q.x,N,V,L),vQ.initNonuniformCatmullRom(X.y,E.y,Y.y,q.y,N,V,L),yQ.initNonuniformCatmullRom(X.z,E.z,Y.z,q.z,N,V,L)}else if(this.curveType==="catmullrom")jQ.initCatmullRom(X.x,E.x,Y.x,q.x,this.tension),vQ.initCatmullRom(X.y,E.y,Y.y,q.y,this.tension),yQ.initCatmullRom(X.z,E.z,Y.z,q.z,this.tension);return $.set(jQ.calc(W),vQ.calc(W),yQ.calc(W)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new y().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function OZ(J,Q,$,K,Z){let U=(K-Q)*0.5,H=(Z-$)*0.5,W=J*J,X=J*W;return(2*$-2*K+U+H)*X+(-3*$+3*K-2*U-H)*W+U*J+$}function EW(J,Q){let $=1-J;return $*$*Q}function OW(J,Q){return 2*(1-J)*J*Q}function GW(J,Q){return J*J*Q}function B6(J,Q,$,K){return EW(J,Q)+OW(J,$)+GW(J,K)}function DW(J,Q){let $=1-J;return $*$*$*Q}function VW(J,Q){let $=1-J;return 3*$*$*J*Q}function RW(J,Q){return 3*(1-J)*J*J*Q}function MW(J,Q){return J*J*J*Q}function A6(J,Q,$,K,Z){return DW(J,Q)+VW(J,$)+RW(J,K)+MW(J,Z)}class c$ extends P9{constructor(J=new C0,Q=new C0,$=new C0,K=new C0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new C0){let $=Q,K=this.v0,Z=this.v1,U=this.v2,H=this.v3;return $.set(A6(J,K.x,Z.x,U.x,H.x),A6(J,K.y,Z.y,U.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class n$ extends P9{constructor(J=new y,Q=new y,$=new y,K=new y){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new y){let $=Q,K=this.v0,Z=this.v1,U=this.v2,H=this.v3;return $.set(A6(J,K.x,Z.x,U.x,H.x),A6(J,K.y,Z.y,U.y,H.y),A6(J,K.z,Z.z,U.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class s$ extends P9{constructor(J=new C0,Q=new C0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new C0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new C0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class i$ extends P9{constructor(J=new y,Q=new y){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new y){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new y){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class o$ extends P9{constructor(J=new C0,Q=new C0,$=new C0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new C0){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(B6(J,K.x,Z.x,U.x),B6(J,K.y,Z.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class W6 extends P9{constructor(J=new y,Q=new y,$=new y){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new y){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(B6(J,K.x,Z.x,U.x),B6(J,K.y,Z.y,U.y),B6(J,K.z,Z.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class a$ extends P9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new C0){let $=Q,K=this.points,Z=(K.length-1)*J,U=Math.floor(Z),H=Z-U,W=K[U===0?U:U-1],X=K[U],q=K[U>K.length-2?K.length-1:U+1],E=K[U>K.length-3?K.length-1:U+2];return $.set(OZ(H,W.x,X.x,q.x,E.x),OZ(H,W.y,X.y,q.y,E.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new C0().fromArray(K))}return this}}var LW=Object.freeze({__proto__:null,ArcCurve:u$,CatmullRomCurve3:l$,CubicBezierCurve:c$,CubicBezierCurve3:n$,EllipseCurve:l7,LineCurve:s$,LineCurve3:i$,QuadraticBezierCurve:o$,QuadraticBezierCurve3:W6,SplineCurve:a$});class L9 extends d7{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],K=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,K,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new L9(J.radius,J.detail)}}class PJ extends jJ{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,U=Q/2,H=Math.floor($),W=Math.floor(K),X=H+1,q=W+1,E=J/H,Y=Q/W,F=[],N=[],V=[],L=[];for(let D=0;D<q;D++){let G=D*Y-U;for(let M=0;M<X;M++){let k=M*E-Z;N.push(k,-G,0),V.push(0,0,1),L.push(M/H),L.push(1-D/W)}}for(let D=0;D<W;D++)for(let G=0;G<H;G++){let M=G+X*D,k=G+X*(D+1),R=G+1+X*(D+1),B=G+1+X*D;F.push(M,k,B),F.push(k,R,B)}this.setIndex(F),this.setAttribute("position",new r0(N,3)),this.setAttribute("normal",new r0(V,3)),this.setAttribute("uv",new r0(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new PJ(J.width,J.height,J.widthSegments,J.heightSegments)}}class Y9 extends jJ{constructor(J=0.5,Q=1,$=32,K=1,Z=0,U=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:K,thetaStart:Z,thetaLength:U},$=Math.max(3,$),K=Math.max(1,K);let H=[],W=[],X=[],q=[],E=J,Y=(Q-J)/K,F=new y,N=new C0;for(let V=0;V<=K;V++){for(let L=0;L<=$;L++){let D=Z+L/$*U;F.x=E*Math.cos(D),F.y=E*Math.sin(D),W.push(F.x,F.y,F.z),X.push(0,0,1),N.x=(F.x/Q+1)/2,N.y=(F.y/Q+1)/2,q.push(N.x,N.y)}E+=Y}for(let V=0;V<K;V++){let L=V*($+1);for(let D=0;D<$;D++){let G=D+L,M=G,k=G+$+1,R=G+$+2,B=G+1;H.push(M,k,B),H.push(k,R,B)}}this.setIndex(H),this.setAttribute("position",new r0(W,3)),this.setAttribute("normal",new r0(X,3)),this.setAttribute("uv",new r0(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Y9(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class VJ extends jJ{constructor(J=1,Q=32,$=16,K=0,Z=Math.PI*2,U=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:Z,thetaStart:U,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let W=Math.min(U+H,Math.PI),X=0,q=[],E=new y,Y=new y,F=[],N=[],V=[],L=[];for(let D=0;D<=$;D++){let G=[],M=D/$,k=U+M*H,R=J*Math.cos(k),B=Math.sqrt(J*J-R*R),I=0;if(D===0&&U===0)I=0.5/Q;else if(D===$&&W===Math.PI)I=-0.5/Q;for(let O=0;O<=Q;O++){let A=O/Q,C=K+A*Z;E.x=-B*Math.cos(C),E.y=R,E.z=B*Math.sin(C),N.push(E.x,E.y,E.z),Y.copy(E).normalize(),V.push(Y.x,Y.y,Y.z),L.push(A+I,1-M),G.push(X++)}q.push(G)}for(let D=0;D<$;D++)for(let G=0;G<Q;G++){let M=q[D][G+1],k=q[D][G],R=q[D+1][G],B=q[D+1][G+1];if(D!==0||U>0)F.push(M,k,B);if(D!==$-1||W<Math.PI)F.push(k,R,B)}this.setIndex(F),this.setAttribute("position",new r0(N,3)),this.setAttribute("normal",new r0(V,3)),this.setAttribute("uv",new r0(L,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new VJ(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class T8 extends jJ{constructor(J=1,Q=0.4,$=12,K=48,Z=Math.PI*2,U=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:Z,thetaStart:U,thetaLength:H},$=Math.floor($),K=Math.floor(K);let W=[],X=[],q=[],E=[],Y=new y,F=new y,N=new y;for(let V=0;V<=$;V++){let L=U+V/$*H;for(let D=0;D<=K;D++){let G=D/K*Z;F.x=(J+Q*Math.cos(L))*Math.cos(G),F.y=(J+Q*Math.cos(L))*Math.sin(G),F.z=Q*Math.sin(L),X.push(F.x,F.y,F.z),Y.x=J*Math.cos(G),Y.y=J*Math.sin(G),N.subVectors(F,Y).normalize(),q.push(N.x,N.y,N.z),E.push(D/K),E.push(V/$)}}for(let V=1;V<=$;V++)for(let L=1;L<=K;L++){let D=(K+1)*V+L-1,G=(K+1)*(V-1)+L-1,M=(K+1)*(V-1)+L,k=(K+1)*V+L;W.push(D,G,k),W.push(G,M,k)}this.setIndex(W),this.setAttribute("position",new r0(X,3)),this.setAttribute("normal",new r0(q,3)),this.setAttribute("uv",new r0(E,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new T8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class g6 extends jJ{constructor(J=new W6(new y(-1,-1,0),new y(-1,1,0),new y(1,1,0)),Q=64,$=1,K=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:K,closed:Z};let U=J.computeFrenetFrames(Q,Z);this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals;let H=new y,W=new y,X=new C0,q=new y,E=[],Y=[],F=[],N=[];V(),this.setIndex(N),this.setAttribute("position",new r0(E,3)),this.setAttribute("normal",new r0(Y,3)),this.setAttribute("uv",new r0(F,2));function V(){for(let M=0;M<Q;M++)L(M);L(Z===!1?Q:0),G(),D()}function L(M){q=J.getPointAt(M/Q,q);let k=U.normals[M],R=U.binormals[M];for(let B=0;B<=K;B++){let I=B/K*Math.PI*2,O=Math.sin(I),A=-Math.cos(I);W.x=A*k.x+O*R.x,W.y=A*k.y+O*R.y,W.z=A*k.z+O*R.z,W.normalize(),Y.push(W.x,W.y,W.z),H.x=q.x+$*W.x,H.y=q.y+$*W.y,H.z=q.z+$*W.z,E.push(H.x,H.y,H.z)}}function D(){for(let M=1;M<=Q;M++)for(let k=1;k<=K;k++){let R=(K+1)*(M-1)+(k-1),B=(K+1)*M+(k-1),I=(K+1)*M+k,O=(K+1)*(M-1)+k;N.push(R,B,O),N.push(B,I,O)}}function G(){for(let M=0;M<=Q;M++)for(let k=0;k<=K;k++)X.x=M/Q,X.y=k/K,F.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new g6(new LW[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function S8(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(GZ(Z))if(Z.isRenderTargetTexture)u0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))if(GZ(Z[0])){let U=[];for(let H=0,W=Z.length;H<W;H++)U[H]=Z[H].clone();Q[$][K]=U}else Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function K9(J){let Q={};for(let $=0;$<J.length;$++){let K=S8(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function GZ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function kW(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function r$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return XJ.workingColorSpace}var PU={clone:S8,merge:K9},BW=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,AW=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class q9 extends y9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=BW,this.fragmentShader=AW,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=S8(J.uniforms),this.uniformsGroups=kW(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let U=this.uniforms[K].value;if(U&&U.isTexture)Q.uniforms[K]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[K]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[K]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[K]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[K]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[K]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[K]={type:"m4",value:U.toArray()};else Q.uniforms[K]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Q[K.value]||null;break;case"c":this.uniforms[$].value=new k0().setHex(K.value);break;case"v2":this.uniforms[$].value=new C0().fromArray(K.value);break;case"v3":this.uniforms[$].value=new y().fromArray(K.value);break;case"v4":this.uniforms[$].value=new bJ().fromArray(K.value);break;case"m3":this.uniforms[$].value=new o0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new GJ().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class t$ extends q9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class f0 extends y9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new k0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new k0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new C0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new w9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class g0 extends y9{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new k0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new k0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new C0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new w9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class e$ extends y9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class JK extends y9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function t8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function M7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class w8{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let U;Q:{K:if(!(J<K)){for(let H=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=K,K=Q[++$],J<K)break J}U=Q.length;break Q}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let W=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===W)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}U=$,$=0;break Q}break $}while($<U){let H=$+U>>>1;if(J<Q[H])U=H;else $=H+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let U=0;U!==K;++U)Q[U]=$[Z+U];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class QK extends w8{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,U=J+1,H=K[Z],W=K[U];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=K.length-2,H=Q+K[Z]-K[Z+1];break;default:Z=J,H=$}if(W===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,W=2*$-Q;break;case 2402:U=1,W=$+K[1]-K[0];break;default:U=J-1,W=Q}let X=($-Q)*0.5,q=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(W-$),this._offsetPrev=Z*q,this._offsetNext=U*q}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=this._offsetPrev,E=this._offsetNext,Y=this._weightPrev,F=this._weightNext,N=($-Q)/(K-Q),V=N*N,L=V*N,D=-Y*L+2*Y*V-Y*N,G=(1+Y)*L+(-1.5-2*Y)*V+(-0.5+Y)*N+1,M=(-1-F)*L+(1.5+F)*V+0.5*N,k=F*L-F*V;for(let R=0;R!==H;++R)Z[R]=D*U[q+R]+G*U[X+R]+M*U[W+R]+k*U[E+R];return Z}}class $K extends w8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=($-Q)/(K-Q),E=1-q;for(let Y=0;Y!==H;++Y)Z[Y]=U[X+Y]*E+U[W+Y]*q;return Z}}class KK extends w8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class ZK extends w8{interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=this.inTangents,E=this.outTangents;if(!q||!E){let N=($-Q)/(K-Q),V=1-N;for(let L=0;L!==H;++L)Z[L]=U[X+L]*V+U[W+L]*N;return Z}let Y=H*2,F=J-1;for(let N=0;N!==H;++N){let V=U[X+N],L=U[W+N],D=F*Y+N*2,G=E[D],M=E[D+1],k=J*Y+N*2,R=q[k],B=q[k+1],I=_W($,Q,G,R,K);Z[N]=TU(I,V,M,B,L)}return Z}}function TU(J,Q,$,K,Z){let U=1-J;return U*U*U*Q+3*U*U*J*$+3*U*J*J*K+J*J*J*Z}function IW(J,Q,$,K,Z){let U=1-J;return 3*U*U*($-Q)+6*U*J*(K-$)+3*J*J*(Z-K)}function _W(J,Q,$,K,Z){let U=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let W=TU(U,Q,$,K,Z)-J;if(Math.abs(W)<0.0000000001)break;let X=IW(U,Q,$,K,Z);if(Math.abs(X)<0.0000000001)break;U=Math.max(0,Math.min(1,U-W/X))}return U}class k9{constructor(J,Q,$,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=t8(Q,this.TimeBufferType),this.values=t8($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:t8(J.times,Array),values:t8(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(M7(J.settings))$.settings={inTangents:t8(J.settings.inTangents,Array),outTangents:t8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new KK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new $K(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new QK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new ZK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return u0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J;if(M7(this.settings))DZ(this.settings.inTangents,J),DZ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J;if(M7(this.settings))VZ(this.settings.inTangents,J),VZ(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,U=K-1;while(Z!==K&&$[Z]<J)++Z;while(U!==-1&&$[U]>Q)--U;if(++U,Z!==0||U!==K){if(Z>=U)U=Math.max(U,1),Z=U-1;let H=this.getValueSize();this.times=$.slice(Z,U),this.values=this.values.slice(Z*H,U*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)d0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)d0("KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let H=0;H!==Z;H++){let W=$[H];if(typeof W==="number"&&isNaN(W)){d0("KeyframeTrack: Time is not a valid number.",this,H,W),J=!1;break}if(U!==null&&U>W){d0("KeyframeTrack: Out of order keys.",this,H,W,U),J=!1;break}U=W}if(K!==void 0){if(nH(K))for(let H=0,W=K.length;H!==W;++H){let X=K[H];if(isNaN(X)){d0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,U=1;for(let H=1;H<Z;++H){let W=!1,X=J[H],q=J[H+1];if(X!==q&&(H!==1||X!==J[0]))if(!K){let E=H*$,Y=E-$,F=E+$;for(let N=0;N!==$;++N){let V=Q[E+N];if(V!==Q[Y+N]||V!==Q[F+N]){W=!0;break}}}else W=!0;if(W){if(H!==U){J[U]=J[H];let E=H*$,Y=U*$;for(let F=0;F!==$;++F)Q[Y+F]=Q[E+F]}++U}}if(Z>0){J[U]=J[Z];for(let H=Z*$,W=U*$,X=0;X!==$;++X)Q[W+X]=Q[H+X];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,M7(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function DZ(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]+=Q}function VZ(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Q}k9.prototype.ValueTypeName="";k9.prototype.TimeBufferType=Float32Array;k9.prototype.ValueBufferType=Float32Array;k9.prototype.DefaultInterpolation=2301;class j8 extends k9{constructor(J,Q,$){super(J,Q,$)}}j8.prototype.ValueTypeName="bool";j8.prototype.ValueBufferType=Array;j8.prototype.DefaultInterpolation=2300;j8.prototype.InterpolantFactoryMethodLinear=void 0;j8.prototype.InterpolantFactoryMethodSmooth=void 0;class UK extends k9{constructor(J,Q,$,K){super(J,Q,$,K)}}UK.prototype.ValueTypeName="color";class HK extends k9{constructor(J,Q,$,K){super(J,Q,$,K)}}HK.prototype.ValueTypeName="number";class WK extends w8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=($-Q)/(K-Q),X=J*H;for(let q=X+H;X!==q;X+=4)o9.slerpFlat(Z,0,U,X-H,U,X,W);return Z}}class c7 extends k9{constructor(J,Q,$,K){super(J,Q,$,K)}InterpolantFactoryMethodLinear(J){return new WK(this.times,this.values,this.getValueSize(),J)}}c7.prototype.ValueTypeName="quaternion";c7.prototype.InterpolantFactoryMethodSmooth=void 0;class v8 extends k9{constructor(J,Q,$){super(J,Q,$)}}v8.prototype.ValueTypeName="string";v8.prototype.ValueBufferType=Array;v8.prototype.DefaultInterpolation=2300;v8.prototype.InterpolantFactoryMethodLinear=void 0;v8.prototype.InterpolantFactoryMethodSmooth=void 0;class XK extends k9{constructor(J,Q,$,K){super(J,Q,$,K)}}XK.prototype.ValueTypeName="vector";class qK{constructor(J,Q,$){let K=this,Z=!1,U=0,H=0,W=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(q){if(H++,Z===!1){if(K.onStart!==void 0)K.onStart(q,U,H)}Z=!0},this.itemEnd=function(q){if(U++,K.onProgress!==void 0)K.onProgress(q,U,H);if(U===H){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(q){if(K.onError!==void 0)K.onError(q)},this.resolveURL=function(q){if(q=q.normalize("NFC"),W)return W(q);return q},this.setURLModifier=function(q){return W=q,this},this.addHandler=function(q,E){return X.push(q,E),this},this.removeHandler=function(q){let E=X.indexOf(q);if(E!==-1)X.splice(E,2);return this},this.getHandler=function(q){for(let E=0,Y=X.length;E<Y;E+=2){let F=X[E],N=X[E+1];if(F.global)F.lastIndex=0;if(F.test(q))return N}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var SU=new qK;class FK{constructor(J){if(this.manager=J!==void 0?J:SU,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}FK.DEFAULT_MATERIAL_NAME="__DEFAULT";class p6 extends EJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new k0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class n7 extends p6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(EJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new k0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var fQ=new GJ,RZ=new y,MZ=new y;class s7{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new C0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new GJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new L8,this._frameExtents=new C0(1,1),this._viewportCount=1,this._viewports=[new bJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;RZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(RZ),MZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(MZ),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,K){fQ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(fQ,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,U=K?K.z/Z.x:1,H=K?K.w/Z.y:1,W=K?K.x/Z.x:0,X=K?K.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*U,0,0,0.5*U+W,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*U,0,0,0.5*U+W,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(fQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var L7=new y,k7=new o9,S9=new y;class i7 extends EJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new GJ,this.projectionMatrix=new GJ,this.projectionMatrixInverse=new GJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(L7,k7,S9),S9.x===1&&S9.y===1&&S9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(L7,k7,S9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(L7,k7,S9),S9.x===1&&S9.y===1&&S9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(L7,k7,S9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var K8=new y,LZ=new C0,kZ=new C0;class W9 extends i7{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=B7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(FQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return B7*2*Math.atan(Math.tan(FQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){K8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(K8.x,K8.y).multiplyScalar(-J/K8.z),K8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(K8.x,K8.y).multiplyScalar(-J/K8.z)}getViewSize(J,Q){return this.getViewBounds(J,LZ,kZ),Q.subVectors(kZ,LZ)}setViewOffset(J,Q,$,K,Z,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(FQ*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:W,fullHeight:X}=U;Z+=U.offsetX*K/W,Q-=U.offsetY*$/X,K*=U.width/W,$*=U.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class wU extends s7{constructor(){super(new W9(90,1,0.5,500));this.isPointLightShadow=!0}}class o7 extends p6{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new wU}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class a7 extends i7{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,U=$+J,H=K+Q,W=K-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,U=Z+X*this.view.width,H-=q*this.view.offsetY,W=H-q*this.view.height}this.projectionMatrix.makeOrthographic(Z,U,H,W,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class jU extends s7{constructor(){super(new a7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class r7 extends p6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(EJ.DEFAULT_UP),this.updateMatrix(),this.target=new EJ,this.shadow=new jU}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var e8=-90,J6=1;class m6 extends EJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new W9(e8,J6,J,Q);K.layers=this.layers,this.add(K);let Z=new W9(e8,J6,J,Q);Z.layers=this.layers,this.add(Z);let U=new W9(e8,J6,J,Q);U.layers=this.layers,this.add(U);let H=new W9(e8,J6,J,Q);H.layers=this.layers,this.add(H);let W=new W9(e8,J6,J,Q);W.layers=this.layers,this.add(W);let X=new W9(e8,J6,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,U,H,W]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),W.up.set(0,1,0),W.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),W.up.set(0,-1,0),W.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,U,H,W,X,q]=this.children,E=J.getRenderTarget(),Y=J.getActiveCubeFace(),F=J.getActiveMipmapLevel(),N=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let L=!1;if(J.isWebGLRenderer===!0)L=J.state.buffers.depth.getReversed();else L=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,2,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,4,K),L&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=V,J.setRenderTarget($,5,K),L&&J.autoClear===!1)J.clearDepth();J.render(Q,q),J.setRenderTarget(E,Y,F),J.xr.enabled=N,$.texture.needsPMREMUpdate=!0}}class YK extends W9{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var NK="\\[\\]\\.:\\/",zW=new RegExp("["+NK+"]","g"),EK="[^"+NK+"]",CW="[^"+NK.replace("\\.","")+"]",PW=/((?:WC+[\/:])*)/.source.replace("WC",EK),TW=/(WCOD+)?/.source.replace("WCOD",CW),SW=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",EK),wW=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",EK),jW=new RegExp("^"+PW+TW+SW+wW+"$"),vW=["material","materials","bones","map"];class vU{constructor(J,Q,$){let K=$||MJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class MJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||MJ.parseTrackName(Q),this.node=MJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new MJ(J,Q,$);else return new MJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(zW,"")}static parseTrackName(J){let Q=jW.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(vW.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let U=0;U<Z.length;U++){let H=Z[U];if(H.name===Q||H.uuid===Q)return H;let W=$(H.children);if(W)return W}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=MJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){u0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){d0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){d0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){d0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===X){X=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){d0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){d0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){d0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){d0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let U=J[K];if(U===void 0){let X=Q.nodeName;d0("PropertyBinding: Trying to update property for track: "+X+"."+K+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let W=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){d0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){d0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}W=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=Z}else if(U.fromArray!==void 0&&U.toArray!==void 0)W=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))W=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=K;this.getValue=this.GetterByBindingType[W],this.setValue=this.SetterByBindingTypeAndVersioning[W][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}MJ.Composite=vU;MJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};MJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};MJ.prototype.GetterByBindingType=[MJ.prototype._getValue_direct,MJ.prototype._getValue_array,MJ.prototype._getValue_arrayElement,MJ.prototype._getValue_toArray];MJ.prototype.SetterByBindingTypeAndVersioning=[[MJ.prototype._setValue_direct,MJ.prototype._setValue_direct_setNeedsUpdate,MJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[MJ.prototype._setValue_array,MJ.prototype._setValue_array_setNeedsUpdate,MJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[MJ.prototype._setValue_arrayElement,MJ.prototype._setValue_arrayElement_setNeedsUpdate,MJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[MJ.prototype._setValue_fromArray,MJ.prototype._setValue_fromArray_setNeedsUpdate,MJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tY=new Float32Array(1);var BZ=new GJ;class t7{constructor(J,Q,$=0,K=1/0){this.ray=new b6(J,Q),this.near=$,this.far=K,this.camera=null,this.layers=new v6,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else d0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return BZ.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(BZ),this}intersectObject(J,Q=!0,$=[]){return bQ(J,this,$,Q),$.sort(AZ),$}intersectObjects(J,Q=!0,$=[]){for(let K=0,Z=J.length;K<Z;K++)bQ(J[K],this,$,Q);return $.sort(AZ),$}}function AZ(J,Q){return J.distance-Q.distance}function bQ(J,Q,$,K){let Z=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)Z=!1}if(Z===!0&&K===!0){let U=J.children;for(let H=0,W=U.length;H<W;H++)bQ(U[H],Q,$,!0)}}class yU{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,K){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=K,this}}function OK(J,Q,$,K){let Z=yW(K);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function yW(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)u0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function $H(){let J=null,Q=!1,$=null,K=null;function Z(U,H){K=J.requestAnimationFrame(Z),$(U,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function fW(J){let Q=new WeakMap;function $(W,X){let{array:q,usage:E}=W,Y=q.byteLength,F=J.createBuffer();J.bindBuffer(X,F),J.bufferData(X,q,E),W.onUploadCallback();let N;if(q instanceof Float32Array)N=J.FLOAT;else if(typeof Float16Array<"u"&&q instanceof Float16Array)N=J.HALF_FLOAT;else if(q instanceof Uint16Array)if(W.isFloat16BufferAttribute)N=J.HALF_FLOAT;else N=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)N=J.SHORT;else if(q instanceof Uint32Array)N=J.UNSIGNED_INT;else if(q instanceof Int32Array)N=J.INT;else if(q instanceof Int8Array)N=J.BYTE;else if(q instanceof Uint8Array)N=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)N=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:F,type:N,bytesPerElement:q.BYTES_PER_ELEMENT,version:W.version,size:Y}}function K(W,X,q){let{array:E,updateRanges:Y}=X;if(J.bindBuffer(q,W),Y.length===0)J.bufferSubData(q,0,E);else{Y.sort((N,V)=>N.start-V.start);let F=0;for(let N=1;N<Y.length;N++){let V=Y[F],L=Y[N];if(L.start<=V.start+V.count+1)V.count=Math.max(V.count,L.start+L.count-V.start);else++F,Y[F]=L}Y.length=F+1;for(let N=0,V=Y.length;N<V;N++){let L=Y[N];J.bufferSubData(q,L.start*E.BYTES_PER_ELEMENT,E,L.start,L.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(W){if(W.isInterleavedBufferAttribute)W=W.data;return Q.get(W)}function U(W){if(W.isInterleavedBufferAttribute)W=W.data;let X=Q.get(W);if(X)J.deleteBuffer(X.buffer),Q.delete(W)}function H(W,X){if(W.isInterleavedBufferAttribute)W=W.data;if(W.isGLBufferAttribute){let E=Q.get(W);if(!E||E.version<W.version)Q.set(W,{buffer:W.buffer,type:W.type,bytesPerElement:W.elementSize,version:W.version});return}let q=Q.get(W);if(q===void 0)Q.set(W,$(W,X));else if(q.version<W.version){if(q.size!==W.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(q.buffer,W,X),q.version=W.version}}return{get:Z,remove:U,update:H}}var hW=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bW=`#ifdef USE_ALPHAHASH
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
#endif`,xW=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gW=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pW=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mW=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uW=`#ifdef USE_AOMAP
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
#endif`,dW=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lW=`#ifdef USE_BATCHING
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
#endif`,cW=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nW=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sW=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iW=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oW=`#ifdef USE_IRIDESCENCE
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
#endif`,aW=`#ifdef USE_BUMPMAP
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
#endif`,rW=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tW=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eW=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U5=`#define PI 3.141592653589793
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
} // validated`,H5=`vec3 transformedNormal = objectNormal;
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
#endif`,W5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y5="gl_FragColor = linearToOutputTexel( gl_FragColor );",N5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E5=`#ifdef USE_ENVMAP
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
#endif`,O5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G5=`#ifdef USE_ENVMAP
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
#endif`,D5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V5=`#ifdef USE_ENVMAP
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
#endif`,R5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B5=`#ifdef USE_GRADIENTMAP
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
}`,A5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z5=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C5=`#ifdef USE_ENVMAP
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
#endif`,P5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j5=`PhysicalMaterial material;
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
#endif`,v5=`uniform sampler2D dfgLUT;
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
}`,y5=`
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
#endif`,f5=`#if defined( RE_IndirectDiffuse )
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
#endif`,h5=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b5=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c5=`#if defined( USE_POINTS_UV )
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
#endif`,n5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o5=`#if defined( USE_MORPHCOLORS )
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
#endif`,a5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r5=`#ifdef USE_MORPHTARGETS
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
#endif`,t5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,JX=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,QX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$X=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KX=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ZX=`#ifdef USE_NORMALMAP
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
#endif`,UX=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HX=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,WX=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XX=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qX=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FX=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,YX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EX=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,OX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GX=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DX=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,VX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MX=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LX=`float getShadowMask() {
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
}`,kX=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BX=`#ifdef USE_SKINNING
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
#endif`,AX=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,IX=`#ifdef USE_SKINNING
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
#endif`,_X=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zX=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CX=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PX=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TX=`#ifdef USE_TRANSMISSION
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
#endif`,SX=`#ifdef USE_TRANSMISSION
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
#endif`,wX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yX=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fX=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hX=`uniform sampler2D t2D;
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
}`,bX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xX=`uniform float backgroundBlurriness;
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
}`,gX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pX=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mX=`#include <common>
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
}`,uX=`#if DEPTH_PACKING == 3200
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
}`,dX=`#define DISTANCE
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
}`,lX=`#define DISTANCE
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
}`,cX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sX=`uniform float scale;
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
}`,iX=`uniform vec3 diffuse;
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
}`,oX=`#include <common>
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
}`,aX=`uniform vec3 diffuse;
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
}`,rX=`#define LAMBERT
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
}`,tX=`#define LAMBERT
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
}`,eX=`#define MATCAP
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
}`,Jq=`#define MATCAP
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
}`,Qq=`#define NORMAL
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
}`,$q=`#define NORMAL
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
}`,Kq=`#define PHONG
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
}`,Zq=`#define PHONG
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
}`,Uq=`#define STANDARD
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
}`,Hq=`#define STANDARD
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
}`,Wq=`#define TOON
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
}`,Xq=`#define TOON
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
}`,qq=`uniform float size;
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
}`,Fq=`uniform vec3 diffuse;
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
}`,Yq=`#include <common>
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
}`,Nq=`uniform vec3 color;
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
}`,Eq=`uniform float rotation;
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
}`,Oq=`uniform vec3 diffuse;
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
}`,JJ={alphahash_fragment:hW,alphahash_pars_fragment:bW,alphamap_fragment:xW,alphamap_pars_fragment:gW,alphatest_fragment:pW,alphatest_pars_fragment:mW,aomap_fragment:uW,aomap_pars_fragment:dW,batching_pars_vertex:lW,batching_vertex:cW,begin_vertex:nW,beginnormal_vertex:sW,bsdfs:iW,iridescence_fragment:oW,bumpmap_pars_fragment:aW,clipping_planes_fragment:rW,clipping_planes_pars_fragment:tW,clipping_planes_pars_vertex:eW,clipping_planes_vertex:J5,color_fragment:Q5,color_pars_fragment:$5,color_pars_vertex:K5,color_vertex:Z5,common:U5,defaultnormal_vertex:H5,displacementmap_pars_vertex:W5,displacementmap_vertex:X5,emissivemap_fragment:q5,emissivemap_pars_fragment:F5,colorspace_fragment:Y5,colorspace_pars_fragment:N5,envmap_fragment:E5,envmap_common_pars_fragment:O5,envmap_pars_fragment:G5,envmap_pars_vertex:D5,envmap_physical_pars_fragment:C5,envmap_vertex:V5,fog_vertex:R5,fog_pars_vertex:M5,fog_fragment:L5,fog_pars_fragment:k5,gradientmap_pars_fragment:B5,lightmap_pars_fragment:A5,lights_lambert_fragment:I5,lights_lambert_pars_fragment:_5,lights_pars_begin:z5,lights_toon_fragment:P5,lights_toon_pars_fragment:T5,lights_phong_fragment:S5,lights_phong_pars_fragment:w5,lights_physical_fragment:j5,lights_physical_pars_fragment:v5,lights_fragment_begin:y5,lights_fragment_maps:f5,lights_fragment_end:h5,lightprobes_pars_fragment:b5,logdepthbuf_fragment:x5,logdepthbuf_pars_fragment:g5,logdepthbuf_pars_vertex:p5,logdepthbuf_vertex:m5,map_fragment:u5,map_pars_fragment:d5,map_particle_fragment:l5,map_particle_pars_fragment:c5,metalnessmap_fragment:n5,metalnessmap_pars_fragment:s5,morphinstance_vertex:i5,morphcolor_vertex:o5,morphnormal_vertex:a5,morphtarget_pars_vertex:r5,morphtarget_vertex:t5,normal_fragment_begin:e5,normal_fragment_maps:JX,normal_pars_fragment:QX,normal_pars_vertex:$X,normal_vertex:KX,normalmap_pars_fragment:ZX,clearcoat_normal_fragment_begin:UX,clearcoat_normal_fragment_maps:HX,clearcoat_pars_fragment:WX,iridescence_pars_fragment:XX,opaque_fragment:qX,packing:FX,premultiplied_alpha_fragment:YX,project_vertex:NX,dithering_fragment:EX,dithering_pars_fragment:OX,roughnessmap_fragment:GX,roughnessmap_pars_fragment:DX,shadowmap_pars_fragment:VX,shadowmap_pars_vertex:RX,shadowmap_vertex:MX,shadowmask_pars_fragment:LX,skinbase_vertex:kX,skinning_pars_vertex:BX,skinning_vertex:AX,skinnormal_vertex:IX,specularmap_fragment:_X,specularmap_pars_fragment:zX,tonemapping_fragment:CX,tonemapping_pars_fragment:PX,transmission_fragment:TX,transmission_pars_fragment:SX,uv_pars_fragment:wX,uv_pars_vertex:jX,uv_vertex:vX,worldpos_vertex:yX,background_vert:fX,background_frag:hX,backgroundCube_vert:bX,backgroundCube_frag:xX,cube_vert:gX,cube_frag:pX,depth_vert:mX,depth_frag:uX,distance_vert:dX,distance_frag:lX,equirect_vert:cX,equirect_frag:nX,linedashed_vert:sX,linedashed_frag:iX,meshbasic_vert:oX,meshbasic_frag:aX,meshlambert_vert:rX,meshlambert_frag:tX,meshmatcap_vert:eX,meshmatcap_frag:Jq,meshnormal_vert:Qq,meshnormal_frag:$q,meshphong_vert:Kq,meshphong_frag:Zq,meshphysical_vert:Uq,meshphysical_frag:Hq,meshtoon_vert:Wq,meshtoon_frag:Xq,points_vert:qq,points_frag:Fq,shadow_vert:Yq,shadow_frag:Nq,sprite_vert:Eq,sprite_frag:Oq},B0={common:{diffuse:{value:new k0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new o0}},envmap:{envMap:{value:null},envMapRotation:{value:new o0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new o0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new o0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new o0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new o0},normalScale:{value:new C0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new o0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new o0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new o0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new o0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new k0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new k0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0},uvTransform:{value:new o0}},sprite:{diffuse:{value:new k0(16777215)},opacity:{value:1},center:{value:new C0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}}},h9={basic:{uniforms:K9([B0.common,B0.specularmap,B0.envmap,B0.aomap,B0.lightmap,B0.fog]),vertexShader:JJ.meshbasic_vert,fragmentShader:JJ.meshbasic_frag},lambert:{uniforms:K9([B0.common,B0.specularmap,B0.envmap,B0.aomap,B0.lightmap,B0.emissivemap,B0.bumpmap,B0.normalmap,B0.displacementmap,B0.fog,B0.lights,{emissive:{value:new k0(0)},envMapIntensity:{value:1}}]),vertexShader:JJ.meshlambert_vert,fragmentShader:JJ.meshlambert_frag},phong:{uniforms:K9([B0.common,B0.specularmap,B0.envmap,B0.aomap,B0.lightmap,B0.emissivemap,B0.bumpmap,B0.normalmap,B0.displacementmap,B0.fog,B0.lights,{emissive:{value:new k0(0)},specular:{value:new k0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:JJ.meshphong_vert,fragmentShader:JJ.meshphong_frag},standard:{uniforms:K9([B0.common,B0.envmap,B0.aomap,B0.lightmap,B0.emissivemap,B0.bumpmap,B0.normalmap,B0.displacementmap,B0.roughnessmap,B0.metalnessmap,B0.fog,B0.lights,{emissive:{value:new k0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:JJ.meshphysical_vert,fragmentShader:JJ.meshphysical_frag},toon:{uniforms:K9([B0.common,B0.aomap,B0.lightmap,B0.emissivemap,B0.bumpmap,B0.normalmap,B0.displacementmap,B0.gradientmap,B0.fog,B0.lights,{emissive:{value:new k0(0)}}]),vertexShader:JJ.meshtoon_vert,fragmentShader:JJ.meshtoon_frag},matcap:{uniforms:K9([B0.common,B0.bumpmap,B0.normalmap,B0.displacementmap,B0.fog,{matcap:{value:null}}]),vertexShader:JJ.meshmatcap_vert,fragmentShader:JJ.meshmatcap_frag},points:{uniforms:K9([B0.points,B0.fog]),vertexShader:JJ.points_vert,fragmentShader:JJ.points_frag},dashed:{uniforms:K9([B0.common,B0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:JJ.linedashed_vert,fragmentShader:JJ.linedashed_frag},depth:{uniforms:K9([B0.common,B0.displacementmap]),vertexShader:JJ.depth_vert,fragmentShader:JJ.depth_frag},normal:{uniforms:K9([B0.common,B0.bumpmap,B0.normalmap,B0.displacementmap,{opacity:{value:1}}]),vertexShader:JJ.meshnormal_vert,fragmentShader:JJ.meshnormal_frag},sprite:{uniforms:K9([B0.sprite,B0.fog]),vertexShader:JJ.sprite_vert,fragmentShader:JJ.sprite_frag},background:{uniforms:{uvTransform:{value:new o0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:JJ.background_vert,fragmentShader:JJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new o0}},vertexShader:JJ.backgroundCube_vert,fragmentShader:JJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:JJ.cube_vert,fragmentShader:JJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:JJ.equirect_vert,fragmentShader:JJ.equirect_frag},distance:{uniforms:K9([B0.common,B0.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:JJ.distance_vert,fragmentShader:JJ.distance_frag},shadow:{uniforms:K9([B0.lights,B0.fog,{color:{value:new k0(0)},opacity:{value:1}}]),vertexShader:JJ.shadow_vert,fragmentShader:JJ.shadow_frag}};h9.physical={uniforms:K9([h9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new o0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new o0},clearcoatNormalScale:{value:new C0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new o0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new o0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new o0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new o0},sheen:{value:0},sheenColor:{value:new k0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new o0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new o0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new o0},transmissionSamplerSize:{value:new C0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new o0},attenuationDistance:{value:0},attenuationColor:{value:new k0(0)},specularColor:{value:new k0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new o0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new o0},anisotropyVector:{value:new C0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new o0}}]),vertexShader:JJ.meshphysical_vert,fragmentShader:JJ.meshphysical_frag};var e7={r:0,b:0,g:0},Gq=new GJ,KH=new o0;KH.set(-1,0,0,0,1,0,0,0,1);function Dq(J,Q,$,K,Z,U){let H=new k0(0),W=Z===!0?0:1,X,q,E=null,Y=0,F=null;function N(M){let k=M.isScene===!0?M.background:null;if(k&&k.isTexture){let R=M.backgroundBlurriness>0;k=Q.get(k,R)}return k}function V(M){let k=!1,R=N(M);if(R===null)D(H,W);else if(R&&R.isColor)D(R,1),k=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")$.buffers.color.setClear(0,0,0,1,U);else if(B==="alpha-blend")$.buffers.color.setClear(0,0,0,0,U);if(J.autoClear||k)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function L(M,k){let R=N(k);if(R&&R.isCubeTexture){if(q===void 0)q=new x(new N0(1,1,1),new q9({name:"BackgroundCubeMaterial",uniforms:S8(h9.backgroundCube.uniforms),vertexShader:h9.backgroundCube.vertexShader,fragmentShader:h9.backgroundCube.fragmentShader,side:$9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(B,I,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(q);if(q.material.uniforms.envMap.value=R,q.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(Gq.makeRotationFromEuler(k.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1)q.material.uniforms.backgroundRotation.value.premultiply(KH);if(q.material.toneMapped=XJ.getTransfer(R.colorSpace)!==CJ,E!==R||Y!==R.version||F!==J.toneMapping)q.material.needsUpdate=!0,E=R,Y=R.version,F=J.toneMapping;q.layers.enableAll(),M.unshift(q,q.geometry,q.material,0,0,null)}else if(R&&R.isTexture){if(X===void 0)X=new x(new PJ(2,2),new q9({name:"BackgroundMaterial",uniforms:S8(h9.background.uniforms),vertexShader:h9.background.vertexShader,fragmentShader:h9.background.fragmentShader,side:U8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(X);if(X.material.uniforms.t2D.value=R,X.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,X.material.toneMapped=XJ.getTransfer(R.colorSpace)!==CJ,R.matrixAutoUpdate===!0)R.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(R.matrix),E!==R||Y!==R.version||F!==J.toneMapping)X.material.needsUpdate=!0,E=R,Y=R.version,F=J.toneMapping;X.layers.enableAll(),M.unshift(X,X.geometry,X.material,0,0,null)}}function D(M,k){M.getRGB(e7,r$(J)),$.buffers.color.setClear(e7.r,e7.g,e7.b,k,U)}function G(){if(q!==void 0)q.geometry.dispose(),q.material.dispose(),q=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(M,k=1){H.set(M),W=k,D(H,W)},getClearAlpha:function(){return W},setClearAlpha:function(M){W=M,D(H,W)},render:V,addToRenderList:L,dispose:G}}function Vq(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=F(null),U=Z,H=!1;function W(T,w,p,S,u){let s=!1,h=Y(T,S,p,w);if(U!==h)U=h,q(U.object);if(s=N(T,S,p,u),s)V(T,S,p,u);if(u!==null)Q.update(u,J.ELEMENT_ARRAY_BUFFER);if(s||H){if(H=!1,R(T,w,p,S),u!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(u).buffer)}}function X(){return J.createVertexArray()}function q(T){return J.bindVertexArray(T)}function E(T){return J.deleteVertexArray(T)}function Y(T,w,p,S){let u=S.wireframe===!0,s=K[w.id];if(s===void 0)s={},K[w.id]=s;let h=T.isInstancedMesh===!0?T.id:0,d=s[h];if(d===void 0)d={},s[h]=d;let g=d[p.id];if(g===void 0)g={},d[p.id]=g;let m=g[u];if(m===void 0)m=F(X()),g[u]=m;return m}function F(T){let w=[],p=[],S=[];for(let u=0;u<$;u++)w[u]=0,p[u]=0,S[u]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:p,attributeDivisors:S,object:T,attributes:{},index:null}}function N(T,w,p,S){let u=U.attributes,s=w.attributes,h=0,d=p.getAttributes();for(let g in d)if(d[g].location>=0){let e=u[g],q0=s[g];if(q0===void 0){if(g==="instanceMatrix"&&T.instanceMatrix)q0=T.instanceMatrix;if(g==="instanceColor"&&T.instanceColor)q0=T.instanceColor}if(e===void 0)return!0;if(e.attribute!==q0)return!0;if(q0&&e.data!==q0.data)return!0;h++}if(U.attributesNum!==h)return!0;if(U.index!==S)return!0;return!1}function V(T,w,p,S){let u={},s=w.attributes,h=0,d=p.getAttributes();for(let g in d)if(d[g].location>=0){let e=s[g];if(e===void 0){if(g==="instanceMatrix"&&T.instanceMatrix)e=T.instanceMatrix;if(g==="instanceColor"&&T.instanceColor)e=T.instanceColor}let q0={};if(q0.attribute=e,e&&e.data)q0.data=e.data;u[g]=q0,h++}U.attributes=u,U.attributesNum=h,U.index=S}function L(){let T=U.newAttributes;for(let w=0,p=T.length;w<p;w++)T[w]=0}function D(T){G(T,0)}function G(T,w){let{newAttributes:p,enabledAttributes:S,attributeDivisors:u}=U;if(p[T]=1,S[T]===0)J.enableVertexAttribArray(T),S[T]=1;if(u[T]!==w)J.vertexAttribDivisor(T,w),u[T]=w}function M(){let{newAttributes:T,enabledAttributes:w}=U;for(let p=0,S=w.length;p<S;p++)if(w[p]!==T[p])J.disableVertexAttribArray(p),w[p]=0}function k(T,w,p,S,u,s,h){if(h===!0)J.vertexAttribIPointer(T,w,p,u,s);else J.vertexAttribPointer(T,w,p,S,u,s)}function R(T,w,p,S){L();let u=S.attributes,s=p.getAttributes(),h=w.defaultAttributeValues;for(let d in s){let g=s[d];if(g.location>=0){let m=u[d];if(m===void 0){if(d==="instanceMatrix"&&T.instanceMatrix)m=T.instanceMatrix;if(d==="instanceColor"&&T.instanceColor)m=T.instanceColor}if(m!==void 0){let{normalized:e,itemSize:q0}=m,o=Q.get(m);if(o===void 0)continue;let{buffer:r,type:Z0,bytesPerElement:U0}=o,J0=Z0===J.INT||Z0===J.UNSIGNED_INT||m.gpuType===sQ;if(m.isInterleavedBufferAttribute){let H0=m.data,W0=H0.isInterleavedBuffer===!0?H0.stride:H0.itemSize,V0=m.offset;if(H0.isInstancedInterleavedBuffer||H0.isInstancedBufferAttribute){for(let z0=0;z0<g.locationSize;z0++)G(g.location+z0,H0.meshPerAttribute);if(T.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=H0.meshPerAttribute*H0.count}else for(let z0=0;z0<g.locationSize;z0++)D(g.location+z0);J.bindBuffer(J.ARRAY_BUFFER,r);for(let z0=0;z0<g.locationSize;z0++)k(g.location+z0,q0/g.locationSize,Z0,e,W0*U0,(V0+q0/g.locationSize*z0)*U0,J0)}else{if(m.isInstancedBufferAttribute){for(let H0=0;H0<g.locationSize;H0++)G(g.location+H0,m.meshPerAttribute);if(T.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=m.meshPerAttribute*m.count}else for(let H0=0;H0<g.locationSize;H0++)D(g.location+H0);J.bindBuffer(J.ARRAY_BUFFER,r);for(let H0=0;H0<g.locationSize;H0++)k(g.location+H0,q0/g.locationSize,Z0,e,q0*U0,q0/g.locationSize*H0*U0,J0)}}else if(h!==void 0){let e=h[d];if(e!==void 0)switch(e.length){case 2:J.vertexAttrib2fv(g.location,e);break;case 3:J.vertexAttrib3fv(g.location,e);break;case 4:J.vertexAttrib4fv(g.location,e);break;default:J.vertexAttrib1fv(g.location,e)}}}}M()}function B(){C();for(let T in K){let w=K[T];for(let p in w){let S=w[p];for(let u in S){let s=S[u];for(let h in s)E(s[h].object),delete s[h];delete S[u]}}delete K[T]}}function I(T){if(K[T.id]===void 0)return;let w=K[T.id];for(let p in w){let S=w[p];for(let u in S){let s=S[u];for(let h in s)E(s[h].object),delete s[h];delete S[u]}}delete K[T.id]}function O(T){for(let w in K){let p=K[w];for(let S in p){let u=p[S];if(u[T.id]===void 0)continue;let s=u[T.id];for(let h in s)E(s[h].object),delete s[h];delete u[T.id]}}}function A(T){for(let w in K){let p=K[w],S=T.isInstancedMesh===!0?T.id:0,u=p[S];if(u===void 0)continue;for(let s in u){let h=u[s];for(let d in h)E(h[d].object),delete h[d];delete u[s]}if(delete p[S],Object.keys(p).length===0)delete K[w]}}function C(){if(j(),H=!0,U===Z)return;U=Z,q(U.object)}function j(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:W,reset:C,resetDefaultState:j,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfObject:A,releaseStatesOfProgram:O,initAttributes:L,enableAttribute:D,disableUnusedAttributes:M}}function Rq(J,Q,$){let K;function Z(X){K=X}function U(X,q){J.drawArrays(K,X,q),$.update(q,K,1)}function H(X,q,E){if(E===0)return;J.drawArraysInstanced(K,X,q,E),$.update(q,K,E)}function W(X,q,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,X,0,q,0,E);let F=0;for(let N=0;N<E;N++)F+=q[N];$.update(F,K,1)}this.setMode=Z,this.render=U,this.renderInstances=H,this.renderMultiDraw=W}function Mq(J,Q,$,K){let Z;function U(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let O=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(O){if(O!==s9&&K.convert(O)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function W(O){let A=O===v9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(O!==C9&&O!==n9&&!A&&K.convert(O)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(O){if(O==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";O="mediump"}if(O==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=$.precision!==void 0?$.precision:"highp",E=X(q);if(E!==q)u0("WebGLRenderer:",q,"not supported, using",E,"instead."),q=E;let Y=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),F=$.logarithmicDepthBuffer===!0&&Y===!1;if($.reversedDepthBuffer===!0&&Y===!1)u0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&Y===!0)u0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let N=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),G=J.getParameter(J.MAX_VERTEX_ATTRIBS),M=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),k=J.getParameter(J.MAX_VARYING_VECTORS),R=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),B=J.getParameter(J.MAX_SAMPLES),I=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:W,precision:q,logarithmicDepthBuffer:F,reversedDepthBuffer:Y,maxTextures:N,maxVertexTextures:V,maxTextureSize:L,maxCubemapSize:D,maxAttributes:G,maxVertexUniforms:M,maxVaryings:k,maxFragmentUniforms:R,maxSamples:B,samples:I}}function Lq(J){let Q=this,$=null,K=0,Z=!1,U=!1,H=new V9,W=new o0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(Y,F){let N=Y.length!==0||F||K!==0||Z;return Z=F,K=Y.length,N},this.beginShadows=function(){U=!0,E(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(Y,F){$=E(Y,F,0)},this.setState=function(Y,F,N){let{clippingPlanes:V,clipIntersection:L,clipShadows:D}=Y,G=J.get(Y);if(!Z||V===null||V.length===0||U&&!D)if(U)E(null);else q();else{let M=U?0:K,k=M*4,R=G.clippingState||null;X.value=R,R=E(V,F,k,N);for(let B=0;B!==k;++B)R[B]=$[B];G.clippingState=R,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=M}};function q(){if(X.value!==$)X.value=$,X.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function E(Y,F,N,V){let L=Y!==null?Y.length:0,D=null;if(L!==0){if(D=X.value,V!==!0||D===null){let G=N+L*4,M=F.matrixWorldInverse;if(W.getNormalMatrix(M),D===null||D.length<G)D=new Float32Array(G);for(let k=0,R=N;k!==L;++k,R+=4)H.copy(Y[k]).applyMatrix4(M,W),H.normal.toArray(D,R),D[R+3]=H.constant}X.value=D,X.needsUpdate=!0}return Q.numPlanes=L,Q.numIntersection=0,D}}class $Q extends M9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new p7(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new N0(5,5,5),Z=new q9({name:"CubemapFromEquirect",uniforms:S8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:$9,blending:B8});Z.uniforms.tEquirect.value=Q;let U=new x(K,Z),H=Q.minFilter;if(Q.minFilter===W8)Q.minFilter=R9;return new m6(1,10,this).update(J,U),Q.minFilter=H,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q=!0,$=!0,K=!0){let Z=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,K);J.setRenderTarget(Z)}}var fU=256,kq=3,Bq=20,ZH=256,UH=16,Aq=3,Iq=new y,_q=new k0;class QQ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new m6(1,10,null),this._boxMesh=new x(new N0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,K=100,Z={}){let{size:U=256,position:H=Iq}=Z,W=this._renderer;this._setSize(U);let X=this._allocateTarget(),q=this._getSourceTarget(!0);if(Q>0)q.texture.mipmapsAutoUpdate=!1;let{autoClear:E,autoClearColor:Y,autoClearDepth:F,autoClearStencil:N}=W,V=J.background;if(W.autoClear=!0,W.autoClearColor=!0,W.autoClearDepth=!0,W.autoClearStencil=!0,V===null)J.background=W.getClearColor(_q);let L=new m6($,K,q);if(L.position.copy(H),L.update(W,J),W.autoClear=E,W.autoClearColor=Y,W.autoClearDepth=F,W.autoClearStencil=N,J.background=V,Q>0)q.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=xU(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=bU(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(fU,AU(J))}_fromTexture(J,Q){if(J.mapping===T6||J.mapping===U6)this._setSize(J.image.length===0?fU:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=hU(J,!1,!1),$=Math.log2(J)-kq;for(let K=0;K<=$;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=hU(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let K=this._boxMesh,Z=this._cubeCamera;K.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let U=J.width>>Q;J.viewport.set(0,0,U,U),Z.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===T6||J.mapping===U6){if(this._cubemapMaterial===null)this._cubemapMaterial=xU();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=bU();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=zq(),this._integrationMaterial=Cq();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/UH);for(let U=0;U<=$;U++){let H=QQ.lodToRoughness(U,$);if(U>$-Aq)Z.roughness.value=H,this._renderCube(J,U,this._integrationMaterial);else{let W=H>0?Math.log2(Q)+0.5*Math.log2(6/(ZH*Math.pow(H,4)))+0.5:0;K.roughness.value=H,K.lodBias.value=W,this._renderCube(J,U,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=Pq();let $=this._blurMaterial,K=$.uniforms,Z=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=Z.texture,this._renderCube(J,0,$),K.envMap.value=J.texture,this._renderCube(Z,0,$)}}function hU(J,Q,$){return new $Q(J,{minFilter:W8,generateMipmaps:Q,type:v9,colorSpace:S$,depthBuffer:$})}function c6(J,Q,$){return new q9({name:J,uniforms:Q,vertexShader:JJ.cube_vert,fragmentShader:$,side:$9,blending:B8,depthTest:!1,depthWrite:!1})}function zq(){return c6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ZH}u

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
	`)}function Cq(){return c6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:UH}},`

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
	`)}function Pq(){return c6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bq}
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
	`)}function bU(){return c6("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xU(){return c6("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tq(J){let Q=new WeakMap,$=new WeakMap,K=null;function Z(F,N=!1){if(F===null||F===void 0)return null;if(N)return H(F);return U(F)}function U(F){if(F&&F.isTexture){let N=F.mapping;if(N===A7||N===I7)if(Q.has(F)){let V=Q.get(F).texture;return W(V,F.mapping)}else{let V=F.image;if(V&&V.height>0){let L=new $Q(V.height);return L.fromEquirectangularTexture(J,F),Q.set(F,L),F.addEventListener("dispose",q),W(L.texture,F.mapping)}else return null}}return F}function H(F){if(F&&F.isTexture&&F.isPMREMTexture!==!0){let N=F.mapping,V=N===A7||N===I7,L=N===T6||N===U6;if(V||L){let D=$.get(F),G=D!==void 0?D.texture.pmremVersion:0;if(F.isRenderTargetTexture&&F.pmremVersion!==G){if(K===null)K=new QQ(J);return D=V?K.fromEquirectangular(F,D):K.fromCubemap(F,D),D.texture.pmremVersion=F.pmremVersion,$.set(F,D),D.texture}else if(D!==void 0)return D.texture;else{let M=F.image;if(V&&M&&M.height>0||L&&M&&X(M)){if(K===null)K=new QQ(J);return D=V?K.fromEquirectangular(F):K.fromCubemap(F),D.texture.pmremVersion=F.pmremVersion,$.set(F,D),F.addEventListener("dispose",E),D.texture}else return null}}}return F}function W(F,N){if(N===A7)F.mapping=T6;else if(N===I7)F.mapping=U6;return F}function X(F){let N=0,V=6;for(let L=0;L<V;L++)if(F[L]!==void 0)N++;return N===V}function q(F){let N=F.target;N.removeEventListener("dispose",q);let V=Q.get(N);if(V!==void 0)Q.delete(N),V.dispose()}function E(F){let N=F.target;N.removeEventListener("dispose",E);let V=$.get(N);if(V!==void 0)$.delete(N),V.dispose()}function Y(){if(Q=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:Y}}function Sq(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z=J.getExtension(K);return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)k6("WebGLRenderer: "+K+" extension not supported.");return Z}}}function wq(J,Q,$,K){let Z={},U=new WeakMap,H=new FinalizationRegistry((V)=>delete Z[V]);function W(V){X(V.target)}function X(V){if(V.index!==null)Q.remove(V.index);for(let D in V.attributes)Q.remove(V.attributes[D]);V.removeEventListener("dispose",W),delete Z[V.id],H.unregister(V);let L=U.get(V);if(L)Q.remove(L),U.delete(V);if(K.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;$.memory.geometries--}function q(V,L){if(Z[L.id]!==void 0)return L;return L.addEventListener("dispose",W),Z[L.id]=new WeakRef(L),H.register(L,L.id,L),$.memory.geometries++,L}function E(V){let L=V.attributes;for(let D in L)Q.update(L[D],J.ARRAY_BUFFER)}function Y(V){let L=V.index,D=V.attributes.position,G=0;if(D===void 0)return;let M=L!==null?L.array.length:D.array.length/3-1,R=new(D.count>=65535?h7:f7)(Math.ceil(M/3)*6,1),B=R.array;if(L!==null){let O=L.array;G=L.version;for(let A=0,C=0;A<M;A+=3){let j=O[A+0],T=O[A+1],w=O[A+2];B[C++]=j,B[C++]=T,B[C++]=T,B[C++]=w,B[C++]=w,B[C++]=j}}else{G=D.version;for(let O=0,A=0;O<M;O+=3){let C=O+0,j=O+1,T=O+2;B[A++]=C,B[A++]=j,B[A++]=j,B[A++]=T,B[A++]=T,B[A++]=C}}R.version=G;let I=U.get(V);if(I)Q.remove(I);U.set(V,R)}function F(V){let L=U.get(V);if(L){let D=V.index;if(D!==null){if(L.version<D.version)Y(V)}}else Y(V);return U.get(V)}function N(){for(let V in Z){let L=Z[V].deref();if(L!==void 0)X(L)}}return{get:q,update:E,getWireframeAttribute:F,dispose:N}}function jq(J,Q,$){let K;function Z(Y){K=Y}let U,H;function W(Y){U=Y.type,H=Y.bytesPerElement}function X(Y,F){J.drawElements(K,F,U,Y*H),$.update(F,K,1)}function q(Y,F,N){if(N===0)return;J.drawElementsInstanced(K,F,U,Y*H,N),$.update(F,K,N)}function E(Y,F,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,F,0,U,Y,0,N);let L=0;for(let D=0;D<N;D++)L+=F[D];$.update(L,K,1)}this.setMode=Z,this.setIndex=W,this.render=X,this.renderInstances=q,this.renderMultiDraw=E}function vq(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(U,H,W){switch($.calls++,H){case J.TRIANGLES:$.triangles+=W*(U/3);break;case J.LINES:$.lines+=W*(U/2);break;case J.LINE_STRIP:$.lines+=W*(U-1);break;case J.LINE_LOOP:$.lines+=W*U;break;case J.POINTS:$.points+=W*U;break;default:d0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function yq(J,Q,$){let K=new WeakMap,Z=new bJ;function U(H,W,X){let q=H.morphTargetInfluences,E=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Y=E!==void 0?E.length:0,F=K.get(W);if(F===void 0||F.count!==Y){let C=function(){O.dispose(),K.delete(W),W.removeEventListener("dispose",C)};if(F!==void 0)F.texture.dispose();let N=W.morphAttributes.position!==void 0,V=W.morphAttributes.normal!==void 0,L=W.morphAttributes.color!==void 0,D=W.morphAttributes.position||[],G=W.morphAttributes.normal||[],M=W.morphAttributes.color||[],k=0;if(N===!0)k=1;if(V===!0)k=2;if(L===!0)k=3;let R=W.attributes.position.count*k,B=1;if(R>Q.maxTextureSize)B=Math.ceil(R/Q.maxTextureSize),R=Q.maxTextureSize;let I=new Float32Array(R*B*4*Y),O=new v7(I,R,B,Y);O.type=n9,O.needsUpdate=!0;let A=k*4;for(let j=0;j<Y;j++){let T=D[j],w=G[j],p=M[j],S=R*B*4*j;for(let u=0;u<T.count;u++){let s=u*A;if(N===!0)Z.fromBufferAttribute(T,u),I[S+s+0]=Z.x,I[S+s+1]=Z.y,I[S+s+2]=Z.z,I[S+s+3]=0;if(V===!0)Z.fromBufferAttribute(w,u),I[S+s+4]=Z.x,I[S+s+5]=Z.y,I[S+s+6]=Z.z,I[S+s+7]=0;if(L===!0)Z.fromBufferAttribute(p,u),I[S+s+8]=Z.x,I[S+s+9]=Z.y,I[S+s+10]=Z.z,I[S+s+11]=p.itemSize===4?Z.w:1}}F={count:Y,texture:O,size:new C0(R,B)},K.set(W,F),W.addEventListener("dispose",C)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let N=0;for(let L=0;L<q.length;L++)N+=q[L];let V=W.morphTargetsRelative?1:1-N;X.getUniforms().setValue(J,"morphTargetBaseInfluence",V),X.getUniforms().setValue(J,"morphTargetInfluences",q)}X.getUniforms().setValue(J,"morphTargetsTexture",F.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",F.size)}return{update:U}}function fq(J,Q,$,K,Z){let U=new WeakMap;function H(q){let E=Z.render.frame,Y=q.geometry,F=Q.get(q,Y);if(U.get(F)!==E)Q.update(F),U.set(F,E);if(q.isInstancedMesh){if(q.hasEventListener("dispose",X)===!1)q.addEventListener("dispose",X);if(U.get(q)!==E){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);U.set(q,E)}}if(q.isSkinnedMesh){let N=q.skeleton;if(U.get(N)!==E)N.update(),U.set(N,E)}return F}function W(){U=new WeakMap}function X(q){let E=q.target;if(E.removeEventListener("dispose",X),K.releaseStatesOfObject(E),$.remove(E.instanceMatrix),E.instanceColor!==null)$.remove(E.instanceColor)}return{update:H,dispose:W}}var hq={[mQ]:"LINEAR_TONE_MAPPING",[uQ]:"REINHARD_TONE_MAPPING",[dQ]:"CINEON_TONE_MAPPING",[lQ]:"ACES_FILMIC_TONE_MAPPING",[nQ]:"AGX_TONE_MAPPING",[P6]:"NEUTRAL_TONE_MAPPING",[cQ]:"CUSTOM_TONE_MAPPING"};function bq(J,Q,$,K,Z,U){let H=new M9(Q,$,{type:J,depthBuffer:Z,stencilBuffer:U,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),W=null,X=null,q=null,E=new jJ;E.setAttribute("position",new r0([-1,3,0,-1,-1,0,3,-1,0],3)),E.setAttribute("uv",new r0([0,2,0,0,2,0],2));let Y=new t$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),F=new x(E,Y),N=new a7(-1,1,1,-1,0,1),V=null,L=null,D=!1,G,M=null,k=[],R=!1;this.setSize=function(B,I){if(H.setSize(B,I),W!==null)W.setSize(B,I);if(X!==null)X.setSize(B,I);for(let O=0;O<k.length;O++){let A=k[O];if(A.setSize)A.setSize(B,I)}},this.setEffects=function(B){k=B,R=k.length>0&&k[0].isRenderPass===!0;let{width:I,height:O}=H;if(k.length>0&&W===null)W=new M9(I,O,{type:v9,depthBuffer:!1,stencilBuffer:!1}),X=new M9(I,O,{type:v9,depthBuffer:!1,stencilBuffer:!1});let A=Z===!0&&k.some((C)=>C.needsDepthTexture===!0);if(A!==(H.depthTexture!==null)){if(A===!0&&q===null){if(q=new Y8(I,O),U===!0)q.format=q8,q.type=_8}H.dispose(),H.depthTexture=A?q:null,H.resolveDepthBuffer=A,H.storeMultisampledDepthBuffer=A}for(let C=0;C<k.length;C++){let j=k[C];if(j.setSize)j.setSize(I,O);if(A&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(q)}},this.begin=function(B,I){if(D)return!1;if(B.toneMapping===j9&&k.length===0)return!1;if(M=I,I!==null){let{width:O,height:A}=I;if(H.width!==O||H.height!==A)this.setSize(O,A)}if(R===!1)B.setRenderTarget(H);return G=B.toneMapping,B.toneMapping=j9,!0},this.hasRenderPass=function(){return R},this.end=function(B,I){B.toneMapping=G,D=!0;let O=H,A=W;for(let C=0;C<k.length;C++){let j=k[C];if(j.enabled===!1)continue;if(j.render(B,A,O,I),j.needsSwap!==!1)O=A,A=A===W?X:W}if(V!==B.outputColorSpace||L!==B.toneMapping){if(V=B.outputColorSpace,L=B.toneMapping,Y.defines={},XJ.getTransfer(V)===CJ)Y.defines.SRGB_TRANSFER="";let C=hq[L];if(C)Y.defines[C]="";Y.needsUpdate=!0}Y.uniforms.tDiffuse.value=O.texture,B.setRenderTarget(M),B.render(F,N),M=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){if(H.dispose(),W!==null)W.dispose();if(X!==null)X.dispose();E.dispose(),Y.dispose()}}var HH=new uJ,WH=new Y8(1,1),XH=new m7(1),qH=new v7,FH=new g$,YH=new p7,gU=[],pU=[],mU=new Float32Array(16),uU=new Float32Array(9),dU=new Float32Array(4);function X6(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,U=gU[Z];if(U===void 0)U=new Float32Array(Z),gU[Z]=U;if(Q!==0){K.toArray(U,0);for(let H=1,W=0;H!==Q;++H)W+=$,J[H].toArray(U,W)}return U}function dJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function lJ(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function KQ(J,Q){let $=pU[Q];if($===void 0)$=new Int32Array(Q),pU[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function xq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function gq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(dJ($,Q))return;J.uniform2fv(this.addr,Q),lJ($,Q)}}function pq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(dJ($,Q))return;J.uniform3fv(this.addr,Q),lJ($,Q)}}function mq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(dJ($,Q))return;J.uniform4fv(this.addr,Q),lJ($,Q)}}function uq(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(dJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),lJ($,Q)}else{if(dJ($,K))return;dU.set(K),J.uniformMatrix2fv(this.addr,!1,dU),lJ($,K)}}function dq(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(dJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),lJ($,Q)}else{if(dJ($,K))return;uU.set(K),J.uniformMatrix3fv(this.addr,!1,uU),lJ($,K)}}function lq(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(dJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),lJ($,Q)}else{if(dJ($,K))return;mU.set(K),J.uniformMatrix4fv(this.addr,!1,mU),lJ($,K)}}function cq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function nq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(dJ($,Q))return;J.uniform2iv(this.addr,Q),lJ($,Q)}}function sq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(dJ($,Q))return;J.uniform3iv(this.addr,Q),lJ($,Q)}}function iq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(dJ($,Q))return;J.uniform4iv(this.addr,Q),lJ($,Q)}}function oq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function aq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(dJ($,Q))return;J.uniform2uiv(this.addr,Q),lJ($,Q)}}function rq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(dJ($,Q))return;J.uniform3uiv(this.addr,Q),lJ($,Q)}}function tq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(dJ($,Q))return;J.uniform4uiv(this.addr,Q),lJ($,Q)}}function ZQ(J){if(J.version===0)J.compareFunction=y$,J.needsUpdate=!0;return J}function eq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_2D_SHADOW)U=ZQ(WH);else U=HH;$.setTexture2D(Q||U,Z)}function JF(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||FH,Z)}function QF(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_CUBE_SHADOW)U=ZQ(XH);else U=YH;$.setTextureCube(Q||U,Z)}function $F(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||qH,Z)}function KF(J){switch(J){case 5126:return xq;case 35664:return gq;case 35665:return pq;case 35666:return mq;case 35674:return uq;case 35675:return dq;case 35676:return lq;case 5124:case 35670:return cq;case 35667:case 35671:return nq;case 35668:case 35672:return sq;case 35669:case 35673:return iq;case 5125:return oq;case 36294:return aq;case 36295:return rq;case 36296:return tq;case 35678:case 36198:case 36298:case 36306:case 35682:return eq;case 35679:case 36299:case 36307:return JF;case 35680:case 36300:case 36308:case 36293:return QF;case 36289:case 36303:case 36311:case 36292:return $F}}function ZF(J,Q){J.uniform1fv(this.addr,Q)}function UF(J,Q){let $=X6(Q,this.size,2);J.uniform2fv(this.addr,$)}function HF(J,Q){let $=X6(Q,this.size,3);J.uniform3fv(this.addr,$)}function WF(J,Q){let $=X6(Q,this.size,4);J.uniform4fv(this.addr,$)}function XF(J,Q){let $=X6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function qF(J,Q){let $=X6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function FF(J,Q){let $=X6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function YF(J,Q){J.uniform1iv(this.addr,Q)}function NF(J,Q){J.uniform2iv(this.addr,Q)}function EF(J,Q){J.uniform3iv(this.addr,Q)}function OF(J,Q){J.uniform4iv(this.addr,Q)}function GF(J,Q){J.uniform1uiv(this.addr,Q)}function DF(J,Q){J.uniform2uiv(this.addr,Q)}function VF(J,Q){J.uniform3uiv(this.addr,Q)}function RF(J,Q){J.uniform4uiv(this.addr,Q)}function MF(J,Q,$){let K=this.cache,Z=Q.length,U=KQ($,Z);if(!dJ(K,U))J.uniform1iv(this.addr,U),lJ(K,U);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=ZQ(WH);else H=HH;for(let W=0;W!==Z;++W)$.setTexture2D(Q[W]||H,U[W])}function LF(J,Q,$){let K=this.cache,Z=Q.length,U=KQ($,Z);if(!dJ(K,U))J.uniform1iv(this.addr,U),lJ(K,U);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||FH,U[H])}function kF(J,Q,$){let K=this.cache,Z=Q.length,U=KQ($,Z);if(!dJ(K,U))J.uniform1iv(this.addr,U),lJ(K,U);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=ZQ(XH);else H=YH;for(let W=0;W!==Z;++W)$.setTextureCube(Q[W]||H,U[W])}function BF(J,Q,$){let K=this.cache,Z=Q.length,U=KQ($,Z);if(!dJ(K,U))J.uniform1iv(this.addr,U),lJ(K,U);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||qH,U[H])}function AF(J){switch(J){case 5126:return ZF;case 35664:return UF;case 35665:return HF;case 35666:return WF;case 35674:return XF;case 35675:return qF;case 35676:return FF;case 5124:case 35670:return YF;case 35667:case 35671:return NF;case 35668:case 35672:return EF;case 35669:case 35673:return OF;case 5125:return GF;case 36294:return DF;case 36295:return VF;case 36296:return RF;case 35678:case 36198:case 36298:case 36306:case 35682:return MF;case 35679:case 36299:case 36307:return LF;case 35680:case 36300:case 36308:case 36293:return kF;case 36289:case 36303:case 36311:case 36292:return BF}}class NH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=KF(Q.type)}}class EH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=AF(Q.type)}}class OH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,U=K.length;Z!==U;++Z){let H=K[Z];H.setValue(J,Q[H.id],$)}}}var GK=/(\w+)(\])?(\[|\.)?/g;function lU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function IF(J,Q,$){let K=J.name,Z=K.length;GK.lastIndex=0;while(!0){let U=GK.exec(K),H=GK.lastIndex,W=U[1],X=U[2]==="]",q=U[3];if(X)W=W|0;if(q===void 0||q==="["&&H+2===Z){lU($,q===void 0?new NH(W,J,Q):new EH(W,J,Q));break}else{let Y=$.map[W];if(Y===void 0)Y=new OH(W),lU($,Y);$=Y}}}class l6{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let U=0;U<$;++U){let H=J.getActiveUniform(Q,U),W=J.getUniformLocation(Q,H.name);IF(H,W,this)}let K=[],Z=[];for(let U of this.seq)if(U.type===J.SAMPLER_2D_SHADOW||U.type===J.SAMPLER_CUBE_SHADOW||U.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(U);else Z.push(U);if(K.length>0)this.seq=K.concat(Z)}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,U=Q.length;Z!==U;++Z){let H=Q[Z],W=$[H.id];if(W.needsUpdate!==!1)H.setValue(J,W.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let U=J[K];if(U.id in Q)$.push(U)}return $}}function cU(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var _F=37297,zF=0;function CF(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let H=Z;H<U;H++){let W=H+1;K.push(`${W===Q?">":" "} ${W}: ${$[H]}`)}return K.join(`
`)}var nU=new o0;function PF(J){XJ._getMatrix(nU,XJ.workingColorSpace,J);let Q=`mat3( ${nU.elements.map(($)=>$.toFixed(4))} )`;switch(XJ.getTransfer(J)){case w$:return[Q,"LinearTransferOETF"];case CJ:return[Q,"sRGBTransferOETF"];default:return u0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function sU(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),U=(J.getShaderInfoLog(Q)||"").trim();if(K&&U==="")return"";let H=/ERROR: 0:(\d+)/.exec(U);if(H){let W=parseInt(H[1]);return $.toUpperCase()+`

`+U+`

`+CF(J.getShaderSource(Q),W)}else return U}function TF(J,Q){let $=PF(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SF={[mQ]:"Linear",[uQ]:"Reinhard",[dQ]:"Cineon",[lQ]:"ACESFilmic",[nQ]:"AgX",[P6]:"Neutral",[cQ]:"Custom"};function wF(J,Q){let $=SF[Q];if($===void 0)return u0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var JQ=new y;function jF(){XJ.getLuminanceCoefficients(JQ);let J=JQ.x.toFixed(4),Q=JQ.y.toFixed(4),$=JQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function vF(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(d6).join(`
`)}function yF(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function fF(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let U=J.getActiveAttrib(Q,Z),H=U.name,W=1;if(U.type===J.FLOAT_MAT2)W=2;if(U.type===J.FLOAT_MAT3)W=3;if(U.type===J.FLOAT_MAT4)W=4;$[H]={type:U.type,location:J.getAttribLocation(Q,H),locationSize:W}}return $}function d6(J){return J!==""}function iU(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function oU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var hF=/^[ \t]*#include +<([\w\d./]+)>/gm;function VK(J){return J.replace(hF,bF)}function bF(J,Q){let $=JJ[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return VK($)}var xF=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function aU(J){return J.replace(xF,gF)}function gF(J,Q,$,K){let Z="";for(let U=parseInt(Q);U<parseInt($);U++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return Z}function rU(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var pF={[k8]:"SHADOWMAP_TYPE_PCF",[K6]:"SHADOWMAP_TYPE_VSM"};function mF(J){return pF[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uF={[U6]:"ENVMAP_MODE_REFRACTION"};function dF(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return uF[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lF={[QU]:"ENVMAP_BLENDING_MULTIPLY",[$U]:"ENVMAP_BLENDING_MIX",[KU]:"ENVMAP_BLENDING_ADD"};function cF(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return lF[J.combine]||"ENVMAP_BLENDING_NONE"}function nF(J,Q,$,K){let Z=J.getContext(),U=$.defines,H=$.vertexShader,W=$.fragmentShader,X=mF($),q=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",E=dF($),Y=cF($),F=vF($),N=yF(U),V=Z.createProgram(),L,D,G=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(L=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N].filter(d6).join(`
`),L.length>0)L+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N].filter(d6).join(`
`),D.length>0)D+=`
`}else L=[rU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+E:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(d6).join(`
`),D=[rU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.envMap?"#define "+E:"",$.envMap?"#define "+Y:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==j9?"#define TONE_MAPPING":"",$.toneMapping!==j9?JJ.tonemapping_pars_fragment:"",$.toneMapping!==j9?wF("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",JJ.colorspace_pars_fragment,TF("linearToOutputTexel",$.outputColorSpace),jF(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(d6).join(`
`);if(H=VK(H),H=iU(H,$),H=oU(H,$),W=VK(W),W=iU(W,$),W=oU(W,$),H=aU(H),W=aU(W),$.isRawShaderMaterial!==!0)G=`#version 300 es
`,L=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,D=["#define varying in",$.glslVersion===f$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===f$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let M=G+L+H,k=G+D+W,R=cU(Z,Z.VERTEX_SHADER,M),B=cU(Z,Z.FRAGMENT_SHADER,k);if(Z.attachShader(V,R),Z.attachShader(V,B),$.index0AttributeName!==void 0)Z.bindAttribLocation(V,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(V,0,"position");Z.linkProgram(V);function I(j){if(J.debug.checkShaderErrors){let T=Z.getProgramInfoLog(V)||"",w=Z.getShaderInfoLog(R)||"",p=Z.getShaderInfoLog(B)||"",S=T.trim(),u=w.trim(),s=p.trim(),h=!0,d=!0;if(Z.getProgramParameter(V,Z.LINK_STATUS)===!1)if(h=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,V,R,B);else{let g=sU(Z,R,"vertex"),m=sU(Z,B,"fragment");d0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(V,Z.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+S+`
`+g+`
`+m)}else if(S!=="")u0("WebGLProgram: Program Info Log:",S);else if(u===""||s==="")d=!1;if(d)j.diagnostics={runnable:h,programLog:S,vertexShader:{log:u,prefix:L},fragmentShader:{log:s,prefix:D}}}Z.deleteShader(R),Z.deleteShader(B),O=new l6(Z,V),A=fF(Z,V)}let O;this.getUniforms=function(){if(O===void 0)I(this);return O};let A;this.getAttributes=function(){if(A===void 0)I(this);return A};let C=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=Z.getProgramParameter(V,_F);return C},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=zF++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=R,this.fragmentShader=B,this}var sF=0;class GH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new DH(J),Q.set(J,$);return $}}class DH{constructor(J){this.id=sF++,this.code=J,this.usedTimes=0}}function iF(J){return J===z8||J===S7||J===w7}function oF(J,Q,$,K,Z,U){let H=new v6,W=new GH,X=new Set,q=[],E=new Map,Y=K.logarithmicDepthBuffer,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function N(O){if(X.add(O),O===0)return"uv";return`uv${O}`}function V(O,A,C,j,T,w){let p=j.fog,S=T.geometry,u=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?j.environment:null,s=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,h=Q.get(O.envMap||u,s),d=F[O.type],g=K.precision;if(O.precision!==null){if(g=K.getMaxPrecision(O.precision),g!==O.precision)u0("WebGLProgram.getParameters:",O.precision,"not supported, using",g,"instead.")}let m=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,e=m!==void 0?m.length:0,q0=0;if(S.morphAttributes.position!==void 0)q0=1;if(S.morphAttributes.normal!==void 0)q0=2;if(S.morphAttributes.color!==void 0)q0=3;let o,r,Z0,U0;if(d){let I0=h9[d];o=I0.vertexShader,r=I0.fragmentShader}else{o=O.vertexShader,r=O.fragmentShader;let I0=W.getVertexShaderStage(O),BJ=W.getFragmentShaderStage(O);W.update(O,I0,BJ),Z0=I0.id,U0=BJ.id}let J0=J.getRenderTarget(),H0=J.state.buffers.depth.getReversed(),W0=T.isInstancedMesh===!0,V0=T.isBatchedMesh===!0,z0=!!O.map,l0=!!O.matcap,p0=!!h,i0=p0&&h.isPMREMTexture===!0,c0=!!O.aoMap,$J=!!O.lightMap,FJ=!!O.bumpMap&&O.wireframe===!1,e0=!!O.normalMap,DJ=!!O.displacementMap,IJ=!!O.emissiveMap,TJ=!!O.metalnessMap,fJ=!!O.roughnessMap,b=O.anisotropy>0,YJ=O.clearcoat>0,KJ=O.diffuseRoughness>0,vJ=O.dispersion>0,O0=O.retroreflectivity>0,qJ=O.iridescence>0,m0=O.sheen>0,n0=O.transmission>0,xJ=b&&!!O.anisotropyMap,P=YJ&&!!O.clearcoatMap,_=YJ&&!!O.clearcoatNormalMap,l=YJ&&!!O.clearcoatRoughnessMap,X0=KJ&&!!O.diffuseRoughnessMap,K0=qJ&&!!O.iridescenceMap,E0=qJ&&!!O.iridescenceThicknessMap,D0=m0&&!!O.sheenColorMap,a=m0&&!!O.sheenRoughnessMap,Q0=!!O.specularMap,G0=!!O.specularColorMap,v=!!O.specularIntensityMap,$0=n0&&!!O.transmissionMap,t=n0&&!!O.thicknessMap,Y0=!!O.gradientMap,F0=!!O.alphaMap,R0=O.alphaTest>0,v0=!!O.alphaHash,y0=!!O.extensions,A0=j9;if(O.toneMapped){if(J0===null||J0.isXRRenderTarget===!0)A0=J.toneMapping}let x0=i0?h.isCompressedCubeTexture?h.image[0].mipmaps:h.mipmaps:null,t0={shaderID:d,shaderType:O.type,shaderName:O.name,vertexShader:o,fragmentShader:r,defines:O.defines,customVertexShaderID:Z0,customFragmentShaderID:U0,isRawShaderMaterial:O.isRawShaderMaterial===!0,glslVersion:O.glslVersion,precision:g,batching:V0,batchingColor:V0&&T._colorsTexture!==null,instancing:W0,instancingColor:W0&&T.instanceColor!==null,instancingMorph:W0&&T.morphTexture!==null,outputColorSpace:J0===null?J.outputColorSpace:J0.isXRRenderTarget===!0?J0.texture.colorSpace:XJ.workingColorSpace,alphaToCoverage:!!O.alphaToCoverage,map:z0,matcap:l0,envMap:p0,envMapMode:p0&&h.mapping,envMapPMREM:i0,envMapMaxLod:i0?x0.length-1:null,envMapSize:i0?x0[0].width:null,aoMap:c0,lightMap:$J,bumpMap:FJ,normalMap:e0,displacementMap:DJ,emissiveMap:IJ,normalMapObjectSpace:e0&&O.normalMapType===EU,normalMapTangentSpace:e0&&O.normalMapType===T$,packedNormalMap:e0&&O.normalMapType===T$&&iF(O.normalMap.format),metalnessMap:TJ,roughnessMap:fJ,anisotropy:b,anisotropyMap:xJ,clearcoat:YJ,clearcoatMap:P,clearcoatNormalMap:_,clearcoatRoughnessMap:l,diffuseRoughness:KJ,diffuseRoughnessMap:X0,dispersion:vJ,retroreflection:O0,iridescence:qJ,iridescenceMap:K0,iridescenceThicknessMap:E0,sheen:m0,sheenColorMap:D0,sheenRoughnessMap:a,specularMap:Q0,specularColorMap:G0,specularIntensityMap:v,transmission:n0,transmissionMap:$0,thicknessMap:t,gradientMap:Y0,opaque:O.transparent===!1&&O.blending===H8&&O.alphaToCoverage===!1,alphaMap:F0,alphaTest:R0,alphaHash:v0,combine:O.combine,mapUv:z0&&N(O.map.channel),aoMapUv:c0&&N(O.aoMap.channel),lightMapUv:$J&&N(O.lightMap.channel),bumpMapUv:FJ&&N(O.bumpMap.channel),normalMapUv:e0&&N(O.normalMap.channel),displacementMapUv:DJ&&N(O.displacementMap.channel),emissiveMapUv:IJ&&N(O.emissiveMap.channel),metalnessMapUv:TJ&&N(O.metalnessMap.channel),roughnessMapUv:fJ&&N(O.roughnessMap.channel),anisotropyMapUv:xJ&&N(O.anisotropyMap.channel),clearcoatMapUv:P&&N(O.clearcoatMap.channel),clearcoatNormalMapUv:_&&N(O.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:l&&N(O.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:X0&&N(O.diffuseRoughnessMap.channel),iridescenceMapUv:K0&&N(O.iridescenceMap.channel),iridescenceThicknessMapUv:E0&&N(O.iridescenceThicknessMap.channel),sheenColorMapUv:D0&&N(O.sheenColorMap.channel),sheenRoughnessMapUv:a&&N(O.sheenRoughnessMap.channel),specularMapUv:Q0&&N(O.specularMap.channel),specularColorMapUv:G0&&N(O.specularColorMap.channel),specularIntensityMapUv:v&&N(O.specularIntensityMap.channel),transmissionMapUv:$0&&N(O.transmissionMap.channel),thicknessMapUv:t&&N(O.thicknessMap.channel),alphaMapUv:F0&&N(O.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(e0||b),vertexNormals:!!S.attributes.normal,vertexColors:O.vertexColors,vertexAlphas:O.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!S.attributes.uv&&(z0||F0),fog:!!p,useFog:O.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:O.wireframe===!1&&(O.flatShading===!0||S.attributes.normal===void 0&&e0===!1&&(O.isMeshLambertMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isMeshPhysicalMaterial)),sizeAttenuation:O.sizeAttenuation===!0,logarithmicDepthBuffer:Y,reversedDepthBuffer:H0,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:e,morphTextureStride:q0,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:w.filter((I0)=>I0.texture!==null).length,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:O.dithering,shadowMapEnabled:J.shadowMap.enabled&&C.length>0,shadowMapType:J.shadowMap.type,toneMapping:A0,decodeVideoTexture:z0&&O.map.isVideoTexture===!0&&XJ.getTransfer(O.map.colorSpace)===CJ,decodeVideoTextureEmissive:IJ&&O.emissiveMap.isVideoTexture===!0&&XJ.getTransfer(O.emissiveMap.colorSpace)===CJ,premultipliedAlpha:O.premultipliedAlpha,doubleSided:O.side===zJ,flipSided:O.side===$9,useDepthPacking:O.depthPacking>=0,depthPacking:O.depthPacking||0,index0AttributeName:O.index0AttributeName,extensionClipCullDistance:y0&&O.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(y0&&O.extensions.multiDraw===!0||V0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:O.customProgramCacheKey()};return t0.vertexUv1s=X.has(1),t0.vertexUv2s=X.has(2),t0.vertexUv3s=X.has(3),X.clear(),t0}function L(O){let A=[];if(O.shaderID)A.push(O.shaderID);else A.push(O.customVertexShaderID),A.push(O.customFragmentShaderID);if(O.defines!==void 0)for(let C in O.defines)A.push(C),A.push(O.defines[C]);if(O.isRawShaderMaterial===!1)D(A,O),G(A,O),A.push(J.outputColorSpace);return A.push(O.customProgramCacheKey),A.join()}function D(O,A){O.push(A.precision),O.push(A.outputColorSpace),O.push(A.envMapMode),O.push(A.envMapPMREM),O.push(A.envMapMaxLod),O.push(A.envMapSize),O.push(A.mapUv),O.push(A.alphaMapUv),O.push(A.lightMapUv),O.push(A.aoMapUv),O.push(A.bumpMapUv),O.push(A.normalMapUv),O.push(A.displacementMapUv),O.push(A.emissiveMapUv),O.push(A.metalnessMapUv),O.push(A.roughnessMapUv),O.push(A.anisotropyMapUv),O.push(A.clearcoatMapUv),O.push(A.clearcoatNormalMapUv),O.push(A.clearcoatRoughnessMapUv),O.push(A.diffuseRoughnessMapUv),O.push(A.iridescenceMapUv),O.push(A.iridescenceThicknessMapUv),O.push(A.sheenColorMapUv),O.push(A.sheenRoughnessMapUv),O.push(A.specularMapUv),O.push(A.specularColorMapUv),O.push(A.specularIntensityMapUv),O.push(A.transmissionMapUv),O.push(A.thicknessMapUv),O.push(A.combine),O.push(A.fogExp2),O.push(A.sizeAttenuation),O.push(A.morphTargetsCount),O.push(A.numSunLights),O.push(A.numDirLights),O.push(A.numPointLights),O.push(A.numSpotLights),O.push(A.numSpotLightMaps),O.push(A.numHemiLights),O.push(A.numRectAreaLights),O.push(A.numSunLightShadows),O.push(A.numDirLightShadows),O.push(A.numPointLightShadows),O.push(A.numSpotLightShadows),O.push(A.numSpotLightShadowsWithMaps),O.push(A.numLightProbes),O.push(A.numLightProbeGrids),O.push(A.shadowMapType),O.push(A.toneMapping),O.push(A.numClippingPlanes),O.push(A.numClipIntersection),O.push(A.depthPacking)}function G(O,A){if(H.disableAll(),A.instancing)H.enable(0);if(A.instancingColor)H.enable(1);if(A.instancingMorph)H.enable(2);if(A.matcap)H.enable(3);if(A.envMap)H.enable(4);if(A.normalMapObjectSpace)H.enable(5);if(A.normalMapTangentSpace)H.enable(6);if(A.clearcoat)H.enable(7);if(A.iridescence)H.enable(8);if(A.alphaTest)H.enable(9);if(A.vertexColors)H.enable(10);if(A.vertexAlphas)H.enable(11);if(A.vertexUv1s)H.enable(12);if(A.vertexUv2s)H.enable(13);if(A.vertexUv3s)H.enable(14);if(A.vertexTangents)H.enable(15);if(A.anisotropy)H.enable(16);if(A.alphaHash)H.enable(17);if(A.batching)H.enable(18);if(A.dispersion)H.enable(19);if(A.retroreflection)H.enable(24);if(A.diffuseRoughness)H.enable(25);if(A.batchingColor)H.enable(20);if(A.gradientMap)H.enable(21);if(A.packedNormalMap)H.enable(22);if(A.vertexNormals)H.enable(23);if(O.push(H.mask),H.disableAll(),A.fog)H.enable(0);if(A.useFog)H.enable(1);if(A.flatShading)H.enable(2);if(A.logarithmicDepthBuffer)H.enable(3);if(A.reversedDepthBuffer)H.enable(4);if(A.skinning)H.enable(5);if(A.morphTargets)H.enable(6);if(A.morphNormals)H.enable(7);if(A.morphColors)H.enable(8);if(A.premultipliedAlpha)H.enable(9);if(A.shadowMapEnabled)H.enable(10);if(A.doubleSided)H.enable(11);if(A.flipSided)H.enable(12);if(A.useDepthPacking)H.enable(13);if(A.dithering)H.enable(14);if(A.transmission)H.enable(15);if(A.sheen)H.enable(16);if(A.opaque)H.enable(17);if(A.pointsUvs)H.enable(18);if(A.decodeVideoTexture)H.enable(19);if(A.decodeVideoTextureEmissive)H.enable(20);if(A.alphaToCoverage)H.enable(21);if(A.numLightProbeGrids>0)H.enable(22);if(A.hasPositionAttribute)H.enable(23);O.push(H.mask)}function M(O){let A=F[O.type],C;if(A){let j=h9[A];C=PU.clone(j.uniforms)}else C=O.uniforms;return C}function k(O,A){let C=E.get(A);if(C!==void 0)++C.usedTimes;else C=new nF(J,A,O,Z),q.push(C),E.set(A,C);return C}function R(O){if(--O.usedTimes===0){let A=q.indexOf(O);q[A]=q[q.length-1],q.pop(),E.delete(O.cacheKey),O.destroy()}}function B(O){W.remove(O)}function I(){W.dispose()}return{getParameters:V,getProgramCacheKey:L,getUniforms:M,acquireProgram:k,releaseProgram:R,releaseShaderCache:B,programs:q,dispose:I}}function aF(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let W=J.get(H);if(W===void 0)W={},J.set(H,W);return W}function K(H){J.delete(H)}function Z(H,W,X){J.get(H)[W]=X}function U(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:U}}function rF(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function tU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function eU(){let J=[],Q=0,$=[],K=[],Z=[];function U(){Q=0,$.length=0,K.length=0,Z.length=0}function H(F){let N=0;if(F.isInstancedMesh)N+=2;if(F.isSkinnedMesh)N+=1;return N}function W(F,N,V,L,D,G){let M=J[Q];if(M===void 0)M={id:F.id,object:F,geometry:N,material:V,materialVariant:H(F),groupOrder:L,renderOrder:F.renderOrder,z:D,group:G},J[Q]=M;else M.id=F.id,M.object=F,M.geometry=N,M.material=V,M.materialVariant=H(F),M.groupOrder=L,M.renderOrder=F.renderOrder,M.z=D,M.group=G;return Q++,M}function X(F,N,V,L,D,G,M){if(M.reversedDepth===!0)D=-D;let k=W(F,N,V,L,D,G);if(V.transmission>0)K.push(k);else if(V.transparent===!0)Z.push(k);else $.push(k)}function q(F,N,V,L,D,G){let M=W(F,N,V,L,D,G);if(V.transmission>0)K.unshift(M);else if(V.transparent===!0)Z.unshift(M);else $.unshift(M)}function E(F,N){if($.length>1)$.sort(F||rF);if(K.length>1)K.sort(N||tU);if(Z.length>1)Z.sort(N||tU)}function Y(){for(let F=Q,N=J.length;F<N;F++){let V=J[F];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:U,push:X,unshift:q,finish:Y,sort:E}}function tF(){let J=new WeakMap;function Q(K,Z){let U=J.get(K),H;if(U===void 0)H=new eU,J.set(K,[H]);else if(Z>=U.length)H=new eU,U.push(H);else H=U[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function eF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new y,color:new k0};break;case"SpotLight":$={position:new y,direction:new y,color:new k0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new y,color:new k0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new y,skyColor:new k0,groundColor:new k0};break;case"RectAreaLight":$={color:new k0,position:new y,halfWidth:new y,halfHeight:new y};break}return J[Q.id]=$,$}}}function JY(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var QY=0;function $Y(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function KY(J){let Q=new eF,$=JY(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)K.probe.push(new y);let Z=new y,U=new GJ,H=new GJ;function W(q){let E=0,Y=0,F=0;for(let w=0;w<9;w++)K.probe[w].set(0,0,0);let N=0,V=0,L=0,D=0,G=0,M=0,k=0,R=0,B=0,I=0,O=0,A=0,C=0,j=0;q.sort($Y);for(let w=0,p=q.length;w<p;w++){let S=q[w],u=S.color,s=S.intensity,h=S.distance,d=null;if(S.shadow&&S.shadow.map)if(S.shadow.map.texture.format===z8)d=S.shadow.map.texture;else d=S.shadow.map.depthTexture||S.shadow.map.texture;if(S.isAmbientLight)E+=u.r*s,Y+=u.g*s,F+=u.b*s;else if(S.isLightProbe){for(let g=0;g<9;g++)K.probe[g].addScaledVector(S.sh.coefficients[g],s);j++}else if(S.isSunLight){let g=Q.get(S);if(g.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let m=S.shadow,e=$.get(S);e.shadowIntensity=m.intensity,e.shadowBias=m.bias,e.shadowNormalBias=m.normalBias,e.shadowRadius=m.radius,e.shadowMapSize.copy(m.mapSize).multiply(m.getFrameExtents()),K.sunShadow[V]=e,K.sunShadowMap[V]=d;let q0=m.getViewportCount();for(let o=0;o<q0;o++)K.sunShadowMatrix[L+o]=m.getMatrix(o),K.sunShadowCascade[L+o]=m._cascadeData[o];L+=q0,V++}K.sun[N]=g,N++}else if(S.isDirectionalLight){let g=Q.get(S);if(g.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let m=S.shadow,e=$.get(S);e.shadowIntensity=m.intensity,e.shadowBias=m.bias,e.shadowNormalBias=m.normalBias,e.shadowRadius=m.radius,e.shadowMapSize=m.mapSize,K.directionalShadow[D]=e,K.directionalShadowMap[D]=d,K.directionalShadowMatrix[D]=S.shadow.matrix,B++}K.directional[D]=g,D++}else if(S.isSpotLight){let g=Q.get(S);g.position.setFromMatrixPosition(S.matrixWorld),g.color.copy(u).multiplyScalar(s),g.distance=h,g.coneCos=Math.cos(S.angle),g.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),g.decay=S.decay,K.spot[M]=g;let m=S.shadow;if(S.map){if(K.spotLightMap[A]=S.map,A++,m.updateMatrices(S),S.castShadow)C++}if(K.spotLightMatrix[M]=m.matrix,S.castShadow){let e=$.get(S);e.shadowIntensity=m.intensity,e.shadowBias=m.bias,e.shadowNormalBias=m.normalBias,e.shadowRadius=m.radius,e.shadowMapSize=m.mapSize,K.spotShadow[M]=e,K.spotShadowMap[M]=d,O++}M++}else if(S.isRectAreaLight){let g=Q.get(S);g.color.copy(u).multiplyScalar(s),g.halfWidth.set(S.width*0.5,0,0),g.halfHeight.set(0,S.height*0.5,0),K.rectArea[k]=g,k++}else if(S.isPointLight){let g=Q.get(S);if(g.color.copy(S.color).multiplyScalar(S.intensity),g.distance=S.distance,g.decay=S.decay,S.castShadow){let m=S.shadow,e=$.get(S);e.shadowIntensity=m.intensity,e.shadowBias=m.bias,e.shadowNormalBias=m.normalBias,e.shadowRadius=m.radius,e.shadowMapSize=m.mapSize,e.shadowCameraNear=m.camera.near,e.shadowCameraFar=m.camera.far,K.pointShadow[G]=e,K.pointShadowMap[G]=d,K.pointShadowMatrix[G]=S.shadow.matrix,I++}K.point[G]=g,G++}else if(S.isHemisphereLight){let g=Q.get(S);g.skyColor.copy(S.color).multiplyScalar(s),g.groundColor.copy(S.groundColor).multiplyScalar(s),K.hemi[R]=g,R++}}if(k>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=B0.LTC_FLOAT_1,K.rectAreaLTC2=B0.LTC_FLOAT_2;else K.rectAreaLTC1=B0.LTC_HALF_1,K.rectAreaLTC2=B0.LTC_HALF_2;K.ambient[0]=E,K.ambient[1]=Y,K.ambient[2]=F;let T=K.hash;if(T.sunLength!==N||T.directionalLength!==D||T.pointLength!==G||T.spotLength!==M||T.rectAreaLength!==k||T.hemiLength!==R||T.numSunShadows!==V||T.numDirectionalShadows!==B||T.numPointShadows!==I||T.numSpotShadows!==O||T.numSpotMaps!==A||T.numLightProbes!==j)K.sun.length=N,K.directional.length=D,K.spot.length=M,K.rectArea.length=k,K.point.length=G,K.hemi.length=R,K.sunShadow.length=V,K.sunShadowMap.length=V,K.sunShadowMatrix.length=L,K.sunShadowCascade.length=L,K.directionalShadow.length=B,K.directionalShadowMap.length=B,K.directionalShadowMatrix.length=B,K.pointShadow.length=I,K.pointShadowMap.length=I,K.pointShadowMatrix.length=I,K.spotShadow.length=O,K.spotShadowMap.length=O,K.spotLightMatrix.length=O+A-C,K.spotLightMap.length=A,K.numSpotLightShadowsWithMaps=C,K.numLightProbes=j,T.sunLength=N,T.directionalLength=D,T.pointLength=G,T.spotLength=M,T.rectAreaLength=k,T.hemiLength=R,T.numSunShadows=V,T.numDirectionalShadows=B,T.numPointShadows=I,T.numSpotShadows=O,T.numSpotMaps=A,T.numLightProbes=j,K.version=QY++}function X(q,E){let Y=0,F=0,N=0,V=0,L=0,D=0,G=E.matrixWorldInverse;for(let M=0,k=q.length;M<k;M++){let R=q[M];if(R.isSunLight){let B=K.sun[Y];B.direction.setFromMatrixPosition(R.matrixWorld),B.direction.transformDirection(G),Y++}else if(R.isDirectionalLight){let B=K.directional[F];B.direction.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(R.target.matrixWorld),B.direction.sub(Z),B.direction.transformDirection(G),F++}else if(R.isSpotLight){let B=K.spot[V];B.position.setFromMatrixPosition(R.matrixWorld),B.position.applyMatrix4(G),B.direction.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(R.target.matrixWorld),B.direction.sub(Z),B.direction.transformDirection(G),V++}else if(R.isRectAreaLight){let B=K.rectArea[L];B.position.setFromMatrixPosition(R.matrixWorld),B.position.applyMatrix4(G),H.identity(),U.copy(R.matrixWorld),U.premultiply(G),H.extractRotation(U),B.halfWidth.set(R.width*0.5,0,0),B.halfHeight.set(0,R.height*0.5,0),B.halfWidth.applyMatrix4(H),B.halfHeight.applyMatrix4(H),L++}else if(R.isPointLight){let B=K.point[N];B.position.setFromMatrixPosition(R.matrixWorld),B.position.applyMatrix4(G),N++}else if(R.isHemisphereLight){let B=K.hemi[D];B.direction.setFromMatrixPosition(R.matrixWorld),B.direction.transformDirection(G),D++}}}return{setup:W,setupView:X,state:K}}function JH(J){let Q=new KY(J),$=[],K=[],Z=[];function U(Y){E.camera=Y,$.length=0,K.length=0,Z.length=0}function H(Y){if(Y.isLightProbeGrid)Z.push(Y);else $.push(Y)}function W(Y){K.push(Y)}function X(){Q.setup($),Z.sort((Y,F)=>Y.priority-F.priority||Y.id-F.id)}function q(Y){Q.setupView($,Y)}let E={lightsArray:$,shadowsArray:K,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:U,state:E,setupLights:X,setupLightsView:q,pushLight:H,pushShadow:W}}function ZY(J){let Q=new WeakMap;function $(Z,U=0){let H=Q.get(Z),W;if(H===void 0)W=new JH(J),Q.set(Z,[W]);else if(U>=H.length)W=new JH(J),H.push(W);else W=H[U];return W}function K(){Q=new WeakMap}return{get:$,dispose:K}}var UY=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HY=`uniform sampler2D shadow_pass;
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
}`,WY=[new y(1,0,0),new y(-1,0,0),new y(0,1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1)],XY=[new y(0,-1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1),new y(0,-1,0),new y(0,-1,0)],QH=new GJ,u6=new y,DK=new y;function qY(J,Q,$){let K=new L8,Z=new C0,U=new C0,H=new bJ,W=new e$,X=new JK,q={},E=$.maxTextureSize,Y={[U8]:$9,[$9]:U8,[zJ]:zJ},F=new q9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new C0},radius:{value:4}},vertexShader:UY,fragmentShader:HY}),N=F.clone();N.defines.HORIZONTAL_PASS=1;let V=new jJ;V.setAttribute("position",new wJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let L=new x(V,F),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=k8;let G=this.type;this.render=function(I,O,A){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(I.length===0)return;if(this.type===CZ)u0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=k8;let C=J.getRenderTarget(),j=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),w=J.state;if(w.setBlending(B8),w.buffers.depth.getReversed()===!0)w.buffers.color.setClear(0,0,0,0);else w.buffers.color.setClear(1,1,1,1);w.buffers.depth.setTest(!0),w.setScissorTest(!1);let p=G!==this.type;if(p)O.traverse(function(S){if(S.material)if(Array.isArray(S.material))S.material.forEach((u)=>u.needsUpdate=!0);else S.material.needsUpdate=!0});for(let S=0,u=I.length;S<u;S++){let s=I[S],h=s.shadow;if(h===void 0){u0("WebGLShadowMap:",s,"has no shadow.");continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;Z.copy(h.mapSize);let d=h.getFrameExtents();if(Z.multiply(d),U.copy(h.mapSize),Z.x>E||Z.y>E){if(Z.x>E)U.x=Math.floor(E/d.x),Z.x=U.x*d.x,h.mapSize.x=U.x;if(Z.y>E)U.y=Math.floor(E/d.y),Z.y=U.y*d.y,h.mapSize.y=U.y}let g=J.state.buffers.depth.getReversed();if(h.camera._reversedDepth=g,h.map===null||p===!0){if(h.map!==null){if(h.map.depthTexture!==null)h.map.depthTexture.dispose(),h.map.depthTexture=null;h.map.dispose()}if(this.type===K6){if(s.isPointLight){u0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}h.map=new M9(Z.x,Z.y,{format:z8,type:v9,minFilter:R9,magFilter:R9,generateMipmaps:!1}),h.map.texture.name=s.name+".shadowMap",h.map.depthTexture=new Y8(Z.x,Z.y,n9),h.map.depthTexture.name=s.name+".shadowMapDepth",h.map.depthTexture.format=H6,h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=s0,h.map.depthTexture.magFilter=s0}else{if(s.isPointLight)h.map=new $Q(Z.x),h.map.depthTexture=new m7(Z.x,X8);else h.map=new M9(Z.x,Z.y),h.map.depthTexture=new Y8(Z.x,Z.y,X8);if(h.map.depthTexture.name=s.name+".shadowMap",h.map.depthTexture.format=H6,this.type===k8)h.map.depthTexture.compareFunction=g?v$:j$,h.map.depthTexture.minFilter=R9,h.map.depthTexture.magFilter=R9;else h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=s0,h.map.depthTexture.magFilter=s0}h.camera.updateProjectionMatrix()}if(h.map.isWebGLCubeRenderTarget!==!0&&(h.map.width!==Z.x||h.map.height!==Z.y))h.map.setSize(Z.x,Z.y);let m=h.map.isWebGLCubeRenderTarget?6:h.getViewportCount();if(s.isPointLight!==!0)h.updateMatrices(s,A);let e=(h.camera.layers.mask&4294967294)!==0?h.camera.layers:A.layers;for(let q0=0;q0<m;q0++){let o=h.getCamera(q0);if(s.isPointLight){let{camera:r,matrix:Z0}=h,U0=s.distance||r.far;if(U0!==r.far)r.far=U0,r.updateProjectionMatrix();u6.setFromMatrixPosition(s.matrixWorld),r.position.copy(u6),DK.copy(r.position),DK.add(WY[q0]),r.up.copy(XY[q0]),r.lookAt(DK),r.updateMatrixWorld(),Z0.makeTranslation(-u6.x,-u6.y,-u6.z),QH.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),h._frustum.setFromProjectionMatrix(QH,r.coordinateSystem,r.reversedDepth)}if(h.map.isWebGLCubeRenderTarget)J.setRenderTarget(h.map,q0),J.clear();else{if(q0===0)J.setRenderTarget(h.map),J.clear();let r=h.getViewport(q0);H.set(U.x*r.x,U.y*r.y,U.x*r.z,U.y*r.w),w.viewport(H)}K=h.getFrustum(q0),R(O,A,o,s,e,this.type)}if(h.isPointLightShadow!==!0&&this.type===K6)M(h,A);h.needsUpdate=!1}G=this.type,D.needsUpdate=!1,J.setRenderTarget(C,j,T)};function M(I,O){let A=Q.update(L);if(F.defines.VSM_SAMPLES!==I.blurSamples)F.defines.VSM_SAMPLES=I.blurSamples,N.defines.VSM_SAMPLES=I.blurSamples,F.needsUpdate=!0,N.needsUpdate=!0;if(I.mapPass===null)I.mapPass=new M9(Z.x,Z.y,{format:z8,type:v9});else if(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)I.mapPass.setSize(I.map.width,I.map.height);F.uniforms.shadow_pass.value=I.map.depthTexture,F.uniforms.resolution.value.set(I.map.width,I.map.height),F.uniforms.radius.value=I.radius,J.setRenderTarget(I.mapPass),J.clear(),J.renderBufferDirect(O,null,A,F,L,null),N.uniforms.shadow_pass.value=I.mapPass.texture,N.uniforms.resolution.value.set(I.map.width,I.map.height),N.uniforms.radius.value=I.radius,J.setRenderTarget(I.map),J.clear(),J.renderBufferDirect(O,null,A,N,L,null)}function k(I,O,A,C){let j=null,T=A.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(T!==void 0)j=T;else if(j=A.isPointLight===!0?X:W,J.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let w=j.uuid,p=O.uuid,S=q[w];if(S===void 0)S={},q[w]=S;let u=S[p];if(u===void 0)u=j.clone(),S[p]=u,O.addEventListener("dispose",B);j=u}if(j.visible=O.visible,j.wireframe=O.wireframe,C===K6)j.side=O.shadowSide!==null?O.shadowSide:O.side;else j.side=O.shadowSide!==null?O.shadowSide:Y[O.side];if(j.alphaMap=O.alphaMap,j.alphaTest=O.alphaToCoverage===!0?0.5:O.alphaTest,j.map=O.map,j.clipShadows=O.clipShadows,j.clippingPlanes=O.clippingPlanes,j.clipIntersection=O.clipIntersection,j.displacementMap=O.displacementMap,j.displacementScale=O.displacementScale,j.displacementBias=O.displacementBias,j.wireframeLinewidth=O.wireframeLinewidth,j.linewidth=O.linewidth,A.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let w=J.properties.get(j);w.light=A}return j}function R(I,O,A,C,j,T){if(I.visible===!1)return;if(I.layers.test(j)&&(I.isMesh||I.isLine||I.isPoints)){if((I.castShadow||I.receiveShadow&&T===K6)&&(!I.frustumCulled||I.intersectsFrustum(K))){I.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,I.matrixWorld);let S=Q.update(I),u=I.material;if(Array.isArray(u)){let s=S.groups;for(let h=0,d=s.length;h<d;h++){let g=s[h],m=u[g.materialIndex];if(m&&m.visible){let e=k(I,m,C,T);I.onBeforeShadow(J,I,O,A,S,e,g),J.renderBufferDirect(A,null,S,e,I,g),I.onAfterShadow(J,I,O,A,S,e,g)}}}else if(u.visible){let s=k(I,u,C,T);I.onBeforeShadow(J,I,O,A,S,s,null),J.renderBufferDirect(A,null,S,s,I,null),I.onAfterShadow(J,I,O,A,S,s,null)}}}let p=I.children;for(let S=0,u=p.length;S<u;S++)R(p[S],O,A,C,j,T)}function B(I){I.target.removeEventListener("dispose",B);for(let A in q){let C=q[A],j=I.target.uuid;if(j in C)C[j].dispose(),delete C[j]}}}function FY(J,Q){function $(){let v=!1,$0=new bJ,t=null,Y0=new bJ(0,0,0,0);return{setMask:function(F0){if(t!==F0&&!v)J.colorMask(F0,F0,F0,F0),t=F0},setLocked:function(F0){v=F0},setClear:function(F0,R0,v0,y0,A0){if(A0===!0)F0*=y0,R0*=y0,v0*=y0;if($0.set(F0,R0,v0,y0),Y0.equals($0)===!1)J.clearColor(F0,R0,v0,y0),Y0.copy($0)},reset:function(){v=!1,t=null,Y0.set(-1,0,0,0)}}}function K(){let v=!1,$0=!1,t=null,Y0=null,F0=null;return{setReversed:function(R0){if($0!==R0){let v0=Q.get("EXT_clip_control");if(R0)v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.ZERO_TO_ONE_EXT);else v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.NEGATIVE_ONE_TO_ONE_EXT);$0=R0;let y0=F0;F0=null,this.setClear(y0)}},getReversed:function(){return $0},setTest:function(R0){if(R0)H0(J.DEPTH_TEST);else W0(J.DEPTH_TEST)},setMask:function(R0){if(t!==R0&&!v)J.depthMask(R0),t=R0},setFunc:function(R0){if($0)R0=BU[R0];if(Y0!==R0){switch(R0){case iZ:J.depthFunc(J.NEVER);break;case oZ:J.depthFunc(J.ALWAYS);break;case aZ:J.depthFunc(J.LESS);break;case C6:J.depthFunc(J.LEQUAL);break;case rZ:J.depthFunc(J.EQUAL);break;case tZ:J.depthFunc(J.GEQUAL);break;case eZ:J.depthFunc(J.GREATER);break;case JU:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}Y0=R0}},setLocked:function(R0){v=R0},setClear:function(R0){if(F0!==R0){if(F0=R0,$0)R0=1-R0;J.clearDepth(R0)}},reset:function(){v=!1,t=null,Y0=null,F0=null,$0=!1}}}function Z(){let v=!1,$0=null,t=null,Y0=null,F0=null,R0=null,v0=null,y0=null,A0=null;return{setTest:function(x0){if(!v)if(x0)H0(J.STENCIL_TEST);else W0(J.STENCIL_TEST)},setMask:function(x0){if($0!==x0&&!v)J.stencilMask(x0),$0=x0},setFunc:function(x0,t0,I0){if(t!==x0||Y0!==t0||F0!==I0)J.stencilFunc(x0,t0,I0),t=x0,Y0=t0,F0=I0},setOp:function(x0,t0,I0){if(R0!==x0||v0!==t0||y0!==I0)J.stencilOp(x0,t0,I0),R0=x0,v0=t0,y0=I0},setLocked:function(x0){v=x0},setClear:function(x0){if(A0!==x0)J.clearStencil(x0),A0=x0},reset:function(){v=!1,$0=null,t=null,Y0=null,F0=null,R0=null,v0=null,y0=null,A0=null}}}let U=new $,H=new K,W=new Z,X={},q=new WeakMap,E={},Y={},F={},N=new WeakMap,V=[],L=null,D=!1,G=null,M=null,k=null,R=null,B=null,I=null,O=null,A=new k0(0,0,0),C=0,j=!1,T=null,w=null,p=null,S=null,u=null,s=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),h=!1,d=0,g=J.getParameter(J.VERSION);if(g.indexOf("WebGL")!==-1)d=parseFloat(/^WebGL (\d)/.exec(g)[1]),h=d>=1;else if(g.indexOf("OpenGL ES")!==-1)d=parseFloat(/^OpenGL ES (\d)/.exec(g)[1]),h=d>=2;let m=null,e={},q0=J.getParameter(J.SCISSOR_BOX),o=J.getParameter(J.VIEWPORT),r=new bJ().fromArray(q0),Z0=new bJ().fromArray(o);function U0(v,$0,t,Y0){let F0=new Uint8Array(4),R0=J.createTexture();J.bindTexture(v,R0),J.texParameteri(v,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(v,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let v0=0;v0<t;v0++)if(v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texImage3D($0,0,J.RGBA,1,1,Y0,0,J.RGBA,J.UNSIGNED_BYTE,F0);else J.texImage2D($0+v0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,F0);return R0}let J0={};J0[J.TEXTURE_2D]=U0(J.TEXTURE_2D,J.TEXTURE_2D,1),J0[J.TEXTURE_CUBE_MAP]=U0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),J0[J.TEXTURE_2D_ARRAY]=U0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),J0[J.TEXTURE_3D]=U0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),H.setClear(1),W.setClear(0),H0(J.DEPTH_TEST),H.setFunc(C6),FJ(!1),e0(xQ),H0(J.CULL_FACE),c0(B8);function H0(v){if(E[v]!==!0)J.enable(v),E[v]=!0}function W0(v){if(E[v]!==!1)J.disable(v),E[v]=!1}function V0(v,$0){if(F[v]!==$0){if(J.bindFramebuffer(v,$0),F[v]=$0,v===J.DRAW_FRAMEBUFFER)F[J.FRAMEBUFFER]=$0;if(v===J.FRAMEBUFFER)F[J.DRAW_FRAMEBUFFER]=$0;return!0}return!1}function z0(v,$0){let t=V,Y0=!1;if(v){if(t=N.get($0),t===void 0)t=[],N.set($0,t);let F0=v.textures;if(t.length!==F0.length||t[0]!==J.COLOR_ATTACHMENT0){for(let R0=0,v0=F0.length;R0<v0;R0++)t[R0]=J.COLOR_ATTACHMENT0+R0;t.length=F0.length,Y0=!0}}else if(t[0]!==J.BACK)t[0]=J.BACK,Y0=!0;if(Y0)J.drawBuffers(t)}function l0(v){if(L!==v)return J.useProgram(v),L=v,!0;return!1}let p0={[Z6]:J.FUNC_ADD,[TZ]:J.FUNC_SUBTRACT,[SZ]:J.FUNC_REVERSE_SUBTRACT};p0[wZ]=J.MIN,p0[jZ]=J.MAX;let i0={[vZ]:J.ZERO,[yZ]:J.ONE,[fZ]:J.SRC_COLOR,[bZ]:J.SRC_ALPHA,[dZ]:J.SRC_ALPHA_SATURATE,[mZ]:J.DST_COLOR,[gZ]:J.DST_ALPHA,[hZ]:J.ONE_MINUS_SRC_COLOR,[xZ]:J.ONE_MINUS_SRC_ALPHA,[uZ]:J.ONE_MINUS_DST_COLOR,[pZ]:J.ONE_MINUS_DST_ALPHA,[lZ]:J.CONSTANT_COLOR,[cZ]:J.ONE_MINUS_CONSTANT_COLOR,[nZ]:J.CONSTANT_ALPHA,[sZ]:J.ONE_MINUS_CONSTANT_ALPHA};function c0(v,$0,t,Y0,F0,R0,v0,y0,A0,x0){if(v===B8){if(D===!0)W0(J.BLEND),D=!1;return}if(D===!1)H0(J.BLEND),D=!0;if(v!==PZ){if(v!==G||x0!==j){if(M!==Z6||B!==Z6)J.blendEquation(J.FUNC_ADD),M=Z6,B=Z6;if(x0)switch(v){case H8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case X9:J.blendFunc(J.ONE,J.ONE);break;case gQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case pQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:d0("WebGLState: Invalid blending: ",v);break}else switch(v){case H8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case X9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case gQ:d0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pQ:d0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:d0("WebGLState: Invalid blending: ",v);break}k=null,R=null,I=null,O=null,A.set(0,0,0),C=0,G=v,j=x0}return}if(F0=F0||$0,R0=R0||t,v0=v0||Y0,$0!==M||F0!==B)J.blendEquationSeparate(p0[$0],p0[F0]),M=$0,B=F0;if(t!==k||Y0!==R||R0!==I||v0!==O)J.blendFuncSeparate(i0[t],i0[Y0],i0[R0],i0[v0]),k=t,R=Y0,I=R0,O=v0;if(y0.equals(A)===!1||A0!==C)J.blendColor(y0.r,y0.g,y0.b,A0),A.copy(y0),C=A0;G=v,j=!1}function $J(v,$0){v.side===zJ?W0(J.CULL_FACE):H0(J.CULL_FACE);let t=v.side===$9;if($0)t=!t;FJ(t),v.blending===H8&&v.transparent===!1?c0(B8):c0(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),H.setFunc(v.depthFunc),H.setTest(v.depthTest),H.setMask(v.depthWrite),U.setMask(v.colorWrite);let Y0=v.stencilWrite;if(W.setTest(Y0),Y0)W.setMask(v.stencilWriteMask),W.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),W.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass);IJ(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?H0(J.SAMPLE_ALPHA_TO_COVERAGE):W0(J.SAMPLE_ALPHA_TO_COVERAGE)}function FJ(v){if(T!==v){if(v)J.frontFace(J.CW);else J.frontFace(J.CCW);T=v}}function e0(v){if(v!==_Z){if(H0(J.CULL_FACE),v!==w)if(v===xQ)J.cullFace(J.BACK);else if(v===zZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else W0(J.CULL_FACE);w=v}function DJ(v){if(v!==p){if(h)J.lineWidth(v);p=v}}function IJ(v,$0,t){if(v){if(H0(J.POLYGON_OFFSET_FILL),S!==$0||u!==t){if(S=$0,u=t,H.getReversed())$0=-$0,t=-t;J.polygonOffset($0,t)}}else W0(J.POLYGON_OFFSET_FILL)}function TJ(v){if(v)H0(J.SCISSOR_TEST);else W0(J.SCISSOR_TEST)}function fJ(v){if(v===void 0)v=J.TEXTURE0+s-1;if(m!==v)J.activeTexture(v),m=v}function b(v,$0,t){if(t===void 0)if(m===null)t=J.TEXTURE0+s-1;else t=m;let Y0=e[t];if(Y0===void 0)Y0={type:void 0,texture:void 0},e[t]=Y0;if(Y0.type!==v||Y0.texture!==$0){if(m!==t)J.activeTexture(t),m=t;J.bindTexture(v,$0||J0[v]),Y0.type=v,Y0.texture=$0}}function YJ(){let v=e[m];if(v!==void 0&&v.type!==void 0)J.bindTexture(v.type,null),v.type=void 0,v.texture=void 0}function KJ(){try{J.compressedTexImage2D(...arguments)}catch(v){d0("WebGLState:",v)}}function vJ(){try{J.compressedTexImage3D(...arguments)}catch(v){d0("WebGLState:",v)}}function O0(){try{J.texSubImage2D(...arguments)}catch(v){d0("WebGLState:",v)}}function qJ(){try{J.texSubImage3D(...arguments)}catch(v){d0("WebGLState:",v)}}function m0(){try{J.compressedTexSubImage2D(...arguments)}catch(v){d0("WebGLState:",v)}}function n0(){try{J.compressedTexSubImage3D(...arguments)}catch(v){d0("WebGLState:",v)}}function xJ(){try{J.texStorage2D(...arguments)}catch(v){d0("WebGLState:",v)}}function P(){try{J.texStorage3D(...arguments)}catch(v){d0("WebGLState:",v)}}function _(){try{J.texImage2D(...arguments)}catch(v){d0("WebGLState:",v)}}function l(){try{J.texImage3D(...arguments)}catch(v){d0("WebGLState:",v)}}function X0(v){if(Y[v]!==void 0)return Y[v];else return J.getParameter(v)}function K0(v,$0){if(Y[v]!==$0)J.pixelStorei(v,$0),Y[v]=$0}function E0(v){if(r.equals(v)===!1)J.scissor(v.x,v.y,v.z,v.w),r.copy(v)}function D0(v){if(Z0.equals(v)===!1)J.viewport(v.x,v.y,v.z,v.w),Z0.copy(v)}function a(v,$0){let t=q.get($0);if(t===void 0)t=new WeakMap,q.set($0,t);let Y0=t.get(v);if(Y0===void 0)Y0=J.getUniformBlockIndex($0,v.name),J.uniformBlockBinding($0,Y0,Y0),t.set(v,Y0)}function Q0(v,$0,t){let F0=q.get($0).get(v);if(X[F0]!==t)J.bindBufferBase(J.UNIFORM_BUFFER,F0,t),X[F0]=t}function G0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),E={},Y={},m=null,e={},F={},X={},N=new WeakMap,V=[],L=null,D=!1,G=null,M=null,k=null,R=null,B=null,I=null,O=null,A=new k0(0,0,0),C=0,j=!1,T=null,w=null,p=null,S=null,u=null,r.set(0,0,J.canvas.width,J.canvas.height),Z0.set(0,0,J.canvas.width,J.canvas.height),U.reset(),H.reset(),W.reset()}return{buffers:{color:U,depth:H,stencil:W},enable:H0,disable:W0,bindFramebuffer:V0,drawBuffers:z0,useProgram:l0,setBlending:c0,setMaterial:$J,setFlipSided:FJ,setCullFace:e0,setLineWidth:DJ,setPolygonOffset:IJ,setScissorTest:TJ,activeTexture:fJ,bindTexture:b,unbindTexture:YJ,compressedTexImage2D:KJ,compressedTexImage3D:vJ,texImage2D:_,texImage3D:l,pixelStorei:K0,getParameter:X0,updateUBOMapping:a,uniformBlockBinding:Q0,texStorage2D:xJ,texStorage3D:P,texSubImage2D:O0,texSubImage3D:qJ,compressedTexSubImage2D:m0,compressedTexSubImage3D:n0,scissor:E0,viewport:D0,reset:G0}}function YY(J,Q,$,K,Z,U,H){let W=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new C0,E=new WeakMap,Y=new Set,F,N=new WeakMap,V=new Set,L=new FinalizationRegistry((P)=>V.delete(P)),D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function G(P,_){return D?new OffscreenCanvas(P,_):I6("canvas")}function M(P,_,l){let X0=1,K0=xJ(P);if(K0.width>l||K0.height>l)X0=l/Math.max(K0.width,K0.height);if(X0<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let E0=Math.floor(X0*K0.width),D0=Math.floor(X0*K0.height);if(F===void 0)F=G(E0,D0);let a=_?G(E0,D0):F;return a.width=E0,a.height=D0,a.getContext("2d").drawImage(P,0,0,E0,D0),u0("WebGLRenderer: Texture has been resized from ("+K0.width+"x"+K0.height+") to ("+E0+"x"+D0+")."),a}else{if("data"in P)u0("WebGLRenderer: Image in DataTexture is too big ("+K0.width+"x"+K0.height+").");return P}return P}function k(P){return P.generateMipmaps}function R(P){J.generateMipmap(P)}function B(P){if(P.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function I(P,_,l,X0,K0,E0=!1){if(P!==null){if(J[P]!==void 0)return J[P];u0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let D0;if(X0){if(D0=Q.get("EXT_texture_norm16"),!D0)u0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let a=_;if(_===J.RED){if(l===J.FLOAT)a=J.R32F;if(l===J.HALF_FLOAT)a=J.R16F;if(l===J.UNSIGNED_BYTE)a=J.R8;if(l===J.UNSIGNED_SHORT&&D0)a=D0.R16_EXT;if(l===J.SHORT&&D0)a=D0.R16_SNORM_EXT}if(_===J.RED_INTEGER){if(l===J.UNSIGNED_BYTE)a=J.R8UI;if(l===J.UNSIGNED_SHORT)a=J.R16UI;if(l===J.UNSIGNED_INT)a=J.R32UI;if(l===J.BYTE)a=J.R8I;if(l===J.SHORT)a=J.R16I;if(l===J.INT)a=J.R32I}if(_===J.RG){if(l===J.FLOAT)a=J.RG32F;if(l===J.HALF_FLOAT)a=J.RG16F;if(l===J.UNSIGNED_BYTE)a=J.RG8;if(l===J.UNSIGNED_SHORT&&D0)a=D0.RG16_EXT;if(l===J.SHORT&&D0)a=D0.RG16_SNORM_EXT}if(_===J.RG_INTEGER){if(l===J.UNSIGNED_BYTE)a=J.RG8UI;if(l===J.UNSIGNED_SHORT)a=J.RG16UI;if(l===J.UNSIGNED_INT)a=J.RG32UI;if(l===J.BYTE)a=J.RG8I;if(l===J.SHORT)a=J.RG16I;if(l===J.INT)a=J.RG32I}if(_===J.RGB_INTEGER){if(l===J.UNSIGNED_BYTE)a=J.RGB8UI;if(l===J.UNSIGNED_SHORT)a=J.RGB16UI;if(l===J.UNSIGNED_INT)a=J.RGB32UI;if(l===J.BYTE)a=J.RGB8I;if(l===J.SHORT)a=J.RGB16I;if(l===J.INT)a=J.RGB32I}if(_===J.RGBA_INTEGER){if(l===J.UNSIGNED_BYTE)a=J.RGBA8UI;if(l===J.UNSIGNED_SHORT)a=J.RGBA16UI;if(l===J.UNSIGNED_INT)a=J.RGBA32UI;if(l===J.BYTE)a=J.RGBA8I;if(l===J.SHORT)a=J.RGBA16I;if(l===J.INT)a=J.RGBA32I}if(_===J.RGB){if(l===J.UNSIGNED_SHORT&&D0)a=D0.RGB16_EXT;if(l===J.SHORT&&D0)a=D0.RGB16_SNORM_EXT;if(l===J.UNSIGNED_INT_5_9_9_9_REV)a=J.RGB9_E5;if(l===J.UNSIGNED_INT_10F_11F_11F_REV)a=J.R11F_G11F_B10F}if(_===J.RGBA){let Q0=E0?w$:XJ.getTransfer(K0);if(l===J.FLOAT)a=J.RGBA32F;if(l===J.HALF_FLOAT)a=J.RGBA16F;if(l===J.UNSIGNED_BYTE)a=Q0===CJ?J.SRGB8_ALPHA8:J.RGBA8;if(l===J.UNSIGNED_SHORT&&D0)a=D0.RGBA16_EXT;if(l===J.SHORT&&D0)a=D0.RGBA16_SNORM_EXT;if(l===J.UNSIGNED_SHORT_4_4_4_4)a=J.RGBA4;if(l===J.UNSIGNED_SHORT_5_5_5_1)a=J.RGB5_A1}if(a===J.R16F||a===J.R32F||a===J.RG16F||a===J.RG32F||a===J.RGBA16F||a===J.RGBA32F)Q.get("EXT_color_buffer_float");return a}function O(P,_){let l;if(P){if(_===null||_===X8||_===_8)l=J.DEPTH24_STENCIL8;else if(_===n9)l=J.DEPTH32F_STENCIL8;else if(_===w6)l=J.DEPTH24_STENCIL8,u0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===X8||_===_8)l=J.DEPTH_COMPONENT24;else if(_===n9)l=J.DEPTH_COMPONENT32F;else if(_===w6)l=J.DEPTH_COMPONENT16;return l}function A(P,_){if(k(P)===!0||P.isFramebufferTexture&&P.minFilter!==s0&&P.minFilter!==R9)return Math.log2(Math.max(_.width,_.height))+1;else if(P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return _.mipmaps.length;else return 1}function C(P){let _=new WeakRef(P);K.get(P).__ref=_,V.add(_),L.register(P,_,_)}function j(P){let _=K.get(P).__ref;if(_===void 0)return;V.delete(_),L.unregister(_)}function T(P){p(P.target)}function w(P){S(P.target)}function p(P){if(P.removeEventListener("dispose",T),j(P),s(P),P.isVideoTexture)E.delete(P);if(P.isHTMLTexture)Y.delete(P)}function S(P){P.removeEventListener("dispose",w),j(P),d(P)}function u(){for(let P of V){let _=P.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)S(_);else p(_)}V.clear(),Y.clear()}function s(P){let _=K.get(P);if(_.__webglInit===void 0)return;let l=P.source,X0=N.get(l);if(X0){let K0=X0[_.__cacheKey];if(K0.usedTimes--,K0.usedTimes===0)h(P);if(Object.keys(X0).length===0)N.delete(l)}K.remove(P)}function h(P){let _=K.get(P);J.deleteTexture(_.__webglTexture);let l=P.source,X0=N.get(l);delete X0[_.__cacheKey],H.memory.textures--}function d(P){let _=K.get(P);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let l=P.depthTexture;if(l&&l.renderTarget===P)p(l);if(P.isWebGLCubeRenderTarget)for(let K0=0;K0<6;K0++){if(Array.isArray(_.__webglFramebuffer[K0]))for(let E0=0;E0<_.__webglFramebuffer[K0].length;E0++)J.deleteFramebuffer(_.__webglFramebuffer[K0][E0]);else J.deleteFramebuffer(_.__webglFramebuffer[K0]);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer[K0])}else{if(Array.isArray(_.__webglFramebuffer))for(let K0=0;K0<_.__webglFramebuffer.length;K0++)J.deleteFramebuffer(_.__webglFramebuffer[K0]);else J.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)J.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let K0=0;K0<_.__webglColorRenderbuffer.length;K0++)if(_.__webglColorRenderbuffer[K0])J.deleteRenderbuffer(_.__webglColorRenderbuffer[K0])}if(_.__webglDepthRenderbuffer)J.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let X0=P.textures;for(let K0=0,E0=X0.length;K0<E0;K0++){let D0=K.get(X0[K0]);if(D0.__webglTexture)J.deleteTexture(D0.__webglTexture),H.memory.textures--;K.remove(X0[K0])}K.remove(P)}let g=0;function m(){g=0}function e(){return g}function q0(P){g=P}function o(){let P=g;if(P>=Z.maxTextures)u0("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+Z.maxTextures);return g+=1,P}function r(P){let _=[];return _.push(P.wrapS),_.push(P.wrapT),_.push(P.wrapR||0),_.push(P.magFilter),_.push(P.minFilter),_.push(P.anisotropy),_.push(P.internalFormat),_.push(P.format),_.push(P.type),_.push(P.generateMipmaps),_.push(P.mipmapsAutoUpdate),_.push(P.premultiplyAlpha),_.push(P.flipY),_.push(P.unpackAlignment),_.push(P.colorSpace),_.join()}function Z0(P,_){let l=K.get(P);if(P.isVideoTexture)m0(P);if(P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&l.__version!==P.version){let X0=P.image;if(X0===null)u0("WebGLRenderer: Texture marked for update but no image data found.");else if(X0.complete===!1)u0("WebGLRenderer: Texture marked for update but image is incomplete");else{$J(l,P,_);return}}else if(P.isExternalTexture)l.__webglTexture=P.sourceTexture?P.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,l.__webglTexture,J.TEXTURE0+_)}function U0(P,_){let l=K.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&l.__version!==P.version){$J(l,P,_);return}else if(P.isExternalTexture)l.__webglTexture=P.sourceTexture?P.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,l.__webglTexture,J.TEXTURE0+_)}function J0(P,_){let l=K.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&l.__version!==P.version){$J(l,P,_);return}$.bindTexture(J.TEXTURE_3D,l.__webglTexture,J.TEXTURE0+_)}function H0(P,_){let l=K.get(P);if(P.version>0&&l.__version!==P.version){FJ(l,P,_);return}$.bindTexture(J.TEXTURE_CUBE_MAP,l.__webglTexture,J.TEXTURE0+_)}let W0={[A8]:J.REPEAT,[I8]:J.CLAMP_TO_EDGE,[ZU]:J.MIRRORED_REPEAT},V0={[s0]:J.NEAREST,[UU]:J.NEAREST_MIPMAP_NEAREST,[S6]:J.NEAREST_MIPMAP_LINEAR,[R9]:J.LINEAR,[_7]:J.LINEAR_MIPMAP_NEAREST,[W8]:J.LINEAR_MIPMAP_LINEAR},z0={[OU]:J.NEVER,[y$]:J.ALWAYS,[GU]:J.LESS,[j$]:J.LEQUAL,[DU]:J.EQUAL,[v$]:J.GEQUAL,[VU]:J.GREATER,[RU]:J.NOTEQUAL};function l0(P,_){if(_.type===n9&&Q.has("OES_texture_float_linear")===!1&&(_.magFilter===R9||_.magFilter===_7||_.magFilter===S6||_.magFilter===W8||_.minFilter===R9||_.minFilter===_7||_.minFilter===S6||_.minFilter===W8))u0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(P,J.TEXTURE_WRAP_S,W0[_.wrapS]),J.texParameteri(P,J.TEXTURE_WRAP_T,W0[_.wrapT]),P===J.TEXTURE_3D||P===J.TEXTURE_2D_ARRAY)J.texParameteri(P,J.TEXTURE_WRAP_R,W0[_.wrapR]);if(J.texParameteri(P,J.TEXTURE_MAG_FILTER,V0[_.magFilter]),J.texParameteri(P,J.TEXTURE_MIN_FILTER,V0[_.minFilter]),_.compareFunction)J.texParameteri(P,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(P,J.TEXTURE_COMPARE_FUNC,z0[_.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===s0)return;if(_.minFilter!==S6&&_.minFilter!==W8)return;if(_.type===n9&&Q.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||K.get(_).__currentAnisotropy){let l=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(P,l.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,Z.getMaxAnisotropy())),K.get(_).__currentAnisotropy=_.anisotropy}}}function p0(P,_){let l=!1;if(P.__webglInit===void 0)P.__webglInit=!0,_.addEventListener("dispose",T),C(_);let X0=_.source,K0=N.get(X0);if(K0===void 0)K0={},N.set(X0,K0);let E0=r(_);if(E0!==P.__cacheKey){if(K0[E0]===void 0)K0[E0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,l=!0;K0[E0].usedTimes++;let D0=K0[P.__cacheKey];if(D0!==void 0){if(K0[P.__cacheKey].usedTimes--,D0.usedTimes===0)h(_)}P.__cacheKey=E0,P.__webglTexture=K0[E0].texture}return l}function i0(P,_,l){return Math.floor(Math.floor(P/l)/_)}function c0(P,_,l,X0){let E0=P.updateRanges;if(E0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,_.width,_.height,l,X0,_.data);else{E0.sort((v,$0)=>v.start-$0.start);let D0=0;for(let v=1;v<E0.length;v++){let $0=E0[D0],t=E0[v],Y0=$0.start+$0.count,F0=i0(t.start,_.width,4),R0=i0($0.start,_.width,4);if(t.start<=Y0+1&&F0===R0&&i0(t.start+t.count-1,_.width,4)===F0)$0.count=Math.max($0.count,t.start+t.count-$0.start);else++D0,E0[D0]=t}E0.length=D0+1;let a=$.getParameter(J.UNPACK_ROW_LENGTH),Q0=$.getParameter(J.UNPACK_SKIP_PIXELS),G0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,_.width);for(let v=0,$0=E0.length;v<$0;v++){let t=E0[v],Y0=Math.floor(t.start/4),F0=Math.ceil(t.count/4),R0=Y0%_.width,v0=Math.floor(Y0/_.width),y0=F0,A0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,R0),$.pixelStorei(J.UNPACK_SKIP_ROWS,v0),$.texSubImage2D(J.TEXTURE_2D,0,R0,v0,y0,1,l,X0,_.data)}P.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,a),$.pixelStorei(J.UNPACK_SKIP_PIXELS,Q0),$.pixelStorei(J.UNPACK_SKIP_ROWS,G0)}}function $J(P,_,l){let X0=J.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)X0=J.TEXTURE_2D_ARRAY;if(_.isData3DTexture)X0=J.TEXTURE_3D;let K0=p0(P,_),E0=_.source;$.bindTexture(X0,P.__webglTexture,J.TEXTURE0+l);let D0=K.get(E0);if(E0.version!==D0.__version||K0===!0){if($.activeTexture(J.TEXTURE0+l),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let A0=XJ.getPrimaries(XJ.workingColorSpace),x0=_.colorSpace===C8?null:XJ.getPrimaries(_.colorSpace),t0=_.colorSpace===C8||A0===x0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,t0)}$.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment);let Q0=M(_.image,!1,Z.maxTextureSize);Q0=n0(_,Q0);let G0=U.convert(_.format,_.colorSpace),v=U.convert(_.type),$0=I(_.internalFormat,G0,v,_.normalized,_.colorSpace,_.isVideoTexture);l0(X0,_);let t,Y0=_.mipmaps,F0=_.isVideoTexture!==!0,R0=D0.__version===void 0||K0===!0,v0=E0.dataReady,y0=A(_,Q0);if(_.isDepthTexture){if($0=O(_.format===q8,_.type),R0)if(F0)$.texStorage2D(J.TEXTURE_2D,1,$0,Q0.width,Q0.height);else $.texImage2D(J.TEXTURE_2D,0,$0,Q0.width,Q0.height,0,G0,v,null)}else if(_.isDataTexture)if(Y0.length>0){if(F0&&R0)$.texStorage2D(J.TEXTURE_2D,y0,$0,Y0[0].width,Y0[0].height);for(let A0=0,x0=Y0.length;A0<x0;A0++)if(t=Y0[A0],F0){if(v0)$.texSubImage2D(J.TEXTURE_2D,A0,0,0,t.width,t.height,G0,v,t.data)}else $.texImage2D(J.TEXTURE_2D,A0,$0,t.width,t.height,0,G0,v,t.data);_.generateMipmaps=!1}else if(F0){if(R0)$.texStorage2D(J.TEXTURE_2D,y0,$0,Q0.width,Q0.height);if(v0)c0(_,Q0,G0,v)}else $.texImage2D(J.TEXTURE_2D,0,$0,Q0.width,Q0.height,0,G0,v,Q0.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(F0&&R0)$.texStorage3D(J.TEXTURE_2D_ARRAY,y0,$0,Y0[0].width,Y0[0].height,Q0.depth);for(let A0=0,x0=Y0.length;A0<x0;A0++)if(t=Y0[A0],_.format!==s9)if(G0!==null)if(F0){if(v0)if(_.layerUpdates.size>0){let t0=OK(t.width,t.height,_.format,_.type);for(let I0 of _.layerUpdates){let BJ=t.data.subarray(I0*t0/t.data.BYTES_PER_ELEMENT,(I0+1)*t0/t.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,A0,0,0,I0,t.width,t.height,1,G0,BJ)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,A0,0,0,0,t.width,t.height,Q0.depth,G0,t.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,A0,$0,t.width,t.height,Q0.depth,0,t.data,0,0);else u0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(F0){if(v0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,A0,0,0,0,t.width,t.height,Q0.depth,G0,v,t.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,A0,$0,t.width,t.height,Q0.depth,0,G0,v,t.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(F0&&R0)$.texStorage2D(J.TEXTURE_2D,y0,$0,Y0[0].width,Y0[0].height);for(let A0=0,x0=Y0.length;A0<x0;A0++)if(t=Y0[A0],_.format!==s9)if(G0!==null)if(F0){if(v0)$.compressedTexSubImage2D(J.TEXTURE_2D,A0,0,0,t.width,t.height,G0,t.data)}else $.compressedTexImage2D(J.TEXTURE_2D,A0,$0,t.width,t.height,0,t.data);else u0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(F0){if(v0)$.texSubImage2D(J.TEXTURE_2D,A0,0,0,t.width,t.height,G0,v,t.data)}else $.texImage2D(J.TEXTURE_2D,A0,$0,t.width,t.height,0,G0,v,t.data)}else if(_.isDataArrayTexture)if(F0){if(R0)$.texStorage3D(J.TEXTURE_2D_ARRAY,y0,$0,Q0.width,Q0.height,Q0.depth);if(v0)if(_.layerUpdates.size>0){let A0=OK(Q0.width,Q0.height,_.format,_.type);for(let x0 of _.layerUpdates){let t0=Q0.data.subarray(x0*A0/Q0.data.BYTES_PER_ELEMENT,(x0+1)*A0/Q0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,x0,Q0.width,Q0.height,1,G0,v,t0)}_.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,Q0.width,Q0.height,Q0.depth,G0,v,Q0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,$0,Q0.width,Q0.height,Q0.depth,0,G0,v,Q0.data);else if(_.isData3DTexture)if(F0){if(R0)$.texStorage3D(J.TEXTURE_3D,y0,$0,Q0.width,Q0.height,Q0.depth);if(v0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,Q0.width,Q0.height,Q0.depth,G0,v,Q0.data)}else $.texImage3D(J.TEXTURE_3D,0,$0,Q0.width,Q0.height,Q0.depth,0,G0,v,Q0.data);else if(_.isFramebufferTexture){if(R0)if(F0)$.texStorage2D(J.TEXTURE_2D,y0,$0,Q0.width,Q0.height);else{let{width:A0,height:x0}=Q0;for(let t0=0;t0<y0;t0++)$.texImage2D(J.TEXTURE_2D,t0,$0,A0,x0,0,G0,v,null),A0>>=1,x0>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in J){let A0=J.canvas;if(!A0.hasAttribute("layoutsubtree"))A0.setAttribute("layoutsubtree","true");if(Q0.parentNode!==A0){A0.appendChild(Q0),Y.add(_),A0.onpaint=(x0)=>{let t0=x0.changedElements;for(let I0 of Y)if(t0.includes(I0.image))I0.needsUpdate=!0},A0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,Q0);else{let{RGBA:t0,RGBA:I0,UNSIGNED_BYTE:BJ}=J;J.texElementImage2D(J.TEXTURE_2D,0,t0,I0,BJ,Q0)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(Y0.length>0){if(F0&&R0){let A0=xJ(Y0[0]);$.texStorage2D(J.TEXTURE_2D,y0,$0,A0.width,A0.height)}for(let A0=0,x0=Y0.length;A0<x0;A0++)if(t=Y0[A0],F0){if(v0)$.texSubImage2D(J.TEXTURE_2D,A0,0,0,G0,v,t)}else $.texImage2D(J.TEXTURE_2D,A0,$0,G0,v,t);_.generateMipmaps=!1}else if(F0){if(R0){let A0=xJ(Q0);$.texStorage2D(J.TEXTURE_2D,y0,$0,A0.width,A0.height)}if(v0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,G0,v,Q0)}else $.texImage2D(J.TEXTURE_2D,0,$0,G0,v,Q0);if(k(_)&&_.mipmapsAutoUpdate===!0)R(X0);if(D0.__version=E0.version,_.onUpdate)_.onUpdate(_)}P.__version=_.version}function FJ(P,_,l){if(_.image.length!==6)return;let X0=p0(P,_),K0=_.source;$.bindTexture(J.TEXTURE_CUBE_MAP,P.__webglTexture,J.TEXTURE0+l);let E0=K.get(K0);if(K0.version!==E0.__version||X0===!0){$.activeTexture(J.TEXTURE0+l);let D0=XJ.getPrimaries(XJ.workingColorSpace),a=_.colorSpace===C8?null:XJ.getPrimaries(_.colorSpace),Q0=_.colorSpace===C8||D0===a?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q0);let G0=_.isCompressedTexture||_.image[0].isCompressedTexture,v=_.image[0]&&_.image[0].isDataTexture,$0=[];for(let I0=0;I0<6;I0++){if(!G0&&!v)$0[I0]=M(_.image[I0],!0,Z.maxCubemapSize);else $0[I0]=v?_.image[I0].image:_.image[I0];$0[I0]=n0(_,$0[I0])}let t=$0[0],Y0=U.convert(_.format,_.colorSpace),F0=U.convert(_.type),R0=I(_.internalFormat,Y0,F0,_.normalized,_.colorSpace),v0=_.isVideoTexture!==!0,y0=E0.__version===void 0||X0===!0,A0=K0.dataReady,x0=A(_,t);l0(J.TEXTURE_CUBE_MAP,_);let t0;if(_.isDepthTexture){if(R0=O(_.format===q8,_.type),y0)if(v0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,R0,t.width,t.height);else for(let I0=0;I0<6;I0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,0,R0,t.width,t.height,0,Y0,F0,null)}else if(G0){if(v0&&y0)$.texStorage2D(J.TEXTURE_CUBE_MAP,x0,R0,t.width,t.height);for(let I0=0;I0<6;I0++){t0=$0[I0].mipmaps;for(let BJ=0;BJ<t0.length;BJ++){let cJ=t0[BJ];if(_.format!==s9)if(Y0!==null)if(v0){if(A0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,BJ,0,0,cJ.width,cJ.height,Y0,cJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,BJ,R0,cJ.width,cJ.height,0,cJ.data);else u0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(v0){if(A0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,BJ,0,0,cJ.width,cJ.height,Y0,F0,cJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,BJ,R0,cJ.width,cJ.height,0,Y0,F0,cJ.data)}}}else{if(t0=_.mipmaps,v0&&y0){if(t0.length>0)x0++;let I0=xJ($0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,x0,R0,I0.width,I0.height)}for(let I0=0;I0<6;I0++)if(v){if(v0){if(A0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,0,0,0,$0[I0].width,$0[I0].height,Y0,F0,$0[I0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,0,R0,$0[I0].width,$0[I0].height,0,Y0,F0,$0[I0].data);for(let BJ=0;BJ<t0.length;BJ++){let x9=t0[BJ].image[I0].image;if(v0){if(A0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,BJ+1,0,0,x9.width,x9.height,Y0,F0,x9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,BJ+1,R0,x9.width,x9.height,0,Y0,F0,x9.data)}}else{if(v0){if(A0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,0,0,0,Y0,F0,$0[I0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,0,R0,Y0,F0,$0[I0]);for(let BJ=0;BJ<t0.length;BJ++){let cJ=t0[BJ];if(v0){if(A0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,BJ+1,0,0,Y0,F0,cJ.image[I0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+I0,BJ+1,R0,Y0,F0,cJ.image[I0])}}}if(k(_)&&_.mipmapsAutoUpdate===!0)R(J.TEXTURE_CUBE_MAP);if(E0.__version=K0.version,_.onUpdate)_.onUpdate(_)}P.__version=_.version}function e0(P,_,l,X0,K0,E0){let D0=U.convert(l.format,l.colorSpace),a=U.convert(l.type),Q0=I(l.internalFormat,D0,a,l.normalized,l.colorSpace),G0=K.get(_),v=K.get(l);if(v.__renderTarget=_,!G0.__hasExternalTextures){let $0=Math.max(1,_.width>>E0),t=Math.max(1,_.height>>E0);if(K0===J.TEXTURE_3D||K0===J.TEXTURE_2D_ARRAY)$.texImage3D(K0,E0,Q0,$0,t,_.depth,0,D0,a,null);else $.texImage2D(K0,E0,Q0,$0,t,0,D0,a,null)}if($.bindFramebuffer(J.FRAMEBUFFER,P),qJ(_))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,K0,v.__webglTexture,0,O0(_));else if(K0===J.TEXTURE_2D||K0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&K0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,X0,K0,v.__webglTexture,E0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function DJ(P,_,l){if(J.bindRenderbuffer(J.RENDERBUFFER,P),_.depthBuffer){let X0=_.depthTexture,K0=X0&&X0.isDepthTexture?X0.type:null,E0=O(_.stencilBuffer,K0),D0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(qJ(_))W.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,O0(_),E0,_.width,_.height);else if(l)J.renderbufferStorageMultisample(J.RENDERBUFFER,O0(_),E0,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,E0,_.width,_.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,P)}else{let X0=_.textures;for(let K0=0;K0<X0.length;K0++){let E0=X0[K0],D0=U.convert(E0.format,E0.colorSpace),a=U.convert(E0.type),Q0=I(E0.internalFormat,D0,a,E0.normalized,E0.colorSpace);if(qJ(_))W.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,O0(_),Q0,_.width,_.height);else if(l)J.renderbufferStorageMultisample(J.RENDERBUFFER,O0(_),Q0,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,Q0,_.width,_.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function IJ(P,_,l){let X0=_.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,P),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K0=K.get(_.depthTexture);K0.__renderTarget=_;let E0=X0?_.depthTexture.image[0]:_.depthTexture.image;if(!K0.__webglTexture||E0.width!==_.width||E0.height!==_.height)E0.width=_.width,E0.height=_.height,_.depthTexture.needsUpdate=!0;if(X0)H0(_.depthTexture,0);else Z0(_.depthTexture,0);let D0=K0.__webglTexture,a=O0(_),Q0=X0?J.TEXTURE_CUBE_MAP_POSITIVE_X+l:J.TEXTURE_2D,G0=_.depthTexture.format===q8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(_.depthTexture.format===H6)if(qJ(_))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,Q0,D0,0,a);else J.framebufferTexture2D(J.FRAMEBUFFER,G0,Q0,D0,0);else if(_.depthTexture.format===q8)if(qJ(_))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,Q0,D0,0,a);else J.framebufferTexture2D(J.FRAMEBUFFER,G0,Q0,D0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function TJ(P){let _=K.get(P),l=P.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==P.depthTexture){let X0=P.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if(X0){let K0=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,X0.removeEventListener("dispose",K0)};X0.addEventListener("dispose",K0),_.__depthDisposeCallback=K0}_.__boundDepthTexture=X0}if(P.depthTexture&&!_.__autoAllocateDepthBuffer)if(l)for(let X0=0;X0<6;X0++)IJ(_.__webglFramebuffer[X0],P,X0);else if(P.texture.mipmaps.length>0)IJ(_.__webglFramebuffer[0],P,0);else IJ(_.__webglFramebuffer,P,0);else if(l){_.__webglDepthbuffer=[];for(let X0=0;X0<6;X0++)if($.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[X0]),_.__webglDepthbuffer[X0]===void 0)_.__webglDepthbuffer[X0]=J.createRenderbuffer(),DJ(_.__webglDepthbuffer[X0],P,!1);else{let K0=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,E0=_.__webglDepthbuffer[X0];J.bindRenderbuffer(J.RENDERBUFFER,E0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,E0)}}else{if(P.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=J.createRenderbuffer(),DJ(_.__webglDepthbuffer,P,!1);else{let K0=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,E0=_.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,E0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,E0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function fJ(P,_,l){let X0=K.get(P);if(_!==void 0)e0(X0.__webglFramebuffer,P,P.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(l!==void 0)TJ(P)}function b(P){let _=P.texture,l=K.get(P),X0=K.get(_);P.addEventListener("dispose",w),C(P);let K0=P.textures,E0=P.isWebGLCubeRenderTarget===!0,D0=K0.length>1;if(!D0){if(X0.__webglTexture===void 0)X0.__webglTexture=J.createTexture();X0.__version=_.version,H.memory.textures++}if(E0){l.__webglFramebuffer=[];for(let a=0;a<6;a++)if(_.mipmaps.length>0){l.__webglFramebuffer[a]=[];for(let Q0=0;Q0<_.mipmaps.length;Q0++)l.__webglFramebuffer[a][Q0]=J.createFramebuffer()}else l.__webglFramebuffer[a]=J.createFramebuffer()}else{if(_.mipmaps.length>0){l.__webglFramebuffer=[];for(let a=0;a<_.mipmaps.length;a++)l.__webglFramebuffer[a]=J.createFramebuffer()}else l.__webglFramebuffer=J.createFramebuffer();if(D0)for(let a=0,Q0=K0.length;a<Q0;a++){let G0=K.get(K0[a]);if(G0.__webglTexture===void 0)G0.__webglTexture=J.createTexture(),H.memory.textures++}if(P.samples>0&&qJ(P)===!1){l.__webglMultisampledFramebuffer=J.createFramebuffer(),l.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,l.__webglMultisampledFramebuffer);for(let a=0;a<K0.length;a++){let Q0=K0[a];l.__webglColorRenderbuffer[a]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,l.__webglColorRenderbuffer[a]);let G0=U.convert(Q0.format,Q0.colorSpace),v=U.convert(Q0.type),$0=I(Q0.internalFormat,G0,v,Q0.normalized,Q0.colorSpace,P.isXRRenderTarget===!0),t=O0(P);J.renderbufferStorageMultisample(J.RENDERBUFFER,t,$0,P.width,P.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+a,J.RENDERBUFFER,l.__webglColorRenderbuffer[a])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),P.depthBuffer)l.__webglDepthRenderbuffer=J.createRenderbuffer(),DJ(l.__webglDepthRenderbuffer,P,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(E0){$.bindTexture(J.TEXTURE_CUBE_MAP,X0.__webglTexture),l0(J.TEXTURE_CUBE_MAP,_);for(let a=0;a<6;a++)if(_.mipmaps.length>0)for(let Q0=0;Q0<_.mipmaps.length;Q0++)e0(l.__webglFramebuffer[a][Q0],P,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+a,Q0);else e0(l.__webglFramebuffer[a],P,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0);if(k(_))R(J.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);$.unbindTexture()}else if(D0){for(let a=0,Q0=K0.length;a<Q0;a++){let G0=K0[a],v=K.get(G0),$0=J.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)$0=P.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture($0,v.__webglTexture),l0($0,G0),e0(l.__webglFramebuffer,P,G0,J.COLOR_ATTACHMENT0+a,$0,0),k(G0))R($0)}$.unbindTexture()}else{let a=J.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)a=P.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(a,X0.__webglTexture),l0(a,_),_.mipmaps.length>0)for(let Q0=0;Q0<_.mipmaps.length;Q0++)e0(l.__webglFramebuffer[Q0],P,_,J.COLOR_ATTACHMENT0,a,Q0);else e0(l.__webglFramebuffer,P,_,J.COLOR_ATTACHMENT0,a,0);if(k(_))R(a);else if(_.mipmaps.length>0)J.texParameteri(a,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);$.unbindTexture()}if(P.depthBuffer)TJ(P)}function YJ(P){let _=P.textures;for(let l=0,X0=_.length;l<X0;l++){let K0=_[l];if(k(K0)&&K0.mipmapsAutoUpdate===!0){let E0=B(P),D0=K.get(K0).__webglTexture;$.bindTexture(E0,D0),R(E0),$.unbindTexture()}}}let KJ=[];function vJ(P){if(P.samples>0){if(qJ(P)===!1){let{textures:_,width:l,height:X0}=P,K0=J.COLOR_BUFFER_BIT,E0=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=K.get(P),a=_.length>1;if(a)for(let G0=0;G0<_.length;G0++)$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,D0.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer);for(let G0=0;G0<_.length;G0++){if(P.resolveDepthBuffer){if(P.depthBuffer)K0|=J.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)K0|=J.STENCIL_BUFFER_BIT}if(a){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[G0]);let v=K.get(_[G0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,v,0)}if(J.blitFramebuffer(0,0,l,X0,0,0,l,X0,K0,J.NEAREST),X===!0){if(KJ.length=0,KJ.push(J.COLOR_ATTACHMENT0+G0),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1)KJ.push(E0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,KJ)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),a)for(let G0=0;G0<_.length;G0++){$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[G0]);let v=K.get(_[G0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,v,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&X){let _=P.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[_])}}}function O0(P){return Math.min(Z.maxSamples,P.samples)}function qJ(P){let _=K.get(P);return P.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function m0(P){let _=H.render.frame;if(E.get(P)!==_)E.set(P,_),P.update()}function n0(P,_){let{colorSpace:l,format:X0,type:K0}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return _;if(l!==S$&&l!==C8)if(XJ.getTransfer(l)===CJ){if(X0!==s9||K0!==C9)u0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else d0("WebGLTextures: Unsupported texture color space:",l);return _}function xJ(P){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement)q.width=P.naturalWidth||P.width,q.height=P.naturalHeight||P.height;else if(typeof VideoFrame<"u"&&P instanceof VideoFrame)q.width=P.displayWidth,q.height=P.displayHeight;else q.width=P.width,q.height=P.height;return q}this.allocateTextureUnit=o,this.resetTextureUnits=m,this.getTextureUnits=e,this.setTextureUnits=q0,this.setTexture2D=Z0,this.setTexture2DArray=U0,this.setTexture3D=J0,this.setTextureCube=H0,this.rebindTextures=fJ,this.setupRenderTarget=b,this.updateRenderTargetMipmap=YJ,this.updateMultisampleRenderTarget=vJ,this.setupDepthRenderbuffer=TJ,this.setupFrameBufferTexture=e0,this.useMultisampledRTT=qJ,this.dispose=u}function NY(J,Q){function $(K,Z=C8){let U,H=XJ.getTransfer(Z);if(K===C9)return J.UNSIGNED_BYTE;if(K===iQ)return J.UNSIGNED_SHORT_4_4_4_4;if(K===oQ)return J.UNSIGNED_SHORT_5_5_5_1;if(K===XU)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===qU)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===HU)return J.BYTE;if(K===WU)return J.SHORT;if(K===w6)return J.UNSIGNED_SHORT;if(K===sQ)return J.INT;if(K===X8)return J.UNSIGNED_INT;if(K===n9)return J.FLOAT;if(K===v9)return J.HALF_FLOAT;if(K===FU)return J.ALPHA;if(K===YU)return J.RGB;if(K===s9)return J.RGBA;if(K===H6)return J.DEPTH_COMPONENT;if(K===q8)return J.DEPTH_STENCIL;if(K===NU)return J.RED;if(K===aQ)return J.RED_INTEGER;if(K===z8)return J.RG;if(K===rQ)return J.RG_INTEGER;if(K===tQ)return J.RGBA_INTEGER;if(K===z7||K===C7||K===P7||K===T7)if(H===CJ)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(K===z7)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===C7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===P7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===T7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(K===z7)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===C7)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===P7)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===T7)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===eQ||K===J$||K===Q$||K===$$)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(K===eQ)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===J$)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===Q$)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===$$)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===K$||K===Z$||K===U$||K===H$||K===W$||K===S7||K===X$)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(K===K$||K===Z$)return H===CJ?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(K===U$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC;if(K===H$)return U.COMPRESSED_R11_EAC;if(K===W$)return U.COMPRESSED_SIGNED_R11_EAC;if(K===S7)return U.COMPRESSED_RG11_EAC;if(K===X$)return U.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===q$||K===F$||K===Y$||K===N$||K===E$||K===O$||K===G$||K===D$||K===V$||K===R$||K===M$||K===L$||K===k$||K===B$)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(K===q$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===F$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===Y$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===N$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===E$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===O$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===G$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===D$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===V$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===R$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===M$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===L$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===k$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===B$)return H===CJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===A$||K===I$||K===_$)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(K===A$)return H===CJ?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===I$)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===_$)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===z$||K===C$||K===w7||K===P$)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(K===z$)return U.COMPRESSED_RED_RGTC1_EXT;if(K===C$)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===w7)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===P$)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===_8)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var EY=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OY=`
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

}`;class VH{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new u7(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new q9({vertexShader:EY,fragmentShader:OY,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new x(new PJ(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class RH extends i9{constructor(J,Q){super();let $=this,K=null,Z=1,U=null,H="local-floor",W=1,X=null,q=null,E=null,Y=null,F=null,N=null,V=typeof XRWebGLBinding<"u",L=new VH,D={},G=Q.getContextAttributes(),M=null,k=null,R=[],B=[],I=new C0,O=null,A=null,C=new W9;C.viewport=new bJ;let j=new W9;j.viewport=new bJ;let T=[C,j],w=new YK,p=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(o){let r=R[o];if(r===void 0)r=new y6,R[o]=r;return r.getTargetRaySpace()},this.getControllerGrip=function(o){let r=R[o];if(r===void 0)r=new y6,R[o]=r;return r.getGripSpace()},this.getHand=function(o){let r=R[o];if(r===void 0)r=new y6,R[o]=r;return r.getHandSpace()};function u(o){let r=B.indexOf(o.inputSource);if(r===-1)return;let Z0=R[r];if(Z0!==void 0)Z0.update(o.inputSource,o.frame,X||U),Z0.dispatchEvent({type:o.type,data:o.inputSource})}function s(){K.removeEventListener("select",u),K.removeEventListener("selectstart",u),K.removeEventListener("selectend",u),K.removeEventListener("squeeze",u),K.removeEventListener("squeezestart",u),K.removeEventListener("squeezeend",u),K.removeEventListener("end",s),K.removeEventListener("inputsourceschange",h);for(let o=0;o<R.length;o++){let r=B[o];if(r===null)continue;B[o]=null,R[o].disconnect(r)}p=null,S=null,L.reset();for(let o in D)delete D[o];if(J.setRenderTarget(M),F=null,Y=null,E=null,K=null,k=null,q0.stop(),$.isPresenting=!1,J.setPixelRatio(O),J.setSize(I.width,I.height,!1),A!==null){let o=A.camera;o.fov=A.fov,o.zoom=A.zoom,o.updateProjectionMatrix(),A=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(o){if(Z=o,$.isPresenting===!0)u0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(o){if(H=o,$.isPresenting===!0)u0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||U},this.setReferenceSpace=function(o){X=o},this.getBaseLayer=function(){return Y!==null?Y:F},this.getBinding=function(){if(E===null&&V)E=new XRWebGLBinding(K,Q);return E},this.getFrame=function(){return N},this.getSession=function(){return K},this.setSession=async function(o){if(K=o,K!==null){if(M=J.getRenderTarget(),K.addEventListener("select",u),K.addEventListener("selectstart",u),K.addEventListener("selectend",u),K.addEventListener("squeeze",u),K.addEventListener("squeezestart",u),K.addEventListener("squeezeend",u),K.addEventListener("end",s),K.addEventListener("inputsourceschange",h),G.xrCompatible!==!0)await Q.makeXRCompatible();if(O=J.getPixelRatio(),J.getSize(I),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Z0={antialias:G.antialias,alpha:!0,depth:G.depth,stencil:G.stencil,framebufferScaleFactor:Z};F=new XRWebGLLayer(K,Q,Z0),K.updateRenderState({baseLayer:F}),J.setPixelRatio(1),J.setSize(F.framebufferWidth,F.framebufferHeight,!1),k=new M9(F.framebufferWidth,F.framebufferHeight,{format:s9,type:C9,colorSpace:J.outputColorSpace,stencilBuffer:G.stencil,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}else{let Z0=null,U0=null,J0=null;if(G.depth)J0=G.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,Z0=G.stencil?q8:H6,U0=G.stencil?_8:X8;let H0={colorFormat:Q.RGBA8,depthFormat:J0,scaleFactor:Z};E=this.getBinding(),Y=E.createProjectionLayer(H0),K.updateRenderState({layers:[Y]}),J.setPixelRatio(1),J.setSize(Y.textureWidth,Y.textureHeight,!1),k=new M9(Y.textureWidth,Y.textureHeight,{format:s9,type:C9,depthTexture:new Y8(Y.textureWidth,Y.textureHeight,U0,void 0,void 0,void 0,void 0,void 0,void 0,Z0),stencilBuffer:G.stencil,colorSpace:J.outputColorSpace,samples:G.antialias?4:0,resolveDepthBuffer:Y.ignoreDepthValues===!1,resolveStencilBuffer:Y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:Y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:Y.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(W),X=null,U=await K.requestReferenceSpace(H),q0.setContext(K),q0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return L.getDepthTexture()};function h(o){for(let r=0;r<o.removed.length;r++){let Z0=o.removed[r],U0=B.indexOf(Z0);if(U0>=0)B[U0]=null,R[U0].disconnect(Z0)}for(let r=0;r<o.added.length;r++){let Z0=o.added[r],U0=B.indexOf(Z0);if(U0===-1){for(let H0=0;H0<R.length;H0++)if(H0>=B.length){B.push(Z0),U0=H0;break}else if(B[H0]===null){B[H0]=Z0,U0=H0;break}if(U0===-1)break}let J0=R[U0];if(J0)J0.connect(Z0)}}function d(o,r){if(r===null)o.matrixWorld.copy(o.matrix);else o.matrixWorld.multiplyMatrices(r.matrixWorld,o.matrix);o.matrixWorldInverse.copy(o.matrixWorld).invert()}this.updateCamera=function(o){if(K===null)return;let{near:r,far:Z0}=o;if(L.texture!==null){if(L.depthNear>0)r=L.depthNear;if(L.depthFar>0)Z0=L.depthFar}if(w.near=j.near=C.near=r,w.far=j.far=C.far=Z0,p!==w.near||S!==w.far)K.updateRenderState({depthNear:w.near,depthFar:w.far}),p=w.near,S=w.far;w.layers.mask=o.layers.mask|6,C.layers.mask=w.layers.mask&-5,j.layers.mask=w.layers.mask&-3;let U0=o.parent,J0=w.cameras;d(w,U0);for(let H0=0;H0<J0.length;H0++)d(J0[H0],U0);if(w.projectionMatrix.copy(C.projectionMatrix),w.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&o.isPerspectiveCamera)A={camera:o,fov:o.fov,zoom:o.zoom};g(o,w,U0)};function g(o,r,Z0){if(Z0===null)o.matrix.copy(r.matrixWorld);else o.matrix.copy(Z0.matrixWorld),o.matrix.invert(),o.matrix.multiply(r.matrixWorld);if(o.matrix.decompose(o.position,o.quaternion,o.scale),o.updateMatrixWorld(!0),o.projectionMatrix.copy(r.projectionMatrix),o.projectionMatrixInverse.copy(r.projectionMatrixInverse),o.isPerspectiveCamera)o.fov=B7*2*Math.atan(1/o.projectionMatrix.elements[5]),o.zoom=1}this.getCamera=function(){return w},this.getFoveation=function(){if(Y===null&&F===null)return;return W},this.setFoveation=function(o){if(W=o,Y!==null)Y.fixedFoveation=o;if(F!==null&&F.fixedFoveation!==void 0)F.fixedFoveation=o},this.hasDepthSensing=function(){return L.texture!==null},this.getDepthSensingMesh=function(){return L.getMesh(w)},this.getCameraTexture=function(o){return D[o]};let m=null;function e(o,r){if(q=r.getViewerPose(X||U),N=r,q!==null){let Z0=q.views;if(F!==null)J.setRenderTargetFramebuffer(k,F.framebuffer),J.setRenderTarget(k);let U0=!1;if(Z0.length!==w.cameras.length)w.cameras.length=0,U0=!0;for(let V0=0;V0<Z0.length;V0++){let z0=Z0[V0],l0=null;if(F!==null)l0=F.getViewport(z0);else{let i0=E.getViewSubImage(Y,z0);if(l0=i0.viewport,V0===0)J.setRenderTargetTextures(k,i0.colorTexture,i0.depthStencilTexture),J.setRenderTarget(k)}let p0=T[V0];if(p0===void 0)p0=new W9,p0.layers.enable(V0),p0.viewport=new bJ,T[V0]=p0;if(p0.matrix.fromArray(z0.transform.matrix),p0.matrix.decompose(p0.position,p0.quaternion,p0.scale),p0.projectionMatrix.fromArray(z0.projectionMatrix),p0.projectionMatrixInverse.copy(p0.projectionMatrix).invert(),p0.viewport.set(l0.x,l0.y,l0.width,l0.height),V0===0)w.matrix.copy(p0.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale);if(U0===!0)w.cameras.push(p0)}let J0=K.enabledFeatures;if(J0&&J0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&V){E=$.getBinding();let V0=E.getDepthInformation(Z0[0]);if(V0&&V0.isValid&&V0.texture)L.init(V0,K.renderState)}if(J0&&J0.includes("camera-access")&&V){J.state.unbindTexture(),E=$.getBinding();for(let V0=0;V0<Z0.length;V0++){let z0=Z0[V0].camera;if(z0){let l0=D[z0];if(!l0)l0=new u7,D[z0]=l0;let p0=E.getCameraImage(z0);l0.sourceTexture=p0}}}}for(let Z0=0;Z0<R.length;Z0++){let U0=B[Z0],J0=R[Z0];if(U0!==null&&J0!==void 0)J0.update(U0,r,X||U)}if(m)m(o,r);if(r.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:r});N=null}let q0=new $H;q0.setAnimationLoop(e),this.setAnimationLoop=function(o){m=o},this.dispose=function(){}}}var GY=new GJ,MH=new o0;MH.set(-1,0,0,0,1,0,0,0,1);function DY(J,Q){function $(D,G){if(D.matrixAutoUpdate===!0)D.updateMatrix();G.value.copy(D.matrix)}function K(D,G){if(G.color.getRGB(D.fogColor.value,r$(J)),G.isFog)D.fogNear.value=G.near,D.fogFar.value=G.far;else if(G.isFogExp2)D.fogDensity.value=G.density}function Z(D,G,M,k,R){if(G.isNodeMaterial)G.uniformsNeedUpdate=!1;else if(G.isMeshBasicMaterial)U(D,G);else if(G.isMeshLambertMaterial){if(U(D,G),G.envMap)D.envMapIntensity.value=G.envMapIntensity}else if(G.isMeshToonMaterial)U(D,G),Y(D,G);else if(G.isMeshPhongMaterial){if(U(D,G),E(D,G),G.envMap)D.envMapIntensity.value=G.envMapIntensity}else if(G.isMeshStandardMaterial){if(U(D,G),F(D,G),G.isMeshPhysicalMaterial)N(D,G,R)}else if(G.isMeshMatcapMaterial)U(D,G),V(D,G);else if(G.isMeshDepthMaterial)U(D,G);else if(G.isMeshDistanceMaterial)U(D,G),L(D,G);else if(G.isMeshNormalMaterial)U(D,G);else if(G.isLineBasicMaterial){if(H(D,G),G.isLineDashedMaterial)W(D,G)}else if(G.isPointsMaterial)X(D,G,M,k);else if(G.isSpriteMaterial)q(D,G);else if(G.isShadowMaterial)D.color.value.copy(G.color),D.opacity.value=G.opacity;else if(G.isShaderMaterial)G.uniformsNeedUpdate=!1}function U(D,G){if(D.opacity.value=G.opacity,G.color)D.diffuse.value.copy(G.color);if(G.emissive)D.emissive.value.copy(G.emissive).multiplyScalar(G.emissiveIntensity);if(G.map)D.map.value=G.map,$(G.map,D.mapTransform);if(G.alphaMap)D.alphaMap.value=G.alphaMap,$(G.alphaMap,D.alphaMapTransform);if(G.bumpMap){if(D.bumpMap.value=G.bumpMap,$(G.bumpMap,D.bumpMapTransform),D.bumpScale.value=G.bumpScale,G.side===$9)D.bumpScale.value*=-1}if(G.normalMap){if(D.normalMap.value=G.normalMap,$(G.normalMap,D.normalMapTransform),D.normalScale.value.copy(G.normalScale),G.side===$9)D.normalScale.value.negate()}if(G.displacementMap)D.displacementMap.value=G.displacementMap,$(G.displacementMap,D.displacementMapTransform),D.displacementScale.value=G.displacementScale,D.displacementBias.value=G.displacementBias;if(G.emissiveMap)D.emissiveMap.value=G.emissiveMap,$(G.emissiveMap,D.emissiveMapTransform);if(G.specularMap)D.specularMap.value=G.specularMap,$(G.specularMap,D.specularMapTransform);if(G.alphaTest>0)D.alphaTest.value=G.alphaTest;let M=Q.get(G),k=M.envMap,R=M.envMapRotation;if(k){if(D.envMap.value=k,D.envMapRotation.value.setFromMatrix4(GY.makeRotationFromEuler(R)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(MH);D.reflectivity.value=G.reflectivity,D.ior.value=G.ior,D.refractionRatio.value=G.refractionRatio}if(G.lightMap)D.lightMap.value=G.lightMap,D.lightMapIntensity.value=G.lightMapIntensity,$(G.lightMap,D.lightMapTransform);if(G.aoMap)D.aoMap.value=G.aoMap,D.aoMapIntensity.value=G.aoMapIntensity,$(G.aoMap,D.aoMapTransform)}function H(D,G){if(D.diffuse.value.copy(G.color),D.opacity.value=G.opacity,G.map)D.map.value=G.map,$(G.map,D.mapTransform)}function W(D,G){D.dashSize.value=G.dashSize,D.totalSize.value=G.dashSize+G.gapSize,D.scale.value=G.scale}function X(D,G,M,k){if(D.diffuse.value.copy(G.color),D.opacity.value=G.opacity,D.size.value=G.size*M,D.scale.value=k*0.5,G.map)D.map.value=G.map,$(G.map,D.uvTransform);if(G.alphaMap)D.alphaMap.value=G.alphaMap,$(G.alphaMap,D.alphaMapTransform);if(G.alphaTest>0)D.alphaTest.value=G.alphaTest}function q(D,G){if(D.diffuse.value.copy(G.color),D.opacity.value=G.opacity,D.rotation.value=G.rotation,G.map)D.map.value=G.map,$(G.map,D.mapTransform);if(G.alphaMap)D.alphaMap.value=G.alphaMap,$(G.alphaMap,D.alphaMapTransform);if(G.alphaTest>0)D.alphaTest.value=G.alphaTest}function E(D,G){D.specular.value.copy(G.specular),D.shininess.value=Math.max(G.shininess,0.0001)}function Y(D,G){if(G.gradientMap)D.gradientMap.value=G.gradientMap}function F(D,G){if(D.metalness.value=G.metalness,G.metalnessMap)D.metalnessMap.value=G.metalnessMap,$(G.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=G.roughness,G.roughnessMap)D.roughnessMap.value=G.roughnessMap,$(G.roughnessMap,D.roughnessMapTransform);if(G.envMap)D.envMapIntensity.value=G.envMapIntensity}function N(D,G,M){if(D.ior.value=G.ior,G.diffuseRoughness>0){if(D.diffuseRoughness.value=G.diffuseRoughness,G.diffuseRoughnessMap)D.diffuseRoughnessMap.value=G.diffuseRoughnessMap,$(G.diffuseRoughnessMap,D.diffuseRoughnessMapTransform)}if(G.sheen>0){if(D.sheenColor.value.copy(G.sheenColor).multiplyScalar(G.sheen),D.sheenRoughness.value=G.sheenRoughness,G.sheenColorMap)D.sheenColorMap.value=G.sheenColorMap,$(G.sheenColorMap,D.sheenColorMapTransform);if(G.sheenRoughnessMap)D.sheenRoughnessMap.value=G.sheenRoughnessMap,$(G.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(G.clearcoat>0){if(D.clearcoat.value=G.clearcoat,D.clearcoatRoughness.value=G.clearcoatRoughness,G.clearcoatMap)D.clearcoatMap.value=G.clearcoatMap,$(G.clearcoatMap,D.clearcoatMapTransform);if(G.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=G.clearcoatRoughnessMap,$(G.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(G.clearcoatNormalMap){if(D.clearcoatNormalMap.value=G.clearcoatNormalMap,$(G.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(G.clearcoatNormalScale),G.side===$9)D.clearcoatNormalScale.value.negate()}}if(G.dispersion>0)D.dispersion.value=G.dispersion;if(G.retroreflectivity>0)D.retroreflectivity.value=G.retroreflectivity;if(G.iridescence>0){if(D.iridescence.value=G.iridescence,D.iridescenceIOR.value=G.iridescenceIOR,D.iridescenceThicknessMinimum.value=G.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=G.iridescenceThicknessMaximum,G.iridescenceMap)D.iridescenceMap.value=G.iridescenceMap,$(G.iridescenceMap,D.iridescenceMapTransform);if(G.iridescenceThicknessMap)D.iridescenceThicknessMap.value=G.iridescenceThicknessMap,$(G.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(G.transmission>0){if(D.transmission.value=G.transmission,D.transmissionSamplerMap.value=M.texture,D.transmissionSamplerSize.value.set(M.width,M.height),G.transmissionMap)D.transmissionMap.value=G.transmissionMap,$(G.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=G.thickness,G.thicknessMap)D.thicknessMap.value=G.thicknessMap,$(G.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=G.attenuationDistance,D.attenuationColor.value.copy(G.attenuationColor)}if(G.anisotropy>0){if(D.anisotropyVector.value.set(G.anisotropy*Math.cos(G.anisotropyRotation),G.anisotropy*Math.sin(G.anisotropyRotation)),G.anisotropyMap)D.anisotropyMap.value=G.anisotropyMap,$(G.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=G.specularIntensity,D.specularColor.value.copy(G.specularColor),G.specularColorMap)D.specularColorMap.value=G.specularColorMap,$(G.specularColorMap,D.specularColorMapTransform);if(G.specularIntensityMap)D.specularIntensityMap.value=G.specularIntensityMap,$(G.specularIntensityMap,D.specularIntensityMapTransform)}function V(D,G){if(G.matcap)D.matcap.value=G.matcap}function L(D,G){let M=Q.get(G).light;D.referencePosition.value.setFromMatrixPosition(M.matrixWorld),D.nearDistance.value=M.shadow.camera.near,D.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function VY(J,Q,$,K){let Z={},U={};function H(M,k){let R=k.program;K.uniformBlockBinding(M,R,Z[M.id])}function W(M,k){let R=Z[M.id];if(R===void 0)V(M),R=X(M),Z[M.id]=R,M.addEventListener("dispose",D);let B=k.program;K.updateUBOMapping(M,B);let I=Q.render.frame;if(U[M.id]!==I)q(M),U[M.id]=I}function X(M){let k=J.createBuffer(),R=M.__size,B=M.usage;return J.bindBuffer(J.UNIFORM_BUFFER,k),J.bufferData(J.UNIFORM_BUFFER,R,B),J.bindBuffer(J.UNIFORM_BUFFER,null),k}function q(M){let k=Z[M.id],R=M.uniforms,B=M.__cache;J.bindBuffer(J.UNIFORM_BUFFER,k);for(let I=0,O=R.length;I<O;I++){let A=R[I];if(Array.isArray(A))for(let C=0,j=A.length;C<j;C++)E(A[C],I,C,B);else E(A,I,0,B)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(M,k,R,B){if(F(M,k,R,B)===!0){let{__offset:I,value:O}=M;if(Array.isArray(O)){let A=0;for(let C=0;C<O.length;C++){let j=O[C],T=L(j,!0);Y(j,M.__data,A),A+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else Y(O,M.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,I,M.__data)}}function Y(M,k,R){if(typeof M==="number"||typeof M==="boolean")k[R]=M;else if(M.isMatrix3)k[R]=M.elements[0],k[R+1]=M.elements[1],k[R+2]=M.elements[2],k[R+3]=0,k[R+4]=M.elements[3],k[R+5]=M.elements[4],k[R+6]=M.elements[5],k[R+7]=0,k[R+8]=M.elements[6],k[R+9]=M.elements[7],k[R+10]=M.elements[8],k[R+11]=0;else if(ArrayBuffer.isView(M))k.set(M.subarray(0,k.length-R),R);else M.toArray(k,R)}function F(M,k,R,B){let I=M.value,O=k+"_"+R;if(Array.isArray(I)){if(B[O]===void 0)B[O]=[];let A=B[O],C=!1;for(let j=0;j<I.length;j++)if(N(I[j],A,j)===!0)C=!0;return C}return N(I,B,O)}function N(M,k,R){if(k[R]===void 0){if(typeof M==="number"||typeof M==="boolean")k[R]=M;else if(ArrayBuffer.isView(M))k[R]=M.slice();else k[R]=M.clone();return!0}else{let B=k[R];if(typeof M==="number"||typeof M==="boolean"){if(B!==M)return k[R]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(B.equals(M)===!1)return B.copy(M),!0}return!1}function V(M){let k=M.uniforms,R=0,B=16;for(let O=0,A=k.length;O<A;O++){let C=Array.isArray(k[O])?k[O]:[k[O]];for(let j=0,T=C.length;j<T;j++){let w=C[j],p=Array.isArray(w.value)?w.value:[w.value],S=Array.isArray(k[O])||Array.isArray(w.value),u=R;for(let h=0,d=p.length;h<d;h++){let g=p[h],m=L(g,S),e=R%B,q0=e%m.boundary,o=e+q0;if(R+=q0,o!==0&&B-o<m.storage)R+=B-o;if(h===0)u=R;R+=m.storage}let s=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new s((R-u)/Float32Array.BYTES_PER_ELEMENT),w.__offset=u}}let I=R%B;if(I>0)R+=B-I;return M.__size=R,M.__cache={},this}function L(M,k){let R={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")R.boundary=4,R.storage=4;else if(M.isVector2)R.boundary=8,R.storage=8;else if(M.isVector3||M.isColor)R.boundary=16,R.storage=12;else if(M.isVector4)R.boundary=16,R.storage=16;else if(M.isMatrix3)R.boundary=16,R.storage=48;else if(M.isMatrix4)R.boundary=16,R.storage=64;else if(M.isTexture)u0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))R.boundary=16,R.storage=M.byteLength;else u0("WebGLRenderer: Unsupported uniform value type.",M);if(k===!0)R.boundary=16,R.storage=Math.ceil(R.storage/16)*16;return R}function D(M){let k=M.target;k.removeEventListener("dispose",D),J.deleteBuffer(Z[k.id]),delete Z[k.id],delete U[k.id]}function G(){for(let M in Z)J.deleteBuffer(Z[M]);Z={},U={}}return{bind:H,update:W,dispose:G}}var RY=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f9=null;function MY(){if(f9===null)f9=new x7(RY,16,16,z8,v9),f9.name="DFG_LUT",f9.minFilter=R9,f9.magFilter=R9,f9.wrapS=I8,f9.wrapT=I8,f9.generateMipmaps=!1,f9.needsUpdate=!0;return f9}class RK{constructor(J={}){let{canvas:Q=MU(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:U=!1,antialias:H=!1,premultipliedAlpha:W=!0,preserveDrawingBuffer:X=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:Y=!1,outputBufferType:F=C9}=J;this.isWebGLRenderer=!0;let N;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");N=$.getContextAttributes().alpha}else N=U;let V=F,L=new Set([tQ,rQ,aQ]),D=new Set([C9,X8,w6,_8,iQ,oQ]),G=new Uint32Array(4),M=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[]},R=null,B=null,I=[],O=[],A=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=j9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,j=!1,T=null,w=null,p=null,S=null;this._outputColorSpace=AJ;let u=0,s=0,h=null,d=-1,g=null,m=new bJ,e=new bJ,q0=null,o=new k0(0),r=0,Z0=Q.width,U0=Q.height,J0=1,H0=null,W0=null,V0=new bJ(0,0,Z0,U0),z0=new bJ(0,0,Z0,U0),l0=!1,p0=new L8,i0=new g7,c0=!1,$J=!1,FJ=new GJ,e0=new y,DJ=new bJ,IJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},TJ=!1;function fJ(){return h===null?J0:1}let b=$;function YJ(z,f){return Q.getContext(z,f)}let KJ,vJ,O0,qJ,m0,n0,xJ,P,_,l,X0,K0,E0,D0,a,Q0,G0,v,$0,t,Y0,F0,R0;try{let z={alpha:!0,depth:K,stencil:Z,antialias:H,premultipliedAlpha:W,preserveDrawingBuffer:X,powerPreference:q,failIfMajorPerformanceCaveat:E};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${IZ}`);if(Q.addEventListener("webglcontextlost",A0,!1),Q.addEventListener("webglcontextrestored",x0,!1),Q.addEventListener("webglcontextcreationerror",t0,!1),b===null){if(b=YJ("webgl2",z),b===null)if(YJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}v0()}catch(z){throw Q.removeEventListener("webglcontextlost",A0,!1),Q.removeEventListener("webglcontextrestored",x0,!1),Q.removeEventListener("webglcontextcreationerror",t0,!1),d0("WebGLRenderer: "+z.message),z}function v0(){if(KJ=new Sq(b),KJ.init(),Y0=new NY(b,KJ),vJ=new Mq(b,KJ,J,Y0),O0=new FY(b,KJ),vJ.reversedDepthBuffer&&Y)O0.buffers.depth.setReversed(!0);w=b.createFramebuffer(),p=b.createFramebuffer(),S=b.createFramebuffer(),qJ=new vq(b),m0=new aF,n0=new YY(b,KJ,O0,m0,vJ,Y0,qJ),xJ=new Tq(C),P=new fW(b),F0=new Vq(b,P),_=new wq(b,P,qJ,F0),l=new fq(b,_,P,F0,qJ),v=new yq(b,vJ,n0),a=new Lq(m0),X0=new oF(C,xJ,KJ,vJ,F0,a),K0=new DY(C,m0),E0=new tF,D0=new ZY(KJ),G0=new Dq(C,xJ,O0,l,N,W),Q0=new qY(C,l,vJ),R0=new VY(b,qJ,vJ,O0),$0=new Rq(b,KJ,qJ),t=new jq(b,KJ,qJ),qJ.programs=X0.programs,C.capabilities=vJ,C.extensions=KJ,C.properties=m0,C.renderLists=E0,C.shadowMap=Q0,C.state=O0,C.info=qJ}if(V!==C9)A=new bq(V,Q.width,Q.height,H,K,Z);let y0=new RH(C,b);this.xr=y0,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let z=KJ.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=KJ.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return J0},this.setPixelRatio=function(z){if(z===void 0)return;J0=z,this.setSize(Z0,U0,!1)},this.getSize=function(z){return z.set(Z0,U0)},this.setSize=function(z,f,i=!0){if(y0.isPresenting){u0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Z0=z,U0=f,Q.width=Math.floor(z*J0),Q.height=Math.floor(f*J0),i===!0)Q.style.width=z+"px",Q.style.height=f+"px";if(A!==null)A.setSize(Q.width,Q.height);this.setViewport(0,0,z,f)},this.getDrawingBufferSize=function(z){return z.set(Z0*J0,U0*J0).floor()},this.setDrawingBufferSize=function(z,f,i){Z0=z,U0=f,J0=i,Q.width=Math.floor(z*i),Q.height=Math.floor(f*i),this.setViewport(0,0,z,f)},this.setEffects=function(z){if(V===C9){d0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let f=0;f<z.length;f++)if(z[f].isOutputPass===!0){u0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(m)},this.getViewport=function(z){return z.copy(V0)},this.setViewport=function(z,f,i,c){if(z.isVector4)V0.set(z.x,z.y,z.z,z.w);else V0.set(z,f,i,c);O0.viewport(m.copy(V0).multiplyScalar(fJ()).round())},this.getScissor=function(z){return z.copy(z0)},this.setScissor=function(z,f,i,c){if(z.isVector4)z0.set(z.x,z.y,z.z,z.w);else z0.set(z,f,i,c);O0.scissor(e.copy(z0).multiplyScalar(fJ()).round())},this.getScissorTest=function(){return l0},this.setScissorTest=function(z){O0.setScissorTest(l0=z)},this.setOpaqueSort=function(z){H0=z},this.setTransparentSort=function(z){W0=z},this.getClearColor=function(z){return z.copy(G0.getClearColor())},this.setClearColor=function(){G0.setClearColor(...arguments)},this.getClearAlpha=function(){return G0.getClearAlpha()},this.setClearAlpha=function(){G0.setClearAlpha(...arguments)},this.clear=function(z=!0,f=!0,i=!0){let c=0;if(z){let n=!1;if(h!==null){let L0=h.texture.format;n=L.has(L0)}if(n){let L0=h.texture.type,P0=D.has(L0),M0=G0.getClearColor(),_0=G0.getClearAlpha(),w0=M0.r,a0=M0.g,HJ=M0.b;if(P0)G[0]=w0,G[1]=a0,G[2]=HJ,G[3]=_0,b.clearBufferuiv(b.COLOR,0,G);else M[0]=w0,M[1]=a0,M[2]=HJ,M[3]=_0,b.clearBufferiv(b.COLOR,0,M)}else c|=b.COLOR_BUFFER_BIT}if(f)c|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(i)c|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(c!==0)b.clear(c)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),T=z},this.dispose=function(){Q.removeEventListener("webglcontextlost",A0,!1),Q.removeEventListener("webglcontextrestored",x0,!1),Q.removeEventListener("webglcontextcreationerror",t0,!1),G0.dispose(),E0.dispose(),D0.dispose(),n0.dispose(),m0.dispose(),xJ.dispose(),l.dispose(),_.dispose(),F0.dispose(),R0.dispose(),X0.dispose(),y0.dispose(),y0.removeEventListener("sessionstart",vK),y0.removeEventListener("sessionend",yK),E8.stop()};function A0(z){z.preventDefault(),_6("WebGLRenderer: Context Lost."),j=!0}function x0(){_6("WebGLRenderer: Context Restored."),j=!1;let z=qJ.autoReset,f=Q0.enabled,i=Q0.autoUpdate,c=Q0.needsUpdate,n=Q0.type;v0(),qJ.autoReset=z,Q0.enabled=f,Q0.autoUpdate=i,Q0.needsUpdate=c,Q0.type=n}function t0(z){d0("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function I0(z){let f=z.target;f.removeEventListener("dispose",I0),BJ(f)}function BJ(z){cJ(z),m0.remove(z)}function cJ(z){let f=m0.get(z).programs;if(f!==void 0){if(f.forEach(function(i){X0.releaseProgram(i)}),z.isShaderMaterial)X0.releaseShaderCache(z)}}this.renderBufferDirect=function(z,f,i,c,n,L0){if(f===null)f=IJ;let P0=n.isMesh&&n.matrixWorld.determinantAffine()<0,M0=uH(z,f,i,c,n);O0.setMaterial(c,P0);let _0=i.index,w0=1;if(c.wireframe===!0){if(_0=_.getWireframeAttribute(i),_0===void 0)return;w0=2}let a0=i.drawRange,HJ=i.attributes.position,T0=a0.start*w0,WJ=(a0.start+a0.count)*w0;if(L0!==null)T0=Math.max(T0,L0.start*w0),WJ=Math.min(WJ,(L0.start+L0.count)*w0);if(_0!==null)T0=Math.max(T0,0),WJ=Math.min(WJ,_0.count);else if(HJ!==void 0&&HJ!==null)T0=Math.max(T0,0),WJ=Math.min(WJ,HJ.count);let gJ=WJ-T0;if(gJ<0||gJ===1/0)return;F0.setup(n,c,M0,i,_0);let SJ,_J=$0;if(_0!==null)SJ=P.get(_0),_J=t,_J.setIndex(SJ);if(n.isMesh)if(c.wireframe===!0)O0.setLineWidth(c.wireframeLinewidth*fJ()),_J.setMode(b.LINES);else _J.setMode(b.TRIANGLES);else if(n.isLine){let tJ=c.linewidth;if(tJ===void 0)tJ=1;if(O0.setLineWidth(tJ*fJ()),n.isLineSegments)_J.setMode(b.LINES);else if(n.isLineLoop)_J.setMode(b.LINE_LOOP);else _J.setMode(b.LINE_STRIP)}else if(n.isPoints)_J.setMode(b.POINTS);else if(n.isSprite)_J.setMode(b.TRIANGLES);if(n.isBatchedMesh)if(!KJ.get("WEBGL_multi_draw")){let{_multiDrawStarts:tJ,_multiDrawCounts:S0,_multiDrawCount:U9}=n,OJ=_0?P.get(_0).bytesPerElement:1,O8=m0.get(c).currentProgram.getUniforms();for(let eJ=0;eJ<U9;eJ++)O8.setValue(b,"_gl_DrawID",eJ),_J.render(tJ[eJ]/OJ,S0[eJ])}else _J.renderMultiDraw(n._multiDrawStarts,n._multiDrawCounts,n._multiDrawCount);else if(n.isInstancedMesh)_J.renderInstances(T0,gJ,n.count);else if(i.isInstancedBufferGeometry){let tJ=i._maxInstanceCount!==void 0?i._maxInstanceCount:1/0,S0=Math.min(i.instanceCount,tJ);_J.renderInstances(T0,gJ,S0)}else _J.render(T0,gJ)};function x9(z,f,i,c){if(T!==null&&z.isNodeMaterial)T.setObject(c,z);if(c0===!0)a.setState(z,i,!1);if(z.transparent===!0&&z.side===zJ&&z.forceSinglePass===!1)z.side=$9,z.needsUpdate=!0,Y6(z,f,c),z.side=U8,z.needsUpdate=!0,Y6(z,f,c),z.side=zJ;else Y6(z,f,c)}this.compile=function(z,f,i=null){if(i===null)i=z;if(T!==null)T.renderStart(z,f,i);if(B=D0.get(i),B.init(f),O.push(B),i.traverseVisible(function(n){if(n.isLight&&n.layers.test(f.layers)){if(B.pushLight(n),n.castShadow)B.pushShadow(n)}}),z!==i)z.traverseVisible(function(n){if(n.isLight&&n.layers.test(f.layers)){if(B.pushLight(n),n.castShadow)B.pushShadow(n)}});if(B.setupLights(),T!==null)T.updateLights(B.state.lightsArray);if($J=this.localClippingEnabled,c0=a.init(this.clippingPlanes,$J),c0===!0)a.setGlobalState(this.clippingPlanes,f);if(T!==null)Q0.render(B.state.shadowsArray,i,f);let c=new Set;if(z.traverse(function(n){if(!(n.isMesh||n.isPoints||n.isLine||n.isSprite))return;let L0=n.material;if(L0)if(Array.isArray(L0))for(let P0=0;P0<L0.length;P0++){let M0=L0[P0];x9(M0,i,f,n),c.add(M0)}else x9(L0,i,f,n),c.add(L0)}),B=O.pop(),T!==null)T.renderEnd();return c},this.compileAsync=function(z,f,i=null){let c=this.compile(z,f,i);return new Promise((n)=>{function L0(){if(c.forEach(function(P0){let _0=m0.get(P0).currentProgram;if(_0===void 0||_0.isReady())c.delete(P0)}),c.size===0){n(z);return}setTimeout(L0,10)}if(KJ.get("KHR_parallel_shader_compile")!==null)L0();else setTimeout(L0,10)})};let XQ=null;function pH(z){if(XQ)XQ(z)}function vK(){E8.stop()}function yK(){E8.start()}let E8=new $H;if(E8.setAnimationLoop(pH),typeof self<"u")E8.setContext(self);this.setAnimationLoop=function(z){XQ=z,y0.setAnimationLoop(z),z===null?E8.stop():E8.start()},y0.addEventListener("sessionstart",vK),y0.addEventListener("sessionend",yK),this.render=function(z,f){if(f!==void 0&&f.isCamera!==!0){d0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(T!==null)T.renderStart(z,f);let i=y0.enabled===!0&&y0.isPresenting===!0,c=A!==null&&(h===null||i)&&A.begin(C,h);if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(f.parent===null&&f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(y0.enabled===!0&&y0.isPresenting===!0&&(A===null||A.isCompositing()===!1)){if(y0.cameraAutoUpdate===!0)y0.updateCamera(f);f=y0.getCamera()}if(z.isScene===!0)z.onBeforeRender(C,z,f,h);if(B=D0.get(z,O.length),B.init(f),B.state.textureUnits=n0.getTextureUnits(),O.push(B),FJ.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),f.isArrayCamera)i0.setFromArrayCamera(f);else p0.setFromProjectionMatrix(FJ,h$,f.reversedDepth);if($J=this.localClippingEnabled,c0=a.init(this.clippingPlanes,$J),R=E0.get(z,I.length),R.init(),I.push(R),this.info.render.frame++,y0.enabled===!0&&y0.isPresenting===!0){let P0=C.xr.getDepthSensingMesh();if(P0!==null)qQ(P0,f,-1/0,C.sortObjects)}if(qQ(z,f,0,C.sortObjects),R.finish(),T!==null)T.updateLights(B.state.lightsArray);if(C.sortObjects===!0)R.sort(H0,W0);if(TJ=y0.enabled===!1||y0.isPresenting===!1||y0.hasDepthSensing()===!1,TJ)G0.addToRenderList(R,z);if(this.info.autoReset===!0)this.info.reset();if(c0===!0)a.beginShadows();let n=B.state.shadowsArray;if(Q0.render(n,z,f),c0===!0)a.endShadows();if((c&&A.hasRenderPass())===!1){let{opaque:P0,transmissive:M0}=R;if(B.setupLights(),f.isArrayCamera){let _0=f.cameras;if(M0.length>0)for(let w0=0,a0=_0.length;w0<a0;w0++){let HJ=_0[w0];hK(P0,M0,z,HJ)}if(TJ)G0.render(z);for(let w0=0,a0=_0.length;w0<a0;w0++){let HJ=_0[w0];fK(R,z,HJ,HJ.viewport)}}else{if(M0.length>0)hK(P0,M0,z,f);if(TJ)G0.render(z);fK(R,z,f)}}if(h!==null&&s===0)n0.updateMultisampleRenderTarget(h),n0.updateRenderTargetMipmap(h);if(c)A.end(C);if(z.isScene===!0)z.onAfterRender(C,z,f);if(F0.resetDefaultState(),d=-1,g=null,O.pop(),O.length>0){if(B=O[O.length-1],n0.setTextureUnits(B.state.textureUnits),c0===!0)a.setGlobalState(C.clippingPlanes,B.state.camera)}else B=null;if(I.pop(),I.length>0)R=I[I.length-1];else R=null;if(T!==null)T.renderEnd()};function qQ(z,f,i,c){if(z.visible===!1)return;if(z.layers.test(f.layers)){if(z.isGroup)i=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(f)}else if(z.isLight){if(B.pushLight(z),z.castShadow)B.pushShadow(z)}else if(z.isSprite){let P0=f.isArrayCamera?i0:p0;if(!z.frustumCulled||z.intersectsFrustum(P0)){if(c)DJ.setFromMatrixPosition(z.matrixWorld).applyMatrix4(FJ);let M0=l.update(z),_0=z.material;if(_0.visible)R.push(z,M0,_0,i,DJ.z,null,f)}}else if(z.isMesh||z.isLine||z.isPoints){let P0=f.isArrayCamera?i0:p0;if(!z.frustumCulled||z.intersectsFrustum(P0)){let M0=l.update(z),_0=z.material;if(c){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();DJ.copy(z.boundingSphere.center)}else{if(M0.boundingSphere===null)M0.computeBoundingSphere();DJ.copy(M0.boundingSphere.center)}DJ.applyMatrix4(z.matrixWorld).applyMatrix4(FJ)}if(Array.isArray(_0)){let w0=M0.groups;for(let a0=0,HJ=w0.length;a0<HJ;a0++){let T0=w0[a0],WJ=_0[T0.materialIndex];if(WJ&&WJ.visible)R.push(z,M0,WJ,i,DJ.z,T0,f)}}else if(_0.visible)R.push(z,M0,_0,i,DJ.z,null,f)}}}let L0=z.children;for(let P0=0,M0=L0.length;P0<M0;P0++)qQ(L0[P0],f,i,c)}function fK(z,f,i,c){let{opaque:n,transmissive:L0,transparent:P0}=z;if(B.setupLightsView(i),c0===!0)a.setGlobalState(C.clippingPlanes,i);if(c)O0.viewport(m.copy(c));if(n.length>0)i6(n,f,i);if(L0.length>0)i6(L0,f,i);if(P0.length>0)i6(P0,f,i);O0.buffers.depth.setTest(!0),O0.buffers.depth.setMask(!0),O0.buffers.color.setMask(!0),O0.setPolygonOffset(!1)}function hK(z,f,i,c){if((i.isScene===!0?i.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[c.id]===void 0){let T0=KJ.has("EXT_color_buffer_half_float")||KJ.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[c.id]=new M9(1,1,{generateMipmaps:!0,type:T0?v9:C9,minFilter:W8,samples:Math.max(4,vJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:XJ.workingColorSpace})}let L0=B.state.transmissionRenderTarget[c.id],P0=c.viewport||m;L0.setSize(P0.z*C.transmissionResolutionScale,P0.w*C.transmissionResolutionScale);let M0=C.getRenderTarget(),_0=C.getActiveCubeFace(),w0=C.getActiveMipmapLevel();if(C.setRenderTarget(L0),C.getClearColor(o),r=C.getClearAlpha(),r<1)C.setClearColor(16777215,0.5);if(C.clear(),TJ)G0.render(i);let a0=C.toneMapping;C.toneMapping=j9;let HJ=c.viewport;if(c.viewport!==void 0)c.viewport=void 0;if(B.setupLightsView(c),c0===!0)a.setGlobalState(C.clippingPlanes,c);if(i6(z,i,c),n0.updateMultisampleRenderTarget(L0),n0.updateRenderTargetMipmap(L0),KJ.has("WEBGL_multisampled_render_to_texture")===!1){let T0=!1;for(let WJ=0,gJ=f.length;WJ<gJ;WJ++){let SJ=f[WJ],{object:_J,geometry:tJ,material:S0,group:U9}=SJ;if(S0.side===zJ&&_J.layers.test(c.layers)){let OJ=S0.side;S0.side=$9,S0.needsUpdate=!0,bK(_J,i,c,tJ,S0,U9),S0.side=OJ,S0.needsUpdate=!0,T0=!0}}if(T0===!0)n0.updateMultisampleRenderTarget(L0),n0.updateRenderTargetMipmap(L0)}if(C.setRenderTarget(M0,_0,w0),C.setClearColor(o,r),HJ!==void 0)c.viewport=HJ;C.toneMapping=a0}function i6(z,f,i){let c=f.isScene===!0?f.overrideMaterial:null;for(let n=0,L0=z.length;n<L0;n++){let P0=z[n],{object:M0,geometry:_0,group:w0}=P0,a0=P0.material;if(a0.allowOverride===!0&&c!==null)a0=c;if(M0.layers.test(i.layers))bK(M0,f,i,_0,a0,w0)}}function bK(z,f,i,c,n,L0){if(T!==null&&n.isNodeMaterial)T.setObject(z,n);if(z.onBeforeRender(C,f,i,c,n,L0),z.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),n.onBeforeRender(C,f,i,c,z,L0),n.transparent===!0&&n.side===zJ&&n.forceSinglePass===!1)n.side=$9,n.needsUpdate=!0,C.renderBufferDirect(i,f,c,n,z,L0),n.side=U8,n.needsUpdate=!0,C.renderBufferDirect(i,f,c,n,z,L0),n.side=zJ;else C.renderBufferDirect(i,f,c,n,z,L0);z.onAfterRender(C,f,i,c,n,L0)}function xK(z){let f=0;for(let i of z)if(i.texture!==null)f++;return f}function Y6(z,f,i){if(f.isScene!==!0)f=IJ;let c=m0.get(z),n=B.state.lights,L0=B.state.shadowsArray,P0=n.state.version,M0=X0.getParameters(z,n.state,L0,f,i,B.state.lightProbeGridArray),_0=X0.getProgramCacheKey(M0),w0=c.programs;c.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?f.environment:null,c.fog=f.fog;let a0=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;if(c.envMap=xJ.get(z.envMap||c.environment,a0),c.envMapRotation=c.environment!==null&&z.envMap===null?f.environmentRotation:z.envMapRotation,w0===void 0)z.addEventListener("dispose",I0),w0=new Map,c.programs=w0,c.programVariants=new Map;let HJ=w0.get(_0);if(HJ!==void 0){if(c.currentProgram===HJ&&c.lightsStateVersion===P0)return pK(z,M0),HJ}else{if(M0.uniforms=X0.getUniforms(z),T!==null&&z.isNodeMaterial)T.build(z,i,M0);z.onBeforeCompile(M0,C),HJ=X0.acquireProgram(M0,_0),w0.set(_0,HJ),c.uniforms=M0.uniforms}let T0=c.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)T0.clippingPlanes=a.uniform;if(pK(z,M0),c.needsLights=lH(z),c.lightsStateVersion=P0,c.needsLights)T0.ambientLightColor.value=n.state.ambient,T0.lightProbe.value=n.state.probe,T0.sunLights.value=n.state.sun,T0.sunLightShadows.value=n.state.sunShadow,T0.directionalLights.value=n.state.directional,T0.directionalLightShadows.value=n.state.directionalShadow,T0.spotLights.value=n.state.spot,T0.spotLightShadows.value=n.state.spotShadow,T0.rectAreaLights.value=n.state.rectArea,T0.ltc_1.value=n.state.rectAreaLTC1,T0.ltc_2.value=n.state.rectAreaLTC2,T0.pointLights.value=n.state.point,T0.pointLightShadows.value=n.state.pointShadow,T0.hemisphereLights.value=n.state.hemi,T0.sunShadowMatrix.value=n.state.sunShadowMatrix,T0.sunShadowCascade.value=n.state.sunShadowCascade,T0.directionalShadowMatrix.value=n.state.directionalShadowMatrix,T0.spotLightMatrix.value=n.state.spotLightMatrix,T0.spotLightMap.value=n.state.spotLightMap,T0.pointShadowMatrix.value=n.state.pointShadowMatrix;return c.numLightProbeGrids=xK(B.state.lightProbeGridArray),c.currentProgram=HJ,c.uniformsList=null,HJ}function mH(z,f,i,c,n){let L0=m0.get(z),P0=L0.currentProgram.id+","+c+","+n,M0=L0.programVariants.get(P0);if(M0===void 0)M0=Y6(z,f,i),L0.programVariants.set(P0,M0);else L0.currentProgram=M0,L0.uniformsList=null,L0.outputColorSpace=c,L0.toneMapping=n;return M0}function gK(z){if(z.uniformsList===null){let f=z.currentProgram.getUniforms();z.uniformsList=l6.seqWithValue(f.seq,z.uniforms)}return z.uniformsList}function pK(z,f){let i=m0.get(z);i.outputColorSpace=f.outputColorSpace,i.batching=f.batching,i.batchingColor=f.batchingColor,i.instancing=f.instancing,i.instancingColor=f.instancingColor,i.instancingMorph=f.instancingMorph,i.skinning=f.skinning,i.morphTargets=f.morphTargets,i.morphNormals=f.morphNormals,i.morphColors=f.morphColors,i.morphTargetsCount=f.morphTargetsCount,i.numClippingPlanes=f.numClippingPlanes,i.numIntersection=f.numClipIntersection,i.vertexAlphas=f.vertexAlphas,i.vertexTangents=f.vertexTangents,i.toneMapping=f.toneMapping}function uH(z,f,i,c,n){if(f.isScene!==!0)f=IJ;n0.resetTextureUnits();let L0=f.fog,P0=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?f.environment:null,M0=h===null?C.outputColorSpace:h.isXRRenderTarget===!0?h.texture.colorSpace:XJ.workingColorSpace,_0=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap,w0=xJ.get(c.envMap||P0,_0),a0=c.vertexColors===!0&&!!i.attributes.color&&i.attributes.color.itemSize===4,HJ=!!i.attributes.tangent&&(!!c.normalMap||c.anisotropy>0),T0=!!i.morphAttributes.position,WJ=!!i.morphAttributes.normal,gJ=!!i.morphAttributes.color,SJ=j9;if(c.toneMapped){if(h===null||h.isXRRenderTarget===!0)SJ=C.toneMapping}let _J=i.morphAttributes.position||i.morphAttributes.normal||i.morphAttributes.color,tJ=_J!==void 0?_J.length:0,S0=m0.get(c),U9=B.state.lights;if(c0===!0){if($J===!0||z!==g){let hJ=z===g&&c.id===d;a.setState(c,z,hJ)}}let OJ=!1,O8=!1;if(c.version===S0.__version){if(S0.needsLights&&S0.lightsStateVersion!==U9.state.version)OJ=!0;else if(n.isBatchedMesh&&S0.batching===!1)OJ=!0;else if(!n.isBatchedMesh&&S0.batching===!0)OJ=!0;else if(n.isBatchedMesh&&S0.batchingColor===!0&&n._colorsTexture===null)OJ=!0;else if(n.isBatchedMesh&&S0.batchingColor===!1&&n._colorsTexture!==null)OJ=!0;else if(n.isInstancedMesh&&S0.instancing===!1)OJ=!0;else if(!n.isInstancedMesh&&S0.instancing===!0)OJ=!0;else if(n.isSkinnedMesh&&S0.skinning===!1)OJ=!0;else if(!n.isSkinnedMesh&&S0.skinning===!0)OJ=!0;else if(n.isInstancedMesh&&S0.instancingColor===!0&&n.instanceColor===null)OJ=!0;else if(n.isInstancedMesh&&S0.instancingColor===!1&&n.instanceColor!==null)OJ=!0;else if(n.isInstancedMesh&&S0.instancingMorph===!0&&n.morphTexture===null)OJ=!0;else if(n.isInstancedMesh&&S0.instancingMorph===!1&&n.morphTexture!==null)OJ=!0;else if(S0.envMap!==w0)OJ=!0;else if(c.fog===!0&&S0.fog!==L0)OJ=!0;else if(S0.numClippingPlanes!==void 0&&(S0.numClippingPlanes!==a.numPlanes||S0.numIntersection!==a.numIntersection))OJ=!0;else if(S0.vertexAlphas!==a0)OJ=!0;else if(S0.vertexTangents!==HJ)OJ=!0;else if(S0.morphTargets!==T0)OJ=!0;else if(S0.morphNormals!==WJ)OJ=!0;else if(S0.morphColors!==gJ)OJ=!0;else if(S0.morphTargetsCount!==tJ)OJ=!0;else if(S0.numLightProbeGrids!==xK(B.state.lightProbeGridArray))OJ=!0;else if(S0.outputColorSpace!==M0||S0.toneMapping!==SJ)O8=!0}else OJ=!0,S0.__version=c.version;let eJ=S0.currentProgram;if(OJ===!0||O8===!0){if(eJ=O8===!0?mH(c,f,n,M0,SJ):Y6(c,f,n),T&&c.isNodeMaterial)T.onUpdateProgram(c,eJ,S0)}let o6=!1,t9=!1,G8=!1,NJ=eJ.getUniforms(),rJ=S0.uniforms;if(O0.useProgram(eJ.program))o6=!0,t9=!0,G8=!0;if(c.id!==d)d=c.id,t9=!0;if(o6||g!==z){if(O0.buffers.depth.getReversed()&&z.reversedDepth!==!0)z._reversedDepth=!0,z.updateProjectionMatrix();NJ.setValue(b,"projectionMatrix",z.projectionMatrix),NJ.setValue(b,"viewMatrix",z.matrixWorldInverse);let nJ=NJ.map.cameraPosition;if(nJ!==void 0)nJ.setValue(b,e0.setFromMatrixPosition(z.matrixWorld));if(vJ.logarithmicDepthBuffer)NJ.setValue(b,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(c.isMeshPhongMaterial||c.isMeshToonMaterial||c.isMeshLambertMaterial||c.isMeshBasicMaterial||c.isMeshStandardMaterial||c.isShaderMaterial)NJ.setValue(b,"isOrthographic",z.isOrthographicCamera===!0);if(g!==z)g=z,t9=!0,G8=!0}if(S0.needsLights){if(U9.state.sunShadowMap.length>0)NJ.setValue(b,"sunShadowMap",U9.state.sunShadowMap,n0);if(U9.state.directionalShadowMap.length>0)NJ.setValue(b,"directionalShadowMap",U9.state.directionalShadowMap,n0);if(U9.state.spotShadowMap.length>0)NJ.setValue(b,"spotShadowMap",U9.state.spotShadowMap,n0);if(U9.state.pointShadowMap.length>0)NJ.setValue(b,"pointShadowMap",U9.state.pointShadowMap,n0)}if(n.isSkinnedMesh){NJ.setOptional(b,n,"bindMatrix"),NJ.setOptional(b,n,"bindMatrixInverse");let hJ=n.skeleton;if(hJ){if(hJ.boneTexture===null)hJ.computeBoneTexture();NJ.setValue(b,"boneTexture",hJ.boneTexture,n0)}}if(n.isBatchedMesh){if(NJ.setOptional(b,n,"batchingTexture"),NJ.setValue(b,"batchingTexture",n._matricesTexture,n0),NJ.setOptional(b,n,"batchingIdTexture"),NJ.setValue(b,"batchingIdTexture",n._indirectTexture,n0),NJ.setOptional(b,n,"batchingColorTexture"),n._colorsTexture!==null)NJ.setValue(b,"batchingColorTexture",n._colorsTexture,n0)}let A9=i.morphAttributes;if(A9.position!==void 0||A9.normal!==void 0||A9.color!==void 0)v.update(n,i,eJ);if(t9||S0.receiveShadow!==n.receiveShadow)S0.receiveShadow=n.receiveShadow,NJ.setValue(b,"receiveShadow",n.receiveShadow);if((c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial)&&c.envMap===null&&f.environment!==null)rJ.envMapIntensity.value=f.environmentIntensity;if(rJ.dfgLUT!==void 0)rJ.dfgLUT.value=MY();if(t9){if(NJ.setValue(b,"toneMappingExposure",C.toneMappingExposure),S0.needsLights)dH(rJ,G8);if(L0&&c.fog===!0)K0.refreshFogUniforms(rJ,L0);if(K0.refreshMaterialUniforms(rJ,c,J0,U0,B.state.transmissionRenderTarget[z.id]),S0.needsLights&&S0.numLightProbeGrids>0){let hJ=k,nJ=0;for(let g9 of B.state.lightProbeGridArray){if(g9.texture===null)continue;hJ.textures[nJ]=g9.texture,hJ.min[nJ]=g9.boundingBox.min,hJ.max[nJ]=g9.boundingBox.max,hJ.resolution[nJ]=g9.resolution,nJ++}for(let g9 in hJ)hJ[g9].length=nJ;rJ.probesSH.value=hJ.textures,rJ.probesMin.value=hJ.min,rJ.probesMax.value=hJ.max,rJ.probesResolution.value=hJ.resolution}l6.upload(b,gK(S0),rJ,n0)}if(c.isShaderMaterial&&c.uniformsNeedUpdate===!0)l6.upload(b,gK(S0),rJ,n0),c.uniformsNeedUpdate=!1;if(c.isSpriteMaterial)NJ.setValue(b,"center",n.center);if(NJ.setValue(b,"modelViewMatrix",n.modelViewMatrix),NJ.setValue(b,"normalMatrix",n.normalMatrix),NJ.setValue(b,"modelMatrix",n.matrixWorld),c.uniformsGroups!==void 0){let hJ=c.uniformsGroups;for(let nJ=0,g9=hJ.length;nJ<g9;nJ++){let uK=hJ[nJ];R0.update(uK,eJ),R0.bind(uK,eJ)}}return eJ}function dH(z,f){z.ambientLightColor.needsUpdate=f,z.lightProbe.needsUpdate=f,z.sunLights.needsUpdate=f,z.sunLightShadows.needsUpdate=f,z.directionalLights.needsUpdate=f,z.directionalLightShadows.needsUpdate=f,z.pointLights.needsUpdate=f,z.pointLightShadows.needsUpdate=f,z.spotLights.needsUpdate=f,z.spotLightShadows.needsUpdate=f,z.rectAreaLights.needsUpdate=f,z.hemisphereLights.needsUpdate=f}function lH(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return u},this.getActiveMipmapLevel=function(){return s},this.getRenderTarget=function(){return h},this.setRenderTargetTextures=function(z,f,i){let c=m0.get(z);if(c.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,c.__autoAllocateDepthBuffer===!1)c.__useRenderToTexture=!1;m0.get(z.texture).__webglTexture=f,m0.get(z.depthTexture).__webglTexture=c.__autoAllocateDepthBuffer?void 0:i,c.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,f){let i=m0.get(z);i.__webglFramebuffer=f,i.__useDefaultFramebuffer=f===void 0},this.setRenderTarget=function(z,f=0,i=0){h=z,u=f,s=i;let c=null,n=!1,L0=!1;if(z){let M0=m0.get(z);if(M0.__useDefaultFramebuffer!==void 0){O0.bindFramebuffer(b.FRAMEBUFFER,M0.__webglFramebuffer),m.copy(z.viewport),e.copy(z.scissor),q0=z.scissorTest,O0.viewport(m),O0.scissor(e),O0.setScissorTest(q0),d=-1;return}else if(M0.__webglFramebuffer===void 0)n0.setupRenderTarget(z);else if(M0.__hasExternalTextures)n0.rebindTextures(z,m0.get(z.texture).__webglTexture,m0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let a0=z.depthTexture;if(M0.__boundDepthTexture!==a0){if(a0!==null&&m0.has(a0)&&(z.width!==a0.image.width||z.height!==a0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");n0.setupDepthRenderbuffer(z)}}let _0=z.texture;if(_0.isData3DTexture||_0.isDataArrayTexture||_0.isCompressedArrayTexture)L0=!0;let w0=m0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(w0[f]))c=w0[f][i];else c=w0[f];n=!0}else if(z.samples>0&&n0.useMultisampledRTT(z)===!1)c=m0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(w0))c=w0[i];else c=w0;m.copy(z.viewport),e.copy(z.scissor),q0=z.scissorTest}else m.copy(V0).multiplyScalar(J0).floor(),e.copy(z0).multiplyScalar(J0).floor(),q0=l0;if(i!==0)c=w;if(O0.bindFramebuffer(b.FRAMEBUFFER,c))O0.drawBuffers(z,c);if(O0.viewport(m),O0.scissor(e),O0.setScissorTest(q0),n){let M0=m0.get(z.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+f,M0.__webglTexture,i)}else if(L0){let M0=f;for(let _0=0;_0<z.textures.length;_0++){let w0=m0.get(z.textures[_0]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+_0,w0.__webglTexture,i,M0)}}else if(z!==null&&i!==0){let M0=m0.get(z.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,M0.__webglTexture,i)}d=-1};function mK(z){let f=m0.get(z);if(f.__readFormat!==z.format||f.__readType!==z.type)f.__readFormat=z.format,f.__readType=z.type,f.__formatReadable=vJ.textureFormatReadable(z.format),f.__typeReadable=vJ.textureTypeReadable(z.type);return f}if(this.readRenderTargetPixels=function(z,f,i,c,n,L0,P0,M0=0){if(!(z&&z.isWebGLRenderTarget)){d0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _0=m0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&P0!==void 0){if(_0=_0[P0],Array.isArray(_0))_0=_0[0]}if(_0){O0.bindFramebuffer(b.FRAMEBUFFER,_0);try{let w0=z.textures[M0],a0=w0.format,HJ=w0.type;if(z.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+M0);let T0=mK(w0);if(T0.__formatReadable===!1){d0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(T0.__typeReadable===!1){d0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(f>=0&&f<=z.width-c&&(i>=0&&i<=z.height-n))b.readPixels(f,i,c,n,Y0.convert(a0),Y0.convert(HJ),L0)}finally{let w0=h!==null?m0.get(h).__webglFramebuffer:null;O0.bindFramebuffer(b.FRAMEBUFFER,w0)}}},this.readRenderTargetPixelsAsync=async function(z,f,i,c,n,L0,P0,M0=0){if(!(z&&z.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _0=m0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&P0!==void 0){if(_0=_0[P0],Array.isArray(_0))_0=_0[0]}if(_0)if(f>=0&&f<=z.width-c&&(i>=0&&i<=z.height-n)){O0.bindFramebuffer(b.FRAMEBUFFER,_0);let w0=z.textures[M0],a0=w0.format,HJ=w0.type;if(z.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+M0);let T0=mK(w0);if(T0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(T0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let WJ=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,WJ),b.bufferData(b.PIXEL_PACK_BUFFER,L0.byteLength,b.STREAM_READ),b.readPixels(f,i,c,n,Y0.convert(a0),Y0.convert(HJ),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null);let gJ=h!==null?m0.get(h).__webglFramebuffer:null;O0.bindFramebuffer(b.FRAMEBUFFER,gJ);let SJ=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await kU(b,SJ,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,WJ),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,L0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(WJ),b.deleteSync(SJ),L0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,f=null,i=0){let c=Math.pow(2,-i),n=Math.floor(z.image.width*c),L0=Math.floor(z.image.height*c),P0=f!==null?f.x:0,M0=f!==null?f.y:0;n0.setTexture2D(z,0),b.copyTexSubImage2D(b.TEXTURE_2D,i,0,0,P0,M0,n,L0),O0.unbindTexture()},this.copyTextureToTexture=function(z,f,i=null,c=null,n=0,L0=0){let P0,M0,_0,w0,a0,HJ,T0,WJ,gJ,SJ=z.isCompressedTexture?z.mipmaps[L0]:z.image;if(i!==null)P0=i.max.x-i.min.x,M0=i.max.y-i.min.y,_0=i.isBox3?i.max.z-i.min.z:1,w0=i.min.x,a0=i.min.y,HJ=i.isBox3?i.min.z:0;else{let NJ=Math.pow(2,-n);if(P0=Math.floor(SJ.width*NJ),M0=Math.floor(SJ.height*NJ),z.isDataArrayTexture)_0=SJ.depth;else if(z.isData3DTexture)_0=Math.floor(SJ.depth*NJ);else _0=1;w0=0,a0=0,HJ=0}if(c!==null)T0=c.x,WJ=c.y,gJ=c.z;else T0=0,WJ=0,gJ=0;let _J=Y0.convert(f.format),tJ=Y0.convert(f.type),S0;if(f.isData3DTexture)n0.setTexture3D(f,0),S0=b.TEXTURE_3D;else if(f.isDataArrayTexture||f.isCompressedArrayTexture)n0.setTexture2DArray(f,0),S0=b.TEXTURE_2D_ARRAY;else n0.setTexture2D(f,0),S0=b.TEXTURE_2D;O0.activeTexture(b.TEXTURE0),O0.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,f.flipY),O0.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),O0.pixelStorei(b.UNPACK_ALIGNMENT,f.unpackAlignment);let U9=O0.getParameter(b.UNPACK_ROW_LENGTH),OJ=O0.getParameter(b.UNPACK_IMAGE_HEIGHT),O8=O0.getParameter(b.UNPACK_SKIP_PIXELS),eJ=O0.getParameter(b.UNPACK_SKIP_ROWS),o6=O0.getParameter(b.UNPACK_SKIP_IMAGES);O0.pixelStorei(b.UNPACK_ROW_LENGTH,SJ.width),O0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,SJ.height),O0.pixelStorei(b.UNPACK_SKIP_PIXELS,w0),O0.pixelStorei(b.UNPACK_SKIP_ROWS,a0),O0.pixelStorei(b.UNPACK_SKIP_IMAGES,HJ);let t9=z.isDataArrayTexture||z.isData3DTexture,G8=f.isDataArrayTexture||f.isData3DTexture;if(z.isDepthTexture){let NJ=m0.get(z),rJ=m0.get(f),A9=m0.get(NJ.__renderTarget),hJ=m0.get(rJ.__renderTarget);O0.bindFramebuffer(b.READ_FRAMEBUFFER,A9.__webglFramebuffer),O0.bindFramebuffer(b.DRAW_FRAMEBUFFER,hJ.__webglFramebuffer);for(let nJ=0;nJ<_0;nJ++){if(t9)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,m0.get(z).__webglTexture,n,HJ+nJ),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,m0.get(f).__webglTexture,L0,gJ+nJ);b.blitFramebuffer(w0,a0,w0+P0,a0+M0,T0,WJ,T0+P0,WJ+M0,b.DEPTH_BUFFER_BIT,b.NEAREST)}O0.bindFramebuffer(b.READ_FRAMEBUFFER,null),O0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(n!==0||z.isRenderTargetTexture||m0.has(z)){let NJ=m0.get(z),rJ=m0.get(f);O0.bindFramebuffer(b.READ_FRAMEBUFFER,p),O0.bindFramebuffer(b.DRAW_FRAMEBUFFER,S);for(let A9=0;A9<_0;A9++){if(t9)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,NJ.__webglTexture,n,HJ+A9);else b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,NJ.__webglTexture,n);if(G8)b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,rJ.__webglTexture,L0,gJ+A9);else b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,rJ.__webglTexture,L0);if(n!==0)b.blitFramebuffer(w0,a0,w0+P0,a0+M0,T0,WJ,T0+P0,WJ+M0,b.COLOR_BUFFER_BIT,b.NEAREST);else if(G8)b.copyTexSubImage3D(S0,L0,T0,WJ,gJ+A9,w0,a0,P0,M0);else b.copyTexSubImage2D(S0,L0,T0,WJ,w0,a0,P0,M0)}O0.bindFramebuffer(b.READ_FRAMEBUFFER,null),O0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(G8)if(z.isDataTexture||z.isData3DTexture)b.texSubImage3D(S0,L0,T0,WJ,gJ,P0,M0,_0,_J,tJ,SJ.data);else if(f.isCompressedArrayTexture)b.compressedTexSubImage3D(S0,L0,T0,WJ,gJ,P0,M0,_0,_J,SJ.data);else b.texSubImage3D(S0,L0,T0,WJ,gJ,P0,M0,_0,_J,tJ,SJ);else if(z.isDataTexture)b.texSubImage2D(b.TEXTURE_2D,L0,T0,WJ,P0,M0,_J,tJ,SJ.data);else if(z.isCompressedTexture)b.compressedTexSubImage2D(b.TEXTURE_2D,L0,T0,WJ,SJ.width,SJ.height,_J,SJ.data);else b.texSubImage2D(b.TEXTURE_2D,L0,T0,WJ,P0,M0,_J,tJ,SJ);if(O0.pixelStorei(b.UNPACK_ROW_LENGTH,U9),O0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,OJ),O0.pixelStorei(b.UNPACK_SKIP_PIXELS,O8),O0.pixelStorei(b.UNPACK_SKIP_ROWS,eJ),O0.pixelStorei(b.UNPACK_SKIP_IMAGES,o6),L0===0&&f.generateMipmaps===!0&&f.mipmapsAutoUpdate===!0)b.generateMipmap(S0);O0.unbindTexture()},this.initRenderTarget=function(z){if(m0.get(z).__webglFramebuffer===void 0)n0.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)n0.setTextureCube(z,0);else if(z.isData3DTexture)n0.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)n0.setTexture2DArray(z,0);else n0.setTexture2D(z,0);O0.unbindTexture()},this.resetState=function(){u=0,s=0,h=null,O0.reset(),F0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return h$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=XJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=XJ._getUnpackColorSpace()}}var Z9=32,F9=-0.34,B9=0.24,kJ=0,q6=4.35;function UJ(J){return J+0.5}function QJ(J){return-(J+0.5)}function MK(J){return J-0.5}function LK(J){return-J-0.5}function kH(J,Q,$){let K=MK(J),Z=LK(Q),U=$.originY+$.height-1;return{x:(K+0.5-$.originX)*$.tileSize,y:(U-Z+0.5)*$.tileSize}}function F6(J,Q,$){let K=$.originY+$.height-1,Z=J/$.tileSize+$.originX-0.5,U=K+0.5-Q/$.tileSize;return{x:UJ(Z),z:QJ(U)}}function BH(J,Q){let $;switch(J){case 0:$=0;break;case 2:$=Math.PI*0.5;break;case 3:$=Math.PI;break;case 1:$=-Math.PI*0.5;break;default:$=0;break}let K=$-Q;if(K=Math.atan2(Math.sin(K),Math.cos(K)),K>=-Math.PI*0.25&&K<Math.PI*0.25)return 0;if(K>=Math.PI*0.25&&K<Math.PI*0.75)return 2;if(K<=-Math.PI*0.25&&K>-Math.PI*0.75)return 1;return 3}var r9={diorama:{pitch:0.74,dist:15.8,fov:38},scenic:{pitch:0.46,dist:12.6,fov:44},overview:{pitch:1.06,dist:24.5,fov:36}},kK=["diorama","scenic","overview"];class BK{camera;target=new y(0.5,0.3,-0.5);desiredTarget=new y(0.5,0.3,-0.5);yaw=0;desiredYaw=0;pitch=r9.diorama.pitch;desiredPitch=r9.diorama.pitch;dist=r9.diorama.dist;desiredDist=r9.diorama.dist;preset="diorama";snappedOnce=!1;raycaster=new t7;ndc=new C0;groundPlane=new V9(new y(0,1,0),0);hitPt=new y;projScratch=new y;projOut={x:0,y:0,visible:!1};cachedRect=null;constructor(){this.camera=new W9(r9.diorama.fov,1,1.2,260),this.applyCameraPose(0,0)}setCachedRect(J){this.cachedRect=J}getYawRad(){return this.yaw}getPreset(){return this.preset}getDistance(){return this.dist}setAspect(J){this.camera.aspect=Math.max(0.2,J),this.camera.updateProjectionMatrix()}cyclePreset(){let J=kK.indexOf(this.preset);this.preset=kK[(J+1)%kK.length];let Q=r9[this.preset];return this.desiredPitch=Q.pitch,this.desiredDist=Q.dist,this.camera.fov=Q.fov,this.camera.updateProjectionMatrix(),this.preset}rotateYaw(J){this.desiredYaw+=J}tiltPitch(J){this.desiredPitch=Math.max(0.32,Math.min(1.25,this.desiredPitch+J))}zoomBy(J){this.desiredDist=Math.max(7.5,Math.min(36,this.desiredDist+J))}reset(){this.preset="diorama",this.desiredYaw=0,this.desiredPitch=r9.diorama.pitch,this.desiredDist=r9.diorama.dist,this.camera.fov=r9.diorama.fov,this.camera.updateProjectionMatrix()}snapToTile(J,Q,$=0.35){let K=UJ(J),Z=QJ(Q);this.target.set(K,$,Z),this.desiredTarget.set(K,$,Z),this.snappedOnce=!0,this.applyCameraPose(0,0)}snapTo2DPx(J,Q,$){let K=F6(J,Q,$);this.target.set(K.x,0.35,K.z),this.desiredTarget.set(K.x,0.35,K.z),this.snappedOnce=!0,this.applyCameraPose(0,0)}update(J,Q,$,K,Z,U,H,W){let X=W.originX+2,q=W.originX+W.width-2,E=W.originY+2,Y=W.originY+W.height-2,F=Math.max(X,Math.min(q,Q)),N=Math.max(E,Math.min(Y,$));if(this.desiredTarget.set(UJ(F),K,QJ(N)),!this.snappedOnce)this.target.copy(this.desiredTarget),this.yaw=this.desiredYaw,this.pitch=this.desiredPitch,this.dist=this.desiredDist,this.snappedOnce=!0;else{let V=1-Math.exp(-J*(Z?10:7.5)),L=1-Math.exp(-J*14);this.target.lerp(this.desiredTarget,V),this.yaw+=(this.desiredYaw-this.yaw)*L,this.pitch+=(this.desiredPitch-this.pitch)*L,this.dist+=(this.desiredDist-this.dist)*L}this.applyCameraPose(U*0.025,H*0.025)}applyCameraPose(J,Q){let $=this.dist*Math.cos(this.pitch),K=this.target.x+$*Math.sin(this.yaw)+J,Z=this.target.y+this.dist*Math.sin(this.pitch)+Q,U=this.target.z+$*Math.cos(this.yaw);this.camera.position.set(K,Z,U),this.camera.lookAt(this.target.x,this.target.y+0.15,this.target.z),this.camera.updateMatrixWorld()}viewTiles(){let J=Math.max(18,this.dist*1.65);return{w:J*Math.max(1,this.camera.aspect),h:J*1.2}}screenToGround(J,Q,$){let K=this.cachedRect&&this.cachedRect.width>1?this.cachedRect:$.getBoundingClientRect();if(this.ndc.x=(J-K.left)/Math.max(1,K.width)*2-1,this.ndc.y=-((Q-K.top)/Math.max(1,K.height))*2+1,this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.groundPlane,this.hitPt))return this.hitPt;return this.target}screenToTile(J,Q,$){let K=this.screenToGround(J,Q,$);return{x:Math.round(MK(K.x)),y:Math.round(LK(K.z))}}screenToWorldPx(J,Q,$,K){let Z=this.screenToGround(J,Q,$);return kH(Z.x,Z.z,K)}projectWorldToClientScratch(J,Q,$,K){return this.projScratch.set(J,Q,$).project(this.camera),this.projOut.x=K.left+(this.projScratch.x*0.5+0.5)*K.width,this.projOut.y=K.top+(-this.projScratch.y*0.5+0.5)*K.height,this.projOut.visible=this.projScratch.z>=-1&&this.projScratch.z<=1,this.projOut}projectWorldToClient(J,Q,$,K){let Z=this.projectWorldToClientScratch(J,Q,$,K);return{x:Z.x,y:Z.y,visible:Z.visible}}}var LY=["✎ •","✎ ••","✎ •••"];function kY(){let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.clearRect(0,0,64,64),Q.fillStyle="#f59e0b",Q.beginPath(),Q.arc(32,32,30,0,Math.PI*2),Q.fill(),Q.fillStyle="#fffbeb",Q.beginPath(),Q.arc(32,32,27,0,Math.PI*2),Q.fill(),Q.fillStyle="#dc2626",Q.beginPath(),Q.arc(32,32,27,-Math.PI/2,Math.PI/2),Q.fill(),Q.fillStyle="#dc2626",Q.beginPath(),Q.arc(32,18.5,13.5,0,Math.PI*2),Q.fill(),Q.fillStyle="#fffbeb",Q.beginPath(),Q.arc(32,45.5,13.5,0,Math.PI*2),Q.fill(),Q.fillStyle="#fffbeb",Q.beginPath(),Q.arc(32,18.5,4.5,0,Math.PI*2),Q.fill(),Q.fillStyle="#dc2626",Q.beginPath(),Q.arc(32,45.5,4.5,0,Math.PI*2),Q.fill();let $=new LJ(J);return $.colorSpace=AJ,$.magFilter=s0,$.minFilter=s0,$.needsUpdate=!0,$}function BY(){let J=kY(),Q=new b0(0.032,0.04,1.38,7),$=new mJ(0.17,0.44,8),K=new mJ(0.12,0.5,7),Z=new N0(0.08,0.14,0.22),U=new N0(0.24,0.04,0.05),H=new L9(0.085,0),W=new g0({color:8145444}),X=new g0({color:15122277}),q=new g0({color:12094267}),E=new g0({color:14427686}),Y=new f0({color:16436245,roughness:0.3,metalness:0.65}),F=new N0(0.76,0.1,0.34),N=new N0(0.16,0.52,0.36),V=new N0(0.46,0.26,0.36),L=new N0(0.36,0.1,0.26),D=new N0(0.06,0.06,0.46),G=new b0(0.09,0.09,0.26,8),M=new b0(0.025,0.03,0.28,6),k=new b0(0.13,0.13,0.12,10),R=new b0(0.06,0.06,0.14,8),B=new VJ(0.065,8,6),I=new g0({color:889992}),O=new g0({color:7027230}),A=new f0({color:16096779,roughness:0.32,metalness:0.68}),C=new f0({color:11817737,roughness:0.38,metalness:0.55}),j=new g0({color:1976635}),T=new h0({color:16707722}),w=new h0({color:15680580}),p=new b0(0.38,0.34,0.1,18),S=new T8(0.42,0.032,6,20),u=new L9(0.075,0),s=new f0({map:J,emissive:16774624,emissiveMap:J,emissiveIntensity:0.32,roughness:0.3}),h=new f0({color:16096779,roughness:0.35,metalness:0.6}),d=new h0({color:16707722});return{geos:[Q,$,K,Z,U,H,F,N,V,L,D,G,M,k,R,B,p,S,u],mats:[W,X,q,E,Y,I,O,A,C,j,T,w,s,h,d],texs:[J],broomShaftGeo:Q,broomSkirtOuterGeo:$,broomSkirtInnerGeo:K,broomBowGeo:Z,broomRibbonGeo:U,broomStarGeo:H,woodMat:W,strawMat:X,strawDarkMat:q,redMat:E,goldMat:Y,scDeckGeo:F,scApronGeo:N,scCowlGeo:V,scSaddleGeo:L,scBarGeo:D,scBoilerGeo:G,scPipeGeo:M,scWheelGeo:k,scHubGeo:R,scLampGeo:B,tealMat:I,leatherMat:O,brassMat:A,copperMat:C,wheelMat:j,lampMat:T,tailMat:w,orbDiscGeo:p,orbRimGeo:S,orbPearlGeo:u,orbTopMat:s,orbSideMat:h,orbPearlMat:d}}function AY(J){let Q=new j0,$=new x(J.broomShaftGeo,J.woodMat);$.rotation.z=Math.PI/2,$.position.set(0.06,0,0);let K=new x(J.broomSkirtOuterGeo,J.strawMat);K.rotation.z=Math.PI/2,K.position.set(-0.62,0,0);let Z=new x(J.broomSkirtInnerGeo,J.strawDarkMat);Z.rotation.z=Math.PI/2,Z.position.set(-0.68,0,0);let U=new x(J.broomBowGeo,J.redMat);U.position.set(-0.42,0.02,0);let H=new x(J.broomRibbonGeo,J.redMat);H.position.set(-0.54,0.04,-0.09),H.rotation.y=0.28;let W=new x(J.broomRibbonGeo,J.redMat);W.position.set(-0.54,0.04,0.09),W.rotation.y=-0.28;let X=new x(J.broomStarGeo,J.goldMat);return X.position.set(0.76,-0.04,0),Q.add($,K,Z,U,H,W,X),Q}function IY(J){let Q=new j0,$=new x(J.scDeckGeo,J.tealMat);$.position.set(0,0.14,0);let K=new x(J.scApronGeo,J.tealMat);K.rotation.z=-0.22,K.position.set(0.36,0.38,0);let Z=new x(J.scCowlGeo,J.tealMat);Z.position.set(-0.22,0.28,0);let U=new x(J.scSaddleGeo,J.leatherMat);U.position.set(-0.18,0.44,0);let H=new x(J.scBarGeo,J.brassMat);H.position.set(0.32,0.65,0);let W=new x(J.scBoilerGeo,J.copperMat);W.position.set(-0.48,0.36,0);let X=new x(J.scPipeGeo,J.brassMat);X.rotation.z=0.35,X.position.set(-0.56,0.54,0.1);let q=new x(J.scLampGeo,J.lampMat);q.position.set(0.45,0.52,0);let E=new x(J.scLampGeo,J.tailMat);E.scale.setScalar(0.7),E.position.set(-0.56,0.28,0);let Y=new x(J.scWheelGeo,J.wheelMat);Y.rotation.x=Math.PI/2,Y.position.set(-0.34,0.13,0),Y.add(new x(J.scHubGeo,J.brassMat));let F=new x(J.scWheelGeo,J.wheelMat);return F.rotation.x=Math.PI/2,F.position.set(0.36,0.13,0),F.add(new x(J.scHubGeo,J.brassMat)),Q.add($,K,Z,U,H,W,X,q,E,Y,F),Q}function _Y(J){let Q=new j0,$=new x(J.orbDiscGeo,[J.orbSideMat,J.orbTopMat,J.orbSideMat]),K=new x(J.orbRimGeo,J.redMat);K.rotation.x=Math.PI/2,Q.add($,K);for(let Z=0;Z<3;Z++){let U=Z/3*Math.PI*2,H=new x(J.orbPearlGeo,J.orbPearlMat);H.position.set(Math.cos(U)*0.54,0.06,Math.sin(U)*0.54),Q.add(H)}return Q}function zY(J){switch(J){case 2:return 0;case 1:return Math.PI;case 3:return Math.PI/2;case 0:return-Math.PI/2;default:return 0}}class AK{textures;group=new j0;busPassengers=[];cablePassengers=[];pool=[];labelPool=[];labelCount=0;activeCount=0;textWidthCache=new Map;shadowGeo=new G9(0.34,14);shadowMat=new h0({color:592656,transparent:!0,opacity:0.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});fallbackMat=new h0({color:16111470,side:zJ});rideAssets=BY();constructor(J){this.textures=J;this.group.name="Characters3D",this.shadowGeo.rotateX(-Math.PI/2)}allocSlot(J){let Q=this.pool[J];if(!Q){let $=new j0,K=new PJ(1.06,1.06),Z=new x(K,this.fallbackMat);Z.castShadow=!0,Z.receiveShadow=!1,Z.position.set(0,0.54,0);let U=new x(this.shadowGeo,this.shadowMat);U.position.set(0,0.022,0),U.renderOrder=2;let H=new j0,W=AY(this.rideAssets),X=IY(this.rideAssets),q=_Y(this.rideAssets);W.visible=!1,X.visible=!1,q.visible=!1,H.add(W,X,q),$.add(U,H,Z),this.group.add($),Q={root:$,spriteMesh:Z,spriteGeo:K,shadowMesh:U,rideGroup:H,broomMesh:W,scooterMesh:X,orbMesh:q,lastSprite:"",lastCol:-1,lastRow:-1,lastSx:-1,lastSy:-1},this.pool.push(Q)}return Q.root.visible=!0,Q}pushLabel(J,Q,$,K,Z,U,H,W,X,q){let E=this.labelPool[this.labelCount];if(!E)E={wx:J,wy:Q,wz:$,name:K,chat:Z,isLocal:U,isNpc:H,talking:W,thought:X,distSq:q},this.labelPool.push(E);else E.wx=J,E.wy=Q,E.wz=$,E.name=K,E.chat=Z,E.isLocal=U,E.isNpc=H,E.talking=W,E.thought=X,E.distSq=q;this.labelCount++}groundElevation(J,Q,$){if(!$)return kJ;let K=Math.round(J),Z=Math.round(Q);if(iJ($,K,Z)!=="B")return kJ;let H=(E)=>E!=="W"&&E!=="B"&&E!=="R",W=J-K+0.5,X=Q-Z+0.5,q=1;if(H(iJ($,K,Z+1)))q=Math.min(q,Math.max(0.08,1-X));if(H(iJ($,K,Z-1)))q=Math.min(q,Math.max(0.08,X));if(H(iJ($,K-1,Z)))q=Math.min(q,Math.max(0.08,W));if(H(iJ($,K+1,Z)))q=Math.min(q,Math.max(0.08,1-W));return kJ+B9*q}update(J,Q,$,K=30){let{now:Z,skins:U,sprites:H,entities:W,local:X,renderX:q,renderY:E,myName:Y,mySkinIdx:F,myVehicle:N,myTyping:V,mySitting:L,dialogueOpen:D,transport:G,busSystem:M,easterEggs:k,tilemap:R}=J,B=R?.getData()??null,I=Math.max(1,U.length),O=Math.sin(Q),A=Math.cos(Q);this.activeCount=0,this.labelCount=0,this.busPassengers.length=0,this.cablePassengers.length=0;let C=(T,w,p,S,u,s,h,d,g,m,e,q0,o,r,Z0,U0,J0,H0)=>{let W0=this.allocSlot(this.activeCount++),V0=(H0%17-8)*0.0026,z0=g?0.14:0,l0=UJ(T)+O*V0,p0=QJ(w)+z0+A*V0,i0=this.groundElevation(T,w,B);W0.root.position.set(l0,i0,p0),W0.root.scale.setScalar(m);let c0=BH(S,Q),$J=1;if(!g&&d===0&&u&&h<0.65)$J=s?2:0;let FJ=H.get(p);if(FJ){let YJ=this.textures.getLitAtlasMaterial(FJ.img,"char");if(W0.spriteMesh.material!==YJ)W0.spriteMesh.material=YJ;if(W0.lastSprite!==p||W0.lastCol!==$J||W0.lastRow!==c0||W0.lastSx!==FJ.sx||W0.lastSy!==FJ.sy)this.textures.applyCharFrameUV(W0.spriteGeo,FJ,$J,c0),W0.lastSprite=p,W0.lastCol=$J,W0.lastRow=c0,W0.lastSx=FJ.sx,W0.lastSy=FJ.sy}W0.spriteMesh.rotation.y=Q;let e0=!g&&d!==0,DJ=e0?Math.sin($*0.008+T)*0.045:0,IJ=d===3?0.34:d===1?0.28:d===2?0.24:0,TJ=g?0.18:0;if(W0.spriteMesh.position.y=0.54+e+IJ+DJ+TJ,W0.shadowMesh.visible=!g,W0.shadowMesh.scale.setScalar(e0?1.28:Math.max(0.55,1-e*0.35)),W0.rideGroup.visible=e0,e0){if(W0.rideGroup.rotation.y=zY(S),W0.broomMesh.visible=d===1,W0.scooterMesh.visible=d===2,W0.orbMesh.visible=d===3,d===1)W0.broomMesh.position.y=0.28+DJ;if(d===2)W0.scooterMesh.position.y=0.02+(u?Math.abs(Math.sin($*0.02))*0.015:0);if(d===3)W0.orbMesh.position.y=0.24+DJ,W0.orbMesh.rotation.y=$*0.0038}let fJ=T-q,b=w-E;this.pushLabel(l0,i0+1.24+e+IJ+TJ,p0,q0,o,r,Z0,U0,J0,fJ*fJ+b*b)};for(let T of W.values()){if(T.isNpc&&T.sitting){let s=U[T.skinIdx%I]?.sprite??"characters/player.png",h=Z<T.chatUntil?T.chatText:"";if(T.moving){let d=_H(T.vehicle,T.stepParity);this.cablePassengers.push({lineIdx:d.lineIdx,cabinIdx:d.cabinIdx,name:T.name,sprite:s,chat:h})}else{let d=IH(T.vehicle,T.stepParity);this.busPassengers.push({busIdx:d.busIdx,seatIdx:d.seatIdx,name:T.name,sprite:s,chat:h})}continue}if(Math.abs(T.x-q)>K||Math.abs(T.y-E)>K)continue;let w=AH(T.name,T.isNpc);if(w&&(J.unnoticedAlpha??1)<0.4)continue;let p=(Z-T.spawnedAt)/180,S=p>=1?1:1-Math.pow(1-Math.max(0,p),3),u=U[T.skinIdx%I]?.sprite??"characters/player.png";C(T.x,T.y,u,T.dir,T.moving,T.stepParity,T.animTime%1,T.vehicle,T.sitting,S,0,w?"":T.name,Z<T.chatUntil?T.chatText:"",!1,T.isNpc,T.talking,T.thought&&!w,T.id)}if(!(Boolean(G?.hidesGroundPlayer())||Boolean(M?.isRiding()))){let T=k?k.getPlayerBouncePx(Z):0,w=U[F%I]?.sprite??"characters/player.png";C(q,E,w,X.dir,X.moving,X.stepParity,X.stepProgress,N,L,1,T/Z9,Y,Z<X.chatUntil?X.chatText:"",!0,!1,D,V,0)}for(let T=this.activeCount;T<this.pool.length;T++)this.pool[T].root.visible=!1}measureCached(J,Q,$){let K=this.textWidthCache.get(Q);if(K!==void 0)return K;if(this.textWidthCache.size>400)this.textWidthCache.clear();let Z=Math.ceil(J.measureText($).width);return this.textWidthCache.set(Q,Z),Z}drawHudOverlay(J,Q,$,K,Z,U,H,W){J.setTransform(K,0,0,K,0,0),J.clearRect(0,0,Q,$);let X=this.labelCount>26?260:580,q=document.body.classList.contains("talking");J.font="700 12px ui-monospace, Menlo, monospace",J.textAlign="center",J.textBaseline="middle";for(let Y=0;Y<this.labelCount;Y++){let F=this.labelPool[Y];if(!F.name)continue;if(!F.isLocal&&!F.chat&&F.distSq>X)continue;let N=U.projectWorldToClientScratch(F.wx,F.wy,F.wz,Z);if(!N.visible)continue;let V=N.x-Z.left,L=N.y-Z.top;if(V<-80||V>Q+80||L<46||L>$+20)continue;J.lineJoin="round",J.lineWidth=4,J.strokeStyle="#2b2020",J.strokeText(F.name,V,L+0.5),J.fillStyle=F.isLocal?"#fde68a":F.isNpc?"#fffaf0":"#c9ecff",J.fillText(F.name,V,L+0.5)}J.font="600 11.5px system-ui, -apple-system, sans-serif";let E=(Y,F,N)=>{let V=N.length>52?`${N.slice(0,51)}…`:N,L=this.measureCached(J,`b:${V}`,V),D=Math.min(270,L+16),G=22,M=Math.round(Y-D/2),k=Math.round(F-22-12);J.fillStyle="#f7efdc",J.strokeStyle="#2b2020",J.lineWidth=1.25,J.beginPath(),J.roundRect(M,k,D,22,2),J.fill(),J.stroke(),J.beginPath(),J.moveTo(Y-4,k+22),J.lineTo(Y+4,k+22),J.lineTo(Y,k+22+5),J.closePath(),J.fill(),J.fillStyle="#1c1917",J.fillText(V,Y,k+11+0.5,D-10)};for(let Y=0;Y<this.labelCount;Y++){let F=this.labelPool[Y],N=F.chat?F.chat:F.thought?LY[Math.floor(H/350)%3]:F.talking&&!(q&&(F.isLocal||F.isNpc&&F.distSq<12))?"•••":"";if(!N)continue;let V=U.projectWorldToClientScratch(F.wx,F.wy+0.12,F.wz,Z);if(!V.visible)continue;let L=V.x-Z.left,D=V.y-Z.top;if(L<-120||L>Q+120||D<52||D>$)continue;E(L,D,N)}if(W)for(let Y=0;Y<W.length;Y++){let F=W[Y],N=U.projectWorldToClientScratch(F.wx,F.wy,F.wz,Z);if(!N.visible)continue;let V=N.x-Z.left,L=N.y-Z.top;if(V<-120||V>Q+120||L<52||L>$)continue;E(V,L,`${F.speaker}: ${F.text}`)}}dispose(){for(let J of this.pool)J.spriteGeo.dispose();this.pool.length=0,this.shadowGeo.dispose(),this.shadowMat.dispose(),this.fallbackMat.dispose();for(let J of this.rideAssets.geos)J.dispose();for(let J of this.rideAssets.mats)J.dispose();for(let J of this.rideAssets.texs)J.dispose()}}function oJ(J,Q=!1,$=!0){if(J.length===0)return null;let K=0,Z=0;for(let N=0;N<J.length;N++){let V=J[N],L=V.attributes.position;if(!L)continue;K+=L.count,Z+=V.index?V.index.count:L.count}if(K===0)return null;let U=new Float32Array(K*3),H=new Float32Array(K*3),W=$?new Float32Array(K*2):null,X=Q?new Float32Array(K*3):null,q=new Uint32Array(Z),E=0,Y=0;for(let N=0;N<J.length;N++){let V=J[N],L=V.attributes.position;if(!L)continue;let D=L.count;for(let M=0;M<D;M++){let k=(E+M)*3;U[k]=L.getX(M),U[k+1]=L.getY(M),U[k+2]=L.getZ(M)}let G=V.attributes.normal;if(G)for(let M=0;M<D;M++){let k=(E+M)*3;H[k]=G.getX(M),H[k+1]=G.getY(M),H[k+2]=G.getZ(M)}else for(let M=0;M<D;M++)H[(E+M)*3+1]=1;if(W){let M=V.attributes.uv;if(M)for(let k=0;k<D;k++){let R=(E+k)*2;W[R]=M.getX(k),W[R+1]=M.getY(k)}}if(X){let M=V.attributes.color;if(M)for(let k=0;k<D;k++){let R=(E+k)*3;X[R]=M.getX(k),X[R+1]=M.getY(k),X[R+2]=M.getZ(k)}else for(let k=0;k<D;k++){let R=(E+k)*3;X[R]=1,X[R+1]=1,X[R+2]=1}}if(V.index){let M=V.index;for(let k=0;k<M.count;k++)q[Y++]=M.getX(k)+E}else for(let M=0;M<D;M++)q[Y++]=E+M;E+=D}let F=new jJ;if(F.setAttribute("position",new wJ(U,3)),F.setAttribute("normal",new wJ(H,3)),W)F.setAttribute("uv",new wJ(W,2));if(X)F.setAttribute("color",new wJ(X,3));return F.setIndex(new wJ(q,1)),F}function y8(J,Q){let $=J.attributes.position.count,K=new k0(Q),Z=new Float32Array($*3);for(let U=0;U<$;U++)Z[U*3]=K.r,Z[U*3+1]=K.g,Z[U*3+2]=K.b;return J.setAttribute("color",new wJ(Z,3)),J}function IK(J,Q,$){let K=J.attributes.uv;if(!K)return J;for(let Z=0;Z<K.count;Z++)K.setXY(Z,K.getX(Z)*Q,K.getY(Z)*$);return K.needsUpdate=!0,J}function RJ(J){J.updateMatrixWorld(!0),J.traverse((Q)=>{Q.matrixAutoUpdate=!1})}function CY(J){return Boolean(J&&(J.endsWith("lotus_boat.png")||J.endsWith("ice_floe.png")||J.endsWith("yukari_gap_rift.png")))}function PY(J){return Boolean(J&&(J.endsWith("ice_floe.png")||J.endsWith("lotus_boat.png")||J.endsWith("geyser_vent.png")))}function TY(J){return Boolean(J&&(J.endsWith("floating_torii.png")||J.endsWith("gap_station.png")||J.endsWith("palanquin_anchor.png")||J.endsWith("dragon_statue.png")||J.endsWith("hisoutensoku_statue.png")||J.endsWith("hakurei_onsen.png")||J.endsWith("sunflower_arbor.png")||J.endsWith("festival_yagura.png")||J.endsWith("saigyou_gazebo.png")||J.endsWith("myouren_bell_pavilion.png")||J.endsWith("scarlet_gatehouse.png")))}function SY(J){return Boolean(J&&(J.endsWith("torii_gate.png")||J.endsWith("garden_fence.png")||J.endsWith("festival_dango_stall.png")||J.endsWith("kingyo_stall.png")||J.endsWith("suzunaan_bookstall.png")||J.endsWith("terakoya_desk.png")||J.endsWith("outside_vending.png")||J.endsWith("ema_wish_rack.png")||J.endsWith("notice_board.png")||J.endsWith("kappa_waterwheel.png")||J.endsWith("boat_pier.png")||J.endsWith("fishing_deck.png")))}function wY(J){return Boolean(J&&(J.endsWith("hakurei_onsen.png")||J.endsWith("sunflower_arbor.png")))}class _K{textures;group=new j0;lightAnchors=[];buildVersion=0;buildingsGroup=new j0;propsGroup=new j0;doorsGroup=new j0;clickRingMesh;clickRingMat;flatBobbers=[];billboardUniforms=[];doorMats=[];doorChevronsInst=null;builtWorldVer=-1;builtSpriteVer=-1;builtDoorsVer=-1;shadowGeo=new G9(0.5,14);windowGroup=new j0;windowMats=[];windowTextures=[];shadowMat=new h0({color:592656,transparent:!0,opacity:0.27,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});ownedGeos=[];ownedMats=[];ownedInstanced=[];doorGeos=[];bespokeBuilder=null;onBeforeRebuild=null;constructor(J){this.textures=J;this.group.name="Entities3D",this.shadowGeo.rotateX(-Math.PI/2),this.group.add(this.buildingsGroup),this.group.add(this.propsGroup),this.group.add(this.doorsGroup);let Q=new Y9(0.18,0.34,24);Q.rotateX(-Math.PI/2),this.clickRingMat=new h0({color:16777215,transparent:!0,opacity:0,side:zJ,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),this.clickRingMesh=new x(Q,this.clickRingMat),this.clickRingMesh.visible=!1,this.clickRingMesh.renderOrder=5,this.group.add(this.clickRingMesh,this.windowGroup)}setBespokeLandmarkBuilder(J,Q){this.bespokeBuilder=J,this.onBeforeRebuild=Q??null,this.builtWorldVer=-1}clearGroup(J){while(J.children.length>0)J.remove(J.children[0])}disposeOwned(){for(let J of this.ownedInstanced)J.dispose();for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();this.ownedInstanced.length=0,this.ownedGeos.length=0,this.ownedMats.length=0}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}addWindowPane(J,Q,$,K,Z){let U=TH(J,Q);if(!U)return;let H=new LJ(U);H.colorSpace=AJ,H.magFilter=H.minFilter=s0,H.generateMipmaps=!1;let W=this.trackMat(new h0({map:H,transparent:!0,opacity:0,depthWrite:!1})),X=Q.w/Z9,q=Q.h/Z9,E=new x(this.trackGeo(new PJ(X,q)),W);E.position.set($,K+q*0.5,Z+0.012),RJ(E),this.windowTextures.push(H),this.windowMats.push(W),this.windowGroup.add(E)}trackInst(J){return this.ownedInstanced.push(J),J}ensureBuilt(J,Q,$,K,Z){let U=$.loadedVersion,H=CH();if(this.builtDoorsVer!==H)this.builtDoorsVer=H,this.rebuildDoors();if(this.builtWorldVer===Z&&this.builtSpriteVer===U)return;this.builtWorldVer=Z,this.builtSpriteVer=U,this.buildVersion++,this.clearGroup(this.buildingsGroup),this.clearGroup(this.propsGroup),this.clearGroup(this.windowGroup);for(let R of this.windowTextures)R.dispose();this.windowTextures.length=0,this.windowMats.length=0,this.disposeOwned(),this.onBeforeRebuild?.(),this.flatBobbers.length=0,this.billboardUniforms.length=0,this.lightAnchors.length=0;let W=[],X=[],q=[],E=new Map,Y=[],F=[],N=[],V=[],L=new Map,D=new Map,G=new Map,M=new EJ,k=(R,B,I,O,A)=>{M.position.set(R,B,I),M.rotation.set(0,0,0),M.scale.set(O,1,A),M.updateMatrix(),W.push(M.matrix.clone())};for(let R=0;R<J.length;R++){let B=J[R],I=B.sprite;if(!I)continue;let O=$.get(I),A=UJ(B.x+(B.offX??0)),C=QJ(B.y+(B.offY??0)),j=this.tileBaseY(B.x,B.y,K);if(this.bespokeBuilder){let Z0=this.bespokeBuilder(B,A,j,C,O,this.textures);if(Z0){if(RJ(Z0),this.buildingsGroup.add(Z0),this.collectLightAnchor(I,A,j,C),O&&!I.endsWith("scarlet_clock_tower.png"))this.addWindowPane(I,O,A,j,C+0.46);continue}}if(!O)continue;let T=B.footprint??[[0,0]],w=0,p=0,S=0,u=0;for(let[Z0,U0]of T){if(Z0<w)w=Z0;if(Z0>p)p=Z0;if(U0<S)S=U0;if(U0>u)u=U0}let s=Math.max(1,p-w+1),h=Math.max(1.4,u-S+1),d=QJ(B.y+S+(B.offY??0))+0.42,g=d-h*0.5,m=O.w/Z9,e=O.h/Z9,q0=wY(I)?C-0.14:d+0.04,o=new PJ(m,e);this.textures.applySpriteRefUV(o,O,Boolean(B.flipX)),o.translate(A,j+e*0.5,q0);let r=E.get(O.img);if(!r)r=[],E.set(O.img,r);if(r.push(o),this.addWindowPane(I,O,A,j,q0),!TY(I)){let Z0=this.textures.sampleBuildingPalette(I,O),U0=Math.max(1.2,Math.min(m*0.86,s*0.94)),J0=Math.max(1.35,h*0.92),H0=e*0.52,W0=e*0.28,V0=A,z0=J0+0.06,l0=Math.min(g-0.04,d-0.04-z0*0.5),p0=new N0(U0+0.14,0.16,z0);p0.translate(V0,j+0.08,l0),Y.push(p0);let i0=Math.min(g-0.06,d-0.04-J0*0.5),c0=new N0(U0,H0,J0);IK(c0,Math.max(1,Math.round(U0*0.5)),1),y8(c0,Z0.wallHex),c0.translate(V0,j+0.12+H0*0.5,i0),F.push(c0);let $J=Math.max(0.28,Math.min(U0,J0)*0.28),FJ=Math.max(U0,J0)*0.74,e0=new b0($J,FJ,W0,4,1);e0.rotateY(Math.PI/4);let DJ=(U0+0.34)/(Math.max(U0,J0)*1.04),IJ=(J0+0.12)/(Math.max(U0,J0)*1.04);e0.scale(DJ,1,IJ);let TJ=FJ*Math.SQRT1_2*IJ,fJ=Math.min(i0,d-0.04-TJ);IK(e0,Math.max(1,Math.round(U0*0.65)),Math.max(1,Math.round(J0*0.65))),y8(e0,Z0.roofHex),e0.translate(V0,j+0.12+H0+W0*0.48,fJ),N.push(e0);let b=Math.max(0.4,$J*1.35*DJ),YJ=new N0(b,0.11,0.16);y8(YJ,Z0.accentHex),YJ.translate(V0,j+0.12+H0+W0+0.02,fJ),V.push(YJ),k(V0,j+0.014,g,U0*1.12,J0*1.12)}else k(A,j+0.014,d-0.35,Math.max(1.2,m*0.72),Math.max(1,h*0.7));this.collectLightAnchor(I,A,j,d)}for(let[R,B]of E){let I=oJ(B,!1,!0);for(let O of B)O.dispose();if(I){let O=new x(this.trackGeo(I),this.textures.getLitAtlasMaterial(R,"bldg"));O.castShadow=!1,O.receiveShadow=!1,RJ(O),this.buildingsGroup.add(O)}}if(Y.length>0){let R=oJ(Y,!1,!1);for(let B of Y)B.dispose();if(R){let B=this.trackMat(new g0({color:6709594})),I=new x(this.trackGeo(R),B);I.receiveShadow=!0,RJ(I),this.buildingsGroup.add(I)}}if(F.length>0){let R=oJ(F,!0,!0);for(let B of F)B.dispose();if(R){let B=this.trackMat(new g0({map:this.textures.getNeutralWallTexture(),vertexColors:!0})),I=new x(this.trackGeo(R),B);I.castShadow=!0,I.receiveShadow=!0,RJ(I),this.buildingsGroup.add(I)}}if(N.length>0){let R=oJ(N,!0,!0);for(let B of N)B.dispose();if(R){let B=this.trackMat(new g0({map:this.textures.getNeutralRoofTexture(),vertexColors:!0})),I=new x(this.trackGeo(R),B);I.castShadow=!0,I.receiveShadow=!0,RJ(I),this.buildingsGroup.add(I)}}if(V.length>0){let R=oJ(V,!0,!1);for(let B of V)B.dispose();if(R){let B=this.trackMat(new g0({vertexColors:!0})),I=new x(this.trackGeo(R),B);RJ(I),this.buildingsGroup.add(I)}}for(let R=0;R<Q.length;R++){let B=Q[R],I=B.sprite;if(!I)continue;let O=UJ(B.x+(B.offX??0)),A=QJ(B.y+(B.offY??0)),C=this.tileBaseY(B.x,B.y,K);if(I.endsWith("wooden_bench.png")){X.push({wx:O,by:C,wz:A}),k(O,C+0.014,A,1.32,0.56);continue}if(I.endsWith("kappa_cable_tower.png")){q.push({wx:O,by:C,wz:A});continue}let j=$.get(I);if(this.bespokeBuilder){let d=this.bespokeBuilder(B,O,C,A,j,this.textures);if(d){RJ(d),this.propsGroup.add(d),this.collectLightAnchor(I,O,C,A);continue}}if(!j)continue;let T=j.w/Z9,w=j.h/Z9,p=PY(I),S=CY(I),u=I.endsWith("yukari_gap_rift.png"),s=((B.x*73+B.y*137+R*19&31)-15.5)*0.0029,h=A+s;if(p){let d=new PJ(T,w);this.textures.applySpriteRefUV(d,j,Boolean(B.flipX)),d.rotateX(-Math.PI/2);let g=C<kJ-0.05?C+0.068:C+0.038;if(S){let m=new x(this.trackGeo(d),this.textures.getFlatDecalAtlasMaterial(j.img));m.position.set(O,g,A),m.renderOrder=4,this.propsGroup.add(m),this.flatBobbers.push({mesh:m,baseY:g,phase:B.x*0.9+B.y*0.5})}else{d.translate(O,g,A);let m=D.get(j.img);if(!m)m=[],D.set(j.img,m);m.push(d)}}else if(SY(I)){let d=I.endsWith("notice_board.png")||I.endsWith("ema_wish_rack.png")?0.08:0,g=new PJ(T,w);this.textures.applySpriteRefUV(g,j,Boolean(B.flipX)),g.translate(O,C+w*0.5,h+d);let m=L.get(j.img);if(!m)m=[],L.set(j.img,m);if(m.push(g),!u&&C>=kJ-0.05)k(O,C+0.014,A,Math.max(0.45,T*0.58),Math.max(0.38,T*0.4))}else{let d=this.textures.getDrawableDimensions(j.img),g=0.25/d.w,m=0.25/d.h,e=j.sx/d.w+g,q0=(j.sx+j.w)/d.w-g;if(B.flipX){let U0=e;e=q0,q0=U0}let o=j.sy/d.h+m,r=(j.sy+j.h)/d.h-m,Z0=G.get(j.img);if(!Z0)Z0=[],G.set(j.img,Z0);if(Z0.push({wx:O,wy:C+w*0.5,wz:h,w:T,h:w,u0:e,vTop:o,u1:q0,vBot:r,bobPhase:S?B.x*0.9+B.y*0.4:-1000,unlit:u}),!u&&C>=kJ-0.05&&K&&iJ(K,B.x,B.y)!=="R")k(O,C+0.014,A,Math.max(0.45,T*0.56),Math.max(0.38,T*0.4))}this.collectLightAnchor(I,O,C,A)}for(let[R,B]of L){let I=oJ(B,!1,!0);for(let O of B)O.dispose();if(I){let O=new x(this.trackGeo(I),this.textures.getLitAtlasMaterial(R,"prop"));O.castShadow=!1,O.receiveShadow=!1,RJ(O),this.propsGroup.add(O)}}for(let[R,B]of D){let I=oJ(B,!1,!0);for(let O of B)O.dispose();if(I){let O=new x(this.trackGeo(I),this.textures.getFlatDecalAtlasMaterial(R));O.renderOrder=4,O.castShadow=!1,O.receiveShadow=!1,RJ(O),this.propsGroup.add(O)}}for(let[R,B]of G){let I=B.filter((A)=>!A.unlit),O=B.filter((A)=>A.unlit);if(I.length>0)this.emitInstancedBillboards(R,I,!1);if(O.length>0)this.emitInstancedBillboards(R,O,!0)}if(X.length>0)this.emitInstancedBenches(X);if(q.length>0)this.emitInstancedCableTowers(q);if(W.length>0){let R=this.trackInst(new yJ(this.shadowGeo,this.shadowMat,W.length));for(let B=0;B<W.length;B++)R.setMatrixAt(B,W[B]);R.renderOrder=1,R.frustumCulled=!1,RJ(R),this.propsGroup.add(R)}}emitInstancedBillboards(J,Q,$){let K=Q.length;if(K===0)return;let Z=this.trackGeo(new PJ(1,1)),U=new Float32Array(K*2),H=new Float32Array(K*4),W=new Float32Array(K);for(let N=0;N<K;N++){let V=Q[N];U[N*2]=V.w,U[N*2+1]=V.h,H[N*4]=V.u0,H[N*4+1]=V.vTop,H[N*4+2]=V.u1,H[N*4+3]=V.vBot,W[N]=V.bobPhase}Z.setAttribute("aSize",new Z8(U,2)),Z.setAttribute("aUvRect",new Z8(H,4)),Z.setAttribute("aBobPhase",new Z8(W,1));let X={uCamYaw:{value:0},uBobTime:{value:0}};this.billboardUniforms.push(X);let q=this.textures.getTextureForDrawable(J),E=this.trackMat($?new h0({map:q,alphaTest:0.42,transparent:!1,side:zJ}):new g0({map:q,alphaTest:0.42,transparent:!1,side:zJ}));E.onBeforeCompile=(N)=>{N.uniforms.uCamYaw=X.uCamYaw,N.uniforms.uBobTime=X.uBobTime;let V=`attribute vec2 aSize;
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
             if (aBobPhase > -900.0) transformed.y += sin(uBobTime + aBobPhase) * 0.055;`);if(!$)V=V.replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(sin(uCamYaw), 0.0, cos(uCamYaw));");N.vertexShader=V},E.customProgramCacheKey=()=>$?"hd2d_inst_billboard_unlit_v1":"hd2d_inst_billboard_v1";let Y=this.trackInst(new yJ(Z,E,K)),F=new EJ;for(let N=0;N<K;N++){let V=Q[N];F.position.set(V.wx,V.wy,V.wz),F.rotation.set(0,0,0),F.scale.set(1,1,1),F.updateMatrix(),Y.setMatrixAt(N,F.matrix)}Y.castShadow=!1,Y.receiveShadow=!1,Y.frustumCulled=!1,RJ(Y),this.propsGroup.add(Y)}emitInstancedBenches(J){let Q=[],$=new N0(1.24,0.06,0.16);$.translate(0,0.34,0.08);let K=new N0(1.24,0.06,0.16);K.translate(0,0.34,-0.1);let Z=new N0(1.24,0.11,0.05);Z.rotateX(-0.14),Z.translate(0,0.54,-0.2);let U=new N0(1.24,0.11,0.05);U.rotateX(-0.14),U.translate(0,0.68,-0.22),Q.push($,K,Z,U);let H=[];for(let E of[-0.52,0.52]){let Y=new N0(0.06,0.34,0.06);Y.translate(E,0.17,0.14);let F=new N0(0.06,0.72,0.06);F.translate(E,0.36,-0.18);let N=new N0(0.06,0.05,0.38);N.translate(E,0.48,-0.02),H.push(Y,F,N)}let W=oJ(Q,!1,!1),X=oJ(H,!1,!1);for(let E of Q)E.dispose();for(let E of H)E.dispose();let q=new EJ;if(W){let E=this.trackMat(new g0({color:10117684})),Y=this.trackInst(new yJ(this.trackGeo(W),E,J.length));for(let F=0;F<J.length;F++){let N=J[F];q.position.set(N.wx,N.by,N.wz),q.rotation.set(0,0,0),q.scale.set(1,1,1),q.updateMatrix(),Y.setMatrixAt(F,q.matrix)}Y.castShadow=!0,Y.receiveShadow=!0,Y.frustumCulled=!1,RJ(Y),this.propsGroup.add(Y)}if(X){let E=this.trackMat(new g0({color:3359061})),Y=this.trackInst(new yJ(this.trackGeo(X),E,J.length));for(let F=0;F<J.length;F++){let N=J[F];q.position.set(N.wx,N.by,N.wz),q.rotation.set(0,0,0),q.scale.set(1,1,1),q.updateMatrix(),Y.setMatrixAt(F,q.matrix)}Y.castShadow=!1,Y.receiveShadow=!0,Y.frustumCulled=!1,RJ(Y),this.propsGroup.add(Y)}}emitInstancedCableTowers(J){let K=new N0(1.25,0.22,1.15);K.translate(0,0.11,0);let Z=[];for(let[N,V]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let L=new N0(0.11,4.1,0.11);L.rotateZ(N*0.055),L.rotateX(-V*0.055),L.translate(N*0.3,2.23,V*0.3),Z.push(L)}for(let N of[0.3,0.62,0.9]){let V=1.08-N*0.34,L=new N0(0.76*V,0.09,0.76*V);L.translate(0,0.2+4.1*N,0),Z.push(L)}let U=oJ(Z,!1,!1);for(let N of Z)N.dispose();let H=[],W=new N0(0.98,0.14,0.24);W.translate(0,4.35,0),H.push(W);let X=new b0(0.32,0.32,0.1,12);X.rotateX(Math.PI/2),X.translate(0,4.43,0),H.push(X);for(let N of[-0.38,0.38]){let V=new b0(0.18,0.18,0.08,10);V.rotateX(Math.PI/2),V.translate(N,4.39,0),H.push(V)}let q=oJ(H,!1,!1);for(let N of H)N.dispose();let E=new VJ(0.15,8,6);E.translate(-0.46,1.65,0.32);let Y=new EJ,F=(N,V,L)=>{if(!N)return;let D=this.trackInst(new yJ(this.trackGeo(N),this.trackMat(V),J.length));for(let G=0;G<J.length;G++){let M=J[G];Y.position.set(M.wx,M.by,M.wz),Y.rotation.set(0,0,0),Y.scale.set(1,1,1),Y.updateMatrix(),D.setMatrixAt(G,Y.matrix)}D.castShadow=L,D.receiveShadow=!0,D.frustumCulled=!1,RJ(D),this.propsGroup.add(D)};F(K,new g0({color:8737580}),!0),F(U,new g0({color:6044190}),!0),F(q,new f0({color:14251782,roughness:0.35,metalness:0.65}),!1),F(E,new h0({color:3462041}),!1)}rebuildDoors(){for(let X of this.doorsGroup.children)if(X instanceof yJ)X.dispose();this.clearGroup(this.doorsGroup);for(let X of this.doorGeos)X.dispose();for(let X of this.doorMats)X.dispose();this.doorGeos.length=0,this.doorMats.length=0,this.doorChevronsInst=null;let J=[];for(let X of zH)if(X.buildingId)J.push(X.returnDoor);for(let X of PH())J.push({x:X.door.x,y:X.door.y});if(J.length===0)return;let Q=new PJ(0.76,0.5);Q.rotateX(-Math.PI/2);let $=new mJ(0.16,0.28,4);$.rotateX(-Math.PI/2),this.doorGeos.push(Q,$);let K=new h0({color:16436245,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Z=new h0({color:16707722,transparent:!0,opacity:0.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.doorMats.push(K,Z);let U=new yJ(Q,K,J.length),H=new yJ($,Z,J.length),W=new EJ;for(let X=0;X<J.length;X++){let q=J[X],E=UJ(q.x),Y=QJ(q.y);W.position.set(E,0.03,Y),W.rotation.set(0,0,0),W.scale.set(1,1,1),W.updateMatrix(),U.setMatrixAt(X,W.matrix),W.position.set(E,0.05,Y-0.04),W.updateMatrix(),H.setMatrixAt(X,W.matrix)}U.renderOrder=3,H.renderOrder=4,U.frustumCulled=!1,H.frustumCulled=!1,RJ(U),this.doorsGroup.add(U,H),this.doorChevronsInst=H}tileBaseY(J,Q,$){if(!$)return kJ;let K=iJ($,J,Q);if(K==="W")return F9;if(K==="B"||K==="R")return B9;return kJ}collectLightAnchor(J,Q,$,K){if(J.endsWith("paper_lantern_post.png"))this.lightAnchors.push({x:Q,y:$+1.35,z:K,color:16762477,intensity:1,kind:"lantern"});else if(J.endsWith("stone_lantern.png"))this.lightAnchors.push({x:Q,y:$+0.85,z:K,color:16766340,intensity:0.78,kind:"lantern"});else if(J.endsWith("autumn_bonfire.png"))this.lightAnchors.push({x:Q,y:$+0.7,z:K,color:16743209,intensity:1.5,kind:"bonfire"});else if(J.endsWith("witch_cauldron.png"))this.lightAnchors.push({x:Q,y:$+0.65,z:K,color:12616956,intensity:1.1,kind:"cauldron"});else if(J.endsWith("outside_vending.png"))this.lightAnchors.push({x:Q,y:$+1,z:K+0.25,color:8246268,intensity:1.15,kind:"vending"});else if(J.endsWith("festival_dango_stall.png")||J.endsWith("kingyo_stall.png")||J.endsWith("festival_yagura.png")||J.endsWith("mystia_izakaya.png"))this.lightAnchors.push({x:Q,y:$+1.5,z:K+0.2,color:16628340,intensity:1.25,kind:"stall"})}update(J,Q,$,K,Z=null,U=0){for(let X=0;X<this.windowMats.length;X++)this.windowMats[X].opacity=U;this.windowGroup.visible=U>0.02;let H=Q*0.0022;for(let X=0;X<this.billboardUniforms.length;X++){let q=this.billboardUniforms[X];q.uCamYaw.value=$,q.uBobTime.value=H}for(let X=0;X<this.flatBobbers.length;X++){let q=this.flatBobbers[X];q.mesh.position.y=q.baseY+Math.sin(H+q.phase)*0.022}let W=0.55+0.35*Math.sin(Q*0.005);if(this.doorMats.length>=2)this.doorMats[0].opacity=W*0.28,this.doorMats[1].opacity=W*0.92;if(this.doorChevronsInst)this.doorChevronsInst.position.y=Math.abs(Math.sin(Q*0.005))*0.035;if(K&&J<K.until){let X=Math.max(0,Math.min(1,(K.until-J)/450)),q=0.7+(1-X)*1.15,Y=(Z?iJ(Z,K.x,K.y):"")==="B"?B9+0.048:0.048;this.clickRingMesh.visible=!0,this.clickRingMesh.position.set(UJ(K.x),Y,QJ(K.y)),this.clickRingMesh.scale.setScalar(q),this.clickRingMat.color.setHex(K.ok?16777215:15680580),this.clickRingMat.opacity=X*0.9}else this.clickRingMesh.visible=!1}dispose(){for(let J of this.windowTextures)J.dispose();for(let J of this.doorsGroup.children)if(J instanceof yJ)J.dispose();this.clearGroup(this.buildingsGroup),this.clearGroup(this.propsGroup),this.clearGroup(this.doorsGroup),this.disposeOwned();for(let J of this.doorGeos)J.dispose();for(let J of this.doorMats)J.dispose();this.doorGeos.length=0,this.doorMats.length=0,this.shadowGeo.dispose(),this.shadowMat.dispose(),this.clickRingMesh.geometry.dispose(),this.clickRingMat.dispose()}}var jY=[15680580,16347926,16436245,2278750,3718648,6514417,14239471],vY=8,SH=180,wH=48;class CK{group=new j0;spellRings=[];spellOrbs;trailOrbs;flandreWings;rabbits=[];kois=[];dolls=[];myons=[];crows=[];periscopeGroup;wakasagiRing;dummy=new EJ;tmpColor=new k0;ownedGeos=[];ownedMats=[];constructor(){this.group.name="Fx3D";let J=this.trackGeo(new T8(1,0.055,8,28));J.rotateX(Math.PI/2);for(let D=0;D<vY;D++){let G=this.trackMat(new h0({color:16007006,transparent:!0,opacity:0,blending:X9,depthWrite:!1})),M=new x(J,G);M.visible=!1,this.group.add(M),this.spellRings.push({mesh:M,mat:G})}let Q=this.trackGeo(new L9(0.16,0)),$=this.trackMat(new h0({color:16777215,transparent:!0,opacity:0.94,blending:X9,depthWrite:!1}));this.spellOrbs=new yJ(Q,$,SH),this.spellOrbs.frustumCulled=!1,this.spellOrbs.count=0,this.group.add(this.spellOrbs);let K=this.trackGeo(new L9(0.11,0)),Z=this.trackMat(new h0({color:16777215,transparent:!0,opacity:0.9,blending:X9,depthWrite:!1}));this.trailOrbs=new yJ(K,Z,wH),this.trailOrbs.frustumCulled=!1,this.trailOrbs.count=0,this.group.add(this.trailOrbs),this.flandreWings=new j0;let U=this.trackGeo(new L9(0.11,0)),H=this.trackMat(new h0({color:1973067})),W=this.trackGeo(new N0(1.5,0.035,0.035)),X=new x(W,H);X.position.set(0,0.72,-0.18),this.flandreWings.add(X);for(let D=-1;D<=1;D+=2)for(let G=0;G<7;G++){let M=this.trackMat(new h0({color:jY[G],transparent:!0,opacity:0.92})),k=new x(U,M);k.position.set(D*(0.28+G*0.14),0.56+Math.sin(G/6*Math.PI)*0.28,-0.2),k.scale.set(0.75,1.35,0.75),this.flandreWings.add(k)}this.flandreWings.visible=!1,this.group.add(this.flandreWings),this.periscopeGroup=new j0;let q=this.trackMat(new f0({color:14251782,roughness:0.35,metalness:0.65})),E=this.trackMat(new h0({color:3718648})),Y=new x(this.trackGeo(new b0(0.08,0.09,0.85,8)),q);Y.position.set(0,0.4,0);let F=new x(this.trackGeo(new N0(0.24,0.18,0.18)),q);F.position.set(0.06,0.82,0);let N=new x(this.trackGeo(new VJ(0.075,8,6)),E);N.position.set(0.18,0.82,0),this.periscopeGroup.add(Y,F,N),this.periscopeGroup.visible=!1,this.group.add(this.periscopeGroup);let V=this.trackGeo(new Y9(0.46,0.58,22));V.rotateX(-Math.PI/2);let L=this.trackMat(new h0({color:6809849,transparent:!0,opacity:0.62,blending:X9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));this.wakasagiRing=new x(V,L),this.wakasagiRing.visible=!1,this.wakasagiRing.renderOrder=2,this.group.add(this.wakasagiRing)}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}ensureRabbitPool(J){if(this.rabbits.length>=J)return;let Q=this.trackMat(new g0({color:16317180})),$=this.trackMat(new g0({color:16361684})),K=this.trackGeo(new VJ(0.18,8,6)),Z=this.trackGeo(new VJ(0.13,8,6)),U=this.trackGeo(new N0(0.05,0.22,0.05)),H=this.trackGeo(new VJ(0.07,6,5));while(this.rabbits.length<J){let W=new j0,X=new x(K,Q);X.scale.set(1.15,0.9,0.95),X.position.set(0,0.16,0);let q=new x(Z,Q);q.position.set(0.14,0.28,0);let E=new x(U,$);E.position.set(0.12,0.44,-0.05);let Y=new x(U,$);Y.position.set(0.12,0.44,0.05);let F=new x(H,Q);F.position.set(-0.2,0.16,0),W.add(X,q,E,Y,F),this.group.add(W),this.rabbits.push({root:W})}}ensureKoiPool(J,Q){if(this.kois.length>=J)return;let $=this.trackGeo(new mJ(0.11,0.42,6));$.rotateZ(-Math.PI/2);let K=this.trackGeo(new mJ(0.09,0.18,4));K.rotateZ(Math.PI/2);while(this.kois.length<J){let Z=this.kois.length,U=new j0,H=this.trackMat(new g0({color:Q?.[Z]?.color??16347926})),W=new x($,H),X=new x(K,H);X.position.set(-0.24,0,0),U.add(W,X),this.group.add(U),this.kois.push({root:U,bodyMat:H})}}ensureDollPool(J){if(this.dolls.length>=J)return;let Q=this.trackMat(new g0({color:16638023})),$=this.trackGeo(new mJ(0.16,0.34,8)),K=this.trackGeo(new VJ(0.11,8,6));while(this.dolls.length<J){let Z=new j0,U=this.trackMat(new g0({color:this.dolls.length%2===0?3900150:15485081})),H=new x($,U);H.position.set(0,0.17,0);let W=new x(K,Q);W.position.set(0,0.4,0),Z.add(H,W),this.group.add(Z),this.dolls.push({root:Z})}}ensureMyonPool(J){if(this.myons.length>=J)return;let Q=this.trackGeo(new VJ(0.16,10,8)),$=this.trackMat(new h0({color:15661311,transparent:!0,opacity:0.88}));while(this.myons.length<J){let K=new j0;K.rotation.order="YXZ";for(let[Z,U,H]of[[0,0,1],[0.15,0.03,0.78],[0.29,0.08,0.55],[0.41,0.15,0.36],[0.5,0.24,0.2]]){let W=new x(Q,$);W.position.set(0,U,Z),W.scale.setScalar(H),K.add(W)}this.group.add(K),this.myons.push(K)}}ensureCrowPool(J){if(this.crows.length>=J)return;let Q=this.trackMat(new g0({color:1579035})),$=this.trackGeo(new N0(0.42,0.12,0.18)),K=this.trackGeo(new N0(0.22,0.04,0.46));while(this.crows.length<J){let Z=new j0,U=new x($,Q),H=new x(K,Q);H.position.set(0,0.02,-0.26);let W=new x(K,Q);W.position.set(0,0.02,0.26),Z.add(U,H,W),this.group.add(Z),this.crows.push({root:Z,wingL:H,wingR:W})}}update(J,Q,$,K,Z,U,H,W,X){if(H){let q=H.get3DState();for(let Y=0;Y<this.spellRings.length;Y++){let F=this.spellRings[Y],N=q.rings[Y];if(!N||!N.active){F.mesh.visible=!1;continue}let V=Math.min(1,N.age/Math.max(0.01,N.maxAge)),L=F6(N.px,N.py,$),D=zK[N.styleIdx]??zK[0];F.mesh.visible=!0,F.mesh.position.set(L.x,0.35+V*1.4,L.z),F.mesh.scale.setScalar(0.35+V*2.8),F.mat.color.set(D.ringColor),F.mat.opacity=(1-V)*0.88}let E=0;for(let Y=0;Y<q.particles.length&&E<SH;Y++){let F=q.particles[Y];if(!F.active)continue;let N=Math.min(1,F.age/Math.max(0.01,F.maxAge)),V=F6(F.px,F.py,$),L=0.65+Math.sin(N*Math.PI)*2.35+Y%5*0.14;this.dummy.position.set(V.x,L,V.z),this.dummy.rotation.set(N*4,N*5+Y,0);let D=Math.max(0.1,(1-N*0.75)*(0.75+F.size*0.08));this.dummy.scale.setScalar(D),this.dummy.updateMatrix(),this.spellOrbs.setMatrixAt(E,this.dummy.matrix),this.tmpColor.set(F.color),this.spellOrbs.setColorAt(E,this.tmpColor),E++}if(this.spellOrbs.count=E,E>0){if(this.spellOrbs.instanceMatrix.needsUpdate=!0,this.spellOrbs.instanceColor)this.spellOrbs.instanceColor.needsUpdate=!0}}else{for(let q of this.spellRings)q.mesh.visible=!1;this.spellOrbs.count=0}if(W){let q=W.getTrail(),E=W.get3DTrailParticles(),Y=0;for(let F=0;F<E.length&&Y<wH;F++){let N=E[F];if(!N.active)continue;let V=Math.min(1,N.age/Math.max(0.01,N.maxAge)),L=F6(N.px,N.py,$);this.dummy.position.set(L.x,0.32+V*0.95,L.z),this.dummy.rotation.set(0,J*0.005+F,V*2),this.dummy.scale.setScalar(Math.max(0.15,(1-V)*1.15)),this.dummy.updateMatrix(),this.trailOrbs.setMatrixAt(Y,this.dummy.matrix),this.tmpColor.set(N.color),this.trailOrbs.setColorAt(Y,this.tmpColor),Y++}if(this.trailOrbs.count=Y,Y>0){if(this.trailOrbs.instanceMatrix.needsUpdate=!0,this.trailOrbs.instanceColor)this.trailOrbs.instanceColor.needsUpdate=!0}if(q==="flandre"&&!U)this.flandreWings.visible=!0,this.flandreWings.position.set(UJ(K),kJ+Math.sin(J*0.005)*0.06,QJ(Z)),this.flandreWings.rotation.y=Q;else this.flandreWings.visible=!1}else this.trailOrbs.count=0,this.flandreWings.visible=!1;if(X){let q=X.get3DState(),E=32;this.ensureRabbitPool(q.rabbits.length);for(let Y=0;Y<q.rabbits.length;Y++){let F=q.rabbits[Y],N=this.rabbits[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){N.root.visible=!1;continue}N.root.visible=!0;let V=F.hopping?Math.min(1,F.hopAge/Math.max(0.05,F.hopDur)):0,L=F.hopping?Math.sin(V*Math.PI)*0.42:0;N.root.position.set(UJ(F.x),kJ+L,QJ(F.y)),N.root.rotation.y=F.facingX>=0?0:Math.PI}this.ensureKoiPool(q.kois.length,q.kois);for(let Y=0;Y<q.kois.length;Y++){let F=q.kois[Y],N=this.kois[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){N.root.visible=!1;continue}N.root.visible=!0,N.root.position.set(UJ(F.x),F9+0.035,QJ(F.y)),N.root.rotation.y=-F.heading}if(q.periscope.active){let Y=UJ(q.periscope.x),F=QJ(q.periscope.y),N=Math.min(1,q.periscope.age/Math.max(0.1,q.periscope.dur)),V=Math.sin(N*Math.PI);this.periscopeGroup.visible=!0,this.periscopeGroup.position.set(Y,F9-0.35+V*0.65,F),this.periscopeGroup.rotation.y=Math.sin(J*0.003)*1.4}else this.periscopeGroup.visible=!1;if(q.wakasagi.active){let Y=UJ(q.wakasagi.x),F=QJ(q.wakasagi.y),N=Math.min(1,q.wakasagi.age/Math.max(0.1,q.wakasagi.dur)),V=Math.sin(N*Math.PI);this.wakasagiRing.visible=!0,this.wakasagiRing.position.set(Y,F9+0.045,F),this.wakasagiRing.scale.setScalar(0.65+V*1.45)}else this.wakasagiRing.visible=!1;this.ensureDollPool(q.dolls.length);for(let Y=0;Y<q.dolls.length;Y++){let F=q.dolls[Y],N=this.dolls[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){N.root.visible=!1;continue}N.root.visible=!0,N.root.position.set(UJ(F.x),0.72+Math.sin(J*0.004+F.phase)*0.16,QJ(F.y)),N.root.rotation.y=J*0.0025+Y}this.ensureMyonPool(q.myons.length);for(let Y=0;Y<q.myons.length;Y++){let F=q.myons[Y],N=this.myons[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){N.visible=!1;continue}N.visible=!0,N.position.set(UJ(F.x),0.95+Math.sin(J*0.003+F.phase)*0.32,QJ(F.y));let V=F.speed>=0?1:-1;N.rotation.y=Math.atan2(Math.sin(F.angle)*V,Math.cos(F.angle)*V),N.scale.setScalar(0.92+0.12*Math.sin(J*0.005+F.phase))}this.ensureCrowPool(q.crows.length);for(let Y=0;Y<q.crows.length;Y++){let F=q.crows[Y],N=this.crows[Y];if(Math.abs(F.x-K)>42||Math.abs(F.y-Z)>42){N.root.visible=!1;continue}N.root.visible=!0,N.root.position.set(UJ(F.x),6.2+Math.sin(J*0.002+Y)*0.45,QJ(F.y)),N.root.rotation.y=Math.atan2(F.vy,F.vx);let V=Math.sin(F.flapPhase*2.2)*0.55;N.wingL.rotation.x=V,N.wingR.rotation.x=-V}}}dispose(){this.spellOrbs.dispose(),this.trailOrbs.dispose();for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();this.ownedGeos.length=0,this.ownedMats.length=0}}class PK{geos=[];mats=[];texs=[];sharedMats={};clockFaceTex=null;buntingTex=null;trackGeo(J){return this.geos.push(J),J}trackMat(J){return this.mats.push(J),J}mat(J,Q){let $=this.sharedMats[J];if(!$)$=this.trackMat(Q()),this.sharedMats[J]=$;return $}getClockFaceTexture(){if(this.clockFaceTex)return this.clockFaceTex;let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#fef3c7",Q.beginPath(),Q.arc(32,32,30,0,Math.PI*2),Q.fill(),Q.strokeStyle="#78350f",Q.lineWidth=4,Q.stroke(),Q.fillStyle="#1c1917";for(let K=0;K<12;K++){let Z=K/12*Math.PI*2;Q.fillRect(30+Math.cos(Z)*22,30+Math.sin(Z)*22,4,4)}Q.strokeStyle="#1c1917",Q.lineWidth=3,Q.beginPath(),Q.moveTo(32,32),Q.lineTo(20,22),Q.moveTo(32,32),Q.lineTo(46,20),Q.stroke();let $=new LJ(J);return $.colorSpace=AJ,$.magFilter=s0,$.minFilter=s0,this.texs.push($),this.clockFaceTex=$,$}getBuntingTexture(){if(this.buntingTex)return this.buntingTex;let J=document.createElement("canvas");J.width=64,J.height=32;let Q=J.getContext("2d");for(let K=0;K<64;K+=8)Q.fillStyle=K/8%2===0?"#dc2626":"#fafaf9",Q.fillRect(K,0,8,32);Q.fillStyle="#991b1b",Q.fillRect(0,0,64,3),Q.fillRect(0,29,64,3);let $=new LJ(J);return $.colorSpace=AJ,$.magFilter=s0,$.minFilter=s0,this.texs.push($),this.buntingTex=$,$}build(J,Q,$,K,Z,U){let H=J.sprite;if(!H)return null;if(H.endsWith("floating_torii.png"))return this.buildFloatingTorii(Q,$,K);if(H.endsWith("scarlet_clock_tower.png"))return this.buildScarletClockTower(Q,$,K);if(H.endsWith("myouren_bell_pavilion.png"))return this.buildBellPavilion(Q,$,K);if(H.endsWith("hisoutensoku_statue.png"))return this.buildHisoutensoku(Q,$,K);if(H.endsWith("festival_yagura.png"))return this.buildFestivalYagura(Q,$,K);if(H.endsWith("kappa_catapult.png"))return this.buildKappaCatapult(Q,$,K);if(H.endsWith("hakurei_shrine.png")&&Z)return this.buildHakureiShrine(Q,$,K,Z,U);if(H.endsWith("boundary_hall.png")&&Z)return this.buildBoundaryHall(Q,$,K,Z,U);return null}buildFloatingTorii(J,Q,$){let K=new j0;K.position.set(J,Q,$);let Z=this.mat("vermilion",()=>new f0({color:13380388,roughness:0.55})),U=this.mat("toriiCap",()=>new f0({color:2237738,roughness:0.75})),H=this.mat("stone",()=>new f0({color:7041664,roughness:0.92})),W=this.mat("gold",()=>new f0({color:16106818,roughness:0.35,metalness:0.65})),X=this.mat("rope",()=>new f0({color:14069867,roughness:0.9})),q=this.mat("paper",()=>new f0({color:16317180,roughness:0.85})),E=this.mat("foam",()=>new h0({color:14742270,transparent:!0,opacity:0.58,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Y=this.trackGeo(new b0(0.19,0.23,3.35,10)),F=this.trackGeo(new b0(0.32,0.38,0.65,8)),N=this.trackGeo(new Y9(0.36,0.56,16));N.rotateX(-Math.PI/2);for(let B of[-1.05,1.05]){let I=new x(F,H);I.position.set(B,0.3,0);let O=new x(Y,Z);O.position.set(B,1.95,0),O.castShadow=!0;let A=new x(N,E);A.position.set(B,0.04,0),A.renderOrder=2,K.add(I,O,A)}let V=new x(this.trackGeo(new N0(3.15,0.24,0.24)),Z);V.position.set(0,2.75,0),V.castShadow=!0;let L=new x(this.trackGeo(new N0(3.65,0.28,0.36)),Z);L.position.set(0,3.48,0),L.castShadow=!0;let D=new x(this.trackGeo(new N0(3.82,0.14,0.42)),U);D.position.set(0,3.68,0);for(let B of[-1.88,1.88]){let I=new x(this.trackGeo(new N0(0.45,0.16,0.4)),U);I.position.set(B,3.74,0),I.rotation.z=B<0?-0.28:0.28,K.add(I)}let G=new x(this.trackGeo(new N0(0.48,0.64,0.14)),W);G.position.set(0,3.12,0);let M=new x(this.trackGeo(new N0(0.36,0.5,0.16)),U);M.position.set(0,3.12,0);let k=new x(this.trackGeo(new b0(0.08,0.11,1.95,8)),X);k.rotation.z=Math.PI/2,k.position.set(0,2.52,0.12);let R=this.trackGeo(new N0(0.11,0.26,0.04));for(let B of[-0.55,-0.18,0.18,0.55]){let I=new x(R,q);I.position.set(B,2.32,0.14),I.rotation.z=B<0?0.12:-0.12,K.add(I)}return K.add(V,L,D,G,M,k),K}buildScarletClockTower(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.5);let Z=this.mat("scarletBrick",()=>new f0({color:9380914,roughness:0.82})),U=this.mat("scarletTrim",()=>new f0({color:14077890,roughness:0.88})),H=this.mat("scarletSlate",()=>new f0({color:2501691,roughness:0.68})),W=this.mat("gold",()=>new f0({color:16106818,roughness:0.35,metalness:0.65})),X=this.mat("clockFace",()=>new f0({map:this.getClockFaceTexture(),emissive:16708551,emissiveMap:this.getClockFaceTexture(),emissiveIntensity:0.45,roughness:0.4})),q=new x(this.trackGeo(new N0(2.35,1,2.05)),U);q.position.set(0,0.5,0),q.castShadow=!0,q.receiveShadow=!0;let E=new x(this.trackGeo(new N0(1.92,3.6,1.72)),Z);E.position.set(0,2.75,0),E.castShadow=!0,E.receiveShadow=!0;let Y=new x(this.trackGeo(new N0(2.24,0.24,2.02)),U);Y.position.set(0,4.58,0);let F=new x(this.trackGeo(new mJ(1.45,2.25,4)),H);F.rotation.y=Math.PI/4,F.position.set(0,5.8,0),F.castShadow=!0;let N=new x(this.trackGeo(new b0(0.03,0.08,0.85,6)),W);N.position.set(0,7.1,0);let V=this.trackGeo(new G9(0.56,18)),L=new x(V,X);L.position.set(0,3.72,0.88);let D=new x(V,X);D.position.set(0,3.72,-0.88),D.rotation.y=Math.PI;let G=new x(V,X);G.position.set(0.98,3.72,0),G.rotation.y=Math.PI/2;let M=new x(V,X);return M.position.set(-0.98,3.72,0),M.rotation.y=-Math.PI/2,K.add(q,E,Y,F,N,L,D,G,M),K}buildBellPavilion(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.45);let Z=this.mat("bellStone",()=>new f0({color:10265519,roughness:0.92})),U=this.mat("bellCedar",()=>new f0({color:7029286,roughness:0.85})),H=this.mat("bellSlate",()=>new f0({color:3359061,roughness:0.72})),W=this.mat("bronze",()=>new f0({color:4945766,roughness:0.42,metalness:0.58})),X=new x(this.trackGeo(new N0(2.7,0.36,2.3)),Z);X.position.set(0,0.18,0),X.receiveShadow=!0,X.castShadow=!0;let q=this.trackGeo(new b0(0.12,0.14,2.2,8));for(let[L,D]of[[-0.95,-0.78],[0.95,-0.78],[-0.95,0.78],[0.95,0.78]]){let G=new x(q,U);G.position.set(L,1.42,D),G.castShadow=!0,K.add(G)}let E=this.trackGeo(new b0(0.45,2.2,1.15,4));E.rotateY(Math.PI/4);let Y=new x(E,H);Y.scale.set(1.08,1,0.92),Y.position.set(0,2.98,0),Y.castShadow=!0;let F=new x(this.trackGeo(new VJ(0.46,12,8)),W);F.position.set(0,1.98,0);let N=new x(this.trackGeo(new b0(0.46,0.58,1.02,14)),W);N.position.set(0,1.48,0),N.castShadow=!0;let V=new x(this.trackGeo(new b0(0.06,0.06,0.55,6)),U);return V.position.set(0,2.35,0),K.add(X,Y,F,N,V),K}buildHisoutensoku(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.35);let Z=this.mat("hisouStone",()=>new f0({color:7041664,roughness:0.9})),U=this.mat("hisouIron",()=>new f0({color:4674921,roughness:0.55,metalness:0.45})),H=this.mat("hisouArmor",()=>new f0({color:9741240,roughness:0.5,metalness:0.4})),W=this.mat("vermilion",()=>new f0({color:13380388,roughness:0.55})),X=this.mat("hisouVisor",()=>new h0({color:16707722})),q=new x(this.trackGeo(new N0(2.3,0.5,1.9)),Z);q.position.set(0,0.25,0),q.receiveShadow=!0;let E=this.trackGeo(new N0(0.54,1.35,0.6)),Y=new x(E,U);Y.position.set(-0.46,1.15,0),Y.castShadow=!0;let F=new x(E,U);F.position.set(0.46,1.15,0),F.castShadow=!0;let N=new x(this.trackGeo(new N0(1.65,1.55,1.05)),H);N.position.set(0,2.55,0),N.castShadow=!0;let V=new x(this.trackGeo(new N0(0.85,0.52,1.12)),W);V.position.set(0,2.75,0);let L=this.trackGeo(new N0(0.45,1.45,0.52)),D=new x(L,U);D.position.set(-1.1,2.42,0),D.castShadow=!0;let G=new x(L,U);G.position.set(1.1,2.42,0),G.castShadow=!0;let M=new x(this.trackGeo(new N0(0.9,0.78,0.85)),H);M.position.set(0,3.72,0),M.castShadow=!0;let k=new x(this.trackGeo(new N0(0.16,0.52,0.92)),W);k.position.set(0,4.12,0);let R=new x(this.trackGeo(new N0(0.68,0.16,0.08)),X);return R.position.set(0,3.74,0.44),K.add(q,Y,F,N,V,D,G,M,k,R),K}buildFestivalYagura(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.45);let Z=this.mat("yaguraWood",()=>new f0({color:8736030,roughness:0.85})),U=this.mat("vermilion",()=>new f0({color:13380388,roughness:0.55})),H=this.mat("bunting",()=>new f0({map:this.getBuntingTexture(),roughness:0.85})),W=this.mat("taikoSkin",()=>new f0({color:16708551,roughness:0.8})),X=this.mat("festLantern",()=>new h0({color:16628340})),q=this.trackGeo(new N0(0.18,3.45,0.18));for(let[L,D]of[[-0.95,-0.82],[0.95,-0.82],[-0.95,0.82],[0.95,0.82]]){let G=new x(q,Z);G.position.set(L,1.72,D),G.castShadow=!0,K.add(G)}let E=new x(this.trackGeo(new N0(2.25,0.72,1.98)),H);E.position.set(0,1.85,0),E.castShadow=!0;let Y=new x(this.trackGeo(new b0(0.42,0.42,0.65,12)),Z);Y.rotation.x=Math.PI/2,Y.position.set(0,2.58,0);let F=new x(this.trackGeo(new b0(0.36,0.36,0.68,12)),W);F.rotation.x=Math.PI/2,F.position.set(0,2.58,0);let N=new x(this.trackGeo(new b0(0.35,1.95,0.88,4)),U);N.rotation.y=Math.PI/4,N.position.set(0,3.82,0),N.castShadow=!0;let V=this.trackGeo(new VJ(0.16,8,6));for(let[L,D]of[[-1.12,-0.96],[1.12,-0.96],[-1.12,0.96],[1.12,0.96]]){let G=new x(V,X);G.position.set(L,3.24,D),K.add(G)}return K.add(E,Y,F,N),K}buildKappaCatapult(J,Q,$){let K=new j0;K.position.set(J,Q,$);let Z=this.mat("catWood",()=>new g0({color:8145444})),U=this.mat("catTeal",()=>new g0({color:1013358})),H=this.mat("catBrass",()=>new f0({color:14251782,roughness:0.35,metalness:0.65})),W=this.mat("catCushion",()=>new g0({color:13117483})),X=this.mat("catWheel",()=>new g0({color:3876374})),q=new x(this.trackGeo(new N0(1.38,0.14,0.14)),Z);q.position.set(0,0.24,-0.34);let E=new x(this.trackGeo(new N0(1.38,0.14,0.14)),Z);E.position.set(0,0.24,0.34);let Y=new x(this.trackGeo(new N0(1.15,0.08,0.62)),U);Y.position.set(0,0.24,0),Y.castShadow=!0;let F=this.trackGeo(new b0(0.2,0.2,0.1,10));F.rotateX(Math.PI/2);let N=this.trackGeo(new b0(0.07,0.07,0.12,8));N.rotateX(Math.PI/2);for(let[O,A]of[[-0.45,-0.42],[-0.45,0.42],[0.45,-0.42],[0.45,0.42]]){let C=new x(F,X);C.position.set(O,0.2,A);let j=new x(N,H);j.position.set(O,0.2,A),K.add(C,j)}let V=this.trackGeo(new N0(0.11,0.85,0.11)),L=new x(V,Z);L.position.set(0.28,0.65,-0.32);let D=new x(V,Z);D.position.set(0.28,0.65,0.32);let G=new x(this.trackGeo(new N0(0.14,0.12,0.78)),H);G.position.set(0.28,1.02,0);let M=new x(this.trackGeo(new b0(0.16,0.16,0.66,10)),H);M.rotation.x=Math.PI/2,M.position.set(-0.18,0.38,0);let k=new j0;k.position.set(-0.18,0.38,0),k.rotation.z=0.62;let R=new x(this.trackGeo(new N0(1.18,0.1,0.12)),Z);R.position.set(-0.48,0.08,0),R.castShadow=!0;let B=new x(this.trackGeo(new b0(0.28,0.2,0.18,10)),H);B.position.set(-0.98,0.16,0);let I=new x(this.trackGeo(new VJ(0.22,10,8)),W);return I.scale.set(1,0.55,1),I.position.set(-0.98,0.22,0),k.add(R,B,I),K.add(q,E,Y,L,D,G,M,k),K}buildHakureiShrine(J,Q,$,K,Z){let U=new j0,H=$+0.42,W=H-1.05,X=K.w/Z9,q=K.h/Z9,E=this.trackGeo(new PJ(X,q));Z.applySpriteRefUV(E,K,!1);let Y=new x(E,Z.getLitAtlasMaterial(K.img,"bldg"));Y.position.set(J,Q+q*0.5,H+0.04),Y.castShadow=!1,Y.receiveShadow=!1,U.add(Y);let F=this.mat("vermilion",()=>new f0({color:13380388,roughness:0.55})),N=this.mat("hakureiRoof",()=>new f0({color:5191206,roughness:0.84})),V=this.mat("gold",()=>new f0({color:16106818,roughness:0.35,metalness:0.65})),L=this.mat("hakureiDeck",()=>new f0({color:9067835,roughness:0.88})),D=new x(this.trackGeo(new N0(5.1,0.36,1.9)),L);D.position.set(J,Q+0.18,H-1),D.receiveShadow=!0;let G=new x(this.trackGeo(new N0(4.5,2.2,1.8)),F);G.position.set(J,Q+1.45,H-1.02),G.castShadow=!0;let M=this.trackGeo(new b0(1.1,3.6,1.45,4));M.rotateY(Math.PI/4);let k=new x(M,N);k.scale.set(1.08,1,0.38),k.position.set(J,Q+3.22,H-1.1),k.castShadow=!0;let R=new x(this.trackGeo(new N0(3.4,0.18,0.24)),V);return R.position.set(J,Q+3.98,H-1.1),U.add(D,G,k,R),U}buildBoundaryHall(J,Q,$,K,Z){let U=new j0,H=$+0.42,W=K.w/Z9,X=K.h/Z9,q=this.trackGeo(new PJ(W,X));Z.applySpriteRefUV(q,K,!1);let E=new x(q,Z.getLitAtlasMaterial(K.img,"bldg"));E.position.set(J,Q+X*0.5,H+0.04),E.castShadow=!1,E.receiveShadow=!1,U.add(E);let Y=this.mat("bhWall",()=>new f0({color:15129285,roughness:0.85})),F=this.mat("vermilion",()=>new f0({color:13380388,roughness:0.55})),N=this.mat("bhRoof",()=>new f0({color:2372684,roughness:0.68,metalness:0.12})),V=this.mat("gold",()=>new f0({color:16106818,roughness:0.35,metalness:0.65})),L=new x(this.trackGeo(new N0(5.6,0.3,2)),Y);L.position.set(J,Q+0.15,H-1.04),L.receiveShadow=!0;let D=new x(this.trackGeo(new N0(5.2,2.3,1.92)),Y);D.position.set(J,Q+1.45,H-1.06),D.castShadow=!0;let G=this.trackGeo(new b0(1.8,4.1,1.05,4));G.rotateY(Math.PI/4);let M=new x(G,N);M.scale.set(1.04,1,0.36),M.position.set(J,Q+3.05,H-1.15),M.castShadow=!0;let k=new x(this.trackGeo(new b0(0.92,1.02,1.1,8)),F);k.position.set(J,Q+3.95,H-1.15),k.castShadow=!0;let R=new x(this.trackGeo(new mJ(1.26,1.05,8)),N);R.position.set(J,Q+4.95,H-1.15),R.castShadow=!0;let B=new x(this.trackGeo(new VJ(0.18,10,8)),V);return B.position.set(J,Q+5.56,H-1.15),U.add(L,D,M,k,R,B),U}clearGeometries(){for(let J of this.geos)J.dispose();this.geos.length=0}dispose(){this.clearGeometries();for(let J of this.mats)J.dispose();for(let J of this.texs)J.dispose();this.mats.length=0,this.texs.length=0,this.sharedMats={},this.clockFaceTex=null,this.buntingTex=null}}var yY=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,fY=`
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
`,jH=14871532,n6=14;function hY(J,Q,$){return b9(J,Q,J.height-1-$)}function N8(J){return J==="W"||J==="B"||J==="R"}function b9(J,Q,$){if(Q<0||$<0||Q>=J.width||$>=J.height)return"N";return J.rows[$]?.[Q]??"N"}class TK{group=new j0;landMesh=null;wallMesh=null;bridgeMesh=null;railGroup=new j0;horizonGroup=new j0;waterMesh;waterMat;terrainCanvas;terrainCtx;terrainTex;builtKey="";bakedTileRev=-1;curMoonGlow=0;tmpWaterA=new k0;tmpWaterB=new k0;tmpWaterC=new k0;horizonInst=null;horizonTex=null;treeYaw={value:0};horizonGeos=[];horizonMats=[];railGeos=[];railMats=[];mistTex;mistMat;mistInst;mistDummy=new EJ;constructor(){this.group.name="Terrain3D",this.terrainCanvas=document.createElement("canvas"),this.terrainCanvas.width=256,this.terrainCanvas.height=256,this.terrainCtx=this.terrainCanvas.getContext("2d",{alpha:!1}),this.terrainTex=new LJ(this.terrainCanvas),this.terrainTex.colorSpace=AJ,this.terrainTex.magFilter=s0,this.terrainTex.minFilter=s0,this.terrainTex.generateMipmaps=!1,this.waterMat=new q9({vertexShader:yY,fragmentShader:fY,transparent:!1,uniforms:{uTime:{value:0},uShallowColor:{value:new k0(4956372)},uDeepColor:{value:new k0(2647958)},uGlintColor:{value:new k0(14480639)},uMoonGlow:{value:0},uFogColor:{value:new k0(12115445)},uFogDensity:{value:0.0085}}});let J=new PJ(1,1);J.rotateX(-Math.PI/2),this.waterMesh=new x(J,this.waterMat),this.waterMesh.position.set(0,F9,0),this.waterMesh.renderOrder=1,this.group.add(this.waterMesh),this.group.add(this.railGroup),this.group.add(this.horizonGroup),this.mistTex=new LJ(yH()),this.mistTex.colorSpace=AJ,this.mistTex.magFilter=s0,this.mistMat=new h0({map:this.mistTex,transparent:!0,depthWrite:!1,side:zJ}),this.mistInst=new yJ(new PJ(1,1),this.mistMat,UQ.length),this.mistInst.frustumCulled=!1,this.mistInst.renderOrder=6,this.group.add(this.mistInst)}updateMist(J,Q,$,K){this.mistMat.opacity=0.8*$,this.mistMat.color.setHex(16777215).lerp(K,0.35);let Z=this.mistDummy;for(let U=0;U<UQ.length;U++){let H=UQ[U];Z.position.set(UJ(fH(U,J)),F9+0.55,QJ(H.y)),Z.rotation.set(-0.5,Q,0,"YXZ"),Z.scale.set(H.w,H.h,1),Z.updateMatrix(),this.mistInst.setMatrixAt(U,Z.matrix)}this.mistInst.instanceMatrix.needsUpdate=!0}buildHiddenForest(J){let Q=UJ(J.origin.x)-0.5,$=Q+J.width,K=QJ(J.origin.y)+0.5,Z=K-J.height,U=170;this.waterMesh.scale.set(J.width-s6*2,1,J.height-s6*2),this.waterMesh.position.set((Q+$)/2,F9,(Z+K)/2);let H=[],W=(k,R,B,I)=>{let O=new PJ(R-k,I-B).toNonIndexed();O.rotateX(-Math.PI/2),O.translate((k+R)/2,kJ,(B+I)/2),y8(O,jH),H.push(O)};W(Q-170,$+170,Z-170,Z),W(Q-170,$+170,K,K+170),W(Q-170,Q,Z,K),W($,$+170,Z,K);for(let[k,R,B,I]of[[56,-66,30,24],[78,-52,26,19],[32,-72,28,16],[88,-28,26,13]]){let O=new mJ(B,I,7).toNonIndexed();O.rotateY(k*0.13),O.translate(k,I*0.46,R),O.computeVertexNormals(),y8(O,10335416),H.push(O)}let X=oJ(H,!0,!1);for(let k of H)k.dispose();if(X){let k=new g0({vertexColors:!0});this.horizonGeos.push(X),this.horizonMats.push(k);let R=new x(X,k);RJ(R),this.horizonGroup.add(R)}let q=[],E=(k,R,B)=>{let I=Math.sin(k*127.1+R*311.7+B*74.7)*43758.5453;return I-Math.floor(I)};for(let k=-n6;k<J.height+n6;k++)for(let R=-n6;R<J.width+n6;R++){let B=-Math.min(R,k,J.width-1-R,J.height-1-k);if(B<1-s6||hY(J,R,k)!=="N")continue;if(E(R,k,1)>(B<=1?0.95:0.8-B*0.03))continue;q.push({x:Q+R+0.2+E(R,k,2)*0.6,z:Z+k+0.2+E(R,k,3)*0.6,out:B+s6-1,r:0.72+E(R,k,4)*0.5})}if(q.length===0)return;let Y=new LJ(vH());Y.colorSpace=AJ,Y.magFilter=Y.minFilter=s0,Y.generateMipmaps=!1,this.horizonTex=Y;let F=new PJ(2.1,2.1);F.translate(0,1,0),F.setAttribute("normal",new r0([0,1,0,0,1,0,0,1,0,0,1,0],3));let N=new g0({map:Y,alphaTest:0.5});N.onBeforeCompile=(k)=>{k.uniforms.uYaw=this.treeYaw,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
uniform float uYaw;`).replace("#include <begin_vertex>","vec3 transformed = vec3(position.x * cos(uYaw), position.y, -position.x * sin(uYaw));")};let V=new yJ(F,N,q.length),L=new EJ,D=new k0(5933670),G=new k0(jH),M=new k0;q.forEach((k,R)=>{L.position.set(k.x,kJ-0.12,k.z),L.scale.set(k.r,k.r*(0.95+R%5*0.09),k.r),L.updateMatrix(),V.setMatrixAt(R,L.matrix),V.setColorAt(R,M.copy(D).lerp(G,Math.min(0.96,(k.out/(n6*0.6))**0.8)))}),this.horizonGeos.push(F),this.horizonMats.push(N),this.horizonInst=V,V.frustumCulled=!1,RJ(V),this.horizonGroup.add(V)}clearHorizon(){this.horizonGroup.clear(),this.horizonInst?.dispose(),this.horizonInst=null,this.horizonTex?.dispose(),this.horizonTex=null;for(let J of this.horizonGeos)J.dispose();for(let J of this.horizonMats)J.dispose();this.horizonGeos.length=0,this.horizonMats.length=0}clearBuilt(){if(this.landMesh)this.group.remove(this.landMesh),this.landMesh.geometry.dispose(),this.landMesh.material.dispose(),this.landMesh=null;if(this.wallMesh)this.group.remove(this.wallMesh),this.wallMesh.geometry.dispose(),this.wallMesh.material.dispose(),this.wallMesh=null;if(this.bridgeMesh)this.group.remove(this.bridgeMesh),this.bridgeMesh.geometry.dispose(),this.bridgeMesh.material.dispose(),this.bridgeMesh=null;while(this.railGroup.children.length>0){let J=this.railGroup.children[0];if(this.railGroup.remove(J),J instanceof yJ)J.dispose()}for(let J of this.railGeos)J.dispose();for(let J of this.railMats)J.dispose();this.railGeos.length=0,this.railMats.length=0}ensureBuilt(J,Q){if(!J)return;let $=J.getData(),K=`${Q}:${$.width}x${$.height}`,Z=J.revision;if(this.bakedTileRev!==Z||this.builtKey!==K){this.bakedTileRev=Z;let{widthPx:w,heightPx:p}=J;if(this.terrainCanvas.width!==w||this.terrainCanvas.height!==p)this.terrainCanvas.width=w,this.terrainCanvas.height=p;this.terrainCtx.imageSmoothingEnabled=!1,J.draw(this.terrainCtx,0,0,w,p,0,!0),this.terrainTex.needsUpdate=!0}if(this.builtKey===K)return;this.builtKey=K,this.clearBuilt(),this.clearHorizon(),this.buildHiddenForest($);let U=[],H=[],W=[],X=[],q=[],E=[],Y=[],F=[],N=[],V=[],L=[],D=[],G=(w,p,S,u,s,h,d,g,m,e,q0,o,r,Z0,U0,J0)=>{let H0=w.length/3;w.push(s,m,d,h,e,d,s,q0,g,h,o,g),p.push(0,1,0,0,1,0,0,1,0,0,1,0),S.push(r,U0,Z0,U0,r,J0,Z0,J0),u.push(H0,H0+2,H0+1,H0+1,H0+2,H0+3)},M=(w,p,S,u,s,h,d,g,m,e)=>{let q0=N.length/3;N.push(w,s,p,S,s,u,w,h,p,S,h,u),V.push(d,0,g,d,0,g,d,0,g,d,0,g),L.push(m[0],m[1],m[2],m[0],m[1],m[2],e[0],e[1],e[2],e[0],e[1],e[2]),D.push(q0,q0+2,q0+1,q0+1,q0+2,q0+3)},k=F9-0.16,R=[0.58,0.56,0.51],B=[0.24,0.28,0.3],I=[0.46,0.28,0.18],O=[0.24,0.14,0.09],A=(w,p)=>{let S=b9($,w-1,p-1),u=b9($,w,p-1),s=b9($,w-1,p),h=b9($,w,p);if(!N8(S)||!N8(u)||!N8(s)||!N8(h))return kJ+0.015;return B9},C=[];for(let w=0;w<$.height;w++){let p=$.origin.y+w,S=$.height-1-w,u=1-S/$.height,s=1-(S+1)/$.height,h=QJ(p),d=h-0.5,g=h+0.5;for(let m=0;m<$.width;m++){let e=b9($,m,w);if(e==="W")continue;let q0=$.origin.x+m,o=m/$.width,r=(m+1)/$.width,Z0=UJ(q0),U0=Z0-0.5,J0=Z0+0.5,H0=b9($,m,w+1),W0=b9($,m,w-1),V0=b9($,m-1,w),z0=b9($,m+1,w);if(e==="B"){let l0=A(m,w+1),p0=A(m+1,w+1),i0=A(m,w),c0=A(m+1,w);G(q,E,Y,F,U0,J0,d,g,l0,p0,i0,c0,o,r,u,s);let $J=0.16;if(H0==="W"||H0==="R")M(J0,d,U0,d,p0,Math.min(p0,l0)-$J,0,-1,I,O);if(W0==="W"||W0==="R")M(U0,g,J0,g,i0,Math.min(i0,c0)-$J,0,1,I,O);if(V0==="W"||V0==="R")M(U0,d,U0,g,l0,Math.min(l0,i0)-$J,-1,0,I,O);if(z0==="W"||z0==="R")M(J0,g,J0,d,c0,Math.min(c0,p0)-$J,1,0,I,O);continue}if(e==="R"){let l0=V0==="R"||z0==="R",p0=0.22,i0=V0==="B"?U0:Z0-0.22,c0=z0==="B"?J0:Z0+0.22,$J=H0==="B"?d:h-0.22,FJ=W0==="B"?g:h+0.22,e0=A(m,w+1),DJ=A(m+1,w+1),IJ=A(m,w),TJ=A(m+1,w),fJ=(e0+DJ+IJ+TJ)*0.25,b=[0.64,0.46,0.3],YJ=N.length/3;N.push(i0,e0,$J,c0,DJ,$J,i0,IJ,FJ,c0,TJ,FJ),V.push(0,1,0,0,1,0,0,1,0,0,1,0),L.push(...b,...b,...b,...b),D.push(YJ,YJ+2,YJ+1,YJ+1,YJ+2,YJ+3);let KJ=0.18;M(c0,$J,i0,$J,DJ,DJ-KJ,0,-1,I,O),M(i0,FJ,c0,FJ,IJ,IJ-KJ,0,1,I,O),M(i0,$J,i0,FJ,e0,e0-KJ,-1,0,I,O),M(c0,FJ,c0,$J,TJ,TJ-KJ,1,0,I,O),C.push({wx:Z0,wz:h,yBase:fJ,horiz:l0,post:(m+w&1)===0||fJ<B9-0.02});continue}if(G(U,H,W,X,U0,J0,d,g,kJ,kJ,kJ,kJ,o,r,u,s),N8(H0))M(J0,d,U0,d,kJ,k,0,-1,R,B);if(N8(W0))M(U0,g,J0,g,kJ,k,0,1,R,B);if(N8(V0))M(U0,d,U0,g,kJ,k,-1,0,R,B);if(N8(z0))M(J0,g,J0,d,kJ,k,1,0,R,B)}}let j=new jJ;j.setAttribute("position",new r0(U,3)),j.setAttribute("normal",new r0(H,3)),j.setAttribute("uv",new r0(W,2)),j.setIndex(X);let T=new g0({map:this.terrainTex});if(this.landMesh=new x(j,T),this.landMesh.receiveShadow=!0,RJ(this.landMesh),this.group.add(this.landMesh),q.length>0){let w=new jJ;w.setAttribute("position",new r0(q,3)),w.setAttribute("normal",new r0(E,3)),w.setAttribute("uv",new r0(Y,2)),w.setIndex(F);let p=new g0({map:this.terrainTex});this.bridgeMesh=new x(w,p),this.bridgeMesh.receiveShadow=!0,this.bridgeMesh.castShadow=!0,RJ(this.bridgeMesh),this.group.add(this.bridgeMesh)}if(N.length>0){let w=new jJ;w.setAttribute("position",new r0(N,3)),w.setAttribute("normal",new r0(V,3)),w.setAttribute("color",new r0(L,3)),w.setIndex(D);let p=new g0({vertexColors:!0});this.wallMesh=new x(w,p),this.wallMesh.receiveShadow=!0,RJ(this.wallMesh),this.group.add(this.wallMesh)}if(C.length>0){let w=new g0({color:13186347}),p=new f0({color:16173381,roughness:0.35,metalness:0.6}),S=new g0({color:6044712});this.railMats.push(w,p,S);let u=new N0(0.18,0.72,0.18),s=new VJ(0.12,8,6),h=new N0(1,0.11,0.12),d=new b0(0.11,0.13,0.72,6);this.railGeos.push(u,s,h,d);let g=new yJ(u,w,C.length),m=new yJ(s,p,C.length),e=new yJ(h,w,C.length),q0=new yJ(h,w,C.length),o=new yJ(d,S,C.length),r=new EJ;for(let Z0=0;Z0<C.length;Z0++){let U0=C[Z0],J0=U0.yBase;r.position.set(U0.wx,J0+0.36,U0.wz),r.rotation.set(0,0,0),r.scale.set(1,U0.post?1.08:0.92,1),r.updateMatrix(),g.setMatrixAt(Z0,r.matrix),r.position.set(U0.wx,J0+(U0.post?0.78:0.7),U0.wz),r.scale.setScalar(U0.post?1.05:0.75),r.updateMatrix(),m.setMatrixAt(Z0,r.matrix),r.rotation.set(0,U0.horiz?0:Math.PI/2,0),r.scale.set(1,1,1),r.position.set(U0.wx,J0+0.58,U0.wz),r.updateMatrix(),e.setMatrixAt(Z0,r.matrix),r.position.set(U0.wx,J0+0.28,U0.wz),r.updateMatrix(),q0.setMatrixAt(Z0,r.matrix),r.rotation.set(0,0,0),r.position.set(U0.wx,J0-0.36,U0.wz),r.scale.setScalar(U0.post?1:0.001),r.updateMatrix(),o.setMatrixAt(Z0,r.matrix)}g.castShadow=!0,e.castShadow=!0,RJ(g),RJ(m),RJ(e),RJ(q0),RJ(o),this.railGroup.add(g,m,e,q0,o)}}update(J,Q,$,K,Z,U=0,H=0){this.updateMist(Q*0.001,U,H,K),this.treeYaw.value=U,this.waterMat.uniforms.uTime.value=Q*0.001,this.waterMat.uniforms.uFogColor.value.copy(K),this.waterMat.uniforms.uFogDensity.value=Z;let W=this.waterMat.uniforms.uShallowColor.value,X=this.waterMat.uniforms.uDeepColor.value,q=this.waterMat.uniforms.uGlintColor.value,E=0;if($==="scarlet")this.tmpWaterA.setHex(9193310),this.tmpWaterB.setHex(4857138),this.tmpWaterC.setHex(16762836);else if($==="night")this.tmpWaterA.setHex(2179435),this.tmpWaterB.setHex(991293),this.tmpWaterC.setHex(12573694),E=1;else if($==="snow")this.tmpWaterA.setHex(6530764),this.tmpWaterB.setHex(3829654),this.tmpWaterC.setHex(16317180);else this.tmpWaterA.setHex(4956372),this.tmpWaterB.setHex(2647958),this.tmpWaterC.setHex(14480639);let Y=Math.min(1,1-Math.exp(-Math.max(0.016,J)*3.2));W.lerp(this.tmpWaterA,Y),X.lerp(this.tmpWaterB,Y),q.lerp(this.tmpWaterC,Y),this.curMoonGlow+=(E-this.curMoonGlow)*Y,this.waterMat.uniforms.uMoonGlow.value=this.curMoonGlow}dispose(){this.clearBuilt(),this.terrainTex.dispose(),this.waterMesh.geometry.dispose(),this.waterMat.dispose(),this.mistInst.geometry.dispose(),this.mistInst.dispose(),this.mistMat.dispose(),this.mistTex.dispose(),this.clearHorizon()}}class SK{drawableTexMap=new WeakMap;spriteMatCache=new Map;flatDecalMatCache=new Map;unlitSpriteMatCache=new Map;paletteCache=new Map;neutralWallTex=null;neutralRoofTex=null;sampleCanvas;sampleCtx;ownedTextures=[];ownedMaterials=[];constructor(){this.sampleCanvas=document.createElement("canvas"),this.sampleCanvas.width=48,this.sampleCanvas.height=48,this.sampleCtx=this.sampleCanvas.getContext("2d",{willReadFrequently:!0})}getTextureForDrawable(J){let Q=this.drawableTexMap.get(J);if(!Q)Q=new uJ(J),Q.flipY=!1,Q.colorSpace=AJ,Q.magFilter=s0,Q.minFilter=s0,Q.generateMipmaps=!1,Q.wrapS=I8,Q.wrapT=I8,Q.needsUpdate=!0,this.drawableTexMap.set(J,Q),this.ownedTextures.push(Q);return Q}getDrawableDimensions(J){if("naturalWidth"in J&&J.naturalWidth>0)return{w:J.naturalWidth,h:J.naturalHeight};return{w:J.width||1,h:J.height||1}}applySpriteRefUV(J,Q,$=!1){let K=this.getDrawableDimensions(Q.img),Z=0.25/K.w,U=0.25/K.h,H=Q.sx/K.w+Z,W=(Q.sx+Q.w)/K.w-Z,X=Q.sy/K.h+U,q=(Q.sy+Q.h)/K.h-U,E=$?W:H,Y=$?H:W,F=J.attributes.uv;F.setXY(0,E,X),F.setXY(1,Y,X),F.setXY(2,E,q),F.setXY(3,Y,q),F.needsUpdate=!0}applyCharFrameUV(J,Q,$,K){let Z=this.getDrawableDimensions(Q.img),U=Q.w/3,H=Q.h/4,W=0.3/Z.w,X=0.3/Z.h,q=Q.sx+$*U,E=Q.sy+K*H,Y=q/Z.w+W,F=(q+U)/Z.w-W,N=E/Z.h+X,V=(E+H)/Z.h-X,L=J.attributes.uv;L.setXY(0,Y,N),L.setXY(1,F,N),L.setXY(2,Y,V),L.setXY(3,F,V),L.needsUpdate=!0}getLitAtlasMaterial(J,Q="std"){let $=this.getTextureForDrawable(J),K=`${$.uuid}:${Q}`,Z=this.spriteMatCache.get(K);if(!Z)Z=new g0({map:$,alphaTest:0.42,transparent:!1,side:zJ}),this.spriteMatCache.set(K,Z),this.ownedMaterials.push(Z);return Z}getFlatDecalAtlasMaterial(J){let Q=this.getTextureForDrawable(J),$=this.flatDecalMatCache.get(Q.uuid);if(!$)$=new g0({map:Q,alphaTest:0.42,transparent:!1,side:zJ,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.flatDecalMatCache.set(Q.uuid,$),this.ownedMaterials.push($);return $}getUnlitAtlasMaterial(J,Q=!1){let $=this.getTextureForDrawable(J),K=`${$.uuid}:${Q?"tr":"at"}`,Z=this.unlitSpriteMatCache.get(K);if(!Z)Z=new h0({map:$,alphaTest:Q?0.05:0.42,transparent:Q,side:zJ}),this.unlitSpriteMatCache.set(K,Z),this.ownedMaterials.push(Z);return Z}getNeutralWallTexture(){if(this.neutralWallTex)return this.neutralWallTex;let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#e8e8e8",Q.fillRect(0,0,64,64),Q.fillStyle="#b0b0b0",Q.fillRect(0,0,64,5),Q.fillRect(0,58,64,6),Q.fillRect(0,0,4,64),Q.fillRect(60,0,4,64),Q.fillRect(30,0,4,64),Q.fillRect(0,30,64,3),Q.fillStyle="#ffffff",Q.fillRect(10,12,14,12),Q.fillRect(40,12,14,12),Q.strokeStyle="#989898",Q.lineWidth=2,Q.strokeRect(10,12,14,12),Q.strokeRect(40,12,14,12);let $=new LJ(J);return $.colorSpace=AJ,$.magFilter=s0,$.minFilter=s0,$.wrapS=A8,$.wrapT=A8,$.needsUpdate=!0,this.neutralWallTex=$,this.ownedTextures.push($),$}getNeutralRoofTexture(){if(this.neutralRoofTex)return this.neutralRoofTex;let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#dcdcdc",Q.fillRect(0,0,64,64),Q.fillStyle="#a6a6a6";for(let K=0;K<64;K+=8)Q.fillRect(0,K,64,2);Q.fillStyle="#f4f4f4";for(let K=2;K<64;K+=8)for(let Z=K%16===2?0:4;Z<64;Z+=8)Q.fillRect(Z,K,3,2);let $=new LJ(J);return $.colorSpace=AJ,$.magFilter=s0,$.minFilter=s0,$.wrapS=A8,$.wrapT=A8,$.needsUpdate=!0,this.neutralRoofTex=$,this.ownedTextures.push($),$}sampleBuildingPalette(J,Q){let $=this.paletteCache.get(J);if($)return $;let K=32,Z=32,U=this.sampleCtx;U.clearRect(0,0,K,Z);try{U.drawImage(Q.img,Q.sx,Q.sy,Q.w,Q.h,0,0,K,Z);let H=U.getImageData(0,0,K,Z).data,W=0,X=0,q=0,E=0,Y=0,F=0,N=0,V=0;for(let R=2;R<Z-2;R++)for(let B=4;B<K-4;B++){let I=(R*K+B)*4;if(H[I+3]<200)continue;let A=H[I],C=H[I+1],j=H[I+2];if(A+C+j<75)continue;if(R<Z*0.42)W+=A,X+=C,q+=j,E++;else Y+=A,F+=C,N+=j,V++}let L=(R,B,I,O,A)=>{if(O<4)return A;let C=Math.max(28,Math.min(240,Math.round(R/O))),j=Math.max(28,Math.min(240,Math.round(B/O))),T=Math.max(28,Math.min(240,Math.round(I/O)));return C<<16|j<<8|T},D=L(W,X,q,E,3885144),G=L(Y,F,N,V,10256998),M=J.includes("hakurei")||J.includes("scarlet")||J.includes("torii")?12072492:J.includes("moriya")||J.includes("kappa")?3112302:8149566,k={wallHex:G,roofHex:D,accentHex:M};return this.paletteCache.set(J,k),k}catch{let H={wallHex:10256998,roofHex:3885144,accentHex:8149566};return this.paletteCache.set(J,H),H}}dispose(){for(let J of this.ownedMaterials)J.dispose();for(let J of this.ownedTextures)J.dispose();this.ownedMaterials.length=0,this.ownedTextures.length=0,this.spriteMatCache.clear(),this.flatDecalMatCache.clear(),this.unlitSpriteMatCache.clear(),this.paletteCache.clear(),this.neutralWallTex=null,this.neutralRoofTex=null}}var hH=new k0(4863269);function bY(J){switch(J){case 2:return 0;case 1:return Math.PI;case 3:return Math.PI/2;case 0:return-Math.PI/2;default:return 0}}function xY(J,Q,$){let K=(Q-J+Math.PI)%(Math.PI*2)-Math.PI;if(K<-Math.PI)K+=Math.PI*2;return J+K*$}function gY(J){let Q=J==="hakurei",$=document.createElement("canvas");$.width=128,$.height=64;let K=$.getContext("2d"),Z=document.createElement("canvas");Z.width=128,Z.height=64;let U=Z.getContext("2d");U.fillStyle="#000000",U.fillRect(0,0,128,64),K.fillStyle=Q?"#faf3e0":"#e2ecec",K.fillRect(0,0,128,34),K.fillStyle=Q?"#b91c1c":"#0f766e",K.fillRect(0,34,128,30),K.fillStyle="#29201a",K.fillRect(0,0,128,2),K.fillRect(0,62,128,2),K.fillRect(0,0,2,64),K.fillRect(126,0,2,64),K.fillStyle=Q?"#f59e0b":"#d97706",K.fillRect(2,33,124,3),K.fillStyle=Q?"#7f1d1d":"#115e59";for(let q=22;q<110;q+=22)K.fillRect(q,38,1,22);K.fillStyle="#18181b",K.fillRect(18,50,20,14),K.fillRect(88,50,20,14),K.strokeStyle="#3f2e21",K.lineWidth=2,K.strokeRect(108,10,14,48),K.fillStyle="#475569",K.fillRect(114,10,2,48);let H=[8,33,58,83];for(let q=0;q<H.length;q++){let E=H[q];if(K.fillStyle="#292524",K.fillRect(E-1,7,21,22),K.fillStyle="#fef3c7",K.fillRect(E,8,19,20),U.fillStyle="#fde68a",U.fillRect(E,8,19,20),q===1||q===2)K.fillStyle=q===1?Q?"#dc2626":"#2563eb":Q?"#7c3aed":"#059669",K.fillRect(E+6,17,7,11),K.fillStyle="#fde4cf",K.fillRect(E+6,12,7,6),K.fillStyle=q===1?"#1e1b4b":"#92400e",K.fillRect(E+5,11,9,3),U.fillStyle="#92400e",U.fillRect(E+6,12,7,15);K.fillStyle="#ffffff",K.fillRect(E+2,10,3,6),K.fillRect(E+5,10,2,3)}K.fillStyle="#fef3c7",K.fillRect(110,12,10,16),U.fillStyle="#fde68a",U.fillRect(110,12,10,16),K.fillStyle="#fef9c3",K.fillRect(48,42,30,11),K.strokeStyle="#78350f",K.lineWidth=1,K.strokeRect(48,42,30,11),K.fillStyle=Q?"#b91c1c":"#0f766e",K.fillRect(51,46,24,3);let W=new LJ($);W.colorSpace=AJ,W.magFilter=s0,W.minFilter=s0,W.needsUpdate=!0;let X=new LJ(Z);return X.colorSpace=AJ,X.magFilter=s0,X.minFilter=s0,X.needsUpdate=!0,{map:W,emissiveMap:X}}function bH(J,Q){let $=J==="hakurei",K=document.createElement("canvas");K.width=64,K.height=64;let Z=K.getContext("2d"),U=document.createElement("canvas");U.width=64,U.height=64;let H=U.getContext("2d");if(H.fillStyle="#000000",H.fillRect(0,0,64,64),Z.fillStyle=$?"#faf3e0":"#e2ecec",Z.fillRect(0,0,64,34),Z.fillStyle=$?"#b91c1c":"#0f766e",Z.fillRect(0,34,64,30),Z.fillStyle="#29201a",Z.fillRect(0,0,64,2),Z.fillRect(0,62,64,2),Z.fillStyle="#f59e0b",Z.fillRect(2,33,60,3),Z.fillStyle="#292524",Z.fillRect(7,8,50,21),Z.fillStyle="#fef3c7",Z.fillRect(9,10,21,17),Z.fillRect(34,10,21,17),H.fillStyle="#fde68a",H.fillRect(9,10,21,17),H.fillRect(34,10,21,17),Q){Z.fillStyle="#1c1917",Z.fillRect(16,2,32,6),Z.fillStyle="#fef08a",Z.fillRect(18,3,28,4),H.fillStyle="#fef08a",H.fillRect(18,3,28,4),Z.fillStyle="#334155",Z.fillRect(20,42,24,14),Z.fillStyle="#cbd5e1";for(let q=44;q<55;q+=3)Z.fillRect(22,q,20,1)}else Z.fillStyle="#ef4444",Z.fillRect(8,44,8,6),Z.fillRect(48,44,8,6),H.fillStyle="#ef4444",H.fillRect(8,44,8,6),H.fillRect(48,44,8,6),Z.fillStyle="#fef9c3",Z.fillRect(24,46,16,8);let W=new LJ(K);W.colorSpace=AJ,W.magFilter=s0,W.minFilter=s0,W.needsUpdate=!0;let X=new LJ(U);return X.colorSpace=AJ,X.magFilter=s0,X.minFilter=s0,X.needsUpdate=!0,{map:W,emissiveMap:X}}function pY(){let J=document.createElement("canvas");J.width=48,J.height=32;let Q=J.getContext("2d"),$=document.createElement("canvas");$.width=48,$.height=32;let K=$.getContext("2d");K.fillStyle="#000000",K.fillRect(0,0,48,32),Q.fillStyle="#3b2110",Q.fillRect(0,0,48,32),Q.fillStyle="#7c451c",Q.fillRect(2,16,44,14),Q.fillStyle="#5c3214";for(let H=6;H<46;H+=5)Q.fillRect(H,16,1,14);Q.fillStyle="#f59e0b",Q.fillRect(1,14,46,2),Q.fillStyle="#fde68a",Q.fillRect(3,14,2,2),Q.fillRect(43,14,2,2);for(let[H,W]of[[4,11],[18,12],[33,11]])Q.fillStyle="#fef3c7",Q.fillRect(H,3,W,10),K.fillStyle="#fde68a",K.fillRect(H,3,W,10),Q.fillStyle="#ffffff",Q.fillRect(H+1,4,2,4);let Z=new LJ(J);Z.colorSpace=AJ,Z.magFilter=s0,Z.minFilter=s0,Z.needsUpdate=!0;let U=new LJ($);return U.colorSpace=AJ,U.magFilter=s0,U.minFilter=s0,U.needsUpdate=!0,{map:Z,emissiveMap:U}}function mY(){let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#8c572b",Q.fillRect(0,0,64,64);for(let K=0;K<64;K+=8)Q.fillStyle=K%16===0?"#9c6334":"#7c4b23",Q.fillRect(0,K,64,7),Q.fillStyle="#4e2d14",Q.fillRect(0,K+7,64,1);Q.fillStyle="#5c3618";for(let K=14;K<64;K+=18)Q.fillRect(K,0,3,64);let $=new LJ(J);return $.colorSpace=AJ,$.magFilter=s0,$.minFilter=s0,$.needsUpdate=!0,$}function uY(){let J=document.createElement("canvas");J.width=128,J.height=128;let Q=J.getContext("2d");Q.clearRect(0,0,128,128),Q.fillStyle="#a855f7",Q.beginPath(),Q.ellipse(64,64,48,28,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#4c1d95",Q.beginPath(),Q.ellipse(64,64,42,22,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#09040e",Q.beginPath(),Q.ellipse(64,64,36,17,0,0,Math.PI*2),Q.fill();for(let[Z,U,H]of[[46,62,7],[66,66,8],[82,60,6]])Q.fillStyle="#fef9c3",Q.beginPath(),Q.ellipse(Z,U,H,H*0.55,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#dc2626",Q.beginPath(),Q.ellipse(Z,U,H*0.45,H*0.48,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#09040e",Q.fillRect(Z-1,U-H*0.45,2,H*0.9);let $=(Z,U)=>{Q.fillStyle="#dc2626",Q.fillRect(Z-10,U-5,8,8),Q.fillRect(Z+2,U-5,8,8),Q.fillStyle="#f43f5e",Q.fillRect(Z-8,U-3,5,4),Q.fillRect(Z+3,U-3,5,4),Q.fillStyle="#fef08a",Q.fillRect(Z-2,U-3,4,5)};$(32,42),$(96,42),$(32,86),$(96,86);let K=new LJ(J);return K.colorSpace=AJ,K.magFilter=s0,K.minFilter=s0,K.needsUpdate=!0,K}function dY(){let J=document.createElement("canvas");J.width=16,J.height=64;let Q=J.getContext("2d"),$=Q.createLinearGradient(0,0,0,64);$.addColorStop(0,"rgba(255,255,255,0.95)"),$.addColorStop(0.45,"rgba(255,255,255,0.38)"),$.addColorStop(1,"rgba(255,255,255,0.0)"),Q.fillStyle=$,Q.fillRect(0,0,16,64);let K=new LJ(J);return K.needsUpdate=!0,K}function lY(J,Q,$){if(!$)return kJ;let K=Math.round(J),Z=Math.round(Q);if(iJ($,K,Z)!=="B")return kJ;let U=(q)=>q!=="W"&&q!=="B"&&q!=="R",H=J-K+0.5,W=Q-Z+0.5,X=1;if(U(iJ($,K,Z+1)))X=Math.min(X,Math.max(0.08,1-W));if(U(iJ($,K,Z-1)))X=Math.min(X,Math.max(0.08,W));if(U(iJ($,K-1,Z)))X=Math.min(X,Math.max(0.08,H));if(U(iJ($,K+1,Z)))X=Math.min(X,Math.max(0.08,1-H));return kJ+B9*X}class wK{textures;group=new j0;busesGroup=new j0;cablesGroup=new j0;cableMat=null;gondolasGroup=new j0;boatGroup=new j0;catapultGroup=new j0;gapGroup=new j0;busVisuals=[];gondolaVisuals=[];playerGondola;gondolaTex;headlightFadeTex;gTrolleyGeo;gRoofGeo;gChimneyGeo;gBodyGeo;gBumperGeo;gLanternGeo;gShadowGeo;gSteamGeo;gBrassMat;gCopperMat;gFloorMat;gLanternMat;gShadowMat;boatRoot;leftOarPivot;rightOarPivot;boatRiderMesh;boatRiderGeo;boatWakeGroup;boatRiderLastKey="";arcBeads=[];arcBeadMatA;arcBeadMatB;reticleOuter;reticleInner;reticleMat;flyRiderMesh;flyRiderGeo;flyShadowMesh;flyRiderLastKey="";gapTearMesh;gapHaloMesh;ownedGeos=[];ownedMats=[];ownedTexs=[];constructor(J){this.textures=J;this.group.name="Transit3D",this.group.add(this.busesGroup,this.cablesGroup,this.gondolasGroup,this.boatGroup,this.catapultGroup,this.gapGroup),this.gondolaTex=pY(),this.trackTex(this.gondolaTex.map),this.trackTex(this.gondolaTex.emissiveMap),this.headlightFadeTex=this.trackTex(dY());let Q=[],$=new N0(0.44,0.08,0.11);$.translate(0,0.04,0),Q.push($);for(let D of[-0.15,0.15]){let G=new b0(0.08,0.08,0.07,8);G.rotateX(Math.PI/2),G.translate(D,0.09,0),Q.push(G)}let K=new b0(0.022,0.024,0.68,6);K.rotateZ(-0.24),K.translate(-0.08,-0.32,0);let Z=new b0(0.022,0.024,0.68,6);Z.rotateZ(0.24),Z.translate(0.08,-0.32,0),Q.push(K,Z),this.gTrolleyGeo=this.trackGeo(oJ(Q,!1,!1));for(let D of Q)D.dispose();this.gRoofGeo=this.trackGeo(new b0(0.32,0.62,0.2,4)),this.gRoofGeo.rotateY(Math.PI/4),this.gChimneyGeo=this.trackGeo(new b0(0.045,0.055,0.26,7)),this.gBodyGeo=this.trackGeo(new N0(0.88,0.62,0.64)),this.gBumperGeo=this.trackGeo(new N0(0.94,0.06,0.7)),this.gLanternGeo=this.trackGeo(new VJ(0.085,8,6)),this.gShadowGeo=this.trackGeo(new G9(0.46,14)),this.gShadowGeo.rotateX(-Math.PI/2),this.gSteamGeo=this.trackGeo(new VJ(0.09,6,5)),this.gBrassMat=this.trackMat(new f0({color:14251782,roughness:0.35,metalness:0.65})),this.gCopperMat=this.trackMat(new f0({color:11817737,roughness:0.4,metalness:0.55})),this.gFloorMat=this.trackMat(new g0({color:4137745})),this.gLanternMat=this.trackMat(new h0({color:16707722})),this.gShadowMat=this.trackMat(new h0({color:592656,transparent:!0,opacity:0.24,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.busVisuals.push(this.createBusVisual("hakurei")),this.busVisuals.push(this.createBusVisual("kappa"));for(let D of this.busVisuals)this.busesGroup.add(D.root);this.buildCableLines();let U=f8.length*HQ;for(let D=0;D<U;D++){let G=new k0(f8[Math.floor(D/HQ)].color);G.lerp(hH,0.32);let M=this.createGondolaVisual(G.getHex());this.gondolaVisuals.push(M),this.gondolasGroup.add(M.root,M.groundShadow)}this.playerGondola=this.createGondolaVisual(11817737),this.playerGondola.root.visible=!1,this.playerGondola.groundShadow.visible=!1,this.gondolasGroup.add(this.playerGondola.root,this.playerGondola.groundShadow);let H=this.createBoatVisual();this.boatRoot=H.root,this.leftOarPivot=H.leftOarPivot,this.rightOarPivot=H.rightOarPivot,this.boatRiderMesh=H.riderMesh,this.boatRiderGeo=H.riderGeo,this.boatWakeGroup=H.wakeGroup,this.boatRoot.visible=!1,this.boatGroup.add(this.boatRoot);let W=this.trackGeo(new L9(0.13,0));this.arcBeadMatA=this.trackMat(new h0({color:16638023})),this.arcBeadMatB=this.trackMat(new h0({color:3003583}));for(let D=0;D<20;D++){let G=new x(W,D%2===0?this.arcBeadMatA:this.arcBeadMatB);G.visible=!1,this.arcBeads.push(G),this.catapultGroup.add(G)}let X=this.trackGeo(new Y9(0.48,0.68,24));X.rotateX(-Math.PI/2);let q=this.trackGeo(new Y9(0.14,0.26,16));q.rotateX(-Math.PI/2),this.reticleMat=this.trackMat(new h0({color:4906624,side:zJ,transparent:!0,opacity:0.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.reticleOuter=new x(X,this.reticleMat),this.reticleInner=new x(q,this.reticleMat),this.reticleOuter.visible=!1,this.reticleInner.visible=!1,this.reticleOuter.renderOrder=5,this.reticleInner.renderOrder=5,this.catapultGroup.add(this.reticleOuter,this.reticleInner),this.flyRiderGeo=this.trackGeo(new PJ(1.15,1.15));let E=this.trackMat(new h0({color:16707722,side:zJ}));this.flyRiderMesh=new x(this.flyRiderGeo,E),this.flyRiderMesh.visible=!1,this.catapultGroup.add(this.flyRiderMesh);let Y=this.trackGeo(new G9(0.45,16));Y.rotateX(-Math.PI/2);let F=this.trackMat(new h0({color:592656,transparent:!0,opacity:0.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));this.flyShadowMesh=new x(Y,F),this.flyShadowMesh.visible=!1,this.flyShadowMesh.renderOrder=4,this.catapultGroup.add(this.flyShadowMesh);let N=this.trackTex(uY()),V=this.trackMat(new h0({map:N,transparent:!0,alphaTest:0.08,side:zJ,depthWrite:!1}));this.gapTearMesh=new x(this.trackGeo(new PJ(2.1,2.1)),V);let L=this.trackMat(new h0({color:12616956,transparent:!0,opacity:0.42,blending:X9,depthWrite:!1}));this.gapHaloMesh=new x(this.trackGeo(new Y9(0.75,1.12,24)),L),this.gapHaloMesh.position.z=-0.04,this.gapGroup.add(this.gapHaloMesh,this.gapTearMesh),this.gapGroup.visible=!1}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}trackTex(J){return this.ownedTexs.push(J),J}createBusVisual(J){let Q=new j0,$=J==="hakurei",K=gY(J),Z=bH(J,!0),U=bH(J,!1);this.trackTex(K.map),this.trackTex(K.emissiveMap),this.trackTex(Z.map),this.trackTex(Z.emissiveMap),this.trackTex(U.map),this.trackTex(U.emissiveMap);let H=this.trackMat(new f0({map:K.map,emissive:16708551,emissiveMap:K.emissiveMap,emissiveIntensity:0.22,roughness:0.62,metalness:0.08})),W=this.trackMat(new f0({map:Z.map,emissive:16708551,emissiveMap:Z.emissiveMap,emissiveIntensity:0.28,roughness:0.6,metalness:0.08})),X=this.trackMat(new f0({map:U.map,emissive:16765120,emissiveMap:U.emissiveMap,emissiveIntensity:0.35,roughness:0.62,metalness:0.08})),q=this.trackMat(new g0({color:$?10033947:1138265})),E=this.trackMat(new g0({color:$?16446432:14870768})),Y=this.trackMat(new g0({color:2042167})),F=this.trackMat(new f0({color:13751771,roughness:0.3,metalness:0.72})),N=this.trackMat(new f0({color:16096779,roughness:0.3,metalness:0.7})),V=this.trackMat(new g0({color:1579035})),L=new x(this.trackGeo(new N0(2.34,1.12,1.16)),[W,X,E,Y,H,H]);L.position.set(0,0.78,0),L.castShadow=!0,L.receiveShadow=!0,Q.add(L);let D=new x(this.trackGeo(new N0(2.38,0.1,1.2)),q);D.position.set(0,1.38,0),D.castShadow=!0;let G=new x(this.trackGeo(new N0(2.04,0.09,0.96)),E);G.position.set(-0.04,1.46,0),Q.add(D,G);let M=this.trackGeo(new N0(0.1,0.11,1.24)),k=new x(M,F);k.position.set(1.19,0.28,0);let R=new x(M,F);R.position.set(-1.19,0.28,0);let B=this.trackGeo(new N0(0.06,0.16,0.12)),I=new x(B,F);I.position.set(1.12,1.06,-0.64);let O=new x(B,F);O.position.set(1.12,1.06,0.64),Q.add(k,R,I,O);let A=new x(this.trackGeo(new b0(0.12,0.12,0.06,10)),N);A.rotation.z=Math.PI/2,A.position.set(1.18,0.56,0);let C=this.trackMat(new h0({color:16707722})),j=this.trackGeo(new VJ(0.085,8,6)),T=new x(j,C);T.position.set(1.18,0.44,-0.38);let w=new x(j,C);w.position.set(1.18,0.44,0.38),Q.add(A,T,w);let p=this.trackMat(new h0({color:16096779})),S=this.trackGeo(new VJ(0.065,6,5)),u=[];for(let[J0,H0]of[[1.14,-0.52],[1.14,0.52],[-1.14,-0.52],[-1.14,0.52]]){let W0=new x(S,p);W0.position.set(J0,1.44,H0),W0.visible=!1,Q.add(W0),u.push(W0)}let s=[];if($){let J0=new x(this.trackGeo(new N0(0.42,0.08,0.36)),q);J0.position.set(0.18,1.54,0);let H0=new x(this.trackGeo(new b0(0.18,0.18,0.08,12)),N);H0.rotation.x=Math.PI/2,H0.position.set(0.18,1.72,0),Q.add(J0,H0)}else{let J0=new x(this.trackGeo(new b0(0.075,0.1,0.48,8)),N);J0.position.set(-0.62,1.72,0.24);let H0=new x(this.trackGeo(new b0(0.12,0.08,0.08,8)),N);H0.position.set(-0.62,1.96,0.24),Q.add(J0,H0);let W0=this.trackGeo(new VJ(0.15,7,5));for(let V0=0;V0<3;V0++){let z0=this.trackMat(new h0({color:15857145,transparent:!0,opacity:0.65,depthWrite:!1})),l0=new x(W0,z0);l0.position.set(-0.62,2.08+V0*0.22,0.24),Q.add(l0),s.push(l0)}}let h=new j0,d=this.trackGeo(new mJ(0.54,3,14,1,!0));d.rotateZ(Math.PI/2);let g=this.trackMat(new h0({color:16708551,alphaMap:this.headlightFadeTex,transparent:!0,opacity:0.28,blending:X9,depthWrite:!1,side:U8})),m=new x(d,g);m.position.set(2.65,0.36,-0.35),m.rotation.z=-0.07;let e=new x(d,g);e.position.set(2.65,0.36,0.35),e.rotation.z=-0.07,h.add(m,e),h.visible=!1,Q.add(h);let q0=this.trackGeo(new b0(0.24,0.24,0.14,12));q0.rotateX(Math.PI/2);let o=this.trackGeo(new b0(0.11,0.11,0.16,8));o.rotateX(Math.PI/2);let r=[];for(let[J0,H0]of[[-0.72,-0.56],[-0.72,0.56],[0.72,-0.56],[0.72,0.56]]){let W0=new x(q0,V);W0.position.set(J0,0.24,H0);let V0=new x(o,N);W0.add(V0),Q.add(W0),r.push(W0)}let Z0=this.trackGeo(new G9(1,16));Z0.rotateX(-Math.PI/2);let U0=new x(Z0,this.gShadowMat);return U0.scale.set(1.38,1,0.72),U0.position.set(0,0.025,0),U0.renderOrder=2,Q.add(U0),{root:Q,wheels:r,headlightCones:h,headlightMat:g,bodyMats:[H,W,X],hazardFlashers:u,steamPuffs:s,curYaw:0,initedYaw:!1}}buildCableLines(){let J=[];for(let $ of f8)for(let K=0;K<$.stations.length-1;K++){let Z=$.stations[K],U=$.stations[K+1],H=UJ(Z.x),W=QJ(Z.y),X=UJ(U.x),q=QJ(U.y),E=new W6(new y(H,q6,W),new y((H+X)*0.5,q6-0.84,(W+q)*0.5),new y(X,q6,q));J.push(new g6(E,14,0.013,4,!1))}let Q=oJ(J,!1,!1);for(let $ of J)$.dispose();if(Q){let $=this.trackMat(new h0({color:15262936,transparent:!0,opacity:0.5,depthWrite:!1}));this.cableMat=$;let K=new x(this.trackGeo(Q),$);RJ(K),this.cablesGroup.add(K)}}createGondolaVisual(J){let Q=new j0,$=new j0;Q.add($);let K=this.trackMat(new g0({color:J})),Z=this.trackMat(new f0({map:this.gondolaTex.map,emissive:16639626,emissiveMap:this.gondolaTex.emissiveMap,emissiveIntensity:0.22,roughness:0.65})),U=Z,H=new x(this.gTrolleyGeo,this.gBrassMat),W=new x(this.gRoofGeo,K);W.scale.set(1.26,1,0.96),W.position.set(0,-0.68,0);let X=new x(this.gChimneyGeo,this.gCopperMat);X.position.set(-0.24,-0.52,0.14);let q=this.trackMat(new h0({color:15857145,transparent:!0,opacity:0.55,depthWrite:!1})),E=new x(this.gSteamGeo,q);E.position.set(-0.24,-0.34,0.14);let Y=new x(this.gBodyGeo,[U,U,this.gFloorMat,this.gFloorMat,Z,Z]);Y.position.set(0,-1.07,0),Y.castShadow=!0;let F=new x(this.gBumperGeo,this.gBrassMat);F.position.set(0,-1.35,0);let N=new x(this.gLanternGeo,this.gLanternMat);N.position.set(0,-1.46,0),$.add(H,W,X,E,Y,F,N);let V=new x(this.gShadowGeo,this.gShadowMat);return V.renderOrder=1,{root:Q,cabinPivot:$,roofMat:K,sideMat:Z,endMat:U,steamPuff:E,groundShadow:V}}createBoatVisual(){let J=new j0,Q=this.trackTex(mY()),$=this.trackMat(new g0({map:Q})),K=this.trackMat(new g0({color:6043160})),Z=this.trackMat(new g0({color:14427686})),U=this.trackMat(new f0({color:14251782,roughness:0.35,metalness:0.65})),H=this.trackMat(new g0({color:13935466})),W=this.trackMat(new h0({color:16707722})),X=[],q=new N0(1.38,0.08,0.62);q.translate(0,0.06,0);let E=new N0(1.42,0.24,0.08);E.rotateX(0.18),E.translate(0,0.18,-0.34);let Y=new N0(1.42,0.24,0.08);Y.rotateX(-0.18),Y.translate(0,0.18,0.34);let F=new N0(0.1,0.24,0.66);F.rotateZ(0.2),F.translate(-0.72,0.19,0);let N=new mJ(0.4,0.56,4);N.rotateZ(-Math.PI/2),N.rotateX(Math.PI/4),N.scale(1,0.52,0.94),N.translate(0.92,0.22,0),X.push(q,E,Y,F,N);let V=this.trackGeo(oJ(X,!1,!0));for(let q0 of X)q0.dispose();let L=new x(V,$);L.castShadow=!0;let D=new x(this.trackGeo(new N0(0.32,0.06,0.64)),K);D.position.set(-0.04,0.24,0);let G=new x(this.trackGeo(new N0(0.24,0.06,0.5)),K);G.position.set(0.46,0.24,0);let M=new x(this.trackGeo(new N0(0.28,0.06,0.34)),Z);M.position.set(-0.04,0.29,0);let k=new x(this.trackGeo(new b0(0.022,0.026,0.52,6)),U);k.position.set(0.84,0.44,0);let R=new x(this.trackGeo(new N0(0.22,0.03,0.03)),U);R.position.set(0.94,0.68,0);let B=new x(this.trackGeo(new b0(0.095,0.095,0.18,10)),W);B.position.set(1.02,0.56,0);let I=this.trackGeo(new b0(0.105,0.105,0.03,10)),O=new x(I,K);O.position.set(1.02,0.66,0);let A=new x(I,K);A.position.set(1.02,0.46,0);let C=(q0)=>{let o=new j0;o.position.set(0.06,0.28,q0*0.36);let r=new x(this.trackGeo(new b0(0.03,0.03,0.08,6)),U),Z0=new x(this.trackGeo(new b0(0.022,0.024,0.92,6)),H);Z0.rotation.x=Math.PI/2,Z0.position.set(0,-0.02,q0*0.34);let U0=new x(this.trackGeo(new N0(0.14,0.025,0.36)),H);return U0.position.set(0,-0.04,q0*0.86),o.add(r,Z0,U0),o},j=C(-1),T=C(1),w=this.trackGeo(new PJ(0.96,0.96)),p=this.trackMat(new h0({color:16777215,side:zJ})),S=new x(w,p);S.position.set(-0.04,0.72,0);let u=new j0,s=this.trackMat(new h0({color:14742270,transparent:!0,opacity:0.44,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),h=this.trackGeo(new Y9(0.68,0.86,20));h.rotateX(-Math.PI/2);let d=new x(h,s);d.renderOrder=2;let g=this.trackGeo(new PJ(0.95,0.14));g.rotateX(-Math.PI/2);let m=new x(g,s);m.position.set(-1.12,0,-0.34),m.rotation.y=0.32,m.renderOrder=2;let e=new x(g,s);return e.position.set(-1.12,0,0.34),e.rotation.y=-0.32,e.renderOrder=2,u.add(d,m,e),J.add(L,D,G,M,k,R,B,O,A,j,T,S,u),{root:J,leftOarPivot:j,rightOarPivot:T,riderMesh:S,riderGeo:w,wakeGroup:u}}spanYawAndY(J,Q,$,K){let Z=f8[J];if(!Z||Z.stations.length<2)return{yaw:0,y:q6};let U=0,H=K??0,W=!1;for(let q=0;q<Z.stations.length-1;q++){let E=Z.stations[q],Y=Z.stations[q+1],F=Y.x-E.x,N=Y.y-E.y,V=F*F+N*N||1,L=((Q-E.x)*F+($-E.y)*N)/V;if(L>=-0.03&&L<=1.03){let D=Math.max(0,Math.min(1,L)),G=E.x+F*D,M=E.y+N*D;if(Math.hypot(Q-G,$-M)<=1.2){U=Math.atan2(N,F),H=K!==void 0?Math.max(0,Math.min(1,K)):D,W=!0;break}}}let X=W?H:K!==void 0?Math.max(0,Math.min(1,K)):0;return{yaw:U,y:q6-2*X*(1-X)*0.84}}update(J,Q,$,K,Z,U,H,W,X,q,E,Y,F){let N=Z==="night"?0.34:Z==="scarlet"?0.16:0,V=Z==="night"?1.05:Z==="scarlet"?0.55:0.22;if(X){let M=Math.floor(Q/360)%2===0;for(let k=0;k<X.buses.length&&k<this.busVisuals.length;k++){let R=X.buses[k],B=this.busVisuals[k],I=UJ(R.x),O=QJ(R.y),A=lY(R.x,R.y,U),C=R.speed>0.2?Math.sin(Q*0.018+k)*0.02:0;B.root.position.set(I,A+C,O);let j=bY(R.dir);if(!B.initedYaw)B.curYaw=j,B.initedYaw=!0;else B.curYaw=xY(B.curYaw,j,1-Math.exp(-$*10));B.root.rotation.y=B.curYaw,B.headlightCones.visible=N>0.01,B.headlightMat.opacity=N;for(let p of B.bodyMats)p.emissiveIntensity=V;let T=R.speed<0.15;for(let p of B.hazardFlashers)p.visible=T&&M;for(let p of B.wheels)p.rotation.z=-R.wheelPhase*1.4;for(let p=0;p<B.steamPuffs.length;p++){let S=B.steamPuffs[p],u=(Q*0.0018+p/3)%1;S.position.set(-0.62-u*0.55,2.02+u*0.72,0.24),S.scale.setScalar(0.55+u*1.05),S.material.opacity=(1-u)*0.62}let w=0;for(let p of E)if(p.busIdx===k&&p.chat)F.push({wx:I,wy:A+1.92+w*0.45,wz:O,speaker:p.name,text:p.chat}),w++}}let L=q?q.get3DSnapshot(J):null,D=L?L.clockSec:Q*0.001,G=0;for(let M=0;M<f8.length;M++)for(let k=0;k<HQ;k++){let R=this.gondolaVisuals[G++],B=xH(D,M,k),I=UJ(B.x),O=QJ(B.y),A=this.spanYawAndY(M,B.x,B.y,B.segT);R.root.position.set(I,A.y,O),R.root.rotation.y=A.yaw,R.cabinPivot.rotation.x=Math.sin(Q*0.0024+M*1.9+k*3.1)*0.055,R.cabinPivot.rotation.z=Math.cos(Q*0.0018+M+k)*0.028,R.sideMat.emissiveIntensity=V;let C=(Q*0.002+M*0.37+k*0.5)%1;R.steamPuff.position.set(-0.24-C*0.22,-0.34+C*0.44,0.14),R.steamPuff.scale.setScalar(0.5+C*0.9),R.steamPuff.material.opacity=(1-C)*0.5;let j=U?iJ(U,Math.round(B.x),Math.round(B.y)):"",T=j==="W"?F9+0.03:j==="B"?B9+0.02:0.018;R.groundShadow.position.set(I,T,O);let w=0;for(let p of Y)if(p.lineIdx===M&&p.cabinIdx===k&&p.chat)F.push({wx:I,wy:A.y+0.25+w*0.45,wz:O,speaker:p.name,text:p.chat}),w++}if(this.cableMat)this.cableMat.opacity=L?.mode==="cablecar"?0.95:0.5;if(L&&L.mode==="cablecar"){let M=Math.max(0,L.rideLineIdx);this.playerGondola.root.visible=!0,this.playerGondola.groundShadow.visible=!0;let k=UJ(L.rideCurX),R=QJ(L.rideCurY),B=this.spanYawAndY(M,L.rideCurX,L.rideCurY);this.playerGondola.root.position.set(k,B.y,R),this.playerGondola.root.rotation.y=B.yaw,this.playerGondola.cabinPivot.rotation.x=Math.sin(Q*0.0028)*0.06;let I=f8[M];if(I)this.playerGondola.roofMat.color.set(I.color).lerp(hH,0.3);this.playerGondola.sideMat.emissiveIntensity=Math.max(0.45,V);let O=Q*0.0022%1;this.playerGondola.steamPuff.position.set(-0.24-O*0.22,-0.34+O*0.44,0.14),this.playerGondola.steamPuff.scale.setScalar(0.55+O*0.9),this.playerGondola.steamPuff.material.opacity=(1-O)*0.55;let A=U?iJ(U,Math.round(L.rideCurX),Math.round(L.rideCurY)):"";this.playerGondola.groundShadow.position.set(k,A==="W"?F9+0.03:A==="B"?B9+0.02:0.018,R)}else this.playerGondola.root.visible=!1,this.playerGondola.groundShadow.visible=!1;if(L&&L.mode==="boat"){this.boatRoot.visible=!0;let M=UJ(L.boatX),k=QJ(L.boatY),R=Math.sin(Q*0.004)*0.028;this.boatRoot.position.set(M,F9+0.05+R,k),this.boatRoot.rotation.y=L.boatHeading;let B=Math.sin(L.boatOarPhase)*0.52,I=Math.cos(L.boatOarPhase)*0.18;this.leftOarPivot.rotation.set(-I,B,0),this.rightOarPivot.rotation.set(I,-B,0),this.boatWakeGroup.position.y=-0.015-R,this.boatWakeGroup.scale.setScalar(L.boatBoosted?1.38+Math.sin(Q*0.02)*0.12:1),this.boatRiderMesh.rotation.y=K-L.boatHeading;let O=H.get(W);if(O){let A=this.textures.getLitAtlasMaterial(O.img,"char");if(this.boatRiderMesh.material!==A)this.boatRiderMesh.material=A;let C=`${W}:${O.sx}:${O.sy}`;if(this.boatRiderLastKey!==C)this.textures.applyCharFrameUV(this.boatRiderGeo,O,1,0),this.boatRiderLastKey=C}}else this.boatRoot.visible=!1;if(L&&L.mode==="catapult_aim"){let M=UJ(L.catOriginX),k=QJ(L.catOriginY),R=UJ(L.targetX),B=QJ(L.targetY),I=Math.hypot(R-M,B-k),O=Math.max(2.6,Math.min(8.5,I*0.34));this.arcBeadMatA.color.setHex(L.targetValid?16638023:16281969),this.arcBeadMatB.color.setHex(L.targetValid?3003583:15680580);for(let A=0;A<this.arcBeads.length;A++){let C=(A+Q*0.002%1)/this.arcBeads.length,j=this.arcBeads[A];j.visible=!0,j.position.set(M+(R-M)*C,0.55+4*O*C*(1-C),k+(B-k)*C),j.rotation.set(Q*0.004+A,Q*0.005,0),j.scale.setScalar(0.75+Math.sin(C*Math.PI)*0.45)}this.reticleOuter.visible=!0,this.reticleInner.visible=!0,this.reticleOuter.position.set(R,0.048,B),this.reticleInner.position.set(R,0.049,B),this.reticleOuter.scale.setScalar(1+Math.sin(Q*0.01)*0.12),this.reticleOuter.rotation.y=Q*0.003,this.reticleMat.color.setHex(L.targetValid?4906624:15680580),this.flyRiderMesh.visible=!1,this.flyShadowMesh.visible=!1}else if(L&&L.mode==="catapult_fly"){for(let I of this.arcBeads)I.visible=!1;this.reticleOuter.visible=!1,this.reticleInner.visible=!1;let M=UJ(L.flyCurX),k=QJ(L.flyCurY),R=Math.max(0.55,L.flyCurZ/Z9+0.55);this.flyRiderMesh.visible=!0,this.flyRiderMesh.position.set(M,R,k),this.flyRiderMesh.rotation.set(0,K,L.flySpin);let B=H.get(W);if(B){let I=this.textures.getLitAtlasMaterial(B.img,"char");if(this.flyRiderMesh.material!==I)this.flyRiderMesh.material=I;let O=`${W}:${B.sx}:${B.sy}`;if(this.flyRiderLastKey!==O)this.textures.applyCharFrameUV(this.flyRiderGeo,B,1,0),this.flyRiderLastKey=O}this.flyShadowMesh.visible=!0,this.flyShadowMesh.position.set(M,0.038,k),this.flyShadowMesh.scale.setScalar(Math.max(0.32,1-R*0.09))}else{for(let M of this.arcBeads)M.visible=!1;this.reticleOuter.visible=!1,this.reticleInner.visible=!1,this.flyRiderMesh.visible=!1,this.flyShadowMesh.visible=!1}if(L&&L.mode==="gap_warp"){this.gapGroup.visible=!0;let M=L.gapProgress,k=M<0.5?L.gapFromX:L.gapToX,R=M<0.5?L.gapFromY:L.gapToY;this.gapGroup.position.set(UJ(k),1.18,QJ(R)),this.gapGroup.rotation.y=K;let B=Math.sin(M*Math.PI);this.gapGroup.scale.setScalar(0.32+B*1.05),this.gapHaloMesh.rotation.z=Q*0.008}else this.gapGroup.visible=!1}dispose(){for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();for(let J of this.ownedTexs)J.dispose();this.ownedGeos.length=0,this.ownedMats.length=0,this.ownedTexs.length=0}}var cY=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = clip.xyww;
  }
`,nY=`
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
`,sY=`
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
`,iY=`
  uniform sampler2D uMap;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor * tex.rgb, a);
  }
`,oY=`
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
`,aY=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying vec3 vColor;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * uOpacity;
    if (a < 0.05) discard;
    gl_FragColor = vec4(vColor * tex.rgb, a);
  }
`,aJ={clear:{skyTop:3903444,skyHorizon:12444410,skyBottom:8171732,fogHex:12378359,fogDensity:0.0062,sunHex:16774620,sunIntensity:1.55,hemiSky:14676735,hemiGround:6058834,hemiIntensity:1.05,starAmount:0,moonOpacity:0,lanternGlow:0,particleColorA:16758741,particleColorB:16639626,particleSize:0.24},scarlet:{skyTop:6033448,skyHorizon:14047853,skyBottom:4985892,fogHex:12733022,fogDensity:0.0145,sunHex:16752296,sunIntensity:1.18,hemiSky:16754360,hemiGround:5054253,hemiIntensity:0.9,starAmount:0.08,moonOpacity:0.18,lanternGlow:0.58,particleColorA:16478597,particleColorB:16622767,particleSize:0.3},night:{skyTop:462116,skyHorizon:1715802,skyBottom:792368,fogHex:1385802,fogDensity:0.0108,sunHex:12113151,sunIntensity:0.62,hemiSky:5008560,hemiGround:1383988,hemiIntensity:0.62,starAmount:1,moonOpacity:1,lanternGlow:1,particleColorA:16707722,particleColorB:8843180,particleSize:0.28},snow:{skyTop:8365260,skyHorizon:15331064,skyBottom:12176610,fogHex:14674421,fogDensity:0.0112,sunHex:16120319,sunIntensity:1.32,hemiSky:16317180,hemiGround:8162464,hemiIntensity:1.08,starAmount:0,moonOpacity:0,lanternGlow:0.35,particleColorA:16777215,particleColorB:16502760,particleSize:0.26}},gH={...aJ.clear,skyTop:5926840,skyHorizon:16757611,skyBottom:13208170,fogHex:15907210,fogDensity:0.0078,sunHex:16755036,sunIntensity:1.5,hemiSky:16765869,hemiGround:5917269,hemiIntensity:0.86,lanternGlow:0.42},WQ=320,h8=3;function rY(){let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d"),$=Q.createRadialGradient(32,32,2,32,32,32);$.addColorStop(0,"rgba(255, 255, 255, 1.0)"),$.addColorStop(0.32,"rgba(255, 244, 210, 0.72)"),$.addColorStop(0.68,"rgba(255, 210, 140, 0.22)"),$.addColorStop(1,"rgba(255, 180, 100, 0.0)"),Q.fillStyle=$,Q.fillRect(0,0,64,64);let K=new LJ(J);return K.needsUpdate=!0,K}class jK{group=new j0;skyMesh;skyMat;moonGroup=new j0;moonDiscGeo;moonDiscMat;moonHaloMat;glowTex;petalTex;pointLights=[];bestIdxScratch=new Int32Array(h8);bestD2Scratch=new Float64Array(h8);haloPoints=null;haloMat;builtAnchorVer=-1;pointLightsEnabled=!0;particles;partMat;lastParticleWeather=null;curSkyTop=new k0(aJ.clear.skyTop);curSkyHorizon=new k0(aJ.clear.skyHorizon);curSkyBottom=new k0(aJ.clear.skyBottom);curFog=new k0(aJ.clear.fogHex);curSun=new k0(aJ.clear.sunHex);curHemiSky=new k0(aJ.clear.hemiSky);curHemiGround=new k0(aJ.clear.hemiGround);curFogDensity=aJ.clear.fogDensity;curSunIntensity=aJ.clear.sunIntensity;curHemiIntensity=aJ.clear.hemiIntensity;curStar=0;curMoon=0;curLanternGlow=aJ.clear.lanternGlow;tmpColor=new k0;tmpColor2=new k0;targetColor(J,Q,$){let K=this.tmpColor.setHex(Q[J]);if($){if($.golden>0)K.lerp(this.tmpColor2.setHex(gH[J]),$.golden);if($.night>0)K.lerp(this.tmpColor2.setHex(aJ.night[J]),$.night)}return K}targetValue(J,Q,$){let K=Q[J];if($)K+=(gH[J]-K)*$.golden,K+=(aJ.night[J]-K)*$.night;return K}constructor(){this.group.name="Weather3D",this.glowTex=rY();let J=document.createElement("canvas");J.width=16,J.height=16;let Q=J.getContext("2d");Q.fillStyle="#ffffff",Q.beginPath(),Q.ellipse(8,8,6,4.5,Math.PI/6,0,Math.PI*2),Q.fill(),this.petalTex=new LJ(J),this.petalTex.needsUpdate=!0,this.skyMat=new q9({vertexShader:cY,fragmentShader:nY,side:$9,depthTest:!0,depthWrite:!1,depthFunc:C6,uniforms:{uTopColor:{value:this.curSkyTop.clone()},uHorizonColor:{value:this.curSkyHorizon.clone()},uBottomColor:{value:this.curSkyBottom.clone()},uStarAmount:{value:0},uTime:{value:0}}}),this.skyMesh=new x(new VJ(185,24,16),this.skyMat),this.skyMesh.renderOrder=999,this.skyMesh.frustumCulled=!1,this.group.add(this.skyMesh),this.moonDiscMat=new h0({color:16775388,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.moonDiscGeo=new VJ(7.6,18,14);let $=new x(this.moonDiscGeo,this.moonDiscMat);this.moonHaloMat=new h6({map:this.glowTex,color:16707722,transparent:!0,opacity:0,blending:X9,depthWrite:!1,fog:!1});let K=new b7(this.moonHaloMat);K.scale.set(36,36,1),this.moonGroup.add($,K),this.moonGroup.visible=!1,this.group.add(this.moonGroup);for(let W=0;W<h8;W++){let X=new o7(16762477,0,12,1.7);this.pointLights.push(X),this.group.add(X)}this.haloMat=new q9({vertexShader:sY,fragmentShader:iY,transparent:!0,depthWrite:!1,blending:X9,uniforms:{uMap:{value:this.glowTex},uTime:{value:0},uLanternGlow:{value:0},uPixelRatio:{value:1}}});let Z=new Float32Array(WQ*3),U=new Float32Array(WQ*4);for(let W=0;W<WQ;W++)Z[W*3]=(Math.random()-0.5)*34,Z[W*3+1]=Math.random()*9.6,Z[W*3+2]=(Math.random()-0.5)*34,U[W*4]=Math.random()*Math.PI*2,U[W*4+1]=0.6+Math.random()*0.9,U[W*4+2]=Math.random(),U[W*4+3]=(Math.random()-0.5)*2;let H=new jJ;H.setAttribute("position",new wJ(Z,3)),H.setAttribute("aSeed",new wJ(U,4)),this.partMat=new q9({vertexShader:oY,fragmentShader:aY,transparent:!0,depthWrite:!1,blending:H8,uniforms:{uMap:{value:this.petalTex},uTime:{value:0},uCamTarget:{value:new y},uSpan:{value:34},uFallSpeed:{value:0.72},uWindX:{value:0.45},uIsNight:{value:0},uSize:{value:0.24},uPixelRatio:{value:1},uOpacity:{value:0.8},uColorA:{value:new k0(aJ.clear.particleColorA)},uColorB:{value:new k0(aJ.clear.particleColorB)}}}),this.particles=new x6(H,this.partMat),this.particles.frustumCulled=!1,this.group.add(this.particles)}setPointLightsEnabled(J){if(this.pointLightsEnabled=J,!J)for(let Q of this.pointLights)Q.intensity=0}setParticleBudgetRatio(J){this.particles.geometry.setDrawRange(0,Math.max(40,Math.round(WQ*J)))}syncHalos(J,Q){if(this.builtAnchorVer===Q)return;if(this.builtAnchorVer=Q,this.haloPoints)this.group.remove(this.haloPoints),this.haloPoints.geometry.dispose(),this.haloPoints=null;if(J.length===0)return;let $=J.length,K=new Float32Array($*3),Z=new Float32Array($*3),U=new Float32Array($),H=new Float32Array($),W=new Float32Array($),X=new k0;for(let E=0;E<$;E++){let Y=J[E];K[E*3]=Y.x,K[E*3+1]=Y.y,K[E*3+2]=Y.z,X.setHex(Y.color),Z[E*3]=X.r,Z[E*3+1]=X.g,Z[E*3+2]=X.b,U[E]=Y.kind==="bonfire"?2.6:Y.kind==="stall"?2.2:1.75,H[E]=Y.intensity,W[E]=E*1.73}let q=new jJ;q.setAttribute("position",new wJ(K,3)),q.setAttribute("aColor",new wJ(Z,3)),q.setAttribute("aSize",new wJ(U,1)),q.setAttribute("aIntensity",new wJ(H,1)),q.setAttribute("aPhase",new wJ(W,1)),this.haloPoints=new x6(q,this.haloMat),this.haloPoints.frustumCulled=!1,this.group.add(this.haloPoints)}configureParticles(J){if(this.lastParticleWeather===J)return;this.lastParticleWeather=J;let Q=aJ[J],$=J==="night",K=J==="clear"||J==="snow";this.partMat.uniforms.uMap.value=K?this.petalTex:this.glowTex,this.partMat.uniforms.uFallSpeed.value=$?0:J==="snow"?1.85:J==="scarlet"?0.35:0.72,this.partMat.uniforms.uWindX.value=$?0.32:J==="snow"?-0.95:J==="scarlet"?0.75:0.45,this.partMat.uniforms.uIsNight.value=$?1:0,this.partMat.uniforms.uSize.value=Q.particleSize,this.partMat.uniforms.uOpacity.value=K?0.8:0.94,this.partMat.uniforms.uColorA.value.setHex(Q.particleColorA),this.partMat.uniforms.uColorB.value.setHex(Q.particleColorB),this.partMat.blending=K?H8:X9,this.partMat.needsUpdate=!0}update(J,Q,$,K,Z,U,H,W,X,q,E=0,Y=1,F=null){let N=aJ[$],V=Math.min(1,1-Math.exp(-J*3.2));if(this.curSkyTop.lerp(this.targetColor("skyTop",N,F),V),this.curSkyHorizon.lerp(this.targetColor("skyHorizon",N,F),V),this.curSkyBottom.lerp(this.targetColor("skyBottom",N,F),V),this.curFog.lerp(this.targetColor("fogHex",N,F),V),this.curSun.lerp(this.targetColor("sunHex",N,F),V),this.curHemiSky.lerp(this.targetColor("hemiSky",N,F),V),this.curHemiGround.lerp(this.targetColor("hemiGround",N,F),V),this.curFogDensity+=(this.targetValue("fogDensity",N,F)-this.curFogDensity)*V,this.curSunIntensity+=(this.targetValue("sunIntensity",N,F)-this.curSunIntensity)*V,this.curHemiIntensity+=(this.targetValue("hemiIntensity",N,F)-this.curHemiIntensity)*V,this.curStar+=(this.targetValue("starAmount",N,F)-this.curStar)*V,this.curMoon+=(this.targetValue("moonOpacity",N,F)-this.curMoon)*V,this.curLanternGlow+=(this.targetValue("lanternGlow",N,F)-this.curLanternGlow)*V,H.color.copy(this.curFog),H.density=this.curFogDensity,U.background instanceof k0)U.background.copy(this.curFog);W.color.copy(this.curSun),W.intensity=this.curSunIntensity,X.color.copy(this.curHemiSky),X.groundColor.copy(this.curHemiGround),X.intensity=this.curHemiIntensity;let L=Q*0.001;if(this.skyMesh.position.copy(Z),this.skyMat.uniforms.uTopColor.value.copy(this.curSkyTop),this.skyMat.uniforms.uHorizonColor.value.copy(this.curSkyHorizon),this.skyMat.uniforms.uBottomColor.value.copy(this.curSkyBottom),this.skyMat.uniforms.uStarAmount.value=this.curStar,this.skyMat.uniforms.uTime.value=L,this.moonGroup.visible=this.curMoon>0.02,this.moonGroup.visible)this.moonGroup.position.set(Z.x-10,Z.y+10,Z.z-132),this.moonDiscMat.opacity=this.curMoon,this.moonHaloMat.opacity=this.curMoon*0.65;if(this.syncHalos(q,E),this.haloPoints){let G=this.curLanternGlow>0.06;if(this.haloPoints.visible=G,G)this.haloMat.uniforms.uTime.value=L,this.haloMat.uniforms.uLanternGlow.value=this.curLanternGlow,this.haloMat.uniforms.uPixelRatio.value=Y}let D=Q*0.006;if(this.pointLightsEnabled&&this.curLanternGlow>0.2&&q.length>0){let G=this.bestIdxScratch,M=this.bestD2Scratch;for(let k=0;k<h8;k++)G[k]=-1,M[k]=1/0;for(let k=0;k<q.length;k++){let R=q[k],B=R.x-K.x,I=R.z-K.z,O=B*B+I*I;if(O>420)continue;let A=0;for(let C=1;C<h8;C++)if(M[C]>M[A])A=C;if(O<M[A])M[A]=O,G[A]=k}for(let k=0;k<h8;k++){let R=this.pointLights[k],B=G[k];if(B>=0){let I=q[B],O=I.kind==="bonfire"?0.88+0.22*Math.sin(D*2.4+B):0.96+0.04*Math.sin(D+B);R.position.set(I.x,I.y+0.25,I.z),R.color.setHex(I.color),R.intensity=this.curLanternGlow*4.4*I.intensity*O}else R.intensity=0}}else for(let G=0;G<h8;G++)this.pointLights[G].intensity=0;this.configureParticles(F&&F.night>0.55?"night":$),this.partMat.uniforms.uTime.value=L,this.partMat.uniforms.uCamTarget.value.copy(K),this.partMat.uniforms.uPixelRatio.value=Y}dispose(){if(this.skyMesh.geometry.dispose(),this.skyMat.dispose(),this.moonDiscGeo.dispose(),this.moonDiscMat.dispose(),this.moonHaloMat.dispose(),this.glowTex.dispose(),this.petalTex.dispose(),this.haloPoints)this.haloPoints.geometry.dispose();this.haloMat.dispose(),this.particles.geometry.dispose(),this.partMat.dispose()}}function FG(J){let{canvas:Q,hudCanvas:$,onContextLost:K}=J,Z=$.getContext("2d"),U=new RK({canvas:Q,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});U.outputColorSpace=AJ,U.toneMapping=P6,U.toneMappingExposure=1.08,U.shadowMap.enabled=!0,U.shadowMap.type=k8,U.shadowMap.autoUpdate=!1,U.shadowMap.needsUpdate=!0;let H=(J0)=>{J0.preventDefault(),K?.()};Q.addEventListener("webglcontextlost",H);let W=new y7,X=new k0(12378359),q=new f6(X.getHex(),0.0085);W.background=X.clone(),W.fog=q;let E=new n7(14676735,6058834,1.05);W.add(E);let Y=new r7(16774624,1.55);Y.position.set(18,28,16),Y.castShadow=!0,Y.shadow.mapSize.width=1024,Y.shadow.mapSize.height=1024,Y.shadow.camera.near=4,Y.shadow.camera.far=84,Y.shadow.camera.left=-20,Y.shadow.camera.right=20,Y.shadow.camera.top=20,Y.shadow.camera.bottom=-20,Y.shadow.bias=-0.0005,Y.shadow.normalBias=0.035,W.add(Y),W.add(Y.target);let F=new BK,N=new SK,V=new TK,L=new PK,D=new _K(N);D.setBespokeLandmarkBuilder((J0,H0,W0,V0,z0,l0)=>L.build(J0,H0,W0,V0,z0,l0),()=>L.clearGeometries());let G=new AK(N),M=new wK(N),k=new jK,R=new CK,B=[];W.add(k.group),W.add(V.group),W.add(D.group),W.add(G.group),W.add(M.group),W.add(R.group);let I=window.innerWidth||1,O=window.innerHeight||1,A=1,C=1,j=0,T=0,w=NaN,p=NaN,S=NaN,u=-1,s=Q.getBoundingClientRect(),h=null,d=0,g=!1,m=60,e=0,q0=0,o=0,r=document.getElementById("perf-hud"),Z0=()=>{if(Q.style.display==="none")return;I=window.innerWidth||1,O=window.innerHeight||1;let J0=Math.min(window.devicePixelRatio||1,1.75),W0=Math.sqrt(2073600/Math.max(1,I*O)),V0=J0*C;if(V0>W0)V0=Math.max(0.75,W0);A=Math.max(0.5,V0),U.setPixelRatio(A),U.setSize(I,O,!1),$.width=Math.max(2,Math.floor(I*A)),$.height=Math.max(2,Math.floor(O*A)),$.style.width=`${I}px`,$.style.height=`${O}px`,F.setAspect(I/O);let z0=Q.getBoundingClientRect();if(z0.width>1&&z0.height>1)s=z0,F.setCachedRect(z0)};return Z0(),window.addEventListener("resize",Z0),{render:(J0)=>{let H0=performance.now(),{now:W0,dt:V0,simMs:z0,rttMs:l0,jitterMs:p0,slowLine:i0,grid:c0,tilemap:$J,sprites:FJ,worldVersion:e0,buildingList:DJ,objectList:IJ,local:TJ,renderX:fJ,renderY:b,transport:YJ,busSystem:KJ,easterEggs:vJ,weather:O0}=J0;h=c0;let qJ=vJ?vJ.getFxNow(W0):W0,m0=O0?O0.mode:"clear",n0=O0?O0.visualMode():"clear";if(V0>0)m=m*0.9+1/V0*0.1;V.ensureBuilt($J,e0);let xJ=$J?.getData()??null;D.ensureBuilt(DJ,IJ,FJ,xJ,e0);let P=YJ?.getCameraTarget()??KJ?.getCameraTarget()??null,_=P?P.x:fJ,l=P?P.y:b,X0=YJ?.mode==="cablecar"?3.8:YJ?.mode==="catapult_fly"?2.4:0.35,K0=0,E0=0;if(YJ){let F0=YJ.getShakeOffset(W0);K0+=F0.sx,E0+=F0.sy}if(vJ){let F0=vJ.getShakeOffset(W0);K0+=F0.sx,E0+=F0.sy}F.update(V0,_,l,X0,Boolean(P),K0,E0,c0);let D0=F.getYawRad(),a=Math.round(F.target.x),Q0=Math.round(F.target.z),G0=Math.round((O0?O0.sunEast:0.9)*40)/40,v=a!==w||Q0!==S||G0!==p;if(v)w=a,S=Q0,p=G0,Y.target.position.set(a,0,Q0),Y.position.set(a+G0*20,28-Math.abs(G0)*6,Q0+16);if(U.shadowMap.enabled){let F0=j>=1?3:2;if(v||D.buildVersion!==u||++T>=F0)u=D.buildVersion,T=0,U.shadowMap.needsUpdate=!0}k.update(V0,qJ,m0,F.target,F.camera.position,W,q,Y,E,D.lightAnchors,D.buildVersion,A,O0?O0.natural:null),V.update(V0,qJ,n0,q.color,q.density,D0,O0?O0.lakeMist(qJ):0),D.update(W0,qJ,D0,TJ.clickRing,xJ,O0?O0.darkness(qJ):0);let $0=F.getPreset()==="overview"?36:26;G.update(J0,D0,qJ,$0);let t=Boolean(YJ?.hidesGroundPlayer())||Boolean(KJ?.isRiding());R.update(qJ,D0,c0,fJ,b,t,J0.spellFx,J0.passport,J0.critters),B.length=0;let Y0=J0.skins[J0.mySkinIdx%Math.max(1,J0.skins.length)]?.sprite??"characters/player.png";if(M.update(W0,qJ,V0,D0,n0,xJ,FJ,Y0,KJ,YJ,G.busPassengers,G.cablePassengers,B),U.render(W,F.camera),s.width<=1)s=Q.getBoundingClientRect();if(G.drawHudOverlay(Z,I,O,A,s,F,W0,B),vJ?.isTimeStopped(W0))Z.setTransform(A,0,0,A,0,0),Z.fillStyle="rgba(148, 163, 184, 0.24)",Z.fillRect(0,0,I,O),Z.strokeStyle="rgba(199, 210, 254, 0.55)",Z.lineWidth=4,Z.strokeRect(2,2,I-4,O-4);if(d>0.01){if(Z.setTransform(A,0,0,A,0,0),Z.fillStyle="#0c0a09",Z.globalAlpha=d,Z.fillRect(0,0,I,O),Z.globalAlpha=1,!g)d=Math.max(0,d-V0*4.5)}if(r&&r.classList.contains("open")){let F0=performance.now()-H0;if(e=e*0.85+z0*0.15,q0=q0*0.85+F0*0.15,W0-o>200){o=W0;let R0=p0!==void 0?` (jit ${Math.round(p0)} ms)`:"",v0=U.info.render;r.textContent=`MODE  : 3D HD-2D (${F.getPreset()})
FPS   : ${Math.round(m)}
Sim   : ${e.toFixed(2)} ms
Draw  : ${q0.toFixed(2)} ms (${v0.calls} calls / ${v0.triangles} tris)
RTT   : ${Math.round(l0)} ms${R0}
DPR   : ${A.toFixed(2)} (Q ${Math.round(C*100)}%)`+(i0?`
${i0}`:"")}}},resize:Z0,setActive(J0){if(J0)Z0();else Z.setTransform(1,0,0,1,0,0),Z.clearRect(0,0,$.width,$.height)},snapCamera(J0,H0,W0){let V0=W0??h;if(!V0)return;F.snapTo2DPx(J0,H0,V0)},viewTiles(){return F.viewTiles()},screenToWorldPx(J0,H0,W0){let V0=W0??h;if(!V0){let z0=F.screenToGround(J0,H0,Q);return{x:z0.x*32,y:z0.z*32}}return F.screenToWorldPx(J0,H0,Q,V0)},screenToTile(J0,H0,W0){return F.screenToTile(J0,H0,Q)},projectTileToClient(J0,H0,W0=0){if(s.width<=1)s=Q.getBoundingClientRect();return F.projectWorldToClient(UJ(J0),W0,QJ(H0),s)},getCameraYawRad:()=>F.getYawRad(),getPreset:()=>F.getPreset(),cyclePreset:()=>F.cyclePreset(),rotateYaw:(J0)=>F.rotateYaw(J0),tiltPitch:(J0)=>F.tiltPitch(J0),zoomBy:(J0)=>F.zoomBy(J0),resetCamera:()=>F.reset(),stepDownQuality(){if(j>=2)return!1;if(j++,j===1)C=0.75,k.setParticleBudgetRatio(0.6);else C=0.6,U.shadowMap.enabled=!1,k.setPointLightsEnabled(!1),k.setParticleBudgetRatio(0.4);return Z0(),!0},triggerFade(){g=!1,d=1},holdFade(){d=1,g=!0},releaseFade(){g=!1},captureFrameToCanvas(J0,H0,W0,V0,z0,l0,p0,i0,c0){try{return U.render(W,F.camera),J0.drawImage(Q,H0,W0,V0,z0,l0,p0,i0,c0),J0.drawImage($,H0,W0,V0,z0,l0,p0,i0,c0),!0}catch{return!1}},dispose(){window.removeEventListener("resize",Z0),Q.removeEventListener("webglcontextlost",H),k.dispose(),M.dispose(),R.dispose(),V.dispose(),D.dispose(),L.dispose(),G.dispose(),N.dispose(),U.dispose()}}}export{FG as createCampus3DRenderer};
