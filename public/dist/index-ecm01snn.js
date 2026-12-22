import{$ as dH,_ as WQ,aa as lH,ba as xH,ca as gH,ea as SK}from"./main-ge66h6bm.js";import{ia as i6,ka as cH}from"./main-7hp31rx5.js";import"./main-8nmtgr1h.js";import{Aa as f8,Ca as aH,Ha as jH,Ta as sH,Wa as vH,hb as yH,qa as CH,sa as PH,ta as TH,ua as SH,va as wH,wa as zK,xa as XQ}from"./main-ztegsnxc.js";import{lb as oJ}from"./main-zwdqp3j6.js";import"./main-42metahc.js";import{Bb as fH,Db as hH,Hb as bH}from"./main-3sb8awmd.js";import"./main-fpxsfg2h.js";import"./main-amcmjj6j.js";import{oc as zH,pc as Y6}from"./main-x6s13q14.js";import"./main-w1qb2haq.js";import"./main-p3k65620.js";var TZ="187";var SZ=0,pQ=1,wZ=2;var k8=1,jZ=2,K6=3,U8=0,K9=1,zJ=2,B8=0,H8=1,X9=2,mQ=3,uQ=4,vZ=5;var Z6=100,yZ=101,fZ=102,hZ=103,bZ=104,xZ=200,gZ=201,pZ=202,mZ=203,uZ=204,dZ=205,lZ=206,cZ=207,nZ=208,sZ=209,iZ=210,oZ=211,aZ=212,rZ=213,tZ=214,eZ=0,JU=1,QU=2,P6=3,$U=4,KU=5,ZU=6,UU=7,HU=0,WU=1,XU=2,j9=0,dQ=1,lQ=2,cQ=3,nQ=4,sQ=5,iQ=6,T6=7;var S6=301,U6=302,I7=303,_7=304,A8=1000,I8=1001,qU=1002,i0=1003,FU=1004;var w6=1005;var R9=1006,z7=1007;var W8=1008;var P9=1009,YU=1010,NU=1011,j6=1012,oQ=1013,X8=1014,n9=1015,v9=1016,aQ=1017,rQ=1018,_8=1020,OU=35902,EU=35899,GU=1021,DU=1022,s9=1023,H6=1026,q8=1027,VU=1028,tQ=1029,z8=1030,eQ=1031;var J$=1033,C7=33776,P7=33777,T7=33778,S7=33779,Q$=35840,$$=35841,K$=35842,Z$=35843,U$=36196,H$=37492,W$=37496,X$=37488,q$=37489,w7=37490,F$=37491,Y$=37808,N$=37809,O$=37810,E$=37811,G$=37812,D$=37813,V$=37814,R$=37815,M$=37816,L$=37817,k$=37818,B$=37819,A$=37820,I$=37821,_$=36492,z$=36494,C$=36495,P$=36283,T$=36284,j7=36285,S$=36286;var w$=0,RU=1,C8="",AJ="srgb",j$="srgb-linear",v$="linear",TJ="srgb";var MU=512,LU=513,kU=514,y$=515,BU=516,AU=517,f$=518,h$=519;var b$="300 es",x$=2000;function KW(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function ZW(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function _6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function IU(){let J=_6("canvas");return J.style.display="block",J}var iK={},$6=null;function z6(...J){let Q="THREE."+J.shift();if($6)$6("log",Q,...J);else console.log(Q,...J)}function _U(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function l0(...J){J=_U(J);let Q="THREE."+J.shift();if($6)$6("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function s0(...J){J=_U(J);let Q="THREE."+J.shift();if($6)$6("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function B6(...J){let Q=J.join(" ");if(Q in iK)return;iK[Q]=!0,l0(...J)}function zU(J,Q,$){return new Promise(function(K,Z){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:K()}}setTimeout(U,$)})}var CU={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class i9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,U=K.length;Z<U;Z++)K[Z].call(this,J);J.target=null}}}var Q9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var NQ=Math.PI/180,A7=180/Math.PI;function P8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(Q9[J&255]+Q9[J>>8&255]+Q9[J>>16&255]+Q9[J>>24&255]+"-"+Q9[Q&255]+Q9[Q>>8&255]+"-"+Q9[Q>>16&15|64]+Q9[Q>>24&255]+"-"+Q9[$&63|128]+Q9[$>>8&255]+"-"+Q9[$>>16&255]+Q9[$>>24&255]+Q9[K&255]+Q9[K>>8&255]+Q9[K>>16&255]+Q9[K>>24&255]).toLowerCase()}function HJ(J,Q,$){return Math.max(Q,Math.min($,J))}function UW(J,Q){return(J%Q+Q)%Q}function OQ(J,Q,$){return(1-$)*J+$*Q}function PU(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function v7(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function TU(J,Q){if(Q.constructor===Float32Array)return J;let $=v7(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function SU(J,Q){if(Q.constructor===Float32Array)return J;let $=v7(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class C0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=HJ(this.x,J.x,Q.x),this.y=HJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=HJ(this.x,J,Q),this.y=HJ(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(HJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(HJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,U=this.y-J.y;return this.x=Z*$-U*K+J.x,this.y=Z*K+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class o9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,U,H){let W=$[K+0],X=$[K+1],q=$[K+2],N=$[K+3],Y=Z[U+0],F=Z[U+1],O=Z[U+2],V=Z[U+3];if(N!==V||W!==Y||X!==F||q!==O){let R=W*Y+X*F+q*O+N*V;if(R<0)Y=-Y,F=-F,O=-O,V=-V,R=-R;let D=1-H;if(R<0.9995){let G=Math.acos(R),L=Math.sin(G);D=Math.sin(D*G)/L,H=Math.sin(H*G)/L,W=W*D+Y*H,X=X*D+F*H,q=q*D+O*H,N=N*D+V*H}else{W=W*D+Y*H,X=X*D+F*H,q=q*D+O*H,N=N*D+V*H;let G=1/Math.sqrt(W*W+X*X+q*q+N*N);W*=G,X*=G,q*=G,N*=G}}J[Q]=W,J[Q+1]=X,J[Q+2]=q,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,$,K,Z,U){let H=$[K],W=$[K+1],X=$[K+2],q=$[K+3],N=Z[U],Y=Z[U+1],F=Z[U+2],O=Z[U+3];return J[Q]=H*O+q*N+W*F-X*Y,J[Q+1]=W*O+q*Y+X*N-H*F,J[Q+2]=X*O+q*F+H*Y-W*N,J[Q+3]=q*O-H*N-W*Y-X*F,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:U}=J,H=Math.cos,W=Math.sin,X=H($/2),q=H(K/2),N=H(Z/2),Y=W($/2),F=W(K/2),O=W(Z/2);switch(U){case"XYZ":this._x=Y*q*N+X*F*O,this._y=X*F*N-Y*q*O,this._z=X*q*O+Y*F*N,this._w=X*q*N-Y*F*O;break;case"YXZ":this._x=Y*q*N+X*F*O,this._y=X*F*N-Y*q*O,this._z=X*q*O-Y*F*N,this._w=X*q*N+Y*F*O;break;case"ZXY":this._x=Y*q*N-X*F*O,this._y=X*F*N+Y*q*O,this._z=X*q*O+Y*F*N,this._w=X*q*N-Y*F*O;break;case"ZYX":this._x=Y*q*N-X*F*O,this._y=X*F*N+Y*q*O,this._z=X*q*O-Y*F*N,this._w=X*q*N+Y*F*O;break;case"YZX":this._x=Y*q*N+X*F*O,this._y=X*F*N+Y*q*O,this._z=X*q*O-Y*F*N,this._w=X*q*N-Y*F*O;break;case"XZY":this._x=Y*q*N-X*F*O,this._y=X*F*N-Y*q*O,this._z=X*q*O+Y*F*N,this._w=X*q*N+Y*F*O;break;default:l0("Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],U=Q[1],H=Q[5],W=Q[9],X=Q[2],q=Q[6],N=Q[10],Y=$+H+N;if(Y>0){let F=0.5/Math.sqrt(Y+1);this._w=0.25/F,this._x=(q-W)*F,this._y=(Z-X)*F,this._z=(U-K)*F}else if($>H&&$>N){let F=2*Math.sqrt(1+$-H-N);this._w=(q-W)/F,this._x=0.25*F,this._y=(K+U)/F,this._z=(Z+X)/F}else if(H>N){let F=2*Math.sqrt(1+H-$-N);this._w=(Z-X)/F,this._x=(K+U)/F,this._y=0.25*F,this._z=(W+q)/F}else{let F=2*Math.sqrt(1+N-$-H);this._w=(U-K)/F,this._x=(Z+X)/F,this._y=(W+q)/F,this._z=0.25*F}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(HJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,H=Q._x,W=Q._y,X=Q._z,q=Q._w;return this._x=$*q+U*H+K*X-Z*W,this._y=K*q+U*W+Z*H-$*X,this._z=Z*q+U*X+$*W-K*H,this._w=U*q-$*H-K*W-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,H=this.dot(J);if(H<0)$=-$,K=-K,Z=-Z,U=-U,H=-H;let W=1-Q;if(H<0.9995){let X=Math.acos(H),q=Math.sin(X);W=Math.sin(W*X)/q,Q=Math.sin(Q*X)/q,this._x=this._x*W+$*Q,this._y=this._y*W+K*Q,this._z=this._z*W+Z*Q,this._w=this._w*W+U*Q,this._onChangeCallback()}else this._x=this._x*W+$*Q,this._y=this._y*W+K*Q,this._z=this._z*W+Z*Q,this._w=this._w*W+U*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(oK.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(oK.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,U=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*U,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*U,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,U=J.y,H=J.z,W=J.w,X=2*(U*K-H*$),q=2*(H*Q-Z*K),N=2*(Z*$-U*Q);return this.x=Q+W*X+U*N-H*q,this.y=$+W*q+H*X-Z*N,this.z=K+W*N+Z*q-U*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=HJ(this.x,J.x,Q.x),this.y=HJ(this.y,J.y,Q.y),this.z=HJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=HJ(this.x,J,Q),this.y=HJ(this.y,J,Q),this.z=HJ(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(HJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,U=Q.x,H=Q.y,W=Q.z;return this.x=K*W-Z*H,this.y=Z*U-$*W,this.z=$*H-K*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return EQ.copy(this).projectOnVector(J),this.sub(EQ)}reflect(J){return this.sub(EQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(HJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var EQ=new y,oK=new o9;class a0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,K,Z,U,H,W,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,H,W,X)}set(J,Q,$,K,Z,U,H,W,X){let q=this.elements;return q[0]=J,q[1]=K,q[2]=H,q[3]=Q,q[4]=Z,q[5]=W,q[6]=$,q[7]=U,q[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],H=$[3],W=$[6],X=$[1],q=$[4],N=$[7],Y=$[2],F=$[5],O=$[8],V=K[0],R=K[3],D=K[6],G=K[1],L=K[4],k=K[7],M=K[2],B=K[5],_=K[8];return Z[0]=U*V+H*G+W*M,Z[3]=U*R+H*L+W*B,Z[6]=U*D+H*k+W*_,Z[1]=X*V+q*G+N*M,Z[4]=X*R+q*L+N*B,Z[7]=X*D+q*k+N*_,Z[2]=Y*V+F*G+O*M,Z[5]=Y*R+F*L+O*B,Z[8]=Y*D+F*k+O*_,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8];return Q*U*q-Q*H*X-$*Z*q+$*H*W+K*Z*X-K*U*W}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8],N=q*U-H*X,Y=H*W-q*Z,F=X*Z-U*W,O=Q*N+$*Y+K*F;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/O;return J[0]=N*V,J[1]=(K*X-q*$)*V,J[2]=(H*$-K*U)*V,J[3]=Y*V,J[4]=(q*Q-K*W)*V,J[5]=(K*Z-H*Q)*V,J[6]=F*V,J[7]=($*W-X*Q)*V,J[8]=(U*Q-$*Z)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,U,H){let W=Math.cos(Z),X=Math.sin(Z);return this.set($*W,$*X,-$*(W*U+X*H)+U+J,-K*X,K*W,-K*(-X*U+W*H)+H+Q,0,0,1),this}scale(J,Q){return B6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(GQ.makeScale(J,Q)),this}rotate(J){return B6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(GQ.makeRotation(-J)),this}translate(J,Q){return B6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(GQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var GQ=new a0,aK=new a0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),rK=new a0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function HW(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,U,H){if(this.enabled===!1||U===H||!U||!H)return Z;if(this.spaces[U].transfer==="srgb")Z.r=c9(Z.r),Z.g=c9(Z.g),Z.b=c9(Z.b);if(this.spaces[U].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[U].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=Q6(Z.r),Z.g=Q6(Z.g),Z.b=Q6(Z.b);return Z},workingToColorSpace:function(Z,U){return this.convert(Z,this.workingColorSpace,U)},colorSpaceToWorking:function(Z,U){return this.convert(Z,U,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,U=this.workingColorSpace){return Z.fromArray(this.spaces[U].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,U,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[U].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:aK,fromXYZ:rK,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:aK,fromXYZ:rK,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var FJ=HW();function c9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function Q6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var b8;class g${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(b8===void 0)b8=_6("canvas");b8.width=J.width,b8.height=J.height;let K=b8.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=b8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=_6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let U=0;U<Z.length;U++)Z[U]=c9(Z[U]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(c9(Q[$]/255)*255);else Q[$]=c9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return l0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var WW=0;class v6{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:WW++}),this.uuid=P8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let U=0,H=K.length;U<H;U++)if(K[U].isDataTexture)Z.push(DQ(K[U].image));else Z.push(DQ(K[U]))}else Z=DQ(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function DQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return g$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return l0("Texture: Unable to serialize Texture."),{}}var XW=0,VQ=new y;class dJ extends i9{constructor(J=dJ.DEFAULT_IMAGE,Q=dJ.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,U=1008,H=1023,W=1009,X=dJ.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:XW++}),this.uuid=P8(),this.name="",this.source=new v6(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=U,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=W,this.offset=new C0(0,0),this.repeat=new C0(1,1),this.center=new C0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new a0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(VQ).x}get height(){return this.source.getSize(VQ).y}get depth(){return this.source.getSize(VQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){l0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){l0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}dJ.DEFAULT_IMAGE=null;dJ.DEFAULT_MAPPING=300;dJ.DEFAULT_ANISOTROPY=1;class xJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,K=1){this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K+U[12]*Z,this.y=U[1]*Q+U[5]*$+U[9]*K+U[13]*Z,this.z=U[2]*Q+U[6]*$+U[10]*K+U[14]*Z,this.w=U[3]*Q+U[7]*$+U[11]*K+U[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,U=0.01,H=0.1,W=J.elements,X=W[0],q=W[4],N=W[8],Y=W[1],F=W[5],O=W[9],V=W[2],R=W[6],D=W[10];if(Math.abs(q-Y)<0.01&&Math.abs(N-V)<0.01&&Math.abs(O-R)<0.01){if(Math.abs(q+Y)<0.1&&Math.abs(N+V)<0.1&&Math.abs(O+R)<0.1&&Math.abs(X+F+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let L=(X+1)/2,k=(F+1)/2,M=(D+1)/2,B=(q+Y)/4,_=(N+V)/4,E=(O+R)/4;if(L>k&&L>M)if(L<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(L),K=B/$,Z=_/$;else if(k>M)if(k<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(k),$=B/K,Z=E/K;else if(M<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(M),$=_/Z,K=E/Z;return this.set($,K,Z,Q),this}let G=Math.sqrt((R-O)*(R-O)+(N-V)*(N-V)+(Y-q)*(Y-q));if(Math.abs(G)<0.001)G=1;return this.x=(R-O)/G,this.y=(N-V)/G,this.z=(Y-q)/G,this.w=Math.acos((X+F+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=HJ(this.x,J.x,Q.x),this.y=HJ(this.y,J.y,Q.y),this.z=HJ(this.z,J.z,Q.z),this.w=HJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=HJ(this.x,J,Q),this.y=HJ(this.y,J,Q),this.z=HJ(this.z,J,Q),this.w=HJ(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(HJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class p$ extends i9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new xJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new xJ(0,0,J,Q),this.textures=[];let K=$.count;for(let Z=0;Z<K;Z++)this.textures[Z]=new dJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,Z=this.textures.length;K<Z;K++)if(this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=$,this.textures[K].isData3DTexture!==!0)this.textures[K].isArrayTexture=this.textures[K].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new v6(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class M9 extends p${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class y7 extends dJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class m$ extends dJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class NJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,K,Z,U,H,W,X,q,N,Y,F,O,V,R){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,H,W,X,q,N,Y,F,O,V,R)}set(J,Q,$,K,Z,U,H,W,X,q,N,Y,F,O,V,R){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=K,D[1]=Z,D[5]=U,D[9]=H,D[13]=W,D[2]=X,D[6]=q,D[10]=N,D[14]=Y,D[3]=F,D[7]=O,D[11]=V,D[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new NJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,K=1/x8.setFromMatrixColumn(J,0).length(),Z=1/x8.setFromMatrixColumn(J,1).length(),U=1/x8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,U=Math.cos($),H=Math.sin($),W=Math.cos(K),X=Math.sin(K),q=Math.cos(Z),N=Math.sin(Z);if(J.order==="XYZ"){let Y=U*q,F=U*N,O=H*q,V=H*N;Q[0]=W*q,Q[4]=-W*N,Q[8]=X,Q[1]=F+O*X,Q[5]=Y-V*X,Q[9]=-H*W,Q[2]=V-Y*X,Q[6]=O+F*X,Q[10]=U*W}else if(J.order==="YXZ"){let Y=W*q,F=W*N,O=X*q,V=X*N;Q[0]=Y+V*H,Q[4]=O*H-F,Q[8]=U*X,Q[1]=U*N,Q[5]=U*q,Q[9]=-H,Q[2]=F*H-O,Q[6]=V+Y*H,Q[10]=U*W}else if(J.order==="ZXY"){let Y=W*q,F=W*N,O=X*q,V=X*N;Q[0]=Y-V*H,Q[4]=-U*N,Q[8]=O+F*H,Q[1]=F+O*H,Q[5]=U*q,Q[9]=V-Y*H,Q[2]=-U*X,Q[6]=H,Q[10]=U*W}else if(J.order==="ZYX"){let Y=U*q,F=U*N,O=H*q,V=H*N;Q[0]=W*q,Q[4]=O*X-F,Q[8]=Y*X+V,Q[1]=W*N,Q[5]=V*X+Y,Q[9]=F*X-O,Q[2]=-X,Q[6]=H*W,Q[10]=U*W}else if(J.order==="YZX"){let Y=U*W,F=U*X,O=H*W,V=H*X;Q[0]=W*q,Q[4]=V-Y*N,Q[8]=O*N+F,Q[1]=N,Q[5]=U*q,Q[9]=-H*q,Q[2]=-X*q,Q[6]=F*N+O,Q[10]=Y-V*N}else if(J.order==="XZY"){let Y=U*W,F=U*X,O=H*W,V=H*X;Q[0]=W*q,Q[4]=-N,Q[8]=X*q,Q[1]=Y*N+V,Q[5]=U*q,Q[9]=F*N-O,Q[2]=O*N-F,Q[6]=H*q,Q[10]=V*N+Y}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(qW,J,FW)}lookAt(J,Q,$){let K=this.elements;if(N9.subVectors(J,Q),N9.lengthSq()===0)N9.z=1;if(N9.normalize(),e9.crossVectors($,N9),e9.lengthSq()===0){if(Math.abs($.z)===1)N9.x+=0.0001;else N9.z+=0.0001;N9.normalize(),e9.crossVectors($,N9)}return e9.normalize(),r6.crossVectors(N9,e9),K[0]=e9.x,K[4]=r6.x,K[8]=N9.x,K[1]=e9.y,K[5]=r6.y,K[9]=N9.y,K[2]=e9.z,K[6]=r6.z,K[10]=N9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],H=$[4],W=$[8],X=$[12],q=$[1],N=$[5],Y=$[9],F=$[13],O=$[2],V=$[6],R=$[10],D=$[14],G=$[3],L=$[7],k=$[11],M=$[15],B=K[0],_=K[4],E=K[8],A=K[12],C=K[1],j=K[5],P=K[9],w=K[13],p=K[2],S=K[6],u=K[10],s=K[14],f=K[3],d=K[7],g=K[11],m=K[15];return Z[0]=U*B+H*C+W*p+X*f,Z[4]=U*_+H*j+W*S+X*d,Z[8]=U*E+H*P+W*u+X*g,Z[12]=U*A+H*w+W*s+X*m,Z[1]=q*B+N*C+Y*p+F*f,Z[5]=q*_+N*j+Y*S+F*d,Z[9]=q*E+N*P+Y*u+F*g,Z[13]=q*A+N*w+Y*s+F*m,Z[2]=O*B+V*C+R*p+D*f,Z[6]=O*_+V*j+R*S+D*d,Z[10]=O*E+V*P+R*u+D*g,Z[14]=O*A+V*w+R*s+D*m,Z[3]=G*B+L*C+k*p+M*f,Z[7]=G*_+L*j+k*S+M*d,Z[11]=G*E+L*P+k*u+M*g,Z[15]=G*A+L*w+k*s+M*m,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],U=J[1],H=J[5],W=J[9],X=J[13],q=J[2],N=J[6],Y=J[10],F=J[14],O=J[3],V=J[7],R=J[11],D=J[15],G=W*F-X*Y,L=H*F-X*N,k=H*Y-W*N,M=U*F-X*q,B=U*Y-W*q,_=U*N-H*q;return Q*(V*G-R*L+D*k)-$*(O*G-R*M+D*B)+K*(O*L-V*M+D*_)-Z*(O*k-V*B+R*_)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[1],U=J[5],H=J[9],W=J[2],X=J[6],q=J[10];return Q*(U*q-H*X)-$*(Z*q-H*W)+K*(Z*X-U*W)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8],N=J[9],Y=J[10],F=J[11],O=J[12],V=J[13],R=J[14],D=J[15],G=Q*H-$*U,L=Q*W-K*U,k=Q*X-Z*U,M=$*W-K*H,B=$*X-Z*H,_=K*X-Z*W,E=q*V-N*O,A=q*R-Y*O,C=q*D-F*O,j=N*R-Y*V,P=N*D-F*V,w=Y*D-F*R,p=G*w-L*P+k*j+M*C-B*A+_*E;if(p===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/p;return J[0]=(H*w-W*P+X*j)*S,J[1]=(K*P-$*w-Z*j)*S,J[2]=(V*_-R*B+D*M)*S,J[3]=(Y*B-N*_-F*M)*S,J[4]=(W*C-U*w-X*A)*S,J[5]=(Q*w-K*C+Z*A)*S,J[6]=(R*k-O*_-D*L)*S,J[7]=(q*_-Y*k+F*L)*S,J[8]=(U*P-H*C+X*E)*S,J[9]=($*C-Q*P-Z*E)*S,J[10]=(O*B-V*k+D*G)*S,J[11]=(N*k-q*B-F*G)*S,J[12]=(H*A-U*j-W*E)*S,J[13]=(Q*j-$*A+K*E)*S,J[14]=(V*L-O*M-R*G)*S,J[15]=(q*M-N*L+Y*G)*S,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,U=J.x,H=J.y,W=J.z,X=Z*U,q=Z*H;return this.set(X*U+$,X*H-K*W,X*W+K*H,0,X*H+K*W,q*H+$,q*W-K*U,0,X*W-K*H,q*W+K*U,Z*W*W+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,U){return this.set(1,$,Z,0,J,1,U,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,U=Q._y,H=Q._z,W=Q._w,X=Z+Z,q=U+U,N=H+H,Y=Z*X,F=Z*q,O=Z*N,V=U*q,R=U*N,D=H*N,G=W*X,L=W*q,k=W*N,M=$.x,B=$.y,_=$.z;return K[0]=(1-(V+D))*M,K[1]=(F+k)*M,K[2]=(O-L)*M,K[3]=0,K[4]=(F-k)*B,K[5]=(1-(Y+D))*B,K[6]=(R+G)*B,K[7]=0,K[8]=(O+L)*_,K[9]=(R-G)*_,K[10]=(1-(Y+V))*_,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let U=x8.set(K[0],K[1],K[2]).length(),H=x8.set(K[4],K[5],K[6]).length(),W=x8.set(K[8],K[9],K[10]).length();if(Z<0)U=-U;_9.copy(this);let X=1/U,q=1/H,N=1/W;return _9.elements[0]*=X,_9.elements[1]*=X,_9.elements[2]*=X,_9.elements[4]*=q,_9.elements[5]*=q,_9.elements[6]*=q,_9.elements[8]*=N,_9.elements[9]*=N,_9.elements[10]*=N,Q.setFromRotationMatrix(_9),$.x=U,$.y=H,$.z=W,this}makePerspective(J,Q,$,K,Z,U,H=2000,W=!1){let X=this.elements,q=2*Z/(Q-J),N=2*Z/($-K),Y=(Q+J)/(Q-J),F=($+K)/($-K),O,V;if(W)O=Z/(U-Z),V=U*Z/(U-Z);else if(H===2000)O=-(U+Z)/(U-Z),V=-2*U*Z/(U-Z);else if(H===2001)O=-U/(U-Z),V=-U*Z/(U-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=q,X[4]=0,X[8]=Y,X[12]=0,X[1]=0,X[5]=N,X[9]=F,X[13]=0,X[2]=0,X[6]=0,X[10]=O,X[14]=V,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,K,Z,U,H=2000,W=!1){let X=this.elements,q=2/(Q-J),N=2/($-K),Y=-(Q+J)/(Q-J),F=-($+K)/($-K),O,V;if(W)O=1/(U-Z),V=U/(U-Z);else if(H===2000)O=-2/(U-Z),V=-(U+Z)/(U-Z);else if(H===2001)O=-1/(U-Z),V=-Z/(U-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=q,X[4]=0,X[8]=0,X[12]=Y,X[1]=0,X[5]=N,X[9]=0,X[13]=F,X[2]=0,X[6]=0,X[10]=O,X[14]=V,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var x8=new y,_9=new NJ,qW=new y(0,0,0),FW=new y(1,1,1),e9=new y,r6=new y,N9=new y,tK=new NJ,eK=new o9;class w9{constructor(J=0,Q=0,$=0,K=w9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],U=K[4],H=K[8],W=K[1],X=K[5],q=K[9],N=K[2],Y=K[6],F=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(HJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-q,F),this._z=Math.atan2(-U,Z);else this._x=Math.atan2(Y,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-HJ(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(H,F),this._z=Math.atan2(W,X);else this._y=Math.atan2(-N,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(HJ(Y,-1,1)),Math.abs(Y)<0.9999999)this._y=Math.atan2(-N,F),this._z=Math.atan2(-U,X);else this._y=0,this._z=Math.atan2(W,Z);break;case"ZYX":if(this._y=Math.asin(-HJ(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(Y,F),this._z=Math.atan2(W,Z);else this._x=0,this._z=Math.atan2(-U,X);break;case"YZX":if(this._z=Math.asin(HJ(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-q,X),this._y=Math.atan2(-N,Z);else this._x=0,this._y=Math.atan2(H,F);break;case"XZY":if(this._z=Math.asin(-HJ(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(Y,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-q,F),this._y=0;break;default:l0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return tK.makeRotationFromQuaternion(J),this.setFromRotationMatrix(tK,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return eK.setFromEuler(this),this.setFromQuaternion(eK,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}w9.DEFAULT_ORDER="XYZ";class y6{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var YW=0,JZ=new y,g8=new o9,p9=new NJ,t6=new y,O6=new y,NW=new y,OW=new o9,QZ=new y(1,0,0),$Z=new y(0,1,0),KZ=new y(0,0,1),ZZ={type:"added"},EW={type:"removed"},p8={type:"childadded",child:null},RQ={type:"childremoved",child:null};class EJ extends i9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:YW++}),this.uuid=P8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=EJ.DEFAULT_UP.clone();let J=new y,Q=new w9,$=new o9,K=new y(1,1,1);function Z(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new NJ},normalMatrix:{value:new a0}}),this.matrix=new NJ,this.matrixWorld=new NJ,this.matrixAutoUpdate=EJ.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=EJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new y6,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return g8.setFromAxisAngle(J,Q),this.quaternion.multiply(g8),this}rotateOnWorldAxis(J,Q){return g8.setFromAxisAngle(J,Q),this.quaternion.premultiply(g8),this}rotateX(J){return this.rotateOnAxis(QZ,J)}rotateY(J){return this.rotateOnAxis($Z,J)}rotateZ(J){return this.rotateOnAxis(KZ,J)}translateOnAxis(J,Q){return JZ.copy(J).applyQuaternion(this.quaternion),this.position.add(JZ.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(QZ,J)}translateY(J){return this.translateOnAxis($Z,J)}translateZ(J){return this.translateOnAxis(KZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(p9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)t6.copy(J);else t6.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),O6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)p9.lookAt(O6,t6,this.up);else p9.lookAt(t6,O6,this.up);if(this.quaternion.setFromRotationMatrix(p9),K)p9.extractRotation(K.matrixWorld),g8.setFromRotationMatrix(p9),this.quaternion.premultiply(g8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return s0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(ZZ),p8.child=J,this.dispatchEvent(p8),p8.child=null;else s0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(EW),RQ.child=J,this.dispatchEvent(RQ),RQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),p9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),p9.multiply(J.parent.matrixWorld);return J.applyMatrix4(p9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(ZZ),p8.child=J,this.dispatchEvent(p8),p8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(O6,J,NW),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(O6,OW,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:K}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*K,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*K,Z[14]+=K-Z[2]*Q-Z[6]*$-Z[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let K=this.parent;if(J===!0&&K!==null)K.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let U=0,H=Z.length;U<H;U++)Z[U].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((H)=>({...H})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Z(H,W){if(H[W.uuid]===void 0)H[W.uuid]=W.toJSON(J);return W.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let W=H.shapes;if(Array.isArray(W))for(let X=0,q=W.length;X<q;X++){let N=W[X];Z(J.shapes,N)}else Z(J.shapes,W)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let W=0,X=this.material.length;W<X;W++)H.push(Z(J.materials,this.material[W]));K.material=H}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let H=0;H<this.children.length;H++)K.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let H=0;H<this.animations.length;H++){let W=this.animations[H];K.animations.push(Z(J.animations,W))}}if(Q){let H=U(J.geometries),W=U(J.materials),X=U(J.textures),q=U(J.images),N=U(J.shapes),Y=U(J.skeletons),F=U(J.animations),O=U(J.nodes);if(H.length>0)$.geometries=H;if(W.length>0)$.materials=W;if(X.length>0)$.textures=X;if(q.length>0)$.images=q;if(N.length>0)$.shapes=N;if(Y.length>0)$.skeletons=Y;if(F.length>0)$.animations=F;if(O.length>0)$.nodes=O}return $.object=K,$;function U(H){let W=[];for(let X in H){let q=H[X];delete q.metadata,W.push(q)}return W}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}EJ.DEFAULT_UP=new y(0,1,0);EJ.DEFAULT_MATRIX_AUTO_UPDATE=!0;EJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class j0 extends EJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var GW={type:"move"};class f6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new j0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new j0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new j0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,U=null,H=this._targetRay,W=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){U=!0;for(let V of J.hand.values()){let R=Q.getJointPose(V,$),D=this._getHandJoint(X,V);if(R!==null)D.matrix.fromArray(R.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=R.radius;D.visible=R!==null}let q=X.joints["index-finger-tip"],N=X.joints["thumb-tip"],Y=q.position.distanceTo(N.position),F=0.02,O=0.005;if(X.inputState.pinching&&Y>F+O)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&Y<=F-O)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(W!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;if(W.eventsEnabled)W.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,K.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(K.linearVelocity);else H.hasLinearVelocity=!1;if(K.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(K.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(GW)}}}if(H!==null)H.visible=K!==null;if(W!==null)W.visible=Z!==null;if(X!==null)X.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new j0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var wU={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},J8={h:0,s:0,l:0},e6={h:0,s:0,l:0};function MQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class B0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,FJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,K=FJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,FJ.colorSpaceToWorking(this,K),this}setHSL(J,Q,$,K=FJ.workingColorSpace){if(J=UW(J,1),Q=HJ(Q,0,1),$=HJ($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-Z;this.r=MQ(U,Z,J+0.3333333333333333),this.g=MQ(U,Z,J),this.b=MQ(U,Z,J-0.3333333333333333)}return FJ.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)l0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,U=K[1],H=K[2];switch(U){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:l0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],U=Z.length;if(U===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(Z,16),Q);else l0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=wU[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else l0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=c9(J.r),this.g=c9(J.g),this.b=c9(J.b),this}copyLinearToSRGB(J){return this.r=Q6(J.r),this.g=Q6(J.g),this.b=Q6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return FJ.workingToColorSpace($9.copy(this),J),Math.round(HJ($9.r*255,0,255))*65536+Math.round(HJ($9.g*255,0,255))*256+Math.round(HJ($9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=FJ.workingColorSpace){FJ.workingToColorSpace($9.copy(this),Q);let{r:$,g:K,b:Z}=$9,U=Math.max($,K,Z),H=Math.min($,K,Z),W,X,q=(H+U)/2;if(H===U)W=0,X=0;else{let N=U-H;switch(X=q<=0.5?N/(U+H):N/(2-U-H),U){case $:W=(K-Z)/N+(K<Z?6:0);break;case K:W=(Z-$)/N+2;break;case Z:W=($-K)/N+4;break}W/=6}return J.h=W,J.s=X,J.l=q,J}getRGB(J,Q=FJ.workingColorSpace){return FJ.workingToColorSpace($9.copy(this),Q),J.r=$9.r,J.g=$9.g,J.b=$9.b,J}getStyle(J="srgb"){FJ.workingToColorSpace($9.copy(this),J);let{r:Q,g:$,b:K}=$9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(J8),this.setHSL(J8.h+J,J8.s+Q,J8.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(J8),J.getHSL(e6);let $=OQ(J8.h,e6.h,Q),K=OQ(J8.s,e6.s,Q),Z=OQ(J8.l,e6.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var $9=new B0;B0.NAMES=wU;class h6{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new B0(J),this.density=Q}clone(){return new h6(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class f7 extends EJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new w9,this.environmentIntensity=1,this.environmentRotation=new w9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var z9=new y,m9=new y,LQ=new y,u9=new y,m8=new y,u8=new y,UZ=new y,kQ=new y,BQ=new y,AQ=new y,IQ=new xJ,_Q=new xJ,zQ=new xJ;class E9{constructor(J=new y,Q=new y,$=new y){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),z9.subVectors(J,Q),K.cross(z9);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){z9.subVectors(K,Q),m9.subVectors($,Q),LQ.subVectors(J,Q);let U=z9.dot(z9),H=z9.dot(m9),W=z9.dot(LQ),X=m9.dot(m9),q=m9.dot(LQ),N=U*X-H*H;if(N===0)return Z.set(0,0,0),null;let Y=1/N,F=(X*W-H*q)*Y,O=(U*q-H*W)*Y;return Z.set(1-F-O,O,F)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,u9)===null)return!1;return u9.x>=0&&u9.y>=0&&u9.x+u9.y<=1}static getInterpolation(J,Q,$,K,Z,U,H,W){if(this.getBarycoord(J,Q,$,K,u9)===null){if(W.x=0,W.y=0,"z"in W)W.z=0;if("w"in W)W.w=0;return null}return W.setScalar(0),W.addScaledVector(Z,u9.x),W.addScaledVector(U,u9.y),W.addScaledVector(H,u9.z),W}static getInterpolatedAttribute(J,Q,$,K,Z,U){return IQ.setScalar(0),_Q.setScalar(0),zQ.setScalar(0),IQ.fromBufferAttribute(J,Q),_Q.fromBufferAttribute(J,$),zQ.fromBufferAttribute(J,K),U.setScalar(0),U.addScaledVector(IQ,Z.x),U.addScaledVector(_Q,Z.y),U.addScaledVector(zQ,Z.z),U}static isFrontFacing(J,Q,$,K){return z9.subVectors($,Q),m9.subVectors(J,Q),z9.cross(m9).dot(K)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return z9.subVectors(this.c,this.b),m9.subVectors(this.a,this.b),z9.cross(m9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return E9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return E9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return E9.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return E9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return E9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,U,H;m8.subVectors(K,$),u8.subVectors(Z,$),kQ.subVectors(J,$);let W=m8.dot(kQ),X=u8.dot(kQ);if(W<=0&&X<=0)return Q.copy($);BQ.subVectors(J,K);let q=m8.dot(BQ),N=u8.dot(BQ);if(q>=0&&N<=q)return Q.copy(K);let Y=W*N-q*X;if(Y<=0&&W>=0&&q<=0&&W-q>0)return U=W/(W-q),Q.copy($).addScaledVector(m8,U);AQ.subVectors(J,Z);let F=m8.dot(AQ),O=u8.dot(AQ);if(O>=0&&F<=O)return Q.copy(Z);let V=F*X-W*O;if(V<=0&&X>=0&&O<=0)return H=X/(X-O),Q.copy($).addScaledVector(u8,H);let R=q*O-F*N;if(R<=0&&N-q>=0&&F-O>=0)return UZ.subVectors(Z,K),H=(N-q)/(N-q+(F-O)),Q.copy(K).addScaledVector(UZ,H);let D=1/(R+V+Y);return U=V*D,H=Y*D,Q.copy($).addScaledVector(m8,U).addScaledVector(u8,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class a9{constructor(J=new y(1/0,1/0,1/0),Q=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(C9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(C9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=C9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let U=0,H=Z.count;U<H;U++){if(J.isMesh===!0)J.getVertexPosition(U,C9);else C9.fromBufferAttribute(Z,U);C9.applyMatrix4(J.matrixWorld),this.expandByPoint(C9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();J7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();J7.copy($.boundingBox)}J7.applyMatrix4(J.matrixWorld),this.union(J7)}}let K=J.children;for(let Z=0,U=K.length;Z<U;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,C9),C9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(E6),Q7.subVectors(this.max,E6),d8.subVectors(J.a,E6),l8.subVectors(J.b,E6),c8.subVectors(J.c,E6),Q8.subVectors(l8,d8),$8.subVectors(c8,l8),D8.subVectors(d8,c8);let Q=[0,-Q8.z,Q8.y,0,-$8.z,$8.y,0,-D8.z,D8.y,Q8.z,0,-Q8.x,$8.z,0,-$8.x,D8.z,0,-D8.x,-Q8.y,Q8.x,0,-$8.y,$8.x,0,-D8.y,D8.x,0];if(!CQ(Q,d8,l8,c8,Q7))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!CQ(Q,d8,l8,c8,Q7))return!1;return $7.crossVectors(Q8,$8),Q=[$7.x,$7.y,$7.z],CQ(Q,d8,l8,c8,Q7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,C9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(C9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return d9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),d9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),d9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),d9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),d9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),d9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),d9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),d9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(d9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var d9=[new y,new y,new y,new y,new y,new y,new y,new y],C9=new y,J7=new a9,d8=new y,l8=new y,c8=new y,Q8=new y,$8=new y,D8=new y,E6=new y,Q7=new y,$7=new y,V8=new y;function CQ(J,Q,$,K,Z){for(let U=0,H=J.length-3;U<=H;U+=3){V8.fromArray(J,U);let W=Z.x*Math.abs(V8.x)+Z.y*Math.abs(V8.y)+Z.z*Math.abs(V8.z),X=Q.dot(V8),q=$.dot(V8),N=K.dot(V8);if(Math.max(-Math.max(X,q,N),Math.min(X,q,N))>W)return!1}return!0}var pJ=new y,K7=new C0,DW=0;class jJ extends i9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:DW++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?v7(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)K7.fromBufferAttribute(this,Q),K7.applyMatrix3(J),this.setXY(Q,K7.x,K7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)pJ.fromBufferAttribute(this,Q),pJ.applyMatrix3(J),this.setXYZ(Q,pJ.x,pJ.y,pJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)pJ.fromBufferAttribute(this,Q),pJ.applyMatrix4(J),this.setXYZ(Q,pJ.x,pJ.y,pJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)pJ.fromBufferAttribute(this,Q),pJ.applyNormalMatrix(J),this.setXYZ(Q,pJ.x,pJ.y,pJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)pJ.fromBufferAttribute(this,Q),pJ.transformDirection(J),this.setXYZ(Q,pJ.x,pJ.y,pJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):TU(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):SU(J,this.array)}}class h7 extends jJ{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class b7 extends jJ{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class JJ extends jJ{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var VW=new a9,G6=new y,PQ=new y;class F8{constructor(J=new y,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else VW.setFromPoints(J).getCenter($);let K=0;for(let Z=0,U=J.length;Z<U;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;G6.subVectors(J,this.center);let Q=G6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(G6,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else PQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(G6.copy(J.center).add(PQ)),this.expandByPoint(G6.copy(J.center).sub(PQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var RW=0,D9=new NJ,TQ=new EJ,n8=new y,O9=new a9,D6=new a9,iJ=new y;class vJ extends i9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RW++}),this.uuid=P8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((KW(J))?b7:h7)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new a0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return D9.makeRotationFromQuaternion(J),this.applyMatrix4(D9),this}rotateX(J){return D9.makeRotationX(J),this.applyMatrix4(D9),this}rotateY(J){return D9.makeRotationY(J),this.applyMatrix4(D9),this}rotateZ(J){return D9.makeRotationZ(J),this.applyMatrix4(D9),this}translate(J,Q,$){return D9.makeTranslation(J,Q,$),this.applyMatrix4(D9),this}scale(J,Q,$){return D9.makeScale(J,Q,$),this.applyMatrix4(D9),this}lookAt(J){return TQ.lookAt(J),TQ.updateMatrix(),this.applyMatrix4(TQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(n8).negate(),this.translate(n8.x,n8.y,n8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new JJ($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)l0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new a9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){s0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(O9.setFromBufferAttribute(Z),this.morphTargetsRelative)iJ.addVectors(this.boundingBox.min,O9.min),this.boundingBox.expandByPoint(iJ),iJ.addVectors(this.boundingBox.max,O9.max),this.boundingBox.expandByPoint(iJ);else this.boundingBox.expandByPoint(O9.min),this.boundingBox.expandByPoint(O9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))s0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new F8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){s0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(J){let $=this.boundingSphere.center;if(O9.setFromBufferAttribute(J),Q)for(let Z=0,U=Q.length;Z<U;Z++){let H=Q[Z];if(D6.setFromBufferAttribute(H),this.morphTargetsRelative)iJ.addVectors(O9.min,D6.min),O9.expandByPoint(iJ),iJ.addVectors(O9.max,D6.max),O9.expandByPoint(iJ);else O9.expandByPoint(D6.min),O9.expandByPoint(D6.max)}O9.getCenter($);let K=0;for(let Z=0,U=J.count;Z<U;Z++)iJ.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(iJ));if(Q)for(let Z=0,U=Q.length;Z<U;Z++){let H=Q[Z],W=this.morphTargetsRelative;for(let X=0,q=H.count;X<q;X++){if(iJ.fromBufferAttribute(H,X),W)n8.fromBufferAttribute(J,X),iJ.add(n8);K=Math.max(K,$.distanceToSquared(iJ))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))s0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){s0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q,U=this.getAttribute("tangent");if(U===void 0||U.count!==$.count)U=new jJ(new Float32Array(4*$.count),4),this.setAttribute("tangent",U);let H=[],W=[],X=new Uint8Array($.count);for(let A=0;A<$.count;A++)H[A]=new y,W[A]=new y;let q=new y,N=new y,Y=new y,F=new C0,O=new C0,V=new C0,R=new y,D=new y;function G(A,C,j){X[A]=X[C]=X[j]=1,q.fromBufferAttribute($,A),N.fromBufferAttribute($,C),Y.fromBufferAttribute($,j),F.fromBufferAttribute(Z,A),O.fromBufferAttribute(Z,C),V.fromBufferAttribute(Z,j),N.sub(q),Y.sub(q),O.sub(F),V.sub(F);let P=1/(O.x*V.y-V.x*O.y);if(!isFinite(P))return;R.copy(N).multiplyScalar(V.y).addScaledVector(Y,-O.y).multiplyScalar(P),D.copy(Y).multiplyScalar(O.x).addScaledVector(N,-V.x).multiplyScalar(P),H[A].add(R),H[C].add(R),H[j].add(R),W[A].add(D),W[C].add(D),W[j].add(D)}let L=this.groups;if(L.length===0)L=[{start:0,count:J.count}];for(let A=0,C=L.length;A<C;++A){let j=L[A],P=j.start,w=j.count;for(let p=P,S=P+w;p<S;p+=3)G(J.getX(p+0),J.getX(p+1),J.getX(p+2))}let k=new y,M=new y,B=new y,_=new y;function E(A){B.fromBufferAttribute(K,A),_.copy(B);let C=H[A];k.copy(C),k.sub(B.multiplyScalar(B.dot(C))).normalize(),M.crossVectors(_,C);let P=M.dot(W[A])<0?-1:1;U.setXYZW(A,k.x,k.y,k.z,P)}for(let A=0,C=$.count;A<C;++A)if(X[A])E(A);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new jJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let Y=0,F=$.count;Y<F;Y++)$.setXYZ(Y,0,0,0);let K=new y,Z=new y,U=new y,H=new y,W=new y,X=new y,q=new y,N=new y;if(J)for(let Y=0,F=J.count;Y<F;Y+=3){let O=J.getX(Y+0),V=J.getX(Y+1),R=J.getX(Y+2);K.fromBufferAttribute(Q,O),Z.fromBufferAttribute(Q,V),U.fromBufferAttribute(Q,R),q.subVectors(U,Z),N.subVectors(K,Z),q.cross(N),H.fromBufferAttribute($,O),W.fromBufferAttribute($,V),X.fromBufferAttribute($,R),H.add(q),W.add(q),X.add(q),$.setXYZ(O,H.x,H.y,H.z),$.setXYZ(V,W.x,W.y,W.z),$.setXYZ(R,X.x,X.y,X.z)}else for(let Y=0,F=Q.count;Y<F;Y+=3)K.fromBufferAttribute(Q,Y+0),Z.fromBufferAttribute(Q,Y+1),U.fromBufferAttribute(Q,Y+2),q.subVectors(U,Z),N.subVectors(K,Z),q.cross(N),$.setXYZ(Y+0,q.x,q.y,q.z),$.setXYZ(Y+1,q.x,q.y,q.z),$.setXYZ(Y+2,q.x,q.y,q.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)iJ.fromBufferAttribute(J,Q),iJ.normalize(),J.setXYZ(Q,iJ.x,iJ.y,iJ.z)}toNonIndexed(){function J(H,W){let{array:X,itemSize:q,normalized:N}=H,Y=new X.constructor(W.length*q),F=0,O=0;for(let V=0,R=W.length;V<R;V++){if(H.isInterleavedBufferAttribute)F=W[V]*H.data.stride+H.offset;else F=W[V]*q;for(let D=0;D<q;D++)Y[O++]=X[F++]}return new jJ(Y,q,N)}if(this.index===null)return l0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new vJ,$=this.index.array,K=this.attributes;for(let H in K){let W=K[H],X=J(W,$);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let W=[],X=Z[H];for(let q=0,N=X.length;q<N;q++){let Y=X[q],F=J(Y,$);W.push(F)}Q.morphAttributes[H]=W}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let H=0,W=U.length;H<W;H++){let X=U[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let W=this.parameters;for(let X in W)if(W[X]!==void 0)J[X]=W[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let W in $){let X=$[W];J.data.attributes[W]=X.toJSON(J.data)}let K={},Z=!1;for(let W in this.morphAttributes){let X=this.morphAttributes[W],q=[];for(let N=0,Y=X.length;N<Y;N++){let F=X[N];q.push(F.toJSON(J.data))}if(q.length>0)K[W]=q,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let X in K){let q=K[X];this.setAttribute(X,q.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let q=[],N=Z[X];for(let Y=0,F=N.length;Y<F;Y++)q.push(N[Y].clone(Q));this.morphAttributes[X]=q}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let X=0,q=U.length;X<q;X++){let N=U[X];this.addGroup(N.start,N.count,N.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let W=J.boundingSphere;if(W!==null)this.boundingSphere=W.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class u${constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=P8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let K=0,Z=this.stride;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=HZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor($,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=HZ(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function HZ(J){if(J.buffer._uuid===void 0)J.buffer._uuid=P8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var H9=new y;class C6{constructor(J,Q,$,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=K,this._normalizationScale=J!==void 0?v7(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.applyMatrix4(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.applyNormalMatrix(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)H9.fromBufferAttribute(this,Q),H9.transformDirection(J),this.setXYZ(Q,H9.x,H9.y,H9.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){z6("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return new jJ(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new C6(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){z6("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):TU(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):SU(J,this.data.array)}}var SQ=new y,MW=new y,LW=new a0;class V9{constructor(J=new y(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=SQ.subVectors($,Q).cross(MW.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let K=J.delta(SQ),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let U=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(U<0||U>1))return null;return Q.copy(J.start).addScaledVector(K,U)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||LW.getNormalMatrix(J),K=this.coplanarPoint(SQ).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var kW=0;class y9 extends i9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:kW++}),this.uuid=P8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){l0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){l0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let U=[];for(let H in Z){let W=Z[H];delete W.metadata,U.push(W)}return U}if(Q){let Z=K(J.textures),U=K(J.images);if(Z.length>0)$.textures=Z;if(U.length>0)$.images=U}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new B0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new V9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new C0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new C0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class b6 extends y9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new B0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var s8,V6=new y,i8=new y,o8=new y,a8=new C0,R6=new C0,jU=new NJ,Z7=new y,M6=new y,U7=new y,WZ=new C0,wQ=new C0,XZ=new C0;class x7 extends EJ{constructor(J=new b6){super();if(this.isSprite=!0,this.type="Sprite",s8===void 0){s8=new vJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new u$(Q,5);s8.setIndex([0,1,2,0,2,3]),s8.setAttribute("position",new C6($,3,0,!1)),s8.setAttribute("uv",new C6($,2,3,!1))}this.geometry=s8,this.material=J,this.center=new C0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)s0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(i8.setFromMatrixScale(this.matrixWorld),jU.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),o8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)i8.multiplyScalar(-o8.z);let $=this.material.rotation,K,Z;if($!==0)Z=Math.cos($),K=Math.sin($);let U=this.center;H7(Z7.set(-0.5,-0.5,0),o8,U,i8,K,Z),H7(M6.set(0.5,-0.5,0),o8,U,i8,K,Z),H7(U7.set(0.5,0.5,0),o8,U,i8,K,Z),WZ.set(0,0),wQ.set(1,0),XZ.set(1,1);let H=J.ray.intersectTriangle(Z7,M6,U7,!1,V6);if(H===null){if(H7(M6.set(-0.5,0.5,0),o8,U,i8,K,Z),wQ.set(0,1),H=J.ray.intersectTriangle(Z7,U7,M6,!1,V6),H===null)return}let W=J.ray.origin.distanceTo(V6);if(W<J.near||W>J.far)return;Q.push({distance:W,point:V6.clone(),uv:E9.getInterpolation(V6,Z7,M6,U7,WZ,wQ,XZ,new C0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function H7(J,Q,$,K,Z,U){if(a8.subVectors(J,$).addScalar(0.5).multiply(K),Z!==void 0)R6.x=U*a8.x-Z*a8.y,R6.y=Z*a8.x+U*a8.y;else R6.copy(a8);J.copy(Q),J.x+=R6.x,J.y+=R6.y,J.applyMatrix4(jU)}var l9=new y,jQ=new y,W7=new y,X7=new y;class x6{constructor(J=new y,Q=new y(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,l9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=l9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return l9.copy(this.origin).addScaledVector(this.direction,Q),l9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){jQ.copy(J).add(Q).multiplyScalar(0.5),W7.copy(Q).sub(J).normalize(),X7.copy(this.origin).sub(jQ);let Z=J.distanceTo(Q)*0.5,U=-this.direction.dot(W7),H=X7.dot(this.direction),W=-X7.dot(W7),X=X7.lengthSq(),q=Math.abs(1-U*U),N,Y,F,O;if(q>0)if(N=U*W-H,Y=U*H-W,O=Z*q,N>=0)if(Y>=-O)if(Y<=O){let V=1/q;N*=V,Y*=V,F=N*(N+U*Y+2*H)+Y*(U*N+Y+2*W)+X}else Y=Z,N=Math.max(0,-(U*Y+H)),F=-N*N+Y*(Y+2*W)+X;else Y=-Z,N=Math.max(0,-(U*Y+H)),F=-N*N+Y*(Y+2*W)+X;else if(Y<=-O)N=Math.max(0,-(-U*Z+H)),Y=N>0?-Z:Math.min(Math.max(-Z,-W),Z),F=-N*N+Y*(Y+2*W)+X;else if(Y<=O)N=0,Y=Math.min(Math.max(-Z,-W),Z),F=Y*(Y+2*W)+X;else N=Math.max(0,-(U*Z+H)),Y=N>0?Z:Math.min(Math.max(-Z,-W),Z),F=-N*N+Y*(Y+2*W)+X;else Y=U>0?-Z:Z,N=Math.max(0,-(U*Y+H)),F=-N*N+Y*(Y+2*W)+X;if($)$.copy(this.origin).addScaledVector(this.direction,N);if(K)K.copy(jQ).addScaledVector(W7,Y);return F}intersectSphere(J,Q){if(J.radius<0)return null;l9.subVectors(J.center,this.origin);let $=l9.dot(this.direction),K=l9.dot(l9)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let U=Math.sqrt(Z-K),H=$-U,W=$+U;if(W<0)return null;if(H<0)return this.at(W,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,U,H,W,X=1/this.direction.x,q=1/this.direction.y,N=1/this.direction.z,Y=this.origin;if(X>=0)$=(J.min.x-Y.x)*X,K=(J.max.x-Y.x)*X;else $=(J.max.x-Y.x)*X,K=(J.min.x-Y.x)*X;if(q>=0)Z=(J.min.y-Y.y)*q,U=(J.max.y-Y.y)*q;else Z=(J.max.y-Y.y)*q,U=(J.min.y-Y.y)*q;if($>U||Z>K)return null;if(Z>$||isNaN($))$=Z;if(U<K||isNaN(K))K=U;if(N>=0)H=(J.min.z-Y.z)*N,W=(J.max.z-Y.z)*N;else H=(J.max.z-Y.z)*N,W=(J.min.z-Y.z)*N;if($>W||H>K)return null;if(H>$||$!==$)$=H;if(W<K||K!==K)K=W;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,l9)!==null}intersectTriangle(J,Q,$,K,Z){let U=this.origin,H=this.direction,W=H.x,X=H.y,q=H.z,N=J.x-U.x,Y=J.y-U.y,F=J.z-U.z,O=Q.x-U.x,V=Q.y-U.y,R=Q.z-U.z,D=$.x-U.x,G=$.y-U.y,L=$.z-U.z,k=Math.abs(W),M=Math.abs(X),B=Math.abs(q),_,E,A,C,j,P,w,p,S,u,s,f;if(k>=M&&k>=B)if(A=W,P=N,S=O,f=D,W>=0)_=X,E=q,C=Y,j=F,w=V,p=R,u=G,s=L;else _=q,E=X,C=F,j=Y,w=R,p=V,u=L,s=G;else if(M>=B)if(A=X,P=Y,S=V,f=G,X>=0)_=q,E=W,C=F,j=N,w=R,p=O,u=L,s=D;else _=W,E=q,C=N,j=F,w=O,p=R,u=D,s=L;else if(A=q,P=F,S=R,f=L,q>=0)_=W,E=X,C=N,j=Y,w=O,p=V,u=D,s=G;else _=X,E=W,C=Y,j=N,w=V,p=O,u=G,s=D;if(A===0)return null;let d=_/A,g=E/A,m=1/A,e=C-d*P,q0=j-g*P,a=w-d*S,r=p-g*S,Z0=u-d*f,K0=s-g*f,X0=Z0*r-K0*a,J0=e*K0-q0*Z0,H0=a*q0-r*e;if(K){if(X0<0||J0<0||H0<0)return null}else if((X0<0||J0<0||H0<0)&&(X0>0||J0>0||H0>0))return null;let D0=X0+J0+H0;if(D0===0)return null;let k0=m*(X0*P+J0*S+H0*f);if(D0>0?k0<0:k0>0)return null;return this.at(k0/D0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class f0 extends y9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new B0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new w9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var qZ=new NJ,R8=new x6,q7=new F8,FZ=new y,F7=new y,Y7=new y,N7=new y,vQ=new y,O7=new y,YZ=new y,E7=new y;class b extends EJ{constructor(J=new vJ,Q=new f0){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let H=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,K=$.attributes.position,Z=$.morphAttributes.position,U=$.morphTargetsRelative;Q.fromBufferAttribute(K,J);let H=this.morphTargetInfluences;if(Z&&H){O7.set(0,0,0);for(let W=0,X=Z.length;W<X;W++){let q=H[W],N=Z[W];if(q===0)continue;if(vQ.fromBufferAttribute(N,J),U)O7.addScaledVector(vQ,q);else O7.addScaledVector(vQ.sub(Q),q)}Q.add(O7)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(q7.copy($.boundingSphere),q7.applyMatrix4(Z),R8.copy(J.ray).recast(J.near),q7.containsPoint(R8.origin)===!1){if(R8.intersectSphere(q7,FZ)===null)return;if(R8.origin.distanceToSquared(FZ)>(J.far-J.near)**2)return}if(qZ.copy(Z).invert(),R8.copy(J.ray).applyMatrix4(qZ),$.boundingBox!==null){if(R8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,R8)}_computeIntersections(J,Q,$){let K,Z=this.geometry,U=this.material,H=Z.index,W=Z.attributes.position,X=Z.attributes.uv,q=Z.attributes.uv1,N=Z.attributes.normal,Y=Z.groups,F=Z.drawRange;if(H!==null)if(Array.isArray(U))for(let O=0,V=Y.length;O<V;O++){let R=Y[O],D=U[R.materialIndex],G=Math.max(R.start,F.start),L=Math.min(H.count,Math.min(R.start+R.count,F.start+F.count));for(let k=G,M=L;k<M;k+=3){let B=H.getX(k),_=H.getX(k+1),E=H.getX(k+2);if(K=G7(this,D,J,$,X,q,N,B,_,E),K)K.faceIndex=Math.floor(k/3),K.face.materialIndex=R.materialIndex,Q.push(K)}}else{let O=Math.max(0,F.start),V=Math.min(H.count,F.start+F.count);for(let R=O,D=V;R<D;R+=3){let G=H.getX(R),L=H.getX(R+1),k=H.getX(R+2);if(K=G7(this,U,J,$,X,q,N,G,L,k),K)K.faceIndex=Math.floor(R/3),Q.push(K)}}else if(W!==void 0)if(Array.isArray(U))for(let O=0,V=Y.length;O<V;O++){let R=Y[O],D=U[R.materialIndex],G=Math.max(R.start,F.start),L=Math.min(W.count,Math.min(R.start+R.count,F.start+F.count));for(let k=G,M=L;k<M;k+=3){let B=k,_=k+1,E=k+2;if(K=G7(this,D,J,$,X,q,N,B,_,E),K)K.faceIndex=Math.floor(k/3),K.face.materialIndex=R.materialIndex,Q.push(K)}}else{let O=Math.max(0,F.start),V=Math.min(W.count,F.start+F.count);for(let R=O,D=V;R<D;R+=3){let G=R,L=R+1,k=R+2;if(K=G7(this,U,J,$,X,q,N,G,L,k),K)K.faceIndex=Math.floor(R/3),Q.push(K)}}}}function BW(J,Q,$,K,Z,U,H,W){let X;if(Q.side===1)X=K.intersectTriangle(H,U,Z,!0,W);else X=K.intersectTriangle(Z,U,H,Q.side===0,W);if(X===null)return null;E7.copy(W),E7.applyMatrix4(J.matrixWorld);let q=$.ray.origin.distanceTo(E7);if(q<$.near||q>$.far)return null;return{distance:q,point:E7.clone(),object:J}}function G7(J,Q,$,K,Z,U,H,W,X,q){J.getVertexPosition(W,F7),J.getVertexPosition(X,Y7),J.getVertexPosition(q,N7);let N=BW(J,Q,$,K,F7,Y7,N7,YZ);if(N){let Y=new y;if(E9.getBarycoord(YZ,F7,Y7,N7,Y),Z)N.uv=E9.getInterpolatedAttribute(Z,W,X,q,Y,new C0);if(U)N.uv1=E9.getInterpolatedAttribute(U,W,X,q,Y,new C0);if(H){if(N.normal=E9.getInterpolatedAttribute(H,W,X,q,Y,new y),N.normal.dot(K.direction)>0)N.normal.multiplyScalar(-1)}let F={a:W,b:X,c:q,normal:new y,materialIndex:0};E9.getNormal(F7,Y7,N7,F.normal),N.face=F,N.barycoord=Y}return N}class g7 extends dJ{constructor(J=null,Q=1,$=1,K,Z,U,H,W,X=1003,q=1003,N,Y){super(null,U,H,W,X,q,K,Z,N,Y);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Z8 extends jJ{constructor(J,Q,$,K=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=K}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var r8=new NJ,NZ=new NJ,D7=[],OZ=new a9,AW=new NJ,L6=new b,k6=new F8;class yJ extends b{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new Z8(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let K=0;K<$;K++)this.setMatrixAt(K,AW)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new a9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,r8),OZ.copy(J.boundingBox).applyMatrix4(r8),this.boundingBox.union(OZ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new F8;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,r8),k6.copy(J.boundingSphere).applyMatrix4(r8),this.boundingSphere.union(k6)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,K=this.morphTexture.source.data.data,Z=$.length+1,U=J*Z+1;for(let H=0;H<$.length;H++)$[H]=K[U+H]}raycast(J,Q){let $=this.matrixWorld,K=this.count;if(L6.geometry=this.geometry,L6.material=this.material,L6.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(k6.copy(this.boundingSphere),k6.applyMatrix4($),J.ray.intersectsSphere(k6)===!1)return;for(let Z=0;Z<K;Z++){this.getMatrixAt(Z,r8),NZ.multiplyMatrices($,r8),L6.matrixWorld=NZ,L6.raycast(J,D7);for(let U=0,H=D7.length;U<H;U++){let W=D7[U];W.instanceId=Z,W.object=this,Q.push(W)}D7.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new Z8(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,K=$.length+1;if(this.morphTexture===null)this.morphTexture=new g7(new Float32Array(K*this.count),K,this.count,1028,1015);let Z=this.morphTexture.source.data.data,U=0;for(let X=0;X<$.length;X++)U+=$[X];let H=this.geometry.morphTargetsRelative?1:1-U,W=K*J;return Z[W]=H,Z.set($,W+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var M8=new F8,IW=new C0(0.5,0.5),V7=new y;class L8{constructor(J=new V9,Q=new V9,$=new V9,K=new V9,Z=new V9,U=new V9){this.planes=[J,Q,$,K,Z,U]}set(J,Q,$,K,Z,U){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(K),H[4].copy(Z),H[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let K=this.planes,Z=J.elements,U=Z[0],H=Z[1],W=Z[2],X=Z[3],q=Z[4],N=Z[5],Y=Z[6],F=Z[7],O=Z[8],V=Z[9],R=Z[10],D=Z[11],G=Z[12],L=Z[13],k=Z[14],M=Z[15];if(K[0].setComponents(X-U,F-q,D-O,M-G).normalize(),K[1].setComponents(X+U,F+q,D+O,M+G).normalize(),K[2].setComponents(X+H,F+N,D+V,M+L).normalize(),K[3].setComponents(X-H,F-N,D-V,M-L).normalize(),$)K[4].setComponents(W,Y,R,k).normalize(),K[5].setComponents(X-W,F-Y,D-R,M-k).normalize();else if(K[4].setComponents(X-W,F-Y,D-R,M-k).normalize(),Q===2000)K[5].setComponents(X+W,F+Y,D+R,M+k).normalize();else if(Q===2001)K[5].setComponents(W,Y,R,k).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();M8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();M8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(M8)}intersectsSprite(J){M8.center.set(0,0,0);let Q=IW.distanceTo(J.center);return M8.radius=0.7071067811865476+Q,M8.applyMatrix4(J.matrixWorld),this.intersectsSphere(M8)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(V7.x=K.normal.x>0?J.max.x:J.min.x,V7.y=K.normal.y>0?J.max.y:J.min.y,V7.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(V7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var EZ=new NJ;class p7{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let K=0;K<Q.length;K++){let Z=Q[K];if(EZ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[K]===void 0)$[K]=new L8;$[K].setFromProjectionMatrix(EZ,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new L8;Q[K].copy($[K])}return this._count=J._count,this}clone(){return new p7().copy(this)}}class d$ extends y9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new B0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var GZ=new NJ,xQ=new x6,R7=new F8,M7=new y;class g6 extends EJ{constructor(J=new vJ,Q=new d$){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Points.threshold,U=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(R7.copy($.boundingSphere),R7.applyMatrix4(K),R7.radius+=Z,J.ray.intersectsSphere(R7)===!1)return;GZ.copy(K).invert(),xQ.copy(J.ray).applyMatrix4(GZ);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),W=H*H,X=$.index,N=$.attributes.position;if(X!==null){let Y=Math.max(0,U.start),F=Math.min(X.count,U.start+U.count);for(let O=Y,V=F;O<V;O++){let R=X.getX(O);M7.fromBufferAttribute(N,R),DZ(M7,R,W,K,J,Q,this)}}else{let Y=Math.max(0,U.start),F=Math.min(N.count,U.start+U.count);for(let O=Y,V=F;O<V;O++)M7.fromBufferAttribute(N,O),DZ(M7,O,W,K,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let H=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function DZ(J,Q,$,K,Z,U,H){let W=xQ.distanceSqToPoint(J);if(W<$){let X=new y;xQ.closestPointToPoint(J,X),X.applyMatrix4(K);let q=Z.ray.origin.distanceTo(X);if(q<Z.near||q>Z.far)return;U.push({distance:q,distanceToRay:Math.sqrt(W),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class m7 extends dJ{constructor(J=[],Q=301,$,K,Z,U,H,W,X,q){super(J,Q,$,K,Z,U,H,W,X,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class MJ extends dJ{constructor(J,Q,$,K,Z,U,H,W,X){super(J,Q,$,K,Z,U,H,W,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Y8 extends dJ{constructor(J,Q,$=1014,K,Z,U,H=1003,W=1003,X,q=1026,N=1){if(q!==1026&&q!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Y={width:J,height:Q,depth:N};super(Y,K,Z,U,H,W,q,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new v6(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class u7 extends Y8{constructor(J,Q=1014,$=301,K,Z,U=1003,H=1003,W,X=1026){let q={width:J,height:J,depth:1},N=[q,q,q,q,q,q];super(J,J,Q,$,K,Z,U,H,W,X);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class d7 extends dJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class N0 extends vJ{constructor(J=1,Q=1,$=1,K=1,Z=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:U};let H=this;K=Math.floor(K),Z=Math.floor(Z),U=Math.floor(U);let W=[],X=[],q=[],N=[],Y=0,F=0;O("z","y","x",-1,-1,$,Q,J,U,Z,0),O("z","y","x",1,-1,$,Q,-J,U,Z,1),O("x","z","y",1,1,J,$,Q,K,U,2),O("x","z","y",1,-1,J,$,-Q,K,U,3),O("x","y","z",1,-1,J,Q,$,K,Z,4),O("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(W),this.setAttribute("position",new JJ(X,3)),this.setAttribute("normal",new JJ(q,3)),this.setAttribute("uv",new JJ(N,2));function O(V,R,D,G,L,k,M,B,_,E,A){let C=k/_,j=M/E,P=k/2,w=M/2,p=B/2,S=_+1,u=E+1,s=0,f=0,d=new y;for(let g=0;g<u;g++){let m=g*j-w;for(let e=0;e<S;e++){let q0=e*C-P;d[V]=q0*G,d[R]=m*L,d[D]=p,X.push(d.x,d.y,d.z),d[V]=0,d[R]=0,d[D]=B>0?1:-1,q.push(d.x,d.y,d.z),N.push(e/_),N.push(1-g/E),s+=1}}for(let g=0;g<E;g++)for(let m=0;m<_;m++){let e=Y+m+S*g,q0=Y+m+S*(g+1),a=Y+(m+1)+S*(g+1),r=Y+(m+1)+S*g;W.push(e,q0,r),W.push(q0,a,r),f+=6}H.addGroup(F,f,A),F+=f,Y+=s}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class G9 extends vJ{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let Z=[],U=[],H=[],W=[],X=new y,q=new C0;U.push(0,0,0),H.push(0,0,1),W.push(0.5,0.5);for(let N=0,Y=3;N<=Q;N++,Y+=3){let F=$+N/Q*K;X.x=J*Math.cos(F),X.y=J*Math.sin(F),U.push(X.x,X.y,X.z),H.push(0,0,1),q.x=(U[Y]/J+1)/2,q.y=(U[Y+1]/J+1)/2,W.push(q.x,q.y)}for(let N=1;N<=Q;N++)Z.push(N,N+1,0);this.setIndex(Z),this.setAttribute("position",new JJ(U,3)),this.setAttribute("normal",new JJ(H,3)),this.setAttribute("uv",new JJ(W,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new G9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class p0 extends vJ{constructor(J=1,Q=1,$=1,K=32,Z=1,U=!1,H=0,W=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:Z,openEnded:U,thetaStart:H,thetaLength:W};let X=this;K=Math.floor(K),Z=Math.floor(Z);let q=[],N=[],Y=[],F=[],O=0,V=[],R=$/2,D=0;if(G(),U===!1){if(J>0)L(!0);if(Q>0)L(!1)}this.setIndex(q),this.setAttribute("position",new JJ(N,3)),this.setAttribute("normal",new JJ(Y,3)),this.setAttribute("uv",new JJ(F,2));function G(){let k=new y,M=new y,B=0,_=(Q-J)/$;for(let E=0;E<=Z;E++){let A=[],C=E/Z,j=C*(Q-J)+J;for(let P=0;P<=K;P++){let w=P/K,p=w*W+H,S=Math.sin(p),u=Math.cos(p);M.x=j*S,M.y=-C*$+R,M.z=j*u,N.push(M.x,M.y,M.z),k.set(S,_,u).normalize(),Y.push(k.x,k.y,k.z),F.push(w,1-C),A.push(O++)}V.push(A)}for(let E=0;E<K;E++)for(let A=0;A<Z;A++){let C=V[A][E],j=V[A+1][E],P=V[A+1][E+1],w=V[A][E+1];if(J>0||A!==0)q.push(C,j,w),B+=3;if(Q>0||A!==Z-1)q.push(j,P,w),B+=3}X.addGroup(D,B,0),D+=B}function L(k){let M=O,B=new C0,_=new y,E=0,A=k===!0?J:Q,C=k===!0?1:-1;for(let P=1;P<=K;P++)N.push(0,R*C,0),Y.push(0,C,0),F.push(0.5,0.5),O++;let j=O;for(let P=0;P<=K;P++){let p=P/K*W+H,S=Math.cos(p),u=Math.sin(p);_.x=A*u,_.y=R*C,_.z=A*S,N.push(_.x,_.y,_.z),Y.push(0,C,0),B.x=S*0.5+0.5,B.y=u*0.5*C+0.5,F.push(B.x,B.y),O++}for(let P=0;P<K;P++){let w=M+P,p=j+P;if(k===!0)q.push(p,p+1,w);else q.push(p+1,p,w);E+=3}X.addGroup(D,E,k===!0?1:2),D+=E}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new p0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class mJ extends p0{constructor(J=1,Q=1,$=32,K=1,Z=!1,U=0,H=Math.PI*2){super(0,J,Q,$,K,Z,U,H);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:K,openEnded:Z,thetaStart:U,thetaLength:H}}static fromJSON(J){return new mJ(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class l7 extends vJ{constructor(J=[],Q=[],$=1,K=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:K};let Z=[],U=[];if(H(K),X($),q(),this.setAttribute("position",new JJ(Z,3)),this.setAttribute("normal",new JJ(Z.slice(),3)),this.setAttribute("uv",new JJ(U,2)),K===0)this.computeVertexNormals();else this.normalizeNormals();function H(G){let L=new y,k=new y,M=new y;for(let B=0;B<Q.length;B+=3)F(Q[B+0],L),F(Q[B+1],k),F(Q[B+2],M),W(L,k,M,G)}function W(G,L,k,M){let B=M+1,_=[];for(let E=0;E<=B;E++){_[E]=[];let A=G.clone().lerp(k,E/B),C=L.clone().lerp(k,E/B),j=B-E;for(let P=0;P<=j;P++)if(P===0&&E===B)_[E][P]=A;else _[E][P]=A.clone().lerp(C,P/j)}for(let E=0;E<B;E++)for(let A=0;A<2*(B-E)-1;A++){let C=Math.floor(A/2);if(A%2===0)Y(_[E][C+1]),Y(_[E+1][C]),Y(_[E][C]);else Y(_[E][C+1]),Y(_[E+1][C+1]),Y(_[E+1][C])}}function X(G){let L=new y;for(let k=0;k<Z.length;k+=3)L.x=Z[k+0],L.y=Z[k+1],L.z=Z[k+2],L.normalize().multiplyScalar(G),Z[k+0]=L.x,Z[k+1]=L.y,Z[k+2]=L.z}function q(){let G=new y;for(let L=0;L<Z.length;L+=3){G.x=Z[L+0],G.y=Z[L+1],G.z=Z[L+2];let k=R(G)/2/Math.PI+0.5,M=D(G)/Math.PI+0.5;U.push(k,1-M)}O(),N()}function N(){for(let G=0;G<U.length;G+=6){let L=U[G+0],k=U[G+2],M=U[G+4],B=Math.max(L,k,M),_=Math.min(L,k,M);if(B>0.9&&_<0.1){if(L<0.2)U[G+0]+=1;if(k<0.2)U[G+2]+=1;if(M<0.2)U[G+4]+=1}}}function Y(G){Z.push(G.x,G.y,G.z)}function F(G,L){let k=G*3;L.x=J[k+0],L.y=J[k+1],L.z=J[k+2]}function O(){let G=new y,L=new y,k=new y,M=new y,B=new C0,_=new C0,E=new C0;for(let A=0,C=0;A<Z.length;A+=9,C+=6){G.set(Z[A+0],Z[A+1],Z[A+2]),L.set(Z[A+3],Z[A+4],Z[A+5]),k.set(Z[A+6],Z[A+7],Z[A+8]),B.set(U[C+0],U[C+1]),_.set(U[C+2],U[C+3]),E.set(U[C+4],U[C+5]),M.copy(G).add(L).add(k).divideScalar(3);let j=R(M);V(B,C+0,G,j),V(_,C+2,L,j),V(E,C+4,k,j)}}function V(G,L,k,M){if(M<0&&G.x===1)U[L]=G.x-1;if(k.x===0&&k.z===0)U[L]=M/2/Math.PI+0.5}function R(G){return Math.atan2(G.z,-G.x)}function D(G){return Math.atan2(-G.y,Math.sqrt(G.x*G.x+G.z*G.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new l7(J.vertices,J.indices,J.radius,J.detail)}}class T9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){l0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),Z=0;Q.push(0);for(let U=1;U<=J;U++)$=this.getPoint(U/J),Z+=$.distanceTo(K),Q.push(Z),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),K=0,Z=$.length,U;if(Q)U=Q;else U=J*$[Z-1];let H=0,W=Z-1,X;while(H<=W)if(K=Math.floor(H+(W-H)/2),X=$[K]-U,X<0)H=K+1;else if(X>0)W=K-1;else{W=K;break}if(K=W,$[K]===U)return K/(Z-1);let q=$[K],Y=$[K+1]-q,F=(U-q)/Y;return(K+F)/(Z-1)}getTangent(J,Q){let K=J-0.0001,Z=J+0.0001;if(K<0)K=0;if(Z>1)Z=1;let U=this.getPoint(K),H=this.getPoint(Z),W=Q||(U.isVector2?new C0:new y);return W.copy(H).sub(U).normalize(),W}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new y,K=[],Z=[],U=[],H=new y,W=new NJ;for(let F=0;F<=J;F++){let O=F/J;K[F]=this.getTangentAt(O,new y)}Z[0]=new y,U[0]=new y;let X=Number.MAX_VALUE,q=Math.abs(K[0].x),N=Math.abs(K[0].y),Y=Math.abs(K[0].z);if(q<=X)X=q,$.set(1,0,0);if(N<=X)X=N,$.set(0,1,0);if(Y<=X)$.set(0,0,1);H.crossVectors(K[0],$).normalize(),Z[0].crossVectors(K[0],H),U[0].crossVectors(K[0],Z[0]);for(let F=1;F<=J;F++){if(Z[F]=Z[F-1].clone(),U[F]=U[F-1].clone(),H.crossVectors(K[F-1],K[F]),H.length()>Number.EPSILON){H.normalize();let O=Math.acos(HJ(K[F-1].dot(K[F]),-1,1));Z[F].applyMatrix4(W.makeRotationAxis(H,O))}U[F].crossVectors(K[F],Z[F])}if(Q===!0){let F=Math.acos(HJ(Z[0].dot(Z[J]),-1,1));if(F/=J,K[0].dot(H.crossVectors(Z[0],Z[J]))>0)F=-F;for(let O=1;O<=J;O++)Z[O].applyMatrix4(W.makeRotationAxis(K[O],F*O)),U[O].crossVectors(K[O],Z[O])}return{tangents:K,normals:Z,binormals:U}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class c7 extends T9{constructor(J=0,Q=0,$=1,K=1,Z=0,U=Math.PI*2,H=!1,W=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=Z,this.aEndAngle=U,this.aClockwise=H,this.aRotation=W}getPoint(J,Q=new C0){let $=Q,K=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,U=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=K;while(Z>K)Z-=K;if(Z<Number.EPSILON)if(U)Z=0;else Z=K;if(this.aClockwise===!0&&!U)if(Z===K)Z=-K;else Z=Z-K;let H=this.aStartAngle+J*Z,W=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let q=Math.cos(this.aRotation),N=Math.sin(this.aRotation),Y=W-this.aX,F=X-this.aY;W=Y*q-F*N+this.aX,X=Y*N+F*q+this.aY}return $.set(W,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class l$ extends c7{constructor(J,Q,$,K,Z,U){super(J,Q,$,$,K,Z,U);this.isArcCurve=!0,this.type="ArcCurve"}}function c$(){let J=0,Q=0,$=0,K=0;function Z(U,H,W,X){J=U,Q=W,$=-3*U+3*H-2*W-X,K=2*U-2*H+W+X}return{initCatmullRom:function(U,H,W,X,q){Z(H,W,q*(W-U),q*(X-H))},initNonuniformCatmullRom:function(U,H,W,X,q,N,Y){let F=(H-U)/q-(W-U)/(q+N)+(W-H)/N,O=(W-H)/N-(X-H)/(N+Y)+(X-W)/Y;F*=N,O*=N,Z(H,W,F,O)},calc:function(U){let H=U*U,W=H*U;return J+Q*U+$*H+K*W}}}var VZ=new y,RZ=new y,yQ=new c$,fQ=new c$,hQ=new c$;class n$ extends T9{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new y){let $=Q,K=this.points,Z=K.length,U=(Z-(this.closed?0:1))*J,H=Math.floor(U),W=U-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Z)+1)*Z;else if(W===0&&H===Z-1)H=Z-2,W=1;let X,q;if(this.closed||H>0)X=K[(H-1)%Z];else RZ.subVectors(K[0],K[1]).add(K[0]),X=RZ;let N=K[H%Z],Y=K[(H+1)%Z];if(this.closed||H+2<Z)q=K[(H+2)%Z];else VZ.subVectors(K[Z-1],K[Z-2]).add(K[Z-1]),q=VZ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let F=this.curveType==="chordal"?0.5:0.25,O=Math.pow(X.distanceToSquared(N),F),V=Math.pow(N.distanceToSquared(Y),F),R=Math.pow(Y.distanceToSquared(q),F);if(V<0.0001)V=1;if(O<0.0001)O=V;if(R<0.0001)R=V;yQ.initNonuniformCatmullRom(X.x,N.x,Y.x,q.x,O,V,R),fQ.initNonuniformCatmullRom(X.y,N.y,Y.y,q.y,O,V,R),hQ.initNonuniformCatmullRom(X.z,N.z,Y.z,q.z,O,V,R)}else if(this.curveType==="catmullrom")yQ.initCatmullRom(X.x,N.x,Y.x,q.x,this.tension),fQ.initCatmullRom(X.y,N.y,Y.y,q.y,this.tension),hQ.initCatmullRom(X.z,N.z,Y.z,q.z,this.tension);return $.set(yQ.calc(W),fQ.calc(W),hQ.calc(W)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new y().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function MZ(J,Q,$,K,Z){let U=(K-Q)*0.5,H=(Z-$)*0.5,W=J*J,X=J*W;return(2*$-2*K+U+H)*X+(-3*$+3*K-2*U-H)*W+U*J+$}function _W(J,Q){let $=1-J;return $*$*Q}function zW(J,Q){return 2*(1-J)*J*Q}function CW(J,Q){return J*J*Q}function A6(J,Q,$,K){return _W(J,Q)+zW(J,$)+CW(J,K)}function PW(J,Q){let $=1-J;return $*$*$*Q}function TW(J,Q){let $=1-J;return 3*$*$*J*Q}function SW(J,Q){return 3*(1-J)*J*J*Q}function wW(J,Q){return J*J*J*Q}function I6(J,Q,$,K,Z){return PW(J,Q)+TW(J,$)+SW(J,K)+wW(J,Z)}class s$ extends T9{constructor(J=new C0,Q=new C0,$=new C0,K=new C0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new C0){let $=Q,K=this.v0,Z=this.v1,U=this.v2,H=this.v3;return $.set(I6(J,K.x,Z.x,U.x,H.x),I6(J,K.y,Z.y,U.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class i$ extends T9{constructor(J=new y,Q=new y,$=new y,K=new y){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new y){let $=Q,K=this.v0,Z=this.v1,U=this.v2,H=this.v3;return $.set(I6(J,K.x,Z.x,U.x,H.x),I6(J,K.y,Z.y,U.y,H.y),I6(J,K.z,Z.z,U.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class o$ extends T9{constructor(J=new C0,Q=new C0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new C0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new C0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class a$ extends T9{constructor(J=new y,Q=new y){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new y){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new y){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class r$ extends T9{constructor(J=new C0,Q=new C0,$=new C0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new C0){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(A6(J,K.x,Z.x,U.x),A6(J,K.y,Z.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class W6 extends T9{constructor(J=new y,Q=new y,$=new y){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new y){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(A6(J,K.x,Z.x,U.x),A6(J,K.y,Z.y,U.y),A6(J,K.z,Z.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class t$ extends T9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new C0){let $=Q,K=this.points,Z=(K.length-1)*J,U=Math.floor(Z),H=Z-U,W=K[U===0?U:U-1],X=K[U],q=K[U>K.length-2?K.length-1:U+1],N=K[U>K.length-3?K.length-1:U+2];return $.set(MZ(H,W.x,X.x,q.x,N.x),MZ(H,W.y,X.y,q.y,N.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new C0().fromArray(K))}return this}}var jW=Object.freeze({__proto__:null,ArcCurve:l$,CatmullRomCurve3:n$,CubicBezierCurve:s$,CubicBezierCurve3:i$,EllipseCurve:c7,LineCurve:o$,LineCurve3:a$,QuadraticBezierCurve:r$,QuadraticBezierCurve3:W6,SplineCurve:t$});class L9 extends l7{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],K=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,K,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new L9(J.radius,J.detail)}}class GJ extends vJ{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,U=Q/2,H=Math.floor($),W=Math.floor(K),X=H+1,q=W+1,N=J/H,Y=Q/W,F=[],O=[],V=[],R=[];for(let D=0;D<q;D++){let G=D*Y-U;for(let L=0;L<X;L++){let k=L*N-Z;O.push(k,-G,0),V.push(0,0,1),R.push(L/H),R.push(1-D/W)}}for(let D=0;D<W;D++)for(let G=0;G<H;G++){let L=G+X*D,k=G+X*(D+1),M=G+1+X*(D+1),B=G+1+X*D;F.push(L,k,B),F.push(k,M,B)}this.setIndex(F),this.setAttribute("position",new JJ(O,3)),this.setAttribute("normal",new JJ(V,3)),this.setAttribute("uv",new JJ(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new GJ(J.width,J.height,J.widthSegments,J.heightSegments)}}class Y9 extends vJ{constructor(J=0.5,Q=1,$=32,K=1,Z=0,U=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:K,thetaStart:Z,thetaLength:U},$=Math.max(3,$),K=Math.max(1,K);let H=[],W=[],X=[],q=[],N=J,Y=(Q-J)/K,F=new y,O=new C0;for(let V=0;V<=K;V++){for(let R=0;R<=$;R++){let D=Z+R/$*U;F.x=N*Math.cos(D),F.y=N*Math.sin(D),W.push(F.x,F.y,F.z),X.push(0,0,1),O.x=(F.x/Q+1)/2,O.y=(F.y/Q+1)/2,q.push(O.x,O.y)}N+=Y}for(let V=0;V<K;V++){let R=V*($+1);for(let D=0;D<$;D++){let G=D+R,L=G,k=G+$+1,M=G+$+2,B=G+1;H.push(L,k,B),H.push(k,M,B)}}this.setIndex(H),this.setAttribute("position",new JJ(W,3)),this.setAttribute("normal",new JJ(X,3)),this.setAttribute("uv",new JJ(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Y9(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class LJ extends vJ{constructor(J=1,Q=32,$=16,K=0,Z=Math.PI*2,U=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:Z,thetaStart:U,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let W=Math.min(U+H,Math.PI),X=0,q=[],N=new y,Y=new y,F=[],O=[],V=[],R=[];for(let D=0;D<=$;D++){let G=[],L=D/$,k=U+L*H,M=J*Math.cos(k),B=Math.sqrt(J*J-M*M),_=0;if(D===0&&U===0)_=0.5/Q;else if(D===$&&W===Math.PI)_=-0.5/Q;for(let E=0;E<=Q;E++){let A=E/Q,C=K+A*Z;N.x=-B*Math.cos(C),N.y=M,N.z=B*Math.sin(C),O.push(N.x,N.y,N.z),Y.copy(N).normalize(),V.push(Y.x,Y.y,Y.z),R.push(A+_,1-L),G.push(X++)}q.push(G)}for(let D=0;D<$;D++)for(let G=0;G<Q;G++){let L=q[D][G+1],k=q[D][G],M=q[D+1][G],B=q[D+1][G+1];if(D!==0||U>0)F.push(L,k,B);if(D!==$-1||W<Math.PI)F.push(k,M,B)}this.setIndex(F),this.setAttribute("position",new JJ(O,3)),this.setAttribute("normal",new JJ(V,3)),this.setAttribute("uv",new JJ(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new LJ(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class T8 extends vJ{constructor(J=1,Q=0.4,$=12,K=48,Z=Math.PI*2,U=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:Z,thetaStart:U,thetaLength:H},$=Math.floor($),K=Math.floor(K);let W=[],X=[],q=[],N=[],Y=new y,F=new y,O=new y;for(let V=0;V<=$;V++){let R=U+V/$*H;for(let D=0;D<=K;D++){let G=D/K*Z;F.x=(J+Q*Math.cos(R))*Math.cos(G),F.y=(J+Q*Math.cos(R))*Math.sin(G),F.z=Q*Math.sin(R),X.push(F.x,F.y,F.z),Y.x=J*Math.cos(G),Y.y=J*Math.sin(G),O.subVectors(F,Y).normalize(),q.push(O.x,O.y,O.z),N.push(D/K),N.push(V/$)}}for(let V=1;V<=$;V++)for(let R=1;R<=K;R++){let D=(K+1)*V+R-1,G=(K+1)*(V-1)+R-1,L=(K+1)*(V-1)+R,k=(K+1)*V+R;W.push(D,G,k),W.push(G,L,k)}this.setIndex(W),this.setAttribute("position",new JJ(X,3)),this.setAttribute("normal",new JJ(q,3)),this.setAttribute("uv",new JJ(N,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new T8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class p6 extends vJ{constructor(J=new W6(new y(-1,-1,0),new y(-1,1,0),new y(1,1,0)),Q=64,$=1,K=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:K,closed:Z};let U=J.computeFrenetFrames(Q,Z);this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals;let H=new y,W=new y,X=new C0,q=new y,N=[],Y=[],F=[],O=[];V(),this.setIndex(O),this.setAttribute("position",new JJ(N,3)),this.setAttribute("normal",new JJ(Y,3)),this.setAttribute("uv",new JJ(F,2));function V(){for(let L=0;L<Q;L++)R(L);R(Z===!1?Q:0),G(),D()}function R(L){q=J.getPointAt(L/Q,q);let k=U.normals[L],M=U.binormals[L];for(let B=0;B<=K;B++){let _=B/K*Math.PI*2,E=Math.sin(_),A=-Math.cos(_);W.x=A*k.x+E*M.x,W.y=A*k.y+E*M.y,W.z=A*k.z+E*M.z,W.normalize(),Y.push(W.x,W.y,W.z),H.x=q.x+$*W.x,H.y=q.y+$*W.y,H.z=q.z+$*W.z,N.push(H.x,H.y,H.z)}}function D(){for(let L=1;L<=Q;L++)for(let k=1;k<=K;k++){let M=(K+1)*(L-1)+(k-1),B=(K+1)*L+(k-1),_=(K+1)*L+k,E=(K+1)*(L-1)+k;O.push(M,B,E),O.push(B,_,E)}}function G(){for(let L=0;L<=Q;L++)for(let k=0;k<=K;k++)X.x=L/Q,X.y=k/K,F.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new p6(new jW[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function S8(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(LZ(Z))if(Z.isRenderTargetTexture)l0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))if(LZ(Z[0])){let U=[];for(let H=0,W=Z.length;H<W;H++)U[H]=Z[H].clone();Q[$][K]=U}else Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function Z9(J){let Q={};for(let $=0;$<J.length;$++){let K=S8(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function LZ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function vW(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function e$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return FJ.workingColorSpace}var vU={clone:S8,merge:Z9},yW=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fW=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class q9 extends y9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yW,this.fragmentShader=fW,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=S8(J.uniforms),this.uniformsGroups=vW(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let U=this.uniforms[K].value;if(U&&U.isTexture)Q.uniforms[K]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[K]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[K]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[K]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[K]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[K]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[K]={type:"m4",value:U.toArray()};else Q.uniforms[K]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Q[K.value]||null;break;case"c":this.uniforms[$].value=new B0().setHex(K.value);break;case"v2":this.uniforms[$].value=new C0().fromArray(K.value);break;case"v3":this.uniforms[$].value=new y().fromArray(K.value);break;case"v4":this.uniforms[$].value=new xJ().fromArray(K.value);break;case"m3":this.uniforms[$].value=new a0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new NJ().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class JK extends q9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class x0 extends y9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new B0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new C0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new w9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class u0 extends y9{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new B0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new C0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new w9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class QK extends y9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class $K extends y9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function t8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function L7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class w8{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let U;Q:{K:if(!(J<K)){for(let H=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=K,K=Q[++$],J<K)break J}U=Q.length;break Q}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let W=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===W)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}U=$,$=0;break Q}break $}while($<U){let H=$+U>>>1;if(J<Q[H])U=H;else $=H+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let U=0;U!==K;++U)Q[U]=$[Z+U];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class KK extends w8{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,U=J+1,H=K[Z],W=K[U];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=K.length-2,H=Q+K[Z]-K[Z+1];break;default:Z=J,H=$}if(W===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,W=2*$-Q;break;case 2402:U=1,W=$+K[1]-K[0];break;default:U=J-1,W=Q}let X=($-Q)*0.5,q=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(W-$),this._offsetPrev=Z*q,this._offsetNext=U*q}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=this._offsetPrev,N=this._offsetNext,Y=this._weightPrev,F=this._weightNext,O=($-Q)/(K-Q),V=O*O,R=V*O,D=-Y*R+2*Y*V-Y*O,G=(1+Y)*R+(-1.5-2*Y)*V+(-0.5+Y)*O+1,L=(-1-F)*R+(1.5+F)*V+0.5*O,k=F*R-F*V;for(let M=0;M!==H;++M)Z[M]=D*U[q+M]+G*U[X+M]+L*U[W+M]+k*U[N+M];return Z}}class ZK extends w8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=($-Q)/(K-Q),N=1-q;for(let Y=0;Y!==H;++Y)Z[Y]=U[X+Y]*N+U[W+Y]*q;return Z}}class UK extends w8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class HK extends w8{interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=this.inTangents,N=this.outTangents;if(!q||!N){let O=($-Q)/(K-Q),V=1-O;for(let R=0;R!==H;++R)Z[R]=U[X+R]*V+U[W+R]*O;return Z}let Y=H*2,F=J-1;for(let O=0;O!==H;++O){let V=U[X+O],R=U[W+O],D=F*Y+O*2,G=N[D],L=N[D+1],k=J*Y+O*2,M=q[k],B=q[k+1],_=bW($,Q,G,M,K);Z[O]=yU(_,V,L,B,R)}return Z}}function yU(J,Q,$,K,Z){let U=1-J;return U*U*U*Q+3*U*U*J*$+3*U*J*J*K+J*J*J*Z}function hW(J,Q,$,K,Z){let U=1-J;return 3*U*U*($-Q)+6*U*J*(K-$)+3*J*J*(Z-K)}function bW(J,Q,$,K,Z){let U=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let W=yU(U,Q,$,K,Z)-J;if(Math.abs(W)<0.0000000001)break;let X=hW(U,Q,$,K,Z);if(Math.abs(X)<0.0000000001)break;U=Math.max(0,Math.min(1,U-W/X))}return U}class k9{constructor(J,Q,$,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=t8(Q,this.TimeBufferType),this.values=t8($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:t8(J.times,Array),values:t8(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(L7(J.settings))$.settings={inTangents:t8(J.settings.inTangents,Array),outTangents:t8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new UK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new ZK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new KK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new HK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return l0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J;if(L7(this.settings))kZ(this.settings.inTangents,J),kZ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J;if(L7(this.settings))BZ(this.settings.inTangents,J),BZ(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,U=K-1;while(Z!==K&&$[Z]<J)++Z;while(U!==-1&&$[U]>Q)--U;if(++U,Z!==0||U!==K){if(Z>=U)U=Math.max(U,1),Z=U-1;let H=this.getValueSize();this.times=$.slice(Z,U),this.values=this.values.slice(Z*H,U*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)s0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)s0("KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let H=0;H!==Z;H++){let W=$[H];if(typeof W==="number"&&isNaN(W)){s0("KeyframeTrack: Time is not a valid number.",this,H,W),J=!1;break}if(U!==null&&U>W){s0("KeyframeTrack: Out of order keys.",this,H,W,U),J=!1;break}U=W}if(K!==void 0){if(ZW(K))for(let H=0,W=K.length;H!==W;++H){let X=K[H];if(isNaN(X)){s0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,U=1;for(let H=1;H<Z;++H){let W=!1,X=J[H],q=J[H+1];if(X!==q&&(H!==1||X!==J[0]))if(!K){let N=H*$,Y=N-$,F=N+$;for(let O=0;O!==$;++O){let V=Q[N+O];if(V!==Q[Y+O]||V!==Q[F+O]){W=!0;break}}}else W=!0;if(W){if(H!==U){J[U]=J[H];let N=H*$,Y=U*$;for(let F=0;F!==$;++F)Q[Y+F]=Q[N+F]}++U}}if(Z>0){J[U]=J[Z];for(let H=Z*$,W=U*$,X=0;X!==$;++X)Q[W+X]=Q[H+X];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,L7(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function kZ(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]+=Q}function BZ(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Q}k9.prototype.ValueTypeName="";k9.prototype.TimeBufferType=Float32Array;k9.prototype.ValueBufferType=Float32Array;k9.prototype.DefaultInterpolation=2301;class j8 extends k9{constructor(J,Q,$){super(J,Q,$)}}j8.prototype.ValueTypeName="bool";j8.prototype.ValueBufferType=Array;j8.prototype.DefaultInterpolation=2300;j8.prototype.InterpolantFactoryMethodLinear=void 0;j8.prototype.InterpolantFactoryMethodSmooth=void 0;class WK extends k9{constructor(J,Q,$,K){super(J,Q,$,K)}}WK.prototype.ValueTypeName="color";class XK extends k9{constructor(J,Q,$,K){super(J,Q,$,K)}}XK.prototype.ValueTypeName="number";class qK extends w8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=($-Q)/(K-Q),X=J*H;for(let q=X+H;X!==q;X+=4)o9.slerpFlat(Z,0,U,X-H,U,X,W);return Z}}class n7 extends k9{constructor(J,Q,$,K){super(J,Q,$,K)}InterpolantFactoryMethodLinear(J){return new qK(this.times,this.values,this.getValueSize(),J)}}n7.prototype.ValueTypeName="quaternion";n7.prototype.InterpolantFactoryMethodSmooth=void 0;class v8 extends k9{constructor(J,Q,$){super(J,Q,$)}}v8.prototype.ValueTypeName="string";v8.prototype.ValueBufferType=Array;v8.prototype.DefaultInterpolation=2300;v8.prototype.InterpolantFactoryMethodLinear=void 0;v8.prototype.InterpolantFactoryMethodSmooth=void 0;class FK extends k9{constructor(J,Q,$,K){super(J,Q,$,K)}}FK.prototype.ValueTypeName="vector";class YK{constructor(J,Q,$){let K=this,Z=!1,U=0,H=0,W=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(q){if(H++,Z===!1){if(K.onStart!==void 0)K.onStart(q,U,H)}Z=!0},this.itemEnd=function(q){if(U++,K.onProgress!==void 0)K.onProgress(q,U,H);if(U===H){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(q){if(K.onError!==void 0)K.onError(q)},this.resolveURL=function(q){if(q=q.normalize("NFC"),W)return W(q);return q},this.setURLModifier=function(q){return W=q,this},this.addHandler=function(q,N){return X.push(q,N),this},this.removeHandler=function(q){let N=X.indexOf(q);if(N!==-1)X.splice(N,2);return this},this.getHandler=function(q){for(let N=0,Y=X.length;N<Y;N+=2){let F=X[N],O=X[N+1];if(F.global)F.lastIndex=0;if(F.test(q))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var fU=new YK;class NK{constructor(J){if(this.manager=J!==void 0?J:fU,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}NK.DEFAULT_MATERIAL_NAME="__DEFAULT";class m6 extends EJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new B0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class s7 extends m6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(EJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var bQ=new NJ,AZ=new y,IZ=new y;class i7{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new C0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new NJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new L8,this._frameExtents=new C0(1,1),this._viewportCount=1,this._viewports=[new xJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;AZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(AZ),IZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(IZ),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,K){bQ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(bQ,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,U=K?K.z/Z.x:1,H=K?K.w/Z.y:1,W=K?K.x/Z.x:0,X=K?K.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*U,0,0,0.5*U+W,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*U,0,0,0.5*U+W,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(bQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var k7=new y,B7=new o9,S9=new y;class o7 extends EJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new NJ,this.projectionMatrix=new NJ,this.projectionMatrixInverse=new NJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(k7,B7,S9),S9.x===1&&S9.y===1&&S9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(k7,B7,S9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(k7,B7,S9),S9.x===1&&S9.y===1&&S9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(k7,B7,S9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var K8=new y,_Z=new C0,zZ=new C0;class W9 extends o7{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=A7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(NQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return A7*2*Math.atan(Math.tan(NQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){K8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(K8.x,K8.y).multiplyScalar(-J/K8.z),K8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(K8.x,K8.y).multiplyScalar(-J/K8.z)}getViewSize(J,Q){return this.getViewBounds(J,_Z,zZ),Q.subVectors(zZ,_Z)}setViewOffset(J,Q,$,K,Z,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(NQ*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:W,fullHeight:X}=U;Z+=U.offsetX*K/W,Q-=U.offsetY*$/X,K*=U.width/W,$*=U.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class hU extends i7{constructor(){super(new W9(90,1,0.5,500));this.isPointLightShadow=!0}}class a7 extends m6{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new hU}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class r7 extends o7{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,U=$+J,H=K+Q,W=K-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,U=Z+X*this.view.width,H-=q*this.view.offsetY,W=H-q*this.view.height}this.projectionMatrix.makeOrthographic(Z,U,H,W,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class bU extends i7{constructor(){super(new r7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class t7 extends m6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(EJ.DEFAULT_UP),this.updateMatrix(),this.target=new EJ,this.shadow=new bU}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var e8=-90,J6=1;class u6 extends EJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new W9(e8,J6,J,Q);K.layers=this.layers,this.add(K);let Z=new W9(e8,J6,J,Q);Z.layers=this.layers,this.add(Z);let U=new W9(e8,J6,J,Q);U.layers=this.layers,this.add(U);let H=new W9(e8,J6,J,Q);H.layers=this.layers,this.add(H);let W=new W9(e8,J6,J,Q);W.layers=this.layers,this.add(W);let X=new W9(e8,J6,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,U,H,W]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),W.up.set(0,1,0),W.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),W.up.set(0,-1,0),W.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,U,H,W,X,q]=this.children,N=J.getRenderTarget(),Y=J.getActiveCubeFace(),F=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let R=!1;if(J.isWebGLRenderer===!0)R=J.state.buffers.depth.getReversed();else R=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),R&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,K),R&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,2,K),R&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,K),R&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,4,K),R&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=V,J.setRenderTarget($,5,K),R&&J.autoClear===!1)J.clearDepth();J.render(Q,q),J.setRenderTarget(N,Y,F),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class OK extends W9{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var EK="\\[\\]\\.:\\/",xW=new RegExp("["+EK+"]","g"),GK="[^"+EK+"]",gW="[^"+EK.replace("\\.","")+"]",pW=/((?:WC+[\/:])*)/.source.replace("WC",GK),mW=/(WCOD+)?/.source.replace("WCOD",gW),uW=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",GK),dW=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",GK),lW=new RegExp("^"+pW+mW+uW+dW+"$"),cW=["material","materials","bones","map"];class xU{constructor(J,Q,$){let K=$||BJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class BJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||BJ.parseTrackName(Q),this.node=BJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new BJ(J,Q,$);else return new BJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(xW,"")}static parseTrackName(J){let Q=lW.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(cW.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let U=0;U<Z.length;U++){let H=Z[U];if(H.name===Q||H.uuid===Q)return H;let W=$(H.children);if(W)return W}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=BJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){l0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){s0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){s0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){s0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===X){X=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){s0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){s0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){s0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){s0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let U=J[K];if(U===void 0){let X=Q.nodeName;s0("PropertyBinding: Trying to update property for track: "+X+"."+K+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let W=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){s0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){s0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}W=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=Z}else if(U.fromArray!==void 0&&U.toArray!==void 0)W=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))W=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=K;this.getValue=this.GetterByBindingType[W],this.setValue=this.SetterByBindingTypeAndVersioning[W][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}BJ.Composite=xU;BJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};BJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};BJ.prototype.GetterByBindingType=[BJ.prototype._getValue_direct,BJ.prototype._getValue_array,BJ.prototype._getValue_arrayElement,BJ.prototype._getValue_toArray];BJ.prototype.SetterByBindingTypeAndVersioning=[[BJ.prototype._setValue_direct,BJ.prototype._setValue_direct_setNeedsUpdate,BJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[BJ.prototype._setValue_array,BJ.prototype._setValue_array_setNeedsUpdate,BJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[BJ.prototype._setValue_arrayElement,BJ.prototype._setValue_arrayElement_setNeedsUpdate,BJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[BJ.prototype._setValue_fromArray,BJ.prototype._setValue_fromArray_setNeedsUpdate,BJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FY=new Float32Array(1);var CZ=new NJ;class e7{constructor(J,Q,$=0,K=1/0){this.ray=new x6(J,Q),this.near=$,this.far=K,this.camera=null,this.layers=new y6,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else s0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return CZ.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(CZ),this}intersectObject(J,Q=!0,$=[]){return gQ(J,this,$,Q),$.sort(PZ),$}intersectObjects(J,Q=!0,$=[]){for(let K=0,Z=J.length;K<Z;K++)gQ(J[K],this,$,Q);return $.sort(PZ),$}}function PZ(J,Q){return J.distance-Q.distance}function gQ(J,Q,$,K){let Z=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)Z=!1}if(Z===!0&&K===!0){let U=J.children;for(let H=0,W=U.length;H<W;H++)gQ(U[H],Q,$,!0)}}class gU{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,K){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=K,this}}function DK(J,Q,$,K){let Z=nW(K);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function nW(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)l0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function WH(){let J=null,Q=!1,$=null,K=null;function Z(U,H){K=J.requestAnimationFrame(Z),$(U,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function sW(J){let Q=new WeakMap;function $(W,X){let{array:q,usage:N}=W,Y=q.byteLength,F=J.createBuffer();J.bindBuffer(X,F),J.bufferData(X,q,N),W.onUploadCallback();let O;if(q instanceof Float32Array)O=J.FLOAT;else if(typeof Float16Array<"u"&&q instanceof Float16Array)O=J.HALF_FLOAT;else if(q instanceof Uint16Array)if(W.isFloat16BufferAttribute)O=J.HALF_FLOAT;else O=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)O=J.SHORT;else if(q instanceof Uint32Array)O=J.UNSIGNED_INT;else if(q instanceof Int32Array)O=J.INT;else if(q instanceof Int8Array)O=J.BYTE;else if(q instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:F,type:O,bytesPerElement:q.BYTES_PER_ELEMENT,version:W.version,size:Y}}function K(W,X,q){let{array:N,updateRanges:Y}=X;if(J.bindBuffer(q,W),Y.length===0)J.bufferSubData(q,0,N);else{Y.sort((O,V)=>O.start-V.start);let F=0;for(let O=1;O<Y.length;O++){let V=Y[F],R=Y[O];if(R.start<=V.start+V.count+1)V.count=Math.max(V.count,R.start+R.count-V.start);else++F,Y[F]=R}Y.length=F+1;for(let O=0,V=Y.length;O<V;O++){let R=Y[O];J.bufferSubData(q,R.start*N.BYTES_PER_ELEMENT,N,R.start,R.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(W){if(W.isInterleavedBufferAttribute)W=W.data;return Q.get(W)}function U(W){if(W.isInterleavedBufferAttribute)W=W.data;let X=Q.get(W);if(X)J.deleteBuffer(X.buffer),Q.delete(W)}function H(W,X){if(W.isInterleavedBufferAttribute)W=W.data;if(W.isGLBufferAttribute){let N=Q.get(W);if(!N||N.version<W.version)Q.set(W,{buffer:W.buffer,type:W.type,bytesPerElement:W.elementSize,version:W.version});return}let q=Q.get(W);if(q===void 0)Q.set(W,$(W,X));else if(q.version<W.version){if(q.size!==W.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(q.buffer,W,X),q.version=W.version}}return{get:Z,remove:U,update:H}}var iW=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oW=`#ifdef USE_ALPHAHASH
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
#endif`,aW=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rW=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tW=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eW=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J5=`#ifdef USE_AOMAP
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
#endif`,Q5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$5=`#ifdef USE_BATCHING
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
#endif`,K5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W5=`#ifdef USE_IRIDESCENCE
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
#endif`,X5=`#ifdef USE_BUMPMAP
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
#endif`,q5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,V5=`#define PI 3.141592653589793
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
} // validated`,R5=`vec3 transformedNormal = objectNormal;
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
#endif`,M5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A5="gl_FragColor = linearToOutputTexel( gl_FragColor );",I5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_5=`#ifdef USE_ENVMAP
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
#endif`,z5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C5=`#ifdef USE_ENVMAP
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
#endif`,P5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T5=`#ifdef USE_ENVMAP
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
#endif`,S5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y5=`#ifdef USE_GRADIENTMAP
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
}`,f5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x5=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g5=`#ifdef USE_ENVMAP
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
#endif`,p5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l5=`PhysicalMaterial material;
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
#endif`,c5=`uniform sampler2D dfgLUT;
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
}`,n5=`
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
#endif`,s5=`#if defined( RE_IndirectDiffuse )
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
#endif`,i5=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o5=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JX=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QX=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$X=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,KX=`#if defined( USE_POINTS_UV )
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
#endif`,ZX=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,UX=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WX=`#if defined( USE_MORPHCOLORS )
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
#endif`,XX=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qX=`#ifdef USE_MORPHTARGETS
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
#endif`,FX=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YX=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NX=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,OX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GX=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,DX=`#ifdef USE_NORMALMAP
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
#endif`,VX=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,RX=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,MX=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LX=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kX=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BX=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,AX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_X=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CX=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PX=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wX=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jX=`float getShadowMask() {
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
}`,vX=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yX=`#ifdef USE_SKINNING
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
#endif`,fX=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hX=`#ifdef USE_SKINNING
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
#endif`,bX=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xX=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gX=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pX=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mX=`#ifdef USE_TRANSMISSION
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
#endif`,uX=`#ifdef USE_TRANSMISSION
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
#endif`,dX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nX=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sX=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iX=`uniform sampler2D t2D;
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
}`,oX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aX=`uniform float backgroundBlurriness;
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
}`,rX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tX=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eX=`#include <common>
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
}`,Jq=`#if DEPTH_PACKING == 3200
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
}`,Qq=`#define DISTANCE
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
}`,$q=`#define DISTANCE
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
}`,Kq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zq=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uq=`uniform float scale;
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
}`,Hq=`uniform vec3 diffuse;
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
}`,Wq=`#include <common>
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
}`,Xq=`uniform vec3 diffuse;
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
}`,qq=`#define LAMBERT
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
}`,Fq=`#define LAMBERT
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
}`,Yq=`#define MATCAP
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
}`,Nq=`#define MATCAP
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
}`,Oq=`#define NORMAL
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
}`,Eq=`#define NORMAL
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
}`,Gq=`#define PHONG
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
}`,Dq=`#define PHONG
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
}`,Vq=`#define STANDARD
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
}`,Rq=`#define STANDARD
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
}`,Mq=`#define TOON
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
}`,Lq=`#define TOON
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
}`,kq=`uniform float size;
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
}`,Bq=`uniform vec3 diffuse;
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
}`,Aq=`#include <common>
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
}`,Iq=`uniform vec3 color;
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
}`,_q=`uniform float rotation;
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
}`,zq=`uniform vec3 diffuse;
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
}`,UJ={alphahash_fragment:iW,alphahash_pars_fragment:oW,alphamap_fragment:aW,alphamap_pars_fragment:rW,alphatest_fragment:tW,alphatest_pars_fragment:eW,aomap_fragment:J5,aomap_pars_fragment:Q5,batching_pars_vertex:$5,batching_vertex:K5,begin_vertex:Z5,beginnormal_vertex:U5,bsdfs:H5,iridescence_fragment:W5,bumpmap_pars_fragment:X5,clipping_planes_fragment:q5,clipping_planes_pars_fragment:F5,clipping_planes_pars_vertex:Y5,clipping_planes_vertex:N5,color_fragment:O5,color_pars_fragment:E5,color_pars_vertex:G5,color_vertex:D5,common:V5,defaultnormal_vertex:R5,displacementmap_pars_vertex:M5,displacementmap_vertex:L5,emissivemap_fragment:k5,emissivemap_pars_fragment:B5,colorspace_fragment:A5,colorspace_pars_fragment:I5,envmap_fragment:_5,envmap_common_pars_fragment:z5,envmap_pars_fragment:C5,envmap_pars_vertex:P5,envmap_physical_pars_fragment:g5,envmap_vertex:T5,fog_vertex:S5,fog_pars_vertex:w5,fog_fragment:j5,fog_pars_fragment:v5,gradientmap_pars_fragment:y5,lightmap_pars_fragment:f5,lights_lambert_fragment:h5,lights_lambert_pars_fragment:b5,lights_pars_begin:x5,lights_toon_fragment:p5,lights_toon_pars_fragment:m5,lights_phong_fragment:u5,lights_phong_pars_fragment:d5,lights_physical_fragment:l5,lights_physical_pars_fragment:c5,lights_fragment_begin:n5,lights_fragment_maps:s5,lights_fragment_end:i5,lightprobes_pars_fragment:o5,logdepthbuf_fragment:a5,logdepthbuf_pars_fragment:r5,logdepthbuf_pars_vertex:t5,logdepthbuf_vertex:e5,map_fragment:JX,map_pars_fragment:QX,map_particle_fragment:$X,map_particle_pars_fragment:KX,metalnessmap_fragment:ZX,metalnessmap_pars_fragment:UX,morphinstance_vertex:HX,morphcolor_vertex:WX,morphnormal_vertex:XX,morphtarget_pars_vertex:qX,morphtarget_vertex:FX,normal_fragment_begin:YX,normal_fragment_maps:NX,normal_pars_fragment:OX,normal_pars_vertex:EX,normal_vertex:GX,normalmap_pars_fragment:DX,clearcoat_normal_fragment_begin:VX,clearcoat_normal_fragment_maps:RX,clearcoat_pars_fragment:MX,iridescence_pars_fragment:LX,opaque_fragment:kX,packing:BX,premultiplied_alpha_fragment:AX,project_vertex:IX,dithering_fragment:_X,dithering_pars_fragment:zX,roughnessmap_fragment:CX,roughnessmap_pars_fragment:PX,shadowmap_pars_fragment:TX,shadowmap_pars_vertex:SX,shadowmap_vertex:wX,shadowmask_pars_fragment:jX,skinbase_vertex:vX,skinning_pars_vertex:yX,skinning_vertex:fX,skinnormal_vertex:hX,specularmap_fragment:bX,specularmap_pars_fragment:xX,tonemapping_fragment:gX,tonemapping_pars_fragment:pX,transmission_fragment:mX,transmission_pars_fragment:uX,uv_pars_fragment:dX,uv_pars_vertex:lX,uv_vertex:cX,worldpos_vertex:nX,background_vert:sX,background_frag:iX,backgroundCube_vert:oX,backgroundCube_frag:aX,cube_vert:rX,cube_frag:tX,depth_vert:eX,depth_frag:Jq,distance_vert:Qq,distance_frag:$q,equirect_vert:Kq,equirect_frag:Zq,linedashed_vert:Uq,linedashed_frag:Hq,meshbasic_vert:Wq,meshbasic_frag:Xq,meshlambert_vert:qq,meshlambert_frag:Fq,meshmatcap_vert:Yq,meshmatcap_frag:Nq,meshnormal_vert:Oq,meshnormal_frag:Eq,meshphong_vert:Gq,meshphong_frag:Dq,meshphysical_vert:Vq,meshphysical_frag:Rq,meshtoon_vert:Mq,meshtoon_frag:Lq,points_vert:kq,points_frag:Bq,shadow_vert:Aq,shadow_frag:Iq,sprite_vert:_q,sprite_frag:zq},A0={common:{diffuse:{value:new B0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new a0},alphaMap:{value:null},alphaMapTransform:{value:new a0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new a0}},envmap:{envMap:{value:null},envMapRotation:{value:new a0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new a0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new a0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new a0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new a0},normalScale:{value:new C0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new a0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new a0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new a0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new a0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new B0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new B0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new a0},alphaTest:{value:0},uvTransform:{value:new a0}},sprite:{diffuse:{value:new B0(16777215)},opacity:{value:1},center:{value:new C0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new a0},alphaMap:{value:null},alphaMapTransform:{value:new a0},alphaTest:{value:0}}},h9={basic:{uniforms:Z9([A0.common,A0.specularmap,A0.envmap,A0.aomap,A0.lightmap,A0.fog]),vertexShader:UJ.meshbasic_vert,fragmentShader:UJ.meshbasic_frag},lambert:{uniforms:Z9([A0.common,A0.specularmap,A0.envmap,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.fog,A0.lights,{emissive:{value:new B0(0)},envMapIntensity:{value:1}}]),vertexShader:UJ.meshlambert_vert,fragmentShader:UJ.meshlambert_frag},phong:{uniforms:Z9([A0.common,A0.specularmap,A0.envmap,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.fog,A0.lights,{emissive:{value:new B0(0)},specular:{value:new B0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:UJ.meshphong_vert,fragmentShader:UJ.meshphong_frag},standard:{uniforms:Z9([A0.common,A0.envmap,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.roughnessmap,A0.metalnessmap,A0.fog,A0.lights,{emissive:{value:new B0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:UJ.meshphysical_vert,fragmentShader:UJ.meshphysical_frag},toon:{uniforms:Z9([A0.common,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.gradientmap,A0.fog,A0.lights,{emissive:{value:new B0(0)}}]),vertexShader:UJ.meshtoon_vert,fragmentShader:UJ.meshtoon_frag},matcap:{uniforms:Z9([A0.common,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.fog,{matcap:{value:null}}]),vertexShader:UJ.meshmatcap_vert,fragmentShader:UJ.meshmatcap_frag},points:{uniforms:Z9([A0.points,A0.fog]),vertexShader:UJ.points_vert,fragmentShader:UJ.points_frag},dashed:{uniforms:Z9([A0.common,A0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:UJ.linedashed_vert,fragmentShader:UJ.linedashed_frag},depth:{uniforms:Z9([A0.common,A0.displacementmap]),vertexShader:UJ.depth_vert,fragmentShader:UJ.depth_frag},normal:{uniforms:Z9([A0.common,A0.bumpmap,A0.normalmap,A0.displacementmap,{opacity:{value:1}}]),vertexShader:UJ.meshnormal_vert,fragmentShader:UJ.meshnormal_frag},sprite:{uniforms:Z9([A0.sprite,A0.fog]),vertexShader:UJ.sprite_vert,fragmentShader:UJ.sprite_frag},background:{uniforms:{uvTransform:{value:new a0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:UJ.background_vert,fragmentShader:UJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new a0}},vertexShader:UJ.backgroundCube_vert,fragmentShader:UJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:UJ.cube_vert,fragmentShader:UJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:UJ.equirect_vert,fragmentShader:UJ.equirect_frag},distance:{uniforms:Z9([A0.common,A0.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:UJ.distance_vert,fragmentShader:UJ.distance_frag},shadow:{uniforms:Z9([A0.lights,A0.fog,{color:{value:new B0(0)},opacity:{value:1}}]),vertexShader:UJ.shadow_vert,fragmentShader:UJ.shadow_frag}};h9.physical={uniforms:Z9([h9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new a0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new a0},clearcoatNormalScale:{value:new C0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new a0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new a0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new a0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new a0},sheen:{value:0},sheenColor:{value:new B0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new a0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new a0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new a0},transmissionSamplerSize:{value:new C0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new a0},attenuationDistance:{value:0},attenuationColor:{value:new B0(0)},specularColor:{value:new B0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new a0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new a0},anisotropyVector:{value:new C0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new a0}}]),vertexShader:UJ.meshphysical_vert,fragmentShader:UJ.meshphysical_frag};var JQ={r:0,b:0,g:0},Cq=new NJ,XH=new a0;XH.set(-1,0,0,0,1,0,0,0,1);function Pq(J,Q,$,K,Z,U){let H=new B0(0),W=Z===!0?0:1,X,q,N=null,Y=0,F=null;function O(L){let k=L.isScene===!0?L.background:null;if(k&&k.isTexture){let M=L.backgroundBlurriness>0;k=Q.get(k,M)}return k}function V(L){let k=!1,M=O(L);if(M===null)D(H,W);else if(M&&M.isColor)D(M,1),k=!0;let B=J.xr.getEnvironmentBlendMode();if(B==="additive")$.buffers.color.setClear(0,0,0,1,U);else if(B==="alpha-blend")$.buffers.color.setClear(0,0,0,0,U);if(J.autoClear||k)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function R(L,k){let M=O(k);if(M&&M.isCubeTexture){if(q===void 0)q=new b(new N0(1,1,1),new q9({name:"BackgroundCubeMaterial",uniforms:S8(h9.backgroundCube.uniforms),vertexShader:h9.backgroundCube.vertexShader,fragmentShader:h9.backgroundCube.fragmentShader,side:K9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(B,_,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(q);if(q.material.uniforms.envMap.value=M,q.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(Cq.makeRotationFromEuler(k.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1)q.material.uniforms.backgroundRotation.value.premultiply(XH);if(q.material.toneMapped=FJ.getTransfer(M.colorSpace)!==TJ,N!==M||Y!==M.version||F!==J.toneMapping)q.material.needsUpdate=!0,N=M,Y=M.version,F=J.toneMapping;q.layers.enableAll(),L.unshift(q,q.geometry,q.material,0,0,null)}else if(M&&M.isTexture){if(X===void 0)X=new b(new GJ(2,2),new q9({name:"BackgroundMaterial",uniforms:S8(h9.background.uniforms),vertexShader:h9.background.vertexShader,fragmentShader:h9.background.fragmentShader,side:U8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(X);if(X.material.uniforms.t2D.value=M,X.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,X.material.toneMapped=FJ.getTransfer(M.colorSpace)!==TJ,M.matrixAutoUpdate===!0)M.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(M.matrix),N!==M||Y!==M.version||F!==J.toneMapping)X.material.needsUpdate=!0,N=M,Y=M.version,F=J.toneMapping;X.layers.enableAll(),L.unshift(X,X.geometry,X.material,0,0,null)}}function D(L,k){L.getRGB(JQ,e$(J)),$.buffers.color.setClear(JQ.r,JQ.g,JQ.b,k,U)}function G(){if(q!==void 0)q.geometry.dispose(),q.material.dispose(),q=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(L,k=1){H.set(L),W=k,D(H,W)},getClearAlpha:function(){return W},setClearAlpha:function(L){W=L,D(H,W)},render:V,addToRenderList:R,dispose:G}}function Tq(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=F(null),U=Z,H=!1;function W(P,w,p,S,u){let s=!1,f=Y(P,S,p,w);if(U!==f)U=f,q(U.object);if(s=O(P,S,p,u),s)V(P,S,p,u);if(u!==null)Q.update(u,J.ELEMENT_ARRAY_BUFFER);if(s||H){if(H=!1,M(P,w,p,S),u!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(u).buffer)}}function X(){return J.createVertexArray()}function q(P){return J.bindVertexArray(P)}function N(P){return J.deleteVertexArray(P)}function Y(P,w,p,S){let u=S.wireframe===!0,s=K[w.id];if(s===void 0)s={},K[w.id]=s;let f=P.isInstancedMesh===!0?P.id:0,d=s[f];if(d===void 0)d={},s[f]=d;let g=d[p.id];if(g===void 0)g={},d[p.id]=g;let m=g[u];if(m===void 0)m=F(X()),g[u]=m;return m}function F(P){let w=[],p=[],S=[];for(let u=0;u<$;u++)w[u]=0,p[u]=0,S[u]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:p,attributeDivisors:S,object:P,attributes:{},index:null}}function O(P,w,p,S){let u=U.attributes,s=w.attributes,f=0,d=p.getAttributes();for(let g in d)if(d[g].location>=0){let e=u[g],q0=s[g];if(q0===void 0){if(g==="instanceMatrix"&&P.instanceMatrix)q0=P.instanceMatrix;if(g==="instanceColor"&&P.instanceColor)q0=P.instanceColor}if(e===void 0)return!0;if(e.attribute!==q0)return!0;if(q0&&e.data!==q0.data)return!0;f++}if(U.attributesNum!==f)return!0;if(U.index!==S)return!0;return!1}function V(P,w,p,S){let u={},s=w.attributes,f=0,d=p.getAttributes();for(let g in d)if(d[g].location>=0){let e=s[g];if(e===void 0){if(g==="instanceMatrix"&&P.instanceMatrix)e=P.instanceMatrix;if(g==="instanceColor"&&P.instanceColor)e=P.instanceColor}let q0={};if(q0.attribute=e,e&&e.data)q0.data=e.data;u[g]=q0,f++}U.attributes=u,U.attributesNum=f,U.index=S}function R(){let P=U.newAttributes;for(let w=0,p=P.length;w<p;w++)P[w]=0}function D(P){G(P,0)}function G(P,w){let{newAttributes:p,enabledAttributes:S,attributeDivisors:u}=U;if(p[P]=1,S[P]===0)J.enableVertexAttribArray(P),S[P]=1;if(u[P]!==w)J.vertexAttribDivisor(P,w),u[P]=w}function L(){let{newAttributes:P,enabledAttributes:w}=U;for(let p=0,S=w.length;p<S;p++)if(w[p]!==P[p])J.disableVertexAttribArray(p),w[p]=0}function k(P,w,p,S,u,s,f){if(f===!0)J.vertexAttribIPointer(P,w,p,u,s);else J.vertexAttribPointer(P,w,p,S,u,s)}function M(P,w,p,S){R();let u=S.attributes,s=p.getAttributes(),f=w.defaultAttributeValues;for(let d in s){let g=s[d];if(g.location>=0){let m=u[d];if(m===void 0){if(d==="instanceMatrix"&&P.instanceMatrix)m=P.instanceMatrix;if(d==="instanceColor"&&P.instanceColor)m=P.instanceColor}if(m!==void 0){let{normalized:e,itemSize:q0}=m,a=Q.get(m);if(a===void 0)continue;let{buffer:r,type:Z0,bytesPerElement:K0}=a,X0=Z0===J.INT||Z0===J.UNSIGNED_INT||m.gpuType===oQ;if(m.isInterleavedBufferAttribute){let J0=m.data,H0=J0.isInterleavedBuffer===!0?J0.stride:J0.itemSize,D0=m.offset;if(J0.isInstancedInterleavedBuffer||J0.isInstancedBufferAttribute){for(let k0=0;k0<g.locationSize;k0++)G(g.location+k0,J0.meshPerAttribute);if(P.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=J0.meshPerAttribute*J0.count}else for(let k0=0;k0<g.locationSize;k0++)D(g.location+k0);J.bindBuffer(J.ARRAY_BUFFER,r);for(let k0=0;k0<g.locationSize;k0++)k(g.location+k0,q0/g.locationSize,Z0,e,H0*K0,(D0+q0/g.locationSize*k0)*K0,X0)}else{if(m.isInstancedBufferAttribute){for(let J0=0;J0<g.locationSize;J0++)G(g.location+J0,m.meshPerAttribute);if(P.isInstancedMesh!==!0&&S._maxInstanceCount===void 0)S._maxInstanceCount=m.meshPerAttribute*m.count}else for(let J0=0;J0<g.locationSize;J0++)D(g.location+J0);J.bindBuffer(J.ARRAY_BUFFER,r);for(let J0=0;J0<g.locationSize;J0++)k(g.location+J0,q0/g.locationSize,Z0,e,q0*K0,q0/g.locationSize*J0*K0,X0)}}else if(f!==void 0){let e=f[d];if(e!==void 0)switch(e.length){case 2:J.vertexAttrib2fv(g.location,e);break;case 3:J.vertexAttrib3fv(g.location,e);break;case 4:J.vertexAttrib4fv(g.location,e);break;default:J.vertexAttrib1fv(g.location,e)}}}}L()}function B(){C();for(let P in K){let w=K[P];for(let p in w){let S=w[p];for(let u in S){let s=S[u];for(let f in s)N(s[f].object),delete s[f];delete S[u]}}delete K[P]}}function _(P){if(K[P.id]===void 0)return;let w=K[P.id];for(let p in w){let S=w[p];for(let u in S){let s=S[u];for(let f in s)N(s[f].object),delete s[f];delete S[u]}}delete K[P.id]}function E(P){for(let w in K){let p=K[w];for(let S in p){let u=p[S];if(u[P.id]===void 0)continue;let s=u[P.id];for(let f in s)N(s[f].object),delete s[f];delete u[P.id]}}}function A(P){for(let w in K){let p=K[w],S=P.isInstancedMesh===!0?P.id:0,u=p[S];if(u===void 0)continue;for(let s in u){let f=u[s];for(let d in f)N(f[d].object),delete f[d];delete u[s]}if(delete p[S],Object.keys(p).length===0)delete K[w]}}function C(){if(j(),H=!0,U===Z)return;U=Z,q(U.object)}function j(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:W,reset:C,resetDefaultState:j,dispose:B,releaseStatesOfGeometry:_,releaseStatesOfObject:A,releaseStatesOfProgram:E,initAttributes:R,enableAttribute:D,disableUnusedAttributes:L}}function Sq(J,Q,$){let K;function Z(X){K=X}function U(X,q){J.drawArrays(K,X,q),$.update(q,K,1)}function H(X,q,N){if(N===0)return;J.drawArraysInstanced(K,X,q,N),$.update(q,K,N)}function W(X,q,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,X,0,q,0,N);let F=0;for(let O=0;O<N;O++)F+=q[O];$.update(F,K,1)}this.setMode=Z,this.render=U,this.renderInstances=H,this.renderMultiDraw=W}function wq(J,Q,$,K){let Z;function U(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let E=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(E){if(E!==s9&&K.convert(E)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function W(E){let A=E===v9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(E!==P9&&E!==n9&&!A&&K.convert(E)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(E){if(E==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";E="mediump"}if(E==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=$.precision!==void 0?$.precision:"highp",N=X(q);if(N!==q)l0("WebGLRenderer:",q,"not supported, using",N,"instead."),q=N;let Y=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),F=$.logarithmicDepthBuffer===!0&&Y===!1;if($.reversedDepthBuffer===!0&&Y===!1)l0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&Y===!0)l0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),G=J.getParameter(J.MAX_VERTEX_ATTRIBS),L=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),k=J.getParameter(J.MAX_VARYING_VECTORS),M=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),B=J.getParameter(J.MAX_SAMPLES),_=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:W,precision:q,logarithmicDepthBuffer:F,reversedDepthBuffer:Y,maxTextures:O,maxVertexTextures:V,maxTextureSize:R,maxCubemapSize:D,maxAttributes:G,maxVertexUniforms:L,maxVaryings:k,maxFragmentUniforms:M,maxSamples:B,samples:_}}function jq(J){let Q=this,$=null,K=0,Z=!1,U=!1,H=new V9,W=new a0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(Y,F){let O=Y.length!==0||F||K!==0||Z;return Z=F,K=Y.length,O},this.beginShadows=function(){U=!0,N(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(Y,F){$=N(Y,F,0)},this.setState=function(Y,F,O){let{clippingPlanes:V,clipIntersection:R,clipShadows:D}=Y,G=J.get(Y);if(!Z||V===null||V.length===0||U&&!D)if(U)N(null);else q();else{let L=U?0:K,k=L*4,M=G.clippingState||null;X.value=M,M=N(V,F,k,O);for(let B=0;B!==k;++B)M[B]=$[B];G.clippingState=M,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function q(){if(X.value!==$)X.value=$,X.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function N(Y,F,O,V){let R=Y!==null?Y.length:0,D=null;if(R!==0){if(D=X.value,V!==!0||D===null){let G=O+R*4,L=F.matrixWorldInverse;if(W.getNormalMatrix(L),D===null||D.length<G)D=new Float32Array(G);for(let k=0,M=O;k!==R;++k,M+=4)H.copy(Y[k]).applyMatrix4(L,W),H.normal.toArray(D,M),D[M+3]=H.constant}X.value=D,X.needsUpdate=!0}return Q.numPlanes=R,Q.numIntersection=0,D}}class KQ extends M9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new m7(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new N0(5,5,5),Z=new q9({name:"CubemapFromEquirect",uniforms:S8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:K9,blending:B8});Z.uniforms.tEquirect.value=Q;let U=new b(K,Z),H=Q.minFilter;if(Q.minFilter===W8)Q.minFilter=R9;return new u6(1,10,this).update(J,U),Q.minFilter=H,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q=!0,$=!0,K=!0){let Z=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,K);J.setRenderTarget(Z)}}var pU=256,vq=3,yq=20,qH=256,FH=16,fq=3,hq=new y,bq=new B0;class $Q{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new u6(1,10,null),this._boxMesh=new b(new N0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,K=100,Z={}){let{size:U=256,position:H=hq}=Z,W=this._renderer;this._setSize(U);let X=this._allocateTarget(),q=this._getSourceTarget(!0);if(Q>0)q.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:Y,autoClearDepth:F,autoClearStencil:O}=W,V=J.background;if(W.autoClear=!0,W.autoClearColor=!0,W.autoClearDepth=!0,W.autoClearStencil=!0,V===null)J.background=W.getClearColor(bq);let R=new u6($,K,q);if(R.position.copy(H),R.update(W,J),W.autoClear=N,W.autoClearColor=Y,W.autoClearDepth=F,W.autoClearStencil=O,J.background=V,Q>0)q.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=dU(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=uU(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(pU,PU(J))}_fromTexture(J,Q){if(J.mapping===S6||J.mapping===U6)this._setSize(J.image.length===0?pU:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=mU(J,!1,!1),$=Math.log2(J)-vq;for(let K=0;K<=$;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=mU(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let K=this._boxMesh,Z=this._cubeCamera;K.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let U=J.width>>Q;J.viewport.set(0,0,U,U),Z.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===S6||J.mapping===U6){if(this._cubemapMaterial===null)this._cubemapMaterial=dU();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=uU();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=xq(),this._integrationMaterial=gq();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/FH);for(let U=0;U<=$;U++){let H=$Q.lodToRoughness(U,$);if(U>$-fq)Z.roughness.value=H,this._renderCube(J,U,this._integrationMaterial);else{let W=H>0?Math.log2(Q)+0.5*Math.log2(6/(qH*Math.pow(H,4)))+0.5:0;K.roughness.value=H,K.lodBias.value=W,this._renderCube(J,U,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=pq();let $=this._blurMaterial,K=$.uniforms,Z=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=Z.texture,this._renderCube(J,0,$),K.envMap.value=J.texture,this._renderCube(Z,0,$)}}function mU(J,Q,$){return new KQ(J,{minFilter:W8,generateMipmaps:Q,type:v9,colorSpace:j$,depthBuffer:$})}function n6(J,Q,$){return new q9({name:J,uniforms:Q,vertexShader:UJ.cube_vert,fragmentShader:$,side:K9,blending:B8,depthTest:!1,depthWrite:!1})}function xq(){return n6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qH}u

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
	`)}function gq(){return n6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:FH}},`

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
	`)}function pq(){return n6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yq}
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
	`)}function uU(){return n6("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dU(){return n6("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mq(J){let Q=new WeakMap,$=new WeakMap,K=null;function Z(F,O=!1){if(F===null||F===void 0)return null;if(O)return H(F);return U(F)}function U(F){if(F&&F.isTexture){let O=F.mapping;if(O===I7||O===_7)if(Q.has(F)){let V=Q.get(F).texture;return W(V,F.mapping)}else{let V=F.image;if(V&&V.height>0){let R=new KQ(V.height);return R.fromEquirectangularTexture(J,F),Q.set(F,R),F.addEventListener("dispose",q),W(R.texture,F.mapping)}else return null}}return F}function H(F){if(F&&F.isTexture&&F.isPMREMTexture!==!0){let O=F.mapping,V=O===I7||O===_7,R=O===S6||O===U6;if(V||R){let D=$.get(F),G=D!==void 0?D.texture.pmremVersion:0;if(F.isRenderTargetTexture&&F.pmremVersion!==G){if(K===null)K=new $Q(J);return D=V?K.fromEquirectangular(F,D):K.fromCubemap(F,D),D.texture.pmremVersion=F.pmremVersion,$.set(F,D),D.texture}else if(D!==void 0)return D.texture;else{let L=F.image;if(V&&L&&L.height>0||R&&L&&X(L)){if(K===null)K=new $Q(J);return D=V?K.fromEquirectangular(F):K.fromCubemap(F),D.texture.pmremVersion=F.pmremVersion,$.set(F,D),F.addEventListener("dispose",N),D.texture}else return null}}}return F}function W(F,O){if(O===I7)F.mapping=S6;else if(O===_7)F.mapping=U6;return F}function X(F){let O=0,V=6;for(let R=0;R<V;R++)if(F[R]!==void 0)O++;return O===V}function q(F){let O=F.target;O.removeEventListener("dispose",q);let V=Q.get(O);if(V!==void 0)Q.delete(O),V.dispose()}function N(F){let O=F.target;O.removeEventListener("dispose",N);let V=$.get(O);if(V!==void 0)$.delete(O),V.dispose()}function Y(){if(Q=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:Y}}function uq(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z=J.getExtension(K);return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)B6("WebGLRenderer: "+K+" extension not supported.");return Z}}}function dq(J,Q,$,K){let Z={},U=new WeakMap,H=new FinalizationRegistry((V)=>delete Z[V]);function W(V){X(V.target)}function X(V){if(V.index!==null)Q.remove(V.index);for(let D in V.attributes)Q.remove(V.attributes[D]);V.removeEventListener("dispose",W),delete Z[V.id],H.unregister(V);let R=U.get(V);if(R)Q.remove(R),U.delete(V);if(K.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;$.memory.geometries--}function q(V,R){if(Z[R.id]!==void 0)return R;return R.addEventListener("dispose",W),Z[R.id]=new WeakRef(R),H.register(R,R.id,R),$.memory.geometries++,R}function N(V){let R=V.attributes;for(let D in R)Q.update(R[D],J.ARRAY_BUFFER)}function Y(V){let R=V.index,D=V.attributes.position,G=0;if(D===void 0)return;let L=R!==null?R.array.length:D.array.length/3-1,M=new(D.count>=65535?b7:h7)(Math.ceil(L/3)*6,1),B=M.array;if(R!==null){let E=R.array;G=R.version;for(let A=0,C=0;A<L;A+=3){let j=E[A+0],P=E[A+1],w=E[A+2];B[C++]=j,B[C++]=P,B[C++]=P,B[C++]=w,B[C++]=w,B[C++]=j}}else{G=D.version;for(let E=0,A=0;E<L;E+=3){let C=E+0,j=E+1,P=E+2;B[A++]=C,B[A++]=j,B[A++]=j,B[A++]=P,B[A++]=P,B[A++]=C}}M.version=G;let _=U.get(V);if(_)Q.remove(_);U.set(V,M)}function F(V){let R=U.get(V);if(R){let D=V.index;if(D!==null){if(R.version<D.version)Y(V)}}else Y(V);return U.get(V)}function O(){for(let V in Z){let R=Z[V].deref();if(R!==void 0)X(R)}}return{get:q,update:N,getWireframeAttribute:F,dispose:O}}function lq(J,Q,$){let K;function Z(Y){K=Y}let U,H;function W(Y){U=Y.type,H=Y.bytesPerElement}function X(Y,F){J.drawElements(K,F,U,Y*H),$.update(F,K,1)}function q(Y,F,O){if(O===0)return;J.drawElementsInstanced(K,F,U,Y*H,O),$.update(F,K,O)}function N(Y,F,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,F,0,U,Y,0,O);let R=0;for(let D=0;D<O;D++)R+=F[D];$.update(R,K,1)}this.setMode=Z,this.setIndex=W,this.render=X,this.renderInstances=q,this.renderMultiDraw=N}function cq(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(U,H,W){switch($.calls++,H){case J.TRIANGLES:$.triangles+=W*(U/3);break;case J.LINES:$.lines+=W*(U/2);break;case J.LINE_STRIP:$.lines+=W*(U-1);break;case J.LINE_LOOP:$.lines+=W*U;break;case J.POINTS:$.points+=W*U;break;default:s0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function nq(J,Q,$){let K=new WeakMap,Z=new xJ;function U(H,W,X){let q=H.morphTargetInfluences,N=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Y=N!==void 0?N.length:0,F=K.get(W);if(F===void 0||F.count!==Y){let C=function(){E.dispose(),K.delete(W),W.removeEventListener("dispose",C)};if(F!==void 0)F.texture.dispose();let O=W.morphAttributes.position!==void 0,V=W.morphAttributes.normal!==void 0,R=W.morphAttributes.color!==void 0,D=W.morphAttributes.position||[],G=W.morphAttributes.normal||[],L=W.morphAttributes.color||[],k=0;if(O===!0)k=1;if(V===!0)k=2;if(R===!0)k=3;let M=W.attributes.position.count*k,B=1;if(M>Q.maxTextureSize)B=Math.ceil(M/Q.maxTextureSize),M=Q.maxTextureSize;let _=new Float32Array(M*B*4*Y),E=new y7(_,M,B,Y);E.type=n9,E.needsUpdate=!0;let A=k*4;for(let j=0;j<Y;j++){let P=D[j],w=G[j],p=L[j],S=M*B*4*j;for(let u=0;u<P.count;u++){let s=u*A;if(O===!0)Z.fromBufferAttribute(P,u),_[S+s+0]=Z.x,_[S+s+1]=Z.y,_[S+s+2]=Z.z,_[S+s+3]=0;if(V===!0)Z.fromBufferAttribute(w,u),_[S+s+4]=Z.x,_[S+s+5]=Z.y,_[S+s+6]=Z.z,_[S+s+7]=0;if(R===!0)Z.fromBufferAttribute(p,u),_[S+s+8]=Z.x,_[S+s+9]=Z.y,_[S+s+10]=Z.z,_[S+s+11]=p.itemSize===4?Z.w:1}}F={count:Y,texture:E,size:new C0(M,B)},K.set(W,F),W.addEventListener("dispose",C)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let O=0;for(let R=0;R<q.length;R++)O+=q[R];let V=W.morphTargetsRelative?1:1-O;X.getUniforms().setValue(J,"morphTargetBaseInfluence",V),X.getUniforms().setValue(J,"morphTargetInfluences",q)}X.getUniforms().setValue(J,"morphTargetsTexture",F.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",F.size)}return{update:U}}function sq(J,Q,$,K,Z){let U=new WeakMap;function H(q){let N=Z.render.frame,Y=q.geometry,F=Q.get(q,Y);if(U.get(F)!==N)Q.update(F),U.set(F,N);if(q.isInstancedMesh){if(q.hasEventListener("dispose",X)===!1)q.addEventListener("dispose",X);if(U.get(q)!==N){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);U.set(q,N)}}if(q.isSkinnedMesh){let O=q.skeleton;if(U.get(O)!==N)O.update(),U.set(O,N)}return F}function W(){U=new WeakMap}function X(q){let N=q.target;if(N.removeEventListener("dispose",X),K.releaseStatesOfObject(N),$.remove(N.instanceMatrix),N.instanceColor!==null)$.remove(N.instanceColor)}return{update:H,dispose:W}}var iq={[dQ]:"LINEAR_TONE_MAPPING",[lQ]:"REINHARD_TONE_MAPPING",[cQ]:"CINEON_TONE_MAPPING",[nQ]:"ACES_FILMIC_TONE_MAPPING",[iQ]:"AGX_TONE_MAPPING",[T6]:"NEUTRAL_TONE_MAPPING",[sQ]:"CUSTOM_TONE_MAPPING"};function oq(J,Q,$,K,Z,U){let H=new M9(Q,$,{type:J,depthBuffer:Z,stencilBuffer:U,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),W=null,X=null,q=null,N=new vJ;N.setAttribute("position",new JJ([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new JJ([0,2,0,0,2,0],2));let Y=new JK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),F=new b(N,Y),O=new r7(-1,1,1,-1,0,1),V=null,R=null,D=!1,G,L=null,k=[],M=!1;this.setSize=function(B,_){if(H.setSize(B,_),W!==null)W.setSize(B,_);if(X!==null)X.setSize(B,_);for(let E=0;E<k.length;E++){let A=k[E];if(A.setSize)A.setSize(B,_)}},this.setEffects=function(B){k=B,M=k.length>0&&k[0].isRenderPass===!0;let{width:_,height:E}=H;if(k.length>0&&W===null)W=new M9(_,E,{type:v9,depthBuffer:!1,stencilBuffer:!1}),X=new M9(_,E,{type:v9,depthBuffer:!1,stencilBuffer:!1});let A=Z===!0&&k.some((C)=>C.needsDepthTexture===!0);if(A!==(H.depthTexture!==null)){if(A===!0&&q===null){if(q=new Y8(_,E),U===!0)q.format=q8,q.type=_8}H.dispose(),H.depthTexture=A?q:null,H.resolveDepthBuffer=A,H.storeMultisampledDepthBuffer=A}for(let C=0;C<k.length;C++){let j=k[C];if(j.setSize)j.setSize(_,E);if(A&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(q)}},this.begin=function(B,_){if(D)return!1;if(B.toneMapping===j9&&k.length===0)return!1;if(L=_,_!==null){let{width:E,height:A}=_;if(H.width!==E||H.height!==A)this.setSize(E,A)}if(M===!1)B.setRenderTarget(H);return G=B.toneMapping,B.toneMapping=j9,!0},this.hasRenderPass=function(){return M},this.end=function(B,_){B.toneMapping=G,D=!0;let E=H,A=W;for(let C=0;C<k.length;C++){let j=k[C];if(j.enabled===!1)continue;if(j.render(B,A,E,_),j.needsSwap!==!1)E=A,A=A===W?X:W}if(V!==B.outputColorSpace||R!==B.toneMapping){if(V=B.outputColorSpace,R=B.toneMapping,Y.defines={},FJ.getTransfer(V)===TJ)Y.defines.SRGB_TRANSFER="";let C=iq[R];if(C)Y.defines[C]="";Y.needsUpdate=!0}Y.uniforms.tDiffuse.value=E.texture,B.setRenderTarget(L),B.render(F,O),L=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){if(H.dispose(),W!==null)W.dispose();if(X!==null)X.dispose();N.dispose(),Y.dispose()}}var YH=new dJ,NH=new Y8(1,1),OH=new u7(1),EH=new y7,GH=new m$,DH=new m7,lU=[],cU=[],nU=new Float32Array(16),sU=new Float32Array(9),iU=new Float32Array(4);function X6(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,U=lU[Z];if(U===void 0)U=new Float32Array(Z),lU[Z]=U;if(Q!==0){K.toArray(U,0);for(let H=1,W=0;H!==Q;++H)W+=$,J[H].toArray(U,W)}return U}function lJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function cJ(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function ZQ(J,Q){let $=cU[Q];if($===void 0)$=new Int32Array(Q),cU[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function aq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function rq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(lJ($,Q))return;J.uniform2fv(this.addr,Q),cJ($,Q)}}function tq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(lJ($,Q))return;J.uniform3fv(this.addr,Q),cJ($,Q)}}function eq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(lJ($,Q))return;J.uniform4fv(this.addr,Q),cJ($,Q)}}function JF(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(lJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),cJ($,Q)}else{if(lJ($,K))return;iU.set(K),J.uniformMatrix2fv(this.addr,!1,iU),cJ($,K)}}function QF(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(lJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),cJ($,Q)}else{if(lJ($,K))return;sU.set(K),J.uniformMatrix3fv(this.addr,!1,sU),cJ($,K)}}function $F(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(lJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),cJ($,Q)}else{if(lJ($,K))return;nU.set(K),J.uniformMatrix4fv(this.addr,!1,nU),cJ($,K)}}function KF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function ZF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(lJ($,Q))return;J.uniform2iv(this.addr,Q),cJ($,Q)}}function UF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(lJ($,Q))return;J.uniform3iv(this.addr,Q),cJ($,Q)}}function HF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(lJ($,Q))return;J.uniform4iv(this.addr,Q),cJ($,Q)}}function WF(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function XF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(lJ($,Q))return;J.uniform2uiv(this.addr,Q),cJ($,Q)}}function qF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(lJ($,Q))return;J.uniform3uiv(this.addr,Q),cJ($,Q)}}function FF(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(lJ($,Q))return;J.uniform4uiv(this.addr,Q),cJ($,Q)}}function UQ(J){if(J.version===0)J.compareFunction=h$,J.needsUpdate=!0;return J}function YF(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_2D_SHADOW)U=UQ(NH);else U=YH;$.setTexture2D(Q||U,Z)}function NF(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||GH,Z)}function OF(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_CUBE_SHADOW)U=UQ(OH);else U=DH;$.setTextureCube(Q||U,Z)}function EF(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||EH,Z)}function GF(J){switch(J){case 5126:return aq;case 35664:return rq;case 35665:return tq;case 35666:return eq;case 35674:return JF;case 35675:return QF;case 35676:return $F;case 5124:case 35670:return KF;case 35667:case 35671:return ZF;case 35668:case 35672:return UF;case 35669:case 35673:return HF;case 5125:return WF;case 36294:return XF;case 36295:return qF;case 36296:return FF;case 35678:case 36198:case 36298:case 36306:case 35682:return YF;case 35679:case 36299:case 36307:return NF;case 35680:case 36300:case 36308:case 36293:return OF;case 36289:case 36303:case 36311:case 36292:return EF}}function DF(J,Q){J.uniform1fv(this.addr,Q)}function VF(J,Q){let $=X6(Q,this.size,2);J.uniform2fv(this.addr,$)}function RF(J,Q){let $=X6(Q,this.size,3);J.uniform3fv(this.addr,$)}function MF(J,Q){let $=X6(Q,this.size,4);J.uniform4fv(this.addr,$)}function LF(J,Q){let $=X6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function kF(J,Q){let $=X6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function BF(J,Q){let $=X6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function AF(J,Q){J.uniform1iv(this.addr,Q)}function IF(J,Q){J.uniform2iv(this.addr,Q)}function _F(J,Q){J.uniform3iv(this.addr,Q)}function zF(J,Q){J.uniform4iv(this.addr,Q)}function CF(J,Q){J.uniform1uiv(this.addr,Q)}function PF(J,Q){J.uniform2uiv(this.addr,Q)}function TF(J,Q){J.uniform3uiv(this.addr,Q)}function SF(J,Q){J.uniform4uiv(this.addr,Q)}function wF(J,Q,$){let K=this.cache,Z=Q.length,U=ZQ($,Z);if(!lJ(K,U))J.uniform1iv(this.addr,U),cJ(K,U);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=UQ(NH);else H=YH;for(let W=0;W!==Z;++W)$.setTexture2D(Q[W]||H,U[W])}function jF(J,Q,$){let K=this.cache,Z=Q.length,U=ZQ($,Z);if(!lJ(K,U))J.uniform1iv(this.addr,U),cJ(K,U);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||GH,U[H])}function vF(J,Q,$){let K=this.cache,Z=Q.length,U=ZQ($,Z);if(!lJ(K,U))J.uniform1iv(this.addr,U),cJ(K,U);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=UQ(OH);else H=DH;for(let W=0;W!==Z;++W)$.setTextureCube(Q[W]||H,U[W])}function yF(J,Q,$){let K=this.cache,Z=Q.length,U=ZQ($,Z);if(!lJ(K,U))J.uniform1iv(this.addr,U),cJ(K,U);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||EH,U[H])}function fF(J){switch(J){case 5126:return DF;case 35664:return VF;case 35665:return RF;case 35666:return MF;case 35674:return LF;case 35675:return kF;case 35676:return BF;case 5124:case 35670:return AF;case 35667:case 35671:return IF;case 35668:case 35672:return _F;case 35669:case 35673:return zF;case 5125:return CF;case 36294:return PF;case 36295:return TF;case 36296:return SF;case 35678:case 36198:case 36298:case 36306:case 35682:return wF;case 35679:case 36299:case 36307:return jF;case 35680:case 36300:case 36308:case 36293:return vF;case 36289:case 36303:case 36311:case 36292:return yF}}class VH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=GF(Q.type)}}class RH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=fF(Q.type)}}class MH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,U=K.length;Z!==U;++Z){let H=K[Z];H.setValue(J,Q[H.id],$)}}}var VK=/(\w+)(\])?(\[|\.)?/g;function oU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function hF(J,Q,$){let K=J.name,Z=K.length;VK.lastIndex=0;while(!0){let U=VK.exec(K),H=VK.lastIndex,W=U[1],X=U[2]==="]",q=U[3];if(X)W=W|0;if(q===void 0||q==="["&&H+2===Z){oU($,q===void 0?new VH(W,J,Q):new RH(W,J,Q));break}else{let Y=$.map[W];if(Y===void 0)Y=new MH(W),oU($,Y);$=Y}}}class c6{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let U=0;U<$;++U){let H=J.getActiveUniform(Q,U),W=J.getUniformLocation(Q,H.name);hF(H,W,this)}let K=[],Z=[];for(let U of this.seq)if(U.type===J.SAMPLER_2D_SHADOW||U.type===J.SAMPLER_CUBE_SHADOW||U.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(U);else Z.push(U);if(K.length>0)this.seq=K.concat(Z)}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,U=Q.length;Z!==U;++Z){let H=Q[Z],W=$[H.id];if(W.needsUpdate!==!1)H.setValue(J,W.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let U=J[K];if(U.id in Q)$.push(U)}return $}}function aU(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var bF=37297,xF=0;function gF(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let H=Z;H<U;H++){let W=H+1;K.push(`${W===Q?">":" "} ${W}: ${$[H]}`)}return K.join(`
`)}var rU=new a0;function pF(J){FJ._getMatrix(rU,FJ.workingColorSpace,J);let Q=`mat3( ${rU.elements.map(($)=>$.toFixed(4))} )`;switch(FJ.getTransfer(J)){case v$:return[Q,"LinearTransferOETF"];case TJ:return[Q,"sRGBTransferOETF"];default:return l0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function tU(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),U=(J.getShaderInfoLog(Q)||"").trim();if(K&&U==="")return"";let H=/ERROR: 0:(\d+)/.exec(U);if(H){let W=parseInt(H[1]);return $.toUpperCase()+`

`+U+`

`+gF(J.getShaderSource(Q),W)}else return U}function mF(J,Q){let $=pF(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uF={[dQ]:"Linear",[lQ]:"Reinhard",[cQ]:"Cineon",[nQ]:"ACESFilmic",[iQ]:"AgX",[T6]:"Neutral",[sQ]:"Custom"};function dF(J,Q){let $=uF[Q];if($===void 0)return l0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var QQ=new y;function lF(){FJ.getLuminanceCoefficients(QQ);let J=QQ.x.toFixed(4),Q=QQ.y.toFixed(4),$=QQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function cF(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(l6).join(`
`)}function nF(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function sF(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let U=J.getActiveAttrib(Q,Z),H=U.name,W=1;if(U.type===J.FLOAT_MAT2)W=2;if(U.type===J.FLOAT_MAT3)W=3;if(U.type===J.FLOAT_MAT4)W=4;$[H]={type:U.type,location:J.getAttribLocation(Q,H),locationSize:W}}return $}function l6(J){return J!==""}function eU(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function JH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var iF=/^[ \t]*#include +<([\w\d./]+)>/gm;function MK(J){return J.replace(iF,oF)}function oF(J,Q){let $=UJ[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return MK($)}var aF=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function QH(J){return J.replace(aF,rF)}function rF(J,Q,$,K){let Z="";for(let U=parseInt(Q);U<parseInt($);U++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return Z}function $H(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var tF={[k8]:"SHADOWMAP_TYPE_PCF",[K6]:"SHADOWMAP_TYPE_VSM"};function eF(J){return tF[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J1={[U6]:"ENVMAP_MODE_REFRACTION"};function Q1(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return J1[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $1={[HU]:"ENVMAP_BLENDING_MULTIPLY",[WU]:"ENVMAP_BLENDING_MIX",[XU]:"ENVMAP_BLENDING_ADD"};function K1(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return $1[J.combine]||"ENVMAP_BLENDING_NONE"}function Z1(J,Q,$,K){let Z=J.getContext(),U=$.defines,H=$.vertexShader,W=$.fragmentShader,X=eF($),q=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=Q1($),Y=K1($),F=cF($),O=nF(U),V=Z.createProgram(),R,D,G=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(R=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(l6).join(`
`),R.length>0)R+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(l6).join(`
`),D.length>0)D+=`
`}else R=[$H($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+N:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(l6).join(`
`),D=[$H($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.envMap?"#define "+N:"",$.envMap?"#define "+Y:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==j9?"#define TONE_MAPPING":"",$.toneMapping!==j9?UJ.tonemapping_pars_fragment:"",$.toneMapping!==j9?dF("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",UJ.colorspace_pars_fragment,mF("linearToOutputTexel",$.outputColorSpace),lF(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(l6).join(`
`);if(H=MK(H),H=eU(H,$),H=JH(H,$),W=MK(W),W=eU(W,$),W=JH(W,$),H=QH(H),W=QH(W),$.isRawShaderMaterial!==!0)G=`#version 300 es
`,R=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,D=["#define varying in",$.glslVersion===b$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===b$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let L=G+R+H,k=G+D+W,M=aU(Z,Z.VERTEX_SHADER,L),B=aU(Z,Z.FRAGMENT_SHADER,k);if(Z.attachShader(V,M),Z.attachShader(V,B),$.index0AttributeName!==void 0)Z.bindAttribLocation(V,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(V,0,"position");Z.linkProgram(V);function _(j){if(J.debug.checkShaderErrors){let P=Z.getProgramInfoLog(V)||"",w=Z.getShaderInfoLog(M)||"",p=Z.getShaderInfoLog(B)||"",S=P.trim(),u=w.trim(),s=p.trim(),f=!0,d=!0;if(Z.getProgramParameter(V,Z.LINK_STATUS)===!1)if(f=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,V,M,B);else{let g=tU(Z,M,"vertex"),m=tU(Z,B,"fragment");s0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(V,Z.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+S+`
`+g+`
`+m)}else if(S!=="")l0("WebGLProgram: Program Info Log:",S);else if(u===""||s==="")d=!1;if(d)j.diagnostics={runnable:f,programLog:S,vertexShader:{log:u,prefix:R},fragmentShader:{log:s,prefix:D}}}Z.deleteShader(M),Z.deleteShader(B),E=new c6(Z,V),A=sF(Z,V)}let E;this.getUniforms=function(){if(E===void 0)_(this);return E};let A;this.getAttributes=function(){if(A===void 0)_(this);return A};let C=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=Z.getProgramParameter(V,bF);return C},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=xF++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=M,this.fragmentShader=B,this}var U1=0;class LH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new kH(J),Q.set(J,$);return $}}class kH{constructor(J){this.id=U1++,this.code=J,this.usedTimes=0}}function H1(J){return J===z8||J===w7||J===j7}function W1(J,Q,$,K,Z,U){let H=new y6,W=new LH,X=new Set,q=[],N=new Map,Y=K.logarithmicDepthBuffer,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(E){if(X.add(E),E===0)return"uv";return`uv${E}`}function V(E,A,C,j,P,w){let p=j.fog,S=P.geometry,u=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?j.environment:null,s=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,f=Q.get(E.envMap||u,s),d=F[E.type],g=K.precision;if(E.precision!==null){if(g=K.getMaxPrecision(E.precision),g!==E.precision)l0("WebGLProgram.getParameters:",E.precision,"not supported, using",g,"instead.")}let m=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,e=m!==void 0?m.length:0,q0=0;if(S.morphAttributes.position!==void 0)q0=1;if(S.morphAttributes.normal!==void 0)q0=2;if(S.morphAttributes.color!==void 0)q0=3;let a,r,Z0,K0;if(d){let _0=h9[d];a=_0.vertexShader,r=_0.fragmentShader}else{a=E.vertexShader,r=E.fragmentShader;let _0=W.getVertexShaderStage(E),_J=W.getFragmentShaderStage(E);W.update(E,_0,_J),Z0=_0.id,K0=_J.id}let X0=J.getRenderTarget(),J0=J.state.buffers.depth.getReversed(),H0=P.isInstancedMesh===!0,D0=P.isBatchedMesh===!0,k0=!!E.map,h0=!!E.matcap,g0=!!f,o0=g0&&f.isPMREMTexture===!0,d0=!!E.aoMap,ZJ=!!E.lightMap,DJ=!!E.bumpMap&&E.wireframe===!1,c0=!!E.normalMap,OJ=!!E.displacementMap,CJ=!!E.emissiveMap,fJ=!!E.metalnessMap,SJ=!!E.roughnessMap,x=E.anisotropy>0,RJ=E.clearcoat>0,r0=E.diffuseRoughness>0,hJ=E.dispersion>0,R0=E.retroreflectivity>0,t0=E.iridescence>0,P0=E.sheen>0,n0=E.transmission>0,uJ=x&&!!E.anisotropyMap,T=RJ&&!!E.clearcoatMap,I=RJ&&!!E.clearcoatNormalMap,l=RJ&&!!E.clearcoatRoughnessMap,W0=r0&&!!E.diffuseRoughnessMap,U0=t0&&!!E.iridescenceMap,O0=t0&&!!E.iridescenceThicknessMap,V0=P0&&!!E.sheenColorMap,i=P0&&!!E.sheenRoughnessMap,Q0=!!E.specularMap,G0=!!E.specularColorMap,v=!!E.specularIntensityMap,$0=n0&&!!E.transmissionMap,t=n0&&!!E.thicknessMap,F0=!!E.gradientMap,E0=!!E.alphaMap,Y0=E.alphaTest>0,b0=!!E.alphaHash,v0=!!E.extensions,I0=j9;if(E.toneMapped){if(X0===null||X0.isXRRenderTarget===!0)I0=J.toneMapping}let m0=o0?f.isCompressedCubeTexture?f.image[0].mipmaps:f.mipmaps:null,$J={shaderID:d,shaderType:E.type,shaderName:E.name,vertexShader:a,fragmentShader:r,defines:E.defines,customVertexShaderID:Z0,customFragmentShaderID:K0,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:g,batching:D0,batchingColor:D0&&P._colorsTexture!==null,instancing:H0,instancingColor:H0&&P.instanceColor!==null,instancingMorph:H0&&P.morphTexture!==null,outputColorSpace:X0===null?J.outputColorSpace:X0.isXRRenderTarget===!0?X0.texture.colorSpace:FJ.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:k0,matcap:h0,envMap:g0,envMapMode:g0&&f.mapping,envMapPMREM:o0,envMapMaxLod:o0?m0.length-1:null,envMapSize:o0?m0[0].width:null,aoMap:d0,lightMap:ZJ,bumpMap:DJ,normalMap:c0,displacementMap:OJ,emissiveMap:CJ,normalMapObjectSpace:c0&&E.normalMapType===RU,normalMapTangentSpace:c0&&E.normalMapType===w$,packedNormalMap:c0&&E.normalMapType===w$&&H1(E.normalMap.format),metalnessMap:fJ,roughnessMap:SJ,anisotropy:x,anisotropyMap:uJ,clearcoat:RJ,clearcoatMap:T,clearcoatNormalMap:I,clearcoatRoughnessMap:l,diffuseRoughness:r0,diffuseRoughnessMap:W0,dispersion:hJ,retroreflection:R0,iridescence:t0,iridescenceMap:U0,iridescenceThicknessMap:O0,sheen:P0,sheenColorMap:V0,sheenRoughnessMap:i,specularMap:Q0,specularColorMap:G0,specularIntensityMap:v,transmission:n0,transmissionMap:$0,thicknessMap:t,gradientMap:F0,opaque:E.transparent===!1&&E.blending===H8&&E.alphaToCoverage===!1,alphaMap:E0,alphaTest:Y0,alphaHash:b0,combine:E.combine,mapUv:k0&&O(E.map.channel),aoMapUv:d0&&O(E.aoMap.channel),lightMapUv:ZJ&&O(E.lightMap.channel),bumpMapUv:DJ&&O(E.bumpMap.channel),normalMapUv:c0&&O(E.normalMap.channel),displacementMapUv:OJ&&O(E.displacementMap.channel),emissiveMapUv:CJ&&O(E.emissiveMap.channel),metalnessMapUv:fJ&&O(E.metalnessMap.channel),roughnessMapUv:SJ&&O(E.roughnessMap.channel),anisotropyMapUv:uJ&&O(E.anisotropyMap.channel),clearcoatMapUv:T&&O(E.clearcoatMap.channel),clearcoatNormalMapUv:I&&O(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:l&&O(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W0&&O(E.diffuseRoughnessMap.channel),iridescenceMapUv:U0&&O(E.iridescenceMap.channel),iridescenceThicknessMapUv:O0&&O(E.iridescenceThicknessMap.channel),sheenColorMapUv:V0&&O(E.sheenColorMap.channel),sheenRoughnessMapUv:i&&O(E.sheenRoughnessMap.channel),specularMapUv:Q0&&O(E.specularMap.channel),specularColorMapUv:G0&&O(E.specularColorMap.channel),specularIntensityMapUv:v&&O(E.specularIntensityMap.channel),transmissionMapUv:$0&&O(E.transmissionMap.channel),thicknessMapUv:t&&O(E.thicknessMap.channel),alphaMapUv:E0&&O(E.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(c0||x),vertexNormals:!!S.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!S.attributes.uv&&(k0||E0),fog:!!p,useFog:E.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||S.attributes.normal===void 0&&c0===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:Y,reversedDepthBuffer:J0,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:e,morphTextureStride:q0,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:w.filter((_0)=>_0.texture!==null).length,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:E.dithering,shadowMapEnabled:J.shadowMap.enabled&&C.length>0,shadowMapType:J.shadowMap.type,toneMapping:I0,decodeVideoTexture:k0&&E.map.isVideoTexture===!0&&FJ.getTransfer(E.map.colorSpace)===TJ,decodeVideoTextureEmissive:CJ&&E.emissiveMap.isVideoTexture===!0&&FJ.getTransfer(E.emissiveMap.colorSpace)===TJ,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===zJ,flipSided:E.side===K9,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:v0&&E.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(v0&&E.extensions.multiDraw===!0||D0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return $J.vertexUv1s=X.has(1),$J.vertexUv2s=X.has(2),$J.vertexUv3s=X.has(3),X.clear(),$J}function R(E){let A=[];if(E.shaderID)A.push(E.shaderID);else A.push(E.customVertexShaderID),A.push(E.customFragmentShaderID);if(E.defines!==void 0)for(let C in E.defines)A.push(C),A.push(E.defines[C]);if(E.isRawShaderMaterial===!1)D(A,E),G(A,E),A.push(J.outputColorSpace);return A.push(E.customProgramCacheKey),A.join()}function D(E,A){E.push(A.precision),E.push(A.outputColorSpace),E.push(A.envMapMode),E.push(A.envMapPMREM),E.push(A.envMapMaxLod),E.push(A.envMapSize),E.push(A.mapUv),E.push(A.alphaMapUv),E.push(A.lightMapUv),E.push(A.aoMapUv),E.push(A.bumpMapUv),E.push(A.normalMapUv),E.push(A.displacementMapUv),E.push(A.emissiveMapUv),E.push(A.metalnessMapUv),E.push(A.roughnessMapUv),E.push(A.anisotropyMapUv),E.push(A.clearcoatMapUv),E.push(A.clearcoatNormalMapUv),E.push(A.clearcoatRoughnessMapUv),E.push(A.diffuseRoughnessMapUv),E.push(A.iridescenceMapUv),E.push(A.iridescenceThicknessMapUv),E.push(A.sheenColorMapUv),E.push(A.sheenRoughnessMapUv),E.push(A.specularMapUv),E.push(A.specularColorMapUv),E.push(A.specularIntensityMapUv),E.push(A.transmissionMapUv),E.push(A.thicknessMapUv),E.push(A.combine),E.push(A.fogExp2),E.push(A.sizeAttenuation),E.push(A.morphTargetsCount),E.push(A.numSunLights),E.push(A.numDirLights),E.push(A.numPointLights),E.push(A.numSpotLights),E.push(A.numSpotLightMaps),E.push(A.numHemiLights),E.push(A.numRectAreaLights),E.push(A.numSunLightShadows),E.push(A.numDirLightShadows),E.push(A.numPointLightShadows),E.push(A.numSpotLightShadows),E.push(A.numSpotLightShadowsWithMaps),E.push(A.numLightProbes),E.push(A.numLightProbeGrids),E.push(A.shadowMapType),E.push(A.toneMapping),E.push(A.numClippingPlanes),E.push(A.numClipIntersection),E.push(A.depthPacking)}function G(E,A){if(H.disableAll(),A.instancing)H.enable(0);if(A.instancingColor)H.enable(1);if(A.instancingMorph)H.enable(2);if(A.matcap)H.enable(3);if(A.envMap)H.enable(4);if(A.normalMapObjectSpace)H.enable(5);if(A.normalMapTangentSpace)H.enable(6);if(A.clearcoat)H.enable(7);if(A.iridescence)H.enable(8);if(A.alphaTest)H.enable(9);if(A.vertexColors)H.enable(10);if(A.vertexAlphas)H.enable(11);if(A.vertexUv1s)H.enable(12);if(A.vertexUv2s)H.enable(13);if(A.vertexUv3s)H.enable(14);if(A.vertexTangents)H.enable(15);if(A.anisotropy)H.enable(16);if(A.alphaHash)H.enable(17);if(A.batching)H.enable(18);if(A.dispersion)H.enable(19);if(A.retroreflection)H.enable(24);if(A.diffuseRoughness)H.enable(25);if(A.batchingColor)H.enable(20);if(A.gradientMap)H.enable(21);if(A.packedNormalMap)H.enable(22);if(A.vertexNormals)H.enable(23);if(E.push(H.mask),H.disableAll(),A.fog)H.enable(0);if(A.useFog)H.enable(1);if(A.flatShading)H.enable(2);if(A.logarithmicDepthBuffer)H.enable(3);if(A.reversedDepthBuffer)H.enable(4);if(A.skinning)H.enable(5);if(A.morphTargets)H.enable(6);if(A.morphNormals)H.enable(7);if(A.morphColors)H.enable(8);if(A.premultipliedAlpha)H.enable(9);if(A.shadowMapEnabled)H.enable(10);if(A.doubleSided)H.enable(11);if(A.flipSided)H.enable(12);if(A.useDepthPacking)H.enable(13);if(A.dithering)H.enable(14);if(A.transmission)H.enable(15);if(A.sheen)H.enable(16);if(A.opaque)H.enable(17);if(A.pointsUvs)H.enable(18);if(A.decodeVideoTexture)H.enable(19);if(A.decodeVideoTextureEmissive)H.enable(20);if(A.alphaToCoverage)H.enable(21);if(A.numLightProbeGrids>0)H.enable(22);if(A.hasPositionAttribute)H.enable(23);E.push(H.mask)}function L(E){let A=F[E.type],C;if(A){let j=h9[A];C=vU.clone(j.uniforms)}else C=E.uniforms;return C}function k(E,A){let C=N.get(A);if(C!==void 0)++C.usedTimes;else C=new Z1(J,A,E,Z),q.push(C),N.set(A,C);return C}function M(E){if(--E.usedTimes===0){let A=q.indexOf(E);q[A]=q[q.length-1],q.pop(),N.delete(E.cacheKey),E.destroy()}}function B(E){W.remove(E)}function _(){W.dispose()}return{getParameters:V,getProgramCacheKey:R,getUniforms:L,acquireProgram:k,releaseProgram:M,releaseShaderCache:B,programs:q,dispose:_}}function X1(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let W=J.get(H);if(W===void 0)W={},J.set(H,W);return W}function K(H){J.delete(H)}function Z(H,W,X){J.get(H)[W]=X}function U(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:U}}function q1(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function KH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function ZH(){let J=[],Q=0,$=[],K=[],Z=[];function U(){Q=0,$.length=0,K.length=0,Z.length=0}function H(F){let O=0;if(F.isInstancedMesh)O+=2;if(F.isSkinnedMesh)O+=1;return O}function W(F,O,V,R,D,G){let L=J[Q];if(L===void 0)L={id:F.id,object:F,geometry:O,material:V,materialVariant:H(F),groupOrder:R,renderOrder:F.renderOrder,z:D,group:G},J[Q]=L;else L.id=F.id,L.object=F,L.geometry=O,L.material=V,L.materialVariant=H(F),L.groupOrder=R,L.renderOrder=F.renderOrder,L.z=D,L.group=G;return Q++,L}function X(F,O,V,R,D,G,L){if(L.reversedDepth===!0)D=-D;let k=W(F,O,V,R,D,G);if(V.transmission>0)K.push(k);else if(V.transparent===!0)Z.push(k);else $.push(k)}function q(F,O,V,R,D,G){let L=W(F,O,V,R,D,G);if(V.transmission>0)K.unshift(L);else if(V.transparent===!0)Z.unshift(L);else $.unshift(L)}function N(F,O){if($.length>1)$.sort(F||q1);if(K.length>1)K.sort(O||KH);if(Z.length>1)Z.sort(O||KH)}function Y(){for(let F=Q,O=J.length;F<O;F++){let V=J[F];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:U,push:X,unshift:q,finish:Y,sort:N}}function F1(){let J=new WeakMap;function Q(K,Z){let U=J.get(K),H;if(U===void 0)H=new ZH,J.set(K,[H]);else if(Z>=U.length)H=new ZH,U.push(H);else H=U[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function Y1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new y,color:new B0};break;case"SpotLight":$={position:new y,direction:new y,color:new B0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new y,color:new B0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new y,skyColor:new B0,groundColor:new B0};break;case"RectAreaLight":$={color:new B0,position:new y,halfWidth:new y,halfHeight:new y};break}return J[Q.id]=$,$}}}function N1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new C0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var O1=0;function E1(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function G1(J){let Q=new Y1,$=N1(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)K.probe.push(new y);let Z=new y,U=new NJ,H=new NJ;function W(q){let N=0,Y=0,F=0;for(let w=0;w<9;w++)K.probe[w].set(0,0,0);let O=0,V=0,R=0,D=0,G=0,L=0,k=0,M=0,B=0,_=0,E=0,A=0,C=0,j=0;q.sort(E1);for(let w=0,p=q.length;w<p;w++){let S=q[w],u=S.color,s=S.intensity,f=S.distance,d=null;if(S.shadow&&S.shadow.map)if(S.shadow.map.texture.format===z8)d=S.shadow.map.texture;else d=S.shadow.map.depthTexture||S.shadow.map.texture;if(S.isAmbientLight)N+=u.r*s,Y+=u.g*s,F+=u.b*s;else if(S.isLightProbe){for(let g=0;g<9;g++)K.probe[g].addScaledVector(S.sh.coefficients[g],s);j++}else if(S.isSunLight){let g=Q.get(S);if(g.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let m=S.shadow,e=$.get(S);e.shadowIntensity=m.intensity,e.shadowBias=m.bias,e.shadowNormalBias=m.normalBias,e.shadowRadius=m.radius,e.shadowMapSize.copy(m.mapSize).multiply(m.getFrameExtents()),K.sunShadow[V]=e,K.sunShadowMap[V]=d;let q0=m.getViewportCount();for(let a=0;a<q0;a++)K.sunShadowMatrix[R+a]=m.getMatrix(a),K.sunShadowCascade[R+a]=m._cascadeData[a];R+=q0,V++}K.sun[O]=g,O++}else if(S.isDirectionalLight){let g=Q.get(S);if(g.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let m=S.shadow,e=$.get(S);e.shadowIntensity=m.intensity,e.shadowBias=m.bias,e.shadowNormalBias=m.normalBias,e.shadowRadius=m.radius,e.shadowMapSize=m.mapSize,K.directionalShadow[D]=e,K.directionalShadowMap[D]=d,K.directionalShadowMatrix[D]=S.shadow.matrix,B++}K.directional[D]=g,D++}else if(S.isSpotLight){let g=Q.get(S);g.position.setFromMatrixPosition(S.matrixWorld),g.color.copy(u).multiplyScalar(s),g.distance=f,g.coneCos=Math.cos(S.angle),g.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),g.decay=S.decay,K.spot[L]=g;let m=S.shadow;if(S.map){if(K.spotLightMap[A]=S.map,A++,m.updateMatrices(S),S.castShadow)C++}if(K.spotLightMatrix[L]=m.matrix,S.castShadow){let e=$.get(S);e.shadowIntensity=m.intensity,e.shadowBias=m.bias,e.shadowNormalBias=m.normalBias,e.shadowRadius=m.radius,e.shadowMapSize=m.mapSize,K.spotShadow[L]=e,K.spotShadowMap[L]=d,E++}L++}else if(S.isRectAreaLight){let g=Q.get(S);g.color.copy(u).multiplyScalar(s),g.halfWidth.set(S.width*0.5,0,0),g.halfHeight.set(0,S.height*0.5,0),K.rectArea[k]=g,k++}else if(S.isPointLight){let g=Q.get(S);if(g.color.copy(S.color).multiplyScalar(S.intensity),g.distance=S.distance,g.decay=S.decay,S.castShadow){let m=S.shadow,e=$.get(S);e.shadowIntensity=m.intensity,e.shadowBias=m.bias,e.shadowNormalBias=m.normalBias,e.shadowRadius=m.radius,e.shadowMapSize=m.mapSize,e.shadowCameraNear=m.camera.near,e.shadowCameraFar=m.camera.far,K.pointShadow[G]=e,K.pointShadowMap[G]=d,K.pointShadowMatrix[G]=S.shadow.matrix,_++}K.point[G]=g,G++}else if(S.isHemisphereLight){let g=Q.get(S);g.skyColor.copy(S.color).multiplyScalar(s),g.groundColor.copy(S.groundColor).multiplyScalar(s),K.hemi[M]=g,M++}}if(k>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=A0.LTC_FLOAT_1,K.rectAreaLTC2=A0.LTC_FLOAT_2;else K.rectAreaLTC1=A0.LTC_HALF_1,K.rectAreaLTC2=A0.LTC_HALF_2;K.ambient[0]=N,K.ambient[1]=Y,K.ambient[2]=F;let P=K.hash;if(P.sunLength!==O||P.directionalLength!==D||P.pointLength!==G||P.spotLength!==L||P.rectAreaLength!==k||P.hemiLength!==M||P.numSunShadows!==V||P.numDirectionalShadows!==B||P.numPointShadows!==_||P.numSpotShadows!==E||P.numSpotMaps!==A||P.numLightProbes!==j)K.sun.length=O,K.directional.length=D,K.spot.length=L,K.rectArea.length=k,K.point.length=G,K.hemi.length=M,K.sunShadow.length=V,K.sunShadowMap.length=V,K.sunShadowMatrix.length=R,K.sunShadowCascade.length=R,K.directionalShadow.length=B,K.directionalShadowMap.length=B,K.directionalShadowMatrix.length=B,K.pointShadow.length=_,K.pointShadowMap.length=_,K.pointShadowMatrix.length=_,K.spotShadow.length=E,K.spotShadowMap.length=E,K.spotLightMatrix.length=E+A-C,K.spotLightMap.length=A,K.numSpotLightShadowsWithMaps=C,K.numLightProbes=j,P.sunLength=O,P.directionalLength=D,P.pointLength=G,P.spotLength=L,P.rectAreaLength=k,P.hemiLength=M,P.numSunShadows=V,P.numDirectionalShadows=B,P.numPointShadows=_,P.numSpotShadows=E,P.numSpotMaps=A,P.numLightProbes=j,K.version=O1++}function X(q,N){let Y=0,F=0,O=0,V=0,R=0,D=0,G=N.matrixWorldInverse;for(let L=0,k=q.length;L<k;L++){let M=q[L];if(M.isSunLight){let B=K.sun[Y];B.direction.setFromMatrixPosition(M.matrixWorld),B.direction.transformDirection(G),Y++}else if(M.isDirectionalLight){let B=K.directional[F];B.direction.setFromMatrixPosition(M.matrixWorld),Z.setFromMatrixPosition(M.target.matrixWorld),B.direction.sub(Z),B.direction.transformDirection(G),F++}else if(M.isSpotLight){let B=K.spot[V];B.position.setFromMatrixPosition(M.matrixWorld),B.position.applyMatrix4(G),B.direction.setFromMatrixPosition(M.matrixWorld),Z.setFromMatrixPosition(M.target.matrixWorld),B.direction.sub(Z),B.direction.transformDirection(G),V++}else if(M.isRectAreaLight){let B=K.rectArea[R];B.position.setFromMatrixPosition(M.matrixWorld),B.position.applyMatrix4(G),H.identity(),U.copy(M.matrixWorld),U.premultiply(G),H.extractRotation(U),B.halfWidth.set(M.width*0.5,0,0),B.halfHeight.set(0,M.height*0.5,0),B.halfWidth.applyMatrix4(H),B.halfHeight.applyMatrix4(H),R++}else if(M.isPointLight){let B=K.point[O];B.position.setFromMatrixPosition(M.matrixWorld),B.position.applyMatrix4(G),O++}else if(M.isHemisphereLight){let B=K.hemi[D];B.direction.setFromMatrixPosition(M.matrixWorld),B.direction.transformDirection(G),D++}}}return{setup:W,setupView:X,state:K}}function UH(J){let Q=new G1(J),$=[],K=[],Z=[];function U(Y){N.camera=Y,$.length=0,K.length=0,Z.length=0}function H(Y){if(Y.isLightProbeGrid)Z.push(Y);else $.push(Y)}function W(Y){K.push(Y)}function X(){Q.setup($),Z.sort((Y,F)=>Y.priority-F.priority||Y.id-F.id)}function q(Y){Q.setupView($,Y)}let N={lightsArray:$,shadowsArray:K,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:U,state:N,setupLights:X,setupLightsView:q,pushLight:H,pushShadow:W}}function D1(J){let Q=new WeakMap;function $(Z,U=0){let H=Q.get(Z),W;if(H===void 0)W=new UH(J),Q.set(Z,[W]);else if(U>=H.length)W=new UH(J),H.push(W);else W=H[U];return W}function K(){Q=new WeakMap}return{get:$,dispose:K}}var V1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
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
}`,M1=[new y(1,0,0),new y(-1,0,0),new y(0,1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1)],L1=[new y(0,-1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1),new y(0,-1,0),new y(0,-1,0)],HH=new NJ,d6=new y,RK=new y;function k1(J,Q,$){let K=new L8,Z=new C0,U=new C0,H=new xJ,W=new QK,X=new $K,q={},N=$.maxTextureSize,Y={[U8]:K9,[K9]:U8,[zJ]:zJ},F=new q9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new C0},radius:{value:4}},vertexShader:V1,fragmentShader:R1}),O=F.clone();O.defines.HORIZONTAL_PASS=1;let V=new vJ;V.setAttribute("position",new jJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new b(V,F),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=k8;let G=this.type;this.render=function(_,E,A){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(_.length===0)return;if(this.type===jZ)l0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=k8;let C=J.getRenderTarget(),j=J.getActiveCubeFace(),P=J.getActiveMipmapLevel(),w=J.state;if(w.setBlending(B8),w.buffers.depth.getReversed()===!0)w.buffers.color.setClear(0,0,0,0);else w.buffers.color.setClear(1,1,1,1);w.buffers.depth.setTest(!0),w.setScissorTest(!1);let p=G!==this.type;if(p)E.traverse(function(S){if(S.material)if(Array.isArray(S.material))S.material.forEach((u)=>u.needsUpdate=!0);else S.material.needsUpdate=!0});for(let S=0,u=_.length;S<u;S++){let s=_[S],f=s.shadow;if(f===void 0){l0("WebGLShadowMap:",s,"has no shadow.");continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;Z.copy(f.mapSize);let d=f.getFrameExtents();if(Z.multiply(d),U.copy(f.mapSize),Z.x>N||Z.y>N){if(Z.x>N)U.x=Math.floor(N/d.x),Z.x=U.x*d.x,f.mapSize.x=U.x;if(Z.y>N)U.y=Math.floor(N/d.y),Z.y=U.y*d.y,f.mapSize.y=U.y}let g=J.state.buffers.depth.getReversed();if(f.camera._reversedDepth=g,f.map===null||p===!0){if(f.map!==null){if(f.map.depthTexture!==null)f.map.depthTexture.dispose(),f.map.depthTexture=null;f.map.dispose()}if(this.type===K6){if(s.isPointLight){l0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}f.map=new M9(Z.x,Z.y,{format:z8,type:v9,minFilter:R9,magFilter:R9,generateMipmaps:!1}),f.map.texture.name=s.name+".shadowMap",f.map.depthTexture=new Y8(Z.x,Z.y,n9),f.map.depthTexture.name=s.name+".shadowMapDepth",f.map.depthTexture.format=H6,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=i0,f.map.depthTexture.magFilter=i0}else{if(s.isPointLight)f.map=new KQ(Z.x),f.map.depthTexture=new u7(Z.x,X8);else f.map=new M9(Z.x,Z.y),f.map.depthTexture=new Y8(Z.x,Z.y,X8);if(f.map.depthTexture.name=s.name+".shadowMap",f.map.depthTexture.format=H6,this.type===k8)f.map.depthTexture.compareFunction=g?f$:y$,f.map.depthTexture.minFilter=R9,f.map.depthTexture.magFilter=R9;else f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=i0,f.map.depthTexture.magFilter=i0}f.camera.updateProjectionMatrix()}if(f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==Z.x||f.map.height!==Z.y))f.map.setSize(Z.x,Z.y);let m=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();if(s.isPointLight!==!0)f.updateMatrices(s,A);let e=(f.camera.layers.mask&4294967294)!==0?f.camera.layers:A.layers;for(let q0=0;q0<m;q0++){let a=f.getCamera(q0);if(s.isPointLight){let{camera:r,matrix:Z0}=f,K0=s.distance||r.far;if(K0!==r.far)r.far=K0,r.updateProjectionMatrix();d6.setFromMatrixPosition(s.matrixWorld),r.position.copy(d6),RK.copy(r.position),RK.add(M1[q0]),r.up.copy(L1[q0]),r.lookAt(RK),r.updateMatrixWorld(),Z0.makeTranslation(-d6.x,-d6.y,-d6.z),HH.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),f._frustum.setFromProjectionMatrix(HH,r.coordinateSystem,r.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)J.setRenderTarget(f.map,q0),J.clear();else{if(q0===0)J.setRenderTarget(f.map),J.clear();let r=f.getViewport(q0);H.set(U.x*r.x,U.y*r.y,U.x*r.z,U.y*r.w),w.viewport(H)}K=f.getFrustum(q0),M(E,A,a,s,e,this.type)}if(f.isPointLightShadow!==!0&&this.type===K6)L(f,A);f.needsUpdate=!1}G=this.type,D.needsUpdate=!1,J.setRenderTarget(C,j,P)};function L(_,E){let A=Q.update(R);if(F.defines.VSM_SAMPLES!==_.blurSamples)F.defines.VSM_SAMPLES=_.blurSamples,O.defines.VSM_SAMPLES=_.blurSamples,F.needsUpdate=!0,O.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new M9(Z.x,Z.y,{format:z8,type:v9});else if(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)_.mapPass.setSize(_.map.width,_.map.height);F.uniforms.shadow_pass.value=_.map.depthTexture,F.uniforms.resolution.value.set(_.map.width,_.map.height),F.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(E,null,A,F,R,null),O.uniforms.shadow_pass.value=_.mapPass.texture,O.uniforms.resolution.value.set(_.map.width,_.map.height),O.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(E,null,A,O,R,null)}function k(_,E,A,C){let j=null,P=A.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)j=P;else if(j=A.isPointLight===!0?X:W,J.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let w=j.uuid,p=E.uuid,S=q[w];if(S===void 0)S={},q[w]=S;let u=S[p];if(u===void 0)u=j.clone(),S[p]=u,E.addEventListener("dispose",B);j=u}if(j.visible=E.visible,j.wireframe=E.wireframe,C===K6)j.side=E.shadowSide!==null?E.shadowSide:E.side;else j.side=E.shadowSide!==null?E.shadowSide:Y[E.side];if(j.alphaMap=E.alphaMap,j.alphaTest=E.alphaToCoverage===!0?0.5:E.alphaTest,j.map=E.map,j.clipShadows=E.clipShadows,j.clippingPlanes=E.clippingPlanes,j.clipIntersection=E.clipIntersection,j.displacementMap=E.displacementMap,j.displacementScale=E.displacementScale,j.displacementBias=E.displacementBias,j.wireframeLinewidth=E.wireframeLinewidth,j.linewidth=E.linewidth,A.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let w=J.properties.get(j);w.light=A}return j}function M(_,E,A,C,j,P){if(_.visible===!1)return;if(_.layers.test(j)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&P===K6)&&(!_.frustumCulled||_.intersectsFrustum(K))){_.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,_.matrixWorld);let S=Q.update(_),u=_.material;if(Array.isArray(u)){let s=S.groups;for(let f=0,d=s.length;f<d;f++){let g=s[f],m=u[g.materialIndex];if(m&&m.visible){let e=k(_,m,C,P);_.onBeforeShadow(J,_,E,A,S,e,g),J.renderBufferDirect(A,null,S,e,_,g),_.onAfterShadow(J,_,E,A,S,e,g)}}}else if(u.visible){let s=k(_,u,C,P);_.onBeforeShadow(J,_,E,A,S,s,null),J.renderBufferDirect(A,null,S,s,_,null),_.onAfterShadow(J,_,E,A,S,s,null)}}}let p=_.children;for(let S=0,u=p.length;S<u;S++)M(p[S],E,A,C,j,P)}function B(_){_.target.removeEventListener("dispose",B);for(let A in q){let C=q[A],j=_.target.uuid;if(j in C)C[j].dispose(),delete C[j]}}}function B1(J,Q){function $(){let v=!1,$0=new xJ,t=null,F0=new xJ(0,0,0,0);return{setMask:function(E0){if(t!==E0&&!v)J.colorMask(E0,E0,E0,E0),t=E0},setLocked:function(E0){v=E0},setClear:function(E0,Y0,b0,v0,I0){if(I0===!0)E0*=v0,Y0*=v0,b0*=v0;if($0.set(E0,Y0,b0,v0),F0.equals($0)===!1)J.clearColor(E0,Y0,b0,v0),F0.copy($0)},reset:function(){v=!1,t=null,F0.set(-1,0,0,0)}}}function K(){let v=!1,$0=!1,t=null,F0=null,E0=null;return{setReversed:function(Y0){if($0!==Y0){let b0=Q.get("EXT_clip_control");if(Y0)b0.clipControlEXT(b0.LOWER_LEFT_EXT,b0.ZERO_TO_ONE_EXT);else b0.clipControlEXT(b0.LOWER_LEFT_EXT,b0.NEGATIVE_ONE_TO_ONE_EXT);$0=Y0;let v0=E0;E0=null,this.setClear(v0)}},getReversed:function(){return $0},setTest:function(Y0){if(Y0)J0(J.DEPTH_TEST);else H0(J.DEPTH_TEST)},setMask:function(Y0){if(t!==Y0&&!v)J.depthMask(Y0),t=Y0},setFunc:function(Y0){if($0)Y0=CU[Y0];if(F0!==Y0){switch(Y0){case eZ:J.depthFunc(J.NEVER);break;case JU:J.depthFunc(J.ALWAYS);break;case QU:J.depthFunc(J.LESS);break;case P6:J.depthFunc(J.LEQUAL);break;case $U:J.depthFunc(J.EQUAL);break;case KU:J.depthFunc(J.GEQUAL);break;case ZU:J.depthFunc(J.GREATER);break;case UU:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}F0=Y0}},setLocked:function(Y0){v=Y0},setClear:function(Y0){if(E0!==Y0){if(E0=Y0,$0)Y0=1-Y0;J.clearDepth(Y0)}},reset:function(){v=!1,t=null,F0=null,E0=null,$0=!1}}}function Z(){let v=!1,$0=null,t=null,F0=null,E0=null,Y0=null,b0=null,v0=null,I0=null;return{setTest:function(m0){if(!v)if(m0)J0(J.STENCIL_TEST);else H0(J.STENCIL_TEST)},setMask:function(m0){if($0!==m0&&!v)J.stencilMask(m0),$0=m0},setFunc:function(m0,$J,_0){if(t!==m0||F0!==$J||E0!==_0)J.stencilFunc(m0,$J,_0),t=m0,F0=$J,E0=_0},setOp:function(m0,$J,_0){if(Y0!==m0||b0!==$J||v0!==_0)J.stencilOp(m0,$J,_0),Y0=m0,b0=$J,v0=_0},setLocked:function(m0){v=m0},setClear:function(m0){if(I0!==m0)J.clearStencil(m0),I0=m0},reset:function(){v=!1,$0=null,t=null,F0=null,E0=null,Y0=null,b0=null,v0=null,I0=null}}}let U=new $,H=new K,W=new Z,X={},q=new WeakMap,N={},Y={},F={},O=new WeakMap,V=[],R=null,D=!1,G=null,L=null,k=null,M=null,B=null,_=null,E=null,A=new B0(0,0,0),C=0,j=!1,P=null,w=null,p=null,S=null,u=null,s=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),f=!1,d=0,g=J.getParameter(J.VERSION);if(g.indexOf("WebGL")!==-1)d=parseFloat(/^WebGL (\d)/.exec(g)[1]),f=d>=1;else if(g.indexOf("OpenGL ES")!==-1)d=parseFloat(/^OpenGL ES (\d)/.exec(g)[1]),f=d>=2;let m=null,e={},q0=J.getParameter(J.SCISSOR_BOX),a=J.getParameter(J.VIEWPORT),r=new xJ().fromArray(q0),Z0=new xJ().fromArray(a);function K0(v,$0,t,F0){let E0=new Uint8Array(4),Y0=J.createTexture();J.bindTexture(v,Y0),J.texParameteri(v,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(v,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let b0=0;b0<t;b0++)if(v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texImage3D($0,0,J.RGBA,1,1,F0,0,J.RGBA,J.UNSIGNED_BYTE,E0);else J.texImage2D($0+b0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,E0);return Y0}let X0={};X0[J.TEXTURE_2D]=K0(J.TEXTURE_2D,J.TEXTURE_2D,1),X0[J.TEXTURE_CUBE_MAP]=K0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),X0[J.TEXTURE_2D_ARRAY]=K0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),X0[J.TEXTURE_3D]=K0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),H.setClear(1),W.setClear(0),J0(J.DEPTH_TEST),H.setFunc(P6),DJ(!1),c0(pQ),J0(J.CULL_FACE),d0(B8);function J0(v){if(N[v]!==!0)J.enable(v),N[v]=!0}function H0(v){if(N[v]!==!1)J.disable(v),N[v]=!1}function D0(v,$0){if(F[v]!==$0){if(J.bindFramebuffer(v,$0),F[v]=$0,v===J.DRAW_FRAMEBUFFER)F[J.FRAMEBUFFER]=$0;if(v===J.FRAMEBUFFER)F[J.DRAW_FRAMEBUFFER]=$0;return!0}return!1}function k0(v,$0){let t=V,F0=!1;if(v){if(t=O.get($0),t===void 0)t=[],O.set($0,t);let E0=v.textures;if(t.length!==E0.length||t[0]!==J.COLOR_ATTACHMENT0){for(let Y0=0,b0=E0.length;Y0<b0;Y0++)t[Y0]=J.COLOR_ATTACHMENT0+Y0;t.length=E0.length,F0=!0}}else if(t[0]!==J.BACK)t[0]=J.BACK,F0=!0;if(F0)J.drawBuffers(t)}function h0(v){if(R!==v)return J.useProgram(v),R=v,!0;return!1}let g0={[Z6]:J.FUNC_ADD,[yZ]:J.FUNC_SUBTRACT,[fZ]:J.FUNC_REVERSE_SUBTRACT};g0[hZ]=J.MIN,g0[bZ]=J.MAX;let o0={[xZ]:J.ZERO,[gZ]:J.ONE,[pZ]:J.SRC_COLOR,[uZ]:J.SRC_ALPHA,[iZ]:J.SRC_ALPHA_SATURATE,[nZ]:J.DST_COLOR,[lZ]:J.DST_ALPHA,[mZ]:J.ONE_MINUS_SRC_COLOR,[dZ]:J.ONE_MINUS_SRC_ALPHA,[sZ]:J.ONE_MINUS_DST_COLOR,[cZ]:J.ONE_MINUS_DST_ALPHA,[oZ]:J.CONSTANT_COLOR,[aZ]:J.ONE_MINUS_CONSTANT_COLOR,[rZ]:J.CONSTANT_ALPHA,[tZ]:J.ONE_MINUS_CONSTANT_ALPHA};function d0(v,$0,t,F0,E0,Y0,b0,v0,I0,m0){if(v===B8){if(D===!0)H0(J.BLEND),D=!1;return}if(D===!1)J0(J.BLEND),D=!0;if(v!==vZ){if(v!==G||m0!==j){if(L!==Z6||B!==Z6)J.blendEquation(J.FUNC_ADD),L=Z6,B=Z6;if(m0)switch(v){case H8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case X9:J.blendFunc(J.ONE,J.ONE);break;case mQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case uQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:s0("WebGLState: Invalid blending: ",v);break}else switch(v){case H8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case X9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case mQ:s0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uQ:s0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:s0("WebGLState: Invalid blending: ",v);break}k=null,M=null,_=null,E=null,A.set(0,0,0),C=0,G=v,j=m0}return}if(E0=E0||$0,Y0=Y0||t,b0=b0||F0,$0!==L||E0!==B)J.blendEquationSeparate(g0[$0],g0[E0]),L=$0,B=E0;if(t!==k||F0!==M||Y0!==_||b0!==E)J.blendFuncSeparate(o0[t],o0[F0],o0[Y0],o0[b0]),k=t,M=F0,_=Y0,E=b0;if(v0.equals(A)===!1||I0!==C)J.blendColor(v0.r,v0.g,v0.b,I0),A.copy(v0),C=I0;G=v,j=!1}function ZJ(v,$0){v.side===zJ?H0(J.CULL_FACE):J0(J.CULL_FACE);let t=v.side===K9;if($0)t=!t;DJ(t),v.blending===H8&&v.transparent===!1?d0(B8):d0(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),H.setFunc(v.depthFunc),H.setTest(v.depthTest),H.setMask(v.depthWrite),U.setMask(v.colorWrite);let F0=v.stencilWrite;if(W.setTest(F0),F0)W.setMask(v.stencilWriteMask),W.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),W.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass);CJ(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?J0(J.SAMPLE_ALPHA_TO_COVERAGE):H0(J.SAMPLE_ALPHA_TO_COVERAGE)}function DJ(v){if(P!==v){if(v)J.frontFace(J.CW);else J.frontFace(J.CCW);P=v}}function c0(v){if(v!==SZ){if(J0(J.CULL_FACE),v!==w)if(v===pQ)J.cullFace(J.BACK);else if(v===wZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else H0(J.CULL_FACE);w=v}function OJ(v){if(v!==p){if(f)J.lineWidth(v);p=v}}function CJ(v,$0,t){if(v){if(J0(J.POLYGON_OFFSET_FILL),S!==$0||u!==t){if(S=$0,u=t,H.getReversed())$0=-$0,t=-t;J.polygonOffset($0,t)}}else H0(J.POLYGON_OFFSET_FILL)}function fJ(v){if(v)J0(J.SCISSOR_TEST);else H0(J.SCISSOR_TEST)}function SJ(v){if(v===void 0)v=J.TEXTURE0+s-1;if(m!==v)J.activeTexture(v),m=v}function x(v,$0,t){if(t===void 0)if(m===null)t=J.TEXTURE0+s-1;else t=m;let F0=e[t];if(F0===void 0)F0={type:void 0,texture:void 0},e[t]=F0;if(F0.type!==v||F0.texture!==$0){if(m!==t)J.activeTexture(t),m=t;J.bindTexture(v,$0||X0[v]),F0.type=v,F0.texture=$0}}function RJ(){let v=e[m];if(v!==void 0&&v.type!==void 0)J.bindTexture(v.type,null),v.type=void 0,v.texture=void 0}function r0(){try{J.compressedTexImage2D(...arguments)}catch(v){s0("WebGLState:",v)}}function hJ(){try{J.compressedTexImage3D(...arguments)}catch(v){s0("WebGLState:",v)}}function R0(){try{J.texSubImage2D(...arguments)}catch(v){s0("WebGLState:",v)}}function t0(){try{J.texSubImage3D(...arguments)}catch(v){s0("WebGLState:",v)}}function P0(){try{J.compressedTexSubImage2D(...arguments)}catch(v){s0("WebGLState:",v)}}function n0(){try{J.compressedTexSubImage3D(...arguments)}catch(v){s0("WebGLState:",v)}}function uJ(){try{J.texStorage2D(...arguments)}catch(v){s0("WebGLState:",v)}}function T(){try{J.texStorage3D(...arguments)}catch(v){s0("WebGLState:",v)}}function I(){try{J.texImage2D(...arguments)}catch(v){s0("WebGLState:",v)}}function l(){try{J.texImage3D(...arguments)}catch(v){s0("WebGLState:",v)}}function W0(v){if(Y[v]!==void 0)return Y[v];else return J.getParameter(v)}function U0(v,$0){if(Y[v]!==$0)J.pixelStorei(v,$0),Y[v]=$0}function O0(v){if(r.equals(v)===!1)J.scissor(v.x,v.y,v.z,v.w),r.copy(v)}function V0(v){if(Z0.equals(v)===!1)J.viewport(v.x,v.y,v.z,v.w),Z0.copy(v)}function i(v,$0){let t=q.get($0);if(t===void 0)t=new WeakMap,q.set($0,t);let F0=t.get(v);if(F0===void 0)F0=J.getUniformBlockIndex($0,v.name),J.uniformBlockBinding($0,F0,F0),t.set(v,F0)}function Q0(v,$0,t){let E0=q.get($0).get(v);if(X[E0]!==t)J.bindBufferBase(J.UNIFORM_BUFFER,E0,t),X[E0]=t}function G0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},Y={},m=null,e={},F={},X={},O=new WeakMap,V=[],R=null,D=!1,G=null,L=null,k=null,M=null,B=null,_=null,E=null,A=new B0(0,0,0),C=0,j=!1,P=null,w=null,p=null,S=null,u=null,r.set(0,0,J.canvas.width,J.canvas.height),Z0.set(0,0,J.canvas.width,J.canvas.height),U.reset(),H.reset(),W.reset()}return{buffers:{color:U,depth:H,stencil:W},enable:J0,disable:H0,bindFramebuffer:D0,drawBuffers:k0,useProgram:h0,setBlending:d0,setMaterial:ZJ,setFlipSided:DJ,setCullFace:c0,setLineWidth:OJ,setPolygonOffset:CJ,setScissorTest:fJ,activeTexture:SJ,bindTexture:x,unbindTexture:RJ,compressedTexImage2D:r0,compressedTexImage3D:hJ,texImage2D:I,texImage3D:l,pixelStorei:U0,getParameter:W0,updateUBOMapping:i,uniformBlockBinding:Q0,texStorage2D:uJ,texStorage3D:T,texSubImage2D:R0,texSubImage3D:t0,compressedTexSubImage2D:P0,compressedTexSubImage3D:n0,scissor:O0,viewport:V0,reset:G0}}function A1(J,Q,$,K,Z,U,H){let W=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new C0,N=new WeakMap,Y=new Set,F,O=new WeakMap,V=new Set,R=new FinalizationRegistry((T)=>V.delete(T)),D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function G(T,I){return D?new OffscreenCanvas(T,I):_6("canvas")}function L(T,I,l){let W0=1,U0=uJ(T);if(U0.width>l||U0.height>l)W0=l/Math.max(U0.width,U0.height);if(W0<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let O0=Math.floor(W0*U0.width),V0=Math.floor(W0*U0.height);if(F===void 0)F=G(O0,V0);let i=I?G(O0,V0):F;return i.width=O0,i.height=V0,i.getContext("2d").drawImage(T,0,0,O0,V0),l0("WebGLRenderer: Texture has been resized from ("+U0.width+"x"+U0.height+") to ("+O0+"x"+V0+")."),i}else{if("data"in T)l0("WebGLRenderer: Image in DataTexture is too big ("+U0.width+"x"+U0.height+").");return T}return T}function k(T){return T.generateMipmaps}function M(T){J.generateMipmap(T)}function B(T){if(T.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function _(T,I,l,W0,U0,O0=!1){if(T!==null){if(J[T]!==void 0)return J[T];l0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let V0;if(W0){if(V0=Q.get("EXT_texture_norm16"),!V0)l0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let i=I;if(I===J.RED){if(l===J.FLOAT)i=J.R32F;if(l===J.HALF_FLOAT)i=J.R16F;if(l===J.UNSIGNED_BYTE)i=J.R8;if(l===J.UNSIGNED_SHORT&&V0)i=V0.R16_EXT;if(l===J.SHORT&&V0)i=V0.R16_SNORM_EXT}if(I===J.RED_INTEGER){if(l===J.UNSIGNED_BYTE)i=J.R8UI;if(l===J.UNSIGNED_SHORT)i=J.R16UI;if(l===J.UNSIGNED_INT)i=J.R32UI;if(l===J.BYTE)i=J.R8I;if(l===J.SHORT)i=J.R16I;if(l===J.INT)i=J.R32I}if(I===J.RG){if(l===J.FLOAT)i=J.RG32F;if(l===J.HALF_FLOAT)i=J.RG16F;if(l===J.UNSIGNED_BYTE)i=J.RG8;if(l===J.UNSIGNED_SHORT&&V0)i=V0.RG16_EXT;if(l===J.SHORT&&V0)i=V0.RG16_SNORM_EXT}if(I===J.RG_INTEGER){if(l===J.UNSIGNED_BYTE)i=J.RG8UI;if(l===J.UNSIGNED_SHORT)i=J.RG16UI;if(l===J.UNSIGNED_INT)i=J.RG32UI;if(l===J.BYTE)i=J.RG8I;if(l===J.SHORT)i=J.RG16I;if(l===J.INT)i=J.RG32I}if(I===J.RGB_INTEGER){if(l===J.UNSIGNED_BYTE)i=J.RGB8UI;if(l===J.UNSIGNED_SHORT)i=J.RGB16UI;if(l===J.UNSIGNED_INT)i=J.RGB32UI;if(l===J.BYTE)i=J.RGB8I;if(l===J.SHORT)i=J.RGB16I;if(l===J.INT)i=J.RGB32I}if(I===J.RGBA_INTEGER){if(l===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(l===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(l===J.UNSIGNED_INT)i=J.RGBA32UI;if(l===J.BYTE)i=J.RGBA8I;if(l===J.SHORT)i=J.RGBA16I;if(l===J.INT)i=J.RGBA32I}if(I===J.RGB){if(l===J.UNSIGNED_SHORT&&V0)i=V0.RGB16_EXT;if(l===J.SHORT&&V0)i=V0.RGB16_SNORM_EXT;if(l===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5;if(l===J.UNSIGNED_INT_10F_11F_11F_REV)i=J.R11F_G11F_B10F}if(I===J.RGBA){let Q0=O0?v$:FJ.getTransfer(U0);if(l===J.FLOAT)i=J.RGBA32F;if(l===J.HALF_FLOAT)i=J.RGBA16F;if(l===J.UNSIGNED_BYTE)i=Q0===TJ?J.SRGB8_ALPHA8:J.RGBA8;if(l===J.UNSIGNED_SHORT&&V0)i=V0.RGBA16_EXT;if(l===J.SHORT&&V0)i=V0.RGBA16_SNORM_EXT;if(l===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(l===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Q.get("EXT_color_buffer_float");return i}function E(T,I){let l;if(T){if(I===null||I===X8||I===_8)l=J.DEPTH24_STENCIL8;else if(I===n9)l=J.DEPTH32F_STENCIL8;else if(I===j6)l=J.DEPTH24_STENCIL8,l0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(I===null||I===X8||I===_8)l=J.DEPTH_COMPONENT24;else if(I===n9)l=J.DEPTH_COMPONENT32F;else if(I===j6)l=J.DEPTH_COMPONENT16;return l}function A(T,I){if(k(T)===!0||T.isFramebufferTexture&&T.minFilter!==i0&&T.minFilter!==R9)return Math.log2(Math.max(I.width,I.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return I.mipmaps.length;else return 1}function C(T){let I=new WeakRef(T);K.get(T).__ref=I,V.add(I),R.register(T,I,I)}function j(T){let I=K.get(T).__ref;if(I===void 0)return;V.delete(I),R.unregister(I)}function P(T){p(T.target)}function w(T){S(T.target)}function p(T){if(T.removeEventListener("dispose",P),j(T),s(T),T.isVideoTexture)N.delete(T);if(T.isHTMLTexture)Y.delete(T)}function S(T){T.removeEventListener("dispose",w),j(T),d(T)}function u(){for(let T of V){let I=T.deref();if(I===void 0)continue;if(I.isRenderTarget===!0)S(I);else p(I)}V.clear(),Y.clear()}function s(T){let I=K.get(T);if(I.__webglInit===void 0)return;let l=T.source,W0=O.get(l);if(W0){let U0=W0[I.__cacheKey];if(U0.usedTimes--,U0.usedTimes===0)f(T);if(Object.keys(W0).length===0)O.delete(l)}K.remove(T)}function f(T){let I=K.get(T);J.deleteTexture(I.__webglTexture);let l=T.source,W0=O.get(l);delete W0[I.__cacheKey],H.memory.textures--}function d(T){let I=K.get(T);if(I.__depthDisposeCallback)I.__depthDisposeCallback();let l=T.depthTexture;if(l&&l.renderTarget===T)p(l);if(T.isWebGLCubeRenderTarget)for(let U0=0;U0<6;U0++){if(Array.isArray(I.__webglFramebuffer[U0]))for(let O0=0;O0<I.__webglFramebuffer[U0].length;O0++)J.deleteFramebuffer(I.__webglFramebuffer[U0][O0]);else J.deleteFramebuffer(I.__webglFramebuffer[U0]);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer[U0])}else{if(Array.isArray(I.__webglFramebuffer))for(let U0=0;U0<I.__webglFramebuffer.length;U0++)J.deleteFramebuffer(I.__webglFramebuffer[U0]);else J.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer);if(I.__webglMultisampledFramebuffer)J.deleteFramebuffer(I.__webglMultisampledFramebuffer);if(I.__webglColorRenderbuffer){for(let U0=0;U0<I.__webglColorRenderbuffer.length;U0++)if(I.__webglColorRenderbuffer[U0])J.deleteRenderbuffer(I.__webglColorRenderbuffer[U0])}if(I.__webglDepthRenderbuffer)J.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let W0=T.textures;for(let U0=0,O0=W0.length;U0<O0;U0++){let V0=K.get(W0[U0]);if(V0.__webglTexture)J.deleteTexture(V0.__webglTexture),H.memory.textures--;K.remove(W0[U0])}K.remove(T)}let g=0;function m(){g=0}function e(){return g}function q0(T){g=T}function a(){let T=g;if(T>=Z.maxTextures)l0("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+Z.maxTextures);return g+=1,T}function r(T){let I=[];return I.push(T.wrapS),I.push(T.wrapT),I.push(T.wrapR||0),I.push(T.magFilter),I.push(T.minFilter),I.push(T.anisotropy),I.push(T.internalFormat),I.push(T.format),I.push(T.type),I.push(T.generateMipmaps),I.push(T.mipmapsAutoUpdate),I.push(T.premultiplyAlpha),I.push(T.flipY),I.push(T.unpackAlignment),I.push(T.colorSpace),I.join()}function Z0(T,I){let l=K.get(T);if(T.isVideoTexture)P0(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&l.__version!==T.version){let W0=T.image;if(W0===null)l0("WebGLRenderer: Texture marked for update but no image data found.");else if(W0.complete===!1)l0("WebGLRenderer: Texture marked for update but image is incomplete");else{ZJ(l,T,I);return}}else if(T.isExternalTexture)l.__webglTexture=T.sourceTexture?T.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,l.__webglTexture,J.TEXTURE0+I)}function K0(T,I){let l=K.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&l.__version!==T.version){ZJ(l,T,I);return}else if(T.isExternalTexture)l.__webglTexture=T.sourceTexture?T.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,l.__webglTexture,J.TEXTURE0+I)}function X0(T,I){let l=K.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&l.__version!==T.version){ZJ(l,T,I);return}$.bindTexture(J.TEXTURE_3D,l.__webglTexture,J.TEXTURE0+I)}function J0(T,I){let l=K.get(T);if(T.version>0&&l.__version!==T.version){DJ(l,T,I);return}$.bindTexture(J.TEXTURE_CUBE_MAP,l.__webglTexture,J.TEXTURE0+I)}let H0={[A8]:J.REPEAT,[I8]:J.CLAMP_TO_EDGE,[qU]:J.MIRRORED_REPEAT},D0={[i0]:J.NEAREST,[FU]:J.NEAREST_MIPMAP_NEAREST,[w6]:J.NEAREST_MIPMAP_LINEAR,[R9]:J.LINEAR,[z7]:J.LINEAR_MIPMAP_NEAREST,[W8]:J.LINEAR_MIPMAP_LINEAR},k0={[MU]:J.NEVER,[h$]:J.ALWAYS,[LU]:J.LESS,[y$]:J.LEQUAL,[kU]:J.EQUAL,[f$]:J.GEQUAL,[BU]:J.GREATER,[AU]:J.NOTEQUAL};function h0(T,I){if(I.type===n9&&Q.has("OES_texture_float_linear")===!1&&(I.magFilter===R9||I.magFilter===z7||I.magFilter===w6||I.magFilter===W8||I.minFilter===R9||I.minFilter===z7||I.minFilter===w6||I.minFilter===W8))l0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(T,J.TEXTURE_WRAP_S,H0[I.wrapS]),J.texParameteri(T,J.TEXTURE_WRAP_T,H0[I.wrapT]),T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texParameteri(T,J.TEXTURE_WRAP_R,H0[I.wrapR]);if(J.texParameteri(T,J.TEXTURE_MAG_FILTER,D0[I.magFilter]),J.texParameteri(T,J.TEXTURE_MIN_FILTER,D0[I.minFilter]),I.compareFunction)J.texParameteri(T,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(T,J.TEXTURE_COMPARE_FUNC,k0[I.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===i0)return;if(I.minFilter!==w6&&I.minFilter!==W8)return;if(I.type===n9&&Q.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||K.get(I).__currentAnisotropy){let l=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(T,l.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,Z.getMaxAnisotropy())),K.get(I).__currentAnisotropy=I.anisotropy}}}function g0(T,I){let l=!1;if(T.__webglInit===void 0)T.__webglInit=!0,I.addEventListener("dispose",P),C(I);let W0=I.source,U0=O.get(W0);if(U0===void 0)U0={},O.set(W0,U0);let O0=r(I);if(O0!==T.__cacheKey){if(U0[O0]===void 0)U0[O0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,l=!0;U0[O0].usedTimes++;let V0=U0[T.__cacheKey];if(V0!==void 0){if(U0[T.__cacheKey].usedTimes--,V0.usedTimes===0)f(I)}T.__cacheKey=O0,T.__webglTexture=U0[O0].texture}return l}function o0(T,I,l){return Math.floor(Math.floor(T/l)/I)}function d0(T,I,l,W0){let O0=T.updateRanges;if(O0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,I.width,I.height,l,W0,I.data);else{O0.sort((v,$0)=>v.start-$0.start);let V0=0;for(let v=1;v<O0.length;v++){let $0=O0[V0],t=O0[v],F0=$0.start+$0.count,E0=o0(t.start,I.width,4),Y0=o0($0.start,I.width,4);if(t.start<=F0+1&&E0===Y0&&o0(t.start+t.count-1,I.width,4)===E0)$0.count=Math.max($0.count,t.start+t.count-$0.start);else++V0,O0[V0]=t}O0.length=V0+1;let i=$.getParameter(J.UNPACK_ROW_LENGTH),Q0=$.getParameter(J.UNPACK_SKIP_PIXELS),G0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,I.width);for(let v=0,$0=O0.length;v<$0;v++){let t=O0[v],F0=Math.floor(t.start/4),E0=Math.ceil(t.count/4),Y0=F0%I.width,b0=Math.floor(F0/I.width),v0=E0,I0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,Y0),$.pixelStorei(J.UNPACK_SKIP_ROWS,b0),$.texSubImage2D(J.TEXTURE_2D,0,Y0,b0,v0,1,l,W0,I.data)}T.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,i),$.pixelStorei(J.UNPACK_SKIP_PIXELS,Q0),$.pixelStorei(J.UNPACK_SKIP_ROWS,G0)}}function ZJ(T,I,l){let W0=J.TEXTURE_2D;if(I.isDataArrayTexture||I.isCompressedArrayTexture)W0=J.TEXTURE_2D_ARRAY;if(I.isData3DTexture)W0=J.TEXTURE_3D;let U0=g0(T,I),O0=I.source;$.bindTexture(W0,T.__webglTexture,J.TEXTURE0+l);let V0=K.get(O0);if(O0.version!==V0.__version||U0===!0){if($.activeTexture(J.TEXTURE0+l),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let I0=FJ.getPrimaries(FJ.workingColorSpace),m0=I.colorSpace===C8?null:FJ.getPrimaries(I.colorSpace),$J=I.colorSpace===C8||I0===m0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,$J)}$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment);let Q0=L(I.image,!1,Z.maxTextureSize);Q0=n0(I,Q0);let G0=U.convert(I.format,I.colorSpace),v=U.convert(I.type),$0=_(I.internalFormat,G0,v,I.normalized,I.colorSpace,I.isVideoTexture);h0(W0,I);let t,F0=I.mipmaps,E0=I.isVideoTexture!==!0,Y0=V0.__version===void 0||U0===!0,b0=O0.dataReady,v0=A(I,Q0);if(I.isDepthTexture){if($0=E(I.format===q8,I.type),Y0)if(E0)$.texStorage2D(J.TEXTURE_2D,1,$0,Q0.width,Q0.height);else $.texImage2D(J.TEXTURE_2D,0,$0,Q0.width,Q0.height,0,G0,v,null)}else if(I.isDataTexture)if(F0.length>0){if(E0&&Y0)$.texStorage2D(J.TEXTURE_2D,v0,$0,F0[0].width,F0[0].height);for(let I0=0,m0=F0.length;I0<m0;I0++)if(t=F0[I0],E0){if(b0)$.texSubImage2D(J.TEXTURE_2D,I0,0,0,t.width,t.height,G0,v,t.data)}else $.texImage2D(J.TEXTURE_2D,I0,$0,t.width,t.height,0,G0,v,t.data);I.generateMipmaps=!1}else if(E0){if(Y0)$.texStorage2D(J.TEXTURE_2D,v0,$0,Q0.width,Q0.height);if(b0)d0(I,Q0,G0,v)}else $.texImage2D(J.TEXTURE_2D,0,$0,Q0.width,Q0.height,0,G0,v,Q0.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){if(E0&&Y0)$.texStorage3D(J.TEXTURE_2D_ARRAY,v0,$0,F0[0].width,F0[0].height,Q0.depth);for(let I0=0,m0=F0.length;I0<m0;I0++)if(t=F0[I0],I.format!==s9)if(G0!==null)if(E0){if(b0)if(I.layerUpdates.size>0){let $J=DK(t.width,t.height,I.format,I.type);for(let _0 of I.layerUpdates){let _J=t.data.subarray(_0*$J/t.data.BYTES_PER_ELEMENT,(_0+1)*$J/t.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,I0,0,0,_0,t.width,t.height,1,G0,_J)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,I0,0,0,0,t.width,t.height,Q0.depth,G0,t.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,I0,$0,t.width,t.height,Q0.depth,0,t.data,0,0);else l0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(E0){if(b0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,I0,0,0,0,t.width,t.height,Q0.depth,G0,v,t.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,I0,$0,t.width,t.height,Q0.depth,0,G0,v,t.data);if(I.layerUpdates.size>0)I.clearLayerUpdates()}else{if(E0&&Y0)$.texStorage2D(J.TEXTURE_2D,v0,$0,F0[0].width,F0[0].height);for(let I0=0,m0=F0.length;I0<m0;I0++)if(t=F0[I0],I.format!==s9)if(G0!==null)if(E0){if(b0)$.compressedTexSubImage2D(J.TEXTURE_2D,I0,0,0,t.width,t.height,G0,t.data)}else $.compressedTexImage2D(J.TEXTURE_2D,I0,$0,t.width,t.height,0,t.data);else l0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(E0){if(b0)$.texSubImage2D(J.TEXTURE_2D,I0,0,0,t.width,t.height,G0,v,t.data)}else $.texImage2D(J.TEXTURE_2D,I0,$0,t.width,t.height,0,G0,v,t.data)}else if(I.isDataArrayTexture)if(E0){if(Y0)$.texStorage3D(J.TEXTURE_2D_ARRAY,v0,$0,Q0.width,Q0.height,Q0.depth);if(b0)if(I.layerUpdates.size>0){let I0=DK(Q0.width,Q0.height,I.format,I.type);for(let m0 of I.layerUpdates){let $J=Q0.data.subarray(m0*I0/Q0.data.BYTES_PER_ELEMENT,(m0+1)*I0/Q0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,m0,Q0.width,Q0.height,1,G0,v,$J)}I.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,Q0.width,Q0.height,Q0.depth,G0,v,Q0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,$0,Q0.width,Q0.height,Q0.depth,0,G0,v,Q0.data);else if(I.isData3DTexture)if(E0){if(Y0)$.texStorage3D(J.TEXTURE_3D,v0,$0,Q0.width,Q0.height,Q0.depth);if(b0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,Q0.width,Q0.height,Q0.depth,G0,v,Q0.data)}else $.texImage3D(J.TEXTURE_3D,0,$0,Q0.width,Q0.height,Q0.depth,0,G0,v,Q0.data);else if(I.isFramebufferTexture){if(Y0)if(E0)$.texStorage2D(J.TEXTURE_2D,v0,$0,Q0.width,Q0.height);else{let{width:I0,height:m0}=Q0;for(let $J=0;$J<v0;$J++)$.texImage2D(J.TEXTURE_2D,$J,$0,I0,m0,0,G0,v,null),I0>>=1,m0>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in J){let I0=J.canvas;if(!I0.hasAttribute("layoutsubtree"))I0.setAttribute("layoutsubtree","true");if(Q0.parentNode!==I0){I0.appendChild(Q0),Y.add(I),I0.onpaint=(m0)=>{let $J=m0.changedElements;for(let _0 of Y)if($J.includes(_0.image))_0.needsUpdate=!0},I0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,Q0);else{let{RGBA:$J,RGBA:_0,UNSIGNED_BYTE:_J}=J;J.texElementImage2D(J.TEXTURE_2D,0,$J,_0,_J,Q0)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(F0.length>0){if(E0&&Y0){let I0=uJ(F0[0]);$.texStorage2D(J.TEXTURE_2D,v0,$0,I0.width,I0.height)}for(let I0=0,m0=F0.length;I0<m0;I0++)if(t=F0[I0],E0){if(b0)$.texSubImage2D(J.TEXTURE_2D,I0,0,0,G0,v,t)}else $.texImage2D(J.TEXTURE_2D,I0,$0,G0,v,t);I.generateMipmaps=!1}else if(E0){if(Y0){let I0=uJ(Q0);$.texStorage2D(J.TEXTURE_2D,v0,$0,I0.width,I0.height)}if(b0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,G0,v,Q0)}else $.texImage2D(J.TEXTURE_2D,0,$0,G0,v,Q0);if(k(I)&&I.mipmapsAutoUpdate===!0)M(W0);if(V0.__version=O0.version,I.onUpdate)I.onUpdate(I)}T.__version=I.version}function DJ(T,I,l){if(I.image.length!==6)return;let W0=g0(T,I),U0=I.source;$.bindTexture(J.TEXTURE_CUBE_MAP,T.__webglTexture,J.TEXTURE0+l);let O0=K.get(U0);if(U0.version!==O0.__version||W0===!0){$.activeTexture(J.TEXTURE0+l);let V0=FJ.getPrimaries(FJ.workingColorSpace),i=I.colorSpace===C8?null:FJ.getPrimaries(I.colorSpace),Q0=I.colorSpace===C8||V0===i?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q0);let G0=I.isCompressedTexture||I.image[0].isCompressedTexture,v=I.image[0]&&I.image[0].isDataTexture,$0=[];for(let _0=0;_0<6;_0++){if(!G0&&!v)$0[_0]=L(I.image[_0],!0,Z.maxCubemapSize);else $0[_0]=v?I.image[_0].image:I.image[_0];$0[_0]=n0(I,$0[_0])}let t=$0[0],F0=U.convert(I.format,I.colorSpace),E0=U.convert(I.type),Y0=_(I.internalFormat,F0,E0,I.normalized,I.colorSpace),b0=I.isVideoTexture!==!0,v0=O0.__version===void 0||W0===!0,I0=U0.dataReady,m0=A(I,t);h0(J.TEXTURE_CUBE_MAP,I);let $J;if(I.isDepthTexture){if(Y0=E(I.format===q8,I.type),v0)if(b0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,Y0,t.width,t.height);else for(let _0=0;_0<6;_0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,Y0,t.width,t.height,0,F0,E0,null)}else if(G0){if(b0&&v0)$.texStorage2D(J.TEXTURE_CUBE_MAP,m0,Y0,t.width,t.height);for(let _0=0;_0<6;_0++){$J=$0[_0].mipmaps;for(let _J=0;_J<$J.length;_J++){let nJ=$J[_J];if(I.format!==s9)if(F0!==null)if(b0){if(I0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J,0,0,nJ.width,nJ.height,F0,nJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J,Y0,nJ.width,nJ.height,0,nJ.data);else l0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(b0){if(I0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J,0,0,nJ.width,nJ.height,F0,E0,nJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J,Y0,nJ.width,nJ.height,0,F0,E0,nJ.data)}}}else{if($J=I.mipmaps,b0&&v0){if($J.length>0)m0++;let _0=uJ($0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,m0,Y0,_0.width,_0.height)}for(let _0=0;_0<6;_0++)if(v){if(b0){if(I0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,0,0,$0[_0].width,$0[_0].height,F0,E0,$0[_0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,Y0,$0[_0].width,$0[_0].height,0,F0,E0,$0[_0].data);for(let _J=0;_J<$J.length;_J++){let x9=$J[_J].image[_0].image;if(b0){if(I0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J+1,0,0,x9.width,x9.height,F0,E0,x9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J+1,Y0,x9.width,x9.height,0,F0,E0,x9.data)}}else{if(b0){if(I0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,0,0,F0,E0,$0[_0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,Y0,F0,E0,$0[_0]);for(let _J=0;_J<$J.length;_J++){let nJ=$J[_J];if(b0){if(I0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J+1,0,0,F0,E0,nJ.image[_0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,_J+1,Y0,F0,E0,nJ.image[_0])}}}if(k(I)&&I.mipmapsAutoUpdate===!0)M(J.TEXTURE_CUBE_MAP);if(O0.__version=U0.version,I.onUpdate)I.onUpdate(I)}T.__version=I.version}function c0(T,I,l,W0,U0,O0){let V0=U.convert(l.format,l.colorSpace),i=U.convert(l.type),Q0=_(l.internalFormat,V0,i,l.normalized,l.colorSpace),G0=K.get(I),v=K.get(l);if(v.__renderTarget=I,!G0.__hasExternalTextures){let $0=Math.max(1,I.width>>O0),t=Math.max(1,I.height>>O0);if(U0===J.TEXTURE_3D||U0===J.TEXTURE_2D_ARRAY)$.texImage3D(U0,O0,Q0,$0,t,I.depth,0,V0,i,null);else $.texImage2D(U0,O0,Q0,$0,t,0,V0,i,null)}if($.bindFramebuffer(J.FRAMEBUFFER,T),t0(I))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,W0,U0,v.__webglTexture,0,R0(I));else if(U0===J.TEXTURE_2D||U0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&U0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,W0,U0,v.__webglTexture,O0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function OJ(T,I,l){if(J.bindRenderbuffer(J.RENDERBUFFER,T),I.depthBuffer){let W0=I.depthTexture,U0=W0&&W0.isDepthTexture?W0.type:null,O0=E(I.stencilBuffer,U0),V0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(t0(I))W.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0(I),O0,I.width,I.height);else if(l)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0(I),O0,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,O0,I.width,I.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,V0,J.RENDERBUFFER,T)}else{let W0=I.textures;for(let U0=0;U0<W0.length;U0++){let O0=W0[U0],V0=U.convert(O0.format,O0.colorSpace),i=U.convert(O0.type),Q0=_(O0.internalFormat,V0,i,O0.normalized,O0.colorSpace);if(t0(I))W.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0(I),Q0,I.width,I.height);else if(l)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0(I),Q0,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,Q0,I.width,I.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function CJ(T,I,l){let W0=I.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,T),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let U0=K.get(I.depthTexture);U0.__renderTarget=I;let O0=W0?I.depthTexture.image[0]:I.depthTexture.image;if(!U0.__webglTexture||O0.width!==I.width||O0.height!==I.height)O0.width=I.width,O0.height=I.height,I.depthTexture.needsUpdate=!0;if(W0)J0(I.depthTexture,0);else Z0(I.depthTexture,0);let V0=U0.__webglTexture,i=R0(I),Q0=W0?J.TEXTURE_CUBE_MAP_POSITIVE_X+l:J.TEXTURE_2D,G0=I.depthTexture.format===q8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(I.depthTexture.format===H6)if(t0(I))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,Q0,V0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,G0,Q0,V0,0);else if(I.depthTexture.format===q8)if(t0(I))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,G0,Q0,V0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,G0,Q0,V0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fJ(T){let I=K.get(T),l=T.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==T.depthTexture){let W0=T.depthTexture;if(I.__depthDisposeCallback)I.__depthDisposeCallback();if(W0){let U0=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,W0.removeEventListener("dispose",U0)};W0.addEventListener("dispose",U0),I.__depthDisposeCallback=U0}I.__boundDepthTexture=W0}if(T.depthTexture&&!I.__autoAllocateDepthBuffer)if(l)for(let W0=0;W0<6;W0++)CJ(I.__webglFramebuffer[W0],T,W0);else if(T.texture.mipmaps.length>0)CJ(I.__webglFramebuffer[0],T,0);else CJ(I.__webglFramebuffer,T,0);else if(l){I.__webglDepthbuffer=[];for(let W0=0;W0<6;W0++)if($.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[W0]),I.__webglDepthbuffer[W0]===void 0)I.__webglDepthbuffer[W0]=J.createRenderbuffer(),OJ(I.__webglDepthbuffer[W0],T,!1);else{let U0=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,O0=I.__webglDepthbuffer[W0];J.bindRenderbuffer(J.RENDERBUFFER,O0),J.framebufferRenderbuffer(J.FRAMEBUFFER,U0,J.RENDERBUFFER,O0)}}else{if(T.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer);if(I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=J.createRenderbuffer(),OJ(I.__webglDepthbuffer,T,!1);else{let U0=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,O0=I.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,O0),J.framebufferRenderbuffer(J.FRAMEBUFFER,U0,J.RENDERBUFFER,O0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function SJ(T,I,l){let W0=K.get(T);if(I!==void 0)c0(W0.__webglFramebuffer,T,T.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(l!==void 0)fJ(T)}function x(T){let I=T.texture,l=K.get(T),W0=K.get(I);T.addEventListener("dispose",w),C(T);let U0=T.textures,O0=T.isWebGLCubeRenderTarget===!0,V0=U0.length>1;if(!V0){if(W0.__webglTexture===void 0)W0.__webglTexture=J.createTexture();W0.__version=I.version,H.memory.textures++}if(O0){l.__webglFramebuffer=[];for(let i=0;i<6;i++)if(I.mipmaps.length>0){l.__webglFramebuffer[i]=[];for(let Q0=0;Q0<I.mipmaps.length;Q0++)l.__webglFramebuffer[i][Q0]=J.createFramebuffer()}else l.__webglFramebuffer[i]=J.createFramebuffer()}else{if(I.mipmaps.length>0){l.__webglFramebuffer=[];for(let i=0;i<I.mipmaps.length;i++)l.__webglFramebuffer[i]=J.createFramebuffer()}else l.__webglFramebuffer=J.createFramebuffer();if(V0)for(let i=0,Q0=U0.length;i<Q0;i++){let G0=K.get(U0[i]);if(G0.__webglTexture===void 0)G0.__webglTexture=J.createTexture(),H.memory.textures++}if(T.samples>0&&t0(T)===!1){l.__webglMultisampledFramebuffer=J.createFramebuffer(),l.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,l.__webglMultisampledFramebuffer);for(let i=0;i<U0.length;i++){let Q0=U0[i];l.__webglColorRenderbuffer[i]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,l.__webglColorRenderbuffer[i]);let G0=U.convert(Q0.format,Q0.colorSpace),v=U.convert(Q0.type),$0=_(Q0.internalFormat,G0,v,Q0.normalized,Q0.colorSpace,T.isXRRenderTarget===!0),t=R0(T);J.renderbufferStorageMultisample(J.RENDERBUFFER,t,$0,T.width,T.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+i,J.RENDERBUFFER,l.__webglColorRenderbuffer[i])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),T.depthBuffer)l.__webglDepthRenderbuffer=J.createRenderbuffer(),OJ(l.__webglDepthRenderbuffer,T,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(O0){$.bindTexture(J.TEXTURE_CUBE_MAP,W0.__webglTexture),h0(J.TEXTURE_CUBE_MAP,I);for(let i=0;i<6;i++)if(I.mipmaps.length>0)for(let Q0=0;Q0<I.mipmaps.length;Q0++)c0(l.__webglFramebuffer[i][Q0],T,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,Q0);else c0(l.__webglFramebuffer[i],T,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);if(k(I))M(J.TEXTURE_CUBE_MAP);else if(I.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}else if(V0){for(let i=0,Q0=U0.length;i<Q0;i++){let G0=U0[i],v=K.get(G0),$0=J.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)$0=T.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture($0,v.__webglTexture),h0($0,G0),c0(l.__webglFramebuffer,T,G0,J.COLOR_ATTACHMENT0+i,$0,0),k(G0))M($0)}$.unbindTexture()}else{let i=J.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)i=T.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(i,W0.__webglTexture),h0(i,I),I.mipmaps.length>0)for(let Q0=0;Q0<I.mipmaps.length;Q0++)c0(l.__webglFramebuffer[Q0],T,I,J.COLOR_ATTACHMENT0,i,Q0);else c0(l.__webglFramebuffer,T,I,J.COLOR_ATTACHMENT0,i,0);if(k(I))M(i);else if(I.mipmaps.length>0)J.texParameteri(i,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}if(T.depthBuffer)fJ(T)}function RJ(T){let I=T.textures;for(let l=0,W0=I.length;l<W0;l++){let U0=I[l];if(k(U0)&&U0.mipmapsAutoUpdate===!0){let O0=B(T),V0=K.get(U0).__webglTexture;$.bindTexture(O0,V0),M(O0),$.unbindTexture()}}}let r0=[];function hJ(T){if(T.samples>0){if(t0(T)===!1){let{textures:I,width:l,height:W0}=T,U0=J.COLOR_BUFFER_BIT,O0=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,V0=K.get(T),i=I.length>1;if(i)for(let G0=0;G0<I.length;G0++)$.bindFramebuffer(J.FRAMEBUFFER,V0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,V0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,V0.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,V0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,V0.__webglFramebuffer);for(let G0=0;G0<I.length;G0++){if(T.resolveDepthBuffer){if(T.depthBuffer)U0|=J.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)U0|=J.STENCIL_BUFFER_BIT}if(i){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,V0.__webglColorRenderbuffer[G0]);let v=K.get(I[G0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,v,0)}if(J.blitFramebuffer(0,0,l,W0,0,0,l,W0,U0,J.NEAREST),X===!0){if(r0.length=0,r0.push(J.COLOR_ATTACHMENT0+G0),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)r0.push(O0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,r0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),i)for(let G0=0;G0<I.length;G0++){$.bindFramebuffer(J.FRAMEBUFFER,V0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.RENDERBUFFER,V0.__webglColorRenderbuffer[G0]);let v=K.get(I[G0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,V0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+G0,J.TEXTURE_2D,v,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,V0.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&X){let I=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[I])}}}function R0(T){return Math.min(Z.maxSamples,T.samples)}function t0(T){let I=K.get(T);return T.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function P0(T){let I=H.render.frame;if(N.get(T)!==I)N.set(T,I),T.update()}function n0(T,I){let{colorSpace:l,format:W0,type:U0}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return I;if(l!==j$&&l!==C8)if(FJ.getTransfer(l)===TJ){if(W0!==s9||U0!==P9)l0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else s0("WebGLTextures: Unsupported texture color space:",l);return I}function uJ(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)q.width=T.naturalWidth||T.width,q.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)q.width=T.displayWidth,q.height=T.displayHeight;else q.width=T.width,q.height=T.height;return q}this.allocateTextureUnit=a,this.resetTextureUnits=m,this.getTextureUnits=e,this.setTextureUnits=q0,this.setTexture2D=Z0,this.setTexture2DArray=K0,this.setTexture3D=X0,this.setTextureCube=J0,this.rebindTextures=SJ,this.setupRenderTarget=x,this.updateRenderTargetMipmap=RJ,this.updateMultisampleRenderTarget=hJ,this.setupDepthRenderbuffer=fJ,this.setupFrameBufferTexture=c0,this.useMultisampledRTT=t0,this.dispose=u}function I1(J,Q){function $(K,Z=C8){let U,H=FJ.getTransfer(Z);if(K===P9)return J.UNSIGNED_BYTE;if(K===aQ)return J.UNSIGNED_SHORT_4_4_4_4;if(K===rQ)return J.UNSIGNED_SHORT_5_5_5_1;if(K===OU)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===EU)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===YU)return J.BYTE;if(K===NU)return J.SHORT;if(K===j6)return J.UNSIGNED_SHORT;if(K===oQ)return J.INT;if(K===X8)return J.UNSIGNED_INT;if(K===n9)return J.FLOAT;if(K===v9)return J.HALF_FLOAT;if(K===GU)return J.ALPHA;if(K===DU)return J.RGB;if(K===s9)return J.RGBA;if(K===H6)return J.DEPTH_COMPONENT;if(K===q8)return J.DEPTH_STENCIL;if(K===VU)return J.RED;if(K===tQ)return J.RED_INTEGER;if(K===z8)return J.RG;if(K===eQ)return J.RG_INTEGER;if(K===J$)return J.RGBA_INTEGER;if(K===C7||K===P7||K===T7||K===S7)if(H===TJ)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(K===C7)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===P7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===T7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===S7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(K===C7)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===P7)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===T7)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===S7)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===Q$||K===$$||K===K$||K===Z$)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(K===Q$)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===$$)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===K$)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===Z$)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===U$||K===H$||K===W$||K===X$||K===q$||K===w7||K===F$)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(K===U$||K===H$)return H===TJ?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(K===W$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC;if(K===X$)return U.COMPRESSED_R11_EAC;if(K===q$)return U.COMPRESSED_SIGNED_R11_EAC;if(K===w7)return U.COMPRESSED_RG11_EAC;if(K===F$)return U.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===Y$||K===N$||K===O$||K===E$||K===G$||K===D$||K===V$||K===R$||K===M$||K===L$||K===k$||K===B$||K===A$||K===I$)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(K===Y$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===N$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===O$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===E$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===G$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===D$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===V$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===R$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===M$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===L$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===k$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===B$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===A$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===I$)return H===TJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===_$||K===z$||K===C$)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(K===_$)return H===TJ?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===z$)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===C$)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===P$||K===T$||K===j7||K===S$)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(K===P$)return U.COMPRESSED_RED_RGTC1_EXT;if(K===T$)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===j7)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===S$)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===_8)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var _1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`;class BH{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new d7(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new q9({vertexShader:_1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new b(new GJ(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class AH extends i9{constructor(J,Q){super();let $=this,K=null,Z=1,U=null,H="local-floor",W=1,X=null,q=null,N=null,Y=null,F=null,O=null,V=typeof XRWebGLBinding<"u",R=new BH,D={},G=Q.getContextAttributes(),L=null,k=null,M=[],B=[],_=new C0,E=null,A=null,C=new W9;C.viewport=new xJ;let j=new W9;j.viewport=new xJ;let P=[C,j],w=new OK,p=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let r=M[a];if(r===void 0)r=new f6,M[a]=r;return r.getTargetRaySpace()},this.getControllerGrip=function(a){let r=M[a];if(r===void 0)r=new f6,M[a]=r;return r.getGripSpace()},this.getHand=function(a){let r=M[a];if(r===void 0)r=new f6,M[a]=r;return r.getHandSpace()};function u(a){let r=B.indexOf(a.inputSource);if(r===-1)return;let Z0=M[r];if(Z0!==void 0)Z0.update(a.inputSource,a.frame,X||U),Z0.dispatchEvent({type:a.type,data:a.inputSource})}function s(){K.removeEventListener("select",u),K.removeEventListener("selectstart",u),K.removeEventListener("selectend",u),K.removeEventListener("squeeze",u),K.removeEventListener("squeezestart",u),K.removeEventListener("squeezeend",u),K.removeEventListener("end",s),K.removeEventListener("inputsourceschange",f);for(let a=0;a<M.length;a++){let r=B[a];if(r===null)continue;B[a]=null,M[a].disconnect(r)}p=null,S=null,R.reset();for(let a in D)delete D[a];if(J.setRenderTarget(L),F=null,Y=null,N=null,K=null,k=null,q0.stop(),$.isPresenting=!1,J.setPixelRatio(E),J.setSize(_.width,_.height,!1),A!==null){let a=A.camera;a.fov=A.fov,a.zoom=A.zoom,a.updateProjectionMatrix(),A=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){if(Z=a,$.isPresenting===!0)l0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){if(H=a,$.isPresenting===!0)l0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||U},this.setReferenceSpace=function(a){X=a},this.getBaseLayer=function(){return Y!==null?Y:F},this.getBinding=function(){if(N===null&&V)N=new XRWebGLBinding(K,Q);return N},this.getFrame=function(){return O},this.getSession=function(){return K},this.setSession=async function(a){if(K=a,K!==null){if(L=J.getRenderTarget(),K.addEventListener("select",u),K.addEventListener("selectstart",u),K.addEventListener("selectend",u),K.addEventListener("squeeze",u),K.addEventListener("squeezestart",u),K.addEventListener("squeezeend",u),K.addEventListener("end",s),K.addEventListener("inputsourceschange",f),G.xrCompatible!==!0)await Q.makeXRCompatible();if(E=J.getPixelRatio(),J.getSize(_),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Z0={antialias:G.antialias,alpha:!0,depth:G.depth,stencil:G.stencil,framebufferScaleFactor:Z};F=new XRWebGLLayer(K,Q,Z0),K.updateRenderState({baseLayer:F}),J.setPixelRatio(1),J.setSize(F.framebufferWidth,F.framebufferHeight,!1),k=new M9(F.framebufferWidth,F.framebufferHeight,{format:s9,type:P9,colorSpace:J.outputColorSpace,stencilBuffer:G.stencil,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}else{let Z0=null,K0=null,X0=null;if(G.depth)X0=G.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,Z0=G.stencil?q8:H6,K0=G.stencil?_8:X8;let J0={colorFormat:Q.RGBA8,depthFormat:X0,scaleFactor:Z};N=this.getBinding(),Y=N.createProjectionLayer(J0),K.updateRenderState({layers:[Y]}),J.setPixelRatio(1),J.setSize(Y.textureWidth,Y.textureHeight,!1),k=new M9(Y.textureWidth,Y.textureHeight,{format:s9,type:P9,depthTexture:new Y8(Y.textureWidth,Y.textureHeight,K0,void 0,void 0,void 0,void 0,void 0,void 0,Z0),stencilBuffer:G.stencil,colorSpace:J.outputColorSpace,samples:G.antialias?4:0,resolveDepthBuffer:Y.ignoreDepthValues===!1,resolveStencilBuffer:Y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:Y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:Y.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(W),X=null,U=await K.requestReferenceSpace(H),q0.setContext(K),q0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function f(a){for(let r=0;r<a.removed.length;r++){let Z0=a.removed[r],K0=B.indexOf(Z0);if(K0>=0)B[K0]=null,M[K0].disconnect(Z0)}for(let r=0;r<a.added.length;r++){let Z0=a.added[r],K0=B.indexOf(Z0);if(K0===-1){for(let J0=0;J0<M.length;J0++)if(J0>=B.length){B.push(Z0),K0=J0;break}else if(B[J0]===null){B[J0]=Z0,K0=J0;break}if(K0===-1)break}let X0=M[K0];if(X0)X0.connect(Z0)}}function d(a,r){if(r===null)a.matrixWorld.copy(a.matrix);else a.matrixWorld.multiplyMatrices(r.matrixWorld,a.matrix);a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if(K===null)return;let{near:r,far:Z0}=a;if(R.texture!==null){if(R.depthNear>0)r=R.depthNear;if(R.depthFar>0)Z0=R.depthFar}if(w.near=j.near=C.near=r,w.far=j.far=C.far=Z0,p!==w.near||S!==w.far)K.updateRenderState({depthNear:w.near,depthFar:w.far}),p=w.near,S=w.far;w.layers.mask=a.layers.mask|6,C.layers.mask=w.layers.mask&-5,j.layers.mask=w.layers.mask&-3;let K0=a.parent,X0=w.cameras;d(w,K0);for(let J0=0;J0<X0.length;J0++)d(X0[J0],K0);if(w.projectionMatrix.copy(C.projectionMatrix),w.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&a.isPerspectiveCamera)A={camera:a,fov:a.fov,zoom:a.zoom};g(a,w,K0)};function g(a,r,Z0){if(Z0===null)a.matrix.copy(r.matrixWorld);else a.matrix.copy(Z0.matrixWorld),a.matrix.invert(),a.matrix.multiply(r.matrixWorld);if(a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy(r.projectionMatrix),a.projectionMatrixInverse.copy(r.projectionMatrixInverse),a.isPerspectiveCamera)a.fov=A7*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1}this.getCamera=function(){return w},this.getFoveation=function(){if(Y===null&&F===null)return;return W},this.setFoveation=function(a){if(W=a,Y!==null)Y.fixedFoveation=a;if(F!==null&&F.fixedFoveation!==void 0)F.fixedFoveation=a},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(w)},this.getCameraTexture=function(a){return D[a]};let m=null;function e(a,r){if(q=r.getViewerPose(X||U),O=r,q!==null){let Z0=q.views;if(F!==null)J.setRenderTargetFramebuffer(k,F.framebuffer),J.setRenderTarget(k);let K0=!1;if(Z0.length!==w.cameras.length)w.cameras.length=0,K0=!0;for(let D0=0;D0<Z0.length;D0++){let k0=Z0[D0],h0=null;if(F!==null)h0=F.getViewport(k0);else{let o0=N.getViewSubImage(Y,k0);if(h0=o0.viewport,D0===0)J.setRenderTargetTextures(k,o0.colorTexture,o0.depthStencilTexture),J.setRenderTarget(k)}let g0=P[D0];if(g0===void 0)g0=new W9,g0.layers.enable(D0),g0.viewport=new xJ,P[D0]=g0;if(g0.matrix.fromArray(k0.transform.matrix),g0.matrix.decompose(g0.position,g0.quaternion,g0.scale),g0.projectionMatrix.fromArray(k0.projectionMatrix),g0.projectionMatrixInverse.copy(g0.projectionMatrix).invert(),g0.viewport.set(h0.x,h0.y,h0.width,h0.height),D0===0)w.matrix.copy(g0.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale);if(K0===!0)w.cameras.push(g0)}let X0=K.enabledFeatures;if(X0&&X0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&V){N=$.getBinding();let D0=N.getDepthInformation(Z0[0]);if(D0&&D0.isValid&&D0.texture)R.init(D0,K.renderState)}if(X0&&X0.includes("camera-access")&&V){J.state.unbindTexture(),N=$.getBinding();for(let D0=0;D0<Z0.length;D0++){let k0=Z0[D0].camera;if(k0){let h0=D[k0];if(!h0)h0=new d7,D[k0]=h0;let g0=N.getCameraImage(k0);h0.sourceTexture=g0}}}}for(let Z0=0;Z0<M.length;Z0++){let K0=B[Z0],X0=M[Z0];if(K0!==null&&X0!==void 0)X0.update(K0,r,X||U)}if(m)m(a,r);if(r.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:r});O=null}let q0=new WH;q0.setAnimationLoop(e),this.setAnimationLoop=function(a){m=a},this.dispose=function(){}}}var C1=new NJ,IH=new a0;IH.set(-1,0,0,0,1,0,0,0,1);function P1(J,Q){function $(D,G){if(D.matrixAutoUpdate===!0)D.updateMatrix();G.value.copy(D.matrix)}function K(D,G){if(G.color.getRGB(D.fogColor.value,e$(J)),G.isFog)D.fogNear.value=G.near,D.fogFar.value=G.far;else if(G.isFogExp2)D.fogDensity.value=G.density}function Z(D,G,L,k,M){if(G.isNodeMaterial)G.uniformsNeedUpdate=!1;else if(G.isMeshBasicMaterial)U(D,G);else if(G.isMeshLambertMaterial){if(U(D,G),G.envMap)D.envMapIntensity.value=G.envMapIntensity}else if(G.isMeshToonMaterial)U(D,G),Y(D,G);else if(G.isMeshPhongMaterial){if(U(D,G),N(D,G),G.envMap)D.envMapIntensity.value=G.envMapIntensity}else if(G.isMeshStandardMaterial){if(U(D,G),F(D,G),G.isMeshPhysicalMaterial)O(D,G,M)}else if(G.isMeshMatcapMaterial)U(D,G),V(D,G);else if(G.isMeshDepthMaterial)U(D,G);else if(G.isMeshDistanceMaterial)U(D,G),R(D,G);else if(G.isMeshNormalMaterial)U(D,G);else if(G.isLineBasicMaterial){if(H(D,G),G.isLineDashedMaterial)W(D,G)}else if(G.isPointsMaterial)X(D,G,L,k);else if(G.isSpriteMaterial)q(D,G);else if(G.isShadowMaterial)D.color.value.copy(G.color),D.opacity.value=G.opacity;else if(G.isShaderMaterial)G.uniformsNeedUpdate=!1}function U(D,G){if(D.opacity.value=G.opacity,G.color)D.diffuse.value.copy(G.color);if(G.emissive)D.emissive.value.copy(G.emissive).multiplyScalar(G.emissiveIntensity);if(G.map)D.map.value=G.map,$(G.map,D.mapTransform);if(G.alphaMap)D.alphaMap.value=G.alphaMap,$(G.alphaMap,D.alphaMapTransform);if(G.bumpMap){if(D.bumpMap.value=G.bumpMap,$(G.bumpMap,D.bumpMapTransform),D.bumpScale.value=G.bumpScale,G.side===K9)D.bumpScale.value*=-1}if(G.normalMap){if(D.normalMap.value=G.normalMap,$(G.normalMap,D.normalMapTransform),D.normalScale.value.copy(G.normalScale),G.side===K9)D.normalScale.value.negate()}if(G.displacementMap)D.displacementMap.value=G.displacementMap,$(G.displacementMap,D.displacementMapTransform),D.displacementScale.value=G.displacementScale,D.displacementBias.value=G.displacementBias;if(G.emissiveMap)D.emissiveMap.value=G.emissiveMap,$(G.emissiveMap,D.emissiveMapTransform);if(G.specularMap)D.specularMap.value=G.specularMap,$(G.specularMap,D.specularMapTransform);if(G.alphaTest>0)D.alphaTest.value=G.alphaTest;let L=Q.get(G),k=L.envMap,M=L.envMapRotation;if(k){if(D.envMap.value=k,D.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(M)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(IH);D.reflectivity.value=G.reflectivity,D.ior.value=G.ior,D.refractionRatio.value=G.refractionRatio}if(G.lightMap)D.lightMap.value=G.lightMap,D.lightMapIntensity.value=G.lightMapIntensity,$(G.lightMap,D.lightMapTransform);if(G.aoMap)D.aoMap.value=G.aoMap,D.aoMapIntensity.value=G.aoMapIntensity,$(G.aoMap,D.aoMapTransform)}function H(D,G){if(D.diffuse.value.copy(G.color),D.opacity.value=G.opacity,G.map)D.map.value=G.map,$(G.map,D.mapTransform)}function W(D,G){D.dashSize.value=G.dashSize,D.totalSize.value=G.dashSize+G.gapSize,D.scale.value=G.scale}function X(D,G,L,k){if(D.diffuse.value.copy(G.color),D.opacity.value=G.opacity,D.size.value=G.size*L,D.scale.value=k*0.5,G.map)D.map.value=G.map,$(G.map,D.uvTransform);if(G.alphaMap)D.alphaMap.value=G.alphaMap,$(G.alphaMap,D.alphaMapTransform);if(G.alphaTest>0)D.alphaTest.value=G.alphaTest}function q(D,G){if(D.diffuse.value.copy(G.color),D.opacity.value=G.opacity,D.rotation.value=G.rotation,G.map)D.map.value=G.map,$(G.map,D.mapTransform);if(G.alphaMap)D.alphaMap.value=G.alphaMap,$(G.alphaMap,D.alphaMapTransform);if(G.alphaTest>0)D.alphaTest.value=G.alphaTest}function N(D,G){D.specular.value.copy(G.specular),D.shininess.value=Math.max(G.shininess,0.0001)}function Y(D,G){if(G.gradientMap)D.gradientMap.value=G.gradientMap}function F(D,G){if(D.metalness.value=G.metalness,G.metalnessMap)D.metalnessMap.value=G.metalnessMap,$(G.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=G.roughness,G.roughnessMap)D.roughnessMap.value=G.roughnessMap,$(G.roughnessMap,D.roughnessMapTransform);if(G.envMap)D.envMapIntensity.value=G.envMapIntensity}function O(D,G,L){if(D.ior.value=G.ior,G.diffuseRoughness>0){if(D.diffuseRoughness.value=G.diffuseRoughness,G.diffuseRoughnessMap)D.diffuseRoughnessMap.value=G.diffuseRoughnessMap,$(G.diffuseRoughnessMap,D.diffuseRoughnessMapTransform)}if(G.sheen>0){if(D.sheenColor.value.copy(G.sheenColor).multiplyScalar(G.sheen),D.sheenRoughness.value=G.sheenRoughness,G.sheenColorMap)D.sheenColorMap.value=G.sheenColorMap,$(G.sheenColorMap,D.sheenColorMapTransform);if(G.sheenRoughnessMap)D.sheenRoughnessMap.value=G.sheenRoughnessMap,$(G.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(G.clearcoat>0){if(D.clearcoat.value=G.clearcoat,D.clearcoatRoughness.value=G.clearcoatRoughness,G.clearcoatMap)D.clearcoatMap.value=G.clearcoatMap,$(G.clearcoatMap,D.clearcoatMapTransform);if(G.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=G.clearcoatRoughnessMap,$(G.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(G.clearcoatNormalMap){if(D.clearcoatNormalMap.value=G.clearcoatNormalMap,$(G.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(G.clearcoatNormalScale),G.side===K9)D.clearcoatNormalScale.value.negate()}}if(G.dispersion>0)D.dispersion.value=G.dispersion;if(G.retroreflectivity>0)D.retroreflectivity.value=G.retroreflectivity;if(G.iridescence>0){if(D.iridescence.value=G.iridescence,D.iridescenceIOR.value=G.iridescenceIOR,D.iridescenceThicknessMinimum.value=G.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=G.iridescenceThicknessMaximum,G.iridescenceMap)D.iridescenceMap.value=G.iridescenceMap,$(G.iridescenceMap,D.iridescenceMapTransform);if(G.iridescenceThicknessMap)D.iridescenceThicknessMap.value=G.iridescenceThicknessMap,$(G.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(G.transmission>0){if(D.transmission.value=G.transmission,D.transmissionSamplerMap.value=L.texture,D.transmissionSamplerSize.value.set(L.width,L.height),G.transmissionMap)D.transmissionMap.value=G.transmissionMap,$(G.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=G.thickness,G.thicknessMap)D.thicknessMap.value=G.thicknessMap,$(G.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=G.attenuationDistance,D.attenuationColor.value.copy(G.attenuationColor)}if(G.anisotropy>0){if(D.anisotropyVector.value.set(G.anisotropy*Math.cos(G.anisotropyRotation),G.anisotropy*Math.sin(G.anisotropyRotation)),G.anisotropyMap)D.anisotropyMap.value=G.anisotropyMap,$(G.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=G.specularIntensity,D.specularColor.value.copy(G.specularColor),G.specularColorMap)D.specularColorMap.value=G.specularColorMap,$(G.specularColorMap,D.specularColorMapTransform);if(G.specularIntensityMap)D.specularIntensityMap.value=G.specularIntensityMap,$(G.specularIntensityMap,D.specularIntensityMapTransform)}function V(D,G){if(G.matcap)D.matcap.value=G.matcap}function R(D,G){let L=Q.get(G).light;D.referencePosition.value.setFromMatrixPosition(L.matrixWorld),D.nearDistance.value=L.shadow.camera.near,D.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function T1(J,Q,$,K){let Z={},U={};function H(L,k){let M=k.program;K.uniformBlockBinding(L,M,Z[L.id])}function W(L,k){let M=Z[L.id];if(M===void 0)V(L),M=X(L),Z[L.id]=M,L.addEventListener("dispose",D);let B=k.program;K.updateUBOMapping(L,B);let _=Q.render.frame;if(U[L.id]!==_)q(L),U[L.id]=_}function X(L){let k=J.createBuffer(),M=L.__size,B=L.usage;return J.bindBuffer(J.UNIFORM_BUFFER,k),J.bufferData(J.UNIFORM_BUFFER,M,B),J.bindBuffer(J.UNIFORM_BUFFER,null),k}function q(L){let k=Z[L.id],M=L.uniforms,B=L.__cache;J.bindBuffer(J.UNIFORM_BUFFER,k);for(let _=0,E=M.length;_<E;_++){let A=M[_];if(Array.isArray(A))for(let C=0,j=A.length;C<j;C++)N(A[C],_,C,B);else N(A,_,0,B)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(L,k,M,B){if(F(L,k,M,B)===!0){let{__offset:_,value:E}=L;if(Array.isArray(E)){let A=0;for(let C=0;C<E.length;C++){let j=E[C],P=R(j,!0);Y(j,L.__data,A),A+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else Y(E,L.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,_,L.__data)}}function Y(L,k,M){if(typeof L==="number"||typeof L==="boolean")k[M]=L;else if(L.isMatrix3)k[M]=L.elements[0],k[M+1]=L.elements[1],k[M+2]=L.elements[2],k[M+3]=0,k[M+4]=L.elements[3],k[M+5]=L.elements[4],k[M+6]=L.elements[5],k[M+7]=0,k[M+8]=L.elements[6],k[M+9]=L.elements[7],k[M+10]=L.elements[8],k[M+11]=0;else if(ArrayBuffer.isView(L))k.set(L.subarray(0,k.length-M),M);else L.toArray(k,M)}function F(L,k,M,B){let _=L.value,E=k+"_"+M;if(Array.isArray(_)){if(B[E]===void 0)B[E]=[];let A=B[E],C=!1;for(let j=0;j<_.length;j++)if(O(_[j],A,j)===!0)C=!0;return C}return O(_,B,E)}function O(L,k,M){if(k[M]===void 0){if(typeof L==="number"||typeof L==="boolean")k[M]=L;else if(ArrayBuffer.isView(L))k[M]=L.slice();else k[M]=L.clone();return!0}else{let B=k[M];if(typeof L==="number"||typeof L==="boolean"){if(B!==L)return k[M]=L,!0}else if(ArrayBuffer.isView(L))return!0;else if(B.equals(L)===!1)return B.copy(L),!0}return!1}function V(L){let k=L.uniforms,M=0,B=16;for(let E=0,A=k.length;E<A;E++){let C=Array.isArray(k[E])?k[E]:[k[E]];for(let j=0,P=C.length;j<P;j++){let w=C[j],p=Array.isArray(w.value)?w.value:[w.value],S=Array.isArray(k[E])||Array.isArray(w.value),u=M;for(let f=0,d=p.length;f<d;f++){let g=p[f],m=R(g,S),e=M%B,q0=e%m.boundary,a=e+q0;if(M+=q0,a!==0&&B-a<m.storage)M+=B-a;if(f===0)u=M;M+=m.storage}let s=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new s((M-u)/Float32Array.BYTES_PER_ELEMENT),w.__offset=u}}let _=M%B;if(_>0)M+=B-_;return L.__size=M,L.__cache={},this}function R(L,k){let M={boundary:0,storage:0};if(typeof L==="number"||typeof L==="boolean")M.boundary=4,M.storage=4;else if(L.isVector2)M.boundary=8,M.storage=8;else if(L.isVector3||L.isColor)M.boundary=16,M.storage=12;else if(L.isVector4)M.boundary=16,M.storage=16;else if(L.isMatrix3)M.boundary=16,M.storage=48;else if(L.isMatrix4)M.boundary=16,M.storage=64;else if(L.isTexture)l0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(L))M.boundary=16,M.storage=L.byteLength;else l0("WebGLRenderer: Unsupported uniform value type.",L);if(k===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function D(L){let k=L.target;k.removeEventListener("dispose",D),J.deleteBuffer(Z[k.id]),delete Z[k.id],delete U[k.id]}function G(){for(let L in Z)J.deleteBuffer(Z[L]);Z={},U={}}return{bind:H,update:W,dispose:G}}var S1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f9=null;function w1(){if(f9===null)f9=new g7(S1,16,16,z8,v9),f9.name="DFG_LUT",f9.minFilter=R9,f9.magFilter=R9,f9.wrapS=I8,f9.wrapT=I8,f9.generateMipmaps=!1,f9.needsUpdate=!0;return f9}class LK{constructor(J={}){let{canvas:Q=IU(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:U=!1,antialias:H=!1,premultipliedAlpha:W=!0,preserveDrawingBuffer:X=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:Y=!1,outputBufferType:F=P9}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=U;let V=F,R=new Set([J$,eQ,tQ]),D=new Set([P9,X8,j6,_8,aQ,rQ]),G=new Uint32Array(4),L=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[]},M=null,B=null,_=[],E=[],A=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=j9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,j=!1,P=null,w=null,p=null,S=null;this._outputColorSpace=AJ;let u=0,s=0,f=null,d=-1,g=null,m=new xJ,e=new xJ,q0=null,a=new B0(0),r=0,Z0=Q.width,K0=Q.height,X0=1,J0=null,H0=null,D0=new xJ(0,0,Z0,K0),k0=new xJ(0,0,Z0,K0),h0=!1,g0=new L8,o0=new p7,d0=!1,ZJ=!1,DJ=new NJ,c0=new y,OJ=new xJ,CJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fJ=!1;function SJ(){return f===null?X0:1}let x=$;function RJ(z,h){return Q.getContext(z,h)}let r0,hJ,R0,t0,P0,n0,uJ,T,I,l,W0,U0,O0,V0,i,Q0,G0,v,$0,t,F0,E0,Y0;try{let z={alpha:!0,depth:K,stencil:Z,antialias:H,premultipliedAlpha:W,preserveDrawingBuffer:X,powerPreference:q,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${TZ}`);if(Q.addEventListener("webglcontextlost",I0,!1),Q.addEventListener("webglcontextrestored",m0,!1),Q.addEventListener("webglcontextcreationerror",$J,!1),x===null){if(x=RJ("webgl2",z),x===null)if(RJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}b0()}catch(z){throw Q.removeEventListener("webglcontextlost",I0,!1),Q.removeEventListener("webglcontextrestored",m0,!1),Q.removeEventListener("webglcontextcreationerror",$J,!1),s0("WebGLRenderer: "+z.message),z}function b0(){if(r0=new uq(x),r0.init(),F0=new I1(x,r0),hJ=new wq(x,r0,J,F0),R0=new B1(x,r0),hJ.reversedDepthBuffer&&Y)R0.buffers.depth.setReversed(!0);w=x.createFramebuffer(),p=x.createFramebuffer(),S=x.createFramebuffer(),t0=new cq(x),P0=new X1,n0=new A1(x,r0,R0,P0,hJ,F0,t0),uJ=new mq(C),T=new sW(x),E0=new Tq(x,T),I=new dq(x,T,t0,E0),l=new sq(x,I,T,E0,t0),v=new nq(x,hJ,n0),i=new jq(P0),W0=new W1(C,uJ,r0,hJ,E0,i),U0=new P1(C,P0),O0=new F1,V0=new D1(r0),G0=new Pq(C,uJ,R0,l,O,W),Q0=new k1(C,l,hJ),Y0=new T1(x,t0,hJ,R0),$0=new Sq(x,r0,t0),t=new lq(x,r0,t0),t0.programs=W0.programs,C.capabilities=hJ,C.extensions=r0,C.properties=P0,C.renderLists=O0,C.shadowMap=Q0,C.state=R0,C.info=t0}if(V!==P9)A=new oq(V,Q.width,Q.height,H,K,Z);let v0=new AH(C,x);this.xr=v0,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let z=r0.get("WEBGL_lose_context");if(z)z.loseContext()},this.forceContextRestore=function(){let z=r0.get("WEBGL_lose_context");if(z)z.restoreContext()},this.getPixelRatio=function(){return X0},this.setPixelRatio=function(z){if(z===void 0)return;X0=z,this.setSize(Z0,K0,!1)},this.getSize=function(z){return z.set(Z0,K0)},this.setSize=function(z,h,o=!0){if(v0.isPresenting){l0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Z0=z,K0=h,Q.width=Math.floor(z*X0),Q.height=Math.floor(h*X0),o===!0)Q.style.width=z+"px",Q.style.height=h+"px";if(A!==null)A.setSize(Q.width,Q.height);this.setViewport(0,0,z,h)},this.getDrawingBufferSize=function(z){return z.set(Z0*X0,K0*X0).floor()},this.setDrawingBufferSize=function(z,h,o){Z0=z,K0=h,X0=o,Q.width=Math.floor(z*o),Q.height=Math.floor(h*o),this.setViewport(0,0,z,h)},this.setEffects=function(z){if(V===P9){s0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let h=0;h<z.length;h++)if(z[h].isOutputPass===!0){l0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(m)},this.getViewport=function(z){return z.copy(D0)},this.setViewport=function(z,h,o,c){if(z.isVector4)D0.set(z.x,z.y,z.z,z.w);else D0.set(z,h,o,c);R0.viewport(m.copy(D0).multiplyScalar(SJ()).round())},this.getScissor=function(z){return z.copy(k0)},this.setScissor=function(z,h,o,c){if(z.isVector4)k0.set(z.x,z.y,z.z,z.w);else k0.set(z,h,o,c);R0.scissor(e.copy(k0).multiplyScalar(SJ()).round())},this.getScissorTest=function(){return h0},this.setScissorTest=function(z){R0.setScissorTest(h0=z)},this.setOpaqueSort=function(z){J0=z},this.setTransparentSort=function(z){H0=z},this.getClearColor=function(z){return z.copy(G0.getClearColor())},this.setClearColor=function(){G0.setClearColor(...arguments)},this.getClearAlpha=function(){return G0.getClearAlpha()},this.setClearAlpha=function(){G0.setClearAlpha(...arguments)},this.clear=function(z=!0,h=!0,o=!0){let c=0;if(z){let n=!1;if(f!==null){let L0=f.texture.format;n=R.has(L0)}if(n){let L0=f.texture.type,T0=D.has(L0),M0=G0.getClearColor(),z0=G0.getClearAlpha(),y0=M0.r,e0=M0.g,XJ=M0.b;if(T0)G[0]=y0,G[1]=e0,G[2]=XJ,G[3]=z0,x.clearBufferuiv(x.COLOR,0,G);else L[0]=y0,L[1]=e0,L[2]=XJ,L[3]=z0,x.clearBufferiv(x.COLOR,0,L)}else c|=x.COLOR_BUFFER_BIT}if(h)c|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(o)c|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(c!==0)x.clear(c)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),P=z},this.dispose=function(){Q.removeEventListener("webglcontextlost",I0,!1),Q.removeEventListener("webglcontextrestored",m0,!1),Q.removeEventListener("webglcontextcreationerror",$J,!1),G0.dispose(),O0.dispose(),V0.dispose(),n0.dispose(),P0.dispose(),uJ.dispose(),l.dispose(),I.dispose(),E0.dispose(),Y0.dispose(),W0.dispose(),v0.dispose(),v0.removeEventListener("sessionstart",xK),v0.removeEventListener("sessionend",gK),O8.stop()};function I0(z){z.preventDefault(),z6("WebGLRenderer: Context Lost."),j=!0}function m0(){z6("WebGLRenderer: Context Restored."),j=!1;let z=t0.autoReset,h=Q0.enabled,o=Q0.autoUpdate,c=Q0.needsUpdate,n=Q0.type;b0(),t0.autoReset=z,Q0.enabled=h,Q0.autoUpdate=o,Q0.needsUpdate=c,Q0.type=n}function $J(z){s0("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function _0(z){let h=z.target;h.removeEventListener("dispose",_0),_J(h)}function _J(z){nJ(z),P0.remove(z)}function nJ(z){let h=P0.get(z).programs;if(h!==void 0){if(h.forEach(function(o){W0.releaseProgram(o)}),z.isShaderMaterial)W0.releaseShaderCache(z)}}this.renderBufferDirect=function(z,h,o,c,n,L0){if(h===null)h=CJ;let T0=n.isMesh&&n.matrixWorld.determinantAffine()<0,M0=JW(z,h,o,c,n);R0.setMaterial(c,T0);let z0=o.index,y0=1;if(c.wireframe===!0){if(z0=I.getWireframeAttribute(o),z0===void 0)return;y0=2}let e0=o.drawRange,XJ=o.attributes.position,S0=e0.start*y0,qJ=(e0.start+e0.count)*y0;if(L0!==null)S0=Math.max(S0,L0.start*y0),qJ=Math.min(qJ,(L0.start+L0.count)*y0);if(z0!==null)S0=Math.max(S0,0),qJ=Math.min(qJ,z0.count);else if(XJ!==void 0&&XJ!==null)S0=Math.max(S0,0),qJ=Math.min(qJ,XJ.count);let gJ=qJ-S0;if(gJ<0||gJ===1/0)return;E0.setup(n,c,M0,o,z0);let wJ,PJ=$0;if(z0!==null)wJ=T.get(z0),PJ=t,PJ.setIndex(wJ);if(n.isMesh)if(c.wireframe===!0)R0.setLineWidth(c.wireframeLinewidth*SJ()),PJ.setMode(x.LINES);else PJ.setMode(x.TRIANGLES);else if(n.isLine){let eJ=c.linewidth;if(eJ===void 0)eJ=1;if(R0.setLineWidth(eJ*SJ()),n.isLineSegments)PJ.setMode(x.LINES);else if(n.isLineLoop)PJ.setMode(x.LINE_LOOP);else PJ.setMode(x.LINE_STRIP)}else if(n.isPoints)PJ.setMode(x.POINTS);else if(n.isSprite)PJ.setMode(x.TRIANGLES);if(n.isBatchedMesh)if(!r0.get("WEBGL_multi_draw")){let{_multiDrawStarts:eJ,_multiDrawCounts:w0,_multiDrawCount:U9}=n,VJ=z0?T.get(z0).bytesPerElement:1,E8=P0.get(c).currentProgram.getUniforms();for(let J9=0;J9<U9;J9++)E8.setValue(x,"_gl_DrawID",J9),PJ.render(eJ[J9]/VJ,w0[J9])}else PJ.renderMultiDraw(n._multiDrawStarts,n._multiDrawCounts,n._multiDrawCount);else if(n.isInstancedMesh)PJ.renderInstances(S0,gJ,n.count);else if(o.isInstancedBufferGeometry){let eJ=o._maxInstanceCount!==void 0?o._maxInstanceCount:1/0,w0=Math.min(o.instanceCount,eJ);PJ.renderInstances(S0,gJ,w0)}else PJ.render(S0,gJ)};function x9(z,h,o,c){if(P!==null&&z.isNodeMaterial)P.setObject(c,z);if(d0===!0)i.setState(z,o,!1);if(z.transparent===!0&&z.side===zJ&&z.forceSinglePass===!1)z.side=K9,z.needsUpdate=!0,N6(z,h,c),z.side=U8,z.needsUpdate=!0,N6(z,h,c),z.side=zJ;else N6(z,h,c)}this.compile=function(z,h,o=null){if(o===null)o=z;if(P!==null)P.renderStart(z,h,o);if(B=V0.get(o),B.init(h),E.push(B),o.traverseVisible(function(n){if(n.isLight&&n.layers.test(h.layers)){if(B.pushLight(n),n.castShadow)B.pushShadow(n)}}),z!==o)z.traverseVisible(function(n){if(n.isLight&&n.layers.test(h.layers)){if(B.pushLight(n),n.castShadow)B.pushShadow(n)}});if(B.setupLights(),P!==null)P.updateLights(B.state.lightsArray);if(ZJ=this.localClippingEnabled,d0=i.init(this.clippingPlanes,ZJ),d0===!0)i.setGlobalState(this.clippingPlanes,h);if(P!==null)Q0.render(B.state.shadowsArray,o,h);let c=new Set;if(z.traverse(function(n){if(!(n.isMesh||n.isPoints||n.isLine||n.isSprite))return;let L0=n.material;if(L0)if(Array.isArray(L0))for(let T0=0;T0<L0.length;T0++){let M0=L0[T0];x9(M0,o,h,n),c.add(M0)}else x9(L0,o,h,n),c.add(L0)}),B=E.pop(),P!==null)P.renderEnd();return c},this.compileAsync=function(z,h,o=null){let c=this.compile(z,h,o);return new Promise((n)=>{function L0(){if(c.forEach(function(T0){let z0=P0.get(T0).currentProgram;if(z0===void 0||z0.isReady())c.delete(T0)}),c.size===0){n(z);return}setTimeout(L0,10)}if(r0.get("KHR_parallel_shader_compile")!==null)L0();else setTimeout(L0,10)})};let FQ=null;function tH(z){if(FQ)FQ(z)}function xK(){O8.stop()}function gK(){O8.start()}let O8=new WH;if(O8.setAnimationLoop(tH),typeof self<"u")O8.setContext(self);this.setAnimationLoop=function(z){FQ=z,v0.setAnimationLoop(z),z===null?O8.stop():O8.start()},v0.addEventListener("sessionstart",xK),v0.addEventListener("sessionend",gK),this.render=function(z,h){if(h!==void 0&&h.isCamera!==!0){s0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(P!==null)P.renderStart(z,h);let o=v0.enabled===!0&&v0.isPresenting===!0,c=A!==null&&(f===null||o)&&A.begin(C,f);if(z.matrixWorldAutoUpdate===!0)z.updateMatrixWorld();if(h.parent===null&&h.matrixWorldAutoUpdate===!0)h.updateMatrixWorld();if(v0.enabled===!0&&v0.isPresenting===!0&&(A===null||A.isCompositing()===!1)){if(v0.cameraAutoUpdate===!0)v0.updateCamera(h);h=v0.getCamera()}if(z.isScene===!0)z.onBeforeRender(C,z,h,f);if(B=V0.get(z,E.length),B.init(h),B.state.textureUnits=n0.getTextureUnits(),E.push(B),DJ.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),h.isArrayCamera)o0.setFromArrayCamera(h);else g0.setFromProjectionMatrix(DJ,x$,h.reversedDepth);if(ZJ=this.localClippingEnabled,d0=i.init(this.clippingPlanes,ZJ),M=O0.get(z,_.length),M.init(),_.push(M),this.info.render.frame++,v0.enabled===!0&&v0.isPresenting===!0){let T0=C.xr.getDepthSensingMesh();if(T0!==null)YQ(T0,h,-1/0,C.sortObjects)}if(YQ(z,h,0,C.sortObjects),M.finish(),P!==null)P.updateLights(B.state.lightsArray);if(C.sortObjects===!0)M.sort(J0,H0);if(fJ=v0.enabled===!1||v0.isPresenting===!1||v0.hasDepthSensing()===!1,fJ)G0.addToRenderList(M,z);if(this.info.autoReset===!0)this.info.reset();if(d0===!0)i.beginShadows();let n=B.state.shadowsArray;if(Q0.render(n,z,h),d0===!0)i.endShadows();if((c&&A.hasRenderPass())===!1){let{opaque:T0,transmissive:M0}=M;if(B.setupLights(),h.isArrayCamera){let z0=h.cameras;if(M0.length>0)for(let y0=0,e0=z0.length;y0<e0;y0++){let XJ=z0[y0];mK(T0,M0,z,XJ)}if(fJ)G0.render(z);for(let y0=0,e0=z0.length;y0<e0;y0++){let XJ=z0[y0];pK(M,z,XJ,XJ.viewport)}}else{if(M0.length>0)mK(T0,M0,z,h);if(fJ)G0.render(z);pK(M,z,h)}}if(f!==null&&s===0)n0.updateMultisampleRenderTarget(f),n0.updateRenderTargetMipmap(f);if(c)A.end(C);if(z.isScene===!0)z.onAfterRender(C,z,h);if(E0.resetDefaultState(),d=-1,g=null,E.pop(),E.length>0){if(B=E[E.length-1],n0.setTextureUnits(B.state.textureUnits),d0===!0)i.setGlobalState(C.clippingPlanes,B.state.camera)}else B=null;if(_.pop(),_.length>0)M=_[_.length-1];else M=null;if(P!==null)P.renderEnd()};function YQ(z,h,o,c){if(z.visible===!1)return;if(z.layers.test(h.layers)){if(z.isGroup)o=z.renderOrder;else if(z.isLOD){if(z.autoUpdate===!0)z.update(h)}else if(z.isLight){if(B.pushLight(z),z.castShadow)B.pushShadow(z)}else if(z.isSprite){let T0=h.isArrayCamera?o0:g0;if(!z.frustumCulled||z.intersectsFrustum(T0)){if(c)OJ.setFromMatrixPosition(z.matrixWorld).applyMatrix4(DJ);let M0=l.update(z),z0=z.material;if(z0.visible)M.push(z,M0,z0,o,OJ.z,null,h)}}else if(z.isMesh||z.isLine||z.isPoints){let T0=h.isArrayCamera?o0:g0;if(!z.frustumCulled||z.intersectsFrustum(T0)){let M0=l.update(z),z0=z.material;if(c){if(z.boundingSphere!==void 0){if(z.boundingSphere===null)z.computeBoundingSphere();OJ.copy(z.boundingSphere.center)}else{if(M0.boundingSphere===null)M0.computeBoundingSphere();OJ.copy(M0.boundingSphere.center)}OJ.applyMatrix4(z.matrixWorld).applyMatrix4(DJ)}if(Array.isArray(z0)){let y0=M0.groups;for(let e0=0,XJ=y0.length;e0<XJ;e0++){let S0=y0[e0],qJ=z0[S0.materialIndex];if(qJ&&qJ.visible)M.push(z,M0,qJ,o,OJ.z,S0,h)}}else if(z0.visible)M.push(z,M0,z0,o,OJ.z,null,h)}}}let L0=z.children;for(let T0=0,M0=L0.length;T0<M0;T0++)YQ(L0[T0],h,o,c)}function pK(z,h,o,c){let{opaque:n,transmissive:L0,transparent:T0}=z;if(B.setupLightsView(o),d0===!0)i.setGlobalState(C.clippingPlanes,o);if(c)R0.viewport(m.copy(c));if(n.length>0)o6(n,h,o);if(L0.length>0)o6(L0,h,o);if(T0.length>0)o6(T0,h,o);R0.buffers.depth.setTest(!0),R0.buffers.depth.setMask(!0),R0.buffers.color.setMask(!0),R0.setPolygonOffset(!1)}function mK(z,h,o,c){if((o.isScene===!0?o.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[c.id]===void 0){let S0=r0.has("EXT_color_buffer_half_float")||r0.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[c.id]=new M9(1,1,{generateMipmaps:!0,type:S0?v9:P9,minFilter:W8,samples:Math.max(4,hJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:FJ.workingColorSpace})}let L0=B.state.transmissionRenderTarget[c.id],T0=c.viewport||m;L0.setSize(T0.z*C.transmissionResolutionScale,T0.w*C.transmissionResolutionScale);let M0=C.getRenderTarget(),z0=C.getActiveCubeFace(),y0=C.getActiveMipmapLevel();if(C.setRenderTarget(L0),C.getClearColor(a),r=C.getClearAlpha(),r<1)C.setClearColor(16777215,0.5);if(C.clear(),fJ)G0.render(o);let e0=C.toneMapping;C.toneMapping=j9;let XJ=c.viewport;if(c.viewport!==void 0)c.viewport=void 0;if(B.setupLightsView(c),d0===!0)i.setGlobalState(C.clippingPlanes,c);if(o6(z,o,c),n0.updateMultisampleRenderTarget(L0),n0.updateRenderTargetMipmap(L0),r0.has("WEBGL_multisampled_render_to_texture")===!1){let S0=!1;for(let qJ=0,gJ=h.length;qJ<gJ;qJ++){let wJ=h[qJ],{object:PJ,geometry:eJ,material:w0,group:U9}=wJ;if(w0.side===zJ&&PJ.layers.test(c.layers)){let VJ=w0.side;w0.side=K9,w0.needsUpdate=!0,uK(PJ,o,c,eJ,w0,U9),w0.side=VJ,w0.needsUpdate=!0,S0=!0}}if(S0===!0)n0.updateMultisampleRenderTarget(L0),n0.updateRenderTargetMipmap(L0)}if(C.setRenderTarget(M0,z0,y0),C.setClearColor(a,r),XJ!==void 0)c.viewport=XJ;C.toneMapping=e0}function o6(z,h,o){let c=h.isScene===!0?h.overrideMaterial:null;for(let n=0,L0=z.length;n<L0;n++){let T0=z[n],{object:M0,geometry:z0,group:y0}=T0,e0=T0.material;if(e0.allowOverride===!0&&c!==null)e0=c;if(M0.layers.test(o.layers))uK(M0,h,o,z0,e0,y0)}}function uK(z,h,o,c,n,L0){if(P!==null&&n.isNodeMaterial)P.setObject(z,n);if(z.onBeforeRender(C,h,o,c,n,L0),z.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),n.onBeforeRender(C,h,o,c,z,L0),n.transparent===!0&&n.side===zJ&&n.forceSinglePass===!1)n.side=K9,n.needsUpdate=!0,C.renderBufferDirect(o,h,c,n,z,L0),n.side=U8,n.needsUpdate=!0,C.renderBufferDirect(o,h,c,n,z,L0),n.side=zJ;else C.renderBufferDirect(o,h,c,n,z,L0);z.onAfterRender(C,h,o,c,n,L0)}function dK(z){let h=0;for(let o of z)if(o.texture!==null)h++;return h}function N6(z,h,o){if(h.isScene!==!0)h=CJ;let c=P0.get(z),n=B.state.lights,L0=B.state.shadowsArray,T0=n.state.version,M0=W0.getParameters(z,n.state,L0,h,o,B.state.lightProbeGridArray),z0=W0.getProgramCacheKey(M0),y0=c.programs;c.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?h.environment:null,c.fog=h.fog;let e0=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;if(c.envMap=uJ.get(z.envMap||c.environment,e0),c.envMapRotation=c.environment!==null&&z.envMap===null?h.environmentRotation:z.envMapRotation,y0===void 0)z.addEventListener("dispose",_0),y0=new Map,c.programs=y0,c.programVariants=new Map;let XJ=y0.get(z0);if(XJ!==void 0){if(c.currentProgram===XJ&&c.lightsStateVersion===T0)return cK(z,M0),XJ}else{if(M0.uniforms=W0.getUniforms(z),P!==null&&z.isNodeMaterial)P.build(z,o,M0);z.onBeforeCompile(M0,C),XJ=W0.acquireProgram(M0,z0),y0.set(z0,XJ),c.uniforms=M0.uniforms}let S0=c.uniforms;if(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)S0.clippingPlanes=i.uniform;if(cK(z,M0),c.needsLights=$W(z),c.lightsStateVersion=T0,c.needsLights)S0.ambientLightColor.value=n.state.ambient,S0.lightProbe.value=n.state.probe,S0.sunLights.value=n.state.sun,S0.sunLightShadows.value=n.state.sunShadow,S0.directionalLights.value=n.state.directional,S0.directionalLightShadows.value=n.state.directionalShadow,S0.spotLights.value=n.state.spot,S0.spotLightShadows.value=n.state.spotShadow,S0.rectAreaLights.value=n.state.rectArea,S0.ltc_1.value=n.state.rectAreaLTC1,S0.ltc_2.value=n.state.rectAreaLTC2,S0.pointLights.value=n.state.point,S0.pointLightShadows.value=n.state.pointShadow,S0.hemisphereLights.value=n.state.hemi,S0.sunShadowMatrix.value=n.state.sunShadowMatrix,S0.sunShadowCascade.value=n.state.sunShadowCascade,S0.directionalShadowMatrix.value=n.state.directionalShadowMatrix,S0.spotLightMatrix.value=n.state.spotLightMatrix,S0.spotLightMap.value=n.state.spotLightMap,S0.pointShadowMatrix.value=n.state.pointShadowMatrix;return c.numLightProbeGrids=dK(B.state.lightProbeGridArray),c.currentProgram=XJ,c.uniformsList=null,XJ}function eH(z,h,o,c,n){let L0=P0.get(z),T0=L0.currentProgram.id+","+c+","+n,M0=L0.programVariants.get(T0);if(M0===void 0)M0=N6(z,h,o),L0.programVariants.set(T0,M0);else L0.currentProgram=M0,L0.uniformsList=null,L0.outputColorSpace=c,L0.toneMapping=n;return M0}function lK(z){if(z.uniformsList===null){let h=z.currentProgram.getUniforms();z.uniformsList=c6.seqWithValue(h.seq,z.uniforms)}return z.uniformsList}function cK(z,h){let o=P0.get(z);o.outputColorSpace=h.outputColorSpace,o.batching=h.batching,o.batchingColor=h.batchingColor,o.instancing=h.instancing,o.instancingColor=h.instancingColor,o.instancingMorph=h.instancingMorph,o.skinning=h.skinning,o.morphTargets=h.morphTargets,o.morphNormals=h.morphNormals,o.morphColors=h.morphColors,o.morphTargetsCount=h.morphTargetsCount,o.numClippingPlanes=h.numClippingPlanes,o.numIntersection=h.numClipIntersection,o.vertexAlphas=h.vertexAlphas,o.vertexTangents=h.vertexTangents,o.toneMapping=h.toneMapping}function JW(z,h,o,c,n){if(h.isScene!==!0)h=CJ;n0.resetTextureUnits();let L0=h.fog,T0=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?h.environment:null,M0=f===null?C.outputColorSpace:f.isXRRenderTarget===!0?f.texture.colorSpace:FJ.workingColorSpace,z0=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap,y0=uJ.get(c.envMap||T0,z0),e0=c.vertexColors===!0&&!!o.attributes.color&&o.attributes.color.itemSize===4,XJ=!!o.attributes.tangent&&(!!c.normalMap||c.anisotropy>0),S0=!!o.morphAttributes.position,qJ=!!o.morphAttributes.normal,gJ=!!o.morphAttributes.color,wJ=j9;if(c.toneMapped){if(f===null||f.isXRRenderTarget===!0)wJ=C.toneMapping}let PJ=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,eJ=PJ!==void 0?PJ.length:0,w0=P0.get(c),U9=B.state.lights;if(d0===!0){if(ZJ===!0||z!==g){let bJ=z===g&&c.id===d;i.setState(c,z,bJ)}}let VJ=!1,E8=!1;if(c.version===w0.__version){if(w0.needsLights&&w0.lightsStateVersion!==U9.state.version)VJ=!0;else if(n.isBatchedMesh&&w0.batching===!1)VJ=!0;else if(!n.isBatchedMesh&&w0.batching===!0)VJ=!0;else if(n.isBatchedMesh&&w0.batchingColor===!0&&n._colorsTexture===null)VJ=!0;else if(n.isBatchedMesh&&w0.batchingColor===!1&&n._colorsTexture!==null)VJ=!0;else if(n.isInstancedMesh&&w0.instancing===!1)VJ=!0;else if(!n.isInstancedMesh&&w0.instancing===!0)VJ=!0;else if(n.isSkinnedMesh&&w0.skinning===!1)VJ=!0;else if(!n.isSkinnedMesh&&w0.skinning===!0)VJ=!0;else if(n.isInstancedMesh&&w0.instancingColor===!0&&n.instanceColor===null)VJ=!0;else if(n.isInstancedMesh&&w0.instancingColor===!1&&n.instanceColor!==null)VJ=!0;else if(n.isInstancedMesh&&w0.instancingMorph===!0&&n.morphTexture===null)VJ=!0;else if(n.isInstancedMesh&&w0.instancingMorph===!1&&n.morphTexture!==null)VJ=!0;else if(w0.envMap!==y0)VJ=!0;else if(c.fog===!0&&w0.fog!==L0)VJ=!0;else if(w0.numClippingPlanes!==void 0&&(w0.numClippingPlanes!==i.numPlanes||w0.numIntersection!==i.numIntersection))VJ=!0;else if(w0.vertexAlphas!==e0)VJ=!0;else if(w0.vertexTangents!==XJ)VJ=!0;else if(w0.morphTargets!==S0)VJ=!0;else if(w0.morphNormals!==qJ)VJ=!0;else if(w0.morphColors!==gJ)VJ=!0;else if(w0.morphTargetsCount!==eJ)VJ=!0;else if(w0.numLightProbeGrids!==dK(B.state.lightProbeGridArray))VJ=!0;else if(w0.outputColorSpace!==M0||w0.toneMapping!==wJ)E8=!0}else VJ=!0,w0.__version=c.version;let J9=w0.currentProgram;if(VJ===!0||E8===!0){if(J9=E8===!0?eH(c,h,n,M0,wJ):N6(c,h,n),P&&c.isNodeMaterial)P.onUpdateProgram(c,J9,w0)}let a6=!1,t9=!1,G8=!1,YJ=J9.getUniforms(),tJ=w0.uniforms;if(R0.useProgram(J9.program))a6=!0,t9=!0,G8=!0;if(c.id!==d)d=c.id,t9=!0;if(a6||g!==z){if(R0.buffers.depth.getReversed()&&z.reversedDepth!==!0)z._reversedDepth=!0,z.updateProjectionMatrix();YJ.setValue(x,"projectionMatrix",z.projectionMatrix),YJ.setValue(x,"viewMatrix",z.matrixWorldInverse);let sJ=YJ.map.cameraPosition;if(sJ!==void 0)sJ.setValue(x,c0.setFromMatrixPosition(z.matrixWorld));if(hJ.logarithmicDepthBuffer)YJ.setValue(x,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2));if(c.isMeshPhongMaterial||c.isMeshToonMaterial||c.isMeshLambertMaterial||c.isMeshBasicMaterial||c.isMeshStandardMaterial||c.isShaderMaterial)YJ.setValue(x,"isOrthographic",z.isOrthographicCamera===!0);if(g!==z)g=z,t9=!0,G8=!0}if(w0.needsLights){if(U9.state.sunShadowMap.length>0)YJ.setValue(x,"sunShadowMap",U9.state.sunShadowMap,n0);if(U9.state.directionalShadowMap.length>0)YJ.setValue(x,"directionalShadowMap",U9.state.directionalShadowMap,n0);if(U9.state.spotShadowMap.length>0)YJ.setValue(x,"spotShadowMap",U9.state.spotShadowMap,n0);if(U9.state.pointShadowMap.length>0)YJ.setValue(x,"pointShadowMap",U9.state.pointShadowMap,n0)}if(n.isSkinnedMesh){YJ.setOptional(x,n,"bindMatrix"),YJ.setOptional(x,n,"bindMatrixInverse");let bJ=n.skeleton;if(bJ){if(bJ.boneTexture===null)bJ.computeBoneTexture();YJ.setValue(x,"boneTexture",bJ.boneTexture,n0)}}if(n.isBatchedMesh){if(YJ.setOptional(x,n,"batchingTexture"),YJ.setValue(x,"batchingTexture",n._matricesTexture,n0),YJ.setOptional(x,n,"batchingIdTexture"),YJ.setValue(x,"batchingIdTexture",n._indirectTexture,n0),YJ.setOptional(x,n,"batchingColorTexture"),n._colorsTexture!==null)YJ.setValue(x,"batchingColorTexture",n._colorsTexture,n0)}let I9=o.morphAttributes;if(I9.position!==void 0||I9.normal!==void 0||I9.color!==void 0)v.update(n,o,J9);if(t9||w0.receiveShadow!==n.receiveShadow)w0.receiveShadow=n.receiveShadow,YJ.setValue(x,"receiveShadow",n.receiveShadow);if((c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial)&&c.envMap===null&&h.environment!==null)tJ.envMapIntensity.value=h.environmentIntensity;if(tJ.dfgLUT!==void 0)tJ.dfgLUT.value=w1();if(t9){if(YJ.setValue(x,"toneMappingExposure",C.toneMappingExposure),w0.needsLights)QW(tJ,G8);if(L0&&c.fog===!0)U0.refreshFogUniforms(tJ,L0);if(U0.refreshMaterialUniforms(tJ,c,X0,K0,B.state.transmissionRenderTarget[z.id]),w0.needsLights&&w0.numLightProbeGrids>0){let bJ=k,sJ=0;for(let g9 of B.state.lightProbeGridArray){if(g9.texture===null)continue;bJ.textures[sJ]=g9.texture,bJ.min[sJ]=g9.boundingBox.min,bJ.max[sJ]=g9.boundingBox.max,bJ.resolution[sJ]=g9.resolution,sJ++}for(let g9 in bJ)bJ[g9].length=sJ;tJ.probesSH.value=bJ.textures,tJ.probesMin.value=bJ.min,tJ.probesMax.value=bJ.max,tJ.probesResolution.value=bJ.resolution}c6.upload(x,lK(w0),tJ,n0)}if(c.isShaderMaterial&&c.uniformsNeedUpdate===!0)c6.upload(x,lK(w0),tJ,n0),c.uniformsNeedUpdate=!1;if(c.isSpriteMaterial)YJ.setValue(x,"center",n.center);if(YJ.setValue(x,"modelViewMatrix",n.modelViewMatrix),YJ.setValue(x,"normalMatrix",n.normalMatrix),YJ.setValue(x,"modelMatrix",n.matrixWorld),c.uniformsGroups!==void 0){let bJ=c.uniformsGroups;for(let sJ=0,g9=bJ.length;sJ<g9;sJ++){let sK=bJ[sJ];Y0.update(sK,J9),Y0.bind(sK,J9)}}return J9}function QW(z,h){z.ambientLightColor.needsUpdate=h,z.lightProbe.needsUpdate=h,z.sunLights.needsUpdate=h,z.sunLightShadows.needsUpdate=h,z.directionalLights.needsUpdate=h,z.directionalLightShadows.needsUpdate=h,z.pointLights.needsUpdate=h,z.pointLightShadows.needsUpdate=h,z.spotLights.needsUpdate=h,z.spotLightShadows.needsUpdate=h,z.rectAreaLights.needsUpdate=h,z.hemisphereLights.needsUpdate=h}function $W(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return u},this.getActiveMipmapLevel=function(){return s},this.getRenderTarget=function(){return f},this.setRenderTargetTextures=function(z,h,o){let c=P0.get(z);if(c.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,c.__autoAllocateDepthBuffer===!1)c.__useRenderToTexture=!1;P0.get(z.texture).__webglTexture=h,P0.get(z.depthTexture).__webglTexture=c.__autoAllocateDepthBuffer?void 0:o,c.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,h){let o=P0.get(z);o.__webglFramebuffer=h,o.__useDefaultFramebuffer=h===void 0},this.setRenderTarget=function(z,h=0,o=0){f=z,u=h,s=o;let c=null,n=!1,L0=!1;if(z){let M0=P0.get(z);if(M0.__useDefaultFramebuffer!==void 0){R0.bindFramebuffer(x.FRAMEBUFFER,M0.__webglFramebuffer),m.copy(z.viewport),e.copy(z.scissor),q0=z.scissorTest,R0.viewport(m),R0.scissor(e),R0.setScissorTest(q0),d=-1;return}else if(M0.__webglFramebuffer===void 0)n0.setupRenderTarget(z);else if(M0.__hasExternalTextures)n0.rebindTextures(z,P0.get(z.texture).__webglTexture,P0.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let e0=z.depthTexture;if(M0.__boundDepthTexture!==e0){if(e0!==null&&P0.has(e0)&&(z.width!==e0.image.width||z.height!==e0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");n0.setupDepthRenderbuffer(z)}}let z0=z.texture;if(z0.isData3DTexture||z0.isDataArrayTexture||z0.isCompressedArrayTexture)L0=!0;let y0=P0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget){if(Array.isArray(y0[h]))c=y0[h][o];else c=y0[h];n=!0}else if(z.samples>0&&n0.useMultisampledRTT(z)===!1)c=P0.get(z).__webglMultisampledFramebuffer;else if(Array.isArray(y0))c=y0[o];else c=y0;m.copy(z.viewport),e.copy(z.scissor),q0=z.scissorTest}else m.copy(D0).multiplyScalar(X0).floor(),e.copy(k0).multiplyScalar(X0).floor(),q0=h0;if(o!==0)c=w;if(R0.bindFramebuffer(x.FRAMEBUFFER,c))R0.drawBuffers(z,c);if(R0.viewport(m),R0.scissor(e),R0.setScissorTest(q0),n){let M0=P0.get(z.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+h,M0.__webglTexture,o)}else if(L0){let M0=h;for(let z0=0;z0<z.textures.length;z0++){let y0=P0.get(z.textures[z0]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+z0,y0.__webglTexture,o,M0)}}else if(z!==null&&o!==0){let M0=P0.get(z.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,M0.__webglTexture,o)}d=-1};function nK(z){let h=P0.get(z);if(h.__readFormat!==z.format||h.__readType!==z.type)h.__readFormat=z.format,h.__readType=z.type,h.__formatReadable=hJ.textureFormatReadable(z.format),h.__typeReadable=hJ.textureTypeReadable(z.type);return h}if(this.readRenderTargetPixels=function(z,h,o,c,n,L0,T0,M0=0){if(!(z&&z.isWebGLRenderTarget)){s0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let z0=P0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&T0!==void 0){if(z0=z0[T0],Array.isArray(z0))z0=z0[0]}if(z0){R0.bindFramebuffer(x.FRAMEBUFFER,z0);try{let y0=z.textures[M0],e0=y0.format,XJ=y0.type;if(z.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+M0);let S0=nK(y0);if(S0.__formatReadable===!1){s0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(S0.__typeReadable===!1){s0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(h>=0&&h<=z.width-c&&(o>=0&&o<=z.height-n))x.readPixels(h,o,c,n,F0.convert(e0),F0.convert(XJ),L0)}finally{let y0=f!==null?P0.get(f).__webglFramebuffer:null;R0.bindFramebuffer(x.FRAMEBUFFER,y0)}}},this.readRenderTargetPixelsAsync=async function(z,h,o,c,n,L0,T0,M0=0){if(!(z&&z.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let z0=P0.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&T0!==void 0){if(z0=z0[T0],Array.isArray(z0))z0=z0[0]}if(z0)if(h>=0&&h<=z.width-c&&(o>=0&&o<=z.height-n)){R0.bindFramebuffer(x.FRAMEBUFFER,z0);let y0=z.textures[M0],e0=y0.format,XJ=y0.type;if(z.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+M0);let S0=nK(y0);if(S0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(S0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qJ=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,qJ),x.bufferData(x.PIXEL_PACK_BUFFER,L0.byteLength,x.STREAM_READ),x.readPixels(h,o,c,n,F0.convert(e0),F0.convert(XJ),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null);let gJ=f!==null?P0.get(f).__webglFramebuffer:null;R0.bindFramebuffer(x.FRAMEBUFFER,gJ);let wJ=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await zU(x,wJ,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,qJ),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,L0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(qJ),x.deleteSync(wJ),L0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,h=null,o=0){let c=Math.pow(2,-o),n=Math.floor(z.image.width*c),L0=Math.floor(z.image.height*c),T0=h!==null?h.x:0,M0=h!==null?h.y:0;n0.setTexture2D(z,0),x.copyTexSubImage2D(x.TEXTURE_2D,o,0,0,T0,M0,n,L0),R0.unbindTexture()},this.copyTextureToTexture=function(z,h,o=null,c=null,n=0,L0=0){let T0,M0,z0,y0,e0,XJ,S0,qJ,gJ,wJ=z.isCompressedTexture?z.mipmaps[L0]:z.image;if(o!==null)T0=o.max.x-o.min.x,M0=o.max.y-o.min.y,z0=o.isBox3?o.max.z-o.min.z:1,y0=o.min.x,e0=o.min.y,XJ=o.isBox3?o.min.z:0;else{let YJ=Math.pow(2,-n);if(T0=Math.floor(wJ.width*YJ),M0=Math.floor(wJ.height*YJ),z.isDataArrayTexture)z0=wJ.depth;else if(z.isData3DTexture)z0=Math.floor(wJ.depth*YJ);else z0=1;y0=0,e0=0,XJ=0}if(c!==null)S0=c.x,qJ=c.y,gJ=c.z;else S0=0,qJ=0,gJ=0;let PJ=F0.convert(h.format),eJ=F0.convert(h.type),w0;if(h.isData3DTexture)n0.setTexture3D(h,0),w0=x.TEXTURE_3D;else if(h.isDataArrayTexture||h.isCompressedArrayTexture)n0.setTexture2DArray(h,0),w0=x.TEXTURE_2D_ARRAY;else n0.setTexture2D(h,0),w0=x.TEXTURE_2D;R0.activeTexture(x.TEXTURE0),R0.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,h.flipY),R0.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),R0.pixelStorei(x.UNPACK_ALIGNMENT,h.unpackAlignment);let U9=R0.getParameter(x.UNPACK_ROW_LENGTH),VJ=R0.getParameter(x.UNPACK_IMAGE_HEIGHT),E8=R0.getParameter(x.UNPACK_SKIP_PIXELS),J9=R0.getParameter(x.UNPACK_SKIP_ROWS),a6=R0.getParameter(x.UNPACK_SKIP_IMAGES);R0.pixelStorei(x.UNPACK_ROW_LENGTH,wJ.width),R0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,wJ.height),R0.pixelStorei(x.UNPACK_SKIP_PIXELS,y0),R0.pixelStorei(x.UNPACK_SKIP_ROWS,e0),R0.pixelStorei(x.UNPACK_SKIP_IMAGES,XJ);let t9=z.isDataArrayTexture||z.isData3DTexture,G8=h.isDataArrayTexture||h.isData3DTexture;if(z.isDepthTexture){let YJ=P0.get(z),tJ=P0.get(h),I9=P0.get(YJ.__renderTarget),bJ=P0.get(tJ.__renderTarget);R0.bindFramebuffer(x.READ_FRAMEBUFFER,I9.__webglFramebuffer),R0.bindFramebuffer(x.DRAW_FRAMEBUFFER,bJ.__webglFramebuffer);for(let sJ=0;sJ<z0;sJ++){if(t9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,P0.get(z).__webglTexture,n,XJ+sJ),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,P0.get(h).__webglTexture,L0,gJ+sJ);x.blitFramebuffer(y0,e0,y0+T0,e0+M0,S0,qJ,S0+T0,qJ+M0,x.DEPTH_BUFFER_BIT,x.NEAREST)}R0.bindFramebuffer(x.READ_FRAMEBUFFER,null),R0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(n!==0||z.isRenderTargetTexture||P0.has(z)){let YJ=P0.get(z),tJ=P0.get(h);R0.bindFramebuffer(x.READ_FRAMEBUFFER,p),R0.bindFramebuffer(x.DRAW_FRAMEBUFFER,S);for(let I9=0;I9<z0;I9++){if(t9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,YJ.__webglTexture,n,XJ+I9);else x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,YJ.__webglTexture,n);if(G8)x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,tJ.__webglTexture,L0,gJ+I9);else x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,tJ.__webglTexture,L0);if(n!==0)x.blitFramebuffer(y0,e0,y0+T0,e0+M0,S0,qJ,S0+T0,qJ+M0,x.COLOR_BUFFER_BIT,x.NEAREST);else if(G8)x.copyTexSubImage3D(w0,L0,S0,qJ,gJ+I9,y0,e0,T0,M0);else x.copyTexSubImage2D(w0,L0,S0,qJ,y0,e0,T0,M0)}R0.bindFramebuffer(x.READ_FRAMEBUFFER,null),R0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(G8)if(z.isDataTexture||z.isData3DTexture)x.texSubImage3D(w0,L0,S0,qJ,gJ,T0,M0,z0,PJ,eJ,wJ.data);else if(h.isCompressedArrayTexture)x.compressedTexSubImage3D(w0,L0,S0,qJ,gJ,T0,M0,z0,PJ,wJ.data);else x.texSubImage3D(w0,L0,S0,qJ,gJ,T0,M0,z0,PJ,eJ,wJ);else if(z.isDataTexture)x.texSubImage2D(x.TEXTURE_2D,L0,S0,qJ,T0,M0,PJ,eJ,wJ.data);else if(z.isCompressedTexture)x.compressedTexSubImage2D(x.TEXTURE_2D,L0,S0,qJ,wJ.width,wJ.height,PJ,wJ.data);else x.texSubImage2D(x.TEXTURE_2D,L0,S0,qJ,T0,M0,PJ,eJ,wJ);if(R0.pixelStorei(x.UNPACK_ROW_LENGTH,U9),R0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,VJ),R0.pixelStorei(x.UNPACK_SKIP_PIXELS,E8),R0.pixelStorei(x.UNPACK_SKIP_ROWS,J9),R0.pixelStorei(x.UNPACK_SKIP_IMAGES,a6),L0===0&&h.generateMipmaps===!0&&h.mipmapsAutoUpdate===!0)x.generateMipmap(w0);R0.unbindTexture()},this.initRenderTarget=function(z){if(P0.get(z).__webglFramebuffer===void 0)n0.setupRenderTarget(z)},this.initTexture=function(z){if(z.isCubeTexture)n0.setTextureCube(z,0);else if(z.isData3DTexture)n0.setTexture3D(z,0);else if(z.isDataArrayTexture||z.isCompressedArrayTexture)n0.setTexture2DArray(z,0);else n0.setTexture2D(z,0);R0.unbindTexture()},this.resetState=function(){u=0,s=0,f=null,R0.reset(),E0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return x$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=FJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=FJ._getUnpackColorSpace()}}var WJ=32,F9=-0.34,A9=0.24,IJ=0,q6=4.35;function KJ(J){return J+0.5}function QJ(J){return-(J+0.5)}function BK(J){return J-0.5}function AK(J){return-J-0.5}function _H(J,Q,$){let K=BK(J),Z=AK(Q),U=$.originY+$.height-1;return{x:(K+0.5-$.originX)*$.tileSize,y:(U-Z+0.5)*$.tileSize}}function F6(J,Q,$){let K=$.originY+$.height-1,Z=J/$.tileSize+$.originX-0.5,U=K+0.5-Q/$.tileSize;return{x:KJ(Z),z:QJ(U)}}function HQ(J,Q){let $;switch(J){case 0:$=0;break;case 2:$=Math.PI*0.5;break;case 3:$=Math.PI;break;case 1:$=-Math.PI*0.5;break;default:$=0;break}let K=$-Q;if(K=Math.atan2(Math.sin(K),Math.cos(K)),K>=-Math.PI*0.25&&K<Math.PI*0.25)return 0;if(K>=Math.PI*0.25&&K<Math.PI*0.75)return 2;if(K<=-Math.PI*0.25&&K>-Math.PI*0.75)return 1;return 3}var r9={diorama:{pitch:0.74,dist:15.8,fov:38},scenic:{pitch:0.46,dist:12.6,fov:44},overview:{pitch:1.06,dist:24.5,fov:36}},IK=["diorama","scenic","overview"];class _K{camera;target=new y(0.5,0.3,-0.5);desiredTarget=new y(0.5,0.3,-0.5);yaw=0;desiredYaw=0;pitch=r9.diorama.pitch;desiredPitch=r9.diorama.pitch;dist=r9.diorama.dist;desiredDist=r9.diorama.dist;preset="diorama";snappedOnce=!1;raycaster=new e7;ndc=new C0;groundPlane=new V9(new y(0,1,0),0);hitPt=new y;projScratch=new y;projOut={x:0,y:0,visible:!1};cachedRect=null;constructor(){this.camera=new W9(r9.diorama.fov,1,1.2,260),this.applyCameraPose(0,0)}setCachedRect(J){this.cachedRect=J}getYawRad(){return this.yaw}getPreset(){return this.preset}getDistance(){return this.dist}setAspect(J){this.camera.aspect=Math.max(0.2,J),this.camera.updateProjectionMatrix()}cyclePreset(){let J=IK.indexOf(this.preset);this.preset=IK[(J+1)%IK.length];let Q=r9[this.preset];return this.desiredPitch=Q.pitch,this.desiredDist=Q.dist,this.camera.fov=Q.fov,this.camera.updateProjectionMatrix(),this.preset}rotateYaw(J){this.desiredYaw+=J}tiltPitch(J){this.desiredPitch=Math.max(0.32,Math.min(1.25,this.desiredPitch+J))}zoomBy(J){this.desiredDist=Math.max(7.5,Math.min(36,this.desiredDist+J))}reset(){this.preset="diorama",this.desiredYaw=0,this.desiredPitch=r9.diorama.pitch,this.desiredDist=r9.diorama.dist,this.camera.fov=r9.diorama.fov,this.camera.updateProjectionMatrix()}snapToTile(J,Q,$=0.35){let K=KJ(J),Z=QJ(Q);this.target.set(K,$,Z),this.desiredTarget.set(K,$,Z),this.snappedOnce=!0,this.applyCameraPose(0,0)}snapTo2DPx(J,Q,$){let K=F6(J,Q,$);this.target.set(K.x,0.35,K.z),this.desiredTarget.set(K.x,0.35,K.z),this.snappedOnce=!0,this.applyCameraPose(0,0)}update(J,Q,$,K,Z,U,H,W){let X=W.originX+2,q=W.originX+W.width-2,N=W.originY+2,Y=W.originY+W.height-2,F=Math.max(X,Math.min(q,Q)),O=Math.max(N,Math.min(Y,$));if(this.desiredTarget.set(KJ(F),K,QJ(O)),!this.snappedOnce)this.target.copy(this.desiredTarget),this.yaw=this.desiredYaw,this.pitch=this.desiredPitch,this.dist=this.desiredDist,this.snappedOnce=!0;else{let V=1-Math.exp(-J*(Z?10:7.5)),R=1-Math.exp(-J*14);this.target.lerp(this.desiredTarget,V),this.yaw+=(this.desiredYaw-this.yaw)*R,this.pitch+=(this.desiredPitch-this.pitch)*R,this.dist+=(this.desiredDist-this.dist)*R}this.applyCameraPose(U*0.025,H*0.025)}applyCameraPose(J,Q){let $=this.dist*Math.cos(this.pitch),K=this.target.x+$*Math.sin(this.yaw)+J,Z=this.target.y+this.dist*Math.sin(this.pitch)+Q,U=this.target.z+$*Math.cos(this.yaw);this.camera.position.set(K,Z,U),this.camera.lookAt(this.target.x,this.target.y+0.15,this.target.z),this.camera.updateMatrixWorld()}viewTiles(){let J=Math.max(18,this.dist*1.65);return{w:J*Math.max(1,this.camera.aspect),h:J*1.2}}screenToGround(J,Q,$){let K=this.cachedRect&&this.cachedRect.width>1?this.cachedRect:$.getBoundingClientRect();if(this.ndc.x=(J-K.left)/Math.max(1,K.width)*2-1,this.ndc.y=-((Q-K.top)/Math.max(1,K.height))*2+1,this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.groundPlane,this.hitPt))return this.hitPt;return this.target}screenToTile(J,Q,$){let K=this.screenToGround(J,Q,$);return{x:Math.round(BK(K.x)),y:Math.round(AK(K.z))}}screenToWorldPx(J,Q,$,K){let Z=this.screenToGround(J,Q,$);return _H(Z.x,Z.z,K)}projectWorldToClientScratch(J,Q,$,K){return this.projScratch.set(J,Q,$).project(this.camera),this.projOut.x=K.left+(this.projScratch.x*0.5+0.5)*K.width,this.projOut.y=K.top+(-this.projScratch.y*0.5+0.5)*K.height,this.projOut.visible=this.projScratch.z>=-1&&this.projScratch.z<=1,this.projOut}projectWorldToClient(J,Q,$,K){let Z=this.projectWorldToClientScratch(J,Q,$,K);return{x:Z.x,y:Z.y,visible:Z.visible}}}var j1=["✎ •","✎ ••","✎ •••"];function v1(){let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.clearRect(0,0,64,64),Q.fillStyle="#f59e0b",Q.beginPath(),Q.arc(32,32,30,0,Math.PI*2),Q.fill(),Q.fillStyle="#fffbeb",Q.beginPath(),Q.arc(32,32,27,0,Math.PI*2),Q.fill(),Q.fillStyle="#dc2626",Q.beginPath(),Q.arc(32,32,27,-Math.PI/2,Math.PI/2),Q.fill(),Q.fillStyle="#dc2626",Q.beginPath(),Q.arc(32,18.5,13.5,0,Math.PI*2),Q.fill(),Q.fillStyle="#fffbeb",Q.beginPath(),Q.arc(32,45.5,13.5,0,Math.PI*2),Q.fill(),Q.fillStyle="#fffbeb",Q.beginPath(),Q.arc(32,18.5,4.5,0,Math.PI*2),Q.fill(),Q.fillStyle="#dc2626",Q.beginPath(),Q.arc(32,45.5,4.5,0,Math.PI*2),Q.fill();let $=new MJ(J);return $.colorSpace=AJ,$.magFilter=i0,$.minFilter=i0,$.needsUpdate=!0,$}function y1(){let J=v1(),Q=new p0(0.032,0.04,1.38,7),$=new mJ(0.17,0.44,8),K=new mJ(0.12,0.5,7),Z=new N0(0.08,0.14,0.22),U=new N0(0.24,0.04,0.05),H=new L9(0.085,0),W=new u0({color:8145444}),X=new u0({color:15122277}),q=new u0({color:12094267}),N=new u0({color:14427686}),Y=new x0({color:16436245,roughness:0.3,metalness:0.65}),F=new N0(0.76,0.1,0.34),O=new N0(0.16,0.52,0.36),V=new N0(0.46,0.26,0.36),R=new N0(0.36,0.1,0.26),D=new N0(0.06,0.06,0.46),G=new p0(0.09,0.09,0.26,8),L=new p0(0.025,0.03,0.28,6),k=new p0(0.13,0.13,0.12,10),M=new p0(0.06,0.06,0.14,8),B=new LJ(0.065,8,6),_=new u0({color:889992}),E=new u0({color:7027230}),A=new x0({color:16096779,roughness:0.32,metalness:0.68}),C=new x0({color:11817737,roughness:0.38,metalness:0.55}),j=new u0({color:1976635}),P=new f0({color:16707722}),w=new f0({color:15680580}),p=new p0(0.38,0.34,0.1,18),S=new T8(0.42,0.032,6,20),u=new L9(0.075,0),s=new x0({map:J,emissive:16774624,emissiveMap:J,emissiveIntensity:0.32,roughness:0.3}),f=new x0({color:16096779,roughness:0.35,metalness:0.6}),d=new f0({color:16707722});return{geos:[Q,$,K,Z,U,H,F,O,V,R,D,G,L,k,M,B,p,S,u],mats:[W,X,q,N,Y,_,E,A,C,j,P,w,s,f,d],texs:[J],broomShaftGeo:Q,broomSkirtOuterGeo:$,broomSkirtInnerGeo:K,broomBowGeo:Z,broomRibbonGeo:U,broomStarGeo:H,woodMat:W,strawMat:X,strawDarkMat:q,redMat:N,goldMat:Y,scDeckGeo:F,scApronGeo:O,scCowlGeo:V,scSaddleGeo:R,scBarGeo:D,scBoilerGeo:G,scPipeGeo:L,scWheelGeo:k,scHubGeo:M,scLampGeo:B,tealMat:_,leatherMat:E,brassMat:A,copperMat:C,wheelMat:j,lampMat:P,tailMat:w,orbDiscGeo:p,orbRimGeo:S,orbPearlGeo:u,orbTopMat:s,orbSideMat:f,orbPearlMat:d}}function f1(J){let Q=new j0,$=new b(J.broomShaftGeo,J.woodMat);$.rotation.z=Math.PI/2,$.position.set(0.06,0,0);let K=new b(J.broomSkirtOuterGeo,J.strawMat);K.rotation.z=Math.PI/2,K.position.set(-0.62,0,0);let Z=new b(J.broomSkirtInnerGeo,J.strawDarkMat);Z.rotation.z=Math.PI/2,Z.position.set(-0.68,0,0);let U=new b(J.broomBowGeo,J.redMat);U.position.set(-0.42,0.02,0);let H=new b(J.broomRibbonGeo,J.redMat);H.position.set(-0.54,0.04,-0.09),H.rotation.y=0.28;let W=new b(J.broomRibbonGeo,J.redMat);W.position.set(-0.54,0.04,0.09),W.rotation.y=-0.28;let X=new b(J.broomStarGeo,J.goldMat);return X.position.set(0.76,-0.04,0),Q.add($,K,Z,U,H,W,X),Q}function h1(J){let Q=new j0,$=new b(J.scDeckGeo,J.tealMat);$.position.set(0,0.14,0);let K=new b(J.scApronGeo,J.tealMat);K.rotation.z=-0.22,K.position.set(0.36,0.38,0);let Z=new b(J.scCowlGeo,J.tealMat);Z.position.set(-0.22,0.28,0);let U=new b(J.scSaddleGeo,J.leatherMat);U.position.set(-0.18,0.44,0);let H=new b(J.scBarGeo,J.brassMat);H.position.set(0.32,0.65,0);let W=new b(J.scBoilerGeo,J.copperMat);W.position.set(-0.48,0.36,0);let X=new b(J.scPipeGeo,J.brassMat);X.rotation.z=0.35,X.position.set(-0.56,0.54,0.1);let q=new b(J.scLampGeo,J.lampMat);q.position.set(0.45,0.52,0);let N=new b(J.scLampGeo,J.tailMat);N.scale.setScalar(0.7),N.position.set(-0.56,0.28,0);let Y=new b(J.scWheelGeo,J.wheelMat);Y.rotation.x=Math.PI/2,Y.position.set(-0.34,0.13,0),Y.add(new b(J.scHubGeo,J.brassMat));let F=new b(J.scWheelGeo,J.wheelMat);return F.rotation.x=Math.PI/2,F.position.set(0.36,0.13,0),F.add(new b(J.scHubGeo,J.brassMat)),Q.add($,K,Z,U,H,W,X,q,N,Y,F),Q}function b1(J){let Q=new j0,$=new b(J.orbDiscGeo,[J.orbSideMat,J.orbTopMat,J.orbSideMat]),K=new b(J.orbRimGeo,J.redMat);K.rotation.x=Math.PI/2,Q.add($,K);for(let Z=0;Z<3;Z++){let U=Z/3*Math.PI*2,H=new b(J.orbPearlGeo,J.orbPearlMat);H.position.set(Math.cos(U)*0.54,0.06,Math.sin(U)*0.54),Q.add(H)}return Q}function x1(J){switch(J){case 2:return 0;case 1:return Math.PI;case 3:return Math.PI/2;case 0:return-Math.PI/2;default:return 0}}class CK{textures;group=new j0;busPassengers=[];cablePassengers=[];pool=[];labelPool=[];labelCount=0;activeCount=0;textWidthCache=new Map;shadowGeo=new G9(0.34,14);shadowMat=new f0({color:592656,transparent:!0,opacity:0.34,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});fallbackMat=new f0({color:16111470,side:zJ});rideAssets=y1();constructor(J){this.textures=J;this.group.name="Characters3D",this.shadowGeo.rotateX(-Math.PI/2)}allocSlot(J){let Q=this.pool[J];if(!Q){let $=new j0,K=new GJ(1.06,1.06),Z=new b(K,this.fallbackMat);Z.castShadow=!0,Z.receiveShadow=!1,Z.position.set(0,0.54,0);let U=new b(this.shadowGeo,this.shadowMat);U.position.set(0,0.022,0),U.renderOrder=2;let H=new j0,W=f1(this.rideAssets),X=h1(this.rideAssets),q=b1(this.rideAssets);W.visible=!1,X.visible=!1,q.visible=!1,H.add(W,X,q);let N=new b(this.accGeo,this.fallbackMat);N.visible=!1,Z.add(N),$.add(U,H,Z),this.group.add($),Q={root:$,spriteMesh:Z,spriteGeo:K,shadowMesh:U,accMesh:N,rideGroup:H,broomMesh:W,scooterMesh:X,orbMesh:q,lastSprite:"",lastCol:-1,lastRow:-1,lastSx:-1,lastSy:-1},this.pool.push(Q)}return Q.root.visible=!0,Q}accGeo=new GJ(1,1);accMats=new Map;accessoryMat(J){let Q=this.accMats.get(J);if(!Q){let $=new MJ(zK(J));$.colorSpace=AJ,$.magFilter=$.minFilter=i0,$.generateMipmaps=!1,Q=new f0({map:$,alphaTest:0.5,side:zJ}),this.accMats.set(J,Q)}return Q}pushLabel(J,Q,$,K,Z,U,H,W,X,q){let N=this.labelPool[this.labelCount];if(!N)N={wx:J,wy:Q,wz:$,name:K,chat:Z,isLocal:U,isNpc:H,talking:W,thought:X,distSq:q},this.labelPool.push(N);else N.wx=J,N.wy=Q,N.wz=$,N.name=K,N.chat=Z,N.isLocal=U,N.isNpc=H,N.talking=W,N.thought=X,N.distSq=q;this.labelCount++}groundElevation(J,Q,$){if(!$)return IJ;let K=Math.round(J),Z=Math.round(Q);if(oJ($,K,Z)!=="B")return IJ;let H=(N)=>N!=="W"&&N!=="B"&&N!=="R",W=J-K+0.5,X=Q-Z+0.5,q=1;if(H(oJ($,K,Z+1)))q=Math.min(q,Math.max(0.08,1-X));if(H(oJ($,K,Z-1)))q=Math.min(q,Math.max(0.08,X));if(H(oJ($,K-1,Z)))q=Math.min(q,Math.max(0.08,W));if(H(oJ($,K+1,Z)))q=Math.min(q,Math.max(0.08,1-W));return IJ+A9*q}update(J,Q,$,K=30){let{now:Z,skins:U,sprites:H,entities:W,local:X,renderX:q,renderY:N,myName:Y,mySkinIdx:F,myVehicle:O,myTyping:V,mySitting:R,dialogueOpen:D,transport:G,busSystem:L,easterEggs:k,tilemap:M}=J,B=M?.getData()??null,_=Math.sin(Q),E=Math.cos(Q),A=Boolean(J.weather?.sunlit(Z));this.activeCount=0,this.labelCount=0,this.busPassengers.length=0,this.cablePassengers.length=0;let C=(P,w,p,S,u,s,f,d,g,m,e,q0,a,r,Z0,K0,X0,J0)=>{let H0=this.allocSlot(this.activeCount++),D0=(J0%17-8)*0.0026,k0=g?0.14:0,h0=KJ(P)+_*D0,g0=QJ(w)+k0+E*D0,o0=this.groundElevation(P,w,B);H0.root.position.set(h0,o0,g0);let d0=CH(p,Z0,u);if(d0)h0=KJ(d0.bx)+d0.dx/WJ,g0=QJ(d0.by)+0.62,o0+=d0.up/WJ-0.3,H0.root.position.set(h0,o0,g0);H0.root.scale.setScalar(m);let ZJ=HQ(S,Q),DJ=1;if(!g&&d===0&&u&&f<0.65)DJ=s?2:0;let c0=H.get(p),OJ=p.startsWith("touhou/"),CJ=OJ&&c0?c0.h/WJ-1.06:0;if(c0){let P0=this.textures.getLitAtlasMaterial(c0.img,"char");if(H0.spriteMesh.material!==P0)H0.spriteMesh.material=P0;if(H0.lastSprite!==p||H0.lastCol!==DJ||H0.lastRow!==ZJ||H0.lastSx!==c0.sx||H0.lastSy!==c0.sy){if(OJ)this.textures.applySpriteRefUV(H0.spriteGeo,c0);else this.textures.applyCharFrameUV(H0.spriteGeo,c0,DJ,ZJ);H0.spriteMesh.scale.set(OJ?c0.w/WJ/1.06:1,OJ?c0.h/WJ/1.06:1,1),H0.lastSprite=p,H0.lastCol=DJ,H0.lastRow=ZJ,H0.lastSx=c0.sx,H0.lastSy=c0.sy}}let fJ=d!==0&&!g?J.toys?.riding?.fx.leanOf(r?0:J0)??0:0;H0.spriteMesh.rotation.set(0,Q,-fJ);let SJ=SH(p,Z0,u,K0,d!==0||g,A);if(H0.accMesh.visible=SJ!==null,SJ){let P0=zK(SJ),n0=wH(SJ,S,Z);H0.accMesh.material=this.accessoryMat(SJ),H0.accMesh.scale.set(P0.width/WJ,P0.height/WJ,1),H0.accMesh.position.set((n0.x+P0.width/2)/WJ,-(n0.y+P0.height/2)/WJ,0.02)}let x=!g&&d!==0,RJ=x?Math.sin($*0.008+P)*0.045:0,r0=d===3?0.34:d===1?0.28:d===2?0.24:0,hJ=g?0.18:0;if(H0.spriteMesh.position.y=0.54+CJ/2+e+r0+RJ+hJ,H0.shadowMesh.visible=!g&&!d0,H0.shadowMesh.scale.setScalar(x?1.28:Math.max(0.55,1-e*0.35)),H0.rideGroup.visible=x,x){if(H0.rideGroup.rotation.set(0,x1(S),0),H0.rideGroup.position.y=(J.toys?.riding?.fx.hopPx(r?0:J0,Z)??0)/WJ,H0.broomMesh.visible=d===1,H0.scooterMesh.visible=d===2,H0.orbMesh.visible=d===3,d===1)H0.broomMesh.position.y=0.28+RJ;if(d===2)H0.scooterMesh.position.y=0.02+(u?Math.abs(Math.sin($*0.02))*0.015:0);if(d===3)H0.orbMesh.position.y=0.24+RJ,H0.orbMesh.rotation.y=$*0.0038}let R0=P-q,t0=w-N;this.pushLabel(h0,o0+1.24*Math.max(0.6,m>1||r?m:1)+Math.max(0,CJ)+e+r0+hJ+(SJ==="parasol"?TH/WJ:0)+(J.toys?J.toys.headroom(r?0:J0)/WJ:0),g0,q0,a,r,Z0,K0,X0,R0*R0+t0*t0)};for(let P of W.values()){if(P.isNpc&&P.sitting){let s=Y6(U,P.skinIdx),f=Z<P.chatUntil?P.chatText:"";if(P.moving){let d=jH(P.vehicle,P.stepParity);this.cablePassengers.push({lineIdx:d.lineIdx,cabinIdx:d.cabinIdx,name:P.name,sprite:s,chat:f})}else{let d=yH(P.vehicle,P.stepParity);this.busPassengers.push({busIdx:d.busIdx,seatIdx:d.seatIdx,name:P.name,sprite:s,chat:f})}continue}if(J.toys?.isAloft(P.id))continue;if(Math.abs(P.x-q)>K||Math.abs(P.y-N)>K)continue;let w=vH(P.name,P.isNpc);if(w&&(J.unnoticedAlpha??1)<0.4)continue;if(J.toys&&J.toys.alphaOf(P.id,Z)<0.3)continue;let p=(Z-P.spawnedAt)/180,S=p>=1?1:1-Math.pow(1-Math.max(0,p),3),u=Y6(U,P.skinIdx);C(P.x,P.y,u,J.toys?J.toys.dirOf(P.id,P.dir,Z):P.dir,P.moving,P.stepParity,P.animTime%1,P.vehicle,P.sitting,J.toys?S*J.toys.sizeOf(P.id,Z):S,J.toys?J.toys.hopPx(P.id,Z)/WJ:0,w||zH(P.skinIdx)?"":P.name,Z<P.chatUntil?P.chatText:PH(u,P.isNpc,P.moving||P.talking),!1,P.isNpc,P.talking,P.thought&&!w,P.id)}if(!(Boolean(G?.hidesGroundPlayer())||Boolean(L?.isRiding()))){let P=(k?k.getPlayerBouncePx(Z):0)+(J.toys?J.toys.hopPx(0,Z):0),w=Y6(U,F);C(q,N,w,J.toys?J.toys.dirOf(0,X.dir,Z):X.dir,X.moving,X.stepParity,X.stepProgress,O,R,J.toys?J.toys.sizeOf(0,Z):1,P/WJ,Y,Z<X.chatUntil?X.chatText:"",!0,!1,D,V,0)}for(let P=this.activeCount;P<this.pool.length;P++)this.pool[P].root.visible=!1}measureCached(J,Q,$){let K=this.textWidthCache.get(Q);if(K!==void 0)return K;if(this.textWidthCache.size>400)this.textWidthCache.clear();let Z=Math.ceil(J.measureText($).width);return this.textWidthCache.set(Q,Z),Z}drawHudOverlay(J,Q,$,K,Z,U,H,W){J.setTransform(K,0,0,K,0,0),J.clearRect(0,0,Q,$);let X=this.labelCount>26?260:580,q=document.body.classList.contains("talking");J.font="700 12px ui-monospace, Menlo, monospace",J.textAlign="center",J.textBaseline="middle";for(let Y=0;Y<this.labelCount;Y++){let F=this.labelPool[Y];if(!F.name)continue;if(!F.isLocal&&!F.chat&&F.distSq>X)continue;let O=U.projectWorldToClientScratch(F.wx,F.wy,F.wz,Z);if(!O.visible)continue;let V=O.x-Z.left,R=O.y-Z.top;if(V<-80||V>Q+80||R<46||R>$+20)continue;J.lineJoin="round",J.lineWidth=4,J.strokeStyle="#2b2020",J.strokeText(F.name,V,R+0.5),J.fillStyle=F.isLocal?"#fde68a":F.isNpc?"#fffaf0":"#c9ecff",J.fillText(F.name,V,R+0.5)}J.font="600 11.5px system-ui, -apple-system, sans-serif";let N=(Y,F,O)=>{let V=O.length>52?`${O.slice(0,51)}…`:O,R=this.measureCached(J,`b:${V}`,V),D=Math.min(270,R+16),G=22,L=Math.round(Y-D/2),k=Math.round(F-22-12);J.fillStyle="#f7efdc",J.strokeStyle="#2b2020",J.lineWidth=1.25,J.beginPath(),J.roundRect(L,k,D,22,2),J.fill(),J.stroke(),J.beginPath(),J.moveTo(Y-4,k+22),J.lineTo(Y+4,k+22),J.lineTo(Y,k+22+5),J.closePath(),J.fill(),J.fillStyle="#1c1917",J.fillText(V,Y,k+11+0.5,D-10)};for(let Y=0;Y<this.labelCount;Y++){let F=this.labelPool[Y],O=F.chat?F.chat:F.thought?j1[Math.floor(H/350)%3]:F.talking&&!(q&&(F.isLocal||F.isNpc&&F.distSq<12))?"•••":"";if(!O)continue;let V=U.projectWorldToClientScratch(F.wx,F.wy+0.12,F.wz,Z);if(!V.visible)continue;let R=V.x-Z.left,D=V.y-Z.top;if(R<-120||R>Q+120||D<52||D>$)continue;N(R,D,O)}if(W)for(let Y=0;Y<W.length;Y++){let F=W[Y],O=U.projectWorldToClientScratch(F.wx,F.wy,F.wz,Z);if(!O.visible)continue;let V=O.x-Z.left,R=O.y-Z.top;if(V<-120||V>Q+120||R<52||R>$)continue;N(V,R,`${F.speaker}: ${F.text}`)}}dispose(){for(let J of this.pool)J.spriteGeo.dispose();this.pool.length=0,this.shadowGeo.dispose(),this.accGeo.dispose();for(let J of this.accMats.values())J.map?.dispose(),J.dispose();this.shadowMat.dispose(),this.fallbackMat.dispose();for(let J of this.rideAssets.geos)J.dispose();for(let J of this.rideAssets.mats)J.dispose();for(let J of this.rideAssets.texs)J.dispose()}}function aJ(J,Q=!1,$=!0){if(J.length===0)return null;let K=0,Z=0;for(let O=0;O<J.length;O++){let V=J[O],R=V.attributes.position;if(!R)continue;K+=R.count,Z+=V.index?V.index.count:R.count}if(K===0)return null;let U=new Float32Array(K*3),H=new Float32Array(K*3),W=$?new Float32Array(K*2):null,X=Q?new Float32Array(K*3):null,q=new Uint32Array(Z),N=0,Y=0;for(let O=0;O<J.length;O++){let V=J[O],R=V.attributes.position;if(!R)continue;let D=R.count;for(let L=0;L<D;L++){let k=(N+L)*3;U[k]=R.getX(L),U[k+1]=R.getY(L),U[k+2]=R.getZ(L)}let G=V.attributes.normal;if(G)for(let L=0;L<D;L++){let k=(N+L)*3;H[k]=G.getX(L),H[k+1]=G.getY(L),H[k+2]=G.getZ(L)}else for(let L=0;L<D;L++)H[(N+L)*3+1]=1;if(W){let L=V.attributes.uv;if(L)for(let k=0;k<D;k++){let M=(N+k)*2;W[M]=L.getX(k),W[M+1]=L.getY(k)}}if(X){let L=V.attributes.color;if(L)for(let k=0;k<D;k++){let M=(N+k)*3;X[M]=L.getX(k),X[M+1]=L.getY(k),X[M+2]=L.getZ(k)}else for(let k=0;k<D;k++){let M=(N+k)*3;X[M]=1,X[M+1]=1,X[M+2]=1}}if(V.index){let L=V.index;for(let k=0;k<L.count;k++)q[Y++]=L.getX(k)+N}else for(let L=0;L<D;L++)q[Y++]=N+L;N+=D}let F=new vJ;if(F.setAttribute("position",new jJ(U,3)),F.setAttribute("normal",new jJ(H,3)),W)F.setAttribute("uv",new jJ(W,2));if(X)F.setAttribute("color",new jJ(X,3));return F.setIndex(new jJ(q,1)),F}function y8(J,Q){let $=J.attributes.position.count,K=new B0(Q),Z=new Float32Array($*3);for(let U=0;U<$;U++)Z[U*3]=K.r,Z[U*3+1]=K.g,Z[U*3+2]=K.b;return J.setAttribute("color",new jJ(Z,3)),J}function PK(J,Q,$){let K=J.attributes.uv;if(!K)return J;for(let Z=0;Z<K.count;Z++)K.setXY(Z,K.getX(Z)*Q,K.getY(Z)*$);return K.needsUpdate=!0,J}function kJ(J){J.updateMatrixWorld(!0),J.traverse((Q)=>{Q.matrixAutoUpdate=!1})}function g1(J){return Boolean(J&&(J.endsWith("lotus_boat.png")||J.endsWith("ice_floe.png")||J.endsWith("yukari_gap_rift.png")))}function p1(J){return Boolean(J&&(J.endsWith("ice_floe.png")||J.endsWith("lotus_boat.png")||J.endsWith("geyser_vent.png")))}function m1(J){return Boolean(J&&(J.endsWith("floating_torii.png")||J.endsWith("gap_station.png")||J.endsWith("palanquin_anchor.png")||J.endsWith("dragon_statue.png")||J.endsWith("hisoutensoku_statue.png")||J.endsWith("hakurei_onsen.png")||J.endsWith("sunflower_arbor.png")||J.endsWith("festival_yagura.png")||J.endsWith("saigyou_gazebo.png")||J.endsWith("myouren_bell_pavilion.png")||J.endsWith("scarlet_gatehouse.png")))}function u1(J){return Boolean(J&&(J.endsWith("torii_gate.png")||J.endsWith("garden_fence.png")||J.endsWith("festival_dango_stall.png")||J.endsWith("kingyo_stall.png")||J.endsWith("suzunaan_bookstall.png")||J.endsWith("terakoya_desk.png")||J.endsWith("outside_vending.png")||J.endsWith("ema_wish_rack.png")||J.endsWith("notice_board.png")||J.endsWith("kappa_waterwheel.png")||J.endsWith("boat_pier.png")||J.endsWith("fishing_deck.png")))}function d1(J){return Boolean(J&&(J.endsWith("hakurei_onsen.png")||J.endsWith("sunflower_arbor.png")))}class TK{textures;group=new j0;lightAnchors=[];dragonEyeMat=new f0({color:16777215});buildVersion=0;buildingsGroup=new j0;propsGroup=new j0;doorsGroup=new j0;clickRingMesh;clickRingMat;flatBobbers=[];billboardUniforms=[];doorMats=[];doorChevronsInst=null;builtWorldVer=-1;builtSpriteVer=-1;builtDoorsVer=-1;shadowGeo=new G9(0.5,14);windowGroup=new j0;windowMats=[];windowTextures=[];shadowMat=new f0({color:592656,transparent:!0,opacity:0.27,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});ownedGeos=[];ownedMats=[];ownedInstanced=[];doorGeos=[];bespokeBuilder=null;onBeforeRebuild=null;constructor(J){this.textures=J;this.group.name="Entities3D",this.shadowGeo.rotateX(-Math.PI/2),this.group.add(this.buildingsGroup),this.group.add(this.propsGroup),this.group.add(this.doorsGroup);let Q=new Y9(0.18,0.34,24);Q.rotateX(-Math.PI/2),this.clickRingMat=new f0({color:16777215,transparent:!0,opacity:0,side:zJ,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),this.clickRingMesh=new b(Q,this.clickRingMat),this.clickRingMesh.visible=!1,this.clickRingMesh.renderOrder=5,this.group.add(this.clickRingMesh,this.windowGroup)}setBespokeLandmarkBuilder(J,Q){this.bespokeBuilder=J,this.onBeforeRebuild=Q??null,this.builtWorldVer=-1}clearGroup(J){while(J.children.length>0)J.remove(J.children[0])}disposeOwned(){for(let J of this.ownedInstanced)J.dispose();for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();this.ownedInstanced.length=0,this.ownedGeos.length=0,this.ownedMats.length=0}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}addWindowPane(J,Q,$,K,Z){let U=xH(J,Q);if(!U)return;let H=new MJ(U);H.colorSpace=AJ,H.magFilter=H.minFilter=i0,H.generateMipmaps=!1;let W=this.trackMat(new f0({map:H,transparent:!0,opacity:0,depthWrite:!1})),X=Q.w/WJ,q=Q.h/WJ,N=new b(this.trackGeo(new GJ(X,q)),W);N.position.set($,K+q*0.5,Z+0.012),kJ(N),this.windowTextures.push(H),this.windowMats.push(W),this.windowGroup.add(N)}trackInst(J){return this.ownedInstanced.push(J),J}ensureBuilt(J,Q,$,K,Z){let U=$.loadedVersion,H=hH();if(this.builtDoorsVer!==H)this.builtDoorsVer=H,this.rebuildDoors();if(this.builtWorldVer===Z&&this.builtSpriteVer===U)return;this.builtWorldVer=Z,this.builtSpriteVer=U,this.buildVersion++,this.clearGroup(this.buildingsGroup),this.clearGroup(this.propsGroup),this.clearGroup(this.windowGroup);for(let M of this.windowTextures)M.dispose();this.windowTextures.length=0,this.windowMats.length=0,this.disposeOwned(),this.onBeforeRebuild?.(),this.flatBobbers.length=0,this.billboardUniforms.length=0,this.lightAnchors.length=0;let W=[],X=[],q=[],N=new Map,Y=[],F=[],O=[],V=[],R=new Map,D=new Map,G=new Map,L=new EJ,k=(M,B,_,E,A)=>{L.position.set(M,B,_),L.rotation.set(0,0,0),L.scale.set(E,1,A),L.updateMatrix(),W.push(L.matrix.clone())};for(let M=0;M<J.length;M++){let B=J[M],_=B.sprite;if(!_)continue;let E=$.get(_),A=KJ(B.x+(B.offX??0)),C=QJ(B.y+(B.offY??0)),j=this.tileBaseY(B.x,B.y,K);if(this.bespokeBuilder){let Z0=this.bespokeBuilder(B,A,j,C,E,this.textures);if(Z0){if(kJ(Z0),this.buildingsGroup.add(Z0),this.collectLightAnchor(_,A,j,C),E&&!_.endsWith("scarlet_clock_tower.png"))this.addWindowPane(_,E,A,j,C+0.46);continue}}if(!E)continue;let P=B.footprint??[[0,0]],w=0,p=0,S=0,u=0;for(let[Z0,K0]of P){if(Z0<w)w=Z0;if(Z0>p)p=Z0;if(K0<S)S=K0;if(K0>u)u=K0}let s=Math.max(1,p-w+1),f=Math.max(1.4,u-S+1),d=QJ(B.y+S+(B.offY??0))+0.42,g=d-f*0.5,m=E.w/WJ,e=E.h/WJ,q0=d1(_)?C-0.14:d+0.04,a=new GJ(m,e);this.textures.applySpriteRefUV(a,E,Boolean(B.flipX)),a.translate(A,j+e*0.5,q0);let r=N.get(E.img);if(!r)r=[],N.set(E.img,r);if(r.push(a),this.addWindowPane(_,E,A,j,q0),_.endsWith("dragon_statue.png"))for(let[Z0,K0]of gH){let X0=new b(this.trackGeo(new GJ(3/WJ,2/WJ)),this.dragonEyeMat);X0.position.set(A+(Z0+1.5-E.w/2)/WJ,j+(E.h-K0-1)/WJ,q0+0.02),this.buildingsGroup.add(X0)}if(!m1(_)){let Z0=this.textures.sampleBuildingPalette(_,E),K0=Math.max(1.2,Math.min(m*0.86,s*0.94)),X0=Math.max(1.35,f*0.92),J0=e*0.52,H0=e*0.28,D0=A,k0=X0+0.06,h0=Math.min(g-0.04,d-0.04-k0*0.5),g0=new N0(K0+0.14,0.16,k0);g0.translate(D0,j+0.08,h0),Y.push(g0);let o0=Math.min(g-0.06,d-0.04-X0*0.5),d0=new N0(K0,J0,X0);PK(d0,Math.max(1,Math.round(K0*0.5)),1),y8(d0,Z0.wallHex),d0.translate(D0,j+0.12+J0*0.5,o0),F.push(d0);let ZJ=Math.max(0.28,Math.min(K0,X0)*0.28),DJ=Math.max(K0,X0)*0.74,c0=new p0(ZJ,DJ,H0,4,1);c0.rotateY(Math.PI/4);let OJ=(K0+0.34)/(Math.max(K0,X0)*1.04),CJ=(X0+0.12)/(Math.max(K0,X0)*1.04);c0.scale(OJ,1,CJ);let fJ=DJ*Math.SQRT1_2*CJ,SJ=Math.min(o0,d-0.04-fJ);PK(c0,Math.max(1,Math.round(K0*0.65)),Math.max(1,Math.round(X0*0.65))),y8(c0,Z0.roofHex),c0.translate(D0,j+0.12+J0+H0*0.48,SJ),O.push(c0);let x=Math.max(0.4,ZJ*1.35*OJ),RJ=new N0(x,0.11,0.16);y8(RJ,Z0.accentHex),RJ.translate(D0,j+0.12+J0+H0+0.02,SJ),V.push(RJ),k(D0,j+0.014,g,K0*1.12,X0*1.12)}else k(A,j+0.014,d-0.35,Math.max(1.2,m*0.72),Math.max(1,f*0.7));this.collectLightAnchor(_,A,j,d)}for(let[M,B]of N){let _=aJ(B,!1,!0);for(let E of B)E.dispose();if(_){let E=new b(this.trackGeo(_),this.textures.getLitAtlasMaterial(M,"bldg"));E.castShadow=!1,E.receiveShadow=!1,kJ(E),this.buildingsGroup.add(E)}}if(Y.length>0){let M=aJ(Y,!1,!1);for(let B of Y)B.dispose();if(M){let B=this.trackMat(new u0({color:6709594})),_=new b(this.trackGeo(M),B);_.receiveShadow=!0,kJ(_),this.buildingsGroup.add(_)}}if(F.length>0){let M=aJ(F,!0,!0);for(let B of F)B.dispose();if(M){let B=this.trackMat(new u0({map:this.textures.getNeutralWallTexture(),vertexColors:!0})),_=new b(this.trackGeo(M),B);_.castShadow=!0,_.receiveShadow=!0,kJ(_),this.buildingsGroup.add(_)}}if(O.length>0){let M=aJ(O,!0,!0);for(let B of O)B.dispose();if(M){let B=this.trackMat(new u0({map:this.textures.getNeutralRoofTexture(),vertexColors:!0})),_=new b(this.trackGeo(M),B);_.castShadow=!0,_.receiveShadow=!0,kJ(_),this.buildingsGroup.add(_)}}if(V.length>0){let M=aJ(V,!0,!1);for(let B of V)B.dispose();if(M){let B=this.trackMat(new u0({vertexColors:!0})),_=new b(this.trackGeo(M),B);kJ(_),this.buildingsGroup.add(_)}}for(let M=0;M<Q.length;M++){let B=Q[M],_=B.sprite;if(!_)continue;let E=KJ(B.x+(B.offX??0)),A=QJ(B.y+(B.offY??0)),C=this.tileBaseY(B.x,B.y,K);if(_.endsWith("wooden_bench.png")){X.push({wx:E,by:C,wz:A}),k(E,C+0.014,A,1.32,0.56);continue}if(_.endsWith("kappa_cable_tower.png")){q.push({wx:E,by:C,wz:A});continue}let j=$.get(_);if(this.bespokeBuilder){let d=this.bespokeBuilder(B,E,C,A,j,this.textures);if(d){kJ(d),this.propsGroup.add(d),this.collectLightAnchor(_,E,C,A);continue}}if(!j)continue;let P=j.w/WJ,w=j.h/WJ,p=p1(_),S=g1(_),u=_.endsWith("yukari_gap_rift.png"),s=((B.x*73+B.y*137+M*19&31)-15.5)*0.0029,f=A+s;if(p){let d=new GJ(P,w);this.textures.applySpriteRefUV(d,j,Boolean(B.flipX)),d.rotateX(-Math.PI/2);let g=C<IJ-0.05?C+0.068:C+0.038;if(S){let m=new b(this.trackGeo(d),this.textures.getFlatDecalAtlasMaterial(j.img));m.position.set(E,g,A),m.renderOrder=4,this.propsGroup.add(m),this.flatBobbers.push({mesh:m,baseY:g,phase:B.x*0.9+B.y*0.5})}else{d.translate(E,g,A);let m=D.get(j.img);if(!m)m=[],D.set(j.img,m);m.push(d)}}else if(u1(_)){let d=_.endsWith("notice_board.png")||_.endsWith("ema_wish_rack.png")?0.08:0,g=new GJ(P,w);this.textures.applySpriteRefUV(g,j,Boolean(B.flipX)),g.translate(E,C+w*0.5,f+d);let m=R.get(j.img);if(!m)m=[],R.set(j.img,m);if(m.push(g),!u&&C>=IJ-0.05)k(E,C+0.014,A,Math.max(0.45,P*0.58),Math.max(0.38,P*0.4))}else{let d=this.textures.getDrawableDimensions(j.img),g=0.25/d.w,m=0.25/d.h,e=j.sx/d.w+g,q0=(j.sx+j.w)/d.w-g;if(B.flipX){let K0=e;e=q0,q0=K0}let a=j.sy/d.h+m,r=(j.sy+j.h)/d.h-m,Z0=G.get(j.img);if(!Z0)Z0=[],G.set(j.img,Z0);if(Z0.push({wx:E,wy:C+w*0.5,wz:f,w:P,h:w,u0:e,vTop:a,u1:q0,vBot:r,bobPhase:S?B.x*0.9+B.y*0.4:-1000,unlit:u}),!u&&C>=IJ-0.05&&K&&oJ(K,B.x,B.y)!=="R")k(E,C+0.014,A,Math.max(0.45,P*0.56),Math.max(0.38,P*0.4))}this.collectLightAnchor(_,E,C,A)}for(let[M,B]of R){let _=aJ(B,!1,!0);for(let E of B)E.dispose();if(_){let E=new b(this.trackGeo(_),this.textures.getLitAtlasMaterial(M,"prop"));E.castShadow=!1,E.receiveShadow=!1,kJ(E),this.propsGroup.add(E)}}for(let[M,B]of D){let _=aJ(B,!1,!0);for(let E of B)E.dispose();if(_){let E=new b(this.trackGeo(_),this.textures.getFlatDecalAtlasMaterial(M));E.renderOrder=4,E.castShadow=!1,E.receiveShadow=!1,kJ(E),this.propsGroup.add(E)}}for(let[M,B]of G){let _=B.filter((A)=>!A.unlit),E=B.filter((A)=>A.unlit);if(_.length>0)this.emitInstancedBillboards(M,_,!1);if(E.length>0)this.emitInstancedBillboards(M,E,!0)}if(X.length>0)this.emitInstancedBenches(X);if(q.length>0)this.emitInstancedCableTowers(q);if(W.length>0){let M=this.trackInst(new yJ(this.shadowGeo,this.shadowMat,W.length));for(let B=0;B<W.length;B++)M.setMatrixAt(B,W[B]);M.renderOrder=1,M.frustumCulled=!1,kJ(M),this.propsGroup.add(M)}}emitInstancedBillboards(J,Q,$){let K=Q.length;if(K===0)return;let Z=this.trackGeo(new GJ(1,1)),U=new Float32Array(K*2),H=new Float32Array(K*4),W=new Float32Array(K);for(let O=0;O<K;O++){let V=Q[O];U[O*2]=V.w,U[O*2+1]=V.h,H[O*4]=V.u0,H[O*4+1]=V.vTop,H[O*4+2]=V.u1,H[O*4+3]=V.vBot,W[O]=V.bobPhase}Z.setAttribute("aSize",new Z8(U,2)),Z.setAttribute("aUvRect",new Z8(H,4)),Z.setAttribute("aBobPhase",new Z8(W,1));let X={uCamYaw:{value:0},uBobTime:{value:0}};this.billboardUniforms.push(X);let q=this.textures.getTextureForDrawable(J),N=this.trackMat($?new f0({map:q,alphaTest:0.42,transparent:!1,side:zJ}):new u0({map:q,alphaTest:0.42,transparent:!1,side:zJ}));N.onBeforeCompile=(O)=>{O.uniforms.uCamYaw=X.uCamYaw,O.uniforms.uBobTime=X.uBobTime;let V=`attribute vec2 aSize;
attribute vec4 aUvRect;
attribute float aBobPhase;
uniform float uCamYaw;
uniform float uBobTime;
`+O.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
             #ifdef USE_MAP
               vMapUv = vec2(mix(aUvRect.x, aUvRect.z, uv.x), mix(aUvRect.w, aUvRect.y, uv.y));
             #endif`).replace("#include <begin_vertex>",`vec3 transformed = vec3(position.x * aSize.x, position.y * aSize.y, 0.0);
             float _cy = cos(uCamYaw);
             float _sy = sin(uCamYaw);
             transformed.xz = vec2(transformed.x * _cy, -transformed.x * _sy);
             if (aBobPhase > -900.0) transformed.y += sin(uBobTime + aBobPhase) * 0.055;`);if(!$)V=V.replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(sin(uCamYaw), 0.0, cos(uCamYaw));");O.vertexShader=V},N.customProgramCacheKey=()=>$?"hd2d_inst_billboard_unlit_v1":"hd2d_inst_billboard_v1";let Y=this.trackInst(new yJ(Z,N,K)),F=new EJ;for(let O=0;O<K;O++){let V=Q[O];F.position.set(V.wx,V.wy,V.wz),F.rotation.set(0,0,0),F.scale.set(1,1,1),F.updateMatrix(),Y.setMatrixAt(O,F.matrix)}Y.castShadow=!1,Y.receiveShadow=!1,Y.frustumCulled=!1,kJ(Y),this.propsGroup.add(Y)}emitInstancedBenches(J){let Q=[],$=new N0(1.24,0.06,0.16);$.translate(0,0.34,0.08);let K=new N0(1.24,0.06,0.16);K.translate(0,0.34,-0.1);let Z=new N0(1.24,0.11,0.05);Z.rotateX(-0.14),Z.translate(0,0.54,-0.2);let U=new N0(1.24,0.11,0.05);U.rotateX(-0.14),U.translate(0,0.68,-0.22),Q.push($,K,Z,U);let H=[];for(let N of[-0.52,0.52]){let Y=new N0(0.06,0.34,0.06);Y.translate(N,0.17,0.14);let F=new N0(0.06,0.72,0.06);F.translate(N,0.36,-0.18);let O=new N0(0.06,0.05,0.38);O.translate(N,0.48,-0.02),H.push(Y,F,O)}let W=aJ(Q,!1,!1),X=aJ(H,!1,!1);for(let N of Q)N.dispose();for(let N of H)N.dispose();let q=new EJ;if(W){let N=this.trackMat(new u0({color:10117684})),Y=this.trackInst(new yJ(this.trackGeo(W),N,J.length));for(let F=0;F<J.length;F++){let O=J[F];q.position.set(O.wx,O.by,O.wz),q.rotation.set(0,0,0),q.scale.set(1,1,1),q.updateMatrix(),Y.setMatrixAt(F,q.matrix)}Y.castShadow=!0,Y.receiveShadow=!0,Y.frustumCulled=!1,kJ(Y),this.propsGroup.add(Y)}if(X){let N=this.trackMat(new u0({color:3359061})),Y=this.trackInst(new yJ(this.trackGeo(X),N,J.length));for(let F=0;F<J.length;F++){let O=J[F];q.position.set(O.wx,O.by,O.wz),q.rotation.set(0,0,0),q.scale.set(1,1,1),q.updateMatrix(),Y.setMatrixAt(F,q.matrix)}Y.castShadow=!1,Y.receiveShadow=!0,Y.frustumCulled=!1,kJ(Y),this.propsGroup.add(Y)}}emitInstancedCableTowers(J){let K=new N0(1.25,0.22,1.15);K.translate(0,0.11,0);let Z=[];for(let[O,V]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let R=new N0(0.11,4.1,0.11);R.rotateZ(O*0.055),R.rotateX(-V*0.055),R.translate(O*0.3,2.23,V*0.3),Z.push(R)}for(let O of[0.3,0.62,0.9]){let V=1.08-O*0.34,R=new N0(0.76*V,0.09,0.76*V);R.translate(0,0.2+4.1*O,0),Z.push(R)}let U=aJ(Z,!1,!1);for(let O of Z)O.dispose();let H=[],W=new N0(0.98,0.14,0.24);W.translate(0,4.35,0),H.push(W);let X=new p0(0.32,0.32,0.1,12);X.rotateX(Math.PI/2),X.translate(0,4.43,0),H.push(X);for(let O of[-0.38,0.38]){let V=new p0(0.18,0.18,0.08,10);V.rotateX(Math.PI/2),V.translate(O,4.39,0),H.push(V)}let q=aJ(H,!1,!1);for(let O of H)O.dispose();let N=new LJ(0.15,8,6);N.translate(-0.46,1.65,0.32);let Y=new EJ,F=(O,V,R)=>{if(!O)return;let D=this.trackInst(new yJ(this.trackGeo(O),this.trackMat(V),J.length));for(let G=0;G<J.length;G++){let L=J[G];Y.position.set(L.wx,L.by,L.wz),Y.rotation.set(0,0,0),Y.scale.set(1,1,1),Y.updateMatrix(),D.setMatrixAt(G,Y.matrix)}D.castShadow=R,D.receiveShadow=!0,D.frustumCulled=!1,kJ(D),this.propsGroup.add(D)};F(K,new u0({color:8737580}),!0),F(U,new u0({color:6044190}),!0),F(q,new x0({color:14251782,roughness:0.35,metalness:0.65}),!1),F(N,new f0({color:3462041}),!1)}rebuildDoors(){for(let X of this.doorsGroup.children)if(X instanceof yJ)X.dispose();this.clearGroup(this.doorsGroup);for(let X of this.doorGeos)X.dispose();for(let X of this.doorMats)X.dispose();this.doorGeos.length=0,this.doorMats.length=0,this.doorChevronsInst=null;let J=[];for(let X of fH)if(X.buildingId)J.push(X.returnDoor);for(let X of bH())J.push({x:X.door.x,y:X.door.y});if(J.length===0)return;let Q=new GJ(0.76,0.5);Q.rotateX(-Math.PI/2);let $=new mJ(0.16,0.28,4);$.rotateX(-Math.PI/2),this.doorGeos.push(Q,$);let K=new f0({color:16436245,transparent:!0,opacity:0.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Z=new f0({color:16707722,transparent:!0,opacity:0.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.doorMats.push(K,Z);let U=new yJ(Q,K,J.length),H=new yJ($,Z,J.length),W=new EJ;for(let X=0;X<J.length;X++){let q=J[X],N=KJ(q.x),Y=QJ(q.y);W.position.set(N,0.03,Y),W.rotation.set(0,0,0),W.scale.set(1,1,1),W.updateMatrix(),U.setMatrixAt(X,W.matrix),W.position.set(N,0.05,Y-0.04),W.updateMatrix(),H.setMatrixAt(X,W.matrix)}U.renderOrder=3,H.renderOrder=4,U.frustumCulled=!1,H.frustumCulled=!1,kJ(U),this.doorsGroup.add(U,H),this.doorChevronsInst=H}tileBaseY(J,Q,$){if(!$)return IJ;let K=oJ($,J,Q);if(K==="W")return F9;if(K==="B"||K==="R")return A9;return IJ}collectLightAnchor(J,Q,$,K){if(J.endsWith("paper_lantern_post.png"))this.lightAnchors.push({x:Q,y:$+1.35,z:K,color:16762477,intensity:1,kind:"lantern"});else if(J.endsWith("stone_lantern.png"))this.lightAnchors.push({x:Q,y:$+0.85,z:K,color:16766340,intensity:0.78,kind:"lantern"});else if(J.endsWith("autumn_bonfire.png"))this.lightAnchors.push({x:Q,y:$+0.7,z:K,color:16743209,intensity:1.5,kind:"bonfire"});else if(J.endsWith("witch_cauldron.png"))this.lightAnchors.push({x:Q,y:$+0.65,z:K,color:12616956,intensity:1.1,kind:"cauldron"});else if(J.endsWith("outside_vending.png"))this.lightAnchors.push({x:Q,y:$+1,z:K+0.25,color:8246268,intensity:1.15,kind:"vending"});else if(J.endsWith("festival_dango_stall.png")||J.endsWith("kingyo_stall.png")||J.endsWith("festival_yagura.png")||J.endsWith("mystia_izakaya.png"))this.lightAnchors.push({x:Q,y:$+1.5,z:K+0.2,color:16628340,intensity:1.25,kind:"stall"})}update(J,Q,$,K,Z=null,U=0){for(let X=0;X<this.windowMats.length;X++)this.windowMats[X].opacity=U;this.windowGroup.visible=U>0.02;let H=Q*0.0022;for(let X=0;X<this.billboardUniforms.length;X++){let q=this.billboardUniforms[X];q.uCamYaw.value=$,q.uBobTime.value=H}for(let X=0;X<this.flatBobbers.length;X++){let q=this.flatBobbers[X];q.mesh.position.y=q.baseY+Math.sin(H+q.phase)*0.022}let W=0.55+0.35*Math.sin(Q*0.005);if(this.doorMats.length>=2)this.doorMats[0].opacity=W*0.28,this.doorMats[1].opacity=W*0.92;if(this.doorChevronsInst)this.doorChevronsInst.position.y=Math.abs(Math.sin(Q*0.005))*0.035;if(K&&J<K.until){let X=Math.max(0,Math.min(1,(K.until-J)/450)),q=0.7+(1-X)*1.15,Y=(Z?oJ(Z,K.x,K.y):"")==="B"?A9+0.048:0.048;this.clickRingMesh.visible=!0,this.clickRingMesh.position.set(KJ(K.x),Y,QJ(K.y)),this.clickRingMesh.scale.setScalar(q),this.clickRingMat.color.setHex(K.ok?16777215:15680580),this.clickRingMat.opacity=X*0.9}else this.clickRingMesh.visible=!1}dispose(){for(let J of this.windowTextures)J.dispose();for(let J of this.doorsGroup.children)if(J instanceof yJ)J.dispose();this.clearGroup(this.buildingsGroup),this.clearGroup(this.propsGroup),this.clearGroup(this.doorsGroup),this.disposeOwned();for(let J of this.doorGeos)J.dispose();for(let J of this.doorMats)J.dispose();this.doorGeos.length=0,this.doorMats.length=0,this.dragonEyeMat.dispose(),this.shadowGeo.dispose(),this.shadowMat.dispose(),this.clickRingMesh.geometry.dispose(),this.clickRingMat.dispose()}}var l1=[15680580,16347926,16436245,2278750,3718648,6514417,14239471],c1=8,pH=180,mH=48;class wK{group=new j0;spellRings=[];spellOrbs;trailOrbs;flandreWings;rabbits=[];kois=[];dolls=[];myons=[];crows=[];periscopeGroup;wakasagiRing;dummy=new EJ;tmpColor=new B0;ownedGeos=[];ownedMats=[];constructor(){this.group.name="Fx3D";let J=this.trackGeo(new T8(1,0.055,8,28));J.rotateX(Math.PI/2);for(let D=0;D<c1;D++){let G=this.trackMat(new f0({color:16007006,transparent:!0,opacity:0,blending:X9,depthWrite:!1})),L=new b(J,G);L.visible=!1,this.group.add(L),this.spellRings.push({mesh:L,mat:G})}let Q=this.trackGeo(new L9(0.16,0)),$=this.trackMat(new f0({color:16777215,transparent:!0,opacity:0.94,blending:X9,depthWrite:!1}));this.spellOrbs=new yJ(Q,$,pH),this.spellOrbs.frustumCulled=!1,this.spellOrbs.count=0,this.group.add(this.spellOrbs);let K=this.trackGeo(new L9(0.11,0)),Z=this.trackMat(new f0({color:16777215,transparent:!0,opacity:0.9,blending:X9,depthWrite:!1}));this.trailOrbs=new yJ(K,Z,mH),this.trailOrbs.frustumCulled=!1,this.trailOrbs.count=0,this.group.add(this.trailOrbs),this.flandreWings=new j0;let U=this.trackGeo(new L9(0.11,0)),H=this.trackMat(new f0({color:1973067})),W=this.trackGeo(new N0(1.5,0.035,0.035)),X=new b(W,H);X.position.set(0,0.72,-0.18),this.flandreWings.add(X);for(let D=-1;D<=1;D+=2)for(let G=0;G<7;G++){let L=this.trackMat(new f0({color:l1[G],transparent:!0,opacity:0.92})),k=new b(U,L);k.position.set(D*(0.28+G*0.14),0.56+Math.sin(G/6*Math.PI)*0.28,-0.2),k.scale.set(0.75,1.35,0.75),this.flandreWings.add(k)}this.flandreWings.visible=!1,this.group.add(this.flandreWings),this.periscopeGroup=new j0;let q=this.trackMat(new x0({color:14251782,roughness:0.35,metalness:0.65})),N=this.trackMat(new f0({color:3718648})),Y=new b(this.trackGeo(new p0(0.08,0.09,0.85,8)),q);Y.position.set(0,0.4,0);let F=new b(this.trackGeo(new N0(0.24,0.18,0.18)),q);F.position.set(0.06,0.82,0);let O=new b(this.trackGeo(new LJ(0.075,8,6)),N);O.position.set(0.18,0.82,0),this.periscopeGroup.add(Y,F,O),this.periscopeGroup.visible=!1,this.group.add(this.periscopeGroup);let V=this.trackGeo(new Y9(0.46,0.58,22));V.rotateX(-Math.PI/2);let R=this.trackMat(new f0({color:6809849,transparent:!0,opacity:0.62,blending:X9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));this.wakasagiRing=new b(V,R),this.wakasagiRing.visible=!1,this.wakasagiRing.renderOrder=2,this.group.add(this.wakasagiRing)}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}ensureRabbitPool(J){if(this.rabbits.length>=J)return;let Q=this.trackMat(new u0({color:16317180})),$=this.trackMat(new u0({color:16361684})),K=this.trackGeo(new LJ(0.18,8,6)),Z=this.trackGeo(new LJ(0.13,8,6)),U=this.trackGeo(new N0(0.05,0.22,0.05)),H=this.trackGeo(new LJ(0.07,6,5));while(this.rabbits.length<J){let W=new j0,X=new b(K,Q);X.scale.set(1.15,0.9,0.95),X.position.set(0,0.16,0);let q=new b(Z,Q);q.position.set(0.14,0.28,0);let N=new b(U,$);N.position.set(0.12,0.44,-0.05);let Y=new b(U,$);Y.position.set(0.12,0.44,0.05);let F=new b(H,Q);F.position.set(-0.2,0.16,0),W.add(X,q,N,Y,F),this.group.add(W),this.rabbits.push({root:W})}}ensureKoiPool(J,Q){if(this.kois.length>=J)return;let $=this.trackGeo(new mJ(0.11,0.42,6));$.rotateZ(-Math.PI/2);let K=this.trackGeo(new mJ(0.09,0.18,4));K.rotateZ(Math.PI/2);while(this.kois.length<J){let Z=this.kois.length,U=new j0,H=this.trackMat(new u0({color:Q?.[Z]?.color??16347926})),W=new b($,H),X=new b(K,H);X.position.set(-0.24,0,0),U.add(W,X),this.group.add(U),this.kois.push({root:U,bodyMat:H})}}ensureDollPool(J){if(this.dolls.length>=J)return;let Q=this.trackMat(new u0({color:16638023})),$=this.trackGeo(new mJ(0.16,0.34,8)),K=this.trackGeo(new LJ(0.11,8,6));while(this.dolls.length<J){let Z=new j0,U=this.trackMat(new u0({color:this.dolls.length%2===0?3900150:15485081})),H=new b($,U);H.position.set(0,0.17,0);let W=new b(K,Q);W.position.set(0,0.4,0),Z.add(H,W),this.group.add(Z),this.dolls.push({root:Z})}}ensureMyonPool(J){if(this.myons.length>=J)return;let Q=this.trackGeo(new LJ(0.16,10,8)),$=this.trackMat(new f0({color:15661311,transparent:!0,opacity:0.88}));while(this.myons.length<J){let K=new j0;K.rotation.order="YXZ";for(let[Z,U,H]of[[0,0,1],[0.15,0.03,0.78],[0.29,0.08,0.55],[0.41,0.15,0.36],[0.5,0.24,0.2]]){let W=new b(Q,$);W.position.set(0,U,Z),W.scale.setScalar(H),K.add(W)}this.group.add(K),this.myons.push(K)}}ensureCrowPool(J){if(this.crows.length>=J)return;let Q=this.trackMat(new u0({color:1579035})),$=this.trackGeo(new N0(0.42,0.12,0.18)),K=this.trackGeo(new N0(0.22,0.04,0.46));while(this.crows.length<J){let Z=new j0,U=new b($,Q),H=new b(K,Q);H.position.set(0,0.02,-0.26);let W=new b(K,Q);W.position.set(0,0.02,0.26),Z.add(U,H,W),this.group.add(Z),this.crows.push({root:Z,wingL:H,wingR:W})}}update(J,Q,$,K,Z,U,H,W,X){if(H){let q=H.get3DState();for(let Y=0;Y<this.spellRings.length;Y++){let F=this.spellRings[Y],O=q.rings[Y];if(!O||!O.active){F.mesh.visible=!1;continue}let V=Math.min(1,O.age/Math.max(0.01,O.maxAge)),R=F6(O.px,O.py,$),D=SK[O.styleIdx]??SK[0];F.mesh.visible=!0,F.mesh.position.set(R.x,0.35+V*1.4,R.z),F.mesh.scale.setScalar(0.35+V*2.8),F.mat.color.set(D.ringColor),F.mat.opacity=(1-V)*0.88}let N=0;for(let Y=0;Y<q.particles.length&&N<pH;Y++){let F=q.particles[Y];if(!F.active)continue;let O=Math.min(1,F.age/Math.max(0.01,F.maxAge)),V=F6(F.px,F.py,$),R=0.65+Math.sin(O*Math.PI)*2.35+Y%5*0.14;this.dummy.position.set(V.x,R,V.z),this.dummy.rotation.set(O*4,O*5+Y,0);let D=Math.max(0.1,(1-O*0.75)*(0.75+F.size*0.08));this.dummy.scale.setScalar(D),this.dummy.updateMatrix(),this.spellOrbs.setMatrixAt(N,this.dummy.matrix),this.tmpColor.set(F.color),this.spellOrbs.setColorAt(N,this.tmpColor),N++}if(this.spellOrbs.count=N,N>0){if(this.spellOrbs.instanceMatrix.needsUpdate=!0,this.spellOrbs.instanceColor)this.spellOrbs.instanceColor.needsUpdate=!0}}else{for(let q of this.spellRings)q.mesh.visible=!1;this.spellOrbs.count=0}if(W){let q=W.getTrail(),N=W.get3DTrailParticles(),Y=0;for(let F=0;F<N.length&&Y<mH;F++){let O=N[F];if(!O.active)continue;let V=Math.min(1,O.age/Math.max(0.01,O.maxAge)),R=F6(O.px,O.py,$);this.dummy.position.set(R.x,0.32+V*0.95,R.z),this.dummy.rotation.set(0,J*0.005+F,V*2),this.dummy.scale.setScalar(Math.max(0.15,(1-V)*1.15)),this.dummy.updateMatrix(),this.trailOrbs.setMatrixAt(Y,this.dummy.matrix),this.tmpColor.set(O.color),this.trailOrbs.setColorAt(Y,this.tmpColor),Y++}if(this.trailOrbs.count=Y,Y>0){if(this.trailOrbs.instanceMatrix.needsUpdate=!0,this.trailOrbs.instanceColor)this.trailOrbs.instanceColor.needsUpdate=!0}if(q==="flandre"&&!U)this.flandreWings.visible=!0,this.flandreWings.position.set(KJ(K),IJ+Math.sin(J*0.005)*0.06,QJ(Z)),this.flandreWings.rotation.y=Q;else this.flandreWings.visible=!1}else this.trailOrbs.count=0,this.flandreWings.visible=!1;if(X){let q=X.get3DState(),N=32;this.ensureRabbitPool(q.rabbits.length);for(let Y=0;Y<q.rabbits.length;Y++){let F=q.rabbits[Y],O=this.rabbits[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){O.root.visible=!1;continue}O.root.visible=!0;let V=F.hopping?Math.min(1,F.hopAge/Math.max(0.05,F.hopDur)):0,R=F.hopping?Math.sin(V*Math.PI)*0.42:0;O.root.position.set(KJ(F.x),IJ+R,QJ(F.y)),O.root.rotation.y=F.facingX>=0?0:Math.PI}this.ensureKoiPool(q.kois.length,q.kois);for(let Y=0;Y<q.kois.length;Y++){let F=q.kois[Y],O=this.kois[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){O.root.visible=!1;continue}O.root.visible=!0,O.root.position.set(KJ(F.x),F9+0.035,QJ(F.y)),O.root.rotation.y=-F.heading}if(q.periscope.active){let Y=KJ(q.periscope.x),F=QJ(q.periscope.y),O=Math.min(1,q.periscope.age/Math.max(0.1,q.periscope.dur)),V=Math.sin(O*Math.PI);this.periscopeGroup.visible=!0,this.periscopeGroup.position.set(Y,F9-0.35+V*0.65,F),this.periscopeGroup.rotation.y=Math.sin(J*0.003)*1.4}else this.periscopeGroup.visible=!1;if(q.wakasagi.active){let Y=KJ(q.wakasagi.x),F=QJ(q.wakasagi.y),O=Math.min(1,q.wakasagi.age/Math.max(0.1,q.wakasagi.dur)),V=Math.sin(O*Math.PI);this.wakasagiRing.visible=!0,this.wakasagiRing.position.set(Y,F9+0.045,F),this.wakasagiRing.scale.setScalar(0.65+V*1.45)}else this.wakasagiRing.visible=!1;this.ensureDollPool(q.dolls.length);for(let Y=0;Y<q.dolls.length;Y++){let F=q.dolls[Y],O=this.dolls[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){O.root.visible=!1;continue}O.root.visible=!0,O.root.position.set(KJ(F.x),0.72+Math.sin(J*0.004+F.phase)*0.16,QJ(F.y)),O.root.rotation.y=J*0.0025+Y}this.ensureMyonPool(q.myons.length);for(let Y=0;Y<q.myons.length;Y++){let F=q.myons[Y],O=this.myons[Y];if(Math.abs(F.x-K)>32||Math.abs(F.y-Z)>32){O.visible=!1;continue}O.visible=!0,O.position.set(KJ(F.x),0.95+Math.sin(J*0.003+F.phase)*0.32,QJ(F.y));let V=F.speed>=0?1:-1;O.rotation.y=Math.atan2(Math.sin(F.angle)*V,Math.cos(F.angle)*V),O.scale.setScalar(0.92+0.12*Math.sin(J*0.005+F.phase))}this.ensureCrowPool(q.crows.length);for(let Y=0;Y<q.crows.length;Y++){let F=q.crows[Y],O=this.crows[Y];if(Math.abs(F.x-K)>42||Math.abs(F.y-Z)>42){O.root.visible=!1;continue}O.root.visible=!0,O.root.position.set(KJ(F.x),6.2+Math.sin(J*0.002+Y)*0.45,QJ(F.y)),O.root.rotation.y=Math.atan2(F.vy,F.vx);let V=Math.sin(F.flapPhase*2.2)*0.55;O.wingL.rotation.x=V,O.wingR.rotation.x=-V}}}dispose(){this.spellOrbs.dispose(),this.trailOrbs.dispose();for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();this.ownedGeos.length=0,this.ownedMats.length=0}}class jK{geos=[];mats=[];texs=[];sharedMats={};clockFaceTex=null;buntingTex=null;trackGeo(J){return this.geos.push(J),J}trackMat(J){return this.mats.push(J),J}mat(J,Q){let $=this.sharedMats[J];if(!$)$=this.trackMat(Q()),this.sharedMats[J]=$;return $}getClockFaceTexture(){if(this.clockFaceTex)return this.clockFaceTex;let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#fef3c7",Q.beginPath(),Q.arc(32,32,30,0,Math.PI*2),Q.fill(),Q.strokeStyle="#78350f",Q.lineWidth=4,Q.stroke(),Q.fillStyle="#1c1917";for(let K=0;K<12;K++){let Z=K/12*Math.PI*2;Q.fillRect(30+Math.cos(Z)*22,30+Math.sin(Z)*22,4,4)}Q.strokeStyle="#1c1917",Q.lineWidth=3,Q.beginPath(),Q.moveTo(32,32),Q.lineTo(20,22),Q.moveTo(32,32),Q.lineTo(46,20),Q.stroke();let $=new MJ(J);return $.colorSpace=AJ,$.magFilter=i0,$.minFilter=i0,this.texs.push($),this.clockFaceTex=$,$}getBuntingTexture(){if(this.buntingTex)return this.buntingTex;let J=document.createElement("canvas");J.width=64,J.height=32;let Q=J.getContext("2d");for(let K=0;K<64;K+=8)Q.fillStyle=K/8%2===0?"#dc2626":"#fafaf9",Q.fillRect(K,0,8,32);Q.fillStyle="#991b1b",Q.fillRect(0,0,64,3),Q.fillRect(0,29,64,3);let $=new MJ(J);return $.colorSpace=AJ,$.magFilter=i0,$.minFilter=i0,this.texs.push($),this.buntingTex=$,$}build(J,Q,$,K,Z,U){let H=J.sprite;if(!H)return null;if(H.endsWith("floating_torii.png"))return this.buildFloatingTorii(Q,$,K);if(H.endsWith("scarlet_clock_tower.png"))return this.buildScarletClockTower(Q,$,K);if(H.endsWith("myouren_bell_pavilion.png"))return this.buildBellPavilion(Q,$,K);if(H.endsWith("hisoutensoku_statue.png"))return this.buildHisoutensoku(Q,$,K);if(H.endsWith("festival_yagura.png"))return this.buildFestivalYagura(Q,$,K);if(H.endsWith("kappa_catapult.png"))return this.buildKappaCatapult(Q,$,K);if(H.endsWith("hakurei_shrine.png")&&Z)return this.buildHakureiShrine(Q,$,K,Z,U);if(H.endsWith("boundary_hall.png")&&Z)return this.buildBoundaryHall(Q,$,K,Z,U);return null}buildFloatingTorii(J,Q,$){let K=new j0;K.position.set(J,Q,$);let Z=this.mat("vermilion",()=>new x0({color:13380388,roughness:0.55})),U=this.mat("toriiCap",()=>new x0({color:2237738,roughness:0.75})),H=this.mat("stone",()=>new x0({color:7041664,roughness:0.92})),W=this.mat("gold",()=>new x0({color:16106818,roughness:0.35,metalness:0.65})),X=this.mat("rope",()=>new x0({color:14069867,roughness:0.9})),q=this.mat("paper",()=>new x0({color:16317180,roughness:0.85})),N=this.mat("foam",()=>new f0({color:14742270,transparent:!0,opacity:0.58,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Y=this.trackGeo(new p0(0.19,0.23,3.35,10)),F=this.trackGeo(new p0(0.32,0.38,0.65,8)),O=this.trackGeo(new Y9(0.36,0.56,16));O.rotateX(-Math.PI/2);for(let B of[-1.05,1.05]){let _=new b(F,H);_.position.set(B,0.3,0);let E=new b(Y,Z);E.position.set(B,1.95,0),E.castShadow=!0;let A=new b(O,N);A.position.set(B,0.04,0),A.renderOrder=2,K.add(_,E,A)}let V=new b(this.trackGeo(new N0(3.15,0.24,0.24)),Z);V.position.set(0,2.75,0),V.castShadow=!0;let R=new b(this.trackGeo(new N0(3.65,0.28,0.36)),Z);R.position.set(0,3.48,0),R.castShadow=!0;let D=new b(this.trackGeo(new N0(3.82,0.14,0.42)),U);D.position.set(0,3.68,0);for(let B of[-1.88,1.88]){let _=new b(this.trackGeo(new N0(0.45,0.16,0.4)),U);_.position.set(B,3.74,0),_.rotation.z=B<0?-0.28:0.28,K.add(_)}let G=new b(this.trackGeo(new N0(0.48,0.64,0.14)),W);G.position.set(0,3.12,0);let L=new b(this.trackGeo(new N0(0.36,0.5,0.16)),U);L.position.set(0,3.12,0);let k=new b(this.trackGeo(new p0(0.08,0.11,1.95,8)),X);k.rotation.z=Math.PI/2,k.position.set(0,2.52,0.12);let M=this.trackGeo(new N0(0.11,0.26,0.04));for(let B of[-0.55,-0.18,0.18,0.55]){let _=new b(M,q);_.position.set(B,2.32,0.14),_.rotation.z=B<0?0.12:-0.12,K.add(_)}return K.add(V,R,D,G,L,k),K}buildScarletClockTower(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.5);let Z=this.mat("scarletBrick",()=>new x0({color:9380914,roughness:0.82})),U=this.mat("scarletTrim",()=>new x0({color:14077890,roughness:0.88})),H=this.mat("scarletSlate",()=>new x0({color:2501691,roughness:0.68})),W=this.mat("gold",()=>new x0({color:16106818,roughness:0.35,metalness:0.65})),X=this.mat("clockFace",()=>new x0({map:this.getClockFaceTexture(),emissive:16708551,emissiveMap:this.getClockFaceTexture(),emissiveIntensity:0.45,roughness:0.4})),q=new b(this.trackGeo(new N0(2.35,1,2.05)),U);q.position.set(0,0.5,0),q.castShadow=!0,q.receiveShadow=!0;let N=new b(this.trackGeo(new N0(1.92,3.6,1.72)),Z);N.position.set(0,2.75,0),N.castShadow=!0,N.receiveShadow=!0;let Y=new b(this.trackGeo(new N0(2.24,0.24,2.02)),U);Y.position.set(0,4.58,0);let F=new b(this.trackGeo(new mJ(1.45,2.25,4)),H);F.rotation.y=Math.PI/4,F.position.set(0,5.8,0),F.castShadow=!0;let O=new b(this.trackGeo(new p0(0.03,0.08,0.85,6)),W);O.position.set(0,7.1,0);let V=this.trackGeo(new G9(0.56,18)),R=new b(V,X);R.position.set(0,3.72,0.88);let D=new b(V,X);D.position.set(0,3.72,-0.88),D.rotation.y=Math.PI;let G=new b(V,X);G.position.set(0.98,3.72,0),G.rotation.y=Math.PI/2;let L=new b(V,X);return L.position.set(-0.98,3.72,0),L.rotation.y=-Math.PI/2,K.add(q,N,Y,F,O,R,D,G,L),K}buildBellPavilion(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.45);let Z=this.mat("bellStone",()=>new x0({color:10265519,roughness:0.92})),U=this.mat("bellCedar",()=>new x0({color:7029286,roughness:0.85})),H=this.mat("bellSlate",()=>new x0({color:3359061,roughness:0.72})),W=this.mat("bronze",()=>new x0({color:4945766,roughness:0.42,metalness:0.58})),X=new b(this.trackGeo(new N0(2.7,0.36,2.3)),Z);X.position.set(0,0.18,0),X.receiveShadow=!0,X.castShadow=!0;let q=this.trackGeo(new p0(0.12,0.14,2.2,8));for(let[R,D]of[[-0.95,-0.78],[0.95,-0.78],[-0.95,0.78],[0.95,0.78]]){let G=new b(q,U);G.position.set(R,1.42,D),G.castShadow=!0,K.add(G)}let N=this.trackGeo(new p0(0.45,2.2,1.15,4));N.rotateY(Math.PI/4);let Y=new b(N,H);Y.scale.set(1.08,1,0.92),Y.position.set(0,2.98,0),Y.castShadow=!0;let F=new b(this.trackGeo(new LJ(0.46,12,8)),W);F.position.set(0,1.98,0);let O=new b(this.trackGeo(new p0(0.46,0.58,1.02,14)),W);O.position.set(0,1.48,0),O.castShadow=!0;let V=new b(this.trackGeo(new p0(0.06,0.06,0.55,6)),U);return V.position.set(0,2.35,0),K.add(X,Y,F,O,V),K}buildHisoutensoku(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.35);let Z=this.mat("hisouStone",()=>new x0({color:7041664,roughness:0.9})),U=this.mat("hisouIron",()=>new x0({color:4674921,roughness:0.55,metalness:0.45})),H=this.mat("hisouArmor",()=>new x0({color:9741240,roughness:0.5,metalness:0.4})),W=this.mat("vermilion",()=>new x0({color:13380388,roughness:0.55})),X=this.mat("hisouVisor",()=>new f0({color:16707722})),q=new b(this.trackGeo(new N0(2.3,0.5,1.9)),Z);q.position.set(0,0.25,0),q.receiveShadow=!0;let N=this.trackGeo(new N0(0.54,1.35,0.6)),Y=new b(N,U);Y.position.set(-0.46,1.15,0),Y.castShadow=!0;let F=new b(N,U);F.position.set(0.46,1.15,0),F.castShadow=!0;let O=new b(this.trackGeo(new N0(1.65,1.55,1.05)),H);O.position.set(0,2.55,0),O.castShadow=!0;let V=new b(this.trackGeo(new N0(0.85,0.52,1.12)),W);V.position.set(0,2.75,0);let R=this.trackGeo(new N0(0.45,1.45,0.52)),D=new b(R,U);D.position.set(-1.1,2.42,0),D.castShadow=!0;let G=new b(R,U);G.position.set(1.1,2.42,0),G.castShadow=!0;let L=new b(this.trackGeo(new N0(0.9,0.78,0.85)),H);L.position.set(0,3.72,0),L.castShadow=!0;let k=new b(this.trackGeo(new N0(0.16,0.52,0.92)),W);k.position.set(0,4.12,0);let M=new b(this.trackGeo(new N0(0.68,0.16,0.08)),X);return M.position.set(0,3.74,0.44),K.add(q,Y,F,O,V,D,G,L,k,M),K}buildFestivalYagura(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.45);let Z=this.mat("yaguraWood",()=>new x0({color:8736030,roughness:0.85})),U=this.mat("vermilion",()=>new x0({color:13380388,roughness:0.55})),H=this.mat("bunting",()=>new x0({map:this.getBuntingTexture(),roughness:0.85})),W=this.mat("taikoSkin",()=>new x0({color:16708551,roughness:0.8})),X=this.mat("festLantern",()=>new f0({color:16628340})),q=this.trackGeo(new N0(0.18,3.45,0.18));for(let[R,D]of[[-0.95,-0.82],[0.95,-0.82],[-0.95,0.82],[0.95,0.82]]){let G=new b(q,Z);G.position.set(R,1.72,D),G.castShadow=!0,K.add(G)}let N=new b(this.trackGeo(new N0(2.25,0.72,1.98)),H);N.position.set(0,1.85,0),N.castShadow=!0;let Y=new b(this.trackGeo(new p0(0.42,0.42,0.65,12)),Z);Y.rotation.x=Math.PI/2,Y.position.set(0,2.58,0);let F=new b(this.trackGeo(new p0(0.36,0.36,0.68,12)),W);F.rotation.x=Math.PI/2,F.position.set(0,2.58,0);let O=new b(this.trackGeo(new p0(0.35,1.95,0.88,4)),U);O.rotation.y=Math.PI/4,O.position.set(0,3.82,0),O.castShadow=!0;let V=this.trackGeo(new LJ(0.16,8,6));for(let[R,D]of[[-1.12,-0.96],[1.12,-0.96],[-1.12,0.96],[1.12,0.96]]){let G=new b(V,X);G.position.set(R,3.24,D),K.add(G)}return K.add(N,Y,F,O),K}buildKappaCatapult(J,Q,$){let K=new j0;K.position.set(J,Q,$);let Z=this.mat("catWood",()=>new u0({color:8145444})),U=this.mat("catTeal",()=>new u0({color:1013358})),H=this.mat("catBrass",()=>new x0({color:14251782,roughness:0.35,metalness:0.65})),W=this.mat("catCushion",()=>new u0({color:13117483})),X=this.mat("catWheel",()=>new u0({color:3876374})),q=new b(this.trackGeo(new N0(1.38,0.14,0.14)),Z);q.position.set(0,0.24,-0.34);let N=new b(this.trackGeo(new N0(1.38,0.14,0.14)),Z);N.position.set(0,0.24,0.34);let Y=new b(this.trackGeo(new N0(1.15,0.08,0.62)),U);Y.position.set(0,0.24,0),Y.castShadow=!0;let F=this.trackGeo(new p0(0.2,0.2,0.1,10));F.rotateX(Math.PI/2);let O=this.trackGeo(new p0(0.07,0.07,0.12,8));O.rotateX(Math.PI/2);for(let[E,A]of[[-0.45,-0.42],[-0.45,0.42],[0.45,-0.42],[0.45,0.42]]){let C=new b(F,X);C.position.set(E,0.2,A);let j=new b(O,H);j.position.set(E,0.2,A),K.add(C,j)}let V=this.trackGeo(new N0(0.11,0.85,0.11)),R=new b(V,Z);R.position.set(0.28,0.65,-0.32);let D=new b(V,Z);D.position.set(0.28,0.65,0.32);let G=new b(this.trackGeo(new N0(0.14,0.12,0.78)),H);G.position.set(0.28,1.02,0);let L=new b(this.trackGeo(new p0(0.16,0.16,0.66,10)),H);L.rotation.x=Math.PI/2,L.position.set(-0.18,0.38,0);let k=new j0;k.position.set(-0.18,0.38,0),k.rotation.z=0.62;let M=new b(this.trackGeo(new N0(1.18,0.1,0.12)),Z);M.position.set(-0.48,0.08,0),M.castShadow=!0;let B=new b(this.trackGeo(new p0(0.28,0.2,0.18,10)),H);B.position.set(-0.98,0.16,0);let _=new b(this.trackGeo(new LJ(0.22,10,8)),W);return _.scale.set(1,0.55,1),_.position.set(-0.98,0.22,0),k.add(M,B,_),K.add(q,N,Y,R,D,G,L,k),K}buildHakureiShrine(J,Q,$,K,Z){let U=new j0,H=$+0.42,W=H-1.05,X=K.w/WJ,q=K.h/WJ,N=this.trackGeo(new GJ(X,q));Z.applySpriteRefUV(N,K,!1);let Y=new b(N,Z.getLitAtlasMaterial(K.img,"bldg"));Y.position.set(J,Q+q*0.5,H+0.04),Y.castShadow=!1,Y.receiveShadow=!1,U.add(Y);let F=this.mat("vermilion",()=>new x0({color:13380388,roughness:0.55})),O=this.mat("hakureiRoof",()=>new x0({color:5191206,roughness:0.84})),V=this.mat("gold",()=>new x0({color:16106818,roughness:0.35,metalness:0.65})),R=this.mat("hakureiDeck",()=>new x0({color:9067835,roughness:0.88})),D=new b(this.trackGeo(new N0(5.1,0.36,1.9)),R);D.position.set(J,Q+0.18,H-1),D.receiveShadow=!0;let G=new b(this.trackGeo(new N0(4.5,2.2,1.8)),F);G.position.set(J,Q+1.45,H-1.02),G.castShadow=!0;let L=this.trackGeo(new p0(1.1,3.6,1.45,4));L.rotateY(Math.PI/4);let k=new b(L,O);k.scale.set(1.08,1,0.38),k.position.set(J,Q+3.22,H-1.1),k.castShadow=!0;let M=new b(this.trackGeo(new N0(3.4,0.18,0.24)),V);return M.position.set(J,Q+3.98,H-1.1),U.add(D,G,k,M),U}buildBoundaryHall(J,Q,$,K,Z){let U=new j0,H=$+0.42,W=K.w/WJ,X=K.h/WJ,q=this.trackGeo(new GJ(W,X));Z.applySpriteRefUV(q,K,!1);let N=new b(q,Z.getLitAtlasMaterial(K.img,"bldg"));N.position.set(J,Q+X*0.5,H+0.04),N.castShadow=!1,N.receiveShadow=!1,U.add(N);let Y=this.mat("bhWall",()=>new x0({color:15129285,roughness:0.85})),F=this.mat("vermilion",()=>new x0({color:13380388,roughness:0.55})),O=this.mat("bhRoof",()=>new x0({color:2372684,roughness:0.68,metalness:0.12})),V=this.mat("gold",()=>new x0({color:16106818,roughness:0.35,metalness:0.65})),R=new b(this.trackGeo(new N0(5.6,0.3,2)),Y);R.position.set(J,Q+0.15,H-1.04),R.receiveShadow=!0;let D=new b(this.trackGeo(new N0(5.2,2.3,1.92)),Y);D.position.set(J,Q+1.45,H-1.06),D.castShadow=!0;let G=this.trackGeo(new p0(1.8,4.1,1.05,4));G.rotateY(Math.PI/4);let L=new b(G,O);L.scale.set(1.04,1,0.36),L.position.set(J,Q+3.05,H-1.15),L.castShadow=!0;let k=new b(this.trackGeo(new p0(0.92,1.02,1.1,8)),F);k.position.set(J,Q+3.95,H-1.15),k.castShadow=!0;let M=new b(this.trackGeo(new mJ(1.26,1.05,8)),O);M.position.set(J,Q+4.95,H-1.15),M.castShadow=!0;let B=new b(this.trackGeo(new LJ(0.18,10,8)),V);return B.position.set(J,Q+5.56,H-1.15),U.add(R,D,L,k,M,B),U}clearGeometries(){for(let J of this.geos)J.dispose();this.geos.length=0}dispose(){this.clearGeometries();for(let J of this.mats)J.dispose();for(let J of this.texs)J.dispose();this.mats.length=0,this.texs.length=0,this.sharedMats={},this.clockFaceTex=null,this.buntingTex=null}}var n1=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,s1=`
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
`,uH=14871532,s6=14;function i1(J,Q,$){return b9(J,Q,J.height-1-$)}function N8(J){return J==="W"||J==="B"||J==="R"}function b9(J,Q,$){if(Q<0||$<0||Q>=J.width||$>=J.height)return"N";return J.rows[$]?.[Q]??"N"}class vK{group=new j0;landMesh=null;wallMesh=null;bridgeMesh=null;railGroup=new j0;horizonGroup=new j0;waterMesh;waterMat;terrainCanvas;terrainCtx;terrainTex;builtKey="";bakedTileRev=-1;curMoonGlow=0;tmpWaterA=new B0;tmpWaterB=new B0;tmpWaterC=new B0;horizonInst=null;horizonTex=null;treeYaw={value:0};horizonGeos=[];horizonMats=[];railGeos=[];railMats=[];mistTex;mistMat;mistInst;mistDummy=new EJ;constructor(){this.group.name="Terrain3D",this.terrainCanvas=document.createElement("canvas"),this.terrainCanvas.width=256,this.terrainCanvas.height=256,this.terrainCtx=this.terrainCanvas.getContext("2d",{alpha:!1}),this.terrainTex=new MJ(this.terrainCanvas),this.terrainTex.colorSpace=AJ,this.terrainTex.magFilter=i0,this.terrainTex.minFilter=i0,this.terrainTex.generateMipmaps=!1,this.waterMat=new q9({vertexShader:n1,fragmentShader:s1,transparent:!1,uniforms:{uTime:{value:0},uShallowColor:{value:new B0(4956372)},uDeepColor:{value:new B0(2647958)},uGlintColor:{value:new B0(14480639)},uMoonGlow:{value:0},uFogColor:{value:new B0(12115445)},uFogDensity:{value:0.0085}}});let J=new GJ(1,1);J.rotateX(-Math.PI/2),this.waterMesh=new b(J,this.waterMat),this.waterMesh.position.set(0,F9,0),this.waterMesh.renderOrder=1,this.group.add(this.waterMesh),this.group.add(this.railGroup),this.group.add(this.horizonGroup),this.mistTex=new MJ(dH()),this.mistTex.colorSpace=AJ,this.mistTex.magFilter=i0,this.mistMat=new f0({map:this.mistTex,transparent:!0,depthWrite:!1,side:zJ}),this.mistInst=new yJ(new GJ(1,1),this.mistMat,WQ.length),this.mistInst.frustumCulled=!1,this.mistInst.renderOrder=6,this.group.add(this.mistInst)}updateMist(J,Q,$,K){this.mistMat.opacity=0.8*$,this.mistMat.color.setHex(16777215).lerp(K,0.35);let Z=this.mistDummy;for(let U=0;U<WQ.length;U++){let H=WQ[U];Z.position.set(KJ(lH(U,J)),F9+0.55,QJ(H.y)),Z.rotation.set(-0.5,Q,0,"YXZ"),Z.scale.set(H.w,H.h,1),Z.updateMatrix(),this.mistInst.setMatrixAt(U,Z.matrix)}this.mistInst.instanceMatrix.needsUpdate=!0}buildHiddenForest(J){let Q=KJ(J.origin.x)-0.5,$=Q+J.width,K=QJ(J.origin.y)+0.5,Z=K-J.height,U=170;this.waterMesh.scale.set(J.width-i6*2,1,J.height-i6*2),this.waterMesh.position.set((Q+$)/2,F9,(Z+K)/2);let H=[],W=(k,M,B,_)=>{let E=new GJ(M-k,_-B).toNonIndexed();E.rotateX(-Math.PI/2),E.translate((k+M)/2,IJ,(B+_)/2),y8(E,uH),H.push(E)};W(Q-170,$+170,Z-170,Z),W(Q-170,$+170,K,K+170),W(Q-170,Q,Z,K),W($,$+170,Z,K);for(let[k,M,B,_]of[[56,-66,30,24],[78,-52,26,19],[32,-72,28,16],[88,-28,26,13]]){let E=new mJ(B,_,7).toNonIndexed();E.rotateY(k*0.13),E.translate(k,_*0.46,M),E.computeVertexNormals(),y8(E,10335416),H.push(E)}let X=aJ(H,!0,!1);for(let k of H)k.dispose();if(X){let k=new u0({vertexColors:!0});this.horizonGeos.push(X),this.horizonMats.push(k);let M=new b(X,k);kJ(M),this.horizonGroup.add(M)}let q=[],N=(k,M,B)=>{let _=Math.sin(k*127.1+M*311.7+B*74.7)*43758.5453;return _-Math.floor(_)};for(let k=-s6;k<J.height+s6;k++)for(let M=-s6;M<J.width+s6;M++){let B=-Math.min(M,k,J.width-1-M,J.height-1-k);if(B<1-i6||i1(J,M,k)!=="N")continue;if(N(M,k,1)>(B<=1?0.95:0.8-B*0.03))continue;q.push({x:Q+M+0.2+N(M,k,2)*0.6,z:Z+k+0.2+N(M,k,3)*0.6,out:B+i6-1,r:0.72+N(M,k,4)*0.5})}if(q.length===0)return;let Y=new MJ(cH());Y.colorSpace=AJ,Y.magFilter=Y.minFilter=i0,Y.generateMipmaps=!1,this.horizonTex=Y;let F=new GJ(2.1,2.1);F.translate(0,1,0),F.setAttribute("normal",new JJ([0,1,0,0,1,0,0,1,0,0,1,0],3));let O=new u0({map:Y,alphaTest:0.5});O.onBeforeCompile=(k)=>{k.uniforms.uYaw=this.treeYaw,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
uniform float uYaw;`).replace("#include <begin_vertex>","vec3 transformed = vec3(position.x * cos(uYaw), position.y, -position.x * sin(uYaw));")};let V=new yJ(F,O,q.length),R=new EJ,D=new B0(5933670),G=new B0(uH),L=new B0;q.forEach((k,M)=>{R.position.set(k.x,IJ-0.12,k.z),R.scale.set(k.r,k.r*(0.95+M%5*0.09),k.r),R.updateMatrix(),V.setMatrixAt(M,R.matrix),V.setColorAt(M,L.copy(D).lerp(G,Math.min(0.96,(k.out/(s6*0.6))**0.8)))}),this.horizonGeos.push(F),this.horizonMats.push(O),this.horizonInst=V,V.frustumCulled=!1,kJ(V),this.horizonGroup.add(V)}clearHorizon(){this.horizonGroup.clear(),this.horizonInst?.dispose(),this.horizonInst=null,this.horizonTex?.dispose(),this.horizonTex=null;for(let J of this.horizonGeos)J.dispose();for(let J of this.horizonMats)J.dispose();this.horizonGeos.length=0,this.horizonMats.length=0}clearBuilt(){if(this.landMesh)this.group.remove(this.landMesh),this.landMesh.geometry.dispose(),this.landMesh.material.dispose(),this.landMesh=null;if(this.wallMesh)this.group.remove(this.wallMesh),this.wallMesh.geometry.dispose(),this.wallMesh.material.dispose(),this.wallMesh=null;if(this.bridgeMesh)this.group.remove(this.bridgeMesh),this.bridgeMesh.geometry.dispose(),this.bridgeMesh.material.dispose(),this.bridgeMesh=null;while(this.railGroup.children.length>0){let J=this.railGroup.children[0];if(this.railGroup.remove(J),J instanceof yJ)J.dispose()}for(let J of this.railGeos)J.dispose();for(let J of this.railMats)J.dispose();this.railGeos.length=0,this.railMats.length=0}ensureBuilt(J,Q){if(!J)return;let $=J.getData(),K=`${Q}:${$.width}x${$.height}`,Z=J.revision;if(this.bakedTileRev!==Z||this.builtKey!==K){this.bakedTileRev=Z;let{widthPx:w,heightPx:p}=J;if(this.terrainCanvas.width!==w||this.terrainCanvas.height!==p)this.terrainCanvas.width=w,this.terrainCanvas.height=p;this.terrainCtx.imageSmoothingEnabled=!1,J.draw(this.terrainCtx,0,0,w,p,0,!0),this.terrainTex.needsUpdate=!0}if(this.builtKey===K)return;this.builtKey=K,this.clearBuilt(),this.clearHorizon(),this.buildHiddenForest($);let U=[],H=[],W=[],X=[],q=[],N=[],Y=[],F=[],O=[],V=[],R=[],D=[],G=(w,p,S,u,s,f,d,g,m,e,q0,a,r,Z0,K0,X0)=>{let J0=w.length/3;w.push(s,m,d,f,e,d,s,q0,g,f,a,g),p.push(0,1,0,0,1,0,0,1,0,0,1,0),S.push(r,K0,Z0,K0,r,X0,Z0,X0),u.push(J0,J0+2,J0+1,J0+1,J0+2,J0+3)},L=(w,p,S,u,s,f,d,g,m,e)=>{let q0=O.length/3;O.push(w,s,p,S,s,u,w,f,p,S,f,u),V.push(d,0,g,d,0,g,d,0,g,d,0,g),R.push(m[0],m[1],m[2],m[0],m[1],m[2],e[0],e[1],e[2],e[0],e[1],e[2]),D.push(q0,q0+2,q0+1,q0+1,q0+2,q0+3)},k=F9-0.16,M=[0.58,0.56,0.51],B=[0.24,0.28,0.3],_=[0.46,0.28,0.18],E=[0.24,0.14,0.09],A=(w,p)=>{let S=b9($,w-1,p-1),u=b9($,w,p-1),s=b9($,w-1,p),f=b9($,w,p);if(!N8(S)||!N8(u)||!N8(s)||!N8(f))return IJ+0.015;return A9},C=[];for(let w=0;w<$.height;w++){let p=$.origin.y+w,S=$.height-1-w,u=1-S/$.height,s=1-(S+1)/$.height,f=QJ(p),d=f-0.5,g=f+0.5;for(let m=0;m<$.width;m++){let e=b9($,m,w);if(e==="W")continue;let q0=$.origin.x+m,a=m/$.width,r=(m+1)/$.width,Z0=KJ(q0),K0=Z0-0.5,X0=Z0+0.5,J0=b9($,m,w+1),H0=b9($,m,w-1),D0=b9($,m-1,w),k0=b9($,m+1,w);if(e==="B"){let h0=A(m,w+1),g0=A(m+1,w+1),o0=A(m,w),d0=A(m+1,w);G(q,N,Y,F,K0,X0,d,g,h0,g0,o0,d0,a,r,u,s);let ZJ=0.16;if(J0==="W"||J0==="R")L(X0,d,K0,d,g0,Math.min(g0,h0)-ZJ,0,-1,_,E);if(H0==="W"||H0==="R")L(K0,g,X0,g,o0,Math.min(o0,d0)-ZJ,0,1,_,E);if(D0==="W"||D0==="R")L(K0,d,K0,g,h0,Math.min(h0,o0)-ZJ,-1,0,_,E);if(k0==="W"||k0==="R")L(X0,g,X0,d,d0,Math.min(d0,g0)-ZJ,1,0,_,E);continue}if(e==="R"){let h0=D0==="R"||k0==="R",g0=0.22,o0=D0==="B"?K0:Z0-0.22,d0=k0==="B"?X0:Z0+0.22,ZJ=J0==="B"?d:f-0.22,DJ=H0==="B"?g:f+0.22,c0=A(m,w+1),OJ=A(m+1,w+1),CJ=A(m,w),fJ=A(m+1,w),SJ=(c0+OJ+CJ+fJ)*0.25,x=[0.64,0.46,0.3],RJ=O.length/3;O.push(o0,c0,ZJ,d0,OJ,ZJ,o0,CJ,DJ,d0,fJ,DJ),V.push(0,1,0,0,1,0,0,1,0,0,1,0),R.push(...x,...x,...x,...x),D.push(RJ,RJ+2,RJ+1,RJ+1,RJ+2,RJ+3);let r0=0.18;L(d0,ZJ,o0,ZJ,OJ,OJ-r0,0,-1,_,E),L(o0,DJ,d0,DJ,CJ,CJ-r0,0,1,_,E),L(o0,ZJ,o0,DJ,c0,c0-r0,-1,0,_,E),L(d0,DJ,d0,ZJ,fJ,fJ-r0,1,0,_,E),C.push({wx:Z0,wz:f,yBase:SJ,horiz:h0,post:(m+w&1)===0||SJ<A9-0.02});continue}if(G(U,H,W,X,K0,X0,d,g,IJ,IJ,IJ,IJ,a,r,u,s),N8(J0))L(X0,d,K0,d,IJ,k,0,-1,M,B);if(N8(H0))L(K0,g,X0,g,IJ,k,0,1,M,B);if(N8(D0))L(K0,d,K0,g,IJ,k,-1,0,M,B);if(N8(k0))L(X0,g,X0,d,IJ,k,1,0,M,B)}}let j=new vJ;j.setAttribute("position",new JJ(U,3)),j.setAttribute("normal",new JJ(H,3)),j.setAttribute("uv",new JJ(W,2)),j.setIndex(X);let P=new u0({map:this.terrainTex});if(this.landMesh=new b(j,P),this.landMesh.receiveShadow=!0,kJ(this.landMesh),this.group.add(this.landMesh),q.length>0){let w=new vJ;w.setAttribute("position",new JJ(q,3)),w.setAttribute("normal",new JJ(N,3)),w.setAttribute("uv",new JJ(Y,2)),w.setIndex(F);let p=new u0({map:this.terrainTex});this.bridgeMesh=new b(w,p),this.bridgeMesh.receiveShadow=!0,this.bridgeMesh.castShadow=!0,kJ(this.bridgeMesh),this.group.add(this.bridgeMesh)}if(O.length>0){let w=new vJ;w.setAttribute("position",new JJ(O,3)),w.setAttribute("normal",new JJ(V,3)),w.setAttribute("color",new JJ(R,3)),w.setIndex(D);let p=new u0({vertexColors:!0});this.wallMesh=new b(w,p),this.wallMesh.receiveShadow=!0,kJ(this.wallMesh),this.group.add(this.wallMesh)}if(C.length>0){let w=new u0({color:13186347}),p=new x0({color:16173381,roughness:0.35,metalness:0.6}),S=new u0({color:6044712});this.railMats.push(w,p,S);let u=new N0(0.18,0.72,0.18),s=new LJ(0.12,8,6),f=new N0(1,0.11,0.12),d=new p0(0.11,0.13,0.72,6);this.railGeos.push(u,s,f,d);let g=new yJ(u,w,C.length),m=new yJ(s,p,C.length),e=new yJ(f,w,C.length),q0=new yJ(f,w,C.length),a=new yJ(d,S,C.length),r=new EJ;for(let Z0=0;Z0<C.length;Z0++){let K0=C[Z0],X0=K0.yBase;r.position.set(K0.wx,X0+0.36,K0.wz),r.rotation.set(0,0,0),r.scale.set(1,K0.post?1.08:0.92,1),r.updateMatrix(),g.setMatrixAt(Z0,r.matrix),r.position.set(K0.wx,X0+(K0.post?0.78:0.7),K0.wz),r.scale.setScalar(K0.post?1.05:0.75),r.updateMatrix(),m.setMatrixAt(Z0,r.matrix),r.rotation.set(0,K0.horiz?0:Math.PI/2,0),r.scale.set(1,1,1),r.position.set(K0.wx,X0+0.58,K0.wz),r.updateMatrix(),e.setMatrixAt(Z0,r.matrix),r.position.set(K0.wx,X0+0.28,K0.wz),r.updateMatrix(),q0.setMatrixAt(Z0,r.matrix),r.rotation.set(0,0,0),r.position.set(K0.wx,X0-0.36,K0.wz),r.scale.setScalar(K0.post?1:0.001),r.updateMatrix(),a.setMatrixAt(Z0,r.matrix)}g.castShadow=!0,e.castShadow=!0,kJ(g),kJ(m),kJ(e),kJ(q0),kJ(a),this.railGroup.add(g,m,e,q0,a)}}update(J,Q,$,K,Z,U=0,H=0){this.updateMist(Q*0.001,U,H,K),this.treeYaw.value=U,this.waterMat.uniforms.uTime.value=Q*0.001,this.waterMat.uniforms.uFogColor.value.copy(K),this.waterMat.uniforms.uFogDensity.value=Z;let W=this.waterMat.uniforms.uShallowColor.value,X=this.waterMat.uniforms.uDeepColor.value,q=this.waterMat.uniforms.uGlintColor.value,N=0;if($==="scarlet")this.tmpWaterA.setHex(9193310),this.tmpWaterB.setHex(4857138),this.tmpWaterC.setHex(16762836);else if($==="night")this.tmpWaterA.setHex(2179435),this.tmpWaterB.setHex(991293),this.tmpWaterC.setHex(12573694),N=1;else if($==="snow")this.tmpWaterA.setHex(6530764),this.tmpWaterB.setHex(3829654),this.tmpWaterC.setHex(16317180);else this.tmpWaterA.setHex(4956372),this.tmpWaterB.setHex(2647958),this.tmpWaterC.setHex(14480639);let Y=Math.min(1,1-Math.exp(-Math.max(0.016,J)*3.2));W.lerp(this.tmpWaterA,Y),X.lerp(this.tmpWaterB,Y),q.lerp(this.tmpWaterC,Y),this.curMoonGlow+=(N-this.curMoonGlow)*Y,this.waterMat.uniforms.uMoonGlow.value=this.curMoonGlow}dispose(){this.clearBuilt(),this.terrainTex.dispose(),this.waterMesh.geometry.dispose(),this.waterMat.dispose(),this.mistInst.geometry.dispose(),this.mistInst.dispose(),this.mistMat.dispose(),this.mistTex.dispose(),this.clearHorizon()}}class yK{drawableTexMap=new WeakMap;spriteMatCache=new Map;flatDecalMatCache=new Map;unlitSpriteMatCache=new Map;paletteCache=new Map;neutralWallTex=null;neutralRoofTex=null;sampleCanvas;sampleCtx;ownedTextures=[];ownedMaterials=[];constructor(){this.sampleCanvas=document.createElement("canvas"),this.sampleCanvas.width=48,this.sampleCanvas.height=48,this.sampleCtx=this.sampleCanvas.getContext("2d",{willReadFrequently:!0})}getTextureForDrawable(J){let Q=this.drawableTexMap.get(J);if(!Q)Q=new dJ(J),Q.flipY=!1,Q.colorSpace=AJ,Q.magFilter=i0,Q.minFilter=i0,Q.generateMipmaps=!1,Q.wrapS=I8,Q.wrapT=I8,Q.needsUpdate=!0,this.drawableTexMap.set(J,Q),this.ownedTextures.push(Q);return Q}getDrawableDimensions(J){if("naturalWidth"in J&&J.naturalWidth>0)return{w:J.naturalWidth,h:J.naturalHeight};return{w:J.width||1,h:J.height||1}}applySpriteRefUV(J,Q,$=!1){let K=this.getDrawableDimensions(Q.img),Z=0.25/K.w,U=0.25/K.h,H=Q.sx/K.w+Z,W=(Q.sx+Q.w)/K.w-Z,X=Q.sy/K.h+U,q=(Q.sy+Q.h)/K.h-U,N=$?W:H,Y=$?H:W,F=J.attributes.uv;F.setXY(0,N,X),F.setXY(1,Y,X),F.setXY(2,N,q),F.setXY(3,Y,q),F.needsUpdate=!0}applyCharFrameUV(J,Q,$,K){let Z=this.getDrawableDimensions(Q.img),U=Q.w/3,H=Q.h/4,W=0.3/Z.w,X=0.3/Z.h,q=Q.sx+$*U,N=Q.sy+K*H,Y=q/Z.w+W,F=(q+U)/Z.w-W,O=N/Z.h+X,V=(N+H)/Z.h-X,R=J.attributes.uv;R.setXY(0,Y,O),R.setXY(1,F,O),R.setXY(2,Y,V),R.setXY(3,F,V),R.needsUpdate=!0}getLitAtlasMaterial(J,Q="std"){let $=this.getTextureForDrawable(J),K=`${$.uuid}:${Q}`,Z=this.spriteMatCache.get(K);if(!Z)Z=new u0({map:$,alphaTest:0.42,transparent:!1,side:zJ}),this.spriteMatCache.set(K,Z),this.ownedMaterials.push(Z);return Z}getFlatDecalAtlasMaterial(J){let Q=this.getTextureForDrawable(J),$=this.flatDecalMatCache.get(Q.uuid);if(!$)$=new u0({map:Q,alphaTest:0.42,transparent:!1,side:zJ,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.flatDecalMatCache.set(Q.uuid,$),this.ownedMaterials.push($);return $}getUnlitAtlasMaterial(J,Q=!1){let $=this.getTextureForDrawable(J),K=`${$.uuid}:${Q?"tr":"at"}`,Z=this.unlitSpriteMatCache.get(K);if(!Z)Z=new f0({map:$,alphaTest:Q?0.05:0.42,transparent:Q,side:zJ}),this.unlitSpriteMatCache.set(K,Z),this.ownedMaterials.push(Z);return Z}getNeutralWallTexture(){if(this.neutralWallTex)return this.neutralWallTex;let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#e8e8e8",Q.fillRect(0,0,64,64),Q.fillStyle="#b0b0b0",Q.fillRect(0,0,64,5),Q.fillRect(0,58,64,6),Q.fillRect(0,0,4,64),Q.fillRect(60,0,4,64),Q.fillRect(30,0,4,64),Q.fillRect(0,30,64,3),Q.fillStyle="#ffffff",Q.fillRect(10,12,14,12),Q.fillRect(40,12,14,12),Q.strokeStyle="#989898",Q.lineWidth=2,Q.strokeRect(10,12,14,12),Q.strokeRect(40,12,14,12);let $=new MJ(J);return $.colorSpace=AJ,$.magFilter=i0,$.minFilter=i0,$.wrapS=A8,$.wrapT=A8,$.needsUpdate=!0,this.neutralWallTex=$,this.ownedTextures.push($),$}getNeutralRoofTexture(){if(this.neutralRoofTex)return this.neutralRoofTex;let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#dcdcdc",Q.fillRect(0,0,64,64),Q.fillStyle="#a6a6a6";for(let K=0;K<64;K+=8)Q.fillRect(0,K,64,2);Q.fillStyle="#f4f4f4";for(let K=2;K<64;K+=8)for(let Z=K%16===2?0:4;Z<64;Z+=8)Q.fillRect(Z,K,3,2);let $=new MJ(J);return $.colorSpace=AJ,$.magFilter=i0,$.minFilter=i0,$.wrapS=A8,$.wrapT=A8,$.needsUpdate=!0,this.neutralRoofTex=$,this.ownedTextures.push($),$}sampleBuildingPalette(J,Q){let $=this.paletteCache.get(J);if($)return $;let K=32,Z=32,U=this.sampleCtx;U.clearRect(0,0,K,Z);try{U.drawImage(Q.img,Q.sx,Q.sy,Q.w,Q.h,0,0,K,Z);let H=U.getImageData(0,0,K,Z).data,W=0,X=0,q=0,N=0,Y=0,F=0,O=0,V=0;for(let M=2;M<Z-2;M++)for(let B=4;B<K-4;B++){let _=(M*K+B)*4;if(H[_+3]<200)continue;let A=H[_],C=H[_+1],j=H[_+2];if(A+C+j<75)continue;if(M<Z*0.42)W+=A,X+=C,q+=j,N++;else Y+=A,F+=C,O+=j,V++}let R=(M,B,_,E,A)=>{if(E<4)return A;let C=Math.max(28,Math.min(240,Math.round(M/E))),j=Math.max(28,Math.min(240,Math.round(B/E))),P=Math.max(28,Math.min(240,Math.round(_/E)));return C<<16|j<<8|P},D=R(W,X,q,N,3885144),G=R(Y,F,O,V,10256998),L=J.includes("hakurei")||J.includes("scarlet")||J.includes("torii")?12072492:J.includes("moriya")||J.includes("kappa")?3112302:8149566,k={wallHex:G,roofHex:D,accentHex:L};return this.paletteCache.set(J,k),k}catch{let H={wallHex:10256998,roofHex:3885144,accentHex:8149566};return this.paletteCache.set(J,H),H}}dispose(){for(let J of this.ownedMaterials)J.dispose();for(let J of this.ownedTextures)J.dispose();this.ownedMaterials.length=0,this.ownedTextures.length=0,this.spriteMatCache.clear(),this.flatDecalMatCache.clear(),this.unlitSpriteMatCache.clear(),this.paletteCache.clear(),this.neutralWallTex=null,this.neutralRoofTex=null}}var nH=260;class fK{textures;group=new j0;skids=new yJ(new GJ(0.1,0.07).rotateX(-Math.PI/2),new f0({color:2761776,transparent:!0,opacity:0.32,depthWrite:!1}),nH);at=new NJ;slots=[];constructor(J){this.textures=J;this.skids.count=0,this.skids.frustumCulled=!1,this.skids.renderOrder=1,this.group.add(this.skids)}drawSkids(J,Q){let $=Q?.riding?.fx,K=0;if($)for(let Z of $.marks){let U=$.markAlpha(Z,J);if(U<=0||K>=nH)continue;let H=U/0.34;this.at.makeScale(H,1,H).setPosition(KJ(Z.x),0.021,QJ(Z.y)),this.skids.setMatrixAt(K++,this.at)}if(K>0||this.skids.count>0)this.skids.instanceMatrix.needsUpdate=!0;this.skids.count=K}update(J,Q,$,K,Z,U){this.drawSkids(J,U);let H=0;if(U){let{list:W,count:X}=U.collect(J,$,K,Z);for(let q=0;q<X;q++){let N=W[q],Y=N.ref??Z.get(N.sheet);if(!Y||N.alpha<0.25)continue;let F=N.sheet.startsWith("characters/"),O=this.slots[H]??=this.make();H++,O.mesh.visible=!0,O.mesh.material=this.textures.getLitAtlasMaterial(Y.img,"char");let V=F&&N.heading===sH?HQ(N.dir,Q):0,R=`${V}:${N.sheet}:${Y.sx}:${Y.sy}:${Y.w}:${Y.h}`;if(O.key!==R)if(O.key=R,F)this.textures.applyCharFrameUV(O.geo,Y,1,V);else this.textures.applySpriteRefUV(O.geo,Y);O.mesh.position.set(KJ(N.x),0.1+N.z/WJ,QJ(N.y)+0.05+q*0.002),O.mesh.rotation.set(0,Q,-N.rot),O.mesh.scale.set(N.w/WJ,N.h/WJ,1)}}for(let W=H;W<this.slots.length;W++)this.slots[W].mesh.visible=!1}make(){let J=new GJ(1,1),Q=new b(J);return Q.rotation.order="YXZ",this.group.add(Q),{mesh:Q,geo:J,key:""}}dispose(){for(let J of this.slots)J.geo.dispose();this.skids.geometry.dispose(),this.skids.material.dispose(),this.skids.dispose()}}var iH=new B0(4863269);function o1(J){switch(J){case 2:return 0;case 1:return Math.PI;case 3:return Math.PI/2;case 0:return-Math.PI/2;default:return 0}}function a1(J,Q,$){let K=(Q-J+Math.PI)%(Math.PI*2)-Math.PI;if(K<-Math.PI)K+=Math.PI*2;return J+K*$}function r1(J){let Q=J==="hakurei",$=document.createElement("canvas");$.width=128,$.height=64;let K=$.getContext("2d"),Z=document.createElement("canvas");Z.width=128,Z.height=64;let U=Z.getContext("2d");U.fillStyle="#000000",U.fillRect(0,0,128,64),K.fillStyle=Q?"#faf3e0":"#e2ecec",K.fillRect(0,0,128,34),K.fillStyle=Q?"#b91c1c":"#0f766e",K.fillRect(0,34,128,30),K.fillStyle="#29201a",K.fillRect(0,0,128,2),K.fillRect(0,62,128,2),K.fillRect(0,0,2,64),K.fillRect(126,0,2,64),K.fillStyle=Q?"#f59e0b":"#d97706",K.fillRect(2,33,124,3),K.fillStyle=Q?"#7f1d1d":"#115e59";for(let q=22;q<110;q+=22)K.fillRect(q,38,1,22);K.fillStyle="#18181b",K.fillRect(18,50,20,14),K.fillRect(88,50,20,14),K.strokeStyle="#3f2e21",K.lineWidth=2,K.strokeRect(108,10,14,48),K.fillStyle="#475569",K.fillRect(114,10,2,48);let H=[8,33,58,83];for(let q=0;q<H.length;q++){let N=H[q];if(K.fillStyle="#292524",K.fillRect(N-1,7,21,22),K.fillStyle="#fef3c7",K.fillRect(N,8,19,20),U.fillStyle="#fde68a",U.fillRect(N,8,19,20),q===1||q===2)K.fillStyle=q===1?Q?"#dc2626":"#2563eb":Q?"#7c3aed":"#059669",K.fillRect(N+6,17,7,11),K.fillStyle="#fde4cf",K.fillRect(N+6,12,7,6),K.fillStyle=q===1?"#1e1b4b":"#92400e",K.fillRect(N+5,11,9,3),U.fillStyle="#92400e",U.fillRect(N+6,12,7,15);K.fillStyle="#ffffff",K.fillRect(N+2,10,3,6),K.fillRect(N+5,10,2,3)}K.fillStyle="#fef3c7",K.fillRect(110,12,10,16),U.fillStyle="#fde68a",U.fillRect(110,12,10,16),K.fillStyle="#fef9c3",K.fillRect(48,42,30,11),K.strokeStyle="#78350f",K.lineWidth=1,K.strokeRect(48,42,30,11),K.fillStyle=Q?"#b91c1c":"#0f766e",K.fillRect(51,46,24,3);let W=new MJ($);W.colorSpace=AJ,W.magFilter=i0,W.minFilter=i0,W.needsUpdate=!0;let X=new MJ(Z);return X.colorSpace=AJ,X.magFilter=i0,X.minFilter=i0,X.needsUpdate=!0,{map:W,emissiveMap:X}}function oH(J,Q){let $=J==="hakurei",K=document.createElement("canvas");K.width=64,K.height=64;let Z=K.getContext("2d"),U=document.createElement("canvas");U.width=64,U.height=64;let H=U.getContext("2d");if(H.fillStyle="#000000",H.fillRect(0,0,64,64),Z.fillStyle=$?"#faf3e0":"#e2ecec",Z.fillRect(0,0,64,34),Z.fillStyle=$?"#b91c1c":"#0f766e",Z.fillRect(0,34,64,30),Z.fillStyle="#29201a",Z.fillRect(0,0,64,2),Z.fillRect(0,62,64,2),Z.fillStyle="#f59e0b",Z.fillRect(2,33,60,3),Z.fillStyle="#292524",Z.fillRect(7,8,50,21),Z.fillStyle="#fef3c7",Z.fillRect(9,10,21,17),Z.fillRect(34,10,21,17),H.fillStyle="#fde68a",H.fillRect(9,10,21,17),H.fillRect(34,10,21,17),Q){Z.fillStyle="#1c1917",Z.fillRect(16,2,32,6),Z.fillStyle="#fef08a",Z.fillRect(18,3,28,4),H.fillStyle="#fef08a",H.fillRect(18,3,28,4),Z.fillStyle="#334155",Z.fillRect(20,42,24,14),Z.fillStyle="#cbd5e1";for(let q=44;q<55;q+=3)Z.fillRect(22,q,20,1)}else Z.fillStyle="#ef4444",Z.fillRect(8,44,8,6),Z.fillRect(48,44,8,6),H.fillStyle="#ef4444",H.fillRect(8,44,8,6),H.fillRect(48,44,8,6),Z.fillStyle="#fef9c3",Z.fillRect(24,46,16,8);let W=new MJ(K);W.colorSpace=AJ,W.magFilter=i0,W.minFilter=i0,W.needsUpdate=!0;let X=new MJ(U);return X.colorSpace=AJ,X.magFilter=i0,X.minFilter=i0,X.needsUpdate=!0,{map:W,emissiveMap:X}}function t1(){let J=document.createElement("canvas");J.width=48,J.height=32;let Q=J.getContext("2d"),$=document.createElement("canvas");$.width=48,$.height=32;let K=$.getContext("2d");K.fillStyle="#000000",K.fillRect(0,0,48,32),Q.fillStyle="#3b2110",Q.fillRect(0,0,48,32),Q.fillStyle="#7c451c",Q.fillRect(2,16,44,14),Q.fillStyle="#5c3214";for(let H=6;H<46;H+=5)Q.fillRect(H,16,1,14);Q.fillStyle="#f59e0b",Q.fillRect(1,14,46,2),Q.fillStyle="#fde68a",Q.fillRect(3,14,2,2),Q.fillRect(43,14,2,2);for(let[H,W]of[[4,11],[18,12],[33,11]])Q.fillStyle="#fef3c7",Q.fillRect(H,3,W,10),K.fillStyle="#fde68a",K.fillRect(H,3,W,10),Q.fillStyle="#ffffff",Q.fillRect(H+1,4,2,4);let Z=new MJ(J);Z.colorSpace=AJ,Z.magFilter=i0,Z.minFilter=i0,Z.needsUpdate=!0;let U=new MJ($);return U.colorSpace=AJ,U.magFilter=i0,U.minFilter=i0,U.needsUpdate=!0,{map:Z,emissiveMap:U}}function e1(){let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#8c572b",Q.fillRect(0,0,64,64);for(let K=0;K<64;K+=8)Q.fillStyle=K%16===0?"#9c6334":"#7c4b23",Q.fillRect(0,K,64,7),Q.fillStyle="#4e2d14",Q.fillRect(0,K+7,64,1);Q.fillStyle="#5c3618";for(let K=14;K<64;K+=18)Q.fillRect(K,0,3,64);let $=new MJ(J);return $.colorSpace=AJ,$.magFilter=i0,$.minFilter=i0,$.needsUpdate=!0,$}function JY(){let J=document.createElement("canvas");J.width=128,J.height=128;let Q=J.getContext("2d");Q.clearRect(0,0,128,128),Q.fillStyle="#a855f7",Q.beginPath(),Q.ellipse(64,64,48,28,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#4c1d95",Q.beginPath(),Q.ellipse(64,64,42,22,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#09040e",Q.beginPath(),Q.ellipse(64,64,36,17,0,0,Math.PI*2),Q.fill();for(let[Z,U,H]of[[46,62,7],[66,66,8],[82,60,6]])Q.fillStyle="#fef9c3",Q.beginPath(),Q.ellipse(Z,U,H,H*0.55,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#dc2626",Q.beginPath(),Q.ellipse(Z,U,H*0.45,H*0.48,0,0,Math.PI*2),Q.fill(),Q.fillStyle="#09040e",Q.fillRect(Z-1,U-H*0.45,2,H*0.9);let $=(Z,U)=>{Q.fillStyle="#dc2626",Q.fillRect(Z-10,U-5,8,8),Q.fillRect(Z+2,U-5,8,8),Q.fillStyle="#f43f5e",Q.fillRect(Z-8,U-3,5,4),Q.fillRect(Z+3,U-3,5,4),Q.fillStyle="#fef08a",Q.fillRect(Z-2,U-3,4,5)};$(32,42),$(96,42),$(32,86),$(96,86);let K=new MJ(J);return K.colorSpace=AJ,K.magFilter=i0,K.minFilter=i0,K.needsUpdate=!0,K}function QY(){let J=document.createElement("canvas");J.width=16,J.height=64;let Q=J.getContext("2d"),$=Q.createLinearGradient(0,0,0,64);$.addColorStop(0,"rgba(255,255,255,0.95)"),$.addColorStop(0.45,"rgba(255,255,255,0.38)"),$.addColorStop(1,"rgba(255,255,255,0.0)"),Q.fillStyle=$,Q.fillRect(0,0,16,64);let K=new MJ(J);return K.needsUpdate=!0,K}function $Y(J,Q,$){if(!$)return IJ;let K=Math.round(J),Z=Math.round(Q);if(oJ($,K,Z)!=="B")return IJ;let U=(q)=>q!=="W"&&q!=="B"&&q!=="R",H=J-K+0.5,W=Q-Z+0.5,X=1;if(U(oJ($,K,Z+1)))X=Math.min(X,Math.max(0.08,1-W));if(U(oJ($,K,Z-1)))X=Math.min(X,Math.max(0.08,W));if(U(oJ($,K-1,Z)))X=Math.min(X,Math.max(0.08,H));if(U(oJ($,K+1,Z)))X=Math.min(X,Math.max(0.08,1-H));return IJ+A9*X}class hK{textures;group=new j0;busesGroup=new j0;cablesGroup=new j0;cableMat=null;gondolasGroup=new j0;boatGroup=new j0;catapultGroup=new j0;gapGroup=new j0;busVisuals=[];gondolaVisuals=[];playerGondola;gondolaTex;headlightFadeTex;gTrolleyGeo;gRoofGeo;gChimneyGeo;gBodyGeo;gBumperGeo;gLanternGeo;gShadowGeo;gSteamGeo;gBrassMat;gCopperMat;gFloorMat;gLanternMat;gShadowMat;boatRoot;leftOarPivot;rightOarPivot;boatRiderMesh;boatRiderGeo;boatWakeGroup;boatRiderLastKey="";arcBeads=[];arcBeadMatA;arcBeadMatB;reticleOuter;reticleInner;reticleMat;flyRiderMesh;flyRiderGeo;flyShadowMesh;flyRiderLastKey="";gapTearMesh;gapHaloMesh;ownedGeos=[];ownedMats=[];ownedTexs=[];constructor(J){this.textures=J;this.group.name="Transit3D",this.group.add(this.busesGroup,this.cablesGroup,this.gondolasGroup,this.boatGroup,this.catapultGroup,this.gapGroup),this.gondolaTex=t1(),this.trackTex(this.gondolaTex.map),this.trackTex(this.gondolaTex.emissiveMap),this.headlightFadeTex=this.trackTex(QY());let Q=[],$=new N0(0.44,0.08,0.11);$.translate(0,0.04,0),Q.push($);for(let D of[-0.15,0.15]){let G=new p0(0.08,0.08,0.07,8);G.rotateX(Math.PI/2),G.translate(D,0.09,0),Q.push(G)}let K=new p0(0.022,0.024,0.68,6);K.rotateZ(-0.24),K.translate(-0.08,-0.32,0);let Z=new p0(0.022,0.024,0.68,6);Z.rotateZ(0.24),Z.translate(0.08,-0.32,0),Q.push(K,Z),this.gTrolleyGeo=this.trackGeo(aJ(Q,!1,!1));for(let D of Q)D.dispose();this.gRoofGeo=this.trackGeo(new p0(0.32,0.62,0.2,4)),this.gRoofGeo.rotateY(Math.PI/4),this.gChimneyGeo=this.trackGeo(new p0(0.045,0.055,0.26,7)),this.gBodyGeo=this.trackGeo(new N0(0.88,0.62,0.64)),this.gBumperGeo=this.trackGeo(new N0(0.94,0.06,0.7)),this.gLanternGeo=this.trackGeo(new LJ(0.085,8,6)),this.gShadowGeo=this.trackGeo(new G9(0.46,14)),this.gShadowGeo.rotateX(-Math.PI/2),this.gSteamGeo=this.trackGeo(new LJ(0.09,6,5)),this.gBrassMat=this.trackMat(new x0({color:14251782,roughness:0.35,metalness:0.65})),this.gCopperMat=this.trackMat(new x0({color:11817737,roughness:0.4,metalness:0.55})),this.gFloorMat=this.trackMat(new u0({color:4137745})),this.gLanternMat=this.trackMat(new f0({color:16707722})),this.gShadowMat=this.trackMat(new f0({color:592656,transparent:!0,opacity:0.24,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.busVisuals.push(this.createBusVisual("hakurei")),this.busVisuals.push(this.createBusVisual("kappa"));for(let D of this.busVisuals)this.busesGroup.add(D.root);this.buildCableLines();let U=f8.length*XQ;for(let D=0;D<U;D++){let G=new B0(f8[Math.floor(D/XQ)].color);G.lerp(iH,0.32);let L=this.createGondolaVisual(G.getHex());this.gondolaVisuals.push(L),this.gondolasGroup.add(L.root,L.groundShadow)}this.playerGondola=this.createGondolaVisual(11817737),this.playerGondola.root.visible=!1,this.playerGondola.groundShadow.visible=!1,this.gondolasGroup.add(this.playerGondola.root,this.playerGondola.groundShadow);let H=this.createBoatVisual();this.boatRoot=H.root,this.leftOarPivot=H.leftOarPivot,this.rightOarPivot=H.rightOarPivot,this.boatRiderMesh=H.riderMesh,this.boatRiderGeo=H.riderGeo,this.boatWakeGroup=H.wakeGroup,this.boatRoot.visible=!1,this.boatGroup.add(this.boatRoot);let W=this.trackGeo(new L9(0.13,0));this.arcBeadMatA=this.trackMat(new f0({color:16638023})),this.arcBeadMatB=this.trackMat(new f0({color:3003583}));for(let D=0;D<20;D++){let G=new b(W,D%2===0?this.arcBeadMatA:this.arcBeadMatB);G.visible=!1,this.arcBeads.push(G),this.catapultGroup.add(G)}let X=this.trackGeo(new Y9(0.48,0.68,24));X.rotateX(-Math.PI/2);let q=this.trackGeo(new Y9(0.14,0.26,16));q.rotateX(-Math.PI/2),this.reticleMat=this.trackMat(new f0({color:4906624,side:zJ,transparent:!0,opacity:0.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.reticleOuter=new b(X,this.reticleMat),this.reticleInner=new b(q,this.reticleMat),this.reticleOuter.visible=!1,this.reticleInner.visible=!1,this.reticleOuter.renderOrder=5,this.reticleInner.renderOrder=5,this.catapultGroup.add(this.reticleOuter,this.reticleInner),this.flyRiderGeo=this.trackGeo(new GJ(1.15,1.15));let N=this.trackMat(new f0({color:16707722,side:zJ}));this.flyRiderMesh=new b(this.flyRiderGeo,N),this.flyRiderMesh.visible=!1,this.catapultGroup.add(this.flyRiderMesh);let Y=this.trackGeo(new G9(0.45,16));Y.rotateX(-Math.PI/2);let F=this.trackMat(new f0({color:592656,transparent:!0,opacity:0.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));this.flyShadowMesh=new b(Y,F),this.flyShadowMesh.visible=!1,this.flyShadowMesh.renderOrder=4,this.catapultGroup.add(this.flyShadowMesh);let O=this.trackTex(JY()),V=this.trackMat(new f0({map:O,transparent:!0,alphaTest:0.08,side:zJ,depthWrite:!1}));this.gapTearMesh=new b(this.trackGeo(new GJ(2.1,2.1)),V);let R=this.trackMat(new f0({color:12616956,transparent:!0,opacity:0.42,blending:X9,depthWrite:!1}));this.gapHaloMesh=new b(this.trackGeo(new Y9(0.75,1.12,24)),R),this.gapHaloMesh.position.z=-0.04,this.gapGroup.add(this.gapHaloMesh,this.gapTearMesh),this.gapGroup.visible=!1}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}trackTex(J){return this.ownedTexs.push(J),J}createBusVisual(J){let Q=new j0,$=J==="hakurei",K=r1(J),Z=oH(J,!0),U=oH(J,!1);this.trackTex(K.map),this.trackTex(K.emissiveMap),this.trackTex(Z.map),this.trackTex(Z.emissiveMap),this.trackTex(U.map),this.trackTex(U.emissiveMap);let H=this.trackMat(new x0({map:K.map,emissive:16708551,emissiveMap:K.emissiveMap,emissiveIntensity:0.22,roughness:0.62,metalness:0.08})),W=this.trackMat(new x0({map:Z.map,emissive:16708551,emissiveMap:Z.emissiveMap,emissiveIntensity:0.28,roughness:0.6,metalness:0.08})),X=this.trackMat(new x0({map:U.map,emissive:16765120,emissiveMap:U.emissiveMap,emissiveIntensity:0.35,roughness:0.62,metalness:0.08})),q=this.trackMat(new u0({color:$?10033947:1138265})),N=this.trackMat(new u0({color:$?16446432:14870768})),Y=this.trackMat(new u0({color:2042167})),F=this.trackMat(new x0({color:13751771,roughness:0.3,metalness:0.72})),O=this.trackMat(new x0({color:16096779,roughness:0.3,metalness:0.7})),V=this.trackMat(new u0({color:1579035})),R=new b(this.trackGeo(new N0(2.34,1.12,1.16)),[W,X,N,Y,H,H]);R.position.set(0,0.78,0),R.castShadow=!0,R.receiveShadow=!0,Q.add(R);let D=new b(this.trackGeo(new N0(2.38,0.1,1.2)),q);D.position.set(0,1.38,0),D.castShadow=!0;let G=new b(this.trackGeo(new N0(2.04,0.09,0.96)),N);G.position.set(-0.04,1.46,0),Q.add(D,G);let L=this.trackGeo(new N0(0.1,0.11,1.24)),k=new b(L,F);k.position.set(1.19,0.28,0);let M=new b(L,F);M.position.set(-1.19,0.28,0);let B=this.trackGeo(new N0(0.06,0.16,0.12)),_=new b(B,F);_.position.set(1.12,1.06,-0.64);let E=new b(B,F);E.position.set(1.12,1.06,0.64),Q.add(k,M,_,E);let A=new b(this.trackGeo(new p0(0.12,0.12,0.06,10)),O);A.rotation.z=Math.PI/2,A.position.set(1.18,0.56,0);let C=this.trackMat(new f0({color:16707722})),j=this.trackGeo(new LJ(0.085,8,6)),P=new b(j,C);P.position.set(1.18,0.44,-0.38);let w=new b(j,C);w.position.set(1.18,0.44,0.38),Q.add(A,P,w);let p=this.trackMat(new f0({color:16096779})),S=this.trackGeo(new LJ(0.065,6,5)),u=[];for(let[X0,J0]of[[1.14,-0.52],[1.14,0.52],[-1.14,-0.52],[-1.14,0.52]]){let H0=new b(S,p);H0.position.set(X0,1.44,J0),H0.visible=!1,Q.add(H0),u.push(H0)}let s=[];if($){let X0=new b(this.trackGeo(new N0(0.42,0.08,0.36)),q);X0.position.set(0.18,1.54,0);let J0=new b(this.trackGeo(new p0(0.18,0.18,0.08,12)),O);J0.rotation.x=Math.PI/2,J0.position.set(0.18,1.72,0),Q.add(X0,J0)}else{let X0=new b(this.trackGeo(new p0(0.075,0.1,0.48,8)),O);X0.position.set(-0.62,1.72,0.24);let J0=new b(this.trackGeo(new p0(0.12,0.08,0.08,8)),O);J0.position.set(-0.62,1.96,0.24),Q.add(X0,J0);let H0=this.trackGeo(new LJ(0.15,7,5));for(let D0=0;D0<3;D0++){let k0=this.trackMat(new f0({color:15857145,transparent:!0,opacity:0.65,depthWrite:!1})),h0=new b(H0,k0);h0.position.set(-0.62,2.08+D0*0.22,0.24),Q.add(h0),s.push(h0)}}let f=new j0,d=this.trackGeo(new mJ(0.54,3,14,1,!0));d.rotateZ(Math.PI/2);let g=this.trackMat(new f0({color:16708551,alphaMap:this.headlightFadeTex,transparent:!0,opacity:0.28,blending:X9,depthWrite:!1,side:U8})),m=new b(d,g);m.position.set(2.65,0.36,-0.35),m.rotation.z=-0.07;let e=new b(d,g);e.position.set(2.65,0.36,0.35),e.rotation.z=-0.07,f.add(m,e),f.visible=!1,Q.add(f);let q0=this.trackGeo(new p0(0.24,0.24,0.14,12));q0.rotateX(Math.PI/2);let a=this.trackGeo(new p0(0.11,0.11,0.16,8));a.rotateX(Math.PI/2);let r=[];for(let[X0,J0]of[[-0.72,-0.56],[-0.72,0.56],[0.72,-0.56],[0.72,0.56]]){let H0=new b(q0,V);H0.position.set(X0,0.24,J0);let D0=new b(a,O);H0.add(D0),Q.add(H0),r.push(H0)}let Z0=this.trackGeo(new G9(1,16));Z0.rotateX(-Math.PI/2);let K0=new b(Z0,this.gShadowMat);return K0.scale.set(1.38,1,0.72),K0.position.set(0,0.025,0),K0.renderOrder=2,Q.add(K0),{root:Q,wheels:r,headlightCones:f,headlightMat:g,bodyMats:[H,W,X],hazardFlashers:u,steamPuffs:s,curYaw:0,initedYaw:!1}}buildCableLines(){let J=[];for(let $ of f8)for(let K=0;K<$.stations.length-1;K++){let Z=$.stations[K],U=$.stations[K+1],H=KJ(Z.x),W=QJ(Z.y),X=KJ(U.x),q=QJ(U.y),N=new W6(new y(H,q6,W),new y((H+X)*0.5,q6-0.84,(W+q)*0.5),new y(X,q6,q));J.push(new p6(N,14,0.013,4,!1))}let Q=aJ(J,!1,!1);for(let $ of J)$.dispose();if(Q){let $=this.trackMat(new f0({color:15262936,transparent:!0,opacity:0.5,depthWrite:!1}));this.cableMat=$;let K=new b(this.trackGeo(Q),$);kJ(K),this.cablesGroup.add(K)}}createGondolaVisual(J){let Q=new j0,$=new j0;Q.add($);let K=this.trackMat(new u0({color:J})),Z=this.trackMat(new x0({map:this.gondolaTex.map,emissive:16639626,emissiveMap:this.gondolaTex.emissiveMap,emissiveIntensity:0.22,roughness:0.65})),U=Z,H=new b(this.gTrolleyGeo,this.gBrassMat),W=new b(this.gRoofGeo,K);W.scale.set(1.26,1,0.96),W.position.set(0,-0.68,0);let X=new b(this.gChimneyGeo,this.gCopperMat);X.position.set(-0.24,-0.52,0.14);let q=this.trackMat(new f0({color:15857145,transparent:!0,opacity:0.55,depthWrite:!1})),N=new b(this.gSteamGeo,q);N.position.set(-0.24,-0.34,0.14);let Y=new b(this.gBodyGeo,[U,U,this.gFloorMat,this.gFloorMat,Z,Z]);Y.position.set(0,-1.07,0),Y.castShadow=!0;let F=new b(this.gBumperGeo,this.gBrassMat);F.position.set(0,-1.35,0);let O=new b(this.gLanternGeo,this.gLanternMat);O.position.set(0,-1.46,0),$.add(H,W,X,N,Y,F,O);let V=new b(this.gShadowGeo,this.gShadowMat);return V.renderOrder=1,{root:Q,cabinPivot:$,roofMat:K,sideMat:Z,endMat:U,steamPuff:N,groundShadow:V}}createBoatVisual(){let J=new j0,Q=this.trackTex(e1()),$=this.trackMat(new u0({map:Q})),K=this.trackMat(new u0({color:6043160})),Z=this.trackMat(new u0({color:14427686})),U=this.trackMat(new x0({color:14251782,roughness:0.35,metalness:0.65})),H=this.trackMat(new u0({color:13935466})),W=this.trackMat(new f0({color:16707722})),X=[],q=new N0(1.38,0.08,0.62);q.translate(0,0.06,0);let N=new N0(1.42,0.24,0.08);N.rotateX(0.18),N.translate(0,0.18,-0.34);let Y=new N0(1.42,0.24,0.08);Y.rotateX(-0.18),Y.translate(0,0.18,0.34);let F=new N0(0.1,0.24,0.66);F.rotateZ(0.2),F.translate(-0.72,0.19,0);let O=new mJ(0.4,0.56,4);O.rotateZ(-Math.PI/2),O.rotateX(Math.PI/4),O.scale(1,0.52,0.94),O.translate(0.92,0.22,0),X.push(q,N,Y,F,O);let V=this.trackGeo(aJ(X,!1,!0));for(let q0 of X)q0.dispose();let R=new b(V,$);R.castShadow=!0;let D=new b(this.trackGeo(new N0(0.32,0.06,0.64)),K);D.position.set(-0.04,0.24,0);let G=new b(this.trackGeo(new N0(0.24,0.06,0.5)),K);G.position.set(0.46,0.24,0);let L=new b(this.trackGeo(new N0(0.28,0.06,0.34)),Z);L.position.set(-0.04,0.29,0);let k=new b(this.trackGeo(new p0(0.022,0.026,0.52,6)),U);k.position.set(0.84,0.44,0);let M=new b(this.trackGeo(new N0(0.22,0.03,0.03)),U);M.position.set(0.94,0.68,0);let B=new b(this.trackGeo(new p0(0.095,0.095,0.18,10)),W);B.position.set(1.02,0.56,0);let _=this.trackGeo(new p0(0.105,0.105,0.03,10)),E=new b(_,K);E.position.set(1.02,0.66,0);let A=new b(_,K);A.position.set(1.02,0.46,0);let C=(q0)=>{let a=new j0;a.position.set(0.06,0.28,q0*0.36);let r=new b(this.trackGeo(new p0(0.03,0.03,0.08,6)),U),Z0=new b(this.trackGeo(new p0(0.022,0.024,0.92,6)),H);Z0.rotation.x=Math.PI/2,Z0.position.set(0,-0.02,q0*0.34);let K0=new b(this.trackGeo(new N0(0.14,0.025,0.36)),H);return K0.position.set(0,-0.04,q0*0.86),a.add(r,Z0,K0),a},j=C(-1),P=C(1),w=this.trackGeo(new GJ(0.96,0.96)),p=this.trackMat(new f0({color:16777215,side:zJ})),S=new b(w,p);S.position.set(-0.04,0.72,0);let u=new j0,s=this.trackMat(new f0({color:14742270,transparent:!0,opacity:0.44,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),f=this.trackGeo(new Y9(0.68,0.86,20));f.rotateX(-Math.PI/2);let d=new b(f,s);d.renderOrder=2;let g=this.trackGeo(new GJ(0.95,0.14));g.rotateX(-Math.PI/2);let m=new b(g,s);m.position.set(-1.12,0,-0.34),m.rotation.y=0.32,m.renderOrder=2;let e=new b(g,s);return e.position.set(-1.12,0,0.34),e.rotation.y=-0.32,e.renderOrder=2,u.add(d,m,e),J.add(R,D,G,L,k,M,B,E,A,j,P,S,u),{root:J,leftOarPivot:j,rightOarPivot:P,riderMesh:S,riderGeo:w,wakeGroup:u}}spanYawAndY(J,Q,$,K){let Z=f8[J];if(!Z||Z.stations.length<2)return{yaw:0,y:q6};let U=0,H=K??0,W=!1;for(let q=0;q<Z.stations.length-1;q++){let N=Z.stations[q],Y=Z.stations[q+1],F=Y.x-N.x,O=Y.y-N.y,V=F*F+O*O||1,R=((Q-N.x)*F+($-N.y)*O)/V;if(R>=-0.03&&R<=1.03){let D=Math.max(0,Math.min(1,R)),G=N.x+F*D,L=N.y+O*D;if(Math.hypot(Q-G,$-L)<=1.2){U=Math.atan2(O,F),H=K!==void 0?Math.max(0,Math.min(1,K)):D,W=!0;break}}}let X=W?H:K!==void 0?Math.max(0,Math.min(1,K)):0;return{yaw:U,y:q6-2*X*(1-X)*0.84}}update(J,Q,$,K,Z,U,H,W,X,q,N,Y,F){let O=Z==="night"?0.34:Z==="scarlet"?0.16:0,V=Z==="night"?1.05:Z==="scarlet"?0.55:0.22;if(X){let L=Math.floor(Q/360)%2===0;for(let k=0;k<X.buses.length&&k<this.busVisuals.length;k++){let M=X.buses[k],B=this.busVisuals[k],_=KJ(M.x),E=QJ(M.y),A=$Y(M.x,M.y,U),C=M.speed>0.2?Math.sin(Q*0.018+k)*0.02:0;B.root.position.set(_,A+C,E);let j=o1(M.dir);if(!B.initedYaw)B.curYaw=j,B.initedYaw=!0;else B.curYaw=a1(B.curYaw,j,1-Math.exp(-$*10));B.root.rotation.y=B.curYaw,B.headlightCones.visible=O>0.01,B.headlightMat.opacity=O;for(let p of B.bodyMats)p.emissiveIntensity=V;let P=M.speed<0.15;for(let p of B.hazardFlashers)p.visible=P&&L;for(let p of B.wheels)p.rotation.z=-M.wheelPhase*1.4;for(let p=0;p<B.steamPuffs.length;p++){let S=B.steamPuffs[p],u=(Q*0.0018+p/3)%1;S.position.set(-0.62-u*0.55,2.02+u*0.72,0.24),S.scale.setScalar(0.55+u*1.05),S.material.opacity=(1-u)*0.62}let w=0;for(let p of N)if(p.busIdx===k&&p.chat)F.push({wx:_,wy:A+1.92+w*0.45,wz:E,speaker:p.name,text:p.chat}),w++}}let R=q?q.get3DSnapshot(J):null,D=R?R.clockSec:Q*0.001,G=0;for(let L=0;L<f8.length;L++)for(let k=0;k<XQ;k++){let M=this.gondolaVisuals[G++],B=aH(D,L,k),_=KJ(B.x),E=QJ(B.y),A=this.spanYawAndY(L,B.x,B.y,B.segT);M.root.position.set(_,A.y,E),M.root.rotation.y=A.yaw,M.cabinPivot.rotation.x=Math.sin(Q*0.0024+L*1.9+k*3.1)*0.055,M.cabinPivot.rotation.z=Math.cos(Q*0.0018+L+k)*0.028,M.sideMat.emissiveIntensity=V;let C=(Q*0.002+L*0.37+k*0.5)%1;M.steamPuff.position.set(-0.24-C*0.22,-0.34+C*0.44,0.14),M.steamPuff.scale.setScalar(0.5+C*0.9),M.steamPuff.material.opacity=(1-C)*0.5;let j=U?oJ(U,Math.round(B.x),Math.round(B.y)):"",P=j==="W"?F9+0.03:j==="B"?A9+0.02:0.018;M.groundShadow.position.set(_,P,E);let w=0;for(let p of Y)if(p.lineIdx===L&&p.cabinIdx===k&&p.chat)F.push({wx:_,wy:A.y+0.25+w*0.45,wz:E,speaker:p.name,text:p.chat}),w++}if(this.cableMat)this.cableMat.opacity=R?.mode==="cablecar"?0.95:0.5;if(R&&R.mode==="cablecar"){let L=Math.max(0,R.rideLineIdx);this.playerGondola.root.visible=!0,this.playerGondola.groundShadow.visible=!0;let k=KJ(R.rideCurX),M=QJ(R.rideCurY),B=this.spanYawAndY(L,R.rideCurX,R.rideCurY);this.playerGondola.root.position.set(k,B.y,M),this.playerGondola.root.rotation.y=B.yaw,this.playerGondola.cabinPivot.rotation.x=Math.sin(Q*0.0028)*0.06;let _=f8[L];if(_)this.playerGondola.roofMat.color.set(_.color).lerp(iH,0.3);this.playerGondola.sideMat.emissiveIntensity=Math.max(0.45,V);let E=Q*0.0022%1;this.playerGondola.steamPuff.position.set(-0.24-E*0.22,-0.34+E*0.44,0.14),this.playerGondola.steamPuff.scale.setScalar(0.55+E*0.9),this.playerGondola.steamPuff.material.opacity=(1-E)*0.55;let A=U?oJ(U,Math.round(R.rideCurX),Math.round(R.rideCurY)):"";this.playerGondola.groundShadow.position.set(k,A==="W"?F9+0.03:A==="B"?A9+0.02:0.018,M)}else this.playerGondola.root.visible=!1,this.playerGondola.groundShadow.visible=!1;if(R&&R.mode==="boat"){this.boatRoot.visible=!0;let L=KJ(R.boatX),k=QJ(R.boatY),M=Math.sin(Q*0.004)*0.028;this.boatRoot.position.set(L,F9+0.05+M,k),this.boatRoot.rotation.y=R.boatHeading;let B=Math.sin(R.boatOarPhase)*0.52,_=Math.cos(R.boatOarPhase)*0.18;this.leftOarPivot.rotation.set(-_,B,0),this.rightOarPivot.rotation.set(_,-B,0),this.boatWakeGroup.position.y=-0.015-M,this.boatWakeGroup.scale.setScalar(R.boatBoosted?1.38+Math.sin(Q*0.02)*0.12:1),this.boatRiderMesh.rotation.y=K-R.boatHeading;let E=H.get(W);if(E){let A=this.textures.getLitAtlasMaterial(E.img,"char");if(this.boatRiderMesh.material!==A)this.boatRiderMesh.material=A;let C=`${W}:${E.sx}:${E.sy}`;if(this.boatRiderLastKey!==C)this.textures.applyCharFrameUV(this.boatRiderGeo,E,1,0),this.boatRiderLastKey=C}}else this.boatRoot.visible=!1;if(R&&R.mode==="catapult_aim"){let L=KJ(R.catOriginX),k=QJ(R.catOriginY),M=KJ(R.targetX),B=QJ(R.targetY),_=Math.hypot(M-L,B-k),E=Math.max(2.6,Math.min(8.5,_*0.34));this.arcBeadMatA.color.setHex(R.aimGap?12616956:R.targetValid?16638023:16281969),this.arcBeadMatB.color.setHex(R.aimGap?16007006:R.targetValid?3003583:15680580);for(let A=0;A<this.arcBeads.length;A++){let C=(A+Q*0.002%1)/this.arcBeads.length,j=this.arcBeads[A];j.visible=!0,j.position.set(L+(M-L)*C,0.55+4*E*C*(1-C),k+(B-k)*C),j.rotation.set(Q*0.004+A,Q*0.005,0),j.scale.setScalar(0.75+Math.sin(C*Math.PI)*0.45)}this.reticleOuter.visible=!0,this.reticleInner.visible=!0,this.reticleOuter.position.set(M,0.048,B),this.reticleInner.position.set(M,0.049,B),this.reticleOuter.scale.setScalar(1+Math.sin(Q*0.01)*0.12),this.reticleOuter.rotation.y=Q*0.003,this.reticleMat.color.setHex(R.aimGap?11032055:R.targetValid?4906624:15680580),this.flyRiderMesh.visible=!1,this.flyShadowMesh.visible=!1}else if(R&&R.mode==="catapult_fly"){for(let _ of this.arcBeads)_.visible=!1;this.reticleOuter.visible=!1,this.reticleInner.visible=!1;let L=KJ(R.flyCurX),k=QJ(R.flyCurY),M=Math.max(0.55,R.flyCurZ/WJ+0.55);this.flyRiderMesh.visible=!R.astride,this.flyRiderMesh.position.set(L,M,k),this.flyRiderMesh.rotation.set(0,K,R.flySpin);let B=H.get(W);if(B){let _=this.textures.getLitAtlasMaterial(B.img,"char");if(this.flyRiderMesh.material!==_)this.flyRiderMesh.material=_;let E=`${W}:${B.sx}:${B.sy}`;if(this.flyRiderLastKey!==E){if(W.startsWith("touhou/"))this.textures.applySpriteRefUV(this.flyRiderGeo,B);else this.textures.applyCharFrameUV(this.flyRiderGeo,B,1,0);this.flyRiderLastKey=E}}this.flyShadowMesh.visible=!0,this.flyShadowMesh.position.set(L,0.038,k),this.flyShadowMesh.scale.setScalar(Math.max(0.32,1-M*0.09))}else{for(let L of this.arcBeads)L.visible=!1;this.reticleOuter.visible=!1,this.reticleInner.visible=!1,this.flyRiderMesh.visible=!1,this.flyShadowMesh.visible=!1}if(R&&R.mode==="gap_warp"){this.gapGroup.visible=!0;let L=R.gapProgress,k=L<0.5?R.gapFromX:R.gapToX,M=L<0.5?R.gapFromY:R.gapToY;this.gapGroup.position.set(KJ(k),1.18,QJ(M)),this.gapGroup.rotation.y=K;let B=Math.sin(L*Math.PI);this.gapGroup.scale.setScalar(0.32+B*1.05),this.gapHaloMesh.rotation.z=Q*0.008}else this.gapGroup.visible=!1}dispose(){for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();for(let J of this.ownedTexs)J.dispose();this.ownedGeos.length=0,this.ownedMats.length=0,this.ownedTexs.length=0}}var KY=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = clip.xyww;
  }
`,ZY=`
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
`,UY=`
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
`,HY=`
  uniform sampler2D uMap;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor * tex.rgb, a);
  }
`,WY=`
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
`,XY=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying vec3 vColor;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * uOpacity;
    if (a < 0.05) discard;
    gl_FragColor = vec4(vColor * tex.rgb, a);
  }
`,rJ={clear:{skyTop:3903444,skyHorizon:12444410,skyBottom:8171732,fogHex:12378359,fogDensity:0.0062,sunHex:16774620,sunIntensity:1.55,hemiSky:14676735,hemiGround:6058834,hemiIntensity:1.05,starAmount:0,moonOpacity:0,lanternGlow:0,particleColorA:16758741,particleColorB:16639626,particleSize:0.24},scarlet:{skyTop:6033448,skyHorizon:14047853,skyBottom:4985892,fogHex:12733022,fogDensity:0.0145,sunHex:16752296,sunIntensity:1.18,hemiSky:16754360,hemiGround:5054253,hemiIntensity:0.9,starAmount:0.08,moonOpacity:0.18,lanternGlow:0.58,particleColorA:16478597,particleColorB:16622767,particleSize:0.3},night:{skyTop:462116,skyHorizon:1715802,skyBottom:792368,fogHex:1385802,fogDensity:0.0108,sunHex:12113151,sunIntensity:0.62,hemiSky:5008560,hemiGround:1383988,hemiIntensity:0.62,starAmount:1,moonOpacity:1,lanternGlow:1,particleColorA:16707722,particleColorB:8843180,particleSize:0.28},snow:{skyTop:8365260,skyHorizon:15331064,skyBottom:12176610,fogHex:14674421,fogDensity:0.0112,sunHex:16120319,sunIntensity:1.32,hemiSky:16317180,hemiGround:8162464,hemiIntensity:1.08,starAmount:0,moonOpacity:0,lanternGlow:0.35,particleColorA:16777215,particleColorB:16502760,particleSize:0.26}},rH={...rJ.clear,skyTop:5926840,skyHorizon:16757611,skyBottom:13208170,fogHex:15907210,fogDensity:0.0078,sunHex:16755036,sunIntensity:1.5,hemiSky:16765869,hemiGround:5917269,hemiIntensity:0.86,lanternGlow:0.42},qQ=320,h8=3;function qY(){let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d"),$=Q.createRadialGradient(32,32,2,32,32,32);$.addColorStop(0,"rgba(255, 255, 255, 1.0)"),$.addColorStop(0.32,"rgba(255, 244, 210, 0.72)"),$.addColorStop(0.68,"rgba(255, 210, 140, 0.22)"),$.addColorStop(1,"rgba(255, 180, 100, 0.0)"),Q.fillStyle=$,Q.fillRect(0,0,64,64);let K=new MJ(J);return K.needsUpdate=!0,K}class bK{group=new j0;skyMesh;skyMat;moonGroup=new j0;moonDiscGeo;moonDiscMat;moonHaloMat;glowTex;petalTex;pointLights=[];bestIdxScratch=new Int32Array(h8);bestD2Scratch=new Float64Array(h8);haloPoints=null;haloMat;builtAnchorVer=-1;pointLightsEnabled=!0;particles;partMat;lastParticleWeather=null;curSkyTop=new B0(rJ.clear.skyTop);curSkyHorizon=new B0(rJ.clear.skyHorizon);curSkyBottom=new B0(rJ.clear.skyBottom);curFog=new B0(rJ.clear.fogHex);curSun=new B0(rJ.clear.sunHex);curHemiSky=new B0(rJ.clear.hemiSky);curHemiGround=new B0(rJ.clear.hemiGround);curFogDensity=rJ.clear.fogDensity;curSunIntensity=rJ.clear.sunIntensity;curHemiIntensity=rJ.clear.hemiIntensity;curStar=0;curMoon=0;curLanternGlow=rJ.clear.lanternGlow;tmpColor=new B0;tmpColor2=new B0;targetColor(J,Q,$){let K=this.tmpColor.setHex(Q[J]);if($){if($.golden>0)K.lerp(this.tmpColor2.setHex(rH[J]),$.golden);if($.night>0)K.lerp(this.tmpColor2.setHex(rJ.night[J]),$.night)}return K}targetValue(J,Q,$){let K=Q[J];if($)K+=(rH[J]-K)*$.golden,K+=(rJ.night[J]-K)*$.night;return K}constructor(){this.group.name="Weather3D",this.glowTex=qY();let J=document.createElement("canvas");J.width=16,J.height=16;let Q=J.getContext("2d");Q.fillStyle="#ffffff",Q.beginPath(),Q.ellipse(8,8,6,4.5,Math.PI/6,0,Math.PI*2),Q.fill(),this.petalTex=new MJ(J),this.petalTex.needsUpdate=!0,this.skyMat=new q9({vertexShader:KY,fragmentShader:ZY,side:K9,depthTest:!0,depthWrite:!1,depthFunc:P6,uniforms:{uTopColor:{value:this.curSkyTop.clone()},uHorizonColor:{value:this.curSkyHorizon.clone()},uBottomColor:{value:this.curSkyBottom.clone()},uStarAmount:{value:0},uTime:{value:0}}}),this.skyMesh=new b(new LJ(185,24,16),this.skyMat),this.skyMesh.renderOrder=999,this.skyMesh.frustumCulled=!1,this.group.add(this.skyMesh),this.moonDiscMat=new f0({color:16775388,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.moonDiscGeo=new LJ(7.6,18,14);let $=new b(this.moonDiscGeo,this.moonDiscMat);this.moonHaloMat=new b6({map:this.glowTex,color:16707722,transparent:!0,opacity:0,blending:X9,depthWrite:!1,fog:!1});let K=new x7(this.moonHaloMat);K.scale.set(36,36,1),this.moonGroup.add($,K),this.moonGroup.visible=!1,this.group.add(this.moonGroup);for(let W=0;W<h8;W++){let X=new a7(16762477,0,12,1.7);this.pointLights.push(X),this.group.add(X)}this.haloMat=new q9({vertexShader:UY,fragmentShader:HY,transparent:!0,depthWrite:!1,blending:X9,uniforms:{uMap:{value:this.glowTex},uTime:{value:0},uLanternGlow:{value:0},uPixelRatio:{value:1}}});let Z=new Float32Array(qQ*3),U=new Float32Array(qQ*4);for(let W=0;W<qQ;W++)Z[W*3]=(Math.random()-0.5)*34,Z[W*3+1]=Math.random()*9.6,Z[W*3+2]=(Math.random()-0.5)*34,U[W*4]=Math.random()*Math.PI*2,U[W*4+1]=0.6+Math.random()*0.9,U[W*4+2]=Math.random(),U[W*4+3]=(Math.random()-0.5)*2;let H=new vJ;H.setAttribute("position",new jJ(Z,3)),H.setAttribute("aSeed",new jJ(U,4)),this.partMat=new q9({vertexShader:WY,fragmentShader:XY,transparent:!0,depthWrite:!1,blending:H8,uniforms:{uMap:{value:this.petalTex},uTime:{value:0},uCamTarget:{value:new y},uSpan:{value:34},uFallSpeed:{value:0.72},uWindX:{value:0.45},uIsNight:{value:0},uSize:{value:0.24},uPixelRatio:{value:1},uOpacity:{value:0.8},uColorA:{value:new B0(rJ.clear.particleColorA)},uColorB:{value:new B0(rJ.clear.particleColorB)}}}),this.particles=new g6(H,this.partMat),this.particles.frustumCulled=!1,this.group.add(this.particles)}setPointLightsEnabled(J){if(this.pointLightsEnabled=J,!J)for(let Q of this.pointLights)Q.intensity=0}setParticleBudgetRatio(J){this.particles.geometry.setDrawRange(0,Math.max(40,Math.round(qQ*J)))}syncHalos(J,Q){if(this.builtAnchorVer===Q)return;if(this.builtAnchorVer=Q,this.haloPoints)this.group.remove(this.haloPoints),this.haloPoints.geometry.dispose(),this.haloPoints=null;if(J.length===0)return;let $=J.length,K=new Float32Array($*3),Z=new Float32Array($*3),U=new Float32Array($),H=new Float32Array($),W=new Float32Array($),X=new B0;for(let N=0;N<$;N++){let Y=J[N];K[N*3]=Y.x,K[N*3+1]=Y.y,K[N*3+2]=Y.z,X.setHex(Y.color),Z[N*3]=X.r,Z[N*3+1]=X.g,Z[N*3+2]=X.b,U[N]=Y.kind==="bonfire"?2.6:Y.kind==="stall"?2.2:1.75,H[N]=Y.intensity,W[N]=N*1.73}let q=new vJ;q.setAttribute("position",new jJ(K,3)),q.setAttribute("aColor",new jJ(Z,3)),q.setAttribute("aSize",new jJ(U,1)),q.setAttribute("aIntensity",new jJ(H,1)),q.setAttribute("aPhase",new jJ(W,1)),this.haloPoints=new g6(q,this.haloMat),this.haloPoints.frustumCulled=!1,this.group.add(this.haloPoints)}configureParticles(J){if(this.lastParticleWeather===J)return;this.lastParticleWeather=J;let Q=rJ[J],$=J==="night",K=J==="clear"||J==="snow";this.partMat.uniforms.uMap.value=K?this.petalTex:this.glowTex,this.partMat.uniforms.uFallSpeed.value=$?0:J==="snow"?1.85:J==="scarlet"?0.35:0.72,this.partMat.uniforms.uWindX.value=$?0.32:J==="snow"?-0.95:J==="scarlet"?0.75:0.45,this.partMat.uniforms.uIsNight.value=$?1:0,this.partMat.uniforms.uSize.value=Q.particleSize,this.partMat.uniforms.uOpacity.value=K?0.8:0.94,this.partMat.uniforms.uColorA.value.setHex(Q.particleColorA),this.partMat.uniforms.uColorB.value.setHex(Q.particleColorB),this.partMat.blending=K?H8:X9,this.partMat.needsUpdate=!0}update(J,Q,$,K,Z,U,H,W,X,q,N=0,Y=1,F=null){let O=rJ[$],V=Math.min(1,1-Math.exp(-J*3.2));if(this.curSkyTop.lerp(this.targetColor("skyTop",O,F),V),this.curSkyHorizon.lerp(this.targetColor("skyHorizon",O,F),V),this.curSkyBottom.lerp(this.targetColor("skyBottom",O,F),V),this.curFog.lerp(this.targetColor("fogHex",O,F),V),this.curSun.lerp(this.targetColor("sunHex",O,F),V),this.curHemiSky.lerp(this.targetColor("hemiSky",O,F),V),this.curHemiGround.lerp(this.targetColor("hemiGround",O,F),V),this.curFogDensity+=(this.targetValue("fogDensity",O,F)-this.curFogDensity)*V,this.curSunIntensity+=(this.targetValue("sunIntensity",O,F)-this.curSunIntensity)*V,this.curHemiIntensity+=(this.targetValue("hemiIntensity",O,F)-this.curHemiIntensity)*V,this.curStar+=(this.targetValue("starAmount",O,F)-this.curStar)*V,this.curMoon+=(this.targetValue("moonOpacity",O,F)-this.curMoon)*V,this.curLanternGlow+=(this.targetValue("lanternGlow",O,F)-this.curLanternGlow)*V,H.color.copy(this.curFog),H.density=this.curFogDensity,U.background instanceof B0)U.background.copy(this.curFog);W.color.copy(this.curSun),W.intensity=this.curSunIntensity,X.color.copy(this.curHemiSky),X.groundColor.copy(this.curHemiGround),X.intensity=this.curHemiIntensity;let R=Q*0.001;if(this.skyMesh.position.copy(Z),this.skyMat.uniforms.uTopColor.value.copy(this.curSkyTop),this.skyMat.uniforms.uHorizonColor.value.copy(this.curSkyHorizon),this.skyMat.uniforms.uBottomColor.value.copy(this.curSkyBottom),this.skyMat.uniforms.uStarAmount.value=this.curStar,this.skyMat.uniforms.uTime.value=R,this.moonGroup.visible=this.curMoon>0.02,this.moonGroup.visible)this.moonGroup.position.set(Z.x-10,Z.y+10,Z.z-132),this.moonDiscMat.opacity=this.curMoon,this.moonHaloMat.opacity=this.curMoon*0.65;if(this.syncHalos(q,N),this.haloPoints){let G=this.curLanternGlow>0.06;if(this.haloPoints.visible=G,G)this.haloMat.uniforms.uTime.value=R,this.haloMat.uniforms.uLanternGlow.value=this.curLanternGlow,this.haloMat.uniforms.uPixelRatio.value=Y}let D=Q*0.006;if(this.pointLightsEnabled&&this.curLanternGlow>0.2&&q.length>0){let G=this.bestIdxScratch,L=this.bestD2Scratch;for(let k=0;k<h8;k++)G[k]=-1,L[k]=1/0;for(let k=0;k<q.length;k++){let M=q[k],B=M.x-K.x,_=M.z-K.z,E=B*B+_*_;if(E>420)continue;let A=0;for(let C=1;C<h8;C++)if(L[C]>L[A])A=C;if(E<L[A])L[A]=E,G[A]=k}for(let k=0;k<h8;k++){let M=this.pointLights[k],B=G[k];if(B>=0){let _=q[B],E=_.kind==="bonfire"?0.88+0.22*Math.sin(D*2.4+B):0.96+0.04*Math.sin(D+B);M.position.set(_.x,_.y+0.25,_.z),M.color.setHex(_.color),M.intensity=this.curLanternGlow*4.4*_.intensity*E}else M.intensity=0}}else for(let G=0;G<h8;G++)this.pointLights[G].intensity=0;this.configureParticles(F&&F.night>0.55?"night":$),this.partMat.uniforms.uTime.value=R,this.partMat.uniforms.uCamTarget.value.copy(K),this.partMat.uniforms.uPixelRatio.value=Y}dispose(){if(this.skyMesh.geometry.dispose(),this.skyMat.dispose(),this.moonDiscGeo.dispose(),this.moonDiscMat.dispose(),this.moonHaloMat.dispose(),this.glowTex.dispose(),this.petalTex.dispose(),this.haloPoints)this.haloPoints.geometry.dispose();this.haloMat.dispose(),this.particles.geometry.dispose(),this.partMat.dispose()}}function wG(J){let{canvas:Q,hudCanvas:$,onContextLost:K}=J,Z=$.getContext("2d"),U=new LK({canvas:Q,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});U.outputColorSpace=AJ,U.toneMapping=T6,U.toneMappingExposure=1.08,U.shadowMap.enabled=!0,U.shadowMap.type=k8,U.shadowMap.autoUpdate=!1,U.shadowMap.needsUpdate=!0;let H=(J0)=>{J0.preventDefault(),K?.()};Q.addEventListener("webglcontextlost",H);let W=new f7,X=new B0(12378359),q=new h6(X.getHex(),0.0085);W.background=X.clone(),W.fog=q;let N=new s7(14676735,6058834,1.05);W.add(N);let Y=new t7(16774624,1.55);Y.position.set(18,28,16),Y.castShadow=!0,Y.shadow.mapSize.width=1024,Y.shadow.mapSize.height=1024,Y.shadow.camera.near=4,Y.shadow.camera.far=84,Y.shadow.camera.left=-20,Y.shadow.camera.right=20,Y.shadow.camera.top=20,Y.shadow.camera.bottom=-20,Y.shadow.bias=-0.0005,Y.shadow.normalBias=0.035,W.add(Y),W.add(Y.target);let F=new _K,O=new yK,V=new vK,R=new jK,D=new TK(O);D.setBespokeLandmarkBuilder((J0,H0,D0,k0,h0,g0)=>R.build(J0,H0,D0,k0,h0,g0),()=>R.clearGeometries());let G=new CK(O),L=new hK(O),k=new fK(O),M=new bK,B=new wK,_=[];W.add(M.group),W.add(V.group),W.add(D.group),W.add(G.group),W.add(L.group),W.add(k.group),W.add(B.group);let E=window.innerWidth||1,A=window.innerHeight||1,C=1,j=1,P=0,w=0,p=NaN,S=NaN,u=NaN,s=-1,f=Q.getBoundingClientRect(),d=null,g=0,m=!1,e=60,q0=0,a=0,r=0,Z0=document.getElementById("perf-hud"),K0=()=>{if(Q.style.display==="none")return;E=window.innerWidth||1,A=window.innerHeight||1;let J0=Math.min(window.devicePixelRatio||1,1.75),D0=Math.sqrt(2073600/Math.max(1,E*A)),k0=J0*j;if(k0>D0)k0=Math.max(0.75,D0);C=Math.max(0.5,k0),U.setPixelRatio(C),U.setSize(E,A,!1),$.width=Math.max(2,Math.floor(E*C)),$.height=Math.max(2,Math.floor(A*C)),$.style.width=`${E}px`,$.style.height=`${A}px`,F.setAspect(E/A);let h0=Q.getBoundingClientRect();if(h0.width>1&&h0.height>1)f=h0,F.setCachedRect(h0)};return K0(),window.addEventListener("resize",K0),{render:(J0)=>{let H0=performance.now(),{now:D0,dt:k0,simMs:h0,rttMs:g0,jitterMs:o0,slowLine:d0,grid:ZJ,tilemap:DJ,sprites:c0,worldVersion:OJ,buildingList:CJ,objectList:fJ,local:SJ,renderX:x,renderY:RJ,transport:r0,busSystem:hJ,easterEggs:R0,weather:t0}=J0;d=ZJ;let P0=R0?R0.getFxNow(D0):D0,n0=t0?t0.mode:"clear",uJ=t0?t0.visualMode():"clear";if(k0>0)e=e*0.9+1/k0*0.1;V.ensureBuilt(DJ,OJ);let T=DJ?.getData()??null;D.ensureBuilt(CJ,fJ,c0,T,OJ);let I=r0?.getCameraTarget()??hJ?.getCameraTarget()??null,l=I?I.x:x,W0=I?I.y:RJ,U0=r0?.mode==="cablecar"?3.8:r0?.mode==="catapult_fly"?2.4:0.35,O0=0,V0=0;if(r0){let Y0=r0.getShakeOffset(D0);O0+=Y0.sx,V0+=Y0.sy}if(R0){let Y0=R0.getShakeOffset(D0);O0+=Y0.sx,V0+=Y0.sy}F.update(k0,l,W0,U0,Boolean(I),O0,V0,ZJ);let i=F.getYawRad(),Q0=Math.round(F.target.x),G0=Math.round(F.target.z),v=Math.round((t0?t0.sunEast:0.9)*40)/40,$0=Q0!==p||G0!==u||v!==S;if($0)p=Q0,u=G0,S=v,Y.target.position.set(Q0,0,G0),Y.position.set(Q0+v*20,28-Math.abs(v)*6,G0+16);if(U.shadowMap.enabled){let Y0=P>=1?3:2;if($0||D.buildVersion!==s||++w>=Y0)s=D.buildVersion,w=0,U.shadowMap.needsUpdate=!0}if(M.update(k0,P0,n0,F.target,F.camera.position,W,q,Y,N,D.lightAnchors,D.buildVersion,C,t0?t0.natural:null),V.update(k0,P0,uJ,q.color,q.density,i,t0?t0.lakeMist(P0):0),t0)D.dragonEyeMat.color.set(t0.dragonEye());D.update(D0,P0,i,SJ.clickRing,T,t0?t0.darkness(P0):0);let t=F.getPreset()==="overview"?36:26;G.update(J0,i,P0,t);let F0=Boolean(r0?.hidesGroundPlayer())||Boolean(hJ?.isRiding());B.update(P0,i,ZJ,x,RJ,F0,J0.spellFx,J0.passport,J0.critters),_.length=0;let E0=Y6(J0.skins,J0.mySkinIdx);if(L.update(D0,P0,k0,i,uJ,T,c0,E0,hJ,r0,G.busPassengers,G.cablePassengers,_),k.update(D0,i,x,RJ,c0,J0.toys),U.render(W,F.camera),f.width<=1)f=Q.getBoundingClientRect();if(G.drawHudOverlay(Z,E,A,C,f,F,D0,_),R0?.isTimeStopped(D0))Z.setTransform(C,0,0,C,0,0),Z.fillStyle="rgba(148, 163, 184, 0.24)",Z.fillRect(0,0,E,A),Z.strokeStyle="rgba(199, 210, 254, 0.55)",Z.lineWidth=4,Z.strokeRect(2,2,E-4,A-4);if(g>0.01){if(Z.setTransform(C,0,0,C,0,0),Z.fillStyle="#0c0a09",Z.globalAlpha=g,Z.fillRect(0,0,E,A),Z.globalAlpha=1,!m)g=Math.max(0,g-k0*4.5)}if(Z0&&Z0.classList.contains("open")){let Y0=performance.now()-H0;if(q0=q0*0.85+h0*0.15,a=a*0.85+Y0*0.15,D0-r>200){r=D0;let b0=o0!==void 0?` (jit ${Math.round(o0)} ms)`:"",v0=U.info.render;Z0.textContent=`MODE  : 3D HD-2D (${F.getPreset()})
FPS   : ${Math.round(e)}
Sim   : ${q0.toFixed(2)} ms
Draw  : ${a.toFixed(2)} ms (${v0.calls} calls / ${v0.triangles} tris)
RTT   : ${Math.round(g0)} ms${b0}
DPR   : ${C.toFixed(2)} (Q ${Math.round(j*100)}%)`+(d0?`
${d0}`:"")}}},resize:K0,setActive(J0){if(J0)K0();else Z.setTransform(1,0,0,1,0,0),Z.clearRect(0,0,$.width,$.height)},snapCamera(J0,H0,D0){let k0=D0??d;if(!k0)return;F.snapTo2DPx(J0,H0,k0)},viewTiles(){return F.viewTiles()},screenToWorldPx(J0,H0,D0){let k0=D0??d;if(!k0){let h0=F.screenToGround(J0,H0,Q);return{x:h0.x*32,y:h0.z*32}}return F.screenToWorldPx(J0,H0,Q,k0)},screenToTile(J0,H0,D0){return F.screenToTile(J0,H0,Q)},projectTileToClient(J0,H0,D0=0){if(f.width<=1)f=Q.getBoundingClientRect();return F.projectWorldToClient(KJ(J0),D0,QJ(H0),f)},getCameraYawRad:()=>F.getYawRad(),getPreset:()=>F.getPreset(),cyclePreset:()=>F.cyclePreset(),rotateYaw:(J0)=>F.rotateYaw(J0),tiltPitch:(J0)=>F.tiltPitch(J0),zoomBy:(J0)=>F.zoomBy(J0),resetCamera:()=>F.reset(),stepDownQuality(){if(P>=2)return!1;if(P++,P===1)j=0.75,M.setParticleBudgetRatio(0.6);else j=0.6,U.shadowMap.enabled=!1,M.setPointLightsEnabled(!1),M.setParticleBudgetRatio(0.4);return K0(),!0},triggerFade(){m=!1,g=1},holdFade(){g=1,m=!0},releaseFade(){m=!1},captureFrameToCanvas(J0,H0,D0,k0,h0,g0,o0,d0,ZJ){try{return U.render(W,F.camera),J0.drawImage(Q,H0,D0,k0,h0,g0,o0,d0,ZJ),J0.drawImage($,H0,D0,k0,h0,g0,o0,d0,ZJ),!0}catch{return!1}},dispose(){window.removeEventListener("resize",K0),Q.removeEventListener("webglcontextlost",H),M.dispose(),L.dispose(),k.dispose(),B.dispose(),V.dispose(),D.dispose(),R.dispose(),G.dispose(),O.dispose(),U.dispose()}}}export{wG as createCampus3DRenderer};
