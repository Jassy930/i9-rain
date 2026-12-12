var NZ="180";var OZ=0,yQ=1,FZ=2;var fQ=1,RZ=2,k6=3,J7=0,b8=1,x8=2,Q7=0,s9=1,D6=2,hQ=3,bQ=4,MZ=5,K9=100,kZ=101,DZ=102,LZ=103,VZ=104,BZ=200,zZ=201,CZ=202,_Z=203,wZ=204,IZ=205,PZ=206,TZ=207,AZ=208,SZ=209,jZ=210,vZ=211,yZ=212,fZ=213,hZ=214,r1=0,t1=1,e1=2,o9=3,JJ=4,QJ=5,$J=6,WJ=7,bZ=0,xZ=1,gZ=2,x6=0,pZ=1,lZ=2,dZ=3,mZ=4,uZ=5,cZ=6,nZ=7;var X9=301,V7=302,U9=303,ZJ=304,i9=306,g6=1000,HJ=1001,YJ=1002,p6=1003,KJ=1004;var B7=1005;var U6=1006,G9=1007;var G6=1008;var L6=1009,sZ=1010,oZ=1011,a9=1012,xQ=1013,E9=1014,$7=1015,z7=1016,gQ=1017,pQ=1018,q9=1020,iZ=35902,aZ=35899,rZ=1021,tZ=1022,V6=1023,XJ=1026,r9=1027,eZ=1028,lQ=1029,JH=1030,dQ=1031;var mQ=1033,UJ=33776,GJ=33777,EJ=33778,qJ=33779,uQ=35840,cQ=35841,nQ=35842,sQ=35843,oQ=36196,iQ=37492,aQ=37496,rQ=37808,tQ=37809,eQ=37810,J$=37811,Q$=37812,$$=37813,W$=37814,Z$=37815,H$=37816,Y$=37817,K$=37818,X$=37819,U$=37820,G$=37821,E$=36492,q$=36494,N$=36495,O$=36283,F$=36284,R$=36285,M$=36286;var k$=2300,NJ=2301;var D$=0,t9=1,N9=2;var QH=3201;var $H=0,WH=1,C7="",B6="srgb",g8="srgb-linear",L$="linear",U8="srgb";var ZH=512,HH=513,YH=514,V$=515,KH=516,XH=517,UH=518,GH=519;var B$=35048;var z$="300 es",C$=2000;class W7{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let Z=W.indexOf(Q);if(Z!==-1)W.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let Z=0,H=W.length;Z<H;Z++)W[Z].call(this,J);J.target=null}}}var T8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],PW=1234567,m9=Math.PI/180,D7=180/Math.PI;function K6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(T8[J&255]+T8[J>>8&255]+T8[J>>16&255]+T8[J>>24&255]+"-"+T8[Q&255]+T8[Q>>8&255]+"-"+T8[Q>>16&15|64]+T8[Q>>24&255]+"-"+T8[$&63|128]+T8[$>>8&255]+"-"+T8[$>>16&255]+T8[$>>24&255]+T8[W&255]+T8[W>>8&255]+T8[W>>16&255]+T8[W>>24&255]).toLowerCase()}function u0(J,Q,$){return Math.max(Q,Math.min($,J))}function _$(J,Q){return(J%Q+Q)%Q}function NY(J,Q,$,W,Z){return W+(J-Q)*(Z-W)/($-Q)}function OY(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function u9(J,Q,$){return(1-$)*J+$*Q}function FY(J,Q,$,W){return u9(J,Q,1-Math.exp(-$*W))}function RY(J,Q=1){return Q-Math.abs(_$(J,Q*2)-Q)}function MY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function kY(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function DY(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function LY(J,Q){return J+Math.random()*(Q-J)}function VY(J){return J*(0.5-Math.random())}function BY(J){if(J!==void 0)PW=J;let Q=PW+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function zY(J){return J*m9}function CY(J){return J*D7}function _Y(J){return(J&J-1)===0&&J!==0}function wY(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function IY(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function PY(J,Q,$,W,Z){let{cos:H,sin:Y}=Math,K=H($/2),X=Y($/2),U=H((Q+W)/2),G=Y((Q+W)/2),E=H((Q-W)/2),q=Y((Q-W)/2),F=H((W-Q)/2),M=Y((W-Q)/2);switch(Z){case"XYX":J.set(K*G,X*E,X*q,K*U);break;case"YZY":J.set(X*q,K*G,X*E,K*U);break;case"ZXZ":J.set(X*E,X*q,K*G,K*U);break;case"XZX":J.set(K*G,X*M,X*F,K*U);break;case"YXY":J.set(X*F,K*G,X*M,K*U);break;case"ZYZ":J.set(X*M,X*F,K*G,K*U);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Z)}}function Y6(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function Q8(J,Q){switch(Q.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var w$={DEG2RAD:m9,RAD2DEG:D7,generateUUID:K6,clamp:u0,euclideanModulo:_$,mapLinear:NY,inverseLerp:OY,lerp:u9,damp:FY,pingpong:RY,smoothstep:MY,smootherstep:kY,randInt:DY,randFloat:LY,randFloatSpread:VY,seededRandom:BY,degToRad:zY,radToDeg:CY,isPowerOfTwo:_Y,ceilPowerOfTwo:wY,floorPowerOfTwo:IY,setQuaternionFromProperEuler:PY,normalize:Q8,denormalize:Y6};class O0{constructor(J=0,Q=0){O0.prototype.isVector2=!0,this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(u0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(u0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=this.x-J.x,H=this.y-J.y;return this.x=Z*$-H*W+J.x,this.y=Z*W+H*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class E6{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,Z,H,Y){let K=$[W+0],X=$[W+1],U=$[W+2],G=$[W+3],E=Z[H+0],q=Z[H+1],F=Z[H+2],M=Z[H+3];if(Y===0){J[Q+0]=K,J[Q+1]=X,J[Q+2]=U,J[Q+3]=G;return}if(Y===1){J[Q+0]=E,J[Q+1]=q,J[Q+2]=F,J[Q+3]=M;return}if(G!==M||K!==E||X!==q||U!==F){let k=1-Y,O=K*E+X*q+U*F+G*M,N=O>=0?1:-1,z=1-O*O;if(z>Number.EPSILON){let V=Math.sqrt(z),P=Math.atan2(V,O*N);k=Math.sin(k*P)/V,Y=Math.sin(Y*P)/V}let R=Y*N;if(K=K*k+E*R,X=X*k+q*R,U=U*k+F*R,G=G*k+M*R,k===1-Y){let V=1/Math.sqrt(K*K+X*X+U*U+G*G);K*=V,X*=V,U*=V,G*=V}}J[Q]=K,J[Q+1]=X,J[Q+2]=U,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,W,Z,H){let Y=$[W],K=$[W+1],X=$[W+2],U=$[W+3],G=Z[H],E=Z[H+1],q=Z[H+2],F=Z[H+3];return J[Q]=Y*F+U*G+K*q-X*E,J[Q+1]=K*F+U*E+X*G-Y*q,J[Q+2]=X*F+U*q+Y*E-K*G,J[Q+3]=U*F-Y*G-K*E-X*q,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:Z,_order:H}=J,Y=Math.cos,K=Math.sin,X=Y($/2),U=Y(W/2),G=Y(Z/2),E=K($/2),q=K(W/2),F=K(Z/2);switch(H){case"XYZ":this._x=E*U*G+X*q*F,this._y=X*q*G-E*U*F,this._z=X*U*F+E*q*G,this._w=X*U*G-E*q*F;break;case"YXZ":this._x=E*U*G+X*q*F,this._y=X*q*G-E*U*F,this._z=X*U*F-E*q*G,this._w=X*U*G+E*q*F;break;case"ZXY":this._x=E*U*G-X*q*F,this._y=X*q*G+E*U*F,this._z=X*U*F+E*q*G,this._w=X*U*G-E*q*F;break;case"ZYX":this._x=E*U*G-X*q*F,this._y=X*q*G+E*U*F,this._z=X*U*F-E*q*G,this._w=X*U*G+E*q*F;break;case"YZX":this._x=E*U*G+X*q*F,this._y=X*q*G+E*U*F,this._z=X*U*F-E*q*G,this._w=X*U*G-E*q*F;break;case"XZY":this._x=E*U*G-X*q*F,this._y=X*q*G-E*U*F,this._z=X*U*F+E*q*G,this._w=X*U*G+E*q*F;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+H)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],Z=Q[8],H=Q[1],Y=Q[5],K=Q[9],X=Q[2],U=Q[6],G=Q[10],E=$+Y+G;if(E>0){let q=0.5/Math.sqrt(E+1);this._w=0.25/q,this._x=(U-K)*q,this._y=(Z-X)*q,this._z=(H-W)*q}else if($>Y&&$>G){let q=2*Math.sqrt(1+$-Y-G);this._w=(U-K)/q,this._x=0.25*q,this._y=(W+H)/q,this._z=(Z+X)/q}else if(Y>G){let q=2*Math.sqrt(1+Y-$-G);this._w=(Z-X)/q,this._x=(W+H)/q,this._y=0.25*q,this._z=(K+U)/q}else{let q=2*Math.sqrt(1+G-$-Y);this._w=(H-W)/q,this._x=(Z+X)/q,this._y=(K+U)/q,this._z=0.25*q}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(u0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:Z,_w:H}=J,Y=Q._x,K=Q._y,X=Q._z,U=Q._w;return this._x=$*U+H*Y+W*X-Z*K,this._y=W*U+H*K+Z*Y-$*X,this._z=Z*U+H*X+$*K-W*Y,this._w=H*U-$*Y-W*K-Z*X,this._onChangeCallback(),this}slerp(J,Q){if(Q===0)return this;if(Q===1)return this.copy(J);let $=this._x,W=this._y,Z=this._z,H=this._w,Y=H*J._w+$*J._x+W*J._y+Z*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=H,this._x=$,this._y=W,this._z=Z,this;let K=1-Y*Y;if(K<=Number.EPSILON){let q=1-Q;return this._w=q*H+Q*this._w,this._x=q*$+Q*this._x,this._y=q*W+Q*this._y,this._z=q*Z+Q*this._z,this.normalize(),this}let X=Math.sqrt(K),U=Math.atan2(X,Y),G=Math.sin((1-Q)*U)/X,E=Math.sin(Q*U)/X;return this._w=H*G+this._w*E,this._x=$*G+this._x*E,this._y=W*G+this._y*E,this._z=Z*G+this._z*E,this._onChangeCallback(),this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(J=0,Q=0,$=0){A.prototype.isVector3=!0,this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(TW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(TW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*W,this.y=Z[1]*Q+Z[4]*$+Z[7]*W,this.z=Z[2]*Q+Z[5]*$+Z[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements,H=1/(Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*W+Z[12])*H,this.y=(Z[1]*Q+Z[5]*$+Z[9]*W+Z[13])*H,this.z=(Z[2]*Q+Z[6]*$+Z[10]*W+Z[14])*H,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,Z=J.x,H=J.y,Y=J.z,K=J.w,X=2*(H*W-Y*$),U=2*(Y*Q-Z*W),G=2*(Z*$-H*Q);return this.x=Q+K*X+H*G-Y*U,this.y=$+K*U+Y*X-Z*G,this.z=W+K*G+Z*U-H*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W,this.y=Z[1]*Q+Z[5]*$+Z[9]*W,this.z=Z[2]*Q+Z[6]*$+Z[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this.z=u0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this.z=u0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(u0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:Z}=J,H=Q.x,Y=Q.y,K=Q.z;return this.x=W*K-Z*Y,this.y=Z*H-$*K,this.z=$*Y-W*H,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return $Q.copy(this).projectOnVector(J),this.sub($Q)}reflect(J){return this.sub($Q.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(u0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var $Q=new A,TW=new E6;class l0{constructor(J,Q,$,W,Z,H,Y,K,X){if(l0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,H,Y,K,X)}set(J,Q,$,W,Z,H,Y,K,X){let U=this.elements;return U[0]=J,U[1]=W,U[2]=Y,U[3]=Q,U[4]=Z,U[5]=K,U[6]=$,U[7]=H,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,H=$[0],Y=$[3],K=$[6],X=$[1],U=$[4],G=$[7],E=$[2],q=$[5],F=$[8],M=W[0],k=W[3],O=W[6],N=W[1],z=W[4],R=W[7],V=W[2],P=W[5],_=W[8];return Z[0]=H*M+Y*N+K*V,Z[3]=H*k+Y*z+K*P,Z[6]=H*O+Y*R+K*_,Z[1]=X*M+U*N+G*V,Z[4]=X*k+U*z+G*P,Z[7]=X*O+U*R+G*_,Z[2]=E*M+q*N+F*V,Z[5]=E*k+q*z+F*P,Z[8]=E*O+q*R+F*_,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],H=J[4],Y=J[5],K=J[6],X=J[7],U=J[8];return Q*H*U-Q*Y*X-$*Z*U+$*Y*K+W*Z*X-W*H*K}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],H=J[4],Y=J[5],K=J[6],X=J[7],U=J[8],G=U*H-Y*X,E=Y*K-U*Z,q=X*Z-H*K,F=Q*G+$*E+W*q;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/F;return J[0]=G*M,J[1]=(W*X-U*$)*M,J[2]=(Y*$-W*H)*M,J[3]=E*M,J[4]=(U*Q-W*K)*M,J[5]=(W*Z-Y*Q)*M,J[6]=q*M,J[7]=($*K-X*Q)*M,J[8]=(H*Q-$*Z)*M,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,Z,H,Y){let K=Math.cos(Z),X=Math.sin(Z);return this.set($*K,$*X,-$*(K*H+X*Y)+H+J,-W*X,W*K,-W*(-X*H+K*Y)+Y+Q,0,0,1),this}scale(J,Q){return this.premultiply(WQ.makeScale(J,Q)),this}rotate(J){return this.premultiply(WQ.makeRotation(-J)),this}translate(J,Q){return this.premultiply(WQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var WQ=new l0;function I$(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function H9(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function EH(){let J=H9("canvas");return J.style.display="block",J}var AW={};function Y9(J){if(J in AW)return;AW[J]=!0,console.warn(J)}function qH(J,Q,$){return new Promise(function(W,Z){function H(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(H,$);break;default:W()}}setTimeout(H,$)})}var SW=new l0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),jW=new l0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function TY(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,H,Y){if(this.enabled===!1||H===Y||!H||!Y)return Z;if(this.spaces[H].transfer==="srgb")Z.r=f6(Z.r),Z.g=f6(Z.g),Z.b=f6(Z.b);if(this.spaces[H].primaries!==this.spaces[Y].primaries)Z.applyMatrix3(this.spaces[H].toXYZ),Z.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")Z.r=Z9(Z.r),Z.g=Z9(Z.g),Z.b=Z9(Z.b);return Z},workingToColorSpace:function(Z,H){return this.convert(Z,this.workingColorSpace,H)},colorSpaceToWorking:function(Z,H){return this.convert(Z,H,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,H=this.workingColorSpace){return Z.fromArray(this.spaces[H].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,H,Y){return Z.copy(this.spaces[H].toXYZ).multiply(this.spaces[Y].fromXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(Z,H){return Y9("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),J.workingToColorSpace(Z,H)},toWorkingColorSpace:function(Z,H){return Y9("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),J.colorSpaceToWorking(Z,H)}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:SW,fromXYZ:jW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:SW,fromXYZ:jW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var a0=TY();function f6(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function Z9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var p7;class P${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(p7===void 0)p7=H9("canvas");p7.width=J.width,p7.height=J.height;let W=p7.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=p7}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=H9("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),Z=W.data;for(let H=0;H<Z.length;H++)Z[H]=f6(Z[H]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(f6(Q[$]/255)*255);else Q[$]=f6(Q[$]);return{data:Q,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var AY=0;class e9{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:AY++}),this.uuid=K6(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(Q instanceof VideoFrame)J.set(Q.displayHeight,Q.displayWidth,0);else if(Q!==null)J.set(Q.width,Q.height,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let Z;if(Array.isArray(W)){Z=[];for(let H=0,Y=W.length;H<Y;H++)if(W[H].isDataTexture)Z.push(ZQ(W[H].image));else Z.push(ZQ(W[H]))}else Z=ZQ(W);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function ZQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return P$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var SY=0,HQ=new A;class V8 extends W7{constructor(J=V8.DEFAULT_IMAGE,Q=V8.DEFAULT_MAPPING,$=1001,W=1001,Z=1006,H=1008,Y=1023,K=1009,X=V8.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:SY++}),this.uuid=K6(),this.name="",this.source=new e9(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=Z,this.minFilter=H,this.anisotropy=X,this.format=Y,this.internalFormat=null,this.type=K,this.offset=new O0(0,0),this.repeat=new O0(1,1),this.center=new O0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new l0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(HQ).x}get height(){return this.source.getSize(HQ).y}get depth(){return this.source.getSize(HQ).z}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}V8.DEFAULT_IMAGE=null;V8.DEFAULT_MAPPING=300;V8.DEFAULT_ANISOTROPY=1;class t0{constructor(J=0,Q=0,$=0,W=1){t0.prototype.isVector4=!0,this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=this.w,H=J.elements;return this.x=H[0]*Q+H[4]*$+H[8]*W+H[12]*Z,this.y=H[1]*Q+H[5]*$+H[9]*W+H[13]*Z,this.z=H[2]*Q+H[6]*$+H[10]*W+H[14]*Z,this.w=H[3]*Q+H[7]*$+H[11]*W+H[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,Z,H=0.01,Y=0.1,K=J.elements,X=K[0],U=K[4],G=K[8],E=K[1],q=K[5],F=K[9],M=K[2],k=K[6],O=K[10];if(Math.abs(U-E)<0.01&&Math.abs(G-M)<0.01&&Math.abs(F-k)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(G+M)<0.1&&Math.abs(F+k)<0.1&&Math.abs(X+q+O-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let z=(X+1)/2,R=(q+1)/2,V=(O+1)/2,P=(U+E)/4,_=(G+M)/4,I=(F+k)/4;if(z>R&&z>V)if(z<0.01)$=0,W=0.707106781,Z=0.707106781;else $=Math.sqrt(z),W=P/$,Z=_/$;else if(R>V)if(R<0.01)$=0.707106781,W=0,Z=0.707106781;else W=Math.sqrt(R),$=P/W,Z=I/W;else if(V<0.01)$=0.707106781,W=0.707106781,Z=0;else Z=Math.sqrt(V),$=_/Z,W=I/Z;return this.set($,W,Z,Q),this}let N=Math.sqrt((k-F)*(k-F)+(G-M)*(G-M)+(E-U)*(E-U));if(Math.abs(N)<0.001)N=1;return this.x=(k-F)/N,this.y=(G-M)/N,this.z=(E-U)/N,this.w=Math.acos((X+q+O-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=u0(this.x,J.x,Q.x),this.y=u0(this.y,J.y,Q.y),this.z=u0(this.z,J.z,Q.z),this.w=u0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=u0(this.x,J,Q),this.y=u0(this.y,J,Q),this.z=u0(this.z,J,Q),this.w=u0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(u0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class T$ extends W7{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new t0(0,0,J,Q),this.scissorTest=!1,this.viewport=new t0(0,0,J,Q);let W={width:J,height:Q,depth:$.depth},Z=new V8(W);this.textures=[];let H=$.count;for(let Y=0;Y<H;Y++)this.textures[Y]=Z.clone(),this.textures[Y].isRenderTargetTexture=!0,this.textures[Y].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(J!==null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let W=0,Z=this.textures.length;W<Z;W++)this.textures[W].image.width=J,this.textures[W].image.height=Q,this.textures[W].image.depth=$,this.textures[W].isArrayTexture=this.textures[W].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new e9(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class q6 extends T${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class OJ extends V8{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class A$ extends V8{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class m8{constructor(J=new A(1/0,1/0,1/0),Q=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(W6.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(W6.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=W6.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0)for(let H=0,Y=Z.count;H<Y;H++){if(J.isMesh===!0)J.getVertexPosition(H,W6);else W6.fromBufferAttribute(Z,H);W6.applyMatrix4(J.matrixWorld),this.expandByPoint(W6)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();V1.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();V1.copy($.boundingBox)}V1.applyMatrix4(J.matrixWorld),this.union(V1)}}let W=J.children;for(let Z=0,H=W.length;Z<H;Z++)this.expandByObject(W[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,W6),W6.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(j9),B1.subVectors(this.max,j9),l7.subVectors(J.a,j9),d7.subVectors(J.b,j9),m7.subVectors(J.c,j9),s6.subVectors(d7,l7),o6.subVectors(m7,d7),F7.subVectors(l7,m7);let Q=[0,-s6.z,s6.y,0,-o6.z,o6.y,0,-F7.z,F7.y,s6.z,0,-s6.x,o6.z,0,-o6.x,F7.z,0,-F7.x,-s6.y,s6.x,0,-o6.y,o6.x,0,-F7.y,F7.x,0];if(!YQ(Q,l7,d7,m7,B1))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!YQ(Q,l7,d7,m7,B1))return!1;return z1.crossVectors(s6,o6),Q=[z1.x,z1.y,z1.z],YQ(Q,l7,d7,m7,B1)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,W6).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(W6).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return P6[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),P6[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),P6[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),P6[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),P6[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),P6[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),P6[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),P6[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(P6),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var P6=[new A,new A,new A,new A,new A,new A,new A,new A],W6=new A,V1=new m8,l7=new A,d7=new A,m7=new A,s6=new A,o6=new A,F7=new A,j9=new A,B1=new A,z1=new A,R7=new A;function YQ(J,Q,$,W,Z){for(let H=0,Y=J.length-3;H<=Y;H+=3){R7.fromArray(J,H);let K=Z.x*Math.abs(R7.x)+Z.y*Math.abs(R7.y)+Z.z*Math.abs(R7.z),X=Q.dot(R7),U=$.dot(R7),G=W.dot(R7);if(Math.max(-Math.max(X,U,G),Math.min(X,U,G))>K)return!1}return!0}var jY=new m8,v9=new A,KQ=new A;class a8{constructor(J=new A,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else jY.setFromPoints(J).getCenter($);let W=0;for(let Z=0,H=J.length;Z<H;Z++)W=Math.max(W,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;v9.subVectors(J,this.center);let Q=v9.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(v9,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else KQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(v9.copy(J.center).add(KQ)),this.expandByPoint(v9.copy(J.center).sub(KQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var T6=new A,XQ=new A,C1=new A,i6=new A,UQ=new A,_1=new A,GQ=new A;class O9{constructor(J=new A,Q=new A(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,T6)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=T6.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return T6.copy(this.origin).addScaledVector(this.direction,Q),T6.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){XQ.copy(J).add(Q).multiplyScalar(0.5),C1.copy(Q).sub(J).normalize(),i6.copy(this.origin).sub(XQ);let Z=J.distanceTo(Q)*0.5,H=-this.direction.dot(C1),Y=i6.dot(this.direction),K=-i6.dot(C1),X=i6.lengthSq(),U=Math.abs(1-H*H),G,E,q,F;if(U>0)if(G=H*K-Y,E=H*Y-K,F=Z*U,G>=0)if(E>=-F)if(E<=F){let M=1/U;G*=M,E*=M,q=G*(G+H*E+2*Y)+E*(H*G+E+2*K)+X}else E=Z,G=Math.max(0,-(H*E+Y)),q=-G*G+E*(E+2*K)+X;else E=-Z,G=Math.max(0,-(H*E+Y)),q=-G*G+E*(E+2*K)+X;else if(E<=-F)G=Math.max(0,-(-H*Z+Y)),E=G>0?-Z:Math.min(Math.max(-Z,-K),Z),q=-G*G+E*(E+2*K)+X;else if(E<=F)G=0,E=Math.min(Math.max(-Z,-K),Z),q=E*(E+2*K)+X;else G=Math.max(0,-(H*Z+Y)),E=G>0?Z:Math.min(Math.max(-Z,-K),Z),q=-G*G+E*(E+2*K)+X;else E=H>0?-Z:Z,G=Math.max(0,-(H*E+Y)),q=-G*G+E*(E+2*K)+X;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(W)W.copy(XQ).addScaledVector(C1,E);return q}intersectSphere(J,Q){T6.subVectors(J.center,this.origin);let $=T6.dot(this.direction),W=T6.dot(T6)-$*$,Z=J.radius*J.radius;if(W>Z)return null;let H=Math.sqrt(Z-W),Y=$-H,K=$+H;if(K<0)return null;if(Y<0)return this.at(K,Q);return this.at(Y,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,Z,H,Y,K,X=1/this.direction.x,U=1/this.direction.y,G=1/this.direction.z,E=this.origin;if(X>=0)$=(J.min.x-E.x)*X,W=(J.max.x-E.x)*X;else $=(J.max.x-E.x)*X,W=(J.min.x-E.x)*X;if(U>=0)Z=(J.min.y-E.y)*U,H=(J.max.y-E.y)*U;else Z=(J.max.y-E.y)*U,H=(J.min.y-E.y)*U;if($>H||Z>W)return null;if(Z>$||isNaN($))$=Z;if(H<W||isNaN(W))W=H;if(G>=0)Y=(J.min.z-E.z)*G,K=(J.max.z-E.z)*G;else Y=(J.max.z-E.z)*G,K=(J.min.z-E.z)*G;if($>K||Y>W)return null;if(Y>$||$!==$)$=Y;if(K<W||W!==W)W=K;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,T6)!==null}intersectTriangle(J,Q,$,W,Z){UQ.subVectors(Q,J),_1.subVectors($,J),GQ.crossVectors(UQ,_1);let H=this.direction.dot(GQ),Y;if(H>0){if(W)return null;Y=1}else if(H<0)Y=-1,H=-H;else return null;i6.subVectors(this.origin,J);let K=Y*this.direction.dot(_1.crossVectors(i6,_1));if(K<0)return null;let X=Y*this.direction.dot(UQ.cross(i6));if(X<0)return null;if(K+X>H)return null;let U=-Y*i6.dot(GQ);if(U<0)return null;return this.at(U/H,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class p0{constructor(J,Q,$,W,Z,H,Y,K,X,U,G,E,q,F,M,k){if(p0.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,H,Y,K,X,U,G,E,q,F,M,k)}set(J,Q,$,W,Z,H,Y,K,X,U,G,E,q,F,M,k){let O=this.elements;return O[0]=J,O[4]=Q,O[8]=$,O[12]=W,O[1]=Z,O[5]=H,O[9]=Y,O[13]=K,O[2]=X,O[6]=U,O[10]=G,O[14]=E,O[3]=q,O[7]=F,O[11]=M,O[15]=k,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new p0().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){let Q=this.elements,$=J.elements,W=1/u7.setFromMatrixColumn(J,0).length(),Z=1/u7.setFromMatrixColumn(J,1).length(),H=1/u7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*H,Q[9]=$[9]*H,Q[10]=$[10]*H,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z,H=Math.cos($),Y=Math.sin($),K=Math.cos(W),X=Math.sin(W),U=Math.cos(Z),G=Math.sin(Z);if(J.order==="XYZ"){let E=H*U,q=H*G,F=Y*U,M=Y*G;Q[0]=K*U,Q[4]=-K*G,Q[8]=X,Q[1]=q+F*X,Q[5]=E-M*X,Q[9]=-Y*K,Q[2]=M-E*X,Q[6]=F+q*X,Q[10]=H*K}else if(J.order==="YXZ"){let E=K*U,q=K*G,F=X*U,M=X*G;Q[0]=E+M*Y,Q[4]=F*Y-q,Q[8]=H*X,Q[1]=H*G,Q[5]=H*U,Q[9]=-Y,Q[2]=q*Y-F,Q[6]=M+E*Y,Q[10]=H*K}else if(J.order==="ZXY"){let E=K*U,q=K*G,F=X*U,M=X*G;Q[0]=E-M*Y,Q[4]=-H*G,Q[8]=F+q*Y,Q[1]=q+F*Y,Q[5]=H*U,Q[9]=M-E*Y,Q[2]=-H*X,Q[6]=Y,Q[10]=H*K}else if(J.order==="ZYX"){let E=H*U,q=H*G,F=Y*U,M=Y*G;Q[0]=K*U,Q[4]=F*X-q,Q[8]=E*X+M,Q[1]=K*G,Q[5]=M*X+E,Q[9]=q*X-F,Q[2]=-X,Q[6]=Y*K,Q[10]=H*K}else if(J.order==="YZX"){let E=H*K,q=H*X,F=Y*K,M=Y*X;Q[0]=K*U,Q[4]=M-E*G,Q[8]=F*G+q,Q[1]=G,Q[5]=H*U,Q[9]=-Y*U,Q[2]=-X*U,Q[6]=q*G+F,Q[10]=E-M*G}else if(J.order==="XZY"){let E=H*K,q=H*X,F=Y*K,M=Y*X;Q[0]=K*U,Q[4]=-G,Q[8]=X*U,Q[1]=E*G+M,Q[5]=H*U,Q[9]=q*G-F,Q[2]=F*G-q,Q[6]=Y*U,Q[10]=M*G+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(vY,J,yY)}lookAt(J,Q,$){let W=this.elements;if(s8.subVectors(J,Q),s8.lengthSq()===0)s8.z=1;if(s8.normalize(),a6.crossVectors($,s8),a6.lengthSq()===0){if(Math.abs($.z)===1)s8.x+=0.0001;else s8.z+=0.0001;s8.normalize(),a6.crossVectors($,s8)}return a6.normalize(),w1.crossVectors(s8,a6),W[0]=a6.x,W[4]=w1.x,W[8]=s8.x,W[1]=a6.y,W[5]=w1.y,W[9]=s8.y,W[2]=a6.z,W[6]=w1.z,W[10]=s8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,H=$[0],Y=$[4],K=$[8],X=$[12],U=$[1],G=$[5],E=$[9],q=$[13],F=$[2],M=$[6],k=$[10],O=$[14],N=$[3],z=$[7],R=$[11],V=$[15],P=W[0],_=W[4],I=W[8],b=W[12],L=W[1],C=W[5],j=W[9],n=W[13],o=W[2],v=W[6],y=W[10],g=W[14],l=W[3],p=W[7],r=W[11],$0=W[15];return Z[0]=H*P+Y*L+K*o+X*l,Z[4]=H*_+Y*C+K*v+X*p,Z[8]=H*I+Y*j+K*y+X*r,Z[12]=H*b+Y*n+K*g+X*$0,Z[1]=U*P+G*L+E*o+q*l,Z[5]=U*_+G*C+E*v+q*p,Z[9]=U*I+G*j+E*y+q*r,Z[13]=U*b+G*n+E*g+q*$0,Z[2]=F*P+M*L+k*o+O*l,Z[6]=F*_+M*C+k*v+O*p,Z[10]=F*I+M*j+k*y+O*r,Z[14]=F*b+M*n+k*g+O*$0,Z[3]=N*P+z*L+R*o+V*l,Z[7]=N*_+z*C+R*v+V*p,Z[11]=N*I+z*j+R*y+V*r,Z[15]=N*b+z*n+R*g+V*$0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[12],H=J[1],Y=J[5],K=J[9],X=J[13],U=J[2],G=J[6],E=J[10],q=J[14],F=J[3],M=J[7],k=J[11],O=J[15];return F*(+Z*K*G-W*X*G-Z*Y*E+$*X*E+W*Y*q-$*K*q)+M*(+Q*K*q-Q*X*E+Z*H*E-W*H*q+W*X*U-Z*K*U)+k*(+Q*X*G-Q*Y*q-Z*H*G+$*H*q+Z*Y*U-$*X*U)+O*(-W*Y*U-Q*K*G+Q*Y*E+W*H*G-$*H*E+$*K*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],H=J[4],Y=J[5],K=J[6],X=J[7],U=J[8],G=J[9],E=J[10],q=J[11],F=J[12],M=J[13],k=J[14],O=J[15],N=G*k*X-M*E*X+M*K*q-Y*k*q-G*K*O+Y*E*O,z=F*E*X-U*k*X-F*K*q+H*k*q+U*K*O-H*E*O,R=U*M*X-F*G*X+F*Y*q-H*M*q-U*Y*O+H*G*O,V=F*G*K-U*M*K-F*Y*E+H*M*E+U*Y*k-H*G*k,P=Q*N+$*z+W*R+Z*V;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/P;return J[0]=N*_,J[1]=(M*E*Z-G*k*Z-M*W*q+$*k*q+G*W*O-$*E*O)*_,J[2]=(Y*k*Z-M*K*Z+M*W*X-$*k*X-Y*W*O+$*K*O)*_,J[3]=(G*K*Z-Y*E*Z-G*W*X+$*E*X+Y*W*q-$*K*q)*_,J[4]=z*_,J[5]=(U*k*Z-F*E*Z+F*W*q-Q*k*q-U*W*O+Q*E*O)*_,J[6]=(F*K*Z-H*k*Z-F*W*X+Q*k*X+H*W*O-Q*K*O)*_,J[7]=(H*E*Z-U*K*Z+U*W*X-Q*E*X-H*W*q+Q*K*q)*_,J[8]=R*_,J[9]=(F*G*Z-U*M*Z-F*$*q+Q*M*q+U*$*O-Q*G*O)*_,J[10]=(H*M*Z-F*Y*Z+F*$*X-Q*M*X-H*$*O+Q*Y*O)*_,J[11]=(U*Y*Z-H*G*Z-U*$*X+Q*G*X+H*$*q-Q*Y*q)*_,J[12]=V*_,J[13]=(U*M*W-F*G*W+F*$*E-Q*M*E-U*$*k+Q*G*k)*_,J[14]=(F*Y*W-H*M*W-F*$*K+Q*M*K+H*$*k-Q*Y*k)*_,J[15]=(H*G*W-U*Y*W+U*$*K-Q*G*K-H*$*E+Q*Y*E)*_,this}scale(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=Z,Q[1]*=$,Q[5]*=W,Q[9]*=Z,Q[2]*=$,Q[6]*=W,Q[10]*=Z,Q[3]*=$,Q[7]*=W,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=1-$,H=J.x,Y=J.y,K=J.z,X=Z*H,U=Z*Y;return this.set(X*H+$,X*Y-W*K,X*K+W*Y,0,X*Y+W*K,U*Y+$,U*K-W*H,0,X*K-W*Y,U*K+W*H,Z*K*K+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,Z,H){return this.set(1,$,Z,0,J,1,H,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,Z=Q._x,H=Q._y,Y=Q._z,K=Q._w,X=Z+Z,U=H+H,G=Y+Y,E=Z*X,q=Z*U,F=Z*G,M=H*U,k=H*G,O=Y*G,N=K*X,z=K*U,R=K*G,V=$.x,P=$.y,_=$.z;return W[0]=(1-(M+O))*V,W[1]=(q+R)*V,W[2]=(F-z)*V,W[3]=0,W[4]=(q-R)*P,W[5]=(1-(E+O))*P,W[6]=(k+N)*P,W[7]=0,W[8]=(F+z)*_,W[9]=(k-N)*_,W[10]=(1-(E+M))*_,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements,Z=u7.set(W[0],W[1],W[2]).length(),H=u7.set(W[4],W[5],W[6]).length(),Y=u7.set(W[8],W[9],W[10]).length();if(this.determinant()<0)Z=-Z;J.x=W[12],J.y=W[13],J.z=W[14],Z6.copy(this);let X=1/Z,U=1/H,G=1/Y;return Z6.elements[0]*=X,Z6.elements[1]*=X,Z6.elements[2]*=X,Z6.elements[4]*=U,Z6.elements[5]*=U,Z6.elements[6]*=U,Z6.elements[8]*=G,Z6.elements[9]*=G,Z6.elements[10]*=G,Q.setFromRotationMatrix(Z6),$.x=Z,$.y=H,$.z=Y,this}makePerspective(J,Q,$,W,Z,H,Y=2000,K=!1){let X=this.elements,U=2*Z/(Q-J),G=2*Z/($-W),E=(Q+J)/(Q-J),q=($+W)/($-W),F,M;if(K)F=Z/(H-Z),M=H*Z/(H-Z);else if(Y===2000)F=-(H+Z)/(H-Z),M=-2*H*Z/(H-Z);else if(Y===2001)F=-H/(H-Z),M=-H*Z/(H-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return X[0]=U,X[4]=0,X[8]=E,X[12]=0,X[1]=0,X[5]=G,X[9]=q,X[13]=0,X[2]=0,X[6]=0,X[10]=F,X[14]=M,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,W,Z,H,Y=2000,K=!1){let X=this.elements,U=2/(Q-J),G=2/($-W),E=-(Q+J)/(Q-J),q=-($+W)/($-W),F,M;if(K)F=1/(H-Z),M=H/(H-Z);else if(Y===2000)F=-2/(H-Z),M=-(H+Z)/(H-Z);else if(Y===2001)F=-1/(H-Z),M=-Z/(H-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return X[0]=U,X[4]=0,X[8]=0,X[12]=E,X[1]=0,X[5]=G,X[9]=0,X[13]=q,X[2]=0,X[6]=0,X[10]=F,X[14]=M,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var u7=new A,Z6=new p0,vY=new A(0,0,0),yY=new A(1,1,1),a6=new A,w1=new A,s8=new A,vW=new p0,yW=new E6;class X6{constructor(J=0,Q=0,$=0,W=X6.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,Z=W[0],H=W[4],Y=W[8],K=W[1],X=W[5],U=W[9],G=W[2],E=W[6],q=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(u0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,q),this._z=Math.atan2(-H,Z);else this._x=Math.atan2(E,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-u0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(Y,q),this._z=Math.atan2(K,X);else this._y=Math.atan2(-G,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(u0(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-G,q),this._z=Math.atan2(-H,X);else this._y=0,this._z=Math.atan2(K,Z);break;case"ZYX":if(this._y=Math.asin(-u0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(E,q),this._z=Math.atan2(K,Z);else this._x=0,this._z=Math.atan2(-H,X);break;case"YZX":if(this._z=Math.asin(u0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-G,Z);else this._x=0,this._y=Math.atan2(Y,q);break;case"XZY":if(this._z=Math.asin(-u0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(E,X),this._y=Math.atan2(Y,Z);else this._x=Math.atan2(-U,q),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return vW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(vW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return yW.setFromEuler(this),this.setFromQuaternion(yW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}X6.DEFAULT_ORDER="XYZ";class FJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var fY=0,fW=new A,c7=new E6,A6=new p0,I1=new A,y9=new A,hY=new A,bY=new E6,hW=new A(1,0,0),bW=new A(0,1,0),xW=new A(0,0,1),gW={type:"added"},xY={type:"removed"},n7={type:"childadded",child:null},EQ={type:"childremoved",child:null};class $8 extends W7{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:fY++}),this.uuid=K6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$8.DEFAULT_UP.clone();let J=new A,Q=new X6,$=new E6,W=new A(1,1,1);function Z(){$.setFromEuler(Q,!1)}function H(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(H),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new p0},normalMatrix:{value:new l0}}),this.matrix=new p0,this.matrixWorld=new p0,this.matrixAutoUpdate=$8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new FJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return c7.setFromAxisAngle(J,Q),this.quaternion.multiply(c7),this}rotateOnWorldAxis(J,Q){return c7.setFromAxisAngle(J,Q),this.quaternion.premultiply(c7),this}rotateX(J){return this.rotateOnAxis(hW,J)}rotateY(J){return this.rotateOnAxis(bW,J)}rotateZ(J){return this.rotateOnAxis(xW,J)}translateOnAxis(J,Q){return fW.copy(J).applyQuaternion(this.quaternion),this.position.add(fW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(hW,J)}translateY(J){return this.translateOnAxis(bW,J)}translateZ(J){return this.translateOnAxis(xW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(A6.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)I1.copy(J);else I1.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),y9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)A6.lookAt(y9,I1,this.up);else A6.lookAt(I1,y9,this.up);if(this.quaternion.setFromRotationMatrix(A6),W)A6.extractRotation(W.matrixWorld),c7.setFromRotationMatrix(A6),this.quaternion.premultiply(c7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(gW),n7.child=J,this.dispatchEvent(n7),n7.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(xY),EQ.child=J,this.dispatchEvent(EQ),EQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),A6.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),A6.multiply(J.parent.matrixWorld);return J.applyMatrix4(A6),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(gW),n7.child=J,this.dispatchEvent(n7),n7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let H=this.children[$].getObjectByProperty(J,Q);if(H!==void 0)return H}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let Z=0,H=W.length;Z<H;Z++)W[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(y9,J,hY),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(y9,bY,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q){let $=this.parent;if(J===!0&&$!==null)$.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Q===!0){let W=this.children;for(let Z=0,H=W.length;Z<H;Z++)W[Z].updateWorldMatrix(!1,!0)}}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,this.name!=="")W.name=this.name;if(this.castShadow===!0)W.castShadow=!0;if(this.receiveShadow===!0)W.receiveShadow=!0;if(this.visible===!1)W.visible=!1;if(this.frustumCulled===!1)W.frustumCulled=!1;if(this.renderOrder!==0)W.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.matrixAutoUpdate===!1)W.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(W.type="InstancedMesh",W.count=this.count,W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function Z(Y,K){if(Y[K.uuid]===void 0)Y[K.uuid]=K.toJSON(J);return K.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=Z(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let K=Y.shapes;if(Array.isArray(K))for(let X=0,U=K.length;X<U;X++){let G=K[X];Z(J.shapes,G)}else Z(J.shapes,K)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let K=0,X=this.material.length;K<X;K++)Y.push(Z(J.materials,this.material[K]));W.material=Y}else W.material=Z(J.materials,this.material);if(this.children.length>0){W.children=[];for(let Y=0;Y<this.children.length;Y++)W.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let Y=0;Y<this.animations.length;Y++){let K=this.animations[Y];W.animations.push(Z(J.animations,K))}}if(Q){let Y=H(J.geometries),K=H(J.materials),X=H(J.textures),U=H(J.images),G=H(J.shapes),E=H(J.skeletons),q=H(J.animations),F=H(J.nodes);if(Y.length>0)$.geometries=Y;if(K.length>0)$.materials=K;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(G.length>0)$.shapes=G;if(E.length>0)$.skeletons=E;if(q.length>0)$.animations=q;if(F.length>0)$.nodes=F}return $.object=W,$;function H(Y){let K=[];for(let X in Y){let U=Y[X];delete U.metadata,K.push(U)}return K}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}}$8.DEFAULT_UP=new A(0,1,0);$8.DEFAULT_MATRIX_AUTO_UPDATE=!0;$8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var H6=new A,S6=new A,qQ=new A,j6=new A,s7=new A,o7=new A,pW=new A,NQ=new A,OQ=new A,FQ=new A,RQ=new t0,MQ=new t0,kQ=new t0;class i8{constructor(J=new A,Q=new A,$=new A){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),H6.subVectors(J,Q),W.cross(H6);let Z=W.lengthSq();if(Z>0)return W.multiplyScalar(1/Math.sqrt(Z));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,Z){H6.subVectors(W,Q),S6.subVectors($,Q),qQ.subVectors(J,Q);let H=H6.dot(H6),Y=H6.dot(S6),K=H6.dot(qQ),X=S6.dot(S6),U=S6.dot(qQ),G=H*X-Y*Y;if(G===0)return Z.set(0,0,0),null;let E=1/G,q=(X*K-Y*U)*E,F=(H*U-Y*K)*E;return Z.set(1-q-F,F,q)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,j6)===null)return!1;return j6.x>=0&&j6.y>=0&&j6.x+j6.y<=1}static getInterpolation(J,Q,$,W,Z,H,Y,K){if(this.getBarycoord(J,Q,$,W,j6)===null){if(K.x=0,K.y=0,"z"in K)K.z=0;if("w"in K)K.w=0;return null}return K.setScalar(0),K.addScaledVector(Z,j6.x),K.addScaledVector(H,j6.y),K.addScaledVector(Y,j6.z),K}static getInterpolatedAttribute(J,Q,$,W,Z,H){return RQ.setScalar(0),MQ.setScalar(0),kQ.setScalar(0),RQ.fromBufferAttribute(J,Q),MQ.fromBufferAttribute(J,$),kQ.fromBufferAttribute(J,W),H.setScalar(0),H.addScaledVector(RQ,Z.x),H.addScaledVector(MQ,Z.y),H.addScaledVector(kQ,Z.z),H}static isFrontFacing(J,Q,$,W){return H6.subVectors($,Q),S6.subVectors(J,Q),H6.cross(S6).dot(W)<0?!0:!1}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return H6.subVectors(this.c,this.b),S6.subVectors(this.a,this.b),H6.cross(S6).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return i8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return i8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,Z){return i8.getInterpolation(J,this.a,this.b,this.c,Q,$,W,Z)}containsPoint(J){return i8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return i8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,Z=this.c,H,Y;s7.subVectors(W,$),o7.subVectors(Z,$),NQ.subVectors(J,$);let K=s7.dot(NQ),X=o7.dot(NQ);if(K<=0&&X<=0)return Q.copy($);OQ.subVectors(J,W);let U=s7.dot(OQ),G=o7.dot(OQ);if(U>=0&&G<=U)return Q.copy(W);let E=K*G-U*X;if(E<=0&&K>=0&&U<=0)return H=K/(K-U),Q.copy($).addScaledVector(s7,H);FQ.subVectors(J,Z);let q=s7.dot(FQ),F=o7.dot(FQ);if(F>=0&&q<=F)return Q.copy(Z);let M=q*X-K*F;if(M<=0&&X>=0&&F<=0)return Y=X/(X-F),Q.copy($).addScaledVector(o7,Y);let k=U*F-q*G;if(k<=0&&G-U>=0&&q-F>=0)return pW.subVectors(Z,W),Y=(G-U)/(G-U+(q-F)),Q.copy(W).addScaledVector(pW,Y);let O=1/(k+M+E);return H=M*O,Y=E*O,Q.copy($).addScaledVector(s7,H).addScaledVector(o7,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var NH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},r6={h:0,s:0,l:0},P1={h:0,s:0,l:0};function DQ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class I0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,a0.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=a0.workingColorSpace){return this.r=J,this.g=Q,this.b=$,a0.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=a0.workingColorSpace){if(J=_$(J,1),Q=u0(Q,0,1),$=u0($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,H=2*$-Z;this.r=DQ(H,Z,J+0.3333333333333333),this.g=DQ(H,Z,J),this.b=DQ(H,Z,J-0.3333333333333333)}return a0.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,H=W[1],Y=W[2];switch(H){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setRGB(Math.min(100,parseInt(Z[1],10))/100,Math.min(100,parseInt(Z[2],10))/100,Math.min(100,parseInt(Z[3],10))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=W[1],H=Z.length;if(H===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(H===6)return this.setHex(parseInt(Z,16),Q);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=NH[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=f6(J.r),this.g=f6(J.g),this.b=f6(J.b),this}copyLinearToSRGB(J){return this.r=Z9(J.r),this.g=Z9(J.g),this.b=Z9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return a0.workingToColorSpace(A8.copy(this),J),Math.round(u0(A8.r*255,0,255))*65536+Math.round(u0(A8.g*255,0,255))*256+Math.round(u0(A8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=a0.workingColorSpace){a0.workingToColorSpace(A8.copy(this),Q);let{r:$,g:W,b:Z}=A8,H=Math.max($,W,Z),Y=Math.min($,W,Z),K,X,U=(Y+H)/2;if(Y===H)K=0,X=0;else{let G=H-Y;switch(X=U<=0.5?G/(H+Y):G/(2-H-Y),H){case $:K=(W-Z)/G+(W<Z?6:0);break;case W:K=(Z-$)/G+2;break;case Z:K=($-W)/G+4;break}K/=6}return J.h=K,J.s=X,J.l=U,J}getRGB(J,Q=a0.workingColorSpace){return a0.workingToColorSpace(A8.copy(this),Q),J.r=A8.r,J.g=A8.g,J.b=A8.b,J}getStyle(J="srgb"){a0.workingToColorSpace(A8.copy(this),J);let{r:Q,g:$,b:W}=A8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(r6),this.setHSL(r6.h+J,r6.s+Q,r6.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){this.getHSL(r6),J.getHSL(P1);let $=u9(r6.h,P1.h,Q),W=u9(r6.s,P1.s,Q),Z=u9(r6.l,P1.l,Q);return this.setHSL($,W,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*W,this.g=Z[1]*Q+Z[4]*$+Z[7]*W,this.b=Z[2]*Q+Z[5]*$+Z[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var A8=new I0;I0.NAMES=NH;var gY=0;class u8 extends W7{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:gY++}),this.uuid=K6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new I0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)$.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.shadowSide!==null)$.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)$.blending=this.blending;if(this.side!==0)$.side=this.side;if(this.vertexColors===!0)$.vertexColors=!0;if(this.opacity<1)$.opacity=this.opacity;if(this.transparent===!0)$.transparent=!0;if(this.blendSrc!==204)$.blendSrc=this.blendSrc;if(this.blendDst!==205)$.blendDst=this.blendDst;if(this.blendEquation!==100)$.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)$.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)$.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)$.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)$.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)$.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)$.depthFunc=this.depthFunc;if(this.depthTest===!1)$.depthTest=this.depthTest;if(this.depthWrite===!1)$.depthWrite=this.depthWrite;if(this.colorWrite===!1)$.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)$.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)$.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)$.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)$.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)$.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)$.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)$.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)$.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)$.rotation=this.rotation;if(this.polygonOffset===!0)$.polygonOffset=!0;if(this.polygonOffsetFactor!==0)$.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)$.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)$.linewidth=this.linewidth;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.dithering===!0)$.dithering=!0;if(this.alphaTest>0)$.alphaTest=this.alphaTest;if(this.alphaHash===!0)$.alphaHash=!0;if(this.alphaToCoverage===!0)$.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)$.premultipliedAlpha=!0;if(this.forceSinglePass===!0)$.forceSinglePass=!0;if(this.wireframe===!0)$.wireframe=!0;if(this.wireframeLinewidth>1)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)$.flatShading=!0;if(this.visible===!1)$.visible=!1;if(this.toneMapped===!1)$.toneMapped=!1;if(this.fog===!1)$.fog=!1;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(Z){let H=[];for(let Y in Z){let K=Z[Y];delete K.metadata,H.push(K)}return H}if(Q){let Z=W(J.textures),H=W(J.images);if(Z.length>0)$.textures=Z;if(H.length>0)$.images=H}return $}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class p8 extends u8{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new I0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X6,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var z8=new A,T1=new O0,pY=0;class M8{constructor(J,Q,$=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pY++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,Z=this.itemSize;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)T1.fromBufferAttribute(this,Q),T1.applyMatrix3(J),this.setXY(Q,T1.x,T1.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)z8.fromBufferAttribute(this,Q),z8.applyMatrix3(J),this.setXYZ(Q,z8.x,z8.y,z8.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)z8.fromBufferAttribute(this,Q),z8.applyMatrix4(J),this.setXYZ(Q,z8.x,z8.y,z8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)z8.fromBufferAttribute(this,Q),z8.applyNormalMatrix(J),this.setXYZ(Q,z8.x,z8.y,z8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)z8.fromBufferAttribute(this,Q),z8.transformDirection(J),this.setXYZ(Q,z8.x,z8.y,z8.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=Y6($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=Q8($,this.array);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=Y6(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=Q8(Q,this.array);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=Y6(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=Q8(Q,this.array);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=Y6(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=Q8(Q,this.array);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=Y6(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=Q8(Q,this.array);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=Q8(Q,this.array),$=Q8($,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=Q8(Q,this.array),$=Q8($,this.array),W=Q8(W,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J*=this.itemSize,this.normalized)Q=Q8(Q,this.array),$=Q8($,this.array),W=Q8(W,this.array),Z=Q8(Z,this.array);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class RJ extends M8{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class MJ extends M8{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class B8 extends M8{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var lY=0,Q6=new p0,LQ=new $8,i7=new A,o8=new m8,f9=new m8,I8=new A;class k8 extends W7{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lY++}),this.uuid=K6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((I$(J))?MJ:RJ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new l0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return Q6.makeRotationFromQuaternion(J),this.applyMatrix4(Q6),this}rotateX(J){return Q6.makeRotationX(J),this.applyMatrix4(Q6),this}rotateY(J){return Q6.makeRotationY(J),this.applyMatrix4(Q6),this}rotateZ(J){return Q6.makeRotationZ(J),this.applyMatrix4(Q6),this}translate(J,Q,$){return Q6.makeTranslation(J,Q,$),this.applyMatrix4(Q6),this}scale(J,Q,$){return Q6.makeScale(J,Q,$),this.applyMatrix4(Q6),this}lookAt(J){return LQ.lookAt(J),LQ.updateMatrix(),this.applyMatrix4(LQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(i7).negate(),this.translate(i7.x,i7.y,i7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,Z=J.length;W<Z;W++){let H=J[W];$.push(H.x,H.y,H.z||0)}this.setAttribute("position",new B8($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let Z=J[W];Q.setXYZ(W,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new m8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(o8.setFromBufferAttribute(Z),this.morphTargetsRelative)I8.addVectors(this.boundingBox.min,o8.min),this.boundingBox.expandByPoint(I8),I8.addVectors(this.boundingBox.max,o8.max),this.boundingBox.expandByPoint(I8);else this.boundingBox.expandByPoint(o8.min),this.boundingBox.expandByPoint(o8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new a8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(J){let $=this.boundingSphere.center;if(o8.setFromBufferAttribute(J),Q)for(let Z=0,H=Q.length;Z<H;Z++){let Y=Q[Z];if(f9.setFromBufferAttribute(Y),this.morphTargetsRelative)I8.addVectors(o8.min,f9.min),o8.expandByPoint(I8),I8.addVectors(o8.max,f9.max),o8.expandByPoint(I8);else o8.expandByPoint(f9.min),o8.expandByPoint(f9.max)}o8.getCenter($);let W=0;for(let Z=0,H=J.count;Z<H;Z++)I8.fromBufferAttribute(J,Z),W=Math.max(W,$.distanceToSquared(I8));if(Q)for(let Z=0,H=Q.length;Z<H;Z++){let Y=Q[Z],K=this.morphTargetsRelative;for(let X=0,U=Y.count;X<U;X++){if(I8.fromBufferAttribute(Y,X),K)i7.fromBufferAttribute(J,X),I8.add(i7);W=Math.max(W,$.distanceToSquared(I8))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:Z}=Q;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new M8(new Float32Array(4*$.count),4));let H=this.getAttribute("tangent"),Y=[],K=[];for(let I=0;I<$.count;I++)Y[I]=new A,K[I]=new A;let X=new A,U=new A,G=new A,E=new O0,q=new O0,F=new O0,M=new A,k=new A;function O(I,b,L){X.fromBufferAttribute($,I),U.fromBufferAttribute($,b),G.fromBufferAttribute($,L),E.fromBufferAttribute(Z,I),q.fromBufferAttribute(Z,b),F.fromBufferAttribute(Z,L),U.sub(X),G.sub(X),q.sub(E),F.sub(E);let C=1/(q.x*F.y-F.x*q.y);if(!isFinite(C))return;M.copy(U).multiplyScalar(F.y).addScaledVector(G,-q.y).multiplyScalar(C),k.copy(G).multiplyScalar(q.x).addScaledVector(U,-F.x).multiplyScalar(C),Y[I].add(M),Y[b].add(M),Y[L].add(M),K[I].add(k),K[b].add(k),K[L].add(k)}let N=this.groups;if(N.length===0)N=[{start:0,count:J.count}];for(let I=0,b=N.length;I<b;++I){let L=N[I],C=L.start,j=L.count;for(let n=C,o=C+j;n<o;n+=3)O(J.getX(n+0),J.getX(n+1),J.getX(n+2))}let z=new A,R=new A,V=new A,P=new A;function _(I){V.fromBufferAttribute(W,I),P.copy(V);let b=Y[I];z.copy(b),z.sub(V.multiplyScalar(V.dot(b))).normalize(),R.crossVectors(P,b);let C=R.dot(K[I])<0?-1:1;H.setXYZW(I,z.x,z.y,z.z,C)}for(let I=0,b=N.length;I<b;++I){let L=N[I],C=L.start,j=L.count;for(let n=C,o=C+j;n<o;n+=3)_(J.getX(n+0)),_(J.getX(n+1)),_(J.getX(n+2))}}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new M8(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let E=0,q=$.count;E<q;E++)$.setXYZ(E,0,0,0);let W=new A,Z=new A,H=new A,Y=new A,K=new A,X=new A,U=new A,G=new A;if(J)for(let E=0,q=J.count;E<q;E+=3){let F=J.getX(E+0),M=J.getX(E+1),k=J.getX(E+2);W.fromBufferAttribute(Q,F),Z.fromBufferAttribute(Q,M),H.fromBufferAttribute(Q,k),U.subVectors(H,Z),G.subVectors(W,Z),U.cross(G),Y.fromBufferAttribute($,F),K.fromBufferAttribute($,M),X.fromBufferAttribute($,k),Y.add(U),K.add(U),X.add(U),$.setXYZ(F,Y.x,Y.y,Y.z),$.setXYZ(M,K.x,K.y,K.z),$.setXYZ(k,X.x,X.y,X.z)}else for(let E=0,q=Q.count;E<q;E+=3)W.fromBufferAttribute(Q,E+0),Z.fromBufferAttribute(Q,E+1),H.fromBufferAttribute(Q,E+2),U.subVectors(H,Z),G.subVectors(W,Z),U.cross(G),$.setXYZ(E+0,U.x,U.y,U.z),$.setXYZ(E+1,U.x,U.y,U.z),$.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)I8.fromBufferAttribute(J,Q),I8.normalize(),J.setXYZ(Q,I8.x,I8.y,I8.z)}toNonIndexed(){function J(Y,K){let{array:X,itemSize:U,normalized:G}=Y,E=new X.constructor(K.length*U),q=0,F=0;for(let M=0,k=K.length;M<k;M++){if(Y.isInterleavedBufferAttribute)q=K[M]*Y.data.stride+Y.offset;else q=K[M]*U;for(let O=0;O<U;O++)E[F++]=X[q++]}return new M8(E,U,G)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new k8,$=this.index.array,W=this.attributes;for(let Y in W){let K=W[Y],X=J(K,$);Q.setAttribute(Y,X)}let Z=this.morphAttributes;for(let Y in Z){let K=[],X=Z[Y];for(let U=0,G=X.length;U<G;U++){let E=X[U],q=J(E,$);K.push(q)}Q.morphAttributes[Y]=K}Q.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;for(let Y=0,K=H.length;Y<K;Y++){let X=H[Y];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let K=this.parameters;for(let X in K)if(K[X]!==void 0)J[X]=K[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let K in $){let X=$[K];J.data.attributes[K]=X.toJSON(J.data)}let W={},Z=!1;for(let K in this.morphAttributes){let X=this.morphAttributes[K],U=[];for(let G=0,E=X.length;G<E;G++){let q=X[G];U.push(q.toJSON(J.data))}if(U.length>0)W[K]=U,Z=!0}if(Z)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;if(H.length>0)J.data.groups=JSON.parse(JSON.stringify(H));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere=Y.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let X in W){let U=W[X];this.setAttribute(X,U.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let U=[],G=Z[X];for(let E=0,q=G.length;E<q;E++)U.push(G[E].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let H=J.groups;for(let X=0,U=H.length;X<U;X++){let G=H[X];this.addGroup(G.start,G.count,G.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let K=J.boundingSphere;if(K!==null)this.boundingSphere=K.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var lW=new p0,M7=new O9,A1=new a8,dW=new A,S1=new A,j1=new A,v1=new A,VQ=new A,y1=new A,mW=new A,f1=new A;class N8 extends $8{constructor(J=new k8,Q=new p8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,H=W.length;Z<H;Z++){let Y=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}getVertexPosition(J,Q){let $=this.geometry,W=$.attributes.position,Z=$.morphAttributes.position,H=$.morphTargetsRelative;Q.fromBufferAttribute(W,J);let Y=this.morphTargetInfluences;if(Z&&Y){y1.set(0,0,0);for(let K=0,X=Z.length;K<X;K++){let U=Y[K],G=Z[K];if(U===0)continue;if(VQ.fromBufferAttribute(G,J),H)y1.addScaledVector(VQ,U);else y1.addScaledVector(VQ.sub(Q),U)}Q.add(y1)}return Q}raycast(J,Q){let $=this.geometry,W=this.material,Z=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(A1.copy($.boundingSphere),A1.applyMatrix4(Z),M7.copy(J.ray).recast(J.near),A1.containsPoint(M7.origin)===!1){if(M7.intersectSphere(A1,dW)===null)return;if(M7.origin.distanceToSquared(dW)>(J.far-J.near)**2)return}if(lW.copy(Z).invert(),M7.copy(J.ray).applyMatrix4(lW),$.boundingBox!==null){if(M7.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,M7)}_computeIntersections(J,Q,$){let W,Z=this.geometry,H=this.material,Y=Z.index,K=Z.attributes.position,X=Z.attributes.uv,U=Z.attributes.uv1,G=Z.attributes.normal,E=Z.groups,q=Z.drawRange;if(Y!==null)if(Array.isArray(H))for(let F=0,M=E.length;F<M;F++){let k=E[F],O=H[k.materialIndex],N=Math.max(k.start,q.start),z=Math.min(Y.count,Math.min(k.start+k.count,q.start+q.count));for(let R=N,V=z;R<V;R+=3){let P=Y.getX(R),_=Y.getX(R+1),I=Y.getX(R+2);if(W=h1(this,O,J,$,X,U,G,P,_,I),W)W.faceIndex=Math.floor(R/3),W.face.materialIndex=k.materialIndex,Q.push(W)}}else{let F=Math.max(0,q.start),M=Math.min(Y.count,q.start+q.count);for(let k=F,O=M;k<O;k+=3){let N=Y.getX(k),z=Y.getX(k+1),R=Y.getX(k+2);if(W=h1(this,H,J,$,X,U,G,N,z,R),W)W.faceIndex=Math.floor(k/3),Q.push(W)}}else if(K!==void 0)if(Array.isArray(H))for(let F=0,M=E.length;F<M;F++){let k=E[F],O=H[k.materialIndex],N=Math.max(k.start,q.start),z=Math.min(K.count,Math.min(k.start+k.count,q.start+q.count));for(let R=N,V=z;R<V;R+=3){let P=R,_=R+1,I=R+2;if(W=h1(this,O,J,$,X,U,G,P,_,I),W)W.faceIndex=Math.floor(R/3),W.face.materialIndex=k.materialIndex,Q.push(W)}}else{let F=Math.max(0,q.start),M=Math.min(K.count,q.start+q.count);for(let k=F,O=M;k<O;k+=3){let N=k,z=k+1,R=k+2;if(W=h1(this,H,J,$,X,U,G,N,z,R),W)W.faceIndex=Math.floor(k/3),Q.push(W)}}}}function dY(J,Q,$,W,Z,H,Y,K){let X;if(Q.side===1)X=W.intersectTriangle(Y,H,Z,!0,K);else X=W.intersectTriangle(Z,H,Y,Q.side===0,K);if(X===null)return null;f1.copy(K),f1.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(f1);if(U<$.near||U>$.far)return null;return{distance:U,point:f1.clone(),object:J}}function h1(J,Q,$,W,Z,H,Y,K,X,U){J.getVertexPosition(K,S1),J.getVertexPosition(X,j1),J.getVertexPosition(U,v1);let G=dY(J,Q,$,W,S1,j1,v1,mW);if(G){let E=new A;if(i8.getBarycoord(mW,S1,j1,v1,E),Z)G.uv=i8.getInterpolatedAttribute(Z,K,X,U,E,new O0);if(H)G.uv1=i8.getInterpolatedAttribute(H,K,X,U,E,new O0);if(Y){if(G.normal=i8.getInterpolatedAttribute(Y,K,X,U,E,new A),G.normal.dot(W.direction)>0)G.normal.multiplyScalar(-1)}let q={a:K,b:X,c:U,normal:new A,materialIndex:0};i8.getNormal(S1,j1,v1,q.normal),G.face=q,G.barycoord=E}return G}class Z7 extends k8{constructor(J=1,Q=1,$=1,W=1,Z=1,H=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:Z,depthSegments:H};let Y=this;W=Math.floor(W),Z=Math.floor(Z),H=Math.floor(H);let K=[],X=[],U=[],G=[],E=0,q=0;F("z","y","x",-1,-1,$,Q,J,H,Z,0),F("z","y","x",1,-1,$,Q,-J,H,Z,1),F("x","z","y",1,1,J,$,Q,W,H,2),F("x","z","y",1,-1,J,$,-Q,W,H,3),F("x","y","z",1,-1,J,Q,$,W,Z,4),F("x","y","z",-1,-1,J,Q,-$,W,Z,5),this.setIndex(K),this.setAttribute("position",new B8(X,3)),this.setAttribute("normal",new B8(U,3)),this.setAttribute("uv",new B8(G,2));function F(M,k,O,N,z,R,V,P,_,I,b){let L=R/_,C=V/I,j=R/2,n=V/2,o=P/2,v=_+1,y=I+1,g=0,l=0,p=new A;for(let r=0;r<y;r++){let $0=r*C-n;for(let q0=0;q0<v;q0++){let b0=q0*L-j;p[M]=b0*N,p[k]=$0*z,p[O]=o,X.push(p.x,p.y,p.z),p[M]=0,p[k]=0,p[O]=P>0?1:-1,U.push(p.x,p.y,p.z),G.push(q0/_),G.push(1-r/I),g+=1}}for(let r=0;r<I;r++)for(let $0=0;$0<_;$0++){let q0=E+$0+v*r,b0=E+$0+v*(r+1),s0=E+($0+1)+v*(r+1),d0=E+($0+1)+v*r;K.push(q0,b0,d0),K.push(b0,s0,d0),l+=6}Y.addGroup(q,l,b),q+=l,E+=g}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Z7(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function _7(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let Z=J[$][W];if(Z&&(Z.isColor||Z.isMatrix3||Z.isMatrix4||Z.isVector2||Z.isVector3||Z.isVector4||Z.isTexture||Z.isQuaternion))if(Z.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=Z.clone();else if(Array.isArray(Z))Q[$][W]=Z.slice();else Q[$][W]=Z}}return Q}function S8(J){let Q={};for(let $=0;$<J.length;$++){let W=_7(J[$]);for(let Z in W)Q[Z]=W[Z]}return Q}function mY(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function S$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return a0.workingColorSpace}var OH={clone:_7,merge:S8},uY=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cY=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class l8 extends u8{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uY,this.fragmentShader=cY,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=_7(J.uniforms),this.uniformsGroups=mY(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let H=this.uniforms[W].value;if(H&&H.isTexture)Q.uniforms[W]={type:"t",value:H.toJSON(J).uuid};else if(H&&H.isColor)Q.uniforms[W]={type:"c",value:H.getHex()};else if(H&&H.isVector2)Q.uniforms[W]={type:"v2",value:H.toArray()};else if(H&&H.isVector3)Q.uniforms[W]={type:"v3",value:H.toArray()};else if(H&&H.isVector4)Q.uniforms[W]={type:"v4",value:H.toArray()};else if(H&&H.isMatrix3)Q.uniforms[W]={type:"m3",value:H.toArray()};else if(H&&H.isMatrix4)Q.uniforms[W]={type:"m4",value:H.toArray()};else Q.uniforms[W]={value:H}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}}class kJ extends $8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new p0,this.projectionMatrix=new p0,this.projectionMatrixInverse=new p0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Q){super.updateWorldMatrix(J,Q),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var t6=new A,uW=new O0,cW=new O0;class C8 extends kJ{constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=D7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(m9*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return D7*2*Math.atan(Math.tan(m9*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){t6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(t6.x,t6.y).multiplyScalar(-J/t6.z),t6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(t6.x,t6.y).multiplyScalar(-J/t6.z)}getViewSize(J,Q){return this.getViewBounds(J,uW,cW),Q.subVectors(cW,uW)}setViewOffset(J,Q,$,W,Z,H){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(m9*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,Z=-0.5*W,H=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:K,fullHeight:X}=H;Z+=H.offsetX*W/K,Q-=H.offsetY*$/X,W*=H.width/K,$*=H.height/X}let Y=this.filmOffset;if(Y!==0)Z+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}var a7=-90,r7=1;class j$ extends $8{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new C8(a7,r7,J,Q);W.layers=this.layers,this.add(W);let Z=new C8(a7,r7,J,Q);Z.layers=this.layers,this.add(Z);let H=new C8(a7,r7,J,Q);H.layers=this.layers,this.add(H);let Y=new C8(a7,r7,J,Q);Y.layers=this.layers,this.add(Y);let K=new C8(a7,r7,J,Q);K.layers=this.layers,this.add(K);let X=new C8(a7,r7,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,Z,H,Y,K]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),H.up.set(0,0,1),H.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),K.up.set(0,1,0),K.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),H.up.set(0,0,-1),H.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),K.up.set(0,-1,0),K.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,H,Y,K,X,U]=this.children,G=J.getRenderTarget(),E=J.getActiveCubeFace(),q=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let M=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,J.setRenderTarget($,0,W),J.render(Q,Z),J.setRenderTarget($,1,W),J.render(Q,H),J.setRenderTarget($,2,W),J.render(Q,Y),J.setRenderTarget($,3,W),J.render(Q,K),J.setRenderTarget($,4,W),J.render(Q,X),$.texture.generateMipmaps=M,J.setRenderTarget($,5,W),J.render(Q,U),J.setRenderTarget(G,E,q),J.xr.enabled=F,$.texture.needsPMREMUpdate=!0}}class DJ extends V8{constructor(J=[],Q=301,$,W,Z,H,Y,K,X,U){super(J,Q,$,W,Z,H,Y,K,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class v$ extends q6{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new DJ(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new Z7(5,5,5),Z=new l8({name:"CubemapFromEquirect",uniforms:_7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:1,blending:0});Z.uniforms.tEquirect.value=Q;let H=new N8(W,Z),Y=Q.minFilter;if(Q.minFilter===1008)Q.minFilter=1006;return new j$(1,10,this).update(J,H),Q.minFilter=Y,H.geometry.dispose(),H.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let Z=J.getRenderTarget();for(let H=0;H<6;H++)J.setRenderTarget(this,H),J.clear(Q,$,W);J.setRenderTarget(Z)}}class h8 extends $8{constructor(){super();this.isGroup=!0,this.type="Group"}}var nY={type:"move"};class J1{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new h8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new h8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new h8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,Z=null,H=null,Y=this._targetRay,K=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){H=!0;for(let M of J.hand.values()){let k=Q.getJointPose(M,$),O=this._getHandJoint(X,M);if(k!==null)O.matrix.fromArray(k.transform.matrix),O.matrix.decompose(O.position,O.rotation,O.scale),O.matrixWorldNeedsUpdate=!0,O.jointRadius=k.radius;O.visible=k!==null}let U=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],E=U.position.distanceTo(G.position),q=0.02,F=0.005;if(X.inputState.pinching&&E>q+F)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&E<=q-F)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(K!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(K.matrix.fromArray(Z.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,Z.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy(Z.linearVelocity);else K.hasLinearVelocity=!1;if(Z.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy(Z.angularVelocity);else K.hasAngularVelocity=!1}}if(Y!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&Z!==null)W=Z;if(W!==null){if(Y.matrix.fromArray(W.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,W.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(W.linearVelocity);else Y.hasLinearVelocity=!1;if(W.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(W.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(nY)}}}if(Y!==null)Y.visible=W!==null;if(K!==null)K.visible=Z!==null;if(X!==null)X.visible=H!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new h8;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}class Q1{constructor(J,Q=0.00025){this.isFogExp2=!0,this.name="",this.color=new I0(J),this.density=Q}clone(){return new Q1(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class LJ extends $8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new X6,this.environmentIntensity=1,this.environmentRotation=new X6,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){if(super.copy(J,Q),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Q.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Q.object.backgroundIntensity=this.backgroundIntensity;if(Q.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Q.object.environmentIntensity=this.environmentIntensity;return Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}class F9{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=K6()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,$){J*=this.stride,$*=Q.stride;for(let W=0,Z=this.stride;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=K6();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Q=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),$=new this.constructor(Q,this.stride);return $.setUsage(this.usage),$}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=K6();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var f8=new A;class e6{constructor(J,Q,$,W=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=$,this.normalized=W}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,$=this.data.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.applyMatrix4(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.applyNormalMatrix(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)f8.fromBufferAttribute(this,Q),f8.transformDirection(J),this.setXYZ(Q,f8.x,f8.y,f8.z);return this}getComponent(J,Q){let $=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)$=Y6($,this.array);return $}setComponent(J,Q,$){if(this.normalized)$=Q8($,this.array);return this.data.array[J*this.data.stride+this.offset+Q]=$,this}setX(J,Q){if(this.normalized)Q=Q8(Q,this.array);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=Q8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=Q8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=Q8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=Y6(Q,this.array);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=Y6(Q,this.array);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=Y6(Q,this.array);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=Y6(Q,this.array);return Q}setXY(J,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Q=Q8(Q,this.array),$=Q8($,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=Q8(Q,this.array),$=Q8($,this.array),W=Q8(W,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=Q8(Q,this.array),$=Q8($,this.array),W=Q8(W,this.array),Z=Q8(Z,this.array);return this.data.array[J+0]=Q,this.data.array[J+1]=$,this.data.array[J+2]=W,this.data.array[J+3]=Z,this}clone(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return new M8(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new e6(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let $=0;$<this.count;$++){let W=$*this.data.stride+this.offset;for(let Z=0;Z<this.itemSize;Z++)Q.push(this.data.array[W+Z])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class $1 extends u8{constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new I0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var t7,h9=new A,e7=new A,J9=new A,Q9=new O0,b9=new O0,FH=new p0,b1=new A,x9=new A,x1=new A,nW=new O0,BQ=new O0,sW=new O0;class VJ extends $8{constructor(J=new $1){super();if(this.isSprite=!0,this.type="Sprite",t7===void 0){t7=new k8;let Q=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),$=new F9(Q,5);t7.setIndex([0,1,2,0,2,3]),t7.setAttribute("position",new e6($,3,0,!1)),t7.setAttribute("uv",new e6($,2,3,!1))}this.geometry=t7,this.material=J,this.center=new O0(0.5,0.5),this.count=1}raycast(J,Q){if(J.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(e7.setFromMatrixScale(this.matrixWorld),FH.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),J9.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)e7.multiplyScalar(-J9.z);let $=this.material.rotation,W,Z;if($!==0)Z=Math.cos($),W=Math.sin($);let H=this.center;g1(b1.set(-0.5,-0.5,0),J9,H,e7,W,Z),g1(x9.set(0.5,-0.5,0),J9,H,e7,W,Z),g1(x1.set(0.5,0.5,0),J9,H,e7,W,Z),nW.set(0,0),BQ.set(1,0),sW.set(1,1);let Y=J.ray.intersectTriangle(b1,x9,x1,!1,h9);if(Y===null){if(g1(x9.set(-0.5,0.5,0),J9,H,e7,W,Z),BQ.set(0,1),Y=J.ray.intersectTriangle(b1,x1,x9,!1,h9),Y===null)return}let K=J.ray.origin.distanceTo(h9);if(K<J.near||K>J.far)return;Q.push({distance:K,point:h9.clone(),uv:i8.getInterpolation(h9,b1,x9,x1,nW,BQ,sW,new O0),face:null,object:this})}copy(J,Q){if(super.copy(J,Q),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function g1(J,Q,$,W,Z,H){if(Q9.subVectors(J,$).addScalar(0.5).multiply(W),Z!==void 0)b9.x=H*Q9.x-Z*Q9.y,b9.y=Z*Q9.x+H*Q9.y;else b9.copy(Q9);J.copy(Q),J.x+=b9.x,J.y+=b9.y,J.applyMatrix4(FH)}var oW=new A,iW=new t0,aW=new t0,sY=new A,rW=new p0,p1=new A,zQ=new a8,tW=new p0,CQ=new O9;class BJ extends N8{constructor(J,Q){super(J,Q);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new p0,this.bindMatrixInverse=new p0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new m8;this.boundingBox.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,p1),this.boundingBox.expandByPoint(p1)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new a8;this.boundingSphere.makeEmpty();let Q=J.getAttribute("position");for(let $=0;$<Q.count;$++)this.getVertexPosition($,p1),this.boundingSphere.expandByPoint(p1)}copy(J,Q){if(super.copy(J,Q),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}raycast(J,Q){let $=this.material,W=this.matrixWorld;if($===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(zQ.copy(this.boundingSphere),zQ.applyMatrix4(W),J.ray.intersectsSphere(zQ)===!1)return;if(tW.copy(W).invert(),CQ.copy(J.ray).applyMatrix4(tW),this.boundingBox!==null){if(CQ.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,Q,CQ)}getVertexPosition(J,Q){return super.getVertexPosition(J,Q),this.applyBoneTransform(J,Q),Q}bind(J,Q){if(this.skeleton=J,Q===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Q=this.matrixWorld;this.bindMatrix.copy(Q),this.bindMatrixInverse.copy(Q).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new t0,Q=this.geometry.attributes.skinWeight;for(let $=0,W=Q.count;$<W;$++){J.fromBufferAttribute(Q,$);let Z=1/J.manhattanLength();if(Z!==1/0)J.multiplyScalar(Z);else J.set(1,0,0,0);Q.setXYZW($,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,Q){let $=this.skeleton,W=this.geometry;iW.fromBufferAttribute(W.attributes.skinIndex,J),aW.fromBufferAttribute(W.attributes.skinWeight,J),oW.copy(Q).applyMatrix4(this.bindMatrix),Q.set(0,0,0);for(let Z=0;Z<4;Z++){let H=aW.getComponent(Z);if(H!==0){let Y=iW.getComponent(Z);rW.multiplyMatrices($.bones[Y].matrixWorld,$.boneInverses[Y]),Q.addScaledVector(sY.copy(oW).applyMatrix4(rW),H)}}return Q.applyMatrix4(this.bindMatrixInverse)}}class W1 extends $8{constructor(){super();this.isBone=!0,this.type="Bone"}}class zJ extends V8{constructor(J=null,Q=1,$=1,W,Z,H,Y,K,X=1003,U=1003,G,E){super(null,H,Y,K,X,U,W,Z,G,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var eW=new p0,oY=new p0;class Z1{constructor(J=[],Q=[]){this.uuid=K6(),this.bones=J.slice(0),this.boneInverses=Q,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let J=this.bones,Q=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),Q.length===0)this.calculateInverses();else if(J.length!==Q.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let $=0,W=this.bones.length;$<W;$++)this.boneInverses.push(new p0)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,Q=this.bones.length;J<Q;J++){let $=new p0;if(this.bones[J])$.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push($)}}pose(){for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($)$.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,Q=this.bones.length;J<Q;J++){let $=this.bones[J];if($){if($.parent&&$.parent.isBone)$.matrix.copy($.parent.matrixWorld).invert(),$.matrix.multiply($.matrixWorld);else $.matrix.copy($.matrixWorld);$.matrix.decompose($.position,$.quaternion,$.scale)}}}update(){let J=this.bones,Q=this.boneInverses,$=this.boneMatrices,W=this.boneTexture;for(let Z=0,H=J.length;Z<H;Z++){let Y=J[Z]?J[Z].matrixWorld:oY;eW.multiplyMatrices(Y,Q[Z]),eW.toArray($,Z*16)}if(W!==null)W.needsUpdate=!0}clone(){return new Z1(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let Q=new Float32Array(J*J*4);Q.set(this.boneMatrices);let $=new zJ(Q,J,J,1023,1015);return $.needsUpdate=!0,this.boneMatrices=Q,this.boneTexture=$,this}getBoneByName(J){for(let Q=0,$=this.bones.length;Q<$;Q++){let W=this.bones[Q];if(W.name===J)return W}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(J,Q){this.uuid=J.uuid;for(let $=0,W=J.bones.length;$<W;$++){let Z=J.bones[$],H=Q[Z];if(H===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",Z),H=new W1;this.bones.push(H),this.boneInverses.push(new p0().fromArray(J.boneInverses[$]))}return this.init(),this}toJSON(){let J={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let Q=this.bones,$=this.boneInverses;for(let W=0,Z=Q.length;W<Z;W++){let H=Q[W];J.bones.push(H.uuid);let Y=$[W];J.boneInverses.push(Y.toArray())}return J}}class L7 extends M8{constructor(J,Q,$,W=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var $9=new p0,JZ=new p0,l1=[],QZ=new m8,iY=new p0,g9=new N8,p9=new a8;class R9 extends N8{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new L7(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<$;W++)this.setMatrixAt(W,iY)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new m8;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,$9),QZ.copy(J.boundingBox).applyMatrix4($9),this.boundingBox.union(QZ)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new a8;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,$9),p9.copy(J.boundingSphere).applyMatrix4($9),this.boundingSphere.union(p9)}copy(J,Q){if(super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Q){Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,Z=$.length+1,H=J*Z+1;for(let Y=0;Y<$.length;Y++)$[Y]=W[H+Y]}raycast(J,Q){let $=this.matrixWorld,W=this.count;if(g9.geometry=this.geometry,g9.material=this.material,g9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(p9.copy(this.boundingSphere),p9.applyMatrix4($),J.ray.intersectsSphere(p9)===!1)return;for(let Z=0;Z<W;Z++){this.getMatrixAt(Z,$9),JZ.multiplyMatrices($,$9),g9.matrixWorld=JZ,g9.raycast(J,l1);for(let H=0,Y=l1.length;H<Y;H++){let K=l1[H];K.instanceId=Z,K.object=this,Q.push(K)}l1.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new L7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Q.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Q){Q.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Q){let $=Q.morphTargetInfluences,W=$.length+1;if(this.morphTexture===null)this.morphTexture=new zJ(new Float32Array(W*this.count),W,this.count,1028,1015);let Z=this.morphTexture.source.data.data,H=0;for(let X=0;X<$.length;X++)H+=$[X];let Y=this.geometry.morphTargetsRelative?1:1-H,K=W*J;Z[K]=Y,Z.set($,K+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var _Q=new A,aY=new A,rY=new l0;class y6{constructor(J=new A(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=_Q.subVectors($,Q).cross(aY.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q){let $=J.delta(_Q),W=this.normal.dot($);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let Z=-(J.start.dot(this.normal)+this.constant)/W;if(Z<0||Z>1)return null;return Q.copy(J.start).addScaledVector($,Z)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||rY.getNormalMatrix(J),W=this.coplanarPoint(_Q).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var k7=new a8,tY=new O0(0.5,0.5),d1=new A;class H1{constructor(J=new y6,Q=new y6,$=new y6,W=new y6,Z=new y6,H=new y6){this.planes=[J,Q,$,W,Z,H]}set(J,Q,$,W,Z,H){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy($),Y[3].copy(W),Y[4].copy(Z),Y[5].copy(H),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,Z=J.elements,H=Z[0],Y=Z[1],K=Z[2],X=Z[3],U=Z[4],G=Z[5],E=Z[6],q=Z[7],F=Z[8],M=Z[9],k=Z[10],O=Z[11],N=Z[12],z=Z[13],R=Z[14],V=Z[15];if(W[0].setComponents(X-H,q-U,O-F,V-N).normalize(),W[1].setComponents(X+H,q+U,O+F,V+N).normalize(),W[2].setComponents(X+Y,q+G,O+M,V+z).normalize(),W[3].setComponents(X-Y,q-G,O-M,V-z).normalize(),$)W[4].setComponents(K,E,k,R).normalize(),W[5].setComponents(X-K,q-E,O-k,V-R).normalize();else if(W[4].setComponents(X-K,q-E,O-k,V-R).normalize(),Q===2000)W[5].setComponents(X+K,q+E,O+k,V+R).normalize();else if(Q===2001)W[5].setComponents(K,E,k,R).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();k7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();k7.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(k7)}intersectsSprite(J){k7.center.set(0,0,0);let Q=tY.distanceTo(J.center);return k7.radius=0.7071067811865476+Q,k7.applyMatrix4(J.matrixWorld),this.intersectsSphere(k7)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(d1.x=W.normal.x>0?J.max.x:J.min.x,d1.y=W.normal.y>0?J.max.y:J.min.y,d1.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(d1)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class w7 extends u8{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new I0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var i1=new A,a1=new A,$Z=new p0,l9=new O9,m1=new a8,wQ=new A,WZ=new A;class M9 extends $8{constructor(J=new k8,Q=new w7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[0];for(let W=1,Z=Q.count;W<Z;W++)i1.fromBufferAttribute(Q,W-1),a1.fromBufferAttribute(Q,W),$[W]=$[W-1],$[W]+=i1.distanceTo(a1);J.setAttribute("lineDistance",new B8($,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Line.threshold,H=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(m1.copy($.boundingSphere),m1.applyMatrix4(W),m1.radius+=Z,J.ray.intersectsSphere(m1)===!1)return;$Z.copy(W).invert(),l9.copy(J.ray).applyMatrix4($Z);let Y=Z/((this.scale.x+this.scale.y+this.scale.z)/3),K=Y*Y,X=this.isLineSegments?2:1,U=$.index,E=$.attributes.position;if(U!==null){let q=Math.max(0,H.start),F=Math.min(U.count,H.start+H.count);for(let M=q,k=F-1;M<k;M+=X){let O=U.getX(M),N=U.getX(M+1),z=u1(this,J,l9,K,O,N,M);if(z)Q.push(z)}if(this.isLineLoop){let M=U.getX(F-1),k=U.getX(q),O=u1(this,J,l9,K,M,k,F-1);if(O)Q.push(O)}}else{let q=Math.max(0,H.start),F=Math.min(E.count,H.start+H.count);for(let M=q,k=F-1;M<k;M+=X){let O=u1(this,J,l9,K,M,M+1,M);if(O)Q.push(O)}if(this.isLineLoop){let M=u1(this,J,l9,K,F-1,q,F-1);if(M)Q.push(M)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,H=W.length;Z<H;Z++){let Y=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}}function u1(J,Q,$,W,Z,H,Y){let K=J.geometry.attributes.position;if(i1.fromBufferAttribute(K,Z),a1.fromBufferAttribute(K,H),$.distanceSqToSegment(i1,a1,wQ,WZ)>W)return;wQ.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(wQ);if(U<Q.near||U>Q.far)return;return{distance:U,point:WZ.clone().applyMatrix4(J.matrixWorld),index:Y,face:null,faceIndex:null,barycoord:null,object:J}}var ZZ=new A,HZ=new A;class k9 extends M9{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,$=[];for(let W=0,Z=Q.count;W<Z;W+=2)ZZ.fromBufferAttribute(Q,W),HZ.fromBufferAttribute(Q,W+1),$[W]=W===0?0:$[W-1],$[W+1]=$[W]+ZZ.distanceTo(HZ);J.setAttribute("lineDistance",new B8($,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class CJ extends M9{constructor(J,Q){super(J,Q);this.isLineLoop=!0,this.type="LineLoop"}}class l6 extends u8{constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new I0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var YZ=new p0,vQ=new O9,c1=new a8,n1=new A;class H7 extends $8{constructor(J=new k8,Q=new l6){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){return super.copy(J,Q),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Q){let $=this.geometry,W=this.matrixWorld,Z=J.params.Points.threshold,H=$.drawRange;if($.boundingSphere===null)$.computeBoundingSphere();if(c1.copy($.boundingSphere),c1.applyMatrix4(W),c1.radius+=Z,J.ray.intersectsSphere(c1)===!1)return;YZ.copy(W).invert(),vQ.copy(J.ray).applyMatrix4(YZ);let Y=Z/((this.scale.x+this.scale.y+this.scale.z)/3),K=Y*Y,X=$.index,G=$.attributes.position;if(X!==null){let E=Math.max(0,H.start),q=Math.min(X.count,H.start+H.count);for(let F=E,M=q;F<M;F++){let k=X.getX(F);n1.fromBufferAttribute(G,k),KZ(n1,k,K,W,J,Q,this)}}else{let E=Math.max(0,H.start),q=Math.min(G.count,H.start+H.count);for(let F=E,M=q;F<M;F++)n1.fromBufferAttribute(G,F),KZ(n1,F,K,W,J,Q,this)}}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,H=W.length;Z<H;Z++){let Y=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=Z}}}}}function KZ(J,Q,$,W,Z,H,Y){let K=vQ.distanceSqToPoint(J);if(K<$){let X=new A;vQ.closestPointToPoint(J,X),X.applyMatrix4(W);let U=Z.ray.origin.distanceTo(X);if(U<Z.near||U>Z.far)return;H.push({distance:U,distanceToRay:Math.sqrt(K),point:X,index:Q,face:null,faceIndex:null,barycoord:null,object:Y})}}class Y1 extends V8{constructor(J,Q,$,W,Z,H,Y,K,X){super(J,Q,$,W,Z,H,Y,K,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class _J extends V8{constructor(J,Q,$=1014,W,Z,H,Y=1003,K=1003,X,U=1026,G=1){if(U!==1026&&U!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:G};super(E,W,Z,H,Y,K,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new e9(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);if(this.compareFunction!==null)Q.compareFunction=this.compareFunction;return Q}}class wJ extends V8{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class N6{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,W=this.getPoint(0),Z=0;Q.push(0);for(let H=1;H<=J;H++)$=this.getPoint(H/J),Z+=$.distanceTo(W),Q.push(Z),W=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),W=0,Z=$.length,H;if(Q)H=Q;else H=J*$[Z-1];let Y=0,K=Z-1,X;while(Y<=K)if(W=Math.floor(Y+(K-Y)/2),X=$[W]-H,X<0)Y=W+1;else if(X>0)K=W-1;else{K=W;break}if(W=K,$[W]===H)return W/(Z-1);let U=$[W],E=$[W+1]-U,q=(H-U)/E;return(W+q)/(Z-1)}getTangent(J,Q){let W=J-0.0001,Z=J+0.0001;if(W<0)W=0;if(Z>1)Z=1;let H=this.getPoint(W),Y=this.getPoint(Z),K=Q||(H.isVector2?new O0:new A);return K.copy(Y).sub(H).normalize(),K}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new A,W=[],Z=[],H=[],Y=new A,K=new p0;for(let q=0;q<=J;q++){let F=q/J;W[q]=this.getTangentAt(F,new A)}Z[0]=new A,H[0]=new A;let X=Number.MAX_VALUE,U=Math.abs(W[0].x),G=Math.abs(W[0].y),E=Math.abs(W[0].z);if(U<=X)X=U,$.set(1,0,0);if(G<=X)X=G,$.set(0,1,0);if(E<=X)$.set(0,0,1);Y.crossVectors(W[0],$).normalize(),Z[0].crossVectors(W[0],Y),H[0].crossVectors(W[0],Z[0]);for(let q=1;q<=J;q++){if(Z[q]=Z[q-1].clone(),H[q]=H[q-1].clone(),Y.crossVectors(W[q-1],W[q]),Y.length()>Number.EPSILON){Y.normalize();let F=Math.acos(u0(W[q-1].dot(W[q]),-1,1));Z[q].applyMatrix4(K.makeRotationAxis(Y,F))}H[q].crossVectors(W[q],Z[q])}if(Q===!0){let q=Math.acos(u0(Z[0].dot(Z[J]),-1,1));if(q/=J,W[0].dot(Y.crossVectors(Z[0],Z[J]))>0)q=-q;for(let F=1;F<=J;F++)Z[F].applyMatrix4(K.makeRotationAxis(W[F],q*F)),H[F].crossVectors(W[F],Z[F])}return{tangents:W,normals:Z,binormals:H}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class IJ extends N6{constructor(J=0,Q=0,$=1,W=1,Z=0,H=Math.PI*2,Y=!1,K=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=W,this.aStartAngle=Z,this.aEndAngle=H,this.aClockwise=Y,this.aRotation=K}getPoint(J,Q=new O0){let $=Q,W=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,H=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=W;while(Z>W)Z-=W;if(Z<Number.EPSILON)if(H)Z=0;else Z=W;if(this.aClockwise===!0&&!H)if(Z===W)Z=-W;else Z=Z-W;let Y=this.aStartAngle+J*Z,K=this.aX+this.xRadius*Math.cos(Y),X=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let U=Math.cos(this.aRotation),G=Math.sin(this.aRotation),E=K-this.aX,q=X-this.aY;K=E*U-q*G+this.aX,X=E*G+q*U+this.aY}return $.set(K,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class y$ extends IJ{constructor(J,Q,$,W,Z,H){super(J,Q,$,$,W,Z,H);this.isArcCurve=!0,this.type="ArcCurve"}}function f$(){let J=0,Q=0,$=0,W=0;function Z(H,Y,K,X){J=H,Q=K,$=-3*H+3*Y-2*K-X,W=2*H-2*Y+K+X}return{initCatmullRom:function(H,Y,K,X,U){Z(Y,K,U*(K-H),U*(X-Y))},initNonuniformCatmullRom:function(H,Y,K,X,U,G,E){let q=(Y-H)/U-(K-H)/(U+G)+(K-Y)/G,F=(K-Y)/G-(X-Y)/(G+E)+(X-K)/E;q*=G,F*=G,Z(Y,K,q,F)},calc:function(H){let Y=H*H,K=Y*H;return J+Q*H+$*Y+W*K}}}var s1=new A,IQ=new f$,PQ=new f$,TQ=new f$;class I7 extends N6{constructor(J=[],Q=!1,$="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=W}getPoint(J,Q=new A){let $=Q,W=this.points,Z=W.length,H=(Z-(this.closed?0:1))*J,Y=Math.floor(H),K=H-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/Z)+1)*Z;else if(K===0&&Y===Z-1)Y=Z-2,K=1;let X,U;if(this.closed||Y>0)X=W[(Y-1)%Z];else s1.subVectors(W[0],W[1]).add(W[0]),X=s1;let G=W[Y%Z],E=W[(Y+1)%Z];if(this.closed||Y+2<Z)U=W[(Y+2)%Z];else s1.subVectors(W[Z-1],W[Z-2]).add(W[Z-1]),U=s1;if(this.curveType==="centripetal"||this.curveType==="chordal"){let q=this.curveType==="chordal"?0.5:0.25,F=Math.pow(X.distanceToSquared(G),q),M=Math.pow(G.distanceToSquared(E),q),k=Math.pow(E.distanceToSquared(U),q);if(M<0.0001)M=1;if(F<0.0001)F=M;if(k<0.0001)k=M;IQ.initNonuniformCatmullRom(X.x,G.x,E.x,U.x,F,M,k),PQ.initNonuniformCatmullRom(X.y,G.y,E.y,U.y,F,M,k),TQ.initNonuniformCatmullRom(X.z,G.z,E.z,U.z,F,M,k)}else if(this.curveType==="catmullrom")IQ.initCatmullRom(X.x,G.x,E.x,U.x,this.tension),PQ.initCatmullRom(X.y,G.y,E.y,U.y,this.tension),TQ.initCatmullRom(X.z,G.z,E.z,U.z,this.tension);return $.set(IQ.calc(K),PQ.calc(K),TQ.calc(K)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new A().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function XZ(J,Q,$,W,Z){let H=(W-Q)*0.5,Y=(Z-$)*0.5,K=J*J,X=J*K;return(2*$-2*W+H+Y)*X+(-3*$+3*W-2*H-Y)*K+H*J+$}function eY(J,Q){let $=1-J;return $*$*Q}function JK(J,Q){return 2*(1-J)*J*Q}function QK(J,Q){return J*J*Q}function c9(J,Q,$,W){return eY(J,Q)+JK(J,$)+QK(J,W)}function $K(J,Q){let $=1-J;return $*$*$*Q}function WK(J,Q){let $=1-J;return 3*$*$*J*Q}function ZK(J,Q){return 3*(1-J)*J*J*Q}function HK(J,Q){return J*J*J*Q}function n9(J,Q,$,W,Z){return $K(J,Q)+WK(J,$)+ZK(J,W)+HK(J,Z)}class h$ extends N6{constructor(J=new O0,Q=new O0,$=new O0,W=new O0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new O0){let $=Q,W=this.v0,Z=this.v1,H=this.v2,Y=this.v3;return $.set(n9(J,W.x,Z.x,H.x,Y.x),n9(J,W.y,Z.y,H.y,Y.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class b$ extends N6{constructor(J=new A,Q=new A,$=new A,W=new A){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new A){let $=Q,W=this.v0,Z=this.v1,H=this.v2,Y=this.v3;return $.set(n9(J,W.x,Z.x,H.x,Y.x),n9(J,W.y,Z.y,H.y,Y.y),n9(J,W.z,Z.z,H.z,Y.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class x$ extends N6{constructor(J=new O0,Q=new O0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new O0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new O0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class g$ extends N6{constructor(J=new A,Q=new A){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new A){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new A){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class p$ extends N6{constructor(J=new O0,Q=new O0,$=new O0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new O0){let $=Q,W=this.v0,Z=this.v1,H=this.v2;return $.set(c9(J,W.x,Z.x,H.x),c9(J,W.y,Z.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class PJ extends N6{constructor(J=new A,Q=new A,$=new A){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new A){let $=Q,W=this.v0,Z=this.v1,H=this.v2;return $.set(c9(J,W.x,Z.x,H.x),c9(J,W.y,Z.y,H.y),c9(J,W.z,Z.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class l$ extends N6{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new O0){let $=Q,W=this.points,Z=(W.length-1)*J,H=Math.floor(Z),Y=Z-H,K=W[H===0?H:H-1],X=W[H],U=W[H>W.length-2?W.length-1:H+1],G=W[H>W.length-3?W.length-1:H+2];return $.set(XZ(Y,K.x,X.x,U.x,G.x),XZ(Y,K.y,X.y,U.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new O0().fromArray(W))}return this}}var YK=Object.freeze({__proto__:null,ArcCurve:y$,CatmullRomCurve3:I7,CubicBezierCurve:h$,CubicBezierCurve3:b$,EllipseCurve:IJ,LineCurve:x$,LineCurve3:g$,QuadraticBezierCurve:p$,QuadraticBezierCurve3:PJ,SplineCurve:l$});class d6 extends k8{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let Z=J/2,H=Q/2,Y=Math.floor($),K=Math.floor(W),X=Y+1,U=K+1,G=J/Y,E=Q/K,q=[],F=[],M=[],k=[];for(let O=0;O<U;O++){let N=O*E-H;for(let z=0;z<X;z++){let R=z*G-Z;F.push(R,-N,0),M.push(0,0,1),k.push(z/Y),k.push(1-O/K)}}for(let O=0;O<K;O++)for(let N=0;N<Y;N++){let z=N+X*O,R=N+X*(O+1),V=N+1+X*(O+1),P=N+1+X*O;q.push(z,R,P),q.push(R,V,P)}this.setIndex(q),this.setAttribute("position",new B8(F,3)),this.setAttribute("normal",new B8(M,3)),this.setAttribute("uv",new B8(k,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new d6(J.width,J.height,J.widthSegments,J.heightSegments)}}class K1 extends k8{constructor(J=1,Q=32,$=16,W=0,Z=Math.PI*2,H=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:Z,thetaStart:H,thetaLength:Y},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let K=Math.min(H+Y,Math.PI),X=0,U=[],G=new A,E=new A,q=[],F=[],M=[],k=[];for(let O=0;O<=$;O++){let N=[],z=O/$,R=0;if(O===0&&H===0)R=0.5/Q;else if(O===$&&K===Math.PI)R=-0.5/Q;for(let V=0;V<=Q;V++){let P=V/Q;G.x=-J*Math.cos(W+P*Z)*Math.sin(H+z*Y),G.y=J*Math.cos(H+z*Y),G.z=J*Math.sin(W+P*Z)*Math.sin(H+z*Y),F.push(G.x,G.y,G.z),E.copy(G).normalize(),M.push(E.x,E.y,E.z),k.push(P+R,1-z),N.push(X++)}U.push(N)}for(let O=0;O<$;O++)for(let N=0;N<Q;N++){let z=U[O][N+1],R=U[O][N],V=U[O+1][N],P=U[O+1][N+1];if(O!==0||H>0)q.push(z,R,P);if(O!==$-1||K<Math.PI)q.push(R,V,P)}this.setIndex(q),this.setAttribute("position",new B8(F,3)),this.setAttribute("normal",new B8(M,3)),this.setAttribute("uv",new B8(k,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new K1(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class X1 extends k8{constructor(J=new PJ(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),Q=64,$=1,W=8,Z=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:W,closed:Z};let H=J.computeFrenetFrames(Q,Z);this.tangents=H.tangents,this.normals=H.normals,this.binormals=H.binormals;let Y=new A,K=new A,X=new O0,U=new A,G=[],E=[],q=[],F=[];M(),this.setIndex(F),this.setAttribute("position",new B8(G,3)),this.setAttribute("normal",new B8(E,3)),this.setAttribute("uv",new B8(q,2));function M(){for(let z=0;z<Q;z++)k(z);k(Z===!1?Q:0),N(),O()}function k(z){U=J.getPointAt(z/Q,U);let R=H.normals[z],V=H.binormals[z];for(let P=0;P<=W;P++){let _=P/W*Math.PI*2,I=Math.sin(_),b=-Math.cos(_);K.x=b*R.x+I*V.x,K.y=b*R.y+I*V.y,K.z=b*R.z+I*V.z,K.normalize(),E.push(K.x,K.y,K.z),Y.x=U.x+$*K.x,Y.y=U.y+$*K.y,Y.z=U.z+$*K.z,G.push(Y.x,Y.y,Y.z)}}function O(){for(let z=1;z<=Q;z++)for(let R=1;R<=W;R++){let V=(W+1)*(z-1)+(R-1),P=(W+1)*z+(R-1),_=(W+1)*z+R,I=(W+1)*(z-1)+R;F.push(V,P,I),F.push(P,_,I)}}function N(){for(let z=0;z<=Q;z++)for(let R=0;R<=W;R++)X.x=z/Q,X.y=R/W,q.push(X.x,X.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new X1(new YK[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class O6 extends u8{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new I0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new I0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new O0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X6,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class r8 extends O6{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new O0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return u0(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Q){this.ior=(1+0.4*Q)/(1-0.4*Q)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new I0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new I0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new I0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessRange=[...J.iridescenceThicknessRange],this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class d$ extends u8{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class m$ extends u8{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function o1(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function KK(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function XK(J){function Q(Z,H){return J[Z]-J[H]}let $=J.length,W=Array($);for(let Z=0;Z!==$;++Z)W[Z]=Z;return W.sort(Q),W}function UZ(J,Q,$){let W=J.length,Z=new J.constructor(W);for(let H=0,Y=0;Y!==W;++H){let K=$[H]*Q;for(let X=0;X!==Q;++X)Z[Y++]=J[K+X]}return Z}function RH(J,Q,$,W){let Z=1,H=J[0];while(H!==void 0&&H[W]===void 0)H=J[Z++];if(H===void 0)return;let Y=H[W];if(Y===void 0)return;if(Array.isArray(Y))do{if(Y=H[W],Y!==void 0)Q.push(H.time),$.push(...Y);H=J[Z++]}while(H!==void 0);else if(Y.toArray!==void 0)do{if(Y=H[W],Y!==void 0)Q.push(H.time),Y.toArray($,$.length);H=J[Z++]}while(H!==void 0);else do{if(Y=H[W],Y!==void 0)Q.push(H.time),$.push(Y);H=J[Z++]}while(H!==void 0)}class Y7{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],Z=Q[$-1];$:{J:{let H;Q:{W:if(!(J<W)){for(let Y=$+2;;){if(W===void 0){if(J<Z)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===Y)break;if(Z=W,W=Q[++$],J<W)break J}H=Q.length;break Q}if(!(J>=Z)){let Y=Q[1];if(J<Y)$=2,Z=Y;for(let K=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===K)break;if(W=Z,Z=Q[--$-1],J>=Z)break J}H=$,$=0;break Q}break $}while($<H){let Y=$+H>>>1;if(J<Q[Y])H=Y;else $=Y+1}if(W=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,W)}return this.interpolate_($,Z,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W;for(let H=0;H!==W;++H)Q[H]=$[Z+H];return Q}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class u$ extends Y7{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,Z=J-2,H=J+1,Y=W[Z],K=W[H];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,Y=2*Q-$;break;case 2402:Z=W.length-2,Y=Q+W[Z]-W[Z+1];break;default:Z=J,Y=$}if(K===void 0)switch(this.getSettings_().endingEnd){case 2401:H=J,K=2*$-Q;break;case 2402:H=1,K=$+W[1]-W[0];break;default:H=J-1,K=Q}let X=($-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-Y),this._weightNext=X/(K-$),this._offsetPrev=Z*U,this._offsetNext=H*U}interpolate_(J,Q,$,W){let Z=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,K=J*Y,X=K-Y,U=this._offsetPrev,G=this._offsetNext,E=this._weightPrev,q=this._weightNext,F=($-Q)/(W-Q),M=F*F,k=M*F,O=-E*k+2*E*M-E*F,N=(1+E)*k+(-1.5-2*E)*M+(-0.5+E)*F+1,z=(-1-q)*k+(1.5+q)*M+0.5*F,R=q*k-q*M;for(let V=0;V!==Y;++V)Z[V]=O*H[U+V]+N*H[X+V]+z*H[K+V]+R*H[G+V];return Z}}class c$ extends Y7{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,K=J*Y,X=K-Y,U=($-Q)/(W-Q),G=1-U;for(let E=0;E!==Y;++E)Z[E]=H[X+E]*G+H[K+E]*U;return Z}}class n$ extends Y7{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class t8{constructor(J,Q,$,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=o1(Q,this.TimeBufferType),this.values=o1($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:o1(J.times,Array),values:o1(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new n$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new c$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new u$(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J}return this}trim(J,Q){let $=this.times,W=$.length,Z=0,H=W-1;while(Z!==W&&$[Z]<J)++Z;while(H!==-1&&$[H]>Q)--H;if(++H,Z!==0||H!==W){if(Z>=H)H=Math.max(H,1),Z=H-1;let Y=this.getValueSize();this.times=$.slice(Z,H),this.values=this.values.slice(Z*Y,H*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,Z=$.length;if(Z===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let H=null;for(let Y=0;Y!==Z;Y++){let K=$[Y];if(typeof K==="number"&&isNaN(K)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,K),J=!1;break}if(H!==null&&H>K){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,K,H),J=!1;break}H=K}if(W!==void 0){if(KK(W))for(let Y=0,K=W.length;Y!==K;++Y){let X=W[Y];if(isNaN(X)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,Z=J.length-1,H=1;for(let Y=1;Y<Z;++Y){let K=!1,X=J[Y],U=J[Y+1];if(X!==U&&(Y!==1||X!==J[0]))if(!W){let G=Y*$,E=G-$,q=G+$;for(let F=0;F!==$;++F){let M=Q[G+F];if(M!==Q[E+F]||M!==Q[q+F]){K=!0;break}}}else K=!0;if(K){if(Y!==H){J[H]=J[Y];let G=Y*$,E=H*$;for(let q=0;q!==$;++q)Q[E+q]=Q[G+q]}++H}}if(Z>0){J[H]=J[Z];for(let Y=Z*$,K=H*$,X=0;X!==$;++X)Q[K+X]=Q[Y+X];++H}if(H!==J.length)this.times=J.slice(0,H),this.values=Q.slice(0,H*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);return W.createInterpolant=this.createInterpolant,W}}t8.prototype.ValueTypeName="";t8.prototype.TimeBufferType=Float32Array;t8.prototype.ValueBufferType=Float32Array;t8.prototype.DefaultInterpolation=2301;class K7 extends t8{constructor(J,Q,$){super(J,Q,$)}}K7.prototype.ValueTypeName="bool";K7.prototype.ValueBufferType=Array;K7.prototype.DefaultInterpolation=2300;K7.prototype.InterpolantFactoryMethodLinear=void 0;K7.prototype.InterpolantFactoryMethodSmooth=void 0;class TJ extends t8{constructor(J,Q,$,W){super(J,Q,$,W)}}TJ.prototype.ValueTypeName="color";class h6 extends t8{constructor(J,Q,$,W){super(J,Q,$,W)}}h6.prototype.ValueTypeName="number";class s$ extends Y7{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,K=($-Q)/(W-Q),X=J*Y;for(let U=X+Y;X!==U;X+=4)E6.slerpFlat(Z,0,H,X-Y,H,X,K);return Z}}class m6 extends t8{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new s$(this.times,this.values,this.getValueSize(),J)}}m6.prototype.ValueTypeName="quaternion";m6.prototype.InterpolantFactoryMethodSmooth=void 0;class X7 extends t8{constructor(J,Q,$){super(J,Q,$)}}X7.prototype.ValueTypeName="string";X7.prototype.ValueBufferType=Array;X7.prototype.DefaultInterpolation=2300;X7.prototype.InterpolantFactoryMethodLinear=void 0;X7.prototype.InterpolantFactoryMethodSmooth=void 0;class b6 extends t8{constructor(J,Q,$,W){super(J,Q,$,W)}}b6.prototype.ValueTypeName="vector";class AJ{constructor(J="",Q=-1,$=[],W=2500){if(this.name=J,this.tracks=$,this.duration=Q,this.blendMode=W,this.uuid=K6(),this.userData={},this.duration<0)this.resetDuration()}static parse(J){let Q=[],$=J.tracks,W=1/(J.fps||1);for(let H=0,Y=$.length;H!==Y;++H)Q.push(GK($[H]).scale(W));let Z=new this(J.name,J.duration,Q,J.blendMode);return Z.uuid=J.uuid,Z.userData=JSON.parse(J.userData||"{}"),Z}static toJSON(J){let Q=[],$=J.tracks,W={name:J.name,duration:J.duration,tracks:Q,uuid:J.uuid,blendMode:J.blendMode,userData:JSON.stringify(J.userData)};for(let Z=0,H=$.length;Z!==H;++Z)Q.push(t8.toJSON($[Z]));return W}static CreateFromMorphTargetSequence(J,Q,$,W){let Z=Q.length,H=[];for(let Y=0;Y<Z;Y++){let K=[],X=[];K.push((Y+Z-1)%Z,Y,(Y+1)%Z),X.push(0,1,0);let U=XK(K);if(K=UZ(K,1,U),X=UZ(X,1,U),!W&&K[0]===0)K.push(Z),X.push(X[0]);H.push(new h6(".morphTargetInfluences["+Q[Y].name+"]",K,X).scale(1/$))}return new this(J,-1,H)}static findByName(J,Q){let $=J;if(!Array.isArray(J)){let W=J;$=W.geometry&&W.geometry.animations||W.animations}for(let W=0;W<$.length;W++)if($[W].name===Q)return $[W];return null}static CreateClipsFromMorphTargetSequences(J,Q,$){let W={},Z=/^([\w-]*?)([\d]+)$/;for(let Y=0,K=J.length;Y<K;Y++){let X=J[Y],U=X.name.match(Z);if(U&&U.length>1){let G=U[1],E=W[G];if(!E)W[G]=E=[];E.push(X)}}let H=[];for(let Y in W)H.push(this.CreateFromMorphTargetSequence(Y,W[Y],Q,$));return H}static parseAnimation(J,Q){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!J)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let $=function(G,E,q,F,M){if(q.length!==0){let k=[],O=[];if(RH(q,k,O,F),k.length!==0)M.push(new G(E,k,O))}},W=[],Z=J.name||"default",H=J.fps||30,Y=J.blendMode,K=J.length||-1,X=J.hierarchy||[];for(let G=0;G<X.length;G++){let E=X[G].keys;if(!E||E.length===0)continue;if(E[0].morphTargets){let q={},F;for(F=0;F<E.length;F++)if(E[F].morphTargets)for(let M=0;M<E[F].morphTargets.length;M++)q[E[F].morphTargets[M]]=-1;for(let M in q){let k=[],O=[];for(let N=0;N!==E[F].morphTargets.length;++N){let z=E[F];k.push(z.time),O.push(z.morphTarget===M?1:0)}W.push(new h6(".morphTargetInfluence["+M+"]",k,O))}K=q.length*H}else{let q=".bones["+Q[G].name+"]";$(b6,q+".position",E,"pos",W),$(m6,q+".quaternion",E,"rot",W),$(b6,q+".scale",E,"scl",W)}}if(W.length===0)return null;return new this(Z,K,W,Y)}resetDuration(){let J=this.tracks,Q=0;for(let $=0,W=J.length;$!==W;++$){let Z=this.tracks[$];Q=Math.max(Q,Z.times[Z.times.length-1])}return this.duration=Q,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let Q=0;Q<this.tracks.length;Q++)J=J&&this.tracks[Q].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let $=0;$<this.tracks.length;$++)J.push(this.tracks[$].clone());let Q=new this.constructor(this.name,this.duration,J,this.blendMode);return Q.userData=JSON.parse(JSON.stringify(this.userData)),Q}toJSON(){return this.constructor.toJSON(this)}}function UK(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return h6;case"vector":case"vector2":case"vector3":case"vector4":return b6;case"color":return TJ;case"quaternion":return m6;case"bool":case"boolean":return K7;case"string":return X7}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function GK(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Q=UK(J.type);if(J.times===void 0){let $=[],W=[];RH(J.keys,$,W,"value"),J.times=$,J.values=W}if(Q.parse!==void 0)return Q.parse(J);else return new Q(J.name,J.times,J.values,J.interpolation)}var M6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};class o${constructor(J,Q,$){let W=this,Z=!1,H=0,Y=0,K=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this.abortController=new AbortController,this.itemStart=function(U){if(Y++,Z===!1){if(W.onStart!==void 0)W.onStart(U,H,Y)}Z=!0},this.itemEnd=function(U){if(H++,W.onProgress!==void 0)W.onProgress(U,H,Y);if(H===Y){if(Z=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(K)return K(U);return U},this.setURLModifier=function(U){return K=U,this},this.addHandler=function(U,G){return X.push(U,G),this},this.removeHandler=function(U){let G=X.indexOf(U);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(U){for(let G=0,E=X.length;G<E;G+=2){let q=X[G],F=X[G+1];if(q.global)q.lastIndex=0;if(q.test(U))return F}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var MH=new o$;class u6{constructor(J){this.manager=J!==void 0?J:MH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,Z){$.load(J,W,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}abort(){return this}}u6.DEFAULT_MATERIAL_NAME="__DEFAULT";var v6={};class kH extends Error{constructor(J,Q){super(J);this.response=Q}}class U1 extends u6{constructor(J){super(J);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=M6.get(`file:${J}`);if(Z!==void 0)return this.manager.itemStart(J),setTimeout(()=>{if(Q)Q(Z);this.manager.itemEnd(J)},0),Z;if(v6[J]!==void 0){v6[J].push({onLoad:Q,onProgress:$,onError:W});return}v6[J]=[],v6[J].push({onLoad:Q,onProgress:$,onError:W});let H=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),Y=this.mimeType,K=this.responseType;fetch(H).then((X)=>{if(X.status===200||X.status===0){if(X.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||X.body===void 0||X.body.getReader===void 0)return X;let U=v6[J],G=X.body.getReader(),E=X.headers.get("X-File-Size")||X.headers.get("Content-Length"),q=E?parseInt(E):0,F=q!==0,M=0,k=new ReadableStream({start(O){N();function N(){G.read().then(({done:z,value:R})=>{if(z)O.close();else{M+=R.byteLength;let V=new ProgressEvent("progress",{lengthComputable:F,loaded:M,total:q});for(let P=0,_=U.length;P<_;P++){let I=U[P];if(I.onProgress)I.onProgress(V)}O.enqueue(R),N()}},(z)=>{O.error(z)})}}});return new Response(k)}else throw new kH(`fetch for "${X.url}" responded with ${X.status}: ${X.statusText}`,X)}).then((X)=>{switch(K){case"arraybuffer":return X.arrayBuffer();case"blob":return X.blob();case"document":return X.text().then((U)=>{return new DOMParser().parseFromString(U,Y)});case"json":return X.json();default:if(Y==="")return X.text();else{let G=/charset="?([^;"\s]*)"?/i.exec(Y),E=G&&G[1]?G[1].toLowerCase():void 0,q=new TextDecoder(E);return X.arrayBuffer().then((F)=>q.decode(F))}}}).then((X)=>{M6.add(`file:${J}`,X);let U=v6[J];delete v6[J];for(let G=0,E=U.length;G<E;G++){let q=U[G];if(q.onLoad)q.onLoad(X)}}).catch((X)=>{let U=v6[J];if(U===void 0)throw this.manager.itemError(J),X;delete v6[J];for(let G=0,E=U.length;G<E;G++){let q=U[G];if(q.onError)q.onError(X)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var W9=new WeakMap;class i$ extends u6{constructor(J){super(J)}load(J,Q,$,W){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,H=M6.get(`image:${J}`);if(H!==void 0){if(H.complete===!0)Z.manager.itemStart(J),setTimeout(function(){if(Q)Q(H);Z.manager.itemEnd(J)},0);else{let G=W9.get(H);if(G===void 0)G=[],W9.set(H,G);G.push({onLoad:Q,onError:W})}return H}let Y=H9("img");function K(){if(U(),Q)Q(this);let G=W9.get(this)||[];for(let E=0;E<G.length;E++){let q=G[E];if(q.onLoad)q.onLoad(this)}W9.delete(this),Z.manager.itemEnd(J)}function X(G){if(U(),W)W(G);M6.remove(`image:${J}`);let E=W9.get(this)||[];for(let q=0;q<E.length;q++){let F=E[q];if(F.onError)F.onError(G)}W9.delete(this),Z.manager.itemError(J),Z.manager.itemEnd(J)}function U(){Y.removeEventListener("load",K,!1),Y.removeEventListener("error",X,!1)}if(Y.addEventListener("load",K,!1),Y.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Y.crossOrigin=this.crossOrigin}return M6.add(`image:${J}`,Y),Z.manager.itemStart(J),Y.src=J,Y}}class D9 extends u6{constructor(J){super(J)}load(J,Q,$,W){let Z=new V8,H=new i$(this.manager);return H.setCrossOrigin(this.crossOrigin),H.setPath(this.path),H.load(J,function(Y){if(Z.image=Y,Z.needsUpdate=!0,Q!==void 0)Q(Z)},$,W),Z}}class L9 extends $8{constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new I0(J),this.intensity=Q}dispose(){}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);if(Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,this.groundColor!==void 0)Q.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Q.object.distance=this.distance;if(this.angle!==void 0)Q.object.angle=this.angle;if(this.decay!==void 0)Q.object.decay=this.decay;if(this.penumbra!==void 0)Q.object.penumbra=this.penumbra;if(this.shadow!==void 0)Q.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Q.object.target=this.target.uuid;return Q}}class SJ extends L9{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new I0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}}var AQ=new p0,GZ=new A,EZ=new A;class jJ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new O0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new p0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new H1,this._frameExtents=new O0(1,1),this._viewportCount=1,this._viewports=[new t0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera,$=this.matrix;if(GZ.setFromMatrixPosition(J.matrixWorld),Q.position.copy(GZ),EZ.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(EZ),Q.updateMatrixWorld(),AQ.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(AQ,Q.coordinateSystem,Q.reversedDepth),Q.reversedDepth)$.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else $.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);$.multiply(AQ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class DH extends jJ{constructor(){super(new C8(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=D7*2*J.angle*this.focus,W=this.mapSize.width/this.mapSize.height*this.aspect,Z=J.distance||Q.far;if($!==Q.fov||W!==Q.aspect||Z!==Q.far)Q.fov=$,Q.aspect=W,Q.far=Z,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class vJ extends L9{constructor(J,Q,$=0,W=Math.PI/3,Z=0,H=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy($8.DEFAULT_UP),this.updateMatrix(),this.target=new $8,this.distance=$,this.angle=W,this.penumbra=Z,this.decay=H,this.map=null,this.shadow=new DH}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var qZ=new p0,d9=new A,SQ=new A;class LH extends jJ{constructor(){super(new C8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new O0(4,2),this._viewportCount=6,this._viewports=[new t0(2,1,1,1),new t0(0,1,1,1),new t0(3,1,1,1),new t0(1,1,1,1),new t0(3,0,1,1),new t0(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(J,Q=0){let $=this.camera,W=this.matrix,Z=J.distance||$.far;if(Z!==$.far)$.far=Z,$.updateProjectionMatrix();d9.setFromMatrixPosition(J.matrixWorld),$.position.copy(d9),SQ.copy($.position),SQ.add(this._cubeDirections[Q]),$.up.copy(this._cubeUps[Q]),$.lookAt(SQ),$.updateMatrixWorld(),W.makeTranslation(-d9.x,-d9.y,-d9.z),qZ.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qZ,$.coordinateSystem,$.reversedDepth)}}class V9 extends L9{constructor(J,Q,$=0,W=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=W,this.shadow=new LH}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class U7 extends kJ{constructor(J=-1,Q=1,$=1,W=-1,Z=0.1,H=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=Z,this.far=H,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,Z,H){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,Z=$-J,H=$+J,Y=W+Q,K=W-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,H=Z+X*this.view.width,Y-=U*this.view.offsetY,K=Y-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,H,Y,K,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class VH extends jJ{constructor(){super(new U7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class P7 extends L9{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($8.DEFAULT_UP),this.updateMatrix(),this.target=new $8,this.shadow=new VH}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class G7{static extractUrlBase(J){let Q=J.lastIndexOf("/");if(Q===-1)return"./";return J.slice(0,Q+1)}static resolveURL(J,Q){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test(Q)&&/^\//.test(J))Q=Q.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return Q+J}}var jQ=new WeakMap;class yJ extends u6{constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(J){return this.options=J,this}load(J,Q,$,W){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let Z=this,H=M6.get(`image-bitmap:${J}`);if(H!==void 0){if(Z.manager.itemStart(J),H.then){H.then((X)=>{if(jQ.has(H)===!0){if(W)W(jQ.get(H));Z.manager.itemError(J),Z.manager.itemEnd(J)}else{if(Q)Q(X);return Z.manager.itemEnd(J),X}});return}return setTimeout(function(){if(Q)Q(H);Z.manager.itemEnd(J)},0),H}let Y={};Y.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",Y.headers=this.requestHeader,Y.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let K=fetch(J,Y).then(function(X){return X.blob()}).then(function(X){return createImageBitmap(X,Object.assign(Z.options,{colorSpaceConversion:"none"}))}).then(function(X){if(M6.add(`image-bitmap:${J}`,X),Q)Q(X);return Z.manager.itemEnd(J),X}).catch(function(X){if(W)W(X);jQ.set(K,X),M6.remove(`image-bitmap:${J}`),Z.manager.itemError(J),Z.manager.itemEnd(J)});M6.add(`image-bitmap:${J}`,K),Z.manager.itemStart(J)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class a$ extends C8{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J}}var r$="\\[\\]\\.:\\/",EK=new RegExp("["+r$+"]","g"),t$="[^"+r$+"]",qK="[^"+r$.replace("\\.","")+"]",NK=/((?:WC+[\/:])*)/.source.replace("WC",t$),OK=/(WCOD+)?/.source.replace("WCOD",qK),FK=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",t$),RK=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",t$),MK=new RegExp("^"+NK+OK+FK+RK+"$"),kK=["material","materials","bones","map"];class BH{constructor(J,Q,$){let W=$||e0.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,Z=$.length;W!==Z;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class e0{constructor(J,Q,$){this.path=Q,this.parsedPath=$||e0.parseTrackName(Q),this.node=e0.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new e0(J,Q,$);else return new e0.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(EK,"")}static parseTrackName(J){let Q=MK.exec(J);if(Q===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let Z=$.nodeName.substring(W+1);if(kK.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let H=0;H<Z.length;H++){let Y=Z[H];if(Y.name===Q||Y.uuid===Q)return Y;let K=$(Y.children);if(K)return K}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,Z=Q.propertyIndex;if(!J)J=e0.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let H=J[W];if(H===void 0){let X=Q.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+X+"."+W+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let K=this.BindingType.Direct;if(Z!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}K=this.BindingType.ArrayElement,this.resolvedProperty=H,this.propertyIndex=Z}else if(H.fromArray!==void 0&&H.toArray!==void 0)K=this.BindingType.HasFromToArray,this.resolvedProperty=H;else if(Array.isArray(H))K=this.BindingType.EntireArray,this.resolvedProperty=H;else this.propertyName=W;this.getValue=this.GetterByBindingType[K],this.setValue=this.SetterByBindingTypeAndVersioning[K][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}e0.Composite=BH;e0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};e0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};e0.prototype.GetterByBindingType=[e0.prototype._getValue_direct,e0.prototype._getValue_array,e0.prototype._getValue_arrayElement,e0.prototype._getValue_toArray];e0.prototype.SetterByBindingTypeAndVersioning=[[e0.prototype._setValue_direct,e0.prototype._setValue_direct_setNeedsUpdate,e0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[e0.prototype._setValue_array,e0.prototype._setValue_array_setNeedsUpdate,e0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[e0.prototype._setValue_arrayElement,e0.prototype._setValue_arrayElement_setNeedsUpdate,e0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[e0.prototype._setValue_fromArray,e0.prototype._setValue_fromArray_setNeedsUpdate,e0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uq=new Float32Array(1);function e$(J,Q,$,W){let Z=DK(W);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function DK(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function nH(){let J=null,Q=!1,$=null,W=null;function Z(H,Y){$(H,Y),W=J.requestAnimationFrame(Z)}return{start:function(){if(Q===!0)return;if($===null)return;W=J.requestAnimationFrame(Z),Q=!0},stop:function(){J.cancelAnimationFrame(W),Q=!1},setAnimationLoop:function(H){$=H},setContext:function(H){J=H}}}function LK(J){let Q=new WeakMap;function $(K,X){let{array:U,usage:G}=K,E=U.byteLength,q=J.createBuffer();J.bindBuffer(X,q),J.bufferData(X,U,G),K.onUploadCallback();let F;if(U instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)F=J.HALF_FLOAT;else if(U instanceof Uint16Array)if(K.isFloat16BufferAttribute)F=J.HALF_FLOAT;else F=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)F=J.SHORT;else if(U instanceof Uint32Array)F=J.UNSIGNED_INT;else if(U instanceof Int32Array)F=J.INT;else if(U instanceof Int8Array)F=J.BYTE;else if(U instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:q,type:F,bytesPerElement:U.BYTES_PER_ELEMENT,version:K.version,size:E}}function W(K,X,U){let{array:G,updateRanges:E}=X;if(J.bindBuffer(U,K),E.length===0)J.bufferSubData(U,0,G);else{E.sort((F,M)=>F.start-M.start);let q=0;for(let F=1;F<E.length;F++){let M=E[q],k=E[F];if(k.start<=M.start+M.count+1)M.count=Math.max(M.count,k.start+k.count-M.start);else++q,E[q]=k}E.length=q+1;for(let F=0,M=E.length;F<M;F++){let k=E[F];J.bufferSubData(U,k.start*G.BYTES_PER_ELEMENT,G,k.start,k.count)}X.clearUpdateRanges()}X.onUploadCallback()}function Z(K){if(K.isInterleavedBufferAttribute)K=K.data;return Q.get(K)}function H(K){if(K.isInterleavedBufferAttribute)K=K.data;let X=Q.get(K);if(X)J.deleteBuffer(X.buffer),Q.delete(K)}function Y(K,X){if(K.isInterleavedBufferAttribute)K=K.data;if(K.isGLBufferAttribute){let G=Q.get(K);if(!G||G.version<K.version)Q.set(K,{buffer:K.buffer,type:K.type,bytesPerElement:K.elementSize,version:K.version});return}let U=Q.get(K);if(U===void 0)Q.set(K,$(K,X));else if(U.version<K.version){if(U.size!==K.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(U.buffer,K,X),U.version=K.version}}return{get:Z,remove:H,update:Y}}var VK=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,BK=`#ifdef USE_ALPHAHASH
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
#endif`,zK=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CK=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_K=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wK=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,IK=`#ifdef USE_AOMAP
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
#endif`,PK=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TK=`#ifdef USE_BATCHING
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
#endif`,AK=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,SK=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jK=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vK=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yK=`#ifdef USE_IRIDESCENCE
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
#endif`,fK=`#ifdef USE_BUMPMAP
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
#endif`,hK=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bK=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xK=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gK=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pK=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lK=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dK=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mK=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uK=`#define PI 3.141592653589793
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
} // validated`,cK=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nK=`vec3 transformedNormal = objectNormal;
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
#endif`,sK=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oK=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iK=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aK=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rK="gl_FragColor = linearToOutputTexel( gl_FragColor );",tK=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eK=`#ifdef USE_ENVMAP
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
#endif`,JX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,QX=`#ifdef USE_ENVMAP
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
#endif`,$X=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WX=`#ifdef USE_ENVMAP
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
#endif`,ZX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,HX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,KX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XX=`#ifdef USE_GRADIENTMAP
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
}`,UX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,EX=`varying vec3 vViewPosition;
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
#endif`,NX=`#ifdef USE_ENVMAP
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
#endif`,OX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,FX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,RX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kX=`PhysicalMaterial material;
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
#endif`,DX=`struct PhysicalMaterial {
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
}`,LX=`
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
#endif`,VX=`#if defined( RE_IndirectDiffuse )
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
#endif`,BX=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,CX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_X=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,IX=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PX=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TX=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AX=`#if defined( USE_POINTS_UV )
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
#endif`,SX=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jX=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yX=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fX=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hX=`#ifdef USE_MORPHTARGETS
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
#endif`,bX=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xX=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gX=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dX=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,cX=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nX=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sX=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oX=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iX=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tX=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,QU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$U=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,HU=`float getShadowMask() {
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
}`,YU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,KU=`#ifdef USE_SKINNING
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
#endif`,XU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,UU=`#ifdef USE_SKINNING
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
#endif`,GU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,EU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,OU=`#ifdef USE_TRANSMISSION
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
#endif`,FU=`#ifdef USE_TRANSMISSION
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
#endif`,RU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,LU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VU=`uniform sampler2D t2D;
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
}`,BU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zU=`#ifdef ENVMAP_TYPE_CUBE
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
}`,CU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_U=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wU=`#include <common>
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
}`,IU=`#if DEPTH_PACKING == 3200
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
}`,PU=`#define DISTANCE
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
}`,TU=`#define DISTANCE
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
}`,AU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jU=`uniform float scale;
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
}`,vU=`uniform vec3 diffuse;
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
}`,yU=`#include <common>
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
}`,fU=`uniform vec3 diffuse;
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
}`,hU=`#define LAMBERT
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
}`,bU=`#define LAMBERT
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
}`,xU=`#define MATCAP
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
}`,gU=`#define MATCAP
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
}`,pU=`#define NORMAL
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
}`,lU=`#define NORMAL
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
}`,dU=`#define PHONG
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
}`,mU=`#define PHONG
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
}`,uU=`#define STANDARD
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
}`,cU=`#define STANDARD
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
}`,nU=`#define TOON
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
}`,sU=`#define TOON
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
}`,oU=`uniform float size;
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
}`,iU=`uniform vec3 diffuse;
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
}`,aU=`#include <common>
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
}`,rU=`uniform vec3 color;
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
}`,tU=`uniform float rotation;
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
}`,eU=`uniform vec3 diffuse;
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
}`,m0={alphahash_fragment:VK,alphahash_pars_fragment:BK,alphamap_fragment:zK,alphamap_pars_fragment:CK,alphatest_fragment:_K,alphatest_pars_fragment:wK,aomap_fragment:IK,aomap_pars_fragment:PK,batching_pars_vertex:TK,batching_vertex:AK,begin_vertex:SK,beginnormal_vertex:jK,bsdfs:vK,iridescence_fragment:yK,bumpmap_pars_fragment:fK,clipping_planes_fragment:hK,clipping_planes_pars_fragment:bK,clipping_planes_pars_vertex:xK,clipping_planes_vertex:gK,color_fragment:pK,color_pars_fragment:lK,color_pars_vertex:dK,color_vertex:mK,common:uK,cube_uv_reflection_fragment:cK,defaultnormal_vertex:nK,displacementmap_pars_vertex:sK,displacementmap_vertex:oK,emissivemap_fragment:iK,emissivemap_pars_fragment:aK,colorspace_fragment:rK,colorspace_pars_fragment:tK,envmap_fragment:eK,envmap_common_pars_fragment:JX,envmap_pars_fragment:QX,envmap_pars_vertex:$X,envmap_physical_pars_fragment:NX,envmap_vertex:WX,fog_vertex:ZX,fog_pars_vertex:HX,fog_fragment:YX,fog_pars_fragment:KX,gradientmap_pars_fragment:XX,lightmap_pars_fragment:UX,lights_lambert_fragment:GX,lights_lambert_pars_fragment:EX,lights_pars_begin:qX,lights_toon_fragment:OX,lights_toon_pars_fragment:FX,lights_phong_fragment:RX,lights_phong_pars_fragment:MX,lights_physical_fragment:kX,lights_physical_pars_fragment:DX,lights_fragment_begin:LX,lights_fragment_maps:VX,lights_fragment_end:BX,logdepthbuf_fragment:zX,logdepthbuf_pars_fragment:CX,logdepthbuf_pars_vertex:_X,logdepthbuf_vertex:wX,map_fragment:IX,map_pars_fragment:PX,map_particle_fragment:TX,map_particle_pars_fragment:AX,metalnessmap_fragment:SX,metalnessmap_pars_fragment:jX,morphinstance_vertex:vX,morphcolor_vertex:yX,morphnormal_vertex:fX,morphtarget_pars_vertex:hX,morphtarget_vertex:bX,normal_fragment_begin:xX,normal_fragment_maps:gX,normal_pars_fragment:pX,normal_pars_vertex:lX,normal_vertex:dX,normalmap_pars_fragment:mX,clearcoat_normal_fragment_begin:uX,clearcoat_normal_fragment_maps:cX,clearcoat_pars_fragment:nX,iridescence_pars_fragment:sX,opaque_fragment:oX,packing:iX,premultiplied_alpha_fragment:aX,project_vertex:rX,dithering_fragment:tX,dithering_pars_fragment:eX,roughnessmap_fragment:JU,roughnessmap_pars_fragment:QU,shadowmap_pars_fragment:$U,shadowmap_pars_vertex:WU,shadowmap_vertex:ZU,shadowmask_pars_fragment:HU,skinbase_vertex:YU,skinning_pars_vertex:KU,skinning_vertex:XU,skinnormal_vertex:UU,specularmap_fragment:GU,specularmap_pars_fragment:EU,tonemapping_fragment:qU,tonemapping_pars_fragment:NU,transmission_fragment:OU,transmission_pars_fragment:FU,uv_pars_fragment:RU,uv_pars_vertex:MU,uv_vertex:kU,worldpos_vertex:DU,background_vert:LU,background_frag:VU,backgroundCube_vert:BU,backgroundCube_frag:zU,cube_vert:CU,cube_frag:_U,depth_vert:wU,depth_frag:IU,distanceRGBA_vert:PU,distanceRGBA_frag:TU,equirect_vert:AU,equirect_frag:SU,linedashed_vert:jU,linedashed_frag:vU,meshbasic_vert:yU,meshbasic_frag:fU,meshlambert_vert:hU,meshlambert_frag:bU,meshmatcap_vert:xU,meshmatcap_frag:gU,meshnormal_vert:pU,meshnormal_frag:lU,meshphong_vert:dU,meshphong_frag:mU,meshphysical_vert:uU,meshphysical_frag:cU,meshtoon_vert:nU,meshtoon_frag:sU,points_vert:oU,points_frag:iU,shadow_vert:aU,shadow_frag:rU,sprite_vert:tU,sprite_frag:eU},G0={common:{diffuse:{value:new I0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new l0}},envmap:{envMap:{value:null},envMapRotation:{value:new l0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new l0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new l0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new l0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new l0},normalScale:{value:new O0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new l0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new l0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new l0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new l0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new I0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new I0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0},uvTransform:{value:new l0}},sprite:{diffuse:{value:new I0(16777215)},opacity:{value:1},center:{value:new O0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}}},z6={basic:{uniforms:S8([G0.common,G0.specularmap,G0.envmap,G0.aomap,G0.lightmap,G0.fog]),vertexShader:m0.meshbasic_vert,fragmentShader:m0.meshbasic_frag},lambert:{uniforms:S8([G0.common,G0.specularmap,G0.envmap,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.fog,G0.lights,{emissive:{value:new I0(0)}}]),vertexShader:m0.meshlambert_vert,fragmentShader:m0.meshlambert_frag},phong:{uniforms:S8([G0.common,G0.specularmap,G0.envmap,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.fog,G0.lights,{emissive:{value:new I0(0)},specular:{value:new I0(1118481)},shininess:{value:30}}]),vertexShader:m0.meshphong_vert,fragmentShader:m0.meshphong_frag},standard:{uniforms:S8([G0.common,G0.envmap,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.roughnessmap,G0.metalnessmap,G0.fog,G0.lights,{emissive:{value:new I0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:m0.meshphysical_vert,fragmentShader:m0.meshphysical_frag},toon:{uniforms:S8([G0.common,G0.aomap,G0.lightmap,G0.emissivemap,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.gradientmap,G0.fog,G0.lights,{emissive:{value:new I0(0)}}]),vertexShader:m0.meshtoon_vert,fragmentShader:m0.meshtoon_frag},matcap:{uniforms:S8([G0.common,G0.bumpmap,G0.normalmap,G0.displacementmap,G0.fog,{matcap:{value:null}}]),vertexShader:m0.meshmatcap_vert,fragmentShader:m0.meshmatcap_frag},points:{uniforms:S8([G0.points,G0.fog]),vertexShader:m0.points_vert,fragmentShader:m0.points_frag},dashed:{uniforms:S8([G0.common,G0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:m0.linedashed_vert,fragmentShader:m0.linedashed_frag},depth:{uniforms:S8([G0.common,G0.displacementmap]),vertexShader:m0.depth_vert,fragmentShader:m0.depth_frag},normal:{uniforms:S8([G0.common,G0.bumpmap,G0.normalmap,G0.displacementmap,{opacity:{value:1}}]),vertexShader:m0.meshnormal_vert,fragmentShader:m0.meshnormal_frag},sprite:{uniforms:S8([G0.sprite,G0.fog]),vertexShader:m0.sprite_vert,fragmentShader:m0.sprite_frag},background:{uniforms:{uvTransform:{value:new l0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:m0.background_vert,fragmentShader:m0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new l0}},vertexShader:m0.backgroundCube_vert,fragmentShader:m0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:m0.cube_vert,fragmentShader:m0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:m0.equirect_vert,fragmentShader:m0.equirect_frag},distanceRGBA:{uniforms:S8([G0.common,G0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:m0.distanceRGBA_vert,fragmentShader:m0.distanceRGBA_frag},shadow:{uniforms:S8([G0.lights,G0.fog,{color:{value:new I0(0)},opacity:{value:1}}]),vertexShader:m0.shadow_vert,fragmentShader:m0.shadow_frag}};z6.physical={uniforms:S8([z6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new l0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new l0},clearcoatNormalScale:{value:new O0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new l0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new l0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new l0},sheen:{value:0},sheenColor:{value:new I0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new l0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new l0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new l0},transmissionSamplerSize:{value:new O0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new l0},attenuationDistance:{value:0},attenuationColor:{value:new I0(0)},specularColor:{value:new I0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new l0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new l0},anisotropyVector:{value:new O0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new l0}}]),vertexShader:m0.meshphysical_vert,fragmentShader:m0.meshphysical_frag};var fJ={r:0,b:0,g:0},T7=new X6,JG=new p0;function QG(J,Q,$,W,Z,H,Y){let K=new I0(0),X=H===!0?0:1,U,G,E=null,q=0,F=null;function M(R){let V=R.isScene===!0?R.background:null;if(V&&V.isTexture)V=(R.backgroundBlurriness>0?$:Q).get(V);return V}function k(R){let V=!1,P=M(R);if(P===null)N(K,X);else if(P&&P.isColor)N(P,1),V=!0;let _=J.xr.getEnvironmentBlendMode();if(_==="additive")W.buffers.color.setClear(0,0,0,1,Y);else if(_==="alpha-blend")W.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||V)W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function O(R,V){let P=M(V);if(P&&(P.isCubeTexture||P.mapping===i9)){if(G===void 0)G=new N8(new Z7(1,1,1),new l8({name:"BackgroundCubeMaterial",uniforms:_7(z6.backgroundCube.uniforms),vertexShader:z6.backgroundCube.vertexShader,fragmentShader:z6.backgroundCube.fragmentShader,side:b8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(_,I,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(G);if(T7.copy(V.backgroundRotation),T7.x*=-1,T7.y*=-1,T7.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1)T7.y*=-1,T7.z*=-1;if(G.material.uniforms.envMap.value=P,G.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,G.material.uniforms.backgroundBlurriness.value=V.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(JG.makeRotationFromEuler(T7)),G.material.toneMapped=a0.getTransfer(P.colorSpace)!==U8,E!==P||q!==P.version||F!==J.toneMapping)G.material.needsUpdate=!0,E=P,q=P.version,F=J.toneMapping;G.layers.enableAll(),R.unshift(G,G.geometry,G.material,0,0,null)}else if(P&&P.isTexture){if(U===void 0)U=new N8(new d6(2,2),new l8({name:"BackgroundMaterial",uniforms:_7(z6.background.uniforms),vertexShader:z6.background.vertexShader,fragmentShader:z6.background.fragmentShader,side:J7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(U);if(U.material.uniforms.t2D.value=P,U.material.uniforms.backgroundIntensity.value=V.backgroundIntensity,U.material.toneMapped=a0.getTransfer(P.colorSpace)!==U8,P.matrixAutoUpdate===!0)P.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(P.matrix),E!==P||q!==P.version||F!==J.toneMapping)U.material.needsUpdate=!0,E=P,q=P.version,F=J.toneMapping;U.layers.enableAll(),R.unshift(U,U.geometry,U.material,0,0,null)}}function N(R,V){R.getRGB(fJ,S$(J)),W.buffers.color.setClear(fJ.r,fJ.g,fJ.b,V,Y)}function z(){if(G!==void 0)G.geometry.dispose(),G.material.dispose(),G=void 0;if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0}return{getClearColor:function(){return K},setClearColor:function(R,V=1){K.set(R),X=V,N(K,X)},getClearAlpha:function(){return X},setClearAlpha:function(R){X=R,N(K,X)},render:k,addToRenderList:O,dispose:z}}function $G(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},Z=q(null),H=Z,Y=!1;function K(C,j,n,o,v){let y=!1,g=E(o,n,j);if(H!==g)H=g,U(H.object);if(y=F(C,o,n,v),y)M(C,o,n,v);if(v!==null)Q.update(v,J.ELEMENT_ARRAY_BUFFER);if(y||Y){if(Y=!1,V(C,j,n,o),v!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(v).buffer)}}function X(){return J.createVertexArray()}function U(C){return J.bindVertexArray(C)}function G(C){return J.deleteVertexArray(C)}function E(C,j,n){let o=n.wireframe===!0,v=W[C.id];if(v===void 0)v={},W[C.id]=v;let y=v[j.id];if(y===void 0)y={},v[j.id]=y;let g=y[o];if(g===void 0)g=q(X()),y[o]=g;return g}function q(C){let j=[],n=[],o=[];for(let v=0;v<$;v++)j[v]=0,n[v]=0,o[v]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:n,attributeDivisors:o,object:C,attributes:{},index:null}}function F(C,j,n,o){let v=H.attributes,y=j.attributes,g=0,l=n.getAttributes();for(let p in l)if(l[p].location>=0){let $0=v[p],q0=y[p];if(q0===void 0){if(p==="instanceMatrix"&&C.instanceMatrix)q0=C.instanceMatrix;if(p==="instanceColor"&&C.instanceColor)q0=C.instanceColor}if($0===void 0)return!0;if($0.attribute!==q0)return!0;if(q0&&$0.data!==q0.data)return!0;g++}if(H.attributesNum!==g)return!0;if(H.index!==o)return!0;return!1}function M(C,j,n,o){let v={},y=j.attributes,g=0,l=n.getAttributes();for(let p in l)if(l[p].location>=0){let $0=y[p];if($0===void 0){if(p==="instanceMatrix"&&C.instanceMatrix)$0=C.instanceMatrix;if(p==="instanceColor"&&C.instanceColor)$0=C.instanceColor}let q0={};if(q0.attribute=$0,$0&&$0.data)q0.data=$0.data;v[p]=q0,g++}H.attributes=v,H.attributesNum=g,H.index=o}function k(){let C=H.newAttributes;for(let j=0,n=C.length;j<n;j++)C[j]=0}function O(C){N(C,0)}function N(C,j){let{newAttributes:n,enabledAttributes:o,attributeDivisors:v}=H;if(n[C]=1,o[C]===0)J.enableVertexAttribArray(C),o[C]=1;if(v[C]!==j)J.vertexAttribDivisor(C,j),v[C]=j}function z(){let{newAttributes:C,enabledAttributes:j}=H;for(let n=0,o=j.length;n<o;n++)if(j[n]!==C[n])J.disableVertexAttribArray(n),j[n]=0}function R(C,j,n,o,v,y,g){if(g===!0)J.vertexAttribIPointer(C,j,n,v,y);else J.vertexAttribPointer(C,j,n,o,v,y)}function V(C,j,n,o){k();let v=o.attributes,y=n.getAttributes(),g=j.defaultAttributeValues;for(let l in y){let p=y[l];if(p.location>=0){let r=v[l];if(r===void 0){if(l==="instanceMatrix"&&C.instanceMatrix)r=C.instanceMatrix;if(l==="instanceColor"&&C.instanceColor)r=C.instanceColor}if(r!==void 0){let{normalized:$0,itemSize:q0}=r,b0=Q.get(r);if(b0===void 0)continue;let{buffer:s0,type:d0,bytesPerElement:s}=b0,Z0=d0===J.INT||d0===J.UNSIGNED_INT||r.gpuType===xQ;if(r.isInterleavedBufferAttribute){let Y0=r.data,B0=Y0.stride,S0=r.offset;if(Y0.isInstancedInterleavedBuffer){for(let w0=0;w0<p.locationSize;w0++)N(p.location+w0,Y0.meshPerAttribute);if(C.isInstancedMesh!==!0&&o._maxInstanceCount===void 0)o._maxInstanceCount=Y0.meshPerAttribute*Y0.count}else for(let w0=0;w0<p.locationSize;w0++)O(p.location+w0);J.bindBuffer(J.ARRAY_BUFFER,s0);for(let w0=0;w0<p.locationSize;w0++)R(p.location+w0,q0/p.locationSize,d0,$0,B0*s,(S0+q0/p.locationSize*w0)*s,Z0)}else{if(r.isInstancedBufferAttribute){for(let Y0=0;Y0<p.locationSize;Y0++)N(p.location+Y0,r.meshPerAttribute);if(C.isInstancedMesh!==!0&&o._maxInstanceCount===void 0)o._maxInstanceCount=r.meshPerAttribute*r.count}else for(let Y0=0;Y0<p.locationSize;Y0++)O(p.location+Y0);J.bindBuffer(J.ARRAY_BUFFER,s0);for(let Y0=0;Y0<p.locationSize;Y0++)R(p.location+Y0,q0/p.locationSize,d0,$0,q0*s,q0/p.locationSize*Y0*s,Z0)}}else if(g!==void 0){let $0=g[l];if($0!==void 0)switch($0.length){case 2:J.vertexAttrib2fv(p.location,$0);break;case 3:J.vertexAttrib3fv(p.location,$0);break;case 4:J.vertexAttrib4fv(p.location,$0);break;default:J.vertexAttrib1fv(p.location,$0)}}}}z()}function P(){b();for(let C in W){let j=W[C];for(let n in j){let o=j[n];for(let v in o)G(o[v].object),delete o[v];delete j[n]}delete W[C]}}function _(C){if(W[C.id]===void 0)return;let j=W[C.id];for(let n in j){let o=j[n];for(let v in o)G(o[v].object),delete o[v];delete j[n]}delete W[C.id]}function I(C){for(let j in W){let n=W[j];if(n[C.id]===void 0)continue;let o=n[C.id];for(let v in o)G(o[v].object),delete o[v];delete n[C.id]}}function b(){if(L(),Y=!0,H===Z)return;H=Z,U(H.object)}function L(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:K,reset:b,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:_,releaseStatesOfProgram:I,initAttributes:k,enableAttribute:O,disableUnusedAttributes:z}}function WG(J,Q,$){let W;function Z(U){W=U}function H(U,G){J.drawArrays(W,U,G),$.update(G,W,1)}function Y(U,G,E){if(E===0)return;J.drawArraysInstanced(W,U,G,E),$.update(G,W,E)}function K(U,G,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,U,0,G,0,E);let F=0;for(let M=0;M<E;M++)F+=G[M];$.update(F,W,1)}function X(U,G,E,q){if(E===0)return;let F=Q.get("WEBGL_multi_draw");if(F===null)for(let M=0;M<U.length;M++)Y(U[M],G[M],q[M]);else{F.multiDrawArraysInstancedWEBGL(W,U,0,G,0,q,0,E);let M=0;for(let k=0;k<E;k++)M+=G[k]*q[k];$.update(M,W,1)}}this.setMode=Z,this.render=H,this.renderInstances=Y,this.renderMultiDraw=K,this.renderMultiDrawInstances=X}function ZG(J,Q,$,W){let Z;function H(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let I=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function Y(I){if(I!==V6&&W.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function K(I){let b=I===z7&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(I!==L6&&W.convert(I)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==$7&&!b)return!1;return!0}function X(I){if(I==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",G=X(U);if(G!==U)console.warn("THREE.WebGLRenderer:",U,"not supported, using",G,"instead."),U=G;let E=$.logarithmicDepthBuffer===!0,q=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),k=J.getParameter(J.MAX_TEXTURE_SIZE),O=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),N=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),R=J.getParameter(J.MAX_VARYING_VECTORS),V=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=M>0,_=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:H,getMaxPrecision:X,textureFormatReadable:Y,textureTypeReadable:K,precision:U,logarithmicDepthBuffer:E,reversedDepthBuffer:q,maxTextures:F,maxVertexTextures:M,maxTextureSize:k,maxCubemapSize:O,maxAttributes:N,maxVertexUniforms:z,maxVaryings:R,maxFragmentUniforms:V,vertexTextures:P,maxSamples:_}}function HG(J){let Q=this,$=null,W=0,Z=!1,H=!1,Y=new y6,K=new l0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(E,q){let F=E.length!==0||q||W!==0||Z;return Z=q,W=E.length,F},this.beginShadows=function(){H=!0,G(null)},this.endShadows=function(){H=!1},this.setGlobalState=function(E,q){$=G(E,q,0)},this.setState=function(E,q,F){let{clippingPlanes:M,clipIntersection:k,clipShadows:O}=E,N=J.get(E);if(!Z||M===null||M.length===0||H&&!O)if(H)G(null);else U();else{let z=H?0:W,R=z*4,V=N.clippingState||null;X.value=V,V=G(M,q,R,F);for(let P=0;P!==R;++P)V[P]=$[P];N.clippingState=V,this.numIntersection=k?this.numPlanes:0,this.numPlanes+=z}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function G(E,q,F,M){let k=E!==null?E.length:0,O=null;if(k!==0){if(O=X.value,M!==!0||O===null){let N=F+k*4,z=q.matrixWorldInverse;if(K.getNormalMatrix(z),O===null||O.length<N)O=new Float32Array(N);for(let R=0,V=F;R!==k;++R,V+=4)Y.copy(E[R]).applyMatrix4(z,K),Y.normal.toArray(O,V),O[V+3]=Y.constant}X.value=O,X.needsUpdate=!0}return Q.numPlanes=k,Q.numIntersection=0,O}}function YG(J){let Q=new WeakMap;function $(Y,K){if(K===U9)Y.mapping=X9;else if(K===ZJ)Y.mapping=V7;return Y}function W(Y){if(Y&&Y.isTexture){let K=Y.mapping;if(K===U9||K===ZJ)if(Q.has(Y)){let X=Q.get(Y).texture;return $(X,Y.mapping)}else{let X=Y.image;if(X&&X.height>0){let U=new v$(X.height);return U.fromEquirectangularTexture(J,Y),Q.set(Y,U),Y.addEventListener("dispose",Z),$(U.texture,Y.mapping)}else return null}}return Y}function Z(Y){let K=Y.target;K.removeEventListener("dispose",Z);let X=Q.get(K);if(X!==void 0)Q.delete(K),X.dispose()}function H(){Q=new WeakMap}return{get:W,dispose:H}}var z9=4,zH=[0.125,0.215,0.35,0.446,0.526,0.582],j7=20,JW=new U7,CH=new I0,QW=null,$W=0,WW=0,ZW=!1,S7=(1+Math.sqrt(5))/2,B9=1/S7,_H=[new A(-S7,B9,0),new A(S7,B9,0),new A(-B9,0,S7),new A(B9,0,S7),new A(0,S7,-B9),new A(0,S7,B9),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],KG=new A;class YW{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Q=0,$=0.1,W=100,Z={}){let{size:H=256,position:Y=KG}=Z;QW=this._renderer.getRenderTarget(),$W=this._renderer.getActiveCubeFace(),WW=this._renderer.getActiveMipmapLevel(),ZW=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(H);let K=this._allocateTargets();if(K.depthBuffer=!0,this._sceneToCubeUV(J,$,W,K,Y),Q>0)this._blur(K,0,0,Q);return this._applyPMREM(K),this._cleanup(K),K}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=PH(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=IH(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(QW,$W,WW),this._renderer.xr.enabled=ZW,J.scissorTest=!1,hJ(J,0,0,J.width,J.height)}_fromTexture(J,Q){if(J.mapping===X9||J.mapping===V7)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);QW=this._renderer.getRenderTarget(),$W=this._renderer.getActiveCubeFace(),WW=this._renderer.getActiveMipmapLevel(),ZW=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=Q||this._allocateTargets();return this._textureToCubeUV(J,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Q=4*this._cubeSize,$={magFilter:U6,minFilter:U6,generateMipmaps:!1,type:z7,format:V6,colorSpace:g8,depthBuffer:!1},W=wH(J,Q,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Q){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=wH(J,Q,$);let{_lodMax:Z}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=XG(Z)),this._blurMaterial=UG(Z,J,Q)}return W}_compileMaterial(J){let Q=new N8(this._lodPlanes[0],J);this._renderer.compile(Q,JW)}_sceneToCubeUV(J,Q,$,W,Z){let K=new C8(90,1,Q,$),X=[1,-1,1,1,1,1],U=[1,1,1,-1,-1,-1],G=this._renderer,E=G.autoClear,q=G.toneMapping;if(G.getClearColor(CH),G.toneMapping=x6,G.autoClear=!1,G.state.buffers.depth.getReversed())G.setRenderTarget(W),G.clearDepth(),G.setRenderTarget(null);let M=new p8({name:"PMREM.Background",side:b8,depthWrite:!1,depthTest:!1}),k=new N8(new Z7,M),O=!1,N=J.background;if(N){if(N.isColor)M.color.copy(N),J.background=null,O=!0}else M.color.copy(CH),O=!0;for(let z=0;z<6;z++){let R=z%3;if(R===0)K.up.set(0,X[z],0),K.position.set(Z.x,Z.y,Z.z),K.lookAt(Z.x+U[z],Z.y,Z.z);else if(R===1)K.up.set(0,0,X[z]),K.position.set(Z.x,Z.y,Z.z),K.lookAt(Z.x,Z.y+U[z],Z.z);else K.up.set(0,X[z],0),K.position.set(Z.x,Z.y,Z.z),K.lookAt(Z.x,Z.y,Z.z+U[z]);let V=this._cubeSize;if(hJ(W,R*V,z>2?V:0,V,V),G.setRenderTarget(W),O)G.render(k,K);G.render(J,K)}k.geometry.dispose(),k.material.dispose(),G.toneMapping=q,G.autoClear=E,J.background=N}_textureToCubeUV(J,Q){let $=this._renderer,W=J.mapping===X9||J.mapping===V7;if(W){if(this._cubemapMaterial===null)this._cubemapMaterial=PH();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=IH();let Z=W?this._cubemapMaterial:this._equirectMaterial,H=new N8(this._lodPlanes[0],Z),Y=Z.uniforms;Y.envMap.value=J;let K=this._cubeSize;hJ(Q,0,0,3*K,2*K),$.setRenderTarget(Q),$.render(H,JW)}_applyPMREM(J){let Q=this._renderer,$=Q.autoClear;Q.autoClear=!1;let W=this._lodPlanes.length;for(let Z=1;Z<W;Z++){let H=Math.sqrt(this._sigmas[Z]*this._sigmas[Z]-this._sigmas[Z-1]*this._sigmas[Z-1]),Y=_H[(W-Z-1)%_H.length];this._blur(J,Z-1,Z,H,Y)}Q.autoClear=$}_blur(J,Q,$,W,Z){let H=this._pingPongRenderTarget;this._halfBlur(J,H,Q,$,W,"latitudinal",Z),this._halfBlur(H,J,$,$,W,"longitudinal",Z)}_halfBlur(J,Q,$,W,Z,H,Y){let K=this._renderer,X=this._blurMaterial;if(H!=="latitudinal"&&H!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let U=3,G=new N8(this._lodPlanes[W],X),E=X.uniforms,q=this._sizeLods[$]-1,F=isFinite(Z)?Math.PI/(2*q):2*Math.PI/(2*j7-1),M=Z/F,k=isFinite(Z)?1+Math.floor(U*M):j7;if(k>j7)console.warn(`sigmaRadians, ${Z}, is too large and will clip, as it requested ${k} samples when the maximum is set to ${j7}`);let O=[],N=0;for(let _=0;_<j7;++_){let I=_/M,b=Math.exp(-I*I/2);if(O.push(b),_===0)N+=b;else if(_<k)N+=2*b}for(let _=0;_<O.length;_++)O[_]=O[_]/N;if(E.envMap.value=J.texture,E.samples.value=k,E.weights.value=O,E.latitudinal.value=H==="latitudinal",Y)E.poleAxis.value=Y;let{_lodMax:z}=this;E.dTheta.value=F,E.mipInt.value=z-$;let R=this._sizeLods[W],V=3*R*(W>z-z9?W-z+z9:0),P=4*(this._cubeSize-R);hJ(Q,V,P,3*R,2*R),K.setRenderTarget(Q),K.render(G,JW)}}function XG(J){let Q=[],$=[],W=[],Z=J,H=J-z9+1+zH.length;for(let Y=0;Y<H;Y++){let K=Math.pow(2,Z);$.push(K);let X=1/K;if(Y>J-z9)X=zH[Y-J+z9-1];else if(Y===0)X=0;W.push(X);let U=1/(K-2),G=-U,E=1+U,q=[G,G,E,G,E,E,G,G,E,E,G,E],F=6,M=6,k=3,O=2,N=1,z=new Float32Array(k*M*F),R=new Float32Array(O*M*F),V=new Float32Array(N*M*F);for(let _=0;_<F;_++){let I=_%3*2/3-1,b=_>2?0:-1,L=[I,b,0,I+0.6666666666666666,b,0,I+0.6666666666666666,b+1,0,I,b,0,I+0.6666666666666666,b+1,0,I,b+1,0];z.set(L,k*M*_),R.set(q,O*M*_);let C=[_,_,_,_,_,_];V.set(C,N*M*_)}let P=new k8;if(P.setAttribute("position",new M8(z,k)),P.setAttribute("uv",new M8(R,O)),P.setAttribute("faceIndex",new M8(V,N)),Q.push(P),Z>z9)Z--}return{lodPlanes:Q,sizeLods:$,sigmas:W}}function wH(J,Q,$){let W=new q6(J,Q,$);return W.texture.mapping=i9,W.texture.name="PMREM.cubeUv",W.scissorTest=!0,W}function hJ(J,Q,$,W,Z){J.viewport.set(Q,$,W,Z),J.scissor.set(Q,$,W,Z)}function UG(J,Q,$){let W=new Float32Array(j7),Z=new A(0,1,0);return new l8({name:"SphericalGaussianBlur",defines:{n:j7,CUBEUV_TEXEL_WIDTH:1/Q,CUBEUV_TEXEL_HEIGHT:1/$,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:W},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:Z}},vertexShader:XW(),fragmentShader:`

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
		`,blending:Q7,depthTest:!1,depthWrite:!1})}function IH(){return new l8({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:XW(),fragmentShader:`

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
		`,blending:Q7,depthTest:!1,depthWrite:!1})}function PH(){return new l8({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:XW(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Q7,depthTest:!1,depthWrite:!1})}function XW(){return`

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
	`}function GG(J){let Q=new WeakMap,$=null;function W(K){if(K&&K.isTexture){let X=K.mapping,U=X===U9||X===ZJ,G=X===X9||X===V7;if(U||G){let E=Q.get(K),q=E!==void 0?E.texture.pmremVersion:0;if(K.isRenderTargetTexture&&K.pmremVersion!==q){if($===null)$=new YW(J);return E=U?$.fromEquirectangular(K,E):$.fromCubemap(K,E),E.texture.pmremVersion=K.pmremVersion,Q.set(K,E),E.texture}else if(E!==void 0)return E.texture;else{let F=K.image;if(U&&F&&F.height>0||G&&F&&Z(F)){if($===null)$=new YW(J);return E=U?$.fromEquirectangular(K):$.fromCubemap(K),E.texture.pmremVersion=K.pmremVersion,Q.set(K,E),K.addEventListener("dispose",H),E.texture}else return null}}}return K}function Z(K){let X=0,U=6;for(let G=0;G<U;G++)if(K[G]!==void 0)X++;return X===U}function H(K){let X=K.target;X.removeEventListener("dispose",H);let U=Q.get(X);if(U!==void 0)Q.delete(X),U.dispose()}function Y(){if(Q=new WeakMap,$!==null)$.dispose(),$=null}return{get:W,dispose:Y}}function EG(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let Z;switch(W){case"WEBGL_depth_texture":Z=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":Z=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":Z=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":Z=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:Z=J.getExtension(W)}return Q[W]=Z,Z}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let Z=$(W);if(Z===null)Y9("THREE.WebGLRenderer: "+W+" extension not supported.");return Z}}}function qG(J,Q,$,W){let Z={},H=new WeakMap;function Y(E){let q=E.target;if(q.index!==null)Q.remove(q.index);for(let M in q.attributes)Q.remove(q.attributes[M]);q.removeEventListener("dispose",Y),delete Z[q.id];let F=H.get(q);if(F)Q.remove(F),H.delete(q);if(W.releaseStatesOfGeometry(q),q.isInstancedBufferGeometry===!0)delete q._maxInstanceCount;$.memory.geometries--}function K(E,q){if(Z[q.id]===!0)return q;return q.addEventListener("dispose",Y),Z[q.id]=!0,$.memory.geometries++,q}function X(E){let q=E.attributes;for(let F in q)Q.update(q[F],J.ARRAY_BUFFER)}function U(E){let q=[],F=E.index,M=E.attributes.position,k=0;if(F!==null){let z=F.array;k=F.version;for(let R=0,V=z.length;R<V;R+=3){let P=z[R+0],_=z[R+1],I=z[R+2];q.push(P,_,_,I,I,P)}}else if(M!==void 0){let z=M.array;k=M.version;for(let R=0,V=z.length/3-1;R<V;R+=3){let P=R+0,_=R+1,I=R+2;q.push(P,_,_,I,I,P)}}else return;let O=new((I$(q))?MJ:RJ)(q,1);O.version=k;let N=H.get(E);if(N)Q.remove(N);H.set(E,O)}function G(E){let q=H.get(E);if(q){let F=E.index;if(F!==null){if(q.version<F.version)U(E)}}else U(E);return H.get(E)}return{get:K,update:X,getWireframeAttribute:G}}function NG(J,Q,$){let W;function Z(q){W=q}let H,Y;function K(q){H=q.type,Y=q.bytesPerElement}function X(q,F){J.drawElements(W,F,H,q*Y),$.update(F,W,1)}function U(q,F,M){if(M===0)return;J.drawElementsInstanced(W,F,H,q*Y,M),$.update(F,W,M)}function G(q,F,M){if(M===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,F,0,H,q,0,M);let O=0;for(let N=0;N<M;N++)O+=F[N];$.update(O,W,1)}function E(q,F,M,k){if(M===0)return;let O=Q.get("WEBGL_multi_draw");if(O===null)for(let N=0;N<q.length;N++)U(q[N]/Y,F[N],k[N]);else{O.multiDrawElementsInstancedWEBGL(W,F,0,H,q,0,k,0,M);let N=0;for(let z=0;z<M;z++)N+=F[z]*k[z];$.update(N,W,1)}}this.setMode=Z,this.setIndex=K,this.render=X,this.renderInstances=U,this.renderMultiDraw=G,this.renderMultiDrawInstances=E}function OG(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(H,Y,K){switch($.calls++,Y){case J.TRIANGLES:$.triangles+=K*(H/3);break;case J.LINES:$.lines+=K*(H/2);break;case J.LINE_STRIP:$.lines+=K*(H-1);break;case J.LINE_LOOP:$.lines+=K*H;break;case J.POINTS:$.points+=K*H;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:W}}function FG(J,Q,$){let W=new WeakMap,Z=new t0;function H(Y,K,X){let U=Y.morphTargetInfluences,G=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,E=G!==void 0?G.length:0,q=W.get(K);if(q===void 0||q.count!==E){let L=function(){I.dispose(),W.delete(K),K.removeEventListener("dispose",L)};if(q!==void 0)q.texture.dispose();let F=K.morphAttributes.position!==void 0,M=K.morphAttributes.normal!==void 0,k=K.morphAttributes.color!==void 0,O=K.morphAttributes.position||[],N=K.morphAttributes.normal||[],z=K.morphAttributes.color||[],R=0;if(F===!0)R=1;if(M===!0)R=2;if(k===!0)R=3;let V=K.attributes.position.count*R,P=1;if(V>Q.maxTextureSize)P=Math.ceil(V/Q.maxTextureSize),V=Q.maxTextureSize;let _=new Float32Array(V*P*4*E),I=new OJ(_,V,P,E);I.type=$7,I.needsUpdate=!0;let b=R*4;for(let C=0;C<E;C++){let j=O[C],n=N[C],o=z[C],v=V*P*4*C;for(let y=0;y<j.count;y++){let g=y*b;if(F===!0)Z.fromBufferAttribute(j,y),_[v+g+0]=Z.x,_[v+g+1]=Z.y,_[v+g+2]=Z.z,_[v+g+3]=0;if(M===!0)Z.fromBufferAttribute(n,y),_[v+g+4]=Z.x,_[v+g+5]=Z.y,_[v+g+6]=Z.z,_[v+g+7]=0;if(k===!0)Z.fromBufferAttribute(o,y),_[v+g+8]=Z.x,_[v+g+9]=Z.y,_[v+g+10]=Z.z,_[v+g+11]=o.itemSize===4?Z.w:1}}q={count:E,texture:I,size:new O0(V,P)},W.set(K,q),K.addEventListener("dispose",L)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",Y.morphTexture,$);else{let F=0;for(let k=0;k<U.length;k++)F+=U[k];let M=K.morphTargetsRelative?1:1-F;X.getUniforms().setValue(J,"morphTargetBaseInfluence",M),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",q.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",q.size)}return{update:H}}function RG(J,Q,$,W){let Z=new WeakMap;function H(X){let U=W.render.frame,G=X.geometry,E=Q.get(X,G);if(Z.get(E)!==U)Q.update(E),Z.set(E,U);if(X.isInstancedMesh){if(X.hasEventListener("dispose",K)===!1)X.addEventListener("dispose",K);if(Z.get(X)!==U){if($.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)$.update(X.instanceColor,J.ARRAY_BUFFER);Z.set(X,U)}}if(X.isSkinnedMesh){let q=X.skeleton;if(Z.get(q)!==U)q.update(),Z.set(q,U)}return E}function Y(){Z=new WeakMap}function K(X){let U=X.target;if(U.removeEventListener("dispose",K),$.remove(U.instanceMatrix),U.instanceColor!==null)$.remove(U.instanceColor)}return{update:H,dispose:Y}}var sH=new V8,TH=new _J(1,1),oH=new OJ,iH=new A$,aH=new DJ,AH=[],SH=[],jH=new Float32Array(16),vH=new Float32Array(9),yH=new Float32Array(4);function C9(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let Z=Q*$,H=AH[Z];if(H===void 0)H=new Float32Array(Z),AH[Z]=H;if(Q!==0){W.toArray(H,0);for(let Y=1,K=0;Y!==Q;++Y)K+=$,J[Y].toArray(H,K)}return H}function _8(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function w8(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function xJ(J,Q){let $=SH[Q];if($===void 0)$=new Int32Array(Q),SH[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function MG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function kG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(_8($,Q))return;J.uniform2fv(this.addr,Q),w8($,Q)}}function DG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(_8($,Q))return;J.uniform3fv(this.addr,Q),w8($,Q)}}function LG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(_8($,Q))return;J.uniform4fv(this.addr,Q),w8($,Q)}}function VG(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(_8($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),w8($,Q)}else{if(_8($,W))return;yH.set(W),J.uniformMatrix2fv(this.addr,!1,yH),w8($,W)}}function BG(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(_8($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),w8($,Q)}else{if(_8($,W))return;vH.set(W),J.uniformMatrix3fv(this.addr,!1,vH),w8($,W)}}function zG(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(_8($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),w8($,Q)}else{if(_8($,W))return;jH.set(W),J.uniformMatrix4fv(this.addr,!1,jH),w8($,W)}}function CG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function _G(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(_8($,Q))return;J.uniform2iv(this.addr,Q),w8($,Q)}}function wG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(_8($,Q))return;J.uniform3iv(this.addr,Q),w8($,Q)}}function IG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(_8($,Q))return;J.uniform4iv(this.addr,Q),w8($,Q)}}function PG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function TG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(_8($,Q))return;J.uniform2uiv(this.addr,Q),w8($,Q)}}function AG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(_8($,Q))return;J.uniform3uiv(this.addr,Q),w8($,Q)}}function SG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(_8($,Q))return;J.uniform4uiv(this.addr,Q),w8($,Q)}}function jG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let H;if(this.type===J.SAMPLER_2D_SHADOW)TH.compareFunction=V$,H=TH;else H=sH;$.setTexture2D(Q||H,Z)}function vG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture3D(Q||iH,Z)}function yG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTextureCube(Q||aH,Z)}function fG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture2DArray(Q||oH,Z)}function hG(J){switch(J){case 5126:return MG;case 35664:return kG;case 35665:return DG;case 35666:return LG;case 35674:return VG;case 35675:return BG;case 35676:return zG;case 5124:case 35670:return CG;case 35667:case 35671:return _G;case 35668:case 35672:return wG;case 35669:case 35673:return IG;case 5125:return PG;case 36294:return TG;case 36295:return AG;case 36296:return SG;case 35678:case 36198:case 36298:case 36306:case 35682:return jG;case 35679:case 36299:case 36307:return vG;case 35680:case 36300:case 36308:case 36293:return yG;case 36289:case 36303:case 36311:case 36292:return fG}}function bG(J,Q){J.uniform1fv(this.addr,Q)}function xG(J,Q){let $=C9(Q,this.size,2);J.uniform2fv(this.addr,$)}function gG(J,Q){let $=C9(Q,this.size,3);J.uniform3fv(this.addr,$)}function pG(J,Q){let $=C9(Q,this.size,4);J.uniform4fv(this.addr,$)}function lG(J,Q){let $=C9(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function dG(J,Q){let $=C9(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function mG(J,Q){let $=C9(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function uG(J,Q){J.uniform1iv(this.addr,Q)}function cG(J,Q){J.uniform2iv(this.addr,Q)}function nG(J,Q){J.uniform3iv(this.addr,Q)}function sG(J,Q){J.uniform4iv(this.addr,Q)}function oG(J,Q){J.uniform1uiv(this.addr,Q)}function iG(J,Q){J.uniform2uiv(this.addr,Q)}function aG(J,Q){J.uniform3uiv(this.addr,Q)}function rG(J,Q){J.uniform4uiv(this.addr,Q)}function tG(J,Q,$){let W=this.cache,Z=Q.length,H=xJ($,Z);if(!_8(W,H))J.uniform1iv(this.addr,H),w8(W,H);for(let Y=0;Y!==Z;++Y)$.setTexture2D(Q[Y]||sH,H[Y])}function eG(J,Q,$){let W=this.cache,Z=Q.length,H=xJ($,Z);if(!_8(W,H))J.uniform1iv(this.addr,H),w8(W,H);for(let Y=0;Y!==Z;++Y)$.setTexture3D(Q[Y]||iH,H[Y])}function JE(J,Q,$){let W=this.cache,Z=Q.length,H=xJ($,Z);if(!_8(W,H))J.uniform1iv(this.addr,H),w8(W,H);for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||aH,H[Y])}function QE(J,Q,$){let W=this.cache,Z=Q.length,H=xJ($,Z);if(!_8(W,H))J.uniform1iv(this.addr,H),w8(W,H);for(let Y=0;Y!==Z;++Y)$.setTexture2DArray(Q[Y]||oH,H[Y])}function $E(J){switch(J){case 5126:return bG;case 35664:return xG;case 35665:return gG;case 35666:return pG;case 35674:return lG;case 35675:return dG;case 35676:return mG;case 5124:case 35670:return uG;case 35667:case 35671:return cG;case 35668:case 35672:return nG;case 35669:case 35673:return sG;case 5125:return oG;case 36294:return iG;case 36295:return aG;case 36296:return rG;case 35678:case 36198:case 36298:case 36306:case 35682:return tG;case 35679:case 36299:case 36307:return eG;case 35680:case 36300:case 36308:case 36293:return JE;case 36289:case 36303:case 36311:case 36292:return QE}}class rH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=hG(Q.type)}}class tH{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=$E(Q.type)}}class eH{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let Z=0,H=W.length;Z!==H;++Z){let Y=W[Z];Y.setValue(J,Q[Y.id],$)}}}var HW=/(\w+)(\])?(\[|\.)?/g;function fH(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function WE(J,Q,$){let W=J.name,Z=W.length;HW.lastIndex=0;while(!0){let H=HW.exec(W),Y=HW.lastIndex,K=H[1],X=H[2]==="]",U=H[3];if(X)K=K|0;if(U===void 0||U==="["&&Y+2===Z){fH($,U===void 0?new rH(K,J,Q):new tH(K,J,Q));break}else{let E=$.map[K];if(E===void 0)E=new eH(K),fH($,E);$=E}}}class E1{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let Z=J.getActiveUniform(Q,W),H=J.getUniformLocation(Q,Z.name);WE(Z,H,this)}}setValue(J,Q,$,W){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let Z=0,H=Q.length;Z!==H;++Z){let Y=Q[Z],K=$[Y.id];if(K.needsUpdate!==!1)Y.setValue(J,K.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,Z=J.length;W!==Z;++W){let H=J[W];if(H.id in Q)$.push(H)}return $}}function hH(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var ZE=37297,HE=0;function YE(J,Q){let $=J.split(`
`),W=[],Z=Math.max(Q-6,0),H=Math.min(Q+6,$.length);for(let Y=Z;Y<H;Y++){let K=Y+1;W.push(`${K===Q?">":" "} ${K}: ${$[Y]}`)}return W.join(`
`)}var bH=new l0;function KE(J){a0._getMatrix(bH,a0.workingColorSpace,J);let Q=`mat3( ${bH.elements.map(($)=>$.toFixed(4))} )`;switch(a0.getTransfer(J)){case L$:return[Q,"LinearTransferOETF"];case U8:return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function xH(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),H=(J.getShaderInfoLog(Q)||"").trim();if(W&&H==="")return"";let Y=/ERROR: 0:(\d+)/.exec(H);if(Y){let K=parseInt(Y[1]);return $.toUpperCase()+`

`+H+`

`+YE(J.getShaderSource(Q),K)}else return H}function XE(J,Q){let $=KE(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( value.rgb * ${$[0]}, value.a ) );`,"}"].join(`
`)}function UE(J,Q){let $;switch(Q){case pZ:$="Linear";break;case lZ:$="Reinhard";break;case dZ:$="Cineon";break;case mZ:$="ACESFilmic";break;case cZ:$="AgX";break;case nZ:$="Neutral";break;case uZ:$="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Q),$="Linear"}return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var bJ=new A;function GE(){a0.getLuminanceCoefficients(bJ);let J=bJ.x.toFixed(4),Q=bJ.y.toFixed(4),$=bJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function EE(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(G1).join(`
`)}function qE(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function NE(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<W;Z++){let H=J.getActiveAttrib(Q,Z),Y=H.name,K=1;if(H.type===J.FLOAT_MAT2)K=2;if(H.type===J.FLOAT_MAT3)K=3;if(H.type===J.FLOAT_MAT4)K=4;$[Y]={type:H.type,location:J.getAttribLocation(Q,Y),locationSize:K}}return $}function G1(J){return J!==""}function gH(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows)}function pH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var OE=/^[ \t]*#include +<([\w\d./]+)>/gm;function KW(J){return J.replace(OE,RE)}var FE=new Map;function RE(J,Q){let $=m0[Q];if($===void 0){let W=FE.get(Q);if(W!==void 0)$=m0[W],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Q,W);else throw Error("Can not resolve #include <"+Q+">")}return KW($)}var ME=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lH(J){return J.replace(ME,kE)}function kE(J,Q,$,W){let Z="";for(let H=parseInt(Q);H<parseInt($);H++)Z+=W.replace(/\[\s*i\s*\]/g,"[ "+H+" ]").replace(/UNROLLED_LOOP_INDEX/g,H);return Z}function dH(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}function DE(J){let Q="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===fQ)Q="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===RZ)Q="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===k6)Q="SHADOWMAP_TYPE_VSM";return Q}function LE(J){let Q="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case X9:case V7:Q="ENVMAP_TYPE_CUBE";break;case i9:Q="ENVMAP_TYPE_CUBE_UV";break}return Q}function VE(J){let Q="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case V7:Q="ENVMAP_MODE_REFRACTION";break}return Q}function BE(J){let Q="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case bZ:Q="ENVMAP_BLENDING_MULTIPLY";break;case xZ:Q="ENVMAP_BLENDING_MIX";break;case gZ:Q="ENVMAP_BLENDING_ADD";break}return Q}function zE(J){let Q=J.envMapCubeUVHeight;if(Q===null)return null;let $=Math.log2(Q)-2,W=1/Q;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:W,maxMip:$}}function CE(J,Q,$,W){let Z=J.getContext(),H=$.defines,Y=$.vertexShader,K=$.fragmentShader,X=DE($),U=LE($),G=VE($),E=BE($),q=zE($),F=EE($),M=qE(H),k=Z.createProgram(),O,N,z=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(O=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,M].filter(G1).join(`
`),O.length>0)O+=`
`;if(N=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,M].filter(G1).join(`
`),N.length>0)N+=`
`}else O=[dH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,M,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(G1).join(`
`),N=[dH($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,M,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+G:"",$.envMap?"#define "+E:"",q?"#define CUBEUV_TEXEL_WIDTH "+q.texelWidth:"",q?"#define CUBEUV_TEXEL_HEIGHT "+q.texelHeight:"",q?"#define CUBEUV_MAX_MIP "+q.maxMip+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor||$.batchingColor?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.numLightProbes>0?"#define USE_LIGHT_PROBES":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==x6?"#define TONE_MAPPING":"",$.toneMapping!==x6?m0.tonemapping_pars_fragment:"",$.toneMapping!==x6?UE("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",m0.colorspace_pars_fragment,XE("linearToOutputTexel",$.outputColorSpace),GE(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(G1).join(`
`);if(Y=KW(Y),Y=gH(Y,$),Y=pH(Y,$),K=KW(K),K=gH(K,$),K=pH(K,$),Y=lH(Y),K=lH(K),$.isRawShaderMaterial!==!0)z=`#version 300 es
`,O=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,N=["#define varying in",$.glslVersion===z$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===z$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+N;let R=z+O+Y,V=z+N+K,P=hH(Z,Z.VERTEX_SHADER,R),_=hH(Z,Z.FRAGMENT_SHADER,V);if(Z.attachShader(k,P),Z.attachShader(k,_),$.index0AttributeName!==void 0)Z.bindAttribLocation(k,0,$.index0AttributeName);else if($.morphTargets===!0)Z.bindAttribLocation(k,0,"position");Z.linkProgram(k);function I(j){if(J.debug.checkShaderErrors){let n=Z.getProgramInfoLog(k)||"",o=Z.getShaderInfoLog(P)||"",v=Z.getShaderInfoLog(_)||"",y=n.trim(),g=o.trim(),l=v.trim(),p=!0,r=!0;if(Z.getProgramParameter(k,Z.LINK_STATUS)===!1)if(p=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,k,P,_);else{let $0=xH(Z,P,"vertex"),q0=xH(Z,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(k,Z.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+y+`
`+$0+`
`+q0)}else if(y!=="")console.warn("THREE.WebGLProgram: Program Info Log:",y);else if(g===""||l==="")r=!1;if(r)j.diagnostics={runnable:p,programLog:y,vertexShader:{log:g,prefix:O},fragmentShader:{log:l,prefix:N}}}Z.deleteShader(P),Z.deleteShader(_),b=new E1(Z,k),L=NE(Z,k)}let b;this.getUniforms=function(){if(b===void 0)I(this);return b};let L;this.getAttributes=function(){if(L===void 0)I(this);return L};let C=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=Z.getProgramParameter(k,ZE);return C},this.destroy=function(){W.releaseStatesOfProgram(this),Z.deleteProgram(k),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=HE++,this.cacheKey=Q,this.usedTimes=1,this.program=k,this.vertexShader=P,this.fragmentShader=_,this}var _E=0;class J5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Q,fragmentShader:$}=J,W=this._getShaderStage(Q),Z=this._getShaderStage($),H=this._getShaderCacheForMaterial(J);if(H.has(W)===!1)H.add(W),W.usedTimes++;if(H.has(Z)===!1)H.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new Q5(J),Q.set(J,$);return $}}class Q5{constructor(J){this.id=_E++,this.code=J,this.usedTimes=0}}function wE(J,Q,$,W,Z,H,Y){let K=new FJ,X=new J5,U=new Set,G=[],E=Z.logarithmicDepthBuffer,q=Z.vertexTextures,F=Z.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function k(L){if(U.add(L),L===0)return"uv";return`uv${L}`}function O(L,C,j,n,o){let v=n.fog,y=o.geometry,g=L.isMeshStandardMaterial?n.environment:null,l=(L.isMeshStandardMaterial?$:Q).get(L.envMap||g),p=!!l&&l.mapping===i9?l.image.height:null,r=M[L.type];if(L.precision!==null){if(F=Z.getMaxPrecision(L.precision),F!==L.precision)console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",F,"instead.")}let $0=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,q0=$0!==void 0?$0.length:0,b0=0;if(y.morphAttributes.position!==void 0)b0=1;if(y.morphAttributes.normal!==void 0)b0=2;if(y.morphAttributes.color!==void 0)b0=3;let s0,d0,s,Z0;if(r){let Z8=z6[r];s0=Z8.vertexShader,d0=Z8.fragmentShader}else s0=L.vertexShader,d0=L.fragmentShader,X.update(L),s=X.getVertexShaderID(L),Z0=X.getFragmentShaderID(L);let Y0=J.getRenderTarget(),B0=J.state.buffers.depth.getReversed(),S0=o.isInstancedMesh===!0,w0=o.isBatchedMesh===!0,q8=!!L.map,T=!!L.matcap,X8=!!l,x0=!!L.aoMap,j0=!!L.lightMap,D0=!!L.bumpMap,U0=!!L.normalMap,R0=!!L.displacementMap,L0=!!L.emissiveMap,J8=!!L.metalnessMap,c0=!!L.roughnessMap,W8=L.anisotropy>0,w=L.clearcoat>0,D=L.dispersion>0,x=L.iridescence>0,c=L.sheen>0,i=L.transmission>0,u=W8&&!!L.anisotropyMap,N0=w&&!!L.clearcoatMap,t=w&&!!L.clearcoatNormalMap,k0=w&&!!L.clearcoatRoughnessMap,P0=x&&!!L.iridescenceMap,e=x&&!!L.iridescenceThicknessMap,K0=c&&!!L.sheenColorMap,z0=c&&!!L.sheenRoughnessMap,_0=!!L.specularMap,H0=!!L.specularColorMap,y0=!!L.specularIntensityMap,S=i&&!!L.transmissionMap,X0=i&&!!L.thicknessMap,W0=!!L.gradientMap,F0=!!L.alphaMap,J0=L.alphaTest>0,a=!!L.alphaHash,C0=!!L.extensions,g0=x6;if(L.toneMapped){if(Y0===null||Y0.isXRRenderTarget===!0)g0=J.toneMapping}let Y8={shaderID:r,shaderType:L.type,shaderName:L.name,vertexShader:s0,fragmentShader:d0,defines:L.defines,customVertexShaderID:s,customFragmentShaderID:Z0,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:F,batching:w0,batchingColor:w0&&o._colorsTexture!==null,instancing:S0,instancingColor:S0&&o.instanceColor!==null,instancingMorph:S0&&o.morphTexture!==null,supportsVertexTextures:q,outputColorSpace:Y0===null?J.outputColorSpace:Y0.isXRRenderTarget===!0?Y0.texture.colorSpace:g8,alphaToCoverage:!!L.alphaToCoverage,map:q8,matcap:T,envMap:X8,envMapMode:X8&&l.mapping,envMapCubeUVHeight:p,aoMap:x0,lightMap:j0,bumpMap:D0,normalMap:U0,displacementMap:q&&R0,emissiveMap:L0,normalMapObjectSpace:U0&&L.normalMapType===WH,normalMapTangentSpace:U0&&L.normalMapType===$H,metalnessMap:J8,roughnessMap:c0,anisotropy:W8,anisotropyMap:u,clearcoat:w,clearcoatMap:N0,clearcoatNormalMap:t,clearcoatRoughnessMap:k0,dispersion:D,iridescence:x,iridescenceMap:P0,iridescenceThicknessMap:e,sheen:c,sheenColorMap:K0,sheenRoughnessMap:z0,specularMap:_0,specularColorMap:H0,specularIntensityMap:y0,transmission:i,transmissionMap:S,thicknessMap:X0,gradientMap:W0,opaque:L.transparent===!1&&L.blending===s9&&L.alphaToCoverage===!1,alphaMap:F0,alphaTest:J0,alphaHash:a,combine:L.combine,mapUv:q8&&k(L.map.channel),aoMapUv:x0&&k(L.aoMap.channel),lightMapUv:j0&&k(L.lightMap.channel),bumpMapUv:D0&&k(L.bumpMap.channel),normalMapUv:U0&&k(L.normalMap.channel),displacementMapUv:R0&&k(L.displacementMap.channel),emissiveMapUv:L0&&k(L.emissiveMap.channel),metalnessMapUv:J8&&k(L.metalnessMap.channel),roughnessMapUv:c0&&k(L.roughnessMap.channel),anisotropyMapUv:u&&k(L.anisotropyMap.channel),clearcoatMapUv:N0&&k(L.clearcoatMap.channel),clearcoatNormalMapUv:t&&k(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k0&&k(L.clearcoatRoughnessMap.channel),iridescenceMapUv:P0&&k(L.iridescenceMap.channel),iridescenceThicknessMapUv:e&&k(L.iridescenceThicknessMap.channel),sheenColorMapUv:K0&&k(L.sheenColorMap.channel),sheenRoughnessMapUv:z0&&k(L.sheenRoughnessMap.channel),specularMapUv:_0&&k(L.specularMap.channel),specularColorMapUv:H0&&k(L.specularColorMap.channel),specularIntensityMapUv:y0&&k(L.specularIntensityMap.channel),transmissionMapUv:S&&k(L.transmissionMap.channel),thicknessMapUv:X0&&k(L.thicknessMap.channel),alphaMapUv:F0&&k(L.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(U0||W8),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:o.isPoints===!0&&!!y.attributes.uv&&(q8||F0),fog:!!v,useFog:L.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:L.flatShading===!0&&L.wireframe===!1,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:B0,skinning:o.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:q0,morphTextureStride:b0,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:L.dithering,shadowMapEnabled:J.shadowMap.enabled&&j.length>0,shadowMapType:J.shadowMap.type,toneMapping:g0,decodeVideoTexture:q8&&L.map.isVideoTexture===!0&&a0.getTransfer(L.map.colorSpace)===U8,decodeVideoTextureEmissive:L0&&L.emissiveMap.isVideoTexture===!0&&a0.getTransfer(L.emissiveMap.colorSpace)===U8,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===x8,flipSided:L.side===b8,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:C0&&L.extensions.clipCullDistance===!0&&W.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(C0&&L.extensions.multiDraw===!0||w0)&&W.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:W.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return Y8.vertexUv1s=U.has(1),Y8.vertexUv2s=U.has(2),Y8.vertexUv3s=U.has(3),U.clear(),Y8}function N(L){let C=[];if(L.shaderID)C.push(L.shaderID);else C.push(L.customVertexShaderID),C.push(L.customFragmentShaderID);if(L.defines!==void 0)for(let j in L.defines)C.push(j),C.push(L.defines[j]);if(L.isRawShaderMaterial===!1)z(C,L),R(C,L),C.push(J.outputColorSpace);return C.push(L.customProgramCacheKey),C.join()}function z(L,C){L.push(C.precision),L.push(C.outputColorSpace),L.push(C.envMapMode),L.push(C.envMapCubeUVHeight),L.push(C.mapUv),L.push(C.alphaMapUv),L.push(C.lightMapUv),L.push(C.aoMapUv),L.push(C.bumpMapUv),L.push(C.normalMapUv),L.push(C.displacementMapUv),L.push(C.emissiveMapUv),L.push(C.metalnessMapUv),L.push(C.roughnessMapUv),L.push(C.anisotropyMapUv),L.push(C.clearcoatMapUv),L.push(C.clearcoatNormalMapUv),L.push(C.clearcoatRoughnessMapUv),L.push(C.iridescenceMapUv),L.push(C.iridescenceThicknessMapUv),L.push(C.sheenColorMapUv),L.push(C.sheenRoughnessMapUv),L.push(C.specularMapUv),L.push(C.specularColorMapUv),L.push(C.specularIntensityMapUv),L.push(C.transmissionMapUv),L.push(C.thicknessMapUv),L.push(C.combine),L.push(C.fogExp2),L.push(C.sizeAttenuation),L.push(C.morphTargetsCount),L.push(C.morphAttributeCount),L.push(C.numDirLights),L.push(C.numPointLights),L.push(C.numSpotLights),L.push(C.numSpotLightMaps),L.push(C.numHemiLights),L.push(C.numRectAreaLights),L.push(C.numDirLightShadows),L.push(C.numPointLightShadows),L.push(C.numSpotLightShadows),L.push(C.numSpotLightShadowsWithMaps),L.push(C.numLightProbes),L.push(C.shadowMapType),L.push(C.toneMapping),L.push(C.numClippingPlanes),L.push(C.numClipIntersection),L.push(C.depthPacking)}function R(L,C){if(K.disableAll(),C.supportsVertexTextures)K.enable(0);if(C.instancing)K.enable(1);if(C.instancingColor)K.enable(2);if(C.instancingMorph)K.enable(3);if(C.matcap)K.enable(4);if(C.envMap)K.enable(5);if(C.normalMapObjectSpace)K.enable(6);if(C.normalMapTangentSpace)K.enable(7);if(C.clearcoat)K.enable(8);if(C.iridescence)K.enable(9);if(C.alphaTest)K.enable(10);if(C.vertexColors)K.enable(11);if(C.vertexAlphas)K.enable(12);if(C.vertexUv1s)K.enable(13);if(C.vertexUv2s)K.enable(14);if(C.vertexUv3s)K.enable(15);if(C.vertexTangents)K.enable(16);if(C.anisotropy)K.enable(17);if(C.alphaHash)K.enable(18);if(C.batching)K.enable(19);if(C.dispersion)K.enable(20);if(C.batchingColor)K.enable(21);if(C.gradientMap)K.enable(22);if(L.push(K.mask),K.disableAll(),C.fog)K.enable(0);if(C.useFog)K.enable(1);if(C.flatShading)K.enable(2);if(C.logarithmicDepthBuffer)K.enable(3);if(C.reversedDepthBuffer)K.enable(4);if(C.skinning)K.enable(5);if(C.morphTargets)K.enable(6);if(C.morphNormals)K.enable(7);if(C.morphColors)K.enable(8);if(C.premultipliedAlpha)K.enable(9);if(C.shadowMapEnabled)K.enable(10);if(C.doubleSided)K.enable(11);if(C.flipSided)K.enable(12);if(C.useDepthPacking)K.enable(13);if(C.dithering)K.enable(14);if(C.transmission)K.enable(15);if(C.sheen)K.enable(16);if(C.opaque)K.enable(17);if(C.pointsUvs)K.enable(18);if(C.decodeVideoTexture)K.enable(19);if(C.decodeVideoTextureEmissive)K.enable(20);if(C.alphaToCoverage)K.enable(21);L.push(K.mask)}function V(L){let C=M[L.type],j;if(C){let n=z6[C];j=OH.clone(n.uniforms)}else j=L.uniforms;return j}function P(L,C){let j;for(let n=0,o=G.length;n<o;n++){let v=G[n];if(v.cacheKey===C){j=v,++j.usedTimes;break}}if(j===void 0)j=new CE(J,C,L,H),G.push(j);return j}function _(L){if(--L.usedTimes===0){let C=G.indexOf(L);G[C]=G[G.length-1],G.pop(),L.destroy()}}function I(L){X.remove(L)}function b(){X.dispose()}return{getParameters:O,getProgramCacheKey:N,getUniforms:V,acquireProgram:P,releaseProgram:_,releaseShaderCache:I,programs:G,dispose:b}}function IE(){let J=new WeakMap;function Q(Y){return J.has(Y)}function $(Y){let K=J.get(Y);if(K===void 0)K={},J.set(Y,K);return K}function W(Y){J.delete(Y)}function Z(Y,K,X){J.get(Y)[K]=X}function H(){J=new WeakMap}return{has:Q,get:$,remove:W,update:Z,dispose:H}}function PE(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function mH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function uH(){let J=[],Q=0,$=[],W=[],Z=[];function H(){Q=0,$.length=0,W.length=0,Z.length=0}function Y(E,q,F,M,k,O){let N=J[Q];if(N===void 0)N={id:E.id,object:E,geometry:q,material:F,groupOrder:M,renderOrder:E.renderOrder,z:k,group:O},J[Q]=N;else N.id=E.id,N.object=E,N.geometry=q,N.material=F,N.groupOrder=M,N.renderOrder=E.renderOrder,N.z=k,N.group=O;return Q++,N}function K(E,q,F,M,k,O){let N=Y(E,q,F,M,k,O);if(F.transmission>0)W.push(N);else if(F.transparent===!0)Z.push(N);else $.push(N)}function X(E,q,F,M,k,O){let N=Y(E,q,F,M,k,O);if(F.transmission>0)W.unshift(N);else if(F.transparent===!0)Z.unshift(N);else $.unshift(N)}function U(E,q){if($.length>1)$.sort(E||PE);if(W.length>1)W.sort(q||mH);if(Z.length>1)Z.sort(q||mH)}function G(){for(let E=Q,q=J.length;E<q;E++){let F=J[E];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:$,transmissive:W,transparent:Z,init:H,push:K,unshift:X,finish:G,sort:U}}function TE(){let J=new WeakMap;function Q(W,Z){let H=J.get(W),Y;if(H===void 0)Y=new uH,J.set(W,[Y]);else if(Z>=H.length)Y=new uH,H.push(Y);else Y=H[Z];return Y}function $(){J=new WeakMap}return{get:Q,dispose:$}}function AE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={direction:new A,color:new I0};break;case"SpotLight":$={position:new A,direction:new A,color:new I0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new A,color:new I0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new A,skyColor:new I0,groundColor:new I0};break;case"RectAreaLight":$={color:new I0,position:new A,halfWidth:new A,halfHeight:new A};break}return J[Q.id]=$,$}}}function SE(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var jE=0;function vE(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function yE(J){let Q=new AE,$=SE(),W={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)W.probe.push(new A);let Z=new A,H=new p0,Y=new p0;function K(U){let G=0,E=0,q=0;for(let L=0;L<9;L++)W.probe[L].set(0,0,0);let F=0,M=0,k=0,O=0,N=0,z=0,R=0,V=0,P=0,_=0,I=0;U.sort(vE);for(let L=0,C=U.length;L<C;L++){let j=U[L],n=j.color,o=j.intensity,v=j.distance,y=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)G+=n.r*o,E+=n.g*o,q+=n.b*o;else if(j.isLightProbe){for(let g=0;g<9;g++)W.probe[g].addScaledVector(j.sh.coefficients[g],o);I++}else if(j.isDirectionalLight){let g=Q.get(j);if(g.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let l=j.shadow,p=$.get(j);p.shadowIntensity=l.intensity,p.shadowBias=l.bias,p.shadowNormalBias=l.normalBias,p.shadowRadius=l.radius,p.shadowMapSize=l.mapSize,W.directionalShadow[F]=p,W.directionalShadowMap[F]=y,W.directionalShadowMatrix[F]=j.shadow.matrix,z++}W.directional[F]=g,F++}else if(j.isSpotLight){let g=Q.get(j);g.position.setFromMatrixPosition(j.matrixWorld),g.color.copy(n).multiplyScalar(o),g.distance=v,g.coneCos=Math.cos(j.angle),g.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),g.decay=j.decay,W.spot[k]=g;let l=j.shadow;if(j.map){if(W.spotLightMap[P]=j.map,P++,l.updateMatrices(j),j.castShadow)_++}if(W.spotLightMatrix[k]=l.matrix,j.castShadow){let p=$.get(j);p.shadowIntensity=l.intensity,p.shadowBias=l.bias,p.shadowNormalBias=l.normalBias,p.shadowRadius=l.radius,p.shadowMapSize=l.mapSize,W.spotShadow[k]=p,W.spotShadowMap[k]=y,V++}k++}else if(j.isRectAreaLight){let g=Q.get(j);g.color.copy(n).multiplyScalar(o),g.halfWidth.set(j.width*0.5,0,0),g.halfHeight.set(0,j.height*0.5,0),W.rectArea[O]=g,O++}else if(j.isPointLight){let g=Q.get(j);if(g.color.copy(j.color).multiplyScalar(j.intensity),g.distance=j.distance,g.decay=j.decay,j.castShadow){let l=j.shadow,p=$.get(j);p.shadowIntensity=l.intensity,p.shadowBias=l.bias,p.shadowNormalBias=l.normalBias,p.shadowRadius=l.radius,p.shadowMapSize=l.mapSize,p.shadowCameraNear=l.camera.near,p.shadowCameraFar=l.camera.far,W.pointShadow[M]=p,W.pointShadowMap[M]=y,W.pointShadowMatrix[M]=j.shadow.matrix,R++}W.point[M]=g,M++}else if(j.isHemisphereLight){let g=Q.get(j);g.skyColor.copy(j.color).multiplyScalar(o),g.groundColor.copy(j.groundColor).multiplyScalar(o),W.hemi[N]=g,N++}}if(O>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=G0.LTC_FLOAT_1,W.rectAreaLTC2=G0.LTC_FLOAT_2;else W.rectAreaLTC1=G0.LTC_HALF_1,W.rectAreaLTC2=G0.LTC_HALF_2;W.ambient[0]=G,W.ambient[1]=E,W.ambient[2]=q;let b=W.hash;if(b.directionalLength!==F||b.pointLength!==M||b.spotLength!==k||b.rectAreaLength!==O||b.hemiLength!==N||b.numDirectionalShadows!==z||b.numPointShadows!==R||b.numSpotShadows!==V||b.numSpotMaps!==P||b.numLightProbes!==I)W.directional.length=F,W.spot.length=k,W.rectArea.length=O,W.point.length=M,W.hemi.length=N,W.directionalShadow.length=z,W.directionalShadowMap.length=z,W.pointShadow.length=R,W.pointShadowMap.length=R,W.spotShadow.length=V,W.spotShadowMap.length=V,W.directionalShadowMatrix.length=z,W.pointShadowMatrix.length=R,W.spotLightMatrix.length=V+P-_,W.spotLightMap.length=P,W.numSpotLightShadowsWithMaps=_,W.numLightProbes=I,b.directionalLength=F,b.pointLength=M,b.spotLength=k,b.rectAreaLength=O,b.hemiLength=N,b.numDirectionalShadows=z,b.numPointShadows=R,b.numSpotShadows=V,b.numSpotMaps=P,b.numLightProbes=I,W.version=jE++}function X(U,G){let E=0,q=0,F=0,M=0,k=0,O=G.matrixWorldInverse;for(let N=0,z=U.length;N<z;N++){let R=U[N];if(R.isDirectionalLight){let V=W.directional[E];V.direction.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(R.target.matrixWorld),V.direction.sub(Z),V.direction.transformDirection(O),E++}else if(R.isSpotLight){let V=W.spot[F];V.position.setFromMatrixPosition(R.matrixWorld),V.position.applyMatrix4(O),V.direction.setFromMatrixPosition(R.matrixWorld),Z.setFromMatrixPosition(R.target.matrixWorld),V.direction.sub(Z),V.direction.transformDirection(O),F++}else if(R.isRectAreaLight){let V=W.rectArea[M];V.position.setFromMatrixPosition(R.matrixWorld),V.position.applyMatrix4(O),Y.identity(),H.copy(R.matrixWorld),H.premultiply(O),Y.extractRotation(H),V.halfWidth.set(R.width*0.5,0,0),V.halfHeight.set(0,R.height*0.5,0),V.halfWidth.applyMatrix4(Y),V.halfHeight.applyMatrix4(Y),M++}else if(R.isPointLight){let V=W.point[q];V.position.setFromMatrixPosition(R.matrixWorld),V.position.applyMatrix4(O),q++}else if(R.isHemisphereLight){let V=W.hemi[k];V.direction.setFromMatrixPosition(R.matrixWorld),V.direction.transformDirection(O),k++}}}return{setup:K,setupView:X,state:W}}function cH(J){let Q=new yE(J),$=[],W=[];function Z(G){U.camera=G,$.length=0,W.length=0}function H(G){$.push(G)}function Y(G){W.push(G)}function K(){Q.setup($)}function X(G){Q.setupView($,G)}let U={lightsArray:$,shadowsArray:W,camera:null,lights:Q,transmissionRenderTarget:{}};return{init:Z,state:U,setupLights:K,setupLightsView:X,pushLight:H,pushShadow:Y}}function fE(J){let Q=new WeakMap;function $(Z,H=0){let Y=Q.get(Z),K;if(Y===void 0)K=new cH(J),Q.set(Z,[K]);else if(H>=Y.length)K=new cH(J),Y.push(K);else K=Y[H];return K}function W(){Q=new WeakMap}return{get:$,dispose:W}}var hE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bE=`uniform sampler2D shadow_pass;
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
}`;function xE(J,Q,$){let W=new H1,Z=new O0,H=new O0,Y=new t0,K=new d$({depthPacking:QH}),X=new m$,U={},G=$.maxTextureSize,E={[J7]:b8,[b8]:J7,[x8]:x8},q=new l8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new O0},radius:{value:4}},vertexShader:hE,fragmentShader:bE}),F=q.clone();F.defines.HORIZONTAL_PASS=1;let M=new k8;M.setAttribute("position",new M8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let k=new N8(M,q),O=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fQ;let N=this.type;this.render=function(_,I,b){if(O.enabled===!1)return;if(O.autoUpdate===!1&&O.needsUpdate===!1)return;if(_.length===0)return;let L=J.getRenderTarget(),C=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),n=J.state;if(n.setBlending(Q7),n.buffers.depth.getReversed()===!0)n.buffers.color.setClear(0,0,0,0);else n.buffers.color.setClear(1,1,1,1);n.buffers.depth.setTest(!0),n.setScissorTest(!1);let o=N!==k6&&this.type===k6,v=N===k6&&this.type!==k6;for(let y=0,g=_.length;y<g;y++){let l=_[y],p=l.shadow;if(p===void 0){console.warn("THREE.WebGLShadowMap:",l,"has no shadow.");continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;Z.copy(p.mapSize);let r=p.getFrameExtents();if(Z.multiply(r),H.copy(p.mapSize),Z.x>G||Z.y>G){if(Z.x>G)H.x=Math.floor(G/r.x),Z.x=H.x*r.x,p.mapSize.x=H.x;if(Z.y>G)H.y=Math.floor(G/r.y),Z.y=H.y*r.y,p.mapSize.y=H.y}if(p.map===null||o===!0||v===!0){let q0=this.type!==k6?{minFilter:p6,magFilter:p6}:{};if(p.map!==null)p.map.dispose();p.map=new q6(Z.x,Z.y,q0),p.map.texture.name=l.name+".shadowMap",p.camera.updateProjectionMatrix()}J.setRenderTarget(p.map),J.clear();let $0=p.getViewportCount();for(let q0=0;q0<$0;q0++){let b0=p.getViewport(q0);Y.set(H.x*b0.x,H.y*b0.y,H.x*b0.z,H.y*b0.w),n.viewport(Y),p.updateMatrices(l,q0),W=p.getFrustum(),V(I,b,p.camera,l,this.type)}if(p.isPointLightShadow!==!0&&this.type===k6)z(p,b);p.needsUpdate=!1}N=this.type,O.needsUpdate=!1,J.setRenderTarget(L,C,j)};function z(_,I){let b=Q.update(k);if(q.defines.VSM_SAMPLES!==_.blurSamples)q.defines.VSM_SAMPLES=_.blurSamples,F.defines.VSM_SAMPLES=_.blurSamples,q.needsUpdate=!0,F.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new q6(Z.x,Z.y);q.uniforms.shadow_pass.value=_.map.texture,q.uniforms.resolution.value=_.mapSize,q.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(I,null,b,q,k,null),F.uniforms.shadow_pass.value=_.mapPass.texture,F.uniforms.resolution.value=_.mapSize,F.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(I,null,b,F,k,null)}function R(_,I,b,L){let C=null,j=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(j!==void 0)C=j;else if(C=b.isPointLight===!0?X:K,J.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let n=C.uuid,o=I.uuid,v=U[n];if(v===void 0)v={},U[n]=v;let y=v[o];if(y===void 0)y=C.clone(),v[o]=y,I.addEventListener("dispose",P);C=y}if(C.visible=I.visible,C.wireframe=I.wireframe,L===k6)C.side=I.shadowSide!==null?I.shadowSide:I.side;else C.side=I.shadowSide!==null?I.shadowSide:E[I.side];if(C.alphaMap=I.alphaMap,C.alphaTest=I.alphaToCoverage===!0?0.5:I.alphaTest,C.map=I.map,C.clipShadows=I.clipShadows,C.clippingPlanes=I.clippingPlanes,C.clipIntersection=I.clipIntersection,C.displacementMap=I.displacementMap,C.displacementScale=I.displacementScale,C.displacementBias=I.displacementBias,C.wireframeLinewidth=I.wireframeLinewidth,C.linewidth=I.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let n=J.properties.get(C);n.light=b}return C}function V(_,I,b,L,C){if(_.visible===!1)return;if(_.layers.test(I.layers)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&C===k6)&&(!_.frustumCulled||W.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let o=Q.update(_),v=_.material;if(Array.isArray(v)){let y=o.groups;for(let g=0,l=y.length;g<l;g++){let p=y[g],r=v[p.materialIndex];if(r&&r.visible){let $0=R(_,r,L,C);_.onBeforeShadow(J,_,I,b,o,$0,p),J.renderBufferDirect(b,null,o,$0,_,p),_.onAfterShadow(J,_,I,b,o,$0,p)}}}else if(v.visible){let y=R(_,v,L,C);_.onBeforeShadow(J,_,I,b,o,y,null),J.renderBufferDirect(b,null,o,y,_,null),_.onAfterShadow(J,_,I,b,o,y,null)}}}let n=_.children;for(let o=0,v=n.length;o<v;o++)V(n[o],I,b,L,C)}function P(_){_.target.removeEventListener("dispose",P);for(let b in U){let L=U[b],C=_.target.uuid;if(C in L)L[C].dispose(),delete L[C]}}}var gE={[r1]:t1,[e1]:$J,[JJ]:WJ,[o9]:QJ,[t1]:r1,[$J]:e1,[WJ]:JJ,[QJ]:o9};function pE(J,Q){function $(){let S=!1,X0=new t0,W0=null,F0=new t0(0,0,0,0);return{setMask:function(J0){if(W0!==J0&&!S)J.colorMask(J0,J0,J0,J0),W0=J0},setLocked:function(J0){S=J0},setClear:function(J0,a,C0,g0,Y8){if(Y8===!0)J0*=g0,a*=g0,C0*=g0;if(X0.set(J0,a,C0,g0),F0.equals(X0)===!1)J.clearColor(J0,a,C0,g0),F0.copy(X0)},reset:function(){S=!1,W0=null,F0.set(-1,0,0,0)}}}function W(){let S=!1,X0=!1,W0=null,F0=null,J0=null;return{setReversed:function(a){if(X0!==a){let C0=Q.get("EXT_clip_control");if(a)C0.clipControlEXT(C0.LOWER_LEFT_EXT,C0.ZERO_TO_ONE_EXT);else C0.clipControlEXT(C0.LOWER_LEFT_EXT,C0.NEGATIVE_ONE_TO_ONE_EXT);X0=a;let g0=J0;J0=null,this.setClear(g0)}},getReversed:function(){return X0},setTest:function(a){if(a)Y0(J.DEPTH_TEST);else B0(J.DEPTH_TEST)},setMask:function(a){if(W0!==a&&!S)J.depthMask(a),W0=a},setFunc:function(a){if(X0)a=gE[a];if(F0!==a){switch(a){case r1:J.depthFunc(J.NEVER);break;case t1:J.depthFunc(J.ALWAYS);break;case e1:J.depthFunc(J.LESS);break;case o9:J.depthFunc(J.LEQUAL);break;case JJ:J.depthFunc(J.EQUAL);break;case QJ:J.depthFunc(J.GEQUAL);break;case $J:J.depthFunc(J.GREATER);break;case WJ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}F0=a}},setLocked:function(a){S=a},setClear:function(a){if(J0!==a){if(X0)a=1-a;J.clearDepth(a),J0=a}},reset:function(){S=!1,W0=null,F0=null,J0=null,X0=!1}}}function Z(){let S=!1,X0=null,W0=null,F0=null,J0=null,a=null,C0=null,g0=null,Y8=null;return{setTest:function(Z8){if(!S)if(Z8)Y0(J.STENCIL_TEST);else B0(J.STENCIL_TEST)},setMask:function(Z8){if(X0!==Z8&&!S)J.stencilMask(Z8),X0=Z8},setFunc:function(Z8,F6,R6){if(W0!==Z8||F0!==F6||J0!==R6)J.stencilFunc(Z8,F6,R6),W0=Z8,F0=F6,J0=R6},setOp:function(Z8,F6,R6){if(a!==Z8||C0!==F6||g0!==R6)J.stencilOp(Z8,F6,R6),a=Z8,C0=F6,g0=R6},setLocked:function(Z8){S=Z8},setClear:function(Z8){if(Y8!==Z8)J.clearStencil(Z8),Y8=Z8},reset:function(){S=!1,X0=null,W0=null,F0=null,J0=null,a=null,C0=null,g0=null,Y8=null}}}let H=new $,Y=new W,K=new Z,X=new WeakMap,U=new WeakMap,G={},E={},q=new WeakMap,F=[],M=null,k=!1,O=null,N=null,z=null,R=null,V=null,P=null,_=null,I=new I0(0,0,0),b=0,L=!1,C=null,j=null,n=null,o=null,v=null,y=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),g=!1,l=0,p=J.getParameter(J.VERSION);if(p.indexOf("WebGL")!==-1)l=parseFloat(/^WebGL (\d)/.exec(p)[1]),g=l>=1;else if(p.indexOf("OpenGL ES")!==-1)l=parseFloat(/^OpenGL ES (\d)/.exec(p)[1]),g=l>=2;let r=null,$0={},q0=J.getParameter(J.SCISSOR_BOX),b0=J.getParameter(J.VIEWPORT),s0=new t0().fromArray(q0),d0=new t0().fromArray(b0);function s(S,X0,W0,F0){let J0=new Uint8Array(4),a=J.createTexture();J.bindTexture(S,a),J.texParameteri(S,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(S,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let C0=0;C0<W0;C0++)if(S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texImage3D(X0,0,J.RGBA,1,1,F0,0,J.RGBA,J.UNSIGNED_BYTE,J0);else J.texImage2D(X0+C0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,J0);return a}let Z0={};Z0[J.TEXTURE_2D]=s(J.TEXTURE_2D,J.TEXTURE_2D,1),Z0[J.TEXTURE_CUBE_MAP]=s(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z0[J.TEXTURE_2D_ARRAY]=s(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),Z0[J.TEXTURE_3D]=s(J.TEXTURE_3D,J.TEXTURE_3D,1,1),H.setClear(0,0,0,1),Y.setClear(1),K.setClear(0),Y0(J.DEPTH_TEST),Y.setFunc(o9),D0(!1),U0(yQ),Y0(J.CULL_FACE),x0(Q7);function Y0(S){if(G[S]!==!0)J.enable(S),G[S]=!0}function B0(S){if(G[S]!==!1)J.disable(S),G[S]=!1}function S0(S,X0){if(E[S]!==X0){if(J.bindFramebuffer(S,X0),E[S]=X0,S===J.DRAW_FRAMEBUFFER)E[J.FRAMEBUFFER]=X0;if(S===J.FRAMEBUFFER)E[J.DRAW_FRAMEBUFFER]=X0;return!0}return!1}function w0(S,X0){let W0=F,F0=!1;if(S){if(W0=q.get(X0),W0===void 0)W0=[],q.set(X0,W0);let J0=S.textures;if(W0.length!==J0.length||W0[0]!==J.COLOR_ATTACHMENT0){for(let a=0,C0=J0.length;a<C0;a++)W0[a]=J.COLOR_ATTACHMENT0+a;W0.length=J0.length,F0=!0}}else if(W0[0]!==J.BACK)W0[0]=J.BACK,F0=!0;if(F0)J.drawBuffers(W0)}function q8(S){if(M!==S)return J.useProgram(S),M=S,!0;return!1}let T={[K9]:J.FUNC_ADD,[kZ]:J.FUNC_SUBTRACT,[DZ]:J.FUNC_REVERSE_SUBTRACT};T[LZ]=J.MIN,T[VZ]=J.MAX;let X8={[BZ]:J.ZERO,[zZ]:J.ONE,[CZ]:J.SRC_COLOR,[wZ]:J.SRC_ALPHA,[jZ]:J.SRC_ALPHA_SATURATE,[AZ]:J.DST_COLOR,[PZ]:J.DST_ALPHA,[_Z]:J.ONE_MINUS_SRC_COLOR,[IZ]:J.ONE_MINUS_SRC_ALPHA,[SZ]:J.ONE_MINUS_DST_COLOR,[TZ]:J.ONE_MINUS_DST_ALPHA,[vZ]:J.CONSTANT_COLOR,[yZ]:J.ONE_MINUS_CONSTANT_COLOR,[fZ]:J.CONSTANT_ALPHA,[hZ]:J.ONE_MINUS_CONSTANT_ALPHA};function x0(S,X0,W0,F0,J0,a,C0,g0,Y8,Z8){if(S===Q7){if(k===!0)B0(J.BLEND),k=!1;return}if(k===!1)Y0(J.BLEND),k=!0;if(S!==MZ){if(S!==O||Z8!==L){if(N!==K9||V!==K9)J.blendEquation(J.FUNC_ADD),N=K9,V=K9;if(Z8)switch(S){case s9:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case D6:J.blendFunc(J.ONE,J.ONE);break;case hQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case bQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}else switch(S){case s9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case D6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case hQ:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bQ:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}z=null,R=null,P=null,_=null,I.set(0,0,0),b=0,O=S,L=Z8}return}if(J0=J0||X0,a=a||W0,C0=C0||F0,X0!==N||J0!==V)J.blendEquationSeparate(T[X0],T[J0]),N=X0,V=J0;if(W0!==z||F0!==R||a!==P||C0!==_)J.blendFuncSeparate(X8[W0],X8[F0],X8[a],X8[C0]),z=W0,R=F0,P=a,_=C0;if(g0.equals(I)===!1||Y8!==b)J.blendColor(g0.r,g0.g,g0.b,Y8),I.copy(g0),b=Y8;O=S,L=!1}function j0(S,X0){S.side===x8?B0(J.CULL_FACE):Y0(J.CULL_FACE);let W0=S.side===b8;if(X0)W0=!W0;D0(W0),S.blending===s9&&S.transparent===!1?x0(Q7):x0(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),Y.setFunc(S.depthFunc),Y.setTest(S.depthTest),Y.setMask(S.depthWrite),H.setMask(S.colorWrite);let F0=S.stencilWrite;if(K.setTest(F0),F0)K.setMask(S.stencilWriteMask),K.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),K.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass);L0(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?Y0(J.SAMPLE_ALPHA_TO_COVERAGE):B0(J.SAMPLE_ALPHA_TO_COVERAGE)}function D0(S){if(C!==S){if(S)J.frontFace(J.CW);else J.frontFace(J.CCW);C=S}}function U0(S){if(S!==OZ){if(Y0(J.CULL_FACE),S!==j)if(S===yQ)J.cullFace(J.BACK);else if(S===FZ)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else B0(J.CULL_FACE);j=S}function R0(S){if(S!==n){if(g)J.lineWidth(S);n=S}}function L0(S,X0,W0){if(S){if(Y0(J.POLYGON_OFFSET_FILL),o!==X0||v!==W0)J.polygonOffset(X0,W0),o=X0,v=W0}else B0(J.POLYGON_OFFSET_FILL)}function J8(S){if(S)Y0(J.SCISSOR_TEST);else B0(J.SCISSOR_TEST)}function c0(S){if(S===void 0)S=J.TEXTURE0+y-1;if(r!==S)J.activeTexture(S),r=S}function W8(S,X0,W0){if(W0===void 0)if(r===null)W0=J.TEXTURE0+y-1;else W0=r;let F0=$0[W0];if(F0===void 0)F0={type:void 0,texture:void 0},$0[W0]=F0;if(F0.type!==S||F0.texture!==X0){if(r!==W0)J.activeTexture(W0),r=W0;J.bindTexture(S,X0||Z0[S]),F0.type=S,F0.texture=X0}}function w(){let S=$0[r];if(S!==void 0&&S.type!==void 0)J.bindTexture(S.type,null),S.type=void 0,S.texture=void 0}function D(){try{J.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function x(){try{J.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function c(){try{J.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function i(){try{J.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function u(){try{J.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function N0(){try{J.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function t(){try{J.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function k0(){try{J.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function P0(){try{J.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function e(){try{J.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function K0(S){if(s0.equals(S)===!1)J.scissor(S.x,S.y,S.z,S.w),s0.copy(S)}function z0(S){if(d0.equals(S)===!1)J.viewport(S.x,S.y,S.z,S.w),d0.copy(S)}function _0(S,X0){let W0=U.get(X0);if(W0===void 0)W0=new WeakMap,U.set(X0,W0);let F0=W0.get(S);if(F0===void 0)F0=J.getUniformBlockIndex(X0,S.name),W0.set(S,F0)}function H0(S,X0){let F0=U.get(X0).get(S);if(X.get(X0)!==F0)J.uniformBlockBinding(X0,F0,S.__bindingPointIndex),X.set(X0,F0)}function y0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),G={},r=null,$0={},E={},q=new WeakMap,F=[],M=null,k=!1,O=null,N=null,z=null,R=null,V=null,P=null,_=null,I=new I0(0,0,0),b=0,L=!1,C=null,j=null,n=null,o=null,v=null,s0.set(0,0,J.canvas.width,J.canvas.height),d0.set(0,0,J.canvas.width,J.canvas.height),H.reset(),Y.reset(),K.reset()}return{buffers:{color:H,depth:Y,stencil:K},enable:Y0,disable:B0,bindFramebuffer:S0,drawBuffers:w0,useProgram:q8,setBlending:x0,setMaterial:j0,setFlipSided:D0,setCullFace:U0,setLineWidth:R0,setPolygonOffset:L0,setScissorTest:J8,activeTexture:c0,bindTexture:W8,unbindTexture:w,compressedTexImage2D:D,compressedTexImage3D:x,texImage2D:P0,texImage3D:e,updateUBOMapping:_0,uniformBlockBinding:H0,texStorage2D:t,texStorage3D:k0,texSubImage2D:c,texSubImage3D:i,compressedTexSubImage2D:u,compressedTexSubImage3D:N0,scissor:K0,viewport:z0,reset:y0}}function lE(J,Q,$,W,Z,H,Y){let K=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new O0,G=new WeakMap,E,q=new WeakMap,F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function M(w,D){return F?new OffscreenCanvas(w,D):H9("canvas")}function k(w,D,x){let c=1,i=W8(w);if(i.width>x||i.height>x)c=x/Math.max(i.width,i.height);if(c<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let u=Math.floor(c*i.width),N0=Math.floor(c*i.height);if(E===void 0)E=M(u,N0);let t=D?M(u,N0):E;return t.width=u,t.height=N0,t.getContext("2d").drawImage(w,0,0,u,N0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+i.width+"x"+i.height+") to ("+u+"x"+N0+")."),t}else{if("data"in w)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+i.width+"x"+i.height+").");return w}return w}function O(w){return w.generateMipmaps}function N(w){J.generateMipmap(w)}function z(w){if(w.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function R(w,D,x,c,i=!1){if(w!==null){if(J[w]!==void 0)return J[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let u=D;if(D===J.RED){if(x===J.FLOAT)u=J.R32F;if(x===J.HALF_FLOAT)u=J.R16F;if(x===J.UNSIGNED_BYTE)u=J.R8}if(D===J.RED_INTEGER){if(x===J.UNSIGNED_BYTE)u=J.R8UI;if(x===J.UNSIGNED_SHORT)u=J.R16UI;if(x===J.UNSIGNED_INT)u=J.R32UI;if(x===J.BYTE)u=J.R8I;if(x===J.SHORT)u=J.R16I;if(x===J.INT)u=J.R32I}if(D===J.RG){if(x===J.FLOAT)u=J.RG32F;if(x===J.HALF_FLOAT)u=J.RG16F;if(x===J.UNSIGNED_BYTE)u=J.RG8}if(D===J.RG_INTEGER){if(x===J.UNSIGNED_BYTE)u=J.RG8UI;if(x===J.UNSIGNED_SHORT)u=J.RG16UI;if(x===J.UNSIGNED_INT)u=J.RG32UI;if(x===J.BYTE)u=J.RG8I;if(x===J.SHORT)u=J.RG16I;if(x===J.INT)u=J.RG32I}if(D===J.RGB_INTEGER){if(x===J.UNSIGNED_BYTE)u=J.RGB8UI;if(x===J.UNSIGNED_SHORT)u=J.RGB16UI;if(x===J.UNSIGNED_INT)u=J.RGB32UI;if(x===J.BYTE)u=J.RGB8I;if(x===J.SHORT)u=J.RGB16I;if(x===J.INT)u=J.RGB32I}if(D===J.RGBA_INTEGER){if(x===J.UNSIGNED_BYTE)u=J.RGBA8UI;if(x===J.UNSIGNED_SHORT)u=J.RGBA16UI;if(x===J.UNSIGNED_INT)u=J.RGBA32UI;if(x===J.BYTE)u=J.RGBA8I;if(x===J.SHORT)u=J.RGBA16I;if(x===J.INT)u=J.RGBA32I}if(D===J.RGB){if(x===J.UNSIGNED_INT_5_9_9_9_REV)u=J.RGB9_E5;if(x===J.UNSIGNED_INT_10F_11F_11F_REV)u=J.R11F_G11F_B10F}if(D===J.RGBA){let N0=i?L$:a0.getTransfer(c);if(x===J.FLOAT)u=J.RGBA32F;if(x===J.HALF_FLOAT)u=J.RGBA16F;if(x===J.UNSIGNED_BYTE)u=N0===U8?J.SRGB8_ALPHA8:J.RGBA8;if(x===J.UNSIGNED_SHORT_4_4_4_4)u=J.RGBA4;if(x===J.UNSIGNED_SHORT_5_5_5_1)u=J.RGB5_A1}if(u===J.R16F||u===J.R32F||u===J.RG16F||u===J.RG32F||u===J.RGBA16F||u===J.RGBA32F)Q.get("EXT_color_buffer_float");return u}function V(w,D){let x;if(w){if(D===null||D===E9||D===q9)x=J.DEPTH24_STENCIL8;else if(D===$7)x=J.DEPTH32F_STENCIL8;else if(D===a9)x=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(D===null||D===E9||D===q9)x=J.DEPTH_COMPONENT24;else if(D===$7)x=J.DEPTH_COMPONENT32F;else if(D===a9)x=J.DEPTH_COMPONENT16;return x}function P(w,D){if(O(w)===!0||w.isFramebufferTexture&&w.minFilter!==p6&&w.minFilter!==U6)return Math.log2(Math.max(D.width,D.height))+1;else if(w.mipmaps!==void 0&&w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return D.mipmaps.length;else return 1}function _(w){let D=w.target;if(D.removeEventListener("dispose",_),b(D),D.isVideoTexture)G.delete(D)}function I(w){let D=w.target;D.removeEventListener("dispose",I),C(D)}function b(w){let D=W.get(w);if(D.__webglInit===void 0)return;let x=w.source,c=q.get(x);if(c){let i=c[D.__cacheKey];if(i.usedTimes--,i.usedTimes===0)L(w);if(Object.keys(c).length===0)q.delete(x)}W.remove(w)}function L(w){let D=W.get(w);J.deleteTexture(D.__webglTexture);let x=w.source,c=q.get(x);delete c[D.__cacheKey],Y.memory.textures--}function C(w){let D=W.get(w);if(w.depthTexture)w.depthTexture.dispose(),W.remove(w.depthTexture);if(w.isWebGLCubeRenderTarget)for(let c=0;c<6;c++){if(Array.isArray(D.__webglFramebuffer[c]))for(let i=0;i<D.__webglFramebuffer[c].length;i++)J.deleteFramebuffer(D.__webglFramebuffer[c][i]);else J.deleteFramebuffer(D.__webglFramebuffer[c]);if(D.__webglDepthbuffer)J.deleteRenderbuffer(D.__webglDepthbuffer[c])}else{if(Array.isArray(D.__webglFramebuffer))for(let c=0;c<D.__webglFramebuffer.length;c++)J.deleteFramebuffer(D.__webglFramebuffer[c]);else J.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer)J.deleteRenderbuffer(D.__webglDepthbuffer);if(D.__webglMultisampledFramebuffer)J.deleteFramebuffer(D.__webglMultisampledFramebuffer);if(D.__webglColorRenderbuffer){for(let c=0;c<D.__webglColorRenderbuffer.length;c++)if(D.__webglColorRenderbuffer[c])J.deleteRenderbuffer(D.__webglColorRenderbuffer[c])}if(D.__webglDepthRenderbuffer)J.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let x=w.textures;for(let c=0,i=x.length;c<i;c++){let u=W.get(x[c]);if(u.__webglTexture)J.deleteTexture(u.__webglTexture),Y.memory.textures--;W.remove(x[c])}W.remove(w)}let j=0;function n(){j=0}function o(){let w=j;if(w>=Z.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+Z.maxTextures);return j+=1,w}function v(w){let D=[];return D.push(w.wrapS),D.push(w.wrapT),D.push(w.wrapR||0),D.push(w.magFilter),D.push(w.minFilter),D.push(w.anisotropy),D.push(w.internalFormat),D.push(w.format),D.push(w.type),D.push(w.generateMipmaps),D.push(w.premultiplyAlpha),D.push(w.flipY),D.push(w.unpackAlignment),D.push(w.colorSpace),D.join()}function y(w,D){let x=W.get(w);if(w.isVideoTexture)J8(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&x.__version!==w.version){let c=w.image;if(c===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(c.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z0(x,w,D);return}}else if(w.isExternalTexture)x.__webglTexture=w.sourceTexture?w.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,x.__webglTexture,J.TEXTURE0+D)}function g(w,D){let x=W.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&x.__version!==w.version){Z0(x,w,D);return}$.bindTexture(J.TEXTURE_2D_ARRAY,x.__webglTexture,J.TEXTURE0+D)}function l(w,D){let x=W.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&x.__version!==w.version){Z0(x,w,D);return}$.bindTexture(J.TEXTURE_3D,x.__webglTexture,J.TEXTURE0+D)}function p(w,D){let x=W.get(w);if(w.version>0&&x.__version!==w.version){Y0(x,w,D);return}$.bindTexture(J.TEXTURE_CUBE_MAP,x.__webglTexture,J.TEXTURE0+D)}let r={[g6]:J.REPEAT,[HJ]:J.CLAMP_TO_EDGE,[YJ]:J.MIRRORED_REPEAT},$0={[p6]:J.NEAREST,[KJ]:J.NEAREST_MIPMAP_NEAREST,[B7]:J.NEAREST_MIPMAP_LINEAR,[U6]:J.LINEAR,[G9]:J.LINEAR_MIPMAP_NEAREST,[G6]:J.LINEAR_MIPMAP_LINEAR},q0={[ZH]:J.NEVER,[GH]:J.ALWAYS,[HH]:J.LESS,[V$]:J.LEQUAL,[YH]:J.EQUAL,[UH]:J.GEQUAL,[KH]:J.GREATER,[XH]:J.NOTEQUAL};function b0(w,D){if(D.type===$7&&Q.has("OES_texture_float_linear")===!1&&(D.magFilter===U6||D.magFilter===G9||D.magFilter===B7||D.magFilter===G6||D.minFilter===U6||D.minFilter===G9||D.minFilter===B7||D.minFilter===G6))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(w,J.TEXTURE_WRAP_S,r[D.wrapS]),J.texParameteri(w,J.TEXTURE_WRAP_T,r[D.wrapT]),w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texParameteri(w,J.TEXTURE_WRAP_R,r[D.wrapR]);if(J.texParameteri(w,J.TEXTURE_MAG_FILTER,$0[D.magFilter]),J.texParameteri(w,J.TEXTURE_MIN_FILTER,$0[D.minFilter]),D.compareFunction)J.texParameteri(w,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(w,J.TEXTURE_COMPARE_FUNC,q0[D.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===p6)return;if(D.minFilter!==B7&&D.minFilter!==G6)return;if(D.type===$7&&Q.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||W.get(D).__currentAnisotropy){let x=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(w,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,Z.getMaxAnisotropy())),W.get(D).__currentAnisotropy=D.anisotropy}}}function s0(w,D){let x=!1;if(w.__webglInit===void 0)w.__webglInit=!0,D.addEventListener("dispose",_);let c=D.source,i=q.get(c);if(i===void 0)i={},q.set(c,i);let u=v(D);if(u!==w.__cacheKey){if(i[u]===void 0)i[u]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,x=!0;i[u].usedTimes++;let N0=i[w.__cacheKey];if(N0!==void 0){if(i[w.__cacheKey].usedTimes--,N0.usedTimes===0)L(D)}w.__cacheKey=u,w.__webglTexture=i[u].texture}return x}function d0(w,D,x){return Math.floor(Math.floor(w/x)/D)}function s(w,D,x,c){let u=w.updateRanges;if(u.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,D.width,D.height,x,c,D.data);else{u.sort((e,K0)=>e.start-K0.start);let N0=0;for(let e=1;e<u.length;e++){let K0=u[N0],z0=u[e],_0=K0.start+K0.count,H0=d0(z0.start,D.width,4),y0=d0(K0.start,D.width,4);if(z0.start<=_0+1&&H0===y0&&d0(z0.start+z0.count-1,D.width,4)===H0)K0.count=Math.max(K0.count,z0.start+z0.count-K0.start);else++N0,u[N0]=z0}u.length=N0+1;let t=J.getParameter(J.UNPACK_ROW_LENGTH),k0=J.getParameter(J.UNPACK_SKIP_PIXELS),P0=J.getParameter(J.UNPACK_SKIP_ROWS);J.pixelStorei(J.UNPACK_ROW_LENGTH,D.width);for(let e=0,K0=u.length;e<K0;e++){let z0=u[e],_0=Math.floor(z0.start/4),H0=Math.ceil(z0.count/4),y0=_0%D.width,S=Math.floor(_0/D.width),X0=H0,W0=1;J.pixelStorei(J.UNPACK_SKIP_PIXELS,y0),J.pixelStorei(J.UNPACK_SKIP_ROWS,S),$.texSubImage2D(J.TEXTURE_2D,0,y0,S,X0,1,x,c,D.data)}w.clearUpdateRanges(),J.pixelStorei(J.UNPACK_ROW_LENGTH,t),J.pixelStorei(J.UNPACK_SKIP_PIXELS,k0),J.pixelStorei(J.UNPACK_SKIP_ROWS,P0)}}function Z0(w,D,x){let c=J.TEXTURE_2D;if(D.isDataArrayTexture||D.isCompressedArrayTexture)c=J.TEXTURE_2D_ARRAY;if(D.isData3DTexture)c=J.TEXTURE_3D;let i=s0(w,D),u=D.source;$.bindTexture(c,w.__webglTexture,J.TEXTURE0+x);let N0=W.get(u);if(u.version!==N0.__version||i===!0){$.activeTexture(J.TEXTURE0+x);let t=a0.getPrimaries(a0.workingColorSpace),k0=D.colorSpace===C7?null:a0.getPrimaries(D.colorSpace),P0=D.colorSpace===C7||t===k0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,D.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,D.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,P0);let e=k(D.image,!1,Z.maxTextureSize);e=c0(D,e);let K0=H.convert(D.format,D.colorSpace),z0=H.convert(D.type),_0=R(D.internalFormat,K0,z0,D.colorSpace,D.isVideoTexture);b0(c,D);let H0,y0=D.mipmaps,S=D.isVideoTexture!==!0,X0=N0.__version===void 0||i===!0,W0=u.dataReady,F0=P(D,e);if(D.isDepthTexture){if(_0=V(D.format===r9,D.type),X0)if(S)$.texStorage2D(J.TEXTURE_2D,1,_0,e.width,e.height);else $.texImage2D(J.TEXTURE_2D,0,_0,e.width,e.height,0,K0,z0,null)}else if(D.isDataTexture)if(y0.length>0){if(S&&X0)$.texStorage2D(J.TEXTURE_2D,F0,_0,y0[0].width,y0[0].height);for(let J0=0,a=y0.length;J0<a;J0++)if(H0=y0[J0],S){if(W0)$.texSubImage2D(J.TEXTURE_2D,J0,0,0,H0.width,H0.height,K0,z0,H0.data)}else $.texImage2D(J.TEXTURE_2D,J0,_0,H0.width,H0.height,0,K0,z0,H0.data);D.generateMipmaps=!1}else if(S){if(X0)$.texStorage2D(J.TEXTURE_2D,F0,_0,e.width,e.height);if(W0)s(D,e,K0,z0)}else $.texImage2D(J.TEXTURE_2D,0,_0,e.width,e.height,0,K0,z0,e.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){if(S&&X0)$.texStorage3D(J.TEXTURE_2D_ARRAY,F0,_0,y0[0].width,y0[0].height,e.depth);for(let J0=0,a=y0.length;J0<a;J0++)if(H0=y0[J0],D.format!==V6)if(K0!==null)if(S){if(W0)if(D.layerUpdates.size>0){let C0=e$(H0.width,H0.height,D.format,D.type);for(let g0 of D.layerUpdates){let Y8=H0.data.subarray(g0*C0/H0.data.BYTES_PER_ELEMENT,(g0+1)*C0/H0.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,J0,0,0,g0,H0.width,H0.height,1,K0,Y8)}D.clearLayerUpdates()}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,J0,0,0,0,H0.width,H0.height,e.depth,K0,H0.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,J0,_0,H0.width,H0.height,e.depth,0,H0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(S){if(W0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,J0,0,0,0,H0.width,H0.height,e.depth,K0,z0,H0.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,J0,_0,H0.width,H0.height,e.depth,0,K0,z0,H0.data)}else{if(S&&X0)$.texStorage2D(J.TEXTURE_2D,F0,_0,y0[0].width,y0[0].height);for(let J0=0,a=y0.length;J0<a;J0++)if(H0=y0[J0],D.format!==V6)if(K0!==null)if(S){if(W0)$.compressedTexSubImage2D(J.TEXTURE_2D,J0,0,0,H0.width,H0.height,K0,H0.data)}else $.compressedTexImage2D(J.TEXTURE_2D,J0,_0,H0.width,H0.height,0,H0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(S){if(W0)$.texSubImage2D(J.TEXTURE_2D,J0,0,0,H0.width,H0.height,K0,z0,H0.data)}else $.texImage2D(J.TEXTURE_2D,J0,_0,H0.width,H0.height,0,K0,z0,H0.data)}else if(D.isDataArrayTexture)if(S){if(X0)$.texStorage3D(J.TEXTURE_2D_ARRAY,F0,_0,e.width,e.height,e.depth);if(W0)if(D.layerUpdates.size>0){let J0=e$(e.width,e.height,D.format,D.type);for(let a of D.layerUpdates){let C0=e.data.subarray(a*J0/e.data.BYTES_PER_ELEMENT,(a+1)*J0/e.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,a,e.width,e.height,1,K0,z0,C0)}D.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,K0,z0,e.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,_0,e.width,e.height,e.depth,0,K0,z0,e.data);else if(D.isData3DTexture)if(S){if(X0)$.texStorage3D(J.TEXTURE_3D,F0,_0,e.width,e.height,e.depth);if(W0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,K0,z0,e.data)}else $.texImage3D(J.TEXTURE_3D,0,_0,e.width,e.height,e.depth,0,K0,z0,e.data);else if(D.isFramebufferTexture){if(X0)if(S)$.texStorage2D(J.TEXTURE_2D,F0,_0,e.width,e.height);else{let{width:J0,height:a}=e;for(let C0=0;C0<F0;C0++)$.texImage2D(J.TEXTURE_2D,C0,_0,J0,a,0,K0,z0,null),J0>>=1,a>>=1}}else if(y0.length>0){if(S&&X0){let J0=W8(y0[0]);$.texStorage2D(J.TEXTURE_2D,F0,_0,J0.width,J0.height)}for(let J0=0,a=y0.length;J0<a;J0++)if(H0=y0[J0],S){if(W0)$.texSubImage2D(J.TEXTURE_2D,J0,0,0,K0,z0,H0)}else $.texImage2D(J.TEXTURE_2D,J0,_0,K0,z0,H0);D.generateMipmaps=!1}else if(S){if(X0){let J0=W8(e);$.texStorage2D(J.TEXTURE_2D,F0,_0,J0.width,J0.height)}if(W0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,K0,z0,e)}else $.texImage2D(J.TEXTURE_2D,0,_0,K0,z0,e);if(O(D))N(c);if(N0.__version=u.version,D.onUpdate)D.onUpdate(D)}w.__version=D.version}function Y0(w,D,x){if(D.image.length!==6)return;let c=s0(w,D),i=D.source;$.bindTexture(J.TEXTURE_CUBE_MAP,w.__webglTexture,J.TEXTURE0+x);let u=W.get(i);if(i.version!==u.__version||c===!0){$.activeTexture(J.TEXTURE0+x);let N0=a0.getPrimaries(a0.workingColorSpace),t=D.colorSpace===C7?null:a0.getPrimaries(D.colorSpace),k0=D.colorSpace===C7||N0===t?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,D.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,D.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,k0);let P0=D.isCompressedTexture||D.image[0].isCompressedTexture,e=D.image[0]&&D.image[0].isDataTexture,K0=[];for(let a=0;a<6;a++){if(!P0&&!e)K0[a]=k(D.image[a],!0,Z.maxCubemapSize);else K0[a]=e?D.image[a].image:D.image[a];K0[a]=c0(D,K0[a])}let z0=K0[0],_0=H.convert(D.format,D.colorSpace),H0=H.convert(D.type),y0=R(D.internalFormat,_0,H0,D.colorSpace),S=D.isVideoTexture!==!0,X0=u.__version===void 0||c===!0,W0=i.dataReady,F0=P(D,z0);b0(J.TEXTURE_CUBE_MAP,D);let J0;if(P0){if(S&&X0)$.texStorage2D(J.TEXTURE_CUBE_MAP,F0,y0,z0.width,z0.height);for(let a=0;a<6;a++){J0=K0[a].mipmaps;for(let C0=0;C0<J0.length;C0++){let g0=J0[C0];if(D.format!==V6)if(_0!==null)if(S){if(W0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,C0,0,0,g0.width,g0.height,_0,g0.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,C0,y0,g0.width,g0.height,0,g0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(S){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,C0,0,0,g0.width,g0.height,_0,H0,g0.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,C0,y0,g0.width,g0.height,0,_0,H0,g0.data)}}}else{if(J0=D.mipmaps,S&&X0){if(J0.length>0)F0++;let a=W8(K0[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,F0,y0,a.width,a.height)}for(let a=0;a<6;a++)if(e){if(S){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,K0[a].width,K0[a].height,_0,H0,K0[a].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,y0,K0[a].width,K0[a].height,0,_0,H0,K0[a].data);for(let C0=0;C0<J0.length;C0++){let Y8=J0[C0].image[a].image;if(S){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,C0+1,0,0,Y8.width,Y8.height,_0,H0,Y8.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,C0+1,y0,Y8.width,Y8.height,0,_0,H0,Y8.data)}}else{if(S){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,0,0,_0,H0,K0[a])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,y0,_0,H0,K0[a]);for(let C0=0;C0<J0.length;C0++){let g0=J0[C0];if(S){if(W0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,C0+1,0,0,_0,H0,g0.image[a])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+a,C0+1,y0,_0,H0,g0.image[a])}}}if(O(D))N(J.TEXTURE_CUBE_MAP);if(u.__version=i.version,D.onUpdate)D.onUpdate(D)}w.__version=D.version}function B0(w,D,x,c,i,u){let N0=H.convert(x.format,x.colorSpace),t=H.convert(x.type),k0=R(x.internalFormat,N0,t,x.colorSpace),P0=W.get(D),e=W.get(x);if(e.__renderTarget=D,!P0.__hasExternalTextures){let K0=Math.max(1,D.width>>u),z0=Math.max(1,D.height>>u);if(i===J.TEXTURE_3D||i===J.TEXTURE_2D_ARRAY)$.texImage3D(i,u,k0,K0,z0,D.depth,0,N0,t,null);else $.texImage2D(i,u,k0,K0,z0,0,N0,t,null)}if($.bindFramebuffer(J.FRAMEBUFFER,w),L0(D))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,c,i,e.__webglTexture,0,R0(D));else if(i===J.TEXTURE_2D||i>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,c,i,e.__webglTexture,u);$.bindFramebuffer(J.FRAMEBUFFER,null)}function S0(w,D,x){if(J.bindRenderbuffer(J.RENDERBUFFER,w),D.depthBuffer){let c=D.depthTexture,i=c&&c.isDepthTexture?c.type:null,u=V(D.stencilBuffer,i),N0=D.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,t=R0(D);if(L0(D))K.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,t,u,D.width,D.height);else if(x)J.renderbufferStorageMultisample(J.RENDERBUFFER,t,u,D.width,D.height);else J.renderbufferStorage(J.RENDERBUFFER,u,D.width,D.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,N0,J.RENDERBUFFER,w)}else{let c=D.textures;for(let i=0;i<c.length;i++){let u=c[i],N0=H.convert(u.format,u.colorSpace),t=H.convert(u.type),k0=R(u.internalFormat,N0,t,u.colorSpace),P0=R0(D);if(x&&L0(D)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,P0,k0,D.width,D.height);else if(L0(D))K.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,P0,k0,D.width,D.height);else J.renderbufferStorage(J.RENDERBUFFER,k0,D.width,D.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function w0(w,D){if(D&&D.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if($.bindFramebuffer(J.FRAMEBUFFER,w),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let c=W.get(D.depthTexture);if(c.__renderTarget=D,!c.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0;y(D.depthTexture,0);let i=c.__webglTexture,u=R0(D);if(D.depthTexture.format===XJ)if(L0(D))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,i,0,u);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,i,0);else if(D.depthTexture.format===r9)if(L0(D))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,i,0,u);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,i,0);else throw Error("Unknown depthTexture format")}function q8(w){let D=W.get(w),x=w.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==w.depthTexture){let c=w.depthTexture;if(D.__depthDisposeCallback)D.__depthDisposeCallback();if(c){let i=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,c.removeEventListener("dispose",i)};c.addEventListener("dispose",i),D.__depthDisposeCallback=i}D.__boundDepthTexture=c}if(w.depthTexture&&!D.__autoAllocateDepthBuffer){if(x)throw Error("target.depthTexture not supported in Cube render targets");let c=w.texture.mipmaps;if(c&&c.length>0)w0(D.__webglFramebuffer[0],w);else w0(D.__webglFramebuffer,w)}else if(x){D.__webglDepthbuffer=[];for(let c=0;c<6;c++)if($.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer[c]),D.__webglDepthbuffer[c]===void 0)D.__webglDepthbuffer[c]=J.createRenderbuffer(),S0(D.__webglDepthbuffer[c],w,!1);else{let i=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,u=D.__webglDepthbuffer[c];J.bindRenderbuffer(J.RENDERBUFFER,u),J.framebufferRenderbuffer(J.FRAMEBUFFER,i,J.RENDERBUFFER,u)}}else{let c=w.texture.mipmaps;if(c&&c.length>0)$.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,D.__webglFramebuffer);if(D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=J.createRenderbuffer(),S0(D.__webglDepthbuffer,w,!1);else{let i=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,u=D.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,u),J.framebufferRenderbuffer(J.FRAMEBUFFER,i,J.RENDERBUFFER,u)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function T(w,D,x){let c=W.get(w);if(D!==void 0)B0(c.__webglFramebuffer,w,w.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(x!==void 0)q8(w)}function X8(w){let D=w.texture,x=W.get(w),c=W.get(D);w.addEventListener("dispose",I);let i=w.textures,u=w.isWebGLCubeRenderTarget===!0,N0=i.length>1;if(!N0){if(c.__webglTexture===void 0)c.__webglTexture=J.createTexture();c.__version=D.version,Y.memory.textures++}if(u){x.__webglFramebuffer=[];for(let t=0;t<6;t++)if(D.mipmaps&&D.mipmaps.length>0){x.__webglFramebuffer[t]=[];for(let k0=0;k0<D.mipmaps.length;k0++)x.__webglFramebuffer[t][k0]=J.createFramebuffer()}else x.__webglFramebuffer[t]=J.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){x.__webglFramebuffer=[];for(let t=0;t<D.mipmaps.length;t++)x.__webglFramebuffer[t]=J.createFramebuffer()}else x.__webglFramebuffer=J.createFramebuffer();if(N0)for(let t=0,k0=i.length;t<k0;t++){let P0=W.get(i[t]);if(P0.__webglTexture===void 0)P0.__webglTexture=J.createTexture(),Y.memory.textures++}if(w.samples>0&&L0(w)===!1){x.__webglMultisampledFramebuffer=J.createFramebuffer(),x.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,x.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let k0=i[t];x.__webglColorRenderbuffer[t]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,x.__webglColorRenderbuffer[t]);let P0=H.convert(k0.format,k0.colorSpace),e=H.convert(k0.type),K0=R(k0.internalFormat,P0,e,k0.colorSpace,w.isXRRenderTarget===!0),z0=R0(w);J.renderbufferStorageMultisample(J.RENDERBUFFER,z0,K0,w.width,w.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+t,J.RENDERBUFFER,x.__webglColorRenderbuffer[t])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),w.depthBuffer)x.__webglDepthRenderbuffer=J.createRenderbuffer(),S0(x.__webglDepthRenderbuffer,w,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(u){$.bindTexture(J.TEXTURE_CUBE_MAP,c.__webglTexture),b0(J.TEXTURE_CUBE_MAP,D);for(let t=0;t<6;t++)if(D.mipmaps&&D.mipmaps.length>0)for(let k0=0;k0<D.mipmaps.length;k0++)B0(x.__webglFramebuffer[t][k0],w,D,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+t,k0);else B0(x.__webglFramebuffer[t],w,D,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+t,0);if(O(D))N(J.TEXTURE_CUBE_MAP);$.unbindTexture()}else if(N0){for(let t=0,k0=i.length;t<k0;t++){let P0=i[t],e=W.get(P0),K0=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)K0=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(K0,e.__webglTexture),b0(K0,P0),B0(x.__webglFramebuffer,w,P0,J.COLOR_ATTACHMENT0+t,K0,0),O(P0))N(K0)}$.unbindTexture()}else{let t=J.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)t=w.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(t,c.__webglTexture),b0(t,D),D.mipmaps&&D.mipmaps.length>0)for(let k0=0;k0<D.mipmaps.length;k0++)B0(x.__webglFramebuffer[k0],w,D,J.COLOR_ATTACHMENT0,t,k0);else B0(x.__webglFramebuffer,w,D,J.COLOR_ATTACHMENT0,t,0);if(O(D))N(t);$.unbindTexture()}if(w.depthBuffer)q8(w)}function x0(w){let D=w.textures;for(let x=0,c=D.length;x<c;x++){let i=D[x];if(O(i)){let u=z(w),N0=W.get(i).__webglTexture;$.bindTexture(u,N0),N(u),$.unbindTexture()}}}let j0=[],D0=[];function U0(w){if(w.samples>0){if(L0(w)===!1){let{textures:D,width:x,height:c}=w,i=J.COLOR_BUFFER_BIT,u=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,N0=W.get(w),t=D.length>1;if(t)for(let P0=0;P0<D.length;P0++)$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.TEXTURE_2D,null,0);$.bindFramebuffer(J.READ_FRAMEBUFFER,N0.__webglMultisampledFramebuffer);let k0=w.texture.mipmaps;if(k0&&k0.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer);for(let P0=0;P0<D.length;P0++){if(w.resolveDepthBuffer){if(w.depthBuffer)i|=J.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)i|=J.STENCIL_BUFFER_BIT}if(t){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[P0]);let e=W.get(D[P0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,e,0)}if(J.blitFramebuffer(0,0,x,c,0,0,x,c,i,J.NEAREST),X===!0){if(j0.length=0,D0.length=0,j0.push(J.COLOR_ATTACHMENT0+P0),w.depthBuffer&&w.resolveDepthBuffer===!1)j0.push(u),D0.push(u),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,D0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,j0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),t)for(let P0=0;P0<D.length;P0++){$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[P0]);let e=W.get(D[P0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+P0,J.TEXTURE_2D,e,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&X){let D=w.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[D])}}}function R0(w){return Math.min(Z.maxSamples,w.samples)}function L0(w){let D=W.get(w);return w.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function J8(w){let D=Y.render.frame;if(G.get(w)!==D)G.set(w,D),w.update()}function c0(w,D){let{colorSpace:x,format:c,type:i}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return D;if(x!==g8&&x!==C7)if(a0.getTransfer(x)===U8){if(c!==V6||i!==L6)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",x);return D}function W8(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)U.width=w.naturalWidth||w.width,U.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)U.width=w.displayWidth,U.height=w.displayHeight;else U.width=w.width,U.height=w.height;return U}this.allocateTextureUnit=o,this.resetTextureUnits=n,this.setTexture2D=y,this.setTexture2DArray=g,this.setTexture3D=l,this.setTextureCube=p,this.rebindTextures=T,this.setupRenderTarget=X8,this.updateRenderTargetMipmap=x0,this.updateMultisampleRenderTarget=U0,this.setupDepthRenderbuffer=q8,this.setupFrameBufferTexture=B0,this.useMultisampledRTT=L0}function dE(J,Q){function $(W,Z=C7){let H,Y=a0.getTransfer(Z);if(W===L6)return J.UNSIGNED_BYTE;if(W===gQ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===pQ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===iZ)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===aZ)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===sZ)return J.BYTE;if(W===oZ)return J.SHORT;if(W===a9)return J.UNSIGNED_SHORT;if(W===xQ)return J.INT;if(W===E9)return J.UNSIGNED_INT;if(W===$7)return J.FLOAT;if(W===z7)return J.HALF_FLOAT;if(W===rZ)return J.ALPHA;if(W===tZ)return J.RGB;if(W===V6)return J.RGBA;if(W===XJ)return J.DEPTH_COMPONENT;if(W===r9)return J.DEPTH_STENCIL;if(W===eZ)return J.RED;if(W===lQ)return J.RED_INTEGER;if(W===JH)return J.RG;if(W===dQ)return J.RG_INTEGER;if(W===mQ)return J.RGBA_INTEGER;if(W===UJ||W===GJ||W===EJ||W===qJ)if(Y===U8)if(H=Q.get("WEBGL_compressed_texture_s3tc_srgb"),H!==null){if(W===UJ)return H.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===GJ)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===EJ)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===qJ)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(H=Q.get("WEBGL_compressed_texture_s3tc"),H!==null){if(W===UJ)return H.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===GJ)return H.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===EJ)return H.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===qJ)return H.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===uQ||W===cQ||W===nQ||W===sQ)if(H=Q.get("WEBGL_compressed_texture_pvrtc"),H!==null){if(W===uQ)return H.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===cQ)return H.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===nQ)return H.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===sQ)return H.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===oQ||W===iQ||W===aQ)if(H=Q.get("WEBGL_compressed_texture_etc"),H!==null){if(W===oQ||W===iQ)return Y===U8?H.COMPRESSED_SRGB8_ETC2:H.COMPRESSED_RGB8_ETC2;if(W===aQ)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:H.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(W===rQ||W===tQ||W===eQ||W===J$||W===Q$||W===$$||W===W$||W===Z$||W===H$||W===Y$||W===K$||W===X$||W===U$||W===G$)if(H=Q.get("WEBGL_compressed_texture_astc"),H!==null){if(W===rQ)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:H.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===tQ)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:H.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===eQ)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:H.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===J$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:H.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===Q$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:H.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===$$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:H.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===W$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:H.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===Z$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:H.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===H$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:H.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===Y$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:H.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===K$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:H.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===X$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:H.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===U$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:H.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===G$)return Y===U8?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:H.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===E$||W===q$||W===N$)if(H=Q.get("EXT_texture_compression_bptc"),H!==null){if(W===E$)return Y===U8?H.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:H.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===q$)return H.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===N$)return H.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===O$||W===F$||W===R$||W===M$)if(H=Q.get("EXT_texture_compression_rgtc"),H!==null){if(W===O$)return H.COMPRESSED_RED_RGTC1_EXT;if(W===F$)return H.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===R$)return H.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===M$)return H.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===q9)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var mE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uE=`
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

}`;class $5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new wJ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new l8({vertexShader:mE,fragmentShader:uE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new N8(new d6(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W5 extends W7{constructor(J,Q){super();let $=this,W=null,Z=1,H=null,Y="local-floor",K=1,X=null,U=null,G=null,E=null,q=null,F=null,M=typeof XRWebGLBinding<"u",k=new $5,O={},N=Q.getContextAttributes(),z=null,R=null,V=[],P=[],_=new O0,I=null,b=new C8;b.viewport=new t0;let L=new C8;L.viewport=new t0;let C=[b,L],j=new a$,n=null,o=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(s){let Z0=V[s];if(Z0===void 0)Z0=new J1,V[s]=Z0;return Z0.getTargetRaySpace()},this.getControllerGrip=function(s){let Z0=V[s];if(Z0===void 0)Z0=new J1,V[s]=Z0;return Z0.getGripSpace()},this.getHand=function(s){let Z0=V[s];if(Z0===void 0)Z0=new J1,V[s]=Z0;return Z0.getHandSpace()};function v(s){let Z0=P.indexOf(s.inputSource);if(Z0===-1)return;let Y0=V[Z0];if(Y0!==void 0)Y0.update(s.inputSource,s.frame,X||H),Y0.dispatchEvent({type:s.type,data:s.inputSource})}function y(){W.removeEventListener("select",v),W.removeEventListener("selectstart",v),W.removeEventListener("selectend",v),W.removeEventListener("squeeze",v),W.removeEventListener("squeezestart",v),W.removeEventListener("squeezeend",v),W.removeEventListener("end",y),W.removeEventListener("inputsourceschange",g);for(let s=0;s<V.length;s++){let Z0=P[s];if(Z0===null)continue;P[s]=null,V[s].disconnect(Z0)}n=null,o=null,k.reset();for(let s in O)delete O[s];J.setRenderTarget(z),q=null,E=null,G=null,W=null,R=null,d0.stop(),$.isPresenting=!1,J.setPixelRatio(I),J.setSize(_.width,_.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(s){if(Z=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(s){if(Y=s,$.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||H},this.setReferenceSpace=function(s){X=s},this.getBaseLayer=function(){return E!==null?E:q},this.getBinding=function(){if(G===null&&M)G=new XRWebGLBinding(W,Q);return G},this.getFrame=function(){return F},this.getSession=function(){return W},this.setSession=async function(s){if(W=s,W!==null){if(z=J.getRenderTarget(),W.addEventListener("select",v),W.addEventListener("selectstart",v),W.addEventListener("selectend",v),W.addEventListener("squeeze",v),W.addEventListener("squeezestart",v),W.addEventListener("squeezeend",v),W.addEventListener("end",y),W.addEventListener("inputsourceschange",g),N.xrCompatible!==!0)await Q.makeXRCompatible();if(I=J.getPixelRatio(),J.getSize(_),!(M&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Y0={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:Z};q=new XRWebGLLayer(W,Q,Y0),W.updateRenderState({baseLayer:q}),J.setPixelRatio(1),J.setSize(q.framebufferWidth,q.framebufferHeight,!1),R=new q6(q.framebufferWidth,q.framebufferHeight,{format:V6,type:L6,colorSpace:J.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1})}else{let Y0=null,B0=null,S0=null;if(N.depth)S0=N.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,Y0=N.stencil?r9:XJ,B0=N.stencil?q9:E9;let w0={colorFormat:Q.RGBA8,depthFormat:S0,scaleFactor:Z};G=this.getBinding(),E=G.createProjectionLayer(w0),W.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),R=new q6(E.textureWidth,E.textureHeight,{format:V6,type:L6,depthTexture:new _J(E.textureWidth,E.textureHeight,B0,void 0,void 0,void 0,void 0,void 0,void 0,Y0),stencilBuffer:N.stencil,colorSpace:J.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(K),X=null,H=await W.requestReferenceSpace(Y),d0.setContext(W),d0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return k.getDepthTexture()};function g(s){for(let Z0=0;Z0<s.removed.length;Z0++){let Y0=s.removed[Z0],B0=P.indexOf(Y0);if(B0>=0)P[B0]=null,V[B0].disconnect(Y0)}for(let Z0=0;Z0<s.added.length;Z0++){let Y0=s.added[Z0],B0=P.indexOf(Y0);if(B0===-1){for(let w0=0;w0<V.length;w0++)if(w0>=P.length){P.push(Y0),B0=w0;break}else if(P[w0]===null){P[w0]=Y0,B0=w0;break}if(B0===-1)break}let S0=V[B0];if(S0)S0.connect(Y0)}}let l=new A,p=new A;function r(s,Z0,Y0){l.setFromMatrixPosition(Z0.matrixWorld),p.setFromMatrixPosition(Y0.matrixWorld);let B0=l.distanceTo(p),S0=Z0.projectionMatrix.elements,w0=Y0.projectionMatrix.elements,q8=S0[14]/(S0[10]-1),T=S0[14]/(S0[10]+1),X8=(S0[9]+1)/S0[5],x0=(S0[9]-1)/S0[5],j0=(S0[8]-1)/S0[0],D0=(w0[8]+1)/w0[0],U0=q8*j0,R0=q8*D0,L0=B0/(-j0+D0),J8=L0*-j0;if(Z0.matrixWorld.decompose(s.position,s.quaternion,s.scale),s.translateX(J8),s.translateZ(L0),s.matrixWorld.compose(s.position,s.quaternion,s.scale),s.matrixWorldInverse.copy(s.matrixWorld).invert(),S0[10]===-1)s.projectionMatrix.copy(Z0.projectionMatrix),s.projectionMatrixInverse.copy(Z0.projectionMatrixInverse);else{let c0=q8+L0,W8=T+L0,w=U0-J8,D=R0+(B0-J8),x=X8*T/W8*c0,c=x0*T/W8*c0;s.projectionMatrix.makePerspective(w,D,x,c,c0,W8),s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}}function $0(s,Z0){if(Z0===null)s.matrixWorld.copy(s.matrix);else s.matrixWorld.multiplyMatrices(Z0.matrixWorld,s.matrix);s.matrixWorldInverse.copy(s.matrixWorld).invert()}this.updateCamera=function(s){if(W===null)return;let{near:Z0,far:Y0}=s;if(k.texture!==null){if(k.depthNear>0)Z0=k.depthNear;if(k.depthFar>0)Y0=k.depthFar}if(j.near=L.near=b.near=Z0,j.far=L.far=b.far=Y0,n!==j.near||o!==j.far)W.updateRenderState({depthNear:j.near,depthFar:j.far}),n=j.near,o=j.far;j.layers.mask=s.layers.mask|6,b.layers.mask=j.layers.mask&3,L.layers.mask=j.layers.mask&5;let B0=s.parent,S0=j.cameras;$0(j,B0);for(let w0=0;w0<S0.length;w0++)$0(S0[w0],B0);if(S0.length===2)r(j,b,L);else j.projectionMatrix.copy(b.projectionMatrix);q0(s,j,B0)};function q0(s,Z0,Y0){if(Y0===null)s.matrix.copy(Z0.matrixWorld);else s.matrix.copy(Y0.matrixWorld),s.matrix.invert(),s.matrix.multiply(Z0.matrixWorld);if(s.matrix.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0),s.projectionMatrix.copy(Z0.projectionMatrix),s.projectionMatrixInverse.copy(Z0.projectionMatrixInverse),s.isPerspectiveCamera)s.fov=D7*2*Math.atan(1/s.projectionMatrix.elements[5]),s.zoom=1}this.getCamera=function(){return j},this.getFoveation=function(){if(E===null&&q===null)return;return K},this.setFoveation=function(s){if(K=s,E!==null)E.fixedFoveation=s;if(q!==null&&q.fixedFoveation!==void 0)q.fixedFoveation=s},this.hasDepthSensing=function(){return k.texture!==null},this.getDepthSensingMesh=function(){return k.getMesh(j)},this.getCameraTexture=function(s){return O[s]};let b0=null;function s0(s,Z0){if(U=Z0.getViewerPose(X||H),F=Z0,U!==null){let Y0=U.views;if(q!==null)J.setRenderTargetFramebuffer(R,q.framebuffer),J.setRenderTarget(R);let B0=!1;if(Y0.length!==j.cameras.length)j.cameras.length=0,B0=!0;for(let T=0;T<Y0.length;T++){let X8=Y0[T],x0=null;if(q!==null)x0=q.getViewport(X8);else{let D0=G.getViewSubImage(E,X8);if(x0=D0.viewport,T===0)J.setRenderTargetTextures(R,D0.colorTexture,D0.depthStencilTexture),J.setRenderTarget(R)}let j0=C[T];if(j0===void 0)j0=new C8,j0.layers.enable(T),j0.viewport=new t0,C[T]=j0;if(j0.matrix.fromArray(X8.transform.matrix),j0.matrix.decompose(j0.position,j0.quaternion,j0.scale),j0.projectionMatrix.fromArray(X8.projectionMatrix),j0.projectionMatrixInverse.copy(j0.projectionMatrix).invert(),j0.viewport.set(x0.x,x0.y,x0.width,x0.height),T===0)j.matrix.copy(j0.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale);if(B0===!0)j.cameras.push(j0)}let S0=W.enabledFeatures;if(S0&&S0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&M){G=$.getBinding();let T=G.getDepthInformation(Y0[0]);if(T&&T.isValid&&T.texture)k.init(T,W.renderState)}if(S0&&S0.includes("camera-access")&&M){J.state.unbindTexture(),G=$.getBinding();for(let T=0;T<Y0.length;T++){let X8=Y0[T].camera;if(X8){let x0=O[X8];if(!x0)x0=new wJ,O[X8]=x0;let j0=G.getCameraImage(X8);x0.sourceTexture=j0}}}}for(let Y0=0;Y0<V.length;Y0++){let B0=P[Y0],S0=V[Y0];if(B0!==null&&S0!==void 0)S0.update(B0,Z0,X||H)}if(b0)b0(s,Z0);if(Z0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:Z0});F=null}let d0=new nH;d0.setAnimationLoop(s0),this.setAnimationLoop=function(s){b0=s},this.dispose=function(){}}}var A7=new X6,cE=new p0;function nE(J,Q){function $(O,N){if(O.matrixAutoUpdate===!0)O.updateMatrix();N.value.copy(O.matrix)}function W(O,N){if(N.color.getRGB(O.fogColor.value,S$(J)),N.isFog)O.fogNear.value=N.near,O.fogFar.value=N.far;else if(N.isFogExp2)O.fogDensity.value=N.density}function Z(O,N,z,R,V){if(N.isMeshBasicMaterial)H(O,N);else if(N.isMeshLambertMaterial)H(O,N);else if(N.isMeshToonMaterial)H(O,N),E(O,N);else if(N.isMeshPhongMaterial)H(O,N),G(O,N);else if(N.isMeshStandardMaterial){if(H(O,N),q(O,N),N.isMeshPhysicalMaterial)F(O,N,V)}else if(N.isMeshMatcapMaterial)H(O,N),M(O,N);else if(N.isMeshDepthMaterial)H(O,N);else if(N.isMeshDistanceMaterial)H(O,N),k(O,N);else if(N.isMeshNormalMaterial)H(O,N);else if(N.isLineBasicMaterial){if(Y(O,N),N.isLineDashedMaterial)K(O,N)}else if(N.isPointsMaterial)X(O,N,z,R);else if(N.isSpriteMaterial)U(O,N);else if(N.isShadowMaterial)O.color.value.copy(N.color),O.opacity.value=N.opacity;else if(N.isShaderMaterial)N.uniformsNeedUpdate=!1}function H(O,N){if(O.opacity.value=N.opacity,N.color)O.diffuse.value.copy(N.color);if(N.emissive)O.emissive.value.copy(N.emissive).multiplyScalar(N.emissiveIntensity);if(N.map)O.map.value=N.map,$(N.map,O.mapTransform);if(N.alphaMap)O.alphaMap.value=N.alphaMap,$(N.alphaMap,O.alphaMapTransform);if(N.bumpMap){if(O.bumpMap.value=N.bumpMap,$(N.bumpMap,O.bumpMapTransform),O.bumpScale.value=N.bumpScale,N.side===b8)O.bumpScale.value*=-1}if(N.normalMap){if(O.normalMap.value=N.normalMap,$(N.normalMap,O.normalMapTransform),O.normalScale.value.copy(N.normalScale),N.side===b8)O.normalScale.value.negate()}if(N.displacementMap)O.displacementMap.value=N.displacementMap,$(N.displacementMap,O.displacementMapTransform),O.displacementScale.value=N.displacementScale,O.displacementBias.value=N.displacementBias;if(N.emissiveMap)O.emissiveMap.value=N.emissiveMap,$(N.emissiveMap,O.emissiveMapTransform);if(N.specularMap)O.specularMap.value=N.specularMap,$(N.specularMap,O.specularMapTransform);if(N.alphaTest>0)O.alphaTest.value=N.alphaTest;let z=Q.get(N),R=z.envMap,V=z.envMapRotation;if(R){if(O.envMap.value=R,A7.copy(V),A7.x*=-1,A7.y*=-1,A7.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1)A7.y*=-1,A7.z*=-1;O.envMapRotation.value.setFromMatrix4(cE.makeRotationFromEuler(A7)),O.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,O.reflectivity.value=N.reflectivity,O.ior.value=N.ior,O.refractionRatio.value=N.refractionRatio}if(N.lightMap)O.lightMap.value=N.lightMap,O.lightMapIntensity.value=N.lightMapIntensity,$(N.lightMap,O.lightMapTransform);if(N.aoMap)O.aoMap.value=N.aoMap,O.aoMapIntensity.value=N.aoMapIntensity,$(N.aoMap,O.aoMapTransform)}function Y(O,N){if(O.diffuse.value.copy(N.color),O.opacity.value=N.opacity,N.map)O.map.value=N.map,$(N.map,O.mapTransform)}function K(O,N){O.dashSize.value=N.dashSize,O.totalSize.value=N.dashSize+N.gapSize,O.scale.value=N.scale}function X(O,N,z,R){if(O.diffuse.value.copy(N.color),O.opacity.value=N.opacity,O.size.value=N.size*z,O.scale.value=R*0.5,N.map)O.map.value=N.map,$(N.map,O.uvTransform);if(N.alphaMap)O.alphaMap.value=N.alphaMap,$(N.alphaMap,O.alphaMapTransform);if(N.alphaTest>0)O.alphaTest.value=N.alphaTest}function U(O,N){if(O.diffuse.value.copy(N.color),O.opacity.value=N.opacity,O.rotation.value=N.rotation,N.map)O.map.value=N.map,$(N.map,O.mapTransform);if(N.alphaMap)O.alphaMap.value=N.alphaMap,$(N.alphaMap,O.alphaMapTransform);if(N.alphaTest>0)O.alphaTest.value=N.alphaTest}function G(O,N){O.specular.value.copy(N.specular),O.shininess.value=Math.max(N.shininess,0.0001)}function E(O,N){if(N.gradientMap)O.gradientMap.value=N.gradientMap}function q(O,N){if(O.metalness.value=N.metalness,N.metalnessMap)O.metalnessMap.value=N.metalnessMap,$(N.metalnessMap,O.metalnessMapTransform);if(O.roughness.value=N.roughness,N.roughnessMap)O.roughnessMap.value=N.roughnessMap,$(N.roughnessMap,O.roughnessMapTransform);if(N.envMap)O.envMapIntensity.value=N.envMapIntensity}function F(O,N,z){if(O.ior.value=N.ior,N.sheen>0){if(O.sheenColor.value.copy(N.sheenColor).multiplyScalar(N.sheen),O.sheenRoughness.value=N.sheenRoughness,N.sheenColorMap)O.sheenColorMap.value=N.sheenColorMap,$(N.sheenColorMap,O.sheenColorMapTransform);if(N.sheenRoughnessMap)O.sheenRoughnessMap.value=N.sheenRoughnessMap,$(N.sheenRoughnessMap,O.sheenRoughnessMapTransform)}if(N.clearcoat>0){if(O.clearcoat.value=N.clearcoat,O.clearcoatRoughness.value=N.clearcoatRoughness,N.clearcoatMap)O.clearcoatMap.value=N.clearcoatMap,$(N.clearcoatMap,O.clearcoatMapTransform);if(N.clearcoatRoughnessMap)O.clearcoatRoughnessMap.value=N.clearcoatRoughnessMap,$(N.clearcoatRoughnessMap,O.clearcoatRoughnessMapTransform);if(N.clearcoatNormalMap){if(O.clearcoatNormalMap.value=N.clearcoatNormalMap,$(N.clearcoatNormalMap,O.clearcoatNormalMapTransform),O.clearcoatNormalScale.value.copy(N.clearcoatNormalScale),N.side===b8)O.clearcoatNormalScale.value.negate()}}if(N.dispersion>0)O.dispersion.value=N.dispersion;if(N.iridescence>0){if(O.iridescence.value=N.iridescence,O.iridescenceIOR.value=N.iridescenceIOR,O.iridescenceThicknessMinimum.value=N.iridescenceThicknessRange[0],O.iridescenceThicknessMaximum.value=N.iridescenceThicknessRange[1],N.iridescenceMap)O.iridescenceMap.value=N.iridescenceMap,$(N.iridescenceMap,O.iridescenceMapTransform);if(N.iridescenceThicknessMap)O.iridescenceThicknessMap.value=N.iridescenceThicknessMap,$(N.iridescenceThicknessMap,O.iridescenceThicknessMapTransform)}if(N.transmission>0){if(O.transmission.value=N.transmission,O.transmissionSamplerMap.value=z.texture,O.transmissionSamplerSize.value.set(z.width,z.height),N.transmissionMap)O.transmissionMap.value=N.transmissionMap,$(N.transmissionMap,O.transmissionMapTransform);if(O.thickness.value=N.thickness,N.thicknessMap)O.thicknessMap.value=N.thicknessMap,$(N.thicknessMap,O.thicknessMapTransform);O.attenuationDistance.value=N.attenuationDistance,O.attenuationColor.value.copy(N.attenuationColor)}if(N.anisotropy>0){if(O.anisotropyVector.value.set(N.anisotropy*Math.cos(N.anisotropyRotation),N.anisotropy*Math.sin(N.anisotropyRotation)),N.anisotropyMap)O.anisotropyMap.value=N.anisotropyMap,$(N.anisotropyMap,O.anisotropyMapTransform)}if(O.specularIntensity.value=N.specularIntensity,O.specularColor.value.copy(N.specularColor),N.specularColorMap)O.specularColorMap.value=N.specularColorMap,$(N.specularColorMap,O.specularColorMapTransform);if(N.specularIntensityMap)O.specularIntensityMap.value=N.specularIntensityMap,$(N.specularIntensityMap,O.specularIntensityMapTransform)}function M(O,N){if(N.matcap)O.matcap.value=N.matcap}function k(O,N){let z=Q.get(N).light;O.referencePosition.value.setFromMatrixPosition(z.matrixWorld),O.nearDistance.value=z.shadow.camera.near,O.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:Z}}function sE(J,Q,$,W){let Z={},H={},Y=[],K=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function X(z,R){let V=R.program;W.uniformBlockBinding(z,V)}function U(z,R){let V=Z[z.id];if(V===void 0)M(z),V=G(z),Z[z.id]=V,z.addEventListener("dispose",O);let P=R.program;W.updateUBOMapping(z,P);let _=Q.render.frame;if(H[z.id]!==_)q(z),H[z.id]=_}function G(z){let R=E();z.__bindingPointIndex=R;let V=J.createBuffer(),P=z.__size,_=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,V),J.bufferData(J.UNIFORM_BUFFER,P,_),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,R,V),V}function E(){for(let z=0;z<K;z++)if(Y.indexOf(z)===-1)return Y.push(z),z;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function q(z){let R=Z[z.id],V=z.uniforms,P=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,R);for(let _=0,I=V.length;_<I;_++){let b=Array.isArray(V[_])?V[_]:[V[_]];for(let L=0,C=b.length;L<C;L++){let j=b[L];if(F(j,_,L,P)===!0){let n=j.__offset,o=Array.isArray(j.value)?j.value:[j.value],v=0;for(let y=0;y<o.length;y++){let g=o[y],l=k(g);if(typeof g==="number"||typeof g==="boolean")j.__data[0]=g,J.bufferSubData(J.UNIFORM_BUFFER,n+v,j.__data);else if(g.isMatrix3)j.__data[0]=g.elements[0],j.__data[1]=g.elements[1],j.__data[2]=g.elements[2],j.__data[3]=0,j.__data[4]=g.elements[3],j.__data[5]=g.elements[4],j.__data[6]=g.elements[5],j.__data[7]=0,j.__data[8]=g.elements[6],j.__data[9]=g.elements[7],j.__data[10]=g.elements[8],j.__data[11]=0;else g.toArray(j.__data,v),v+=l.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,n,j.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function F(z,R,V,P){let _=z.value,I=R+"_"+V;if(P[I]===void 0){if(typeof _==="number"||typeof _==="boolean")P[I]=_;else P[I]=_.clone();return!0}else{let b=P[I];if(typeof _==="number"||typeof _==="boolean"){if(b!==_)return P[I]=_,!0}else if(b.equals(_)===!1)return b.copy(_),!0}return!1}function M(z){let R=z.uniforms,V=0,P=16;for(let I=0,b=R.length;I<b;I++){let L=Array.isArray(R[I])?R[I]:[R[I]];for(let C=0,j=L.length;C<j;C++){let n=L[C],o=Array.isArray(n.value)?n.value:[n.value];for(let v=0,y=o.length;v<y;v++){let g=o[v],l=k(g),p=V%P,r=p%l.boundary,$0=p+r;if(V+=r,$0!==0&&P-$0<l.storage)V+=P-$0;n.__data=new Float32Array(l.storage/Float32Array.BYTES_PER_ELEMENT),n.__offset=V,V+=l.storage}}}let _=V%P;if(_>0)V+=P-_;return z.__size=V,z.__cache={},this}function k(z){let R={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")R.boundary=4,R.storage=4;else if(z.isVector2)R.boundary=8,R.storage=8;else if(z.isVector3||z.isColor)R.boundary=16,R.storage=12;else if(z.isVector4)R.boundary=16,R.storage=16;else if(z.isMatrix3)R.boundary=48,R.storage=48;else if(z.isMatrix4)R.boundary=64,R.storage=64;else if(z.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",z);return R}function O(z){let R=z.target;R.removeEventListener("dispose",O);let V=Y.indexOf(R.__bindingPointIndex);Y.splice(V,1),J.deleteBuffer(Z[R.id]),delete Z[R.id],delete H[R.id]}function N(){for(let z in Z)J.deleteBuffer(Z[z]);Y=[],Z={},H={}}return{bind:X,update:U,dispose:N}}class UW{constructor(J={}){let{canvas:Q=EH(),context:$=null,depth:W=!0,stencil:Z=!1,alpha:H=!1,antialias:Y=!1,premultipliedAlpha:K=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:E=!1}=J;this.isWebGLRenderer=!0;let q;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");q=$.getContextAttributes().alpha}else q=H;let F=new Uint32Array(4),M=new Int32Array(4),k=null,O=null,N=[],z=[];this.domElement=Q,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=x6,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,V=!1;this._outputColorSpace=B6;let P=0,_=0,I=null,b=-1,L=null,C=new t0,j=new t0,n=null,o=new I0(0),v=0,y=Q.width,g=Q.height,l=1,p=null,r=null,$0=new t0(0,0,y,g),q0=new t0(0,0,y,g),b0=!1,s0=new H1,d0=!1,s=!1,Z0=new p0,Y0=new A,B0=new t0,S0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w0=!1;function q8(){return I===null?l:1}let T=$;function X8(B,f){return Q.getContext(B,f)}try{let B={alpha:!0,depth:W,stencil:Z,antialias:Y,premultipliedAlpha:K,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${NZ}`);if(Q.addEventListener("webglcontextlost",X0,!1),Q.addEventListener("webglcontextrestored",W0,!1),Q.addEventListener("webglcontextcreationerror",F0,!1),T===null){if(T=X8("webgl2",B),T===null)if(X8("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let x0,j0,D0,U0,R0,L0,J8,c0,W8,w,D,x,c,i,u,N0,t,k0,P0,e,K0,z0,_0,H0;function y0(){if(x0=new EG(T),x0.init(),z0=new dE(T,x0),j0=new ZG(T,x0,J,z0),D0=new pE(T,x0),j0.reversedDepthBuffer&&E)D0.buffers.depth.setReversed(!0);U0=new OG(T),R0=new IE,L0=new lE(T,x0,D0,R0,j0,z0,U0),J8=new YG(R),c0=new GG(R),W8=new LK(T),_0=new $G(T,W8),w=new qG(T,W8,U0,_0),D=new RG(T,w,W8,U0),P0=new FG(T,j0,L0),N0=new HG(R0),x=new wE(R,J8,c0,x0,j0,_0,N0),c=new nE(R,R0),i=new TE,u=new fE(x0),k0=new QG(R,J8,c0,D0,D,q,K),t=new xE(R,D,j0),H0=new sE(T,U0,j0,D0),e=new WG(T,x0,U0),K0=new NG(T,x0,U0),U0.programs=x.programs,R.capabilities=j0,R.extensions=x0,R.properties=R0,R.renderLists=i,R.shadowMap=t,R.state=D0,R.info=U0}y0();let S=new W5(R,T);this.xr=S,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let B=x0.get("WEBGL_lose_context");if(B)B.loseContext()},this.forceContextRestore=function(){let B=x0.get("WEBGL_lose_context");if(B)B.restoreContext()},this.getPixelRatio=function(){return l},this.setPixelRatio=function(B){if(B===void 0)return;l=B,this.setSize(y,g,!1)},this.getSize=function(B){return B.set(y,g)},this.setSize=function(B,f,d=!0){if(S.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(y=B,g=f,Q.width=Math.floor(B*l),Q.height=Math.floor(f*l),d===!0)Q.style.width=B+"px",Q.style.height=f+"px";this.setViewport(0,0,B,f)},this.getDrawingBufferSize=function(B){return B.set(y*l,g*l).floor()},this.setDrawingBufferSize=function(B,f,d){y=B,g=f,l=d,Q.width=Math.floor(B*d),Q.height=Math.floor(f*d),this.setViewport(0,0,B,f)},this.getCurrentViewport=function(B){return B.copy(C)},this.getViewport=function(B){return B.copy($0)},this.setViewport=function(B,f,d,m){if(B.isVector4)$0.set(B.x,B.y,B.z,B.w);else $0.set(B,f,d,m);D0.viewport(C.copy($0).multiplyScalar(l).round())},this.getScissor=function(B){return B.copy(q0)},this.setScissor=function(B,f,d,m){if(B.isVector4)q0.set(B.x,B.y,B.z,B.w);else q0.set(B,f,d,m);D0.scissor(j.copy(q0).multiplyScalar(l).round())},this.getScissorTest=function(){return b0},this.setScissorTest=function(B){D0.setScissorTest(b0=B)},this.setOpaqueSort=function(B){p=B},this.setTransparentSort=function(B){r=B},this.getClearColor=function(B){return B.copy(k0.getClearColor())},this.setClearColor=function(){k0.setClearColor(...arguments)},this.getClearAlpha=function(){return k0.getClearAlpha()},this.setClearAlpha=function(){k0.setClearAlpha(...arguments)},this.clear=function(B=!0,f=!0,d=!0){let m=0;if(B){let h=!1;if(I!==null){let Q0=I.texture.format;h=Q0===mQ||Q0===dQ||Q0===lQ}if(h){let Q0=I.texture.type,E0=Q0===L6||Q0===E9||Q0===a9||Q0===q9||Q0===gQ||Q0===pQ,V0=k0.getClearColor(),M0=k0.getClearAlpha(),v0=V0.r,f0=V0.g,T0=V0.b;if(E0)F[0]=v0,F[1]=f0,F[2]=T0,F[3]=M0,T.clearBufferuiv(T.COLOR,0,F);else M[0]=v0,M[1]=f0,M[2]=T0,M[3]=M0,T.clearBufferiv(T.COLOR,0,M)}else m|=T.COLOR_BUFFER_BIT}if(f)m|=T.DEPTH_BUFFER_BIT;if(d)m|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);T.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Q.removeEventListener("webglcontextlost",X0,!1),Q.removeEventListener("webglcontextrestored",W0,!1),Q.removeEventListener("webglcontextcreationerror",F0,!1),k0.dispose(),i.dispose(),u.dispose(),R0.dispose(),J8.dispose(),c0.dispose(),D.dispose(),_0.dispose(),H0.dispose(),x.dispose(),S.dispose(),S.removeEventListener("sessionstart",F6),S.removeEventListener("sessionend",R6),N7.stop()};function X0(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function W0(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;let B=U0.autoReset,f=t.enabled,d=t.autoUpdate,m=t.needsUpdate,h=t.type;y0(),U0.autoReset=B,t.enabled=f,t.autoUpdate=d,t.needsUpdate=m,t.type=h}function F0(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function J0(B){let f=B.target;f.removeEventListener("dispose",J0),a(f)}function a(B){C0(B),R0.remove(B)}function C0(B){let f=R0.get(B).programs;if(f!==void 0){if(f.forEach(function(d){x.releaseProgram(d)}),B.isShaderMaterial)x.releaseShaderCache(B)}}this.renderBufferDirect=function(B,f,d,m,h,Q0){if(f===null)f=S0;let E0=h.isMesh&&h.matrixWorld.determinant()<0,V0=KY(B,f,d,m,h);D0.setMaterial(m,E0);let M0=d.index,v0=1;if(m.wireframe===!0){if(M0=w.getWireframeAttribute(d),M0===void 0)return;v0=2}let f0=d.drawRange,T0=d.attributes.position,i0=f0.start*v0,H8=(f0.start+f0.count)*v0;if(Q0!==null)i0=Math.max(i0,Q0.start*v0),H8=Math.min(H8,(Q0.start+Q0.count)*v0);if(M0!==null)i0=Math.max(i0,0),H8=Math.min(H8,M0.count);else if(T0!==void 0&&T0!==null)i0=Math.max(i0,0),H8=Math.min(H8,T0.count);let R8=H8-i0;if(R8<0||R8===1/0)return;_0.setup(h,m,V0,d,M0);let G8,K8=e;if(M0!==null)G8=W8.get(M0),K8=K0,K8.setIndex(G8);if(h.isMesh)if(m.wireframe===!0)D0.setLineWidth(m.wireframeLinewidth*q8()),K8.setMode(T.LINES);else K8.setMode(T.TRIANGLES);else if(h.isLine){let A0=m.linewidth;if(A0===void 0)A0=1;if(D0.setLineWidth(A0*q8()),h.isLineSegments)K8.setMode(T.LINES);else if(h.isLineLoop)K8.setMode(T.LINE_LOOP);else K8.setMode(T.LINE_STRIP)}else if(h.isPoints)K8.setMode(T.POINTS);else if(h.isSprite)K8.setMode(T.TRIANGLES);if(h.isBatchedMesh)if(h._multiDrawInstances!==null)Y9("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),K8.renderMultiDrawInstances(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount,h._multiDrawInstances);else if(!x0.get("WEBGL_multi_draw")){let{_multiDrawStarts:A0,_multiDrawCounts:O8,_multiDrawCount:r0}=h,c8=M0?W8.get(M0).bytesPerElement:1,g7=R0.get(m).currentProgram.getUniforms();for(let n8=0;n8<r0;n8++)g7.setValue(T,"_gl_DrawID",n8),K8.render(A0[n8]/c8,O8[n8])}else K8.renderMultiDraw(h._multiDrawStarts,h._multiDrawCounts,h._multiDrawCount);else if(h.isInstancedMesh)K8.renderInstances(i0,R8,h.count);else if(d.isInstancedBufferGeometry){let A0=d._maxInstanceCount!==void 0?d._maxInstanceCount:1/0,O8=Math.min(d.instanceCount,A0);K8.renderInstances(i0,R8,O8)}else K8.render(i0,R8)};function g0(B,f,d){if(B.transparent===!0&&B.side===x8&&B.forceSinglePass===!1)B.side=b8,B.needsUpdate=!0,L1(B,f,d),B.side=J7,B.needsUpdate=!0,L1(B,f,d),B.side=x8;else L1(B,f,d)}this.compile=function(B,f,d=null){if(d===null)d=B;if(O=u.get(d),O.init(f),z.push(O),d.traverseVisible(function(h){if(h.isLight&&h.layers.test(f.layers)){if(O.pushLight(h),h.castShadow)O.pushShadow(h)}}),B!==d)B.traverseVisible(function(h){if(h.isLight&&h.layers.test(f.layers)){if(O.pushLight(h),h.castShadow)O.pushShadow(h)}});O.setupLights();let m=new Set;return B.traverse(function(h){if(!(h.isMesh||h.isPoints||h.isLine||h.isSprite))return;let Q0=h.material;if(Q0)if(Array.isArray(Q0))for(let E0=0;E0<Q0.length;E0++){let V0=Q0[E0];g0(V0,d,h),m.add(V0)}else g0(Q0,d,h),m.add(Q0)}),O=z.pop(),m},this.compileAsync=function(B,f,d=null){let m=this.compile(B,f,d);return new Promise((h)=>{function Q0(){if(m.forEach(function(E0){if(R0.get(E0).currentProgram.isReady())m.delete(E0)}),m.size===0){h(B);return}setTimeout(Q0,10)}if(x0.get("KHR_parallel_shader_compile")!==null)Q0();else setTimeout(Q0,10)})};let Y8=null;function Z8(B){if(Y8)Y8(B)}function F6(){N7.stop()}function R6(){N7.start()}let N7=new nH;if(N7.setAnimationLoop(Z8),typeof self<"u")N7.setContext(self);this.setAnimationLoop=function(B){Y8=B,S.setAnimationLoop(B),B===null?N7.stop():N7.start()},S.addEventListener("sessionstart",F6),S.addEventListener("sessionend",R6),this.render=function(B,f){if(f!==void 0&&f.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(f.parent===null&&f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(S.enabled===!0&&S.isPresenting===!0){if(S.cameraAutoUpdate===!0)S.updateCamera(f);f=S.getCamera()}if(B.isScene===!0)B.onBeforeRender(R,B,f,I);if(O=u.get(B,z.length),O.init(f),z.push(O),Z0.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s0.setFromProjectionMatrix(Z0,C$,f.reversedDepth),s=this.localClippingEnabled,d0=N0.init(this.clippingPlanes,s),k=i.get(B,N.length),k.init(),N.push(k),S.enabled===!0&&S.isPresenting===!0){let Q0=R.xr.getDepthSensingMesh();if(Q0!==null)JQ(Q0,f,-1/0,R.sortObjects)}if(JQ(B,f,0,R.sortObjects),k.finish(),R.sortObjects===!0)k.sort(p,r);if(w0=S.enabled===!1||S.isPresenting===!1||S.hasDepthSensing()===!1,w0)k0.addToRenderList(k,B);if(this.info.render.frame++,d0===!0)N0.beginShadows();let d=O.state.shadowsArray;if(t.render(d,B,f),d0===!0)N0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:m,transmissive:h}=k;if(O.setupLights(),f.isArrayCamera){let Q0=f.cameras;if(h.length>0)for(let E0=0,V0=Q0.length;E0<V0;E0++){let M0=Q0[E0];CW(m,h,B,M0)}if(w0)k0.render(B);for(let E0=0,V0=Q0.length;E0<V0;E0++){let M0=Q0[E0];zW(k,B,M0,M0.viewport)}}else{if(h.length>0)CW(m,h,B,f);if(w0)k0.render(B);zW(k,B,f)}if(I!==null&&_===0)L0.updateMultisampleRenderTarget(I),L0.updateRenderTargetMipmap(I);if(B.isScene===!0)B.onAfterRender(R,B,f);if(_0.resetDefaultState(),b=-1,L=null,z.pop(),z.length>0){if(O=z[z.length-1],d0===!0)N0.setGlobalState(R.clippingPlanes,O.state.camera)}else O=null;if(N.pop(),N.length>0)k=N[N.length-1];else k=null};function JQ(B,f,d,m){if(B.visible===!1)return;if(B.layers.test(f.layers)){if(B.isGroup)d=B.renderOrder;else if(B.isLOD){if(B.autoUpdate===!0)B.update(f)}else if(B.isLight){if(O.pushLight(B),B.castShadow)O.pushShadow(B)}else if(B.isSprite){if(!B.frustumCulled||s0.intersectsSprite(B)){if(m)B0.setFromMatrixPosition(B.matrixWorld).applyMatrix4(Z0);let E0=D.update(B),V0=B.material;if(V0.visible)k.push(B,E0,V0,d,B0.z,null)}}else if(B.isMesh||B.isLine||B.isPoints){if(!B.frustumCulled||s0.intersectsObject(B)){let E0=D.update(B),V0=B.material;if(m){if(B.boundingSphere!==void 0){if(B.boundingSphere===null)B.computeBoundingSphere();B0.copy(B.boundingSphere.center)}else{if(E0.boundingSphere===null)E0.computeBoundingSphere();B0.copy(E0.boundingSphere.center)}B0.applyMatrix4(B.matrixWorld).applyMatrix4(Z0)}if(Array.isArray(V0)){let M0=E0.groups;for(let v0=0,f0=M0.length;v0<f0;v0++){let T0=M0[v0],i0=V0[T0.materialIndex];if(i0&&i0.visible)k.push(B,E0,i0,d,B0.z,T0)}}else if(V0.visible)k.push(B,E0,V0,d,B0.z,null)}}}let Q0=B.children;for(let E0=0,V0=Q0.length;E0<V0;E0++)JQ(Q0[E0],f,d,m)}function zW(B,f,d,m){let{opaque:h,transmissive:Q0,transparent:E0}=B;if(O.setupLightsView(d),d0===!0)N0.setGlobalState(R.clippingPlanes,d);if(m)D0.viewport(C.copy(m));if(h.length>0)D1(h,f,d);if(Q0.length>0)D1(Q0,f,d);if(E0.length>0)D1(E0,f,d);D0.buffers.depth.setTest(!0),D0.buffers.depth.setMask(!0),D0.buffers.color.setMask(!0),D0.setPolygonOffset(!1)}function CW(B,f,d,m){if((d.isScene===!0?d.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[m.id]===void 0)O.state.transmissionRenderTarget[m.id]=new q6(1,1,{generateMipmaps:!0,type:x0.has("EXT_color_buffer_half_float")||x0.has("EXT_color_buffer_float")?z7:L6,minFilter:G6,samples:4,stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:a0.workingColorSpace});let Q0=O.state.transmissionRenderTarget[m.id],E0=m.viewport||C;Q0.setSize(E0.z*R.transmissionResolutionScale,E0.w*R.transmissionResolutionScale);let V0=R.getRenderTarget(),M0=R.getActiveCubeFace(),v0=R.getActiveMipmapLevel();if(R.setRenderTarget(Q0),R.getClearColor(o),v=R.getClearAlpha(),v<1)R.setClearColor(16777215,0.5);if(R.clear(),w0)k0.render(d);let f0=R.toneMapping;R.toneMapping=x6;let T0=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(O.setupLightsView(m),d0===!0)N0.setGlobalState(R.clippingPlanes,m);if(D1(B,d,m),L0.updateMultisampleRenderTarget(Q0),L0.updateRenderTargetMipmap(Q0),x0.has("WEBGL_multisampled_render_to_texture")===!1){let i0=!1;for(let H8=0,R8=f.length;H8<R8;H8++){let G8=f[H8],K8=G8.object,A0=G8.geometry,O8=G8.material,r0=G8.group;if(O8.side===x8&&K8.layers.test(m.layers)){let c8=O8.side;O8.side=b8,O8.needsUpdate=!0,_W(K8,d,m,A0,O8,r0),O8.side=c8,O8.needsUpdate=!0,i0=!0}}if(i0===!0)L0.updateMultisampleRenderTarget(Q0),L0.updateRenderTargetMipmap(Q0)}if(R.setRenderTarget(V0,M0,v0),R.setClearColor(o,v),T0!==void 0)m.viewport=T0;R.toneMapping=f0}function D1(B,f,d){let m=f.isScene===!0?f.overrideMaterial:null;for(let h=0,Q0=B.length;h<Q0;h++){let E0=B[h],V0=E0.object,M0=E0.geometry,v0=E0.group,f0=E0.material;if(f0.allowOverride===!0&&m!==null)f0=m;if(V0.layers.test(d.layers))_W(V0,f,d,M0,f0,v0)}}function _W(B,f,d,m,h,Q0){if(B.onBeforeRender(R,f,d,m,h,Q0),B.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),h.onBeforeRender(R,f,d,m,B,Q0),h.transparent===!0&&h.side===x8&&h.forceSinglePass===!1)h.side=b8,h.needsUpdate=!0,R.renderBufferDirect(d,f,m,h,B,Q0),h.side=J7,h.needsUpdate=!0,R.renderBufferDirect(d,f,m,h,B,Q0),h.side=x8;else R.renderBufferDirect(d,f,m,h,B,Q0);B.onAfterRender(R,f,d,m,h,Q0)}function L1(B,f,d){if(f.isScene!==!0)f=S0;let m=R0.get(B),h=O.state.lights,Q0=O.state.shadowsArray,E0=h.state.version,V0=x.getParameters(B,h.state,Q0,f,d),M0=x.getProgramCacheKey(V0),v0=m.programs;if(m.environment=B.isMeshStandardMaterial?f.environment:null,m.fog=f.fog,m.envMap=(B.isMeshStandardMaterial?c0:J8).get(B.envMap||m.environment),m.envMapRotation=m.environment!==null&&B.envMap===null?f.environmentRotation:B.envMapRotation,v0===void 0)B.addEventListener("dispose",J0),v0=new Map,m.programs=v0;let f0=v0.get(M0);if(f0!==void 0){if(m.currentProgram===f0&&m.lightsStateVersion===E0)return IW(B,V0),f0}else V0.uniforms=x.getUniforms(B),B.onBeforeCompile(V0,R),f0=x.acquireProgram(V0,M0),v0.set(M0,f0),m.uniforms=V0.uniforms;let T0=m.uniforms;if(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)T0.clippingPlanes=N0.uniform;if(IW(B,V0),m.needsLights=UY(B),m.lightsStateVersion=E0,m.needsLights)T0.ambientLightColor.value=h.state.ambient,T0.lightProbe.value=h.state.probe,T0.directionalLights.value=h.state.directional,T0.directionalLightShadows.value=h.state.directionalShadow,T0.spotLights.value=h.state.spot,T0.spotLightShadows.value=h.state.spotShadow,T0.rectAreaLights.value=h.state.rectArea,T0.ltc_1.value=h.state.rectAreaLTC1,T0.ltc_2.value=h.state.rectAreaLTC2,T0.pointLights.value=h.state.point,T0.pointLightShadows.value=h.state.pointShadow,T0.hemisphereLights.value=h.state.hemi,T0.directionalShadowMap.value=h.state.directionalShadowMap,T0.directionalShadowMatrix.value=h.state.directionalShadowMatrix,T0.spotShadowMap.value=h.state.spotShadowMap,T0.spotLightMatrix.value=h.state.spotLightMatrix,T0.spotLightMap.value=h.state.spotLightMap,T0.pointShadowMap.value=h.state.pointShadowMap,T0.pointShadowMatrix.value=h.state.pointShadowMatrix;return m.currentProgram=f0,m.uniformsList=null,f0}function wW(B){if(B.uniformsList===null){let f=B.currentProgram.getUniforms();B.uniformsList=E1.seqWithValue(f.seq,B.uniforms)}return B.uniformsList}function IW(B,f){let d=R0.get(B);d.outputColorSpace=f.outputColorSpace,d.batching=f.batching,d.batchingColor=f.batchingColor,d.instancing=f.instancing,d.instancingColor=f.instancingColor,d.instancingMorph=f.instancingMorph,d.skinning=f.skinning,d.morphTargets=f.morphTargets,d.morphNormals=f.morphNormals,d.morphColors=f.morphColors,d.morphTargetsCount=f.morphTargetsCount,d.numClippingPlanes=f.numClippingPlanes,d.numIntersection=f.numClipIntersection,d.vertexAlphas=f.vertexAlphas,d.vertexTangents=f.vertexTangents,d.toneMapping=f.toneMapping}function KY(B,f,d,m,h){if(f.isScene!==!0)f=S0;L0.resetTextureUnits();let Q0=f.fog,E0=m.isMeshStandardMaterial?f.environment:null,V0=I===null?R.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:g8,M0=(m.isMeshStandardMaterial?c0:J8).get(m.envMap||E0),v0=m.vertexColors===!0&&!!d.attributes.color&&d.attributes.color.itemSize===4,f0=!!d.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),T0=!!d.morphAttributes.position,i0=!!d.morphAttributes.normal,H8=!!d.morphAttributes.color,R8=x6;if(m.toneMapped){if(I===null||I.isXRRenderTarget===!0)R8=R.toneMapping}let G8=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,K8=G8!==void 0?G8.length:0,A0=R0.get(m),O8=O.state.lights;if(d0===!0){if(s===!0||B!==L){let y8=B===L&&m.id===b;N0.setState(m,B,y8)}}let r0=!1;if(m.version===A0.__version){if(A0.needsLights&&A0.lightsStateVersion!==O8.state.version)r0=!0;else if(A0.outputColorSpace!==V0)r0=!0;else if(h.isBatchedMesh&&A0.batching===!1)r0=!0;else if(!h.isBatchedMesh&&A0.batching===!0)r0=!0;else if(h.isBatchedMesh&&A0.batchingColor===!0&&h.colorTexture===null)r0=!0;else if(h.isBatchedMesh&&A0.batchingColor===!1&&h.colorTexture!==null)r0=!0;else if(h.isInstancedMesh&&A0.instancing===!1)r0=!0;else if(!h.isInstancedMesh&&A0.instancing===!0)r0=!0;else if(h.isSkinnedMesh&&A0.skinning===!1)r0=!0;else if(!h.isSkinnedMesh&&A0.skinning===!0)r0=!0;else if(h.isInstancedMesh&&A0.instancingColor===!0&&h.instanceColor===null)r0=!0;else if(h.isInstancedMesh&&A0.instancingColor===!1&&h.instanceColor!==null)r0=!0;else if(h.isInstancedMesh&&A0.instancingMorph===!0&&h.morphTexture===null)r0=!0;else if(h.isInstancedMesh&&A0.instancingMorph===!1&&h.morphTexture!==null)r0=!0;else if(A0.envMap!==M0)r0=!0;else if(m.fog===!0&&A0.fog!==Q0)r0=!0;else if(A0.numClippingPlanes!==void 0&&(A0.numClippingPlanes!==N0.numPlanes||A0.numIntersection!==N0.numIntersection))r0=!0;else if(A0.vertexAlphas!==v0)r0=!0;else if(A0.vertexTangents!==f0)r0=!0;else if(A0.morphTargets!==T0)r0=!0;else if(A0.morphNormals!==i0)r0=!0;else if(A0.morphColors!==H8)r0=!0;else if(A0.toneMapping!==R8)r0=!0;else if(A0.morphTargetsCount!==K8)r0=!0}else r0=!0,A0.__version=m.version;let c8=A0.currentProgram;if(r0===!0)c8=L1(m,f,h);let g7=!1,n8=!1,S9=!1,F8=c8.getUniforms(),e8=A0.uniforms;if(D0.useProgram(c8.program))g7=!0,n8=!0,S9=!0;if(m.id!==b)b=m.id,n8=!0;if(g7||L!==B){if(D0.buffers.depth.getReversed()&&B.reversedDepth!==!0)B._reversedDepth=!0,B.updateProjectionMatrix();F8.setValue(T,"projectionMatrix",B.projectionMatrix),F8.setValue(T,"viewMatrix",B.matrixWorldInverse);let d8=F8.map.cameraPosition;if(d8!==void 0)d8.setValue(T,Y0.setFromMatrixPosition(B.matrixWorld));if(j0.logarithmicDepthBuffer)F8.setValue(T,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)F8.setValue(T,"isOrthographic",B.isOrthographicCamera===!0);if(L!==B)L=B,n8=!0,S9=!0}if(h.isSkinnedMesh){F8.setOptional(T,h,"bindMatrix"),F8.setOptional(T,h,"bindMatrixInverse");let y8=h.skeleton;if(y8){if(y8.boneTexture===null)y8.computeBoneTexture();F8.setValue(T,"boneTexture",y8.boneTexture,L0)}}if(h.isBatchedMesh){if(F8.setOptional(T,h,"batchingTexture"),F8.setValue(T,"batchingTexture",h._matricesTexture,L0),F8.setOptional(T,h,"batchingIdTexture"),F8.setValue(T,"batchingIdTexture",h._indirectTexture,L0),F8.setOptional(T,h,"batchingColorTexture"),h._colorsTexture!==null)F8.setValue(T,"batchingColorTexture",h._colorsTexture,L0)}let J6=d.morphAttributes;if(J6.position!==void 0||J6.normal!==void 0||J6.color!==void 0)P0.update(h,d,c8);if(n8||A0.receiveShadow!==h.receiveShadow)A0.receiveShadow=h.receiveShadow,F8.setValue(T,"receiveShadow",h.receiveShadow);if(m.isMeshGouraudMaterial&&m.envMap!==null)e8.envMap.value=M0,e8.flipEnvMap.value=M0.isCubeTexture&&M0.isRenderTargetTexture===!1?-1:1;if(m.isMeshStandardMaterial&&m.envMap===null&&f.environment!==null)e8.envMapIntensity.value=f.environmentIntensity;if(n8){if(F8.setValue(T,"toneMappingExposure",R.toneMappingExposure),A0.needsLights)XY(e8,S9);if(Q0&&m.fog===!0)c.refreshFogUniforms(e8,Q0);c.refreshMaterialUniforms(e8,m,l,g,O.state.transmissionRenderTarget[B.id]),E1.upload(T,wW(A0),e8,L0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)E1.upload(T,wW(A0),e8,L0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)F8.setValue(T,"center",h.center);if(F8.setValue(T,"modelViewMatrix",h.modelViewMatrix),F8.setValue(T,"normalMatrix",h.normalMatrix),F8.setValue(T,"modelMatrix",h.matrixWorld),m.isShaderMaterial||m.isRawShaderMaterial){let y8=m.uniformsGroups;for(let d8=0,QQ=y8.length;d8<QQ;d8++){let O7=y8[d8];H0.update(O7,c8),H0.bind(O7,c8)}}return c8}function XY(B,f){B.ambientLightColor.needsUpdate=f,B.lightProbe.needsUpdate=f,B.directionalLights.needsUpdate=f,B.directionalLightShadows.needsUpdate=f,B.pointLights.needsUpdate=f,B.pointLightShadows.needsUpdate=f,B.spotLights.needsUpdate=f,B.spotLightShadows.needsUpdate=f,B.rectAreaLights.needsUpdate=f,B.hemisphereLights.needsUpdate=f}function UY(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(B,f,d){let m=R0.get(B);if(m.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;R0.get(B.texture).__webglTexture=f,R0.get(B.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:d,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,f){let d=R0.get(B);d.__webglFramebuffer=f,d.__useDefaultFramebuffer=f===void 0};let GY=T.createFramebuffer();this.setRenderTarget=function(B,f=0,d=0){I=B,P=f,_=d;let m=!0,h=null,Q0=!1,E0=!1;if(B){let M0=R0.get(B);if(M0.__useDefaultFramebuffer!==void 0)D0.bindFramebuffer(T.FRAMEBUFFER,null),m=!1;else if(M0.__webglFramebuffer===void 0)L0.setupRenderTarget(B);else if(M0.__hasExternalTextures)L0.rebindTextures(B,R0.get(B.texture).__webglTexture,R0.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let T0=B.depthTexture;if(M0.__boundDepthTexture!==T0){if(T0!==null&&R0.has(T0)&&(B.width!==T0.image.width||B.height!==T0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L0.setupDepthRenderbuffer(B)}}let v0=B.texture;if(v0.isData3DTexture||v0.isDataArrayTexture||v0.isCompressedArrayTexture)E0=!0;let f0=R0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget){if(Array.isArray(f0[f]))h=f0[f][d];else h=f0[f];Q0=!0}else if(B.samples>0&&L0.useMultisampledRTT(B)===!1)h=R0.get(B).__webglMultisampledFramebuffer;else if(Array.isArray(f0))h=f0[d];else h=f0;C.copy(B.viewport),j.copy(B.scissor),n=B.scissorTest}else C.copy($0).multiplyScalar(l).floor(),j.copy(q0).multiplyScalar(l).floor(),n=b0;if(d!==0)h=GY;if(D0.bindFramebuffer(T.FRAMEBUFFER,h)&&m)D0.drawBuffers(B,h);if(D0.viewport(C),D0.scissor(j),D0.setScissorTest(n),Q0){let M0=R0.get(B.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+f,M0.__webglTexture,d)}else if(E0){let M0=f;for(let v0=0;v0<B.textures.length;v0++){let f0=R0.get(B.textures[v0]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+v0,f0.__webglTexture,d,M0)}}else if(B!==null&&d!==0){let M0=R0.get(B.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,M0.__webglTexture,d)}b=-1},this.readRenderTargetPixels=function(B,f,d,m,h,Q0,E0,V0=0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let M0=R0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&E0!==void 0)M0=M0[E0];if(M0){D0.bindFramebuffer(T.FRAMEBUFFER,M0);try{let v0=B.textures[V0],f0=v0.format,T0=v0.type;if(!j0.textureFormatReadable(f0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j0.textureTypeReadable(T0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(f>=0&&f<=B.width-m&&(d>=0&&d<=B.height-h)){if(B.textures.length>1)T.readBuffer(T.COLOR_ATTACHMENT0+V0);T.readPixels(f,d,m,h,z0.convert(f0),z0.convert(T0),Q0)}}finally{let v0=I!==null?R0.get(I).__webglFramebuffer:null;D0.bindFramebuffer(T.FRAMEBUFFER,v0)}}},this.readRenderTargetPixelsAsync=async function(B,f,d,m,h,Q0,E0,V0=0){if(!(B&&B.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let M0=R0.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&E0!==void 0)M0=M0[E0];if(M0)if(f>=0&&f<=B.width-m&&(d>=0&&d<=B.height-h)){D0.bindFramebuffer(T.FRAMEBUFFER,M0);let v0=B.textures[V0],f0=v0.format,T0=v0.type;if(!j0.textureFormatReadable(f0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j0.textureTypeReadable(T0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let i0=T.createBuffer();if(T.bindBuffer(T.PIXEL_PACK_BUFFER,i0),T.bufferData(T.PIXEL_PACK_BUFFER,Q0.byteLength,T.STREAM_READ),B.textures.length>1)T.readBuffer(T.COLOR_ATTACHMENT0+V0);T.readPixels(f,d,m,h,z0.convert(f0),z0.convert(T0),0);let H8=I!==null?R0.get(I).__webglFramebuffer:null;D0.bindFramebuffer(T.FRAMEBUFFER,H8);let R8=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await qH(T,R8,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,i0),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Q0),T.deleteBuffer(i0),T.deleteSync(R8),Q0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,f=null,d=0){let m=Math.pow(2,-d),h=Math.floor(B.image.width*m),Q0=Math.floor(B.image.height*m),E0=f!==null?f.x:0,V0=f!==null?f.y:0;L0.setTexture2D(B,0),T.copyTexSubImage2D(T.TEXTURE_2D,d,0,0,E0,V0,h,Q0),D0.unbindTexture()};let EY=T.createFramebuffer(),qY=T.createFramebuffer();if(this.copyTextureToTexture=function(B,f,d=null,m=null,h=0,Q0=null){if(Q0===null)if(h!==0)Y9("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q0=h,h=0;else Q0=0;let E0,V0,M0,v0,f0,T0,i0,H8,R8,G8=B.isCompressedTexture?B.mipmaps[Q0]:B.image;if(d!==null)E0=d.max.x-d.min.x,V0=d.max.y-d.min.y,M0=d.isBox3?d.max.z-d.min.z:1,v0=d.min.x,f0=d.min.y,T0=d.isBox3?d.min.z:0;else{let J6=Math.pow(2,-h);if(E0=Math.floor(G8.width*J6),V0=Math.floor(G8.height*J6),B.isDataArrayTexture)M0=G8.depth;else if(B.isData3DTexture)M0=Math.floor(G8.depth*J6);else M0=1;v0=0,f0=0,T0=0}if(m!==null)i0=m.x,H8=m.y,R8=m.z;else i0=0,H8=0,R8=0;let K8=z0.convert(f.format),A0=z0.convert(f.type),O8;if(f.isData3DTexture)L0.setTexture3D(f,0),O8=T.TEXTURE_3D;else if(f.isDataArrayTexture||f.isCompressedArrayTexture)L0.setTexture2DArray(f,0),O8=T.TEXTURE_2D_ARRAY;else L0.setTexture2D(f,0),O8=T.TEXTURE_2D;T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,f.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,f.unpackAlignment);let r0=T.getParameter(T.UNPACK_ROW_LENGTH),c8=T.getParameter(T.UNPACK_IMAGE_HEIGHT),g7=T.getParameter(T.UNPACK_SKIP_PIXELS),n8=T.getParameter(T.UNPACK_SKIP_ROWS),S9=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,G8.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,G8.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,v0),T.pixelStorei(T.UNPACK_SKIP_ROWS,f0),T.pixelStorei(T.UNPACK_SKIP_IMAGES,T0);let F8=B.isDataArrayTexture||B.isData3DTexture,e8=f.isDataArrayTexture||f.isData3DTexture;if(B.isDepthTexture){let J6=R0.get(B),y8=R0.get(f),d8=R0.get(J6.__renderTarget),QQ=R0.get(y8.__renderTarget);D0.bindFramebuffer(T.READ_FRAMEBUFFER,d8.__webglFramebuffer),D0.bindFramebuffer(T.DRAW_FRAMEBUFFER,QQ.__webglFramebuffer);for(let O7=0;O7<M0;O7++){if(F8)T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,R0.get(B).__webglTexture,h,T0+O7),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,R0.get(f).__webglTexture,Q0,R8+O7);T.blitFramebuffer(v0,f0,E0,V0,i0,H8,E0,V0,T.DEPTH_BUFFER_BIT,T.NEAREST)}D0.bindFramebuffer(T.READ_FRAMEBUFFER,null),D0.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(h!==0||B.isRenderTargetTexture||R0.has(B)){let J6=R0.get(B),y8=R0.get(f);D0.bindFramebuffer(T.READ_FRAMEBUFFER,EY),D0.bindFramebuffer(T.DRAW_FRAMEBUFFER,qY);for(let d8=0;d8<M0;d8++){if(F8)T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,J6.__webglTexture,h,T0+d8);else T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,J6.__webglTexture,h);if(e8)T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,y8.__webglTexture,Q0,R8+d8);else T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,y8.__webglTexture,Q0);if(h!==0)T.blitFramebuffer(v0,f0,E0,V0,i0,H8,E0,V0,T.COLOR_BUFFER_BIT,T.NEAREST);else if(e8)T.copyTexSubImage3D(O8,Q0,i0,H8,R8+d8,v0,f0,E0,V0);else T.copyTexSubImage2D(O8,Q0,i0,H8,v0,f0,E0,V0)}D0.bindFramebuffer(T.READ_FRAMEBUFFER,null),D0.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(e8)if(B.isDataTexture||B.isData3DTexture)T.texSubImage3D(O8,Q0,i0,H8,R8,E0,V0,M0,K8,A0,G8.data);else if(f.isCompressedArrayTexture)T.compressedTexSubImage3D(O8,Q0,i0,H8,R8,E0,V0,M0,K8,G8.data);else T.texSubImage3D(O8,Q0,i0,H8,R8,E0,V0,M0,K8,A0,G8);else if(B.isDataTexture)T.texSubImage2D(T.TEXTURE_2D,Q0,i0,H8,E0,V0,K8,A0,G8.data);else if(B.isCompressedTexture)T.compressedTexSubImage2D(T.TEXTURE_2D,Q0,i0,H8,G8.width,G8.height,K8,G8.data);else T.texSubImage2D(T.TEXTURE_2D,Q0,i0,H8,E0,V0,K8,A0,G8);if(T.pixelStorei(T.UNPACK_ROW_LENGTH,r0),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,c8),T.pixelStorei(T.UNPACK_SKIP_PIXELS,g7),T.pixelStorei(T.UNPACK_SKIP_ROWS,n8),T.pixelStorei(T.UNPACK_SKIP_IMAGES,S9),Q0===0&&f.generateMipmaps)T.generateMipmap(O8);D0.unbindTexture()},this.initRenderTarget=function(B){if(R0.get(B).__webglFramebuffer===void 0)L0.setupRenderTarget(B)},this.initTexture=function(B){if(B.isCubeTexture)L0.setTextureCube(B,0);else if(B.isData3DTexture)L0.setTexture3D(B,0);else if(B.isDataArrayTexture||B.isCompressedArrayTexture)L0.setTexture2DArray(B,0);else L0.setTexture2D(B,0);D0.unbindTexture()},this.resetState=function(){P=0,_=0,I=null,D0.reset(),_0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return C$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=a0._getDrawingBufferColorSpace(J),Q.unpackColorSpace=a0._getUnpackColorSpace()}}var oE=[[0,0],[0,-185],[61,-370],[270,-540],[320,-682],[256,-828],[299,-945],[499,-1000],[692,-883],[722,-710],[636,-550],[743,-372],[943,-272],[993,-99],[838,52],[587,151],[450,300],[274,385],[80,302],[0,152]],gJ=new I7(oE.map(([J,Q])=>new A(J,0,Q)),!0);gJ.arcLengthDivisions=5000;var E8=Math.round(gJ.getLength()),v7=7.35,y7=8,_6=(J)=>Math.atan2(Math.sin(J),Math.cos(J)),P8=(J,Q,$)=>Math.max(Q,Math.min(J,$)),q1=Array.from({length:E8},(J,Q)=>{let $=gJ.getPointAt(Q/E8),W=gJ.getTangentAt(Q/E8);return{x:$.x,z:$.z,yaw:Math.atan2(W.x,-W.z)}});for(let J=0;J<E8;J++)q1[J].k=_6(q1[(J+5)%E8].yaw-q1[(J+E8-5)%E8].yaw)/10;function D8(J,Q=0){let $=(J%E8+E8)%E8,W=Math.floor($),Z=$-W,H=q1[W],Y=q1[(W+1)%E8],K=H.yaw+Z*_6(Y.yaw-H.yaw);return{x:H.x+(Y.x-H.x)*Z+Q*Math.cos(K),z:H.z+(Y.z-H.z)*Z+Q*Math.sin(K),yaw:K,k:H.k+Z*(Y.k-H.k)}}var C6=[2290,2640],_9=(J)=>P8(Math.min(J-C6[0],C6[1]-J)/14,0,1);var Z5=`
varying vec3 dir;
void main(){
  dir=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
  gl_Position.z=gl_Position.w;
}`,H5=`
varying vec3 dir;
uniform sampler2D skyline, storms;
uniform float time, flash;
void main(){
  vec3 r=normalize(dir);
  float u=atan(r.x,-r.z)/6.283185+.50;
  float y=asin(clamp(r.y,-1.,1.));
  vec2 cityUV=vec2(u+.006, (y+.024)*.967+.025);
  vec3 city=texture2D(skyline,cityUV).rgb;
  float skylineWeight=smoothstep(.30,.43,cityUV.x)*(1.-smoothstep(.75,.84,cityUV.x));
  float farBank=1.-smoothstep(.21,.43,cityUV.x)+smoothstep(.79,.97,cityUV.x);
  vec3 cloud=texture2D(storms,vec2(u-.1+time*.00045,clamp(y*.73+.07,0.,1.))).rgb;
  float density=smoothstep(.44,.97,cloud.r);
  vec3 sky=mix(vec3(.008,.018,.045),vec3(.086,.167,.292),density)*(.28+.72*exp(-y*3.));
  sky+=vec3(.018,.039,.079)*exp(-abs(y)*7.);
  sky+=vec3(.32,.57,.77)*flash*density;
  float windows=smoothstep(.42,.87,max(city.r,city.b))*smoothstep(.36,.72,max(city.g,city.r));
  vec3 buildings=pow(city,vec3(3.25,2.95,2.50))*vec3(.34,.39,.62);
  buildings+=pow(city,vec3(4.))*windows*1.21;
  buildings=mix(buildings*vec3(.084,.132,.3),buildings,skylineWeight);
  float mask=clamp((city.g-.42)*3.+.8*windows+(1.-smoothstep(.04,.12,city.r)),0.,1.)*(1.-smoothstep(.27,.42,y));
  vec3 col=mix(sky,buildings,mix(1.-smoothstep(.01,.185,y),1.,mask)*(.82+.18*skylineWeight));
  col=mix(col,sky,farBank*smoothstep(.035,.22,y)*.9);
  col=mix(col,vec3(.04,.086,.15),.27*exp(-abs(y)*3.));
  if(y<-.018){
    float depth=-.04/y;
    float ripple=texture2D(storms,vec2(u*14.,fract(depth*2.+time*.056))).r;
    vec3 river=texture2D(skyline,vec2(cityUV.x+.005*(ripple-.55),.04-y*.94)).rgb;
    river=pow(river,vec3(3.8))*vec3(.26,.36,.58)*max(.06,ripple*1.8-.69);
    col=mix(col,river+vec3(.008,.018,.032),smoothstep(.018,.029,-y));
  }
  gl_FragColor=vec4(col,1.);
}`,Y5=`
varying vec2 path;
varying vec3 pos;
void main(){
 path=uv;pos=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,K5=`
uniform sampler2D reflected, asphalt;
uniform float time, wet, brake, flash, carLength;
uniform vec2 tunnel, screen, carPos, heading;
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
 vec2 perturb=(noise*(1.55-.9*water)+waves*.18*wet)*vec2(.057,.278);
 float fresnel=pow(1.-clamp(ray.y/dist,0.,1.),3.);
 vec2 suv=vec2(uv.x,1.-uv.y)+perturb;
 vec2 blur=vec2(.001,.002+.011*(1.-water));
 vec3 mirror=texture2D(reflected,suv).rgb*.31;
 mirror+=.22*(texture2D(reflected,suv+blur).rgb+texture2D(reflected,suv-blur).rgb);
 mirror+=.125*(texture2D(reflected,suv+blur*2.6).rgb+texture2D(reflected,suv-blur*2.6).rgb);
 float x=abs(path.x);
 float outside=stripe(x-6.66,.084);
 float dash=stripe(x-2.24,.075)*(1.-smoothstep(3.2,3.32,mod(path.y+1.35,9.)));
 float grid=step(.5,fract(path.x*.95+.5*floor(path.y*1.9)))*step(path.y,1.58);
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
 gl_FragColor=vec4(col,1.);
}`,X5=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,U5=`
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
void main(){
 vec2 centered=vUv-.5;
 float edge=dot(centered,centered);
 vec3 rain=drops(vUv,15.,2.)+drops(vUv,32.,0.);
 rain*=wet*smoothstep(.012,.33,edge);
 vec2 uv=vUv+rain.xy*.44;
 vec3 col=texture2D(image,uv).rgb;
 float f=clamp(speed*speed*edge*.11+shake*.009,0.,.041);
 vec3 smear=texture2D(image,uv-centered*f).rgb+texture2D(image,uv-centered*f*.5).rgb;
 col=mix(col,smear*.5,min(.65,30.*f));
 col+=texture2D(soft,uv,-.5).rgb*.31+texture2D(soft,uv,1.6).rgb*.35;
 col+=vec3(.045,.07,.10)*rain.z*(.55+rain.y*13.);
 col*=1.18-.94*edge;
 col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);
 col=pow(max(vec3(0.),col),vec3(.48,.465,.45));
 col+=.017*(hash(gl_FragCoord.xy+fract(time))-.5);
 gl_FragColor=vec4(col,1.);
}`,G5=`
uniform sampler2D image;
varying vec2 vUv;
void main(){
 vec2 offset=.65/vec2(textureSize(image,0));
 vec3 b=texture2D(image,vUv+offset).rgb+texture2D(image,vUv-offset).rgb;
 b+=texture2D(image,vUv+offset*vec2(-1.,1.)).rgb+texture2D(image,vUv+offset*vec2(1.,-1.)).rgb;
 gl_FragColor=vec4(max(vec3(0.),b*.25-.68),1.);
}`;function E5(){let J=document.createElement("canvas");J.width=J.height=128;let Q=J.getContext("2d"),$=Q.createRadialGradient(64,64,0,64,64,64);for(let[W,Z]of[[0,1],[0.07,0.87],[0.14,0.48],[0.25,0.26],[0.5,0.08],[1,0]])$.addColorStop(W,"rgba(255,255,255,"+Z+")");return Q.fillStyle=$,Q.fillRect(0,0,128,128),new Y1(J)}function iE(J){let Q=document.createElement("canvas");Q.width=1024,Q.height=160;let $=Q.getContext("2d");$.fillStyle="#081723",$.fillRect(0,0,1024,160),$.fillStyle="#7beefa",$.fillRect(0,153,1024,7),$.font="94px Russo",$.textAlign="center",$.fillText(J?"SECTOR   0"+(J+1):"FINISH",512,116);for(let W=0;W<4;W++)for(let Z of[-1,1])$.save(),$.translate(512+Z*(314+42*W),80),$.scale(-Z,1),$.fillStyle=W<2?"#7beefa":"#eefaff",$.beginPath(),$.moveTo(-29,-42),$.lineTo(-7,-42),$.lineTo(25,0),$.lineTo(-7,42),$.lineTo(-29,42),$.lineTo(2,0),$.fill(),$.restore();return new Y1(Q)}function q5(J,Q,$){let W=new N8(new K1(700,64,32),new l8({uniforms:$,side:b8,depthWrite:!1,vertexShader:Z5,fragmentShader:H5}));W.frustumCulled=!1,W.renderOrder=-2,J.add(W);let Z=[],H=[],Y=[];for(let v=0;v<=E8;v+=2){for(let y of[-1,1]){let g=y*(v7+0.3),l=D8(v,g);Z.push(l.x,0,l.z),H.push(g,v)}if(v<E8)Y.push(v,v+1,v+2,v+1,v+3,v+2)}let K=new k8;K.setAttribute("position",new B8(Z,3)),K.setAttribute("uv",new B8(H,2)),K.setIndex(Y);let X=new N8(K,new l8({uniforms:$,vertexShader:Y5,fragmentShader:K5}));J.add(X);let U=new Map,G=new $8,E=new A(0,1,0),q=new O6({color:6516605,metalness:0.13,roughness:0.61}),F=new O6({color:8293529,metalness:0.69,roughness:0.34}),M=new O6({color:2174263,metalness:0.36,roughness:0.65}),k=(v,y,g)=>new p8({color:new I0(v,y,g)}),O=k(0.1,1.11,1.84),N=k(1.7,2.4,3.42),z=k(5,2.6,1.1),R=k(5,0.04,0.01),V=k(3.8,1.6,0.22),P=[],_=[];function I(v,y,g){let l=D8(v,y);return new A(l.x,g,l.z)}function b(v,y,g,l,p){if(G.position.addVectors(v,y).multiplyScalar(0.5),G.scale.set(g,y.distanceTo(v),l),G.quaternion.setFromUnitVectors(E,y.clone().sub(v).normalize()),G.updateMatrix(),!U.has(p))U.set(p,[]);U.get(p).push(G.matrix.clone())}function L(v,y,g,l,p,r,$0){let q0=D8(v,y);if(G.position.set(q0.x,g,q0.z),G.rotation.set(0,-q0.yaw,0),G.scale.set(l,p,r),G.updateMatrix(),!U.has($0))U.set($0,[]);U.get($0).push(G.matrix.clone())}for(let v of[-1,1]){for(let y=0;y<E8;y+=5){let g=v*(v7+0.14),l=5*(1-g*D8(y+2.5).k);if(L(y+2.5,g,0.32,0.31,0.68,l+0.05,q),L(y+2.5,g,0.57,0.34,0.16,l+0.05,M),L(y+2.5,g,0.78,0.09,0.32,0.1,F),L(y+2.5,g,0.925,0.15,0.09,l+0.06,F),L(y+2.5,v*(v7-0.021),0.6,0.022,0.045,l-0.066,v>0?z:O),L(y,v*(v7-0.04),0.41,0.07,0.13,0.24,v>0?V:R),y%10===0){if(L(y,v*6.44,0.017,0.085,0.035,0.16,N),v===1)for(let r of[-2.24,2.24])L(y,r,0.014,0.095,0.027,0.135,N)}let p=D8(y).k;if(y%15===0&&p*v<-0.0055){let r=v*7.48;L(y,r,1.27,0.08,1.36,0.08,F);let $0=I(y,r,1.67),q0=D8(y).yaw-v*0.42;G.position.copy($0),G.rotation.set(0,-q0,0),G.scale.set(1.08,1.07,0.07),G.updateMatrix(),U.get(M).push(G.matrix.clone());let b0=(s0,d0)=>$0.clone().add(new A(s0*Math.cos(q0)-0.06*Math.sin(q0),d0,s0*Math.sin(q0)+0.06*Math.cos(q0)));for(let s0 of[-1,1])b(b0(0.22*v,0.4*s0),b0(-0.17*v,0),0.18,0.13,V)}}for(let y=9;y<E8;y+=30){if(y>C6[0]&&y<C6[1])continue;let g=v*7.9;L(y,g,4.25,0.155,8.5,0.155,F),L(y,g,0.94,0.3,1.9,0.29,M),b(I(y,g,8.42),I(y,v*5.45,9.08),0.13,0.14,F),b(I(y,g,7.89),I(y,v*6.1,8.88),0.075,0.08,F),L(y,v*5.42,9.04,1.28,0.15,0.4,M),L(y,v*5.42,8.935,1.17,0.069,0.38,z),P.push(I(y,v*5.42,8.9))}}let C=new O6({color:8491687,metalness:0.32,roughness:0.48}),j=k(2.65,0.52,0.055);for(let v=C6[0];v<C6[1];v+=5){let y=v+2.5,g=D8(y).k;L(y,0,8.36,18,0.8,5.58,M),L(y,0,7.97,1.24,0.42,5.12,F);for(let l of[-1,1]){let p=l*7.89,r=5.08*(1-p*g);if(L(y,p,4.16,0.55,8.32,r,q),L(y,l*7.56,3.18,0.09,4.44,r-0.085,C),L(y,l*7.5,3.52,0.07,0.49,r-0.08,M),L(y,l*7.46,3.49,0.04,0.09,r-0.09,j),L(y,l*7.6,6.69,0.9,2.58,r,M),L(y,l*6.85,7.26,0.66,1.7,r,F),L(y,l*4.18,7.82,0.34,0.41,4.39,z),L(y,l*1.21,7.86,0.09,0.15,5.07,F),v%20===0){if(L(y,l*7.4,4.55,0.19,0.23,1.5,N),L(y,l*7.28,1.81,0.41,1.5,0.77,M),L(y,l*7.04,1.87,0.1,0.96,0.49,R),L(y,l*7.05,6.28,0.68,2.8,0.32,q),l===1)L(y,0,7.32,14.39,0.27,0.25,F)}}}for(let v of C6){L(v,0,8.89,19.6,2.6,1.5,F),L(v,0,7.54,16.5,0.18,1.67,z);for(let y of[-1,1])L(v,y*8.67,4.74,2.18,9.48,1.53,M),L(v-0.82,y*8,3.8,0.26,7.6,0.1,j),L(v-0.85,y*3.8,8.7,5.4,0.082,0.17,N)}for(let v of[68,248,840,970,1810,2000,2730,3040,3540]){for(let y of[-1,1]){let g=I(v,y*9.3,-0.65),l=I(v,y*1.6,42);b(g,l,1.33,2.05,q),b(I(v,y*8.62,0),I(v,y*0.98,42),0.17,2.13,O),b(I(v-1.12,y*9.35,0),I(v-1.12,y*1.58,42),0.35,0.14,N);for(let p of[-1,1])for(let r=0;r<12;r++){let $0=I(v+p*(13+r*4),y*(8.3+Math.abs(D8(v).k)*r*r*7),0.46),q0=g.clone().lerp(l,0.45+0.047*r);b($0,q0,0.074,0.074,F),b($0,$0.clone().lerp(q0,0.078),0.105,0.105,O)}L(v,y*1.59,42.25,0.28,0.42,0.28,R),_.push(I(v,y*1.59,42.3))}L(v,0,32,6.82,1.65,1.53,q),L(v,0,31.1,6.93,0.14,1.61,O)}for(let v=0;v<y7;v++){let y=E8*v/y7;for(let l of[-1,1])L(y,l*7.72,3.64,0.59,7.36,0.69,M),L(y,l*7.385,3.48,0.089,6.42,0.7,O);L(y,0,6.28,15.44,1.69,0.61,M),L(y,0,5.42,15.23,0.056,0.69,O);let g=new N8(new d6(10,1.58),new p8({map:iE(v),color:new I0(1.5,1.7,1.8)}));g.position.copy(I(y-0.34,0,6.28)),g.rotation.y=-D8(y).yaw,J.add(g)}let n=new Z7;for(let[v,y]of U){let g=new R9(n,v,y.length);y.forEach((l,p)=>g.setMatrixAt(p,l)),J.add(g)}function o(v,y,g){let l=new k8().setFromPoints(v),p=new H7(l,new l6({size:y,color:g,map:Q.bloom,blending:D6,depthWrite:!1,transparent:!0,opacity:0.58}));J.add(p)}return o(P,7.4,16759172),o(P,2.5,16768173),o(_,5,16718093),X}function EW(J,Q){if(Q===D$)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),J;if(Q===N9||Q===t9){let $=J.getIndex();if($===null){let Y=[],K=J.getAttribute("position");if(K!==void 0){for(let X=0;X<K.count;X++)Y.push(X);J.setIndex(Y),$=J.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),J}let W=$.count-2,Z=[];if(Q===N9)for(let Y=1;Y<=W;Y++)Z.push($.getX(0)),Z.push($.getX(Y)),Z.push($.getX(Y+1));else for(let Y=0;Y<W;Y++)if(Y%2===0)Z.push($.getX(Y)),Z.push($.getX(Y+1)),Z.push($.getX(Y+2));else Z.push($.getX(Y+2)),Z.push($.getX(Y+1)),Z.push($.getX(Y));if(Z.length/3!==W)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let H=J.clone();return H.setIndex(Z),H.clearGroups(),H}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",Q),J}class MW extends u6{constructor(J){super(J);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(Q){return new L5(Q)}),this.register(function(Q){return new V5(Q)}),this.register(function(Q){return new A5(Q)}),this.register(function(Q){return new S5(Q)}),this.register(function(Q){return new j5(Q)}),this.register(function(Q){return new z5(Q)}),this.register(function(Q){return new C5(Q)}),this.register(function(Q){return new _5(Q)}),this.register(function(Q){return new w5(Q)}),this.register(function(Q){return new D5(Q)}),this.register(function(Q){return new I5(Q)}),this.register(function(Q){return new B5(Q)}),this.register(function(Q){return new T5(Q)}),this.register(function(Q){return new P5(Q)}),this.register(function(Q){return new M5(Q)}),this.register(function(Q){return new v5(Q)}),this.register(function(Q){return new y5(Q)})}load(J,Q,$,W){let Z=this,H;if(this.resourcePath!=="")H=this.resourcePath;else if(this.path!==""){let X=G7.extractUrlBase(J);H=G7.resolveURL(X,this.path)}else H=G7.extractUrlBase(J);this.manager.itemStart(J);let Y=function(X){if(W)W(X);else console.error(X);Z.manager.itemError(J),Z.manager.itemEnd(J)},K=new U1(this.manager);K.setPath(this.path),K.setResponseType("arraybuffer"),K.setRequestHeader(this.requestHeader),K.setWithCredentials(this.withCredentials),K.load(J,function(X){try{Z.parse(X,H,function(U){Q(U),Z.manager.itemEnd(J)},Y)}catch(U){Y(U)}},$,Y)}setDRACOLoader(J){return this.dracoLoader=J,this}setKTX2Loader(J){return this.ktx2Loader=J,this}setMeshoptDecoder(J){return this.meshoptDecoder=J,this}register(J){if(this.pluginCallbacks.indexOf(J)===-1)this.pluginCallbacks.push(J);return this}unregister(J){if(this.pluginCallbacks.indexOf(J)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(J),1);return this}parse(J,Q,$,W){let Z,H={},Y={},K=new TextDecoder;if(typeof J==="string")Z=JSON.parse(J);else if(J instanceof ArrayBuffer)if(K.decode(new Uint8Array(J,0,4))===f5){try{H[o0.KHR_BINARY_GLTF]=new h5(J)}catch(G){if(W)W(G);return}Z=JSON.parse(H[o0.KHR_BINARY_GLTF].content)}else Z=JSON.parse(K.decode(J));else Z=J;if(Z.asset===void 0||Z.asset.version[0]<2){if(W)W(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let X=new l5(Z,{path:Q||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});X.fileLoader.setRequestHeader(this.requestHeader);for(let U=0;U<this.pluginCallbacks.length;U++){let G=this.pluginCallbacks[U](X);if(!G.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");Y[G.name]=G,H[G.name]=!0}if(Z.extensionsUsed)for(let U=0;U<Z.extensionsUsed.length;++U){let G=Z.extensionsUsed[U],E=Z.extensionsRequired||[];switch(G){case o0.KHR_MATERIALS_UNLIT:H[G]=new k5;break;case o0.KHR_DRACO_MESH_COMPRESSION:H[G]=new b5(Z,this.dracoLoader);break;case o0.KHR_TEXTURE_TRANSFORM:H[G]=new x5;break;case o0.KHR_MESH_QUANTIZATION:H[G]=new g5;break;default:if(E.indexOf(G)>=0&&Y[G]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+G+'".')}}X.setExtensions(H),X.setPlugins(Y),X.parse($,W)}parseAsync(J,Q){let $=this;return new Promise(function(W,Z){$.parse(J,Q,W,Z)})}}function aE(){let J={};return{get:function(Q){return J[Q]},add:function(Q,$){J[Q]=$},remove:function(Q){delete J[Q]},removeAll:function(){J={}}}}var o0={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class M5{constructor(J){this.parser=J,this.name=o0.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let J=this.parser,Q=this.parser.json.nodes||[];for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(Z.extensions&&Z.extensions[this.name]&&Z.extensions[this.name].light!==void 0)J._addNodeRef(this.cache,Z.extensions[this.name].light)}}_loadLight(J){let Q=this.parser,$="light:"+J,W=Q.cache.get($);if(W)return W;let Z=Q.json,K=((Z.extensions&&Z.extensions[this.name]||{}).lights||[])[J],X,U=new I0(16777215);if(K.color!==void 0)U.setRGB(K.color[0],K.color[1],K.color[2],g8);let G=K.range!==void 0?K.range:0;switch(K.type){case"directional":X=new P7(U),X.target.position.set(0,0,-1),X.add(X.target);break;case"point":X=new V9(U),X.distance=G;break;case"spot":X=new vJ(U),X.distance=G,K.spot=K.spot||{},K.spot.innerConeAngle=K.spot.innerConeAngle!==void 0?K.spot.innerConeAngle:0,K.spot.outerConeAngle=K.spot.outerConeAngle!==void 0?K.spot.outerConeAngle:Math.PI/4,X.angle=K.spot.outerConeAngle,X.penumbra=1-K.spot.innerConeAngle/K.spot.outerConeAngle,X.target.position.set(0,0,-1),X.add(X.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+K.type)}if(X.position.set(0,0,0),w6(X,K),K.intensity!==void 0)X.intensity=K.intensity;return X.name=Q.createUniqueName(K.name||"light_"+J),W=Promise.resolve(X),Q.cache.add($,W),W}getDependency(J,Q){if(J!=="light")return;return this._loadLight(Q)}createNodeAttachment(J){let Q=this,$=this.parser,Z=$.json.nodes[J],Y=(Z.extensions&&Z.extensions[this.name]||{}).light;if(Y===void 0)return null;return this._loadLight(Y).then(function(K){return $._getNodeRef(Q.cache,Y,K)})}}class k5{constructor(){this.name=o0.KHR_MATERIALS_UNLIT}getMaterialType(){return p8}extendParams(J,Q,$){let W=[];J.color=new I0(1,1,1),J.opacity=1;let Z=Q.pbrMetallicRoughness;if(Z){if(Array.isArray(Z.baseColorFactor)){let H=Z.baseColorFactor;J.color.setRGB(H[0],H[1],H[2],g8),J.opacity=H[3]}if(Z.baseColorTexture!==void 0)W.push($.assignTexture(J,"map",Z.baseColorTexture,B6))}return Promise.all(W)}}class D5{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(J,Q){let W=this.parser.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=W.extensions[this.name].emissiveStrength;if(Z!==void 0)Q.emissiveIntensity=Z;return Promise.resolve()}}class L5{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_CLEARCOAT}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(H.clearcoatFactor!==void 0)Q.clearcoat=H.clearcoatFactor;if(H.clearcoatTexture!==void 0)Z.push($.assignTexture(Q,"clearcoatMap",H.clearcoatTexture));if(H.clearcoatRoughnessFactor!==void 0)Q.clearcoatRoughness=H.clearcoatRoughnessFactor;if(H.clearcoatRoughnessTexture!==void 0)Z.push($.assignTexture(Q,"clearcoatRoughnessMap",H.clearcoatRoughnessTexture));if(H.clearcoatNormalTexture!==void 0){if(Z.push($.assignTexture(Q,"clearcoatNormalMap",H.clearcoatNormalTexture)),H.clearcoatNormalTexture.scale!==void 0){let Y=H.clearcoatNormalTexture.scale;Q.clearcoatNormalScale=new O0(Y,Y)}}return Promise.all(Z)}}class V5{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_DISPERSION}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let W=this.parser.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=W.extensions[this.name];return Q.dispersion=Z.dispersion!==void 0?Z.dispersion:0,Promise.resolve()}}class B5{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_IRIDESCENCE}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(H.iridescenceFactor!==void 0)Q.iridescence=H.iridescenceFactor;if(H.iridescenceTexture!==void 0)Z.push($.assignTexture(Q,"iridescenceMap",H.iridescenceTexture));if(H.iridescenceIor!==void 0)Q.iridescenceIOR=H.iridescenceIor;if(Q.iridescenceThicknessRange===void 0)Q.iridescenceThicknessRange=[100,400];if(H.iridescenceThicknessMinimum!==void 0)Q.iridescenceThicknessRange[0]=H.iridescenceThicknessMinimum;if(H.iridescenceThicknessMaximum!==void 0)Q.iridescenceThicknessRange[1]=H.iridescenceThicknessMaximum;if(H.iridescenceThicknessTexture!==void 0)Z.push($.assignTexture(Q,"iridescenceThicknessMap",H.iridescenceThicknessTexture));return Promise.all(Z)}}class z5{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_SHEEN}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[];Q.sheenColor=new I0(0,0,0),Q.sheenRoughness=0,Q.sheen=1;let H=W.extensions[this.name];if(H.sheenColorFactor!==void 0){let Y=H.sheenColorFactor;Q.sheenColor.setRGB(Y[0],Y[1],Y[2],g8)}if(H.sheenRoughnessFactor!==void 0)Q.sheenRoughness=H.sheenRoughnessFactor;if(H.sheenColorTexture!==void 0)Z.push($.assignTexture(Q,"sheenColorMap",H.sheenColorTexture,B6));if(H.sheenRoughnessTexture!==void 0)Z.push($.assignTexture(Q,"sheenRoughnessMap",H.sheenRoughnessTexture));return Promise.all(Z)}}class C5{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_TRANSMISSION}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(H.transmissionFactor!==void 0)Q.transmission=H.transmissionFactor;if(H.transmissionTexture!==void 0)Z.push($.assignTexture(Q,"transmissionMap",H.transmissionTexture));return Promise.all(Z)}}class _5{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_VOLUME}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(Q.thickness=H.thicknessFactor!==void 0?H.thicknessFactor:0,H.thicknessTexture!==void 0)Z.push($.assignTexture(Q,"thicknessMap",H.thicknessTexture));Q.attenuationDistance=H.attenuationDistance||1/0;let Y=H.attenuationColor||[1,1,1];return Q.attenuationColor=new I0().setRGB(Y[0],Y[1],Y[2],g8),Promise.all(Z)}}class w5{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_IOR}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let W=this.parser.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=W.extensions[this.name];return Q.ior=Z.ior!==void 0?Z.ior:1.5,Promise.resolve()}}class I5{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_SPECULAR}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(Q.specularIntensity=H.specularFactor!==void 0?H.specularFactor:1,H.specularTexture!==void 0)Z.push($.assignTexture(Q,"specularIntensityMap",H.specularTexture));let Y=H.specularColorFactor||[1,1,1];if(Q.specularColor=new I0().setRGB(Y[0],Y[1],Y[2],g8),H.specularColorTexture!==void 0)Z.push($.assignTexture(Q,"specularColorMap",H.specularColorTexture,B6));return Promise.all(Z)}}class P5{constructor(J){this.parser=J,this.name=o0.EXT_MATERIALS_BUMP}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(Q.bumpScale=H.bumpFactor!==void 0?H.bumpFactor:1,H.bumpTexture!==void 0)Z.push($.assignTexture(Q,"bumpMap",H.bumpTexture));return Promise.all(Z)}}class T5{constructor(J){this.parser=J,this.name=o0.KHR_MATERIALS_ANISOTROPY}getMaterialType(J){let $=this.parser.json.materials[J];if(!$.extensions||!$.extensions[this.name])return null;return r8}extendMaterialParams(J,Q){let $=this.parser,W=$.json.materials[J];if(!W.extensions||!W.extensions[this.name])return Promise.resolve();let Z=[],H=W.extensions[this.name];if(H.anisotropyStrength!==void 0)Q.anisotropy=H.anisotropyStrength;if(H.anisotropyRotation!==void 0)Q.anisotropyRotation=H.anisotropyRotation;if(H.anisotropyTexture!==void 0)Z.push($.assignTexture(Q,"anisotropyMap",H.anisotropyTexture));return Promise.all(Z)}}class A5{constructor(J){this.parser=J,this.name=o0.KHR_TEXTURE_BASISU}loadTexture(J){let Q=this.parser,$=Q.json,W=$.textures[J];if(!W.extensions||!W.extensions[this.name])return null;let Z=W.extensions[this.name],H=Q.options.ktx2Loader;if(!H)if($.extensionsRequired&&$.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return Q.loadTextureImage(J,Z.source,H)}}class S5{constructor(J){this.parser=J,this.name=o0.EXT_TEXTURE_WEBP}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let H=Z.extensions[Q],Y=W.images[H.source],K=$.textureLoader;if(Y.uri){let X=$.options.manager.getHandler(Y.uri);if(X!==null)K=X}return $.loadTextureImage(J,H.source,K)}}class j5{constructor(J){this.parser=J,this.name=o0.EXT_TEXTURE_AVIF}loadTexture(J){let Q=this.name,$=this.parser,W=$.json,Z=W.textures[J];if(!Z.extensions||!Z.extensions[Q])return null;let H=Z.extensions[Q],Y=W.images[H.source],K=$.textureLoader;if(Y.uri){let X=$.options.manager.getHandler(Y.uri);if(X!==null)K=X}return $.loadTextureImage(J,H.source,K)}}class v5{constructor(J){this.name=o0.EXT_MESHOPT_COMPRESSION,this.parser=J}loadBufferView(J){let Q=this.parser.json,$=Q.bufferViews[J];if($.extensions&&$.extensions[this.name]){let W=$.extensions[this.name],Z=this.parser.getDependency("buffer",W.buffer),H=this.parser.options.meshoptDecoder;if(!H||!H.supported)if(Q.extensionsRequired&&Q.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return Z.then(function(Y){let K=W.byteOffset||0,X=W.byteLength||0,U=W.count,G=W.byteStride,E=new Uint8Array(Y,K,X);if(H.decodeGltfBufferAsync)return H.decodeGltfBufferAsync(U,G,E,W.mode,W.filter).then(function(q){return q.buffer});else return H.ready.then(function(){let q=new ArrayBuffer(U*G);return H.decodeGltfBuffer(new Uint8Array(q),U,G,E,W.mode,W.filter),q})})}else return null}}class y5{constructor(J){this.name=o0.EXT_MESH_GPU_INSTANCING,this.parser=J}createNodeMesh(J){let Q=this.parser.json,$=Q.nodes[J];if(!$.extensions||!$.extensions[this.name]||$.mesh===void 0)return null;let W=Q.meshes[$.mesh];for(let X of W.primitives)if(X.mode!==$6.TRIANGLES&&X.mode!==$6.TRIANGLE_STRIP&&X.mode!==$6.TRIANGLE_FAN&&X.mode!==void 0)return null;let H=$.extensions[this.name].attributes,Y=[],K={};for(let X in H)Y.push(this.parser.getDependency("accessor",H[X]).then((U)=>{return K[X]=U,K[X]}));if(Y.length<1)return null;return Y.push(this.parser.createNodeMesh(J)),Promise.all(Y).then((X)=>{let U=X.pop(),G=U.isGroup?U.children:[U],E=X[0].count,q=[];for(let F of G){let M=new p0,k=new A,O=new E6,N=new A(1,1,1),z=new R9(F.geometry,F.material,E);for(let R=0;R<E;R++){if(K.TRANSLATION)k.fromBufferAttribute(K.TRANSLATION,R);if(K.ROTATION)O.fromBufferAttribute(K.ROTATION,R);if(K.SCALE)N.fromBufferAttribute(K.SCALE,R);z.setMatrixAt(R,M.compose(k,O,N))}for(let R in K)if(R==="_COLOR_0"){let V=K[R];z.instanceColor=new L7(V.array,V.itemSize,V.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE")F.geometry.setAttribute(R,K[R]);$8.prototype.copy.call(z,F),this.parser.assignFinalMaterial(z),q.push(z)}if(U.isGroup)return U.clear(),U.add(...q),U;return q[0]})}}var f5="glTF",N1=12,N5={JSON:1313821514,BIN:5130562};class h5{constructor(J){this.name=o0.KHR_BINARY_GLTF,this.content=null,this.body=null;let Q=new DataView(J,0,N1),$=new TextDecoder;if(this.header={magic:$.decode(new Uint8Array(J.slice(0,4))),version:Q.getUint32(4,!0),length:Q.getUint32(8,!0)},this.header.magic!==f5)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let W=this.header.length-N1,Z=new DataView(J,N1),H=0;while(H<W){let Y=Z.getUint32(H,!0);H+=4;let K=Z.getUint32(H,!0);if(H+=4,K===N5.JSON){let X=new Uint8Array(J,N1+H,Y);this.content=$.decode(X)}else if(K===N5.BIN){let X=N1+H;this.body=J.slice(X,X+Y)}H+=Y}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class b5{constructor(J,Q){if(!Q)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=o0.KHR_DRACO_MESH_COMPRESSION,this.json=J,this.dracoLoader=Q,this.dracoLoader.preload()}decodePrimitive(J,Q){let $=this.json,W=this.dracoLoader,Z=J.extensions[this.name].bufferView,H=J.extensions[this.name].attributes,Y={},K={},X={};for(let U in H){let G=FW[U]||U.toLowerCase();Y[G]=H[U]}for(let U in J.attributes){let G=FW[U]||U.toLowerCase();if(H[U]!==void 0){let E=$.accessors[J.attributes[U]],q=w9[E.componentType];X[G]=q.name,K[G]=E.normalized===!0}}return Q.getDependency("bufferView",Z).then(function(U){return new Promise(function(G,E){W.decodeDracoFile(U,function(q){for(let F in q.attributes){let M=q.attributes[F],k=K[F];if(k!==void 0)M.normalized=k}G(q)},Y,X,g8,E)})})}}class x5{constructor(){this.name=o0.KHR_TEXTURE_TRANSFORM}extendTexture(J,Q){if((Q.texCoord===void 0||Q.texCoord===J.channel)&&Q.offset===void 0&&Q.rotation===void 0&&Q.scale===void 0)return J;if(J=J.clone(),Q.texCoord!==void 0)J.channel=Q.texCoord;if(Q.offset!==void 0)J.offset.fromArray(Q.offset);if(Q.rotation!==void 0)J.rotation=Q.rotation;if(Q.scale!==void 0)J.repeat.fromArray(Q.scale);return J.needsUpdate=!0,J}}class g5{constructor(){this.name=o0.KHR_MESH_QUANTIZATION}}class kW extends Y7{constructor(J,Q,$,W){super(J,Q,$,W)}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W*3+W;for(let H=0;H!==W;H++)Q[H]=$[Z+H];return Q}interpolate_(J,Q,$,W){let Z=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,K=Y*2,X=Y*3,U=W-Q,G=($-Q)/U,E=G*G,q=E*G,F=J*X,M=F-X,k=-2*q+3*E,O=q-E,N=1-k,z=O-E+G;for(let R=0;R!==Y;R++){let V=H[M+R+Y],P=H[M+R+K]*U,_=H[F+R+Y],I=H[F+R]*U;Z[R]=N*V+z*P+k*_+O*I}return Z}}var rE=new E6;class p5 extends kW{interpolate_(J,Q,$,W){let Z=super.interpolate_(J,Q,$,W);return rE.fromArray(Z).normalize().toArray(Z),Z}}var $6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},w9={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},O5={9728:p6,9729:U6,9984:KJ,9985:G9,9986:B7,9987:G6},F5={33071:HJ,33648:YJ,10497:g6},qW={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},FW={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},E7={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},tE={CUBICSPLINE:void 0,LINEAR:NJ,STEP:k$},NW={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function eE(J){if(J.DefaultMaterial===void 0)J.DefaultMaterial=new O6({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:J7});return J.DefaultMaterial}function f7(J,Q,$){for(let W in $.extensions)if(J[W]===void 0)Q.userData.gltfExtensions=Q.userData.gltfExtensions||{},Q.userData.gltfExtensions[W]=$.extensions[W]}function w6(J,Q){if(Q.extras!==void 0)if(typeof Q.extras==="object")Object.assign(J.userData,Q.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+Q.extras)}function Jq(J,Q,$){let W=!1,Z=!1,H=!1;for(let U=0,G=Q.length;U<G;U++){let E=Q[U];if(E.POSITION!==void 0)W=!0;if(E.NORMAL!==void 0)Z=!0;if(E.COLOR_0!==void 0)H=!0;if(W&&Z&&H)break}if(!W&&!Z&&!H)return Promise.resolve(J);let Y=[],K=[],X=[];for(let U=0,G=Q.length;U<G;U++){let E=Q[U];if(W){let q=E.POSITION!==void 0?$.getDependency("accessor",E.POSITION):J.attributes.position;Y.push(q)}if(Z){let q=E.NORMAL!==void 0?$.getDependency("accessor",E.NORMAL):J.attributes.normal;K.push(q)}if(H){let q=E.COLOR_0!==void 0?$.getDependency("accessor",E.COLOR_0):J.attributes.color;X.push(q)}}return Promise.all([Promise.all(Y),Promise.all(K),Promise.all(X)]).then(function(U){let G=U[0],E=U[1],q=U[2];if(W)J.morphAttributes.position=G;if(Z)J.morphAttributes.normal=E;if(H)J.morphAttributes.color=q;return J.morphTargetsRelative=!0,J})}function Qq(J,Q){if(J.updateMorphTargets(),Q.weights!==void 0)for(let $=0,W=Q.weights.length;$<W;$++)J.morphTargetInfluences[$]=Q.weights[$];if(Q.extras&&Array.isArray(Q.extras.targetNames)){let $=Q.extras.targetNames;if(J.morphTargetInfluences.length===$.length){J.morphTargetDictionary={};for(let W=0,Z=$.length;W<Z;W++)J.morphTargetDictionary[$[W]]=W}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $q(J){let Q,$=J.extensions&&J.extensions[o0.KHR_DRACO_MESH_COMPRESSION];if($)Q="draco:"+$.bufferView+":"+$.indices+":"+OW($.attributes);else Q=J.indices+":"+OW(J.attributes)+":"+J.mode;if(J.targets!==void 0)for(let W=0,Z=J.targets.length;W<Z;W++)Q+=":"+OW(J.targets[W]);return Q}function OW(J){let Q="",$=Object.keys(J).sort();for(let W=0,Z=$.length;W<Z;W++)Q+=$[W]+":"+J[$[W]]+";";return Q}function RW(J){switch(J){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Wq(J){if(J.search(/\.jpe?g($|\?)/i)>0||J.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(J.search(/\.webp($|\?)/i)>0||J.search(/^data\:image\/webp/)===0)return"image/webp";if(J.search(/\.ktx2($|\?)/i)>0||J.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Zq=new p0;class l5{constructor(J={},Q={}){this.json=J,this.extensions={},this.plugins={},this.options=Q,this.cache=new aE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let $=!1,W=-1,Z=!1,H=-1;if(typeof navigator<"u"){let Y=navigator.userAgent;$=/^((?!chrome|android).)*safari/i.test(Y)===!0;let K=Y.match(/Version\/(\d+)/);W=$&&K?parseInt(K[1],10):-1,Z=Y.indexOf("Firefox")>-1,H=Z?Y.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||$&&W<17||Z&&H<98)this.textureLoader=new D9(this.options.manager);else this.textureLoader=new yJ(this.options.manager);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new U1(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(J){this.extensions=J}setPlugins(J){this.plugins=J}parse(J,Q){let $=this,W=this.json,Z=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(H){return H._markDefs&&H._markDefs()}),Promise.all(this._invokeAll(function(H){return H.beforeRoot&&H.beforeRoot()})).then(function(){return Promise.all([$.getDependencies("scene"),$.getDependencies("animation"),$.getDependencies("camera")])}).then(function(H){let Y={scene:H[0][W.scene||0],scenes:H[0],animations:H[1],cameras:H[2],asset:W.asset,parser:$,userData:{}};return f7(Z,Y,W),w6(Y,W),Promise.all($._invokeAll(function(K){return K.afterRoot&&K.afterRoot(Y)})).then(function(){for(let K of Y.scenes)K.updateMatrixWorld();J(Y)})}).catch(Q)}_markDefs(){let J=this.json.nodes||[],Q=this.json.skins||[],$=this.json.meshes||[];for(let W=0,Z=Q.length;W<Z;W++){let H=Q[W].joints;for(let Y=0,K=H.length;Y<K;Y++)J[H[Y]].isBone=!0}for(let W=0,Z=J.length;W<Z;W++){let H=J[W];if(H.mesh!==void 0){if(this._addNodeRef(this.meshCache,H.mesh),H.skin!==void 0)$[H.mesh].isSkinnedMesh=!0}if(H.camera!==void 0)this._addNodeRef(this.cameraCache,H.camera)}}_addNodeRef(J,Q){if(Q===void 0)return;if(J.refs[Q]===void 0)J.refs[Q]=J.uses[Q]=0;J.refs[Q]++}_getNodeRef(J,Q,$){if(J.refs[Q]<=1)return $;let W=$.clone(),Z=(H,Y)=>{let K=this.associations.get(H);if(K!=null)this.associations.set(Y,K);for(let[X,U]of H.children.entries())Z(U,Y.children[X])};return Z($,W),W.name+="_instance_"+J.uses[Q]++,W}_invokeOne(J){let Q=Object.values(this.plugins);Q.push(this);for(let $=0;$<Q.length;$++){let W=J(Q[$]);if(W)return W}return null}_invokeAll(J){let Q=Object.values(this.plugins);Q.unshift(this);let $=[];for(let W=0;W<Q.length;W++){let Z=J(Q[W]);if(Z)$.push(Z)}return $}getDependency(J,Q){let $=J+":"+Q,W=this.cache.get($);if(!W){switch(J){case"scene":W=this.loadScene(Q);break;case"node":W=this._invokeOne(function(Z){return Z.loadNode&&Z.loadNode(Q)});break;case"mesh":W=this._invokeOne(function(Z){return Z.loadMesh&&Z.loadMesh(Q)});break;case"accessor":W=this.loadAccessor(Q);break;case"bufferView":W=this._invokeOne(function(Z){return Z.loadBufferView&&Z.loadBufferView(Q)});break;case"buffer":W=this.loadBuffer(Q);break;case"material":W=this._invokeOne(function(Z){return Z.loadMaterial&&Z.loadMaterial(Q)});break;case"texture":W=this._invokeOne(function(Z){return Z.loadTexture&&Z.loadTexture(Q)});break;case"skin":W=this.loadSkin(Q);break;case"animation":W=this._invokeOne(function(Z){return Z.loadAnimation&&Z.loadAnimation(Q)});break;case"camera":W=this.loadCamera(Q);break;default:if(W=this._invokeOne(function(Z){return Z!=this&&Z.getDependency&&Z.getDependency(J,Q)}),!W)throw Error("Unknown type: "+J);break}this.cache.add($,W)}return W}getDependencies(J){let Q=this.cache.get(J);if(!Q){let $=this,W=this.json[J+(J==="mesh"?"es":"s")]||[];Q=Promise.all(W.map(function(Z,H){return $.getDependency(J,H)})),this.cache.add(J,Q)}return Q}loadBuffer(J){let Q=this.json.buffers[J],$=this.fileLoader;if(Q.type&&Q.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+Q.type+" buffer type is not supported.");if(Q.uri===void 0&&J===0)return Promise.resolve(this.extensions[o0.KHR_BINARY_GLTF].body);let W=this.options;return new Promise(function(Z,H){$.load(G7.resolveURL(Q.uri,W.path),Z,void 0,function(){H(Error('THREE.GLTFLoader: Failed to load buffer "'+Q.uri+'".'))})})}loadBufferView(J){let Q=this.json.bufferViews[J];return this.getDependency("buffer",Q.buffer).then(function($){let W=Q.byteLength||0,Z=Q.byteOffset||0;return $.slice(Z,Z+W)})}loadAccessor(J){let Q=this,$=this.json,W=this.json.accessors[J];if(W.bufferView===void 0&&W.sparse===void 0){let H=qW[W.type],Y=w9[W.componentType],K=W.normalized===!0,X=new Y(W.count*H);return Promise.resolve(new M8(X,H,K))}let Z=[];if(W.bufferView!==void 0)Z.push(this.getDependency("bufferView",W.bufferView));else Z.push(null);if(W.sparse!==void 0)Z.push(this.getDependency("bufferView",W.sparse.indices.bufferView)),Z.push(this.getDependency("bufferView",W.sparse.values.bufferView));return Promise.all(Z).then(function(H){let Y=H[0],K=qW[W.type],X=w9[W.componentType],U=X.BYTES_PER_ELEMENT,G=U*K,E=W.byteOffset||0,q=W.bufferView!==void 0?$.bufferViews[W.bufferView].byteStride:void 0,F=W.normalized===!0,M,k;if(q&&q!==G){let O=Math.floor(E/q),N="InterleavedBuffer:"+W.bufferView+":"+W.componentType+":"+O+":"+W.count,z=Q.cache.get(N);if(!z)M=new X(Y,O*q,W.count*q/U),z=new F9(M,q/U),Q.cache.add(N,z);k=new e6(z,K,E%q/U,F)}else{if(Y===null)M=new X(W.count*K);else M=new X(Y,E,W.count*K);k=new M8(M,K,F)}if(W.sparse!==void 0){let O=qW.SCALAR,N=w9[W.sparse.indices.componentType],z=W.sparse.indices.byteOffset||0,R=W.sparse.values.byteOffset||0,V=new N(H[1],z,W.sparse.count*O),P=new X(H[2],R,W.sparse.count*K);if(Y!==null)k=new M8(k.array.slice(),k.itemSize,k.normalized);k.normalized=!1;for(let _=0,I=V.length;_<I;_++){let b=V[_];if(k.setX(b,P[_*K]),K>=2)k.setY(b,P[_*K+1]);if(K>=3)k.setZ(b,P[_*K+2]);if(K>=4)k.setW(b,P[_*K+3]);if(K>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}k.normalized=F}return k})}loadTexture(J){let Q=this.json,$=this.options,Z=Q.textures[J].source,H=Q.images[Z],Y=this.textureLoader;if(H.uri){let K=$.manager.getHandler(H.uri);if(K!==null)Y=K}return this.loadTextureImage(J,Z,Y)}loadTextureImage(J,Q,$){let W=this,Z=this.json,H=Z.textures[J],Y=Z.images[Q],K=(Y.uri||Y.bufferView)+":"+H.sampler;if(this.textureCache[K])return this.textureCache[K];let X=this.loadImageSource(Q,$).then(function(U){if(U.flipY=!1,U.name=H.name||Y.name||"",U.name===""&&typeof Y.uri==="string"&&Y.uri.startsWith("data:image/")===!1)U.name=Y.uri;let E=(Z.samplers||{})[H.sampler]||{};return U.magFilter=O5[E.magFilter]||U6,U.minFilter=O5[E.minFilter]||G6,U.wrapS=F5[E.wrapS]||g6,U.wrapT=F5[E.wrapT]||g6,U.generateMipmaps=!U.isCompressedTexture&&U.minFilter!==p6&&U.minFilter!==U6,W.associations.set(U,{textures:J}),U}).catch(function(){return null});return this.textureCache[K]=X,X}loadImageSource(J,Q){let $=this,W=this.json,Z=this.options;if(this.sourceCache[J]!==void 0)return this.sourceCache[J].then((G)=>G.clone());let H=W.images[J],Y=self.URL||self.webkitURL,K=H.uri||"",X=!1;if(H.bufferView!==void 0)K=$.getDependency("bufferView",H.bufferView).then(function(G){X=!0;let E=new Blob([G],{type:H.mimeType});return K=Y.createObjectURL(E),K});else if(H.uri===void 0)throw Error("THREE.GLTFLoader: Image "+J+" is missing URI and bufferView");let U=Promise.resolve(K).then(function(G){return new Promise(function(E,q){let F=E;if(Q.isImageBitmapLoader===!0)F=function(M){let k=new V8(M);k.needsUpdate=!0,E(k)};Q.load(G7.resolveURL(G,Z.path),F,void 0,q)})}).then(function(G){if(X===!0)Y.revokeObjectURL(K);return w6(G,H),G.userData.mimeType=H.mimeType||Wq(H.uri),G}).catch(function(G){throw console.error("THREE.GLTFLoader: Couldn't load texture",K),G});return this.sourceCache[J]=U,U}assignTexture(J,Q,$,W){let Z=this;return this.getDependency("texture",$.index).then(function(H){if(!H)return null;if($.texCoord!==void 0&&$.texCoord>0)H=H.clone(),H.channel=$.texCoord;if(Z.extensions[o0.KHR_TEXTURE_TRANSFORM]){let Y=$.extensions!==void 0?$.extensions[o0.KHR_TEXTURE_TRANSFORM]:void 0;if(Y){let K=Z.associations.get(H);H=Z.extensions[o0.KHR_TEXTURE_TRANSFORM].extendTexture(H,Y),Z.associations.set(H,K)}}if(W!==void 0)H.colorSpace=W;return J[Q]=H,H})}assignFinalMaterial(J){let{geometry:Q,material:$}=J,W=Q.attributes.tangent===void 0,Z=Q.attributes.color!==void 0,H=Q.attributes.normal===void 0;if(J.isPoints){let Y="PointsMaterial:"+$.uuid,K=this.cache.get(Y);if(!K)K=new l6,u8.prototype.copy.call(K,$),K.color.copy($.color),K.map=$.map,K.sizeAttenuation=!1,this.cache.add(Y,K);$=K}else if(J.isLine){let Y="LineBasicMaterial:"+$.uuid,K=this.cache.get(Y);if(!K)K=new w7,u8.prototype.copy.call(K,$),K.color.copy($.color),K.map=$.map,this.cache.add(Y,K);$=K}if(W||Z||H){let Y="ClonedMaterial:"+$.uuid+":";if(W)Y+="derivative-tangents:";if(Z)Y+="vertex-colors:";if(H)Y+="flat-shading:";let K=this.cache.get(Y);if(!K){if(K=$.clone(),Z)K.vertexColors=!0;if(H)K.flatShading=!0;if(W){if(K.normalScale)K.normalScale.y*=-1;if(K.clearcoatNormalScale)K.clearcoatNormalScale.y*=-1}this.cache.add(Y,K),this.associations.set(K,this.associations.get($))}$=K}J.material=$}getMaterialType(){return O6}loadMaterial(J){let Q=this,$=this.json,W=this.extensions,Z=$.materials[J],H,Y={},K=Z.extensions||{},X=[];if(K[o0.KHR_MATERIALS_UNLIT]){let G=W[o0.KHR_MATERIALS_UNLIT];H=G.getMaterialType(),X.push(G.extendParams(Y,Z,Q))}else{let G=Z.pbrMetallicRoughness||{};if(Y.color=new I0(1,1,1),Y.opacity=1,Array.isArray(G.baseColorFactor)){let E=G.baseColorFactor;Y.color.setRGB(E[0],E[1],E[2],g8),Y.opacity=E[3]}if(G.baseColorTexture!==void 0)X.push(Q.assignTexture(Y,"map",G.baseColorTexture,B6));if(Y.metalness=G.metallicFactor!==void 0?G.metallicFactor:1,Y.roughness=G.roughnessFactor!==void 0?G.roughnessFactor:1,G.metallicRoughnessTexture!==void 0)X.push(Q.assignTexture(Y,"metalnessMap",G.metallicRoughnessTexture)),X.push(Q.assignTexture(Y,"roughnessMap",G.metallicRoughnessTexture));H=this._invokeOne(function(E){return E.getMaterialType&&E.getMaterialType(J)}),X.push(Promise.all(this._invokeAll(function(E){return E.extendMaterialParams&&E.extendMaterialParams(J,Y)})))}if(Z.doubleSided===!0)Y.side=x8;let U=Z.alphaMode||NW.OPAQUE;if(U===NW.BLEND)Y.transparent=!0,Y.depthWrite=!1;else if(Y.transparent=!1,U===NW.MASK)Y.alphaTest=Z.alphaCutoff!==void 0?Z.alphaCutoff:0.5;if(Z.normalTexture!==void 0&&H!==p8){if(X.push(Q.assignTexture(Y,"normalMap",Z.normalTexture)),Y.normalScale=new O0(1,1),Z.normalTexture.scale!==void 0){let G=Z.normalTexture.scale;Y.normalScale.set(G,G)}}if(Z.occlusionTexture!==void 0&&H!==p8){if(X.push(Q.assignTexture(Y,"aoMap",Z.occlusionTexture)),Z.occlusionTexture.strength!==void 0)Y.aoMapIntensity=Z.occlusionTexture.strength}if(Z.emissiveFactor!==void 0&&H!==p8){let G=Z.emissiveFactor;Y.emissive=new I0().setRGB(G[0],G[1],G[2],g8)}if(Z.emissiveTexture!==void 0&&H!==p8)X.push(Q.assignTexture(Y,"emissiveMap",Z.emissiveTexture,B6));return Promise.all(X).then(function(){let G=new H(Y);if(Z.name)G.name=Z.name;if(w6(G,Z),Q.associations.set(G,{materials:J}),Z.extensions)f7(W,G,Z);return G})}createUniqueName(J){let Q=e0.sanitizeNodeName(J||"");if(Q in this.nodeNamesUsed)return Q+"_"+ ++this.nodeNamesUsed[Q];else return this.nodeNamesUsed[Q]=0,Q}loadGeometries(J){let Q=this,$=this.extensions,W=this.primitiveCache;function Z(Y){return $[o0.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(Y,Q).then(function(K){return R5(K,Y,Q)})}let H=[];for(let Y=0,K=J.length;Y<K;Y++){let X=J[Y],U=$q(X),G=W[U];if(G)H.push(G.promise);else{let E;if(X.extensions&&X.extensions[o0.KHR_DRACO_MESH_COMPRESSION])E=Z(X);else E=R5(new k8,X,Q);W[U]={primitive:X,promise:E},H.push(E)}}return Promise.all(H)}loadMesh(J){let Q=this,$=this.json,W=this.extensions,Z=$.meshes[J],H=Z.primitives,Y=[];for(let K=0,X=H.length;K<X;K++){let U=H[K].material===void 0?eE(this.cache):this.getDependency("material",H[K].material);Y.push(U)}return Y.push(Q.loadGeometries(H)),Promise.all(Y).then(function(K){let X=K.slice(0,K.length-1),U=K[K.length-1],G=[];for(let q=0,F=U.length;q<F;q++){let M=U[q],k=H[q],O,N=X[q];if(k.mode===$6.TRIANGLES||k.mode===$6.TRIANGLE_STRIP||k.mode===$6.TRIANGLE_FAN||k.mode===void 0){if(O=Z.isSkinnedMesh===!0?new BJ(M,N):new N8(M,N),O.isSkinnedMesh===!0)O.normalizeSkinWeights();if(k.mode===$6.TRIANGLE_STRIP)O.geometry=EW(O.geometry,t9);else if(k.mode===$6.TRIANGLE_FAN)O.geometry=EW(O.geometry,N9)}else if(k.mode===$6.LINES)O=new k9(M,N);else if(k.mode===$6.LINE_STRIP)O=new M9(M,N);else if(k.mode===$6.LINE_LOOP)O=new CJ(M,N);else if(k.mode===$6.POINTS)O=new H7(M,N);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+k.mode);if(Object.keys(O.geometry.morphAttributes).length>0)Qq(O,Z);if(O.name=Q.createUniqueName(Z.name||"mesh_"+J),w6(O,Z),k.extensions)f7(W,O,k);Q.assignFinalMaterial(O),G.push(O)}for(let q=0,F=G.length;q<F;q++)Q.associations.set(G[q],{meshes:J,primitives:q});if(G.length===1){if(Z.extensions)f7(W,G[0],Z);return G[0]}let E=new h8;if(Z.extensions)f7(W,E,Z);Q.associations.set(E,{meshes:J});for(let q=0,F=G.length;q<F;q++)E.add(G[q]);return E})}loadCamera(J){let Q,$=this.json.cameras[J],W=$[$.type];if(!W){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if($.type==="perspective")Q=new C8(w$.radToDeg(W.yfov),W.aspectRatio||1,W.znear||1,W.zfar||2000000);else if($.type==="orthographic")Q=new U7(-W.xmag,W.xmag,W.ymag,-W.ymag,W.znear,W.zfar);if($.name)Q.name=this.createUniqueName($.name);return w6(Q,$),Promise.resolve(Q)}loadSkin(J){let Q=this.json.skins[J],$=[];for(let W=0,Z=Q.joints.length;W<Z;W++)$.push(this._loadNodeShallow(Q.joints[W]));if(Q.inverseBindMatrices!==void 0)$.push(this.getDependency("accessor",Q.inverseBindMatrices));else $.push(null);return Promise.all($).then(function(W){let Z=W.pop(),H=W,Y=[],K=[];for(let X=0,U=H.length;X<U;X++){let G=H[X];if(G){Y.push(G);let E=new p0;if(Z!==null)E.fromArray(Z.array,X*16);K.push(E)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',Q.joints[X])}return new Z1(Y,K)})}loadAnimation(J){let Q=this.json,$=this,W=Q.animations[J],Z=W.name?W.name:"animation_"+J,H=[],Y=[],K=[],X=[],U=[];for(let G=0,E=W.channels.length;G<E;G++){let q=W.channels[G],F=W.samplers[q.sampler],M=q.target,k=M.node,O=W.parameters!==void 0?W.parameters[F.input]:F.input,N=W.parameters!==void 0?W.parameters[F.output]:F.output;if(M.node===void 0)continue;H.push(this.getDependency("node",k)),Y.push(this.getDependency("accessor",O)),K.push(this.getDependency("accessor",N)),X.push(F),U.push(M)}return Promise.all([Promise.all(H),Promise.all(Y),Promise.all(K),Promise.all(X),Promise.all(U)]).then(function(G){let E=G[0],q=G[1],F=G[2],M=G[3],k=G[4],O=[];for(let z=0,R=E.length;z<R;z++){let V=E[z],P=q[z],_=F[z],I=M[z],b=k[z];if(V===void 0)continue;if(V.updateMatrix)V.updateMatrix();let L=$._createAnimationTracks(V,P,_,I,b);if(L)for(let C=0;C<L.length;C++)O.push(L[C])}let N=new AJ(Z,void 0,O);return w6(N,W),N})}createNodeMesh(J){let Q=this.json,$=this,W=Q.nodes[J];if(W.mesh===void 0)return null;return $.getDependency("mesh",W.mesh).then(function(Z){let H=$._getNodeRef($.meshCache,W.mesh,Z);if(W.weights!==void 0)H.traverse(function(Y){if(!Y.isMesh)return;for(let K=0,X=W.weights.length;K<X;K++)Y.morphTargetInfluences[K]=W.weights[K]});return H})}loadNode(J){let Q=this.json,$=this,W=Q.nodes[J],Z=$._loadNodeShallow(J),H=[],Y=W.children||[];for(let X=0,U=Y.length;X<U;X++)H.push($.getDependency("node",Y[X]));let K=W.skin===void 0?Promise.resolve(null):$.getDependency("skin",W.skin);return Promise.all([Z,Promise.all(H),K]).then(function(X){let U=X[0],G=X[1],E=X[2];if(E!==null)U.traverse(function(q){if(!q.isSkinnedMesh)return;q.bind(E,Zq)});for(let q=0,F=G.length;q<F;q++)U.add(G[q]);return U})}_loadNodeShallow(J){let Q=this.json,$=this.extensions,W=this;if(this.nodeCache[J]!==void 0)return this.nodeCache[J];let Z=Q.nodes[J],H=Z.name?W.createUniqueName(Z.name):"",Y=[],K=W._invokeOne(function(X){return X.createNodeMesh&&X.createNodeMesh(J)});if(K)Y.push(K);if(Z.camera!==void 0)Y.push(W.getDependency("camera",Z.camera).then(function(X){return W._getNodeRef(W.cameraCache,Z.camera,X)}));return W._invokeAll(function(X){return X.createNodeAttachment&&X.createNodeAttachment(J)}).forEach(function(X){Y.push(X)}),this.nodeCache[J]=Promise.all(Y).then(function(X){let U;if(Z.isBone===!0)U=new W1;else if(X.length>1)U=new h8;else if(X.length===1)U=X[0];else U=new $8;if(U!==X[0])for(let G=0,E=X.length;G<E;G++)U.add(X[G]);if(Z.name)U.userData.name=Z.name,U.name=H;if(w6(U,Z),Z.extensions)f7($,U,Z);if(Z.matrix!==void 0){let G=new p0;G.fromArray(Z.matrix),U.applyMatrix4(G)}else{if(Z.translation!==void 0)U.position.fromArray(Z.translation);if(Z.rotation!==void 0)U.quaternion.fromArray(Z.rotation);if(Z.scale!==void 0)U.scale.fromArray(Z.scale)}if(!W.associations.has(U))W.associations.set(U,{});else if(Z.mesh!==void 0&&W.meshCache.refs[Z.mesh]>1){let G=W.associations.get(U);W.associations.set(U,{...G})}return W.associations.get(U).nodes=J,U}),this.nodeCache[J]}loadScene(J){let Q=this.extensions,$=this.json.scenes[J],W=this,Z=new h8;if($.name)Z.name=W.createUniqueName($.name);if(w6(Z,$),$.extensions)f7(Q,Z,$);let H=$.nodes||[],Y=[];for(let K=0,X=H.length;K<X;K++)Y.push(W.getDependency("node",H[K]));return Promise.all(Y).then(function(K){for(let U=0,G=K.length;U<G;U++)Z.add(K[U]);let X=(U)=>{let G=new Map;for(let[E,q]of W.associations)if(E instanceof u8||E instanceof V8)G.set(E,q);return U.traverse((E)=>{let q=W.associations.get(E);if(q!=null)G.set(E,q)}),G};return W.associations=X(Z),Z})}_createAnimationTracks(J,Q,$,W,Z){let H=[],Y=J.name?J.name:J.uuid,K=[];if(E7[Z.path]===E7.weights)J.traverse(function(E){if(E.morphTargetInfluences)K.push(E.name?E.name:E.uuid)});else K.push(Y);let X;switch(E7[Z.path]){case E7.weights:X=h6;break;case E7.rotation:X=m6;break;case E7.translation:case E7.scale:X=b6;break;default:switch($.itemSize){case 1:X=h6;break;case 2:case 3:default:X=b6;break}break}let U=W.interpolation!==void 0?tE[W.interpolation]:NJ,G=this._getArrayFromAccessor($);for(let E=0,q=K.length;E<q;E++){let F=new X(K[E]+"."+E7[Z.path],Q.array,G,U);if(W.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(F);H.push(F)}return H}_getArrayFromAccessor(J){let Q=J.array;if(J.normalized){let $=RW(Q.constructor),W=new Float32Array(Q.length);for(let Z=0,H=Q.length;Z<H;Z++)W[Z]=Q[Z]*$;Q=W}return Q}_createCubicSplineTrackInterpolant(J){J.createInterpolant=function($){return new(this instanceof m6?p5:kW)(this.times,this.values,this.getValueSize()/3,$)},J.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Hq(J,Q,$){let W=Q.attributes,Z=new m8;if(W.POSITION!==void 0){let K=$.json.accessors[W.POSITION],X=K.min,U=K.max;if(X!==void 0&&U!==void 0){if(Z.set(new A(X[0],X[1],X[2]),new A(U[0],U[1],U[2])),K.normalized){let G=RW(w9[K.componentType]);Z.min.multiplyScalar(G),Z.max.multiplyScalar(G)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let H=Q.targets;if(H!==void 0){let K=new A,X=new A;for(let U=0,G=H.length;U<G;U++){let E=H[U];if(E.POSITION!==void 0){let q=$.json.accessors[E.POSITION],F=q.min,M=q.max;if(F!==void 0&&M!==void 0){if(X.setX(Math.max(Math.abs(F[0]),Math.abs(M[0]))),X.setY(Math.max(Math.abs(F[1]),Math.abs(M[1]))),X.setZ(Math.max(Math.abs(F[2]),Math.abs(M[2]))),q.normalized){let k=RW(w9[q.componentType]);X.multiplyScalar(k)}K.max(X)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}Z.expandByVector(K)}J.boundingBox=Z;let Y=new a8;Z.getCenter(Y.center),Y.radius=Z.min.distanceTo(Z.max)/2,J.boundingSphere=Y}function R5(J,Q,$){let W=Q.attributes,Z=[];function H(Y,K){return $.getDependency("accessor",Y).then(function(X){J.setAttribute(K,X)})}for(let Y in W){let K=FW[Y]||Y.toLowerCase();if(K in J.attributes)continue;Z.push(H(W[Y],K))}if(Q.indices!==void 0&&!J.index){let Y=$.getDependency("accessor",Q.indices).then(function(K){J.setIndex(K)});Z.push(Y)}if(a0.workingColorSpace!==g8&&"COLOR_0"in W)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${a0.workingColorSpace}" not supported.`);return w6(J,Q),Hq(J,Q,$),Promise.all(Z).then(function(){return Q.targets!==void 0?Jq(J,Q.targets,$):J})}var d5=function(){var J="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",Q="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",$=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),W=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var Z=WebAssembly.validate($)?K(Q):K(J),H,Y=WebAssembly.instantiate(Z,{}).then(function(N){H=N.instance,H.exports.__wasm_call_ctors()});function K(N){var z=new Uint8Array(N.length);for(var R=0;R<N.length;++R){var V=N.charCodeAt(R);z[R]=V>96?V-97:V>64?V-39:V+4}var P=0;for(var R=0;R<N.length;++R)z[P++]=z[R]<60?W[z[R]]:(z[R]-60)*64+z[++R];return z.buffer.slice(0,P)}function X(N,z,R,V,P,_,I){var b=N.exports.sbrk,L=V+3&-4,C=b(L*P),j=b(_.length),n=new Uint8Array(N.exports.memory.buffer);n.set(_,j);var o=z(C,V,P,j,_.length);if(o==0&&I)I(C,L,P);if(R.set(n.subarray(C,C+V*P)),b(C-b(0)),o!=0)throw Error("Malformed buffer data: "+o)}var U={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},G={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},E=[],q=0;function F(N){var z={object:new Worker(N),pending:0,requests:{}};return z.object.onmessage=function(R){var V=R.data;z.pending-=V.count,z.requests[V.id][V.action](V.value),delete z.requests[V.id]},z}function M(N){var z="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(Z)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+O.name+";"+X.toString()+O.toString(),R=new Blob([z],{type:"text/javascript"}),V=URL.createObjectURL(R);for(var P=E.length;P<N;++P)E[P]=F(V);for(var P=N;P<E.length;++P)E[P].object.postMessage({});E.length=N,URL.revokeObjectURL(V)}function k(N,z,R,V,P){var _=E[0];for(var I=1;I<E.length;++I)if(E[I].pending<_.pending)_=E[I];return new Promise(function(b,L){var C=new Uint8Array(R),j=++q;_.pending+=N,_.requests[j]={resolve:b,reject:L},_.object.postMessage({id:j,count:N,size:z,source:C,mode:V,filter:P},[C.buffer])})}function O(N){var z=N.data;if(!z.id)return self.close();self.ready.then(function(R){try{var V=new Uint8Array(z.count*z.size);X(R,R.exports[z.mode],V,z.count,z.size,z.source,R.exports[z.filter]),self.postMessage({id:z.id,count:z.count,action:"resolve",value:V},[V.buffer])}catch(P){self.postMessage({id:z.id,count:z.count,action:"reject",value:P})}})}return{ready:Y,supported:!0,useWorkers:function(N){M(N)},decodeVertexBuffer:function(N,z,R,V,P){X(H,H.exports.meshopt_decodeVertexBuffer,N,z,R,V,H.exports[U[P]])},decodeIndexBuffer:function(N,z,R,V){X(H,H.exports.meshopt_decodeIndexBuffer,N,z,R,V)},decodeIndexSequence:function(N,z,R,V){X(H,H.exports.meshopt_decodeIndexSequence,N,z,R,V)},decodeGltfBuffer:function(N,z,R,V,P,_){X(H,H.exports[G[P]],N,z,R,V,H.exports[U[_]])},decodeGltfBufferAsync:function(N,z,R,V,P){if(E.length>0)return k(N,z,R,G[V],U[P]);return Y.then(function(){var _=new Uint8Array(N*z);return X(H,H.exports[G[V]],_,N,z,R,H.exports[U[P]]),_})}}}();var c6={i9:{name:"i9",mass:2740,power:395000,force:15400,wheelbase:3.15,height:1.757,size:5.225,radius:0.384,tail:1.08},l7:{name:"L7",mass:2460,power:330000,force:12600,wheelbase:3,height:1.761,size:5.05,radius:0.38,tail:1.13},l9:{name:"L9",mass:2570,power:330000,force:13400,wheelbase:3.105,height:1.821,size:5.22,radius:0.38,tail:1.13}},O1=[{name:"暴雨",rain:1,mu:0.67},{name:"中雨",rain:0.57,mu:0.76},{name:"小雨",rain:0.21,mu:0.85}],pJ=0.008333333333333333;function F1(J=0){return{s:J,d:0,v:0,side:0,yaw:D8(J).yaw,spin:0,steer:0,ax:0,ay:0,roll:0,pitch:0,wheel:0,impact:0,penalty:0,elapsed:0,braking:!1,slip:0,finished:!1}}function m5(J,Q,$,W){if(J.finished)return;let Z=pJ,{mass:H,wheelbase:Y}=Q,K=9.81,X=D8(J.s),U=Math.abs(J.v),G=W.steer*(0.53/(1+U*U*0.0125)+0.009);J.steer+=(G-J.steer)*(1-Math.exp(-Z*(W.steer?6.5:10)));let E=W.gas-W.brake;J.braking=E*J.v<-0.12||W.hand;let F=E<0&&J.v<=0?5000*P8(1-U/6,0,1):Math.min(Q.force,Q.power/Math.max(U,1))*P8((56-U)/5,0,1),M=E*(E*J.v<0?H*K:F),k=0.45*J.v*U+H*K*0.015*Math.tanh(J.v*3),O=_9(J.s),N=$.rain*(1-O)*P8((U-21)/32,0,1),z=($.mu+(0.92-$.mu)*O)*(1-0.2*N-(Math.abs(J.d)>5.8?0.18:0)),R=Y*0.49,V=Y-R,P=P8(V/Y-J.ax*0.59/(Y*K),0.3,0.72),_=H*K*P*z,I=H*K*(1-P)*z,b=J.braking?P:0.47,L=J.braking?0.965:0.945,C=P8(M*b,-_*L,_*L),j=W.hand?-I*0.96*Math.tanh(2*J.v):P8(M*(1-b),-I*L,I*L),n=Math.atan2(J.side+R*J.spin,Math.max(2,U))-J.steer*P8(J.v/2,-1,1),o=Math.atan2(J.side-V*J.spin,Math.max(2,U)),v=-Math.sqrt(Math.max(0,_*_-C*C))*Math.tanh(12*n),y=-Math.sqrt(Math.max(0,I*I-j*j))*Math.tanh(14*o),g=v*Math.cos(J.steer)+C*Math.sin(J.steer),l=(C*Math.cos(J.steer)-v*Math.sin(J.steer)+j-k)/H,p=(g+y)/H;if(J.ax+=(l-J.ax)*Z*10,J.ay+=(p-J.ay)*Z*10,J.spin+=((g*R-y*V)/(H*Y*Y*0.265)-J.spin*0.38)*Z,J.v+=(l+J.side*J.spin)*Z,J.side+=(p-J.v*J.spin)*Z,U<2){let s=Z*(2-U)*13;J.spin+=(J.v*Math.tan(J.steer)/Y-J.spin)*s,J.side+=(J.spin*V-J.side)*s}if(W.hand&&U<0.15)J.v=0;J.yaw=_6(J.yaw+J.spin*Z);let r=_6(J.yaw-X.yaw),$0=Math.cos(r),q0=Math.sin(r),b0=J.v*$0-J.side*q0,s0=J.v*q0+J.side*$0;J.s+=Z*b0/(1-J.d*X.k),J.d+=Z*s0,J.impact=Math.max(0,J.impact-Z);let d0=v7-1*Math.abs($0)-Q.size*0.5*Math.abs(q0);if(Math.abs(J.d)>d0){let s=Math.sign(J.d);if(J.d=d0*s,s*s0>0){if(J.impact===0&&Math.abs(s0)>1.25)J.penalty+=2,J.impact=0.75;let Z0=b0*(1-Math.min(0.65,0.046*Math.abs(s0)+0.82*Z));J.v=Z0*$0-0.22*s0*q0,J.side=-Z0*q0-0.22*s0*$0,J.spin-=P8(s*Math.abs(s0)*0.085,-0.8,0.8)*Math.sign($0),J.spin*=0.57}}if(J.s<0){if(J.s=0,b0<0)J.v=0,J.side=0}if(J.wheel+=J.v*Z/Q.radius,J.roll+=(-J.ay*0.009-J.roll)*Z*6,J.pitch+=(-J.ax*0.005-J.pitch)*Z*7,J.slip=Math.min(1,Math.max(Math.abs(n),Math.abs(o))*6),J.elapsed+=Z,J.s>=E8)J.s=E8,J.finished=!0}var Yq=new MW().setMeshoptDecoder(d5);async function u5(J,Q){let $=c6[J],W=new h8,Z=new h8,{scene:H}=await Yq.loadAsync("./cars/"+J+".glb");W.add(Z),Z.add(H),Z.position.y=$.height/2,H.rotation.y=-Math.PI/2;let Y={},K=new Set,X=[],U=new Set;H.updateMatrixWorld(!0),H.traverse((R)=>{if(R.name.startsWith("Wheel"))(Y[R.name.slice(5,7)]??=[]).push(R);if(!R.isMesh)return;let V=R.material;if(U.has(V))return;if(U.add(V),V.name==="TailStrip")V.emissive.setRGB(1,0.004,0.01),V.emissiveIntensity=5,V.side=x8,K.add(V);else if(V.name==="HeadStrip")V.emissiveIntensity=5,V.side=x8;else if(V.name==="Pearl")V.envMapIntensity=1.62,V.onBeforeCompile=(P)=>{P.vertexShader=`varying vec3 localPos;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));`),P.fragmentShader=`varying vec3 localPos;
`+P.fragmentShader.replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec3 tile=localPos*vec3(81.,68.,81.);
          vec3 cell=floor(tile);
          float seed=fract(sin(dot(mod(cell,111.),vec3(11.1,97.2,46.)))*4523.4);
          vec3 offset=fract(tile)-.5+vec3(.5-seed,seed-.5,.1)*.45;
          float bead=(1.-smoothstep(.075,.24,length(offset)))*smoothstep(.38,1.,seed);
          normal=normalize(normal+normalize(offset)*bead*.43);
          roughnessFactor=mix(roughnessFactor,.06,bead);
        `)};else if(V.name==="Tint")V.envMapIntensity=1.4,V.color.setRGB(0.004,0.012,0.019);else if(/轮胎|luntai/.test(V.name))V.color.multiplyScalar(0.26),V.roughness=0.61,V.metalness=0.05});for(let[R,V]of Object.entries(Y)){let P=new m8;for(let b of V)P.expandByObject(b);let _=new h8,I=new h8;P.getCenter(_.position),W.add(_),_.add(I);for(let b of V)I.attach(b);X.push({hub:_,rotor:I,front:R[0]==="F"})}let G={i9:[-0.086,2.584,2.581,2.574,2.562,2.544,2.494,2.418],l7:[0.092,2.467,2.461,2.45,2.438,2.405,2.35,2.238],l9:[0.091,2.552,2.548,2.541,2.52,2.488,2.441,2.328]},[E,...q]=G[J],F=[];for(let R=-6;R<=6;R++)F.push(new A(R*0.12,E+0.026*(R/6)**4,-q[Math.abs(R)]));let M=new N8(new X1(new I7(F),60,0.014,6),new p8({color:new I0(2.7,4.2,5.5)}));Z.add(M);let k=[];function O(R,V,P,_,I,b,L){let C=new VJ(new $1({map:Q,color:b,opacity:L,transparent:!0,blending:D6,depthWrite:!1,fog:!1}));return C.position.set(R,V-$.height/2,P),C.scale.set(_,I,1),Z.add(C),C}let N={i9:2.588,l9:2.61,l7:2.49}[J];for(let R=-6;R<=6;R++){let V=R*0.117;k.push(O(V,$.tail,N-0.26*V*V,0.84,0.32,16713750,0.25))}for(let R of F)O(R.x,R.y+$.height/2,R.z-0.021,0.55,0.24,10806271,0.165);for(let R of[-1,1])O(0.78*R,0.69,-$.size/2+0.14,1.7,1.1,12446463,0.76);function z(R){for(let V of X){if(V.front)V.hub.rotation.y=-R.steer;V.rotor.rotation.x=-R.wheel}Z.rotation.z=-R.roll,Z.rotation.x=-R.pitch;for(let V of K)V.emissiveIntensity=R.braking?12:4.8;for(let V of k)V.material.opacity=R.braking?0.52:0.25}return{rig:W,update:z}}var q7=(J=0,Q=0,$=0)=>new A(J,Q,$);async function c5(J){let Q=new UW({canvas:J,powerPreference:"high-performance",antialias:!1}),$=Q.extensions.has("EXT_color_buffer_float"),W=(U0={})=>new q6(1,1,{type:$?z7:L6,...U0}),Z=W({samples:$&&!matchMedia("(pointer:coarse)").matches?2:0}),H=W(),Y=W({generateMipmaps:!0,minFilter:G6,depthBuffer:!1}),K=new LJ,X=new C8(45,1,0.065,610),U=new C8,G=new D9,[E,q,F,M]=await Promise.all(["bund.webp","storm.webp","road.jpg","city.jpg"].map((U0)=>G.loadAsync("./"+U0)));for(let U0 of[E,q,F])U0.wrapS=g6;F.wrapT=g6,F.anisotropy=4,M.colorSpace=B6,M.mapping=U9,K.environment=M,K.environmentIntensity=0.72,K.fog=new Q1(4283254,0.0068);let k={skyline:E,storms:q,asphalt:F,bloom:E5()},O={...k,time:0,flash:0,wet:1,speed:0,brake:0,carLength:5.225,shake:0,image:Z.texture,soft:Y.texture,reflected:H.texture,resolution:new O0,tunnel:new O0(...C6),screen:new O0,carPos:new O0,heading:new O0},N=Object.fromEntries(Object.entries(O).map(([U0,R0])=>[U0,{value:R0}])),z=q5(K,k,N),R=new SJ(13034751,3425116,1.19),V=new P7(13822463,1.72),P=new P7(9817087,1.85),_=new V9(16763530,55,16);V.position.set(-4,9,-6),P.position.set(5,3,6),K.add(R,V,P,_);let I={},b,L=1;async function C(U0){if(!I[U0])I[U0]=await u5(U0,k.bloom);if(b)K.remove(b.rig);b=I[U0],K.add(b.rig),N.carLength.value=c6[U0].size}let j=(U0)=>new N8(new d6(2,2),new l8({uniforms:N,depthTest:!1,depthWrite:!1,vertexShader:X5,fragmentShader:U0})),n=new U7(-1,1,1,-1,0,1),o=j(G5),v=j(U5);function y(){let U0=innerWidth,R0=innerHeight,L0=Math.min(devicePixelRatio,1.6,Math.sqrt(2260000/(U0*R0)))*L,J8=Math.max(2,Math.round(U0*L0)),c0=Math.max(2,Math.round(R0*L0));X.aspect=U0/R0,Q.setSize(J8,c0,!1),Z.setSize(J8,c0),H.setSize(Math.round(J8*0.54),Math.round(c0*0.54)),Y.setSize(Math.round(J8/4),Math.round(c0/4)),N.resolution.value.set(J8,c0),N.screen.value.set(J8,c0)}addEventListener("resize",y),y();let g=6200,l=new Float32Array(g*6),p=new k8,r=Float32Array.from({length:g*3},Math.random),$0=new M8(l,3).setUsage(B$);p.setAttribute("position",$0);let q0=new k9(p,new w7({color:10406376,transparent:!0,opacity:0.18,blending:D6,depthWrite:!1}));q0.frustumCulled=!1,K.add(q0);let b0=new k8,s0=520,d0=new M8(new Float32Array(s0*3),3);b0.setAttribute("position",d0);let s=new H7(b0,new l6({map:k.bloom,size:1.14,color:11390945,opacity:0.3,transparent:!0,blending:D6,depthWrite:!1}));s.frustumCulled=!1,K.add(s);let Z0=q7();function Y0(U0,R0,L0,J8){let c0=Math.floor(g*L0);p.setDrawRange(0,c0*2);let{x:W8,z:w}=X.position,D=P8((W8-Z0.x)*0.63,-0.58,0.58),x=P8((w-Z0.z)*0.63,-0.58,0.58);Z0.copy(X.position),q0.material.opacity=J8?0.168:0.185;for(let c=0;c<c0;c++){let i=c*3,u=i*2,N0=r[i],t=r[i+1],k0=r[i+2],P0=(N0*27+R0*1.6-W8%27+54)%27-13.5+W8,e=(t*27-w%27+54)%27-13.5+w,K0=((k0*13-R0*(10+2.3*N0))%13+13)%13,z0=0.137+t*0.25;l[u]=P0,l[u+1]=K0,l[u+2]=e,l[u+3]=P0-0.21*z0+D,l[u+4]=K0+z0,l[u+5]=e+x}if($0.needsUpdate=!0,s.visible=!J8&&U0.v>2,!s.visible)return;s.position.copy(b.rig.position),s.rotation.copy(b.rig.rotation),s.material.opacity=Math.min(U0.v/90,0.42)*L0;for(let c=0;c<s0;c++){let i=(r[c]+R0*1.88)%1,u=c%2?1:-1;d0.setXYZ(c,u*(0.87+i*(r[c+900]-0.25)*2),0.1+i*(1.5-i)*r[c+600]*Math.min(U0.v/15,2),1.73+i*U0.v*0.45)}d0.needsUpdate=!0}let B0=q7(),S0=q7(),w0=q7(),q8=0,T=0,X8=0,x0=0,j0;function D0(U0,R0,L0,J8,c0,W8,w){if(!b)return;let D=R0==="garage",x=R0==="drive",c=X.aspect<=1,i=_9(U0.s),u=Math.abs(U0.v),N0=D8(U0.s,U0.d),t=b.rig.position.set(N0.x,0,N0.z);b.rig.rotation.y=-U0.yaw,b.update(U0);let k0=D8(U0.s+8,U0.d),P0=D8(Math.round((U0.s-9)/30)*30+9,U0.d<0?-5.48:5.48);if(_.position.set(P0.x,6.4,P0.z),i>0)_.position.lerp(q7(t.x,5.75,t.z),i);_.intensity=55+i*(23+12*Math.cos(U0.s*1.2566)),R.intensity=1.19-i*0.53,P.intensity=1.85-i*1.33,K.environmentIntensity=0.72-0.49*i,K.fog.color.setRGB(0.052-0.021*i,0.103-0.069*i,0.18-0.129*i),K.fog.density=0.0053+L0*0.0023,N.time.value=c0,N.wet.value=L0*(1-0.93*i),N.brake.value=+U0.braking,N.speed.value=u/49,N.shake.value=U0.impact,N.carPos.value.set(t.x,t.z),N.heading.value.set(Math.sin(U0.yaw),-Math.cos(U0.yaw));let e=c0%17.9,K0=L0>0.8?Math.exp(-Math.abs(e-9.3)*13)+0.48*Math.exp(-Math.abs(e-9.6)*21):0;N.flash.value=K0*(1-i),V.intensity=(1.43+K0*3.2)*(1-0.84*i);let z0=c?55:43;if(D){let H0=w-0.66+Math.sin(c0*0.16)*0.052,y0=c?6.15/X.aspect+0.35:Math.max(6.05,11.68/X.aspect+1.3);S0.set(Math.sin(H0)*y0,1.36+0.095*Math.cos(c0*0.39),Math.cos(H0)*y0),w0.copy(t).add(S0),B0.copy(t).y=0.86,X.fov=c?49:36,X.setViewOffset(innerWidth,innerHeight,D&&!c?-innerWidth*0.139:innerWidth*0.036,c?innerHeight*0.094:-innerHeight*0.048,innerWidth,innerHeight),X.position.copy(w0),q8=U0.yaw}else{if(X.clearViewOffset(),j0!==U0)q8=U0.yaw;j0=U0,q8+=_6(U0.yaw-q8)*(1-Math.exp(-W8*7));let H0=J8===2,y0=J8===1,S=H0?U0.yaw:q8,X0=H0?-1.17:(y0?6.42:8.9)+(c?2.28:0)+u*0.018;if(S0.set(-Math.sin(S)*X0,H0?1.32:y0?1.66:2.92,Math.cos(S)*X0),w0.copy(t).add(S0),!H0){let W0=D8(U0.s-X0*Math.cos(S-N0.yaw)),F0=q7(Math.cos(W0.yaw),0,Math.sin(W0.yaw)),J0=(w0.x-W0.x)*F0.x+(w0.z-W0.z)*F0.z;w0.addScaledVector(F0,P8(J0,-6.92,6.92)-J0)}if(w0.y+=0.004*Math.sin(c0*51)*Math.min(1,u/30)+Math.max(0,U0.impact-0.5)*0.38*Math.sin(c0*105),B0.set(t.x+Math.sin(S)*10,H0?1.06:y0?0.95:0.34,t.z-Math.cos(S)*10),!H0)B0.lerp(q7(k0.x,0.66,k0.z),0.18);X.fov=z0+(H0?21:y0?6:0)+Math.min(u*0.23,11),X.position.copy(w0)}X.lookAt(B0),X.updateProjectionMatrix(),Y0(U0,c0,L0*(1-i),D),U.copy(X),U.position.y*=-1,U.up.set(0,1,0);let _0=X.getWorldDirection(q7());if(_0.y*=-1,U.lookAt(_0.add(U.position)),U.projectionMatrix.elements[9]*=-1,z.visible=q0.visible=s.visible=!1,Q.setRenderTarget(H),Q.render(K,U),z.visible=q0.visible=!0,s.visible=!D&&U0.v>2,Q.setRenderTarget(Z),Q.render(K,X),Q.setRenderTarget(Y),Q.render(o,n),Q.setRenderTarget(null),Q.render(v,n),x&&++X8>15){if(T=T*0.925+W8*0.075,c0-x0>2.4&&(T>0.031&&L>0.62||T<0.0178&&L<1))L=P8(L+(T>0.031?-0.15:0.08),0.62,1),x0=c0,y()}}return{select:C,draw:D0}}var j8,n5,s5,lJ,DW,o5,I9;function dJ(J){if(!j8){let $=function(Z,H){let Y=j8.createBufferSource(),K=j8.createBiquadFilter(),X=j8.createGain();return Y.buffer=Q,Y.loop=!0,K.type=Z,K.frequency.value=H,X.gain.value=0,Y.connect(K).connect(X).connect(I9),Y.start(),X.gain};j8=new AudioContext,I9=j8.createGain(),I9.gain.value=0,I9.connect(j8.destination);let Q=j8.createBuffer(2,j8.sampleRate*3,j8.sampleRate);for(let Z=0;Z<2;Z++){let H=Q.getChannelData(Z);for(let Y=0;Y<H.length;Y++)H[Y]=Math.random()*2-1}n5=$("bandpass",2850),o5=$("lowpass",450),s5=$("bandpass",960),lJ=j8.createOscillator();let W=j8.createGain();DW=W.gain,DW.value=0,lJ.connect(W).connect(I9),lJ.start()}if(J)j8.resume();I9.gain.setTargetAtTime(J?0.72:0,j8.currentTime,0.05)}function i5(J,Q,$,W){if(!j8)return;let Z=j8.currentTime,H=$?Math.abs(Q.v)/50:0;n5.setTargetAtTime((0.035+0.11*J)*($?1:0.66),Z,0.12),o5.setTargetAtTime(0.032+0.51*H,Z,0.15),s5.setTargetAtTime(H*(0.19+0.17*J+0.24*Q.slip),Z,0.07),DW.setTargetAtTime(H*(W?0.047:0.018),Z,0.09),lJ.frequency.setTargetAtTime(60+H*490,Z,0.042)}var h0=(J)=>document.getElementById(J),M1=h0("world"),T9=h0("panel"),cJ=document.querySelectorAll("[data-car]"),I6=new Set,h7={gas:0,brake:0,steer:0,hand:!1},v8="garage",n6="i9",x7=0,n0=F1(),mJ=0,VW,aJ=0,b7=!1,LW=0,uJ=0,nJ=0,a5=0,sJ=!1,BW=!1,oJ=(J)=>[Math.floor(J/60),Math.floor(J%60)].map((Q)=>String(Q).padStart(2,"0")).join(":")+"."+String(Math.floor(J*1000)%1000).padStart(3,"0"),r5=()=>["rainline",n6,x7].join("-");function P9(){try{return Number(localStorage.getItem(r5()))||0}catch{return 0}}function rJ(){for(let J of cJ)J.setAttribute("aria-pressed",J.dataset.car===n6);for(let J of document.querySelectorAll("[data-rain]"))J.setAttribute("aria-pressed",+J.dataset.rain===x7);h0("best").textContent=P9()?oJ(P9()):"--:--.---",h0("variant").textContent="理想 "+c6[n6].name,h0("driver").textContent=c6[n6].name+" · "+O1[x7].name}function k1(J,Q=1.6){h0("notice").textContent=J,a5=nJ+Q}function Kq(){I6.clear(),document.querySelectorAll(".hold").forEach((J)=>J.classList.remove("hold"))}function tJ(J){if(v8=J,document.body.dataset.mode=v8,Kq(),uJ=0,T9.open)T9.close();document.activeElement?.blur()}function eJ(){if(BW){location.reload();return}if(!sJ)return;tJ("drive"),n0=F1(),k1(matchMedia("(pointer:coarse)").matches?"按住加速起步":"按 W 或 ↑ 起步",1/0),rJ()}function t5(J,Q,$){let W=h0(J);W.querySelector("use").setAttribute("href","#"+Q),W.title=$,W.setAttribute("aria-label",$)}function A9(J){let Q=J==="help",$=J==="pause";if(!Q)tJ(J);if(h0("heading").textContent=Q?"操作说明":$?"暂停":"计时完成",h0("state").textContent=Q?"CONTROLS":$?"PAUSED":"FINISH",h0("how").hidden=!Q,h0("summary").hidden=Q,h0("again").hidden=!$,h0("back").hidden=Q,h0("resume").textContent=Q?"知道了":$?"继续驾驶":"再跑一圈",!Q){let W=n0.elapsed+n0.penalty;if(!$&&(!P9()||W<P9())){h0("state").textContent="PERSONAL BEST";try{localStorage.setItem(r5(),W)}catch{}}h0("summary").textContent="理想 "+c6[n6].name+" · "+O1[x7].name+" · "+(n0.s/1000).toFixed(2)+` km
`+"总用时 "+oJ(W)+"　罚时 "+n0.penalty+" 秒"+(!$&&P9()?`
个人最佳 `+oJ(P9()):"")}T9.showModal()}function e5(){if(v8==="pause")tJ("drive");else if(v8==="finish")eJ();else T9.close()}function JY(){tJ("garage"),n0=F1(),aJ=0,rJ()}function QY(){let{elapsed:J,penalty:Q,s:$}=n0;if(!J)return;n0=F1($),n0.elapsed=J,n0.penalty=Q+3,k1("重置车身  +3 秒")}function $Y(){mJ=(mJ+1)%3,k1(["跟车视角","低机位","引擎盖视角"][mJ])}async function WY(J){sJ=!1,h0("start").disabled=!0,h0("startText").textContent="正在加载";for(let Q of cJ)Q.disabled=!0;try{await VW.select(J),n6=J,rJ(),h0("startText").textContent="开始驾驶",sJ=!0}catch(Q){console.error(Q),h0("startText").textContent="加载失败，点击重试",BW=!0}finally{h0("start").disabled=!1;for(let Q of cJ)Q.disabled=!1}}for(let J of cJ)J.onclick=()=>{if(sJ&&J.dataset.car!==n6)WY(J.dataset.car)};for(let J of document.querySelectorAll("[data-rain]"))J.onclick=()=>{x7=+J.dataset.rain,rJ()};h0("start").onclick=eJ;h0("again").onclick=eJ;h0("assist").onclick=()=>A9("help");h0("pauseGame").onclick=()=>A9("pause");h0("resume").onclick=e5;h0("recover").onclick=QY;h0("changeView").onclick=$Y;h0("back").onclick=JY;T9.oncancel=(J)=>{if(J.preventDefault(),v8==="finish")JY();else e5()};h0("sound").onclick=()=>{b7=!b7,dJ(b7),t5("sound",b7?"speaker":"muted",b7?"静音":"开启声音")};h0("fullscreen").hidden=!document.fullscreenEnabled;h0("fullscreen").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.onfullscreenchange=()=>t5("fullscreen",document.fullscreenElement?"shrink":"expand",document.fullscreenElement?"退出全屏":"全屏");var L8=h0("map").getContext("2d"),iJ=new Path2D,ZY=({x:J,z:Q})=>[200+(J-492)*0.255,200+(Q+310)*0.255];for(let J=0;J<E8;J+=8)iJ.lineTo(...ZY(D8(J)));iJ.closePath();function Xq(){h0("clock").textContent=oJ(n0.elapsed+n0.penalty),h0("penalty").textContent=n0.penalty?"+"+n0.penalty+" 秒":"",h0("progress").textContent="赛段 "+(1+Math.min(y7-1,Math.floor(n0.s*y7/E8)))+" / "+y7,h0("done").style.width=n0.s/E8*100+"%",h0("remaining").textContent="剩余 "+((E8-n0.s)/1000).toFixed(2)+" km",h0("speed").textContent=Math.round(Math.abs(n0.v)*3.6),h0("gear").textContent=n0.v<-0.15?"R":"D",h0("power").style.width=P8(Math.abs(n0.v)/0.55,1,100)+"%",h0("traction").textContent=n0.slip>0.54?"轮胎打滑":n0.braking?"制动":"",h0("hints").style.opacity=n0.elapsed>7?"0":"1";let J=D8(n0.s),Q=D8(n0.s+P8(n0.v*3.3,68,142));if(nJ>=a5){let Z=_6(Q.yaw-J.yaw);h0("notice").textContent=Math.abs(_6(n0.yaw-J.yaw))>1.75?"逆向行驶":Math.abs(Z)>0.4&&n0.v>19?(Z>0?"前方右弯":"前方左弯")+" · 减速":""}L8.clearRect(0,0,400,400),L8.strokeStyle="#00152ed9",L8.lineWidth=19,L8.stroke(iJ),L8.strokeStyle="#eeffffd9",L8.lineWidth=9,L8.stroke(iJ);let[$,W]=ZY(J);L8.save(),L8.translate($,W),L8.rotate(n0.yaw),L8.fillStyle="#ccff44",L8.strokeStyle="#152419",L8.lineWidth=4,L8.beginPath(),L8.moveTo(0,-23),L8.lineTo(16,17),L8.lineTo(0,11),L8.lineTo(-16,17),L8.closePath(),L8.fill(),L8.stroke(),L8.restore()}var R1;M1.onpointerdown=(J)=>{if(v8!=="garage")return;R1={x:J.clientX,orbit:aJ},M1.setPointerCapture(J.pointerId)};M1.onpointermove=(J)=>{if(R1&&v8==="garage")aJ=R1.orbit+(J.clientX-R1.x)*5/innerWidth};M1.onlostpointercapture=()=>R1=null;var HY={ArrowUp:"KeyW",ArrowDown:"KeyS",ArrowLeft:"KeyA",ArrowRight:"KeyD"};addEventListener("keydown",(J)=>{if(T9.open||J.altKey||J.metaKey||J.ctrlKey)return;if(v8==="garage"){if(J.code==="Enter"&&(J.target===document.body||J.target.matches("[data-car],[data-rain]")))J.preventDefault(),eJ();return}if(v8!=="drive")return;let Q=HY[J.code]||J.code;if(["KeyW","KeyS","KeyA","KeyD","Space"].includes(Q))J.preventDefault(),I6.add(Q);if(J.repeat)return;if(Q==="KeyR")QY();if(Q==="KeyC")$Y();if(Q==="Escape"||Q==="KeyP")J.preventDefault(),A9("pause")});addEventListener("keyup",(J)=>I6.delete(HY[J.code]||J.code));for(let J of document.querySelectorAll("[data-key]")){let Q=J.dataset.key;J.onpointerdown=($)=>{$.preventDefault(),J.setPointerCapture($.pointerId),J.classList.add("hold"),I6.add(Q)},J.onlostpointercapture=()=>{I6.delete(Q),J.classList.remove("hold")},J.oncontextmenu=($)=>$.preventDefault()}addEventListener("blur",()=>{if(v8==="drive")A9("pause")});document.addEventListener("visibilitychange",()=>{if(document.hidden){if(v8==="drive")A9("pause");if(b7)dJ(!1)}else if(b7)dJ(!0);LW=0});function YY(J){let Q=Math.min(0.25,(J-(LW||J))/1000);if(LW=J,v8==="garage"||v8==="drive")nJ+=Q;if(v8==="drive"){if(h7.gas=+I6.has("KeyW"),h7.brake=+I6.has("KeyS"),h7.steer=I6.has("KeyD")-I6.has("KeyA"),h7.hand=I6.has("Space"),n0.elapsed||h7.gas){if(!n0.elapsed)k1("计时开始",1);uJ+=Q;while(uJ>=pJ){let W=n0.penalty;if(m5(n0,c6[n6],O1[x7],h7),n0.penalty>W)k1("碰撞护栏  +2 秒");uJ-=pJ}}if(Xq(),n0.finished)A9("finish")}let $=O1[x7].rain;VW.draw(n0,v8,$,mJ,nJ,Q,aJ),i5($*(1-_9(n0.s)),n0,v8==="drive",h7.gas),requestAnimationFrame(YY)}try{await document.fonts.load("16px Russo"),VW=await c5(M1),await WY(n6),requestAnimationFrame(YY)}catch(J){console.error(J),h0("startText").textContent="请启用 WebGL 2 后重试",BW=!0,h0("start").disabled=!1}
