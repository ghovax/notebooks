function Je(e=0,t=Number.MAX_SAFE_INTEGER){let n=e;return()=>{let i=n;return n=(n+1)%t,i}}var Zt;(function(e){function t(i){return{ref:i}}e.create=t;function n(i,a){return i.ref=a,i}e.set=n})(Zt||(Zt={}));var qa=Je(0,2147483647),ln;(function(e){function t(i,a){return{id:qa(),version:0,value:i,metadata:a}}e.create=t;function n(i,a){return{id:i.id,version:i.version+1,value:a,metadata:i.metadata}}e.withValue=n})(ln||(ln={}));var je;(function(e){function t(s,x){return Zt.create(ln.create(s,x))}e.create=t;function n(s,x){return Zt.set(s,ln.withValue(s.ref,x))}e.update=n;function i(s,x){return Zt.set(s,x)}e.set=i;function a(s,x){return s.ref.value!==x?n(s,x):s}e.updateIfChanged=a})(je||(je={}));function Qe(e,t,n){return Math.abs(e-t)<=n}function Kt(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t,n){return e+(t-e)*n}function dn(e,t,n,i,a,s){let x=(n-e)*s,m=(i-t)*s,h=a*a,z=a*h;return(2*t-2*n+x+m)*z+(-3*t+3*n-2*x-m)*h+x*a+t}function mn(e,t,n,i){let a=1-i;return a*a*e+2*a*i*t+i*i*n}var Nn=isFinite;function y(){return y.zero()}(function(e){function t(){let p=[.1,0,0];return p[0]=0,p}e.zero=t;function n(p){let T=t();return T[0]=p[0],T[1]=p[1],T[2]=p[2],T}e.clone=n;function i(p){return Array.isArray(p)&&p.length===3}e.is=i;function a(p){return Nn(p[0])&&Nn(p[1])&&Nn(p[2])}e.isFinite=a;function s(p){return Number.isInteger(p[0])&&Number.isInteger(p[1])&&Number.isInteger(p[2])}e.isInteger=s;function x(p){return Number.isNaN(p[0])||Number.isNaN(p[1])||Number.isNaN(p[2])}e.hasNaN=x;function m(p){return p[0]=NaN,p[1]=NaN,p[2]=NaN,p}e.setNaN=m;function h(p){return f(p.x,p.y,p.z)}e.fromObj=h;function z(p){return{x:p[0],y:p[1],z:p[2]}}e.toObj=z;function _(p,T,A){return p[0]=T[A+0],p[1]=T[A+1],p[2]=T[A+2],p}e.fromArray=_;function D(p,T,A){return T[A+0]=p[0],T[A+1]=p[1],T[A+2]=p[2],T}e.toArray=D;function f(p,T,A){let W=t();return W[0]=p,W[1]=T,W[2]=A,W}e.create=f;function R(p){let T=t();return T[0]=p[0],T[1]=p[1],T[2]=p[2],T}e.ofArray=R;function w(p,T,A,W){return p[0]=T,p[1]=A,p[2]=W,p}e.set=w;function P(p,T){return p[0]=T[0],p[1]=T[1],p[2]=T[2],p}e.copy=P;function F(p,T,A){return p[0]=T[0]+A[0],p[1]=T[1]+A[1],p[2]=T[2]+A[2],p}e.add=F;function B(p,T,A){return p[0]=T[0]-A[0],p[1]=T[1]-A[1],p[2]=T[2]-A[2],p}e.sub=B;function X(p,T,A){return p[0]=T[0]*A[0],p[1]=T[1]*A[1],p[2]=T[2]*A[2],p}e.mul=X;function Y(p,T,A){return p[0]=T[0]/A[0],p[1]=T[1]/A[1],p[2]=T[2]/A[2],p}e.div=Y;function U(p,T,A){return p[0]=T[0]%A[0],p[1]=T[1]%A[1],p[2]=T[2]%A[2],p}e.mod=U;function E(p,T,A){return p[0]=T[0]*A,p[1]=T[1]*A,p[2]=T[2]*A,p}e.scale=E;function C(p,T,A,W){return p[0]=T[0]+A[0]*W,p[1]=T[1]+A[1]*W,p[2]=T[2]+A[2]*W,p}e.scaleAndAdd=C;function G(p,T,A,W){return p[0]=T[0]-A[0]*W,p[1]=T[1]-A[1]*W,p[2]=T[2]-A[2]*W,p}e.scaleAndSub=G;function J(p,T,A){return p[0]=T[0]+A,p[1]=T[1]+A,p[2]=T[2]+A,p}e.addScalar=J;function ee(p,T,A){return p[0]=T[0]-A,p[1]=T[1]-A,p[2]=T[2]-A,p}e.subScalar=ee;function pe(p,T){return p[0]=Math.round(T[0]),p[1]=Math.round(T[1]),p[2]=Math.round(T[2]),p}e.round=pe;function S(p,T){return p[0]=Math.ceil(T[0]),p[1]=Math.ceil(T[1]),p[2]=Math.ceil(T[2]),p}e.ceil=S;function N(p,T){return p[0]=Math.floor(T[0]),p[1]=Math.floor(T[1]),p[2]=Math.floor(T[2]),p}e.floor=N;function l(p,T){return p[0]=Math.trunc(T[0]),p[1]=Math.trunc(T[1]),p[2]=Math.trunc(T[2]),p}e.trunc=l;function u(p,T){return p[0]=Math.abs(T[0]),p[1]=Math.abs(T[1]),p[2]=Math.abs(T[2]),p}e.abs=u;function o(p,T,A){return p[0]=Math.min(T[0],A[0]),p[1]=Math.min(T[1],A[1]),p[2]=Math.min(T[2],A[2]),p}e.min=o;function d(p,T,A){return p[0]=Math.max(T[0],A[0]),p[1]=Math.max(T[1],A[1]),p[2]=Math.max(T[2],A[2]),p}e.max=d;function v(p,T,A,W){return p[0]=Math.max(A[0],Math.min(W[0],T[0])),p[1]=Math.max(A[1],Math.min(W[1],T[1])),p[2]=Math.max(A[2],Math.min(W[2],T[2])),p}e.clamp=v;function M(p,T){let A=T[0]-p[0],W=T[1]-p[1],le=T[2]-p[2];return Math.sqrt(A*A+W*W+le*le)}e.distance=M;function V(p,T){let A=T[0]-p[0],W=T[1]-p[1],le=T[2]-p[2];return A*A+W*W+le*le}e.squaredDistance=V;function H(p){let T=p[0],A=p[1],W=p[2];return Math.sqrt(T*T+A*A+W*W)}e.magnitude=H;function ne(p){let T=p[0],A=p[1],W=p[2];return T*T+A*A+W*W}e.squaredMagnitude=ne;function ge(p,T,A){return E(p,Pe(p,T),A)}e.setMagnitude=ge;function Re(p,T){return p[0]=-T[0],p[1]=-T[1],p[2]=-T[2],p}e.negate=Re;function Ee(p,T){return p[0]=1/T[0],p[1]=1/T[1],p[2]=1/T[2],p}e.inverse=Ee;function Pe(p,T){let A=T[0],W=T[1],le=T[2],se=A*A+W*W+le*le;return se>0&&(se=1/Math.sqrt(se),p[0]=T[0]*se,p[1]=T[1]*se,p[2]=T[2]*se),p}e.normalize=Pe;function De(p,T){return p[0]*T[0]+p[1]*T[1]+p[2]*T[2]}e.dot=De;function Be(p,T,A){let W=T[0],le=T[1],se=T[2],ve=A[0],qe=A[1],$e=A[2];return p[0]=le*$e-se*qe,p[1]=se*ve-W*$e,p[2]=W*qe-le*ve,p}e.cross=Be;function Ae(p,T,A,W){let le=T[0],se=T[1],ve=T[2];return p[0]=le+W*(A[0]-le),p[1]=se+W*(A[1]-se),p[2]=ve+W*(A[2]-ve),p}e.lerp=Ae;let Se=t();function g(p,T,A,W){let le=Kt(De(T,A),-1,1),se=Math.acos(le)*W;return C(Se,A,T,-le),Pe(Se,Se),F(p,E(p,T,Math.cos(se)),E(Se,Se,Math.sin(se)))}e.slerp=g;function I(p,T,A,W,le,se){let ve=se*se,qe=ve*(2*se-3)+1,$e=ve*(se-2)+se,Ze=ve*(se-1),dt=ve*(3-2*se);return p[0]=T[0]*qe+A[0]*$e+W[0]*Ze+le[0]*dt,p[1]=T[1]*qe+A[1]*$e+W[1]*Ze+le[1]*dt,p[2]=T[2]*qe+A[2]*$e+W[2]*Ze+le[2]*dt,p}e.hermite=I;function j(p,T,A,W,le,se){let ve=1-se,qe=ve*ve,$e=se*se,Ze=qe*ve,dt=3*se*qe,Rt=3*$e*ve,Dt=$e*se;return p[0]=T[0]*Ze+A[0]*dt+W[0]*Rt+le[0]*Dt,p[1]=T[1]*Ze+A[1]*dt+W[1]*Rt+le[1]*Dt,p[2]=T[2]*Ze+A[2]*dt+W[2]*Rt+le[2]*Dt,p}e.bezier=j;function Ce(p,T,A,W,le){return p[0]=mn(T[0],A[0],W[0],le),p[1]=mn(T[1],A[1],W[1],le),p[2]=mn(T[2],A[2],W[2],le),p}e.quadraticBezier=Ce;function b(p,T,A,W,le,se,ve){return p[0]=dn(T[0],A[0],W[0],le[0],se,ve),p[1]=dn(T[1],A[1],W[1],le[1],se,ve),p[2]=dn(T[2],A[2],W[2],le[2],se,ve),p}e.spline=b;function O(p,T){let A=Math.random()*2*Math.PI,W=Math.random()*2-1,le=Math.sqrt(1-W*W)*T;return p[0]=Math.cos(A)*le,p[1]=Math.sin(A)*le,p[2]=W*T,p}e.random=O;function Z(p,T,A){let W=T[0],le=T[1],se=T[2],ve=1/(A[3]*W+A[7]*le+A[11]*se+A[15]||1);return p[0]=(A[0]*W+A[4]*le+A[8]*se+A[12])*ve,p[1]=(A[1]*W+A[5]*le+A[9]*se+A[13])*ve,p[2]=(A[2]*W+A[6]*le+A[10]*se+A[14])*ve,p}e.transformMat4=Z;function K(p,T,A){let W=T[0],le=T[1],se=T[2];return p[0]=A[0]*W+A[4]*le+A[8]*se,p[1]=A[1]*W+A[5]*le+A[9]*se,p[2]=A[2]*W+A[6]*le+A[10]*se,Pe(p,p)}e.transformDirection=K;function ce(p,T,A,W,le,se){let ve=T[0+le],qe=T[1+le],$e=T[2+le],Ze=1/(A[3+se]*ve+A[7+se]*qe+A[11+se]*$e+A[15+se]||1);return p[0+W]=(A[0+se]*ve+A[4+se]*qe+A[8+se]*$e+A[12+se])*Ze,p[1+W]=(A[1+se]*ve+A[5+se]*qe+A[9+se]*$e+A[13+se])*Ze,p[2+W]=(A[2+se]*ve+A[6+se]*qe+A[10+se]*$e+A[14+se])*Ze,p}e.transformMat4Offset=ce;function xe(p,T,A,W,le,se){let ve=T[0+le],qe=T[1+le],$e=T[2+le];p[0+W]=A[0+se]*ve+A[4+se]*qe+A[8+se]*$e,p[1+W]=A[1+se]*ve+A[5+se]*qe+A[9+se]*$e,p[2+W]=A[2+se]*ve+A[6+se]*qe+A[10+se]*$e;let Ze=Math.hypot(p[0+W],p[1+W],p[2+W]);return Ze>0&&(p[0+W]/=Ze,p[1+W]/=Ze,p[2+W]/=Ze),p}e.transformDirectionOffset=xe;function de(p,T,A){let W=T[0],le=T[1],se=T[2];return p[0]=W*A[0]+le*A[3]+se*A[6],p[1]=W*A[1]+le*A[4]+se*A[7],p[2]=W*A[2]+le*A[5]+se*A[8],p}e.transformMat3=de;function ye(p,T,A){let W=T[0],le=T[1],se=T[2],ve=A[0],qe=A[1],$e=A[2],Ze=A[3],dt=Ze*W+qe*se-$e*le,Rt=Ze*le+$e*W-ve*se,Dt=Ze*se+ve*le-qe*W,Bn=-ve*W-qe*le-$e*se;return p[0]=dt*Ze+Bn*-ve+Rt*-$e-Dt*-qe,p[1]=Rt*Ze+Bn*-qe+Dt*-ve-dt*-$e,p[2]=Dt*Ze+Bn*-$e+dt*-qe-Rt*-ve,p}e.transformQuat=ye;function _e(p,T){let A=Math.sqrt(ne(p)*ne(T));if(A===0)return Math.PI/2;let W=De(p,T)/A;return Math.acos(Kt(W,-1,1))}e.angle=_e;let Me=t(),we=t(),Ge=t(),at=t(),et=t(),rt=t(),tt=t();function r(p,T,A,W){B(Me,p,T),B(we,A,T),B(Ge,T,A),B(at,W,A),Be(et,Me,we),Be(rt,Ge,at);let le=_e(et,rt);return Be(tt,et,rt),De(we,tt)>0?le:-le}e.dihedralAngle=r;function c(p,T,A,W){return e.set(p,W*Math.cos(A)*Math.sin(T),W*Math.sin(A)*Math.sin(T),W*Math.cos(T))}e.directionFromSpherical=c;function L(p,T){return p[0]===T[0]&&p[1]===T[1]&&p[2]===T[2]}e.exactEquals=L;function k(p,T){let A=p[0],W=p[1],le=p[2],se=T[0],ve=T[1],qe=T[2];return Math.abs(A-se)<=1e-6*Math.max(1,Math.abs(A),Math.abs(se))&&Math.abs(W-ve)<=1e-6*Math.max(1,Math.abs(W),Math.abs(ve))&&Math.abs(le-qe)<=1e-6*Math.max(1,Math.abs(le),Math.abs(qe))}e.equals=k;let $=t();function Q(p,T,A){let W=_e(T,A);if(Math.abs(W)<1e-4)return ie.setIdentity(p);if(Math.abs(W-Math.PI)<1e-6)return ie.fromRotation(p,Math.PI,Math.abs(T[0])<.9?e.unitX:e.unitZ);let le=Be($,T,A);return ie.fromRotation(p,W,le)}e.makeRotation=Q;let te=e();function oe(p,T,A,W){let le=Math.cos(W),se=Math.sin(W),ve=e.dot(T,A);return e.cross(te,A,T),p[0]=T[0]*le+te[0]*se+A[0]*ve*(1-le),p[1]=T[1]*le+te[1]*se+A[1]*ve*(1-le),p[2]=T[2]*le+te[2]*se+A[2]*ve*(1-le),p}e.rotateAroundAxis=oe;function fe(p){return p[0]===0&&p[1]===0&&p[2]===0}e.isZero=fe;function ae(p,T,A,W){B(p,T,W);let le=De(A,p)/ne(A);return F(p,E(p,A,le),W)}e.projectPointOnVector=ae;let re=t();function me(p,T,A,W){return Pe(re,A),B(p,T,W),B(p,T,E(re,re,De(p,re)))}e.projectPointOnPlane=me;function he(p,T,A){let W=De(A,T)/ne(A);return E(p,A,W)}e.projectOnVector=he;let ue=t();function be(p,T,A){return he(ue,T,A),B(p,T,ue)}e.projectOnPlane=be;function Te(p,T,A){return Pe(p,Be(p,Be(p,T,A),T)),!e.isZero(p)||(p[0]=1,p[1]=0,p[2]=0,Pe(p,Be(p,Be(p,T,p),T)),!e.isZero(p))||(p[0]=0,p[1]=1,p[2]=0,Pe(p,Be(p,Be(p,T,p),T)),!e.isZero(p))||(Pe(p,A),!e.isZero(p))||(p[0]=1,p[1]=0,p[2]=0),p}e.orthogonalize=Te;function Fe(p,T,A){return De(T,A)>0?P(p,T):Re(p,P(p,T)),p}e.matchDirection=Fe;function Ve(p,T){if(fe(T))return P(p,e.unitX);{let A=t();return Math.abs(T[0])<Math.abs(T[1])&&Math.abs(T[0])<Math.abs(T[2])?(A[0]=0,A[1]=T[2],A[2]=-T[1]):Math.abs(T[1])<Math.abs(T[2])?(A[0]=-T[2],A[1]=0,A[2]=T[0]):(A[0]=T[1],A[1]=-T[0],A[2]=0),Pe(p,A)}}e.orthogonalDirection=Ve;let He=t(),Ne=t();function Oe(p,T,A,W){return B(He,A,T),B(Ne,W,T),Pe(p,Be(p,He,Ne))}e.triangleNormal=Oe;let Le=t();function ze(p,T,A){return e.scaleAndAdd(p,T,e.sub(Le,A,T),.5)}e.center=ze;function Ue(p,T){return`[${p[0].toPrecision(T)} ${p[1].toPrecision(T)} ${p[2].toPrecision(T)}]`}e.toString=Ue,e.origin=f(0,0,0),e.unit=f(1,1,1),e.negUnit=f(-1,-1,-1),e.unitX=f(1,0,0),e.unitY=f(0,1,0),e.unitZ=f(0,0,1),e.negUnitX=f(-1,0,0),e.negUnitY=f(0,-1,0),e.negUnitZ=f(0,0,-1)})(y||(y={}));function it(){return it.zero()}(function(e){function t(){let g=[.1,0,0,0,0,0,0,0,0];return g[0]=0,g}e.zero=t;function n(){let g=t();return g[0]=1,g[1]=0,g[2]=0,g[3]=0,g[4]=1,g[5]=0,g[6]=0,g[7]=0,g[8]=1,g}e.identity=n;function i(g){return g[0]=1,g[1]=0,g[2]=0,g[3]=0,g[4]=1,g[5]=0,g[6]=0,g[7]=0,g[8]=1,g}e.setIdentity=i;function a(g,I,j){return I[j+0]=g[0],I[j+1]=g[1],I[j+2]=g[2],I[j+3]=g[3],I[j+4]=g[4],I[j+5]=g[5],I[j+6]=g[6],I[j+7]=g[7],I[j+8]=g[8],I}e.toArray=a;function s(g,I,j){return g[0]=I[j+0],g[1]=I[j+1],g[2]=I[j+2],g[3]=I[j+3],g[4]=I[j+4],g[5]=I[j+5],g[6]=I[j+6],g[7]=I[j+7],g[8]=I[j+8],g}e.fromArray=s;function x(g,I,j,Ce){return g[0]=I[0],g[1]=I[1],g[2]=I[2],g[3]=j[0],g[4]=j[1],g[5]=j[2],g[6]=Ce[0],g[7]=Ce[1],g[8]=Ce[2],g}e.fromColumns=x;function m(g,I){return g[0]=I[0],g[1]=I[1],g[2]=I[2],g[3]=I[4],g[4]=I[5],g[5]=I[6],g[6]=I[8],g[7]=I[9],g[8]=I[10],g}e.fromMat4=m;let h=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];function z(g,I,j){return ie.fromEuler(h,I,j),m(g,h)}e.fromEuler=z;function _(g,I,j){return ie.fromRotation(h,I,j),m(g,h)}e.fromRotation=_;function D(g,I,j,Ce,b,O,Z,K,ce){let xe=t();return xe[0]=g,xe[1]=I,xe[2]=j,xe[3]=Ce,xe[4]=b,xe[5]=O,xe[6]=Z,xe[7]=K,xe[8]=ce,xe}e.create=D;let f=n();function R(g,I){return B(g,f,typeof I>"u"?1e-6:I)}e.isIdentity=R;function w(g){return Array.isArray(g)&&g.length===9}e.is=w;function P(g){for(let I=0;I<9;I++)if(Number.isNaN(g[I]))return!0;return!1}e.hasNaN=P;function F(g){return U(t(),g)}e.clone=F;function B(g,I,j){for(let Ce=0;Ce<9;Ce++)if(Math.abs(g[Ce]-I[Ce])>j)return!1;return!0}e.areEqual=B;function X(g,I,j,Ce){g[3*j+I]=Ce}e.setValue=X;function Y(g,I,j){return g[3*j+I]}e.getValue=Y;function U(g,I){return g[0]=I[0],g[1]=I[1],g[2]=I[2],g[3]=I[3],g[4]=I[4],g[5]=I[5],g[6]=I[6],g[7]=I[7],g[8]=I[8],g}e.copy=U;function E(g,I){if(g===I){let j=I[1],Ce=I[2],b=I[5];g[1]=I[3],g[2]=I[6],g[3]=j,g[5]=I[7],g[6]=Ce,g[7]=b}else g[0]=I[0],g[1]=I[3],g[2]=I[6],g[3]=I[1],g[4]=I[4],g[5]=I[7],g[6]=I[2],g[7]=I[5],g[8]=I[8];return g}e.transpose=E;function C(g,I){let j=I[0],Ce=I[1],b=I[2],O=I[3],Z=I[4],K=I[5],ce=I[6],xe=I[7],de=I[8],ye=de*Z-K*xe,_e=-de*O+K*ce,Me=xe*O-Z*ce,we=j*ye+Ce*_e+b*Me;return we?(we=1/we,g[0]=ye*we,g[1]=(-de*Ce+b*xe)*we,g[2]=(K*Ce-b*Z)*we,g[3]=_e*we,g[4]=(de*j-b*ce)*we,g[5]=(-K*j+b*O)*we,g[6]=Me*we,g[7]=(-xe*j+Ce*ce)*we,g[8]=(Z*j-Ce*O)*we,g):(console.warn("non-invertible matrix.",I),g)}e.invert=C;function G(g,I){return g===I?(g[3]=I[1],g[6]=I[2],g[7]=I[5]):(g[0]=I[0],g[1]=I[1],g[2]=I[2],g[3]=I[1],g[4]=I[4],g[5]=I[5],g[6]=I[2],g[7]=I[5],g[8]=I[8]),g}e.symmtricFromUpper=G;function J(g,I){return g===I?(g[1]=I[3],g[2]=I[6],g[5]=I[7]):(g[0]=I[0],g[1]=I[3],g[2]=I[6],g[3]=I[3],g[4]=I[4],g[5]=I[7],g[6]=I[6],g[7]=I[7],g[8]=I[8]),g}e.symmtricFromLower=J;function ee(g){let I=g[0],j=g[1],Ce=g[2],b=g[3],O=g[4],Z=g[5],K=g[6],ce=g[7],xe=g[8],de=xe*O-Z*ce,ye=-xe*b+Z*K,_e=ce*b-O*K;return I*de+j*ye+Ce*_e}e.determinant=ee;function pe(g){return g[0]+g[4]+g[8]}e.trace=pe;function S(g,I,j){return g[0]=I[0]-j[0],g[1]=I[1]-j[1],g[2]=I[2]-j[2],g[3]=I[3]-j[3],g[4]=I[4]-j[4],g[5]=I[5]-j[5],g[6]=I[6]-j[6],g[7]=I[7]-j[7],g[8]=I[8]-j[8],g}e.sub=S;function N(g,I,j){return g[0]=I[0]+j[0],g[1]=I[1]+j[1],g[2]=I[2]+j[2],g[3]=I[3]+j[3],g[4]=I[4]+j[4],g[5]=I[5]+j[5],g[6]=I[6]+j[6],g[7]=I[7]+j[7],g[8]=I[8]+j[8],g}e.add=N;function l(g,I,j){let Ce=I[0],b=I[1],O=I[2],Z=I[3],K=I[4],ce=I[5],xe=I[6],de=I[7],ye=I[8],_e=j[0],Me=j[1],we=j[2],Ge=j[3],at=j[4],et=j[5],rt=j[6],tt=j[7],r=j[8];return g[0]=_e*Ce+Me*Z+we*xe,g[1]=_e*b+Me*K+we*de,g[2]=_e*O+Me*ce+we*ye,g[3]=Ge*Ce+at*Z+et*xe,g[4]=Ge*b+at*K+et*de,g[5]=Ge*O+at*ce+et*ye,g[6]=rt*Ce+tt*Z+r*xe,g[7]=rt*b+tt*K+r*de,g[8]=rt*O+tt*ce+r*ye,g}e.mul=l;function u(g,I,j){return g[0]=I[0]-j,g[1]=I[1]-j,g[2]=I[2]-j,g[3]=I[3]-j,g[4]=I[4]-j,g[5]=I[5]-j,g[6]=I[6]-j,g[7]=I[7]-j,g[8]=I[8]-j,g}e.subScalar=u;function o(g,I,j){return g[0]=I[0]+j,g[1]=I[1]+j,g[2]=I[2]+j,g[3]=I[3]+j,g[4]=I[4]+j,g[5]=I[5]+j,g[6]=I[6]+j,g[7]=I[7]+j,g[8]=I[8]+j,g}e.addScalar=o;function d(g,I,j){return g[0]=I[0]*j,g[1]=I[1]*j,g[2]=I[2]*j,g[3]=I[3]*j,g[4]=I[4]*j,g[5]=I[5]*j,g[6]=I[6]*j,g[7]=I[7]*j,g[8]=I[8]*j,g}e.mulScalar=d;let v=Math.PI/3,M=t();function V(g,I){let j=I[1]*I[1]+I[2]*I[2]+I[5]*I[5];if(j===0)g[0]=I[0],g[1]=I[4],g[2]=I[8];else{let Ce=pe(I)/3,b=I[0]-Ce,O=I[4]-Ce,Z=I[8]-Ce,K=b*b+O*O+Z*Z+2*j,ce=Math.sqrt(K/6);d(M,e.Identity,Ce),S(M,I,M),d(M,M,1/ce);let xe=ee(M)/2,de=xe<=-1?v:xe>=1?0:Math.acos(xe)/3;g[0]=Ce+2*ce*Math.cos(de),g[2]=Ce+2*ce*Math.cos(de+2*v),g[1]=3*Ce-g[0]-g[2]}return g}e.symmetricEigenvalues=V;let H=[.1,0,0],ne=[.1,0,0],ge=[.1,0,0],Re=[.1,0,0],Ee=[.1,0,0],Pe=[.1,0,0];function De(g,I,j){y.set(H,I[0]-j,I[1],I[2]),y.set(ne,I[1],I[4]-j,I[5]),y.set(ge,I[2],I[5],I[8]-j),y.cross(Re,H,ne),y.cross(Ee,H,ge),y.cross(Pe,ne,ge);let Ce=y.dot(Re,Re),b=y.dot(Ee,Ee),O=y.dot(Pe,Pe),Z=Ce,K=0;return b>Z&&(Z=b,K=1),O>Z&&(K=2),K===0?y.scale(g,Re,1/Math.sqrt(Ce)):K===1?y.scale(g,Ee,1/Math.sqrt(b)):y.scale(g,Pe,1/Math.sqrt(O)),g}e.eigenvector=De;function Be(g,I){return m(g,I),C(g,g),E(g,g),g}e.directionTransform=Be,e.Identity=n();function Ae(g,I){return g[0]*I[0]+g[1]*I[1]+g[2]*I[2]+g[3]*I[3]+g[4]*I[4]+g[5]*I[5]+g[6]*I[6]+g[7]*I[7]+g[8]*I[8]}e.innerProduct=Ae;function Se(g,I){let j=I[0],Ce=I[1],b=I[2],O=I[4],Z=I[5],K=I[6],ce=I[8],xe=I[9],de=I[10];return g[0]=Z*de-K*xe,g[1]=K*ce-O*de,g[2]=O*xe-Z*ce,g[3]=xe*b-de*Ce,g[4]=de*j-ce*b,g[5]=ce*Ce-xe*j,g[6]=Ce*K-b*Z,g[7]=b*O-j*K,g[8]=j*Z-Ce*O,g}e.adjointFromMat4=Se})(it||(it={}));function pn(e){throw new Error("unreachable")}function ot(){return ot.zero()}(function(e){function t(){let b=[.1,0,0,0];return b[0]=0,b}e.zero=t;function n(){let b=t();return b[3]=1,b}e.identity=n;function i(b){b[0]=0,b[1]=0,b[2]=0,b[3]=1}e.setIdentity=i;function a(b){return Number.isNaN(b[0])||Number.isNaN(b[1])||Number.isNaN(b[2])||Number.isNaN(b[3])}e.hasNaN=a;function s(b,O,Z,K){let ce=n();return ce[0]=b,ce[1]=O,ce[2]=Z,ce[3]=K,ce}e.create=s;function x(b){return Array.isArray(b)&&b.length===4}e.is=x;function m(b,O,Z){Z=Z*.5;let K=Math.sin(Z);return b[0]=K*O[0],b[1]=K*O[1],b[2]=K*O[2],b[3]=Math.cos(Z),b}e.setAxisAngle=m;function h(b,O){let Z=Math.acos(O[3])*2,K=Math.sin(Z/2);return K!==0?(b[0]=O[0]/K,b[1]=O[1]/K,b[2]=O[2]/K):(b[0]=1,b[1]=0,b[2]=0),Z}e.getAxisAngle=h;function z(b,O,Z){let K=O[0],ce=O[1],xe=O[2],de=O[3],ye=Z[0],_e=Z[1],Me=Z[2],we=Z[3];return b[0]=K*we+de*ye+ce*Me-xe*_e,b[1]=ce*we+de*_e+xe*ye-K*Me,b[2]=xe*we+de*Me+K*_e-ce*ye,b[3]=de*we-K*ye-ce*_e-xe*Me,b}e.multiply=z;function _(b,O,Z){Z*=.5;let K=O[0],ce=O[1],xe=O[2],de=O[3],ye=Math.sin(Z),_e=Math.cos(Z);return b[0]=K*_e+de*ye,b[1]=ce*_e+xe*ye,b[2]=xe*_e-ce*ye,b[3]=de*_e-K*ye,b}e.rotateX=_;function D(b,O,Z){Z*=.5;let K=O[0],ce=O[1],xe=O[2],de=O[3],ye=Math.sin(Z),_e=Math.cos(Z);return b[0]=K*_e-xe*ye,b[1]=ce*_e+de*ye,b[2]=xe*_e+K*ye,b[3]=de*_e-ce*ye,b}e.rotateY=D;function f(b,O,Z){Z*=.5;let K=O[0],ce=O[1],xe=O[2],de=O[3],ye=Math.sin(Z),_e=Math.cos(Z);return b[0]=K*_e+ce*ye,b[1]=ce*_e-K*ye,b[2]=xe*_e+de*ye,b[3]=de*_e-xe*ye,b}e.rotateZ=f;function R(b,O){let Z=O[0],K=O[1],ce=O[2];return b[0]=Z,b[1]=K,b[2]=ce,b[3]=Math.sqrt(Math.abs(1-Z*Z-K*K-ce*ce)),b}e.calculateW=R;function w(b,O,Z,K){let ce=O[0],xe=O[1],de=O[2],ye=O[3],_e=Z[0],Me=Z[1],we=Z[2],Ge=Z[3],at,et,rt,tt,r;return et=ce*_e+xe*Me+de*we+ye*Ge,et<0&&(et=-et,_e=-_e,Me=-Me,we=-we,Ge=-Ge),1-et>1e-6?(at=Math.acos(et),rt=Math.sin(at),tt=Math.sin((1-K)*at)/rt,r=Math.sin(K*at)/rt):(tt=1-K,r=K),b[0]=tt*ce+r*_e,b[1]=tt*xe+r*Me,b[2]=tt*de+r*we,b[3]=tt*ye+r*Ge,b}e.slerp=w;function P(b,O){let Z=O[0],K=O[1],ce=O[2],xe=O[3],de=Z*Z+K*K+ce*ce+xe*xe,ye=de?1/de:0;return b[0]=-Z*ye,b[1]=-K*ye,b[2]=-ce*ye,b[3]=xe*ye,b}e.invert=P;function F(b,O){return b[0]=-O[0],b[1]=-O[1],b[2]=-O[2],b[3]=O[3],b}e.conjugate=F;function B(b,O){return b[0]*O[0]+b[1]*O[1]+b[2]*O[2]+b[3]*O[3]}e.dot=B;function X(b,O){let Z=O[0]+O[4]+O[8],K;if(Z>0)K=Math.sqrt(Z+1),b[3]=.5*K,K=.5/K,b[0]=(O[5]-O[7])*K,b[1]=(O[6]-O[2])*K,b[2]=(O[1]-O[3])*K;else{let ce=0;O[4]>O[0]&&(ce=1),O[8]>O[ce*3+ce]&&(ce=2);let xe=(ce+1)%3,de=(ce+2)%3;K=Math.sqrt(O[ce*3+ce]-O[xe*3+xe]-O[de*3+de]+1),b[ce]=.5*K,K=.5/K,b[3]=(O[xe*3+de]-O[de*3+xe])*K,b[xe]=(O[xe*3+ce]+O[ce*3+xe])*K,b[de]=(O[de*3+ce]+O[ce*3+de])*K}return b}e.fromMat3=X;let Y=[0,0,0,0,0,0,0,0,0,0,0,0];function U(b,O){return it.fromMat4(Y,O),X(b,Y)}e.fromMat4=U;function E(b,O,Z){let[K,ce,xe]=O,de=Math.cos(K/2),ye=Math.cos(ce/2),_e=Math.cos(xe/2),Me=Math.sin(K/2),we=Math.sin(ce/2),Ge=Math.sin(xe/2);switch(Z){case"XYZ":b[0]=Me*ye*_e+de*we*Ge,b[1]=de*we*_e-Me*ye*Ge,b[2]=de*ye*Ge+Me*we*_e,b[3]=de*ye*_e-Me*we*Ge;break;case"YXZ":b[0]=Me*ye*_e+de*we*Ge,b[1]=de*we*_e-Me*ye*Ge,b[2]=de*ye*Ge-Me*we*_e,b[3]=de*ye*_e+Me*we*Ge;break;case"ZXY":b[0]=Me*ye*_e-de*we*Ge,b[1]=de*we*_e+Me*ye*Ge,b[2]=de*ye*Ge+Me*we*_e,b[3]=de*ye*_e-Me*we*Ge;break;case"ZYX":b[0]=Me*ye*_e-de*we*Ge,b[1]=de*we*_e+Me*ye*Ge,b[2]=de*ye*Ge-Me*we*_e,b[3]=de*ye*_e+Me*we*Ge;break;case"YZX":b[0]=Me*ye*_e+de*we*Ge,b[1]=de*we*_e+Me*ye*Ge,b[2]=de*ye*Ge-Me*we*_e,b[3]=de*ye*_e-Me*we*Ge;break;case"XZY":b[0]=Me*ye*_e-de*we*Ge,b[1]=de*we*_e-Me*ye*Ge,b[2]=de*ye*Ge+Me*we*_e,b[3]=de*ye*_e+Me*we*Ge;break;default:pn(Z)}return b}e.fromEuler=E;let C=[0,0,0];function G(b,O,Z){let K=y.dot(O,Z)+1;return K<1e-6?(K=0,Math.abs(O[0])>Math.abs(O[2])?y.set(C,-O[1],O[0],0):y.set(C,0,-O[2],O[1])):y.cross(C,O,Z),b[0]=C[0],b[1]=C[1],b[2]=C[2],b[3]=K,Re(b,b),b}e.fromUnitVec3=G;let J=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];function ee(b,O,Z,K){return ie.fromBasis(J,O,Z,K),U(b,J)}e.fromBasis=ee;function pe(b){let O=t();return O[0]=b[0],O[1]=b[1],O[2]=b[2],O[3]=b[3],O}e.clone=pe;function S(b){return s(b.x,b.y,b.z,b.w)}e.fromObj=S;function N(b){return{x:b[0],y:b[1],z:b[2],w:b[3]}}e.toObj=N;function l(b,O,Z){return O[Z+0]=b[0],O[Z+1]=b[1],O[Z+2]=b[2],O[Z+3]=b[3],O}e.toArray=l;function u(b,O,Z){return b[0]=O[Z+0],b[1]=O[Z+1],b[2]=O[Z+2],b[3]=O[Z+3],b}e.fromArray=u;function o(b,O){return b[0]=O[0],b[1]=O[1],b[2]=O[2],b[3]=O[3],b}e.copy=o;function d(b,O,Z,K,ce){return b[0]=O,b[1]=Z,b[2]=K,b[3]=ce,b}e.set=d;function v(b,O){return b[0]===O[0]&&b[1]===O[1]&&b[2]===O[2]&&b[3]===O[3]}e.exactEquals=v;function M(b,O){let Z=b[0],K=b[1],ce=b[2],xe=b[3],de=O[0],ye=O[1],_e=O[2],Me=O[3];return Math.abs(Z-de)<=1e-6*Math.max(1,Math.abs(Z),Math.abs(de))&&Math.abs(K-ye)<=1e-6*Math.max(1,Math.abs(K),Math.abs(ye))&&Math.abs(ce-_e)<=1e-6*Math.max(1,Math.abs(ce),Math.abs(_e))&&Math.abs(xe-Me)<=1e-6*Math.max(1,Math.abs(xe),Math.abs(Me))}e.equals=M;function V(b,O,Z){return b[0]=O[0]+Z[0],b[1]=O[1]+Z[1],b[2]=O[2]+Z[2],b[3]=O[3]+Z[3],b}e.add=V;function H(b){let O=b[0],Z=b[1],K=b[2],ce=b[3];return Math.sqrt(O*O+Z*Z+K*K+ce*ce)}e.magnitude=H;function ne(b){let O=b[0],Z=b[1],K=b[2],ce=b[3];return O*O+Z*Z+K*K+ce*ce}e.squaredMagnitude=ne;function ge(b,O){return 2*Math.acos(Math.abs(Kt(B(b,O),-1,1)))}e.angle=ge;function Re(b,O){let Z=O[0],K=O[1],ce=O[2],xe=O[3],de=Z*Z+K*K+ce*ce+xe*xe;return de>0&&(de=1/Math.sqrt(de),b[0]=Z*de,b[1]=K*de,b[2]=ce*de,b[3]=xe*de),b}e.normalize=Re;let Ee=[0,0,0],Pe=[1,0,0],De=[0,1,0];function Be(b,O,Z){let K=y.dot(O,Z);return K<-.999999?(y.cross(Ee,Pe,O),y.magnitude(Ee)<1e-6&&y.cross(Ee,De,O),y.normalize(Ee,Ee),m(b,Ee,Math.PI),b):K>.999999?(b[0]=0,b[1]=0,b[2]=0,b[3]=1,b):(y.cross(Ee,O,Z),b[0]=Ee[0],b[1]=Ee[1],b[2]=Ee[2],b[3]=1+K,Re(b,b))}e.rotationTo=Be;let Ae=t(),Se=t();function g(b,O,Z,K,ce,xe){return w(Ae,O,ce,xe),w(Se,Z,K,xe),w(b,Ae,Se,2*xe*(1-xe)),b}e.sqlerp=g;let I=[0,0,0,0,0,0,0,0,0];function j(b,O,Z,K){return I[0]=Z[0],I[3]=Z[1],I[6]=Z[2],I[1]=K[0],I[4]=K[1],I[7]=K[2],I[2]=-O[0],I[5]=-O[1],I[8]=-O[2],Re(b,X(b,I))}e.setAxes=j;function Ce(b,O){return`[${b[0].toPrecision(O)} ${b[1].toPrecision(O)} ${b[2].toPrecision(O)}  ${b[3].toPrecision(O)}]`}e.toString=Ce,e.Identity=n()})(ot||(ot={}));var of=Math.PI/2,Vr=Math.PI/180;function Ct(e){return e*Vr}function xn(e){return e/Vr}function ie(){return ie.zero()}(function(e){function t(){let r=[.1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];return r[0]=0,r}e.zero=t;function n(){let r=t();return r[0]=1,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=1,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=1,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}e.identity=n;function i(r){return r[0]=1,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=1,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=1,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}e.setIdentity=i;function a(r){for(let c=0;c<16;c++)if(r[c]!==0)return!1;return!0}e.isZero=a;function s(r){for(let c=0;c<16;c++)r[c]=0;return r}e.setZero=s;function x(r){let c=t();for(let L=0;L<4;L++){let k=r[L];for(let $=0;$<4;$++)c[4*$+L]=k[$]}return c}e.ofRows=x;let m=n();function h(r,c){return D(r,m,typeof c>"u"?1e-6:c)}e.isIdentity=h;function z(r){return Array.isArray(r)&&r.length===16}e.is=z;function _(r){for(let c=0;c<16;c++)if(Number.isNaN(r[c]))return!0;return!1}e.hasNaN=_;function D(r,c,L){for(let k=0;k<16;k++)if(Math.abs(r[k]-c[k])>L)return!1;return!0}e.areEqual=D;function f(r,c,L,k){r[4*L+c]=k}e.setValue=f;function R(r,c,L){return r[4*L+c]}e.getValue=R;function w(r,c,L){return c[L+0]=r[0],c[L+1]=r[1],c[L+2]=r[2],c[L+3]=r[3],c[L+4]=r[4],c[L+5]=r[5],c[L+6]=r[6],c[L+7]=r[7],c[L+8]=r[8],c[L+9]=r[9],c[L+10]=r[10],c[L+11]=r[11],c[L+12]=r[12],c[L+13]=r[13],c[L+14]=r[14],c[L+15]=r[15],c}e.toArray=w;function P(r,c,L){return r[0]=c[L+0],r[1]=c[L+1],r[2]=c[L+2],r[3]=c[L+3],r[4]=c[L+4],r[5]=c[L+5],r[6]=c[L+6],r[7]=c[L+7],r[8]=c[L+8],r[9]=c[L+9],r[10]=c[L+10],r[11]=c[L+11],r[12]=c[L+12],r[13]=c[L+13],r[14]=c[L+14],r[15]=c[L+15],r}e.fromArray=P;function F(r,c,L,k){return s(r),f(r,0,0,c[0]),f(r,1,0,c[1]),f(r,2,0,c[2]),f(r,0,1,L[0]),f(r,1,1,L[1]),f(r,2,1,L[2]),f(r,0,2,k[0]),f(r,1,2,k[1]),f(r,2,2,k[2]),f(r,3,3,1),r}e.fromBasis=F;function B(r,c){return r[0]=c[0],r[1]=c[1],r[2]=c[2],r[3]=c[3],r[4]=c[4],r[5]=c[5],r[6]=c[6],r[7]=c[7],r[8]=c[8],r[9]=c[9],r[10]=c[10],r[11]=c[11],r[12]=c[12],r[13]=c[13],r[14]=c[14],r[15]=c[15],r}e.copy=B;function X(r){return B(t(),r)}e.clone=X;function Y(r,c){return r[0]=c[12],r[1]=c[13],r[2]=c[14],r}e.getTranslation=Y;function U(r,c){let L=c[0],k=c[1],$=c[2],Q=c[4],te=c[5],oe=c[6],fe=c[8],ae=c[9],re=c[10];return r[0]=Math.sqrt(L*L+k*k+$*$),r[1]=Math.sqrt(Q*Q+te*te+oe*oe),r[2]=Math.sqrt(fe*fe+ae*ae+re*re),r}e.getScaling=U;function E(r,c){let L=c[0]+c[5]+c[10],k=0;return L>0?(k=Math.sqrt(L+1)*2,r[3]=.25*k,r[0]=(c[6]-c[9])/k,r[1]=(c[8]-c[2])/k,r[2]=(c[1]-c[4])/k):c[0]>c[5]&&c[0]>c[10]?(k=Math.sqrt(1+c[0]-c[5]-c[10])*2,r[3]=(c[6]-c[9])/k,r[0]=.25*k,r[1]=(c[1]+c[4])/k,r[2]=(c[8]+c[2])/k):c[5]>c[10]?(k=Math.sqrt(1+c[5]-c[0]-c[10])*2,r[3]=(c[8]-c[2])/k,r[0]=(c[1]+c[4])/k,r[1]=.25*k,r[2]=(c[6]+c[9])/k):(k=Math.sqrt(1+c[10]-c[0]-c[5])*2,r[3]=(c[1]-c[4])/k,r[0]=(c[8]+c[2])/k,r[1]=(c[6]+c[9])/k,r[2]=.25*k),r}e.getRotation=E;function C(r,c){let L=1/Math.sqrt(c[0]*c[0]+c[1]*c[1]+c[2]*c[2]),k=1/Math.sqrt(c[4]*c[4]+c[5]*c[5]+c[6]*c[6]),$=1/Math.sqrt(c[8]*c[8]+c[9]*c[9]+c[10]*c[10]);return r[0]=c[0]*L,r[1]=c[1]*L,r[2]=c[2]*L,r[3]=0,r[4]=c[4]*k,r[5]=c[5]*k,r[6]=c[6]*k,r[7]=0,r[8]=c[8]*$,r[9]=c[9]*$,r[10]=c[10]*$,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}e.extractRotation=C;function G(r,c){if(r===c){let L=c[1],k=c[2],$=c[3],Q=c[6],te=c[7],oe=c[11];r[1]=c[4],r[2]=c[8],r[3]=c[12],r[4]=L,r[6]=c[9],r[7]=c[13],r[8]=k,r[9]=Q,r[11]=c[14],r[12]=$,r[13]=te,r[14]=oe}else r[0]=c[0],r[1]=c[4],r[2]=c[8],r[3]=c[12],r[4]=c[1],r[5]=c[5],r[6]=c[9],r[7]=c[13],r[8]=c[2],r[9]=c[6],r[10]=c[10],r[11]=c[14],r[12]=c[3],r[13]=c[7],r[14]=c[11],r[15]=c[15];return r}e.transpose=G;function J(r,c){let L=c[0],k=c[1],$=c[2],Q=c[3],te=c[4],oe=c[5],fe=c[6],ae=c[7],re=c[8],me=c[9],he=c[10],ue=c[11],be=c[12],Te=c[13],Fe=c[14],Ve=c[15],He=L*oe-k*te,Ne=L*fe-$*te,Oe=L*ae-Q*te,Le=k*fe-$*oe,ze=k*ae-Q*oe,Ue=$*ae-Q*fe,p=re*Te-me*be,T=re*Fe-he*be,A=re*Ve-ue*be,W=me*Fe-he*Te,le=me*Ve-ue*Te,se=he*Ve-ue*Fe,ve=He*se-Ne*le+Oe*W+Le*A-ze*T+Ue*p;return ve?(ve=1/ve,r[0]=(oe*se-fe*le+ae*W)*ve,r[1]=($*le-k*se-Q*W)*ve,r[2]=(Te*Ue-Fe*ze+Ve*Le)*ve,r[3]=(he*ze-me*Ue-ue*Le)*ve,r[4]=(fe*A-te*se-ae*T)*ve,r[5]=(L*se-$*A+Q*T)*ve,r[6]=(Fe*Oe-be*Ue-Ve*Ne)*ve,r[7]=(re*Ue-he*Oe+ue*Ne)*ve,r[8]=(te*le-oe*A+ae*p)*ve,r[9]=(k*A-L*le-Q*p)*ve,r[10]=(be*ze-Te*Oe+Ve*He)*ve,r[11]=(me*Oe-re*ze-ue*He)*ve,r[12]=(oe*T-te*W-fe*p)*ve,r[13]=(L*W-k*T+$*p)*ve,r[14]=(Te*Ne-be*Le-Fe*He)*ve,r[15]=(re*Le-me*Ne+he*He)*ve,!0):!1}e.tryInvert=J;function ee(r,c){return J(r,c)||console.warn("non-invertible matrix.",c),r}e.invert=ee;function pe(r,c,L){let k=c[0],$=c[1],Q=c[2],te=c[3],oe=c[4],fe=c[5],ae=c[6],re=c[7],me=c[8],he=c[9],ue=c[10],be=c[11],Te=c[12],Fe=c[13],Ve=c[14],He=c[15],Ne=L[0],Oe=L[1],Le=L[2],ze=L[3];return r[0]=Ne*k+Oe*oe+Le*me+ze*Te,r[1]=Ne*$+Oe*fe+Le*he+ze*Fe,r[2]=Ne*Q+Oe*ae+Le*ue+ze*Ve,r[3]=Ne*te+Oe*re+Le*be+ze*He,Ne=L[4],Oe=L[5],Le=L[6],ze=L[7],r[4]=Ne*k+Oe*oe+Le*me+ze*Te,r[5]=Ne*$+Oe*fe+Le*he+ze*Fe,r[6]=Ne*Q+Oe*ae+Le*ue+ze*Ve,r[7]=Ne*te+Oe*re+Le*be+ze*He,Ne=L[8],Oe=L[9],Le=L[10],ze=L[11],r[8]=Ne*k+Oe*oe+Le*me+ze*Te,r[9]=Ne*$+Oe*fe+Le*he+ze*Fe,r[10]=Ne*Q+Oe*ae+Le*ue+ze*Ve,r[11]=Ne*te+Oe*re+Le*be+ze*He,Ne=L[12],Oe=L[13],Le=L[14],ze=L[15],r[12]=Ne*k+Oe*oe+Le*me+ze*Te,r[13]=Ne*$+Oe*fe+Le*he+ze*Fe,r[14]=Ne*Q+Oe*ae+Le*ue+ze*Ve,r[15]=Ne*te+Oe*re+Le*be+ze*He,r}e.mul=pe;function S(r,c,L,k,$,Q){let te=c[0+$],oe=c[1+$],fe=c[2+$],ae=c[3+$],re=c[4+$],me=c[5+$],he=c[6+$],ue=c[7+$],be=c[8+$],Te=c[9+$],Fe=c[10+$],Ve=c[11+$],He=c[12+$],Ne=c[13+$],Oe=c[14+$],Le=c[15+$],ze=L[0+Q],Ue=L[1+Q],p=L[2+Q],T=L[3+Q];return r[0+k]=ze*te+Ue*re+p*be+T*He,r[1+k]=ze*oe+Ue*me+p*Te+T*Ne,r[2+k]=ze*fe+Ue*he+p*Fe+T*Oe,r[3+k]=ze*ae+Ue*ue+p*Ve+T*Le,ze=L[4+Q],Ue=L[5+Q],p=L[6+Q],T=L[7+Q],r[4+k]=ze*te+Ue*re+p*be+T*He,r[5+k]=ze*oe+Ue*me+p*Te+T*Ne,r[6+k]=ze*fe+Ue*he+p*Fe+T*Oe,r[7+k]=ze*ae+Ue*ue+p*Ve+T*Le,ze=L[8+Q],Ue=L[9+Q],p=L[10+Q],T=L[11+Q],r[8+k]=ze*te+Ue*re+p*be+T*He,r[9+k]=ze*oe+Ue*me+p*Te+T*Ne,r[10+k]=ze*fe+Ue*he+p*Fe+T*Oe,r[11+k]=ze*ae+Ue*ue+p*Ve+T*Le,ze=L[12+Q],Ue=L[13+Q],p=L[14+Q],T=L[15+Q],r[12+k]=ze*te+Ue*re+p*be+T*He,r[13+k]=ze*oe+Ue*me+p*Te+T*Ne,r[14+k]=ze*fe+Ue*he+p*Fe+T*Oe,r[15+k]=ze*ae+Ue*ue+p*Ve+T*Le,r}e.mulOffset=S;function N(r,c,L,k){return pe(r,pe(r,c,L),k)}e.mul3=N;function l(r,c,L){let k=L[0],$=L[1],Q=L[2],te,oe,fe,ae,re,me,he,ue,be,Te,Fe,Ve;return c===r?(r[12]=c[0]*k+c[4]*$+c[8]*Q+c[12],r[13]=c[1]*k+c[5]*$+c[9]*Q+c[13],r[14]=c[2]*k+c[6]*$+c[10]*Q+c[14],r[15]=c[3]*k+c[7]*$+c[11]*Q+c[15]):(te=c[0],oe=c[1],fe=c[2],ae=c[3],re=c[4],me=c[5],he=c[6],ue=c[7],be=c[8],Te=c[9],Fe=c[10],Ve=c[11],r[0]=te,r[1]=oe,r[2]=fe,r[3]=ae,r[4]=re,r[5]=me,r[6]=he,r[7]=ue,r[8]=be,r[9]=Te,r[10]=Fe,r[11]=Ve,r[12]=te*k+re*$+be*Q+c[12],r[13]=oe*k+me*$+Te*Q+c[13],r[14]=fe*k+he*$+Fe*Q+c[14],r[15]=ae*k+ue*$+Ve*Q+c[15]),r}e.translate=l;function u(r,c){return r[0]=1,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=1,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=1,r[11]=0,r[12]=c[0],r[13]=c[1],r[14]=c[2],r[15]=1,r}e.fromTranslation=u;function o(r,c){return r[12]=c[0],r[13]=c[1],r[14]=c[2],r}e.setTranslation=o;function d(r,c,L,k){return r[0]=L[0],r[4]=L[1],r[8]=L[2],r[1]=k[0],r[5]=k[1],r[9]=k[2],r[2]=c[0],r[6]=c[1],r[10]=c[2],r}e.setAxes=d;function v(r,c,L,k){let $=k[0],Q=k[1],te=k[2],oe=Math.sqrt($*$+Q*Q+te*te);if(Math.abs(oe)<1e-6)return n();oe=1/oe,$*=oe,Q*=oe,te*=oe;let fe=Math.sin(L),ae=Math.cos(L),re=1-ae,me=c[0],he=c[1],ue=c[2],be=c[3],Te=c[4],Fe=c[5],Ve=c[6],He=c[7],Ne=c[8],Oe=c[9],Le=c[10],ze=c[11],Ue=$*$*re+ae,p=Q*$*re+te*fe,T=te*$*re-Q*fe,A=$*Q*re-te*fe,W=Q*Q*re+ae,le=te*Q*re+$*fe,se=$*te*re+Q*fe,ve=Q*te*re-$*fe,qe=te*te*re+ae;return r[0]=me*Ue+Te*p+Ne*T,r[1]=he*Ue+Fe*p+Oe*T,r[2]=ue*Ue+Ve*p+Le*T,r[3]=be*Ue+He*p+ze*T,r[4]=me*A+Te*W+Ne*le,r[5]=he*A+Fe*W+Oe*le,r[6]=ue*A+Ve*W+Le*le,r[7]=be*A+He*W+ze*le,r[8]=me*se+Te*ve+Ne*qe,r[9]=he*se+Fe*ve+Oe*qe,r[10]=ue*se+Ve*ve+Le*qe,r[11]=be*se+He*ve+ze*qe,c!==r&&(r[12]=c[12],r[13]=c[13],r[14]=c[14],r[15]=c[15]),r}e.rotate=v;function M(r,c,L){let k=L[0],$=L[1],Q=L[2],te=Math.sqrt(k*k+$*$+Q*Q);if(Math.abs(te)<1e-6)return i(r);te=1/te,k*=te,$*=te,Q*=te;let oe=Math.sin(c),fe=Math.cos(c),ae=1-fe;return r[0]=k*k*ae+fe,r[1]=$*k*ae+Q*oe,r[2]=Q*k*ae-$*oe,r[3]=0,r[4]=k*$*ae-Q*oe,r[5]=$*$*ae+fe,r[6]=Q*$*ae+k*oe,r[7]=0,r[8]=k*Q*ae+$*oe,r[9]=$*Q*ae-k*oe,r[10]=Q*Q*ae+fe,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}e.fromRotation=M;function V(r,c,L){let k=L[0],$=L[1],Q=L[2];return r[0]=c[0]*k,r[1]=c[1]*k,r[2]=c[2]*k,r[3]=c[3]*k,r[4]=c[4]*$,r[5]=c[5]*$,r[6]=c[6]*$,r[7]=c[7]*$,r[8]=c[8]*Q,r[9]=c[9]*Q,r[10]=c[10]*Q,r[11]=c[11]*Q,r[12]=c[12],r[13]=c[13],r[14]=c[14],r[15]=c[15],r}e.scale=V;function H(r,c,L){return r[0]=c[0]*L,r[1]=c[1]*L,r[2]=c[2]*L,r[3]=c[3]*L,r[4]=c[4]*L,r[5]=c[5]*L,r[6]=c[6]*L,r[7]=c[7]*L,r[8]=c[8]*L,r[9]=c[9]*L,r[10]=c[10]*L,r[11]=c[11]*L,r[12]=c[12],r[13]=c[13],r[14]=c[14],r[15]=c[15],r}e.scaleUniformly=H;function ne(r,c){return r[0]=c[0],r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=c[1],r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=c[2],r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}e.fromScaling=ne;function ge(r,c){return r[0]=c,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=c,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=c,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}e.fromUniformScaling=ge;let Re=[0,0,0],Ee=[0,0,0];function Pe(r,c,L){let k=y.cross(Re,c,y.unitX);y.dot(k,k)<1e-6&&y.cross(k,c,y.unitY),y.normalize(k,k);let $=y.cross(Ee,c,k);return y.normalize($,$),F(r,k,$,c),r[12]=L[0],r[13]=L[1],r[14]=L[2],r}e.fromPlane=Pe;function De(r,c){return r[0]=c[0],r[1]=c[1],r[2]=c[2],r[4]=c[3],r[5]=c[4],r[6]=c[5],r[8]=c[6],r[9]=c[7],r[10]=c[8],r}e.fromMat3=De;function Be(r,c,L,k){let[$,Q,te,oe]=L,fe=$+$,ae=Q+Q,re=te+te,me=$*fe,he=$*ae,ue=$*re,be=Q*ae,Te=Q*re,Fe=te*re,Ve=oe*fe,He=oe*ae,Ne=oe*re,[Oe,Le,ze]=k;return r[0]=(1-(be+Fe))*Oe,r[1]=(he+Ne)*Oe,r[2]=(ue-He)*Oe,r[3]=0,r[4]=(he-Ne)*Le,r[5]=(1-(me+Fe))*Le,r[6]=(Te+Ve)*Le,r[7]=0,r[8]=(ue+He)*ze,r[9]=(Te-Ve)*ze,r[10]=(1-(me+be))*ze,r[11]=0,r[12]=c[0],r[13]=c[1],r[14]=c[2],r[15]=1,r}e.compose=Be;let Ae=[0,0,0],Se=t();function g(r,c,L,k){let $=y.magnitude(y.set(Ae,r[0],r[1],r[2])),Q=y.magnitude(y.set(Ae,r[4],r[5],r[6])),te=y.magnitude(y.set(Ae,r[8],r[9],r[10]));Ce(r)<0&&($=-$),c[0]=r[12],c[1]=r[13],c[2]=r[14],B(Se,r);let fe=1/$,ae=1/Q,re=1/te;return Se[0]*=fe,Se[1]*=fe,Se[2]*=fe,Se[4]*=ae,Se[5]*=ae,Se[6]*=ae,Se[8]*=re,Se[9]*=re,Se[10]*=re,E(L,Se),k[0]=$,k[1]=Q,k[2]=te,r}e.decompose=g;function I(r){let c=y(),L=ot(),k=y();return g(r,c,L,k),{position:c,quaternion:L,scale:k}}e.getDecomposition=I;function j(r){let c="";for(let L=0;L<4;L++){for(let k=0;k<4;k++)c+=r[4*k+L].toString(),k<3&&(c+=" ");L<3&&(c+=`
`)}return c}e.makeTable=j;function Ce(r){let c=r[0],L=r[1],k=r[2],$=r[3],Q=r[4],te=r[5],oe=r[6],fe=r[7],ae=r[8],re=r[9],me=r[10],he=r[11],ue=r[12],be=r[13],Te=r[14],Fe=r[15],Ve=c*te-L*Q,He=c*oe-k*Q,Ne=c*fe-$*Q,Oe=L*oe-k*te,Le=L*fe-$*te,ze=k*fe-$*oe,Ue=ae*be-re*ue,p=ae*Te-me*ue,T=ae*Fe-he*ue,A=re*Te-me*be,W=re*Fe-he*be,le=me*Fe-he*Te;return Ve*le-He*W+Ne*A+Oe*T-Le*p+ze*Ue}e.determinant=Ce;function b(r,c){return O(r,typeof c<"u"?c:1e-6)}e.isRotationAndTranslation=b;function O(r,c){let L=r[0],k=r[1],$=r[2],Q=r[3],te=r[4],oe=r[5],fe=r[6],ae=r[7],re=r[8],me=r[9],he=r[10],ue=r[11],be=r[15];if(!Qe(be,1,c)||!Qe(Q,0,c)||!Qe(ae,0,c)||!Qe(ue,0,c))return!1;let Te=Math.abs(L*(oe*he-fe*me)-k*(te*he-fe*re)+$*(te*me-oe*re));return!!Qe(Te,1,c)}function Z(r,c){return K(r,typeof c<"u"?c:1e-6)}e.isTranslationAndUniformScaling=Z;function K(r,c){let L=r[0];return Qe(r[1],0,c)&&Qe(r[2],0,c)&&Qe(r[3],0,c)&&Qe(r[4],0,c)&&Qe(r[5],L,c)&&Qe(r[6],0,c)&&Qe(r[7],0,c)&&Qe(r[8],0,c)&&Qe(r[9],0,c)&&Qe(r[10],L,c)&&Qe(r[11],0,c)&&Qe(r[15],1,c)}function ce(r,c){let L=c[0],k=c[1],$=c[2],Q=c[3],te=L+L,oe=k+k,fe=$+$,ae=L*te,re=k*te,me=k*oe,he=$*te,ue=$*oe,be=$*fe,Te=Q*te,Fe=Q*oe,Ve=Q*fe;return r[0]=1-me-be,r[1]=re+Ve,r[2]=he-Fe,r[3]=0,r[4]=re-Ve,r[5]=1-ae-be,r[6]=ue+Te,r[7]=0,r[8]=he+Fe,r[9]=ue-Te,r[10]=1-ae-me,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}e.fromQuat=ce;function xe(r,c,L){let k=c[0],$=c[1],Q=c[2],te=Math.cos(k),oe=Math.sin(k),fe=Math.cos($),ae=Math.sin($),re=Math.cos(Q),me=Math.sin(Q);if(L==="XYZ"){let he=te*re,ue=te*me,be=oe*re,Te=oe*me;r[0]=fe*re,r[4]=-fe*me,r[8]=ae,r[1]=ue+be*ae,r[5]=he-Te*ae,r[9]=-oe*fe,r[2]=Te-he*ae,r[6]=be+ue*ae,r[10]=te*fe}else if(L==="YXZ"){let he=fe*re,ue=fe*me,be=ae*re,Te=ae*me;r[0]=he+Te*oe,r[4]=be*oe-ue,r[8]=te*ae,r[1]=te*me,r[5]=te*re,r[9]=-oe,r[2]=ue*oe-be,r[6]=Te+he*oe,r[10]=te*fe}else if(L==="ZXY"){let he=fe*re,ue=fe*me,be=ae*re,Te=ae*me;r[0]=he-Te*oe,r[4]=-te*me,r[8]=be+ue*oe,r[1]=ue+be*oe,r[5]=te*re,r[9]=Te-he*oe,r[2]=-te*ae,r[6]=oe,r[10]=te*fe}else if(L==="ZYX"){let he=te*re,ue=te*me,be=oe*re,Te=oe*me;r[0]=fe*re,r[4]=be*ae-ue,r[8]=he*ae+Te,r[1]=fe*me,r[5]=Te*ae+he,r[9]=ue*ae-be,r[2]=-ae,r[6]=oe*fe,r[10]=te*fe}else if(L==="YZX"){let he=te*fe,ue=te*ae,be=oe*fe,Te=oe*ae;r[0]=fe*re,r[4]=Te-he*me,r[8]=be*me+ue,r[1]=me,r[5]=te*re,r[9]=-oe*re,r[2]=-ae*re,r[6]=ue*me+be,r[10]=he-Te*me}else if(L==="XZY"){let he=te*fe,ue=te*ae,be=oe*fe,Te=oe*ae;r[0]=fe*re,r[4]=-me,r[8]=ae*re,r[1]=he*me+Te,r[5]=te*re,r[9]=ue*me-be,r[2]=be*me-ue,r[6]=oe*re,r[10]=Te*me+he}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,r}e.fromEuler=xe;function de(r,c,L,k,$,Q,te){let oe=2*Q/(L-c),fe=2*Q/(k-$),ae=(L+c)/(L-c),re=(k+$)/(k-$),me=-(te+Q)/(te-Q),he=-2*te*Q/(te-Q);return r[0]=oe,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=fe,r[6]=0,r[7]=0,r[8]=ae,r[9]=re,r[10]=me,r[11]=-1,r[12]=0,r[13]=0,r[14]=he,r[15]=0,r}e.perspective=de;function ye(r,c,L,k,$,Q,te){let oe=1/(L-c),fe=1/(k-$),ae=1/(te-Q),re=(L+c)*oe,me=(k+$)*fe,he=(te+Q)*ae;return r[0]=2*oe,r[1]=0,r[2]=0,r[3]=0,r[4]=0,r[5]=2*fe,r[6]=0,r[7]=0,r[8]=0,r[9]=0,r[10]=-2*ae,r[11]=0,r[12]=-re,r[13]=-me,r[14]=-he,r[15]=1,r}e.ortho=ye;function _e(r,c,L,k){let $,Q,te,oe,fe,ae,re,me,he,ue,be=c[0],Te=c[1],Fe=c[2],Ve=k[0],He=k[1],Ne=k[2],Oe=L[0],Le=L[1],ze=L[2];return Math.abs(be-Oe)<1e-6&&Math.abs(Te-Le)<1e-6&&Math.abs(Fe-ze)<1e-6?i(r):(re=be-Oe,me=Te-Le,he=Fe-ze,ue=1/Math.sqrt(re*re+me*me+he*he),re*=ue,me*=ue,he*=ue,$=He*he-Ne*me,Q=Ne*re-Ve*he,te=Ve*me-He*re,ue=Math.sqrt($*$+Q*Q+te*te),ue?(ue=1/ue,$*=ue,Q*=ue,te*=ue):($=0,Q=0,te=0),oe=me*te-he*Q,fe=he*$-re*te,ae=re*Q-me*$,ue=Math.sqrt(oe*oe+fe*fe+ae*ae),ue?(ue=1/ue,oe*=ue,fe*=ue,ae*=ue):(oe=0,fe=0,ae=0),r[0]=$,r[1]=oe,r[2]=re,r[3]=0,r[4]=Q,r[5]=fe,r[6]=me,r[7]=0,r[8]=te,r[9]=ae,r[10]=he,r[11]=0,r[12]=-($*be+Q*Te+te*Fe),r[13]=-(oe*be+fe*Te+ae*Fe),r[14]=-(re*be+me*Te+he*Fe),r[15]=1,r)}e.lookAt=_e;function Me(r,c,L,k){let $=c[0],Q=c[1],te=c[2],oe=k[0],fe=k[1],ae=k[2],re=$-L[0],me=Q-L[1],he=te-L[2],ue=re*re+me*me+he*he;ue>0&&(ue=1/Math.sqrt(ue),re*=ue,me*=ue,he*=ue);let be=fe*he-ae*me,Te=ae*re-oe*he,Fe=oe*me-fe*re;return ue=be*be+Te*Te+Fe*Fe,ue>0&&(ue=1/Math.sqrt(ue),be*=ue,Te*=ue,Fe*=ue),r[0]=be,r[1]=Te,r[2]=Fe,r[3]=0,r[4]=me*Fe-he*Te,r[5]=he*be-re*Fe,r[6]=re*Te-me*be,r[7]=0,r[8]=re,r[9]=me,r[10]=he,r[11]=0,r[12]=$,r[13]=Q,r[14]=te,r[15]=1,r}e.targetTo=Me;function we(r,c){s(r);for(let L=0;L<4;L++){let k=c[L];f(r,L,k,1)}return r}e.fromPermutation=we;function Ge(r){let c=r[0]*r[0]+r[1]*r[1]+r[2]*r[2],L=r[4]*r[4]+r[5]*r[5]+r[6]*r[6],k=r[8]*r[8]+r[9]*r[9]+r[10]*r[10];return Math.sqrt(Math.max(c,L,k))}e.getMaxScaleOnAxis=Ge;function at(r){return{x:y.create(r[0],r[1],r[2]),y:y.create(r[4],r[5],r[6]),z:y.create(r[8],r[9],r[10])}}e.extractBasis=at;let et=[1,0,0],rt=[0,1,0],tt=[0,0,1];e.rotX90=M(t(),Ct(90),et),e.rotX180=M(t(),Ct(180),et),e.rotY90=M(t(),Ct(90),rt),e.rotY180=M(t(),Ct(180),rt),e.rotY270=M(t(),Ct(270),rt),e.rotZ90=M(t(),Ct(90),tt),e.rotZ180=M(t(),Ct(180),tt),e.rotXY90=pe(t(),e.rotX90,e.rotY90),e.rotZY90=pe(t(),e.rotZ90,e.rotY90),e.rotZYZ90=pe(t(),e.rotZY90,e.rotZ90),e.rotZ90X180=pe(t(),e.rotZ90,e.rotX180),e.rotY90Z180=pe(t(),e.rotY90,e.rotZ180),e.id=n()})(ie||(ie={}));function yt(){return yt.zero()}(function(e){function t(){let l=[.1,0];return l[0]=0,l}e.zero=t;function n(l){let u=t();return u[0]=l[0],u[1]=l[1],u}e.clone=n;function i(l){return s(l.x,l.y)}e.fromObj=i;function a(l){return{x:l[0],y:l[1]}}e.toObj=a;function s(l,u){let o=t();return o[0]=l,o[1]=u,o}e.create=s;function x(l){return Number.isNaN(l[0])||Number.isNaN(l[1])}e.hasNaN=x;function m(l){return Array.isArray(l)&&l.length===2}e.is=m;function h(l,u,o){return u[o+0]=l[0],u[o+1]=l[1],u}e.toArray=h;function z(l,u,o){return l[0]=u[o+0],l[1]=u[o+1],l}e.fromArray=z;function _(l,u){return l[0]=u[0],l[1]=u[1],l}e.copy=_;function D(l,u,o){return l[0]=u,l[1]=o,l}e.set=D;function f(l,u,o){return l[0]=u[0]+o[0],l[1]=u[1]+o[1],l}e.add=f;function R(l,u,o){return l[0]=u[0]-o[0],l[1]=u[1]-o[1],l}e.sub=R;function w(l,u,o){return l[0]=u[0]*o[0],l[1]=u[1]*o[1],l}e.mul=w;function P(l,u,o){return l[0]=u[0]/o[0],l[1]=u[1]/o[1],l}e.div=P;function F(l,u,o){return l[0]=u[0]*o,l[1]=u[1]*o,l}e.scale=F;function B(l,u){return l[0]=Math.round(u[0]),l[1]=Math.round(u[1]),l}e.round=B;function X(l,u){return l[0]=Math.ceil(u[0]),l[1]=Math.ceil(u[1]),l}e.ceil=X;function Y(l,u){return l[0]=Math.floor(u[0]),l[1]=Math.floor(u[1]),l}e.floor=Y;function U(l,u){let o=u[0]-l[0],d=u[1]-l[1];return Math.sqrt(o*o+d*d)}e.distance=U;function E(l,u){let o=u[0]-l[0],d=u[1]-l[1];return o*o+d*d}e.squaredDistance=E;function C(l){let u=l[0],o=l[1];return Math.sqrt(u*u+o*o)}e.magnitude=C;function G(l){let u=l[0],o=l[1];return u*u+o*o}e.squaredMagnitude=G;function J(l,u,o){return F(l,pe(l,u),o)}e.setMagnitude=J;function ee(l,u){return l[0]=1/u[0],l[1]=1/u[1],l}e.inverse=ee;function pe(l,u){let o=u[0],d=u[1],v=o*o+d*d;return v>0&&(v=1/Math.sqrt(v),l[0]=u[0]*v,l[1]=u[1]*v),l}e.normalize=pe;function S(l,u){return l[0]===u[0]&&l[1]===u[1]}e.areEqual=S;function N(l,u){return`[${l[0].toPrecision(u)} ${l[1].toPrecision(u)}}]`}e.toString=N})(yt||(yt={}));function Mt(){return Mt.zero()}(function(e){function t(){let l=[.1,0,0,0];return l[0]=0,l}e.zero=t;function n(l){let u=t();return u[0]=l[0],u[1]=l[1],u[2]=l[2],u[3]=l[3],u}e.clone=n;function i(l,u,o,d){let v=t();return v[0]=l,v[1]=u,v[2]=o,v[3]=d,v}e.create=i;function a(l,u){return l[0]=u.center[0],l[1]=u.center[1],l[2]=u.center[2],l[3]=u.radius,l}e.fromSphere=a;function s(l){return a(t(),l)}e.ofSphere=s;function x(l){return Number.isNaN(l[0])||Number.isNaN(l[1])||Number.isNaN(l[2])||Number.isNaN(l[3])}e.hasNaN=x;function m(l){return Array.isArray(l)&&l.length===4}e.is=m;function h(l,u,o){return u[o+0]=l[0],u[o+1]=l[1],u[o+2]=l[2],u[o+3]=l[3],u}e.toArray=h;function z(l,u,o){return l[0]=u[o+0],l[1]=u[o+1],l[2]=u[o+2],l[3]=u[o+3],l}e.fromArray=z;function _(l,u,o){u[o+0]=l[0],u[o+1]=l[1],u[o+2]=l[2]}e.toVec3Array=_;function D(l,u,o){return l[0]=u[o+0],l[1]=u[o+1],l[2]=u[o+2],l[3]=0,l}e.fromVec3Array=D;function f(l,u){return l[0]=u[0],l[1]=u[1],l[2]=u[2],l[3]=u[3],l}e.copy=f;function R(l,u,o,d,v){return l[0]=u,l[1]=o,l[2]=d,l[3]=v,l}e.set=R;function w(l,u,o){return l[0]=u[0]+o[0],l[1]=u[1]+o[1],l[2]=u[2]+o[2],l[3]=u[3]+o[3],l}e.add=w;function P(l,u){let o=u[0]-l[0],d=u[1]-l[1],v=u[2]-l[2],M=u[3]-l[3];return Math.sqrt(o*o+d*d+v*v+M*M)}e.distance=P;function F(l,u,o){return l[0]=u[0]*o,l[1]=u[1]*o,l[2]=u[2]*o,l[3]=u[3]*o,l}e.scale=F;function B(l,u){return l[0]=Math.round(u[0]),l[1]=Math.round(u[1]),l[2]=Math.round(u[2]),l[3]=Math.round(u[3]),l}e.round=B;function X(l,u){return l[0]=Math.ceil(u[0]),l[1]=Math.ceil(u[1]),l[2]=Math.ceil(u[2]),l[3]=Math.ceil(u[3]),l}e.ceil=X;function Y(l,u){return l[0]=Math.floor(u[0]),l[1]=Math.floor(u[1]),l[2]=Math.floor(u[2]),l[3]=Math.floor(u[3]),l}e.floor=Y;function U(l,u){let o=u[0]-l[0],d=u[1]-l[1],v=u[2]-l[2],M=u[3]-l[3];return o*o+d*d+v*v+M*M}e.squaredDistance=U;function E(l){let u=l[0],o=l[1],d=l[2],v=l[3];return Math.sqrt(u*u+o*o+d*d+v*v)}e.norm=E;function C(l){let u=l[0],o=l[1],d=l[2],v=l[3];return u*u+o*o+d*d+v*v}e.squaredNorm=C;function G(l,u,o){let d=u[0],v=u[1],M=u[2],V=u[3];return l[0]=o[0]*d+o[4]*v+o[8]*M+o[12]*V,l[1]=o[1]*d+o[5]*v+o[9]*M+o[13]*V,l[2]=o[2]*d+o[6]*v+o[10]*M+o[14]*V,l[3]=o[3]*d+o[7]*v+o[11]*M+o[15]*V,l}e.transformMat4=G;function J(l,u){return l[0]*u[0]+l[1]*u[1]+l[2]*u[2]+l[3]*u[3]}e.dot=J;function ee(l,u){return l[0]=1/u[0],l[1]=1/u[1],l[2]=1/u[2],l[3]=1/u[3],l}e.inverse=ee;function pe(l,u){return l[0]===u[0]&&l[1]===u[1]&&l[2]===u[2]&&l[3]===u[3]}e.exactEquals=pe;function S(l,u){let o=l[0],d=l[1],v=l[2],M=l[3],V=u[0],H=u[1],ne=u[2],ge=u[3];return Math.abs(o-V)<=1e-6*Math.max(1,Math.abs(o),Math.abs(V))&&Math.abs(d-H)<=1e-6*Math.max(1,Math.abs(d),Math.abs(H))&&Math.abs(v-ne)<=1e-6*Math.max(1,Math.abs(v),Math.abs(ne))&&Math.abs(M-ge)<=1e-6*Math.max(1,Math.abs(M),Math.abs(ge))}e.equals=S;function N(l,u){return`[${l[0].toPrecision(u)} ${l[1].toPrecision(u)} ${l[2].toPrecision(u)}  ${l[3].toPrecision(u)}]`}e.toString=N})(Mt||(Mt={}));var Jt;(function(e){function t(S,N,l){let u=[];for(let d=0;d<N.length;d++)u[d]=N[N.length-d-1];let o=[1];for(let d=1;d<S.length;d++)o[d]=S[u[d-1]];return{dimensions:S,axisOrderFastToSlow:u,axisOrderSlowToFast:N,accessDimensions:o,defaultCtor:l||Float64Array}}function n(S,N){return{space:S,data:N}}e.create=n;function i(S,N,l){let u=t(S,N,l),{get:o,set:d,add:v,dataOffset:M,getCoords:V}=R(u);return{rank:S.length,dimensions:S,axisOrderSlowToFast:N,create:w(u),get:o,set:d,add:v,dataOffset:M,getCoords:V}}e.Space=i;function a(S){return S}e.Data1=a;function s(S,N){return i([S],[0],N)}e.Vector=s;function x(S,N,l){return i([S,N],[1,0],l)}e.ColumnMajorMatrix=x;function m(S,N,l){return i([S,N],[0,1],l)}e.RowMajorMatrix=m;function h(S,N,l){if(N.rank!==2)throw new Error("Invalid tensor rank");let u=Math.min(4,N.dimensions[0]),o=Math.min(4,N.dimensions[1]);for(let d=0;d<u;d++)for(let v=0;v<o;v++)ie.setValue(S,d,v,N.get(l,d,v));return S}e.toMat4=h;function z(S,N,l){if(N.rank!==2)throw new Error("Invalid tensor rank");let u=Math.min(3,N.dimensions[0]),o=Math.min(3,N.dimensions[1]);for(let d=0;d<u;d++)for(let v=0;v<o;v++)it.setValue(S,d,v,N.get(l,d,v));return S}e.toMat3=z;function _(S,N,l){if(N.rank!==1)throw new Error("Invalid tensor rank");let u=Math.min(3,N.dimensions[0]);for(let o=0;o<u;o++)S[o]=l[o];return S}e.toVec3=_;function D(S,N,l){if(N.rank!==1)throw new Error("Invalid tensor rank");let u=Math.min(4,N.dimensions[0]);for(let o=0;o<u;o++)S[o]=l[o];return S}e.toVec4=D;function f(S,N){let l=S.length;if(l!==N.length)return!1;for(let u=0;u<l;u++)if(S[u]!==N[u])return!1;return!0}e.areEqualExact=f;function R(S){let{dimensions:N,axisOrderFastToSlow:l}=S;switch(N.length){case 1:return{get:(u,o)=>u[o],set:(u,o,d)=>u[o]=d,add:(u,o,d)=>u[o]+=d,dataOffset:u=>u,getCoords:(u,o)=>(o[0]=u,o)};case 2:{if(l[0]===0&&l[1]===1){let u=N[0];return{get:(o,d,v)=>o[v*u+d],set:(o,d,v,M)=>o[v*u+d]=M,add:(o,d,v,M)=>o[v*u+d]+=M,dataOffset:(o,d)=>d*u+o,getCoords:(o,d)=>(d[0]=o%u,d[1]=Math.floor(o/u),d)}}if(l[0]===1&&l[1]===0){let u=N[1];return{get:(o,d,v)=>o[d*u+v],set:(o,d,v,M)=>o[d*u+v]=M,add:(o,d,v,M)=>o[d*u+v]+=M,dataOffset:(o,d)=>o*u+d,getCoords:(o,d)=>(d[0]=Math.floor(o/u),d[1]=o%u,d)}}throw new Error("bad axis order")}case 3:{if(l[0]===0&&l[1]===1&&l[2]===2){let u=N[0],o=N[1],d=u*o;return{get:(v,M,V,H)=>v[M+V*u+H*d],set:(v,M,V,H,ne)=>v[M+V*u+H*d]=ne,add:(v,M,V,H,ne)=>v[M+V*u+H*d]+=ne,dataOffset:(v,M,V)=>v+M*u+V*d,getCoords:(v,M)=>{let V=Math.floor(v/u);return M[0]=v%u,M[1]=V%o,M[2]=Math.floor(V/o),M}}}if(l[0]===0&&l[1]===2&&l[2]===1){let u=N[0],o=N[2],d=u*o;return{get:(v,M,V,H)=>v[M+H*u+V*d],set:(v,M,V,H,ne)=>v[M+H*u+V*d]=ne,add:(v,M,V,H,ne)=>v[M+H*u+V*d]+=ne,dataOffset:(v,M,V)=>v+V*u+M*d,getCoords:(v,M)=>{let V=Math.floor(v/u);return M[0]=v%u,M[1]=Math.floor(V/o),M[2]=V%o,M}}}if(l[0]===1&&l[1]===0&&l[2]===2){let u=N[1],o=N[0],d=u*o;return{get:(v,M,V,H)=>v[V+M*u+H*d],set:(v,M,V,H,ne)=>v[V+M*u+H*d]=ne,add:(v,M,V,H,ne)=>v[V+M*u+H*d]+=ne,dataOffset:(v,M,V)=>M+v*u+V*d,getCoords:(v,M)=>{let V=Math.floor(v/u);return M[0]=V%o,M[1]=v%u,M[2]=Math.floor(V/o),M}}}if(l[0]===1&&l[1]===2&&l[2]===0){let u=N[1],o=N[2],d=u*o;return{get:(v,M,V,H)=>v[V+H*u+M*d],set:(v,M,V,H,ne)=>v[V+H*u+M*d]=ne,add:(v,M,V,H,ne)=>v[V+H*u+M*d]+=ne,dataOffset:(v,M,V)=>M+V*u+v*d,getCoords:(v,M)=>{let V=Math.floor(v/u);return M[0]=Math.floor(V/o),M[1]=v%u,M[2]=V%o,M}}}if(l[0]===2&&l[1]===0&&l[2]===1){let u=N[2],o=N[0],d=u*o;return{get:(v,M,V,H)=>v[H+M*u+V*d],set:(v,M,V,H,ne)=>v[H+M*u+V*d]=ne,add:(v,M,V,H,ne)=>v[H+M*u+V*d]+=ne,dataOffset:(v,M,V)=>V+v*u+M*d,getCoords:(v,M)=>{let V=Math.floor(v/u);return M[0]=V%o,M[1]=Math.floor(V/o),M[2]=v%u,M}}}if(l[0]===2&&l[1]===1&&l[2]===0){let u=N[2],o=N[1],d=u*o;return{get:(v,M,V,H)=>v[H+V*u+M*d],set:(v,M,V,H,ne)=>v[H+V*u+M*d]=ne,add:(v,M,V,H,ne)=>v[H+V*u+M*d]+=ne,dataOffset:(v,M,V)=>V+M*u+v*d,getCoords:(v,M)=>{let V=Math.floor(v/u);return M[0]=Math.floor(V/o),M[1]=V%o,M[2]=v%u,M}}}throw new Error("bad axis order")}default:return{get:(u,...o)=>u[P(S,o)],set:(u,...o)=>u[P(S,o)]=o[o.length-1],add:(u,...o)=>u[P(S,o)]+=o[o.length-1],dataOffset:(...u)=>P(S,u),getCoords:(u,o)=>F(S,u,o)}}}function w(S){let{dimensions:N}=S,l=1;for(let u=0,o=N.length;u<o;u++)l*=N[u];return u=>new(u||S.defaultCtor)(l)}function P(S,N){let{accessDimensions:l,axisOrderFastToSlow:u}=S,o=l.length-1,d=l[o]*N[u[o]];for(let v=o-1;v>=0;v--)d=(d+N[u[v]])*l[v];return d}function F(S,N,l){let{dimensions:u,axisOrderFastToSlow:o}=S,d=u.length,v=N;for(let M=0;M<d;M++){let V=u[o[M]];l[o[M]]=v%V,v=Math.floor(v/V)}return l[o[d+1]]=v,l}function B(S){let N=[];for(let l=0;l<S.length;l++)N[l]=S[S.length-l-1];return N}e.invertAxisOrder=B;function X(S,N){let l=[];for(let u=0;u<S.length;u++)l[u]=S[N[u]];return l}function Y(S){let N=new Int32Array(S.length);for(let l=0;l<S.length;l++)N[S[l]]=l;return l=>X(l,N)}e.convertToCanonicalAxisIndicesFastToSlow=Y;function U(S){let N=new Int32Array(S.length);for(let l=0;l<S.length;l++)N[S[S.length-l-1]]=l;return l=>X(l,N)}e.convertToCanonicalAxisIndicesSlowToFast=U;function E(S,N){let[l]=S.space.dimensions,{data:u}=S,o=new Uint8Array(u.length),d=-1;if(u[0]<N)for(let v=0;v<l&&u[v]<N;v++)o[v]=1,d=v;if(u[l-1]<N)for(let v=l-1;v>d&&u[v]<N;v--)o[v]=1;return o}function C(S,N){let[l,u]=S.space.dimensions,{dataOffset:o,getCoords:d}=S.space,{data:v}=S,M=new Uint8Array(v.length),V=[],H=[0,0],ne=l-1,ge=u-1,Re=(Ee,Pe)=>Ee===0||Pe===0||Ee===ne||Pe===ge;for(let Ee=0;Ee<u;Ee++)for(let Pe=0;Pe<l;Pe++){let De=o(Pe,Ee);if(!M[De]&&v[De]<N&&Re(Pe,Ee))for(V.push(De);V.length>0;){let Be=V.pop();if(M[Be])continue;M[Be]=1,d(Be,H);let[Ae,Se]=H;if(Ae>0){let g=o(Ae-1,Se);!M[g]&&v[g]<N&&V.push(g)}if(Ae<ne){let g=o(Ae+1,Se);!M[g]&&v[g]<N&&V.push(g)}if(Se>0){let g=o(Ae,Se-1);!M[g]&&v[g]<N&&V.push(g)}if(Se<ge){let g=o(Ae,Se+1);!M[g]&&v[g]<N&&V.push(g)}}}return M}function G(S,N){let[l,u,o]=S.space.dimensions,{dataOffset:d,getCoords:v}=S.space,M=[],V=[0,0,0],H=l-1,ne=u-1,ge=o-1,Re=(De,Be,Ae)=>De===0||Be===0||Ae===0||De===H||Be===ne||Ae===ge,{data:Ee}=S,Pe=new Uint8Array(Ee.length);for(let De=0;De<o;De++)for(let Be=0;Be<u;Be++)for(let Ae=0;Ae<l;Ae++){let Se=d(Ae,Be,De);if(Ee[Se]<N&&Re(Ae,Be,De)&&!Pe[Se])for(M.push(Se);M.length>0;){let g=M.pop();if(Pe[g])continue;Pe[g]=1,v(g,V);let[I,j,Ce]=V;if(I>0){let b=d(I-1,j,Ce);!Pe[b]&&Ee[b]<N&&M.push(b)}if(I<H){let b=d(I+1,j,Ce);!Pe[b]&&Ee[b]<N&&M.push(b)}if(j>0){let b=d(I,j-1,Ce);!Pe[b]&&Ee[b]<N&&M.push(b)}if(j<ne){let b=d(I,j+1,Ce);!Pe[b]&&Ee[b]<N&&M.push(b)}if(Ce>0){let b=d(I,j,Ce-1);!Pe[b]&&Ee[b]<N&&M.push(b)}if(Ce<ge){let b=d(I,j,Ce+1);!Pe[b]&&Ee[b]<N&&M.push(b)}}}return Pe}function J(S,N){switch(S.space.dimensions.length){case 1:return E(S,N);case 2:return C(S,N);case 3:return G(S,N);default:throw new Error("Floodfill only implemented for rank-1, rank-2 and rank-3 tensors.")}}e.floodfill=J;function ee(S,N,l,u){let{dataOffset:o}=u.space,d=N*2;switch(u.space.dimensions.length){case 1:return S==="outside"?(v,M)=>{let V=v[M];return V<N&&l[M]?d:V}:(v,M)=>{let V=v[M];return V<N&&!l[M]?d:V};case 2:return S==="outside"?(v,M,V)=>{let H=o(M,V),ne=v[H];return ne<N&&l[H]?d:ne}:(v,M,V)=>{let H=o(M,V),ne=v[H];return ne<N&&!l[H]?d:ne};case 3:return S==="outside"?(v,M,V,H)=>{let ne=o(M,V,H),ge=v[ne];return ge<N&&l[ne]?d:ge}:(v,M,V,H)=>{let ne=o(M,V,H),ge=v[ne];return ge<N&&!l[ne]?d:ge};default:throw new Error("Floodfill only implemented for rank-1, rank-2 and rank-3 tensors.")}}function pe(S,N,l){let u=J(S,N),o={...S.space,get:ee(l,N,u,S)};return e.create(o,S.data)}e.createFloodfilled=pe})(Jt||(Jt={}));function Ur(e){if(Array.from)return Array.from(e);let t=[];for(;;){let{done:n,value:i}=e.next();if(n)break;t[t.length]=i}return t}function On(e,t,n){let i=t-e+1,a=n?new n(i):new Int32Array(i);for(let s=0;s<i;s++)a[s]=s+e;return a}function jr(e,t){let n=23;return n=31*n+e|0,n=31*n+t|0,n=n^n>>4,n=(n^3735928559)+(n<<5),n=n^n>>11,n}function Xr(e,t,n){let i=23;return i=31*i+e|0,i=31*i+t|0,i=31*i+n|0,i=i^i>>4,i=(i^3735928559)+(i<<5),i=i^i>>11,i}function Hr(e,t,n,i){let a=23;return a=31*a+e|0,a=31*a+t|0,a=31*a+n|0,a=31*a+i|0,a=a^a>>4,a=(a^3735928559)+(a<<5),a=a^a>>11,a}function qr(e,t){return(e+t)*(e+t+1)/2+t}function Sf(e,t){return e<t?qr(e,t):qr(t,e)}function Rf(e,t){let n=Math.floor((Math.sqrt(8*t+1)-1)/2),i=(n*n+n)/2,a=t-i;return e[0]=n-a,e[1]=a,e}function ja(e){let t=2166136261;for(let n=0,i=e.length;n<i;++n)t^=e[n],t+=(t<<1)+(t<<4)+(t<<7)+(t<<8)+(t<<24);return t>>>0}var Ln=class{constructor(){this.hashTarget=new Uint32Array(8),this.numberBytes=new Uint8Array(8),this.numberView=new DataView(this.numberBytes.buffer)}hash(t){return this.hashTarget.set(Xa),this.hashValue(t,0),Ya(this.hashTarget)}hashValue(t,n){if(n>50)return;let i=typeof t;switch(this.addByte(i.charCodeAt(0)),i){case"string":this.addString(t);break;case"number":this.addNumber(t);break;case"boolean":this.addByte(t?1:0);break;case"object":t===null?this.addByte(0):Array.isArray(t)?this.addArray(t,n):this.addObject(t,n);break;case"undefined":this.addByte(255);break}}addByte(t){this.hashTarget[0]^=t&255,Ha(this.hashTarget)}addString(t){for(let n=0;n<t.length;n++){let i=t.charCodeAt(n);i<128?this.addByte(i):i<2048?(this.addByte(192|i>>6),this.addByte(128|i&63)):(this.addByte(224|i>>12),this.addByte(128|i>>6&63),this.addByte(128|i&63))}}addNumber(t){if(Number.isNaN(t))this.addByte(127),this.addByte(192),this.addByte(0),this.addByte(0),this.addByte(0),this.addByte(0),this.addByte(0),this.addByte(0);else if(!Number.isFinite(t))t>0?(this.addByte(127),this.addByte(128),this.addByte(0),this.addByte(0)):(this.addByte(255),this.addByte(128),this.addByte(0),this.addByte(0)),this.addByte(0),this.addByte(0),this.addByte(0),this.addByte(0);else{this.numberView.setFloat64(0,t,!1);for(let n=0;n<8;n++)this.addByte(this.numberBytes[n])}}addArray(t,n){this.addNumber(t.length);for(let i=0;i<t.length;i++)this.addNumber(i),this.hashValue(t[i],n+1)}addObject(t,n){let i=Object.keys(t).sort();this.addNumber(i.length);for(let a of i)this.addString(a),this.hashValue(t[a],n+1)}},Df=new Ln,Xa=new Uint32Array([1818371886,129696066,1656234357,1653982605,383153456,3715178979,3004645376,256]),gt=new Uint32Array(8),vt=new Uint32Array(8);function Ha(e){gt[0]=0,gt[1]=0,gt[2]=e[0]<<24,gt[3]=e[0]>>>8|e[1]<<24,gt[4]=e[1]>>>8|e[2]<<24,gt[5]=e[2]>>>8|e[3]<<24,gt[6]=e[3]>>>8|e[4]<<24,gt[7]=e[4]>>>8|e[5]<<24,vt[0]=e[0]<<8,vt[1]=e[0]>>>24|e[1]<<8,vt[2]=e[1]>>>24|e[2]<<8,vt[3]=e[2]>>>24|e[3]<<8,vt[4]=e[3]>>>24|e[4]<<8,vt[5]=e[4]>>>24|e[5]<<8,vt[6]=e[5]>>>24|e[6]<<8,vt[7]=e[6]>>>24|e[7]<<8;let t=0;for(let n=0;n<8;n++){let i=e[n]*59+t;e[n]=i>>>0,t=Math.floor(i/4294967296)}t=0;for(let n=0;n<8;n++){let i=e[n]+gt[n]+vt[n]+t;e[n]=i>>>0,t=i>=4294967296?1:0}}var Wa=["00000000","0000000","000000","00000","0000","000","00","0"];function $a(e){let t=e.toString(16);return t.length>=8?t:Wa[t.length]+t}function Ya(e){let t="";for(let n=7;n>=0;n--)t+=$a(e[n]);return t}function Mf(e,t,n){let i=0;for(let a=0;a<21;++a)i|=(e>>a&1)<<3*a+2,i|=(t>>a&1)<<3*a+1,i|=(n>>a&1)<<3*a;return i}function hn(e,t,n){return e[t]-e[n]}function Gt(e,t,n){let i=e[t];e[t]=e[n],e[n]=i}function Wr(e,t,n,i){let a=n+i>>1;return t(e,n,i)>0?t(e,n,a)>0?t(e,a,i)>0?a:i:n:t(e,i,a)>0?t(e,a,n)>0?a:n:i}function Za(e,t,n){let{cmp:i,swap:a,data:s,parts:x}=e,m=t+1,h=n;for(a(s,t,Wr(s,i,t,n));i(s,h,t)>0;)--h;for(let z=t+1;z<=h;z++){let _=i(s,z,t);if(_>0){for(a(s,z,h),--h;i(s,h,t)>0;)--h;z--}else _===0&&(a(s,z,m),m++)}for(let z=t;z<m;z++)a(s,z,t+h-z);x[0]=h-m+t+1,x[1]=h}function Ka({data:e,cmp:t,swap:n},i,a){for(let s=i+1;s<=a;s++){let x=s-1;for(;x>=i&&t(e,x,x+1)>0;)n(e,x,x+1),x=x-1}}function kn(e,t,n){let{parts:i}=e;for(;t<n;){if(n-t<16){Ka(e,t,n);return}Za(e,t,n);let a=i[0],s=i[1];a-t<n-s?(kn(e,t,a-1),t=s+1):(kn(e,s+1,n),n=a-1)}}function Ja(e,t,n,i){let a=n+1,s=i;Gt(e,n,Wr(e,hn,n,i));let x=e[n];for(;e[s]>x;)--s;for(let m=n+1;m<=s;m++){let h=e[m];if(h>x){for(Gt(e,m,s),--s;e[s]>x;)--s;m--}else h===x&&(Gt(e,m,a),++a)}for(let m=n;m<a;m++)Gt(e,m,n+s-m);t[0]=s-a+n+1,t[1]=s}function Qa(e,t,n){for(let i=t+1;i<=n;i++){let a=e[i],s=i-1;for(;s>=t&&e[s]>a;)e[s+1]=e[s],s=s-1;e[s+1]=a}}function Gn(e,t,n,i){for(;n<i;){if(i-n<16){Qa(e,n,i);return}Ja(e,t,n,i);let a=t[0],s=t[1];a-n<i-s?(Gn(e,t,n,a-1),n=s+1):(Gn(e,t,s+1,i),i=a-1)}}function $r(e,t=hn){return es(e,0,e.length,t)}function es(e,t,n,i=hn){return i===hn?Gn(e,[0,0],t,n-1):kn({data:e,cmp:i,swap:Gt,parts:[0,0]},t,n-1),e}var ts=new Uint32Array(257);function Yr(e,t){let n=e.length;if(n<2)return e;let i=t;if(i===void 0){i=0;for(let m=0;m<n;m++)e[m]>i&&(i=e[m])}let a=ts,s=e,x=new e.constructor(n);for(let m=0;m<32&&i>>>m>0;m+=8){a.fill(0);for(let z=0;z<n;z++)a[(s[z]>>>m&255)+1]++;for(let z=0;z<256;z++)a[z+1]+=a[z];for(let z=0;z<n;z++)x[a[s[z]>>>m&255]++]=s[z];let h=s;s=x,x=h}return s!==e&&e.set(s),e}var Ye;(function(e){e.Zero=0;let{_int32:t,_float64:n,_int32_1:i,_float64_1:a}=(function(){let P=new ArrayBuffer(8),F=new ArrayBuffer(8);return{_int32:new Int32Array(P),_float64:new Float64Array(P),_int32_1:new Int32Array(F),_float64_1:new Float64Array(F)}})();function s(P){return typeof P=="number"}e.is=s;function x(P,F){return t[0]=P,t[1]=F,n[0]}e.create=x;function m(P){return n[0]=P,t[1]-t[0]}e.diff=m;function h(P){return n[0]=P,t[0]}e.fst=h;function z(P){return n[0]=P,t[1]}e.snd=z;function _(P,F){return n[0]=P,a[0]=F,t[0]===i[0]&&t[1]===i[1]}e.areEqual=_;function D(P,F){n[0]=P,a[0]=F;let B=t[0]-i[0];return B!==0?B:t[1]-i[1]}e.compare=D;function f(P,F,B){n[0]=P[F],a[0]=P[B];let X=t[0]-i[0];return X!==0?X:t[1]-i[1]}e.compareInArray=f;function R(P){return n[0]=P,jr(t[0],t[1])}e.hashCode=R;function w(P){return n[0]=P,`(${t[0]}, ${t[1]})`}e.toString=w})(Ye||(Ye={}));var Vn=Ye.Zero;function Un(e,t){return t<e?Ye.create(e,e):Ye.create(e,t+1)}function gn(e,t){return t<=e?Ye.create(e,e):Ye.create(e,t)}function Zr(e){return e<0?Ye.create(0,0):Ye.create(0,e)}var Kr=Ye.is,mt=Ye.fst,ht=Ye.snd,Qt=Ye.fst;function en(e){return Ye.snd(e)-1}var It=Ye.diff,Jr=Ye.hashCode,Qr=Ye.toString;function ei(e,t){return Ye.fst(e)<=t&&t<Ye.snd(e)}function ti(e,t){let n=mt(e);return t>=n&&t<ht(e)?t-n:-1}function ni(e,t){return Ye.fst(e)+t}var ri=Ye.areEqual;function qn(e,t){let n=It(e),i=It(t);return n===0&&i===0?!0:n>0&&i>0&&en(e)>=Qt(t)&&Qt(e)<=en(t)}function ii(e,t){return It(e)?It(t)?mt(e)<=mt(t)&&ht(e)>=ht(t):!0:It(t)===0}function yn(e,t){let n=mt(e);if(t<=n)return 0;let i=ht(e);return t>=i?i-n:t-n}function oi(e,t,n){let i=mt(n),a=mt(e);if(t<=i+a)return i;let s=ht(n);return t>=s+a?s:t-a}function jn(e,t,n){return gn(yn(e,t),yn(e,n+1))}function ai(e,t){return qn(e,t)?gn(Math.max(mt(e),mt(t)),Math.min(ht(e),ht(t))):Vn}function si(e,t){return It(jn(e,Qt(t),en(t)))}function ci(e,t){return Ye.create(mt(e)+t,ht(e)+t)}var q;(function(e){e.Empty=Vn,e.ofSingleton=t=>Un(t,t),e.ofRange=Un,e.ofBounds=gn,e.ofLength=Zr,e.is=Kr,e.has=ei,e.indexOf=ti,e.getAt=ni,e.start=mt,e.end=ht,e.min=Qt,e.max=en,e.size=It,e.hashCode=Jr,e.toString=Qr,e.areEqual=ri,e.areIntersecting=qn,e.isSubInterval=ii,e.findPredecessorIndex=yn,e.findPredecessorIndexInInterval=oi,e.findRange=jn,e.intersectionSize=si,e.intersect=ai,e.offset=ci})(q||(q={}));var Vt=[];function fi(e){return[e]}function li(e){return e}function ui(e){return $r(e),e}function Xn(e,t){if(t<e)return[];let n=new Int32Array(t-e+1);for(let i=e;i<=t;i++)n[i-e]=i;return n}function di(e){return e&&(Array.isArray(e)||!!e.buffer)}function Hn(e){return e[e.length-1]-e[0]+1===e.length}function vn(e){return e[0]}function _n(e){return e[e.length-1]+1}function mi(e){return e[0]}function pi(e){return e[e.length-1]}function Wn(e){return e.length}function xi(e){let t=e.length;return t?t>2?Hr(t,e[0],e[t-1],e[t>>1]):Xr(t,e[0],e[t-1]):0}function hi(e){let t=e.length;return t>5?`[${e[0]}, ${e[1]}, ..., ${e[t-1]}], length ${t}`:`[${e.join(", ")}]`}function $n(e,t){let n=e.length;return n===0?-1:e[0]<=t&&t<=e[n-1]?Ti(e,t,0,n):-1}function yi(e,t,n){return Yn(e,t,q.start(n),q.end(n))}function Yn(e,t,n,i){return e.length===0||i<=n?-1:e[n]<=t&&t<=e[i-1]?Ti(e,t,n,i):-1}function gi(e,t){return $n(e,t)>=0}function Zn(e,t){if(e===t)return!0;let n=e.length;if(n!==t.length||e[0]!==t[0]||e[n-1]!==t[n-1])return!1;if(Hn(e))return!0;n--;for(let i=1;i<n;i++)if(e[i]!==t[i])return!1;return!0}function bt(e,t){return Ei(e,t,0,e.length)}function vi(e,t,n){return Ei(e,t,q.start(n),q.end(n))}function _i(e,t,n){return q.ofBounds(bt(e,t),bt(e,n+1))}function bi(e,t,n){let i=e.length;if(i===0||n<t||n<e[0]||t>e[i-1])return!1;let a=bt(e,t);return a<i&&e[a]<=n}function Ti(e,t,n,i){let a=n,s=i-1;for(;a<=s;){if(a+11>s){for(let h=a;h<=s;h++)if(t===e[h])return h;return-1}let x=a+s>>1,m=e[x];if(t<m)s=x-1;else if(t>m)a=x+1;else return x}return-1}function Ei(e,t,n,i){if(n===i||e[n]>=t)return n;if(e[i-1]<t)return i;let a=n,s=i;for(;s-a>4;){let x=a+s>>1;e[x]>=t?s=x:a=x+1}for(let x=a;x<s;x++)if(e[x]>=t)return x;return s}function Pi(e,t){if(e===t)return!0;let{startI:n,startJ:i,endI:a,endJ:s}=Ft(e,t);for(;n<a&&i<s;){let x=e[n],m=t[i];if(x<m)n++;else if(x>m)i++;else return!0}return!1}function Ci(e,t){if(e===t)return!0;let n=t.length,{startI:i,startJ:a,endI:s,endJ:x}=Ft(e,t);if(x-a<n||s-i<n)return!1;let m=0;for(;i<s&&a<x;){let h=e[i],z=t[a];h<z?i++:h>z?a++:(i++,a++,m++)}return m===n}function Kn(e,t){if(e===t)return e;let n=e.length,i=t.length;if(n===0)return t;if(i===0)return e;if(e[0]>t[0])return Kn(t,e);let{startI:a,startJ:s,endI:x,endJ:m}=Ft(e,t),h=Jn(e,t,a,s,x,m);if(h===n&&h===i||h===i)return e;if(h===n)return t;let z=new Int32Array(n+i-h),_=0,D=0,f=0;for(_=0;_<a;_++)z[f++]=e[_];for(;D<m&&e[a]>t[D];)z[f++]=t[D++];for(;_<x&&D<m;){let R=e[_],w=t[D];R<w?(z[f++]=R,_++):R>w?(z[f++]=w,D++):(z[f++]=R,_++,D++)}for(;_<x;_++)z[f++]=e[_];for(;D<m;D++)z[f++]=t[D];for(;_<n;_++)z[f++]=e[_];for(;D<i;D++)z[f++]=t[D];return z}function Ii(e,t){if(e===t)return Wn(e);let{startI:n,startJ:i,endI:a,endJ:s}=Ft(e,t);return Jn(e,t,n,i,a,s)}function Jn(e,t,n,i,a,s){let x=n,m=i,h=0;for(;x<a&&m<s;){let z=e[x],_=t[m];z<_?x++:z>_?m++:(x++,m++,h++)}return h}function zi(e,t){if(e===t)return e;let{startI:n,startJ:i,endI:a,endJ:s}=Ft(e,t),x=Jn(e,t,n,i,a,s),m=e.length,h=t.length;if(!x)return Vt;if(x===m&&x===h||x===h)return t;if(x===m)return e;let z=new Int32Array(x),_=0,D=n,f=i;for(;D<a&&f<s;){let R=e[D],w=t[f];R<w?D++:(R>w||(z[_++]=R,D++),f++)}return z}function Ai(e,t){if(e===t)return Vt;let n=e.length,{startI:i,startJ:a,endI:s,endJ:x}=Ft(e,t),m=i,h=a,z=0;for(;m<s&&h<x;){let f=e[m],R=t[h];f<R?m++:f>R?h++:(m++,h++,z++)}if(!z)return e;if(z>=n)return Vt;let _=new Int32Array(n-z),D=0;for(let f=0;f<i;f++)_[D++]=e[f];for(m=i,h=a;m<s&&h<x;){let f=e[m],R=t[h];f<R?(_[D++]=f,m++):(f>R||m++,h++)}for(;m<n;m++)_[D++]=e[m];return _}function wi(e){if(e.length<2)return e;let t=1;for(let a=0,s=e.length-1;a<s;a++)e[a]!==e[a+1]&&t++;if(t===e.length)return e;let n=new Int32Array(t),i=0;for(let a=0,s=e.length-1;a<s;a++)e[a]!==e[a+1]&&(n[i++]=e[a]);return n[i]=e[e.length-1],n}function Si(e,t){if(Zn(e,t))return On(0,e.length-1);let{startI:n,startJ:i,endI:a,endJ:s}=Ft(e,t),x=n,m=i,h=0;for(;x<a&&m<s;){let f=e[x],R=t[m];f<R?x++:f>R?m++:(x++,m++,h++)}let z=e.length;if(!h)return Vt;if(h===z)return On(0,e.length-1);let _=new Int32Array(h),D=0;for(x=n,m=i;x<a&&m<s;){let f=e[x],R=t[m];f<R?x++:(f>R||(_[D++]=x,x++),m++)}return _}var _t={startI:0,startJ:0,endI:0,endJ:0};function Ft(e,t){let n=e.length,i=t.length,a=n/i;return n>=128||i>=128||a<=.34||a>=2.99?(_t.startI=bt(e,vn(t)),_t.startJ=bt(t,vn(e)),_t.endI=bt(e,_n(t)),_t.endJ=bt(t,_n(e))):(_t.startI=0,_t.startJ=0,_t.endI=n,_t.endJ=i),_t}var ke;(function(e){e.Empty=Vt,e.ofUnsortedArray=ui,e.ofSingleton=fi,e.ofSortedArray=li,e.ofRange=Xn,e.ofBounds=(t,n)=>Xn(t,n-1),e.is=di,e.isRange=Hn,e.has=gi,e.indexOf=$n,e.indexOfInInterval=yi,e.indexOfInRange=Yn,e.start=vn,e.end=_n,e.min=mi,e.max=pi,e.size=Wn,e.hashCode=xi,e.toString=hi,e.areEqual=Zn,e.areIntersecting=Pi,e.isSubset=Ci,e.union=Kn,e.intersect=zi,e.subtract=Ai,e.findPredecessorIndex=bt,e.findPredecessorIndexInInterval=vi,e.findRange=_i,e.intersectionSize=Ii,e.hasRange=bi,e.deduplicate=wi,e.indicesOf=Si})(ke||(ke={}));var pt=q.Empty,Ni=q.ofSingleton,Oi=q.ofRange,Li=q.ofBounds;function ft(e){return e.length?ke.isRange(e)?q.ofRange(e[0],e[e.length-1]):e:pt}function Tt(e){return q.is(e)?q.size(e):ke.size(e)}function ki(e,t){return q.is(e)?q.has(e,t):ke.has(e,t)}function Gi(e,t){return q.is(e)?q.indexOf(e,t):ke.indexOf(e,t)}function bn(e,t){return q.is(e)?q.getAt(e,t):e[t]}function Bt(e){return q.is(e)?q.min(e):ke.min(e)}function Nt(e){return q.is(e)?q.max(e):ke.max(e)}function Vi(e){return q.is(e)?q.start(e):ke.start(e)}function Ui(e){return q.is(e)?q.end(e):ke.end(e)}function qi(e){return Tt(e)===0}function ji(e){return q.is(e)?q.hashCode(e):ke.hashCode(e)}function Xi(e){return q.is(e)?q.toString(e):ke.toString(e)}function Hi(e,t){return q.is(e)?q.is(t)?q.areEqual(e,t):Ri(e,t):q.is(t)?Ri(t,e):ke.areEqual(e,t)}function Wi(e,t){return q.is(e)?q.is(t)?q.areIntersecting(e,t):Di(t,e):q.is(t)?Di(e,t):ke.areIntersecting(e,t)}function $i(e,t){return q.is(e)?q.is(t)?q.isSubInterval(e,t):os(e,t):q.is(t)?is(e,t):ke.isSubset(e,t)}function Yi(e,t){return q.is(e)?q.findPredecessorIndex(e,t):ke.findPredecessorIndex(e,t)}function Zi(e,t,n){return q.is(e)?q.findPredecessorIndexInInterval(e,t,n):ke.findPredecessorIndexInInterval(e,t,n)}function Ki(e,t,n){return q.is(e)?q.findRange(e,t,n):ke.findRange(e,t,n)}function Ji(e,t){return q.is(e)?q.is(t)?q.intersectionSize(e,t):Fi(t,e):q.is(t)?Fi(e,t):ke.intersectionSize(e,t)}function Qi(e,t){return q.is(e)?q.is(t)?cs(e,t):Mi(t,e):q.is(t)?Mi(e,t):ft(ke.union(e,t))}function eo(e,t){return q.is(e)?q.is(t)?q.intersect(e,t):Bi(t,e):q.is(t)?Bi(e,t):ft(ke.intersect(e,t))}function to(e,t){return q.is(e)?q.is(t)?fs(e,t):us(e,t):q.is(t)?ls(e,t):ft(ke.subtract(e,t))}function Ri(e,t){return q.size(e)===ke.size(t)&&q.start(e)===ke.start(t)&&q.end(e)===ke.end(t)}function Di(e,t){return e.length!==0&&q.size(ke.findRange(e,q.min(t),q.max(t)))!==0}function is(e,t){let n=q.min(t),i=q.max(t);if(i-n+1===0)return!0;let a=ke.min(e),s=ke.max(e);if(n<a||i>s)return!1;let x=ke.findRange(e,n,i);return q.size(x)===q.size(t)}function os(e,t){let n=q.min(e),i=q.max(e);if(i-n+1===0)return!1;let a=ke.min(t),s=ke.max(t);return a>=n&&s<=i}function as(e,t){let n=Tt(e),i=Tt(t);return n===0&&i===0?!0:n>0&&i>0&&Nt(e)>=Bt(t)&&Bt(e)<=Nt(t)}function ss(e,t){return Tt(e)?Tt(t)?Bt(e)<=Bt(t)&&Nt(e)>=Nt(t):!0:Tt(t)===0}function cs(e,t){if(q.areEqual(e,t))return e;let n=q.size(e),i=q.size(t);if(!i)return e;if(!n)return t;let a=q.min(e),s=q.min(t);if(as(e,t))return q.ofRange(Math.min(a,s),Math.max(q.max(e),q.max(t)));let x,m,h,z;a<s?(x=n,m=a,h=i,z=s):(x=i,m=s,h=n,z=a);let _=new Int32Array(n+i);for(let D=0;D<x;D++)_[D]=D+m;for(let D=0;D<h;D++)_[D+x]=D+z;return ft(_)}function Mi(e,t){let n=q.size(t);if(!n)return e;if(ss(t,e))return t;let i=q.min(t),a=q.max(t),s=ke.findRange(e,i,a),x=q.start(s),m=q.end(s),h=new Int32Array(x+(e.length-m)+n),z=0;for(let _=0;_<x;_++)h[z++]=e[_];for(let _=i;_<=a;_++)h[z++]=_;for(let _=m,D=e.length;_<D;_++)h[z++]=e[_];return ft(h)}function Fi(e,t){if(!q.size(t))return 0;let n=ke.findRange(e,q.min(t),q.max(t));return q.end(n)-q.start(n)}function Bi(e,t){if(!q.size(t))return pt;let n=ke.findRange(e,q.min(t),q.max(t)),i=q.start(n),a=q.end(n),s=a-i;if(!s)return pt;if(s===e.length)return e;let x=new Int32Array(s),m=0;for(let h=i;h<a;h++)x[m++]=e[h];return ft(x)}function fs(e,t){if(q.areEqual(e,t))return pt;if(!q.areIntersecting(e,t))return e;let n=q.min(e),i=q.max(e),a=q.min(t),s=q.max(t);if(i<n||s<a)return e;if(q.isSubInterval(t,e))return pt;if(q.isSubInterval(e,t)){let x=a-n,m=i-s;if(x<=0)return q.ofRange(s+1,s+m);if(m<=0)return q.ofRange(n,n+x-1);let h=new Int32Array(x+m),z=0;for(let _=0;_<x;_++)h[z++]=n+_;for(let _=1;_<=m;_++)h[z++]=s+_;return ft(h)}return n<a?q.ofRange(n,a-1):q.ofRange(s+1,i)}function ls(e,t){let n=q.min(t),i=q.max(t);if(i<n)return e;let a=ke.findRange(e,n,i),s=q.start(a),x=q.end(a),m=e.length-(x-s);if(m<=0)return pt;if(m===e.length)return e;let h=new Int32Array(m),z=0;for(let _=0;_<s;_++)h[z++]=e[_];for(let _=x,D=e.length;_<D;_++)h[z++]=e[_];return ft(h)}function us(e,t){let n=q.min(e),i=q.max(e);if(i<n)return e;let a=i-n+1,s=ke.findRange(t,n,i),x=q.start(s),m=q.end(s),h=m-x;if(h===0)return e;let z=a-h;if(z<=0)return pt;let _=new Int32Array(z),D=t.length-1,f=t[Math.min(x,D)],R=t[Math.min(m,D)],w=0;for(let P=n;P<f;P++)_[w++]=P;for(let P=f;P<=R;P++)ke.indexOfInInterval(t,P,s)<0&&(_[w++]=P);for(let P=R+1;P<=i;P++)_[w++]=P;return ft(_)}function no(e,t,n){if(q.is(e)){let i=q.min(e);for(let a=i,s=q.max(e);a<=s;a++)t(a,a-i,n)}else for(let i=0,a=e.length;i<a;i++)t(e[i],i,n);return n}function ro(e,t,n,i){if(q.is(e)){let a=0;for(let s=q.min(e),x=q.max(e);s<=x;s++){let m=t(s),h=s+1;for(;h<x&&t(h)===m;)h++;s=h-1,n(m,a,i),a++}}else{let a=0;for(let s=0,x=e.length;s<x;s++){let m=t(e[s]),h=s+1;for(;h<x&&t(e[h])===m;)h++;s=h-1,n(m,a,i),a++}}return i}function io(e,t,n){if(t===n)return e;let i=Tt(e),a=t.length,s=n.length;if(i===0||a===0||s===0)return pt;let x=ke.findPredecessorIndex(n,t[Bt(e)]),m=ke.findPredecessorIndex(n,t[Nt(e)]+1),h=0,z=0,_=0,D=x;for(;_<i&&D<m;){let R=t[bn(e,_)],w=n[D];R<w?_++:(R>w||(h++,_++),D++)}if(h===0)return pt;if(h===a&&h===s)return e;let f=new Int32Array(h);for(z=0,_=0,D=x;_<i&&D<m;){let R=t[bn(e,_)],w=n[D];R<w?_++:(R>w||(f[z++]=D,_++),D++)}return ft(f)}var We;(function(e){e.Empty=pt,e.ofSingleton=Ni,e.ofRange=Oi,e.ofBounds=Li,e.ofSortedArray=ft,e.has=ki,e.indexOf=Gi,e.getAt=bn,e.isEmpty=qi,e.min=Bt,e.max=Nt,e.start=Vi,e.end=Ui,e.size=Tt,e.hashCode=ji,e.areEqual=Hi,e.areIntersecting=Wi,e.isSubset=$i,e.union=Qi,e.intersect=eo,e.indexedIntersect=io,e.subtract=to,e.findPredecessorIndex=Yi,e.findPredecessorIndexInInterval=Zi,e.findRange=Ki,e.intersectionSize=Ji;function t(m,h,z){return no(m,h,z)}e.forEach=t;function n(m,h,z,_){return ro(m,h,z,_)}e.forEachSegment=n;function i(m){return q.is(m)}e.isInterval=i;function a(m){return!q.is(m)}e.isSortedArray=a;function s(m){let h=[];return e.forEach(m,z=>h.push(z)),h}e.toArray=s;function x(m){return Xi(m)}e.toString=x})(We||(We={}));function st(){return st.empty()}(function(e){function t(f,R,w,P){return{origin:f,dirA:R,dirB:w,dirC:P}}e.create=t;function n(){return{origin:y(),dirA:y(),dirB:y(),dirC:y()}}e.empty=n;function i(f,R){return y.copy(f.origin,R.origin),y.copy(f.dirA,R.dirA),y.copy(f.dirB,R.dirB),y.copy(f.dirC,R.dirC),f}e.copy=i;function a(f){return i(n(),f)}e.clone=a;function s(f,R){return y.set(f,y.magnitude(R.dirA)*2,y.magnitude(R.dirB)*2,y.magnitude(R.dirC)*2)}e.size=s;let x=y();function m(f){return s(x,f),x[0]*x[1]*x[2]}e.volume=m;function h(f,R){return y.copy(f.origin,R.origin),y.normalize(f.dirA,R.dirA),y.normalize(f.dirB,R.dirB),y.normalize(f.dirC,R.dirC),f}e.normalize=h;let z=it();function _(f,R,w){y.transformMat4(f.origin,R.origin,w);let P=it.directionTransform(z,w);return y.transformMat3(f.dirA,R.dirA,P),y.transformMat3(f.dirB,R.dirB,P),y.transformMat3(f.dirC,R.dirC,P),f}e.transform=_;function D(f,R,w){return y.scale(f.dirA,R.dirA,w),y.scale(f.dirB,R.dirB,w),y.scale(f.dirC,R.dirC,w),f}e.scale=D})(st||(st={}));var Ke;(function(e){function t(f,R,w=Float32Array){let P=f*R;return{data:new w(P),size:P,cols:f,rows:R}}e.create=t;function n(f,R,w){return f.data[f.rows*w+R]}e.get=n;function i(f,R,w,P){return f.data[f.rows*w+R]=P,f}e.set=i;function a(f,R,w,P){return f.data[f.rows*w+R]+=P,f}e.add=a;function s(f){return f.data.fill(0),f}e.makeZero=s;function x(f){return{data:f.data.slice(),size:f.size,cols:f.cols,rows:f.rows}}e.clone=x;function m(f,R,w){return{data:f,size:R*w,cols:R,rows:w}}e.fromArray=m;function h(f,R){if(f.cols!==R.rows||f.rows!==R.cols)throw new Error("transpose: matrix dimensions incompatible");if(f.data===R.data)throw new Error("transpose: matrices share memory");let w=R.rows,P=R.cols,F=R.data,B=f.data;for(let X=0,Y=0,U=0;X<w;U+=1,Y+=P,++X){let E=U;for(let C=0;C<P;E+=w,C++)B[E]=F[Y+C]}return f}e.transpose=h;function z(f,R,w){let P=R.cols,F=R.rows,B=w.rows,X=R.data,Y=w.data,U=f.data;for(let E=0,C=0,G=0;E<F;C+=P,E++)for(let J=0,ee=0;ee<B;G++,ee++){let pe=0,S=C;for(let N=0;N<P;S++,J++,N++)pe+=X[S]*Y[J];U[G]=pe}return f}e.multiplyABt=z;function _(f){let R=f.rows,w=f.cols,P=f.data,F=new Array(w);for(let B=0;B<w;++B)F[B]=0;for(let B=0,X=0;B<R;++B)for(let Y=0;Y<w;++Y,++X)F[Y]+=P[X];for(let B=0;B<w;++B)F[B]/=R;return F}e.meanRows=_;function D(f,R){let w=f.rows,P=f.cols,F=f.data;for(let B=0,X=0;B<w;++B)for(let Y=0;Y<P;++Y,++X)F[X]-=R[Y];return f}e.subRows=D})(Ke||(Ke={}));function Qn(e,t,n,i){i=e[t],e[t]=e[n],e[n]=i}function ms(e,t){return e=Math.abs(e),t=Math.abs(t),e>t?(t/=e,e*Math.sqrt(1+t*t)):t>0?(e/=t,t*Math.sqrt(1+e*e)):0}var ps=1192092896e-16,xs=1e-37;function hs(e,t,n,i,a,s,x,m){let h=ps*2,z=xs,_=0,D=0,f=0,R=0,w=Math.max(s,30),P=0,F=0,B=0,X=0,Y=0,U=0,E=0,C=0,G=0,J=0,ee=0,pe=0,S=0,N=0,l=0,u=0,o=0,d=4660,v=0,M=0,V=0,H=new Float64Array(x<<3);for(;_<x;_++){for(f=0,ee=0;f<s;f++)C=e[_*t+f],ee+=C*C;if(H[_]=ee,i){for(f=0;f<x;f++)i[_*a+f]=0;i[_*a+_]=1}}for(;R<w;R++){for(Y=0,_=0;_<x-1;_++)for(D=_+1;D<x;D++){for(P=_*t|0,F=D*t|0,l=H[_],u=0,o=H[D],f=2,u+=e[P]*e[F],u+=e[P+1]*e[F+1];f<s;f++)u+=e[P+f]*e[F+f];if(!(Math.abs(u)<=h*Math.sqrt(l*o))){for(u*=2,pe=l-o,S=ms(u,pe),pe<0?(N=(S-pe)*.5,E=Math.sqrt(N/S),U=u/(S*E*2)):(U=Math.sqrt((S+pe)/(S*2)),E=u/(S*U*2)),l=0,o=0,f=2,G=U*e[P]+E*e[F],J=-E*e[P]+U*e[F],e[P]=G,e[F]=J,l+=G*G,o+=J*J,G=U*e[P+1]+E*e[F+1],J=-E*e[P+1]+U*e[F+1],e[P+1]=G,e[F+1]=J,l+=G*G,o+=J*J;f<s;f++)G=U*e[P+f]+E*e[F+f],J=-E*e[P+f]+U*e[F+f],e[P+f]=G,e[F+f]=J,l+=G*G,o+=J*J;if(H[_]=l,H[D]=o,Y=1,i)for(B=_*a|0,X=D*a|0,f=2,G=U*i[B]+E*i[X],J=-E*i[B]+U*i[X],i[B]=G,i[X]=J,G=U*i[B+1]+E*i[X+1],J=-E*i[B+1]+U*i[X+1],i[B+1]=G,i[X+1]=J;f<x;f++)G=U*i[B+f]+E*i[X+f],J=-E*i[B+f]+U*i[X+f],i[B+f]=G,i[X+f]=J}}if(Y===0)break}for(_=0;_<x;_++){for(f=0,ee=0;f<s;f++)C=e[_*t+f],ee+=C*C;H[_]=Math.sqrt(ee)}for(_=0;_<x-1;_++){for(D=_,f=_+1;f<x;f++)H[D]<H[f]&&(D=f);if(_!==D&&(Qn(H,_,D,ee),i)){for(f=0;f<s;f++)Qn(e,_*t+f,D*t+f,C);for(f=0;f<x;f++)Qn(i,_*a+f,D*a+f,C)}}for(_=0;_<x;_++)n[_]=H[_];if(i)for(_=0;_<m;_++){for(ee=_<x?H[_]:0;ee<=z;){for(M=1/s,f=0;f<s;f++)d=d*214013+2531011,v=(d>>16&32767&256)!==0?M:-M,e[_*t+f]=v;for(R=0;R<2;R++)for(D=0;D<_;D++){for(ee=0,f=0;f<s;f++)ee+=e[_*t+f]*e[D*t+f];for(V=0,f=0;f<s;f++)C=e[_*t+f]-ee*e[D*t+f],e[_*t+f]=C,V+=Math.abs(C);for(V=V?1/V:0,f=0;f<s;f++)e[_*t+f]*=V}for(ee=0,f=0;f<s;f++)C=e[_*t+f],ee+=C*C;ee=Math.sqrt(ee)}for(E=1/ee,f=0;f<s;f++)e[_*t+f]*=E}}function oo(e,t,n,i){let a=0,s=0,x=e.rows,m=e.cols,h=x,z=m;h<z&&(a=1,s=h,h=z,z=s);let _=Ke.create(h,h),D=Ke.create(1,z),f=Ke.create(z,z);if(a===0)Ke.transpose(_,e);else{for(s=0;s<m*x;s++)_.data[s]=e.data[s];for(;s<z*h;s++)_.data[s]=0}if(hs(_.data,h,D.data,f.data,z,h,z,h),t){for(s=0;s<z;s++)t.data[s]=D.data[s];for(;s<m;s++)t.data[s]=0}a===0?(n&&Ke.transpose(n,_),i&&Ke.transpose(i,f)):(n&&Ke.transpose(n,f),i&&Ke.transpose(i,_))}var Tn;(function(e){function t(x){let m=n(x),h=s(x,m);return{momentsAxes:m,boxAxes:h}}e.ofPositions=t;function n(x){if(x.length===3)return st.create(y.fromArray(y(),x,0),y.create(1,0,0),y.create(0,1,0),y.create(0,0,1));let m=Ke.fromArray(x,3,x.length/3),h=m.rows,z=h/3,_=Ke.create(3,3),D=Ke.create(1,3),f=Ke.create(3,3),R=Ke.create(3,3),w=Ke.meanRows(m),P=Ke.subRows(Ke.clone(m),w),F=Ke.transpose(Ke.create(h,3),P);Ke.multiplyABt(_,F,F),oo(_,D,f,R);let B=y.create(w[0],w[1],w[2]),X=y.create(f.data[0],f.data[3],f.data[6]),Y=y.create(f.data[1],f.data[4],f.data[7]),U=y.create(f.data[2],f.data[5],f.data[8]);return y.scale(X,X,Math.sqrt(D.data[0]/z)),y.scale(Y,Y,Math.sqrt(D.data[1]/z)),y.scale(U,U,Math.sqrt(D.data[2]/z)),st.create(B,X,Y,U)}e.calculateMomentsAxes=n;function i(x){let m=st.clone(x);return y.magnitude(m.dirC)<1e-6&&y.cross(m.dirC,m.dirA,m.dirB),st.normalize(m,m)}e.calculateNormalizedAxes=i;let a=y();function s(x,m){if(x.length===3)return st.clone(m);let h=-1/0,z=-1/0,_=-1/0,D=-1/0,f=-1/0,R=-1/0,w=y(),P=y(),F=m.origin,B=i(m);for(let pe=0,S=x.length;pe<S;pe+=3){y.projectPointOnVector(w,y.fromArray(w,x,pe),B.dirA,F);let N=y.dot(B.dirA,y.normalize(P,y.sub(P,w,F))),l=y.distance(w,F);N>0?l>h&&(h=l):l>z&&(z=l),y.projectPointOnVector(w,y.fromArray(w,x,pe),B.dirB,F);let u=y.dot(B.dirB,y.normalize(P,y.sub(P,w,F))),o=y.distance(w,F);u>0?o>_&&(_=o):o>D&&(D=o),y.projectPointOnVector(w,y.fromArray(w,x,pe),B.dirC,F);let d=y.dot(B.dirC,y.normalize(P,y.sub(P,w,F))),v=y.distance(w,F);d>0?v>f&&(f=v):v>R&&(R=v)}let X=y.setMagnitude(y(),B.dirA,(h+z)/2),Y=y.setMagnitude(y(),B.dirB,(_+D)/2),U=y.setMagnitude(y(),B.dirC,(f+R)/2),E=y.isFinite(X),C=y.isFinite(Y),G=y.isFinite(U),J=y(),ee=function(pe,S,N){y.copy(a,F),E&&y.scaleAndAdd(a,a,B.dirA,pe),C&&y.scaleAndAdd(a,a,B.dirB,S),G&&y.scaleAndAdd(a,a,B.dirC,N),y.add(J,J,a)};return ee(h,_,f),ee(h,_,-R),ee(h,-D,-R),ee(h,-D,f),ee(-z,-D,-R),ee(-z,-D,f),ee(-z,_,f),ee(-z,_,-R),y.scale(J,J,1/8),st.create(J,X,Y,U)}e.calculateBoxAxes=s})(Tn||(Tn={}));function nt(){return nt.zero()}(function(e){function t(o){return o.extrema!==void 0}e.hasExtrema=t;function n(o,d){return{center:o,radius:d}}e.create=n;function i(){return{center:y(),radius:0}}e.zero=i;function a(o){let d=n(y.clone(o.center),o.radius);return t(o)&&(d.extrema=o.extrema.map(v=>y.clone(v))),d}e.clone=a;function s(o,d,v){return y.copy(o.center,d),o.radius=v,o}e.set=s;function x(o){return y.set(o.center,0,0,0),o.radius=0,o.extrema=void 0,o}e.setZero=x;function m(o,d){return y.copy(o.center,d.center),o.radius=d.radius,t(d)&&h(o,d.extrema.map(v=>y.clone(v))),o}e.copy=m;function h(o,d){return o.extrema!==void 0?(o.extrema.length=0,o.extrema.push(...d)):o.extrema=d,o}e.setExtrema=h;function z(o){let{x:d,y:v,z:M,indices:V}=o,H=0,ne=0,ge=0,Re=0,Ee=We.size(V);for(let Pe=0;Pe<Ee;Pe++){let De=We.getAt(V,Pe);H+=d[De],ne+=v[De],ge+=M[De]}Ee>0&&(H/=Ee,ne/=Ee,ge/=Ee);for(let Pe=0;Pe<Ee;Pe++){let De=We.getAt(V,Pe),Be=d[De]-H,Ae=v[De]-ne,Se=M[De]-ge,g=Be*Be+Ae*Ae+Se*Se;g>Re&&(Re=g)}return{center:y.create(H,ne,ge),radius:Math.sqrt(Re)}}e.computeBounding=z;function _(o,d,v){return y.transformMat4(o.center,d.center,v),o.radius=d.radius*ie.getMaxScaleOnAxis(v),t(d)&&h(o,d.extrema.map(M=>y.transformMat4(y(),M,v))),o}e.transform=_;function D(o,d,v){return y.add(o.center,d.center,v),t(d)&&h(o,d.extrema.map(M=>y.add(y(),M,v))),o}e.translate=D;function f(o,d,v){return y.scale(o.center,d.center,v),o.radius=d.radius*v,t(d)&&h(o,d.extrema.map(M=>y.scale(y(),M,v))),o}e.scale=f;function R(o,d,v){return y.scale(o.center,d.center,v),o.radius=d.radius*v,o}e.scaleNX=R;function w(o,d,v){return y.toArray(o.center,d,v),d[v+3]=o.radius,d}e.toArray=w;function P(o,d,v){return y.fromArray(o.center,d,v),o.radius=d[v+3],o}e.fromArray=P;function F(o,d){return y.scale(o.center,y.add(o.center,d.max,d.min),.5),o.radius=y.distance(o.center,d.max),e.setExtrema(o,[y.create(d.min[0],d.min[1],d.min[2]),y.create(d.max[0],d.max[1],d.max[2]),y.create(d.max[0],d.min[1],d.min[2]),y.create(d.min[0],d.max[1],d.max[2]),y.create(d.min[0],d.min[1],d.max[2]),y.create(d.max[0],d.min[1],d.max[2]),y.create(d.max[0],d.max[1],d.min[2]),y.create(d.min[0],d.max[1],d.min[2])]),o}e.fromBox3D=F;function B(o,d){return y.copy(o.center,d.origin),o.radius=Math.max(y.magnitude(d.dirA),y.magnitude(d.dirB),y.magnitude(d.dirC)),o}e.fromAxes3D=B;let X=y();function Y(o,d,v){let[M,V,H]=d,ne=y.create(0,0,0);y.transformMat4(ne,ne,v);let ge=y.create(M,V,H);y.transformMat4(ge,ge,v);let Re=y.create(M,0,0);y.transformMat4(Re,Re,v);let Ee=y.create(0,V,H);y.transformMat4(Ee,Ee,v);let Pe=y.create(0,0,H);y.transformMat4(Pe,Pe,v);let De=y.create(M,0,H);y.transformMat4(De,De,v);let Be=y.create(M,V,0);y.transformMat4(Be,Be,v);let Ae=y.create(0,V,0);y.transformMat4(Ae,Ae,v),y.add(X,ne,ge),y.scale(X,X,.5);let Se=Math.max(y.distance(ne,ge),y.distance(Re,Ee));return e.set(o,X,Se/2),e.setExtrema(o,[ne,ge,Re,Ee,Pe,De,Be,Ae]),o}e.fromDimensionsAndTransform=Y;let U=y();function E(o,d,v){return y.distance(d.center,v)<d.radius?e.copy(o,d):(y.sub(U,d.center,v),y.sub(U,d.center,U),y.setMagnitude(U,U,d.radius),y.scale(o.center,y.add(U,U,v),.5),o.radius=y.distance(o.center,v),o)}e.addVec3=E;function C(o,d,v){return y.copy(o.center,d.center),o.radius=Math.max(d.radius,y.distance(d.center,v.center)+v.radius),t(d)&&t(v)&&h(o,[...d.extrema.map(M=>y.clone(M)),...v.extrema.map(M=>y.clone(M))]),o}e.expandBySphere=C;let G=y();function J(o,d,v){var M,V;if(y.copy(o.center,d.center),o.radius=d.radius+v,d.radius<1e-12||((V=(M=d.extrema)===null||M===void 0?void 0:M.length)!==null&&V!==void 0?V:0)<=1)return o.extrema=void 0,o;if(t(d)){let H=new Float32Array(d.extrema.length*3);for(let ge=0;ge<d.extrema.length;ge++)y.toArray(d.extrema[ge],H,ge*3);let ne=Tn.calculateMomentsAxes(H);st.scale(ne,st.normalize(ne,ne),v),h(o,d.extrema.map(ge=>{y.normalize(G,y.sub(G,ge,d.center));let Re=y.clone(ge),Ee=y.dot(G,ne.dirA)<0?-1:1;y.scaleAndAdd(Re,Re,ne.dirA,Ee);let Pe=y.dot(G,ne.dirB)<0?-1:1;y.scaleAndAdd(Re,Re,ne.dirB,Pe);let De=y.dot(G,ne.dirC)<0?-1:1;return y.scaleAndAdd(Re,Re,ne.dirC,De),y.distance(o.center,Re)>o.radius&&(d.extrema.length>=14&&y.normalize(G,y.sub(G,Re,d.center)),y.scaleAndAdd(Re,o.center,G,o.radius)),Re}))}return o}e.expand=J;function ee(o,d){return o.radius===d.radius&&y.exactEquals(o.center,d.center)}e.exactEquals=ee;function pe(o,d){let v=o.radius,M=d.radius;return Math.abs(v-M)<=1e-6*Math.max(1,Math.abs(v),Math.abs(M))&&y.equals(o.center,d.center)}e.equals=pe;function S(o,d){if(t(d)){for(let v of d.extrema)if(y.distance(o.center,v)>o.radius)return!1;return!0}else return y.distance(o.center,d.center)+d.radius<=o.radius}e.includes=S;function N(o,d){return y.distance(o.center,d.center)<=o.radius+d.radius}e.overlaps=N;function l(o,d){return y.distance(o.center,d.center)-o.radius+d.radius}e.distance=l;function u(o,d){let{center:v,radius:M}=o;return y.distance(d,v)-M}e.distanceToVec=u})(nt||(nt={}));function lt(){return lt.zero()}(function(e){function t(o,d){return{min:o,max:d}}e.create=t;function n(){return{min:y(),max:y()}}e.zero=n;function i(o,d){return y.copy(o.min,d.min),y.copy(o.max,d.max),o}e.copy=i;function a(o,d,v){return y.copy(o.min,d),y.copy(o.max,v),o}e.set=a;function s(o){return y.set(o.min,0,0,0),y.set(o.max,0,0,0),o}e.setZero=s;function x(o){return i(n(),o)}e.clone=x;let m=y();function h(o,d){return nt.hasExtrema(d)&&d.extrema.length>=14?_(o,d.extrema):(y.set(m,d.radius,d.radius,d.radius),y.sub(o.min,d.center,m),y.add(o.max,d.center,m),o)}e.fromSphere3D=h;function z(o,d){for(let v=0,M=d.length;v<M;v++)Y(o,d[v]);return o}e.addVec3Array=z;function _(o,d){return X(o),z(o,d),o}e.fromVec3Array=_;function D(o,d){return nt.hasExtrema(d)&&d.extrema.length>=14?z(o,d.extrema):(Y(o,y.subScalar(m,d.center,d.radius)),Y(o,y.addScalar(m,d.center,d.radius)),o)}e.addSphere3D=D;function f(o,d){return Y(o,d.min),Y(o,d.max),o}e.addBox3D=f;function R(o,d){return y.clamp(m,d.center,o.min,o.max),y.squaredDistance(m,d.center)<=d.radius*d.radius}e.intersectsSphere3D=R;function w(o){let d=y.create(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),v=y.create(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE),{x:M,y:V,z:H,indices:ne}=o;for(let ge=0,Re=We.size(ne);ge<Re;ge++){let Ee=We.getAt(ne,ge);d[0]=Math.min(M[Ee],d[0]),d[1]=Math.min(V[Ee],d[1]),d[2]=Math.min(H[Ee],d[2]),v[0]=Math.max(M[Ee],v[0]),v[1]=Math.max(V[Ee],v[1]),v[2]=Math.max(H[Ee],v[2])}return{min:d,max:v}}e.computeBounding=w;function P(o,d){return y.sub(o,d.max,d.min)}e.size=P;let F=y();function B(o){return P(F,o),F[0]*F[1]*F[2]}e.volume=B;function X(o){return y.set(o.min,Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),y.set(o.max,-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE),o}e.setEmpty=X;function Y(o,d){return y.min(o.min,o.min,d),y.max(o.max,o.max,d),o}e.add=Y;function U(o,d,v){return y.sub(o.min,d.min,v),y.add(o.max,d.max,v),o}e.expand=U;function E(o,d,v){return y.subScalar(o.min,d.min,v),y.addScalar(o.max,d.max,v),o}e.expandUniformly=E;function C(o,d,v){return y.scale(o.min,d.min,v),y.scale(o.max,d.max,v),o}e.scale=C;let G=y();function J(o,d,v){let[M,V,H]=d.min,[ne,ge,Re]=d.max;return X(o),Y(o,y.transformMat4(G,y.set(G,M,V,H),v)),Y(o,y.transformMat4(G,y.set(G,M,V,Re),v)),Y(o,y.transformMat4(G,y.set(G,M,ge,H),v)),Y(o,y.transformMat4(G,y.set(G,M,ge,Re),v)),Y(o,y.transformMat4(G,y.set(G,ne,V,H),v)),Y(o,y.transformMat4(G,y.set(G,ne,V,Re),v)),Y(o,y.transformMat4(G,y.set(G,ne,ge,H),v)),Y(o,y.transformMat4(G,y.set(G,ne,ge,Re),v)),o}e.transform=J;function ee(o,d){return!(d[0]<o.min[0]||d[0]>o.max[0]||d[1]<o.min[1]||d[1]>o.max[1]||d[2]<o.min[2]||d[2]>o.max[2])}e.containsVec3=ee;function pe(o,d){return!(o.max[0]<d.min[0]||o.min[0]>d.max[0]||o.max[1]<d.min[1]||o.min[1]>d.max[1]||o.max[2]<d.min[2]||o.min[2]>d.max[2])}e.overlaps=pe;function S(o,d){let v=d.center,M=d.radius;return!(v[0]-M<o.min[0]||v[0]+M>o.max[0]||v[1]-M<o.min[1]||v[1]+M>o.max[1]||v[2]-M<o.min[2]||v[2]+M>o.max[2])}e.containsSphere3D=S;function N(o,d){return y.center(o,d.max,d.min)}e.center=N;function l(o,d){return y.exactEquals(o.min,d.min)&&y.exactEquals(o.max,d.max)}e.exactEquals=l;function u(o,d){return y.equals(o.min,d.min)&&y.equals(o.max,d.max)}e.equals=u})(lt||(lt={}));var Ot;(function(e){e.DefaultName="1_555",e.Default=t(e.DefaultName,ie.identity()),e.RotationTranslationEpsilon=.005;function t(U,E,C){var G;let{assembly:J,ncsId:ee,hkl:pe,spgrOp:S,key:N}=C||{},l=pe?y.clone(pe):y();S=S??-1,N=N??-1,ee=ee||-1;let u=ie.isIdentity(E),o=s(C,u),d=(G=C?.instanceId)!==null&&G!==void 0?G:U;return u?{name:U,instanceId:d,assembly:J,matrix:E,inverse:ie.identity(),isIdentity:!0,hkl:l,spgrOp:S,ncsId:ee,suffix:o,key:N}:(ie.isRotationAndTranslation(E,e.RotationTranslationEpsilon)||console.warn(`Symmetry operator (${U}) should be a composition of rotation and translation.`),{name:U,instanceId:d,assembly:J,matrix:E,inverse:ie.invert(ie(),E),isIdentity:!1,hkl:l,spgrOp:S,key:N,ncsId:ee,suffix:o})}e.create=t;function n(U){return!!U&&!!U.matrix&&!!U.inverse&&typeof U.name=="string"}function i(U,E,C,G){let J=ee=>ee>=0&&ee<=9?`${ee}`:`(${ee})`;return`${U+1}_${J(E+5)}${J(C+5)}${J(G+5)}`}e.getSymmetryOperatorName=i;function a(U){return"ASM-"+U.join("-")}e.getAssemblyOperatorName=a;function s(U,E){if(!U)return"";if(U.assembly)return n(U)?U.suffix:E?"":`_${U.assembly.operId}`;if(typeof U.spgrOp<"u"&&typeof U.hkl<"u"&&U.spgrOp!==-1){let[C,G,J]=U.hkl;return`-${i(U.spgrOp,C,G,J)}`}return U.ncsId!==-1?`_${U.ncsId}`:""}let x=ie();function m(U,E){ie.setIdentity(x);for(let C=0;C<3;C++)for(let G=0;G<3;G++)ie.setValue(x,C,G,it.getValue(U,C,G));return ie.setTranslation(x,E),ie.isRotationAndTranslation(x,e.RotationTranslationEpsilon)}e.checkIfRotationAndTranslation=m;function h(U,E,C,G){let J=ie.identity();for(let ee=0;ee<3;ee++)for(let pe=0;pe<3;pe++)ie.setValue(J,ee,pe,it.getValue(E,ee,pe));return ie.setTranslation(J,C),t(U,J,{ncsId:G})}e.ofRotationAndOffset=h;let z=ot.identity(),_=ot(),D=ot(),f=y();function R(U,E,C){let G=E.inverse;if(E.isIdentity)return ie.copy(U,G);let J=1-C;ie.getRotation(_,G),ot.slerp(_,z,_,J);let ee=ot.getAxisAngle(f,_);return ie.fromRotation(U,ee,f),ie.setValue(U,0,3,J*ie.getValue(G,0,3)),ie.setValue(U,1,3,J*ie.getValue(G,1,3)),ie.setValue(U,2,3,J*ie.getValue(G,2,3)),U}e.lerpFromIdentity=R;function w(U,E,C,G){if(Math.abs(G)<=1e-5)return ie.copy(U,E);if(Math.abs(G-1)<=1e-5)return ie.copy(U,C);ie.getRotation(_,E),ie.getRotation(D,C),ot.slerp(D,_,D,G);let J=ot.getAxisAngle(f,D);return ie.fromRotation(U,J,f),ie.setValue(U,0,3,un(ie.getValue(E,0,3),ie.getValue(C,0,3),G)),ie.setValue(U,1,3,un(ie.getValue(E,1,3),ie.getValue(C,1,3),G)),ie.setValue(U,2,3,un(ie.getValue(E,2,3),ie.getValue(C,2,3),G)),U}e.slerp=w;function P(U,E){let C=ie.mul(ie(),E.matrix,U.matrix);return t(E.name,C,E)}e.compose=P;class F{constructor(E,C,G=En){this.operator=E,this.coordinates=C,this.r=G,this._x=C.x,this._y=C.y,this._z=C.z,this._m=E.matrix}invariantPosition(E,C){return C[0]=this._x[E],C[1]=this._y[E],C[2]=this._z[E],C}position(E,C){return C[0]=this._x[E],C[1]=this._y[E],C[2]=this._z[E],y.transformMat4(C,C,this._m),C}x(E){let C=this._m,G=C[0],J=C[4],ee=C[8],pe=C[12],S=this._x[E],N=this._y[E],l=this._z[E],u=C[3]*S+C[7]*N+C[11]*l+C[15]||1;return(G*S+J*N+ee*l+pe)/u}y(E){let C=this._m,G=C[1],J=C[5],ee=C[9],pe=C[13],S=this._x[E],N=this._y[E],l=this._z[E],u=C[3]*S+C[7]*N+C[11]*l+C[15]||1;return(G*S+J*N+ee*l+pe)/u}z(E){let C=this._m,G=C[2],J=C[6],ee=C[10],pe=C[14],S=this._x[E],N=this._y[E],l=this._z[E],u=C[3]*S+C[7]*N+C[11]*l+C[15]||1;return(G*S+J*N+ee*l+pe)/u}}class B{constructor(E,C,G=En){this.operator=E,this.coordinates=C,this.r=G,this._x=C.x,this._y=C.y,this._z=C.z,this._m=E.matrix}invariantPosition(E,C){return C[0]=this._x[E],C[1]=this._y[E],C[2]=this._z[E],C}position(E,C){return C[0]=this.x(E),C[1]=this.y(E),C[2]=this.z(E),C}x(E){let C=this._m;return C[0]*this._x[E]+C[4]*this._y[E]+C[8]*this._z[E]+C[12]}y(E){let C=this._m;return C[1]*this._x[E]+C[5]*this._y[E]+C[9]*this._z[E]+C[13]}z(E){let C=this._m;return C[2]*this._x[E]+C[6]*this._y[E]+C[10]*this._z[E]+C[14]}}class X{constructor(E,C,G=En){this.operator=E,this.coordinates=C,this.r=G,this._x=C.x,this._y=C.y,this._z=C.z}invariantPosition(E,C){return C[0]=this._x[E],C[1]=this._y[E],C[2]=this._z[E],C}position(E,C){return C[0]=this._x[E],C[1]=this._y[E],C[2]=this._z[E],C}x(E){return this._x[E]}y(E){return this._y[E]}z(E){return this._z[E]}}function Y(U,E,C=En){return ie.isIdentity(U.matrix)?new X(U,E,C):ys(U.matrix)?new B(U,E,C):new F(U,E,C)}e.createMapping=Y})(Ot||(Ot={}));function En(e){return 0}function ys(e){return e[3]===0&&e[7]===0&&e[11]===0&&e[15]===1}function er(e){let t=e%1;t<0&&(t+=1);let n=Math.round(t*12)/12;return Math.abs(n-1)<1e-6?0:n}function nr(e,t){let n=ie();if(!ie.tryInvert(n,t))throw new Error("non-invertible setting transform");let i=[];for(let a of e){let s=ie.mul(ie(),a,t),x=ie.mul(ie(),n,s);x[12]=er(x[12]),x[13]=er(x[13]),x[14]=er(x[14]),i.push(x)}return i}function Ut(e,t){return ie.ofRows([[e[0][0],e[0][1],e[0][2],t[0]],[e[1][0],e[1][1],e[1][2],t[1]],[e[2][0],e[2][1],e[2][2],t[2]],[0,0,0,1]])}function gs(e){let t=e.indexOf("/");return t<0?parseFloat(e):parseFloat(e.slice(0,t))/parseFloat(e.slice(t+1))}function vs(e){let t=e.replace(/\s+/g,""),i=(t[0]==="+"||t[0]==="-"?t:`+${t}`).match(/[+-][^+-]+/g);if(!i)throw new Error(`empty coordinate expression '${e}'`);let a=[0,0,0],s=0;for(let x of i){let m=x[0]==="-"?-1:1,h=x.slice(1),z="xyz".indexOf(h.toLowerCase());z>=0?a[z]+=m:s+=m*gs(h)}return{coeffs:a,translation:s}}function nn(e){let t=e.split(",");if(t.length!==3)throw new Error(`expected 3 comma-separated coordinates in '${e}'`);let n=t.map(vs);return Ut(n.map(i=>i.coeffs),n.map(i=>i.translation))}var tn=24;function tr(e){let t=e%1;return t<0&&(t+=1),Math.round(t*tn)%tn/tn}function ao(e){let t=ie.clone(e);return t[12]=tr(t[12]),t[13]=tr(t[13]),t[14]=tr(t[14]),t}function so(e){let t=[];for(let n of[0,1,2,4,5,6,8,9,10])t.push(Math.round(e[n]));for(let n of[12,13,14]){let i=e[n]%1;i<0&&(i+=1),t.push(Math.round(i*tn)%tn)}return t.join(",")}function co(e,t=1024){let n=ie.identity(),i=[n],a=new Set([so(n)]),s=e.map(ao);for(let x=0;x<i.length;x++)for(let m of s){let h=ao(ie.mul(ie(),i[x],m)),z=so(h);if(!a.has(z)&&(a.add(z),i.push(h),i.length>t))throw new Error("closeGroup: too many elements - bad generators")}return i}var zl=["x,y,z","y,x,-z","y,z,x","z,y,-x","z,x,y","x,z,-y"].map(e=>({basisop:e,matrix:nn(e)})),_s="x+y,-x+y,z",Al=nn(_s);var Ie=y.create,bs={P:[Ie(0,0,0)],A:[Ie(0,0,0),Ie(0,.5,.5)],B:[Ie(0,0,0),Ie(.5,0,.5)],C:[Ie(0,0,0),Ie(.5,.5,0)],I:[Ie(0,0,0),Ie(.5,.5,.5)],R:[Ie(0,0,0),Ie(2/3,1/3,1/3),Ie(1/3,2/3,2/3)],F:[Ie(0,0,0),Ie(0,.5,.5),Ie(.5,0,.5),Ie(.5,.5,0)]};function rr(e){let t=bs[e.toUpperCase()];if(!t)throw new Error(`unknown lattice symbol '${e}'`);return t}function Ts(e){switch(e){case 1:return[Ie(1,0,0),Ie(0,1,0),Ie(0,0,1)];case 2:return[Ie(-1,0,0),Ie(0,-1,0),Ie(0,0,1)];case 3:return[Ie(0,-1,0),Ie(1,-1,0),Ie(0,0,1)];case 4:return[Ie(0,-1,0),Ie(1,0,0),Ie(0,0,1)];case 6:return[Ie(1,-1,0),Ie(1,0,0),Ie(0,0,1)];case"'":return[Ie(0,-1,0),Ie(-1,0,0),Ie(0,0,-1)];case'"':return[Ie(0,1,0),Ie(1,0,0),Ie(0,0,-1)];case"*":return[Ie(0,0,1),Ie(1,0,0),Ie(0,1,0)];default:throw new Error(`incorrect Hall axis '${e}'`)}}var Es={a:Ie(.5,0,0),b:Ie(0,.5,0),c:Ie(0,0,.5),n:Ie(.5,.5,.5),u:Ie(.25,0,0),v:Ie(0,.25,0),w:Ie(0,0,.25),d:Ie(.25,.25,.25)};function Ps(e){return[Ie(-e[0][0],-e[0][1],-e[0][2]),Ie(-e[1][0],-e[1][1],-e[1][2]),Ie(-e[2][0],-e[2][1],-e[2][2])]}function fo(e,t,n,i){return[Ie(e[t][t],e[t][n],e[t][i]),Ie(e[n][t],e[n][n],e[n][i]),Ie(e[i][t],e[i][n],e[i][i])]}function Cs(e,t,n){let i=0,a=e[i]==="-";a&&i++;let s=e[i];if(s<"1"||s==="5"||s>"6")throw new Error(`invalid Hall rotation order in '${e}'`);let x=s.charCodeAt(0)-48;i++;let m=0,h="",z="",_=Ie(0,0,0);for(;i<e.length;i++){let f=e[i];if(f>="1"&&f<="5")m=f.charCodeAt(0)-48;else if(f==="'"||f==='"'||f==="*")z=f;else if(f==="x"||f==="y"||f==="z")h=f;else{let R=Es[f];if(!R)throw new Error(`unknown Hall translation '${f}' in '${e}'`);_[0]+=R[0],_[1]+=R[1],_[2]+=R[2]}}if(!h&&!z){if(t===1)h="z";else if(t===2&&x===2)n===2||n===4?h="x":(n===3||n===6)&&(z="'");else if(t===3&&x===3)z="*";else if(x!==1)throw new Error(`missing axis in Hall symbol part '${e}'`)}let D=Ts(z||x);if(a&&(D=Ps(D)),h==="x"?D=fo(D,2,0,1):h==="y"&&(D=fo(D,1,2,0)),m){let f=h?h.charCodeAt(0)-120:2;_[f]+=m/x}return{op:Ut(D,_),order:x}}var uo=[Ie(1,0,0),Ie(0,1,0),Ie(0,0,1)];function Is(e){if(e.indexOf(",")>=0)throw new Error(`unsupported long-form Hall change-of-basis '(${e})'`);let n=e.trim().split(/\s+/).map(i=>parseInt(i,10)).map(i=>(i%12+12)%12/12);return Ut(uo,n)}var lo=new Map;function ir(e){let t=lo.get(e);if(t)return t;let n=e.trim(),i=n[0]==="-";i&&(n=n.slice(1).trim());let a=n[0],s=rr(a),x=n.slice(1).trim(),m,h=x.indexOf("(");if(h>=0){let w=x.indexOf(")",h);if(w<0)throw new Error(`missing ')' in Hall symbol '${e}'`);m=x.slice(h+1,w).trim(),x=x.slice(0,h).trim()}let z=[];for(let w of s)(w[0]!==0||w[1]!==0||w[2]!==0)&&z.push(Ut(uo,w));let _=x.length?x.split(/[\s_]+/):[],D=0,f=0;for(let w of _){if(f++,w==="1")continue;let{op:P,order:F}=Cs(w,f,D);z.push(P),D=F}if(i&&z.push(Ut([Ie(-1,0,0),Ie(0,-1,0),Ie(0,0,-1)],Ie(0,0,0))),m!==void 0){let w=Is(m),P=ie.invert(ie(),w);if(!P)throw new Error("non-invertible Hall change-of-basis");for(let F=0;F<z.length;F++){let B=ie.mul(ie(),w,z[F]);z[F]=ie.mul(ie(),B,P)}}let R=co(z);return lo.set(e,R),R}function or(e){let t=e.indexOf("(");if(t<0)return!1;let n=e.indexOf(")",t);return n>t&&e.slice(t+1,n).includes(",")}var mo=[[1,1,["P 1"],"P 1","x,y,z"],[2,2,["P -1"],"-P 1","x,y,z"],[3,3,["P 1 2 1"],"P 2y","x,y,z"],[3,1003,["P 1 1 2"],"P 2","z,x,y"],[3,0,["P 2 1 1"],"P 2y (y,z,x)","y,z,x"],[4,4,["P 1 21 1"],"P 2yb","x,y,z"],[4,1004,["P 1 1 21"],"P 2c","z,x,y"],[4,0,["P 21 1 1"],"P 2yb (y,z,x)","y,z,x"],[5,5,["C 1 2 1"],"C 2y","x,y,z"],[5,2005,["A 1 2 1","A 2"],"A 2y","z,y,-x"],[5,4005,["I 2","I 1 2 1"],"I 2y","x,y,-x+z"],[5,0,["A 1 1 2"],"C 2y (z,x,y)","z,x,y"],[5,1005,["B 2","B 1 1 2"],"B 2","-x,z,y"],[5,0,["I 1 1 2"],"C 2y (-x+z,x,y)","-x+z,x,y"],[5,0,["B 2 1 1"],"C 2y (y,z,x)","y,z,x"],[5,0,["C 2 1 1"],"C 2y (y,-x,z)","y,-x,z"],[5,0,["I 2 1 1"],"C 2y (y,-x+z,x)","y,-x+z,x"],[6,6,["P 1 m 1"],"P -2y","x,y,z"],[6,1006,["P 1 1 m"],"P -2","z,x,y"],[6,0,["P m 1 1"],"P -2y (y,z,x)","y,z,x"],[7,7,["P 1 c 1"],"P -2yc","x,y,z"],[7,0,["P 1 n 1"],"P -2yc (x-z,y,z)","x-z,y,z"],[7,0,["P 1 a 1"],"P -2yc (z,y,-x)","z,y,-x"],[7,0,["P 1 1 a"],"P -2yc (z,x,y)","z,x,y"],[7,0,["P 1 1 n"],"P -2yc (z,x-z,y)","z,x-z,y"],[7,1007,["P 1 1 b"],"P -2b","-x,z,y"],[7,0,["P b 1 1"],"P -2yc (y,z,x)","y,z,x"],[7,0,["P n 1 1"],"P -2yc (y,z,x-z)","y,z,x-z"],[7,0,["P c 1 1"],"P -2yc (y,-x,z)","y,-x,z"],[8,8,["C 1 m 1"],"C -2y","x,y,z"],[8,0,["A 1 m 1"],"C -2y (z,y,-x)","z,y,-x"],[8,0,["I 1 m 1"],"C -2y (x,y,-x+z)","x,y,-x+z"],[8,0,["A 1 1 m"],"C -2y (z,x,y)","z,x,y"],[8,0,["B 1 1 m"],"C -2y (-x,z,y)","-x,z,y"],[8,0,["I 1 1 m"],"C -2y (-x+z,x,y)","-x+z,x,y"],[8,0,["B m 1 1"],"C -2y (y,z,x)","y,z,x"],[8,0,["C m 1 1"],"C -2y (y,-x,z)","y,-x,z"],[8,0,["I m 1 1"],"C -2y (y,-x+z,x)","y,-x+z,x"],[9,9,["C 1 c 1"],"C -2yc","x,y,z"],[9,0,["A 1 n 1"],"C -2yc (z,y,-x+z)","z,y,-x+z"],[9,0,["I 1 a 1"],"C -2yc (x+z,y,-x)","x+z,y,-x"],[9,0,["A 1 a 1"],"C -2yc (z,y,-x)","z,y,-x"],[9,0,["C 1 n 1"],"C -2yc (x+1/4,y+1/4,z)","x+1/4,y+1/4,z"],[9,0,["I 1 c 1"],"C -2yc (x,y,-x+z)","x,y,-x+z"],[9,0,["A 1 1 a"],"C -2yc (z,x,y)","z,x,y"],[9,0,["B 1 1 n"],"C -2yc (-x+z,z,y)","-x+z,z,y"],[9,0,["I 1 1 b"],"C -2yc (-x,x+z,y)","-x,x+z,y"],[9,1009,["B 1 1 b"],"B -2b","-x,z,y"],[9,0,["A 1 1 n"],"C -2yc (z,x-z,y)","z,x-z,y"],[9,0,["I 1 1 a"],"C -2yc (-x+z,x,y)","-x+z,x,y"],[9,0,["B b 1 1"],"C -2yc (y,z,x)","y,z,x"],[9,0,["C n 1 1"],"C -2yc (y,-x+z,z)","y,-x+z,z"],[9,0,["I c 1 1"],"C -2yc (y,-x,x+z)","y,-x,x+z"],[9,0,["C c 1 1"],"C -2yc (y,-x,z)","y,-x,z"],[9,0,["B n 1 1"],"C -2yc (y,z,x-z)","y,z,x-z"],[9,0,["I b 1 1"],"C -2yc (y,-x+z,x)","y,-x+z,x"],[10,10,["P 1 2/m 1"],"-P 2y","x,y,z"],[10,1010,["P 1 1 2/m"],"-P 2","z,x,y"],[10,0,["P 2/m 1 1"],"-P 2y (y,z,x)","y,z,x"],[11,11,["P 1 21/m 1"],"-P 2yb","x,y,z"],[11,1011,["P 1 1 21/m"],"-P 2c","z,x,y"],[11,0,["P 21/m 1 1"],"-P 2yb (y,z,x)","y,z,x"],[12,12,["C 1 2/m 1"],"-C 2y","x,y,z"],[12,0,["A 1 2/m 1"],"-C 2y (z,y,-x)","z,y,-x"],[12,0,["I 1 2/m 1"],"-C 2y (x,y,-x+z)","x,y,-x+z"],[12,0,["A 1 1 2/m"],"-C 2y (z,x,y)","z,x,y"],[12,1012,["B 1 1 2/m"],"-B 2","-x,z,y"],[12,0,["I 1 1 2/m"],"-C 2y (-x+z,x,y)","-x+z,x,y"],[12,0,["B 2/m 1 1"],"-C 2y (y,z,x)","y,z,x"],[12,0,["C 2/m 1 1"],"-C 2y (y,-x,z)","y,-x,z"],[12,0,["I 2/m 1 1"],"-C 2y (y,-x+z,x)","y,-x+z,x"],[13,13,["P 1 2/c 1"],"-P 2yc","x,y,z"],[13,0,["P 1 2/n 1"],"-P 2yc (x-z,y,z)","x-z,y,z"],[13,0,["P 1 2/a 1"],"-P 2yc (z,y,-x)","z,y,-x"],[13,0,["P 1 1 2/a"],"-P 2yc (z,x,y)","z,x,y"],[13,0,["P 1 1 2/n"],"-P 2yc (z,x-z,y)","z,x-z,y"],[13,1013,["P 1 1 2/b"],"-P 2b","-x,z,y"],[13,0,["P 2/b 1 1"],"-P 2yc (y,z,x)","y,z,x"],[13,0,["P 2/n 1 1"],"-P 2yc (y,z,x-z)","y,z,x-z"],[13,0,["P 2/c 1 1"],"-P 2yc (y,-x,z)","y,-x,z"],[14,14,["P 1 21/c 1"],"-P 2ybc","x,y,z"],[14,2014,["P 1 21/n 1"],"-P 2yn","x-z,y,z"],[14,3014,["P 1 21/a 1"],"-P 2yab","z,y,-x"],[14,0,["P 1 1 21/a"],"-P 2ybc (z,x,y)","z,x,y"],[14,0,["P 1 1 21/n"],"-P 2ybc (z,x-z,y)","z,x-z,y"],[14,1014,["P 1 1 21/b"],"-P 2bc","-x,z,y"],[14,0,["P 21/b 1 1"],"-P 2ybc (y,z,x)","y,z,x"],[14,0,["P 21/n 1 1"],"-P 2ybc (y,z,x-z)","y,z,x-z"],[14,0,["P 21/c 1 1"],"-P 2ybc (y,-x,z)","y,-x,z"],[15,15,["C 1 2/c 1"],"-C 2yc","x,y,z"],[15,0,["A 1 2/n 1"],"-C 2yc (z,y,-x+z)","z,y,-x+z"],[15,0,["I 1 2/a 1"],"-C 2yc (x+z,y,-x)","x+z,y,-x"],[15,0,["A 1 2/a 1"],"-C 2yc (z,y,-x)","z,y,-x"],[15,0,["C 1 2/n 1"],"-C 2yc (x+1/4,y-1/4,z)","x+1/4,y-1/4,z"],[15,0,["I 1 2/c 1"],"-C 2yc (x,y,-x+z)","x,y,-x+z"],[15,0,["A 1 1 2/a"],"-C 2yc (z,x,y)","z,x,y"],[15,0,["B 1 1 2/n"],"-C 2yc (-x+z,z,y)","-x+z,z,y"],[15,0,["I 1 1 2/b"],"-C 2yc (-x,x+z,y)","-x,x+z,y"],[15,1015,["B 1 1 2/b"],"-B 2b","-x,z,y"],[15,0,["A 1 1 2/n"],"-C 2yc (z,x-z,y)","z,x-z,y"],[15,0,["I 1 1 2/a"],"-C 2yc (-x+z,x,y)","-x+z,x,y"],[15,0,["B 2/b 1 1"],"-C 2yc (y,z,x)","y,z,x"],[15,0,["C 2/n 1 1"],"-C 2yc (y,-x+z,z)","y,-x+z,z"],[15,0,["I 2/c 1 1"],"-C 2yc (y,-x,x+z)","y,-x,x+z"],[15,0,["C 2/c 1 1"],"-C 2yc (y,-x,z)","y,-x,z"],[15,0,["B 2/n 1 1"],"-C 2yc (y,z,x-z)","y,z,x-z"],[15,0,["I 2/b 1 1"],"-C 2yc (y,-x+z,x)","y,-x+z,x"],[16,16,["P 2 2 2"],"P 2 2","x,y,z"],[17,17,["P 2 2 21"],"P 2c 2","x,y,z"],[17,1017,["P 21 2 2"],"P 2a 2a","z,x,y"],[17,2017,["P 2 21 2"],"P 2 2b","y,z,x"],[18,18,["P 21 21 2"],"P 2 2ab","x,y,z"],[18,3018,["P 2 21 21"],"P 2bc 2","z,x,y"],[18,2018,["P 21 2 21"],"P 2ac 2ac","y,z,x"],[19,19,["P 21 21 21"],"P 2ac 2ab","x,y,z"],[20,20,["C 2 2 21"],"C 2c 2","x,y,z"],[20,0,["A 21 2 2"],"C 2c 2 (z,x,y)","z,x,y"],[20,0,["B 2 21 2"],"C 2c 2 (y,z,x)","y,z,x"],[21,21,["C 2 2 2"],"C 2 2","x,y,z"],[21,0,["A 2 2 2"],"C 2 2 (z,x,y)","z,x,y"],[21,0,["B 2 2 2"],"C 2 2 (y,z,x)","y,z,x"],[22,22,["F 2 2 2"],"F 2 2","x,y,z"],[23,23,["I 2 2 2"],"I 2 2","x,y,z"],[24,24,["I 21 21 21"],"I 2b 2c","x,y,z"],[25,25,["P m m 2"],"P 2 -2","x,y,z"],[25,0,["P 2 m m"],"P 2 -2 (z,x,y)","z,x,y"],[25,0,["P m 2 m"],"P 2 -2 (y,z,x)","y,z,x"],[26,26,["P m c 21"],"P 2c -2","x,y,z"],[26,0,["P c m 21"],"P 2c -2 (y,-x,z)","y,-x,z"],[26,0,["P 21 m a"],"P 2c -2 (z,x,y)","z,x,y"],[26,0,["P 21 a m"],"P 2c -2 (z,y,-x)","z,y,-x"],[26,0,["P b 21 m"],"P 2c -2 (y,z,x)","y,z,x"],[26,0,["P m 21 b"],"P 2c -2 (-x,z,y)","-x,z,y"],[27,27,["P c c 2"],"P 2 -2c","x,y,z"],[27,0,["P 2 a a"],"P 2 -2c (z,x,y)","z,x,y"],[27,0,["P b 2 b"],"P 2 -2c (y,z,x)","y,z,x"],[28,28,["P m a 2"],"P 2 -2a","x,y,z"],[28,0,["P b m 2"],"P 2 -2a (y,-x,z)","y,-x,z"],[28,0,["P 2 m b"],"P 2 -2a (z,x,y)","z,x,y"],[28,0,["P 2 c m"],"P 2 -2a (z,y,-x)","z,y,-x"],[28,0,["P c 2 m"],"P 2 -2a (y,z,x)","y,z,x"],[28,0,["P m 2 a"],"P 2 -2a (-x,z,y)","-x,z,y"],[29,29,["P c a 21"],"P 2c -2ac","x,y,z"],[29,0,["P b c 21"],"P 2c -2ac (y,-x,z)","y,-x,z"],[29,0,["P 21 a b"],"P 2c -2ac (z,x,y)","z,x,y"],[29,0,["P 21 c a"],"P 2c -2ac (z,y,-x)","z,y,-x"],[29,0,["P c 21 b"],"P 2c -2ac (y,z,x)","y,z,x"],[29,0,["P b 21 a"],"P 2c -2ac (-x,z,y)","-x,z,y"],[30,30,["P n c 2"],"P 2 -2bc","x,y,z"],[30,0,["P c n 2"],"P 2 -2bc (y,-x,z)","y,-x,z"],[30,0,["P 2 n a"],"P 2 -2bc (z,x,y)","z,x,y"],[30,0,["P 2 a n"],"P 2 -2bc (z,y,-x)","z,y,-x"],[30,0,["P b 2 n"],"P 2 -2bc (y,z,x)","y,z,x"],[30,0,["P n 2 b"],"P 2 -2bc (-x,z,y)","-x,z,y"],[31,31,["P m n 21"],"P 2ac -2","x,y,z"],[31,0,["P n m 21"],"P 2ac -2 (y,-x,z)","y,-x,z"],[31,0,["P 21 m n"],"P 2ac -2 (z,x,y)","z,x,y"],[31,0,["P 21 n m"],"P 2ac -2 (z,y,-x)","z,y,-x"],[31,0,["P n 21 m"],"P 2ac -2 (y,z,x)","y,z,x"],[31,0,["P m 21 n"],"P 2ac -2 (-x,z,y)","-x,z,y"],[32,32,["P b a 2"],"P 2 -2ab","x,y,z"],[32,0,["P 2 c b"],"P 2 -2ab (z,x,y)","z,x,y"],[32,0,["P c 2 a"],"P 2 -2ab (y,z,x)","y,z,x"],[33,33,["P n a 21"],"P 2c -2n","x,y,z"],[33,0,["P b n 21"],"P 2c -2n (y,-x,z)","y,-x,z"],[33,0,["P 21 n b"],"P 2c -2n (z,x,y)","z,x,y"],[33,0,["P 21 c n"],"P 2c -2n (z,y,-x)","z,y,-x"],[33,0,["P c 21 n"],"P 2c -2n (y,z,x)","y,z,x"],[33,0,["P n 21 a"],"P 2c -2n (-x,z,y)","-x,z,y"],[34,34,["P n n 2"],"P 2 -2n","x,y,z"],[34,0,["P 2 n n"],"P 2 -2n (z,x,y)","z,x,y"],[34,0,["P n 2 n"],"P 2 -2n (y,z,x)","y,z,x"],[35,35,["C m m 2"],"C 2 -2","x,y,z"],[35,0,["A 2 m m"],"C 2 -2 (z,x,y)","z,x,y"],[35,0,["B m 2 m"],"C 2 -2 (y,z,x)","y,z,x"],[36,36,["C m c 21"],"C 2c -2","x,y,z"],[36,0,["C c m 21"],"C 2c -2 (y,-x,z)","y,-x,z"],[36,0,["A 21 m a"],"C 2c -2 (z,x,y)","z,x,y"],[36,0,["A 21 a m"],"C 2c -2 (z,y,-x)","z,y,-x"],[36,0,["B b 21 m"],"C 2c -2 (y,z,x)","y,z,x"],[36,0,["B m 21 b"],"C 2c -2 (-x,z,y)","-x,z,y"],[37,37,["C c c 2"],"C 2 -2c","x,y,z"],[37,0,["A 2 a a"],"C 2 -2c (z,x,y)","z,x,y"],[37,0,["B b 2 b"],"C 2 -2c (y,z,x)","y,z,x"],[38,38,["A m m 2"],"A 2 -2","x,y,z"],[38,0,["B m m 2"],"A 2 -2 (y,-x,z)","y,-x,z"],[38,0,["B 2 m m"],"A 2 -2 (z,x,y)","z,x,y"],[38,0,["C 2 m m"],"A 2 -2 (z,y,-x)","z,y,-x"],[38,0,["C m 2 m"],"A 2 -2 (y,z,x)","y,z,x"],[38,0,["A m 2 m"],"A 2 -2 (-x,z,y)","-x,z,y"],[39,39,["A b m 2"],"A 2 -2b","x,y,z"],[39,0,["B m a 2"],"A 2 -2b (y,-x,z)","y,-x,z"],[39,0,["B 2 c m"],"A 2 -2b (z,x,y)","z,x,y"],[39,0,["C 2 m b"],"A 2 -2b (z,y,-x)","z,y,-x"],[39,0,["C m 2 a"],"A 2 -2b (y,z,x)","y,z,x"],[39,0,["A c 2 m"],"A 2 -2b (-x,z,y)","-x,z,y"],[40,40,["A m a 2"],"A 2 -2a","x,y,z"],[40,0,["B b m 2"],"A 2 -2a (y,-x,z)","y,-x,z"],[40,0,["B 2 m b"],"A 2 -2a (z,x,y)","z,x,y"],[40,0,["C 2 c m"],"A 2 -2a (z,y,-x)","z,y,-x"],[40,0,["C c 2 m"],"A 2 -2a (y,z,x)","y,z,x"],[40,0,["A m 2 a"],"A 2 -2a (-x,z,y)","-x,z,y"],[41,41,["A b a 2"],"A 2 -2ab","x,y,z"],[41,0,["B b a 2"],"A 2 -2ab (y,-x,z)","y,-x,z"],[41,0,["B 2 c b"],"A 2 -2ab (z,x,y)","z,x,y"],[41,0,["C 2 c b"],"A 2 -2ab (z,y,-x)","z,y,-x"],[41,0,["C c 2 a"],"A 2 -2ab (y,z,x)","y,z,x"],[41,0,["A c 2 a"],"A 2 -2ab (-x,z,y)","-x,z,y"],[42,42,["F m m 2"],"F 2 -2","x,y,z"],[42,0,["F 2 m m"],"F 2 -2 (z,x,y)","z,x,y"],[42,0,["F m 2 m"],"F 2 -2 (y,z,x)","y,z,x"],[43,43,["F d d 2"],"F 2 -2d","x,y,z"],[43,0,["F 2 d d"],"F 2 -2d (z,x,y)","z,x,y"],[43,0,["F d 2 d"],"F 2 -2d (y,z,x)","y,z,x"],[44,44,["I m m 2"],"I 2 -2","x,y,z"],[44,0,["I 2 m m"],"I 2 -2 (z,x,y)","z,x,y"],[44,0,["I m 2 m"],"I 2 -2 (y,z,x)","y,z,x"],[45,45,["I b a 2"],"I 2 -2c","x,y,z"],[45,0,["I 2 c b"],"I 2 -2c (z,x,y)","z,x,y"],[45,0,["I c 2 a"],"I 2 -2c (y,z,x)","y,z,x"],[46,46,["I m a 2"],"I 2 -2a","x,y,z"],[46,0,["I b m 2"],"I 2 -2a (y,-x,z)","y,-x,z"],[46,0,["I 2 m b"],"I 2 -2a (z,x,y)","z,x,y"],[46,0,["I 2 c m"],"I 2 -2a (z,y,-x)","z,y,-x"],[46,0,["I c 2 m"],"I 2 -2a (y,z,x)","y,z,x"],[46,0,["I m 2 a"],"I 2 -2a (-x,z,y)","-x,z,y"],[47,47,["P m m m","P 2/m 2/m 2/m"],"-P 2 2","x,y,z"],[48,48,["P n n n","P 2/n 2/n 2/n"],"P 2 2 -1n","x-1/4,y-1/4,z-1/4"],[48,0,["P n n n"],"-P 2ab 2bc","x,y,z"],[49,49,["P c c m","P 2/c 2/c 2/m"],"-P 2 2c","x,y,z"],[49,0,["P m a a"],"-P 2 2c (z,x,y)","z,x,y"],[49,0,["P b m b"],"-P 2 2c (y,z,x)","y,z,x"],[50,50,["P b a n","P 2/b 2/a 2/n"],"P 2 2 -1ab","x-1/4,y-1/4,z"],[50,0,["P b a n"],"-P 2ab 2b","x,y,z"],[50,0,["P n c b"],"-P 2ab 2b (z,x-1/4,y-1/4)","z,x-1/4,y-1/4"],[50,0,["P n c b"],"-P 2ab 2b (z,x,y)","z,x,y"],[50,0,["P c n a"],"-P 2ab 2b (y-1/4,z,x-1/4)","y-1/4,z,x-1/4"],[50,0,["P c n a"],"-P 2ab 2b (y,z,x)","y,z,x"],[51,51,["P m m a","P 21/m 2/m 2/a"],"-P 2a 2a","x,y,z"],[51,0,["P m m b"],"-P 2a 2a (y,-x,z)","y,-x,z"],[51,0,["P b m m"],"-P 2a 2a (z,x,y)","z,x,y"],[51,0,["P c m m"],"-P 2a 2a (z,y,-x)","z,y,-x"],[51,0,["P m c m"],"-P 2a 2a (y,z,x)","y,z,x"],[51,0,["P m a m"],"-P 2a 2a (-x,z,y)","-x,z,y"],[52,52,["P n n a","P 2/n 21/n 2/a"],"-P 2a 2bc","x,y,z"],[52,0,["P n n b"],"-P 2a 2bc (y,-x,z)","y,-x,z"],[52,0,["P b n n"],"-P 2a 2bc (z,x,y)","z,x,y"],[52,0,["P c n n"],"-P 2a 2bc (z,y,-x)","z,y,-x"],[52,0,["P n c n"],"-P 2a 2bc (y,z,x)","y,z,x"],[52,0,["P n a n"],"-P 2a 2bc (-x,z,y)","-x,z,y"],[53,53,["P m n a","P 2/m 2/n 21/a"],"-P 2ac 2","x,y,z"],[53,0,["P n m b"],"-P 2ac 2 (y,-x,z)","y,-x,z"],[53,0,["P b m n"],"-P 2ac 2 (z,x,y)","z,x,y"],[53,0,["P c n m"],"-P 2ac 2 (z,y,-x)","z,y,-x"],[53,0,["P n c m"],"-P 2ac 2 (y,z,x)","y,z,x"],[53,0,["P m a n"],"-P 2ac 2 (-x,z,y)","-x,z,y"],[54,54,["P c c a","P 21/c 2/c 2/a"],"-P 2a 2ac","x,y,z"],[54,0,["P c c b"],"-P 2a 2ac (y,-x,z)","y,-x,z"],[54,0,["P b a a"],"-P 2a 2ac (z,x,y)","z,x,y"],[54,0,["P c a a"],"-P 2a 2ac (z,y,-x)","z,y,-x"],[54,0,["P b c b"],"-P 2a 2ac (y,z,x)","y,z,x"],[54,0,["P b a b"],"-P 2a 2ac (-x,z,y)","-x,z,y"],[55,55,["P b a m","P 21/b 21/a 2/m"],"-P 2 2ab","x,y,z"],[55,0,["P m c b"],"-P 2 2ab (z,x,y)","z,x,y"],[55,0,["P c m a"],"-P 2 2ab (y,z,x)","y,z,x"],[56,56,["P c c n","P 21/c 21/c 2/n"],"-P 2ab 2ac","x,y,z"],[56,0,["P n a a"],"-P 2ab 2ac (z,x,y)","z,x,y"],[56,0,["P b n b"],"-P 2ab 2ac (y,z,x)","y,z,x"],[57,57,["P b c m","P 2/b 21/c 21/m"],"-P 2c 2b","x,y,z"],[57,0,["P c a m"],"-P 2c 2b (y,-x,z)","y,-x,z"],[57,0,["P m c a"],"-P 2c 2b (z,x,y)","z,x,y"],[57,0,["P m a b"],"-P 2c 2b (z,y,-x)","z,y,-x"],[57,0,["P b m a"],"-P 2c 2b (y,z,x)","y,z,x"],[57,0,["P c m b"],"-P 2c 2b (-x,z,y)","-x,z,y"],[58,58,["P n n m","P 21/n 21/n 2/m"],"-P 2 2n","x,y,z"],[58,0,["P m n n"],"-P 2 2n (z,x,y)","z,x,y"],[58,0,["P n m n"],"-P 2 2n (y,z,x)","y,z,x"],[59,59,["P m m n","P 21/m 21/m 2/n"],"P 2 2ab -1ab","x-1/4,y-1/4,z"],[59,1059,["P 21/m 21/m 2/n a"],"-P 2ab 2a","x,y,z"],[59,0,["P n m m"],"-P 2ab 2a (z,x-1/4,y-1/4)","z,x-1/4,y-1/4"],[59,0,["P n m m"],"-P 2ab 2a (z,x,y)","z,x,y"],[59,0,["P m n m"],"-P 2ab 2a (y-1/4,z,x-1/4)","y-1/4,z,x-1/4"],[59,0,["P m n m"],"-P 2ab 2a (y,z,x)","y,z,x"],[60,60,["P b c n","P 21/b 2/c 21/n"],"-P 2n 2ab","x,y,z"],[60,0,["P c a n"],"-P 2n 2ab (y,-x,z)","y,-x,z"],[60,0,["P n c a"],"-P 2n 2ab (z,x,y)","z,x,y"],[60,0,["P n a b"],"-P 2n 2ab (z,y,-x)","z,y,-x"],[60,0,["P b n a"],"-P 2n 2ab (y,z,x)","y,z,x"],[60,0,["P c n b"],"-P 2n 2ab (-x,z,y)","-x,z,y"],[61,61,["P b c a","P 21/b 21/c 21/a"],"-P 2ac 2ab","x,y,z"],[61,0,["P c a b"],"-P 2ac 2ab (z,y,-x)","z,y,-x"],[62,62,["P n m a","P 21/n 21/m 21/a"],"-P 2ac 2n","x,y,z"],[62,0,["P m n b"],"-P 2ac 2n (y,-x,z)","y,-x,z"],[62,0,["P b n m"],"-P 2ac 2n (z,x,y)","z,x,y"],[62,0,["P c m n"],"-P 2ac 2n (z,y,-x)","z,y,-x"],[62,0,["P m c n"],"-P 2ac 2n (y,z,x)","y,z,x"],[62,0,["P n a m"],"-P 2ac 2n (-x,z,y)","-x,z,y"],[63,63,["C m c m","C 2/m 2/c 21/m"],"-C 2c 2","x,y,z"],[63,0,["C c m m"],"-C 2c 2 (y,-x,z)","y,-x,z"],[63,0,["A m m a"],"-C 2c 2 (z,x,y)","z,x,y"],[63,0,["A m a m"],"-C 2c 2 (z,y,-x)","z,y,-x"],[63,0,["B b m m"],"-C 2c 2 (y,z,x)","y,z,x"],[63,0,["B m m b"],"-C 2c 2 (-x,z,y)","-x,z,y"],[64,64,["C m c a","C 2/m 2/c 21/a"],"-C 2ac 2","x,y,z"],[64,0,["C c m b"],"-C 2ac 2 (y,-x,z)","y,-x,z"],[64,0,["A b m a"],"-C 2ac 2 (z,x,y)","z,x,y"],[64,0,["A c a m"],"-C 2ac 2 (z,y,-x)","z,y,-x"],[64,0,["B b c m"],"-C 2ac 2 (y,z,x)","y,z,x"],[64,0,["B m a b"],"-C 2ac 2 (-x,z,y)","-x,z,y"],[65,65,["C m m m","C 2/m 2/m 2/m"],"-C 2 2","x,y,z"],[65,0,["A m m m"],"-C 2 2 (z,x,y)","z,x,y"],[65,0,["B m m m"],"-C 2 2 (y,z,x)","y,z,x"],[66,66,["C c c m","C 2/c 2/c 2/m"],"-C 2 2c","x,y,z"],[66,0,["A m a a"],"-C 2 2c (z,x,y)","z,x,y"],[66,0,["B b m b"],"-C 2 2c (y,z,x)","y,z,x"],[67,67,["C m m a","C 2/m 2/m 2/a"],"-C 2a 2","x,y,z"],[67,0,["C m m b"],"-C 2a 2 (x+1/4,y+1/4,z)","x+1/4,y+1/4,z"],[67,0,["A b m m"],"-C 2a 2 (z,x,y)","z,x,y"],[67,0,["A c m m"],"-C 2a 2 (z,y,-x)","z,y,-x"],[67,0,["B m c m"],"-C 2a 2 (y,z,x)","y,z,x"],[67,0,["B m a m"],"-C 2a 2 (-x,z,y)","-x,z,y"],[68,68,["C c c a","C 2/c 2/c 2/a"],"C 2 2 -1ac","x-1/2,y-1/4,z+1/4"],[68,0,["C c c a"],"-C 2a 2ac","x,y,z"],[68,0,["C c c b"],"-C 2a 2ac (x-1/2,y-1/4,z+1/4)","x-1/2,y-1/4,z+1/4"],[68,0,["C c c b"],"-C 2a 2ac (x-1/4,y-1/4,z)","x-1/4,y-1/4,z"],[68,0,["A b a a"],"-C 2a 2ac (z+1/4,x-1/2,y-1/4)","z+1/4,x-1/2,y-1/4"],[68,0,["A b a a"],"-C 2a 2ac (z,x,y)","z,x,y"],[68,0,["A c a a"],"-C 2a 2ac (z+1/4,x-1/2,y-1/4)","z+1/4,x-1/2,y-1/4"],[68,0,["A c a a"],"-C 2a 2ac (z,y,-x)","z,y,-x"],[68,0,["B b c b"],"-C 2a 2ac (y-1/4,z+1/4,x-1/2)","y-1/4,z+1/4,x-1/2"],[68,0,["B b c b"],"-C 2a 2ac (y,z,x)","y,z,x"],[68,0,["B b a b"],"-C 2a 2ac (y-1/4,z+1/4,x-1/2)","y-1/4,z+1/4,x-1/2"],[68,0,["B b a b"],"-C 2a 2ac (-x,z,y)","-x,z,y"],[69,69,["F m m m","F 2/m 2/m 2/m"],"-F 2 2","x,y,z"],[70,70,["F d d d","F 2/d 2/d 2/d"],"F 2 2 -1d","x+1/8,y+1/8,z+1/8"],[70,0,["F d d d"],"-F 2uv 2vw","x,y,z"],[71,71,["I m m m","I 2/m 2/m 2/m"],"-I 2 2","x,y,z"],[72,72,["I b a m","I 2/b 2/a 2/m"],"-I 2 2c","x,y,z"],[72,0,["I m c b"],"-I 2 2c (z,x,y)","z,x,y"],[72,0,["I c m a"],"-I 2 2c (y,z,x)","y,z,x"],[73,73,["I b c a","I 21/b 21/c 21/a"],"-I 2b 2c","x,y,z"],[73,0,["I c a b"],"-I 2b 2c (x+1/4,y-1/4,z+1/4)","x+1/4,y-1/4,z+1/4"],[74,74,["I m m a","I 21/m 21/m 21/a"],"-I 2b 2","x,y,z"],[74,0,["I m m b"],"-I 2b 2 (x+1/4,y-1/4,z+1/4)","x+1/4,y-1/4,z+1/4"],[74,0,["I b m m"],"-I 2b 2 (z,x,y)","z,x,y"],[74,0,["I c m m"],"-I 2b 2 (z,y,-x)","z,y,-x"],[74,0,["I m c m"],"-I 2b 2 (y,z,x)","y,z,x"],[74,0,["I m a m"],"-I 2b 2 (-x,z,y)","-x,z,y"],[75,75,["P 4"],"P 4","x,y,z"],[76,76,["P 41"],"P 4w","x,y,z"],[77,77,["P 42"],"P 4c","x,y,z"],[78,78,["P 43"],"P 4cw","x,y,z"],[79,79,["I 4"],"I 4","x,y,z"],[80,80,["I 41"],"I 4bw","x,y,z"],[81,81,["P -4"],"P -4","x,y,z"],[82,82,["I -4"],"I -4","x,y,z"],[83,83,["P 4/m"],"-P 4","x,y,z"],[84,84,["P 42/m"],"-P 4c","x,y,z"],[85,85,["P 4/n"],"P 4ab -1ab","x-1/4,y+1/4,z"],[85,0,["P 4/n"],"-P 4a","x,y,z"],[86,86,["P 42/n"],"P 4n -1n","x+1/4,y+1/4,z+1/4"],[86,0,["P 42/n"],"-P 4bc","x,y,z"],[87,87,["I 4/m"],"-I 4","x,y,z"],[88,88,["I 41/a"],"I 4bw -1bw","x,y+1/4,z+1/8"],[88,0,["I 41/a"],"-I 4ad","x,y,z"],[89,89,["P 4 2 2"],"P 4 2","x,y,z"],[90,90,["P 4 21 2"],"P 4ab 2ab","x,y,z"],[91,91,["P 41 2 2"],"P 4w 2c","x,y,z"],[92,92,["P 41 21 2"],"P 4abw 2nw","x,y,z"],[93,93,["P 42 2 2"],"P 4c 2","x,y,z"],[94,94,["P 42 21 2"],"P 4n 2n","x,y,z"],[95,95,["P 43 2 2"],"P 4cw 2c","x,y,z"],[96,96,["P 43 21 2"],"P 4nw 2abw","x,y,z"],[97,97,["I 4 2 2"],"I 4 2","x,y,z"],[98,98,["I 41 2 2"],"I 4bw 2bw","x,y,z"],[99,99,["P 4 m m"],"P 4 -2","x,y,z"],[100,100,["P 4 b m"],"P 4 -2ab","x,y,z"],[101,101,["P 42 c m"],"P 4c -2c","x,y,z"],[102,102,["P 42 n m"],"P 4n -2n","x,y,z"],[103,103,["P 4 c c"],"P 4 -2c","x,y,z"],[104,104,["P 4 n c"],"P 4 -2n","x,y,z"],[105,105,["P 42 m c"],"P 4c -2","x,y,z"],[106,106,["P 42 b c"],"P 4c -2ab","x,y,z"],[107,107,["I 4 m m"],"I 4 -2","x,y,z"],[108,108,["I 4 c m"],"I 4 -2c","x,y,z"],[109,109,["I 41 m d"],"I 4bw -2","x,y,z"],[110,110,["I 41 c d"],"I 4bw -2c","x,y,z"],[111,111,["P -4 2 m"],"P -4 2","x,y,z"],[112,112,["P -4 2 c"],"P -4 2c","x,y,z"],[113,113,["P -4 21 m"],"P -4 2ab","x,y,z"],[114,114,["P -4 21 c"],"P -4 2n","x,y,z"],[115,115,["P -4 m 2"],"P -4 -2","x,y,z"],[116,116,["P -4 c 2"],"P -4 -2c","x,y,z"],[117,117,["P -4 b 2"],"P -4 -2ab","x,y,z"],[118,118,["P -4 n 2"],"P -4 -2n","x,y,z"],[119,119,["I -4 m 2"],"I -4 -2","x,y,z"],[120,120,["I -4 c 2"],"I -4 -2c","x,y,z"],[121,121,["I -4 2 m"],"I -4 2","x,y,z"],[122,122,["I -4 2 d"],"I -4 2bw","x,y,z"],[123,123,["P4/m m m","P 4/m 2/m 2/m"],"-P 4 2","x,y,z"],[124,124,["P4/m c c","P 4/m 2/c 2/c"],"-P 4 2c","x,y,z"],[125,125,["P4/n b m","P 4/n 2/b 2/m"],"P 4 2 -1ab","x-1/4,y-1/4,z"],[125,0,["P 4/n b m"],"-P 4a 2b","x,y,z"],[126,126,["P4/n n c","P 4/n 2/n 2/c"],"P 4 2 -1n","x-1/4,y-1/4,z-1/4"],[126,0,["P 4/n n c"],"-P 4a 2bc","x,y,z"],[127,127,["P4/m b m","P 4/m 21/b 2/m"],"-P 4 2ab","x,y,z"],[128,128,["P4/m n c","P 4/m 21/n 2/c"],"-P 4 2n","x,y,z"],[129,129,["P4/n m m","P 4/n 21/m 2/m"],"P 4ab 2ab -1ab","x-1/4,y+1/4,z"],[129,0,["P 4/n m m"],"-P 4a 2a","x,y,z"],[130,130,["P4/n c c","P 4/n 2/c 2/c"],"P 4ab 2n -1ab","x-1/4,y+1/4,z"],[130,0,["P 4/n c c"],"-P 4a 2ac","x,y,z"],[131,131,["P42/m m c","P 42/m 2/m 2/c"],"-P 4c 2","x,y,z"],[132,132,["P42/m c m","P 42/m 2/c 2/m"],"-P 4c 2c","x,y,z"],[133,133,["P42/n b c","P 42/n 2/b 2/c"],"P 4n 2c -1n","x-1/4,y+1/4,z+1/4"],[133,0,["P 42/n b c"],"-P 4ac 2b","x,y,z"],[134,134,["P42/n n m","P 42/n 2/n 2/m"],"P 4n 2 -1n","x-1/4,y+1/4,z-1/4"],[134,0,["P 42/n n m"],"-P 4ac 2bc","x,y,z"],[135,135,["P42/m b c","P 42/m 21/b 2/c"],"-P 4c 2ab","x,y,z"],[136,136,["P42/m n m","P 42/m 21/n 2/m"],"-P 4n 2n","x,y,z"],[137,137,["P42/n m c","P 42/n 21/m 2/c"],"P 4n 2n -1n","x-1/4,y+1/4,z+1/4"],[137,0,["P 42/n m c"],"-P 4ac 2a","x,y,z"],[138,138,["P42/n c m","P 42/n 21/c 2/m"],"P 4n 2ab -1n","x-1/4,y+1/4,z-1/4"],[138,0,["P 42/n c m"],"-P 4ac 2ac","x,y,z"],[139,139,["I4/m m m","I 4/m 2/m 2/m"],"-I 4 2","x,y,z"],[140,140,["I4/m c m","I 4/m 2/c 2/m"],"-I 4 2c","x,y,z"],[141,141,["I41/a m d","I 41/a 2/m 2/d"],"I 4bw 2bw -1bw","x-1/2,y+1/4,z+1/8"],[141,0,["I 41/a m d"],"-I 4bd 2","x,y,z"],[142,142,["I41/a c d","I 41/a 2/c 2/d"],"I 4bw 2aw -1bw","x-1/2,y+1/4,z-3/8"],[142,0,["I 41/a c d"],"-I 4bd 2c","x,y,z"],[143,143,["P 3"],"P 3","x,y,z"],[144,144,["P 31"],"P 31","x,y,z"],[145,145,["P 32"],"P 32","x,y,z"],[146,146,["H 3"],"R 3","x,y,z"],[146,1146,["R 3"],"P 3*","-y+z,x+z,-x+y+z"],[147,147,["P -3"],"-P 3","x,y,z"],[148,148,["H -3"],"-R 3","x,y,z"],[148,1148,["R -3"],"-P 3*","-y+z,x+z,-x+y+z"],[149,149,["P 3 1 2"],"P 3 2","x,y,z"],[150,150,["P 3 2 1"],'P 3 2"',"x,y,z"],[151,151,["P 31 1 2"],"P 31 2 (0 0 4)","x,y,z"],[152,152,["P 31 2 1"],'P 31 2"',"x,y,z"],[153,153,["P 32 1 2"],"P 32 2 (0 0 2)","x,y,z"],[154,154,["P 32 2 1"],'P 32 2"',"x,y,z"],[155,155,["H 3 2"],'R 3 2"',"x,y,z"],[155,1155,["R 3 2"],"P 3* 2","-y+z,x+z,-x+y+z"],[156,156,["P 3 m 1"],'P 3 -2"',"x,y,z"],[157,157,["P 3 1 m"],"P 3 -2","x,y,z"],[158,158,["P 3 c 1"],'P 3 -2"c',"x,y,z"],[159,159,["P 3 1 c"],"P 3 -2c","x,y,z"],[160,160,["H 3 m"],'R 3 -2"',"x,y,z"],[160,1160,["R 3 m"],"P 3* -2","-y+z,x+z,-x+y+z"],[161,161,["H 3 c"],'R 3 -2"c',"x,y,z"],[161,1161,["R 3 c"],"P 3* -2n","-y+z,x+z,-x+y+z"],[162,162,["P -3 1 m","P -3 1 2/m"],"-P 3 2","x,y,z"],[163,163,["P -3 1 c","P -3 1 2/c"],"-P 3 2c","x,y,z"],[164,164,["P -3 m 1","P -3 2/m 1"],'-P 3 2"',"x,y,z"],[165,165,["P -3 c 1","P -3 2/c 1"],'-P 3 2"c',"x,y,z"],[166,166,["H -3 m","H -3 2/m"],'-R 3 2"',"x,y,z"],[166,1166,["R -3 m","R -3 2/m"],"-P 3* 2","-y+z,x+z,-x+y+z"],[167,167,["H -3 c","H -3 2/c"],'-R 3 2"c',"x,y,z"],[167,1167,["R -3 c","R -3 2/c"],"-P 3* 2n","-y+z,x+z,-x+y+z"],[168,168,["P 6"],"P 6","x,y,z"],[169,169,["P 61"],"P 61","x,y,z"],[170,170,["P 65"],"P 65","x,y,z"],[171,171,["P 62"],"P 62","x,y,z"],[172,172,["P 64"],"P 64","x,y,z"],[173,173,["P 63"],"P 6c","x,y,z"],[174,174,["P -6"],"P -6","x,y,z"],[175,175,["P 6/m"],"-P 6","x,y,z"],[176,176,["P 63/m"],"-P 6c","x,y,z"],[177,177,["P 6 2 2"],"P 6 2","x,y,z"],[178,178,["P 61 2 2"],"P 61 2 (0 0 5)","x,y,z"],[179,179,["P 65 2 2"],"P 65 2 (0 0 1)","x,y,z"],[180,180,["P 62 2 2"],"P 62 2 (0 0 4)","x,y,z"],[181,181,["P 64 2 2"],"P 64 2 (0 0 2)","x,y,z"],[182,182,["P 63 2 2"],"P 6c 2c","x,y,z"],[183,183,["P 6 m m"],"P 6 -2","x,y,z"],[184,184,["P 6 c c"],"P 6 -2c","x,y,z"],[185,185,["P 63 c m"],"P 6c -2","x,y,z"],[186,186,["P 63 m c"],"P 6c -2c","x,y,z"],[187,187,["P -6 m 2"],"P -6 2","x,y,z"],[188,188,["P -6 c 2"],"P -6c 2","x,y,z"],[189,189,["P -6 2 m"],"P -6 -2","x,y,z"],[190,190,["P -6 2 c"],"P -6c -2c","x,y,z"],[191,191,["P 6/m m m","P 6/m 2/m 2/m"],"-P 6 2","x,y,z"],[192,192,["P 6/m c c","P 6/m 2/c 2/c"],"-P 6 2c","x,y,z"],[193,193,["P 63/m c m","P 63/m 2/c 2/m"],"-P 6c 2","x,y,z"],[194,194,["P 63/m m c","P 63/m 2/m 2/c"],"-P 6c 2c","x,y,z"],[195,195,["P 2 3"],"P 2 2 3","x,y,z"],[196,196,["F 2 3"],"F 2 2 3","x,y,z"],[197,197,["I 2 3"],"I 2 2 3","x,y,z"],[198,198,["P 21 3"],"P 2ac 2ab 3","x,y,z"],[199,199,["I 21 3"],"I 2b 2c 3","x,y,z"],[200,200,["P m -3","P 2/m -3"],"-P 2 2 3","x,y,z"],[201,201,["P n -3","P 2/n -3"],"P 2 2 3 -1n","x-1/4,y-1/4,z-1/4"],[201,0,["P n -3"],"-P 2ab 2bc 3","x,y,z"],[202,202,["F m -3","F 2/m -3"],"-F 2 2 3","x,y,z"],[203,203,["F d -3","F 2/d -3"],"F 2 2 3 -1d","x+1/8,y+1/8,z+1/8"],[203,0,["F d -3"],"-F 2uv 2vw 3","x,y,z"],[204,204,["I m -3","I 2/m -3"],"-I 2 2 3","x,y,z"],[205,205,["P a -3","P 21/a -3"],"-P 2ac 2ab 3","x,y,z"],[206,206,["I a -3","I 21/a -3"],"-I 2b 2c 3","x,y,z"],[207,207,["P 4 3 2"],"P 4 2 3","x,y,z"],[208,208,["P 42 3 2"],"P 4n 2 3","x,y,z"],[209,209,["F 4 3 2"],"F 4 2 3","x,y,z"],[210,210,["F 41 3 2"],"F 4d 2 3","x,y,z"],[211,211,["I 4 3 2"],"I 4 2 3","x,y,z"],[212,212,["P 43 3 2"],"P 4acd 2ab 3","x,y,z"],[213,213,["P 41 3 2"],"P 4bd 2ab 3","x,y,z"],[214,214,["I 41 3 2"],"I 4bd 2c 3","x,y,z"],[215,215,["P -4 3 m"],"P -4 2 3","x,y,z"],[216,216,["F -4 3 m"],"F -4 2 3","x,y,z"],[217,217,["I -4 3 m"],"I -4 2 3","x,y,z"],[218,218,["P -4 3 n"],"P -4n 2 3","x,y,z"],[219,219,["F -4 3 c"],"F -4a 2 3","x,y,z"],[220,220,["I -4 3 d"],"I -4bd 2c 3","x,y,z"],[221,221,["P m -3 m","P 4/m -3 2/m"],"-P 4 2 3","x,y,z"],[222,222,["P n -3 n","P 4/n -3 2/n"],"P 4 2 3 -1n","x-1/4,y-1/4,z-1/4"],[222,0,["P n -3 n"],"-P 4a 2bc 3","x,y,z"],[223,223,["P m -3 n","P 42/m -3 2/n"],"-P 4n 2 3","x,y,z"],[224,224,["P n -3 m","P 42/n -3 2/m"],"P 4n 2 3 -1n","x+1/4,y+1/4,z+1/4"],[224,0,["P n -3 m"],"-P 4bc 2bc 3","x,y,z"],[225,225,["F m -3 m","F 4/m -3 2/m"],"-F 4 2 3","x,y,z"],[226,226,["F m -3 c","F 4/m -3 2/c"],"-F 4a 2 3","x,y,z"],[227,227,["F d -3 m","F 41/d -3 2/m"],"F 4d 2 3 -1d","x+1/8,y+1/8,z+1/8"],[227,0,["F d -3 m"],"-F 4vw 2vw 3","x,y,z"],[228,228,["F d -3 c","F 41/d -3 2/c"],"F 4d 2 3 -1ad","x-1/8,y-1/8,z-1/8"],[228,0,["F d -3 c"],"-F 4ud 2vw 3","x,y,z"],[229,229,["I m -3 m","I 4/m -3 2/m"],"-I 4 2 3","x,y,z"],[230,230,["I a -3 d","I 41/a -3 2/d"],"-I 4bd 2c 3","x,y,z"],[5,5005,["I 1 21 1"],"I 2yb","x+1/4,y+1/4,-x+z-1/4"],[5,3005,["C 1 21 1"],"C 2yb","x+1/4,y+1/4,z"],[8,1008,["B 1 1 m"],"B -2","-x,z,y"],[18,1018,["P 21 21 2 (a)"],"P 2ab 2a","x+1/4,y+1/4,z"],[20,1020,["C 2 2 21a)"],"C 2ac 2","x+1/4,y,z"],[21,1021,["C 2 2 2a"],"C 2ab 2b","x+1/4,y+1/4,z"],[22,1022,["F 2 2 2a"],"F 2 2c","x,y,z+1/4"],[23,1023,["I 2 2 2a"],"I 2ab 2bc","x-1/4,y+1/4,z-1/4"],[94,1094,["P 42 21 2a"],"P 4bc 2a","x-1/4,y-1/4,z-1/4"],[197,1197,["I 2 3a"],"I 2ab 2bc 3","x+1/4,y+1/4,z+1/4"]];var rn=mo.map(([e,t,n,i,a])=>({itaNumber:e,ccp4Number:t,names:n,hall:i,basisop:a})),zs=(function(){let e=new Map;for(let t of rn){let n=e.get(t.itaNumber);n?n.push(t):e.set(t.itaNumber,[t])}return e})(),As=(function(){let e=new Map;for(let t of rn)if(t.ccp4Number!==0)for(let n of t.names)e.set(n,t);for(let t of rn)if(t.ccp4Number===0)for(let n of t.names)e.has(n)||e.set(n,t);return e})(),xo=(function(){let e=new Map;for(let t of rn)t.ccp4Number!==0&&e.set(t.ccp4Number,t);return e})();function on(e){return typeof e=="number"?xo.get(e):As.get(e)}var kl=(function(){let e=Object.create(null);for(let t of rn)if(t.ccp4Number!==0)for(let n of t.names)e[n]=t.ccp4Number;return e})(),Gl=(function(){let e=Object.create(null);for(let[t,n]of xo)e[t]=n.names[0];return e})();function ho(e){let t=on(e);return t?t.ccp4Number!==0?t.ccp4Number:t.itaNumber:-1}var Pn=[[1,1],[2,2],[10,4],[47,8],[75,4],[83,8],[123,16],[143,3],[147,6],[162,12],[168,6],[175,12],[191,24],[195,12],[200,24],[221,48]],ws=(function(){let e=new Uint8Array(231);for(let t=0;t<Pn.length;t++){let[n,i]=Pn[t],a=t+1<Pn.length?Pn[t+1][0]:e.length;for(let s=n;s<a;s++)e[s]=i}return e})();function Ss(e){var t;return(t=ws[e])!==null&&t!==void 0?t:0}function yo(e){let t=e.hall.trim(),n=t[0]==="-"?t.slice(1).trim()[0]:t[0];return Ss(e.itaNumber)*rr(n).length}var po=new Map;function go(e){var t;let n=po.get(e);if(n)return n;let i;if(!or(e.hall))i=ir(e.hall);else{let s=((t=zs.get(e.itaNumber))!==null&&t!==void 0?t:[]).find(D=>D!==e&&!or(D.hall));if(!s)throw new Error(`operatorsForEntry: no resolvable Hall symbol among ITA ${e.itaNumber}'s settings`);let x=ir(s.hall),m=nn(s.basisop),h=nr(x,m),z=nn(e.basisop),_=ie.invert(ie(),z);if(!_)throw new Error(`operatorsForEntry: non-invertible basisop '${e.basisop}'`);i=nr(h,_)}return po.set(e,i),i}function qt(){return qt.empty()}(function(e){function t(s,x,m=1){let h=x[0],z=x[1],_=x[2],D=Math.cos(h),f=Math.cos(z),R=Math.cos(_),w=s[0]*s[1]*s[2]*Math.sqrt(1-D*D-f*f-R*R+2*D*f*R),P=s[0],F=s[1],B=s[2],X=f,Y=(D-f*R)/Math.sin(_),U=Math.sqrt(1-X*X-Y*Y),E=[P,0,0],C=[R*F,Math.sin(_)*F,0],G=[X*B,Y*B,U*B],J=ie.ofRows([[E[0],C[0],G[0],0],[0,C[1],G[1],0],[0,0,G[2],0],[0,0,0,1]]),ee=ie.invert(ie.zero(),J);return{size:s,anglesInRadians:x,volume:w,order:m,toFractional:ee,fromFractional:J}}e.create=t;function n(){return t(y(),y())}e.empty=n;function i(s,x,m){let h=y.magnitude(s),z=y.magnitude(x),_=y.magnitude(m),D=Math.acos(y.dot(x,m)/(z*_)),f=Math.acos(y.dot(s,m)/(h*_)),R=Math.acos(y.dot(s,x)/(h*z));return h<=0||z<=0||_<=0||D>=Math.PI||f>=Math.PI||R>=Math.PI?n():t(y.create(h,z,_),y.create(D,f,R))}e.fromBasis=i;function a(s,x="Unit Cell"){let{size:m,anglesInRadians:h}=s,z=m[0].toFixed(2),_=m[1].toFixed(2),D=m[2].toFixed(2),f=xn(h[0]).toFixed(2),R=xn(h[1]).toFixed(2),w=xn(h[2]).toFixed(2);return[x,`${z}\xD7${_}\xD7${D} \u212B`,`\u03B1=${f}\xB0 \u03B2=${R}\xB0 \u03B3=${w}\xB0`].join(" | ")}e.getLabel=a})(qt||(qt={}));var ar;(function(e){e.Zero=i("P 1",y.create(1,1,1),y.create(Math.PI/2,Math.PI/2,Math.PI/2));function t(s){return typeof s.name=="string"}e.is=t;function n(s){return s?s.name==="P 1"&&s.size[0]===1&&s.size[1]===1&&s.size[2]===1:!0}e.isZero=n;function i(s,x,m){let h=on(s);return h?{...qt.create(x,m,yo(h)),name:h.names[0]}:(console.warn(`Unknown spacegroup '${s}', returning a 'P 1' with cellsize [1, 1, 1]`),e.Zero)}e.create=i;function a(s){return qt.getLabel(s,`Unit Cell <b>${s.name}</b> #${ho(s.name)}`)}e.getLabel=a})(ar||(ar={}));var vo;(function(e){e.ZeroP1=t(ar.Zero);function t(F){let B=on(F.name);if(!B)throw new Error(`missing spacegroup entry for '${F.name}'`);let X=B.ccp4Number!==0?B.ccp4Number:B.itaNumber,Y=go(B);return{name:F.name,num:X,cell:F,basisop:B.basisop,operators:Y}}e.create=t;function n(F,B,X,Y){let U=on(F.name),E=U?U.ccp4Number!==0?U.ccp4Number:U.itaNumber:-1;return{name:B,num:E,cell:{...F,order:Y.length},basisop:X,operators:Y}}e.createWithSetting=n;let i=y(),a=ie();function s(F,B,X,Y,U,E){return y.set(i,X,Y,U),ie.fromTranslation(a,i),ie.mul(E,ie.mul(E,ie.mul(E,F.cell.fromFractional,a),F.operators[B]),F.cell.toFractional)}e.setOperatorMatrix=s;function x(F,B,X,Y,U){let E=s(F,B,X,Y,U,ie.zero());return Ot.create(Ot.getSymmetryOperatorName(B,X,Y,U),E,{hkl:y.create(X,Y,U),spgrOp:B})}e.getSymmetryOperator=x;let m=y(),h=y(),z=y(),_=y();function D(F,B,X,Y,U,E){let C=ie.zero();y.set(i,X,Y,U),y.floor(m,E),ie.copy(C,F.operators[B]),y.floor(h,y.transformMat4(h,E,C)),ie.getTranslation(_,C),y.sub(_,_,h),y.add(_,_,m),y.add(_,_,i),ie.setTranslation(C,_),ie.mul(C,F.cell.fromFractional,C),ie.mul(C,C,F.cell.toFractional),y.sub(z,h,m);let G=X-z[0],J=Y-z[1],ee=U-z[2];return Ot.create(Ot.getSymmetryOperatorName(B,G,J,ee),C,{hkl:y.create(G,J,ee),spgrOp:B})}e.getSymmetryOperatorRef=D;function f(F){return[P(R(F[0],F[4],F[8]),w(F[12])),P(R(F[1],F[5],F[9]),w(F[13])),P(R(F[2],F[6],F[10]),w(F[14]))].join(",")}e.getOperatorXyz=f;function R(F,B,X){let Y=[];if(F>0?Y.push("+X"):F<0&&Y.push("-X"),B>0?Y.push("+Y"):B<0&&Y.push("-Y"),X>0?Y.push("+Z"):X<0&&Y.push("-Z"),Y.length===1)return Y[0].charAt(0)==="+"?Y[0].substr(1):Y[0];if(Y.length===2){let U=Y[0].charAt(0),E=Y[1].charAt(0);if(U==="+")return`${Y[0].substr(1)}${Y[1]}`;if(E==="+")return`${Y[1].substr(1)}${Y[0]}`}throw new Error(`unknown rotation '${Y}', ${F} ${B} ${X}`)}function w(F){switch(F){case 1/2:return"1/2";case 1/4:return"1/4";case 3/4:return"3/4";case 1/3:return"1/3";case 2/3:return"2/3";case 1/6:return"1/6";case 5/6:return"5/6"}return""}function P(F,B){return B===""?F:F.length>2?`${F}+${B}`:F.charAt(0)==="-"?`${B}${F}`:`${B}+${F}`}})(vo||(vo={}));var xt;(function(e){function t(s,x,m){s.squaredDistances[s.count]=m,s.indices[s.count++]=x}e.add=t;function n(s){s.count=0}e.reset=n;function i(){return{count:0,indices:[],squaredDistances:[]}}e.create=i;function a(s,x){for(let m=0;m<x.count;++m)s.indices[m]=x.indices[m],s.squaredDistances[m]=x.squaredDistances[m];return s.count=x.count,s}e.copy=a})(xt||(xt={}));function cr(e){let t=ke.ofSortedArray(e),n=ke.max(t),i=new Int32Array(n);for(let a=0,s=e.length-1;a<s;a++)for(let x=e[a],m=e[a+1];x<m;x++)i[x]=a;return{offsets:t,index:i,count:e.length-1}}function _o(e,t){let n=q.start(t),i=new Int32Array(e.length+1);for(let a=0,s=e.length;a<s;a++)i[a]=e[a]-n;return i[e.length]=q.end(t)-n,cr(i)}function bo({count:e}){return e}function To({index:e},t){return e[t]}function Eo({offsets:e},t,n){let i=We.max(e),a=n>=i?-1:We.findPredecessorIndex(e,n-1);return We.findRange(t,We.getAt(e,a),We.getAt(e,a+1)-1)}var sr=class{move(){for(;this.hasNext;)if(this.updateValue()){this.value.index=this.segmentMin++,this.hasNext=this.segmentMax>=this.segmentMin&&q.size(this.setRange)>0;break}else this.updateSegmentRange();return this.value}updateValue(){let t=this.segments[this.segmentMin+1],n=We.findPredecessorIndexInInterval(this.set,t,this.setRange);return this.value.start=q.start(this.setRange),this.value.end=n,this.setRange=q.ofBounds(n,q.end(this.setRange)),n>this.value.start}updateSegmentRange(){let t=q.min(this.setRange),n=q.max(this.setRange);if(n<t){this.hasNext=!1;return}this.segmentMin=this.segmentMap[We.getAt(this.set,t)],this.segmentMax=this.segmentMap[We.getAt(this.set,n)],this.hasNext=this.segmentMax>=this.segmentMin}setSegment(t){this.setRange=q.ofBounds(t.start,t.end),this.updateSegmentRange()}constructor(t,n,i,a){this.segments=t,this.segmentMap=n,this.set=i,this.segmentMin=0,this.segmentMax=0,this.setRange=q.Empty,this.value={index:0,start:0,end:0},this.hasNext=!1,this.setRange=a,this.updateSegmentRange()}};function Po(e,t,n){let i=typeof n<"u"?q.ofBounds(n.start,n.end):q.ofBounds(0,We.size(t));return new sr(e.offsets,e.index,t,i)}var fr;(function(e){e.create=cr,e.ofOffsets=_o,e.count=bo,e.getSegment=To,e.projectValue=Eo,e.transientSegments=Po})(fr||(fr={}));var lr;(function(e){e.Empty=new Map;function t(x){return Ur(x.keys())}e.keyArray=t;function n(){return new Map}e.Mutable=n;function i(x){return x}e.asImmutable=i;function a(x){let m=n(),h=x.keys();for(;;){let{done:z,value:_}=h.next();if(z)break;m.set(_,x.get(_))}return m}e.copy=a;function s(x,m){let h=m.keys();for(;;){let{done:z,value:_}=h.next();if(z)break;x.set(_,m.get(_))}return x}e.addFrom=s})(lr||(lr={}));var ur=class{move(){return++this.index,this.lastValue=this.xs[this.index],this.hasNext=this.index<this.length-1,this.lastValue}constructor(t){this.xs=[],this.index=-1,this.length=0,this.hasNext=!1,this.length=t.length,this.hasNext=t.length>0,this.xs=t,this.index=-1,this.lastValue=t.length>0?t[0]:void 0}},Cn=class{move(){return++this.value,this.hasNext=this.value<this.max,this.value}constructor(t,n){this.max=n,this.value=0,this.hasNext=!1,this.value=t-1,this.hasNext=n>=t}},dr=class{move(){return this.hasNext=!1,this.value}constructor(t){this.value=t,this.hasNext=!0}},mr=class{move(){let t=this.f(this.base.move());return this.hasNext=this.base.hasNext,t}constructor(t,n){this.base=t,this.f=n,this.hasNext=!1,this.hasNext=t.hasNext}},pr=class{move(){let t=this.next;return this.hasNext=this.findNext(),t}findNext(){for(;this.base.hasNext;)if(this.next=this.base.move(),this.p(this.next))return!0;return!1}constructor(t,n){this.base=t,this.p=n,this.hasNext=this.findNext()}},xr;(function(e){e.Empty=new Cn(0,-1);function t(m){return new ur(m)}e.Array=t;function n(m){return new dr(m)}e.Value=n;function i(m,h){return new Cn(m,h)}e.Range=i;function a(m,h){return new mr(m,h)}e.map=a;function s(m,h){return new pr(m,h)}e.filter=s;function x(m,h,z){for(;m.hasNext;)if(h(m.move(),z))return z;return z}e.forEach=x})(xr||(xr={}));var yr=class{constructor(t,n){this.parent=null,this.child=null,this.degree=0,this.isMarked=!1,this.key=t,this.value=n,this.prev=this,this.next=this}},gr=class{constructor(t){if(this._index=-1,this._items=[],this._len=0,t){let n=t,i=0;do this._items[i++]=n,n=n.next;while(t!==n);this._len=i}}hasNext(){return this._index<this._len-1}next(){return this._items[++this._index]}reset(t){this._index=-1,this._len=0;let n=t,i=0;do this._items[i++]=n,n=n.next;while(t!==n);this._len=i}},hr=new gr,In=class{constructor(t){this._minNode=null,this._nodeCount=0,this._compare=t||this._defaultCompare}clear(){this._minNode=null,this._nodeCount=0}decreaseKey(t,n){if(!t)throw new Error("Cannot decrease key of non-existent node");if(this._compare({key:n},{key:t.key})>0)throw new Error("New key is larger than old key");t.key=n;let i=t.parent;i&&this._compare(t,i)<0&&(this._cut(t,i,this._minNode),this._cascadingCut(i,this._minNode)),this._compare(t,this._minNode)<0&&(this._minNode=t)}delete(t){let n=t.parent;n&&(this._cut(t,n,this._minNode),this._cascadingCut(n,this._minNode)),this._minNode=t,this.extractMinimum()}extractMinimum(){let t=this._minNode;if(t){if(t.child){let i=t.child;do i.parent=null,i=i.next;while(i!==t.child)}let n=null;t.next!==t&&(n=t.next),this._removeNodeFromList(t),this._nodeCount--,this._minNode=this._mergeLists(n,t.child),this._minNode&&(this._minNode=this._consolidate(this._minNode))}return t}findMinimum(){return this._minNode}insert(t,n){let i=new yr(t,n);return this._minNode=this._mergeLists(this._minNode,i),this._nodeCount++,i}isEmpty(){return this._minNode===null}size(){return this._minNode===null?0:this._getNodeListSize(this._minNode)}union(t){this._minNode=this._mergeLists(this._minNode,t._minNode),this._nodeCount+=t._nodeCount}_defaultCompare(t,n){return t.key>n.key?1:t.key<n.key?-1:0}_cut(t,n,i){t.parent=null,n.degree--,t.next===t?n.child=null:n.child=t.next,this._removeNodeFromList(t);let a=this._mergeLists(i,t);return t.isMarked=!1,a}_cascadingCut(t,n){let i=t.parent;return i&&(t.isMarked?(n=this._cut(t,i,n),n=this._cascadingCut(i,n)):t.isMarked=!0),n}_consolidate(t){let n=[];for(hr.reset(t);hr.hasNext();){let a=hr.next(),s=n[a.degree];for(;s;){if(this._compare(a,s)>0){let x=a;a=s,s=x}this._linkHeaps(s,a),n[a.degree]=null,a.degree++,s=n[a.degree]}n[a.degree]=a}let i=null;for(let a=0;a<n.length;a++){let s=n[a];s&&(s.next=s,s.prev=s,i=this._mergeLists(i,s))}return i}_removeNodeFromList(t){let n=t.prev,i=t.next;n.next=i,i.prev=n,t.next=t,t.prev=t}_linkHeaps(t,n){this._removeNodeFromList(t),n.child=this._mergeLists(t,n.child),t.parent=n,t.isMarked=!1}_mergeLists(t,n){if(!t)return n||null;if(!n)return t;let i=t.next;return t.next=n.next,t.next.prev=t,n.next=i,n.next.prev=n,this._compare(t,n)<0?t:n}_getNodeListSize(t){let n=0,i=t;do n++,i.child&&(n+=this._getNodeListSize(i.child)),i=i.next;while(i!==t);return n}};function zn(e){let t=new Map;return n=>{if(t.has(n))return t.get(n);let i=e(n);return t.set(n,i),i}}function Lt(){return Lt.create(y.create(0,0,0),y.create(1,0,0))}(function(e){function t(w,P){return{origin:w,direction:P}}e.create=t;function n(w,P){return y.copy(w.origin,P.origin),y.copy(w.direction,P.direction),w}e.copy=n;function i(w){return n(e(),w)}e.clone=i;function a(w,P,F){return y.copy(w.origin,P.origin),y.normalize(w.direction,y.sub(w.direction,F,P.origin)),w}e.targetTo=a;function s(w,P,F){return y.transformMat4(w.origin,P.origin,F),y.transformDirection(w.direction,P.direction,F),w}e.transform=s;let x=y();function m(w,P){let{center:F,radius:B}=P,{origin:X,direction:Y}=w,U=y.sub(x,X,F),E=y.dot(Y,Y),C=2*y.dot(U,Y),G=y.dot(U,U)-B*B,J=C*C-4*E*G;if(J<0)return-1;let ee=(-C-Math.sqrt(J))/(2*E);return ee<0?-1:ee}function h(w,P,F){let B=m(P,F);return B<0?!1:(y.scaleAndAdd(w,P.origin,P.direction,B),!0)}e.intersectSphere3D=h;function z(w,P){return m(w,P)>=0}e.isIntersectingSphere3D=z;function _(w,P){return y.distance(w.origin,P.center)<P.radius}e.isInsideSphere3D=_;function D(w,P){let{origin:F,direction:B}=w,[X,Y,U]=P.min,[E,C,G]=P.max,[J,ee,pe]=F,S=1/B[0],N=1/B[1],l=1/B[2],u,o,d,v,M,V;return S>=0?(u=(X-J)*S,o=(E-J)*S):(u=(E-J)*S,o=(X-J)*S),N>=0?(d=(Y-ee)*N,v=(C-ee)*N):(d=(C-ee)*N,v=(Y-ee)*N),u>v||d>o||(d>u&&(u=d),v<o&&(o=v),l>=0?(M=(U-pe)*l,V=(G-pe)*l):(M=(G-pe)*l,V=(U-pe)*l),u>V||M>o)?-1:(M>u&&(u=M),V<o&&(o=V),u>=0?u:-1)}function f(w,P,F){let B=D(P,F);return B<0?!1:(y.scaleAndAdd(w,P.origin,P.direction,B),!0)}e.intersectBox3D=f;function R(w,P){return D(w,P)>=0}e.isIntersectingBox3D=R})(Lt||(Lt={}));function zu(e,t,n){return new _r(e,t,n)}var _r=class{find(t,n,i,a,s){this.ctx.x=t,this.ctx.y=n,this.ctx.z=i,this.ctx.radius=a,this.ctx.isCheck=!1;let x=s??this.result;return Io(this.ctx,x),x}nearest(t,n,i,a=1,s,x){this.ctx.x=t,this.ctx.y=n,this.ctx.z=i,this.ctx.k=a,this.ctx.stopIf=s;let m=x??this.result;return Vs(this.ctx,m),m}check(t,n,i,a){return this.ctx.x=t,this.ctx.y=n,this.ctx.z=i,this.ctx.radius=a,this.ctx.isCheck=!0,Io(this.ctx,this.result)}approxNearest(t,n,i,a,s){this.ctx.x=t,this.ctx.y=n,this.ctx.z=i,this.ctx.radius=a,this.ctx.isCheck=!1;let x=s??this.result;return Os(this.ctx,x),x}constructor(t,n,i){let a=Ms(t,n,i);this.ctx=Fs(a),this.boundary={box:a.boundingBox,sphere:a.boundingSphere},this.buckets={offset:a.bucketOffset,count:a.bucketCounts,array:a.bucketArray},this.result=xt.create()}};function Ds(e){let{expandedBox:t,size:[n,i,a],data:{x:s,y:x,z:m,radius:h,indices:z},elementCount:_,delta:D}=e,f=n*i*a,{min:[R,w,P]}=t,F,B=0;q.is(z)?B=q.start(z):F=z;let X=1/D[0],Y=1/D[1],U=1/D[2],E=0,C=0,G=new Uint32Array(f),J=new Int32Array(_),ee=new Uint32Array(Math.min(f,_));for(let u=0;u<_;u++){let o=F?F[u]:B+u,d=Math.floor((s[o]-R)*X),v=Math.floor((x[o]-w)*Y),M=Math.floor((m[o]-P)*U),V=(d*i+v)*a+M;(G[V]+=1)===1&&(ee[C]=V,C+=1),J[u]=V,h&&h[o]>E&&(E=h[o])}let pe=new Int32Array(C);if(C<=f>>>2){let u=Yr(ee.subarray(0,C),f-1);for(let o=0;o<C;o++){let d=u[o];pe[o]=G[d],G[d]=o+1}}else for(let u=0,o=0;u<f;u++){let d=G[u];d>0&&(G[u]=o+1,pe[o]=d,o+=1)}let S=new Uint32Array(C);for(let u=1;u<C;++u)S[u]+=S[u-1]+pe[u-1];let N=new Int32Array(C),l=new Int32Array(_);for(let u=0;u<_;u++){let o=G[J[u]]-1;l[S[o]+N[o]]=u,N[o]+=1}return{size:e.size,bucketArray:l,bucketCounts:pe,bucketOffset:S,grid:G,delta:D,min:e.expandedBox.min,data:e.data,maxRadius:E,expandedBox:e.expandedBox,boundingBox:e.boundingBox,boundingSphere:e.boundingSphere}}var Co=2**24;function Ms(e,t,n){let i=lt.expand(lt(),t.box,y.create(.5,.5,.5)),{indices:a}=e,s=lt.size(y(),i),x,m,h=We.size(a),z=typeof n=="number"?n:32,_=Array.isArray(n)&&n;if(_&&!y.isZero(_))m=[Math.ceil(s[0]/_[0]),Math.ceil(s[1]/_[1]),Math.ceil(s[2]/_[2])],x=_;else if(h>0){let w=Math.ceil(h/z),P=Math.pow(w/(s[0]*s[1]*s[2]),1/3);m=[Math.ceil(s[0]*P),Math.ceil(s[1]*P),Math.ceil(s[2]*P)],x=[s[0]/m[0],s[1]/m[1],s[2]/m[2]]}else x=s,m=[1,1,1];let D=m[0]*m[1]*m[2];if(D>Co){let w=Math.cbrt(D/Co);m=[Math.ceil(m[0]/w),Math.ceil(m[1]/w),Math.ceil(m[2]/w)],x=[s[0]/m[0],s[1]/m[1],s[2]/m[2]]}let f={x:e.x,y:e.y,z:e.z,indices:a,radius:e.radius},R={size:m,data:f,expandedBox:i,boundingBox:t.box,boundingSphere:t.sphere,elementCount:h,delta:x};return Ds(R)}function Fs(e){return{grid:e,x:.1,y:.1,z:.1,k:1,stopIf:void 0,radius:.1,isCheck:!1}}function Io(e,t){let{min:n,size:[i,a,s],bucketOffset:x,bucketCounts:m,bucketArray:h,grid:z,data:{x:_,y:D,z:f,indices:R,radius:w},delta:P,maxRadius:F}=e.grid,{radius:B,isCheck:X,x:Y,y:U,z:E}=e,C=B+F,G=C*C;xt.reset(t);let J=Math.max(0,Math.floor((Y-C-n[0])/P[0])),ee=Math.max(0,Math.floor((U-C-n[1])/P[1])),pe=Math.max(0,Math.floor((E-C-n[2])/P[2])),S=Math.min(i-1,Math.floor((Y+C-n[0])/P[0])),N=Math.min(a-1,Math.floor((U+C-n[1])/P[1])),l=Math.min(s-1,Math.floor((E+C-n[2])/P[2]));if(J>S||ee>N||pe>l)return!1;for(let u=J;u<=S;u++)for(let o=ee;o<=N;o++)for(let d=pe;d<=l;d++){let v=z[(u*a+o)*s+d];if(v===0)continue;let M=v-1,V=x[M],H=m[M],ne=V+H;for(let ge=V;ge<ne;ge++){let Re=We.getAt(R,h[ge]),Ee=_[Re]-Y,Pe=D[Re]-U,De=f[Re]-E,Be=Ee*Ee+Pe*Pe+De*De;if(Be<=G){if(F>0&&Math.sqrt(Be)-w[Re]>B)continue;if(X)return!0;xt.add(t,h[ge],Be)}}}return t.count>0}function Bs(e){let t=[],n=e*2+1;for(let i=0;i<n;++i)for(let a=0;a<n;++a)for(let s=0;s<n;++s)t.push(y.create(i-e,a-e,s-e));return t.sort((i,a)=>y.squaredMagnitude(i)-y.squaredMagnitude(a)),t.flat()}var Ns=zn(Bs);function Os(e,t){let{min:n,size:[i,a,s],bucketOffset:x,bucketCounts:m,bucketArray:h,grid:z,data:{x:_,y:D,z:f,indices:R},delta:w}=e.grid,{radius:P,x:F,y:B,z:X}=e,Y=P*P;xt.reset(t);let U=Math.max(0,Math.floor((F-P-n[0])/w[0])),E=Math.max(0,Math.floor((B-P-n[1])/w[1])),C=Math.max(0,Math.floor((X-P-n[2])/w[2])),G=Math.min(i-1,Math.floor((F+P-n[0])/w[0])),J=Math.min(a-1,Math.floor((B+P-n[1])/w[1])),ee=Math.min(s-1,Math.floor((X+P-n[2])/w[2]));if(U>G||E>J||C>ee)return!1;let pe=Math.floor((F-n[0])/w[0]),S=Math.floor((B-n[1])/w[1]),N=Math.floor((X-n[2])/w[2]),l=Ns(Math.max(G-U,J-E,ee-C)+1);for(let u=0,o=l.length;u<o;u+=3){let d=pe+l[u],v=S+l[u+1],M=N+l[u+2];if(d<U||d>G||v<E||v>J||M<C||M>ee)continue;let V=z[(d*a+v)*s+M];if(V===0)continue;let H=V-1,ne=x[H],ge=m[H],Re=ne+ge,Ee=Number.MAX_VALUE;for(let Pe=ne;Pe<Re;Pe++){let De=We.getAt(R,h[Pe]),Be=_[De]-F,Ae=D[De]-B,Se=f[De]-X,g=Be*Be+Ae*Ae+Se*Se;g<=Y&&g<Ee&&(xt.add(t,h[Pe],g),Ee=g)}if(Ee!==Number.MAX_VALUE)return!0}return t.count>0}var Et=Lt(),an=new Set,vr=new Set,Ls=[.1],ks=[.1],Gs=[.1],jt=new In;function Vs(e,t){let{min:n,expandedBox:i,boundingSphere:{center:a},size:[s,x,m],bucketOffset:h,bucketCounts:z,bucketArray:_,grid:D,data:{x:f,y:R,z:w,indices:P,radius:F},delta:B,maxRadius:X}=e.grid,{x:Y,y:U,z:E,k:C,stopIf:G}=e,J=We.size(P);if(xt.reset(t),J===0||C<=0)return!1;let ee,pe,S,N=!1,l=1,u=!0,o=0,d=Ls,v=ks,M=0,V=!0,H,ne=!1,ge=Gs,Re=X*X;d.length=0,ge.length=0,an.clear(),jt.clear(),y.set(Et.origin,Y,U,E),lt.containsVec3(i,Et.origin)?(ee=Math.floor((Y-n[0])/B[0]),pe=Math.floor((U-n[1])/B[1]),S=Math.floor((E-n[2])/B[2])):(Lt.targetTo(Et,Et,a),Lt.intersectBox3D(Et.origin,Et,i),ee=Math.max(0,Math.min(s-1,Math.floor((Et.origin[0]-n[0])/B[0]))),pe=Math.max(0,Math.min(x-1,Math.floor((Et.origin[1]-n[1])/B[1]))),S=Math.max(0,Math.min(m-1,Math.floor((Et.origin[2]-n[2])/B[2]))));let Ee=X!==0?Math.max(1,Math.min(s-1,Math.ceil(X/B[0]))):1,Pe=X!==0?Math.max(1,Math.min(x-1,Math.ceil(X/B[1]))):1,De=X!==0?Math.max(1,Math.min(m-1,Math.ceil(X/B[2]))):1;for(d.push(ee,pe,S,(ee*x+pe)*m+S);t.count<J;){let Be=l*4;for(let Ae=0;Ae<Be;Ae+=4)if(H=d[Ae+3],!an.has(H)){an.add(H),ne=an.size>=D.length;let Se=D[H];if(Se!==0){let g=M,I=Se-1,j=h[I],Ce=z[I],b=j+Ce;for(let O=j;O<b;O++){let Z=_[O],K=We.getAt(P,Z),ce=f[K]-Y,xe=R[K]-U,de=w[K]-E,ye=ce*ce+xe*xe+de*de;if(X!==0){let _e=F[K];ye-=_e*_e}V&&ye>M&&(M=ye),jt.insert(ye,Z)}g<M&&(V=!1)}}v.length=0,o=0,vr.clear();for(let Ae=0;Ae<Be;Ae+=4){ee=d[Ae],pe=d[Ae+1],S=d[Ae+2];for(let Se=-Ee;Se<=Ee;Se++){let g=ee+Se;if(!(g<0||g>=s))for(let I=-Pe;I<=Pe;I++){let j=pe+I;if(!(j<0||j>=x))for(let Ce=-De;Ce<=De;Ce++){let b=S+Ce;if(!(b<0||b>=m)&&(H=(g*x+j)*m+b,!vr.has(H)&&(vr.add(H),!an.has(H)))){if(!u){let O=n[0]+g*B[0]-Y,Z=n[1]+j*B[1]-U,K=n[2]+b*B[2]-E;if(O*O+Z*Z+K*K-Re>M){ge.push(g,j,b,H);continue}}v.push(g,j,b,H),o++}}}}}if(u=!1,o===0){if(C===1){let Ae=jt.findMinimum();if(Ae){let{key:Se,value:g}=Ae;return xt.add(t,g,Se),!0}}else for(;!jt.isEmpty()&&(ne||jt.findMinimum().key<=M)&&t.count<C;){let Ae=jt.extractMinimum(),Se=Ae.key,g=Ae.value;xt.add(t,g,Se),G&&!N&&(N=G(g,Se))}if(t.count>=C||N||t.count>=J)return t.count>0;if(u=!0,V=!0,ge.length>0){for(let Ae=0,Se=ge.length;Ae<Se;Ae++)d.push(ge[Ae]);ge.length=0,l=d.length}}else{let Ae=d;d=v,v=Ae,l=o}}return t.count>0}var Us=y.add,qs=y.squaredDistance,js=y.distance;var Xt=class{reset(){y.set(this.center,0,0,0),this.radiusSq=0,this.count=0}includeStep(t){Us(this.center,this.center,t),this.count++}finishedIncludeStep(){this.count!==0&&y.scale(this.center,this.center,1/this.count)}radiusStep(t){let n=qs(t,this.center);n>this.radiusSq&&(this.radiusSq=n)}radiusSphereStep(t,n){let i=js(t,this.center)+n,a=i*i;a>this.radiusSq&&(this.radiusSq=a)}getSphere(t){return t||(t=nt()),y.copy(t.center,this.center),t.radius=Math.sqrt(this.radiusSq),t}getCount(){return this.count}constructor(){this.count=0,this.center=y(),this.radiusSq=0}};(function(e){let t=new e,n=y(),i=y();function a({x:m,y:h,z},_){t.reset();let D=m.length;for(let f=0;f<D;f++)y.set(n,m[f],h[f],z[f]),t.includeStep(n);t.finishedIncludeStep();for(let f=0;f<D;f++)y.set(n,m[f],h[f],z[f]),t.radiusStep(n);return y.copy(_.center,t.center),_.radius=Math.sqrt(t.radiusSq),_}e.fromArrays=a;function s(m,h,z){t.reset();for(let _=0;_<m;_++)h(_,n),t.includeStep(n);t.finishedIncludeStep();for(let _=0;_<m;_++)h(_,n),t.radiusStep(n);return y.copy(z.center,t.center),z.radius=Math.sqrt(t.radiusSq),z}e.fromProvider=s;function x(m,h,z){t.reset();for(let _=0;_<m;_++)h(_,n,i),t.includeStep(n),t.includeStep(i);t.finishedIncludeStep();for(let _=0;_<m;_++)h(_,n,i),t.radiusStep(n),t.radiusStep(i);return y.copy(z.center,t.center),z.radius=Math.sqrt(t.radiusSq),z}e.fromPairProvider=x})(Xt||(Xt={}));var br=y.dot,An=y.copy,Xs=y.scaleAndSub,Hs=y.scaleAndAdd,sn=class{computeExtrema(t,n){let i=br(this.dir[t],n);i<this.minDist[t]&&(this.minDist[t]=i,An(this.extrema[t*2],n)),i>this.maxDist[t]&&(this.maxDist[t]=i,An(this.extrema[t*2+1],n))}computeSphereExtrema(t,n,i){let a=this.dir[t],s=br(a,n);s-i<this.minDist[t]&&(this.minDist[t]=s-i,Xs(this.extrema[t*2],n,a,i)),s+i>this.maxDist[t]&&(this.maxDist[t]=s+i,Hs(this.extrema[t*2+1],n,a,i))}includeSphere(t){if(nt.hasExtrema(t)&&t.extrema.length>1)for(let n of t.extrema)this.includePosition(n);else this.includePositionRadius(t.center,t.radius)}includePosition(t){for(let n=0;n<this.dirLength;++n)this.computeExtrema(n,t)}includePositionRadius(t,n){for(let i=0;i<this.dirLength;++i)this.computeSphereExtrema(i,t,n)}finishedIncludeStep(){this.dirLength<49&&this.refineExtrema();for(let t=0;t<this.extrema.length;t++)this.centroidHelper.includeStep(this.extrema[t]);this.centroidHelper.finishedIncludeStep()}refineExtrema(){let t=zo("98"),n=[],i=[],a=[];for(let s=0,x=t.length;s<x;++s){n[s]=1/0,i[s]=-1/0,a[s*2]=y(),a[s*2+1]=y();let m=t[s];for(let h=0,z=this.extrema.length;h<z;++h){let _=this.extrema[h],D=br(m,_);D<n[s]&&(n[s]=D,An(a[s*2],_)),D>i[s]&&(i[s]=D,An(a[s*2+1],_))}}this.extrema=a}radiusSphere(t){if(nt.hasExtrema(t)&&t.extrema.length>1)for(let n of t.extrema)this.radiusPosition(n);else this.radiusPositionRadius(t.center,t.radius)}radiusPosition(t){this.centroidHelper.radiusStep(t)}radiusPositionRadius(t,n){this.centroidHelper.radiusSphereStep(t,n)}getSphere(t){return nt.setExtrema(this.centroidHelper.getSphere(t),this.extrema.slice())}getBox(t){return lt.fromVec3Array(t||lt(),this.extrema)}reset(){this.extrema.length=this.dirLength*2;for(let t=0;t<this.dirLength;++t)this.minDist[t]=1/0,this.maxDist[t]=-1/0,this.extrema[t*2]=y(),this.extrema[t*2+1]=y();this.centroidHelper.reset()}constructor(t){this.minDist=[],this.maxDist=[],this.extrema=[],this.centroidHelper=new Xt,this.dir=zo(t),this.dirLength=this.dir.length,this.reset()}},zo=zn(e=>{let t;switch(e){case"6":t=[...wn];break;case"14":t=[...wn,...Tr];break;case"26":t=[...wn,...Tr,...Ao];break;case"98":t=[...wn,...Tr,...Ao,...Ws,...$s,...Ys];break}return t.map(n=>{let i=y.create(n[0],n[1],n[2]);return y.normalize(i,i)})}),wn=[[1,0,0],[0,1,0],[0,0,1]],Tr=[[1,1,1],[-1,1,1],[-1,-1,1],[1,-1,1]],Ao=[[1,1,0],[1,-1,0],[1,0,1],[1,0,-1],[0,1,1],[0,1,-1]],Ws=[[0,1,2],[0,2,1],[1,0,2],[2,0,1],[1,2,0],[2,1,0],[0,1,-2],[0,2,-1],[1,0,-2],[2,0,-1],[1,-2,0],[2,-1,0]],$s=[[1,1,2],[2,1,1],[1,2,1],[1,-1,2],[1,1,-2],[1,-1,-2],[2,-1,1],[2,1,-1],[2,-1,-1],[1,-2,1],[1,2,-1],[1,-2,-1]],Ys=[[2,2,1],[1,2,2],[2,1,2],[2,-2,1],[2,2,-1],[2,-2,-1],[1,-2,2],[1,2,-2],[1,-2,-2],[2,-1,2],[2,1,-2],[2,-1,-2]];var Zs=Object.prototype.hasOwnProperty;function Er(e){if(e===null||typeof e!="object")return e;if(e instanceof Array){let t=[];for(let n=0,i=e.length;n<i;n++)t[n]=Er(e[n]);return t}if(typeof e=="object"&&!("prototype"in e)){let t={};for(let n in e)Zs.call(e,n)&&(t[n]=Er(e[n]));return t}throw new Error(`Can't clone, type "${typeof e}" unsupported`)}function Qu(e){let t=-1/0;for(let n=0,i=e.length;n<i;++n)e[n]>t&&(t=e[n]);return t}function Ks(e){let t=1/0,n=-1/0;for(let i=0,a=e.length;i<a;++i)e[i]<t&&(t=e[i]),e[i]>n&&(n=e[i]);return[t,n]}function ed(e,t){for(let n=0,i=t?Math.min(t,e.length):e.length;n<i;++n)e[n]=n;return e}function td(e,t){return e.indexOf(t)>=0?!1:(e.push(t),!0)}var Pr=y.fromArray,Sn=y.transformMat4Offset;function Js(e,t){e=Math.max(e,2);let n=Math.sqrt(e),i=Math.ceil(n);i=i+(t-i%t)%t;let a=i>0?Math.ceil(e/i):0;return{width:i,height:a,length:i*a*t}}function wo(e,t,n,i){let{length:a,width:s,height:x}=Js(e,t);return i=i&&i.length>=a?i:new n(a),{array:i,width:s,height:x}}var ut=y(),Qs=new sn("14"),ec=new sn("98");function So(e){return e>1e5?Qs:ec}function sd(e,t,n){let i=n*3,a=So(t);a.reset();for(let x=0,m=t*3;x<m;x+=i)Pr(ut,e,x),a.includePosition(ut);a.finishedIncludeStep();for(let x=0,m=t*3;x<m;x+=i)Pr(ut,e,x),a.radiusPosition(ut);let s=a.getSphere();if(t<=14){let x=[];for(let m=0,h=t*3;m<h;m+=i)x.push(Pr(y(),e,m));nt.setExtrema(s,x)}return s}var Cr=ie();function cd(e,t,n,i){if(n===1){ie.fromArray(Cr,t,i);let h=nt.clone(e);return ie.isIdentity(Cr)?h:nt.transform(h,h,Cr)}let a=So(n);a.reset();let{center:s,radius:x,extrema:m}=e;if(m&&n<=14){for(let h=0,z=n;h<z;++h)for(let _ of m)Sn(ut,_,t,0,0,h*16+i),a.includePosition(ut);a.finishedIncludeStep();for(let h=0,z=n;h<z;++h)for(let _ of m)Sn(ut,_,t,0,0,h*16+i),a.radiusPosition(ut)}else{for(let h=0,z=n;h<z;++h)Sn(ut,s,t,0,0,h*16+i),a.includePositionRadius(ut,x);a.finishedIncludeStep();for(let h=0,z=n;h<z;++h)Sn(ut,s,t,0,0,h*16+i),a.radiusPositionRadius(ut,x)}return a.getSphere()}var Ir;(function(e){function t(a){return a}e.create=t;function n(a,s){return(a&s)!==0}e.has=n;function i(a,s){return!!s&&(a&s)===s}e.hasAll=i})(Ir||(Ir={}));var zr;(function(e){function t(E=512){return{current:[],offset:0,capacity:E,chunks:[]}}e.create=t;function n(E){return E.chunks.length?(E.offset>0&&(E.chunks[E.chunks.length]=E.current.length===E.offset?E.current.join(""):E.current.slice(0,E.offset).join("")),E.chunks.join("")):E.current.length===E.offset?E.current.join(""):E.current.splice(0,E.offset).join("")}e.getString=n;function i(E){let C=0;for(let G of E.chunks)C+=G.length;for(let G=0;G<E.offset;G++)C+=E.current[G].length;return C}e.getSize=i;function a(E){return E.offset>0&&(E.current.length===E.offset?E.chunks[E.chunks.length]=E.current.join(""):E.chunks[E.chunks.length]=E.current.slice(0,E.offset).join(""),E.offset=0),E.chunks}e.getChunks=a;let s;(function(E){E[E.Count=512]="Count"})(s||(s={}));let x=[];(function(){let E="";for(let C=0;C<s.Count;C++)x[C]=E,E=E+" "})();function m(E){D(E,`
`)}e.newline=m;function h(E,C){C>0&&D(E,x[C])}e.whitespace=h;function z(E){D(E," ")}e.whitespace1=z;function _(E,C){C&&(E.offset===E.capacity&&(E.chunks[E.chunks.length]=E.current.join(""),E.offset=0),E.current[E.offset++]=C)}e.write=_;function D(E,C){E.offset===E.capacity&&(E.chunks[E.chunks.length]=E.current.join(""),E.offset=0),E.current[E.offset++]=C}e.writeSafe=D;function f(E,C,G){if(!C){h(E,G);return}let J=G-C.length;h(E,J),D(E,C)}e.writePadLeft=f;function R(E,C,G){if(!C){h(E,G);return}let J=G-C.length;D(E,C),h(E,J)}e.writePadRight=R;function w(E,C){D(E,""+C)}e.writeInteger=w;function P(E,C){D(E,""+C+" ")}e.writeIntegerAndSpace=P;function F(E,C,G){let J=""+C,ee=G-J.length;h(E,ee),D(E,J)}e.writeIntegerPadLeft=F;function B(E,C,G){let J=""+C,ee=G-J.length;D(E,J),h(E,ee)}e.writeIntegerPadRight=B;function X(E,C,G){D(E,""+Math.round(G*C)/G)}e.writeFloat=X;function Y(E,C,G,J){let ee=""+Math.round(G*C)/G,pe=J-ee.length;h(E,pe),D(E,ee)}e.writeFloatPadLeft=Y;function U(E,C,G,J){let ee=""+Math.round(G*C)/G,pe=J-ee.length;D(E,ee),h(E,pe)}e.writeFloatPadRight=U})(zr||(zr={}));var ct=(function(){if(typeof window<"u"&&window.performance){let e=window.performance;return()=>e.now()}else return typeof process<"u"&&process.hrtime!=="undefined"&&typeof process.hrtime=="function"?()=>{let e=process.hrtime();return e[0]*1e3+e[1]/1e6}:Date.now?()=>Date.now():()=>+new Date})();var Ar;(function(e){let t=typeof btoa<"u"?btoa:x=>Buffer.from(x).toString("base64"),n=[];function i(){let x=+new Date+ct();for(let m=0;m<16;m++)n[m]=String.fromCharCode((x+Math.random()*255)%255|0),x=Math.floor(x/255);return t(n.join("")).replace(/\+/g,"-").replace(/\//g,"_").substr(0,22)}e.create22=i;function a(){let x=+new Date+ct();return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(h){let z=(x+Math.random()*16)%16|0;return x=Math.floor(x/16),(h==="x"?z:z&3|8).toString(16)})}e.createv4=a;function s(x){return typeof x=="string"}e.is=s})(Ar||(Ar={}));function tc(e,t){return e-t}function nc(e){return Array.prototype.sort.call(e,tc),e}var wr;(function(e){class t{has(w){return!1}forEach(w,P){return P}constructor(){this.size=0}}class n{has(w){return w===this.idx}forEach(w,P){return w(this.idx,P),P}constructor(w){this.idx=w,this.size=1}}class i{has(w){return w<this.length&&!!this.mask[w]}_forEach(w,P){for(let F=0;F<this.length;F++)this.mask[F]&&w(F,P)}forEach(w,P){return this._forEach(w,P),P}constructor(w,P){this.mask=w,this.size=P,this.length=w.length}}class a{has(w){return!0}_forEach(w,P){for(let F=0;F<this.size;F++)w(F,P)}forEach(w,P){return this._forEach(w,P),P}constructor(w){this.size=w}}class s{has(w){return this.set.has(w)}_forEach(w,P){for(let F of this.flatten())w(F,P)}flatten(){if(this._flat)return this._flat;let w=new Int32Array(this.size),P=0;return this.set.forEach(F=>w[P++]=F),nc(w),this._flat=w,this._flat}forEach(w,P){return this._forEach(w,P),P}constructor(w){this.set=w,this._flat=void 0,this.size=w.size}}function x(R){return new a(R)}e.always=x,e.never=new t;function m(R){return new s(R)}e.ofSet=m;function h(R){return new n(R)}e.singleton=h;function z(R){let w=R.length;if(w===0)return new t;if(w===1)return new n(R[0]);let P=0;for(let X of R)X>P&&(P=X);if(w===P)return new a(w);if(w/P<1/12){let X=new Set;for(let Y of R)X.add(Y);return new s(X)}let B=new Int8Array(P+1);for(let X of R)B[X]=1;return new i(B,R.length)}e.ofUniqueIndices=z;function _(R,w){return new i(R,w)}e.ofMask=_;function D(R,w){for(let P of w)if(R.has(P))return!0;return!1}e.hasAny=D;function f(R,w){let P=0,F=0;if(w.forEach(B=>{R.has(B)||(P++,B>F&&(F=B))}),P/F<1/12){let B=new Set;return w.forEach(X=>{R.has(X)||B.add(X)}),m(B)}else{let B=new Uint8Array(F+1);return w.forEach(X=>{R.has(X)||(B[X]=1)}),_(B,P)}}e.complement=f})(wr||(wr={}));var rc=Object.prototype.hasOwnProperty;function _d(e,t){if(e===t)return!0;if(!e||!t)return!1;let n=Object.keys(e);if(Object.keys(t).length!==n.length)return!1;for(let i of n)if(!rc.call(e,i)||e[i]!==t[i])return!1;return!0}function bd(e,t){return e!==void 0?e:t}var Pd=(function(){try{return!0}catch{return!1}})(),Ht=(function(){try{return!1}catch{return!1}})(),Sr=!1;var Ad=Je();function ic(){let e=(function(){let P=typeof window<"u"&&window,F=typeof self<"u"&&typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&self;return P||typeof global<"u"&&global||F})(),t={},n=typeof document<"u"?document:void 0,i=1,a;function s(P,...F){if(typeof P!="function")throw new TypeError("setImmediate callback must be a function");let B={callback:P,args:F};return t[i]=B,a(i),i++}function x(P){delete t[P]}function m(P){let F=P.callback,B=P.args;switch(B.length){case 0:F();break;case 1:F(B[0]);break;case 2:F(B[0],B[1]);break;case 3:F(B[0],B[1],B[2]);break;default:F.apply(void 0,B);break}}function h(P){let F=t[P];x(P),m(F)}function z(){a=function(P){process.nextTick(function(){h(P)})}}function _(){if(e&&e.postMessage&&!e.importScripts){let P=!0,F=e.onmessage;return e.onmessage=function(){P=!1},e.postMessage("","*"),e.onmessage=F,P}}function D(){let P="setImmediate$"+Math.random()+"$",F=function(B){B.source===e&&typeof B.data=="string"&&B.data.indexOf(P)===0&&h(+B.data.slice(P.length))};window.addEventListener?window.addEventListener("message",F,!1):window.attachEvent("onmessage",F),a=function(B){window.postMessage(P+B,"*")}}function f(){let P=new MessageChannel;P.port1.onmessage=function(F){let B=F.data;h(B)},a=function(F){P.port2.postMessage(F)}}function R(){let P=n.documentElement;a=function(F){let B=n.createElement("script");B.onreadystatechange=function(){h(F),B.onreadystatechange=null,P.removeChild(B),B=null},P.appendChild(B)}}function w(){a=function(P){setTimeout(h,0,P)}}return typeof process<"u"&&{}.toString.call(process)==="[object process]"?z():_()?D():typeof MessageChannel<"u"?f():n&&"onreadystatechange"in n.createElement("script")?R():w(),{setImmediate:s,clearImmediate:x}}var Rr=(function(){return typeof setImmediate<"u"?typeof window<"u"?{setImmediate:(e,...t)=>window.setImmediate(e,...t),clearImmediate:e=>window.clearImmediate(e)}:{setImmediate,clearImmediate}:ic()})();function oc(e){Rr.setImmediate(e)}var Rn={setImmediate:Rr.setImmediate,clearImmediate:Rr.clearImmediate,immediatePromise(){return new Promise(oc)},delay(e,t=void 0){return new Promise(n=>setTimeout(n,e,t))}};var ac=typeof performance<"u"&&!!performance.mark&&performance.measure,Dr=ac&&Sr,Wt;(function(e){function t(x){return`startTask${x.id}`}function n(x){return`endTask${x.id}`}function i(x){Dr&&performance.mark(t(x))}e.markStart=i;function a(x){Dr&&performance.mark(n(x))}e.markEnd=a;function s(x){Dr&&performance.measure(`\u2733\uFE0F ${x.name}`,t(x),n(x))}e.measure=s})(Wt||(Wt={}));function Ro(e,t,n=250){let i=sc(e,t,n),a=new Mr(i,i.root);return Fr(e,a)}function Do(e,t){return Fr(t,e)}function Mo(e,t,n){return e.runChild(t,n)}function Fo(e){return{taskId:e.id,taskName:e.name,message:"",startedTime:0,canAbort:!0,isIndeterminate:!0,current:0,max:0}}function sc(e,t,n){let i={abortRequested:!1,treeAborted:!1,reason:""};return{updateRateMs:n,lastNotified:ct(),observer:t,abortToken:i,taskId:e.id,root:{progress:Fo(e),children:[]},tryAbort:cc(i)}}function cc(e){return t=>{e.abortRequested=!0,e.reason=t||e.reason}}function Bo(e){return{progress:{...e.progress},children:e.children.map(Bo)}}function No(e){return e.progress.canAbort&&e.children.every(No)}function fc(e){return{root:Bo(e.root),canAbort:No(e.root),requestAbort:e.tryAbort}}async function Fr(e,t){Wt.markStart(e),t.node.progress.startedTime=ct();try{let n=await e.f(t);return Wt.markEnd(e),Wt.measure(e),t.info.abortToken.abortRequested&&Oo(t.info),n}catch(n){throw At.isAbort(n)&&(t.isAborted=!0,t.node.children.length>0&&await new Promise(i=>{t.onChildrenFinished=i}),e.onAbort&&e.onAbort()),n}}function Oo(e){throw e.abortToken.treeAborted||(e.abortToken.treeAborted=!0,Lo(e.root),ko(e,ct())),At.Aborted(e.abortToken.reason)}function Lo(e){let t=e.progress;t.isIndeterminate=!0,t.canAbort=!1,t.message="Aborting...";for(let n of e.children)Lo(n)}function ko(e,t){e.lastNotified=t;let n=fc(e);e.observer(n)}var Mr=class e{checkAborted(){this.info.abortToken.abortRequested&&(this.isAborted=!0,Oo(this.info))}get shouldUpdate(){return this.checkAborted(),ct()-this.lastUpdatedTime>this.info.updateRateMs}updateProgress(t){if(this.checkAborted(),!t)return;let n=this.node.progress;typeof t=="string"?(n.message=t,n.isIndeterminate=!0):(typeof t.canAbort<"u"&&(n.canAbort=t.canAbort),typeof t.message<"u"&&(n.message=t.message),typeof t.current<"u"&&(n.current=t.current),typeof t.max<"u"&&(n.max=t.max),n.isIndeterminate=typeof n.current>"u"||typeof n.max>"u",typeof t.isIndeterminate<"u"&&(n.isIndeterminate=t.isIndeterminate))}update(t,n){if(this.lastUpdatedTime=ct(),this.updateProgress(t),!n)return ko(this.info,this.lastUpdatedTime),this.checkAborted(),Rn.immediatePromise()}async runChild(t,n){this.updateProgress(n);let i={progress:Fo(t),children:[]},a=this.node.children;a.push(i);let s=new e(this.info,i);try{return await Fr(t,s)}catch(x){if(At.isAbort(x)&&this.isAborted)return;throw x}finally{let x=a.indexOf(i);if(x>=0){for(let m=x,h=a.length-1;m<h;m++)a[m]=a[m+1];a.pop()}a.length===0&&this.onChildrenFinished&&this.onChildrenFinished()}}constructor(t,n){this.isSynchronous=!1,this.isExecuting=!0,this.lastUpdatedTime=0,this.onChildrenFinished=void 0,this.node=n,this.info=t}};var Br=class{constructor(){this.shouldUpdate=!1,this.isSynchronous=!0}update(t,n){}},$t=new Br;var At;(function(e){class t{run(f,R=250){return f?Ro(this,f,R):this.f($t)}runAsChild(f,R){return f.isSynchronous?this.f($t):Mo(f,this,R)}runInContext(f){return f.isSynchronous?this.f($t):Do(f,this)}constructor(f,R,w){this.name=f,this.f=R,this.onAbort=w,this.id=_()}}function n(D){let f=D;return!!D&&typeof f.id=="number"&&typeof f.name=="string"&&!!f.run}e.is=n;function i(D){return!!D&&!!D.isAborted}e.isAbort=i;function a(D){return{isAborted:!0,reason:D,toString(){return`Aborted${D?": "+D:""}`}}}e.Aborted=a;function s(D,f,R){return new t(D,f,R)}e.create=s;function x(D,f){return s(D,async R=>f)}e.constant=x;function m(){return s("",async D=>{})}e.empty=m;function h(D,f){return s(D,async R=>{throw new Error(f)})}e.fail=h;function z(D,f){return n(D)?f?D.runInContext(f):D.run():D}e.resolveInContext=z;let _=Je(0,1073741823)})(At||(At={}));var Nr;(function(e){e.Synchronous=$t})(Nr||(Nr={}));var Or;(function(e){function t(i,a=""){let s=i.progress;if(!i.children.length)return s.isIndeterminate?`${a}${s.taskName}: ${s.message}`:`${a}${s.taskName}: [${s.current}/${s.max}] ${s.message}`;let x=a+"  |_ ",m=i.children.map(h=>t(h,x));return s.isIndeterminate?`${a}${s.taskName}: ${s.message}
${m.join(`
`)}`:`${a}${s.taskName}: [${s.current}/${s.max}] ${s.message}
${m.join(`
`)}`}function n(i){return t(i.root)}e.format=n})(Or||(Or={}));var Go=`
float preFogAlpha = gl_FragColor.a;
if (uFog) {
    float viewZ = depthToViewZ(uIsOrtho, fragmentDepth, uNear, uFar);
    float fogFactor = smoothstep(uFogNear, uFogFar, abs(viewZ));
    float fogAlpha = (1.0 - fogFactor) * gl_FragColor.a;
    if (!uTransparentBackground) {
        if (gl_FragColor.a < 1.0) {
            // transparent objects are blended with background color
            gl_FragColor.a = fogAlpha;
        } else {
            // mix opaque objects with background color
            gl_FragColor.rgb = mix(gl_FragColor.rgb, uFogColor, fogFactor);
        }
    } else {
        #if defined(dRenderVariant_colorDpoit) && !defined(dGeometryType_directVolume)
            if (gl_FragColor.a < 1.0) {
                // transparent objects are blended with background color
                gl_FragColor.a = fogAlpha;
            } else {
                // opaque objects need to be pre-multiplied alpha
                gl_FragColor.rgb *= fogAlpha;
                gl_FragColor.a = fogAlpha;
            }
        #else
            // pre-multiplied alpha expected for transparent background
            gl_FragColor.rgb *= fogAlpha;
            gl_FragColor.a = fogAlpha;
        #endif
    }
} else if (uTransparentBackground) {
    #if !defined(dRenderVariant_colorDpoit) && !defined(dGeometryType_directVolume)
        // pre-multiplied alpha expected for transparent background
        gl_FragColor.rgb *= gl_FragColor.a;
    #endif
}
`;var Vo=`
if (interior) {
    material.rgb = mix(material.rgb, uInteriorColor.rgb, uInteriorColor.a);

    float isf = clamp(uInteriorSubstance.a, 0.0, 0.99); // clamp to avoid artifacts
    metalness = mix(metalness, uInteriorSubstance.r, isf);
    roughness = mix(roughness, uInteriorSubstance.g, isf);
    bumpiness = mix(bumpiness, uInteriorSubstance.b, isf);

    #ifdef dTransparentBackfaces_opaque
        material.a = 1.0;
    #endif
}
`;var Uo=`
#if defined(dIgnoreLight)
    #ifdef bumpEnabled
        if (uBumpFrequency > 0.0 && uBumpAmplitude > 0.0 && bumpiness > 0.0) {
            material.rgb += fbm(vModelPosition * uBumpFrequency) * uBumpAmplitude * bumpiness;
            material.rgb -= 0.5 * uBumpAmplitude * bumpiness;
        }
    #endif

    #if defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
        material.rgb += material.rgb * emissive;
    #endif

    gl_FragColor = material;
#else
    #ifdef bumpEnabled
        if (uBumpFrequency > 0.0 && uBumpAmplitude > 0.0 && bumpiness > 0.0) {
            normal = perturbNormal(vModelPosition, vViewPosition, normal, uBumpFrequency, (uBumpAmplitude * bumpiness) / uBumpFrequency);
        }
    #endif

    vec4 color = material;

    #if defined(dCelShaded)
        // clamp to avoid artifacts
        metalness = clamp(metalness, 0.0, 0.99);
        roughness = clamp(roughness, 0.05, 1.0);
    #endif

    GeometricContext geometry;
    geometry.position = -vViewPosition;
    geometry.normal = normal;
    geometry.viewDir = normalize(vViewPosition);

    PhysicalMaterial physicalMaterial;
    physicalMaterial.diffuseColor = color.rgb * (1.0 - metalness);
    #ifdef enabledFragDepth
        physicalMaterial.roughness = min(max(roughness, 0.0525), 1.0);
    #else
        vec3 dxy = max(abs(dFdx(normal)), abs(dFdy(normal)));
        float geometryRoughness = max(max(dxy.x, dxy.y), dxy.z);
        physicalMaterial.roughness = min(max(roughness, 0.0525) + geometryRoughness, 1.0);
    #endif
    physicalMaterial.specularColor = mix(vec3(0.04), color.rgb, metalness);
    physicalMaterial.specularF90 = 1.0;

    IncidentLight directLight;

    vec3 outgoingLight = vec3(0.0);

    #if defined(dCelShaded)
        float celDiffuse;
        float celSpecular;
        float celIntensity;

        #pragma unroll_loop_start
        for (int i = 0; i < dLightCount; ++i) {
            directLight.direction = uLightDirection[i];
            directLight.color = uLightColor[i] * PI; // * PI for punctual light

            celDiffuse = RECIPROCAL_PI * max(dot(geometry.normal, directLight.direction), 0.0) * (1.0 - metalness);
            celSpecular = luminance(saturate(dot(geometry.normal, directLight.direction)) * BRDF_GGX(directLight.direction, geometry.viewDir, geometry.normal, physicalMaterial.specularColor, physicalMaterial.specularF90, roughness));

            celIntensity = celDiffuse + celSpecular;
            celIntensity = ceil(celIntensity * uCelSteps) / uCelSteps;

            outgoingLight += color.rgb * directLight.color * celIntensity;
        }
        #pragma unroll_loop_end

        outgoingLight += physicalMaterial.diffuseColor * uAmbientColor;
    #else
        ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));

        #pragma unroll_loop_start
        for (int i = 0; i < dLightCount; ++i) {
            directLight.direction = uLightDirection[i];
            directLight.color = uLightColor[i] * PI; // * PI for punctual light
            RE_Direct_Physical(directLight, geometry, physicalMaterial, reflectedLight);
        }
        #pragma unroll_loop_end

        vec3 irradiance = uAmbientColor * PI; // * PI for punctual light
        RE_IndirectDiffuse_Physical(irradiance, geometry, physicalMaterial, reflectedLight);

        // indirect specular only metals
        vec3 radiance = uAmbientColor * metalness;
        vec3 iblIrradiance = uAmbientColor * metalness;
        vec3 clearcoatRadiance = vec3(0.0);
        RE_IndirectSpecular_Physical(radiance, iblIrradiance, clearcoatRadiance, geometry, physicalMaterial, reflectedLight);

        outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular;
    #endif
    outgoingLight = clamp(outgoingLight, 0.01, 0.99); // prevents black artifacts on specular highlight with transparent background

    #if defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
        outgoingLight += color.rgb * emissive;
    #endif

    gl_FragColor = vec4(outgoingLight, color.a);
#endif

gl_FragColor.rgb *= uExposure;
`;var qo=`

#if defined(dColorMarker)
    if (marker > 0.0) {
        if ((uMarkerPriority == 1 && marker != 2.0) || (uMarkerPriority != 1 && marker == 1.0)) {
            gl_FragColor.rgb = mix(gl_FragColor.rgb, uHighlightColor, uHighlightStrength);
            gl_FragColor.a = max(gl_FragColor.a, uHighlightStrength * 0.002); // for direct-volume rendering
        } else {
            gl_FragColor.rgb = mix(gl_FragColor.rgb, uSelectColor, uSelectStrength);
            gl_FragColor.a = max(gl_FragColor.a, uSelectStrength * 0.002); // for direct-volume rendering
        }
    } else if (uMarkerAverage > 0.0) {
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uDimColor, uDimStrength);
        gl_FragColor.a = max(gl_FragColor.a, uDimStrength * 0.002); // for direct-volume rendering
    }
#endif
`;var jo=`
float markingOpacity = clamp(material.a, 0.0, 1.0);
if (uMarkingType == 1) {
    if (marker > 0.0 || markingOpacity == 0.0)
        discard;
    material = packDepthWithAlphaToRGBA(fragmentDepth, markingOpacity);
} else {
    if (marker == 0.0)
        discard;
    float depthTest = 1.0;
    if (uMarkingDepthTest) {
        float markingDepth = unpackRGBAToDepthWithAlpha(texture2D(tDepth, gl_FragCoord.xy / uDrawingBufferSize)).x;
        depthTest = fragmentDepth >= markingDepth ? 1.0 : 0.0;
    }
    bool isHighlight = (uMarkerPriority == 1 && marker != 2.0) || (uMarkerPriority != 1 && marker == 1.0);
    float viewZ = depthToViewZ(uIsOrtho, fragmentDepth, uNear, uFar);
    float fogFactor = smoothstep(uFogNear, uFogFar, abs(viewZ));
    if (fogFactor == 1.0)
        discard;
    material = packMarkingMask(depthTest, isHighlight, 1.0 - fogFactor, markingOpacity);
}
`;var Xo=`
#if dClipObjectCount != 0 && defined(dClipping)
    #if defined(dClippingType_instance)
        vClipping = readFromTexture(tClipping, aInstance, uClippingTexDim).a;
    #elif defined(dMarkerType_groupInstance)
        vClipping = readFromTexture(tClipping, groupInstanceIndex(aInstance, group), uClippingTexDim).a;
    #endif
#endif
`;var Ho=`
#if defined(dRenderVariant_color) || defined(dRenderVariant_tracing) || defined(dRenderVariant_emissive)
    #if defined(dColorType_attribute)
        vColor.rgb = aColor;
    #elif defined(dColorType_instance)
        vColor.rgb = readFromTexture(tColor, aInstance, uColorTexDim).rgb;
    #elif defined(dColorType_group)
        #if defined(dDualColor)
            vec4 color2;
            if (aColorMode == 2.0) {
                vColor.rgb = readFromTexture(tColor, groupIndex(group), uColorTexDim).rgb;
            } else {
                vColor.rgb = readFromTexture(tColor, groupIndex(group) * 2.0, uColorTexDim).rgb;
                color2.rgb = readFromTexture(tColor, groupIndex(group) * 2.0 + 1.0, uColorTexDim).rgb;
            }
        #else
            vColor.rgb = readFromTexture(tColor, groupIndex(group), uColorTexDim).rgb;
        #endif
    #elif defined(dColorType_groupInstance)
        #if defined(dDualColor)
            vec4 color2;
            if (aColorMode == 2.0) {
                vColor.rgb = readFromTexture(tColor, groupInstanceIndex(aInstance, group), uColorTexDim).rgb;
            } else {
                vColor.rgb = readFromTexture(tColor, groupInstanceIndex(aInstance, group) * 2.0, uColorTexDim).rgb;
                color2.rgb = readFromTexture(tColor, groupInstanceIndex(aInstance, group) * 2.0 + 1.0, uColorTexDim).rgb;
            }
        #else
            vColor.rgb = readFromTexture(tColor, groupInstanceIndex(aInstance, group), uColorTexDim).rgb;
        #endif
    #elif defined(dColorType_vertex)
        vColor.rgb = readFromTexture(tColor, vertexId, uColorTexDim).rgb;
    #elif defined(dColorType_vertexInstance)
        vColor.rgb = readFromTexture(tColor, int(aInstance) * uVertexCount + vertexId, uColorTexDim).rgb;
    #elif defined(dColorType_volume)
        vec3 cgridPos = (uColorGridTransform.w * (position - uColorGridTransform.xyz)) / uColorGridDim;
        vColor.rgb = texture3dFrom2dLinear(tColorGrid, cgridPos, uColorGridDim, uColorTexDim).rgb;
    #elif defined(dColorType_volumeInstance)
        vec3 cgridPos = (uColorGridTransform.w * (vModelPosition / uModelScale - uColorGridTransform.xyz)) / uColorGridDim;
        vColor.rgb = texture3dFrom2dLinear(tColorGrid, cgridPos, uColorGridDim, uColorTexDim).rgb;
    #endif

    #ifdef dUsePalette
        vPaletteV = ((vColor.r * 256.0 * 256.0 * 255.0 + vColor.g * 256.0 * 255.0 + vColor.b * 255.0) - 1.0) / PALETTE_SCALE;
    #endif

    #ifdef dOverpaint
        #if defined(dOverpaintType_instance)
            vOverpaint = readFromTexture(tOverpaint, aInstance, uOverpaintTexDim);
        #elif defined(dOverpaintType_groupInstance)
            vOverpaint = readFromTexture(tOverpaint, groupInstanceIndex(aInstance, group), uOverpaintTexDim);
        #elif defined(dOverpaintType_vertexInstance)
            vOverpaint = readFromTexture(tOverpaint, int(aInstance) * uVertexCount + vertexId, uOverpaintTexDim);
        #elif defined(dOverpaintType_volumeInstance)
            vec3 ogridPos = (uOverpaintGridTransform.w * (vModelPosition / uModelScale - uOverpaintGridTransform.xyz)) / uOverpaintGridDim;
            vOverpaint = texture3dFrom2dLinear(tOverpaintGrid, ogridPos, uOverpaintGridDim, uOverpaintTexDim);
        #endif

        // pre-mix to avoid darkening due to empty overpaint
        #ifdef dColorType_uniform
            vOverpaint.rgb = mix(uColor.rgb, vOverpaint.rgb, vOverpaint.a);
        #else
            vOverpaint.rgb = mix(vColor.rgb, vOverpaint.rgb, vOverpaint.a);
        #endif
        vOverpaint *= uOverpaintStrength;
    #endif

    #ifdef dEmissive
        #if defined(dEmissiveType_instance)
            vEmissive = readFromTexture(tEmissive, aInstance, uEmissiveTexDim).a;
        #elif defined(dEmissiveType_groupInstance)
            vEmissive = readFromTexture(tEmissive, groupInstanceIndex(aInstance, group), uEmissiveTexDim).a;
        #elif defined(dEmissiveType_vertexInstance)
            vEmissive = readFromTexture(tEmissive, int(aInstance) * uVertexCount + vertexId, uEmissiveTexDim).a;
        #elif defined(dEmissiveType_volumeInstance)
            vec3 egridPos = (uEmissiveGridTransform.w * (vModelPosition / uModelScale - uEmissiveGridTransform.xyz)) / uEmissiveGridDim;
            vEmissive = texture3dFrom2dLinear(tEmissiveGrid, egridPos, uEmissiveGridDim, uEmissiveTexDim).a;
        #endif
        vEmissive *= uEmissiveStrength;
    #endif

    #ifdef dSubstance
        #if defined(dSubstanceType_instance)
            vSubstance = readFromTexture(tSubstance, aInstance, uSubstanceTexDim);
        #elif defined(dSubstanceType_groupInstance)
            vSubstance = readFromTexture(tSubstance, groupInstanceIndex(aInstance, group), uSubstanceTexDim);
        #elif defined(dSubstanceType_vertexInstance)
            vSubstance = readFromTexture(tSubstance, int(aInstance) * uVertexCount + vertexId, uSubstanceTexDim);
        #elif defined(dSubstanceType_volumeInstance)
            vec3 sgridPos = (uSubstanceGridTransform.w * (vModelPosition / uModelScale - uSubstanceGridTransform.xyz)) / uSubstanceGridDim;
            vSubstance = texture3dFrom2dLinear(tSubstanceGrid, sgridPos, uSubstanceGridDim, uSubstanceTexDim);
        #endif

        // pre-mix to avoid artifacts due to empty substance
        vSubstance.rgb = mix(vec3(uMetalness, uRoughness, uBumpiness), vSubstance.rgb, vSubstance.a);
        vSubstance *= uSubstanceStrength;
    #endif
#elif defined(dRenderVariant_emissive)
    #ifdef dEmissive
        #if defined(dEmissiveType_instance)
            vEmissive = readFromTexture(tEmissive, aInstance, uEmissiveTexDim).a;
        #elif defined(dEmissiveType_groupInstance)
            vEmissive = readFromTexture(tEmissive, groupInstanceIndex(aInstance, group), uEmissiveTexDim).a;
        #elif defined(dEmissiveType_vertexInstance)
            vEmissive = readFromTexture(tEmissive, int(aInstance) * uVertexCount + vertexId, uEmissiveTexDim).a;
        #elif defined(dEmissiveType_volumeInstance)
            vec3 egridPos = (uEmissiveGridTransform.w * (vModelPosition / uModelScale - uEmissiveGridTransform.xyz)) / uEmissiveGridDim;
            vEmissive = texture3dFrom2dLinear(tEmissiveGrid, egridPos, uEmissiveGridDim, uEmissiveTexDim).a;
        #endif
        vEmissive *= uEmissiveStrength;
    #endif
#elif defined(dRenderVariant_pick)
    #ifdef requiredDrawBuffers
        vObject = vec4(packIntToRGB(float(uObjectId)), 1.0);
        vInstance = vec4(packIntToRGB(aInstance), 1.0);
        vGroup = vec4(packIntToRGB(group), 1.0);
    #else
        if (uPickType == 1) {
            vColor = vec4(packIntToRGB(float(uObjectId)), 1.0);
        } else if (uPickType == 2) {
            vColor = vec4(packIntToRGB(aInstance), 1.0);
        } else {
            vColor = vec4(packIntToRGB(group), 1.0);
        }
    #endif
#endif

#ifdef dTransparency
    #if defined(dTransparencyType_instance)
        vTransparency = readFromTexture(tTransparency, aInstance, uTransparencyTexDim).a;
    #elif defined(dTransparencyType_groupInstance)
        vTransparency = readFromTexture(tTransparency, groupInstanceIndex(aInstance, group), uTransparencyTexDim).a;
    #elif defined(dTransparencyType_vertexInstance)
        vTransparency = readFromTexture(tTransparency, int(aInstance) * uVertexCount + vertexId, uTransparencyTexDim).a;
    #elif defined(dTransparencyType_volumeInstance)
        vec3 tgridPos = (uTransparencyGridTransform.w * (vModelPosition / uModelScale - uTransparencyGridTransform.xyz)) / uTransparencyGridDim;
        vTransparency = texture3dFrom2dLinear(tTransparencyGrid, tgridPos, uTransparencyGridDim, uTransparencyTexDim).a;
    #endif
    vTransparency *= uTransparencyStrength;
#endif
`;var Wo=`
#ifdef dGeometryType_textureMesh
    float group = unpackRGBToInt(readFromTexture(tGroup, vertexId, uGeoTexDim).rgb);
#else
    float group = aGroup;
#endif
`;var $o=`
#if defined(dNeedsMarker)
    #if defined(dMarkerType_instance)
        vMarker = readFromTexture(tMarker, aInstance, uMarkerTexDim).a;
    #elif defined(dMarkerType_groupInstance)
        vMarker = readFromTexture(tMarker, groupInstanceIndex(aInstance, group), uMarkerTexDim).a;
    #endif
#endif
`;var Yo=`
#if defined(dNeedsMarker)
    float marker = uMarker;
    if (uMarker == -1.0) {
        marker = floor(vMarker * 255.0 + 0.5); // rounding required to work on some cards on win
    }
#endif

// optional per-fragment opacity multiplier; defaults to 1.0
#ifndef dHasMaterialOpacity
    float materialOpacity = 1.0;
#endif

#if defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
    #if defined(dUsePalette)
        vec4 material = vec4(texture2D(tPalette, vec2(vPaletteV, 0.5)).rgb, uAlpha);
    #elif defined(dColorType_uniform)
        vec4 material = vec4(uColor, uAlpha);
    #elif defined(dColorType_varying)
        vec4 material = vec4(vColor.rgb, uAlpha);
    #endif

    // mix material with overpaint
    #if defined(dOverpaint)
        material.rgb = mix(material.rgb, vOverpaint.rgb, vOverpaint.a);
    #endif

    float emissive = uEmissive;
    #ifdef dEmissive
        emissive += vEmissive;
    #endif

    float metalness = uMetalness;
    float roughness = uRoughness;
    float bumpiness = uBumpiness;
    #ifdef dSubstance
        float sf = clamp(vSubstance.a, 0.0, 0.99); // clamp to avoid artifacts
        metalness = mix(metalness, vSubstance.r, sf);
        roughness = mix(roughness, vSubstance.g, sf);
        bumpiness = mix(bumpiness, vSubstance.b, sf);
    #endif

    #if defined(dXrayShaded)
        material.a = calcXrayShadedAlpha(material.a, normal);
    #endif
#elif defined(dRenderVariant_depth)
    if (fragmentDepth > getDepth(gl_FragCoord.xy / uDrawingBufferSize)) {
        discard;
    }
    vec4 material;
    if (uRenderMask == MaskOpaque) {
        #if defined(dXrayShaded)
            discard;
        #endif
        #if defined(dTransparency)
            float dta = 1.0 - vTransparency;
            #if __VERSION__ == 100 || defined(dVaryingGroup)
                if (vTransparency < 0.1) dta = 1.0; // hard cutoff to avoid artifacts
            #endif

            if (uAlpha * materialOpacity * dta < 1.0) {
                discard;
            }
        #else
            if (uAlpha * materialOpacity < 1.0) {
                discard;
            }
        #endif
        material = packDepthToRGBA(fragmentDepth);
    } else if (uRenderMask == MaskTransparent) {
        float alpha = uAlpha * materialOpacity;
        #if defined(dTransparency)
            float dta = 1.0 - vTransparency;
            alpha *= dta;
        #endif

        #ifdef dXrayShaded
            alpha = calcXrayShadedAlpha(alpha, normal);
        #else
            if (alpha == 1.0) {
                discard;
            }
        #endif
        material = packDepthWithAlphaToRGBA(fragmentDepth, alpha);
    } else {
        material = packDepthToRGBA(fragmentDepth);
    }
#elif defined(dRenderVariant_marking)
    vec4 material = vec4(0.0, 0.0, 0.0, uAlpha * materialOpacity);
    #if defined(dXrayShaded)
        material.a = calcXrayShadedAlpha(material.a, normal);
    #endif
#elif defined(dRenderVariant_emissive)
    float emissive = uEmissive;
    #ifdef dEmissive
        emissive += vEmissive;
    #endif
    float emissiveAlpha = uAlpha;
    #if defined(dXrayShaded)
        emissiveAlpha = calcXrayShadedAlpha(emissiveAlpha, normal);
    #endif
    // fade emissive bloom with fog so the glow dims into the background like the geometry
    if (uFog) {
        float viewZ = depthToViewZ(uIsOrtho, fragmentDepth, uNear, uFar);
        emissiveAlpha *= 1.0 - smoothstep(uFogNear, uFogFar, abs(viewZ));
    }
    // dim emitters behind a transparent blocker by its coverage (tDepth packs front depth+alpha)
    vec2 emissiveBlocker = unpackRGBAToDepthWithAlpha(texture2D(tDepth, gl_FragCoord.xy / uDrawingBufferSize));
    if (fragmentDepth > emissiveBlocker.x + 0.0001) {
        emissiveAlpha *= 1.0 - emissiveBlocker.y;
    }
    // glow with the object's own color so emissive isn't double-counted via the lit buffer
    #if defined(dUsePalette)
        vec3 emissiveColor = texture2D(tPalette, vec2(vPaletteV, 0.5)).rgb;
    #elif defined(dColorType_uniform)
        vec3 emissiveColor = uColor;
    #elif defined(dColorType_varying)
        vec3 emissiveColor = vColor.rgb;
    #else
        vec3 emissiveColor = vec3(1.0);
    #endif
    #ifdef dOverpaint
        emissiveColor = mix(emissiveColor, vOverpaint.rgb, vOverpaint.a);
    #endif
    float e = emissive * emissiveAlpha;
    vec4 material = vec4(emissiveColor * e, e);
#endif

// apply per-group transparency
#if defined(dTransparency) && (defined(dRenderVariant_pick) || defined(dRenderVariant_color) || defined(dRenderVariant_emissive) || defined(dRenderVariant_tracing) || defined(dRenderVariant_marking))
    float ta = 1.0 - vTransparency;
    if (vTransparency < 0.09) ta = 1.0; // hard cutoff looks better

    #if defined(dRenderVariant_pick)
        if (ta * uAlpha < uPickingAlphaThreshold)
            discard; // ignore so the element below can be picked
    #elif defined(dRenderVariant_emissive)
        material *= ta;
    #elif defined(dRenderVariant_color) || defined(dRenderVariant_tracing) || defined(dRenderVariant_marking)
        material.a *= ta;
    #endif
#endif
`;var Zo=`
#ifdef dGeometryType_image
    mat4 transform = aTransform;
#else
    mat4 transform = applyTumble(aTransform, aInstance, float(uObjectId));
#endif
mat4 model = uModel * transform;
mat4 modelView = uView * model;
#ifdef dGeometryType_textureMesh
    vec3 position = readFromTexture(tPosition, vertexId, uGeoTexDim).xyz;
#else
    vec3 position = aPosition;
#endif
#ifndef dGeometryType_image
    position = applyWiggle(position, group, aInstance);
#endif
vec4 position4 = vec4(position, 1.0);
// for accessing tColorGrid in vert shader and for clipping in frag shader
vModelPosition = (model * position4).xyz;
vec4 mvPosition = modelView * position4;
vViewPosition = mvPosition.xyz;
gl_Position = uProjection * mvPosition;
`;var Ko=`
#if defined(dSizeType_uniform)
    float size = uSize;
#elif defined(dSizeType_attribute)
    float size = aSize;
#elif defined(dSizeType_instance)
    float size = unpackRGBToInt(readFromTexture(tSize, aInstance, uSizeTexDim).rgb);
#elif defined(dSizeType_group)
    float size = unpackRGBToInt(readFromTexture(tSize, groupIndex(group), uSizeTexDim).rgb);
#elif defined(dSizeType_groupInstance)
    float size = unpackRGBToInt(readFromTexture(tSize, groupInstanceIndex(aInstance, group), uSizeTexDim).rgb);
#elif defined(dSizeType_vertex)
    float size = unpackRGBToInt(readFromTexture(tSize, vertexId, uSizeTexDim).rgb);
#elif defined(dSizeType_vertexInstance)
    float size = unpackRGBToInt(readFromTexture(tSize, int(aInstance) * uVertexCount + vertexId, uSizeTexDim).rgb);
#endif

#if defined(dSizeType_instance) || defined(dSizeType_group) || defined(dSizeType_groupInstance) || defined(dSizeType_vertex) || defined(dSizeType_vertexInstance)
    size /= 100.0; // NOTE factor also set in TypeScript
#endif

size *= uSizeFactor;
`;var Jo=`
float viewZ = depthToViewZ(uIsOrtho, fragmentDepth, uNear, uFar);
float fogFactor = smoothstep(uFogNear, uFogFar, abs(viewZ));
float fogAlpha = (1.0 - fogFactor) * uAlpha;
float alpha = uAlpha;
#ifdef dXrayShaded
    // add bias to make picking xray shaded elements easier
    alpha = calcXrayShadedAlpha(alpha, normal) + (0.3 * uPickingAlphaThreshold);
#endif
// if not opaque enough ignore so the element below can be picked
if (alpha < uPickingAlphaThreshold || fogAlpha < 0.1) {
    #ifdef dTransparentBackfaces_opaque
        if (!interior) discard;
    #else
        discard;
    #endif
}
`;var Qo=`
#if defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
    #if defined(dTransparentBackfaces_off)
        if (interior && material.a < 1.0) discard;
    #elif defined(dTransparentBackfaces_opaque)
        if (interior) material.a = 1.0;
    #endif

    #if !defined(dXrayShaded)
        if ((uRenderMask == MaskOpaque && material.a < 1.0) ||
            (uRenderMask == MaskTransparent && material.a == 1.0)
        ) {
            discard;
        }
    #endif
#endif

#if defined(dRenderVariant_marking)
    #if defined(dTransparentBackfaces_off)
        if (interior && material.a < 1.0) material.a = 0.0;
    #elif defined(dTransparentBackfaces_opaque)
        if (interior) material.a = 1.0;
    #endif
#endif

#if defined(dRenderVariant_depth)
    #if defined(dTransparentBackfaces_off)
        // interior fragments are the surface of interest in the back-depth pass
        if (interior && !uDepthBack && uRenderMask != MaskOpaque) discard;
    #endif
#endif
`;var ea=`
#if defined(dClipVariant_instance) && dClipObjectCount != 0
    vec3 mCenter = (uModel * aTransform * vec4(InvariantBoundingSphere.xyz, 1.0)).xyz;
    if (clipTest(mCenter / uModelScale)) {
        // move out of [ -w, +w ] to 'discard' in vert shader
        gl_Position.z = 2.0 * gl_Position.w;
    }
#endif
`;var ta=`
#if defined(dClipVariant_pixel) && dClipObjectCount != 0
    if (clipTest(vModelPosition / uModelScale))
        discard;
#endif
`;var na=`
uniform float uMetalness;
uniform float uRoughness;
uniform float uBumpiness;
#ifdef bumpEnabled
    uniform float uBumpFrequency;
    uniform float uBumpAmplitude;
#endif
uniform float uEmissive;

// Density value to estimate object thickness
uniform float uDensity;

#if defined(dRenderVariant_color) || defined(dRenderVariant_tracing) || defined(dRenderVariant_emissive)
    #if defined(dColorType_uniform)
        uniform vec3 uColor;
    #elif defined(dColorType_varying)
        varying vec4 vColor;
    #endif

    #ifdef dUsePalette
        uniform sampler2D tPalette;
        varying float vPaletteV;
    #endif

    #ifdef dOverpaint
        varying vec4 vOverpaint;
    #endif

    #ifdef dEmissive
        varying float vEmissive;
    #endif

    #ifdef dSubstance
        varying vec4 vSubstance;
    #endif
#elif defined(dRenderVariant_emissive)
    #ifdef dEmissive
        varying float vEmissive;
    #endif
#elif defined(dRenderVariant_pick)
    #if __VERSION__ == 100 || !defined(dVaryingGroup)
        #ifdef requiredDrawBuffers
            varying vec4 vObject;
            varying vec4 vInstance;
            varying vec4 vGroup;
        #else
            varying vec4 vColor;
        #endif
    #else
        #ifdef requiredDrawBuffers
            flat in vec4 vObject;
            flat in vec4 vInstance;
            flat in vec4 vGroup;
        #else
            flat in vec4 vColor;
        #endif
    #endif
#endif

#ifdef dTransparency
    varying float vTransparency;
#endif
`;var ra=`
uniform float uMetalness;
uniform float uRoughness;
uniform float uBumpiness;

#if defined(dRenderVariant_color) || defined(dRenderVariant_tracing) || defined(dRenderVariant_emissive)
    #if defined(dColorType_uniform)
        uniform vec3 uColor;
    #elif defined(dColorType_attribute)
        varying vec4 vColor;
        attribute vec3 aColor;
    #elif defined(dColorType_texture)
        varying vec4 vColor;
        uniform vec2 uColorTexDim;
        uniform sampler2D tColor;
    #elif defined(dColorType_grid)
        varying vec4 vColor;
        uniform vec2 uColorTexDim;
        uniform vec3 uColorGridDim;
        uniform vec4 uColorGridTransform;
        uniform sampler2D tColorGrid;
    #elif defined(dColorType_direct)
        varying vec4 vColor;
    #endif

    #ifdef dUsePalette
        varying float vPaletteV;
    #endif

    #ifdef dOverpaint
        #if defined(dOverpaintType_instance) || defined(dOverpaintType_groupInstance) || defined(dOverpaintType_vertexInstance)
            varying vec4 vOverpaint;
            uniform vec2 uOverpaintTexDim;
            uniform sampler2D tOverpaint;
        #elif defined(dOverpaintType_volumeInstance)
            varying vec4 vOverpaint;
            uniform vec2 uOverpaintTexDim;
            uniform vec3 uOverpaintGridDim;
            uniform vec4 uOverpaintGridTransform;
            uniform sampler2D tOverpaintGrid;
        #endif
        uniform float uOverpaintStrength;
    #endif

    #ifdef dEmissive
        #if defined(dEmissiveType_instance) || defined(dEmissiveType_groupInstance) || defined(dEmissiveType_vertexInstance)
            varying float vEmissive;
            uniform vec2 uEmissiveTexDim;
            uniform sampler2D tEmissive;
        #elif defined(dEmissiveType_volumeInstance)
            varying float vEmissive;
            uniform vec2 uEmissiveTexDim;
            uniform vec3 uEmissiveGridDim;
            uniform vec4 uEmissiveGridTransform;
            uniform sampler2D tEmissiveGrid;
        #endif
        uniform float uEmissiveStrength;
    #endif

    #ifdef dSubstance
        #if defined(dSubstanceType_instance) || defined(dSubstanceType_groupInstance) || defined(dSubstanceType_vertexInstance)
            varying vec4 vSubstance;
            uniform vec2 uSubstanceTexDim;
            uniform sampler2D tSubstance;
        #elif defined(dSubstanceType_volumeInstance)
            varying vec4 vSubstance;
            uniform vec2 uSubstanceTexDim;
            uniform vec3 uSubstanceGridDim;
            uniform vec4 uSubstanceGridTransform;
            uniform sampler2D tSubstanceGrid;
        #endif
        uniform float uSubstanceStrength;
    #endif
#elif defined(dRenderVariant_emissive)
    #ifdef dEmissive
        #if defined(dEmissiveType_instance) || defined(dEmissiveType_groupInstance) || defined(dEmissiveType_vertexInstance)
            varying float vEmissive;
            uniform vec2 uEmissiveTexDim;
            uniform sampler2D tEmissive;
        #elif defined(dEmissiveType_volumeInstance)
            varying float vEmissive;
            uniform vec2 uEmissiveTexDim;
            uniform vec3 uEmissiveGridDim;
            uniform vec4 uEmissiveGridTransform;
            uniform sampler2D tEmissiveGrid;
        #endif
        uniform float uEmissiveStrength;
    #endif
#elif defined(dRenderVariant_pick)
    #if __VERSION__ == 100 || !defined(dVaryingGroup)
        #ifdef requiredDrawBuffers
            varying vec4 vObject;
            varying vec4 vInstance;
            varying vec4 vGroup;
        #else
            varying vec4 vColor;
        #endif
    #else
        #ifdef requiredDrawBuffers
            flat out vec4 vObject;
            flat out vec4 vInstance;
            flat out vec4 vGroup;
        #else
            flat out vec4 vColor;
        #endif
    #endif
#endif

#ifdef dTransparency
    #if defined(dTransparencyType_instance) || defined(dTransparencyType_groupInstance) || defined(dTransparencyType_vertexInstance)
        varying float vTransparency;
        uniform vec2 uTransparencyTexDim;
        uniform sampler2D tTransparency;
    #elif defined(dTransparencyType_volumeInstance)
        varying float vTransparency;
        uniform vec2 uTransparencyTexDim;
        uniform vec3 uTransparencyGridDim;
        uniform vec4 uTransparencyGridTransform;
        uniform sampler2D tTransparencyGrid;
    #endif
    uniform float uTransparencyStrength;
#endif
`;var ia=`
uniform float uWiggleSpeed;
uniform float uWiggleAmplitude;
uniform float uWiggleFrequency;
uniform int uWiggleMode;
uniform float uTumbleSpeed;
uniform float uTumbleAmplitude;
uniform float uTumbleFrequency;

#ifdef dWiggle
    uniform vec2 uWiggleTexDim;
    uniform sampler2D tWiggle;
    uniform float uWiggleStrength;
#endif

vec3 applyWiggle(vec3 pos, float groupId, float instanceId) {
    if (!uEnableAnimation) return pos;
    float amplitude = uWiggleAmplitude;
    #ifdef dWiggle
        #if defined(dWiggleType_instance)
            amplitude += readFromTexture(tWiggle, instanceId, uWiggleTexDim).a * uWiggleStrength;
        #elif defined(dWiggleType_groupInstance)
            amplitude += readFromTexture(tWiggle, groupInstanceIndex(instanceId, groupId), uWiggleTexDim).a * uWiggleStrength;
        #endif
    #endif
    if (amplitude > 0.0 && uWiggleSpeed > 0.0 && uWiggleFrequency > 0.0) {
        float t = uTime * uWiggleSpeed;
        vec3 s;
        if (uWiggleMode == 0) {
            // Position mode: spatial position correlates nearby atoms
            s = pos;
        } else {
            // Group mode: per-group independent noise
            // Hash groupId into a well-distributed 3D seed to avoid repetition
            s = vec3(
                fract(sin(groupId * 127.1) * 43758.5453) * 1000.0,
                fract(sin(groupId * 269.5) * 21639.7182) * 1000.0,
                fract(sin(groupId * 419.2) * 32517.3926) * 1000.0
            );
        }
        s *= uWiggleFrequency;
        pos.x += (fbm(vec3(s.x, s.y + t, s.z)) / 0.4375 - 1.0) * amplitude;
        pos.y += (fbm(vec3(s.x + 37.0, s.y, s.z + t)) / 0.4375 - 1.0) * amplitude;
        pos.z += (fbm(vec3(s.x + t, s.y + 73.0, s.z)) / 0.4375 - 1.0) * amplitude;
    }
    return pos;
}

mat4 applyTumble(mat4 transform, float instanceIndex, float objectId) {
    if (!uEnableAnimation) return transform;
    if (uTumbleAmplitude > 0.0 && uTumbleSpeed > 0.0 && uTumbleFrequency > 0.0) {
        // Scale amplitude inversely with bounding-sphere radius (Stokes-Einstein: D ~ 1/r)
        float amplitude = uTumbleAmplitude / max(InvariantBoundingSphere.w, 1.0);
        float t = uTime * uTumbleSpeed;
        float seed = (instanceIndex * 127.1 + objectId * 311.7) * uTumbleFrequency;

        // Per-instance rotation angles from layered noise (Brownian-like)
        float angleX = (fbm(vec3(seed, t, 0.0)) / 0.4375 - 1.0) * amplitude;
        float angleY = (fbm(vec3(seed, 0.0, t)) / 0.4375 - 1.0) * amplitude;
        float angleZ = (fbm(vec3(0.0, seed, t)) / 0.4375 - 1.0) * amplitude;

        float cx = cos(angleX); float sx = sin(angleX);
        float cy = cos(angleY); float sy = sin(angleY);
        float cz = cos(angleZ); float sz = sin(angleZ);

        // Combined rotation matrix (Rz * Ry * Rx)
        mat3 rot = mat3(
            cy * cz, cx * sz + sx * sy * cz, sx * sz - cx * sy * cz,
            -cy * sz, cx * cz - sx * sy * sz, sx * cz + cx * sy * sz,
            sy, -sx * cy, cx * cy
        );

        // Per-instance translation offset from layered noise (Brownian-like)
        vec3 offset = vec3(
            (fbm(vec3(seed + 31.7, t, 0.0)) / 0.4375 - 1.0),
            (fbm(vec3(seed + 31.7, 0.0, t)) / 0.4375 - 1.0),
            (fbm(vec3(0.0, seed + 31.7, t)) / 0.4375 - 1.0)
        ) * amplitude;

        // Bounding-sphere center transformed by the linear part only (no translation)
        vec3 localCenter = mat3(transform) * InvariantBoundingSphere.xyz;

        // Rotate basis vectors
        mat4 result = transform;
        result[0].xyz = rot * transform[0].xyz;
        result[1].xyz = rot * transform[1].xyz;
        result[2].xyz = rot * transform[2].xyz;

        // Adjust translation so rotation pivots around the transformed center
        result[3].xyz = transform[3].xyz + localCenter - rot * localCenter + offset;

        return result;
    }
    return transform;
}
`;var oa=`
vec3 quaternionTransform(const in vec4 q, const in vec3 v) {
    vec3 t = 2.0 * cross(q.xyz, v);
    return v + q.w * t + cross(q.xyz, t);
}

vec4 computePlane(const in vec3 normal, const in vec3 inPoint) {
    return vec4(normalize(normal), -dot(normal, inPoint));
}

float planeSD(const in vec4 plane, const in vec3 center) {
    return -dot(plane.xyz, center - plane.xyz * -plane.w);
}

float sphereSD(const in vec3 position, const in vec4 rotation, const in vec3 size, const in vec3 center) {
    return (
        length(quaternionTransform(vec4(-rotation.x, -rotation.y, -rotation.z, rotation.w), center - position) / size) - 1.0
    ) * min(min(size.x, size.y), size.z);
}

float cubeSD(const in vec3 position, const in vec4 rotation, const in vec3 size, const in vec3 center) {
    vec3 d = abs(quaternionTransform(vec4(-rotation.x, -rotation.y, -rotation.z, rotation.w), center - position)) - size;
    return min(max(d.x, max(d.y, d.z)), 0.0) + length(max(d, 0.0));
}

float cylinderSD(const in vec3 position, const in vec4 rotation, const in vec3 size, const in vec3 center) {
    vec3 t = quaternionTransform(vec4(-rotation.x, -rotation.y, -rotation.z, rotation.w), center - position);

    vec2 d = abs(vec2(length(t.xz), t.y)) - size.xy;
    return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
}

float infiniteConeSD(const in vec3 position, const in vec4 rotation, const in vec3 size, const in vec3 center) {
    vec3 t = quaternionTransform(vec4(-rotation.x, -rotation.y, -rotation.z, rotation.w), center - position);

    float q = length(t.xy);
    return dot(size.xy, vec2(q, t.z));
}

float getSignedDistance(const in vec3 center, const in int type, const in vec3 position, const in vec4 rotation, const in vec3 scale, const in mat4 transform) {
    vec3 c = (transform * vec4(center, 1.0)).xyz;
    if (type == 1) {
        vec3 normal = quaternionTransform(rotation, vec3(0.0, 1.0, 0.0));
        vec4 plane = computePlane(normal, position);
        return planeSD(plane, c);
    } else if (type == 2) {
        return sphereSD(position, rotation, scale * 0.5, c);
    } else if (type == 3) {
        return cubeSD(position, rotation, scale * 0.5, c);
    } else if (type == 4) {
        return cylinderSD(position, rotation, scale * 0.5, c);
    } else if (type == 5) {
        return infiniteConeSD(position, rotation, scale * 0.5, c);
    } else {
        return 0.1;
    }
}

#if __VERSION__ == 100
    // 8-bit
    int bitwiseAnd(in int a, in int b) {
        int d = 128;
        int result = 0;
        for (int i = 0; i < 8; ++i) {
            if (d <= 0) break;
            if (a >= d && b >= d) result += d;
            if (a >= d) a -= d;
            if (b >= d) b -= d;
            d /= 2;
        }
        return result;
    }

    bool hasBit(const in int mask, const in int bit) {
        return bitwiseAnd(mask, bit) == 0;
    }
#else
    bool hasBit(const in int mask, const in int bit) {
        return (mask & bit) == 0;
    }
#endif

#if dClipObjectCount != 0
    uniform int uSolidInteriorClip;

    bool clipIgnored(const in int index) {
        #if defined(dClipping)
            int flag = int(floor(vClipping * 255.0 + 0.5));
            return flag != 0 && !hasBit(flag, index + 1);
        #else
            return false;
        #endif
    }

    bool clipTest(const in vec3 center) {
        // flag is a bit-flag for clip-objects to ignore (note, object ids start at 1 not 0)
        #if defined(dClipping)
            int flag = int(floor(vClipping * 255.0 + 0.5));
        #else
            int flag = 0;
        #endif

        #pragma unroll_loop_start
        for (int i = 0; i < dClipObjectCount; ++i) {
            if (UNROLLED_LOOP_INDEX != uSolidInteriorClip && (flag == 0 || hasBit(flag, UNROLLED_LOOP_INDEX + 1))) {
                bool test = getSignedDistance(center, uClipObjectType[i], uClipObjectPosition[i], uClipObjectRotation[i], uClipObjectScale[i], uClipObjectTransform[i]) <= 0.0;
                if ((!uClipObjectInvert[i] && test) || (uClipObjectInvert[i] && !test)) {
                    return true;
                }
            }
        }
        #pragma unroll_loop_end
        return false;
    }

    float clipDistance(const in vec3 center) {
        #if defined(dClipping)
            int flag = int(floor(vClipping * 255.0 + 0.5));
        #else
            int flag = 0;
        #endif

        float d = 1.0e10;
        #pragma unroll_loop_start
        for (int i = 0; i < dClipObjectCount; ++i) {
            if (UNROLLED_LOOP_INDEX != uSolidInteriorClip && (flag == 0 || hasBit(flag, UNROLLED_LOOP_INDEX + 1))) {
                float sd = getSignedDistance(center, uClipObjectType[i], uClipObjectPosition[i], uClipObjectRotation[i], uClipObjectScale[i], uClipObjectTransform[i]);
                d = min(d, uClipObjectInvert[i] ? -sd : sd);
            }
        }
        #pragma unroll_loop_end
        return d;
    }

    vec3 clipNormal(const in vec3 center) {
        vec2 e = vec2(0.01, 0.0);
        return normalize(vec3(
            clipDistance(center + e.xyy) - clipDistance(center - e.xyy),
            clipDistance(center + e.yxy) - clipDistance(center - e.yxy),
            clipDistance(center + e.yyx) - clipDistance(center - e.yyx)
        ));
    }

    vec2 clipHalfLine(const in float f0, const in float f1) {
        float df = f1 - f0;
        if (abs(df) < 1.0e-12) return f0 <= 0.0 ? vec2(-1.0e6, 1.0e6) : vec2(1.0e6, -1.0e6);
        float sr = -f0 / df;
        return df < 0.0 ? vec2(sr, 1.0e6) : vec2(-1.0e6, sr);
    }

    vec2 clipSlab(const in float q0, const in float q1, const in float size) {
        vec2 a = clipHalfLine(q0 - size, q1 - size);
        vec2 b = clipHalfLine(-q0 - size, -q1 - size);
        return vec2(max(a.x, b.x), min(a.y, b.y));
    }

    vec2 clipQuadratic(const in float a, const in float b, const in float c) {
        if (a < 1.0e-12) return c <= 0.0 ? vec2(-1.0e6, 1.0e6) : vec2(1.0e6, -1.0e6);
        float disc = b * b - a * c;
        if (disc < 0.0) return vec2(1.0e6, -1.0e6);
        float sq = sqrt(disc);
        return vec2((-b - sq) / a, (-b + sq) / a);
    }

    vec2 clipObjectInterval(const in int type, const in vec3 position, const in vec4 rotation, const in vec3 scale, const in mat4 transform, const in vec3 pFront, const in vec3 pBack) {
        vec3 cF = (transform * vec4(pFront, 1.0)).xyz;
        vec3 cB = (transform * vec4(pBack, 1.0)).xyz;
        if (type == 1) {
            vec4 plane = computePlane(quaternionTransform(rotation, vec3(0.0, 1.0, 0.0)), position);
            return clipHalfLine(planeSD(plane, cF), planeSD(plane, cB));
        }
        vec4 invRotation = vec4(-rotation.xyz, rotation.w);
        vec3 qF = quaternionTransform(invRotation, cF - position);
        vec3 qB = quaternionTransform(invRotation, cB - position);
        vec3 size = scale * 0.5;
        if (type == 2) {
            vec3 o = qF / size, d = (qB - qF) / size;
            return clipQuadratic(dot(d, d), dot(o, d), dot(o, o) - 1.0);
        } else if (type == 3) {
            vec2 x = clipSlab(qF.x, qB.x, size.x), y = clipSlab(qF.y, qB.y, size.y), z = clipSlab(qF.z, qB.z, size.z);
            return vec2(max(x.x, max(y.x, z.x)), min(x.y, min(y.y, z.y)));
        } else if (type == 4) {
            vec2 o = qF.xz, d = (qB - qF).xz;
            vec2 body = clipQuadratic(dot(d, d), dot(o, d), dot(o, o) - size.x * size.x);
            vec2 slab = clipSlab(qF.y, qB.y, size.y);
            return vec2(max(body.x, slab.x), min(body.y, slab.y));
        } else if (type == 5) {
            vec2 xyF = qF.xy, xyd = (qB - qF).xy;
            float hF = -size.y * qF.z, hd = -size.y * (qB.z - qF.z);
            vec2 nappe = clipHalfLine(-hF, -hF - hd);
            float a = size.x * size.x * dot(xyd, xyd) - hd * hd;
            float b = size.x * size.x * dot(xyF, xyd) - hF * hd;
            float c = size.x * size.x * dot(xyF, xyF) - hF * hF;
            if (a > 1.0e-12) {
                vec2 g = clipQuadratic(a, b, c);
                return vec2(max(g.x, nappe.x), min(g.y, nappe.y));
            }
            float disc = b * b - a * c;
            if (a < -1.0e-12 && disc >= 0.0) {
                float sq = sqrt(disc);
                float s1 = (-b + sq) / a, s2 = (-b - sq) / a;
                vec2 lo = vec2(max(-1.0e6, nappe.x), min(s1, nappe.y));
                vec2 hi = vec2(max(s2, nappe.x), min(1.0e6, nappe.y));
                return lo.x <= lo.y ? lo : hi;
            }
            vec2 lin = clipHalfLine(c, 2.0 * b + a + c);
            return vec2(max(lin.x, nappe.x), min(lin.y, nappe.y));
        }
        return vec2(1.0e6, -1.0e6);
    }

    float clipExit(const in vec3 pFront, const in vec3 pBack, const in float sStart) {
        #if defined(dClipping)
            int flag = int(floor(vClipping * 255.0 + 0.5));
        #else
            int flag = 0;
        #endif

        float s = sStart;
        for (int k = 0; k <= dClipObjectCount; ++k) {
            float sNext = s;
            #pragma unroll_loop_start
            for (int i = 0; i < dClipObjectCount; ++i) {
                if (UNROLLED_LOOP_INDEX != uSolidInteriorClip && (flag == 0 || hasBit(flag, UNROLLED_LOOP_INDEX + 1))) {
                    vec2 iv = clipObjectInterval(uClipObjectType[i], uClipObjectPosition[i], uClipObjectRotation[i], uClipObjectScale[i], uClipObjectTransform[i], pFront, pBack);
                    if (uClipObjectInvert[i]) {
                        if (iv.x > iv.y || s > iv.y) sNext = 1.0e6;
                        else if (s < iv.x) sNext = max(sNext, iv.x);
                    } else if (s > iv.x && s < iv.y) {
                        sNext = max(sNext, iv.y);
                    }
                }
            }
            #pragma unroll_loop_end
            if (sNext == s) return s;
            s = sNext;
            if (s >= 1.0) return -1.0;
        }
        return -1.0;
    }

    float clipCapExit(const in vec3 pFront, const in vec3 pBack, const in bool back) {
        float s = -1.0;
        #pragma unroll_loop_start
        for (int i = 0; i < dClipObjectCount; ++i) {
            if (UNROLLED_LOOP_INDEX == uSolidInteriorClip) {
                vec2 iv = clipObjectInterval(uClipObjectType[i], uClipObjectPosition[i], uClipObjectRotation[i], uClipObjectScale[i], uClipObjectTransform[i], pFront, pBack);
                if (iv.x < iv.y) s = uClipObjectInvert[i] != back ? iv.x : iv.y;
            }
        }
        #pragma unroll_loop_end
        return s;
    }

    float clipCapDistance(const in vec3 center) {
        float d = 0.0;
        #pragma unroll_loop_start
        for (int i = 0; i < dClipObjectCount; ++i) {
            if (UNROLLED_LOOP_INDEX == uSolidInteriorClip) {
                float sd = getSignedDistance(center, uClipObjectType[i], uClipObjectPosition[i], uClipObjectRotation[i], uClipObjectScale[i], uClipObjectTransform[i]);
                d = uClipObjectInvert[i] ? -sd : sd;
            }
        }
        #pragma unroll_loop_end
        return d;
    }

    vec3 clipCapNormal(const in vec3 center) {
        vec2 e = vec2(0.01, 0.0);
        return normalize(vec3(
            clipCapDistance(center + e.xyy) - clipCapDistance(center - e.xyy),
            clipCapDistance(center + e.yxy) - clipCapDistance(center - e.yxy),
            clipCapDistance(center + e.yyx) - clipCapDistance(center - e.yyx)
        ));
    }
#endif
`;var aa=`
uniform int uObjectId;
uniform int uInstanceCount;
uniform int uGroupCount;

uniform int uPickType;
uniform int uMarkingType;

uniform vec4 uCameraPlane;
uniform vec4 uLod;

#if dClipObjectCount != 0
    uniform int uClipObjectType[dClipObjectCount];
    uniform bool uClipObjectInvert[dClipObjectCount];
    uniform vec3 uClipObjectPosition[dClipObjectCount];
    uniform vec4 uClipObjectRotation[dClipObjectCount];
    uniform vec3 uClipObjectScale[dClipObjectCount];
    uniform mat4 uClipObjectTransform[dClipObjectCount];

    #if defined(dClipping)
        #if __VERSION__ == 100 || defined(dClippingType_instance) || !defined(dVaryingGroup)
            varying float vClipping;
        #else
            flat in float vClipping;
        #endif
    #endif
#endif

#if defined(dColorMarker)
    uniform vec3 uHighlightColor;
    uniform vec3 uSelectColor;
    uniform vec3 uDimColor;
    uniform float uHighlightStrength;
    uniform float uSelectStrength;
    uniform float uDimStrength;
    uniform float uMarkerAverage;
#endif

// needed by the marking pass even when per-object color marking is disabled
#if defined(dColorMarker) || defined(dRenderVariant_marking)
    uniform int uMarkerPriority;
#endif

#if defined(dNeedsMarker)
    uniform float uMarker;
    #if __VERSION__ == 100 || defined(dMarkerType_instance) || !defined(dVaryingGroup)
        varying float vMarker;
    #else
        flat in float vMarker;
    #endif
#endif

#if defined(dRenderVariant_colorDpoit)
    #define MAX_DPOIT_DEPTH 99999.0 // NOTE constant also set in TypeScript
    uniform sampler2D tDpoitDepth;
    uniform sampler2D tDpoitFrontColor;
#endif

varying vec3 vModelPosition;
varying vec3 vViewPosition;

uniform vec2 uViewOffset;
uniform float uModelScale;

uniform float uNear;
uniform float uFar;
uniform float uIsOrtho;

uniform bool uFog;
uniform float uFogNear;
uniform float uFogFar;
uniform vec3 uFogColor;

uniform float uAlpha;
uniform float uPickingAlphaThreshold;
uniform bool uTransparentBackground;

uniform bool uDoubleSided;
bool interior;

uniform float uXrayEdgeFalloff;
uniform float uCelSteps;
uniform float uExposure;

uniform mat4 uProjection;
uniform mat4 uInvView;

uniform int uRenderMask;
uniform bool uMarkingDepthTest;
uniform bool uDepthBack;

uniform sampler2D tDepth;
uniform vec2 uDrawingBufferSize;

float getDepthPacked(const in vec2 coords) {
    return unpackRGBAToDepth(texture2D(tDepth, coords));
}

float getDepth(const in vec2 coords) {
    #ifdef depthTextureSupport
        return texture2D(tDepth, coords).r;
    #else
        return unpackRGBAToDepth(texture2D(tDepth, coords));
    #endif
}

float calcDepth(const in vec3 pos) {
    vec2 clipZW = pos.z * uProjection[2].zw + uProjection[3].zw;
    return 0.5 + 0.5 * clipZW.x / clipZW.y;
}

vec3 perturbNormal(in vec3 modelPosition, in vec3 viewPosition, in vec3 normal, in float frequency, in float scale) {
    vec3 t1 = normalize(cross(normal, abs(normal.x) < 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
    vec3 t2 = cross(normal, t1);
    float e = max((uIsOrtho == 1.0 ? 2.0 : 2.0 * abs(viewPosition.z)) / (uProjection[1][1] * uDrawingBufferSize.y), 0.01 / frequency);
    vec3 p = modelPosition * frequency;
    float h0 = fbm(p);
    float h1 = fbm(p + (mat3(uInvView) * t1) * (e * frequency));
    float h2 = fbm(p + (mat3(uInvView) * t2) * (e * frequency));
    return normalize(normal - scale * ((h1 - h0) * t1 + (h2 - h0) * t2) / e);
}

#ifdef dXrayShaded
    float calcXrayShadedAlpha(in float alpha, const in vec3 normal) {
        #if defined(dXrayShaded_on)
            alpha *= 1.0 - pow(abs(dot(normal, vec3(0.0, 0.0, 1.0))), uXrayEdgeFalloff);
        #elif defined(dXrayShaded_inverted)
            alpha *= pow(abs(dot(normal, vec3(0.0, 0.0, 1.0))), uXrayEdgeFalloff);
        #endif
        return clamp(alpha, 0.001, 0.999);
    }
#endif
`;var sa=`
uniform mat4 uProjection, uModel, uView;
uniform vec3 uCameraPosition;
uniform vec4 uCameraPlane;

uniform int uObjectId;
uniform int uVertexCount;
uniform int uInstanceCount;
uniform int uGroupCount;
uniform vec4 uInvariantBoundingSphere;
uniform vec4 uLod;

uniform bool uDoubleSided;
uniform int uPickType;
uniform float uTime;
uniform bool uEnableAnimation;

#if dClipObjectCount != 0
    uniform int uClipObjectType[dClipObjectCount];
    uniform bool uClipObjectInvert[dClipObjectCount];
    uniform vec3 uClipObjectPosition[dClipObjectCount];
    uniform vec4 uClipObjectRotation[dClipObjectCount];
    uniform vec3 uClipObjectScale[dClipObjectCount];
    uniform mat4 uClipObjectTransform[dClipObjectCount];

    #if defined(dClipping)
        uniform vec2 uClippingTexDim;
        uniform sampler2D tClipping;
        #if __VERSION__ == 100 || defined(dClippingType_instance) || !defined(dVaryingGroup)
            varying float vClipping;
        #else
            flat out float vClipping;
        #endif
    #endif
#endif

#if defined(dNeedsMarker)
    uniform float uMarker;
    uniform vec2 uMarkerTexDim;
    uniform sampler2D tMarker;
    #if __VERSION__ == 100 || defined(dMarkerType_instance) || !defined(dVaryingGroup)
        varying float vMarker;
    #else
        flat out float vMarker;
    #endif
#endif

varying vec3 vModelPosition;
varying vec3 vViewPosition;

uniform float uModelScale;

#if defined(noNonInstancedActiveAttribs)
    // int() is needed for some Safari versions
    // see https://bugs.webkit.org/show_bug.cgi?id=244152
    #define VertexID int(gl_VertexID)
#else
    attribute float aVertex;
    #define VertexID int(aVertex)
#endif

#if defined(enabledMultiDraw)
    #define DrawID gl_DrawID
#else
    #define DrawID uDrawId
#endif

#if defined(dSegmented)
    // per-instance segment data for merged render items, see SegmentSchema
    attribute vec3 aSegment;
    attribute vec4 aSegmentSphere;
    attribute vec4 aSegmentLod;
    uniform int uLodLevel;
    #define groupInstanceIndex(inst, grp) (aSegment.y + (inst) * aSegment.x + (grp))
    #define groupIndex(grp) (aSegment.z + (grp))
    #define InvariantBoundingSphere aSegmentSphere
#else
    #define groupInstanceIndex(inst, grp) ((inst) * float(uGroupCount) + (grp))
    #define groupIndex(grp) (grp)
    #define InvariantBoundingSphere uInvariantBoundingSphere
#endif
`;var ca=`
// TODO find a better place for these convenience defines

#if defined(dRenderVariant_colorBlended) || defined(dRenderVariant_colorWboit) || defined(dRenderVariant_colorDpoit)
    #define dRenderVariant_color
#endif

#if defined(dColorType_instance) || defined(dColorType_group) || defined(dColorType_groupInstance) || defined(dColorType_vertex) || defined(dColorType_vertexInstance)
    #define dColorType_texture
#endif

#if defined(dColorType_volume) || defined(dColorType_volumeInstance)
    #define dColorType_grid
#endif

#if defined(dColorType_attribute) || defined(dColorType_texture) || defined(dColorType_grid)
    #define dColorType_varying
#endif

#if ((defined(dRenderVariant_color) || defined(dRenderVariant_tracing)) && defined(dColorMarker)) || defined(dRenderVariant_marking)
    #define dNeedsMarker
#endif

#if defined(dXrayShaded_on) || defined(dXrayShaded_inverted)
    #define dXrayShaded
#endif

#if defined(dRenderVariant_color) || defined(dRenderVariant_tracing) || ((defined(dRenderVariant_depth) || defined(dRenderVariant_pick) || defined(dRenderVariant_marking)) && defined(dXrayShaded))
    #define dNeedsNormal
#endif

#define MaskAll 0
#define MaskOpaque 1
#define MaskTransparent 2

//

#define PI 3.14159265
#define RECIPROCAL_PI 0.31830988618
#define EPSILON 1e-6
#define ONE_MINUS_EPSILON 1.0 - EPSILON
#define TWO_PI 6.2831853
#define HALF_PI 1.570796325

#define PALETTE_SCALE 16777214.0 // (1 << 24) - 2

#define saturate(a) clamp(a, 0.0, 1.0)

#if __VERSION__ == 100
    #define round(x) floor((x) + 0.5)
#endif

float intDiv(const in float a, const in float b) { return float(int(a) / int(b)); }
vec2 ivec2Div(const in vec2 a, const in vec2 b) { return vec2(ivec2(a) / ivec2(b)); }
float intMod(const in float a, const in float b) { return a - b * float(int(a) / int(b)); }
int imod(const in int a, const in int b) { return a - b * (a / b); }

float pow2(const in float x) { return x * x; }

vec3 packIntToRGB(in float value) {
    value = clamp(round(value), 0.0, 16777216.0 - 1.0) + 1.0;
    vec3 c = vec3(0.0);
    c.b = mod(value, 256.0);
    value = floor(value / 256.0);
    c.g = mod(value, 256.0);
    value = floor(value / 256.0);
    c.r = mod(value, 256.0);
    return c / 255.0;
}
float unpackRGBToInt(const in vec3 rgb) {
    return (floor(rgb.r * 255.0 + 0.5) * 256.0 * 256.0 + floor(rgb.g * 255.0 + 0.5) * 256.0 + floor(rgb.b * 255.0 + 0.5)) - 1.0;
}

vec2 packUnitIntervalToRG(const in float v) {
    vec2 enc;
    enc.xy = vec2(fract(v * 256.0), v);
    enc.y -= enc.x * (1.0 / 256.0);
    enc.xy *=  256.0 / 255.0;

    return enc;
}

float unpackRGToUnitInterval(const in vec2 enc) {
    return dot(enc, vec2(255.0 / (256.0 * 256.0), 255.0 / 256.0));
}

// occlusion factor from a packed SSAO texel, values close to 0.0 are treated as errors (no occlusion)
float unpackSsao(const in vec4 v) {
    float ssao = unpackRGToUnitInterval(v.xy);
    return ssao > 0.001 && ssao <= 0.999 ? ssao : 1.0;
}

float pack2x4(vec2 v) {
    vec2 clamped_v = clamp(v, 0.0, 1.0);
    vec2 scaled_v = floor(clamped_v * 15.0 + 0.5); // round to 0\u201315
    float c = scaled_v.x + scaled_v.y * 16.0;
    return c / 255.0;
}

vec2 unpack2x4(float f) {
    float c = floor(f * 255.0 + 0.5);
    float lo = mod(c, 16.0);
    float hi = floor(c / 16.0);
    return vec2(lo, hi) / 15.0;
}

vec3 screenSpaceToViewSpace(const in vec3 ssPos, const in mat4 invProjection) {
    vec4 p = vec4(ssPos * 2.0 - 1.0, 1.0);
    p = invProjection * p;
    return p.xyz / p.w;
}

const float PackUpscale = 256.0 / 255.0; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255.0 / 256.0; // 0..1 -> fraction (excluding 1)
const vec3 PackFactors = vec3(256.0 * 256.0 * 256.0, 256.0 * 256.0,  256.0);
const vec4 UnpackFactors = UnpackDownscale / vec4(PackFactors, 1.0);
const float ShiftRight8 = 1.0 / 256.0;

vec4 packDepthToRGBA(const in float v) {
    vec4 r = vec4(fract(v * PackFactors), v);
    r.yzw -= r.xyz * ShiftRight8; // tidy overflow
    return r * PackUpscale;
}
float unpackRGBAToDepth(const in vec4 v) {
    return dot(v, UnpackFactors);
}

vec4 packDepthWithAlphaToRGBA(const in float depth, const in float alpha){
    vec3 r = vec3(fract(depth * PackFactors.yz), depth);
    r.yz -= r.xy * ShiftRight8; // tidy overflow
    return vec4(r * PackUpscale, alpha);
}
vec2 unpackRGBAToDepthWithAlpha(const in vec4 v) {
    return vec2(dot(v.xyz, UnpackFactors.yzw), v.w);
}

// Green stays below 0.5 for visible fragments and above it for hidden ones.
// Opaque fragments retain the original 0/1 values; opacity uses the outer quarters.
vec4 packMarkingMask(const in float hidden, const in bool highlight, const in float fogAlpha, const in float opacity) {
    float g = hidden + (1.0 - 2.0 * hidden) * (1.0 - opacity) * 0.25;
    return vec4(0.0, g, highlight ? 1.0 : 0.0, fogAlpha);
}
float unpackMarkingOpacity(const in float g) {
    return clamp(1.0 - 4.0 * min(g, 1.0 - g), 0.0, 1.0);
}

vec4 sRGBToLinear(const in vec4 c) {
    return vec4(mix(pow(c.rgb * 0.9478672986 + vec3(0.0521327014), vec3(2.4)), c.rgb * 0.0773993808, vec3(lessThanEqual(c.rgb, vec3(0.04045)))), c.a);
}
vec4 linearTosRGB(const in vec4 c) {
    return vec4(mix(pow(c.rgb, vec3(0.41666)) * 1.055 - vec3(0.055), c.rgb * 12.92, vec3(lessThanEqual(c.rgb, vec3(0.0031308)))), c.a);
}

float luminance(vec3 c) {
    // https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
    const vec3 W = vec3(0.2125, 0.7154, 0.0721);
    return dot(c, W);
}

float linearizeDepth(const in float depth, const in float near, const in float far) {
    return (2.0 * near) / (far + near - depth * (far - near));
}

float perspectiveDepthToViewZ(const in float invClipZ, const in float near, const in float far) {
    return (near * far) / ((far - near) * invClipZ - far);
}

float orthographicDepthToViewZ(const in float linearClipZ, const in float near, const in float far) {
    return linearClipZ * (near - far) - near;
}

float depthToViewZ(const in float isOrtho, const in float linearClipZ, const in float near, const in float far) {
    return isOrtho == 1.0 ? orthographicDepthToViewZ(linearClipZ, near, far) : perspectiveDepthToViewZ(linearClipZ, near, far);
}

// see https://github.com/graphitemaster/normals_revisited and https://www.shadertoy.com/view/3s33zj
mat3 adjoint(const in mat4 m) {
    return mat3(
        cross(m[1].xyz, m[2].xyz),
        cross(m[2].xyz, m[0].xyz),
        cross(m[0].xyz, m[1].xyz)
    );
}

#if __VERSION__ == 100
    // transpose

    float transpose(const in float m) {
        return m;
    }

    mat2 transpose2(const in mat2 m) {
        return mat2(
            m[0][0], m[1][0],
            m[0][1], m[1][1]
        );
    }

    mat3 transpose3(const in mat3 m) {
        return mat3(
            m[0][0], m[1][0], m[2][0],
            m[0][1], m[1][1], m[2][1],
            m[0][2], m[1][2], m[2][2]
        );
    }

    mat4 transpose4(const in mat4 m) {
        return mat4(
            m[0][0], m[1][0], m[2][0], m[3][0],
            m[0][1], m[1][1], m[2][1], m[3][1],
            m[0][2], m[1][2], m[2][2], m[3][2],
            m[0][3], m[1][3], m[2][3], m[3][3]
        );
    }

    // inverse

    float inverse(const in float m) {
        return 1.0 / m;
    }

    mat2 inverse2(const in mat2 m) {
        return mat2(m[1][1],-m[0][1],
                -m[1][0], m[0][0]) / (m[0][0]*m[1][1] - m[0][1]*m[1][0]);
    }

    mat3 inverse3(const in mat3 m) {
        float a00 = m[0][0], a01 = m[0][1], a02 = m[0][2];
        float a10 = m[1][0], a11 = m[1][1], a12 = m[1][2];
        float a20 = m[2][0], a21 = m[2][1], a22 = m[2][2];

        float b01 = a22 * a11 - a12 * a21;
        float b11 = -a22 * a10 + a12 * a20;
        float b21 = a21 * a10 - a11 * a20;

        float det = a00 * b01 + a01 * b11 + a02 * b21;

        return mat3(b01, (-a22 * a01 + a02 * a21), (a12 * a01 - a02 * a11),
                    b11, (a22 * a00 - a02 * a20), (-a12 * a00 + a02 * a10),
                    b21, (-a21 * a00 + a01 * a20), (a11 * a00 - a01 * a10)) / det;
    }

    mat4 inverse4(const in mat4 m) {
        float
            a00 = m[0][0], a01 = m[0][1], a02 = m[0][2], a03 = m[0][3],
            a10 = m[1][0], a11 = m[1][1], a12 = m[1][2], a13 = m[1][3],
            a20 = m[2][0], a21 = m[2][1], a22 = m[2][2], a23 = m[2][3],
            a30 = m[3][0], a31 = m[3][1], a32 = m[3][2], a33 = m[3][3],

            b00 = a00 * a11 - a01 * a10,
            b01 = a00 * a12 - a02 * a10,
            b02 = a00 * a13 - a03 * a10,
            b03 = a01 * a12 - a02 * a11,
            b04 = a01 * a13 - a03 * a11,
            b05 = a02 * a13 - a03 * a12,
            b06 = a20 * a31 - a21 * a30,
            b07 = a20 * a32 - a22 * a30,
            b08 = a20 * a33 - a23 * a30,
            b09 = a21 * a32 - a22 * a31,
            b10 = a21 * a33 - a23 * a31,
            b11 = a22 * a33 - a23 * a32,

            det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;

        return mat4(
            a11 * b11 - a12 * b10 + a13 * b09,
            a02 * b10 - a01 * b11 - a03 * b09,
            a31 * b05 - a32 * b04 + a33 * b03,
            a22 * b04 - a21 * b05 - a23 * b03,
            a12 * b08 - a10 * b11 - a13 * b07,
            a00 * b11 - a02 * b08 + a03 * b07,
            a32 * b02 - a30 * b05 - a33 * b01,
            a20 * b05 - a22 * b02 + a23 * b01,
            a10 * b10 - a11 * b08 + a13 * b06,
            a01 * b08 - a00 * b10 - a03 * b06,
            a30 * b04 - a31 * b02 + a33 * b00,
            a21 * b02 - a20 * b04 - a23 * b00,
            a11 * b07 - a10 * b09 - a12 * b06,
            a00 * b09 - a01 * b07 + a02 * b06,
            a31 * b01 - a30 * b03 - a32 * b00,
            a20 * b03 - a21 * b01 + a22 * b00) / det;
    }

    #define isNaN(x) ((x) != (x))
    #define isInf(x) ((x) == (x) + 1.0)
#else
    #define transpose2(m) transpose(m)
    #define transpose3(m) transpose(m)
    #define transpose4(m) transpose(m)

    #define inverse2(m) inverse(m)
    #define inverse3(m) inverse(m)
    #define inverse4(m) inverse(m)

    #define isNaN isnan
    #define isInf isinf
#endif

float hash(in float h) {
    return fract(sin(h) * 43758.5453123);
}

float noise(in vec3 x) {
    vec3 p = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    float n = p.x + p.y * 157.0 + 113.0 * p.z;
    return mix(
        mix(mix(hash(n + 0.0), hash(n + 1.0), f.x),
            mix(hash(n + 157.0), hash(n + 158.0), f.x), f.y),
        mix(mix(hash(n + 113.0), hash(n + 114.0), f.x),
            mix(hash(n + 270.0), hash(n + 271.0), f.x), f.y), f.z);
}

float fbm(in vec3 p) {
    float f = 0.0;
    f += 0.5 * noise(p);
    p *= 2.01;
    f += 0.25 * noise(p);
    p *= 2.02;
    f += 0.125 * noise(p);

    return f;
}
`;var fa=`
if (uLod.w == 0.0 && (uLod.x != 0.0 || uLod.y != 0.0)) {
    float d = (dot(uCameraPlane.xyz, vModelPosition) + uCameraPlane.w) / uModelScale;
    float ta = min(
        smoothstep(uLod.x, uLod.x + uLod.z, d),
        1.0 - smoothstep(uLod.y - uLod.z, uLod.y, d)
    );

    #if defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
        float at = 0.0;

        // shift by view-offset during multi-sample rendering to allow for blending
        vec2 coord = gl_FragCoord.xy + uViewOffset * 0.25;

        const mat4 thresholdMatrix = mat4(
            1.0 / 17.0,  9.0 / 17.0,  3.0 / 17.0, 11.0 / 17.0,
            13.0 / 17.0,  5.0 / 17.0, 15.0 / 17.0,  7.0 / 17.0,
            4.0 / 17.0, 12.0 / 17.0,  2.0 / 17.0, 10.0 / 17.0,
            16.0 / 17.0,  8.0 / 17.0, 14.0 / 17.0,  6.0 / 17.0
        );
        int ci = int(intMod(coord.x, 4.0));
        int ri = int(intMod(coord.y, 4.0));
        #if __VERSION__ == 100
            vec4 i = vec4(float(ci * 4 + ri));
            vec4 v = thresholdMatrix[0] * vec4(equal(i, vec4(0.0, 1.0, 2.0, 3.0))) +
                thresholdMatrix[1] * vec4(equal(i, vec4(4.0, 5.0, 6.0, 7.0))) +
                thresholdMatrix[2] * vec4(equal(i, vec4(8.0, 9.0, 10.0, 11.0))) +
                thresholdMatrix[3] * vec4(equal(i, vec4(12.0, 13.0, 14.0, 15.0)));
            at = v.x + v.y + v.z + v.w;
        #else
            at = thresholdMatrix[ci][ri];
        #endif

        if (ta < 0.99 && (ta < 0.01 || ta < at)) {
            discard;
        }
    #else
        if (ta < uPickingAlphaThreshold) {
            discard;
        }
    #endif
}
`;var la=`
    // floatToRgba adapted from https://github.com/equinor/glsl-float-to-rgba
    // MIT License, Copyright (c) 2020 Equinor

    float shiftRight (float v, float amt) {
    v = floor(v) + 0.5;
    return floor(v / exp2(amt));
    }
    float shiftLeft (float v, float amt) {
        return floor(v * exp2(amt) + 0.5);
    }
    float maskLast (float v, float bits) {
        return mod(v, shiftLeft(1.0, bits));
    }
    float extractBits (float num, float from, float to) {
        from = floor(from + 0.5); to = floor(to + 0.5);
        return maskLast(shiftRight(num, from), to - from);
    }

    vec4 floatToRgba(float texelFloat, bool littleEndian) {
        if (texelFloat == 0.0) return vec4(0.0, 0.0, 0.0, 0.0);
        float sign = texelFloat > 0.0 ? 0.0 : 1.0;
        texelFloat = abs(texelFloat);
        float exponent = floor(log2(texelFloat));
        float biased_exponent = exponent + 127.0;
        float fraction = ((texelFloat / exp2(exponent)) - 1.0) * 8388608.0;
        float t = biased_exponent / 2.0;
        float last_bit_of_biased_exponent = fract(t) * 2.0;
        float remaining_bits_of_biased_exponent = floor(t);
        float byte4 = extractBits(fraction, 0.0, 8.0) / 255.0;
        float byte3 = extractBits(fraction, 8.0, 16.0) / 255.0;
        float byte2 = (last_bit_of_biased_exponent * 128.0 + extractBits(fraction, 16.0, 23.0)) / 255.0;
        float byte1 = (sign * 128.0 + remaining_bits_of_biased_exponent) / 255.0;
        return (
            littleEndian
                ? vec4(byte4, byte3, byte2, byte1)
                : vec4(byte1, byte2, byte3, byte4)
        );
    }
`;var ua=`
#if dLightCount != 0
    uniform vec3 uLightDirection[dLightCount];
    uniform vec3 uLightColor[dLightCount];
#endif
uniform vec3 uAmbientColor;

struct PhysicalMaterial {
    vec3 diffuseColor;
    float roughness;
    vec3 specularColor;
    float specularF90;
};

struct IncidentLight {
    vec3 color;
    vec3 direction;
};

struct ReflectedLight {
    vec3 directDiffuse;
    vec3 directSpecular;
    vec3 indirectDiffuse;
    vec3 indirectSpecular;
};

struct GeometricContext {
    vec3 position;
    vec3 normal;
    vec3 viewDir;
};

vec3 BRDF_Lambert(const in vec3 diffuseColor) {
    return RECIPROCAL_PI * diffuseColor;
}

vec3 F_Schlick(const in vec3 f0, const in float f90, const in float dotVH) {
    // Original approximation by Christophe Schlick '94
    // float fresnel = pow( 1.0 - dotVH, 5.0 );
    // Optimized variant (presented by Epic at SIGGRAPH '13)
    // https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
    float fresnel = exp2((-5.55473 * dotVH - 6.98316) * dotVH);
    return f0 * (1.0 - fresnel) + (f90 * fresnel);
}

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated(const in float alpha, const in float dotNL, const in float dotNV) {
    float a2 = pow2(alpha);
    float gv = dotNL * sqrt(a2 + (1.0 - a2) * pow2(dotNV));
    float gl = dotNV * sqrt(a2 + (1.0 - a2) * pow2(dotNL));
    return 0.5 / max(gv + gl, EPSILON);
}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney\u2019s reparameterization
float D_GGX(const in float alpha, const in float dotNH) {
    float a2 = pow2(alpha);
    float denom = pow2(dotNH) * (a2 - 1.0) + 1.0; // avoid alpha = 0 with dotNH = 1
    return RECIPROCAL_PI * a2 / pow2(denom);
}

// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
vec3 BRDF_GGX(const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness) {
    float alpha = pow2(roughness); // UE4's roughness
    vec3 halfDir = normalize( lightDir + viewDir);
    float dotNL = saturate(dot(normal, lightDir));
    float dotNV = saturate(dot(normal, viewDir));
    float dotNH = saturate(dot(normal, halfDir));
    float dotVH = saturate(dot(viewDir, halfDir));
    vec3 F = F_Schlick(f0, f90, dotVH);
    float V = V_GGX_SmithCorrelated(alpha, dotNL, dotNV);
    float D = D_GGX(alpha, dotNH);
    return F * (V * D);
}

// Analytical approximation of the DFG LUT, one half of the
// split-sum approximation used in indirect specular lighting.
// via 'environmentBRDF' from "Physically Based Shading on Mobile"
// https://www.unrealengine.com/blog/physically-based-shading-on-mobile
vec2 DFGApprox(const in vec3 normal, const in vec3 viewDir, const in float roughness) {
    float dotNV = saturate(dot(normal, viewDir));
    const vec4 c0 = vec4(-1, -0.0275, -0.572, 0.022);
    const vec4 c1 = vec4(1, 0.0425, 1.04, -0.04);
    vec4 r = roughness * c0 + c1;
    float a004 = min(r.x * r.x, exp2(-9.28 * dotNV)) * r.x + r.y;
    vec2 fab = vec2(-1.04, 1.04) * a004 + r.zw;
    return fab;
}

// Fdez-Ag\xFCera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
void computeMultiscattering(const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter) {
    vec2 fab = DFGApprox(normal, viewDir, roughness);
    vec3 FssEss = specularColor * fab.x + specularF90 * fab.y;
    float Ess = fab.x + fab.y;
    float Ems = 1.0 - Ess;
    vec3 Favg = specularColor + (1.0 - specularColor) * 0.047619; // 1/21
    vec3 Fms = FssEss * Favg / (1.0 - Ems * Favg);
    singleScatter += FssEss;
    multiScatter += Fms * Ems;
}

void RE_Direct_Physical(const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
    float dotNL = saturate(dot(geometry.normal, directLight.direction));
    vec3 irradiance = dotNL * directLight.color;
    reflectedLight.directSpecular += irradiance * BRDF_GGX(directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness);
    reflectedLight.directDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
}

void RE_IndirectDiffuse_Physical(const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
}

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
    // Both indirect specular and indirect diffuse light accumulate here
    vec3 singleScattering = vec3(0.0);
    vec3 multiScattering = vec3(0.0);
    vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
    computeMultiscattering(geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering);
    vec3 diffuse = material.diffuseColor * (1.0 - ( singleScattering + multiScattering));
    reflectedLight.indirectSpecular += radiance * singleScattering;
    reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
    reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
`;var da=`
varying vec3 vNormal;
`;var ma=`
vec4 readFromTexture(const in sampler2D tex, const in float i, const in vec2 dim) {
    float x = intMod(i, dim.x);
    float y = floor(intDiv(i, dim.x));
    vec2 uv = (vec2(x, y) + 0.5) / dim;
    return texture2D(tex, uv);
}

vec4 readFromTexture(const in sampler2D tex, const in int i, const in vec2 dim) {
    int x = imod(i, int(dim.x));
    int y = i / int(dim.x);
    vec2 uv = (vec2(x, y) + 0.5) / dim;
    return texture2D(tex, uv);
}
`;var pa=`
    // rgbaToFloat adapted from https://github.com/ihmeuw/glsl-rgba-to-float
    // BSD 3-Clause License
    //
    // Copyright (c) 2019, Institute for Health Metrics and Evaluation All rights reserved.
    // Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:
    //  - Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
    //  - Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
    //  - Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.
    //
    // THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES,
    // INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.
    // IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY,
    // OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA,
    // OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
    // OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED
    // OF THE POSSIBILITY OF SUCH DAMAGE.

    ivec4 floatsToBytes(vec4 inputFloats, bool littleEndian) {
        ivec4 bytes = ivec4(inputFloats * 255.0);
        return (
            littleEndian
                ? bytes.abgr
                : bytes
        );
    }

    // Break the four bytes down into an array of 32 bits.
    void bytesToBits(const in ivec4 bytes, out bool bits[32]) {
        for (int channelIndex = 0; channelIndex < 4; ++channelIndex) {
            float acc = float(bytes[channelIndex]);
            for (int indexInByte = 7; indexInByte >= 0; --indexInByte) {
                float powerOfTwo = exp2(float(indexInByte));
                bool bit = acc >= powerOfTwo;
                bits[channelIndex * 8 + (7 - indexInByte)] = bit;
                acc = mod(acc, powerOfTwo);
            }
        }
    }

    // Compute the exponent of the 32-bit float.
    float getExponent(bool bits[32]) {
        const int startIndex = 1;
        const int bitStringLength = 8;
        const int endBeforeIndex = startIndex + bitStringLength;
        float acc = 0.0;
        int pow2 = bitStringLength - 1;
        for (int bitIndex = startIndex; bitIndex < endBeforeIndex; ++bitIndex) {
            acc += float(bits[bitIndex]) * exp2(float(pow2--));
        }
        return acc;
    }

    // Compute the mantissa of the 32-bit float.
    float getMantissa(bool bits[32], bool subnormal) {
        const int startIndex = 9;
        const int bitStringLength = 23;
        const int endBeforeIndex = startIndex + bitStringLength;
        // Leading/implicit/hidden bit convention:
        // If the number is not subnormal (with exponent 0), we add a leading 1 digit.
        float acc = float(!subnormal) * exp2(float(bitStringLength));
        int pow2 = bitStringLength - 1;
        for (int bitIndex = startIndex; bitIndex < endBeforeIndex; ++bitIndex) {
            acc += float(bits[bitIndex]) * exp2(float(pow2--));
        }
        return acc;
    }

    // Parse the float from its 32 bits.
    float bitsToFloat(bool bits[32]) {
        float signBit = float(bits[0]) * -2.0 + 1.0;
        float exponent = getExponent(bits);
        bool subnormal = abs(exponent - 0.0) < 0.01;
        float mantissa = getMantissa(bits, subnormal);
        float exponentBias = 127.0;
        return signBit * mantissa * exp2(exponent - exponentBias - 23.0);
    }

    float rgbaToFloat(vec4 texelRGBA, bool littleEndian) {
        ivec4 rgbaBytes = floatsToBytes(texelRGBA, littleEndian);
        bool bits[32];
        bytesToBits(rgbaBytes, bits);
        return bitsToFloat(bits);
    }
`;var xa=`
#if defined(dSizeType_uniform)
    uniform float uSize;
#elif defined(dSizeType_attribute)
    attribute float aSize;
#elif defined(dSizeType_instance) || defined(dSizeType_group) || defined(dSizeType_groupInstance) || defined(dSizeType_vertex) || defined(dSizeType_vertexInstance)
    uniform vec2 uSizeTexDim;
    uniform sampler2D tSize;
#endif

uniform float uSizeFactor;
`;var ha=`
vec4 texture3dFrom1dTrilinear(const in sampler2D tex, const in vec3 pos, const in vec3 gridDim, const in vec2 texDim, const in float offset) {
    float gdYZ = gridDim.z * gridDim.y;
    float gdZ = gridDim.z;
    vec3 p0 = floor(pos * gridDim);
    vec3 p1 = ceil(pos * gridDim);
    vec3 pd = (pos * gridDim - p0) / (p1 - p0);
    vec4 s000 = readFromTexture(tex, offset + p0.z + p0.y * gdZ + p0.x * gdYZ, texDim);
    vec4 s100 = readFromTexture(tex, offset + p0.z + p0.y * gdZ + p1.x * gdYZ, texDim);
    vec4 s001 = readFromTexture(tex, offset + p1.z + p0.y * gdZ + p0.x * gdYZ, texDim);
    vec4 s101 = readFromTexture(tex, offset + p1.z + p0.y * gdZ + p1.x * gdYZ, texDim);
    vec4 s010 = readFromTexture(tex, offset + p0.z + p1.y * gdZ + p0.x * gdYZ, texDim);
    vec4 s110 = readFromTexture(tex, offset + p0.z + p1.y * gdZ + p1.x * gdYZ, texDim);
    vec4 s011 = readFromTexture(tex, offset + p1.z + p1.y * gdZ + p0.x * gdYZ, texDim);
    vec4 s111 = readFromTexture(tex, offset + p1.z + p1.y * gdZ + p1.x * gdYZ, texDim);
    vec4 s00 = mix(s000, s100, pd.x);
    vec4 s01 = mix(s001, s101, pd.x);
    vec4 s10 = mix(s010, s110, pd.x);
    vec4 s11 = mix(s011, s111, pd.x);
    vec4 s0 = mix(s00, s10, pd.y);
    vec4 s1 = mix(s01, s11, pd.y);
    return mix(s0, s1, pd.z);
}
`;var ya=`
vec4 texture3dFrom2dLinear(sampler2D tex, vec3 pos, vec3 gridDim, vec2 texDim) {
    float zSlice0 = floor(pos.z * gridDim.z);
    float column0 = intMod(zSlice0 * gridDim.x, texDim.x) / gridDim.x;
    float row0 = floor(intDiv(zSlice0 * gridDim.x, texDim.x));
    vec2 coord0 = (vec2(column0 * gridDim.x, row0 * gridDim.y) + (pos.xy * gridDim.xy)) / texDim;
    vec4 color0 = texture2D(tex, coord0);

    float zSlice1 = zSlice0 + 1.0;
    float column1 = intMod(zSlice1 * gridDim.x, texDim.x) / gridDim.x;
    float row1 = floor(intDiv(zSlice1 * gridDim.x, texDim.x));
    vec2 coord1 = (vec2(column1 * gridDim.x, row1 * gridDim.y) + (pos.xy * gridDim.xy)) / texDim;
    vec4 color1 = texture2D(tex, coord1);

    float delta0 = abs((pos.z * gridDim.z) - zSlice0);
    return mix(color0, color1, delta0);
}
`;var ga=`
vec4 texture3dFrom2dNearest(sampler2D tex, vec3 pos, vec3 gridDim, vec2 texDim) {
    float zSlice = floor(pos.z * gridDim.z + 0.5); // round to nearest z-slice
    float column = intMod(zSlice * gridDim.x, texDim.x) / gridDim.x;
    float row = floor(intDiv(zSlice * gridDim.x, texDim.x));
    vec2 coord = (vec2(column * gridDim.x, row * gridDim.y) + (pos.xy * gridDim.xy)) / texDim;
    return texture2D(tex, coord);
}
`;var va=`
#if defined(dRenderVariant_colorWboit)
    if (uRenderMask == MaskOpaque) {
        if (preFogAlpha < 1.0) {
            discard;
        }
    } else if (uRenderMask == MaskTransparent) {
        if (preFogAlpha != 1.0 && fragmentDepth < getDepth(gl_FragCoord.xy / uDrawingBufferSize)) {
            #ifdef dTransparentBackfaces_off
                if (interior) discard;
            #endif
            float alpha = gl_FragColor.a;
            float wboitWeight = alpha * clamp(pow(1.0 - fragmentDepth, 2.0), 0.01, 1.0);
            gl_FragColor = vec4(gl_FragColor.rgb * alpha * wboitWeight, alpha);
            // extra alpha is to handle pre-multiplied alpha
            #ifndef dGeometryType_directVolume
                gl_FragData[1] = vec4((uTransparentBackground ? alpha : 1.0) * alpha * wboitWeight);
            #else
                gl_FragData[1] = vec4(alpha * alpha * wboitWeight);
            #endif
        } else {
            discard;
        }
    }
#endif
`;var _a=`
#if defined(dRenderVariant_colorDpoit)
    if (uRenderMask == MaskOpaque) {
        if (preFogAlpha < 1.0) {
            discard;
        }
    } else if (uRenderMask == MaskTransparent) {
        vec2 coords = gl_FragCoord.xy / uDrawingBufferSize;
        if (preFogAlpha != 1.0 && fragmentDepth < getDepth(coords)) {
            #ifdef dTransparentBackfaces_off
                if (interior) discard;
            #endif

            // adapted from https://github.com/tsherif/webgl2examples
            // The MIT License, Copyright 2017 Tarek Sherif, Shuai Shao

            vec2 lastDepth = texture2D(tDpoitDepth, coords).rg;
            vec4 lastFrontColor = texture2D(tDpoitFrontColor, coords);

            vec4 fragColor = gl_FragColor;

            // depth value always increases
            // so we can use MAX blend equation
            gl_FragData[2].rg = vec2(-MAX_DPOIT_DEPTH);

            // front color always increases
            // so we can use MAX blend equation
            gl_FragColor = lastFrontColor;

            // back color is separately blend afterwards each pass
            gl_FragData[1] = vec4(0.0);

            float nearestDepth = -lastDepth.x;
            float furthestDepth = lastDepth.y;
            float alphaMultiplier = 1.0 - lastFrontColor.a;

            if (fragmentDepth < nearestDepth || fragmentDepth > furthestDepth) {
                // Skip this depth since it's been peeled.
                return;
            }

            if (fragmentDepth > nearestDepth && fragmentDepth < furthestDepth) {
                // This needs to be peeled.
                // The ones remaining after MAX blended for
                // all need-to-peel will be peeled next pass.
                gl_FragData[2].rg = vec2(-fragmentDepth, fragmentDepth);
                return;
            }

            // write to back and front color buffer
            if (fragmentDepth == nearestDepth) {
                gl_FragColor.rgb += fragColor.rgb * fragColor.a * alphaMultiplier;
                gl_FragColor.a = 1.0 - alphaMultiplier * (1.0 - fragColor.a);
            } else {
                gl_FragData[1] += fragColor;
            }

        } else {
            discard;
        }
    }
#endif
`;var ba=`
precision highp float;
precision highp int;

#include common
#include read_from_texture
#include common_vert_params
#include color_vert_params
#include size_vert_params
#include common_clip
#include common_animation

uniform float uPixelRatio;
uniform vec4 uViewport;

attribute vec3 aPosition;
attribute mat4 aTransform;
attribute float aInstance;
attribute float aGroup;

void main(){
    int vertexId = VertexID;

    #include assign_group
    #include assign_color_varying
    #include assign_marker_varying
    #include assign_clipping_varying
    #include assign_position
    #include assign_size

    #ifdef dPointSizeAttenuation
        gl_PointSize = size * uPixelRatio * ((uViewport.w / 2.0) / -mvPosition.z) * 5.0;
    #else
        gl_PointSize = size * uPixelRatio;
    #endif
    gl_PointSize = max(1.0, gl_PointSize);

    gl_Position = uProjection * mvPosition;

    #include clip_instance
}
`;var Ta=`
precision highp float;
precision highp int;

#include common
#include common_frag_params
#include color_frag_params
#include common_clip

const vec2 center = vec2(0.5);
const float radius = 0.5;

void main(){
    #include fade_lod
    #include clip_pixel

    float fragmentDepth = gl_FragCoord.z;
    #include assign_material_color

    #if defined(dPointStyle_circle)
        float dist = distance(gl_PointCoord, center);
        if (dist > radius) discard;
    #elif defined(dPointStyle_fuzzy)
        float dist = distance(gl_PointCoord, center);
        float fuzzyAlpha = 1.0 - smoothstep(0.0, radius, dist);
        if (fuzzyAlpha < 0.0001) discard;
    #endif

    #if defined(dPointStyle_fuzzy) && (defined(dRenderVariant_color) || defined(dRenderVariant_tracing) || defined(dRenderVariant_marking))
        material.a *= fuzzyAlpha;
    #endif

    #include check_transparency

    #if defined(dRenderVariant_pick)
        #include check_picking_alpha
        #ifdef requiredDrawBuffers
            gl_FragColor = vObject;
            gl_FragData[1] = vInstance;
            gl_FragData[2] = vGroup;
            gl_FragData[3] = packDepthToRGBA(fragmentDepth);
        #else
            gl_FragColor = vColor;
        #endif
    #elif defined(dRenderVariant_depth)
        gl_FragColor = material;
    #elif defined(dRenderVariant_marking)
        #include apply_marking
        gl_FragColor = material;
    #elif defined(dRenderVariant_emissive)
        gl_FragColor = material;
    #elif defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
        gl_FragColor = material;
        #include apply_marker_color

        #if defined(dRenderVariant_color)
            #include apply_fog
            #include wboit_write
            #include dpoit_write
        #elif defined(dRenderVariant_tracing)
            gl_FragData[1] = vec4(normalize(vViewPosition), emissive);
            gl_FragData[2] = vec4(material.rgb, uDensity);
        #endif
    #endif
}
`;var Ea=`
precision highp float;
precision highp int;

#include common
#include read_from_texture
#include common_vert_params
#include color_vert_params
#include size_vert_params
#include common_clip
#include common_animation

uniform mat4 uModelView;
uniform mat4 uInvProjection;
uniform float uIsOrtho;
uniform bool uIsAsymmetricProjection;

uniform vec2 uTexDim;
uniform sampler2D tPositionGroup;

attribute mat4 aTransform;
attribute float aInstance;

varying float vRadius;
varying vec3 vPoint;
varying vec3 vPointViewPosition;

/**
 * Bounding rectangle of a clipped, perspective-projected 3D Sphere.
 * Michael Mara, Morgan McGuire. 2013
 *
 * Specialization by Arseny Kapoulkine, MIT License Copyright (c) 2018
 * https://github.com/zeux/niagara
 *
 * Only works for for symmetric projections.
 */
void sphereProjection(const in vec3 p, const in float r, const in vec2 mapping) {
    vec3 pr = p * r;
    float pzr2 = p.z * p.z - r * r;

    float vx = sqrt(p.x * p.x + pzr2);
    float minx = ((vx * p.x - pr.z) / (vx * p.z + pr.x)) * uProjection[0][0];
    float maxx = ((vx * p.x + pr.z) / (vx * p.z - pr.x)) * uProjection[0][0];

    float vy = sqrt(p.y * p.y + pzr2);
    float miny = ((vy * p.y - pr.z) / (vy * p.z + pr.y)) * uProjection[1][1];
    float maxy = ((vy * p.y + pr.z) / (vy * p.z - pr.y)) * uProjection[1][1];

    gl_Position.xy = vec2(maxx + minx, maxy + miny) * -0.5;
    gl_Position.xy -= mapping * vec2(maxx - minx, maxy - miny) * 0.5;
    gl_Position.xy *= gl_Position.w;
}

const mat4 D = mat4(
    1.0, 0.0, 0.0, 0.0,
    0.0, 1.0, 0.0, 0.0,
    0.0, 0.0, 1.0, 0.0,
    0.0, 0.0, 0.0, -1.0
);

/**
 * Compute point size and center using the technique described in:
 * "GPU-Based Ray-Casting of Quadratic Surfaces" http://dl.acm.org/citation.cfm?id=2386396
 * by Christian Sigg, Tim Weyrich, Mario Botsch, Markus Gross.
 */
void quadraticProjection(const in vec3 position, const in float radius, const in vec2 mapping, const in mat4 transform) {
    vec2 xbc, ybc;

    mat4 T = mat4(
        radius, 0.0, 0.0, 0.0,
        0.0, radius, 0.0, 0.0,
        0.0, 0.0, radius, 0.0,
        position.x, position.y, position.z, 1.0
    );

    mat4 R = transpose4(uProjection * uModelView * transform * T);
    float A = dot(R[3], D * R[3]);
    float B = -2.0 * dot(R[0], D * R[3]);
    float C = dot(R[0], D * R[0]);
    xbc[0] = (-B - sqrt(B * B - 4.0 * A * C)) / (2.0 * A);
    xbc[1] = (-B + sqrt(B * B - 4.0 * A * C)) / (2.0 * A);
    float sx = abs(xbc[0] - xbc[1]) * 0.5;

    A = dot(R[3], D * R[3]);
    B = -2.0 * dot(R[1], D * R[3]);
    C = dot(R[1], D * R[1]);
    ybc[0] = (-B - sqrt(B * B - 4.0 * A * C)) / (2.0 * A);
    ybc[1] = (-B + sqrt(B * B - 4.0 * A * C)) / (2.0 * A);
    float sy = abs(ybc[0] - ybc[1]) * 0.5;

    gl_Position.xy = vec2(0.5 * (xbc.x + xbc.y), 0.5 * (ybc.x + ybc.y));
    gl_Position.xy -= mapping * vec2(sx, sy);
    gl_Position.xy *= gl_Position.w;
}

void main(void){
    vec2 mapping = vec2(1.0, 1.0); // vertices 2 and 5
    #if __VERSION__ == 100
        int m = imod(VertexID, 6);
    #else
        int m = VertexID % 6;
    #endif
    if (m == 0) {
        mapping = vec2(-1.0, 1.0);
    } else if (m == 1 || m == 3) {
        mapping = vec2(-1.0, -1.0);
    } else if (m == 4) {
        mapping = vec2(1.0, -1.0);
    }

    int vertexId = VertexID / 6;

    vec4 positionGroup = readFromTexture(tPositionGroup, vertexId, uTexDim);
    vec3 position = positionGroup.rgb;
    float group = positionGroup.a;

    position = applyWiggle(position, group, aInstance);
    mat4 transform = applyTumble(aTransform, aInstance, float(uObjectId));

    #include assign_color_varying
    #include assign_marker_varying
    #include assign_clipping_varying
    #include assign_size

    vRadius = size * uModelScale;

    vec4 position4 = vec4(position, 1.0);
    vModelPosition = (uModel * transform * position4).xyz; // for clipping in frag shader

    float d;
    if (uLod.w != 0.0 && (uLod.x != 0.0 || uLod.y != 0.0)) {
        // members of a merged item can have different scales for the same lod level (sphere-count dependent)
        #if defined(dSegmented)
            float lodScale = uLodLevel == 0 ? aSegmentLod.x : (uLodLevel == 1 ? aSegmentLod.y : (uLodLevel == 2 ? aSegmentLod.z : aSegmentLod.w));
        #else
            float lodScale = uLod.w;
        #endif
        if (uModelScale != 1.0) {
            vRadius *= lodScale;
        } else {
            d = (dot(uCameraPlane.xyz, vModelPosition) + uCameraPlane.w) / uModelScale;
            float f = min(
                smoothstep(uLod.x, uLod.x + uLod.z, d),
                1.0 - smoothstep(uLod.y - uLod.z, uLod.y, d)
            ) * lodScale;
            vRadius *= f;
        }
    }

    vec4 mvPosition = uModelView * transform * position4;

    #ifdef dApproximate
        vec4 mvCorner = vec4(mvPosition.xyz, 1.0);
        mvCorner.xy += mapping * vRadius;
        gl_Position = uProjection * mvCorner;
    #else
        if (uIsOrtho == 1.0) {
            vec4 mvCorner = vec4(mvPosition.xyz, 1.0);
            mvCorner.xy += mapping * vRadius;
            gl_Position = uProjection * mvCorner;
        } else if (uIsAsymmetricProjection) {
            gl_Position = uProjection * vec4(mvPosition.xyz, 1.0);
            quadraticProjection(position, vRadius / uModelScale, mapping, transform);
        } else {
            gl_Position = uProjection * vec4(mvPosition.xyz, 1.0);
            sphereProjection(mvPosition.xyz, vRadius, mapping);
        }
    #endif

    vec4 vPoint4 = uInvProjection * gl_Position;
    vPoint = vPoint4.xyz / vPoint4.w;
    vPointViewPosition = -mvPosition.xyz / mvPosition.w;

    if (gl_Position.z < -gl_Position.w) {
        mvPosition.z -= 2.0 * vRadius; // avoid clipping
        gl_Position.z = (uProjection * vec4(mvPosition.xyz, 1.0)).z;
    }

    if (uModelScale == 1.0) {
        if (uLod.w != 0.0 && (uLod.x != 0.0 || uLod.y != 0.0)) {
            if (d < uLod.x || d > uLod.y) {
                // move out of [ -w, +w ] to 'discard' in vert shader
                gl_Position.z = 2.0 * gl_Position.w;
            }
        }
    }

    #if defined(dClipPrimitive) && !defined(dClipVariant_instance) && dClipObjectCount != 0
        if (clipTest(vModelPosition / uModelScale)) {
            // move out of [ -w, +w ] to 'discard' in vert shader
            gl_Position.z = 2.0 * gl_Position.w;
        }
    #else
        #include clip_instance
    #endif
}
`;var Pa=`
precision highp float;
precision highp int;

#define bumpEnabled

#include common
#include common_frag_params
#include color_frag_params
#include light_frag_params
#include common_clip

uniform float uAlphaThickness;

uniform vec4 uInteriorColor;
uniform vec4 uInteriorSubstance;

varying float vRadius;
varying vec3 vPoint;
varying vec3 vPointViewPosition;

#ifdef dSolidInterior
    const bool solidInterior = true;
#else
    const bool solidInterior = false;
#endif

bool isCap = false;

bool SphereImpostor(out vec3 modelPos, out vec3 cameraPos, out vec3 cameraNormal, out bool interior, out float fragmentDepth){
    vec3 cameraSpherePos = -vPointViewPosition;

    vec3 rayOrigin = mix(vec3(0.0, 0.0, 0.0), vPoint, uIsOrtho);
    vec3 rayDirection = mix(normalize(vPoint), vec3(0.0, 0.0, 1.0), uIsOrtho);
    vec3 cameraSphereDir = mix(cameraSpherePos, rayOrigin - cameraSpherePos, uIsOrtho);

    float B = dot(rayDirection, cameraSphereDir);
    float det = B * B + vRadius * vRadius - dot(cameraSphereDir, cameraSphereDir);

    if (det < 0.0) return false;

    float sqrtDet = sqrt(det);
    float posT = mix(B + sqrtDet, B - sqrtDet, uIsOrtho);
    float negT = mix(B - sqrtDet, B + sqrtDet, uIsOrtho);

    #if defined(dRenderVariant_depth)
        if (uDepthBack) {
            // back-depth pass wants the farthest point that is not clipped
            cameraPos = rayDirection * posT + rayOrigin;
            modelPos = (uInvView * vec4(cameraPos, 1.0)).xyz;
            cameraNormal = -normalize(cameraPos - cameraSpherePos);
            interior = true;
            #if defined(dSolidInterior) && !defined(dClipPrimitive) && defined(dClipVariant_pixel) && dClipObjectCount != 0
                vec3 frontModelPos = (uInvView * vec4(rayDirection * negT + rayOrigin, 1.0)).xyz;
                float s = clipExit(modelPos / uModelScale, frontModelPos / uModelScale, 0.0);
                if (s < 0.0) return false;
                if (s > 0.0) {
                    cameraPos = rayDirection * mix(posT, negT, s) + rayOrigin;
                    modelPos = (uInvView * vec4(cameraPos, 1.0)).xyz;
                    cameraNormal = -normalize(clipNormal(modelPos / uModelScale) * mat3(uInvView));
                    isCap = true;
                }
            #endif
            fragmentDepth = calcDepth(cameraPos);
            return fragmentDepth > 0.0;
        }
    #endif

    cameraPos = rayDirection * negT + rayOrigin;
    modelPos = (uInvView * vec4(cameraPos, 1.0)).xyz;
    fragmentDepth = calcDepth(cameraPos);
    float frontDepth = fragmentDepth;
    vec3 frontModelPos = modelPos;

    bool objectClipped = false;

    #if !defined(dClipPrimitive) && defined(dClipVariant_pixel) && dClipObjectCount != 0
        if (clipTest(modelPos / uModelScale)) {
            objectClipped = true;
            fragmentDepth = -1.0;
        }
    #endif

    if (fragmentDepth > 0.0) {
        cameraNormal = normalize(cameraPos - cameraSpherePos);
        interior = false;
        return true;
    } else if (uDoubleSided || solidInterior) {
        cameraPos = rayDirection * posT + rayOrigin;
        modelPos = (uInvView * vec4(cameraPos, 1.0)).xyz;
        fragmentDepth = calcDepth(cameraPos);
        cameraNormal = -normalize(cameraPos - cameraSpherePos);
        interior = true;
        if (fragmentDepth > 0.0) {
            #ifdef dSolidInterior
                float nearT = - (uNear + rayOrigin.z) / rayDirection.z;
                float sNear = frontDepth > 0.0 ? 0.0 : clamp((nearT - negT) / (posT - negT), 0.0, 1.0);
                #if !defined(dClipPrimitive) && defined(dClipVariant_pixel) && dClipObjectCount != 0
                    float sCap = clipExit(frontModelPos / uModelScale, modelPos / uModelScale, sNear);
                    if (sCap < 0.0) return false;
                #else
                    float sCap = sNear;
                #endif
                if (sCap == sNear && frontDepth <= 0.0) {
                    fragmentDepth = 0.0 + (0.0000001 / vRadius);
                    cameraNormal = -mix(normalize(vPoint), vec3(0.0, 0.0, -1.0), uIsOrtho);
                    cameraPos = rayDirection * nearT + rayOrigin;
                    modelPos = (uInvView * vec4(cameraPos, 1.0)).xyz;
                }
                #if !defined(dClipPrimitive) && defined(dClipVariant_pixel) && dClipObjectCount != 0
                    else {
                        cameraPos = rayDirection * mix(negT, posT, sCap) + rayOrigin;
                        modelPos = (uInvView * vec4(cameraPos, 1.0)).xyz;
                        fragmentDepth = calcDepth(cameraPos) + (0.0000001 / vRadius);
                        cameraNormal = -normalize(clipNormal(modelPos / uModelScale) * mat3(uInvView));
                        isCap = true;
                    }
                #endif
            #endif
            return true;
        }
    }

    return false;
}

void main(void){
    vec3 cameraNormal;
    float fragmentDepth;

    #ifdef dApproximate
        vec3 pointDir = -vPointViewPosition - vPoint;
        if (dot(pointDir, pointDir) > vRadius * vRadius) discard;
        vec3 vViewPosition = -vPointViewPosition;
        fragmentDepth = gl_FragCoord.z;
        #if !defined(dIgnoreLight) || defined(dXrayShaded) || defined(dRenderVariant_tracing)
            pointDir.z -= cos(length(pointDir)) * vRadius * 0.5;
            cameraNormal = -normalize(pointDir);
        #endif
        interior = false;
    #else
        vec3 modelPos;
        vec3 cameraPos;
        bool hit = SphereImpostor(modelPos, cameraPos, cameraNormal, interior, fragmentDepth);
        if (!hit) discard;

        if (fragmentDepth < 0.0) discard;
        if (fragmentDepth > 1.0) discard;

        gl_FragDepthEXT = fragmentDepth;

        vec3 vModelPosition = modelPos;
        vec3 vViewPosition = cameraPos;
    #endif

    #include fade_lod
    #if !defined(dClipPrimitive) && defined(dClipVariant_pixel) && dClipObjectCount != 0
        if (!isCap) {
            #include clip_pixel
        }
    #endif

    #ifdef dNeedsNormal
        vec3 normal = -cameraNormal;
    #endif

    #include assign_material_color

    #if defined(dRenderVariant_color) || defined(dRenderVariant_tracing) || defined(dRenderVariant_marking)
        #if defined(dRenderVariant_marking)
        if (material.a < 1.0 && uAlphaThickness > 0.0) {
        #else
        if (uRenderMask == MaskTransparent && uAlphaThickness > 0.0) {
        #endif
            material.a *= min(1.0, vRadius / (uAlphaThickness * uModelScale));
        }
    #endif

    #include check_transparency

    #if defined(dRenderVariant_pick)
        #include check_picking_alpha
        #ifdef requiredDrawBuffers
            gl_FragColor = vObject;
            gl_FragData[1] = vInstance;
            gl_FragData[2] = vGroup;
            gl_FragData[3] = packDepthToRGBA(fragmentDepth);
        #else
            gl_FragColor = vColor;
        #endif
    #elif defined(dRenderVariant_depth)
        gl_FragColor = material;
    #elif defined(dRenderVariant_marking)
        #include apply_marking
        gl_FragColor = material;
    #elif defined(dRenderVariant_emissive)
        gl_FragColor = material;
    #elif defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
        #include apply_interior_color
        #include apply_light_color
        #include apply_marker_color

        #if defined(dRenderVariant_color)
            #include apply_fog
            #include wboit_write
            #include dpoit_write
        #elif defined(dRenderVariant_tracing)
            gl_FragData[1] = vec4(normal, emissive);
            gl_FragData[2] = vec4(material.rgb, uDensity);
        #endif
    #endif
}
`;var Ca=`
precision highp float;
precision highp int;

#include common
#include read_from_texture
#include common_vert_params
#include color_vert_params
#include size_vert_params
#include common_clip
#include common_animation

uniform mat4 uModelView;

attribute mat4 aTransform;
attribute float aInstance;
attribute float aGroup;

attribute vec3 aMapping;
attribute vec3 aStart;
attribute vec3 aEnd;
attribute float aScale;
attribute float aCap;
attribute float aColorMode;

varying mat4 vTransform;
varying vec3 vStart;
varying vec3 vEnd;
varying float vSize;
varying float vCap;

uniform float uIsOrtho;
uniform vec3 uCameraDir;

void main() {
    int vertexId = VertexID;

    #include assign_group
    #include assign_color_varying
    #include assign_marker_varying
    #include assign_clipping_varying
    #include assign_size

    mat4 transform = applyTumble(aTransform, aInstance, float(uObjectId));
    vec3 wigStart = applyWiggle(aStart, aGroup, aInstance);
    vec3 wigEnd = applyWiggle(aEnd, aGroup, aInstance);
    mat4 modelTransform = uModel * transform;

    vTransform = modelTransform;
    vStart = (modelTransform * vec4(wigStart, 1.0)).xyz;
    vEnd = (modelTransform * vec4(wigEnd, 1.0)).xyz;
    vSize = size * aScale * uModelScale;
    vCap = aCap;

    vModelPosition = (vStart + vEnd) * 0.5;
    vec3 camDir = -mix(normalize(vModelPosition - uCameraPosition), uCameraDir, uIsOrtho);
    vec3 dir = vEnd - vStart;
    float f = aMapping.x > 0.0 ? 1.0 : 0.0;
    // ensure cylinder 'dir' is pointing towards the camera
    if(dot(camDir, dir) < 0.0) {
        dir = -dir;
        f = 1.0 - f;
    }

    vec3 left = cross(camDir, dir);
    vec3 up = cross(left, dir);
    left = vSize * normalize(left);
    up = vSize * normalize(up);

    // move vertex in object-space from center to corner
    vModelPosition += aMapping.x * dir + aMapping.y * left + aMapping.z * up;

    vec4 mvPosition = uView * vec4(vModelPosition, 1.0);
    vViewPosition = mvPosition.xyz;
    gl_Position = uProjection * mvPosition;

    if (gl_Position.z < -gl_Position.w) {
        mvPosition.z -= 2.0 * (length(vEnd - vStart) + vSize); // avoid clipping
        gl_Position.z = (uProjection * mvPosition).z;
    }

    #if defined(dDualColor) && defined(dRenderVariant_color) && (defined(dColorType_group) || defined(dColorType_groupInstance))
        // dual-color mixing
        // - for aColorMode between 0 and 1 use aColorMode to interpolate
        // - for aColorMode == 2 do nothing, i.e., use vColor
        // - for aColorMode == 3 use position on cylinder axis to interpolate
        if (aColorMode <= 1.0){
            vColor.rgb = mix(vColor.rgb, color2.rgb, aColorMode);
        } else if (aColorMode == 3.0) {
            vColor.rgb = mix(vColor.rgb, color2.rgb, mix(-0.25, 1.25, f / 1.5));
        }
    #endif

    #include clip_instance
}
`;var Ia=`
precision highp float;
precision highp int;

#define bumpEnabled

uniform mat4 uView;

varying mat4 vTransform;
varying vec3 vStart;
varying vec3 vEnd;
varying float vSize;
varying float vCap;

uniform vec3 uCameraDir;
uniform vec3 uCameraPosition;

uniform vec4 uInteriorColor;
uniform vec4 uInteriorSubstance;

#include common
#include common_frag_params
#include color_frag_params
#include light_frag_params
#include common_clip

#ifdef dSolidInterior
    const bool solidInterior = true;
#else
    const bool solidInterior = false;
#endif

bool isCap = false;

#ifdef dSolidInterior
    bool solidInteriorCap(
        in vec3 rayOrigin, in vec3 rayDir, in float frontT, in float t,
        in float frontDepth, in bool objectClipped, in vec3 frontModelPosition,
        inout vec3 cameraNormal, inout vec3 modelPosition, inout vec3 viewPosition, inout float fragmentDepth
    ){
        vec3 cameraRayOrigin = (uView * vec4(rayOrigin, 1.0)).xyz;
        vec3 cameraRayDir = (uView * vec4(rayDir, 0.0)).xyz;
        float nearT = - (uNear + cameraRayOrigin.z) / cameraRayDir.z;
        float sNear = frontDepth > 0.0 ? 0.0 : clamp((nearT - frontT) / (t - frontT), 0.0, 1.0);
        #if defined(dClipVariant_pixel) && dClipObjectCount != 0
            float sCap = objectClipped || frontDepth <= 0.0 ? clipExit(frontModelPosition / uModelScale, modelPosition / uModelScale, sNear) : sNear;
            if (sCap < 0.0) return false;
        #else
            float sCap = sNear;
        #endif
        if (sCap == sNear && frontDepth <= 0.0) {
            fragmentDepth = 0.0 + (0.0000002 / vSize);
            cameraNormal = -rayDir;
            viewPosition = cameraRayOrigin + nearT * cameraRayDir;
            modelPosition = (uInvView * vec4(viewPosition, 1.0)).xyz;
        }
        #if defined(dClipVariant_pixel) && dClipObjectCount != 0
            else if (objectClipped || frontDepth <= 0.0) {
                modelPosition = mix(frontModelPosition, modelPosition, sCap);
                viewPosition = (uView * vec4(modelPosition, 1.0)).xyz;
                fragmentDepth = calcDepth(viewPosition) + (0.0000002 / vSize);
                cameraNormal = -clipNormal(modelPosition / uModelScale);
                isCap = true;
            }
        #endif
        return true;
    }

    // back-depth pass: move the exit point towards the entry until it is not clipped
    bool solidInteriorBackCap(in vec3 entryPosition, inout vec3 cameraNormal, inout vec3 modelPosition, inout vec3 viewPosition, inout float fragmentDepth) {
        #if defined(dClipVariant_pixel) && dClipObjectCount != 0
            float s = clipExit(modelPosition / uModelScale, entryPosition / uModelScale, 0.0);
            if (s < 0.0) return false;
            if (s > 0.0) {
                modelPosition = mix(modelPosition, entryPosition, s);
                viewPosition = (uView * vec4(modelPosition, 1.0)).xyz;
                fragmentDepth = calcDepth(viewPosition);
                cameraNormal = -clipNormal(modelPosition / uModelScale);
                isCap = true;
            }
        #endif
        return fragmentDepth > 0.0;
    }
#endif

// adapted from https://www.shadertoy.com/view/4lcSRn
// The MIT License, Copyright 2016 Inigo Quilez
bool CylinderImpostor(
    in vec3 rayOrigin, in vec3 rayDir,
    in vec3 start, in vec3 end, in float radius,
    out vec3 cameraNormal, out bool interior,
    out vec3 modelPosition, out vec3 viewPosition, out float fragmentDepth
){
    vec3 ba = end - start;
    vec3 oc = rayOrigin - start;

    float baba = dot(ba, ba);
    float bard = dot(ba, rayDir);
    float baoc = dot(ba, oc);

    float k2 = baba - bard * bard;
    float k1 = baba * dot(oc, rayDir) - baoc * bard;
    float k0 = baba * dot(oc, oc) - baoc * baoc - radius * radius * baba;

    float h = k1 * k1 - k2 * k0;
    if (h < 0.0) return false;

    bool topCap = (vCap > 0.9 && vCap < 1.1) || vCap >= 2.9;
    bool bottomCap = (vCap > 1.9 && vCap < 2.1) || vCap >= 2.9;

    #ifdef dSolidInterior
        bool topInterior = !topCap;
        bool bottomInterior = !bottomCap;
        topCap = true;
        bottomCap = true;
    #else
        bool topInterior = false;
        bool bottomInterior = false;
    #endif

    bool clipped = false;
    bool objectClipped = false;
    float frontT = 0.0;
    float frontDepth = 1.0;
    vec3 frontModelPosition = rayOrigin;

    #if defined(dRenderVariant_depth)
        // back-depth pass wants the farthest intersection
        bool depthBack = uDepthBack;
    #else
        bool depthBack = false;
    #endif

    // body outside
    h = sqrt(h);
    float t = (-k1 - h) / k2;
    float y = baoc + t * bard;
    #ifdef dSolidInterior
        // entry into the closed cylinder: body entry clamped to the end-cap slab
        vec3 entryPosition = rayOrigin + (abs(bard) > 0.0 ? max(t, min(-baoc / bard, (baba - baoc) / bard)) : t) * rayDir;
    #endif
    if (!depthBack && y > 0.0 && y < baba) {
        interior = false;
        cameraNormal = (oc + t * rayDir - ba * y / baba) / radius;
        modelPosition = rayOrigin + t * rayDir;
        viewPosition = (uView * vec4(modelPosition, 1.0)).xyz;
        fragmentDepth = calcDepth(viewPosition);
        frontT = t;
        frontDepth = fragmentDepth;
        frontModelPosition = modelPosition;
        #if defined(dClipVariant_pixel) && dClipObjectCount != 0
            if (clipTest(modelPosition / uModelScale)) {
                objectClipped = true;
                fragmentDepth = -1.0;
            }
        #endif
        if (fragmentDepth > 0.0) return true;
        clipped = true;
    }

    if (!clipped && !depthBack) {
        if (topCap && y < 0.0) {
            // top cap
            t = -baoc / bard;
            if (abs(k1 + k2 * t) < h) {
                interior = topInterior;
                cameraNormal = -ba / baba;
                modelPosition = rayOrigin + t * rayDir;
                viewPosition = (uView * vec4(modelPosition, 1.0)).xyz;
                fragmentDepth = calcDepth(viewPosition);
                frontT = t;
                frontDepth = fragmentDepth;
                frontModelPosition = modelPosition;
                #if defined(dClipVariant_pixel) && dClipObjectCount != 0
                    if (clipTest(modelPosition / uModelScale)) {
                        objectClipped = true;
                        fragmentDepth = -1.0;
                    }
                #endif
                if (fragmentDepth > 0.0) {
                    #ifdef dSolidInterior
                        if (interior) cameraNormal = -rayDir;
                    #endif
                    #if defined(dClipVariant_pixel) && dClipObjectCount != 0
                        return true;
                    #else
                        return !interior;
                    #endif
                }
            }
        } else if (bottomCap && y >= 0.0) {
            // bottom cap
            t = (baba - baoc) / bard;
            if (abs(k1 + k2 * t) < h) {
                interior = bottomInterior;
                cameraNormal = ba / baba;
                modelPosition = rayOrigin + t * rayDir;
                viewPosition = (uView * vec4(modelPosition, 1.0)).xyz;
                fragmentDepth = calcDepth(viewPosition);
                frontT = t;
                frontDepth = fragmentDepth;
                frontModelPosition = modelPosition;
                #if defined(dClipVariant_pixel) && dClipObjectCount != 0
                    if (clipTest(modelPosition / uModelScale)) {
                        objectClipped = true;
                        fragmentDepth = -1.0;
                    }
                #endif
                if (fragmentDepth > 0.0) {
                    #ifdef dSolidInterior
                        if (interior) cameraNormal = -rayDir;
                    #endif
                    #if defined(dClipVariant_pixel) && dClipObjectCount != 0
                        return true;
                    #else
                        return !interior;
                    #endif
                }
            }
        }
    }

    if (uDoubleSided || solidInterior || depthBack) {
        // body inside
        h = -h;
        t = (-k1 - h) / k2;
        y = baoc + t * bard;
        if (y > 0.0 && y < baba) {
            interior = true;
            cameraNormal = -(oc + t * rayDir - ba * y / baba) / radius;
            modelPosition = rayOrigin + t * rayDir;
            viewPosition = (uView * vec4(modelPosition, 1.0)).xyz;
            fragmentDepth = calcDepth(viewPosition);
            if (fragmentDepth > 0.0) {
                #ifdef dSolidInterior
                    if (depthBack) {
                        if (!solidInteriorBackCap(entryPosition, cameraNormal, modelPosition, viewPosition, fragmentDepth)) return false;
                    } else if (!solidInteriorCap(rayOrigin, rayDir, frontT, t, frontDepth, objectClipped, frontModelPosition, cameraNormal, modelPosition, viewPosition, fragmentDepth)) return false;
                #endif
                return true;
            }
        }

        if (topCap && y < 0.0) {
            // top cap
            t = -baoc / bard;
            if (abs(k1 + k2 * t) < -h) {
                interior = true;
                cameraNormal = ba / baba;
                modelPosition = rayOrigin + t * rayDir;
                viewPosition = (uView * vec4(modelPosition, 1.0)).xyz;
                fragmentDepth = calcDepth(viewPosition);
                if (fragmentDepth > 0.0) {
                    #ifdef dSolidInterior
                        if (depthBack) {
                            if (!solidInteriorBackCap(entryPosition, cameraNormal, modelPosition, viewPosition, fragmentDepth)) return false;
                        } else if (!solidInteriorCap(rayOrigin, rayDir, frontT, t, frontDepth, objectClipped, frontModelPosition, cameraNormal, modelPosition, viewPosition, fragmentDepth)) return false;
                    #endif
                    return true;
                }
            }
        } else if (bottomCap && y >= 0.0) {
            // bottom cap
            t = (baba - baoc) / bard;
            if (abs(k1 + k2 * t) < -h) {
                interior = true;
                cameraNormal = -ba / baba;
                modelPosition = rayOrigin + t * rayDir;
                viewPosition = (uView * vec4(modelPosition, 1.0)).xyz;
                fragmentDepth = calcDepth(viewPosition);
                if (fragmentDepth > 0.0) {
                    #ifdef dSolidInterior
                        if (depthBack) {
                            if (!solidInteriorBackCap(entryPosition, cameraNormal, modelPosition, viewPosition, fragmentDepth)) return false;
                        } else if (!solidInteriorCap(rayOrigin, rayDir, frontT, t, frontDepth, objectClipped, frontModelPosition, cameraNormal, modelPosition, viewPosition, fragmentDepth)) return false;
                    #endif
                    return true;
                }
            }
        }
    }

    return false;
}

void main() {
    vec3 rayOrigin = vModelPosition;
    vec3 rayDir = mix(normalize(vModelPosition - uCameraPosition), uCameraDir, uIsOrtho);

    vec3 cameraNormal;
    vec3 modelPosition;
    vec3 viewPosition;
    float fragmentDepth;
    bool hit = CylinderImpostor(rayOrigin, rayDir, vStart, vEnd, vSize, cameraNormal, interior, modelPosition, viewPosition, fragmentDepth);
    if (!hit) discard;

    if (fragmentDepth < 0.0) discard;
    if (fragmentDepth > 1.0) discard;

    gl_FragDepthEXT = fragmentDepth;

    vec3 vViewPosition = viewPosition;
    vec3 vModelPosition = modelPosition;

    #include fade_lod
    if (!isCap) {
        #include clip_pixel
    }

    #ifdef dNeedsNormal
        mat3 normalMatrix = adjoint(uView);
        vec3 normal = normalize(normalMatrix * -normalize(cameraNormal));
    #endif

    #include assign_material_color
    #include check_transparency

    #if defined(dRenderVariant_pick)
        #include check_picking_alpha
        #ifdef requiredDrawBuffers
            gl_FragColor = vObject;
            gl_FragData[1] = vInstance;
            gl_FragData[2] = vGroup;
            gl_FragData[3] = packDepthToRGBA(fragmentDepth);
        #else
            gl_FragColor = vColor;
        #endif
    #elif defined(dRenderVariant_depth)
        gl_FragColor = material;
    #elif defined(dRenderVariant_marking)
        #include apply_marking
        gl_FragColor = material;
    #elif defined(dRenderVariant_emissive)
        gl_FragColor = material;
    #elif defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
        #include apply_interior_color
        #include apply_light_color
        #include apply_marker_color

        #if defined(dRenderVariant_color)
            #include apply_fog
            #include wboit_write
            #include dpoit_write
        #elif defined(dRenderVariant_tracing)
            gl_FragData[1] = vec4(normal, emissive);
            gl_FragData[2] = vec4(material.rgb, uDensity);
        #endif
    #endif
}
`;var za=`
precision highp float;
precision highp int;

#include common
#include read_from_texture
#include common_vert_params
#include color_vert_params
#include size_vert_params
#include common_clip

uniform mat4 uModelView;

attribute vec3 aPosition;
attribute vec2 aMapping;
attribute float aDepth;
attribute vec2 aTexCoord;
attribute mat4 aTransform;
attribute float aInstance;
attribute float aGroup;

uniform float uOffsetX;
uniform float uOffsetY;
uniform float uOffsetZ;

uniform float uIsOrtho;
uniform float uPixelRatio;
uniform vec4 uViewport;
uniform mat4 uInvHeadRotation;
uniform bool uHasHeadRotation;
uniform mat4 uModelViewEye;
uniform mat4 uInvModelViewEye;
uniform bool uHasEyeCamera;

varying vec2 vTexCoord;

void main(void){
    int vertexId = VertexID;

    #include assign_group
    #include assign_color_varying
    #include assign_marker_varying
    #include assign_clipping_varying
    #include assign_size

    vTexCoord = aTexCoord;

    float scale = uModelScale;

    float offsetX = uOffsetX * scale;
    float offsetY = uOffsetY * scale;
    float offsetZ = (uOffsetZ + aDepth * 0.95) * scale;

    vec4 position4 = vec4(aPosition, 1.0);
    vec4 mvPosition = uHasEyeCamera
         ? uModelViewEye * aTransform * position4
         : uModelView * aTransform * position4;

    vModelPosition = (uModel * aTransform * position4).xyz; // for clipping in frag shader

    // TODO
    // #ifdef FIXED_SIZE
    //     if (ortho) {
    //         scale /= pixelRatio * ((uViewport.w / 2.0) / -uCameraPosition.z) * 0.1;
    //     } else {
    //         scale /= pixelRatio * ((uViewport.w / 2.0) / -mvPosition.z) * 0.1;
    //     }
    // #endif

    vec4 mvCenter = vec4(mvPosition.xyz, 1.0);

    if (vTexCoord.x == 10.0) { // indicates background plane
        // move a bit to the back, taking distance to camera into account to avoid z-fighting
        offsetZ -= 0.001 * distance(uCameraPosition, (uProjection * mvCenter).xyz);
    }

    // apply Z offset in view space
    if (!uHasEyeCamera) {
        if (uIsOrtho == 1.0) {
            mvCenter.z += offsetZ;
        } else {
            mvCenter.xyz += normalize(-mvCenter.xyz) * offsetZ;
        }
    }

    if (uHasEyeCamera) {
        mvCenter = uModelView * uInvModelViewEye * mvCenter;
    }

    // project center to clip space
    vec4 clip = uProjection * mvCenter;

    // compute corner offset in screen-space units
    vec2 cornerOffset = aMapping * size * scale;
    cornerOffset.x += offsetX;
    cornerOffset.y += offsetY;

    if (uHasHeadRotation) {
        vec3 rotatedOffset = (uInvHeadRotation * vec4(cornerOffset, 0.0, 0.0)).xyz;
        clip += uProjection * vec4(rotatedOffset, 0.0);
    } else {
        // apply offset in clip space to avoid perspective distortion on the quad
        clip.xy += vec2(uProjection[0][0], uProjection[1][1]) * cornerOffset;
    }

    gl_Position = clip;

    vViewPosition = -mvCenter.xyz;

    #include clip_instance
}
`;var Aa=`
precision highp float;
precision highp int;

#include common
#include common_frag_params
#include color_frag_params
#include common_clip

uniform sampler2D tFont;

uniform vec3 uBorderColor;
uniform float uBorderWidth;
uniform vec3 uBackgroundColor;
uniform float uBackgroundOpacity;

varying vec2 vTexCoord;

void main(){
    #include fade_lod
    #include clip_pixel

    float fragmentDepth = gl_FragCoord.z;

    // determine if this is a background or glyph fragment
    bool isBackground = vTexCoord.x > 1.0;

    // discard background for pick/marking/emissive, but keep it in depth
    #if !defined(dRenderVariant_color) && !defined(dRenderVariant_tracing) && !defined(dRenderVariant_depth)
        if (isBackground) discard;
    #endif

    // SDF test for glyph fragments \u2014 discard pixels outside glyph+border
    float rawSdf = 0.0;
    if (!isBackground) {
        rawSdf = texture2D(tFont, vTexCoord).a;
        float sdf = rawSdf + min(uBorderWidth, 0.49); // clamp to avoid exceeding max SDF range
        if (sdf < 0.5) discard;
    }

    #ifdef enabledFragDepth
        gl_FragDepthEXT = fragmentDepth;
    #endif

    // background writes its own opacity into depth alpha; glyphs stay opaque
    #define dHasMaterialOpacity
    float materialOpacity = isBackground ? uBackgroundOpacity : 1.0;
    #include assign_material_color

    if (isBackground) {
        #if defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
            material = vec4(uBackgroundColor, uBackgroundOpacity * material.a);
        #endif
    } else {
        #if defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
            if (uBorderWidth > 0.0 && rawSdf < 0.5) {
                material.xyz = uBorderColor;
            } else {
                // push text fragments forward in depth so they render in front of border
                #ifdef enabledFragDepth
                    gl_FragDepthEXT = fragmentDepth - 0.0001;
                #endif
            }
        #endif
    }

    #include check_transparency

    #if defined(dRenderVariant_pick)
        #include check_picking_alpha
        #ifdef requiredDrawBuffers
            gl_FragColor = vObject;
            gl_FragData[1] = vInstance;
            gl_FragData[2] = vGroup;
            gl_FragData[3] = packDepthToRGBA(fragmentDepth);
        #else
            gl_FragColor = vColor;
        #endif
    #elif defined(dRenderVariant_depth)
        gl_FragColor = material;
    #elif defined(dRenderVariant_marking)
        #include apply_marking
        gl_FragColor = material;
    #elif defined(dRenderVariant_emissive)
        gl_FragColor = material;
    #elif defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
        gl_FragColor = material;
        #include apply_marker_color

        #if defined(dRenderVariant_color)
            #include apply_fog
            #include wboit_write
            #include dpoit_write
        #elif defined(dRenderVariant_tracing)
            gl_FragData[1] = vec4(-normalize(vViewPosition), emissive);
            gl_FragData[2] = vec4(material.rgb, uDensity);
        #endif
    #endif
}
`;var wa=`
precision highp float;
precision highp int;

#include common
#include read_from_texture
#include common_vert_params
#include color_vert_params
#include size_vert_params
#include common_clip
#include common_animation

uniform float uPixelRatio;
uniform vec4 uViewport;

attribute mat4 aTransform;
attribute float aInstance;
attribute float aGroup;

attribute vec2 aMapping;
attribute vec3 aStart;
attribute vec3 aEnd;

void trimSegment(const in vec4 start, inout vec4 end) {
    // trim end segment so it terminates between the camera plane and the near plane
    // conservative estimate of the near plane
    float a = uProjection[2][2];  // 3rd entry in 3rd column
    float b = uProjection[3][2];  // 3rd entry in 4th column
    float nearEstimate = -0.5 * b / a;
    float alpha = (nearEstimate - start.z) / (end.z - start.z);
    end.xyz = mix(start.xyz, end.xyz, alpha);
}

void main(){
    float aspect = uViewport.z / uViewport.w;
    int vertexId = VertexID;

    #include assign_group
    #include assign_color_varying
    #include assign_marker_varying
    #include assign_clipping_varying
    #include assign_size

    mat4 transform = applyTumble(aTransform, aInstance, float(uObjectId));
    vec3 wigStart = applyWiggle(aStart, group, aInstance);
    vec3 wigEnd = applyWiggle(aEnd, group, aInstance);
    mat4 modelView = uView * uModel * transform;

    // camera space
    vec4 start = modelView * vec4(wigStart, 1.0);
    vec4 end = modelView * vec4(wigEnd, 1.0);

    // assign position
    vec4 position4 = vec4((aMapping.y < 0.5) ? wigStart : wigEnd, 1.0);
    vViewPosition = (aMapping.y < 0.5) ? start.xyz : end.xyz;

    vModelPosition = (uModel * transform * position4).xyz; // for clipping in frag shader

    // special case for perspective projection, and segments that terminate either in, or behind, the camera plane
    // clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
    // but we need to perform ndc-space calculations in the shader, so we must address this issue directly
    // perhaps there is a more elegant solution -- WestLangley
    bool perspective = (uProjection[2][3] == -1.0); // 4th entry in the 3rd column
    if (perspective) {
        if (start.z < 0.0 && end.z >= 0.0) {
            trimSegment(start, end);
        } else if (end.z < 0.0 && start.z >= 0.0) {
            trimSegment(end, start);
        }
    }

    // clip space
    vec4 clipStart = uProjection * start;
    vec4 clipEnd = uProjection * end;

    // ndc space
    vec2 ndcStart = clipStart.xy / clipStart.w;
    vec2 ndcEnd = clipEnd.xy / clipEnd.w;

    // direction
    vec2 dir = ndcEnd - ndcStart;

    // account for clip-space aspect ratio
    dir.x *= aspect;
    dir = normalize(dir);

    // perpendicular to dir
    vec2 offset = vec2(dir.y, - dir.x);

    // undo aspect ratio adjustment
    dir.x /= aspect;
    offset.x /= aspect;

    // sign flip
    if (aMapping.x < 0.0) offset *= -1.0;

    // calculate linewidth
    float linewidth;
    #ifdef dLineSizeAttenuation
        linewidth = size * uPixelRatio * ((uViewport.w / 2.0) / -start.z) * 5.0;
    #else
        linewidth = size * uPixelRatio;
    #endif
    linewidth = max(1.0, linewidth);

    // adjust for linewidth
    offset *= linewidth;

    // adjust for clip-space to screen-space conversion
    offset /= uViewport.w;

    // select end
    vec4 clip = (aMapping.y < 0.5) ? clipStart : clipEnd;

    // back to clip space
    offset *= clip.w;
    clip.xy += offset;
    gl_Position = clip;

    #include clip_instance
}
`;var Sa=`
precision highp float;
precision highp int;

#include common
#include common_frag_params
#include color_frag_params
#include common_clip

void main(){
    #include fade_lod
    #include clip_pixel

    float fragmentDepth = gl_FragCoord.z;
    #include assign_material_color
    #include check_transparency

    #if defined(dRenderVariant_pick)
        #include check_picking_alpha
        #ifdef requiredDrawBuffers
            gl_FragColor = vObject;
            gl_FragData[1] = vInstance;
            gl_FragData[2] = vGroup;
            gl_FragData[3] = packDepthToRGBA(fragmentDepth);
        #else
            gl_FragColor = vColor;
        #endif
    #elif defined(dRenderVariant_depth)
        gl_FragColor = material;
    #elif defined(dRenderVariant_marking)
        #include apply_marking
        gl_FragColor = material;
    #elif defined(dRenderVariant_emissive)
        gl_FragColor = material;
    #elif defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
        gl_FragColor = material;
        #include apply_marker_color

        #if defined(dRenderVariant_color)
            #include apply_fog
            #include wboit_write
            #include dpoit_write
        #elif defined(dRenderVariant_tracing)
            gl_FragData[1] = vec4(normalize(vViewPosition), emissive);
            gl_FragData[2] = vec4(material.rgb, uDensity);
        #endif
    #endif
}
`;var Ra=`
precision highp float;
precision highp int;
precision highp sampler2D;

#include common
#include read_from_texture
#include common_vert_params
#include color_vert_params
#include common_clip
#include common_animation
#include texture3d_from_2d_linear

#ifdef dGeometryType_textureMesh
    uniform vec2 uGeoTexDim;
    uniform sampler2D tPosition;
    uniform sampler2D tGroup;
    uniform sampler2D tNormal;
#else
    attribute vec3 aPosition;
    attribute float aGroup;
    attribute vec3 aNormal;
#endif
attribute mat4 aTransform;
attribute float aInstance;

varying vec3 vNormal;

#ifdef dSolidInterior
    uniform int uSolidInteriorPass;
#endif

void main(){
    int vertexId = VertexID;

    #include assign_group
    #include assign_marker_varying
    #include assign_clipping_varying
    #include assign_position

    #ifdef dSolidInterior
        if (uSolidInteriorPass != 0) {
            gl_Position.z = min(gl_Position.z, gl_Position.w * 0.9999);
        }
    #endif

    #include assign_color_varying
    #include clip_instance

    #ifdef dGeometryType_textureMesh
        vec3 normal = readFromTexture(tNormal, vertexId, uGeoTexDim).xyz;
    #else
        vec3 normal = aNormal;
    #endif
    mat3 normalMatrix = adjoint(modelView);
    vec3 transformedNormal = normalize(normalMatrix * normalize(normal));
    #if defined(dFlipSided)
        if (!uDoubleSided) { // TODO checking uDoubleSided should not be required, ASR
            transformedNormal = -transformedNormal;
        }
    #endif
    vNormal = transformedNormal;
}
`;var Da=`
precision highp float;
precision highp int;

#define bumpEnabled

#include common
#include common_frag_params
#include color_frag_params
#include light_frag_params
#include normal_frag_params
#include common_clip

uniform vec4 uInteriorColor;
uniform vec4 uInteriorSubstance;

#ifdef dSolidInterior
    uniform int uSolidInteriorPass;
#endif

void main() {
    #ifdef dSolidInterior
        float fragmentDepth = gl_FragCoord.z;
        bool capPass = uSolidInteriorPass != 0;
        vec3 viewPosition = vViewPosition;
        vec3 modelPosition = vModelPosition;
        #ifdef enabledFragDepth
            if (capPass) {
                float nearZ = -uNear * 1.0001;
                vec3 nearPosition = vec3(mix(vViewPosition.xy * (nearZ / vViewPosition.z), vViewPosition.xy, uIsOrtho), nearZ);
                float s = 0.0;
                #if dClipObjectCount != 0
                    if (uSolidInteriorClip >= 0) {
                        // exempt parts are not cut by this clip object, so they neither count nor fill
                        if (clipIgnored(uSolidInteriorClip)) discard;
                        s = clipCapExit((uInvView * vec4(nearPosition, 1.0)).xyz / uModelScale, vModelPosition / uModelScale, uDepthBack);
                        if (s < 0.0 || s > 1.0) discard;
                    }
                #endif
                if (uSolidInteriorPass == 2) {
                    gl_FragColor = vec4(0.0);
                    gl_FragDepthEXT = fragmentDepth;
                    return;
                }
                viewPosition = mix(nearPosition, vViewPosition, s);
                modelPosition = (uInvView * vec4(viewPosition, 1.0)).xyz;
                fragmentDepth = mix(calcDepth(viewPosition), gl_FragCoord.z, 0.0001);
                if (fragmentDepth > 1.0) discard;
            }
            gl_FragDepthEXT = fragmentDepth;
        #endif
        #if defined(dClipVariant_pixel) && dClipObjectCount != 0
            if (clipTest(modelPosition / uModelScale)) discard;
        #endif
        vec3 vViewPosition = viewPosition;
        vec3 vModelPosition = modelPosition;
        // after the mark pass returned (it needs every face) and at the cap position
        #include fade_lod
    #else
        #include fade_lod
        #include clip_pixel
        float fragmentDepth = gl_FragCoord.z;
    #endif

    interior = !gl_FrontFacing;
    #ifdef dSolidInterior
        // the fill may draw front faces (reflected instances), a cap is always interior
        #if defined(dRenderVariant_depth)
            // a cap is the visible surface, so the depth passes must not discard it as interior
            if (capPass) interior = false;
        #else
            if (capPass) interior = true;
        #endif
    #endif

    #ifdef dNeedsNormal
        #if defined(dFlatShaded)
            vec3 fdx = dFdx(vViewPosition);
            vec3 fdy = dFdy(vViewPosition);
            vec3 normal = -normalize(cross(fdx,fdy));
        #else
            vec3 normal = -normalize(vNormal);
            if (uDoubleSided) normal *= float(gl_FrontFacing) * 2.0 - 1.0;
        #endif

        #if defined(dFlipSided)
            normal *= -1.0;
        #endif

        #ifdef dSolidInterior
            if (capPass) {
                normal = vec3(0.0, 0.0, -1.0);
                #if dClipObjectCount != 0
                    if (uSolidInteriorClip >= 0) normal = normalize(clipCapNormal(vModelPosition / uModelScale) * mat3(uInvView));
                #endif
            }
        #endif
    #endif

    #include assign_material_color
    #include check_transparency

    #if defined(dRenderVariant_pick)
        #include check_picking_alpha
        #ifdef requiredDrawBuffers
            gl_FragColor = vObject;
            gl_FragData[1] = vInstance;
            #ifdef dSolidInterior
                // 16777214 is PickingId.Null, the cap picks the whole instance
                gl_FragData[2] = capPass ? vec4(packIntToRGB(16777214.0), 1.0) : vGroup;
            #else
                gl_FragData[2] = vGroup;
            #endif
            gl_FragData[3] = packDepthToRGBA(fragmentDepth);
        #else
            gl_FragColor = vColor;
            #ifdef dSolidInterior
                if (capPass && uPickType == 3) gl_FragColor = vec4(packIntToRGB(16777214.0), 1.0);
            #endif
        #endif
    #elif defined(dRenderVariant_depth)
        gl_FragColor = material;
    #elif defined(dRenderVariant_marking)
        #include apply_marking
        gl_FragColor = material;
    #elif defined(dRenderVariant_emissive)
        gl_FragColor = material;
    #elif defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
        #include apply_interior_color
        #include apply_light_color
        #include apply_marker_color

        #if defined(dRenderVariant_color)
            #include apply_fog
            #include wboit_write
            #include dpoit_write
        #elif defined(dRenderVariant_tracing)
            gl_FragData[1] = vec4(normal, emissive);
            gl_FragData[2] = vec4(material.rgb, uDensity);
        #endif
    #endif
}
`;var Ma=`
precision highp float;

attribute vec3 aPosition;
attribute mat4 aTransform;
attribute float aInstance;

uniform mat4 uModel;
uniform mat4 uModelView;
uniform mat4 uProjection;
uniform vec4 uInvariantBoundingSphere;
uniform float uModelScale;

varying vec3 vModelPosition;
varying float vInstance;
varying vec4 vBoundingSphere;
varying mat4 vTransform;

uniform vec3 uBboxSize;
uniform vec3 uBboxMin;
uniform vec3 uBboxMax;
uniform vec3 uGridDim;
uniform mat4 uTransform;

uniform mat4 uUnitToCartn;

void main() {
    vec4 unitCoord = vec4(aPosition + vec3(0.5), 1.0);
    vec4 mvPosition = uModelView * aTransform * uUnitToCartn * unitCoord;

    vModelPosition = (uModel * aTransform * uUnitToCartn * unitCoord).xyz;
    vInstance = aInstance;
    vBoundingSphere = vec4(
        (uModel * aTransform * vec4(uInvariantBoundingSphere.xyz, 1.0)).xyz,
        uModelScale * uInvariantBoundingSphere.w
    );
    vTransform = aTransform;

    gl_Position = uProjection * mvPosition;

    // move z position to near clip plane (but not too close to get precision issues)
    gl_Position.z = gl_Position.w - 0.01;
}
`;var Fa=`
precision highp float;
precision highp int;

#include common
#include light_frag_params

#if dClipObjectCount != 0
    uniform int uClipObjectType[dClipObjectCount];
    uniform bool uClipObjectInvert[dClipObjectCount];
    uniform vec3 uClipObjectPosition[dClipObjectCount];
    uniform vec4 uClipObjectRotation[dClipObjectCount];
    uniform vec3 uClipObjectScale[dClipObjectCount];
    uniform mat4 uClipObjectTransform[dClipObjectCount];
#endif
#include common_clip

#include read_from_texture
#include texture3d_from_1d_trilinear
#include texture3d_from_2d_nearest
#include texture3d_from_2d_linear

uniform mat4 uProjection, uTransform, uModelView, uModel, uView;
uniform vec3 uCameraDir;
uniform float uModelScale;

uniform sampler2D tDepth;
uniform vec2 uDrawingBufferSize;

varying vec3 vModelPosition;
varying float vInstance;
varying vec4 vBoundingSphere;
varying mat4 vTransform;

uniform mat4 uInvView;
uniform vec3 uGridDim;
uniform vec3 uBboxSize;
uniform sampler2D tTransferTex;
uniform float uTransferScale;
uniform float uStepScale;
uniform float uJumpLength;

uniform int uObjectId;
uniform int uVertexCount;
uniform int uInstanceCount;
uniform int uGroupCount;

#if defined(dColorMarker)
    uniform vec3 uHighlightColor;
    uniform vec3 uSelectColor;
    uniform vec3 uDimColor;
    uniform float uHighlightStrength;
    uniform float uSelectStrength;
    uniform float uDimStrength;
    uniform int uMarkerPriority;
    uniform float uMarkerAverage;

    uniform float uMarker;
    uniform vec2 uMarkerTexDim;
    uniform sampler2D tMarker;
#endif

uniform float uMetalness;
uniform float uRoughness;
uniform float uEmissive;

// Density value to estimate object thickness
uniform float uDensity;

uniform bool uFog;
uniform float uFogNear;
uniform float uFogFar;
uniform vec3 uFogColor;

uniform float uAlpha;
uniform bool uTransparentBackground;
uniform float uXrayEdgeFalloff;
uniform float uCelSteps;
uniform float uExposure;

uniform int uRenderMask;

uniform float uNear;
uniform float uFar;
uniform float uIsOrtho;

uniform vec3 uCellDim;
uniform vec3 uCameraPosition;
uniform mat4 uCartnToUnit;

#if __VERSION__ != 100
    // for webgl1 this is given as a 'define'
    uniform int uMaxSteps;
#endif

#if defined(dGridTexType_2d)
    precision highp sampler2D;
    uniform sampler2D tGridTex;
    uniform vec3 uGridTexDim;
#elif defined(dGridTexType_3d)
    precision highp sampler3D;
    uniform sampler3D tGridTex;
#endif

#if defined(dColorType_uniform)
    uniform vec3 uColor;
#elif defined(dColorType_texture)
    uniform vec2 uColorTexDim;
    uniform sampler2D tColor;
#endif

#ifdef dOverpaint
    #if defined(dOverpaintType_groupInstance) || defined(dOverpaintType_vertexInstance)
        uniform vec2 uOverpaintTexDim;
        uniform sampler2D tOverpaint;
    #endif
#endif

#ifdef dUsePalette
    uniform vec2 uPaletteDomain;
    uniform sampler2D tPalette;
#endif

#if defined(dGridTexType_2d)
    vec4 textureVal(vec3 pos) {
        return texture3dFrom2dLinear(tGridTex, pos + (vec3(0.5, 0.5, 0.0) / uGridDim), uGridDim, uGridTexDim.xy);
    }
    vec4 textureGroup(vec3 pos) {
        return texture3dFrom2dNearest(tGridTex, pos + (vec3(0.5, 0.5, 0.0) / uGridDim), uGridDim, uGridTexDim.xy);
    }
#elif defined(dGridTexType_3d)
    vec4 textureVal(vec3 pos) {
        return texture(tGridTex, pos + (vec3(0.5) / uGridDim));
    }
    vec4 textureGroup(vec3 pos) {
        return texelFetch(tGridTex, ivec3(pos * uGridDim), 0);
    }
#endif

float calcDepth(const in vec3 pos) {
    vec2 clipZW = pos.z * uProjection[2].zw + uProjection[3].zw;
    return 0.5 + 0.5 * clipZW.x / clipZW.y;
}

float transferFunction(float value) {
    return texture2D(tTransferTex, vec2(value, 0.0)).a;
}

float getDepth(const in vec2 coords) {
    #ifdef depthTextureSupport
        return texture2D(tDepth, coords).r;
    #else
        return unpackRGBAToDepth(texture2D(tDepth, coords));
    #endif
}

const float gradOffset = 0.5;

vec3 v3m4(vec3 p, mat4 m) {
    return (m * vec4(p, 1.0)).xyz;
}

float preFogAlphaBlended = 0.0;

vec4 raymarch(vec3 startLoc, vec3 step, vec3 rayDir) {
    mat3 normalMatrix = adjoint(uModelView * vTransform);
    mat4 cartnToUnit = uCartnToUnit * inverse4(vTransform);
    #if defined(dClipVariant_pixel) && dClipObjectCount != 0
        mat4 modelTransform = uModel * vTransform * uTransform;
    #endif
    mat4 modelViewTransform = uModelView * vTransform * uTransform;

    vec3 scaleVol = vec3(1.0) / uGridDim;
    vec3 pos = startLoc;
    vec4 cell;
    float prevValue = -1.0;
    float value = 0.0;
    vec4 src = vec4(0.0);
    vec4 dst = vec4(0.0);
    float fragmentDepth;

    vec3 posMin = vec3(0.0);
    vec3 posMax = vec3(1.0) - vec3(1.0) / uGridDim;

    vec3 unitPos;

    vec3 nextPos;
    float nextValue;

    vec4 material;
    vec4 overpaint;
    float metalness = uMetalness;
    float roughness = uRoughness;
    float emissive = uEmissive;

    vec3 gradient = vec3(1.0);
    vec3 dx = vec3(gradOffset * scaleVol.x, 0.0, 0.0);
    vec3 dy = vec3(0.0, gradOffset * scaleVol.y, 0.0);
    vec3 dz = vec3(0.0, 0.0, gradOffset * scaleVol.z);

    float maxDist = min(vBoundingSphere.w * 2.0, uFar - uNear);
    float maxDistSq = maxDist * maxDist;

    for (int i = 0; i < uMaxSteps; ++i) {
        // break when beyond bounding-sphere or far-plane
        vec3 distVec = startLoc - pos;
        if (dot(distVec, distVec) > maxDistSq) break;

        unitPos = v3m4(pos / uModelScale, cartnToUnit);

        // continue when outside of grid
        if (unitPos.x > posMax.x || unitPos.y > posMax.y || unitPos.z > posMax.z ||
            unitPos.x < posMin.x || unitPos.y < posMin.y || unitPos.z < posMin.z
        ) {
            prevValue = value;
            pos += step;
            continue;
        }

        cell = textureVal(unitPos);
        value = cell.a; // current voxel value

        if (uJumpLength > 0.0 && value < 0.01) {
            nextPos = pos + rayDir * uJumpLength;
            nextValue = textureVal(v3m4(nextPos / uModelScale, cartnToUnit)).a;
            if (nextValue < 0.01) {
                prevValue = nextValue;
                pos = nextPos;
                continue;
            }
        }

        vec4 mvPosition = modelViewTransform * vec4(unitPos * uGridDim, 1.0);
        if (calcDepth(mvPosition.xyz) > getDepth(gl_FragCoord.xy / uDrawingBufferSize))
            break;

        #if defined(dClipVariant_pixel) && dClipObjectCount != 0
            vec3 modelPosition = v3m4(unitPos * uGridDim, modelTransform);
            if (clipTest(modelPosition)) {
                prevValue = value;
                pos += step;
                continue;
            }
        #endif

        vec3 vViewPosition = mvPosition.xyz;
        material.a = transferFunction(value);

        #ifdef dPackedGroup
            float group = unpackRGBToInt(textureGroup(floor(unitPos * uGridDim + 0.5) / uGridDim).rgb);
        #else
            vec3 g = floor(unitPos * uGridDim + 0.5);
            // note that we swap x and z because the texture is flipped around y
            #if defined(dAxisOrder_012)
                float group = g.z + g.y * uGridDim.z + g.x * uGridDim.z * uGridDim.y; // 210
            #elif defined(dAxisOrder_021)
                float group = g.y + g.z * uGridDim.y + g.x * uGridDim.y * uGridDim.z; // 120
            #elif defined(dAxisOrder_102)
                float group = g.z + g.x * uGridDim.z + g.y * uGridDim.z * uGridDim.x; // 201
            #elif defined(dAxisOrder_120)
                float group = g.x + g.z * uGridDim.x + g.y * uGridDim.x * uGridDim.z; // 021
            #elif defined(dAxisOrder_201)
                float group = g.y + g.x * uGridDim.y + g.z * uGridDim.y * uGridDim.x; // 102
            #elif defined(dAxisOrder_210)
                float group = g.x + g.y * uGridDim.x + g.z * uGridDim.x * uGridDim.y; // 012
            #endif
        #endif

        #if defined(dColorType_direct) && defined(dUsePalette)
            float paletteValue = (value - uPaletteDomain[0]) / (uPaletteDomain[1] - uPaletteDomain[0]);
            material.rgb = texture2D(tPalette, vec2(clamp(paletteValue, 0.0, 1.0), 0.0)).rgb;
        #elif defined(dColorType_uniform)
            material.rgb = uColor;
        #elif defined(dColorType_instance)
            material.rgb = readFromTexture(tColor, vInstance, uColorTexDim).rgb;
        #elif defined(dColorType_group)
            material.rgb = readFromTexture(tColor, group, uColorTexDim).rgb;
        #elif defined(dColorType_groupInstance)
            material.rgb = readFromTexture(tColor, vInstance * float(uGroupCount) + group, uColorTexDim).rgb;
        #elif defined(dColorType_vertex)
            material.rgb = texture3dFrom1dTrilinear(tColor, unitPos, uGridDim, uColorTexDim, 0.0).rgb;
        #elif defined(dColorType_vertexInstance)
            material.rgb = texture3dFrom1dTrilinear(tColor, unitPos, uGridDim, uColorTexDim, vInstance * float(uVertexCount)).rgb;
        #endif

        #ifdef dOverpaint
            #if defined(dOverpaintType_groupInstance)
                overpaint = readFromTexture(tOverpaint, vInstance * float(uGroupCount) + group, uOverpaintTexDim);
            #elif defined(dOverpaintType_vertexInstance)
                overpaint = texture3dFrom1dTrilinear(tOverpaint, unitPos, uGridDim, uOverpaintTexDim, vInstance * float(uVertexCount));
            #endif

            material.rgb = mix(material.rgb, overpaint.rgb, overpaint.a);
        #endif

        #if defined(dIgnoreLight)
            gl_FragColor.rgb = material.rgb;
        #else
            if (material.a >= 0.01) {
                #ifdef dPackedGroup
                    // compute gradient by central differences
                    gradient.x = textureVal(unitPos - dx).a - textureVal(unitPos + dx).a;
                    gradient.y = textureVal(unitPos - dy).a - textureVal(unitPos + dy).a;
                    gradient.z = textureVal(unitPos - dz).a - textureVal(unitPos + dz).a;
                #else
                    gradient = cell.xyz * 2.0 - 1.0;
                #endif
                vec3 normal = -normalize(normalMatrix * normalize(gradient));
                #include apply_light_color
            } else {
                gl_FragColor.rgb = material.rgb;
            }
        #endif

        gl_FragColor.a = material.a * uAlpha * uTransferScale;

        #if defined(dColorMarker)
            float marker = uMarker;
            if (uMarker == -1.0) {
                marker = readFromTexture(tMarker, vInstance * float(uGroupCount) + group, uMarkerTexDim).a;
                marker = floor(marker * 255.0 + 0.5); // rounding required to work on some cards on win
            }
        #endif
        #include apply_marker_color

        preFogAlphaBlended = (1.0 - preFogAlphaBlended) * gl_FragColor.a + preFogAlphaBlended;
        fragmentDepth = calcDepth(mvPosition.xyz);
        #include apply_fog

        src = gl_FragColor;

        if (!uTransparentBackground || !uFog) {
            // done in 'apply_fog' otherwise
            src.rgb *= src.a;
        }
        dst = (1.0 - dst.a) * src + dst; // standard blending

        // break if the color is opaque enough
        if (dst.a > 0.95)
            break;

        pos += step;
    }

    return dst;
}

// TODO: support float texture for higher precision values???
// TODO: support clipping exclusion texture support

void main() {
    #if defined(dRenderVariant_tracing) || defined(dRenderVariant_emissive)
        discard;
    #else
        if (gl_FrontFacing)
            discard;

        vec3 rayDir = mix(normalize(vModelPosition - uCameraPosition), uCameraDir, uIsOrtho);
        vec3 step = rayDir * uStepScale * uModelScale;

        float boundingSphereNear = distance(vBoundingSphere.xyz, uCameraPosition) - vBoundingSphere.w;
        float d = max(uNear, boundingSphereNear) - mix(0.0, distance(vModelPosition, uCameraPosition), uIsOrtho);
        vec3 start = mix(uCameraPosition, vModelPosition, uIsOrtho) + (d * rayDir);
        gl_FragColor = raymarch(start, step, rayDir);

        float fragmentDepth = calcDepth((uView * vec4(start, 1.0)).xyz);
        float preFogAlpha = clamp(preFogAlphaBlended, 0.0, 1.0);
        #include wboit_write
    #endif
}
`;var Ba=`
precision highp float;
precision highp int;

#include common
#include common_vert_params

attribute vec3 aPosition;
attribute vec2 aUv;
attribute mat4 aTransform;
attribute float aInstance;

varying vec2 vUv;
varying float vInstance;
varying vec3 vPosition;

void main() {
    int vertexId = VertexID;

    #include assign_position

    vUv = aUv;
    vInstance = aInstance;
    vPosition = aPosition;
}
`;var Na=`
precision highp float;
precision highp int;

#include common
#include read_from_texture
#include common_frag_params
#include common_clip

uniform float uEmissive;

// Density value to estimate object thickness
uniform float uDensity;

#if defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
    #ifdef dOverpaint
        #if defined(dOverpaintType_instance) || defined(dOverpaintType_groupInstance)
            varying vec4 vOverpaint;
            uniform vec2 uOverpaintTexDim;
            uniform sampler2D tOverpaint;
        #endif
        uniform float uOverpaintStrength;
    #endif
#endif

#if defined(dRenderVariant_color) || defined(dRenderVariant_tracing) || defined(dRenderVariant_emissive)
    #ifdef dEmissive
        #if defined(dEmissiveType_instance) || defined(dEmissiveType_groupInstance)
            varying float vEmissive;
            uniform vec2 uEmissiveTexDim;
            uniform sampler2D tEmissive;
        #endif
        uniform float uEmissiveStrength;
    #endif
#endif

#ifdef dTransparency
    #if defined(dTransparencyType_instance) || defined(dTransparencyType_groupInstance)
        varying float vTransparency;
        uniform vec2 uTransparencyTexDim;
        uniform sampler2D tTransparency;
    #endif
    uniform float uTransparencyStrength;
#endif

uniform vec2 uImageTexDim;
uniform sampler2D tImageTex;
uniform sampler2D tGroupTex;
uniform sampler2D tValueTex;

uniform vec2 uMarkerTexDim;
uniform sampler2D tMarker;

varying vec2 vUv;
varying float vInstance;
varying vec3 vPosition;

#ifdef dUsePalette
    uniform sampler2D tPalette;
    uniform vec3 uPaletteDefault;
#endif

uniform int uTrimType;
uniform vec3 uTrimCenter;
uniform vec4 uTrimRotation;
uniform vec3 uTrimScale;
uniform mat4 uTrimTransform;

uniform float uIsoLevel;

#if defined(dInterpolation_catmulrom) || defined(dInterpolation_mitchell) || defined(dInterpolation_bspline)
    #define dInterpolation_cubic
#endif

#if defined(dInterpolation_cubic)
    #if defined(dInterpolation_catmulrom) || defined(dInterpolation_mitchell)
        #if defined(dInterpolation_catmulrom)
            const float B = 0.0;
            const float C = 0.5;
        #elif defined(dInterpolation_mitchell)
            const float B = 0.333;
            const float C = 0.333;
        #endif

        float cubicFilter(float x){
            float f = x;
            if (f < 0.0) {
                f = -f;
            }
            if (f < 1.0) {
                return ((12.0 - 9.0 * B - 6.0 * C) * (f * f * f) +
                    (-18.0 + 12.0 * B + 6.0 * C) * (f * f) +
                    (6.0 - 2.0 * B)) / 6.0;
            }else if (f >= 1.0 && f < 2.0){
                return ((-B - 6.0 * C) * ( f * f * f)
                    + (6.0 * B + 30.0 * C) * (f * f) +
                    (-(12.0 * B) - 48.0 * C) * f +
                    8.0 * B + 24.0 * C) / 6.0;
            }else{
                return 0.0;
            }
        }
    #elif defined(dInterpolation_bspline)
        float cubicFilter(float x) {
            float f = x;
            if (f < 0.0) {
                f = -f;
            }
            if (f >= 0.0 && f <= 1.0){
                return (2.0 / 3.0) + (0.5) * (f * f * f) - (f * f);
            } else if (f > 1.0 && f <= 2.0) {
                return 1.0 / 6.0 * pow((2.0 - f), 3.0);
            }
            return 1.0;
        }
    #endif

    vec4 biCubic(sampler2D tex, vec2 texCoord) {
        vec2 texelSize = 1.0 / uImageTexDim;
        texCoord -= texelSize / 2.0;
        vec4 nSum = vec4(0.0);
        float nDenom = 0.0;
        vec2 cell = fract(texCoord * uImageTexDim);
        for (float m = -1.0; m <= 2.0; ++m) {
            for (float n = -1.0; n <= 2.0; ++n) {
                vec4 vecData = texture2D(tex, texCoord + texelSize * vec2(m, n));
                float c = abs(cubicFilter(m - cell.x) * cubicFilter(-n + cell.y));
                nSum += vecData * c;
                nDenom += c;
            }
        }
        return nSum / nDenom;
    }
#endif

void main() {
    if (uTrimType != 0 && getSignedDistance(vPosition, uTrimType, uTrimCenter, uTrimRotation, uTrimScale, uTrimTransform) > 0.0) discard;

    #include fade_lod
    #include clip_pixel

    #if defined(dInterpolation_cubic)
        #ifdef dUsePalette
            vec4 material = texture2D(tImageTex, vUv);
            if (material.rgb != vec3(1.0)) {
                material = biCubic(tImageTex, vUv);
            }
        #else
            vec4 material = biCubic(tImageTex, vUv);
        #endif
    #else
        vec4 material = texture2D(tImageTex, vUv);
    #endif

    if (uIsoLevel >= 0.0) {
        if (texture2D(tValueTex, vUv).r < uIsoLevel) discard;

        material.a = uAlpha;
    } else {
        if (material.a == 0.0) discard;

        material.a *= uAlpha;
    }

    float fragmentDepth = gl_FragCoord.z;

    vec3 packedGroup = texture2D(tGroupTex, vUv).rgb;
    float group = packedGroup == vec3(0.0) ? -1.0 : unpackRGBToInt(packedGroup);

    // apply per-group transparency
    #if defined(dTransparency) && (defined(dRenderVariant_pick) || defined(dRenderVariant_color) || defined(dRenderVariant_emissive) || defined(dRenderVariant_tracing) || defined(dRenderVariant_marking))
        float transparency = 0.0;
        #if defined(dTransparencyType_instance)
            transparency = readFromTexture(tTransparency, vInstance, uTransparencyTexDim).a;
        #elif defined(dTransparencyType_groupInstance)
            transparency = readFromTexture(tTransparency, vInstance * float(uGroupCount) + group, uTransparencyTexDim).a;
        #endif
        transparency *= uTransparencyStrength;

        float ta = 1.0 - transparency;
        if (transparency < 0.09) ta = 1.0; // hard cutoff looks better

        #if defined(dRenderVariant_pick)
            if (ta * uAlpha < uPickingAlphaThreshold)
                discard; // ignore so the element below can be picked
        #elif defined(dRenderVariant_emissive)
            if (ta < 1.0)
                discard; // emissive not supported with transparency
        #elif defined(dRenderVariant_color) || defined(dRenderVariant_tracing) || defined(dRenderVariant_marking)
            material.a *= ta;
        #endif
    #endif

    if ((uRenderMask == MaskOpaque && material.a < 1.0) ||
        (uRenderMask == MaskTransparent && material.a == 1.0)
    ) {
        discard;
    }

    #if defined(dNeedsMarker)
        float marker = uMarker;
        if (group == -1.0) {
            marker = 0.0;
        } else if (uMarker == -1.0) {
            marker = readFromTexture(tMarker, vInstance * float(uGroupCount) + group, uMarkerTexDim).a;
            marker = floor(marker * 255.0 + 0.5); // rounding required to work on some cards on win
        }
    #endif

    #if defined(dRenderVariant_color) || defined(dRenderVariant_tracing) || defined(dRenderVariant_emissive)
        float emissive = uEmissive;
        if (group == -1.0) {
            emissive = 0.0;
        } else {
            #ifdef dEmissive
                #if defined(dEmissiveType_instance)
                    emissive += readFromTexture(tEmissive, vInstance, uEmissiveTexDim).a * uEmissiveStrength;
                #elif defined(dEmissiveType_groupInstance)
                    emissive += readFromTexture(tEmissive, vInstance * float(uGroupCount) + group, uEmissiveTexDim).a * uEmissiveStrength;
                #endif
            #endif
        }
    #endif

    #if defined(dRenderVariant_pick)
        if (group == -1.0) discard;

        #include check_picking_alpha
        #ifdef requiredDrawBuffers
            gl_FragColor = vec4(packIntToRGB(float(uObjectId)), 1.0);
            gl_FragData[1] = vec4(packIntToRGB(vInstance), 1.0);
            gl_FragData[2] = vec4(packIntToRGB(group), 1.0);
            gl_FragData[3] = packDepthToRGBA(fragmentDepth);
        #else
            gl_FragColor = vColor;
            if (uPickType == 1) {
                gl_FragColor = vec4(packIntToRGB(float(uObjectId)), 1.0);
            } else if (uPickType == 2) {
                gl_FragColor = vec4(packIntToRGB(vInstance), 1.0);
            } else {
                gl_FragColor = vec4(packIntToRGB(group), 1.0);
            }
        #endif
    #elif defined(dRenderVariant_depth)
        if (uRenderMask == MaskOpaque) {
            gl_FragColor = packDepthToRGBA(fragmentDepth);
        } else if (uRenderMask == MaskTransparent) {
            gl_FragColor = packDepthWithAlphaToRGBA(fragmentDepth, material.a);
        }
    #elif defined(dRenderVariant_marking)
        #include apply_marking
        gl_FragColor = material;
    #elif defined(dRenderVariant_emissive)
        gl_FragColor = vec4(emissive);
    #elif defined(dRenderVariant_color) || defined(dRenderVariant_tracing)
        #ifdef dUsePalette
            if (material.rgb == vec3(1.0)) {
                material.rgb = uPaletteDefault;
            } else {
                float v = ((material.r * 256.0 * 256.0 * 255.0 + material.g * 256.0 * 255.0 + material.b * 255.0) - 1.0) / PALETTE_SCALE;
                material.rgb = texture2D(tPalette, vec2(v, 0.0)).rgb;
            }
        #endif

        // mix material with overpaint
        #if defined(dOverpaint)
            vec4 overpaint = vec4(0.0);
            if (group != -1.0) {
                #if defined(dOverpaintType_instance)
                    overpaint = readFromTexture(tOverpaint, vInstance, uOverpaintTexDim);
                #elif defined(dOverpaintType_groupInstance)
                    overpaint = readFromTexture(tOverpaint, vInstance * float(uGroupCount) + group, uOverpaintTexDim);
                #endif
                overpaint *= uOverpaintStrength;
            }
            material.rgb = mix(material.rgb, overpaint.rgb, overpaint.a);
        #endif

        gl_FragColor = material;
        #include apply_marker_color

        #if defined(dRenderVariant_color)
            #include apply_fog
            #include wboit_write
            #include dpoit_write
        #elif defined(dRenderVariant_tracing)
            gl_FragData[1] = vec4(normalize(vViewPosition), emissive);
            gl_FragData[2] = vec4(material.rgb, uDensity);
        #endif
    #endif
}
`;var uc=Je(),dc={apply_fog:Go,apply_interior_color:Vo,apply_light_color:Uo,apply_marker_color:qo,apply_marking:jo,assign_clipping_varying:Xo,assign_color_varying:Ho,assign_group:Wo,assign_marker_varying:$o,assign_material_color:Yo,assign_position:Zo,assign_size:Ko,check_picking_alpha:Jo,check_transparency:Qo,clip_instance:ea,clip_pixel:ta,color_frag_params:na,color_vert_params:ra,common_animation:ia,common_clip:oa,common_frag_params:aa,common_vert_params:sa,common:ca,fade_lod:fa,float_to_rgba:la,light_frag_params:ua,normal_frag_params:da,read_from_texture:ma,rgba_to_float:pa,size_vert_params:xa,texture3d_from_1d_trilinear:ha,texture3d_from_2d_linear:ya,texture3d_from_2d_nearest:ga,wboit_write:va,dpoit_write:_a},mc=/^(?!\/\/)\s*#include\s+(\S+)/gm;var pc=/[ \t]*\/\/.*\n/g,xc=/[ \t]*\/\*[\s\S]*?\*\//g,hc=/\n{2,}/g;function Oa(e){return e.replace(mc,(t,n)=>{let i=dc[n];if(!i)throw new Error(`empty chunk, '${n}'`);return i}).trim().replace(pc,`
`).replace(xc,`
`).replace(hc,`
`)}function wt(e,t,n,i={},a={},s){return{id:uc(),name:e,vert:Oa(t),frag:Oa(n),extensions:i,outTypes:a,ignoreDefine:s}}function cn(e,t,n){var i;if(t.startsWith("color")||t==="tracing"){if(e==="dLightCount")return!!(!((i=n.dIgnoreLight)===null||i===void 0)&&i.ref.value)}else{let a=["dSubstanceType","dSubstance","dColorMarker","dCelShaded","dLightCount"];return t!=="depth"&&t!=="marking"&&!t.startsWith("pick")&&a.push("dXrayShaded"),t!=="emissive"&&a.push("dColorType","dUsePalette","dOverpaintType","dOverpaint","dEmissiveType","dEmissive"),a.includes(e)}return!1}function Dn(e,t,n){return e==="dLightCount"?!0:cn(e,t,n)}var zp=wt("points",ba,Ta,{drawBuffers:"optional"},{},Dn),Sp=wt("spheres",Ea,Pa,{fragDepth:"required",drawBuffers:"optional"},{},cn),Mp=wt("cylinders",Ca,Ia,{fragDepth:"required",drawBuffers:"optional"},{},cn),Np=wt("text",za,Aa,{fragDepth:"optional",drawBuffers:"optional"},{},Dn),kp=wt("lines",wa,Sa,{drawBuffers:"optional"},{},Dn),Up=wt("mesh",Ra,Da,{fragDepth:"optional",drawBuffers:"optional"},{},cn),Xp=wt("direct-volume",Ma,Fa,{fragDepth:"optional",drawBuffers:"optional"},{},cn),$p=wt("image",Ba,Na,{drawBuffers:"optional"},{},Dn);var r1=Je();var v1=Je();var E1=Je();var La;(function(e){function t(f){return f.creator&&f.chunkSize}e.is=t;function n(f){let R=f.growBy*f.elementSize;f.currentSize=R,f.currentIndex=0,f.currentChunk=new f.ctor(R),f.allocatedSize+=R,f.chunks[f.chunks.length]=f.currentChunk}function i(f,R,w,P,F){f.currentIndex>=f.currentSize&&n(f);let B=f.currentChunk,X=f.currentIndex;return B[X]=R,B[X+1]=w,B[X+2]=P,B[X+3]=F,f.currentIndex+=4,f.elementCount++}e.add4=i;function a(f,R,w,P){f.currentIndex>=f.currentSize&&n(f);let F=f.currentChunk,B=f.currentIndex;return F[B]=R,F[B+1]=w,F[B+2]=P,f.currentIndex+=3,f.elementCount++}e.add3=a;function s(f,R,w){f.currentIndex>=f.currentSize&&n(f);let P=f.currentChunk,F=f.currentIndex;return P[F]=R,P[F+1]=w,f.currentIndex+=2,f.elementCount++}e.add2=s;function x(f,R){return f.currentIndex>=f.currentSize&&n(f),f.currentChunk[f.currentIndex]=R,f.currentIndex+=1,f.elementCount++}e.add=x;function m(f,R,w){for(let P=0;P<R;P++)f.currentIndex>=f.currentSize&&n(f),f.currentChunk[f.currentIndex++]=w,f.elementCount++;return f.elementCount}e.addRepeat=m;function h(f,R){let{elementSize:w}=f;for(let P=0,F=R.length;P<F;P+=w){f.currentIndex>=f.currentSize&&n(f);let{currentChunk:B}=f;for(let X=0;X<w;X++)B[f.currentIndex++]=R[P+X];f.elementCount++}return f.elementCount}e.addMany=h;function z(f,R=!1){return _(f,R)}e.compact=z;function _(f,R){let{ctor:w,chunks:P,currentIndex:F}=f;if(!P.length)return new w(0);if(P.length===1&&(R||F===f.allocatedSize))return P[0];let B=0;for(let E=0,C=P.length-1;E<C;E++)B+=P[E].length;B+=f.currentIndex;let X=new w(B),Y=0;if(X.buffer)for(let E=0,C=P.length-1;E<C;E++)X.set(P[E],Y),Y+=P[E].length;else for(let E=0,C=P.length-1;E<C;E++){let G=P[E];for(let J=0,ee=G.length;J<ee;J++)X[Y+J]=G[J];Y+=G.length}let U=P[P.length-1];if(X.buffer&&F>=f.currentSize)X.set(U,Y);else for(let E=0,C=U.length;E<C;E++)X[Y+E]=U[E];return X}e._compact=_;function D(f,R,w,P){let F={ctor:f,elementSize:R,growBy:Math.max(1,Math.ceil(w)),allocatedSize:0,elementCount:0,currentSize:0,currentChunk:void 0,currentIndex:0,chunks:[]};if(typeof P>"u")return F;if(typeof P=="number")return F.currentChunk=new f(P*R),F.allocatedSize=P*R,F.currentSize=F.currentChunk.length,F.chunks[0]=F.currentChunk,F;let B=P;if(B.length%R!==0)throw new Error("initialChunk length must be a multiple of the element size.");return F.currentChunk=B,F.allocatedSize=B.length,F.currentSize=B.length,F.chunks[0]=B,F}e.create=D})(La||(La={}));function kt(e,t){let n=t&&typeof t.start<"u"?Math.max(Math.min(t.start,e-1),0):0,i=t&&typeof t.end<"u"?Math.min(t.end,e):e;return{start:n,end:i}}function fn(e,t){let n=t&&typeof t.array<"u"?t.array:Array,{start:i,end:a}=kt(e,t);return{array:new n(a-i),start:i,end:a}}function Lr(e){return!!e.buffer&&typeof e.byteLength=="number"&&typeof e.BYTES_PER_ELEMENT=="number"}function kr(e,t){let{constructor:n,buffer:i,length:a,byteOffset:s,BYTES_PER_ELEMENT:x}=e,{start:m,end:h}=kt(a,t);return m===0&&h===a?e:new n(i,s+x*m,Math.min(a,h-m))}function Gr(e,t,n){let i=t,a=0,s=1;for(e.charCodeAt(i)===45?(s=-1,++i):e.charCodeAt(i)===43&&++i;i<n;i++){let x=e.charCodeAt(i)-48;if(x>9||x<0)return s*a|0;a=10*a+x|0}return s*a}function ka(e,t,n,i){return t.charCodeAt(n)===43&&n++,e*Math.pow(10,Gr(t,n,i))}function Ga(e,t,n){let i=t,a=1,s=0,x=0,m=1;for(e.charCodeAt(i)===45?(a=-1,++i):e.charCodeAt(i)===43&&++i;i<n;){let h=e.charCodeAt(i)-48;if(h>=0&&h<10)s=s*10+h,++i;else if(h===-2){for(++i;i<n;)if(h=e.charCodeAt(i)-48,h>=0&&h<10)x=10*x+h,m=10*m,++i;else return h===53||h===21?ka(a*(s+x/m),e,i+1,n):a*(s+x/m);return a*(s+x/m)}else{if(h===53||h===21)return ka(a*s,e,i+1,n);break}}return a*s}var Yt;(function(e){e[e.Int=0]="Int",e[e.Float=1]="Float",e[e.Scientific=2]="Scientific",e[e.NaN=3]="NaN"})(Yt||(Yt={}));var F1={Int:Yt.Int,Float:Yt.Float,Scientific:Yt.Scientific,NaN:Yt.NaN};var St;(function(e){let t;(function(S){S.str={"@type":"str",T:"",valueType:"str"},S.ustr={"@type":"str",T:"",valueType:"str",transform:"uppercase"},S.lstr={"@type":"str",T:"",valueType:"str",transform:"lowercase"},S.int={"@type":"int",T:0,valueType:"int"},S.coord={"@type":"coord",T:0,valueType:"float"},S.float={"@type":"float",T:0,valueType:"float"};function N(H){var ne;return{"@type":"str",T:(ne=H?.defaultValue)!==null&&ne!==void 0?ne:"",transform:H?.transform,valueType:"str"}}S.Str=N;function l(H=0){return{"@type":"int",T:H,valueType:"int"}}S.Int=l;function u(H=0){return{"@type":"float",T:H,valueType:"float"}}S.Float=u;function o(H,ne=S.float){return{"@type":"tensor",T:H.create(),space:H,valueType:"tensor",baseType:ne}}S.Tensor=o;function d(H,ne=S.float){return o(Jt.Vector(H,ne["@type"]==="int"?Int32Array:Float64Array),ne)}S.Vector=d;function v(H,ne,ge=S.float){return o(Jt.ColumnMajorMatrix(H,ne,ge["@type"]==="int"?Int32Array:Float64Array),ge)}S.Matrix=v;function M(H){return H}S.Aliased=M;function V(H,ne,ge=[]){return{"@type":"list",T:ge,separator:H,itemParse:ne,valueType:"list"}}S.List=V})(t=e.Schema||(e.Schema={}));function n(S){return!!S&&!!S.schema&&!!S.value}e.is=n;let i;(function(S){S[S.Present=0]="Present",S[S.NotPresent=1]="NotPresent",S[S.Unknown=2]="Unknown"})(i=e.ValueKinds||(e.ValueKinds={})),e.ValueKind={Present:i.Present,NotPresent:i.NotPresent,Unknown:i.Unknown};function a(S,N){return Va(N.T,S,N,i.NotPresent)}e.Undefined=a;function s(S,N,l){return Va(S,N,l,i.Present)}e.ofConst=s;function x(S){return Mn(S)}e.ofLambda=x;function m(S,N){return x({value:l=>l+S,rowCount:Math.max(N-S+1,0),schema:t.int})}e.range=m;function h(S){return Pt(S)}e.ofArray=h;function z(S){return Pt({array:S,schema:t.int})}e.ofIntArray=z;function _(S){return Pt({array:S,schema:t.float})}e.ofFloatArray=_;function D(S){return Pt({array:S,schema:t.str})}e.ofStringArray=D;function f(S){return Pt({array:S,schema:t.Aliased(t.str)})}e.ofStringAliasArray=f;function R(S,N=","){return Pt({array:S,schema:t.List(N,l=>l)})}e.ofStringListArray=R;function w(S){let{count:N,data:l,indices:u}=S;return Mn({value:o=>Gr(l,u[2*o],u[2*o+1])||0,rowCount:N,schema:t.int})}e.ofIntTokens=w;function P(S){let{count:N,data:l,indices:u}=S;return Mn({value:o=>Ga(l,u[2*o],u[2*o+1])||0,rowCount:N,schema:t.float})}e.ofFloatTokens=P;function F(S){let{count:N,data:l,indices:u}=S;return Mn({value:o=>{let d=l.substring(u[2*o],u[2*o+1]);return d==="."||d==="?"?"":d},rowCount:N,schema:t.str})}e.ofStringTokens=F;function B(S,N,l){return _c(S,N,l)}e.window=B;function X(S,N,l=!0){return Pc(S,N,l)}e.view=X;function Y(S){return gc(S)}e.createFirstIndexMap=Y;function U(S){return vc(S)}e.createIndexer=U;function E(S,N,l){return zc(S,N,l||Array)}e.mapToArray=E;function C(S,N){return Ac(S,N)}e.areEqual=C;function G(S,N){return Rc(S,N)}e.indicesOf=G;function J(S,N){return S.__array?S:S.isDefined?Pt({array:S.toArray({array:N}),schema:S.schema,valueKind:S.valueKind}):a(S.rowCount,S.schema)}e.asArrayColumn=J;function ee(S,N,l=0){if(!S.isDefined)return;let u=S.__array;if(u)for(let o=0,d=u.length;o<d;o++)N[l+o]=u[o];else for(let o=0,d=S.rowCount;o<d;o++)N[l+o]=S.value(o)}e.copyToArray=ee;function pe(S){for(let N=0,l=S.rowCount;N<l;N++)if(N!==S.value(N))return!1;return!0}e.isIdentity=pe})(St||(St={}));function gc(e){let t=new Map;for(let n=0,i=e.rowCount;n<i;n++){let a=e.value(n);t.has(a)||t.set(e.value(n),n)}return t}function vc(e){let t=new Map;for(let n=0,i=e.rowCount;n<i;n++){let a=e.value(n);t.has(a)||t.set(e.value(n),n)}return n=>t.has(n)?t.get(n):-1}function Va(e,t,n,i){let a=s=>e;return{schema:n,__array:void 0,isDefined:i===St.ValueKinds.Present,rowCount:t,value:a,valueKind:s=>i,toArray:s=>{let{array:x}=fn(t,s);for(let m=0,h=x.length;m<h;m++)x[m]=e;return x},areValuesEqual:(s,x)=>!0}}function Mn({value:e,valueKind:t,areValuesEqual:n,rowCount:i,schema:a}){return{schema:a,__array:void 0,isDefined:!0,rowCount:i,value:e,valueKind:t||(s=>St.ValueKinds.Present),toArray:s=>{let{array:x,start:m}=fn(i,s);for(let h=0,z=x.length;h<z;h++)x[h]=e(h+m);return x},areValuesEqual:n||((s,x)=>e(s)===e(x))}}function Pt({array:e,schema:t,valueKind:n}){let i=e.length,a=t.T,s=t.valueType==="str"?t.transform==="lowercase"?m=>{let h=e[m];return typeof h=="string"?h.toLowerCase():`${h??a}`.toLowerCase()}:t.transform==="uppercase"?m=>{let h=e[m];return typeof h=="string"?h.toUpperCase():`${h??a}`.toUpperCase()}:m=>{let h=e[m];return typeof h=="string"?h:`${h??a}`}:m=>e[m],x=Lr(e);return{schema:t,__array:e,isDefined:!0,rowCount:i,value:s,valueKind:n||(m=>St.ValueKinds.Present),toArray:t.valueType==="str"?t.transform==="lowercase"?m=>{let{start:h,end:z}=kt(i,m),_=new(m&&typeof m.array<"u"?m.array:e.constructor)(z-h);for(let D=0,f=z-h;D<f;D++){let R=e[h+D];_[D]=typeof R=="string"?R.toLowerCase():`${R??a}`.toLowerCase()}return _}:t.transform==="uppercase"?m=>{let{start:h,end:z}=kt(i,m),_=new(m&&typeof m.array<"u"?m.array:e.constructor)(z-h);for(let D=0,f=z-h;D<f;D++){let R=e[h+D];_[D]=typeof R=="string"?R.toUpperCase():`${R??a}`.toUpperCase()}return _}:m=>{let{start:h,end:z}=kt(i,m),_=new(m&&typeof m.array<"u"?m.array:e.constructor)(z-h);for(let D=0,f=z-h;D<f;D++){let R=e[h+D];_[D]=typeof R=="string"?R:`${R??a}`}return _}:x?m=>kr(e,m):m=>{let{start:h,end:z}=kt(i,m);if(h===0&&z===e.length)return e;let _=new(m&&typeof m.array<"u"?m.array:e.constructor)(z-h);for(let D=0,f=z-h;D<f;D++)_[D]=e[h+D];return _},areValuesEqual:(m,h)=>e[m]===e[h]}}function _c(e,t,n){return e.isDefined?t===0&&n===e.rowCount?e:e.__array&&Lr(e.__array)?bc(e,t,n):Tc(e,t,n):St.Undefined(n-t,e.schema)}function bc(e,t,n){let i=kr(e.__array,{start:t,end:n}),a=e.valueKind;return Pt({array:i,schema:e.schema,valueKind:s=>a(t+s)})}function Tc(e,t,n){let i=e.value,a=e.valueKind,s=e.areValuesEqual,x=t===0?i:h=>i(h+t),m=n-t;return{schema:e.schema,__array:void 0,isDefined:e.isDefined,rowCount:m,value:x,valueKind:t===0?a:h=>a(h+t),toArray:h=>{let{array:z}=fn(m,h);for(let _=0,D=z.length;_<D;_++)z[_]=i(_+t);return z},areValuesEqual:t===0?s:(h,z)=>s(h+t,z+t)}}function Ec(e,t){if(e.length!==t)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==n)return!1;return!0}function Pc(e,t,n){return e.rowCount===0||n&&Ec(t,e.rowCount)?e:e.__array&&typeof e.value(0)==typeof e.__array[0]?Cc(e,t):Ic(e,t)}function Cc(e,t){let n=e.__array,i=new n.constructor(t.length);for(let s=0,x=t.length;s<x;s++)i[s]=n[t[s]];let a=e.valueKind;return Pt({array:i,schema:e.schema,valueKind:s=>a(t[s])})}function Ic(e,t){let n=e.value,i=e.valueKind,a=e.areValuesEqual,s=m=>n(t[m]),x=t.length;return{schema:e.schema,__array:void 0,isDefined:e.isDefined,rowCount:x,value:s,valueKind:m=>i(t[m]),toArray:m=>{let{array:h}=fn(x,m);for(let z=0,_=h.length;z<_;z++)h[z]=n(t[z]);return h},areValuesEqual:(m,h)=>a(t[m],t[h])}}function zc(e,t,n){let i=new n(e.rowCount);for(let a=0,s=e.rowCount;a<s;a++)i[a]=t(e.value(a));return i}function Ac(e,t){return e===t?!0:e.rowCount!==t.rowCount||e.isDefined!==t.isDefined||e.schema.valueType!==t.schema.valueType?!1:e.__array&&t.__array?wc(e,t):Sc(e,t)}function wc(e,t){let n=e.__array,i=t.__array;for(let a=0,s=e.rowCount;a<s;a++)if(n[a]!==i[a])return!1;return!0}function Sc(e,t){let n=e.value,i=t.value;for(let a=0,s=e.rowCount;a<s;a++)if(n(a)!==i(a))return!1;return!0}function Rc(e,t){let n=[],i=e.value;for(let a=0,s=e.rowCount;a<s;a++)t(i(a))&&(n[n.length]=a);return n}var Q1=Je();var nx=Je();var Rx=Je();var Qx=new Uint8Array(4);var c2=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]);var Mc=Je();var Fc=-1;function Fn(e){var t;let n=(t=e?.TEXTURE_2D)!==null&&t!==void 0?t:3553;return{id:Mc(),target:n,format:Fc,internalFormat:0,type:0,filter:0,getWidth:()=>0,getHeight:()=>0,getDepth:()=>0,getByteCount:()=>0,define:()=>{},load:()=>{},mipmap:()=>{},bind:i=>{e&&(e.activeTexture(e.TEXTURE0+i),e.bindTexture(n,null))},unbind:i=>{e&&(e.activeTexture(e.TEXTURE0+i),e.bindTexture(n,null))},attachFramebuffer:()=>{throw new Error("cannot attach null-texture to a framebuffer")},detachFramebuffer:()=>{throw new Error("cannot detach null-texture from a framebuffer")},reset:()=>{},destroy:()=>{}}}function E2(e,t,n,i){for(let a=t;a<n;++a)e[a]=i*255;return!0}function Bc(e,t){if(t===0||e.length<t)return 0;let n=0;for(let i=0;i<t;++i)n+=e[i];return n/(255*t)}function Nc(e,t){if(t===0||e.length<t)return 1;let n=255;for(let i=0;i<t;++i)e[i]>0&&e[i]<n&&(n=e[i]);return n/255}function P2(e,t,n){e.fill(0,t,n)}function C2(e,t,n){let i=wo(Math.max(1,e),1,Uint8Array,n&&n.tTransparency.ref.value.array);return n?(je.update(n.tTransparency,i),je.update(n.uTransparencyTexDim,yt.create(i.width,i.height)),je.updateIfChanged(n.dTransparency,e>0),je.updateIfChanged(n.transparencyAverage,Bc(i.array,e)),je.updateIfChanged(n.transparencyMin,Nc(i.array,e)),je.updateIfChanged(n.dTransparencyType,t),n):{tTransparency:je.create(i),uTransparencyTexDim:je.create(yt.create(i.width,i.height)),dTransparency:je.create(e>0),transparencyAverage:je.create(0),transparencyMin:je.create(1),tTransparencyGrid:je.create(Fn()),uTransparencyGridDim:je.create(y.create(1,1,1)),uTransparencyGridTransform:je.create(Mt.create(0,0,0,1)),dTransparencyType:je.create(t),uTransparencyStrength:je.create(1)}}var Ua={array:new Uint8Array(1),width:1,height:1};function I2(e){return e?(je.update(e.tTransparency,Ua),je.update(e.uTransparencyTexDim,yt.create(1,1)),e):{tTransparency:je.create(Ua),uTransparencyTexDim:je.create(yt.create(1,1)),dTransparency:je.create(!1),transparencyAverage:je.create(0),transparencyMin:je.create(1),tTransparencyGrid:je.create(Fn()),uTransparencyGridDim:je.create(y.create(1,1,1)),uTransparencyGridTransform:je.create(Mt.create(0,0,0,1)),dTransparencyType:je.create("groupInstance"),uTransparencyStrength:je.create(1)}}export{Ar as a,Je as b,je as c,_d as d,bd as e,yt as f,Qe as g,it as h,Kt as i,un as j,dn as k,ot as l,Ct as m,xn as n,ie as o,y as p,Er as q,Qu as r,Ks as s,ed as t,td as u,Mt as v,Jt as w,Sf as x,Rf as y,ja as z,Mf as A,q as B,ke as C,We as D,nt as E,lt as F,zu as G,sn as H,wo as I,sd as J,cd as K,wt as L,La as M,Fn as N,E2 as O,Bc as P,Nc as Q,P2 as R,C2 as S,I2 as T};
