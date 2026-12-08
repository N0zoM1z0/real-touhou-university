import{h as MK}from"./main-d9p365b4.js";import{B as OH,C as QQ,F as T8,H as BH,M as DH}from"./main-d27ryr29.js";import{R as J9}from"./main-rasp67be.js";import"./main-9cdq4rw8.js";import"./main-1ajvr8x3.js";import{Ca as VH,Ea as RH,Ia as MH}from"./main-nkqdpfp6.js";import"./main-m2s1y7j2.js";import"./main-w59k2e5f.js";var VZ="187";var RZ=0,jQ=1,MZ=2;var I6=1,R7=2,r8=3,J8=0,sJ=1,SJ=2,D8=0,V8=1,iJ=2,vQ=3,yQ=4,kZ=5;var t8=100,LZ=101,BZ=102,IZ=103,AZ=104,zZ=200,_Z=201,PZ=202,CZ=203,TZ=204,SZ=205,wZ=206,jZ=207,vZ=208,yZ=209,fZ=210,hZ=211,bZ=212,xZ=213,gZ=214,pZ=0,mZ=1,uZ=2,fQ=3,dZ=4,lZ=5,cZ=6,nZ=7,sZ=0,iZ=1,oZ=2,z9=0,hQ=1,bQ=2,xQ=3,A6=4,gQ=5,pQ=6,mQ=7;var z6=301,e8=302,M7=303,k7=304,_6=1000,R8=1001,aZ=1002,BJ=1003,rZ=1004;var P6=1005;var G9=1006,L7=1007;var Q8=1008;var L9=1009,tZ=1010,eZ=1011,C6=1012,uQ=1013,$8=1014,p9=1015,_9=1016,dQ=1017,lQ=1018,M8=1020,JU=35902,QU=35899,$U=1021,KU=1022,m9=1023,J6=1026,K8=1027,ZU=1028,cQ=1029,k8=1030,nQ=1031;var sQ=1033,B7=33776,I7=33777,A7=33778,z7=33779,iQ=35840,oQ=35841,aQ=35842,rQ=35843,tQ=36196,eQ=37492,J$=37496,Q$=37488,$$=37489,_7=37490,K$=37491,Z$=37808,U$=37809,H$=37810,W$=37811,X$=37812,q$=37813,F$=37814,Y$=37815,G$=37816,N$=37817,E$=37818,O$=37819,D$=37820,V$=37821,R$=36492,M$=36494,k$=36495,L$=36283,B$=36284,P7=36285,I$=36286;var A$=0,UU=1,L8="",$9="srgb",z$="srgb-linear",_$="linear",DJ="srgb";var HU=512,WU=513,XU=514,P$=515,qU=516,FU=517,C$=518,T$=519;var S$="300 es",w$=2000;function CH(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function TH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function k6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function YU(){let J=k6("canvas");return J.style.display="block",J}var hK={},a8=null;function L6(...J){let Q="THREE."+J.shift();if(a8)a8("log",Q,...J);else console.log(Q,...J)}function GU(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function x0(...J){J=GU(J);let Q="THREE."+J.shift();if(a8)a8("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function p0(...J){J=GU(J);let Q="THREE."+J.shift();if(a8)a8("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function V6(...J){let Q=J.join(" ");if(Q in hK)return;hK[Q]=!0,x0(...J)}function NU(J,Q,$){return new Promise(function(K,Z){function U(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(U,$);break;default:K()}}setTimeout(U,$)})}var EU={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class u9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let K=$[J];if(K!==void 0){let Z=K.indexOf(Q);if(Z!==-1)K.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let K=$.slice(0);for(let Z=0,U=K.length;Z<U;Z++)K[Z].call(this,J);J.target=null}}}var cJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ZQ=Math.PI/180,D7=180/Math.PI;function B8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(cJ[J&255]+cJ[J>>8&255]+cJ[J>>16&255]+cJ[J>>24&255]+"-"+cJ[Q&255]+cJ[Q>>8&255]+"-"+cJ[Q>>16&15|64]+cJ[Q>>24&255]+"-"+cJ[$&63|128]+cJ[$>>8&255]+"-"+cJ[$>>16&255]+cJ[$>>24&255]+cJ[K&255]+cJ[K>>8&255]+cJ[K>>16&255]+cJ[K>>24&255]).toLowerCase()}function JJ(J,Q,$){return Math.max(Q,Math.min($,J))}function SH(J,Q){return(J%Q+Q)%Q}function UQ(J,Q,$){return(1-$)*J+$*Q}function OU(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function C7(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function DU(J,Q){if(Q.constructor===Float32Array)return J;let $=C7(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function VU(J,Q){if(Q.constructor===Float32Array)return J;let $=C7(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class A0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6],this.y=K[1]*Q+K[4]*$+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(JJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(JJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=this.x-J.x,U=this.y-J.y;return this.x=Z*$-U*K+J.x,this.y=Z*K+U*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class d9{constructor(J=0,Q=0,$=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=K}static slerpFlat(J,Q,$,K,Z,U,H){let W=$[K+0],X=$[K+1],q=$[K+2],G=$[K+3],Y=Z[U+0],F=Z[U+1],N=Z[U+2],V=Z[U+3];if(G!==V||W!==Y||X!==F||q!==N){let k=W*Y+X*F+q*N+G*V;if(k<0)Y=-Y,F=-F,N=-N,V=-V,k=-k;let O=1-H;if(k<0.9995){let E=Math.acos(k),M=Math.sin(E);O=Math.sin(O*E)/M,H=Math.sin(H*E)/M,W=W*O+Y*H,X=X*O+F*H,q=q*O+N*H,G=G*O+V*H}else{W=W*O+Y*H,X=X*O+F*H,q=q*O+N*H,G=G*O+V*H;let E=1/Math.sqrt(W*W+X*X+q*q+G*G);W*=E,X*=E,q*=E,G*=E}}J[Q]=W,J[Q+1]=X,J[Q+2]=q,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,K,Z,U){let H=$[K],W=$[K+1],X=$[K+2],q=$[K+3],G=Z[U],Y=Z[U+1],F=Z[U+2],N=Z[U+3];return J[Q]=H*N+q*G+W*F-X*Y,J[Q+1]=W*N+q*Y+X*G-H*F,J[Q+2]=X*N+q*F+H*Y-W*G,J[Q+3]=q*N-H*G-W*Y-X*F,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,K){return this._x=J,this._y=Q,this._z=$,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:K,_z:Z,_order:U}=J,H=Math.cos,W=Math.sin,X=H($/2),q=H(K/2),G=H(Z/2),Y=W($/2),F=W(K/2),N=W(Z/2);switch(U){case"XYZ":this._x=Y*q*G+X*F*N,this._y=X*F*G-Y*q*N,this._z=X*q*N+Y*F*G,this._w=X*q*G-Y*F*N;break;case"YXZ":this._x=Y*q*G+X*F*N,this._y=X*F*G-Y*q*N,this._z=X*q*N-Y*F*G,this._w=X*q*G+Y*F*N;break;case"ZXY":this._x=Y*q*G-X*F*N,this._y=X*F*G+Y*q*N,this._z=X*q*N+Y*F*G,this._w=X*q*G-Y*F*N;break;case"ZYX":this._x=Y*q*G-X*F*N,this._y=X*F*G+Y*q*N,this._z=X*q*N-Y*F*G,this._w=X*q*G+Y*F*N;break;case"YZX":this._x=Y*q*G+X*F*N,this._y=X*F*G+Y*q*N,this._z=X*q*N-Y*F*G,this._w=X*q*G-Y*F*N;break;case"XZY":this._x=Y*q*G-X*F*N,this._y=X*F*G-Y*q*N,this._z=X*q*N+Y*F*G,this._w=X*q*G+Y*F*N;break;default:x0("Quaternion: .setFromEuler() encountered an unknown order: "+U)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,K=Math.sin($);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],K=Q[4],Z=Q[8],U=Q[1],H=Q[5],W=Q[9],X=Q[2],q=Q[6],G=Q[10],Y=$+H+G;if(Y>0){let F=0.5/Math.sqrt(Y+1);this._w=0.25/F,this._x=(q-W)*F,this._y=(Z-X)*F,this._z=(U-K)*F}else if($>H&&$>G){let F=2*Math.sqrt(1+$-H-G);this._w=(q-W)/F,this._x=0.25*F,this._y=(K+U)/F,this._z=(Z+X)/F}else if(H>G){let F=2*Math.sqrt(1+H-$-G);this._w=(Z-X)/F,this._x=(K+U)/F,this._y=0.25*F,this._z=(W+q)/F}else{let F=2*Math.sqrt(1+G-$-H);this._w=(U-K)/F,this._x=(Z+X)/F,this._y=(W+q)/F,this._z=0.25*F}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(JJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let K=Math.min(1,Q/$);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,H=Q._x,W=Q._y,X=Q._z,q=Q._w;return this._x=$*q+U*H+K*X-Z*W,this._y=K*q+U*W+Z*H-$*X,this._z=Z*q+U*X+$*W-K*H,this._w=U*q-$*H-K*W-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:K,_z:Z,_w:U}=J,H=this.dot(J);if(H<0)$=-$,K=-K,Z=-Z,U=-U,H=-H;let W=1-Q;if(H<0.9995){let X=Math.acos(H),q=Math.sin(X);W=Math.sin(W*X)/q,Q=Math.sin(Q*X)/q,this._x=this._x*W+$*Q,this._y=this._y*W+K*Q,this._z=this._z*W+Z*Q,this._w=this._w*W+U*Q,this._onChangeCallback()}else this._x=this._x*W+$*Q,this._y=this._y*W+K*Q,this._z=this._z*W+Z*Q,this._w=this._w*W+U*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),K=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(K*Math.sin(J),K*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class y{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(bK.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(bK.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*K,this.y=Z[1]*Q+Z[4]*$+Z[7]*K,this.z=Z[2]*Q+Z[5]*$+Z[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements,U=1/(Z[3]*Q+Z[7]*$+Z[11]*K+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*K+Z[12])*U,this.y=(Z[1]*Q+Z[5]*$+Z[9]*K+Z[13])*U,this.z=(Z[2]*Q+Z[6]*$+Z[10]*K+Z[14])*U,this}applyQuaternion(J){let Q=this.x,$=this.y,K=this.z,Z=J.x,U=J.y,H=J.z,W=J.w,X=2*(U*K-H*$),q=2*(H*Q-Z*K),G=2*(Z*$-U*Q);return this.x=Q+W*X+U*G-H*q,this.y=$+W*q+H*X-Z*G,this.z=K+W*G+Z*q-U*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,K=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*K,this.y=Z[1]*Q+Z[5]*$+Z[9]*K,this.z=Z[2]*Q+Z[6]*$+Z[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this.z=JJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this.z=JJ(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(JJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:K,z:Z}=J,U=Q.x,H=Q.y,W=Q.z;return this.x=K*W-Z*H,this.y=Z*U-$*W,this.z=$*H-K*U,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return HQ.copy(this).projectOnVector(J),this.sub(HQ)}reflect(J){return this.sub(HQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(JJ($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,K=this.z-J.z;return Q*Q+$*$+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let K=Math.sin(Q)*J;return this.x=K*Math.sin($),this.y=Math.cos(Q)*J,this.z=K*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var HQ=new y,bK=new d9;class u0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,K,Z,U,H,W,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,H,W,X)}set(J,Q,$,K,Z,U,H,W,X){let q=this.elements;return q[0]=J,q[1]=K,q[2]=H,q[3]=Q,q[4]=Z,q[5]=W,q[6]=$,q[7]=U,q[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],H=$[3],W=$[6],X=$[1],q=$[4],G=$[7],Y=$[2],F=$[5],N=$[8],V=K[0],k=K[3],O=K[6],E=K[1],M=K[4],L=K[7],B=K[2],z=K[5],_=K[8];return Z[0]=U*V+H*E+W*B,Z[3]=U*k+H*M+W*z,Z[6]=U*O+H*L+W*_,Z[1]=X*V+q*E+G*B,Z[4]=X*k+q*M+G*z,Z[7]=X*O+q*L+G*_,Z[2]=Y*V+F*E+N*B,Z[5]=Y*k+F*M+N*z,Z[8]=Y*O+F*L+N*_,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8];return Q*U*q-Q*H*X-$*Z*q+$*H*W+K*Z*X-K*U*W}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8],G=q*U-H*X,Y=H*W-q*Z,F=X*Z-U*W,N=Q*G+$*Y+K*F;if(N===0)return this.set(0,0,0,0,0,0,0,0,0);let V=1/N;return J[0]=G*V,J[1]=(K*X-q*$)*V,J[2]=(H*$-K*U)*V,J[3]=Y*V,J[4]=(q*Q-K*W)*V,J[5]=(K*Z-H*Q)*V,J[6]=F*V,J[7]=($*W-X*Q)*V,J[8]=(U*Q-$*Z)*V,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,K,Z,U,H){let W=Math.cos(Z),X=Math.sin(Z);return this.set($*W,$*X,-$*(W*U+X*H)+U+J,-K*X,K*W,-K*(-X*U+W*H)+H+Q,0,0,1),this}scale(J,Q){return V6("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(WQ.makeScale(J,Q)),this}rotate(J){return V6("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(WQ.makeRotation(-J)),this}translate(J,Q){return V6("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(WQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<9;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var WQ=new u0,xK=new u0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),gK=new u0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function wH(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,U,H){if(this.enabled===!1||U===H||!U||!H)return Z;if(this.spaces[U].transfer==="srgb")Z.r=x9(Z.r),Z.g=x9(Z.g),Z.b=x9(Z.b);if(this.spaces[U].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[U].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=o8(Z.r),Z.g=o8(Z.g),Z.b=o8(Z.b);return Z},workingToColorSpace:function(Z,U){return this.convert(Z,this.workingColorSpace,U)},colorSpaceToWorking:function(Z,U){return this.convert(Z,U,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,U=this.workingColorSpace){return Z.fromArray(this.spaces[U].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,U,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[U].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:xK,fromXYZ:gK,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:xK,fromXYZ:gK,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var KJ=wH();function x9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function o8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var w8;class j${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(w8===void 0)w8=k6("canvas");w8.width=J.width,w8.height=J.height;let K=w8.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);$=w8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=k6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let K=$.getImageData(0,0,J.width,J.height),Z=K.data;for(let U=0;U<Z.length;U++)Z[U]=x9(Z[U]/255)*255;return $.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(x9(Q[$]/255)*255);else Q[$]=x9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return x0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var jH=0;class T6{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jH++}),this.uuid=B8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},K=this.data;if(K!==null){let Z;if(Array.isArray(K)){Z=[];for(let U=0,H=K.length;U<H;U++)if(K[U].isDataTexture)Z.push(XQ(K[U].image));else Z.push(XQ(K[U]))}else Z=XQ(K);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function XQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return j$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return x0("Texture: Unable to serialize Texture."),{}}var vH=0,qQ=new y;class fJ extends u9{constructor(J=fJ.DEFAULT_IMAGE,Q=fJ.DEFAULT_MAPPING,$=1001,K=1001,Z=1006,U=1008,H=1023,W=1009,X=fJ.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:vH++}),this.uuid=B8(),this.name="",this.source=new T6(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=K,this.magFilter=Z,this.minFilter=U,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=W,this.offset=new A0(0,0),this.repeat=new A0(1,1),this.center=new A0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new u0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qQ).x}get height(){return this.source.getSize(qQ).y}get depth(){return this.source.getSize(qQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){x0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){x0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&$&&(K.isVector2&&$.isVector2))K.copy($);else if(K&&$&&(K.isVector3&&$.isVector3))K.copy($);else if(K&&$&&(K.isMatrix3&&$.isMatrix3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}fJ.DEFAULT_IMAGE=null;fJ.DEFAULT_MAPPING=300;fJ.DEFAULT_ANISOTROPY=1;class AJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,K=1){this.x=J,this.y=Q,this.z=$,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,K){return this.x=J,this.y=Q,this.z=$,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,K=this.z,Z=this.w,U=J.elements;return this.x=U[0]*Q+U[4]*$+U[8]*K+U[12]*Z,this.y=U[1]*Q+U[5]*$+U[9]*K+U[13]*Z,this.z=U[2]*Q+U[6]*$+U[10]*K+U[14]*Z,this.w=U[3]*Q+U[7]*$+U[11]*K+U[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,K,Z,U=0.01,H=0.1,W=J.elements,X=W[0],q=W[4],G=W[8],Y=W[1],F=W[5],N=W[9],V=W[2],k=W[6],O=W[10];if(Math.abs(q-Y)<0.01&&Math.abs(G-V)<0.01&&Math.abs(N-k)<0.01){if(Math.abs(q+Y)<0.1&&Math.abs(G+V)<0.1&&Math.abs(N+k)<0.1&&Math.abs(X+F+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let M=(X+1)/2,L=(F+1)/2,B=(O+1)/2,z=(q+Y)/4,_=(G+V)/4,D=(N+k)/4;if(M>L&&M>B)if(M<0.01)$=0,K=0.707106781,Z=0.707106781;else $=Math.sqrt(M),K=z/$,Z=_/$;else if(L>B)if(L<0.01)$=0.707106781,K=0,Z=0.707106781;else K=Math.sqrt(L),$=z/K,Z=D/K;else if(B<0.01)$=0.707106781,K=0.707106781,Z=0;else Z=Math.sqrt(B),$=_/Z,K=D/Z;return this.set($,K,Z,Q),this}let E=Math.sqrt((k-N)*(k-N)+(G-V)*(G-V)+(Y-q)*(Y-q));if(Math.abs(E)<0.001)E=1;return this.x=(k-N)/E,this.y=(G-V)/E,this.z=(Y-q)/E,this.w=Math.acos((X+F+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this.z=JJ(this.z,J.z,Q.z),this.w=JJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this.z=JJ(this.z,J,Q),this.w=JJ(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(JJ($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class v$ extends u9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new AJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new AJ(0,0,J,Q),this.textures=[];let K=$.count;for(let Z=0;Z<K;Z++)this.textures[Z]=new fJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,Z=this.textures.length;K<Z;K++)if(this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=$,this.textures[K].isData3DTexture!==!0)this.textures[K].isArrayTexture=this.textures[K].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new T6(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class N9 extends v${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class T7 extends fJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class y$ extends fJ{constructor(J=null,Q=1,$=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class qJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,K,Z,U,H,W,X,q,G,Y,F,N,V,k){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,K,Z,U,H,W,X,q,G,Y,F,N,V,k)}set(J,Q,$,K,Z,U,H,W,X,q,G,Y,F,N,V,k){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=K,O[1]=Z,O[5]=U,O[9]=H,O[13]=W,O[2]=X,O[6]=q,O[10]=G,O[14]=Y,O[3]=F,O[7]=N,O[11]=V,O[15]=k,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,K=1/j8.setFromMatrixColumn(J,0).length(),Z=1/j8.setFromMatrixColumn(J,1).length(),U=1/j8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*K,Q[1]=$[1]*K,Q[2]=$[2]*K,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*U,Q[9]=$[9]*U,Q[10]=$[10]*U,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z,U=Math.cos($),H=Math.sin($),W=Math.cos(K),X=Math.sin(K),q=Math.cos(Z),G=Math.sin(Z);if(J.order==="XYZ"){let Y=U*q,F=U*G,N=H*q,V=H*G;Q[0]=W*q,Q[4]=-W*G,Q[8]=X,Q[1]=F+N*X,Q[5]=Y-V*X,Q[9]=-H*W,Q[2]=V-Y*X,Q[6]=N+F*X,Q[10]=U*W}else if(J.order==="YXZ"){let Y=W*q,F=W*G,N=X*q,V=X*G;Q[0]=Y+V*H,Q[4]=N*H-F,Q[8]=U*X,Q[1]=U*G,Q[5]=U*q,Q[9]=-H,Q[2]=F*H-N,Q[6]=V+Y*H,Q[10]=U*W}else if(J.order==="ZXY"){let Y=W*q,F=W*G,N=X*q,V=X*G;Q[0]=Y-V*H,Q[4]=-U*G,Q[8]=N+F*H,Q[1]=F+N*H,Q[5]=U*q,Q[9]=V-Y*H,Q[2]=-U*X,Q[6]=H,Q[10]=U*W}else if(J.order==="ZYX"){let Y=U*q,F=U*G,N=H*q,V=H*G;Q[0]=W*q,Q[4]=N*X-F,Q[8]=Y*X+V,Q[1]=W*G,Q[5]=V*X+Y,Q[9]=F*X-N,Q[2]=-X,Q[6]=H*W,Q[10]=U*W}else if(J.order==="YZX"){let Y=U*W,F=U*X,N=H*W,V=H*X;Q[0]=W*q,Q[4]=V-Y*G,Q[8]=N*G+F,Q[1]=G,Q[5]=U*q,Q[9]=-H*q,Q[2]=-X*q,Q[6]=F*G+N,Q[10]=Y-V*G}else if(J.order==="XZY"){let Y=U*W,F=U*X,N=H*W,V=H*X;Q[0]=W*q,Q[4]=-G,Q[8]=X*q,Q[1]=Y*G+V,Q[5]=U*q,Q[9]=F*G-N,Q[2]=N*G-F,Q[6]=H*q,Q[10]=V*G+Y}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(yH,J,fH)}lookAt(J,Q,$){let K=this.elements;if(Z9.subVectors(J,Q),Z9.lengthSq()===0)Z9.z=1;if(Z9.normalize(),o9.crossVectors($,Z9),o9.lengthSq()===0){if(Math.abs($.z)===1)Z9.x+=0.0001;else Z9.z+=0.0001;Z9.normalize(),o9.crossVectors($,Z9)}return o9.normalize(),l6.crossVectors(Z9,o9),K[0]=o9.x,K[4]=l6.x,K[8]=Z9.x,K[1]=o9.y,K[5]=l6.y,K[9]=Z9.y,K[2]=o9.z,K[6]=l6.z,K[10]=Z9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,K=Q.elements,Z=this.elements,U=$[0],H=$[4],W=$[8],X=$[12],q=$[1],G=$[5],Y=$[9],F=$[13],N=$[2],V=$[6],k=$[10],O=$[14],E=$[3],M=$[7],L=$[11],B=$[15],z=K[0],_=K[4],D=K[8],R=K[12],P=K[1],v=K[5],S=K[9],w=K[13],x=K[2],T=K[6],d=K[10],a=K[14],b=K[3],K0=K[7],g=K[11],n=K[15];return Z[0]=U*z+H*P+W*x+X*b,Z[4]=U*_+H*v+W*T+X*K0,Z[8]=U*D+H*S+W*d+X*g,Z[12]=U*R+H*w+W*a+X*n,Z[1]=q*z+G*P+Y*x+F*b,Z[5]=q*_+G*v+Y*T+F*K0,Z[9]=q*D+G*S+Y*d+F*g,Z[13]=q*R+G*w+Y*a+F*n,Z[2]=N*z+V*P+k*x+O*b,Z[6]=N*_+V*v+k*T+O*K0,Z[10]=N*D+V*S+k*d+O*g,Z[14]=N*R+V*w+k*a+O*n,Z[3]=E*z+M*P+L*x+B*b,Z[7]=E*_+M*v+L*T+B*K0,Z[11]=E*D+M*S+L*d+B*g,Z[15]=E*R+M*w+L*a+B*n,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[12],U=J[1],H=J[5],W=J[9],X=J[13],q=J[2],G=J[6],Y=J[10],F=J[14],N=J[3],V=J[7],k=J[11],O=J[15],E=W*F-X*Y,M=H*F-X*G,L=H*Y-W*G,B=U*F-X*q,z=U*Y-W*q,_=U*G-H*q;return Q*(V*E-k*M+O*L)-$*(N*E-k*B+O*z)+K*(N*M-V*B+O*_)-Z*(N*L-V*z+k*_)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],K=J[8],Z=J[1],U=J[5],H=J[9],W=J[2],X=J[6],q=J[10];return Q*(U*q-H*X)-$*(Z*q-H*W)+K*(Z*X-U*W)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],K=J[2],Z=J[3],U=J[4],H=J[5],W=J[6],X=J[7],q=J[8],G=J[9],Y=J[10],F=J[11],N=J[12],V=J[13],k=J[14],O=J[15],E=Q*H-$*U,M=Q*W-K*U,L=Q*X-Z*U,B=$*W-K*H,z=$*X-Z*H,_=K*X-Z*W,D=q*V-G*N,R=q*k-Y*N,P=q*O-F*N,v=G*k-Y*V,S=G*O-F*V,w=Y*O-F*k,x=E*w-M*S+L*v+B*P-z*R+_*D;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/x;return J[0]=(H*w-W*S+X*v)*T,J[1]=(K*S-$*w-Z*v)*T,J[2]=(V*_-k*z+O*B)*T,J[3]=(Y*z-G*_-F*B)*T,J[4]=(W*P-U*w-X*R)*T,J[5]=(Q*w-K*P+Z*R)*T,J[6]=(k*L-N*_-O*M)*T,J[7]=(q*_-Y*L+F*M)*T,J[8]=(U*S-H*P+X*D)*T,J[9]=($*P-Q*S-Z*D)*T,J[10]=(N*z-V*L+O*E)*T,J[11]=(G*L-q*z-F*E)*T,J[12]=(H*R-U*v-W*D)*T,J[13]=(Q*v-$*R+K*D)*T,J[14]=(V*M-N*B-k*E)*T,J[15]=(q*B-G*M+Y*E)*T,this}scale(J){let Q=this.elements,$=J.x,K=J.y,Z=J.z;return Q[0]*=$,Q[4]*=K,Q[8]*=Z,Q[1]*=$,Q[5]*=K,Q[9]*=Z,Q[2]*=$,Q[6]*=K,Q[10]*=Z,Q[3]*=$,Q[7]*=K,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,K))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),K=Math.sin(Q),Z=1-$,U=J.x,H=J.y,W=J.z,X=Z*U,q=Z*H;return this.set(X*U+$,X*H-K*W,X*W+K*H,0,X*H+K*W,q*H+$,q*W-K*U,0,X*W-K*H,q*W+K*U,Z*W*W+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,K,Z,U){return this.set(1,$,Z,0,J,1,U,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,$){let K=this.elements,Z=Q._x,U=Q._y,H=Q._z,W=Q._w,X=Z+Z,q=U+U,G=H+H,Y=Z*X,F=Z*q,N=Z*G,V=U*q,k=U*G,O=H*G,E=W*X,M=W*q,L=W*G,B=$.x,z=$.y,_=$.z;return K[0]=(1-(V+O))*B,K[1]=(F+L)*B,K[2]=(N-M)*B,K[3]=0,K[4]=(F-L)*z,K[5]=(1-(Y+O))*z,K[6]=(k+E)*z,K[7]=0,K[8]=(N+M)*_,K[9]=(k-E)*_,K[10]=(1-(Y+V))*_,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,$){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let U=j8.set(K[0],K[1],K[2]).length(),H=j8.set(K[4],K[5],K[6]).length(),W=j8.set(K[8],K[9],K[10]).length();if(Z<0)U=-U;R9.copy(this);let X=1/U,q=1/H,G=1/W;return R9.elements[0]*=X,R9.elements[1]*=X,R9.elements[2]*=X,R9.elements[4]*=q,R9.elements[5]*=q,R9.elements[6]*=q,R9.elements[8]*=G,R9.elements[9]*=G,R9.elements[10]*=G,Q.setFromRotationMatrix(R9),$.x=U,$.y=H,$.z=W,this}makePerspective(J,Q,$,K,Z,U,H=2000,W=!1){let X=this.elements,q=2*Z/(Q-J),G=2*Z/($-K),Y=(Q+J)/(Q-J),F=($+K)/($-K),N,V;if(W)N=Z/(U-Z),V=U*Z/(U-Z);else if(H===2000)N=-(U+Z)/(U-Z),V=-2*U*Z/(U-Z);else if(H===2001)N=-U/(U-Z),V=-U*Z/(U-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=q,X[4]=0,X[8]=Y,X[12]=0,X[1]=0,X[5]=G,X[9]=F,X[13]=0,X[2]=0,X[6]=0,X[10]=N,X[14]=V,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,K,Z,U,H=2000,W=!1){let X=this.elements,q=2/(Q-J),G=2/($-K),Y=-(Q+J)/(Q-J),F=-($+K)/($-K),N,V;if(W)N=1/(U-Z),V=U/(U-Z);else if(H===2000)N=-2/(U-Z),V=-(U+Z)/(U-Z);else if(H===2001)N=-1/(U-Z),V=-Z/(U-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=q,X[4]=0,X[8]=0,X[12]=Y,X[1]=0,X[5]=G,X[9]=0,X[13]=F,X[2]=0,X[6]=0,X[10]=N,X[14]=V,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let K=0;K<16;K++)if(Q[K]!==$[K])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var j8=new y,R9=new qJ,yH=new y(0,0,0),fH=new y(1,1,1),o9=new y,l6=new y,Z9=new y,pK=new qJ,mK=new d9;class g9{constructor(J=0,Q=0,$=0,K=g9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,K=this._order){return this._x=J,this._y=Q,this._z=$,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let K=J.elements,Z=K[0],U=K[4],H=K[8],W=K[1],X=K[5],q=K[9],G=K[2],Y=K[6],F=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(JJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-q,F),this._z=Math.atan2(-U,Z);else this._x=Math.atan2(Y,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-JJ(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(H,F),this._z=Math.atan2(W,X);else this._y=Math.atan2(-G,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(JJ(Y,-1,1)),Math.abs(Y)<0.9999999)this._y=Math.atan2(-G,F),this._z=Math.atan2(-U,X);else this._y=0,this._z=Math.atan2(W,Z);break;case"ZYX":if(this._y=Math.asin(-JJ(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(Y,F),this._z=Math.atan2(W,Z);else this._x=0,this._z=Math.atan2(-U,X);break;case"YZX":if(this._z=Math.asin(JJ(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(-q,X),this._y=Math.atan2(-G,Z);else this._x=0,this._y=Math.atan2(H,F);break;case"XZY":if(this._z=Math.asin(-JJ(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(Y,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-q,F),this._y=0;break;default:x0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return pK.makeRotationFromQuaternion(J),this.setFromRotationMatrix(pK,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return mK.setFromEuler(this),this.setFromQuaternion(mK,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}g9.DEFAULT_ORDER="XYZ";class S6{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var hH=0,uK=new y,v8=new d9,v9=new qJ,c6=new y,X6=new y,bH=new y,xH=new d9,dK=new y(1,0,0),lK=new y(0,1,0),cK=new y(0,0,1),nK={type:"added"},gH={type:"removed"},y8={type:"childadded",child:null},FQ={type:"childremoved",child:null};class LJ extends u9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:hH++}),this.uuid=B8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=LJ.DEFAULT_UP.clone();let J=new y,Q=new g9,$=new d9,K=new y(1,1,1);function Z(){$.setFromEuler(Q,!1)}function U(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(U),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new qJ},normalMatrix:{value:new u0}}),this.matrix=new qJ,this.matrixWorld=new qJ,this.matrixAutoUpdate=LJ.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=LJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new S6,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return v8.setFromAxisAngle(J,Q),this.quaternion.multiply(v8),this}rotateOnWorldAxis(J,Q){return v8.setFromAxisAngle(J,Q),this.quaternion.premultiply(v8),this}rotateX(J){return this.rotateOnAxis(dK,J)}rotateY(J){return this.rotateOnAxis(lK,J)}rotateZ(J){return this.rotateOnAxis(cK,J)}translateOnAxis(J,Q){return uK.copy(J).applyQuaternion(this.quaternion),this.position.add(uK.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(dK,J)}translateY(J){return this.translateOnAxis(lK,J)}translateZ(J){return this.translateOnAxis(cK,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(v9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)c6.copy(J);else c6.set(J,Q,$);let K=this.parent;if(this.updateWorldMatrix(!0,!1),X6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)v9.lookAt(X6,c6,this.up);else v9.lookAt(c6,X6,this.up);if(this.quaternion.setFromRotationMatrix(v9),K)v9.extractRotation(K.matrixWorld),v8.setFromRotationMatrix(v9),this.quaternion.premultiply(v8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return p0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(nK),y8.child=J,this.dispatchEvent(y8),y8.child=null;else p0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(gH),FQ.child=J,this.dispatchEvent(FQ),FQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),v9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),v9.multiply(J.parent.matrixWorld);return J.applyMatrix4(v9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(nK),y8.child=J,this.dispatchEvent(y8),y8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,K=this.children.length;$<K;$++){let U=this.children[$].getObjectByProperty(J,Q);if(U!==void 0)return U}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let K=this.children;for(let Z=0,U=K.length;Z<U;Z++)K[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X6,J,bH),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(X6,xH,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:K}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*K,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*K,Z[14]+=K-Z[2]*Q-Z[6]*$-Z[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,K=Q.length;$<K;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let K=this.parent;if(J===!0&&K!==null)K.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let U=0,H=Z.length;U<H;U++)Z[U].updateWorldMatrix(!1,!0,$)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((H)=>({...H})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function Z(H,W){if(H[W.uuid]===void 0)H[W.uuid]=W.toJSON(J);return W.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let W=H.shapes;if(Array.isArray(W))for(let X=0,q=W.length;X<q;X++){let G=W[X];Z(J.shapes,G)}else Z(J.shapes,W)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let W=0,X=this.material.length;W<X;W++)H.push(Z(J.materials,this.material[W]));K.material=H}else K.material=Z(J.materials,this.material);if(this.children.length>0){K.children=[];for(let H=0;H<this.children.length;H++)K.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let H=0;H<this.animations.length;H++){let W=this.animations[H];K.animations.push(Z(J.animations,W))}}if(Q){let H=U(J.geometries),W=U(J.materials),X=U(J.textures),q=U(J.images),G=U(J.shapes),Y=U(J.skeletons),F=U(J.animations),N=U(J.nodes);if(H.length>0)$.geometries=H;if(W.length>0)$.materials=W;if(X.length>0)$.textures=X;if(q.length>0)$.images=q;if(G.length>0)$.shapes=G;if(Y.length>0)$.skeletons=Y;if(F.length>0)$.animations=F;if(N.length>0)$.nodes=N}return $.object=K,$;function U(H){let W=[];for(let X in H){let q=H[X];delete q.metadata,W.push(q)}return W}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let K=J.children[$];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}LJ.DEFAULT_UP=new y(0,1,0);LJ.DEFAULT_MATRIX_AUTO_UPDATE=!0;LJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class j0 extends LJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var pH={type:"move"};class w6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new j0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new j0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new j0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let K=null,Z=null,U=null,H=this._targetRay,W=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){U=!0;for(let V of J.hand.values()){let k=Q.getJointPose(V,$),O=this._getHandJoint(X,V);if(k!==null)O.matrix.fromArray(k.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=k.radius;O.visible=k!==null}let q=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],Y=q.position.distanceTo(G.position),F=0.02,N=0.005;if(X.inputState.pinching&&Y>F+N)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&Y<=F-N)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(W!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(W.matrix.fromArray(Z.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.matrixWorldNeedsUpdate=!0,Z.linearVelocity)W.hasLinearVelocity=!0,W.linearVelocity.copy(Z.linearVelocity);else W.hasLinearVelocity=!1;if(Z.angularVelocity)W.hasAngularVelocity=!0,W.angularVelocity.copy(Z.angularVelocity);else W.hasAngularVelocity=!1;if(W.eventsEnabled)W.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(K=Q.getPose(J.targetRaySpace,$),K===null&&Z!==null)K=Z;if(K!==null){if(H.matrix.fromArray(K.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,K.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(K.linearVelocity);else H.hasLinearVelocity=!1;if(K.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(K.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(pH)}}}if(H!==null)H.visible=K!==null;if(W!==null)W.visible=Z!==null;if(X!==null)X.visible=U!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new j0;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var RU={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},a9={h:0,s:0,l:0},n6={h:0,s:0,l:0};function YQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class I0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,KJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,K=KJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,KJ.colorSpaceToWorking(this,K),this}setHSL(J,Q,$,K=KJ.workingColorSpace){if(J=SH(J,1),Q=JJ(Q,0,1),$=JJ($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,U=2*$-Z;this.r=YQ(U,Z,J+0.3333333333333333),this.g=YQ(U,Z,J),this.b=YQ(U,Z,J-0.3333333333333333)}return KJ.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)x0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,U=K[1],H=K[2];switch(U){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:x0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=K[1],U=Z.length;if(U===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(U===6)return this.setHex(parseInt(Z,16),Q);else x0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=RU[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else x0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=x9(J.r),this.g=x9(J.g),this.b=x9(J.b),this}copyLinearToSRGB(J){return this.r=o8(J.r),this.g=o8(J.g),this.b=o8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return KJ.workingToColorSpace(nJ.copy(this),J),Math.round(JJ(nJ.r*255,0,255))*65536+Math.round(JJ(nJ.g*255,0,255))*256+Math.round(JJ(nJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=KJ.workingColorSpace){KJ.workingToColorSpace(nJ.copy(this),Q);let{r:$,g:K,b:Z}=nJ,U=Math.max($,K,Z),H=Math.min($,K,Z),W,X,q=(H+U)/2;if(H===U)W=0,X=0;else{let G=U-H;switch(X=q<=0.5?G/(U+H):G/(2-U-H),U){case $:W=(K-Z)/G+(K<Z?6:0);break;case K:W=(Z-$)/G+2;break;case Z:W=($-K)/G+4;break}W/=6}return J.h=W,J.s=X,J.l=q,J}getRGB(J,Q=KJ.workingColorSpace){return KJ.workingToColorSpace(nJ.copy(this),Q),J.r=nJ.r,J.g=nJ.g,J.b=nJ.b,J}getStyle(J="srgb"){KJ.workingToColorSpace(nJ.copy(this),J);let{r:Q,g:$,b:K}=nJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(K*255)})`}offsetHSL(J,Q,$){return this.getHSL(a9),this.setHSL(a9.h+J,a9.s+Q,a9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(a9),J.getHSL(n6);let $=UQ(a9.h,n6.h,Q),K=UQ(a9.s,n6.s,Q),Z=UQ(a9.l,n6.l,Q);return this.setHSL($,K,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,K=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*K,this.g=Z[1]*Q+Z[4]*$+Z[7]*K,this.b=Z[2]*Q+Z[5]*$+Z[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var nJ=new I0;I0.NAMES=RU;class j6{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new I0(J),this.density=Q}clone(){return new j6(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class S7 extends LJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new g9,this.environmentIntensity=1,this.environmentRotation=new g9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var M9=new y,y9=new y,GQ=new y,f9=new y,f8=new y,h8=new y,sK=new y,NQ=new y,EQ=new y,OQ=new y,DQ=new AJ,VQ=new AJ,RQ=new AJ;class H9{constructor(J=new y,Q=new y,$=new y){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,K){K.subVectors($,Q),M9.subVectors(J,Q),K.cross(M9);let Z=K.lengthSq();if(Z>0)return K.multiplyScalar(1/Math.sqrt(Z));return K.set(0,0,0)}static getBarycoord(J,Q,$,K,Z){M9.subVectors(K,Q),y9.subVectors($,Q),GQ.subVectors(J,Q);let U=M9.dot(M9),H=M9.dot(y9),W=M9.dot(GQ),X=y9.dot(y9),q=y9.dot(GQ),G=U*X-H*H;if(G===0)return Z.set(0,0,0),null;let Y=1/G,F=(X*W-H*q)*Y,N=(U*q-H*W)*Y;return Z.set(1-F-N,N,F)}static containsPoint(J,Q,$,K){if(this.getBarycoord(J,Q,$,K,f9)===null)return!1;return f9.x>=0&&f9.y>=0&&f9.x+f9.y<=1}static getInterpolation(J,Q,$,K,Z,U,H,W){if(this.getBarycoord(J,Q,$,K,f9)===null){if(W.x=0,W.y=0,"z"in W)W.z=0;if("w"in W)W.w=0;return null}return W.setScalar(0),W.addScaledVector(Z,f9.x),W.addScaledVector(U,f9.y),W.addScaledVector(H,f9.z),W}static getInterpolatedAttribute(J,Q,$,K,Z,U){return DQ.setScalar(0),VQ.setScalar(0),RQ.setScalar(0),DQ.fromBufferAttribute(J,Q),VQ.fromBufferAttribute(J,$),RQ.fromBufferAttribute(J,K),U.setScalar(0),U.addScaledVector(DQ,Z.x),U.addScaledVector(VQ,Z.y),U.addScaledVector(RQ,Z.z),U}static isFrontFacing(J,Q,$,K){return M9.subVectors($,Q),y9.subVectors(J,Q),M9.cross(y9).dot(K)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,K){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,$,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return M9.subVectors(this.c,this.b),y9.subVectors(this.a,this.b),M9.cross(y9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return H9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return H9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,K,Z){return H9.getInterpolation(J,this.a,this.b,this.c,Q,$,K,Z)}containsPoint(J){return H9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return H9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,K=this.b,Z=this.c,U,H;f8.subVectors(K,$),h8.subVectors(Z,$),NQ.subVectors(J,$);let W=f8.dot(NQ),X=h8.dot(NQ);if(W<=0&&X<=0)return Q.copy($);EQ.subVectors(J,K);let q=f8.dot(EQ),G=h8.dot(EQ);if(q>=0&&G<=q)return Q.copy(K);let Y=W*G-q*X;if(Y<=0&&W>=0&&q<=0&&W-q>0)return U=W/(W-q),Q.copy($).addScaledVector(f8,U);OQ.subVectors(J,Z);let F=f8.dot(OQ),N=h8.dot(OQ);if(N>=0&&F<=N)return Q.copy(Z);let V=F*X-W*N;if(V<=0&&X>=0&&N<=0)return H=X/(X-N),Q.copy($).addScaledVector(h8,H);let k=q*N-F*G;if(k<=0&&G-q>=0&&F-N>=0)return sK.subVectors(Z,K),H=(G-q)/(G-q+(F-N)),Q.copy(K).addScaledVector(sK,H);let O=1/(k+V+Y);return U=V*O,H=Y*O,Q.copy($).addScaledVector(f8,U).addScaledVector(h8,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class l9{constructor(J=new y(1/0,1/0,1/0),Q=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(k9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(k9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=k9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let U=0,H=Z.count;U<H;U++){if(J.isMesh===!0)J.getVertexPosition(U,k9);else k9.fromBufferAttribute(Z,U);k9.applyMatrix4(J.matrixWorld),this.expandByPoint(k9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();s6.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();s6.copy($.boundingBox)}s6.applyMatrix4(J.matrixWorld),this.union(s6)}}let K=J.children;for(let Z=0,U=K.length;Z<U;Z++)this.expandByObject(K[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,k9),k9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(q6),i6.subVectors(this.max,q6),b8.subVectors(J.a,q6),x8.subVectors(J.b,q6),g8.subVectors(J.c,q6),r9.subVectors(x8,b8),t9.subVectors(g8,x8),Y8.subVectors(b8,g8);let Q=[0,-r9.z,r9.y,0,-t9.z,t9.y,0,-Y8.z,Y8.y,r9.z,0,-r9.x,t9.z,0,-t9.x,Y8.z,0,-Y8.x,-r9.y,r9.x,0,-t9.y,t9.x,0,-Y8.y,Y8.x,0];if(!MQ(Q,b8,x8,g8,i6))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!MQ(Q,b8,x8,g8,i6))return!1;return o6.crossVectors(r9,t9),Q=[o6.x,o6.y,o6.z],MQ(Q,b8,x8,g8,i6)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,k9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(k9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return h9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),h9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),h9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),h9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),h9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),h9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),h9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),h9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(h9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var h9=[new y,new y,new y,new y,new y,new y,new y,new y],k9=new y,s6=new l9,b8=new y,x8=new y,g8=new y,r9=new y,t9=new y,Y8=new y,q6=new y,i6=new y,o6=new y,G8=new y;function MQ(J,Q,$,K,Z){for(let U=0,H=J.length-3;U<=H;U+=3){G8.fromArray(J,U);let W=Z.x*Math.abs(G8.x)+Z.y*Math.abs(G8.y)+Z.z*Math.abs(G8.z),X=Q.dot(G8),q=$.dot(G8),G=K.dot(G8);if(Math.max(-Math.max(X,q,G),Math.min(X,q,G))>W)return!1}return!0}var vJ=new y,a6=new A0,mH=0;class Q9 extends u9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mH++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?C7(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let K=0,Z=this.itemSize;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)a6.fromBufferAttribute(this,Q),a6.applyMatrix3(J),this.setXY(Q,a6.x,a6.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)vJ.fromBufferAttribute(this,Q),vJ.applyMatrix3(J),this.setXYZ(Q,vJ.x,vJ.y,vJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)vJ.fromBufferAttribute(this,Q),vJ.applyMatrix4(J),this.setXYZ(Q,vJ.x,vJ.y,vJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)vJ.fromBufferAttribute(this,Q),vJ.applyNormalMatrix(J),this.setXYZ(Q,vJ.x,vJ.y,vJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)vJ.fromBufferAttribute(this,Q),vJ.transformDirection(J),this.setXYZ(Q,vJ.x,vJ.y,vJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=K,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):DU(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):VU(J,this.array)}}class w7 extends Q9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class j7 extends Q9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class c0 extends Q9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var uH=new l9,F6=new y,kQ=new y;class Z8{constructor(J=new y,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else uH.setFromPoints(J).getCenter($);let K=0;for(let Z=0,U=J.length;Z<U;Z++)K=Math.max(K,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;F6.subVectors(J,this.center);let Q=F6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),K=($-this.radius)*0.5;this.center.addScaledVector(F6,K/$),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else kQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(F6.copy(J.center).add(kQ)),this.expandByPoint(F6.copy(J.center).sub(kQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var dH=0,F9=new qJ,LQ=new LJ,p8=new y,U9=new l9,Y6=new l9,mJ=new y;class zJ extends u9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dH++}),this.uuid=B8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((CH(J))?j7:w7)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new u0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return F9.makeRotationFromQuaternion(J),this.applyMatrix4(F9),this}rotateX(J){return F9.makeRotationX(J),this.applyMatrix4(F9),this}rotateY(J){return F9.makeRotationY(J),this.applyMatrix4(F9),this}rotateZ(J){return F9.makeRotationZ(J),this.applyMatrix4(F9),this}translate(J,Q,$){return F9.makeTranslation(J,Q,$),this.applyMatrix4(F9),this}scale(J,Q,$){return F9.makeScale(J,Q,$),this.applyMatrix4(F9),this}lookAt(J){return LQ.lookAt(J),LQ.updateMatrix(),this.applyMatrix4(LQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(p8).negate(),this.translate(p8.x,p8.y,p8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let K=0,Z=J.length;K<Z;K++){let U=J[K];$.push(U.x,U.y,U.z||0)}this.setAttribute("position",new c0($,3))}else{let $=Math.min(J.length,Q.count);for(let K=0;K<$;K++){let Z=J[K];Q.setXYZ(K,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)x0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new l9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){p0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,K=Q.length;$<K;$++){let Z=Q[$];if(U9.setFromBufferAttribute(Z),this.morphTargetsRelative)mJ.addVectors(this.boundingBox.min,U9.min),this.boundingBox.expandByPoint(mJ),mJ.addVectors(this.boundingBox.max,U9.max),this.boundingBox.expandByPoint(mJ);else this.boundingBox.expandByPoint(U9.min),this.boundingBox.expandByPoint(U9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))p0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Z8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){p0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(J){let $=this.boundingSphere.center;if(U9.setFromBufferAttribute(J),Q)for(let Z=0,U=Q.length;Z<U;Z++){let H=Q[Z];if(Y6.setFromBufferAttribute(H),this.morphTargetsRelative)mJ.addVectors(U9.min,Y6.min),U9.expandByPoint(mJ),mJ.addVectors(U9.max,Y6.max),U9.expandByPoint(mJ);else U9.expandByPoint(Y6.min),U9.expandByPoint(Y6.max)}U9.getCenter($);let K=0;for(let Z=0,U=J.count;Z<U;Z++)mJ.fromBufferAttribute(J,Z),K=Math.max(K,$.distanceToSquared(mJ));if(Q)for(let Z=0,U=Q.length;Z<U;Z++){let H=Q[Z],W=this.morphTargetsRelative;for(let X=0,q=H.count;X<q;X++){if(mJ.fromBufferAttribute(H,X),W)p8.fromBufferAttribute(J,X),mJ.add(p8);K=Math.max(K,$.distanceToSquared(mJ))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))p0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){p0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:K,uv:Z}=Q,U=this.getAttribute("tangent");if(U===void 0||U.count!==$.count)U=new Q9(new Float32Array(4*$.count),4),this.setAttribute("tangent",U);let H=[],W=[],X=new Uint8Array($.count);for(let R=0;R<$.count;R++)H[R]=new y,W[R]=new y;let q=new y,G=new y,Y=new y,F=new A0,N=new A0,V=new A0,k=new y,O=new y;function E(R,P,v){X[R]=X[P]=X[v]=1,q.fromBufferAttribute($,R),G.fromBufferAttribute($,P),Y.fromBufferAttribute($,v),F.fromBufferAttribute(Z,R),N.fromBufferAttribute(Z,P),V.fromBufferAttribute(Z,v),G.sub(q),Y.sub(q),N.sub(F),V.sub(F);let S=1/(N.x*V.y-V.x*N.y);if(!isFinite(S))return;k.copy(G).multiplyScalar(V.y).addScaledVector(Y,-N.y).multiplyScalar(S),O.copy(Y).multiplyScalar(N.x).addScaledVector(G,-V.x).multiplyScalar(S),H[R].add(k),H[P].add(k),H[v].add(k),W[R].add(O),W[P].add(O),W[v].add(O)}let M=this.groups;if(M.length===0)M=[{start:0,count:J.count}];for(let R=0,P=M.length;R<P;++R){let v=M[R],S=v.start,w=v.count;for(let x=S,T=S+w;x<T;x+=3)E(J.getX(x+0),J.getX(x+1),J.getX(x+2))}let L=new y,B=new y,z=new y,_=new y;function D(R){z.fromBufferAttribute(K,R),_.copy(z);let P=H[R];L.copy(P),L.sub(z.multiplyScalar(z.dot(P))).normalize(),B.crossVectors(_,P);let S=B.dot(W[R])<0?-1:1;U.setXYZW(R,L.x,L.y,L.z,S)}for(let R=0,P=$.count;R<P;++R)if(X[R])D(R);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new Q9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let Y=0,F=$.count;Y<F;Y++)$.setXYZ(Y,0,0,0);let K=new y,Z=new y,U=new y,H=new y,W=new y,X=new y,q=new y,G=new y;if(J)for(let Y=0,F=J.count;Y<F;Y+=3){let N=J.getX(Y+0),V=J.getX(Y+1),k=J.getX(Y+2);K.fromBufferAttribute(Q,N),Z.fromBufferAttribute(Q,V),U.fromBufferAttribute(Q,k),q.subVectors(U,Z),G.subVectors(K,Z),q.cross(G),H.fromBufferAttribute($,N),W.fromBufferAttribute($,V),X.fromBufferAttribute($,k),H.add(q),W.add(q),X.add(q),$.setXYZ(N,H.x,H.y,H.z),$.setXYZ(V,W.x,W.y,W.z),$.setXYZ(k,X.x,X.y,X.z)}else for(let Y=0,F=Q.count;Y<F;Y+=3)K.fromBufferAttribute(Q,Y+0),Z.fromBufferAttribute(Q,Y+1),U.fromBufferAttribute(Q,Y+2),q.subVectors(U,Z),G.subVectors(K,Z),q.cross(G),$.setXYZ(Y+0,q.x,q.y,q.z),$.setXYZ(Y+1,q.x,q.y,q.z),$.setXYZ(Y+2,q.x,q.y,q.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)mJ.fromBufferAttribute(J,Q),mJ.normalize(),J.setXYZ(Q,mJ.x,mJ.y,mJ.z)}toNonIndexed(){function J(H,W){let{array:X,itemSize:q,normalized:G}=H,Y=new X.constructor(W.length*q),F=0,N=0;for(let V=0,k=W.length;V<k;V++){if(H.isInterleavedBufferAttribute)F=W[V]*H.data.stride+H.offset;else F=W[V]*q;for(let O=0;O<q;O++)Y[N++]=X[F++]}return new Q9(Y,q,G)}if(this.index===null)return x0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new zJ,$=this.index.array,K=this.attributes;for(let H in K){let W=K[H],X=J(W,$);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let W=[],X=Z[H];for(let q=0,G=X.length;q<G;q++){let Y=X[q],F=J(Y,$);W.push(F)}Q.morphAttributes[H]=W}Q.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;for(let H=0,W=U.length;H<W;H++){let X=U[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let W=this.parameters;for(let X in W)if(W[X]!==void 0)J[X]=W[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let W in $){let X=$[W];J.data.attributes[W]=X.toJSON(J.data)}let K={},Z=!1;for(let W in this.morphAttributes){let X=this.morphAttributes[W],q=[];for(let G=0,Y=X.length;G<Y;G++){let F=X[G];q.push(F.toJSON(J.data))}if(q.length>0)K[W]=q,Z=!0}if(Z)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let U=this.groups;if(U.length>0)J.data.groups=JSON.parse(JSON.stringify(U));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let K=J.attributes;for(let X in K){let q=K[X];this.setAttribute(X,q.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let q=[],G=Z[X];for(let Y=0,F=G.length;Y<F;Y++)q.push(G[Y].clone(Q));this.morphAttributes[X]=q}this.morphTargetsRelative=J.morphTargetsRelative;let U=J.groups;for(let X=0,q=U.length;X<q;X++){let G=U[X];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let W=J.boundingSphere;if(W!==null)this.boundingSphere=W.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class f${constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=B8()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let K=0,Z=this.stride;K<Z;K++)this.array[J+K]=Q.array[$+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=iK(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor($,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=iK(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let $={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return $.usage=this.usage,$}}function iK(J){if(J.buffer._uuid===void 0)J.buffer._uuid=B8();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var rJ=new y;class B6{constructor(J,Q,$,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=K,this._normalizationScale=J!==void 0?C7(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)rJ.fromBufferAttribute(this,Q),rJ.applyMatrix4(J),this.setXYZ(Q,rJ.x,rJ.y,rJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)rJ.fromBufferAttribute(this,Q),rJ.applyNormalMatrix(J),this.setXYZ(Q,rJ.x,rJ.y,rJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)rJ.fromBufferAttribute(this,Q),rJ.transformDirection(J),this.setXYZ(Q,rJ.x,rJ.y,rJ.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this}setXYZW(J,Q,$,K,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),$=this._normalize($),K=this._normalize(K),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=K,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){L6("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return new Q9(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new B6(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){L6("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let K=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[K+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):DU(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):VU(J,this.data.array)}}var BQ=new y,lH=new y,cH=new u0;class Y9{constructor(J=new y(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,K){return this.normal.set(J,Q,$),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let K=BQ.subVectors($,Q).cross(lH.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let K=J.delta(BQ),Z=this.normal.dot(K);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let U=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(U<0||U>1))return null;return Q.copy(J.start).addScaledVector(K,U)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||cH.getNormalMatrix(J),K=this.coplanarPoint(BQ).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-K.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var nH=0;class c9 extends u9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:nH++}),this.uuid=B8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new I0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){x0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){x0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set($);else if(K&&K.isVector2&&($&&$.isVector2)||K&&K.isEuler&&($&&$.isEuler)||K&&K.isVector3&&($&&$.isVector3))K.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function K(Z){let U=[];for(let H in Z){let W=Z[H];delete W.metadata,U.push(W)}return U}if(Q){let Z=K(J.textures),U=K(J.images);if(Z.length>0)$.textures=Z;if(U.length>0)$.images=U}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new I0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new Y9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new A0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new A0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let K=Q.length;$=Array(K);for(let Z=0;Z!==K;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class Q6 extends c9{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new I0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var m8,G6=new y,u8=new y,d8=new y,l8=new A0,N6=new A0,MU=new qJ,r6=new y,E6=new y,t6=new y,oK=new A0,IQ=new A0,aK=new A0;class $6 extends LJ{constructor(J=new Q6){super();if(this.isSprite=!0,this.type="Sprite",m8===void 0){m8=new zJ;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new f$(Q,5);m8.setIndex([0,1,2,0,2,3]),m8.setAttribute("position",new B6($,3,0,!1)),m8.setAttribute("uv",new B6($,2,3,!1))}this.geometry=m8,this.material=J,this.center=new A0(0.5,0.5),this.count=1}intersectsFrustum(J){return J.intersectsSprite(this)}raycast(J,Q){if(J.camera===null)p0('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(u8.setFromMatrixScale(this.matrixWorld),MU.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),d8.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)u8.multiplyScalar(-d8.z);let $=this.material.rotation,K,Z;if($!==0)Z=Math.cos($),K=Math.sin($);let U=this.center;e6(r6.set(-0.5,-0.5,0),d8,U,u8,K,Z),e6(E6.set(0.5,-0.5,0),d8,U,u8,K,Z),e6(t6.set(0.5,0.5,0),d8,U,u8,K,Z),oK.set(0,0),IQ.set(1,0),aK.set(1,1);let H=J.ray.intersectTriangle(r6,E6,t6,!1,G6);if(H===null){if(e6(E6.set(-0.5,0.5,0),d8,U,u8,K,Z),IQ.set(0,1),H=J.ray.intersectTriangle(r6,t6,E6,!1,G6),H===null)return}let W=J.ray.origin.distanceTo(G6);if(W<J.near||W>J.far)return;Q.push({distance:W,point:G6.clone(),uv:H9.getInterpolation(G6,r6,E6,t6,oK,IQ,aK,new A0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}toJSON(J){let Q=super.toJSON(J);return Q.object.center=this.center.toArray(),Q}}function e6(J,Q,$,K,Z,U){if(l8.subVectors(J,$).addScalar(0.5).multiply(K),Z!==void 0)N6.x=U*l8.x-Z*l8.y,N6.y=Z*l8.x+U*l8.y;else N6.copy(l8);J.copy(Q),J.x+=N6.x,J.y+=N6.y,J.applyMatrix4(MU)}var b9=new y,AQ=new y,J7=new y,Q7=new y;class v6{constructor(J=new y,Q=new y(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,b9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=b9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return b9.copy(this.origin).addScaledVector(this.direction,Q),b9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,K){AQ.copy(J).add(Q).multiplyScalar(0.5),J7.copy(Q).sub(J).normalize(),Q7.copy(this.origin).sub(AQ);let Z=J.distanceTo(Q)*0.5,U=-this.direction.dot(J7),H=Q7.dot(this.direction),W=-Q7.dot(J7),X=Q7.lengthSq(),q=Math.abs(1-U*U),G,Y,F,N;if(q>0)if(G=U*W-H,Y=U*H-W,N=Z*q,G>=0)if(Y>=-N)if(Y<=N){let V=1/q;G*=V,Y*=V,F=G*(G+U*Y+2*H)+Y*(U*G+Y+2*W)+X}else Y=Z,G=Math.max(0,-(U*Y+H)),F=-G*G+Y*(Y+2*W)+X;else Y=-Z,G=Math.max(0,-(U*Y+H)),F=-G*G+Y*(Y+2*W)+X;else if(Y<=-N)G=Math.max(0,-(-U*Z+H)),Y=G>0?-Z:Math.min(Math.max(-Z,-W),Z),F=-G*G+Y*(Y+2*W)+X;else if(Y<=N)G=0,Y=Math.min(Math.max(-Z,-W),Z),F=Y*(Y+2*W)+X;else G=Math.max(0,-(U*Z+H)),Y=G>0?Z:Math.min(Math.max(-Z,-W),Z),F=-G*G+Y*(Y+2*W)+X;else Y=U>0?-Z:Z,G=Math.max(0,-(U*Y+H)),F=-G*G+Y*(Y+2*W)+X;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(K)K.copy(AQ).addScaledVector(J7,Y);return F}intersectSphere(J,Q){if(J.radius<0)return null;b9.subVectors(J.center,this.origin);let $=b9.dot(this.direction),K=b9.dot(b9)-$*$,Z=J.radius*J.radius;if(K>Z)return null;let U=Math.sqrt(Z-K),H=$-U,W=$+U;if(W<0)return null;if(H<0)return this.at(W,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,K,Z,U,H,W,X=1/this.direction.x,q=1/this.direction.y,G=1/this.direction.z,Y=this.origin;if(X>=0)$=(J.min.x-Y.x)*X,K=(J.max.x-Y.x)*X;else $=(J.max.x-Y.x)*X,K=(J.min.x-Y.x)*X;if(q>=0)Z=(J.min.y-Y.y)*q,U=(J.max.y-Y.y)*q;else Z=(J.max.y-Y.y)*q,U=(J.min.y-Y.y)*q;if($>U||Z>K)return null;if(Z>$||isNaN($))$=Z;if(U<K||isNaN(K))K=U;if(G>=0)H=(J.min.z-Y.z)*G,W=(J.max.z-Y.z)*G;else H=(J.max.z-Y.z)*G,W=(J.min.z-Y.z)*G;if($>W||H>K)return null;if(H>$||$!==$)$=H;if(W<K||K!==K)K=W;if(K<0)return null;return this.at($>=0?$:K,Q)}intersectsBox(J){return this.intersectBox(J,b9)!==null}intersectTriangle(J,Q,$,K,Z){let U=this.origin,H=this.direction,W=H.x,X=H.y,q=H.z,G=J.x-U.x,Y=J.y-U.y,F=J.z-U.z,N=Q.x-U.x,V=Q.y-U.y,k=Q.z-U.z,O=$.x-U.x,E=$.y-U.y,M=$.z-U.z,L=Math.abs(W),B=Math.abs(X),z=Math.abs(q),_,D,R,P,v,S,w,x,T,d,a,b;if(L>=B&&L>=z)if(R=W,S=G,T=N,b=O,W>=0)_=X,D=q,P=Y,v=F,w=V,x=k,d=E,a=M;else _=q,D=X,P=F,v=Y,w=k,x=V,d=M,a=E;else if(B>=z)if(R=X,S=Y,T=V,b=E,X>=0)_=q,D=W,P=F,v=G,w=k,x=N,d=M,a=O;else _=W,D=q,P=G,v=F,w=N,x=k,d=O,a=M;else if(R=q,S=F,T=k,b=M,q>=0)_=W,D=X,P=G,v=Y,w=N,x=V,d=O,a=E;else _=X,D=W,P=Y,v=G,w=V,x=N,d=E,a=O;if(R===0)return null;let K0=_/R,g=D/R,n=1/R,o=P-K0*S,U0=v-g*S,c=w-K0*T,s=x-g*T,Q0=d-K0*b,H0=a-g*b,G0=Q0*s-H0*c,F0=o*H0-U0*Q0,b0=c*U0-s*o;if(K){if(G0<0||F0<0||b0<0)return null}else if((G0<0||F0<0||b0<0)&&(G0>0||F0>0||b0>0))return null;let y0=G0+F0+b0;if(y0===0)return null;let S0=n*(G0*S+F0*T+b0*b);if(y0>0?S0<0:S0>0)return null;return this.at(S0/y0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class n0 extends c9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new I0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new g9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var rK=new qJ,N8=new v6,$7=new Z8,tK=new y,K7=new y,Z7=new y,U7=new y,zQ=new y,H7=new y,eK=new y,W7=new y;class m extends LJ{constructor(J=new zJ,Q=new n0){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let H=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,K=$.attributes.position,Z=$.morphAttributes.position,U=$.morphTargetsRelative;Q.fromBufferAttribute(K,J);let H=this.morphTargetInfluences;if(Z&&H){H7.set(0,0,0);for(let W=0,X=Z.length;W<X;W++){let q=H[W],G=Z[W];if(q===0)continue;if(zQ.fromBufferAttribute(G,J),U)H7.addScaledVector(zQ,q);else H7.addScaledVector(zQ.sub(Q),q)}Q.add(H7)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.material,Z=this.matrixWorld;if(K===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if($7.copy($.boundingSphere),$7.applyMatrix4(Z),N8.copy(J.ray).recast(J.near),$7.containsPoint(N8.origin)===!1){if(N8.intersectSphere($7,tK)===null)return;if(N8.origin.distanceToSquared(tK)>(J.far-J.near)**2)return}if(rK.copy(Z).invert(),N8.copy(J.ray).applyMatrix4(rK),$.boundingBox!==null){if(N8.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,N8)}_computeIntersections(J,Q,$){let K,Z=this.geometry,U=this.material,H=Z.index,W=Z.attributes.position,X=Z.attributes.uv,q=Z.attributes.uv1,G=Z.attributes.normal,Y=Z.groups,F=Z.drawRange;if(H!==null)if(Array.isArray(U))for(let N=0,V=Y.length;N<V;N++){let k=Y[N],O=U[k.materialIndex],E=Math.max(k.start,F.start),M=Math.min(H.count,Math.min(k.start+k.count,F.start+F.count));for(let L=E,B=M;L<B;L+=3){let z=H.getX(L),_=H.getX(L+1),D=H.getX(L+2);if(K=X7(this,O,J,$,X,q,G,z,_,D),K)K.faceIndex=Math.floor(L/3),K.face.materialIndex=k.materialIndex,Q.push(K)}}else{let N=Math.max(0,F.start),V=Math.min(H.count,F.start+F.count);for(let k=N,O=V;k<O;k+=3){let E=H.getX(k),M=H.getX(k+1),L=H.getX(k+2);if(K=X7(this,U,J,$,X,q,G,E,M,L),K)K.faceIndex=Math.floor(k/3),Q.push(K)}}else if(W!==void 0)if(Array.isArray(U))for(let N=0,V=Y.length;N<V;N++){let k=Y[N],O=U[k.materialIndex],E=Math.max(k.start,F.start),M=Math.min(W.count,Math.min(k.start+k.count,F.start+F.count));for(let L=E,B=M;L<B;L+=3){let z=L,_=L+1,D=L+2;if(K=X7(this,O,J,$,X,q,G,z,_,D),K)K.faceIndex=Math.floor(L/3),K.face.materialIndex=k.materialIndex,Q.push(K)}}else{let N=Math.max(0,F.start),V=Math.min(W.count,F.start+F.count);for(let k=N,O=V;k<O;k+=3){let E=k,M=k+1,L=k+2;if(K=X7(this,U,J,$,X,q,G,E,M,L),K)K.faceIndex=Math.floor(k/3),Q.push(K)}}}}function sH(J,Q,$,K,Z,U,H,W){let X;if(Q.side===1)X=K.intersectTriangle(H,U,Z,!0,W);else X=K.intersectTriangle(Z,U,H,Q.side===0,W);if(X===null)return null;W7.copy(W),W7.applyMatrix4(J.matrixWorld);let q=$.ray.origin.distanceTo(W7);if(q<$.near||q>$.far)return null;return{distance:q,point:W7.clone(),object:J}}function X7(J,Q,$,K,Z,U,H,W,X,q){J.getVertexPosition(W,K7),J.getVertexPosition(X,Z7),J.getVertexPosition(q,U7);let G=sH(J,Q,$,K,K7,Z7,U7,eK);if(G){let Y=new y;if(H9.getBarycoord(eK,K7,Z7,U7,Y),Z)G.uv=H9.getInterpolatedAttribute(Z,W,X,q,Y,new A0);if(U)G.uv1=H9.getInterpolatedAttribute(U,W,X,q,Y,new A0);if(H){if(G.normal=H9.getInterpolatedAttribute(H,W,X,q,Y,new y),G.normal.dot(K.direction)>0)G.normal.multiplyScalar(-1)}let F={a:W,b:X,c:q,normal:new y,materialIndex:0};H9.getNormal(K7,Z7,U7,F.normal),G.face=F,G.barycoord=Y}return G}class v7 extends fJ{constructor(J=null,Q=1,$=1,K,Z,U,H,W,X=1003,q=1003,G,Y){super(null,U,H,W,X,q,K,Z,G,Y);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class V7 extends Q9{constructor(J,Q,$,K=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=K}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var c8=new qJ,JZ=new qJ,q7=[],QZ=new l9,iH=new qJ,O6=new m,D6=new Z8;class E9 extends m{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new V7(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let K=0;K<$;K++)this.setMatrixAt(K,iH)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new l9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,c8),QZ.copy(J.boundingBox).applyMatrix4(c8),this.boundingBox.union(QZ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new Z8;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,c8),D6.copy(J.boundingSphere).applyMatrix4(c8),this.boundingSphere.union(D6)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,K=this.morphTexture.source.data.data,Z=$.length+1,U=J*Z+1;for(let H=0;H<$.length;H++)$[H]=K[U+H]}raycast(J,Q){let $=this.matrixWorld,K=this.count;if(O6.geometry=this.geometry,O6.material=this.material,O6.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(D6.copy(this.boundingSphere),D6.applyMatrix4($),J.ray.intersectsSphere(D6)===!1)return;for(let Z=0;Z<K;Z++){this.getMatrixAt(Z,c8),JZ.multiplyMatrices($,c8),O6.matrixWorld=JZ,O6.raycast(J,q7);for(let U=0,H=q7.length;U<H;U++){let W=q7[U];W.instanceId=Z,W.object=this,Q.push(W)}q7.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new V7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,K=$.length+1;if(this.morphTexture===null)this.morphTexture=new v7(new Float32Array(K*this.count),K,this.count,1028,1015);let Z=this.morphTexture.source.data.data,U=0;for(let X=0;X<$.length;X++)U+=$[X];let H=this.geometry.morphTargetsRelative?1:1-U,W=K*J;return Z[W]=H,Z.set($,W+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var E8=new Z8,oH=new A0(0.5,0.5),F7=new y;class O8{constructor(J=new Y9,Q=new Y9,$=new Y9,K=new Y9,Z=new Y9,U=new Y9){this.planes=[J,Q,$,K,Z,U]}set(J,Q,$,K,Z,U){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(K),H[4].copy(Z),H[5].copy(U),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let K=this.planes,Z=J.elements,U=Z[0],H=Z[1],W=Z[2],X=Z[3],q=Z[4],G=Z[5],Y=Z[6],F=Z[7],N=Z[8],V=Z[9],k=Z[10],O=Z[11],E=Z[12],M=Z[13],L=Z[14],B=Z[15];if(K[0].setComponents(X-U,F-q,O-N,B-E).normalize(),K[1].setComponents(X+U,F+q,O+N,B+E).normalize(),K[2].setComponents(X+H,F+G,O+V,B+M).normalize(),K[3].setComponents(X-H,F-G,O-V,B-M).normalize(),$)K[4].setComponents(W,Y,k,L).normalize(),K[5].setComponents(X-W,F-Y,O-k,B-L).normalize();else if(K[4].setComponents(X-W,F-Y,O-k,B-L).normalize(),Q===2000)K[5].setComponents(X+W,F+Y,O+k,B+L).normalize();else if(Q===2001)K[5].setComponents(W,Y,k,L).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();E8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();E8.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(E8)}intersectsSprite(J){E8.center.set(0,0,0);let Q=oH.distanceTo(J.center);return E8.radius=0.7071067811865476+Q,E8.applyMatrix4(J.matrixWorld),this.intersectsSphere(E8)}intersectsSphere(J){let Q=this.planes,$=J.center,K=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let K=Q[$];if(F7.x=K.normal.x>0?J.max.x:J.min.x,F7.y=K.normal.y>0?J.max.y:J.min.y,F7.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(F7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var $Z=new qJ;class y7{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let K=0;K<Q.length;K++){let Z=Q[K];if($Z.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[K]===void 0)$[K]=new O8;$[K].setFromProjectionMatrix($Z,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new O8;Q[K].copy($[K])}return this._count=J._count,this}clone(){return new y7().copy(this)}}class y6 extends c9{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new I0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var KZ=new qJ,SQ=new v6,Y7=new Z8,G7=new y;class f7 extends LJ{constructor(J=new zJ,Q=new y6){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,K=this.matrixWorld,Z=J.params.Points.threshold,U=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(Y7.copy($.boundingSphere),Y7.applyMatrix4(K),Y7.radius+=Z,J.ray.intersectsSphere(Y7)===!1)return;KZ.copy(K).invert(),SQ.copy(J.ray).applyMatrix4(KZ);let H=Z/((this.scale.x+this.scale.y+this.scale.z)/3),W=H*H,X=$.index,G=$.attributes.position;if(X!==null){let Y=Math.max(0,U.start),F=Math.min(X.count,U.start+U.count);for(let N=Y,V=F;N<V;N++){let k=X.getX(N);G7.fromBufferAttribute(G,k),ZZ(G7,k,W,K,J,Q,this)}}else{let Y=Math.max(0,U.start),F=Math.min(G.count,U.start+U.count);for(let N=Y,V=F;N<V;N++)G7.fromBufferAttribute(G,N),ZZ(G7,N,W,K,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let K=Q[$[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,U=K.length;Z<U;Z++){let H=K[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}}function ZZ(J,Q,$,K,Z,U,H){let W=SQ.distanceSqToPoint(J);if(W<$){let X=new y;SQ.closestPointToPoint(J,X),X.applyMatrix4(K);let q=Z.ray.origin.distanceTo(X);if(q<Z.near||q>Z.far)return;U.push({distance:q,distanceToRay:Math.sqrt(W),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:H})}}class h7 extends fJ{constructor(J=[],Q=301,$,K,Z,U,H,W,X,q){super(J,Q,$,K,Z,U,H,W,X,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class eJ extends fJ{constructor(J,Q,$,K,Z,U,H,W,X){super(J,Q,$,K,Z,U,H,W,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class U8 extends fJ{constructor(J,Q,$=1014,K,Z,U,H=1003,W=1003,X,q=1026,G=1){if(q!==1026&&q!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Y={width:J,height:Q,depth:G};super(Y,K,Z,U,H,W,q,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new T6(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class b7 extends U8{constructor(J,Q=1014,$=301,K,Z,U=1003,H=1003,W,X=1026){let q={width:J,height:J,depth:1},G=[q,q,q,q,q,q];super(J,J,Q,$,K,Z,U,H,W,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class x7 extends fJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class z0 extends zJ{constructor(J=1,Q=1,$=1,K=1,Z=1,U=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:K,heightSegments:Z,depthSegments:U};let H=this;K=Math.floor(K),Z=Math.floor(Z),U=Math.floor(U);let W=[],X=[],q=[],G=[],Y=0,F=0;N("z","y","x",-1,-1,$,Q,J,U,Z,0),N("z","y","x",1,-1,$,Q,-J,U,Z,1),N("x","z","y",1,1,J,$,Q,K,U,2),N("x","z","y",1,-1,J,$,-Q,K,U,3),N("x","y","z",1,-1,J,Q,$,K,Z,4),N("x","y","z",-1,-1,J,Q,-$,K,Z,5),this.setIndex(W),this.setAttribute("position",new c0(X,3)),this.setAttribute("normal",new c0(q,3)),this.setAttribute("uv",new c0(G,2));function N(V,k,O,E,M,L,B,z,_,D,R){let P=L/_,v=B/D,S=L/2,w=B/2,x=z/2,T=_+1,d=D+1,a=0,b=0,K0=new y;for(let g=0;g<d;g++){let n=g*v-w;for(let o=0;o<T;o++){let U0=o*P-S;K0[V]=U0*E,K0[k]=n*M,K0[O]=x,X.push(K0.x,K0.y,K0.z),K0[V]=0,K0[k]=0,K0[O]=z>0?1:-1,q.push(K0.x,K0.y,K0.z),G.push(o/_),G.push(1-g/D),a+=1}}for(let g=0;g<D;g++)for(let n=0;n<_;n++){let o=Y+n+T*g,U0=Y+n+T*(g+1),c=Y+(n+1)+T*(g+1),s=Y+(n+1)+T*g;W.push(o,U0,s),W.push(U0,c,s),b+=6}H.addGroup(F,b,R),F+=b,Y+=a}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new z0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class B9 extends zJ{constructor(J=1,Q=32,$=0,K=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:K},Q=Math.max(3,Q);let Z=[],U=[],H=[],W=[],X=new y,q=new A0;U.push(0,0,0),H.push(0,0,1),W.push(0.5,0.5);for(let G=0,Y=3;G<=Q;G++,Y+=3){let F=$+G/Q*K;X.x=J*Math.cos(F),X.y=J*Math.sin(F),U.push(X.x,X.y,X.z),H.push(0,0,1),q.x=(U[Y]/J+1)/2,q.y=(U[Y+1]/J+1)/2,W.push(q.x,q.y)}for(let G=1;G<=Q;G++)Z.push(G,G+1,0);this.setIndex(Z),this.setAttribute("position",new c0(U,3)),this.setAttribute("normal",new c0(H,3)),this.setAttribute("uv",new c0(W,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new B9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class e0 extends zJ{constructor(J=1,Q=1,$=1,K=32,Z=1,U=!1,H=0,W=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:K,heightSegments:Z,openEnded:U,thetaStart:H,thetaLength:W};let X=this;K=Math.floor(K),Z=Math.floor(Z);let q=[],G=[],Y=[],F=[],N=0,V=[],k=$/2,O=0;if(E(),U===!1){if(J>0)M(!0);if(Q>0)M(!1)}this.setIndex(q),this.setAttribute("position",new c0(G,3)),this.setAttribute("normal",new c0(Y,3)),this.setAttribute("uv",new c0(F,2));function E(){let L=new y,B=new y,z=0,_=(Q-J)/$;for(let D=0;D<=Z;D++){let R=[],P=D/Z,v=P*(Q-J)+J;for(let S=0;S<=K;S++){let w=S/K,x=w*W+H,T=Math.sin(x),d=Math.cos(x);B.x=v*T,B.y=-P*$+k,B.z=v*d,G.push(B.x,B.y,B.z),L.set(T,_,d).normalize(),Y.push(L.x,L.y,L.z),F.push(w,1-P),R.push(N++)}V.push(R)}for(let D=0;D<K;D++)for(let R=0;R<Z;R++){let P=V[R][D],v=V[R+1][D],S=V[R+1][D+1],w=V[R][D+1];if(J>0||R!==0)q.push(P,v,w),z+=3;if(Q>0||R!==Z-1)q.push(v,S,w),z+=3}X.addGroup(O,z,0),O+=z}function M(L){let B=N,z=new A0,_=new y,D=0,R=L===!0?J:Q,P=L===!0?1:-1;for(let S=1;S<=K;S++)G.push(0,k*P,0),Y.push(0,P,0),F.push(0.5,0.5),N++;let v=N;for(let S=0;S<=K;S++){let x=S/K*W+H,T=Math.cos(x),d=Math.sin(x);_.x=R*d,_.y=k*P,_.z=R*T,G.push(_.x,_.y,_.z),Y.push(0,P,0),z.x=T*0.5+0.5,z.y=d*0.5*P+0.5,F.push(z.x,z.y),N++}for(let S=0;S<K;S++){let w=B+S,x=v+S;if(L===!0)q.push(x,x+1,w);else q.push(x+1,x,w);D+=3}X.addGroup(O,D,L===!0?1:2),O+=D}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new e0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class yJ extends e0{constructor(J=1,Q=1,$=32,K=1,Z=!1,U=0,H=Math.PI*2){super(0,J,Q,$,K,Z,U,H);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:K,openEnded:Z,thetaStart:U,thetaLength:H}}static fromJSON(J){return new yJ(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class g7 extends zJ{constructor(J=[],Q=[],$=1,K=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:K};let Z=[],U=[];if(H(K),X($),q(),this.setAttribute("position",new c0(Z,3)),this.setAttribute("normal",new c0(Z.slice(),3)),this.setAttribute("uv",new c0(U,2)),K===0)this.computeVertexNormals();else this.normalizeNormals();function H(E){let M=new y,L=new y,B=new y;for(let z=0;z<Q.length;z+=3)F(Q[z+0],M),F(Q[z+1],L),F(Q[z+2],B),W(M,L,B,E)}function W(E,M,L,B){let z=B+1,_=[];for(let D=0;D<=z;D++){_[D]=[];let R=E.clone().lerp(L,D/z),P=M.clone().lerp(L,D/z),v=z-D;for(let S=0;S<=v;S++)if(S===0&&D===z)_[D][S]=R;else _[D][S]=R.clone().lerp(P,S/v)}for(let D=0;D<z;D++)for(let R=0;R<2*(z-D)-1;R++){let P=Math.floor(R/2);if(R%2===0)Y(_[D][P+1]),Y(_[D+1][P]),Y(_[D][P]);else Y(_[D][P+1]),Y(_[D+1][P+1]),Y(_[D+1][P])}}function X(E){let M=new y;for(let L=0;L<Z.length;L+=3)M.x=Z[L+0],M.y=Z[L+1],M.z=Z[L+2],M.normalize().multiplyScalar(E),Z[L+0]=M.x,Z[L+1]=M.y,Z[L+2]=M.z}function q(){let E=new y;for(let M=0;M<Z.length;M+=3){E.x=Z[M+0],E.y=Z[M+1],E.z=Z[M+2];let L=k(E)/2/Math.PI+0.5,B=O(E)/Math.PI+0.5;U.push(L,1-B)}N(),G()}function G(){for(let E=0;E<U.length;E+=6){let M=U[E+0],L=U[E+2],B=U[E+4],z=Math.max(M,L,B),_=Math.min(M,L,B);if(z>0.9&&_<0.1){if(M<0.2)U[E+0]+=1;if(L<0.2)U[E+2]+=1;if(B<0.2)U[E+4]+=1}}}function Y(E){Z.push(E.x,E.y,E.z)}function F(E,M){let L=E*3;M.x=J[L+0],M.y=J[L+1],M.z=J[L+2]}function N(){let E=new y,M=new y,L=new y,B=new y,z=new A0,_=new A0,D=new A0;for(let R=0,P=0;R<Z.length;R+=9,P+=6){E.set(Z[R+0],Z[R+1],Z[R+2]),M.set(Z[R+3],Z[R+4],Z[R+5]),L.set(Z[R+6],Z[R+7],Z[R+8]),z.set(U[P+0],U[P+1]),_.set(U[P+2],U[P+3]),D.set(U[P+4],U[P+5]),B.copy(E).add(M).add(L).divideScalar(3);let v=k(B);V(z,P+0,E,v),V(_,P+2,M,v),V(D,P+4,L,v)}}function V(E,M,L,B){if(B<0&&E.x===1)U[M]=E.x-1;if(L.x===0&&L.z===0)U[M]=B/2/Math.PI+0.5}function k(E){return Math.atan2(E.z,-E.x)}function O(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new g7(J.vertices,J.indices,J.radius,J.detail)}}class I9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){x0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,K=this.getPoint(0),Z=0;Q.push(0);for(let U=1;U<=J;U++)$=this.getPoint(U/J),Z+=$.distanceTo(K),Q.push(Z),K=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),K=0,Z=$.length,U;if(Q)U=Q;else U=J*$[Z-1];let H=0,W=Z-1,X;while(H<=W)if(K=Math.floor(H+(W-H)/2),X=$[K]-U,X<0)H=K+1;else if(X>0)W=K-1;else{W=K;break}if(K=W,$[K]===U)return K/(Z-1);let q=$[K],Y=$[K+1]-q,F=(U-q)/Y;return(K+F)/(Z-1)}getTangent(J,Q){let K=J-0.0001,Z=J+0.0001;if(K<0)K=0;if(Z>1)Z=1;let U=this.getPoint(K),H=this.getPoint(Z),W=Q||(U.isVector2?new A0:new y);return W.copy(H).sub(U).normalize(),W}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new y,K=[],Z=[],U=[],H=new y,W=new qJ;for(let F=0;F<=J;F++){let N=F/J;K[F]=this.getTangentAt(N,new y)}Z[0]=new y,U[0]=new y;let X=Number.MAX_VALUE,q=Math.abs(K[0].x),G=Math.abs(K[0].y),Y=Math.abs(K[0].z);if(q<=X)X=q,$.set(1,0,0);if(G<=X)X=G,$.set(0,1,0);if(Y<=X)$.set(0,0,1);H.crossVectors(K[0],$).normalize(),Z[0].crossVectors(K[0],H),U[0].crossVectors(K[0],Z[0]);for(let F=1;F<=J;F++){if(Z[F]=Z[F-1].clone(),U[F]=U[F-1].clone(),H.crossVectors(K[F-1],K[F]),H.length()>Number.EPSILON){H.normalize();let N=Math.acos(JJ(K[F-1].dot(K[F]),-1,1));Z[F].applyMatrix4(W.makeRotationAxis(H,N))}U[F].crossVectors(K[F],Z[F])}if(Q===!0){let F=Math.acos(JJ(Z[0].dot(Z[J]),-1,1));if(F/=J,K[0].dot(H.crossVectors(Z[0],Z[J]))>0)F=-F;for(let N=1;N<=J;N++)Z[N].applyMatrix4(W.makeRotationAxis(K[N],F*N)),U[N].crossVectors(K[N],Z[N])}return{tangents:K,normals:Z,binormals:U}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class p7 extends I9{constructor(J=0,Q=0,$=1,K=1,Z=0,U=Math.PI*2,H=!1,W=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=K,this.aStartAngle=Z,this.aEndAngle=U,this.aClockwise=H,this.aRotation=W}getPoint(J,Q=new A0){let $=Q,K=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,U=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=K;while(Z>K)Z-=K;if(Z<Number.EPSILON)if(U)Z=0;else Z=K;if(this.aClockwise===!0&&!U)if(Z===K)Z=-K;else Z=Z-K;let H=this.aStartAngle+J*Z,W=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let q=Math.cos(this.aRotation),G=Math.sin(this.aRotation),Y=W-this.aX,F=X-this.aY;W=Y*q-F*G+this.aX,X=Y*G+F*q+this.aY}return $.set(W,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class h$ extends p7{constructor(J,Q,$,K,Z,U){super(J,Q,$,$,K,Z,U);this.isArcCurve=!0,this.type="ArcCurve"}}function b$(){let J=0,Q=0,$=0,K=0;function Z(U,H,W,X){J=U,Q=W,$=-3*U+3*H-2*W-X,K=2*U-2*H+W+X}return{initCatmullRom:function(U,H,W,X,q){Z(H,W,q*(W-U),q*(X-H))},initNonuniformCatmullRom:function(U,H,W,X,q,G,Y){let F=(H-U)/q-(W-U)/(q+G)+(W-H)/G,N=(W-H)/G-(X-H)/(G+Y)+(X-W)/Y;F*=G,N*=G,Z(H,W,F,N)},calc:function(U){let H=U*U,W=H*U;return J+Q*U+$*H+K*W}}}var UZ=new y,HZ=new y,_Q=new b$,PQ=new b$,CQ=new b$;class x$ extends I9{constructor(J=[],Q=!1,$="centripetal",K=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=K}getPoint(J,Q=new y){let $=Q,K=this.points,Z=K.length,U=(Z-(this.closed?0:1))*J,H=Math.floor(U),W=U-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Z)+1)*Z;else if(W===0&&H===Z-1)H=Z-2,W=1;let X,q;if(this.closed||H>0)X=K[(H-1)%Z];else HZ.subVectors(K[0],K[1]).add(K[0]),X=HZ;let G=K[H%Z],Y=K[(H+1)%Z];if(this.closed||H+2<Z)q=K[(H+2)%Z];else UZ.subVectors(K[Z-1],K[Z-2]).add(K[Z-1]),q=UZ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let F=this.curveType==="chordal"?0.5:0.25,N=Math.pow(X.distanceToSquared(G),F),V=Math.pow(G.distanceToSquared(Y),F),k=Math.pow(Y.distanceToSquared(q),F);if(V<0.0001)V=1;if(N<0.0001)N=V;if(k<0.0001)k=V;_Q.initNonuniformCatmullRom(X.x,G.x,Y.x,q.x,N,V,k),PQ.initNonuniformCatmullRom(X.y,G.y,Y.y,q.y,N,V,k),CQ.initNonuniformCatmullRom(X.z,G.z,Y.z,q.z,N,V,k)}else if(this.curveType==="catmullrom")_Q.initCatmullRom(X.x,G.x,Y.x,q.x,this.tension),PQ.initCatmullRom(X.y,G.y,Y.y,q.y,this.tension),CQ.initCatmullRom(X.z,G.z,Y.z,q.z,this.tension);return $.set(_Q.calc(W),PQ.calc(W),CQ.calc(W)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new y().fromArray(K))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function WZ(J,Q,$,K,Z){let U=(K-Q)*0.5,H=(Z-$)*0.5,W=J*J,X=J*W;return(2*$-2*K+U+H)*X+(-3*$+3*K-2*U-H)*W+U*J+$}function aH(J,Q){let $=1-J;return $*$*Q}function rH(J,Q){return 2*(1-J)*J*Q}function tH(J,Q){return J*J*Q}function R6(J,Q,$,K){return aH(J,Q)+rH(J,$)+tH(J,K)}function eH(J,Q){let $=1-J;return $*$*$*Q}function JW(J,Q){let $=1-J;return 3*$*$*J*Q}function QW(J,Q){return 3*(1-J)*J*J*Q}function $W(J,Q){return J*J*J*Q}function M6(J,Q,$,K,Z){return eH(J,Q)+JW(J,$)+QW(J,K)+$W(J,Z)}class g$ extends I9{constructor(J=new A0,Q=new A0,$=new A0,K=new A0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new A0){let $=Q,K=this.v0,Z=this.v1,U=this.v2,H=this.v3;return $.set(M6(J,K.x,Z.x,U.x,H.x),M6(J,K.y,Z.y,U.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class p$ extends I9{constructor(J=new y,Q=new y,$=new y,K=new y){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=K}getPoint(J,Q=new y){let $=Q,K=this.v0,Z=this.v1,U=this.v2,H=this.v3;return $.set(M6(J,K.x,Z.x,U.x,H.x),M6(J,K.y,Z.y,U.y,H.y),M6(J,K.z,Z.z,U.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class m$ extends I9{constructor(J=new A0,Q=new A0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new A0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class u$ extends I9{constructor(J=new y,Q=new y){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new y){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new y){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class d$ extends I9{constructor(J=new A0,Q=new A0,$=new A0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new A0){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(R6(J,K.x,Z.x,U.x),R6(J,K.y,Z.y,U.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class K6 extends I9{constructor(J=new y,Q=new y,$=new y){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new y){let $=Q,K=this.v0,Z=this.v1,U=this.v2;return $.set(R6(J,K.x,Z.x,U.x),R6(J,K.y,Z.y,U.y),R6(J,K.z,Z.z,U.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class l$ extends I9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new A0){let $=Q,K=this.points,Z=(K.length-1)*J,U=Math.floor(Z),H=Z-U,W=K[U===0?U:U-1],X=K[U],q=K[U>K.length-2?K.length-1:U+1],G=K[U>K.length-3?K.length-1:U+2];return $.set(WZ(H,W.x,X.x,q.x,G.x),WZ(H,W.y,X.y,q.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(K.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let K=this.points[Q];J.points.push(K.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let K=J.points[Q];this.points.push(new A0().fromArray(K))}return this}}var KW=Object.freeze({__proto__:null,ArcCurve:h$,CatmullRomCurve3:x$,CubicBezierCurve:g$,CubicBezierCurve3:p$,EllipseCurve:p7,LineCurve:m$,LineCurve3:u$,QuadraticBezierCurve:d$,QuadraticBezierCurve3:K6,SplineCurve:l$});class I8 extends g7{constructor(J=1,Q=0){let $=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],K=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super($,K,J,Q);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new I8(J.radius,J.detail)}}class hJ extends zJ{constructor(J=1,Q=1,$=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:K};let Z=J/2,U=Q/2,H=Math.floor($),W=Math.floor(K),X=H+1,q=W+1,G=J/H,Y=Q/W,F=[],N=[],V=[],k=[];for(let O=0;O<q;O++){let E=O*Y-U;for(let M=0;M<X;M++){let L=M*G-Z;N.push(L,-E,0),V.push(0,0,1),k.push(M/H),k.push(1-O/W)}}for(let O=0;O<W;O++)for(let E=0;E<H;E++){let M=E+X*O,L=E+X*(O+1),B=E+1+X*(O+1),z=E+1+X*O;F.push(M,L,z),F.push(L,B,z)}this.setIndex(F),this.setAttribute("position",new c0(N,3)),this.setAttribute("normal",new c0(V,3)),this.setAttribute("uv",new c0(k,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new hJ(J.width,J.height,J.widthSegments,J.heightSegments)}}class O9 extends zJ{constructor(J=0.5,Q=1,$=32,K=1,Z=0,U=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:K,thetaStart:Z,thetaLength:U},$=Math.max(3,$),K=Math.max(1,K);let H=[],W=[],X=[],q=[],G=J,Y=(Q-J)/K,F=new y,N=new A0;for(let V=0;V<=K;V++){for(let k=0;k<=$;k++){let O=Z+k/$*U;F.x=G*Math.cos(O),F.y=G*Math.sin(O),W.push(F.x,F.y,F.z),X.push(0,0,1),N.x=(F.x/Q+1)/2,N.y=(F.y/Q+1)/2,q.push(N.x,N.y)}G+=Y}for(let V=0;V<K;V++){let k=V*($+1);for(let O=0;O<$;O++){let E=O+k,M=E,L=E+$+1,B=E+$+2,z=E+1;H.push(M,L,z),H.push(L,B,z)}}this.setIndex(H),this.setAttribute("position",new c0(W,3)),this.setAttribute("normal",new c0(X,3)),this.setAttribute("uv",new c0(q,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new O9(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class VJ extends zJ{constructor(J=1,Q=32,$=16,K=0,Z=Math.PI*2,U=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:K,phiLength:Z,thetaStart:U,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let W=Math.min(U+H,Math.PI),X=0,q=[],G=new y,Y=new y,F=[],N=[],V=[],k=[];for(let O=0;O<=$;O++){let E=[],M=O/$,L=U+M*H,B=J*Math.cos(L),z=Math.sqrt(J*J-B*B),_=0;if(O===0&&U===0)_=0.5/Q;else if(O===$&&W===Math.PI)_=-0.5/Q;for(let D=0;D<=Q;D++){let R=D/Q,P=K+R*Z;G.x=-z*Math.cos(P),G.y=B,G.z=z*Math.sin(P),N.push(G.x,G.y,G.z),Y.copy(G).normalize(),V.push(Y.x,Y.y,Y.z),k.push(R+_,1-M),E.push(X++)}q.push(E)}for(let O=0;O<$;O++)for(let E=0;E<Q;E++){let M=q[O][E+1],L=q[O][E],B=q[O+1][E],z=q[O+1][E+1];if(O!==0||U>0)F.push(M,L,z);if(O!==$-1||W<Math.PI)F.push(L,B,z)}this.setIndex(F),this.setAttribute("position",new c0(N,3)),this.setAttribute("normal",new c0(V,3)),this.setAttribute("uv",new c0(k,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new VJ(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class P9 extends zJ{constructor(J=1,Q=0.4,$=12,K=48,Z=Math.PI*2,U=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:K,arc:Z,thetaStart:U,thetaLength:H},$=Math.floor($),K=Math.floor(K);let W=[],X=[],q=[],G=[],Y=new y,F=new y,N=new y;for(let V=0;V<=$;V++){let k=U+V/$*H;for(let O=0;O<=K;O++){let E=O/K*Z;F.x=(J+Q*Math.cos(k))*Math.cos(E),F.y=(J+Q*Math.cos(k))*Math.sin(E),F.z=Q*Math.sin(k),X.push(F.x,F.y,F.z),Y.x=J*Math.cos(E),Y.y=J*Math.sin(E),N.subVectors(F,Y).normalize(),q.push(N.x,N.y,N.z),G.push(O/K),G.push(V/$)}}for(let V=1;V<=$;V++)for(let k=1;k<=K;k++){let O=(K+1)*V+k-1,E=(K+1)*(V-1)+k-1,M=(K+1)*(V-1)+k,L=(K+1)*V+k;W.push(O,E,L),W.push(E,M,L)}this.setIndex(W),this.setAttribute("position",new c0(X,3)),this.setAttribute("normal",new c0(q,3)),this.setAttribute("uv",new c0(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new P9(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class f6 extends zJ{constructor(J=new K6(new y(-1,-1,0),new y(-1,1,0),new y(1,1,0)),Q=64,$=1,K=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:K,closed:Z};let U=J.computeFrenetFrames(Q,Z);this.tangents=U.tangents,this.normals=U.normals,this.binormals=U.binormals;let H=new y,W=new y,X=new A0,q=new y,G=[],Y=[],F=[],N=[];V(),this.setIndex(N),this.setAttribute("position",new c0(G,3)),this.setAttribute("normal",new c0(Y,3)),this.setAttribute("uv",new c0(F,2));function V(){for(let M=0;M<Q;M++)k(M);k(Z===!1?Q:0),E(),O()}function k(M){q=J.getPointAt(M/Q,q);let L=U.normals[M],B=U.binormals[M];for(let z=0;z<=K;z++){let _=z/K*Math.PI*2,D=Math.sin(_),R=-Math.cos(_);W.x=R*L.x+D*B.x,W.y=R*L.y+D*B.y,W.z=R*L.z+D*B.z,W.normalize(),Y.push(W.x,W.y,W.z),H.x=q.x+$*W.x,H.y=q.y+$*W.y,H.z=q.z+$*W.z,G.push(H.x,H.y,H.z)}}function O(){for(let M=1;M<=Q;M++)for(let L=1;L<=K;L++){let B=(K+1)*(M-1)+(L-1),z=(K+1)*M+(L-1),_=(K+1)*M+L,D=(K+1)*(M-1)+L;N.push(B,z,D),N.push(z,_,D)}}function E(){for(let M=0;M<=Q;M++)for(let L=0;L<=K;L++)X.x=M/Q,X.y=L/K,F.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new f6(new KW[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function A8(J){let Q={};for(let $ in J){Q[$]={};for(let K in J[$]){let Z=J[$][K];if(XZ(Z))if(Z.isRenderTargetTexture)x0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][K]=null;else Q[$][K]=Z.clone();else if(Array.isArray(Z))if(XZ(Z[0])){let U=[];for(let H=0,W=Z.length;H<W;H++)U[H]=Z[H].clone();Q[$][K]=U}else Q[$][K]=Z.slice();else Q[$][K]=Z}}return Q}function oJ(J){let Q={};for(let $=0;$<J.length;$++){let K=A8(J[$]);for(let Z in K)Q[Z]=K[Z]}return Q}function XZ(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function ZW(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function c$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return KJ.workingColorSpace}var kU={clone:A8,merge:oJ},UW=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,HW=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class W9 extends c9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=UW,this.fragmentShader=HW,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=A8(J.uniforms),this.uniformsGroups=ZW(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let U=this.uniforms[K].value;if(U&&U.isTexture)Q.uniforms[K]={type:"t",value:U.toJSON(J).uuid};else if(U&&U.isColor)Q.uniforms[K]={type:"c",value:U.getHex()};else if(U&&U.isVector2)Q.uniforms[K]={type:"v2",value:U.toArray()};else if(U&&U.isVector3)Q.uniforms[K]={type:"v3",value:U.toArray()};else if(U&&U.isVector4)Q.uniforms[K]={type:"v4",value:U.toArray()};else if(U&&U.isMatrix3)Q.uniforms[K]={type:"m3",value:U.toArray()};else if(U&&U.isMatrix4)Q.uniforms[K]={type:"m4",value:U.toArray()};else Q.uniforms[K]={value:U}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let K in this.extensions)if(this.extensions[K]===!0)$[K]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let K=J.uniforms[$];switch(this.uniforms[$]={},K.type){case"t":this.uniforms[$].value=Q[K.value]||null;break;case"c":this.uniforms[$].value=new I0().setHex(K.value);break;case"v2":this.uniforms[$].value=new A0().fromArray(K.value);break;case"v3":this.uniforms[$].value=new y().fromArray(K.value);break;case"v4":this.uniforms[$].value=new AJ().fromArray(K.value);break;case"m3":this.uniforms[$].value=new u0().fromArray(K.value);break;case"m4":this.uniforms[$].value=new qJ().fromArray(K.value);break;default:this.uniforms[$].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class n$ extends W9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Y0 extends c9{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new I0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new I0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new A0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new g9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class s$ extends c9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class i$ extends c9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function n8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function N7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class z8{constructor(J,Q,$,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,K=Q[$],Z=Q[$-1];$:{J:{let U;Q:{K:if(!(J<K)){for(let H=$+2;;){if(K===void 0){if(J<Z)break K;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=K,K=Q[++$],J<K)break J}U=Q.length;break Q}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let W=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===W)break;if(K=Z,Z=Q[--$-1],J>=Z)break J}U=$,$=0;break Q}break $}while($<U){let H=$+U>>>1;if(J<Q[H])U=H;else $=H+1}if(K=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,K)}return this.interpolate_($,Z,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,K=this.valueSize,Z=J*K;for(let U=0;U!==K;++U)Q[U]=$[Z+U];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class o$ extends z8{constructor(J,Q,$,K){super(J,Q,$,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let K=this.parameterPositions,Z=J-2,U=J+1,H=K[Z],W=K[U];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=K.length-2,H=Q+K[Z]-K[Z+1];break;default:Z=J,H=$}if(W===void 0)switch(this.getSettings_().endingEnd){case 2401:U=J,W=2*$-Q;break;case 2402:U=1,W=$+K[1]-K[0];break;default:U=J-1,W=Q}let X=($-Q)*0.5,q=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(W-$),this._offsetPrev=Z*q,this._offsetNext=U*q}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=this._offsetPrev,G=this._offsetNext,Y=this._weightPrev,F=this._weightNext,N=($-Q)/(K-Q),V=N*N,k=V*N,O=-Y*k+2*Y*V-Y*N,E=(1+Y)*k+(-1.5-2*Y)*V+(-0.5+Y)*N+1,M=(-1-F)*k+(1.5+F)*V+0.5*N,L=F*k-F*V;for(let B=0;B!==H;++B)Z[B]=O*U[q+B]+E*U[X+B]+M*U[W+B]+L*U[G+B];return Z}}class a$ extends z8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=($-Q)/(K-Q),G=1-q;for(let Y=0;Y!==H;++Y)Z[Y]=U[X+Y]*G+U[W+Y]*q;return Z}}class r$ extends z8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class t$ extends z8{interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=J*H,X=W-H,q=this.inTangents,G=this.outTangents;if(!q||!G){let N=($-Q)/(K-Q),V=1-N;for(let k=0;k!==H;++k)Z[k]=U[X+k]*V+U[W+k]*N;return Z}let Y=H*2,F=J-1;for(let N=0;N!==H;++N){let V=U[X+N],k=U[W+N],O=F*Y+N*2,E=G[O],M=G[O+1],L=J*Y+N*2,B=q[L],z=q[L+1],_=XW($,Q,E,B,K);Z[N]=LU(_,V,M,z,k)}return Z}}function LU(J,Q,$,K,Z){let U=1-J;return U*U*U*Q+3*U*U*J*$+3*U*J*J*K+J*J*J*Z}function WW(J,Q,$,K,Z){let U=1-J;return 3*U*U*($-Q)+6*U*J*(K-$)+3*J*J*(Z-K)}function XW(J,Q,$,K,Z){let U=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let W=LU(U,Q,$,K,Z)-J;if(Math.abs(W)<0.0000000001)break;let X=WW(U,Q,$,K,Z);if(Math.abs(X)<0.0000000001)break;U=Math.max(0,Math.min(1,U-W/X))}return U}class D9{constructor(J,Q,$,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=n8(Q,this.TimeBufferType),this.values=n8($,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:n8(J.times,Array),values:n8(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)$.interpolation=K;if(N7(J.settings))$.settings={inTangents:n8(J.settings.inTangents,Array),outTangents:n8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new r$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new a$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new o$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new t$(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return x0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]+=J;if(N7(this.settings))qZ(this.settings.inTangents,J),qZ(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,K=Q.length;$!==K;++$)Q[$]*=J;if(N7(this.settings))FZ(this.settings.inTangents,J),FZ(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,K=$.length,Z=0,U=K-1;while(Z!==K&&$[Z]<J)++Z;while(U!==-1&&$[U]>Q)--U;if(++U,Z!==0||U!==K){if(Z>=U)U=Math.max(U,1),Z=U-1;let H=this.getValueSize();this.times=$.slice(Z,U),this.values=this.values.slice(Z*H,U*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)p0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,K=this.values,Z=$.length;if(Z===0)p0("KeyframeTrack: Track is empty.",this),J=!1;let U=null;for(let H=0;H!==Z;H++){let W=$[H];if(typeof W==="number"&&isNaN(W)){p0("KeyframeTrack: Time is not a valid number.",this,H,W),J=!1;break}if(U!==null&&U>W){p0("KeyframeTrack: Out of order keys.",this,H,W,U),J=!1;break}U=W}if(K!==void 0){if(TH(K))for(let H=0,W=K.length;H!==W;++H){let X=K[H];if(isNaN(X)){p0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),K=this.getInterpolation()===2302,Z=J.length-1,U=1;for(let H=1;H<Z;++H){let W=!1,X=J[H],q=J[H+1];if(X!==q&&(H!==1||X!==J[0]))if(!K){let G=H*$,Y=G-$,F=G+$;for(let N=0;N!==$;++N){let V=Q[G+N];if(V!==Q[Y+N]||V!==Q[F+N]){W=!0;break}}}else W=!0;if(W){if(H!==U){J[U]=J[H];let G=H*$,Y=U*$;for(let F=0;F!==$;++F)Q[Y+F]=Q[G+F]}++U}}if(Z>0){J[U]=J[Z];for(let H=Z*$,W=U*$,X=0;X!==$;++X)Q[W+X]=Q[H+X];++U}if(U!==J.length)this.times=J.slice(0,U),this.values=Q.slice(0,U*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,N7(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function qZ(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]+=Q}function FZ(J,Q){for(let $=0,K=J.length;$!==K;$+=2)J[$]*=Q}D9.prototype.ValueTypeName="";D9.prototype.TimeBufferType=Float32Array;D9.prototype.ValueBufferType=Float32Array;D9.prototype.DefaultInterpolation=2301;class _8 extends D9{constructor(J,Q,$){super(J,Q,$)}}_8.prototype.ValueTypeName="bool";_8.prototype.ValueBufferType=Array;_8.prototype.DefaultInterpolation=2300;_8.prototype.InterpolantFactoryMethodLinear=void 0;_8.prototype.InterpolantFactoryMethodSmooth=void 0;class e$ extends D9{constructor(J,Q,$,K){super(J,Q,$,K)}}e$.prototype.ValueTypeName="color";class JK extends D9{constructor(J,Q,$,K){super(J,Q,$,K)}}JK.prototype.ValueTypeName="number";class QK extends z8{constructor(J,Q,$,K){super(J,Q,$,K)}interpolate_(J,Q,$,K){let Z=this.resultBuffer,U=this.sampleValues,H=this.valueSize,W=($-Q)/(K-Q),X=J*H;for(let q=X+H;X!==q;X+=4)d9.slerpFlat(Z,0,U,X-H,U,X,W);return Z}}class m7 extends D9{constructor(J,Q,$,K){super(J,Q,$,K)}InterpolantFactoryMethodLinear(J){return new QK(this.times,this.values,this.getValueSize(),J)}}m7.prototype.ValueTypeName="quaternion";m7.prototype.InterpolantFactoryMethodSmooth=void 0;class P8 extends D9{constructor(J,Q,$){super(J,Q,$)}}P8.prototype.ValueTypeName="string";P8.prototype.ValueBufferType=Array;P8.prototype.DefaultInterpolation=2300;P8.prototype.InterpolantFactoryMethodLinear=void 0;P8.prototype.InterpolantFactoryMethodSmooth=void 0;class $K extends D9{constructor(J,Q,$,K){super(J,Q,$,K)}}$K.prototype.ValueTypeName="vector";class KK{constructor(J,Q,$){let K=this,Z=!1,U=0,H=0,W=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(q){if(H++,Z===!1){if(K.onStart!==void 0)K.onStart(q,U,H)}Z=!0},this.itemEnd=function(q){if(U++,K.onProgress!==void 0)K.onProgress(q,U,H);if(U===H){if(Z=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(q){if(K.onError!==void 0)K.onError(q)},this.resolveURL=function(q){if(q=q.normalize("NFC"),W)return W(q);return q},this.setURLModifier=function(q){return W=q,this},this.addHandler=function(q,G){return X.push(q,G),this},this.removeHandler=function(q){let G=X.indexOf(q);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(q){for(let G=0,Y=X.length;G<Y;G+=2){let F=X[G],N=X[G+1];if(F.global)F.lastIndex=0;if(F.test(q))return N}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var BU=new KK;class ZK{constructor(J){if(this.manager=J!==void 0?J:BU,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(K,Z){$.load(J,K,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}ZK.DEFAULT_MATERIAL_NAME="__DEFAULT";class h6 extends LJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new I0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class u7 extends h6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(LJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new I0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var TQ=new qJ,YZ=new y,GZ=new y;class d7{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new A0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new qJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new O8,this._frameExtents=new A0(1,1),this._viewportCount=1,this._viewports=[new AJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;YZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(YZ),GZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(GZ),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,K){TQ.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(TQ,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,U=K?K.z/Z.x:1,H=K?K.w/Z.y:1,W=K?K.x/Z.x:0,X=K?K.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*U,0,0,0.5*U+W,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*U,0,0,0.5*U+W,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(TQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var E7=new y,O7=new d9,A9=new y;class l7 extends LJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qJ,this.projectionMatrix=new qJ,this.projectionMatrixInverse=new qJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(E7,O7,A9),A9.x===1&&A9.y===1&&A9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(E7,O7,A9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){if(super.updateWorldMatrix(J,Q,$),this.matrixWorld.decompose(E7,O7,A9),A9.x===1&&A9.y===1&&A9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(E7,O7,A9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var e9=new y,NZ=new A0,EZ=new A0;class tJ extends l7{constructor(J=50,Q=1,$=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=D7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(ZQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return D7*2*Math.atan(Math.tan(ZQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){e9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(e9.x,e9.y).multiplyScalar(-J/e9.z),e9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(e9.x,e9.y).multiplyScalar(-J/e9.z)}getViewSize(J,Q){return this.getViewBounds(J,NZ,EZ),Q.subVectors(EZ,NZ)}setViewOffset(J,Q,$,K,Z,U){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(ZQ*0.5*this.fov)/this.zoom,$=2*Q,K=this.aspect*$,Z=-0.5*K,U=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:W,fullHeight:X}=U;Z+=U.offsetX*K/W,Q-=U.offsetY*$/X,K*=U.width/W,$*=U.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+K,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class IU extends d7{constructor(){super(new tJ(90,1,0.5,500));this.isPointLightShadow=!0}}class c7 extends h6{constructor(J,Q,$=0,K=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=K,this.shadow=new IU}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class n7 extends l7{constructor(J=-1,Q=1,$=1,K=-1,Z=0.1,U=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=K,this.near=Z,this.far=U,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,K,Z,U){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=K,this.view.width=Z,this.view.height=U,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,K=(this.top+this.bottom)/2,Z=$-J,U=$+J,H=K+Q,W=K-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,U=Z+X*this.view.width,H-=q*this.view.offsetY,W=H-q*this.view.height}this.projectionMatrix.makeOrthographic(Z,U,H,W,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class AU extends d7{constructor(){super(new n7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class s7 extends h6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(LJ.DEFAULT_UP),this.updateMatrix(),this.target=new LJ,this.shadow=new AU}dispose(){super.dispose(),this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var s8=-90,i8=1;class b6 extends LJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new tJ(s8,i8,J,Q);K.layers=this.layers,this.add(K);let Z=new tJ(s8,i8,J,Q);Z.layers=this.layers,this.add(Z);let U=new tJ(s8,i8,J,Q);U.layers=this.layers,this.add(U);let H=new tJ(s8,i8,J,Q);H.layers=this.layers,this.add(H);let W=new tJ(s8,i8,J,Q);W.layers=this.layers,this.add(W);let X=new tJ(s8,i8,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,K,Z,U,H,W]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),U.up.set(0,0,1),U.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),W.up.set(0,1,0),W.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),U.up.set(0,0,-1),U.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),W.up.set(0,-1,0),W.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,U,H,W,X,q]=this.children,G=J.getRenderTarget(),Y=J.getActiveCubeFace(),F=J.getActiveMipmapLevel(),N=J.xr.enabled;J.xr.enabled=!1;let V=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let k=!1;if(J.isWebGLRenderer===!0)k=J.state.buffers.depth.getReversed();else k=J.reversedDepthBuffer;if(J.setRenderTarget($,0,K),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,K),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,2,K),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,K),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,4,K),k&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=V,J.setRenderTarget($,5,K),k&&J.autoClear===!1)J.clearDepth();J.render(Q,q),J.setRenderTarget(G,Y,F),J.xr.enabled=N,$.texture.needsPMREMUpdate=!0}}class UK extends tJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var HK="\\[\\]\\.:\\/",qW=new RegExp("["+HK+"]","g"),WK="[^"+HK+"]",FW="[^"+HK.replace("\\.","")+"]",YW=/((?:WC+[\/:])*)/.source.replace("WC",WK),GW=/(WCOD+)?/.source.replace("WCOD",FW),NW=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",WK),EW=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",WK),OW=new RegExp("^"+YW+GW+NW+EW+"$"),DW=["material","materials","bones","map"];class zU{constructor(J,Q,$){let K=$||YJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,K=this._bindings[$];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let K=this._targetGroup.nCachedObjects_,Z=$.length;K!==Z;++K)$[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class YJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||YJ.parseTrackName(Q),this.node=YJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new YJ(J,Q,$);else return new YJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(qW,"")}static parseTrackName(J){let Q=OW.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=$.nodeName&&$.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let Z=$.nodeName.substring(K+1);if(DW.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,K),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let U=0;U<Z.length;U++){let H=Z[U];if(H.name===Q||H.uuid===Q)return H;let W=$(H.children);if(W)return W}return null},K=$(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)J[Q++]=$[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let K=0,Z=$.length;K!==Z;++K)$[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,K=Q.propertyName,Z=Q.propertyIndex;if(!J)J=YJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){x0("PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){p0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){p0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){p0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===X){X=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){p0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){p0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){p0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){p0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let U=J[K];if(U===void 0){let X=Q.nodeName;p0("PropertyBinding: Trying to update property for track: "+X+"."+K+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let W=this.BindingType.Direct;if(Z!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){p0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){p0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}W=this.BindingType.ArrayElement,this.resolvedProperty=U,this.propertyIndex=Z}else if(U.fromArray!==void 0&&U.toArray!==void 0)W=this.BindingType.HasFromToArray,this.resolvedProperty=U;else if(Array.isArray(U))W=this.BindingType.EntireArray,this.resolvedProperty=U;else this.propertyName=K;this.getValue=this.GetterByBindingType[W],this.setValue=this.SetterByBindingTypeAndVersioning[W][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}YJ.Composite=zU;YJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};YJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};YJ.prototype.GetterByBindingType=[YJ.prototype._getValue_direct,YJ.prototype._getValue_array,YJ.prototype._getValue_arrayElement,YJ.prototype._getValue_toArray];YJ.prototype.SetterByBindingTypeAndVersioning=[[YJ.prototype._setValue_direct,YJ.prototype._setValue_direct_setNeedsUpdate,YJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_array,YJ.prototype._setValue_array_setNeedsUpdate,YJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_arrayElement,YJ.prototype._setValue_arrayElement_setNeedsUpdate,YJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_fromArray,YJ.prototype._setValue_fromArray_setNeedsUpdate,YJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zY=new Float32Array(1);var OZ=new qJ;class i7{constructor(J,Q,$=0,K=1/0){this.ray=new v6(J,Q),this.near=$,this.far=K,this.camera=null,this.layers=new S6,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else p0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return OZ.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(OZ),this}intersectObject(J,Q=!0,$=[]){return wQ(J,this,$,Q),$.sort(DZ),$}intersectObjects(J,Q=!0,$=[]){for(let K=0,Z=J.length;K<Z;K++)wQ(J[K],this,$,Q);return $.sort(DZ),$}}function DZ(J,Q){return J.distance-Q.distance}function wQ(J,Q,$,K){let Z=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,$)===!1)Z=!1}if(Z===!0&&K===!0){let U=J.children;for(let H=0,W=U.length;H<W;H++)wQ(U[H],Q,$,!0)}}class _U{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,K){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=K,this}}function XK(J,Q,$,K){let Z=VW(K);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function VW(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)x0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function iU(){let J=null,Q=!1,$=null,K=null;function Z(U,H){K=J.requestAnimationFrame(Z),$(U,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;K=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(U){$=U},setContext:function(U){J=U}}}function RW(J){let Q=new WeakMap;function $(W,X){let{array:q,usage:G}=W,Y=q.byteLength,F=J.createBuffer();J.bindBuffer(X,F),J.bufferData(X,q,G),W.onUploadCallback();let N;if(q instanceof Float32Array)N=J.FLOAT;else if(typeof Float16Array<"u"&&q instanceof Float16Array)N=J.HALF_FLOAT;else if(q instanceof Uint16Array)if(W.isFloat16BufferAttribute)N=J.HALF_FLOAT;else N=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)N=J.SHORT;else if(q instanceof Uint32Array)N=J.UNSIGNED_INT;else if(q instanceof Int32Array)N=J.INT;else if(q instanceof Int8Array)N=J.BYTE;else if(q instanceof Uint8Array)N=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)N=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:F,type:N,bytesPerElement:q.BYTES_PER_ELEMENT,version:W.version,size:Y}}function K(W,X,q){let{array:G,updateRanges:Y}=X;if(J.bindBuffer(q,W),Y.length===0)J.bufferSubData(q,0,G);else{Y.sort((N,V)=>N.start-V.start);let F=0;for(let N=1;N<Y.length;N++){let V=Y[F],k=Y[N];if(k.start<=V.start+V.count+1)V.count=Math.max(V.count,k.start+k.count-V.start);else++F,Y[F]=k}Y.length=F+1;for(let N=0,V=Y.length;N<V;N++){let k=Y[N];J.bufferSubData(q,k.start*G.BYTES_PER_ELEMENT,G,k.start,k.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(W){if(W.isInterleavedBufferAttribute)W=W.data;return Q.get(W)}function U(W){if(W.isInterleavedBufferAttribute)W=W.data;let X=Q.get(W);if(X)J.deleteBuffer(X.buffer),Q.delete(W)}function H(W,X){if(W.isInterleavedBufferAttribute)W=W.data;if(W.isGLBufferAttribute){let G=Q.get(W);if(!G||G.version<W.version)Q.set(W,{buffer:W.buffer,type:W.type,bytesPerElement:W.elementSize,version:W.version});return}let q=Q.get(W);if(q===void 0)Q.set(W,$(W,X));else if(q.version<W.version){if(q.size!==W.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(q.buffer,W,X),q.version=W.version}}return{get:Z,remove:U,update:H}}var MW=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kW=`#ifdef USE_ALPHAHASH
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
#endif`,LW=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BW=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IW=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AW=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zW=`#ifdef USE_AOMAP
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
#endif`,_W=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,PW=`#ifdef USE_BATCHING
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
#endif`,CW=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,TW=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,SW=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wW=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jW=`#ifdef USE_IRIDESCENCE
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
#endif`,vW=`#ifdef USE_BUMPMAP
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
#endif`,yW=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fW=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hW=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bW=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uW=`#define PI 3.141592653589793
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
} // validated`,dW=`vec3 transformedNormal = objectNormal;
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
#endif`,lW=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cW=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nW=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sW=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iW="gl_FragColor = linearToOutputTexel( gl_FragColor );",oW=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aW=`#ifdef USE_ENVMAP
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
#endif`,rW=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tW=`#ifdef USE_ENVMAP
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
#endif`,eW=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JX=`#ifdef USE_ENVMAP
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
#endif`,QX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$X=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,KX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ZX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UX=`#ifdef USE_GRADIENTMAP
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
}`,HX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,WX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,XX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qX=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,FX=`#ifdef USE_ENVMAP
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
#endif`,YX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,GX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,EX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,OX=`PhysicalMaterial material;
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
#endif`,DX=`uniform sampler2D dfgLUT;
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
}`,VX=`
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
#endif`,RX=`#if defined( RE_IndirectDiffuse )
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
#endif`,MX=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kX=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,LX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zX=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_X=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PX=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CX=`#if defined( USE_POINTS_UV )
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
#endif`,TX=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,SX=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jX=`#if defined( USE_MORPHCOLORS )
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
#endif`,vX=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yX=`#ifdef USE_MORPHTARGETS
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
#endif`,fX=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hX=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bX=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pX=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mX=`#ifdef USE_NORMALMAP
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
#endif`,uX=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dX=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lX=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cX=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nX=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sX=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aX=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tX=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eX=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K5=`float getShadowMask() {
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
}`,Z5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U5=`#ifdef USE_SKINNING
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
#endif`,H5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W5=`#ifdef USE_SKINNING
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
#endif`,X5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G5=`#ifdef USE_TRANSMISSION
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
#endif`,N5=`#ifdef USE_TRANSMISSION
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
#endif`,E5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M5=`uniform sampler2D t2D;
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
}`,k5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L5=`uniform float backgroundBlurriness;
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
}`,B5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A5=`#include <common>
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
}`,z5=`#if DEPTH_PACKING == 3200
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
}`,_5=`#define DISTANCE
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
}`,P5=`#define DISTANCE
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
}`,C5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S5=`uniform float scale;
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
}`,w5=`uniform vec3 diffuse;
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
}`,j5=`#include <common>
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
}`,v5=`uniform vec3 diffuse;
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
}`,y5=`#define LAMBERT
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
}`,f5=`#define LAMBERT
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
}`,h5=`#define MATCAP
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
}`,b5=`#define MATCAP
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
}`,x5=`#define NORMAL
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
}`,g5=`#define NORMAL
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
}`,p5=`#define PHONG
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
}`,m5=`#define PHONG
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
}`,u5=`#define STANDARD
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
}`,d5=`#define STANDARD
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
}`,l5=`#define TOON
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
}`,c5=`#define TOON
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
}`,n5=`uniform float size;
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
}`,s5=`uniform vec3 diffuse;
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
}`,i5=`#include <common>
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
}`,o5=`uniform vec3 color;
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
}`,a5=`uniform float rotation;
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
}`,r5=`uniform vec3 diffuse;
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
}`,a0={alphahash_fragment:MW,alphahash_pars_fragment:kW,alphamap_fragment:LW,alphamap_pars_fragment:BW,alphatest_fragment:IW,alphatest_pars_fragment:AW,aomap_fragment:zW,aomap_pars_fragment:_W,batching_pars_vertex:PW,batching_vertex:CW,begin_vertex:TW,beginnormal_vertex:SW,bsdfs:wW,iridescence_fragment:jW,bumpmap_pars_fragment:vW,clipping_planes_fragment:yW,clipping_planes_pars_fragment:fW,clipping_planes_pars_vertex:hW,clipping_planes_vertex:bW,color_fragment:xW,color_pars_fragment:gW,color_pars_vertex:pW,color_vertex:mW,common:uW,defaultnormal_vertex:dW,displacementmap_pars_vertex:lW,displacementmap_vertex:cW,emissivemap_fragment:nW,emissivemap_pars_fragment:sW,colorspace_fragment:iW,colorspace_pars_fragment:oW,envmap_fragment:aW,envmap_common_pars_fragment:rW,envmap_pars_fragment:tW,envmap_pars_vertex:eW,envmap_physical_pars_fragment:FX,envmap_vertex:JX,fog_vertex:QX,fog_pars_vertex:$X,fog_fragment:KX,fog_pars_fragment:ZX,gradientmap_pars_fragment:UX,lightmap_pars_fragment:HX,lights_lambert_fragment:WX,lights_lambert_pars_fragment:XX,lights_pars_begin:qX,lights_toon_fragment:YX,lights_toon_pars_fragment:GX,lights_phong_fragment:NX,lights_phong_pars_fragment:EX,lights_physical_fragment:OX,lights_physical_pars_fragment:DX,lights_fragment_begin:VX,lights_fragment_maps:RX,lights_fragment_end:MX,lightprobes_pars_fragment:kX,logdepthbuf_fragment:LX,logdepthbuf_pars_fragment:BX,logdepthbuf_pars_vertex:IX,logdepthbuf_vertex:AX,map_fragment:zX,map_pars_fragment:_X,map_particle_fragment:PX,map_particle_pars_fragment:CX,metalnessmap_fragment:TX,metalnessmap_pars_fragment:SX,morphinstance_vertex:wX,morphcolor_vertex:jX,morphnormal_vertex:vX,morphtarget_pars_vertex:yX,morphtarget_vertex:fX,normal_fragment_begin:hX,normal_fragment_maps:bX,normal_pars_fragment:xX,normal_pars_vertex:gX,normal_vertex:pX,normalmap_pars_fragment:mX,clearcoat_normal_fragment_begin:uX,clearcoat_normal_fragment_maps:dX,clearcoat_pars_fragment:lX,iridescence_pars_fragment:cX,opaque_fragment:nX,packing:sX,premultiplied_alpha_fragment:iX,project_vertex:oX,dithering_fragment:aX,dithering_pars_fragment:rX,roughnessmap_fragment:tX,roughnessmap_pars_fragment:eX,shadowmap_pars_fragment:J5,shadowmap_pars_vertex:Q5,shadowmap_vertex:$5,shadowmask_pars_fragment:K5,skinbase_vertex:Z5,skinning_pars_vertex:U5,skinning_vertex:H5,skinnormal_vertex:W5,specularmap_fragment:X5,specularmap_pars_fragment:q5,tonemapping_fragment:F5,tonemapping_pars_fragment:Y5,transmission_fragment:G5,transmission_pars_fragment:N5,uv_pars_fragment:E5,uv_pars_vertex:O5,uv_vertex:D5,worldpos_vertex:V5,background_vert:R5,background_frag:M5,backgroundCube_vert:k5,backgroundCube_frag:L5,cube_vert:B5,cube_frag:I5,depth_vert:A5,depth_frag:z5,distance_vert:_5,distance_frag:P5,equirect_vert:C5,equirect_frag:T5,linedashed_vert:S5,linedashed_frag:w5,meshbasic_vert:j5,meshbasic_frag:v5,meshlambert_vert:y5,meshlambert_frag:f5,meshmatcap_vert:h5,meshmatcap_frag:b5,meshnormal_vert:x5,meshnormal_frag:g5,meshphong_vert:p5,meshphong_frag:m5,meshphysical_vert:u5,meshphysical_frag:d5,meshtoon_vert:l5,meshtoon_frag:c5,points_vert:n5,points_frag:s5,shadow_vert:i5,shadow_frag:o5,sprite_vert:a5,sprite_frag:r5},M0={common:{diffuse:{value:new I0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new u0},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new u0}},envmap:{envMap:{value:null},envMapRotation:{value:new u0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new u0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new u0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new u0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new u0},normalScale:{value:new A0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new u0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new u0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new u0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new u0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new I0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new I0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0},uvTransform:{value:new u0}},sprite:{diffuse:{value:new I0(16777215)},opacity:{value:1},center:{value:new A0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new u0},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0}}},T9={basic:{uniforms:oJ([M0.common,M0.specularmap,M0.envmap,M0.aomap,M0.lightmap,M0.fog]),vertexShader:a0.meshbasic_vert,fragmentShader:a0.meshbasic_frag},lambert:{uniforms:oJ([M0.common,M0.specularmap,M0.envmap,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.fog,M0.lights,{emissive:{value:new I0(0)},envMapIntensity:{value:1}}]),vertexShader:a0.meshlambert_vert,fragmentShader:a0.meshlambert_frag},phong:{uniforms:oJ([M0.common,M0.specularmap,M0.envmap,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.fog,M0.lights,{emissive:{value:new I0(0)},specular:{value:new I0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:a0.meshphong_vert,fragmentShader:a0.meshphong_frag},standard:{uniforms:oJ([M0.common,M0.envmap,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.roughnessmap,M0.metalnessmap,M0.fog,M0.lights,{emissive:{value:new I0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag},toon:{uniforms:oJ([M0.common,M0.aomap,M0.lightmap,M0.emissivemap,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.gradientmap,M0.fog,M0.lights,{emissive:{value:new I0(0)}}]),vertexShader:a0.meshtoon_vert,fragmentShader:a0.meshtoon_frag},matcap:{uniforms:oJ([M0.common,M0.bumpmap,M0.normalmap,M0.displacementmap,M0.fog,{matcap:{value:null}}]),vertexShader:a0.meshmatcap_vert,fragmentShader:a0.meshmatcap_frag},points:{uniforms:oJ([M0.points,M0.fog]),vertexShader:a0.points_vert,fragmentShader:a0.points_frag},dashed:{uniforms:oJ([M0.common,M0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:a0.linedashed_vert,fragmentShader:a0.linedashed_frag},depth:{uniforms:oJ([M0.common,M0.displacementmap]),vertexShader:a0.depth_vert,fragmentShader:a0.depth_frag},normal:{uniforms:oJ([M0.common,M0.bumpmap,M0.normalmap,M0.displacementmap,{opacity:{value:1}}]),vertexShader:a0.meshnormal_vert,fragmentShader:a0.meshnormal_frag},sprite:{uniforms:oJ([M0.sprite,M0.fog]),vertexShader:a0.sprite_vert,fragmentShader:a0.sprite_frag},background:{uniforms:{uvTransform:{value:new u0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:a0.background_vert,fragmentShader:a0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new u0}},vertexShader:a0.backgroundCube_vert,fragmentShader:a0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:a0.cube_vert,fragmentShader:a0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:a0.equirect_vert,fragmentShader:a0.equirect_frag},distance:{uniforms:oJ([M0.common,M0.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:a0.distance_vert,fragmentShader:a0.distance_frag},shadow:{uniforms:oJ([M0.lights,M0.fog,{color:{value:new I0(0)},opacity:{value:1}}]),vertexShader:a0.shadow_vert,fragmentShader:a0.shadow_frag}};T9.physical={uniforms:oJ([T9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new u0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new u0},clearcoatNormalScale:{value:new A0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new u0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new u0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new u0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new u0},sheen:{value:0},sheenColor:{value:new I0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new u0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new u0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new u0},transmissionSamplerSize:{value:new A0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new u0},attenuationDistance:{value:0},attenuationColor:{value:new I0(0)},specularColor:{value:new I0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new u0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new u0},anisotropyVector:{value:new A0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new u0}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag};var o7={r:0,b:0,g:0},t5=new qJ,oU=new u0;oU.set(-1,0,0,0,1,0,0,0,1);function e5(J,Q,$,K,Z,U){let H=new I0(0),W=Z===!0?0:1,X,q,G=null,Y=0,F=null;function N(M){let L=M.isScene===!0?M.background:null;if(L&&L.isTexture){let B=M.backgroundBlurriness>0;L=Q.get(L,B)}return L}function V(M){let L=!1,B=N(M);if(B===null)O(H,W);else if(B&&B.isColor)O(B,1),L=!0;let z=J.xr.getEnvironmentBlendMode();if(z==="additive")$.buffers.color.setClear(0,0,0,1,U);else if(z==="alpha-blend")$.buffers.color.setClear(0,0,0,0,U);if(J.autoClear||L)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function k(M,L){let B=N(L);if(B&&B.isCubeTexture){if(q===void 0)q=new m(new z0(1,1,1),new W9({name:"BackgroundCubeMaterial",uniforms:A8(T9.backgroundCube.uniforms),vertexShader:T9.backgroundCube.vertexShader,fragmentShader:T9.backgroundCube.fragmentShader,side:sJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(z,_,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(q);if(q.material.uniforms.envMap.value=B,q.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(t5.makeRotationFromEuler(L.backgroundRotation)).transpose(),B.isRenderTargetTexture===!1)q.material.uniforms.backgroundRotation.value.premultiply(oU);if(q.material.toneMapped=KJ.getTransfer(B.colorSpace)!==DJ,G!==B||Y!==B.version||F!==J.toneMapping)q.material.needsUpdate=!0,G=B,Y=B.version,F=J.toneMapping;q.layers.enableAll(),M.unshift(q,q.geometry,q.material,0,0,null)}else if(B&&B.isTexture){if(X===void 0)X=new m(new hJ(2,2),new W9({name:"BackgroundMaterial",uniforms:A8(T9.background.uniforms),vertexShader:T9.background.vertexShader,fragmentShader:T9.background.fragmentShader,side:J8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(X);if(X.material.uniforms.t2D.value=B,X.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,X.material.toneMapped=KJ.getTransfer(B.colorSpace)!==DJ,B.matrixAutoUpdate===!0)B.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(B.matrix),G!==B||Y!==B.version||F!==J.toneMapping)X.material.needsUpdate=!0,G=B,Y=B.version,F=J.toneMapping;X.layers.enableAll(),M.unshift(X,X.geometry,X.material,0,0,null)}}function O(M,L){M.getRGB(o7,c$(J)),$.buffers.color.setClear(o7.r,o7.g,o7.b,L,U)}function E(){if(q!==void 0)q.geometry.dispose(),q.material.dispose(),q=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return H},setClearColor:function(M,L=1){H.set(M),W=L,O(H,W)},getClearAlpha:function(){return W},setClearAlpha:function(M){W=M,O(H,W)},render:V,addToRenderList:k,dispose:E}}function Jq(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},Z=F(null),U=Z,H=!1;function W(S,w,x,T,d){let a=!1,b=Y(S,T,x,w);if(U!==b)U=b,q(U.object);if(a=N(S,T,x,d),a)V(S,T,x,d);if(d!==null)Q.update(d,J.ELEMENT_ARRAY_BUFFER);if(a||H){if(H=!1,B(S,w,x,T),d!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(d).buffer)}}function X(){return J.createVertexArray()}function q(S){return J.bindVertexArray(S)}function G(S){return J.deleteVertexArray(S)}function Y(S,w,x,T){let d=T.wireframe===!0,a=K[w.id];if(a===void 0)a={},K[w.id]=a;let b=S.isInstancedMesh===!0?S.id:0,K0=a[b];if(K0===void 0)K0={},a[b]=K0;let g=K0[x.id];if(g===void 0)g={},K0[x.id]=g;let n=g[d];if(n===void 0)n=F(X()),g[d]=n;return n}function F(S){let w=[],x=[],T=[];for(let d=0;d<$;d++)w[d]=0,x[d]=0,T[d]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:x,attributeDivisors:T,object:S,attributes:{},index:null}}function N(S,w,x,T){let d=U.attributes,a=w.attributes,b=0,K0=x.getAttributes();for(let g in K0)if(K0[g].location>=0){let o=d[g],U0=a[g];if(U0===void 0){if(g==="instanceMatrix"&&S.instanceMatrix)U0=S.instanceMatrix;if(g==="instanceColor"&&S.instanceColor)U0=S.instanceColor}if(o===void 0)return!0;if(o.attribute!==U0)return!0;if(U0&&o.data!==U0.data)return!0;b++}if(U.attributesNum!==b)return!0;if(U.index!==T)return!0;return!1}function V(S,w,x,T){let d={},a=w.attributes,b=0,K0=x.getAttributes();for(let g in K0)if(K0[g].location>=0){let o=a[g];if(o===void 0){if(g==="instanceMatrix"&&S.instanceMatrix)o=S.instanceMatrix;if(g==="instanceColor"&&S.instanceColor)o=S.instanceColor}let U0={};if(U0.attribute=o,o&&o.data)U0.data=o.data;d[g]=U0,b++}U.attributes=d,U.attributesNum=b,U.index=T}function k(){let S=U.newAttributes;for(let w=0,x=S.length;w<x;w++)S[w]=0}function O(S){E(S,0)}function E(S,w){let{newAttributes:x,enabledAttributes:T,attributeDivisors:d}=U;if(x[S]=1,T[S]===0)J.enableVertexAttribArray(S),T[S]=1;if(d[S]!==w)J.vertexAttribDivisor(S,w),d[S]=w}function M(){let{newAttributes:S,enabledAttributes:w}=U;for(let x=0,T=w.length;x<T;x++)if(w[x]!==S[x])J.disableVertexAttribArray(x),w[x]=0}function L(S,w,x,T,d,a,b){if(b===!0)J.vertexAttribIPointer(S,w,x,d,a);else J.vertexAttribPointer(S,w,x,T,d,a)}function B(S,w,x,T){k();let d=T.attributes,a=x.getAttributes(),b=w.defaultAttributeValues;for(let K0 in a){let g=a[K0];if(g.location>=0){let n=d[K0];if(n===void 0){if(K0==="instanceMatrix"&&S.instanceMatrix)n=S.instanceMatrix;if(K0==="instanceColor"&&S.instanceColor)n=S.instanceColor}if(n!==void 0){let{normalized:o,itemSize:U0}=n,c=Q.get(n);if(c===void 0)continue;let{buffer:s,type:Q0,bytesPerElement:H0}=c,G0=Q0===J.INT||Q0===J.UNSIGNED_INT||n.gpuType===uQ;if(n.isInterleavedBufferAttribute){let F0=n.data,b0=F0.isInterleavedBuffer===!0?F0.stride:F0.itemSize,y0=n.offset;if(F0.isInstancedInterleavedBuffer||F0.isInstancedBufferAttribute){for(let S0=0;S0<g.locationSize;S0++)E(g.location+S0,F0.meshPerAttribute);if(S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=F0.meshPerAttribute*F0.count}else for(let S0=0;S0<g.locationSize;S0++)O(g.location+S0);J.bindBuffer(J.ARRAY_BUFFER,s);for(let S0=0;S0<g.locationSize;S0++)L(g.location+S0,U0/g.locationSize,Q0,o,b0*H0,(y0+U0/g.locationSize*S0)*H0,G0)}else{if(n.isInstancedBufferAttribute){for(let F0=0;F0<g.locationSize;F0++)E(g.location+F0,n.meshPerAttribute);if(S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=n.meshPerAttribute*n.count}else for(let F0=0;F0<g.locationSize;F0++)O(g.location+F0);J.bindBuffer(J.ARRAY_BUFFER,s);for(let F0=0;F0<g.locationSize;F0++)L(g.location+F0,U0/g.locationSize,Q0,o,U0*H0,U0/g.locationSize*F0*H0,G0)}}else if(b!==void 0){let o=b[K0];if(o!==void 0)switch(o.length){case 2:J.vertexAttrib2fv(g.location,o);break;case 3:J.vertexAttrib3fv(g.location,o);break;case 4:J.vertexAttrib4fv(g.location,o);break;default:J.vertexAttrib1fv(g.location,o)}}}}M()}function z(){P();for(let S in K){let w=K[S];for(let x in w){let T=w[x];for(let d in T){let a=T[d];for(let b in a)G(a[b].object),delete a[b];delete T[d]}}delete K[S]}}function _(S){if(K[S.id]===void 0)return;let w=K[S.id];for(let x in w){let T=w[x];for(let d in T){let a=T[d];for(let b in a)G(a[b].object),delete a[b];delete T[d]}}delete K[S.id]}function D(S){for(let w in K){let x=K[w];for(let T in x){let d=x[T];if(d[S.id]===void 0)continue;let a=d[S.id];for(let b in a)G(a[b].object),delete a[b];delete d[S.id]}}}function R(S){for(let w in K){let x=K[w],T=S.isInstancedMesh===!0?S.id:0,d=x[T];if(d===void 0)continue;for(let a in d){let b=d[a];for(let K0 in b)G(b[K0].object),delete b[K0];delete d[a]}if(delete x[T],Object.keys(x).length===0)delete K[w]}}function P(){if(v(),H=!0,U===Z)return;U=Z,q(U.object)}function v(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:W,reset:P,resetDefaultState:v,dispose:z,releaseStatesOfGeometry:_,releaseStatesOfObject:R,releaseStatesOfProgram:D,initAttributes:k,enableAttribute:O,disableUnusedAttributes:M}}function Qq(J,Q,$){let K;function Z(X){K=X}function U(X,q){J.drawArrays(K,X,q),$.update(q,K,1)}function H(X,q,G){if(G===0)return;J.drawArraysInstanced(K,X,q,G),$.update(q,K,G)}function W(X,q,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,X,0,q,0,G);let F=0;for(let N=0;N<G;N++)F+=q[N];$.update(F,K,1)}this.setMode=Z,this.render=U,this.renderInstances=H,this.renderMultiDraw=W}function $q(J,Q,$,K){let Z;function U(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let D=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(D){if(D!==m9&&K.convert(D)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function W(D){let R=D===_9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(D!==L9&&D!==p9&&!R&&K.convert(D)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(D){if(D==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";D="mediump"}if(D==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=$.precision!==void 0?$.precision:"highp",G=X(q);if(G!==q)x0("WebGLRenderer:",q,"not supported, using",G,"instead."),q=G;let Y=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),F=$.logarithmicDepthBuffer===!0&&Y===!1;if($.reversedDepthBuffer===!0&&Y===!1)x0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&Y===!0)x0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let N=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),k=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),E=J.getParameter(J.MAX_VERTEX_ATTRIBS),M=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),L=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),z=J.getParameter(J.MAX_SAMPLES),_=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:U,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:W,precision:q,logarithmicDepthBuffer:F,reversedDepthBuffer:Y,maxTextures:N,maxVertexTextures:V,maxTextureSize:k,maxCubemapSize:O,maxAttributes:E,maxVertexUniforms:M,maxVaryings:L,maxFragmentUniforms:B,maxSamples:z,samples:_}}function Kq(J){let Q=this,$=null,K=0,Z=!1,U=!1,H=new Y9,W=new u0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(Y,F){let N=Y.length!==0||F||K!==0||Z;return Z=F,K=Y.length,N},this.beginShadows=function(){U=!0,G(null)},this.endShadows=function(){U=!1},this.setGlobalState=function(Y,F){$=G(Y,F,0)},this.setState=function(Y,F,N){let{clippingPlanes:V,clipIntersection:k,clipShadows:O}=Y,E=J.get(Y);if(!Z||V===null||V.length===0||U&&!O)if(U)G(null);else q();else{let M=U?0:K,L=M*4,B=E.clippingState||null;X.value=B,B=G(V,F,L,N);for(let z=0;z!==L;++z)B[z]=$[z];E.clippingState=B,this.numIntersection=k?this.numPlanes:0,this.numPlanes+=M}};function q(){if(X.value!==$)X.value=$,X.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function G(Y,F,N,V){let k=Y!==null?Y.length:0,O=null;if(k!==0){if(O=X.value,V!==!0||O===null){let E=N+k*4,M=F.matrixWorldInverse;if(W.getNormalMatrix(M),O===null||O.length<E)O=new Float32Array(E);for(let L=0,B=N;L!==k;++L,B+=4)H.copy(Y[L]).applyMatrix4(M,W),H.normal.toArray(O,B),O[B+3]=H.constant}X.value=O,X.needsUpdate=!0}return Q.numPlanes=k,Q.numIntersection=0,O}}class t7 extends N9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},K=[$,$,$,$,$,$];this.texture=new h7(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new z0(5,5,5),Z=new W9({name:"CubemapFromEquirect",uniforms:A8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:sJ,blending:D8});Z.uniforms.tEquirect.value=Q;let U=new m(K,Z),H=Q.minFilter;if(Q.minFilter===Q8)Q.minFilter=G9;return new b6(1,10,this).update(J,U),Q.minFilter=H,U.geometry.dispose(),U.material.dispose(),this}clear(J,Q=!0,$=!0,K=!0){let Z=J.getRenderTarget();for(let U=0;U<6;U++)J.setRenderTarget(this,U),J.clear(Q,$,K);J.setRenderTarget(Z)}}var PU=256,Zq=3,Uq=20,aU=256,rU=16,Hq=3,Wq=new y,Xq=new I0;class r7{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new b6(1,10,null),this._boxMesh=new m(new z0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,K=100,Z={}){let{size:U=256,position:H=Wq}=Z,W=this._renderer;this._setSize(U);let X=this._allocateTarget(),q=this._getSourceTarget(!0);if(Q>0)q.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:Y,autoClearDepth:F,autoClearStencil:N}=W,V=J.background;if(W.autoClear=!0,W.autoClearColor=!0,W.autoClearDepth=!0,W.autoClearStencil=!0,V===null)J.background=W.getClearColor(Xq);let k=new b6($,K,q);if(k.position.copy(H),k.update(W,J),W.autoClear=G,W.autoClearColor=Y,W.autoClearDepth=F,W.autoClearStencil=N,J.background=V,Q>0)q.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=SU(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=TU(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(PU,OU(J))}_fromTexture(J,Q){if(J.mapping===z6||J.mapping===e8)this._setSize(J.image.length===0?PU:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=CU(J,!1,!1),$=Math.log2(J)-Zq;for(let K=0;K<=$;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=CU(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,$){let K=this._boxMesh,Z=this._cubeCamera;K.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let U=J.width>>Q;J.viewport.set(0,0,U,U),Z.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===z6||J.mapping===e8){if(this._cubemapMaterial===null)this._cubemapMaterial=SU();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=TU();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=qq(),this._integrationMaterial=Fq();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/rU);for(let U=0;U<=$;U++){let H=r7.lodToRoughness(U,$);if(U>$-Hq)Z.roughness.value=H,this._renderCube(J,U,this._integrationMaterial);else{let W=H>0?Math.log2(Q)+0.5*Math.log2(6/(aU*Math.pow(H,4)))+0.5:0;K.roughness.value=H,K.lodBias.value=W,this._renderCube(J,U,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=Yq();let $=this._blurMaterial,K=$.uniforms,Z=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=Z.texture,this._renderCube(J,0,$),K.envMap.value=J.texture,this._renderCube(Z,0,$)}}function CU(J,Q,$){return new t7(J,{minFilter:Q8,generateMipmaps:Q,type:_9,colorSpace:z$,depthBuffer:$})}function m6(J,Q,$){return new W9({name:J,uniforms:Q,vertexShader:a0.cube_vert,fragmentShader:$,side:sJ,blending:D8,depthTest:!1,depthWrite:!1})}function qq(){return m6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${aU}u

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
	`)}function Fq(){return m6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rU}},`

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
	`)}function Yq(){return m6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uq}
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
	`)}function TU(){return m6("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function SU(){return m6("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gq(J){let Q=new WeakMap,$=new WeakMap,K=null;function Z(F,N=!1){if(F===null||F===void 0)return null;if(N)return H(F);return U(F)}function U(F){if(F&&F.isTexture){let N=F.mapping;if(N===M7||N===k7)if(Q.has(F)){let V=Q.get(F).texture;return W(V,F.mapping)}else{let V=F.image;if(V&&V.height>0){let k=new t7(V.height);return k.fromEquirectangularTexture(J,F),Q.set(F,k),F.addEventListener("dispose",q),W(k.texture,F.mapping)}else return null}}return F}function H(F){if(F&&F.isTexture&&F.isPMREMTexture!==!0){let N=F.mapping,V=N===M7||N===k7,k=N===z6||N===e8;if(V||k){let O=$.get(F),E=O!==void 0?O.texture.pmremVersion:0;if(F.isRenderTargetTexture&&F.pmremVersion!==E){if(K===null)K=new r7(J);return O=V?K.fromEquirectangular(F,O):K.fromCubemap(F,O),O.texture.pmremVersion=F.pmremVersion,$.set(F,O),O.texture}else if(O!==void 0)return O.texture;else{let M=F.image;if(V&&M&&M.height>0||k&&M&&X(M)){if(K===null)K=new r7(J);return O=V?K.fromEquirectangular(F):K.fromCubemap(F),O.texture.pmremVersion=F.pmremVersion,$.set(F,O),F.addEventListener("dispose",G),O.texture}else return null}}}return F}function W(F,N){if(N===M7)F.mapping=z6;else if(N===k7)F.mapping=e8;return F}function X(F){let N=0,V=6;for(let k=0;k<V;k++)if(F[k]!==void 0)N++;return N===V}function q(F){let N=F.target;N.removeEventListener("dispose",q);let V=Q.get(N);if(V!==void 0)Q.delete(N),V.dispose()}function G(F){let N=F.target;N.removeEventListener("dispose",G);let V=$.get(N);if(V!==void 0)$.delete(N),V.dispose()}function Y(){if(Q=new WeakMap,$=new WeakMap,K!==null)K.dispose(),K=null}return{get:Z,dispose:Y}}function Nq(J){let Q={};function $(K){if(Q[K]!==void 0)return Q[K];let Z=J.getExtension(K);return Q[K]=Z,Z}return{has:function(K){return $(K)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(K){let Z=$(K);if(Z===null)V6("WebGLRenderer: "+K+" extension not supported.");return Z}}}function Eq(J,Q,$,K){let Z={},U=new WeakMap,H=new FinalizationRegistry((V)=>delete Z[V]);function W(V){X(V.target)}function X(V){if(V.index!==null)Q.remove(V.index);for(let O in V.attributes)Q.remove(V.attributes[O]);V.removeEventListener("dispose",W),delete Z[V.id],H.unregister(V);let k=U.get(V);if(k)Q.remove(k),U.delete(V);if(K.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;$.memory.geometries--}function q(V,k){if(Z[k.id]!==void 0)return k;return k.addEventListener("dispose",W),Z[k.id]=new WeakRef(k),H.register(k,k.id,k),$.memory.geometries++,k}function G(V){let k=V.attributes;for(let O in k)Q.update(k[O],J.ARRAY_BUFFER)}function Y(V){let k=V.index,O=V.attributes.position,E=0;if(O===void 0)return;let M=k!==null?k.array.length:O.array.length/3-1,B=new(O.count>=65535?j7:w7)(Math.ceil(M/3)*6,1),z=B.array;if(k!==null){let D=k.array;E=k.version;for(let R=0,P=0;R<M;R+=3){let v=D[R+0],S=D[R+1],w=D[R+2];z[P++]=v,z[P++]=S,z[P++]=S,z[P++]=w,z[P++]=w,z[P++]=v}}else{E=O.version;for(let D=0,R=0;D<M;D+=3){let P=D+0,v=D+1,S=D+2;z[R++]=P,z[R++]=v,z[R++]=v,z[R++]=S,z[R++]=S,z[R++]=P}}B.version=E;let _=U.get(V);if(_)Q.remove(_);U.set(V,B)}function F(V){let k=U.get(V);if(k){let O=V.index;if(O!==null){if(k.version<O.version)Y(V)}}else Y(V);return U.get(V)}function N(){for(let V in Z){let k=Z[V].deref();if(k!==void 0)X(k)}}return{get:q,update:G,getWireframeAttribute:F,dispose:N}}function Oq(J,Q,$){let K;function Z(Y){K=Y}let U,H;function W(Y){U=Y.type,H=Y.bytesPerElement}function X(Y,F){J.drawElements(K,F,U,Y*H),$.update(F,K,1)}function q(Y,F,N){if(N===0)return;J.drawElementsInstanced(K,F,U,Y*H,N),$.update(F,K,N)}function G(Y,F,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,F,0,U,Y,0,N);let k=0;for(let O=0;O<N;O++)k+=F[O];$.update(k,K,1)}this.setMode=Z,this.setIndex=W,this.render=X,this.renderInstances=q,this.renderMultiDraw=G}function Dq(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function K(U,H,W){switch($.calls++,H){case J.TRIANGLES:$.triangles+=W*(U/3);break;case J.LINES:$.lines+=W*(U/2);break;case J.LINE_STRIP:$.lines+=W*(U-1);break;case J.LINE_LOOP:$.lines+=W*U;break;case J.POINTS:$.points+=W*U;break;default:p0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:K}}function Vq(J,Q,$){let K=new WeakMap,Z=new AJ;function U(H,W,X){let q=H.morphTargetInfluences,G=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Y=G!==void 0?G.length:0,F=K.get(W);if(F===void 0||F.count!==Y){let P=function(){D.dispose(),K.delete(W),W.removeEventListener("dispose",P)};if(F!==void 0)F.texture.dispose();let N=W.morphAttributes.position!==void 0,V=W.morphAttributes.normal!==void 0,k=W.morphAttributes.color!==void 0,O=W.morphAttributes.position||[],E=W.morphAttributes.normal||[],M=W.morphAttributes.color||[],L=0;if(N===!0)L=1;if(V===!0)L=2;if(k===!0)L=3;let B=W.attributes.position.count*L,z=1;if(B>Q.maxTextureSize)z=Math.ceil(B/Q.maxTextureSize),B=Q.maxTextureSize;let _=new Float32Array(B*z*4*Y),D=new T7(_,B,z,Y);D.type=p9,D.needsUpdate=!0;let R=L*4;for(let v=0;v<Y;v++){let S=O[v],w=E[v],x=M[v],T=B*z*4*v;for(let d=0;d<S.count;d++){let a=d*R;if(N===!0)Z.fromBufferAttribute(S,d),_[T+a+0]=Z.x,_[T+a+1]=Z.y,_[T+a+2]=Z.z,_[T+a+3]=0;if(V===!0)Z.fromBufferAttribute(w,d),_[T+a+4]=Z.x,_[T+a+5]=Z.y,_[T+a+6]=Z.z,_[T+a+7]=0;if(k===!0)Z.fromBufferAttribute(x,d),_[T+a+8]=Z.x,_[T+a+9]=Z.y,_[T+a+10]=Z.z,_[T+a+11]=x.itemSize===4?Z.w:1}}F={count:Y,texture:D,size:new A0(B,z)},K.set(W,F),W.addEventListener("dispose",P)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let N=0;for(let k=0;k<q.length;k++)N+=q[k];let V=W.morphTargetsRelative?1:1-N;X.getUniforms().setValue(J,"morphTargetBaseInfluence",V),X.getUniforms().setValue(J,"morphTargetInfluences",q)}X.getUniforms().setValue(J,"morphTargetsTexture",F.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",F.size)}return{update:U}}function Rq(J,Q,$,K,Z){let U=new WeakMap;function H(q){let G=Z.render.frame,Y=q.geometry,F=Q.get(q,Y);if(U.get(F)!==G)Q.update(F),U.set(F,G);if(q.isInstancedMesh){if(q.hasEventListener("dispose",X)===!1)q.addEventListener("dispose",X);if(U.get(q)!==G){if($.update(q.instanceMatrix,J.ARRAY_BUFFER),q.instanceColor!==null)$.update(q.instanceColor,J.ARRAY_BUFFER);U.set(q,G)}}if(q.isSkinnedMesh){let N=q.skeleton;if(U.get(N)!==G)N.update(),U.set(N,G)}return F}function W(){U=new WeakMap}function X(q){let G=q.target;if(G.removeEventListener("dispose",X),K.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:H,dispose:W}}var Mq={[hQ]:"LINEAR_TONE_MAPPING",[bQ]:"REINHARD_TONE_MAPPING",[xQ]:"CINEON_TONE_MAPPING",[A6]:"ACES_FILMIC_TONE_MAPPING",[pQ]:"AGX_TONE_MAPPING",[mQ]:"NEUTRAL_TONE_MAPPING",[gQ]:"CUSTOM_TONE_MAPPING"};function kq(J,Q,$,K,Z,U){let H=new N9(Q,$,{type:J,depthBuffer:Z,stencilBuffer:U,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),W=null,X=null,q=null,G=new zJ;G.setAttribute("position",new c0([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new c0([0,2,0,0,2,0],2));let Y=new n$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),F=new m(G,Y),N=new n7(-1,1,1,-1,0,1),V=null,k=null,O=!1,E,M=null,L=[],B=!1;this.setSize=function(z,_){if(H.setSize(z,_),W!==null)W.setSize(z,_);if(X!==null)X.setSize(z,_);for(let D=0;D<L.length;D++){let R=L[D];if(R.setSize)R.setSize(z,_)}},this.setEffects=function(z){L=z,B=L.length>0&&L[0].isRenderPass===!0;let{width:_,height:D}=H;if(L.length>0&&W===null)W=new N9(_,D,{type:_9,depthBuffer:!1,stencilBuffer:!1}),X=new N9(_,D,{type:_9,depthBuffer:!1,stencilBuffer:!1});let R=Z===!0&&L.some((P)=>P.needsDepthTexture===!0);if(R!==(H.depthTexture!==null)){if(R===!0&&q===null){if(q=new U8(_,D),U===!0)q.format=K8,q.type=M8}H.dispose(),H.depthTexture=R?q:null,H.resolveDepthBuffer=R,H.storeMultisampledDepthBuffer=R}for(let P=0;P<L.length;P++){let v=L[P];if(v.setSize)v.setSize(_,D);if(R&&v.needsDepthTexture===!0&&v.setDepthTexture)v.setDepthTexture(q)}},this.begin=function(z,_){if(O)return!1;if(z.toneMapping===z9&&L.length===0)return!1;if(M=_,_!==null){let{width:D,height:R}=_;if(H.width!==D||H.height!==R)this.setSize(D,R)}if(B===!1)z.setRenderTarget(H);return E=z.toneMapping,z.toneMapping=z9,!0},this.hasRenderPass=function(){return B},this.end=function(z,_){z.toneMapping=E,O=!0;let D=H,R=W;for(let P=0;P<L.length;P++){let v=L[P];if(v.enabled===!1)continue;if(v.render(z,R,D,_),v.needsSwap!==!1)D=R,R=R===W?X:W}if(V!==z.outputColorSpace||k!==z.toneMapping){if(V=z.outputColorSpace,k=z.toneMapping,Y.defines={},KJ.getTransfer(V)===DJ)Y.defines.SRGB_TRANSFER="";let P=Mq[k];if(P)Y.defines[P]="";Y.needsUpdate=!0}Y.uniforms.tDiffuse.value=D.texture,z.setRenderTarget(M),z.render(F,N),M=null,O=!1},this.isCompositing=function(){return O},this.dispose=function(){if(H.dispose(),W!==null)W.dispose();if(X!==null)X.dispose();G.dispose(),Y.dispose()}}var tU=new fJ,eU=new U8(1,1),JH=new b7(1),QH=new T7,$H=new y$,KH=new h7,wU=[],jU=[],vU=new Float32Array(16),yU=new Float32Array(9),fU=new Float32Array(4);function Z6(J,Q,$){let K=J[0];if(K<=0||K>0)return J;let Z=Q*$,U=wU[Z];if(U===void 0)U=new Float32Array(Z),wU[Z]=U;if(Q!==0){K.toArray(U,0);for(let H=1,W=0;H!==Q;++H)W+=$,J[H].toArray(U,W)}return U}function bJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,K=J.length;$<K;$++)if(J[$]!==Q[$])return!1;return!0}function xJ(J,Q){for(let $=0,K=Q.length;$<K;$++)J[$]=Q[$]}function e7(J,Q){let $=jU[Q];if($===void 0)$=new Int32Array(Q),jU[Q]=$;for(let K=0;K!==Q;++K)$[K]=J.allocateTextureUnit();return $}function Lq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function Bq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(bJ($,Q))return;J.uniform2fv(this.addr,Q),xJ($,Q)}}function Iq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(bJ($,Q))return;J.uniform3fv(this.addr,Q),xJ($,Q)}}function Aq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(bJ($,Q))return;J.uniform4fv(this.addr,Q),xJ($,Q)}}function zq(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(bJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),xJ($,Q)}else{if(bJ($,K))return;fU.set(K),J.uniformMatrix2fv(this.addr,!1,fU),xJ($,K)}}function _q(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(bJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),xJ($,Q)}else{if(bJ($,K))return;yU.set(K),J.uniformMatrix3fv(this.addr,!1,yU),xJ($,K)}}function Pq(J,Q){let $=this.cache,K=Q.elements;if(K===void 0){if(bJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),xJ($,Q)}else{if(bJ($,K))return;vU.set(K),J.uniformMatrix4fv(this.addr,!1,vU),xJ($,K)}}function Cq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function Tq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(bJ($,Q))return;J.uniform2iv(this.addr,Q),xJ($,Q)}}function Sq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(bJ($,Q))return;J.uniform3iv(this.addr,Q),xJ($,Q)}}function wq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(bJ($,Q))return;J.uniform4iv(this.addr,Q),xJ($,Q)}}function jq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function vq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(bJ($,Q))return;J.uniform2uiv(this.addr,Q),xJ($,Q)}}function yq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(bJ($,Q))return;J.uniform3uiv(this.addr,Q),xJ($,Q)}}function fq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(bJ($,Q))return;J.uniform4uiv(this.addr,Q),xJ($,Q)}}function JQ(J){if(J.version===0)J.compareFunction=T$,J.needsUpdate=!0;return J}function hq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_2D_SHADOW)U=JQ(eU);else U=tU;$.setTexture2D(Q||U,Z)}function bq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture3D(Q||$H,Z)}function xq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;let U;if(this.type===J.SAMPLER_CUBE_SHADOW)U=JQ(JH);else U=KH;$.setTextureCube(Q||U,Z)}function gq(J,Q,$){let K=this.cache,Z=$.allocateTextureUnit();if(K[0]!==Z)J.uniform1i(this.addr,Z),K[0]=Z;$.setTexture2DArray(Q||QH,Z)}function pq(J){switch(J){case 5126:return Lq;case 35664:return Bq;case 35665:return Iq;case 35666:return Aq;case 35674:return zq;case 35675:return _q;case 35676:return Pq;case 5124:case 35670:return Cq;case 35667:case 35671:return Tq;case 35668:case 35672:return Sq;case 35669:case 35673:return wq;case 5125:return jq;case 36294:return vq;case 36295:return yq;case 36296:return fq;case 35678:case 36198:case 36298:case 36306:case 35682:return hq;case 35679:case 36299:case 36307:return bq;case 35680:case 36300:case 36308:case 36293:return xq;case 36289:case 36303:case 36311:case 36292:return gq}}function mq(J,Q){J.uniform1fv(this.addr,Q)}function uq(J,Q){let $=Z6(Q,this.size,2);J.uniform2fv(this.addr,$)}function dq(J,Q){let $=Z6(Q,this.size,3);J.uniform3fv(this.addr,$)}function lq(J,Q){let $=Z6(Q,this.size,4);J.uniform4fv(this.addr,$)}function cq(J,Q){let $=Z6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function nq(J,Q){let $=Z6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function sq(J,Q){let $=Z6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function iq(J,Q){J.uniform1iv(this.addr,Q)}function oq(J,Q){J.uniform2iv(this.addr,Q)}function aq(J,Q){J.uniform3iv(this.addr,Q)}function rq(J,Q){J.uniform4iv(this.addr,Q)}function tq(J,Q){J.uniform1uiv(this.addr,Q)}function eq(J,Q){J.uniform2uiv(this.addr,Q)}function JF(J,Q){J.uniform3uiv(this.addr,Q)}function QF(J,Q){J.uniform4uiv(this.addr,Q)}function $F(J,Q,$){let K=this.cache,Z=Q.length,U=e7($,Z);if(!bJ(K,U))J.uniform1iv(this.addr,U),xJ(K,U);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=JQ(eU);else H=tU;for(let W=0;W!==Z;++W)$.setTexture2D(Q[W]||H,U[W])}function KF(J,Q,$){let K=this.cache,Z=Q.length,U=e7($,Z);if(!bJ(K,U))J.uniform1iv(this.addr,U),xJ(K,U);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||$H,U[H])}function ZF(J,Q,$){let K=this.cache,Z=Q.length,U=e7($,Z);if(!bJ(K,U))J.uniform1iv(this.addr,U),xJ(K,U);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=JQ(JH);else H=KH;for(let W=0;W!==Z;++W)$.setTextureCube(Q[W]||H,U[W])}function UF(J,Q,$){let K=this.cache,Z=Q.length,U=e7($,Z);if(!bJ(K,U))J.uniform1iv(this.addr,U),xJ(K,U);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||QH,U[H])}function HF(J){switch(J){case 5126:return mq;case 35664:return uq;case 35665:return dq;case 35666:return lq;case 35674:return cq;case 35675:return nq;case 35676:return sq;case 5124:case 35670:return iq;case 35667:case 35671:return oq;case 35668:case 35672:return aq;case 35669:case 35673:return rq;case 5125:return tq;case 36294:return eq;case 36295:return JF;case 36296:return QF;case 35678:case 36198:case 36298:case 36306:case 35682:return $F;case 35679:case 36299:case 36307:return KF;case 35680:case 36300:case 36308:case 36293:return ZF;case 36289:case 36303:case 36311:case 36292:return UF}}class ZH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=pq(Q.type)}}class UH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=HF(Q.type)}}class HH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let K=this.seq;for(let Z=0,U=K.length;Z!==U;++Z){let H=K[Z];H.setValue(J,Q[H.id],$)}}}var qK=/(\w+)(\])?(\[|\.)?/g;function hU(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function WF(J,Q,$){let K=J.name,Z=K.length;qK.lastIndex=0;while(!0){let U=qK.exec(K),H=qK.lastIndex,W=U[1],X=U[2]==="]",q=U[3];if(X)W=W|0;if(q===void 0||q==="["&&H+2===Z){hU($,q===void 0?new ZH(W,J,Q):new UH(W,J,Q));break}else{let Y=$.map[W];if(Y===void 0)Y=new HH(W),hU($,Y);$=Y}}}class p6{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let U=0;U<$;++U){let H=J.getActiveUniform(Q,U),W=J.getUniformLocation(Q,H.name);WF(H,W,this)}let K=[],Z=[];for(let U of this.seq)if(U.type===J.SAMPLER_2D_SHADOW||U.type===J.SAMPLER_CUBE_SHADOW||U.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(U);else Z.push(U);if(K.length>0)this.seq=K.concat(Z)}setValue(J,Q,$,K){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,K)}setOptional(J,Q,$){let K=Q[$];if(K!==void 0)this.setValue(J,$,K)}static upload(J,Q,$,K){for(let Z=0,U=Q.length;Z!==U;++Z){let H=Q[Z],W=$[H.id];if(W.needsUpdate!==!1)H.setValue(J,W.value,K)}}static seqWithValue(J,Q){let $=[];for(let K=0,Z=J.length;K!==Z;++K){let U=J[K];if(U.id in Q)$.push(U)}return $}}function bU(J,Q,$){let K=J.createShader(Q);return J.shaderSource(K,$),J.compileShader(K),K}var XF=37297,qF=0;function FF(J,Q){let $=J.split(`
`),K=[],Z=Math.max(Q-6,0),U=Math.min(Q+6,$.length);for(let H=Z;H<U;H++){let W=H+1;K.push(`${W===Q?">":" "} ${W}: ${$[H]}`)}return K.join(`
`)}var xU=new u0;function YF(J){KJ._getMatrix(xU,KJ.workingColorSpace,J);let Q=`mat3( ${xU.elements.map(($)=>$.toFixed(4))} )`;switch(KJ.getTransfer(J)){case _$:return[Q,"LinearTransferOETF"];case DJ:return[Q,"sRGBTransferOETF"];default:return x0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function gU(J,Q,$){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),U=(J.getShaderInfoLog(Q)||"").trim();if(K&&U==="")return"";let H=/ERROR: 0:(\d+)/.exec(U);if(H){let W=parseInt(H[1]);return $.toUpperCase()+`

`+U+`

`+FF(J.getShaderSource(Q),W)}else return U}function GF(J,Q){let $=YF(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var NF={[hQ]:"Linear",[bQ]:"Reinhard",[xQ]:"Cineon",[A6]:"ACESFilmic",[pQ]:"AgX",[mQ]:"Neutral",[gQ]:"Custom"};function EF(J,Q){let $=NF[Q];if($===void 0)return x0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var a7=new y;function OF(){KJ.getLuminanceCoefficients(a7);let J=a7.x.toFixed(4),Q=a7.y.toFixed(4),$=a7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function DF(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(g6).join(`
`)}function VF(J){let Q=[];for(let $ in J){let K=J[$];if(K===!1)continue;Q.push("#define "+$+" "+K)}return Q.join(`
`)}function RF(J,Q){let $={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<K;Z++){let U=J.getActiveAttrib(Q,Z),H=U.name,W=1;if(U.type===J.FLOAT_MAT2)W=2;if(U.type===J.FLOAT_MAT3)W=3;if(U.type===J.FLOAT_MAT4)W=4;$[H]={type:U.type,location:J.getAttribLocation(Q,H),locationSize:W}}return $}function g6(J){return J!==""}function pU(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function mU(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var MF=/^[ \t]*#include +<([\w\d./]+)>/gm;function YK(J){return J.replace(MF,kF)}function kF(J,Q){let $=a0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return YK($)}var LF=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uU(J){return J.replace(LF,BF)}function BF(J,Q,$,K){let Z="";for(let U=parseInt(Q);U<parseInt($);U++)Z+=K.replace(/\[\s*i\s*\]/g,"[ "+U+" ]").replace(/UNROLLED_LOOP_INDEX/g,U);return Z}function dU(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var IF={[I6]:"SHADOWMAP_TYPE_PCF",[r8]:"SHADOWMAP_TYPE_VSM"};function AF(J){return IF[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zF={[e8]:"ENVMAP_MODE_REFRACTION"};function _F(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return zF[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var PF={[sZ]:"ENVMAP_BLENDING_MULTIPLY",[iZ]:"ENVMAP_BLENDING_MIX",[oZ]:"ENVMAP_BLENDING_ADD"};function CF(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return PF[J.combine]||"ENVMAP_BLENDING_NONE"}function TF(J,Q,$,K){let Z=J.getContext(),U=$.defines,H=$.vertexShader,W=$.fragmentShader,X=AF($),q=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=_F($),Y=CF($),F=DF($),N=VF(U),V=Z.createProgram(),k,O,E=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(k=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N].filter(g6).join(`
`),k.length>0)k+=`
`;if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N].filter(g6).join(`
`),O.length>0)O+=`
`}else k=[dU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(g6).join(`
`),O=[dU($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,N,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+q:"",$.envMap?"#define "+G:"",$.envMap?"#define "+Y:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==z9?"#define TONE_MAPPING":"",$.toneMapping!==z9?a0.tonemapping_pars_fragment:"",$.toneMapping!==z9?EF("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",a0.colorspace_pars_fragment,GF("linearToOutputTexel",$.outputColorSpace),OF(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(g6).join(`
`);if(H=YK(H),H=pU(H,$),H=mU(H,$),W=YK(W),W=pU(W,$),W=mU(W,$),H=uU(H),W=uU(W),$.isRawShaderMaterial!==!0)E=`#version 300 es
`,k=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+k,O=["#define varying in",$.glslVersion===S$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===S$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+O;let M=E+k+H,L=E+O+W,B=bU(Z,Z.VERTEX_SHADER,M),z=bU(Z,Z.FRAGMENT_SHADER,L);if(Z.attachShader(V,B),Z.attachShader(V,z),$.index0AttributeName!==void 0)Z.bindAttribLocation(V,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(V,0,"position");Z.linkProgram(V);function _(v){if(J.debug.checkShaderErrors){let S=Z.getProgramInfoLog(V)||"",w=Z.getShaderInfoLog(B)||"",x=Z.getShaderInfoLog(z)||"",T=S.trim(),d=w.trim(),a=x.trim(),b=!0,K0=!0;if(Z.getProgramParameter(V,Z.LINK_STATUS)===!1)if(b=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,V,B,z);else{let g=gU(Z,B,"vertex"),n=gU(Z,z,"fragment");p0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(V,Z.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+T+`
`+g+`
`+n)}else if(T!=="")x0("WebGLProgram: Program Info Log:",T);else if(d===""||a==="")K0=!1;if(K0)v.diagnostics={runnable:b,programLog:T,vertexShader:{log:d,prefix:k},fragmentShader:{log:a,prefix:O}}}Z.deleteShader(B),Z.deleteShader(z),D=new p6(Z,V),R=RF(Z,V)}let D;this.getUniforms=function(){if(D===void 0)_(this);return D};let R;this.getAttributes=function(){if(R===void 0)_(this);return R};let P=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(P===!1)P=Z.getProgramParameter(V,XF);return P},this.destroy=function(){K.releaseStatesOfProgram(this),Z.deleteProgram(V),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=qF++,this.cacheKey=Q,this.usedTimes=1,this.program=V,this.vertexShader=B,this.fragmentShader=z,this}var SF=0;class WH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has($)===!1)K.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new XH(J),Q.set(J,$);return $}}class XH{constructor(J){this.id=SF++,this.code=J,this.usedTimes=0}}function wF(J){return J===k8||J===_7||J===P7}function jF(J,Q,$,K,Z,U){let H=new S6,W=new WH,X=new Set,q=[],G=new Map,Y=K.logarithmicDepthBuffer,F={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function N(D){if(X.add(D),D===0)return"uv";return`uv${D}`}function V(D,R,P,v,S,w){let x=v.fog,T=S.geometry,d=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?v.environment:null,a=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,b=Q.get(D.envMap||d,a),K0=F[D.type],g=K.precision;if(D.precision!==null){if(g=K.getMaxPrecision(D.precision),g!==D.precision)x0("WebGLProgram.getParameters:",D.precision,"not supported, using",g,"instead.")}let n=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,o=n!==void 0?n.length:0,U0=0;if(T.morphAttributes.position!==void 0)U0=1;if(T.morphAttributes.normal!==void 0)U0=2;if(T.morphAttributes.color!==void 0)U0=3;let c,s,Q0,H0;if(K0){let L0=T9[K0];c=L0.vertexShader,s=L0.fragmentShader}else{c=D.vertexShader,s=D.fragmentShader;let L0=W.getVertexShaderStage(D),EJ=W.getFragmentShaderStage(D);W.update(D,L0,EJ),Q0=L0.id,H0=EJ.id}let G0=J.getRenderTarget(),F0=J.state.buffers.depth.getReversed(),b0=S.isInstancedMesh===!0,y0=S.isBatchedMesh===!0,S0=!!D.map,l0=!!D.matcap,g0=!!b,i0=g0&&b.isPMREMTexture===!0,r0=!!D.aoMap,HJ=!!D.lightMap,FJ=!!D.bumpMap&&D.wireframe===!1,o0=!!D.normalMap,GJ=!!D.displacementMap,MJ=!!D.emissiveMap,_J=!!D.metalnessMap,CJ=!!D.roughnessMap,h=D.anisotropy>0,PJ=D.clearcoat>0,t0=D.diffuseRoughness>0,wJ=D.dispersion>0,R0=D.retroreflectivity>0,NJ=D.iridescence>0,f0=D.sheen>0,m0=D.transmission>0,TJ=h&&!!D.anisotropyMap,C=PJ&&!!D.clearcoatMap,I=PJ&&!!D.clearcoatNormalMap,p=PJ&&!!D.clearcoatRoughnessMap,Z0=t0&&!!D.diffuseRoughnessMap,$0=NJ&&!!D.iridescenceMap,X0=NJ&&!!D.iridescenceThicknessMap,N0=f0&&!!D.sheenColorMap,r=f0&&!!D.sheenRoughnessMap,J0=!!D.specularMap,E0=!!D.specularColorMap,j=!!D.specularIntensityMap,e=m0&&!!D.transmissionMap,t=m0&&!!D.thicknessMap,W0=!!D.gradientMap,q0=!!D.alphaMap,V0=D.alphaTest>0,v0=!!D.alphaHash,w0=!!D.extensions,k0=z9;if(D.toneMapped){if(G0===null||G0.isXRRenderTarget===!0)k0=J.toneMapping}let h0=i0?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,s0={shaderID:K0,shaderType:D.type,shaderName:D.name,vertexShader:c,fragmentShader:s,defines:D.defines,customVertexShaderID:Q0,customFragmentShaderID:H0,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:g,batching:y0,batchingColor:y0&&S._colorsTexture!==null,instancing:b0,instancingColor:b0&&S.instanceColor!==null,instancingMorph:b0&&S.morphTexture!==null,outputColorSpace:G0===null?J.outputColorSpace:G0.isXRRenderTarget===!0?G0.texture.colorSpace:KJ.workingColorSpace,alphaToCoverage:!!D.alphaToCoverage,map:S0,matcap:l0,envMap:g0,envMapMode:g0&&b.mapping,envMapPMREM:i0,envMapMaxLod:i0?h0.length-1:null,envMapSize:i0?h0[0].width:null,aoMap:r0,lightMap:HJ,bumpMap:FJ,normalMap:o0,displacementMap:GJ,emissiveMap:MJ,normalMapObjectSpace:o0&&D.normalMapType===UU,normalMapTangentSpace:o0&&D.normalMapType===A$,packedNormalMap:o0&&D.normalMapType===A$&&wF(D.normalMap.format),metalnessMap:_J,roughnessMap:CJ,anisotropy:h,anisotropyMap:TJ,clearcoat:PJ,clearcoatMap:C,clearcoatNormalMap:I,clearcoatRoughnessMap:p,diffuseRoughness:t0,diffuseRoughnessMap:Z0,dispersion:wJ,retroreflection:R0,iridescence:NJ,iridescenceMap:$0,iridescenceThicknessMap:X0,sheen:f0,sheenColorMap:N0,sheenRoughnessMap:r,specularMap:J0,specularColorMap:E0,specularIntensityMap:j,transmission:m0,transmissionMap:e,thicknessMap:t,gradientMap:W0,opaque:D.transparent===!1&&D.blending===V8&&D.alphaToCoverage===!1,alphaMap:q0,alphaTest:V0,alphaHash:v0,combine:D.combine,mapUv:S0&&N(D.map.channel),aoMapUv:r0&&N(D.aoMap.channel),lightMapUv:HJ&&N(D.lightMap.channel),bumpMapUv:FJ&&N(D.bumpMap.channel),normalMapUv:o0&&N(D.normalMap.channel),displacementMapUv:GJ&&N(D.displacementMap.channel),emissiveMapUv:MJ&&N(D.emissiveMap.channel),metalnessMapUv:_J&&N(D.metalnessMap.channel),roughnessMapUv:CJ&&N(D.roughnessMap.channel),anisotropyMapUv:TJ&&N(D.anisotropyMap.channel),clearcoatMapUv:C&&N(D.clearcoatMap.channel),clearcoatNormalMapUv:I&&N(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:p&&N(D.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z0&&N(D.diffuseRoughnessMap.channel),iridescenceMapUv:$0&&N(D.iridescenceMap.channel),iridescenceThicknessMapUv:X0&&N(D.iridescenceThicknessMap.channel),sheenColorMapUv:N0&&N(D.sheenColorMap.channel),sheenRoughnessMapUv:r&&N(D.sheenRoughnessMap.channel),specularMapUv:J0&&N(D.specularMap.channel),specularColorMapUv:E0&&N(D.specularColorMap.channel),specularIntensityMapUv:j&&N(D.specularIntensityMap.channel),transmissionMapUv:e&&N(D.transmissionMap.channel),thicknessMapUv:t&&N(D.thicknessMap.channel),alphaMapUv:q0&&N(D.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(o0||h),vertexNormals:!!T.attributes.normal,vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!T.attributes.uv&&(S0||q0),fog:!!x,useFog:D.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:D.wireframe===!1&&(D.flatShading===!0||T.attributes.normal===void 0&&o0===!1&&(D.isMeshLambertMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isMeshPhysicalMaterial)),sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:Y,reversedDepthBuffer:F0,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:o,morphTextureStride:U0,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:w.filter((L0)=>L0.texture!==null).length,numClippingPlanes:U.numPlanes,numClipIntersection:U.numIntersection,dithering:D.dithering,shadowMapEnabled:J.shadowMap.enabled&&P.length>0,shadowMapType:J.shadowMap.type,toneMapping:k0,decodeVideoTexture:S0&&D.map.isVideoTexture===!0&&KJ.getTransfer(D.map.colorSpace)===DJ,decodeVideoTextureEmissive:MJ&&D.emissiveMap.isVideoTexture===!0&&KJ.getTransfer(D.emissiveMap.colorSpace)===DJ,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===SJ,flipSided:D.side===sJ,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:w0&&D.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(w0&&D.extensions.multiDraw===!0||y0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return s0.vertexUv1s=X.has(1),s0.vertexUv2s=X.has(2),s0.vertexUv3s=X.has(3),X.clear(),s0}function k(D){let R=[];if(D.shaderID)R.push(D.shaderID);else R.push(D.customVertexShaderID),R.push(D.customFragmentShaderID);if(D.defines!==void 0)for(let P in D.defines)R.push(P),R.push(D.defines[P]);if(D.isRawShaderMaterial===!1)O(R,D),E(R,D),R.push(J.outputColorSpace);return R.push(D.customProgramCacheKey),R.join()}function O(D,R){D.push(R.precision),D.push(R.outputColorSpace),D.push(R.envMapMode),D.push(R.envMapPMREM),D.push(R.envMapMaxLod),D.push(R.envMapSize),D.push(R.mapUv),D.push(R.alphaMapUv),D.push(R.lightMapUv),D.push(R.aoMapUv),D.push(R.bumpMapUv),D.push(R.normalMapUv),D.push(R.displacementMapUv),D.push(R.emissiveMapUv),D.push(R.metalnessMapUv),D.push(R.roughnessMapUv),D.push(R.anisotropyMapUv),D.push(R.clearcoatMapUv),D.push(R.clearcoatNormalMapUv),D.push(R.clearcoatRoughnessMapUv),D.push(R.diffuseRoughnessMapUv),D.push(R.iridescenceMapUv),D.push(R.iridescenceThicknessMapUv),D.push(R.sheenColorMapUv),D.push(R.sheenRoughnessMapUv),D.push(R.specularMapUv),D.push(R.specularColorMapUv),D.push(R.specularIntensityMapUv),D.push(R.transmissionMapUv),D.push(R.thicknessMapUv),D.push(R.combine),D.push(R.fogExp2),D.push(R.sizeAttenuation),D.push(R.morphTargetsCount),D.push(R.numSunLights),D.push(R.numDirLights),D.push(R.numPointLights),D.push(R.numSpotLights),D.push(R.numSpotLightMaps),D.push(R.numHemiLights),D.push(R.numRectAreaLights),D.push(R.numSunLightShadows),D.push(R.numDirLightShadows),D.push(R.numPointLightShadows),D.push(R.numSpotLightShadows),D.push(R.numSpotLightShadowsWithMaps),D.push(R.numLightProbes),D.push(R.numLightProbeGrids),D.push(R.shadowMapType),D.push(R.toneMapping),D.push(R.numClippingPlanes),D.push(R.numClipIntersection),D.push(R.depthPacking)}function E(D,R){if(H.disableAll(),R.instancing)H.enable(0);if(R.instancingColor)H.enable(1);if(R.instancingMorph)H.enable(2);if(R.matcap)H.enable(3);if(R.envMap)H.enable(4);if(R.normalMapObjectSpace)H.enable(5);if(R.normalMapTangentSpace)H.enable(6);if(R.clearcoat)H.enable(7);if(R.iridescence)H.enable(8);if(R.alphaTest)H.enable(9);if(R.vertexColors)H.enable(10);if(R.vertexAlphas)H.enable(11);if(R.vertexUv1s)H.enable(12);if(R.vertexUv2s)H.enable(13);if(R.vertexUv3s)H.enable(14);if(R.vertexTangents)H.enable(15);if(R.anisotropy)H.enable(16);if(R.alphaHash)H.enable(17);if(R.batching)H.enable(18);if(R.dispersion)H.enable(19);if(R.retroreflection)H.enable(24);if(R.diffuseRoughness)H.enable(25);if(R.batchingColor)H.enable(20);if(R.gradientMap)H.enable(21);if(R.packedNormalMap)H.enable(22);if(R.vertexNormals)H.enable(23);if(D.push(H.mask),H.disableAll(),R.fog)H.enable(0);if(R.useFog)H.enable(1);if(R.flatShading)H.enable(2);if(R.logarithmicDepthBuffer)H.enable(3);if(R.reversedDepthBuffer)H.enable(4);if(R.skinning)H.enable(5);if(R.morphTargets)H.enable(6);if(R.morphNormals)H.enable(7);if(R.morphColors)H.enable(8);if(R.premultipliedAlpha)H.enable(9);if(R.shadowMapEnabled)H.enable(10);if(R.doubleSided)H.enable(11);if(R.flipSided)H.enable(12);if(R.useDepthPacking)H.enable(13);if(R.dithering)H.enable(14);if(R.transmission)H.enable(15);if(R.sheen)H.enable(16);if(R.opaque)H.enable(17);if(R.pointsUvs)H.enable(18);if(R.decodeVideoTexture)H.enable(19);if(R.decodeVideoTextureEmissive)H.enable(20);if(R.alphaToCoverage)H.enable(21);if(R.numLightProbeGrids>0)H.enable(22);if(R.hasPositionAttribute)H.enable(23);D.push(H.mask)}function M(D){let R=F[D.type],P;if(R){let v=T9[R];P=kU.clone(v.uniforms)}else P=D.uniforms;return P}function L(D,R){let P=G.get(R);if(P!==void 0)++P.usedTimes;else P=new TF(J,R,D,Z),q.push(P),G.set(R,P);return P}function B(D){if(--D.usedTimes===0){let R=q.indexOf(D);q[R]=q[q.length-1],q.pop(),G.delete(D.cacheKey),D.destroy()}}function z(D){W.remove(D)}function _(){W.dispose()}return{getParameters:V,getProgramCacheKey:k,getUniforms:M,acquireProgram:L,releaseProgram:B,releaseShaderCache:z,programs:q,dispose:_}}function vF(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let W=J.get(H);if(W===void 0)W={},J.set(H,W);return W}function K(H){J.delete(H)}function Z(H,W,X){J.get(H)[W]=X}function U(){J=new WeakMap}return{has:Q,get:$,remove:K,update:Z,dispose:U}}function yF(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function lU(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function cU(){let J=[],Q=0,$=[],K=[],Z=[];function U(){Q=0,$.length=0,K.length=0,Z.length=0}function H(F){let N=0;if(F.isInstancedMesh)N+=2;if(F.isSkinnedMesh)N+=1;return N}function W(F,N,V,k,O,E){let M=J[Q];if(M===void 0)M={id:F.id,object:F,geometry:N,material:V,materialVariant:H(F),groupOrder:k,renderOrder:F.renderOrder,z:O,group:E},J[Q]=M;else M.id=F.id,M.object=F,M.geometry=N,M.material=V,M.materialVariant=H(F),M.groupOrder=k,M.renderOrder=F.renderOrder,M.z=O,M.group=E;return Q++,M}function X(F,N,V,k,O,E,M){if(M.reversedDepth===!0)O=-O;let L=W(F,N,V,k,O,E);if(V.transmission>0)K.push(L);else if(V.transparent===!0)Z.push(L);else $.push(L)}function q(F,N,V,k,O,E){let M=W(F,N,V,k,O,E);if(V.transmission>0)K.unshift(M);else if(V.transparent===!0)Z.unshift(M);else $.unshift(M)}function G(F,N){if($.length>1)$.sort(F||yF);if(K.length>1)K.sort(N||lU);if(Z.length>1)Z.sort(N||lU)}function Y(){for(let F=Q,N=J.length;F<N;F++){let V=J[F];if(V.id===null)break;V.id=null,V.object=null,V.geometry=null,V.material=null,V.group=null}}return{opaque:$,transmissive:K,transparent:Z,init:U,push:X,unshift:q,finish:Y,sort:G}}function fF(){let J=new WeakMap;function Q(K,Z){let U=J.get(K),H;if(U===void 0)H=new cU,J.set(K,[H]);else if(Z>=U.length)H=new cU,U.push(H);else H=U[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function hF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new y,color:new I0};break;case"SpotLight":$={position:new y,direction:new y,color:new I0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new y,color:new I0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new y,skyColor:new I0,groundColor:new I0};break;case"RectAreaLight":$={color:new I0,position:new y,halfWidth:new y,halfHeight:new y};break}return J[Q.id]=$,$}}}function bF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new A0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var xF=0;function gF(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function pF(J){let Q=new hF,$=bF(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)K.probe.push(new y);let Z=new y,U=new qJ,H=new qJ;function W(q){let G=0,Y=0,F=0;for(let w=0;w<9;w++)K.probe[w].set(0,0,0);let N=0,V=0,k=0,O=0,E=0,M=0,L=0,B=0,z=0,_=0,D=0,R=0,P=0,v=0;q.sort(gF);for(let w=0,x=q.length;w<x;w++){let T=q[w],d=T.color,a=T.intensity,b=T.distance,K0=null;if(T.shadow&&T.shadow.map)if(T.shadow.map.texture.format===k8)K0=T.shadow.map.texture;else K0=T.shadow.map.depthTexture||T.shadow.map.texture;if(T.isAmbientLight)G+=d.r*a,Y+=d.g*a,F+=d.b*a;else if(T.isLightProbe){for(let g=0;g<9;g++)K.probe[g].addScaledVector(T.sh.coefficients[g],a);v++}else if(T.isSunLight){let g=Q.get(T);if(g.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let n=T.shadow,o=$.get(T);o.shadowIntensity=n.intensity,o.shadowBias=n.bias,o.shadowNormalBias=n.normalBias,o.shadowRadius=n.radius,o.shadowMapSize.copy(n.mapSize).multiply(n.getFrameExtents()),K.sunShadow[V]=o,K.sunShadowMap[V]=K0;let U0=n.getViewportCount();for(let c=0;c<U0;c++)K.sunShadowMatrix[k+c]=n.getMatrix(c),K.sunShadowCascade[k+c]=n._cascadeData[c];k+=U0,V++}K.sun[N]=g,N++}else if(T.isDirectionalLight){let g=Q.get(T);if(g.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let n=T.shadow,o=$.get(T);o.shadowIntensity=n.intensity,o.shadowBias=n.bias,o.shadowNormalBias=n.normalBias,o.shadowRadius=n.radius,o.shadowMapSize=n.mapSize,K.directionalShadow[O]=o,K.directionalShadowMap[O]=K0,K.directionalShadowMatrix[O]=T.shadow.matrix,z++}K.directional[O]=g,O++}else if(T.isSpotLight){let g=Q.get(T);g.position.setFromMatrixPosition(T.matrixWorld),g.color.copy(d).multiplyScalar(a),g.distance=b,g.coneCos=Math.cos(T.angle),g.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),g.decay=T.decay,K.spot[M]=g;let n=T.shadow;if(T.map){if(K.spotLightMap[R]=T.map,R++,n.updateMatrices(T),T.castShadow)P++}if(K.spotLightMatrix[M]=n.matrix,T.castShadow){let o=$.get(T);o.shadowIntensity=n.intensity,o.shadowBias=n.bias,o.shadowNormalBias=n.normalBias,o.shadowRadius=n.radius,o.shadowMapSize=n.mapSize,K.spotShadow[M]=o,K.spotShadowMap[M]=K0,D++}M++}else if(T.isRectAreaLight){let g=Q.get(T);g.color.copy(d).multiplyScalar(a),g.halfWidth.set(T.width*0.5,0,0),g.halfHeight.set(0,T.height*0.5,0),K.rectArea[L]=g,L++}else if(T.isPointLight){let g=Q.get(T);if(g.color.copy(T.color).multiplyScalar(T.intensity),g.distance=T.distance,g.decay=T.decay,T.castShadow){let n=T.shadow,o=$.get(T);o.shadowIntensity=n.intensity,o.shadowBias=n.bias,o.shadowNormalBias=n.normalBias,o.shadowRadius=n.radius,o.shadowMapSize=n.mapSize,o.shadowCameraNear=n.camera.near,o.shadowCameraFar=n.camera.far,K.pointShadow[E]=o,K.pointShadowMap[E]=K0,K.pointShadowMatrix[E]=T.shadow.matrix,_++}K.point[E]=g,E++}else if(T.isHemisphereLight){let g=Q.get(T);g.skyColor.copy(T.color).multiplyScalar(a),g.groundColor.copy(T.groundColor).multiplyScalar(a),K.hemi[B]=g,B++}}if(L>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=M0.LTC_FLOAT_1,K.rectAreaLTC2=M0.LTC_FLOAT_2;else K.rectAreaLTC1=M0.LTC_HALF_1,K.rectAreaLTC2=M0.LTC_HALF_2;K.ambient[0]=G,K.ambient[1]=Y,K.ambient[2]=F;let S=K.hash;if(S.sunLength!==N||S.directionalLength!==O||S.pointLength!==E||S.spotLength!==M||S.rectAreaLength!==L||S.hemiLength!==B||S.numSunShadows!==V||S.numDirectionalShadows!==z||S.numPointShadows!==_||S.numSpotShadows!==D||S.numSpotMaps!==R||S.numLightProbes!==v)K.sun.length=N,K.directional.length=O,K.spot.length=M,K.rectArea.length=L,K.point.length=E,K.hemi.length=B,K.sunShadow.length=V,K.sunShadowMap.length=V,K.sunShadowMatrix.length=k,K.sunShadowCascade.length=k,K.directionalShadow.length=z,K.directionalShadowMap.length=z,K.directionalShadowMatrix.length=z,K.pointShadow.length=_,K.pointShadowMap.length=_,K.pointShadowMatrix.length=_,K.spotShadow.length=D,K.spotShadowMap.length=D,K.spotLightMatrix.length=D+R-P,K.spotLightMap.length=R,K.numSpotLightShadowsWithMaps=P,K.numLightProbes=v,S.sunLength=N,S.directionalLength=O,S.pointLength=E,S.spotLength=M,S.rectAreaLength=L,S.hemiLength=B,S.numSunShadows=V,S.numDirectionalShadows=z,S.numPointShadows=_,S.numSpotShadows=D,S.numSpotMaps=R,S.numLightProbes=v,K.version=xF++}function X(q,G){let Y=0,F=0,N=0,V=0,k=0,O=0,E=G.matrixWorldInverse;for(let M=0,L=q.length;M<L;M++){let B=q[M];if(B.isSunLight){let z=K.sun[Y];z.direction.setFromMatrixPosition(B.matrixWorld),z.direction.transformDirection(E),Y++}else if(B.isDirectionalLight){let z=K.directional[F];z.direction.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(B.target.matrixWorld),z.direction.sub(Z),z.direction.transformDirection(E),F++}else if(B.isSpotLight){let z=K.spot[V];z.position.setFromMatrixPosition(B.matrixWorld),z.position.applyMatrix4(E),z.direction.setFromMatrixPosition(B.matrixWorld),Z.setFromMatrixPosition(B.target.matrixWorld),z.direction.sub(Z),z.direction.transformDirection(E),V++}else if(B.isRectAreaLight){let z=K.rectArea[k];z.position.setFromMatrixPosition(B.matrixWorld),z.position.applyMatrix4(E),H.identity(),U.copy(B.matrixWorld),U.premultiply(E),H.extractRotation(U),z.halfWidth.set(B.width*0.5,0,0),z.halfHeight.set(0,B.height*0.5,0),z.halfWidth.applyMatrix4(H),z.halfHeight.applyMatrix4(H),k++}else if(B.isPointLight){let z=K.point[N];z.position.setFromMatrixPosition(B.matrixWorld),z.position.applyMatrix4(E),N++}else if(B.isHemisphereLight){let z=K.hemi[O];z.direction.setFromMatrixPosition(B.matrixWorld),z.direction.transformDirection(E),O++}}}return{setup:W,setupView:X,state:K}}function nU(J){let Q=new pF(J),$=[],K=[],Z=[];function U(Y){G.camera=Y,$.length=0,K.length=0,Z.length=0}function H(Y){if(Y.isLightProbeGrid)Z.push(Y);else $.push(Y)}function W(Y){K.push(Y)}function X(){Q.setup($),Z.sort((Y,F)=>Y.priority-F.priority||Y.id-F.id)}function q(Y){Q.setupView($,Y)}let G={lightsArray:$,shadowsArray:K,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:U,state:G,setupLights:X,setupLightsView:q,pushLight:H,pushShadow:W}}function mF(J){let Q=new WeakMap;function $(Z,U=0){let H=Q.get(Z),W;if(H===void 0)W=new nU(J),Q.set(Z,[W]);else if(U>=H.length)W=new nU(J),H.push(W);else W=H[U];return W}function K(){Q=new WeakMap}return{get:$,dispose:K}}var uF=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dF=`uniform sampler2D shadow_pass;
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
}`,lF=[new y(1,0,0),new y(-1,0,0),new y(0,1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1)],cF=[new y(0,-1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1),new y(0,-1,0),new y(0,-1,0)],sU=new qJ,x6=new y,FK=new y;function nF(J,Q,$){let K=new O8,Z=new A0,U=new A0,H=new AJ,W=new s$,X=new i$,q={},G=$.maxTextureSize,Y={[J8]:sJ,[sJ]:J8,[SJ]:SJ},F=new W9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new A0},radius:{value:4}},vertexShader:uF,fragmentShader:dF}),N=F.clone();N.defines.HORIZONTAL_PASS=1;let V=new zJ;V.setAttribute("position",new Q9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let k=new m(V,F),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=I6;let E=this.type;this.render=function(_,D,R){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(_.length===0)return;if(this.type===R7)x0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=I6;let P=J.getRenderTarget(),v=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),w=J.state;if(w.setBlending(D8),w.buffers.depth.getReversed()===!0)w.buffers.color.setClear(0,0,0,0);else w.buffers.color.setClear(1,1,1,1);w.buffers.depth.setTest(!0),w.setScissorTest(!1);let x=E!==this.type;if(x)D.traverse(function(T){if(T.material)if(Array.isArray(T.material))T.material.forEach((d)=>d.needsUpdate=!0);else T.material.needsUpdate=!0});for(let T=0,d=_.length;T<d;T++){let a=_[T],b=a.shadow;if(b===void 0){x0("WebGLShadowMap:",a,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;Z.copy(b.mapSize);let K0=b.getFrameExtents();if(Z.multiply(K0),U.copy(b.mapSize),Z.x>G||Z.y>G){if(Z.x>G)U.x=Math.floor(G/K0.x),Z.x=U.x*K0.x,b.mapSize.x=U.x;if(Z.y>G)U.y=Math.floor(G/K0.y),Z.y=U.y*K0.y,b.mapSize.y=U.y}let g=J.state.buffers.depth.getReversed();if(b.camera._reversedDepth=g,b.map===null||x===!0){if(b.map!==null){if(b.map.depthTexture!==null)b.map.depthTexture.dispose(),b.map.depthTexture=null;b.map.dispose()}if(this.type===r8){if(a.isPointLight){x0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new N9(Z.x,Z.y,{format:k8,type:_9,minFilter:G9,magFilter:G9,generateMipmaps:!1}),b.map.texture.name=a.name+".shadowMap",b.map.depthTexture=new U8(Z.x,Z.y,p9),b.map.depthTexture.name=a.name+".shadowMapDepth",b.map.depthTexture.format=J6,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=BJ,b.map.depthTexture.magFilter=BJ}else{if(a.isPointLight)b.map=new t7(Z.x),b.map.depthTexture=new b7(Z.x,$8);else b.map=new N9(Z.x,Z.y),b.map.depthTexture=new U8(Z.x,Z.y,$8);if(b.map.depthTexture.name=a.name+".shadowMap",b.map.depthTexture.format=J6,this.type===I6)b.map.depthTexture.compareFunction=g?C$:P$,b.map.depthTexture.minFilter=G9,b.map.depthTexture.magFilter=G9;else b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=BJ,b.map.depthTexture.magFilter=BJ}b.camera.updateProjectionMatrix()}if(b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==Z.x||b.map.height!==Z.y))b.map.setSize(Z.x,Z.y);let n=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();if(a.isPointLight!==!0)b.updateMatrices(a,R);let o=(b.camera.layers.mask&4294967294)!==0?b.camera.layers:R.layers;for(let U0=0;U0<n;U0++){let c=b.getCamera(U0);if(a.isPointLight){let{camera:s,matrix:Q0}=b,H0=a.distance||s.far;if(H0!==s.far)s.far=H0,s.updateProjectionMatrix();x6.setFromMatrixPosition(a.matrixWorld),s.position.copy(x6),FK.copy(s.position),FK.add(lF[U0]),s.up.copy(cF[U0]),s.lookAt(FK),s.updateMatrixWorld(),Q0.makeTranslation(-x6.x,-x6.y,-x6.z),sU.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),b._frustum.setFromProjectionMatrix(sU,s.coordinateSystem,s.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)J.setRenderTarget(b.map,U0),J.clear();else{if(U0===0)J.setRenderTarget(b.map),J.clear();let s=b.getViewport(U0);H.set(U.x*s.x,U.y*s.y,U.x*s.z,U.y*s.w),w.viewport(H)}K=b.getFrustum(U0),B(D,R,c,a,o,this.type)}if(b.isPointLightShadow!==!0&&this.type===r8)M(b,R);b.needsUpdate=!1}E=this.type,O.needsUpdate=!1,J.setRenderTarget(P,v,S)};function M(_,D){let R=Q.update(k);if(F.defines.VSM_SAMPLES!==_.blurSamples)F.defines.VSM_SAMPLES=_.blurSamples,N.defines.VSM_SAMPLES=_.blurSamples,F.needsUpdate=!0,N.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new N9(Z.x,Z.y,{format:k8,type:_9});else if(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)_.mapPass.setSize(_.map.width,_.map.height);F.uniforms.shadow_pass.value=_.map.depthTexture,F.uniforms.resolution.value.set(_.map.width,_.map.height),F.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(D,null,R,F,k,null),N.uniforms.shadow_pass.value=_.mapPass.texture,N.uniforms.resolution.value.set(_.map.width,_.map.height),N.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(D,null,R,N,k,null)}function L(_,D,R,P){let v=null,S=R.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(S!==void 0)v=S;else if(v=R.isPointLight===!0?X:W,J.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let w=v.uuid,x=D.uuid,T=q[w];if(T===void 0)T={},q[w]=T;let d=T[x];if(d===void 0)d=v.clone(),T[x]=d,D.addEventListener("dispose",z);v=d}if(v.visible=D.visible,v.wireframe=D.wireframe,P===r8)v.side=D.shadowSide!==null?D.shadowSide:D.side;else v.side=D.shadowSide!==null?D.shadowSide:Y[D.side];if(v.alphaMap=D.alphaMap,v.alphaTest=D.alphaToCoverage===!0?0.5:D.alphaTest,v.map=D.map,v.clipShadows=D.clipShadows,v.clippingPlanes=D.clippingPlanes,v.clipIntersection=D.clipIntersection,v.displacementMap=D.displacementMap,v.displacementScale=D.displacementScale,v.displacementBias=D.displacementBias,v.wireframeLinewidth=D.wireframeLinewidth,v.linewidth=D.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let w=J.properties.get(v);w.light=R}return v}function B(_,D,R,P,v,S){if(_.visible===!1)return;if(_.layers.test(v)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&S===r8)&&(!_.frustumCulled||_.intersectsFrustum(K))){_.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,_.matrixWorld);let T=Q.update(_),d=_.material;if(Array.isArray(d)){let a=T.groups;for(let b=0,K0=a.length;b<K0;b++){let g=a[b],n=d[g.materialIndex];if(n&&n.visible){let o=L(_,n,P,S);_.onBeforeShadow(J,_,D,R,T,o,g),J.renderBufferDirect(R,null,T,o,_,g),_.onAfterShadow(J,_,D,R,T,o,g)}}}else if(d.visible){let a=L(_,d,P,S);_.onBeforeShadow(J,_,D,R,T,a,null),J.renderBufferDirect(R,null,T,a,_,null),_.onAfterShadow(J,_,D,R,T,a,null)}}}let x=_.children;for(let T=0,d=x.length;T<d;T++)B(x[T],D,R,P,v,S)}function z(_){_.target.removeEventListener("dispose",z);for(let R in q){let P=q[R],v=_.target.uuid;if(v in P)P[v].dispose(),delete P[v]}}}function sF(J,Q){function $(){let j=!1,e=new AJ,t=null,W0=new AJ(0,0,0,0);return{setMask:function(q0){if(t!==q0&&!j)J.colorMask(q0,q0,q0,q0),t=q0},setLocked:function(q0){j=q0},setClear:function(q0,V0,v0,w0,k0){if(k0===!0)q0*=w0,V0*=w0,v0*=w0;if(e.set(q0,V0,v0,w0),W0.equals(e)===!1)J.clearColor(q0,V0,v0,w0),W0.copy(e)},reset:function(){j=!1,t=null,W0.set(-1,0,0,0)}}}function K(){let j=!1,e=!1,t=null,W0=null,q0=null;return{setReversed:function(V0){if(e!==V0){let v0=Q.get("EXT_clip_control");if(V0)v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.ZERO_TO_ONE_EXT);else v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.NEGATIVE_ONE_TO_ONE_EXT);e=V0;let w0=q0;q0=null,this.setClear(w0)}},getReversed:function(){return e},setTest:function(V0){if(V0)F0(J.DEPTH_TEST);else b0(J.DEPTH_TEST)},setMask:function(V0){if(t!==V0&&!j)J.depthMask(V0),t=V0},setFunc:function(V0){if(e)V0=EU[V0];if(W0!==V0){switch(V0){case pZ:J.depthFunc(J.NEVER);break;case mZ:J.depthFunc(J.ALWAYS);break;case uZ:J.depthFunc(J.LESS);break;case fQ:J.depthFunc(J.LEQUAL);break;case dZ:J.depthFunc(J.EQUAL);break;case lZ:J.depthFunc(J.GEQUAL);break;case cZ:J.depthFunc(J.GREATER);break;case nZ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}W0=V0}},setLocked:function(V0){j=V0},setClear:function(V0){if(q0!==V0){if(q0=V0,e)V0=1-V0;J.clearDepth(V0)}},reset:function(){j=!1,t=null,W0=null,q0=null,e=!1}}}function Z(){let j=!1,e=null,t=null,W0=null,q0=null,V0=null,v0=null,w0=null,k0=null;return{setTest:function(h0){if(!j)if(h0)F0(J.STENCIL_TEST);else b0(J.STENCIL_TEST)},setMask:function(h0){if(e!==h0&&!j)J.stencilMask(h0),e=h0},setFunc:function(h0,s0,L0){if(t!==h0||W0!==s0||q0!==L0)J.stencilFunc(h0,s0,L0),t=h0,W0=s0,q0=L0},setOp:function(h0,s0,L0){if(V0!==h0||v0!==s0||w0!==L0)J.stencilOp(h0,s0,L0),V0=h0,v0=s0,w0=L0},setLocked:function(h0){j=h0},setClear:function(h0){if(k0!==h0)J.clearStencil(h0),k0=h0},reset:function(){j=!1,e=null,t=null,W0=null,q0=null,V0=null,v0=null,w0=null,k0=null}}}let U=new $,H=new K,W=new Z,X={},q=new WeakMap,G={},Y={},F={},N=new WeakMap,V=[],k=null,O=!1,E=null,M=null,L=null,B=null,z=null,_=null,D=null,R=new I0(0,0,0),P=0,v=!1,S=null,w=null,x=null,T=null,d=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,K0=0,g=J.getParameter(J.VERSION);if(g.indexOf("WebGL")!==-1)K0=parseFloat(/^WebGL (\d)/.exec(g)[1]),b=K0>=1;else if(g.indexOf("OpenGL ES")!==-1)K0=parseFloat(/^OpenGL ES (\d)/.exec(g)[1]),b=K0>=2;let n=null,o={},U0=J.getParameter(J.SCISSOR_BOX),c=J.getParameter(J.VIEWPORT),s=new AJ().fromArray(U0),Q0=new AJ().fromArray(c);function H0(j,e,t,W0){let q0=new Uint8Array(4),V0=J.createTexture();J.bindTexture(j,V0),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let v0=0;v0<t;v0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(e,0,J.RGBA,1,1,W0,0,J.RGBA,J.UNSIGNED_BYTE,q0);else J.texImage2D(e+v0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,q0);return V0}let G0={};G0[J.TEXTURE_2D]=H0(J.TEXTURE_2D,J.TEXTURE_2D,1),G0[J.TEXTURE_CUBE_MAP]=H0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),G0[J.TEXTURE_2D_ARRAY]=H0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),G0[J.TEXTURE_3D]=H0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),U.setClear(0,0,0,1),H.setClear(1),W.setClear(0),F0(J.DEPTH_TEST),H.setFunc(fQ),FJ(!1),o0(jQ),F0(J.CULL_FACE),r0(D8);function F0(j){if(G[j]!==!0)J.enable(j),G[j]=!0}function b0(j){if(G[j]!==!1)J.disable(j),G[j]=!1}function y0(j,e){if(F[j]!==e){if(J.bindFramebuffer(j,e),F[j]=e,j===J.DRAW_FRAMEBUFFER)F[J.FRAMEBUFFER]=e;if(j===J.FRAMEBUFFER)F[J.DRAW_FRAMEBUFFER]=e;return!0}return!1}function S0(j,e){let t=V,W0=!1;if(j){if(t=N.get(e),t===void 0)t=[],N.set(e,t);let q0=j.textures;if(t.length!==q0.length||t[0]!==J.COLOR_ATTACHMENT0){for(let V0=0,v0=q0.length;V0<v0;V0++)t[V0]=J.COLOR_ATTACHMENT0+V0;t.length=q0.length,W0=!0}}else if(t[0]!==J.BACK)t[0]=J.BACK,W0=!0;if(W0)J.drawBuffers(t)}function l0(j){if(k!==j)return J.useProgram(j),k=j,!0;return!1}let g0={[t8]:J.FUNC_ADD,[LZ]:J.FUNC_SUBTRACT,[BZ]:J.FUNC_REVERSE_SUBTRACT};g0[IZ]=J.MIN,g0[AZ]=J.MAX;let i0={[zZ]:J.ZERO,[_Z]:J.ONE,[PZ]:J.SRC_COLOR,[TZ]:J.SRC_ALPHA,[fZ]:J.SRC_ALPHA_SATURATE,[vZ]:J.DST_COLOR,[wZ]:J.DST_ALPHA,[CZ]:J.ONE_MINUS_SRC_COLOR,[SZ]:J.ONE_MINUS_SRC_ALPHA,[yZ]:J.ONE_MINUS_DST_COLOR,[jZ]:J.ONE_MINUS_DST_ALPHA,[hZ]:J.CONSTANT_COLOR,[bZ]:J.ONE_MINUS_CONSTANT_COLOR,[xZ]:J.CONSTANT_ALPHA,[gZ]:J.ONE_MINUS_CONSTANT_ALPHA};function r0(j,e,t,W0,q0,V0,v0,w0,k0,h0){if(j===D8){if(O===!0)b0(J.BLEND),O=!1;return}if(O===!1)F0(J.BLEND),O=!0;if(j!==kZ){if(j!==E||h0!==v){if(M!==t8||z!==t8)J.blendEquation(J.FUNC_ADD),M=t8,z=t8;if(h0)switch(j){case V8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case iJ:J.blendFunc(J.ONE,J.ONE);break;case vQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case yQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:p0("WebGLState: Invalid blending: ",j);break}else switch(j){case V8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case iJ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case vQ:p0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yQ:p0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:p0("WebGLState: Invalid blending: ",j);break}L=null,B=null,_=null,D=null,R.set(0,0,0),P=0,E=j,v=h0}return}if(q0=q0||e,V0=V0||t,v0=v0||W0,e!==M||q0!==z)J.blendEquationSeparate(g0[e],g0[q0]),M=e,z=q0;if(t!==L||W0!==B||V0!==_||v0!==D)J.blendFuncSeparate(i0[t],i0[W0],i0[V0],i0[v0]),L=t,B=W0,_=V0,D=v0;if(w0.equals(R)===!1||k0!==P)J.blendColor(w0.r,w0.g,w0.b,k0),R.copy(w0),P=k0;E=j,v=!1}function HJ(j,e){j.side===SJ?b0(J.CULL_FACE):F0(J.CULL_FACE);let t=j.side===sJ;if(e)t=!t;FJ(t),j.blending===V8&&j.transparent===!1?r0(D8):r0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),H.setFunc(j.depthFunc),H.setTest(j.depthTest),H.setMask(j.depthWrite),U.setMask(j.colorWrite);let W0=j.stencilWrite;if(W.setTest(W0),W0)W.setMask(j.stencilWriteMask),W.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),W.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);MJ(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?F0(J.SAMPLE_ALPHA_TO_COVERAGE):b0(J.SAMPLE_ALPHA_TO_COVERAGE)}function FJ(j){if(S!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);S=j}}function o0(j){if(j!==RZ){if(F0(J.CULL_FACE),j!==w)if(j===jQ)J.cullFace(J.BACK);else if(j===MZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else b0(J.CULL_FACE);w=j}function GJ(j){if(j!==x){if(b)J.lineWidth(j);x=j}}function MJ(j,e,t){if(j){if(F0(J.POLYGON_OFFSET_FILL),T!==e||d!==t){if(T=e,d=t,H.getReversed())e=-e,t=-t;J.polygonOffset(e,t)}}else b0(J.POLYGON_OFFSET_FILL)}function _J(j){if(j)F0(J.SCISSOR_TEST);else b0(J.SCISSOR_TEST)}function CJ(j){if(j===void 0)j=J.TEXTURE0+a-1;if(n!==j)J.activeTexture(j),n=j}function h(j,e,t){if(t===void 0)if(n===null)t=J.TEXTURE0+a-1;else t=n;let W0=o[t];if(W0===void 0)W0={type:void 0,texture:void 0},o[t]=W0;if(W0.type!==j||W0.texture!==e){if(n!==t)J.activeTexture(t),n=t;J.bindTexture(j,e||G0[j]),W0.type=j,W0.texture=e}}function PJ(){let j=o[n];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function t0(){try{J.compressedTexImage2D(...arguments)}catch(j){p0("WebGLState:",j)}}function wJ(){try{J.compressedTexImage3D(...arguments)}catch(j){p0("WebGLState:",j)}}function R0(){try{J.texSubImage2D(...arguments)}catch(j){p0("WebGLState:",j)}}function NJ(){try{J.texSubImage3D(...arguments)}catch(j){p0("WebGLState:",j)}}function f0(){try{J.compressedTexSubImage2D(...arguments)}catch(j){p0("WebGLState:",j)}}function m0(){try{J.compressedTexSubImage3D(...arguments)}catch(j){p0("WebGLState:",j)}}function TJ(){try{J.texStorage2D(...arguments)}catch(j){p0("WebGLState:",j)}}function C(){try{J.texStorage3D(...arguments)}catch(j){p0("WebGLState:",j)}}function I(){try{J.texImage2D(...arguments)}catch(j){p0("WebGLState:",j)}}function p(){try{J.texImage3D(...arguments)}catch(j){p0("WebGLState:",j)}}function Z0(j){if(Y[j]!==void 0)return Y[j];else return J.getParameter(j)}function $0(j,e){if(Y[j]!==e)J.pixelStorei(j,e),Y[j]=e}function X0(j){if(s.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),s.copy(j)}function N0(j){if(Q0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),Q0.copy(j)}function r(j,e){let t=q.get(e);if(t===void 0)t=new WeakMap,q.set(e,t);let W0=t.get(j);if(W0===void 0)W0=J.getUniformBlockIndex(e,j.name),J.uniformBlockBinding(e,W0,W0),t.set(j,W0)}function J0(j,e,t){let q0=q.get(e).get(j);if(X[q0]!==t)J.bindBufferBase(J.UNIFORM_BUFFER,q0,t),X[q0]=t}function E0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},Y={},n=null,o={},F={},X={},N=new WeakMap,V=[],k=null,O=!1,E=null,M=null,L=null,B=null,z=null,_=null,D=null,R=new I0(0,0,0),P=0,v=!1,S=null,w=null,x=null,T=null,d=null,s.set(0,0,J.canvas.width,J.canvas.height),Q0.set(0,0,J.canvas.width,J.canvas.height),U.reset(),H.reset(),W.reset()}return{buffers:{color:U,depth:H,stencil:W},enable:F0,disable:b0,bindFramebuffer:y0,drawBuffers:S0,useProgram:l0,setBlending:r0,setMaterial:HJ,setFlipSided:FJ,setCullFace:o0,setLineWidth:GJ,setPolygonOffset:MJ,setScissorTest:_J,activeTexture:CJ,bindTexture:h,unbindTexture:PJ,compressedTexImage2D:t0,compressedTexImage3D:wJ,texImage2D:I,texImage3D:p,pixelStorei:$0,getParameter:Z0,updateUBOMapping:r,uniformBlockBinding:J0,texStorage2D:TJ,texStorage3D:C,texSubImage2D:R0,texSubImage3D:NJ,compressedTexSubImage2D:f0,compressedTexSubImage3D:m0,scissor:X0,viewport:N0,reset:E0}}function iF(J,Q,$,K,Z,U,H){let W=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new A0,G=new WeakMap,Y=new Set,F,N=new WeakMap,V=new Set,k=new FinalizationRegistry((C)=>V.delete(C)),O=!1;try{O=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function E(C,I){return O?new OffscreenCanvas(C,I):k6("canvas")}function M(C,I,p){let Z0=1,$0=TJ(C);if($0.width>p||$0.height>p)Z0=p/Math.max($0.width,$0.height);if(Z0<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let X0=Math.floor(Z0*$0.width),N0=Math.floor(Z0*$0.height);if(F===void 0)F=E(X0,N0);let r=I?E(X0,N0):F;return r.width=X0,r.height=N0,r.getContext("2d").drawImage(C,0,0,X0,N0),x0("WebGLRenderer: Texture has been resized from ("+$0.width+"x"+$0.height+") to ("+X0+"x"+N0+")."),r}else{if("data"in C)x0("WebGLRenderer: Image in DataTexture is too big ("+$0.width+"x"+$0.height+").");return C}return C}function L(C){return C.generateMipmaps}function B(C){J.generateMipmap(C)}function z(C){if(C.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function _(C,I,p,Z0,$0,X0=!1){if(C!==null){if(J[C]!==void 0)return J[C];x0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let N0;if(Z0){if(N0=Q.get("EXT_texture_norm16"),!N0)x0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let r=I;if(I===J.RED){if(p===J.FLOAT)r=J.R32F;if(p===J.HALF_FLOAT)r=J.R16F;if(p===J.UNSIGNED_BYTE)r=J.R8;if(p===J.UNSIGNED_SHORT&&N0)r=N0.R16_EXT;if(p===J.SHORT&&N0)r=N0.R16_SNORM_EXT}if(I===J.RED_INTEGER){if(p===J.UNSIGNED_BYTE)r=J.R8UI;if(p===J.UNSIGNED_SHORT)r=J.R16UI;if(p===J.UNSIGNED_INT)r=J.R32UI;if(p===J.BYTE)r=J.R8I;if(p===J.SHORT)r=J.R16I;if(p===J.INT)r=J.R32I}if(I===J.RG){if(p===J.FLOAT)r=J.RG32F;if(p===J.HALF_FLOAT)r=J.RG16F;if(p===J.UNSIGNED_BYTE)r=J.RG8;if(p===J.UNSIGNED_SHORT&&N0)r=N0.RG16_EXT;if(p===J.SHORT&&N0)r=N0.RG16_SNORM_EXT}if(I===J.RG_INTEGER){if(p===J.UNSIGNED_BYTE)r=J.RG8UI;if(p===J.UNSIGNED_SHORT)r=J.RG16UI;if(p===J.UNSIGNED_INT)r=J.RG32UI;if(p===J.BYTE)r=J.RG8I;if(p===J.SHORT)r=J.RG16I;if(p===J.INT)r=J.RG32I}if(I===J.RGB_INTEGER){if(p===J.UNSIGNED_BYTE)r=J.RGB8UI;if(p===J.UNSIGNED_SHORT)r=J.RGB16UI;if(p===J.UNSIGNED_INT)r=J.RGB32UI;if(p===J.BYTE)r=J.RGB8I;if(p===J.SHORT)r=J.RGB16I;if(p===J.INT)r=J.RGB32I}if(I===J.RGBA_INTEGER){if(p===J.UNSIGNED_BYTE)r=J.RGBA8UI;if(p===J.UNSIGNED_SHORT)r=J.RGBA16UI;if(p===J.UNSIGNED_INT)r=J.RGBA32UI;if(p===J.BYTE)r=J.RGBA8I;if(p===J.SHORT)r=J.RGBA16I;if(p===J.INT)r=J.RGBA32I}if(I===J.RGB){if(p===J.UNSIGNED_SHORT&&N0)r=N0.RGB16_EXT;if(p===J.SHORT&&N0)r=N0.RGB16_SNORM_EXT;if(p===J.UNSIGNED_INT_5_9_9_9_REV)r=J.RGB9_E5;if(p===J.UNSIGNED_INT_10F_11F_11F_REV)r=J.R11F_G11F_B10F}if(I===J.RGBA){let J0=X0?_$:KJ.getTransfer($0);if(p===J.FLOAT)r=J.RGBA32F;if(p===J.HALF_FLOAT)r=J.RGBA16F;if(p===J.UNSIGNED_BYTE)r=J0===DJ?J.SRGB8_ALPHA8:J.RGBA8;if(p===J.UNSIGNED_SHORT&&N0)r=N0.RGBA16_EXT;if(p===J.SHORT&&N0)r=N0.RGBA16_SNORM_EXT;if(p===J.UNSIGNED_SHORT_4_4_4_4)r=J.RGBA4;if(p===J.UNSIGNED_SHORT_5_5_5_1)r=J.RGB5_A1}if(r===J.R16F||r===J.R32F||r===J.RG16F||r===J.RG32F||r===J.RGBA16F||r===J.RGBA32F)Q.get("EXT_color_buffer_float");return r}function D(C,I){let p;if(C){if(I===null||I===$8||I===M8)p=J.DEPTH24_STENCIL8;else if(I===p9)p=J.DEPTH32F_STENCIL8;else if(I===C6)p=J.DEPTH24_STENCIL8,x0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(I===null||I===$8||I===M8)p=J.DEPTH_COMPONENT24;else if(I===p9)p=J.DEPTH_COMPONENT32F;else if(I===C6)p=J.DEPTH_COMPONENT16;return p}function R(C,I){if(L(C)===!0||C.isFramebufferTexture&&C.minFilter!==BJ&&C.minFilter!==G9)return Math.log2(Math.max(I.width,I.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return I.mipmaps.length;else return 1}function P(C){let I=new WeakRef(C);K.get(C).__ref=I,V.add(I),k.register(C,I,I)}function v(C){let I=K.get(C).__ref;if(I===void 0)return;V.delete(I),k.unregister(I)}function S(C){x(C.target)}function w(C){T(C.target)}function x(C){if(C.removeEventListener("dispose",S),v(C),a(C),C.isVideoTexture)G.delete(C);if(C.isHTMLTexture)Y.delete(C)}function T(C){C.removeEventListener("dispose",w),v(C),K0(C)}function d(){for(let C of V){let I=C.deref();if(I===void 0)continue;if(I.isRenderTarget===!0)T(I);else x(I)}V.clear(),Y.clear()}function a(C){let I=K.get(C);if(I.__webglInit===void 0)return;let p=C.source,Z0=N.get(p);if(Z0){let $0=Z0[I.__cacheKey];if($0.usedTimes--,$0.usedTimes===0)b(C);if(Object.keys(Z0).length===0)N.delete(p)}K.remove(C)}function b(C){let I=K.get(C);J.deleteTexture(I.__webglTexture);let p=C.source,Z0=N.get(p);delete Z0[I.__cacheKey],H.memory.textures--}function K0(C){let I=K.get(C);if(I.__depthDisposeCallback)I.__depthDisposeCallback();let p=C.depthTexture;if(p&&p.renderTarget===C)x(p);if(C.isWebGLCubeRenderTarget)for(let $0=0;$0<6;$0++){if(Array.isArray(I.__webglFramebuffer[$0]))for(let X0=0;X0<I.__webglFramebuffer[$0].length;X0++)J.deleteFramebuffer(I.__webglFramebuffer[$0][X0]);else J.deleteFramebuffer(I.__webglFramebuffer[$0]);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer[$0])}else{if(Array.isArray(I.__webglFramebuffer))for(let $0=0;$0<I.__webglFramebuffer.length;$0++)J.deleteFramebuffer(I.__webglFramebuffer[$0]);else J.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer)J.deleteRenderbuffer(I.__webglDepthbuffer);if(I.__webglMultisampledFramebuffer)J.deleteFramebuffer(I.__webglMultisampledFramebuffer);if(I.__webglColorRenderbuffer){for(let $0=0;$0<I.__webglColorRenderbuffer.length;$0++)if(I.__webglColorRenderbuffer[$0])J.deleteRenderbuffer(I.__webglColorRenderbuffer[$0])}if(I.__webglDepthRenderbuffer)J.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Z0=C.textures;for(let $0=0,X0=Z0.length;$0<X0;$0++){let N0=K.get(Z0[$0]);if(N0.__webglTexture)J.deleteTexture(N0.__webglTexture),H.memory.textures--;K.remove(Z0[$0])}K.remove(C)}let g=0;function n(){g=0}function o(){return g}function U0(C){g=C}function c(){let C=g;if(C>=Z.maxTextures)x0("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+Z.maxTextures);return g+=1,C}function s(C){let I=[];return I.push(C.wrapS),I.push(C.wrapT),I.push(C.wrapR||0),I.push(C.magFilter),I.push(C.minFilter),I.push(C.anisotropy),I.push(C.internalFormat),I.push(C.format),I.push(C.type),I.push(C.generateMipmaps),I.push(C.mipmapsAutoUpdate),I.push(C.premultiplyAlpha),I.push(C.flipY),I.push(C.unpackAlignment),I.push(C.colorSpace),I.join()}function Q0(C,I){let p=K.get(C);if(C.isVideoTexture)f0(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&p.__version!==C.version){let Z0=C.image;if(Z0===null)x0("WebGLRenderer: Texture marked for update but no image data found.");else if(Z0.complete===!1)x0("WebGLRenderer: Texture marked for update but image is incomplete");else{HJ(p,C,I);return}}else if(C.isExternalTexture)p.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,p.__webglTexture,J.TEXTURE0+I)}function H0(C,I){let p=K.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&p.__version!==C.version){HJ(p,C,I);return}else if(C.isExternalTexture)p.__webglTexture=C.sourceTexture?C.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,p.__webglTexture,J.TEXTURE0+I)}function G0(C,I){let p=K.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&p.__version!==C.version){HJ(p,C,I);return}$.bindTexture(J.TEXTURE_3D,p.__webglTexture,J.TEXTURE0+I)}function F0(C,I){let p=K.get(C);if(C.version>0&&p.__version!==C.version){FJ(p,C,I);return}$.bindTexture(J.TEXTURE_CUBE_MAP,p.__webglTexture,J.TEXTURE0+I)}let b0={[_6]:J.REPEAT,[R8]:J.CLAMP_TO_EDGE,[aZ]:J.MIRRORED_REPEAT},y0={[BJ]:J.NEAREST,[rZ]:J.NEAREST_MIPMAP_NEAREST,[P6]:J.NEAREST_MIPMAP_LINEAR,[G9]:J.LINEAR,[L7]:J.LINEAR_MIPMAP_NEAREST,[Q8]:J.LINEAR_MIPMAP_LINEAR},S0={[HU]:J.NEVER,[T$]:J.ALWAYS,[WU]:J.LESS,[P$]:J.LEQUAL,[XU]:J.EQUAL,[C$]:J.GEQUAL,[qU]:J.GREATER,[FU]:J.NOTEQUAL};function l0(C,I){if(I.type===p9&&Q.has("OES_texture_float_linear")===!1&&(I.magFilter===G9||I.magFilter===L7||I.magFilter===P6||I.magFilter===Q8||I.minFilter===G9||I.minFilter===L7||I.minFilter===P6||I.minFilter===Q8))x0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(C,J.TEXTURE_WRAP_S,b0[I.wrapS]),J.texParameteri(C,J.TEXTURE_WRAP_T,b0[I.wrapT]),C===J.TEXTURE_3D||C===J.TEXTURE_2D_ARRAY)J.texParameteri(C,J.TEXTURE_WRAP_R,b0[I.wrapR]);if(J.texParameteri(C,J.TEXTURE_MAG_FILTER,y0[I.magFilter]),J.texParameteri(C,J.TEXTURE_MIN_FILTER,y0[I.minFilter]),I.compareFunction)J.texParameteri(C,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(C,J.TEXTURE_COMPARE_FUNC,S0[I.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===BJ)return;if(I.minFilter!==P6&&I.minFilter!==Q8)return;if(I.type===p9&&Q.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||K.get(I).__currentAnisotropy){let p=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(C,p.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,Z.getMaxAnisotropy())),K.get(I).__currentAnisotropy=I.anisotropy}}}function g0(C,I){let p=!1;if(C.__webglInit===void 0)C.__webglInit=!0,I.addEventListener("dispose",S),P(I);let Z0=I.source,$0=N.get(Z0);if($0===void 0)$0={},N.set(Z0,$0);let X0=s(I);if(X0!==C.__cacheKey){if($0[X0]===void 0)$0[X0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,p=!0;$0[X0].usedTimes++;let N0=$0[C.__cacheKey];if(N0!==void 0){if($0[C.__cacheKey].usedTimes--,N0.usedTimes===0)b(I)}C.__cacheKey=X0,C.__webglTexture=$0[X0].texture}return p}function i0(C,I,p){return Math.floor(Math.floor(C/p)/I)}function r0(C,I,p,Z0){let X0=C.updateRanges;if(X0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,I.width,I.height,p,Z0,I.data);else{X0.sort((j,e)=>j.start-e.start);let N0=0;for(let j=1;j<X0.length;j++){let e=X0[N0],t=X0[j],W0=e.start+e.count,q0=i0(t.start,I.width,4),V0=i0(e.start,I.width,4);if(t.start<=W0+1&&q0===V0&&i0(t.start+t.count-1,I.width,4)===q0)e.count=Math.max(e.count,t.start+t.count-e.start);else++N0,X0[N0]=t}X0.length=N0+1;let r=$.getParameter(J.UNPACK_ROW_LENGTH),J0=$.getParameter(J.UNPACK_SKIP_PIXELS),E0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,I.width);for(let j=0,e=X0.length;j<e;j++){let t=X0[j],W0=Math.floor(t.start/4),q0=Math.ceil(t.count/4),V0=W0%I.width,v0=Math.floor(W0/I.width),w0=q0,k0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,V0),$.pixelStorei(J.UNPACK_SKIP_ROWS,v0),$.texSubImage2D(J.TEXTURE_2D,0,V0,v0,w0,1,p,Z0,I.data)}C.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,r),$.pixelStorei(J.UNPACK_SKIP_PIXELS,J0),$.pixelStorei(J.UNPACK_SKIP_ROWS,E0)}}function HJ(C,I,p){let Z0=J.TEXTURE_2D;if(I.isDataArrayTexture||I.isCompressedArrayTexture)Z0=J.TEXTURE_2D_ARRAY;if(I.isData3DTexture)Z0=J.TEXTURE_3D;let $0=g0(C,I),X0=I.source;$.bindTexture(Z0,C.__webglTexture,J.TEXTURE0+p);let N0=K.get(X0);if(X0.version!==N0.__version||$0===!0){if($.activeTexture(J.TEXTURE0+p),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let k0=KJ.getPrimaries(KJ.workingColorSpace),h0=I.colorSpace===L8?null:KJ.getPrimaries(I.colorSpace),s0=I.colorSpace===L8||k0===h0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,s0)}$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment);let J0=M(I.image,!1,Z.maxTextureSize);J0=m0(I,J0);let E0=U.convert(I.format,I.colorSpace),j=U.convert(I.type),e=_(I.internalFormat,E0,j,I.normalized,I.colorSpace,I.isVideoTexture);l0(Z0,I);let t,W0=I.mipmaps,q0=I.isVideoTexture!==!0,V0=N0.__version===void 0||$0===!0,v0=X0.dataReady,w0=R(I,J0);if(I.isDepthTexture){if(e=D(I.format===K8,I.type),V0)if(q0)$.texStorage2D(J.TEXTURE_2D,1,e,J0.width,J0.height);else $.texImage2D(J.TEXTURE_2D,0,e,J0.width,J0.height,0,E0,j,null)}else if(I.isDataTexture)if(W0.length>0){if(q0&&V0)$.texStorage2D(J.TEXTURE_2D,w0,e,W0[0].width,W0[0].height);for(let k0=0,h0=W0.length;k0<h0;k0++)if(t=W0[k0],q0){if(v0)$.texSubImage2D(J.TEXTURE_2D,k0,0,0,t.width,t.height,E0,j,t.data)}else $.texImage2D(J.TEXTURE_2D,k0,e,t.width,t.height,0,E0,j,t.data);I.generateMipmaps=!1}else if(q0){if(V0)$.texStorage2D(J.TEXTURE_2D,w0,e,J0.width,J0.height);if(v0)r0(I,J0,E0,j)}else $.texImage2D(J.TEXTURE_2D,0,e,J0.width,J0.height,0,E0,j,J0.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){if(q0&&V0)$.texStorage3D(J.TEXTURE_2D_ARRAY,w0,e,W0[0].width,W0[0].height,J0.depth);for(let k0=0,h0=W0.length;k0<h0;k0++)if(t=W0[k0],I.format!==m9)if(E0!==null)if(q0){if(v0)if(I.layerUpdates.size>0){let s0=XK(t.width,t.height,I.format,I.type);for(let L0 of I.layerUpdates){let EJ=t.data.subarray(L0*s0/t.data.BYTES_PER_ELEMENT,(L0+1)*s0/t.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,k0,0,0,L0,t.width,t.height,1,E0,EJ)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,k0,0,0,0,t.width,t.height,J0.depth,E0,t.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,k0,e,t.width,t.height,J0.depth,0,t.data,0,0);else x0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(q0){if(v0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,k0,0,0,0,t.width,t.height,J0.depth,E0,j,t.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,k0,e,t.width,t.height,J0.depth,0,E0,j,t.data);if(I.layerUpdates.size>0)I.clearLayerUpdates()}else{if(q0&&V0)$.texStorage2D(J.TEXTURE_2D,w0,e,W0[0].width,W0[0].height);for(let k0=0,h0=W0.length;k0<h0;k0++)if(t=W0[k0],I.format!==m9)if(E0!==null)if(q0){if(v0)$.compressedTexSubImage2D(J.TEXTURE_2D,k0,0,0,t.width,t.height,E0,t.data)}else $.compressedTexImage2D(J.TEXTURE_2D,k0,e,t.width,t.height,0,t.data);else x0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(q0){if(v0)$.texSubImage2D(J.TEXTURE_2D,k0,0,0,t.width,t.height,E0,j,t.data)}else $.texImage2D(J.TEXTURE_2D,k0,e,t.width,t.height,0,E0,j,t.data)}else if(I.isDataArrayTexture)if(q0){if(V0)$.texStorage3D(J.TEXTURE_2D_ARRAY,w0,e,J0.width,J0.height,J0.depth);if(v0)if(I.layerUpdates.size>0){let k0=XK(J0.width,J0.height,I.format,I.type);for(let h0 of I.layerUpdates){let s0=J0.data.subarray(h0*k0/J0.data.BYTES_PER_ELEMENT,(h0+1)*k0/J0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,h0,J0.width,J0.height,1,E0,j,s0)}I.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,J0.width,J0.height,J0.depth,E0,j,J0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,e,J0.width,J0.height,J0.depth,0,E0,j,J0.data);else if(I.isData3DTexture)if(q0){if(V0)$.texStorage3D(J.TEXTURE_3D,w0,e,J0.width,J0.height,J0.depth);if(v0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,J0.width,J0.height,J0.depth,E0,j,J0.data)}else $.texImage3D(J.TEXTURE_3D,0,e,J0.width,J0.height,J0.depth,0,E0,j,J0.data);else if(I.isFramebufferTexture){if(V0)if(q0)$.texStorage2D(J.TEXTURE_2D,w0,e,J0.width,J0.height);else{let{width:k0,height:h0}=J0;for(let s0=0;s0<w0;s0++)$.texImage2D(J.TEXTURE_2D,s0,e,k0,h0,0,E0,j,null),k0>>=1,h0>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in J){let k0=J.canvas;if(!k0.hasAttribute("layoutsubtree"))k0.setAttribute("layoutsubtree","true");if(J0.parentNode!==k0){k0.appendChild(J0),Y.add(I),k0.onpaint=(h0)=>{let s0=h0.changedElements;for(let L0 of Y)if(s0.includes(L0.image))L0.needsUpdate=!0},k0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,J0);else{let{RGBA:s0,RGBA:L0,UNSIGNED_BYTE:EJ}=J;J.texElementImage2D(J.TEXTURE_2D,0,s0,L0,EJ,J0)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(W0.length>0){if(q0&&V0){let k0=TJ(W0[0]);$.texStorage2D(J.TEXTURE_2D,w0,e,k0.width,k0.height)}for(let k0=0,h0=W0.length;k0<h0;k0++)if(t=W0[k0],q0){if(v0)$.texSubImage2D(J.TEXTURE_2D,k0,0,0,E0,j,t)}else $.texImage2D(J.TEXTURE_2D,k0,e,E0,j,t);I.generateMipmaps=!1}else if(q0){if(V0){let k0=TJ(J0);$.texStorage2D(J.TEXTURE_2D,w0,e,k0.width,k0.height)}if(v0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,E0,j,J0)}else $.texImage2D(J.TEXTURE_2D,0,e,E0,j,J0);if(L(I)&&I.mipmapsAutoUpdate===!0)B(Z0);if(N0.__version=X0.version,I.onUpdate)I.onUpdate(I)}C.__version=I.version}function FJ(C,I,p){if(I.image.length!==6)return;let Z0=g0(C,I),$0=I.source;$.bindTexture(J.TEXTURE_CUBE_MAP,C.__webglTexture,J.TEXTURE0+p);let X0=K.get($0);if($0.version!==X0.__version||Z0===!0){$.activeTexture(J.TEXTURE0+p);let N0=KJ.getPrimaries(KJ.workingColorSpace),r=I.colorSpace===L8?null:KJ.getPrimaries(I.colorSpace),J0=I.colorSpace===L8||N0===r?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J0);let E0=I.isCompressedTexture||I.image[0].isCompressedTexture,j=I.image[0]&&I.image[0].isDataTexture,e=[];for(let L0=0;L0<6;L0++){if(!E0&&!j)e[L0]=M(I.image[L0],!0,Z.maxCubemapSize);else e[L0]=j?I.image[L0].image:I.image[L0];e[L0]=m0(I,e[L0])}let t=e[0],W0=U.convert(I.format,I.colorSpace),q0=U.convert(I.type),V0=_(I.internalFormat,W0,q0,I.normalized,I.colorSpace),v0=I.isVideoTexture!==!0,w0=X0.__version===void 0||Z0===!0,k0=$0.dataReady,h0=R(I,t);l0(J.TEXTURE_CUBE_MAP,I);let s0;if(I.isDepthTexture){if(V0=D(I.format===K8,I.type),w0)if(v0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,V0,t.width,t.height);else for(let L0=0;L0<6;L0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,V0,t.width,t.height,0,W0,q0,null)}else if(E0){if(v0&&w0)$.texStorage2D(J.TEXTURE_CUBE_MAP,h0,V0,t.width,t.height);for(let L0=0;L0<6;L0++){s0=e[L0].mipmaps;for(let EJ=0;EJ<s0.length;EJ++){let gJ=s0[EJ];if(I.format!==m9)if(W0!==null)if(v0){if(k0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,EJ,0,0,gJ.width,gJ.height,W0,gJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,EJ,V0,gJ.width,gJ.height,0,gJ.data);else x0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(v0){if(k0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,EJ,0,0,gJ.width,gJ.height,W0,q0,gJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,EJ,V0,gJ.width,gJ.height,0,W0,q0,gJ.data)}}}else{if(s0=I.mipmaps,v0&&w0){if(s0.length>0)h0++;let L0=TJ(e[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,h0,V0,L0.width,L0.height)}for(let L0=0;L0<6;L0++)if(j){if(v0){if(k0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,0,0,e[L0].width,e[L0].height,W0,q0,e[L0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,V0,e[L0].width,e[L0].height,0,W0,q0,e[L0].data);for(let EJ=0;EJ<s0.length;EJ++){let w9=s0[EJ].image[L0].image;if(v0){if(k0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,EJ+1,0,0,w9.width,w9.height,W0,q0,w9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,EJ+1,V0,w9.width,w9.height,0,W0,q0,w9.data)}}else{if(v0){if(k0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,0,0,W0,q0,e[L0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,0,V0,W0,q0,e[L0]);for(let EJ=0;EJ<s0.length;EJ++){let gJ=s0[EJ];if(v0){if(k0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,EJ+1,0,0,W0,q0,gJ.image[L0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+L0,EJ+1,V0,W0,q0,gJ.image[L0])}}}if(L(I)&&I.mipmapsAutoUpdate===!0)B(J.TEXTURE_CUBE_MAP);if(X0.__version=$0.version,I.onUpdate)I.onUpdate(I)}C.__version=I.version}function o0(C,I,p,Z0,$0,X0){let N0=U.convert(p.format,p.colorSpace),r=U.convert(p.type),J0=_(p.internalFormat,N0,r,p.normalized,p.colorSpace),E0=K.get(I),j=K.get(p);if(j.__renderTarget=I,!E0.__hasExternalTextures){let e=Math.max(1,I.width>>X0),t=Math.max(1,I.height>>X0);if($0===J.TEXTURE_3D||$0===J.TEXTURE_2D_ARRAY)$.texImage3D($0,X0,J0,e,t,I.depth,0,N0,r,null);else $.texImage2D($0,X0,J0,e,t,0,N0,r,null)}if($.bindFramebuffer(J.FRAMEBUFFER,C),NJ(I))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Z0,$0,j.__webglTexture,0,R0(I));else if($0===J.TEXTURE_2D||$0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&$0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Z0,$0,j.__webglTexture,X0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function GJ(C,I,p){if(J.bindRenderbuffer(J.RENDERBUFFER,C),I.depthBuffer){let Z0=I.depthTexture,$0=Z0&&Z0.isDepthTexture?Z0.type:null,X0=D(I.stencilBuffer,$0),N0=I.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(NJ(I))W.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0(I),X0,I.width,I.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0(I),X0,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,X0,I.width,I.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,N0,J.RENDERBUFFER,C)}else{let Z0=I.textures;for(let $0=0;$0<Z0.length;$0++){let X0=Z0[$0],N0=U.convert(X0.format,X0.colorSpace),r=U.convert(X0.type),J0=_(X0.internalFormat,N0,r,X0.normalized,X0.colorSpace);if(NJ(I))W.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0(I),J0,I.width,I.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0(I),J0,I.width,I.height);else J.renderbufferStorage(J.RENDERBUFFER,J0,I.width,I.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function MJ(C,I,p){let Z0=I.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,C),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $0=K.get(I.depthTexture);$0.__renderTarget=I;let X0=Z0?I.depthTexture.image[0]:I.depthTexture.image;if(!$0.__webglTexture||X0.width!==I.width||X0.height!==I.height)X0.width=I.width,X0.height=I.height,I.depthTexture.needsUpdate=!0;if(Z0)F0(I.depthTexture,0);else Q0(I.depthTexture,0);let N0=$0.__webglTexture,r=R0(I),J0=Z0?J.TEXTURE_CUBE_MAP_POSITIVE_X+p:J.TEXTURE_2D,E0=I.depthTexture.format===K8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(I.depthTexture.format===J6)if(NJ(I))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,E0,J0,N0,0,r);else J.framebufferTexture2D(J.FRAMEBUFFER,E0,J0,N0,0);else if(I.depthTexture.format===K8)if(NJ(I))W.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,E0,J0,N0,0,r);else J.framebufferTexture2D(J.FRAMEBUFFER,E0,J0,N0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _J(C){let I=K.get(C),p=C.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==C.depthTexture){let Z0=C.depthTexture;if(I.__depthDisposeCallback)I.__depthDisposeCallback();if(Z0){let $0=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Z0.removeEventListener("dispose",$0)};Z0.addEventListener("dispose",$0),I.__depthDisposeCallback=$0}I.__boundDepthTexture=Z0}if(C.depthTexture&&!I.__autoAllocateDepthBuffer)if(p)for(let Z0=0;Z0<6;Z0++)MJ(I.__webglFramebuffer[Z0],C,Z0);else if(C.texture.mipmaps.length>0)MJ(I.__webglFramebuffer[0],C,0);else MJ(I.__webglFramebuffer,C,0);else if(p){I.__webglDepthbuffer=[];for(let Z0=0;Z0<6;Z0++)if($.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[Z0]),I.__webglDepthbuffer[Z0]===void 0)I.__webglDepthbuffer[Z0]=J.createRenderbuffer(),GJ(I.__webglDepthbuffer[Z0],C,!1);else{let $0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=I.__webglDepthbuffer[Z0];J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,$0,J.RENDERBUFFER,X0)}}else{if(C.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,I.__webglFramebuffer);if(I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=J.createRenderbuffer(),GJ(I.__webglDepthbuffer,C,!1);else{let $0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=I.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,$0,J.RENDERBUFFER,X0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function CJ(C,I,p){let Z0=K.get(C);if(I!==void 0)o0(Z0.__webglFramebuffer,C,C.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(p!==void 0)_J(C)}function h(C){let I=C.texture,p=K.get(C),Z0=K.get(I);C.addEventListener("dispose",w),P(C);let $0=C.textures,X0=C.isWebGLCubeRenderTarget===!0,N0=$0.length>1;if(!N0){if(Z0.__webglTexture===void 0)Z0.__webglTexture=J.createTexture();Z0.__version=I.version,H.memory.textures++}if(X0){p.__webglFramebuffer=[];for(let r=0;r<6;r++)if(I.mipmaps.length>0){p.__webglFramebuffer[r]=[];for(let J0=0;J0<I.mipmaps.length;J0++)p.__webglFramebuffer[r][J0]=J.createFramebuffer()}else p.__webglFramebuffer[r]=J.createFramebuffer()}else{if(I.mipmaps.length>0){p.__webglFramebuffer=[];for(let r=0;r<I.mipmaps.length;r++)p.__webglFramebuffer[r]=J.createFramebuffer()}else p.__webglFramebuffer=J.createFramebuffer();if(N0)for(let r=0,J0=$0.length;r<J0;r++){let E0=K.get($0[r]);if(E0.__webglTexture===void 0)E0.__webglTexture=J.createTexture(),H.memory.textures++}if(C.samples>0&&NJ(C)===!1){p.__webglMultisampledFramebuffer=J.createFramebuffer(),p.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,p.__webglMultisampledFramebuffer);for(let r=0;r<$0.length;r++){let J0=$0[r];p.__webglColorRenderbuffer[r]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,p.__webglColorRenderbuffer[r]);let E0=U.convert(J0.format,J0.colorSpace),j=U.convert(J0.type),e=_(J0.internalFormat,E0,j,J0.normalized,J0.colorSpace,C.isXRRenderTarget===!0),t=R0(C);J.renderbufferStorageMultisample(J.RENDERBUFFER,t,e,C.width,C.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+r,J.RENDERBUFFER,p.__webglColorRenderbuffer[r])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),C.depthBuffer)p.__webglDepthRenderbuffer=J.createRenderbuffer(),GJ(p.__webglDepthRenderbuffer,C,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(X0){$.bindTexture(J.TEXTURE_CUBE_MAP,Z0.__webglTexture),l0(J.TEXTURE_CUBE_MAP,I);for(let r=0;r<6;r++)if(I.mipmaps.length>0)for(let J0=0;J0<I.mipmaps.length;J0++)o0(p.__webglFramebuffer[r][J0],C,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+r,J0);else o0(p.__webglFramebuffer[r],C,I,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);if(L(I))B(J.TEXTURE_CUBE_MAP);else if(I.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}else if(N0){for(let r=0,J0=$0.length;r<J0;r++){let E0=$0[r],j=K.get(E0),e=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)e=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(e,j.__webglTexture),l0(e,E0),o0(p.__webglFramebuffer,C,E0,J.COLOR_ATTACHMENT0+r,e,0),L(E0))B(e)}$.unbindTexture()}else{let r=J.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)r=C.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(r,Z0.__webglTexture),l0(r,I),I.mipmaps.length>0)for(let J0=0;J0<I.mipmaps.length;J0++)o0(p.__webglFramebuffer[J0],C,I,J.COLOR_ATTACHMENT0,r,J0);else o0(p.__webglFramebuffer,C,I,J.COLOR_ATTACHMENT0,r,0);if(L(I))B(r);else if(I.mipmaps.length>0)J.texParameteri(r,J.TEXTURE_MAX_LEVEL,I.mipmaps.length-1);$.unbindTexture()}if(C.depthBuffer)_J(C)}function PJ(C){let I=C.textures;for(let p=0,Z0=I.length;p<Z0;p++){let $0=I[p];if(L($0)&&$0.mipmapsAutoUpdate===!0){let X0=z(C),N0=K.get($0).__webglTexture;$.bindTexture(X0,N0),B(X0),$.unbindTexture()}}}let t0=[];function wJ(C){if(C.samples>0){if(NJ(C)===!1){let{textures:I,width:p,height:Z0}=C,$0=J.COLOR_BUFFER_BIT,X0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,N0=K.get(C),r=I.length>1;if(r)for(let E0=0;E0<I.length;E0++)$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,N0.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer);for(let E0=0;E0<I.length;E0++){if(C.resolveDepthBuffer){if(C.depthBuffer)$0|=J.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)$0|=J.STENCIL_BUFFER_BIT}if(r){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[E0]);let j=K.get(I[E0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,j,0)}if(J.blitFramebuffer(0,0,p,Z0,0,0,p,Z0,$0,J.NEAREST),X===!0){if(t0.length=0,t0.push(J.COLOR_ATTACHMENT0+E0),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)t0.push(X0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,t0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),r)for(let E0=0;E0<I.length;E0++){$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[E0]);let j=K.get(I[E0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.TEXTURE_2D,j,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&X){let I=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[I])}}}function R0(C){return Math.min(Z.maxSamples,C.samples)}function NJ(C){let I=K.get(C);return C.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function f0(C){let I=H.render.frame;if(G.get(C)!==I)G.set(C,I),C.update()}function m0(C,I){let{colorSpace:p,format:Z0,type:$0}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return I;if(p!==z$&&p!==L8)if(KJ.getTransfer(p)===DJ){if(Z0!==m9||$0!==L9)x0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else p0("WebGLTextures: Unsupported texture color space:",p);return I}function TJ(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)q.width=C.naturalWidth||C.width,q.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)q.width=C.displayWidth,q.height=C.displayHeight;else q.width=C.width,q.height=C.height;return q}this.allocateTextureUnit=c,this.resetTextureUnits=n,this.getTextureUnits=o,this.setTextureUnits=U0,this.setTexture2D=Q0,this.setTexture2DArray=H0,this.setTexture3D=G0,this.setTextureCube=F0,this.rebindTextures=CJ,this.setupRenderTarget=h,this.updateRenderTargetMipmap=PJ,this.updateMultisampleRenderTarget=wJ,this.setupDepthRenderbuffer=_J,this.setupFrameBufferTexture=o0,this.useMultisampledRTT=NJ,this.dispose=d}function oF(J,Q){function $(K,Z=L8){let U,H=KJ.getTransfer(Z);if(K===L9)return J.UNSIGNED_BYTE;if(K===dQ)return J.UNSIGNED_SHORT_4_4_4_4;if(K===lQ)return J.UNSIGNED_SHORT_5_5_5_1;if(K===JU)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===QU)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===tZ)return J.BYTE;if(K===eZ)return J.SHORT;if(K===C6)return J.UNSIGNED_SHORT;if(K===uQ)return J.INT;if(K===$8)return J.UNSIGNED_INT;if(K===p9)return J.FLOAT;if(K===_9)return J.HALF_FLOAT;if(K===$U)return J.ALPHA;if(K===KU)return J.RGB;if(K===m9)return J.RGBA;if(K===J6)return J.DEPTH_COMPONENT;if(K===K8)return J.DEPTH_STENCIL;if(K===ZU)return J.RED;if(K===cQ)return J.RED_INTEGER;if(K===k8)return J.RG;if(K===nQ)return J.RG_INTEGER;if(K===sQ)return J.RGBA_INTEGER;if(K===B7||K===I7||K===A7||K===z7)if(H===DJ)if(U=Q.get("WEBGL_compressed_texture_s3tc_srgb"),U!==null){if(K===B7)return U.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===I7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===A7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===z7)return U.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(U=Q.get("WEBGL_compressed_texture_s3tc"),U!==null){if(K===B7)return U.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===I7)return U.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===A7)return U.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===z7)return U.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===iQ||K===oQ||K===aQ||K===rQ)if(U=Q.get("WEBGL_compressed_texture_pvrtc"),U!==null){if(K===iQ)return U.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===oQ)return U.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===aQ)return U.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===rQ)return U.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===tQ||K===eQ||K===J$||K===Q$||K===$$||K===_7||K===K$)if(U=Q.get("WEBGL_compressed_texture_etc"),U!==null){if(K===tQ||K===eQ)return H===DJ?U.COMPRESSED_SRGB8_ETC2:U.COMPRESSED_RGB8_ETC2;if(K===J$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:U.COMPRESSED_RGBA8_ETC2_EAC;if(K===Q$)return U.COMPRESSED_R11_EAC;if(K===$$)return U.COMPRESSED_SIGNED_R11_EAC;if(K===_7)return U.COMPRESSED_RG11_EAC;if(K===K$)return U.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===Z$||K===U$||K===H$||K===W$||K===X$||K===q$||K===F$||K===Y$||K===G$||K===N$||K===E$||K===O$||K===D$||K===V$)if(U=Q.get("WEBGL_compressed_texture_astc"),U!==null){if(K===Z$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:U.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===U$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:U.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===H$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:U.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===W$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:U.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===X$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:U.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===q$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:U.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===F$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:U.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===Y$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:U.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===G$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:U.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===N$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:U.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===E$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:U.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===O$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:U.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===D$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:U.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===V$)return H===DJ?U.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:U.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===R$||K===M$||K===k$)if(U=Q.get("EXT_texture_compression_bptc"),U!==null){if(K===R$)return H===DJ?U.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:U.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===M$)return U.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===k$)return U.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===L$||K===B$||K===P7||K===I$)if(U=Q.get("EXT_texture_compression_rgtc"),U!==null){if(K===L$)return U.COMPRESSED_RED_RGTC1_EXT;if(K===B$)return U.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===P7)return U.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===I$)return U.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===M8)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:$}}var aF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rF=`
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

}`;class qH{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new x7(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new W9({vertexShader:aF,fragmentShader:rF,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new m(new hJ(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class FH extends u9{constructor(J,Q){super();let $=this,K=null,Z=1,U=null,H="local-floor",W=1,X=null,q=null,G=null,Y=null,F=null,N=null,V=typeof XRWebGLBinding<"u",k=new qH,O={},E=Q.getContextAttributes(),M=null,L=null,B=[],z=[],_=new A0,D=null,R=null,P=new tJ;P.viewport=new AJ;let v=new tJ;v.viewport=new AJ;let S=[P,v],w=new UK,x=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(c){let s=B[c];if(s===void 0)s=new w6,B[c]=s;return s.getTargetRaySpace()},this.getControllerGrip=function(c){let s=B[c];if(s===void 0)s=new w6,B[c]=s;return s.getGripSpace()},this.getHand=function(c){let s=B[c];if(s===void 0)s=new w6,B[c]=s;return s.getHandSpace()};function d(c){let s=z.indexOf(c.inputSource);if(s===-1)return;let Q0=B[s];if(Q0!==void 0)Q0.update(c.inputSource,c.frame,X||U),Q0.dispatchEvent({type:c.type,data:c.inputSource})}function a(){K.removeEventListener("select",d),K.removeEventListener("selectstart",d),K.removeEventListener("selectend",d),K.removeEventListener("squeeze",d),K.removeEventListener("squeezestart",d),K.removeEventListener("squeezeend",d),K.removeEventListener("end",a),K.removeEventListener("inputsourceschange",b);for(let c=0;c<B.length;c++){let s=z[c];if(s===null)continue;z[c]=null,B[c].disconnect(s)}x=null,T=null,k.reset();for(let c in O)delete O[c];if(J.setRenderTarget(M),F=null,Y=null,G=null,K=null,L=null,U0.stop(),$.isPresenting=!1,J.setPixelRatio(D),J.setSize(_.width,_.height,!1),R!==null){let c=R.camera;c.fov=R.fov,c.zoom=R.zoom,c.updateProjectionMatrix(),R=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(c){if(Z=c,$.isPresenting===!0)x0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(c){if(H=c,$.isPresenting===!0)x0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||U},this.setReferenceSpace=function(c){X=c},this.getBaseLayer=function(){return Y!==null?Y:F},this.getBinding=function(){if(G===null&&V)G=new XRWebGLBinding(K,Q);return G},this.getFrame=function(){return N},this.getSession=function(){return K},this.setSession=async function(c){if(K=c,K!==null){if(M=J.getRenderTarget(),K.addEventListener("select",d),K.addEventListener("selectstart",d),K.addEventListener("selectend",d),K.addEventListener("squeeze",d),K.addEventListener("squeezestart",d),K.addEventListener("squeezeend",d),K.addEventListener("end",a),K.addEventListener("inputsourceschange",b),E.xrCompatible!==!0)await Q.makeXRCompatible();if(D=J.getPixelRatio(),J.getSize(_),!(V&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Q0={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:Z};F=new XRWebGLLayer(K,Q,Q0),K.updateRenderState({baseLayer:F}),J.setPixelRatio(1),J.setSize(F.framebufferWidth,F.framebufferHeight,!1),L=new N9(F.framebufferWidth,F.framebufferHeight,{format:m9,type:L9,colorSpace:J.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:F.ignoreDepthValues===!1,resolveStencilBuffer:F.ignoreDepthValues===!1,storeMultisampledDepthBuffer:F.ignoreDepthValues===!1,storeMultisampledStencilBuffer:F.ignoreDepthValues===!1})}else{let Q0=null,H0=null,G0=null;if(E.depth)G0=E.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,Q0=E.stencil?K8:J6,H0=E.stencil?M8:$8;let F0={colorFormat:Q.RGBA8,depthFormat:G0,scaleFactor:Z};G=this.getBinding(),Y=G.createProjectionLayer(F0),K.updateRenderState({layers:[Y]}),J.setPixelRatio(1),J.setSize(Y.textureWidth,Y.textureHeight,!1),L=new N9(Y.textureWidth,Y.textureHeight,{format:m9,type:L9,depthTexture:new U8(Y.textureWidth,Y.textureHeight,H0,void 0,void 0,void 0,void 0,void 0,void 0,Q0),stencilBuffer:E.stencil,colorSpace:J.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:Y.ignoreDepthValues===!1,resolveStencilBuffer:Y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:Y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:Y.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(W),X=null,U=await K.requestReferenceSpace(H),U0.setContext(K),U0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return k.getDepthTexture()};function b(c){for(let s=0;s<c.removed.length;s++){let Q0=c.removed[s],H0=z.indexOf(Q0);if(H0>=0)z[H0]=null,B[H0].disconnect(Q0)}for(let s=0;s<c.added.length;s++){let Q0=c.added[s],H0=z.indexOf(Q0);if(H0===-1){for(let F0=0;F0<B.length;F0++)if(F0>=z.length){z.push(Q0),H0=F0;break}else if(z[F0]===null){z[F0]=Q0,H0=F0;break}if(H0===-1)break}let G0=B[H0];if(G0)G0.connect(Q0)}}function K0(c,s){if(s===null)c.matrixWorld.copy(c.matrix);else c.matrixWorld.multiplyMatrices(s.matrixWorld,c.matrix);c.matrixWorldInverse.copy(c.matrixWorld).invert()}this.updateCamera=function(c){if(K===null)return;let{near:s,far:Q0}=c;if(k.texture!==null){if(k.depthNear>0)s=k.depthNear;if(k.depthFar>0)Q0=k.depthFar}if(w.near=v.near=P.near=s,w.far=v.far=P.far=Q0,x!==w.near||T!==w.far)K.updateRenderState({depthNear:w.near,depthFar:w.far}),x=w.near,T=w.far;w.layers.mask=c.layers.mask|6,P.layers.mask=w.layers.mask&-5,v.layers.mask=w.layers.mask&-3;let H0=c.parent,G0=w.cameras;K0(w,H0);for(let F0=0;F0<G0.length;F0++)K0(G0[F0],H0);if(w.projectionMatrix.copy(P.projectionMatrix),w.projectionMatrixInverse.copy(P.projectionMatrixInverse),R===null&&c.isPerspectiveCamera)R={camera:c,fov:c.fov,zoom:c.zoom};g(c,w,H0)};function g(c,s,Q0){if(Q0===null)c.matrix.copy(s.matrixWorld);else c.matrix.copy(Q0.matrixWorld),c.matrix.invert(),c.matrix.multiply(s.matrixWorld);if(c.matrix.decompose(c.position,c.quaternion,c.scale),c.updateMatrixWorld(!0),c.projectionMatrix.copy(s.projectionMatrix),c.projectionMatrixInverse.copy(s.projectionMatrixInverse),c.isPerspectiveCamera)c.fov=D7*2*Math.atan(1/c.projectionMatrix.elements[5]),c.zoom=1}this.getCamera=function(){return w},this.getFoveation=function(){if(Y===null&&F===null)return;return W},this.setFoveation=function(c){if(W=c,Y!==null)Y.fixedFoveation=c;if(F!==null&&F.fixedFoveation!==void 0)F.fixedFoveation=c},this.hasDepthSensing=function(){return k.texture!==null},this.getDepthSensingMesh=function(){return k.getMesh(w)},this.getCameraTexture=function(c){return O[c]};let n=null;function o(c,s){if(q=s.getViewerPose(X||U),N=s,q!==null){let Q0=q.views;if(F!==null)J.setRenderTargetFramebuffer(L,F.framebuffer),J.setRenderTarget(L);let H0=!1;if(Q0.length!==w.cameras.length)w.cameras.length=0,H0=!0;for(let y0=0;y0<Q0.length;y0++){let S0=Q0[y0],l0=null;if(F!==null)l0=F.getViewport(S0);else{let i0=G.getViewSubImage(Y,S0);if(l0=i0.viewport,y0===0)J.setRenderTargetTextures(L,i0.colorTexture,i0.depthStencilTexture),J.setRenderTarget(L)}let g0=S[y0];if(g0===void 0)g0=new tJ,g0.layers.enable(y0),g0.viewport=new AJ,S[y0]=g0;if(g0.matrix.fromArray(S0.transform.matrix),g0.matrix.decompose(g0.position,g0.quaternion,g0.scale),g0.projectionMatrix.fromArray(S0.projectionMatrix),g0.projectionMatrixInverse.copy(g0.projectionMatrix).invert(),g0.viewport.set(l0.x,l0.y,l0.width,l0.height),y0===0)w.matrix.copy(g0.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale);if(H0===!0)w.cameras.push(g0)}let G0=K.enabledFeatures;if(G0&&G0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&V){G=$.getBinding();let y0=G.getDepthInformation(Q0[0]);if(y0&&y0.isValid&&y0.texture)k.init(y0,K.renderState)}if(G0&&G0.includes("camera-access")&&V){J.state.unbindTexture(),G=$.getBinding();for(let y0=0;y0<Q0.length;y0++){let S0=Q0[y0].camera;if(S0){let l0=O[S0];if(!l0)l0=new x7,O[S0]=l0;let g0=G.getCameraImage(S0);l0.sourceTexture=g0}}}}for(let Q0=0;Q0<B.length;Q0++){let H0=z[Q0],G0=B[Q0];if(H0!==null&&G0!==void 0)G0.update(H0,s,X||U)}if(n)n(c,s);if(s.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:s});N=null}let U0=new iU;U0.setAnimationLoop(o),this.setAnimationLoop=function(c){n=c},this.dispose=function(){}}}var tF=new qJ,YH=new u0;YH.set(-1,0,0,0,1,0,0,0,1);function eF(J,Q){function $(O,E){if(O.matrixAutoUpdate===!0)O.updateMatrix();E.value.copy(O.matrix)}function K(O,E){if(E.color.getRGB(O.fogColor.value,c$(J)),E.isFog)O.fogNear.value=E.near,O.fogFar.value=E.far;else if(E.isFogExp2)O.fogDensity.value=E.density}function Z(O,E,M,L,B){if(E.isNodeMaterial)E.uniformsNeedUpdate=!1;else if(E.isMeshBasicMaterial)U(O,E);else if(E.isMeshLambertMaterial){if(U(O,E),E.envMap)O.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshToonMaterial)U(O,E),Y(O,E);else if(E.isMeshPhongMaterial){if(U(O,E),G(O,E),E.envMap)O.envMapIntensity.value=E.envMapIntensity}else if(E.isMeshStandardMaterial){if(U(O,E),F(O,E),E.isMeshPhysicalMaterial)N(O,E,B)}else if(E.isMeshMatcapMaterial)U(O,E),V(O,E);else if(E.isMeshDepthMaterial)U(O,E);else if(E.isMeshDistanceMaterial)U(O,E),k(O,E);else if(E.isMeshNormalMaterial)U(O,E);else if(E.isLineBasicMaterial){if(H(O,E),E.isLineDashedMaterial)W(O,E)}else if(E.isPointsMaterial)X(O,E,M,L);else if(E.isSpriteMaterial)q(O,E);else if(E.isShadowMaterial)O.color.value.copy(E.color),O.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function U(O,E){if(O.opacity.value=E.opacity,E.color)O.diffuse.value.copy(E.color);if(E.emissive)O.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)O.map.value=E.map,$(E.map,O.mapTransform);if(E.alphaMap)O.alphaMap.value=E.alphaMap,$(E.alphaMap,O.alphaMapTransform);if(E.bumpMap){if(O.bumpMap.value=E.bumpMap,$(E.bumpMap,O.bumpMapTransform),O.bumpScale.value=E.bumpScale,E.side===sJ)O.bumpScale.value*=-1}if(E.normalMap){if(O.normalMap.value=E.normalMap,$(E.normalMap,O.normalMapTransform),O.normalScale.value.copy(E.normalScale),E.side===sJ)O.normalScale.value.negate()}if(E.displacementMap)O.displacementMap.value=E.displacementMap,$(E.displacementMap,O.displacementMapTransform),O.displacementScale.value=E.displacementScale,O.displacementBias.value=E.displacementBias;if(E.emissiveMap)O.emissiveMap.value=E.emissiveMap,$(E.emissiveMap,O.emissiveMapTransform);if(E.specularMap)O.specularMap.value=E.specularMap,$(E.specularMap,O.specularMapTransform);if(E.alphaTest>0)O.alphaTest.value=E.alphaTest;let M=Q.get(E),L=M.envMap,B=M.envMapRotation;if(L){if(O.envMap.value=L,O.envMapRotation.value.setFromMatrix4(tF.makeRotationFromEuler(B)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1)O.envMapRotation.value.premultiply(YH);O.reflectivity.value=E.reflectivity,O.ior.value=E.ior,O.refractionRatio.value=E.refractionRatio}if(E.lightMap)O.lightMap.value=E.lightMap,O.lightMapIntensity.value=E.lightMapIntensity,$(E.lightMap,O.lightMapTransform);if(E.aoMap)O.aoMap.value=E.aoMap,O.aoMapIntensity.value=E.aoMapIntensity,$(E.aoMap,O.aoMapTransform)}function H(O,E){if(O.diffuse.value.copy(E.color),O.opacity.value=E.opacity,E.map)O.map.value=E.map,$(E.map,O.mapTransform)}function W(O,E){O.dashSize.value=E.dashSize,O.totalSize.value=E.dashSize+E.gapSize,O.scale.value=E.scale}function X(O,E,M,L){if(O.diffuse.value.copy(E.color),O.opacity.value=E.opacity,O.size.value=E.size*M,O.scale.value=L*0.5,E.map)O.map.value=E.map,$(E.map,O.uvTransform);if(E.alphaMap)O.alphaMap.value=E.alphaMap,$(E.alphaMap,O.alphaMapTransform);if(E.alphaTest>0)O.alphaTest.value=E.alphaTest}function q(O,E){if(O.diffuse.value.copy(E.color),O.opacity.value=E.opacity,O.rotation.value=E.rotation,E.map)O.map.value=E.map,$(E.map,O.mapTransform);if(E.alphaMap)O.alphaMap.value=E.alphaMap,$(E.alphaMap,O.alphaMapTransform);if(E.alphaTest>0)O.alphaTest.value=E.alphaTest}function G(O,E){O.specular.value.copy(E.specular),O.shininess.value=Math.max(E.shininess,0.0001)}function Y(O,E){if(E.gradientMap)O.gradientMap.value=E.gradientMap}function F(O,E){if(O.metalness.value=E.metalness,E.metalnessMap)O.metalnessMap.value=E.metalnessMap,$(E.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=E.roughness,E.roughnessMap)O.roughnessMap.value=E.roughnessMap,$(E.roughnessMap,O.roughnessMapTransform);if(E.envMap)O.envMapIntensity.value=E.envMapIntensity}function N(O,E,M){if(O.ior.value=E.ior,E.diffuseRoughness>0){if(O.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap)O.diffuseRoughnessMap.value=E.diffuseRoughnessMap,$(E.diffuseRoughnessMap,O.diffuseRoughnessMapTransform)}if(E.sheen>0){if(O.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),O.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)O.sheenColorMap.value=E.sheenColorMap,$(E.sheenColorMap,O.sheenColorMapTransform);if(E.sheenRoughnessMap)O.sheenRoughnessMap.value=E.sheenRoughnessMap,$(E.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(O.clearcoat.value=E.clearcoat,O.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)O.clearcoatMap.value=E.clearcoatMap,$(E.clearcoatMap,O.clearcoatMapTransform);if(E.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,$(E.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(O.clearcoatNormalMap.value=E.clearcoatNormalMap,$(E.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===sJ)O.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)O.dispersion.value=E.dispersion;if(E.retroreflectivity>0)O.retroreflectivity.value=E.retroreflectivity;if(E.iridescence>0){if(O.iridescence.value=E.iridescence,O.iridescenceIOR.value=E.iridescenceIOR,O.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,O.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap)O.iridescenceMap.value=E.iridescenceMap,$(E.iridescenceMap,O.iridescenceMapTransform);if(E.iridescenceThicknessMap)O.iridescenceThicknessMap.value=E.iridescenceThicknessMap,$(E.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(E.transmission>0){if(O.transmission.value=E.transmission,O.transmissionSamplerMap.value=M.texture,O.transmissionSamplerSize.value.set(M.width,M.height),E.transmissionMap)O.transmissionMap.value=E.transmissionMap,$(E.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=E.thickness,E.thicknessMap)O.thicknessMap.value=E.thicknessMap,$(E.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=E.attenuationDistance,O.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(O.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)O.anisotropyMap.value=E.anisotropyMap,$(E.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=E.specularIntensity,O.specularColor.value.copy(E.specularColor),E.specularColorMap)O.specularColorMap.value=E.specularColorMap,$(E.specularColorMap,O.specularColorMapTransform);if(E.specularIntensityMap)O.specularIntensityMap.value=E.specularIntensityMap,$(E.specularIntensityMap,O.specularIntensityMapTransform)}function V(O,E){if(E.matcap)O.matcap.value=E.matcap}function k(O,E){let M=Q.get(E).light;O.referencePosition.value.setFromMatrixPosition(M.matrixWorld),O.nearDistance.value=M.shadow.camera.near,O.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:Z}}function JY(J,Q,$,K){let Z={},U={};function H(M,L){let B=L.program;K.uniformBlockBinding(M,B,Z[M.id])}function W(M,L){let B=Z[M.id];if(B===void 0)V(M),B=X(M),Z[M.id]=B,M.addEventListener("dispose",O);let z=L.program;K.updateUBOMapping(M,z);let _=Q.render.frame;if(U[M.id]!==_)q(M),U[M.id]=_}function X(M){let L=J.createBuffer(),B=M.__size,z=M.usage;return J.bindBuffer(J.UNIFORM_BUFFER,L),J.bufferData(J.UNIFORM_BUFFER,B,z),J.bindBuffer(J.UNIFORM_BUFFER,null),L}function q(M){let L=Z[M.id],B=M.uniforms,z=M.__cache;J.bindBuffer(J.UNIFORM_BUFFER,L);for(let _=0,D=B.length;_<D;_++){let R=B[_];if(Array.isArray(R))for(let P=0,v=R.length;P<v;P++)G(R[P],_,P,z);else G(R,_,0,z)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(M,L,B,z){if(F(M,L,B,z)===!0){let{__offset:_,value:D}=M;if(Array.isArray(D)){let R=0;for(let P=0;P<D.length;P++){let v=D[P],S=k(v,!0);Y(v,M.__data,R),R+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else Y(D,M.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,_,M.__data)}}function Y(M,L,B){if(typeof M==="number"||typeof M==="boolean")L[B]=M;else if(M.isMatrix3)L[B]=M.elements[0],L[B+1]=M.elements[1],L[B+2]=M.elements[2],L[B+3]=0,L[B+4]=M.elements[3],L[B+5]=M.elements[4],L[B+6]=M.elements[5],L[B+7]=0,L[B+8]=M.elements[6],L[B+9]=M.elements[7],L[B+10]=M.elements[8],L[B+11]=0;else if(ArrayBuffer.isView(M))L.set(M.subarray(0,L.length-B),B);else M.toArray(L,B)}function F(M,L,B,z){let _=M.value,D=L+"_"+B;if(Array.isArray(_)){if(z[D]===void 0)z[D]=[];let R=z[D],P=!1;for(let v=0;v<_.length;v++)if(N(_[v],R,v)===!0)P=!0;return P}return N(_,z,D)}function N(M,L,B){if(L[B]===void 0){if(typeof M==="number"||typeof M==="boolean")L[B]=M;else if(ArrayBuffer.isView(M))L[B]=M.slice();else L[B]=M.clone();return!0}else{let z=L[B];if(typeof M==="number"||typeof M==="boolean"){if(z!==M)return L[B]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(z.equals(M)===!1)return z.copy(M),!0}return!1}function V(M){let L=M.uniforms,B=0,z=16;for(let D=0,R=L.length;D<R;D++){let P=Array.isArray(L[D])?L[D]:[L[D]];for(let v=0,S=P.length;v<S;v++){let w=P[v],x=Array.isArray(w.value)?w.value:[w.value],T=Array.isArray(L[D])||Array.isArray(w.value),d=B;for(let b=0,K0=x.length;b<K0;b++){let g=x[b],n=k(g,T),o=B%z,U0=o%n.boundary,c=o+U0;if(B+=U0,c!==0&&z-c<n.storage)B+=z-c;if(b===0)d=B;B+=n.storage}let a=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new a((B-d)/Float32Array.BYTES_PER_ELEMENT),w.__offset=d}}let _=B%z;if(_>0)B+=z-_;return M.__size=B,M.__cache={},this}function k(M,L){let B={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")B.boundary=4,B.storage=4;else if(M.isVector2)B.boundary=8,B.storage=8;else if(M.isVector3||M.isColor)B.boundary=16,B.storage=12;else if(M.isVector4)B.boundary=16,B.storage=16;else if(M.isMatrix3)B.boundary=16,B.storage=48;else if(M.isMatrix4)B.boundary=16,B.storage=64;else if(M.isTexture)x0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))B.boundary=16,B.storage=M.byteLength;else x0("WebGLRenderer: Unsupported uniform value type.",M);if(L===!0)B.boundary=16,B.storage=Math.ceil(B.storage/16)*16;return B}function O(M){let L=M.target;L.removeEventListener("dispose",O),J.deleteBuffer(Z[L.id]),delete Z[L.id],delete U[L.id]}function E(){for(let M in Z)J.deleteBuffer(Z[M]);Z={},U={}}return{bind:H,update:W,dispose:E}}var QY=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),C9=null;function $Y(){if(C9===null)C9=new v7(QY,16,16,k8,_9),C9.name="DFG_LUT",C9.minFilter=G9,C9.magFilter=G9,C9.wrapS=R8,C9.wrapT=R8,C9.generateMipmaps=!1,C9.needsUpdate=!0;return C9}class GK{constructor(J={}){let{canvas:Q=YU(),context:$=null,depth:K=!0,stencil:Z=!1,alpha:U=!1,antialias:H=!1,premultipliedAlpha:W=!0,preserveDrawingBuffer:X=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:Y=!1,outputBufferType:F=L9}=J;this.isWebGLRenderer=!0;let N;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");N=$.getContextAttributes().alpha}else N=U;let V=F,k=new Set([sQ,nQ,cQ]),O=new Set([L9,$8,C6,M8,dQ,lQ]),E=new Uint32Array(4),M=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]},B=null,z=null,_=[],D=[],R=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=z9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,v=!1,S=null,w=null,x=null,T=null;this._outputColorSpace=$9;let d=0,a=0,b=null,K0=-1,g=null,n=new AJ,o=new AJ,U0=null,c=new I0(0),s=0,Q0=Q.width,H0=Q.height,G0=1,F0=null,b0=null,y0=new AJ(0,0,Q0,H0),S0=new AJ(0,0,Q0,H0),l0=!1,g0=new O8,i0=new y7,r0=!1,HJ=!1,FJ=new qJ,o0=new y,GJ=new AJ,MJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_J=!1;function CJ(){return b===null?G0:1}let h=$;function PJ(A,f){return Q.getContext(A,f)}let t0,wJ,R0,NJ,f0,m0,TJ,C,I,p,Z0,$0,X0,N0,r,J0,E0,j,e,t,W0,q0,V0;try{let A={alpha:!0,depth:K,stencil:Z,antialias:H,premultipliedAlpha:W,preserveDrawingBuffer:X,powerPreference:q,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${VZ}`);if(Q.addEventListener("webglcontextlost",k0,!1),Q.addEventListener("webglcontextrestored",h0,!1),Q.addEventListener("webglcontextcreationerror",s0,!1),h===null){if(h=PJ("webgl2",A),h===null)if(PJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}v0()}catch(A){throw Q.removeEventListener("webglcontextlost",k0,!1),Q.removeEventListener("webglcontextrestored",h0,!1),Q.removeEventListener("webglcontextcreationerror",s0,!1),p0("WebGLRenderer: "+A.message),A}function v0(){if(t0=new Nq(h),t0.init(),W0=new oF(h,t0),wJ=new $q(h,t0,J,W0),R0=new sF(h,t0),wJ.reversedDepthBuffer&&Y)R0.buffers.depth.setReversed(!0);w=h.createFramebuffer(),x=h.createFramebuffer(),T=h.createFramebuffer(),NJ=new Dq(h),f0=new vF,m0=new iF(h,t0,R0,f0,wJ,W0,NJ),TJ=new Gq(P),C=new RW(h),q0=new Jq(h,C),I=new Eq(h,C,NJ,q0),p=new Rq(h,I,C,q0,NJ),j=new Vq(h,wJ,m0),r=new Kq(f0),Z0=new jF(P,TJ,t0,wJ,q0,r),$0=new eF(P,f0),X0=new fF,N0=new mF(t0),E0=new e5(P,TJ,R0,p,N,W),J0=new nF(P,p,wJ),V0=new JY(h,NJ,wJ,R0),e=new Qq(h,t0,NJ),t=new Oq(h,t0,NJ),NJ.programs=Z0.programs,P.capabilities=wJ,P.extensions=t0,P.properties=f0,P.renderLists=X0,P.shadowMap=J0,P.state=R0,P.info=NJ}if(V!==L9)R=new kq(V,Q.width,Q.height,H,K,Z);let w0=new FH(P,h);this.xr=w0,this.getContext=function(){return h},this.getContextAttributes=function(){return h.getContextAttributes()},this.forceContextLoss=function(){let A=t0.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=t0.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return G0},this.setPixelRatio=function(A){if(A===void 0)return;G0=A,this.setSize(Q0,H0,!1)},this.getSize=function(A){return A.set(Q0,H0)},this.setSize=function(A,f,i=!0){if(w0.isPresenting){x0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Q0=A,H0=f,Q.width=Math.floor(A*G0),Q.height=Math.floor(f*G0),i===!0)Q.style.width=A+"px",Q.style.height=f+"px";if(R!==null)R.setSize(Q.width,Q.height);this.setViewport(0,0,A,f)},this.getDrawingBufferSize=function(A){return A.set(Q0*G0,H0*G0).floor()},this.setDrawingBufferSize=function(A,f,i){Q0=A,H0=f,G0=i,Q.width=Math.floor(A*i),Q.height=Math.floor(f*i),this.setViewport(0,0,A,f)},this.setEffects=function(A){if(V===L9){p0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let f=0;f<A.length;f++)if(A[f].isOutputPass===!0){x0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(n)},this.getViewport=function(A){return A.copy(y0)},this.setViewport=function(A,f,i,u){if(A.isVector4)y0.set(A.x,A.y,A.z,A.w);else y0.set(A,f,i,u);R0.viewport(n.copy(y0).multiplyScalar(CJ()).round())},this.getScissor=function(A){return A.copy(S0)},this.setScissor=function(A,f,i,u){if(A.isVector4)S0.set(A.x,A.y,A.z,A.w);else S0.set(A,f,i,u);R0.scissor(o.copy(S0).multiplyScalar(CJ()).round())},this.getScissorTest=function(){return l0},this.setScissorTest=function(A){R0.setScissorTest(l0=A)},this.setOpaqueSort=function(A){F0=A},this.setTransparentSort=function(A){b0=A},this.getClearColor=function(A){return A.copy(E0.getClearColor())},this.setClearColor=function(){E0.setClearColor(...arguments)},this.getClearAlpha=function(){return E0.getClearAlpha()},this.setClearAlpha=function(){E0.setClearAlpha(...arguments)},this.clear=function(A=!0,f=!0,i=!0){let u=0;if(A){let l=!1;if(b!==null){let D0=b.texture.format;l=k.has(D0)}if(l){let D0=b.texture.type,_0=O.has(D0),O0=E0.getClearColor(),B0=E0.getClearAlpha(),T0=O0.r,d0=O0.g,QJ=O0.b;if(_0)E[0]=T0,E[1]=d0,E[2]=QJ,E[3]=B0,h.clearBufferuiv(h.COLOR,0,E);else M[0]=T0,M[1]=d0,M[2]=QJ,M[3]=B0,h.clearBufferiv(h.COLOR,0,M)}else u|=h.COLOR_BUFFER_BIT}if(f)u|=h.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(i)u|=h.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(u!==0)h.clear(u)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),S=A},this.dispose=function(){Q.removeEventListener("webglcontextlost",k0,!1),Q.removeEventListener("webglcontextrestored",h0,!1),Q.removeEventListener("webglcontextcreationerror",s0,!1),E0.dispose(),X0.dispose(),N0.dispose(),m0.dispose(),f0.dispose(),TJ.dispose(),p.dispose(),I.dispose(),q0.dispose(),V0.dispose(),Z0.dispose(),w0.dispose(),w0.removeEventListener("sessionstart",_K),w0.removeEventListener("sessionend",PK),X8.stop()};function k0(A){A.preventDefault(),L6("WebGLRenderer: Context Lost."),v=!0}function h0(){L6("WebGLRenderer: Context Restored."),v=!1;let A=NJ.autoReset,f=J0.enabled,i=J0.autoUpdate,u=J0.needsUpdate,l=J0.type;v0(),NJ.autoReset=A,J0.enabled=f,J0.autoUpdate=i,J0.needsUpdate=u,J0.type=l}function s0(A){p0("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function L0(A){let f=A.target;f.removeEventListener("dispose",L0),EJ(f)}function EJ(A){gJ(A),f0.remove(A)}function gJ(A){let f=f0.get(A).programs;if(f!==void 0){if(f.forEach(function(i){Z0.releaseProgram(i)}),A.isShaderMaterial)Z0.releaseShaderCache(A)}}this.renderBufferDirect=function(A,f,i,u,l,D0){if(f===null)f=MJ;let _0=l.isMesh&&l.matrixWorld.determinantAffine()<0,O0=zH(A,f,i,u,l);R0.setMaterial(u,_0);let B0=i.index,T0=1;if(u.wireframe===!0){if(B0=I.getWireframeAttribute(i),B0===void 0)return;T0=2}let d0=i.drawRange,QJ=i.attributes.position,P0=d0.start*T0,$J=(d0.start+d0.count)*T0;if(D0!==null)P0=Math.max(P0,D0.start*T0),$J=Math.min($J,(D0.start+D0.count)*T0);if(B0!==null)P0=Math.max(P0,0),$J=Math.min($J,B0.count);else if(QJ!==void 0&&QJ!==null)P0=Math.max(P0,0),$J=Math.min($J,QJ.count);let jJ=$J-P0;if(jJ<0||jJ===1/0)return;q0.setup(l,u,O0,i,B0);let RJ,OJ=e;if(B0!==null)RJ=C.get(B0),OJ=t,OJ.setIndex(RJ);if(l.isMesh)if(u.wireframe===!0)R0.setLineWidth(u.wireframeLinewidth*CJ()),OJ.setMode(h.LINES);else OJ.setMode(h.TRIANGLES);else if(l.isLine){let dJ=u.linewidth;if(dJ===void 0)dJ=1;if(R0.setLineWidth(dJ*CJ()),l.isLineSegments)OJ.setMode(h.LINES);else if(l.isLineLoop)OJ.setMode(h.LINE_LOOP);else OJ.setMode(h.LINE_STRIP)}else if(l.isPoints)OJ.setMode(h.POINTS);else if(l.isSprite)OJ.setMode(h.TRIANGLES);if(l.isBatchedMesh)if(!t0.get("WEBGL_multi_draw")){let{_multiDrawStarts:dJ,_multiDrawCounts:C0,_multiDrawCount:aJ}=l,XJ=B0?C.get(B0).bytesPerElement:1,q8=f0.get(u).currentProgram.getUniforms();for(let lJ=0;lJ<aJ;lJ++)q8.setValue(h,"_gl_DrawID",lJ),OJ.render(dJ[lJ]/XJ,C0[lJ])}else OJ.renderMultiDraw(l._multiDrawStarts,l._multiDrawCounts,l._multiDrawCount);else if(l.isInstancedMesh)OJ.renderInstances(P0,jJ,l.count);else if(i.isInstancedBufferGeometry){let dJ=i._maxInstanceCount!==void 0?i._maxInstanceCount:1/0,C0=Math.min(i.instanceCount,dJ);OJ.renderInstances(P0,jJ,C0)}else OJ.render(P0,jJ)};function w9(A,f,i,u){if(S!==null&&A.isNodeMaterial)S.setObject(u,A);if(r0===!0)r.setState(A,i,!1);if(A.transparent===!0&&A.side===SJ&&A.forceSinglePass===!1)A.side=sJ,A.needsUpdate=!0,W6(A,f,u),A.side=J8,A.needsUpdate=!0,W6(A,f,u),A.side=SJ;else W6(A,f,u)}this.compile=function(A,f,i=null){if(i===null)i=A;if(S!==null)S.renderStart(A,f,i);if(z=N0.get(i),z.init(f),D.push(z),i.traverseVisible(function(l){if(l.isLight&&l.layers.test(f.layers)){if(z.pushLight(l),l.castShadow)z.pushShadow(l)}}),A!==i)A.traverseVisible(function(l){if(l.isLight&&l.layers.test(f.layers)){if(z.pushLight(l),l.castShadow)z.pushShadow(l)}});if(z.setupLights(),S!==null)S.updateLights(z.state.lightsArray);if(HJ=this.localClippingEnabled,r0=r.init(this.clippingPlanes,HJ),r0===!0)r.setGlobalState(this.clippingPlanes,f);if(S!==null)J0.render(z.state.shadowsArray,i,f);let u=new Set;if(A.traverse(function(l){if(!(l.isMesh||l.isPoints||l.isLine||l.isSprite))return;let D0=l.material;if(D0)if(Array.isArray(D0))for(let _0=0;_0<D0.length;_0++){let O0=D0[_0];w9(O0,i,f,l),u.add(O0)}else w9(D0,i,f,l),u.add(D0)}),z=D.pop(),S!==null)S.renderEnd();return u},this.compileAsync=function(A,f,i=null){let u=this.compile(A,f,i);return new Promise((l)=>{function D0(){if(u.forEach(function(_0){let B0=f0.get(_0).currentProgram;if(B0===void 0||B0.isReady())u.delete(_0)}),u.size===0){l(A);return}setTimeout(D0,10)}if(t0.get("KHR_parallel_shader_compile")!==null)D0();else setTimeout(D0,10)})};let $Q=null;function IH(A){if($Q)$Q(A)}function _K(){X8.stop()}function PK(){X8.start()}let X8=new iU;if(X8.setAnimationLoop(IH),typeof self<"u")X8.setContext(self);this.setAnimationLoop=function(A){$Q=A,w0.setAnimationLoop(A),A===null?X8.stop():X8.start()},w0.addEventListener("sessionstart",_K),w0.addEventListener("sessionend",PK),this.render=function(A,f){if(f!==void 0&&f.isCamera!==!0){p0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(S!==null)S.renderStart(A,f);let i=w0.enabled===!0&&w0.isPresenting===!0,u=R!==null&&(b===null||i)&&R.begin(P,b);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(f.parent===null&&f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(w0.enabled===!0&&w0.isPresenting===!0&&(R===null||R.isCompositing()===!1)){if(w0.cameraAutoUpdate===!0)w0.updateCamera(f);f=w0.getCamera()}if(A.isScene===!0)A.onBeforeRender(P,A,f,b);if(z=N0.get(A,D.length),z.init(f),z.state.textureUnits=m0.getTextureUnits(),D.push(z),FJ.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),f.isArrayCamera)i0.setFromArrayCamera(f);else g0.setFromProjectionMatrix(FJ,w$,f.reversedDepth);if(HJ=this.localClippingEnabled,r0=r.init(this.clippingPlanes,HJ),B=X0.get(A,_.length),B.init(),_.push(B),this.info.render.frame++,w0.enabled===!0&&w0.isPresenting===!0){let _0=P.xr.getDepthSensingMesh();if(_0!==null)KQ(_0,f,-1/0,P.sortObjects)}if(KQ(A,f,0,P.sortObjects),B.finish(),S!==null)S.updateLights(z.state.lightsArray);if(P.sortObjects===!0)B.sort(F0,b0);if(_J=w0.enabled===!1||w0.isPresenting===!1||w0.hasDepthSensing()===!1,_J)E0.addToRenderList(B,A);if(this.info.autoReset===!0)this.info.reset();if(r0===!0)r.beginShadows();let l=z.state.shadowsArray;if(J0.render(l,A,f),r0===!0)r.endShadows();if((u&&R.hasRenderPass())===!1){let{opaque:_0,transmissive:O0}=B;if(z.setupLights(),f.isArrayCamera){let B0=f.cameras;if(O0.length>0)for(let T0=0,d0=B0.length;T0<d0;T0++){let QJ=B0[T0];TK(_0,O0,A,QJ)}if(_J)E0.render(A);for(let T0=0,d0=B0.length;T0<d0;T0++){let QJ=B0[T0];CK(B,A,QJ,QJ.viewport)}}else{if(O0.length>0)TK(_0,O0,A,f);if(_J)E0.render(A);CK(B,A,f)}}if(b!==null&&a===0)m0.updateMultisampleRenderTarget(b),m0.updateRenderTargetMipmap(b);if(u)R.end(P);if(A.isScene===!0)A.onAfterRender(P,A,f);if(q0.resetDefaultState(),K0=-1,g=null,D.pop(),D.length>0){if(z=D[D.length-1],m0.setTextureUnits(z.state.textureUnits),r0===!0)r.setGlobalState(P.clippingPlanes,z.state.camera)}else z=null;if(_.pop(),_.length>0)B=_[_.length-1];else B=null;if(S!==null)S.renderEnd()};function KQ(A,f,i,u){if(A.visible===!1)return;if(A.layers.test(f.layers)){if(A.isGroup)i=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(f)}else if(A.isLight){if(z.pushLight(A),A.castShadow)z.pushShadow(A)}else if(A.isSprite){let _0=f.isArrayCamera?i0:g0;if(!A.frustumCulled||A.intersectsFrustum(_0)){if(u)GJ.setFromMatrixPosition(A.matrixWorld).applyMatrix4(FJ);let O0=p.update(A),B0=A.material;if(B0.visible)B.push(A,O0,B0,i,GJ.z,null,f)}}else if(A.isMesh||A.isLine||A.isPoints){let _0=f.isArrayCamera?i0:g0;if(!A.frustumCulled||A.intersectsFrustum(_0)){let O0=p.update(A),B0=A.material;if(u){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();GJ.copy(A.boundingSphere.center)}else{if(O0.boundingSphere===null)O0.computeBoundingSphere();GJ.copy(O0.boundingSphere.center)}GJ.applyMatrix4(A.matrixWorld).applyMatrix4(FJ)}if(Array.isArray(B0)){let T0=O0.groups;for(let d0=0,QJ=T0.length;d0<QJ;d0++){let P0=T0[d0],$J=B0[P0.materialIndex];if($J&&$J.visible)B.push(A,O0,$J,i,GJ.z,P0,f)}}else if(B0.visible)B.push(A,O0,B0,i,GJ.z,null,f)}}}let D0=A.children;for(let _0=0,O0=D0.length;_0<O0;_0++)KQ(D0[_0],f,i,u)}function CK(A,f,i,u){let{opaque:l,transmissive:D0,transparent:_0}=A;if(z.setupLightsView(i),r0===!0)r.setGlobalState(P.clippingPlanes,i);if(u)R0.viewport(n.copy(u));if(l.length>0)u6(l,f,i);if(D0.length>0)u6(D0,f,i);if(_0.length>0)u6(_0,f,i);R0.buffers.depth.setTest(!0),R0.buffers.depth.setMask(!0),R0.buffers.color.setMask(!0),R0.setPolygonOffset(!1)}function TK(A,f,i,u){if((i.isScene===!0?i.overrideMaterial:null)!==null)return;if(z.state.transmissionRenderTarget[u.id]===void 0){let P0=t0.has("EXT_color_buffer_half_float")||t0.has("EXT_color_buffer_float");z.state.transmissionRenderTarget[u.id]=new N9(1,1,{generateMipmaps:!0,type:P0?_9:L9,minFilter:Q8,samples:Math.max(4,wJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:KJ.workingColorSpace})}let D0=z.state.transmissionRenderTarget[u.id],_0=u.viewport||n;D0.setSize(_0.z*P.transmissionResolutionScale,_0.w*P.transmissionResolutionScale);let O0=P.getRenderTarget(),B0=P.getActiveCubeFace(),T0=P.getActiveMipmapLevel();if(P.setRenderTarget(D0),P.getClearColor(c),s=P.getClearAlpha(),s<1)P.setClearColor(16777215,0.5);if(P.clear(),_J)E0.render(i);let d0=P.toneMapping;P.toneMapping=z9;let QJ=u.viewport;if(u.viewport!==void 0)u.viewport=void 0;if(z.setupLightsView(u),r0===!0)r.setGlobalState(P.clippingPlanes,u);if(u6(A,i,u),m0.updateMultisampleRenderTarget(D0),m0.updateRenderTargetMipmap(D0),t0.has("WEBGL_multisampled_render_to_texture")===!1){let P0=!1;for(let $J=0,jJ=f.length;$J<jJ;$J++){let RJ=f[$J],{object:OJ,geometry:dJ,material:C0,group:aJ}=RJ;if(C0.side===SJ&&OJ.layers.test(u.layers)){let XJ=C0.side;C0.side=sJ,C0.needsUpdate=!0,SK(OJ,i,u,dJ,C0,aJ),C0.side=XJ,C0.needsUpdate=!0,P0=!0}}if(P0===!0)m0.updateMultisampleRenderTarget(D0),m0.updateRenderTargetMipmap(D0)}if(P.setRenderTarget(O0,B0,T0),P.setClearColor(c,s),QJ!==void 0)u.viewport=QJ;P.toneMapping=d0}function u6(A,f,i){let u=f.isScene===!0?f.overrideMaterial:null;for(let l=0,D0=A.length;l<D0;l++){let _0=A[l],{object:O0,geometry:B0,group:T0}=_0,d0=_0.material;if(d0.allowOverride===!0&&u!==null)d0=u;if(O0.layers.test(i.layers))SK(O0,f,i,B0,d0,T0)}}function SK(A,f,i,u,l,D0){if(S!==null&&l.isNodeMaterial)S.setObject(A,l);if(A.onBeforeRender(P,f,i,u,l,D0),A.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),l.onBeforeRender(P,f,i,u,A,D0),l.transparent===!0&&l.side===SJ&&l.forceSinglePass===!1)l.side=sJ,l.needsUpdate=!0,P.renderBufferDirect(i,f,u,l,A,D0),l.side=J8,l.needsUpdate=!0,P.renderBufferDirect(i,f,u,l,A,D0),l.side=SJ;else P.renderBufferDirect(i,f,u,l,A,D0);A.onAfterRender(P,f,i,u,l,D0)}function wK(A){let f=0;for(let i of A)if(i.texture!==null)f++;return f}function W6(A,f,i){if(f.isScene!==!0)f=MJ;let u=f0.get(A),l=z.state.lights,D0=z.state.shadowsArray,_0=l.state.version,O0=Z0.getParameters(A,l.state,D0,f,i,z.state.lightProbeGridArray),B0=Z0.getProgramCacheKey(O0),T0=u.programs;u.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?f.environment:null,u.fog=f.fog;let d0=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(u.envMap=TJ.get(A.envMap||u.environment,d0),u.envMapRotation=u.environment!==null&&A.envMap===null?f.environmentRotation:A.envMapRotation,T0===void 0)A.addEventListener("dispose",L0),T0=new Map,u.programs=T0,u.programVariants=new Map;let QJ=T0.get(B0);if(QJ!==void 0){if(u.currentProgram===QJ&&u.lightsStateVersion===_0)return vK(A,O0),QJ}else{if(O0.uniforms=Z0.getUniforms(A),S!==null&&A.isNodeMaterial)S.build(A,i,O0);A.onBeforeCompile(O0,P),QJ=Z0.acquireProgram(O0,B0),T0.set(B0,QJ),u.uniforms=O0.uniforms}let P0=u.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)P0.clippingPlanes=r.uniform;if(vK(A,O0),u.needsLights=PH(A),u.lightsStateVersion=_0,u.needsLights)P0.ambientLightColor.value=l.state.ambient,P0.lightProbe.value=l.state.probe,P0.sunLights.value=l.state.sun,P0.sunLightShadows.value=l.state.sunShadow,P0.directionalLights.value=l.state.directional,P0.directionalLightShadows.value=l.state.directionalShadow,P0.spotLights.value=l.state.spot,P0.spotLightShadows.value=l.state.spotShadow,P0.rectAreaLights.value=l.state.rectArea,P0.ltc_1.value=l.state.rectAreaLTC1,P0.ltc_2.value=l.state.rectAreaLTC2,P0.pointLights.value=l.state.point,P0.pointLightShadows.value=l.state.pointShadow,P0.hemisphereLights.value=l.state.hemi,P0.sunShadowMatrix.value=l.state.sunShadowMatrix,P0.sunShadowCascade.value=l.state.sunShadowCascade,P0.directionalShadowMatrix.value=l.state.directionalShadowMatrix,P0.spotLightMatrix.value=l.state.spotLightMatrix,P0.spotLightMap.value=l.state.spotLightMap,P0.pointShadowMatrix.value=l.state.pointShadowMatrix;return u.numLightProbeGrids=wK(z.state.lightProbeGridArray),u.currentProgram=QJ,u.uniformsList=null,QJ}function AH(A,f,i,u,l){let D0=f0.get(A),_0=D0.currentProgram.id+","+u+","+l,O0=D0.programVariants.get(_0);if(O0===void 0)O0=W6(A,f,i),D0.programVariants.set(_0,O0);else D0.currentProgram=O0,D0.uniformsList=null,D0.outputColorSpace=u,D0.toneMapping=l;return O0}function jK(A){if(A.uniformsList===null){let f=A.currentProgram.getUniforms();A.uniformsList=p6.seqWithValue(f.seq,A.uniforms)}return A.uniformsList}function vK(A,f){let i=f0.get(A);i.outputColorSpace=f.outputColorSpace,i.batching=f.batching,i.batchingColor=f.batchingColor,i.instancing=f.instancing,i.instancingColor=f.instancingColor,i.instancingMorph=f.instancingMorph,i.skinning=f.skinning,i.morphTargets=f.morphTargets,i.morphNormals=f.morphNormals,i.morphColors=f.morphColors,i.morphTargetsCount=f.morphTargetsCount,i.numClippingPlanes=f.numClippingPlanes,i.numIntersection=f.numClipIntersection,i.vertexAlphas=f.vertexAlphas,i.vertexTangents=f.vertexTangents,i.toneMapping=f.toneMapping}function zH(A,f,i,u,l){if(f.isScene!==!0)f=MJ;m0.resetTextureUnits();let D0=f.fog,_0=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?f.environment:null,O0=b===null?P.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:KJ.workingColorSpace,B0=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,T0=TJ.get(u.envMap||_0,B0),d0=u.vertexColors===!0&&!!i.attributes.color&&i.attributes.color.itemSize===4,QJ=!!i.attributes.tangent&&(!!u.normalMap||u.anisotropy>0),P0=!!i.morphAttributes.position,$J=!!i.morphAttributes.normal,jJ=!!i.morphAttributes.color,RJ=z9;if(u.toneMapped){if(b===null||b.isXRRenderTarget===!0)RJ=P.toneMapping}let OJ=i.morphAttributes.position||i.morphAttributes.normal||i.morphAttributes.color,dJ=OJ!==void 0?OJ.length:0,C0=f0.get(u),aJ=z.state.lights;if(r0===!0){if(HJ===!0||A!==g){let IJ=A===g&&u.id===K0;r.setState(u,A,IJ)}}let XJ=!1,q8=!1;if(u.version===C0.__version){if(C0.needsLights&&C0.lightsStateVersion!==aJ.state.version)XJ=!0;else if(l.isBatchedMesh&&C0.batching===!1)XJ=!0;else if(!l.isBatchedMesh&&C0.batching===!0)XJ=!0;else if(l.isBatchedMesh&&C0.batchingColor===!0&&l._colorsTexture===null)XJ=!0;else if(l.isBatchedMesh&&C0.batchingColor===!1&&l._colorsTexture!==null)XJ=!0;else if(l.isInstancedMesh&&C0.instancing===!1)XJ=!0;else if(!l.isInstancedMesh&&C0.instancing===!0)XJ=!0;else if(l.isSkinnedMesh&&C0.skinning===!1)XJ=!0;else if(!l.isSkinnedMesh&&C0.skinning===!0)XJ=!0;else if(l.isInstancedMesh&&C0.instancingColor===!0&&l.instanceColor===null)XJ=!0;else if(l.isInstancedMesh&&C0.instancingColor===!1&&l.instanceColor!==null)XJ=!0;else if(l.isInstancedMesh&&C0.instancingMorph===!0&&l.morphTexture===null)XJ=!0;else if(l.isInstancedMesh&&C0.instancingMorph===!1&&l.morphTexture!==null)XJ=!0;else if(C0.envMap!==T0)XJ=!0;else if(u.fog===!0&&C0.fog!==D0)XJ=!0;else if(C0.numClippingPlanes!==void 0&&(C0.numClippingPlanes!==r.numPlanes||C0.numIntersection!==r.numIntersection))XJ=!0;else if(C0.vertexAlphas!==d0)XJ=!0;else if(C0.vertexTangents!==QJ)XJ=!0;else if(C0.morphTargets!==P0)XJ=!0;else if(C0.morphNormals!==$J)XJ=!0;else if(C0.morphColors!==jJ)XJ=!0;else if(C0.morphTargetsCount!==dJ)XJ=!0;else if(C0.numLightProbeGrids!==wK(z.state.lightProbeGridArray))XJ=!0;else if(C0.outputColorSpace!==O0||C0.toneMapping!==RJ)q8=!0}else XJ=!0,C0.__version=u.version;let lJ=C0.currentProgram;if(XJ===!0||q8===!0){if(lJ=q8===!0?AH(u,f,l,O0,RJ):W6(u,f,l),S&&u.isNodeMaterial)S.onUpdateProgram(u,lJ,C0)}let d6=!1,i9=!1,F8=!1,WJ=lJ.getUniforms(),uJ=C0.uniforms;if(R0.useProgram(lJ.program))d6=!0,i9=!0,F8=!0;if(u.id!==K0)K0=u.id,i9=!0;if(d6||g!==A){if(R0.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();WJ.setValue(h,"projectionMatrix",A.projectionMatrix),WJ.setValue(h,"viewMatrix",A.matrixWorldInverse);let pJ=WJ.map.cameraPosition;if(pJ!==void 0)pJ.setValue(h,o0.setFromMatrixPosition(A.matrixWorld));if(wJ.logarithmicDepthBuffer)WJ.setValue(h,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(u.isMeshPhongMaterial||u.isMeshToonMaterial||u.isMeshLambertMaterial||u.isMeshBasicMaterial||u.isMeshStandardMaterial||u.isShaderMaterial)WJ.setValue(h,"isOrthographic",A.isOrthographicCamera===!0);if(g!==A)g=A,i9=!0,F8=!0}if(C0.needsLights){if(aJ.state.sunShadowMap.length>0)WJ.setValue(h,"sunShadowMap",aJ.state.sunShadowMap,m0);if(aJ.state.directionalShadowMap.length>0)WJ.setValue(h,"directionalShadowMap",aJ.state.directionalShadowMap,m0);if(aJ.state.spotShadowMap.length>0)WJ.setValue(h,"spotShadowMap",aJ.state.spotShadowMap,m0);if(aJ.state.pointShadowMap.length>0)WJ.setValue(h,"pointShadowMap",aJ.state.pointShadowMap,m0)}if(l.isSkinnedMesh){WJ.setOptional(h,l,"bindMatrix"),WJ.setOptional(h,l,"bindMatrixInverse");let IJ=l.skeleton;if(IJ){if(IJ.boneTexture===null)IJ.computeBoneTexture();WJ.setValue(h,"boneTexture",IJ.boneTexture,m0)}}if(l.isBatchedMesh){if(WJ.setOptional(h,l,"batchingTexture"),WJ.setValue(h,"batchingTexture",l._matricesTexture,m0),WJ.setOptional(h,l,"batchingIdTexture"),WJ.setValue(h,"batchingIdTexture",l._indirectTexture,m0),WJ.setOptional(h,l,"batchingColorTexture"),l._colorsTexture!==null)WJ.setValue(h,"batchingColorTexture",l._colorsTexture,m0)}let V9=i.morphAttributes;if(V9.position!==void 0||V9.normal!==void 0||V9.color!==void 0)j.update(l,i,lJ);if(i9||C0.receiveShadow!==l.receiveShadow)C0.receiveShadow=l.receiveShadow,WJ.setValue(h,"receiveShadow",l.receiveShadow);if((u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial)&&u.envMap===null&&f.environment!==null)uJ.envMapIntensity.value=f.environmentIntensity;if(uJ.dfgLUT!==void 0)uJ.dfgLUT.value=$Y();if(i9){if(WJ.setValue(h,"toneMappingExposure",P.toneMappingExposure),C0.needsLights)_H(uJ,F8);if(D0&&u.fog===!0)$0.refreshFogUniforms(uJ,D0);if($0.refreshMaterialUniforms(uJ,u,G0,H0,z.state.transmissionRenderTarget[A.id]),C0.needsLights&&C0.numLightProbeGrids>0){let IJ=L,pJ=0;for(let j9 of z.state.lightProbeGridArray){if(j9.texture===null)continue;IJ.textures[pJ]=j9.texture,IJ.min[pJ]=j9.boundingBox.min,IJ.max[pJ]=j9.boundingBox.max,IJ.resolution[pJ]=j9.resolution,pJ++}for(let j9 in IJ)IJ[j9].length=pJ;uJ.probesSH.value=IJ.textures,uJ.probesMin.value=IJ.min,uJ.probesMax.value=IJ.max,uJ.probesResolution.value=IJ.resolution}p6.upload(h,jK(C0),uJ,m0)}if(u.isShaderMaterial&&u.uniformsNeedUpdate===!0)p6.upload(h,jK(C0),uJ,m0),u.uniformsNeedUpdate=!1;if(u.isSpriteMaterial)WJ.setValue(h,"center",l.center);if(WJ.setValue(h,"modelViewMatrix",l.modelViewMatrix),WJ.setValue(h,"normalMatrix",l.normalMatrix),WJ.setValue(h,"modelMatrix",l.matrixWorld),u.uniformsGroups!==void 0){let IJ=u.uniformsGroups;for(let pJ=0,j9=IJ.length;pJ<j9;pJ++){let fK=IJ[pJ];V0.update(fK,lJ),V0.bind(fK,lJ)}}return lJ}function _H(A,f){A.ambientLightColor.needsUpdate=f,A.lightProbe.needsUpdate=f,A.sunLights.needsUpdate=f,A.sunLightShadows.needsUpdate=f,A.directionalLights.needsUpdate=f,A.directionalLightShadows.needsUpdate=f,A.pointLights.needsUpdate=f,A.pointLightShadows.needsUpdate=f,A.spotLights.needsUpdate=f,A.spotLightShadows.needsUpdate=f,A.rectAreaLights.needsUpdate=f,A.hemisphereLights.needsUpdate=f}function PH(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return d},this.getActiveMipmapLevel=function(){return a},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(A,f,i){let u=f0.get(A);if(u.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,u.__autoAllocateDepthBuffer===!1)u.__useRenderToTexture=!1;f0.get(A.texture).__webglTexture=f,f0.get(A.depthTexture).__webglTexture=u.__autoAllocateDepthBuffer?void 0:i,u.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,f){let i=f0.get(A);i.__webglFramebuffer=f,i.__useDefaultFramebuffer=f===void 0},this.setRenderTarget=function(A,f=0,i=0){b=A,d=f,a=i;let u=null,l=!1,D0=!1;if(A){let O0=f0.get(A);if(O0.__useDefaultFramebuffer!==void 0){R0.bindFramebuffer(h.FRAMEBUFFER,O0.__webglFramebuffer),n.copy(A.viewport),o.copy(A.scissor),U0=A.scissorTest,R0.viewport(n),R0.scissor(o),R0.setScissorTest(U0),K0=-1;return}else if(O0.__webglFramebuffer===void 0)m0.setupRenderTarget(A);else if(O0.__hasExternalTextures)m0.rebindTextures(A,f0.get(A.texture).__webglTexture,f0.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let d0=A.depthTexture;if(O0.__boundDepthTexture!==d0){if(d0!==null&&f0.has(d0)&&(A.width!==d0.image.width||A.height!==d0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");m0.setupDepthRenderbuffer(A)}}let B0=A.texture;if(B0.isData3DTexture||B0.isDataArrayTexture||B0.isCompressedArrayTexture)D0=!0;let T0=f0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(T0[f]))u=T0[f][i];else u=T0[f];l=!0}else if(A.samples>0&&m0.useMultisampledRTT(A)===!1)u=f0.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(T0))u=T0[i];else u=T0;n.copy(A.viewport),o.copy(A.scissor),U0=A.scissorTest}else n.copy(y0).multiplyScalar(G0).floor(),o.copy(S0).multiplyScalar(G0).floor(),U0=l0;if(i!==0)u=w;if(R0.bindFramebuffer(h.FRAMEBUFFER,u))R0.drawBuffers(A,u);if(R0.viewport(n),R0.scissor(o),R0.setScissorTest(U0),l){let O0=f0.get(A.texture);h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_CUBE_MAP_POSITIVE_X+f,O0.__webglTexture,i)}else if(D0){let O0=f;for(let B0=0;B0<A.textures.length;B0++){let T0=f0.get(A.textures[B0]);h.framebufferTextureLayer(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0+B0,T0.__webglTexture,i,O0)}}else if(A!==null&&i!==0){let O0=f0.get(A.texture);h.framebufferTexture2D(h.FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,O0.__webglTexture,i)}K0=-1};function yK(A){let f=f0.get(A);if(f.__readFormat!==A.format||f.__readType!==A.type)f.__readFormat=A.format,f.__readType=A.type,f.__formatReadable=wJ.textureFormatReadable(A.format),f.__typeReadable=wJ.textureTypeReadable(A.type);return f}if(this.readRenderTargetPixels=function(A,f,i,u,l,D0,_0,O0=0){if(!(A&&A.isWebGLRenderTarget)){p0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B0=f0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_0!==void 0){if(B0=B0[_0],Array.isArray(B0))B0=B0[0]}if(B0){R0.bindFramebuffer(h.FRAMEBUFFER,B0);try{let T0=A.textures[O0],d0=T0.format,QJ=T0.type;if(A.textures.length>1)h.readBuffer(h.COLOR_ATTACHMENT0+O0);let P0=yK(T0);if(P0.__formatReadable===!1){p0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(P0.__typeReadable===!1){p0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(f>=0&&f<=A.width-u&&(i>=0&&i<=A.height-l))h.readPixels(f,i,u,l,W0.convert(d0),W0.convert(QJ),D0)}finally{let T0=b!==null?f0.get(b).__webglFramebuffer:null;R0.bindFramebuffer(h.FRAMEBUFFER,T0)}}},this.readRenderTargetPixelsAsync=async function(A,f,i,u,l,D0,_0,O0=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B0=f0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_0!==void 0){if(B0=B0[_0],Array.isArray(B0))B0=B0[0]}if(B0)if(f>=0&&f<=A.width-u&&(i>=0&&i<=A.height-l)){R0.bindFramebuffer(h.FRAMEBUFFER,B0);let T0=A.textures[O0],d0=T0.format,QJ=T0.type;if(A.textures.length>1)h.readBuffer(h.COLOR_ATTACHMENT0+O0);let P0=yK(T0);if(P0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(P0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $J=h.createBuffer();h.bindBuffer(h.PIXEL_PACK_BUFFER,$J),h.bufferData(h.PIXEL_PACK_BUFFER,D0.byteLength,h.STREAM_READ),h.readPixels(f,i,u,l,W0.convert(d0),W0.convert(QJ),0),h.bindBuffer(h.PIXEL_PACK_BUFFER,null);let jJ=b!==null?f0.get(b).__webglFramebuffer:null;R0.bindFramebuffer(h.FRAMEBUFFER,jJ);let RJ=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0);return h.flush(),await NU(h,RJ,4),h.bindBuffer(h.PIXEL_PACK_BUFFER,$J),h.getBufferSubData(h.PIXEL_PACK_BUFFER,0,D0),h.bindBuffer(h.PIXEL_PACK_BUFFER,null),h.deleteBuffer($J),h.deleteSync(RJ),D0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,f=null,i=0){let u=Math.pow(2,-i),l=Math.floor(A.image.width*u),D0=Math.floor(A.image.height*u),_0=f!==null?f.x:0,O0=f!==null?f.y:0;m0.setTexture2D(A,0),h.copyTexSubImage2D(h.TEXTURE_2D,i,0,0,_0,O0,l,D0),R0.unbindTexture()},this.copyTextureToTexture=function(A,f,i=null,u=null,l=0,D0=0){let _0,O0,B0,T0,d0,QJ,P0,$J,jJ,RJ=A.isCompressedTexture?A.mipmaps[D0]:A.image;if(i!==null)_0=i.max.x-i.min.x,O0=i.max.y-i.min.y,B0=i.isBox3?i.max.z-i.min.z:1,T0=i.min.x,d0=i.min.y,QJ=i.isBox3?i.min.z:0;else{let WJ=Math.pow(2,-l);if(_0=Math.floor(RJ.width*WJ),O0=Math.floor(RJ.height*WJ),A.isDataArrayTexture)B0=RJ.depth;else if(A.isData3DTexture)B0=Math.floor(RJ.depth*WJ);else B0=1;T0=0,d0=0,QJ=0}if(u!==null)P0=u.x,$J=u.y,jJ=u.z;else P0=0,$J=0,jJ=0;let OJ=W0.convert(f.format),dJ=W0.convert(f.type),C0;if(f.isData3DTexture)m0.setTexture3D(f,0),C0=h.TEXTURE_3D;else if(f.isDataArrayTexture||f.isCompressedArrayTexture)m0.setTexture2DArray(f,0),C0=h.TEXTURE_2D_ARRAY;else m0.setTexture2D(f,0),C0=h.TEXTURE_2D;R0.activeTexture(h.TEXTURE0),R0.pixelStorei(h.UNPACK_FLIP_Y_WEBGL,f.flipY),R0.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),R0.pixelStorei(h.UNPACK_ALIGNMENT,f.unpackAlignment);let aJ=R0.getParameter(h.UNPACK_ROW_LENGTH),XJ=R0.getParameter(h.UNPACK_IMAGE_HEIGHT),q8=R0.getParameter(h.UNPACK_SKIP_PIXELS),lJ=R0.getParameter(h.UNPACK_SKIP_ROWS),d6=R0.getParameter(h.UNPACK_SKIP_IMAGES);R0.pixelStorei(h.UNPACK_ROW_LENGTH,RJ.width),R0.pixelStorei(h.UNPACK_IMAGE_HEIGHT,RJ.height),R0.pixelStorei(h.UNPACK_SKIP_PIXELS,T0),R0.pixelStorei(h.UNPACK_SKIP_ROWS,d0),R0.pixelStorei(h.UNPACK_SKIP_IMAGES,QJ);let i9=A.isDataArrayTexture||A.isData3DTexture,F8=f.isDataArrayTexture||f.isData3DTexture;if(A.isDepthTexture){let WJ=f0.get(A),uJ=f0.get(f),V9=f0.get(WJ.__renderTarget),IJ=f0.get(uJ.__renderTarget);R0.bindFramebuffer(h.READ_FRAMEBUFFER,V9.__webglFramebuffer),R0.bindFramebuffer(h.DRAW_FRAMEBUFFER,IJ.__webglFramebuffer);for(let pJ=0;pJ<B0;pJ++){if(i9)h.framebufferTextureLayer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,f0.get(A).__webglTexture,l,QJ+pJ),h.framebufferTextureLayer(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,f0.get(f).__webglTexture,D0,jJ+pJ);h.blitFramebuffer(T0,d0,T0+_0,d0+O0,P0,$J,P0+_0,$J+O0,h.DEPTH_BUFFER_BIT,h.NEAREST)}R0.bindFramebuffer(h.READ_FRAMEBUFFER,null),R0.bindFramebuffer(h.DRAW_FRAMEBUFFER,null)}else if(l!==0||A.isRenderTargetTexture||f0.has(A)){let WJ=f0.get(A),uJ=f0.get(f);R0.bindFramebuffer(h.READ_FRAMEBUFFER,x),R0.bindFramebuffer(h.DRAW_FRAMEBUFFER,T);for(let V9=0;V9<B0;V9++){if(i9)h.framebufferTextureLayer(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,WJ.__webglTexture,l,QJ+V9);else h.framebufferTexture2D(h.READ_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,WJ.__webglTexture,l);if(F8)h.framebufferTextureLayer(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,uJ.__webglTexture,D0,jJ+V9);else h.framebufferTexture2D(h.DRAW_FRAMEBUFFER,h.COLOR_ATTACHMENT0,h.TEXTURE_2D,uJ.__webglTexture,D0);if(l!==0)h.blitFramebuffer(T0,d0,T0+_0,d0+O0,P0,$J,P0+_0,$J+O0,h.COLOR_BUFFER_BIT,h.NEAREST);else if(F8)h.copyTexSubImage3D(C0,D0,P0,$J,jJ+V9,T0,d0,_0,O0);else h.copyTexSubImage2D(C0,D0,P0,$J,T0,d0,_0,O0)}R0.bindFramebuffer(h.READ_FRAMEBUFFER,null),R0.bindFramebuffer(h.DRAW_FRAMEBUFFER,null)}else if(F8)if(A.isDataTexture||A.isData3DTexture)h.texSubImage3D(C0,D0,P0,$J,jJ,_0,O0,B0,OJ,dJ,RJ.data);else if(f.isCompressedArrayTexture)h.compressedTexSubImage3D(C0,D0,P0,$J,jJ,_0,O0,B0,OJ,RJ.data);else h.texSubImage3D(C0,D0,P0,$J,jJ,_0,O0,B0,OJ,dJ,RJ);else if(A.isDataTexture)h.texSubImage2D(h.TEXTURE_2D,D0,P0,$J,_0,O0,OJ,dJ,RJ.data);else if(A.isCompressedTexture)h.compressedTexSubImage2D(h.TEXTURE_2D,D0,P0,$J,RJ.width,RJ.height,OJ,RJ.data);else h.texSubImage2D(h.TEXTURE_2D,D0,P0,$J,_0,O0,OJ,dJ,RJ);if(R0.pixelStorei(h.UNPACK_ROW_LENGTH,aJ),R0.pixelStorei(h.UNPACK_IMAGE_HEIGHT,XJ),R0.pixelStorei(h.UNPACK_SKIP_PIXELS,q8),R0.pixelStorei(h.UNPACK_SKIP_ROWS,lJ),R0.pixelStorei(h.UNPACK_SKIP_IMAGES,d6),D0===0&&f.generateMipmaps===!0&&f.mipmapsAutoUpdate===!0)h.generateMipmap(C0);R0.unbindTexture()},this.initRenderTarget=function(A){if(f0.get(A).__webglFramebuffer===void 0)m0.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)m0.setTextureCube(A,0);else if(A.isData3DTexture)m0.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)m0.setTexture2DArray(A,0);else m0.setTexture2D(A,0);R0.unbindTexture()},this.resetState=function(){d=0,a=0,b=null,R0.reset(),q0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return w$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=KJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=KJ._getUnpackColorSpace()}}var K9=32,X9=-0.34,C8=0.24,kJ=0,H8=4.35;function ZJ(J){return J+0.5}function UJ(J){return-(J+0.5)}function NK(J){return J-0.5}function EK(J){return-J-0.5}function NH(J,Q,$){let K=NK(J),Z=EK(Q),U=$.originY+$.height-1;return{x:(K+0.5-$.originX)*$.tileSize,y:(U-Z+0.5)*$.tileSize}}function U6(J,Q,$){let K=$.originY+$.height-1,Z=J/$.tileSize+$.originX-0.5,U=K+0.5-Q/$.tileSize;return{x:ZJ(Z),z:UJ(U)}}function EH(J,Q){let $;switch(J){case 0:$=0;break;case 2:$=Math.PI*0.5;break;case 3:$=Math.PI;break;case 1:$=-Math.PI*0.5;break;default:$=0;break}let K=$-Q;if(K=Math.atan2(Math.sin(K),Math.cos(K)),K>=-Math.PI*0.25&&K<Math.PI*0.25)return 0;if(K>=Math.PI*0.25&&K<Math.PI*0.75)return 2;if(K<=-Math.PI*0.25&&K>-Math.PI*0.75)return 1;return 3}var n9={diorama:{pitch:0.74,dist:15.8,fov:38},scenic:{pitch:0.46,dist:12.6,fov:44},overview:{pitch:1.06,dist:24.5,fov:36}},OK=["diorama","scenic","overview"];class DK{camera;target=new y(0.5,0.3,-0.5);desiredTarget=new y(0.5,0.3,-0.5);yaw=0;desiredYaw=0;pitch=n9.diorama.pitch;desiredPitch=n9.diorama.pitch;dist=n9.diorama.dist;desiredDist=n9.diorama.dist;preset="diorama";snappedOnce=!1;raycaster=new i7;ndc=new A0;groundPlane=new Y9(new y(0,1,0),0);hitPt=new y;projScratch=new y;constructor(){this.camera=new tJ(n9.diorama.fov,1,0.4,320),this.applyCameraPose(0,0)}getYawRad(){return this.yaw}getPreset(){return this.preset}getDistance(){return this.dist}setAspect(J){this.camera.aspect=Math.max(0.2,J),this.camera.updateProjectionMatrix()}cyclePreset(){let J=OK.indexOf(this.preset);this.preset=OK[(J+1)%OK.length];let Q=n9[this.preset];return this.desiredPitch=Q.pitch,this.desiredDist=Q.dist,this.camera.fov=Q.fov,this.camera.updateProjectionMatrix(),this.preset}rotateYaw(J){this.desiredYaw+=J}tiltPitch(J){this.desiredPitch=Math.max(0.32,Math.min(1.25,this.desiredPitch+J))}zoomBy(J){this.desiredDist=Math.max(7.5,Math.min(36,this.desiredDist+J))}reset(){this.preset="diorama",this.desiredYaw=0,this.desiredPitch=n9.diorama.pitch,this.desiredDist=n9.diorama.dist,this.camera.fov=n9.diorama.fov,this.camera.updateProjectionMatrix()}snapToTile(J,Q,$=0.35){let K=ZJ(J),Z=UJ(Q);this.target.set(K,$,Z),this.desiredTarget.set(K,$,Z),this.snappedOnce=!0,this.applyCameraPose(0,0)}snapTo2DPx(J,Q,$){let K=U6(J,Q,$);this.target.set(K.x,0.35,K.z),this.desiredTarget.set(K.x,0.35,K.z),this.snappedOnce=!0,this.applyCameraPose(0,0)}update(J,Q,$,K,Z,U,H,W){let X=W.originX+2,q=W.originX+W.width-2,G=W.originY+2,Y=W.originY+W.height-2,F=Math.max(X,Math.min(q,Q)),N=Math.max(G,Math.min(Y,$));if(this.desiredTarget.set(ZJ(F),K,UJ(N)),!this.snappedOnce)this.target.copy(this.desiredTarget),this.yaw=this.desiredYaw,this.pitch=this.desiredPitch,this.dist=this.desiredDist,this.snappedOnce=!0;else{let V=1-Math.exp(-J*(Z?10:7.5)),k=1-Math.exp(-J*14);this.target.lerp(this.desiredTarget,V),this.yaw+=(this.desiredYaw-this.yaw)*k,this.pitch+=(this.desiredPitch-this.pitch)*k,this.dist+=(this.desiredDist-this.dist)*k}this.applyCameraPose(U*0.025,H*0.025)}applyCameraPose(J,Q){let $=this.dist*Math.cos(this.pitch),K=this.target.x+$*Math.sin(this.yaw)+J,Z=this.target.y+this.dist*Math.sin(this.pitch)+Q,U=this.target.z+$*Math.cos(this.yaw);this.camera.position.set(K,Z,U),this.camera.lookAt(this.target.x,this.target.y+0.15,this.target.z),this.camera.updateMatrixWorld()}viewTiles(){let J=Math.max(18,this.dist*1.65);return{w:J*Math.max(1,this.camera.aspect),h:J*1.2}}screenToGround(J,Q,$){let K=$.getBoundingClientRect();if(this.ndc.x=(J-K.left)/Math.max(1,K.width)*2-1,this.ndc.y=-((Q-K.top)/Math.max(1,K.height))*2+1,this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.groundPlane,this.hitPt))return this.hitPt;return this.target}screenToTile(J,Q,$){let K=this.screenToGround(J,Q,$);return{x:Math.round(NK(K.x)),y:Math.round(EK(K.z))}}screenToWorldPx(J,Q,$,K){let Z=this.screenToGround(J,Q,$);return NH(Z.x,Z.z,K)}projectWorldToClient(J,Q,$,K){return this.projScratch.set(J,Q,$).project(this.camera),{x:K.left+(this.projScratch.x*0.5+0.5)*K.width,y:K.top+(-this.projScratch.y*0.5+0.5)*K.height,visible:this.projScratch.z>=-1&&this.projScratch.z<=1}}}var KY=["✎ •","✎ ••","✎ •••"];function ZY(){let J=new e0(0.032,0.032,1.25,6),Q=new yJ(0.14,0.42,7),$=new e0(0.06,0.06,0.08,6),K=new Y0({color:8145444,roughness:0.8}),Z=new Y0({color:14923867,roughness:0.9}),U=new Y0({color:14427686,roughness:0.6}),H=new z0(0.85,0.14,0.32),W=new e0(0.035,0.04,0.56,6),X=new z0(0.06,0.06,0.42),q=new e0(0.11,0.11,0.12,8),G=new Y0({color:889992,roughness:0.45,metalness:0.3}),Y=new Y0({color:16096779,roughness:0.35,metalness:0.65}),F=new Y0({color:1976635,roughness:0.85}),N=new VJ(0.24,12,10),V=new P9(0.34,0.045,6,18),k=new Y0({color:16777215,emissive:16708551,emissiveIntensity:0.55,roughness:0.2}),O=new Y0({color:14427686,emissive:15680580,emissiveIntensity:0.55,roughness:0.25});return{geos:[J,Q,$,H,W,X,q,N,V],mats:[K,Z,U,G,Y,F,k,O],broomShaftGeo:J,broomTailGeo:Q,broomTieGeo:$,woodMat:K,strawMat:Z,redMat:U,scooterDeckGeo:H,scooterStemGeo:W,scooterBarGeo:X,scooterWheelGeo:q,tealMat:G,brassMat:Y,wheelMat:F,orbCoreGeo:N,orbRingGeo:V,orbWhiteMat:k,orbRedMat:O}}function UY(J){let Q=new j0,$=new m(J.broomShaftGeo,J.woodMat);$.rotation.z=Math.PI/2;let K=new m(J.broomTailGeo,J.strawMat);K.rotation.z=Math.PI/2,K.position.set(-0.62,0,0);let Z=new m(J.broomTieGeo,J.redMat);return Z.rotation.z=Math.PI/2,Z.position.set(-0.42,0,0),Q.add($,K,Z),Q}function HY(J){let Q=new j0,$=new m(J.scooterDeckGeo,J.tealMat);$.position.set(0,0.14,0);let K=new m(J.scooterStemGeo,J.brassMat);K.position.set(0.32,0.42,0);let Z=new m(J.scooterBarGeo,J.brassMat);Z.position.set(0.32,0.68,0);let U=new m(J.scooterWheelGeo,J.wheelMat);U.rotation.x=Math.PI/2,U.position.set(-0.32,0.11,0);let H=new m(J.scooterWheelGeo,J.wheelMat);return H.rotation.x=Math.PI/2,H.position.set(0.32,0.11,0),Q.add($,K,Z,U,H),Q}function WY(J){let Q=new j0,$=new m(J.orbCoreGeo,J.orbWhiteMat),K=new m(J.orbRingGeo,J.orbRedMat);return K.rotation.x=Math.PI/2,Q.add($,K),Q}function XY(J){switch(J){case 2:return 0;case 1:return Math.PI;case 3:return Math.PI/2;case 0:return-Math.PI/2;default:return 0}}class VK{textures;group=new j0;busPassengers=[];cablePassengers=[];pool=[];labels=[];activeCount=0;shadowGeo=new B9(0.34,14);shadowMat=new n0({color:592656,transparent:!0,opacity:0.34,depthWrite:!1});fallbackMat=new n0({color:16111470,side:SJ});rideAssets=ZY();constructor(J){this.textures=J;this.group.name="Characters3D",this.shadowGeo.rotateX(-Math.PI/2)}allocSlot(J){let Q=this.pool[J];if(!Q){let $=new j0,K=new hJ(1.06,1.06),Z=new m(K,this.fallbackMat);Z.castShadow=!0,Z.position.set(0,0.54,0);let U=new m(this.shadowGeo,this.shadowMat);U.position.set(0,0.02,0);let H=new j0,W=UY(this.rideAssets),X=HY(this.rideAssets),q=WY(this.rideAssets);W.visible=!1,X.visible=!1,q.visible=!1,H.add(W,X,q),$.add(U,H,Z),this.group.add($),Q={root:$,spriteMesh:Z,spriteGeo:K,shadowMesh:U,rideGroup:H,broomMesh:W,scooterMesh:X,orbMesh:q,lastKey:""},this.pool.push(Q)}return Q.root.visible=!0,Q}groundElevation(J,Q,$){if(!$)return kJ;let K=Math.round(J),Z=Math.round(Q);if(J9($,K,Z)!=="B")return kJ;let H=(V)=>V!=="W"&&V!=="B"&&V!=="R",W=J-K+0.5,X=Q-Z+0.5,q=H(J9($,K,Z+1)),G=H(J9($,K,Z-1)),Y=H(J9($,K-1,Z)),F=H(J9($,K+1,Z)),N=1;if(q)N=Math.min(N,Math.max(0.08,1-X));if(G)N=Math.min(N,Math.max(0.08,X));if(Y)N=Math.min(N,Math.max(0.08,W));if(F)N=Math.min(N,Math.max(0.08,1-W));return kJ+C8*N}update(J,Q,$){let{now:K,skins:Z,sprites:U,entities:H,local:W,renderX:X,renderY:q,myName:G,mySkinIdx:Y,myVehicle:F,myTyping:N,mySitting:V,dialogueOpen:k,transport:O,busSystem:E,easterEggs:M,tilemap:L}=J,B=L?.getData()??null,z=Math.max(1,Z.length);this.activeCount=0,this.labels.length=0,this.busPassengers.length=0,this.cablePassengers.length=0;let _=(R,P,v,S,w,x,T,d,a,b,K0,g,n,o,U0,c,s)=>{let Q0=this.allocSlot(this.activeCount++),H0=ZJ(R),G0=UJ(P),F0=this.groundElevation(R,P,B);Q0.root.position.set(H0,F0,G0),Q0.root.scale.setScalar(b);let b0=EH(S,Q),y0=1;if(!a&&d===0&&w&&T<0.65)y0=x?2:0;let S0=U.get(v);if(S0){let o0=this.textures.getLitAtlasMaterial(S0.img,"char");if(Q0.spriteMesh.material!==o0)Q0.spriteMesh.material=o0;let GJ=`${v}:${y0}:${b0}:${S0.sx}:${S0.sy}`;if(Q0.lastKey!==GJ)this.textures.applyCharFrameUV(Q0.spriteGeo,S0,y0,b0),Q0.lastKey=GJ}Q0.spriteMesh.rotation.y=Q;let l0=!a&&d!==0,g0=l0?Math.sin($*0.008+R)*0.05:0,i0=d===3?0.34:d===1?0.28:d===2?0.2:0,r0=a?0.16:0;if(Q0.spriteMesh.position.y=0.54+K0+i0+g0+r0,Q0.shadowMesh.visible=!a,Q0.shadowMesh.scale.setScalar(l0?1.28:Math.max(0.55,1-K0*0.35)),Q0.rideGroup.visible=l0,l0){if(Q0.rideGroup.rotation.y=XY(S),Q0.broomMesh.visible=d===1,Q0.scooterMesh.visible=d===2,Q0.orbMesh.visible=d===3,d===1)Q0.broomMesh.position.y=0.26+g0;if(d===2)Q0.scooterMesh.position.y=0.04;if(d===3)Q0.orbMesh.position.y=0.24+g0,Q0.orbMesh.rotation.y=$*0.004}let HJ=R-X,FJ=P-q;this.labels.push({wx:H0,wy:F0+1.24+K0+i0+r0,wz:G0,name:g,chat:n,isLocal:o,isNpc:U0,talking:c,thought:s,distSq:HJ*HJ+FJ*FJ})};for(let R of H.values()){if(R.isNpc&&R.sitting){let w=Z[R.skinIdx%z]?.sprite??"characters/player.png",x=K<R.chatUntil?R.chatText:"";if(R.moving){let T=DH(R.vehicle,R.stepParity);this.cablePassengers.push({lineIdx:T.lineIdx,cabinIdx:T.cabinIdx,name:R.name,sprite:w,chat:x})}else{let T=OH(R.vehicle,R.stepParity);this.busPassengers.push({busIdx:T.busIdx,seatIdx:T.seatIdx,name:R.name,sprite:w,chat:x})}continue}if(Math.abs(R.x-X)>36||Math.abs(R.y-q)>36)continue;let P=(K-R.spawnedAt)/180,v=P>=1?1:1-Math.pow(1-Math.max(0,P),3),S=Z[R.skinIdx%z]?.sprite??"characters/player.png";_(R.x,R.y,S,R.dir,R.moving,R.stepParity,R.animTime%1,R.vehicle,R.sitting,v,0,R.name,K<R.chatUntil?R.chatText:"",!1,R.isNpc,R.talking,R.thought)}if(!(Boolean(O?.hidesGroundPlayer())||Boolean(E?.isRiding()))){let R=M?M.getPlayerBouncePx(K):0,P=Z[Y%z]?.sprite??"characters/player.png";_(X,q,P,W.dir,W.moving,W.stepParity,W.stepProgress,F,V,1,R/K9,G,K<W.chatUntil?W.chatText:"",!0,!1,k,N)}for(let R=this.activeCount;R<this.pool.length;R++)this.pool[R].root.visible=!1}drawHudOverlay(J,Q,$,K,Z,U,H,W){J.setTransform(K,0,0,K,0,0),J.clearRect(0,0,Q,$);let X=this.labels.length>26?260:580;J.font="600 11px ui-monospace, SFMono-Regular, Menlo, monospace",J.textAlign="center",J.textBaseline="middle";for(let G=0;G<this.labels.length;G++){let Y=this.labels[G];if(!Y.isLocal&&!Y.chat&&Y.distSq>X)continue;let F=U.projectWorldToClient(Y.wx,Y.wy,Y.wz,Z);if(!F.visible)continue;let N=F.x-Z.left,V=F.y-Z.top;if(N<-80||N>Q+80||V<46||V>$+20)continue;let O=Math.ceil(J.measureText(Y.name).width)+10,E=16,M=Math.round(N-O/2),L=Math.round(V-E/2);if(J.fillStyle=Y.isLocal?"rgba(15, 23, 42, 0.82)":"rgba(15, 23, 42, 0.68)",J.beginPath(),J.roundRect(M,L,O,E,4),J.fill(),Y.isLocal)J.strokeStyle="rgba(250, 204, 21, 0.6)",J.lineWidth=1,J.stroke();J.fillStyle=Y.isLocal?"#fef08a":Y.isNpc?"#e0f2fe":"#bbf7d0",J.fillText(Y.name,N,V+0.5)}J.font="600 11.5px system-ui, -apple-system, sans-serif";let q=(G,Y,F,N=!1)=>{let V=F.length>52?`${F.slice(0,51)}…`:F,k=Math.ceil(J.measureText(V).width),O=Math.min(270,k+16),E=22,M=Math.round(G-O/2),L=Math.round(Y-22-12);J.fillStyle=N?"rgba(255, 251, 235, 0.96)":"rgba(255, 255, 255, 0.95)",J.strokeStyle=N?"#78350f":"rgba(15, 23, 42, 0.45)",J.lineWidth=1.25,J.beginPath(),J.roundRect(M,L,O,22,6),J.fill(),J.stroke(),J.beginPath(),J.moveTo(G-4,L+22),J.lineTo(G+4,L+22),J.lineTo(G,L+22+5),J.closePath(),J.fill(),J.fillStyle="#1c1917",J.fillText(V,G,L+11+0.5,O-10)};for(let G=0;G<this.labels.length;G++){let Y=this.labels[G],F=Y.chat?Y.chat:Y.thought?KY[Math.floor(H/350)%3]:Y.talking?"\uD83D\uDCAC …":"";if(!F)continue;let N=U.projectWorldToClient(Y.wx,Y.wy+0.12,Y.wz,Z);if(!N.visible)continue;let V=N.x-Z.left,k=N.y-Z.top;if(V<-120||V>Q+120||k<52||k>$)continue;q(V,k,F,!1)}if(W)for(let G of W){let Y=U.projectWorldToClient(G.wx,G.wy,G.wz,Z);if(!Y.visible)continue;let F=Y.x-Z.left,N=Y.y-Z.top;if(F<-120||F>Q+120||N<52||N>$)continue;q(F,N,`${G.speaker}: ${G.text}`,!0)}}dispose(){for(let J of this.pool)J.spriteGeo.dispose();this.pool.length=0,this.shadowGeo.dispose(),this.shadowMat.dispose(),this.fallbackMat.dispose();for(let J of this.rideAssets.geos)J.dispose();for(let J of this.rideAssets.mats)J.dispose()}}function qY(J){return Boolean(J&&(J.endsWith("lotus_boat.png")||J.endsWith("ice_floe.png")||J.endsWith("yukari_gap_rift.png")))}function FY(J){return Boolean(J&&(J.endsWith("ice_floe.png")||J.endsWith("lotus_boat.png")||J.endsWith("geyser_vent.png")))}function YY(J){return Boolean(J&&(J.endsWith("floating_torii.png")||J.endsWith("palanquin_anchor.png")||J.endsWith("dragon_statue.png")||J.endsWith("hisoutensoku_statue.png")||J.endsWith("hakurei_onsen.png")||J.endsWith("sunflower_arbor.png")||J.endsWith("festival_yagura.png")||J.endsWith("saigyou_gazebo.png")||J.endsWith("myouren_bell_pavilion.png")||J.endsWith("scarlet_gatehouse.png")))}function GY(J){return Boolean(J&&(J.endsWith("wooden_bench.png")||J.endsWith("torii_gate.png")||J.endsWith("garden_fence.png")||J.endsWith("festival_dango_stall.png")||J.endsWith("kingyo_stall.png")||J.endsWith("suzunaan_bookstall.png")||J.endsWith("terakoya_desk.png")||J.endsWith("outside_vending.png")||J.endsWith("ema_wish_rack.png")||J.endsWith("notice_board.png")||J.endsWith("kappa_waterwheel.png")||J.endsWith("boat_pier.png")||J.endsWith("fishing_deck.png")))}class RK{textures;group=new j0;lightAnchors=[];buildVersion=0;buildingsGroup=new j0;propsGroup=new j0;doorsGroup=new j0;clickRingMesh;clickRingMat;billboards=[];doorMats=[];doorChevrons=[];builtWorldVer=-1;builtSpriteVer=-1;builtDoorsVer=-1;shadowGeo=new B9(0.5,16);shadowMat=new n0({color:592656,transparent:!0,opacity:0.28,depthWrite:!1});ownedGeos=[];ownedMats=[];doorGeos=[];bespokeBuilder=null;onBeforeRebuild=null;constructor(J){this.textures=J;this.group.name="Entities3D",this.shadowGeo.rotateX(-Math.PI/2),this.group.add(this.buildingsGroup),this.group.add(this.propsGroup),this.group.add(this.doorsGroup);let Q=new O9(0.18,0.34,24);Q.rotateX(-Math.PI/2),this.clickRingMat=new n0({color:16777215,transparent:!0,opacity:0,side:SJ,depthWrite:!1}),this.clickRingMesh=new m(Q,this.clickRingMat),this.clickRingMesh.visible=!1,this.clickRingMesh.renderOrder=3,this.group.add(this.clickRingMesh)}setBespokeLandmarkBuilder(J,Q){this.bespokeBuilder=J,this.onBeforeRebuild=Q??null,this.builtWorldVer=-1}clearGroup(J){while(J.children.length>0)J.remove(J.children[0])}disposeOwned(){for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();this.ownedGeos.length=0,this.ownedMats.length=0}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}ensureBuilt(J,Q,$,K,Z){let U=$.loadedVersion,H=RH();if(this.builtDoorsVer!==H)this.builtDoorsVer=H,this.rebuildDoors();if(this.builtWorldVer===Z&&this.builtSpriteVer===U)return;this.builtWorldVer=Z,this.builtSpriteVer=U,this.buildVersion++,this.clearGroup(this.buildingsGroup),this.clearGroup(this.propsGroup),this.disposeOwned(),this.onBeforeRebuild?.(),this.billboards.length=0,this.lightAnchors.length=0;for(let W=0;W<J.length;W++){let X=J[W];this.buildBuilding(X,$,K)}for(let W=0;W<Q.length;W++){let X=Q[W];this.buildProp(X,$,K)}}rebuildDoors(){this.clearGroup(this.doorsGroup);for(let U of this.doorGeos)U.dispose();for(let U of this.doorMats)U.dispose();this.doorGeos.length=0,this.doorMats.length=0,this.doorChevrons.length=0;let J=[];for(let U of VH)if(U.buildingId)J.push(U.returnDoor);for(let U of MH())J.push({x:U.door.x,y:U.door.y});let Q=new hJ(0.76,0.5);Q.rotateX(-Math.PI/2);let $=new yJ(0.16,0.28,4);$.rotateX(-Math.PI/2),this.doorGeos.push(Q,$);let K=new n0({color:16436245,transparent:!0,opacity:0.3,depthWrite:!1}),Z=new n0({color:16707722,transparent:!0,opacity:0.9,depthWrite:!1});this.doorMats.push(K,Z);for(let U of J){let H=ZJ(U.x),W=UJ(U.y),X=new m(Q,K);X.position.set(H,0.02,W),X.renderOrder=2,this.doorsGroup.add(X);let q=new m($,Z);q.position.set(H,0.06,W-0.04),q.renderOrder=3,this.doorsGroup.add(q),this.doorChevrons.push(q)}}tileBaseY(J,Q,$){if(!$)return kJ;if(J9($,J,Q)==="W")return X9;return kJ}buildBuilding(J,Q,$){let K=J.sprite;if(!K)return;let Z=Q.get(K),U=ZJ(J.x+(J.offX??0)),H=UJ(J.y+(J.offY??0)),W=this.tileBaseY(J.x,J.y,$);if(this.bespokeBuilder){let R=this.bespokeBuilder(J,U,W,H,Z,this.textures);if(R){this.buildingsGroup.add(R),this.collectLightAnchor(K,U,W,H);return}}if(!Z)return;let X=J.footprint??[[0,0]],q=0,G=0,Y=0,F=0;for(let[R,P]of X){if(R<q)q=R;if(R>G)G=R;if(P<Y)Y=P;if(P>F)F=P}let N=Math.max(1,G-q+1),V=Math.max(1.4,F-Y+1),k=ZJ(J.x+(q+G)*0.5+(J.offX??0)),O=UJ(J.y+Y+(J.offY??0))+0.42,E=O-V*0.5,M=Z.w/K9,L=Z.h/K9,B=new j0;this.buildingsGroup.add(B);let z=this.trackGeo(new hJ(M,L));this.textures.applySpriteRefUV(z,Z,Boolean(J.flipX));let _=this.textures.getLitAtlasMaterial(Z.img,"bldg"),D=new m(z,_);if(D.position.set(U,W+L*0.5,O+0.04),D.castShadow=!0,D.receiveShadow=!0,B.add(D),!YY(K)){let R=this.textures.sampleBuildingPalette(K,Z),P=Math.max(1.2,Math.min(M*0.86,N*0.94)),v=Math.max(1.35,V*0.92),S=L*0.52,w=L*0.28,x=U,T=this.textures.createBuildingSideTexture(R.wallHex,!1,Math.max(1,Math.round(P*0.5)),1),d=this.textures.createBuildingSideTexture(R.roofHex,!0,Math.max(1,Math.round(P*0.65)),Math.max(1,Math.round(v*0.65))),a=this.trackMat(new Y0({map:T,roughness:0.9,metalness:0.03})),b=this.trackMat(new Y0({map:d,roughness:0.78,metalness:0.08})),K0=v+0.06,g=Math.min(E-0.04,O-0.04-K0*0.5),n=this.trackGeo(new z0(P+0.14,0.16,K0)),o=this.trackMat(new Y0({color:6709594,roughness:0.95})),U0=new m(n,o);U0.position.set(x,W+0.08,g),U0.receiveShadow=!0,B.add(U0);let c=Math.min(E-0.06,O-0.04-v*0.5),s=this.trackGeo(new z0(P,S,v)),Q0=new m(s,a);Q0.position.set(x,W+0.12+S*0.5,c),Q0.castShadow=!0,Q0.receiveShadow=!0,B.add(Q0);let H0=Math.max(0.28,Math.min(P,v)*0.28),G0=Math.max(P,v)*0.74,F0=this.trackGeo(new e0(H0,G0,w,4,1));F0.rotateY(Math.PI/4);let b0=new m(F0,b),y0=(P+0.34)/(Math.max(P,v)*1.04),S0=(v+0.12)/(Math.max(P,v)*1.04),l0=G0*Math.SQRT1_2*S0,g0=Math.min(c,O-0.04-l0);b0.scale.set(y0,1,S0),b0.position.set(x,W+0.12+S+w*0.48,g0),b0.castShadow=!0,b0.receiveShadow=!0,B.add(b0);let i0=Math.max(0.4,H0*1.35*y0),r0=this.trackGeo(new z0(i0,0.11,0.16)),HJ=this.trackMat(new Y0({color:R.accentHex,roughness:0.65})),FJ=new m(r0,HJ);FJ.position.set(x,W+0.12+S+w+0.02,g0),B.add(FJ);let o0=new m(this.shadowGeo,this.shadowMat);o0.scale.set(P*1.12,1,v*1.12),o0.position.set(x,W+0.014,E),B.add(o0)}else{let R=new m(this.shadowGeo,this.shadowMat);R.scale.set(Math.max(1.2,M*0.72),1,Math.max(1,V*0.7)),R.position.set(U,W+0.018,O-0.35),B.add(R)}this.collectLightAnchor(K,U,W,O)}buildProp(J,Q,$){let K=J.sprite;if(!K)return;let Z=Q.get(K),U=ZJ(J.x+(J.offX??0)),H=UJ(J.y+(J.offY??0)),W=this.tileBaseY(J.x,J.y,$);if(this.bespokeBuilder){let O=this.bespokeBuilder(J,U,W,H,Z,this.textures);if(O){this.propsGroup.add(O),this.collectLightAnchor(K,U,W,H);return}}if(!Z)return;let X=Z.w/K9,q=Z.h/K9,G=FY(K),Y=qY(K),F=K.endsWith("yukari_gap_rift.png"),N=this.trackGeo(new hJ(X,q));this.textures.applySpriteRefUV(N,Z,Boolean(J.flipX));let V=F?this.textures.getUnlitAtlasMaterial(Z.img,!1):this.textures.getLitAtlasMaterial(Z.img,"prop"),k=new m(N,V);if(G){if(k.rotation.x=-Math.PI/2,k.position.set(U,W+0.035,H),k.receiveShadow=!0,this.propsGroup.add(k),Y)this.billboards.push({mesh:k,baseY:W+0.035,bobs:!0,phase:J.x*0.9+J.y*0.5,flat:!0})}else{let O=GY(K),E=W+q*0.5;if(k.position.set(U,E,H),k.castShadow=!F,k.receiveShadow=!0,this.propsGroup.add(k),!F&&W>=kJ-0.05){let M=new m(this.shadowGeo,this.shadowMat);M.scale.set(Math.max(0.45,X*0.58),1,Math.max(0.38,X*0.42)),M.position.set(U,W+0.015,H),this.propsGroup.add(M)}if(!O||Y)this.billboards.push({mesh:k,baseY:E,bobs:Y,phase:J.x*0.9+J.y*0.4,flat:!1})}this.collectLightAnchor(K,U,W,H)}collectLightAnchor(J,Q,$,K){if(J.endsWith("paper_lantern_post.png"))this.lightAnchors.push({x:Q,y:$+1.35,z:K,color:16762477,intensity:1,kind:"lantern"});else if(J.endsWith("stone_lantern.png"))this.lightAnchors.push({x:Q,y:$+0.85,z:K,color:16766340,intensity:0.78,kind:"lantern"});else if(J.endsWith("autumn_bonfire.png"))this.lightAnchors.push({x:Q,y:$+0.7,z:K,color:16743209,intensity:1.5,kind:"bonfire"});else if(J.endsWith("witch_cauldron.png"))this.lightAnchors.push({x:Q,y:$+0.65,z:K,color:12616956,intensity:1.1,kind:"cauldron"});else if(J.endsWith("outside_vending.png"))this.lightAnchors.push({x:Q,y:$+1,z:K+0.25,color:8246268,intensity:1.15,kind:"vending"});else if(J.endsWith("kappa_cable_tower.png"))this.lightAnchors.push({x:Q-0.35,y:$+1.55,z:K+0.15,color:3462041,intensity:0.9,kind:"lantern"});else if(J.endsWith("festival_dango_stall.png")||J.endsWith("kingyo_stall.png")||J.endsWith("festival_yagura.png")||J.endsWith("mystia_izakaya.png"))this.lightAnchors.push({x:Q,y:$+1.5,z:K+0.2,color:16628340,intensity:1.25,kind:"stall"})}update(J,Q,$,K,Z=null){let U=Q*0.0022;for(let X=0;X<this.billboards.length;X++){let q=this.billboards[X];if(!q.flat)q.mesh.rotation.y=$;if(q.bobs)q.mesh.position.y=q.baseY+Math.sin(U+q.phase)*0.055}let H=0.55+0.35*Math.sin(Q*0.005);if(this.doorMats.length>=2)this.doorMats[0].opacity=H*0.28,this.doorMats[1].opacity=H*0.92;let W=Math.sin(Q*0.005)*0.06;for(let X=0;X<this.doorChevrons.length;X++)this.doorChevrons[X].position.y=0.05+Math.abs(W)*0.4;if(K&&J<K.until){let X=Math.max(0,Math.min(1,(K.until-J)/450)),q=0.7+(1-X)*1.15,Y=(Z?J9(Z,K.x,K.y):"")==="B"?0.27:0.035;this.clickRingMesh.visible=!0,this.clickRingMesh.position.set(ZJ(K.x),Y,UJ(K.y)),this.clickRingMesh.scale.setScalar(q),this.clickRingMat.color.setHex(K.ok?16777215:15680580),this.clickRingMat.opacity=X*0.9}else this.clickRingMesh.visible=!1}dispose(){this.clearGroup(this.buildingsGroup),this.clearGroup(this.propsGroup),this.clearGroup(this.doorsGroup),this.disposeOwned();for(let J of this.doorGeos)J.dispose();for(let J of this.doorMats)J.dispose();this.doorGeos.length=0,this.doorMats.length=0,this.shadowGeo.dispose(),this.shadowMat.dispose(),this.clickRingMesh.geometry.dispose(),this.clickRingMat.dispose()}}var NY=[15680580,16347926,16436245,2278750,3718648,6514417,14239471],EY=8,kH=180,LH=48;class kK{group=new j0;spellRings=[];spellOrbs;trailOrbs;flandreWings;rabbits=[];kois=[];dolls=[];myons=[];crows=[];periscopeGroup;wakasagiRing;dummy=new LJ;tmpColor=new I0;ownedGeos=[];ownedMats=[];constructor(){this.group.name="Fx3D";let J=this.trackGeo(new P9(1,0.055,8,28));J.rotateX(Math.PI/2);for(let O=0;O<EY;O++){let E=this.trackMat(new n0({color:16007006,transparent:!0,opacity:0,blending:iJ,depthWrite:!1})),M=new m(J,E);M.visible=!1,this.group.add(M),this.spellRings.push({mesh:M,mat:E})}let Q=this.trackGeo(new I8(0.16,0)),$=this.trackMat(new n0({color:16777215,transparent:!0,opacity:0.94,blending:iJ,depthWrite:!1}));this.spellOrbs=new E9(Q,$,kH),this.spellOrbs.frustumCulled=!1,this.spellOrbs.count=0,this.group.add(this.spellOrbs);let K=this.trackGeo(new I8(0.11,0)),Z=this.trackMat(new n0({color:16777215,transparent:!0,opacity:0.9,blending:iJ,depthWrite:!1}));this.trailOrbs=new E9(K,Z,LH),this.trailOrbs.frustumCulled=!1,this.trailOrbs.count=0,this.group.add(this.trailOrbs),this.flandreWings=new j0;let U=this.trackGeo(new I8(0.11,0)),H=this.trackMat(new n0({color:1973067})),W=this.trackGeo(new z0(1.5,0.035,0.035)),X=new m(W,H);X.position.set(0,0.72,-0.18),this.flandreWings.add(X);for(let O=-1;O<=1;O+=2)for(let E=0;E<7;E++){let M=this.trackMat(new n0({color:NY[E],transparent:!0,opacity:0.92})),L=new m(U,M);L.position.set(O*(0.28+E*0.14),0.56+Math.sin(E/6*Math.PI)*0.28,-0.2),L.scale.set(0.75,1.35,0.75),this.flandreWings.add(L)}this.flandreWings.visible=!1,this.group.add(this.flandreWings),this.periscopeGroup=new j0;let q=this.trackMat(new Y0({color:14251782,roughness:0.35,metalness:0.65})),G=this.trackMat(new n0({color:3718648})),Y=new m(this.trackGeo(new e0(0.08,0.09,0.85,8)),q);Y.position.set(0,0.4,0);let F=new m(this.trackGeo(new z0(0.24,0.18,0.18)),q);F.position.set(0.06,0.82,0);let N=new m(this.trackGeo(new VJ(0.075,8,6)),G);N.position.set(0.18,0.82,0),this.periscopeGroup.add(Y,F,N),this.periscopeGroup.visible=!1,this.group.add(this.periscopeGroup);let V=this.trackGeo(new O9(0.35,0.62,22));V.rotateX(-Math.PI/2);let k=this.trackMat(new n0({color:6809849,transparent:!0,opacity:0.78,blending:iJ,depthWrite:!1}));this.wakasagiRing=new m(V,k),this.wakasagiRing.visible=!1,this.group.add(this.wakasagiRing)}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}ensureRabbitPool(J){if(this.rabbits.length>=J)return;let Q=this.trackMat(new Y0({color:16317180,roughness:0.85})),$=this.trackMat(new Y0({color:16361684,roughness:0.8})),K=this.trackGeo(new VJ(0.18,8,6)),Z=this.trackGeo(new VJ(0.13,8,6)),U=this.trackGeo(new z0(0.05,0.22,0.05)),H=this.trackGeo(new VJ(0.07,6,5));while(this.rabbits.length<J){let W=new j0,X=new m(K,Q);X.scale.set(1.15,0.9,0.95),X.position.set(0,0.16,0),X.castShadow=!0;let q=new m(Z,Q);q.position.set(0.14,0.28,0);let G=new m(U,$);G.position.set(0.12,0.44,-0.05);let Y=new m(U,$);Y.position.set(0.12,0.44,0.05);let F=new m(H,Q);F.position.set(-0.2,0.16,0),W.add(X,q,G,Y,F),this.group.add(W),this.rabbits.push({root:W})}}ensureKoiPool(J){if(this.kois.length>=J)return;let Q=this.trackGeo(new yJ(0.11,0.42,6));Q.rotateZ(-Math.PI/2);let $=this.trackGeo(new yJ(0.09,0.18,4));$.rotateZ(Math.PI/2);while(this.kois.length<J){let K=new j0,Z=this.trackMat(new Y0({color:16347926,roughness:0.4})),U=new m(Q,Z),H=new m($,Z);H.position.set(-0.24,0,0),K.add(U,H),this.group.add(K),this.kois.push({root:K,bodyMat:Z})}}ensureDollPool(J){if(this.dolls.length>=J)return;let Q=this.trackMat(new Y0({color:16638023,roughness:0.7})),$=this.trackGeo(new yJ(0.16,0.34,8)),K=this.trackGeo(new VJ(0.11,8,6));while(this.dolls.length<J){let Z=new j0,U=this.trackMat(new Y0({color:this.dolls.length%2===0?3900150:15485081,roughness:0.7})),H=new m($,U);H.position.set(0,0.17,0);let W=new m(K,Q);W.position.set(0,0.4,0),Z.add(H,W),this.group.add(Z),this.dolls.push({root:Z})}}ensureMyonPool(J){if(this.myons.length>=J)return;let Q=this.trackGeo(new VJ(0.16,10,8)),$=this.trackMat(new n0({color:14742270,transparent:!0,opacity:0.82,blending:iJ,depthWrite:!1}));while(this.myons.length<J){let K=new m(Q,$);this.group.add(K),this.myons.push(K)}}ensureCrowPool(J){if(this.crows.length>=J)return;let Q=this.trackMat(new Y0({color:1579035,roughness:0.9})),$=this.trackGeo(new z0(0.42,0.12,0.18)),K=this.trackGeo(new z0(0.22,0.04,0.46));while(this.crows.length<J){let Z=new j0,U=new m($,Q),H=new m(K,Q);H.position.set(0,0.02,-0.26);let W=new m(K,Q);W.position.set(0,0.02,0.26),Z.add(U,H,W),this.group.add(Z),this.crows.push({root:Z,wingL:H,wingR:W})}}update(J,Q,$,K,Z,U,H,W,X){if(H){let q=H.get3DState();for(let Y=0;Y<this.spellRings.length;Y++){let F=this.spellRings[Y],N=q.rings[Y];if(!N||!N.active){F.mesh.visible=!1;continue}let V=Math.min(1,N.age/Math.max(0.01,N.maxAge)),k=U6(N.px,N.py,$),O=MK[N.styleIdx]??MK[0];F.mesh.visible=!0,F.mesh.position.set(k.x,0.35+V*1.4,k.z),F.mesh.scale.setScalar(0.35+V*2.8),F.mat.color.set(O.ringColor),F.mat.opacity=(1-V)*0.88}let G=0;for(let Y=0;Y<q.particles.length&&G<kH;Y++){let F=q.particles[Y];if(!F.active)continue;let N=Math.min(1,F.age/Math.max(0.01,F.maxAge)),V=U6(F.px,F.py,$),k=0.65+Math.sin(N*Math.PI)*2.35+Y%5*0.14;this.dummy.position.set(V.x,k,V.z),this.dummy.rotation.set(N*4,N*5+Y,0);let O=Math.max(0.1,(1-N*0.75)*(0.75+F.size*0.08));this.dummy.scale.setScalar(O),this.dummy.updateMatrix(),this.spellOrbs.setMatrixAt(G,this.dummy.matrix),this.tmpColor.set(F.color),this.spellOrbs.setColorAt(G,this.tmpColor),G++}if(this.spellOrbs.count=G,G>0){if(this.spellOrbs.instanceMatrix.needsUpdate=!0,this.spellOrbs.instanceColor)this.spellOrbs.instanceColor.needsUpdate=!0}}else{for(let q of this.spellRings)q.mesh.visible=!1;this.spellOrbs.count=0}if(W){let q=W.getTrail(),G=W.get3DTrailParticles(),Y=0;for(let F=0;F<G.length&&Y<LH;F++){let N=G[F];if(!N.active)continue;let V=Math.min(1,N.age/Math.max(0.01,N.maxAge)),k=U6(N.px,N.py,$);this.dummy.position.set(k.x,0.32+V*0.95,k.z),this.dummy.rotation.set(0,J*0.005+F,V*2),this.dummy.scale.setScalar(Math.max(0.15,(1-V)*1.15)),this.dummy.updateMatrix(),this.trailOrbs.setMatrixAt(Y,this.dummy.matrix),this.tmpColor.set(N.color),this.trailOrbs.setColorAt(Y,this.tmpColor),Y++}if(this.trailOrbs.count=Y,Y>0){if(this.trailOrbs.instanceMatrix.needsUpdate=!0,this.trailOrbs.instanceColor)this.trailOrbs.instanceColor.needsUpdate=!0}if(q==="flandre"&&!U)this.flandreWings.visible=!0,this.flandreWings.position.set(ZJ(K),kJ+Math.sin(J*0.005)*0.06,UJ(Z)),this.flandreWings.rotation.y=Q;else this.flandreWings.visible=!1}else this.trailOrbs.count=0,this.flandreWings.visible=!1;if(X){let q=X.get3DState();this.ensureRabbitPool(q.rabbits.length);for(let G=0;G<q.rabbits.length;G++){let Y=q.rabbits[G],F=this.rabbits[G],N=Y.hopping?Math.min(1,Y.hopAge/Math.max(0.05,Y.hopDur)):0,V=Y.hopping?Math.sin(N*Math.PI)*0.42:0;F.root.position.set(ZJ(Y.x),kJ+V,UJ(Y.y)),F.root.rotation.y=Y.facingX>=0?0:Math.PI}this.ensureKoiPool(q.kois.length);for(let G=0;G<q.kois.length;G++){let Y=q.kois[G],F=this.kois[G];F.root.position.set(ZJ(Y.x),X9+0.03,UJ(Y.y)),F.root.rotation.y=-Y.heading,F.bodyMat.color.set(Y.color)}if(q.periscope.active){let G=ZJ(q.periscope.x),Y=UJ(q.periscope.y),F=Math.min(1,q.periscope.age/Math.max(0.1,q.periscope.dur)),N=Math.sin(F*Math.PI);this.periscopeGroup.visible=!0,this.periscopeGroup.position.set(G,X9-0.35+N*0.65,Y),this.periscopeGroup.rotation.y=Math.sin(J*0.003)*1.4}else this.periscopeGroup.visible=!1;if(q.wakasagi.active){let G=ZJ(q.wakasagi.x),Y=UJ(q.wakasagi.y),F=Math.min(1,q.wakasagi.age/Math.max(0.1,q.wakasagi.dur)),N=Math.sin(F*Math.PI);this.wakasagiRing.visible=!0,this.wakasagiRing.position.set(G,X9+0.04,Y),this.wakasagiRing.scale.setScalar(0.65+N*1.45)}else this.wakasagiRing.visible=!1;this.ensureDollPool(q.dolls.length);for(let G=0;G<q.dolls.length;G++){let Y=q.dolls[G],F=this.dolls[G];F.root.position.set(ZJ(Y.x),0.72+Math.sin(J*0.004+Y.phase)*0.16,UJ(Y.y)),F.root.rotation.y=J*0.0025+G}this.ensureMyonPool(q.myons.length);for(let G=0;G<q.myons.length;G++){let Y=q.myons[G],F=this.myons[G];F.position.set(ZJ(Y.x),0.95+Math.sin(J*0.003+Y.phase)*0.32,UJ(Y.y)),F.scale.setScalar(0.75+0.25*Math.sin(J*0.005+Y.phase))}this.ensureCrowPool(q.crows.length);for(let G=0;G<q.crows.length;G++){let Y=q.crows[G],F=this.crows[G];F.root.position.set(ZJ(Y.x),6.2+Math.sin(J*0.002+G)*0.45,UJ(Y.y)),F.root.rotation.y=Math.atan2(Y.vy,Y.vx);let N=Math.sin(Y.flapPhase*2.2)*0.55;F.wingL.rotation.x=N,F.wingR.rotation.x=-N}}}dispose(){this.spellOrbs.dispose(),this.trailOrbs.dispose();for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();this.ownedGeos.length=0,this.ownedMats.length=0}}class LK{geos=[];mats=[];texs=[];sharedMats={};clockFaceTex=null;buntingTex=null;trackGeo(J){return this.geos.push(J),J}trackMat(J){return this.mats.push(J),J}mat(J,Q){let $=this.sharedMats[J];if(!$)$=this.trackMat(Q()),this.sharedMats[J]=$;return $}getClockFaceTexture(){if(this.clockFaceTex)return this.clockFaceTex;let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d");Q.fillStyle="#fef3c7",Q.beginPath(),Q.arc(32,32,30,0,Math.PI*2),Q.fill(),Q.strokeStyle="#78350f",Q.lineWidth=4,Q.stroke(),Q.fillStyle="#1c1917";for(let K=0;K<12;K++){let Z=K/12*Math.PI*2;Q.fillRect(30+Math.cos(Z)*22,30+Math.sin(Z)*22,4,4)}Q.strokeStyle="#1c1917",Q.lineWidth=3,Q.beginPath(),Q.moveTo(32,32),Q.lineTo(20,22),Q.moveTo(32,32),Q.lineTo(46,20),Q.stroke();let $=new eJ(J);return $.colorSpace=$9,$.magFilter=BJ,$.minFilter=BJ,this.texs.push($),this.clockFaceTex=$,$}getBuntingTexture(){if(this.buntingTex)return this.buntingTex;let J=document.createElement("canvas");J.width=64,J.height=32;let Q=J.getContext("2d");for(let K=0;K<64;K+=8)Q.fillStyle=K/8%2===0?"#dc2626":"#fafaf9",Q.fillRect(K,0,8,32);Q.fillStyle="#991b1b",Q.fillRect(0,0,64,3),Q.fillRect(0,29,64,3);let $=new eJ(J);return $.colorSpace=$9,$.magFilter=BJ,$.minFilter=BJ,this.texs.push($),this.buntingTex=$,$}build(J,Q,$,K,Z,U){let H=J.sprite;if(!H)return null;if(H.endsWith("floating_torii.png"))return this.buildFloatingTorii(Q,$,K);if(H.endsWith("scarlet_clock_tower.png"))return this.buildScarletClockTower(Q,$,K);if(H.endsWith("myouren_bell_pavilion.png"))return this.buildBellPavilion(Q,$,K);if(H.endsWith("hisoutensoku_statue.png"))return this.buildHisoutensoku(Q,$,K);if(H.endsWith("festival_yagura.png"))return this.buildFestivalYagura(Q,$,K);if(H.endsWith("kappa_cable_tower.png"))return this.buildCableTower(Q,$,K);if(H.endsWith("hakurei_shrine.png")&&Z)return this.buildHakureiShrine(Q,$,K,Z,U);if(H.endsWith("boundary_hall.png")&&Z)return this.buildBoundaryHall(Q,$,K,Z,U);return null}buildFloatingTorii(J,Q,$){let K=new j0;K.position.set(J,Q,$);let Z=this.mat("vermilion",()=>new Y0({color:13380388,roughness:0.55})),U=this.mat("toriiCap",()=>new Y0({color:2237738,roughness:0.75})),H=this.mat("stone",()=>new Y0({color:7041664,roughness:0.92})),W=this.mat("gold",()=>new Y0({color:16106818,roughness:0.35,metalness:0.65})),X=this.mat("rope",()=>new Y0({color:14069867,roughness:0.9})),q=this.mat("paper",()=>new Y0({color:16317180,roughness:0.85})),G=this.mat("foam",()=>new n0({color:14742270,transparent:!0,opacity:0.58,depthWrite:!1})),Y=this.trackGeo(new e0(0.19,0.23,3.35,10)),F=this.trackGeo(new e0(0.32,0.38,0.65,8)),N=this.trackGeo(new O9(0.36,0.56,16));N.rotateX(-Math.PI/2);for(let z of[-1.05,1.05]){let _=new m(F,H);_.position.set(z,0.3,0);let D=new m(Y,Z);D.position.set(z,1.95,0),D.castShadow=!0;let R=new m(N,G);R.position.set(z,0.03,0),K.add(_,D,R)}let V=new m(this.trackGeo(new z0(3.15,0.24,0.24)),Z);V.position.set(0,2.75,0),V.castShadow=!0;let k=new m(this.trackGeo(new z0(3.65,0.28,0.36)),Z);k.position.set(0,3.48,0),k.castShadow=!0;let O=new m(this.trackGeo(new z0(3.82,0.14,0.42)),U);O.position.set(0,3.68,0);for(let z of[-1.88,1.88]){let _=new m(this.trackGeo(new z0(0.45,0.16,0.4)),U);_.position.set(z,3.74,0),_.rotation.z=z<0?-0.28:0.28,K.add(_)}let E=new m(this.trackGeo(new z0(0.48,0.64,0.14)),W);E.position.set(0,3.12,0);let M=new m(this.trackGeo(new z0(0.36,0.5,0.16)),U);M.position.set(0,3.12,0);let L=new m(this.trackGeo(new e0(0.08,0.11,1.95,8)),X);L.rotation.z=Math.PI/2,L.position.set(0,2.52,0.12);let B=this.trackGeo(new z0(0.11,0.26,0.04));for(let z of[-0.55,-0.18,0.18,0.55]){let _=new m(B,q);_.position.set(z,2.32,0.14),_.rotation.z=z<0?0.12:-0.12,K.add(_)}return K.add(V,k,O,E,M,L),K}buildScarletClockTower(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.5);let Z=this.mat("scarletBrick",()=>new Y0({color:9380914,roughness:0.82})),U=this.mat("scarletTrim",()=>new Y0({color:14077890,roughness:0.88})),H=this.mat("scarletSlate",()=>new Y0({color:2501691,roughness:0.68})),W=this.mat("gold",()=>new Y0({color:16106818,roughness:0.35,metalness:0.65})),X=this.mat("clockFace",()=>new Y0({map:this.getClockFaceTexture(),emissive:16708551,emissiveMap:this.getClockFaceTexture(),emissiveIntensity:0.45,roughness:0.4})),q=new m(this.trackGeo(new z0(2.35,1,2.05)),U);q.position.set(0,0.5,0),q.castShadow=!0,q.receiveShadow=!0;let G=new m(this.trackGeo(new z0(1.92,3.6,1.72)),Z);G.position.set(0,2.75,0),G.castShadow=!0,G.receiveShadow=!0;let Y=new m(this.trackGeo(new z0(2.24,0.24,2.02)),U);Y.position.set(0,4.58,0);let F=new m(this.trackGeo(new yJ(1.45,2.25,4)),H);F.rotation.y=Math.PI/4,F.position.set(0,5.8,0),F.castShadow=!0;let N=new m(this.trackGeo(new e0(0.03,0.08,0.85,6)),W);N.position.set(0,7.1,0);let V=this.trackGeo(new B9(0.56,18)),k=new m(V,X);k.position.set(0,3.72,0.88);let O=new m(V,X);O.position.set(0,3.72,-0.88),O.rotation.y=Math.PI;let E=new m(V,X);E.position.set(0.98,3.72,0),E.rotation.y=Math.PI/2;let M=new m(V,X);return M.position.set(-0.98,3.72,0),M.rotation.y=-Math.PI/2,K.add(q,G,Y,F,N,k,O,E,M),K}buildBellPavilion(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.45);let Z=this.mat("bellStone",()=>new Y0({color:10265519,roughness:0.92})),U=this.mat("bellCedar",()=>new Y0({color:7029286,roughness:0.85})),H=this.mat("bellSlate",()=>new Y0({color:3359061,roughness:0.72})),W=this.mat("bronze",()=>new Y0({color:4945766,roughness:0.42,metalness:0.58})),X=new m(this.trackGeo(new z0(2.7,0.36,2.3)),Z);X.position.set(0,0.18,0),X.receiveShadow=!0,X.castShadow=!0;let q=this.trackGeo(new e0(0.12,0.14,2.2,8));for(let[V,k]of[[-0.95,-0.78],[0.95,-0.78],[-0.95,0.78],[0.95,0.78]]){let O=new m(q,U);O.position.set(V,1.42,k),O.castShadow=!0,K.add(O)}let G=new m(this.trackGeo(new e0(0.45,2.2,1.15,4)),H);G.rotation.y=Math.PI/4,G.scale.set(1.08,1,0.92),G.position.set(0,2.98,0),G.castShadow=!0;let Y=new m(this.trackGeo(new VJ(0.46,12,8)),W);Y.position.set(0,1.98,0);let F=new m(this.trackGeo(new e0(0.46,0.58,1.02,14)),W);F.position.set(0,1.48,0),F.castShadow=!0;let N=new m(this.trackGeo(new e0(0.06,0.06,0.55,6)),U);return N.position.set(0,2.35,0),K.add(X,G,Y,F,N),K}buildHisoutensoku(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.35);let Z=this.mat("hisouStone",()=>new Y0({color:7041664,roughness:0.9})),U=this.mat("hisouIron",()=>new Y0({color:4674921,roughness:0.55,metalness:0.45})),H=this.mat("hisouArmor",()=>new Y0({color:9741240,roughness:0.5,metalness:0.4})),W=this.mat("vermilion",()=>new Y0({color:13380388,roughness:0.55})),X=this.mat("hisouVisor",()=>new n0({color:16707722})),q=new m(this.trackGeo(new z0(2.3,0.5,1.9)),Z);q.position.set(0,0.25,0),q.receiveShadow=!0;let G=this.trackGeo(new z0(0.54,1.35,0.6)),Y=new m(G,U);Y.position.set(-0.46,1.15,0),Y.castShadow=!0;let F=new m(G,U);F.position.set(0.46,1.15,0),F.castShadow=!0;let N=new m(this.trackGeo(new z0(1.65,1.55,1.05)),H);N.position.set(0,2.55,0),N.castShadow=!0;let V=new m(this.trackGeo(new z0(0.85,0.52,1.12)),W);V.position.set(0,2.75,0);let k=this.trackGeo(new z0(0.45,1.45,0.52)),O=new m(k,U);O.position.set(-1.1,2.42,0),O.castShadow=!0;let E=new m(k,U);E.position.set(1.1,2.42,0),E.castShadow=!0;let M=new m(this.trackGeo(new z0(0.9,0.78,0.85)),H);M.position.set(0,3.72,0),M.castShadow=!0;let L=new m(this.trackGeo(new z0(0.16,0.52,0.92)),W);L.position.set(0,4.12,0);let B=new m(this.trackGeo(new z0(0.68,0.16,0.08)),X);return B.position.set(0,3.74,0.44),K.add(q,Y,F,N,V,O,E,M,L,B),K}buildFestivalYagura(J,Q,$){let K=new j0;K.position.set(J,Q,$-0.45);let Z=this.mat("yaguraWood",()=>new Y0({color:8736030,roughness:0.85})),U=this.mat("vermilion",()=>new Y0({color:13380388,roughness:0.55})),H=this.mat("bunting",()=>new Y0({map:this.getBuntingTexture(),roughness:0.85})),W=this.mat("taikoSkin",()=>new Y0({color:16708551,roughness:0.8})),X=this.mat("festLantern",()=>new n0({color:16628340})),q=this.trackGeo(new z0(0.18,3.45,0.18));for(let[k,O]of[[-0.95,-0.82],[0.95,-0.82],[-0.95,0.82],[0.95,0.82]]){let E=new m(q,Z);E.position.set(k,1.72,O),E.castShadow=!0,K.add(E)}let G=new m(this.trackGeo(new z0(2.25,0.72,1.98)),H);G.position.set(0,1.85,0),G.castShadow=!0;let Y=new m(this.trackGeo(new e0(0.42,0.42,0.65,12)),Z);Y.rotation.x=Math.PI/2,Y.position.set(0,2.58,0);let F=new m(this.trackGeo(new e0(0.36,0.36,0.68,12)),W);F.rotation.x=Math.PI/2,F.position.set(0,2.58,0);let N=new m(this.trackGeo(new e0(0.35,1.95,0.88,4)),U);N.rotation.y=Math.PI/4,N.position.set(0,3.82,0),N.castShadow=!0;let V=this.trackGeo(new VJ(0.16,8,6));for(let[k,O]of[[-1.12,-0.96],[1.12,-0.96],[-1.12,0.96],[1.12,0.96]]){let E=new m(V,X);E.position.set(k,3.24,O),K.add(E)}return K.add(G,Y,F,N),K}buildCableTower(J,Q,$){let K=new j0;K.position.set(J,Q,$);let Z=this.mat("towerWood",()=>new Y0({color:6044190,roughness:0.86})),U=this.mat("towerDeck",()=>new Y0({color:8737580,roughness:0.84})),H=this.mat("towerBrass",()=>new Y0({color:14251782,roughness:0.35,metalness:0.65})),W=this.mat("towerLantern",()=>new n0({color:3462041})),X=new m(this.trackGeo(new z0(1.25,0.22,1.15)),U);X.position.set(0,0.11,0),X.receiveShadow=!0,X.castShadow=!0;let q=H8-Q,G=q-0.25,Y=this.trackGeo(new z0(0.11,G,0.11));for(let[M,L]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let B=new m(Y,Z);B.position.set(M*0.3,0.18+G*0.5,L*0.3),B.rotation.z=M*0.055,B.rotation.x=-L*0.055,B.castShadow=!0,K.add(B)}let F=this.trackGeo(new z0(0.76,0.09,0.76));for(let M of[0.3,0.62,0.9]){let L=new m(F,Z);L.scale.set(1.08-M*0.34,1,1.08-M*0.34),L.position.set(0,0.2+G*M,0),K.add(L)}let N=new m(this.trackGeo(new z0(0.95,0.14,0.22)),H);N.position.set(0,q,0);let V=this.trackGeo(new e0(0.24,0.24,0.09,12));V.rotateX(Math.PI/2);let k=new m(V,H);k.position.set(-0.34,q+0.06,0);let O=new m(V,H);O.position.set(0.34,q+0.06,0);let E=new m(this.trackGeo(new VJ(0.15,8,6)),W);return E.position.set(-0.46,1.65,0.32),K.add(X,N,k,O,E),K}buildHakureiShrine(J,Q,$,K,Z){let U=new j0,H=$+0.42,W=H-1.05,X=K.w/K9,q=K.h/K9,G=this.trackGeo(new hJ(X,q));Z.applySpriteRefUV(G,K,!1);let Y=new m(G,Z.getLitAtlasMaterial(K.img,"bldg"));Y.position.set(J,Q+q*0.5,H+0.04),Y.castShadow=!0,U.add(Y);let F=this.mat("vermilion",()=>new Y0({color:13380388,roughness:0.55})),N=this.mat("hakureiRoof",()=>new Y0({color:5191206,roughness:0.84})),V=this.mat("gold",()=>new Y0({color:16106818,roughness:0.35,metalness:0.65})),k=this.mat("hakureiDeck",()=>new Y0({color:9067835,roughness:0.88})),O=new m(this.trackGeo(new z0(5.1,0.36,1.9)),k);O.position.set(J,Q+0.18,H-1),O.receiveShadow=!0;let E=new m(this.trackGeo(new z0(4.5,2.2,1.8)),F);E.position.set(J,Q+1.45,H-1.02),E.castShadow=!0;let M=new m(this.trackGeo(new e0(1.1,3.6,1.45,4)),N);M.rotation.y=Math.PI/4,M.scale.set(1.08,1,0.38),M.position.set(J,Q+3.22,H-1.1),M.castShadow=!0;let L=new m(this.trackGeo(new z0(3.4,0.18,0.24)),V);return L.position.set(J,Q+3.98,H-1.1),U.add(O,E,M,L),U}buildBoundaryHall(J,Q,$,K,Z){let U=new j0,H=$+0.42,W=K.w/K9,X=K.h/K9,q=this.trackGeo(new hJ(W,X));Z.applySpriteRefUV(q,K,!1);let G=new m(q,Z.getLitAtlasMaterial(K.img,"bldg"));G.position.set(J,Q+X*0.5,H+0.04),G.castShadow=!0,U.add(G);let Y=this.mat("bhWall",()=>new Y0({color:15129285,roughness:0.85})),F=this.mat("vermilion",()=>new Y0({color:13380388,roughness:0.55})),N=this.mat("bhRoof",()=>new Y0({color:2372684,roughness:0.68,metalness:0.12})),V=this.mat("gold",()=>new Y0({color:16106818,roughness:0.35,metalness:0.65})),k=new m(this.trackGeo(new z0(5.6,0.3,2)),Y);k.position.set(J,Q+0.15,H-1.04),k.receiveShadow=!0;let O=new m(this.trackGeo(new z0(5.2,2.3,1.92)),Y);O.position.set(J,Q+1.45,H-1.06),O.castShadow=!0;let E=new m(this.trackGeo(new e0(1.8,4.1,1.05,4)),N);E.rotation.y=Math.PI/4,E.scale.set(1.04,1,0.36),E.position.set(J,Q+3.05,H-1.15),E.castShadow=!0;let M=new m(this.trackGeo(new e0(0.92,1.02,1.1,8)),F);M.position.set(J,Q+3.95,H-1.15),M.castShadow=!0;let L=new m(this.trackGeo(new yJ(1.26,1.05,8)),N);L.position.set(J,Q+4.95,H-1.15),L.castShadow=!0;let B=new m(this.trackGeo(new VJ(0.18,10,8)),V);return B.position.set(J,Q+5.56,H-1.15),U.add(k,O,E,M,L,B),U}clearGeometries(){for(let J of this.geos)J.dispose();this.geos.length=0}dispose(){this.clearGeometries();for(let J of this.mats)J.dispose();for(let J of this.texs)J.dispose();this.mats.length=0,this.texs.length=0,this.sharedMats={},this.clockFaceTex=null,this.buntingTex=null}}var OY=`
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,DY=`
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
    float dashPulse = sin(uTime * 1.7 + dashHash * 6.2831);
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
`;function W8(J){return J==="W"||J==="B"||J==="R"}function s9(J,Q,$){if(Q<0||$<0||Q>=J.width||$>=J.height)return"W";return J.rows[$]?.[Q]??"W"}class BK{group=new j0;landMesh=null;wallMesh=null;bridgeMesh=null;railGroup=new j0;horizonGroup=new j0;waterMesh;waterMat;terrainCanvas;terrainCtx;terrainTex;builtKey="";bakedTileRev=-1;curMoonGlow=0;tmpWaterA=new I0;tmpWaterB=new I0;tmpWaterC=new I0;ownedGeos=[];ownedMats=[];railGeos=[];railMats=[];constructor(){this.group.name="Terrain3D",this.terrainCanvas=document.createElement("canvas"),this.terrainCanvas.width=256,this.terrainCanvas.height=256,this.terrainCtx=this.terrainCanvas.getContext("2d",{alpha:!1}),this.terrainTex=new eJ(this.terrainCanvas),this.terrainTex.colorSpace=$9,this.terrainTex.magFilter=BJ,this.terrainTex.minFilter=BJ,this.terrainTex.generateMipmaps=!1,this.waterMat=new W9({vertexShader:OY,fragmentShader:DY,transparent:!1,uniforms:{uTime:{value:0},uShallowColor:{value:new I0(4956372)},uDeepColor:{value:new I0(2647958)},uGlintColor:{value:new I0(14480639)},uMoonGlow:{value:0},uFogColor:{value:new I0(12115445)},uFogDensity:{value:0.0085}}});let J=new hJ(420,420);J.rotateX(-Math.PI/2),this.waterMesh=new m(J,this.waterMat),this.waterMesh.position.set(0,X9,0),this.waterMesh.renderOrder=1,this.group.add(this.waterMesh),this.group.add(this.railGroup),this.group.add(this.horizonGroup),this.buildHorizonMountains()}buildHorizonMountains(){let J=new Y0({color:4944989,roughness:0.95,flatShading:!0}),Q=new Y0({color:6061202,roughness:0.98,flatShading:!0}),$=new Y0({color:15134709,roughness:0.85,flatShading:!0});this.ownedMats.push(J,Q,$);let K=[[48,-54,28,22,!0],[66,-42,24,18,!0],[26,-60,26,17,!1],[0,-64,30,16,!1],[-26,-62,28,18,!0],[-58,-50,28,21,!0],[-70,-24,24,15,!1],[-72,6,26,12,!1],[-64,34,24,11,!1],[68,26,26,13,!1],[54,54,24,12,!1],[14,62,28,11,!1],[-28,60,26,12,!1],[38,-56,26,13,!1],[74,-10,26,14,!1],[-42,-56,26,14,!1],[-48,52,24,11,!1],[38,58,25,11,!1]];for(let[Z,U,H,W,X]of K){let q=new yJ(H,W,6);this.ownedGeos.push(q);let G=new m(q,X?Q:J);if(G.position.set(Z,X9+W*0.48,U),G.rotation.y=(Z*0.13+U*0.07)%Math.PI,this.horizonGroup.add(G),X){let Y=W*0.34,F=H*0.35,N=new yJ(F,Y,6);this.ownedGeos.push(N);let V=new m(N,$);V.position.set(Z,X9+W*0.82,U),V.rotation.y=G.rotation.y,this.horizonGroup.add(V)}}}clearBuilt(){if(this.landMesh)this.group.remove(this.landMesh),this.landMesh.geometry.dispose(),this.landMesh.material.dispose(),this.landMesh=null;if(this.wallMesh)this.group.remove(this.wallMesh),this.wallMesh.geometry.dispose(),this.wallMesh.material.dispose(),this.wallMesh=null;if(this.bridgeMesh)this.group.remove(this.bridgeMesh),this.bridgeMesh.geometry.dispose(),this.bridgeMesh.material.dispose(),this.bridgeMesh=null;while(this.railGroup.children.length>0){let J=this.railGroup.children[0];if(this.railGroup.remove(J),J instanceof E9)J.dispose()}for(let J of this.railGeos)J.dispose();for(let J of this.railMats)J.dispose();this.railGeos.length=0,this.railMats.length=0}ensureBuilt(J,Q){if(!J)return;let $=J.getData(),K=`${Q}:${$.width}x${$.height}`,Z=J.revision;if(this.bakedTileRev!==Z||this.builtKey!==K){this.bakedTileRev=Z;let{widthPx:w,heightPx:x}=J;if(this.terrainCanvas.width!==w||this.terrainCanvas.height!==x)this.terrainCanvas.width=w,this.terrainCanvas.height=x;this.terrainCtx.imageSmoothingEnabled=!1,J.draw(this.terrainCtx,0,0,w,x,0,!0),this.terrainTex.needsUpdate=!0}if(this.builtKey===K)return;this.builtKey=K,this.clearBuilt();let U=[],H=[],W=[],X=[],q=[],G=[],Y=[],F=[],N=[],V=[],k=[],O=[],E=(w,x,T,d,a,b,K0,g,n,o,U0,c,s,Q0,H0,G0)=>{let F0=w.length/3;w.push(a,n,K0,b,o,K0,a,U0,g,b,c,g),x.push(0,1,0,0,1,0,0,1,0,0,1,0),T.push(s,H0,Q0,H0,s,G0,Q0,G0),d.push(F0,F0+2,F0+1,F0+1,F0+2,F0+3)},M=(w,x,T,d,a,b,K0,g,n,o)=>{let U0=N.length/3;N.push(w,a,x,T,a,d,w,b,x,T,b,d),V.push(K0,0,g,K0,0,g,K0,0,g,K0,0,g),k.push(n[0],n[1],n[2],n[0],n[1],n[2],o[0],o[1],o[2],o[0],o[1],o[2]),O.push(U0,U0+2,U0+1,U0+1,U0+2,U0+3)},L=X9-0.16,B=[0.58,0.56,0.51],z=[0.24,0.28,0.3],_=[0.46,0.28,0.18],D=[0.24,0.14,0.09],R=(w,x)=>{let T=s9($,w-1,x-1),d=s9($,w,x-1),a=s9($,w-1,x),b=s9($,w,x);if(!W8(T)||!W8(d)||!W8(a)||!W8(b))return kJ+0.015;return C8},P=[];for(let w=0;w<$.height;w++){let x=$.origin.y+w,T=$.height-1-w,d=1-T/$.height,a=1-(T+1)/$.height,b=UJ(x),K0=b-0.5,g=b+0.5;for(let n=0;n<$.width;n++){let o=s9($,n,w);if(o==="W")continue;let U0=$.origin.x+n,c=n/$.width,s=(n+1)/$.width,Q0=ZJ(U0),H0=Q0-0.5,G0=Q0+0.5,F0=s9($,n,w+1),b0=s9($,n,w-1),y0=s9($,n-1,w),S0=s9($,n+1,w);if(o==="B"){let l0=R(n,w+1),g0=R(n+1,w+1),i0=R(n,w),r0=R(n+1,w);E(q,G,Y,F,H0,G0,K0,g,l0,g0,i0,r0,c,s,d,a);let HJ=0.16;if(F0==="W"||F0==="R")M(G0,K0,H0,K0,g0,Math.min(g0,l0)-HJ,0,-1,_,D);if(b0==="W"||b0==="R")M(H0,g,G0,g,i0,Math.min(i0,r0)-HJ,0,1,_,D);if(y0==="W"||y0==="R")M(H0,K0,H0,g,l0,Math.min(l0,i0)-HJ,-1,0,_,D);if(S0==="W"||S0==="R")M(G0,g,G0,K0,r0,Math.min(r0,g0)-HJ,1,0,_,D);continue}if(o==="R"){let l0=y0==="R"||S0==="R",g0=0.22,i0=y0==="B"?H0:Q0-0.22,r0=S0==="B"?G0:Q0+0.22,HJ=F0==="B"?K0:b-0.22,FJ=b0==="B"?g:b+0.22,o0=R(n,w+1),GJ=R(n+1,w+1),MJ=R(n,w),_J=R(n+1,w),CJ=(o0+GJ+MJ+_J)*0.25,h=[0.64,0.46,0.3],PJ=N.length/3;N.push(i0,o0,HJ,r0,GJ,HJ,i0,MJ,FJ,r0,_J,FJ),V.push(0,1,0,0,1,0,0,1,0,0,1,0),k.push(...h,...h,...h,...h),O.push(PJ,PJ+2,PJ+1,PJ+1,PJ+2,PJ+3);let t0=0.18;M(r0,HJ,i0,HJ,GJ,GJ-t0,0,-1,_,D),M(i0,FJ,r0,FJ,MJ,MJ-t0,0,1,_,D),M(i0,HJ,i0,FJ,o0,o0-t0,-1,0,_,D),M(r0,FJ,r0,HJ,_J,_J-t0,1,0,_,D),P.push({wx:Q0,wz:b,yBase:CJ,horiz:l0,post:(n+w&1)===0||CJ<C8-0.02});continue}if(E(U,H,W,X,H0,G0,K0,g,kJ,kJ,kJ,kJ,c,s,d,a),W8(F0))M(G0,K0,H0,K0,kJ,L,0,-1,B,z);if(W8(b0))M(H0,g,G0,g,kJ,L,0,1,B,z);if(W8(y0))M(H0,K0,H0,g,kJ,L,-1,0,B,z);if(W8(S0))M(G0,g,G0,K0,kJ,L,1,0,B,z)}}let v=new zJ;v.setAttribute("position",new c0(U,3)),v.setAttribute("normal",new c0(H,3)),v.setAttribute("uv",new c0(W,2)),v.setIndex(X);let S=new Y0({map:this.terrainTex,roughness:0.92,metalness:0});if(this.landMesh=new m(v,S),this.landMesh.receiveShadow=!0,this.group.add(this.landMesh),q.length>0){let w=new zJ;w.setAttribute("position",new c0(q,3)),w.setAttribute("normal",new c0(G,3)),w.setAttribute("uv",new c0(Y,2)),w.setIndex(F);let x=new Y0({map:this.terrainTex,roughness:0.85,metalness:0.04});this.bridgeMesh=new m(w,x),this.bridgeMesh.receiveShadow=!0,this.bridgeMesh.castShadow=!0,this.group.add(this.bridgeMesh)}if(N.length>0){let w=new zJ;w.setAttribute("position",new c0(N,3)),w.setAttribute("normal",new c0(V,3)),w.setAttribute("color",new c0(k,3)),w.setIndex(O);let x=new Y0({vertexColors:!0,roughness:0.94,metalness:0.02});this.wallMesh=new m(w,x),this.wallMesh.receiveShadow=!0,this.group.add(this.wallMesh)}if(P.length>0){let w=new Y0({color:13186347,roughness:0.65,metalness:0.08}),x=new Y0({color:16173381,roughness:0.35,metalness:0.6}),T=new Y0({color:6044712,roughness:0.9});this.railMats.push(w,x,T);let d=new z0(0.18,0.72,0.18),a=new VJ(0.12,8,6),b=new z0(1.02,0.11,0.12),K0=new e0(0.11,0.13,0.72,6);this.railGeos.push(d,a,b,K0);let g=new E9(d,w,P.length),n=new E9(a,x,P.length),o=new E9(b,w,P.length),U0=new E9(b,w,P.length),c=new E9(K0,T,P.length),s=new LJ;for(let Q0=0;Q0<P.length;Q0++){let H0=P[Q0],G0=H0.yBase;s.position.set(H0.wx,G0+0.36,H0.wz),s.rotation.set(0,0,0),s.scale.set(1,H0.post?1.08:0.92,1),s.updateMatrix(),g.setMatrixAt(Q0,s.matrix),s.position.set(H0.wx,G0+(H0.post?0.78:0.7),H0.wz),s.scale.setScalar(H0.post?1.05:0.75),s.updateMatrix(),n.setMatrixAt(Q0,s.matrix),s.rotation.set(0,H0.horiz?0:Math.PI/2,0),s.scale.set(1,1,1),s.position.set(H0.wx,G0+0.58,H0.wz),s.updateMatrix(),o.setMatrixAt(Q0,s.matrix),s.position.set(H0.wx,G0+0.28,H0.wz),s.updateMatrix(),U0.setMatrixAt(Q0,s.matrix),s.rotation.set(0,0,0),s.position.set(H0.wx,G0-0.36,H0.wz),s.scale.setScalar(H0.post?1:0.001),s.updateMatrix(),c.setMatrixAt(Q0,s.matrix)}g.castShadow=!0,o.castShadow=!0,this.railGroup.add(g,n,o,U0,c)}}update(J,Q,$,K,Z){this.waterMat.uniforms.uTime.value=Q*0.001,this.waterMat.uniforms.uFogColor.value.copy(K),this.waterMat.uniforms.uFogDensity.value=Z;let U=this.waterMat.uniforms.uShallowColor.value,H=this.waterMat.uniforms.uDeepColor.value,W=this.waterMat.uniforms.uGlintColor.value,X=0;if($==="scarlet")this.tmpWaterA.setHex(9193310),this.tmpWaterB.setHex(4857138),this.tmpWaterC.setHex(16762836);else if($==="night")this.tmpWaterA.setHex(2179435),this.tmpWaterB.setHex(991293),this.tmpWaterC.setHex(12573694),X=1;else if($==="snow")this.tmpWaterA.setHex(6530764),this.tmpWaterB.setHex(3829654),this.tmpWaterC.setHex(16317180);else this.tmpWaterA.setHex(4956372),this.tmpWaterB.setHex(2647958),this.tmpWaterC.setHex(14480639);let q=Math.min(1,1-Math.exp(-Math.max(0.016,J)*3.2));U.lerp(this.tmpWaterA,q),H.lerp(this.tmpWaterB,q),W.lerp(this.tmpWaterC,q),this.curMoonGlow+=(X-this.curMoonGlow)*q,this.waterMat.uniforms.uMoonGlow.value=this.curMoonGlow}dispose(){this.clearBuilt(),this.terrainTex.dispose(),this.waterMesh.geometry.dispose(),this.waterMat.dispose();for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose()}}class IK{drawableTexMap=new WeakMap;spriteMatCache=new Map;unlitSpriteMatCache=new Map;sideTexCache=new Map;paletteCache=new Map;sampleCanvas;sampleCtx;ownedTextures=[];ownedMaterials=[];constructor(){this.sampleCanvas=document.createElement("canvas"),this.sampleCanvas.width=48,this.sampleCanvas.height=48,this.sampleCtx=this.sampleCanvas.getContext("2d",{willReadFrequently:!0})}getTextureForDrawable(J){let Q=this.drawableTexMap.get(J);if(!Q)Q=new fJ(J),Q.flipY=!1,Q.colorSpace=$9,Q.magFilter=BJ,Q.minFilter=BJ,Q.generateMipmaps=!1,Q.wrapS=R8,Q.wrapT=R8,Q.needsUpdate=!0,this.drawableTexMap.set(J,Q),this.ownedTextures.push(Q);return Q}getDrawableDimensions(J){if("naturalWidth"in J&&J.naturalWidth>0)return{w:J.naturalWidth,h:J.naturalHeight};return{w:J.width||1,h:J.height||1}}applySpriteRefUV(J,Q,$=!1){let K=this.getDrawableDimensions(Q.img),Z=0.25/K.w,U=0.25/K.h,H=Q.sx/K.w+Z,W=(Q.sx+Q.w)/K.w-Z,X=Q.sy/K.h+U,q=(Q.sy+Q.h)/K.h-U,G=$?W:H,Y=$?H:W,F=J.attributes.uv;F.setXY(0,G,X),F.setXY(1,Y,X),F.setXY(2,G,q),F.setXY(3,Y,q),F.needsUpdate=!0}applyCharFrameUV(J,Q,$,K){let Z=this.getDrawableDimensions(Q.img),U=Q.w/3,H=Q.h/4,W=0.3/Z.w,X=0.3/Z.h,q=Q.sx+$*U,G=Q.sy+K*H,Y=q/Z.w+W,F=(q+U)/Z.w-W,N=G/Z.h+X,V=(G+H)/Z.h-X,k=J.attributes.uv;k.setXY(0,Y,N),k.setXY(1,F,N),k.setXY(2,Y,V),k.setXY(3,F,V),k.needsUpdate=!0}getLitAtlasMaterial(J,Q="std"){let $=this.getTextureForDrawable(J),K=`${$.uuid}:${Q}`,Z=this.spriteMatCache.get(K);if(!Z)Z=new Y0({map:$,alphaTest:0.42,transparent:!1,side:SJ,roughness:0.88,metalness:0.02}),this.spriteMatCache.set(K,Z),this.ownedMaterials.push(Z);return Z}getUnlitAtlasMaterial(J,Q=!1){let $=this.getTextureForDrawable(J),K=`${$.uuid}:${Q?"tr":"at"}`,Z=this.unlitSpriteMatCache.get(K);if(!Z)Z=new n0({map:$,alphaTest:Q?0.05:0.42,transparent:Q,side:SJ}),this.unlitSpriteMatCache.set(K,Z),this.ownedMaterials.push(Z);return Z}sampleBuildingPalette(J,Q){let $=this.paletteCache.get(J);if($)return $;let K=32,Z=32,U=this.sampleCtx;U.clearRect(0,0,K,Z);try{U.drawImage(Q.img,Q.sx,Q.sy,Q.w,Q.h,0,0,K,Z);let H=U.getImageData(0,0,K,Z).data,W=0,X=0,q=0,G=0,Y=0,F=0,N=0,V=0;for(let B=2;B<Z-2;B++)for(let z=4;z<K-4;z++){let _=(B*K+z)*4;if(H[_+3]<200)continue;let R=H[_],P=H[_+1],v=H[_+2];if(R+P+v<75)continue;if(B<Z*0.42)W+=R,X+=P,q+=v,G++;else Y+=R,F+=P,N+=v,V++}let k=(B,z,_,D,R)=>{if(D<4)return R;let P=Math.max(24,Math.min(235,Math.round(B/D))),v=Math.max(24,Math.min(235,Math.round(z/D))),S=Math.max(24,Math.min(235,Math.round(_/D)));return P<<16|v<<8|S},O=k(W,X,q,G,3885144),E=k(Y,F,N,V,10256998),M=J.includes("hakurei")||J.includes("scarlet")||J.includes("torii")?12072492:J.includes("moriya")||J.includes("kappa")?3112302:8149566,L={wallHex:E,roofHex:O,accentHex:M};return this.paletteCache.set(J,L),L}catch{let H={wallHex:10256998,roofHex:3885144,accentHex:8149566};return this.paletteCache.set(J,H),H}}createBuildingSideTexture(J,Q,$=1,K=1){let Z=`${J}:${Q?1:0}:${$}:${K}`,U=this.sideTexCache.get(Z);if(U)return U;let H=document.createElement("canvas");H.width=64,H.height=64;let W=H.getContext("2d"),X=new I0(J),q=X.clone().multiplyScalar(0.76),G=X.clone().lerp(new I0(16777215),0.16);if(W.fillStyle=`#${X.getHexString()}`,W.fillRect(0,0,64,64),Q){W.fillStyle=`#${q.getHexString()}`;for(let F=0;F<64;F+=8)W.fillRect(0,F,64,2);W.fillStyle=`#${G.getHexString()}`;for(let F=2;F<64;F+=8)for(let N=F%16===2?0:4;N<64;N+=8)W.fillRect(N,F,3,2)}else W.fillStyle=`#${q.getHexString()}`,W.fillRect(0,0,64,5),W.fillRect(0,58,64,6),W.fillRect(0,0,4,64),W.fillRect(60,0,4,64),W.fillRect(30,0,4,64),W.fillRect(0,30,64,3),W.fillStyle="#fef3c7",W.globalAlpha=0.32,W.fillRect(10,12,14,12),W.fillRect(40,12,14,12),W.globalAlpha=1,W.strokeStyle=`#${q.getHexString()}`,W.lineWidth=2,W.strokeRect(10,12,14,12),W.strokeRect(40,12,14,12);let Y=new eJ(H);return Y.colorSpace=$9,Y.magFilter=BJ,Y.minFilter=BJ,Y.wrapS=_6,Y.wrapT=_6,Y.repeat.set($,K),Y.needsUpdate=!0,this.sideTexCache.set(Z,Y),this.ownedTextures.push(Y),Y}dispose(){for(let J of this.ownedMaterials)J.dispose();for(let J of this.ownedTextures)J.dispose();this.ownedMaterials.length=0,this.ownedTextures.length=0,this.spriteMatCache.clear(),this.unlitSpriteMatCache.clear(),this.sideTexCache.clear(),this.paletteCache.clear()}}function VY(J){switch(J){case 2:return 0;case 1:return Math.PI;case 3:return Math.PI/2;case 0:return-Math.PI/2;default:return 0}}function RY(J,Q,$){let K=(Q-J+Math.PI)%(Math.PI*2)-Math.PI;if(K<-Math.PI)K+=Math.PI*2;return J+K*$}function MY(){let J=document.createElement("canvas");J.width=48,J.height=32;let Q=J.getContext("2d");Q.fillStyle="#5c3317",Q.fillRect(0,0,48,32),Q.fillStyle="#854d1e",Q.fillRect(2,17,44,13),Q.fillStyle="#6b3b16";for(let K=6;K<46;K+=6)Q.fillRect(K,17,1,13);Q.fillStyle="#d97706",Q.fillRect(1,15,46,2),Q.fillStyle="#fef3c7",Q.fillRect(4,3,11,10),Q.fillRect(18,3,12,10),Q.fillRect(33,3,11,10),Q.fillStyle="#ffffff",Q.fillRect(5,4,3,4),Q.fillRect(19,4,3,4),Q.fillRect(34,4,3,4);let $=new eJ(J);return $.colorSpace=$9,$.magFilter=BJ,$.minFilter=BJ,$.needsUpdate=!0,$}function kY(){let J=document.createElement("canvas");J.width=16,J.height=64;let Q=J.getContext("2d"),$=Q.createLinearGradient(0,0,0,64);$.addColorStop(0,"rgba(255,255,255,0.95)"),$.addColorStop(0.45,"rgba(255,255,255,0.38)"),$.addColorStop(1,"rgba(255,255,255,0.0)"),Q.fillStyle=$,Q.fillRect(0,0,16,64);let K=new eJ(J);return K.needsUpdate=!0,K}function LY(J,Q,$){if(!$)return kJ;let K=Math.round(J),Z=Math.round(Q);if(J9($,K,Z)!=="B")return kJ;let U=(q)=>q!=="W"&&q!=="B"&&q!=="R",H=J-K+0.5,W=Q-Z+0.5,X=1;if(U(J9($,K,Z+1)))X=Math.min(X,Math.max(0.08,1-W));if(U(J9($,K,Z-1)))X=Math.min(X,Math.max(0.08,W));if(U(J9($,K-1,Z)))X=Math.min(X,Math.max(0.08,H));if(U(J9($,K+1,Z)))X=Math.min(X,Math.max(0.08,1-H));return kJ+C8*X}class AK{textures;group=new j0;busesGroup=new j0;cablesGroup=new j0;gondolasGroup=new j0;boatGroup=new j0;catapultGroup=new j0;gapGroup=new j0;busVisuals=[];gondolaVisuals=[];playerGondola;gondolaSideTex;headlightFadeTex;gPulleyGeo;gWheelGeo;gHangerGeo;gRoofGeo;gBodyGeo;gBrassMat;boatRoot;leftOar;rightOar;boatRiderMesh;boatRiderGeo;boatWakeRing;boatRiderLastKey="";arcBeads=[];arcBeadMat;reticleRing;reticleMat;flyRiderMesh;flyRiderGeo;flyShadowMesh;flyRiderLastKey="";gapRingOuter;gapRingInner;ownedGeos=[];ownedMats=[];ownedTexs=[];constructor(J){this.textures=J;this.group.name="Transit3D",this.group.add(this.busesGroup,this.cablesGroup,this.gondolasGroup,this.boatGroup,this.catapultGroup,this.gapGroup),this.gondolaSideTex=this.trackTex(MY()),this.headlightFadeTex=this.trackTex(kY()),this.gPulleyGeo=this.trackGeo(new z0(0.28,0.1,0.12)),this.gWheelGeo=this.trackGeo(new e0(0.08,0.08,0.06,8)),this.gWheelGeo.rotateX(Math.PI/2),this.gHangerGeo=this.trackGeo(new e0(0.025,0.025,0.62,6)),this.gRoofGeo=this.trackGeo(new e0(0.32,0.56,0.18,4)),this.gRoofGeo.rotateY(Math.PI/4),this.gBodyGeo=this.trackGeo(new z0(0.84,0.62,0.62)),this.gBrassMat=this.trackMat(new Y0({color:14251782,roughness:0.35,metalness:0.65})),this.busVisuals.push(this.createBusVisual("hakurei")),this.busVisuals.push(this.createBusVisual("kappa"));for(let F of this.busVisuals)this.busesGroup.add(F.root);this.buildCableLines();let Q=T8.length*QQ;for(let F=0;F<Q;F++){let N=new I0(T8[Math.floor(F/QQ)].color);N.lerp(new I0(4863269),0.35);let V=this.createGondolaVisual(N.getHex());this.gondolaVisuals.push(V),this.gondolasGroup.add(V.root)}this.playerGondola=this.createGondolaVisual(11817737),this.playerGondola.root.visible=!1,this.gondolasGroup.add(this.playerGondola.root);let $=this.createBoatVisual();this.boatRoot=$.root,this.leftOar=$.leftOar,this.rightOar=$.rightOar,this.boatRiderMesh=$.riderMesh,this.boatRiderGeo=$.riderGeo,this.boatWakeRing=$.wakeRing,this.boatRoot.visible=!1,this.boatGroup.add(this.boatRoot);let K=this.trackGeo(new VJ(0.13,8,6));this.arcBeadMat=this.trackMat(new n0({color:16638023}));for(let F=0;F<20;F++){let N=new m(K,this.arcBeadMat);N.visible=!1,this.arcBeads.push(N),this.catapultGroup.add(N)}let Z=this.trackGeo(new O9(0.42,0.65,24));Z.rotateX(-Math.PI/2),this.reticleMat=this.trackMat(new n0({color:4906624,side:SJ,transparent:!0,opacity:0.9})),this.reticleRing=new m(Z,this.reticleMat),this.reticleRing.visible=!1,this.catapultGroup.add(this.reticleRing),this.flyRiderGeo=this.trackGeo(new hJ(1.15,1.15));let U=this.trackMat(new n0({color:16707722,side:SJ}));this.flyRiderMesh=new m(this.flyRiderGeo,U),this.flyRiderMesh.visible=!1,this.catapultGroup.add(this.flyRiderMesh);let H=this.trackGeo(new B9(0.45,16));H.rotateX(-Math.PI/2);let W=this.trackMat(new n0({color:592656,transparent:!0,opacity:0.35,depthWrite:!1}));this.flyShadowMesh=new m(H,W),this.flyShadowMesh.visible=!1,this.catapultGroup.add(this.flyShadowMesh);let X=this.trackGeo(new P9(0.85,0.14,10,24)),q=this.trackMat(new n0({color:8266446,transparent:!0,opacity:0.88}));this.gapRingOuter=new m(X,q);let G=this.trackGeo(new P9(0.55,0.08,8,20)),Y=this.trackMat(new n0({color:16007006,transparent:!0,opacity:0.92}));this.gapRingInner=new m(G,Y),this.gapGroup.add(this.gapRingOuter,this.gapRingInner),this.gapGroup.visible=!1}trackGeo(J){return this.ownedGeos.push(J),J}trackMat(J){return this.ownedMats.push(J),J}trackTex(J){return this.ownedTexs.push(J),J}createBusVisual(J){let Q=new j0,$=J==="hakurei",K=this.trackMat(new Y0({color:$?13117483:1013358,roughness:0.52,metalness:0.15})),Z=this.trackMat(new Y0({color:$?16446432:14870768,roughness:0.65})),U=this.trackMat(new Y0({color:$?10033947:1138265,roughness:0.55})),H=this.trackMat(new Y0({color:16708551,emissive:16498468,emissiveIntensity:0.35,roughness:0.2})),W=this.trackMat(new Y0({color:4140577,roughness:0.75})),X=this.trackMat(new Y0({color:1976635,roughness:0.85})),q=this.trackMat(new Y0({color:16096779,roughness:0.3,metalness:0.7})),G=new m(this.trackGeo(new z0(2.3,0.58,1.14)),K);G.position.set(0,0.52,0),G.castShadow=!0,G.receiveShadow=!0,Q.add(G);let Y=new m(this.trackGeo(new z0(2.22,0.54,1.08)),Z);Y.position.set(-0.02,1.06,0),Y.castShadow=!0,Q.add(Y);let F=new m(this.trackGeo(new z0(1.98,0.34,1.11)),H);F.position.set(0.02,1.08,0),Q.add(F);let N=this.trackGeo(new z0(0.06,0.36,1.13));for(let x of[-0.52,0.02,0.56]){let T=new m(N,W);T.position.set(x,1.08,0),Q.add(T)}let V=new m(this.trackGeo(new z0(0.08,0.38,0.9)),H);V.position.set(1.1,1.08,0),Q.add(V);let k=new m(this.trackGeo(new z0(2.24,0.14,1.12)),U);k.position.set(-0.02,1.4,0),k.castShadow=!0,Q.add(k);let O=new m(this.trackGeo(new e0(0.13,0.13,0.08,10)),q);O.rotation.z=Math.PI/2,O.position.set(1.16,0.58,0),Q.add(O);let E=this.trackMat(new n0({color:16707722})),M=this.trackGeo(new VJ(0.085,8,6)),L=new m(M,E);L.position.set(1.15,0.45,-0.36);let B=new m(M,E);B.position.set(1.15,0.45,0.36),Q.add(L,B);let z=new j0,_=this.trackGeo(new yJ(0.54,3,14,1,!0));_.rotateZ(Math.PI/2);let D=this.trackMat(new n0({color:16708551,alphaMap:this.headlightFadeTex,transparent:!0,opacity:0.28,blending:iJ,depthWrite:!1,side:J8})),R=new m(_,D);R.position.set(2.62,0.36,-0.34),R.rotation.z=-0.07;let P=new m(_,D);P.position.set(2.62,0.36,0.34),P.rotation.z=-0.07,z.add(R,P),z.visible=!1,Q.add(z);let v=null;if(!$){let x=new m(this.trackGeo(new e0(0.08,0.1,0.44,8)),q);x.position.set(-0.62,1.65,0.24),Q.add(x);let T=this.trackMat(new n0({color:15857145,transparent:!0,opacity:0.68}));v=new m(this.trackGeo(new VJ(0.16,8,6)),T),v.position.set(-0.62,1.98,0.24),Q.add(v)}let S=this.trackGeo(new e0(0.22,0.22,0.14,10));S.rotateX(Math.PI/2);let w=[];for(let[x,T]of[[-0.7,-0.54],[-0.7,0.54],[0.7,-0.54],[0.7,0.54]]){let d=new m(S,X);d.position.set(x,0.22,T),Q.add(d),w.push(d)}return{root:Q,wheels:w,headlightCones:z,headlightMat:D,winMat:H,steamPuff:v,curYaw:0,initedYaw:!1}}buildCableLines(){let J=this.trackMat(new Y0({color:3359061,roughness:0.55,metalness:0.65}));for(let Q of T8)for(let $=0;$<Q.stations.length-1;$++){let K=Q.stations[$],Z=Q.stations[$+1],U=ZJ(K.x),H=UJ(K.y),W=ZJ(Z.x),X=UJ(Z.y),q=(U+W)*0.5,G=(H+X)*0.5,Y=new K6(new y(U,H8,H),new y(q,H8-0.84,G),new y(W,H8,X)),F=this.trackGeo(new f6(Y,14,0.022,4,!1));this.cablesGroup.add(new m(F,J))}}createGondolaVisual(J){let Q=new j0,$=new j0;Q.add($);let K=this.trackMat(new Y0({color:J,roughness:0.65})),Z=this.trackMat(new Y0({map:this.gondolaSideTex,emissive:16498468,emissiveMap:this.gondolaSideTex,emissiveIntensity:0.22,roughness:0.65})),U=new m(this.gPulleyGeo,this.gBrassMat);U.position.set(0,0.03,0);let H=new m(this.gWheelGeo,this.gBrassMat);H.position.set(0,0.07,0);let W=new m(this.gHangerGeo,this.gBrassMat);W.position.set(0,-0.32,0);let X=new m(this.gRoofGeo,K);X.scale.set(1.25,1,0.96),X.position.set(0,-0.68,0);let q=new m(this.gBodyGeo,Z);return q.position.set(0,-1.06,0),q.castShadow=!0,$.add(U,H,W,X,q),{root:Q,cabinPivot:$,roofMat:K,windowMat:Z}}createBoatVisual(){let J=new j0,Q=this.trackMat(new Y0({color:9132587,roughness:0.82})),$=this.trackMat(new Y0({color:6044190,roughness:0.88})),K=this.trackMat(new Y0({color:13146976,roughness:0.75})),Z=this.trackMat(new n0({color:16707722})),U=new m(this.trackGeo(new z0(1.45,0.24,0.72)),Q);U.position.set(0,0.12,0),U.castShadow=!0;let H=new m(this.trackGeo(new yJ(0.38,0.48,4)),Q);H.rotation.z=-Math.PI/2,H.rotation.x=Math.PI/4,H.position.set(0.95,0.14,0);let W=new m(this.trackGeo(new z0(0.32,0.08,0.64)),$);W.position.set(0,0.25,0);let X=new m(this.trackGeo(new VJ(0.11,8,6)),Z);X.position.set(0.92,0.42,0);let q=this.trackGeo(new z0(0.08,0.05,1.05)),G=new m(q,K);G.position.set(0.05,0.22,-0.58);let Y=new m(q,K);Y.position.set(0.05,0.22,0.58);let F=this.trackGeo(new hJ(0.96,0.96)),N=this.trackMat(new n0({color:16777215,side:SJ})),V=new m(F,N);V.position.set(0,0.68,0);let k=this.trackGeo(new O9(0.68,0.92,20));k.rotateX(-Math.PI/2);let O=this.trackMat(new n0({color:14742270,transparent:!0,opacity:0.45,depthWrite:!1})),E=new m(k,O);return E.position.set(0,-0.02,0),J.add(U,H,W,X,G,Y,V,E),{root:J,leftOar:G,rightOar:Y,riderMesh:V,riderGeo:F,wakeRing:E}}spanYawAndY(J,Q,$,K){let Z=T8[J];if(!Z||Z.stations.length<2)return{yaw:0,y:H8};let U=0,H=K??0,W=!1;for(let q=0;q<Z.stations.length-1;q++){let G=Z.stations[q],Y=Z.stations[q+1],F=Y.x-G.x,N=Y.y-G.y,V=F*F+N*N||1,k=((Q-G.x)*F+($-G.y)*N)/V;if(k>=-0.03&&k<=1.03){let O=Math.max(0,Math.min(1,k)),E=G.x+F*O,M=G.y+N*O;if(Math.hypot(Q-E,$-M)<=1.2){U=Math.atan2(N,F),H=K!==void 0?Math.max(0,Math.min(1,K)):O,W=!0;break}}}let X=W?H:K!==void 0?Math.max(0,Math.min(1,K)):0;return{yaw:U,y:H8-2*X*(1-X)*0.84}}update(J,Q,$,K,Z,U,H,W,X,q,G,Y,F){let N=Z==="night"?0.32:Z==="scarlet"?0.16:0;if(X)for(let E=0;E<X.buses.length&&E<this.busVisuals.length;E++){let M=X.buses[E],L=this.busVisuals[E],B=ZJ(M.x),z=UJ(M.y),_=LY(M.x,M.y,U),D=M.speed>0.2?Math.sin(Q*0.018+E)*0.02:0;L.root.position.set(B,_+D,z);let R=VY(M.dir);if(!L.initedYaw)L.curYaw=R,L.initedYaw=!0;else L.curYaw=RY(L.curYaw,R,1-Math.exp(-$*10));L.root.rotation.y=L.curYaw,L.headlightCones.visible=N>0.01,L.headlightMat.opacity=N,L.winMat.emissiveIntensity=Z==="night"?0.95:Z==="scarlet"?0.55:0.25;for(let v of L.wheels)v.rotation.z=-M.wheelPhase*1.4;if(L.steamPuff){let v=Q*0.0028%1;L.steamPuff.position.y=1.92+v*0.56,L.steamPuff.scale.setScalar(0.6+v*0.85),L.steamPuff.material.opacity=(1-v)*0.68}let P=0;for(let v of G)if(v.busIdx===E&&v.chat)F.push({wx:B,wy:_+1.85+P*0.45,wz:z,speaker:v.name,text:v.chat}),P++}let V=q?q.get3DSnapshot(J):null,k=V?V.clockSec:Q*0.001,O=0;for(let E=0;E<T8.length;E++)for(let M=0;M<QQ;M++){let L=this.gondolaVisuals[O++],B=BH(k,E,M),z=ZJ(B.x),_=UJ(B.y),D=this.spanYawAndY(E,B.x,B.y,B.segT);L.root.position.set(z,D.y,_),L.root.rotation.y=D.yaw,L.cabinPivot.rotation.x=Math.sin(Q*0.0024+E*1.9+M*3.1)*0.06,L.cabinPivot.rotation.z=Math.cos(Q*0.0018+E+M)*0.03,L.windowMat.emissiveIntensity=Z==="night"?0.95:Z==="scarlet"?0.45:0.18;let R=0;for(let P of Y)if(P.lineIdx===E&&P.cabinIdx===M&&P.chat)F.push({wx:z,wy:D.y+0.25+R*0.45,wz:_,speaker:P.name,text:P.chat}),R++}if(V&&V.mode==="cablecar"){let E=Math.max(0,V.rideLineIdx);this.playerGondola.root.visible=!0;let M=ZJ(V.rideCurX),L=UJ(V.rideCurY),B=this.spanYawAndY(E,V.rideCurX,V.rideCurY);this.playerGondola.root.position.set(M,B.y,L),this.playerGondola.root.rotation.y=B.yaw,this.playerGondola.cabinPivot.rotation.x=Math.sin(Q*0.0028)*0.065;let z=T8[E];if(z)this.playerGondola.roofMat.color.set(z.color).lerp(new I0(4863269),0.3);this.playerGondola.windowMat.emissiveIntensity=Z==="night"?1.1:0.45}else this.playerGondola.root.visible=!1;if(V&&V.mode==="boat"){this.boatRoot.visible=!0;let E=ZJ(V.boatX),M=UJ(V.boatY),L=Math.sin(Q*0.004)*0.03;this.boatRoot.position.set(E,X9+0.05+L,M),this.boatRoot.rotation.y=V.boatHeading;let B=Math.sin(V.boatOarPhase)*0.52;this.leftOar.rotation.y=B,this.rightOar.rotation.y=-B,this.boatWakeRing.position.y=-0.03-L,this.boatWakeRing.scale.setScalar(V.boatBoosted?1.45+Math.sin(Q*0.02)*0.15:1.05),this.boatRiderMesh.rotation.y=K-V.boatHeading;let z=H.get(W);if(z){let _=this.textures.getLitAtlasMaterial(z.img,"char");if(this.boatRiderMesh.material!==_)this.boatRiderMesh.material=_;let D=`${W}:${z.sx}:${z.sy}`;if(this.boatRiderLastKey!==D)this.textures.applyCharFrameUV(this.boatRiderGeo,z,1,0),this.boatRiderLastKey=D}}else this.boatRoot.visible=!1;if(V&&V.mode==="catapult_aim"){let E=ZJ(V.catOriginX),M=UJ(V.catOriginY),L=ZJ(V.targetX),B=UJ(V.targetY),z=Math.hypot(L-E,B-M),_=Math.max(2.6,Math.min(8.5,z*0.34));this.arcBeadMat.color.setHex(V.targetValid?16638023:16281969);for(let D=0;D<this.arcBeads.length;D++){let R=(D+Q*0.002%1)/this.arcBeads.length,P=this.arcBeads[D];P.visible=!0,P.position.set(E+(L-E)*R,0.55+4*_*R*(1-R),M+(B-M)*R),P.scale.setScalar(0.75+Math.sin(R*Math.PI)*0.45)}this.reticleRing.visible=!0,this.reticleRing.position.set(L,0.06,B),this.reticleRing.scale.setScalar(1+Math.sin(Q*0.01)*0.12),this.reticleMat.color.setHex(V.targetValid?4906624:15680580),this.flyRiderMesh.visible=!1,this.flyShadowMesh.visible=!1}else if(V&&V.mode==="catapult_fly"){for(let z of this.arcBeads)z.visible=!1;this.reticleRing.visible=!1;let E=ZJ(V.flyCurX),M=UJ(V.flyCurY),L=Math.max(0.55,V.flyCurZ/K9+0.55);this.flyRiderMesh.visible=!0,this.flyRiderMesh.position.set(E,L,M),this.flyRiderMesh.rotation.set(0,K,V.flySpin);let B=H.get(W);if(B){let z=this.textures.getLitAtlasMaterial(B.img,"char");if(this.flyRiderMesh.material!==z)this.flyRiderMesh.material=z;let _=`${W}:${B.sx}:${B.sy}`;if(this.flyRiderLastKey!==_)this.textures.applyCharFrameUV(this.flyRiderGeo,B,1,0),this.flyRiderLastKey=_}this.flyShadowMesh.visible=!0,this.flyShadowMesh.position.set(E,0.03,M),this.flyShadowMesh.scale.setScalar(Math.max(0.32,1-L*0.09))}else{for(let E of this.arcBeads)E.visible=!1;this.reticleRing.visible=!1,this.flyRiderMesh.visible=!1,this.flyShadowMesh.visible=!1}if(V&&V.mode==="gap_warp"){this.gapGroup.visible=!0;let E=V.gapProgress,M=E<0.5?V.gapFromX:V.gapToX,L=E<0.5?V.gapFromY:V.gapToY;this.gapGroup.position.set(ZJ(M),1.15,UJ(L)),this.gapGroup.rotation.y=K;let B=Math.sin(E*Math.PI);this.gapGroup.scale.setScalar(0.35+B*1.15),this.gapRingOuter.rotation.z=Q*0.008,this.gapRingInner.rotation.z=-Q*0.013}else this.gapGroup.visible=!1}dispose(){for(let J of this.ownedGeos)J.dispose();for(let J of this.ownedMats)J.dispose();for(let J of this.ownedTexs)J.dispose();this.ownedGeos.length=0,this.ownedMats.length=0,this.ownedTexs.length=0}}var BY=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
  }
`,IY=`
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

    // Subtle twinkling Gensokyo starfield during Imperishable Night (visible even at low horizon angles!)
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
`,q9={clear:{skyTop:3903444,skyHorizon:12444410,skyBottom:8171732,fogHex:12378359,fogDensity:0.0062,sunHex:16774620,sunIntensity:1.55,hemiSky:14676735,hemiGround:6058834,hemiIntensity:1.05,starAmount:0,moonOpacity:0,lanternGlow:0.14,particleColorA:16758741,particleColorB:16639626,particleSize:0.24},scarlet:{skyTop:6033448,skyHorizon:14047853,skyBottom:4985892,fogHex:12733022,fogDensity:0.0145,sunHex:16752296,sunIntensity:1.18,hemiSky:16754360,hemiGround:5054253,hemiIntensity:0.9,starAmount:0.08,moonOpacity:0.18,lanternGlow:0.58,particleColorA:16478597,particleColorB:16622767,particleSize:0.3},night:{skyTop:462116,skyHorizon:1715802,skyBottom:792368,fogHex:1385802,fogDensity:0.0108,sunHex:12113151,sunIntensity:0.62,hemiSky:5008560,hemiGround:1383988,hemiIntensity:0.62,starAmount:1,moonOpacity:1,lanternGlow:1,particleColorA:16707722,particleColorB:8843180,particleSize:0.28},snow:{skyTop:8365260,skyHorizon:15331064,skyBottom:12176610,fogHex:14674421,fogDensity:0.0112,sunHex:16120319,sunIntensity:1.32,hemiSky:16317180,hemiGround:8162464,hemiIntensity:1.08,starAmount:0,moonOpacity:0,lanternGlow:0.35,particleColorA:16777215,particleColorB:16502760,particleSize:0.26}},H6=340,S8=6;function AY(){let J=document.createElement("canvas");J.width=64,J.height=64;let Q=J.getContext("2d"),$=Q.createRadialGradient(32,32,2,32,32,32);$.addColorStop(0,"rgba(255, 255, 255, 1.0)"),$.addColorStop(0.32,"rgba(255, 244, 210, 0.72)"),$.addColorStop(0.68,"rgba(255, 210, 140, 0.22)"),$.addColorStop(1,"rgba(255, 180, 100, 0.0)"),Q.fillStyle=$,Q.fillRect(0,0,64,64);let K=new eJ(J);return K.needsUpdate=!0,K}class zK{group=new j0;skyMesh;skyMat;moonGroup=new j0;moonDiscGeo;moonDiscMat;moonHaloMat;glowTex;petalTex;pointLights=[];bestIdxScratch=new Int32Array(S8);bestD2Scratch=new Float64Array(S8);haloGroup=new j0;haloSprites=[];builtAnchorVer=-1;particles;partPos;partCol;partSeeds;partMat;curSkyTop=new I0(q9.clear.skyTop);curSkyHorizon=new I0(q9.clear.skyHorizon);curSkyBottom=new I0(q9.clear.skyBottom);curFog=new I0(q9.clear.fogHex);curSun=new I0(q9.clear.sunHex);curHemiSky=new I0(q9.clear.hemiSky);curHemiGround=new I0(q9.clear.hemiGround);curFogDensity=q9.clear.fogDensity;curSunIntensity=q9.clear.sunIntensity;curHemiIntensity=q9.clear.hemiIntensity;curStar=0;curMoon=0;curLanternGlow=q9.clear.lanternGlow;lastParticleWeather=null;lastFxNow=0;tmpColor=new I0;constructor(){this.group.name="Weather3D",this.glowTex=AY();let J=document.createElement("canvas");J.width=16,J.height=16;let Q=J.getContext("2d");Q.fillStyle="#ffffff",Q.beginPath(),Q.ellipse(8,8,6,4.5,Math.PI/6,0,Math.PI*2),Q.fill(),this.petalTex=new eJ(J),this.petalTex.needsUpdate=!0,this.skyMat=new W9({vertexShader:BY,fragmentShader:IY,side:sJ,depthWrite:!1,uniforms:{uTopColor:{value:this.curSkyTop.clone()},uHorizonColor:{value:this.curSkyHorizon.clone()},uBottomColor:{value:this.curSkyBottom.clone()},uStarAmount:{value:0},uTime:{value:0}}}),this.skyMesh=new m(new VJ(185,24,16),this.skyMat),this.skyMesh.renderOrder=-2,this.group.add(this.skyMesh),this.moonDiscMat=new n0({color:16775388,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.moonDiscGeo=new VJ(7.6,18,14);let $=new m(this.moonDiscGeo,this.moonDiscMat);this.moonHaloMat=new Q6({map:this.glowTex,color:16707722,transparent:!0,opacity:0,blending:iJ,depthWrite:!1,fog:!1});let K=new $6(this.moonHaloMat);K.scale.set(36,36,1),this.moonGroup.add($,K),this.moonGroup.visible=!1,this.group.add(this.moonGroup);for(let U=0;U<S8;U++){let H=new c7(16762477,0,11,1.8);this.pointLights.push(H),this.group.add(H)}this.group.add(this.haloGroup),this.partPos=new Float32Array(H6*3),this.partCol=new Float32Array(H6*3),this.partSeeds=new Float32Array(H6*4);for(let U=0;U<H6;U++)this.partPos[U*3]=(Math.random()-0.5)*34,this.partPos[U*3+1]=0.4+Math.random()*9.5,this.partPos[U*3+2]=(Math.random()-0.5)*34,this.partSeeds[U*4]=Math.random()*Math.PI*2,this.partSeeds[U*4+1]=0.6+Math.random()*0.9,this.partSeeds[U*4+2]=Math.random(),this.partSeeds[U*4+3]=(Math.random()-0.5)*2;let Z=new zJ;Z.setAttribute("position",new Q9(this.partPos,3)),Z.setAttribute("color",new Q9(this.partCol,3)),this.partMat=new y6({size:0.25,map:this.glowTex,vertexColors:!0,transparent:!0,opacity:0.92,depthWrite:!1,blending:iJ,sizeAttenuation:!0}),this.particles=new f7(Z,this.partMat),this.particles.frustumCulled=!1,this.group.add(this.particles)}syncHalos(J,Q){if(this.builtAnchorVer===Q)return;this.builtAnchorVer=Q;while(this.haloGroup.children.length>0){let $=this.haloGroup.children[0];if(this.haloGroup.remove($),$ instanceof $6)$.material.dispose()}this.haloSprites.length=0;for(let $ of J){let K=new Q6({map:this.glowTex,color:$.color,transparent:!0,opacity:0.2,blending:iJ,depthWrite:!1}),Z=new $6(K);Z.position.set($.x,$.y,$.z);let U=$.kind==="bonfire"?2.6:$.kind==="stall"?2.2:1.75;Z.scale.set(U,U,1),this.haloGroup.add(Z),this.haloSprites.push({sprite:Z,anchor:$})}}recolorParticles(J){if(this.lastParticleWeather===J)return;this.lastParticleWeather=J;let Q=q9[J],$=new I0(Q.particleColorA),K=new I0(Q.particleColorB);for(let U=0;U<H6;U++){let H=this.partSeeds[U*4+2];this.tmpColor.copy($).lerp(K,H),this.partCol[U*3]=this.tmpColor.r,this.partCol[U*3+1]=this.tmpColor.g,this.partCol[U*3+2]=this.tmpColor.b}this.particles.geometry.attributes.color.needsUpdate=!0,this.partMat.size=Q.particleSize;let Z=J==="clear"||J==="snow";this.partMat.map=Z?this.petalTex:this.glowTex,this.partMat.blending=Z?V8:iJ,this.partMat.opacity=Z?0.8:0.94,this.partMat.needsUpdate=!0}update(J,Q,$,K,Z,U,H,W,X,q,G=0){let Y=q9[$],F=Math.min(1,1-Math.exp(-J*3.2));if(this.curSkyTop.lerp(this.tmpColor.setHex(Y.skyTop),F),this.curSkyHorizon.lerp(this.tmpColor.setHex(Y.skyHorizon),F),this.curSkyBottom.lerp(this.tmpColor.setHex(Y.skyBottom),F),this.curFog.lerp(this.tmpColor.setHex(Y.fogHex),F),this.curSun.lerp(this.tmpColor.setHex(Y.sunHex),F),this.curHemiSky.lerp(this.tmpColor.setHex(Y.hemiSky),F),this.curHemiGround.lerp(this.tmpColor.setHex(Y.hemiGround),F),this.curFogDensity+=(Y.fogDensity-this.curFogDensity)*F,this.curSunIntensity+=(Y.sunIntensity-this.curSunIntensity)*F,this.curHemiIntensity+=(Y.hemiIntensity-this.curHemiIntensity)*F,this.curStar+=(Y.starAmount-this.curStar)*F,this.curMoon+=(Y.moonOpacity-this.curMoon)*F,this.curLanternGlow+=(Y.lanternGlow-this.curLanternGlow)*F,H.color.copy(this.curFog),H.density=this.curFogDensity,U.background instanceof I0)U.background.copy(this.curFog);if(W.color.copy(this.curSun),W.intensity=this.curSunIntensity,X.color.copy(this.curHemiSky),X.groundColor.copy(this.curHemiGround),X.intensity=this.curHemiIntensity,this.skyMesh.position.copy(Z),this.skyMat.uniforms.uTopColor.value.copy(this.curSkyTop),this.skyMat.uniforms.uHorizonColor.value.copy(this.curSkyHorizon),this.skyMat.uniforms.uBottomColor.value.copy(this.curSkyBottom),this.skyMat.uniforms.uStarAmount.value=this.curStar,this.skyMat.uniforms.uTime.value=Q*0.001,this.moonGroup.visible=this.curMoon>0.02,this.moonGroup.visible)this.moonGroup.position.set(Z.x-10,Z.y+10,Z.z-132),this.moonDiscMat.opacity=this.curMoon,this.moonHaloMat.opacity=this.curMoon*0.65;this.syncHalos(q,G);let N=Q*0.006;for(let _=0;_<this.haloSprites.length;_++){let D=this.haloSprites[_],R=D.anchor.kind==="bonfire"?0.85+0.25*Math.sin(N*2.1+_):0.92+0.08*Math.sin(N+_*1.7),P=D.sprite.material;P.opacity=Math.min(0.95,this.curLanternGlow*D.anchor.intensity*0.72*R),D.sprite.visible=P.opacity>0.04}if(this.curLanternGlow>0.22&&q.length>0){let _=this.bestIdxScratch,D=this.bestD2Scratch;for(let R=0;R<S8;R++)_[R]=-1,D[R]=1/0;for(let R=0;R<q.length;R++){let P=q[R],v=P.x-K.x,S=P.z-K.z,w=v*v+S*S;if(w>420)continue;let x=0;for(let T=1;T<S8;T++)if(D[T]>D[x])x=T;if(w<D[x])D[x]=w,_[x]=R}for(let R=0;R<S8;R++){let P=this.pointLights[R],v=_[R];if(v>=0){let S=q[v],w=S.kind==="bonfire"?0.88+0.22*Math.sin(N*2.4+v):0.96+0.04*Math.sin(N+v);P.position.set(S.x,S.y+0.25,S.z),P.color.setHex(S.color),P.intensity=this.curLanternGlow*3.8*S.intensity*w}else P.intensity=0}}else for(let _=0;_<S8;_++)this.pointLights[_].intensity=0;this.recolorParticles($);let V=this.lastFxNow>0?Math.max(0,Math.min(0.08,(Q-this.lastFxNow)*0.001)):J;this.lastFxNow=Q;let k=34,O=k*0.5,E=$==="night",M=$==="snow",L=E?0:M?1.85:$==="scarlet"?0.35:0.72,B=E?0.32:M?-0.95:$==="scarlet"?0.75:0.45,z=Q*0.001;for(let _=0;_<H6;_++){let D=_*3,R=this.partSeeds[_*4],P=this.partSeeds[_*4+1],v=this.partSeeds[_*4+3],S=this.partPos[D],w=this.partPos[D+1],x=this.partPos[D+2];if(V>0){if(E){if(S+=Math.sin(z*1.1+R)*0.55*V,w+=Math.cos(z*1.6+R*1.3)*0.42*V,x+=Math.cos(z*0.95+R*0.7)*0.55*V,w<0.45)w=0.45+Math.random()*2.2;if(w>4.2)w=1.2+Math.random()*2}else if(S+=(B*P+Math.sin(z*1.4+R)*0.45)*V,w-=L*P*V,x+=(v*0.35+Math.cos(z*1.2+R)*0.35)*V,w<0.1)w=8.5+Math.random()*2.5}S=K.x+((S-K.x+O)%k+k)%k-O,x=K.z+((x-K.z+O)%k+k)%k-O,this.partPos[D]=S,this.partPos[D+1]=w,this.partPos[D+2]=x}this.particles.geometry.attributes.position.needsUpdate=!0}dispose(){this.skyMesh.geometry.dispose(),this.skyMat.dispose(),this.moonDiscGeo.dispose(),this.moonDiscMat.dispose(),this.moonHaloMat.dispose(),this.glowTex.dispose(),this.petalTex.dispose(),this.particles.geometry.dispose(),this.partMat.dispose();for(let J of this.haloSprites)J.sprite.material.dispose()}}function SE(J){let{canvas:Q,hudCanvas:$,onContextLost:K}=J,Z=$.getContext("2d"),U=new GK({canvas:Q,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});U.outputColorSpace=$9,U.toneMapping=A6,U.toneMappingExposure=1.08,U.shadowMap.enabled=!0,U.shadowMap.type=R7;let H=(o)=>{o.preventDefault(),K?.()};Q.addEventListener("webglcontextlost",H);let W=new S7,X=new I0(12378359),q=new j6(X.getHex(),0.0085);W.background=X.clone(),W.fog=q;let G=new u7(14676735,6058834,1.05);W.add(G);let Y=new s7(16774624,1.55);Y.position.set(18,28,16),Y.castShadow=!0,Y.shadow.mapSize.width=1024,Y.shadow.mapSize.height=1024,Y.shadow.camera.near=2,Y.shadow.camera.far=90,Y.shadow.camera.left=-26,Y.shadow.camera.right=26,Y.shadow.camera.top=26,Y.shadow.camera.bottom=-26,Y.shadow.bias=-0.0008,W.add(Y),W.add(Y.target);let F=new DK,N=new IK,V=new BK,k=new LK,O=new RK(N);O.setBespokeLandmarkBuilder((o,U0,c,s,Q0,H0)=>k.build(o,U0,c,s,Q0,H0),()=>k.clearGeometries());let E=new VK(N),M=new AK(N),L=new zK,B=new kK,z=[];W.add(L.group),W.add(V.group),W.add(O.group),W.add(E.group),W.add(M.group),W.add(B.group);let _=window.innerWidth||1,D=window.innerHeight||1,R=1,P=1,v=Q.getBoundingClientRect(),S=null,w=0,x=!1,T=60,d=0,a=0,b=0,K0=document.getElementById("perf-hud"),g=()=>{if(Q.style.display==="none")return;_=window.innerWidth||1,D=window.innerHeight||1;let o=Math.min(window.devicePixelRatio||1,2),c=Math.sqrt(2073600/Math.max(1,_*D)),s=o*P;if(s>c)s=Math.max(0.75,c);R=Math.max(0.5,s),U.setPixelRatio(R),U.setSize(_,D,!1),$.width=Math.max(2,Math.floor(_*R)),$.height=Math.max(2,Math.floor(D*R)),$.style.width=`${_}px`,$.style.height=`${D}px`,F.setAspect(_/D);let Q0=Q.getBoundingClientRect();if(Q0.width>1&&Q0.height>1)v=Q0};return g(),window.addEventListener("resize",g),{render:(o)=>{let U0=performance.now(),{now:c,dt:s,simMs:Q0,rttMs:H0,jitterMs:G0,slowLine:F0,grid:b0,tilemap:y0,sprites:S0,worldVersion:l0,buildingList:g0,objectList:i0,local:r0,renderX:HJ,renderY:FJ,transport:o0,busSystem:GJ,easterEggs:MJ,weather:_J}=o;S=b0;let CJ=MJ?MJ.getFxNow(c):c,h=_J?_J.mode:"clear";if(s>0)T=T*0.9+1/s*0.1;V.ensureBuilt(y0,l0);let PJ=y0?.getData()??null;O.ensureBuilt(g0,i0,S0,PJ,l0);let t0=o0?.getCameraTarget()??GJ?.getCameraTarget()??null,wJ=t0?t0.x:HJ,R0=t0?t0.y:FJ,NJ=o0?.mode==="cablecar"?3.8:o0?.mode==="catapult_fly"?2.4:0.35,f0=0,m0=0;if(o0){let $0=o0.getShakeOffset(c);f0+=$0.sx,m0+=$0.sy}if(MJ){let $0=MJ.getShakeOffset(c);f0+=$0.sx,m0+=$0.sy}F.update(s,wJ,R0,NJ,Boolean(t0),f0,m0,b0);let TJ=F.getYawRad(),C=Math.round(F.target.x),I=Math.round(F.target.z);Y.target.position.set(C,0,I),Y.position.set(C+18,28,I+16),L.update(s,CJ,h,F.target,F.camera.position,W,q,Y,G,O.lightAnchors,O.buildVersion),V.update(s,CJ,h,q.color,q.density),O.update(c,CJ,TJ,r0.clickRing,PJ),E.update(o,TJ,CJ);let p=Boolean(o0?.hidesGroundPlayer())||Boolean(GJ?.isRiding());B.update(CJ,TJ,b0,HJ,FJ,p,o.spellFx,o.passport,o.critters),z.length=0;let Z0=o.skins[o.mySkinIdx%Math.max(1,o.skins.length)]?.sprite??"characters/player.png";if(M.update(c,CJ,s,TJ,h,PJ,S0,Z0,GJ,o0,E.busPassengers,E.cablePassengers,z),U.render(W,F.camera),v.width<=1)v=Q.getBoundingClientRect();if(E.drawHudOverlay(Z,_,D,R,v,F,c,z),MJ?.isTimeStopped(c))Z.setTransform(R,0,0,R,0,0),Z.fillStyle="rgba(148, 163, 184, 0.24)",Z.fillRect(0,0,_,D),Z.strokeStyle="rgba(199, 210, 254, 0.55)",Z.lineWidth=4,Z.strokeRect(2,2,_-4,D-4);if(w>0.01){if(Z.setTransform(R,0,0,R,0,0),Z.fillStyle="#0c0a09",Z.globalAlpha=w,Z.fillRect(0,0,_,D),Z.globalAlpha=1,!x)w=Math.max(0,w-s*4.5)}if(K0&&K0.classList.contains("open")){let $0=performance.now()-U0;if(d=d*0.85+Q0*0.15,a=a*0.85+$0*0.15,c-b>200){b=c;let X0=G0!==void 0?` (jit ${Math.round(G0)} ms)`:"",N0=U.info.render;K0.textContent=`MODE  : 3D HD-2D (${F.getPreset()})
FPS   : ${Math.round(T)}
Sim   : ${d.toFixed(2)} ms
Draw  : ${a.toFixed(2)} ms (${N0.calls} calls / ${N0.triangles} tris)
RTT   : ${Math.round(H0)} ms${X0}
DPR   : ${R.toFixed(2)} (Q ${Math.round(P*100)}%)`+(F0?`
${F0}`:"")}}},resize:g,setActive(o){if(o)g();else Z.setTransform(1,0,0,1,0,0),Z.clearRect(0,0,$.width,$.height)},snapCamera(o,U0,c){let s=c??S;if(!s)return;F.snapTo2DPx(o,U0,s)},viewTiles(){return F.viewTiles()},screenToWorldPx(o,U0,c){let s=c??S;if(!s){let Q0=F.screenToGround(o,U0,Q);return{x:Q0.x*32,y:Q0.z*32}}return F.screenToWorldPx(o,U0,Q,s)},screenToTile(o,U0,c){return F.screenToTile(o,U0,Q)},projectTileToClient(o,U0,c=0){if(v.width<=1)v=Q.getBoundingClientRect();return F.projectWorldToClient(ZJ(o),c,UJ(U0),v)},getCameraYawRad:()=>F.getYawRad(),getPreset:()=>F.getPreset(),cyclePreset:()=>F.cyclePreset(),rotateYaw:(o)=>F.rotateYaw(o),tiltPitch:(o)=>F.tiltPitch(o),zoomBy:(o)=>F.zoomBy(o),resetCamera:()=>F.reset(),stepDownQuality(){if(P<=0.5)return!1;return P=P<=0.75?0.5:0.75,g(),!0},triggerFade(){x=!1,w=1},holdFade(){w=1,x=!0},releaseFade(){x=!1},captureFrameToCanvas(o,U0,c,s,Q0,H0,G0,F0,b0){try{return U.render(W,F.camera),o.drawImage(Q,U0,c,s,Q0,H0,G0,F0,b0),o.drawImage($,U0,c,s,Q0,H0,G0,F0,b0),!0}catch{return!1}},dispose(){window.removeEventListener("resize",g),Q.removeEventListener("webglcontextlost",H),L.dispose(),M.dispose(),B.dispose(),V.dispose(),O.dispose(),k.dispose(),E.dispose(),N.dispose(),U.dispose()}}}export{SE as createCampus3DRenderer};
