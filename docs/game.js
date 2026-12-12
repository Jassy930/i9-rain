var LZ="180";var VZ=0,bQ=1,BZ=2;var gQ=1,zZ=2,L6=3,Q7=0,x8=1,b8=2,$7=0,r9=1,V6=2,pQ=3,lQ=4,CZ=5,K9=100,wZ=101,_Z=102,IZ=103,PZ=104,TZ=200,AZ=201,SZ=202,jZ=203,vZ=204,yZ=205,fZ=206,hZ=207,xZ=208,bZ=209,gZ=210,pZ=211,lZ=212,dZ=213,mZ=214,JJ=0,QJ=1,$J=2,t9=3,WJ=4,ZJ=5,HJ=6,YJ=7,uZ=0,cZ=1,nZ=2,g6=0,sZ=1,oZ=2,iZ=3,aZ=4,rZ=5,tZ=6,eZ=7;var U9=301,B7=302,G9=303,XJ=304,e9=306,p6=1000,KJ=1001,UJ=1002,l6=1003,GJ=1004;var z7=1005;var E6=1006,E9=1007;var q6=1008;var B6=1009,J5=1010,Q5=1011,J1=1012,dQ=1013,q9=1014,W7=1015,C7=1016,mQ=1017,uQ=1018,N9=1020,$5=35902,W5=35899,Z5=1021,H5=1022,z6=1023,EJ=1026,Q1=1027,Y5=1028,cQ=1029,X5=1030,nQ=1031;var sQ=1033,qJ=33776,NJ=33777,OJ=33778,FJ=33779,oQ=35840,iQ=35841,aQ=35842,rQ=35843,tQ=36196,eQ=37492,J$=37496,Q$=37808,$$=37809,W$=37810,Z$=37811,H$=37812,Y$=37813,X$=37814,K$=37815,U$=37816,G$=37817,E$=37818,q$=37819,N$=37820,O$=37821,F$=36492,R$=36494,M$=36495,k$=36283,D$=36284,L$=36285,V$=36286;var B$=2300,RJ=2301;var z$=0,$1=1,O9=2;var K5=3201;var U5=0,G5=1,w7="",C6="srgb",g8="srgb-linear",C$="linear",U8="srgb";var E5=512,q5=513,N5=514,w$=515,O5=516,F5=517,R5=518,M5=519;var _$=35048;var I$="300 es",P$=2000;class Z7{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let Z=W.indexOf(Q);if(Z!==-1)W.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let Z=0,H=W.length;Z<H;Z++)W[Z].call(this,J);J.target=null}}}var A8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fW=1234567,s9=Math.PI/180,L7=180/Math.PI;function U6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(A8[J&255]+A8[J>>8&255]+A8[J>>16&255]+A8[J>>24&255]+"-"+A8[Q&255]+A8[Q>>8&255]+"-"+A8[Q>>16&15|64]+A8[Q>>24&255]+"-"+A8[$&63|128]+A8[$>>8&255]+"-"+A8[$>>16&255]+A8[$>>24&255]+A8[W&255]+A8[W>>8&255]+A8[W>>16&255]+A8[W>>24&255]).toLowerCase()}function c0(J,Q,$){return Math.max(Q,Math.min($,J))}function T$(J,Q){return(J%Q+Q)%Q}function wY(J,Q,$,W,Z){return W+(J-Q)*(Z-W)/($-Q)}function _Y(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function o9(J,Q,$){return(1-$)*J+$*Q}function IY(J,Q,$,W){return o9(J,Q,1-Math.exp(-$*W))}function PY(J,Q=1){return Q-Math.abs(T$(J,Q*2)-Q)}function TY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function AY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function SY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function jY(J,Q){return J+Math.random()*(Q-J)}function vY(J){return J*(0.5-Math.random())}function yY(J){if(J!==void 0)fW=J;let Q=fW+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function fY(J){return J*s9}function hY(J){return J*L7}function xY(J){return(J&J-1)===0&&J!==0}function bY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function gY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function pY(J,Q,$,W,Z){let{cos:H,sin:Y}=Math,X=H($/2),K=Y($/2),U=H((Q+W)/2),G=Y((Q+W)/2),E=H((Q-W)/2),q=Y((Q-W)/2),F=H((W-Q)/2),R=Y((W-Q)/2);switch(Z){case"XYX":J.set(X*G,K*E,K*q,X*U);break;case"YZY":J.set(K*q,X*G,K*E,X*U);break;case"ZXZ":J.set(K*E,K*q,X*G,X*U);break;case"XZX":J.set(X*G,K*R,K*F,X*U);break;case"YXY":J.set(K*F,X*G,K*R,X*U);break;case"ZYZ":J.set(K*R,K*F,X*G,X*U);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function K6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function W8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var A$={DEG2RAD:s9,RAD2DEG:L7,generateUUID:U6,clamp:c0,euclideanModulo:T$,mapLinear:wY,inverseLerp:_Y,lerp:o9,damp:IY,pingpong:PY,smoothstep:TY,smootherstep:AY,randInt:SY,randFloat:jY,randFloatSpread:vY,seededRandom:yY,degToRad:fY,radToDeg:hY,isPowerOfTwo:xY,ceilPowerOfTwo:bY,floorPowerOfTwo:gY,setQuaternionFromProperEuler:pY,normalize:W8,denormalize:K6};class F0{constructor(J=0,Q=0){F0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(c0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=this.x-J.x,H=this.y-J.y;return this.x=Z*$-H*W+J.x,this.y=Z*W+H*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class N6{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,Z,H,Y){let X=$[W+0],K=$[W+1],U=$[W+2],G=$[W+3],E=Z[H+0],q=Z[H+1],F=Z[H+2],R=Z[H+3];if(Y===0){J[Q+0]=X,J[Q+1]=K,J[Q+2]=U,J[Q+3]=G;return}if(Y===1){J[Q+0]=E,J[Q+1]=q,J[Q+2]=F,J[Q+3]=R;return}if(G!==R||X!==E||K!==q||U!==F){let k=1-Y,O=X*E+K*q+U*F+G*R,N=O>=0?1:-1,B=1-O*O;if(B>Number.EPSILON){let C=Math.sqrt(B),I=Math.atan2(C,O*N);k=Math.sin(k*I)/C,Y=Math.sin(Y*I)/C}let D=Y*N;if(X=X*k+E*D,K=K*k+q*D,U=U*k+F*D,G=G*k+R*D,k===1-Y){let C=1/Math.sqrt(X*X+K*K+U*U+G*G);X*=C,K*=C,U*=C,G*=C}}J[Q]=X,J[Q+1]=K,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,W,Z,H){let Y=$[W],X=$[W+1],K=$[W+2],U=$[W+3],G=Z[H],E=Z[H+1],q=Z[H+2],F=Z[H+3];return J[Q]=Y*F+U*G+X*q-K*E,J[Q+1]=X*F+U*E+K*G-Y*q,J[Q+2]=K*F+U*q+Y*E-X*G,J[Q+3]=U*F-Y*G-X*E-K*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:Z,_order:H}=J,Y=Math.cos,X=Math.sin,K=Y($/2),U=Y(W/2),G=Y(Z/2),E=X($/2),q=X(W/2),F=X(Z/2);switch(H){case"XYZ":this._x=E*U*G+K*q*F,this._y=K*q*G-E*U*F,this._z=K*U*F+E*q*G,this._w=K*U*G-E*q*F;break;case"YXZ":this._x=E*U*G+K*q*F,this._y=K*q*G-E*U*F,this._z=K*U*F-E*q*G,this._w=K*U*G+E*q*F;break;case"ZXY":this._x=E*U*G-K*q*F,this._y=K*q*G+E*U*F,this._z=K*U*F+E*q*G,this._w=K*U*G-E*q*F;break;case"ZYX":this._x=E*U*G-K*q*F,this._y=K*q*G+E*U*F,this._z=K*U*F-E*q*G,this._w=K*U*G+E*q*F;break;case"YZX":this._x=E*U*G+K*q*F,this._y=K*q*G+E*U*F,this._z=K*U*F-E*q*G,this._w=K*U*G-E*q*F;break;case"XZY":this._x=E*U*G-K*q*F,this._y=K*q*G-E*U*F,this._z=K*U*F+E*q*G,this._w=K*U*G+E*q*F;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+H)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],Z=Q[8],H=Q[1],Y=Q[5],X=Q[9],K=Q[2],U=Q[6],G=Q[10],E=$+Y+G;if(E>0){let q=0.5/Math.sqrt(E+1);this._w=0.25/q,this._x=(U-X)*q,this._y=(Z-K)*q,this._z=(H-W)*q}else if($>Y&&$>G){let q=2*Math.sqrt(1+$-Y-G);this._w=(U-X)/q,this._x=0.25*q,this._y=(W+H)/q,this._z=(Z+K)/q}else if(Y>G){let q=2*Math.sqrt(1+Y-$-G);this._w=(Z-K)/q,this._x=(W+H)/q,this._y=0.25*q,this._z=(X+U)/q}else{let q=2*Math.sqrt(1+G-$-Y);this._w=(H-W)/q,this._x=(Z+K)/q,this._y=(X+U)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(c0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:Z,_w:H}=J,Y=Q._x,X=Q._y,K=Q._z,U=Q._w;return this._x=$*U+H*Y+W*K-Z*X,this._y=W*U+H*X+Z*Y-$*K,this._z=Z*U+H*K+$*X-W*Y,this._w=H*U-$*Y-W*X-Z*K,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,W=this._y,Z=this._z,H=this._w,Y=H*J._w+$*J._x+W*J._y+Z*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=H,this._x=$,this._y=W,this._z=Z,this;let X=1-Y*Y;if(X<=Number.EPSILON){let q=1-Q;return this._w=q*H+Q*this._w,this._x=q*$+Q*this._x,this._y=q*W+Q*this._y,this._z=q*Z+Q*this._z,this.normalize(),this}let K=Math.sqrt(X),U=Math.atan2(K,Y),G=Math.sin((1-Q)*U)/K,E=Math.sin(Q*U)/K;return this._w=H*G+this._w*E,this._x=$*G+this._x*E,this._y=W*G+this._y*E,this._z=Z*G+this._z*E,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(J=0,Q=0,$=0){A.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(hW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(hW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*W,this.y=Z[1]*Q+Z[4]*$+Z[7]*W,this.z=Z[2]*Q+Z[5]*$+Z[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements,H=1/(Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*W+Z[12])*H,this.y=(Z[1]*Q+Z[5]*$+Z[9]*W+Z[13])*H,this.z=(Z[2]*Q+Z[6]*$+Z[10]*W+Z[14])*H,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,Z=J.x,H=J.y,Y=J.z,X=J.w,K=2*(H*W-Y*$),U=2*(Y*Q-Z*W),G=2*(Z*$-H*Q);return this.x=Q+X*K+H*G-Y*U,this.y=$+X*U+Y*K-Z*G,this.z=W+X*G+Z*U-H*K,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W,this.y=Z[1]*Q+Z[5]*$+Z[9]*W,this.z=Z[2]*Q+Z[6]*$+Z[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this.z=c0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this.z=c0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:Z}=J,H=Q.x,Y=Q.y,X=Q.z;return this.x=W*X-Z*Y,this.y=Z*H-$*X,this.z=$*Y-W*H,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return YQ.copy(this).projectOnVector(J),this.sub(YQ)}reflect(J){return this.sub(YQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(c0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var YQ=new A,hW=new N6;class m0{constructor(J,Q,$,W,Z,H,Y,X,K){if(m0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,H,Y,X,K)}set(J,Q,$,W,Z,H,Y,X,K){let U=this.elements;return U[0]=J,U[1]=W,U[2]=Y,U[3]=Q,U[4]=Z,U[5]=X,U[6]=$,U[7]=H,U[8]=K,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,H=$[0],Y=$[3],X=$[6],K=$[1],U=$[4],G=$[7],E=$[2],q=$[5],F=$[8],R=W[0],k=W[3],O=W[6],N=W[1],B=W[4],D=W[7],C=W[2],I=W[5],_=W[8];return Z[0]=H*R+Y*N+X*C,Z[3]=H*k+Y*B+X*I,Z[6]=H*O+Y*D+X*_,Z[1]=K*R+U*N+G*C,Z[4]=K*k+U*B+G*I,Z[7]=K*O+U*D+G*_,Z[2]=E*R+q*N+F*C,Z[5]=E*k+q*B+F*I,Z[8]=E*O+q*D+F*_,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],H=J[4],Y=J[5],X=J[6],K=J[7],U=J[8];return Q*H*U-Q*Y*K-$*Z*U+$*Y*X+W*Z*K-W*H*X}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],H=J[4],Y=J[5],X=J[6],K=J[7],U=J[8],G=U*H-Y*K,E=Y*X-U*Z,q=K*Z-H*X,F=Q*G+$*E+W*q;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/F;return J[0]=G*R,J[1]=(W*K-U*$)*R,J[2]=(Y*$-W*H)*R,J[3]=E*R,J[4]=(U*Q-W*X)*R,J[5]=(W*Z-Y*Q)*R,J[6]=q*R,J[7]=($*X-K*Q)*R,J[8]=(H*Q-$*Z)*R,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,Z,H,Y){let X=Math.cos(Z),K=Math.sin(Z);return this.set($*X,$*K,-$*(X*H+K*Y)+H+J,-W*K,W*X,-W*(-K*H+X*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply(XQ.makeScale(J,Q)),this}rotate(J){return this.premultiply(XQ.makeRotation(-J)),this}translate(J,Q){return this.premultiply(XQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var XQ=new m0;function S$(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function Y9(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function k5(){let J=Y9("canvas");return J.style.display="block",J}var xW={};function X9(J){if(J in xW)return;xW[J]=!0,console.warn(J)}function D5(J,Q,$){return new Promise(function(W,Z){function H(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(H,$);break;default:W()}}setTimeout(H,$)})}var bW=new m0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),gW=new m0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function lY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,H,Y){if(this.enabled===!1||H===Y||!H||!Y)return Z;if(this.spaces[H].transfer==="srgb")Z.r=h6(Z.r),Z.g=h6(Z.g),Z.b=h6(Z.b);if(this.spaces[H].primaries!==this.spaces[Y].primaries)Z.applyMatrix3(this.spaces[H].toXYZ),Z.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")Z.r=H9(Z.r),Z.g=H9(Z.g),Z.b=H9(Z.b);return Z},workingToColorSpace:function(Z,H){return this.convert(Z,this.workingColorSpace,H)},colorSpaceToWorking:function(Z,H){return this.convert(Z,H,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,H=this.workingColorSpace){return Z.fromArray(this.spaces[H].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,H,Y){return Z.copy(this.spaces[H].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(Z,H){return X9("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),J.workingToColorSpace(Z,H)},toWorkingColorSpace:function(Z,H){return X9("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),J.colorSpaceToWorking(Z,H)}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:bW,fromXYZ:gW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:bW,fromXYZ:gW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var i0=lY();function h6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function H9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var l7;class j${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(l7===void 0)l7=Y9("canvas");l7.width=J.width,l7.height=J.height;let W=l7.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=l7}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=Y9("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),Z=W.data;for(let H=0;H<Z.length;H++)Z[H]=h6(Z[H]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(h6(Q[$]/255)*255);else Q[$]=h6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var dY=0;class W1{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dY++}),this.uuid=U6(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(Q instanceof VideoFrame)J.set(Q.displayHeight,Q.displayWidth,0);else if(Q!==null)J.set(Q.width,Q.height,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let Z;if(Array.isArray(W)){Z=[];for(let H=0,Y=W.length;H<Y;H++)if(W[H].isDataTexture)Z.push(KQ(W[H].image));else Z.push(KQ(W[H]))}else Z=KQ(W);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function KQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return j$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var mY=0,UQ=new A;class L8 extends Z7{constructor(J=L8.DEFAULT_IMAGE,Q=L8.DEFAULT_MAPPING,$=1001,W=1001,Z=1006,H=1008,Y=1023,X=1009,K=L8.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:mY++}),this.uuid=U6(),this.name="",this.source=new W1(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=Z,this.minFilter=H,this.anisotropy=K,this.format=Y,this.internalFormat=null,this.type=X,this.offset=new F0(0,0),this.repeat=new F0(1,1),this.center=new F0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new m0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(UQ).x}get height(){return this.source.getSize(UQ).y}get depth(){return this.source.getSize(UQ).z}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}L8.DEFAULT_IMAGE=null;L8.DEFAULT_MAPPING=300;L8.DEFAULT_ANISOTROPY=1;class r0{constructor(J=0,Q=0,$=0,W=1){r0.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=this.w,H=J.elements;return this.x=H[0]*Q+H[4]*$+H[8]*W+H[12]*Z,this.y=H[1]*Q+H[5]*$+H[9]*W+H[13]*Z,this.z=H[2]*Q+H[6]*$+H[10]*W+H[14]*Z,this.w=H[3]*Q+H[7]*$+H[11]*W+H[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,Z,H=0.01,Y=0.1,X=J.elements,K=X[0],U=X[4],G=X[8],E=X[1],q=X[5],F=X[9],R=X[2],k=X[6],O=X[10];if(Math.abs(U-E)<0.01&&Math.abs(G-R)<0.01&&Math.abs(F-k)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(G+R)<0.1&&Math.abs(F+k)<0.1&&Math.abs(K+q+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(K+1)/2,D=(q+1)/2,C=(O+1)/2,I=(U+E)/4,_=(G+R)/4,P=(F+k)/4;if(B>D&&B>C)if(B<0.01)$=0,W=0.707106781,Z=0.707106781;else $=Math.sqrt(B),W=I/$,Z=_/$;else if(D>C)if(D<0.01)$=0.707106781,W=0,Z=0.707106781;else W=Math.sqrt(D),$=I/W,Z=P/W;else if(C<0.01)$=0.707106781,W=0.707106781,Z=0;else Z=Math.sqrt(C),$=_/Z,W=P/Z;return this.set($,W,Z,Q),this}let N=Math.sqrt((k-F)*(k-F)+(G-R)*(G-R)+(E-U)*(E-U));if(Math.abs(N)<0.001)N=1;return this.x=(k-F)/N,this.y=(G-R)/N,this.z=(E-U)/N,this.w=Math.acos((K+q+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=c0(this.x,J.x,Q.x),this.y=c0(this.y,J.y,Q.y),this.z=c0(this.z,J.z,Q.z),this.w=c0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=c0(this.x,J,Q),this.y=c0(this.y,J,Q),this.z=c0(this.z,J,Q),this.w=c0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(c0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class v$ extends Z7{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new r0(0,0,J,Q),this.scissorTest=!1,this.viewport=new r0(0,0,J,Q);let W={width:J,height:Q,depth:$.depth},Z=new L8(W);this.textures=[];let H=$.count;for(let Y=0;Y<H;Y++)this.textures[Y]=Z.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,Z=this.textures.length;W<Z;W++)this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=$,this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new W1(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class O6 extends v${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class MJ extends L8{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class y$ extends L8{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class m8{constructor(J=new A(1/0,1/0,1/0),Q=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(H6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(H6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=H6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0)for(let H=0,Y=Z.count;H<Y;H++){if(J.isMesh===!0)J.getVertexPosition(H,H6);else H6.fromBufferAttribute(Z,H);H6.applyMatrix4(J.matrixWorld),this.expandByPoint(H6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();C1.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();C1.copy($.boundingBox)}C1.applyMatrix4(J.matrixWorld),this.union(C1)}}let W=J.children;for(let Z=0,H=W.length;Z<H;Z++)this.expandByObject(W[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,H6),H6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(h9),w1.subVectors(this.max,h9),d7.subVectors(J.a,h9),m7.subVectors(J.b,h9),u7.subVectors(J.c,h9),o6.subVectors(m7,d7),i6.subVectors(u7,m7),R7.subVectors(d7,u7);let Q=[0,-o6.z,o6.y,0,-i6.z,i6.y,0,-R7.z,R7.y,o6.z,0,-o6.x,i6.z,0,-i6.x,R7.z,0,-R7.x,-o6.y,o6.x,0,-i6.y,i6.x,0,-R7.y,R7.x,0];if(!GQ(Q,d7,m7,u7,w1))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!GQ(Q,d7,m7,u7,w1))return!1;return _1.crossVectors(o6,i6),Q=[_1.x,_1.y,_1.z],GQ(Q,d7,m7,u7,w1)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,H6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(H6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return T6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),T6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),T6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),T6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),T6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),T6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),T6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),T6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(T6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var T6=[new A,new A,new A,new A,new A,new A,new A,new A],H6=new A,C1=new m8,d7=new A,m7=new A,u7=new A,o6=new A,i6=new A,R7=new A,h9=new A,w1=new A,_1=new A,M7=new A;function GQ(J,Q,$,W,Z){for(let H=0,Y=J.length-3;H<=Y;H+=3){M7.fromArray(J,H);let X=Z.x*Math.abs(M7.x)+Z.y*Math.abs(M7.y)+Z.z*Math.abs(M7.z),K=Q.dot(M7),U=$.dot(M7),G=W.dot(M7);if(Math.max(-Math.max(K,U,G),Math.min(K,U,G))>X)return!1}return!0}var uY=new m8,x9=new A,EQ=new A;class a8{constructor(J=new A,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else uY.setFromPoints(J).getCenter($);let W=0;for(let Z=0,H=J.length;Z<H;Z++)W=Math.max(W,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;x9.subVectors(J,this.center);let Q=x9.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(x9,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else EQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(x9.copy(J.center).add(EQ)),this.expandByPoint(x9.copy(J.center).sub(EQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var A6=new A,qQ=new A,I1=new A,a6=new A,NQ=new A,P1=new A,OQ=new A;class F9{constructor(J=new A,Q=new A(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,A6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=A6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return A6.copy(this.origin).addScaledVector(this.direction,Q),A6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){qQ.copy(J).add(Q).multiplyScalar(0.5),I1.copy(Q).sub(J).normalize(),a6.copy(this.origin).sub(qQ);let Z=J.distanceTo(Q)*0.5,H=-this.direction.dot(I1),Y=a6.dot(this.direction),X=-a6.dot(I1),K=a6.lengthSq(),U=Math.abs(1-H*H),G,E,q,F;if(U>0)if(G=H*X-Y,E=H*Y-X,F=Z*U,G>=0)if(E>=-F)if(E<=F){let R=1/U;G*=R,E*=R,q=G*(G+H*E+2*Y)+E*(H*G+E+2*X)+K}else E=Z,G=Math.max(0,-(H*E+Y)),q=-G*G+E*(E+2*X)+K;else E=-Z,G=Math.max(0,-(H*E+Y)),q=-G*G+E*(E+2*X)+K;else if(E<=-F)G=Math.max(0,-(-H*Z+Y)),E=G>0?-Z:Math.min(Math.max(-Z,-X),Z),q=-G*G+E*(E+2*X)+K;else if(E<=F)G=0,E=Math.min(Math.max(-Z,-X),Z),q=E*(E+2*X)+K;else G=Math.max(0,-(H*Z+Y)),E=G>0?Z:Math.min(Math.max(-Z,-X),Z),q=-G*G+E*(E+2*X)+K;else E=H>0?-Z:Z,G=Math.max(0,-(H*E+Y)),q=-G*G+E*(E+2*X)+K;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(W)W.copy(qQ).addScaledVector(I1,E);return q}intersectSphere(J,Q){A6.subVectors(J.center,this.origin);let $=A6.dot(this.direction),W=A6.dot(A6)-$*$,Z=J.radius*J.radius;if(W>Z)return null;let H=Math.sqrt(Z-W),Y=$-H,X=$+H;if(X<0)return null;if(Y<0)return this.at(X,Q);return this.at(Y,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,Z,H,Y,X,K=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,E=this.origin;if(K>=0)$=(J.min.x-E.x)*K,W=(J.max.x-E.x)*K;else $=(J.max.x-E.x)*K,W=(J.min.x-E.x)*K;if(U>=0)Z=(J.min.y-E.y)*U,H=(J.max.y-E.y)*U;else Z=(J.max.y-E.y)*U,H=(J.min.y-E.y)*U;if($>H||Z>W)return null;if(Z>$||isNaN($))$=Z;if(H<W||isNaN(W))W=H;if(G>=0)Y=(J.min.z-E.z)*G,X=(J.max.z-E.z)*G;else Y=(J.max.z-E.z)*G,X=(J.min.z-E.z)*G;if($>X||Y>W)return null;if(Y>$||$!==$)$=Y;if(X<W||W!==W)W=X;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,A6)!==null}intersectTriangle(J,Q,$,W,Z){NQ.subVectors(Q,J),P1.subVectors($,J),OQ.crossVectors(NQ,P1);let H=this.direction.dot(OQ),Y;if(H>0){if(W)return null;Y=1}else if(H<0)Y=-1,H=-H;else return null;a6.subVectors(this.origin,J);let X=Y*this.direction.dot(P1.crossVectors(a6,P1));if(X<0)return null;let K=Y*this.direction.dot(NQ.cross(a6));if(K<0)return null;if(X+K>H)return null;let U=-Y*a6.dot(OQ);if(U<0)return null;return this.at(U/H,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class d0{constructor(J,Q,$,W,Z,H,Y,X,K,U,G,E,q,F,R,k){if(d0.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,H,Y,X,K,U,G,E,q,F,R,k)}set(J,Q,$,W,Z,H,Y,X,K,U,G,E,q,F,R,k){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=W,O[1]=Z,O[5]=H,O[9]=Y,O[13]=X,O[2]=K,O[6]=U,O[10]=G,O[14]=E,O[3]=q,O[7]=F,O[11]=R,O[15]=k,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new d0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,W=1/c7.setFromMatrixColumn(J,0).length(),Z=1/c7.setFromMatrixColumn(J,1).length(),H=1/c7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*H,Q[9]=$[9]*H,Q[10]=$[10]*H,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z,H=Math.cos($),Y=Math.sin($),X=Math.cos(W),K=Math.sin(W),U=Math.cos(Z),G=Math.sin(Z);if(J.order==="XYZ"){let E=H*U,q=H*G,F=Y*U,R=Y*G;Q[0]=X*U,Q[4]=-X*G,Q[8]=K,Q[1]=q+F*K,Q[5]=E-R*K,Q[9]=-Y*X,Q[2]=R-E*K,Q[6]=F+q*K,Q[10]=H*X}else if(J.order==="YXZ"){let E=X*U,q=X*G,F=K*U,R=K*G;Q[0]=E+R*Y,Q[4]=F*Y-q,Q[8]=H*K,Q[1]=H*G,Q[5]=H*U,Q[9]=-Y,Q[2]=q*Y-F,Q[6]=R+E*Y,Q[10]=H*X}else if(J.order==="ZXY"){let E=X*U,q=X*G,F=K*U,R=K*G;Q[0]=E-R*Y,Q[4]=-H*G,Q[8]=F+q*Y,Q[1]=q+F*Y,Q[5]=H*U,Q[9]=R-E*Y,Q[2]=-H*K,Q[6]=Y,Q[10]=H*X}else if(J.order==="ZYX"){let E=H*U,q=H*G,F=Y*U,R=Y*G;Q[0]=X*U,Q[4]=F*K-q,Q[8]=E*K+R,Q[1]=X*G,Q[5]=R*K+E,Q[9]=q*K-F,Q[2]=-K,Q[6]=Y*X,Q[10]=H*X}else if(J.order==="YZX"){let E=H*X,q=H*K,F=Y*X,R=Y*K;Q[0]=X*U,Q[4]=R-E*G,Q[8]=F*G+q,Q[1]=G,Q[5]=H*U,Q[9]=-Y*U,Q[2]=-K*U,Q[6]=q*G+F,Q[10]=E-R*G}else if(J.order==="XZY"){let E=H*X,q=H*K,F=Y*X,R=Y*K;Q[0]=X*U,Q[4]=-G,Q[8]=K*U,Q[1]=E*G+R,Q[5]=H*U,Q[9]=q*G-F,Q[2]=F*G-q,Q[6]=Y*U,Q[10]=R*G+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(cY,J,nY)}lookAt(J,Q,$){let W=this.elements;if(s8.subVectors(J,Q),s8.lengthSq()===0)s8.z=1;if(s8.normalize(),r6.crossVectors($,s8),r6.lengthSq()===0){if(Math.abs($.z)===1)s8.x+=0.0001;else s8.z+=0.0001;s8.normalize(),r6.crossVectors($,s8)}return r6.normalize(),T1.crossVectors(s8,r6),W[0]=r6.x,W[4]=T1.x,W[8]=s8.x,W[1]=r6.y,W[5]=T1.y,W[9]=s8.y,W[2]=r6.z,W[6]=T1.z,W[10]=s8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,H=$[0],Y=$[4],X=$[8],K=$[12],U=$[1],G=$[5],E=$[9],q=$[13],F=$[2],R=$[6],k=$[10],O=$[14],N=$[3],B=$[7],D=$[11],C=$[15],I=W[0],_=W[4],P=W[8],y=W[12],L=W[1],z=W[5],S=W[9],p=W[13],n=W[2],m=W[6],f=W[10],v=W[14],u=W[3],b=W[7],Q0=W[11],t=W[15];return Z[0]=H*I+Y*L+X*n+K*u,Z[4]=H*_+Y*z+X*m+K*b,Z[8]=H*P+Y*S+X*f+K*Q0,Z[12]=H*y+Y*p+X*v+K*t,Z[1]=U*I+G*L+E*n+q*u,Z[5]=U*_+G*z+E*m+q*b,Z[9]=U*P+G*S+E*f+q*Q0,Z[13]=U*y+G*p+E*v+q*t,Z[2]=F*I+R*L+k*n+O*u,Z[6]=F*_+R*z+k*m+O*b,Z[10]=F*P+R*S+k*f+O*Q0,Z[14]=F*y+R*p+k*v+O*t,Z[3]=N*I+B*L+D*n+C*u,Z[7]=N*_+B*z+D*m+C*b,Z[11]=N*P+B*S+D*f+C*Q0,Z[15]=N*y+B*p+D*v+C*t,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[12],H=J[1],Y=J[5],X=J[9],K=J[13],U=J[2],G=J[6],E=J[10],q=J[14],F=J[3],R=J[7],k=J[11],O=J[15];return F*(+Z*X*G-W*K*G-Z*Y*E+$*K*E+W*Y*q-$*X*q)+R*(+Q*X*q-Q*K*E+Z*H*E-W*H*q+W*K*U-Z*X*U)+k*(+Q*K*G-Q*Y*q-Z*H*G+$*H*q+Z*Y*U-$*K*U)+O*(-W*Y*U-Q*X*G+Q*Y*E+W*H*G-$*H*E+$*X*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],H=J[4],Y=J[5],X=J[6],K=J[7],U=J[8],G=J[9],E=J[10],q=J[11],F=J[12],R=J[13],k=J[14],O=J[15],N=G*k*K-R*E*K+R*X*q-Y*k*q-G*X*O+Y*E*O,B=F*E*K-U*k*K-F*X*q+H*k*q+U*X*O-H*E*O,D=U*R*K-F*G*K+F*Y*q-H*R*q-U*Y*O+H*G*O,C=F*G*X-U*R*X-F*Y*E+H*R*E+U*Y*k-H*G*k,I=Q*N+$*B+W*D+Z*C;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/I;return J[0]=N*_,J[1]=(R*E*Z-G*k*Z-R*W*q+$*k*q+G*W*O-$*E*O)*_,J[2]=(Y*k*Z-R*X*Z+R*W*K-$*k*K-Y*W*O+$*X*O)*_,J[3]=(G*X*Z-Y*E*Z-G*W*K+$*E*K+Y*W*q-$*X*q)*_,J[4]=B*_,J[5]=(U*k*Z-F*E*Z+F*W*q-Q*k*q-U*W*O+Q*E*O)*_,J[6]=(F*X*Z-H*k*Z-F*W*K+Q*k*K+H*W*O-Q*X*O)*_,J[7]=(H*E*Z-U*X*Z+U*W*K-Q*E*K-H*W*q+Q*X*q)*_,J[8]=D*_,J[9]=(F*G*Z-U*R*Z-F*$*q+Q*R*q+U*$*O-Q*G*O)*_,J[10]=(H*R*Z-F*Y*Z+F*$*K-Q*R*K-H*$*O+Q*Y*O)*_,J[11]=(U*Y*Z-H*G*Z-U*$*K+Q*G*K+H*$*q-Q*Y*q)*_,J[12]=C*_,J[13]=(U*R*W-F*G*W+F*$*E-Q*R*E-U*$*k+Q*G*k)*_,J[14]=(F*Y*W-H*R*W-F*$*X+Q*R*X+H*$*k-Q*Y*k)*_,J[15]=(H*G*W-U*Y*W+U*$*X-Q*G*X-H*$*E+Q*Y*E)*_,this}scale(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=Z,Q[1]*=$,Q[5]*=W,Q[9]*=Z,Q[2]*=$,Q[6]*=W,Q[10]*=Z,Q[3]*=$,Q[7]*=W,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=1-$,H=J.x,Y=J.y,X=J.z,K=Z*H,U=Z*Y;return this.set(K*H+$,K*Y-W*X,K*X+W*Y,0,K*Y+W*X,U*Y+$,U*X-W*H,0,K*X-W*Y,U*X+W*H,Z*X*X+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,Z,H){return this.set(1,$,Z,0,J,1,H,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,Z=Q._x,H=Q._y,Y=Q._z,X=Q._w,K=Z+Z,U=H+H,G=Y+Y,E=Z*K,q=Z*U,F=Z*G,R=H*U,k=H*G,O=Y*G,N=X*K,B=X*U,D=X*G,C=$.x,I=$.y,_=$.z;return W[0]=(1-(R+O))*C,W[1]=(q+D)*C,W[2]=(F-B)*C,W[3]=0,W[4]=(q-D)*I,W[5]=(1-(E+O))*I,W[6]=(k+N)*I,W[7]=0,W[8]=(F+B)*_,W[9]=(k-N)*_,W[10]=(1-(E+R))*_,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements,Z=c7.set(W[0],W[1],W[2]).length(),H=c7.set(W[4],W[5],W[6]).length(),Y=c7.set(W[8],W[9],W[10]).length();if(this.determinant()<0)Z=-Z;J.x=W[12],J.y=W[13],J.z=W[14],Y6.copy(this);let K=1/Z,U=1/H,G=1/Y;return Y6.elements[0]*=K,Y6.elements[1]*=K,Y6.elements[2]*=K,Y6.elements[4]*=U,Y6.elements[5]*=U,Y6.elements[6]*=U,Y6.elements[8]*=G,Y6.elements[9]*=G,Y6.elements[10]*=G,Q.setFromRotationMatrix(Y6),$.x=Z,$.y=H,$.z=Y,this}makePerspective(J,Q,$,W,Z,H,Y=2000,X=!1){let K=this.elements,U=2*Z/(Q-J),G=2*Z/($-W),E=(Q+J)/(Q-J),q=($+W)/($-W),F,R;if(X)F=Z/(H-Z),R=H*Z/(H-Z);else if(Y===2000)F=-(H+Z)/(H-Z),R=-2*H*Z/(H-Z);else if(Y===2001)F=-H/(H-Z),R=-H*Z/(H-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return K[0]=U,K[4]=0,K[8]=E,K[12]=0,K[1]=0,K[5]=G,K[9]=q,K[13]=0,K[2]=0,K[6]=0,K[10]=F,K[14]=R,K[3]=0,K[7]=0,K[11]=-1,K[15]=0,this}makeOrthographic(J,Q,$,W,Z,H,Y=2000,X=!1){let K=this.elements,U=2/(Q-J),G=2/($-W),E=-(Q+J)/(Q-J),q=-($+W)/($-W),F,R;if(X)F=1/(H-Z),R=H/(H-Z);else if(Y===2000)F=-2/(H-Z),R=-(H+Z)/(H-Z);else if(Y===2001)F=-1/(H-Z),R=-Z/(H-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return K[0]=U,K[4]=0,K[8]=0,K[12]=E,K[1]=0,K[5]=G,K[9]=0,K[13]=q,K[2]=0,K[6]=0,K[10]=F,K[14]=R,K[3]=0,K[7]=0,K[11]=0,K[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var c7=new A,Y6=new d0,cY=new A(0,0,0),nY=new A(1,1,1),r6=new A,T1=new A,s8=new A,pW=new d0,lW=new N6;class G6{constructor(J=0,Q=0,$=0,W=G6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,Z=W[0],H=W[4],Y=W[8],X=W[1],K=W[5],U=W[9],G=W[2],E=W[6],q=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(c0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,q),this._z=Math.atan2(-H,Z);else this._x=Math.atan2(E,K),this._z=0;break;case"YXZ":if(this._x=Math.asin(-c0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(Y,q),this._z=Math.atan2(X,K);else this._y=Math.atan2(-G,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(c0(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-G,q),this._z=Math.atan2(-H,K);else this._y=0,this._z=Math.atan2(X,Z);break;case"ZYX":if(this._y=Math.asin(-c0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(E,q),this._z=Math.atan2(X,Z);else this._x=0,this._z=Math.atan2(-H,K);break;case"YZX":if(this._z=Math.asin(c0(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,K),this._y=Math.atan2(-G,Z);else this._x=0,this._y=Math.atan2(Y,q);break;case"XZY":if(this._z=Math.asin(-c0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(E,K),this._y=Math.atan2(Y,Z);else this._x=Math.atan2(-U,q),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return pW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(pW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return lW.setFromEuler(this),this.setFromQuaternion(lW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}G6.DEFAULT_ORDER="XYZ";class kJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var sY=0,dW=new A,n7=new N6,S6=new d0,A1=new A,b9=new A,oY=new A,iY=new N6,mW=new A(1,0,0),uW=new A(0,1,0),cW=new A(0,0,1),nW={type:"added"},aY={type:"removed"},s7={type:"childadded",child:null},FQ={type:"childremoved",child:null};class Z8 extends Z7{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:sY++}),this.uuid=U6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Z8.DEFAULT_UP.clone();let J=new A,Q=new G6,$=new N6,W=new A(1,1,1);function Z(){$.setFromEuler(Q,!1)}function H(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(H),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new d0},normalMatrix:{value:new m0}}),this.matrix=new d0,this.matrixWorld=new d0,this.matrixAutoUpdate=Z8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Z8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return n7.setFromAxisAngle(J,Q),this.quaternion.multiply(n7),this}rotateOnWorldAxis(J,Q){return n7.setFromAxisAngle(J,Q),this.quaternion.premultiply(n7),this}rotateX(J){return this.rotateOnAxis(mW,J)}rotateY(J){return this.rotateOnAxis(uW,J)}rotateZ(J){return this.rotateOnAxis(cW,J)}translateOnAxis(J,Q){return dW.copy(J).applyQuaternion(this.quaternion),this.position.add(dW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(mW,J)}translateY(J){return this.translateOnAxis(uW,J)}translateZ(J){return this.translateOnAxis(cW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(S6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)A1.copy(J);else A1.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),b9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)S6.lookAt(b9,A1,this.up);else S6.lookAt(A1,b9,this.up);if(this.quaternion.setFromRotationMatrix(S6),W)S6.extractRotation(W.matrixWorld),n7.setFromRotationMatrix(S6),this.quaternion.premultiply(n7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(nW),s7.child=J,this.dispatchEvent(s7),s7.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(aY),FQ.child=J,this.dispatchEvent(FQ),FQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),S6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),S6.multiply(J.parent.matrixWorld);return J.applyMatrix4(S6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(nW),s7.child=J,this.dispatchEvent(s7),s7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let H=this.children[$].getObjectByProperty(J,Q);if(H!==void 0)return H}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let Z=0,H=W.length;Z<H;Z++)W[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(b9,J,oY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(b9,iY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let W=this.children;for(let Z=0,H=W.length;Z<H;Z++)W[Z].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,this.name!=="")W.name=this.name;if(this.castShadow===!0)W.castShadow=!0;if(this.receiveShadow===!0)W.receiveShadow=!0;if(this.visible===!1)W.visible=!1;if(this.frustumCulled===!1)W.frustumCulled=!1;if(this.renderOrder!==0)W.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.matrixAutoUpdate===!1)W.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function Z(Y,X){if(Y[X.uuid]===void 0)Y[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=Z(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let X=Y.shapes;if(Array.isArray(X))for(let K=0,U=X.length;K<U;K++){let G=X[K];Z(J.shapes,G)}else Z(J.shapes,X)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let X=0,K=this.material.length;X<K;X++)Y.push(Z(J.materials,this.material[X]));W.material=Y}else W.material=Z(J.materials,this.material);if(this.children.length>0){W.children=[];for(let Y=0;Y<this.children.length;Y++)W.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let Y=0;Y<this.animations.length;Y++){let X=this.animations[Y];W.animations.push(Z(J.animations,X))}}if(Q){let Y=H(J.geometries),X=H(J.materials),K=H(J.textures),U=H(J.images),G=H(J.shapes),E=H(J.skeletons),q=H(J.animations),F=H(J.nodes);if(Y.length>0)$.geometries=Y;if(X.length>0)$.materials=X;if(K.length>0)$.textures=K;if(U.length>0)$.images=U;if(G.length>0)$.shapes=G;if(E.length>0)$.skeletons=E;if(q.length>0)$.animations=q;if(F.length>0)$.nodes=F}return $.object=W,$;function H(Y){let X=[];for(let K in Y){let U=Y[K];delete U.metadata,X.push(U)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}}Z8.DEFAULT_UP=new A(0,1,0);Z8.DEFAULT_MATRIX_AUTO_UPDATE=!0;Z8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var X6=new A,j6=new A,RQ=new A,v6=new A,o7=new A,i7=new A,sW=new A,MQ=new A,kQ=new A,DQ=new A,LQ=new r0,VQ=new r0,BQ=new r0;class i8{constructor(J=new A,Q=new A,$=new A){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),X6.subVectors(J,Q),W.cross(X6);let Z=W.lengthSq();if(Z>0)return W.multiplyScalar(1/Math.sqrt(Z));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,Z){X6.subVectors(W,Q),j6.subVectors($,Q),RQ.subVectors(J,Q);let H=X6.dot(X6),Y=X6.dot(j6),X=X6.dot(RQ),K=j6.dot(j6),U=j6.dot(RQ),G=H*K-Y*Y;if(G===0)return Z.set(0,0,0),null;let E=1/G,q=(K*X-Y*U)*E,F=(H*U-Y*X)*E;return Z.set(1-q-F,F,q)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,v6)===null)return!1;return v6.x>=0&&v6.y>=0&&v6.x+v6.y<=1}static getInterpolation(J,Q,$,W,Z,H,Y,X){if(this.getBarycoord(J,Q,$,W,v6)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(Z,v6.x),X.addScaledVector(H,v6.y),X.addScaledVector(Y,v6.z),X}static getInterpolatedAttribute(J,Q,$,W,Z,H){return LQ.setScalar(0),VQ.setScalar(0),BQ.setScalar(0),LQ.fromBufferAttribute(J,Q),VQ.fromBufferAttribute(J,$),BQ.fromBufferAttribute(J,W),H.setScalar(0),H.addScaledVector(LQ,Z.x),H.addScaledVector(VQ,Z.y),H.addScaledVector(BQ,Z.z),H}static isFrontFacing(J,Q,$,W){return X6.subVectors($,Q),j6.subVectors(J,Q),X6.cross(j6).dot(W)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return X6.subVectors(this.c,this.b),j6.subVectors(this.a,this.b),X6.cross(j6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return i8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return i8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,Z){return i8.getInterpolation(J,this.a,this.b,this.c,Q,$,W,Z)}containsPoint(J){return i8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return i8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,Z=this.c,H,Y;o7.subVectors(W,$),i7.subVectors(Z,$),MQ.subVectors(J,$);let X=o7.dot(MQ),K=i7.dot(MQ);if(X<=0&&K<=0)return Q.copy($);kQ.subVectors(J,W);let U=o7.dot(kQ),G=i7.dot(kQ);if(U>=0&&G<=U)return Q.copy(W);let E=X*G-U*K;if(E<=0&&X>=0&&U<=0)return H=X/(X-U),Q.copy($).addScaledVector(o7,H);DQ.subVectors(J,Z);let q=o7.dot(DQ),F=i7.dot(DQ);if(F>=0&&q<=F)return Q.copy(Z);let R=q*K-X*F;if(R<=0&&K>=0&&F<=0)return Y=K/(K-F),Q.copy($).addScaledVector(i7,Y);let k=U*F-q*G;if(k<=0&&G-U>=0&&q-F>=0)return sW.subVectors(Z,W),Y=(G-U)/(G-U+(q-F)),Q.copy(W).addScaledVector(sW,Y);let O=1/(k+R+E);return H=R*O,Y=E*O,Q.copy($).addScaledVector(o7,H).addScaledVector(i7,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var L5={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},t6={h:0,s:0,l:0},S1={h:0,s:0,l:0};function zQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class T0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,i0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=i0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,i0.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=i0.workingColorSpace){if(J=T$(J,1),Q=c0(Q,0,1),$=c0($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,H=2*$-Z;this.r=zQ(H,Z,J+0.3333333333333333),this.g=zQ(H,Z,J),this.b=zQ(H,Z,J-0.3333333333333333)}return i0.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,H=W[1],Y=W[2];switch(H){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setRGB(Math.min(100,parseInt(Z[1],10))/100,Math.min(100,parseInt(Z[2],10))/100,Math.min(100,parseInt(Z[3],10))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=W[1],H=Z.length;if(H===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(H===6)return this.setHex(parseInt(Z,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=L5[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=h6(J.r),this.g=h6(J.g),this.b=h6(J.b),this}copyLinearToSRGB(J){return this.r=H9(J.r),this.g=H9(J.g),this.b=H9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return i0.workingToColorSpace(S8.copy(this),J),Math.round(c0(S8.r*255,0,255))*65536+Math.round(c0(S8.g*255,0,255))*256+Math.round(c0(S8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=i0.workingColorSpace){i0.workingToColorSpace(S8.copy(this),Q);let{r:$,g:W,b:Z}=S8,H=Math.max($,W,Z),Y=Math.min($,W,Z),X,K,U=(Y+H)/2;if(Y===H)X=0,K=0;else{let G=H-Y;switch(K=U<=0.5?G/(H+Y):G/(2-H-Y),H){case $:X=(W-Z)/G+(W<Z?6:0);break;case W:X=(Z-$)/G+2;break;case Z:X=($-W)/G+4;break}X/=6}return J.h=X,J.s=K,J.l=U,J}getRGB(J,Q=i0.workingColorSpace){return i0.workingToColorSpace(S8.copy(this),Q),J.r=S8.r,J.g=S8.g,J.b=S8.b,J}getStyle(J="srgb"){i0.workingToColorSpace(S8.copy(this),J);let{r:Q,g:$,b:W}=S8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(t6),this.setHSL(t6.h+J,t6.s+Q,t6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(t6),J.getHSL(S1);let $=o9(t6.h,S1.h,Q),W=o9(t6.s,S1.s,Q),Z=o9(t6.l,S1.l,Q);return this.setHSL($,W,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*W,this.g=Z[1]*Q+Z[4]*$+Z[7]*W,this.b=Z[2]*Q+Z[5]*$+Z[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var S8=new T0;T0.NAMES=L5;var rY=0;class u8 extends Z7{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:rY++}),this.uuid=U6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new T0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(Z){let H=[];for(let Y in Z){let X=Z[Y];delete X.metadata,H.push(X)}return H}if(Q){let Z=W(J.textures),H=W(J.images);if(Z.length>0)$.textures=Z;if(H.length>0)$.images=H}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class p8 extends u8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new T0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new G6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var z8=new A,j1=new F0,tY=0;class R8{constructor(J,Q,$=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tY++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,Z=this.itemSize;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)j1.fromBufferAttribute(this,Q),j1.applyMatrix3(J),this.setXY(Q,j1.x,j1.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)z8.fromBufferAttribute(this,Q),z8.applyMatrix3(J),this.setXYZ(Q,z8.x,z8.y,z8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)z8.fromBufferAttribute(this,Q),z8.applyMatrix4(J),this.setXYZ(Q,z8.x,z8.y,z8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)z8.fromBufferAttribute(this,Q),z8.applyNormalMatrix(J),this.setXYZ(Q,z8.x,z8.y,z8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)z8.fromBufferAttribute(this,Q),z8.transformDirection(J),this.setXYZ(Q,z8.x,z8.y,z8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=K6($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=W8($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=K6(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=W8(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=K6(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=W8(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=K6(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=W8(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=K6(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=W8(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=W8(Q,this.array),$=W8($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=W8(Q,this.array),$=W8($,this.array),W=W8(W,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J*=this.itemSize,this.normalized)Q=W8(Q,this.array),$=W8($,this.array),W=W8(W,this.array),Z=W8(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class DJ extends R8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class LJ extends R8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class V8 extends R8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var eY=0,Q6=new d0,CQ=new Z8,a7=new A,o8=new m8,g9=new m8,T8=new A;class M8 extends Z7{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eY++}),this.uuid=U6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((S$(J))?LJ:DJ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new m0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return Q6.makeRotationFromQuaternion(J),this.applyMatrix4(Q6),this}rotateX(J){return Q6.makeRotationX(J),this.applyMatrix4(Q6),this}rotateY(J){return Q6.makeRotationY(J),this.applyMatrix4(Q6),this}rotateZ(J){return Q6.makeRotationZ(J),this.applyMatrix4(Q6),this}translate(J,Q,$){return Q6.makeTranslation(J,Q,$),this.applyMatrix4(Q6),this}scale(J,Q,$){return Q6.makeScale(J,Q,$),this.applyMatrix4(Q6),this}lookAt(J){return CQ.lookAt(J),CQ.updateMatrix(),this.applyMatrix4(CQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(a7).negate(),this.translate(a7.x,a7.y,a7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,Z=J.length;W<Z;W++){let H=J[W];$.push(H.x,H.y,H.z||0)}this.setAttribute("position",new V8($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let Z=J[W];Q.setXYZ(W,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new m8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(o8.setFromBufferAttribute(Z),this.morphTargetsRelative)T8.addVectors(this.boundingBox.min,o8.min),this.boundingBox.expandByPoint(T8),T8.addVectors(this.boundingBox.max,o8.max),this.boundingBox.expandByPoint(T8);else this.boundingBox.expandByPoint(o8.min),this.boundingBox.expandByPoint(o8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new a8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(J){let $=this.boundingSphere.center;if(o8.setFromBufferAttribute(J),Q)for(let Z=0,H=Q.length;Z<H;Z++){let Y=Q[Z];if(g9.setFromBufferAttribute(Y),this.morphTargetsRelative)T8.addVectors(o8.min,g9.min),o8.expandByPoint(T8),T8.addVectors(o8.max,g9.max),o8.expandByPoint(T8);else o8.expandByPoint(g9.min),o8.expandByPoint(g9.max)}o8.getCenter($);let W=0;for(let Z=0,H=J.count;Z<H;Z++)T8.fromBufferAttribute(J,Z),W=Math.max(W,$.distanceToSquared(T8));if(Q)for(let Z=0,H=Q.length;Z<H;Z++){let Y=Q[Z],X=this.morphTargetsRelative;for(let K=0,U=Y.count;K<U;K++){if(T8.fromBufferAttribute(Y,K),X)a7.fromBufferAttribute(J,K),T8.add(a7);W=Math.max(W,$.distanceToSquared(T8))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:Z}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new R8(new Float32Array(4*$.count),4));let H=this.getAttribute("tangent"),Y=[],X=[];for(let P=0;P<$.count;P++)Y[P]=new A,X[P]=new A;let K=new A,U=new A,G=new A,E=new F0,q=new F0,F=new F0,R=new A,k=new A;function O(P,y,L){K.fromBufferAttribute($,P),U.fromBufferAttribute($,y),G.fromBufferAttribute($,L),E.fromBufferAttribute(Z,P),q.fromBufferAttribute(Z,y),F.fromBufferAttribute(Z,L),U.sub(K),G.sub(K),q.sub(E),F.sub(E);let z=1/(q.x*F.y-F.x*q.y);if(!isFinite(z))return;R.copy(U).multiplyScalar(F.y).addScaledVector(G,-q.y).multiplyScalar(z),k.copy(G).multiplyScalar(q.x).addScaledVector(U,-F.x).multiplyScalar(z),Y[P].add(R),Y[y].add(R),Y[L].add(R),X[P].add(k),X[y].add(k),X[L].add(k)}let N=this.groups;if(N.length===0)N=[{start:0,count:J.count}];for(let P=0,y=N.length;P<y;++P){let L=N[P],z=L.start,S=L.count;for(let p=z,n=z+S;p<n;p+=3)O(J.getX(p+0),J.getX(p+1),J.getX(p+2))}let B=new A,D=new A,C=new A,I=new A;function _(P){C.fromBufferAttribute(W,P),I.copy(C);let y=Y[P];B.copy(y),B.sub(C.multiplyScalar(C.dot(y))).normalize(),D.crossVectors(I,y);let z=D.dot(X[P])<0?-1:1;H.setXYZW(P,B.x,B.y,B.z,z)}for(let P=0,y=N.length;P<y;++P){let L=N[P],z=L.start,S=L.count;for(let p=z,n=z+S;p<n;p+=3)_(J.getX(p+0)),_(J.getX(p+1)),_(J.getX(p+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new R8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let E=0,q=$.count;E<q;E++)$.setXYZ(E,0,0,0);let W=new A,Z=new A,H=new A,Y=new A,X=new A,K=new A,U=new A,G=new A;if(J)for(let E=0,q=J.count;E<q;E+=3){let F=J.getX(E+0),R=J.getX(E+1),k=J.getX(E+2);W.fromBufferAttribute(Q,F),Z.fromBufferAttribute(Q,R),H.fromBufferAttribute(Q,k),U.subVectors(H,Z),G.subVectors(W,Z),U.cross(G),Y.fromBufferAttribute($,F),X.fromBufferAttribute($,R),K.fromBufferAttribute($,k),Y.add(U),X.add(U),K.add(U),$.setXYZ(F,Y.x,Y.y,Y.z),$.setXYZ(R,X.x,X.y,X.z),$.setXYZ(k,K.x,K.y,K.z)}else for(let E=0,q=Q.count;E<q;E+=3)W.fromBufferAttribute(Q,E+0),Z.fromBufferAttribute(Q,E+1),H.fromBufferAttribute(Q,E+2),U.subVectors(H,Z),G.subVectors(W,Z),U.cross(G),$.setXYZ(E+0,U.x,U.y,U.z),$.setXYZ(E+1,U.x,U.y,U.z),$.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)T8.fromBufferAttribute(J,Q),T8.normalize(),J.setXYZ(Q,T8.x,T8.y,T8.z)}toNonIndexed(){function J(Y,X){let{array:K,itemSize:U,normalized:G}=Y,E=new K.constructor(X.length*U),q=0,F=0;for(let R=0,k=X.length;R<k;R++){if(Y.isInterleavedBufferAttribute)q=X[R]*Y.data.stride+Y.offset;else q=X[R]*U;for(let O=0;O<U;O++)E[F++]=K[q++]}return new R8(E,U,G)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new M8,$=this.index.array,W=this.attributes;for(let Y in W){let X=W[Y],K=J(X,$);Q.setAttribute(Y,K)}let Z=this.morphAttributes;for(let Y in Z){let X=[],K=Z[Y];for(let U=0,G=K.length;U<G;U++){let E=K[U],q=J(E,$);X.push(q)}Q.morphAttributes[Y]=X}Q.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;for(let Y=0,X=H.length;Y<X;Y++){let K=H[Y];Q.addGroup(K.start,K.count,K.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let X=this.parameters;for(let K in X)if(X[K]!==void 0)J[K]=X[K];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let X in $){let K=$[X];J.data.attributes[X]=K.toJSON(J.data)}let W={},Z=!1;for(let X in this.morphAttributes){let K=this.morphAttributes[X],U=[];for(let G=0,E=K.length;G<E;G++){let q=K[G];U.push(q.toJSON(J.data))}if(U.length>0)W[X]=U,Z=!0}if(Z)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;if(H.length>0)J.data.groups=JSON.parse(JSON.stringify(H));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere=Y.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let K in W){let U=W[K];this.setAttribute(K,U.clone(Q))}let Z=J.morphAttributes;for(let K in Z){let U=[],G=Z[K];for(let E=0,q=G.length;E<q;E++)U.push(G[E].clone(Q));this.morphAttributes[K]=U}this.morphTargetsRelative=J.morphTargetsRelative;let H=J.groups;for(let K=0,U=H.length;K<U;K++){let G=H[K];this.addGroup(G.start,G.count,G.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var oW=new d0,k7=new F9,v1=new a8,iW=new A,y1=new A,f1=new A,h1=new A,wQ=new A,x1=new A,aW=new A,b1=new A;class q8 extends Z8{constructor(J=new M8,Q=new p8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,H=W.length;Z<H;Z++){let Y=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,W=$.attributes.position,Z=$.morphAttributes.position,H=$.morphTargetsRelative;Q.fromBufferAttribute(W,J);let Y=this.morphTargetInfluences;if(Z&&Y){x1.set(0,0,0);for(let X=0,K=Z.length;X<K;X++){let U=Y[X],G=Z[X];if(U===0)continue;if(wQ.fromBufferAttribute(G,J),H)x1.addScaledVector(wQ,U);else x1.addScaledVector(wQ.sub(Q),U)}Q.add(x1)}return Q}raycast(J,Q){let $=this.geometry,W=this.material,Z=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(v1.copy($.boundingSphere),v1.applyMatrix4(Z),k7.copy(J.ray).recast(J.near),v1.containsPoint(k7.origin)===!1){if(k7.intersectSphere(v1,iW)===null)return;if(k7.origin.distanceToSquared(iW)>(J.far-J.near)**2)return}if(oW.copy(Z).invert(),k7.copy(J.ray).applyMatrix4(oW),$.boundingBox!==null){if(k7.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,k7)}_computeIntersections(J,Q,$){let W,Z=this.geometry,H=this.material,Y=Z.index,X=Z.attributes.position,K=Z.attributes.uv,U=Z.attributes.uv1,G=Z.attributes.normal,E=Z.groups,q=Z.drawRange;if(Y!==null)if(Array.isArray(H))for(let F=0,R=E.length;F<R;F++){let k=E[F],O=H[k.materialIndex],N=Math.max(k.start,q.start),B=Math.min(Y.count,Math.min(k.start+k.count,q.start+q.count));for(let D=N,C=B;D<C;D+=3){let I=Y.getX(D),_=Y.getX(D+1),P=Y.getX(D+2);if(W=g1(this,O,J,$,K,U,G,I,_,P),W)W.faceIndex=Math.floor(D/3),W.face.materialIndex=k.materialIndex,Q.push(W)}}else{let F=Math.max(0,q.start),R=Math.min(Y.count,q.start+q.count);for(let k=F,O=R;k<O;k+=3){let N=Y.getX(k),B=Y.getX(k+1),D=Y.getX(k+2);if(W=g1(this,H,J,$,K,U,G,N,B,D),W)W.faceIndex=Math.floor(k/3),Q.push(W)}}else if(X!==void 0)if(Array.isArray(H))for(let F=0,R=E.length;F<R;F++){let k=E[F],O=H[k.materialIndex],N=Math.max(k.start,q.start),B=Math.min(X.count,Math.min(k.start+k.count,q.start+q.count));for(let D=N,C=B;D<C;D+=3){let I=D,_=D+1,P=D+2;if(W=g1(this,O,J,$,K,U,G,I,_,P),W)W.faceIndex=Math.floor(D/3),W.face.materialIndex=k.materialIndex,Q.push(W)}}else{let F=Math.max(0,q.start),R=Math.min(X.count,q.start+q.count);for(let k=F,O=R;k<O;k+=3){let N=k,B=k+1,D=k+2;if(W=g1(this,H,J,$,K,U,G,N,B,D),W)W.faceIndex=Math.floor(k/3),Q.push(W)}}}}function JX(J,Q,$,W,Z,H,Y,X){let K;if(Q.side===1)K=W.intersectTriangle(Y,H,Z,!0,X);else K=W.intersectTriangle(Z,H,Y,Q.side===0,X);if(K===null)return null;b1.copy(X),b1.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(b1);if(U<$.near||U>$.far)return null;return{distance:U,point:b1.clone(),object:J}}function g1(J,Q,$,W,Z,H,Y,X,K,U){J.getVertexPosition(X,y1),J.getVertexPosition(K,f1),J.getVertexPosition(U,h1);let G=JX(J,Q,$,W,y1,f1,h1,aW);if(G){let E=new A;if(i8.getBarycoord(aW,y1,f1,h1,E),Z)G.uv=i8.getInterpolatedAttribute(Z,X,K,U,E,new F0);if(H)G.uv1=i8.getInterpolatedAttribute(H,X,K,U,E,new F0);if(Y){if(G.normal=i8.getInterpolatedAttribute(Y,X,K,U,E,new A),G.normal.dot(W.direction)>0)G.normal.multiplyScalar(-1)}let q={a:X,b:K,c:U,normal:new A,materialIndex:0};i8.getNormal(y1,f1,h1,q.normal),G.face=q,G.barycoord=E}return G}class H7 extends M8{constructor(J=1,Q=1,$=1,W=1,Z=1,H=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:Z,depthSegments:H};let Y=this;W=Math.floor(W),Z=Math.floor(Z),H=Math.floor(H);let X=[],K=[],U=[],G=[],E=0,q=0;F("z","y","x",-1,-1,$,Q,J,H,Z,0),F("z","y","x",1,-1,$,Q,-J,H,Z,1),F("x","z","y",1,1,J,$,Q,W,H,2),F("x","z","y",1,-1,J,$,-Q,W,H,3),F("x","y","z",1,-1,J,Q,$,W,Z,4),F("x","y","z",-1,-1,J,Q,-$,W,Z,5),this.setIndex(X),this.setAttribute("position",new V8(K,3)),this.setAttribute("normal",new V8(U,3)),this.setAttribute("uv",new V8(G,2));function F(R,k,O,N,B,D,C,I,_,P,y){let L=D/_,z=C/P,S=D/2,p=C/2,n=I/2,m=_+1,f=P+1,v=0,u=0,b=new A;for(let Q0=0;Q0<f;Q0++){let t=Q0*z-p;for(let R0=0;R0<m;R0++){let z0=R0*L-S;b[R]=z0*N,b[k]=t*B,b[O]=n,K.push(b.x,b.y,b.z),b[R]=0,b[k]=0,b[O]=I>0?1:-1,U.push(b.x,b.y,b.z),G.push(R0/_),G.push(1-Q0/P),v+=1}}for(let Q0=0;Q0<P;Q0++)for(let t=0;t<_;t++){let R0=E+t+m*Q0,z0=E+t+m*(Q0+1),s0=E+(t+1)+m*(Q0+1),g0=E+(t+1)+m*Q0;X.push(R0,z0,g0),X.push(z0,s0,g0),u+=6}Y.addGroup(q,u,y),q+=u,E+=v}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new H7(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function _7(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let Z=J[$][W];if(Z&&(Z.isColor||Z.isMatrix3||Z.isMatrix4||Z.isVector2||Z.isVector3||Z.isVector4||Z.isTexture||Z.isQuaternion))if(Z.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=Z.clone();else if(Array.isArray(Z))Q[$][W]=Z.slice();else Q[$][W]=Z}}return Q}function j8(J){let Q={};for(let $=0;$<J.length;$++){let W=_7(J[$]);for(let Z in W)Q[Z]=W[Z]}return Q}function QX(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function f$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return i0.workingColorSpace}var V5={clone:_7,merge:j8},$X=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,WX=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class l8 extends u8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$X,this.fragmentShader=WX,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=_7(J.uniforms),this.uniformsGroups=QX(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let H=this.uniforms[W].value;if(H&&H.isTexture)Q.uniforms[W]={type:"t",value:H.toJSON(J).uuid};else if(H&&H.isColor)Q.uniforms[W]={type:"c",value:H.getHex()};else if(H&&H.isVector2)Q.uniforms[W]={type:"v2",value:H.toArray()};else if(H&&H.isVector3)Q.uniforms[W]={type:"v3",value:H.toArray()};else if(H&&H.isVector4)Q.uniforms[W]={type:"v4",value:H.toArray()};else if(H&&H.isMatrix3)Q.uniforms[W]={type:"m3",value:H.toArray()};else if(H&&H.isMatrix4)Q.uniforms[W]={type:"m4",value:H.toArray()};else Q.uniforms[W]={value:H}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class VJ extends Z8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new d0,this.projectionMatrix=new d0,this.projectionMatrixInverse=new d0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var e6=new A,rW=new F0,tW=new F0;class C8 extends VJ{constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=L7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(s9*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return L7*2*Math.atan(Math.tan(s9*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){e6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(e6.x,e6.y).multiplyScalar(-J/e6.z),e6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(e6.x,e6.y).multiplyScalar(-J/e6.z)}getViewSize(J,Q){return this.getViewBounds(J,rW,tW),Q.subVectors(tW,rW)}setViewOffset(J,Q,$,W,Z,H){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(s9*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,Z=-0.5*W,H=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:K}=H;Z+=H.offsetX*W/X,Q-=H.offsetY*$/K,W*=H.width/X,$*=H.height/K}let Y=this.filmOffset;if(Y!==0)Z+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var r7=-90,t7=1;class h$ extends Z8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new C8(r7,t7,J,Q);W.layers=this.layers,this.add(W);let Z=new C8(r7,t7,J,Q);Z.layers=this.layers,this.add(Z);let H=new C8(r7,t7,J,Q);H.layers=this.layers,this.add(H);let Y=new C8(r7,t7,J,Q);Y.layers=this.layers,this.add(Y);let X=new C8(r7,t7,J,Q);X.layers=this.layers,this.add(X);let K=new C8(r7,t7,J,Q);K.layers=this.layers,this.add(K)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,Z,H,Y,X]=Q;for(let K of Q)this.remove(K);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),H.up.set(0,0,1),H.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),H.up.set(0,0,-1),H.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let K of Q)this.add(K),K.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,H,Y,X,K,U]=this.children,G=J.getRenderTarget(),E=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let R=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,W),J.render(Q,Z),J.setRenderTarget($,1,W),J.render(Q,H),J.setRenderTarget($,2,W),J.render(Q,Y),J.setRenderTarget($,3,W),J.render(Q,X),J.setRenderTarget($,4,W),J.render(Q,K),$.texture.generateMipmaps=R,J.setRenderTarget($,5,W),J.render(Q,U),J.setRenderTarget(G,E,q),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class BJ extends L8{constructor(J=[],Q=301,$,W,Z,H,Y,X,K,U){super(J,Q,$,W,Z,H,Y,X,K,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class x$ extends O6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new BJ(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new H7(5,5,5),Z=new l8({name:"CubemapFromEquirect",uniforms:_7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});Z.uniforms.tEquirect.value=Q;let H=new q8(W,Z),Y=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new h$(1,10,this).update(J,H),Q.minFilter=Y,H.geometry.dispose(),H.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let Z=J.getRenderTarget();for(let H=0;H<6;H++)J.setRenderTarget(this,H),J.clear(Q,$,W);J.setRenderTarget(Z)}}class h8 extends Z8{constructor(){super();this.isGroup=!0,this.type="Group"}}var ZX={type:"move"};class Z1{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new h8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new h8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new h8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,Z=null,H=null,Y=this._targetRay,X=this._grip,K=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(K&&J.hand){H=!0;for(let R of J.hand.values()){let k=Q.getJointPose(R,$),O=this._getHandJoint(K,R);if(k!==null)O.matrix.fromArray(k.transform.matrix),O.matrix.decompose(O.position,O.rotation,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=k.radius;O.visible=k!==null}let U=K.joints["index-finger-tip"],G=K.joints["thumb-tip"],E=U.position.distanceTo(G.position),q=0.02,F=0.005;if(K.inputState.pinching&&E>q+F)K.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!K.inputState.pinching&&E<=q-F)K.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(X.matrix.fromArray(Z.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,Z.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(Z.linearVelocity);else X.hasLinearVelocity=!1;if(Z.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(Z.angularVelocity);else X.hasAngularVelocity=!1}}if(Y!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&Z!==null)W=Z;if(W!==null){if(Y.matrix.fromArray(W.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,W.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(W.linearVelocity);else Y.hasLinearVelocity=!1;if(W.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(W.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(ZX)}}}if(Y!==null)Y.visible=W!==null;if(X!==null)X.visible=Z!==null;if(K!==null)K.visible=H!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new h8;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}class H1{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new T0(J),this.density=Q}clone(){return new H1(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zJ extends Z8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new G6,this.environmentIntensity=1,this.environmentRotation=new G6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class R9{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=U6()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let W=0,Z=this.stride;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=U6();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Q=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),$=new this.constructor(Q,this.stride);return $.setUsage(this.usage),$}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=U6();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var f8=new A;class J7{constructor(J,Q,$,W=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=W}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.applyMatrix4(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.applyNormalMatrix(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.transformDirection(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=K6($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=W8($,this.array);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=W8(Q,this.array);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=W8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=W8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=W8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=K6(Q,this.array);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=K6(Q,this.array);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=K6(Q,this.array);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=K6(Q,this.array);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=W8(Q,this.array),$=W8($,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=W8(Q,this.array),$=W8($,this.array),W=W8(W,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=W8(Q,this.array),$=W8($,this.array),W=W8(W,this.array),Z=W8(Z,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return new R8(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new J7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class Y1 extends u8{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new T0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var e7,p9=new A,J9=new A,Q9=new A,$9=new F0,l9=new F0,B5=new d0,p1=new A,d9=new A,l1=new A,eW=new F0,_Q=new F0,JZ=new F0;class CJ extends Z8{constructor(J=new Y1){super();if(this.isSprite=!0,this.type="Sprite",e7===void 0){e7=new M8;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new R9(Q,5);e7.setIndex([0,1,2,0,2,3]),e7.setAttribute("position",new J7($,3,0,!1)),e7.setAttribute("uv",new J7($,2,3,!1))}this.geometry=e7,this.material=J,this.center=new F0(0.5,0.5),this.count=1}raycast(J,Q){if(J.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(J9.setFromMatrixScale(this.matrixWorld),B5.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),Q9.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)J9.multiplyScalar(-Q9.z);let $=this.material.rotation,W,Z;if($!==0)Z=Math.cos($),W=Math.sin($);let H=this.center;d1(p1.set(-0.5,-0.5,0),Q9,H,J9,W,Z),d1(d9.set(0.5,-0.5,0),Q9,H,J9,W,Z),d1(l1.set(0.5,0.5,0),Q9,H,J9,W,Z),eW.set(0,0),_Q.set(1,0),JZ.set(1,1);let Y=J.ray.intersectTriangle(p1,d9,l1,!1,p9);if(Y===null){if(d1(d9.set(-0.5,0.5,0),Q9,H,J9,W,Z),_Q.set(0,1),Y=J.ray.intersectTriangle(p1,l1,d9,!1,p9),Y===null)return}let X=J.ray.origin.distanceTo(p9);if(X<J.near||X>J.far)return;Q.push({distance:X,point:p9.clone(),uv:i8.getInterpolation(p9,p1,d9,l1,eW,_Q,JZ,new F0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function d1(J,Q,$,W,Z,H){if($9.subVectors(J,$).addScalar(0.5).multiply(W),Z!==void 0)l9.x=H*$9.x-Z*$9.y,l9.y=Z*$9.x+H*$9.y;else l9.copy($9);J.copy(Q),J.x+=l9.x,J.y+=l9.y,J.applyMatrix4(B5)}var QZ=new A,$Z=new r0,WZ=new r0,HX=new A,ZZ=new d0,m1=new A,IQ=new a8,HZ=new d0,PQ=new F9;class wJ extends q8{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new d0,this.bindMatrixInverse=new d0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new m8;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,m1),this.boundingBox.expandByPoint(m1)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new a8;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,m1),this.boundingSphere.expandByPoint(m1)}copy(J,Q){if(super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}raycast(J,Q){let $=this.material,W=this.matrixWorld;if($===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(IQ.copy(this.boundingSphere),IQ.applyMatrix4(W),J.ray.intersectsSphere(IQ)===!1)return;if(HZ.copy(W).invert(),PQ.copy(J.ray).applyMatrix4(HZ),this.boundingBox!==null){if(PQ.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,PQ)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new r0,Q=this.geometry.attributes.skinWeight;for(let $=0,W=Q.count;$<W;$++){J.fromBufferAttribute(Q,$);let Z=1/J.manhattanLength();if(Z!==1/0)J.multiplyScalar(Z);else J.set(1,0,0,0);Q.setXYZW($,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let $=this.skeleton,W=this.geometry;$Z.fromBufferAttribute(W.attributes.skinIndex,J),WZ.fromBufferAttribute(W.attributes.skinWeight,J),QZ.copy(Q).applyMatrix4(this.bindMatrix),Q.set(0,0,0);for(let Z=0;Z<4;Z++){let H=WZ.getComponent(Z);if(H!==0){let Y=$Z.getComponent(Z);ZZ.multiplyMatrices($.bones[Y].matrixWorld,$.boneInverses[Y]),Q.addScaledVector(HX.copy(QZ).applyMatrix4(ZZ),H)}}return Q.applyMatrix4(this.bindMatrixInverse)}}class X1 extends Z8{constructor(){super();this.isBone=!0,this.type="Bone"}}class _J extends L8{constructor(J=null,Q=1,$=1,W,Z,H,Y,X,K=1003,U=1003,G,E){super(null,H,Y,X,K,U,W,Z,G,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var YZ=new d0,YX=new d0;class K1{constructor(J=[],Q=[]){this.uuid=U6(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let $=0,W=this.bones.length;$<W;$++)this.boneInverses.push(new d0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let $=new d0;if(this.bones[J])$.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push($)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($)$.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($){if($.parent&&$.parent.isBone)$.matrix.copy($.parent.matrixWorld).invert(),$.matrix.multiply($.matrixWorld);else $.matrix.copy($.matrixWorld);$.matrix.decompose($.position,$.quaternion,$.scale)}}}update(){let J=this.bones,Q=this.boneInverses,$=this.boneMatrices,W=this.boneTexture;for(let Z=0,H=J.length;Z<H;Z++){let Y=J[Z]?J[Z].matrixWorld:YX;YZ.multiplyMatrices(Y,Q[Z]),YZ.toArray($,Z*16)}if(W!==null)W.needsUpdate=!0}clone(){return new K1(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let $=new _J(Q,J,J,1023,1015);return $.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=$,this}getBoneByName(J){for(let Q=0,$=this.bones.length;Q<$;Q++){let W=this.bones[Q];if(W.name===J)return W}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let $=0,W=J.bones.length;$<W;$++){let Z=J.bones[$],H=Q[Z];if(H===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",Z),H=new X1;this.bones.push(H),this.boneInverses.push(new d0().fromArray(J.boneInverses[$]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,$=this.boneInverses;for(let W=0,Z=Q.length;W<Z;W++){let H=Q[W];J.bones.push(H.uuid);let Y=$[W];J.boneInverses.push(Y.toArray())}return J}}class V7 extends R8{constructor(J,Q,$,W=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var W9=new d0,XZ=new d0,u1=[],KZ=new m8,XX=new d0,m9=new q8,u9=new a8;class M9 extends q8{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new V7(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<$;W++)this.setMatrixAt(W,XX)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new m8;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,W9),KZ.copy(J.boundingBox).applyMatrix4(W9),this.boundingBox.union(KZ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new a8;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,W9),u9.copy(J.boundingSphere).applyMatrix4(W9),this.boundingSphere.union(u9)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,Z=$.length+1,H=J*Z+1;for(let Y=0;Y<$.length;Y++)$[Y]=W[H+Y]}raycast(J,Q){let $=this.matrixWorld,W=this.count;if(m9.geometry=this.geometry,m9.material=this.material,m9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(u9.copy(this.boundingSphere),u9.applyMatrix4($),J.ray.intersectsSphere(u9)===!1)return;for(let Z=0;Z<W;Z++){this.getMatrixAt(Z,W9),XZ.multiplyMatrices($,W9),m9.matrixWorld=XZ,m9.raycast(J,u1);for(let H=0,Y=u1.length;H<Y;H++){let X=u1[H];X.instanceId=Z,X.object=this,Q.push(X)}u1.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new V7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Q.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Q){Q.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Q){let $=Q.morphTargetInfluences,W=$.length+1;if(this.morphTexture===null)this.morphTexture=new _J(new Float32Array(W*this.count),W,this.count,1028,1015);let Z=this.morphTexture.source.data.data,H=0;for(let K=0;K<$.length;K++)H+=$[K];let Y=this.geometry.morphTargetsRelative?1:1-H,X=W*J;Z[X]=Y,Z.set($,X+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var TQ=new A,KX=new A,UX=new m0;class f6{constructor(J=new A(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=TQ.subVectors($,Q).cross(KX.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(TQ),W=this.normal.dot($);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let Z=-(J.start.dot(this.normal)+this.constant)/W;if(Z<0||Z>1)return null;return Q.copy(J.start).addScaledVector($,Z)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||UX.getNormalMatrix(J),W=this.coplanarPoint(TQ).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var D7=new a8,GX=new F0(0.5,0.5),c1=new A;class U1{constructor(J=new f6,Q=new f6,$=new f6,W=new f6,Z=new f6,H=new f6){this.planes=[J,Q,$,W,Z,H]}set(J,Q,$,W,Z,H){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(W),Y[4].copy(Z),Y[5].copy(H),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,Z=J.elements,H=Z[0],Y=Z[1],X=Z[2],K=Z[3],U=Z[4],G=Z[5],E=Z[6],q=Z[7],F=Z[8],R=Z[9],k=Z[10],O=Z[11],N=Z[12],B=Z[13],D=Z[14],C=Z[15];if(W[0].setComponents(K-H,q-U,O-F,C-N).normalize(),W[1].setComponents(K+H,q+U,O+F,C+N).normalize(),W[2].setComponents(K+Y,q+G,O+R,C+B).normalize(),W[3].setComponents(K-Y,q-G,O-R,C-B).normalize(),$)W[4].setComponents(X,E,k,D).normalize(),W[5].setComponents(K-X,q-E,O-k,C-D).normalize();else if(W[4].setComponents(K-X,q-E,O-k,C-D).normalize(),Q===2000)W[5].setComponents(K+X,q+E,O+k,C+D).normalize();else if(Q===2001)W[5].setComponents(X,E,k,D).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();D7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();D7.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(D7)}intersectsSprite(J){D7.center.set(0,0,0);let Q=GX.distanceTo(J.center);return D7.radius=0.7071067811865476+Q,D7.applyMatrix4(J.matrixWorld),this.intersectsSphere(D7)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(c1.x=W.normal.x>0?J.max.x:J.min.x,c1.y=W.normal.y>0?J.max.y:J.min.y,c1.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(c1)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class I7 extends u8{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new T0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var t1=new A,e1=new A,UZ=new d0,c9=new F9,n1=new a8,AQ=new A,GZ=new A;class k9 extends Z8{constructor(J=new M8,Q=new I7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let W=1,Z=Q.count;W<Z;W++)t1.fromBufferAttribute(Q,W-1),e1.fromBufferAttribute(Q,W),$[W]=$[W-1],$[W]+=t1.distanceTo(e1);J.setAttribute("lineDistance",new V8($,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Line.threshold,H=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(n1.copy($.boundingSphere),n1.applyMatrix4(W),n1.radius+=Z,J.ray.intersectsSphere(n1)===!1)return;UZ.copy(W).invert(),c9.copy(J.ray).applyMatrix4(UZ);let Y=Z/((this.scale.x+this.scale.y+this.scale.z)/3),X=Y*Y,K=this.isLineSegments?2:1,U=$.index,E=$.attributes.position;if(U!==null){let q=Math.max(0,H.start),F=Math.min(U.count,H.start+H.count);for(let R=q,k=F-1;R<k;R+=K){let O=U.getX(R),N=U.getX(R+1),B=s1(this,J,c9,X,O,N,R);if(B)Q.push(B)}if(this.isLineLoop){let R=U.getX(F-1),k=U.getX(q),O=s1(this,J,c9,X,R,k,F-1);if(O)Q.push(O)}}else{let q=Math.max(0,H.start),F=Math.min(E.count,H.start+H.count);for(let R=q,k=F-1;R<k;R+=K){let O=s1(this,J,c9,X,R,R+1,R);if(O)Q.push(O)}if(this.isLineLoop){let R=s1(this,J,c9,X,F-1,q,F-1);if(R)Q.push(R)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,H=W.length;Z<H;Z++){let Y=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}}function s1(J,Q,$,W,Z,H,Y){let X=J.geometry.attributes.position;if(t1.fromBufferAttribute(X,Z),e1.fromBufferAttribute(X,H),$.distanceSqToSegment(t1,e1,AQ,GZ)>W)return;AQ.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(AQ);if(U<Q.near||U>Q.far)return;return{distance:U,point:GZ.clone().applyMatrix4(J.matrixWorld),index:Y,face:null,faceIndex:null,barycoord:null,object:J}}var EZ=new A,qZ=new A;class D9 extends k9{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let W=0,Z=Q.count;W<Z;W+=2)EZ.fromBufferAttribute(Q,W),qZ.fromBufferAttribute(Q,W+1),$[W]=W===0?0:$[W-1],$[W+1]=$[W]+EZ.distanceTo(qZ);J.setAttribute("lineDistance",new V8($,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class IJ extends k9{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class d6 extends u8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new T0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var NZ=new d0,xQ=new F9,o1=new a8,i1=new A;class Y7 extends Z8{constructor(J=new M8,Q=new d6){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Points.threshold,H=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(o1.copy($.boundingSphere),o1.applyMatrix4(W),o1.radius+=Z,J.ray.intersectsSphere(o1)===!1)return;NZ.copy(W).invert(),xQ.copy(J.ray).applyMatrix4(NZ);let Y=Z/((this.scale.x+this.scale.y+this.scale.z)/3),X=Y*Y,K=$.index,G=$.attributes.position;if(K!==null){let E=Math.max(0,H.start),q=Math.min(K.count,H.start+H.count);for(let F=E,R=q;F<R;F++){let k=K.getX(F);i1.fromBufferAttribute(G,k),OZ(i1,k,X,W,J,Q,this)}}else{let E=Math.max(0,H.start),q=Math.min(G.count,H.start+H.count);for(let F=E,R=q;F<R;F++)i1.fromBufferAttribute(G,F),OZ(i1,F,X,W,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,H=W.length;Z<H;Z++){let Y=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}}function OZ(J,Q,$,W,Z,H,Y){let X=xQ.distanceSqToPoint(J);if(X<$){let K=new A;xQ.closestPointToPoint(J,K),K.applyMatrix4(W);let U=Z.ray.origin.distanceTo(K);if(U<Z.near||U>Z.far)return;H.push({distance:U,distanceToRay:Math.sqrt(X),point:K,index:Q,face:null,faceIndex:null,barycoord:null,object:Y})}}class L9 extends L8{constructor(J,Q,$,W,Z,H,Y,X,K){super(J,Q,$,W,Z,H,Y,X,K);this.isCanvasTexture=!0,this.needsUpdate=!0}}class PJ extends L8{constructor(J,Q,$=1014,W,Z,H,Y=1003,X=1003,K,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:G};super(E,W,Z,H,Y,X,U,$,K);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new W1(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class TJ extends L8{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class F6{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,W=this.getPoint(0),Z=0;Q.push(0);for(let H=1;H<=J;H++)$=this.getPoint(H/J),Z+=$.distanceTo(W),Q.push(Z),W=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),W=0,Z=$.length,H;if(Q)H=Q;else H=J*$[Z-1];let Y=0,X=Z-1,K;while(Y<=X)if(W=Math.floor(Y+(X-Y)/2),K=$[W]-H,K<0)Y=W+1;else if(K>0)X=W-1;else{X=W;break}if(W=X,$[W]===H)return W/(Z-1);let U=$[W],E=$[W+1]-U,q=(H-U)/E;return(W+q)/(Z-1)}getTangent(J,Q){let W=J-0.0001,Z=J+0.0001;if(W<0)W=0;if(Z>1)Z=1;let H=this.getPoint(W),Y=this.getPoint(Z),X=Q||(H.isVector2?new F0:new A);return X.copy(Y).sub(H).normalize(),X}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new A,W=[],Z=[],H=[],Y=new A,X=new d0;for(let q=0;q<=J;q++){let F=q/J;W[q]=this.getTangentAt(F,new A)}Z[0]=new A,H[0]=new A;let K=Number.MAX_VALUE,U=Math.abs(W[0].x),G=Math.abs(W[0].y),E=Math.abs(W[0].z);if(U<=K)K=U,$.set(1,0,0);if(G<=K)K=G,$.set(0,1,0);if(E<=K)$.set(0,0,1);Y.crossVectors(W[0],$).normalize(),Z[0].crossVectors(W[0],Y),H[0].crossVectors(W[0],Z[0]);for(let q=1;q<=J;q++){if(Z[q]=Z[q-1].clone(),H[q]=H[q-1].clone(),Y.crossVectors(W[q-1],W[q]),Y.length()>Number.EPSILON){Y.normalize();let F=Math.acos(c0(W[q-1].dot(W[q]),-1,1));Z[q].applyMatrix4(X.makeRotationAxis(Y,F))}H[q].crossVectors(W[q],Z[q])}if(Q===!0){let q=Math.acos(c0(Z[0].dot(Z[J]),-1,1));if(q/=J,W[0].dot(Y.crossVectors(Z[0],Z[J]))>0)q=-q;for(let F=1;F<=J;F++)Z[F].applyMatrix4(X.makeRotationAxis(W[F],q*F)),H[F].crossVectors(W[F],Z[F])}return{tangents:W,normals:Z,binormals:H}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class AJ extends F6{constructor(J=0,Q=0,$=1,W=1,Z=0,H=Math.PI*2,Y=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=W,this.aStartAngle=Z,this.aEndAngle=H,this.aClockwise=Y,this.aRotation=X}getPoint(J,Q=new F0){let $=Q,W=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,H=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=W;while(Z>W)Z-=W;if(Z<Number.EPSILON)if(H)Z=0;else Z=W;if(this.aClockwise===!0&&!H)if(Z===W)Z=-W;else Z=Z-W;let Y=this.aStartAngle+J*Z,X=this.aX+this.xRadius*Math.cos(Y),K=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),E=X-this.aX,q=K-this.aY;X=E*U-q*G+this.aX,K=E*G+q*U+this.aY}return $.set(X,K)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class b$ extends AJ{constructor(J,Q,$,W,Z,H){super(J,Q,$,$,W,Z,H);this.isArcCurve=!0,this.type="ArcCurve"}}function g$(){let J=0,Q=0,$=0,W=0;function Z(H,Y,X,K){J=H,Q=X,$=-3*H+3*Y-2*X-K,W=2*H-2*Y+X+K}return{initCatmullRom:function(H,Y,X,K,U){Z(Y,X,U*(X-H),U*(K-Y))},initNonuniformCatmullRom:function(H,Y,X,K,U,G,E){let q=(Y-H)/U-(X-H)/(U+G)+(X-Y)/G,F=(X-Y)/G-(K-Y)/(G+E)+(K-X)/E;q*=G,F*=G,Z(Y,X,q,F)},calc:function(H){let Y=H*H,X=Y*H;return J+Q*H+$*Y+W*X}}}var a1=new A,SQ=new g$,jQ=new g$,vQ=new g$;class P7 extends F6{constructor(J=[],Q=!1,$="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=W}getPoint(J,Q=new A){let $=Q,W=this.points,Z=W.length,H=(Z-(this.closed?0:1))*J,Y=Math.floor(H),X=H-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/Z)+1)*Z;else if(X===0&&Y===Z-1)Y=Z-2,X=1;let K,U;if(this.closed||Y>0)K=W[(Y-1)%Z];else a1.subVectors(W[0],W[1]).add(W[0]),K=a1;let G=W[Y%Z],E=W[(Y+1)%Z];if(this.closed||Y+2<Z)U=W[(Y+2)%Z];else a1.subVectors(W[Z-1],W[Z-2]).add(W[Z-1]),U=a1;if(this.curveType==="centripetal"||this.curveType==="chordal"){let q=this.curveType==="chordal"?0.5:0.25,F=Math.pow(K.distanceToSquared(G),q),R=Math.pow(G.distanceToSquared(E),q),k=Math.pow(E.distanceToSquared(U),q);if(R<0.0001)R=1;if(F<0.0001)F=R;if(k<0.0001)k=R;SQ.initNonuniformCatmullRom(K.x,G.x,E.x,U.x,F,R,k),jQ.initNonuniformCatmullRom(K.y,G.y,E.y,U.y,F,R,k),vQ.initNonuniformCatmullRom(K.z,G.z,E.z,U.z,F,R,k)}else if(this.curveType==="catmullrom")SQ.initCatmullRom(K.x,G.x,E.x,U.x,this.tension),jQ.initCatmullRom(K.y,G.y,E.y,U.y,this.tension),vQ.initCatmullRom(K.z,G.z,E.z,U.z,this.tension);return $.set(SQ.calc(X),jQ.calc(X),vQ.calc(X)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new A().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function FZ(J,Q,$,W,Z){let H=(W-Q)*0.5,Y=(Z-$)*0.5,X=J*J,K=J*X;return(2*$-2*W+H+Y)*K+(-3*$+3*W-2*H-Y)*X+H*J+$}function EX(J,Q){let $=1-J;return $*$*Q}function qX(J,Q){return 2*(1-J)*J*Q}function NX(J,Q){return J*J*Q}function i9(J,Q,$,W){return EX(J,Q)+qX(J,$)+NX(J,W)}function OX(J,Q){let $=1-J;return $*$*$*Q}function FX(J,Q){let $=1-J;return 3*$*$*J*Q}function RX(J,Q){return 3*(1-J)*J*J*Q}function MX(J,Q){return J*J*J*Q}function a9(J,Q,$,W,Z){return OX(J,Q)+FX(J,$)+RX(J,W)+MX(J,Z)}class p$ extends F6{constructor(J=new F0,Q=new F0,$=new F0,W=new F0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new F0){let $=Q,W=this.v0,Z=this.v1,H=this.v2,Y=this.v3;return $.set(a9(J,W.x,Z.x,H.x,Y.x),a9(J,W.y,Z.y,H.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class l$ extends F6{constructor(J=new A,Q=new A,$=new A,W=new A){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new A){let $=Q,W=this.v0,Z=this.v1,H=this.v2,Y=this.v3;return $.set(a9(J,W.x,Z.x,H.x,Y.x),a9(J,W.y,Z.y,H.y,Y.y),a9(J,W.z,Z.z,H.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class d$ extends F6{constructor(J=new F0,Q=new F0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new F0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new F0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class m$ extends F6{constructor(J=new A,Q=new A){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new A){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class u$ extends F6{constructor(J=new F0,Q=new F0,$=new F0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new F0){let $=Q,W=this.v0,Z=this.v1,H=this.v2;return $.set(i9(J,W.x,Z.x,H.x),i9(J,W.y,Z.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class SJ extends F6{constructor(J=new A,Q=new A,$=new A){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new A){let $=Q,W=this.v0,Z=this.v1,H=this.v2;return $.set(i9(J,W.x,Z.x,H.x),i9(J,W.y,Z.y,H.y),i9(J,W.z,Z.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class c$ extends F6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new F0){let $=Q,W=this.points,Z=(W.length-1)*J,H=Math.floor(Z),Y=Z-H,X=W[H===0?H:H-1],K=W[H],U=W[H>W.length-2?W.length-1:H+1],G=W[H>W.length-3?W.length-1:H+2];return $.set(FZ(Y,X.x,K.x,U.x,G.x),FZ(Y,X.y,K.y,U.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new F0().fromArray(W))}return this}}var kX=Object.freeze({__proto__:null,ArcCurve:b$,CatmullRomCurve3:P7,CubicBezierCurve:p$,CubicBezierCurve3:l$,EllipseCurve:AJ,LineCurve:d$,LineCurve3:m$,QuadraticBezierCurve:u$,QuadraticBezierCurve3:SJ,SplineCurve:c$});class m6 extends M8{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let Z=J/2,H=Q/2,Y=Math.floor($),X=Math.floor(W),K=Y+1,U=X+1,G=J/Y,E=Q/X,q=[],F=[],R=[],k=[];for(let O=0;O<U;O++){let N=O*E-H;for(let B=0;B<K;B++){let D=B*G-Z;F.push(D,-N,0),R.push(0,0,1),k.push(B/Y),k.push(1-O/X)}}for(let O=0;O<X;O++)for(let N=0;N<Y;N++){let B=N+K*O,D=N+K*(O+1),C=N+1+K*(O+1),I=N+1+K*O;q.push(B,D,I),q.push(D,C,I)}this.setIndex(q),this.setAttribute("position",new V8(F,3)),this.setAttribute("normal",new V8(R,3)),this.setAttribute("uv",new V8(k,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new m6(J.width,J.height,J.widthSegments,J.heightSegments)}}class G1 extends M8{constructor(J=1,Q=32,$=16,W=0,Z=Math.PI*2,H=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:Z,thetaStart:H,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let X=Math.min(H+Y,Math.PI),K=0,U=[],G=new A,E=new A,q=[],F=[],R=[],k=[];for(let O=0;O<=$;O++){let N=[],B=O/$,D=0;if(O===0&&H===0)D=0.5/Q;else if(O===$&&X===Math.PI)D=-0.5/Q;for(let C=0;C<=Q;C++){let I=C/Q;G.x=-J*Math.cos(W+I*Z)*Math.sin(H+B*Y),G.y=J*Math.cos(H+B*Y),G.z=J*Math.sin(W+I*Z)*Math.sin(H+B*Y),F.push(G.x,G.y,G.z),E.copy(G).normalize(),R.push(E.x,E.y,E.z),k.push(I+D,1-B),N.push(K++)}U.push(N)}for(let O=0;O<$;O++)for(let N=0;N<Q;N++){let B=U[O][N+1],D=U[O][N],C=U[O+1][N],I=U[O+1][N+1];if(O!==0||H>0)q.push(B,D,I);if(O!==$-1||X<Math.PI)q.push(D,C,I)}this.setIndex(q),this.setAttribute("position",new V8(F,3)),this.setAttribute("normal",new V8(R,3)),this.setAttribute("uv",new V8(k,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new G1(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class E1 extends M8{constructor(J=new SJ(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),Q=64,$=1,W=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:W,closed:Z};let H=J.computeFrenetFrames(Q,Z);this.tangents=H.tangents,this.normals=H.normals,this.binormals=H.binormals;let Y=new A,X=new A,K=new F0,U=new A,G=[],E=[],q=[],F=[];R(),this.setIndex(F),this.setAttribute("position",new V8(G,3)),this.setAttribute("normal",new V8(E,3)),this.setAttribute("uv",new V8(q,2));function R(){for(let B=0;B<Q;B++)k(B);k(Z===!1?Q:0),N(),O()}function k(B){U=J.getPointAt(B/Q,U);let D=H.normals[B],C=H.binormals[B];for(let I=0;I<=W;I++){let _=I/W*Math.PI*2,P=Math.sin(_),y=-Math.cos(_);X.x=y*D.x+P*C.x,X.y=y*D.y+P*C.y,X.z=y*D.z+P*C.z,X.normalize(),E.push(X.x,X.y,X.z),Y.x=U.x+$*X.x,Y.y=U.y+$*X.y,Y.z=U.z+$*X.z,G.push(Y.x,Y.y,Y.z)}}function O(){for(let B=1;B<=Q;B++)for(let D=1;D<=W;D++){let C=(W+1)*(B-1)+(D-1),I=(W+1)*B+(D-1),_=(W+1)*B+D,P=(W+1)*(B-1)+D;F.push(C,I,P),F.push(I,_,P)}}function N(){for(let B=0;B<=Q;B++)for(let D=0;D<=W;D++)K.x=B/Q,K.y=D/W,q.push(K.x,K.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new E1(new kX[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class R6 extends u8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new T0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new T0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new G6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class r8 extends R6{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new F0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return c0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new T0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new T0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new T0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessRange=[...J.iridescenceThicknessRange],this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class n$ extends u8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class s$ extends u8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function r1(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function DX(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function LX(J){function Q(Z,H){return J[Z]-J[H]}let $=J.length,W=Array($);for(let Z=0;Z!==$;++Z)W[Z]=Z;return W.sort(Q),W}function RZ(J,Q,$){let W=J.length,Z=new J.constructor(W);for(let H=0,Y=0;Y!==W;++H){let X=$[H]*Q;for(let K=0;K!==Q;++K)Z[Y++]=J[X+K]}return Z}function z5(J,Q,$,W){let Z=1,H=J[0];while(H!==void 0&&H[W]===void 0)H=J[Z++];if(H===void 0)return;let Y=H[W];if(Y===void 0)return;if(Array.isArray(Y))do{if(Y=H[W],Y!==void 0)Q.push(H.time),$.push(...Y);H=J[Z++]}while(H!==void 0);else if(Y.toArray!==void 0)do{if(Y=H[W],Y!==void 0)Q.push(H.time),Y.toArray($,$.length);H=J[Z++]}while(H!==void 0);else do{if(Y=H[W],Y!==void 0)Q.push(H.time),$.push(Y);H=J[Z++]}while(H!==void 0)}class X7{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],Z=Q[$-1];$:{J:{let H;Q:{W:if(!(J<W)){for(let Y=$+2;;){if(W===void 0){if(J<Z)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(Z=W,W=Q[++$],J<W)break J}H=Q.length;break Q}if(!(J>=Z)){let Y=Q[1];if(J<Y)$=2,Z=Y;for(let X=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===X)break;if(W=Z,Z=Q[--$-1],J>=Z)break J}H=$,$=0;break Q}break $}while($<H){let Y=$+H>>>1;if(J<Q[Y])H=Y;else $=Y+1}if(W=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,W)}return this.interpolate_($,Z,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W;for(let H=0;H!==W;++H)Q[H]=$[Z+H];return Q}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class o$ extends X7{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,Z=J-2,H=J+1,Y=W[Z],X=W[H];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,Y=2*Q-$;break;case 2402:Z=W.length-2,Y=Q+W[Z]-W[Z+1];break;default:Z=J,Y=$}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:H=J,X=2*$-Q;break;case 2402:H=1,X=$+W[1]-W[0];break;default:H=J-1,X=Q}let K=($-Q)*0.5,U=this.valueSize;this._weightPrev=K/(Q-Y),this._weightNext=K/(X-$),this._offsetPrev=Z*U,this._offsetNext=H*U}interpolate_(J,Q,$,W){let Z=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,X=J*Y,K=X-Y,U=this._offsetPrev,G=this._offsetNext,E=this._weightPrev,q=this._weightNext,F=($-Q)/(W-Q),R=F*F,k=R*F,O=-E*k+2*E*R-E*F,N=(1+E)*k+(-1.5-2*E)*R+(-0.5+E)*F+1,B=(-1-q)*k+(1.5+q)*R+0.5*F,D=q*k-q*R;for(let C=0;C!==Y;++C)Z[C]=O*H[U+C]+N*H[K+C]+B*H[X+C]+D*H[G+C];return Z}}class i$ extends X7{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,X=J*Y,K=X-Y,U=($-Q)/(W-Q),G=1-U;for(let E=0;E!==Y;++E)Z[E]=H[K+E]*G+H[X+E]*U;return Z}}class a$ extends X7{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class t8{constructor(J,Q,$,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=r1(Q,this.TimeBufferType),this.values=r1($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:r1(J.times,Array),values:r1(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new a$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new i$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new o$(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,W=$.length,Z=0,H=W-1;while(Z!==W&&$[Z]<J)++Z;while(H!==-1&&$[H]>Q)--H;if(++H,Z!==0||H!==W){if(Z>=H)H=Math.max(H,1),Z=H-1;let Y=this.getValueSize();this.times=$.slice(Z,H),this.values=this.values.slice(Z*Y,H*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,Z=$.length;if(Z===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let H=null;for(let Y=0;Y!==Z;Y++){let X=$[Y];if(typeof X==="number"&&isNaN(X)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,X),J=!1;break}if(H!==null&&H>X){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,X,H),J=!1;break}H=X}if(W!==void 0){if(DX(W))for(let Y=0,X=W.length;Y!==X;++Y){let K=W[Y];if(isNaN(K)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,K),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,Z=J.length-1,H=1;for(let Y=1;Y<Z;++Y){let X=!1,K=J[Y],U=J[Y+1];if(K!==U&&(Y!==1||K!==J[0]))if(!W){let G=Y*$,E=G-$,q=G+$;for(let F=0;F!==$;++F){let R=Q[G+F];if(R!==Q[E+F]||R!==Q[q+F]){X=!0;break}}}else X=!0;if(X){if(Y!==H){J[H]=J[Y];let G=Y*$,E=H*$;for(let q=0;q!==$;++q)Q[E+q]=Q[G+q]}++H}}if(Z>0){J[H]=J[Z];for(let Y=Z*$,X=H*$,K=0;K!==$;++K)Q[X+K]=Q[Y+K];++H}if(H!==J.length)this.times=J.slice(0,H),this.values=Q.slice(0,H*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);return W.createInterpolant=this.createInterpolant,W}}t8.prototype.ValueTypeName="";t8.prototype.TimeBufferType=Float32Array;t8.prototype.ValueBufferType=Float32Array;t8.prototype.DefaultInterpolation=2301;class K7 extends t8{constructor(J,Q,$){super(J,Q,$)}}K7.prototype.ValueTypeName="bool";K7.prototype.ValueBufferType=Array;K7.prototype.DefaultInterpolation=2300;K7.prototype.InterpolantFactoryMethodLinear=void 0;K7.prototype.InterpolantFactoryMethodSmooth=void 0;class jJ extends t8{constructor(J,Q,$,W){super(J,Q,$,W)}}jJ.prototype.ValueTypeName="color";class x6 extends t8{constructor(J,Q,$,W){super(J,Q,$,W)}}x6.prototype.ValueTypeName="number";class r$ extends X7{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,X=($-Q)/(W-Q),K=J*Y;for(let U=K+Y;K!==U;K+=4)N6.slerpFlat(Z,0,H,K-Y,H,K,X);return Z}}class u6 extends t8{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new r$(this.times,this.values,this.getValueSize(),J)}}u6.prototype.ValueTypeName="quaternion";u6.prototype.InterpolantFactoryMethodSmooth=void 0;class U7 extends t8{constructor(J,Q,$){super(J,Q,$)}}U7.prototype.ValueTypeName="string";U7.prototype.ValueBufferType=Array;U7.prototype.DefaultInterpolation=2300;U7.prototype.InterpolantFactoryMethodLinear=void 0;U7.prototype.InterpolantFactoryMethodSmooth=void 0;class b6 extends t8{constructor(J,Q,$,W){super(J,Q,$,W)}}b6.prototype.ValueTypeName="vector";class vJ{constructor(J="",Q=-1,$=[],W=2500){if(this.name=J,this.tracks=$,this.duration=Q,this.blendMode=W,this.uuid=U6(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],$=J.tracks,W=1/(J.fps||1);for(let H=0,Y=$.length;H!==Y;++H)Q.push(BX($[H]).scale(W));let Z=new this(J.name,J.duration,Q,J.blendMode);return Z.uuid=J.uuid,Z.userData=JSON.parse(J.userData||"{}"),Z}static toJSON(J){let Q=[],$=J.tracks,W={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let Z=0,H=$.length;Z!==H;++Z)Q.push(t8.toJSON($[Z]));return W}static CreateFromMorphTargetSequence(J,Q,$,W){let Z=Q.length,H=[];for(let Y=0;Y<Z;Y++){let X=[],K=[];X.push((Y+Z-1)%Z,Y,(Y+1)%Z),K.push(0,1,0);let U=LX(X);if(X=RZ(X,1,U),K=RZ(K,1,U),!W&&X[0]===0)X.push(Z),K.push(K[0]);H.push(new x6(".morphTargetInfluences["+Q[Y].name+"]",X,K).scale(1/$))}return new this(J,-1,H)}static findByName(J,Q){let $=J;if(!Array.isArray(J)){let W=J;$=W.geometry&&W.geometry.animations||W.animations}for(let W=0;W<$.length;W++)if($[W].name===Q)return $[W];return null}static CreateClipsFromMorphTargetSequences(J,Q,$){let W={},Z=/^([\w-]*?)([\d]+)$/;for(let Y=0,X=J.length;Y<X;Y++){let K=J[Y],U=K.name.match(Z);if(U&&U.length>1){let G=U[1],E=W[G];if(!E)W[G]=E=[];E.push(K)}}let H=[];for(let Y in W)H.push(this.CreateFromMorphTargetSequence(Y,W[Y],Q,$));return H}static parseAnimation(J,Q){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!J)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let $=function(G,E,q,F,R){if(q.length!==0){let k=[],O=[];if(z5(q,k,O,F),k.length!==0)R.push(new G(E,k,O))}},W=[],Z=J.name||"default",H=J.fps||30,Y=J.blendMode,X=J.length||-1,K=J.hierarchy||[];for(let G=0;G<K.length;G++){let E=K[G].keys;if(!E||E.length===0)continue;if(E[0].morphTargets){let q={},F;for(F=0;F<E.length;F++)if(E[F].morphTargets)for(let R=0;R<E[F].morphTargets.length;R++)q[E[F].morphTargets[R]]=-1;for(let R in q){let k=[],O=[];for(let N=0;N!==E[F].morphTargets.length;++N){let B=E[F];k.push(B.time),O.push(B.morphTarget===R?1:0)}W.push(new x6(".morphTargetInfluence["+R+"]",k,O))}X=q.length*H}else{let q=".bones["+Q[G].name+"]";$(b6,q+".position",E,"pos",W),$(u6,q+".quaternion",E,"rot",W),$(b6,q+".scale",E,"scl",W)}}if(W.length===0)return null;return new this(Z,X,W,Y)}resetDuration(){let J=this.tracks,Q=0;for(let $=0,W=J.length;$!==W;++$){let Z=this.tracks[$];Q=Math.max(Q,Z.times[Z.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let $=0;$<this.tracks.length;$++)J.push(this.tracks[$].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function VX(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return x6;case"vector":case"vector2":case"vector3":case"vector4":return b6;case"color":return jJ;case"quaternion":return u6;case"bool":case"boolean":return K7;case"string":return U7}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function BX(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=VX(J.type);if(J.times===void 0){let $=[],W=[];z5(J.keys,$,W,"value"),J.times=$,J.values=W}if(Q.parse!==void 0)return Q.parse(J);else return new Q(J.name,J.times,J.values,J.interpolation)}var D6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};class t${constructor(J,Q,$){let W=this,Z=!1,H=0,Y=0,X=void 0,K=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.abortController=new AbortController,this.itemStart=function(U){if(Y++,Z===!1){if(W.onStart!==void 0)W.onStart(U,H,Y)}Z=!0},this.itemEnd=function(U){if(H++,W.onProgress!==void 0)W.onProgress(U,H,Y);if(H===Y){if(Z=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(X)return X(U);return U},this.setURLModifier=function(U){return X=U,this},this.addHandler=function(U,G){return K.push(U,G),this},this.removeHandler=function(U){let G=K.indexOf(U);if(G!==-1)K.splice(G,2);return this},this.getHandler=function(U){for(let G=0,E=K.length;G<E;G+=2){let q=K[G],F=K[G+1];if(q.global)q.lastIndex=0;if(q.test(U))return F}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var C5=new t$;class c6{constructor(J){this.manager=J!==void 0?J:C5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,Z){$.load(J,W,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}abort(){return this}}c6.DEFAULT_MATERIAL_NAME="__DEFAULT";var y6={};class w5 extends Error{constructor(J,Q){super(J);this.response=Q}}class q1 extends c6{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=D6.get(`file:${J}`);if(Z!==void 0)return this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0),Z;if(y6[J]!==void 0){y6[J].push({onLoad:Q,onProgress:$,onError:W});return}y6[J]=[],y6[J].push({onLoad:Q,onProgress:$,onError:W});let H=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),Y=this.mimeType,X=this.responseType;fetch(H).then((K)=>{if(K.status===200||K.status===0){if(K.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||K.body===void 0||K.body.getReader===void 0)return K;let U=y6[J],G=K.body.getReader(),E=K.headers.get("X-File-Size")||K.headers.get("Content-Length"),q=E?parseInt(E):0,F=q!==0,R=0,k=new ReadableStream({start(O){N();function N(){G.read().then(({done:B,value:D})=>{if(B)O.close();else{R+=D.byteLength;let C=new ProgressEvent("progress",{lengthComputable:F,loaded:R,total:q});for(let I=0,_=U.length;I<_;I++){let P=U[I];if(P.onProgress)P.onProgress(C)}O.enqueue(D),N()}},(B)=>{O.error(B)})}}});return new Response(k)}else throw new w5(`fetch for "${K.url}" responded with ${K.status}: ${K.statusText}`,K)}).then((K)=>{switch(X){case"arraybuffer":return K.arrayBuffer();case"blob":return K.blob();case"document":return K.text().then((U)=>{return new DOMParser().parseFromString(U,Y)});case"json":return K.json();default:if(Y==="")return K.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(Y),E=G&&G[1]?G[1].toLowerCase():void 0,q=new TextDecoder(E);return K.arrayBuffer().then((F)=>q.decode(F))}}}).then((K)=>{D6.add(`file:${J}`,K);let U=y6[J];delete y6[J];for(let G=0,E=U.length;G<E;G++){let q=U[G];if(q.onLoad)q.onLoad(K)}}).catch((K)=>{let U=y6[J];if(U===void 0)throw this.manager.itemError(J),K;delete y6[J];for(let G=0,E=U.length;G<E;G++){let q=U[G];if(q.onError)q.onError(K)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var Z9=new WeakMap;class e$ extends c6{constructor(J){super(J)}load(J,Q,$,W){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,H=D6.get(`image:${J}`);if(H!==void 0){if(H.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(H);Z.manager.itemEnd(J)},0);else{let G=Z9.get(H);if(G===void 0)G=[],Z9.set(H,G);G.push({onLoad:Q,onError:W})}return H}let Y=Y9("img");function X(){if(U(),Q)Q(this);let G=Z9.get(this)||[];for(let E=0;E<G.length;E++){let q=G[E];if(q.onLoad)q.onLoad(this)}Z9.delete(this),Z.manager.itemEnd(J)}function K(G){if(U(),W)W(G);D6.remove(`image:${J}`);let E=Z9.get(this)||[];for(let q=0;q<E.length;q++){let F=E[q];if(F.onError)F.onError(G)}Z9.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){Y.removeEventListener("load",X,!1),Y.removeEventListener("error",K,!1)}if(Y.addEventListener("load",X,!1),Y.addEventListener("error",K,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Y.crossOrigin=this.crossOrigin}return D6.add(`image:${J}`,Y),Z.manager.itemStart(J),Y.src=J,Y}}class V9 extends c6{constructor(J){super(J)}load(J,Q,$,W){let Z=new L8,H=new e$(this.manager);return H.setCrossOrigin(this.crossOrigin),H.setPath(this.path),H.load(J,function(Y){if(Z.image=Y,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,W),Z}}class B9 extends Z8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new T0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class yJ extends B9{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Z8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new T0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var yQ=new d0,MZ=new A,kZ=new A;class fJ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new d0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new U1,this._frameExtents=new F0(1,1),this._viewportCount=1,this._viewports=[new r0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;if(MZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(MZ),kZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(kZ),Q.updateMatrixWorld(),yQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yQ,Q.coordinateSystem,Q.reversedDepth),Q.reversedDepth)$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else $.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);$.multiply(yQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class _5 extends fJ{constructor(){super(new C8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=L7*2*J.angle*this.focus,W=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if($!==Q.fov||W!==Q.aspect||Z!==Q.far)Q.fov=$,Q.aspect=W,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class hJ extends B9{constructor(J,Q,$=0,W=Math.PI/3,Z=0,H=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Z8.DEFAULT_UP),this.updateMatrix(),this.target=new Z8,this.distance=$,this.angle=W,this.penumbra=Z,this.decay=H,this.map=null,this.shadow=new _5}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var DZ=new d0,n9=new A,fQ=new A;class I5 extends fJ{constructor(){super(new C8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new F0(4,2),this._viewportCount=6,this._viewports=[new r0(2,1,1,1),new r0(0,1,1,1),new r0(3,1,1,1),new r0(1,1,1,1),new r0(3,0,1,1),new r0(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,W=this.matrix,Z=J.distance||$.far;if(Z!==$.far)$.far=Z,$.updateProjectionMatrix();n9.setFromMatrixPosition(J.matrixWorld),$.position.copy(n9),fQ.copy($.position),fQ.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(fQ),$.updateMatrixWorld(),W.makeTranslation(-n9.x,-n9.y,-n9.z),DZ.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(DZ,$.coordinateSystem,$.reversedDepth)}}class z9 extends B9{constructor(J,Q,$=0,W=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=W,this.shadow=new I5}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class G7 extends VJ{constructor(J=-1,Q=1,$=1,W=-1,Z=0.1,H=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=Z,this.far=H,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,Z,H){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,Z=$-J,H=$+J,Y=W+Q,X=W-Q;if(this.view!==null&&this.view.enabled){let K=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=K*this.view.offsetX,H=Z+K*this.view.width,Y-=U*this.view.offsetY,X=Y-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,H,Y,X,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class P5 extends fJ{constructor(){super(new G7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class T7 extends B9{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Z8.DEFAULT_UP),this.updateMatrix(),this.target=new Z8,this.shadow=new P5}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class E7{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}var hQ=new WeakMap;class xJ extends c6{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,H=D6.get(`image-bitmap:${J}`);if(H!==void 0){if(Z.manager.itemStart(J),H.then){H.then((K)=>{if(hQ.has(H)===!0){if(W)W(hQ.get(H));Z.manager.itemError(J),Z.manager.itemEnd(J)}else{if(Q)Q(K);return Z.manager.itemEnd(J),K}});return}return setTimeout(function(){if(Q)Q(H);Z.manager.itemEnd(J)},0),H}let Y={};Y.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",Y.headers=this.requestHeader,Y.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let X=fetch(J,Y).then(function(K){return K.blob()}).then(function(K){return createImageBitmap(K,Object.assign(Z.options,{colorSpaceConversion:"none"}))}).then(function(K){if(D6.add(`image-bitmap:${J}`,K),Q)Q(K);return Z.manager.itemEnd(J),K}).catch(function(K){if(W)W(K);hQ.set(X,K),D6.remove(`image-bitmap:${J}`),Z.manager.itemError(J),Z.manager.itemEnd(J)});D6.add(`image-bitmap:${J}`,X),Z.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class JW extends C8{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J}}var QW="\\[\\]\\.:\\/",zX=new RegExp("["+QW+"]","g"),$W="[^"+QW+"]",CX="[^"+QW.replace("\\.","")+"]",wX=/((?:WC+[\/:])*)/.source.replace("WC",$W),_X=/(WCOD+)?/.source.replace("WCOD",CX),IX=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$W),PX=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$W),TX=new RegExp("^"+wX+_X+IX+PX+"$"),AX=["material","materials","bones","map"];class T5{constructor(J,Q,$){let W=$||Q8.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,Z=$.length;W!==Z;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class Q8{constructor(J,Q,$){this.path=Q,this.parsedPath=$||Q8.parseTrackName(Q),this.node=Q8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new Q8(J,Q,$);else return new Q8.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(zX,"")}static parseTrackName(J){let Q=TX.exec(J);if(Q===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let Z=$.nodeName.substring(W+1);if(AX.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let H=0;H<Z.length;H++){let Y=Z[H];if(Y.name===Q||Y.uuid===Q)return Y;let X=$(Y.children);if(X)return X}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,Z=Q.propertyIndex;if(!J)J=Q8.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let K=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===K){K=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(K!==void 0){if(J[K]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[K]}}let H=J[W];if(H===void 0){let K=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+K+"."+W+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(Z!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}X=this.BindingType.ArrayElement,this.resolvedProperty=H,this.propertyIndex=Z}else if(H.fromArray!==void 0&&H.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=H;else if(Array.isArray(H))X=this.BindingType.EntireArray,this.resolvedProperty=H;else this.propertyName=W;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Q8.Composite=T5;Q8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Q8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Q8.prototype.GetterByBindingType=[Q8.prototype._getValue_direct,Q8.prototype._getValue_array,Q8.prototype._getValue_arrayElement,Q8.prototype._getValue_toArray];Q8.prototype.SetterByBindingTypeAndVersioning=[[Q8.prototype._setValue_direct,Q8.prototype._setValue_direct_setNeedsUpdate,Q8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Q8.prototype._setValue_array,Q8.prototype._setValue_array_setNeedsUpdate,Q8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Q8.prototype._setValue_arrayElement,Q8.prototype._setValue_arrayElement_setNeedsUpdate,Q8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Q8.prototype._setValue_fromArray,Q8.prototype._setValue_fromArray_setNeedsUpdate,Q8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zq=new Float32Array(1);function WW(J,Q,$,W){let Z=SX(W);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function SX(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function e5(){let J=null,Q=!1,$=null,W=null;function Z(H,Y){$(H,Y),W=J.requestAnimationFrame(Z)}return{start:function(){if(Q===!0)return;if($===null)return;W=J.requestAnimationFrame(Z),Q=!0},stop:function(){J.cancelAnimationFrame(W),Q=!1},setAnimationLoop:function(H){$=H},setContext:function(H){J=H}}}function jX(J){let Q=new WeakMap;function $(X,K){let{array:U,usage:G}=X,E=U.byteLength,q=J.createBuffer();J.bindBuffer(K,q),J.bufferData(K,U,G),X.onUploadCallback();let F;if(U instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)F=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(X.isFloat16BufferAttribute)F=J.HALF_FLOAT;else F=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)F=J.SHORT;else if(U instanceof Uint32Array)F=J.UNSIGNED_INT;else if(U instanceof Int32Array)F=J.INT;else if(U instanceof Int8Array)F=J.BYTE;else if(U instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:q,type:F,bytesPerElement:U.BYTES_PER_ELEMENT,version:X.version,size:E}}function W(X,K,U){let{array:G,updateRanges:E}=K;if(J.bindBuffer(U,X),E.length===0)J.bufferSubData(U,0,G);else{E.sort((F,R)=>F.start-R.start);let q=0;for(let F=1;F<E.length;F++){let R=E[q],k=E[F];if(k.start<=R.start+R.count+1)R.count=Math.max(R.count,k.start+k.count-R.start);else++q,E[q]=k}E.length=q+1;for(let F=0,R=E.length;F<R;F++){let k=E[F];J.bufferSubData(U,k.start*G.BYTES_PER_ELEMENT,G,k.start,k.count)}K.clearUpdateRanges()}K.onUploadCallback()}function Z(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function H(X){if(X.isInterleavedBufferAttribute)X=X.data;let K=Q.get(X);if(K)J.deleteBuffer(K.buffer),Q.delete(X)}function Y(X,K){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let G=Q.get(X);if(!G||G.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let U=Q.get(X);if(U===void 0)Q.set(X,$(X,K));else if(U.version<X.version){if(U.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(U.buffer,X,K),U.version=X.version}}return{get:Z,remove:H,update:Y}}var vX=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yX=`#ifdef USE_ALPHAHASH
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
#endif`,fX=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hX=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xX=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bX=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gX=`#ifdef USE_AOMAP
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
#endif`,pX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lX=`#ifdef USE_BATCHING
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
#endif`,dX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nX=`#ifdef USE_IRIDESCENCE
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
#endif`,sX=`#ifdef USE_BUMPMAP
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
#endif`,oX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,aX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tX=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eX=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,JK=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,QK=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$K=`#define PI 3.141592653589793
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
} // validated`,WK=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ZK=`vec3 transformedNormal = objectNormal;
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
#endif`,HK=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YK=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,XK=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,KK=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,UK="gl_FragColor = linearToOutputTexel( gl_FragColor );",GK=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,EK=`#ifdef USE_ENVMAP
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
#endif`,qK=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,NK=`#ifdef USE_ENVMAP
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
#endif`,OK=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FK=`#ifdef USE_ENVMAP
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
#endif`,RK=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,MK=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kK=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DK=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LK=`#ifdef USE_GRADIENTMAP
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
}`,VK=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,BK=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CK=`uniform bool receiveShadow;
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
#endif`,wK=`#ifdef USE_ENVMAP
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
#endif`,_K=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,IK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PK=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TK=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AK=`PhysicalMaterial material;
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
#endif`,SK=`struct PhysicalMaterial {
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
}`,jK=`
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
#endif`,vK=`#if defined( RE_IndirectDiffuse )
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
#endif`,yK=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fK=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hK=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xK=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bK=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gK=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pK=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lK=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dK=`#if defined( USE_POINTS_UV )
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
#endif`,mK=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uK=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cK=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nK=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sK=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oK=`#ifdef USE_MORPHTARGETS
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
#endif`,iK=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aK=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rK=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tK=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eK=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,QU=`#ifdef USE_NORMALMAP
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
#endif`,$U=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,HU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XU=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,UU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,MU=`float getShadowMask() {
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
}`,kU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DU=`#ifdef USE_SKINNING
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
#endif`,LU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VU=`#ifdef USE_SKINNING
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
#endif`,BU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_U=`#ifdef USE_TRANSMISSION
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
#endif`,IU=`#ifdef USE_TRANSMISSION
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
#endif`,PU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vU=`uniform sampler2D t2D;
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
}`,yU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fU=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bU=`#include <common>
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
}`,gU=`#if DEPTH_PACKING == 3200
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
}`,pU=`#define DISTANCE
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
}`,lU=`#define DISTANCE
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
}`,dU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uU=`uniform float scale;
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
}`,cU=`uniform vec3 diffuse;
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
}`,nU=`#include <common>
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
}`,sU=`uniform vec3 diffuse;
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
}`,oU=`#define LAMBERT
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
}`,iU=`#define LAMBERT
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
}`,aU=`#define MATCAP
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
}`,rU=`#define MATCAP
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
}`,tU=`#define NORMAL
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
}`,eU=`#define NORMAL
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
}`,JG=`#define PHONG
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
}`,QG=`#define PHONG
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
}`,$G=`#define STANDARD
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
}`,WG=`#define STANDARD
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
}`,ZG=`#define TOON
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
}`,HG=`#define TOON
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
}`,YG=`uniform float size;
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
}`,XG=`uniform vec3 diffuse;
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
}`,KG=`#include <common>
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
}`,UG=`uniform vec3 color;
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
}`,GG=`uniform float rotation;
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
}`,EG=`uniform vec3 diffuse;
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
}`,u0={alphahash_fragment:vX,alphahash_pars_fragment:yX,alphamap_fragment:fX,alphamap_pars_fragment:hX,alphatest_fragment:xX,alphatest_pars_fragment:bX,aomap_fragment:gX,aomap_pars_fragment:pX,batching_pars_vertex:lX,batching_vertex:dX,begin_vertex:mX,beginnormal_vertex:uX,bsdfs:cX,iridescence_fragment:nX,bumpmap_pars_fragment:sX,clipping_planes_fragment:oX,clipping_planes_pars_fragment:iX,clipping_planes_pars_vertex:aX,clipping_planes_vertex:rX,color_fragment:tX,color_pars_fragment:eX,color_pars_vertex:JK,color_vertex:QK,common:$K,cube_uv_reflection_fragment:WK,defaultnormal_vertex:ZK,displacementmap_pars_vertex:HK,displacementmap_vertex:YK,emissivemap_fragment:XK,emissivemap_pars_fragment:KK,colorspace_fragment:UK,colorspace_pars_fragment:GK,envmap_fragment:EK,envmap_common_pars_fragment:qK,envmap_pars_fragment:NK,envmap_pars_vertex:OK,envmap_physical_pars_fragment:wK,envmap_vertex:FK,fog_vertex:RK,fog_pars_vertex:MK,fog_fragment:kK,fog_pars_fragment:DK,gradientmap_pars_fragment:LK,lightmap_pars_fragment:VK,lights_lambert_fragment:BK,lights_lambert_pars_fragment:zK,lights_pars_begin:CK,lights_toon_fragment:_K,lights_toon_pars_fragment:IK,lights_phong_fragment:PK,lights_phong_pars_fragment:TK,lights_physical_fragment:AK,lights_physical_pars_fragment:SK,lights_fragment_begin:jK,lights_fragment_maps:vK,lights_fragment_end:yK,logdepthbuf_fragment:fK,logdepthbuf_pars_fragment:hK,logdepthbuf_pars_vertex:xK,logdepthbuf_vertex:bK,map_fragment:gK,map_pars_fragment:pK,map_particle_fragment:lK,map_particle_pars_fragment:dK,metalnessmap_fragment:mK,metalnessmap_pars_fragment:uK,morphinstance_vertex:cK,morphcolor_vertex:nK,morphnormal_vertex:sK,morphtarget_pars_vertex:oK,morphtarget_vertex:iK,normal_fragment_begin:aK,normal_fragment_maps:rK,normal_pars_fragment:tK,normal_pars_vertex:eK,normal_vertex:JU,normalmap_pars_fragment:QU,clearcoat_normal_fragment_begin:$U,clearcoat_normal_fragment_maps:WU,clearcoat_pars_fragment:ZU,iridescence_pars_fragment:HU,opaque_fragment:YU,packing:XU,premultiplied_alpha_fragment:KU,project_vertex:UU,dithering_fragment:GU,dithering_pars_fragment:EU,roughnessmap_fragment:qU,roughnessmap_pars_fragment:NU,shadowmap_pars_fragment:OU,shadowmap_pars_vertex:FU,shadowmap_vertex:RU,shadowmask_pars_fragment:MU,skinbase_vertex:kU,skinning_pars_vertex:DU,skinning_vertex:LU,skinnormal_vertex:VU,specularmap_fragment:BU,specularmap_pars_fragment:zU,tonemapping_fragment:CU,tonemapping_pars_fragment:wU,transmission_fragment:_U,transmission_pars_fragment:IU,uv_pars_fragment:PU,uv_pars_vertex:TU,uv_vertex:AU,worldpos_vertex:SU,background_vert:jU,background_frag:vU,backgroundCube_vert:yU,backgroundCube_frag:fU,cube_vert:hU,cube_frag:xU,depth_vert:bU,depth_frag:gU,distanceRGBA_vert:pU,distanceRGBA_frag:lU,equirect_vert:dU,equirect_frag:mU,linedashed_vert:uU,linedashed_frag:cU,meshbasic_vert:nU,meshbasic_frag:sU,meshlambert_vert:oU,meshlambert_frag:iU,meshmatcap_vert:aU,meshmatcap_frag:rU,meshnormal_vert:tU,meshnormal_frag:eU,meshphong_vert:JG,meshphong_frag:QG,meshphysical_vert:$G,meshphysical_frag:WG,meshtoon_vert:ZG,meshtoon_frag:HG,points_vert:YG,points_frag:XG,shadow_vert:KG,shadow_frag:UG,sprite_vert:GG,sprite_frag:EG},E0={common:{diffuse:{value:new T0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new m0}},envmap:{envMap:{value:null},envMapRotation:{value:new m0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new m0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new m0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new m0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new m0},normalScale:{value:new F0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new m0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new m0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new m0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new m0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new T0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new T0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0},uvTransform:{value:new m0}},sprite:{diffuse:{value:new T0(16777215)},opacity:{value:1},center:{value:new F0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new m0},alphaMap:{value:null},alphaMapTransform:{value:new m0},alphaTest:{value:0}}},w6={basic:{uniforms:j8([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.fog]),vertexShader:u0.meshbasic_vert,fragmentShader:u0.meshbasic_frag},lambert:{uniforms:j8([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,E0.lights,{emissive:{value:new T0(0)}}]),vertexShader:u0.meshlambert_vert,fragmentShader:u0.meshlambert_frag},phong:{uniforms:j8([E0.common,E0.specularmap,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,E0.lights,{emissive:{value:new T0(0)},specular:{value:new T0(1118481)},shininess:{value:30}}]),vertexShader:u0.meshphong_vert,fragmentShader:u0.meshphong_frag},standard:{uniforms:j8([E0.common,E0.envmap,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.roughnessmap,E0.metalnessmap,E0.fog,E0.lights,{emissive:{value:new T0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:u0.meshphysical_vert,fragmentShader:u0.meshphysical_frag},toon:{uniforms:j8([E0.common,E0.aomap,E0.lightmap,E0.emissivemap,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.gradientmap,E0.fog,E0.lights,{emissive:{value:new T0(0)}}]),vertexShader:u0.meshtoon_vert,fragmentShader:u0.meshtoon_frag},matcap:{uniforms:j8([E0.common,E0.bumpmap,E0.normalmap,E0.displacementmap,E0.fog,{matcap:{value:null}}]),vertexShader:u0.meshmatcap_vert,fragmentShader:u0.meshmatcap_frag},points:{uniforms:j8([E0.points,E0.fog]),vertexShader:u0.points_vert,fragmentShader:u0.points_frag},dashed:{uniforms:j8([E0.common,E0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:u0.linedashed_vert,fragmentShader:u0.linedashed_frag},depth:{uniforms:j8([E0.common,E0.displacementmap]),vertexShader:u0.depth_vert,fragmentShader:u0.depth_frag},normal:{uniforms:j8([E0.common,E0.bumpmap,E0.normalmap,E0.displacementmap,{opacity:{value:1}}]),vertexShader:u0.meshnormal_vert,fragmentShader:u0.meshnormal_frag},sprite:{uniforms:j8([E0.sprite,E0.fog]),vertexShader:u0.sprite_vert,fragmentShader:u0.sprite_frag},background:{uniforms:{uvTransform:{value:new m0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:u0.background_vert,fragmentShader:u0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new m0}},vertexShader:u0.backgroundCube_vert,fragmentShader:u0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:u0.cube_vert,fragmentShader:u0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:u0.equirect_vert,fragmentShader:u0.equirect_frag},distanceRGBA:{uniforms:j8([E0.common,E0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:u0.distanceRGBA_vert,fragmentShader:u0.distanceRGBA_frag},shadow:{uniforms:j8([E0.lights,E0.fog,{color:{value:new T0(0)},opacity:{value:1}}]),vertexShader:u0.shadow_vert,fragmentShader:u0.shadow_frag}};w6.physical={uniforms:j8([w6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new m0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new m0},clearcoatNormalScale:{value:new F0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new m0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new m0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new m0},sheen:{value:0},sheenColor:{value:new T0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new m0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new m0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new m0},transmissionSamplerSize:{value:new F0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new m0},attenuationDistance:{value:0},attenuationColor:{value:new T0(0)},specularColor:{value:new T0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new m0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new m0},anisotropyVector:{value:new F0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new m0}}]),vertexShader:u0.meshphysical_vert,fragmentShader:u0.meshphysical_frag};var bJ={r:0,b:0,g:0},A7=new G6,qG=new d0;function NG(J,Q,$,W,Z,H,Y){let X=new T0(0),K=H===!0?0:1,U,G,E=null,q=0,F=null;function R(D){let C=D.isScene===!0?D.background:null;if(C&&C.isTexture)C=(D.backgroundBlurriness>0?$:Q).get(C);return C}function k(D){let C=!1,I=R(D);if(I===null)N(X,K);else if(I&&I.isColor)N(I,1),C=!0;let _=J.xr.getEnvironmentBlendMode();if(_==="additive")W.buffers.color.setClear(0,0,0,1,Y);else if(_==="alpha-blend")W.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||C)W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function O(D,C){let I=R(C);if(I&&(I.isCubeTexture||I.mapping===e9)){if(G===void 0)G=new q8(new H7(1,1,1),new l8({name:"BackgroundCubeMaterial",uniforms:_7(w6.backgroundCube.uniforms),vertexShader:w6.backgroundCube.vertexShader,fragmentShader:w6.backgroundCube.fragmentShader,side:x8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(_,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(G);if(A7.copy(C.backgroundRotation),A7.x*=-1,A7.y*=-1,A7.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1)A7.y*=-1,A7.z*=-1;if(G.material.uniforms.envMap.value=I,G.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,G.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(qG.makeRotationFromEuler(A7)),G.material.toneMapped=i0.getTransfer(I.colorSpace)!==U8,E!==I||q!==I.version||F!==J.toneMapping)G.material.needsUpdate=!0,E=I,q=I.version,F=J.toneMapping;G.layers.enableAll(),D.unshift(G,G.geometry,G.material,0,0,null)}else if(I&&I.isTexture){if(U===void 0)U=new q8(new m6(2,2),new l8({name:"BackgroundMaterial",uniforms:_7(w6.background.uniforms),vertexShader:w6.background.vertexShader,fragmentShader:w6.background.fragmentShader,side:Q7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(U);if(U.material.uniforms.t2D.value=I,U.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,U.material.toneMapped=i0.getTransfer(I.colorSpace)!==U8,I.matrixAutoUpdate===!0)I.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(I.matrix),E!==I||q!==I.version||F!==J.toneMapping)U.material.needsUpdate=!0,E=I,q=I.version,F=J.toneMapping;U.layers.enableAll(),D.unshift(U,U.geometry,U.material,0,0,null)}}function N(D,C){D.getRGB(bJ,f$(J)),W.buffers.color.setClear(bJ.r,bJ.g,bJ.b,C,Y)}function B(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0}return{getClearColor:function(){return X},setClearColor:function(D,C=1){X.set(D),K=C,N(X,K)},getClearAlpha:function(){return K},setClearAlpha:function(D){K=D,N(X,K)},render:k,addToRenderList:O,dispose:B}}function OG(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},Z=q(null),H=Z,Y=!1;function X(z,S,p,n,m){let f=!1,v=E(n,p,S);if(H!==v)H=v,U(H.object);if(f=F(z,n,p,m),f)R(z,n,p,m);if(m!==null)Q.update(m,J.ELEMENT_ARRAY_BUFFER);if(f||Y){if(Y=!1,C(z,S,p,n),m!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(m).buffer)}}function K(){return J.createVertexArray()}function U(z){return J.bindVertexArray(z)}function G(z){return J.deleteVertexArray(z)}function E(z,S,p){let n=p.wireframe===!0,m=W[z.id];if(m===void 0)m={},W[z.id]=m;let f=m[S.id];if(f===void 0)f={},m[S.id]=f;let v=f[n];if(v===void 0)v=q(K()),f[n]=v;return v}function q(z){let S=[],p=[],n=[];for(let m=0;m<$;m++)S[m]=0,p[m]=0,n[m]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:p,attributeDivisors:n,object:z,attributes:{},index:null}}function F(z,S,p,n){let m=H.attributes,f=S.attributes,v=0,u=p.getAttributes();for(let b in u)if(u[b].location>=0){let t=m[b],R0=f[b];if(R0===void 0){if(b==="instanceMatrix"&&z.instanceMatrix)R0=z.instanceMatrix;if(b==="instanceColor"&&z.instanceColor)R0=z.instanceColor}if(t===void 0)return!0;if(t.attribute!==R0)return!0;if(R0&&t.data!==R0.data)return!0;v++}if(H.attributesNum!==v)return!0;if(H.index!==n)return!0;return!1}function R(z,S,p,n){let m={},f=S.attributes,v=0,u=p.getAttributes();for(let b in u)if(u[b].location>=0){let t=f[b];if(t===void 0){if(b==="instanceMatrix"&&z.instanceMatrix)t=z.instanceMatrix;if(b==="instanceColor"&&z.instanceColor)t=z.instanceColor}let R0={};if(R0.attribute=t,t&&t.data)R0.data=t.data;m[b]=R0,v++}H.attributes=m,H.attributesNum=v,H.index=n}function k(){let z=H.newAttributes;for(let S=0,p=z.length;S<p;S++)z[S]=0}function O(z){N(z,0)}function N(z,S){let{newAttributes:p,enabledAttributes:n,attributeDivisors:m}=H;if(p[z]=1,n[z]===0)J.enableVertexAttribArray(z),n[z]=1;if(m[z]!==S)J.vertexAttribDivisor(z,S),m[z]=S}function B(){let{newAttributes:z,enabledAttributes:S}=H;for(let p=0,n=S.length;p<n;p++)if(S[p]!==z[p])J.disableVertexAttribArray(p),S[p]=0}function D(z,S,p,n,m,f,v){if(v===!0)J.vertexAttribIPointer(z,S,p,m,f);else J.vertexAttribPointer(z,S,p,n,m,f)}function C(z,S,p,n){k();let m=n.attributes,f=p.getAttributes(),v=S.defaultAttributeValues;for(let u in f){let b=f[u];if(b.location>=0){let Q0=m[u];if(Q0===void 0){if(u==="instanceMatrix"&&z.instanceMatrix)Q0=z.instanceMatrix;if(u==="instanceColor"&&z.instanceColor)Q0=z.instanceColor}if(Q0!==void 0){let{normalized:t,itemSize:R0}=Q0,z0=Q.get(Q0);if(z0===void 0)continue;let{buffer:s0,type:g0,bytesPerElement:s}=z0,X0=g0===J.INT||g0===J.UNSIGNED_INT||Q0.gpuType===dQ;if(Q0.isInterleavedBufferAttribute){let K0=Q0.data,w0=K0.stride,x0=Q0.offset;if(K0.isInstancedInterleavedBuffer){for(let I0=0;I0<b.locationSize;I0++)N(b.location+I0,K0.meshPerAttribute);if(z.isInstancedMesh!==!0&&n._maxInstanceCount===void 0)n._maxInstanceCount=K0.meshPerAttribute*K0.count}else for(let I0=0;I0<b.locationSize;I0++)O(b.location+I0);J.bindBuffer(J.ARRAY_BUFFER,s0);for(let I0=0;I0<b.locationSize;I0++)D(b.location+I0,R0/b.locationSize,g0,t,w0*s,(x0+R0/b.locationSize*I0)*s,X0)}else{if(Q0.isInstancedBufferAttribute){for(let K0=0;K0<b.locationSize;K0++)N(b.location+K0,Q0.meshPerAttribute);if(z.isInstancedMesh!==!0&&n._maxInstanceCount===void 0)n._maxInstanceCount=Q0.meshPerAttribute*Q0.count}else for(let K0=0;K0<b.locationSize;K0++)O(b.location+K0);J.bindBuffer(J.ARRAY_BUFFER,s0);for(let K0=0;K0<b.locationSize;K0++)D(b.location+K0,R0/b.locationSize,g0,t,R0*s,R0/b.locationSize*K0*s,X0)}}else if(v!==void 0){let t=v[u];if(t!==void 0)switch(t.length){case 2:J.vertexAttrib2fv(b.location,t);break;case 3:J.vertexAttrib3fv(b.location,t);break;case 4:J.vertexAttrib4fv(b.location,t);break;default:J.vertexAttrib1fv(b.location,t)}}}}B()}function I(){y();for(let z in W){let S=W[z];for(let p in S){let n=S[p];for(let m in n)G(n[m].object),delete n[m];delete S[p]}delete W[z]}}function _(z){if(W[z.id]===void 0)return;let S=W[z.id];for(let p in S){let n=S[p];for(let m in n)G(n[m].object),delete n[m];delete S[p]}delete W[z.id]}function P(z){for(let S in W){let p=W[S];if(p[z.id]===void 0)continue;let n=p[z.id];for(let m in n)G(n[m].object),delete n[m];delete p[z.id]}}function y(){if(L(),Y=!0,H===Z)return;H=Z,U(H.object)}function L(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:X,reset:y,resetDefaultState:L,dispose:I,releaseStatesOfGeometry:_,releaseStatesOfProgram:P,initAttributes:k,enableAttribute:O,disableUnusedAttributes:B}}function FG(J,Q,$){let W;function Z(U){W=U}function H(U,G){J.drawArrays(W,U,G),$.update(G,W,1)}function Y(U,G,E){if(E===0)return;J.drawArraysInstanced(W,U,G,E),$.update(G,W,E)}function X(U,G,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,U,0,G,0,E);let F=0;for(let R=0;R<E;R++)F+=G[R];$.update(F,W,1)}function K(U,G,E,q){if(E===0)return;let F=Q.get("WEBGL_multi_draw");if(F===null)for(let R=0;R<U.length;R++)Y(U[R],G[R],q[R]);else{F.multiDrawArraysInstancedWEBGL(W,U,0,G,0,q,0,E);let R=0;for(let k=0;k<E;k++)R+=G[k]*q[k];$.update(R,W,1)}}this.setMode=Z,this.render=H,this.renderInstances=Y,this.renderMultiDraw=X,this.renderMultiDrawInstances=K}function RG(J,Q,$,W){let Z;function H(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let P=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function Y(P){if(P!==z6&&W.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(P){let y=P===C7&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(P!==B6&&W.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==W7&&!y)return!1;return!0}function K(P){if(P==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",G=K(U);if(G!==U)console.warn("THREE.WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let E=$.logarithmicDepthBuffer===!0,q=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),k=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),N=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),D=J.getParameter(J.MAX_VARYING_VECTORS),C=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),I=R>0,_=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:H,getMaxPrecision:K,textureFormatReadable:Y,textureTypeReadable:X,precision:U,logarithmicDepthBuffer:E,reversedDepthBuffer:q,maxTextures:F,maxVertexTextures:R,maxTextureSize:k,maxCubemapSize:O,maxAttributes:N,maxVertexUniforms:B,maxVaryings:D,maxFragmentUniforms:C,vertexTextures:I,maxSamples:_}}function MG(J){let Q=this,$=null,W=0,Z=!1,H=!1,Y=new f6,X=new m0,K={value:null,needsUpdate:!1};this.uniform=K,this.numPlanes=0,this.numIntersection=0,this.init=function(E,q){let F=E.length!==0||q||W!==0||Z;return Z=q,W=E.length,F},this.beginShadows=function(){H=!0,G(null)},this.endShadows=function(){H=!1},this.setGlobalState=function(E,q){$=G(E,q,0)},this.setState=function(E,q,F){let{clippingPlanes:R,clipIntersection:k,clipShadows:O}=E,N=J.get(E);if(!Z||R===null||R.length===0||H&&!O)if(H)G(null);else U();else{let B=H?0:W,D=B*4,C=N.clippingState||null;K.value=C,C=G(R,q,D,F);for(let I=0;I!==D;++I)C[I]=$[I];N.clippingState=C,this.numIntersection=k?this.numPlanes:0,this.numPlanes+=B}};function U(){if(K.value!==$)K.value=$,K.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function G(E,q,F,R){let k=E!==null?E.length:0,O=null;if(k!==0){if(O=K.value,R!==!0||O===null){let N=F+k*4,B=q.matrixWorldInverse;if(X.getNormalMatrix(B),O===null||O.length<N)O=new Float32Array(N);for(let D=0,C=F;D!==k;++D,C+=4)Y.copy(E[D]).applyMatrix4(B,X),Y.normal.toArray(O,C),O[C+3]=Y.constant}K.value=O,K.needsUpdate=!0}return Q.numPlanes=k,Q.numIntersection=0,O}}function kG(J){let Q=new WeakMap;function $(Y,X){if(X===G9)Y.mapping=U9;else if(X===XJ)Y.mapping=B7;return Y}function W(Y){if(Y&&Y.isTexture){let X=Y.mapping;if(X===G9||X===XJ)if(Q.has(Y)){let K=Q.get(Y).texture;return $(K,Y.mapping)}else{let K=Y.image;if(K&&K.height>0){let U=new x$(K.height);return U.fromEquirectangularTexture(J,Y),Q.set(Y,U),Y.addEventListener("dispose",Z),$(U.texture,Y.mapping)}else return null}}return Y}function Z(Y){let X=Y.target;X.removeEventListener("dispose",Z);let K=Q.get(X);if(K!==void 0)Q.delete(X),K.dispose()}function H(){Q=new WeakMap}return{get:W,dispose:H}}var w9=4,A5=[0.125,0.215,0.35,0.446,0.526,0.582],v7=20,ZW=new G7,S5=new T0,HW=null,YW=0,XW=0,KW=!1,j7=(1+Math.sqrt(5))/2,C9=1/j7,j5=[new A(-j7,C9,0),new A(j7,C9,0),new A(-C9,0,j7),new A(C9,0,j7),new A(0,j7,-C9),new A(0,j7,C9),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],DG=new A;class GW{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,W=100,Z={}){let{size:H=256,position:Y=DG}=Z;HW=this._renderer.getRenderTarget(),YW=this._renderer.getActiveCubeFace(),XW=this._renderer.getActiveMipmapLevel(),KW=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(H);let X=this._allocateTargets();if(X.depthBuffer=!0,this._sceneToCubeUV(J,$,W,X,Y),Q>0)this._blur(X,0,0,Q);return this._applyPMREM(X),this._cleanup(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=f5(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=y5(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(HW,YW,XW),this._renderer.xr.enabled=KW,J.scissorTest=!1,gJ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===U9||J.mapping===B7)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);HW=this._renderer.getRenderTarget(),YW=this._renderer.getActiveCubeFace(),XW=this._renderer.getActiveMipmapLevel(),KW=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:E6,minFilter:E6,generateMipmaps:!1,type:C7,format:z6,colorSpace:g8,depthBuffer:!1},W=v5(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=v5(J,Q,$);let{_lodMax:Z}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LG(Z)),this._blurMaterial=VG(Z,J,Q)}return W}_compileMaterial(J){let Q=new q8(this._lodPlanes[0],J);this._renderer.compile(Q,ZW)}_sceneToCubeUV(J,Q,$,W,Z){let X=new C8(90,1,Q,$),K=[1,-1,1,1,1,1],U=[1,1,1,-1,-1,-1],G=this._renderer,E=G.autoClear,q=G.toneMapping;if(G.getClearColor(S5),G.toneMapping=g6,G.autoClear=!1,G.state.buffers.depth.getReversed())G.setRenderTarget(W),G.clearDepth(),G.setRenderTarget(null);let R=new p8({name:"PMREM.Background",side:x8,depthWrite:!1,depthTest:!1}),k=new q8(new H7,R),O=!1,N=J.background;if(N){if(N.isColor)R.color.copy(N),J.background=null,O=!0}else R.color.copy(S5),O=!0;for(let B=0;B<6;B++){let D=B%3;if(D===0)X.up.set(0,K[B],0),X.position.set(Z.x,Z.y,Z.z),X.lookAt(Z.x+U[B],Z.y,Z.z);else if(D===1)X.up.set(0,0,K[B]),X.position.set(Z.x,Z.y,Z.z),X.lookAt(Z.x,Z.y+U[B],Z.z);else X.up.set(0,K[B],0),X.position.set(Z.x,Z.y,Z.z),X.lookAt(Z.x,Z.y,Z.z+U[B]);let C=this._cubeSize;if(gJ(W,D*C,B>2?C:0,C,C),G.setRenderTarget(W),O)G.render(k,X);G.render(J,X)}k.geometry.dispose(),k.material.dispose(),G.toneMapping=q,G.autoClear=E,J.background=N}_textureToCubeUV(J,Q){let $=this._renderer,W=J.mapping===U9||J.mapping===B7;if(W){if(this._cubemapMaterial===null)this._cubemapMaterial=f5();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=y5();let Z=W?this._cubemapMaterial:this._equirectMaterial,H=new q8(this._lodPlanes[0],Z),Y=Z.uniforms;Y.envMap.value=J;let X=this._cubeSize;gJ(Q,0,0,3*X,2*X),$.setRenderTarget(Q),$.render(H,ZW)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let W=this._lodPlanes.length;for(let Z=1;Z<W;Z++){let H=Math.sqrt(this._sigmas[Z]*this._sigmas[Z]-this._sigmas[Z-1]*this._sigmas[Z-1]),Y=j5[(W-Z-1)%j5.length];this._blur(J,Z-1,Z,H,Y)}Q.autoClear=$}_blur(J,Q,$,W,Z){let H=this._pingPongRenderTarget;this._halfBlur(J,H,Q,$,W,"latitudinal",Z),this._halfBlur(H,J,$,$,W,"longitudinal",Z)}_halfBlur(J,Q,$,W,Z,H,Y){let X=this._renderer,K=this._blurMaterial;if(H!=="latitudinal"&&H!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let U=3,G=new q8(this._lodPlanes[W],K),E=K.uniforms,q=this._sizeLods[$]-1,F=isFinite(Z)?Math.PI/(2*q):2*Math.PI/(2*v7-1),R=Z/F,k=isFinite(Z)?1+Math.floor(U*R):v7;if(k>v7)console.warn(`sigmaRadians, ${Z}, is too large and will clip, as it requested ${k} samples when the maximum is set to ${v7}`);let O=[],N=0;for(let _=0;_<v7;++_){let P=_/R,y=Math.exp(-P*P/2);if(O.push(y),_===0)N+=y;else if(_<k)N+=2*y}for(let _=0;_<O.length;_++)O[_]=O[_]/N;if(E.envMap.value=J.texture,E.samples.value=k,E.weights.value=O,E.latitudinal.value=H==="latitudinal",Y)E.poleAxis.value=Y;let{_lodMax:B}=this;E.dTheta.value=F,E.mipInt.value=B-$;let D=this._sizeLods[W],C=3*D*(W>B-w9?W-B+w9:0),I=4*(this._cubeSize-D);gJ(Q,C,I,3*D,2*D),X.setRenderTarget(Q),X.render(G,ZW)}}function LG(J){let Q=[],$=[],W=[],Z=J,H=J-w9+1+A5.length;for(let Y=0;Y<H;Y++){let X=Math.pow(2,Z);$.push(X);let K=1/X;if(Y>J-w9)K=A5[Y-J+w9-1];else if(Y===0)K=0;W.push(K);let U=1/(X-2),G=-U,E=1+U,q=[G,G,E,G,E,E,G,G,E,E,G,E],F=6,R=6,k=3,O=2,N=1,B=new Float32Array(k*R*F),D=new Float32Array(O*R*F),C=new Float32Array(N*R*F);for(let _=0;_<F;_++){let P=_%3*2/3-1,y=_>2?0:-1,L=[P,y,0,P+0.6666666666666666,y,0,P+0.6666666666666666,y+1,0,P,y,0,P+0.6666666666666666,y+1,0,P,y+1,0];B.set(L,k*R*_),D.set(q,O*R*_);let z=[_,_,_,_,_,_];C.set(z,N*R*_)}let I=new M8;if(I.setAttribute("position",new R8(B,k)),I.setAttribute("uv",new R8(D,O)),I.setAttribute("faceIndex",new R8(C,N)),Q.push(I),Z>w9)Z--}return{lodPlanes:Q,sizeLods:$,sigmas:W}}function v5(J,Q,$){let W=new O6(J,Q,$);return W.texture.mapping=e9,W.texture.name="PMREM.cubeUv",W.scissorTest=!0,W}function gJ(J,Q,$,W,Z){J.viewport.set(Q,$,W,Z),J.scissor.set(Q,$,W,Z)}function VG(J,Q,$){let W=new Float32Array(v7),Z=new A(0,1,0);return new l8({name:"SphericalGaussianBlur",defines:{n:v7,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:W},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:Z}},vertexShader:qW(),fragmentShader:`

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
		`,blending:$7,depthTest:!1,depthWrite:!1})}function y5(){return new l8({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qW(),fragmentShader:`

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
		`,blending:$7,depthTest:!1,depthWrite:!1})}function f5(){return new l8({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qW(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$7,depthTest:!1,depthWrite:!1})}function qW(){return`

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
	`}function BG(J){let Q=new WeakMap,$=null;function W(X){if(X&&X.isTexture){let K=X.mapping,U=K===G9||K===XJ,G=K===U9||K===B7;if(U||G){let E=Q.get(X),q=E!==void 0?E.texture.pmremVersion:0;if(X.isRenderTargetTexture&&X.pmremVersion!==q){if($===null)$=new GW(J);return E=U?$.fromEquirectangular(X,E):$.fromCubemap(X,E),E.texture.pmremVersion=X.pmremVersion,Q.set(X,E),E.texture}else if(E!==void 0)return E.texture;else{let F=X.image;if(U&&F&&F.height>0||G&&F&&Z(F)){if($===null)$=new GW(J);return E=U?$.fromEquirectangular(X):$.fromCubemap(X),E.texture.pmremVersion=X.pmremVersion,Q.set(X,E),X.addEventListener("dispose",H),E.texture}else return null}}}return X}function Z(X){let K=0,U=6;for(let G=0;G<U;G++)if(X[G]!==void 0)K++;return K===U}function H(X){let K=X.target;K.removeEventListener("dispose",H);let U=Q.get(K);if(U!==void 0)Q.delete(K),U.dispose()}function Y(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:W,dispose:Y}}function zG(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let Z;switch(W){case"WEBGL_depth_texture":Z=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":Z=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":Z=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":Z=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:Z=J.getExtension(W)}return Q[W]=Z,Z}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let Z=$(W);if(Z===null)X9("THREE.WebGLRenderer: "+W+" extension not supported.");return Z}}}function CG(J,Q,$,W){let Z={},H=new WeakMap;function Y(E){let q=E.target;if(q.index!==null)Q.remove(q.index);for(let R in q.attributes)Q.remove(q.attributes[R]);q.removeEventListener("dispose",Y),delete Z[q.id];let F=H.get(q);if(F)Q.remove(F),H.delete(q);if(W.releaseStatesOfGeometry(q),q.isInstancedBufferGeometry===!0)delete q._maxInstanceCount;$.memory.geometries--}function X(E,q){if(Z[q.id]===!0)return q;return q.addEventListener("dispose",Y),Z[q.id]=!0,$.memory.geometries++,q}function K(E){let q=E.attributes;for(let F in q)Q.update(q[F],J.ARRAY_BUFFER)}function U(E){let q=[],F=E.index,R=E.attributes.position,k=0;if(F!==null){let B=F.array;k=F.version;for(let D=0,C=B.length;D<C;D+=3){let I=B[D+0],_=B[D+1],P=B[D+2];q.push(I,_,_,P,P,I)}}else if(R!==void 0){let B=R.array;k=R.version;for(let D=0,C=B.length/3-1;D<C;D+=3){let I=D+0,_=D+1,P=D+2;q.push(I,_,_,P,P,I)}}else return;let O=new((S$(q))?LJ:DJ)(q,1);O.version=k;let N=H.get(E);if(N)Q.remove(N);H.set(E,O)}function G(E){let q=H.get(E);if(q){let F=E.index;if(F!==null){if(q.version<F.version)U(E)}}else U(E);return H.get(E)}return{get:X,update:K,getWireframeAttribute:G}}function wG(J,Q,$){let W;function Z(q){W=q}let H,Y;function X(q){H=q.type,Y=q.bytesPerElement}function K(q,F){J.drawElements(W,F,H,q*Y),$.update(F,W,1)}function U(q,F,R){if(R===0)return;J.drawElementsInstanced(W,F,H,q*Y,R),$.update(F,W,R)}function G(q,F,R){if(R===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,F,0,H,q,0,R);let O=0;for(let N=0;N<R;N++)O+=F[N];$.update(O,W,1)}function E(q,F,R,k){if(R===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let N=0;N<q.length;N++)U(q[N]/Y,F[N],k[N]);else{O.multiDrawElementsInstancedWEBGL(W,F,0,H,q,0,k,0,R);let N=0;for(let B=0;B<R;B++)N+=F[B]*k[B];$.update(N,W,1)}}this.setMode=Z,this.setIndex=X,this.render=K,this.renderInstances=U,this.renderMultiDraw=G,this.renderMultiDrawInstances=E}function _G(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(H,Y,X){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=X*(H/3);break;case J.LINES:$.lines+=X*(H/2);break;case J.LINE_STRIP:$.lines+=X*(H-1);break;case J.LINE_LOOP:$.lines+=X*H;break;case J.POINTS:$.points+=X*H;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:W}}function IG(J,Q,$){let W=new WeakMap,Z=new r0;function H(Y,X,K){let U=Y.morphTargetInfluences,G=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,E=G!==void 0?G.length:0,q=W.get(X);if(q===void 0||q.count!==E){let L=function(){P.dispose(),W.delete(X),X.removeEventListener("dispose",L)};if(q!==void 0)q.texture.dispose();let F=X.morphAttributes.position!==void 0,R=X.morphAttributes.normal!==void 0,k=X.morphAttributes.color!==void 0,O=X.morphAttributes.position||[],N=X.morphAttributes.normal||[],B=X.morphAttributes.color||[],D=0;if(F===!0)D=1;if(R===!0)D=2;if(k===!0)D=3;let C=X.attributes.position.count*D,I=1;if(C>Q.maxTextureSize)I=Math.ceil(C/Q.maxTextureSize),C=Q.maxTextureSize;let _=new Float32Array(C*I*4*E),P=new MJ(_,C,I,E);P.type=W7,P.needsUpdate=!0;let y=D*4;for(let z=0;z<E;z++){let S=O[z],p=N[z],n=B[z],m=C*I*4*z;for(let f=0;f<S.count;f++){let v=f*y;if(F===!0)Z.fromBufferAttribute(S,f),_[m+v+0]=Z.x,_[m+v+1]=Z.y,_[m+v+2]=Z.z,_[m+v+3]=0;if(R===!0)Z.fromBufferAttribute(p,f),_[m+v+4]=Z.x,_[m+v+5]=Z.y,_[m+v+6]=Z.z,_[m+v+7]=0;if(k===!0)Z.fromBufferAttribute(n,f),_[m+v+8]=Z.x,_[m+v+9]=Z.y,_[m+v+10]=Z.z,_[m+v+11]=n.itemSize===4?Z.w:1}}q={count:E,texture:P,size:new F0(C,I)},W.set(X,q),X.addEventListener("dispose",L)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)K.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let F=0;for(let k=0;k<U.length;k++)F+=U[k];let R=X.morphTargetsRelative?1:1-F;K.getUniforms().setValue(J,"morphTargetBaseInfluence",R),K.getUniforms().setValue(J,"morphTargetInfluences",U)}K.getUniforms().setValue(J,"morphTargetsTexture",q.texture,$),K.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:H}}function PG(J,Q,$,W){let Z=new WeakMap;function H(K){let U=W.render.frame,G=K.geometry,E=Q.get(K,G);if(Z.get(E)!==U)Q.update(E),Z.set(E,U);if(K.isInstancedMesh){if(K.hasEventListener("dispose",X)===!1)K.addEventListener("dispose",X);if(Z.get(K)!==U){if($.update(K.instanceMatrix,J.ARRAY_BUFFER),K.instanceColor!==null)$.update(K.instanceColor,J.ARRAY_BUFFER);Z.set(K,U)}}if(K.isSkinnedMesh){let q=K.skeleton;if(Z.get(q)!==U)q.update(),Z.set(q,U)}return E}function Y(){Z=new WeakMap}function X(K){let U=K.target;if(U.removeEventListener("dispose",X),$.remove(U.instanceMatrix),U.instanceColor!==null)$.remove(U.instanceColor)}return{update:H,dispose:Y}}var JH=new L8,h5=new PJ(1,1),QH=new MJ,$H=new y$,WH=new BJ,x5=[],b5=[],g5=new Float32Array(16),p5=new Float32Array(9),l5=new Float32Array(4);function _9(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let Z=Q*$,H=x5[Z];if(H===void 0)H=new Float32Array(Z),x5[Z]=H;if(Q!==0){W.toArray(H,0);for(let Y=1,X=0;Y!==Q;++Y)X+=$,J[Y].toArray(H,X)}return H}function I8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function P8(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function lJ(J,Q){let $=b5[Q];if($===void 0)$=new Int32Array(Q),b5[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function TG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function AG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(I8($,Q))return;J.uniform2fv(this.addr,Q),P8($,Q)}}function SG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(I8($,Q))return;J.uniform3fv(this.addr,Q),P8($,Q)}}function jG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(I8($,Q))return;J.uniform4fv(this.addr,Q),P8($,Q)}}function vG(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(I8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),P8($,Q)}else{if(I8($,W))return;l5.set(W),J.uniformMatrix2fv(this.addr,!1,l5),P8($,W)}}function yG(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(I8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),P8($,Q)}else{if(I8($,W))return;p5.set(W),J.uniformMatrix3fv(this.addr,!1,p5),P8($,W)}}function fG(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(I8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),P8($,Q)}else{if(I8($,W))return;g5.set(W),J.uniformMatrix4fv(this.addr,!1,g5),P8($,W)}}function hG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function xG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(I8($,Q))return;J.uniform2iv(this.addr,Q),P8($,Q)}}function bG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(I8($,Q))return;J.uniform3iv(this.addr,Q),P8($,Q)}}function gG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(I8($,Q))return;J.uniform4iv(this.addr,Q),P8($,Q)}}function pG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function lG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(I8($,Q))return;J.uniform2uiv(this.addr,Q),P8($,Q)}}function dG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(I8($,Q))return;J.uniform3uiv(this.addr,Q),P8($,Q)}}function mG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(I8($,Q))return;J.uniform4uiv(this.addr,Q),P8($,Q)}}function uG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let H;if(this.type===J.SAMPLER_2D_SHADOW)h5.compareFunction=w$,H=h5;else H=JH;$.setTexture2D(Q||H,Z)}function cG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture3D(Q||$H,Z)}function nG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTextureCube(Q||WH,Z)}function sG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture2DArray(Q||QH,Z)}function oG(J){switch(J){case 5126:return TG;case 35664:return AG;case 35665:return SG;case 35666:return jG;case 35674:return vG;case 35675:return yG;case 35676:return fG;case 5124:case 35670:return hG;case 35667:case 35671:return xG;case 35668:case 35672:return bG;case 35669:case 35673:return gG;case 5125:return pG;case 36294:return lG;case 36295:return dG;case 36296:return mG;case 35678:case 36198:case 36298:case 36306:case 35682:return uG;case 35679:case 36299:case 36307:return cG;case 35680:case 36300:case 36308:case 36293:return nG;case 36289:case 36303:case 36311:case 36292:return sG}}function iG(J,Q){J.uniform1fv(this.addr,Q)}function aG(J,Q){let $=_9(Q,this.size,2);J.uniform2fv(this.addr,$)}function rG(J,Q){let $=_9(Q,this.size,3);J.uniform3fv(this.addr,$)}function tG(J,Q){let $=_9(Q,this.size,4);J.uniform4fv(this.addr,$)}function eG(J,Q){let $=_9(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function JE(J,Q){let $=_9(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function QE(J,Q){let $=_9(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function $E(J,Q){J.uniform1iv(this.addr,Q)}function WE(J,Q){J.uniform2iv(this.addr,Q)}function ZE(J,Q){J.uniform3iv(this.addr,Q)}function HE(J,Q){J.uniform4iv(this.addr,Q)}function YE(J,Q){J.uniform1uiv(this.addr,Q)}function XE(J,Q){J.uniform2uiv(this.addr,Q)}function KE(J,Q){J.uniform3uiv(this.addr,Q)}function UE(J,Q){J.uniform4uiv(this.addr,Q)}function GE(J,Q,$){let W=this.cache,Z=Q.length,H=lJ($,Z);if(!I8(W,H))J.uniform1iv(this.addr,H),P8(W,H);for(let Y=0;Y!==Z;++Y)$.setTexture2D(Q[Y]||JH,H[Y])}function EE(J,Q,$){let W=this.cache,Z=Q.length,H=lJ($,Z);if(!I8(W,H))J.uniform1iv(this.addr,H),P8(W,H);for(let Y=0;Y!==Z;++Y)$.setTexture3D(Q[Y]||$H,H[Y])}function qE(J,Q,$){let W=this.cache,Z=Q.length,H=lJ($,Z);if(!I8(W,H))J.uniform1iv(this.addr,H),P8(W,H);for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||WH,H[Y])}function NE(J,Q,$){let W=this.cache,Z=Q.length,H=lJ($,Z);if(!I8(W,H))J.uniform1iv(this.addr,H),P8(W,H);for(let Y=0;Y!==Z;++Y)$.setTexture2DArray(Q[Y]||QH,H[Y])}function OE(J){switch(J){case 5126:return iG;case 35664:return aG;case 35665:return rG;case 35666:return tG;case 35674:return eG;case 35675:return JE;case 35676:return QE;case 5124:case 35670:return $E;case 35667:case 35671:return WE;case 35668:case 35672:return ZE;case 35669:case 35673:return HE;case 5125:return YE;case 36294:return XE;case 36295:return KE;case 36296:return UE;case 35678:case 36198:case 36298:case 36306:case 35682:return GE;case 35679:case 36299:case 36307:return EE;case 35680:case 36300:case 36308:case 36293:return qE;case 36289:case 36303:case 36311:case 36292:return NE}}class ZH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=oG(Q.type)}}class HH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=OE(Q.type)}}class YH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let Z=0,H=W.length;Z!==H;++Z){let Y=W[Z];Y.setValue(J,Q[Y.id],$)}}}var UW=/(\w+)(\])?(\[|\.)?/g;function d5(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function FE(J,Q,$){let W=J.name,Z=W.length;UW.lastIndex=0;while(!0){let H=UW.exec(W),Y=UW.lastIndex,X=H[1],K=H[2]==="]",U=H[3];if(K)X=X|0;if(U===void 0||U==="["&&Y+2===Z){d5($,U===void 0?new ZH(X,J,Q):new HH(X,J,Q));break}else{let E=$.map[X];if(E===void 0)E=new YH(X),d5($,E);$=E}}}class O1{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let Z=J.getActiveUniform(Q,W),H=J.getUniformLocation(Q,Z.name);FE(Z,H,this)}}setValue(J,Q,$,W){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let Z=0,H=Q.length;Z!==H;++Z){let Y=Q[Z],X=$[Y.id];if(X.needsUpdate!==!1)Y.setValue(J,X.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,Z=J.length;W!==Z;++W){let H=J[W];if(H.id in Q)$.push(H)}return $}}function m5(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var RE=37297,ME=0;function kE(J,Q){let $=J.split(`
`),W=[],Z=Math.max(Q-6,0),H=Math.min(Q+6,$.length);for(let Y=Z;Y<H;Y++){let X=Y+1;W.push(`${X===Q?">":" "} ${X}: ${$[Y]}`)}return W.join(`
`)}var u5=new m0;function DE(J){i0._getMatrix(u5,i0.workingColorSpace,J);let Q=`mat3( ${u5.elements.map(($)=>$.toFixed(4))} )`;switch(i0.getTransfer(J)){case C$:return[Q,"LinearTransferOETF"];case U8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function c5(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),H=(J.getShaderInfoLog(Q)||"").trim();if(W&&H==="")return"";let Y=/ERROR: 0:(\d+)/.exec(H);if(Y){let X=parseInt(Y[1]);return $.toUpperCase()+`

`+H+`

`+kE(J.getShaderSource(Q),X)}else return H}function LE(J,Q){let $=DE(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function VE(J,Q){let $;switch(Q){case sZ:$="Linear";break;case oZ:$="Reinhard";break;case iZ:$="Cineon";break;case aZ:$="ACESFilmic";break;case tZ:$="AgX";break;case eZ:$="Neutral";break;case rZ:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var pJ=new A;function BE(){i0.getLuminanceCoefficients(pJ);let J=pJ.x.toFixed(4),Q=pJ.y.toFixed(4),$=pJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function zE(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(N1).join(`
`)}function CE(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function wE(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<W;Z++){let H=J.getActiveAttrib(Q,Z),Y=H.name,X=1;if(H.type===J.FLOAT_MAT2)X=2;if(H.type===J.FLOAT_MAT3)X=3;if(H.type===J.FLOAT_MAT4)X=4;$[Y]={type:H.type,location:J.getAttribLocation(Q,Y),locationSize:X}}return $}function N1(J){return J!==""}function n5(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function s5(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var _E=/^[ \t]*#include +<([\w\d./]+)>/gm;function EW(J){return J.replace(_E,PE)}var IE=new Map;function PE(J,Q){let $=u0[Q];if($===void 0){let W=IE.get(Q);if(W!==void 0)$=u0[W],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,W);else throw Error("Can not resolve #include <"+Q+">")}return EW($)}var TE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o5(J){return J.replace(TE,AE)}function AE(J,Q,$,W){let Z="";for(let H=parseInt(Q);H<parseInt($);H++)Z+=W.replace(/\[\s*i\s*\]/g,"[ "+H+" ]").replace(/UNROLLED_LOOP_INDEX/g,H);return Z}function i5(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function SE(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===gQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===zZ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===L6)Q="SHADOWMAP_TYPE_VSM";return Q}function jE(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case U9:case B7:Q="ENVMAP_TYPE_CUBE";break;case e9:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function vE(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case B7:Q="ENVMAP_MODE_REFRACTION";break}return Q}function yE(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case uZ:Q="ENVMAP_BLENDING_MULTIPLY";break;case cZ:Q="ENVMAP_BLENDING_MIX";break;case nZ:Q="ENVMAP_BLENDING_ADD";break}return Q}function fE(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,W=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:W,maxMip:$}}function hE(J,Q,$,W){let Z=J.getContext(),H=$.defines,Y=$.vertexShader,X=$.fragmentShader,K=SE($),U=jE($),G=vE($),E=yE($),q=fE($),F=zE($),R=CE(H),k=Z.createProgram(),O,N,B=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R].filter(N1).join(`
`),O.length>0)O+=`
`;if(N=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R].filter(N1).join(`
`),N.length>0)N+=`
`}else O=[i5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+K:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(N1).join(`
`),N=[i5($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,R,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+G:"",$.envMap?"#define "+E:"",q?"#define CUBEUV_TEXEL_WIDTH "+q.texelWidth:"",q?"#define CUBEUV_TEXEL_HEIGHT "+q.texelHeight:"",q?"#define CUBEUV_MAX_MIP "+q.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+K:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==g6?"#define TONE_MAPPING":"",$.toneMapping!==g6?u0.tonemapping_pars_fragment:"",$.toneMapping!==g6?VE("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",u0.colorspace_pars_fragment,LE("linearToOutputTexel",$.outputColorSpace),BE(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(N1).join(`
`);if(Y=EW(Y),Y=n5(Y,$),Y=s5(Y,$),X=EW(X),X=n5(X,$),X=s5(X,$),Y=o5(Y),X=o5(X),$.isRawShaderMaterial!==!0)B=`#version 300 es
`,O=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,N=["#define varying in",$.glslVersion===I$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===I$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+N;let D=B+O+Y,C=B+N+X,I=m5(Z,Z.VERTEX_SHADER,D),_=m5(Z,Z.FRAGMENT_SHADER,C);if(Z.attachShader(k,I),Z.attachShader(k,_),$.index0AttributeName!==void 0)Z.bindAttribLocation(k,0,$.index0AttributeName);else if($.morphTargets===!0)Z.bindAttribLocation(k,0,"position");Z.linkProgram(k);function P(S){if(J.debug.checkShaderErrors){let p=Z.getProgramInfoLog(k)||"",n=Z.getShaderInfoLog(I)||"",m=Z.getShaderInfoLog(_)||"",f=p.trim(),v=n.trim(),u=m.trim(),b=!0,Q0=!0;if(Z.getProgramParameter(k,Z.LINK_STATUS)===!1)if(b=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,k,I,_);else{let t=c5(Z,I,"vertex"),R0=c5(Z,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(k,Z.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+f+`
`+t+`
`+R0)}else if(f!=="")console.warn("THREE.WebGLProgram: Program Info Log:",f);else if(v===""||u==="")Q0=!1;if(Q0)S.diagnostics={runnable:b,programLog:f,vertexShader:{log:v,prefix:O},fragmentShader:{log:u,prefix:N}}}Z.deleteShader(I),Z.deleteShader(_),y=new O1(Z,k),L=wE(Z,k)}let y;this.getUniforms=function(){if(y===void 0)P(this);return y};let L;this.getAttributes=function(){if(L===void 0)P(this);return L};let z=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(z===!1)z=Z.getProgramParameter(k,RE);return z},this.destroy=function(){W.releaseStatesOfProgram(this),Z.deleteProgram(k),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=ME++,this.cacheKey=Q,this.usedTimes=1,this.program=k,this.vertexShader=I,this.fragmentShader=_,this}var xE=0;class XH{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,W=this._getShaderStage(Q),Z=this._getShaderStage($),H=this._getShaderCacheForMaterial(J);if(H.has(W)===!1)H.add(W),W.usedTimes++;if(H.has(Z)===!1)H.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new KH(J),Q.set(J,$);return $}}class KH{constructor(J){this.id=xE++,this.code=J,this.usedTimes=0}}function bE(J,Q,$,W,Z,H,Y){let X=new kJ,K=new XH,U=new Set,G=[],E=Z.logarithmicDepthBuffer,q=Z.vertexTextures,F=Z.precision,R={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function k(L){if(U.add(L),L===0)return"uv";return`uv${L}`}function O(L,z,S,p,n){let m=p.fog,f=n.geometry,v=L.isMeshStandardMaterial?p.environment:null,u=(L.isMeshStandardMaterial?$:Q).get(L.envMap||v),b=!!u&&u.mapping===e9?u.image.height:null,Q0=R[L.type];if(L.precision!==null){if(F=Z.getMaxPrecision(L.precision),F!==L.precision)console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",F,"instead.")}let t=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,R0=t!==void 0?t.length:0,z0=0;if(f.morphAttributes.position!==void 0)z0=1;if(f.morphAttributes.normal!==void 0)z0=2;if(f.morphAttributes.color!==void 0)z0=3;let s0,g0,s,X0;if(Q0){let J8=w6[Q0];s0=J8.vertexShader,g0=J8.fragmentShader}else s0=L.vertexShader,g0=L.fragmentShader,K.update(L),s=K.getVertexShaderID(L),X0=K.getFragmentShaderID(L);let K0=J.getRenderTarget(),w0=J.state.buffers.depth.getReversed(),x0=n.isInstancedMesh===!0,I0=n.isBatchedMesh===!0,B8=!!L.map,T=!!L.matcap,$8=!!u,y0=!!L.aoMap,v0=!!L.lightMap,M0=!!L.bumpMap,K8=!!L.normalMap,_0=!!L.displacementMap,A0=!!L.emissiveMap,_8=!!L.metalnessMap,Z0=!!L.roughnessMap,a0=L.anisotropy>0,w=L.clearcoat>0,M=L.dispersion>0,h=L.iridescence>0,o=L.sheen>0,a=L.transmission>0,c=a0&&!!L.anisotropyMap,O0=w&&!!L.clearcoatMap,r=w&&!!L.clearcoatNormalMap,H0=w&&!!L.clearcoatRoughnessMap,L0=h&&!!L.iridescenceMap,J0=h&&!!L.iridescenceThicknessMap,Y0=o&&!!L.sheenColorMap,C0=o&&!!L.sheenRoughnessMap,V0=!!L.specularMap,U0=!!L.specularColorMap,l0=!!L.specularIntensityMap,j=a&&!!L.transmissionMap,G0=a&&!!L.thicknessMap,$0=!!L.gradientMap,q0=!!L.alphaMap,e=L.alphaTest>0,i=!!L.alphaHash,D0=!!L.extensions,P0=g6;if(L.toneMapped){if(K0===null||K0.isXRRenderTarget===!0)P0=J.toneMapping}let e0={shaderID:Q0,shaderType:L.type,shaderName:L.name,vertexShader:s0,fragmentShader:g0,defines:L.defines,customVertexShaderID:s,customFragmentShaderID:X0,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:F,batching:I0,batchingColor:I0&&n._colorsTexture!==null,instancing:x0,instancingColor:x0&&n.instanceColor!==null,instancingMorph:x0&&n.morphTexture!==null,supportsVertexTextures:q,outputColorSpace:K0===null?J.outputColorSpace:K0.isXRRenderTarget===!0?K0.texture.colorSpace:g8,alphaToCoverage:!!L.alphaToCoverage,map:B8,matcap:T,envMap:$8,envMapMode:$8&&u.mapping,envMapCubeUVHeight:b,aoMap:y0,lightMap:v0,bumpMap:M0,normalMap:K8,displacementMap:q&&_0,emissiveMap:A0,normalMapObjectSpace:K8&&L.normalMapType===G5,normalMapTangentSpace:K8&&L.normalMapType===U5,metalnessMap:_8,roughnessMap:Z0,anisotropy:a0,anisotropyMap:c,clearcoat:w,clearcoatMap:O0,clearcoatNormalMap:r,clearcoatRoughnessMap:H0,dispersion:M,iridescence:h,iridescenceMap:L0,iridescenceThicknessMap:J0,sheen:o,sheenColorMap:Y0,sheenRoughnessMap:C0,specularMap:V0,specularColorMap:U0,specularIntensityMap:l0,transmission:a,transmissionMap:j,thicknessMap:G0,gradientMap:$0,opaque:L.transparent===!1&&L.blending===r9&&L.alphaToCoverage===!1,alphaMap:q0,alphaTest:e,alphaHash:i,combine:L.combine,mapUv:B8&&k(L.map.channel),aoMapUv:y0&&k(L.aoMap.channel),lightMapUv:v0&&k(L.lightMap.channel),bumpMapUv:M0&&k(L.bumpMap.channel),normalMapUv:K8&&k(L.normalMap.channel),displacementMapUv:_0&&k(L.displacementMap.channel),emissiveMapUv:A0&&k(L.emissiveMap.channel),metalnessMapUv:_8&&k(L.metalnessMap.channel),roughnessMapUv:Z0&&k(L.roughnessMap.channel),anisotropyMapUv:c&&k(L.anisotropyMap.channel),clearcoatMapUv:O0&&k(L.clearcoatMap.channel),clearcoatNormalMapUv:r&&k(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H0&&k(L.clearcoatRoughnessMap.channel),iridescenceMapUv:L0&&k(L.iridescenceMap.channel),iridescenceThicknessMapUv:J0&&k(L.iridescenceThicknessMap.channel),sheenColorMapUv:Y0&&k(L.sheenColorMap.channel),sheenRoughnessMapUv:C0&&k(L.sheenRoughnessMap.channel),specularMapUv:V0&&k(L.specularMap.channel),specularColorMapUv:U0&&k(L.specularColorMap.channel),specularIntensityMapUv:l0&&k(L.specularIntensityMap.channel),transmissionMapUv:j&&k(L.transmissionMap.channel),thicknessMapUv:G0&&k(L.thicknessMap.channel),alphaMapUv:q0&&k(L.alphaMap.channel),vertexTangents:!!f.attributes.tangent&&(K8||a0),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!f.attributes.color&&f.attributes.color.itemSize===4,pointsUvs:n.isPoints===!0&&!!f.attributes.uv&&(B8||q0),fog:!!m,useFog:L.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:L.flatShading===!0&&L.wireframe===!1,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:w0,skinning:n.isSkinnedMesh===!0,morphTargets:f.morphAttributes.position!==void 0,morphNormals:f.morphAttributes.normal!==void 0,morphColors:f.morphAttributes.color!==void 0,morphTargetsCount:R0,morphTextureStride:z0,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:L.dithering,shadowMapEnabled:J.shadowMap.enabled&&S.length>0,shadowMapType:J.shadowMap.type,toneMapping:P0,decodeVideoTexture:B8&&L.map.isVideoTexture===!0&&i0.getTransfer(L.map.colorSpace)===U8,decodeVideoTextureEmissive:A0&&L.emissiveMap.isVideoTexture===!0&&i0.getTransfer(L.emissiveMap.colorSpace)===U8,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===b8,flipSided:L.side===x8,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:D0&&L.extensions.clipCullDistance===!0&&W.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(D0&&L.extensions.multiDraw===!0||I0)&&W.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:W.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return e0.vertexUv1s=U.has(1),e0.vertexUv2s=U.has(2),e0.vertexUv3s=U.has(3),U.clear(),e0}function N(L){let z=[];if(L.shaderID)z.push(L.shaderID);else z.push(L.customVertexShaderID),z.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let S in L.defines)z.push(S),z.push(L.defines[S]);if(L.isRawShaderMaterial===!1)B(z,L),D(z,L),z.push(J.outputColorSpace);return z.push(L.customProgramCacheKey),z.join()}function B(L,z){L.push(z.precision),L.push(z.outputColorSpace),L.push(z.envMapMode),L.push(z.envMapCubeUVHeight),L.push(z.mapUv),L.push(z.alphaMapUv),L.push(z.lightMapUv),L.push(z.aoMapUv),L.push(z.bumpMapUv),L.push(z.normalMapUv),L.push(z.displacementMapUv),L.push(z.emissiveMapUv),L.push(z.metalnessMapUv),L.push(z.roughnessMapUv),L.push(z.anisotropyMapUv),L.push(z.clearcoatMapUv),L.push(z.clearcoatNormalMapUv),L.push(z.clearcoatRoughnessMapUv),L.push(z.iridescenceMapUv),L.push(z.iridescenceThicknessMapUv),L.push(z.sheenColorMapUv),L.push(z.sheenRoughnessMapUv),L.push(z.specularMapUv),L.push(z.specularColorMapUv),L.push(z.specularIntensityMapUv),L.push(z.transmissionMapUv),L.push(z.thicknessMapUv),L.push(z.combine),L.push(z.fogExp2),L.push(z.sizeAttenuation),L.push(z.morphTargetsCount),L.push(z.morphAttributeCount),L.push(z.numDirLights),L.push(z.numPointLights),L.push(z.numSpotLights),L.push(z.numSpotLightMaps),L.push(z.numHemiLights),L.push(z.numRectAreaLights),L.push(z.numDirLightShadows),L.push(z.numPointLightShadows),L.push(z.numSpotLightShadows),L.push(z.numSpotLightShadowsWithMaps),L.push(z.numLightProbes),L.push(z.shadowMapType),L.push(z.toneMapping),L.push(z.numClippingPlanes),L.push(z.numClipIntersection),L.push(z.depthPacking)}function D(L,z){if(X.disableAll(),z.supportsVertexTextures)X.enable(0);if(z.instancing)X.enable(1);if(z.instancingColor)X.enable(2);if(z.instancingMorph)X.enable(3);if(z.matcap)X.enable(4);if(z.envMap)X.enable(5);if(z.normalMapObjectSpace)X.enable(6);if(z.normalMapTangentSpace)X.enable(7);if(z.clearcoat)X.enable(8);if(z.iridescence)X.enable(9);if(z.alphaTest)X.enable(10);if(z.vertexColors)X.enable(11);if(z.vertexAlphas)X.enable(12);if(z.vertexUv1s)X.enable(13);if(z.vertexUv2s)X.enable(14);if(z.vertexUv3s)X.enable(15);if(z.vertexTangents)X.enable(16);if(z.anisotropy)X.enable(17);if(z.alphaHash)X.enable(18);if(z.batching)X.enable(19);if(z.dispersion)X.enable(20);if(z.batchingColor)X.enable(21);if(z.gradientMap)X.enable(22);if(L.push(X.mask),X.disableAll(),z.fog)X.enable(0);if(z.useFog)X.enable(1);if(z.flatShading)X.enable(2);if(z.logarithmicDepthBuffer)X.enable(3);if(z.reversedDepthBuffer)X.enable(4);if(z.skinning)X.enable(5);if(z.morphTargets)X.enable(6);if(z.morphNormals)X.enable(7);if(z.morphColors)X.enable(8);if(z.premultipliedAlpha)X.enable(9);if(z.shadowMapEnabled)X.enable(10);if(z.doubleSided)X.enable(11);if(z.flipSided)X.enable(12);if(z.useDepthPacking)X.enable(13);if(z.dithering)X.enable(14);if(z.transmission)X.enable(15);if(z.sheen)X.enable(16);if(z.opaque)X.enable(17);if(z.pointsUvs)X.enable(18);if(z.decodeVideoTexture)X.enable(19);if(z.decodeVideoTextureEmissive)X.enable(20);if(z.alphaToCoverage)X.enable(21);L.push(X.mask)}function C(L){let z=R[L.type],S;if(z){let p=w6[z];S=V5.clone(p.uniforms)}else S=L.uniforms;return S}function I(L,z){let S;for(let p=0,n=G.length;p<n;p++){let m=G[p];if(m.cacheKey===z){S=m,++S.usedTimes;break}}if(S===void 0)S=new hE(J,z,L,H),G.push(S);return S}function _(L){if(--L.usedTimes===0){let z=G.indexOf(L);G[z]=G[G.length-1],G.pop(),L.destroy()}}function P(L){K.remove(L)}function y(){K.dispose()}return{getParameters:O,getProgramCacheKey:N,getUniforms:C,acquireProgram:I,releaseProgram:_,releaseShaderCache:P,programs:G,dispose:y}}function gE(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let X=J.get(Y);if(X===void 0)X={},J.set(Y,X);return X}function W(Y){J.delete(Y)}function Z(Y,X,K){J.get(Y)[X]=K}function H(){J=new WeakMap}return{has:Q,get:$,remove:W,update:Z,dispose:H}}function pE(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function a5(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function r5(){let J=[],Q=0,$=[],W=[],Z=[];function H(){Q=0,$.length=0,W.length=0,Z.length=0}function Y(E,q,F,R,k,O){let N=J[Q];if(N===void 0)N={id:E.id,object:E,geometry:q,material:F,groupOrder:R,renderOrder:E.renderOrder,z:k,group:O},J[Q]=N;else N.id=E.id,N.object=E,N.geometry=q,N.material=F,N.groupOrder=R,N.renderOrder=E.renderOrder,N.z=k,N.group=O;return Q++,N}function X(E,q,F,R,k,O){let N=Y(E,q,F,R,k,O);if(F.transmission>0)W.push(N);else if(F.transparent===!0)Z.push(N);else $.push(N)}function K(E,q,F,R,k,O){let N=Y(E,q,F,R,k,O);if(F.transmission>0)W.unshift(N);else if(F.transparent===!0)Z.unshift(N);else $.unshift(N)}function U(E,q){if($.length>1)$.sort(E||pE);if(W.length>1)W.sort(q||a5);if(Z.length>1)Z.sort(q||a5)}function G(){for(let E=Q,q=J.length;E<q;E++){let F=J[E];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:$,transmissive:W,transparent:Z,init:H,push:X,unshift:K,finish:G,sort:U}}function lE(){let J=new WeakMap;function Q(W,Z){let H=J.get(W),Y;if(H===void 0)Y=new r5,J.set(W,[Y]);else if(Z>=H.length)Y=new r5,H.push(Y);else Y=H[Z];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function dE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new A,color:new T0};break;case"SpotLight":$={position:new A,direction:new A,color:new T0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new A,color:new T0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new A,skyColor:new T0,groundColor:new T0};break;case"RectAreaLight":$={color:new T0,position:new A,halfWidth:new A,halfHeight:new A};break}return J[Q.id]=$,$}}}function mE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var uE=0;function cE(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function nE(J){let Q=new dE,$=mE(),W={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)W.probe.push(new A);let Z=new A,H=new d0,Y=new d0;function X(U){let G=0,E=0,q=0;for(let L=0;L<9;L++)W.probe[L].set(0,0,0);let F=0,R=0,k=0,O=0,N=0,B=0,D=0,C=0,I=0,_=0,P=0;U.sort(cE);for(let L=0,z=U.length;L<z;L++){let S=U[L],p=S.color,n=S.intensity,m=S.distance,f=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)G+=p.r*n,E+=p.g*n,q+=p.b*n;else if(S.isLightProbe){for(let v=0;v<9;v++)W.probe[v].addScaledVector(S.sh.coefficients[v],n);P++}else if(S.isDirectionalLight){let v=Q.get(S);if(v.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let u=S.shadow,b=$.get(S);b.shadowIntensity=u.intensity,b.shadowBias=u.bias,b.shadowNormalBias=u.normalBias,b.shadowRadius=u.radius,b.shadowMapSize=u.mapSize,W.directionalShadow[F]=b,W.directionalShadowMap[F]=f,W.directionalShadowMatrix[F]=S.shadow.matrix,B++}W.directional[F]=v,F++}else if(S.isSpotLight){let v=Q.get(S);v.position.setFromMatrixPosition(S.matrixWorld),v.color.copy(p).multiplyScalar(n),v.distance=m,v.coneCos=Math.cos(S.angle),v.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),v.decay=S.decay,W.spot[k]=v;let u=S.shadow;if(S.map){if(W.spotLightMap[I]=S.map,I++,u.updateMatrices(S),S.castShadow)_++}if(W.spotLightMatrix[k]=u.matrix,S.castShadow){let b=$.get(S);b.shadowIntensity=u.intensity,b.shadowBias=u.bias,b.shadowNormalBias=u.normalBias,b.shadowRadius=u.radius,b.shadowMapSize=u.mapSize,W.spotShadow[k]=b,W.spotShadowMap[k]=f,C++}k++}else if(S.isRectAreaLight){let v=Q.get(S);v.color.copy(p).multiplyScalar(n),v.halfWidth.set(S.width*0.5,0,0),v.halfHeight.set(0,S.height*0.5,0),W.rectArea[O]=v,O++}else if(S.isPointLight){let v=Q.get(S);if(v.color.copy(S.color).multiplyScalar(S.intensity),v.distance=S.distance,v.decay=S.decay,S.castShadow){let u=S.shadow,b=$.get(S);b.shadowIntensity=u.intensity,b.shadowBias=u.bias,b.shadowNormalBias=u.normalBias,b.shadowRadius=u.radius,b.shadowMapSize=u.mapSize,b.shadowCameraNear=u.camera.near,b.shadowCameraFar=u.camera.far,W.pointShadow[R]=b,W.pointShadowMap[R]=f,W.pointShadowMatrix[R]=S.shadow.matrix,D++}W.point[R]=v,R++}else if(S.isHemisphereLight){let v=Q.get(S);v.skyColor.copy(S.color).multiplyScalar(n),v.groundColor.copy(S.groundColor).multiplyScalar(n),W.hemi[N]=v,N++}}if(O>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=E0.LTC_FLOAT_1,W.rectAreaLTC2=E0.LTC_FLOAT_2;else W.rectAreaLTC1=E0.LTC_HALF_1,W.rectAreaLTC2=E0.LTC_HALF_2;W.ambient[0]=G,W.ambient[1]=E,W.ambient[2]=q;let y=W.hash;if(y.directionalLength!==F||y.pointLength!==R||y.spotLength!==k||y.rectAreaLength!==O||y.hemiLength!==N||y.numDirectionalShadows!==B||y.numPointShadows!==D||y.numSpotShadows!==C||y.numSpotMaps!==I||y.numLightProbes!==P)W.directional.length=F,W.spot.length=k,W.rectArea.length=O,W.point.length=R,W.hemi.length=N,W.directionalShadow.length=B,W.directionalShadowMap.length=B,W.pointShadow.length=D,W.pointShadowMap.length=D,W.spotShadow.length=C,W.spotShadowMap.length=C,W.directionalShadowMatrix.length=B,W.pointShadowMatrix.length=D,W.spotLightMatrix.length=C+I-_,W.spotLightMap.length=I,W.numSpotLightShadowsWithMaps=_,W.numLightProbes=P,y.directionalLength=F,y.pointLength=R,y.spotLength=k,y.rectAreaLength=O,y.hemiLength=N,y.numDirectionalShadows=B,y.numPointShadows=D,y.numSpotShadows=C,y.numSpotMaps=I,y.numLightProbes=P,W.version=uE++}function K(U,G){let E=0,q=0,F=0,R=0,k=0,O=G.matrixWorldInverse;for(let N=0,B=U.length;N<B;N++){let D=U[N];if(D.isDirectionalLight){let C=W.directional[E];C.direction.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(Z),C.direction.transformDirection(O),E++}else if(D.isSpotLight){let C=W.spot[F];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(O),C.direction.setFromMatrixPosition(D.matrixWorld),Z.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(Z),C.direction.transformDirection(O),F++}else if(D.isRectAreaLight){let C=W.rectArea[R];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(O),Y.identity(),H.copy(D.matrixWorld),H.premultiply(O),Y.extractRotation(H),C.halfWidth.set(D.width*0.5,0,0),C.halfHeight.set(0,D.height*0.5,0),C.halfWidth.applyMatrix4(Y),C.halfHeight.applyMatrix4(Y),R++}else if(D.isPointLight){let C=W.point[q];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(O),q++}else if(D.isHemisphereLight){let C=W.hemi[k];C.direction.setFromMatrixPosition(D.matrixWorld),C.direction.transformDirection(O),k++}}}return{setup:X,setupView:K,state:W}}function t5(J){let Q=new nE(J),$=[],W=[];function Z(G){U.camera=G,$.length=0,W.length=0}function H(G){$.push(G)}function Y(G){W.push(G)}function X(){Q.setup($)}function K(G){Q.setupView($,G)}let U={lightsArray:$,shadowsArray:W,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:Z,state:U,setupLights:X,setupLightsView:K,pushLight:H,pushShadow:Y}}function sE(J){let Q=new WeakMap;function $(Z,H=0){let Y=Q.get(Z),X;if(Y===void 0)X=new t5(J),Q.set(Z,[X]);else if(H>=Y.length)X=new t5(J),Y.push(X);else X=Y[H];return X}function W(){Q=new WeakMap}return{get:$,dispose:W}}var oE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iE=`uniform sampler2D shadow_pass;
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
}`;function aE(J,Q,$){let W=new U1,Z=new F0,H=new F0,Y=new r0,X=new n$({depthPacking:K5}),K=new s$,U={},G=$.maxTextureSize,E={[Q7]:x8,[x8]:Q7,[b8]:b8},q=new l8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F0},radius:{value:4}},vertexShader:oE,fragmentShader:iE}),F=q.clone();F.defines.HORIZONTAL_PASS=1;let R=new M8;R.setAttribute("position",new R8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let k=new q8(R,q),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gQ;let N=this.type;this.render=function(_,P,y){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(_.length===0)return;let L=J.getRenderTarget(),z=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),p=J.state;if(p.setBlending($7),p.buffers.depth.getReversed()===!0)p.buffers.color.setClear(0,0,0,0);else p.buffers.color.setClear(1,1,1,1);p.buffers.depth.setTest(!0),p.setScissorTest(!1);let n=N!==L6&&this.type===L6,m=N===L6&&this.type!==L6;for(let f=0,v=_.length;f<v;f++){let u=_[f],b=u.shadow;if(b===void 0){console.warn("THREE.WebGLShadowMap:",u,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;Z.copy(b.mapSize);let Q0=b.getFrameExtents();if(Z.multiply(Q0),H.copy(b.mapSize),Z.x>G||Z.y>G){if(Z.x>G)H.x=Math.floor(G/Q0.x),Z.x=H.x*Q0.x,b.mapSize.x=H.x;if(Z.y>G)H.y=Math.floor(G/Q0.y),Z.y=H.y*Q0.y,b.mapSize.y=H.y}if(b.map===null||n===!0||m===!0){let R0=this.type!==L6?{minFilter:l6,magFilter:l6}:{};if(b.map!==null)b.map.dispose();b.map=new O6(Z.x,Z.y,R0),b.map.texture.name=u.name+".shadowMap",b.camera.updateProjectionMatrix()}J.setRenderTarget(b.map),J.clear();let t=b.getViewportCount();for(let R0=0;R0<t;R0++){let z0=b.getViewport(R0);Y.set(H.x*z0.x,H.y*z0.y,H.x*z0.z,H.y*z0.w),p.viewport(Y),b.updateMatrices(u,R0),W=b.getFrustum(),C(P,y,b.camera,u,this.type)}if(b.isPointLightShadow!==!0&&this.type===L6)B(b,y);b.needsUpdate=!1}N=this.type,O.needsUpdate=!1,J.setRenderTarget(L,z,S)};function B(_,P){let y=Q.update(k);if(q.defines.VSM_SAMPLES!==_.blurSamples)q.defines.VSM_SAMPLES=_.blurSamples,F.defines.VSM_SAMPLES=_.blurSamples,q.needsUpdate=!0,F.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new O6(Z.x,Z.y);q.uniforms.shadow_pass.value=_.map.texture,q.uniforms.resolution.value=_.mapSize,q.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(P,null,y,q,k,null),F.uniforms.shadow_pass.value=_.mapPass.texture,F.uniforms.resolution.value=_.mapSize,F.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(P,null,y,F,k,null)}function D(_,P,y,L){let z=null,S=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(S!==void 0)z=S;else if(z=y.isPointLight===!0?K:X,J.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let p=z.uuid,n=P.uuid,m=U[p];if(m===void 0)m={},U[p]=m;let f=m[n];if(f===void 0)f=z.clone(),m[n]=f,P.addEventListener("dispose",I);z=f}if(z.visible=P.visible,z.wireframe=P.wireframe,L===L6)z.side=P.shadowSide!==null?P.shadowSide:P.side;else z.side=P.shadowSide!==null?P.shadowSide:E[P.side];if(z.alphaMap=P.alphaMap,z.alphaTest=P.alphaToCoverage===!0?0.5:P.alphaTest,z.map=P.map,z.clipShadows=P.clipShadows,z.clippingPlanes=P.clippingPlanes,z.clipIntersection=P.clipIntersection,z.displacementMap=P.displacementMap,z.displacementScale=P.displacementScale,z.displacementBias=P.displacementBias,z.wireframeLinewidth=P.wireframeLinewidth,z.linewidth=P.linewidth,y.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let p=J.properties.get(z);p.light=y}return z}function C(_,P,y,L,z){if(_.visible===!1)return;if(_.layers.test(P.layers)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&z===L6)&&(!_.frustumCulled||W.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let n=Q.update(_),m=_.material;if(Array.isArray(m)){let f=n.groups;for(let v=0,u=f.length;v<u;v++){let b=f[v],Q0=m[b.materialIndex];if(Q0&&Q0.visible){let t=D(_,Q0,L,z);_.onBeforeShadow(J,_,P,y,n,t,b),J.renderBufferDirect(y,null,n,t,_,b),_.onAfterShadow(J,_,P,y,n,t,b)}}}else if(m.visible){let f=D(_,m,L,z);_.onBeforeShadow(J,_,P,y,n,f,null),J.renderBufferDirect(y,null,n,f,_,null),_.onAfterShadow(J,_,P,y,n,f,null)}}}let p=_.children;for(let n=0,m=p.length;n<m;n++)C(p[n],P,y,L,z)}function I(_){_.target.removeEventListener("dispose",I);for(let y in U){let L=U[y],z=_.target.uuid;if(z in L)L[z].dispose(),delete L[z]}}}var rE={[JJ]:QJ,[$J]:HJ,[WJ]:YJ,[t9]:ZJ,[QJ]:JJ,[HJ]:$J,[YJ]:WJ,[ZJ]:t9};function tE(J,Q){function $(){let j=!1,G0=new r0,$0=null,q0=new r0(0,0,0,0);return{setMask:function(e){if($0!==e&&!j)J.colorMask(e,e,e,e),$0=e},setLocked:function(e){j=e},setClear:function(e,i,D0,P0,e0){if(e0===!0)e*=P0,i*=P0,D0*=P0;if(G0.set(e,i,D0,P0),q0.equals(G0)===!1)J.clearColor(e,i,D0,P0),q0.copy(G0)},reset:function(){j=!1,$0=null,q0.set(-1,0,0,0)}}}function W(){let j=!1,G0=!1,$0=null,q0=null,e=null;return{setReversed:function(i){if(G0!==i){let D0=Q.get("EXT_clip_control");if(i)D0.clipControlEXT(D0.LOWER_LEFT_EXT,D0.ZERO_TO_ONE_EXT);else D0.clipControlEXT(D0.LOWER_LEFT_EXT,D0.NEGATIVE_ONE_TO_ONE_EXT);G0=i;let P0=e;e=null,this.setClear(P0)}},getReversed:function(){return G0},setTest:function(i){if(i)K0(J.DEPTH_TEST);else w0(J.DEPTH_TEST)},setMask:function(i){if($0!==i&&!j)J.depthMask(i),$0=i},setFunc:function(i){if(G0)i=rE[i];if(q0!==i){switch(i){case JJ:J.depthFunc(J.NEVER);break;case QJ:J.depthFunc(J.ALWAYS);break;case $J:J.depthFunc(J.LESS);break;case t9:J.depthFunc(J.LEQUAL);break;case WJ:J.depthFunc(J.EQUAL);break;case ZJ:J.depthFunc(J.GEQUAL);break;case HJ:J.depthFunc(J.GREATER);break;case YJ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}q0=i}},setLocked:function(i){j=i},setClear:function(i){if(e!==i){if(G0)i=1-i;J.clearDepth(i),e=i}},reset:function(){j=!1,$0=null,q0=null,e=null,G0=!1}}}function Z(){let j=!1,G0=null,$0=null,q0=null,e=null,i=null,D0=null,P0=null,e0=null;return{setTest:function(J8){if(!j)if(J8)K0(J.STENCIL_TEST);else w0(J.STENCIL_TEST)},setMask:function(J8){if(G0!==J8&&!j)J.stencilMask(J8),G0=J8},setFunc:function(J8,M6,k6){if($0!==J8||q0!==M6||e!==k6)J.stencilFunc(J8,M6,k6),$0=J8,q0=M6,e=k6},setOp:function(J8,M6,k6){if(i!==J8||D0!==M6||P0!==k6)J.stencilOp(J8,M6,k6),i=J8,D0=M6,P0=k6},setLocked:function(J8){j=J8},setClear:function(J8){if(e0!==J8)J.clearStencil(J8),e0=J8},reset:function(){j=!1,G0=null,$0=null,q0=null,e=null,i=null,D0=null,P0=null,e0=null}}}let H=new $,Y=new W,X=new Z,K=new WeakMap,U=new WeakMap,G={},E={},q=new WeakMap,F=[],R=null,k=!1,O=null,N=null,B=null,D=null,C=null,I=null,_=null,P=new T0(0,0,0),y=0,L=!1,z=null,S=null,p=null,n=null,m=null,f=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),v=!1,u=0,b=J.getParameter(J.VERSION);if(b.indexOf("WebGL")!==-1)u=parseFloat(/^WebGL (\d)/.exec(b)[1]),v=u>=1;else if(b.indexOf("OpenGL ES")!==-1)u=parseFloat(/^OpenGL ES (\d)/.exec(b)[1]),v=u>=2;let Q0=null,t={},R0=J.getParameter(J.SCISSOR_BOX),z0=J.getParameter(J.VIEWPORT),s0=new r0().fromArray(R0),g0=new r0().fromArray(z0);function s(j,G0,$0,q0){let e=new Uint8Array(4),i=J.createTexture();J.bindTexture(j,i),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let D0=0;D0<$0;D0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(G0,0,J.RGBA,1,1,q0,0,J.RGBA,J.UNSIGNED_BYTE,e);else J.texImage2D(G0+D0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,e);return i}let X0={};X0[J.TEXTURE_2D]=s(J.TEXTURE_2D,J.TEXTURE_2D,1),X0[J.TEXTURE_CUBE_MAP]=s(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),X0[J.TEXTURE_2D_ARRAY]=s(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),X0[J.TEXTURE_3D]=s(J.TEXTURE_3D,J.TEXTURE_3D,1,1),H.setClear(0,0,0,1),Y.setClear(1),X.setClear(0),K0(J.DEPTH_TEST),Y.setFunc(t9),M0(!1),K8(bQ),K0(J.CULL_FACE),y0($7);function K0(j){if(G[j]!==!0)J.enable(j),G[j]=!0}function w0(j){if(G[j]!==!1)J.disable(j),G[j]=!1}function x0(j,G0){if(E[j]!==G0){if(J.bindFramebuffer(j,G0),E[j]=G0,j===J.DRAW_FRAMEBUFFER)E[J.FRAMEBUFFER]=G0;if(j===J.FRAMEBUFFER)E[J.DRAW_FRAMEBUFFER]=G0;return!0}return!1}function I0(j,G0){let $0=F,q0=!1;if(j){if($0=q.get(G0),$0===void 0)$0=[],q.set(G0,$0);let e=j.textures;if($0.length!==e.length||$0[0]!==J.COLOR_ATTACHMENT0){for(let i=0,D0=e.length;i<D0;i++)$0[i]=J.COLOR_ATTACHMENT0+i;$0.length=e.length,q0=!0}}else if($0[0]!==J.BACK)$0[0]=J.BACK,q0=!0;if(q0)J.drawBuffers($0)}function B8(j){if(R!==j)return J.useProgram(j),R=j,!0;return!1}let T={[K9]:J.FUNC_ADD,[wZ]:J.FUNC_SUBTRACT,[_Z]:J.FUNC_REVERSE_SUBTRACT};T[IZ]=J.MIN,T[PZ]=J.MAX;let $8={[TZ]:J.ZERO,[AZ]:J.ONE,[SZ]:J.SRC_COLOR,[vZ]:J.SRC_ALPHA,[gZ]:J.SRC_ALPHA_SATURATE,[xZ]:J.DST_COLOR,[fZ]:J.DST_ALPHA,[jZ]:J.ONE_MINUS_SRC_COLOR,[yZ]:J.ONE_MINUS_SRC_ALPHA,[bZ]:J.ONE_MINUS_DST_COLOR,[hZ]:J.ONE_MINUS_DST_ALPHA,[pZ]:J.CONSTANT_COLOR,[lZ]:J.ONE_MINUS_CONSTANT_COLOR,[dZ]:J.CONSTANT_ALPHA,[mZ]:J.ONE_MINUS_CONSTANT_ALPHA};function y0(j,G0,$0,q0,e,i,D0,P0,e0,J8){if(j===$7){if(k===!0)w0(J.BLEND),k=!1;return}if(k===!1)K0(J.BLEND),k=!0;if(j!==CZ){if(j!==O||J8!==L){if(N!==K9||C!==K9)J.blendEquation(J.FUNC_ADD),N=K9,C=K9;if(J8)switch(j){case r9:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case V6:J.blendFunc(J.ONE,J.ONE);break;case pQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case lQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case r9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case V6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case pQ:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lQ:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}B=null,D=null,I=null,_=null,P.set(0,0,0),y=0,O=j,L=J8}return}if(e=e||G0,i=i||$0,D0=D0||q0,G0!==N||e!==C)J.blendEquationSeparate(T[G0],T[e]),N=G0,C=e;if($0!==B||q0!==D||i!==I||D0!==_)J.blendFuncSeparate($8[$0],$8[q0],$8[i],$8[D0]),B=$0,D=q0,I=i,_=D0;if(P0.equals(P)===!1||e0!==y)J.blendColor(P0.r,P0.g,P0.b,e0),P.copy(P0),y=e0;O=j,L=!1}function v0(j,G0){j.side===b8?w0(J.CULL_FACE):K0(J.CULL_FACE);let $0=j.side===x8;if(G0)$0=!$0;M0($0),j.blending===r9&&j.transparent===!1?y0($7):y0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),Y.setFunc(j.depthFunc),Y.setTest(j.depthTest),Y.setMask(j.depthWrite),H.setMask(j.colorWrite);let q0=j.stencilWrite;if(X.setTest(q0),q0)X.setMask(j.stencilWriteMask),X.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),X.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);A0(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?K0(J.SAMPLE_ALPHA_TO_COVERAGE):w0(J.SAMPLE_ALPHA_TO_COVERAGE)}function M0(j){if(z!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);z=j}}function K8(j){if(j!==VZ){if(K0(J.CULL_FACE),j!==S)if(j===bQ)J.cullFace(J.BACK);else if(j===BZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else w0(J.CULL_FACE);S=j}function _0(j){if(j!==p){if(v)J.lineWidth(j);p=j}}function A0(j,G0,$0){if(j){if(K0(J.POLYGON_OFFSET_FILL),n!==G0||m!==$0)J.polygonOffset(G0,$0),n=G0,m=$0}else w0(J.POLYGON_OFFSET_FILL)}function _8(j){if(j)K0(J.SCISSOR_TEST);else w0(J.SCISSOR_TEST)}function Z0(j){if(j===void 0)j=J.TEXTURE0+f-1;if(Q0!==j)J.activeTexture(j),Q0=j}function a0(j,G0,$0){if($0===void 0)if(Q0===null)$0=J.TEXTURE0+f-1;else $0=Q0;let q0=t[$0];if(q0===void 0)q0={type:void 0,texture:void 0},t[$0]=q0;if(q0.type!==j||q0.texture!==G0){if(Q0!==$0)J.activeTexture($0),Q0=$0;J.bindTexture(j,G0||X0[j]),q0.type=j,q0.texture=G0}}function w(){let j=t[Q0];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function M(){try{J.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function h(){try{J.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function o(){try{J.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function a(){try{J.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function c(){try{J.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function O0(){try{J.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function r(){try{J.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function H0(){try{J.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function L0(){try{J.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function J0(){try{J.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Y0(j){if(s0.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),s0.copy(j)}function C0(j){if(g0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),g0.copy(j)}function V0(j,G0){let $0=U.get(G0);if($0===void 0)$0=new WeakMap,U.set(G0,$0);let q0=$0.get(j);if(q0===void 0)q0=J.getUniformBlockIndex(G0,j.name),$0.set(j,q0)}function U0(j,G0){let q0=U.get(G0).get(j);if(K.get(G0)!==q0)J.uniformBlockBinding(G0,q0,j.__bindingPointIndex),K.set(G0,q0)}function l0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),G={},Q0=null,t={},E={},q=new WeakMap,F=[],R=null,k=!1,O=null,N=null,B=null,D=null,C=null,I=null,_=null,P=new T0(0,0,0),y=0,L=!1,z=null,S=null,p=null,n=null,m=null,s0.set(0,0,J.canvas.width,J.canvas.height),g0.set(0,0,J.canvas.width,J.canvas.height),H.reset(),Y.reset(),X.reset()}return{buffers:{color:H,depth:Y,stencil:X},enable:K0,disable:w0,bindFramebuffer:x0,drawBuffers:I0,useProgram:B8,setBlending:y0,setMaterial:v0,setFlipSided:M0,setCullFace:K8,setLineWidth:_0,setPolygonOffset:A0,setScissorTest:_8,activeTexture:Z0,bindTexture:a0,unbindTexture:w,compressedTexImage2D:M,compressedTexImage3D:h,texImage2D:L0,texImage3D:J0,updateUBOMapping:V0,uniformBlockBinding:U0,texStorage2D:r,texStorage3D:H0,texSubImage2D:o,texSubImage3D:a,compressedTexSubImage2D:c,compressedTexSubImage3D:O0,scissor:Y0,viewport:C0,reset:l0}}function eE(J,Q,$,W,Z,H,Y){let X=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,K=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new F0,G=new WeakMap,E,q=new WeakMap,F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function R(w,M){return F?new OffscreenCanvas(w,M):Y9("canvas")}function k(w,M,h){let o=1,a=a0(w);if(a.width>h||a.height>h)o=h/Math.max(a.width,a.height);if(o<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let c=Math.floor(o*a.width),O0=Math.floor(o*a.height);if(E===void 0)E=R(c,O0);let r=M?R(c,O0):E;return r.width=c,r.height=O0,r.getContext("2d").drawImage(w,0,0,c,O0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+a.width+"x"+a.height+") to ("+c+"x"+O0+")."),r}else{if("data"in w)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+a.width+"x"+a.height+").");return w}return w}function O(w){return w.generateMipmaps}function N(w){J.generateMipmap(w)}function B(w){if(w.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function D(w,M,h,o,a=!1){if(w!==null){if(J[w]!==void 0)return J[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let c=M;if(M===J.RED){if(h===J.FLOAT)c=J.R32F;if(h===J.HALF_FLOAT)c=J.R16F;if(h===J.UNSIGNED_BYTE)c=J.R8}if(M===J.RED_INTEGER){if(h===J.UNSIGNED_BYTE)c=J.R8UI;if(h===J.UNSIGNED_SHORT)c=J.R16UI;if(h===J.UNSIGNED_INT)c=J.R32UI;if(h===J.BYTE)c=J.R8I;if(h===J.SHORT)c=J.R16I;if(h===J.INT)c=J.R32I}if(M===J.RG){if(h===J.FLOAT)c=J.RG32F;if(h===J.HALF_FLOAT)c=J.RG16F;if(h===J.UNSIGNED_BYTE)c=J.RG8}if(M===J.RG_INTEGER){if(h===J.UNSIGNED_BYTE)c=J.RG8UI;if(h===J.UNSIGNED_SHORT)c=J.RG16UI;if(h===J.UNSIGNED_INT)c=J.RG32UI;if(h===J.BYTE)c=J.RG8I;if(h===J.SHORT)c=J.RG16I;if(h===J.INT)c=J.RG32I}if(M===J.RGB_INTEGER){if(h===J.UNSIGNED_BYTE)c=J.RGB8UI;if(h===J.UNSIGNED_SHORT)c=J.RGB16UI;if(h===J.UNSIGNED_INT)c=J.RGB32UI;if(h===J.BYTE)c=J.RGB8I;if(h===J.SHORT)c=J.RGB16I;if(h===J.INT)c=J.RGB32I}if(M===J.RGBA_INTEGER){if(h===J.UNSIGNED_BYTE)c=J.RGBA8UI;if(h===J.UNSIGNED_SHORT)c=J.RGBA16UI;if(h===J.UNSIGNED_INT)c=J.RGBA32UI;if(h===J.BYTE)c=J.RGBA8I;if(h===J.SHORT)c=J.RGBA16I;if(h===J.INT)c=J.RGBA32I}if(M===J.RGB){if(h===J.UNSIGNED_INT_5_9_9_9_REV)c=J.RGB9_E5;if(h===J.UNSIGNED_INT_10F_11F_11F_REV)c=J.R11F_G11F_B10F}if(M===J.RGBA){let O0=a?C$:i0.getTransfer(o);if(h===J.FLOAT)c=J.RGBA32F;if(h===J.HALF_FLOAT)c=J.RGBA16F;if(h===J.UNSIGNED_BYTE)c=O0===U8?J.SRGB8_ALPHA8:J.RGBA8;if(h===J.UNSIGNED_SHORT_4_4_4_4)c=J.RGBA4;if(h===J.UNSIGNED_SHORT_5_5_5_1)c=J.RGB5_A1}if(c===J.R16F||c===J.R32F||c===J.RG16F||c===J.RG32F||c===J.RGBA16F||c===J.RGBA32F)Q.get("EXT_color_buffer_float");return c}function C(w,M){let h;if(w){if(M===null||M===q9||M===N9)h=J.DEPTH24_STENCIL8;else if(M===W7)h=J.DEPTH32F_STENCIL8;else if(M===J1)h=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===q9||M===N9)h=J.DEPTH_COMPONENT24;else if(M===W7)h=J.DEPTH_COMPONENT32F;else if(M===J1)h=J.DEPTH_COMPONENT16;return h}function I(w,M){if(O(w)===!0||w.isFramebufferTexture&&w.minFilter!==l6&&w.minFilter!==E6)return Math.log2(Math.max(M.width,M.height))+1;else if(w.mipmaps!==void 0&&w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return M.mipmaps.length;else return 1}function _(w){let M=w.target;if(M.removeEventListener("dispose",_),y(M),M.isVideoTexture)G.delete(M)}function P(w){let M=w.target;M.removeEventListener("dispose",P),z(M)}function y(w){let M=W.get(w);if(M.__webglInit===void 0)return;let h=w.source,o=q.get(h);if(o){let a=o[M.__cacheKey];if(a.usedTimes--,a.usedTimes===0)L(w);if(Object.keys(o).length===0)q.delete(h)}W.remove(w)}function L(w){let M=W.get(w);J.deleteTexture(M.__webglTexture);let h=w.source,o=q.get(h);delete o[M.__cacheKey],Y.memory.textures--}function z(w){let M=W.get(w);if(w.depthTexture)w.depthTexture.dispose(),W.remove(w.depthTexture);if(w.isWebGLCubeRenderTarget)for(let o=0;o<6;o++){if(Array.isArray(M.__webglFramebuffer[o]))for(let a=0;a<M.__webglFramebuffer[o].length;a++)J.deleteFramebuffer(M.__webglFramebuffer[o][a]);else J.deleteFramebuffer(M.__webglFramebuffer[o]);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer[o])}else{if(Array.isArray(M.__webglFramebuffer))for(let o=0;o<M.__webglFramebuffer.length;o++)J.deleteFramebuffer(M.__webglFramebuffer[o]);else J.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)J.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)J.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let o=0;o<M.__webglColorRenderbuffer.length;o++)if(M.__webglColorRenderbuffer[o])J.deleteRenderbuffer(M.__webglColorRenderbuffer[o])}if(M.__webglDepthRenderbuffer)J.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let h=w.textures;for(let o=0,a=h.length;o<a;o++){let c=W.get(h[o]);if(c.__webglTexture)J.deleteTexture(c.__webglTexture),Y.memory.textures--;W.remove(h[o])}W.remove(w)}let S=0;function p(){S=0}function n(){let w=S;if(w>=Z.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+Z.maxTextures);return S+=1,w}function m(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function f(w,M){let h=W.get(w);if(w.isVideoTexture)_8(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&h.__version!==w.version){let o=w.image;if(o===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(o.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X0(h,w,M);return}}else if(w.isExternalTexture)h.__webglTexture=w.sourceTexture?w.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,h.__webglTexture,J.TEXTURE0+M)}function v(w,M){let h=W.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&h.__version!==w.version){X0(h,w,M);return}$.bindTexture(J.TEXTURE_2D_ARRAY,h.__webglTexture,J.TEXTURE0+M)}function u(w,M){let h=W.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&h.__version!==w.version){X0(h,w,M);return}$.bindTexture(J.TEXTURE_3D,h.__webglTexture,J.TEXTURE0+M)}function b(w,M){let h=W.get(w);if(w.version>0&&h.__version!==w.version){K0(h,w,M);return}$.bindTexture(J.TEXTURE_CUBE_MAP,h.__webglTexture,J.TEXTURE0+M)}let Q0={[p6]:J.REPEAT,[KJ]:J.CLAMP_TO_EDGE,[UJ]:J.MIRRORED_REPEAT},t={[l6]:J.NEAREST,[GJ]:J.NEAREST_MIPMAP_NEAREST,[z7]:J.NEAREST_MIPMAP_LINEAR,[E6]:J.LINEAR,[E9]:J.LINEAR_MIPMAP_NEAREST,[q6]:J.LINEAR_MIPMAP_LINEAR},R0={[E5]:J.NEVER,[M5]:J.ALWAYS,[q5]:J.LESS,[w$]:J.LEQUAL,[N5]:J.EQUAL,[R5]:J.GEQUAL,[O5]:J.GREATER,[F5]:J.NOTEQUAL};function z0(w,M){if(M.type===W7&&Q.has("OES_texture_float_linear")===!1&&(M.magFilter===E6||M.magFilter===E9||M.magFilter===z7||M.magFilter===q6||M.minFilter===E6||M.minFilter===E9||M.minFilter===z7||M.minFilter===q6))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(w,J.TEXTURE_WRAP_S,Q0[M.wrapS]),J.texParameteri(w,J.TEXTURE_WRAP_T,Q0[M.wrapT]),w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texParameteri(w,J.TEXTURE_WRAP_R,Q0[M.wrapR]);if(J.texParameteri(w,J.TEXTURE_MAG_FILTER,t[M.magFilter]),J.texParameteri(w,J.TEXTURE_MIN_FILTER,t[M.minFilter]),M.compareFunction)J.texParameteri(w,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(w,J.TEXTURE_COMPARE_FUNC,R0[M.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===l6)return;if(M.minFilter!==z7&&M.minFilter!==q6)return;if(M.type===W7&&Q.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||W.get(M).__currentAnisotropy){let h=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(w,h.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,Z.getMaxAnisotropy())),W.get(M).__currentAnisotropy=M.anisotropy}}}function s0(w,M){let h=!1;if(w.__webglInit===void 0)w.__webglInit=!0,M.addEventListener("dispose",_);let o=M.source,a=q.get(o);if(a===void 0)a={},q.set(o,a);let c=m(M);if(c!==w.__cacheKey){if(a[c]===void 0)a[c]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,h=!0;a[c].usedTimes++;let O0=a[w.__cacheKey];if(O0!==void 0){if(a[w.__cacheKey].usedTimes--,O0.usedTimes===0)L(M)}w.__cacheKey=c,w.__webglTexture=a[c].texture}return h}function g0(w,M,h){return Math.floor(Math.floor(w/h)/M)}function s(w,M,h,o){let c=w.updateRanges;if(c.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,M.width,M.height,h,o,M.data);else{c.sort((J0,Y0)=>J0.start-Y0.start);let O0=0;for(let J0=1;J0<c.length;J0++){let Y0=c[O0],C0=c[J0],V0=Y0.start+Y0.count,U0=g0(C0.start,M.width,4),l0=g0(Y0.start,M.width,4);if(C0.start<=V0+1&&U0===l0&&g0(C0.start+C0.count-1,M.width,4)===U0)Y0.count=Math.max(Y0.count,C0.start+C0.count-Y0.start);else++O0,c[O0]=C0}c.length=O0+1;let r=J.getParameter(J.UNPACK_ROW_LENGTH),H0=J.getParameter(J.UNPACK_SKIP_PIXELS),L0=J.getParameter(J.UNPACK_SKIP_ROWS);J.pixelStorei(J.UNPACK_ROW_LENGTH,M.width);for(let J0=0,Y0=c.length;J0<Y0;J0++){let C0=c[J0],V0=Math.floor(C0.start/4),U0=Math.ceil(C0.count/4),l0=V0%M.width,j=Math.floor(V0/M.width),G0=U0,$0=1;J.pixelStorei(J.UNPACK_SKIP_PIXELS,l0),J.pixelStorei(J.UNPACK_SKIP_ROWS,j),$.texSubImage2D(J.TEXTURE_2D,0,l0,j,G0,1,h,o,M.data)}w.clearUpdateRanges(),J.pixelStorei(J.UNPACK_ROW_LENGTH,r),J.pixelStorei(J.UNPACK_SKIP_PIXELS,H0),J.pixelStorei(J.UNPACK_SKIP_ROWS,L0)}}function X0(w,M,h){let o=J.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)o=J.TEXTURE_2D_ARRAY;if(M.isData3DTexture)o=J.TEXTURE_3D;let a=s0(w,M),c=M.source;$.bindTexture(o,w.__webglTexture,J.TEXTURE0+h);let O0=W.get(c);if(c.version!==O0.__version||a===!0){$.activeTexture(J.TEXTURE0+h);let r=i0.getPrimaries(i0.workingColorSpace),H0=M.colorSpace===w7?null:i0.getPrimaries(M.colorSpace),L0=M.colorSpace===w7||r===H0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,L0);let J0=k(M.image,!1,Z.maxTextureSize);J0=Z0(M,J0);let Y0=H.convert(M.format,M.colorSpace),C0=H.convert(M.type),V0=D(M.internalFormat,Y0,C0,M.colorSpace,M.isVideoTexture);z0(o,M);let U0,l0=M.mipmaps,j=M.isVideoTexture!==!0,G0=O0.__version===void 0||a===!0,$0=c.dataReady,q0=I(M,J0);if(M.isDepthTexture){if(V0=C(M.format===Q1,M.type),G0)if(j)$.texStorage2D(J.TEXTURE_2D,1,V0,J0.width,J0.height);else $.texImage2D(J.TEXTURE_2D,0,V0,J0.width,J0.height,0,Y0,C0,null)}else if(M.isDataTexture)if(l0.length>0){if(j&&G0)$.texStorage2D(J.TEXTURE_2D,q0,V0,l0[0].width,l0[0].height);for(let e=0,i=l0.length;e<i;e++)if(U0=l0[e],j){if($0)$.texSubImage2D(J.TEXTURE_2D,e,0,0,U0.width,U0.height,Y0,C0,U0.data)}else $.texImage2D(J.TEXTURE_2D,e,V0,U0.width,U0.height,0,Y0,C0,U0.data);M.generateMipmaps=!1}else if(j){if(G0)$.texStorage2D(J.TEXTURE_2D,q0,V0,J0.width,J0.height);if($0)s(M,J0,Y0,C0)}else $.texImage2D(J.TEXTURE_2D,0,V0,J0.width,J0.height,0,Y0,C0,J0.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(j&&G0)$.texStorage3D(J.TEXTURE_2D_ARRAY,q0,V0,l0[0].width,l0[0].height,J0.depth);for(let e=0,i=l0.length;e<i;e++)if(U0=l0[e],M.format!==z6)if(Y0!==null)if(j){if($0)if(M.layerUpdates.size>0){let D0=WW(U0.width,U0.height,M.format,M.type);for(let P0 of M.layerUpdates){let e0=U0.data.subarray(P0*D0/U0.data.BYTES_PER_ELEMENT,(P0+1)*D0/U0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,e,0,0,P0,U0.width,U0.height,1,Y0,e0)}M.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,e,0,0,0,U0.width,U0.height,J0.depth,Y0,U0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,e,V0,U0.width,U0.height,J0.depth,0,U0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(j){if($0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,e,0,0,0,U0.width,U0.height,J0.depth,Y0,C0,U0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,e,V0,U0.width,U0.height,J0.depth,0,Y0,C0,U0.data)}else{if(j&&G0)$.texStorage2D(J.TEXTURE_2D,q0,V0,l0[0].width,l0[0].height);for(let e=0,i=l0.length;e<i;e++)if(U0=l0[e],M.format!==z6)if(Y0!==null)if(j){if($0)$.compressedTexSubImage2D(J.TEXTURE_2D,e,0,0,U0.width,U0.height,Y0,U0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,e,V0,U0.width,U0.height,0,U0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(j){if($0)$.texSubImage2D(J.TEXTURE_2D,e,0,0,U0.width,U0.height,Y0,C0,U0.data)}else $.texImage2D(J.TEXTURE_2D,e,V0,U0.width,U0.height,0,Y0,C0,U0.data)}else if(M.isDataArrayTexture)if(j){if(G0)$.texStorage3D(J.TEXTURE_2D_ARRAY,q0,V0,J0.width,J0.height,J0.depth);if($0)if(M.layerUpdates.size>0){let e=WW(J0.width,J0.height,M.format,M.type);for(let i of M.layerUpdates){let D0=J0.data.subarray(i*e/J0.data.BYTES_PER_ELEMENT,(i+1)*e/J0.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,i,J0.width,J0.height,1,Y0,C0,D0)}M.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,J0.width,J0.height,J0.depth,Y0,C0,J0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,V0,J0.width,J0.height,J0.depth,0,Y0,C0,J0.data);else if(M.isData3DTexture)if(j){if(G0)$.texStorage3D(J.TEXTURE_3D,q0,V0,J0.width,J0.height,J0.depth);if($0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,J0.width,J0.height,J0.depth,Y0,C0,J0.data)}else $.texImage3D(J.TEXTURE_3D,0,V0,J0.width,J0.height,J0.depth,0,Y0,C0,J0.data);else if(M.isFramebufferTexture){if(G0)if(j)$.texStorage2D(J.TEXTURE_2D,q0,V0,J0.width,J0.height);else{let{width:e,height:i}=J0;for(let D0=0;D0<q0;D0++)$.texImage2D(J.TEXTURE_2D,D0,V0,e,i,0,Y0,C0,null),e>>=1,i>>=1}}else if(l0.length>0){if(j&&G0){let e=a0(l0[0]);$.texStorage2D(J.TEXTURE_2D,q0,V0,e.width,e.height)}for(let e=0,i=l0.length;e<i;e++)if(U0=l0[e],j){if($0)$.texSubImage2D(J.TEXTURE_2D,e,0,0,Y0,C0,U0)}else $.texImage2D(J.TEXTURE_2D,e,V0,Y0,C0,U0);M.generateMipmaps=!1}else if(j){if(G0){let e=a0(J0);$.texStorage2D(J.TEXTURE_2D,q0,V0,e.width,e.height)}if($0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,Y0,C0,J0)}else $.texImage2D(J.TEXTURE_2D,0,V0,Y0,C0,J0);if(O(M))N(o);if(O0.__version=c.version,M.onUpdate)M.onUpdate(M)}w.__version=M.version}function K0(w,M,h){if(M.image.length!==6)return;let o=s0(w,M),a=M.source;$.bindTexture(J.TEXTURE_CUBE_MAP,w.__webglTexture,J.TEXTURE0+h);let c=W.get(a);if(a.version!==c.__version||o===!0){$.activeTexture(J.TEXTURE0+h);let O0=i0.getPrimaries(i0.workingColorSpace),r=M.colorSpace===w7?null:i0.getPrimaries(M.colorSpace),H0=M.colorSpace===w7||O0===r?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,H0);let L0=M.isCompressedTexture||M.image[0].isCompressedTexture,J0=M.image[0]&&M.image[0].isDataTexture,Y0=[];for(let i=0;i<6;i++){if(!L0&&!J0)Y0[i]=k(M.image[i],!0,Z.maxCubemapSize);else Y0[i]=J0?M.image[i].image:M.image[i];Y0[i]=Z0(M,Y0[i])}let C0=Y0[0],V0=H.convert(M.format,M.colorSpace),U0=H.convert(M.type),l0=D(M.internalFormat,V0,U0,M.colorSpace),j=M.isVideoTexture!==!0,G0=c.__version===void 0||o===!0,$0=a.dataReady,q0=I(M,C0);z0(J.TEXTURE_CUBE_MAP,M);let e;if(L0){if(j&&G0)$.texStorage2D(J.TEXTURE_CUBE_MAP,q0,l0,C0.width,C0.height);for(let i=0;i<6;i++){e=Y0[i].mipmaps;for(let D0=0;D0<e.length;D0++){let P0=e[D0];if(M.format!==z6)if(V0!==null)if(j){if($0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,D0,0,0,P0.width,P0.height,V0,P0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,D0,l0,P0.width,P0.height,0,P0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(j){if($0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,D0,0,0,P0.width,P0.height,V0,U0,P0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,D0,l0,P0.width,P0.height,0,V0,U0,P0.data)}}}else{if(e=M.mipmaps,j&&G0){if(e.length>0)q0++;let i=a0(Y0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,q0,l0,i.width,i.height)}for(let i=0;i<6;i++)if(J0){if(j){if($0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,0,0,Y0[i].width,Y0[i].height,V0,U0,Y0[i].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,l0,Y0[i].width,Y0[i].height,0,V0,U0,Y0[i].data);for(let D0=0;D0<e.length;D0++){let e0=e[D0].image[i].image;if(j){if($0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,D0+1,0,0,e0.width,e0.height,V0,U0,e0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,D0+1,l0,e0.width,e0.height,0,V0,U0,e0.data)}}else{if(j){if($0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,0,0,V0,U0,Y0[i])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,l0,V0,U0,Y0[i]);for(let D0=0;D0<e.length;D0++){let P0=e[D0];if(j){if($0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,D0+1,0,0,V0,U0,P0.image[i])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+i,D0+1,l0,V0,U0,P0.image[i])}}}if(O(M))N(J.TEXTURE_CUBE_MAP);if(c.__version=a.version,M.onUpdate)M.onUpdate(M)}w.__version=M.version}function w0(w,M,h,o,a,c){let O0=H.convert(h.format,h.colorSpace),r=H.convert(h.type),H0=D(h.internalFormat,O0,r,h.colorSpace),L0=W.get(M),J0=W.get(h);if(J0.__renderTarget=M,!L0.__hasExternalTextures){let Y0=Math.max(1,M.width>>c),C0=Math.max(1,M.height>>c);if(a===J.TEXTURE_3D||a===J.TEXTURE_2D_ARRAY)$.texImage3D(a,c,H0,Y0,C0,M.depth,0,O0,r,null);else $.texImage2D(a,c,H0,Y0,C0,0,O0,r,null)}if($.bindFramebuffer(J.FRAMEBUFFER,w),A0(M))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,o,a,J0.__webglTexture,0,_0(M));else if(a===J.TEXTURE_2D||a>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,o,a,J0.__webglTexture,c);$.bindFramebuffer(J.FRAMEBUFFER,null)}function x0(w,M,h){if(J.bindRenderbuffer(J.RENDERBUFFER,w),M.depthBuffer){let o=M.depthTexture,a=o&&o.isDepthTexture?o.type:null,c=C(M.stencilBuffer,a),O0=M.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,r=_0(M);if(A0(M))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,r,c,M.width,M.height);else if(h)J.renderbufferStorageMultisample(J.RENDERBUFFER,r,c,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,c,M.width,M.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,O0,J.RENDERBUFFER,w)}else{let o=M.textures;for(let a=0;a<o.length;a++){let c=o[a],O0=H.convert(c.format,c.colorSpace),r=H.convert(c.type),H0=D(c.internalFormat,O0,r,c.colorSpace),L0=_0(M);if(h&&A0(M)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,L0,H0,M.width,M.height);else if(A0(M))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,L0,H0,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,H0,M.width,M.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function I0(w,M){if(M&&M.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let o=W.get(M.depthTexture);if(o.__renderTarget=M,!o.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0;f(M.depthTexture,0);let a=o.__webglTexture,c=_0(M);if(M.depthTexture.format===EJ)if(A0(M))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,a,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,a,0);else if(M.depthTexture.format===Q1)if(A0(M))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,a,0,c);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,a,0);else throw Error("Unknown depthTexture format")}function B8(w){let M=W.get(w),h=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let o=w.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(o){let a=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,o.removeEventListener("dispose",a)};o.addEventListener("dispose",a),M.__depthDisposeCallback=a}M.__boundDepthTexture=o}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(h)throw Error("target.depthTexture not supported in Cube render targets");let o=w.texture.mipmaps;if(o&&o.length>0)I0(M.__webglFramebuffer[0],w);else I0(M.__webglFramebuffer,w)}else if(h){M.__webglDepthbuffer=[];for(let o=0;o<6;o++)if($.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[o]),M.__webglDepthbuffer[o]===void 0)M.__webglDepthbuffer[o]=J.createRenderbuffer(),x0(M.__webglDepthbuffer[o],w,!1);else{let a=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,c=M.__webglDepthbuffer[o];J.bindRenderbuffer(J.RENDERBUFFER,c),J.framebufferRenderbuffer(J.FRAMEBUFFER,a,J.RENDERBUFFER,c)}}else{let o=w.texture.mipmaps;if(o&&o.length>0)$.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=J.createRenderbuffer(),x0(M.__webglDepthbuffer,w,!1);else{let a=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,c=M.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,c),J.framebufferRenderbuffer(J.FRAMEBUFFER,a,J.RENDERBUFFER,c)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function T(w,M,h){let o=W.get(w);if(M!==void 0)w0(o.__webglFramebuffer,w,w.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(h!==void 0)B8(w)}function $8(w){let M=w.texture,h=W.get(w),o=W.get(M);w.addEventListener("dispose",P);let a=w.textures,c=w.isWebGLCubeRenderTarget===!0,O0=a.length>1;if(!O0){if(o.__webglTexture===void 0)o.__webglTexture=J.createTexture();o.__version=M.version,Y.memory.textures++}if(c){h.__webglFramebuffer=[];for(let r=0;r<6;r++)if(M.mipmaps&&M.mipmaps.length>0){h.__webglFramebuffer[r]=[];for(let H0=0;H0<M.mipmaps.length;H0++)h.__webglFramebuffer[r][H0]=J.createFramebuffer()}else h.__webglFramebuffer[r]=J.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){h.__webglFramebuffer=[];for(let r=0;r<M.mipmaps.length;r++)h.__webglFramebuffer[r]=J.createFramebuffer()}else h.__webglFramebuffer=J.createFramebuffer();if(O0)for(let r=0,H0=a.length;r<H0;r++){let L0=W.get(a[r]);if(L0.__webglTexture===void 0)L0.__webglTexture=J.createTexture(),Y.memory.textures++}if(w.samples>0&&A0(w)===!1){h.__webglMultisampledFramebuffer=J.createFramebuffer(),h.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,h.__webglMultisampledFramebuffer);for(let r=0;r<a.length;r++){let H0=a[r];h.__webglColorRenderbuffer[r]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,h.__webglColorRenderbuffer[r]);let L0=H.convert(H0.format,H0.colorSpace),J0=H.convert(H0.type),Y0=D(H0.internalFormat,L0,J0,H0.colorSpace,w.isXRRenderTarget===!0),C0=_0(w);J.renderbufferStorageMultisample(J.RENDERBUFFER,C0,Y0,w.width,w.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+r,J.RENDERBUFFER,h.__webglColorRenderbuffer[r])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),w.depthBuffer)h.__webglDepthRenderbuffer=J.createRenderbuffer(),x0(h.__webglDepthRenderbuffer,w,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(c){$.bindTexture(J.TEXTURE_CUBE_MAP,o.__webglTexture),z0(J.TEXTURE_CUBE_MAP,M);for(let r=0;r<6;r++)if(M.mipmaps&&M.mipmaps.length>0)for(let H0=0;H0<M.mipmaps.length;H0++)w0(h.__webglFramebuffer[r][H0],w,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+r,H0);else w0(h.__webglFramebuffer[r],w,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);if(O(M))N(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(O0){for(let r=0,H0=a.length;r<H0;r++){let L0=a[r],J0=W.get(L0),Y0=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)Y0=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(Y0,J0.__webglTexture),z0(Y0,L0),w0(h.__webglFramebuffer,w,L0,J.COLOR_ATTACHMENT0+r,Y0,0),O(L0))N(Y0)}$.unbindTexture()}else{let r=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)r=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(r,o.__webglTexture),z0(r,M),M.mipmaps&&M.mipmaps.length>0)for(let H0=0;H0<M.mipmaps.length;H0++)w0(h.__webglFramebuffer[H0],w,M,J.COLOR_ATTACHMENT0,r,H0);else w0(h.__webglFramebuffer,w,M,J.COLOR_ATTACHMENT0,r,0);if(O(M))N(r);$.unbindTexture()}if(w.depthBuffer)B8(w)}function y0(w){let M=w.textures;for(let h=0,o=M.length;h<o;h++){let a=M[h];if(O(a)){let c=B(w),O0=W.get(a).__webglTexture;$.bindTexture(c,O0),N(c),$.unbindTexture()}}}let v0=[],M0=[];function K8(w){if(w.samples>0){if(A0(w)===!1){let{textures:M,width:h,height:o}=w,a=J.COLOR_BUFFER_BIT,c=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,O0=W.get(w),r=M.length>1;if(r)for(let L0=0;L0<M.length;L0++)$.bindFramebuffer(J.FRAMEBUFFER,O0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+L0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,O0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+L0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,O0.__webglMultisampledFramebuffer);let H0=w.texture.mipmaps;if(H0&&H0.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,O0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,O0.__webglFramebuffer);for(let L0=0;L0<M.length;L0++){if(w.resolveDepthBuffer){if(w.depthBuffer)a|=J.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)a|=J.STENCIL_BUFFER_BIT}if(r){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,O0.__webglColorRenderbuffer[L0]);let J0=W.get(M[L0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,J0,0)}if(J.blitFramebuffer(0,0,h,o,0,0,h,o,a,J.NEAREST),K===!0){if(v0.length=0,M0.length=0,v0.push(J.COLOR_ATTACHMENT0+L0),w.depthBuffer&&w.resolveDepthBuffer===!1)v0.push(c),M0.push(c),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,M0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,v0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),r)for(let L0=0;L0<M.length;L0++){$.bindFramebuffer(J.FRAMEBUFFER,O0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+L0,J.RENDERBUFFER,O0.__webglColorRenderbuffer[L0]);let J0=W.get(M[L0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,O0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+L0,J.TEXTURE_2D,J0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,O0.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&K){let M=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[M])}}}function _0(w){return Math.min(Z.maxSamples,w.samples)}function A0(w){let M=W.get(w);return w.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function _8(w){let M=Y.render.frame;if(G.get(w)!==M)G.set(w,M),w.update()}function Z0(w,M){let{colorSpace:h,format:o,type:a}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return M;if(h!==g8&&h!==w7)if(i0.getTransfer(h)===U8){if(o!==z6||a!==B6)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",h);return M}function a0(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)U.width=w.naturalWidth||w.width,U.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)U.width=w.displayWidth,U.height=w.displayHeight;else U.width=w.width,U.height=w.height;return U}this.allocateTextureUnit=n,this.resetTextureUnits=p,this.setTexture2D=f,this.setTexture2DArray=v,this.setTexture3D=u,this.setTextureCube=b,this.rebindTextures=T,this.setupRenderTarget=$8,this.updateRenderTargetMipmap=y0,this.updateMultisampleRenderTarget=K8,this.setupDepthRenderbuffer=B8,this.setupFrameBufferTexture=w0,this.useMultisampledRTT=A0}function Jq(J,Q){function $(W,Z=w7){let H,Y=i0.getTransfer(Z);if(W===B6)return J.UNSIGNED_BYTE;if(W===mQ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===uQ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===$5)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===W5)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===J5)return J.BYTE;if(W===Q5)return J.SHORT;if(W===J1)return J.UNSIGNED_SHORT;if(W===dQ)return J.INT;if(W===q9)return J.UNSIGNED_INT;if(W===W7)return J.FLOAT;if(W===C7)return J.HALF_FLOAT;if(W===Z5)return J.ALPHA;if(W===H5)return J.RGB;if(W===z6)return J.RGBA;if(W===EJ)return J.DEPTH_COMPONENT;if(W===Q1)return J.DEPTH_STENCIL;if(W===Y5)return J.RED;if(W===cQ)return J.RED_INTEGER;if(W===X5)return J.RG;if(W===nQ)return J.RG_INTEGER;if(W===sQ)return J.RGBA_INTEGER;if(W===qJ||W===NJ||W===OJ||W===FJ)if(Y===U8)if(H=Q.get("WEBGL_compressed_texture_s3tc_srgb"),H!==null){if(W===qJ)return H.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===NJ)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===OJ)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===FJ)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(H=Q.get("WEBGL_compressed_texture_s3tc"),H!==null){if(W===qJ)return H.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===NJ)return H.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===OJ)return H.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===FJ)return H.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===oQ||W===iQ||W===aQ||W===rQ)if(H=Q.get("WEBGL_compressed_texture_pvrtc"),H!==null){if(W===oQ)return H.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===iQ)return H.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===aQ)return H.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===rQ)return H.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===tQ||W===eQ||W===J$)if(H=Q.get("WEBGL_compressed_texture_etc"),H!==null){if(W===tQ||W===eQ)return Y===U8?H.COMPRESSED_SRGB8_ETC2:H.COMPRESSED_RGB8_ETC2;if(W===J$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:H.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(W===Q$||W===$$||W===W$||W===Z$||W===H$||W===Y$||W===X$||W===K$||W===U$||W===G$||W===E$||W===q$||W===N$||W===O$)if(H=Q.get("WEBGL_compressed_texture_astc"),H!==null){if(W===Q$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:H.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===$$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:H.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===W$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:H.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===Z$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:H.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===H$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:H.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===Y$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:H.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===X$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:H.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===K$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:H.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===U$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:H.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===G$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:H.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===E$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:H.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===q$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:H.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===N$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:H.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===O$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:H.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===F$||W===R$||W===M$)if(H=Q.get("EXT_texture_compression_bptc"),H!==null){if(W===F$)return Y===U8?H.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:H.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===R$)return H.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===M$)return H.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===k$||W===D$||W===L$||W===V$)if(H=Q.get("EXT_texture_compression_rgtc"),H!==null){if(W===k$)return H.COMPRESSED_RED_RGTC1_EXT;if(W===D$)return H.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===L$)return H.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===V$)return H.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===N9)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var Qq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$q=`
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

}`;class UH{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new TJ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new l8({vertexShader:Qq,fragmentShader:$q,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new q8(new m6(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GH extends Z7{constructor(J,Q){super();let $=this,W=null,Z=1,H=null,Y="local-floor",X=1,K=null,U=null,G=null,E=null,q=null,F=null,R=typeof XRWebGLBinding<"u",k=new UH,O={},N=Q.getContextAttributes(),B=null,D=null,C=[],I=[],_=new F0,P=null,y=new C8;y.viewport=new r0;let L=new C8;L.viewport=new r0;let z=[y,L],S=new JW,p=null,n=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(s){let X0=C[s];if(X0===void 0)X0=new Z1,C[s]=X0;return X0.getTargetRaySpace()},this.getControllerGrip=function(s){let X0=C[s];if(X0===void 0)X0=new Z1,C[s]=X0;return X0.getGripSpace()},this.getHand=function(s){let X0=C[s];if(X0===void 0)X0=new Z1,C[s]=X0;return X0.getHandSpace()};function m(s){let X0=I.indexOf(s.inputSource);if(X0===-1)return;let K0=C[X0];if(K0!==void 0)K0.update(s.inputSource,s.frame,K||H),K0.dispatchEvent({type:s.type,data:s.inputSource})}function f(){W.removeEventListener("select",m),W.removeEventListener("selectstart",m),W.removeEventListener("selectend",m),W.removeEventListener("squeeze",m),W.removeEventListener("squeezestart",m),W.removeEventListener("squeezeend",m),W.removeEventListener("end",f),W.removeEventListener("inputsourceschange",v);for(let s=0;s<C.length;s++){let X0=I[s];if(X0===null)continue;I[s]=null,C[s].disconnect(X0)}p=null,n=null,k.reset();for(let s in O)delete O[s];J.setRenderTarget(B),q=null,E=null,G=null,W=null,D=null,g0.stop(),$.isPresenting=!1,J.setPixelRatio(P),J.setSize(_.width,_.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(s){if(Z=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(s){if(Y=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return K||H},this.setReferenceSpace=function(s){K=s},this.getBaseLayer=function(){return E!==null?E:q},this.getBinding=function(){if(G===null&&R)G=new XRWebGLBinding(W,Q);return G},this.getFrame=function(){return F},this.getSession=function(){return W},this.setSession=async function(s){if(W=s,W!==null){if(B=J.getRenderTarget(),W.addEventListener("select",m),W.addEventListener("selectstart",m),W.addEventListener("selectend",m),W.addEventListener("squeeze",m),W.addEventListener("squeezestart",m),W.addEventListener("squeezeend",m),W.addEventListener("end",f),W.addEventListener("inputsourceschange",v),N.xrCompatible!==!0)await Q.makeXRCompatible();if(P=J.getPixelRatio(),J.getSize(_),!(R&&("createProjectionLayer"in XRWebGLBinding.prototype))){let K0={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:Z};q=new XRWebGLLayer(W,Q,K0),W.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),D=new O6(q.framebufferWidth,q.framebufferHeight,{format:z6,type:B6,colorSpace:J.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1})}else{let K0=null,w0=null,x0=null;if(N.depth)x0=N.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,K0=N.stencil?Q1:EJ,w0=N.stencil?N9:q9;let I0={colorFormat:Q.RGBA8,depthFormat:x0,scaleFactor:Z};G=this.getBinding(),E=G.createProjectionLayer(I0),W.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),D=new O6(E.textureWidth,E.textureHeight,{format:z6,type:B6,depthTexture:new PJ(E.textureWidth,E.textureHeight,w0,void 0,void 0,void 0,void 0,void 0,void 0,K0),stencilBuffer:N.stencil,colorSpace:J.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(X),K=null,H=await W.requestReferenceSpace(Y),g0.setContext(W),g0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return k.getDepthTexture()};function v(s){for(let X0=0;X0<s.removed.length;X0++){let K0=s.removed[X0],w0=I.indexOf(K0);if(w0>=0)I[w0]=null,C[w0].disconnect(K0)}for(let X0=0;X0<s.added.length;X0++){let K0=s.added[X0],w0=I.indexOf(K0);if(w0===-1){for(let I0=0;I0<C.length;I0++)if(I0>=I.length){I.push(K0),w0=I0;break}else if(I[I0]===null){I[I0]=K0,w0=I0;break}if(w0===-1)break}let x0=C[w0];if(x0)x0.connect(K0)}}let u=new A,b=new A;function Q0(s,X0,K0){u.setFromMatrixPosition(X0.matrixWorld),b.setFromMatrixPosition(K0.matrixWorld);let w0=u.distanceTo(b),x0=X0.projectionMatrix.elements,I0=K0.projectionMatrix.elements,B8=x0[14]/(x0[10]-1),T=x0[14]/(x0[10]+1),$8=(x0[9]+1)/x0[5],y0=(x0[9]-1)/x0[5],v0=(x0[8]-1)/x0[0],M0=(I0[8]+1)/I0[0],K8=B8*v0,_0=B8*M0,A0=w0/(-v0+M0),_8=A0*-v0;if(X0.matrixWorld.decompose(s.position,s.quaternion,s.scale),s.translateX(_8),s.translateZ(A0),s.matrixWorld.compose(s.position,s.quaternion,s.scale),s.matrixWorldInverse.copy(s.matrixWorld).invert(),x0[10]===-1)s.projectionMatrix.copy(X0.projectionMatrix),s.projectionMatrixInverse.copy(X0.projectionMatrixInverse);else{let Z0=B8+A0,a0=T+A0,w=K8-_8,M=_0+(w0-_8),h=$8*T/a0*Z0,o=y0*T/a0*Z0;s.projectionMatrix.makePerspective(w,M,h,o,Z0,a0),s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}}function t(s,X0){if(X0===null)s.matrixWorld.copy(s.matrix);else s.matrixWorld.multiplyMatrices(X0.matrixWorld,s.matrix);s.matrixWorldInverse.copy(s.matrixWorld).invert()}this.updateCamera=function(s){if(W===null)return;let{near:X0,far:K0}=s;if(k.texture!==null){if(k.depthNear>0)X0=k.depthNear;if(k.depthFar>0)K0=k.depthFar}if(S.near=L.near=y.near=X0,S.far=L.far=y.far=K0,p!==S.near||n!==S.far)W.updateRenderState({depthNear:S.near,depthFar:S.far}),p=S.near,n=S.far;S.layers.mask=s.layers.mask|6,y.layers.mask=S.layers.mask&3,L.layers.mask=S.layers.mask&5;let w0=s.parent,x0=S.cameras;t(S,w0);for(let I0=0;I0<x0.length;I0++)t(x0[I0],w0);if(x0.length===2)Q0(S,y,L);else S.projectionMatrix.copy(y.projectionMatrix);R0(s,S,w0)};function R0(s,X0,K0){if(K0===null)s.matrix.copy(X0.matrixWorld);else s.matrix.copy(K0.matrixWorld),s.matrix.invert(),s.matrix.multiply(X0.matrixWorld);if(s.matrix.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0),s.projectionMatrix.copy(X0.projectionMatrix),s.projectionMatrixInverse.copy(X0.projectionMatrixInverse),s.isPerspectiveCamera)s.fov=L7*2*Math.atan(1/s.projectionMatrix.elements[5]),s.zoom=1}this.getCamera=function(){return S},this.getFoveation=function(){if(E===null&&q===null)return;return X},this.setFoveation=function(s){if(X=s,E!==null)E.fixedFoveation=s;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=s},this.hasDepthSensing=function(){return k.texture!==null},this.getDepthSensingMesh=function(){return k.getMesh(S)},this.getCameraTexture=function(s){return O[s]};let z0=null;function s0(s,X0){if(U=X0.getViewerPose(K||H),F=X0,U!==null){let K0=U.views;if(q!==null)J.setRenderTargetFramebuffer(D,q.framebuffer),J.setRenderTarget(D);let w0=!1;if(K0.length!==S.cameras.length)S.cameras.length=0,w0=!0;for(let T=0;T<K0.length;T++){let $8=K0[T],y0=null;if(q!==null)y0=q.getViewport($8);else{let M0=G.getViewSubImage(E,$8);if(y0=M0.viewport,T===0)J.setRenderTargetTextures(D,M0.colorTexture,M0.depthStencilTexture),J.setRenderTarget(D)}let v0=z[T];if(v0===void 0)v0=new C8,v0.layers.enable(T),v0.viewport=new r0,z[T]=v0;if(v0.matrix.fromArray($8.transform.matrix),v0.matrix.decompose(v0.position,v0.quaternion,v0.scale),v0.projectionMatrix.fromArray($8.projectionMatrix),v0.projectionMatrixInverse.copy(v0.projectionMatrix).invert(),v0.viewport.set(y0.x,y0.y,y0.width,y0.height),T===0)S.matrix.copy(v0.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale);if(w0===!0)S.cameras.push(v0)}let x0=W.enabledFeatures;if(x0&&x0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&R){G=$.getBinding();let T=G.getDepthInformation(K0[0]);if(T&&T.isValid&&T.texture)k.init(T,W.renderState)}if(x0&&x0.includes("camera-access")&&R){J.state.unbindTexture(),G=$.getBinding();for(let T=0;T<K0.length;T++){let $8=K0[T].camera;if($8){let y0=O[$8];if(!y0)y0=new TJ,O[$8]=y0;let v0=G.getCameraImage($8);y0.sourceTexture=v0}}}}for(let K0=0;K0<C.length;K0++){let w0=I[K0],x0=C[K0];if(w0!==null&&x0!==void 0)x0.update(w0,X0,K||H)}if(z0)z0(s,X0);if(X0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:X0});F=null}let g0=new e5;g0.setAnimationLoop(s0),this.setAnimationLoop=function(s){z0=s},this.dispose=function(){}}}var S7=new G6,Wq=new d0;function Zq(J,Q){function $(O,N){if(O.matrixAutoUpdate===!0)O.updateMatrix();N.value.copy(O.matrix)}function W(O,N){if(N.color.getRGB(O.fogColor.value,f$(J)),N.isFog)O.fogNear.value=N.near,O.fogFar.value=N.far;else if(N.isFogExp2)O.fogDensity.value=N.density}function Z(O,N,B,D,C){if(N.isMeshBasicMaterial)H(O,N);else if(N.isMeshLambertMaterial)H(O,N);else if(N.isMeshToonMaterial)H(O,N),E(O,N);else if(N.isMeshPhongMaterial)H(O,N),G(O,N);else if(N.isMeshStandardMaterial){if(H(O,N),q(O,N),N.isMeshPhysicalMaterial)F(O,N,C)}else if(N.isMeshMatcapMaterial)H(O,N),R(O,N);else if(N.isMeshDepthMaterial)H(O,N);else if(N.isMeshDistanceMaterial)H(O,N),k(O,N);else if(N.isMeshNormalMaterial)H(O,N);else if(N.isLineBasicMaterial){if(Y(O,N),N.isLineDashedMaterial)X(O,N)}else if(N.isPointsMaterial)K(O,N,B,D);else if(N.isSpriteMaterial)U(O,N);else if(N.isShadowMaterial)O.color.value.copy(N.color),O.opacity.value=N.opacity;else if(N.isShaderMaterial)N.uniformsNeedUpdate=!1}function H(O,N){if(O.opacity.value=N.opacity,N.color)O.diffuse.value.copy(N.color);if(N.emissive)O.emissive.value.copy(N.emissive).multiplyScalar(N.emissiveIntensity);if(N.map)O.map.value=N.map,$(N.map,O.mapTransform);if(N.alphaMap)O.alphaMap.value=N.alphaMap,$(N.alphaMap,O.alphaMapTransform);if(N.bumpMap){if(O.bumpMap.value=N.bumpMap,$(N.bumpMap,O.bumpMapTransform),O.bumpScale.value=N.bumpScale,N.side===x8)O.bumpScale.value*=-1}if(N.normalMap){if(O.normalMap.value=N.normalMap,$(N.normalMap,O.normalMapTransform),O.normalScale.value.copy(N.normalScale),N.side===x8)O.normalScale.value.negate()}if(N.displacementMap)O.displacementMap.value=N.displacementMap,$(N.displacementMap,O.displacementMapTransform),O.displacementScale.value=N.displacementScale,O.displacementBias.value=N.displacementBias;if(N.emissiveMap)O.emissiveMap.value=N.emissiveMap,$(N.emissiveMap,O.emissiveMapTransform);if(N.specularMap)O.specularMap.value=N.specularMap,$(N.specularMap,O.specularMapTransform);if(N.alphaTest>0)O.alphaTest.value=N.alphaTest;let B=Q.get(N),D=B.envMap,C=B.envMapRotation;if(D){if(O.envMap.value=D,S7.copy(C),S7.x*=-1,S7.y*=-1,S7.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1)S7.y*=-1,S7.z*=-1;O.envMapRotation.value.setFromMatrix4(Wq.makeRotationFromEuler(S7)),O.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,O.reflectivity.value=N.reflectivity,O.ior.value=N.ior,O.refractionRatio.value=N.refractionRatio}if(N.lightMap)O.lightMap.value=N.lightMap,O.lightMapIntensity.value=N.lightMapIntensity,$(N.lightMap,O.lightMapTransform);if(N.aoMap)O.aoMap.value=N.aoMap,O.aoMapIntensity.value=N.aoMapIntensity,$(N.aoMap,O.aoMapTransform)}function Y(O,N){if(O.diffuse.value.copy(N.color),O.opacity.value=N.opacity,N.map)O.map.value=N.map,$(N.map,O.mapTransform)}function X(O,N){O.dashSize.value=N.dashSize,O.totalSize.value=N.dashSize+N.gapSize,O.scale.value=N.scale}function K(O,N,B,D){if(O.diffuse.value.copy(N.color),O.opacity.value=N.opacity,O.size.value=N.size*B,O.scale.value=D*0.5,N.map)O.map.value=N.map,$(N.map,O.uvTransform);if(N.alphaMap)O.alphaMap.value=N.alphaMap,$(N.alphaMap,O.alphaMapTransform);if(N.alphaTest>0)O.alphaTest.value=N.alphaTest}function U(O,N){if(O.diffuse.value.copy(N.color),O.opacity.value=N.opacity,O.rotation.value=N.rotation,N.map)O.map.value=N.map,$(N.map,O.mapTransform);if(N.alphaMap)O.alphaMap.value=N.alphaMap,$(N.alphaMap,O.alphaMapTransform);if(N.alphaTest>0)O.alphaTest.value=N.alphaTest}function G(O,N){O.specular.value.copy(N.specular),O.shininess.value=Math.max(N.shininess,0.0001)}function E(O,N){if(N.gradientMap)O.gradientMap.value=N.gradientMap}function q(O,N){if(O.metalness.value=N.metalness,N.metalnessMap)O.metalnessMap.value=N.metalnessMap,$(N.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=N.roughness,N.roughnessMap)O.roughnessMap.value=N.roughnessMap,$(N.roughnessMap,O.roughnessMapTransform);if(N.envMap)O.envMapIntensity.value=N.envMapIntensity}function F(O,N,B){if(O.ior.value=N.ior,N.sheen>0){if(O.sheenColor.value.copy(N.sheenColor).multiplyScalar(N.sheen),O.sheenRoughness.value=N.sheenRoughness,N.sheenColorMap)O.sheenColorMap.value=N.sheenColorMap,$(N.sheenColorMap,O.sheenColorMapTransform);if(N.sheenRoughnessMap)O.sheenRoughnessMap.value=N.sheenRoughnessMap,$(N.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(N.clearcoat>0){if(O.clearcoat.value=N.clearcoat,O.clearcoatRoughness.value=N.clearcoatRoughness,N.clearcoatMap)O.clearcoatMap.value=N.clearcoatMap,$(N.clearcoatMap,O.clearcoatMapTransform);if(N.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=N.clearcoatRoughnessMap,$(N.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(N.clearcoatNormalMap){if(O.clearcoatNormalMap.value=N.clearcoatNormalMap,$(N.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(N.clearcoatNormalScale),N.side===x8)O.clearcoatNormalScale.value.negate()}}if(N.dispersion>0)O.dispersion.value=N.dispersion;if(N.iridescence>0){if(O.iridescence.value=N.iridescence,O.iridescenceIOR.value=N.iridescenceIOR,O.iridescenceThicknessMinimum.value=N.iridescenceThicknessRange[0],O.iridescenceThicknessMaximum.value=N.iridescenceThicknessRange[1],N.iridescenceMap)O.iridescenceMap.value=N.iridescenceMap,$(N.iridescenceMap,O.iridescenceMapTransform);if(N.iridescenceThicknessMap)O.iridescenceThicknessMap.value=N.iridescenceThicknessMap,$(N.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(N.transmission>0){if(O.transmission.value=N.transmission,O.transmissionSamplerMap.value=B.texture,O.transmissionSamplerSize.value.set(B.width,B.height),N.transmissionMap)O.transmissionMap.value=N.transmissionMap,$(N.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=N.thickness,N.thicknessMap)O.thicknessMap.value=N.thicknessMap,$(N.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=N.attenuationDistance,O.attenuationColor.value.copy(N.attenuationColor)}if(N.anisotropy>0){if(O.anisotropyVector.value.set(N.anisotropy*Math.cos(N.anisotropyRotation),N.anisotropy*Math.sin(N.anisotropyRotation)),N.anisotropyMap)O.anisotropyMap.value=N.anisotropyMap,$(N.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=N.specularIntensity,O.specularColor.value.copy(N.specularColor),N.specularColorMap)O.specularColorMap.value=N.specularColorMap,$(N.specularColorMap,O.specularColorMapTransform);if(N.specularIntensityMap)O.specularIntensityMap.value=N.specularIntensityMap,$(N.specularIntensityMap,O.specularIntensityMapTransform)}function R(O,N){if(N.matcap)O.matcap.value=N.matcap}function k(O,N){let B=Q.get(N).light;O.referencePosition.value.setFromMatrixPosition(B.matrixWorld),O.nearDistance.value=B.shadow.camera.near,O.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:Z}}function Hq(J,Q,$,W){let Z={},H={},Y=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function K(B,D){let C=D.program;W.uniformBlockBinding(B,C)}function U(B,D){let C=Z[B.id];if(C===void 0)R(B),C=G(B),Z[B.id]=C,B.addEventListener("dispose",O);let I=D.program;W.updateUBOMapping(B,I);let _=Q.render.frame;if(H[B.id]!==_)q(B),H[B.id]=_}function G(B){let D=E();B.__bindingPointIndex=D;let C=J.createBuffer(),I=B.__size,_=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,C),J.bufferData(J.UNIFORM_BUFFER,I,_),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,D,C),C}function E(){for(let B=0;B<X;B++)if(Y.indexOf(B)===-1)return Y.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function q(B){let D=Z[B.id],C=B.uniforms,I=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,D);for(let _=0,P=C.length;_<P;_++){let y=Array.isArray(C[_])?C[_]:[C[_]];for(let L=0,z=y.length;L<z;L++){let S=y[L];if(F(S,_,L,I)===!0){let p=S.__offset,n=Array.isArray(S.value)?S.value:[S.value],m=0;for(let f=0;f<n.length;f++){let v=n[f],u=k(v);if(typeof v==="number"||typeof v==="boolean")S.__data[0]=v,J.bufferSubData(J.UNIFORM_BUFFER,p+m,S.__data);else if(v.isMatrix3)S.__data[0]=v.elements[0],S.__data[1]=v.elements[1],S.__data[2]=v.elements[2],S.__data[3]=0,S.__data[4]=v.elements[3],S.__data[5]=v.elements[4],S.__data[6]=v.elements[5],S.__data[7]=0,S.__data[8]=v.elements[6],S.__data[9]=v.elements[7],S.__data[10]=v.elements[8],S.__data[11]=0;else v.toArray(S.__data,m),m+=u.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,p,S.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function F(B,D,C,I){let _=B.value,P=D+"_"+C;if(I[P]===void 0){if(typeof _==="number"||typeof _==="boolean")I[P]=_;else I[P]=_.clone();return!0}else{let y=I[P];if(typeof _==="number"||typeof _==="boolean"){if(y!==_)return I[P]=_,!0}else if(y.equals(_)===!1)return y.copy(_),!0}return!1}function R(B){let D=B.uniforms,C=0,I=16;for(let P=0,y=D.length;P<y;P++){let L=Array.isArray(D[P])?D[P]:[D[P]];for(let z=0,S=L.length;z<S;z++){let p=L[z],n=Array.isArray(p.value)?p.value:[p.value];for(let m=0,f=n.length;m<f;m++){let v=n[m],u=k(v),b=C%I,Q0=b%u.boundary,t=b+Q0;if(C+=Q0,t!==0&&I-t<u.storage)C+=I-t;p.__data=new Float32Array(u.storage/Float32Array.BYTES_PER_ELEMENT),p.__offset=C,C+=u.storage}}}let _=C%I;if(_>0)C+=I-_;return B.__size=C,B.__cache={},this}function k(B){let D={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")D.boundary=4,D.storage=4;else if(B.isVector2)D.boundary=8,D.storage=8;else if(B.isVector3||B.isColor)D.boundary=16,D.storage=12;else if(B.isVector4)D.boundary=16,D.storage=16;else if(B.isMatrix3)D.boundary=48,D.storage=48;else if(B.isMatrix4)D.boundary=64,D.storage=64;else if(B.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B);return D}function O(B){let D=B.target;D.removeEventListener("dispose",O);let C=Y.indexOf(D.__bindingPointIndex);Y.splice(C,1),J.deleteBuffer(Z[D.id]),delete Z[D.id],delete H[D.id]}function N(){for(let B in Z)J.deleteBuffer(Z[B]);Y=[],Z={},H={}}return{bind:K,update:U,dispose:N}}class NW{constructor(J={}){let{canvas:Q=k5(),context:$=null,depth:W=!0,stencil:Z=!1,alpha:H=!1,antialias:Y=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:K=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:E=!1}=J;this.isWebGLRenderer=!0;let q;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");q=$.getContextAttributes().alpha}else q=H;let F=new Uint32Array(4),R=new Int32Array(4),k=null,O=null,N=[],B=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=g6,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,C=!1;this._outputColorSpace=C6;let I=0,_=0,P=null,y=-1,L=null,z=new r0,S=new r0,p=null,n=new T0(0),m=0,f=Q.width,v=Q.height,u=1,b=null,Q0=null,t=new r0(0,0,f,v),R0=new r0(0,0,f,v),z0=!1,s0=new U1,g0=!1,s=!1,X0=new d0,K0=new A,w0=new r0,x0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I0=!1;function B8(){return P===null?u:1}let T=$;function $8(V,x){return Q.getContext(V,x)}try{let V={alpha:!0,depth:W,stencil:Z,antialias:Y,premultipliedAlpha:X,preserveDrawingBuffer:K,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${LZ}`);if(Q.addEventListener("webglcontextlost",G0,!1),Q.addEventListener("webglcontextrestored",$0,!1),Q.addEventListener("webglcontextcreationerror",q0,!1),T===null){if(T=$8("webgl2",V),T===null)if($8("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let y0,v0,M0,K8,_0,A0,_8,Z0,a0,w,M,h,o,a,c,O0,r,H0,L0,J0,Y0,C0,V0,U0;function l0(){if(y0=new zG(T),y0.init(),C0=new Jq(T,y0),v0=new RG(T,y0,J,C0),M0=new tE(T,y0),v0.reversedDepthBuffer&&E)M0.buffers.depth.setReversed(!0);K8=new _G(T),_0=new gE,A0=new eE(T,y0,M0,_0,v0,C0,K8),_8=new kG(D),Z0=new BG(D),a0=new jX(T),V0=new OG(T,a0),w=new CG(T,a0,K8,V0),M=new PG(T,w,a0,K8),L0=new IG(T,v0,A0),O0=new MG(_0),h=new bE(D,_8,Z0,y0,v0,V0,O0),o=new Zq(D,_0),a=new lE,c=new sE(y0),H0=new NG(D,_8,Z0,M0,M,q,X),r=new aE(D,M,v0),U0=new Hq(T,K8,v0,M0),J0=new FG(T,y0,K8),Y0=new wG(T,y0,K8),K8.programs=h.programs,D.capabilities=v0,D.extensions=y0,D.properties=_0,D.renderLists=a,D.shadowMap=r,D.state=M0,D.info=K8}l0();let j=new GH(D,T);this.xr=j,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let V=y0.get("WEBGL_lose_context");if(V)V.loseContext()},this.forceContextRestore=function(){let V=y0.get("WEBGL_lose_context");if(V)V.restoreContext()},this.getPixelRatio=function(){return u},this.setPixelRatio=function(V){if(V===void 0)return;u=V,this.setSize(f,v,!1)},this.getSize=function(V){return V.set(f,v)},this.setSize=function(V,x,l=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(f=V,v=x,Q.width=Math.floor(V*u),Q.height=Math.floor(x*u),l===!0)Q.style.width=V+"px",Q.style.height=x+"px";this.setViewport(0,0,V,x)},this.getDrawingBufferSize=function(V){return V.set(f*u,v*u).floor()},this.setDrawingBufferSize=function(V,x,l){f=V,v=x,u=l,Q.width=Math.floor(V*l),Q.height=Math.floor(x*l),this.setViewport(0,0,V,x)},this.getCurrentViewport=function(V){return V.copy(z)},this.getViewport=function(V){return V.copy(t)},this.setViewport=function(V,x,l,d){if(V.isVector4)t.set(V.x,V.y,V.z,V.w);else t.set(V,x,l,d);M0.viewport(z.copy(t).multiplyScalar(u).round())},this.getScissor=function(V){return V.copy(R0)},this.setScissor=function(V,x,l,d){if(V.isVector4)R0.set(V.x,V.y,V.z,V.w);else R0.set(V,x,l,d);M0.scissor(S.copy(R0).multiplyScalar(u).round())},this.getScissorTest=function(){return z0},this.setScissorTest=function(V){M0.setScissorTest(z0=V)},this.setOpaqueSort=function(V){b=V},this.setTransparentSort=function(V){Q0=V},this.getClearColor=function(V){return V.copy(H0.getClearColor())},this.setClearColor=function(){H0.setClearColor(...arguments)},this.getClearAlpha=function(){return H0.getClearAlpha()},this.setClearAlpha=function(){H0.setClearAlpha(...arguments)},this.clear=function(V=!0,x=!0,l=!0){let d=0;if(V){let g=!1;if(P!==null){let W0=P.texture.format;g=W0===sQ||W0===nQ||W0===cQ}if(g){let W0=P.texture.type,N0=W0===B6||W0===q9||W0===J1||W0===N9||W0===mQ||W0===uQ,B0=H0.getClearColor(),k0=H0.getClearAlpha(),b0=B0.r,p0=B0.g,S0=B0.b;if(N0)F[0]=b0,F[1]=p0,F[2]=S0,F[3]=k0,T.clearBufferuiv(T.COLOR,0,F);else R[0]=b0,R[1]=p0,R[2]=S0,R[3]=k0,T.clearBufferiv(T.COLOR,0,R)}else d|=T.COLOR_BUFFER_BIT}if(x)d|=T.DEPTH_BUFFER_BIT;if(l)d|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);T.clear(d)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",G0,!1),Q.removeEventListener("webglcontextrestored",$0,!1),Q.removeEventListener("webglcontextcreationerror",q0,!1),H0.dispose(),a.dispose(),c.dispose(),_0.dispose(),_8.dispose(),Z0.dispose(),M.dispose(),V0.dispose(),U0.dispose(),h.dispose(),j.dispose(),j.removeEventListener("sessionstart",M6),j.removeEventListener("sessionend",k6),O7.stop()};function G0(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function $0(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let V=K8.autoReset,x=r.enabled,l=r.autoUpdate,d=r.needsUpdate,g=r.type;l0(),K8.autoReset=V,r.enabled=x,r.autoUpdate=l,r.needsUpdate=d,r.type=g}function q0(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function e(V){let x=V.target;x.removeEventListener("dispose",e),i(x)}function i(V){D0(V),_0.remove(V)}function D0(V){let x=_0.get(V).programs;if(x!==void 0){if(x.forEach(function(l){h.releaseProgram(l)}),V.isShaderMaterial)h.releaseShaderCache(V)}}this.renderBufferDirect=function(V,x,l,d,g,W0){if(x===null)x=x0;let N0=g.isMesh&&g.matrixWorld.determinant()<0,B0=DY(V,x,l,d,g);M0.setMaterial(d,N0);let k0=l.index,b0=1;if(d.wireframe===!0){if(k0=w.getWireframeAttribute(l),k0===void 0)return;b0=2}let p0=l.drawRange,S0=l.attributes.position,o0=p0.start*b0,H8=(p0.start+p0.count)*b0;if(W0!==null)o0=Math.max(o0,W0.start*b0),H8=Math.min(H8,(W0.start+W0.count)*b0);if(k0!==null)o0=Math.max(o0,0),H8=Math.min(H8,k0.count);else if(S0!==void 0&&S0!==null)o0=Math.max(o0,0),H8=Math.min(H8,S0.count);let F8=H8-o0;if(F8<0||F8===1/0)return;V0.setup(g,d,B0,l,k0);let E8,X8=J0;if(k0!==null)E8=a0.get(k0),X8=Y0,X8.setIndex(E8);if(g.isMesh)if(d.wireframe===!0)M0.setLineWidth(d.wireframeLinewidth*B8()),X8.setMode(T.LINES);else X8.setMode(T.TRIANGLES);else if(g.isLine){let f0=d.linewidth;if(f0===void 0)f0=1;if(M0.setLineWidth(f0*B8()),g.isLineSegments)X8.setMode(T.LINES);else if(g.isLineLoop)X8.setMode(T.LINE_LOOP);else X8.setMode(T.LINE_STRIP)}else if(g.isPoints)X8.setMode(T.POINTS);else if(g.isSprite)X8.setMode(T.TRIANGLES);if(g.isBatchedMesh)if(g._multiDrawInstances!==null)X9("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),X8.renderMultiDrawInstances(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount,g._multiDrawInstances);else if(!y0.get("WEBGL_multi_draw")){let{_multiDrawStarts:f0,_multiDrawCounts:N8,_multiDrawCount:t0}=g,c8=k0?a0.get(k0).bytesPerElement:1,p7=_0.get(d).currentProgram.getUniforms();for(let n8=0;n8<t0;n8++)p7.setValue(T,"_gl_DrawID",n8),X8.render(f0[n8]/c8,N8[n8])}else X8.renderMultiDraw(g._multiDrawStarts,g._multiDrawCounts,g._multiDrawCount);else if(g.isInstancedMesh)X8.renderInstances(o0,F8,g.count);else if(l.isInstancedBufferGeometry){let f0=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,N8=Math.min(l.instanceCount,f0);X8.renderInstances(o0,F8,N8)}else X8.render(o0,F8)};function P0(V,x,l){if(V.transparent===!0&&V.side===b8&&V.forceSinglePass===!1)V.side=x8,V.needsUpdate=!0,z1(V,x,l),V.side=Q7,V.needsUpdate=!0,z1(V,x,l),V.side=b8;else z1(V,x,l)}this.compile=function(V,x,l=null){if(l===null)l=V;if(O=c.get(l),O.init(x),B.push(O),l.traverseVisible(function(g){if(g.isLight&&g.layers.test(x.layers)){if(O.pushLight(g),g.castShadow)O.pushShadow(g)}}),V!==l)V.traverseVisible(function(g){if(g.isLight&&g.layers.test(x.layers)){if(O.pushLight(g),g.castShadow)O.pushShadow(g)}});O.setupLights();let d=new Set;return V.traverse(function(g){if(!(g.isMesh||g.isPoints||g.isLine||g.isSprite))return;let W0=g.material;if(W0)if(Array.isArray(W0))for(let N0=0;N0<W0.length;N0++){let B0=W0[N0];P0(B0,l,g),d.add(B0)}else P0(W0,l,g),d.add(W0)}),O=B.pop(),d},this.compileAsync=function(V,x,l=null){let d=this.compile(V,x,l);return new Promise((g)=>{function W0(){if(d.forEach(function(N0){if(_0.get(N0).currentProgram.isReady())d.delete(N0)}),d.size===0){g(V);return}setTimeout(W0,10)}if(y0.get("KHR_parallel_shader_compile")!==null)W0();else setTimeout(W0,10)})};let e0=null;function J8(V){if(e0)e0(V)}function M6(){O7.stop()}function k6(){O7.start()}let O7=new e5;if(O7.setAnimationLoop(J8),typeof self<"u")O7.setContext(self);this.setAnimationLoop=function(V){e0=V,j.setAnimationLoop(V),V===null?O7.stop():O7.start()},j.addEventListener("sessionstart",M6),j.addEventListener("sessionend",k6),this.render=function(V,x){if(x!==void 0&&x.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(V.matrixWorldAutoUpdate===!0)V.updateMatrixWorld();if(x.parent===null&&x.matrixWorldAutoUpdate===!0)x.updateMatrixWorld();if(j.enabled===!0&&j.isPresenting===!0){if(j.cameraAutoUpdate===!0)j.updateCamera(x);x=j.getCamera()}if(V.isScene===!0)V.onBeforeRender(D,V,x,P);if(O=c.get(V,B.length),O.init(x),B.push(O),X0.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),s0.setFromProjectionMatrix(X0,P$,x.reversedDepth),s=this.localClippingEnabled,g0=O0.init(this.clippingPlanes,s),k=a.get(V,N.length),k.init(),N.push(k),j.enabled===!0&&j.isPresenting===!0){let W0=D.xr.getDepthSensingMesh();if(W0!==null)ZQ(W0,x,-1/0,D.sortObjects)}if(ZQ(V,x,0,D.sortObjects),k.finish(),D.sortObjects===!0)k.sort(b,Q0);if(I0=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,I0)H0.addToRenderList(k,V);if(this.info.render.frame++,g0===!0)O0.beginShadows();let l=O.state.shadowsArray;if(r.render(l,V,x),g0===!0)O0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:d,transmissive:g}=k;if(O.setupLights(),x.isArrayCamera){let W0=x.cameras;if(g.length>0)for(let N0=0,B0=W0.length;N0<B0;N0++){let k0=W0[N0];SW(d,g,V,k0)}if(I0)H0.render(V);for(let N0=0,B0=W0.length;N0<B0;N0++){let k0=W0[N0];AW(k,V,k0,k0.viewport)}}else{if(g.length>0)SW(d,g,V,x);if(I0)H0.render(V);AW(k,V,x)}if(P!==null&&_===0)A0.updateMultisampleRenderTarget(P),A0.updateRenderTargetMipmap(P);if(V.isScene===!0)V.onAfterRender(D,V,x);if(V0.resetDefaultState(),y=-1,L=null,B.pop(),B.length>0){if(O=B[B.length-1],g0===!0)O0.setGlobalState(D.clippingPlanes,O.state.camera)}else O=null;if(N.pop(),N.length>0)k=N[N.length-1];else k=null};function ZQ(V,x,l,d){if(V.visible===!1)return;if(V.layers.test(x.layers)){if(V.isGroup)l=V.renderOrder;else if(V.isLOD){if(V.autoUpdate===!0)V.update(x)}else if(V.isLight){if(O.pushLight(V),V.castShadow)O.pushShadow(V)}else if(V.isSprite){if(!V.frustumCulled||s0.intersectsSprite(V)){if(d)w0.setFromMatrixPosition(V.matrixWorld).applyMatrix4(X0);let N0=M.update(V),B0=V.material;if(B0.visible)k.push(V,N0,B0,l,w0.z,null)}}else if(V.isMesh||V.isLine||V.isPoints){if(!V.frustumCulled||s0.intersectsObject(V)){let N0=M.update(V),B0=V.material;if(d){if(V.boundingSphere!==void 0){if(V.boundingSphere===null)V.computeBoundingSphere();w0.copy(V.boundingSphere.center)}else{if(N0.boundingSphere===null)N0.computeBoundingSphere();w0.copy(N0.boundingSphere.center)}w0.applyMatrix4(V.matrixWorld).applyMatrix4(X0)}if(Array.isArray(B0)){let k0=N0.groups;for(let b0=0,p0=k0.length;b0<p0;b0++){let S0=k0[b0],o0=B0[S0.materialIndex];if(o0&&o0.visible)k.push(V,N0,o0,l,w0.z,S0)}}else if(B0.visible)k.push(V,N0,B0,l,w0.z,null)}}}let W0=V.children;for(let N0=0,B0=W0.length;N0<B0;N0++)ZQ(W0[N0],x,l,d)}function AW(V,x,l,d){let{opaque:g,transmissive:W0,transparent:N0}=V;if(O.setupLightsView(l),g0===!0)O0.setGlobalState(D.clippingPlanes,l);if(d)M0.viewport(z.copy(d));if(g.length>0)B1(g,x,l);if(W0.length>0)B1(W0,x,l);if(N0.length>0)B1(N0,x,l);M0.buffers.depth.setTest(!0),M0.buffers.depth.setMask(!0),M0.buffers.color.setMask(!0),M0.setPolygonOffset(!1)}function SW(V,x,l,d){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[d.id]===void 0)O.state.transmissionRenderTarget[d.id]=new O6(1,1,{generateMipmaps:!0,type:y0.has("EXT_color_buffer_half_float")||y0.has("EXT_color_buffer_float")?C7:B6,minFilter:q6,samples:4,stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:i0.workingColorSpace});let W0=O.state.transmissionRenderTarget[d.id],N0=d.viewport||z;W0.setSize(N0.z*D.transmissionResolutionScale,N0.w*D.transmissionResolutionScale);let B0=D.getRenderTarget(),k0=D.getActiveCubeFace(),b0=D.getActiveMipmapLevel();if(D.setRenderTarget(W0),D.getClearColor(n),m=D.getClearAlpha(),m<1)D.setClearColor(16777215,0.5);if(D.clear(),I0)H0.render(l);let p0=D.toneMapping;D.toneMapping=g6;let S0=d.viewport;if(d.viewport!==void 0)d.viewport=void 0;if(O.setupLightsView(d),g0===!0)O0.setGlobalState(D.clippingPlanes,d);if(B1(V,l,d),A0.updateMultisampleRenderTarget(W0),A0.updateRenderTargetMipmap(W0),y0.has("WEBGL_multisampled_render_to_texture")===!1){let o0=!1;for(let H8=0,F8=x.length;H8<F8;H8++){let E8=x[H8],X8=E8.object,f0=E8.geometry,N8=E8.material,t0=E8.group;if(N8.side===b8&&X8.layers.test(d.layers)){let c8=N8.side;N8.side=x8,N8.needsUpdate=!0,jW(X8,l,d,f0,N8,t0),N8.side=c8,N8.needsUpdate=!0,o0=!0}}if(o0===!0)A0.updateMultisampleRenderTarget(W0),A0.updateRenderTargetMipmap(W0)}if(D.setRenderTarget(B0,k0,b0),D.setClearColor(n,m),S0!==void 0)d.viewport=S0;D.toneMapping=p0}function B1(V,x,l){let d=x.isScene===!0?x.overrideMaterial:null;for(let g=0,W0=V.length;g<W0;g++){let N0=V[g],B0=N0.object,k0=N0.geometry,b0=N0.group,p0=N0.material;if(p0.allowOverride===!0&&d!==null)p0=d;if(B0.layers.test(l.layers))jW(B0,x,l,k0,p0,b0)}}function jW(V,x,l,d,g,W0){if(V.onBeforeRender(D,x,l,d,g,W0),V.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),g.onBeforeRender(D,x,l,d,V,W0),g.transparent===!0&&g.side===b8&&g.forceSinglePass===!1)g.side=x8,g.needsUpdate=!0,D.renderBufferDirect(l,x,d,g,V,W0),g.side=Q7,g.needsUpdate=!0,D.renderBufferDirect(l,x,d,g,V,W0),g.side=b8;else D.renderBufferDirect(l,x,d,g,V,W0);V.onAfterRender(D,x,l,d,g,W0)}function z1(V,x,l){if(x.isScene!==!0)x=x0;let d=_0.get(V),g=O.state.lights,W0=O.state.shadowsArray,N0=g.state.version,B0=h.getParameters(V,g.state,W0,x,l),k0=h.getProgramCacheKey(B0),b0=d.programs;if(d.environment=V.isMeshStandardMaterial?x.environment:null,d.fog=x.fog,d.envMap=(V.isMeshStandardMaterial?Z0:_8).get(V.envMap||d.environment),d.envMapRotation=d.environment!==null&&V.envMap===null?x.environmentRotation:V.envMapRotation,b0===void 0)V.addEventListener("dispose",e),b0=new Map,d.programs=b0;let p0=b0.get(k0);if(p0!==void 0){if(d.currentProgram===p0&&d.lightsStateVersion===N0)return yW(V,B0),p0}else B0.uniforms=h.getUniforms(V),V.onBeforeCompile(B0,D),p0=h.acquireProgram(B0,k0),b0.set(k0,p0),d.uniforms=B0.uniforms;let S0=d.uniforms;if(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)S0.clippingPlanes=O0.uniform;if(yW(V,B0),d.needsLights=VY(V),d.lightsStateVersion=N0,d.needsLights)S0.ambientLightColor.value=g.state.ambient,S0.lightProbe.value=g.state.probe,S0.directionalLights.value=g.state.directional,S0.directionalLightShadows.value=g.state.directionalShadow,S0.spotLights.value=g.state.spot,S0.spotLightShadows.value=g.state.spotShadow,S0.rectAreaLights.value=g.state.rectArea,S0.ltc_1.value=g.state.rectAreaLTC1,S0.ltc_2.value=g.state.rectAreaLTC2,S0.pointLights.value=g.state.point,S0.pointLightShadows.value=g.state.pointShadow,S0.hemisphereLights.value=g.state.hemi,S0.directionalShadowMap.value=g.state.directionalShadowMap,S0.directionalShadowMatrix.value=g.state.directionalShadowMatrix,S0.spotShadowMap.value=g.state.spotShadowMap,S0.spotLightMatrix.value=g.state.spotLightMatrix,S0.spotLightMap.value=g.state.spotLightMap,S0.pointShadowMap.value=g.state.pointShadowMap,S0.pointShadowMatrix.value=g.state.pointShadowMatrix;return d.currentProgram=p0,d.uniformsList=null,p0}function vW(V){if(V.uniformsList===null){let x=V.currentProgram.getUniforms();V.uniformsList=O1.seqWithValue(x.seq,V.uniforms)}return V.uniformsList}function yW(V,x){let l=_0.get(V);l.outputColorSpace=x.outputColorSpace,l.batching=x.batching,l.batchingColor=x.batchingColor,l.instancing=x.instancing,l.instancingColor=x.instancingColor,l.instancingMorph=x.instancingMorph,l.skinning=x.skinning,l.morphTargets=x.morphTargets,l.morphNormals=x.morphNormals,l.morphColors=x.morphColors,l.morphTargetsCount=x.morphTargetsCount,l.numClippingPlanes=x.numClippingPlanes,l.numIntersection=x.numClipIntersection,l.vertexAlphas=x.vertexAlphas,l.vertexTangents=x.vertexTangents,l.toneMapping=x.toneMapping}function DY(V,x,l,d,g){if(x.isScene!==!0)x=x0;A0.resetTextureUnits();let W0=x.fog,N0=d.isMeshStandardMaterial?x.environment:null,B0=P===null?D.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:g8,k0=(d.isMeshStandardMaterial?Z0:_8).get(d.envMap||N0),b0=d.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,p0=!!l.attributes.tangent&&(!!d.normalMap||d.anisotropy>0),S0=!!l.morphAttributes.position,o0=!!l.morphAttributes.normal,H8=!!l.morphAttributes.color,F8=g6;if(d.toneMapped){if(P===null||P.isXRRenderTarget===!0)F8=D.toneMapping}let E8=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,X8=E8!==void 0?E8.length:0,f0=_0.get(d),N8=O.state.lights;if(g0===!0){if(s===!0||V!==L){let y8=V===L&&d.id===y;O0.setState(d,V,y8)}}let t0=!1;if(d.version===f0.__version){if(f0.needsLights&&f0.lightsStateVersion!==N8.state.version)t0=!0;else if(f0.outputColorSpace!==B0)t0=!0;else if(g.isBatchedMesh&&f0.batching===!1)t0=!0;else if(!g.isBatchedMesh&&f0.batching===!0)t0=!0;else if(g.isBatchedMesh&&f0.batchingColor===!0&&g.colorTexture===null)t0=!0;else if(g.isBatchedMesh&&f0.batchingColor===!1&&g.colorTexture!==null)t0=!0;else if(g.isInstancedMesh&&f0.instancing===!1)t0=!0;else if(!g.isInstancedMesh&&f0.instancing===!0)t0=!0;else if(g.isSkinnedMesh&&f0.skinning===!1)t0=!0;else if(!g.isSkinnedMesh&&f0.skinning===!0)t0=!0;else if(g.isInstancedMesh&&f0.instancingColor===!0&&g.instanceColor===null)t0=!0;else if(g.isInstancedMesh&&f0.instancingColor===!1&&g.instanceColor!==null)t0=!0;else if(g.isInstancedMesh&&f0.instancingMorph===!0&&g.morphTexture===null)t0=!0;else if(g.isInstancedMesh&&f0.instancingMorph===!1&&g.morphTexture!==null)t0=!0;else if(f0.envMap!==k0)t0=!0;else if(d.fog===!0&&f0.fog!==W0)t0=!0;else if(f0.numClippingPlanes!==void 0&&(f0.numClippingPlanes!==O0.numPlanes||f0.numIntersection!==O0.numIntersection))t0=!0;else if(f0.vertexAlphas!==b0)t0=!0;else if(f0.vertexTangents!==p0)t0=!0;else if(f0.morphTargets!==S0)t0=!0;else if(f0.morphNormals!==o0)t0=!0;else if(f0.morphColors!==H8)t0=!0;else if(f0.toneMapping!==F8)t0=!0;else if(f0.morphTargetsCount!==X8)t0=!0}else t0=!0,f0.__version=d.version;let c8=f0.currentProgram;if(t0===!0)c8=z1(d,x,g);let p7=!1,n8=!1,f9=!1,O8=c8.getUniforms(),e8=f0.uniforms;if(M0.useProgram(c8.program))p7=!0,n8=!0,f9=!0;if(d.id!==y)y=d.id,n8=!0;if(p7||L!==V){if(M0.buffers.depth.getReversed()&&V.reversedDepth!==!0)V._reversedDepth=!0,V.updateProjectionMatrix();O8.setValue(T,"projectionMatrix",V.projectionMatrix),O8.setValue(T,"viewMatrix",V.matrixWorldInverse);let d8=O8.map.cameraPosition;if(d8!==void 0)d8.setValue(T,K0.setFromMatrixPosition(V.matrixWorld));if(v0.logarithmicDepthBuffer)O8.setValue(T,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2));if(d.isMeshPhongMaterial||d.isMeshToonMaterial||d.isMeshLambertMaterial||d.isMeshBasicMaterial||d.isMeshStandardMaterial||d.isShaderMaterial)O8.setValue(T,"isOrthographic",V.isOrthographicCamera===!0);if(L!==V)L=V,n8=!0,f9=!0}if(g.isSkinnedMesh){O8.setOptional(T,g,"bindMatrix"),O8.setOptional(T,g,"bindMatrixInverse");let y8=g.skeleton;if(y8){if(y8.boneTexture===null)y8.computeBoneTexture();O8.setValue(T,"boneTexture",y8.boneTexture,A0)}}if(g.isBatchedMesh){if(O8.setOptional(T,g,"batchingTexture"),O8.setValue(T,"batchingTexture",g._matricesTexture,A0),O8.setOptional(T,g,"batchingIdTexture"),O8.setValue(T,"batchingIdTexture",g._indirectTexture,A0),O8.setOptional(T,g,"batchingColorTexture"),g._colorsTexture!==null)O8.setValue(T,"batchingColorTexture",g._colorsTexture,A0)}let J6=l.morphAttributes;if(J6.position!==void 0||J6.normal!==void 0||J6.color!==void 0)L0.update(g,l,c8);if(n8||f0.receiveShadow!==g.receiveShadow)f0.receiveShadow=g.receiveShadow,O8.setValue(T,"receiveShadow",g.receiveShadow);if(d.isMeshGouraudMaterial&&d.envMap!==null)e8.envMap.value=k0,e8.flipEnvMap.value=k0.isCubeTexture&&k0.isRenderTargetTexture===!1?-1:1;if(d.isMeshStandardMaterial&&d.envMap===null&&x.environment!==null)e8.envMapIntensity.value=x.environmentIntensity;if(n8){if(O8.setValue(T,"toneMappingExposure",D.toneMappingExposure),f0.needsLights)LY(e8,f9);if(W0&&d.fog===!0)o.refreshFogUniforms(e8,W0);o.refreshMaterialUniforms(e8,d,u,v,O.state.transmissionRenderTarget[V.id]),O1.upload(T,vW(f0),e8,A0)}if(d.isShaderMaterial&&d.uniformsNeedUpdate===!0)O1.upload(T,vW(f0),e8,A0),d.uniformsNeedUpdate=!1;if(d.isSpriteMaterial)O8.setValue(T,"center",g.center);if(O8.setValue(T,"modelViewMatrix",g.modelViewMatrix),O8.setValue(T,"normalMatrix",g.normalMatrix),O8.setValue(T,"modelMatrix",g.matrixWorld),d.isShaderMaterial||d.isRawShaderMaterial){let y8=d.uniformsGroups;for(let d8=0,HQ=y8.length;d8<HQ;d8++){let F7=y8[d8];U0.update(F7,c8),U0.bind(F7,c8)}}return c8}function LY(V,x){V.ambientLightColor.needsUpdate=x,V.lightProbe.needsUpdate=x,V.directionalLights.needsUpdate=x,V.directionalLightShadows.needsUpdate=x,V.pointLights.needsUpdate=x,V.pointLightShadows.needsUpdate=x,V.spotLights.needsUpdate=x,V.spotLightShadows.needsUpdate=x,V.rectAreaLights.needsUpdate=x,V.hemisphereLights.needsUpdate=x}function VY(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(V,x,l){let d=_0.get(V);if(d.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,d.__autoAllocateDepthBuffer===!1)d.__useRenderToTexture=!1;_0.get(V.texture).__webglTexture=x,_0.get(V.depthTexture).__webglTexture=d.__autoAllocateDepthBuffer?void 0:l,d.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,x){let l=_0.get(V);l.__webglFramebuffer=x,l.__useDefaultFramebuffer=x===void 0};let BY=T.createFramebuffer();this.setRenderTarget=function(V,x=0,l=0){P=V,I=x,_=l;let d=!0,g=null,W0=!1,N0=!1;if(V){let k0=_0.get(V);if(k0.__useDefaultFramebuffer!==void 0)M0.bindFramebuffer(T.FRAMEBUFFER,null),d=!1;else if(k0.__webglFramebuffer===void 0)A0.setupRenderTarget(V);else if(k0.__hasExternalTextures)A0.rebindTextures(V,_0.get(V.texture).__webglTexture,_0.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let S0=V.depthTexture;if(k0.__boundDepthTexture!==S0){if(S0!==null&&_0.has(S0)&&(V.width!==S0.image.width||V.height!==S0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A0.setupDepthRenderbuffer(V)}}let b0=V.texture;if(b0.isData3DTexture||b0.isDataArrayTexture||b0.isCompressedArrayTexture)N0=!0;let p0=_0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget){if(Array.isArray(p0[x]))g=p0[x][l];else g=p0[x];W0=!0}else if(V.samples>0&&A0.useMultisampledRTT(V)===!1)g=_0.get(V).__webglMultisampledFramebuffer;else if(Array.isArray(p0))g=p0[l];else g=p0;z.copy(V.viewport),S.copy(V.scissor),p=V.scissorTest}else z.copy(t).multiplyScalar(u).floor(),S.copy(R0).multiplyScalar(u).floor(),p=z0;if(l!==0)g=BY;if(M0.bindFramebuffer(T.FRAMEBUFFER,g)&&d)M0.drawBuffers(V,g);if(M0.viewport(z),M0.scissor(S),M0.setScissorTest(p),W0){let k0=_0.get(V.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+x,k0.__webglTexture,l)}else if(N0){let k0=x;for(let b0=0;b0<V.textures.length;b0++){let p0=_0.get(V.textures[b0]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+b0,p0.__webglTexture,l,k0)}}else if(V!==null&&l!==0){let k0=_0.get(V.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,k0.__webglTexture,l)}y=-1},this.readRenderTargetPixels=function(V,x,l,d,g,W0,N0,B0=0){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let k0=_0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&N0!==void 0)k0=k0[N0];if(k0){M0.bindFramebuffer(T.FRAMEBUFFER,k0);try{let b0=V.textures[B0],p0=b0.format,S0=b0.type;if(!v0.textureFormatReadable(p0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!v0.textureTypeReadable(S0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(x>=0&&x<=V.width-d&&(l>=0&&l<=V.height-g)){if(V.textures.length>1)T.readBuffer(T.COLOR_ATTACHMENT0+B0);T.readPixels(x,l,d,g,C0.convert(p0),C0.convert(S0),W0)}}finally{let b0=P!==null?_0.get(P).__webglFramebuffer:null;M0.bindFramebuffer(T.FRAMEBUFFER,b0)}}},this.readRenderTargetPixelsAsync=async function(V,x,l,d,g,W0,N0,B0=0){if(!(V&&V.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let k0=_0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&N0!==void 0)k0=k0[N0];if(k0)if(x>=0&&x<=V.width-d&&(l>=0&&l<=V.height-g)){M0.bindFramebuffer(T.FRAMEBUFFER,k0);let b0=V.textures[B0],p0=b0.format,S0=b0.type;if(!v0.textureFormatReadable(p0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!v0.textureTypeReadable(S0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let o0=T.createBuffer();if(T.bindBuffer(T.PIXEL_PACK_BUFFER,o0),T.bufferData(T.PIXEL_PACK_BUFFER,W0.byteLength,T.STREAM_READ),V.textures.length>1)T.readBuffer(T.COLOR_ATTACHMENT0+B0);T.readPixels(x,l,d,g,C0.convert(p0),C0.convert(S0),0);let H8=P!==null?_0.get(P).__webglFramebuffer:null;M0.bindFramebuffer(T.FRAMEBUFFER,H8);let F8=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await D5(T,F8,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,o0),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,W0),T.deleteBuffer(o0),T.deleteSync(F8),W0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,x=null,l=0){let d=Math.pow(2,-l),g=Math.floor(V.image.width*d),W0=Math.floor(V.image.height*d),N0=x!==null?x.x:0,B0=x!==null?x.y:0;A0.setTexture2D(V,0),T.copyTexSubImage2D(T.TEXTURE_2D,l,0,0,N0,B0,g,W0),M0.unbindTexture()};let zY=T.createFramebuffer(),CY=T.createFramebuffer();if(this.copyTextureToTexture=function(V,x,l=null,d=null,g=0,W0=null){if(W0===null)if(g!==0)X9("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),W0=g,g=0;else W0=0;let N0,B0,k0,b0,p0,S0,o0,H8,F8,E8=V.isCompressedTexture?V.mipmaps[W0]:V.image;if(l!==null)N0=l.max.x-l.min.x,B0=l.max.y-l.min.y,k0=l.isBox3?l.max.z-l.min.z:1,b0=l.min.x,p0=l.min.y,S0=l.isBox3?l.min.z:0;else{let J6=Math.pow(2,-g);if(N0=Math.floor(E8.width*J6),B0=Math.floor(E8.height*J6),V.isDataArrayTexture)k0=E8.depth;else if(V.isData3DTexture)k0=Math.floor(E8.depth*J6);else k0=1;b0=0,p0=0,S0=0}if(d!==null)o0=d.x,H8=d.y,F8=d.z;else o0=0,H8=0,F8=0;let X8=C0.convert(x.format),f0=C0.convert(x.type),N8;if(x.isData3DTexture)A0.setTexture3D(x,0),N8=T.TEXTURE_3D;else if(x.isDataArrayTexture||x.isCompressedArrayTexture)A0.setTexture2DArray(x,0),N8=T.TEXTURE_2D_ARRAY;else A0.setTexture2D(x,0),N8=T.TEXTURE_2D;T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,x.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,x.unpackAlignment);let t0=T.getParameter(T.UNPACK_ROW_LENGTH),c8=T.getParameter(T.UNPACK_IMAGE_HEIGHT),p7=T.getParameter(T.UNPACK_SKIP_PIXELS),n8=T.getParameter(T.UNPACK_SKIP_ROWS),f9=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,E8.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,E8.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,b0),T.pixelStorei(T.UNPACK_SKIP_ROWS,p0),T.pixelStorei(T.UNPACK_SKIP_IMAGES,S0);let O8=V.isDataArrayTexture||V.isData3DTexture,e8=x.isDataArrayTexture||x.isData3DTexture;if(V.isDepthTexture){let J6=_0.get(V),y8=_0.get(x),d8=_0.get(J6.__renderTarget),HQ=_0.get(y8.__renderTarget);M0.bindFramebuffer(T.READ_FRAMEBUFFER,d8.__webglFramebuffer),M0.bindFramebuffer(T.DRAW_FRAMEBUFFER,HQ.__webglFramebuffer);for(let F7=0;F7<k0;F7++){if(O8)T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_0.get(V).__webglTexture,g,S0+F7),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_0.get(x).__webglTexture,W0,F8+F7);T.blitFramebuffer(b0,p0,N0,B0,o0,H8,N0,B0,T.DEPTH_BUFFER_BIT,T.NEAREST)}M0.bindFramebuffer(T.READ_FRAMEBUFFER,null),M0.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(g!==0||V.isRenderTargetTexture||_0.has(V)){let J6=_0.get(V),y8=_0.get(x);M0.bindFramebuffer(T.READ_FRAMEBUFFER,zY),M0.bindFramebuffer(T.DRAW_FRAMEBUFFER,CY);for(let d8=0;d8<k0;d8++){if(O8)T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,J6.__webglTexture,g,S0+d8);else T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,J6.__webglTexture,g);if(e8)T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,y8.__webglTexture,W0,F8+d8);else T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,y8.__webglTexture,W0);if(g!==0)T.blitFramebuffer(b0,p0,N0,B0,o0,H8,N0,B0,T.COLOR_BUFFER_BIT,T.NEAREST);else if(e8)T.copyTexSubImage3D(N8,W0,o0,H8,F8+d8,b0,p0,N0,B0);else T.copyTexSubImage2D(N8,W0,o0,H8,b0,p0,N0,B0)}M0.bindFramebuffer(T.READ_FRAMEBUFFER,null),M0.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(e8)if(V.isDataTexture||V.isData3DTexture)T.texSubImage3D(N8,W0,o0,H8,F8,N0,B0,k0,X8,f0,E8.data);else if(x.isCompressedArrayTexture)T.compressedTexSubImage3D(N8,W0,o0,H8,F8,N0,B0,k0,X8,E8.data);else T.texSubImage3D(N8,W0,o0,H8,F8,N0,B0,k0,X8,f0,E8);else if(V.isDataTexture)T.texSubImage2D(T.TEXTURE_2D,W0,o0,H8,N0,B0,X8,f0,E8.data);else if(V.isCompressedTexture)T.compressedTexSubImage2D(T.TEXTURE_2D,W0,o0,H8,E8.width,E8.height,X8,E8.data);else T.texSubImage2D(T.TEXTURE_2D,W0,o0,H8,N0,B0,X8,f0,E8);if(T.pixelStorei(T.UNPACK_ROW_LENGTH,t0),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,c8),T.pixelStorei(T.UNPACK_SKIP_PIXELS,p7),T.pixelStorei(T.UNPACK_SKIP_ROWS,n8),T.pixelStorei(T.UNPACK_SKIP_IMAGES,f9),W0===0&&x.generateMipmaps)T.generateMipmap(N8);M0.unbindTexture()},this.initRenderTarget=function(V){if(_0.get(V).__webglFramebuffer===void 0)A0.setupRenderTarget(V)},this.initTexture=function(V){if(V.isCubeTexture)A0.setTextureCube(V,0);else if(V.isData3DTexture)A0.setTexture3D(V,0);else if(V.isDataArrayTexture||V.isCompressedArrayTexture)A0.setTexture2DArray(V,0);else A0.setTexture2D(V,0);M0.unbindTexture()},this.resetState=function(){I=0,_=0,P=null,M0.reset(),V0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return P$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=i0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=i0._getUnpackColorSpace()}}var Yq=[[0,0],[0,-185],[61,-370],[270,-540],[320,-682],[256,-828],[299,-945],[499,-1000],[692,-883],[722,-710],[636,-550],[743,-372],[943,-272],[993,-99],[838,52],[587,151],[450,300],[274,385],[80,302],[0,152]],dJ=new P7(Yq.map(([J,Q])=>new A(J,0,Q)),!0);dJ.arcLengthDivisions=5000;var Y8=Math.round(dJ.getLength()),y7=7.35,f7=8,$6=(J)=>Math.atan2(Math.sin(J),Math.cos(J)),k8=(J,Q,$)=>Math.max(Q,Math.min(J,$)),F1=Array.from({length:Y8},(J,Q)=>{let $=dJ.getPointAt(Q/Y8),W=dJ.getTangentAt(Q/Y8);return{x:$.x,z:$.z,yaw:Math.atan2(W.x,-W.z)}});for(let J=0;J<Y8;J++)F1[J].k=$6(F1[(J+5)%Y8].yaw-F1[(J+Y8-5)%Y8].yaw)/10;function G8(J,Q=0){let $=(J%Y8+Y8)%Y8,W=Math.floor($),Z=$-W,H=F1[W],Y=F1[(W+1)%Y8],X=H.yaw+Z*$6(Y.yaw-H.yaw);return{x:H.x+(Y.x-H.x)*Z+Q*Math.cos(X),z:H.z+(Y.z-H.z)*Z+Q*Math.sin(X),yaw:X,k:H.k+Z*(Y.k-H.k)}}var _6=[2290,2640],I9=(J)=>k8(Math.min(J-_6[0],_6[1]-J)/14,0,1);var EH=`
varying vec3 dir;
void main(){
  dir=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
  gl_Position.z=gl_Position.w;
}`,qH=`
varying vec3 dir;
uniform sampler2D skyline, storms;
uniform float time, flash;
void main(){
  vec3 r=normalize(dir);
  float u=atan(r.x,-r.z)/6.283185+.50;
  float y=asin(clamp(r.y,-1.,1.));
  float farBank=1.-smoothstep(.20,.39,u)+smoothstep(.75,.92,u);
  float elevation=y*(1.+1.65*farBank);
  vec2 cityUV=vec2(u+.006,elevation*.967+.048);
  vec3 city=texture2D(skyline,cityUV).rgb;
  float skylineWeight=smoothstep(.30,.43,cityUV.x)*(1.-smoothstep(.75,.84,cityUV.x));
  vec3 cloud=texture2D(storms,vec2(u-.1+time*.00045,clamp(y*.73+.07,0.,1.))).rgb;
  float density=smoothstep(.44,.97,cloud.r);
  vec3 sky=mix(vec3(.008,.018,.045),vec3(.086,.167,.292),density)*(.28+.72*exp(-y*3.));
  sky+=vec3(.018,.039,.079)*exp(-abs(y)*7.);
  sky+=vec3(.32,.57,.77)*flash*density;
  float windows=smoothstep(.42,.87,max(city.r,city.b))*smoothstep(.36,.72,max(city.g,city.r));
  vec3 buildings=pow(city,vec3(3.25,2.95,2.50))*vec3(.34,.39,.62);
  buildings+=pow(city,vec3(4.))*windows*1.21;
  buildings=mix(buildings*vec3(.21,.15,.23),buildings,skylineWeight);
  float mask=clamp((city.g-.42)*3.+.8*windows+(1.-smoothstep(.04,.12,city.r)),0.,1.)*(1.-smoothstep(.27,.42,elevation));
  vec3 col=mix(sky,buildings,mix(1.-smoothstep(.01,.185,elevation),1.,mask)*(.74+.26*skylineWeight));
  col+=vec3(.088,.036,.023)*farBank*exp(-abs(y)*10.);
  col=mix(col,vec3(.04,.086,.15),.27*exp(-abs(y)*3.));
  if(y<-.018){
    float depth=-.04/y;
    float ripple=texture2D(storms,vec2(u*24.+time*.04,fract(depth*4.+time*.07))).r-.55;
    vec2 mirror=vec2(cityUV.x+.009*ripple,.048-(y+.018)*(1.+1.65*farBank)+ripple*.09);
    vec3 river=texture2D(skyline,mirror).rgb;
    river=pow(river,vec3(3.8))*vec3(.34,.42,.66)*max(.06,ripple*2.+.4);
    river*=mix(vec3(1.),vec3(.41,.28,.25)*exp(y*7.),farBank);
    col=mix(col,river+vec3(.008,.018,.032),smoothstep(.018,.029,-y));
  }
  gl_FragColor=vec4(col,1.);
}`,NH=`
varying vec2 path;
varying vec3 pos;
void main(){
 path=uv;pos=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,OH=`
uniform sampler2D reflected, asphalt;
uniform float time, wet, brake, flash, carLength;
uniform vec2 tunnel, screen, carPos, heading;
uniform vec4 guide;
varying vec2 path;
varying vec3 pos;
float stripe(float d,float width){
 float aa=clamp(fwidth(d)*.7,.001,.18);
 return 1.-smoothstep(width-aa,width+aa,abs(d));
}
float glow(vec2 q,vec2 size){vec2 a=q/size;return exp(-dot(a,a));}
void main(){
 vec3 ray=cameraPosition-pos;
 float dist=length(ray);
 vec2 uv=gl_FragCoord.xy/screen;
 vec3 a=texture2D(asphalt,path*.208).rgb;
 vec3 b=texture2D(asphalt,(path*.059).yx).rgb;
 vec3 c=texture2D(asphalt,path*.62).rgb;
 float m=(a.b-.55)*1.45+(b.b-.55)*2.6+(c.b-.55)*.55;
 float roof=smoothstep(0.,14.,min(path.y-tunnel.x,tunnel.y-path.y));
 float water=smoothstep(-.16,.27,m+.115*wet-.19*roof);
 vec2 noise=(a.rg-.5)*.59+(b.rg-.5)*.3+(c.rg-.5)*.23;
 vec2 waves=texture2D(asphalt,path*.46+vec2(time*.009,0.)).rg-.5;
 vec2 perturb=(noise*(1.2-.84*water)+waves*.18*wet)*vec2(.039,.19);
 float fresnel=pow(1.-clamp(ray.y/dist,0.,1.),3.);
 vec2 suv=vec2(uv.x,1.-uv.y)+perturb;
 vec2 blur=vec2(.0007,.002+.009*(1.-water));
 vec3 mirror=texture2D(reflected,suv).rgb*.31;
 mirror+=.22*(texture2D(reflected,suv+blur).rgb+texture2D(reflected,suv-blur).rgb);
 mirror+=.125*(texture2D(reflected,suv+blur*2.6).rgb+texture2D(reflected,suv-blur*2.6).rgb);
 float x=abs(path.x);
 float outside=stripe(x-6.66,.084);
 float dash=stripe(x-2.24,.075)*stripe(mod(path.y+4.22,9.)-4.5,1.63);
 float tileX=stripe(fract(path.x*.95)-.5,.25);
 float tileY=stripe(fract(path.y*.95+.25)-.5,.25);
 float grid=mix(tileX,1.-tileX,tileY)*stripe(path.y-.79,.79);
 float lines=max(max(outside,dash),grid);
 float dirt=clamp(.81+m*1.8,.12,1.);
 vec3 base=vec3(.012,.018,.027)*max(.12,1.+m*3.+noise.x*1.6);
 float puddle=texture2D(asphalt,path*.023).b-.55;
 water=clamp(water+puddle*2.8,0.,1.);
 float marks=.7+.3*smoothstep(.17,.56,abs(mod(path.x+2.24,4.48)-2.24)-.82);
 base*=marks;
 base+=mix(vec3(.39,.51,.67),vec3(.86,.60,.15),outside)*lines*dirt*.58;
 vec2 car=pos.xz-carPos;
 vec2 q=vec2(dot(car,vec2(-heading.y,heading.x)),dot(car,heading));
 float shadow=length(max(abs(q)-vec2(.79,carLength*.5-.45),0.));
 float ao=mix(.13,1.,smoothstep(-.05,.83,shadow));
 float lampDist=abs(mod(path.y+6.,30.)-15.);
 float pool=glow(vec2(x-5.2,lampDist),vec2(5.,7.3));
 vec3 lamp=mix(vec3(.99,.65,.35)*pool,vec3(.89,.35,.15)*(.76+.14*sin(path.y*1.2566)),roof);
 float beam=glow(vec2(max(0.,abs(q.x)-1.),q.y-7.),vec2(1.6+max(0.,q.y)*.135,8.))*smoothstep(1.8,3.6,q.y);
 float tail=glow(vec2(q.x,q.y+2.85),vec2(1.38,1.15));
 vec3 lit=base*(.86+lamp*2.4+vec3(.87,1.25,1.5)*beam*3.+flash*3.);
 float shine=(.14+.38*fresnel+.12*wet)*(.29+.72*water)*(1.-.45*lines);
 vec3 col=lit+mirror*shine*(1.-roof*.61)+lamp*.048*dirt+vec3(.08,.115,.16)*beam*dirt;
 col+=vec3(.33,.0015,.004)*tail*(.52+brake*1.15)*dirt;
 col*=ao;
 col=mix(col,mix(vec3(.03,.068,.116),vec3(.03,.032,.05),roof),1.-exp(-dist*dist*.000052));
 if(guide.x>=0.){
   float ahead=mod(path.y-guide.x,guide.w);
   float offset=(guide.y+guide.z*ahead)*(1.-smoothstep(0.,19.,ahead));
   float side=abs(path.x-offset);
   float fade=smoothstep(carLength*.5,carLength*.5+1.3,ahead)*(1.-smoothstep(45.,96.,ahead));
   float ribbon=stripe(side,.86);
   float edge=stripe(side-.83,.038);
   float pulse=mod(ahead-time*4.+side*1.36,13.)-6.5;
   float arrow=stripe(pulse,.23)*stripe(side,.53)*(1.-smoothstep(18.,40.,ahead));
   vec3 blue=vec3(.001,.13,1.)*(ribbon*.58+.28*exp(-side*side*.72));
   blue+=vec3(.03,.69,1.85)*(edge+.78*arrow);
   col=col*(1.-.52*ribbon*fade)+blue*fade*(.86+.14*dirt);
 }
 gl_FragColor=vec4(col,1.);
}`,FH=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,RH=`
uniform sampler2D image, soft;
uniform float time, wet, speed, shake;
uniform vec2 resolution;
varying vec2 vUv;
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
vec3 drops(vec2 uv,float scale,float phase){
 vec2 st=uv*vec2(resolution.x/resolution.y,1.)*scale;
 float tm=time*.65+phase;
 vec2 id=floor(st),f=fract(st)-.5;
 float n=hash(id);
 float age=fract(n*32.+tm*(.14+n*.18));
 f+=vec2(hash(id+.13)-.5,hash(id+.36)-.5)*.61;
 f.y+=age*age*.21;
 f.y*=.82;
 float s=(.016+.078*n)*smoothstep(0.,.12,age)*(1.-smoothstep(.75,1.,age));
 float alpha=1.-smoothstep(s*.55,s+.0035,length(f));
 return vec3(f*alpha,alpha)*step(.62,n);
}
float luma(vec2 uv){
 float l=dot(texture2D(image,uv).rgb,vec3(.25,.65,.1));
 return l/(l+.18);
}
vec3 tone(vec3 c){
 return c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
}
void main(){
 vec2 centered=vUv-.5;
 float edge=dot(centered,centered);
 vec3 rain=drops(vUv,15.,2.)+drops(vUv,32.,0.);
 rain*=wet*smoothstep(.012,.33,edge);
 vec2 uv=vUv+rain.xy*.44;
 vec3 col=texture2D(image,uv).rgb;
 float f=clamp(speed*speed*smoothstep(.066,.4,edge)*.027+shake*.009,0.,.031);
 vec3 smear=texture2D(image,uv-centered*f).rgb+texture2D(image,uv-centered*f*.5).rgb;
 col=mix(col,smear*.5,min(.65,30.*f));
 vec3 glow=texture2D(soft,uv,-.5).rgb*.31+texture2D(soft,uv,1.6).rgb*.35;
 glow+=vec3(.045,.07,.10)*rain.z*(.55+rain.y*13.);
 float gain=1.18-.94*edge;
 col=tone((col+glow)*gain);
 // 沿高反差边缘插值，先压缩高光，避免灯带的亮像素盖住相邻暗部。
 vec2 px=.75/resolution;
 float a=luma(uv-px),b=luma(uv+vec2(px.x,-px.y));
 float c=luma(uv+vec2(-px.x,px.y)),d=luma(uv+px);
 vec2 tangent=vec2(a+b-c-d,b+d-a-c);
 float contrast=max(abs(tangent.x),abs(tangent.y));
 if(contrast>.24){
   vec2 delta=tangent*px/contrast;
   vec3 left=tone((textureLod(image,uv-delta,0.).rgb+glow)*gain);
   vec3 right=tone((textureLod(image,uv+delta,0.).rgb+glow)*gain);
   col=mix(col,(left+right)*.5,smoothstep(.24,.9,contrast)*.52);
 }
 col=pow(max(vec3(0.),col),vec3(.48,.465,.45));
 col+=.009*(hash(gl_FragCoord.xy+fract(time))-.5);
 gl_FragColor=vec4(col,1.);
}`,MH=`
uniform sampler2D image;
varying vec2 vUv;
void main(){
 vec2 offset=.65/vec2(textureSize(image,0));
 vec3 b=texture2D(image,vUv+offset).rgb+texture2D(image,vUv-offset).rgb;
 b+=texture2D(image,vUv+offset*vec2(-1.,1.)).rgb+texture2D(image,vUv+offset*vec2(1.,-1.)).rgb;
 gl_FragColor=vec4(max(vec3(0.),b*.25-.68),1.);
}`;function kH(){let J=document.createElement("canvas");J.width=J.height=128;let Q=J.getContext("2d"),$=Q.createRadialGradient(64,64,0,64,64,64);for(let[W,Z]of[[0,1],[0.07,0.87],[0.14,0.48],[0.25,0.26],[0.5,0.08],[1,0]])$.addColorStop(W,"rgba(255,255,255,"+Z+")");return Q.fillStyle=$,Q.fillRect(0,0,128,128),new L9(J)}function Xq(J){let Q=document.createElement("canvas");Q.width=1024,Q.height=160;let $=Q.getContext("2d");$.fillStyle="#081723",$.fillRect(0,0,1024,160),$.fillStyle="#7beefa",$.fillRect(0,153,1024,7),$.font="94px Russo",$.textAlign="center",$.fillText(J?"SECTOR   0"+(J+1):"FINISH",512,116);for(let W=0;W<4;W++)for(let Z of[-1,1])$.save(),$.translate(512+Z*(314+42*W),80),$.scale(-Z,1),$.fillStyle=W<2?"#7beefa":"#eefaff",$.beginPath(),$.moveTo(-29,-42),$.lineTo(-7,-42),$.lineTo(25,0),$.lineTo(-7,42),$.lineTo(-29,42),$.lineTo(2,0),$.fill(),$.restore();return new L9(Q)}function Kq(){let J=document.createElement("canvas");J.width=J.height=512;let Q=J.getContext("2d"),$=Q.createLinearGradient(0,0,0,512);for(let[W,Z]of[[0,"#162136"],[0.12,"#49556a"],[0.34,"#172235"],[0.43,"#a24418"],[0.55,"#1e2230"],[0.82,"#131928"],[1,"#04070f"]])$.addColorStop(W,Z);Q.fillStyle=$,Q.fillRect(0,0,512,512),Q.fillStyle="#00071394";for(let W=0;W<512;W+=64)Q.fillRect(0,W,512,2);for(let W=0;W<512;W+=128)Q.fillRect(W,0,2,512);return new L9(J)}function DH(J,Q,$){let W=new q8(new G1(700,64,32),new l8({uniforms:$,side:x8,depthWrite:!1,vertexShader:EH,fragmentShader:qH}));W.frustumCulled=!1,W.renderOrder=-2,J.add(W);let Z=[],H=[],Y=[];for(let f=0;f<=Y8;f+=2){for(let v of[-1,1]){let u=v*(y7+0.3),b=G8(f,u);Z.push(b.x,0,b.z),H.push(u,f)}if(f<Y8)Y.push(f,f+1,f+2,f+1,f+3,f+2)}let X=new M8;X.setAttribute("position",new V8(Z,3)),X.setAttribute("uv",new V8(H,2)),X.setIndex(Y);let K=new q8(X,new l8({uniforms:$,vertexShader:NH,fragmentShader:OH}));J.add(K);let U=new Map,G=new Z8,E=new A(0,1,0),q=new R6({color:6516605,metalness:0.13,roughness:0.61}),F=new R6({color:8293529,metalness:0.69,roughness:0.34}),R=new R6({color:2174263,metalness:0.36,roughness:0.65}),k=(f,v,u)=>new p8({color:new T0(f,v,u)}),O=k(0.1,1.11,1.84),N=k(1.7,2.4,3.42),B=k(5,2.6,1.1),D=k(5,0.04,0.01),C=k(3.8,1.6,0.22),I=[],_=[];function P(f,v,u){let b=G8(f,v);return new A(b.x,u,b.z)}function y(f,v,u,b,Q0){if(G.position.addVectors(f,v).multiplyScalar(0.5),G.scale.set(u,v.distanceTo(f),b),G.quaternion.setFromUnitVectors(E,v.clone().sub(f).normalize()),G.updateMatrix(),!U.has(Q0))U.set(Q0,[]);U.get(Q0).push(G.matrix.clone())}function L(f,v,u,b,Q0,t,R0){let z0=G8(f,v);if(G.position.set(z0.x,u,z0.z),G.rotation.set(0,-z0.yaw,0),G.scale.set(b,Q0,t),G.updateMatrix(),!U.has(R0))U.set(R0,[]);U.get(R0).push(G.matrix.clone())}for(let f of[-1,1]){for(let v=0;v<Y8;v+=5){let u=f*(y7+0.14),b=5*(1-u*G8(v+2.5).k);if(L(v+2.5,u,0.32,0.31,0.68,b+0.05,q),L(v+2.5,u,0.57,0.34,0.16,b+0.05,R),L(v+2.5,u,0.78,0.09,0.32,0.1,F),L(v+2.5,u,0.925,0.15,0.09,b+0.06,F),L(v+2.5,f*(y7-0.021),0.6,0.022,0.045,b-0.066,f>0?B:O),L(v,f*(y7-0.04),0.41,0.07,0.13,0.24,f>0?C:D),v%10===0){if(L(v,f*6.44,0.017,0.085,0.035,0.16,N),f===1)for(let t of[-2.24,2.24])L(v,t,0.014,0.095,0.027,0.135,N)}let Q0=G8(v).k;if(v%15===0&&Q0*f<-0.0055){let t=f*7.48;L(v,t,1.27,0.08,1.36,0.08,F);let R0=P(v,t,1.67),z0=G8(v).yaw-f*0.42;G.position.copy(R0),G.rotation.set(0,-z0,0),G.scale.set(1.08,1.07,0.07),G.updateMatrix(),U.get(R).push(G.matrix.clone());let s0=(g0,s)=>R0.clone().add(new A(g0*Math.cos(z0)-0.06*Math.sin(z0),s,g0*Math.sin(z0)+0.06*Math.cos(z0)));for(let g0 of[-1,1])y(s0(0.22*f,0.4*g0),s0(-0.17*f,0),0.18,0.13,C)}}for(let v=9;v<Y8;v+=30){if(v>_6[0]&&v<_6[1])continue;let u=f*7.9;L(v,u,4.25,0.155,8.5,0.155,F),L(v,u,0.94,0.3,1.9,0.29,R),y(P(v,u,8.42),P(v,f*5.45,9.08),0.13,0.14,F),y(P(v,u,7.89),P(v,f*6.1,8.88),0.075,0.08,F),L(v,f*5.42,9.04,1.28,0.15,0.4,R),L(v,f*5.42,8.935,1.17,0.069,0.38,B),I.push(P(v,f*5.42,8.9))}}let z=new R6({color:4476256,metalness:0.42,roughness:0.36,emissive:16777215,emissiveMap:Kq(),emissiveIntensity:0.28}),S=[],p=k(2.65,0.52,0.055);for(let f=_6[0];f<_6[1];f+=5){let v=f+2.5,u=G8(v).k;L(v,0,8.36,18,0.8,5.58,R),L(v,0,7.97,1.24,0.42,5.12,F);for(let b of[-1,1]){let Q0=b*7.89,t=5.08*(1-Q0*u);if(L(v,Q0,4.16,0.55,8.32,t,q),L(v,b*7.56,3.18,0.09,4.44,t-0.085,z),L(v,b*7.5,3.52,0.07,0.49,t-0.08,R),L(v,b*7.46,3.49,0.04,0.09,t-0.09,p),L(v,b*7.6,6.69,0.9,2.58,t,R),L(v,b*6.85,7.26,0.66,1.7,t,F),L(v,b*4.18,7.82,0.34,0.41,4.39,B),L(v,b*1.21,7.86,0.09,0.15,5.07,F),f%20===0){if(L(v,b*7.4,4.55,0.19,0.23,1.5,N),S.push(P(v,b*7.27,4.55)),L(v,b*7.28,1.81,0.41,1.5,0.77,R),L(v,b*7.04,1.87,0.1,0.96,0.49,D),L(v,b*7.05,6.28,0.68,2.8,0.32,q),b===1)L(v,0,7.32,14.39,0.27,0.25,F)}}}for(let f of _6){L(f,0,8.89,19.6,2.6,1.5,F),L(f,0,7.54,16.5,0.18,1.67,B);for(let v of[-1,1])L(f,v*8.67,4.74,2.18,9.48,1.53,R),L(f-0.82,v*8,3.8,0.26,7.6,0.1,p),L(f-0.85,v*3.8,8.7,5.4,0.082,0.17,N)}for(let f of[68,248,840,970,1810,2000,2730,3040,3540]){for(let v of[-1,1]){let u=P(f,v*9.3,-0.65),b=P(f,v*1.6,42);y(u,b,1.33,2.05,q),y(P(f,v*8.62,0),P(f,v*0.98,42),0.17,2.13,O),y(P(f-1.12,v*9.35,0),P(f-1.12,v*1.58,42),0.35,0.14,N);for(let Q0 of[-1,1])for(let t=0;t<12;t++){let R0=P(f+Q0*(13+t*4),v*(8.3+Math.abs(G8(f).k)*t*t*7),0.46),z0=u.clone().lerp(b,0.45+0.047*t);y(R0,z0,0.074,0.074,F),y(R0,R0.clone().lerp(z0,0.078),0.105,0.105,O)}L(f,v*1.59,42.25,0.28,0.42,0.28,D),_.push(P(f,v*1.59,42.3))}L(f,0,32,6.82,1.65,1.53,q),L(f,0,31.1,6.93,0.14,1.61,O)}for(let f=0;f<f7;f++){let v=Y8*f/f7;for(let b of[-1,1])L(v,b*7.72,3.64,0.59,7.36,0.69,R),L(v,b*7.385,3.48,0.089,6.42,0.7,O);L(v,0,6.28,15.44,1.69,0.61,R),L(v,0,5.42,15.23,0.056,0.69,O);let u=new q8(new m6(10,1.58),new p8({map:Xq(f),color:new T0(1.5,1.7,1.8)}));u.position.copy(P(v-0.34,0,6.28)),u.rotation.y=-G8(v).yaw,J.add(u)}let n=new H7;for(let[f,v]of U){let u=new M9(n,f,v.length);v.forEach((b,Q0)=>u.setMatrixAt(Q0,b)),J.add(u)}function m(f,v,u){let b=new M8().setFromPoints(f),Q0=new Y7(b,new d6({size:v,color:u,map:Q.bloom,blending:V6,depthWrite:!1,transparent:!0,opacity:0.58}));J.add(Q0)}return m(I,7.4,16759172),m(I,2.5,16768173),m(S,6.4,10409983),m(_,5,16718093),K}function FW(J,Q){if(Q===z$)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===O9||Q===$1){let $=J.getIndex();if($===null){let Y=[],X=J.getAttribute("position");if(X!==void 0){for(let K=0;K<X.count;K++)Y.push(K);J.setIndex(Y),$=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let W=$.count-2,Z=[];if(Q===O9)for(let Y=1;Y<=W;Y++)Z.push($.getX(0)),Z.push($.getX(Y)),Z.push($.getX(Y+1));else for(let Y=0;Y<W;Y++)if(Y%2===0)Z.push($.getX(Y)),Z.push($.getX(Y+1)),Z.push($.getX(Y+2));else Z.push($.getX(Y+2)),Z.push($.getX(Y+1)),Z.push($.getX(Y));if(Z.length/3!==W)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let H=J.clone();return H.setIndex(Z),H.clearGroups(),H}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}class VW extends c6{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new IH(Q)}),this.register(function(Q){return new PH(Q)}),this.register(function(Q){return new xH(Q)}),this.register(function(Q){return new bH(Q)}),this.register(function(Q){return new gH(Q)}),this.register(function(Q){return new AH(Q)}),this.register(function(Q){return new SH(Q)}),this.register(function(Q){return new jH(Q)}),this.register(function(Q){return new vH(Q)}),this.register(function(Q){return new _H(Q)}),this.register(function(Q){return new yH(Q)}),this.register(function(Q){return new TH(Q)}),this.register(function(Q){return new hH(Q)}),this.register(function(Q){return new fH(Q)}),this.register(function(Q){return new CH(Q)}),this.register(function(Q){return new pH(Q)}),this.register(function(Q){return new lH(Q)})}load(J,Q,$,W){let Z=this,H;if(this.resourcePath!=="")H=this.resourcePath;else if(this.path!==""){let K=E7.extractUrlBase(J);H=E7.resolveURL(K,this.path)}else H=E7.extractUrlBase(J);this.manager.itemStart(J);let Y=function(K){if(W)W(K);else console.error(K);Z.manager.itemError(J),Z.manager.itemEnd(J)},X=new q1(this.manager);X.setPath(this.path),X.setResponseType("arraybuffer"),X.setRequestHeader(this.requestHeader),X.setWithCredentials(this.withCredentials),X.load(J,function(K){try{Z.parse(K,H,function(U){Q(U),Z.manager.itemEnd(J)},Y)}catch(U){Y(U)}},$,Y)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,$,W){let Z,H={},Y={},X=new TextDecoder;if(typeof J==="string")Z=JSON.parse(J);else if(J instanceof ArrayBuffer)if(X.decode(new Uint8Array(J,0,4))===dH){try{H[n0.KHR_BINARY_GLTF]=new mH(J)}catch(G){if(W)W(G);return}Z=JSON.parse(H[n0.KHR_BINARY_GLTF].content)}else Z=JSON.parse(X.decode(J));else Z=J;if(Z.asset===void 0||Z.asset.version[0]<2){if(W)W(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let K=new oH(Z,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});K.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let G=this.pluginCallbacks[U](K);if(!G.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");Y[G.name]=G,H[G.name]=!0}if(Z.extensionsUsed)for(let U=0;U<Z.extensionsUsed.length;++U){let G=Z.extensionsUsed[U],E=Z.extensionsRequired||[];switch(G){case n0.KHR_MATERIALS_UNLIT:H[G]=new wH;break;case n0.KHR_DRACO_MESH_COMPRESSION:H[G]=new uH(Z,this.dracoLoader);break;case n0.KHR_TEXTURE_TRANSFORM:H[G]=new cH;break;case n0.KHR_MESH_QUANTIZATION:H[G]=new nH;break;default:if(E.indexOf(G)>=0&&Y[G]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+G+'".')}}K.setExtensions(H),K.setPlugins(Y),K.parse($,W)}parseAsync(J,Q){let $=this;return new Promise(function(W,Z){$.parse(J,Q,W,Z)})}}function Uq(){let J={};return{get:function(Q){return J[Q]},add:function(Q,$){J[Q]=$},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}var n0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class CH{constructor(J){this.parser=J,this.name=n0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(Z.extensions&&Z.extensions[this.name]&&Z.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,Z.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,$="light:"+J,W=Q.cache.get($);if(W)return W;let Z=Q.json,X=((Z.extensions&&Z.extensions[this.name]||{}).lights||[])[J],K,U=new T0(16777215);if(X.color!==void 0)U.setRGB(X.color[0],X.color[1],X.color[2],g8);let G=X.range!==void 0?X.range:0;switch(X.type){case"directional":K=new T7(U),K.target.position.set(0,0,-1),K.add(K.target);break;case"point":K=new z9(U),K.distance=G;break;case"spot":K=new hJ(U),K.distance=G,X.spot=X.spot||{},X.spot.innerConeAngle=X.spot.innerConeAngle!==void 0?X.spot.innerConeAngle:0,X.spot.outerConeAngle=X.spot.outerConeAngle!==void 0?X.spot.outerConeAngle:Math.PI/4,K.angle=X.spot.outerConeAngle,K.penumbra=1-X.spot.innerConeAngle/X.spot.outerConeAngle,K.target.position.set(0,0,-1),K.add(K.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+X.type)}if(K.position.set(0,0,0),I6(K,X),X.intensity!==void 0)K.intensity=X.intensity;return K.name=Q.createUniqueName(X.name||"light_"+J),W=Promise.resolve(K),Q.cache.add($,W),W}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,$=this.parser,Z=$.json.nodes[J],Y=(Z.extensions&&Z.extensions[this.name]||{}).light;if(Y===void 0)return null;return this._loadLight(Y).then(function(X){return $._getNodeRef(Q.cache,Y,X)})}}class wH{constructor(){this.name=n0.KHR_MATERIALS_UNLIT}getMaterialType(){return p8}extendParams(J,Q,$){let W=[];J.color=new T0(1,1,1),J.opacity=1;let Z=Q.pbrMetallicRoughness;if(Z){if(Array.isArray(Z.baseColorFactor)){let H=Z.baseColorFactor;J.color.setRGB(H[0],H[1],H[2],g8),J.opacity=H[3]}if(Z.baseColorTexture!==void 0)W.push($.assignTexture(J,"map",Z.baseColorTexture,C6))}return Promise.all(W)}}class _H{constructor(J){this.parser=J,this.name=n0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let W=this.parser.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=W.extensions[this.name].emissiveStrength;if(Z!==void 0)Q.emissiveIntensity=Z;return Promise.resolve()}}class IH{constructor(J){this.parser=J,this.name=n0.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(H.clearcoatFactor!==void 0)Q.clearcoat=H.clearcoatFactor;if(H.clearcoatTexture!==void 0)Z.push($.assignTexture(Q,"clearcoatMap",H.clearcoatTexture));if(H.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=H.clearcoatRoughnessFactor;if(H.clearcoatRoughnessTexture!==void 0)Z.push($.assignTexture(Q,"clearcoatRoughnessMap",H.clearcoatRoughnessTexture));if(H.clearcoatNormalTexture!==void 0){if(Z.push($.assignTexture(Q,"clearcoatNormalMap",H.clearcoatNormalTexture)),H.clearcoatNormalTexture.scale!==void 0){let Y=H.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new F0(Y,Y)}}return Promise.all(Z)}}class PH{constructor(J){this.parser=J,this.name=n0.KHR_MATERIALS_DISPERSION}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let W=this.parser.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=W.extensions[this.name];return Q.dispersion=Z.dispersion!==void 0?Z.dispersion:0,Promise.resolve()}}class TH{constructor(J){this.parser=J,this.name=n0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(H.iridescenceFactor!==void 0)Q.iridescence=H.iridescenceFactor;if(H.iridescenceTexture!==void 0)Z.push($.assignTexture(Q,"iridescenceMap",H.iridescenceTexture));if(H.iridescenceIor!==void 0)Q.iridescenceIOR=H.iridescenceIor;if(Q.iridescenceThicknessRange===void 0)Q.iridescenceThicknessRange=[100,400];if(H.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessRange[0]=H.iridescenceThicknessMinimum;if(H.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessRange[1]=H.iridescenceThicknessMaximum;if(H.iridescenceThicknessTexture!==void 0)Z.push($.assignTexture(Q,"iridescenceThicknessMap",H.iridescenceThicknessTexture));return Promise.all(Z)}}class AH{constructor(J){this.parser=J,this.name=n0.KHR_MATERIALS_SHEEN}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[];Q.sheenColor=new T0(0,0,0),Q.sheenRoughness=0,Q.sheen=1;let H=W.extensions[this.name];if(H.sheenColorFactor!==void 0){let Y=H.sheenColorFactor;Q.sheenColor.setRGB(Y[0],Y[1],Y[2],g8)}if(H.sheenRoughnessFactor!==void 0)Q.sheenRoughness=H.sheenRoughnessFactor;if(H.sheenColorTexture!==void 0)Z.push($.assignTexture(Q,"sheenColorMap",H.sheenColorTexture,C6));if(H.sheenRoughnessTexture!==void 0)Z.push($.assignTexture(Q,"sheenRoughnessMap",H.sheenRoughnessTexture));return Promise.all(Z)}}class SH{constructor(J){this.parser=J,this.name=n0.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(H.transmissionFactor!==void 0)Q.transmission=H.transmissionFactor;if(H.transmissionTexture!==void 0)Z.push($.assignTexture(Q,"transmissionMap",H.transmissionTexture));return Promise.all(Z)}}class jH{constructor(J){this.parser=J,this.name=n0.KHR_MATERIALS_VOLUME}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(Q.thickness=H.thicknessFactor!==void 0?H.thicknessFactor:0,H.thicknessTexture!==void 0)Z.push($.assignTexture(Q,"thicknessMap",H.thicknessTexture));Q.attenuationDistance=H.attenuationDistance||1/0;let Y=H.attenuationColor||[1,1,1];return Q.attenuationColor=new T0().setRGB(Y[0],Y[1],Y[2],g8),Promise.all(Z)}}class vH{constructor(J){this.parser=J,this.name=n0.KHR_MATERIALS_IOR}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let W=this.parser.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=W.extensions[this.name];return Q.ior=Z.ior!==void 0?Z.ior:1.5,Promise.resolve()}}class yH{constructor(J){this.parser=J,this.name=n0.KHR_MATERIALS_SPECULAR}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(Q.specularIntensity=H.specularFactor!==void 0?H.specularFactor:1,H.specularTexture!==void 0)Z.push($.assignTexture(Q,"specularIntensityMap",H.specularTexture));let Y=H.specularColorFactor||[1,1,1];if(Q.specularColor=new T0().setRGB(Y[0],Y[1],Y[2],g8),H.specularColorTexture!==void 0)Z.push($.assignTexture(Q,"specularColorMap",H.specularColorTexture,C6));return Promise.all(Z)}}class fH{constructor(J){this.parser=J,this.name=n0.EXT_MATERIALS_BUMP}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(Q.bumpScale=H.bumpFactor!==void 0?H.bumpFactor:1,H.bumpTexture!==void 0)Z.push($.assignTexture(Q,"bumpMap",H.bumpTexture));return Promise.all(Z)}}class hH{constructor(J){this.parser=J,this.name=n0.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(H.anisotropyStrength!==void 0)Q.anisotropy=H.anisotropyStrength;if(H.anisotropyRotation!==void 0)Q.anisotropyRotation=H.anisotropyRotation;if(H.anisotropyTexture!==void 0)Z.push($.assignTexture(Q,"anisotropyMap",H.anisotropyTexture));return Promise.all(Z)}}class xH{constructor(J){this.parser=J,this.name=n0.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,$=Q.json,W=$.textures[J];if(!W.extensions||!W.extensions[this.name])return null;let Z=W.extensions[this.name],H=Q.options.ktx2Loader;if(!H)if($.extensionsRequired&&$.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,Z.source,H)}}class bH{constructor(J){this.parser=J,this.name=n0.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let H=Z.extensions[Q],Y=W.images[H.source],X=$.textureLoader;if(Y.uri){let K=$.options.manager.getHandler(Y.uri);if(K!==null)X=K}return $.loadTextureImage(J,H.source,X)}}class gH{constructor(J){this.parser=J,this.name=n0.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let H=Z.extensions[Q],Y=W.images[H.source],X=$.textureLoader;if(Y.uri){let K=$.options.manager.getHandler(Y.uri);if(K!==null)X=K}return $.loadTextureImage(J,H.source,X)}}class pH{constructor(J){this.name=n0.EXT_MESHOPT_COMPRESSION,this.parser=J}loadBufferView(J){let Q=this.parser.json,$=Q.bufferViews[J];if($.extensions&&$.extensions[this.name]){let W=$.extensions[this.name],Z=this.parser.getDependency("buffer",W.buffer),H=this.parser.options.meshoptDecoder;if(!H||!H.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return Z.then(function(Y){let X=W.byteOffset||0,K=W.byteLength||0,U=W.count,G=W.byteStride,E=new Uint8Array(Y,X,K);if(H.decodeGltfBufferAsync)return H.decodeGltfBufferAsync(U,G,E,W.mode,W.filter).then(function(q){return q.buffer});else return H.ready.then(function(){let q=new ArrayBuffer(U*G);return H.decodeGltfBuffer(new Uint8Array(q),U,G,E,W.mode,W.filter),q})})}else return null}}class lH{constructor(J){this.name=n0.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,$=Q.nodes[J];if(!$.extensions||!$.extensions[this.name]||$.mesh===void 0)return null;let W=Q.meshes[$.mesh];for(let K of W.primitives)if(K.mode!==W6.TRIANGLES&&K.mode!==W6.TRIANGLE_STRIP&&K.mode!==W6.TRIANGLE_FAN&&K.mode!==void 0)return null;let H=$.extensions[this.name].attributes,Y=[],X={};for(let K in H)Y.push(this.parser.getDependency("accessor",H[K]).then((U)=>{return X[K]=U,X[K]}));if(Y.length<1)return null;return Y.push(this.parser.createNodeMesh(J)),Promise.all(Y).then((K)=>{let U=K.pop(),G=U.isGroup?U.children:[U],E=K[0].count,q=[];for(let F of G){let R=new d0,k=new A,O=new N6,N=new A(1,1,1),B=new M9(F.geometry,F.material,E);for(let D=0;D<E;D++){if(X.TRANSLATION)k.fromBufferAttribute(X.TRANSLATION,D);if(X.ROTATION)O.fromBufferAttribute(X.ROTATION,D);if(X.SCALE)N.fromBufferAttribute(X.SCALE,D);B.setMatrixAt(D,R.compose(k,O,N))}for(let D in X)if(D==="_COLOR_0"){let C=X[D];B.instanceColor=new V7(C.array,C.itemSize,C.normalized)}else if(D!=="TRANSLATION"&&D!=="ROTATION"&&D!=="SCALE")F.geometry.setAttribute(D,X[D]);Z8.prototype.copy.call(B,F),this.parser.assignFinalMaterial(B),q.push(B)}if(U.isGroup)return U.clear(),U.add(...q),U;return q[0]})}}var dH="glTF",R1=12,LH={JSON:1313821514,BIN:5130562};class mH{constructor(J){this.name=n0.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,R1),$=new TextDecoder;if(this.header={magic:$.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==dH)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let W=this.header.length-R1,Z=new DataView(J,R1),H=0;while(H<W){let Y=Z.getUint32(H,!0);H+=4;let X=Z.getUint32(H,!0);if(H+=4,X===LH.JSON){let K=new Uint8Array(J,R1+H,Y);this.content=$.decode(K)}else if(X===LH.BIN){let K=R1+H;this.body=J.slice(K,K+Y)}H+=Y}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class uH{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=n0.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let $=this.json,W=this.dracoLoader,Z=J.extensions[this.name].bufferView,H=J.extensions[this.name].attributes,Y={},X={},K={};for(let U in H){let G=DW[U]||U.toLowerCase();Y[G]=H[U]}for(let U in J.attributes){let G=DW[U]||U.toLowerCase();if(H[U]!==void 0){let E=$.accessors[J.attributes[U]],q=P9[E.componentType];K[G]=q.name,X[G]=E.normalized===!0}}return Q.getDependency("bufferView",Z).then(function(U){return new Promise(function(G,E){W.decodeDracoFile(U,function(q){for(let F in q.attributes){let R=q.attributes[F],k=X[F];if(k!==void 0)R.normalized=k}G(q)},Y,K,g8,E)})})}}class cH{constructor(){this.name=n0.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);return J.needsUpdate=!0,J}}class nH{constructor(){this.name=n0.KHR_MESH_QUANTIZATION}}class BW extends X7{constructor(J,Q,$,W){super(J,Q,$,W)}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W*3+W;for(let H=0;H!==W;H++)Q[H]=$[Z+H];return Q}interpolate_(J,Q,$,W){let Z=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,X=Y*2,K=Y*3,U=W-Q,G=($-Q)/U,E=G*G,q=E*G,F=J*K,R=F-K,k=-2*q+3*E,O=q-E,N=1-k,B=O-E+G;for(let D=0;D!==Y;D++){let C=H[R+D+Y],I=H[R+D+X]*U,_=H[F+D+Y],P=H[F+D]*U;Z[D]=N*C+B*I+k*_+O*P}return Z}}var Gq=new N6;class sH extends BW{interpolate_(J,Q,$,W){let Z=super.interpolate_(J,Q,$,W);return Gq.fromArray(Z).normalize().toArray(Z),Z}}var W6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},P9={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},VH={9728:l6,9729:E6,9984:GJ,9985:E9,9986:z7,9987:q6},BH={33071:KJ,33648:UJ,10497:p6},RW={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},DW={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},q7={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Eq={CUBICSPLINE:void 0,LINEAR:RJ,STEP:B$},MW={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qq(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new R6({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Q7});return J.DefaultMaterial}function h7(J,Q,$){for(let W in $.extensions)if(J[W]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[W]=$.extensions[W]}function I6(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function Nq(J,Q,$){let W=!1,Z=!1,H=!1;for(let U=0,G=Q.length;U<G;U++){let E=Q[U];if(E.POSITION!==void 0)W=!0;if(E.NORMAL!==void 0)Z=!0;if(E.COLOR_0!==void 0)H=!0;if(W&&Z&&H)break}if(!W&&!Z&&!H)return Promise.resolve(J);let Y=[],X=[],K=[];for(let U=0,G=Q.length;U<G;U++){let E=Q[U];if(W){let q=E.POSITION!==void 0?$.getDependency("accessor",E.POSITION):J.attributes.position;Y.push(q)}if(Z){let q=E.NORMAL!==void 0?$.getDependency("accessor",E.NORMAL):J.attributes.normal;X.push(q)}if(H){let q=E.COLOR_0!==void 0?$.getDependency("accessor",E.COLOR_0):J.attributes.color;K.push(q)}}return Promise.all([Promise.all(Y),Promise.all(X),Promise.all(K)]).then(function(U){let G=U[0],E=U[1],q=U[2];if(W)J.morphAttributes.position=G;if(Z)J.morphAttributes.normal=E;if(H)J.morphAttributes.color=q;return J.morphTargetsRelative=!0,J})}function Oq(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let $=0,W=Q.weights.length;$<W;$++)J.morphTargetInfluences[$]=Q.weights[$];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let $=Q.extras.targetNames;if(J.morphTargetInfluences.length===$.length){J.morphTargetDictionary={};for(let W=0,Z=$.length;W<Z;W++)J.morphTargetDictionary[$[W]]=W}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fq(J){let Q,$=J.extensions&&J.extensions[n0.KHR_DRACO_MESH_COMPRESSION];if($)Q="draco:"+$.bufferView+":"+$.indices+":"+kW($.attributes);else Q=J.indices+":"+kW(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let W=0,Z=J.targets.length;W<Z;W++)Q+=":"+kW(J.targets[W]);return Q}function kW(J){let Q="",$=Object.keys(J).sort();for(let W=0,Z=$.length;W<Z;W++)Q+=$[W]+":"+J[$[W]]+";";return Q}function LW(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Rq(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Mq=new d0;class oH{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new Uq,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let $=!1,W=-1,Z=!1,H=-1;if(typeof navigator<"u"){let Y=navigator.userAgent;$=/^((?!chrome|android).)*safari/i.test(Y)===!0;let X=Y.match(/Version\/(\d+)/);W=$&&X?parseInt(X[1],10):-1,Z=Y.indexOf("Firefox")>-1,H=Z?Y.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||$&&W<17||Z&&H<98)this.textureLoader=new V9(this.options.manager);else this.textureLoader=new xJ(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new q1(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let $=this,W=this.json,Z=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(H){return H._markDefs&&H._markDefs()}),Promise.all(this._invokeAll(function(H){return H.beforeRoot&&H.beforeRoot()})).then(function(){return Promise.all([$.getDependencies("scene"),$.getDependencies("animation"),$.getDependencies("camera")])}).then(function(H){let Y={scene:H[0][W.scene||0],scenes:H[0],animations:H[1],cameras:H[2],asset:W.asset,parser:$,userData:{}};return h7(Z,Y,W),I6(Y,W),Promise.all($._invokeAll(function(X){return X.afterRoot&&X.afterRoot(Y)})).then(function(){for(let X of Y.scenes)X.updateMatrixWorld();J(Y)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],$=this.json.meshes||[];for(let W=0,Z=Q.length;W<Z;W++){let H=Q[W].joints;for(let Y=0,X=H.length;Y<X;Y++)J[H[Y]].isBone=!0}for(let W=0,Z=J.length;W<Z;W++){let H=J[W];if(H.mesh!==void 0){if(this._addNodeRef(this.meshCache,H.mesh),H.skin!==void 0)$[H.mesh].isSkinnedMesh=!0}if(H.camera!==void 0)this._addNodeRef(this.cameraCache,H.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,$){if(J.refs[Q]<=1)return $;let W=$.clone(),Z=(H,Y)=>{let X=this.associations.get(H);if(X!=null)this.associations.set(Y,X);for(let[K,U]of H.children.entries())Z(U,Y.children[K])};return Z($,W),W.name+="_instance_"+J.uses[Q]++,W}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let $=0;$<Q.length;$++){let W=J(Q[$]);if(W)return W}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let $=[];for(let W=0;W<Q.length;W++){let Z=J(Q[W]);if(Z)$.push(Z)}return $}getDependency(J,Q){let $=J+":"+Q,W=this.cache.get($);if(!W){switch(J){case"scene":W=this.loadScene(Q);break;case"node":W=this._invokeOne(function(Z){return Z.loadNode&&Z.loadNode(Q)});break;case"mesh":W=this._invokeOne(function(Z){return Z.loadMesh&&Z.loadMesh(Q)});break;case"accessor":W=this.loadAccessor(Q);break;case"bufferView":W=this._invokeOne(function(Z){return Z.loadBufferView&&Z.loadBufferView(Q)});break;case"buffer":W=this.loadBuffer(Q);break;case"material":W=this._invokeOne(function(Z){return Z.loadMaterial&&Z.loadMaterial(Q)});break;case"texture":W=this._invokeOne(function(Z){return Z.loadTexture&&Z.loadTexture(Q)});break;case"skin":W=this.loadSkin(Q);break;case"animation":W=this._invokeOne(function(Z){return Z.loadAnimation&&Z.loadAnimation(Q)});break;case"camera":W=this.loadCamera(Q);break;default:if(W=this._invokeOne(function(Z){return Z!=this&&Z.getDependency&&Z.getDependency(J,Q)}),!W)throw Error("Unknown type: "+J);break}this.cache.add($,W)}return W}getDependencies(J){let Q=this.cache.get(J);if(!Q){let $=this,W=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all(W.map(function(Z,H){return $.getDependency(J,H)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],$=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[n0.KHR_BINARY_GLTF].body);let W=this.options;return new Promise(function(Z,H){$.load(E7.resolveURL(Q.uri,W.path),Z,void 0,function(){H(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function($){let W=Q.byteLength||0,Z=Q.byteOffset||0;return $.slice(Z,Z+W)})}loadAccessor(J){let Q=this,$=this.json,W=this.json.accessors[J];if(W.bufferView===void 0&&W.sparse===void 0){let H=RW[W.type],Y=P9[W.componentType],X=W.normalized===!0,K=new Y(W.count*H);return Promise.resolve(new R8(K,H,X))}let Z=[];if(W.bufferView!==void 0)Z.push(this.getDependency("bufferView",W.bufferView));else Z.push(null);if(W.sparse!==void 0)Z.push(this.getDependency("bufferView",W.sparse.indices.bufferView)),Z.push(this.getDependency("bufferView",W.sparse.values.bufferView));return Promise.all(Z).then(function(H){let Y=H[0],X=RW[W.type],K=P9[W.componentType],U=K.BYTES_PER_ELEMENT,G=U*X,E=W.byteOffset||0,q=W.bufferView!==void 0?$.bufferViews[W.bufferView].byteStride:void 0,F=W.normalized===!0,R,k;if(q&&q!==G){let O=Math.floor(E/q),N="InterleavedBuffer:"+W.bufferView+":"+W.componentType+":"+O+":"+W.count,B=Q.cache.get(N);if(!B)R=new K(Y,O*q,W.count*q/U),B=new R9(R,q/U),Q.cache.add(N,B);k=new J7(B,X,E%q/U,F)}else{if(Y===null)R=new K(W.count*X);else R=new K(Y,E,W.count*X);k=new R8(R,X,F)}if(W.sparse!==void 0){let O=RW.SCALAR,N=P9[W.sparse.indices.componentType],B=W.sparse.indices.byteOffset||0,D=W.sparse.values.byteOffset||0,C=new N(H[1],B,W.sparse.count*O),I=new K(H[2],D,W.sparse.count*X);if(Y!==null)k=new R8(k.array.slice(),k.itemSize,k.normalized);k.normalized=!1;for(let _=0,P=C.length;_<P;_++){let y=C[_];if(k.setX(y,I[_*X]),X>=2)k.setY(y,I[_*X+1]);if(X>=3)k.setZ(y,I[_*X+2]);if(X>=4)k.setW(y,I[_*X+3]);if(X>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}k.normalized=F}return k})}loadTexture(J){let Q=this.json,$=this.options,Z=Q.textures[J].source,H=Q.images[Z],Y=this.textureLoader;if(H.uri){let X=$.manager.getHandler(H.uri);if(X!==null)Y=X}return this.loadTextureImage(J,Z,Y)}loadTextureImage(J,Q,$){let W=this,Z=this.json,H=Z.textures[J],Y=Z.images[Q],X=(Y.uri||Y.bufferView)+":"+H.sampler;if(this.textureCache[X])return this.textureCache[X];let K=this.loadImageSource(Q,$).then(function(U){if(U.flipY=!1,U.name=H.name||Y.name||"",U.name===""&&typeof Y.uri==="string"&&Y.uri.startsWith("data:image/")===!1)U.name=Y.uri;let E=(Z.samplers||{})[H.sampler]||{};return U.magFilter=VH[E.magFilter]||E6,U.minFilter=VH[E.minFilter]||q6,U.wrapS=BH[E.wrapS]||p6,U.wrapT=BH[E.wrapT]||p6,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==l6&&U.minFilter!==E6,W.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[X]=K,K}loadImageSource(J,Q){let $=this,W=this.json,Z=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((G)=>G.clone());let H=W.images[J],Y=self.URL||self.webkitURL,X=H.uri||"",K=!1;if(H.bufferView!==void 0)X=$.getDependency("bufferView",H.bufferView).then(function(G){K=!0;let E=new Blob([G],{type:H.mimeType});return X=Y.createObjectURL(E),X});else if(H.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");let U=Promise.resolve(X).then(function(G){return new Promise(function(E,q){let F=E;if(Q.isImageBitmapLoader===!0)F=function(R){let k=new L8(R);k.needsUpdate=!0,E(k)};Q.load(E7.resolveURL(G,Z.path),F,void 0,q)})}).then(function(G){if(K===!0)Y.revokeObjectURL(X);return I6(G,H),G.userData.mimeType=H.mimeType||Rq(H.uri),G}).catch(function(G){throw console.error("THREE.GLTFLoader: Couldn't load texture",X),G});return this.sourceCache[J]=U,U}assignTexture(J,Q,$,W){let Z=this;return this.getDependency("texture",$.index).then(function(H){if(!H)return null;if($.texCoord!==void 0&&$.texCoord>0)H=H.clone(),H.channel=$.texCoord;if(Z.extensions[n0.KHR_TEXTURE_TRANSFORM]){let Y=$.extensions!==void 0?$.extensions[n0.KHR_TEXTURE_TRANSFORM]:void 0;if(Y){let X=Z.associations.get(H);H=Z.extensions[n0.KHR_TEXTURE_TRANSFORM].extendTexture(H,Y),Z.associations.set(H,X)}}if(W!==void 0)H.colorSpace=W;return J[Q]=H,H})}assignFinalMaterial(J){let{geometry:Q,material:$}=J,W=Q.attributes.tangent===void 0,Z=Q.attributes.color!==void 0,H=Q.attributes.normal===void 0;if(J.isPoints){let Y="PointsMaterial:"+$.uuid,X=this.cache.get(Y);if(!X)X=new d6,u8.prototype.copy.call(X,$),X.color.copy($.color),X.map=$.map,X.sizeAttenuation=!1,this.cache.add(Y,X);$=X}else if(J.isLine){let Y="LineBasicMaterial:"+$.uuid,X=this.cache.get(Y);if(!X)X=new I7,u8.prototype.copy.call(X,$),X.color.copy($.color),X.map=$.map,this.cache.add(Y,X);$=X}if(W||Z||H){let Y="ClonedMaterial:"+$.uuid+":";if(W)Y+="derivative-tangents:";if(Z)Y+="vertex-colors:";if(H)Y+="flat-shading:";let X=this.cache.get(Y);if(!X){if(X=$.clone(),Z)X.vertexColors=!0;if(H)X.flatShading=!0;if(W){if(X.normalScale)X.normalScale.y*=-1;if(X.clearcoatNormalScale)X.clearcoatNormalScale.y*=-1}this.cache.add(Y,X),this.associations.set(X,this.associations.get($))}$=X}J.material=$}getMaterialType(){return R6}loadMaterial(J){let Q=this,$=this.json,W=this.extensions,Z=$.materials[J],H,Y={},X=Z.extensions||{},K=[];if(X[n0.KHR_MATERIALS_UNLIT]){let G=W[n0.KHR_MATERIALS_UNLIT];H=G.getMaterialType(),K.push(G.extendParams(Y,Z,Q))}else{let G=Z.pbrMetallicRoughness||{};if(Y.color=new T0(1,1,1),Y.opacity=1,Array.isArray(G.baseColorFactor)){let E=G.baseColorFactor;Y.color.setRGB(E[0],E[1],E[2],g8),Y.opacity=E[3]}if(G.baseColorTexture!==void 0)K.push(Q.assignTexture(Y,"map",G.baseColorTexture,C6));if(Y.metalness=G.metallicFactor!==void 0?G.metallicFactor:1,Y.roughness=G.roughnessFactor!==void 0?G.roughnessFactor:1,G.metallicRoughnessTexture!==void 0)K.push(Q.assignTexture(Y,"metalnessMap",G.metallicRoughnessTexture)),K.push(Q.assignTexture(Y,"roughnessMap",G.metallicRoughnessTexture));H=this._invokeOne(function(E){return E.getMaterialType&&E.getMaterialType(J)}),K.push(Promise.all(this._invokeAll(function(E){return E.extendMaterialParams&&E.extendMaterialParams(J,Y)})))}if(Z.doubleSided===!0)Y.side=b8;let U=Z.alphaMode||MW.OPAQUE;if(U===MW.BLEND)Y.transparent=!0,Y.depthWrite=!1;else if(Y.transparent=!1,U===MW.MASK)Y.alphaTest=Z.alphaCutoff!==void 0?Z.alphaCutoff:0.5;if(Z.normalTexture!==void 0&&H!==p8){if(K.push(Q.assignTexture(Y,"normalMap",Z.normalTexture)),Y.normalScale=new F0(1,1),Z.normalTexture.scale!==void 0){let G=Z.normalTexture.scale;Y.normalScale.set(G,G)}}if(Z.occlusionTexture!==void 0&&H!==p8){if(K.push(Q.assignTexture(Y,"aoMap",Z.occlusionTexture)),Z.occlusionTexture.strength!==void 0)Y.aoMapIntensity=Z.occlusionTexture.strength}if(Z.emissiveFactor!==void 0&&H!==p8){let G=Z.emissiveFactor;Y.emissive=new T0().setRGB(G[0],G[1],G[2],g8)}if(Z.emissiveTexture!==void 0&&H!==p8)K.push(Q.assignTexture(Y,"emissiveMap",Z.emissiveTexture,C6));return Promise.all(K).then(function(){let G=new H(Y);if(Z.name)G.name=Z.name;if(I6(G,Z),Q.associations.set(G,{materials:J}),Z.extensions)h7(W,G,Z);return G})}createUniqueName(J){let Q=Q8.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,$=this.extensions,W=this.primitiveCache;function Z(Y){return $[n0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(Y,Q).then(function(X){return zH(X,Y,Q)})}let H=[];for(let Y=0,X=J.length;Y<X;Y++){let K=J[Y],U=Fq(K),G=W[U];if(G)H.push(G.promise);else{let E;if(K.extensions&&K.extensions[n0.KHR_DRACO_MESH_COMPRESSION])E=Z(K);else E=zH(new M8,K,Q);W[U]={primitive:K,promise:E},H.push(E)}}return Promise.all(H)}loadMesh(J){let Q=this,$=this.json,W=this.extensions,Z=$.meshes[J],H=Z.primitives,Y=[];for(let X=0,K=H.length;X<K;X++){let U=H[X].material===void 0?qq(this.cache):this.getDependency("material",H[X].material);Y.push(U)}return Y.push(Q.loadGeometries(H)),Promise.all(Y).then(function(X){let K=X.slice(0,X.length-1),U=X[X.length-1],G=[];for(let q=0,F=U.length;q<F;q++){let R=U[q],k=H[q],O,N=K[q];if(k.mode===W6.TRIANGLES||k.mode===W6.TRIANGLE_STRIP||k.mode===W6.TRIANGLE_FAN||k.mode===void 0){if(O=Z.isSkinnedMesh===!0?new wJ(R,N):new q8(R,N),O.isSkinnedMesh===!0)O.normalizeSkinWeights();if(k.mode===W6.TRIANGLE_STRIP)O.geometry=FW(O.geometry,$1);else if(k.mode===W6.TRIANGLE_FAN)O.geometry=FW(O.geometry,O9)}else if(k.mode===W6.LINES)O=new D9(R,N);else if(k.mode===W6.LINE_STRIP)O=new k9(R,N);else if(k.mode===W6.LINE_LOOP)O=new IJ(R,N);else if(k.mode===W6.POINTS)O=new Y7(R,N);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+k.mode);if(Object.keys(O.geometry.morphAttributes).length>0)Oq(O,Z);if(O.name=Q.createUniqueName(Z.name||"mesh_"+J),I6(O,Z),k.extensions)h7(W,O,k);Q.assignFinalMaterial(O),G.push(O)}for(let q=0,F=G.length;q<F;q++)Q.associations.set(G[q],{meshes:J,primitives:q});if(G.length===1){if(Z.extensions)h7(W,G[0],Z);return G[0]}let E=new h8;if(Z.extensions)h7(W,E,Z);Q.associations.set(E,{meshes:J});for(let q=0,F=G.length;q<F;q++)E.add(G[q]);return E})}loadCamera(J){let Q,$=this.json.cameras[J],W=$[$.type];if(!W){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if($.type==="perspective")Q=new C8(A$.radToDeg(W.yfov),W.aspectRatio||1,W.znear||1,W.zfar||2000000);else if($.type==="orthographic")Q=new G7(-W.xmag,W.xmag,W.ymag,-W.ymag,W.znear,W.zfar);if($.name)Q.name=this.createUniqueName($.name);return I6(Q,$),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],$=[];for(let W=0,Z=Q.joints.length;W<Z;W++)$.push(this._loadNodeShallow(Q.joints[W]));if(Q.inverseBindMatrices!==void 0)$.push(this.getDependency("accessor",Q.inverseBindMatrices));else $.push(null);return Promise.all($).then(function(W){let Z=W.pop(),H=W,Y=[],X=[];for(let K=0,U=H.length;K<U;K++){let G=H[K];if(G){Y.push(G);let E=new d0;if(Z!==null)E.fromArray(Z.array,K*16);X.push(E)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[K])}return new K1(Y,X)})}loadAnimation(J){let Q=this.json,$=this,W=Q.animations[J],Z=W.name?W.name:"animation_"+J,H=[],Y=[],X=[],K=[],U=[];for(let G=0,E=W.channels.length;G<E;G++){let q=W.channels[G],F=W.samplers[q.sampler],R=q.target,k=R.node,O=W.parameters!==void 0?W.parameters[F.input]:F.input,N=W.parameters!==void 0?W.parameters[F.output]:F.output;if(R.node===void 0)continue;H.push(this.getDependency("node",k)),Y.push(this.getDependency("accessor",O)),X.push(this.getDependency("accessor",N)),K.push(F),U.push(R)}return Promise.all([Promise.all(H),Promise.all(Y),Promise.all(X),Promise.all(K),Promise.all(U)]).then(function(G){let E=G[0],q=G[1],F=G[2],R=G[3],k=G[4],O=[];for(let B=0,D=E.length;B<D;B++){let C=E[B],I=q[B],_=F[B],P=R[B],y=k[B];if(C===void 0)continue;if(C.updateMatrix)C.updateMatrix();let L=$._createAnimationTracks(C,I,_,P,y);if(L)for(let z=0;z<L.length;z++)O.push(L[z])}let N=new vJ(Z,void 0,O);return I6(N,W),N})}createNodeMesh(J){let Q=this.json,$=this,W=Q.nodes[J];if(W.mesh===void 0)return null;return $.getDependency("mesh",W.mesh).then(function(Z){let H=$._getNodeRef($.meshCache,W.mesh,Z);if(W.weights!==void 0)H.traverse(function(Y){if(!Y.isMesh)return;for(let X=0,K=W.weights.length;X<K;X++)Y.morphTargetInfluences[X]=W.weights[X]});return H})}loadNode(J){let Q=this.json,$=this,W=Q.nodes[J],Z=$._loadNodeShallow(J),H=[],Y=W.children||[];for(let K=0,U=Y.length;K<U;K++)H.push($.getDependency("node",Y[K]));let X=W.skin===void 0?Promise.resolve(null):$.getDependency("skin",W.skin);return Promise.all([Z,Promise.all(H),X]).then(function(K){let U=K[0],G=K[1],E=K[2];if(E!==null)U.traverse(function(q){if(!q.isSkinnedMesh)return;q.bind(E,Mq)});for(let q=0,F=G.length;q<F;q++)U.add(G[q]);return U})}_loadNodeShallow(J){let Q=this.json,$=this.extensions,W=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let Z=Q.nodes[J],H=Z.name?W.createUniqueName(Z.name):"",Y=[],X=W._invokeOne(function(K){return K.createNodeMesh&&K.createNodeMesh(J)});if(X)Y.push(X);if(Z.camera!==void 0)Y.push(W.getDependency("camera",Z.camera).then(function(K){return W._getNodeRef(W.cameraCache,Z.camera,K)}));return W._invokeAll(function(K){return K.createNodeAttachment&&K.createNodeAttachment(J)}).forEach(function(K){Y.push(K)}),this.nodeCache[J]=Promise.all(Y).then(function(K){let U;if(Z.isBone===!0)U=new X1;else if(K.length>1)U=new h8;else if(K.length===1)U=K[0];else U=new Z8;if(U!==K[0])for(let G=0,E=K.length;G<E;G++)U.add(K[G]);if(Z.name)U.userData.name=Z.name,U.name=H;if(I6(U,Z),Z.extensions)h7($,U,Z);if(Z.matrix!==void 0){let G=new d0;G.fromArray(Z.matrix),U.applyMatrix4(G)}else{if(Z.translation!==void 0)U.position.fromArray(Z.translation);if(Z.rotation!==void 0)U.quaternion.fromArray(Z.rotation);if(Z.scale!==void 0)U.scale.fromArray(Z.scale)}if(!W.associations.has(U))W.associations.set(U,{});else if(Z.mesh!==void 0&&W.meshCache.refs[Z.mesh]>1){let G=W.associations.get(U);W.associations.set(U,{...G})}return W.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,$=this.json.scenes[J],W=this,Z=new h8;if($.name)Z.name=W.createUniqueName($.name);if(I6(Z,$),$.extensions)h7(Q,Z,$);let H=$.nodes||[],Y=[];for(let X=0,K=H.length;X<K;X++)Y.push(W.getDependency("node",H[X]));return Promise.all(Y).then(function(X){for(let U=0,G=X.length;U<G;U++)Z.add(X[U]);let K=(U)=>{let G=new Map;for(let[E,q]of W.associations)if(E instanceof u8||E instanceof L8)G.set(E,q);return U.traverse((E)=>{let q=W.associations.get(E);if(q!=null)G.set(E,q)}),G};return W.associations=K(Z),Z})}_createAnimationTracks(J,Q,$,W,Z){let H=[],Y=J.name?J.name:J.uuid,X=[];if(q7[Z.path]===q7.weights)J.traverse(function(E){if(E.morphTargetInfluences)X.push(E.name?E.name:E.uuid)});else X.push(Y);let K;switch(q7[Z.path]){case q7.weights:K=x6;break;case q7.rotation:K=u6;break;case q7.translation:case q7.scale:K=b6;break;default:switch($.itemSize){case 1:K=x6;break;case 2:case 3:default:K=b6;break}break}let U=W.interpolation!==void 0?Eq[W.interpolation]:RJ,G=this._getArrayFromAccessor($);for(let E=0,q=X.length;E<q;E++){let F=new K(X[E]+"."+q7[Z.path],Q.array,G,U);if(W.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(F);H.push(F)}return H}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let $=LW(Q.constructor),W=new Float32Array(Q.length);for(let Z=0,H=Q.length;Z<H;Z++)W[Z]=Q[Z]*$;Q=W}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function($){return new(this instanceof u6?sH:BW)(this.times,this.values,this.getValueSize()/3,$)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function kq(J,Q,$){let W=Q.attributes,Z=new m8;if(W.POSITION!==void 0){let X=$.json.accessors[W.POSITION],K=X.min,U=X.max;if(K!==void 0&&U!==void 0){if(Z.set(new A(K[0],K[1],K[2]),new A(U[0],U[1],U[2])),X.normalized){let G=LW(P9[X.componentType]);Z.min.multiplyScalar(G),Z.max.multiplyScalar(G)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let H=Q.targets;if(H!==void 0){let X=new A,K=new A;for(let U=0,G=H.length;U<G;U++){let E=H[U];if(E.POSITION!==void 0){let q=$.json.accessors[E.POSITION],F=q.min,R=q.max;if(F!==void 0&&R!==void 0){if(K.setX(Math.max(Math.abs(F[0]),Math.abs(R[0]))),K.setY(Math.max(Math.abs(F[1]),Math.abs(R[1]))),K.setZ(Math.max(Math.abs(F[2]),Math.abs(R[2]))),q.normalized){let k=LW(P9[q.componentType]);K.multiplyScalar(k)}X.max(K)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}Z.expandByVector(X)}J.boundingBox=Z;let Y=new a8;Z.getCenter(Y.center),Y.radius=Z.min.distanceTo(Z.max)/2,J.boundingSphere=Y}function zH(J,Q,$){let W=Q.attributes,Z=[];function H(Y,X){return $.getDependency("accessor",Y).then(function(K){J.setAttribute(X,K)})}for(let Y in W){let X=DW[Y]||Y.toLowerCase();if(X in J.attributes)continue;Z.push(H(W[Y],X))}if(Q.indices!==void 0&&!J.index){let Y=$.getDependency("accessor",Q.indices).then(function(X){J.setIndex(X)});Z.push(Y)}if(i0.workingColorSpace!==g8&&"COLOR_0"in W)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${i0.workingColorSpace}" not supported.`);return I6(J,Q),kq(J,Q,$),Promise.all(Z).then(function(){return Q.targets!==void 0?Nq(J,Q.targets,$):J})}var iH=function(){var J="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",Q="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",$=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),W=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var Z=WebAssembly.validate($)?X(Q):X(J),H,Y=WebAssembly.instantiate(Z,{}).then(function(N){H=N.instance,H.exports.__wasm_call_ctors()});function X(N){var B=new Uint8Array(N.length);for(var D=0;D<N.length;++D){var C=N.charCodeAt(D);B[D]=C>96?C-97:C>64?C-39:C+4}var I=0;for(var D=0;D<N.length;++D)B[I++]=B[D]<60?W[B[D]]:(B[D]-60)*64+B[++D];return B.buffer.slice(0,I)}function K(N,B,D,C,I,_,P){var y=N.exports.sbrk,L=C+3&-4,z=y(L*I),S=y(_.length),p=new Uint8Array(N.exports.memory.buffer);p.set(_,S);var n=B(z,C,I,S,_.length);if(n==0&&P)P(z,L,I);if(D.set(p.subarray(z,z+C*I)),y(z-y(0)),n!=0)throw Error("Malformed buffer data: "+n)}var U={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},G={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},E=[],q=0;function F(N){var B={object:new Worker(N),pending:0,requests:{}};return B.object.onmessage=function(D){var C=D.data;B.pending-=C.count,B.requests[C.id][C.action](C.value),delete B.requests[C.id]},B}function R(N){var B="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(Z)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+O.name+";"+K.toString()+O.toString(),D=new Blob([B],{type:"text/javascript"}),C=URL.createObjectURL(D);for(var I=E.length;I<N;++I)E[I]=F(C);for(var I=N;I<E.length;++I)E[I].object.postMessage({});E.length=N,URL.revokeObjectURL(C)}function k(N,B,D,C,I){var _=E[0];for(var P=1;P<E.length;++P)if(E[P].pending<_.pending)_=E[P];return new Promise(function(y,L){var z=new Uint8Array(D),S=++q;_.pending+=N,_.requests[S]={resolve:y,reject:L},_.object.postMessage({id:S,count:N,size:B,source:z,mode:C,filter:I},[z.buffer])})}function O(N){var B=N.data;if(!B.id)return self.close();self.ready.then(function(D){try{var C=new Uint8Array(B.count*B.size);K(D,D.exports[B.mode],C,B.count,B.size,B.source,D.exports[B.filter]),self.postMessage({id:B.id,count:B.count,action:"resolve",value:C},[C.buffer])}catch(I){self.postMessage({id:B.id,count:B.count,action:"reject",value:I})}})}return{ready:Y,supported:!0,useWorkers:function(N){R(N)},decodeVertexBuffer:function(N,B,D,C,I){K(H,H.exports.meshopt_decodeVertexBuffer,N,B,D,C,H.exports[U[I]])},decodeIndexBuffer:function(N,B,D,C){K(H,H.exports.meshopt_decodeIndexBuffer,N,B,D,C)},decodeIndexSequence:function(N,B,D,C){K(H,H.exports.meshopt_decodeIndexSequence,N,B,D,C)},decodeGltfBuffer:function(N,B,D,C,I,_){K(H,H.exports[G[I]],N,B,D,C,H.exports[U[_]])},decodeGltfBufferAsync:function(N,B,D,C,I){if(E.length>0)return k(N,B,D,G[C],U[I]);return Y.then(function(){var _=new Uint8Array(N*B);return K(H,H.exports[G[C]],_,N,B,D,H.exports[U[I]]),_})}}}();var n6={i9:{name:"i9",mass:2740,power:395000,force:15400,wheelbase:3.15,height:1.757,size:5.225,radius:0.384,tail:1.08},l7:{name:"L7",mass:2460,power:330000,force:12600,wheelbase:3,height:1.761,size:5.05,radius:0.38,tail:1.13},l9:{name:"L9",mass:2570,power:330000,force:13400,wheelbase:3.105,height:1.821,size:5.22,radius:0.38,tail:1.13}},M1=[{name:"暴雨",rain:1,mu:0.67},{name:"中雨",rain:0.57,mu:0.76},{name:"小雨",rain:0.21,mu:0.85}],mJ=0.008333333333333333;function k1(J=0,Q=!1){return{noa:Q,s:J,d:0,v:0,side:0,yaw:G8(J).yaw,spin:0,steer:0,ax:0,ay:0,roll:0,pitch:0,wheel:0,impact:0,penalty:0,elapsed:0,braking:!1,slip:0,finished:!1}}var aH=(J)=>0.53/(1+J*J*0.0125)+0.009;function Dq(J,Q,$){let W=6+J.v*0.3,Z=G8(J.s,J.d),H=G8(J.s+W),Y=$6(Math.atan2(H.x-Z.x,Z.z-H.z)-J.yaw),X=Math.atan(2*Q.wheelbase*Math.sin(Y)/W)/aH(J.v),K=25-3*$.rain;for(let G=0;G<=120;G+=6){let E=Math.abs(G8(J.s+G).k),q=4.2*$.mu/Math.max(E,0.0001);K=Math.min(K,Math.sqrt(q+3.4*Math.max(0,G-15)))}let U=K-J.v;return{steer:k8(X,-1,1),gas:k8(U*0.24+0.045,0,0.58),brake:k8(-U*0.16,0,0.29),hand:!1}}function rH(J,Q,$,W){if(J.finished)return;let Z=mJ,{mass:H,wheelbase:Y}=Q,X=9.81,K=G8(J.s),U=Math.abs(J.v);if(J.noa)W=Dq(J,Q,$);let G=W.steer*aH(U);J.steer+=(G-J.steer)*(1-Math.exp(-Z*(W.steer?6.5:10)));let E=W.gas-W.brake;J.braking=E*J.v<-0.12||W.hand;let F=E<0&&J.v<=0?5000*k8(1-U/6,0,1):Math.min(Q.force,Q.power/Math.max(U,1))*k8((56-U)/5,0,1),R=E*(E*J.v<0?H*X:F),k=0.45*J.v*U+H*X*0.015*Math.tanh(J.v*3),O=I9(J.s),N=$.rain*(1-O)*k8((U-21)/32,0,1),B=($.mu+(0.92-$.mu)*O)*(1-0.2*N-(Math.abs(J.d)>5.8?0.18:0)),D=Y*0.49,C=Y-D,I=k8(C/Y-J.ax*0.59/(Y*X),0.3,0.72),_=H*X*I*B,P=H*X*(1-I)*B,y=J.braking?I:0.47,L=J.braking?0.965:0.945,z=k8(R*y,-_*L,_*L),S=W.hand?-P*0.96*Math.tanh(2*J.v):k8(R*(1-y),-P*L,P*L),p=Math.atan2(J.side+D*J.spin,Math.max(2,U))-J.steer*k8(J.v/2,-1,1),n=Math.atan2(J.side-C*J.spin,Math.max(2,U)),m=-Math.sqrt(Math.max(0,_*_-z*z))*Math.tanh(12*p),f=-Math.sqrt(Math.max(0,P*P-S*S))*Math.tanh(14*n),v=m*Math.cos(J.steer)+z*Math.sin(J.steer),u=(z*Math.cos(J.steer)-m*Math.sin(J.steer)+S-k)/H,b=(v+f)/H;if(J.ax+=(u-J.ax)*Z*10,J.ay+=(b-J.ay)*Z*10,J.spin+=((v*D-f*C)/(H*Y*Y*0.265)-J.spin*0.38)*Z,J.v+=(u+J.side*J.spin)*Z,J.side+=(b-J.v*J.spin)*Z,U<2){let s=Z*(2-U)*13;J.spin+=(J.v*Math.tan(J.steer)/Y-J.spin)*s,J.side+=(J.spin*C-J.side)*s}if(W.hand&&U<0.15)J.v=0;J.yaw=$6(J.yaw+J.spin*Z);let Q0=$6(J.yaw-K.yaw),t=Math.cos(Q0),R0=Math.sin(Q0),z0=J.v*t-J.side*R0,s0=J.v*R0+J.side*t;J.s+=Z*z0/(1-J.d*K.k),J.d+=Z*s0,J.impact=Math.max(0,J.impact-Z);let g0=y7-1*Math.abs(t)-Q.size*0.5*Math.abs(R0);if(Math.abs(J.d)>g0){let s=Math.sign(J.d);if(J.d=g0*s,s*s0>0){if(J.impact===0&&Math.abs(s0)>1.25)J.penalty+=2,J.impact=0.75;let X0=z0*(1-Math.min(0.65,0.046*Math.abs(s0)+0.82*Z));J.v=X0*t-0.22*s0*R0,J.side=-X0*R0-0.22*s0*t,J.spin-=k8(s*Math.abs(s0)*0.085,-0.8,0.8)*Math.sign(t),J.spin*=0.57}}if(J.s<0){if(J.s=0,z0<0)J.v=0,J.side=0}if(J.wheel+=J.v*Z/Q.radius,J.roll+=(-J.ay*0.009-J.roll)*Z*6,J.pitch+=(-J.ax*0.005-J.pitch)*Z*7,J.slip=Math.min(1,Math.max(Math.abs(p),Math.abs(n))*6),J.elapsed+=Z,J.s>=Y8)if(J.noa)J.s-=Y8;else J.s=Y8,J.finished=!0}var Lq=new VW().setMeshoptDecoder(iH);async function tH(J,{bloom:Q,skyline:$,wet:W,roadLight:Z,carPos:H,heading:Y}){let X=n6[J],K=new h8,U=new h8,{scene:G}=await Lq.loadAsync("./cars/"+J+".glb");K.add(U),U.add(G),U.position.y=X.height/2,G.rotation.y=-Math.PI/2;let E={},q=new Set,F=[],R=new Set;K.updateMatrixWorld(!0),G.traverse((y)=>{if(y.name.startsWith("Wheel"))(E[y.name.slice(5,7)]??=[]).push(y);if(!y.isMesh)return;let L=y.material;if(R.has(L))return;if(R.add(L),L.name==="TailStrip")L.emissive.setRGB(1,0.004,0.01),L.emissiveIntensity=5,L.side=b8,q.add(L);else if(L.name==="HeadStrip")L.emissiveIntensity=5,L.side=b8;else if(L.name==="Pearl"||L.name==="Tint"){if(L.name==="Tint")L.color.setRGB(0.004,0.012,0.019);L.envMapIntensity=L.name==="Tint"?0.86:1.42,L.onBeforeCompile=(z)=>{Object.assign(z.uniforms,{skyline:$,wet:W,roadLight:Z,carPos:H,heading:Y}),z.vertexShader=`varying vec3 localPos, surfacePos;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
            localPos=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
            surfacePos=(modelMatrix*vec4(position,1.)).xyz;`),z.fragmentShader=`varying vec3 localPos, surfacePos; uniform sampler2D skyline; uniform float wet; uniform vec2 carPos, heading; uniform vec3 roadLight;
`+z.fragmentShader.replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec3 tile=localPos*vec3(55.,48.,55.);
          vec3 cell=floor(tile);
          float seed=fract(sin(dot(mod(cell,111.),vec3(11.1,97.2,46.)))*4523.4);
          vec3 offset=fract(tile)-.5+vec3(.5-seed,seed-.5,.1)*.45;
          float bead=(1.-smoothstep(.075,.24,length(offset)))*smoothstep(.38,1.,seed);
          bead*=wet*(1.-smoothstep(.34,1.,length(fwidth(tile))));
          normal=normalize(normal+normalize(offset)*bead*.39);
          roughnessFactor=mix(roughnessFactor,.06,bead);
        `).replace("#include <opaque_fragment>",`
          vec3 eye=normalize(vViewPosition);
          vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
          float facing=1.-clamp(dot(eye,normal),0.,1.);
          float roof=roadLight.y;
          vec2 uvSky=vec2(atan(ray.x,-ray.z)/6.283185+.506,clamp(ray.y*.65+.044,.01,.48));
          vec3 city=texture2D(skyline,uvSky,roughness*8.).rgb;
          vec3 lights=pow(city,vec3(3.2))*vec3(.39,.61,1.)*(1.-roof);
          lights*=smoothstep(-.06,.04,ray.y);
          // 沿反射方向找灯具平面上的交点，让灯光随行驶划过车身。
          vec3 hit=surfacePos+ray*(mix(8.9,7.62,roof)-surfacePos.y)/max(.08,ray.y);
          float along=dot(hit.xz-carPos,heading)+roadLight.x;
          float across=abs(dot(hit.xz-carPos,vec2(-heading.y,heading.x))+roadLight.z);
          float lamp=abs(mod(along+6.,30.)-15.);
          vec2 delta=vec2(across-5.42,lamp)/vec2(1.22,.92);
          float strip=1.-smoothstep(.12,.47,abs(across-4.18));
          float overhead=mix(exp(-dot(delta,delta)),strip,roof);
          lights+=vec3(2.5,1.3,.58)*overhead*smoothstep(.15,.6,ray.y);
          outgoingLight+=lights*(.14+.46*facing*facing)*(1.3-roughness*3.);
          #include <opaque_fragment>
          `)}}else if(/轮胎|luntai/.test(L.name))L.color.multiplyScalar(0.26),L.roughness=0.61,L.metalness=0.05});for(let[y,L]of Object.entries(E)){let z=new m8;for(let n of L)z.expandByObject(n);let S=new h8,p=new h8;z.getCenter(S.position),K.add(S),S.add(p);for(let n of L)p.attach(n);F.push({hub:S,rotor:p,front:y[0]==="F"})}let k={i9:[-0.086,2.584,2.581,2.574,2.562,2.544,2.494,2.418],l7:[0.092,2.467,2.461,2.45,2.438,2.405,2.35,2.238],l9:[0.091,2.552,2.548,2.541,2.52,2.488,2.441,2.328]},[O,...N]=k[J],B=[];for(let y=-6;y<=6;y++)B.push(new A(y*0.12,O+0.026*(y/6)**4,-N[Math.abs(y)]));let D=new q8(new E1(new P7(B),60,0.014,6),new p8({color:new T0(2.7,4.2,5.5)}));U.add(D);let C=[];function I(y,L,z,S,p,n,m){let f=new CJ(new Y1({map:Q.value,color:n,opacity:m,transparent:!0,blending:V6,depthWrite:!1,fog:!1}));return f.position.set(y,L-X.height/2,z),f.scale.set(S,p,1),U.add(f),f}let _={i9:2.588,l9:2.61,l7:2.49}[J];for(let y=-6;y<=6;y++){let L=y*0.117;C.push(I(L,X.tail,_-0.26*L*L,0.84,0.32,16713750,0.25))}for(let y of B)I(y.x,y.y+X.height/2,y.z-0.021,0.55,0.24,10806271,0.165);for(let y of[-1,1])I(0.78*y,0.69,-X.size/2+0.14,1.7,1.1,12446463,0.76);function P(y){for(let L of F){if(L.front)L.hub.rotation.y=-y.steer;L.rotor.rotation.x=-y.wheel}U.rotation.z=-y.roll,U.rotation.x=-y.pitch;for(let L of q)L.emissiveIntensity=y.braking?12:4.8;for(let L of C)L.material.opacity=y.braking?0.52:0.25}return{rig:K,update:P}}var N7=(J=0,Q=0,$=0)=>new A(J,Q,$);async function eH(J){let Q=new NW({canvas:J,powerPreference:"high-performance",antialias:!1}),$=Q.extensions.has("EXT_color_buffer_float"),W=(Z0={})=>new O6(1,1,{type:$?C7:B6,...Z0}),Z=Q.getContext(),H=Z.getInternalformatParameter(Z.RENDERBUFFER,$?Z.RGBA16F:Z.RGBA8,Z.SAMPLES),Y=Z.getInternalformatParameter(Z.RENDERBUFFER,Z.DEPTH_COMPONENT24,Z.SAMPLES),X=[4,2].find((Z0)=>H.includes(Z0)&&Y.includes(Z0))||0,K=W({samples:X,resolveDepthBuffer:!1}),U=W(),G=W({generateMipmaps:!0,minFilter:q6,depthBuffer:!1}),E=new zJ,q=new C8(45,1,0.36,610),F=new C8,R=new V9,[k,O,N,B]=await Promise.all(["bund.webp","storm.webp","road.jpg","city.jpg"].map((Z0)=>R.loadAsync("./"+Z0)));for(let Z0 of[k,O,N])Z0.wrapS=p6;N.wrapT=p6,N.anisotropy=Math.min(8,Q.capabilities.getMaxAnisotropy()),B.colorSpace=C6,B.mapping=G9,E.environment=B,E.environmentIntensity=0.72,E.fog=new H1(4283254,0.0068);let D={skyline:k,storms:O,asphalt:N,bloom:kH()},C={...D,time:0,flash:0,wet:1,speed:0,brake:0,carLength:5.225,shake:0,image:K.texture,soft:G.texture,reflected:U.texture,resolution:new F0,tunnel:new F0(..._6),guide:new r0,roadLight:new A,screen:new F0,carPos:new F0,heading:new F0},I=Object.fromEntries(Object.entries(C).map(([Z0,a0])=>[Z0,{value:a0}])),_=DH(E,D,I),P=new yJ(13034751,3425116,1.19),y=new T7(13822463,1.72),L=new T7(9817087,1.85),z=new z9(16763530,55,16);y.position.set(-4,9,-6),L.position.set(5,3,6),E.add(P,y,L,z);let S={},p,n=!1,m=1;async function f(Z0){if(!S[Z0])S[Z0]=await tH(Z0,I);if(p)E.remove(p.rig);p=S[Z0],E.add(p.rig),I.carLength.value=n6[Z0].size}let v=(Z0)=>new q8(new m6(2,2),new l8({uniforms:I,depthTest:!1,depthWrite:!1,vertexShader:FH,fragmentShader:Z0})),u=new G7(-1,1,1,-1,0,1),b=v(MH),Q0=v(RH);function t(){n=!1;let Z0=innerWidth,a0=innerHeight,w=Math.min(Math.max(devicePixelRatio,1.4),3,Math.sqrt(3200000/(Z0*a0)))*m,M=Math.max(2,Math.round(Z0*w)),h=Math.max(2,Math.round(a0*w));q.aspect=Z0/a0,Q.setSize(M,h,!1),K.setSize(M,h);let o=Math.min(0.67,Math.sqrt(890000/(M*h)));U.setSize(Math.round(M*o),Math.round(h*o)),G.setSize(Math.round(M/4),Math.round(h/4)),I.resolution.value.set(M,h),I.screen.value.set(M,h)}addEventListener("resize",t),t();let R0=6200,z0=new Float32Array(R0*6),s0=new M8,g0=Float32Array.from({length:R0*3},Math.random),s=new R8(z0,3).setUsage(_$);s0.setAttribute("position",s);let X0=new D9(s0,new I7({color:10406376,transparent:!0,opacity:0.18,blending:V6,depthWrite:!1}));X0.frustumCulled=!1,E.add(X0);let K0=new M8,w0=520,x0=new R8(new Float32Array(w0*3),3);K0.setAttribute("position",x0);let I0=new Y7(K0,new d6({map:D.bloom,size:1.14,color:11390945,opacity:0.3,transparent:!0,blending:V6,depthWrite:!1}));I0.frustumCulled=!1,E.add(I0);function B8(Z0,a0,w,M){let h=Math.floor(R0*w);s0.setDrawRange(0,h*2);let{x:o,z:a}=q.position,c=Math.sin(Z0.yaw)*Z0.v*0.012,O0=-Math.cos(Z0.yaw)*Z0.v*0.012;X0.material.opacity=M?0.168:0.185;for(let r=0;r<h;r++){let H0=r*3,L0=H0*2,J0=g0[H0],Y0=g0[H0+1],C0=g0[H0+2],V0=(J0*27+a0*1.6-o%27+54)%27-13.5+o,U0=(Y0*27-a%27+54)%27-13.5+a,l0=((C0*13-a0*(10+2.3*J0))%13+13)%13,j=0.137+Y0*0.25;z0[L0]=V0,z0[L0+1]=l0,z0[L0+2]=U0,z0[L0+3]=V0-0.21*j+c,z0[L0+4]=l0+j,z0[L0+5]=U0+O0}if(s.needsUpdate=!0,I0.visible=!M&&Z0.v>2,!I0.visible)return;I0.position.copy(p.rig.position),I0.rotation.copy(p.rig.rotation),I0.material.opacity=Math.min(Z0.v/127,0.3)*w;for(let r=0;r<w0;r++){let H0=(g0[r]+a0*1.88)%1,L0=r%2?1:-1;x0.setXYZ(r,L0*(0.87+H0*(g0[r+900]-0.25)*2),0.06+H0*(1.18-H0)*g0[r+600]*Math.min(Z0.v/11,2.5),1.73+H0*Z0.v*0.38)}x0.needsUpdate=!0}let T=N7(),$8=N7(),y0=N7(),v0=0,M0=0,K8=0,_0=0,A0;function _8(Z0,a0,w,M,h,o,a){if(!p)return;let c=a0==="garage",O0=a0==="drive",r=q.aspect<=1;if(n&&!c&&!O0)return;n=!c&&!O0;let H0=I9(Z0.s),L0=Math.abs(Z0.v),J0=G8(Z0.s,Z0.d),Y0=p.rig.position.set(J0.x,0,J0.z);p.rig.rotation.y=-Z0.yaw,p.update(Z0);let C0=G8(Z0.s+8,Z0.d),V0=G8(Math.round((Z0.s-9)/30)*30+9,Z0.d<0?-5.48:5.48);if(z.position.set(V0.x,6.4,V0.z),H0>0)z.position.lerp(N7(Y0.x,5.75,Y0.z),H0);z.intensity=55+H0*(23+12*Math.cos(Z0.s*1.2566)),P.intensity=1.19-H0*0.53,L.intensity=1.85-H0*1.33,E.environmentIntensity=0.72-0.49*H0,E.fog.color.setRGB(0.052-0.021*H0,0.103-0.069*H0,0.18-0.129*H0),E.fog.density=0.0053+w*0.0023,I.time.value=h,I.wet.value=w*(1-0.93*H0),I.brake.value=+Z0.braking,I.speed.value=L0/49,I.shake.value=Z0.impact,I.carPos.value.set(Y0.x,Y0.z),I.heading.value.set(Math.sin(Z0.yaw),-Math.cos(Z0.yaw)),I.guide.value.set(Z0.noa?Z0.s:-1,Z0.d,$6(Z0.yaw-J0.yaw),Y8),I.roadLight.value.set(Z0.s,H0,Z0.d);let U0=h%17.9,l0=w>0.8?Math.exp(-Math.abs(U0-9.3)*13)+0.48*Math.exp(-Math.abs(U0-9.6)*21):0;I.flash.value=l0*(1-H0),y.intensity=(1.43+l0*3.2)*(1-0.84*H0);let j=r?55:43;if(c){let $0=a-0.66+Math.sin(h*0.16)*0.052,q0=r?6.15/q.aspect+0.35:Math.max(6.05,11.68/q.aspect+1.3);$8.set(Math.sin($0)*q0,1.36+0.095*Math.cos(h*0.39),Math.cos($0)*q0),y0.copy(Y0).add($8),T.copy(Y0).y=0.86,q.fov=r?49:36,q.setViewOffset(innerWidth,innerHeight,c&&!r?-innerWidth*0.139:innerWidth*0.036,r?innerHeight*0.094:-innerHeight*0.048,innerWidth,innerHeight),q.position.copy(y0),v0=Z0.yaw}else{if(q.clearViewOffset(),A0!==Z0)v0=Z0.yaw;A0=Z0,v0+=$6(Z0.yaw-v0)*(1-Math.exp(-o*7));let $0=M===2,q0=M===1,e=$0?Z0.yaw:v0,i=$0?-1.17:(q0?6.42:8.9)+(r?2.28:0)+L0*0.018+(Z0.noa?1:0),D0=$0?1.68:q0?1.66:Z0.noa?3.95:2.92;if($8.set(-Math.sin(e)*i,D0,Math.cos(e)*i),Z0.noa&&!$0){let P0=q0?-3.5:Math.sin(Z0.elapsed*0.21)*1.55;$8.addScaledVector(N7(Math.cos(e),0,Math.sin(e)),P0*(r?0.72:1))}if(y0.copy(Y0).add($8),!$0){let P0=G8(Z0.s-i*Math.cos(e-J0.yaw)),e0=N7(Math.cos(P0.yaw),0,Math.sin(P0.yaw)),J8=(y0.x-P0.x)*e0.x+(y0.z-P0.z)*e0.z;y0.addScaledVector(e0,k8(J8,-6.92,6.92)-J8)}if(y0.y+=0.004*Math.sin(h*51)*Math.min(1,L0/30)+Math.max(0,Z0.impact-0.5)*0.38*Math.sin(h*105),Z0.noa&&!$0){let P0=G8(Z0.s+(q0?3:9),Z0.d*0.6);T.set(P0.x,q0?0.99:0.48,P0.z)}else if(T.set(Y0.x+Math.sin(e)*10,$0?1.27:q0?0.95:0.34,Y0.z-Math.cos(e)*10),!$0)T.lerp(N7(C0.x,0.66,C0.z),0.18);q.fov=j+($0?21:q0?6:0)+Math.min(L0*0.23,11),q.position.copy(y0)}q.lookAt(T),q.updateProjectionMatrix(),B8(Z0,h,w*(1-H0),c),F.copy(q),F.position.y*=-1,F.up.set(0,1,0);let G0=q.getWorldDirection(N7());if(G0.y*=-1,F.lookAt(G0.add(F.position)),F.projectionMatrix.elements[9]*=-1,_.visible=X0.visible=I0.visible=!1,Q.setRenderTarget(U),Q.render(E,F),_.visible=X0.visible=!0,I0.visible=!c&&Z0.v>2,Q.setRenderTarget(K),Q.render(E,q),Q.setRenderTarget(G),Q.render(b,u),Q.setRenderTarget(null),Q.render(Q0,u),O0&&++K8>15){if(M0=M0*0.925+o*0.075,h-_0>3&&(M0>0.038&&m>0.7||M0<0.022&&m<1))m=k8(m+(M0>0.038?-0.1:0.08),0.7,1),_0=h,t()}}return{select:f,draw:_8}}var v8,JY,QY,uJ,zW,$Y,T9;function cJ(J){if(!v8){let $=function(Z,H){let Y=v8.createBufferSource(),X=v8.createBiquadFilter(),K=v8.createGain();return Y.buffer=Q,Y.loop=!0,X.type=Z,X.frequency.value=H,K.gain.value=0,Y.connect(X).connect(K).connect(T9),Y.start(),K.gain};v8=new AudioContext,T9=v8.createGain(),T9.gain.value=0,T9.connect(v8.destination);let Q=v8.createBuffer(2,v8.sampleRate*3,v8.sampleRate);for(let Z=0;Z<2;Z++){let H=Q.getChannelData(Z);for(let Y=0;Y<H.length;Y++)H[Y]=Math.random()*2-1}JY=$("bandpass",2850),$Y=$("lowpass",450),QY=$("bandpass",960),uJ=v8.createOscillator();let W=v8.createGain();zW=W.gain,zW.value=0,uJ.connect(W).connect(T9),uJ.start()}if(J)v8.resume();T9.gain.setTargetAtTime(J?0.72:0,v8.currentTime,0.05)}function WY(J,Q,$,W){if(!v8)return;let Z=v8.currentTime,H=$?Math.abs(Q.v)/50:0;JY.setTargetAtTime((0.035+0.11*J)*($?1:0.66),Z,0.12),$Y.setTargetAtTime(0.032+0.51*H,Z,0.15),QY.setTargetAtTime(H*(0.19+0.17*J+0.24*Q.slip),Z,0.07),zW.setTargetAtTime(H*(W?0.047:0.018),Z,0.09),uJ.frequency.setTargetAtTime(60+H*490,Z,0.042)}var A9=Math.PI/180;function ZY(J,Q,$){let W=Math.cos(J*A9)*Math.sin(Q*A9),Z=Math.sin(J*A9);return Math.asin(k8(W*Math.cos($*A9)+Z*Math.sin($*A9),-1,1))/A9}function HY(J){return Math.sign(J)*k8((Math.abs(J)-2)/26,0,1)}var h0=(J)=>document.getElementById(J),V1=h0("world"),v9=h0("panel"),sJ=document.querySelectorAll("[data-car]"),P6=new Set,x7={gas:0,brake:0,steer:0,hand:!1},w8="garage",s6="i9",g7=0,j0=k1(),D1=0,IW,JQ=0,b7=!1,CW=0,nJ=0,oJ=0,KY=0,iJ=!1,PW=!1,aJ=(J)=>[Math.floor(J/60),Math.floor(J%60)].map((Q)=>String(Q).padStart(2,"0")).join(":")+"."+String(Math.floor(J*1000)%1000).padStart(3,"0"),UY=()=>["rainline",s6,g7].join("-");function S9(){try{return Number(localStorage.getItem(UY()))||0}catch{return 0}}function QQ(){for(let J of sJ)J.setAttribute("aria-pressed",J.dataset.car===s6);for(let J of document.querySelectorAll("[data-rain]"))J.setAttribute("aria-pressed",+J.dataset.rain===g7);h0("best").textContent=S9()?aJ(S9()):"--:--.---",h0("variant").textContent="理想 "+n6[s6].name,h0("driver").textContent=n6[s6].name+" · "+M1[g7].name}function Z6(J,Q=1.6){h0("notice").textContent=J,KY=oJ+Q}var j9=h0("tilt"),TW=!1,rJ=0,wW,YY,_W;function XY({beta:J,gamma:Q}){if(!Number.isFinite(J)||!Number.isFinite(Q))return;let $=screen.orientation?.angle??window.orientation??0,W=ZY(J,Q,$);if($!==wW)clearTimeout(_W),wW=$,YY=W,Z6("体感已校准 · 左右倾斜转向",2.4);rJ=HY(W-YY),j9.querySelector("svg").style.transform="rotate("+rJ*30+"deg)"}function tJ(J){if(TW=J,j9.setAttribute("aria-pressed",J),rJ=0,wW=void 0,j9.querySelector("svg").style.transform="",clearTimeout(_W),removeEventListener("deviceorientation",XY),!J||w8!=="drive")return;addEventListener("deviceorientation",XY),_W=setTimeout(()=>{tJ(!1),Z6("未收到体感数据，请用方向键",3)},3000)}j9.onclick=async()=>{if(TW){tJ(!1),Z6("已关闭体感转向");return}let J=window.DeviceOrientationEvent;if(!J)return Z6("当前浏览器不支持体感转向",3);j9.disabled=!0;try{if(J.requestPermission&&await J.requestPermission()!=="granted")Z6("未授权体感，请用方向键",3);else if(w8==="drive"&&!j0.noa)Z6("请保持手机居中"),tJ(!0)}catch{Z6("无法开启体感，请用方向键",3)}finally{j9.disabled=!1}};function Vq(){P6.clear(),document.querySelectorAll(".hold").forEach((J)=>J.classList.remove("hold"))}function $Q(J){if(w8=J,document.body.dataset.mode=w8,document.body.toggleAttribute("data-noa",j0.noa),TW)tJ(!j0.noa&&(w8==="drive"||w8==="pause"));if(Vq(),nJ=0,v9.open)v9.close();document.activeElement?.blur()}function WQ(J=!1){if(PW){location.reload();return}if(!iJ)return;if(j0=k1(0,J),$Q("drive"),J)D1=0;else Z6(matchMedia("(pointer:coarse)").matches?"按住加速起步":"按 W 或 ↑ 起步",1/0);QQ()}function GY(J,Q,$){let W=h0(J);W.querySelector("use").setAttribute("href","#"+Q),W.title=$,W.setAttribute("aria-label",$)}function y9(J){let Q=J==="help",$=J==="pause";if(!Q)$Q(J);if(h0("heading").textContent=Q?"操作说明":$?"暂停":"计时完成",h0("state").textContent=Q?"CONTROLS":$?"PAUSED":"FINISH",h0("how").hidden=!Q,h0("summary").hidden=Q||j0.noa,h0("again").hidden=!$||j0.noa,h0("back").hidden=Q,h0("resume").textContent=Q?"知道了":j0.noa?"继续观景":$?"继续驾驶":"再跑一圈",!Q&&!j0.noa){let W=j0.elapsed+j0.penalty;if(!$&&(!S9()||W<S9())){h0("state").textContent="PERSONAL BEST";try{localStorage.setItem(UY(),W)}catch{}}h0("summary").textContent="理想 "+n6[s6].name+" · "+M1[g7].name+" · "+(j0.s/1000).toFixed(2)+` km
`+"总用时 "+aJ(W)+"　罚时 "+j0.penalty+" 秒"+(!$&&S9()?`
个人最佳 `+aJ(S9()):"")}v9.showModal()}function EY(){if(w8==="pause")$Q("drive");else if(w8==="finish")WQ();else v9.close()}function qY(){j0=k1(),$Q("garage"),JQ=0,QQ()}function NY(){let{elapsed:J,penalty:Q,s:$}=j0;if(j0.noa||!J)return;j0=k1($),j0.elapsed=J,j0.penalty=Q+3,Z6("重置车身  +3 秒")}function OY(){if(D1=(D1+1)%3,!j0.noa)Z6(["跟车视角","低机位","引擎盖视角"][D1])}async function FY(J){iJ=!1,h0("noa").disabled=h0("start").disabled=!0,h0("startText").textContent="正在加载";for(let Q of sJ)Q.disabled=!0;try{await IW.select(J),s6=J,QQ(),h0("startText").textContent="开始驾驶",h0("noa").disabled=!1,iJ=!0}catch(Q){console.error(Q),h0("startText").textContent="点击重试",PW=!0}finally{h0("start").disabled=!1;for(let Q of sJ)Q.disabled=!1}}for(let J of sJ)J.onclick=()=>{if(iJ&&J.dataset.car!==s6)FY(J.dataset.car)};for(let J of document.querySelectorAll("[data-rain]"))J.onclick=()=>{g7=+J.dataset.rain,QQ()};h0("start").onclick=h0("again").onclick=()=>WQ();h0("noa").onclick=()=>WQ(!0);h0("assist").onclick=()=>y9("help");h0("pauseGame").onclick=()=>y9("pause");h0("resume").onclick=EY;h0("recover").onclick=NY;h0("changeView").onclick=OY;h0("back").onclick=qY;v9.oncancel=(J)=>{if(J.preventDefault(),w8==="finish")qY();else EY()};h0("sound").onclick=()=>{b7=!b7,cJ(b7),GY("sound",b7?"speaker":"muted",b7?"静音":"开启声音")};h0("fullscreen").hidden=!document.fullscreenEnabled;h0("fullscreen").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.onfullscreenchange=()=>GY("fullscreen",document.fullscreenElement?"shrink":"expand",document.fullscreenElement?"退出全屏":"全屏");var D8=h0("map").getContext("2d"),eJ=new Path2D,RY=({x:J,z:Q})=>[200+(J-492)*0.255,200+(Q+310)*0.255];for(let J=0;J<Y8;J+=8)eJ.lineTo(...RY(G8(J)));eJ.closePath();function Bq(){h0("clock").textContent=aJ(j0.elapsed+j0.penalty),h0("penalty").textContent=j0.penalty?"+"+j0.penalty+" 秒":"",h0("progress").textContent="赛段 "+(1+Math.min(f7-1,Math.floor(j0.s*f7/Y8)))+" / "+f7,h0("done").style.width=j0.s/Y8*100+"%",h0("remaining").textContent="剩余 "+((Y8-j0.s)/1000).toFixed(2)+" km",h0("speed").textContent=Math.round(Math.abs(j0.v)*3.6),h0("gear").textContent=j0.v<-0.15?"R":"D",h0("power").style.width=k8(Math.abs(j0.v)/0.55,1,100)+"%",h0("traction").textContent=j0.slip>0.54?"轮胎打滑":j0.braking?"制动":"",h0("hints").style.opacity=j0.elapsed>7?"0":"1";let J=G8(j0.s),Q=G8(j0.s+k8(j0.v*3.3,68,142));if(oJ>=KY){let Z=$6(Q.yaw-J.yaw);h0("notice").textContent=Math.abs($6(j0.yaw-J.yaw))>1.75?"逆向行驶":Math.abs(Z)>0.4&&j0.v>19?(Z>0?"前方右弯":"前方左弯")+" · 减速":""}D8.clearRect(0,0,400,400),D8.strokeStyle="#00152ed9",D8.lineWidth=19,D8.stroke(eJ),D8.strokeStyle="#eeffffd9",D8.lineWidth=9,D8.stroke(eJ);let[$,W]=RY(J);D8.save(),D8.translate($,W),D8.rotate(j0.yaw),D8.fillStyle="#ccff44",D8.strokeStyle="#152419",D8.lineWidth=4,D8.beginPath(),D8.moveTo(0,-23),D8.lineTo(16,17),D8.lineTo(0,11),D8.lineTo(-16,17),D8.closePath(),D8.fill(),D8.stroke(),D8.restore()}var L1;V1.onpointerdown=(J)=>{if(w8!=="garage")return;L1={x:J.clientX,orbit:JQ},V1.setPointerCapture(J.pointerId)};V1.onpointermove=(J)=>{if(L1&&w8==="garage")JQ=L1.orbit+(J.clientX-L1.x)*5/innerWidth};V1.onlostpointercapture=()=>L1=null;var MY={ArrowUp:"KeyW",ArrowDown:"KeyS",ArrowLeft:"KeyA",ArrowRight:"KeyD"};addEventListener("keydown",(J)=>{if(v9.open||J.altKey||J.metaKey||J.ctrlKey)return;if(w8==="garage"){if(J.code==="Enter"&&(J.target===document.body||J.target.matches("[data-car],[data-rain]")))J.preventDefault(),WQ();return}if(w8!=="drive")return;let Q=MY[J.code]||J.code;if(!j0.noa&&["KeyW","KeyS","KeyA","KeyD","Space"].includes(Q))J.preventDefault(),P6.add(Q);if(J.repeat)return;if(Q==="KeyR")NY();if(Q==="KeyC")OY();if(Q==="Escape"||Q==="KeyP")J.preventDefault(),y9("pause")});addEventListener("keyup",(J)=>P6.delete(MY[J.code]||J.code));for(let J of document.querySelectorAll("[data-key]")){let Q=J.dataset.key;J.onpointerdown=($)=>{$.preventDefault(),J.setPointerCapture($.pointerId),J.classList.add("hold"),P6.add(Q)},J.onpointerup=J.onpointercancel=J.onlostpointercapture=()=>{P6.delete(Q),J.classList.remove("hold")},J.oncontextmenu=($)=>$.preventDefault()}addEventListener("blur",()=>{if(w8==="drive")y9("pause")});document.addEventListener("visibilitychange",()=>{if(document.hidden){if(w8==="drive")y9("pause");if(b7)cJ(!1)}else if(b7)cJ(!0);CW=0});function kY(J){let Q=Math.min(0.25,(J-(CW||J))/1000);if(CW=J,w8==="garage"||w8==="drive")oJ+=Q;if(w8==="drive"){if(x7.gas=+P6.has("KeyW"),x7.brake=+P6.has("KeyS"),x7.steer=P6.has("KeyD")-P6.has("KeyA")||rJ,x7.hand=P6.has("Space"),j0.noa||j0.elapsed||x7.gas){if(!j0.noa&&!j0.elapsed)Z6("计时开始",1);nJ+=Q;while(nJ>=mJ){let W=j0.penalty;if(rH(j0,n6[s6],M1[g7],x7),j0.penalty>W)Z6("碰撞护栏  +2 秒");nJ-=mJ}}if(!j0.noa)Bq();if(j0.finished)y9("finish")}let $=M1[g7].rain;IW.draw(j0,w8,$,D1,oJ,Q,JQ),WY($*(1-I9(j0.s)),j0,w8==="drive",j0.noa?j0.ax>0:x7.gas),requestAnimationFrame(kY)}try{await document.fonts.load("16px Russo"),IW=await eH(V1),await FY(s6),requestAnimationFrame(kY)}catch(J){console.error(J),h0("startText").textContent="请启用 WebGL 2",PW=!0,h0("start").disabled=!1}
