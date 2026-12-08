(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();var dd={exports:{}},hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cv;function KM(){if(cv)return hl;cv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,c,f){var h=null;if(f!==void 0&&(h=""+f),c.key!==void 0&&(h=""+c.key),"key"in c){f={};for(var d in c)d!=="key"&&(f[d]=c[d])}else f=c;return c=f.ref,{$$typeof:o,type:r,key:h,ref:c!==void 0?c:null,props:f}}return hl.Fragment=e,hl.jsx=i,hl.jsxs=i,hl}var uv;function ZM(){return uv||(uv=1,dd.exports=KM()),dd.exports}var Y=ZM(),pd={exports:{}},me={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fv;function QM(){if(fv)return me;fv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),M=Symbol.iterator;function A(D){return D===null||typeof D!="object"?null:(D=M&&D[M]||D["@@iterator"],typeof D=="function"?D:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function L(D,W,_t){this.props=D,this.context=W,this.refs=x,this.updater=_t||N}L.prototype.isReactComponent={},L.prototype.setState=function(D,W){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,W,"setState")},L.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function z(){}z.prototype=L.prototype;function C(D,W,_t){this.props=D,this.context=W,this.refs=x,this.updater=_t||N}var G=C.prototype=new z;G.constructor=C,S(G,L.prototype),G.isPureReactComponent=!0;var P=Array.isArray;function U(){}var B={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function b(D,W,_t){var dt=_t.ref;return{$$typeof:o,type:D,key:W,ref:dt!==void 0?dt:null,props:_t}}function H(D,W){return b(D.type,W,D.props)}function it(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function st(D){var W={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(_t){return W[_t]})}var mt=/\/+/g;function gt(D,W){return typeof D=="object"&&D!==null&&D.key!=null?st(""+D.key):W.toString(36)}function j(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(U,U):(D.status="pending",D.then(function(W){D.status==="pending"&&(D.status="fulfilled",D.value=W)},function(W){D.status==="pending"&&(D.status="rejected",D.reason=W)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function ot(D,W,_t,dt,Rt){var Vt=typeof D;(Vt==="undefined"||Vt==="boolean")&&(D=null);var Dt=!1;if(D===null)Dt=!0;else switch(Vt){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(D.$$typeof){case o:case e:Dt=!0;break;case v:return Dt=D._init,ot(Dt(D._payload),W,_t,dt,Rt)}}if(Dt)return Rt=Rt(D),Dt=dt===""?"."+gt(D,0):dt,P(Rt)?(_t="",Dt!=null&&(_t=Dt.replace(mt,"$&/")+"/"),ot(Rt,W,_t,"",function(se){return se})):Rt!=null&&(it(Rt)&&(Rt=H(Rt,_t+(Rt.key==null||D&&D.key===Rt.key?"":(""+Rt.key).replace(mt,"$&/")+"/")+Dt)),W.push(Rt)),1;Dt=0;var yt=dt===""?".":dt+":";if(P(D))for(var It=0;It<D.length;It++)dt=D[It],Vt=yt+gt(dt,It),Dt+=ot(dt,W,_t,Vt,Rt);else if(It=A(D),typeof It=="function")for(D=It.call(D),It=0;!(dt=D.next()).done;)dt=dt.value,Vt=yt+gt(dt,It++),Dt+=ot(dt,W,_t,Vt,Rt);else if(Vt==="object"){if(typeof D.then=="function")return ot(j(D),W,_t,dt,Rt);throw W=String(D),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function Z(D,W,_t){if(D==null)return D;var dt=[],Rt=0;return ot(D,dt,"","",function(Vt){return W.call(_t,Vt,Rt++)}),dt}function Mt(D){if(D._status===-1){var W=D._result,_t=W();_t.then(function(dt){(D._status===0||D._status===-1)&&(D._status=1,D._result=dt,_t.status===void 0&&(_t.status="fulfilled",_t.value=dt))},function(dt){(D._status===0||D._status===-1)&&(D._status=2,D._result=dt,_t.status===void 0&&(_t.status="rejected",_t.reason=dt))}),D._status===-1&&(D._status=0,D._result=_t)}if(D._status===1)return D._result.default;throw D._result}var Tt=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Nt(D){var W=B.T,_t={};_t.types=W!==null?W.types:null,B.T=_t;try{var dt=D(),Rt=B.S;Rt!==null&&Rt(_t,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(U,Tt)}catch(Vt){Tt(Vt)}finally{W!==null&&_t.types!==null&&(W.types=_t.types),B.T=W}}function ee(D){var W=B.T;if(W!==null){var _t=W.types;_t===null?W.types=[D]:_t.indexOf(D)===-1&&_t.push(D)}else Nt(ee.bind(null,D))}var ye={map:Z,forEach:function(D,W,_t){Z(D,function(){W.apply(this,arguments)},_t)},count:function(D){var W=0;return Z(D,function(){W++}),W},toArray:function(D){return Z(D,function(W){return W})||[]},only:function(D){if(!it(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return me.Activity=m,me.Children=ye,me.Component=L,me.Fragment=i,me.Profiler=c,me.PureComponent=C,me.StrictMode=r,me.Suspense=p,me.ViewTransition=y,me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,me.__COMPILER_RUNTIME={__proto__:null,c:function(D){return B.H.useMemoCache(D)}},me.addTransitionType=ee,me.cache=function(D){return function(){return D.apply(null,arguments)}},me.cacheSignal=function(){return null},me.cloneElement=function(D,W,_t){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var dt=S({},D.props),Rt=D.key;if(W!=null)for(Vt in W.key!==void 0&&(Rt=""+W.key),W)!R.call(W,Vt)||Vt==="key"||Vt==="__self"||Vt==="__source"||Vt==="ref"&&W.ref===void 0||(dt[Vt]=W[Vt]);var Vt=arguments.length-2;if(Vt===1)dt.children=_t;else if(1<Vt){for(var Dt=Array(Vt),yt=0;yt<Vt;yt++)Dt[yt]=arguments[yt+2];dt.children=Dt}return b(D.type,Rt,dt)},me.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},me.createElement=function(D,W,_t){var dt,Rt={},Vt=null;if(W!=null)for(dt in W.key!==void 0&&(Vt=""+W.key),W)R.call(W,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(Rt[dt]=W[dt]);var Dt=arguments.length-2;if(Dt===1)Rt.children=_t;else if(1<Dt){for(var yt=Array(Dt),It=0;It<Dt;It++)yt[It]=arguments[It+2];Rt.children=yt}if(D&&D.defaultProps)for(dt in Dt=D.defaultProps,Dt)Rt[dt]===void 0&&(Rt[dt]=Dt[dt]);return b(D,Vt,Rt)},me.createRef=function(){return{current:null}},me.forwardRef=function(D){return{$$typeof:d,render:D}},me.isValidElement=it,me.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:Mt}},me.memo=function(D,W){return{$$typeof:_,type:D,compare:W===void 0?null:W}},me.startTransition=Nt,me.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},me.use=function(D){return B.H.use(D)},me.useActionState=function(D,W,_t){return B.H.useActionState(D,W,_t)},me.useCallback=function(D,W){return B.H.useCallback(D,W)},me.useContext=function(D){return B.H.useContext(D)},me.useDebugValue=function(){},me.useDeferredValue=function(D,W){return B.H.useDeferredValue(D,W)},me.useEffect=function(D,W){return B.H.useEffect(D,W)},me.useEffectEvent=function(D){return B.H.useEffectEvent(D)},me.useId=function(){return B.H.useId()},me.useImperativeHandle=function(D,W,_t){return B.H.useImperativeHandle(D,W,_t)},me.useInsertionEffect=function(D,W){return B.H.useInsertionEffect(D,W)},me.useLayoutEffect=function(D,W){return B.H.useLayoutEffect(D,W)},me.useMemo=function(D,W){return B.H.useMemo(D,W)},me.useOptimistic=function(D,W){return B.H.useOptimistic(D,W)},me.useReducer=function(D,W,_t){return B.H.useReducer(D,W,_t)},me.useRef=function(D){return B.H.useRef(D)},me.useState=function(D){return B.H.useState(D)},me.useSyncExternalStore=function(D,W,_t){return B.H.useSyncExternalStore(D,W,_t)},me.useTransition=function(){return B.H.useTransition()},me.version="19.3.1",me}var hv;function Fp(){return hv||(hv=1,pd.exports=QM()),pd.exports}var oe=Fp(),md={exports:{}},dl={},gd={exports:{}},_d={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dv;function JM(){return dv||(dv=1,(function(o){function e(j,ot){var Z=j.length;j.push(ot);t:for(;0<Z;){var Mt=Z-1>>>1,Tt=j[Mt];if(0<c(Tt,ot))j[Mt]=ot,j[Z]=Tt,Z=Mt;else break t}}function i(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var ot=j[0],Z=j.pop();if(Z!==ot){j[0]=Z;t:for(var Mt=0,Tt=j.length,Nt=Tt>>>1;Mt<Nt;){var ee=2*(Mt+1)-1,ye=j[ee],D=ee+1,W=j[D];if(0>c(ye,Z))D<Tt&&0>c(W,ye)?(j[Mt]=W,j[D]=Z,Mt=D):(j[Mt]=ye,j[ee]=Z,Mt=ee);else if(D<Tt&&0>c(W,Z))j[Mt]=W,j[D]=Z,Mt=D;else break t}}return ot}function c(j,ot){var Z=j.sortIndex-ot.sortIndex;return Z!==0?Z:j.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],_=[],v=1,m=null,y=3,M=!1,A=!1,N=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function C(j){for(var ot=i(_);ot!==null;){if(ot.callback===null)r(_);else if(ot.startTime<=j)r(_),ot.sortIndex=ot.expirationTime,e(p,ot);else break;ot=i(_)}}function G(j){if(N=!1,C(j),!A)if(i(p)!==null)A=!0,P||(P=!0,it());else{var ot=i(_);ot!==null&&gt(G,ot.startTime-j)}}var P=!1,U=-1,B=5,R=-1;function b(){return S?!0:!(o.unstable_now()-R<B)}function H(){if(S=!1,P){var j=o.unstable_now();R=j;var ot=!0;try{t:{A=!1,N&&(N=!1,L(U),U=-1),M=!0;var Z=y;try{e:{for(C(j),m=i(p);m!==null&&!(m.expirationTime>j&&b());){var Mt=m.callback;if(typeof Mt=="function"){m.callback=null,y=m.priorityLevel;var Tt=Mt(m.expirationTime<=j);if(j=o.unstable_now(),typeof Tt=="function"){m.callback=Tt,C(j),ot=!0;break e}m===i(p)&&r(p),C(j)}else r(p);m=i(p)}if(m!==null)ot=!0;else{var Nt=i(_);Nt!==null&&gt(G,Nt.startTime-j),ot=!1}}break t}finally{m=null,y=Z,M=!1}ot=void 0}}finally{ot?it():P=!1}}}var it;if(typeof z=="function")it=function(){z(H)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,mt=st.port2;st.port1.onmessage=H,it=function(){mt.postMessage(null)}}else it=function(){x(H,0)};function gt(j,ot){U=x(function(){j(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(j){switch(y){case 1:case 2:case 3:var ot=3;break;default:ot=y}var Z=y;y=ot;try{return j()}finally{y=Z}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(j,ot){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var Z=y;y=j;try{return ot()}finally{y=Z}},o.unstable_scheduleCallback=function(j,ot,Z){var Mt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?Mt+Z:Mt):Z=Mt,j){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=Z+Tt,j={id:v++,callback:ot,priorityLevel:j,startTime:Z,expirationTime:Tt,sortIndex:-1},Z>Mt?(j.sortIndex=Z,e(_,j),i(p)===null&&j===i(_)&&(N?(L(U),U=-1):N=!0,gt(G,Z-Mt))):(j.sortIndex=Tt,e(p,j),A||M||(A=!0,P||(P=!0,it()))),j},o.unstable_shouldYield=b,o.unstable_wrapCallback=function(j){var ot=y;return function(){var Z=y;y=ot;try{return j.apply(this,arguments)}finally{y=Z}}}})(_d)),_d}var pv;function $M(){return pv||(pv=1,gd.exports=JM()),gd.exports}var vd={exports:{}},jn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mv;function t1(){if(mv)return jn;mv=1;var o=Fp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)m+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,y){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:y}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return jn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,jn.browser=function(v){return{$$typeof:f,_reason:v}},jn.createPortal=function(v,m){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,y)},jn.flushSync=function(v){var m=p.T,y=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=m,r.p=y,r.d.f()}},jn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},jn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},jn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var y=m.as,M=_(y,m.crossOrigin),A=typeof m.integrity=="string"?m.integrity:void 0,N=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;y==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:A,fetchPriority:N}):y==="script"&&r.d.X(v,{crossOrigin:M,integrity:A,fetchPriority:N,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},jn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var y=_(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},jn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var y=m.as,M=_(y,m.crossOrigin);r.d.L(v,y,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},jn.preloadModule=function(v,m){if(typeof v=="string")if(m){var y=_(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},jn.requestFormReset=function(v){r.d.r(v)},jn.unstable_batchedUpdates=function(v,m){return v(m)},jn.useFormState=function(v,m,y){return p.H.useFormState(v,m,y)},jn.useFormStatus=function(){return p.H.useHostTransitionStatus()},jn.version="19.3.1",jn}var gv;function e1(){if(gv)return vd.exports;gv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),vd.exports=t1(),vd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _v;function n1(){if(_v)return dl;_v=1;var o=$M(),e=Fp(),i=e1();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function _(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return p(l),t;if(u===s)return p(l),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=u;else{for(var g=!1,T=l.child;T;){if(T===a){g=!0,a=l,s=u;break}if(T===s){g=!0,s=l,a=u;break}T=T.sibling}if(!g){for(T=u.child;T;){if(T===a){g=!0,a=u,s=l;break}if(T===s){g=!0,s=u,a=l;break}T=T.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,l,u))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function A(t){var n=[null,null],a=y(t);return a===null||N(n,t,a.child,{foundSelf:!1}),n}function N(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&N(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,L=null;function z(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function C(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(x=t),!0):!1}function G(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var u=n;u;u=a(u))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var U=Object.assign,B=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),it=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),mt=Symbol.for("react.consumer"),gt=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),Tt=Symbol.for("react.lazy"),Nt=Symbol.for("react.activity"),ee=Symbol.for("react.legacy_hidden"),ye=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),_t=Symbol.iterator;function dt(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Symbol.for("react.client.reference");function Vt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Rt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case st:return"Profiler";case it:return"StrictMode";case ot:return"Suspense";case Z:return"SuspenseList";case Nt:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case b:return"Portal";case gt:return t.displayName||"Context";case mt:return(t._context.displayName||"Context")+".Consumer";case j:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return n=t.displayName||null,n!==null?n:Vt(t.type)||"Memo";case Tt:n=t._payload,t=t._init;try{return Vt(t(n))}catch{}}return null}var Dt=Array.isArray,yt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,It=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},F=[],Ge=-1;function le(t){return{current:t}}function Wt(t){0>Ge||(t.current=F[Ge],F[Ge]=null,Ge--)}function Et(t,n){Ge++,F[Ge]=t.current,t.current=n}var ge=le(null),Kt=le(null),O=le(null),E=le(null);function J(t,n){switch(Et(O,n),Et(Kt,t),Et(ge,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?v_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=v_(n),t=x_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Wt(ge),Et(ge,t)}function V(){Wt(ge),Wt(Kt),Wt(O)}function lt(t){var n=t.memoizedState;n!==null&&(qr._currentValue=n.memoizedState,Et(E,t)),n=ge.current;var a=x_(n,t.type);n!==a&&(Et(Kt,t),Et(ge,a))}function ct(t){Kt.current===t&&(Wt(ge),Wt(Kt)),E.current===t&&(Wt(E),qr._currentValue=se)}var Bt,At;function Ut(t){if(Bt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Bt=n&&n[1]||"",At=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Bt+t+At}var he=!1;function Ct(t,n){if(!t||he)return"";he=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(Pt){var q=Pt}Reflect.construct(t,[],xt)}else{try{xt.call()}catch(Pt){q=Pt}xt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new t}finally{xt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Pt){q=Pt}(xt=t())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(Pt){if(Pt&&q&&typeof Pt.stack=="string")return[Pt.stack,q.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),g=u[0],T=u[1];if(g&&T){var I=g.split(`
`),Q=T.split(`
`);for(l=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;l<Q.length&&!Q[l].includes("DetermineComponentFrameRoot");)l++;if(s===I.length||l===Q.length)for(s=I.length-1,l=Q.length-1;1<=s&&0<=l&&I[s]!==Q[l];)l--;for(;1<=s&&0<=l;s--,l--)if(I[s]!==Q[l]){if(s!==1||l!==1)do if(s--,l--,0>l||I[s]!==Q[l]){var rt=`
`+I[s].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=s&&0<=l);break}}}finally{he=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ut(a):""}function jt(t,n){switch(t.tag){case 26:case 27:case 5:return Ut(t.type);case 16:return Ut("Lazy");case 13:return t.child!==n&&n!==null?Ut("Suspense Fallback"):Ut("Suspense");case 19:return Ut("SuspenseList");case 0:case 15:return Ct(t.type,!1);case 11:return Ct(t.type.render,!1);case 1:return Ct(t.type,!0);case 31:return Ut("Activity");case 30:return Ut("ViewTransition");default:return""}}function Zt(t){try{var n="",a=null;do n+=jt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ne=Object.prototype.hasOwnProperty,Ft=o.unstable_scheduleCallback,ce=o.unstable_cancelCallback,de=o.unstable_shouldYield,He=o.unstable_requestPaint,X=o.unstable_now,Gt=o.unstable_getCurrentPriorityLevel,pt=o.unstable_ImmediatePriority,St=o.unstable_UserBlockingPriority,Ht=o.unstable_NormalPriority,kt=o.unstable_LowPriority,pe=o.unstable_IdlePriority,ze=o.log,hn=o.unstable_setDisableYieldValue,ht=null,bt=null;function Yt(t){if(typeof ze=="function"&&hn(t),bt&&typeof bt.setStrictMode=="function")try{bt.setStrictMode(ht,t)}catch{}}var $t=Math.clz32?Math.clz32:ri,_e=Math.log,Ce=Math.LN2;function ri(t){return t>>>=0,t===0?32:31-(_e(t)/Ce|0)|0}var Yn=256,ti=262144,Cn=4194304;function wn(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Dn(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var T=s&134217727;return T!==0?(s=T&~u,s!==0?l=wn(s):(g&=T,g!==0?l=wn(g):a||(a=T&~t,a!==0&&(l=wn(a))))):(T=s&~u,T!==0?l=wn(T):g!==0?l=wn(g):a||(a=s&~t,a!==0&&(l=wn(a)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:l}function In(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function bs(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-$t(a),l=1<<s;n|=t[s],a&=~l}return n}function Hu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ul(){var t=Cn;return Cn<<=1,(Cn&62914560)===0&&(Cn=4194304),t}function Eo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function As(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Vu(t,n,a,s,l,u){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,I=t.expirationTimes,Q=t.hiddenUpdates;for(a=g&~a;0<a;){var rt=31-$t(a),xt=1<<rt;T[rt]=0,I[rt]=-1;var q=Q[rt];if(q!==null)for(Q[rt]=null,rt=0;rt<q.length;rt++){var at=q[rt];at!==null&&(at.lane&=-536870913)}a&=~xt}s!==0&&Ll(t,s,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~n))}function Ll(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-$t(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function w(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-$t(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function $(t,n){var a=n&-n;return a=(a&42)!==0?1:ut(a),(a&(t.suspendedLanes|n))!==0?0:a}function ut(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ft(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function tt(){var t=It.p;return t!==0?t:(t=window.event,t===void 0?32:nv(t.type))}function wt(t,n){var a=It.p;try{return It.p=t,n()}finally{It.p=a}}var Ot=Math.random().toString(36).slice(2),Lt="__reactFiber$"+Ot,zt="__reactProps$"+Ot,ae="__reactContainer$"+Ot,ue="__reactEvents$"+Ot,ie="__reactListeners$"+Ot,Le="__reactHandles$"+Ot,Ie="__reactResources$"+Ot,$e="__reactMarker$"+Ot,Ze="__reactLoad$"+Ot;function Te(t){delete t[Lt],delete t[zt],delete t[ie],delete t[Le]}function Jt(t){var n;if(n=t[Lt])return n;for(var a=t.parentNode;a;){if(n=a[ae]||a[Lt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=z_(t);t!==null;){if(a=t[Lt])return a;t=z_(t)}return n}t=a,a=t.parentNode}return null}function sn(t){if(t=t[Lt]||t[ae]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function we(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Nn(t){var n=t[Ie];return n||(n=t[Ie]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function an(t){t[$e]=!0}function qn(t){t[Ze]=void 0}var Fa=new Set,Qe={};function mn(t,n){Mn(t,n),Mn(t+"Capture",n)}function Mn(t,n){for(Qe[t]=n,t=0;t<n.length;t++)Fa.add(n[t])}var Bn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Fn={},ur={};function ma(t){return ne.call(ur,t)?!0:ne.call(Fn,t)?!1:Bn.test(t)?ur[t]=!0:(Fn[t]=!0,!1)}var Be=!1;function am(){var t=Be;return Be=!1,t}function Ol(t,n,a){if(ma(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Pl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ga(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function gi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function sm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function my(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,u.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Gu(t){if(!t._valueTracker){var n=sm(t)?"checked":"value";t._valueTracker=my(t,n,""+t[n])}}function rm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=sm(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var gy=/[\n"\\]/g;function Ri(t){return t.replace(gy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ku(t,n,a,s,l,u,g,T){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+gi(n)):t.value!==""+gi(n)&&(t.value=""+gi(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Xu(t,gi(t.value)):Xu(t,gi(n)):a!=null?Xu(t,gi(a)):s!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+gi(T):t.removeAttribute("name")}function om(t,n,a,s,l,u,g,T){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Gu(t);return}a=a!=null?""+gi(a):"",n=n!=null?""+gi(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=T?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Gu(t)}function Xu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function fr(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+gi(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function lm(t,n,a){if(n!=null&&(n=""+gi(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+gi(a):""}function cm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Dt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=gi(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Gu(t)}function hr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var _y=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function um(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||_y.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function fm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Be=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(um(t,l,s),Be=!0)}else for(var u in n)n.hasOwnProperty(u)&&um(t,u,n[u])}function ju(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),xy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zl(t){return xy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function $i(){}var Yu=null;function qu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var dr=null,pr=null;function hm(t){var n=sn(t);if(n&&(t=n.stateNode)){var a=t[zt]||null;t:switch(t=n.stateNode,n.type){case"input":if(ku(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ri(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[zt]||null;if(!l)throw Error(r(90));ku(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&rm(s)}break t;case"textarea":lm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&fr(t,!!a.multiple,n,!1)}}}var Wu=!1;function dm(t,n,a){if(Wu)return t(n,a);Wu=!0;try{var s=t(n);return s}finally{if(Wu=!1,(dr!==null||pr!==null)&&(zc(),dr&&(n=dr,t=pr,pr=dr=null,hm(n),t)))for(n=0;n<t.length;n++)hm(t[n])}}function To(t,n){var a=t.stateNode;if(a===null)return null;var s=a[zt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var _a=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ku=!1;if(_a)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){Ku=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{Ku=!1}var Ha=null,Zu=null,Il=null;function pm(){if(Il)return Il;var t,n=Zu,a=n.length,s,l="value"in Ha?Ha.value:Ha.textContent,u=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(s=1;s<=g&&n[a-s]===l[u-s];s++);return Il=l.slice(t,1<s?1-s:void 0)}function Bl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Fl(){return!0}function mm(){return!1}function ei(t){function n(a,s,l,u,g){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(u):u[T]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Fl:mm,this.isPropagationStopped=mm,this}return U(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Fl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Fl)},persist:function(){},isPersistent:Fl}),n}var Va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hl=ei(Va),Ao=U({},Va,{view:0,detail:0}),yy=ei(Ao),Qu,Ju,Ro,Vl=U({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ro&&(Ro&&t.type==="mousemove"?(Qu=t.screenX-Ro.screenX,Ju=t.screenY-Ro.screenY):Ju=Qu=0,Ro=t),Qu)},movementY:function(t){return"movementY"in t?t.movementY:Ju}}),gm=ei(Vl),Sy=U({},Vl,{dataTransfer:0}),My=ei(Sy),Ey=U({},Ao,{relatedTarget:0}),$u=ei(Ey),Ty=U({},Va,{animationName:0,elapsedTime:0,pseudoElement:0}),by=ei(Ty),Ay=U({},Va,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ry=ei(Ay),Cy=U({},Va,{data:0}),_m=ei(Cy),wy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ny={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Uy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ny[t])?!!n[t]:!1}function tf(){return Uy}var Ly=U({},Ao,{key:function(t){if(t.key){var n=wy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Bl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Dy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Bl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Oy=ei(Ly),Py=U({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vm=ei(Py),zy=U({},Va,{submitter:0}),Iy=ei(zy),By=U({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),Fy=ei(By),Hy=U({},Va,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vy=ei(Hy),Gy=U({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ky=ei(Gy),Xy=U({},Va,{newState:0,oldState:0,source:0}),jy=ei(Xy),Yy=[9,13,27,32],ef=_a&&"CompositionEvent"in window,Co=null;_a&&"documentMode"in document&&(Co=document.documentMode);var qy=_a&&"TextEvent"in window&&!Co,xm=_a&&(!ef||Co&&8<Co&&11>=Co),ym=" ",Sm=!1;function Mm(t,n){switch(t){case"keyup":return Yy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Em(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var mr=!1;function Wy(t,n){switch(t){case"compositionend":return Em(n);case"keypress":return n.which!==32?null:(Sm=!0,ym);case"textInput":return t=n.data,t===ym&&Sm?null:t;default:return null}}function Ky(t,n){if(mr)return t==="compositionend"||!ef&&Mm(t,n)?(t=pm(),Il=Zu=Ha=null,mr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return xm&&n.locale!=="ko"?null:n.data;default:return null}}var Zy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Zy[t.type]:n==="textarea"}function bm(t,n,a,s){dr?pr?pr.push(s):pr=[s]:dr=s,n=Gc(n,"onChange"),0<n.length&&(a=new Hl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var wo=null,Do=null;function Qy(t){h_(t,0)}function Gl(t){var n=we(t);if(rm(n))return t}function Am(t,n){if(t==="change")return n}var Rm=!1;if(_a){var nf;if(_a){var af="oninput"in document;if(!af){var Cm=document.createElement("div");Cm.setAttribute("oninput","return;"),af=typeof Cm.oninput=="function"}nf=af}else nf=!1;Rm=nf&&(!document.documentMode||9<document.documentMode)}function wm(){wo&&(wo.detachEvent("onpropertychange",Dm),Do=wo=null)}function Dm(t){if(t.propertyName==="value"&&Gl(Do)){var n=[];bm(n,Do,t,qu(t)),dm(Qy,n)}}function Jy(t,n,a){t==="focusin"?(wm(),wo=n,Do=a,wo.attachEvent("onpropertychange",Dm)):t==="focusout"&&wm()}function $y(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Gl(Do)}function tS(t,n){if(t==="click")return Gl(n)}function eS(t,n){if(t==="input"||t==="change")return Gl(n)}function nS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var _i=typeof Object.is=="function"?Object.is:nS;function No(t,n){if(_i(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!ne.call(n,l)||!_i(t[l],n[l]))return!1}return!0}function sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Nm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Um(t,n){var a=Nm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Nm(a)}}function Lm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Lm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Om(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=sf(t.document)}return n}function rf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var iS=_a&&"documentMode"in document&&11>=document.documentMode,gr=null,of=null,Uo=null,lf=!1;function Pm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||gr==null||gr!==sf(s)||(s=gr,"selectionStart"in s&&rf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Uo&&No(Uo,s)||(Uo=s,s=Gc(of,"onSelect"),0<s.length&&(n=new Hl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=gr)))}function Rs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var _r={animationend:Rs("Animation","AnimationEnd"),animationiteration:Rs("Animation","AnimationIteration"),animationstart:Rs("Animation","AnimationStart"),transitionrun:Rs("Transition","TransitionRun"),transitionstart:Rs("Transition","TransitionStart"),transitioncancel:Rs("Transition","TransitionCancel"),transitionend:Rs("Transition","TransitionEnd")},cf={},zm={};_a&&(zm=document.createElement("div").style,"AnimationEvent"in window||(delete _r.animationend.animation,delete _r.animationiteration.animation,delete _r.animationstart.animation),"TransitionEvent"in window||delete _r.transitionend.transition);function Cs(t){if(cf[t])return cf[t];if(!_r[t])return t;var n=_r[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in zm)return cf[t]=n[a];return t}var Im=Cs("animationend"),Bm=Cs("animationiteration"),Fm=Cs("animationstart"),aS=Cs("transitionrun"),sS=Cs("transitionstart"),rS=Cs("transitioncancel"),Hm=Cs("transitionend"),Vm=new Map,uf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uf.push("scrollEnd");function Hi(t,n){Vm.set(t,n),mn(n,[t])}var oS=0;function va(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Xi.identifierPrefix;var a=oS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Gm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ir;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function xa(t,n){return t=Gm(t),n=Gm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var kl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ci=[],vr=0,ff=0;function Xl(){for(var t=vr,n=ff=vr=0;n<t;){var a=Ci[n];Ci[n++]=null;var s=Ci[n];Ci[n++]=null;var l=Ci[n];Ci[n++]=null;var u=Ci[n];if(Ci[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}u!==0&&km(a,l,u)}}function jl(t,n,a,s){Ci[vr++]=t,Ci[vr++]=n,Ci[vr++]=a,Ci[vr++]=s,ff|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function hf(t,n,a,s){return jl(t,n,a,s),Yl(t)}function ws(t,n){return jl(t,null,null,n),Yl(t)}function km(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-$t(a),t=u.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),u):null}function Yl(t){if(50<tl)throw tl=0,Pc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var xr={};function lS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(t,n,a,s){return new lS(t,n,a,s)}function df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ya(t,n){var a=t.alternate;return a===null?(a=oi(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Xm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function ql(t,n,a,s,l,u){var g=0;if(s=t,typeof s=="function")df(s)&&(g=1);else if(typeof s=="string")g=zM(t,a,ge.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Nt:return t=oi(31,a,n,l),t.elementType=Nt,t.lanes=u,t;case H:return Ds(a.children,l,u,n);case it:g=8,l|=24;break;case st:return t=oi(12,a,n,l|2),t.elementType=st,t.lanes=u,t;case ot:return t=oi(13,a,n,l),t.elementType=ot,t.lanes=u,t;case Z:return t=oi(19,a,n,l),t.elementType=Z,t.lanes=u,t;case ee:case D:return t=l|32,t=oi(30,a,n,t),t.elementType=D,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case gt:g=10;break t;case mt:g=9;break t;case j:g=11;break t;case Mt:g=14;break t;case Tt:g=16,s=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=oi(g,a,n,l),n.elementType=t,n.type=s,n.lanes=u,n}function Ds(t,n,a,s){return t=oi(7,t,s,n),t.lanes=a,t}function pf(t,n,a){return t=oi(6,t,null,n),t.lanes=a,t}function jm(t){var n=oi(18,null,null,0);return n.stateNode=t,n}function mf(t,n,a){return n=oi(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Ym=new WeakMap;function wi(t,n){if(typeof t=="object"&&t!==null){var a=Ym.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Zt(n)},Ym.set(t,n),n)}return{value:t,source:n,stack:Zt(n)}}var yr=[],Sr=0,Wl=null,Lo=0,Di=[],Ni=0,Ga=null,ta=1,ea="";function Sa(t,n){yr[Sr++]=Lo,yr[Sr++]=Wl,Wl=t,Lo=n}function qm(t,n,a){Di[Ni++]=ta,Di[Ni++]=ea,Di[Ni++]=Ga,Ga=t;var s=ta;t=ea;var l=32-$t(s)-1;s&=~(1<<l),a+=1;var u=32-$t(n)+l;if(30<u){var g=l-l%5;u=(s&(1<<g)-1).toString(32),s>>=g,l-=g,ta=1<<32-$t(n)+l|a<<l|s,ea=u+t}else ta=1<<u|a<<l|s,ea=t}function Kl(t){t.return!==null&&(Sa(t,1),qm(t,1,0))}function gf(t){for(;t===Wl;)Wl=yr[--Sr],yr[Sr]=null,Lo=yr[--Sr],yr[Sr]=null;for(;t===Ga;)Ga=Di[--Ni],Di[Ni]=null,ea=Di[--Ni],Di[Ni]=null,ta=Di[--Ni],Di[Ni]=null}function Wm(t,n){Di[Ni++]=ta,Di[Ni++]=ea,Di[Ni++]=Ga,ta=n.id,ea=n.overflow,Ga=t}var Un=null,tn=null,Ee=!1,ka=null,Ui=!1,_f=Error(r(519));function Xa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oo(wi(n,t)),_f}function Km(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Lt]=t,n[zt]=s,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<nl.length;a++)Ae(nl[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),om(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),cm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||g_(n.textContent,a)?(s.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),s.onScroll!=null&&Ae("scroll",n),s.onScrollEnd!=null&&Ae("scrollend",n),s.onClick!=null&&(n.onclick=$i),n=!0):n=!1,n||Xa(t,!0)}function Zl(t){for(Un=t.return;Un;)switch(Un.tag){case 5:case 31:case 13:Ui=!1;return;case 27:case 3:Ui=!0;return;default:Un=Un.return}}function Mr(t){if(t!==Un)return!1;if(!Ee)return Zl(t),Ee=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||qh(t.type,t.memoizedProps)),a=!a),a&&tn&&Xa(t),Zl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));tn=P_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));tn=P_(t)}else n===27?(n=tn,rs(t.type)?(t=nd,nd=null,tn=t):tn=n):tn=Un?Oi(t.stateNode.nextSibling):null;return!0}function Ns(){tn=Un=null,Ee=!1}function vf(){var t=ka;return t!==null&&(ui===null?ui=t:ui.push.apply(ui,t),ka=null),t}function Oo(t){ka===null?ka=[t]:ka.push(t)}var xf=le(null),Us=null,Ma=null;function ja(t,n,a){Et(xf,n._currentValue),n._currentValue=a}function Ea(t){t._currentValue=xf.current,Wt(xf)}function Ql(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function yf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var g=l.child;u=u.firstContext;t:for(;u!==null;){var T=u;u=l;for(var I=0;I<n.length;I++)if(T.context===n[I]){u.lanes|=a,T=u.alternate,T!==null&&(T.lanes|=a),Ql(u.return,a,t),s||(g=null);break t}u=T.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=a,u=g.alternate,u!==null&&(u.lanes|=a),Ql(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),Ql(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Ls(t,n,a,s){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var T=l.type;_i(l.pendingProps.value,g.value)||(t!==null?t.push(T):t=[T])}}else if(l===E.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(qr):t=[qr])}l=l.return}return t!==null&&yf(n,t,a,s),n.flags|=262144,t!==null}function Jl(t){for(t=t.firstContext;t!==null;){if(!_i(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Os(t){Us=t,Ma=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Hn(t){return Zm(Us,t)}function $l(t,n){return Us===null&&Os(t),Zm(t,n)}function Zm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ma===null){if(t===null)throw Error(r(308));Ma=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ma=Ma.next=n;return a}var cS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},uS=o.unstable_scheduleCallback,fS=o.unstable_NormalPriority,gn={$$typeof:gt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Sf(){return{controller:new cS,data:new Map,refCount:0}}function Po(t){t.refCount--,t.refCount===0&&uS(fS,function(){t.controller.abort()})}function Qm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var zo=null;function hS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Io=null,Mf=0,Ps=0,Er=null;function dS(t,n){if(Io===null){var a=Io=[];Mf=0,Ps=Bh(),Er={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Mf++,n.then(Jm,Jm),n}function Jm(){if(--Mf===0&&(zo=null,Io!==null)){Er!==null&&(Er.status="fulfilled");var t=Io;Io=null,Ps=0,Er=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function pS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var $m=yt.S;yt.S=function(t,n){if(j0=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&dS(t,n),zo!==null)for(var a=Vr;a!==null;)Qm(a,zo),a=a.next;if(a=t.types,a!==null){for(var s=Vr;s!==null;)Qm(s,a),s=s.next;if(Ps!==0){s=zo,s===null&&(s=zo=[]);for(var l=0;l<a.length;l++){var u=a[l];s.indexOf(u)===-1&&s.push(u)}}}$m!==null&&$m(t,n)};var zs=le(null);function Ef(){var t=zs.current;return t!==null?t:Je.pooledCache}function tc(t,n){n===null?Et(zs,zs.current):Et(zs,n.pool)}function tg(){var t=Ef();return t===null?null:{parent:gn._currentValue,pool:t}}var Tr=Error(r(460)),Tf=Error(r(474)),ec=Error(r(542)),nc={then:function(){}};function eg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ng(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then($i,$i),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ag(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then($i,$i);else{if(t=Je,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ag(t),t}throw Bs=n,Tr}}function Is(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Bs=a,Tr):a}}var Bs=null;function ig(){if(Bs===null)throw Error(r(459));var t=Bs;return Bs=null,t}function ag(t){if(t===Tr||t===ec)throw Error(r(483))}var br=null,Bo=0;function ic(t){var n=Bo;return Bo+=1,br===null&&(br=[]),ng(br,t,n)}function Ya(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ac(t,n){throw n.$$typeof===B?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function sg(t){function n(K,k){if(t){var et=K.deletions;et===null?(K.deletions=[k],K.flags|=16):et.push(k)}}function a(K,k){if(!t)return null;for(;k!==null;)n(K,k),k=k.sibling;return null}function s(K){for(var k=new Map;K!==null;)K.key===null?k.set(K.index,K):k.set(K.key,K),K=K.sibling;return k}function l(K,k){return K=ya(K,k),K.index=0,K.sibling=null,K}function u(K,k,et){return K.index=et,t?(et=K.alternate,et!==null?(et=et.index,et<k?(K.flags|=2,k):et):(K.flags|=134217730,k)):(K.flags|=1048576,k)}function g(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function T(K,k,et,vt){return k===null||k.tag!==6?(k=pf(et,K.mode,vt),k.return=K,k):(k=l(k,et),k.return=K,k)}function I(K,k,et,vt){var qt=et.type;return qt===H?(K=rt(K,k,et.props.children,vt,et.key),Ya(K,et),K):k!==null&&(k.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===Tt&&Is(qt)===k.type)?(k=l(k,et.props),Ya(k,et),k.return=K,k):(k=ql(et.type,et.key,et.props,null,K.mode,vt),Ya(k,et),k.return=K,k)}function Q(K,k,et,vt){return k===null||k.tag!==4||k.stateNode.containerInfo!==et.containerInfo||k.stateNode.implementation!==et.implementation?(k=mf(et,K.mode,vt),k.return=K,k):(k=l(k,et.children||[]),k.return=K,k)}function rt(K,k,et,vt,qt){return k===null||k.tag!==7?(k=Ds(et,K.mode,vt,qt),k.return=K,k):(k=l(k,et),k.return=K,k)}function xt(K,k,et){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=pf(""+k,K.mode,et),k.return=K,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case R:return et=ql(k.type,k.key,k.props,null,K.mode,et),Ya(et,k),et.return=K,et;case b:return k=mf(k,K.mode,et),k.return=K,k;case Tt:return k=Is(k),xt(K,k,et)}if(Dt(k)||dt(k))return k=Ds(k,K.mode,et,null),k.return=K,k;if(typeof k.then=="function")return xt(K,ic(k),et);if(k.$$typeof===gt)return xt(K,$l(K,k),et);ac(K,k)}return null}function q(K,k,et,vt){var qt=k!==null?k.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return qt!==null?null:T(K,k,""+et,vt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case R:return et.key===qt?I(K,k,et,vt):null;case b:return et.key===qt?Q(K,k,et,vt):null;case Tt:return et=Is(et),q(K,k,et,vt)}if(Dt(et)||dt(et))return qt!==null?null:rt(K,k,et,vt,null);if(typeof et.then=="function")return q(K,k,ic(et),vt);if(et.$$typeof===gt)return q(K,k,$l(K,et),vt);ac(K,et)}return null}function at(K,k,et,vt,qt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return K=K.get(et)||null,T(k,K,""+vt,qt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case R:return K=K.get(vt.key===null?et:vt.key)||null,I(k,K,vt,qt);case b:return K=K.get(vt.key===null?et:vt.key)||null,Q(k,K,vt,qt);case Tt:return vt=Is(vt),at(K,k,et,vt,qt)}if(Dt(vt)||dt(vt))return K=K.get(et)||null,rt(k,K,vt,qt,null);if(typeof vt.then=="function")return at(K,k,et,ic(vt),qt);if(vt.$$typeof===gt)return at(K,k,et,$l(k,vt),qt);ac(k,vt)}return null}function Pt(K,k,et,vt){for(var qt=null,Ne=null,te=k,re=k=0,xn=null;te!==null&&re<et.length;re++){te.index>re?(xn=te,te=null):xn=te.sibling;var Pe=q(K,te,et[re],vt);if(Pe===null){te===null&&(te=xn);break}t&&te&&Pe.alternate===null&&n(K,te),k=u(Pe,k,re),Ne===null?qt=Pe:Ne.sibling=Pe,Ne=Pe,te=xn}if(re===et.length)return a(K,te),Ee&&Sa(K,re),qt;if(te===null){for(;re<et.length;re++)te=xt(K,et[re],vt),te!==null&&(k=u(te,k,re),Ne===null?qt=te:Ne.sibling=te,Ne=te);return Ee&&Sa(K,re),qt}for(te=s(te);re<et.length;re++)xn=at(te,K,re,et[re],vt),xn!==null&&(t&&(Pe=xn.alternate,Pe!==null&&te.delete(Pe.key===null?re:Pe.key)),k=u(xn,k,re),Ne===null?qt=xn:Ne.sibling=xn,Ne=xn);return t&&te.forEach(function(fs){return n(K,fs)}),Ee&&Sa(K,re),qt}function Qt(K,k,et,vt){if(et==null)throw Error(r(151));for(var qt=null,Ne=null,te=k,re=k=0,xn=null,Pe=et.next();te!==null&&!Pe.done;re++,Pe=et.next()){te.index>re?(xn=te,te=null):xn=te.sibling;var fs=q(K,te,Pe.value,vt);if(fs===null){te===null&&(te=xn);break}t&&te&&fs.alternate===null&&n(K,te),k=u(fs,k,re),Ne===null?qt=fs:Ne.sibling=fs,Ne=fs,te=xn}if(Pe.done)return a(K,te),Ee&&Sa(K,re),qt;if(te===null){for(;!Pe.done;re++,Pe=et.next())Pe=xt(K,Pe.value,vt),Pe!==null&&(k=u(Pe,k,re),Ne===null?qt=Pe:Ne.sibling=Pe,Ne=Pe);return Ee&&Sa(K,re),qt}for(te=s(te);!Pe.done;re++,Pe=et.next())Pe=at(te,K,re,Pe.value,vt),Pe!==null&&(t&&(xn=Pe.alternate,xn!==null&&te.delete(xn.key===null?re:xn.key)),k=u(Pe,k,re),Ne===null?qt=Pe:Ne.sibling=Pe,Ne=Pe);return t&&te.forEach(function(WM){return n(K,WM)}),Ee&&Sa(K,re),qt}function xe(K,k,et,vt){if(typeof et=="object"&&et!==null&&et.type===H&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case R:t:{for(var qt=et.key;k!==null;){if(k.key===qt){if(qt=et.type,qt===H){if(k.tag===7){a(K,k.sibling),vt=l(k,et.props.children),Ya(vt,et),vt.return=K,K=vt;break t}}else if(k.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===Tt&&Is(qt)===k.type){a(K,k.sibling),vt=l(k,et.props),Ya(vt,et),vt.return=K,K=vt;break t}a(K,k);break}else n(K,k);k=k.sibling}et.type===H?(vt=Ds(et.props.children,K.mode,vt,et.key),Ya(vt,et),vt.return=K,K=vt):(vt=ql(et.type,et.key,et.props,null,K.mode,vt),Ya(vt,et),vt.return=K,K=vt)}return g(K);case b:t:{for(qt=et.key;k!==null;){if(k.key===qt)if(k.tag===4&&k.stateNode.containerInfo===et.containerInfo&&k.stateNode.implementation===et.implementation){a(K,k.sibling),vt=l(k,et.children||[]),vt.return=K,K=vt;break t}else{a(K,k);break}else n(K,k);k=k.sibling}vt=mf(et,K.mode,vt),vt.return=K,K=vt}return g(K);case Tt:return et=Is(et),xe(K,k,et,vt)}if(Dt(et))return Pt(K,k,et,vt);if(dt(et)){if(qt=dt(et),typeof qt!="function")throw Error(r(150));return et=qt.call(et),Qt(K,k,et,vt)}if(typeof et.then=="function")return xe(K,k,ic(et),vt);if(et.$$typeof===gt)return xe(K,k,$l(K,et),vt);ac(K,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,k!==null&&k.tag===6?(a(K,k.sibling),vt=l(k,et),vt.return=K,K=vt):(a(K,k),vt=pf(et,K.mode,vt),vt.return=K,K=vt),g(K)):a(K,k)}return function(K,k,et,vt){try{Bo=0;var qt=xe(K,k,et,vt);return br=null,qt}catch(te){if(te===Tr||te===ec)throw te;var Ne=oi(29,te,null,K.mode);return Ne.lanes=vt,Ne.return=K,Ne}finally{}}}var Fs=sg(!0),rg=sg(!1),qa=!1;function bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Wa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ka(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ve&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Yl(t),km(t,null,a),n}return jl(t,s,n,a),Yl(t)}function Fo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,w(t,a)}}function Rf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=g:u=u.next=g,a=a.next}while(a!==null);u===null?l=u=n:u=u.next=n}else l=u=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Cf=!1;function Ho(){if(Cf){var t=Er;if(t!==null)throw t}}function Vo(t,n,a,s){Cf=!1;var l=t.updateQueue;qa=!1;var u=l.firstBaseUpdate,g=l.lastBaseUpdate,T=l.shared.pending;if(T!==null){l.shared.pending=null;var I=T,Q=I.next;I.next=null,g===null?u=Q:g.next=Q,g=I;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,T=rt.lastBaseUpdate,T!==g&&(T===null?rt.firstBaseUpdate=Q:T.next=Q,rt.lastBaseUpdate=I))}if(u!==null){var xt=l.baseState;g=0,rt=Q=I=null,T=u;do{var q=T.lane&-536870913,at=q!==T.lane;if(at?(De&q)===q:(s&q)===q){q!==0&&q===Ps&&(Cf=!0),rt!==null&&(rt=rt.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Pt=t,Qt=T;q=n;var xe=a;switch(Qt.tag){case 1:if(Pt=Qt.payload,typeof Pt=="function"){xt=Pt.call(xe,xt,q);break t}xt=Pt;break t;case 3:Pt.flags=Pt.flags&-65537|128;case 0:if(Pt=Qt.payload,q=typeof Pt=="function"?Pt.call(xe,xt,q):Pt,q==null)break t;xt=U({},xt,q);break t;case 2:qa=!0}}q=T.callback,q!==null&&(t.flags|=64,at&&(t.flags|=8192),at=l.callbacks,at===null?l.callbacks=[q]:at.push(q))}else at={lane:q,tag:T.tag,payload:T.payload,callback:T.callback,next:null},rt===null?(Q=rt=at,I=xt):rt=rt.next=at,g|=q;if(T=T.next,T===null){if(T=l.shared.pending,T===null)break;at=T,T=at.next,at.next=null,l.lastBaseUpdate=at,l.shared.pending=null}}while(!0);rt===null&&(I=xt),l.baseState=I,l.firstBaseUpdate=Q,l.lastBaseUpdate=rt,u===null&&(l.shared.lanes=0),ns|=g,t.lanes=g,t.memoizedState=xt}}function og(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function lg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)og(a[t],n)}var Za=le(null),sc=le(0);function cg(t,n){t=Ca,Et(sc,t),Et(Za,n),Ca=t|n.baseLanes}function wf(){Et(sc,Ca),Et(Za,Za.current)}function Df(){Ca=sc.current,Wt(Za),Wt(sc)}var Vn=le(null),Wn=null;function Qa(t){var n=t.alternate;Et(Gn,Gn.current&1),Et(Vn,t),Wn===null&&(n===null||Za.current!==null||n.memoizedState!==null)&&(Wn=t)}function Nf(t){Et(Gn,Gn.current),Et(Vn,t),Wn===null&&(Wn=t)}function ug(t){t.tag===22?(Et(Gn,Gn.current),Et(Vn,t),Wn===null&&(Wn=t)):Ja()}function Ja(){Et(Gn,Gn.current),Et(Vn,Vn.current)}function vi(t){Wt(Vn),Wn===t&&(Wn=null),Wt(Gn)}var Gn=le(0);function Go(t,n){Et(Vn,Vn.current),Et(Gn,n)}function Uf(t){Wt(Gn),Wt(Vn),Wn===t&&(Wn=null)}function rc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||td(a)||ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ta=0,ve=null,qe=null,_n=null,oc=!1,Ar=!1,Hs=!1,lc=0,ko=0,Rr=null,mS=0;function cn(){throw Error(r(321))}function Lf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!_i(t[a],n[a]))return!1;return!0}function Of(t,n,a,s,l,u){return Ta=u,ve=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,yt.H=t===null||t.memoizedState===null?qg:Wg,Hs=!1,u=a(s,l),Hs=!1,Ar&&(u=hg(n,a,s,l)),fg(t),u}function fg(t){yt.H=mc;var n=qe!==null&&qe.next!==null;if(Ta=0,_n=qe=ve=null,oc=!1,ko=0,Rr=null,n)throw Error(r(300));t===null||vn||(t=t.dependencies,t!==null&&Jl(t)&&(vn=!0))}function hg(t,n,a,s){ve=t;var l=0;do{if(Ar&&(Rr=null),ko=0,Ar=!1,25<=l)throw Error(r(301));if(l+=1,_n=qe=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}yt.H=ES,u=n(a,s)}while(Ar);return u}function gS(){var t=yt.H,n=t.useState()[0];return n=typeof n.then=="function"?Xo(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(ve.flags|=1024),n}function Pf(){var t=lc!==0;return lc=0,t}function zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(oc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}oc=!1}Ta=0,_n=qe=ve=null,Ar=!1,ko=lc=0,Rr=null}function ni(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?ve.memoizedState=_n=t:_n=_n.next=t,_n}function dn(){if(qe===null){var t=ve.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=_n===null?ve.memoizedState:_n.next;if(n!==null)_n=n,qe=t;else{if(t===null)throw ve.alternate===null?Error(r(467)):Error(r(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},_n===null?ve.memoizedState=_n=t:_n=_n.next=t}return _n}function cc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xo(t){var n=ko;return ko+=1,Rr===null&&(Rr=[]),t=ng(Rr,t,n),n=ve,(_n===null?n.memoizedState:_n.next)===null&&(n=n.alternate,yt.H=n===null||n.memoizedState===null?qg:Wg),t}function uc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Xo(t);if(t.$$typeof===W)return;if(t.$$typeof===gt)return Hn(t)}throw Error(r(438,String(t)))}function Bf(t){var n=null,a=ve.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ve.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cc(),ve.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ye;return n.index++,a}function ba(t,n){return typeof n=="function"?n(t):n}function fc(t){var n=dn();return Ff(n,qe,t)}function Ff(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,u=s.pending;if(u!==null){if(l!==null){var g=l.next;l.next=u.next,u.next=g}n.baseQueue=l=u,s.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var T=g=null,I=null,Q=n,rt=!1;do{var xt=Q.lane&-536870913;if(xt!==Q.lane?(De&xt)===xt:(Ta&xt)===xt){var q=Q.revertLane;if(q===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),xt===Ps&&(rt=!0);else if((Ta&q)===q){Q=Q.next,q===Ps&&(rt=!0);continue}else xt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(T=I=xt,g=u):I=I.next=xt,ve.lanes|=q,ns|=q;xt=Q.action,Hs&&a(u,xt),u=Q.hasEagerState?Q.eagerState:a(u,xt)}else q={lane:xt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(T=I=q,g=u):I=I.next=q,ve.lanes|=xt,ns|=xt;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?g=u:I.next=T,!_i(u,t.memoizedState)&&(vn=!0,rt&&(a=Er,a!==null)))throw a;t.memoizedState=u,t.baseState=g,t.baseQueue=I,s.lastRenderedState=u}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Hf(t){var n=dn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,u=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do u=t(u,g.action),g=g.next;while(g!==l);_i(u,n.memoizedState)||(vn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function dg(t,n,a){var s=ve,l=dn(),u=Ee;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!_i((qe||l).memoizedState,a);if(g&&(l.memoizedState=a,vn=!0),l=l.queue,kf(gg.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||g||_n!==null&&(_n.memoizedState.tag&1)!==0,Cr(t?9:8,{destroy:void 0},mg.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Je===null)throw Error(r(349));u||(Ta&127)!==0||pg(s,n,a)}return a}function pg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ve.updateQueue,n===null?(n=cc(),ve.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function mg(t,n,a,s){n.value=a,n.getSnapshot=s,_g(n)&&vg(t)}function gg(t,n,a){return a(function(){_g(n)&&vg(t)})}function _g(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!_i(t,a)}catch{return!0}}function vg(t){var n=ws(t,2);n!==null&&fi(n,t,2)}function Vf(t){var n=ni();if(typeof t=="function"){var a=t;if(t=a(),Hs){Yt(!0);try{a()}finally{Yt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:t},n}function xg(t,n,a,s){return t.baseState=a,Ff(t,qe,typeof s=="function"?s:ba)}function _S(t,n,a,s,l){if(pc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};yt.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,yg(n,u)):(u.next=a.next,n.pending=a.next=u)}}function yg(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var u=yt.T,g={};g.types=u!==null?u.types:null,yt.T=g;try{var T=a(l,s),I=yt.S;I!==null&&I(g,T),Sg(t,n,T)}catch(Q){Gf(t,n,Q)}finally{u!==null&&g.types!==null&&(u.types=g.types),yt.T=u}}else try{u=a(l,s),Sg(t,n,u)}catch(Q){Gf(t,n,Q)}}function Sg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Mg(t,n,s)},function(s){return Gf(t,n,s)}):Mg(t,n,a)}function Mg(t,n,a){n.status="fulfilled",n.value=a,Eg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,yg(t,a)))}function Gf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Eg(n),n=n.next;while(n!==s)}t.action=null}function Eg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Tg(t,n){return n}function bg(t,n){if(Ee){var a=Je.formState;if(a!==null){t:{var s=ve;if(Ee){if(tn){e:{for(var l=tn,u=Ui;l.nodeType!==8;){if(!u){l=null;break e}if(l=Oi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){tn=Oi(l.nextSibling),s=l.data==="F!";break t}}Xa(s)}s=!1}s&&(n=a[0])}}return a=ni(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tg,lastRenderedState:n},a.queue=s,a=Xg.bind(null,ve,s),s.dispatch=a,s=Vf(!1),u=Wf.bind(null,ve,!1,s.queue),s=ni(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=_S.bind(null,ve,l,u,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function Ag(t){var n=dn();return Rg(n,qe,t)}function Rg(t,n,a){if(n=Ff(t,n,Tg)[0],t=fc(ba)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Xo(n)}catch(g){throw g===Tr?ec:g}else s=n;n=dn();var l=n.queue,u=l.dispatch;return a!==n.memoizedState&&(ve.flags|=2048,Cr(9,{destroy:void 0},vS.bind(null,l,a),null)),[s,u,t]}function vS(t,n){t.action=n}function Cg(t){var n=dn(),a=qe;if(a!==null)return Rg(n,a,t);dn(),n=n.memoizedState,a=dn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Cr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ve.updateQueue,n===null&&(n=cc(),ve.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function wg(){return dn().memoizedState}function hc(t,n,a,s){var l=ni();ve.flags|=t,l.memoizedState=Cr(1|n,{destroy:void 0},a,s===void 0?null:s)}function dc(t,n,a,s){var l=dn();s=s===void 0?null:s;var u=l.memoizedState.inst;qe!==null&&s!==null&&Lf(s,qe.memoizedState.deps)?l.memoizedState=Cr(n,u,a,s):(ve.flags|=t,l.memoizedState=Cr(1|n,u,a,s))}function Dg(t,n){hc(8390656,8,t,n)}function kf(t,n){dc(2048,8,t,n)}function xS(t){ve.flags|=4;var n=ve.updateQueue;if(n===null)n=cc(),ve.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Ng(t){var n=dn().memoizedState;return xS({ref:n,nextImpl:t}),function(){if((Ve&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Ug(t,n){return dc(4,2,t,n)}function Lg(t,n){return dc(4,4,t,n)}function Og(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Pg(t,n,a){a=a!=null?a.concat([t]):null,dc(4,4,Og.bind(null,n,t),a)}function Xf(){}function zg(t,n){var a=dn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Lf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Ig(t,n){var a=dn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Lf(n,s[1]))return s[0];if(s=t(),Hs){Yt(!0);try{t()}finally{Yt(!1)}}return a.memoizedState=[s,n],s}function jf(t,n,a){return a===void 0||(Ta&1073741824)!==0&&(De&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=q0(),ve.lanes|=t,ns|=t,a)}function Bg(t,n,a,s){return _i(a,n)?a:Za.current!==null?(t=jf(t,a,s),_i(t,n)||(vn=!0),t):(Ta&106)===0||(Ta&1073741824)!==0&&(De&261930)===0?(vn=!0,t.memoizedState=a):(t=q0(),ve.lanes|=t,ns|=t,n)}function Fg(t,n,a,s,l){var u=It.p;It.p=u!==0&&8>u?u:8;var g=yt.T,T={};T.types=g!==null?g.types:null,yt.T=T,Wf(t,!1,n,a);try{var I=l(),Q=yt.S;if(Q!==null&&Q(T,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var rt=pS(I,s);jo(t,n,rt,Mi(t))}else jo(t,n,s,Mi(t))}catch(xt){jo(t,n,{then:function(){},status:"rejected",reason:xt},Mi())}finally{It.p=u,g!==null&&T.types!==null&&(g.types=T.types),yt.T=g}}function yS(){}function Yf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=Hg(t).queue;Fg(t,l,n,se,a===null?yS:function(){return Vg(t),a(s)})}function Hg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:se},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Vg(t){var n=Hg(t);n.next===null&&(n=t.alternate.memoizedState),jo(t,n.next.queue,{},Mi())}function qf(){return Hn(qr)}function Gg(){return dn().memoizedState}function kg(){return dn().memoizedState}function SS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Mi();t=Wa(a);var s=Ka(n,t,a);s!==null&&(fi(s,n,a),Fo(s,n,a)),n={cache:Sf()},t.payload=n;return}n=n.return}}function MS(t,n,a){var s=Mi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pc(t)?jg(n,a):(a=hf(t,n,a,s),a!==null&&(fi(a,t,s),Yg(a,n,s)))}function Xg(t,n,a){var s=Mi();jo(t,n,a,s)}function jo(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(pc(t))jg(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,T=u(g,a);if(l.hasEagerState=!0,l.eagerState=T,_i(T,g))return jl(t,n,l,0),Je===null&&Xl(),!1}catch{}finally{}if(a=hf(t,n,l,s),a!==null)return fi(a,t,s),Yg(a,n,s),!0}return!1}function Wf(t,n,a,s){if(s={lane:2,revertLane:Bh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},pc(t)){if(n)throw Error(r(479))}else n=hf(t,a,s,2),n!==null&&fi(n,t,2)}function pc(t){var n=t.alternate;return t===ve||n!==null&&n===ve}function jg(t,n){Ar=oc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Yg(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,w(t,a)}}var mc={readContext:Hn,use:uc,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useLayoutEffect:cn,useInsertionEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useSyncExternalStore:cn,useId:cn,useHostTransitionStatus:cn,useFormState:cn,useActionState:cn,useOptimistic:cn,useMemoCache:cn,useCacheRefresh:cn,useEffectEvent:cn},qg={readContext:Hn,use:uc,useCallback:function(t,n){return ni().memoizedState=[t,n===void 0?null:n],t},useContext:Hn,useEffect:Dg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,hc(4194308,4,Og.bind(null,n,t),a)},useLayoutEffect:function(t,n){return hc(4194308,4,t,n)},useInsertionEffect:function(t,n){hc(4,2,t,n)},useMemo:function(t,n){var a=ni();n=n===void 0?null:n;var s=t();if(Hs){Yt(!0);try{t()}finally{Yt(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=ni();if(a!==void 0){var l=a(n);if(Hs){Yt(!0);try{a(n)}finally{Yt(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=MS.bind(null,ve,t),[s.memoizedState,t]},useRef:function(t){var n=ni();return t={current:t},n.memoizedState=t},useState:function(t){t=Vf(t);var n=t.queue,a=Xg.bind(null,ve,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Xf,useDeferredValue:function(t,n){var a=ni();return jf(a,t,n)},useTransition:function(){var t=Vf(!1);return t=Fg.bind(null,ve,t.queue,!0,!1),ni().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ve,l=ni();if(Ee){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Je===null)throw Error(r(349));(De&127)!==0||pg(s,n,a)}l.memoizedState=a;var u={value:a,getSnapshot:n};return l.queue=u,Dg(gg.bind(null,s,u,t),[t]),s.flags|=2048,Cr(9,{destroy:void 0},mg.bind(null,s,u,a,n),null),a},useId:function(){var t=ni(),n=Je.identifierPrefix;if(Ee){var a=ea,s=ta;a=(s&~(1<<32-$t(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=lc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=mS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:qf,useFormState:bg,useActionState:bg,useOptimistic:function(t){var n=ni();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Wf.bind(null,ve,!0,a),a.dispatch=n,[t,n]},useMemoCache:Bf,useCacheRefresh:function(){return ni().memoizedState=SS.bind(null,ve)},useEffectEvent:function(t){var n=ni(),a={impl:t};return n.memoizedState=a,function(){if((Ve&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Wg={readContext:Hn,use:uc,useCallback:zg,useContext:Hn,useEffect:kf,useImperativeHandle:Pg,useInsertionEffect:Ug,useLayoutEffect:Lg,useMemo:Ig,useReducer:fc,useRef:wg,useState:function(){return fc(ba)},useDebugValue:Xf,useDeferredValue:function(t,n){var a=dn();return Bg(a,qe.memoizedState,t,n)},useTransition:function(){var t=fc(ba)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:dg,useId:Gg,useHostTransitionStatus:qf,useFormState:Ag,useActionState:Ag,useOptimistic:function(t,n){var a=dn();return xg(a,qe,t,n)},useMemoCache:Bf,useCacheRefresh:kg,useEffectEvent:Ng},ES={readContext:Hn,use:uc,useCallback:zg,useContext:Hn,useEffect:kf,useImperativeHandle:Pg,useInsertionEffect:Ug,useLayoutEffect:Lg,useMemo:Ig,useReducer:Hf,useRef:wg,useState:function(){return Hf(ba)},useDebugValue:Xf,useDeferredValue:function(t,n){var a=dn();return qe===null?jf(a,t,n):Bg(a,qe.memoizedState,t,n)},useTransition:function(){var t=Hf(ba)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:dg,useId:Gg,useHostTransitionStatus:qf,useFormState:Cg,useActionState:Cg,useOptimistic:function(t,n){var a=dn();return qe!==null?xg(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:kg,useEffectEvent:Ng};function Kf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:U({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Zf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=Mi(),l=Wa(s);l.payload=n,a!=null&&(l.callback=a),n=Ka(t,l,s),n!==null&&(fi(n,t,s),Fo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=Mi(),l=Wa(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ka(t,l,s),n!==null&&(fi(n,t,s),Fo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Mi(),s=Wa(a);s.tag=2,n!=null&&(s.callback=n),n=Ka(t,s,a),n!==null&&(fi(n,t,a),Fo(n,t,a))}};function Kg(t,n,a,s,l,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,g):n.prototype&&n.prototype.isPureReactComponent?!No(a,s)||!No(l,u):!0}function Zg(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Zf.enqueueReplaceState(n,n.state,null)}function Vs(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=U({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Qg(t){kl(t)}function Jg(t){console.error(t)}function $g(t){kl(t)}function gc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function t0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Qf(t,n,a){return a=Wa(a),a.tag=3,a.payload={element:null},a.callback=function(){gc(t,n)},a}function e0(t){return t=Wa(t),t.tag=3,t}function n0(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=s.value;t.payload=function(){return l(u)},t.callback=function(){t0(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){t0(n,a,s),typeof l!="function"&&(is===null?is=new Set([this]):is.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})})}function TS(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ls(n,a,l,!0),a=Vn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Wn===null?Ic():a.alternate===null&&un===0&&(un=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===nc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ph(t,s,l)),!1;case 22:return a.flags|=65536,s===nc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ph(t,s,l)),!1}throw Error(r(435,a.tag))}return Ph(t,s,l),Ic(),!1}if(Ee)return n=Vn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==_f&&(t=Error(r(422),{cause:s}),Oo(wi(t,a)))):(s!==_f&&(n=Error(r(423),{cause:s}),Oo(wi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=wi(s,a),l=Qf(t.stateNode,s,l),Rf(t,l),un!==4&&(un=2)),!1;var u=Error(r(520),{cause:s});if(u=wi(u,a),$o===null?$o=[u]:$o.push(u),un!==4&&(un=2),n===null)return!0;s=wi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Qf(a.stateNode,s,t),Rf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(is===null||!is.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=e0(l),n0(l,t,a,s),Rf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Jf=Error(r(461)),vn=!1;function En(t,n,a,s){n.child=t===null?rg(n,null,a,s):Fs(n,t.child,a,s)}function i0(t,n,a,s,l){a=a.render;var u=n.ref;if("ref"in s){var g={};for(var T in s)T!=="ref"&&(g[T]=s[T])}else g=s;return Os(n),s=Of(t,n,a,g,u,l),T=Pf(),t!==null&&!vn?(zf(t,n,l),Aa(t,n,l)):(Ee&&T&&Kl(n),n.flags|=1,En(t,n,s,l),n.child)}function a0(t,n,a,s,l){if(t===null){var u=a.type;return typeof u=="function"&&!df(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,s0(t,n,u,s,l)):(t=ql(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!rh(t,l)){var g=u.memoizedProps;if(a=a.compare,a=a!==null?a:No,a(g,s)&&t.ref===n.ref)return Aa(t,n,l)}return n.flags|=1,t=ya(u,s),t.ref=n.ref,t.return=n,n.child=t}function s0(t,n,a,s,l){if(t!==null){var u=t.memoizedProps;if(No(u,s)&&t.ref===n.ref)if(vn=!1,n.pendingProps=s=u,rh(t,l))(t.flags&131072)!==0&&(vn=!0);else return n.lanes=t.lanes,Aa(t,n,l)}return $f(t,n,a,s,l)}function r0(t,n,a,s){var l=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~u}else s=0,n.child=null;return o0(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&tc(n,u!==null?u.cachePool:null),u!==null?cg(n,u):wf(),ug(n);else return s=n.lanes=536870912,o0(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(tc(n,u.cachePool),cg(n,u),Ja(),n.memoizedState=null):(t!==null&&tc(n,null),wf(),Ja());return En(t,n,l,a),n.child}function Yo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function o0(t,n,a,s,l){var u=Ef();return u=u===null?null:{parent:gn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&tc(n,null),wf(),ug(n),t!==null&&Ls(t,n,s,!0),n.childLanes=l,null}function _c(t,n){return n=vc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function l0(t,n,a){return Fs(n,t.child,null,a),t=_c(n,n.pendingProps),t.flags|=2,vi(n),n.memoizedState=null,t}function bS(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ee){if(s.mode==="hidden")return t=_c(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Yo(null,t);if(Nf(n),(t=tn)?(t=O_(t,Ui),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:ta,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},a=jm(t),a.return=n,n.child=a,Un=n,tn=null)):t=null,t===null)throw Xa(n);return n.lanes=536870912,null}return _c(n,s)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(Nf(n),l)if(n.flags&256)n.flags&=-257,n=l0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(vn||Ls(t,n,a,!1),l=(a&t.childLanes)!==0,vn||l){if(Za.current===null){if(s=Je,s!==null&&(g=$(s,a),g!==0&&g!==u.retryLane))throw u.retryLane=g,ws(t,g),fi(s,t,g),Jf;Ic()}n=l0(t,n,a)}else t=u.treeContext,tn=Oi(g.nextSibling),Un=n,Ee=!0,ka=null,Ui=!1,t!==null&&Wm(n,t),n=_c(n,s),n.flags|=134221824;return n}return t=ya(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function wr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function $f(t,n,a,s,l){return Os(n),a=Of(t,n,a,s,void 0,l),s=Pf(),t!==null&&!vn?(zf(t,n,l),Aa(t,n,l)):(Ee&&s&&Kl(n),n.flags|=1,En(t,n,a,l),n.child)}function c0(t,n,a,s,l,u){return Os(n),n.updateQueue=null,a=hg(n,s,a,l),fg(t),s=Pf(),t!==null&&!vn?(zf(t,n,u),Aa(t,n,u)):(Ee&&s&&Kl(n),n.flags|=1,En(t,n,a,u),n.child)}function u0(t,n,a,s,l){if(Os(n),n.stateNode===null){var u=xr,g=a.contextType;typeof g=="object"&&g!==null&&(u=Hn(g)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Zf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},bf(n),g=a.contextType,u.context=typeof g=="object"&&g!==null?Hn(g):xr,u.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Kf(n,a,g,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&Zf.enqueueReplaceState(u,u.state,null),Vo(n,s,u,l),Ho(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var T=n.memoizedProps,I=Vs(a,T);u.props=I;var Q=u.context,rt=a.contextType;g=xr,typeof rt=="object"&&rt!==null&&(g=Hn(rt));var xt=a.getDerivedStateFromProps;rt=typeof xt=="function"||typeof u.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,rt||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(T||Q!==g)&&Zg(n,u,s,g),qa=!1;var q=n.memoizedState;u.state=q,Vo(n,s,u,l),Ho(),Q=n.memoizedState,T||q!==Q||qa?(typeof xt=="function"&&(Kf(n,a,xt,s),Q=n.memoizedState),(I=qa||Kg(n,a,I,s,q,Q,g))?(rt||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Q),u.props=s,u.state=Q,u.context=g,s=I):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,Af(t,n),g=n.memoizedProps,rt=Vs(a,g),u.props=rt,xt=n.pendingProps,q=u.context,Q=a.contextType,I=xr,typeof Q=="object"&&Q!==null&&(I=Hn(Q)),T=a.getDerivedStateFromProps,(Q=typeof T=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==xt||q!==I)&&Zg(n,u,s,I),qa=!1,q=n.memoizedState,u.state=q,Vo(n,s,u,l),Ho();var at=n.memoizedState;g!==xt||q!==at||qa||t!==null&&t.dependencies!==null&&Jl(t.dependencies)?(typeof T=="function"&&(Kf(n,a,T,s),at=n.memoizedState),(rt=qa||Kg(n,a,rt,s,q,at,I)||t!==null&&t.dependencies!==null&&Jl(t.dependencies))?(Q||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,at,I),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,at,I)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=at),u.props=s,u.state=at,u.context=I,s=rt):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,wr(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=Fs(n,t.child,null,l),n.child=Fs(n,null,a,l)):En(t,n,a,l),n.memoizedState=u.state,t=n.child):t=Aa(t,n,l),t}function f0(t,n,a,s){return Ns(),n.flags|=256,En(t,n,a,s),n.child}var th={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function eh(t){return{baseLanes:t,cachePool:tg()}}function nh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Si),t}function h0(t,n,a){var s=n.pendingProps,l=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(Gn.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ee){if(l?Qa(n):Ja(),(t=tn)?(t=O_(t,Ui),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ga!==null?{id:ta,overflow:ea}:null,retryLane:536870912,hydrationErrors:null},a=jm(t),a.return=n,n.child=a,Un=n,tn=null)):t=null,t===null)throw Xa(n);return ed(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,l?(Ja(),l=n.mode,u=vc({mode:"hidden",children:u},l),s=Ds(s,l,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=eh(a),s.childLanes=nh(t,g,a),n.memoizedState=th,Yo(null,s)):(Qa(n),ih(n,u))}var T=t.memoizedState;if(T!==null){var I=T.dehydrated;if(I!==null)return AS(t,n,u,g,s,I,T,a)}return l?(Ja(),l=s.fallback,u=n.mode,T=t.child,I=T.sibling,s=ya(T,{mode:"hidden",children:s.children}),s.subtreeFlags=T.subtreeFlags&1206910976,I!==null?l=ya(I,l):(l=Ds(l,u,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Yo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=eh(a):(u=l.cachePool,u!==null?(T=gn._currentValue,u=u.parent!==T?{parent:T,pool:T}:u):u=tg(),l={baseLanes:l.baseLanes|a,cachePool:u}),s.memoizedState=l,s.childLanes=nh(t,g,a),n.memoizedState=th,Yo(t.child,s)):(Qa(n),a=t.child,t=a.sibling,a=ya(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function ih(t,n){return n=vc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function vc(t,n){return t=oi(22,t,null,n),t.lanes=0,t}function xc(t,n,a){return Fs(n,t.child,null,a),t=ih(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function AS(t,n,a,s,l,u,g,T){if(a)return n.flags&256?(Qa(n),n.flags&=-257,xc(t,n,T)):n.memoizedState!==null?(Ja(),n.child=t.child,n.flags|=128,null):(Ja(),u=l.fallback,g=n.mode,l=vc({mode:"visible",children:l.children},g),u=Ds(u,g,T,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Fs(n,t.child,null,T),l=n.child,l.memoizedState=eh(T),l.childLanes=nh(t,s,T),n.memoizedState=th,Yo(null,l));if(Qa(n),ed(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Oo({value:l,source:null,stack:null})),xc(t,n,T)}if(vn||Ls(t,n,T,!1),s=(T&t.childLanes)!==0,vn||s){if(Za.current!==null)return xc(t,n,T);if(s=Je,s!==null&&(l=$(s,T),l!==0&&l!==g.retryLane))throw g.retryLane=l,ws(t,l),fi(s,t,l),Jf;return td(u)||Ic(),xc(t,n,T)}return td(u)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,tn=Oi(u.nextSibling),Un=n,Ee=!0,ka=null,Ui=!1,t!==null&&Wm(n,t),n=ih(n,l.children),n.flags|=134221824,n)}function d0(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Ql(t.return,n,a)}function p0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&rc(a)===null&&(n=t),t=t.sibling}return n}function yc(t,n,a,s,l,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=l,g.treeForkCount=u)}function ah(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function sh(t,n,a){var s=n.pendingProps,l=s.revealOrder,u=s.tail;s=s.children;var g=Gn.current;if(n.flags&128)return Go(n,g),null;var T=(g&2)!==0;if(T?(g=g&1|2,n.flags|=128):g&=1,Go(n,g),l==="backwards"&&t!==null?(ah(t),En(t,n,s,a),ah(t)):En(t,n,s,a),s=Ee?Lo:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&d0(t,a,n);else if(t.tag===19)d0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=p0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,ah(n)),yc(n,!0,l,null,u,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&rc(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}yc(n,!0,a,null,u,s);break;case"together":yc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=p0(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),yc(n,!1,l,a,u,s)}return n.child}function m0(t,n,a){var s=n.pendingProps;return ja(n,n.type,s.value),En(t,n,s.children,a),n.child}function Aa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ns|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ls(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ya(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ya(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function rh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Jl(t)))}function RS(t,n,a){switch(n.tag){case 3:J(n,n.stateNode.containerInfo),ja(n,gn,t.memoizedState.cache),Ns();break;case 27:case 5:lt(n);break;case 4:J(n,n.stateNode.containerInfo);break;case 10:ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Nf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Qa(n),n.flags|=128,null;s=Ls(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?h0(t,n,a):(Qa(n),t=Aa(t,n,a),t!==null?t.sibling:null)}Qa(n);break;case 19:if(n.flags&128)return sh(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ls(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return sh(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Go(n,Gn.current),s)break;return null;case 22:return n.lanes=0,r0(t,n,a,n.pendingProps);case 24:ja(n,gn,t.memoizedState.cache)}return Aa(t,n,a)}function g0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)vn=!0;else{if(!rh(t,a)&&(n.flags&128)===0)return vn=!1,RS(t,n,a);vn=(t.flags&131072)!==0}else vn=!1,Ee&&(n.flags&1048576)!==0&&qm(n,Lo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Is(n.elementType),n.type=t,typeof t=="function")df(t)?(s=Vs(t,s),n.tag=1,n=u0(null,n,t,s,a)):(n.tag=0,n=$f(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===j){n.tag=11,n=i0(null,n,t,s,a);break t}else if(l===Mt){n.tag=14,n=a0(null,n,t,s,a);break t}else if(l===gt){n.tag=10,n.type=t,n=m0(null,n,a);break t}}throw n=Vt(t)||t,Error(r(306,n,""))}}return n;case 0:return $f(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Vs(s,n.pendingProps),u0(t,n,s,l,a);case 3:t:{if(J(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;l=u.element,Af(t,n),Vo(n,s,null,a);var g=n.memoizedState;if(s=g.cache,ja(n,gn,s),s!==u.cache&&yf(n,[gn],a,!0),Ho(),s=g.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=f0(t,n,s,a);break t}else if(s!==l){l=wi(Error(r(424)),n),Oo(l),n=f0(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(tn=Oi(t.firstChild),Un=n,Ee=!0,ka=null,Ui=!0,a=rg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ns(),s===l){n=Aa(t,n,a);break t}En(t,n,s,a)}n=n.child}return n;case 26:return wr(t,n),t===null?(a=V_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ee||(n.stateNode=y_(n.type,n.pendingProps,O.current,n)):n.memoizedState=V_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return lt(n),t===null&&Ee&&(s=n.stateNode=I_(n.type,n.pendingProps,O.current),Un=n,Ui=!0,l=tn,rs(n.type)?(nd=l,tn=Oi(s.firstChild)):tn=l),En(t,n,n.pendingProps.children,a),wr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ee&&((l=s=tn)&&(s=SM(s,n.type,n.pendingProps,Ui),s!==null?(n.stateNode=s,Un=n,tn=Oi(s.firstChild),Ui=!1,l=!0):l=!1),l||Xa(n)),lt(n),l=n.type,u=n.pendingProps,g=t!==null?t.memoizedProps:null,s=u.children,qh(l,u)?s=null:g!==null&&qh(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Of(t,n,gS,null,null,a),qr._currentValue=l),wr(t,n),En(t,n,s,a),n.child;case 6:return t===null&&Ee&&((t=a=tn)&&(a=MM(a,n.pendingProps,Ui),a!==null?(n.stateNode=a,Un=n,tn=null,t=!0):t=!1),t||Xa(n)),null;case 13:return h0(t,n,a);case 4:return J(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Fs(n,null,s,a):En(t,n,s,a),n.child;case 11:return i0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,wr(t,n),En(t,n,s,a),n.child;case 8:return En(t,n,n.pendingProps.children,a),n.child;case 12:return En(t,n,n.pendingProps.children,a),n.child;case 10:return m0(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Os(n),l=Hn(l),s=s(l),n.flags|=1,En(t,n,s,a),n.child;case 14:return a0(t,n,n.type,n.pendingProps,a);case 15:return s0(t,n,n.type,n.pendingProps,a);case 19:return sh(t,n,a);case 31:return bS(t,n,a);case 22:return r0(t,n,a,n.pendingProps);case 24:return Os(n),s=Hn(gn),t===null?(l=Ef(),l===null&&(l=Je,u=Sf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),n.memoizedState={parent:s,cache:l},bf(n),ja(n,gn,l)):((t.lanes&a)!==0&&(Af(t,n),Vo(n,null,null,a),Ho()),l=t.memoizedState,u=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),ja(n,gn,s)):(s=u.cache,ja(n,gn,s),s!==l.cache&&yf(n,[gn],a,!0))),En(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Ee&&Kl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:wr(t,n),En(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ra(t){t.flags|=4}function oh(t,n,a,s,l){var u;if((u=(t.mode&32)!==0)&&(u=a===null?j_(n,s):j_(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Q0())t.flags|=8192;else throw Bs=nc,Tf}else t.flags&=-16777217}function _0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Y_(n))if(Q0())t.flags|=8192;else throw Bs=nc,Tf}function Sc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ul():536870912,t.lanes|=n,Or|=n)}function qo(t,n){if(!Ee)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function en(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function CS(t,n,a){var s=n.pendingProps;switch(gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Ea(gn),V(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Mr(n)?Ra(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,vf())),en(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(Ra(n),u!==null?(en(n),_0(n,u)):(en(n),oh(n,l,null,s,a))):u?u!==t.memoizedState?(Ra(n),en(n),_0(n,u)):(en(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Ra(n),en(n),oh(n,l,t,s,a)),null;case 27:if(ct(n),a=O.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ra(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return en(n),n.subtreeFlags&=-33554433,null}t=ge.current,Mr(n)?Km(n):(t=I_(l,s,a),n.stateNode=t,Ra(n))}return en(n),n.subtreeFlags&=-33554433,null;case 5:if(ct(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ra(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return en(n),n.subtreeFlags&=-33554433,null}if(u=ge.current,Mr(n))Km(n);else{var g=al(O.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}u[Lt]=n,u[zt]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;t:switch(Xn(u,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Ra(n)}}return en(n),n.subtreeFlags&=-33554433,oh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Ra(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=O.current,Mr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Un,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Lt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||g_(t.nodeValue,a)),t||Xa(n,!0)}else t=al(t).createTextNode(s),t[Lt]=n,n.stateNode=t}return en(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=Mr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Lt]=n}else Ns(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),t=!1}else a=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(vi(n),n):(vi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return en(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Mr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Lt]=n}else Ns(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),l=!1}else l=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(vi(n),n):(vi(n),null)}return vi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Sc(n,n.updateQueue),en(n),null);case 4:return V(),t===null&&Gh(n.stateNode.containerInfo),n.flags|=67108864,en(n),null;case 10:return Ea(n.type),en(n),null;case 19:if(Uf(n),s=n.memoizedState,s===null)return en(n),null;if(l=(n.flags&128)!==0,u=s.rendering,u===null)if(l)qo(s,!1);else{if(un!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=rc(t),u!==null){for(n.flags|=128,qo(s,!1),t=u.updateQueue,n.updateQueue=t,Sc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Xm(a,t),a=a.sibling;return Go(n,Gn.current&1|2),Ee&&Sa(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&X()>Lc&&(n.flags|=128,l=!0,qo(s,!1),n.lanes=4194304)}else{if(!l)if(t=rc(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,Sc(n,t),qo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!Ee)return en(n),null}else 2*X()-s.renderingStartTime>Lc&&a!==536870912&&(n.flags|=128,l=!0,qo(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=X(),t.sibling=null,u=Gn.current,u=l?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Ee?Go(n,u):(a=u,Et(Vn,n),Et(Gn,a),Wn===null&&(Wn=n)),Ee&&Sa(n,s.treeForkCount),t}return en(n),null;case 22:case 23:return vi(n),Df(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),a=n.updateQueue,a!==null&&Sc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Wt(zs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ea(gn),en(n),null;case 25:return null;case 30:return n.flags|=33554432,en(n),null}throw Error(r(156,n.tag))}function wS(t,n){switch(gf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ea(gn),V(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ct(n),null;case 31:if(n.memoizedState!==null){if(vi(n),n.alternate===null)throw Error(r(340));Ns()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(vi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ns()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Uf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return V(),null;case 10:return Ea(n.type),null;case 22:case 23:return vi(n),Df(),t!==null&&Wt(zs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ea(gn),null;case 25:return null;default:return null}}function v0(t,n){switch(gf(n),n.tag){case 3:Ea(gn),V();break;case 26:case 27:case 5:ct(n);break;case 4:V();break;case 31:n.memoizedState!==null&&vi(n);break;case 13:vi(n);break;case 19:Uf(n);break;case 10:Ea(n.type);break;case 22:case 23:vi(n),Df(),t!==null&&Wt(zs);break;case 24:Ea(gn)}}function Wo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var u=a.create,g=a.inst;s=u(),g.destroy=s}a=a.next}while(a!==l)}}catch(T){je(n,n.return,T)}}function $a(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&t)===t){var g=s.inst,T=g.destroy;if(T!==void 0){g.destroy=void 0,l=n;var I=a,Q=T;try{Q()}catch(rt){je(l,I,rt)}}}s=s.next}while(s!==u)}}catch(rt){je(n,n.return,rt)}}function x0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{lg(n,a)}catch(s){je(t,t.return,s)}}}function y0(t,n,a){a.props=Vs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){je(t,n,s)}}function na(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,u=va(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=R_(u)),s=l.ref;break;case 7:if(t.stateNode===null){var g=new Ei(t);m(t.child,!1,xM,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(T){je(t,n,T)}}function kn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){je(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){je(t,n,l)}else a.current=null}function Mc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)L_(t.stateNode,n[a])}function S0(t){for(var n=t.return;n!==null&&(ch(n)&&L_(t.stateNode,n.stateNode),!lh(n));)n=n.return}function Ko(t){for(var n=t.return;n!==null&&(ch(n)&&yM(t.stateNode,n.stateNode),!lh(n));)n=n.return}function lh(t){return t.tag===5||t.tag===3||t.tag===27}function ch(t){return t&&t.tag===7&&t.stateNode!==null}function uh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){je(t,t.return,l)}}function fh(t,n,a){try{var s=t.stateNode;eM(s,t.type,a,n),s[zt]=n}catch(l){je(t,t.return,l)}}function M0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&rs(t.type)||t.tag===4}function hh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||M0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&rs(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function dh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=$i)),Mc(t,s),Be=!0;else if(l!==4&&(l===27&&(Mc(t,s),s=null,rs(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(dh(t,n,a,s),t=t.sibling;t!==null;)dh(t,n,a,s),t=t.sibling}function Ec(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),Mc(t,s),Be=!0;else if(l!==4&&(l===27&&(Mc(t,s),s=null,rs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Ec(t,n,a,s),t=t.sibling;t!==null;)Ec(t,n,a,s),t=t.sibling}function E0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Xn(n,s,a),n[Lt]=t,n[zt]=a}catch(u){je(t,t.return,u)}}var Tc=!1,xi=null;function T0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Tc=!0)}var ia=null;function b0(){var t=ia;return ia=null,t}var li=0;function Dr(t,n,a,s,l){return li=0,A0(t.child,n,a,s,l)}function A0(t,n,a,s,l){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var T=Zh(g);s.push(T),T.view&&(u=!0)}else u||Zh(g).view&&(u=!0);Tc=!0,b_(g,li===0?n:n+"_"+li,a),li++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||A0(t.child,n,a,s,l)&&(u=!0));t=t.sibling}return u}function aa(t,n){for(;t!==null;)t.tag===5?A_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||aa(t.child,n)),t=t.sibling}function bc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(bc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=xa(n.default,n.share),n!=="none"&&(Dr(t,a,n,null,!1)||aa(t.child,!1))}t=t.sibling}}function ph(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=va(s,a),u=xa(s.default,a.paired?s.share:s.enter);u!=="none"?Dr(t,l,u,null,!1)?(bc(t),a.paired||n||Br(t,s.onEnter)):aa(t.child,!1):bc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t,n),t=t.sibling;else bc(t)}function mh(t){if(xi!==null&&xi.size!==0){var n=xi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var u=xa(a.default,a.share);if(u!=="none"&&(Dr(t,s,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,Br(t,a.onShare)):aa(t.child,!1)),n.delete(s),n.size===0)break}}}mh(t)}t=t.sibling}}}function gh(t){if(t.tag===30){var n=t.memoizedProps,a=va(n,t.stateNode),s=xi!==null?xi.get(a):void 0,l=xa(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(Dr(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,xi.delete(a),Br(t,n.onShare)):Br(t,n.onExit):aa(t.child,!1)),xi!==null&&mh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gh(t),t=t.sibling;else xi!==null&&mh(t)}function R0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=va(n,t.stateNode);n=xa(n.default,n.update),t.flags&=-5,n!=="none"&&Dr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&R0(t);t=t.sibling}}function _h(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,aa(t.child,!1))}_h(t)}t=t.sibling}}function Ac(t){if(t.tag===30)t.stateNode.paired=null,aa(t.child,!1),_h(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ac(t),t=t.sibling;else _h(t)}function C0(t){for(t=t.child;t!==null;)t.tag===30?aa(t.child,!1):(t.subtreeFlags&33554432)!==0&&C0(t),t=t.sibling}function vh(t,n,a,s,l,u,g){for(var T=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(u!==null&&li<u.length){var Q=u[li],rt=Zh(I);(Q.view||rt.view)&&(T=!0);var xt;if(xt=(t.flags&4)===0)if(rt.clip)xt=!0;else{xt=Q.rect;var q=rt.rect;xt=xt.y!==q.y||xt.x!==q.x||xt.height!==q.height||xt.width!==q.width}xt&&(t.flags|=4),rt.abs?rt=!Q.abs:(Q=Q.rect,rt=rt.rect,rt=Q.height!==rt.height||Q.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&b_(I,li===0?a:a+"_"+li,l),T&&(t.flags&4)!==0||(ia===null&&(ia=[]),ia.push(I,li===0?s:s+"_"+li,n.memoizedProps)),li++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:vh(t,n.child,a,s,l,u,g)&&(T=!0));n=n.sibling}return T}function w0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=va(a,s),u=xa(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var T=t.child;li=0,l=vh(s,T,l,l,u,g,!1),(t.flags&4)!==0&&l&&Br(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&w0(t);t=t.sibling}}var Ln=!1,ke=!1,sa=!1,xh=!1,D0=typeof WeakSet=="function"?WeakSet:Set,On=null,ra=!1,Zo=!1,Rc=!1,yh=!1;function DS(t,n,a){if(t=t.containerInfo,jh=Wr,t=Om(t),rf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var T=0,I=-1,Q=-1,rt=0,xt=0,q=t,at=null;e:for(;;){for(var Pt;q!==s||u!==0&&q.nodeType!==3||(I=T+u),q!==g||l!==0&&q.nodeType!==3||(Q=T+l),q.nodeType===3&&(T+=q.nodeValue.length),(Pt=q.firstChild)!==null;)at=q,q=Pt;for(;;){if(q===t)break e;if(at===s&&++rt===u&&(I=T),at===g&&++xt===l&&(Q=T),(Pt=q.nextSibling)!==null)break;q=at,at=q.parentNode}q=Pt}s=I===-1||Q===-1?null:{start:I,end:Q}}else s=null}s=s||{start:0,end:0}}else s=null;for(Yh={focusedElem:t,selectionRange:s},Wr=!1,a=(a&335544064)===a,On=n,n=a?9270:1024;On!==null;){if(t=On,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&gh(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&T0(t),Cc(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&gh(s),Cc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&T0(t),Cc(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,On=s):(a&&R0(t),Cc(a))}}xi=null}function Cc(t){for(;On!==null;){var n=On,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var g=Vs(n.type,l);a=u.getSnapshotBeforeUpdate(g,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(T){je(n,n.return,T)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)$h(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":$h(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=va(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=xa(l.default,l.update),l!=="none"&&Dr(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,On=s;break}On=n.return}}function N0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:oa(t,a),s&4&&Wo(5,a);break;case 1:if(oa(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){je(a,a.return,g)}else{var l=Vs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){je(a,a.return,g)}}s&64&&x0(a),s&512&&na(a,a.return);break;case 3:if(oa(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{lg(t,n)}catch(g){je(a,a.return,g)}}break;case 27:n===null&&s&4&&E0(a);case 26:case 5:oa(t,a),n===null&&s&4&&uh(a),s&512&&na(a,a.return);break;case 12:oa(t,a);break;case 31:oa(t,a),s&4&&P0(t,a);break;case 13:oa(t,a),s&4&&z0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=GS.bind(null,a),EM(t,a))));break;case 22:if(s=a.memoizedState!==null||Ln,!s){var u=n!==null&&n.memoizedState!==null||ke;n=Ln,l=ke,Ln=s,(ke=u)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),ki(t,a,s)):oa(t,a),Ln=n,ke=l}break;case 30:oa(t,a),s&512&&na(a,a.return);break;case 7:s&512&&na(a,a.return);default:oa(t,a)}}function Sh(t,n){for(t=t.child;t!==null;)U0(t,n),t=t.sibling}function U0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){je(t,t.return,I)}Mh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Be=!0}catch(I){je(t,t.return,I)}break;case 18:try{var T=t.stateNode;n?T_(T,!0):T_(t.stateNode,!1)}catch(I){je(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Sh(t,n);break;default:Sh(t,n)}}function Mh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:U0(a,s);break t;case 22:a.memoizedState===null&&Mh(a,s);break t;default:Mh(a,s)}}t=t.sibling}}function L0(t){var n=t.alternate;n!==null&&(t.alternate=null,L0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Te(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var rn=null,ci=!1;function Vi(t,n,a){for(a=a.child;a!==null;)O0(t,n,a),a=a.sibling}function O0(t,n,a){if(bt&&typeof bt.onCommitFiberUnmount=="function")try{bt.onCommitFiberUnmount(ht,a)}catch{}switch(a.tag){case 26:ke||kn(a,n),Vi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ke&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ke||kn(a,n),Ko(a);var s=rn,l=ci;rs(a.type)&&(rn=a.stateNode,ci=!1),Vi(t,n,a),B_(a.stateNode,a.type,a.memoizedProps),rn=s,ci=l;break;case 5:ke||kn(a,n),Ko(a);case 6:if(a.tag===6&&Ko(a),s=rn,l=ci,rn=null,Vi(t,n,a),rn=s,ci=l,rn!==null)if(ci)try{(rn.nodeType===9?rn.body:rn.nodeName==="HTML"?rn.ownerDocument.body:rn).removeChild(a.stateNode),Be=!0}catch(u){je(a,n,u)}else try{rn.removeChild(a.stateNode),Be=!0}catch(u){je(a,n,u)}break;case 18:rn!==null&&(ci?(t=rn,E_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Kr(t)):E_(rn,a.stateNode));break;case 4:s=rn,l=ci,rn=a.stateNode.containerInfo,ci=!0,Vi(t,n,a),rn=s,ci=l;break;case 0:case 11:case 14:case 15:$a(2,a,n),ke||$a(4,a,n),Vi(t,n,a);break;case 1:ke||(kn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&y0(a,n,s)),Vi(t,n,a);break;case 21:Vi(t,n,a);break;case 22:ke=(s=ke)||a.memoizedState!==null,Vi(t,n,a),ke=s;break;case 30:kn(a,n),Vi(t,n,a);break;case 7:ke||kn(a,n),Vi(t,n,a);break;default:Vi(t,n,a)}}function P0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Kr(t)}catch(a){je(n,n.return,a)}}}function z0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Kr(t)}catch(a){je(n,n.return,a)}}function NS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new D0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new D0),n;default:throw Error(r(435,t.tag))}}function wc(t,n){var a=NS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=kS.bind(null,t,s);s.then(l,l)}})}function ii(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],g=t,T=n,I=T;t:for(;I!==null;){switch(I.tag){case 27:if(rs(I.type)){rn=I.stateNode,ci=!1;break t}break;case 5:rn=I.stateNode,ci=!1;break t;case 3:case 4:rn=I.stateNode.containerInfo,ci=!0;break t}I=I.return}if(rn===null)throw Error(r(160));O0(g,T,u),rn=null,ci=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)I0(n,t,a),n=n.sibling}var Gi=null;function I0(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var g=s[u];g.ref.impl=g.nextImpl}ii(n,t,a),ai(t),l&4&&($a(3,t,t.return),Wo(3,t),$a(5,t,t.return));break;case 1:ii(n,t,a),ai(t),l&512&&(ke||s===null||kn(s,s.return)),l&64&&Ln&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Gi,ii(n,t,a),ai(t),l&512&&(ke||s===null||kn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Ln)t.stateNode=y_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[$e]||s[Lt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Xn(s,n,a),s[Lt]=t,an(s),n=s;break t;case"link":if(u=X_("link","href",l).get(n+(a.href||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(g,1);break e}}s=l.createElement(n),Xn(s,n,a),l.head.appendChild(s);break;case"meta":if(u=X_("meta","content",l).get(n+(a.content||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(g,1);break e}}s=l.createElement(n),Xn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Lt]=t,an(s),n=s}t.stateNode=n}else Ln||rd(u,t.type,t.stateNode);else t.stateNode=k_(u,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||ke||n.parentNode.removeChild(n)):l.count--,a===null?Ln||rd(u,t.type,t.stateNode):k_(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&fh(t,t.memoizedProps,s.memoizedProps);break;case 27:ii(n,t,a),ai(t),l&512&&(ke||s===null||kn(s,s.return)),s!==null&&l&4&&fh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=sa,sa=!1,ii(n,t,a),sa=u,ai(t),l&512&&(ke||s===null||kn(s,s.return)),t.flags&32){n=t.stateNode;try{hr(n,""),Be=!0}catch(rt){je(t,t.return,rt)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,fh(t,n,s!==null?s.memoizedProps:n)),l&1024&&(xh=!0);break;case 6:if(ii(n,t,a),ai(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Be=!0}catch(rt){je(t,t.return,rt)}}break;case 3:if(Be=!1,Xc=null,u=Gi,Gi=sl(n.containerInfo),ii(n,t,a),Gi=u,ai(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Kr(n.containerInfo)}catch(rt){je(t,t.return,rt)}xh&&(xh=!1,B0(t)),Be=!1;break;case 4:l=sa,sa=Ln,s=am(),u=Gi,Gi=sl(t.stateNode.containerInfo),ii(n,t,a),ai(t),Gi=u,Be&&Zo&&(Rc=!0),Be=s,sa=l;break;case 12:ii(n,t,a),ai(t);break;case 31:ii(n,t,a),ai(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 13:ii(n,t,a),ai(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Uc=X()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 22:u=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var T=Ln,I=ke,Q=sa;Ln=T||u,sa=Q||u,ke=I||g,ii(n,t,a),ke=I,sa=Q,Ln=T,ai(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||g||Ln||ke||(n=g||ke,a=Ln,s=ke,Ln=u||Ln,ke=n,ts(t,2),Ln=a,ke=s),!u&&sa||Sh(t,u)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,wc(t,a))));break;case 19:ii(n,t,a),ai(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 30:l&512&&(ke||s===null||kn(s,s.return)),l=am(),u=Zo,g=(a&335544064)===a,T=t.memoizedProps,Zo=g&&xa(T.default,T.update)!=="none",ii(n,t,a),ai(t),g&&s!==null&&Be&&(t.flags|=4),Zo=u,Be=l;break;case 21:break;case 7:l&512&&(ke||s===null||kn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:ii(n,t,a),ai(t)}}function ai(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(M0(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(ch(l)){var u=l.stateNode;s===null?s=[u]:s.push(u)}if(lh(l))break;l=l.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var T=a.stateNode,I=hh(t);Ec(t,I,T,g);break;case 5:var Q=a.stateNode;a.flags&32&&(hr(Q,""),a.flags&=-33);var rt=hh(t);Ec(t,rt,Q,g);break;case 3:case 4:var xt=a.stateNode.containerInfo,q=hh(t);dh(t,q,xt,g);break;default:throw Error(r(161))}}catch(at){je(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function B0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;B0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Wr=!0,n.reset(),Wr=!1),t=t.sibling}}function Nr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)F0(n,t),n=n.sibling;else w0(n)}function F0(t,n){var a=t.alternate;if(a===null)ph(t,!1);else switch(t.tag){case 3:if(yh=ra=!1,b0(),Nr(n,t),!ra&&!Rc){if(t=ia,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];A_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),yh=!0}ia=null;break;case 5:Nr(n,t);break;case 4:s=ra,ra=!1,Nr(n,t),ra&&(Rc=!0),ra=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ph(t,!1):Nr(n,t));break;case 30:s=ra,l=b0(),ra=!1,Nr(n,t),ra&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;n=va(u,g),g=va(a.memoizedProps,g);var T=xa(u.default,u.update);T==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,li=0,n=vh(t,a,n,g,T,u,!0),li!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Br(t,t.memoizedProps.onUpdate),ia=l):l!==null&&(l.push.apply(l,ia),ia=l),ra=(t.flags&32)!==0?!0:s;break;default:Nr(n,t)}}function oa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)N0(t,n.alternate,n),n=n.sibling}function ts(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:$a(4,a,a.return),ts(a,s);break;case 1:kn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&y0(a,a.return,l),ts(a,s);break;case 27:(s&2)!==0&&B_(a.stateNode,a.type,a.memoizedProps);case 5:kn(a,a.return),a.tag!==5&&a.tag!==27||Ko(a),ts(a,s);break;case 6:Ko(a);break;case 26:kn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||ke||l.parentNode.removeChild(l),ts(a,s);break;case 22:a.memoizedState===null&&ts(a,s);break;case 30:kn(a,a.return),ts(a,s);break;case 7:kn(a,a.return);default:ts(a,s)}t=t.sibling}}function ki(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,u=n,g=u.flags,T=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:ki(l,u,a),Wo(4,u);break;case 1:if(ki(l,u,a),s=u,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(rt){je(s,s.return,rt)}if(s=u,l=s.updateQueue,l!==null){var I=s.stateNode;try{var Q=l.shared.hiddenCallbacks;if(Q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Q.length;l++)og(Q[l],I)}catch(rt){je(s,s.return,rt)}}T&&g&64&&x0(u),na(u,u.return);break;case 27:(a&2)!==0&&E0(u);case 5:u.tag!==5&&u.tag!==27||S0(u),ki(l,u,a),T&&s===null&&g&4&&uh(u),na(u,u.return);break;case 6:S0(u);break;case 26:I=u.stateNode,u.memoizedState!==null||I===null||Ln||rd(sl(I.ownerDocument),u.type,I),ki(l,u,a),T&&s===null&&g&4&&uh(u),na(u,u.return);break;case 12:ki(l,u,a);break;case 31:ki(l,u,a),T&&g&4&&P0(l,u);break;case 13:ki(l,u,a),T&&g&4&&z0(l,u);break;case 22:u.memoizedState===null&&ki(l,u,a),na(u,u.return);break;case 30:ki(l,u,a),na(u,u.return);break;case 7:na(u,u.return);default:ki(l,u,a)}n=n.sibling}}function Eh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Po(a))}function Th(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Po(t))}function Li(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)H0(t,n,a,s),n=n.sibling;else l&&C0(n)}function H0(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ac(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Li(t,n,a,s),u&2048&&Wo(9,n);break;case 1:Li(t,n,a,s);break;case 3:Li(t,n,a,s),l&&yh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Po(u)));break;case 12:if(u&2048){Li(t,n,a,s),u=n.stateNode;try{var g=n.memoizedProps,T=g.id,I=g.onPostCommit;typeof I=="function"&&I(T,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Q){je(n,n.return,Q)}}else Li(t,n,a,s);break;case 31:Li(t,n,a,s);break;case 13:Li(t,n,a,s);break;case 23:break;case 22:g=n.stateNode,T=n.alternate,n.memoizedState!==null?(l&&T!==null&&T.memoizedState===null&&Ac(T),g._visibility&2?Li(t,n,a,s):Qo(t,n)):(l&&T!==null&&T.memoizedState!==null&&Ac(n),g._visibility&2?Li(t,n,a,s):(g._visibility|=2,Ur(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Eh(T,n);break;case 24:Li(t,n,a,s),u&2048&&Th(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(aa(u.child,!0),aa(n.child,!0))),Li(t,n,a,s);break;default:Li(t,n,a,s)}}function Ur(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,g=n,T=a,I=s,Q=g.flags;switch(g.tag){case 0:case 11:case 15:Ur(u,g,T,I,l),Wo(8,g);break;case 23:break;case 22:var rt=g.stateNode;g.memoizedState!==null?rt._visibility&2?Ur(u,g,T,I,l):Qo(u,g):(rt._visibility|=2,Ur(u,g,T,I,l)),l&&Q&2048&&Eh(g.alternate,g);break;case 24:Ur(u,g,T,I,l),l&&Q&2048&&Th(g.alternate,g);break;default:Ur(u,g,T,I,l)}n=n.sibling}}function Qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:Qo(a,s),l&2048&&Eh(s.alternate,s);break;case 24:Qo(a,s),l&2048&&Th(s.alternate,s);break;default:Qo(a,s)}n=n.sibling}}var Gs=8192;function ks(t,n,a){if(t.subtreeFlags&Gs)for(t=t.child;t!==null;)V0(t,n,a),t=t.sibling}function V0(t,n,a){switch(t.tag){case 26:ks(t,n,a),t.flags&Gs&&(t.memoizedState!==null?IM(a,Gi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&W_(a,t)));break;case 5:ks(t,n,a),t.flags&Gs&&(t=t.stateNode,(n&335544128)===n&&W_(a,t));break;case 3:case 4:var s=Gi;Gi=sl(t.stateNode.containerInfo),ks(t,n,a),Gi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Gs,Gs=16777216,ks(t,n,a),Gs=s):ks(t,n,a));break;case 30:if((t.flags&Gs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,xi===null&&(xi=new Map),xi.set(s,l)}ks(t,n,a);break;default:ks(t,n,a)}}function G0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];On=s,X0(s,t)}G0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)k0(t),t=t.sibling}function k0(t){switch(t.tag){case 0:case 11:case 15:Jo(t),t.flags&2048&&$a(9,t,t.return);break;case 3:Jo(t);break;case 12:Jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Dc(t)):Jo(t);break;default:Jo(t)}}function Dc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];On=s,X0(s,t)}G0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:$a(8,n,n.return),Dc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Dc(n));break;default:Dc(n)}t=t.sibling}}function X0(t,n){for(;On!==null;){var a=On;switch(a.tag){case 0:case 11:case 15:$a(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Po(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,On=s;else t:for(a=t;On!==null;){s=On;var l=s.sibling,u=s.return;if(L0(s),s===a){On=null;break t}if(l!==null){l.return=u,On=l;break t}On=u}}}var US={getCacheForType:function(t){var n=Hn(gn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Hn(gn).controller.signal}},LS=typeof WeakMap=="function"?WeakMap:Map,Ve=0,Je=null,be=null,De=0,Xe=0,yi=null,es=!1,Lr=!1,bh=!1,Ca=0,un=0,ns=0,Xs=0,Nc=0,Si=0,Or=0,$o=null,ui=null,Ah=!1,Uc=0,j0=0,Lc=1/0,Oc=null,is=null,on=0,Xi=null,js=null,la=0,Rh=0,Ch=null,Y0=null,Pr=null,zr=null,Ir=null,tl=0,Pc=null;function Mi(){return(Ve&2)!==0&&De!==0?De&-De:yt.T!==null?Bh():tt()}function q0(){if(Si===0)if((De&536870912)===0||Ee){var t=ti;ti<<=1,(ti&3932160)===0&&(ti=262144),Si=t}else Si=536870912;return t=Vn.current,t!==null&&(t.flags|=32),Si}function Br(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=R_(va(t.memoizedProps,a))),zr===null&&(zr=[]),zr.push(n.bind(null,s))}}function fi(t,n,a){(t===Je&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)&&(Fr(t,0),as(t,De,Si,!1)),As(t,a),((Ve&2)===0||t!==Je)&&(t===Je&&((Ve&2)===0&&(Xs|=a),un===4&&as(t,De,Si,!1)),ca(t))}function W0(t,n,a){if((Ve&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||In(t,n),l=s?zS(t,n):Dh(t,n,!0),u=s;do{if(l===0){Lr&&!s&&as(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!OS(a)){l=Dh(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var T=t;l=$o;var I=T.current.memoizedState.isDehydrated;if(I&&(Fr(T,g).flags|=256),g=Dh(T,g,!1),g!==2&&g!==6){if(bh&&!I){T.errorRecoveryDisabledLanes|=u,Xs|=u,l=4;break t}u=ui,ui=l,u!==null&&(ui===null?ui=u:ui.push.apply(ui,u))}l=g}if(u=!1,l!==2)continue}}if(l===1){Fr(t,0),as(t,n,0,!0);break}t:{switch(s=t,u=l,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:as(s,n,Si,!es);break t;case 2:ui=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Uc+300-X(),10<l)){if(as(s,n,Si,!es),Dn(s,0,!0)!==0)break t;la=n,s.timeoutHandle=Kh(K0.bind(null,s,a,ui,Oc,Ah,n,Si,Xs,Or,es,u,"Throttled",-0,0),l);break t}K0(s,a,ui,Oc,Ah,n,Si,Xs,Or,es,u,null,-0,0)}}break}while(!0);ca(t)}function K0(t,n,a,s,l,u,g,T,I,Q,rt,xt,q,at){t.timeoutHandle=-1;var Pt=n.subtreeFlags,Qt=(u&335544064)===u;if(xt=null,(Qt||Pt&8192||(Pt&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$i},xi=null,V0(n,u,xt),Qt&&(Pt=xt,Qt=t.containerInfo,Qt=(Qt.nodeType===9?Qt:Qt.ownerDocument).__reactViewTransition,Qt!=null&&(Pt.count++,Pt.waitingForViewTransition=!0,Pt=ll.bind(Pt),Qt.finished.then(Pt,Pt))),Pt=(u&62914560)===u?Uc-X():(u&4194048)===u?j0-X():0,Pt=BM(xt,Pt),Pt!==null)){la=u,t.cancelPendingCommit=Pt(i_.bind(null,t,n,u,a,s,l,g,T,I,Q,rt,xt,null,q,at)),as(t,u,g,!Q);return}i_(t,n,u,a,s,l,g,T,I,Q,rt,xt)}function OS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],u=l.getSnapshot;l=l.value;try{if(!_i(u(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function as(t,n,a,s){n=bs(t,n),n&=~Nc,n&=~Xs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var u=31-$t(l),g=1<<u;s[u]=-1,l&=~g}a!==0&&Ll(t,a,n)}function zc(){return(Ve&6)===0?(el(0),!1):!0}function wh(){if(be!==null){if(Xe===0)var t=be.return;else t=be,Ma=Us=null,If(t),br=null,Bo=0,t=be;for(;t!==null;)v0(t.alternate,t),t=t.return;be=null}}function Fr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,aM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),la=0,wh(),Je=t,be=a=ya(t.current,null),De=n,Xe=0,yi=null,es=!1,Lr=In(t,n),bh=!1,Or=Si=Nc=Xs=ns=un=0,ui=$o=null,Ah=!1,Ca=bs(t,n),Xl(),a}function Z0(t,n){ve=null,yt.H=mc,n===Tr||n===ec?(n=ig(),Xe=3):n===Tf?(n=ig(),Xe=4):Xe=n===Jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,yi=n,be===null&&(un=1,gc(t,wi(n,t.current)))}function Q0(){var t=Vn.current;return t===null?!0:(De&4194048)===De?Wn===null:(De&62914560)===De||(De&536870912)!==0?t===Wn:!1}function J0(){var t=yt.H;return yt.H=mc,t===null?mc:t}function $0(){var t=yt.A;return yt.A=US,t}function Ic(){un=4,es||(De&4194048)!==De&&Vn.current!==null||(Lr=!0),(ns&134217727)===0&&(Xs&134217727)===0||Je===null||as(Je,De,Si,!1)}function Dh(t,n,a){var s=Ve;Ve|=2;var l=J0(),u=$0();(Je!==t||De!==n)&&(Oc=null,Fr(t,n)),n=!1;var g=un;t:do try{if(Xe!==0&&be!==null){var T=be,I=yi;switch(Xe){case 8:wh(),g=6;break t;case 3:case 2:case 9:case 6:Vn.current===null&&(n=!0);var Q=Xe;if(Xe=0,yi=null,Hr(t,T,I,Q),a&&Lr){g=0;break t}break;default:Q=Xe,Xe=0,yi=null,Hr(t,T,I,Q)}}PS(),g=un;break}catch(rt){Z0(t,rt)}while(!0);return n&&t.shellSuspendCounter++,Ma=Us=null,Ve=s,yt.H=l,yt.A=u,be===null&&(Je=null,De=0,Xl()),g}function PS(){for(;be!==null;)t_(be)}function zS(t,n){var a=Ve;Ve|=2;var s=J0(),l=$0();Je!==t||De!==n?(Oc=null,Lc=X()+500,Fr(t,n)):Lr=In(t,n);t:do try{if(Xe!==0&&be!==null){n=be;var u=yi;e:switch(Xe){case 1:Xe=0,yi=null,Hr(t,n,u,1);break;case 2:case 9:if(eg(u)){Xe=0,yi=null,e_(n);break}n=function(){Xe!==2&&Xe!==9||Je!==t||(Xe=7),ca(t)},u.then(n,n);break t;case 3:Xe=7;break t;case 4:Xe=5;break t;case 7:eg(u)?(Xe=0,yi=null,e_(n)):(Xe=0,yi=null,Hr(t,n,u,7));break;case 5:var g=null;switch(be.tag){case 26:g=be.memoizedState;case 5:case 27:var T=be;if(g?Y_(g):T.stateNode.complete){Xe=0,yi=null;var I=T.sibling;if(I!==null)be=I;else{var Q=T.return;Q!==null?(be=Q,Bc(Q)):be=null}break e}}Xe=0,yi=null,Hr(t,n,u,5);break;case 6:Xe=0,yi=null,Hr(t,n,u,6);break;case 8:wh(),un=6;break t;default:throw Error(r(462))}}IS();break}catch(rt){Z0(t,rt)}while(!0);return Ma=Us=null,yt.H=s,yt.A=l,Ve=a,be!==null?0:(Je=null,De=0,Xl(),un)}function IS(){for(;be!==null&&!de();)t_(be)}function t_(t){var n=g0(t.alternate,t,Ca);t.memoizedProps=t.pendingProps,n===null?Bc(t):be=n}function e_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=c0(a,n,n.pendingProps,n.type,void 0,De);break;case 11:n=c0(a,n,n.pendingProps,n.type.render,n.ref,De);break;case 5:If(n);var s=n;s===Un&&(Ee?(Zl(s),s.tag===5&&s.stateNode!=null&&(tn=s.stateNode)):(Zl(s),Ee=!0));default:v0(a,n),n=be=Xm(n,Ca),n=g0(a,n,Ca)}t.memoizedProps=t.pendingProps,n===null?Bc(t):be=n}function Hr(t,n,a,s){Ma=Us=null,If(n),br=null,Bo=0;var l=n.return;try{if(TS(t,l,n,a,De)){un=1,gc(t,wi(a,t.current)),be=null;return}}catch(u){if(l!==null)throw be=l,u;un=1,gc(t,wi(a,t.current)),be=null;return}n.flags&32768?(Ee||s===1?t=!0:Lr||(De&536870912)!==0?t=!1:(es=t=!0,(s===2||s===9||s===3||s===6)&&(s=Vn.current,s!==null&&s.tag===13&&(s.flags|=16384))),n_(n,t)):Bc(n)}function Bc(t){var n=t;do{if((n.flags&32768)!==0){n_(n,es);return}t=n.return;var a=CS(n.alternate,n,Ca);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);un===0&&(un=5)}function n_(t,n){do{var a=wS(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);un=6,be=null}function i_(t,n,a,s,l,u,g,T,I,Q,rt,xt){t.cancelPendingCommit=null;do Fc();while(on!==0);if((Ve&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Je&&(be=Je=null,De=0),js=n,Xi=t,la=a,Ch=l,Y0=s,BS(t,n,a,g,T,I,xt)}}function BS(t,n,a,s,l,u,g){var T=n.lanes|n.childLanes;if(Rh=T,T|=ff,Vu(t,a,T,s,l,u),zr=null,(a&335544064)===a?(Ir=hS(t),s=10262):(Ir=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,XS(Ht,function(){return Oh(),null})):(t.callbackNode=null,t.callbackPriority=0),Tc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=yt.T,yt.T=null,l=It.p,It.p=2,u=Ve,Ve|=4;try{DS(t,n,a)}finally{Ve=u,It.p=l,yt.T=s}}on=1,Tc?Pr=uM(g,t.containerInfo,Ir,Nh,Uh,HS,Lh,Oh,FS):(Nh(),Uh(),Lh())}function FS(t){if(on!==0){var n=Xi.onRecoverableError;n(t,{componentStack:null})}}function HS(){on===3&&(on=0,F0(js,Xi),on=4)}function Nh(){if(on===1){on=0;var t=Xi,n=js,a=la,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=yt.T,yt.T=null;var l=It.p;It.p=2;var u=Ve;Ve|=4;try{Zo=Rc=!1,I0(n,t,a),a=Yh;var g=Om(t.containerInfo),T=a.focusedElem,I=a.selectionRange;if(g!==T&&T&&T.ownerDocument&&Lm(T.ownerDocument.documentElement,T)){if(I!==null&&rf(T)){var Q=I.start,rt=I.end;if(rt===void 0&&(rt=Q),"selectionStart"in T)T.selectionStart=Q,T.selectionEnd=Math.min(rt,T.value.length);else{var xt=T.ownerDocument||document,q=xt&&xt.defaultView||window;if(q.getSelection){var at=q.getSelection(),Pt=T.textContent.length,Qt=Math.min(I.start,Pt),xe=I.end===void 0?Qt:Math.min(I.end,Pt);!at.extend&&Qt>xe&&(g=xe,xe=Qt,Qt=g);var K=Um(T,Qt),k=Um(T,xe);if(K&&k&&(at.rangeCount!==1||at.anchorNode!==K.node||at.anchorOffset!==K.offset||at.focusNode!==k.node||at.focusOffset!==k.offset)){var et=xt.createRange();et.setStart(K.node,K.offset),at.removeAllRanges(),Qt>xe?(at.addRange(et),at.extend(k.node,k.offset)):(et.setEnd(k.node,k.offset),at.addRange(et))}}}}for(xt=[],at=T;at=at.parentNode;)at.nodeType===1&&xt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<xt.length;T++){var vt=xt[T];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}Wr=!!jh,Yh=jh=null}finally{Ve=u,It.p=l,yt.T=s}}t.current=n,on=2}}function Uh(){if(on===2){on=0;var t=Xi,n=js,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=yt.T,yt.T=null;var s=It.p;It.p=2;var l=Ve;Ve|=4;try{N0(t,n.alternate,n)}finally{Ve=l,It.p=s,yt.T=a}}on=3}}function Lh(){if(on===4||on===3){on=0;var t=Pr;Pr=null,He();var n=Xi,a=js,s=la,l=Y0,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?on=5:(on=0,js=Xi=null,a_(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(is=null),ft(s),a=a.stateNode,bt&&typeof bt.onCommitFiberRoot=="function")try{bt.onCommitFiberRoot(ht,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=yt.T,u=It.p,It.p=2,yt.T=null;try{for(var g=n.onRecoverableError,T=0;T<l.length;T++){var I=l[T];g(I.value,{componentStack:I.stack})}}finally{yt.T=a,It.p=u}}if(l=zr,g=Ir,Ir=null,l!==null&&(zr=null,g===null&&(g=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(g),a!==void 0&&t.finished.finally(a);(la&3)!==0&&Fc(),ca(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Pc?tl++:(tl=0,Pc=n):(tl=0,Pc=null),el(0)}}function a_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Po(n)))}function Fc(){return Pr!==null&&(Pr.skipTransition(),Pr=null),Nh(),Uh(),Lh(),Oh()}function Oh(){if(on!==5)return!1;var t=Xi,n=Rh;Rh=0;var a=ft(la),s=yt.T,l=It.p;try{It.p=32>a?32:a,yt.T=null,a=Ch,Ch=null;var u=Xi,g=la;if(on=0,js=Xi=null,la=0,(Ve&6)!==0)throw Error(r(331));var T=Ve;if(Ve|=4,k0(u.current),H0(u,u.current,g,a),Ve=T,el(0,!1),bt&&typeof bt.onPostCommitFiberRoot=="function")try{bt.onPostCommitFiberRoot(ht,u)}catch{}return!0}finally{It.p=l,yt.T=s,a_(t,n)}}function s_(t,n,a){n=wi(a,n),n=Qf(t.stateNode,n,2),t=Ka(t,n,2),t!==null&&(As(t,2),ca(t))}function je(t,n,a){if(t.tag===3)s_(t,t,a);else for(;n!==null;){if(n.tag===3){s_(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(is===null||!is.has(s))){t=wi(a,t),a=e0(2),s=Ka(n,a,2),s!==null&&(n0(a,s,n,t),As(s,2),ca(s));break}}n=n.return}}function Ph(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new LS;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(bh=!0,l.add(a),t=VS.bind(null,t,n,a),n.then(t,t))}function VS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Je===t&&(De&a)===a&&((un===4||un===3&&(De&62914560)===De&&300>X()-Uc)&&(Ve&2)===0?Fr(t,0):Nc|=a,Or===De&&(Or=0)),ca(t)}function r_(t,n){n===0&&(n=Ul()),t=ws(t,n),t!==null&&(As(t,n),ca(t))}function GS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),r_(t,a)}function kS(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),r_(t,a)}function XS(t,n){return Ft(t,n)}var Vr=null,Gr=null,zh=!1,Hc=!1,Ih=!1,ss=0;function ca(t){t!==Gr&&t.next===null&&(Gr===null?Vr=Gr=t:Gr=Gr.next=t),Hc=!0,zh||(zh=!0,YS())}function el(t,n){if(!Ih&&Hc){Ih=!0;do for(var a=!1,s=Vr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var u=0;else{var g=s.suspendedLanes,T=s.pingedLanes;u=(1<<31-$t(42|t)+1)-1,u&=l&~(g&~T),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,u_(s,u))}else u=De,u=Dn(s,s===Je?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||In(s,u)||(a=!0,u_(s,u));s=s.next}while(a);Ih=!1}}function jS(){o_()}function o_(){Hc=zh=!1;var t=0;ss!==0&&iM()&&(t=ss);for(var n=X(),a=null,s=Vr;s!==null;){var l=s.next,u=l_(s,n);u===0?(s.next=null,a===null?Vr=l:a.next=l,l===null&&(Gr=a)):(a=s,(t!==0||(u&3)!==0)&&(Hc=!0)),s=l}on!==0&&on!==5||el(t),ss!==0&&(ss=0)}function l_(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-$t(u),T=1<<g,I=l[g];I===-1?((T&a)===0||(T&s)!==0)&&(l[g]=Hu(T,n)):I<=n&&(t.expiredLanes|=T),u&=~T}if(n=Je,a=De,a=Dn(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ce(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||In(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ce(s),ft(a)){case 2:case 8:a=St;break;case 32:a=Ht;break;case 268435456:a=pe;break;default:a=Ht}return s=c_.bind(null,t),a=Ft(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ce(s),t.callbackPriority=2,t.callbackNode=null,2}function c_(t,n){if(on!==0&&on!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Fc()&&t.callbackNode!==a)return null;var s=De;return s=Dn(t,t===Je?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(W0(t,s,n),l_(t,X()),t.callbackNode!=null&&t.callbackNode===a?c_.bind(null,t):null)}function u_(t,n){if(Fc())return null;W0(t,n,!0)}function YS(){sM(function(){(Ve&6)!==0?Ft(pt,jS):o_()})}function Bh(){if(ss===0){var t=Ps;t===0&&(t=Yn,Yn<<=1,(Yn&261888)===0&&(Yn=256)),ss=t}return ss}function f_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:zl(t)}function qS(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var u=f_((l[zt]||null).action),g=s.submitter;g&&(n=(n=g[zt]||null)?f_(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var T=new Hl("action","action",null,s,l);t.push({event:T,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ss!==0){var I=new FormData(l,g);Yf(a,{pending:!0,data:I,method:l.method,action:u},null,I)}}else typeof u=="function"&&(T.preventDefault(),I=new FormData(l,g),Yf(a,{pending:!0,data:I,method:l.method,action:u},u,I))},currentTarget:l}]})}}for(var Fh=0;Fh<uf.length;Fh++){var Hh=uf[Fh],WS=Hh.toLowerCase(),KS=Hh[0].toUpperCase()+Hh.slice(1);Hi(WS,"on"+KS)}Hi(Im,"onAnimationEnd"),Hi(Bm,"onAnimationIteration"),Hi(Fm,"onAnimationStart"),Hi("dblclick","onDoubleClick"),Hi("focusin","onFocus"),Hi("focusout","onBlur"),Hi(aS,"onTransitionRun"),Hi(sS,"onTransitionStart"),Hi(rS,"onTransitionCancel"),Hi(Hm,"onTransitionEnd"),Mn("onMouseEnter",["mouseout","mouseover"]),Mn("onMouseLeave",["mouseout","mouseover"]),Mn("onPointerEnter",["pointerout","pointerover"]),Mn("onPointerLeave",["pointerout","pointerover"]),mn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),mn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),mn("onBeforeInput",["compositionend","keypress","textInput","paste"]),mn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),mn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),mn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ZS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nl));function h_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var g=s.length-1;0<=g;g--){var T=s[g],I=T.instance,Q=T.currentTarget;if(T=T.listener,I!==u&&l.isPropagationStopped())break t;u=T,l.currentTarget=Q;try{u(l)}catch(rt){kl(rt)}l.currentTarget=null,u=I}else for(g=0;g<s.length;g++){if(T=s[g],I=T.instance,Q=T.currentTarget,T=T.listener,I!==u&&l.isPropagationStopped())break t;u=T,l.currentTarget=Q;try{u(l)}catch(rt){kl(rt)}l.currentTarget=null,u=I}}}}function Ae(t,n){var a=n[ue];a===void 0&&(a=n[ue]=new Set);var s=t+"__bubble";a.has(s)||(d_(n,t,2,!1),a.add(s))}function Vh(t,n,a){var s=0;n&&(s|=4),d_(a,t,s,n)}var Vc="_reactListening"+Math.random().toString(36).slice(2);function Gh(t){if(!t[Vc]){t[Vc]=!0,Fa.forEach(function(a){a!=="selectionchange"&&(ZS.has(a)||Vh(a,!1,t),Vh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vc]||(n[Vc]=!0,Vh("selectionchange",!1,n))}}function d_(t,n,a,s){switch(nv(n)){case 2:var l=GM;break;case 8:l=kM;break;default:l=ld}a=l.bind(null,n,a,t),l=void 0,!Ku||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function kh(t,n,a,s,l){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var T=s.stateNode.containerInfo;if(T===l)break;if(g===4)for(g=s.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;T!==null;){if(g=Jt(T),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){s=u=g;continue t}T=T.parentNode}}s=s.return}dm(function(){var Q=u,rt=qu(a),xt=[];t:{var q=Vm.get(t);if(q!==void 0){var at=Hl,Pt=t;switch(t){case"keypress":if(Bl(a)===0)break t;case"keydown":case"keyup":at=Oy;break;case"focusin":Pt="focus",at=$u;break;case"focusout":Pt="blur",at=$u;break;case"beforeblur":case"afterblur":at=$u;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=gm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=My;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=Fy;break;case Im:case Bm:case Fm:at=by;break;case Hm:at=Vy;break;case"scroll":case"scrollend":at=yy;break;case"wheel":at=ky;break;case"copy":case"cut":case"paste":at=Ry;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=vm;break;case"submit":at=Iy;break;case"toggle":case"beforetoggle":at=jy}var Qt=(n&4)!==0,xe=!Qt&&(t==="scroll"||t==="scrollend"),K=Qt?q!==null?q+"Capture":null:q;Qt=[];for(var k=Q,et;k!==null;){var vt=k;if(et=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||et===null||K===null||(vt=To(k,K),vt!=null&&Qt.push(il(k,vt,et))),xe)break;k=k.return}0<Qt.length&&(q=new at(q,Pt,null,a,rt),xt.push({event:q,listeners:Qt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",at&&a!==Yu&&(Pt=a.relatedTarget||a.fromElement)&&(Jt(Pt)||Pt[ae]))break t;(q||at)&&(Pt=rt.window===rt?rt:(at=rt.ownerDocument)?at.defaultView||at.parentWindow:window,q?(at=a.relatedTarget||a.toElement,q=Q,at=at?Jt(at):null,at!==null&&(xe=f(at),Qt=at.tag,at!==xe||Qt!==5&&Qt!==27&&Qt!==6)&&(at=null)):(q=null,at=Q),q!==at&&(Qt=gm,vt="onMouseLeave",K="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Qt=vm,vt="onPointerLeave",K="onPointerEnter",k="pointer"),xe=q==null?Pt:we(q),et=at==null?Pt:we(at),Pt=new Qt(vt,k+"leave",q,a,rt),Pt.target=xe,Pt.relatedTarget=et,vt=null,Jt(rt)===Q&&(Qt=new Qt(K,k+"enter",at,a,rt),Qt.target=et,Qt.relatedTarget=xe,vt=Qt),xe=vt,Qt=q&&at?P(q,at,QS):null,q!==null&&p_(xt,Pt,q,Qt,!1),at!==null&&xe!==null&&p_(xt,xe,at,Qt,!0)))}t:{if(q=Q?we(Q):window,at=q.nodeName&&q.nodeName.toLowerCase(),at==="select"||at==="input"&&q.type==="file")var qt=Am;else if(Tm(q))if(Rm)qt=eS;else{qt=$y;var Ne=Jy}else at=q.nodeName,!at||at.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?Q&&ju(Q.elementType)&&(qt=Am):qt=tS;if(qt&&(qt=qt(t,Q))){bm(xt,qt,a,rt);break t}Ne&&Ne(t,q,Q)}switch(Ne=Q?we(Q):window,t){case"focusin":(Tm(Ne)||Ne.contentEditable==="true")&&(gr=Ne,of=Q,Uo=null);break;case"focusout":Uo=of=gr=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Pm(xt,a,rt);break;case"selectionchange":if(iS)break;case"keydown":case"keyup":Pm(xt,a,rt)}var te;if(ef)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else mr?Mm(t,a)&&(re="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(re="onCompositionStart");re&&(xm&&a.locale!=="ko"&&(mr||re!=="onCompositionStart"?re==="onCompositionEnd"&&mr&&(te=pm()):(Ha=rt,Zu="value"in Ha?Ha.value:Ha.textContent,mr=!0)),Ne=Gc(Q,re),0<Ne.length&&(re=new _m(re,t,null,a,rt),xt.push({event:re,listeners:Ne}),te?re.data=te:(te=Em(a),te!==null&&(re.data=te)))),(te=qy?Wy(t,a):Ky(t,a))&&(re=Gc(Q,"onBeforeInput"),0<re.length&&(Ne=new _m("onBeforeInput","beforeinput",null,a,rt),xt.push({event:Ne,listeners:re}),Ne.data=te)),qS(xt,t,Q,a,rt)}h_(xt,n)})}function il(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Gc(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=To(t,a),l!=null&&s.unshift(il(t,l,u)),l=To(t,n),l!=null&&s.push(il(t,l,u))),t.tag===3)return s;t=t.return}return[]}function QS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function p_(t,n,a,s,l){for(var u=n._reactName,g=[];a!==null&&a!==s;){var T=a,I=T.alternate,Q=T.stateNode;if(T=T.tag,I!==null&&I===s)break;T!==5&&T!==26&&T!==27||Q===null||(I=Q,l?(Q=To(a,u),Q!=null&&g.unshift(il(a,Q,I))):l||(Q=To(a,u),Q!=null&&g.push(il(a,Q,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var JS=/\r\n?/g,$S=/\u0000|\uFFFD/g;function m_(t){return(typeof t=="string"?t:""+t).replace(JS,`
`).replace($S,"")}function g_(t,n){return n=m_(n),m_(t)===n}function Ye(t,n,a,s,l,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||hr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&hr(t,""+s);else return;break;case"className":Pl(t,"class",s);break;case"tabIndex":Pl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Pl(t,a,s);break;case"style":fm(t,s,u);return;case"data":if(n!=="object"){Pl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Ye(t,n,"name",l.name,l,null),Ye(t,n,"formEncType",l.formEncType,l,null),Ye(t,n,"formMethod",l.formMethod,l,null),Ye(t,n,"formTarget",l.formTarget,l,null)):(Ye(t,n,"encType",l.encType,l,null),Ye(t,n,"method",l.method,l,null),Ye(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=$i);return;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=zl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ae("beforetoggle",t),Ae("toggle",t),Ol(t,"popover",s);break;case"xlinkActuate":ga(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ga(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ga(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ga(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ga(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ga(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ga(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ga(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ga(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Ol(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=vy.get(a)||a,Ol(t,a,s);else return}Be=!0}function Xh(t,n,a,s,l,u){switch(a){case"style":fm(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")hr(t,s);else if(typeof s=="number"||typeof s=="bigint")hr(t,""+s);else return;break;case"onScroll":s!=null&&Ae("scroll",t);return;case"onScrollEnd":s!=null&&Ae("scrollend",t);return;case"onClick":s!=null&&(t.onclick=$i);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Qe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),n=t[zt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,l);break t}Be=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Ol(t,a,s)}return}Be=!0}function Xn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",t),Ae("load",t);var s=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var g=a[u];if(g!=null)switch(u){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ye(t,n,u,g,a,null)}}l&&Ye(t,n,"srcSet",a.srcSet,a,null),s&&Ye(t,n,"src",a.src,a,null);return;case"input":Ae("invalid",t);var T=u=g=l=null,I=null,Q=null;for(s in a)if(a.hasOwnProperty(s)){var rt=a[s];if(rt!=null)switch(s){case"name":l=rt;break;case"type":g=rt;break;case"checked":I=rt;break;case"defaultChecked":Q=rt;break;case"value":u=rt;break;case"defaultValue":T=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(r(137,n));break;default:Ye(t,n,s,rt,a,null)}}om(t,u,T,I,Q,g,l,!1);return;case"select":Ae("invalid",t),s=g=u=null;for(l in a)if(a.hasOwnProperty(l)&&(T=a[l],T!=null))switch(l){case"value":u=T;break;case"defaultValue":g=T;break;case"multiple":s=T;default:Ye(t,n,l,T,a,null)}n=u,a=g,t.multiple=!!s,n!=null?fr(t,!!s,n,!1):a!=null&&fr(t,!!s,a,!0);return;case"textarea":Ae("invalid",t),u=l=s=null;for(g in a)if(a.hasOwnProperty(g)&&(T=a[g],T!=null))switch(g){case"value":s=T;break;case"defaultValue":l=T;break;case"children":u=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(r(91));break;default:Ye(t,n,g,T,a,null)}cm(t,s,l,u);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(s=a[I],s!=null))switch(I){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ye(t,n,I,s,a,null)}return;case"dialog":Ae("beforetoggle",t),Ae("toggle",t),Ae("cancel",t),Ae("close",t);break;case"iframe":case"object":Ae("load",t);break;case"video":case"audio":for(s=0;s<nl.length;s++)Ae(nl[s],t);break;case"image":Ae("error",t),Ae("load",t);break;case"details":Ae("toggle",t);break;case"embed":case"source":case"link":Ae("error",t),Ae("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(s=a[Q],s!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ye(t,n,Q,s,a,null)}return;default:if(ju(n)){for(rt in a)a.hasOwnProperty(rt)&&(s=a[rt],s!==void 0&&Xh(t,n,rt,s,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(s=a[T],s!=null&&Ye(t,n,T,s,a,null))}var tM={};function eM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,g=null,T=null,I=null,Q=null,rt=null;for(at in a){var xt=a[at];if(a.hasOwnProperty(at)&&xt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":I=xt;default:s.hasOwnProperty(at)||Ye(t,n,at,null,s,xt)}}for(var q in s){var at=s[q];if(xt=a[q],s.hasOwnProperty(q)&&(at!=null||xt!=null))switch(q){case"type":at!==xt&&(Be=!0),u=at;break;case"name":at!==xt&&(Be=!0),l=at;break;case"checked":at!==xt&&(Be=!0),Q=at;break;case"defaultChecked":at!==xt&&(Be=!0),rt=at;break;case"value":at!==xt&&(Be=!0),g=at;break;case"defaultValue":at!==xt&&(Be=!0),T=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:at!==xt&&Ye(t,n,q,at,s,xt)}}ku(t,g,T,I,Q,rt,u,l);return;case"select":at=g=T=q=null;for(u in a)if(I=a[u],a.hasOwnProperty(u)&&I!=null)switch(u){case"value":break;case"multiple":at=I;default:s.hasOwnProperty(u)||Ye(t,n,u,null,s,I)}for(l in s)if(u=s[l],I=a[l],s.hasOwnProperty(l)&&(u!=null||I!=null))switch(l){case"value":u!==I&&(Be=!0),q=u;break;case"defaultValue":u!==I&&(Be=!0),T=u;break;case"multiple":u!==I&&(Be=!0),g=u;default:u!==I&&Ye(t,n,l,u,s,I)}n=T,a=g,s=at,q!=null?fr(t,!!a,q,!1):!!s!=!!a&&(n!=null?fr(t,!!a,n,!0):fr(t,!!a,a?[]:"",!1));return;case"textarea":at=q=null;for(T in a)if(l=a[T],a.hasOwnProperty(T)&&l!=null&&!s.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Ye(t,n,T,null,s,l)}for(g in s)if(l=s[g],u=a[g],s.hasOwnProperty(g)&&(l!=null||u!=null))switch(g){case"value":l!==u&&(Be=!0),q=l;break;case"defaultValue":l!==u&&(Be=!0),at=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==u&&Ye(t,n,g,l,s,u)}lm(t,q,at);return;case"option":for(var Pt in a)if(q=a[Pt],a.hasOwnProperty(Pt)&&q!=null&&!s.hasOwnProperty(Pt))switch(Pt){case"selected":t.selected=!1;break;default:Ye(t,n,Pt,null,s,q)}for(I in s)if(q=s[I],at=a[I],s.hasOwnProperty(I)&&q!==at&&(q!=null||at!=null))switch(I){case"selected":q!==at&&(Be=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Ye(t,n,I,q,s,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in a)q=a[Qt],a.hasOwnProperty(Qt)&&q!=null&&!s.hasOwnProperty(Qt)&&Ye(t,n,Qt,null,s,q);for(Q in s)if(q=s[Q],at=a[Q],s.hasOwnProperty(Q)&&q!==at&&(q!=null||at!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(r(137,n));break;default:Ye(t,n,Q,q,s,at)}return;default:if(ju(n)){for(var xe in a)q=a[xe],a.hasOwnProperty(xe)&&q!==void 0&&!s.hasOwnProperty(xe)&&Xh(t,n,xe,void 0,s,q);for(rt in s)q=s[rt],at=a[rt],!s.hasOwnProperty(rt)||q===at||q===void 0&&at===void 0||Xh(t,n,rt,q,s,at);return}}for(var K in a)q=a[K],a.hasOwnProperty(K)&&q!=null&&!s.hasOwnProperty(K)&&Ye(t,n,K,null,s,q);for(xt in s)q=s[xt],at=a[xt],!s.hasOwnProperty(xt)||q===at||q==null&&at==null||Ye(t,n,xt,q,s,at)}function __(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function nM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],u=l.transferSize,g=l.initiatorType,T=l.duration;if(u&&T&&__(g)){for(g=0,T=l.responseEnd,s+=1;s<a.length;s++){var I=a[s],Q=I.startTime;if(Q>T)break;var rt=I.transferSize,xt=I.initiatorType;rt&&__(xt)&&(I=I.responseEnd,g+=rt*(I<T?1:(T-Q)/(I-Q)))}if(--s,n+=8*(u+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var jh=null,Yh=null;function al(t){return t.nodeType===9?t:t.ownerDocument}function v_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function x_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function y_(t,n,a,s){return a=al(a).createElement(t),a[Lt]=s,a[zt]=n,Xn(a,t,n),an(a),a}function qh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Wh=null;function iM(){var t=window.event;return t&&t.type==="popstate"?t===Wh?!1:(Wh=t,!0):(Wh=null,!1)}var Kh=typeof setTimeout=="function"?setTimeout:void 0,aM=typeof clearTimeout=="function"?clearTimeout:void 0,S_=typeof Promise=="function"?Promise:void 0,M_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Kh,sM=typeof queueMicrotask=="function"?queueMicrotask:typeof S_<"u"?function(t){return S_.resolve(null).then(t).catch(rM)}:Kh;function rM(t){setTimeout(function(){throw t})}function rs(t){return t==="head"}function E_(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Kr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")id(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,id(a);for(var u=a.firstChild;u;){var g=u.nextSibling,T=u.nodeName;u[$e]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=g}}else a==="body"&&id(t.ownerDocument.body);a=l}while(a);Kr(n)}function T_(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function b_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function A_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function oM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Zh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return oM(n,a,t)}function lM(t){return t.documentElement.clientHeight}function cM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function uM(t,n,a,s,l,u,g,T,I){var Q=n.nodeType===9?n:n.ownerDocument;try{var rt=Q.startViewTransition({update:function(){var q=Q.defaultView,at=q.navigation&&q.navigation.transition,Pt=Q.fonts.status;s();var Qt=[];if(Pt==="loaded"&&(lM(Q),Q.fonts.status==="loading"&&Qt.push(Q.fonts.ready)),Pt=Qt.length,t!==null)for(var xe=t.suspenseyImages,K=0,k=0;k<xe.length;k++){var et=xe[k];if(!et.complete){var vt=et.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<q.innerHeight&&vt.left<q.innerWidth){if(K+=q_(et),K>jc){Qt.length=Pt;break}et=new Promise(cM.bind(et)),Qt.push(et)}}}if(0<Qt.length)return q=Promise.race([Promise.all(Qt),new Promise(function(qt){return setTimeout(qt,500)})]).then(l,l),(at?Promise.allSettled([at.finished,q]):q).then(u,u);if(l(),at)return at.finished.then(u,u);u()},types:a});Q.__reactViewTransition=rt;var xt=[];return rt.ready.then(function(){for(var q=Q.documentElement.getAnimations({subtree:!0}),at=0;at<q.length;at++){var Pt=q[at],Qt=Pt.effect,xe=Qt.pseudoElement;if(xe!=null&&xe.startsWith("::view-transition")){xt.push(Pt),Pt=Qt.getKeyframes();for(var K=xe=void 0,k=!0,et=0;et<Pt.length;et++){var vt=Pt[et],qt=vt.width;if(xe===void 0)xe=qt;else if(xe!==qt){k=!1;break}if(qt=vt.height,K===void 0)K=qt;else if(K!==qt){k=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}k&&xe!==void 0&&K!==void 0&&(Qt.setKeyframes(Pt),k=getComputedStyle(Qt.target,Qt.pseudoElement),k.width!==xe||k.height!==K)&&(k=Pt[0],k.width=xe,k.height=K,k=Pt[Pt.length-1],k.width=xe,k.height=K,Qt.setKeyframes(Pt))}}g()},function(q){Q.__reactViewTransition===rt&&(Q.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&I(q)}finally{s(),l(),g()}}),rt.finished.finally(function(){for(var q=0;q<xt.length;q++)xt[q].cancel();Q.__reactViewTransition===rt&&(Q.__reactViewTransition=null),T()}),rt}catch{return s(),l(),g(),null}}function Ys(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ys.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:U({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ys.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[l])}return s},Ys.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function R_(t){return{name:t,group:new Ys("group",t),imagePair:new Ys("image-pair",t),old:new Ys("old",t),new:new Ys("new",t)}}function Ei(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ei.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(w_(u,t,n,a)===-1){var g=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(l=g.removeEventListener.bind(g,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=kr(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:l}),m(this._fragmentFiber.child,!1,fM,t,T,s)}this._eventListeners=u}};function fM(t,n,a,s){return S(t).addEventListener(n,a,s),!1}Ei.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=w_(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var u=l.cleanup;l=kr(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,hM,t,a,l),s.splice(n,1),u!==null&&u()}};function hM(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function kr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function C_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function w_(t,n,a,s){if(t.length===0)return-1;s=C_(s);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===a&&C_(u.optionsOrUseCapture)===s)return l}return-1}Ei.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];s.addEventListener(u.type,u.attachedListener,kr(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)u=a[l],s.removeEventListener(u.type,u.attachedListener,kr(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},Ei.prototype.focus=function(t){m(this._fragmentFiber.child,!0,D_,t,void 0,void 0)};function D_(t,n){return t.tag===6?!1:(t=S(t),TM(t,n))}Ei.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Qh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!D_(n[a],t);a--);};function Qh(t,n){return n.push(t),!1}Ei.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=al(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,dM,t,void 0,void 0))};function dM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Ei.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,pM,t,void 0,void 0)};function pM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}Ei.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,mM,t,void 0,void 0);for(var a=n=0;a<ji.length;a++){var s=ji[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):ji[n++]=s}ji.length=n}};function mM(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var ji=[],Jh=!1;function gM(t,n,a){ji.push({fragmentInstance:t,observer:n,instance:a}),Jh||(Jh=!0,bM(function(){Jh=!1;var s=ji;ji=[];for(var l=0;l<s.length;l++){var u=s[l];u.observer.unobserve(u.instance)}}))}Ei.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,_M,t,void 0,void 0),t};function _M(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}Ei.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},Ei.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Qh,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=A(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),l=S(a[a.length-1]);var u=M(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),T=l.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=s&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&l===t||I||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||vM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function vM(t,n,a,s,l){var u=Jt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=y(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=P(a,u,G),n===null?n=!1:(m(n,!0,z,u,a),u=x,x=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=P(s,u,G),n===null?n=!1:(m(n,!0,C,u,s),u=x,L=x=null,n=u!==null)),n):!1}function N_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ei.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Qh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=A(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),N_(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=S(l),N_(l,a)):S(l).scrollIntoView(t),s+=a?-1:1}};function xM(t,n){return t=S(t),U_(t,n),!1}function U_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function L_(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,kr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var g=0,T=0;T<ji.length;T++){var I=ji[T];(I.fragmentInstance!==n||I.observer!==u||I.instance!==t)&&(ji[g++]=I)}ji.length=g,u.observe(t)}),U_(t,n))}function yM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,kr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?gM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function $h(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$h(a),Te(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function SM(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[$e])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Oi(t.nextSibling),t===null)break}return null}function MM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Oi(t.nextSibling),t===null))return null;return t}function O_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Oi(t.nextSibling),t===null))return null;return t}function td(t){return t.data==="$?"||t.data==="$~"}function ed(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function EM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Oi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var nd=null;function P_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Oi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function z_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function TM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function bM(t){M_(function(){M_(function(n){return t(n)})})}function I_(t,n,a){switch(n=al(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function B_(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Ye(t,n,s,null,tM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===$i&&(t.onclick=null),Te(t)}function id(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Te(t)}var Pi=new Map,F_=new Set;function sl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var wa=It.d;It.d={f:AM,r:RM,D:CM,C:wM,L:DM,m:NM,X:LM,S:UM,M:OM};function AM(){var t=wa.f(),n=zc();return t||n}function RM(t){var n=sn(t);n!==null&&n.tag===5&&n.type==="form"?Vg(n):wa.r(t)}var Xr=typeof document>"u"?null:document;function H_(t,n,a){var s=Xr;if(s&&typeof n=="string"&&n){var l=Ri(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),F_.has(l)||(F_.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Xn(n,"link",t),an(n),s.head.appendChild(n)))}}function CM(t){wa.D(t),H_("dns-prefetch",t,null)}function wM(t,n){wa.C(t,n),H_("preconnect",t,n)}function DM(t,n,a){wa.L(t,n,a);var s=Xr;if(s&&t&&n){var l='link[rel="preload"][as="'+Ri(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Ri(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Ri(a.imageSizes)+'"]')):l+='[href="'+Ri(t)+'"]';var u=l;switch(n){case"style":u=jr(t);break;case"script":u=Yr(t)}if(!(Pi.has(u)||(t=U({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Pi.set(u,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(rl(u))||n==="script"&&s.querySelector(ol(u))))){var g=s.createElement("link");Xn(g,"link",t),n==="style"&&(g[Ze]=!0,g.onload=g.onerror=function(){qn(g)}),an(g),s.head.appendChild(g)}}}function NM(t,n){wa.m(t,n);var a=Xr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+Ri(s)+'"][href="'+Ri(t)+'"]',u=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Yr(t)}if(!Pi.has(u)&&(t=U({rel:"modulepreload",href:t},n),Pi.set(u,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ol(u)))return}s=a.createElement("link"),Xn(s,"link",t),an(s),a.head.appendChild(s)}}}function UM(t,n,a){wa.S(t,n,a);var s=Xr;if(s&&t){var l=Nn(s).hoistableStyles,u=jr(t);n=n||"default";var g=l.get(u);if(!g){var T={loading:0,preload:null};if(g=s.querySelector(rl(u)))T.loading=5;else{t=U({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Pi.get(u))&&ad(t,a);var I=g=s.createElement("link");an(I),Xn(I,"link",t),I._p=new Promise(function(Q,rt){I.onload=Q,I.onerror=rt}),I.addEventListener("load",function(){T.loading|=1}),I.addEventListener("error",function(){T.loading|=2}),T.loading|=4,kc(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:T},l.set(u,g)}}}function LM(t,n){wa.X(t,n);var a=Xr;if(a&&t){var s=Nn(a).hoistableScripts,l=Yr(t),u=s.get(l);u||(u=a.querySelector(ol(l)),u||(t=U({src:t,async:!0},n),(n=Pi.get(l))&&sd(t,n),u=a.createElement("script"),an(u),Xn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function OM(t,n){wa.M(t,n);var a=Xr;if(a&&t){var s=Nn(a).hoistableScripts,l=Yr(t),u=s.get(l);u||(u=a.querySelector(ol(l)),u||(t=U({src:t,async:!0,type:"module"},n),(n=Pi.get(l))&&sd(t,n),u=a.createElement("script"),an(u),Xn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function V_(t,n,a,s){var l=(l=O.current)?sl(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=jr(a.href),n=Nn(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=jr(a.href);var u=Nn(l).hoistableStyles,g=u.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=l.querySelector(rl(t)))?u._p||(g.instance=u,g.state.loading=5):(u=Pi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Pi.set(t,u)),PM(l,t,u,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Yr(a),n=Nn(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function jr(t){return'href="'+Ri(t)+'"'}function rl(t){return'link[rel="stylesheet"]['+t+"]"}function G_(t){return U({},t,{"data-precedence":t.precedence,precedence:null})}function PM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ze]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ze]=!0,n.onload=n.onerror=qn.bind(null,n),Xn(n,"link",a),an(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Yr(t){return'[src="'+Ri(t)+'"]'}function ol(t){return"script[async]"+t}function k_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+Ri(a.href)+'"]');if(s)return n.instance=s,an(s),s;var l=U({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),an(s),Xn(s,"style",l),kc(s,a.precedence,t),n.instance=s;case"stylesheet":l=jr(a.href);var u=t.querySelector(rl(l));if(u)return n.state.loading|=4,n.instance=u,an(u),u;s=G_(a),(l=Pi.get(l))&&ad(s,l),u=(t.ownerDocument||t).createElement("link"),an(u);var g=u;return g._p=new Promise(function(T,I){g.onload=T,g.onerror=I}),Xn(u,"link",s),n.state.loading|=4,kc(u,a.precedence,t),n.instance=u;case"script":return u=Yr(a.src),(l=t.querySelector(ol(u)))?(n.instance=l,an(l),l):(s=a,(l=Pi.get(u))&&(s=U({},a),sd(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),an(l),Xn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,kc(s,a.precedence,t));return n.instance}function kc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,u=l,g=0;g<s.length;g++){var T=s[g];if(T.dataset.precedence===n)u=T;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Xc=null;function X_(t,n,a){if(Xc===null){var s=new Map,l=Xc=new Map;l.set(a,s)}else l=Xc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var u=a[l];if(!(u[$e]||u[Lt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=t+g;var T=s.get(g);T?T.push(u):s.set(g,[u])}}return s}function rd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function zM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function j_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Y_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function q_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function W_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=q_(n),t.suspenseyImages.push(n)),t=FM.bind(t),n.decode().then(t,t))}function IM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=jr(s.href),u=n.querySelector(rl(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ll.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,an(u);return}u=n.ownerDocument||n,s=G_(s),(l=Pi.get(l))&&ad(s,l),u=u.createElement("link"),an(u);var g=u;g._p=new Promise(function(T,I){g.onload=T,g.onerror=I}),Xn(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ll.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var jc=0;function BM(t,n){return t.stylesheets&&t.count===0&&qc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&qc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&jc===0&&(jc=62500*nM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&qc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>jc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function K_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)qc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ll(){this.count--,K_(this)}function FM(){this.imgCount--,K_(this)}var Yc=null;function qc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yc=new Map,n.forEach(HM,t),Yc=null,ll.call(t))}function HM(t,n){if(!(n.state.loading&4)){var a=Yc.get(t);if(a)var s=a.get(null);else{a=new Map,Yc.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var g=l[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),u=a.get(g)||s,u===s&&a.set(null,l),a.set(g,l),this.count++,s=ll.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var qr={$$typeof:gt,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function VM(t,n,a,s,l,u,g,T,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Eo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eo(0),this.hiddenUpdates=Eo(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function Z_(t,n,a,s,l,u,g,T,I,Q,rt,xt){return t=new VM(t,n,a,g,I,Q,rt,xt,T),n=1,u===!0&&(n|=24),u=oi(3,null,null,n),t.current=u,u.stateNode=t,n=Sf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},bf(u),t}function Q_(t){return t?(t=xr,t):xr}function J_(t,n,a,s,l,u){l=Q_(l),s.context===null?s.context=l:s.pendingContext=l,s=Wa(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=Ka(t,s,n),a!==null&&(fi(a,t,n),Fo(a,t,n))}function $_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function od(t,n){$_(t,n),(t=t.alternate)&&$_(t,n)}function tv(t){if(t.tag===13||t.tag===31){var n=ws(t,67108864);n!==null&&fi(n,t,67108864),od(t,67108864)}}function ev(t){if(t.tag===13||t.tag===31){var n=Mi();n=ut(n);var a=ws(t,n);a!==null&&fi(a,t,n),od(t,n)}}var Wr=!0;function GM(t,n,a,s){var l=yt.T;yt.T=null;var u=It.p;try{It.p=2,ld(t,n,a,s)}finally{It.p=u,yt.T=l}}function kM(t,n,a,s){var l=yt.T;yt.T=null;var u=It.p;try{It.p=8,ld(t,n,a,s)}finally{It.p=u,yt.T=l}}function ld(t,n,a,s){if(Wr){var l=cd(s);if(l===null)kh(t,n,s,Wc,a),iv(t,s);else if(jM(l,t,n,a,s))s.stopPropagation();else if(iv(t,s),n&4&&-1<XM.indexOf(t)){for(;l!==null;){var u=sn(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=wn(u.pendingLanes);if(g!==0){var T=u;for(T.pendingLanes|=2,T.entangledLanes|=2;g;){var I=1<<31-$t(g);T.entanglements[1]|=I,g&=~I}ca(u),(Ve&6)===0&&(Lc=X()+500,el(0))}}break;case 31:case 13:T=ws(u,2),T!==null&&fi(T,u,2),zc(),od(u,2)}if(u=cd(s),u===null&&kh(t,n,s,Wc,a),u===l)break;l=u}l!==null&&s.stopPropagation()}else kh(t,n,s,null,a)}}function cd(t){return t=qu(t),ud(t)}var Wc=null;function ud(t){if(Wc=null,t=Jt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Wc=t,null}function nv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Gt()){case pt:return 2;case St:return 8;case Ht:case kt:return 32;case pe:return 268435456;default:return 32}default:return 32}}var fd=!1,os=null,ls=null,cs=null,cl=new Map,ul=new Map,us=[],XM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function iv(t,n){switch(t){case"focusin":case"focusout":os=null;break;case"dragenter":case"dragleave":ls=null;break;case"mouseover":case"mouseout":cs=null;break;case"pointerover":case"pointerout":cl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(n.pointerId)}}function fl(t,n,a,s,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[l]},n!==null&&(n=sn(n),n!==null&&tv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function jM(t,n,a,s,l){switch(n){case"focusin":return os=fl(os,t,n,a,s,l),!0;case"dragenter":return ls=fl(ls,t,n,a,s,l),!0;case"mouseover":return cs=fl(cs,t,n,a,s,l),!0;case"pointerover":var u=l.pointerId;return cl.set(u,fl(cl.get(u)||null,t,n,a,s,l)),!0;case"gotpointercapture":return u=l.pointerId,ul.set(u,fl(ul.get(u)||null,t,n,a,s,l)),!0}return!1}function av(t){var n=Jt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,wt(t.priority,function(){ev(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,wt(t.priority,function(){ev(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Kc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Yu=s,a.target.dispatchEvent(s),Yu=null}else return n=sn(a),n!==null&&tv(n),t.blockedOn=a,!1;n.shift()}return!0}function sv(t,n,a){Kc(t)&&a.delete(n)}function YM(){fd=!1,os!==null&&Kc(os)&&(os=null),ls!==null&&Kc(ls)&&(ls=null),cs!==null&&Kc(cs)&&(cs=null),cl.forEach(sv),ul.forEach(sv)}function Zc(t,n){t.blockedOn===n&&(t.blockedOn=null,fd||(fd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,YM)))}var Qc=null;function rv(t){Qc!==t&&(Qc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Qc===t&&(Qc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(ud(s||a)===null)continue;break}var u=sn(a);u!==null&&(t.splice(n,3),n-=3,Yf(u,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Kr(t){function n(I){return Zc(I,t)}os!==null&&Zc(os,t),ls!==null&&Zc(ls,t),cs!==null&&Zc(cs,t),cl.forEach(n),ul.forEach(n);for(var a=0;a<us.length;a++){var s=us[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<us.length&&(a=us[0],a.blockedOn===null);)av(a),a.blockedOn===null&&us.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],u=a[s+1],g=l[zt]||null;if(typeof u=="function")g||rv(a);else if(g){var T=null;if(u&&u.hasAttribute("formAction")){if(l=u,g=u[zt]||null)T=g.formAction;else if(ud(l)!==null)continue}else T=g.action;typeof T=="function"?a[s+1]=T:(a.splice(s,3),s-=3),rv(a)}}}function ov(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function hd(t){this._internalRoot=t}Jc.prototype.render=hd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=Mi();J_(a,s,t,n,null,null)},Jc.prototype.unmount=hd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;J_(t.current,2,null,t,null,null),zc(),n[ae]=null}};function Jc(t){this._internalRoot=t}Jc.prototype.unstable_scheduleHydration=function(t){if(t){var n=tt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<us.length&&n!==0&&n<us[a].priority;a++);us.splice(a,0,t),a===0&&av(t)}};var lv=e.version;if(lv!=="19.3.1")throw Error(r(527,lv,"19.3.1"));It.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=_(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var qM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $c=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$c.isDisabled&&$c.supportsFiber)try{ht=$c.inject(qM),bt=$c}catch{}}return dl.createRoot=function(t,n){if(!c(t))throw Error(r(299));var a=!1,s="",l=Qg,u=Jg,g=$g;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Z_(t,1,!1,null,null,a,s,null,l,u,g,ov),t[ae]=n.current,Gh(t),new hd(n)},dl.hydrateRoot=function(t,n,a){if(!c(t))throw Error(r(299));var s=!1,l="",u=Qg,g=Jg,T=$g,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Z_(t,1,!0,n,a??null,s,l,I,u,g,T,ov),n.context=Q_(null),a=n.current,s=Mi(),s=ut(s),l=Wa(s),l.callback=null,Ka(a,l,s),a=s,n.current.lanes=a,As(n,a),ca(n),t[ae]=n.current,Gh(t),new Jc(n)},dl.version="19.3.1",dl}var vv;function i1(){if(vv)return md.exports;vv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),md.exports=n1(),md.exports}var a1=i1();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),r1=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,r)=>r?r.toUpperCase():i.toLowerCase()),xv=o=>{const e=r1(o);return e.charAt(0).toUpperCase()+e.slice(1)},Ox=(...o)=>o.filter((e,i,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===i).join(" ").trim(),o1=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var l1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=oe.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:c="",children:f,iconNode:h,...d},p)=>oe.createElement("svg",{ref:p,...l1,width:e,height:e,stroke:o,strokeWidth:r?Number(i)*24/Number(e):i,className:Ox("lucide",c),...!f&&!o1(d)&&{"aria-hidden":"true"},...d},[...h.map(([_,v])=>oe.createElement(_,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pn=(o,e)=>{const i=oe.forwardRef(({className:r,...c},f)=>oe.createElement(c1,{ref:f,iconNode:e,className:Ox(`lucide-${s1(xv(o))}`,`lucide-${o}`,r),...c}));return i.displayName=xv(o),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u1=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],f1=pn("activity",u1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]],d1=pn("building-2",h1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],m1=pn("camera",p1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],yv=pn("circle-check",g1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],v1=pn("cpu",_1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],y1=pn("database",x1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],M1=pn("eye-off",S1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],T1=pn("eye",E1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b1=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],Sv=pn("loader-circle",b1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A1=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],R1=pn("moon",A1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Mv=pn("plus",C1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],D1=pn("refresh-cw",w1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N1=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],U1=pn("search",N1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L1=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],O1=pn("sun",L1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],z1=pn("tag",P1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I1=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z",key:"17jzev"}]],B1=pn("thermometer",I1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F1=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],H1=pn("trash-2",F1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V1=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],G1=pn("triangle-alert",V1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ev=pn("x",k1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X1=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]],j1=pn("wrench",X1);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y1=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Tv=pn("zap",Y1);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hp="175",po={ROTATE:0,DOLLY:1,PAN:2},fo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},q1=0,bv=1,W1=2,Px=1,zx=2,Pa=3,Es=0,mi=1,fa=2,Ss=0,mo=1,Av=2,Rv=3,Cv=4,K1=5,tr=100,Z1=101,Q1=102,J1=103,$1=104,tE=200,eE=201,nE=202,iE=203,Jd=204,$d=205,aE=206,sE=207,rE=208,oE=209,lE=210,cE=211,uE=212,fE=213,hE=214,tp=0,ep=1,np=2,_o=3,ip=4,ap=5,sp=6,rp=7,Ix=0,dE=1,pE=2,Ms=0,mE=1,gE=2,_E=3,Bx=4,vE=5,xE=6,yE=7,Fx=300,vo=301,xo=302,op=303,lp=304,Iu=306,Uu=1e3,ys=1001,cp=1002,Ai=1003,SE=1004,tu=1005,ha=1006,xd=1007,ar=1008,Ba=1009,Hx=1010,Vx=1011,El=1012,Vp=1013,sr=1014,da=1015,Rl=1016,Gp=1017,kp=1018,Tl=1020,Gx=35902,kx=1021,Xx=1022,Zi=1023,jx=1024,Yx=1025,bl=1026,Al=1027,Xp=1028,jp=1029,qx=1030,Yp=1031,qp=1033,Tu=33776,bu=33777,Au=33778,Ru=33779,up=35840,fp=35841,hp=35842,dp=35843,pp=36196,mp=37492,gp=37496,_p=37808,vp=37809,xp=37810,yp=37811,Sp=37812,Mp=37813,Ep=37814,Tp=37815,bp=37816,Ap=37817,Rp=37818,Cp=37819,wp=37820,Dp=37821,Cu=36492,Np=36494,Up=36495,Wx=36283,Lp=36284,Op=36285,Pp=36286,ME=3200,EE=3201,Kx=0,TE=1,xs="",pi="srgb",yo="srgb-linear",Lu="linear",We="srgb",Zr=7680,wv=519,bE=512,AE=513,RE=514,Zx=515,CE=516,wE=517,DE=518,NE=519,Dv=35044,Nv="300 es",za=2e3,Ou=2001;class lr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const c=r[e];if(c!==void 0){const f=c.indexOf(i);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const c=r.slice(0);for(let f=0,h=c.length;f<h;f++)c[f].call(this,e);e.target=null}}}const Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wu=Math.PI/180,zp=180/Math.PI;function Cl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Kn[o&255]+Kn[o>>8&255]+Kn[o>>16&255]+Kn[o>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[i&63|128]+Kn[i>>8&255]+"-"+Kn[i>>16&255]+Kn[i>>24&255]+Kn[r&255]+Kn[r>>8&255]+Kn[r>>16&255]+Kn[r>>24&255]).toLowerCase()}function Re(o,e,i){return Math.max(e,Math.min(i,o))}function UE(o,e){return(o%e+e)%e}function yd(o,e,i){return(1-i)*o+i*e}function pl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function hi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const LE={DEG2RAD:wu};class fe{constructor(e=0,i=0){fe.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6],this.y=c[1]*i+c[4]*r+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),c=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*c+e.x,this.y=f*c+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Se{constructor(e,i,r,c,f,h,d,p,_){Se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,p,_)}set(e,i,r,c,f,h,d,p,_){const v=this.elements;return v[0]=e,v[1]=c,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=r,v[7]=h,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[3],p=r[6],_=r[1],v=r[4],m=r[7],y=r[2],M=r[5],A=r[8],N=c[0],S=c[3],x=c[6],L=c[1],z=c[4],C=c[7],G=c[2],P=c[5],U=c[8];return f[0]=h*N+d*L+p*G,f[3]=h*S+d*z+p*P,f[6]=h*x+d*C+p*U,f[1]=_*N+v*L+m*G,f[4]=_*S+v*z+m*P,f[7]=_*x+v*C+m*U,f[2]=y*N+M*L+A*G,f[5]=y*S+M*z+A*P,f[8]=y*x+M*C+A*U,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8];return i*h*v-i*d*_-r*f*v+r*d*p+c*f*_-c*h*p}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],m=v*h-d*_,y=d*p-v*f,M=_*f-h*p,A=i*m+r*y+c*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/A;return e[0]=m*N,e[1]=(c*_-v*r)*N,e[2]=(d*r-c*h)*N,e[3]=y*N,e[4]=(v*i-c*p)*N,e[5]=(c*f-d*i)*N,e[6]=M*N,e[7]=(r*p-_*i)*N,e[8]=(h*i-r*f)*N,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,c,f,h,d){const p=Math.cos(f),_=Math.sin(f);return this.set(r*p,r*_,-r*(p*h+_*d)+h+e,-c*_,c*p,-c*(-_*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Sd.makeScale(e,i)),this}rotate(e){return this.premultiply(Sd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Sd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<9;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Sd=new Se;function Qx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Pu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function OE(){const o=Pu("canvas");return o.style.display="block",o}const Uv={};function Du(o){o in Uv||(Uv[o]=!0,console.warn(o))}function PE(o,e,i){return new Promise(function(r,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}function zE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function IE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Lv=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ov=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function BE(){const o={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(c,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===We&&(c.r=Ia(c.r),c.g=Ia(c.g),c.b=Ia(c.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===We&&(c.r=go(c.r),c.g=go(c.g),c.b=go(c.b))),c},fromWorkingColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},toWorkingColorSpace:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===xs?Lu:this.spaces[c].transfer},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,h){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[yo]:{primaries:e,whitePoint:r,transfer:Lu,toXYZ:Lv,fromXYZ:Ov,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:e,whitePoint:r,transfer:We,toXYZ:Lv,fromXYZ:Ov,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),o}const Fe=BE();function Ia(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function go(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Qr;class FE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Qr===void 0&&(Qr=Pu("canvas")),Qr.width=e.width,Qr.height=e.height;const c=Qr.getContext("2d");e instanceof ImageData?c.putImageData(e,0,0):c.drawImage(e,0,0,e.width,e.height),r=Qr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Pu("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const c=r.getImageData(0,0,e.width,e.height),f=c.data;for(let h=0;h<f.length;h++)f[h]=Ia(f[h]/255)*255;return r.putImageData(c,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ia(i[r]/255)*255):i[r]=Ia(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let HE=0;class Wp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:HE++}),this.uuid=Cl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let h=0,d=c.length;h<d;h++)c[h].isDataTexture?f.push(Md(c[h].image)):f.push(Md(c[h]))}else f=Md(c);r.url=f}return i||(e.images[this.uuid]=r),r}}function Md(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?FE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let VE=0;class $n extends lr{constructor(e=$n.DEFAULT_IMAGE,i=$n.DEFAULT_MAPPING,r=ys,c=ys,f=ha,h=ar,d=Zi,p=Ba,_=$n.DEFAULT_ANISOTROPY,v=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=Cl(),this.name="",this.source=new Wp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=c,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=p,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uu:e.x=e.x-Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uu:e.y=e.y-Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Fx;$n.DEFAULT_ANISOTROPY=1;class fn{constructor(e=0,i=0,r=0,c=1){fn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,c){return this.x=e,this.y=i,this.z=r,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*c+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*c+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*c+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*c+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,c,f;const p=e.elements,_=p[0],v=p[4],m=p[8],y=p[1],M=p[5],A=p[9],N=p[2],S=p[6],x=p[10];if(Math.abs(v-y)<.01&&Math.abs(m-N)<.01&&Math.abs(A-S)<.01){if(Math.abs(v+y)<.1&&Math.abs(m+N)<.1&&Math.abs(A+S)<.1&&Math.abs(_+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(_+1)/2,C=(M+1)/2,G=(x+1)/2,P=(v+y)/4,U=(m+N)/4,B=(A+S)/4;return z>C&&z>G?z<.01?(r=0,c=.707106781,f=.707106781):(r=Math.sqrt(z),c=P/r,f=U/r):C>G?C<.01?(r=.707106781,c=0,f=.707106781):(c=Math.sqrt(C),r=P/c,f=B/c):G<.01?(r=.707106781,c=.707106781,f=0):(f=Math.sqrt(G),r=U/f,c=B/f),this.set(r,c,f,i),this}let L=Math.sqrt((S-A)*(S-A)+(m-N)*(m-N)+(y-v)*(y-v));return Math.abs(L)<.001&&(L=1),this.x=(S-A)/L,this.y=(m-N)/L,this.z=(y-v)/L,this.w=Math.acos((_+M+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this.w=Re(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this.w=Re(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class GE extends lr{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new fn(0,0,e,i),this.scissorTest=!1,this.viewport=new fn(0,0,e,i);const c={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ha,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const f=new $n(c,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=i,this.textures[c].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const c=Object.assign({},e.textures[i].image);this.textures[i].source=new Wp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rr extends GE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Jx extends $n{constructor(e=null,i=1,r=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kE extends $n{constructor(e=null,i=1,r=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class or{constructor(e=0,i=0,r=0,c=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=c}static slerpFlat(e,i,r,c,f,h,d){let p=r[c+0],_=r[c+1],v=r[c+2],m=r[c+3];const y=f[h+0],M=f[h+1],A=f[h+2],N=f[h+3];if(d===0){e[i+0]=p,e[i+1]=_,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=y,e[i+1]=M,e[i+2]=A,e[i+3]=N;return}if(m!==N||p!==y||_!==M||v!==A){let S=1-d;const x=p*y+_*M+v*A+m*N,L=x>=0?1:-1,z=1-x*x;if(z>Number.EPSILON){const G=Math.sqrt(z),P=Math.atan2(G,x*L);S=Math.sin(S*P)/G,d=Math.sin(d*P)/G}const C=d*L;if(p=p*S+y*C,_=_*S+M*C,v=v*S+A*C,m=m*S+N*C,S===1-d){const G=1/Math.sqrt(p*p+_*_+v*v+m*m);p*=G,_*=G,v*=G,m*=G}}e[i]=p,e[i+1]=_,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,c,f,h){const d=r[c],p=r[c+1],_=r[c+2],v=r[c+3],m=f[h],y=f[h+1],M=f[h+2],A=f[h+3];return e[i]=d*A+v*m+p*M-_*y,e[i+1]=p*A+v*y+_*m-d*M,e[i+2]=_*A+v*M+d*y-p*m,e[i+3]=v*A-d*m-p*y-_*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,c){return this._x=e,this._y=i,this._z=r,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,c=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,_=d(r/2),v=d(c/2),m=d(f/2),y=p(r/2),M=p(c/2),A=p(f/2);switch(h){case"XYZ":this._x=y*v*m+_*M*A,this._y=_*M*m-y*v*A,this._z=_*v*A+y*M*m,this._w=_*v*m-y*M*A;break;case"YXZ":this._x=y*v*m+_*M*A,this._y=_*M*m-y*v*A,this._z=_*v*A-y*M*m,this._w=_*v*m+y*M*A;break;case"ZXY":this._x=y*v*m-_*M*A,this._y=_*M*m+y*v*A,this._z=_*v*A+y*M*m,this._w=_*v*m-y*M*A;break;case"ZYX":this._x=y*v*m-_*M*A,this._y=_*M*m+y*v*A,this._z=_*v*A-y*M*m,this._w=_*v*m+y*M*A;break;case"YZX":this._x=y*v*m+_*M*A,this._y=_*M*m+y*v*A,this._z=_*v*A-y*M*m,this._w=_*v*m-y*M*A;break;case"XZY":this._x=y*v*m-_*M*A,this._y=_*M*m-y*v*A,this._z=_*v*A+y*M*m,this._w=_*v*m+y*M*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,c=Math.sin(r);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],c=i[4],f=i[8],h=i[1],d=i[5],p=i[9],_=i[2],v=i[6],m=i[10],y=r+d+m;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-_)*M,this._z=(h-c)*M}else if(r>d&&r>m){const M=2*Math.sqrt(1+r-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(c+h)/M,this._z=(f+_)/M}else if(d>m){const M=2*Math.sqrt(1+d-r-m);this._w=(f-_)/M,this._x=(c+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-r-d);this._w=(h-c)/M,this._x=(f+_)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const c=Math.min(1,i/r);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,c=e._y,f=e._z,h=e._w,d=i._x,p=i._y,_=i._z,v=i._w;return this._x=r*v+h*d+c*_-f*p,this._y=c*v+h*p+f*d-r*_,this._z=f*v+h*_+r*p-c*d,this._w=h*v-r*d-c*p-f*_,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,c=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+c*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=c,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*r+i*this._x,this._y=M*c+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const _=Math.sqrt(p),v=Math.atan2(_,d),m=Math.sin((1-i)*v)/_,y=Math.sin(i*v)/_;return this._w=h*m+this._w*y,this._x=r*m+this._x*y,this._y=c*m+this._y*y,this._z=f*m+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),c=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(e=0,i=0,r=0){nt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Pv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Pv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*c,this.y=f[1]*i+f[4]*r+f[7]*c,this.z=f[2]*i+f[5]*r+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*c+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*c+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*c+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*c+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,c=this.z,f=e.x,h=e.y,d=e.z,p=e.w,_=2*(h*c-d*r),v=2*(d*i-f*c),m=2*(f*r-h*i);return this.x=i+p*_+h*m-d*v,this.y=r+p*v+d*_-f*m,this.z=c+p*m+f*v-h*_,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*c,this.y=f[1]*i+f[5]*r+f[9]*c,this.z=f[2]*i+f[6]*r+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,c=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=c*p-f*d,this.y=f*h-r*p,this.z=r*d-c*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ed.copy(this).projectOnVector(e),this.sub(Ed)}reflect(e){return this.sub(Ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,c=this.z-e.z;return i*i+r*r+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const c=Math.sin(i)*e;return this.x=c*Math.sin(r),this.y=Math.cos(i)*e,this.z=c*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=c,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ed=new nt,Pv=new or;class cr{constructor(e=new nt(1/0,1/0,1/0),i=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Yi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Yi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Yi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Yi):Yi.fromBufferAttribute(f,h),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),eu.copy(r.boundingBox)),eu.applyMatrix4(e.matrixWorld),this.union(eu)}const c=e.children;for(let f=0,h=c.length;f<h;f++)this.expandByObject(c[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),nu.subVectors(this.max,ml),Jr.subVectors(e.a,ml),$r.subVectors(e.b,ml),to.subVectors(e.c,ml),hs.subVectors($r,Jr),ds.subVectors(to,$r),qs.subVectors(Jr,to);let i=[0,-hs.z,hs.y,0,-ds.z,ds.y,0,-qs.z,qs.y,hs.z,0,-hs.x,ds.z,0,-ds.x,qs.z,0,-qs.x,-hs.y,hs.x,0,-ds.y,ds.x,0,-qs.y,qs.x,0];return!Td(i,Jr,$r,to,nu)||(i=[1,0,0,0,1,0,0,0,1],!Td(i,Jr,$r,to,nu))?!1:(iu.crossVectors(hs,ds),i=[iu.x,iu.y,iu.z],Td(i,Jr,$r,to,nu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Da),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Da=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Yi=new nt,eu=new cr,Jr=new nt,$r=new nt,to=new nt,hs=new nt,ds=new nt,qs=new nt,ml=new nt,nu=new nt,iu=new nt,Ws=new nt;function Td(o,e,i,r,c){for(let f=0,h=o.length-3;f<=h;f+=3){Ws.fromArray(o,f);const d=c.x*Math.abs(Ws.x)+c.y*Math.abs(Ws.y)+c.z*Math.abs(Ws.z),p=e.dot(Ws),_=i.dot(Ws),v=r.dot(Ws);if(Math.max(-Math.max(p,_,v),Math.min(p,_,v))>d)return!1}return!0}const XE=new cr,gl=new nt,bd=new nt;class wl{constructor(e=new nt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):XE.setFromPoints(e).getCenter(r);let c=0;for(let f=0,h=e.length;f<h;f++)c=Math.max(c,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);const i=gl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),c=(r-this.radius)*.5;this.center.addScaledVector(gl,c/r),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(bd)),this.expandByPoint(gl.copy(e.center).sub(bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Na=new nt,Ad=new nt,au=new nt,ps=new nt,Rd=new nt,su=new nt,Cd=new nt;class Kp{constructor(e=new nt,i=new nt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Na)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Na.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Na.copy(this.origin).addScaledVector(this.direction,i),Na.distanceToSquared(e))}distanceSqToSegment(e,i,r,c){Ad.copy(e).add(i).multiplyScalar(.5),au.copy(i).sub(e).normalize(),ps.copy(this.origin).sub(Ad);const f=e.distanceTo(i)*.5,h=-this.direction.dot(au),d=ps.dot(this.direction),p=-ps.dot(au),_=ps.lengthSq(),v=Math.abs(1-h*h);let m,y,M,A;if(v>0)if(m=h*p-d,y=h*d-p,A=f*v,m>=0)if(y>=-A)if(y<=A){const N=1/v;m*=N,y*=N,M=m*(m+h*y+2*d)+y*(h*m+y+2*p)+_}else y=f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*p)+_;else y=-f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*p)+_;else y<=-A?(m=Math.max(0,-(-h*f+d)),y=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+y*(y+2*p)+_):y<=A?(m=0,y=Math.min(Math.max(-f,-p),f),M=y*(y+2*p)+_):(m=Math.max(0,-(h*f+d)),y=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+y*(y+2*p)+_);else y=h>0?-f:f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*p)+_;return r&&r.copy(this.origin).addScaledVector(this.direction,m),c&&c.copy(Ad).addScaledVector(au,y),M}intersectSphere(e,i){Na.subVectors(e.center,this.origin);const r=Na.dot(this.direction),c=Na.dot(Na)-r*r,f=e.radius*e.radius;if(c>f)return null;const h=Math.sqrt(f-c),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,c,f,h,d,p;const _=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,y=this.origin;return _>=0?(r=(e.min.x-y.x)*_,c=(e.max.x-y.x)*_):(r=(e.max.x-y.x)*_,c=(e.min.x-y.x)*_),v>=0?(f=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(f=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),r>h||f>c||((f>r||isNaN(r))&&(r=f),(h<c||isNaN(c))&&(c=h),m>=0?(d=(e.min.z-y.z)*m,p=(e.max.z-y.z)*m):(d=(e.max.z-y.z)*m,p=(e.min.z-y.z)*m),r>p||d>c)||((d>r||r!==r)&&(r=d),(p<c||c!==c)&&(c=p),c<0)?null:this.at(r>=0?r:c,i)}intersectsBox(e){return this.intersectBox(e,Na)!==null}intersectTriangle(e,i,r,c,f){Rd.subVectors(i,e),su.subVectors(r,e),Cd.crossVectors(Rd,su);let h=this.direction.dot(Cd),d;if(h>0){if(c)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ps.subVectors(this.origin,e);const p=d*this.direction.dot(su.crossVectors(ps,su));if(p<0)return null;const _=d*this.direction.dot(Rd.cross(ps));if(_<0||p+_>h)return null;const v=-d*ps.dot(Cd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(e,i,r,c,f,h,d,p,_,v,m,y,M,A,N,S){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,p,_,v,m,y,M,A,N,S)}set(e,i,r,c,f,h,d,p,_,v,m,y,M,A,N,S){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=c,x[1]=f,x[5]=h,x[9]=d,x[13]=p,x[2]=_,x[6]=v,x[10]=m,x[14]=y,x[3]=M,x[7]=A,x[11]=N,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,c=1/eo.setFromMatrixColumn(e,0).length(),f=1/eo.setFromMatrixColumn(e,1).length(),h=1/eo.setFromMatrixColumn(e,2).length();return i[0]=r[0]*c,i[1]=r[1]*c,i[2]=r[2]*c,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,c=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(c),_=Math.sin(c),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const y=h*v,M=h*m,A=d*v,N=d*m;i[0]=p*v,i[4]=-p*m,i[8]=_,i[1]=M+A*_,i[5]=y-N*_,i[9]=-d*p,i[2]=N-y*_,i[6]=A+M*_,i[10]=h*p}else if(e.order==="YXZ"){const y=p*v,M=p*m,A=_*v,N=_*m;i[0]=y+N*d,i[4]=A*d-M,i[8]=h*_,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-A,i[6]=N+y*d,i[10]=h*p}else if(e.order==="ZXY"){const y=p*v,M=p*m,A=_*v,N=_*m;i[0]=y-N*d,i[4]=-h*m,i[8]=A+M*d,i[1]=M+A*d,i[5]=h*v,i[9]=N-y*d,i[2]=-h*_,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const y=h*v,M=h*m,A=d*v,N=d*m;i[0]=p*v,i[4]=A*_-M,i[8]=y*_+N,i[1]=p*m,i[5]=N*_+y,i[9]=M*_-A,i[2]=-_,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const y=h*p,M=h*_,A=d*p,N=d*_;i[0]=p*v,i[4]=N-y*m,i[8]=A*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-_*v,i[6]=M*m+A,i[10]=y-N*m}else if(e.order==="XZY"){const y=h*p,M=h*_,A=d*p,N=d*_;i[0]=p*v,i[4]=-m,i[8]=_*v,i[1]=y*m+N,i[5]=h*v,i[9]=M*m-A,i[2]=A*m-M,i[6]=d*v,i[10]=N*m+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jE,e,YE)}lookAt(e,i,r){const c=this.elements;return Ti.subVectors(e,i),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),ms.crossVectors(r,Ti),ms.lengthSq()===0&&(Math.abs(r.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),ms.crossVectors(r,Ti)),ms.normalize(),ru.crossVectors(Ti,ms),c[0]=ms.x,c[4]=ru.x,c[8]=Ti.x,c[1]=ms.y,c[5]=ru.y,c[9]=Ti.y,c[2]=ms.z,c[6]=ru.z,c[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[4],p=r[8],_=r[12],v=r[1],m=r[5],y=r[9],M=r[13],A=r[2],N=r[6],S=r[10],x=r[14],L=r[3],z=r[7],C=r[11],G=r[15],P=c[0],U=c[4],B=c[8],R=c[12],b=c[1],H=c[5],it=c[9],st=c[13],mt=c[2],gt=c[6],j=c[10],ot=c[14],Z=c[3],Mt=c[7],Tt=c[11],Nt=c[15];return f[0]=h*P+d*b+p*mt+_*Z,f[4]=h*U+d*H+p*gt+_*Mt,f[8]=h*B+d*it+p*j+_*Tt,f[12]=h*R+d*st+p*ot+_*Nt,f[1]=v*P+m*b+y*mt+M*Z,f[5]=v*U+m*H+y*gt+M*Mt,f[9]=v*B+m*it+y*j+M*Tt,f[13]=v*R+m*st+y*ot+M*Nt,f[2]=A*P+N*b+S*mt+x*Z,f[6]=A*U+N*H+S*gt+x*Mt,f[10]=A*B+N*it+S*j+x*Tt,f[14]=A*R+N*st+S*ot+x*Nt,f[3]=L*P+z*b+C*mt+G*Z,f[7]=L*U+z*H+C*gt+G*Mt,f[11]=L*B+z*it+C*j+G*Tt,f[15]=L*R+z*st+C*ot+G*Nt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],c=e[8],f=e[12],h=e[1],d=e[5],p=e[9],_=e[13],v=e[2],m=e[6],y=e[10],M=e[14],A=e[3],N=e[7],S=e[11],x=e[15];return A*(+f*p*m-c*_*m-f*d*y+r*_*y+c*d*M-r*p*M)+N*(+i*p*M-i*_*y+f*h*y-c*h*M+c*_*v-f*p*v)+S*(+i*_*m-i*d*M-f*h*m+r*h*M+f*d*v-r*_*v)+x*(-c*d*v-i*p*m+i*d*y+c*h*m-r*h*y+r*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=i,c[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],m=e[9],y=e[10],M=e[11],A=e[12],N=e[13],S=e[14],x=e[15],L=m*S*_-N*y*_+N*p*M-d*S*M-m*p*x+d*y*x,z=A*y*_-v*S*_-A*p*M+h*S*M+v*p*x-h*y*x,C=v*N*_-A*m*_+A*d*M-h*N*M-v*d*x+h*m*x,G=A*m*p-v*N*p-A*d*y+h*N*y+v*d*S-h*m*S,P=i*L+r*z+c*C+f*G;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/P;return e[0]=L*U,e[1]=(N*y*f-m*S*f-N*c*M+r*S*M+m*c*x-r*y*x)*U,e[2]=(d*S*f-N*p*f+N*c*_-r*S*_-d*c*x+r*p*x)*U,e[3]=(m*p*f-d*y*f-m*c*_+r*y*_+d*c*M-r*p*M)*U,e[4]=z*U,e[5]=(v*S*f-A*y*f+A*c*M-i*S*M-v*c*x+i*y*x)*U,e[6]=(A*p*f-h*S*f-A*c*_+i*S*_+h*c*x-i*p*x)*U,e[7]=(h*y*f-v*p*f+v*c*_-i*y*_-h*c*M+i*p*M)*U,e[8]=C*U,e[9]=(A*m*f-v*N*f-A*r*M+i*N*M+v*r*x-i*m*x)*U,e[10]=(h*N*f-A*d*f+A*r*_-i*N*_-h*r*x+i*d*x)*U,e[11]=(v*d*f-h*m*f-v*r*_+i*m*_+h*r*M-i*d*M)*U,e[12]=G*U,e[13]=(v*N*c-A*m*c+A*r*y-i*N*y-v*r*S+i*m*S)*U,e[14]=(A*d*c-h*N*c-A*r*p+i*N*p+h*r*S-i*d*S)*U,e[15]=(h*m*c-v*d*c+v*r*p-i*m*p-h*r*y+i*d*y)*U,this}scale(e){const i=this.elements,r=e.x,c=e.y,f=e.z;return i[0]*=r,i[4]*=c,i[8]*=f,i[1]*=r,i[5]*=c,i[9]*=f,i[2]*=r,i[6]*=c,i[10]*=f,i[3]*=r,i[7]*=c,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,c))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),c=Math.sin(i),f=1-r,h=e.x,d=e.y,p=e.z,_=f*h,v=f*d;return this.set(_*h+r,_*d-c*p,_*p+c*d,0,_*d+c*p,v*d+r,v*p-c*h,0,_*p-c*d,v*p+c*h,f*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,c,f,h){return this.set(1,r,f,0,e,1,h,0,i,c,1,0,0,0,0,1),this}compose(e,i,r){const c=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,_=f+f,v=h+h,m=d+d,y=f*_,M=f*v,A=f*m,N=h*v,S=h*m,x=d*m,L=p*_,z=p*v,C=p*m,G=r.x,P=r.y,U=r.z;return c[0]=(1-(N+x))*G,c[1]=(M+C)*G,c[2]=(A-z)*G,c[3]=0,c[4]=(M-C)*P,c[5]=(1-(y+x))*P,c[6]=(S+L)*P,c[7]=0,c[8]=(A+z)*U,c[9]=(S-L)*U,c[10]=(1-(y+N))*U,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,i,r){const c=this.elements;let f=eo.set(c[0],c[1],c[2]).length();const h=eo.set(c[4],c[5],c[6]).length(),d=eo.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],qi.copy(this);const _=1/f,v=1/h,m=1/d;return qi.elements[0]*=_,qi.elements[1]*=_,qi.elements[2]*=_,qi.elements[4]*=v,qi.elements[5]*=v,qi.elements[6]*=v,qi.elements[8]*=m,qi.elements[9]*=m,qi.elements[10]*=m,i.setFromRotationMatrix(qi),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,c,f,h,d=za){const p=this.elements,_=2*f/(i-e),v=2*f/(r-c),m=(i+e)/(i-e),y=(r+c)/(r-c);let M,A;if(d===za)M=-(h+f)/(h-f),A=-2*h*f/(h-f);else if(d===Ou)M=-h/(h-f),A=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,c,f,h,d=za){const p=this.elements,_=1/(i-e),v=1/(r-c),m=1/(h-f),y=(i+e)*_,M=(r+c)*v;let A,N;if(d===za)A=(h+f)*m,N=-2*m;else if(d===Ou)A=f*m,N=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*_,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=N,p[14]=-A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<16;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const eo=new nt,qi=new nn,jE=new nt(0,0,0),YE=new nt(1,1,1),ms=new nt,ru=new nt,Ti=new nt,zv=new nn,Iv=new or;class pa{constructor(e=0,i=0,r=0,c=pa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,c=this._order){return this._x=e,this._y=i,this._z=r,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const c=e.elements,f=c[0],h=c[4],d=c[8],p=c[1],_=c[5],v=c[9],m=c[2],y=c[6],M=c[10];switch(i){case"XYZ":this._y=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(y,_),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,_)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Re(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(Re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return zv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Iv.setFromEuler(this),this.setFromQuaternion(Iv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pa.DEFAULT_ORDER="XYZ";class Zp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qE=0;const Bv=new nt,no=new or,Ua=new nn,ou=new nt,_l=new nt,WE=new nt,KE=new or,Fv=new nt(1,0,0),Hv=new nt(0,1,0),Vv=new nt(0,0,1),Gv={type:"added"},ZE={type:"removed"},io={type:"childadded",child:null},wd={type:"childremoved",child:null};class zn extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=Cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();const e=new nt,i=new pa,r=new or,c=new nt(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new nn},normalMatrix:{value:new Se}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return no.setFromAxisAngle(e,i),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,i){return no.setFromAxisAngle(e,i),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(Fv,e)}rotateY(e){return this.rotateOnAxis(Hv,e)}rotateZ(e){return this.rotateOnAxis(Vv,e)}translateOnAxis(e,i){return Bv.copy(e).applyQuaternion(this.quaternion),this.position.add(Bv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Fv,e)}translateY(e){return this.translateOnAxis(Hv,e)}translateZ(e){return this.translateOnAxis(Vv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ua.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ou.copy(e):ou.set(e,i,r);const c=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ua.lookAt(_l,ou,this.up):Ua.lookAt(ou,_l,this.up),this.quaternion.setFromRotationMatrix(Ua),c&&(Ua.extractRotation(c.matrixWorld),no.setFromRotationMatrix(Ua),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gv),io.child=e,this.dispatchEvent(io),io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(ZE),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ua.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ua.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ua),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gv),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,c=this.children.length;r<c;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,e,WE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,KE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.visibility=this._visibility,c.active=this._active,c.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.geometryCount=this._geometryCount,c.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere={center:c.boundingSphere.center.toArray(),radius:c.boundingSphere.radius}),this.boundingBox!==null&&(c.boundingBox={min:c.boundingBox.min.toArray(),max:c.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let _=0,v=p.length;_<v;_++){const m=p[_];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,_=this.material.length;p<_;p++)d.push(f(e.materials,this.material[p]));c.material=d}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let d=0;d<this.children.length;d++)c.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];c.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),_=h(e.textures),v=h(e.images),m=h(e.shapes),y=h(e.skeletons),M=h(e.animations),A=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),_.length>0&&(r.textures=_),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),A.length>0&&(r.nodes=A)}return r.object=c,r;function h(d){const p=[];for(const _ in d){const v=d[_];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const c=e.children[r];this.add(c.clone())}return this}}zn.DEFAULT_UP=new nt(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wi=new nt,La=new nt,Dd=new nt,Oa=new nt,ao=new nt,so=new nt,kv=new nt,Nd=new nt,Ud=new nt,Ld=new nt,Od=new fn,Pd=new fn,zd=new fn;class Ki{constructor(e=new nt,i=new nt,r=new nt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,c){c.subVectors(r,i),Wi.subVectors(e,i),c.cross(Wi);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,i,r,c,f){Wi.subVectors(c,i),La.subVectors(r,i),Dd.subVectors(e,i);const h=Wi.dot(Wi),d=Wi.dot(La),p=Wi.dot(Dd),_=La.dot(La),v=La.dot(Dd),m=h*_-d*d;if(m===0)return f.set(0,0,0),null;const y=1/m,M=(_*p-d*v)*y,A=(h*v-d*p)*y;return f.set(1-M-A,A,M)}static containsPoint(e,i,r,c){return this.getBarycoord(e,i,r,c,Oa)===null?!1:Oa.x>=0&&Oa.y>=0&&Oa.x+Oa.y<=1}static getInterpolation(e,i,r,c,f,h,d,p){return this.getBarycoord(e,i,r,c,Oa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Oa.x),p.addScaledVector(h,Oa.y),p.addScaledVector(d,Oa.z),p)}static getInterpolatedAttribute(e,i,r,c,f,h){return Od.setScalar(0),Pd.setScalar(0),zd.setScalar(0),Od.fromBufferAttribute(e,i),Pd.fromBufferAttribute(e,r),zd.fromBufferAttribute(e,c),h.setScalar(0),h.addScaledVector(Od,f.x),h.addScaledVector(Pd,f.y),h.addScaledVector(zd,f.z),h}static isFrontFacing(e,i,r,c){return Wi.subVectors(r,i),La.subVectors(e,i),Wi.cross(La).dot(c)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,c){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,i,r,c){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),La.subVectors(this.a,this.b),Wi.cross(La).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ki.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ki.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,c,f){return Ki.getInterpolation(e,this.a,this.b,this.c,i,r,c,f)}containsPoint(e){return Ki.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ki.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,c=this.b,f=this.c;let h,d;ao.subVectors(c,r),so.subVectors(f,r),Nd.subVectors(e,r);const p=ao.dot(Nd),_=so.dot(Nd);if(p<=0&&_<=0)return i.copy(r);Ud.subVectors(e,c);const v=ao.dot(Ud),m=so.dot(Ud);if(v>=0&&m<=v)return i.copy(c);const y=p*m-v*_;if(y<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(r).addScaledVector(ao,h);Ld.subVectors(e,f);const M=ao.dot(Ld),A=so.dot(Ld);if(A>=0&&M<=A)return i.copy(f);const N=M*_-p*A;if(N<=0&&_>=0&&A<=0)return d=_/(_-A),i.copy(r).addScaledVector(so,d);const S=v*A-M*m;if(S<=0&&m-v>=0&&M-A>=0)return kv.subVectors(f,c),d=(m-v)/(m-v+(M-A)),i.copy(c).addScaledVector(kv,d);const x=1/(S+N+y);return h=N*x,d=y*x,i.copy(r).addScaledVector(ao,h).addScaledVector(so,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $x={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},lu={h:0,s:0,l:0};function Id(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Oe{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Fe.toWorkingColorSpace(this,i),this}setRGB(e,i,r,c=Fe.workingColorSpace){return this.r=e,this.g=i,this.b=r,Fe.toWorkingColorSpace(this,c),this}setHSL(e,i,r,c=Fe.workingColorSpace){if(e=UE(e,1),i=Re(i,0,1),r=Re(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Id(h,f,e+1/3),this.g=Id(h,f,e),this.b=Id(h,f,e-1/3)}return Fe.toWorkingColorSpace(this,c),this}setStyle(e,i=pi){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=c[1],d=c[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=pi){const r=$x[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pi){return Fe.fromWorkingColorSpace(Zn.copy(this),e),Math.round(Re(Zn.r*255,0,255))*65536+Math.round(Re(Zn.g*255,0,255))*256+Math.round(Re(Zn.b*255,0,255))}getHexString(e=pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Fe.workingColorSpace){Fe.fromWorkingColorSpace(Zn.copy(this),i);const r=Zn.r,c=Zn.g,f=Zn.b,h=Math.max(r,c,f),d=Math.min(r,c,f);let p,_;const v=(d+h)/2;if(d===h)p=0,_=0;else{const m=h-d;switch(_=v<=.5?m/(h+d):m/(2-h-d),h){case r:p=(c-f)/m+(c<f?6:0);break;case c:p=(f-r)/m+2;break;case f:p=(r-c)/m+4;break}p/=6}return e.h=p,e.s=_,e.l=v,e}getRGB(e,i=Fe.workingColorSpace){return Fe.fromWorkingColorSpace(Zn.copy(this),i),e.r=Zn.r,e.g=Zn.g,e.b=Zn.b,e}getStyle(e=pi){Fe.fromWorkingColorSpace(Zn.copy(this),e);const i=Zn.r,r=Zn.g,c=Zn.b;return e!==pi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(c*255)})`}offsetHSL(e,i,r){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+i,gs.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(gs),e.getHSL(lu);const r=yd(gs.h,lu.h,i),c=yd(gs.s,lu.s,i),f=yd(gs.l,lu.l,i);return this.setHSL(r,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,c=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*c,this.g=f[1]*i+f[4]*r+f[7]*c,this.b=f[2]*i+f[5]*r+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zn=new Oe;Oe.NAMES=$x;let QE=0;class Dl extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=Cl(),this.name="",this.type="Material",this.blending=mo,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jd,this.blendDst=$d,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(r):c&&c.isVector3&&r&&r.isVector3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==mo&&(r.blending=this.blending),this.side!==Es&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Jd&&(r.blendSrc=this.blendSrc),this.blendDst!==$d&&(r.blendDst=this.blendDst),this.blendEquation!==tr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Zr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Zr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function c(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=c(e.textures),h=c(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const c=i.length;r=new Array(c);for(let f=0;f!==c;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class er extends Dl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.combine=Ix,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yn=new nt,cu=new fe;let JE=0;class Qi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:JE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=Dv,this.updateRanges=[],this.gpuType=da,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=i.array[r+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)cu.fromBufferAttribute(this,i),cu.applyMatrix3(e),this.setXY(i,cu.x,cu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix3(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix4(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)yn.fromBufferAttribute(this,i),yn.applyNormalMatrix(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)yn.fromBufferAttribute(this,i),yn.transformDirection(e),this.setXYZ(i,yn.x,yn.y,yn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=pl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=hi(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=pl(i,this.array)),i}setX(e,i){return this.normalized&&(i=hi(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=pl(i,this.array)),i}setY(e,i){return this.normalized&&(i=hi(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=pl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=hi(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=pl(i,this.array)),i}setW(e,i){return this.normalized&&(i=hi(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=hi(i,this.array),r=hi(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,c){return e*=this.itemSize,this.normalized&&(i=hi(i,this.array),r=hi(r,this.array),c=hi(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this}setXYZW(e,i,r,c,f){return e*=this.itemSize,this.normalized&&(i=hi(i,this.array),r=hi(r,this.array),c=hi(c,this.array),f=hi(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dv&&(e.usage=this.usage),e}}class ty extends Qi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class ey extends Qi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class bn extends Qi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let $E=0;const zi=new nn,Bd=new zn,ro=new nt,bi=new cr,vl=new cr,Pn=new nt;class Ji extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$E++}),this.uuid=Cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qx(e)?ey:ty)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new Se().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,i,r){return zi.makeTranslation(e,i,r),this.applyMatrix4(zi),this}scale(e,i,r){return zi.makeScale(e,i,r),this.applyMatrix4(zi),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let c=0,f=e.length;c<f;c++){const h=e[c];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new bn(r,3))}else{const r=Math.min(e.length,i.count);for(let c=0;c<r;c++){const f=e[c];i.setXYZ(c,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,c=i.length;r<c;r++){const f=i[r];bi.setFromBufferAttribute(f),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(e){const r=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];vl.setFromBufferAttribute(d),this.morphTargetsRelative?(Pn.addVectors(bi.min,vl.min),bi.expandByPoint(Pn),Pn.addVectors(bi.max,vl.max),bi.expandByPoint(Pn)):(bi.expandByPoint(vl.min),bi.expandByPoint(vl.max))}bi.getCenter(r);let c=0;for(let f=0,h=e.count;f<h;f++)Pn.fromBufferAttribute(e,f),c=Math.max(c,r.distanceToSquared(Pn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let _=0,v=d.count;_<v;_++)Pn.fromBufferAttribute(d,_),p&&(ro.fromBufferAttribute(e,_),Pn.add(ro)),c=Math.max(c,r.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,c=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let B=0;B<r.count;B++)d[B]=new nt,p[B]=new nt;const _=new nt,v=new nt,m=new nt,y=new fe,M=new fe,A=new fe,N=new nt,S=new nt;function x(B,R,b){_.fromBufferAttribute(r,B),v.fromBufferAttribute(r,R),m.fromBufferAttribute(r,b),y.fromBufferAttribute(f,B),M.fromBufferAttribute(f,R),A.fromBufferAttribute(f,b),v.sub(_),m.sub(_),M.sub(y),A.sub(y);const H=1/(M.x*A.y-A.x*M.y);isFinite(H)&&(N.copy(v).multiplyScalar(A.y).addScaledVector(m,-M.y).multiplyScalar(H),S.copy(m).multiplyScalar(M.x).addScaledVector(v,-A.x).multiplyScalar(H),d[B].add(N),d[R].add(N),d[b].add(N),p[B].add(S),p[R].add(S),p[b].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let B=0,R=L.length;B<R;++B){const b=L[B],H=b.start,it=b.count;for(let st=H,mt=H+it;st<mt;st+=3)x(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const z=new nt,C=new nt,G=new nt,P=new nt;function U(B){G.fromBufferAttribute(c,B),P.copy(G);const R=d[B];z.copy(R),z.sub(G.multiplyScalar(G.dot(R))).normalize(),C.crossVectors(P,R);const H=C.dot(p[B])<0?-1:1;h.setXYZW(B,z.x,z.y,z.z,H)}for(let B=0,R=L.length;B<R;++B){const b=L[B],H=b.start,it=b.count;for(let st=H,mt=H+it;st<mt;st+=3)U(e.getX(st+0)),U(e.getX(st+1)),U(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Qi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const c=new nt,f=new nt,h=new nt,d=new nt,p=new nt,_=new nt,v=new nt,m=new nt;if(e)for(let y=0,M=e.count;y<M;y+=3){const A=e.getX(y+0),N=e.getX(y+1),S=e.getX(y+2);c.fromBufferAttribute(i,A),f.fromBufferAttribute(i,N),h.fromBufferAttribute(i,S),v.subVectors(h,f),m.subVectors(c,f),v.cross(m),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,N),_.fromBufferAttribute(r,S),d.add(v),p.add(v),_.add(v),r.setXYZ(A,d.x,d.y,d.z),r.setXYZ(N,p.x,p.y,p.z),r.setXYZ(S,_.x,_.y,_.z)}else for(let y=0,M=i.count;y<M;y+=3)c.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,f),m.subVectors(c,f),v.cross(m),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Pn.fromBufferAttribute(e,i),Pn.normalize(),e.setXYZ(i,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(d,p){const _=d.array,v=d.itemSize,m=d.normalized,y=new _.constructor(p.length*v);let M=0,A=0;for(let N=0,S=p.length;N<S;N++){d.isInterleavedBufferAttribute?M=p[N]*d.data.stride+d.offset:M=p[N]*v;for(let x=0;x<v;x++)y[A++]=_[M++]}return new Qi(y,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ji,r=this.index.array,c=this.attributes;for(const d in c){const p=c[d],_=e(p,r);i.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const p=[],_=f[d];for(let v=0,m=_.length;v<m;v++){const y=_[v],M=e(y,r);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const _=h[d];i.addGroup(_.start,_.count,_.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const _ in p)p[_]!==void 0&&(e[_]=p[_]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const _=r[p];e.data.attributes[p]=_.toJSON(e.data)}const c={};let f=!1;for(const p in this.morphAttributes){const _=this.morphAttributes[p],v=[];for(let m=0,y=_.length;m<y;m++){const M=_[m];v.push(M.toJSON(e.data))}v.length>0&&(c[p]=v,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const c=e.attributes;for(const _ in c){const v=c[_];this.setAttribute(_,v.clone(i))}const f=e.morphAttributes;for(const _ in f){const v=[],m=f[_];for(let y=0,M=m.length;y<M;y++)v.push(m[y].clone(i));this.morphAttributes[_]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let _=0,v=h.length;_<v;_++){const m=h[_];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xv=new nn,Ks=new Kp,uu=new wl,jv=new nt,fu=new nt,hu=new nt,du=new nt,Fd=new nt,pu=new nt,Yv=new nt,mu=new nt;class Ue extends zn{constructor(e=new Ji,i=new er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,c=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(c,e);const d=this.morphTargetInfluences;if(f&&d){pu.set(0,0,0);for(let p=0,_=f.length;p<_;p++){const v=d[p],m=f[p];v!==0&&(Fd.fromBufferAttribute(m,e),h?pu.addScaledVector(Fd,v):pu.addScaledVector(Fd.sub(i),v))}i.add(pu)}return i}raycast(e,i){const r=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),uu.copy(r.boundingSphere),uu.applyMatrix4(f),Ks.copy(e.ray).recast(e.near),!(uu.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(uu,jv)===null||Ks.origin.distanceToSquared(jv)>(e.far-e.near)**2))&&(Xv.copy(f).invert(),Ks.copy(e.ray).applyMatrix4(Xv),!(r.boundingBox!==null&&Ks.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Ks)))}_computeIntersections(e,i,r){let c;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,y=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let A=0,N=y.length;A<N;A++){const S=y[A],x=h[S.materialIndex],L=Math.max(S.start,M.start),z=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let C=L,G=z;C<G;C+=3){const P=d.getX(C),U=d.getX(C+1),B=d.getX(C+2);c=gu(this,x,e,r,_,v,m,P,U,B),c&&(c.faceIndex=Math.floor(C/3),c.face.materialIndex=S.materialIndex,i.push(c))}}else{const A=Math.max(0,M.start),N=Math.min(d.count,M.start+M.count);for(let S=A,x=N;S<x;S+=3){const L=d.getX(S),z=d.getX(S+1),C=d.getX(S+2);c=gu(this,h,e,r,_,v,m,L,z,C),c&&(c.faceIndex=Math.floor(S/3),i.push(c))}}else if(p!==void 0)if(Array.isArray(h))for(let A=0,N=y.length;A<N;A++){const S=y[A],x=h[S.materialIndex],L=Math.max(S.start,M.start),z=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let C=L,G=z;C<G;C+=3){const P=C,U=C+1,B=C+2;c=gu(this,x,e,r,_,v,m,P,U,B),c&&(c.faceIndex=Math.floor(C/3),c.face.materialIndex=S.materialIndex,i.push(c))}}else{const A=Math.max(0,M.start),N=Math.min(p.count,M.start+M.count);for(let S=A,x=N;S<x;S+=3){const L=S,z=S+1,C=S+2;c=gu(this,h,e,r,_,v,m,L,z,C),c&&(c.faceIndex=Math.floor(S/3),i.push(c))}}}}function tT(o,e,i,r,c,f,h,d){let p;if(e.side===mi?p=r.intersectTriangle(h,f,c,!0,d):p=r.intersectTriangle(c,f,h,e.side===Es,d),p===null)return null;mu.copy(d),mu.applyMatrix4(o.matrixWorld);const _=i.ray.origin.distanceTo(mu);return _<i.near||_>i.far?null:{distance:_,point:mu.clone(),object:o}}function gu(o,e,i,r,c,f,h,d,p,_){o.getVertexPosition(d,fu),o.getVertexPosition(p,hu),o.getVertexPosition(_,du);const v=tT(o,e,i,r,fu,hu,du,Yv);if(v){const m=new nt;Ki.getBarycoord(Yv,fu,hu,du,m),c&&(v.uv=Ki.getInterpolatedAttribute(c,d,p,_,m,new fe)),f&&(v.uv1=Ki.getInterpolatedAttribute(f,d,p,_,m,new fe)),h&&(v.normal=Ki.getInterpolatedAttribute(h,d,p,_,m,new nt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:p,c:_,normal:new nt,materialIndex:0};Ki.getNormal(fu,hu,du,y.normal),v.face=y,v.barycoord=m}return v}class ln extends Ji{constructor(e=1,i=1,r=1,c=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:c,heightSegments:f,depthSegments:h};const d=this;c=Math.floor(c),f=Math.floor(f),h=Math.floor(h);const p=[],_=[],v=[],m=[];let y=0,M=0;A("z","y","x",-1,-1,r,i,e,h,f,0),A("z","y","x",1,-1,r,i,-e,h,f,1),A("x","z","y",1,1,e,r,i,c,h,2),A("x","z","y",1,-1,e,r,-i,c,h,3),A("x","y","z",1,-1,e,i,r,c,f,4),A("x","y","z",-1,-1,e,i,-r,c,f,5),this.setIndex(p),this.setAttribute("position",new bn(_,3)),this.setAttribute("normal",new bn(v,3)),this.setAttribute("uv",new bn(m,2));function A(N,S,x,L,z,C,G,P,U,B,R){const b=C/U,H=G/B,it=C/2,st=G/2,mt=P/2,gt=U+1,j=B+1;let ot=0,Z=0;const Mt=new nt;for(let Tt=0;Tt<j;Tt++){const Nt=Tt*H-st;for(let ee=0;ee<gt;ee++){const ye=ee*b-it;Mt[N]=ye*L,Mt[S]=Nt*z,Mt[x]=mt,_.push(Mt.x,Mt.y,Mt.z),Mt[N]=0,Mt[S]=0,Mt[x]=P>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),m.push(ee/U),m.push(1-Tt/B),ot+=1}}for(let Tt=0;Tt<B;Tt++)for(let Nt=0;Nt<U;Nt++){const ee=y+Nt+gt*Tt,ye=y+Nt+gt*(Tt+1),D=y+(Nt+1)+gt*(Tt+1),W=y+(Nt+1)+gt*Tt;p.push(ee,ye,W),p.push(ye,D,W),Z+=6}d.addGroup(M,Z,R),M+=Z,y+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function So(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const c=o[i][r];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=c.clone():Array.isArray(c)?e[i][r]=c.slice():e[i][r]=c}}return e}function si(o){const e={};for(let i=0;i<o.length;i++){const r=So(o[i]);for(const c in r)e[c]=r[c]}return e}function eT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function ny(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Fe.workingColorSpace}const nT={clone:So,merge:si};var iT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ts extends Dl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iT,this.fragmentShader=aT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=eT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const c in this.uniforms){const h=this.uniforms[c].value;h&&h.isTexture?i.uniforms[c]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[c]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[c]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[c]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[c]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[c]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[c]={type:"m4",value:h.toArray()}:i.uniforms[c]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const c in this.extensions)this.extensions[c]===!0&&(r[c]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class iy extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=za}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _s=new nt,qv=new fe,Wv=new fe;class Bi extends iy{constructor(e=50,i=1,r=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=c,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=zp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zp*2*Math.atan(Math.tan(wu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,i){return this.getViewBounds(e,qv,Wv),i.subVectors(Wv,qv)}setViewOffset(e,i,r,c,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(wu*.5*this.fov)/this.zoom,r=2*i,c=this.aspect*r,f=-.5*c;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,_=h.fullHeight;f+=h.offsetX*c/p,i-=h.offsetY*r/_,c*=h.width/p,r*=h.height/_}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const oo=-90,lo=1;class sT extends zn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Bi(oo,lo,e,i);c.layers=this.layers,this.add(c);const f=new Bi(oo,lo,e,i);f.layers=this.layers,this.add(f);const h=new Bi(oo,lo,e,i);h.layers=this.layers,this.add(h);const d=new Bi(oo,lo,e,i);d.layers=this.layers,this.add(d);const p=new Bi(oo,lo,e,i);p.layers=this.layers,this.add(p);const _=new Bi(oo,lo,e,i);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,c,f,h,d,p]=i;for(const _ of i)this.remove(_);if(e===za)r.up.set(0,1,0),r.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ou)r.up.set(0,-1,0),r.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const _ of i)this.add(_),_.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,_,v]=this.children,m=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const N=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,c),e.render(i,f),e.setRenderTarget(r,1,c),e.render(i,h),e.setRenderTarget(r,2,c),e.render(i,d),e.setRenderTarget(r,3,c),e.render(i,p),e.setRenderTarget(r,4,c),e.render(i,_),r.texture.generateMipmaps=N,e.setRenderTarget(r,5,c),e.render(i,v),e.setRenderTarget(m,y,M),e.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class ay extends $n{constructor(e=[],i=vo,r,c,f,h,d,p,_,v){super(e,i,r,c,f,h,d,p,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rT extends rr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},c=[r,r,r,r,r,r];this.texture=new ay(c,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ha}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new ln(5,5,5),f=new Ts({name:"CubemapFromEquirect",uniforms:So(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:mi,blending:Ss});f.uniforms.tEquirect.value=i;const h=new Ue(c,f),d=i.minFilter;return i.minFilter===ar&&(i.minFilter=ha),new sT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,c=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,c);e.setRenderTarget(f)}}class Jn extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oT={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let c=null,f=null,h=null;const d=this._targetRay,p=this._grip,_=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(_&&e.hand){h=!0;for(const N of e.hand.values()){const S=i.getJointPose(N,r),x=this._getHandJoint(_,N);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const v=_.joints["index-finger-tip"],m=_.joints["thumb-tip"],y=v.position.distanceTo(m.position),M=.02,A=.005;_.inputState.pinching&&y>M+A?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!_.inputState.pinching&&y<=M-A&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(c=i.getPose(e.targetRaySpace,r),c===null&&f!==null&&(c=f),c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity)):d.hasLinearVelocity=!1,c.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(oT)))}return d!==null&&(d.visible=c!==null),p!==null&&(p.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Jn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class zu{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=i}clone(){return new zu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class lT extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pa,this.environmentIntensity=1,this.environmentRotation=new pa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class cT extends $n{constructor(e=null,i=1,r=1,c,f,h,d,p,_=Ai,v=Ai,m,y){super(null,h,d,p,_,v,c,f,m,y),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kv extends Qi{constructor(e,i,r,c=1){super(e,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=c}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const co=new nn,Zv=new nn,_u=[],Qv=new cr,uT=new nn,xl=new Ue,yl=new wl;class Jv extends Ue{constructor(e,i,r){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new Kv(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let c=0;c<r;c++)this.setMatrixAt(c,uT)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new cr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,co),Qv.copy(e.boundingBox).applyMatrix4(co),this.boundingBox.union(Qv)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new wl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,co),yl.copy(e.boundingSphere).applyMatrix4(co),this.boundingSphere.union(yl)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const r=i.morphTargetInfluences,c=this.morphTexture.source.data.data,f=r.length+1,h=e*f+1;for(let d=0;d<r.length;d++)r[d]=c[h+d]}raycast(e,i){const r=this.matrixWorld,c=this.count;if(xl.geometry=this.geometry,xl.material=this.material,xl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yl.copy(this.boundingSphere),yl.applyMatrix4(r),e.ray.intersectsSphere(yl)!==!1))for(let f=0;f<c;f++){this.getMatrixAt(f,co),Zv.multiplyMatrices(r,co),xl.matrixWorld=Zv,xl.raycast(e,_u);for(let h=0,d=_u.length;h<d;h++){const p=_u[h];p.instanceId=f,p.object=this,i.push(p)}_u.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new Kv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const r=i.morphTargetInfluences,c=r.length+1;this.morphTexture===null&&(this.morphTexture=new cT(new Float32Array(c*this.count),c,this.count,Xp,da));const f=this.morphTexture.source.data.data;let h=0;for(let _=0;_<r.length;_++)h+=r[_];const d=this.geometry.morphTargetsRelative?1:1-h,p=c*e;f[p]=d,f.set(r,p+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vd=new nt,fT=new nt,hT=new Se;class vs{constructor(e=new nt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,c){return this.normal.set(e,i,r),this.constant=c,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const c=Vd.subVectors(r,i).cross(fT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Vd),c=this.normal.dot(r);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||hT.getNormalMatrix(e),c=this.coplanarPoint(Vd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zs=new wl,vu=new nt;class Qp{constructor(e=new vs,i=new vs,r=new vs,c=new vs,f=new vs,h=new vs){this.planes=[e,i,r,c,f,h]}set(e,i,r,c,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(c),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=za){const r=this.planes,c=e.elements,f=c[0],h=c[1],d=c[2],p=c[3],_=c[4],v=c[5],m=c[6],y=c[7],M=c[8],A=c[9],N=c[10],S=c[11],x=c[12],L=c[13],z=c[14],C=c[15];if(r[0].setComponents(p-f,y-_,S-M,C-x).normalize(),r[1].setComponents(p+f,y+_,S+M,C+x).normalize(),r[2].setComponents(p+h,y+v,S+A,C+L).normalize(),r[3].setComponents(p-h,y-v,S-A,C-L).normalize(),r[4].setComponents(p-d,y-m,S-N,C-z).normalize(),i===za)r[5].setComponents(p+d,y+m,S+N,C+z).normalize();else if(i===Ou)r[5].setComponents(d,m,N,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){return Zs.center.set(0,0,0),Zs.radius=.7071067811865476,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){const i=this.planes,r=e.center,c=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<c)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const c=i[r];if(vu.x=c.normal.x>0?e.max.x:e.min.x,vu.y=c.normal.y>0?e.max.y:e.min.y,vu.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(vu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sy extends $n{constructor(e,i,r,c,f,h,d,p,_){super(e,i,r,c,f,h,d,p,_),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ry extends $n{constructor(e,i,r=sr,c,f,h,d=Ai,p=Ai,_,v=bl){if(v!==bl&&v!==Al)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,c,f,h,d,p,v,r,_),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Ml extends Ji{constructor(e=1,i=1,r=1,c=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:c,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const _=this;c=Math.floor(c),f=Math.floor(f);const v=[],m=[],y=[],M=[];let A=0;const N=[],S=r/2;let x=0;L(),h===!1&&(e>0&&z(!0),i>0&&z(!1)),this.setIndex(v),this.setAttribute("position",new bn(m,3)),this.setAttribute("normal",new bn(y,3)),this.setAttribute("uv",new bn(M,2));function L(){const C=new nt,G=new nt;let P=0;const U=(i-e)/r;for(let B=0;B<=f;B++){const R=[],b=B/f,H=b*(i-e)+e;for(let it=0;it<=c;it++){const st=it/c,mt=st*p+d,gt=Math.sin(mt),j=Math.cos(mt);G.x=H*gt,G.y=-b*r+S,G.z=H*j,m.push(G.x,G.y,G.z),C.set(gt,U,j).normalize(),y.push(C.x,C.y,C.z),M.push(st,1-b),R.push(A++)}N.push(R)}for(let B=0;B<c;B++)for(let R=0;R<f;R++){const b=N[R][B],H=N[R+1][B],it=N[R+1][B+1],st=N[R][B+1];(e>0||R!==0)&&(v.push(b,H,st),P+=3),(i>0||R!==f-1)&&(v.push(H,it,st),P+=3)}_.addGroup(x,P,0),x+=P}function z(C){const G=A,P=new fe,U=new nt;let B=0;const R=C===!0?e:i,b=C===!0?1:-1;for(let it=1;it<=c;it++)m.push(0,S*b,0),y.push(0,b,0),M.push(.5,.5),A++;const H=A;for(let it=0;it<=c;it++){const mt=it/c*p+d,gt=Math.cos(mt),j=Math.sin(mt);U.x=R*j,U.y=S*b,U.z=R*gt,m.push(U.x,U.y,U.z),y.push(0,b,0),P.x=gt*.5+.5,P.y=j*.5*b+.5,M.push(P.x,P.y),A++}for(let it=0;it<c;it++){const st=G+it,mt=H+it;C===!0?v.push(mt,mt+1,st):v.push(mt+1,mt,st),B+=3}_.addGroup(x,B,C===!0?1:2),x+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ml(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bu extends Ji{constructor(e=[],i=[],r=1,c=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:c};const f=[],h=[];d(c),_(r),v(),this.setAttribute("position",new bn(f,3)),this.setAttribute("normal",new bn(f.slice(),3)),this.setAttribute("uv",new bn(h,2)),c===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const z=new nt,C=new nt,G=new nt;for(let P=0;P<i.length;P+=3)M(i[P+0],z),M(i[P+1],C),M(i[P+2],G),p(z,C,G,L)}function p(L,z,C,G){const P=G+1,U=[];for(let B=0;B<=P;B++){U[B]=[];const R=L.clone().lerp(C,B/P),b=z.clone().lerp(C,B/P),H=P-B;for(let it=0;it<=H;it++)it===0&&B===P?U[B][it]=R:U[B][it]=R.clone().lerp(b,it/H)}for(let B=0;B<P;B++)for(let R=0;R<2*(P-B)-1;R++){const b=Math.floor(R/2);R%2===0?(y(U[B][b+1]),y(U[B+1][b]),y(U[B][b])):(y(U[B][b+1]),y(U[B+1][b+1]),y(U[B+1][b]))}}function _(L){const z=new nt;for(let C=0;C<f.length;C+=3)z.x=f[C+0],z.y=f[C+1],z.z=f[C+2],z.normalize().multiplyScalar(L),f[C+0]=z.x,f[C+1]=z.y,f[C+2]=z.z}function v(){const L=new nt;for(let z=0;z<f.length;z+=3){L.x=f[z+0],L.y=f[z+1],L.z=f[z+2];const C=S(L)/2/Math.PI+.5,G=x(L)/Math.PI+.5;h.push(C,1-G)}A(),m()}function m(){for(let L=0;L<h.length;L+=6){const z=h[L+0],C=h[L+2],G=h[L+4],P=Math.max(z,C,G),U=Math.min(z,C,G);P>.9&&U<.1&&(z<.2&&(h[L+0]+=1),C<.2&&(h[L+2]+=1),G<.2&&(h[L+4]+=1))}}function y(L){f.push(L.x,L.y,L.z)}function M(L,z){const C=L*3;z.x=e[C+0],z.y=e[C+1],z.z=e[C+2]}function A(){const L=new nt,z=new nt,C=new nt,G=new nt,P=new fe,U=new fe,B=new fe;for(let R=0,b=0;R<f.length;R+=9,b+=6){L.set(f[R+0],f[R+1],f[R+2]),z.set(f[R+3],f[R+4],f[R+5]),C.set(f[R+6],f[R+7],f[R+8]),P.set(h[b+0],h[b+1]),U.set(h[b+2],h[b+3]),B.set(h[b+4],h[b+5]),G.copy(L).add(z).add(C).divideScalar(3);const H=S(G);N(P,b+0,L,H),N(U,b+2,z,H),N(B,b+4,C,H)}}function N(L,z,C,G){G<0&&L.x===1&&(h[z]=L.x-1),C.x===0&&C.z===0&&(h[z]=G/2/Math.PI+.5)}function S(L){return Math.atan2(L.z,-L.x)}function x(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bu(e.vertices,e.indices,e.radius,e.details)}}class Jp extends Bu{constructor(e=1,i=0){const r=(1+Math.sqrt(5))/2,c=1/r,f=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-c,-r,0,-c,r,0,c,-r,0,c,r,-c,-r,0,-c,r,0,c,-r,0,c,r,0,-r,0,-c,r,0,-c,-r,0,c,r,0,c],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(f,h,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Jp(e.radius,e.detail)}}class $p extends Bu{constructor(e=1,i=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],c=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,c,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new $p(e.radius,e.detail)}}class Nl extends Ji{constructor(e=1,i=1,r=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:c};const f=e/2,h=i/2,d=Math.floor(r),p=Math.floor(c),_=d+1,v=p+1,m=e/d,y=i/p,M=[],A=[],N=[],S=[];for(let x=0;x<v;x++){const L=x*y-h;for(let z=0;z<_;z++){const C=z*m-f;A.push(C,-L,0),N.push(0,0,1),S.push(z/d),S.push(1-x/p)}}for(let x=0;x<p;x++)for(let L=0;L<d;L++){const z=L+_*x,C=L+_*(x+1),G=L+1+_*(x+1),P=L+1+_*x;M.push(z,C,P),M.push(C,G,P)}this.setIndex(M),this.setAttribute("position",new bn(A,3)),this.setAttribute("normal",new bn(N,3)),this.setAttribute("uv",new bn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.width,e.height,e.widthSegments,e.heightSegments)}}class tm extends Ji{constructor(e=.5,i=1,r=32,c=1,f=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:r,phiSegments:c,thetaStart:f,thetaLength:h},r=Math.max(3,r),c=Math.max(1,c);const d=[],p=[],_=[],v=[];let m=e;const y=(i-e)/c,M=new nt,A=new fe;for(let N=0;N<=c;N++){for(let S=0;S<=r;S++){const x=f+S/r*h;M.x=m*Math.cos(x),M.y=m*Math.sin(x),p.push(M.x,M.y,M.z),_.push(0,0,1),A.x=(M.x/i+1)/2,A.y=(M.y/i+1)/2,v.push(A.x,A.y)}m+=y}for(let N=0;N<c;N++){const S=N*(r+1);for(let x=0;x<r;x++){const L=x+S,z=L,C=L+r+1,G=L+r+2,P=L+1;d.push(z,C,P),d.push(C,G,P)}}this.setIndex(d),this.setAttribute("position",new bn(p,3)),this.setAttribute("normal",new bn(_,3)),this.setAttribute("uv",new bn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class em extends Ji{constructor(e=1,i=32,r=16,c=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:c,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(h+d,Math.PI);let _=0;const v=[],m=new nt,y=new nt,M=[],A=[],N=[],S=[];for(let x=0;x<=r;x++){const L=[],z=x/r;let C=0;x===0&&h===0?C=.5/i:x===r&&p===Math.PI&&(C=-.5/i);for(let G=0;G<=i;G++){const P=G/i;m.x=-e*Math.cos(c+P*f)*Math.sin(h+z*d),m.y=e*Math.cos(h+z*d),m.z=e*Math.sin(c+P*f)*Math.sin(h+z*d),A.push(m.x,m.y,m.z),y.copy(m).normalize(),N.push(y.x,y.y,y.z),S.push(P+C,1-z),L.push(_++)}v.push(L)}for(let x=0;x<r;x++)for(let L=0;L<i;L++){const z=v[x][L+1],C=v[x][L],G=v[x+1][L],P=v[x+1][L+1];(x!==0||h>0)&&M.push(z,C,P),(x!==r-1||p<Math.PI)&&M.push(C,G,P)}this.setIndex(M),this.setAttribute("position",new bn(A,3)),this.setAttribute("normal",new bn(N,3)),this.setAttribute("uv",new bn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new em(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qn extends Dl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kx,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dT extends Dl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ME,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pT extends Dl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class oy extends zn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class mT extends oy{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Gd=new nn,$v=new nt,tx=new nt;class gT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qp,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;$v.setFromMatrixPosition(e.matrixWorld),i.position.copy($v),tx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(tx),i.updateMatrixWorld(),Gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ly extends iy{constructor(e=-1,i=1,r=1,c=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=c,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,c,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=c+i,p=c-i;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class _T extends gT{constructor(){super(new ly(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ex extends oy{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new _T}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class vT extends Bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class xT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nx(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=nx();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function nx(){return performance.now()}const ix=new nn;class yT{constructor(e,i,r=0,c=1/0){this.ray=new Kp(e,i),this.near=r,this.far=c,this.camera=null,this.layers=new Zp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return ix.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ix),this}intersectObject(e,i=!0,r=[]){return Ip(e,this,r,i),r.sort(ax),r}intersectObjects(e,i=!0,r=[]){for(let c=0,f=e.length;c<f;c++)Ip(e[c],this,r,i);return r.sort(ax),r}}function ax(o,e){return o.distance-e.distance}function Ip(o,e,i,r){let c=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(c=!1),c===!0&&r===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)Ip(f[h],e,i,!0)}}class sx{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Re(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ST extends lr{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function rx(o,e,i,r){const c=MT(r);switch(i){case kx:return o*e;case jx:return o*e;case Yx:return o*e*2;case Xp:return o*e/c.components*c.byteLength;case jp:return o*e/c.components*c.byteLength;case qx:return o*e*2/c.components*c.byteLength;case Yp:return o*e*2/c.components*c.byteLength;case Xx:return o*e*3/c.components*c.byteLength;case Zi:return o*e*4/c.components*c.byteLength;case qp:return o*e*4/c.components*c.byteLength;case Tu:case bu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Au:case Ru:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:case dp:return Math.max(o,16)*Math.max(e,8)/4;case up:case hp:return Math.max(o,8)*Math.max(e,8)/2;case pp:case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Tp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Cu:case Np:case Up:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Wx:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function MT(o){switch(o){case Ba:case Hx:return{byteLength:1,components:1};case El:case Vx:case Rl:return{byteLength:2,components:1};case Gp:case kp:return{byteLength:2,components:4};case sr:case Vp:case da:return{byteLength:4,components:1};case Gx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cy(){let o=null,e=!1,i=null,r=null;function c(f,h){i(f,h),r=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function ET(o){const e=new WeakMap;function i(d,p){const _=d.array,v=d.usage,m=_.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,_,v),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:y,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,p,_){const v=p.array,m=p.updateRanges;if(o.bindBuffer(_,d),m.length===0)o.bufferSubData(_,0,v);else{m.sort((M,A)=>M.start-A.start);let y=0;for(let M=1;M<m.length;M++){const A=m[y],N=m[M];N.start<=A.start+A.count+1?A.count=Math.max(A.count,N.start+N.count-A.start):(++y,m[y]=N)}m.length=y+1;for(let M=0,A=m.length;M<A;M++){const N=m[M];o.bufferSubData(_,N.start*v.BYTES_PER_ELEMENT,v,N.start,N.count)}p.clearUpdateRanges()}p.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=e.get(d);if(_===void 0)e.set(d,i(d,p));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(_.buffer,d,p),_.version=d.version}}return{get:c,remove:f,update:h}}var TT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bT=`#ifdef USE_ALPHAHASH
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
#endif`,AT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,RT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,CT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,DT=`#ifdef USE_AOMAP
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
#endif`,NT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,UT=`#ifdef USE_BATCHING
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
#endif`,LT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,OT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,PT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,IT=`#ifdef USE_IRIDESCENCE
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
#endif`,BT=`#ifdef USE_BUMPMAP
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
#endif`,FT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,HT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,VT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,GT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,XT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,YT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qT=`#define PI 3.141592653589793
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
} // validated`,WT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,KT=`vec3 transformedNormal = objectNormal;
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
#endif`,ZT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$T=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",eb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ab=`#ifdef USE_ENVMAP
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
#endif`,sb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rb=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ub=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fb=`#ifdef USE_GRADIENTMAP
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
}`,hb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,db=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mb=`uniform bool receiveShadow;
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
#endif`,gb=`#ifdef USE_ENVMAP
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
#endif`,_b=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sb=`PhysicalMaterial material;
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
#endif`,Mb=`struct PhysicalMaterial {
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
}`,Eb=`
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
#endif`,Tb=`#if defined( RE_IndirectDiffuse )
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
#endif`,bb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ab=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Db=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ub=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lb=`#if defined( USE_POINTS_UV )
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
#endif`,Ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ib=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fb=`#ifdef USE_MORPHTARGETS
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
#endif`,Hb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yb=`#ifdef USE_NORMALMAP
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
#endif`,qb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$b=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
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
#endif`,rA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lA=`float getShadowMask() {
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
}`,cA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uA=`#ifdef USE_SKINNING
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
#endif`,fA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hA=`#ifdef USE_SKINNING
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
#endif`,dA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_A=`#ifdef USE_TRANSMISSION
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
#endif`,vA=`#ifdef USE_TRANSMISSION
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
#endif`,xA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const EA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TA=`uniform sampler2D t2D;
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
}`,bA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wA=`#include <common>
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
}`,DA=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,NA=`#define DISTANCE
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
}`,UA=`#define DISTANCE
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
}`,LA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PA=`uniform float scale;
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
}`,zA=`uniform vec3 diffuse;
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
}`,IA=`#include <common>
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
}`,BA=`uniform vec3 diffuse;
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
}`,FA=`#define LAMBERT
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
}`,HA=`#define LAMBERT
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
}`,VA=`#define MATCAP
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
}`,GA=`#define MATCAP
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
}`,kA=`#define NORMAL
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
}`,XA=`#define NORMAL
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
}`,jA=`#define PHONG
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
}`,YA=`#define PHONG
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
}`,qA=`#define STANDARD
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
}`,WA=`#define STANDARD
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
}`,KA=`#define TOON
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
}`,ZA=`#define TOON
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
}`,QA=`uniform float size;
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
}`,JA=`uniform vec3 diffuse;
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
}`,$A=`#include <common>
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
}`,t2=`uniform vec3 color;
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
}`,e2=`uniform float rotation;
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
}`,n2=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:TT,alphahash_pars_fragment:bT,alphamap_fragment:AT,alphamap_pars_fragment:RT,alphatest_fragment:CT,alphatest_pars_fragment:wT,aomap_fragment:DT,aomap_pars_fragment:NT,batching_pars_vertex:UT,batching_vertex:LT,begin_vertex:OT,beginnormal_vertex:PT,bsdfs:zT,iridescence_fragment:IT,bumpmap_pars_fragment:BT,clipping_planes_fragment:FT,clipping_planes_pars_fragment:HT,clipping_planes_pars_vertex:VT,clipping_planes_vertex:GT,color_fragment:kT,color_pars_fragment:XT,color_pars_vertex:jT,color_vertex:YT,common:qT,cube_uv_reflection_fragment:WT,defaultnormal_vertex:KT,displacementmap_pars_vertex:ZT,displacementmap_vertex:QT,emissivemap_fragment:JT,emissivemap_pars_fragment:$T,colorspace_fragment:tb,colorspace_pars_fragment:eb,envmap_fragment:nb,envmap_common_pars_fragment:ib,envmap_pars_fragment:ab,envmap_pars_vertex:sb,envmap_physical_pars_fragment:gb,envmap_vertex:rb,fog_vertex:ob,fog_pars_vertex:lb,fog_fragment:cb,fog_pars_fragment:ub,gradientmap_pars_fragment:fb,lightmap_pars_fragment:hb,lights_lambert_fragment:db,lights_lambert_pars_fragment:pb,lights_pars_begin:mb,lights_toon_fragment:_b,lights_toon_pars_fragment:vb,lights_phong_fragment:xb,lights_phong_pars_fragment:yb,lights_physical_fragment:Sb,lights_physical_pars_fragment:Mb,lights_fragment_begin:Eb,lights_fragment_maps:Tb,lights_fragment_end:bb,logdepthbuf_fragment:Ab,logdepthbuf_pars_fragment:Rb,logdepthbuf_pars_vertex:Cb,logdepthbuf_vertex:wb,map_fragment:Db,map_pars_fragment:Nb,map_particle_fragment:Ub,map_particle_pars_fragment:Lb,metalnessmap_fragment:Ob,metalnessmap_pars_fragment:Pb,morphinstance_vertex:zb,morphcolor_vertex:Ib,morphnormal_vertex:Bb,morphtarget_pars_vertex:Fb,morphtarget_vertex:Hb,normal_fragment_begin:Vb,normal_fragment_maps:Gb,normal_pars_fragment:kb,normal_pars_vertex:Xb,normal_vertex:jb,normalmap_pars_fragment:Yb,clearcoat_normal_fragment_begin:qb,clearcoat_normal_fragment_maps:Wb,clearcoat_pars_fragment:Kb,iridescence_pars_fragment:Zb,opaque_fragment:Qb,packing:Jb,premultiplied_alpha_fragment:$b,project_vertex:tA,dithering_fragment:eA,dithering_pars_fragment:nA,roughnessmap_fragment:iA,roughnessmap_pars_fragment:aA,shadowmap_pars_fragment:sA,shadowmap_pars_vertex:rA,shadowmap_vertex:oA,shadowmask_pars_fragment:lA,skinbase_vertex:cA,skinning_pars_vertex:uA,skinning_vertex:fA,skinnormal_vertex:hA,specularmap_fragment:dA,specularmap_pars_fragment:pA,tonemapping_fragment:mA,tonemapping_pars_fragment:gA,transmission_fragment:_A,transmission_pars_fragment:vA,uv_pars_fragment:xA,uv_pars_vertex:yA,uv_vertex:SA,worldpos_vertex:MA,background_vert:EA,background_frag:TA,backgroundCube_vert:bA,backgroundCube_frag:AA,cube_vert:RA,cube_frag:CA,depth_vert:wA,depth_frag:DA,distanceRGBA_vert:NA,distanceRGBA_frag:UA,equirect_vert:LA,equirect_frag:OA,linedashed_vert:PA,linedashed_frag:zA,meshbasic_vert:IA,meshbasic_frag:BA,meshlambert_vert:FA,meshlambert_frag:HA,meshmatcap_vert:VA,meshmatcap_frag:GA,meshnormal_vert:kA,meshnormal_frag:XA,meshphong_vert:jA,meshphong_frag:YA,meshphysical_vert:qA,meshphysical_frag:WA,meshtoon_vert:KA,meshtoon_frag:ZA,points_vert:QA,points_frag:JA,shadow_vert:$A,shadow_frag:t2,sprite_vert:e2,sprite_frag:n2},Xt={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},ua={basic:{uniforms:si([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:si([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:si([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:si([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:si([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:si([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:si([Xt.points,Xt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:si([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:si([Xt.common,Xt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:si([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:si([Xt.sprite,Xt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:si([Xt.common,Xt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:si([Xt.lights,Xt.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};ua.physical={uniforms:si([ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const xu={r:0,b:0,g:0},Qs=new pa,i2=new nn;function a2(o,e,i,r,c,f,h){const d=new Oe(0);let p=f===!0?0:1,_,v,m=null,y=0,M=null;function A(z){let C=z.isScene===!0?z.background:null;return C&&C.isTexture&&(C=(z.backgroundBlurriness>0?i:e).get(C)),C}function N(z){let C=!1;const G=A(z);G===null?x(d,p):G&&G.isColor&&(x(G,1),C=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?r.buffers.color.setClear(0,0,0,1,h):P==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(z,C){const G=A(C);G&&(G.isCubeTexture||G.mapping===Iu)?(v===void 0&&(v=new Ue(new ln(1,1,1),new Ts({name:"BackgroundCubeMaterial",uniforms:So(ua.backgroundCube.uniforms),vertexShader:ua.backgroundCube.vertexShader,fragmentShader:ua.backgroundCube.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(P,U,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(v)),Qs.copy(C.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),v.material.uniforms.envMap.value=G,v.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(i2.makeRotationFromEuler(Qs)),v.material.toneMapped=Fe.getTransfer(G.colorSpace)!==We,(m!==G||y!==G.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=G,y=G.version,M=o.toneMapping),v.layers.enableAll(),z.unshift(v,v.geometry,v.material,0,0,null)):G&&G.isTexture&&(_===void 0&&(_=new Ue(new Nl(2,2),new Ts({name:"BackgroundMaterial",uniforms:So(ua.background.uniforms),vertexShader:ua.background.vertexShader,fragmentShader:ua.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(_)),_.material.uniforms.t2D.value=G,_.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,_.material.toneMapped=Fe.getTransfer(G.colorSpace)!==We,G.matrixAutoUpdate===!0&&G.updateMatrix(),_.material.uniforms.uvTransform.value.copy(G.matrix),(m!==G||y!==G.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,m=G,y=G.version,M=o.toneMapping),_.layers.enableAll(),z.unshift(_,_.geometry,_.material,0,0,null))}function x(z,C){z.getRGB(xu,ny(o)),r.buffers.color.setClear(xu.r,xu.g,xu.b,C,h)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0)}return{getClearColor:function(){return d},setClearColor:function(z,C=1){d.set(z),p=C,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(z){p=z,x(d,p)},render:N,addToRenderList:S,dispose:L}}function s2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},c=y(null);let f=c,h=!1;function d(b,H,it,st,mt){let gt=!1;const j=m(st,it,H);f!==j&&(f=j,_(f.object)),gt=M(b,st,it,mt),gt&&A(b,st,it,mt),mt!==null&&e.update(mt,o.ELEMENT_ARRAY_BUFFER),(gt||h)&&(h=!1,C(b,H,it,st),mt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(mt).buffer))}function p(){return o.createVertexArray()}function _(b){return o.bindVertexArray(b)}function v(b){return o.deleteVertexArray(b)}function m(b,H,it){const st=it.wireframe===!0;let mt=r[b.id];mt===void 0&&(mt={},r[b.id]=mt);let gt=mt[H.id];gt===void 0&&(gt={},mt[H.id]=gt);let j=gt[st];return j===void 0&&(j=y(p()),gt[st]=j),j}function y(b){const H=[],it=[],st=[];for(let mt=0;mt<i;mt++)H[mt]=0,it[mt]=0,st[mt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:it,attributeDivisors:st,object:b,attributes:{},index:null}}function M(b,H,it,st){const mt=f.attributes,gt=H.attributes;let j=0;const ot=it.getAttributes();for(const Z in ot)if(ot[Z].location>=0){const Tt=mt[Z];let Nt=gt[Z];if(Nt===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(Nt=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(Nt=b.instanceColor)),Tt===void 0||Tt.attribute!==Nt||Nt&&Tt.data!==Nt.data)return!0;j++}return f.attributesNum!==j||f.index!==st}function A(b,H,it,st){const mt={},gt=H.attributes;let j=0;const ot=it.getAttributes();for(const Z in ot)if(ot[Z].location>=0){let Tt=gt[Z];Tt===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(Tt=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(Tt=b.instanceColor));const Nt={};Nt.attribute=Tt,Tt&&Tt.data&&(Nt.data=Tt.data),mt[Z]=Nt,j++}f.attributes=mt,f.attributesNum=j,f.index=st}function N(){const b=f.newAttributes;for(let H=0,it=b.length;H<it;H++)b[H]=0}function S(b){x(b,0)}function x(b,H){const it=f.newAttributes,st=f.enabledAttributes,mt=f.attributeDivisors;it[b]=1,st[b]===0&&(o.enableVertexAttribArray(b),st[b]=1),mt[b]!==H&&(o.vertexAttribDivisor(b,H),mt[b]=H)}function L(){const b=f.newAttributes,H=f.enabledAttributes;for(let it=0,st=H.length;it<st;it++)H[it]!==b[it]&&(o.disableVertexAttribArray(it),H[it]=0)}function z(b,H,it,st,mt,gt,j){j===!0?o.vertexAttribIPointer(b,H,it,mt,gt):o.vertexAttribPointer(b,H,it,st,mt,gt)}function C(b,H,it,st){N();const mt=st.attributes,gt=it.getAttributes(),j=H.defaultAttributeValues;for(const ot in gt){const Z=gt[ot];if(Z.location>=0){let Mt=mt[ot];if(Mt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor)),Mt!==void 0){const Tt=Mt.normalized,Nt=Mt.itemSize,ee=e.get(Mt);if(ee===void 0)continue;const ye=ee.buffer,D=ee.type,W=ee.bytesPerElement,_t=D===o.INT||D===o.UNSIGNED_INT||Mt.gpuType===Vp;if(Mt.isInterleavedBufferAttribute){const dt=Mt.data,Rt=dt.stride,Vt=Mt.offset;if(dt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<Z.locationSize;Dt++)x(Z.location+Dt,dt.meshPerAttribute);b.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Dt=0;Dt<Z.locationSize;Dt++)S(Z.location+Dt);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let Dt=0;Dt<Z.locationSize;Dt++)z(Z.location+Dt,Nt/Z.locationSize,D,Tt,Rt*W,(Vt+Nt/Z.locationSize*Dt)*W,_t)}else{if(Mt.isInstancedBufferAttribute){for(let dt=0;dt<Z.locationSize;dt++)x(Z.location+dt,Mt.meshPerAttribute);b.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let dt=0;dt<Z.locationSize;dt++)S(Z.location+dt);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let dt=0;dt<Z.locationSize;dt++)z(Z.location+dt,Nt/Z.locationSize,D,Tt,Nt*W,Nt/Z.locationSize*dt*W,_t)}}else if(j!==void 0){const Tt=j[ot];if(Tt!==void 0)switch(Tt.length){case 2:o.vertexAttrib2fv(Z.location,Tt);break;case 3:o.vertexAttrib3fv(Z.location,Tt);break;case 4:o.vertexAttrib4fv(Z.location,Tt);break;default:o.vertexAttrib1fv(Z.location,Tt)}}}}L()}function G(){B();for(const b in r){const H=r[b];for(const it in H){const st=H[it];for(const mt in st)v(st[mt].object),delete st[mt];delete H[it]}delete r[b]}}function P(b){if(r[b.id]===void 0)return;const H=r[b.id];for(const it in H){const st=H[it];for(const mt in st)v(st[mt].object),delete st[mt];delete H[it]}delete r[b.id]}function U(b){for(const H in r){const it=r[H];if(it[b.id]===void 0)continue;const st=it[b.id];for(const mt in st)v(st[mt].object),delete st[mt];delete it[b.id]}}function B(){R(),h=!0,f!==c&&(f=c,_(f.object))}function R(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:B,resetDefaultState:R,dispose:G,releaseStatesOfGeometry:P,releaseStatesOfProgram:U,initAttributes:N,enableAttribute:S,disableUnusedAttributes:L}}function r2(o,e,i){let r;function c(_){r=_}function f(_,v){o.drawArrays(r,_,v),i.update(v,r,1)}function h(_,v,m){m!==0&&(o.drawArraysInstanced(r,_,v,m),i.update(v,r,m))}function d(_,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,_,0,v,0,m);let M=0;for(let A=0;A<m;A++)M+=v[A];i.update(M,r,1)}function p(_,v,m,y){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let A=0;A<_.length;A++)h(_[A],v[A],y[A]);else{M.multiDrawArraysInstancedWEBGL(r,_,0,v,0,y,0,m);let A=0;for(let N=0;N<m;N++)A+=v[N]*y[N];i.update(A,r,1)}}this.setMode=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function o2(o,e,i,r){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function h(U){return!(U!==Zi&&r.convert(U)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(U){const B=U===Rl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Ba&&r.convert(U)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==da&&!B)}function p(U){if(U==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=i.precision!==void 0?i.precision:"highp";const v=p(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const m=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),G=A>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:m,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:A,maxTextureSize:N,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:L,maxVaryings:z,maxFragmentUniforms:C,vertexTextures:G,maxSamples:P}}function l2(o){const e=this;let i=null,r=0,c=!1,f=!1;const h=new vs,d=new Se,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,y){const M=m.length!==0||y||r!==0||c;return c=y,r=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,y){i=v(m,y,0)},this.setState=function(m,y,M){const A=m.clippingPlanes,N=m.clipIntersection,S=m.clipShadows,x=o.get(m);if(!c||A===null||A.length===0||f&&!S)f?v(null):_();else{const L=f?0:r,z=L*4;let C=x.clippingState||null;p.value=C,C=v(A,y,z,M);for(let G=0;G!==z;++G)C[G]=i[G];x.clippingState=C,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=L}};function _(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,y,M,A){const N=m!==null?m.length:0;let S=null;if(N!==0){if(S=p.value,A!==!0||S===null){const x=M+N*4,L=y.matrixWorldInverse;d.getNormalMatrix(L),(S===null||S.length<x)&&(S=new Float32Array(x));for(let z=0,C=M;z!==N;++z,C+=4)h.copy(m[z]).applyMatrix4(L,d),h.normal.toArray(S,C),S[C+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=N,e.numIntersection=0,S}}function c2(o){let e=new WeakMap;function i(h,d){return d===op?h.mapping=vo:d===lp&&(h.mapping=xo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===op||d===lp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const _=new rT(p.height);return _.fromEquirectangularTexture(o,h),e.set(h,_),h.addEventListener("dispose",c),i(_.texture,h.mapping)}else return null}}return h}function c(h){const d=h.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const ho=4,ox=[.125,.215,.35,.446,.526,.582],nr=20,kd=new ly,lx=new Oe;let Xd=null,jd=0,Yd=0,qd=!1;const $s=(1+Math.sqrt(5))/2,uo=1/$s,cx=[new nt(-$s,uo,0),new nt($s,uo,0),new nt(-uo,0,$s),new nt(uo,0,$s),new nt(0,$s,-uo),new nt(0,$s,uo),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],u2=new nt;class ux{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,c=100,f={}){const{size:h=256,position:d=u2}=f;Xd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,c,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xd,jd,Yd),this._renderer.xr.enabled=qd,e.scissorTest=!1,yu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===vo||e.mapping===xo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:ha,minFilter:ha,generateMipmaps:!1,type:Rl,format:Zi,colorSpace:yo,depthBuffer:!1},c=fx(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fx(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f2(f)),this._blurMaterial=h2(f,e,i)}return c}_compileMaterial(e){const i=new Ue(this._lodPlanes[0],e);this._renderer.compile(i,kd)}_sceneToCubeUV(e,i,r,c,f){const p=new Bi(90,1,i,r),_=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,y=m.autoClear,M=m.toneMapping;m.getClearColor(lx),m.toneMapping=Ms,m.autoClear=!1;const A=new er({name:"PMREM.Background",side:mi,depthWrite:!1,depthTest:!1}),N=new Ue(new ln,A);let S=!1;const x=e.background;x?x.isColor&&(A.color.copy(x),e.background=null,S=!0):(A.color.copy(lx),S=!0);for(let L=0;L<6;L++){const z=L%3;z===0?(p.up.set(0,_[L],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[L],f.y,f.z)):z===1?(p.up.set(0,0,_[L]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[L],f.z)):(p.up.set(0,_[L],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[L]));const C=this._cubeSize;yu(c,z*C,L>2?C:0,C,C),m.setRenderTarget(c),S&&m.render(N,p),m.render(e,p)}N.geometry.dispose(),N.material.dispose(),m.toneMapping=M,m.autoClear=y,e.background=x}_textureToCubeUV(e,i){const r=this._renderer,c=e.mapping===vo||e.mapping===xo;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=dx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hx());const f=c?this._cubemapMaterial:this._equirectMaterial,h=new Ue(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;yu(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,kd)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=cx[(c-f-1)%cx.length];this._blur(e,f-1,f,h,d)}i.autoClear=r}_blur(e,i,r,c,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,c,"latitudinal",f),this._halfBlur(h,e,r,r,c,"longitudinal",f)}_halfBlur(e,i,r,c,f,h,d){const p=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Ue(this._lodPlanes[c],_),y=_.uniforms,M=this._sizeLods[r]-1,A=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*nr-1),N=f/A,S=isFinite(f)?1+Math.floor(v*N):nr;S>nr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${nr}`);const x=[];let L=0;for(let U=0;U<nr;++U){const B=U/N,R=Math.exp(-B*B/2);x.push(R),U===0?L+=R:U<S&&(L+=2*R)}for(let U=0;U<x.length;U++)x[U]=x[U]/L;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:z}=this;y.dTheta.value=A,y.mipInt.value=z-r;const C=this._sizeLods[c],G=3*C*(c>z-ho?c-z+ho:0),P=4*(this._cubeSize-C);yu(i,G,P,3*C,2*C),p.setRenderTarget(i),p.render(m,kd)}}function f2(o){const e=[],i=[],r=[];let c=o;const f=o-ho+1+ox.length;for(let h=0;h<f;h++){const d=Math.pow(2,c);i.push(d);let p=1/d;h>o-ho?p=ox[h-o+ho-1]:h===0&&(p=0),r.push(p);const _=1/(d-2),v=-_,m=1+_,y=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,A=6,N=3,S=2,x=1,L=new Float32Array(N*A*M),z=new Float32Array(S*A*M),C=new Float32Array(x*A*M);for(let P=0;P<M;P++){const U=P%3*2/3-1,B=P>2?0:-1,R=[U,B,0,U+2/3,B,0,U+2/3,B+1,0,U,B,0,U+2/3,B+1,0,U,B+1,0];L.set(R,N*A*P),z.set(y,S*A*P);const b=[P,P,P,P,P,P];C.set(b,x*A*P)}const G=new Ji;G.setAttribute("position",new Qi(L,N)),G.setAttribute("uv",new Qi(z,S)),G.setAttribute("faceIndex",new Qi(C,x)),e.push(G),c>ho&&c--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function fx(o,e,i){const r=new rr(o,e,i);return r.texture.mapping=Iu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function yu(o,e,i,r,c){o.viewport.set(e,i,r,c),o.scissor.set(e,i,r,c)}function h2(o,e,i){const r=new Float32Array(nr),c=new nt(0,1,0);return new Ts({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:nm(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function hx(){return new Ts({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nm(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function dx(){return new Ts({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function nm(){return`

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
	`}function d2(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,_=p===op||p===lp,v=p===vo||p===xo;if(_||v){let m=e.get(d);const y=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new ux(o)),m=_?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return _&&M&&M.height>0||v&&M&&c(M)?(i===null&&(i=new ux(o)),m=_?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function c(d){let p=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&p++;return p===_}function f(d){const p=d.target;p.removeEventListener("dispose",f);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function p2(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let c;switch(r){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(r)}return e[r]=c,c}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const c=i(r);return c===null&&Du("THREE.WebGLRenderer: "+r+" extension not supported."),c}}}function m2(o,e,i,r){const c={},f=new WeakMap;function h(m){const y=m.target;y.index!==null&&e.remove(y.index);for(const A in y.attributes)e.remove(y.attributes[A]);y.removeEventListener("dispose",h),delete c[y.id];const M=f.get(y);M&&(e.remove(M),f.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(m,y){return c[y.id]===!0||(y.addEventListener("dispose",h),c[y.id]=!0,i.memory.geometries++),y}function p(m){const y=m.attributes;for(const M in y)e.update(y[M],o.ARRAY_BUFFER)}function _(m){const y=[],M=m.index,A=m.attributes.position;let N=0;if(M!==null){const L=M.array;N=M.version;for(let z=0,C=L.length;z<C;z+=3){const G=L[z+0],P=L[z+1],U=L[z+2];y.push(G,P,P,U,U,G)}}else if(A!==void 0){const L=A.array;N=A.version;for(let z=0,C=L.length/3-1;z<C;z+=3){const G=z+0,P=z+1,U=z+2;y.push(G,P,P,U,U,G)}}else return;const S=new(Qx(y)?ey:ty)(y,1);S.version=N;const x=f.get(m);x&&e.remove(x),f.set(m,S)}function v(m){const y=f.get(m);if(y){const M=m.index;M!==null&&y.version<M.version&&_(m)}else _(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function g2(o,e,i){let r;function c(y){r=y}let f,h;function d(y){f=y.type,h=y.bytesPerElement}function p(y,M){o.drawElements(r,M,f,y*h),i.update(M,r,1)}function _(y,M,A){A!==0&&(o.drawElementsInstanced(r,M,f,y*h,A),i.update(M,r,A))}function v(y,M,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,y,0,A);let S=0;for(let x=0;x<A;x++)S+=M[x];i.update(S,r,1)}function m(y,M,A,N){if(A===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<y.length;x++)_(y[x]/h,M[x],N[x]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,f,y,0,N,0,A);let x=0;for(let L=0;L<A;L++)x+=M[L]*N[L];i.update(x,r,1)}}this.setMode=c,this.setIndex=d,this.render=p,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function _2(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:c,update:r}}function v2(o,e,i){const r=new WeakMap,c=new fn;function f(h,d,p){const _=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let y=r.get(d);if(y===void 0||y.count!==m){let b=function(){B.dispose(),r.delete(d),d.removeEventListener("dispose",b)};var M=b;y!==void 0&&y.texture.dispose();const A=d.morphAttributes.position!==void 0,N=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],z=d.morphAttributes.color||[];let C=0;A===!0&&(C=1),N===!0&&(C=2),S===!0&&(C=3);let G=d.attributes.position.count*C,P=1;G>e.maxTextureSize&&(P=Math.ceil(G/e.maxTextureSize),G=e.maxTextureSize);const U=new Float32Array(G*P*4*m),B=new Jx(U,G,P,m);B.type=da,B.needsUpdate=!0;const R=C*4;for(let H=0;H<m;H++){const it=x[H],st=L[H],mt=z[H],gt=G*P*4*H;for(let j=0;j<it.count;j++){const ot=j*R;A===!0&&(c.fromBufferAttribute(it,j),U[gt+ot+0]=c.x,U[gt+ot+1]=c.y,U[gt+ot+2]=c.z,U[gt+ot+3]=0),N===!0&&(c.fromBufferAttribute(st,j),U[gt+ot+4]=c.x,U[gt+ot+5]=c.y,U[gt+ot+6]=c.z,U[gt+ot+7]=0),S===!0&&(c.fromBufferAttribute(mt,j),U[gt+ot+8]=c.x,U[gt+ot+9]=c.y,U[gt+ot+10]=c.z,U[gt+ot+11]=mt.itemSize===4?c.w:1)}}y={count:m,texture:B,size:new fe(G,P)},r.set(d,y),d.addEventListener("dispose",b)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let A=0;for(let S=0;S<_.length;S++)A+=_[S];const N=d.morphTargetsRelative?1:1-A;p.getUniforms().setValue(o,"morphTargetBaseInfluence",N),p.getUniforms().setValue(o,"morphTargetInfluences",_)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function x2(o,e,i,r){let c=new WeakMap;function f(p){const _=r.render.frame,v=p.geometry,m=e.get(p,v);if(c.get(m)!==_&&(e.update(m),c.set(m,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),c.get(p)!==_&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,_))),p.isSkinnedMesh){const y=p.skeleton;c.get(y)!==_&&(y.update(),c.set(y,_))}return m}function h(){c=new WeakMap}function d(p){const _=p.target;_.removeEventListener("dispose",d),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:f,dispose:h}}const uy=new $n,px=new ry(1,1),fy=new Jx,hy=new kE,dy=new ay,mx=[],gx=[],_x=new Float32Array(16),vx=new Float32Array(9),xx=new Float32Array(4);function Mo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const c=e*i;let f=mx[c];if(f===void 0&&(f=new Float32Array(c),mx[c]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function An(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function Rn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Fu(o,e){let i=gx[e];i===void 0&&(i=new Int32Array(e),gx[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function y2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function S2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2fv(this.addr,e),Rn(i,e)}}function M2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(An(i,e))return;o.uniform3fv(this.addr,e),Rn(i,e)}}function E2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4fv(this.addr,e),Rn(i,e)}}function T2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(An(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,r))return;xx.set(r),o.uniformMatrix2fv(this.addr,!1,xx),Rn(i,r)}}function b2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(An(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,r))return;vx.set(r),o.uniformMatrix3fv(this.addr,!1,vx),Rn(i,r)}}function A2(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(An(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,r))return;_x.set(r),o.uniformMatrix4fv(this.addr,!1,_x),Rn(i,r)}}function R2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function C2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2iv(this.addr,e),Rn(i,e)}}function w2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3iv(this.addr,e),Rn(i,e)}}function D2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4iv(this.addr,e),Rn(i,e)}}function N2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function U2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2uiv(this.addr,e),Rn(i,e)}}function L2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3uiv(this.addr,e),Rn(i,e)}}function O2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4uiv(this.addr,e),Rn(i,e)}}function P2(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(px.compareFunction=Zx,f=px):f=uy,i.setTexture2D(e||f,c)}function z2(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture3D(e||hy,c)}function I2(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTextureCube(e||dy,c)}function B2(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture2DArray(e||fy,c)}function F2(o){switch(o){case 5126:return y2;case 35664:return S2;case 35665:return M2;case 35666:return E2;case 35674:return T2;case 35675:return b2;case 35676:return A2;case 5124:case 35670:return R2;case 35667:case 35671:return C2;case 35668:case 35672:return w2;case 35669:case 35673:return D2;case 5125:return N2;case 36294:return U2;case 36295:return L2;case 36296:return O2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return B2}}function H2(o,e){o.uniform1fv(this.addr,e)}function V2(o,e){const i=Mo(e,this.size,2);o.uniform2fv(this.addr,i)}function G2(o,e){const i=Mo(e,this.size,3);o.uniform3fv(this.addr,i)}function k2(o,e){const i=Mo(e,this.size,4);o.uniform4fv(this.addr,i)}function X2(o,e){const i=Mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function j2(o,e){const i=Mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Y2(o,e){const i=Mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function q2(o,e){o.uniform1iv(this.addr,e)}function W2(o,e){o.uniform2iv(this.addr,e)}function K2(o,e){o.uniform3iv(this.addr,e)}function Z2(o,e){o.uniform4iv(this.addr,e)}function Q2(o,e){o.uniform1uiv(this.addr,e)}function J2(o,e){o.uniform2uiv(this.addr,e)}function $2(o,e){o.uniform3uiv(this.addr,e)}function tR(o,e){o.uniform4uiv(this.addr,e)}function eR(o,e,i){const r=this.cache,c=e.length,f=Fu(i,c);An(r,f)||(o.uniform1iv(this.addr,f),Rn(r,f));for(let h=0;h!==c;++h)i.setTexture2D(e[h]||uy,f[h])}function nR(o,e,i){const r=this.cache,c=e.length,f=Fu(i,c);An(r,f)||(o.uniform1iv(this.addr,f),Rn(r,f));for(let h=0;h!==c;++h)i.setTexture3D(e[h]||hy,f[h])}function iR(o,e,i){const r=this.cache,c=e.length,f=Fu(i,c);An(r,f)||(o.uniform1iv(this.addr,f),Rn(r,f));for(let h=0;h!==c;++h)i.setTextureCube(e[h]||dy,f[h])}function aR(o,e,i){const r=this.cache,c=e.length,f=Fu(i,c);An(r,f)||(o.uniform1iv(this.addr,f),Rn(r,f));for(let h=0;h!==c;++h)i.setTexture2DArray(e[h]||fy,f[h])}function sR(o){switch(o){case 5126:return H2;case 35664:return V2;case 35665:return G2;case 35666:return k2;case 35674:return X2;case 35675:return j2;case 35676:return Y2;case 5124:case 35670:return q2;case 35667:case 35671:return W2;case 35668:case 35672:return K2;case 35669:case 35673:return Z2;case 5125:return Q2;case 36294:return J2;case 36295:return $2;case 36296:return tR;case 35678:case 36198:case 36298:case 36306:case 35682:return eR;case 35679:case 36299:case 36307:return nR;case 35680:case 36300:case 36308:case 36293:return iR;case 36289:case 36303:case 36311:case 36292:return aR}}class rR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=F2(i.type)}}class oR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=sR(i.type)}}class lR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const c=this.seq;for(let f=0,h=c.length;f!==h;++f){const d=c[f];d.setValue(e,i[d.id],r)}}}const Wd=/(\w+)(\])?(\[|\.)?/g;function yx(o,e){o.seq.push(e),o.map[e.id]=e}function cR(o,e,i){const r=o.name,c=r.length;for(Wd.lastIndex=0;;){const f=Wd.exec(r),h=Wd.lastIndex;let d=f[1];const p=f[2]==="]",_=f[3];if(p&&(d=d|0),_===void 0||_==="["&&h+2===c){yx(i,_===void 0?new rR(d,o,e):new oR(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new lR(d),yx(i,m)),i=m}}}class Nu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=e.getActiveUniform(i,c),h=e.getUniformLocation(i,f.name);cR(f,h,this)}}setValue(e,i,r,c){const f=this.map[i];f!==void 0&&f.setValue(e,r,c)}setOptional(e,i,r){const c=i[r];c!==void 0&&this.setValue(e,r,c)}static upload(e,i,r,c){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,c)}}static seqWithValue(e,i){const r=[];for(let c=0,f=e.length;c!==f;++c){const h=e[c];h.id in i&&r.push(h)}return r}}function Sx(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const uR=37297;let fR=0;function hR(o,e){const i=o.split(`
`),r=[],c=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=c;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Mx=new Se;function dR(o){Fe._getMatrix(Mx,Fe.workingColorSpace,o);const e=`mat3( ${Mx.elements.map(i=>i.toFixed(4))} )`;switch(Fe.getTransfer(o)){case Lu:return[e,"LinearTransferOETF"];case We:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Ex(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),c=o.getShaderInfoLog(e).trim();if(r&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+hR(o.getShaderSource(e),h)}else return c}function pR(o,e){const i=dR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function mR(o,e){let i;switch(e){case mE:i="Linear";break;case gE:i="Reinhard";break;case _E:i="Cineon";break;case Bx:i="ACESFilmic";break;case xE:i="AgX";break;case yE:i="Neutral";break;case vE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Su=new nt;function gR(){Fe.getLuminanceCoefficients(Su);const o=Su.x.toFixed(4),e=Su.y.toFixed(4),i=Su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _R(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function vR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function xR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<r;c++){const f=o.getActiveAttrib(e,c),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Sl(o){return o!==""}function Tx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bp(o){return o.replace(yR,MR)}const SR=new Map;function MR(o,e){let i=Me[e];if(i===void 0){const r=SR.get(e);if(r!==void 0)i=Me[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Bp(i)}const ER=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ax(o){return o.replace(ER,TR)}function TR(o,e,i,r){let c="";for(let f=parseInt(e);f<parseInt(i);f++)c+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function Rx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Px?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===zx?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Pa&&(e="SHADOWMAP_TYPE_VSM"),e}function AR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case vo:case xo:e="ENVMAP_TYPE_CUBE";break;case Iu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function RR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case xo:e="ENVMAP_MODE_REFRACTION";break}return e}function CR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Ix:e="ENVMAP_BLENDING_MULTIPLY";break;case dE:e="ENVMAP_BLENDING_MIX";break;case pE:e="ENVMAP_BLENDING_ADD";break}return e}function wR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function DR(o,e,i,r){const c=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=bR(i),_=AR(i),v=RR(i),m=CR(i),y=wR(i),M=_R(i),A=vR(f),N=c.createProgram();let S,x,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Sl).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Sl).join(`
`),x.length>0&&(x+=`
`)):(S=[Rx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),x=[Rx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ms?"#define TONE_MAPPING":"",i.toneMapping!==Ms?Me.tonemapping_pars_fragment:"",i.toneMapping!==Ms?mR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,pR("linearToOutputTexel",i.outputColorSpace),gR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Sl).join(`
`)),h=Bp(h),h=Tx(h,i),h=bx(h,i),d=Bp(d),d=Tx(d,i),d=bx(d,i),h=Ax(h),d=Ax(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===Nv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Nv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const z=L+S+h,C=L+x+d,G=Sx(c,c.VERTEX_SHADER,z),P=Sx(c,c.FRAGMENT_SHADER,C);c.attachShader(N,G),c.attachShader(N,P),i.index0AttributeName!==void 0?c.bindAttribLocation(N,0,i.index0AttributeName):i.morphTargets===!0&&c.bindAttribLocation(N,0,"position"),c.linkProgram(N);function U(H){if(o.debug.checkShaderErrors){const it=c.getProgramInfoLog(N).trim(),st=c.getShaderInfoLog(G).trim(),mt=c.getShaderInfoLog(P).trim();let gt=!0,j=!0;if(c.getProgramParameter(N,c.LINK_STATUS)===!1)if(gt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,N,G,P);else{const ot=Ex(c,G,"vertex"),Z=Ex(c,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(N,c.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+it+`
`+ot+`
`+Z)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(st===""||mt==="")&&(j=!1);j&&(H.diagnostics={runnable:gt,programLog:it,vertexShader:{log:st,prefix:S},fragmentShader:{log:mt,prefix:x}})}c.deleteShader(G),c.deleteShader(P),B=new Nu(c,N),R=xR(c,N)}let B;this.getUniforms=function(){return B===void 0&&U(this),B};let R;this.getAttributes=function(){return R===void 0&&U(this),R};let b=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=c.getProgramParameter(N,uR)),b},this.destroy=function(){r.releaseStatesOfProgram(this),c.deleteProgram(N),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=fR++,this.cacheKey=e,this.usedTimes=1,this.program=N,this.vertexShader=G,this.fragmentShader=P,this}let NR=0;class UR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,c=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(c)===!1&&(h.add(c),c.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new LR(e),i.set(e,r)),r}}class LR{constructor(e){this.id=NR++,this.code=e,this.usedTimes=0}}function OR(o,e,i,r,c,f,h){const d=new Zp,p=new UR,_=new Set,v=[],m=c.logarithmicDepthBuffer,y=c.vertexTextures;let M=c.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function N(R){return _.add(R),R===0?"uv":`uv${R}`}function S(R,b,H,it,st){const mt=it.fog,gt=st.geometry,j=R.isMeshStandardMaterial?it.environment:null,ot=(R.isMeshStandardMaterial?i:e).get(R.envMap||j),Z=ot&&ot.mapping===Iu?ot.image.height:null,Mt=A[R.type];R.precision!==null&&(M=c.getMaxPrecision(R.precision),M!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const Tt=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Nt=Tt!==void 0?Tt.length:0;let ee=0;gt.morphAttributes.position!==void 0&&(ee=1),gt.morphAttributes.normal!==void 0&&(ee=2),gt.morphAttributes.color!==void 0&&(ee=3);let ye,D,W,_t;if(Mt){const ht=ua[Mt];ye=ht.vertexShader,D=ht.fragmentShader}else ye=R.vertexShader,D=R.fragmentShader,p.update(R),W=p.getVertexShaderID(R),_t=p.getFragmentShaderID(R);const dt=o.getRenderTarget(),Rt=o.state.buffers.depth.getReversed(),Vt=st.isInstancedMesh===!0,Dt=st.isBatchedMesh===!0,yt=!!R.map,It=!!R.matcap,se=!!ot,F=!!R.aoMap,Ge=!!R.lightMap,le=!!R.bumpMap,Wt=!!R.normalMap,Et=!!R.displacementMap,ge=!!R.emissiveMap,Kt=!!R.metalnessMap,O=!!R.roughnessMap,E=R.anisotropy>0,J=R.clearcoat>0,V=R.dispersion>0,lt=R.iridescence>0,ct=R.sheen>0,Bt=R.transmission>0,At=E&&!!R.anisotropyMap,Ut=J&&!!R.clearcoatMap,he=J&&!!R.clearcoatNormalMap,Ct=J&&!!R.clearcoatRoughnessMap,jt=lt&&!!R.iridescenceMap,Zt=lt&&!!R.iridescenceThicknessMap,ne=ct&&!!R.sheenColorMap,Ft=ct&&!!R.sheenRoughnessMap,ce=!!R.specularMap,de=!!R.specularColorMap,He=!!R.specularIntensityMap,X=Bt&&!!R.transmissionMap,Gt=Bt&&!!R.thicknessMap,pt=!!R.gradientMap,St=!!R.alphaMap,Ht=R.alphaTest>0,kt=!!R.alphaHash,pe=!!R.extensions;let ze=Ms;R.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ze=o.toneMapping);const hn={shaderID:Mt,shaderType:R.type,shaderName:R.name,vertexShader:ye,fragmentShader:D,defines:R.defines,customVertexShaderID:W,customFragmentShaderID:_t,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:Dt,batchingColor:Dt&&st._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&st.instanceColor!==null,instancingMorph:Vt&&st.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:yo,alphaToCoverage:!!R.alphaToCoverage,map:yt,matcap:It,envMap:se,envMapMode:se&&ot.mapping,envMapCubeUVHeight:Z,aoMap:F,lightMap:Ge,bumpMap:le,normalMap:Wt,displacementMap:y&&Et,emissiveMap:ge,normalMapObjectSpace:Wt&&R.normalMapType===TE,normalMapTangentSpace:Wt&&R.normalMapType===Kx,metalnessMap:Kt,roughnessMap:O,anisotropy:E,anisotropyMap:At,clearcoat:J,clearcoatMap:Ut,clearcoatNormalMap:he,clearcoatRoughnessMap:Ct,dispersion:V,iridescence:lt,iridescenceMap:jt,iridescenceThicknessMap:Zt,sheen:ct,sheenColorMap:ne,sheenRoughnessMap:Ft,specularMap:ce,specularColorMap:de,specularIntensityMap:He,transmission:Bt,transmissionMap:X,thicknessMap:Gt,gradientMap:pt,opaque:R.transparent===!1&&R.blending===mo&&R.alphaToCoverage===!1,alphaMap:St,alphaTest:Ht,alphaHash:kt,combine:R.combine,mapUv:yt&&N(R.map.channel),aoMapUv:F&&N(R.aoMap.channel),lightMapUv:Ge&&N(R.lightMap.channel),bumpMapUv:le&&N(R.bumpMap.channel),normalMapUv:Wt&&N(R.normalMap.channel),displacementMapUv:Et&&N(R.displacementMap.channel),emissiveMapUv:ge&&N(R.emissiveMap.channel),metalnessMapUv:Kt&&N(R.metalnessMap.channel),roughnessMapUv:O&&N(R.roughnessMap.channel),anisotropyMapUv:At&&N(R.anisotropyMap.channel),clearcoatMapUv:Ut&&N(R.clearcoatMap.channel),clearcoatNormalMapUv:he&&N(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&N(R.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&N(R.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&N(R.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&N(R.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&N(R.sheenRoughnessMap.channel),specularMapUv:ce&&N(R.specularMap.channel),specularColorMapUv:de&&N(R.specularColorMap.channel),specularIntensityMapUv:He&&N(R.specularIntensityMap.channel),transmissionMapUv:X&&N(R.transmissionMap.channel),thicknessMapUv:Gt&&N(R.thicknessMap.channel),alphaMapUv:St&&N(R.alphaMap.channel),vertexTangents:!!gt.attributes.tangent&&(Wt||E),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!gt.attributes.uv&&(yt||St),fog:!!mt,useFog:R.fog===!0,fogExp2:!!mt&&mt.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Rt,skinning:st.isSkinnedMesh===!0,morphTargets:gt.morphAttributes.position!==void 0,morphNormals:gt.morphAttributes.normal!==void 0,morphColors:gt.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:ee,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:ze,decodeVideoTexture:yt&&R.map.isVideoTexture===!0&&Fe.getTransfer(R.map.colorSpace)===We,decodeVideoTextureEmissive:ge&&R.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(R.emissiveMap.colorSpace)===We,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===fa,flipSided:R.side===mi,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:pe&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&R.extensions.multiDraw===!0||Dt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return hn.vertexUv1s=_.has(1),hn.vertexUv2s=_.has(2),hn.vertexUv3s=_.has(3),_.clear(),hn}function x(R){const b=[];if(R.shaderID?b.push(R.shaderID):(b.push(R.customVertexShaderID),b.push(R.customFragmentShaderID)),R.defines!==void 0)for(const H in R.defines)b.push(H),b.push(R.defines[H]);return R.isRawShaderMaterial===!1&&(L(b,R),z(b,R),b.push(o.outputColorSpace)),b.push(R.customProgramCacheKey),b.join()}function L(R,b){R.push(b.precision),R.push(b.outputColorSpace),R.push(b.envMapMode),R.push(b.envMapCubeUVHeight),R.push(b.mapUv),R.push(b.alphaMapUv),R.push(b.lightMapUv),R.push(b.aoMapUv),R.push(b.bumpMapUv),R.push(b.normalMapUv),R.push(b.displacementMapUv),R.push(b.emissiveMapUv),R.push(b.metalnessMapUv),R.push(b.roughnessMapUv),R.push(b.anisotropyMapUv),R.push(b.clearcoatMapUv),R.push(b.clearcoatNormalMapUv),R.push(b.clearcoatRoughnessMapUv),R.push(b.iridescenceMapUv),R.push(b.iridescenceThicknessMapUv),R.push(b.sheenColorMapUv),R.push(b.sheenRoughnessMapUv),R.push(b.specularMapUv),R.push(b.specularColorMapUv),R.push(b.specularIntensityMapUv),R.push(b.transmissionMapUv),R.push(b.thicknessMapUv),R.push(b.combine),R.push(b.fogExp2),R.push(b.sizeAttenuation),R.push(b.morphTargetsCount),R.push(b.morphAttributeCount),R.push(b.numDirLights),R.push(b.numPointLights),R.push(b.numSpotLights),R.push(b.numSpotLightMaps),R.push(b.numHemiLights),R.push(b.numRectAreaLights),R.push(b.numDirLightShadows),R.push(b.numPointLightShadows),R.push(b.numSpotLightShadows),R.push(b.numSpotLightShadowsWithMaps),R.push(b.numLightProbes),R.push(b.shadowMapType),R.push(b.toneMapping),R.push(b.numClippingPlanes),R.push(b.numClipIntersection),R.push(b.depthPacking)}function z(R,b){d.disableAll(),b.supportsVertexTextures&&d.enable(0),b.instancing&&d.enable(1),b.instancingColor&&d.enable(2),b.instancingMorph&&d.enable(3),b.matcap&&d.enable(4),b.envMap&&d.enable(5),b.normalMapObjectSpace&&d.enable(6),b.normalMapTangentSpace&&d.enable(7),b.clearcoat&&d.enable(8),b.iridescence&&d.enable(9),b.alphaTest&&d.enable(10),b.vertexColors&&d.enable(11),b.vertexAlphas&&d.enable(12),b.vertexUv1s&&d.enable(13),b.vertexUv2s&&d.enable(14),b.vertexUv3s&&d.enable(15),b.vertexTangents&&d.enable(16),b.anisotropy&&d.enable(17),b.alphaHash&&d.enable(18),b.batching&&d.enable(19),b.dispersion&&d.enable(20),b.batchingColor&&d.enable(21),R.push(d.mask),d.disableAll(),b.fog&&d.enable(0),b.useFog&&d.enable(1),b.flatShading&&d.enable(2),b.logarithmicDepthBuffer&&d.enable(3),b.reverseDepthBuffer&&d.enable(4),b.skinning&&d.enable(5),b.morphTargets&&d.enable(6),b.morphNormals&&d.enable(7),b.morphColors&&d.enable(8),b.premultipliedAlpha&&d.enable(9),b.shadowMapEnabled&&d.enable(10),b.doubleSided&&d.enable(11),b.flipSided&&d.enable(12),b.useDepthPacking&&d.enable(13),b.dithering&&d.enable(14),b.transmission&&d.enable(15),b.sheen&&d.enable(16),b.opaque&&d.enable(17),b.pointsUvs&&d.enable(18),b.decodeVideoTexture&&d.enable(19),b.decodeVideoTextureEmissive&&d.enable(20),b.alphaToCoverage&&d.enable(21),R.push(d.mask)}function C(R){const b=A[R.type];let H;if(b){const it=ua[b];H=nT.clone(it.uniforms)}else H=R.uniforms;return H}function G(R,b){let H;for(let it=0,st=v.length;it<st;it++){const mt=v[it];if(mt.cacheKey===b){H=mt,++H.usedTimes;break}}return H===void 0&&(H=new DR(o,b,R,f),v.push(H)),H}function P(R){if(--R.usedTimes===0){const b=v.indexOf(R);v[b]=v[v.length-1],v.pop(),R.destroy()}}function U(R){p.remove(R)}function B(){p.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:C,acquireProgram:G,releaseProgram:P,releaseShaderCache:U,programs:v,dispose:B}}function PR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function c(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:c,dispose:f}}function zR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Cx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function wx(){const o=[];let e=0;const i=[],r=[],c=[];function f(){e=0,i.length=0,r.length=0,c.length=0}function h(m,y,M,A,N,S){let x=o[e];return x===void 0?(x={id:m.id,object:m,geometry:y,material:M,groupOrder:A,renderOrder:m.renderOrder,z:N,group:S},o[e]=x):(x.id=m.id,x.object=m,x.geometry=y,x.material=M,x.groupOrder=A,x.renderOrder=m.renderOrder,x.z=N,x.group=S),e++,x}function d(m,y,M,A,N,S){const x=h(m,y,M,A,N,S);M.transmission>0?r.push(x):M.transparent===!0?c.push(x):i.push(x)}function p(m,y,M,A,N,S){const x=h(m,y,M,A,N,S);M.transmission>0?r.unshift(x):M.transparent===!0?c.unshift(x):i.unshift(x)}function _(m,y){i.length>1&&i.sort(m||zR),r.length>1&&r.sort(y||Cx),c.length>1&&c.sort(y||Cx)}function v(){for(let m=e,y=o.length;m<y;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:c,init:f,push:d,unshift:p,finish:v,sort:_}}function IR(){let o=new WeakMap;function e(r,c){const f=o.get(r);let h;return f===void 0?(h=new wx,o.set(r,[h])):c>=f.length?(h=new wx,f.push(h)):h=f[c],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function BR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new nt,color:new Oe};break;case"SpotLight":i={position:new nt,direction:new nt,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new nt,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new nt,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":i={color:new Oe,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return o[e.id]=i,i}}}function FR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let HR=0;function VR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function GR(o){const e=new BR,i=FR(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)r.probe.push(new nt);const c=new nt,f=new nn,h=new nn;function d(_){let v=0,m=0,y=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let M=0,A=0,N=0,S=0,x=0,L=0,z=0,C=0,G=0,P=0,U=0;_.sort(VR);for(let R=0,b=_.length;R<b;R++){const H=_[R],it=H.color,st=H.intensity,mt=H.distance,gt=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=it.r*st,m+=it.g*st,y+=it.b*st;else if(H.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(H.sh.coefficients[j],st);U++}else if(H.isDirectionalLight){const j=e.get(H);if(j.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const ot=H.shadow,Z=i.get(H);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,r.directionalShadow[M]=Z,r.directionalShadowMap[M]=gt,r.directionalShadowMatrix[M]=H.shadow.matrix,L++}r.directional[M]=j,M++}else if(H.isSpotLight){const j=e.get(H);j.position.setFromMatrixPosition(H.matrixWorld),j.color.copy(it).multiplyScalar(st),j.distance=mt,j.coneCos=Math.cos(H.angle),j.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),j.decay=H.decay,r.spot[N]=j;const ot=H.shadow;if(H.map&&(r.spotLightMap[G]=H.map,G++,ot.updateMatrices(H),H.castShadow&&P++),r.spotLightMatrix[N]=ot.matrix,H.castShadow){const Z=i.get(H);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,r.spotShadow[N]=Z,r.spotShadowMap[N]=gt,C++}N++}else if(H.isRectAreaLight){const j=e.get(H);j.color.copy(it).multiplyScalar(st),j.halfWidth.set(H.width*.5,0,0),j.halfHeight.set(0,H.height*.5,0),r.rectArea[S]=j,S++}else if(H.isPointLight){const j=e.get(H);if(j.color.copy(H.color).multiplyScalar(H.intensity),j.distance=H.distance,j.decay=H.decay,H.castShadow){const ot=H.shadow,Z=i.get(H);Z.shadowIntensity=ot.intensity,Z.shadowBias=ot.bias,Z.shadowNormalBias=ot.normalBias,Z.shadowRadius=ot.radius,Z.shadowMapSize=ot.mapSize,Z.shadowCameraNear=ot.camera.near,Z.shadowCameraFar=ot.camera.far,r.pointShadow[A]=Z,r.pointShadowMap[A]=gt,r.pointShadowMatrix[A]=H.shadow.matrix,z++}r.point[A]=j,A++}else if(H.isHemisphereLight){const j=e.get(H);j.skyColor.copy(H.color).multiplyScalar(st),j.groundColor.copy(H.groundColor).multiplyScalar(st),r.hemi[x]=j,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Xt.LTC_FLOAT_1,r.rectAreaLTC2=Xt.LTC_FLOAT_2):(r.rectAreaLTC1=Xt.LTC_HALF_1,r.rectAreaLTC2=Xt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=y;const B=r.hash;(B.directionalLength!==M||B.pointLength!==A||B.spotLength!==N||B.rectAreaLength!==S||B.hemiLength!==x||B.numDirectionalShadows!==L||B.numPointShadows!==z||B.numSpotShadows!==C||B.numSpotMaps!==G||B.numLightProbes!==U)&&(r.directional.length=M,r.spot.length=N,r.rectArea.length=S,r.point.length=A,r.hemi.length=x,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=z,r.pointShadowMap.length=z,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=z,r.spotLightMatrix.length=C+G-P,r.spotLightMap.length=G,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=U,B.directionalLength=M,B.pointLength=A,B.spotLength=N,B.rectAreaLength=S,B.hemiLength=x,B.numDirectionalShadows=L,B.numPointShadows=z,B.numSpotShadows=C,B.numSpotMaps=G,B.numLightProbes=U,r.version=HR++)}function p(_,v){let m=0,y=0,M=0,A=0,N=0;const S=v.matrixWorldInverse;for(let x=0,L=_.length;x<L;x++){const z=_[x];if(z.isDirectionalLight){const C=r.directional[m];C.direction.setFromMatrixPosition(z.matrixWorld),c.setFromMatrixPosition(z.target.matrixWorld),C.direction.sub(c),C.direction.transformDirection(S),m++}else if(z.isSpotLight){const C=r.spot[M];C.position.setFromMatrixPosition(z.matrixWorld),C.position.applyMatrix4(S),C.direction.setFromMatrixPosition(z.matrixWorld),c.setFromMatrixPosition(z.target.matrixWorld),C.direction.sub(c),C.direction.transformDirection(S),M++}else if(z.isRectAreaLight){const C=r.rectArea[A];C.position.setFromMatrixPosition(z.matrixWorld),C.position.applyMatrix4(S),h.identity(),f.copy(z.matrixWorld),f.premultiply(S),h.extractRotation(f),C.halfWidth.set(z.width*.5,0,0),C.halfHeight.set(0,z.height*.5,0),C.halfWidth.applyMatrix4(h),C.halfHeight.applyMatrix4(h),A++}else if(z.isPointLight){const C=r.point[y];C.position.setFromMatrixPosition(z.matrixWorld),C.position.applyMatrix4(S),y++}else if(z.isHemisphereLight){const C=r.hemi[N];C.direction.setFromMatrixPosition(z.matrixWorld),C.direction.transformDirection(S),N++}}}return{setup:d,setupView:p,state:r}}function Dx(o){const e=new GR(o),i=[],r=[];function c(v){_.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const _={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:_,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function kR(o){let e=new WeakMap;function i(c,f=0){const h=e.get(c);let d;return h===void 0?(d=new Dx(o),e.set(c,[d])):f>=h.length?(d=new Dx(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const XR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jR=`uniform sampler2D shadow_pass;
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
}`;function YR(o,e,i){let r=new Qp;const c=new fe,f=new fe,h=new fn,d=new dT({depthPacking:EE}),p=new pT,_={},v=i.maxTextureSize,m={[Es]:mi,[mi]:Es,[fa]:fa},y=new Ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:XR,fragmentShader:jR}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const A=new Ji;A.setAttribute("position",new Qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new Ue(A,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Px;let x=this.type;this.render=function(P,U,B){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||P.length===0)return;const R=o.getRenderTarget(),b=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),it=o.state;it.setBlending(Ss),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const st=x!==Pa&&this.type===Pa,mt=x===Pa&&this.type!==Pa;for(let gt=0,j=P.length;gt<j;gt++){const ot=P[gt],Z=ot.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;c.copy(Z.mapSize);const Mt=Z.getFrameExtents();if(c.multiply(Mt),f.copy(Z.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(f.x=Math.floor(v/Mt.x),c.x=f.x*Mt.x,Z.mapSize.x=f.x),c.y>v&&(f.y=Math.floor(v/Mt.y),c.y=f.y*Mt.y,Z.mapSize.y=f.y)),Z.map===null||st===!0||mt===!0){const Nt=this.type!==Pa?{minFilter:Ai,magFilter:Ai}:{};Z.map!==null&&Z.map.dispose(),Z.map=new rr(c.x,c.y,Nt),Z.map.texture.name=ot.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const Tt=Z.getViewportCount();for(let Nt=0;Nt<Tt;Nt++){const ee=Z.getViewport(Nt);h.set(f.x*ee.x,f.y*ee.y,f.x*ee.z,f.y*ee.w),it.viewport(h),Z.updateMatrices(ot,Nt),r=Z.getFrustum(),C(U,B,Z.camera,ot,this.type)}Z.isPointLightShadow!==!0&&this.type===Pa&&L(Z,B),Z.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(R,b,H)};function L(P,U){const B=e.update(N);y.defines.VSM_SAMPLES!==P.blurSamples&&(y.defines.VSM_SAMPLES=P.blurSamples,M.defines.VSM_SAMPLES=P.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new rr(c.x,c.y)),y.uniforms.shadow_pass.value=P.map.texture,y.uniforms.resolution.value=P.mapSize,y.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(U,null,B,y,N,null),M.uniforms.shadow_pass.value=P.mapPass.texture,M.uniforms.resolution.value=P.mapSize,M.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(U,null,B,M,N,null)}function z(P,U,B,R){let b=null;const H=B.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(H!==void 0)b=H;else if(b=B.isPointLight===!0?p:d,o.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const it=b.uuid,st=U.uuid;let mt=_[it];mt===void 0&&(mt={},_[it]=mt);let gt=mt[st];gt===void 0&&(gt=b.clone(),mt[st]=gt,U.addEventListener("dispose",G)),b=gt}if(b.visible=U.visible,b.wireframe=U.wireframe,R===Pa?b.side=U.shadowSide!==null?U.shadowSide:U.side:b.side=U.shadowSide!==null?U.shadowSide:m[U.side],b.alphaMap=U.alphaMap,b.alphaTest=U.alphaTest,b.map=U.map,b.clipShadows=U.clipShadows,b.clippingPlanes=U.clippingPlanes,b.clipIntersection=U.clipIntersection,b.displacementMap=U.displacementMap,b.displacementScale=U.displacementScale,b.displacementBias=U.displacementBias,b.wireframeLinewidth=U.wireframeLinewidth,b.linewidth=U.linewidth,B.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const it=o.properties.get(b);it.light=B}return b}function C(P,U,B,R,b){if(P.visible===!1)return;if(P.layers.test(U.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===Pa)&&(!P.frustumCulled||r.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,P.matrixWorld);const st=e.update(P),mt=P.material;if(Array.isArray(mt)){const gt=st.groups;for(let j=0,ot=gt.length;j<ot;j++){const Z=gt[j],Mt=mt[Z.materialIndex];if(Mt&&Mt.visible){const Tt=z(P,Mt,R,b);P.onBeforeShadow(o,P,U,B,st,Tt,Z),o.renderBufferDirect(B,null,st,Tt,P,Z),P.onAfterShadow(o,P,U,B,st,Tt,Z)}}}else if(mt.visible){const gt=z(P,mt,R,b);P.onBeforeShadow(o,P,U,B,st,gt,null),o.renderBufferDirect(B,null,st,gt,P,null),P.onAfterShadow(o,P,U,B,st,gt,null)}}const it=P.children;for(let st=0,mt=it.length;st<mt;st++)C(it[st],U,B,R,b)}function G(P){P.target.removeEventListener("dispose",G);for(const B in _){const R=_[B],b=P.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}const qR={[tp]:ep,[np]:sp,[ip]:rp,[_o]:ap,[ep]:tp,[sp]:np,[rp]:ip,[ap]:_o};function WR(o,e){function i(){let X=!1;const Gt=new fn;let pt=null;const St=new fn(0,0,0,0);return{setMask:function(Ht){pt!==Ht&&!X&&(o.colorMask(Ht,Ht,Ht,Ht),pt=Ht)},setLocked:function(Ht){X=Ht},setClear:function(Ht,kt,pe,ze,hn){hn===!0&&(Ht*=ze,kt*=ze,pe*=ze),Gt.set(Ht,kt,pe,ze),St.equals(Gt)===!1&&(o.clearColor(Ht,kt,pe,ze),St.copy(Gt))},reset:function(){X=!1,pt=null,St.set(-1,0,0,0)}}}function r(){let X=!1,Gt=!1,pt=null,St=null,Ht=null;return{setReversed:function(kt){if(Gt!==kt){const pe=e.get("EXT_clip_control");kt?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),Gt=kt;const ze=Ht;Ht=null,this.setClear(ze)}},getReversed:function(){return Gt},setTest:function(kt){kt?dt(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(kt){pt!==kt&&!X&&(o.depthMask(kt),pt=kt)},setFunc:function(kt){if(Gt&&(kt=qR[kt]),St!==kt){switch(kt){case tp:o.depthFunc(o.NEVER);break;case ep:o.depthFunc(o.ALWAYS);break;case np:o.depthFunc(o.LESS);break;case _o:o.depthFunc(o.LEQUAL);break;case ip:o.depthFunc(o.EQUAL);break;case ap:o.depthFunc(o.GEQUAL);break;case sp:o.depthFunc(o.GREATER);break;case rp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}St=kt}},setLocked:function(kt){X=kt},setClear:function(kt){Ht!==kt&&(Gt&&(kt=1-kt),o.clearDepth(kt),Ht=kt)},reset:function(){X=!1,pt=null,St=null,Ht=null,Gt=!1}}}function c(){let X=!1,Gt=null,pt=null,St=null,Ht=null,kt=null,pe=null,ze=null,hn=null;return{setTest:function(ht){X||(ht?dt(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(ht){Gt!==ht&&!X&&(o.stencilMask(ht),Gt=ht)},setFunc:function(ht,bt,Yt){(pt!==ht||St!==bt||Ht!==Yt)&&(o.stencilFunc(ht,bt,Yt),pt=ht,St=bt,Ht=Yt)},setOp:function(ht,bt,Yt){(kt!==ht||pe!==bt||ze!==Yt)&&(o.stencilOp(ht,bt,Yt),kt=ht,pe=bt,ze=Yt)},setLocked:function(ht){X=ht},setClear:function(ht){hn!==ht&&(o.clearStencil(ht),hn=ht)},reset:function(){X=!1,Gt=null,pt=null,St=null,Ht=null,kt=null,pe=null,ze=null,hn=null}}}const f=new i,h=new r,d=new c,p=new WeakMap,_=new WeakMap;let v={},m={},y=new WeakMap,M=[],A=null,N=!1,S=null,x=null,L=null,z=null,C=null,G=null,P=null,U=new Oe(0,0,0),B=0,R=!1,b=null,H=null,it=null,st=null,mt=null;const gt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,ot=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Z)[1]),j=ot>=1):Z.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),j=ot>=2);let Mt=null,Tt={};const Nt=o.getParameter(o.SCISSOR_BOX),ee=o.getParameter(o.VIEWPORT),ye=new fn().fromArray(Nt),D=new fn().fromArray(ee);function W(X,Gt,pt,St){const Ht=new Uint8Array(4),kt=o.createTexture();o.bindTexture(X,kt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let pe=0;pe<pt;pe++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Gt,0,o.RGBA,1,1,St,0,o.RGBA,o.UNSIGNED_BYTE,Ht):o.texImage2D(Gt+pe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ht);return kt}const _t={};_t[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),_t[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),_t[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),dt(o.DEPTH_TEST),h.setFunc(_o),le(!1),Wt(bv),dt(o.CULL_FACE),F(Ss);function dt(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function Rt(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function Vt(X,Gt){return m[X]!==Gt?(o.bindFramebuffer(X,Gt),m[X]=Gt,X===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Gt),X===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Gt),!0):!1}function Dt(X,Gt){let pt=M,St=!1;if(X){pt=y.get(Gt),pt===void 0&&(pt=[],y.set(Gt,pt));const Ht=X.textures;if(pt.length!==Ht.length||pt[0]!==o.COLOR_ATTACHMENT0){for(let kt=0,pe=Ht.length;kt<pe;kt++)pt[kt]=o.COLOR_ATTACHMENT0+kt;pt.length=Ht.length,St=!0}}else pt[0]!==o.BACK&&(pt[0]=o.BACK,St=!0);St&&o.drawBuffers(pt)}function yt(X){return A!==X?(o.useProgram(X),A=X,!0):!1}const It={[tr]:o.FUNC_ADD,[Z1]:o.FUNC_SUBTRACT,[Q1]:o.FUNC_REVERSE_SUBTRACT};It[J1]=o.MIN,It[$1]=o.MAX;const se={[tE]:o.ZERO,[eE]:o.ONE,[nE]:o.SRC_COLOR,[Jd]:o.SRC_ALPHA,[lE]:o.SRC_ALPHA_SATURATE,[rE]:o.DST_COLOR,[aE]:o.DST_ALPHA,[iE]:o.ONE_MINUS_SRC_COLOR,[$d]:o.ONE_MINUS_SRC_ALPHA,[oE]:o.ONE_MINUS_DST_COLOR,[sE]:o.ONE_MINUS_DST_ALPHA,[cE]:o.CONSTANT_COLOR,[uE]:o.ONE_MINUS_CONSTANT_COLOR,[fE]:o.CONSTANT_ALPHA,[hE]:o.ONE_MINUS_CONSTANT_ALPHA};function F(X,Gt,pt,St,Ht,kt,pe,ze,hn,ht){if(X===Ss){N===!0&&(Rt(o.BLEND),N=!1);return}if(N===!1&&(dt(o.BLEND),N=!0),X!==K1){if(X!==S||ht!==R){if((x!==tr||C!==tr)&&(o.blendEquation(o.FUNC_ADD),x=tr,C=tr),ht)switch(X){case mo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Av:o.blendFunc(o.ONE,o.ONE);break;case Rv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Cv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case mo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Av:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Rv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Cv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}L=null,z=null,G=null,P=null,U.set(0,0,0),B=0,S=X,R=ht}return}Ht=Ht||Gt,kt=kt||pt,pe=pe||St,(Gt!==x||Ht!==C)&&(o.blendEquationSeparate(It[Gt],It[Ht]),x=Gt,C=Ht),(pt!==L||St!==z||kt!==G||pe!==P)&&(o.blendFuncSeparate(se[pt],se[St],se[kt],se[pe]),L=pt,z=St,G=kt,P=pe),(ze.equals(U)===!1||hn!==B)&&(o.blendColor(ze.r,ze.g,ze.b,hn),U.copy(ze),B=hn),S=X,R=!1}function Ge(X,Gt){X.side===fa?Rt(o.CULL_FACE):dt(o.CULL_FACE);let pt=X.side===mi;Gt&&(pt=!pt),le(pt),X.blending===mo&&X.transparent===!1?F(Ss):F(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),f.setMask(X.colorWrite);const St=X.stencilWrite;d.setTest(St),St&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ge(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(X){b!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),b=X)}function Wt(X){X!==q1?(dt(o.CULL_FACE),X!==H&&(X===bv?o.cullFace(o.BACK):X===W1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),H=X}function Et(X){X!==it&&(j&&o.lineWidth(X),it=X)}function ge(X,Gt,pt){X?(dt(o.POLYGON_OFFSET_FILL),(st!==Gt||mt!==pt)&&(o.polygonOffset(Gt,pt),st=Gt,mt=pt)):Rt(o.POLYGON_OFFSET_FILL)}function Kt(X){X?dt(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function O(X){X===void 0&&(X=o.TEXTURE0+gt-1),Mt!==X&&(o.activeTexture(X),Mt=X)}function E(X,Gt,pt){pt===void 0&&(Mt===null?pt=o.TEXTURE0+gt-1:pt=Mt);let St=Tt[pt];St===void 0&&(St={type:void 0,texture:void 0},Tt[pt]=St),(St.type!==X||St.texture!==Gt)&&(Mt!==pt&&(o.activeTexture(pt),Mt=pt),o.bindTexture(X,Gt||_t[X]),St.type=X,St.texture=Gt)}function J(){const X=Tt[Mt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function V(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function lt(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ct(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Bt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ne(X){ye.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),ye.copy(X))}function Ft(X){D.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),D.copy(X))}function ce(X,Gt){let pt=_.get(Gt);pt===void 0&&(pt=new WeakMap,_.set(Gt,pt));let St=pt.get(X);St===void 0&&(St=o.getUniformBlockIndex(Gt,X.name),pt.set(X,St))}function de(X,Gt){const St=_.get(Gt).get(X);p.get(Gt)!==St&&(o.uniformBlockBinding(Gt,St,X.__bindingPointIndex),p.set(Gt,St))}function He(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},Mt=null,Tt={},m={},y=new WeakMap,M=[],A=null,N=!1,S=null,x=null,L=null,z=null,C=null,G=null,P=null,U=new Oe(0,0,0),B=0,R=!1,b=null,H=null,it=null,st=null,mt=null,ye.set(0,0,o.canvas.width,o.canvas.height),D.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:dt,disable:Rt,bindFramebuffer:Vt,drawBuffers:Dt,useProgram:yt,setBlending:F,setMaterial:Ge,setFlipSided:le,setCullFace:Wt,setLineWidth:Et,setPolygonOffset:ge,setScissorTest:Kt,activeTexture:O,bindTexture:E,unbindTexture:J,compressedTexImage2D:V,compressedTexImage3D:lt,texImage2D:jt,texImage3D:Zt,updateUBOMapping:ce,uniformBlockBinding:de,texStorage2D:he,texStorage3D:Ct,texSubImage2D:ct,texSubImage3D:Bt,compressedTexSubImage2D:At,compressedTexSubImage3D:Ut,scissor:ne,viewport:Ft,reset:He}}function KR(o,e,i,r,c,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new fe,v=new WeakMap;let m;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(O,E){return M?new OffscreenCanvas(O,E):Pu("canvas")}function N(O,E,J){let V=1;const lt=Kt(O);if((lt.width>J||lt.height>J)&&(V=J/Math.max(lt.width,lt.height)),V<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ct=Math.floor(V*lt.width),Bt=Math.floor(V*lt.height);m===void 0&&(m=A(ct,Bt));const At=E?A(ct,Bt):m;return At.width=ct,At.height=Bt,At.getContext("2d").drawImage(O,0,0,ct,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+ct+"x"+Bt+")."),At}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),O;return O}function S(O){return O.generateMipmaps}function x(O){o.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function z(O,E,J,V,lt=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ct=E;if(E===o.RED&&(J===o.FLOAT&&(ct=o.R32F),J===o.HALF_FLOAT&&(ct=o.R16F),J===o.UNSIGNED_BYTE&&(ct=o.R8)),E===o.RED_INTEGER&&(J===o.UNSIGNED_BYTE&&(ct=o.R8UI),J===o.UNSIGNED_SHORT&&(ct=o.R16UI),J===o.UNSIGNED_INT&&(ct=o.R32UI),J===o.BYTE&&(ct=o.R8I),J===o.SHORT&&(ct=o.R16I),J===o.INT&&(ct=o.R32I)),E===o.RG&&(J===o.FLOAT&&(ct=o.RG32F),J===o.HALF_FLOAT&&(ct=o.RG16F),J===o.UNSIGNED_BYTE&&(ct=o.RG8)),E===o.RG_INTEGER&&(J===o.UNSIGNED_BYTE&&(ct=o.RG8UI),J===o.UNSIGNED_SHORT&&(ct=o.RG16UI),J===o.UNSIGNED_INT&&(ct=o.RG32UI),J===o.BYTE&&(ct=o.RG8I),J===o.SHORT&&(ct=o.RG16I),J===o.INT&&(ct=o.RG32I)),E===o.RGB_INTEGER&&(J===o.UNSIGNED_BYTE&&(ct=o.RGB8UI),J===o.UNSIGNED_SHORT&&(ct=o.RGB16UI),J===o.UNSIGNED_INT&&(ct=o.RGB32UI),J===o.BYTE&&(ct=o.RGB8I),J===o.SHORT&&(ct=o.RGB16I),J===o.INT&&(ct=o.RGB32I)),E===o.RGBA_INTEGER&&(J===o.UNSIGNED_BYTE&&(ct=o.RGBA8UI),J===o.UNSIGNED_SHORT&&(ct=o.RGBA16UI),J===o.UNSIGNED_INT&&(ct=o.RGBA32UI),J===o.BYTE&&(ct=o.RGBA8I),J===o.SHORT&&(ct=o.RGBA16I),J===o.INT&&(ct=o.RGBA32I)),E===o.RGB&&J===o.UNSIGNED_INT_5_9_9_9_REV&&(ct=o.RGB9_E5),E===o.RGBA){const Bt=lt?Lu:Fe.getTransfer(V);J===o.FLOAT&&(ct=o.RGBA32F),J===o.HALF_FLOAT&&(ct=o.RGBA16F),J===o.UNSIGNED_BYTE&&(ct=Bt===We?o.SRGB8_ALPHA8:o.RGBA8),J===o.UNSIGNED_SHORT_4_4_4_4&&(ct=o.RGBA4),J===o.UNSIGNED_SHORT_5_5_5_1&&(ct=o.RGB5_A1)}return(ct===o.R16F||ct===o.R32F||ct===o.RG16F||ct===o.RG32F||ct===o.RGBA16F||ct===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ct}function C(O,E){let J;return O?E===null||E===sr||E===Tl?J=o.DEPTH24_STENCIL8:E===da?J=o.DEPTH32F_STENCIL8:E===El&&(J=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===sr||E===Tl?J=o.DEPTH_COMPONENT24:E===da?J=o.DEPTH_COMPONENT32F:E===El&&(J=o.DEPTH_COMPONENT16),J}function G(O,E){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ai&&O.minFilter!==ha?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function P(O){const E=O.target;E.removeEventListener("dispose",P),B(E),E.isVideoTexture&&v.delete(E)}function U(O){const E=O.target;E.removeEventListener("dispose",U),b(E)}function B(O){const E=r.get(O);if(E.__webglInit===void 0)return;const J=O.source,V=y.get(J);if(V){const lt=V[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&R(O),Object.keys(V).length===0&&y.delete(J)}r.remove(O)}function R(O){const E=r.get(O);o.deleteTexture(E.__webglTexture);const J=O.source,V=y.get(J);delete V[E.__cacheKey],h.memory.textures--}function b(O){const E=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(E.__webglFramebuffer[V]))for(let lt=0;lt<E.__webglFramebuffer[V].length;lt++)o.deleteFramebuffer(E.__webglFramebuffer[V][lt]);else o.deleteFramebuffer(E.__webglFramebuffer[V]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[V])}else{if(Array.isArray(E.__webglFramebuffer))for(let V=0;V<E.__webglFramebuffer.length;V++)o.deleteFramebuffer(E.__webglFramebuffer[V]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let V=0;V<E.__webglColorRenderbuffer.length;V++)E.__webglColorRenderbuffer[V]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[V]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const J=O.textures;for(let V=0,lt=J.length;V<lt;V++){const ct=r.get(J[V]);ct.__webglTexture&&(o.deleteTexture(ct.__webglTexture),h.memory.textures--),r.remove(J[V])}r.remove(O)}let H=0;function it(){H=0}function st(){const O=H;return O>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+c.maxTextures),H+=1,O}function mt(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function gt(O,E){const J=r.get(O);if(O.isVideoTexture&&Et(O),O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){const V=O.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(J,O,E);return}}i.bindTexture(o.TEXTURE_2D,J.__webglTexture,o.TEXTURE0+E)}function j(O,E){const J=r.get(O);if(O.version>0&&J.__version!==O.version){D(J,O,E);return}i.bindTexture(o.TEXTURE_2D_ARRAY,J.__webglTexture,o.TEXTURE0+E)}function ot(O,E){const J=r.get(O);if(O.version>0&&J.__version!==O.version){D(J,O,E);return}i.bindTexture(o.TEXTURE_3D,J.__webglTexture,o.TEXTURE0+E)}function Z(O,E){const J=r.get(O);if(O.version>0&&J.__version!==O.version){W(J,O,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,J.__webglTexture,o.TEXTURE0+E)}const Mt={[Uu]:o.REPEAT,[ys]:o.CLAMP_TO_EDGE,[cp]:o.MIRRORED_REPEAT},Tt={[Ai]:o.NEAREST,[SE]:o.NEAREST_MIPMAP_NEAREST,[tu]:o.NEAREST_MIPMAP_LINEAR,[ha]:o.LINEAR,[xd]:o.LINEAR_MIPMAP_NEAREST,[ar]:o.LINEAR_MIPMAP_LINEAR},Nt={[bE]:o.NEVER,[NE]:o.ALWAYS,[AE]:o.LESS,[Zx]:o.LEQUAL,[RE]:o.EQUAL,[DE]:o.GEQUAL,[CE]:o.GREATER,[wE]:o.NOTEQUAL};function ee(O,E){if(E.type===da&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===ha||E.magFilter===xd||E.magFilter===tu||E.magFilter===ar||E.minFilter===ha||E.minFilter===xd||E.minFilter===tu||E.minFilter===ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,Mt[E.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,Mt[E.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,Mt[E.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,Tt[E.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,Tt[E.minFilter]),E.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Nt[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ai||E.minFilter!==tu&&E.minFilter!==ar||E.type===da&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,c.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function ye(O,E){let J=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",P));const V=E.source;let lt=y.get(V);lt===void 0&&(lt={},y.set(V,lt));const ct=mt(E);if(ct!==O.__cacheKey){lt[ct]===void 0&&(lt[ct]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,J=!0),lt[ct].usedTimes++;const Bt=lt[O.__cacheKey];Bt!==void 0&&(lt[O.__cacheKey].usedTimes--,Bt.usedTimes===0&&R(E)),O.__cacheKey=ct,O.__webglTexture=lt[ct].texture}return J}function D(O,E,J){let V=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(V=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(V=o.TEXTURE_3D);const lt=ye(O,E),ct=E.source;i.bindTexture(V,O.__webglTexture,o.TEXTURE0+J);const Bt=r.get(ct);if(ct.version!==Bt.__version||lt===!0){i.activeTexture(o.TEXTURE0+J);const At=Fe.getPrimaries(Fe.workingColorSpace),Ut=E.colorSpace===xs?null:Fe.getPrimaries(E.colorSpace),he=E.colorSpace===xs||At===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ct=N(E.image,!1,c.maxTextureSize);Ct=ge(E,Ct);const jt=f.convert(E.format,E.colorSpace),Zt=f.convert(E.type);let ne=z(E.internalFormat,jt,Zt,E.colorSpace,E.isVideoTexture);ee(V,E);let Ft;const ce=E.mipmaps,de=E.isVideoTexture!==!0,He=Bt.__version===void 0||lt===!0,X=ct.dataReady,Gt=G(E,Ct);if(E.isDepthTexture)ne=C(E.format===Al,E.type),He&&(de?i.texStorage2D(o.TEXTURE_2D,1,ne,Ct.width,Ct.height):i.texImage2D(o.TEXTURE_2D,0,ne,Ct.width,Ct.height,0,jt,Zt,null));else if(E.isDataTexture)if(ce.length>0){de&&He&&i.texStorage2D(o.TEXTURE_2D,Gt,ne,ce[0].width,ce[0].height);for(let pt=0,St=ce.length;pt<St;pt++)Ft=ce[pt],de?X&&i.texSubImage2D(o.TEXTURE_2D,pt,0,0,Ft.width,Ft.height,jt,Zt,Ft.data):i.texImage2D(o.TEXTURE_2D,pt,ne,Ft.width,Ft.height,0,jt,Zt,Ft.data);E.generateMipmaps=!1}else de?(He&&i.texStorage2D(o.TEXTURE_2D,Gt,ne,Ct.width,Ct.height),X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ct.width,Ct.height,jt,Zt,Ct.data)):i.texImage2D(o.TEXTURE_2D,0,ne,Ct.width,Ct.height,0,jt,Zt,Ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){de&&He&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,ne,ce[0].width,ce[0].height,Ct.depth);for(let pt=0,St=ce.length;pt<St;pt++)if(Ft=ce[pt],E.format!==Zi)if(jt!==null)if(de){if(X)if(E.layerUpdates.size>0){const Ht=rx(Ft.width,Ft.height,E.format,E.type);for(const kt of E.layerUpdates){const pe=Ft.data.subarray(kt*Ht/Ft.data.BYTES_PER_ELEMENT,(kt+1)*Ht/Ft.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,kt,Ft.width,Ft.height,1,jt,pe)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,0,Ft.width,Ft.height,Ct.depth,jt,Ft.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,pt,ne,Ft.width,Ft.height,Ct.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?X&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,0,Ft.width,Ft.height,Ct.depth,jt,Zt,Ft.data):i.texImage3D(o.TEXTURE_2D_ARRAY,pt,ne,Ft.width,Ft.height,Ct.depth,0,jt,Zt,Ft.data)}else{de&&He&&i.texStorage2D(o.TEXTURE_2D,Gt,ne,ce[0].width,ce[0].height);for(let pt=0,St=ce.length;pt<St;pt++)Ft=ce[pt],E.format!==Zi?jt!==null?de?X&&i.compressedTexSubImage2D(o.TEXTURE_2D,pt,0,0,Ft.width,Ft.height,jt,Ft.data):i.compressedTexImage2D(o.TEXTURE_2D,pt,ne,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?X&&i.texSubImage2D(o.TEXTURE_2D,pt,0,0,Ft.width,Ft.height,jt,Zt,Ft.data):i.texImage2D(o.TEXTURE_2D,pt,ne,Ft.width,Ft.height,0,jt,Zt,Ft.data)}else if(E.isDataArrayTexture)if(de){if(He&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,ne,Ct.width,Ct.height,Ct.depth),X)if(E.layerUpdates.size>0){const pt=rx(Ct.width,Ct.height,E.format,E.type);for(const St of E.layerUpdates){const Ht=Ct.data.subarray(St*pt/Ct.data.BYTES_PER_ELEMENT,(St+1)*pt/Ct.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,Ct.width,Ct.height,1,jt,Zt,Ht)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,jt,Zt,Ct.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ne,Ct.width,Ct.height,Ct.depth,0,jt,Zt,Ct.data);else if(E.isData3DTexture)de?(He&&i.texStorage3D(o.TEXTURE_3D,Gt,ne,Ct.width,Ct.height,Ct.depth),X&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,jt,Zt,Ct.data)):i.texImage3D(o.TEXTURE_3D,0,ne,Ct.width,Ct.height,Ct.depth,0,jt,Zt,Ct.data);else if(E.isFramebufferTexture){if(He)if(de)i.texStorage2D(o.TEXTURE_2D,Gt,ne,Ct.width,Ct.height);else{let pt=Ct.width,St=Ct.height;for(let Ht=0;Ht<Gt;Ht++)i.texImage2D(o.TEXTURE_2D,Ht,ne,pt,St,0,jt,Zt,null),pt>>=1,St>>=1}}else if(ce.length>0){if(de&&He){const pt=Kt(ce[0]);i.texStorage2D(o.TEXTURE_2D,Gt,ne,pt.width,pt.height)}for(let pt=0,St=ce.length;pt<St;pt++)Ft=ce[pt],de?X&&i.texSubImage2D(o.TEXTURE_2D,pt,0,0,jt,Zt,Ft):i.texImage2D(o.TEXTURE_2D,pt,ne,jt,Zt,Ft);E.generateMipmaps=!1}else if(de){if(He){const pt=Kt(Ct);i.texStorage2D(o.TEXTURE_2D,Gt,ne,pt.width,pt.height)}X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,jt,Zt,Ct)}else i.texImage2D(o.TEXTURE_2D,0,ne,jt,Zt,Ct);S(E)&&x(V),Bt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function W(O,E,J){if(E.image.length!==6)return;const V=ye(O,E),lt=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+J);const ct=r.get(lt);if(lt.version!==ct.__version||V===!0){i.activeTexture(o.TEXTURE0+J);const Bt=Fe.getPrimaries(Fe.workingColorSpace),At=E.colorSpace===xs?null:Fe.getPrimaries(E.colorSpace),Ut=E.colorSpace===xs||Bt===At?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const he=E.isCompressedTexture||E.image[0].isCompressedTexture,Ct=E.image[0]&&E.image[0].isDataTexture,jt=[];for(let St=0;St<6;St++)!he&&!Ct?jt[St]=N(E.image[St],!0,c.maxCubemapSize):jt[St]=Ct?E.image[St].image:E.image[St],jt[St]=ge(E,jt[St]);const Zt=jt[0],ne=f.convert(E.format,E.colorSpace),Ft=f.convert(E.type),ce=z(E.internalFormat,ne,Ft,E.colorSpace),de=E.isVideoTexture!==!0,He=ct.__version===void 0||V===!0,X=lt.dataReady;let Gt=G(E,Zt);ee(o.TEXTURE_CUBE_MAP,E);let pt;if(he){de&&He&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ce,Zt.width,Zt.height);for(let St=0;St<6;St++){pt=jt[St].mipmaps;for(let Ht=0;Ht<pt.length;Ht++){const kt=pt[Ht];E.format!==Zi?ne!==null?de?X&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,0,0,kt.width,kt.height,ne,kt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,ce,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,0,0,kt.width,kt.height,ne,Ft,kt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht,ce,kt.width,kt.height,0,ne,Ft,kt.data)}}}else{if(pt=E.mipmaps,de&&He){pt.length>0&&Gt++;const St=Kt(jt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,ce,St.width,St.height)}for(let St=0;St<6;St++)if(Ct){de?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,jt[St].width,jt[St].height,ne,Ft,jt[St].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ce,jt[St].width,jt[St].height,0,ne,Ft,jt[St].data);for(let Ht=0;Ht<pt.length;Ht++){const pe=pt[Ht].image[St].image;de?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,0,0,pe.width,pe.height,ne,Ft,pe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,ce,pe.width,pe.height,0,ne,Ft,pe.data)}}else{de?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ne,Ft,jt[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ce,ne,Ft,jt[St]);for(let Ht=0;Ht<pt.length;Ht++){const kt=pt[Ht];de?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,0,0,ne,Ft,kt.image[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ht+1,ce,ne,Ft,kt.image[St])}}}S(E)&&x(o.TEXTURE_CUBE_MAP),ct.__version=lt.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function _t(O,E,J,V,lt,ct){const Bt=f.convert(J.format,J.colorSpace),At=f.convert(J.type),Ut=z(J.internalFormat,Bt,At,J.colorSpace),he=r.get(E),Ct=r.get(J);if(Ct.__renderTarget=E,!he.__hasExternalTextures){const jt=Math.max(1,E.width>>ct),Zt=Math.max(1,E.height>>ct);lt===o.TEXTURE_3D||lt===o.TEXTURE_2D_ARRAY?i.texImage3D(lt,ct,Ut,jt,Zt,E.depth,0,Bt,At,null):i.texImage2D(lt,ct,Ut,jt,Zt,0,Bt,At,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Wt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,V,lt,Ct.__webglTexture,0,le(E)):(lt===o.TEXTURE_2D||lt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,V,lt,Ct.__webglTexture,ct),i.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(O,E,J){if(o.bindRenderbuffer(o.RENDERBUFFER,O),E.depthBuffer){const V=E.depthTexture,lt=V&&V.isDepthTexture?V.type:null,ct=C(E.stencilBuffer,lt),Bt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,At=le(E);Wt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,At,ct,E.width,E.height):J?o.renderbufferStorageMultisample(o.RENDERBUFFER,At,ct,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ct,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Bt,o.RENDERBUFFER,O)}else{const V=E.textures;for(let lt=0;lt<V.length;lt++){const ct=V[lt],Bt=f.convert(ct.format,ct.colorSpace),At=f.convert(ct.type),Ut=z(ct.internalFormat,Bt,At,ct.colorSpace),he=le(E);J&&Wt(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,he,Ut,E.width,E.height):Wt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,he,Ut,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Ut,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(O,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=r.get(E.depthTexture);V.__renderTarget=E,(!V.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),gt(E.depthTexture,0);const lt=V.__webglTexture,ct=le(E);if(E.depthTexture.format===bl)Wt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,lt,0,ct):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,lt,0);else if(E.depthTexture.format===Al)Wt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,lt,0,ct):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Vt(O){const E=r.get(O),J=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const V=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),V){const lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,V.removeEventListener("dispose",lt)};V.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=V}if(O.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Rt(E.__webglFramebuffer,O)}else if(J){E.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[V]),E.__webglDepthbuffer[V]===void 0)E.__webglDepthbuffer[V]=o.createRenderbuffer(),dt(E.__webglDepthbuffer[V],O,!1);else{const lt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[V];o.bindRenderbuffer(o.RENDERBUFFER,ct),o.framebufferRenderbuffer(o.FRAMEBUFFER,lt,o.RENDERBUFFER,ct)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),dt(E.__webglDepthbuffer,O,!1);else{const V=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,lt),o.framebufferRenderbuffer(o.FRAMEBUFFER,V,o.RENDERBUFFER,lt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Dt(O,E,J){const V=r.get(O);E!==void 0&&_t(V.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),J!==void 0&&Vt(O)}function yt(O){const E=O.texture,J=r.get(O),V=r.get(E);O.addEventListener("dispose",U);const lt=O.textures,ct=O.isWebGLCubeRenderTarget===!0,Bt=lt.length>1;if(Bt||(V.__webglTexture===void 0&&(V.__webglTexture=o.createTexture()),V.__version=E.version,h.memory.textures++),ct){J.__webglFramebuffer=[];for(let At=0;At<6;At++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[At]=[];for(let Ut=0;Ut<E.mipmaps.length;Ut++)J.__webglFramebuffer[At][Ut]=o.createFramebuffer()}else J.__webglFramebuffer[At]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let At=0;At<E.mipmaps.length;At++)J.__webglFramebuffer[At]=o.createFramebuffer()}else J.__webglFramebuffer=o.createFramebuffer();if(Bt)for(let At=0,Ut=lt.length;At<Ut;At++){const he=r.get(lt[At]);he.__webglTexture===void 0&&(he.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Wt(O)===!1){J.__webglMultisampledFramebuffer=o.createFramebuffer(),J.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let At=0;At<lt.length;At++){const Ut=lt[At];J.__webglColorRenderbuffer[At]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,J.__webglColorRenderbuffer[At]);const he=f.convert(Ut.format,Ut.colorSpace),Ct=f.convert(Ut.type),jt=z(Ut.internalFormat,he,Ct,Ut.colorSpace,O.isXRRenderTarget===!0),Zt=le(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,Zt,jt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+At,o.RENDERBUFFER,J.__webglColorRenderbuffer[At])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(J.__webglDepthRenderbuffer=o.createRenderbuffer(),dt(J.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ct){i.bindTexture(o.TEXTURE_CUBE_MAP,V.__webglTexture),ee(o.TEXTURE_CUBE_MAP,E);for(let At=0;At<6;At++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ut=0;Ut<E.mipmaps.length;Ut++)_t(J.__webglFramebuffer[At][Ut],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ut);else _t(J.__webglFramebuffer[At],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);S(E)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Bt){for(let At=0,Ut=lt.length;At<Ut;At++){const he=lt[At],Ct=r.get(he);i.bindTexture(o.TEXTURE_2D,Ct.__webglTexture),ee(o.TEXTURE_2D,he),_t(J.__webglFramebuffer,O,he,o.COLOR_ATTACHMENT0+At,o.TEXTURE_2D,0),S(he)&&x(o.TEXTURE_2D)}i.unbindTexture()}else{let At=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(At=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(At,V.__webglTexture),ee(At,E),E.mipmaps&&E.mipmaps.length>0)for(let Ut=0;Ut<E.mipmaps.length;Ut++)_t(J.__webglFramebuffer[Ut],O,E,o.COLOR_ATTACHMENT0,At,Ut);else _t(J.__webglFramebuffer,O,E,o.COLOR_ATTACHMENT0,At,0);S(E)&&x(At),i.unbindTexture()}O.depthBuffer&&Vt(O)}function It(O){const E=O.textures;for(let J=0,V=E.length;J<V;J++){const lt=E[J];if(S(lt)){const ct=L(O),Bt=r.get(lt).__webglTexture;i.bindTexture(ct,Bt),x(ct),i.unbindTexture()}}}const se=[],F=[];function Ge(O){if(O.samples>0){if(Wt(O)===!1){const E=O.textures,J=O.width,V=O.height;let lt=o.COLOR_BUFFER_BIT;const ct=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=r.get(O),At=E.length>1;if(At)for(let Ut=0;Ut<E.length;Ut++)i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Ut=0;Ut<E.length;Ut++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(lt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(lt|=o.STENCIL_BUFFER_BIT)),At){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ut]);const he=r.get(E[Ut]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,he,0)}o.blitFramebuffer(0,0,J,V,0,0,J,V,lt,o.NEAREST),p===!0&&(se.length=0,F.length=0,se.push(o.COLOR_ATTACHMENT0+Ut),O.depthBuffer&&O.resolveDepthBuffer===!1&&(se.push(ct),F.push(ct),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,F)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),At)for(let Ut=0;Ut<E.length;Ut++){i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ut]);const he=r.get(E[Ut]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ut,o.TEXTURE_2D,he,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const E=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function le(O){return Math.min(c.maxSamples,O.samples)}function Wt(O){const E=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Et(O){const E=h.render.frame;v.get(O)!==E&&(v.set(O,E),O.update())}function ge(O,E){const J=O.colorSpace,V=O.format,lt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||J!==yo&&J!==xs&&(Fe.getTransfer(J)===We?(V!==Zi||lt!==Ba)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),E}function Kt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(_.width=O.naturalWidth||O.width,_.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(_.width=O.displayWidth,_.height=O.displayHeight):(_.width=O.width,_.height=O.height),_}this.allocateTextureUnit=st,this.resetTextureUnits=it,this.setTexture2D=gt,this.setTexture2DArray=j,this.setTexture3D=ot,this.setTextureCube=Z,this.rebindTextures=Dt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Wt}function ZR(o,e){function i(r,c=xs){let f;const h=Fe.getTransfer(c);if(r===Ba)return o.UNSIGNED_BYTE;if(r===Gp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===kp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Gx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Hx)return o.BYTE;if(r===Vx)return o.SHORT;if(r===El)return o.UNSIGNED_SHORT;if(r===Vp)return o.INT;if(r===sr)return o.UNSIGNED_INT;if(r===da)return o.FLOAT;if(r===Rl)return o.HALF_FLOAT;if(r===kx)return o.ALPHA;if(r===Xx)return o.RGB;if(r===Zi)return o.RGBA;if(r===jx)return o.LUMINANCE;if(r===Yx)return o.LUMINANCE_ALPHA;if(r===bl)return o.DEPTH_COMPONENT;if(r===Al)return o.DEPTH_STENCIL;if(r===Xp)return o.RED;if(r===jp)return o.RED_INTEGER;if(r===qx)return o.RG;if(r===Yp)return o.RG_INTEGER;if(r===qp)return o.RGBA_INTEGER;if(r===Tu||r===bu||r===Au||r===Ru)if(h===We)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Tu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Au)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ru)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Tu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Au)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ru)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===up||r===fp||r===hp||r===dp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===up)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===dp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pp||r===mp||r===gp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===pp||r===mp)return h===We?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===gp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_p||r===vp||r===xp||r===yp||r===Sp||r===Mp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===_p)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===vp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===yp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Mp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ep)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Tp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ap)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Rp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dp)return h===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Cu||r===Np||r===Up)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Cu)return h===We?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Np)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Up)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Wx||r===Lp||r===Op||r===Pp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Cu)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Lp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Op)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Pp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Tl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const QR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JR=`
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

}`;class $R{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const c=new $n,f=e.properties.get(c);f.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=c}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Ts({vertexShader:QR,fragmentShader:JR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ue(new Nl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tC extends lr{constructor(e,i){super();const r=this;let c=null,f=1,h=null,d="local-floor",p=1,_=null,v=null,m=null,y=null,M=null,A=null;const N=new $R,S=i.getContextAttributes();let x=null,L=null;const z=[],C=[],G=new fe;let P=null;const U=new Bi;U.viewport=new fn;const B=new Bi;B.viewport=new fn;const R=[U,B],b=new vT;let H=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let W=z[D];return W===void 0&&(W=new Hd,z[D]=W),W.getTargetRaySpace()},this.getControllerGrip=function(D){let W=z[D];return W===void 0&&(W=new Hd,z[D]=W),W.getGripSpace()},this.getHand=function(D){let W=z[D];return W===void 0&&(W=new Hd,z[D]=W),W.getHandSpace()};function st(D){const W=C.indexOf(D.inputSource);if(W===-1)return;const _t=z[W];_t!==void 0&&(_t.update(D.inputSource,D.frame,_||h),_t.dispatchEvent({type:D.type,data:D.inputSource}))}function mt(){c.removeEventListener("select",st),c.removeEventListener("selectstart",st),c.removeEventListener("selectend",st),c.removeEventListener("squeeze",st),c.removeEventListener("squeezestart",st),c.removeEventListener("squeezeend",st),c.removeEventListener("end",mt),c.removeEventListener("inputsourceschange",gt);for(let D=0;D<z.length;D++){const W=C[D];W!==null&&(C[D]=null,z[D].disconnect(W))}H=null,it=null,N.reset(),e.setRenderTarget(x),M=null,y=null,m=null,c=null,L=null,ye.stop(),r.isPresenting=!1,e.setPixelRatio(P),e.setSize(G.width,G.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){d=D,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(D){_=D},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return m},this.getFrame=function(){return A},this.getSession=function(){return c},this.setSession=async function(D){if(c=D,c!==null){if(x=e.getRenderTarget(),c.addEventListener("select",st),c.addEventListener("selectstart",st),c.addEventListener("selectend",st),c.addEventListener("squeeze",st),c.addEventListener("squeezestart",st),c.addEventListener("squeezeend",st),c.addEventListener("end",mt),c.addEventListener("inputsourceschange",gt),S.xrCompatible!==!0&&await i.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(G),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,dt=null,Rt=null;S.depth&&(Rt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,_t=S.stencil?Al:bl,dt=S.stencil?Tl:sr);const Vt={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:f};m=new XRWebGLBinding(c,i),y=m.createProjectionLayer(Vt),c.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new rr(y.textureWidth,y.textureHeight,{format:Zi,type:Ba,depthTexture:new ry(y.textureWidth,y.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const _t={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(c,i,_t),c.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new rr(M.framebufferWidth,M.framebufferHeight,{format:Zi,type:Ba,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),_=null,h=await c.requestReferenceSpace(d),ye.setContext(c),ye.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return N.getDepthTexture()};function gt(D){for(let W=0;W<D.removed.length;W++){const _t=D.removed[W],dt=C.indexOf(_t);dt>=0&&(C[dt]=null,z[dt].disconnect(_t))}for(let W=0;W<D.added.length;W++){const _t=D.added[W];let dt=C.indexOf(_t);if(dt===-1){for(let Vt=0;Vt<z.length;Vt++)if(Vt>=C.length){C.push(_t),dt=Vt;break}else if(C[Vt]===null){C[Vt]=_t,dt=Vt;break}if(dt===-1)break}const Rt=z[dt];Rt&&Rt.connect(_t)}}const j=new nt,ot=new nt;function Z(D,W,_t){j.setFromMatrixPosition(W.matrixWorld),ot.setFromMatrixPosition(_t.matrixWorld);const dt=j.distanceTo(ot),Rt=W.projectionMatrix.elements,Vt=_t.projectionMatrix.elements,Dt=Rt[14]/(Rt[10]-1),yt=Rt[14]/(Rt[10]+1),It=(Rt[9]+1)/Rt[5],se=(Rt[9]-1)/Rt[5],F=(Rt[8]-1)/Rt[0],Ge=(Vt[8]+1)/Vt[0],le=Dt*F,Wt=Dt*Ge,Et=dt/(-F+Ge),ge=Et*-F;if(W.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(ge),D.translateZ(Et),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),Rt[10]===-1)D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Kt=Dt+Et,O=yt+Et,E=le-ge,J=Wt+(dt-ge),V=It*yt/O*Kt,lt=se*yt/O*Kt;D.projectionMatrix.makePerspective(E,J,V,lt,Kt,O),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function Mt(D,W){W===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(W.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(c===null)return;let W=D.near,_t=D.far;N.texture!==null&&(N.depthNear>0&&(W=N.depthNear),N.depthFar>0&&(_t=N.depthFar)),b.near=B.near=U.near=W,b.far=B.far=U.far=_t,(H!==b.near||it!==b.far)&&(c.updateRenderState({depthNear:b.near,depthFar:b.far}),H=b.near,it=b.far),U.layers.mask=D.layers.mask|2,B.layers.mask=D.layers.mask|4,b.layers.mask=U.layers.mask|B.layers.mask;const dt=D.parent,Rt=b.cameras;Mt(b,dt);for(let Vt=0;Vt<Rt.length;Vt++)Mt(Rt[Vt],dt);Rt.length===2?Z(b,U,B):b.projectionMatrix.copy(U.projectionMatrix),Tt(D,b,dt)};function Tt(D,W,_t){_t===null?D.matrix.copy(W.matrixWorld):(D.matrix.copy(_t.matrixWorld),D.matrix.invert(),D.matrix.multiply(W.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(W.projectionMatrix),D.projectionMatrixInverse.copy(W.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=zp*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(y===null&&M===null))return p},this.setFoveation=function(D){p=D,y!==null&&(y.fixedFoveation=D),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=D)},this.hasDepthSensing=function(){return N.texture!==null},this.getDepthSensingMesh=function(){return N.getMesh(b)};let Nt=null;function ee(D,W){if(v=W.getViewerPose(_||h),A=W,v!==null){const _t=v.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let dt=!1;_t.length!==b.cameras.length&&(b.cameras.length=0,dt=!0);for(let Dt=0;Dt<_t.length;Dt++){const yt=_t[Dt];let It=null;if(M!==null)It=M.getViewport(yt);else{const F=m.getViewSubImage(y,yt);It=F.viewport,Dt===0&&(e.setRenderTargetTextures(L,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(L))}let se=R[Dt];se===void 0&&(se=new Bi,se.layers.enable(Dt),se.viewport=new fn,R[Dt]=se),se.matrix.fromArray(yt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(yt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(It.x,It.y,It.width,It.height),Dt===0&&(b.matrix.copy(se.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),dt===!0&&b.cameras.push(se)}const Rt=c.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&m){const Dt=m.getDepthInformation(_t[0]);Dt&&Dt.isValid&&Dt.texture&&N.init(e,Dt,c.renderState)}}for(let _t=0;_t<z.length;_t++){const dt=C[_t],Rt=z[_t];dt!==null&&Rt!==void 0&&Rt.update(dt,W,_||h)}Nt&&Nt(D,W),W.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:W}),A=null}const ye=new cy;ye.setAnimationLoop(ee),this.setAnimationLoop=function(D){Nt=D},this.dispose=function(){}}}const Js=new pa,eC=new nn;function nC(o,e){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function r(S,x){x.color.getRGB(S.fogColor.value,ny(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function c(S,x,L,z,C){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(S,x):x.isMeshToonMaterial?(f(S,x),m(S,x)):x.isMeshPhongMaterial?(f(S,x),v(S,x)):x.isMeshStandardMaterial?(f(S,x),y(S,x),x.isMeshPhysicalMaterial&&M(S,x,C)):x.isMeshMatcapMaterial?(f(S,x),A(S,x)):x.isMeshDepthMaterial?f(S,x):x.isMeshDistanceMaterial?(f(S,x),N(S,x)):x.isMeshNormalMaterial?f(S,x):x.isLineBasicMaterial?(h(S,x),x.isLineDashedMaterial&&d(S,x)):x.isPointsMaterial?p(S,x,L,z):x.isSpriteMaterial?_(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===mi&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===mi&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const L=e.get(x),z=L.envMap,C=L.envMapRotation;z&&(S.envMap.value=z,Js.copy(C),Js.x*=-1,Js.y*=-1,Js.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),S.envMapRotation.value.setFromMatrix4(eC.makeRotationFromEuler(Js)),S.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function h(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function d(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function p(S,x,L,z){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*L,S.scale.value=z*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function _(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function v(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function m(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function y(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function M(S,x,L){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===mi&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function A(S,x){x.matcap&&(S.matcap.value=x.matcap)}function N(S,x){const L=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:c}}function iC(o,e,i,r){let c={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,z){const C=z.program;r.uniformBlockBinding(L,C)}function _(L,z){let C=c[L.id];C===void 0&&(A(L),C=v(L),c[L.id]=C,L.addEventListener("dispose",S));const G=z.program;r.updateUBOMapping(L,G);const P=e.render.frame;f[L.id]!==P&&(y(L),f[L.id]=P)}function v(L){const z=m();L.__bindingPointIndex=z;const C=o.createBuffer(),G=L.__size,P=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,G,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,z,C),C}function m(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const z=c[L.id],C=L.uniforms,G=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let P=0,U=C.length;P<U;P++){const B=Array.isArray(C[P])?C[P]:[C[P]];for(let R=0,b=B.length;R<b;R++){const H=B[R];if(M(H,P,R,G)===!0){const it=H.__offset,st=Array.isArray(H.value)?H.value:[H.value];let mt=0;for(let gt=0;gt<st.length;gt++){const j=st[gt],ot=N(j);typeof j=="number"||typeof j=="boolean"?(H.__data[0]=j,o.bufferSubData(o.UNIFORM_BUFFER,it+mt,H.__data)):j.isMatrix3?(H.__data[0]=j.elements[0],H.__data[1]=j.elements[1],H.__data[2]=j.elements[2],H.__data[3]=0,H.__data[4]=j.elements[3],H.__data[5]=j.elements[4],H.__data[6]=j.elements[5],H.__data[7]=0,H.__data[8]=j.elements[6],H.__data[9]=j.elements[7],H.__data[10]=j.elements[8],H.__data[11]=0):(j.toArray(H.__data,mt),mt+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,it,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,z,C,G){const P=L.value,U=z+"_"+C;if(G[U]===void 0)return typeof P=="number"||typeof P=="boolean"?G[U]=P:G[U]=P.clone(),!0;{const B=G[U];if(typeof P=="number"||typeof P=="boolean"){if(B!==P)return G[U]=P,!0}else if(B.equals(P)===!1)return B.copy(P),!0}return!1}function A(L){const z=L.uniforms;let C=0;const G=16;for(let U=0,B=z.length;U<B;U++){const R=Array.isArray(z[U])?z[U]:[z[U]];for(let b=0,H=R.length;b<H;b++){const it=R[b],st=Array.isArray(it.value)?it.value:[it.value];for(let mt=0,gt=st.length;mt<gt;mt++){const j=st[mt],ot=N(j),Z=C%G,Mt=Z%ot.boundary,Tt=Z+Mt;C+=Mt,Tt!==0&&G-Tt<ot.storage&&(C+=G-Tt),it.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=C,C+=ot.storage}}}const P=C%G;return P>0&&(C+=G-P),L.__size=C,L.__cache={},this}function N(L){const z={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(z.boundary=4,z.storage=4):L.isVector2?(z.boundary=8,z.storage=8):L.isVector3||L.isColor?(z.boundary=16,z.storage=12):L.isVector4?(z.boundary=16,z.storage=16):L.isMatrix3?(z.boundary=48,z.storage=48):L.isMatrix4?(z.boundary=64,z.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),z}function S(L){const z=L.target;z.removeEventListener("dispose",S);const C=h.indexOf(z.__bindingPointIndex);h.splice(C,1),o.deleteBuffer(c[z.id]),delete c[z.id],delete f[z.id]}function x(){for(const L in c)o.deleteBuffer(c[L]);h=[],c={},f={}}return{bind:p,update:_,dispose:x}}class aC{constructor(e={}){const{canvas:i=OE(),context:r=null,depth:c=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const A=new Uint32Array(4),N=new Int32Array(4);let S=null,x=null;const L=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let G=!1;this._outputColorSpace=pi;let P=0,U=0,B=null,R=-1,b=null;const H=new fn,it=new fn;let st=null;const mt=new Oe(0);let gt=0,j=i.width,ot=i.height,Z=1,Mt=null,Tt=null;const Nt=new fn(0,0,j,ot),ee=new fn(0,0,j,ot);let ye=!1;const D=new Qp;let W=!1,_t=!1;const dt=new nn,Rt=new nn,Vt=new nt,Dt=new fn,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function se(){return B===null?Z:1}let F=r;function Ge(w,$){return i.getContext(w,$)}try{const w={alpha:!0,depth:c,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Hp}`),i.addEventListener("webglcontextlost",St,!1),i.addEventListener("webglcontextrestored",Ht,!1),i.addEventListener("webglcontextcreationerror",kt,!1),F===null){const $="webgl2";if(F=Ge($,w),F===null)throw Ge($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let le,Wt,Et,ge,Kt,O,E,J,V,lt,ct,Bt,At,Ut,he,Ct,jt,Zt,ne,Ft,ce,de,He,X;function Gt(){le=new p2(F),le.init(),de=new ZR(F,le),Wt=new o2(F,le,e,de),Et=new WR(F,le),Wt.reverseDepthBuffer&&y&&Et.buffers.depth.setReversed(!0),ge=new _2(F),Kt=new PR,O=new KR(F,le,Et,Kt,Wt,de,ge),E=new c2(C),J=new d2(C),V=new ET(F),He=new s2(F,V),lt=new m2(F,V,ge,He),ct=new x2(F,lt,V,ge),ne=new v2(F,Wt,O),Ct=new l2(Kt),Bt=new OR(C,E,J,le,Wt,He,Ct),At=new nC(C,Kt),Ut=new IR,he=new kR(le),Zt=new a2(C,E,J,Et,ct,M,p),jt=new YR(C,ct,Wt),X=new iC(F,ge,Wt,Et),Ft=new r2(F,le,ge),ce=new g2(F,le,ge),ge.programs=Bt.programs,C.capabilities=Wt,C.extensions=le,C.properties=Kt,C.renderLists=Ut,C.shadowMap=jt,C.state=Et,C.info=ge}Gt();const pt=new tC(C,F);this.xr=pt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(j,ot,!1))},this.getSize=function(w){return w.set(j,ot)},this.setSize=function(w,$,ut=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=w,ot=$,i.width=Math.floor(w*Z),i.height=Math.floor($*Z),ut===!0&&(i.style.width=w+"px",i.style.height=$+"px"),this.setViewport(0,0,w,$)},this.getDrawingBufferSize=function(w){return w.set(j*Z,ot*Z).floor()},this.setDrawingBufferSize=function(w,$,ut){j=w,ot=$,Z=ut,i.width=Math.floor(w*ut),i.height=Math.floor($*ut),this.setViewport(0,0,w,$)},this.getCurrentViewport=function(w){return w.copy(H)},this.getViewport=function(w){return w.copy(Nt)},this.setViewport=function(w,$,ut,ft){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,$,ut,ft),Et.viewport(H.copy(Nt).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,$,ut,ft){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,$,ut,ft),Et.scissor(it.copy(ee).multiplyScalar(Z).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(w){Et.setScissorTest(ye=w)},this.setOpaqueSort=function(w){Mt=w},this.setTransparentSort=function(w){Tt=w},this.getClearColor=function(w){return w.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(w=!0,$=!0,ut=!0){let ft=0;if(w){let tt=!1;if(B!==null){const wt=B.texture.format;tt=wt===qp||wt===Yp||wt===jp}if(tt){const wt=B.texture.type,Ot=wt===Ba||wt===sr||wt===El||wt===Tl||wt===Gp||wt===kp,Lt=Zt.getClearColor(),zt=Zt.getClearAlpha(),ae=Lt.r,ue=Lt.g,ie=Lt.b;Ot?(A[0]=ae,A[1]=ue,A[2]=ie,A[3]=zt,F.clearBufferuiv(F.COLOR,0,A)):(N[0]=ae,N[1]=ue,N[2]=ie,N[3]=zt,F.clearBufferiv(F.COLOR,0,N))}else ft|=F.COLOR_BUFFER_BIT}$&&(ft|=F.DEPTH_BUFFER_BIT),ut&&(ft|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",St,!1),i.removeEventListener("webglcontextrestored",Ht,!1),i.removeEventListener("webglcontextcreationerror",kt,!1),Zt.dispose(),Ut.dispose(),he.dispose(),Kt.dispose(),E.dispose(),J.dispose(),ct.dispose(),He.dispose(),X.dispose(),Bt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",$t),pt.removeEventListener("sessionend",_e),Ce.stop()};function St(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const w=ge.autoReset,$=jt.enabled,ut=jt.autoUpdate,ft=jt.needsUpdate,tt=jt.type;Gt(),ge.autoReset=w,jt.enabled=$,jt.autoUpdate=ut,jt.needsUpdate=ft,jt.type=tt}function kt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function pe(w){const $=w.target;$.removeEventListener("dispose",pe),ze($)}function ze(w){hn(w),Kt.remove(w)}function hn(w){const $=Kt.get(w).programs;$!==void 0&&($.forEach(function(ut){Bt.releaseProgram(ut)}),w.isShaderMaterial&&Bt.releaseShaderCache(w))}this.renderBufferDirect=function(w,$,ut,ft,tt,wt){$===null&&($=yt);const Ot=tt.isMesh&&tt.matrixWorld.determinant()<0,Lt=Hu(w,$,ut,ft,tt);Et.setMaterial(ft,Ot);let zt=ut.index,ae=1;if(ft.wireframe===!0){if(zt=lt.getWireframeAttribute(ut),zt===void 0)return;ae=2}const ue=ut.drawRange,ie=ut.attributes.position;let Le=ue.start*ae,Ie=(ue.start+ue.count)*ae;wt!==null&&(Le=Math.max(Le,wt.start*ae),Ie=Math.min(Ie,(wt.start+wt.count)*ae)),zt!==null?(Le=Math.max(Le,0),Ie=Math.min(Ie,zt.count)):ie!=null&&(Le=Math.max(Le,0),Ie=Math.min(Ie,ie.count));const $e=Ie-Le;if($e<0||$e===1/0)return;He.setup(tt,ft,Lt,ut,zt);let Ze,Te=Ft;if(zt!==null&&(Ze=V.get(zt),Te=ce,Te.setIndex(Ze)),tt.isMesh)ft.wireframe===!0?(Et.setLineWidth(ft.wireframeLinewidth*se()),Te.setMode(F.LINES)):Te.setMode(F.TRIANGLES);else if(tt.isLine){let Jt=ft.linewidth;Jt===void 0&&(Jt=1),Et.setLineWidth(Jt*se()),tt.isLineSegments?Te.setMode(F.LINES):tt.isLineLoop?Te.setMode(F.LINE_LOOP):Te.setMode(F.LINE_STRIP)}else tt.isPoints?Te.setMode(F.POINTS):tt.isSprite&&Te.setMode(F.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Du("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Te.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Jt=tt._multiDrawStarts,sn=tt._multiDrawCounts,we=tt._multiDrawCount,Nn=zt?V.get(zt).bytesPerElement:1,an=Kt.get(ft).currentProgram.getUniforms();for(let qn=0;qn<we;qn++)an.setValue(F,"_gl_DrawID",qn),Te.render(Jt[qn]/Nn,sn[qn])}else if(tt.isInstancedMesh)Te.renderInstances(Le,$e,tt.count);else if(ut.isInstancedBufferGeometry){const Jt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,sn=Math.min(ut.instanceCount,Jt);Te.renderInstances(Le,$e,sn)}else Te.render(Le,$e)};function ht(w,$,ut){w.transparent===!0&&w.side===fa&&w.forceSinglePass===!1?(w.side=mi,w.needsUpdate=!0,Dn(w,$,ut),w.side=Es,w.needsUpdate=!0,Dn(w,$,ut),w.side=fa):Dn(w,$,ut)}this.compile=function(w,$,ut=null){ut===null&&(ut=w),x=he.get(ut),x.init($),z.push(x),ut.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),w!==ut&&w.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),x.setupLights();const ft=new Set;return w.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const wt=tt.material;if(wt)if(Array.isArray(wt))for(let Ot=0;Ot<wt.length;Ot++){const Lt=wt[Ot];ht(Lt,ut,tt),ft.add(Lt)}else ht(wt,ut,tt),ft.add(wt)}),x=z.pop(),ft},this.compileAsync=function(w,$,ut=null){const ft=this.compile(w,$,ut);return new Promise(tt=>{function wt(){if(ft.forEach(function(Ot){Kt.get(Ot).currentProgram.isReady()&&ft.delete(Ot)}),ft.size===0){tt(w);return}setTimeout(wt,10)}le.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let bt=null;function Yt(w){bt&&bt(w)}function $t(){Ce.stop()}function _e(){Ce.start()}const Ce=new cy;Ce.setAnimationLoop(Yt),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(w){bt=w,pt.setAnimationLoop(w),w===null?Ce.stop():Ce.start()},pt.addEventListener("sessionstart",$t),pt.addEventListener("sessionend",_e),this.render=function(w,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera($),$=pt.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,$,B),x=he.get(w,z.length),x.init($),z.push(x),Rt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),D.setFromProjectionMatrix(Rt),_t=this.localClippingEnabled,W=Ct.init(this.clippingPlanes,_t),S=Ut.get(w,L.length),S.init(),L.push(S),pt.enabled===!0&&pt.isPresenting===!0){const wt=C.xr.getDepthSensingMesh();wt!==null&&ri(wt,$,-1/0,C.sortObjects)}ri(w,$,0,C.sortObjects),S.finish(),C.sortObjects===!0&&S.sort(Mt,Tt),It=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,It&&Zt.addToRenderList(S,w),this.info.render.frame++,W===!0&&Ct.beginShadows();const ut=x.state.shadowsArray;jt.render(ut,w,$),W===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=S.opaque,tt=S.transmissive;if(x.setupLights(),$.isArrayCamera){const wt=$.cameras;if(tt.length>0)for(let Ot=0,Lt=wt.length;Ot<Lt;Ot++){const zt=wt[Ot];ti(ft,tt,w,zt)}It&&Zt.render(w);for(let Ot=0,Lt=wt.length;Ot<Lt;Ot++){const zt=wt[Ot];Yn(S,w,zt,zt.viewport)}}else tt.length>0&&ti(ft,tt,w,$),It&&Zt.render(w),Yn(S,w,$);B!==null&&U===0&&(O.updateMultisampleRenderTarget(B),O.updateRenderTargetMipmap(B)),w.isScene===!0&&w.onAfterRender(C,w,$),He.resetDefaultState(),R=-1,b=null,z.pop(),z.length>0?(x=z[z.length-1],W===!0&&Ct.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function ri(w,$,ut,ft){if(w.visible===!1)return;if(w.layers.test($.layers)){if(w.isGroup)ut=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update($);else if(w.isLight)x.pushLight(w),w.castShadow&&x.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||D.intersectsSprite(w)){ft&&Dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Rt);const Ot=ct.update(w),Lt=w.material;Lt.visible&&S.push(w,Ot,Lt,ut,Dt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||D.intersectsObject(w))){const Ot=ct.update(w),Lt=w.material;if(ft&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Dt.copy(w.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Dt.copy(Ot.boundingSphere.center)),Dt.applyMatrix4(w.matrixWorld).applyMatrix4(Rt)),Array.isArray(Lt)){const zt=Ot.groups;for(let ae=0,ue=zt.length;ae<ue;ae++){const ie=zt[ae],Le=Lt[ie.materialIndex];Le&&Le.visible&&S.push(w,Ot,Le,ut,Dt.z,ie)}}else Lt.visible&&S.push(w,Ot,Lt,ut,Dt.z,null)}}const wt=w.children;for(let Ot=0,Lt=wt.length;Ot<Lt;Ot++)ri(wt[Ot],$,ut,ft)}function Yn(w,$,ut,ft){const tt=w.opaque,wt=w.transmissive,Ot=w.transparent;x.setupLightsView(ut),W===!0&&Ct.setGlobalState(C.clippingPlanes,ut),ft&&Et.viewport(H.copy(ft)),tt.length>0&&Cn(tt,$,ut),wt.length>0&&Cn(wt,$,ut),Ot.length>0&&Cn(Ot,$,ut),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ti(w,$,ut,ft){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ft.id]===void 0&&(x.state.transmissionRenderTarget[ft.id]=new rr(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Rl:Ba,minFilter:ar,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));const wt=x.state.transmissionRenderTarget[ft.id],Ot=ft.viewport||H;wt.setSize(Ot.z*C.transmissionResolutionScale,Ot.w*C.transmissionResolutionScale);const Lt=C.getRenderTarget();C.setRenderTarget(wt),C.getClearColor(mt),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),It&&Zt.render(ut);const zt=C.toneMapping;C.toneMapping=Ms;const ae=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),x.setupLightsView(ft),W===!0&&Ct.setGlobalState(C.clippingPlanes,ft),Cn(w,ut,ft),O.updateMultisampleRenderTarget(wt),O.updateRenderTargetMipmap(wt),le.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let ie=0,Le=$.length;ie<Le;ie++){const Ie=$[ie],$e=Ie.object,Ze=Ie.geometry,Te=Ie.material,Jt=Ie.group;if(Te.side===fa&&$e.layers.test(ft.layers)){const sn=Te.side;Te.side=mi,Te.needsUpdate=!0,wn($e,ut,ft,Ze,Te,Jt),Te.side=sn,Te.needsUpdate=!0,ue=!0}}ue===!0&&(O.updateMultisampleRenderTarget(wt),O.updateRenderTargetMipmap(wt))}C.setRenderTarget(Lt),C.setClearColor(mt,gt),ae!==void 0&&(ft.viewport=ae),C.toneMapping=zt}function Cn(w,$,ut){const ft=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,wt=w.length;tt<wt;tt++){const Ot=w[tt],Lt=Ot.object,zt=Ot.geometry,ae=Ot.group;let ue=Ot.material;ue.allowOverride===!0&&ft!==null&&(ue=ft),Lt.layers.test(ut.layers)&&wn(Lt,$,ut,zt,ue,ae)}}function wn(w,$,ut,ft,tt,wt){w.onBeforeRender(C,$,ut,ft,tt,wt),w.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),tt.onBeforeRender(C,$,ut,ft,w,wt),tt.transparent===!0&&tt.side===fa&&tt.forceSinglePass===!1?(tt.side=mi,tt.needsUpdate=!0,C.renderBufferDirect(ut,$,ft,tt,w,wt),tt.side=Es,tt.needsUpdate=!0,C.renderBufferDirect(ut,$,ft,tt,w,wt),tt.side=fa):C.renderBufferDirect(ut,$,ft,tt,w,wt),w.onAfterRender(C,$,ut,ft,tt,wt)}function Dn(w,$,ut){$.isScene!==!0&&($=yt);const ft=Kt.get(w),tt=x.state.lights,wt=x.state.shadowsArray,Ot=tt.state.version,Lt=Bt.getParameters(w,tt.state,wt,$,ut),zt=Bt.getProgramCacheKey(Lt);let ae=ft.programs;ft.environment=w.isMeshStandardMaterial?$.environment:null,ft.fog=$.fog,ft.envMap=(w.isMeshStandardMaterial?J:E).get(w.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&w.envMap===null?$.environmentRotation:w.envMapRotation,ae===void 0&&(w.addEventListener("dispose",pe),ae=new Map,ft.programs=ae);let ue=ae.get(zt);if(ue!==void 0){if(ft.currentProgram===ue&&ft.lightsStateVersion===Ot)return bs(w,Lt),ue}else Lt.uniforms=Bt.getUniforms(w),w.onBeforeCompile(Lt,C),ue=Bt.acquireProgram(Lt,zt),ae.set(zt,ue),ft.uniforms=Lt.uniforms;const ie=ft.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ie.clippingPlanes=Ct.uniform),bs(w,Lt),ft.needsLights=Eo(w),ft.lightsStateVersion=Ot,ft.needsLights&&(ie.ambientLightColor.value=tt.state.ambient,ie.lightProbe.value=tt.state.probe,ie.directionalLights.value=tt.state.directional,ie.directionalLightShadows.value=tt.state.directionalShadow,ie.spotLights.value=tt.state.spot,ie.spotLightShadows.value=tt.state.spotShadow,ie.rectAreaLights.value=tt.state.rectArea,ie.ltc_1.value=tt.state.rectAreaLTC1,ie.ltc_2.value=tt.state.rectAreaLTC2,ie.pointLights.value=tt.state.point,ie.pointLightShadows.value=tt.state.pointShadow,ie.hemisphereLights.value=tt.state.hemi,ie.directionalShadowMap.value=tt.state.directionalShadowMap,ie.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ie.spotShadowMap.value=tt.state.spotShadowMap,ie.spotLightMatrix.value=tt.state.spotLightMatrix,ie.spotLightMap.value=tt.state.spotLightMap,ie.pointShadowMap.value=tt.state.pointShadowMap,ie.pointShadowMatrix.value=tt.state.pointShadowMatrix),ft.currentProgram=ue,ft.uniformsList=null,ue}function In(w){if(w.uniformsList===null){const $=w.currentProgram.getUniforms();w.uniformsList=Nu.seqWithValue($.seq,w.uniforms)}return w.uniformsList}function bs(w,$){const ut=Kt.get(w);ut.outputColorSpace=$.outputColorSpace,ut.batching=$.batching,ut.batchingColor=$.batchingColor,ut.instancing=$.instancing,ut.instancingColor=$.instancingColor,ut.instancingMorph=$.instancingMorph,ut.skinning=$.skinning,ut.morphTargets=$.morphTargets,ut.morphNormals=$.morphNormals,ut.morphColors=$.morphColors,ut.morphTargetsCount=$.morphTargetsCount,ut.numClippingPlanes=$.numClippingPlanes,ut.numIntersection=$.numClipIntersection,ut.vertexAlphas=$.vertexAlphas,ut.vertexTangents=$.vertexTangents,ut.toneMapping=$.toneMapping}function Hu(w,$,ut,ft,tt){$.isScene!==!0&&($=yt),O.resetTextureUnits();const wt=$.fog,Ot=ft.isMeshStandardMaterial?$.environment:null,Lt=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:yo,zt=(ft.isMeshStandardMaterial?J:E).get(ft.envMap||Ot),ae=ft.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ue=!!ut.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),ie=!!ut.morphAttributes.position,Le=!!ut.morphAttributes.normal,Ie=!!ut.morphAttributes.color;let $e=Ms;ft.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&($e=C.toneMapping);const Ze=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Te=Ze!==void 0?Ze.length:0,Jt=Kt.get(ft),sn=x.state.lights;if(W===!0&&(_t===!0||w!==b)){const Bn=w===b&&ft.id===R;Ct.setState(ft,w,Bn)}let we=!1;ft.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==sn.state.version||Jt.outputColorSpace!==Lt||tt.isBatchedMesh&&Jt.batching===!1||!tt.isBatchedMesh&&Jt.batching===!0||tt.isBatchedMesh&&Jt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Jt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Jt.instancing===!1||!tt.isInstancedMesh&&Jt.instancing===!0||tt.isSkinnedMesh&&Jt.skinning===!1||!tt.isSkinnedMesh&&Jt.skinning===!0||tt.isInstancedMesh&&Jt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Jt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Jt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Jt.instancingMorph===!1&&tt.morphTexture!==null||Jt.envMap!==zt||ft.fog===!0&&Jt.fog!==wt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Ct.numPlanes||Jt.numIntersection!==Ct.numIntersection)||Jt.vertexAlphas!==ae||Jt.vertexTangents!==ue||Jt.morphTargets!==ie||Jt.morphNormals!==Le||Jt.morphColors!==Ie||Jt.toneMapping!==$e||Jt.morphTargetsCount!==Te)&&(we=!0):(we=!0,Jt.__version=ft.version);let Nn=Jt.currentProgram;we===!0&&(Nn=Dn(ft,$,tt));let an=!1,qn=!1,Fa=!1;const Qe=Nn.getUniforms(),mn=Jt.uniforms;if(Et.useProgram(Nn.program)&&(an=!0,qn=!0,Fa=!0),ft.id!==R&&(R=ft.id,qn=!0),an||b!==w){Et.buffers.depth.getReversed()?(dt.copy(w.projectionMatrix),zE(dt),IE(dt),Qe.setValue(F,"projectionMatrix",dt)):Qe.setValue(F,"projectionMatrix",w.projectionMatrix),Qe.setValue(F,"viewMatrix",w.matrixWorldInverse);const Fn=Qe.map.cameraPosition;Fn!==void 0&&Fn.setValue(F,Vt.setFromMatrixPosition(w.matrixWorld)),Wt.logarithmicDepthBuffer&&Qe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Qe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,qn=!0,Fa=!0)}if(tt.isSkinnedMesh){Qe.setOptional(F,tt,"bindMatrix"),Qe.setOptional(F,tt,"bindMatrixInverse");const Bn=tt.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Qe.setValue(F,"boneTexture",Bn.boneTexture,O))}tt.isBatchedMesh&&(Qe.setOptional(F,tt,"batchingTexture"),Qe.setValue(F,"batchingTexture",tt._matricesTexture,O),Qe.setOptional(F,tt,"batchingIdTexture"),Qe.setValue(F,"batchingIdTexture",tt._indirectTexture,O),Qe.setOptional(F,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Qe.setValue(F,"batchingColorTexture",tt._colorsTexture,O));const Mn=ut.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&ne.update(tt,ut,Nn),(qn||Jt.receiveShadow!==tt.receiveShadow)&&(Jt.receiveShadow=tt.receiveShadow,Qe.setValue(F,"receiveShadow",tt.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(mn.envMap.value=zt,mn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&$.environment!==null&&(mn.envMapIntensity.value=$.environmentIntensity),qn&&(Qe.setValue(F,"toneMappingExposure",C.toneMappingExposure),Jt.needsLights&&Ul(mn,Fa),wt&&ft.fog===!0&&At.refreshFogUniforms(mn,wt),At.refreshMaterialUniforms(mn,ft,Z,ot,x.state.transmissionRenderTarget[w.id]),Nu.upload(F,In(Jt),mn,O)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Nu.upload(F,In(Jt),mn,O),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Qe.setValue(F,"center",tt.center),Qe.setValue(F,"modelViewMatrix",tt.modelViewMatrix),Qe.setValue(F,"normalMatrix",tt.normalMatrix),Qe.setValue(F,"modelMatrix",tt.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const Bn=ft.uniformsGroups;for(let Fn=0,ur=Bn.length;Fn<ur;Fn++){const ma=Bn[Fn];X.update(ma,Nn),X.bind(ma,Nn)}}return Nn}function Ul(w,$){w.ambientLightColor.needsUpdate=$,w.lightProbe.needsUpdate=$,w.directionalLights.needsUpdate=$,w.directionalLightShadows.needsUpdate=$,w.pointLights.needsUpdate=$,w.pointLightShadows.needsUpdate=$,w.spotLights.needsUpdate=$,w.spotLightShadows.needsUpdate=$,w.rectAreaLights.needsUpdate=$,w.hemisphereLights.needsUpdate=$}function Eo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(w,$,ut){const ft=Kt.get(w);ft.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),Kt.get(w.texture).__webglTexture=$,Kt.get(w.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:ut,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,$){const ut=Kt.get(w);ut.__webglFramebuffer=$,ut.__useDefaultFramebuffer=$===void 0};const As=F.createFramebuffer();this.setRenderTarget=function(w,$=0,ut=0){B=w,P=$,U=ut;let ft=!0,tt=null,wt=!1,Ot=!1;if(w){const zt=Kt.get(w);if(zt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(F.FRAMEBUFFER,null),ft=!1;else if(zt.__webglFramebuffer===void 0)O.setupRenderTarget(w);else if(zt.__hasExternalTextures)O.rebindTextures(w,Kt.get(w.texture).__webglTexture,Kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ie=w.depthTexture;if(zt.__boundDepthTexture!==ie){if(ie!==null&&Kt.has(ie)&&(w.width!==ie.image.width||w.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(w)}}const ae=w.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Ot=!0);const ue=Kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ue[$])?tt=ue[$][ut]:tt=ue[$],wt=!0):w.samples>0&&O.useMultisampledRTT(w)===!1?tt=Kt.get(w).__webglMultisampledFramebuffer:Array.isArray(ue)?tt=ue[ut]:tt=ue,H.copy(w.viewport),it.copy(w.scissor),st=w.scissorTest}else H.copy(Nt).multiplyScalar(Z).floor(),it.copy(ee).multiplyScalar(Z).floor(),st=ye;if(ut!==0&&(tt=As),Et.bindFramebuffer(F.FRAMEBUFFER,tt)&&ft&&Et.drawBuffers(w,tt),Et.viewport(H),Et.scissor(it),Et.setScissorTest(st),wt){const zt=Kt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,zt.__webglTexture,ut)}else if(Ot){const zt=Kt.get(w.texture),ae=$;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.__webglTexture,ut,ae)}else if(w!==null&&ut!==0){const zt=Kt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,zt.__webglTexture,ut)}R=-1},this.readRenderTargetPixels=function(w,$,ut,ft,tt,wt,Ot){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Lt){Et.bindFramebuffer(F.FRAMEBUFFER,Lt);try{const zt=w.texture,ae=zt.format,ue=zt.type;if(!Wt.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=w.width-ft&&ut>=0&&ut<=w.height-tt&&F.readPixels($,ut,ft,tt,de.convert(ae),de.convert(ue),wt)}finally{const zt=B!==null?Kt.get(B).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(w,$,ut,ft,tt,wt,Ot){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Lt)if($>=0&&$<=w.width-ft&&ut>=0&&ut<=w.height-tt){Et.bindFramebuffer(F.FRAMEBUFFER,Lt);const zt=w.texture,ae=zt.format,ue=zt.type;if(!Wt.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ie),F.bufferData(F.PIXEL_PACK_BUFFER,wt.byteLength,F.STREAM_READ),F.readPixels($,ut,ft,tt,de.convert(ae),de.convert(ue),0);const Le=B!==null?Kt.get(B).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,Le);const Ie=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await PE(F,Ie,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ie),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,wt),F.deleteBuffer(ie),F.deleteSync(Ie),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,$=null,ut=0){const ft=Math.pow(2,-ut),tt=Math.floor(w.image.width*ft),wt=Math.floor(w.image.height*ft),Ot=$!==null?$.x:0,Lt=$!==null?$.y:0;O.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,ut,0,0,Ot,Lt,tt,wt),Et.unbindTexture()};const Vu=F.createFramebuffer(),Ll=F.createFramebuffer();this.copyTextureToTexture=function(w,$,ut=null,ft=null,tt=0,wt=null){wt===null&&(tt!==0?(Du("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=tt,tt=0):wt=0);let Ot,Lt,zt,ae,ue,ie,Le,Ie,$e;const Ze=w.isCompressedTexture?w.mipmaps[wt]:w.image;if(ut!==null)Ot=ut.max.x-ut.min.x,Lt=ut.max.y-ut.min.y,zt=ut.isBox3?ut.max.z-ut.min.z:1,ae=ut.min.x,ue=ut.min.y,ie=ut.isBox3?ut.min.z:0;else{const Mn=Math.pow(2,-tt);Ot=Math.floor(Ze.width*Mn),Lt=Math.floor(Ze.height*Mn),w.isDataArrayTexture?zt=Ze.depth:w.isData3DTexture?zt=Math.floor(Ze.depth*Mn):zt=1,ae=0,ue=0,ie=0}ft!==null?(Le=ft.x,Ie=ft.y,$e=ft.z):(Le=0,Ie=0,$e=0);const Te=de.convert($.format),Jt=de.convert($.type);let sn;$.isData3DTexture?(O.setTexture3D($,0),sn=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(O.setTexture2DArray($,0),sn=F.TEXTURE_2D_ARRAY):(O.setTexture2D($,0),sn=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);const we=F.getParameter(F.UNPACK_ROW_LENGTH),Nn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),an=F.getParameter(F.UNPACK_SKIP_PIXELS),qn=F.getParameter(F.UNPACK_SKIP_ROWS),Fa=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ze.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ze.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ae),F.pixelStorei(F.UNPACK_SKIP_ROWS,ue),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ie);const Qe=w.isDataArrayTexture||w.isData3DTexture,mn=$.isDataArrayTexture||$.isData3DTexture;if(w.isDepthTexture){const Mn=Kt.get(w),Bn=Kt.get($),Fn=Kt.get(Mn.__renderTarget),ur=Kt.get(Bn.__renderTarget);Et.bindFramebuffer(F.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,ur.__webglFramebuffer);for(let ma=0;ma<zt;ma++)Qe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.get(w).__webglTexture,tt,ie+ma),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.get($).__webglTexture,wt,$e+ma)),F.blitFramebuffer(ae,ue,Ot,Lt,Le,Ie,Ot,Lt,F.DEPTH_BUFFER_BIT,F.NEAREST);Et.bindFramebuffer(F.READ_FRAMEBUFFER,null),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(tt!==0||w.isRenderTargetTexture||Kt.has(w)){const Mn=Kt.get(w),Bn=Kt.get($);Et.bindFramebuffer(F.READ_FRAMEBUFFER,Vu),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ll);for(let Fn=0;Fn<zt;Fn++)Qe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Mn.__webglTexture,tt,ie+Fn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mn.__webglTexture,tt),mn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bn.__webglTexture,wt,$e+Fn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Bn.__webglTexture,wt),tt!==0?F.blitFramebuffer(ae,ue,Ot,Lt,Le,Ie,Ot,Lt,F.COLOR_BUFFER_BIT,F.NEAREST):mn?F.copyTexSubImage3D(sn,wt,Le,Ie,$e+Fn,ae,ue,Ot,Lt):F.copyTexSubImage2D(sn,wt,Le,Ie,ae,ue,Ot,Lt);Et.bindFramebuffer(F.READ_FRAMEBUFFER,null),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else mn?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(sn,wt,Le,Ie,$e,Ot,Lt,zt,Te,Jt,Ze.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(sn,wt,Le,Ie,$e,Ot,Lt,zt,Te,Ze.data):F.texSubImage3D(sn,wt,Le,Ie,$e,Ot,Lt,zt,Te,Jt,Ze):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,wt,Le,Ie,Ot,Lt,Te,Jt,Ze.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,wt,Le,Ie,Ze.width,Ze.height,Te,Ze.data):F.texSubImage2D(F.TEXTURE_2D,wt,Le,Ie,Ot,Lt,Te,Jt,Ze);F.pixelStorei(F.UNPACK_ROW_LENGTH,we),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Nn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,an),F.pixelStorei(F.UNPACK_SKIP_ROWS,qn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Fa),wt===0&&$.generateMipmaps&&F.generateMipmap(sn),Et.unbindTexture()},this.copyTextureToTexture3D=function(w,$,ut=null,ft=null,tt=0){return Du('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,$,ut,ft,tt)},this.initRenderTarget=function(w){Kt.get(w).__webglFramebuffer===void 0&&O.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?O.setTextureCube(w,0):w.isData3DTexture?O.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?O.setTexture2DArray(w,0):O.setTexture2D(w,0),Et.unbindTexture()},this.resetState=function(){P=0,U=0,B=null,Et.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return za}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Fe._getUnpackColorSpace()}}const Nx={type:"change"},im={type:"start"},py={type:"end"},Mu=new Kp,Ux=new vs,sC=Math.cos(70*LE.DEG2RAD),Tn=new nt,di=2*Math.PI,Ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kd=1e-6;class rC extends ST{constructor(e,i=null){super(e,i),this.state=Ke.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:po.ROTATE,MIDDLE:po.DOLLY,RIGHT:po.PAN},this.touches={ONE:fo.ROTATE,TWO:fo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new or,this._lastTargetPosition=new nt,this._quat=new or().setFromUnitVectors(e.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sx,this._sphericalDelta=new sx,this._scale=1,this._panOffset=new nt,this._rotateStart=new fe,this._rotateEnd=new fe,this._rotateDelta=new fe,this._panStart=new fe,this._panEnd=new fe,this._panDelta=new fe,this._dollyStart=new fe,this._dollyEnd=new fe,this._dollyDelta=new fe,this._dollyDirection=new nt,this._mouse=new fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=lC.bind(this),this._onPointerDown=oC.bind(this),this._onPointerUp=cC.bind(this),this._onContextMenu=gC.bind(this),this._onMouseWheel=hC.bind(this),this._onKeyDown=dC.bind(this),this._onTouchStart=pC.bind(this),this._onTouchMove=mC.bind(this),this._onMouseDown=uC.bind(this),this._onMouseMove=fC.bind(this),this._interceptControlDown=_C.bind(this),this._interceptControlUp=vC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nx),this.update(),this.state=Ke.NONE}update(e=null){const i=this.object.position;Tn.copy(i).sub(this.target),Tn.applyQuaternion(this._quat),this._spherical.setFromVector3(Tn),this.autoRotate&&this.state===Ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,c=this.maxAzimuthAngle;isFinite(r)&&isFinite(c)&&(r<-Math.PI?r+=di:r>Math.PI&&(r-=di),c<-Math.PI?c+=di:c>Math.PI&&(c-=di),r<=c?this._spherical.theta=Math.max(r,Math.min(c,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+c)/2?Math.max(r,this._spherical.theta):Math.min(c,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(Tn.setFromSpherical(this._spherical),Tn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=Tn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new nt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const _=new nt(this._mouse.x,this._mouse.y,0);_.unproject(this.object),this.object.position.sub(_).add(d),this.object.updateMatrixWorld(),h=Tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Mu.origin.copy(this.object.position),Mu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mu.direction))<sC?this.object.lookAt(this.target):(Ux.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mu.intersectPlane(Ux,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Kd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kd||this._lastTargetPosition.distanceToSquared(this.target)>Kd?(this.dispatchEvent(Nx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?di/60*this.autoRotateSpeed*e:di/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){Tn.setFromMatrixColumn(i,0),Tn.multiplyScalar(-e),this._panOffset.add(Tn)}_panUp(e,i){this.screenSpacePanning===!0?Tn.setFromMatrixColumn(i,1):(Tn.setFromMatrixColumn(i,0),Tn.crossVectors(this.object.up,Tn)),Tn.multiplyScalar(e),this._panOffset.add(Tn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const c=this.object.position;Tn.copy(c).sub(this.target);let f=Tn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),c=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=c/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(di*this._rotateDelta.x/i.clientHeight),this._rotateUp(di*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._rotateStart.set(r,c)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panStart.set(r,c)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),c=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(c,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(di*this._rotateDelta.x/i.clientHeight),this._rotateUp(di*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panEnd.set(r,c)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new fe,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function oC(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function lC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function cC(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(py),this.state=Ke.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function uC(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case po.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ke.DOLLY;break;case po.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ke.ROTATE}break;case po.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ke.PAN}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(im)}function fC(o){switch(this.state){case Ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function hC(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ke.NONE||(o.preventDefault(),this.dispatchEvent(im),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(py))}function dC(o){this.enabled!==!1&&this._handleKeyDown(o)}function pC(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case fo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ke.TOUCH_ROTATE;break;case fo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ke.TOUCH_PAN;break;default:this.state=Ke.NONE}break;case 2:switch(this.touches.TWO){case fo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ke.TOUCH_DOLLY_PAN;break;case fo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ke.TOUCH_DOLLY_ROTATE;break;default:this.state=Ke.NONE}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(im)}function mC(o){switch(this._trackPointer(o),this.state){case Ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ke.NONE}}function gC(o){this.enabled!==!1&&o.preventDefault()}function _C(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vC(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ir={sports:{label:"Khu Thể thao",color:"#10b981"},"admin-a":{label:"Hiệu bộ · Tòa H & Khu A",color:"#6366f1"},"academic-b":{label:"Giảng đường B & Lab",color:"#0ea5e9"},dorm:{label:"KTX Việt - Hàn",color:"#f59e0b"}},Zd={"it-infra":"Hạ tầng CNTT & Server","hvac-power":"Điện năng & Điều hòa","lab-equipment":"Thiết bị Lab & IoT","smart-classroom":"Phòng học thông minh","sports-facility":"Hạ tầng Thể thao","dorm-utility":"Tiện ích Ký túc xá"},Fi=[{id:"vku-mini-football",code:"SAN-BONG-MINI",name:"Sân Bóng Đá Mini Việt Hàn",shortLabel:"Sân Bóng Mini",zone:"sports",floors:1,center:[-34,-81],topY:2.2,description:"Cụm sân cỏ nhân tạo & hệ thống chiếu sáng thông minh phía Tây Bắc."},{id:"vku-tennis",code:"SAN-TENNIS",name:"Sân Tennis Việt Hàn",shortLabel:"Sân Tennis",zone:"sports",floors:1,center:[-34,-56],topY:2.2,description:"Sân tennis tiêu chuẩn với hệ thống đèn pha LED & kiểm soát ra vào."},{id:"vku-athletic-field",code:"SAN-VD",name:"Sân Vận Động & Đường Chạy (Athletic Field)",shortLabel:"Athletic Field",zone:"sports",floors:1,center:[0,-68],topY:4.5,description:"Sân vận động trung tâm đường chạy Tartan 8 làn và trụ đèn cao áp."},{id:"vku-office-k",code:"KHU-K",name:"Khu Hiệu Bộ & Văn Phòng (Khu K)",shortLabel:"Khu K · VP",zone:"admin-a",floors:4,center:[-33,-29],topY:9.5,description:"Khối văn phòng hành chính, phòng họp điều hành và tiếp nhận sinh viên."},{id:"vku-hall-h",code:"TOA-H",name:"Tòa Trung Tâm Hình Chữ H (Hội trường & ĐH CNTT)",shortLabel:"Tòa H · Trung tâm",zone:"admin-a",floors:5,center:[-2,-26],topY:11.5,description:"Công trình biểu tượng chữ H: Hội trường lớn, Phòng Truyền thống & Điều hành."},{id:"vku-building-a",code:"KHU-A",name:"Giảng Đường Khu A (ĐH CNTT & TT Việt-Hàn)",shortLabel:"Giảng đường Khu A",zone:"admin-a",floors:5,center:[28,-28],topY:11.5,description:"Ba dãy giảng đường Khu A phục vụ đào tạo CNTT, AI và Truyền thông."},{id:"vku-service",code:"DICH-VU",name:"Khu Dịch Vụ & Căng Tin",shortLabel:"Khu Dịch vụ",zone:"academic-b",floors:2,center:[-33,-1],topY:5.5,description:"Không gian dịch vụ sinh viên, thư quán và trạm nạp năng lượng mặt trời."},{id:"vku-lab-cd",code:"LAB-CD",name:"Khu Thực Hành & Phòng Lab (Khu C/D)",shortLabel:"Khu Lab C/D",zone:"academic-b",floors:4,center:[-34,24],topY:9.5,description:"Tổ hợp phòng lab AI, IoT, Vi mạch bán dẫn & hệ thống điều hòa chính xác."},{id:"vku-building-b",code:"KHU-B",name:"Giảng Đường B - Khu K",shortLabel:"Giảng đường B",zone:"academic-b",floors:4,center:[16,19],topY:9.8,description:"Cụm giảng đường liên thông 2 dãy cánh dài trung tâm khuôn viên."},{id:"vku-building-b3",code:"HOC-LIEU-B3",name:"Trung Tâm Học Liệu & Data Center (B3)",shortLabel:"Học liệu & DC",zone:"academic-b",floors:4,center:[30,35],topY:9.2,description:"Trung tâm dữ liệu VKU, tủ rack lõi & hệ thống lưu trữ học liệu số."},{id:"vku-ktx",code:"KTX-VKU",name:"Cụm Ký Túc Xá Việt - Hàn | VKU",shortLabel:"KTX Việt - Hàn",zone:"dorm",floors:5,center:[-16,72],topY:10.5,description:"Bốn khối nhà KTX sinh viên với hệ thống điện, nước nóng NLMT & Wi-Fi 6."}];function xC(o,e){return[Number((108.2524+o*18e-6).toFixed(6)),Number((15.9753-e*18e-6).toFixed(6))]}function Sn(o,e,i,r,c,f,h,d,p,_,v=[0,0,0]){const m=Fi.find(N=>N.id===i)??Fi[0],y=Number((m.center[0]+v[0]).toFixed(2)),M=Number((m.topY+3.2+v[1]).toFixed(2)),A=Number((m.center[1]+v[2]).toFixed(2));return{asset_code:o,name:e,building_id:m.id,zone:m.zone,category:r,status:c,value_vnd:f,manager:h,floor:d,last_inspected:p,telemetry:_,position_3d:[y,M,A],geometry:{type:"Point",coordinates:xC(y,A)}}}Sn("VKU-AST-001","Cụm đèn pha LED Sân bóng Mini 24kW","vku-mini-football","sports-facility","operational",42e7,"Ban Quản trị Cơ sở Vật chất","Ngoài trời","2026-12-01",{powerKw:18.4,tempC:31.2,uptimePct:99.6},[-2,0,0]),Sn("VKU-AST-002","Cảm biến kiểm soát vé & Đèn sân Tennis","vku-tennis","sports-facility","operational",265e6,"Trung tâm Thể chất VKU","Ngoài trời","2026-11-28",{powerKw:9.2,tempC:29.8,uptimePct:99.1},[2,0,1]),Sn("VKU-AST-003","Trạm đèn cao áp & Bảng điểm điện tử SVĐ","vku-athletic-field","sports-facility","operational",145e7,"Ban Quản trị Cơ sở Vật chất","Khán đài chính","2026-12-03",{powerKw:36.5,tempC:30.4,uptimePct:99.8},[0,1,-2]),Sn("VKU-AST-004","Cổng từ & Barrier nhận diện biển số Khu K","vku-office-k","it-infra","operational",58e7,"Phòng Hành chính Tổng hợp","Tầng 1","2026-12-02",{powerKw:4.1,tempC:27.6,uptimePct:99.9},[-3,0,-4]),Sn("VKU-AST-005","Hệ thống Chiller trung tâm Khu Hiệu Bộ","vku-office-k","hvac-power","maintenance",192e7,"Tổ Cơ điện Lạnh VKU","Tầng mái","2026-12-04",{powerKw:42,tempC:38.5,uptimePct:94.2},[3,.5,4]),Sn("VKU-AST-006","Hệ thống Màn hình LED P2.5 & Âm thanh Hội trường H","vku-hall-h","smart-classroom","operational",268e7,"Trung tâm Truyền thông & Sự kiện","Tầng 2 · Hội trường","2026-12-03",{powerKw:22.8,tempC:25.1,uptimePct:99.7},[-5,.5,-2]),Sn("VKU-AST-007","Trạm điện mặt trời áp mái Tòa H (120 kWp)","vku-hall-h","hvac-power","operational",175e7,"Ban Quản trị Cơ sở Vật chất","Tầng mái Tòa H","2026-12-04",{powerKw:84.3,tempC:33,uptimePct:99.5},[6,1.2,2]),Sn("VKU-AST-008","Cụm 18 Phòng học thông minh & Camera AI Khu A1","vku-building-a","smart-classroom","operational",342e7,"Khoa Khoa học Máy tính","Tầng 2-4 · A1","2026-12-01",{powerKw:29.4,tempC:24.8,uptimePct:99.9},[-6,0,-7]),Sn("VKU-AST-009","Tủ phân phối điện thông minh & UPS Khu A3","vku-building-a","hvac-power","warning",98e7,"Tổ Cơ điện Lạnh VKU","Tầng 1 · A3","2026-12-04",{powerKw:54.6,tempC:44.1,uptimePct:96.4},[6,0,7]),Sn("VKU-AST-010","Hệ thống Access Point Wi-Fi 6 Dense · Khu A2","vku-building-a","it-infra","operational",76e7,"Trung tâm Hạ tầng CNTT","Toàn bộ 5 tầng","2026-11-30",{powerKw:6.8,tempC:28.4,uptimePct:99.95},[0,.5,0]),Sn("VKU-AST-011","Cụm POS & Bơm tăng áp nước sạch Khu Dịch vụ","vku-service","dorm-utility","operational",31e7,"Trung tâm Phục vụ Sinh viên","Tầng 1","2026-11-29",{powerKw:7.5,tempC:29,uptimePct:98.9},[0,0,0]),Sn("VKU-AST-012","Phòng Lab Vi mạch Bán dẫn & FPGA CleanBench","vku-lab-cd","lab-equipment","operational",685e7,"Viện eSTI & Khoa KTMT","Tầng 3 · Khu C","2026-12-04",{powerKw:31.2,tempC:21.4,uptimePct:99.8},[-1,.5,-7]),Sn("VKU-AST-013","Cluster GPU AI Training Node (4× A100) · Lab AI","vku-lab-cd","lab-equipment","operational",45e8,"VKU AI & Robotics Lab","Tầng 2 · Khu D","2026-12-04",{powerKw:38.9,tempC:35.2,uptimePct:99.6},[2,0,7]),Sn("VKU-AST-014","Hệ thống Cảm biến Quan trắc IoT & PCCC Khu Lab","vku-lab-cd","hvac-power","maintenance",64e7,"Tổ An toàn & Kỹ thuật","Tầng 1-4","2026-12-03",{powerKw:3.4,tempC:27.1,uptimePct:95.8},[-3,0,1]),Sn("VKU-AST-015",'Bảng tương tác thông minh 86" (24 phòng) · Nhà B1',"vku-building-b","smart-classroom","operational",312e7,"Phòng Đào tạo & Công tác SV","Tầng 1-4 · B1","2026-12-02",{powerKw:24,tempC:25.5,uptimePct:99.4},[-12,.4,-5]),Sn("VKU-AST-016","Máy biến áp & Trạm ATS Dự phòng Giảng đường B","vku-building-b","hvac-power","operational",215e7,"Tổ Cơ điện Lạnh VKU","Trạm kỹ thuật B2","2026-12-01",{powerKw:68.4,tempC:36.1,uptimePct:99.9},[12,.4,5]),Sn("VKU-AST-017","Core Switch Cisco Nexus & Tủ Rack Server VKU","vku-building-b3","it-infra","operational",54e8,"Trung tâm Học liệu & CNTT","Phòng Server · B3","2026-12-04",{powerKw:41.7,tempC:19.6,uptimePct:99.99},[-4,.6,0]),Sn("VKU-AST-018","Cổng mượn trả sách RFID & Kiosk Học liệu số","vku-building-b3","smart-classroom","operational",89e7,"Thư viện Trung tâm VKU","Tầng 1 · B3","2026-11-27",{powerKw:5.1,tempC:24.3,uptimePct:99.3},[6,0,0]),Sn("VKU-AST-019","Bồn nước nóng NLMT & Công tơ thông minh KTX K1-K2","vku-ktx","dorm-utility","operational",134e7,"Ban Quản lý KTX Việt - Hàn","Tầng mái K1 · K2","2026-12-02",{powerKw:19.8,tempC:48.2,uptimePct:99.2},[-6,.5,-8]),Sn("VKU-AST-020","Tủ điện nhánh & Cảm biến khói KTX K3-K4","vku-ktx","dorm-utility","warning",92e7,"Ban Quản lý KTX Việt - Hàn","Tầng 3 · K3-K4","2026-12-04",{powerKw:33.4,tempC:41.8,uptimePct:97.1},[8,.5,9]);const Lx=[{id:"overview",label:"Toàn cảnh VKU",position:[104,92,114],target:[-2,0,-2]},{id:"sports",label:"Khu Thể thao",position:[38,42,-16],target:[-8,1,-68]},{id:"admin-a",label:"Tòa H & Khu A",position:[44,38,18],target:[4,4,-26]},{id:"academic-b",label:"Giảng đường B & Lab",position:[46,40,62],target:[0,3,22]},{id:"dorm",label:"KTX Việt - Hàn",position:[36,36,114],target:[-15,3,72]},{id:"top",label:"Góc nhìn Map",position:[0,205,16],target:[0,0,-4]}],yC={operational:1096065,maintenance:16096779,warning:16007006};function Ii(o,e,i,r,c){const f=document.createElement("canvas");f.width=256,f.height=256;const h=f.getContext("2d");h.fillStyle=o,h.fillRect(0,0,256,256);const d=256/Math.max(r,2),p=256/Math.max(c,4);for(let v=0;v<r;v+=1){h.fillStyle="rgba(15, 23, 42, 0.08)",h.fillRect(0,v*d,256,3);for(let m=0;m<c;m+=1){const y=i&&((v*7+m*13)%5===0||(v+m)%4===1);h.fillStyle=y?i:e,h.fillRect(m*p+4,v*d+d*.24,p-8,d*.56)}}const _=new sy(f);return _.colorSpace=pi,_.wrapS=Uu,_.wrapT=ys,_}function Qd(o){const e=document.createElement("canvas");e.width=512,e.height=768;const i=e.getContext("2d");if(o==="athletic"){i.fillStyle="#c85a3c",i.fillRect(0,0,512,768);for(let c=0;c<6;c+=1){i.strokeStyle=c===0||c===5?"#f8fafc":"rgba(255,255,255,0.45)",i.lineWidth=c===0||c===5?4:2;const f=26+c*16;i.beginPath(),i.roundRect(f,f,512-f*2,768-f*2,180-c*14),i.stroke()}i.fillStyle="#16a34a",i.beginPath(),i.roundRect(118,118,276,532,95),i.fill(),i.fillStyle="#15803d";for(let c=140;c<620;c+=56)i.fillRect(142,c,228,28);i.strokeStyle="#ffffff",i.lineWidth=4,i.strokeRect(148,164,216,440),i.beginPath(),i.moveTo(148,384),i.lineTo(364,384),i.stroke(),i.beginPath(),i.arc(256,384,42,0,Math.PI*2),i.stroke()}else if(o==="mini"){i.fillStyle="#16a34a",i.fillRect(0,0,512,768),i.fillStyle="#15803d";for(let c=0;c<768;c+=64)i.fillRect(0,c,512,32);i.strokeStyle="#ffffff",i.lineWidth=6,i.strokeRect(28,28,456,712),i.beginPath(),i.moveTo(28,384),i.lineTo(484,384),i.stroke(),i.beginPath(),i.arc(256,384,58,0,Math.PI*2),i.stroke(),i.strokeRect(156,28,200,96),i.strokeRect(156,644,200,96)}else i.fillStyle="#22c55e",i.fillRect(0,0,512,768),i.fillStyle="#0284c7",i.fillRect(72,96,368,576),i.strokeStyle="#ffffff",i.lineWidth=5,i.strokeRect(72,96,368,576),i.strokeRect(116,96,280,576),i.beginPath(),i.moveTo(72,384),i.lineTo(440,384),i.moveTo(116,232),i.lineTo(396,232),i.moveTo(116,536),i.lineTo(396,536),i.moveTo(256,232),i.lineTo(256,536),i.stroke();const r=new sy(e);return r.colorSpace=pi,r}function SC({assets:o,selectedAssetId:e,selectedBuildingId:i,preset:r,theme:c,showLabels:f,onSelectAsset:h,onSelectBuilding:d}){const p=oe.useRef(null),[_,v]=oe.useState([]),[m,y]=oe.useState(null),M=oe.useRef(e);M.current=e;const A=oe.useRef(i);A.current=i;const N=oe.useRef(h);N.current=h;const S=oe.useRef(d);S.current=d;const x=oe.useRef(f);x.current=f;const L=oe.useRef(null),z=oe.useMemo(()=>{const P=new Map;for(const U of o)P.set(U.building_id,(P.get(U.building_id)??0)+1);return P},[o]),C=oe.useRef(z);C.current=z,oe.useEffect(()=>{const P=p.current;if(!P)return;const U=new lT,B=new Bi(42,Math.max(P.clientWidth,1)/Math.max(P.clientHeight,1),.5,600);B.position.set(...r.position);const R=new aC({antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});R.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),R.setSize(P.clientWidth,P.clientHeight),R.shadowMap.enabled=!0,R.shadowMap.type=zx,R.toneMapping=Bx,R.toneMappingExposure=1.08,P.innerHTML="",P.appendChild(R.domElement);const b=new rC(B,R.domElement);b.enableDamping=!0,b.dampingFactor=.07,b.maxPolarAngle=Math.PI/2-.04,b.minDistance=18,b.maxDistance=260,b.target.set(...r.target),b.update();const H=new mT(16317180,13358561,.9);U.add(H);const it=new ex(16776171,1.55);it.position.set(72,115,58),it.castShadow=!0,it.shadow.mapSize.set(2048,2048),it.shadow.camera.near=20,it.shadow.camera.far=320;const st=115;it.shadow.camera.left=-st,it.shadow.camera.right=st,it.shadow.camera.top=st,it.shadow.camera.bottom=-st,it.shadow.bias=-5e-4,U.add(it);const mt=new ex(9684477,.45);mt.position.set(-70,50,-80),U.add(mt);const gt=new ln(132,1.2,224),j=new Qn({color:15857145,roughness:.95}),ot=new Ue(gt,j);ot.position.set(0,-.6,0),ot.receiveShadow=!0,U.add(ot);const Z=new Ue(new Nl(520,520),new Qn({color:14870768,roughness:1}));Z.rotation.x=-Math.PI/2,Z.position.y=-1.25,Z.receiveShadow=!0,U.add(Z);const Mt=new Qn({color:11978713,roughness:.88}),Tt=new Jn,Nt=(ht,bt,Yt,$t)=>{const _e=new Ue(new ln(Yt,.16,$t),Mt);_e.position.set(ht,.08,bt),_e.receiveShadow=!0,Tt.add(_e)};Nt(-47,-5,4.2,166),Nt(47,-2,4.2,162),Nt(-32,-91,32,3.8),Nt(32,-91,32,3.8),Nt(-20,-76,3.4,32),Nt(20,-70,3.4,46),Nt(-34,-71,26,3),Nt(0,-45,96,4.2),Nt(-16,0,4.2,92),Nt(14,-29,3.2,32),Nt(29,-31,32,3),Nt(0,-13,98,4.4),Nt(0,7,94,3.8),Nt(16,29,62,3),Nt(0,44,96,4),Nt(-20,51,3.2,14),Nt(-15,57,13,3),Nt(10,56,3.2,24),Nt(-2,94,72,4.4),Nt(-42,84,14,4.2);const ee=new Ue(new ln(18,.16,4.2),Mt);ee.position.set(-42,.08,86),ee.rotation.y=-.7,Tt.add(ee);const ye=new Ue(new ln(22,.16,4.2),Mt);ye.position.set(39,.08,85),ye.rotation.y=.68,Tt.add(ye),U.add(Tt);const D=new Qn({color:13761253,roughness:.95}),W=(ht,bt,Yt,$t)=>{const _e=new Ue(new ln(Yt,.08,$t),D);_e.position.set(ht,.04,bt),_e.receiveShadow=!0,U.add(_e)};W(29,-68,12,38),W(30,-3,28,14),W(-2,-3,24,14),W(26,68,28,32);const _t=Ii("#ede9d8","#64748b",null,5,10),dt=Ii("#e2e8f0","#475569",null,5,12),Rt=Ii("#e5e7eb","#0284c7",null,4,8),Vt=Ii("#f1f5f9","#475569",null,5,12),Dt=new Qn({color:16317180,roughness:.7}),yt=new Qn({color:3359061,roughness:.65}),It=new Qn({color:3718648,roughness:.18,metalness:.35,transparent:!0,opacity:.82}),se=new Qn({color:1981066,roughness:.25,metalness:.6}),F=new Map,Ge=[],le=new Map,Wt=(ht,bt,Yt,$t)=>{bt.userData={buildingId:ht},F.set(ht,bt),U.add(bt),bt.traverse(Ce=>{Ce instanceof Ue&&(Ce.userData.buildingId=ht,Ce.castShadow=!0,Ce.receiveShadow=!0,Ge.push(Ce))});const _e=Fi.find(Ce=>Ce.id===ht);if(_e){const Ce=new Ue(new ln(Yt+2.2,.18,$t+2.2),new er({color:ir[_e.zone].color,transparent:!0,opacity:0}));Ce.position.set(_e.center[0],.12,_e.center[1]),U.add(Ce),le.set(ht,Ce)}},Et=(ht,bt,Yt,$t,_e,Ce,ri=Dt,Yn=!1)=>{const ti=new Jn,Cn=new Qn({map:Ce,roughness:.72}),wn=new Ue(new ln(Yt,$t,_e),[Cn,Cn,ri,Cn,Cn,Cn]);wn.position.set(ht,$t/2,bt),ti.add(wn);const Dn=new Ue(new ln(Yt+.35,.45,_e+.35),yt);if(Dn.position.set(ht,$t+.1,bt),ti.add(Dn),Yn){const In=new Ue(new ln(Yt*.62,.25,_e*.48),se);In.position.set(ht,$t+.45,bt),In.rotation.x=.14,ti.add(In)}return ti};{const ht=new Jn,bt=Qd("athletic"),Yt=new Qn({map:bt,roughness:.85}),$t=new Ue(new ln(30,.35,42),Yt);$t.position.set(0,.18,-68),ht.add($t);for(const[_e,Ce]of[[-14,-84],[14,-84],[-14,-52],[14,-52]]){const ri=new Ue(new Ml(.22,.32,9.5,8),yt);ri.position.set(_e,4.75,Ce),ht.add(ri);const Yn=new Ue(new ln(1.6,.8,.6),new er({color:16707722}));Yn.position.set(_e,9.6,Ce),ht.add(Yn)}Wt("vku-athletic-field",ht,31,43)}{const ht=new Jn,bt=new Qn({map:Qd("mini"),roughness:.88}),Yt=new Ue(new ln(19,.3,18),bt);Yt.position.set(-34,.16,-81),ht.add(Yt),Wt("vku-mini-football",ht,20,19)}{const ht=new Jn,bt=new Qn({map:Qd("tennis"),roughness:.85}),Yt=new Ue(new ln(19,.3,14),bt);Yt.position.set(-34,.16,-56),ht.add(Yt);const $t=new Ue(new ln(11,.85,.18),Dt);$t.position.set(-34,.65,-56),ht.add($t),Wt("vku-tennis",ht,20,15)}{const ht=Et(-33,-29,17,9.2,23,_t,Dt,!0);Wt("vku-office-k",ht,18,24)}{const ht=new Jn;ht.add(Et(-2,-31.5,22,10.6,5.2,_t,Dt,!0)),ht.add(Et(-2,-20.5,22,10.6,5.2,_t,Dt,!0)),ht.add(Et(-2,-26,7.2,8.8,7.2,Rt,yt,!1));const bt=new Ue(new ln(7.6,4.2,6.2),It);bt.position.set(-2,6.2,-26),ht.add(bt),Wt("vku-hall-h",ht,23,18)}{const ht=new Jn;ht.add(Et(29,-37.5,26,6.5,4.6,dt,Dt,!1)),ht.add(Et(29,-24.5,26,11,5.6,dt,Dt,!0)),ht.add(Et(29,-17.5,26,11,5.6,dt,Dt,!0));const bt=new Ue(new ln(4.2,9.4,24),It);bt.position.set(41,4.7,-27),ht.add(bt),Wt("vku-building-a",ht,28,25)}{const ht=new Jn;ht.add(Et(-29,-1,13,5.2,5.4,dt,yt,!1)),ht.add(Et(-37,0,5.5,4.8,9.2,dt,yt,!1)),Wt("vku-service",ht,19,11)}{const ht=new Jn;ht.add(Et(-34,15,14,9,5.5,Rt,yt,!0)),ht.add(Et(-38,25,6.2,9.4,21,Rt,yt,!1)),ht.add(Et(-29,32,13,8.2,6,Rt,yt,!0)),Wt("vku-lab-cd",ht,17,29)}{const ht=new Jn;ht.add(Et(14,13,46,9.4,4.8,dt,Dt,!0)),ht.add(Et(14,23,46,9.4,4.8,dt,Dt,!0));for(const bt of[-3,10,21,32]){const Yt=Et(bt,18,4.4,8.2,6.2,Rt,yt,!1);ht.add(Yt)}Wt("vku-building-b",ht,47,16)}{const ht=Et(30,35,25,8.8,6.4,Rt,yt,!0),bt=new Ue(new ln(6,7.6,6.8),It);bt.position.set(22,3.8,35),ht.add(bt),Wt("vku-building-b3",ht,26,8)}{const ht=new Jn;ht.add(Et(-17,60,27,10.2,5.4,Vt,yt,!0)),ht.add(Et(-26,71,18,10.2,5.4,Vt,yt,!1)),ht.add(Et(-2,72,6.2,10.2,19,Vt,yt,!0)),ht.add(Et(-17,84,27,10.2,5.4,Vt,yt,!1)),Wt("vku-ktx",ht,38,30)}const ge=[];for(let ht=-86;ht<=82;ht+=11)ge.push([-50,ht],[50,ht]);for(let ht=-40;ht<=40;ht+=12)Math.abs(ht)>5&&ge.push([ht,-41.5],[ht,-9.5],[ht,4],[ht,41]);ge.push([-22,-62],[-22,-74],[22,-62],[22,-74],[6,-3],[16,-2],[28,-3],[36,48],[26,56]);const Kt=new Ml(.24,.34,2.2,6),O=new Qn({color:7877903,roughness:.9}),E=new Jp(1.55,1),J=new Qn({color:2278750,roughness:.85}),V=new Jv(Kt,O,ge.length),lt=new Jv(E,J,ge.length);V.castShadow=!0,lt.castShadow=!0;const ct=new zn;ge.forEach(([ht,bt],Yt)=>{ct.position.set(ht,1.1,bt),ct.scale.set(1,1,1),ct.updateMatrix(),V.setMatrixAt(Yt,ct.matrix);const $t=.85+Yt*17%5*.1;ct.position.set(ht,2.8,bt),ct.scale.set($t,$t*1.1,$t),ct.updateMatrix(),lt.setMatrixAt(Yt,ct.matrix)}),U.add(V),U.add(lt);const Bt=new Qn({color:14870768,transparent:!0,opacity:.45,roughness:.95});for(const[ht,bt,Yt,$t,_e]of[[76,-55,16,8,22],[76,-15,18,10,18],[78,35,14,7,24],[-76,-40,18,7,20],[-76,15,16,9,26],[-74,70,20,8,16]]){const Ce=new Ue(new ln(Yt,$t,_e),Bt);Ce.position.set(ht,$t/2-1.2,bt),U.add(Ce)}const At=new Jn;U.add(At);const Ut=[];let he=[];const Ct=ht=>{for(;At.children.length>0;)At.remove(At.children[0]);Ut.length=0,he=[],ht.forEach(bt=>{const[Yt,$t,_e]=bt.position_3d,Ce=yC[bt.status]??1096065,ri=Fi.find(bs=>bs.id===bt.building_id),Yn=Math.max(((ri==null?void 0:ri.topY)??1)-.5,.25),ti=Math.max($t-Yn,2),Cn=new Ue(new Ml(.11,.11,ti,8),new er({color:Ce,transparent:!0,opacity:.65}));Cn.position.set(Yt,Yn+ti/2,_e),At.add(Cn);const wn=new Ue(new tm(.9,1.55,24),new er({color:Ce,side:fa,transparent:!0,opacity:.7}));wn.rotation.x=-Math.PI/2,wn.position.set(Yt,Yn+.15,_e),At.add(wn);const Dn=new Ue(new $p(1.35,0),new Qn({color:Ce,emissive:Ce,emissiveIntensity:.45,roughness:.2,metalness:.25}));Dn.position.set(Yt,$t,_e),Dn.userData={assetId:bt.id},At.add(Dn);const In=new Ue(new em(2.3,8,8),new er({visible:!1}));In.position.set(Yt,$t,_e),In.userData={assetId:bt.id},At.add(In),he.push(Dn,In),Ut.push({id:bt.id,beacon:Dn,ring:wn,baseY:$t})})},jt=ht=>{ht==="cyber"?(U.background=new Oe(396057),U.fog=new zu(396057,.0028),j.color.setHex(988970),Z.material.color.setHex(132631),Mt.color.setHex(1976635),D.color.setHex(413243),Bt.color.setHex(1976635),H.intensity=.55,it.intensity=.9,mt.intensity=.9,_t.image=Ii("#1e293b","#0f172a","#fde68a",5,10).image,_t.needsUpdate=!0,dt.image=Ii("#1e293b","#0f172a","#7dd3fc",5,12).image,dt.needsUpdate=!0,Rt.image=Ii("#0f172a","#0284c7","#38bdf8",4,8).image,Rt.needsUpdate=!0,Vt.image=Ii("#1e293b","#0f172a","#fcd34d",5,12).image,Vt.needsUpdate=!0):(U.background=new Oe(15660283),U.fog=new zu(15660283,.0018),j.color.setHex(16054267),Z.material.color.setHex(14870768),Mt.color.setHex(11847388),D.color.setHex(14482663),Bt.color.setHex(14870768),H.intensity=.95,it.intensity=1.55,mt.intensity=.45,_t.image=Ii("#efe8d6","#64748b",null,5,10).image,_t.needsUpdate=!0,dt.image=Ii("#e2e8f0","#475569",null,5,12).image,dt.needsUpdate=!0,Rt.image=Ii("#e5e7eb","#0284c7",null,4,8).image,Rt.needsUpdate=!0,Vt.image=Ii("#f1f5f9","#475569",null,5,12).image,Vt.needsUpdate=!0)};let Zt=null;const ne=(ht,bt)=>{Zt={startPos:B.position.clone(),endPos:new nt(...ht),startTarget:b.target.clone(),endTarget:new nt(...bt),progress:0}};L.current={scene:U,camera:B,controls:b,flyTo:ne,rebuildMarkers:Ct,applyTheme:jt},jt(c),Ct(o);const Ft=new yT,ce=new fe;let de={x:0,y:0};const He=ht=>{de={x:ht.clientX,y:ht.clientY}},X=ht=>{const bt=R.domElement.getBoundingClientRect();ce.x=(ht.clientX-bt.left)/bt.width*2-1,ce.y=-((ht.clientY-bt.top)/bt.height)*2+1,Ft.setFromCamera(ce,B);const Yt=Ft.intersectObjects(he,!1);if(Yt.length>0)return{assetId:String(Yt[0].object.userData.assetId)};const $t=Ft.intersectObjects(Ge,!1);return $t.length>0?{buildingId:String($t[0].object.userData.buildingId)}:null},Gt=ht=>{const bt=X(ht);R.domElement.style.cursor=bt?"pointer":"grab",y((bt==null?void 0:bt.assetId)??null)},pt=ht=>{if(Math.hypot(ht.clientX-de.x,ht.clientY-de.y)>6)return;const Yt=X(ht);if(Yt!=null&&Yt.assetId)N.current(Yt.assetId);else if(Yt!=null&&Yt.buildingId){const $t=Fi.find(_e=>_e.id===Yt.buildingId);$t&&S.current($t)}};R.domElement.addEventListener("pointerdown",He),R.domElement.addEventListener("pointermove",Gt),R.domElement.addEventListener("pointerup",pt);const St=()=>{if(!P)return;const ht=Math.max(P.clientWidth,1),bt=Math.max(P.clientHeight,1);B.aspect=ht/bt,B.updateProjectionMatrix(),R.setSize(ht,bt)};window.addEventListener("resize",St);let Ht=0,kt=0;const pe=new xT,ze=new nt,hn=()=>{Ht=window.requestAnimationFrame(hn);const ht=pe.getElapsedTime();if(Zt){Zt.progress=Math.min(1,Zt.progress+.045);const bt=1-Math.pow(1-Zt.progress,3);B.position.lerpVectors(Zt.startPos,Zt.endPos,bt),b.target.lerpVectors(Zt.startTarget,Zt.endTarget,bt),Zt.progress>=1&&(Zt=null)}b.update();for(const bt of Ut){const Yt=M.current===bt.id;bt.beacon.rotation.y=ht*(Yt?2.4:1.1),bt.beacon.position.y=bt.baseY+Math.sin(ht*2.2+bt.baseY)*.45;const $t=Yt?1.45+Math.sin(ht*5)*.12:1;bt.beacon.scale.setScalar($t);const _e=1+(ht*1.4+bt.baseY*.2)%1*.7;bt.ring.scale.setScalar(Yt?1.65:_e),bt.ring.material.opacity=Yt?.9:.75*(1-(ht*1.4+bt.baseY*.2)%1)}for(const[bt,Yt]of le){const $t=Yt.material;$t.opacity=A.current===bt?.34:0}if(R.render(U,B),kt+=1,x.current&&kt%2===0&&P){const bt=P.clientWidth,Yt=P.clientHeight,$t=Fi.map(_e=>{ze.set(_e.center[0],_e.topY+1.8,_e.center[1]),ze.project(B);const Ce=ze.z>0&&ze.z<1&&Math.abs(ze.x)<.98&&Math.abs(ze.y)<.96;return{id:_e.id,label:_e.shortLabel,x:(ze.x*.5+.5)*bt,y:(-(ze.y*.5)+.5)*Yt,visible:Ce,zoneColor:ir[_e.zone].color,count:C.current.get(_e.id)??0}});v($t)}};return hn(),()=>{window.cancelAnimationFrame(Ht),window.removeEventListener("resize",St),R.domElement.removeEventListener("pointerdown",He),R.domElement.removeEventListener("pointermove",Gt),R.domElement.removeEventListener("pointerup",pt),b.dispose(),R.dispose()}},[]),oe.useEffect(()=>{var P;(P=L.current)==null||P.rebuildMarkers(o)},[o]),oe.useEffect(()=>{var P;(P=L.current)==null||P.applyTheme(c)},[c]),oe.useEffect(()=>{var P;(P=L.current)==null||P.flyTo(r.position,r.target)},[r]);const G=oe.useMemo(()=>o.find(P=>P.id===m)??null,[o,m]);return Y.jsxs("div",{className:"relative h-full w-full overflow-hidden",children:[Y.jsx("div",{ref:p,className:"h-full w-full"}),f?Y.jsx("div",{className:"pointer-events-none absolute inset-0 overflow-hidden",children:_.filter(P=>P.visible).map(P=>{const U=i===P.id;return Y.jsxs("button",{type:"button",onClick:()=>{const B=Fi.find(R=>R.id===P.id);B&&d(B)},style:{transform:`translate3d(${P.x.toFixed(1)}px, ${P.y.toFixed(1)}px, 0) translate(-50%, -100%)`},className:`pointer-events-auto absolute left-0 top-0 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap shadow-md transition ${U?"border-indigo-400 bg-indigo-600 text-white scale-105":c==="cyber"?"border-slate-700/80 bg-slate-900/85 text-slate-100 hover:border-indigo-400":"border-slate-200 bg-white/92 text-slate-800 hover:border-indigo-400"}`,children:[Y.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:P.zoneColor}}),Y.jsx("span",{children:P.label}),Y.jsx("span",{className:"rounded-full bg-black/10 px-1.5 font-mono text-[10px]",children:P.count})]},P.id)})}):null,G?Y.jsxs("div",{className:"pointer-events-none fixed bottom-16 left-1/2 z-30 -translate-x-1/2 rounded-xl border border-slate-700/70 bg-slate-950/90 px-3.5 py-2 text-xs text-slate-100 shadow-2xl backdrop-blur",children:[Y.jsxs("p",{className:"font-semibold",children:[G.asset_code," · ",G.name]}),Y.jsxs("p",{className:"mt-0.5 text-[11px] text-slate-300",children:[G.floor," · ",G.telemetry.powerKw," kW · ",G.telemetry.tempC,"°C"]})]}):null]})}const Eu={operational:{label:"Hoạt động",cls:"bg-emerald-500/15 text-emerald-400 border-emerald-500/30"},maintenance:{label:"Bảo trì",cls:"bg-amber-500/15 text-amber-400 border-amber-500/30"},warning:{label:"Cảnh báo",cls:"bg-rose-500/15 text-rose-400 border-rose-500/30"}};function MC(o){return`${(o/1e9).toFixed(2)} tỷ`}function EC(){const[o,e]=oe.useState(null),[i,r]=oe.useState(!0),[c,f]=oe.useState(null),[h,d]=oe.useState(null),[p,_]=oe.useState(Lx[0]),[v,m]=oe.useState("daylight"),[y,M]=oe.useState(!0),[A,N]=oe.useState(!1),[S,x]=oe.useState("all"),[L,z]=oe.useState("all"),[C,G]=oe.useState(""),[P,U]=oe.useState(null),[B,R]=oe.useState(null),[b,H]=oe.useState("details"),[it,st]=oe.useState(!1),[mt,gt]=oe.useState(""),[j,ot]=oe.useState(""),[Z,Mt]=oe.useState(Fi[4].id),[Tt,Nt]=oe.useState("it-infra"),[ee,ye]=oe.useState("450"),[D,W]=oe.useState("Tầng 2"),[_t,dt]=oe.useState("Trung tâm Hạ tầng CNTT VKU"),[Rt,Vt]=oe.useState(!1),Dt=async()=>{r(!0),f(null);try{const V=await fetch("/api/twin/bootstrap"),lt=await V.json();if(!V.ok)throw new Error(lt.message||`HTTP ${V.status}`);e(lt),!P&&lt.assets.length>0&&(U(lt.assets[0].id),R(lt.assets[0].building_id))}catch(V){f(V instanceof Error?V.message:"Không thể kết nối SynapseDX SDK")}finally{r(!1)}};oe.useEffect(()=>{Dt()},[]);const yt=(o==null?void 0:o.assets)??[],It=oe.useMemo(()=>{const V=C.trim().toLowerCase();return yt.filter(lt=>S!=="all"&&lt.zone!==S||L!=="all"&&lt.status!==L?!1:V?`${lt.asset_code} ${lt.name} ${lt.manager} ${lt.floor}`.toLowerCase().includes(V):!0)},[yt,S,L,C]),se=oe.useMemo(()=>{const V=yt.reduce((At,Ut)=>At+(Ut.value_vnd||0),0),lt=yt.filter(At=>At.status==="operational").length,ct=yt.filter(At=>At.status!=="operational").length,Bt=yt.reduce((At,Ut)=>{var he;return At+(((he=Ut.telemetry)==null?void 0:he.powerKw)??0)},0);return{total:yt.length,totalValue:V,operational:lt,attention:ct,powerTotal:Bt}},[yt]),F=oe.useMemo(()=>yt.find(V=>V.id===P)??null,[yt,P]),Ge=oe.useMemo(()=>Fi.find(V=>V.id===(B??(F==null?void 0:F.building_id)??""))??null,[B,F]),le=V=>{R(V.id);const lt=yt.find(ct=>ct.building_id===V.id);lt&&U(lt.id),_({id:V.zone,label:V.shortLabel,position:[V.center[0]+28,V.topY+26,V.center[1]+32],target:[V.center[0],3,V.center[1]]})},Wt=V=>{const lt=yt.find(At=>At.id===V);if(!lt)return;U(V),R(lt.building_id),H("details");const[ct,,Bt]=lt.position_3d;_({id:lt.zone,label:lt.asset_code,position:[ct+22,24,Bt+24],target:[ct,4,Bt]})},Et=async(V,lt)=>{if(!h){d(V.id);try{const ct=await fetch(`/api/twin/assets/${encodeURIComponent(V.id)}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({status:lt,version:V.version,last_inspected:new Date().toISOString().slice(0,10)})}),Bt=await ct.json();if(!ct.ok||!Bt.asset)throw new Error(Bt.message||"Cập nhật thất bại");e(At=>At&&{...At,assets:At.assets.map(Ut=>Ut.id===V.id?Bt.asset:Ut)})}catch(ct){f(ct instanceof Error?ct.message:"Lỗi cập nhật SynapseDX")}finally{d(null)}}},ge=async V=>{if(!h){d(V.id);try{if(!(await fetch(`/api/twin/assets/${encodeURIComponent(V.id)}`,{method:"DELETE"})).ok)throw new Error("Không thể xóa tài sản trên SynapseDX");e(ct=>ct&&{...ct,assets:ct.assets.filter(Bt=>Bt.id!==V.id)}),P===V.id&&U(null)}catch(lt){f(lt instanceof Error?lt.message:"Lỗi xóa tài sản")}finally{d(null)}}},Kt=async V=>{if(V.preventDefault(),!(!mt.trim()||Rt)){Vt(!0);try{const lt=Fi.find(ce=>ce.id===Z)??Fi[0],ct=j.trim().toUpperCase()||`VKU-AST-${String(yt.length+1).padStart(3,"0")}`,Bt=yt.length*7%10-5,At=yt.length*5%8-4,Ut=Number((lt.center[0]+Bt).toFixed(2)),he=Number((lt.topY+3.5).toFixed(2)),Ct=Number((lt.center[1]+At).toFixed(2)),jt=Number((108.2524+Ut*18e-6).toFixed(6)),Zt=Number((15.9753-Ct*18e-6).toFixed(6)),ne=await fetch("/api/twin/assets",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({asset_code:ct,name:mt.trim(),building_id:lt.id,zone:lt.zone,category:Tt,status:"operational",value_vnd:Math.max(10,Number(ee)||100)*1e6,manager:_t.trim()||"Ban Quản trị CSVC VKU",floor:D.trim()||"Tầng 1",last_inspected:new Date().toISOString().slice(0,10),telemetry:{powerKw:12.5,tempC:26.4,uptimePct:99.9},position_3d:[Ut,he,Ct],geometry:{type:"Point",coordinates:[jt,Zt]}})}),Ft=await ne.json();if(!ne.ok||!Ft.asset)throw new Error(Ft.message||"Không thể tạo tài sản");e(ce=>ce&&{...ce,assets:[Ft.asset,...ce.assets]}),U(Ft.asset.id),R(Ft.asset.building_id),gt(""),ot(""),st(!1)}catch(lt){f(lt instanceof Error?lt.message:"Lỗi tạo tài sản")}finally{Vt(!1)}}},O=v==="cyber"?"border-slate-700/70 bg-slate-950/82 text-slate-100 backdrop-blur-xl shadow-2xl":"border-slate-200/90 bg-white/88 text-slate-900 backdrop-blur-xl shadow-xl",E=v==="cyber"?"text-slate-400":"text-slate-500",J=v==="cyber"?"border-slate-800 bg-slate-900/75":"border-slate-200 bg-slate-50/90";return Y.jsxs("div",{className:"relative h-screen w-screen overflow-hidden select-none",children:[Y.jsx(SC,{assets:It,selectedAssetId:P,selectedBuildingId:B,preset:p,theme:v,showLabels:y,onSelectAsset:Wt,onSelectBuilding:le}),A?Y.jsxs("button",{type:"button",onClick:()=>N(!1),className:`fixed right-4 top-4 z-30 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${O}`,children:[Y.jsx(T1,{size:14})," Hiện giao diện"]}):null,A?null:Y.jsxs("header",{className:"pointer-events-none fixed left-3 right-3 top-3 z-20 flex items-center justify-between gap-2",children:[Y.jsxs("div",{className:`pointer-events-auto flex items-center gap-3 rounded-2xl border px-4 py-2 ${O}`,children:[Y.jsx("div",{className:"flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-md",children:Y.jsx(d1,{size:18})}),Y.jsxs("div",{children:[Y.jsxs("div",{className:"flex items-center gap-2",children:[Y.jsx("h1",{className:"text-sm font-bold tracking-tight",children:"VKU 3D Digital Twin"}),Y.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500",children:[Y.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-emerald-500"}),"SynapseDX SDK Live"]})]}),Y.jsx("p",{className:`text-[11px] font-mono ${E}`,children:o?`${o.sdk.orgSlug} · ${o.dataset.slug} · ${yt.length} tài sản`:"Đang đồng bộ @synapsedx/capabilities..."})]})]}),Y.jsxs("div",{className:`pointer-events-auto flex shrink-0 items-center gap-1.5 rounded-2xl border p-1.5 ${O}`,children:[Y.jsxs("button",{type:"button",onClick:()=>m(V=>V==="daylight"?"cyber":"daylight"),title:"Đổi chế độ Ngày / Đêm",className:"inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold hover:bg-indigo-500/10",children:[v==="daylight"?Y.jsx(R1,{size:14}):Y.jsx(O1,{size:14}),v==="daylight"?"Night Twin":"Daylight"]}),Y.jsxs("button",{type:"button",onClick:()=>M(V=>!V),title:"Bật/tắt nhãn tòa nhà",className:"inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold hover:bg-indigo-500/10",children:[Y.jsx(z1,{size:14})," Nhãn"]}),Y.jsxs("button",{type:"button",onClick:()=>N(!0),title:"Ẩn HUD để chụp ảnh 3D",className:"inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold hover:bg-indigo-500/10",children:[Y.jsx(m1,{size:14})," Chụp ảnh"]}),Y.jsx("button",{type:"button",onClick:()=>void Dt(),title:"Đồng bộ lại từ SynapseDX",className:"rounded-xl p-1.5 hover:bg-indigo-500/10",children:Y.jsx(D1,{size:14,className:i?"animate-spin":""})}),Y.jsxs("button",{type:"button",onClick:()=>st(!0),className:"inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700",children:[Y.jsx(Mv,{size:14})," Thêm tài sản"]})]})]}),A?null:Y.jsx("div",{className:`fixed bottom-3 left-1/2 z-20 hidden -translate-x-1/2 lg:flex items-center gap-1 rounded-2xl border p-1 ${O}`,children:Lx.map(V=>Y.jsx("button",{type:"button",onClick:()=>_({...V}),className:`rounded-xl px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition ${p.id===V.id?"bg-indigo-600 text-white shadow-sm":`${E} hover:bg-indigo-500/10`}`,children:V.label},V.id))}),A?null:Y.jsxs("aside",{className:`fixed bottom-3 left-3 top-[74px] z-20 flex w-[330px] flex-col rounded-2xl border p-3.5 ${O}`,children:[Y.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[Y.jsxs("div",{className:`rounded-xl border p-2.5 ${J}`,children:[Y.jsx("p",{className:`text-[10px] font-semibold uppercase tracking-wider ${E}`,children:"Tổng tài sản"}),Y.jsx("p",{className:"mt-0.5 text-lg font-bold tabular-nums",children:se.total})]}),Y.jsxs("div",{className:`rounded-xl border p-2.5 ${J}`,children:[Y.jsx("p",{className:`text-[10px] font-semibold uppercase tracking-wider ${E}`,children:"Giá trị CSVC"}),Y.jsx("p",{className:"mt-0.5 text-lg font-bold tabular-nums text-indigo-500",children:MC(se.totalValue)})]}),Y.jsxs("div",{className:`rounded-xl border p-2.5 ${J}`,children:[Y.jsx("p",{className:`text-[10px] font-semibold uppercase tracking-wider ${E}`,children:"Hoạt động"}),Y.jsxs("p",{className:"mt-0.5 flex items-center gap-1.5 text-base font-bold tabular-nums text-emerald-500",children:[Y.jsx(yv,{size:15})," ",se.operational]})]}),Y.jsxs("div",{className:`rounded-xl border p-2.5 ${J}`,children:[Y.jsx("p",{className:`text-[10px] font-semibold uppercase tracking-wider ${E}`,children:"Tải điện Campus"}),Y.jsxs("p",{className:"mt-0.5 flex items-center gap-1 text-base font-bold tabular-nums text-cyan-500",children:[Y.jsx(Tv,{size:15})," ",se.powerTotal.toFixed(0)," kW"]})]})]}),Y.jsxs("div",{className:"mt-3 flex flex-wrap gap-1",children:[Y.jsxs("button",{type:"button",onClick:()=>x("all"),className:`rounded-lg px-2 py-1 text-[11px] font-semibold ${S==="all"?"bg-indigo-600 text-white":`${J} border`}`,children:["Tất cả (",yt.length,")"]}),Object.keys(ir).map(V=>Y.jsxs("button",{type:"button",onClick:()=>x(lt=>lt===V?"all":V),className:`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold ${S===V?"border-indigo-500 bg-indigo-500/20 text-indigo-400":J}`,children:[Y.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:ir[V].color}}),ir[V].label.split(" · ")[0]]},V))]}),Y.jsxs("div",{className:"mt-2.5 space-y-2",children:[Y.jsxs("div",{className:"relative",children:[Y.jsx(U1,{size:13,className:`absolute left-2.5 top-2.5 ${E}`}),Y.jsx("input",{value:C,onChange:V=>G(V.target.value),placeholder:"Tìm mã tài sản, tòa nhà, đơn vị…",className:`w-full rounded-xl border py-1.5 pl-8 pr-3 text-xs outline-none focus:border-indigo-500 ${J}`})]}),Y.jsx("div",{className:"flex gap-1 text-[11px]",children:["all","operational","maintenance","warning"].map(V=>Y.jsx("button",{type:"button",onClick:()=>z(V),className:`flex-1 rounded-lg py-1 font-semibold ${L===V?"bg-slate-700 text-white":`${E} hover:bg-slate-500/10`}`,children:V==="all"?"Tất cả":Eu[V].label},V))})]}),c?Y.jsxs("div",{className:"mt-2 flex items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-2.5 py-1.5 text-[11px] text-rose-400",children:[Y.jsx("span",{className:"truncate",children:c}),Y.jsx("button",{type:"button",onClick:()=>f(null),children:Y.jsx(Ev,{size:12})})]}):null,Y.jsx("div",{className:"twin-scroll mt-2.5 flex-1 space-y-1.5 overflow-y-auto pr-1",children:i&&yt.length===0?Y.jsxs("div",{className:"flex h-36 flex-col items-center justify-center gap-2 text-xs",children:[Y.jsx(Sv,{size:20,className:"animate-spin text-indigo-500"}),Y.jsx("span",{className:E,children:"Đang tải dataset từ SynapseDX..."})]}):It.map(V=>{const lt=P===V.id,ct=Eu[V.status];return Y.jsxs("button",{type:"button",onClick:()=>Wt(V.id),className:`w-full rounded-xl border p-2.5 text-left transition ${lt?"border-indigo-500 bg-indigo-500/12 ring-1 ring-indigo-500/40":`${J} hover:border-indigo-400/60`}`,children:[Y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[Y.jsx("span",{className:"font-mono text-[10px] font-semibold text-indigo-400",children:V.asset_code}),Y.jsx("span",{className:`rounded-full border px-1.5 py-0.5 text-[10px] font-semibold ${ct.cls}`,children:ct.label})]}),Y.jsx("p",{className:"mt-1 line-clamp-1 text-xs font-semibold",children:V.name}),Y.jsxs("div",{className:`mt-1 flex items-center justify-between text-[10px] ${E}`,children:[Y.jsx("span",{children:V.floor}),Y.jsxs("span",{children:[(V.value_vnd/1e9).toFixed(2)," tỷ · ",V.telemetry.powerKw," kW"]})]})]},V.id)})})]}),!A&&(F||Ge)?Y.jsxs("aside",{className:`fixed bottom-3 right-3 top-[74px] z-20 flex w-[335px] flex-col rounded-2xl border p-3.5 ${O}`,children:[Y.jsxs("div",{className:"flex items-center justify-between gap-2 border-b border-slate-500/20 pb-2.5",children:[Y.jsxs("div",{className:"flex gap-1 text-xs font-semibold",children:[Y.jsx("button",{type:"button",onClick:()=>H("details"),className:`rounded-lg px-2.5 py-1 ${b==="details"?"bg-indigo-600 text-white":E}`,children:"Chi tiết tài sản"}),Y.jsxs("button",{type:"button",onClick:()=>H("events"),className:`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 ${b==="events"?"bg-indigo-600 text-white":E}`,children:[Y.jsx(y1,{size:12})," SDK Events (",(o==null?void 0:o.events.length)??0,")"]})]}),Y.jsx("button",{type:"button",onClick:()=>{U(null),R(null)},className:`rounded-lg p-1 ${E} hover:bg-slate-500/15`,children:Y.jsx(M1,{size:14})})]}),b==="events"?Y.jsxs("div",{className:"twin-scroll mt-3 flex-1 space-y-2 overflow-y-auto pr-1 text-xs",children:[Y.jsxs("div",{className:`rounded-xl border p-2.5 ${J}`,children:[Y.jsx("p",{className:"font-semibold text-indigo-400",children:"@synapsedx/capabilities"}),Y.jsxs("p",{className:`mt-0.5 font-mono text-[10px] ${E}`,children:["org: ",o==null?void 0:o.sdk.orgSlug," · ",o==null?void 0:o.sdk.adminEmail]}),Y.jsxs("p",{className:`mt-0.5 font-mono text-[10px] ${E}`,children:["datasetId: ",o==null?void 0:o.dataset.id]})]}),((o==null?void 0:o.events)??[]).length===0?Y.jsx("p",{className:`p-3 text-center ${E}`,children:"Chưa có capability events mới. Thử cập nhật trạng thái hoặc thêm tài sản."}):((o==null?void 0:o.events)??[]).map((V,lt)=>Y.jsxs("div",{className:`rounded-xl border p-2.5 ${J}`,children:[Y.jsx("p",{className:"font-mono text-[11px] font-semibold text-emerald-400",children:V.type||"capability.event"}),Y.jsx("p",{className:`mt-0.5 font-mono text-[10px] ${E}`,children:V.occurredAt||V.id||"v1"})]},V.id||lt))]}):Y.jsxs("div",{className:"twin-scroll mt-3 flex-1 space-y-3 overflow-y-auto pr-1 text-xs",children:[Ge?Y.jsxs("div",{className:`rounded-xl border p-3 ${J}`,children:[Y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[Y.jsx("span",{className:"font-mono text-[10px] font-bold text-indigo-400",children:Ge.code}),Y.jsx("span",{className:"rounded-full px-2 py-0.5 text-[10px] font-semibold text-white",style:{backgroundColor:ir[Ge.zone].color},children:ir[Ge.zone].label})]}),Y.jsx("p",{className:"mt-1 text-sm font-bold",children:Ge.name}),Y.jsx("p",{className:`mt-1 leading-4 text-[11px] ${E}`,children:Ge.description})]}):null,F?Y.jsxs(Y.Fragment,{children:[Y.jsxs("div",{className:`rounded-xl border p-3 ${J}`,children:[Y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[Y.jsx("span",{className:"font-mono text-[11px] font-bold text-cyan-400",children:F.asset_code}),Y.jsx("span",{className:`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${Eu[F.status].cls}`,children:Eu[F.status].label})]}),Y.jsx("h2",{className:"mt-1.5 text-sm font-bold leading-snug",children:F.name}),Y.jsxs("p",{className:`mt-1 text-[11px] ${E}`,children:[Zd[F.category]," · ",F.floor]}),Y.jsxs("div",{className:"mt-3 grid grid-cols-3 gap-1.5 text-center",children:[Y.jsxs("div",{className:"rounded-lg border border-slate-500/20 bg-slate-500/5 p-2",children:[Y.jsx(Tv,{size:13,className:"mx-auto text-amber-400"}),Y.jsxs("p",{className:"mt-1 font-mono text-xs font-bold",children:[F.telemetry.powerKw," kW"]}),Y.jsx("p",{className:`text-[10px] ${E}`,children:"Công suất"})]}),Y.jsxs("div",{className:"rounded-lg border border-slate-500/20 bg-slate-500/5 p-2",children:[Y.jsx(B1,{size:13,className:"mx-auto text-rose-400"}),Y.jsxs("p",{className:"mt-1 font-mono text-xs font-bold",children:[F.telemetry.tempC,"°C"]}),Y.jsx("p",{className:`text-[10px] ${E}`,children:"Nhiệt độ"})]}),Y.jsxs("div",{className:"rounded-lg border border-slate-500/20 bg-slate-500/5 p-2",children:[Y.jsx(f1,{size:13,className:"mx-auto text-emerald-400"}),Y.jsxs("p",{className:"mt-1 font-mono text-xs font-bold",children:[F.telemetry.uptimePct,"%"]}),Y.jsx("p",{className:`text-[10px] ${E}`,children:"Uptime"})]})]}),Y.jsxs("dl",{className:"mt-3 space-y-1.5 border-t border-slate-500/20 pt-2.5 text-[11px]",children:[Y.jsxs("div",{className:"flex justify-between gap-2",children:[Y.jsx("dt",{className:E,children:"Giá trị đầu tư"}),Y.jsxs("dd",{className:"font-mono font-semibold",children:[F.value_vnd.toLocaleString("vi-VN")," ₫"]})]}),Y.jsxs("div",{className:"flex justify-between gap-2",children:[Y.jsx("dt",{className:E,children:"Đơn vị quản lý"}),Y.jsx("dd",{className:"text-right font-medium",children:F.manager})]}),Y.jsxs("div",{className:"flex justify-between gap-2",children:[Y.jsx("dt",{className:E,children:"Tọa độ VKU"}),Y.jsxs("dd",{className:"font-mono text-[10px]",children:[F.geometry.coordinates[1],", ",F.geometry.coordinates[0]]})]}),Y.jsxs("div",{className:"flex justify-between gap-2",children:[Y.jsx("dt",{className:E,children:"SynapseDX Record"}),Y.jsxs("dd",{className:"font-mono text-[10px] text-indigo-400",children:[F.id," · v",F.version]})]})]})]}),Y.jsxs("div",{className:`rounded-xl border p-3 ${J}`,children:[Y.jsxs("p",{className:`mb-2 flex items-center gap-1.5 text-[11px] font-semibold ${E}`,children:[Y.jsx(v1,{size:12})," Cập nhật trạng thái lên SynapseDX"]}),Y.jsxs("div",{className:"grid grid-cols-3 gap-1.5",children:[Y.jsxs("button",{type:"button",disabled:h===F.id||F.status==="operational",onClick:()=>void Et(F,"operational"),className:"inline-flex items-center justify-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/15 py-1.5 text-[11px] font-semibold text-emerald-400 hover:bg-emerald-500/25 disabled:opacity-40",children:[Y.jsx(yv,{size:12})," Ổn định"]}),Y.jsxs("button",{type:"button",disabled:h===F.id||F.status==="maintenance",onClick:()=>void Et(F,"maintenance"),className:"inline-flex items-center justify-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/15 py-1.5 text-[11px] font-semibold text-amber-400 hover:bg-amber-500/25 disabled:opacity-40",children:[Y.jsx(j1,{size:12})," Bảo trì"]}),Y.jsxs("button",{type:"button",disabled:h===F.id||F.status==="warning",onClick:()=>void Et(F,"warning"),className:"inline-flex items-center justify-center gap-1 rounded-lg border border-rose-500/40 bg-rose-500/15 py-1.5 text-[11px] font-semibold text-rose-400 hover:bg-rose-500/25 disabled:opacity-40",children:[Y.jsx(G1,{size:12})," Cảnh báo"]})]}),Y.jsxs("button",{type:"button",disabled:h===F.id,onClick:()=>void ge(F),className:"mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-500/30 py-1.5 text-[11px] font-semibold text-rose-400 hover:bg-rose-500/10 disabled:opacity-40",children:[Y.jsx(H1,{size:12})," Xóa bản ghi khỏi SynapseDX"]})]})]}):null]})]}):null,it?Y.jsx("div",{className:"fixed inset-0 z-40 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm",children:Y.jsxs("div",{className:`w-full max-w-md rounded-2xl border p-5 ${O}`,children:[Y.jsxs("div",{className:"flex items-center justify-between border-b border-slate-500/20 pb-3",children:[Y.jsxs("div",{children:[Y.jsx("p",{className:"text-[10px] font-bold uppercase tracking-widest text-indigo-400",children:"@synapsedx/capabilities · records.create"}),Y.jsx("h2",{className:"text-base font-bold",children:"Thêm tài sản VKU mới"})]}),Y.jsx("button",{type:"button",onClick:()=>st(!1),className:"rounded-lg p-1 hover:bg-slate-500/15",children:Y.jsx(Ev,{size:16})})]}),Y.jsxs("form",{onSubmit:Kt,className:"mt-4 space-y-3 text-xs",children:[Y.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[Y.jsxs("label",{className:"block space-y-1 font-semibold",children:[Y.jsx("span",{children:"Mã tài sản"}),Y.jsx("input",{value:j,onChange:V=>ot(V.target.value),placeholder:"VKU-AST-021",className:`w-full rounded-xl border px-3 py-2 font-mono ${J}`})]}),Y.jsxs("label",{className:"block space-y-1 font-semibold",children:[Y.jsx("span",{children:"Giá trị (triệu VNĐ)"}),Y.jsx("input",{type:"number",min:1,value:ee,onChange:V=>ye(V.target.value),className:`w-full rounded-xl border px-3 py-2 ${J}`})]})]}),Y.jsxs("label",{className:"block space-y-1 font-semibold",children:[Y.jsx("span",{children:"Tên tài sản / Thiết bị *"}),Y.jsx("input",{required:!0,value:mt,onChange:V=>gt(V.target.value),placeholder:"vd: Hệ thống Camera AI Cổng chính Khu H",className:`w-full rounded-xl border px-3 py-2 ${J}`})]}),Y.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[Y.jsxs("label",{className:"block space-y-1 font-semibold",children:[Y.jsx("span",{children:"Tòa nhà / Vị trí"}),Y.jsx("select",{value:Z,onChange:V=>Mt(V.target.value),className:`w-full rounded-xl border px-3 py-2 ${J}`,children:Fi.map(V=>Y.jsx("option",{value:V.id,children:V.shortLabel},V.id))})]}),Y.jsxs("label",{className:"block space-y-1 font-semibold",children:[Y.jsx("span",{children:"Nhóm tài sản"}),Y.jsx("select",{value:Tt,onChange:V=>Nt(V.target.value),className:`w-full rounded-xl border px-3 py-2 ${J}`,children:Object.keys(Zd).map(V=>Y.jsx("option",{value:V,children:Zd[V]},V))})]})]}),Y.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[Y.jsxs("label",{className:"block space-y-1 font-semibold",children:[Y.jsx("span",{children:"Tầng / Khu vực"}),Y.jsx("input",{value:D,onChange:V=>W(V.target.value),className:`w-full rounded-xl border px-3 py-2 ${J}`})]}),Y.jsxs("label",{className:"block space-y-1 font-semibold",children:[Y.jsx("span",{children:"Đơn vị quản lý"}),Y.jsx("input",{value:_t,onChange:V=>dt(V.target.value),className:`w-full rounded-xl border px-3 py-2 ${J}`})]})]}),Y.jsxs("div",{className:"flex justify-end gap-2 pt-2",children:[Y.jsx("button",{type:"button",onClick:()=>st(!1),className:`rounded-xl border px-4 py-2 font-semibold ${J}`,children:"Hủy"}),Y.jsxs("button",{type:"submit",disabled:Rt||!mt.trim(),className:"inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50",children:[Rt?Y.jsx(Sv,{size:14,className:"animate-spin"}):Y.jsx(Mv,{size:14}),"Lưu vào SynapseDX"]})]})]})]})}):null]})}a1.createRoot(document.getElementById("root")).render(Y.jsx(oe.StrictMode,{children:Y.jsx(EC,{})}));
