(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var E0={exports:{}},kc={},w0={exports:{}},Ze={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ca=Symbol.for("react.element"),Ey=Symbol.for("react.portal"),wy=Symbol.for("react.fragment"),Ty=Symbol.for("react.strict_mode"),Ay=Symbol.for("react.profiler"),by=Symbol.for("react.provider"),Cy=Symbol.for("react.context"),Ry=Symbol.for("react.forward_ref"),Py=Symbol.for("react.suspense"),Ly=Symbol.for("react.memo"),Dy=Symbol.for("react.lazy"),Vp=Symbol.iterator;function Ny(t){return t===null||typeof t!="object"?null:(t=Vp&&t[Vp]||t["@@iterator"],typeof t=="function"?t:null)}var T0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},A0=Object.assign,b0={};function fo(t,e,n){this.props=t,this.context=e,this.refs=b0,this.updater=n||T0}fo.prototype.isReactComponent={};fo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};fo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function C0(){}C0.prototype=fo.prototype;function ah(t,e,n){this.props=t,this.context=e,this.refs=b0,this.updater=n||T0}var lh=ah.prototype=new C0;lh.constructor=ah;A0(lh,fo.prototype);lh.isPureReactComponent=!0;var Wp=Array.isArray,R0=Object.prototype.hasOwnProperty,ch={current:null},P0={key:!0,ref:!0,__self:!0,__source:!0};function L0(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)R0.call(e,i)&&!P0.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ca,type:t,key:s,ref:o,props:r,_owner:ch.current}}function Iy(t,e){return{$$typeof:Ca,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function uh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ca}function Uy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Xp=/\/+/g;function su(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Uy(""+t.key):e.toString(36)}function Il(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ca:case Ey:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+su(o,0):i,Wp(r)?(n="",t!=null&&(n=t.replace(Xp,"$&/")+"/"),Il(r,e,n,"",function(c){return c})):r!=null&&(uh(r)&&(r=Iy(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Xp,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Wp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+su(s,a);o+=Il(s,e,n,l,r)}else if(l=Ny(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+su(s,a++),o+=Il(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Oa(t,e,n){if(t==null)return t;var i=[],r=0;return Il(t,i,"","",function(s){return e.call(n,s,r++)}),i}function ky(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var En={current:null},Ul={transition:null},Fy={ReactCurrentDispatcher:En,ReactCurrentBatchConfig:Ul,ReactCurrentOwner:ch};function D0(){throw Error("act(...) is not supported in production builds of React.")}Ze.Children={map:Oa,forEach:function(t,e,n){Oa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Oa(t,function(){e++}),e},toArray:function(t){return Oa(t,function(e){return e})||[]},only:function(t){if(!uh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ze.Component=fo;Ze.Fragment=wy;Ze.Profiler=Ay;Ze.PureComponent=ah;Ze.StrictMode=Ty;Ze.Suspense=Py;Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fy;Ze.act=D0;Ze.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=A0({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=ch.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)R0.call(e,l)&&!P0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Ca,type:t.type,key:r,ref:s,props:i,_owner:o}};Ze.createContext=function(t){return t={$$typeof:Cy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:by,_context:t},t.Consumer=t};Ze.createElement=L0;Ze.createFactory=function(t){var e=L0.bind(null,t);return e.type=t,e};Ze.createRef=function(){return{current:null}};Ze.forwardRef=function(t){return{$$typeof:Ry,render:t}};Ze.isValidElement=uh;Ze.lazy=function(t){return{$$typeof:Dy,_payload:{_status:-1,_result:t},_init:ky}};Ze.memo=function(t,e){return{$$typeof:Ly,type:t,compare:e===void 0?null:e}};Ze.startTransition=function(t){var e=Ul.transition;Ul.transition={};try{t()}finally{Ul.transition=e}};Ze.unstable_act=D0;Ze.useCallback=function(t,e){return En.current.useCallback(t,e)};Ze.useContext=function(t){return En.current.useContext(t)};Ze.useDebugValue=function(){};Ze.useDeferredValue=function(t){return En.current.useDeferredValue(t)};Ze.useEffect=function(t,e){return En.current.useEffect(t,e)};Ze.useId=function(){return En.current.useId()};Ze.useImperativeHandle=function(t,e,n){return En.current.useImperativeHandle(t,e,n)};Ze.useInsertionEffect=function(t,e){return En.current.useInsertionEffect(t,e)};Ze.useLayoutEffect=function(t,e){return En.current.useLayoutEffect(t,e)};Ze.useMemo=function(t,e){return En.current.useMemo(t,e)};Ze.useReducer=function(t,e,n){return En.current.useReducer(t,e,n)};Ze.useRef=function(t){return En.current.useRef(t)};Ze.useState=function(t){return En.current.useState(t)};Ze.useSyncExternalStore=function(t,e,n){return En.current.useSyncExternalStore(t,e,n)};Ze.useTransition=function(){return En.current.useTransition()};Ze.version="18.3.1";w0.exports=Ze;var je=w0.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Oy=je,zy=Symbol.for("react.element"),By=Symbol.for("react.fragment"),Gy=Object.prototype.hasOwnProperty,Hy=Oy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Vy={key:!0,ref:!0,__self:!0,__source:!0};function N0(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Gy.call(e,i)&&!Vy.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:zy,type:t,key:s,ref:o,props:r,_owner:Hy.current}}kc.Fragment=By;kc.jsx=N0;kc.jsxs=N0;E0.exports=kc;var J=E0.exports,I0={exports:{}},Bn={},U0={exports:{}},k0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(X,V){var K=X.length;X.push(V);e:for(;0<K;){var ie=K-1>>>1,z=X[ie];if(0<r(z,V))X[ie]=V,X[K]=z,K=ie;else break e}}function n(X){return X.length===0?null:X[0]}function i(X){if(X.length===0)return null;var V=X[0],K=X.pop();if(K!==V){X[0]=K;e:for(var ie=0,z=X.length,$=z>>>1;ie<$;){var B=2*(ie+1)-1,b=X[B],O=B+1,W=X[O];if(0>r(b,K))O<z&&0>r(W,b)?(X[ie]=W,X[O]=K,ie=O):(X[ie]=b,X[B]=K,ie=B);else if(O<z&&0>r(W,K))X[ie]=W,X[O]=K,ie=O;else break e}}return V}function r(X,V){var K=X.sortIndex-V.sortIndex;return K!==0?K:X.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],v=1,m=null,u=3,p=!1,h=!1,x=!1,g=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,f=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(X){for(var V=n(c);V!==null;){if(V.callback===null)i(c);else if(V.startTime<=X)i(c),V.sortIndex=V.expirationTime,e(l,V);else break;V=n(c)}}function y(X){if(x=!1,_(X),!h)if(n(l)!==null)h=!0,G(w);else{var V=n(c);V!==null&&I(y,V.startTime-X)}}function w(X,V){h=!1,x&&(x=!1,d(M),M=-1),p=!0;var K=u;try{for(_(V),m=n(l);m!==null&&(!(m.expirationTime>V)||X&&!L());){var ie=m.callback;if(typeof ie=="function"){m.callback=null,u=m.priorityLevel;var z=ie(m.expirationTime<=V);V=t.unstable_now(),typeof z=="function"?m.callback=z:m===n(l)&&i(l),_(V)}else i(l);m=n(l)}if(m!==null)var $=!0;else{var B=n(c);B!==null&&I(y,B.startTime-V),$=!1}return $}finally{m=null,u=K,p=!1}}var E=!1,S=null,M=-1,C=5,T=-1;function L(){return!(t.unstable_now()-T<C)}function N(){if(S!==null){var X=t.unstable_now();T=X;var V=!0;try{V=S(!0,X)}finally{V?D():(E=!1,S=null)}}else E=!1}var D;if(typeof f=="function")D=function(){f(N)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,U=P.port2;P.port1.onmessage=N,D=function(){U.postMessage(null)}}else D=function(){g(N,0)};function G(X){S=X,E||(E=!0,D())}function I(X,V){M=g(function(){X(t.unstable_now())},V)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(X){X.callback=null},t.unstable_continueExecution=function(){h||p||(h=!0,G(w))},t.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<X?Math.floor(1e3/X):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(X){switch(u){case 1:case 2:case 3:var V=3;break;default:V=u}var K=u;u=V;try{return X()}finally{u=K}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(X,V){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var K=u;u=X;try{return V()}finally{u=K}},t.unstable_scheduleCallback=function(X,V,K){var ie=t.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?ie+K:ie):K=ie,X){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=K+z,X={id:v++,callback:V,priorityLevel:X,startTime:K,expirationTime:z,sortIndex:-1},K>ie?(X.sortIndex=K,e(c,X),n(l)===null&&X===n(c)&&(x?(d(M),M=-1):x=!0,I(y,K-ie))):(X.sortIndex=z,e(l,X),h||p||(h=!0,G(w))),X},t.unstable_shouldYield=L,t.unstable_wrapCallback=function(X){var V=u;return function(){var K=u;u=V;try{return X.apply(this,arguments)}finally{u=K}}}})(k0);U0.exports=k0;var Wy=U0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xy=je,zn=Wy;function he(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var F0=new Set,ra={};function cs(t,e){eo(t,e),eo(t+"Capture",e)}function eo(t,e){for(ra[t]=e,t=0;t<e.length;t++)F0.add(e[t])}var qi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),md=Object.prototype.hasOwnProperty,$y=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,$p={},Yp={};function Yy(t){return md.call(Yp,t)?!0:md.call($p,t)?!1:$y.test(t)?Yp[t]=!0:($p[t]=!0,!1)}function jy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function qy(t,e,n,i){if(e===null||typeof e>"u"||jy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function wn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var nn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){nn[t]=new wn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];nn[e]=new wn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){nn[t]=new wn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){nn[t]=new wn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){nn[t]=new wn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){nn[t]=new wn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){nn[t]=new wn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){nn[t]=new wn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){nn[t]=new wn(t,5,!1,t.toLowerCase(),null,!1,!1)});var dh=/[\-:]([a-z])/g;function fh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(dh,fh);nn[e]=new wn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(dh,fh);nn[e]=new wn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(dh,fh);nn[e]=new wn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){nn[t]=new wn(t,1,!1,t.toLowerCase(),null,!1,!1)});nn.xlinkHref=new wn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){nn[t]=new wn(t,1,!1,t.toLowerCase(),null,!0,!0)});function hh(t,e,n,i){var r=nn.hasOwnProperty(e)?nn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(qy(e,n,r,i)&&(n=null),i||r===null?Yy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var er=Xy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,za=Symbol.for("react.element"),Ns=Symbol.for("react.portal"),Is=Symbol.for("react.fragment"),ph=Symbol.for("react.strict_mode"),gd=Symbol.for("react.profiler"),O0=Symbol.for("react.provider"),z0=Symbol.for("react.context"),mh=Symbol.for("react.forward_ref"),vd=Symbol.for("react.suspense"),_d=Symbol.for("react.suspense_list"),gh=Symbol.for("react.memo"),ur=Symbol.for("react.lazy"),B0=Symbol.for("react.offscreen"),jp=Symbol.iterator;function xo(t){return t===null||typeof t!="object"?null:(t=jp&&t[jp]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Object.assign,ou;function Oo(t){if(ou===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ou=e&&e[1]||""}return`
`+ou+t}var au=!1;function lu(t,e){if(!t||au)return"";au=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{au=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Oo(t):""}function Zy(t){switch(t.tag){case 5:return Oo(t.type);case 16:return Oo("Lazy");case 13:return Oo("Suspense");case 19:return Oo("SuspenseList");case 0:case 2:case 15:return t=lu(t.type,!1),t;case 11:return t=lu(t.type.render,!1),t;case 1:return t=lu(t.type,!0),t;default:return""}}function xd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Is:return"Fragment";case Ns:return"Portal";case gd:return"Profiler";case ph:return"StrictMode";case vd:return"Suspense";case _d:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case z0:return(t.displayName||"Context")+".Consumer";case O0:return(t._context.displayName||"Context")+".Provider";case mh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case gh:return e=t.displayName||null,e!==null?e:xd(t.type)||"Memo";case ur:e=t._payload,t=t._init;try{return xd(t(e))}catch{}}return null}function Ky(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xd(e);case 8:return e===ph?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Cr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function G0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Jy(t){var e=G0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ba(t){t._valueTracker||(t._valueTracker=Jy(t))}function H0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=G0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ec(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function yd(t,e){var n=e.checked;return bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function qp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Cr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function V0(t,e){e=e.checked,e!=null&&hh(t,"checked",e,!1)}function Sd(t,e){V0(t,e);var n=Cr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Md(t,e.type,n):e.hasOwnProperty("defaultValue")&&Md(t,e.type,Cr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Zp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Md(t,e,n){(e!=="number"||ec(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var zo=Array.isArray;function $s(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Cr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Ed(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(he(91));return bt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Kp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(he(92));if(zo(n)){if(1<n.length)throw Error(he(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Cr(n)}}function W0(t,e){var n=Cr(e.value),i=Cr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Jp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function X0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function wd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?X0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ga,$0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ga=Ga||document.createElement("div"),Ga.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ga.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function sa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Xo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Qy=["Webkit","ms","Moz","O"];Object.keys(Xo).forEach(function(t){Qy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Xo[e]=Xo[t]})});function Y0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Xo.hasOwnProperty(t)&&Xo[t]?(""+e).trim():e+"px"}function j0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Y0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var eS=bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Td(t,e){if(e){if(eS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(he(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(he(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(he(61))}if(e.style!=null&&typeof e.style!="object")throw Error(he(62))}}function Ad(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bd=null;function vh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Cd=null,Ys=null,js=null;function Qp(t){if(t=La(t)){if(typeof Cd!="function")throw Error(he(280));var e=t.stateNode;e&&(e=Gc(e),Cd(t.stateNode,t.type,e))}}function q0(t){Ys?js?js.push(t):js=[t]:Ys=t}function Z0(){if(Ys){var t=Ys,e=js;if(js=Ys=null,Qp(t),e)for(t=0;t<e.length;t++)Qp(e[t])}}function K0(t,e){return t(e)}function J0(){}var cu=!1;function Q0(t,e,n){if(cu)return t(e,n);cu=!0;try{return K0(t,e,n)}finally{cu=!1,(Ys!==null||js!==null)&&(J0(),Z0())}}function oa(t,e){var n=t.stateNode;if(n===null)return null;var i=Gc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(he(231,e,typeof n));return n}var Rd=!1;if(qi)try{var yo={};Object.defineProperty(yo,"passive",{get:function(){Rd=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{Rd=!1}function tS(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(v){this.onError(v)}}var $o=!1,tc=null,nc=!1,Pd=null,nS={onError:function(t){$o=!0,tc=t}};function iS(t,e,n,i,r,s,o,a,l){$o=!1,tc=null,tS.apply(nS,arguments)}function rS(t,e,n,i,r,s,o,a,l){if(iS.apply(this,arguments),$o){if($o){var c=tc;$o=!1,tc=null}else throw Error(he(198));nc||(nc=!0,Pd=c)}}function us(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function ev(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function em(t){if(us(t)!==t)throw Error(he(188))}function sS(t){var e=t.alternate;if(!e){if(e=us(t),e===null)throw Error(he(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return em(r),t;if(s===i)return em(r),e;s=s.sibling}throw Error(he(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(he(189))}}if(n.alternate!==i)throw Error(he(190))}if(n.tag!==3)throw Error(he(188));return n.stateNode.current===n?t:e}function tv(t){return t=sS(t),t!==null?nv(t):null}function nv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=nv(t);if(e!==null)return e;t=t.sibling}return null}var iv=zn.unstable_scheduleCallback,tm=zn.unstable_cancelCallback,oS=zn.unstable_shouldYield,aS=zn.unstable_requestPaint,Nt=zn.unstable_now,lS=zn.unstable_getCurrentPriorityLevel,_h=zn.unstable_ImmediatePriority,rv=zn.unstable_UserBlockingPriority,ic=zn.unstable_NormalPriority,cS=zn.unstable_LowPriority,sv=zn.unstable_IdlePriority,Fc=null,bi=null;function uS(t){if(bi&&typeof bi.onCommitFiberRoot=="function")try{bi.onCommitFiberRoot(Fc,t,void 0,(t.current.flags&128)===128)}catch{}}var hi=Math.clz32?Math.clz32:hS,dS=Math.log,fS=Math.LN2;function hS(t){return t>>>=0,t===0?32:31-(dS(t)/fS|0)|0}var Ha=64,Va=4194304;function Bo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function rc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Bo(a):(s&=o,s!==0&&(i=Bo(s)))}else o=n&~r,o!==0?i=Bo(o):s!==0&&(i=Bo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-hi(e),r=1<<n,i|=t[n],e&=~r;return i}function pS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-hi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=pS(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Ld(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function ov(){var t=Ha;return Ha<<=1,!(Ha&4194240)&&(Ha=64),t}function uu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ra(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-hi(e),t[e]=n}function gS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-hi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function xh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-hi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var dt=0;function av(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var lv,yh,cv,uv,dv,Dd=!1,Wa=[],yr=null,Sr=null,Mr=null,aa=new Map,la=new Map,fr=[],vS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function nm(t,e){switch(t){case"focusin":case"focusout":yr=null;break;case"dragenter":case"dragleave":Sr=null;break;case"mouseover":case"mouseout":Mr=null;break;case"pointerover":case"pointerout":aa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":la.delete(e.pointerId)}}function So(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=La(e),e!==null&&yh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function _S(t,e,n,i,r){switch(e){case"focusin":return yr=So(yr,t,e,n,i,r),!0;case"dragenter":return Sr=So(Sr,t,e,n,i,r),!0;case"mouseover":return Mr=So(Mr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return aa.set(s,So(aa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,la.set(s,So(la.get(s)||null,t,e,n,i,r)),!0}return!1}function fv(t){var e=jr(t.target);if(e!==null){var n=us(e);if(n!==null){if(e=n.tag,e===13){if(e=ev(n),e!==null){t.blockedOn=e,dv(t.priority,function(){cv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Nd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);bd=i,n.target.dispatchEvent(i),bd=null}else return e=La(n),e!==null&&yh(e),t.blockedOn=n,!1;e.shift()}return!0}function im(t,e,n){kl(t)&&n.delete(e)}function xS(){Dd=!1,yr!==null&&kl(yr)&&(yr=null),Sr!==null&&kl(Sr)&&(Sr=null),Mr!==null&&kl(Mr)&&(Mr=null),aa.forEach(im),la.forEach(im)}function Mo(t,e){t.blockedOn===e&&(t.blockedOn=null,Dd||(Dd=!0,zn.unstable_scheduleCallback(zn.unstable_NormalPriority,xS)))}function ca(t){function e(r){return Mo(r,t)}if(0<Wa.length){Mo(Wa[0],t);for(var n=1;n<Wa.length;n++){var i=Wa[n];i.blockedOn===t&&(i.blockedOn=null)}}for(yr!==null&&Mo(yr,t),Sr!==null&&Mo(Sr,t),Mr!==null&&Mo(Mr,t),aa.forEach(e),la.forEach(e),n=0;n<fr.length;n++)i=fr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<fr.length&&(n=fr[0],n.blockedOn===null);)fv(n),n.blockedOn===null&&fr.shift()}var qs=er.ReactCurrentBatchConfig,sc=!0;function yS(t,e,n,i){var r=dt,s=qs.transition;qs.transition=null;try{dt=1,Sh(t,e,n,i)}finally{dt=r,qs.transition=s}}function SS(t,e,n,i){var r=dt,s=qs.transition;qs.transition=null;try{dt=4,Sh(t,e,n,i)}finally{dt=r,qs.transition=s}}function Sh(t,e,n,i){if(sc){var r=Nd(t,e,n,i);if(r===null)yu(t,e,i,oc,n),nm(t,i);else if(_S(r,t,e,n,i))i.stopPropagation();else if(nm(t,i),e&4&&-1<vS.indexOf(t)){for(;r!==null;){var s=La(r);if(s!==null&&lv(s),s=Nd(t,e,n,i),s===null&&yu(t,e,i,oc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else yu(t,e,i,null,n)}}var oc=null;function Nd(t,e,n,i){if(oc=null,t=vh(i),t=jr(t),t!==null)if(e=us(t),e===null)t=null;else if(n=e.tag,n===13){if(t=ev(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return oc=t,null}function hv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(lS()){case _h:return 1;case rv:return 4;case ic:case cS:return 16;case sv:return 536870912;default:return 16}default:return 16}}var mr=null,Mh=null,Fl=null;function pv(){if(Fl)return Fl;var t,e=Mh,n=e.length,i,r="value"in mr?mr.value:mr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Fl=r.slice(t,1<i?1-i:void 0)}function Ol(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Xa(){return!0}function rm(){return!1}function Gn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xa:rm,this.isPropagationStopped=rm,this}return bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xa)},persist:function(){},isPersistent:Xa}),e}var ho={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Eh=Gn(ho),Pa=bt({},ho,{view:0,detail:0}),MS=Gn(Pa),du,fu,Eo,Oc=bt({},Pa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Eo&&(Eo&&t.type==="mousemove"?(du=t.screenX-Eo.screenX,fu=t.screenY-Eo.screenY):fu=du=0,Eo=t),du)},movementY:function(t){return"movementY"in t?t.movementY:fu}}),sm=Gn(Oc),ES=bt({},Oc,{dataTransfer:0}),wS=Gn(ES),TS=bt({},Pa,{relatedTarget:0}),hu=Gn(TS),AS=bt({},ho,{animationName:0,elapsedTime:0,pseudoElement:0}),bS=Gn(AS),CS=bt({},ho,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),RS=Gn(CS),PS=bt({},ho,{data:0}),om=Gn(PS),LS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},DS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},NS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function IS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=NS[t])?!!e[t]:!1}function wh(){return IS}var US=bt({},Pa,{key:function(t){if(t.key){var e=LS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ol(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?DS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wh,charCode:function(t){return t.type==="keypress"?Ol(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ol(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),kS=Gn(US),FS=bt({},Oc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),am=Gn(FS),OS=bt({},Pa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wh}),zS=Gn(OS),BS=bt({},ho,{propertyName:0,elapsedTime:0,pseudoElement:0}),GS=Gn(BS),HS=bt({},Oc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),VS=Gn(HS),WS=[9,13,27,32],Th=qi&&"CompositionEvent"in window,Yo=null;qi&&"documentMode"in document&&(Yo=document.documentMode);var XS=qi&&"TextEvent"in window&&!Yo,mv=qi&&(!Th||Yo&&8<Yo&&11>=Yo),lm=" ",cm=!1;function gv(t,e){switch(t){case"keyup":return WS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function vv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Us=!1;function $S(t,e){switch(t){case"compositionend":return vv(e);case"keypress":return e.which!==32?null:(cm=!0,lm);case"textInput":return t=e.data,t===lm&&cm?null:t;default:return null}}function YS(t,e){if(Us)return t==="compositionend"||!Th&&gv(t,e)?(t=pv(),Fl=Mh=mr=null,Us=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return mv&&e.locale!=="ko"?null:e.data;default:return null}}var jS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function um(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!jS[t.type]:e==="textarea"}function _v(t,e,n,i){q0(i),e=ac(e,"onChange"),0<e.length&&(n=new Eh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var jo=null,ua=null;function qS(t){Rv(t,0)}function zc(t){var e=Os(t);if(H0(e))return t}function ZS(t,e){if(t==="change")return e}var xv=!1;if(qi){var pu;if(qi){var mu="oninput"in document;if(!mu){var dm=document.createElement("div");dm.setAttribute("oninput","return;"),mu=typeof dm.oninput=="function"}pu=mu}else pu=!1;xv=pu&&(!document.documentMode||9<document.documentMode)}function fm(){jo&&(jo.detachEvent("onpropertychange",yv),ua=jo=null)}function yv(t){if(t.propertyName==="value"&&zc(ua)){var e=[];_v(e,ua,t,vh(t)),Q0(qS,e)}}function KS(t,e,n){t==="focusin"?(fm(),jo=e,ua=n,jo.attachEvent("onpropertychange",yv)):t==="focusout"&&fm()}function JS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return zc(ua)}function QS(t,e){if(t==="click")return zc(e)}function eM(t,e){if(t==="input"||t==="change")return zc(e)}function tM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var gi=typeof Object.is=="function"?Object.is:tM;function da(t,e){if(gi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!md.call(e,r)||!gi(t[r],e[r]))return!1}return!0}function hm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function pm(t,e){var n=hm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=hm(n)}}function Sv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Sv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Mv(){for(var t=window,e=ec();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ec(t.document)}return e}function Ah(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function nM(t){var e=Mv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Sv(n.ownerDocument.documentElement,n)){if(i!==null&&Ah(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=pm(n,s);var o=pm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var iM=qi&&"documentMode"in document&&11>=document.documentMode,ks=null,Id=null,qo=null,Ud=!1;function mm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ud||ks==null||ks!==ec(i)||(i=ks,"selectionStart"in i&&Ah(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),qo&&da(qo,i)||(qo=i,i=ac(Id,"onSelect"),0<i.length&&(e=new Eh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ks)))}function $a(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Fs={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionend:$a("Transition","TransitionEnd")},gu={},Ev={};qi&&(Ev=document.createElement("div").style,"AnimationEvent"in window||(delete Fs.animationend.animation,delete Fs.animationiteration.animation,delete Fs.animationstart.animation),"TransitionEvent"in window||delete Fs.transitionend.transition);function Bc(t){if(gu[t])return gu[t];if(!Fs[t])return t;var e=Fs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Ev)return gu[t]=e[n];return t}var wv=Bc("animationend"),Tv=Bc("animationiteration"),Av=Bc("animationstart"),bv=Bc("transitionend"),Cv=new Map,gm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ir(t,e){Cv.set(t,e),cs(e,[t])}for(var vu=0;vu<gm.length;vu++){var _u=gm[vu],rM=_u.toLowerCase(),sM=_u[0].toUpperCase()+_u.slice(1);Ir(rM,"on"+sM)}Ir(wv,"onAnimationEnd");Ir(Tv,"onAnimationIteration");Ir(Av,"onAnimationStart");Ir("dblclick","onDoubleClick");Ir("focusin","onFocus");Ir("focusout","onBlur");Ir(bv,"onTransitionEnd");eo("onMouseEnter",["mouseout","mouseover"]);eo("onMouseLeave",["mouseout","mouseover"]);eo("onPointerEnter",["pointerout","pointerover"]);eo("onPointerLeave",["pointerout","pointerover"]);cs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));cs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));cs("onBeforeInput",["compositionend","keypress","textInput","paste"]);cs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Go));function vm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,rS(i,e,void 0,t),t.currentTarget=null}function Rv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;vm(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;vm(r,a,c),s=l}}}if(nc)throw t=Pd,nc=!1,Pd=null,t}function _t(t,e){var n=e[Bd];n===void 0&&(n=e[Bd]=new Set);var i=t+"__bubble";n.has(i)||(Pv(e,t,2,!1),n.add(i))}function xu(t,e,n){var i=0;e&&(i|=4),Pv(n,t,i,e)}var Ya="_reactListening"+Math.random().toString(36).slice(2);function fa(t){if(!t[Ya]){t[Ya]=!0,F0.forEach(function(n){n!=="selectionchange"&&(oM.has(n)||xu(n,!1,t),xu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ya]||(e[Ya]=!0,xu("selectionchange",!1,e))}}function Pv(t,e,n,i){switch(hv(e)){case 1:var r=yS;break;case 4:r=SS;break;default:r=Sh}n=r.bind(null,e,n,t),r=void 0,!Rd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function yu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=jr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Q0(function(){var c=s,v=vh(n),m=[];e:{var u=Cv.get(t);if(u!==void 0){var p=Eh,h=t;switch(t){case"keypress":if(Ol(n)===0)break e;case"keydown":case"keyup":p=kS;break;case"focusin":h="focus",p=hu;break;case"focusout":h="blur",p=hu;break;case"beforeblur":case"afterblur":p=hu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=wS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=zS;break;case wv:case Tv:case Av:p=bS;break;case bv:p=GS;break;case"scroll":p=MS;break;case"wheel":p=VS;break;case"copy":case"cut":case"paste":p=RS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=am}var x=(e&4)!==0,g=!x&&t==="scroll",d=x?u!==null?u+"Capture":null:u;x=[];for(var f=c,_;f!==null;){_=f;var y=_.stateNode;if(_.tag===5&&y!==null&&(_=y,d!==null&&(y=oa(f,d),y!=null&&x.push(ha(f,y,_)))),g)break;f=f.return}0<x.length&&(u=new p(u,h,null,n,v),m.push({event:u,listeners:x}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",u&&n!==bd&&(h=n.relatedTarget||n.fromElement)&&(jr(h)||h[Zi]))break e;if((p||u)&&(u=v.window===v?v:(u=v.ownerDocument)?u.defaultView||u.parentWindow:window,p?(h=n.relatedTarget||n.toElement,p=c,h=h?jr(h):null,h!==null&&(g=us(h),h!==g||h.tag!==5&&h.tag!==6)&&(h=null)):(p=null,h=c),p!==h)){if(x=sm,y="onMouseLeave",d="onMouseEnter",f="mouse",(t==="pointerout"||t==="pointerover")&&(x=am,y="onPointerLeave",d="onPointerEnter",f="pointer"),g=p==null?u:Os(p),_=h==null?u:Os(h),u=new x(y,f+"leave",p,n,v),u.target=g,u.relatedTarget=_,y=null,jr(v)===c&&(x=new x(d,f+"enter",h,n,v),x.target=_,x.relatedTarget=g,y=x),g=y,p&&h)t:{for(x=p,d=h,f=0,_=x;_;_=fs(_))f++;for(_=0,y=d;y;y=fs(y))_++;for(;0<f-_;)x=fs(x),f--;for(;0<_-f;)d=fs(d),_--;for(;f--;){if(x===d||d!==null&&x===d.alternate)break t;x=fs(x),d=fs(d)}x=null}else x=null;p!==null&&_m(m,u,p,x,!1),h!==null&&g!==null&&_m(m,g,h,x,!0)}}e:{if(u=c?Os(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var w=ZS;else if(um(u))if(xv)w=eM;else{w=JS;var E=KS}else(p=u.nodeName)&&p.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(w=QS);if(w&&(w=w(t,c))){_v(m,w,n,v);break e}E&&E(t,u,c),t==="focusout"&&(E=u._wrapperState)&&E.controlled&&u.type==="number"&&Md(u,"number",u.value)}switch(E=c?Os(c):window,t){case"focusin":(um(E)||E.contentEditable==="true")&&(ks=E,Id=c,qo=null);break;case"focusout":qo=Id=ks=null;break;case"mousedown":Ud=!0;break;case"contextmenu":case"mouseup":case"dragend":Ud=!1,mm(m,n,v);break;case"selectionchange":if(iM)break;case"keydown":case"keyup":mm(m,n,v)}var S;if(Th)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Us?gv(t,n)&&(M="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(mv&&n.locale!=="ko"&&(Us||M!=="onCompositionStart"?M==="onCompositionEnd"&&Us&&(S=pv()):(mr=v,Mh="value"in mr?mr.value:mr.textContent,Us=!0)),E=ac(c,M),0<E.length&&(M=new om(M,t,null,n,v),m.push({event:M,listeners:E}),S?M.data=S:(S=vv(n),S!==null&&(M.data=S)))),(S=XS?$S(t,n):YS(t,n))&&(c=ac(c,"onBeforeInput"),0<c.length&&(v=new om("onBeforeInput","beforeinput",null,n,v),m.push({event:v,listeners:c}),v.data=S))}Rv(m,e)})}function ha(t,e,n){return{instance:t,listener:e,currentTarget:n}}function ac(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=oa(t,n),s!=null&&i.unshift(ha(t,s,r)),s=oa(t,e),s!=null&&i.push(ha(t,s,r))),t=t.return}return i}function fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function _m(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=oa(n,s),l!=null&&o.unshift(ha(n,l,a))):r||(l=oa(n,s),l!=null&&o.push(ha(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var aM=/\r\n?/g,lM=/\u0000|\uFFFD/g;function xm(t){return(typeof t=="string"?t:""+t).replace(aM,`
`).replace(lM,"")}function ja(t,e,n){if(e=xm(e),xm(t)!==e&&n)throw Error(he(425))}function lc(){}var kd=null,Fd=null;function Od(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var zd=typeof setTimeout=="function"?setTimeout:void 0,cM=typeof clearTimeout=="function"?clearTimeout:void 0,ym=typeof Promise=="function"?Promise:void 0,uM=typeof queueMicrotask=="function"?queueMicrotask:typeof ym<"u"?function(t){return ym.resolve(null).then(t).catch(dM)}:zd;function dM(t){setTimeout(function(){throw t})}function Su(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ca(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ca(e)}function Er(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Sm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var po=Math.random().toString(36).slice(2),Ti="__reactFiber$"+po,pa="__reactProps$"+po,Zi="__reactContainer$"+po,Bd="__reactEvents$"+po,fM="__reactListeners$"+po,hM="__reactHandles$"+po;function jr(t){var e=t[Ti];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Zi]||n[Ti]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Sm(t);t!==null;){if(n=t[Ti])return n;t=Sm(t)}return e}t=n,n=t.parentNode}return null}function La(t){return t=t[Ti]||t[Zi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Os(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(he(33))}function Gc(t){return t[pa]||null}var Gd=[],zs=-1;function Ur(t){return{current:t}}function xt(t){0>zs||(t.current=Gd[zs],Gd[zs]=null,zs--)}function vt(t,e){zs++,Gd[zs]=t.current,t.current=e}var Rr={},mn=Ur(Rr),Rn=Ur(!1),ts=Rr;function to(t,e){var n=t.type.contextTypes;if(!n)return Rr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Pn(t){return t=t.childContextTypes,t!=null}function cc(){xt(Rn),xt(mn)}function Mm(t,e,n){if(mn.current!==Rr)throw Error(he(168));vt(mn,e),vt(Rn,n)}function Lv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(he(108,Ky(t)||"Unknown",r));return bt({},n,i)}function uc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Rr,ts=mn.current,vt(mn,t),vt(Rn,Rn.current),!0}function Em(t,e,n){var i=t.stateNode;if(!i)throw Error(he(169));n?(t=Lv(t,e,ts),i.__reactInternalMemoizedMergedChildContext=t,xt(Rn),xt(mn),vt(mn,t)):xt(Rn),vt(Rn,n)}var zi=null,Hc=!1,Mu=!1;function Dv(t){zi===null?zi=[t]:zi.push(t)}function pM(t){Hc=!0,Dv(t)}function kr(){if(!Mu&&zi!==null){Mu=!0;var t=0,e=dt;try{var n=zi;for(dt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}zi=null,Hc=!1}catch(r){throw zi!==null&&(zi=zi.slice(t+1)),iv(_h,kr),r}finally{dt=e,Mu=!1}}return null}var Bs=[],Gs=0,dc=null,fc=0,Yn=[],jn=0,ns=null,Gi=1,Hi="";function $r(t,e){Bs[Gs++]=fc,Bs[Gs++]=dc,dc=t,fc=e}function Nv(t,e,n){Yn[jn++]=Gi,Yn[jn++]=Hi,Yn[jn++]=ns,ns=t;var i=Gi;t=Hi;var r=32-hi(i)-1;i&=~(1<<r),n+=1;var s=32-hi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Gi=1<<32-hi(e)+r|n<<r|i,Hi=s+t}else Gi=1<<s|n<<r|i,Hi=t}function bh(t){t.return!==null&&($r(t,1),Nv(t,1,0))}function Ch(t){for(;t===dc;)dc=Bs[--Gs],Bs[Gs]=null,fc=Bs[--Gs],Bs[Gs]=null;for(;t===ns;)ns=Yn[--jn],Yn[jn]=null,Hi=Yn[--jn],Yn[jn]=null,Gi=Yn[--jn],Yn[jn]=null}var On=null,Fn=null,Mt=!1,ci=null;function Iv(t,e){var n=Zn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function wm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,On=t,Fn=Er(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,On=t,Fn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ns!==null?{id:Gi,overflow:Hi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Zn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,On=t,Fn=null,!0):!1;default:return!1}}function Hd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Vd(t){if(Mt){var e=Fn;if(e){var n=e;if(!wm(t,e)){if(Hd(t))throw Error(he(418));e=Er(n.nextSibling);var i=On;e&&wm(t,e)?Iv(i,n):(t.flags=t.flags&-4097|2,Mt=!1,On=t)}}else{if(Hd(t))throw Error(he(418));t.flags=t.flags&-4097|2,Mt=!1,On=t}}}function Tm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;On=t}function qa(t){if(t!==On)return!1;if(!Mt)return Tm(t),Mt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Od(t.type,t.memoizedProps)),e&&(e=Fn)){if(Hd(t))throw Uv(),Error(he(418));for(;e;)Iv(t,e),e=Er(e.nextSibling)}if(Tm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(he(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Fn=Er(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Fn=null}}else Fn=On?Er(t.stateNode.nextSibling):null;return!0}function Uv(){for(var t=Fn;t;)t=Er(t.nextSibling)}function no(){Fn=On=null,Mt=!1}function Rh(t){ci===null?ci=[t]:ci.push(t)}var mM=er.ReactCurrentBatchConfig;function wo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(he(309));var i=n.stateNode}if(!i)throw Error(he(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(he(284));if(!n._owner)throw Error(he(290,t))}return t}function Za(t,e){throw t=Object.prototype.toString.call(e),Error(he(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Am(t){var e=t._init;return e(t._payload)}function kv(t){function e(d,f){if(t){var _=d.deletions;_===null?(d.deletions=[f],d.flags|=16):_.push(f)}}function n(d,f){if(!t)return null;for(;f!==null;)e(d,f),f=f.sibling;return null}function i(d,f){for(d=new Map;f!==null;)f.key!==null?d.set(f.key,f):d.set(f.index,f),f=f.sibling;return d}function r(d,f){return d=br(d,f),d.index=0,d.sibling=null,d}function s(d,f,_){return d.index=_,t?(_=d.alternate,_!==null?(_=_.index,_<f?(d.flags|=2,f):_):(d.flags|=2,f)):(d.flags|=1048576,f)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function a(d,f,_,y){return f===null||f.tag!==6?(f=Ru(_,d.mode,y),f.return=d,f):(f=r(f,_),f.return=d,f)}function l(d,f,_,y){var w=_.type;return w===Is?v(d,f,_.props.children,y,_.key):f!==null&&(f.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===ur&&Am(w)===f.type)?(y=r(f,_.props),y.ref=wo(d,f,_),y.return=d,y):(y=Xl(_.type,_.key,_.props,null,d.mode,y),y.ref=wo(d,f,_),y.return=d,y)}function c(d,f,_,y){return f===null||f.tag!==4||f.stateNode.containerInfo!==_.containerInfo||f.stateNode.implementation!==_.implementation?(f=Pu(_,d.mode,y),f.return=d,f):(f=r(f,_.children||[]),f.return=d,f)}function v(d,f,_,y,w){return f===null||f.tag!==7?(f=Qr(_,d.mode,y,w),f.return=d,f):(f=r(f,_),f.return=d,f)}function m(d,f,_){if(typeof f=="string"&&f!==""||typeof f=="number")return f=Ru(""+f,d.mode,_),f.return=d,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case za:return _=Xl(f.type,f.key,f.props,null,d.mode,_),_.ref=wo(d,null,f),_.return=d,_;case Ns:return f=Pu(f,d.mode,_),f.return=d,f;case ur:var y=f._init;return m(d,y(f._payload),_)}if(zo(f)||xo(f))return f=Qr(f,d.mode,_,null),f.return=d,f;Za(d,f)}return null}function u(d,f,_,y){var w=f!==null?f.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return w!==null?null:a(d,f,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case za:return _.key===w?l(d,f,_,y):null;case Ns:return _.key===w?c(d,f,_,y):null;case ur:return w=_._init,u(d,f,w(_._payload),y)}if(zo(_)||xo(_))return w!==null?null:v(d,f,_,y,null);Za(d,_)}return null}function p(d,f,_,y,w){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(_)||null,a(f,d,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case za:return d=d.get(y.key===null?_:y.key)||null,l(f,d,y,w);case Ns:return d=d.get(y.key===null?_:y.key)||null,c(f,d,y,w);case ur:var E=y._init;return p(d,f,_,E(y._payload),w)}if(zo(y)||xo(y))return d=d.get(_)||null,v(f,d,y,w,null);Za(f,y)}return null}function h(d,f,_,y){for(var w=null,E=null,S=f,M=f=0,C=null;S!==null&&M<_.length;M++){S.index>M?(C=S,S=null):C=S.sibling;var T=u(d,S,_[M],y);if(T===null){S===null&&(S=C);break}t&&S&&T.alternate===null&&e(d,S),f=s(T,f,M),E===null?w=T:E.sibling=T,E=T,S=C}if(M===_.length)return n(d,S),Mt&&$r(d,M),w;if(S===null){for(;M<_.length;M++)S=m(d,_[M],y),S!==null&&(f=s(S,f,M),E===null?w=S:E.sibling=S,E=S);return Mt&&$r(d,M),w}for(S=i(d,S);M<_.length;M++)C=p(S,d,M,_[M],y),C!==null&&(t&&C.alternate!==null&&S.delete(C.key===null?M:C.key),f=s(C,f,M),E===null?w=C:E.sibling=C,E=C);return t&&S.forEach(function(L){return e(d,L)}),Mt&&$r(d,M),w}function x(d,f,_,y){var w=xo(_);if(typeof w!="function")throw Error(he(150));if(_=w.call(_),_==null)throw Error(he(151));for(var E=w=null,S=f,M=f=0,C=null,T=_.next();S!==null&&!T.done;M++,T=_.next()){S.index>M?(C=S,S=null):C=S.sibling;var L=u(d,S,T.value,y);if(L===null){S===null&&(S=C);break}t&&S&&L.alternate===null&&e(d,S),f=s(L,f,M),E===null?w=L:E.sibling=L,E=L,S=C}if(T.done)return n(d,S),Mt&&$r(d,M),w;if(S===null){for(;!T.done;M++,T=_.next())T=m(d,T.value,y),T!==null&&(f=s(T,f,M),E===null?w=T:E.sibling=T,E=T);return Mt&&$r(d,M),w}for(S=i(d,S);!T.done;M++,T=_.next())T=p(S,d,M,T.value,y),T!==null&&(t&&T.alternate!==null&&S.delete(T.key===null?M:T.key),f=s(T,f,M),E===null?w=T:E.sibling=T,E=T);return t&&S.forEach(function(N){return e(d,N)}),Mt&&$r(d,M),w}function g(d,f,_,y){if(typeof _=="object"&&_!==null&&_.type===Is&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case za:e:{for(var w=_.key,E=f;E!==null;){if(E.key===w){if(w=_.type,w===Is){if(E.tag===7){n(d,E.sibling),f=r(E,_.props.children),f.return=d,d=f;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===ur&&Am(w)===E.type){n(d,E.sibling),f=r(E,_.props),f.ref=wo(d,E,_),f.return=d,d=f;break e}n(d,E);break}else e(d,E);E=E.sibling}_.type===Is?(f=Qr(_.props.children,d.mode,y,_.key),f.return=d,d=f):(y=Xl(_.type,_.key,_.props,null,d.mode,y),y.ref=wo(d,f,_),y.return=d,d=y)}return o(d);case Ns:e:{for(E=_.key;f!==null;){if(f.key===E)if(f.tag===4&&f.stateNode.containerInfo===_.containerInfo&&f.stateNode.implementation===_.implementation){n(d,f.sibling),f=r(f,_.children||[]),f.return=d,d=f;break e}else{n(d,f);break}else e(d,f);f=f.sibling}f=Pu(_,d.mode,y),f.return=d,d=f}return o(d);case ur:return E=_._init,g(d,f,E(_._payload),y)}if(zo(_))return h(d,f,_,y);if(xo(_))return x(d,f,_,y);Za(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,f!==null&&f.tag===6?(n(d,f.sibling),f=r(f,_),f.return=d,d=f):(n(d,f),f=Ru(_,d.mode,y),f.return=d,d=f),o(d)):n(d,f)}return g}var io=kv(!0),Fv=kv(!1),hc=Ur(null),pc=null,Hs=null,Ph=null;function Lh(){Ph=Hs=pc=null}function Dh(t){var e=hc.current;xt(hc),t._currentValue=e}function Wd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Zs(t,e){pc=t,Ph=Hs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(bn=!0),t.firstContext=null)}function Jn(t){var e=t._currentValue;if(Ph!==t)if(t={context:t,memoizedValue:e,next:null},Hs===null){if(pc===null)throw Error(he(308));Hs=t,pc.dependencies={lanes:0,firstContext:t}}else Hs=Hs.next=t;return e}var qr=null;function Nh(t){qr===null?qr=[t]:qr.push(t)}function Ov(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Nh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Ki(t,i)}function Ki(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var dr=!1;function Ih(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function zv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Wi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function wr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,nt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ki(t,n)}return r=i.interleaved,r===null?(e.next=e,Nh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ki(t,n)}function zl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,xh(t,n)}}function bm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function mc(t,e,n,i){var r=t.updateQueue;dr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var v=t.alternate;v!==null&&(v=v.updateQueue,a=v.lastBaseUpdate,a!==o&&(a===null?v.firstBaseUpdate=c:a.next=c,v.lastBaseUpdate=l))}if(s!==null){var m=r.baseState;o=0,v=c=l=null,a=s;do{var u=a.lane,p=a.eventTime;if((i&u)===u){v!==null&&(v=v.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var h=t,x=a;switch(u=e,p=n,x.tag){case 1:if(h=x.payload,typeof h=="function"){m=h.call(p,m,u);break e}m=h;break e;case 3:h.flags=h.flags&-65537|128;case 0:if(h=x.payload,u=typeof h=="function"?h.call(p,m,u):h,u==null)break e;m=bt({},m,u);break e;case 2:dr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,u=r.effects,u===null?r.effects=[a]:u.push(a))}else p={eventTime:p,lane:u,tag:a.tag,payload:a.payload,callback:a.callback,next:null},v===null?(c=v=p,l=m):v=v.next=p,o|=u;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;u=a,a=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(v===null&&(l=m),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=v,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);rs|=o,t.lanes=o,t.memoizedState=m}}function Cm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(he(191,r));r.call(i)}}}var Da={},Ci=Ur(Da),ma=Ur(Da),ga=Ur(Da);function Zr(t){if(t===Da)throw Error(he(174));return t}function Uh(t,e){switch(vt(ga,e),vt(ma,t),vt(Ci,Da),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:wd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=wd(e,t)}xt(Ci),vt(Ci,e)}function ro(){xt(Ci),xt(ma),xt(ga)}function Bv(t){Zr(ga.current);var e=Zr(Ci.current),n=wd(e,t.type);e!==n&&(vt(ma,t),vt(Ci,n))}function kh(t){ma.current===t&&(xt(Ci),xt(ma))}var wt=Ur(0);function gc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Eu=[];function Fh(){for(var t=0;t<Eu.length;t++)Eu[t]._workInProgressVersionPrimary=null;Eu.length=0}var Bl=er.ReactCurrentDispatcher,wu=er.ReactCurrentBatchConfig,is=0,At=null,Bt=null,jt=null,vc=!1,Zo=!1,va=0,gM=0;function an(){throw Error(he(321))}function Oh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!gi(t[n],e[n]))return!1;return!0}function zh(t,e,n,i,r,s){if(is=s,At=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Bl.current=t===null||t.memoizedState===null?yM:SM,t=n(i,r),Zo){s=0;do{if(Zo=!1,va=0,25<=s)throw Error(he(301));s+=1,jt=Bt=null,e.updateQueue=null,Bl.current=MM,t=n(i,r)}while(Zo)}if(Bl.current=_c,e=Bt!==null&&Bt.next!==null,is=0,jt=Bt=At=null,vc=!1,e)throw Error(he(300));return t}function Bh(){var t=va!==0;return va=0,t}function Mi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return jt===null?At.memoizedState=jt=t:jt=jt.next=t,jt}function Qn(){if(Bt===null){var t=At.alternate;t=t!==null?t.memoizedState:null}else t=Bt.next;var e=jt===null?At.memoizedState:jt.next;if(e!==null)jt=e,Bt=t;else{if(t===null)throw Error(he(310));Bt=t,t={memoizedState:Bt.memoizedState,baseState:Bt.baseState,baseQueue:Bt.baseQueue,queue:Bt.queue,next:null},jt===null?At.memoizedState=jt=t:jt=jt.next=t}return jt}function _a(t,e){return typeof e=="function"?e(t):e}function Tu(t){var e=Qn(),n=e.queue;if(n===null)throw Error(he(311));n.lastRenderedReducer=t;var i=Bt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var v=c.lane;if((is&v)===v)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var m={lane:v,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=m,o=i):l=l.next=m,At.lanes|=v,rs|=v}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,gi(i,e.memoizedState)||(bn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,At.lanes|=s,rs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Au(t){var e=Qn(),n=e.queue;if(n===null)throw Error(he(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);gi(s,e.memoizedState)||(bn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Gv(){}function Hv(t,e){var n=At,i=Qn(),r=e(),s=!gi(i.memoizedState,r);if(s&&(i.memoizedState=r,bn=!0),i=i.queue,Gh(Xv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||jt!==null&&jt.memoizedState.tag&1){if(n.flags|=2048,xa(9,Wv.bind(null,n,i,r,e),void 0,null),qt===null)throw Error(he(349));is&30||Vv(n,e,r)}return r}function Vv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=At.updateQueue,e===null?(e={lastEffect:null,stores:null},At.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Wv(t,e,n,i){e.value=n,e.getSnapshot=i,$v(e)&&Yv(t)}function Xv(t,e,n){return n(function(){$v(e)&&Yv(t)})}function $v(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!gi(t,n)}catch{return!0}}function Yv(t){var e=Ki(t,1);e!==null&&pi(e,t,1,-1)}function Rm(t){var e=Mi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:t},e.queue=t,t=t.dispatch=xM.bind(null,At,t),[e.memoizedState,t]}function xa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=At.updateQueue,e===null?(e={lastEffect:null,stores:null},At.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function jv(){return Qn().memoizedState}function Gl(t,e,n,i){var r=Mi();At.flags|=t,r.memoizedState=xa(1|e,n,void 0,i===void 0?null:i)}function Vc(t,e,n,i){var r=Qn();i=i===void 0?null:i;var s=void 0;if(Bt!==null){var o=Bt.memoizedState;if(s=o.destroy,i!==null&&Oh(i,o.deps)){r.memoizedState=xa(e,n,s,i);return}}At.flags|=t,r.memoizedState=xa(1|e,n,s,i)}function Pm(t,e){return Gl(8390656,8,t,e)}function Gh(t,e){return Vc(2048,8,t,e)}function qv(t,e){return Vc(4,2,t,e)}function Zv(t,e){return Vc(4,4,t,e)}function Kv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Jv(t,e,n){return n=n!=null?n.concat([t]):null,Vc(4,4,Kv.bind(null,e,t),n)}function Hh(){}function Qv(t,e){var n=Qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Oh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function e_(t,e){var n=Qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Oh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function t_(t,e,n){return is&21?(gi(n,e)||(n=ov(),At.lanes|=n,rs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,bn=!0),t.memoizedState=n)}function vM(t,e){var n=dt;dt=n!==0&&4>n?n:4,t(!0);var i=wu.transition;wu.transition={};try{t(!1),e()}finally{dt=n,wu.transition=i}}function n_(){return Qn().memoizedState}function _M(t,e,n){var i=Ar(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},i_(t))r_(e,n);else if(n=Ov(t,e,n,i),n!==null){var r=Mn();pi(n,t,i,r),s_(n,e,i)}}function xM(t,e,n){var i=Ar(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(i_(t))r_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,gi(a,o)){var l=e.interleaved;l===null?(r.next=r,Nh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Ov(t,e,r,i),n!==null&&(r=Mn(),pi(n,t,i,r),s_(n,e,i))}}function i_(t){var e=t.alternate;return t===At||e!==null&&e===At}function r_(t,e){Zo=vc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function s_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,xh(t,n)}}var _c={readContext:Jn,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useInsertionEffect:an,useLayoutEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useMutableSource:an,useSyncExternalStore:an,useId:an,unstable_isNewReconciler:!1},yM={readContext:Jn,useCallback:function(t,e){return Mi().memoizedState=[t,e===void 0?null:e],t},useContext:Jn,useEffect:Pm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Gl(4194308,4,Kv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Gl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Gl(4,2,t,e)},useMemo:function(t,e){var n=Mi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Mi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=_M.bind(null,At,t),[i.memoizedState,t]},useRef:function(t){var e=Mi();return t={current:t},e.memoizedState=t},useState:Rm,useDebugValue:Hh,useDeferredValue:function(t){return Mi().memoizedState=t},useTransition:function(){var t=Rm(!1),e=t[0];return t=vM.bind(null,t[1]),Mi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=At,r=Mi();if(Mt){if(n===void 0)throw Error(he(407));n=n()}else{if(n=e(),qt===null)throw Error(he(349));is&30||Vv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Pm(Xv.bind(null,i,s,t),[t]),i.flags|=2048,xa(9,Wv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Mi(),e=qt.identifierPrefix;if(Mt){var n=Hi,i=Gi;n=(i&~(1<<32-hi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=va++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=gM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},SM={readContext:Jn,useCallback:Qv,useContext:Jn,useEffect:Gh,useImperativeHandle:Jv,useInsertionEffect:qv,useLayoutEffect:Zv,useMemo:e_,useReducer:Tu,useRef:jv,useState:function(){return Tu(_a)},useDebugValue:Hh,useDeferredValue:function(t){var e=Qn();return t_(e,Bt.memoizedState,t)},useTransition:function(){var t=Tu(_a)[0],e=Qn().memoizedState;return[t,e]},useMutableSource:Gv,useSyncExternalStore:Hv,useId:n_,unstable_isNewReconciler:!1},MM={readContext:Jn,useCallback:Qv,useContext:Jn,useEffect:Gh,useImperativeHandle:Jv,useInsertionEffect:qv,useLayoutEffect:Zv,useMemo:e_,useReducer:Au,useRef:jv,useState:function(){return Au(_a)},useDebugValue:Hh,useDeferredValue:function(t){var e=Qn();return Bt===null?e.memoizedState=t:t_(e,Bt.memoizedState,t)},useTransition:function(){var t=Au(_a)[0],e=Qn().memoizedState;return[t,e]},useMutableSource:Gv,useSyncExternalStore:Hv,useId:n_,unstable_isNewReconciler:!1};function ai(t,e){if(t&&t.defaultProps){e=bt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Xd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:bt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Wc={isMounted:function(t){return(t=t._reactInternals)?us(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Mn(),r=Ar(t),s=Wi(i,r);s.payload=e,n!=null&&(s.callback=n),e=wr(t,s,r),e!==null&&(pi(e,t,r,i),zl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Mn(),r=Ar(t),s=Wi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=wr(t,s,r),e!==null&&(pi(e,t,r,i),zl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Mn(),i=Ar(t),r=Wi(n,i);r.tag=2,e!=null&&(r.callback=e),e=wr(t,r,i),e!==null&&(pi(e,t,i,n),zl(e,t,i))}};function Lm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!da(n,i)||!da(r,s):!0}function o_(t,e,n){var i=!1,r=Rr,s=e.contextType;return typeof s=="object"&&s!==null?s=Jn(s):(r=Pn(e)?ts:mn.current,i=e.contextTypes,s=(i=i!=null)?to(t,r):Rr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Wc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Dm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Wc.enqueueReplaceState(e,e.state,null)}function $d(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Ih(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Jn(s):(s=Pn(e)?ts:mn.current,r.context=to(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Xd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Wc.enqueueReplaceState(r,r.state,null),mc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function so(t,e){try{var n="",i=e;do n+=Zy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function bu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Yd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var EM=typeof WeakMap=="function"?WeakMap:Map;function a_(t,e,n){n=Wi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){yc||(yc=!0,rf=i),Yd(t,e)},n}function l_(t,e,n){n=Wi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Yd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Yd(t,e),typeof i!="function"&&(Tr===null?Tr=new Set([this]):Tr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Nm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new EM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=FM.bind(null,t,e,n),e.then(t,t))}function Im(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Um(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Wi(-1,1),e.tag=2,wr(n,e,1))),n.lanes|=1),t)}var wM=er.ReactCurrentOwner,bn=!1;function Sn(t,e,n,i){e.child=t===null?Fv(e,null,n,i):io(e,t.child,n,i)}function km(t,e,n,i,r){n=n.render;var s=e.ref;return Zs(e,r),i=zh(t,e,n,i,s,r),n=Bh(),t!==null&&!bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ji(t,e,r)):(Mt&&n&&bh(e),e.flags|=1,Sn(t,e,i,r),e.child)}function Fm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Zh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,c_(t,e,s,i,r)):(t=Xl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:da,n(o,i)&&t.ref===e.ref)return Ji(t,e,r)}return e.flags|=1,t=br(s,i),t.ref=e.ref,t.return=e,e.child=t}function c_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(da(s,i)&&t.ref===e.ref)if(bn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(bn=!0);else return e.lanes=t.lanes,Ji(t,e,r)}return jd(t,e,n,i,r)}function u_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},vt(Ws,Un),Un|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,vt(Ws,Un),Un|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,vt(Ws,Un),Un|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,vt(Ws,Un),Un|=i;return Sn(t,e,r,n),e.child}function d_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function jd(t,e,n,i,r){var s=Pn(n)?ts:mn.current;return s=to(e,s),Zs(e,r),n=zh(t,e,n,i,s,r),i=Bh(),t!==null&&!bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ji(t,e,r)):(Mt&&i&&bh(e),e.flags|=1,Sn(t,e,n,r),e.child)}function Om(t,e,n,i,r){if(Pn(n)){var s=!0;uc(e)}else s=!1;if(Zs(e,r),e.stateNode===null)Hl(t,e),o_(e,n,i),$d(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Jn(c):(c=Pn(n)?ts:mn.current,c=to(e,c));var v=n.getDerivedStateFromProps,m=typeof v=="function"||typeof o.getSnapshotBeforeUpdate=="function";m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Dm(e,o,i,c),dr=!1;var u=e.memoizedState;o.state=u,mc(e,i,o,r),l=e.memoizedState,a!==i||u!==l||Rn.current||dr?(typeof v=="function"&&(Xd(e,n,v,i),l=e.memoizedState),(a=dr||Lm(e,n,a,i,u,l,c))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,zv(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:ai(e.type,a),o.props=c,m=e.pendingProps,u=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Jn(l):(l=Pn(n)?ts:mn.current,l=to(e,l));var p=n.getDerivedStateFromProps;(v=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==m||u!==l)&&Dm(e,o,i,l),dr=!1,u=e.memoizedState,o.state=u,mc(e,i,o,r);var h=e.memoizedState;a!==m||u!==h||Rn.current||dr?(typeof p=="function"&&(Xd(e,n,p,i),h=e.memoizedState),(c=dr||Lm(e,n,c,i,u,h,l)||!1)?(v||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,h,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,h,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=h),o.props=i,o.state=h,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return qd(t,e,n,i,s,r)}function qd(t,e,n,i,r,s){d_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Em(e,n,!1),Ji(t,e,s);i=e.stateNode,wM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=io(e,t.child,null,s),e.child=io(e,null,a,s)):Sn(t,e,a,s),e.memoizedState=i.state,r&&Em(e,n,!0),e.child}function f_(t){var e=t.stateNode;e.pendingContext?Mm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Mm(t,e.context,!1),Uh(t,e.containerInfo)}function zm(t,e,n,i,r){return no(),Rh(r),e.flags|=256,Sn(t,e,n,i),e.child}var Zd={dehydrated:null,treeContext:null,retryLane:0};function Kd(t){return{baseLanes:t,cachePool:null,transitions:null}}function h_(t,e,n){var i=e.pendingProps,r=wt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),vt(wt,r&1),t===null)return Vd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Yc(o,i,0,null),t=Qr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Kd(n),e.memoizedState=Zd,t):Vh(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return TM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=br(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=br(a,s):(s=Qr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Kd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Zd,i}return s=t.child,t=s.sibling,i=br(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Vh(t,e){return e=Yc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ka(t,e,n,i){return i!==null&&Rh(i),io(e,t.child,null,n),t=Vh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function TM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=bu(Error(he(422))),Ka(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Yc({mode:"visible",children:i.children},r,0,null),s=Qr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&io(e,t.child,null,o),e.child.memoizedState=Kd(o),e.memoizedState=Zd,s);if(!(e.mode&1))return Ka(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(he(419)),i=bu(s,i,void 0),Ka(t,e,o,i)}if(a=(o&t.childLanes)!==0,bn||a){if(i=qt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ki(t,r),pi(i,t,r,-1))}return qh(),i=bu(Error(he(421))),Ka(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=OM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Fn=Er(r.nextSibling),On=e,Mt=!0,ci=null,t!==null&&(Yn[jn++]=Gi,Yn[jn++]=Hi,Yn[jn++]=ns,Gi=t.id,Hi=t.overflow,ns=e),e=Vh(e,i.children),e.flags|=4096,e)}function Bm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Wd(t.return,e,n)}function Cu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function p_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Sn(t,e,i.children,n),i=wt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bm(t,n,e);else if(t.tag===19)Bm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(vt(wt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&gc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Cu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&gc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Cu(e,!0,n,null,s);break;case"together":Cu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Hl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ji(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),rs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(he(153));if(e.child!==null){for(t=e.child,n=br(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=br(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function AM(t,e,n){switch(e.tag){case 3:f_(e),no();break;case 5:Bv(e);break;case 1:Pn(e.type)&&uc(e);break;case 4:Uh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;vt(hc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(vt(wt,wt.current&1),e.flags|=128,null):n&e.child.childLanes?h_(t,e,n):(vt(wt,wt.current&1),t=Ji(t,e,n),t!==null?t.sibling:null);vt(wt,wt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return p_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),vt(wt,wt.current),i)break;return null;case 22:case 23:return e.lanes=0,u_(t,e,n)}return Ji(t,e,n)}var m_,Jd,g_,v_;m_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Jd=function(){};g_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Zr(Ci.current);var s=null;switch(n){case"input":r=yd(t,r),i=yd(t,i),s=[];break;case"select":r=bt({},r,{value:void 0}),i=bt({},i,{value:void 0}),s=[];break;case"textarea":r=Ed(t,r),i=Ed(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=lc)}Td(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ra.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ra.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&_t("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};v_=function(t,e,n,i){n!==i&&(e.flags|=4)};function To(t,e){if(!Mt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function ln(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function bM(t,e,n){var i=e.pendingProps;switch(Ch(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(e),null;case 1:return Pn(e.type)&&cc(),ln(e),null;case 3:return i=e.stateNode,ro(),xt(Rn),xt(mn),Fh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(qa(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ci!==null&&(af(ci),ci=null))),Jd(t,e),ln(e),null;case 5:kh(e);var r=Zr(ga.current);if(n=e.type,t!==null&&e.stateNode!=null)g_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(he(166));return ln(e),null}if(t=Zr(Ci.current),qa(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ti]=e,i[pa]=s,t=(e.mode&1)!==0,n){case"dialog":_t("cancel",i),_t("close",i);break;case"iframe":case"object":case"embed":_t("load",i);break;case"video":case"audio":for(r=0;r<Go.length;r++)_t(Go[r],i);break;case"source":_t("error",i);break;case"img":case"image":case"link":_t("error",i),_t("load",i);break;case"details":_t("toggle",i);break;case"input":qp(i,s),_t("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},_t("invalid",i);break;case"textarea":Kp(i,s),_t("invalid",i)}Td(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&ja(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&ja(i.textContent,a,t),r=["children",""+a]):ra.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&_t("scroll",i)}switch(n){case"input":Ba(i),Zp(i,s,!0);break;case"textarea":Ba(i),Jp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=lc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=X0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Ti]=e,t[pa]=i,m_(t,e,!1,!1),e.stateNode=t;e:{switch(o=Ad(n,i),n){case"dialog":_t("cancel",t),_t("close",t),r=i;break;case"iframe":case"object":case"embed":_t("load",t),r=i;break;case"video":case"audio":for(r=0;r<Go.length;r++)_t(Go[r],t);r=i;break;case"source":_t("error",t),r=i;break;case"img":case"image":case"link":_t("error",t),_t("load",t),r=i;break;case"details":_t("toggle",t),r=i;break;case"input":qp(t,i),r=yd(t,i),_t("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=bt({},i,{value:void 0}),_t("invalid",t);break;case"textarea":Kp(t,i),r=Ed(t,i),_t("invalid",t);break;default:r=i}Td(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?j0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&$0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&sa(t,l):typeof l=="number"&&sa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ra.hasOwnProperty(s)?l!=null&&s==="onScroll"&&_t("scroll",t):l!=null&&hh(t,s,l,o))}switch(n){case"input":Ba(t),Zp(t,i,!1);break;case"textarea":Ba(t),Jp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Cr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?$s(t,!!i.multiple,s,!1):i.defaultValue!=null&&$s(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=lc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return ln(e),null;case 6:if(t&&e.stateNode!=null)v_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(he(166));if(n=Zr(ga.current),Zr(Ci.current),qa(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ti]=e,(s=i.nodeValue!==n)&&(t=On,t!==null))switch(t.tag){case 3:ja(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ja(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ti]=e,e.stateNode=i}return ln(e),null;case 13:if(xt(wt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Mt&&Fn!==null&&e.mode&1&&!(e.flags&128))Uv(),no(),e.flags|=98560,s=!1;else if(s=qa(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(he(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(he(317));s[Ti]=e}else no(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;ln(e),s=!1}else ci!==null&&(af(ci),ci=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||wt.current&1?Gt===0&&(Gt=3):qh())),e.updateQueue!==null&&(e.flags|=4),ln(e),null);case 4:return ro(),Jd(t,e),t===null&&fa(e.stateNode.containerInfo),ln(e),null;case 10:return Dh(e.type._context),ln(e),null;case 17:return Pn(e.type)&&cc(),ln(e),null;case 19:if(xt(wt),s=e.memoizedState,s===null)return ln(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)To(s,!1);else{if(Gt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=gc(t),o!==null){for(e.flags|=128,To(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return vt(wt,wt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Nt()>oo&&(e.flags|=128,i=!0,To(s,!1),e.lanes=4194304)}else{if(!i)if(t=gc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),To(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Mt)return ln(e),null}else 2*Nt()-s.renderingStartTime>oo&&n!==1073741824&&(e.flags|=128,i=!0,To(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Nt(),e.sibling=null,n=wt.current,vt(wt,i?n&1|2:n&1),e):(ln(e),null);case 22:case 23:return jh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Un&1073741824&&(ln(e),e.subtreeFlags&6&&(e.flags|=8192)):ln(e),null;case 24:return null;case 25:return null}throw Error(he(156,e.tag))}function CM(t,e){switch(Ch(e),e.tag){case 1:return Pn(e.type)&&cc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ro(),xt(Rn),xt(mn),Fh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return kh(e),null;case 13:if(xt(wt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(he(340));no()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return xt(wt),null;case 4:return ro(),null;case 10:return Dh(e.type._context),null;case 22:case 23:return jh(),null;case 24:return null;default:return null}}var Ja=!1,dn=!1,RM=typeof WeakSet=="function"?WeakSet:Set,Ce=null;function Vs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Lt(t,e,i)}else n.current=null}function Qd(t,e,n){try{n()}catch(i){Lt(t,e,i)}}var Gm=!1;function PM(t,e){if(kd=sc,t=Mv(),Ah(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,v=0,m=t,u=null;t:for(;;){for(var p;m!==n||r!==0&&m.nodeType!==3||(a=o+r),m!==s||i!==0&&m.nodeType!==3||(l=o+i),m.nodeType===3&&(o+=m.nodeValue.length),(p=m.firstChild)!==null;)u=m,m=p;for(;;){if(m===t)break t;if(u===n&&++c===r&&(a=o),u===s&&++v===i&&(l=o),(p=m.nextSibling)!==null)break;m=u,u=m.parentNode}m=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Fd={focusedElem:t,selectionRange:n},sc=!1,Ce=e;Ce!==null;)if(e=Ce,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ce=t;else for(;Ce!==null;){e=Ce;try{var h=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(h!==null){var x=h.memoizedProps,g=h.memoizedState,d=e.stateNode,f=d.getSnapshotBeforeUpdate(e.elementType===e.type?x:ai(e.type,x),g);d.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(he(163))}}catch(y){Lt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Ce=t;break}Ce=e.return}return h=Gm,Gm=!1,h}function Ko(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Qd(e,n,s)}r=r.next}while(r!==i)}}function Xc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function ef(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function __(t){var e=t.alternate;e!==null&&(t.alternate=null,__(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ti],delete e[pa],delete e[Bd],delete e[fM],delete e[hM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function x_(t){return t.tag===5||t.tag===3||t.tag===4}function Hm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||x_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function tf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=lc));else if(i!==4&&(t=t.child,t!==null))for(tf(t,e,n),t=t.sibling;t!==null;)tf(t,e,n),t=t.sibling}function nf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(nf(t,e,n),t=t.sibling;t!==null;)nf(t,e,n),t=t.sibling}var Qt=null,li=!1;function ir(t,e,n){for(n=n.child;n!==null;)y_(t,e,n),n=n.sibling}function y_(t,e,n){if(bi&&typeof bi.onCommitFiberUnmount=="function")try{bi.onCommitFiberUnmount(Fc,n)}catch{}switch(n.tag){case 5:dn||Vs(n,e);case 6:var i=Qt,r=li;Qt=null,ir(t,e,n),Qt=i,li=r,Qt!==null&&(li?(t=Qt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Qt.removeChild(n.stateNode));break;case 18:Qt!==null&&(li?(t=Qt,n=n.stateNode,t.nodeType===8?Su(t.parentNode,n):t.nodeType===1&&Su(t,n),ca(t)):Su(Qt,n.stateNode));break;case 4:i=Qt,r=li,Qt=n.stateNode.containerInfo,li=!0,ir(t,e,n),Qt=i,li=r;break;case 0:case 11:case 14:case 15:if(!dn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Qd(n,e,o),r=r.next}while(r!==i)}ir(t,e,n);break;case 1:if(!dn&&(Vs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Lt(n,e,a)}ir(t,e,n);break;case 21:ir(t,e,n);break;case 22:n.mode&1?(dn=(i=dn)||n.memoizedState!==null,ir(t,e,n),dn=i):ir(t,e,n);break;default:ir(t,e,n)}}function Vm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new RM),e.forEach(function(i){var r=zM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ii(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Qt=a.stateNode,li=!1;break e;case 3:Qt=a.stateNode.containerInfo,li=!0;break e;case 4:Qt=a.stateNode.containerInfo,li=!0;break e}a=a.return}if(Qt===null)throw Error(he(160));y_(s,o,r),Qt=null,li=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Lt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)S_(e,t),e=e.sibling}function S_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ii(e,t),_i(t),i&4){try{Ko(3,t,t.return),Xc(3,t)}catch(x){Lt(t,t.return,x)}try{Ko(5,t,t.return)}catch(x){Lt(t,t.return,x)}}break;case 1:ii(e,t),_i(t),i&512&&n!==null&&Vs(n,n.return);break;case 5:if(ii(e,t),_i(t),i&512&&n!==null&&Vs(n,n.return),t.flags&32){var r=t.stateNode;try{sa(r,"")}catch(x){Lt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&V0(r,s),Ad(a,o);var c=Ad(a,s);for(o=0;o<l.length;o+=2){var v=l[o],m=l[o+1];v==="style"?j0(r,m):v==="dangerouslySetInnerHTML"?$0(r,m):v==="children"?sa(r,m):hh(r,v,m,c)}switch(a){case"input":Sd(r,s);break;case"textarea":W0(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?$s(r,!!s.multiple,p,!1):u!==!!s.multiple&&(s.defaultValue!=null?$s(r,!!s.multiple,s.defaultValue,!0):$s(r,!!s.multiple,s.multiple?[]:"",!1))}r[pa]=s}catch(x){Lt(t,t.return,x)}}break;case 6:if(ii(e,t),_i(t),i&4){if(t.stateNode===null)throw Error(he(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){Lt(t,t.return,x)}}break;case 3:if(ii(e,t),_i(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ca(e.containerInfo)}catch(x){Lt(t,t.return,x)}break;case 4:ii(e,t),_i(t);break;case 13:ii(e,t),_i(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||($h=Nt())),i&4&&Vm(t);break;case 22:if(v=n!==null&&n.memoizedState!==null,t.mode&1?(dn=(c=dn)||v,ii(e,t),dn=c):ii(e,t),_i(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!v&&t.mode&1)for(Ce=t,v=t.child;v!==null;){for(m=Ce=v;Ce!==null;){switch(u=Ce,p=u.child,u.tag){case 0:case 11:case 14:case 15:Ko(4,u,u.return);break;case 1:Vs(u,u.return);var h=u.stateNode;if(typeof h.componentWillUnmount=="function"){i=u,n=u.return;try{e=i,h.props=e.memoizedProps,h.state=e.memoizedState,h.componentWillUnmount()}catch(x){Lt(i,n,x)}}break;case 5:Vs(u,u.return);break;case 22:if(u.memoizedState!==null){Xm(m);continue}}p!==null?(p.return=u,Ce=p):Xm(m)}v=v.sibling}e:for(v=null,m=t;;){if(m.tag===5){if(v===null){v=m;try{r=m.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=m.stateNode,l=m.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Y0("display",o))}catch(x){Lt(t,t.return,x)}}}else if(m.tag===6){if(v===null)try{m.stateNode.nodeValue=c?"":m.memoizedProps}catch(x){Lt(t,t.return,x)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===t)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;v===m&&(v=null),m=m.return}v===m&&(v=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:ii(e,t),_i(t),i&4&&Vm(t);break;case 21:break;default:ii(e,t),_i(t)}}function _i(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(x_(n)){var i=n;break e}n=n.return}throw Error(he(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(sa(r,""),i.flags&=-33);var s=Hm(t);nf(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Hm(t);tf(t,a,o);break;default:throw Error(he(161))}}catch(l){Lt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function LM(t,e,n){Ce=t,M_(t)}function M_(t,e,n){for(var i=(t.mode&1)!==0;Ce!==null;){var r=Ce,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ja;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||dn;a=Ja;var c=dn;if(Ja=o,(dn=l)&&!c)for(Ce=r;Ce!==null;)o=Ce,l=o.child,o.tag===22&&o.memoizedState!==null?$m(r):l!==null?(l.return=o,Ce=l):$m(r);for(;s!==null;)Ce=s,M_(s),s=s.sibling;Ce=r,Ja=a,dn=c}Wm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ce=s):Wm(t)}}function Wm(t){for(;Ce!==null;){var e=Ce;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:dn||Xc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!dn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ai(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Cm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Cm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var v=c.memoizedState;if(v!==null){var m=v.dehydrated;m!==null&&ca(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(he(163))}dn||e.flags&512&&ef(e)}catch(u){Lt(e,e.return,u)}}if(e===t){Ce=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ce=n;break}Ce=e.return}}function Xm(t){for(;Ce!==null;){var e=Ce;if(e===t){Ce=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ce=n;break}Ce=e.return}}function $m(t){for(;Ce!==null;){var e=Ce;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Xc(4,e)}catch(l){Lt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Lt(e,r,l)}}var s=e.return;try{ef(e)}catch(l){Lt(e,s,l)}break;case 5:var o=e.return;try{ef(e)}catch(l){Lt(e,o,l)}}}catch(l){Lt(e,e.return,l)}if(e===t){Ce=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ce=a;break}Ce=e.return}}var DM=Math.ceil,xc=er.ReactCurrentDispatcher,Wh=er.ReactCurrentOwner,Kn=er.ReactCurrentBatchConfig,nt=0,qt=null,Ft=null,tn=0,Un=0,Ws=Ur(0),Gt=0,ya=null,rs=0,$c=0,Xh=0,Jo=null,An=null,$h=0,oo=1/0,Oi=null,yc=!1,rf=null,Tr=null,Qa=!1,gr=null,Sc=0,Qo=0,sf=null,Vl=-1,Wl=0;function Mn(){return nt&6?Nt():Vl!==-1?Vl:Vl=Nt()}function Ar(t){return t.mode&1?nt&2&&tn!==0?tn&-tn:mM.transition!==null?(Wl===0&&(Wl=ov()),Wl):(t=dt,t!==0||(t=window.event,t=t===void 0?16:hv(t.type)),t):1}function pi(t,e,n,i){if(50<Qo)throw Qo=0,sf=null,Error(he(185));Ra(t,n,i),(!(nt&2)||t!==qt)&&(t===qt&&(!(nt&2)&&($c|=n),Gt===4&&hr(t,tn)),Ln(t,i),n===1&&nt===0&&!(e.mode&1)&&(oo=Nt()+500,Hc&&kr()))}function Ln(t,e){var n=t.callbackNode;mS(t,e);var i=rc(t,t===qt?tn:0);if(i===0)n!==null&&tm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&tm(n),e===1)t.tag===0?pM(Ym.bind(null,t)):Dv(Ym.bind(null,t)),uM(function(){!(nt&6)&&kr()}),n=null;else{switch(av(i)){case 1:n=_h;break;case 4:n=rv;break;case 16:n=ic;break;case 536870912:n=sv;break;default:n=ic}n=P_(n,E_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function E_(t,e){if(Vl=-1,Wl=0,nt&6)throw Error(he(327));var n=t.callbackNode;if(Ks()&&t.callbackNode!==n)return null;var i=rc(t,t===qt?tn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Mc(t,i);else{e=i;var r=nt;nt|=2;var s=T_();(qt!==t||tn!==e)&&(Oi=null,oo=Nt()+500,Jr(t,e));do try{UM();break}catch(a){w_(t,a)}while(!0);Lh(),xc.current=s,nt=r,Ft!==null?e=0:(qt=null,tn=0,e=Gt)}if(e!==0){if(e===2&&(r=Ld(t),r!==0&&(i=r,e=of(t,r))),e===1)throw n=ya,Jr(t,0),hr(t,i),Ln(t,Nt()),n;if(e===6)hr(t,i);else{if(r=t.current.alternate,!(i&30)&&!NM(r)&&(e=Mc(t,i),e===2&&(s=Ld(t),s!==0&&(i=s,e=of(t,s))),e===1))throw n=ya,Jr(t,0),hr(t,i),Ln(t,Nt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(he(345));case 2:Yr(t,An,Oi);break;case 3:if(hr(t,i),(i&130023424)===i&&(e=$h+500-Nt(),10<e)){if(rc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Mn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=zd(Yr.bind(null,t,An,Oi),e);break}Yr(t,An,Oi);break;case 4:if(hr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-hi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Nt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*DM(i/1960))-i,10<i){t.timeoutHandle=zd(Yr.bind(null,t,An,Oi),i);break}Yr(t,An,Oi);break;case 5:Yr(t,An,Oi);break;default:throw Error(he(329))}}}return Ln(t,Nt()),t.callbackNode===n?E_.bind(null,t):null}function of(t,e){var n=Jo;return t.current.memoizedState.isDehydrated&&(Jr(t,e).flags|=256),t=Mc(t,e),t!==2&&(e=An,An=n,e!==null&&af(e)),t}function af(t){An===null?An=t:An.push.apply(An,t)}function NM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!gi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function hr(t,e){for(e&=~Xh,e&=~$c,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-hi(e),i=1<<n;t[n]=-1,e&=~i}}function Ym(t){if(nt&6)throw Error(he(327));Ks();var e=rc(t,0);if(!(e&1))return Ln(t,Nt()),null;var n=Mc(t,e);if(t.tag!==0&&n===2){var i=Ld(t);i!==0&&(e=i,n=of(t,i))}if(n===1)throw n=ya,Jr(t,0),hr(t,e),Ln(t,Nt()),n;if(n===6)throw Error(he(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Yr(t,An,Oi),Ln(t,Nt()),null}function Yh(t,e){var n=nt;nt|=1;try{return t(e)}finally{nt=n,nt===0&&(oo=Nt()+500,Hc&&kr())}}function ss(t){gr!==null&&gr.tag===0&&!(nt&6)&&Ks();var e=nt;nt|=1;var n=Kn.transition,i=dt;try{if(Kn.transition=null,dt=1,t)return t()}finally{dt=i,Kn.transition=n,nt=e,!(nt&6)&&kr()}}function jh(){Un=Ws.current,xt(Ws)}function Jr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,cM(n)),Ft!==null)for(n=Ft.return;n!==null;){var i=n;switch(Ch(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&cc();break;case 3:ro(),xt(Rn),xt(mn),Fh();break;case 5:kh(i);break;case 4:ro();break;case 13:xt(wt);break;case 19:xt(wt);break;case 10:Dh(i.type._context);break;case 22:case 23:jh()}n=n.return}if(qt=t,Ft=t=br(t.current,null),tn=Un=e,Gt=0,ya=null,Xh=$c=rs=0,An=Jo=null,qr!==null){for(e=0;e<qr.length;e++)if(n=qr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}qr=null}return t}function w_(t,e){do{var n=Ft;try{if(Lh(),Bl.current=_c,vc){for(var i=At.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}vc=!1}if(is=0,jt=Bt=At=null,Zo=!1,va=0,Wh.current=null,n===null||n.return===null){Gt=1,ya=e,Ft=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=tn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,v=a,m=v.tag;if(!(v.mode&1)&&(m===0||m===11||m===15)){var u=v.alternate;u?(v.updateQueue=u.updateQueue,v.memoizedState=u.memoizedState,v.lanes=u.lanes):(v.updateQueue=null,v.memoizedState=null)}var p=Im(o);if(p!==null){p.flags&=-257,Um(p,o,a,s,e),p.mode&1&&Nm(s,c,e),e=p,l=c;var h=e.updateQueue;if(h===null){var x=new Set;x.add(l),e.updateQueue=x}else h.add(l);break e}else{if(!(e&1)){Nm(s,c,e),qh();break e}l=Error(he(426))}}else if(Mt&&a.mode&1){var g=Im(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),Um(g,o,a,s,e),Rh(so(l,a));break e}}s=l=so(l,a),Gt!==4&&(Gt=2),Jo===null?Jo=[s]:Jo.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=a_(s,l,e);bm(s,d);break e;case 1:a=l;var f=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof f.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Tr===null||!Tr.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=l_(s,a,e);bm(s,y);break e}}s=s.return}while(s!==null)}b_(n)}catch(w){e=w,Ft===n&&n!==null&&(Ft=n=n.return);continue}break}while(!0)}function T_(){var t=xc.current;return xc.current=_c,t===null?_c:t}function qh(){(Gt===0||Gt===3||Gt===2)&&(Gt=4),qt===null||!(rs&268435455)&&!($c&268435455)||hr(qt,tn)}function Mc(t,e){var n=nt;nt|=2;var i=T_();(qt!==t||tn!==e)&&(Oi=null,Jr(t,e));do try{IM();break}catch(r){w_(t,r)}while(!0);if(Lh(),nt=n,xc.current=i,Ft!==null)throw Error(he(261));return qt=null,tn=0,Gt}function IM(){for(;Ft!==null;)A_(Ft)}function UM(){for(;Ft!==null&&!oS();)A_(Ft)}function A_(t){var e=R_(t.alternate,t,Un);t.memoizedProps=t.pendingProps,e===null?b_(t):Ft=e,Wh.current=null}function b_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=CM(n,e),n!==null){n.flags&=32767,Ft=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Gt=6,Ft=null;return}}else if(n=bM(n,e,Un),n!==null){Ft=n;return}if(e=e.sibling,e!==null){Ft=e;return}Ft=e=t}while(e!==null);Gt===0&&(Gt=5)}function Yr(t,e,n){var i=dt,r=Kn.transition;try{Kn.transition=null,dt=1,kM(t,e,n,i)}finally{Kn.transition=r,dt=i}return null}function kM(t,e,n,i){do Ks();while(gr!==null);if(nt&6)throw Error(he(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(he(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(gS(t,s),t===qt&&(Ft=qt=null,tn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Qa||(Qa=!0,P_(ic,function(){return Ks(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Kn.transition,Kn.transition=null;var o=dt;dt=1;var a=nt;nt|=4,Wh.current=null,PM(t,n),S_(n,t),nM(Fd),sc=!!kd,Fd=kd=null,t.current=n,LM(n),aS(),nt=a,dt=o,Kn.transition=s}else t.current=n;if(Qa&&(Qa=!1,gr=t,Sc=r),s=t.pendingLanes,s===0&&(Tr=null),uS(n.stateNode),Ln(t,Nt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(yc)throw yc=!1,t=rf,rf=null,t;return Sc&1&&t.tag!==0&&Ks(),s=t.pendingLanes,s&1?t===sf?Qo++:(Qo=0,sf=t):Qo=0,kr(),null}function Ks(){if(gr!==null){var t=av(Sc),e=Kn.transition,n=dt;try{if(Kn.transition=null,dt=16>t?16:t,gr===null)var i=!1;else{if(t=gr,gr=null,Sc=0,nt&6)throw Error(he(331));var r=nt;for(nt|=4,Ce=t.current;Ce!==null;){var s=Ce,o=s.child;if(Ce.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ce=c;Ce!==null;){var v=Ce;switch(v.tag){case 0:case 11:case 15:Ko(8,v,s)}var m=v.child;if(m!==null)m.return=v,Ce=m;else for(;Ce!==null;){v=Ce;var u=v.sibling,p=v.return;if(__(v),v===c){Ce=null;break}if(u!==null){u.return=p,Ce=u;break}Ce=p}}}var h=s.alternate;if(h!==null){var x=h.child;if(x!==null){h.child=null;do{var g=x.sibling;x.sibling=null,x=g}while(x!==null)}}Ce=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ce=o;else e:for(;Ce!==null;){if(s=Ce,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ko(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ce=d;break e}Ce=s.return}}var f=t.current;for(Ce=f;Ce!==null;){o=Ce;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Ce=_;else e:for(o=f;Ce!==null;){if(a=Ce,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Xc(9,a)}}catch(w){Lt(a,a.return,w)}if(a===o){Ce=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Ce=y;break e}Ce=a.return}}if(nt=r,kr(),bi&&typeof bi.onPostCommitFiberRoot=="function")try{bi.onPostCommitFiberRoot(Fc,t)}catch{}i=!0}return i}finally{dt=n,Kn.transition=e}}return!1}function jm(t,e,n){e=so(n,e),e=a_(t,e,1),t=wr(t,e,1),e=Mn(),t!==null&&(Ra(t,1,e),Ln(t,e))}function Lt(t,e,n){if(t.tag===3)jm(t,t,n);else for(;e!==null;){if(e.tag===3){jm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Tr===null||!Tr.has(i))){t=so(n,t),t=l_(e,t,1),e=wr(e,t,1),t=Mn(),e!==null&&(Ra(e,1,t),Ln(e,t));break}}e=e.return}}function FM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Mn(),t.pingedLanes|=t.suspendedLanes&n,qt===t&&(tn&n)===n&&(Gt===4||Gt===3&&(tn&130023424)===tn&&500>Nt()-$h?Jr(t,0):Xh|=n),Ln(t,e)}function C_(t,e){e===0&&(t.mode&1?(e=Va,Va<<=1,!(Va&130023424)&&(Va=4194304)):e=1);var n=Mn();t=Ki(t,e),t!==null&&(Ra(t,e,n),Ln(t,n))}function OM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),C_(t,n)}function zM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(he(314))}i!==null&&i.delete(e),C_(t,n)}var R_;R_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Rn.current)bn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return bn=!1,AM(t,e,n);bn=!!(t.flags&131072)}else bn=!1,Mt&&e.flags&1048576&&Nv(e,fc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Hl(t,e),t=e.pendingProps;var r=to(e,mn.current);Zs(e,n),r=zh(null,e,i,t,r,n);var s=Bh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Pn(i)?(s=!0,uc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Ih(e),r.updater=Wc,e.stateNode=r,r._reactInternals=e,$d(e,i,t,n),e=qd(null,e,i,!0,s,n)):(e.tag=0,Mt&&s&&bh(e),Sn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Hl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=GM(i),t=ai(i,t),r){case 0:e=jd(null,e,i,t,n);break e;case 1:e=Om(null,e,i,t,n);break e;case 11:e=km(null,e,i,t,n);break e;case 14:e=Fm(null,e,i,ai(i.type,t),n);break e}throw Error(he(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),jd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Om(t,e,i,r,n);case 3:e:{if(f_(e),t===null)throw Error(he(387));i=e.pendingProps,s=e.memoizedState,r=s.element,zv(t,e),mc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=so(Error(he(423)),e),e=zm(t,e,i,n,r);break e}else if(i!==r){r=so(Error(he(424)),e),e=zm(t,e,i,n,r);break e}else for(Fn=Er(e.stateNode.containerInfo.firstChild),On=e,Mt=!0,ci=null,n=Fv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(no(),i===r){e=Ji(t,e,n);break e}Sn(t,e,i,n)}e=e.child}return e;case 5:return Bv(e),t===null&&Vd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Od(i,r)?o=null:s!==null&&Od(i,s)&&(e.flags|=32),d_(t,e),Sn(t,e,o,n),e.child;case 6:return t===null&&Vd(e),null;case 13:return h_(t,e,n);case 4:return Uh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=io(e,null,i,n):Sn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),km(t,e,i,r,n);case 7:return Sn(t,e,e.pendingProps,n),e.child;case 8:return Sn(t,e,e.pendingProps.children,n),e.child;case 12:return Sn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,vt(hc,i._currentValue),i._currentValue=o,s!==null)if(gi(s.value,o)){if(s.children===r.children&&!Rn.current){e=Ji(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Wi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var v=c.pending;v===null?l.next=l:(l.next=v.next,v.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Wd(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(he(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Wd(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Sn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Zs(e,n),r=Jn(r),i=i(r),e.flags|=1,Sn(t,e,i,n),e.child;case 14:return i=e.type,r=ai(i,e.pendingProps),r=ai(i.type,r),Fm(t,e,i,r,n);case 15:return c_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Hl(t,e),e.tag=1,Pn(i)?(t=!0,uc(e)):t=!1,Zs(e,n),o_(e,i,r),$d(e,i,r,n),qd(null,e,i,!0,t,n);case 19:return p_(t,e,n);case 22:return u_(t,e,n)}throw Error(he(156,e.tag))};function P_(t,e){return iv(t,e)}function BM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,e,n,i){return new BM(t,e,n,i)}function Zh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function GM(t){if(typeof t=="function")return Zh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===mh)return 11;if(t===gh)return 14}return 2}function br(t,e){var n=t.alternate;return n===null?(n=Zn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Xl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Zh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Is:return Qr(n.children,r,s,e);case ph:o=8,r|=8;break;case gd:return t=Zn(12,n,e,r|2),t.elementType=gd,t.lanes=s,t;case vd:return t=Zn(13,n,e,r),t.elementType=vd,t.lanes=s,t;case _d:return t=Zn(19,n,e,r),t.elementType=_d,t.lanes=s,t;case B0:return Yc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case O0:o=10;break e;case z0:o=9;break e;case mh:o=11;break e;case gh:o=14;break e;case ur:o=16,i=null;break e}throw Error(he(130,t==null?t:typeof t,""))}return e=Zn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Qr(t,e,n,i){return t=Zn(7,t,i,e),t.lanes=n,t}function Yc(t,e,n,i){return t=Zn(22,t,i,e),t.elementType=B0,t.lanes=n,t.stateNode={isHidden:!1},t}function Ru(t,e,n){return t=Zn(6,t,null,e),t.lanes=n,t}function Pu(t,e,n){return e=Zn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function HM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=uu(0),this.expirationTimes=uu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=uu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Kh(t,e,n,i,r,s,o,a,l){return t=new HM(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Zn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ih(s),t}function VM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ns,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function L_(t){if(!t)return Rr;t=t._reactInternals;e:{if(us(t)!==t||t.tag!==1)throw Error(he(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Pn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(he(171))}if(t.tag===1){var n=t.type;if(Pn(n))return Lv(t,n,e)}return e}function D_(t,e,n,i,r,s,o,a,l){return t=Kh(n,i,!0,t,r,s,o,a,l),t.context=L_(null),n=t.current,i=Mn(),r=Ar(n),s=Wi(i,r),s.callback=e??null,wr(n,s,r),t.current.lanes=r,Ra(t,r,i),Ln(t,i),t}function jc(t,e,n,i){var r=e.current,s=Mn(),o=Ar(r);return n=L_(n),e.context===null?e.context=n:e.pendingContext=n,e=Wi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=wr(r,e,o),t!==null&&(pi(t,r,o,s),zl(t,r,o)),o}function Ec(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function qm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Jh(t,e){qm(t,e),(t=t.alternate)&&qm(t,e)}function WM(){return null}var N_=typeof reportError=="function"?reportError:function(t){console.error(t)};function Qh(t){this._internalRoot=t}qc.prototype.render=Qh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(he(409));jc(t,e,null,null)};qc.prototype.unmount=Qh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ss(function(){jc(null,t,null,null)}),e[Zi]=null}};function qc(t){this._internalRoot=t}qc.prototype.unstable_scheduleHydration=function(t){if(t){var e=uv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<fr.length&&e!==0&&e<fr[n].priority;n++);fr.splice(n,0,t),n===0&&fv(t)}};function ep(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Zc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Zm(){}function XM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Ec(o);s.call(c)}}var o=D_(e,i,t,0,null,!1,!1,"",Zm);return t._reactRootContainer=o,t[Zi]=o.current,fa(t.nodeType===8?t.parentNode:t),ss(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Ec(l);a.call(c)}}var l=Kh(t,0,!1,null,null,!1,!1,"",Zm);return t._reactRootContainer=l,t[Zi]=l.current,fa(t.nodeType===8?t.parentNode:t),ss(function(){jc(e,l,n,i)}),l}function Kc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Ec(o);a.call(l)}}jc(e,o,t,r)}else o=XM(n,e,t,r,i);return Ec(o)}lv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Bo(e.pendingLanes);n!==0&&(xh(e,n|1),Ln(e,Nt()),!(nt&6)&&(oo=Nt()+500,kr()))}break;case 13:ss(function(){var i=Ki(t,1);if(i!==null){var r=Mn();pi(i,t,1,r)}}),Jh(t,1)}};yh=function(t){if(t.tag===13){var e=Ki(t,134217728);if(e!==null){var n=Mn();pi(e,t,134217728,n)}Jh(t,134217728)}};cv=function(t){if(t.tag===13){var e=Ar(t),n=Ki(t,e);if(n!==null){var i=Mn();pi(n,t,e,i)}Jh(t,e)}};uv=function(){return dt};dv=function(t,e){var n=dt;try{return dt=t,e()}finally{dt=n}};Cd=function(t,e,n){switch(e){case"input":if(Sd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Gc(i);if(!r)throw Error(he(90));H0(i),Sd(i,r)}}}break;case"textarea":W0(t,n);break;case"select":e=n.value,e!=null&&$s(t,!!n.multiple,e,!1)}};K0=Yh;J0=ss;var $M={usingClientEntryPoint:!1,Events:[La,Os,Gc,q0,Z0,Yh]},Ao={findFiberByHostInstance:jr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},YM={bundleType:Ao.bundleType,version:Ao.version,rendererPackageName:Ao.rendererPackageName,rendererConfig:Ao.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:er.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=tv(t),t===null?null:t.stateNode},findFiberByHostInstance:Ao.findFiberByHostInstance||WM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var el=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!el.isDisabled&&el.supportsFiber)try{Fc=el.inject(YM),bi=el}catch{}}Bn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$M;Bn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ep(e))throw Error(he(200));return VM(t,e,null,n)};Bn.createRoot=function(t,e){if(!ep(t))throw Error(he(299));var n=!1,i="",r=N_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Kh(t,1,!1,null,null,n,!1,i,r),t[Zi]=e.current,fa(t.nodeType===8?t.parentNode:t),new Qh(e)};Bn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(he(188)):(t=Object.keys(t).join(","),Error(he(268,t)));return t=tv(e),t=t===null?null:t.stateNode,t};Bn.flushSync=function(t){return ss(t)};Bn.hydrate=function(t,e,n){if(!Zc(e))throw Error(he(200));return Kc(null,t,e,!0,n)};Bn.hydrateRoot=function(t,e,n){if(!ep(t))throw Error(he(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=N_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=D_(e,null,t,1,n??null,r,!1,s,o),t[Zi]=e.current,fa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new qc(e)};Bn.render=function(t,e,n){if(!Zc(e))throw Error(he(200));return Kc(null,t,e,!1,n)};Bn.unmountComponentAtNode=function(t){if(!Zc(t))throw Error(he(40));return t._reactRootContainer?(ss(function(){Kc(null,null,t,!1,function(){t._reactRootContainer=null,t[Zi]=null})}),!0):!1};Bn.unstable_batchedUpdates=Yh;Bn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Zc(n))throw Error(he(200));if(t==null||t._reactInternals===void 0)throw Error(he(38));return Kc(t,e,n,!1,i)};Bn.version="18.3.1-next-f1338f8080-20240426";function I_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(I_)}catch(t){console.error(t)}}I_(),I0.exports=Bn;var jM=I0.exports,U_,Km=jM;U_=Km.createRoot,Km.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tp="187",Xi={ROTATE:0,DOLLY:1,PAN:2},Xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qM=0,Jm=1,ZM=2,ea=1,KM=2,Ho=3,os=0,Dn=1,Bi=2,Js=0,ta=1,lf=2,Qm=3,eg=4,JM=5,Ls=100,QM=101,e1=102,t1=103,n1=104,i1=200,r1=201,s1=202,o1=203,k_=204,F_=205,a1=206,l1=207,c1=208,u1=209,d1=210,f1=211,h1=212,p1=213,m1=214,cf=0,uf=1,df=2,Sa=3,ff=4,hf=5,pf=6,mf=7,np=0,g1=1,v1=2,$i=0,O_=1,z_=2,B_=3,G_=4,H_=5,V_=6,W_=7,X_=300,ao=301,Ma=302,Lu=303,Du=304,gf=1e3,Vi=1001,vf=1002,Ht=1003,_1=1004,tl=1005,Cn=1006,Nu=1007,vr=1008,kn=1009,$_=1010,Y_=1011,Ea=1012,ip=1013,Pi=1014,di=1015,Li=1016,rp=1017,sp=1018,lo=1020,j_=35902,q_=35899,Z_=1021,K_=1022,Ai=1023,Pr=1026,_r=1027,op=1028,ap=1029,as=1030,lp=1031,cp=1033,$l=33776,Yl=33777,jl=33778,ql=33779,_f=35840,xf=35841,yf=35842,Sf=35843,Mf=36196,Ef=37492,wf=37496,Tf=37488,Af=37489,wc=37490,bf=37491,Cf=37808,Rf=37809,Pf=37810,Lf=37811,Df=37812,Nf=37813,If=37814,Uf=37815,kf=37816,Ff=37817,Of=37818,zf=37819,Bf=37820,Gf=37821,Hf=36492,Vf=36494,Wf=36495,Xf=36283,$f=36284,Tc=36285,Yf=36286,x1=3200,jf=0,y1=1,pr="",Xn="srgb",Ac="srgb-linear",bc="linear",ut="srgb",Iu=7680,S1=519,M1=512,E1=513,w1=514,J_=515,T1=516,A1=517,Q_=518,ex=519,tx=35044,b1=35048,tg="300 es",fi=2e3,wa=2001;function C1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Cc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function R1(){const t=Cc("canvas");return t.style.display="block",t}const ng={};function Rc(...t){const e="THREE."+t.shift();console.log(e,...t)}function nx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ze(...t){t=nx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function tt(...t){t=nx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Zl(...t){const e=t.join(" ");e in ng||(ng[e]=!0,ze(...t))}function P1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const L1={[cf]:cf,[df]:pf,[ff]:ff,[Sa]:hf,[uf]:uf,[pf]:df,[mf]:mf,[hf]:Sa};class Fr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ig=1234567;const na=Math.PI/180,Ta=180/Math.PI;function Or(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[t&255]+cn[t>>8&255]+cn[t>>16&255]+cn[t>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[n&63|128]+cn[n>>8&255]+"-"+cn[n>>16&255]+cn[n>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function qe(t,e,n){return Math.max(e,Math.min(n,t))}function up(t,e){return(t%e+e)%e}function D1(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function N1(t,e,n){return t!==e?(n-t)/(e-t):0}function ia(t,e,n){return(1-n)*t+n*e}function I1(t,e,n,i){return ia(t,e,1-Math.exp(-n*i))}function U1(t,e=1){return e-Math.abs(up(t,e*2)-e)}function k1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function F1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function O1(t,e){return t+Math.floor(Math.random()*(e-t+1))}function z1(t,e){return t+Math.random()*(e-t)}function B1(t){return t*(.5-Math.random())}function G1(t){t!==void 0&&(ig=t);let e=ig+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function H1(t){return t*na}function V1(t){return t*Ta}function W1(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function X1(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function ix(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function $1(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),v=o((e+i)/2),m=s((e-i)/2),u=o((e-i)/2),p=s((i-e)/2),h=o((i-e)/2);switch(r){case"XYX":t.set(a*v,l*m,l*u,a*c);break;case"YZY":t.set(l*u,a*v,l*m,a*c);break;case"ZXZ":t.set(l*m,l*u,a*v,a*c);break;case"XZX":t.set(a*v,l*h,l*p,a*c);break;case"YXY":t.set(l*p,a*v,l*h,a*c);break;case"ZYZ":t.set(l*h,l*p,a*v,a*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Jc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dp(t,e){if(e.constructor===Float32Array)return t;const n=Jc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function fp(t,e){if(e.constructor===Float32Array)return t;const n=Jc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const qf={DEG2RAD:na,RAD2DEG:Ta,generateUUID:Or,clamp:qe,euclideanModulo:up,mapLinear:D1,inverseLerp:N1,lerp:ia,damp:I1,pingpong:U1,smoothstep:k1,smootherstep:F1,randInt:O1,randFloat:z1,randFloatSpread:B1,seededRandom:G1,degToRad:H1,radToDeg:V1,isPowerOfTwo:W1,ceilPowerOfTwo:X1,floorPowerOfTwo:ix,setQuaternionFromProperEuler:$1,normalize:fp,denormalize:dp},Cp=class Cp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=qe(this.x,e.x,n.x),this.y=qe(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=qe(this.x,e,n),this.y=qe(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cp.prototype.isVector2=!0;let Ne=Cp;class vi{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],v=i[r+2],m=i[r+3],u=s[o+0],p=s[o+1],h=s[o+2],x=s[o+3];if(m!==x||l!==u||c!==p||v!==h){let g=l*u+c*p+v*h+m*x;g<0&&(u=-u,p=-p,h=-h,x=-x,g=-g);let d=1-a;if(g<.9995){const f=Math.acos(g),_=Math.sin(f);d=Math.sin(d*f)/_,a=Math.sin(a*f)/_,l=l*d+u*a,c=c*d+p*a,v=v*d+h*a,m=m*d+x*a}else{l=l*d+u*a,c=c*d+p*a,v=v*d+h*a,m=m*d+x*a;const f=1/Math.sqrt(l*l+c*c+v*v+m*m);l*=f,c*=f,v*=f,m*=f}}e[n]=l,e[n+1]=c,e[n+2]=v,e[n+3]=m}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],v=i[r+3],m=s[o],u=s[o+1],p=s[o+2],h=s[o+3];return e[n]=a*h+v*m+l*p-c*u,e[n+1]=l*h+v*u+c*m-a*p,e[n+2]=c*h+v*p+a*u-l*m,e[n+3]=v*h-a*m-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),v=a(r/2),m=a(s/2),u=l(i/2),p=l(r/2),h=l(s/2);switch(o){case"XYZ":this._x=u*v*m+c*p*h,this._y=c*p*m-u*v*h,this._z=c*v*h+u*p*m,this._w=c*v*m-u*p*h;break;case"YXZ":this._x=u*v*m+c*p*h,this._y=c*p*m-u*v*h,this._z=c*v*h-u*p*m,this._w=c*v*m+u*p*h;break;case"ZXY":this._x=u*v*m-c*p*h,this._y=c*p*m+u*v*h,this._z=c*v*h+u*p*m,this._w=c*v*m-u*p*h;break;case"ZYX":this._x=u*v*m-c*p*h,this._y=c*p*m+u*v*h,this._z=c*v*h-u*p*m,this._w=c*v*m+u*p*h;break;case"YZX":this._x=u*v*m+c*p*h,this._y=c*p*m+u*v*h,this._z=c*v*h-u*p*m,this._w=c*v*m-u*p*h;break;case"XZY":this._x=u*v*m-c*p*h,this._y=c*p*m-u*v*h,this._z=c*v*h+u*p*m,this._w=c*v*m+u*p*h;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],v=n[6],m=n[10],u=i+a+m;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(v-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>m){const p=2*Math.sqrt(1+i-a-m);this._w=(v-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>m){const p=2*Math.sqrt(1+a-i-m);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+v)/p}else{const p=2*Math.sqrt(1+m-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+v)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,v=n._w;return this._x=i*v+o*a+r*c-s*l,this._y=r*v+o*l+s*a-i*c,this._z=s*v+o*c+i*l-r*a,this._w=o*v-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),v=Math.sin(c);l=Math.sin(l*c)/v,n=Math.sin(n*c)/v,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Rp=class Rp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(rg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(rg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),v=2*(a*n-s*r),m=2*(s*i-o*n);return this.x=n+l*c+o*m-a*v,this.y=i+l*v+a*c-s*m,this.z=r+l*m+s*v-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=qe(this.x,e.x,n.x),this.y=qe(this.y,e.y,n.y),this.z=qe(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=qe(this.x,e,n),this.y=qe(this.y,e,n),this.z=qe(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uu.copy(this).projectOnVector(e),this.sub(Uu)}reflect(e){return this.sub(Uu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rp.prototype.isVector3=!0;let q=Rp;const Uu=new q,rg=new vi,Pp=class Pp{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const v=this.elements;return v[0]=e,v[1]=r,v[2]=a,v[3]=n,v[4]=s,v[5]=l,v[6]=i,v[7]=o,v[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],v=i[4],m=i[7],u=i[2],p=i[5],h=i[8],x=r[0],g=r[3],d=r[6],f=r[1],_=r[4],y=r[7],w=r[2],E=r[5],S=r[8];return s[0]=o*x+a*f+l*w,s[3]=o*g+a*_+l*E,s[6]=o*d+a*y+l*S,s[1]=c*x+v*f+m*w,s[4]=c*g+v*_+m*E,s[7]=c*d+v*y+m*S,s[2]=u*x+p*f+h*w,s[5]=u*g+p*_+h*E,s[8]=u*d+p*y+h*S,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],v=e[8];return n*o*v-n*a*c-i*s*v+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],v=e[8],m=v*o-a*c,u=a*l-v*s,p=c*s-o*l,h=n*m+i*u+r*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/h;return e[0]=m*x,e[1]=(r*c-v*i)*x,e[2]=(a*i-r*o)*x,e[3]=u*x,e[4]=(v*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=p*x,e[7]=(i*l-c*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return Zl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ku.makeScale(e,n)),this}rotate(e){return Zl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ku.makeRotation(-e)),this}translate(e,n){return Zl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ku.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pp.prototype.isMatrix3=!0;let Ge=Pp;const ku=new Ge,sg=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),og=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y1(){const t={enabled:!0,workingColorSpace:Ac,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ut&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(r.r=Qs(r.r),r.g=Qs(r.g),r.b=Qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===pr?bc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ac]:{primaries:e,whitePoint:i,transfer:bc,toXYZ:sg,fromXYZ:og,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:sg,fromXYZ:og,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),t}const Qe=Y1();function Yi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Qs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let hs;class j1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hs===void 0&&(hs=Cc("canvas")),hs.width=e.width,hs.height=e.height;const r=hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=hs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Cc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Yi(n[i]/255)*255):n[i]=Yi(n[i]);return{data:n,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let q1=0;class hp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Fu(r[o].image)):s.push(Fu(r[o]))}else s=Fu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Fu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?j1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}let Z1=0;const Ou=new q;class pn extends Fr{constructor(e=pn.DEFAULT_IMAGE,n=pn.DEFAULT_MAPPING,i=Vi,r=Vi,s=Cn,o=vr,a=Ai,l=kn,c=pn.DEFAULT_ANISOTROPY,v=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Or(),this.name="",this.source=new hp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ou).x}get height(){return this.source.getSize(Ou).y}get depth(){return this.source.getSize(Ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){ze(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ze(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==X_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gf:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case vf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gf:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case vf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=X_;pn.DEFAULT_ANISOTROPY=1;const Lp=class Lp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],v=l[4],m=l[8],u=l[1],p=l[5],h=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(v-u)<.01&&Math.abs(m-x)<.01&&Math.abs(h-g)<.01){if(Math.abs(v+u)<.1&&Math.abs(m+x)<.1&&Math.abs(h+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(c+1)/2,y=(p+1)/2,w=(d+1)/2,E=(v+u)/4,S=(m+x)/4,M=(h+g)/4;return _>y&&_>w?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=S/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=S/s,r=M/s),this.set(i,r,s,n),this}let f=Math.sqrt((g-h)*(g-h)+(m-x)*(m-x)+(u-v)*(u-v));return Math.abs(f)<.001&&(f=1),this.x=(g-h)/f,this.y=(m-x)/f,this.z=(u-v)/f,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=qe(this.x,e.x,n.x),this.y=qe(this.y,e.y,n.y),this.z=qe(this.z,e.z,n.z),this.w=qe(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=qe(this.x,e,n),this.y=qe(this.y,e,n),this.z=qe(this.z,e,n),this.w=qe(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lp.prototype.isVector4=!0;let Tt=Lp;class K1 extends Fr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Tt(0,0,e,n),this.scissorTest=!1,this.viewport=new Tt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new pn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new hp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends K1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class rx extends pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class J1 extends pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Uc=class Uc{constructor(e,n,i,r,s,o,a,l,c,v,m,u,p,h,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,v,m,u,p,h,x,g)}set(e,n,i,r,s,o,a,l,c,v,m,u,p,h,x,g){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=v,d[10]=m,d[14]=u,d[3]=p,d[7]=h,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),v=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const u=o*v,p=o*m,h=a*v,x=a*m;n[0]=l*v,n[4]=-l*m,n[8]=c,n[1]=p+h*c,n[5]=u-x*c,n[9]=-a*l,n[2]=x-u*c,n[6]=h+p*c,n[10]=o*l}else if(e.order==="YXZ"){const u=l*v,p=l*m,h=c*v,x=c*m;n[0]=u+x*a,n[4]=h*a-p,n[8]=o*c,n[1]=o*m,n[5]=o*v,n[9]=-a,n[2]=p*a-h,n[6]=x+u*a,n[10]=o*l}else if(e.order==="ZXY"){const u=l*v,p=l*m,h=c*v,x=c*m;n[0]=u-x*a,n[4]=-o*m,n[8]=h+p*a,n[1]=p+h*a,n[5]=o*v,n[9]=x-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const u=o*v,p=o*m,h=a*v,x=a*m;n[0]=l*v,n[4]=h*c-p,n[8]=u*c+x,n[1]=l*m,n[5]=x*c+u,n[9]=p*c-h,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,h=a*l,x=a*c;n[0]=l*v,n[4]=x-u*m,n[8]=h*m+p,n[1]=m,n[5]=o*v,n[9]=-a*v,n[2]=-c*v,n[6]=p*m+h,n[10]=u-x*m}else if(e.order==="XZY"){const u=o*l,p=o*c,h=a*l,x=a*c;n[0]=l*v,n[4]=-m,n[8]=c*v,n[1]=u*m+x,n[5]=o*v,n[9]=p*m-h,n[2]=h*m-p,n[6]=a*v,n[10]=x*m+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q1,e,eE)}lookAt(e,n,i){const r=this.elements;return Nn.subVectors(e,n),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),rr.crossVectors(i,Nn),rr.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),rr.crossVectors(i,Nn)),rr.normalize(),nl.crossVectors(Nn,rr),r[0]=rr.x,r[4]=nl.x,r[8]=Nn.x,r[1]=rr.y,r[5]=nl.y,r[9]=Nn.y,r[2]=rr.z,r[6]=nl.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],v=i[1],m=i[5],u=i[9],p=i[13],h=i[2],x=i[6],g=i[10],d=i[14],f=i[3],_=i[7],y=i[11],w=i[15],E=r[0],S=r[4],M=r[8],C=r[12],T=r[1],L=r[5],N=r[9],D=r[13],P=r[2],U=r[6],G=r[10],I=r[14],X=r[3],V=r[7],K=r[11],ie=r[15];return s[0]=o*E+a*T+l*P+c*X,s[4]=o*S+a*L+l*U+c*V,s[8]=o*M+a*N+l*G+c*K,s[12]=o*C+a*D+l*I+c*ie,s[1]=v*E+m*T+u*P+p*X,s[5]=v*S+m*L+u*U+p*V,s[9]=v*M+m*N+u*G+p*K,s[13]=v*C+m*D+u*I+p*ie,s[2]=h*E+x*T+g*P+d*X,s[6]=h*S+x*L+g*U+d*V,s[10]=h*M+x*N+g*G+d*K,s[14]=h*C+x*D+g*I+d*ie,s[3]=f*E+_*T+y*P+w*X,s[7]=f*S+_*L+y*U+w*V,s[11]=f*M+_*N+y*G+w*K,s[15]=f*C+_*D+y*I+w*ie,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],v=e[2],m=e[6],u=e[10],p=e[14],h=e[3],x=e[7],g=e[11],d=e[15],f=l*p-c*u,_=a*p-c*m,y=a*u-l*m,w=o*p-c*v,E=o*u-l*v,S=o*m-a*v;return n*(x*f-g*_+d*y)-i*(h*f-g*w+d*E)+r*(h*_-x*w+d*S)-s*(h*y-x*E+g*S)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],v=e[10];return n*(o*v-a*c)-i*(s*v-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],v=e[8],m=e[9],u=e[10],p=e[11],h=e[12],x=e[13],g=e[14],d=e[15],f=n*a-i*o,_=n*l-r*o,y=n*c-s*o,w=i*l-r*a,E=i*c-s*a,S=r*c-s*l,M=v*x-m*h,C=v*g-u*h,T=v*d-p*h,L=m*g-u*x,N=m*d-p*x,D=u*d-p*g,P=f*D-_*N+y*L+w*T-E*C+S*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/P;return e[0]=(a*D-l*N+c*L)*U,e[1]=(r*N-i*D-s*L)*U,e[2]=(x*S-g*E+d*w)*U,e[3]=(u*E-m*S-p*w)*U,e[4]=(l*T-o*D-c*C)*U,e[5]=(n*D-r*T+s*C)*U,e[6]=(g*y-h*S-d*_)*U,e[7]=(v*S-u*y+p*_)*U,e[8]=(o*N-a*T+c*M)*U,e[9]=(i*T-n*N-s*M)*U,e[10]=(h*E-x*y+d*f)*U,e[11]=(m*y-v*E-p*f)*U,e[12]=(a*C-o*L-l*M)*U,e[13]=(n*L-i*C+r*M)*U,e[14]=(x*_-h*w-g*f)*U,e[15]=(v*w-m*_+u*f)*U,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,v=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,v*a+i,v*l-r*o,0,c*l-r*a,v*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,v=o+o,m=a+a,u=s*c,p=s*v,h=s*m,x=o*v,g=o*m,d=a*m,f=l*c,_=l*v,y=l*m,w=i.x,E=i.y,S=i.z;return r[0]=(1-(x+d))*w,r[1]=(p+y)*w,r[2]=(h-_)*w,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(u+d))*E,r[6]=(g+f)*E,r[7]=0,r[8]=(h+_)*S,r[9]=(g-f)*S,r[10]=(1-(u+x))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=ps.set(r[0],r[1],r[2]).length();const a=ps.set(r[4],r[5],r[6]).length(),l=ps.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ri.copy(this);const c=1/o,v=1/a,m=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=v,ri.elements[5]*=v,ri.elements[6]*=v,ri.elements[8]*=m,ri.elements[9]*=m,ri.elements[10]*=m,n.setFromRotationMatrix(ri),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=fi,l=!1){const c=this.elements,v=2*s/(n-e),m=2*s/(i-r),u=(n+e)/(n-e),p=(i+r)/(i-r);let h,x;if(l)h=s/(o-s),x=o*s/(o-s);else if(a===fi)h=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===wa)h=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=v,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=fi,l=!1){const c=this.elements,v=2/(n-e),m=2/(i-r),u=-(n+e)/(n-e),p=-(i+r)/(i-r);let h,x;if(l)h=1/(o-s),x=o/(o-s);else if(a===fi)h=-2/(o-s),x=-(o+s)/(o-s);else if(a===wa)h=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=v,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=h,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Uc.prototype.isMatrix4=!0;let Ye=Uc;const ps=new q,ri=new Ye,Q1=new q(0,0,0),eE=new q(1,1,1),rr=new q,nl=new q,Nn=new q,ag=new Ye,lg=new vi;class Lr{constructor(e=0,n=0,i=0,r=Lr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],v=r[9],m=r[2],u=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-v,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-v,c),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-v,p),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return ag.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ag,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return lg.setFromEuler(this),this.setFromQuaternion(lg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Lr.DEFAULT_ORDER="XYZ";class pp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tE=0;const cg=new q,ms=new vi,Ni=new Ye,il=new q,bo=new q,nE=new q,iE=new vi,ug=new q(1,0,0),dg=new q(0,1,0),fg=new q(0,0,1),hg={type:"added"},rE={type:"removed"},gs={type:"childadded",child:null},zu={type:"childremoved",child:null};class Zt extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tE++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new q,n=new Lr,i=new vi,r=new q(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ge}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ms.setFromAxisAngle(e,n),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,n){return ms.setFromAxisAngle(e,n),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(ug,e)}rotateY(e){return this.rotateOnAxis(dg,e)}rotateZ(e){return this.rotateOnAxis(fg,e)}translateOnAxis(e,n){return cg.copy(e).applyQuaternion(this.quaternion),this.position.add(cg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ug,e)}translateY(e){return this.translateOnAxis(dg,e)}translateZ(e){return this.translateOnAxis(fg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?il.copy(e):il.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(bo,il,this.up):Ni.lookAt(il,bo,this.up),this.quaternion.setFromRotationMatrix(Ni),r&&(Ni.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(Ni),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hg),gs.child=e,this.dispatchEvent(gs),gs.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(rE),zu.child=e,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hg),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,nE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,iE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,v=l.length;c<v;c++){const m=l[c];s(e.shapes,m)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),v=o(e.images),m=o(e.shapes),u=o(e.skeletons),p=o(e.animations),h=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),v.length>0&&(i.images=v),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),h.length>0&&(i.nodes=h)}return i.object=r,i;function o(a){const l=[];for(const c in a){const v=a[c];delete v.metadata,l.push(v)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Zt.DEFAULT_UP=new q(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class fn extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sE={type:"move"};class Bu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const g=n.getJointPose(x,i),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const v=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=v.position.distanceTo(m.position),p=.02,h=.005;c.inputState.pinching&&u>p+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const sx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Gu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class He{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Qe.workingColorSpace){return this.r=e,this.g=n,this.b=i,Qe.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Qe.workingColorSpace){if(e=up(e,1),n=qe(n,0,1),i=qe(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Gu(o,s,e+1/3),this.g=Gu(o,s,e),this.b=Gu(o,s,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,n=Xn){function i(s){s!==void 0&&parseFloat(s)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Xn){const i=sx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return Qe.workingToColorSpace(un.copy(this),e),Math.round(qe(un.r*255,0,255))*65536+Math.round(qe(un.g*255,0,255))*256+Math.round(qe(un.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Qe.workingColorSpace){Qe.workingToColorSpace(un.copy(this),n);const i=un.r,r=un.g,s=un.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const v=(a+o)/2;if(a===o)l=0,c=0;else{const m=o-a;switch(c=v<=.5?m/(o+a):m/(2-o-a),o){case i:l=(r-s)/m+(r<s?6:0);break;case r:l=(s-i)/m+2;break;case s:l=(i-r)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=v,e}getRGB(e,n=Qe.workingColorSpace){return Qe.workingToColorSpace(un.copy(this),n),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Xn){Qe.workingToColorSpace(un.copy(this),e);const n=un.r,i=un.g,r=un.b;return e!==Xn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+n,sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(sr),e.getHSL(rl);const i=ia(sr.h,rl.h,n),r=ia(sr.s,rl.s,n),s=ia(sr.l,rl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new He;He.NAMES=sx;class oE extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lr,this.environmentIntensity=1,this.environmentRotation=new Lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const si=new q,Ii=new q,Hu=new q,Ui=new q,vs=new q,_s=new q,pg=new q,Vu=new q,Wu=new q,Xu=new q,$u=new Tt,Yu=new Tt,ju=new Tt;class qn{constructor(e=new q,n=new q,i=new q){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),si.subVectors(e,n),r.cross(si);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){si.subVectors(r,n),Ii.subVectors(i,n),Hu.subVectors(e,n);const o=si.dot(si),a=si.dot(Ii),l=si.dot(Hu),c=Ii.dot(Ii),v=Ii.dot(Hu),m=o*c-a*a;if(m===0)return s.set(0,0,0),null;const u=1/m,p=(c*l-a*v)*u,h=(o*v-a*l)*u;return s.set(1-p-h,h,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return $u.setScalar(0),Yu.setScalar(0),ju.setScalar(0),$u.fromBufferAttribute(e,n),Yu.fromBufferAttribute(e,i),ju.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector($u,s.x),o.addScaledVector(Yu,s.y),o.addScaledVector(ju,s.z),o}static isFrontFacing(e,n,i,r){return si.subVectors(i,n),Ii.subVectors(e,n),si.cross(Ii).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),si.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return qn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return qn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;vs.subVectors(r,i),_s.subVectors(s,i),Vu.subVectors(e,i);const l=vs.dot(Vu),c=_s.dot(Vu);if(l<=0&&c<=0)return n.copy(i);Wu.subVectors(e,r);const v=vs.dot(Wu),m=_s.dot(Wu);if(v>=0&&m<=v)return n.copy(r);const u=l*m-v*c;if(u<=0&&l>=0&&v<=0&&l-v>0)return o=l/(l-v),n.copy(i).addScaledVector(vs,o);Xu.subVectors(e,s);const p=vs.dot(Xu),h=_s.dot(Xu);if(h>=0&&p<=h)return n.copy(s);const x=p*c-l*h;if(x<=0&&c>=0&&h<=0)return a=c/(c-h),n.copy(i).addScaledVector(_s,a);const g=v*h-p*m;if(g<=0&&m-v>=0&&p-h>=0)return pg.subVectors(s,r),a=(m-v)/(m-v+(p-h)),n.copy(r).addScaledVector(pg,a);const d=1/(g+x+u);return o=x*d,a=u*d,n.copy(i).addScaledVector(vs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ds{constructor(e=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(oi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(oi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=oi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),ol.subVectors(this.max,Co),xs.subVectors(e.a,Co),ys.subVectors(e.b,Co),Ss.subVectors(e.c,Co),or.subVectors(ys,xs),ar.subVectors(Ss,ys),Hr.subVectors(xs,Ss);let n=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Hr.z,Hr.y,or.z,0,-or.x,ar.z,0,-ar.x,Hr.z,0,-Hr.x,-or.y,or.x,0,-ar.y,ar.x,0,-Hr.y,Hr.x,0];return!qu(n,xs,ys,Ss,ol)||(n=[1,0,0,0,1,0,0,0,1],!qu(n,xs,ys,Ss,ol))?!1:(al.crossVectors(or,ar),n=[al.x,al.y,al.z],qu(n,xs,ys,Ss,ol))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ki=[new q,new q,new q,new q,new q,new q,new q,new q],oi=new q,sl=new ds,xs=new q,ys=new q,Ss=new q,or=new q,ar=new q,Hr=new q,Co=new q,ol=new q,al=new q,Vr=new q;function qu(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Vr.fromArray(t,s);const a=r.x*Math.abs(Vr.x)+r.y*Math.abs(Vr.y)+r.z*Math.abs(Vr.z),l=e.dot(Vr),c=n.dot(Vr),v=i.dot(Vr);if(Math.max(-Math.max(l,c,v),Math.min(l,c,v))>a)return!1}return!0}const kt=new q,ll=new Ne;let aE=0;class ji extends Fr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aE++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=tx,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?Jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ll.fromBufferAttribute(this,n),ll.applyMatrix3(e),this.setXY(n,ll.x,ll.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix3(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix4(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyNormalMatrix(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.transformDirection(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):dp(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):fp(e,this.array)}}class ox extends ji{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class ax extends ji{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class It extends ji{constructor(e,n,i){super(new Float32Array(e),n,i)}}const lE=new ds,Ro=new q,Zu=new q;class Na{constructor(e=new q,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):lE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);const n=Ro.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ro,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(Zu)),this.expandByPoint(Ro.copy(e.center).sub(Zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let cE=0;const Wn=new Ye,Ku=new Zt,Ms=new q,In=new ds,Po=new ds,Yt=new q;class ti extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(C1(e)?ax:ox)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,n,i){return Wn.makeTranslation(e,n,i),this.applyMatrix4(Wn),this}scale(e,n,i){return Wn.makeScale(e,n,i),this.applyMatrix4(Wn),this}lookAt(e){return Ku.lookAt(e),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];In.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Na);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(In.min,Po.min),In.expandByPoint(Yt),Yt.addVectors(In.max,Po.max),In.expandByPoint(Yt)):(In.expandByPoint(Po.min),In.expandByPoint(Po.max))}In.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,v=a.count;c<v;c++)Yt.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(e,c),Yt.add(Ms)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ji(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new q,l[C]=new q;const v=new q,m=new q,u=new q,p=new Ne,h=new Ne,x=new Ne,g=new q,d=new q;function f(C,T,L){c[C]=c[T]=c[L]=1,v.fromBufferAttribute(i,C),m.fromBufferAttribute(i,T),u.fromBufferAttribute(i,L),p.fromBufferAttribute(s,C),h.fromBufferAttribute(s,T),x.fromBufferAttribute(s,L),m.sub(v),u.sub(v),h.sub(p),x.sub(p);const N=1/(h.x*x.y-x.x*h.y);isFinite(N)&&(g.copy(m).multiplyScalar(x.y).addScaledVector(u,-h.y).multiplyScalar(N),d.copy(u).multiplyScalar(h.x).addScaledVector(m,-x.x).multiplyScalar(N),a[C].add(g),a[T].add(g),a[L].add(g),l[C].add(d),l[T].add(d),l[L].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,T=_.length;C<T;++C){const L=_[C],N=L.start,D=L.count;for(let P=N,U=N+D;P<U;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const y=new q,w=new q,E=new q,S=new q;function M(C){E.fromBufferAttribute(r,C),S.copy(E);const T=a[C];y.copy(T),y.sub(E.multiplyScalar(E.dot(T))).normalize(),w.crossVectors(S,T);const N=w.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,T=i.count;C<T;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ji(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const r=new q,s=new q,o=new q,a=new q,l=new q,c=new q,v=new q,m=new q;if(e)for(let u=0,p=e.count;u<p;u+=3){const h=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(n,h),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,g),v.subVectors(o,s),m.subVectors(r,s),v.cross(m),a.fromBufferAttribute(i,h),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(v),l.add(v),c.add(v),i.setXYZ(h,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),v.subVectors(o,s),m.subVectors(r,s),v.cross(m),i.setXYZ(u+0,v.x,v.y,v.z),i.setXYZ(u+1,v.x,v.y,v.z),i.setXYZ(u+2,v.x,v.y,v.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Yt.fromBufferAttribute(e,n),Yt.normalize(),e.setXYZ(n,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){const c=a.array,v=a.itemSize,m=a.normalized,u=new c.constructor(l.length*v);let p=0,h=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*v;for(let d=0;d<v;d++)u[h++]=c[p++]}return new ji(u,v,m)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ti,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let v=0,m=c.length;v<m;v++){const u=c[v],p=e(u,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],v=[];for(let m=0,u=c.length;m<u;m++){const p=c[m];v.push(p.toJSON(e.data))}v.length>0&&(r[l]=v,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const v=r[c];this.setAttribute(c,v.clone(n))}const s=e.morphAttributes;for(const c in s){const v=[],m=s[c];for(let u=0,p=m.length;u<p;u++)v.push(m[u].clone(n));this.morphAttributes[c]=v}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,v=o.length;c<v;c++){const m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class uE{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=tx,this.updateRanges=[],this.version=0,this.uuid=Or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=mg(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=mg(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function mg(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Or()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const xn=new q;class Pc{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Jc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.applyMatrix4(e),this.setXYZ(n,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.applyNormalMatrix(e),this.setXYZ(n,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.transformDirection(e),this.setXYZ(n,xn.x,xn.y,xn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Rc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new ji(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Pc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Rc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):dp(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):fp(e,this.data.array)}}const Ju=new q,dE=new q,fE=new Ge;class Ei{constructor(e=new q(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Ju.subVectors(i,n).cross(dE.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Ju),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||fE.getNormalMatrix(e),r=this.coplanarPoint(Ju).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let hE=0;class mo extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hE++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=ta,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=k_,this.blendDst=F_,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Iu,this.stencilZFail=Iu,this.stencilZPass=Iu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){ze(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ze(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class lx extends mo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Es;const Lo=new q,ws=new q,Ts=new q,As=new Ne,Do=new Ne,cx=new Ye,cl=new q,No=new q,ul=new q,gg=new Ne,Qu=new Ne,vg=new Ne;class pE extends Zt{constructor(e=new lx){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new ti;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new uE(n,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Pc(i,3,0,!1)),Es.setAttribute("uv",new Pc(i,2,3,!1))}this.geometry=Es,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),cx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-Ts.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;dl(cl.set(-.5,-.5,0),Ts,o,ws,r,s),dl(No.set(.5,-.5,0),Ts,o,ws,r,s),dl(ul.set(.5,.5,0),Ts,o,ws,r,s),gg.set(0,0),Qu.set(1,0),vg.set(1,1);let a=e.ray.intersectTriangle(cl,No,ul,!1,Lo);if(a===null&&(dl(No.set(-.5,.5,0),Ts,o,ws,r,s),Qu.set(0,1),a=e.ray.intersectTriangle(cl,ul,No,!1,Lo),a===null))return;const l=e.ray.origin.distanceTo(Lo);l<e.near||l>e.far||n.push({distance:l,point:Lo.clone(),uv:qn.getInterpolation(Lo,cl,No,ul,gg,Qu,vg,new Ne),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function dl(t,e,n,i,r,s){As.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Do.x=s*As.x-r*As.y,Do.y=r*As.x+s*As.y):Do.copy(As),t.copy(e),t.x+=Do.x,t.y+=Do.y,t.applyMatrix4(cx)}const Fi=new q,ed=new q,fl=new q,hl=new q;class mp{constructor(e=new q,n=new q(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Fi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,n),Fi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){ed.copy(e).add(n).multiplyScalar(.5),fl.copy(n).sub(e).normalize(),hl.copy(this.origin).sub(ed);const s=e.distanceTo(n)*.5,o=-this.direction.dot(fl),a=hl.dot(this.direction),l=-hl.dot(fl),c=hl.lengthSq(),v=Math.abs(1-o*o);let m,u,p,h;if(v>0)if(m=o*l-a,u=o*a-l,h=s*v,m>=0)if(u>=-h)if(u<=h){const x=1/v;m*=x,u*=x,p=m*(m+o*u+2*a)+u*(o*m+u+2*l)+c}else u=s,m=Math.max(0,-(o*u+a)),p=-m*m+u*(u+2*l)+c;else u=-s,m=Math.max(0,-(o*u+a)),p=-m*m+u*(u+2*l)+c;else u<=-h?(m=Math.max(0,-(-o*s+a)),u=m>0?-s:Math.min(Math.max(-s,-l),s),p=-m*m+u*(u+2*l)+c):u<=h?(m=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(m=Math.max(0,-(o*s+a)),u=m>0?s:Math.min(Math.max(-s,-l),s),p=-m*m+u*(u+2*l)+c);else u=o>0?-s:s,m=Math.max(0,-(o*u+a)),p=-m*m+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(ed).addScaledVector(fl,u),p}intersectSphere(e,n){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);const i=Fi.dot(this.direction),r=Fi.dot(Fi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),v>=0?(s=(e.min.y-u.y)*v,o=(e.max.y-u.y)*v):(s=(e.max.y-u.y)*v,o=(e.min.y-u.y)*v),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),m>=0?(a=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(a=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,v=a.z,m=e.x-o.x,u=e.y-o.y,p=e.z-o.z,h=n.x-o.x,x=n.y-o.y,g=n.z-o.z,d=i.x-o.x,f=i.y-o.y,_=i.z-o.z,y=Math.abs(l),w=Math.abs(c),E=Math.abs(v);let S,M,C,T,L,N,D,P,U,G,I,X;if(y>=w&&y>=E?(C=l,N=m,U=h,X=d,l>=0?(S=c,M=v,T=u,L=p,D=x,P=g,G=f,I=_):(S=v,M=c,T=p,L=u,D=g,P=x,G=_,I=f)):w>=E?(C=c,N=u,U=x,X=f,c>=0?(S=v,M=l,T=p,L=m,D=g,P=h,G=_,I=d):(S=l,M=v,T=m,L=p,D=h,P=g,G=d,I=_)):(C=v,N=p,U=g,X=_,v>=0?(S=l,M=c,T=m,L=u,D=h,P=x,G=d,I=f):(S=c,M=l,T=u,L=m,D=x,P=h,G=f,I=d)),C===0)return null;const V=S/C,K=M/C,ie=1/C,z=T-V*N,$=L-K*N,B=D-V*U,b=P-K*U,O=G-V*X,W=I-K*X,Y=O*b-W*B,ue=z*W-$*O,Q=B*$-b*z;if(r){if(Y<0||ue<0||Q<0)return null}else if((Y<0||ue<0||Q<0)&&(Y>0||ue>0||Q>0))return null;const de=Y+ue+Q;if(de===0)return null;const _e=ie*(Y*N+ue*U+Q*X);return(de>0?_e<0:_e>0)?null:this.at(_e/de,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class es extends mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=np,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _g=new Ye,Wr=new mp,pl=new Na,xg=new q,ml=new q,gl=new q,vl=new q,td=new q,_l=new q,yg=new q,xl=new q;class mt extends Zt{constructor(e=new ti,n=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){_l.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const v=a[l],m=s[l];v!==0&&(td.fromBufferAttribute(m,e),o?_l.addScaledVector(td,v):_l.addScaledVector(td.sub(n),v))}n.add(_l)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),Wr.copy(e.ray).recast(e.near),!(pl.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(pl,xg)===null||Wr.origin.distanceToSquared(xg)>(e.far-e.near)**2))&&(_g.copy(s).invert(),Wr.copy(e.ray).applyMatrix4(_g),!(i.boundingBox!==null&&Wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Wr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,v=s.attributes.uv1,m=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let h=0,x=u.length;h<x;h++){const g=u[h],d=o[g.materialIndex],f=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=f,w=_;y<w;y+=3){const E=a.getX(y),S=a.getX(y+1),M=a.getX(y+2);r=yl(this,d,e,i,c,v,m,E,S,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const h=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=h,d=x;g<d;g+=3){const f=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);r=yl(this,o,e,i,c,v,m,f,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let h=0,x=u.length;h<x;h++){const g=u[h],d=o[g.materialIndex],f=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=f,w=_;y<w;y+=3){const E=y,S=y+1,M=y+2;r=yl(this,d,e,i,c,v,m,E,S,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const h=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=h,d=x;g<d;g+=3){const f=g,_=g+1,y=g+2;r=yl(this,o,e,i,c,v,m,f,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function mE(t,e,n,i,r,s,o,a){let l;if(e.side===Dn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===os,a),l===null)return null;xl.copy(a),xl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(xl);return c<n.near||c>n.far?null:{distance:c,point:xl.clone(),object:t}}function yl(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,ml),t.getVertexPosition(l,gl),t.getVertexPosition(c,vl);const v=mE(t,e,n,i,ml,gl,vl,yg);if(v){const m=new q;qn.getBarycoord(yg,ml,gl,vl,m),r&&(v.uv=qn.getInterpolatedAttribute(r,a,l,c,m,new Ne)),s&&(v.uv1=qn.getInterpolatedAttribute(s,a,l,c,m,new Ne)),o&&(v.normal=qn.getInterpolatedAttribute(o,a,l,c,m,new q),v.normal.dot(i.direction)>0&&v.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new q,materialIndex:0};qn.getNormal(ml,gl,vl,u.normal),v.face=u,v.barycoord=m}return v}class gp extends pn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=Ht,v=Ht,m,u){super(null,o,a,l,c,v,r,s,m,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zf extends ji{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new Ye,Sg=new Ye,Sl=[],Mg=new ds,gE=new Ye,Io=new mt,Uo=new Na;class en extends mt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Zf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gE)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),Mg.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Mg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Na),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),Uo.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Uo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),e.ray.intersectsSphere(Uo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bs),Sg.multiplyMatrices(i,bs),Io.matrixWorld=Sg,Io.raycast(e,Sl);for(let o=0,a=Sl.length;o<a;o++){const l=Sl[o];l.instanceId=s,l.object=this,n.push(l)}Sl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Zf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new gp(new Float32Array(r*this.count),r,this.count,op,di));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xr=new Na,vE=new Ne(.5,.5),Ml=new q;class Aa{constructor(e=new Ei,n=new Ei,i=new Ei,r=new Ei,s=new Ei,o=new Ei){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=fi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],v=s[4],m=s[5],u=s[6],p=s[7],h=s[8],x=s[9],g=s[10],d=s[11],f=s[12],_=s[13],y=s[14],w=s[15];if(r[0].setComponents(c-o,p-v,d-h,w-f).normalize(),r[1].setComponents(c+o,p+v,d+h,w+f).normalize(),r[2].setComponents(c+a,p+m,d+x,w+_).normalize(),r[3].setComponents(c-a,p-m,d-x,w-_).normalize(),i)r[4].setComponents(l,u,g,y).normalize(),r[5].setComponents(c-l,p-u,d-g,w-y).normalize();else if(r[4].setComponents(c-l,p-u,d-g,w-y).normalize(),n===fi)r[5].setComponents(c+l,p+u,d+g,w+y).normalize();else if(n===wa)r[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){Xr.center.set(0,0,0);const n=vE.distanceTo(e.center);return Xr.radius=.7071067811865476+n,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Ml.x=r.normal.x>0?e.max.x:e.min.x,Ml.y=r.normal.y>0?e.max.y:e.min.y,Ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Eg=new Ye;class vp{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Eg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Aa),i[r].setFromProjectionMatrix(Eg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Aa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new vp().copy(this)}}class ux extends pn{constructor(e=[],n=ao,i,r,s,o,a,l,c,v){super(e,n,i,r,s,o,a,l,c,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _E extends pn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class co extends pn{constructor(e,n,i=Pi,r,s,o,a=Ht,l=Ht,c,v=Pr,m=1){if(v!==Pr&&v!==_r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:m};super(u,r,s,o,a,l,v,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class dx extends co{constructor(e,n=Pi,i=ao,r,s,o=Ht,a=Ht,l,c=Pr){const v={width:e,height:e,depth:1},m=[v,v,v,v,v,v];super(e,e,n,i,r,s,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class fx extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ei extends ti{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],v=[],m=[];let u=0,p=0;h("z","y","x",-1,-1,i,n,e,o,s,0),h("z","y","x",1,-1,i,n,-e,o,s,1),h("x","z","y",1,1,e,i,n,r,o,2),h("x","z","y",1,-1,e,i,-n,r,o,3),h("x","y","z",1,-1,e,n,i,r,s,4),h("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(m,2));function h(x,g,d,f,_,y,w,E,S,M,C){const T=y/S,L=w/M,N=y/2,D=w/2,P=E/2,U=S+1,G=M+1;let I=0,X=0;const V=new q;for(let K=0;K<G;K++){const ie=K*L-D;for(let z=0;z<U;z++){const $=z*T-N;V[x]=$*f,V[g]=ie*_,V[d]=P,c.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[d]=E>0?1:-1,v.push(V.x,V.y,V.z),m.push(z/S),m.push(1-K/M),I+=1}}for(let K=0;K<M;K++)for(let ie=0;ie<S;ie++){const z=u+ie+U*K,$=u+ie+U*(K+1),B=u+(ie+1)+U*(K+1),b=u+(ie+1)+U*K;l.push(z,$,b),l.push($,B,b),X+=6}a.addGroup(p,X,C),p+=X,u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Dr extends ti{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const v=[],m=[],u=[],p=[];let h=0;const x=[],g=i/2;let d=0;f(),o===!1&&(e>0&&_(!0),n>0&&_(!1)),this.setIndex(v),this.setAttribute("position",new It(m,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(p,2));function f(){const y=new q,w=new q;let E=0;const S=(n-e)/i;for(let M=0;M<=s;M++){const C=[],T=M/s,L=T*(n-e)+e;for(let N=0;N<=r;N++){const D=N/r,P=D*l+a,U=Math.sin(P),G=Math.cos(P);w.x=L*U,w.y=-T*i+g,w.z=L*G,m.push(w.x,w.y,w.z),y.set(U,S,G).normalize(),u.push(y.x,y.y,y.z),p.push(D,1-T),C.push(h++)}x.push(C)}for(let M=0;M<r;M++)for(let C=0;C<s;C++){const T=x[C][M],L=x[C+1][M],N=x[C+1][M+1],D=x[C][M+1];(e>0||C!==0)&&(v.push(T,L,D),E+=3),(n>0||C!==s-1)&&(v.push(L,N,D),E+=3)}c.addGroup(d,E,0),d+=E}function _(y){const w=h,E=new Ne,S=new q;let M=0;const C=y===!0?e:n,T=y===!0?1:-1;for(let N=1;N<=r;N++)m.push(0,g*T,0),u.push(0,T,0),p.push(.5,.5),h++;const L=h;for(let N=0;N<=r;N++){const P=N/r*l+a,U=Math.cos(P),G=Math.sin(P);S.x=C*G,S.y=g*T,S.z=C*U,m.push(S.x,S.y,S.z),u.push(0,T,0),E.x=U*.5+.5,E.y=G*.5*T+.5,p.push(E.x,E.y),h++}for(let N=0;N<r;N++){const D=w+N,P=L+N;y===!0?v.push(P,P+1,D):v.push(P+1,P,D),M+=3}c.addGroup(d,M,y===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends Dr{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ls(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ia extends ti{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),v(),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(s.slice(),3)),this.setAttribute("uv",new It(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(f){const _=new q,y=new q,w=new q;for(let E=0;E<n.length;E+=3)p(n[E+0],_),p(n[E+1],y),p(n[E+2],w),l(_,y,w,f)}function l(f,_,y,w){const E=w+1,S=[];for(let M=0;M<=E;M++){S[M]=[];const C=f.clone().lerp(y,M/E),T=_.clone().lerp(y,M/E),L=E-M;for(let N=0;N<=L;N++)N===0&&M===E?S[M][N]=C:S[M][N]=C.clone().lerp(T,N/L)}for(let M=0;M<E;M++)for(let C=0;C<2*(E-M)-1;C++){const T=Math.floor(C/2);C%2===0?(u(S[M][T+1]),u(S[M+1][T]),u(S[M][T])):(u(S[M][T+1]),u(S[M+1][T+1]),u(S[M+1][T]))}}function c(f){const _=new q;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(f),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function v(){const f=new q;for(let _=0;_<s.length;_+=3){f.x=s[_+0],f.y=s[_+1],f.z=s[_+2];const y=g(f)/2/Math.PI+.5,w=d(f)/Math.PI+.5;o.push(y,1-w)}h(),m()}function m(){for(let f=0;f<o.length;f+=6){const _=o[f+0],y=o[f+2],w=o[f+4],E=Math.max(_,y,w),S=Math.min(_,y,w);E>.9&&S<.1&&(_<.2&&(o[f+0]+=1),y<.2&&(o[f+2]+=1),w<.2&&(o[f+4]+=1))}}function u(f){s.push(f.x,f.y,f.z)}function p(f,_){const y=f*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function h(){const f=new q,_=new q,y=new q,w=new q,E=new Ne,S=new Ne,M=new Ne;for(let C=0,T=0;C<s.length;C+=9,T+=6){f.set(s[C+0],s[C+1],s[C+2]),_.set(s[C+3],s[C+4],s[C+5]),y.set(s[C+6],s[C+7],s[C+8]),E.set(o[T+0],o[T+1]),S.set(o[T+2],o[T+3]),M.set(o[T+4],o[T+5]),w.copy(f).add(_).add(y).divideScalar(3);const L=g(w);x(E,T+0,f,L),x(S,T+2,_,L),x(M,T+4,y,L)}}function x(f,_,y,w){w<0&&f.x===1&&(o[_]=f.x-1),y.x===0&&y.z===0&&(o[_]=w/2/Math.PI+.5)}function g(f){return Math.atan2(f.z,-f.x)}function d(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.vertices,e.indices,e.radius,e.detail)}}class _p extends Ia{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new _p(e.radius,e.detail)}}class xp extends Ia{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new xp(e.radius,e.detail)}}class yp extends Ia{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new yp(e.radius,e.detail)}}class Qi extends ti{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,v=l+1,m=e/a,u=n/l,p=[],h=[],x=[],g=[];for(let d=0;d<v;d++){const f=d*u-o;for(let _=0;_<c;_++){const y=_*m-s;h.push(y,-f,0),x.push(0,0,1),g.push(_/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let f=0;f<a;f++){const _=f+c*d,y=f+c*(d+1),w=f+1+c*(d+1),E=f+1+c*d;p.push(_,y,E),p.push(y,w,E)}this.setIndex(p),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Sp extends ti{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],v=[];let m=e;const u=(n-e)/r,p=new q,h=new Ne;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){const d=s+g/i*o;p.x=m*Math.cos(d),p.y=m*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),h.x=(p.x/n+1)/2,h.y=(p.y/n+1)/2,v.push(h.x,h.y)}m+=u}for(let x=0;x<r;x++){const g=x*(i+1);for(let d=0;d<i;d++){const f=d+g,_=f,y=f+i+1,w=f+i+2,E=f+1;a.push(_,y,E),a.push(y,w,E)}}this.setIndex(a),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class go extends ti{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const v=[],m=new q,u=new q,p=[],h=[],x=[],g=[];for(let d=0;d<=i;d++){const f=[],_=d/i,y=o+_*a,w=e*Math.cos(y),E=Math.sqrt(e*e-w*w);let S=0;d===0&&o===0?S=.5/n:d===i&&l===Math.PI&&(S=-.5/n);for(let M=0;M<=n;M++){const C=M/n,T=r+C*s;m.x=-E*Math.cos(T),m.y=w,m.z=E*Math.sin(T),h.push(m.x,m.y,m.z),u.copy(m).normalize(),x.push(u.x,u.y,u.z),g.push(C+S,1-_),f.push(c++)}v.push(f)}for(let d=0;d<i;d++)for(let f=0;f<n;f++){const _=v[d][f+1],y=v[d][f],w=v[d+1][f],E=v[d+1][f+1];(d!==0||o>0)&&p.push(_,y,E),(d!==i-1||l<Math.PI)&&p.push(y,w,E)}this.setIndex(p),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function uo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(wg(r))r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(wg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function yn(t){const e={};for(let n=0;n<t.length;n++){const i=uo(t[n]);for(const r in i)e[r]=i[r]}return e}function wg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function xE(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function hx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const yE={clone:uo,merge:yn};var SE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ME=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nr extends mo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=SE,this.fragmentShader=ME,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=xE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[i].value=new q().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ye().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class EE extends Nr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class st extends mo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jf,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=np,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wE extends mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class TE extends mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mp extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class AE extends Mp{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const nd=new Ye,Tg=new q,Ag=new q;class px{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Tg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Tg),Ag.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Ag),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){nd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(nd,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===wa||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),n.multiply(nd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const El=new q,wl=new vi,xi=new q;class mx extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(El,wl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,wl,xi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(El,wl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,wl,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const lr=new q,bg=new Ne,Cg=new Ne;class ui extends mx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,n){return this.getViewBounds(e,bg,Cg),n.subVectors(Cg,bg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(na*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class bE extends px{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}}class CE extends Mp{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new bE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Qc extends mx{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=v*this.view.offsetY,l=a-v*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class RE extends px{constructor(){super(new Qc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class PE extends Mp{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new RE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Cs=-90,Rs=1;class Kf extends Zt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ui(Cs,Rs,e,n);r.layers=this.layers,this.add(r);const s=new ui(Cs,Rs,e,n);s.layers=this.layers,this.add(s);const o=new ui(Cs,Rs,e,n);o.layers=this.layers,this.add(o);const a=new ui(Cs,Rs,e,n);a.layers=this.layers,this.add(a);const l=new ui(Cs,Rs,e,n);l.layers=this.layers,this.add(l);const c=new ui(Cs,Rs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,v]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,v),e.setRenderTarget(m,u,p),e.xr.enabled=h,i.texture.needsPMREMUpdate=!0}}class LE extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Rg=new Ye;class DE{constructor(e,n,i=0,r=1/0){this.ray=new mp(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new pp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):tt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Rg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rg),this}intersectObject(e,n=!0,i=[]){return Jf(e,this,i,n),i.sort(Pg),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Jf(e[r],this,i,n);return i.sort(Pg),i}}function Pg(t,e){return t.distance-e.distance}function Jf(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let o=0,a=s.length;o<a;o++)Jf(s[o],e,n,!0)}}class Lg{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qe(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class NE extends Fr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Dg(t,e,n,i){const r=IE(i);switch(n){case Z_:return t*e;case op:return t*e/r.components*r.byteLength;case ap:return t*e/r.components*r.byteLength;case as:return t*e*2/r.components*r.byteLength;case lp:return t*e*2/r.components*r.byteLength;case K_:return t*e*3/r.components*r.byteLength;case Ai:return t*e*4/r.components*r.byteLength;case cp:return t*e*4/r.components*r.byteLength;case $l:case Yl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case jl:case ql:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xf:case Sf:return Math.max(t,16)*Math.max(e,8)/4;case _f:case yf:return Math.max(t,8)*Math.max(e,8)/2;case Mf:case Ef:case Tf:case Af:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wf:case wc:case bf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Cf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Rf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Pf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Lf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Df:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Nf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case If:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Uf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case kf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Ff:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Of:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case zf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Bf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Gf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Hf:case Vf:case Wf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Xf:case $f:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Tc:case Yf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function IE(t){switch(t){case kn:case $_:return{byteLength:1,components:1};case Ea:case Y_:case Li:return{byteLength:2,components:1};case rp:case sp:return{byteLength:2,components:4};case Pi:case ip:case di:return{byteLength:4,components:1};case j_:case q_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tp}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function UE(t){const e=new WeakMap;function n(a,l){const c=a.array,v=a.usage,m=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,v),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,c){const v=l.array,m=l.updateRanges;if(t.bindBuffer(c,a),m.length===0)t.bufferSubData(c,0,v);else{m.sort((p,h)=>p.start-h.start);let u=0;for(let p=1;p<m.length;p++){const h=m[u],x=m[p];x.start<=h.start+h.count+1?h.count=Math.max(h.count,x.start+x.count-h.start):(++u,m[u]=x)}m.length=u+1;for(let p=0,h=m.length;p<h;p++){const x=m[p];t.bufferSubData(c,x.start*v.BYTES_PER_ELEMENT,v,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const v=e.get(a);(!v||v.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var kE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FE=`#ifdef USE_ALPHAHASH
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
#endif`,OE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HE=`#ifdef USE_AOMAP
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
#endif`,VE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WE=`#ifdef USE_BATCHING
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
#endif`,XE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$E=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qE=`#ifdef USE_IRIDESCENCE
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
#endif`,ZE=`#ifdef USE_BUMPMAP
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
#endif`,KE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ew=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sw=`#define PI 3.141592653589793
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
} // validated`,ow=`vec3 transformedNormal = objectNormal;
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
#endif`,aw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dw="gl_FragColor = linearToOutputTexel( gl_FragColor );",fw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hw=`#ifdef USE_ENVMAP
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
#endif`,pw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mw=`#ifdef USE_ENVMAP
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
#endif`,gw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vw=`#ifdef USE_ENVMAP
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
#endif`,_w=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mw=`#ifdef USE_GRADIENTMAP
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
}`,Ew=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ww=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Aw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bw=`#ifdef USE_ENVMAP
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
#endif`,Cw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dw=`PhysicalMaterial material;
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
#endif`,Nw=`uniform sampler2D dfgLUT;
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
}`,Iw=`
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
#endif`,Uw=`#if defined( RE_IndirectDiffuse )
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
#endif`,kw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ow=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ww=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xw=`#if defined( USE_POINTS_UV )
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
#endif`,$w=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kw=`#ifdef USE_MORPHTARGETS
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
#endif`,Jw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rT=`#ifdef USE_NORMALMAP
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
#endif`,sT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,oT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_T=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yT=`float getShadowMask() {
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
}`,ST=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MT=`#ifdef USE_SKINNING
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
#endif`,ET=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wT=`#ifdef USE_SKINNING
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
#endif`,TT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RT=`#ifdef USE_TRANSMISSION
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
#endif`,PT=`#ifdef USE_TRANSMISSION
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
#endif`,LT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const UT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kT=`uniform sampler2D t2D;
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
}`,FT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OT=`uniform float backgroundBlurriness;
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
}`,zT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GT=`#include <common>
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
}`,HT=`#if DEPTH_PACKING == 3200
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
}`,VT=`#define DISTANCE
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
}`,WT=`#define DISTANCE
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
}`,XT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$T=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YT=`uniform float scale;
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
}`,jT=`uniform vec3 diffuse;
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
}`,qT=`#include <common>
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
}`,ZT=`uniform vec3 diffuse;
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
}`,KT=`#define LAMBERT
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
}`,JT=`#define LAMBERT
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
}`,QT=`#define MATCAP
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
}`,eA=`#define MATCAP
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
}`,tA=`#define NORMAL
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
}`,nA=`#define NORMAL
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
}`,iA=`#define PHONG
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
}`,rA=`#define PHONG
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
}`,sA=`#define STANDARD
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
}`,oA=`#define STANDARD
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
}`,aA=`#define TOON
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
}`,lA=`#define TOON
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
}`,cA=`uniform float size;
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
}`,uA=`uniform vec3 diffuse;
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
}`,dA=`#include <common>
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
}`,fA=`uniform vec3 color;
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
}`,hA=`uniform float rotation;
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
}`,pA=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:kE,alphahash_pars_fragment:FE,alphamap_fragment:OE,alphamap_pars_fragment:zE,alphatest_fragment:BE,alphatest_pars_fragment:GE,aomap_fragment:HE,aomap_pars_fragment:VE,batching_pars_vertex:WE,batching_vertex:XE,begin_vertex:$E,beginnormal_vertex:YE,bsdfs:jE,iridescence_fragment:qE,bumpmap_pars_fragment:ZE,clipping_planes_fragment:KE,clipping_planes_pars_fragment:JE,clipping_planes_pars_vertex:QE,clipping_planes_vertex:ew,color_fragment:tw,color_pars_fragment:nw,color_pars_vertex:iw,color_vertex:rw,common:sw,defaultnormal_vertex:ow,displacementmap_pars_vertex:aw,displacementmap_vertex:lw,emissivemap_fragment:cw,emissivemap_pars_fragment:uw,colorspace_fragment:dw,colorspace_pars_fragment:fw,envmap_fragment:hw,envmap_common_pars_fragment:pw,envmap_pars_fragment:mw,envmap_pars_vertex:gw,envmap_physical_pars_fragment:bw,envmap_vertex:vw,fog_vertex:_w,fog_pars_vertex:xw,fog_fragment:yw,fog_pars_fragment:Sw,gradientmap_pars_fragment:Mw,lightmap_pars_fragment:Ew,lights_lambert_fragment:ww,lights_lambert_pars_fragment:Tw,lights_pars_begin:Aw,lights_toon_fragment:Cw,lights_toon_pars_fragment:Rw,lights_phong_fragment:Pw,lights_phong_pars_fragment:Lw,lights_physical_fragment:Dw,lights_physical_pars_fragment:Nw,lights_fragment_begin:Iw,lights_fragment_maps:Uw,lights_fragment_end:kw,lightprobes_pars_fragment:Fw,logdepthbuf_fragment:Ow,logdepthbuf_pars_fragment:zw,logdepthbuf_pars_vertex:Bw,logdepthbuf_vertex:Gw,map_fragment:Hw,map_pars_fragment:Vw,map_particle_fragment:Ww,map_particle_pars_fragment:Xw,metalnessmap_fragment:$w,metalnessmap_pars_fragment:Yw,morphinstance_vertex:jw,morphcolor_vertex:qw,morphnormal_vertex:Zw,morphtarget_pars_vertex:Kw,morphtarget_vertex:Jw,normal_fragment_begin:Qw,normal_fragment_maps:eT,normal_pars_fragment:tT,normal_pars_vertex:nT,normal_vertex:iT,normalmap_pars_fragment:rT,clearcoat_normal_fragment_begin:sT,clearcoat_normal_fragment_maps:oT,clearcoat_pars_fragment:aT,iridescence_pars_fragment:lT,opaque_fragment:cT,packing:uT,premultiplied_alpha_fragment:dT,project_vertex:fT,dithering_fragment:hT,dithering_pars_fragment:pT,roughnessmap_fragment:mT,roughnessmap_pars_fragment:gT,shadowmap_pars_fragment:vT,shadowmap_pars_vertex:_T,shadowmap_vertex:xT,shadowmask_pars_fragment:yT,skinbase_vertex:ST,skinning_pars_vertex:MT,skinning_vertex:ET,skinnormal_vertex:wT,specularmap_fragment:TT,specularmap_pars_fragment:AT,tonemapping_fragment:bT,tonemapping_pars_fragment:CT,transmission_fragment:RT,transmission_pars_fragment:PT,uv_pars_fragment:LT,uv_pars_vertex:DT,uv_vertex:NT,worldpos_vertex:IT,background_vert:UT,background_frag:kT,backgroundCube_vert:FT,backgroundCube_frag:OT,cube_vert:zT,cube_frag:BT,depth_vert:GT,depth_frag:HT,distance_vert:VT,distance_frag:WT,equirect_vert:XT,equirect_frag:$T,linedashed_vert:YT,linedashed_frag:jT,meshbasic_vert:qT,meshbasic_frag:ZT,meshlambert_vert:KT,meshlambert_frag:JT,meshmatcap_vert:QT,meshmatcap_frag:eA,meshnormal_vert:tA,meshnormal_frag:nA,meshphong_vert:iA,meshphong_frag:rA,meshphysical_vert:sA,meshphysical_frag:oA,meshtoon_vert:aA,meshtoon_frag:lA,points_vert:cA,points_frag:uA,shadow_vert:dA,shadow_frag:fA,sprite_vert:hA,sprite_frag:pA},Ae={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},wi={basic:{uniforms:yn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:yn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:yn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:yn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:yn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new He(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:yn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:yn([Ae.points,Ae.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:yn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:yn([Ae.common,Ae.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:yn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:yn([Ae.sprite,Ae.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:yn([Ae.common,Ae.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:yn([Ae.lights,Ae.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};wi.physical={uniforms:yn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Tl={r:0,b:0,g:0},mA=new Ye,vx=new Ge;vx.set(-1,0,0,0,1,0,0,0,1);function gA(t,e,n,i,r,s){const o=new He(0);let a=r===!0?0:1,l,c,v=null,m=0,u=null;function p(f){let _=f.isScene===!0?f.background:null;if(_&&_.isTexture){const y=f.backgroundBlurriness>0;_=e.get(_,y)}return _}function h(f){let _=!1;const y=p(f);y===null?g(o,a):y&&y.isColor&&(g(y,1),_=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(f,_){const y=p(_);y&&y.isCubeTexture?(c===void 0&&(c=new mt(new ei(1,1,1),new Nr({name:"BackgroundCubeMaterial",uniforms:uo(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mA.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vx),c.material.toneMapped=Qe.getTransfer(y.colorSpace)!==ut,(v!==y||m!==y.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,v=y,m=y.version,u=t.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new mt(new Qi(2,2),new Nr({name:"BackgroundMaterial",uniforms:uo(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(y.colorSpace)!==ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(v!==y||m!==y.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,v=y,m=y.version,u=t.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}function g(f,_){f.getRGB(Tl,hx(t)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,_,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(f,_=1){o.set(f),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(f){a=f,g(o,a)},render:h,addToRenderList:x,dispose:d}}function vA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(L,N,D,P,U){let G=!1;const I=m(L,P,D,N);s!==I&&(s=I,c(s.object)),G=p(L,P,D,U),G&&h(L,P,D,U),U!==null&&e.update(U,t.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(L,N,D,P),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return t.createVertexArray()}function c(L){return t.bindVertexArray(L)}function v(L){return t.deleteVertexArray(L)}function m(L,N,D,P){const U=P.wireframe===!0;let G=i[N.id];G===void 0&&(G={},i[N.id]=G);const I=L.isInstancedMesh===!0?L.id:0;let X=G[I];X===void 0&&(X={},G[I]=X);let V=X[D.id];V===void 0&&(V={},X[D.id]=V);let K=V[U];return K===void 0&&(K=u(l()),V[U]=K),K}function u(L){const N=[],D=[],P=[];for(let U=0;U<n;U++)N[U]=0,D[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:P,object:L,attributes:{},index:null}}function p(L,N,D,P){const U=s.attributes,G=N.attributes;let I=0;const X=D.getAttributes();for(const V in X)if(X[V].location>=0){const ie=U[V];let z=G[V];if(z===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(z=L.instanceColor)),ie===void 0||ie.attribute!==z||z&&ie.data!==z.data)return!0;I++}return s.attributesNum!==I||s.index!==P}function h(L,N,D,P){const U={},G=N.attributes;let I=0;const X=D.getAttributes();for(const V in X)if(X[V].location>=0){let ie=G[V];ie===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor));const z={};z.attribute=ie,ie&&ie.data&&(z.data=ie.data),U[V]=z,I++}s.attributes=U,s.attributesNum=I,s.index=P}function x(){const L=s.newAttributes;for(let N=0,D=L.length;N<D;N++)L[N]=0}function g(L){d(L,0)}function d(L,N){const D=s.newAttributes,P=s.enabledAttributes,U=s.attributeDivisors;D[L]=1,P[L]===0&&(t.enableVertexAttribArray(L),P[L]=1),U[L]!==N&&(t.vertexAttribDivisor(L,N),U[L]=N)}function f(){const L=s.newAttributes,N=s.enabledAttributes;for(let D=0,P=N.length;D<P;D++)N[D]!==L[D]&&(t.disableVertexAttribArray(D),N[D]=0)}function _(L,N,D,P,U,G,I){I===!0?t.vertexAttribIPointer(L,N,D,U,G):t.vertexAttribPointer(L,N,D,P,U,G)}function y(L,N,D,P){x();const U=P.attributes,G=D.getAttributes(),I=N.defaultAttributeValues;for(const X in G){const V=G[X];if(V.location>=0){let K=U[X];if(K===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){const ie=K.normalized,z=K.itemSize,$=e.get(K);if($===void 0)continue;const B=$.buffer,b=$.type,O=$.bytesPerElement,W=b===t.INT||b===t.UNSIGNED_INT||K.gpuType===ip;if(K.isInterleavedBufferAttribute){const Y=K.data,ue=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,Q=K.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)d(V.location+de,Y.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let de=0;de<V.locationSize;de++)g(V.location+de);t.bindBuffer(t.ARRAY_BUFFER,B);for(let de=0;de<V.locationSize;de++)_(V.location+de,z/V.locationSize,b,ie,ue*O,(Q+z/V.locationSize*de)*O,W)}else{if(K.isInstancedBufferAttribute){for(let Y=0;Y<V.locationSize;Y++)d(V.location+Y,K.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Y=0;Y<V.locationSize;Y++)g(V.location+Y);t.bindBuffer(t.ARRAY_BUFFER,B);for(let Y=0;Y<V.locationSize;Y++)_(V.location+Y,z/V.locationSize,b,ie,z*O,z/V.locationSize*Y*O,W)}}else if(I!==void 0){const ie=I[X];if(ie!==void 0)switch(ie.length){case 2:t.vertexAttrib2fv(V.location,ie);break;case 3:t.vertexAttrib3fv(V.location,ie);break;case 4:t.vertexAttrib4fv(V.location,ie);break;default:t.vertexAttrib1fv(V.location,ie)}}}}f()}function w(){C();for(const L in i){const N=i[L];for(const D in N){const P=N[D];for(const U in P){const G=P[U];for(const I in G)v(G[I].object),delete G[I];delete P[U]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;const N=i[L.id];for(const D in N){const P=N[D];for(const U in P){const G=P[U];for(const I in G)v(G[I].object),delete G[I];delete P[U]}}delete i[L.id]}function S(L){for(const N in i){const D=i[N];for(const P in D){const U=D[P];if(U[L.id]===void 0)continue;const G=U[L.id];for(const I in G)v(G[I].object),delete G[I];delete U[L.id]}}}function M(L){for(const N in i){const D=i[N],P=L.isInstancedMesh===!0?L.id:0,U=D[P];if(U!==void 0){for(const G in U){const I=U[G];for(const X in I)v(I[X].object),delete I[X];delete U[G]}delete D[P],Object.keys(D).length===0&&delete i[N]}}}function C(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:f}}function _A(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,v){v!==0&&(t.drawArraysInstanced(i,l,c,v),n.update(c,i,v))}function a(l,c,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,v);let u=0;for(let p=0;p<v;p++)u+=c[p];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function xA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Ai&&i.convert(S)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const M=S===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==kn&&S!==di&&!M&&i.convert(S)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const v=l(c);v!==c&&(ze("WebGLRenderer:",c,"not supported, using",v,"instead."),c=v);const m=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&m===!1;n.reversedDepthBuffer===!0&&m===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&m===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),h=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),f=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:h,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:f,maxVaryings:_,maxFragmentUniforms:y,maxSamples:w,samples:E}}function yA(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Ei,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){const p=m.length!==0||u||i!==0||r;return r=u,i=m.length,p},this.beginShadows=function(){s=!0,v(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,u){n=v(m,u,0)},this.setState=function(m,u,p){const h=m.clippingPlanes,x=m.clipIntersection,g=m.clipShadows,d=t.get(m);if(!r||h===null||h.length===0||s&&!g)s?v(null):c();else{const f=s?0:i,_=f*4;let y=d.clippingState||null;l.value=y,y=v(h,u,_,p);for(let w=0;w!==_;++w)y[w]=n[w];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=f}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function v(m,u,p,h){const x=m!==null?m.length:0;let g=null;if(x!==0){if(g=l.value,h!==!0||g===null){const d=p+x*4,f=u.matrixWorldInverse;a.getNormalMatrix(f),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,y=p;_!==x;++_,y+=4)o.copy(m[_]).applyMatrix4(f,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}class Ep extends mi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ux(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ei(5,5,5),s=new Nr({name:"CubemapFromEquirect",uniforms:uo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:Js});s.uniforms.tEquirect.value=n;const o=new mt(r,s),a=n.minFilter;return n.minFilter===vr&&(n.minFilter=Cn),new Kf(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Ng=256,SA=3,MA=20,_x=256,xx=16,EA=3,wA=new q,TA=new He;class Lc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Kf(1,10,null),this._boxMesh=new mt(new ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=wA}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),v=this._getSourceTarget(!0);n>0&&(v.texture.mipmapsAutoUpdate=!1);const m=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,h=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(TA));const g=new Kf(i,r,v);return g.position.copy(a),g.update(l,e),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=h,e.background=x,n>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ug(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Ng,ix(e))}_fromTexture(e,n){e.mapping===ao||e.mapping===Ma?this._setSize(e.image.length===0?Ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Ig(e,!1,!1),i=Math.log2(e)-SA;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ig(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ao||e.mapping===Ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=kg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ug()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=AA(),this._integrationMaterial=bA());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/xx);for(let o=0;o<=i;o++){const a=Lc.lodToRoughness(o,i);if(o>i-EA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(_x*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=CA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Ig(t,e,n){return new Ep(t,{minFilter:vr,generateMipmaps:e,type:Li,colorSpace:Ac,depthBuffer:n})}function Ua(t,e,n){return new Nr({name:t,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:n,side:Dn,blending:Js,depthTest:!1,depthWrite:!1})}function AA(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_x}u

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
	`)}function bA(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xx}},`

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
	`)}function CA(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MA}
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
	`)}function Ug(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kg(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function RA(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?o(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===Lu||p===Du)if(e.has(u)){const h=e.get(u).texture;return a(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const x=new Ep(h.height);return x.fromEquirectangularTexture(t,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,h=p===Lu||p===Du,x=p===ao||p===Ma;if(h||x){let g=n.get(u);const d=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new Lc(t)),g=h?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{const f=u.image;return h&&f&&f.height>0||x&&f&&l(f)?(i===null&&(i=new Lc(t)),g=h?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",v),g.texture):null}}}return u}function a(u,p){return p===Lu?u.mapping=ao:p===Du&&(u.mapping=Ma),u}function l(u){let p=0;const h=6;for(let x=0;x<h;x++)u[x]!==void 0&&p++;return p===h}function c(u){const p=u.target;p.removeEventListener("dispose",c);const h=e.get(p);h!==void 0&&(e.delete(p),h.dispose())}function v(u){const p=u.target;p.removeEventListener("dispose",v);const h=n.get(p);h!==void 0&&(n.delete(p),h.dispose())}function m(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:m}}function PA(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Zl("WebGLRenderer: "+i+" extension not supported."),r}}}function LA(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(h=>delete r[h]);function a(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id],o.unregister(h);const x=s.get(h);x&&(e.remove(x),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function c(h,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),n.memory.geometries++),x}function v(h){const x=h.attributes;for(const g in x)e.update(x[g],t.ARRAY_BUFFER)}function m(h){const x=h.index,g=h.attributes.position;let d=0;if(g===void 0)return;const f=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?ax:ox,y=new _(Math.ceil(f/3)*6,1),w=y.array;if(x!==null){const S=x.array;d=x.version;for(let M=0,C=0;M<f;M+=3){const T=S[M+0],L=S[M+1],N=S[M+2];w[C++]=T,w[C++]=L,w[C++]=L,w[C++]=N,w[C++]=N,w[C++]=T}}else{d=g.version;for(let S=0,M=0;S<f;S+=3){const C=S+0,T=S+1,L=S+2;w[M++]=C,w[M++]=T,w[M++]=T,w[M++]=L,w[M++]=L,w[M++]=C}}y.version=d;const E=s.get(h);E&&e.remove(E),s.set(h,y)}function u(h){const x=s.get(h);if(x){const g=h.index;g!==null&&x.version<g.version&&m(h)}else m(h);return s.get(h)}function p(){for(const h in r){const x=r[h].deref();x!==void 0&&l(x)}}return{get:c,update:v,getWireframeAttribute:u,dispose:p}}function DA(t,e,n){let i;function r(m){i=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function l(m,u){t.drawElements(i,u,s,m*o),n.update(u,i,1)}function c(m,u,p){p!==0&&(t.drawElementsInstanced(i,u,s,m*o,p),n.update(u,i,p))}function v(m,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,m,0,p);let x=0;for(let g=0;g<p;g++)x+=u[g];n.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=v}function NA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function IA(t,e,n){const i=new WeakMap,r=new Tt;function s(o,a,l){const c=o.morphTargetInfluences,v=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=v!==void 0?v.length:0;let u=i.get(a);if(u===void 0||u.count!==m){let T=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var p=T;u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;h===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let w=a.attributes.position.count*y,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const S=new Float32Array(w*E*4*m),M=new rx(S,w,E,m);M.type=di,M.needsUpdate=!0;const C=y*4;for(let L=0;L<m;L++){const N=d[L],D=f[L],P=_[L],U=w*E*4*L;for(let G=0;G<N.count;G++){const I=G*C;h===!0&&(r.fromBufferAttribute(N,G),S[U+I+0]=r.x,S[U+I+1]=r.y,S[U+I+2]=r.z,S[U+I+3]=0),x===!0&&(r.fromBufferAttribute(D,G),S[U+I+4]=r.x,S[U+I+5]=r.y,S[U+I+6]=r.z,S[U+I+7]=0),g===!0&&(r.fromBufferAttribute(P,G),S[U+I+8]=r.x,S[U+I+9]=r.y,S[U+I+10]=r.z,S[U+I+11]=P.itemSize===4?r.w:1)}}u={count:m,texture:M,size:new Ne(w,E)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const x=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function UA(t,e,n,i,r){let s=new WeakMap;function o(c){const v=r.render.frame,m=c.geometry,u=e.get(c,m);if(s.get(u)!==v&&(e.update(u),s.set(u,v)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==v&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,v))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==v&&(p.update(),s.set(p,v))}return u}function a(){s=new WeakMap}function l(c){const v=c.target;v.removeEventListener("dispose",l),i.releaseStatesOfObject(v),n.remove(v.instanceMatrix),v.instanceColor!==null&&n.remove(v.instanceColor)}return{update:o,dispose:a}}const kA={[O_]:"LINEAR_TONE_MAPPING",[z_]:"REINHARD_TONE_MAPPING",[B_]:"CINEON_TONE_MAPPING",[G_]:"ACES_FILMIC_TONE_MAPPING",[V_]:"AGX_TONE_MAPPING",[W_]:"NEUTRAL_TONE_MAPPING",[H_]:"CUSTOM_TONE_MAPPING"};function FA(t,e,n,i,r,s){const o=new mi(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const v=new ti;v.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new It([0,2,0,0,2,0],2));const m=new EE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new mt(v,m),p=new Qc(-1,1,1,-1,0,1);let h=null,x=null,g=!1,d,f=null,_=[],y=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let S=0;S<_.length;S++){const M=_[S];M.setSize&&M.setSize(w,E)}},this.setEffects=function(w){_=w,y=_.length>0&&_[0].isRenderPass===!0;const E=o.width,S=o.height;_.length>0&&a===null&&(a=new mi(E,S,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new mi(E,S,{type:Li,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&_.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new co(E,S),s===!0&&(c.format=_r,c.type=lo)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<_.length;C++){const T=_[C];T.setSize&&T.setSize(E,S),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(w,E){if(g||w.toneMapping===$i&&_.length===0)return!1;if(f=E,E!==null){const S=E.width,M=E.height;(o.width!==S||o.height!==M)&&this.setSize(S,M)}return y===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=$i,!0},this.hasRenderPass=function(){return y},this.end=function(w,E){w.toneMapping=d,g=!0;let S=o,M=a;for(let C=0;C<_.length;C++){const T=_[C];T.enabled!==!1&&(T.render(w,M,S,E),T.needsSwap!==!1&&(S=M,M=M===a?l:a))}if(h!==w.outputColorSpace||x!==w.toneMapping){h=w.outputColorSpace,x=w.toneMapping,m.defines={},Qe.getTransfer(h)===ut&&(m.defines.SRGB_TRANSFER="");const C=kA[x];C&&(m.defines[C]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=S.texture,w.setRenderTarget(f),w.render(u,p),f=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),v.dispose(),m.dispose()}}const yx=new pn,Sx=new co(1,1),Mx=new dx(1),Ex=new rx,wx=new J1,Tx=new ux,Fg=[],Og=[],zg=new Float32Array(16),Bg=new Float32Array(9),Gg=new Float32Array(4);function vo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Fg[r];if(s===void 0&&(s=new Float32Array(r),Fg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Vt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Wt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function eu(t,e){let n=Og[e];n===void 0&&(n=new Int32Array(e),Og[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function OA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function zA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2fv(this.addr,e),Wt(n,e)}}function BA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Vt(n,e))return;t.uniform3fv(this.addr,e),Wt(n,e)}}function GA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4fv(this.addr,e),Wt(n,e)}}function HA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;Gg.set(i),t.uniformMatrix2fv(this.addr,!1,Gg),Wt(n,i)}}function VA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;Bg.set(i),t.uniformMatrix3fv(this.addr,!1,Bg),Wt(n,i)}}function WA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;zg.set(i),t.uniformMatrix4fv(this.addr,!1,zg),Wt(n,i)}}function XA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function $A(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2iv(this.addr,e),Wt(n,e)}}function YA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Vt(n,e))return;t.uniform3iv(this.addr,e),Wt(n,e)}}function jA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4iv(this.addr,e),Wt(n,e)}}function qA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function ZA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2uiv(this.addr,e),Wt(n,e)}}function KA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Vt(n,e))return;t.uniform3uiv(this.addr,e),Wt(n,e)}}function JA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4uiv(this.addr,e),Wt(n,e)}}function tu(t){return t.version===0&&(t.compareFunction=ex,t.needsUpdate=!0),t}function QA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=tu(Sx):s=yx,n.setTexture2D(e||s,r)}function eb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||wx,r)}function tb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=tu(Mx):s=Tx,n.setTextureCube(e||s,r)}function nb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ex,r)}function ib(t){switch(t){case 5126:return OA;case 35664:return zA;case 35665:return BA;case 35666:return GA;case 35674:return HA;case 35675:return VA;case 35676:return WA;case 5124:case 35670:return XA;case 35667:case 35671:return $A;case 35668:case 35672:return YA;case 35669:case 35673:return jA;case 5125:return qA;case 36294:return ZA;case 36295:return KA;case 36296:return JA;case 35678:case 36198:case 36298:case 36306:case 35682:return QA;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return nb}}function rb(t,e){t.uniform1fv(this.addr,e)}function sb(t,e){const n=vo(e,this.size,2);t.uniform2fv(this.addr,n)}function ob(t,e){const n=vo(e,this.size,3);t.uniform3fv(this.addr,n)}function ab(t,e){const n=vo(e,this.size,4);t.uniform4fv(this.addr,n)}function lb(t,e){const n=vo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function cb(t,e){const n=vo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ub(t,e){const n=vo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function db(t,e){t.uniform1iv(this.addr,e)}function fb(t,e){t.uniform2iv(this.addr,e)}function hb(t,e){t.uniform3iv(this.addr,e)}function pb(t,e){t.uniform4iv(this.addr,e)}function mb(t,e){t.uniform1uiv(this.addr,e)}function gb(t,e){t.uniform2uiv(this.addr,e)}function vb(t,e){t.uniform3uiv(this.addr,e)}function _b(t,e){t.uniform4uiv(this.addr,e)}function xb(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=tu(Sx):o=yx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function yb(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||wx,s[o])}function Sb(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=tu(Mx):o=Tx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function Mb(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Ex,s[o])}function Eb(t){switch(t){case 5126:return rb;case 35664:return sb;case 35665:return ob;case 35666:return ab;case 35674:return lb;case 35675:return cb;case 35676:return ub;case 5124:case 35670:return db;case 35667:case 35671:return fb;case 35668:case 35672:return hb;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return vb;case 36296:return _b;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return Mb}}class wb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=ib(n.type)}}class Tb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Eb(n.type)}}class Ab{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const id=/(\w+)(\])?(\[|\.)?/g;function Hg(t,e){t.seq.push(e),t.map[e.id]=e}function bb(t,e,n){const i=t.name,r=i.length;for(id.lastIndex=0;;){const s=id.exec(i),o=id.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Hg(n,c===void 0?new wb(a,t,e):new Tb(a,t,e));break}else{let m=n.map[a];m===void 0&&(m=new Ab(a),Hg(n,m)),n=m}}}class Kl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);bb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Vg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Cb=37297;let Rb=0;function Pb(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Wg=new Ge;function Lb(t){Qe._getMatrix(Wg,Qe.workingColorSpace,t);const e=`mat3( ${Wg.elements.map(n=>n.toFixed(4))} )`;switch(Qe.getTransfer(t)){case bc:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Xg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+Pb(t.getShaderSource(e),a)}else return s}function Db(t,e){const n=Lb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Nb={[O_]:"Linear",[z_]:"Reinhard",[B_]:"Cineon",[G_]:"ACESFilmic",[V_]:"AgX",[W_]:"Neutral",[H_]:"Custom"};function Ib(t,e){const n=Nb[e];return n===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Al=new q;function Ub(){Qe.getLuminanceCoefficients(Al);const t=Al.x.toFixed(4),e=Al.y.toFixed(4),n=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function Fb(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Ob(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Vo(t){return t!==""}function $g(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qf(t){return t.replace(zb,Bb)}function Bb(t,e){const n=$e[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qf(n)}const Gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jg(t){return t.replace(Gb,Hb)}function Hb(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Vb={[ea]:"SHADOWMAP_TYPE_PCF",[Ho]:"SHADOWMAP_TYPE_VSM"};function Wb(t){return Vb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Xb={[Ma]:"ENVMAP_MODE_REFRACTION"};function $b(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Xb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Yb={[np]:"ENVMAP_BLENDING_MULTIPLY",[g1]:"ENVMAP_BLENDING_MIX",[v1]:"ENVMAP_BLENDING_ADD"};function jb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Yb[t.combine]||"ENVMAP_BLENDING_NONE"}function qb(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=Wb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=$b(n),m=jb(n),u=kb(n),p=Fb(s),h=r.createProgram();let x,g,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Vo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Vo).join(`
`),g.length>0&&(g+=`
`)):(x=[qg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+v:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),g=[qg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+v:"",n.envMap?"#define "+m:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==$i?"#define TONE_MAPPING":"",n.toneMapping!==$i?$e.tonemapping_pars_fragment:"",n.toneMapping!==$i?Ib("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Db("linearToOutputTexel",n.outputColorSpace),Ub(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Vo).join(`
`)),o=Qf(o),o=$g(o,n),o=Yg(o,n),a=Qf(a),a=$g(a,n),a=Yg(a,n),o=jg(o),a=jg(a),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",n.glslVersion===tg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===tg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const f=d+x+o,_=d+g+a,y=Vg(r,r.VERTEX_SHADER,f),w=Vg(r,r.FRAGMENT_SHADER,_);r.attachShader(h,y),r.attachShader(h,w),n.index0AttributeName!==void 0?r.bindAttribLocation(h,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(h,0,"position"),r.linkProgram(h);function E(T){if(t.debug.checkShaderErrors){const L=r.getProgramInfoLog(h)||"",N=r.getShaderInfoLog(y)||"",D=r.getShaderInfoLog(w)||"",P=L.trim(),U=N.trim(),G=D.trim();let I=!0,X=!0;if(r.getProgramParameter(h,r.LINK_STATUS)===!1)if(I=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,h,y,w);else{const V=Xg(r,y,"vertex"),K=Xg(r,w,"fragment");tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(h,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+V+`
`+K)}else P!==""?ze("WebGLProgram: Program Info Log:",P):(U===""||G==="")&&(X=!1);X&&(T.diagnostics={runnable:I,programLog:P,vertexShader:{log:U,prefix:x},fragmentShader:{log:G,prefix:g}})}r.deleteShader(y),r.deleteShader(w),S=new Kl(r,h),M=Ob(r,h)}let S;this.getUniforms=function(){return S===void 0&&E(this),S};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(h,Cb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rb++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=y,this.fragmentShader=w,this}let Zb=0;class Kb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Jb(e),n.set(e,i)),i}}class Jb{constructor(e){this.id=Zb++,this.code=e,this.usedTimes=0}}function Qb(t){return t===as||t===wc||t===Tc}function eC(t,e,n,i,r,s){const o=new pp,a=new Kb,l=new Set,c=[],v=new Map,m=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(S){return l.add(S),S===0?"uv":`uv${S}`}function h(S,M,C,T,L,N){const D=T.fog,P=L.geometry,U=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?T.environment:null,G=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,I=e.get(S.envMap||U,G),X=u[S.type];let V=i.precision;S.precision!==null&&(V=i.getMaxPrecision(S.precision),V!==S.precision&&ze("WebGLProgram.getParameters:",S.precision,"not supported, using",V,"instead."));const K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ie=K!==void 0?K.length:0;let z=0;P.morphAttributes.position!==void 0&&(z=1),P.morphAttributes.normal!==void 0&&(z=2),P.morphAttributes.color!==void 0&&(z=3);let $,B,b,O;if(X){const Te=wi[X];$=Te.vertexShader,B=Te.fragmentShader}else{$=S.vertexShader,B=S.fragmentShader;const Te=a.getVertexShaderStage(S),ct=a.getFragmentShaderStage(S);a.update(S,Te,ct),b=Te.id,O=ct.id}const W=t.getRenderTarget(),Y=t.state.buffers.depth.getReversed(),ue=L.isInstancedMesh===!0,Q=L.isBatchedMesh===!0,de=!!S.map,_e=!!S.matcap,Oe=!!I,Fe=Oe&&I.isPMREMTexture===!0,at=!!S.aoMap,ht=!!S.lightMap,Ct=!!S.bumpMap&&S.wireframe===!1,lt=!!S.normalMap,rn=!!S.displacementMap,Rt=!!S.emissiveMap,gn=!!S.metalnessMap,vn=!!S.roughnessMap,Hn=S.anisotropy>0,Z=S.clearcoat>0,Vn=S.diffuseRoughness>0,yt=S.dispersion>0,St=S.retroreflectivity>0,we=S.iridescence>0,Ot=S.sheen>0,ke=S.transmission>0,Be=Hn&&!!S.anisotropyMap,k=Z&&!!S.clearcoatMap,A=Z&&!!S.clearcoatNormalMap,te=Z&&!!S.clearcoatRoughnessMap,fe=Vn&&!!S.diffuseRoughnessMap,ce=we&&!!S.iridescenceMap,ge=we&&!!S.iridescenceThicknessMap,Me=Ot&&!!S.sheenColorMap,oe=Ot&&!!S.sheenRoughnessMap,ae=!!S.specularMap,xe=!!S.specularColorMap,H=!!S.specularIntensityMap,le=ke&&!!S.transmissionMap,se=ke&&!!S.thicknessMap,ye=!!S.gradientMap,me=!!S.alphaMap,ve=S.alphaTest>0,Ie=!!S.alphaHash,Xe=!!S.extensions;let pe=$i;S.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(pe=t.toneMapping);const Ue=Fe?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,We={shaderID:X,shaderType:S.type,shaderName:S.name,vertexShader:$,fragmentShader:B,defines:S.defines,customVertexShaderID:b,customFragmentShaderID:O,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:V,batching:Q,batchingColor:Q&&L._colorsTexture!==null,instancing:ue,instancingColor:ue&&L.instanceColor!==null,instancingMorph:ue&&L.morphTexture!==null,outputColorSpace:W===null?t.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:de,matcap:_e,envMap:Oe,envMapMode:Oe&&I.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?Ue.length-1:null,envMapSize:Fe?Ue[0].width:null,aoMap:at,lightMap:ht,bumpMap:Ct,normalMap:lt,displacementMap:rn,emissiveMap:Rt,normalMapObjectSpace:lt&&S.normalMapType===y1,normalMapTangentSpace:lt&&S.normalMapType===jf,packedNormalMap:lt&&S.normalMapType===jf&&Qb(S.normalMap.format),metalnessMap:gn,roughnessMap:vn,anisotropy:Hn,anisotropyMap:Be,clearcoat:Z,clearcoatMap:k,clearcoatNormalMap:A,clearcoatRoughnessMap:te,diffuseRoughness:Vn,diffuseRoughnessMap:fe,dispersion:yt,retroreflection:St,iridescence:we,iridescenceMap:ce,iridescenceThicknessMap:ge,sheen:Ot,sheenColorMap:Me,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:xe,specularIntensityMap:H,transmission:ke,transmissionMap:le,thicknessMap:se,gradientMap:ye,opaque:S.transparent===!1&&S.blending===ta&&S.alphaToCoverage===!1,alphaMap:me,alphaTest:ve,alphaHash:Ie,combine:S.combine,mapUv:de&&p(S.map.channel),aoMapUv:at&&p(S.aoMap.channel),lightMapUv:ht&&p(S.lightMap.channel),bumpMapUv:Ct&&p(S.bumpMap.channel),normalMapUv:lt&&p(S.normalMap.channel),displacementMapUv:rn&&p(S.displacementMap.channel),emissiveMapUv:Rt&&p(S.emissiveMap.channel),metalnessMapUv:gn&&p(S.metalnessMap.channel),roughnessMapUv:vn&&p(S.roughnessMap.channel),anisotropyMapUv:Be&&p(S.anisotropyMap.channel),clearcoatMapUv:k&&p(S.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&p(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(S.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&p(S.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(S.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(S.sheenColorMap.channel),sheenRoughnessMapUv:oe&&p(S.sheenRoughnessMap.channel),specularMapUv:ae&&p(S.specularMap.channel),specularColorMapUv:xe&&p(S.specularColorMap.channel),specularIntensityMapUv:H&&p(S.specularIntensityMap.channel),transmissionMapUv:le&&p(S.transmissionMap.channel),thicknessMapUv:se&&p(S.thicknessMap.channel),alphaMapUv:me&&p(S.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(lt||Hn),vertexNormals:!!P.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(de||me),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||P.attributes.normal===void 0&&lt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Y,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:z,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:pe,decodeVideoTexture:de&&S.map.isVideoTexture===!0&&Qe.getTransfer(S.map.colorSpace)===ut,decodeVideoTextureEmissive:Rt&&S.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(S.emissiveMap.colorSpace)===ut,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Bi,flipSided:S.side===Dn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function x(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(g(M,S),d(M,S),M.push(t.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function g(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapPMREM),S.push(M.envMapMaxLod),S.push(M.envMapSize),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.diffuseRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.numSunLights),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numSunLightShadows),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.numLightProbeGrids),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function d(S,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),S.push(o.mask)}function f(S){const M=u[S.type];let C;if(M){const T=wi[M];C=yE.clone(T.uniforms)}else C=S.uniforms;return C}function _(S,M){let C=v.get(M);return C!==void 0?++C.usedTimes:(C=new qb(t,M,S,r),c.push(C),v.set(M,C)),C}function y(S){if(--S.usedTimes===0){const M=c.indexOf(S);c[M]=c[c.length-1],c.pop(),v.delete(S.cacheKey),S.destroy()}}function w(S){a.remove(S)}function E(){a.dispose()}return{getParameters:h,getProgramCacheKey:x,getUniforms:f,acquireProgram:_,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:E}}function tC(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function nC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Zg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Kg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,h,x,g,d){let f=t[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:h,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:d},t[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=h,f.materialVariant=o(u),f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=d),e++,f}function l(u,p,h,x,g,d,f){f.reversedDepth===!0&&(g=-g);const _=a(u,p,h,x,g,d);h.transmission>0?i.push(_):h.transparent===!0?r.push(_):n.push(_)}function c(u,p,h,x,g,d){const f=a(u,p,h,x,g,d);h.transmission>0?i.unshift(f):h.transparent===!0?r.unshift(f):n.unshift(f)}function v(u,p){n.length>1&&n.sort(u||nC),i.length>1&&i.sort(p||Zg),r.length>1&&r.sort(p||Zg)}function m(){for(let u=e,p=t.length;u<p;u++){const h=t[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:m,sort:v}}function iC(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Kg,t.set(i,[o])):r>=s.length?(o=new Kg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function rC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new q,color:new He};break;case"SpotLight":n={position:new q,direction:new q,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new He,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new He,groundColor:new He};break;case"RectAreaLight":n={color:new He,position:new q,halfWidth:new q,halfHeight:new q};break}return t[e.id]=n,n}}}function sC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let oC=0;function aC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function lC(t){const e=new rC,n=sC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const r=new q,s=new Ye,o=new Ye;function a(c){let v=0,m=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,h=0,x=0,g=0,d=0,f=0,_=0,y=0,w=0,E=0,S=0,M=0,C=0,T=0;c.sort(aC);for(let N=0,D=c.length;N<D;N++){const P=c[N],U=P.color,G=P.intensity,I=P.distance;let X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===as?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)v+=U.r*G,m+=U.g*G,u+=U.b*G;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],G);T++}else if(P.isSunLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,ie=n.get(P);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[h]=ie,i.sunShadowMap[h]=X;const z=K.getViewportCount();for(let $=0;$<z;$++)i.sunShadowMatrix[x+$]=K.getMatrix($),i.sunShadowCascade[x+$]=K._cascadeData[$];x+=z,h++}i.sun[p]=V,p++}else if(P.isDirectionalLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,ie=n.get(P);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=P.shadow.matrix,w++}i.directional[g]=V,g++}else if(P.isSpotLight){const V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(U).multiplyScalar(G),V.distance=I,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[f]=V;const K=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,K.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[f]=K.matrix,P.castShadow){const ie=n.get(P);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,i.spotShadow[f]=ie,i.spotShadowMap[f]=X,S++}f++}else if(P.isRectAreaLight){const V=e.get(P);V.color.copy(U).multiplyScalar(G),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=V,_++}else if(P.isPointLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const K=P.shadow,ie=n.get(P);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,ie.shadowCameraNear=K.camera.near,ie.shadowCameraFar=K.camera.far,i.pointShadow[d]=ie,i.pointShadowMap[d]=X,i.pointShadowMatrix[d]=P.shadow.matrix,E++}i.point[d]=V,d++}else if(P.isHemisphereLight){const V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(G),V.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[y]=V,y++}}_>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=m,i.ambient[2]=u;const L=i.hash;(L.sunLength!==p||L.directionalLength!==g||L.pointLength!==d||L.spotLength!==f||L.rectAreaLength!==_||L.hemiLength!==y||L.numSunShadows!==h||L.numDirectionalShadows!==w||L.numPointShadows!==E||L.numSpotShadows!==S||L.numSpotMaps!==M||L.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=g,i.spot.length=f,i.rectArea.length=_,i.point.length=d,i.hemi.length=y,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,L.sunLength=p,L.directionalLength=g,L.pointLength=d,L.spotLength=f,L.rectAreaLength=_,L.hemiLength=y,L.numSunShadows=h,L.numDirectionalShadows=w,L.numPointShadows=E,L.numSpotShadows=S,L.numSpotMaps=M,L.numLightProbes=T,i.version=oC++)}function l(c,v){let m=0,u=0,p=0,h=0,x=0,g=0;const d=v.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){const y=c[f];if(y.isSunLight){const w=i.sun[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(d),m++}else if(y.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),u++}else if(y.isSpotLight){const w=i.spot[h];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),h++}else if(y.isRectAreaLight){const w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(y.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:i}}function Jg(t){const e=new lC(t),n=[],i=[],r=[];function s(m){v.camera=m,n.length=0,i.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):n.push(m)}function a(m){i.push(m)}function l(){e.setup(n),r.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){e.setupView(n,m)}const v={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:v,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function cC(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Jg(t),e.set(r,[a])):s>=o.length?(a=new Jg(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const uC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dC=`uniform sampler2D shadow_pass;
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
}`,fC=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],hC=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Qg=new Ye,ko=new q,rd=new q;function pC(t,e,n){let i=new Aa;const r=new Ne,s=new Ne,o=new Tt,a=new wE,l=new TE,c={},v=n.maxTextureSize,m={[os]:Dn,[Dn]:os,[Bi]:Bi},u=new Nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:uC,fragmentShader:dC}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const h=new ti;h.setAttribute("position",new ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new mt(h,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let d=this.type;this.render=function(E,S,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===KM&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);const C=t.getRenderTarget(),T=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),N=t.state;N.setBlending(Js),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=d!==this.type;D&&S.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=E.length;P<U;P++){const G=E[P],I=G.shadow;if(I===void 0){ze("WebGLShadowMap:",G,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const X=I.getFrameExtents();r.multiply(X),s.copy(I.mapSize),(r.x>v||r.y>v)&&(r.x>v&&(s.x=Math.floor(v/X.x),r.x=s.x*X.x,I.mapSize.x=s.x),r.y>v&&(s.y=Math.floor(v/X.y),r.y=s.y*X.y,I.mapSize.y=s.y));const V=t.state.buffers.depth.getReversed();if(I.camera._reversedDepth=V,I.map===null||D===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Ho){if(G.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new mi(r.x,r.y,{format:as,type:Li,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),I.map.texture.name=G.name+".shadowMap",I.map.depthTexture=new co(r.x,r.y,di),I.map.depthTexture.name=G.name+".shadowMapDepth",I.map.depthTexture.format=Pr,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ht,I.map.depthTexture.magFilter=Ht}else G.isPointLight?(I.map=new Ep(r.x),I.map.depthTexture=new dx(r.x,Pi)):(I.map=new mi(r.x,r.y),I.map.depthTexture=new co(r.x,r.y,Pi)),I.map.depthTexture.name=G.name+".shadowMap",I.map.depthTexture.format=Pr,this.type===ea?(I.map.depthTexture.compareFunction=V?Q_:J_,I.map.depthTexture.minFilter=Cn,I.map.depthTexture.magFilter=Cn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Ht,I.map.depthTexture.magFilter=Ht);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==r.x||I.map.height!==r.y)&&I.map.setSize(r.x,r.y);const K=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();G.isPointLight!==!0&&I.updateMatrices(G,M);const ie=I.camera.layers.mask&4294967294?I.camera.layers:M.layers;for(let z=0;z<K;z++){const $=I.getCamera(z);if(G.isPointLight){const B=I.camera,b=I.matrix,O=G.distance||B.far;O!==B.far&&(B.far=O,B.updateProjectionMatrix()),ko.setFromMatrixPosition(G.matrixWorld),B.position.copy(ko),rd.copy(B.position),rd.add(fC[z]),B.up.copy(hC[z]),B.lookAt(rd),B.updateMatrixWorld(),b.makeTranslation(-ko.x,-ko.y,-ko.z),Qg.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Qg,B.coordinateSystem,B.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)t.setRenderTarget(I.map,z),t.clear();else{z===0&&(t.setRenderTarget(I.map),t.clear());const B=I.getViewport(z);o.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),N.viewport(o)}i=I.getFrustum(z),y(S,M,$,G,ie,this.type)}I.isPointLightShadow!==!0&&this.type===Ho&&f(I,M),I.needsUpdate=!1}d=this.type,g.needsUpdate=!1,t.setRenderTarget(C,T,L)};function f(E,S){const M=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new mi(r.x,r.y,{format:as,type:Li}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(S,null,M,u,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(S,null,M,p,x,null)}function _(E,S,M,C){let T=null;const L=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)T=L;else if(T=M.isPointLight===!0?l:a,t.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const N=T.uuid,D=S.uuid;let P=c[N];P===void 0&&(P={},c[N]=P);let U=P[D];U===void 0&&(U=T.clone(),P[D]=U,S.addEventListener("dispose",w)),T=U}if(T.visible=S.visible,T.wireframe=S.wireframe,C===Ho?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:m[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=t.properties.get(T);N.light=M}return T}function y(E,S,M,C,T,L){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Ho)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);const P=e.update(E),U=E.material;if(Array.isArray(U)){const G=P.groups;for(let I=0,X=G.length;I<X;I++){const V=G[I],K=U[V.materialIndex];if(K&&K.visible){const ie=_(E,K,C,L);E.onBeforeShadow(t,E,S,M,P,ie,V),t.renderBufferDirect(M,null,P,ie,E,V),E.onAfterShadow(t,E,S,M,P,ie,V)}}}else if(U.visible){const G=_(E,U,C,L);E.onBeforeShadow(t,E,S,M,P,G,null),t.renderBufferDirect(M,null,P,G,E,null),E.onAfterShadow(t,E,S,M,P,G,null)}}const D=E.children;for(let P=0,U=D.length;P<U;P++)y(D[P],S,M,C,T,L)}function w(E){E.target.removeEventListener("dispose",w);for(const M in c){const C=c[M],T=E.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function mC(t,e){function n(){let H=!1;const le=new Tt;let se=null;const ye=new Tt(0,0,0,0);return{setMask:function(me){se!==me&&!H&&(t.colorMask(me,me,me,me),se=me)},setLocked:function(me){H=me},setClear:function(me,ve,Ie,Xe,pe){pe===!0&&(me*=Xe,ve*=Xe,Ie*=Xe),le.set(me,ve,Ie,Xe),ye.equals(le)===!1&&(t.clearColor(me,ve,Ie,Xe),ye.copy(le))},reset:function(){H=!1,se=null,ye.set(-1,0,0,0)}}}function i(){let H=!1,le=!1,se=null,ye=null,me=null;return{setReversed:function(ve){if(le!==ve){const Ie=e.get("EXT_clip_control");ve?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),le=ve;const Xe=me;me=null,this.setClear(Xe)}},getReversed:function(){return le},setTest:function(ve){ve?Y(t.DEPTH_TEST):ue(t.DEPTH_TEST)},setMask:function(ve){se!==ve&&!H&&(t.depthMask(ve),se=ve)},setFunc:function(ve){if(le&&(ve=L1[ve]),ye!==ve){switch(ve){case cf:t.depthFunc(t.NEVER);break;case uf:t.depthFunc(t.ALWAYS);break;case df:t.depthFunc(t.LESS);break;case Sa:t.depthFunc(t.LEQUAL);break;case ff:t.depthFunc(t.EQUAL);break;case hf:t.depthFunc(t.GEQUAL);break;case pf:t.depthFunc(t.GREATER);break;case mf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ye=ve}},setLocked:function(ve){H=ve},setClear:function(ve){me!==ve&&(me=ve,le&&(ve=1-ve),t.clearDepth(ve))},reset:function(){H=!1,se=null,ye=null,me=null,le=!1}}}function r(){let H=!1,le=null,se=null,ye=null,me=null,ve=null,Ie=null,Xe=null,pe=null;return{setTest:function(Ue){H||(Ue?Y(t.STENCIL_TEST):ue(t.STENCIL_TEST))},setMask:function(Ue){le!==Ue&&!H&&(t.stencilMask(Ue),le=Ue)},setFunc:function(Ue,We,Te){(se!==Ue||ye!==We||me!==Te)&&(t.stencilFunc(Ue,We,Te),se=Ue,ye=We,me=Te)},setOp:function(Ue,We,Te){(ve!==Ue||Ie!==We||Xe!==Te)&&(t.stencilOp(Ue,We,Te),ve=Ue,Ie=We,Xe=Te)},setLocked:function(Ue){H=Ue},setClear:function(Ue){pe!==Ue&&(t.clearStencil(Ue),pe=Ue)},reset:function(){H=!1,le=null,se=null,ye=null,me=null,ve=null,Ie=null,Xe=null,pe=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let v={},m={},u={},p=new WeakMap,h=[],x=null,g=!1,d=null,f=null,_=null,y=null,w=null,E=null,S=null,M=new He(0,0,0),C=0,T=!1,L=null,N=null,D=null,P=null,U=null;const G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,X=0;const V=t.getParameter(t.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),I=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),I=X>=2);let K=null,ie={};const z=t.getParameter(t.SCISSOR_BOX),$=t.getParameter(t.VIEWPORT),B=new Tt().fromArray(z),b=new Tt().fromArray($);function O(H,le,se,ye){const me=new Uint8Array(4),ve=t.createTexture();t.bindTexture(H,ve),t.texParameteri(H,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(H,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ie=0;Ie<se;Ie++)H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY?t.texImage3D(le,0,t.RGBA,1,1,ye,0,t.RGBA,t.UNSIGNED_BYTE,me):t.texImage2D(le+Ie,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,me);return ve}const W={};W[t.TEXTURE_2D]=O(t.TEXTURE_2D,t.TEXTURE_2D,1),W[t.TEXTURE_CUBE_MAP]=O(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[t.TEXTURE_2D_ARRAY]=O(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),W[t.TEXTURE_3D]=O(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(t.DEPTH_TEST),o.setFunc(Sa),Ct(!1),lt(Jm),Y(t.CULL_FACE),at(Js);function Y(H){v[H]!==!0&&(t.enable(H),v[H]=!0)}function ue(H){v[H]!==!1&&(t.disable(H),v[H]=!1)}function Q(H,le){return u[H]!==le?(t.bindFramebuffer(H,le),u[H]=le,H===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=le),H===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=le),!0):!1}function de(H,le){let se=h,ye=!1;if(H){se=p.get(le),se===void 0&&(se=[],p.set(le,se));const me=H.textures;if(se.length!==me.length||se[0]!==t.COLOR_ATTACHMENT0){for(let ve=0,Ie=me.length;ve<Ie;ve++)se[ve]=t.COLOR_ATTACHMENT0+ve;se.length=me.length,ye=!0}}else se[0]!==t.BACK&&(se[0]=t.BACK,ye=!0);ye&&t.drawBuffers(se)}function _e(H){return x!==H?(t.useProgram(H),x=H,!0):!1}const Oe={[Ls]:t.FUNC_ADD,[QM]:t.FUNC_SUBTRACT,[e1]:t.FUNC_REVERSE_SUBTRACT};Oe[t1]=t.MIN,Oe[n1]=t.MAX;const Fe={[i1]:t.ZERO,[r1]:t.ONE,[s1]:t.SRC_COLOR,[k_]:t.SRC_ALPHA,[d1]:t.SRC_ALPHA_SATURATE,[c1]:t.DST_COLOR,[a1]:t.DST_ALPHA,[o1]:t.ONE_MINUS_SRC_COLOR,[F_]:t.ONE_MINUS_SRC_ALPHA,[u1]:t.ONE_MINUS_DST_COLOR,[l1]:t.ONE_MINUS_DST_ALPHA,[f1]:t.CONSTANT_COLOR,[h1]:t.ONE_MINUS_CONSTANT_COLOR,[p1]:t.CONSTANT_ALPHA,[m1]:t.ONE_MINUS_CONSTANT_ALPHA};function at(H,le,se,ye,me,ve,Ie,Xe,pe,Ue){if(H===Js){g===!0&&(ue(t.BLEND),g=!1);return}if(g===!1&&(Y(t.BLEND),g=!0),H!==JM){if(H!==d||Ue!==T){if((f!==Ls||w!==Ls)&&(t.blendEquation(t.FUNC_ADD),f=Ls,w=Ls),Ue)switch(H){case ta:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case lf:t.blendFunc(t.ONE,t.ONE);break;case Qm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case eg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:tt("WebGLState: Invalid blending: ",H);break}else switch(H){case ta:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case lf:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Qm:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eg:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",H);break}_=null,y=null,E=null,S=null,M.set(0,0,0),C=0,d=H,T=Ue}return}me=me||le,ve=ve||se,Ie=Ie||ye,(le!==f||me!==w)&&(t.blendEquationSeparate(Oe[le],Oe[me]),f=le,w=me),(se!==_||ye!==y||ve!==E||Ie!==S)&&(t.blendFuncSeparate(Fe[se],Fe[ye],Fe[ve],Fe[Ie]),_=se,y=ye,E=ve,S=Ie),(Xe.equals(M)===!1||pe!==C)&&(t.blendColor(Xe.r,Xe.g,Xe.b,pe),M.copy(Xe),C=pe),d=H,T=!1}function ht(H,le){H.side===Bi?ue(t.CULL_FACE):Y(t.CULL_FACE);let se=H.side===Dn;le&&(se=!se),Ct(se),H.blending===ta&&H.transparent===!1?at(Js):at(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);const ye=H.stencilWrite;a.setTest(ye),ye&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Rt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Y(t.SAMPLE_ALPHA_TO_COVERAGE):ue(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(H){L!==H&&(H?t.frontFace(t.CW):t.frontFace(t.CCW),L=H)}function lt(H){H!==qM?(Y(t.CULL_FACE),H!==N&&(H===Jm?t.cullFace(t.BACK):H===ZM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ue(t.CULL_FACE),N=H}function rn(H){H!==D&&(I&&t.lineWidth(H),D=H)}function Rt(H,le,se){H?(Y(t.POLYGON_OFFSET_FILL),(P!==le||U!==se)&&(P=le,U=se,o.getReversed()&&(le=-le,se=-se),t.polygonOffset(le,se))):ue(t.POLYGON_OFFSET_FILL)}function gn(H){H?Y(t.SCISSOR_TEST):ue(t.SCISSOR_TEST)}function vn(H){H===void 0&&(H=t.TEXTURE0+G-1),K!==H&&(t.activeTexture(H),K=H)}function Hn(H,le,se){se===void 0&&(K===null?se=t.TEXTURE0+G-1:se=K);let ye=ie[se];ye===void 0&&(ye={type:void 0,texture:void 0},ie[se]=ye),(ye.type!==H||ye.texture!==le)&&(K!==se&&(t.activeTexture(se),K=se),t.bindTexture(H,le||W[H]),ye.type=H,ye.texture=le)}function Z(){const H=ie[K];H!==void 0&&H.type!==void 0&&(t.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Vn(){try{t.compressedTexImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function yt(){try{t.compressedTexImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function St(){try{t.texSubImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function we(){try{t.texSubImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function Ot(){try{t.compressedTexSubImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function ke(){try{t.compressedTexSubImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function Be(){try{t.texStorage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function k(){try{t.texStorage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function A(){try{t.texImage2D(...arguments)}catch(H){tt("WebGLState:",H)}}function te(){try{t.texImage3D(...arguments)}catch(H){tt("WebGLState:",H)}}function fe(H){return m[H]!==void 0?m[H]:t.getParameter(H)}function ce(H,le){m[H]!==le&&(t.pixelStorei(H,le),m[H]=le)}function ge(H){B.equals(H)===!1&&(t.scissor(H.x,H.y,H.z,H.w),B.copy(H))}function Me(H){b.equals(H)===!1&&(t.viewport(H.x,H.y,H.z,H.w),b.copy(H))}function oe(H,le){let se=c.get(le);se===void 0&&(se=new WeakMap,c.set(le,se));let ye=se.get(H);ye===void 0&&(ye=t.getUniformBlockIndex(le,H.name),t.uniformBlockBinding(le,ye,ye),se.set(H,ye))}function ae(H,le,se){const me=c.get(le).get(H);l[me]!==se&&(t.bindBufferBase(t.UNIFORM_BUFFER,me,se),l[me]=se)}function xe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),v={},m={},K=null,ie={},u={},l={},p=new WeakMap,h=[],x=null,g=!1,d=null,f=null,_=null,y=null,w=null,E=null,S=null,M=new He(0,0,0),C=0,T=!1,L=null,N=null,D=null,P=null,U=null,B.set(0,0,t.canvas.width,t.canvas.height),b.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Y,disable:ue,bindFramebuffer:Q,drawBuffers:de,useProgram:_e,setBlending:at,setMaterial:ht,setFlipSided:Ct,setCullFace:lt,setLineWidth:rn,setPolygonOffset:Rt,setScissorTest:gn,activeTexture:vn,bindTexture:Hn,unbindTexture:Z,compressedTexImage2D:Vn,compressedTexImage3D:yt,texImage2D:A,texImage3D:te,pixelStorei:ce,getParameter:fe,updateUBOMapping:oe,uniformBlockBinding:ae,texStorage2D:Be,texStorage3D:k,texSubImage2D:St,texSubImage3D:we,compressedTexSubImage2D:Ot,compressedTexSubImage3D:ke,scissor:ge,viewport:Me,reset:xe}}function gC(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,v=new WeakMap,m=new Set;let u;const p=new WeakMap,h=new Set,x=new FinalizationRegistry(k=>h.delete(k));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(k,A){return g?new OffscreenCanvas(k,A):Cc("canvas")}function f(k,A,te){let fe=1;const ce=Be(k);if((ce.width>te||ce.height>te)&&(fe=te/Math.max(ce.width,ce.height)),fe<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const ge=Math.floor(fe*ce.width),Me=Math.floor(fe*ce.height);u===void 0&&(u=d(ge,Me));const oe=A?d(ge,Me):u;return oe.width=ge,oe.height=Me,oe.getContext("2d").drawImage(k,0,0,ge,Me),ze("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ge+"x"+Me+")."),oe}else return"data"in k&&ze("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),k;return k}function _(k){return k.generateMipmaps}function y(k){t.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?t.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(k,A,te,fe,ce,ge=!1){if(k!==null){if(t[k]!==void 0)return t[k];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Me;fe&&(Me=e.get("EXT_texture_norm16"),Me||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=A;if(A===t.RED&&(te===t.FLOAT&&(oe=t.R32F),te===t.HALF_FLOAT&&(oe=t.R16F),te===t.UNSIGNED_BYTE&&(oe=t.R8),te===t.UNSIGNED_SHORT&&Me&&(oe=Me.R16_EXT),te===t.SHORT&&Me&&(oe=Me.R16_SNORM_EXT)),A===t.RED_INTEGER&&(te===t.UNSIGNED_BYTE&&(oe=t.R8UI),te===t.UNSIGNED_SHORT&&(oe=t.R16UI),te===t.UNSIGNED_INT&&(oe=t.R32UI),te===t.BYTE&&(oe=t.R8I),te===t.SHORT&&(oe=t.R16I),te===t.INT&&(oe=t.R32I)),A===t.RG&&(te===t.FLOAT&&(oe=t.RG32F),te===t.HALF_FLOAT&&(oe=t.RG16F),te===t.UNSIGNED_BYTE&&(oe=t.RG8),te===t.UNSIGNED_SHORT&&Me&&(oe=Me.RG16_EXT),te===t.SHORT&&Me&&(oe=Me.RG16_SNORM_EXT)),A===t.RG_INTEGER&&(te===t.UNSIGNED_BYTE&&(oe=t.RG8UI),te===t.UNSIGNED_SHORT&&(oe=t.RG16UI),te===t.UNSIGNED_INT&&(oe=t.RG32UI),te===t.BYTE&&(oe=t.RG8I),te===t.SHORT&&(oe=t.RG16I),te===t.INT&&(oe=t.RG32I)),A===t.RGB_INTEGER&&(te===t.UNSIGNED_BYTE&&(oe=t.RGB8UI),te===t.UNSIGNED_SHORT&&(oe=t.RGB16UI),te===t.UNSIGNED_INT&&(oe=t.RGB32UI),te===t.BYTE&&(oe=t.RGB8I),te===t.SHORT&&(oe=t.RGB16I),te===t.INT&&(oe=t.RGB32I)),A===t.RGBA_INTEGER&&(te===t.UNSIGNED_BYTE&&(oe=t.RGBA8UI),te===t.UNSIGNED_SHORT&&(oe=t.RGBA16UI),te===t.UNSIGNED_INT&&(oe=t.RGBA32UI),te===t.BYTE&&(oe=t.RGBA8I),te===t.SHORT&&(oe=t.RGBA16I),te===t.INT&&(oe=t.RGBA32I)),A===t.RGB&&(te===t.UNSIGNED_SHORT&&Me&&(oe=Me.RGB16_EXT),te===t.SHORT&&Me&&(oe=Me.RGB16_SNORM_EXT),te===t.UNSIGNED_INT_5_9_9_9_REV&&(oe=t.RGB9_E5),te===t.UNSIGNED_INT_10F_11F_11F_REV&&(oe=t.R11F_G11F_B10F)),A===t.RGBA){const ae=ge?bc:Qe.getTransfer(ce);te===t.FLOAT&&(oe=t.RGBA32F),te===t.HALF_FLOAT&&(oe=t.RGBA16F),te===t.UNSIGNED_BYTE&&(oe=ae===ut?t.SRGB8_ALPHA8:t.RGBA8),te===t.UNSIGNED_SHORT&&Me&&(oe=Me.RGBA16_EXT),te===t.SHORT&&Me&&(oe=Me.RGBA16_SNORM_EXT),te===t.UNSIGNED_SHORT_4_4_4_4&&(oe=t.RGBA4),te===t.UNSIGNED_SHORT_5_5_5_1&&(oe=t.RGB5_A1)}return(oe===t.R16F||oe===t.R32F||oe===t.RG16F||oe===t.RG32F||oe===t.RGBA16F||oe===t.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function S(k,A){let te;return k?A===null||A===Pi||A===lo?te=t.DEPTH24_STENCIL8:A===di?te=t.DEPTH32F_STENCIL8:A===Ea&&(te=t.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Pi||A===lo?te=t.DEPTH_COMPONENT24:A===di?te=t.DEPTH_COMPONENT32F:A===Ea&&(te=t.DEPTH_COMPONENT16),te}function M(k,A){return _(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ht&&k.minFilter!==Cn?Math.log2(Math.max(A.width,A.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?A.mipmaps.length:1}function C(k){const A=new WeakRef(k);i.get(k).__ref=A,h.add(A),x.register(k,A,A)}function T(k){const A=i.get(k).__ref;A!==void 0&&(h.delete(A),x.unregister(A))}function L(k){D(k.target)}function N(k){P(k.target)}function D(k){k.removeEventListener("dispose",L),T(k),G(k),k.isVideoTexture&&v.delete(k),k.isHTMLTexture&&m.delete(k)}function P(k){k.removeEventListener("dispose",N),T(k),X(k)}function U(){for(const k of h){const A=k.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):D(A))}h.clear(),m.clear()}function G(k){const A=i.get(k);if(A.__webglInit===void 0)return;const te=k.source,fe=p.get(te);if(fe){const ce=fe[A.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&I(k),Object.keys(fe).length===0&&p.delete(te)}i.remove(k)}function I(k){const A=i.get(k);t.deleteTexture(A.__webglTexture);const te=k.source,fe=p.get(te);delete fe[A.__cacheKey],o.memory.textures--}function X(k){const A=i.get(k);A.__depthDisposeCallback&&A.__depthDisposeCallback();const te=k.depthTexture;if(te&&te.renderTarget===k&&D(te),k.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(A.__webglFramebuffer[ce]))for(let ge=0;ge<A.__webglFramebuffer[ce].length;ge++)t.deleteFramebuffer(A.__webglFramebuffer[ce][ge]);else t.deleteFramebuffer(A.__webglFramebuffer[ce]);A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer[ce])}else{if(Array.isArray(A.__webglFramebuffer))for(let ce=0;ce<A.__webglFramebuffer.length;ce++)t.deleteFramebuffer(A.__webglFramebuffer[ce]);else t.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&t.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ce=0;ce<A.__webglColorRenderbuffer.length;ce++)A.__webglColorRenderbuffer[ce]&&t.deleteRenderbuffer(A.__webglColorRenderbuffer[ce]);A.__webglDepthRenderbuffer&&t.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const fe=k.textures;for(let ce=0,ge=fe.length;ce<ge;ce++){const Me=i.get(fe[ce]);Me.__webglTexture&&(t.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(fe[ce])}i.remove(k)}let V=0;function K(){V=0}function ie(){return V}function z(k){V=k}function $(){const k=V;return k>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,k}function B(k){const A=[];return A.push(k.wrapS),A.push(k.wrapT),A.push(k.wrapR||0),A.push(k.magFilter),A.push(k.minFilter),A.push(k.anisotropy),A.push(k.internalFormat),A.push(k.format),A.push(k.type),A.push(k.generateMipmaps),A.push(k.mipmapsAutoUpdate),A.push(k.premultiplyAlpha),A.push(k.flipY),A.push(k.unpackAlignment),A.push(k.colorSpace),A.join()}function b(k,A){const te=i.get(k);if(k.isVideoTexture&&Ot(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&te.__version!==k.version){const fe=k.image;if(fe===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(te,k,A);return}}else k.isExternalTexture&&(te.__webglTexture=k.sourceTexture?k.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,te.__webglTexture,t.TEXTURE0+A)}function O(k,A){const te=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&te.__version!==k.version){ht(te,k,A);return}else k.isExternalTexture&&(te.__webglTexture=k.sourceTexture?k.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,te.__webglTexture,t.TEXTURE0+A)}function W(k,A){const te=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&te.__version!==k.version){ht(te,k,A);return}n.bindTexture(t.TEXTURE_3D,te.__webglTexture,t.TEXTURE0+A)}function Y(k,A){const te=i.get(k);if(k.version>0&&te.__version!==k.version){Ct(te,k,A);return}n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture,t.TEXTURE0+A)}const ue={[gf]:t.REPEAT,[Vi]:t.CLAMP_TO_EDGE,[vf]:t.MIRRORED_REPEAT},Q={[Ht]:t.NEAREST,[_1]:t.NEAREST_MIPMAP_NEAREST,[tl]:t.NEAREST_MIPMAP_LINEAR,[Cn]:t.LINEAR,[Nu]:t.LINEAR_MIPMAP_NEAREST,[vr]:t.LINEAR_MIPMAP_LINEAR},de={[M1]:t.NEVER,[ex]:t.ALWAYS,[E1]:t.LESS,[J_]:t.LEQUAL,[w1]:t.EQUAL,[Q_]:t.GEQUAL,[T1]:t.GREATER,[A1]:t.NOTEQUAL};function _e(k,A){if(A.type===di&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Cn||A.magFilter===Nu||A.magFilter===tl||A.magFilter===vr||A.minFilter===Cn||A.minFilter===Nu||A.minFilter===tl||A.minFilter===vr)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(k,t.TEXTURE_WRAP_S,ue[A.wrapS]),t.texParameteri(k,t.TEXTURE_WRAP_T,ue[A.wrapT]),(k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY)&&t.texParameteri(k,t.TEXTURE_WRAP_R,ue[A.wrapR]),t.texParameteri(k,t.TEXTURE_MAG_FILTER,Q[A.magFilter]),t.texParameteri(k,t.TEXTURE_MIN_FILTER,Q[A.minFilter]),A.compareFunction&&(t.texParameteri(k,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(k,t.TEXTURE_COMPARE_FUNC,de[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ht||A.minFilter!==tl&&A.minFilter!==vr||A.type===di&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");t.texParameterf(k,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Oe(k,A){let te=!1;k.__webglInit===void 0&&(k.__webglInit=!0,A.addEventListener("dispose",L),C(A));const fe=A.source;let ce=p.get(fe);ce===void 0&&(ce={},p.set(fe,ce));const ge=B(A);if(ge!==k.__cacheKey){ce[ge]===void 0&&(ce[ge]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,te=!0),ce[ge].usedTimes++;const Me=ce[k.__cacheKey];Me!==void 0&&(ce[k.__cacheKey].usedTimes--,Me.usedTimes===0&&I(A)),k.__cacheKey=ge,k.__webglTexture=ce[ge].texture}return te}function Fe(k,A,te){return Math.floor(Math.floor(k/te)/A)}function at(k,A,te,fe){const ge=k.updateRanges;if(ge.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,A.width,A.height,te,fe,A.data);else{ge.sort((H,le)=>H.start-le.start);let Me=0;for(let H=1;H<ge.length;H++){const le=ge[Me],se=ge[H],ye=le.start+le.count,me=Fe(se.start,A.width,4),ve=Fe(le.start,A.width,4);se.start<=ye+1&&me===ve&&Fe(se.start+se.count-1,A.width,4)===me?le.count=Math.max(le.count,se.start+se.count-le.start):(++Me,ge[Me]=se)}ge.length=Me+1;const oe=n.getParameter(t.UNPACK_ROW_LENGTH),ae=n.getParameter(t.UNPACK_SKIP_PIXELS),xe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,A.width);for(let H=0,le=ge.length;H<le;H++){const se=ge[H],ye=Math.floor(se.start/4),me=Math.ceil(se.count/4),ve=ye%A.width,Ie=Math.floor(ye/A.width),Xe=me,pe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ie),n.texSubImage2D(t.TEXTURE_2D,0,ve,Ie,Xe,pe,te,fe,A.data)}k.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,oe),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(t.UNPACK_SKIP_ROWS,xe)}}function ht(k,A,te){let fe=t.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(fe=t.TEXTURE_2D_ARRAY),A.isData3DTexture&&(fe=t.TEXTURE_3D);const ce=Oe(k,A),ge=A.source;n.bindTexture(fe,k.__webglTexture,t.TEXTURE0+te);const Me=i.get(ge);if(ge.version!==Me.__version||ce===!0){if(n.activeTexture(t.TEXTURE0+te),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const pe=Qe.getPrimaries(Qe.workingColorSpace),Ue=A.colorSpace===pr?null:Qe.getPrimaries(A.colorSpace),We=A.colorSpace===pr||pe===Ue?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment);let ae=f(A.image,!1,r.maxTextureSize);ae=ke(A,ae);const xe=s.convert(A.format,A.colorSpace),H=s.convert(A.type);let le=E(A.internalFormat,xe,H,A.normalized,A.colorSpace,A.isVideoTexture);_e(fe,A);let se;const ye=A.mipmaps,me=A.isVideoTexture!==!0,ve=Me.__version===void 0||ce===!0,Ie=ge.dataReady,Xe=M(A,ae);if(A.isDepthTexture)le=S(A.format===_r,A.type),ve&&(me?n.texStorage2D(t.TEXTURE_2D,1,le,ae.width,ae.height):n.texImage2D(t.TEXTURE_2D,0,le,ae.width,ae.height,0,xe,H,null));else if(A.isDataTexture)if(ye.length>0){me&&ve&&n.texStorage2D(t.TEXTURE_2D,Xe,le,ye[0].width,ye[0].height);for(let pe=0,Ue=ye.length;pe<Ue;pe++)se=ye[pe],me?Ie&&n.texSubImage2D(t.TEXTURE_2D,pe,0,0,se.width,se.height,xe,H,se.data):n.texImage2D(t.TEXTURE_2D,pe,le,se.width,se.height,0,xe,H,se.data);A.generateMipmaps=!1}else me?(ve&&n.texStorage2D(t.TEXTURE_2D,Xe,le,ae.width,ae.height),Ie&&at(A,ae,xe,H)):n.texImage2D(t.TEXTURE_2D,0,le,ae.width,ae.height,0,xe,H,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){me&&ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Xe,le,ye[0].width,ye[0].height,ae.depth);for(let pe=0,Ue=ye.length;pe<Ue;pe++)if(se=ye[pe],A.format!==Ai)if(xe!==null)if(me){if(Ie)if(A.layerUpdates.size>0){const We=Dg(se.width,se.height,A.format,A.type);for(const Te of A.layerUpdates){const ct=se.data.subarray(Te*We/se.data.BYTES_PER_ELEMENT,(Te+1)*We/se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,pe,0,0,Te,se.width,se.height,1,xe,ct)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,pe,0,0,0,se.width,se.height,ae.depth,xe,se.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,pe,le,se.width,se.height,ae.depth,0,se.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ie&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,pe,0,0,0,se.width,se.height,ae.depth,xe,H,se.data):n.texImage3D(t.TEXTURE_2D_ARRAY,pe,le,se.width,se.height,ae.depth,0,xe,H,se.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{me&&ve&&n.texStorage2D(t.TEXTURE_2D,Xe,le,ye[0].width,ye[0].height);for(let pe=0,Ue=ye.length;pe<Ue;pe++)se=ye[pe],A.format!==Ai?xe!==null?me?Ie&&n.compressedTexSubImage2D(t.TEXTURE_2D,pe,0,0,se.width,se.height,xe,se.data):n.compressedTexImage2D(t.TEXTURE_2D,pe,le,se.width,se.height,0,se.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ie&&n.texSubImage2D(t.TEXTURE_2D,pe,0,0,se.width,se.height,xe,H,se.data):n.texImage2D(t.TEXTURE_2D,pe,le,se.width,se.height,0,xe,H,se.data)}else if(A.isDataArrayTexture)if(me){if(ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Xe,le,ae.width,ae.height,ae.depth),Ie)if(A.layerUpdates.size>0){const pe=Dg(ae.width,ae.height,A.format,A.type);for(const Ue of A.layerUpdates){const We=ae.data.subarray(Ue*pe/ae.data.BYTES_PER_ELEMENT,(Ue+1)*pe/ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ue,ae.width,ae.height,1,xe,H,We)}A.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,xe,H,ae.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,le,ae.width,ae.height,ae.depth,0,xe,H,ae.data);else if(A.isData3DTexture)me?(ve&&n.texStorage3D(t.TEXTURE_3D,Xe,le,ae.width,ae.height,ae.depth),Ie&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,xe,H,ae.data)):n.texImage3D(t.TEXTURE_3D,0,le,ae.width,ae.height,ae.depth,0,xe,H,ae.data);else if(A.isFramebufferTexture){if(ve)if(me)n.texStorage2D(t.TEXTURE_2D,Xe,le,ae.width,ae.height);else{let pe=ae.width,Ue=ae.height;for(let We=0;We<Xe;We++)n.texImage2D(t.TEXTURE_2D,We,le,pe,Ue,0,xe,H,null),pe>>=1,Ue>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in t){const pe=t.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ae.parentNode!==pe){pe.appendChild(ae),m.add(A),pe.onpaint=Ue=>{const We=Ue.changedElements;for(const Te of m)We.includes(Te.image)&&(Te.needsUpdate=!0)},pe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ae);else{const We=t.RGBA,Te=t.RGBA,ct=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,We,Te,ct,ae)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ye.length>0){if(me&&ve){const pe=Be(ye[0]);n.texStorage2D(t.TEXTURE_2D,Xe,le,pe.width,pe.height)}for(let pe=0,Ue=ye.length;pe<Ue;pe++)se=ye[pe],me?Ie&&n.texSubImage2D(t.TEXTURE_2D,pe,0,0,xe,H,se):n.texImage2D(t.TEXTURE_2D,pe,le,xe,H,se);A.generateMipmaps=!1}else if(me){if(ve){const pe=Be(ae);n.texStorage2D(t.TEXTURE_2D,Xe,le,pe.width,pe.height)}Ie&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,xe,H,ae)}else n.texImage2D(t.TEXTURE_2D,0,le,xe,H,ae);_(A)&&A.mipmapsAutoUpdate===!0&&y(fe),Me.__version=ge.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function Ct(k,A,te){if(A.image.length!==6)return;const fe=Oe(k,A),ce=A.source;n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+te);const ge=i.get(ce);if(ce.version!==ge.__version||fe===!0){n.activeTexture(t.TEXTURE0+te);const Me=Qe.getPrimaries(Qe.workingColorSpace),oe=A.colorSpace===pr?null:Qe.getPrimaries(A.colorSpace),ae=A.colorSpace===pr||Me===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const xe=A.isCompressedTexture||A.image[0].isCompressedTexture,H=A.image[0]&&A.image[0].isDataTexture,le=[];for(let Te=0;Te<6;Te++)!xe&&!H?le[Te]=f(A.image[Te],!0,r.maxCubemapSize):le[Te]=H?A.image[Te].image:A.image[Te],le[Te]=ke(A,le[Te]);const se=le[0],ye=s.convert(A.format,A.colorSpace),me=s.convert(A.type);let ve=E(A.internalFormat,ye,me,A.normalized,A.colorSpace);const Ie=A.isVideoTexture!==!0,Xe=ge.__version===void 0||fe===!0,pe=ce.dataReady;let Ue=M(A,se);_e(t.TEXTURE_CUBE_MAP,A);let We;if(A.isDepthTexture){if(ve=S(A.format===_r,A.type),Xe)if(Ie)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ve,se.width,se.height);else for(let Te=0;Te<6;Te++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,se.width,se.height,0,ye,me,null)}else if(xe){Ie&&Xe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ue,ve,se.width,se.height);for(let Te=0;Te<6;Te++){We=le[Te].mipmaps;for(let ct=0;ct<We.length;ct++){const Xt=We[ct];A.format!==Ai?ye!==null?Ie?pe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,0,0,Xt.width,Xt.height,ye,Xt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,ve,Xt.width,Xt.height,0,Xt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,0,0,Xt.width,Xt.height,ye,me,Xt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct,ve,Xt.width,Xt.height,0,ye,me,Xt.data)}}}else{if(We=A.mipmaps,Ie&&Xe){We.length>0&&Ue++;const Te=Be(le[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ue,ve,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(H){Ie?pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,le[Te].width,le[Te].height,ye,me,le[Te].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,le[Te].width,le[Te].height,0,ye,me,le[Te].data);for(let ct=0;ct<We.length;ct++){const tr=We[ct].image[Te].image;Ie?pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,0,0,tr.width,tr.height,ye,me,tr.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,ve,tr.width,tr.height,0,ye,me,tr.data)}}else{Ie?pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ye,me,le[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,ye,me,le[Te]);for(let ct=0;ct<We.length;ct++){const Xt=We[ct];Ie?pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,0,0,ye,me,Xt.image[Te]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ct+1,ve,ye,me,Xt.image[Te])}}}_(A)&&A.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),ge.__version=ce.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version}function lt(k,A,te,fe,ce,ge){const Me=s.convert(te.format,te.colorSpace),oe=s.convert(te.type),ae=E(te.internalFormat,Me,oe,te.normalized,te.colorSpace),xe=i.get(A),H=i.get(te);if(H.__renderTarget=A,!xe.__hasExternalTextures){const le=Math.max(1,A.width>>ge),se=Math.max(1,A.height>>ge);ce===t.TEXTURE_3D||ce===t.TEXTURE_2D_ARRAY?n.texImage3D(ce,ge,ae,le,se,A.depth,0,Me,oe,null):n.texImage2D(ce,ge,ae,le,se,0,Me,oe,null)}n.bindFramebuffer(t.FRAMEBUFFER,k),we(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,ce,H.__webglTexture,0,St(A)):(ce===t.TEXTURE_2D||ce>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,fe,ce,H.__webglTexture,ge),n.bindFramebuffer(t.FRAMEBUFFER,null)}function rn(k,A,te){if(t.bindRenderbuffer(t.RENDERBUFFER,k),A.depthBuffer){const fe=A.depthTexture,ce=fe&&fe.isDepthTexture?fe.type:null,ge=S(A.stencilBuffer,ce),Me=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;we(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,St(A),ge,A.width,A.height):te?t.renderbufferStorageMultisample(t.RENDERBUFFER,St(A),ge,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,ge,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Me,t.RENDERBUFFER,k)}else{const fe=A.textures;for(let ce=0;ce<fe.length;ce++){const ge=fe[ce],Me=s.convert(ge.format,ge.colorSpace),oe=s.convert(ge.type),ae=E(ge.internalFormat,Me,oe,ge.normalized,ge.colorSpace);we(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,St(A),ae,A.width,A.height):te?t.renderbufferStorageMultisample(t.RENDERBUFFER,St(A),ae,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,ae,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Rt(k,A,te){const fe=A.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,k),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ce=i.get(A.depthTexture);ce.__renderTarget=A;const ge=fe?A.depthTexture.image[0]:A.depthTexture.image;(!ce.__webglTexture||ge.width!==A.width||ge.height!==A.height)&&(ge.width=A.width,ge.height=A.height,A.depthTexture.needsUpdate=!0),fe?Y(A.depthTexture,0):b(A.depthTexture,0);const Me=ce.__webglTexture,oe=St(A),ae=fe?t.TEXTURE_CUBE_MAP_POSITIVE_X+te:t.TEXTURE_2D,xe=A.depthTexture.format===_r?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(A.depthTexture.format===Pr)we(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,ae,Me,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,xe,ae,Me,0);else if(A.depthTexture.format===_r)we(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,ae,Me,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,xe,ae,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(k){const A=i.get(k),te=k.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==k.depthTexture){const fe=k.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),fe){const ce=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,fe.removeEventListener("dispose",ce)};fe.addEventListener("dispose",ce),A.__depthDisposeCallback=ce}A.__boundDepthTexture=fe}if(k.depthTexture&&!A.__autoAllocateDepthBuffer)if(te)for(let fe=0;fe<6;fe++)Rt(A.__webglFramebuffer[fe],k,fe);else k.texture.mipmaps.length>0?Rt(A.__webglFramebuffer[0],k,0):Rt(A.__webglFramebuffer,k,0);else if(te){A.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[fe]),A.__webglDepthbuffer[fe]===void 0)A.__webglDepthbuffer[fe]=t.createRenderbuffer(),rn(A.__webglDepthbuffer[fe],k,!1);else{const ce=k.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer[fe];t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,ge)}}else if(k.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=t.createRenderbuffer(),rn(A.__webglDepthbuffer,k,!1);else{const ce=k.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,ge)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function vn(k,A,te){const fe=i.get(k);A!==void 0&&lt(fe.__webglFramebuffer,k,k.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),te!==void 0&&gn(k)}function Hn(k){const A=k.texture,te=i.get(k),fe=i.get(A);k.addEventListener("dispose",N),C(k);const ce=k.textures,ge=k.isWebGLCubeRenderTarget===!0,Me=ce.length>1;if(Me||(fe.__webglTexture===void 0&&(fe.__webglTexture=t.createTexture()),fe.__version=A.version,o.memory.textures++),ge){te.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0){te.__webglFramebuffer[oe]=[];for(let ae=0;ae<A.mipmaps.length;ae++)te.__webglFramebuffer[oe][ae]=t.createFramebuffer()}else te.__webglFramebuffer[oe]=t.createFramebuffer()}else{if(A.mipmaps.length>0){te.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)te.__webglFramebuffer[oe]=t.createFramebuffer()}else te.__webglFramebuffer=t.createFramebuffer();if(Me)for(let oe=0,ae=ce.length;oe<ae;oe++){const xe=i.get(ce[oe]);xe.__webglTexture===void 0&&(xe.__webglTexture=t.createTexture(),o.memory.textures++)}if(k.samples>0&&we(k)===!1){te.__webglMultisampledFramebuffer=t.createFramebuffer(),te.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let oe=0;oe<ce.length;oe++){const ae=ce[oe];te.__webglColorRenderbuffer[oe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,te.__webglColorRenderbuffer[oe]);const xe=s.convert(ae.format,ae.colorSpace),H=s.convert(ae.type),le=E(ae.internalFormat,xe,H,ae.normalized,ae.colorSpace,k.isXRRenderTarget===!0),se=St(k);t.renderbufferStorageMultisample(t.RENDERBUFFER,se,le,k.width,k.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+oe,t.RENDERBUFFER,te.__webglColorRenderbuffer[oe])}t.bindRenderbuffer(t.RENDERBUFFER,null),k.depthBuffer&&(te.__webglDepthRenderbuffer=t.createRenderbuffer(),rn(te.__webglDepthRenderbuffer,k,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ge){n.bindTexture(t.TEXTURE_CUBE_MAP,fe.__webglTexture),_e(t.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)lt(te.__webglFramebuffer[oe][ae],k,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else lt(te.__webglFramebuffer[oe],k,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);_(A)?y(t.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}else if(Me){for(let oe=0,ae=ce.length;oe<ae;oe++){const xe=ce[oe],H=i.get(xe);let le=t.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(le=k.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(le,H.__webglTexture),_e(le,xe),lt(te.__webglFramebuffer,k,xe,t.COLOR_ATTACHMENT0+oe,le,0),_(xe)&&y(le)}n.unbindTexture()}else{let oe=t.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(oe=k.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,fe.__webglTexture),_e(oe,A),A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)lt(te.__webglFramebuffer[ae],k,A,t.COLOR_ATTACHMENT0,oe,ae);else lt(te.__webglFramebuffer,k,A,t.COLOR_ATTACHMENT0,oe,0);_(A)?y(oe):A.mipmaps.length>0&&t.texParameteri(oe,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}k.depthBuffer&&gn(k)}function Z(k){const A=k.textures;for(let te=0,fe=A.length;te<fe;te++){const ce=A[te];if(_(ce)&&ce.mipmapsAutoUpdate===!0){const ge=w(k),Me=i.get(ce).__webglTexture;n.bindTexture(ge,Me),y(ge),n.unbindTexture()}}}const Vn=[];function yt(k){if(k.samples>0){if(we(k)===!1){const A=k.textures,te=k.width,fe=k.height;let ce=t.COLOR_BUFFER_BIT;const ge=k.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=i.get(k),oe=A.length>1;if(oe)for(let xe=0;xe<A.length;xe++)n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let xe=0;xe<A.length;xe++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ce|=t.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ce|=t.STENCIL_BUFFER_BIT)),oe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Me.__webglColorRenderbuffer[xe]);const H=i.get(A[xe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,H,0)}t.blitFramebuffer(0,0,te,fe,0,0,te,fe,ce,t.NEAREST),l===!0&&(Vn.length=0,Vn.push(t.COLOR_ATTACHMENT0+xe),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Vn.push(ge),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Vn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),oe)for(let xe=0;xe<A.length;xe++){n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,Me.__webglColorRenderbuffer[xe]);const H=i.get(A[xe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,H,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){const A=k.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[A])}}}function St(k){return Math.min(r.maxSamples,k.samples)}function we(k){const A=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ot(k){const A=o.render.frame;v.get(k)!==A&&(v.set(k,A),k.update())}function ke(k,A){const te=k.colorSpace,fe=k.format,ce=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||te!==Ac&&te!==pr&&(Qe.getTransfer(te)===ut?(fe!==Ai||ce!==kn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",te)),A}function Be(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=K,this.getTextureUnits=ie,this.setTextureUnits=z,this.setTexture2D=b,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=Y,this.rebindTextures=vn,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=we,this.dispose=U}function vC(t,e){function n(i,r=pr){let s;const o=Qe.getTransfer(r);if(i===kn)return t.UNSIGNED_BYTE;if(i===rp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===sp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===j_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===q_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===$_)return t.BYTE;if(i===Y_)return t.SHORT;if(i===Ea)return t.UNSIGNED_SHORT;if(i===ip)return t.INT;if(i===Pi)return t.UNSIGNED_INT;if(i===di)return t.FLOAT;if(i===Li)return t.HALF_FLOAT;if(i===Z_)return t.ALPHA;if(i===K_)return t.RGB;if(i===Ai)return t.RGBA;if(i===Pr)return t.DEPTH_COMPONENT;if(i===_r)return t.DEPTH_STENCIL;if(i===op)return t.RED;if(i===ap)return t.RED_INTEGER;if(i===as)return t.RG;if(i===lp)return t.RG_INTEGER;if(i===cp)return t.RGBA_INTEGER;if(i===$l||i===Yl||i===jl||i===ql)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ql)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_f||i===xf||i===yf||i===Sf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_f)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mf||i===Ef||i===wf||i===Tf||i===Af||i===wc||i===bf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Mf||i===Ef)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wf)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tf)return s.COMPRESSED_R11_EAC;if(i===Af)return s.COMPRESSED_SIGNED_R11_EAC;if(i===wc)return s.COMPRESSED_RG11_EAC;if(i===bf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cf||i===Rf||i===Pf||i===Lf||i===Df||i===Nf||i===If||i===Uf||i===kf||i===Ff||i===Of||i===zf||i===Bf||i===Gf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Cf)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rf)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pf)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lf)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Df)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nf)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===If)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uf)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kf)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ff)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Of)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zf)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bf)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gf)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hf||i===Vf||i===Wf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Hf)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xf||i===$f||i===Tc||i===Yf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$f)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const _C=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xC=`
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

}`;class yC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new fx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Nr({vertexShader:_C,fragmentShader:xC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new mt(new Qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SC extends Fr{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,v=null,m=null,u=null,p=null,h=null;const x=typeof XRWebGLBinding<"u",g=new yC,d={},f=n.getContextAttributes();let _=null,y=null;const w=[],E=[],S=new Ne;let M=null,C=null;const T=new ui;T.viewport=new Tt;const L=new ui;L.viewport=new Tt;const N=[T,L],D=new LE;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let b=w[B];return b===void 0&&(b=new Bu,w[B]=b),b.getTargetRaySpace()},this.getControllerGrip=function(B){let b=w[B];return b===void 0&&(b=new Bu,w[B]=b),b.getGripSpace()},this.getHand=function(B){let b=w[B];return b===void 0&&(b=new Bu,w[B]=b),b.getHandSpace()};function G(B){const b=E.indexOf(B.inputSource);if(b===-1)return;const O=w[b];O!==void 0&&(O.update(B.inputSource,B.frame,c||o),O.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",X);for(let B=0;B<w.length;B++){const b=E[B];b!==null&&(E[B]=null,w[B].disconnect(b))}P=null,U=null,g.reset();for(const B in d)delete d[B];if(e.setRenderTarget(_),p=null,u=null,m=null,r=null,y=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(S.width,S.height,!1),C!==null){const B=C.camera;B.fov=C.fov,B.zoom=C.zoom,B.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(r,n)),m},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",I),r.addEventListener("inputsourceschange",X),f.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,W=null,Y=null;f.depth&&(Y=f.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,O=f.stencil?_r:Pr,W=f.stencil?lo:Pi);const ue={colorFormat:n.RGBA8,depthFormat:Y,scaleFactor:s};m=this.getBinding(),u=m.createProjectionLayer(ue),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new mi(u.textureWidth,u.textureHeight,{format:Ai,type:kn,depthTexture:new co(u.textureWidth,u.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const O={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,O),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new mi(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),$.setContext(r),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(B){for(let b=0;b<B.removed.length;b++){const O=B.removed[b],W=E.indexOf(O);W>=0&&(E[W]=null,w[W].disconnect(O))}for(let b=0;b<B.added.length;b++){const O=B.added[b];let W=E.indexOf(O);if(W===-1){for(let ue=0;ue<w.length;ue++)if(ue>=E.length){E.push(O),W=ue;break}else if(E[ue]===null){E[ue]=O,W=ue;break}if(W===-1)break}const Y=w[W];Y&&Y.connect(O)}}function V(B,b){b===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(b.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let b=B.near,O=B.far;g.texture!==null&&(g.depthNear>0&&(b=g.depthNear),g.depthFar>0&&(O=g.depthFar)),D.near=L.near=T.near=b,D.far=L.far=T.far=O,(P!==D.near||U!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,U=D.far),D.layers.mask=B.layers.mask|6,T.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;const W=B.parent,Y=D.cameras;V(D,W);for(let ue=0;ue<Y.length;ue++)V(Y[ue],W);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&B.isPerspectiveCamera&&(C={camera:B,fov:B.fov,zoom:B.zoom}),K(B,D,W)};function K(B,b,O){O===null?B.matrix.copy(b.matrixWorld):(B.matrix.copy(O.matrixWorld),B.matrix.invert(),B.matrix.multiply(b.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(b.projectionMatrix),B.projectionMatrixInverse.copy(b.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ta*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(B){return d[B]};let ie=null;function z(B,b){if(v=b.getViewerPose(c||o),h=b,v!==null){const O=v.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let W=!1;O.length!==D.cameras.length&&(D.cameras.length=0,W=!0);for(let de=0;de<O.length;de++){const _e=O[de];let Oe=null;if(p!==null)Oe=p.getViewport(_e);else{const at=m.getViewSubImage(u,_e);Oe=at.viewport,de===0&&(e.setRenderTargetTextures(y,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(y))}let Fe=N[de];Fe===void 0&&(Fe=new ui,Fe.layers.enable(de),Fe.viewport=new Tt,N[de]=Fe),Fe.matrix.fromArray(_e.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(_e.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),de===0&&(D.matrix.copy(Fe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),W===!0&&D.cameras.push(Fe)}const Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){m=i.getBinding();const de=m.getDepthInformation(O[0]);de&&de.isValid&&de.texture&&g.init(de,r.renderState)}if(Y&&Y.includes("camera-access")&&x){e.state.unbindTexture(),m=i.getBinding();for(let de=0;de<O.length;de++){const _e=O[de].camera;if(_e){let Oe=d[_e];Oe||(Oe=new fx,d[_e]=Oe);const Fe=m.getCameraImage(_e);Oe.sourceTexture=Fe}}}}for(let O=0;O<w.length;O++){const W=E[O],Y=w[O];W!==null&&Y!==void 0&&Y.update(W,b,c||o)}ie&&ie(B,b),b.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:b}),h=null}const $=new gx;$.setAnimationLoop(z),this.setAnimationLoop=function(B){ie=B},this.dispose=function(){}}}const MC=new Ye,Ax=new Ge;Ax.set(-1,0,0,0,1,0,0,0,1);function EC(t,e){function n(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,hx(t)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,f,_,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(g,d):d.isMeshLambertMaterial?(s(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(g,d),m(g,d)):d.isMeshPhongMaterial?(s(g,d),v(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(s(g,d),h(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),x(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,f,_):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,n(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Dn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,n(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Dn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,n(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,n(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const f=e.get(d),_=f.envMap,y=f.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(MC.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ax),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,f,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*f,g.scale.value=_*.5,d.map&&(g.map.value=d.map,n(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function v(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function m(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,f){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=f.texture,g.transmissionSamplerSize.value.set(f.width,f.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,g.specularIntensityMapTransform))}function h(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){const f=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(f.matrixWorld),g.nearDistance.value=f.shadow.camera.near,g.farDistance.value=f.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wC(t,e,n,i){let r={},s={};function o(f,_){const y=_.program;i.uniformBlockBinding(f,y,r[f.id])}function a(f,_){let y=r[f.id];y===void 0&&(h(f),y=l(f),r[f.id]=y,f.addEventListener("dispose",g));const w=_.program;i.updateUBOMapping(f,w);const E=e.render.frame;s[f.id]!==E&&(c(f),s[f.id]=E)}function l(f){const _=t.createBuffer(),y=f.__size,w=f.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,y,w),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(f){const _=r[f.id],y=f.uniforms,w=f.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let E=0,S=y.length;E<S;E++){const M=y[E];if(Array.isArray(M))for(let C=0,T=M.length;C<T;C++)v(M[C],E,C,w);else v(M,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function v(f,_,y,w){if(u(f,_,y,w)===!0){const E=f.__offset,S=f.value;if(Array.isArray(S)){let M=0;for(let C=0;C<S.length;C++){const T=S[C],L=x(T,!0);m(T,f.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(S,f.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,f.__data)}}function m(f,_,y){typeof f=="number"||typeof f=="boolean"?_[y]=f:f.isMatrix3?(_[y]=f.elements[0],_[y+1]=f.elements[1],_[y+2]=f.elements[2],_[y+3]=0,_[y+4]=f.elements[3],_[y+5]=f.elements[4],_[y+6]=f.elements[5],_[y+7]=0,_[y+8]=f.elements[6],_[y+9]=f.elements[7],_[y+10]=f.elements[8],_[y+11]=0):ArrayBuffer.isView(f)?_.set(f.subarray(0,_.length-y),y):f.toArray(_,y)}function u(f,_,y,w){const E=f.value,S=_+"_"+y;if(Array.isArray(E)){w[S]===void 0&&(w[S]=[]);const M=w[S];let C=!1;for(let T=0;T<E.length;T++)p(E[T],M,T)===!0&&(C=!0);return C}return p(E,w,S)}function p(f,_,y){if(_[y]===void 0)return typeof f=="number"||typeof f=="boolean"?_[y]=f:ArrayBuffer.isView(f)?_[y]=f.slice():_[y]=f.clone(),!0;{const w=_[y];if(typeof f=="number"||typeof f=="boolean"){if(w!==f)return _[y]=f,!0}else{if(ArrayBuffer.isView(f))return!0;if(w.equals(f)===!1)return w.copy(f),!0}}return!1}function h(f){const _=f.uniforms;let y=0;const w=16;for(let S=0,M=_.length;S<M;S++){const C=Array.isArray(_[S])?_[S]:[_[S]];for(let T=0,L=C.length;T<L;T++){const N=C[T],D=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(_[S])||Array.isArray(N.value);let U=y;for(let I=0,X=D.length;I<X;I++){const V=D[I],K=x(V,P),ie=y%w,z=ie%K.boundary,$=ie+z;y+=z,$!==0&&w-$<K.storage&&(y+=w-$),I===0&&(U=y),y+=K.storage}const G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((y-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}const E=y%w;return E>0&&(y+=w-E),f.__size=y,f.__cache={},this}function x(f,_){const y={boundary:0,storage:0};return typeof f=="number"||typeof f=="boolean"?(y.boundary=4,y.storage=4):f.isVector2?(y.boundary=8,y.storage=8):f.isVector3||f.isColor?(y.boundary=16,y.storage=12):f.isVector4?(y.boundary=16,y.storage=16):f.isMatrix3?(y.boundary=16,y.storage=48):f.isMatrix4?(y.boundary=16,y.storage=64):f.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(f)?(y.boundary=16,y.storage=f.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",f),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(f){const _=f.target;_.removeEventListener("dispose",g),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(const f in r)t.deleteBuffer(r[f]);r={},s={}}return{bind:o,update:a,dispose:d}}const TC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yi=null;function AC(){return yi===null&&(yi=new gp(TC,16,16,as,Li),yi.name="DFG_LUT",yi.minFilter=Cn,yi.magFilter=Cn,yi.wrapS=Vi,yi.wrapT=Vi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}class bC{constructor(e={}){const{canvas:n=R1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:p=kn}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const x=p,g=new Set([cp,lp,ap]),d=new Set([kn,Pi,Ea,lo,rp,sp]),f=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const S=[],M=[];let C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let L=!1,N=null,D=null,P=null,U=null;this._outputColorSpace=Xn;let G=0,I=0,X=null,V=-1,K=null;const ie=new Tt,z=new Tt;let $=null;const B=new He(0);let b=0,O=n.width,W=n.height,Y=1,ue=null,Q=null;const de=new Tt(0,0,O,W),_e=new Tt(0,0,O,W);let Oe=!1;const Fe=new Aa,at=new vp;let ht=!1,Ct=!1;const lt=new Ye,rn=new q,Rt=new Tt,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vn=!1;function Hn(){return X===null?Y:1}let Z=i;function Vn(R,j){return n.getContext(R,j)}let yt,St,we,Ot,ke,Be,k,A,te,fe,ce,ge,Me,oe,ae,xe,H,le,se,ye,me,ve,Ie;try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${tp}`),n.addEventListener("webglcontextlost",Ue,!1),n.addEventListener("webglcontextrestored",We,!1),n.addEventListener("webglcontextcreationerror",Te,!1),Z===null){const j="webgl2";if(Z=Vn(j,R),Z===null)throw Vn(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(R){throw n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),tt("WebGLRenderer: "+R.message),R}function Xe(){yt=new PA(Z),yt.init(),me=new vC(Z,yt),St=new xA(Z,yt,e,me),we=new mC(Z,yt),St.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),D=Z.createFramebuffer(),P=Z.createFramebuffer(),U=Z.createFramebuffer(),Ot=new NA(Z),ke=new tC,Be=new gC(Z,yt,we,ke,St,me,Ot),k=new RA(T),A=new UE(Z),ve=new vA(Z,A),te=new LA(Z,A,Ot,ve),fe=new UA(Z,te,A,ve,Ot),le=new IA(Z,St,Be),ae=new yA(ke),ce=new eC(T,k,yt,St,ve,ae),ge=new EC(T,ke),Me=new iC,oe=new cC(yt),H=new gA(T,k,we,fe,h,l),xe=new pC(T,fe,St),Ie=new wC(Z,Ot,St,we),se=new _A(Z,yt,Ot),ye=new DA(Z,yt,Ot),Ot.programs=ce.programs,T.capabilities=St,T.extensions=yt,T.properties=ke,T.renderLists=Me,T.shadowMap=xe,T.state=we,T.info=Ot}x!==kn&&(C=new FA(x,n.width,n.height,a,r,s));const pe=new SC(T,Z);this.xr=pe,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const R=yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(O,W,!1))},this.getSize=function(R){return R.set(O,W)},this.setSize=function(R,j,re=!0){if(pe.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,W=j,n.width=Math.floor(R*Y),n.height=Math.floor(j*Y),re===!0&&(n.style.width=R+"px",n.style.height=j+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(O*Y,W*Y).floor()},this.setDrawingBufferSize=function(R,j,re){O=R,W=j,Y=re,n.width=Math.floor(R*re),n.height=Math.floor(j*re),this.setViewport(0,0,R,j)},this.setEffects=function(R){if(x===kn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let j=0;j<R.length;j++)if(R[j].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ie)},this.getViewport=function(R){return R.copy(de)},this.setViewport=function(R,j,re,ee){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,j,re,ee),we.viewport(ie.copy(de).multiplyScalar(Hn()).round())},this.getScissor=function(R){return R.copy(_e)},this.setScissor=function(R,j,re,ee){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,j,re,ee),we.scissor(z.copy(_e).multiplyScalar(Hn()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(R){we.setScissorTest(Oe=R)},this.setOpaqueSort=function(R){ue=R},this.setTransparentSort=function(R){Q=R},this.getClearColor=function(R){return R.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,re=!0){let ee=0;if(R){let ne=!1;if(X!==null){const Ee=X.texture.format;ne=g.has(Ee)}if(ne){const Ee=X.texture.type,Re=d.has(Ee),Se=H.getClearColor(),be=H.getClearAlpha(),De=Se.r,Ve=Se.g,Ke=Se.b;Re?(f[0]=De,f[1]=Ve,f[2]=Ke,f[3]=be,Z.clearBufferuiv(Z.COLOR,0,f)):(_[0]=De,_[1]=Ve,_[2]=Ke,_[3]=be,Z.clearBufferiv(Z.COLOR,0,_))}else ee|=Z.COLOR_BUFFER_BIT}j&&(ee|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ee|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&Z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),N=R},this.dispose=function(){n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),H.dispose(),Me.dispose(),oe.dispose(),Be.dispose(),ke.dispose(),k.dispose(),fe.dispose(),te.dispose(),ve.dispose(),Ie.dispose(),ce.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Np),pe.removeEventListener("sessionend",Ip),zr.stop()};function Ue(R){R.preventDefault(),Rc("WebGLRenderer: Context Lost."),L=!0}function We(){Rc("WebGLRenderer: Context Restored."),L=!1;const R=Ot.autoReset,j=xe.enabled,re=xe.autoUpdate,ee=xe.needsUpdate,ne=xe.type;Xe(),Ot.autoReset=R,xe.enabled=j,xe.autoUpdate=re,xe.needsUpdate=ee,xe.type=ne}function Te(R){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ct(R){const j=R.target;j.removeEventListener("dispose",ct),Xt(j)}function Xt(R){tr(R),ke.remove(R)}function tr(R){const j=ke.get(R).programs;j!==void 0&&(j.forEach(function(re){ce.releaseProgram(re)}),R.isShaderMaterial&&ce.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,re,ee,ne,Ee){j===null&&(j=gn);const Re=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Se=yy(R,j,re,ee,ne);we.setMaterial(ee,Re);let be=re.index,De=1;if(ee.wireframe===!0){if(be=te.getWireframeAttribute(re),be===void 0)return;De=2}const Ve=re.drawRange,Ke=re.attributes.position;let Pe=Ve.start*De,Je=(Ve.start+Ve.count)*De;Ee!==null&&(Pe=Math.max(Pe,Ee.start*De),Je=Math.min(Je,(Ee.start+Ee.count)*De)),be!==null?(Pe=Math.max(Pe,0),Je=Math.min(Je,be.count)):Ke!=null&&(Pe=Math.max(Pe,0),Je=Math.min(Je,Ke.count));const Ut=Je-Pe;if(Ut<0||Ut===1/0)return;ve.setup(ne,ee,Se,re,be);let gt,pt=se;if(be!==null&&(gt=A.get(be),pt=ye,pt.setIndex(gt)),ne.isMesh)ee.wireframe===!0?(we.setLineWidth(ee.wireframeLinewidth*Hn()),pt.setMode(Z.LINES)):pt.setMode(Z.TRIANGLES);else if(ne.isLine){let sn=ee.linewidth;sn===void 0&&(sn=1),we.setLineWidth(sn*Hn()),ne.isLineSegments?pt.setMode(Z.LINES):ne.isLineLoop?pt.setMode(Z.LINE_LOOP):pt.setMode(Z.LINE_STRIP)}else ne.isPoints?pt.setMode(Z.POINTS):ne.isSprite&&pt.setMode(Z.TRIANGLES);if(ne.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))pt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const sn=ne._multiDrawStarts,Le=ne._multiDrawCounts,_n=ne._multiDrawCount,it=be?A.get(be).bytesPerElement:1,Br=ke.get(ee).currentProgram.getUniforms();for(let on=0;on<_n;on++)Br.setValue(Z,"_gl_DrawID",on),pt.render(sn[on]/it,Le[on])}else if(ne.isInstancedMesh)pt.renderInstances(Pe,Ut,ne.count);else if(re.isInstancedBufferGeometry){const sn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Le=Math.min(re.instanceCount,sn);pt.renderInstances(Pe,Ut,Le)}else pt.render(Pe,Ut)};function Dp(R,j,re,ee){N!==null&&R.isNodeMaterial&&N.setObject(ee,R),ht===!0&&ae.setState(R,re,!1),R.transparent===!0&&R.side===Bi&&R.forceSinglePass===!1?(R.side=Dn,R.needsUpdate=!0,_o(R,j,ee),R.side=os,R.needsUpdate=!0,_o(R,j,ee),R.side=Bi):_o(R,j,ee)}this.compile=function(R,j,re=null){re===null&&(re=R),N!==null&&N.renderStart(R,j,re),E=oe.get(re),E.init(j),M.push(E),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(j.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),R!==re&&R.traverseVisible(function(ne){ne.isLight&&ne.layers.test(j.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),Ct=this.localClippingEnabled,ht=ae.init(this.clippingPlanes,Ct),ht===!0&&ae.setGlobalState(this.clippingPlanes,j),N!==null&&xe.render(E.state.shadowsArray,re,j);const ee=new Set;return R.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Ee=ne.material;if(Ee)if(Array.isArray(Ee))for(let Re=0;Re<Ee.length;Re++){const Se=Ee[Re];Dp(Se,re,j,ne),ee.add(Se)}else Dp(Ee,re,j,ne),ee.add(Ee)}),E=M.pop(),N!==null&&N.renderEnd(),ee},this.compileAsync=function(R,j,re=null){const ee=this.compile(R,j,re);return new Promise(ne=>{function Ee(){if(ee.forEach(function(Re){const be=ke.get(Re).currentProgram;(be===void 0||be.isReady())&&ee.delete(Re)}),ee.size===0){ne(R);return}setTimeout(Ee,10)}yt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let iu=null;function _y(R){iu&&iu(R)}function Np(){zr.stop()}function Ip(){zr.start()}const zr=new gx;zr.setAnimationLoop(_y),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(R){iu=R,pe.setAnimationLoop(R),R===null?zr.stop():zr.start()},pe.addEventListener("sessionstart",Np),pe.addEventListener("sessionend",Ip),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(R,j);const re=pe.enabled===!0&&pe.isPresenting===!0,ee=C!==null&&(X===null||re)&&C.begin(T,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(j),j=pe.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,j,X),E=oe.get(R,M.length),E.init(j),E.state.textureUnits=Be.getTextureUnits(),M.push(E),lt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?at.setFromArrayCamera(j):Fe.setFromProjectionMatrix(lt,fi,j.reversedDepth),Ct=this.localClippingEnabled,ht=ae.init(this.clippingPlanes,Ct),w=Me.get(R,S.length),w.init(),S.push(w),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){const Re=T.xr.getDepthSensingMesh();Re!==null&&ru(Re,j,-1/0,T.sortObjects)}ru(R,j,0,T.sortObjects),w.finish(),N!==null&&N.updateLights(E.state.lightsArray),T.sortObjects===!0&&w.sort(ue,Q),vn=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,vn&&H.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),ht===!0&&ae.beginShadows();const ne=E.state.shadowsArray;if(xe.render(ne,R,j),ht===!0&&ae.endShadows(),(ee&&C.hasRenderPass())===!1){const Re=w.opaque,Se=w.transmissive;if(E.setupLights(),j.isArrayCamera){const be=j.cameras;if(Se.length>0)for(let De=0,Ve=be.length;De<Ve;De++){const Ke=be[De];kp(Re,Se,R,Ke)}vn&&H.render(R);for(let De=0,Ve=be.length;De<Ve;De++){const Ke=be[De];Up(w,R,Ke,Ke.viewport)}}else Se.length>0&&kp(Re,Se,R,j),vn&&H.render(R),Up(w,R,j)}X!==null&&I===0&&(Be.updateMultisampleRenderTarget(X),Be.updateRenderTargetMipmap(X)),ee&&C.end(T),R.isScene===!0&&R.onAfterRender(T,R,j),ve.resetDefaultState(),V=-1,K=null,M.pop(),M.length>0?(E=M[M.length-1],Be.setTextureUnits(E.state.textureUnits),ht===!0&&ae.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,S.pop(),S.length>0?w=S[S.length-1]:w=null,N!==null&&N.renderEnd()};function ru(R,j,re,ee){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){const Re=j.isArrayCamera?at:Fe;if(!R.frustumCulled||R.intersectsFrustum(Re)){ee&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(lt);const Se=fe.update(R),be=R.material;be.visible&&w.push(R,Se,be,re,Rt.z,null,j)}}else if(R.isMesh||R.isLine||R.isPoints){const Re=j.isArrayCamera?at:Fe;if(!R.frustumCulled||R.intersectsFrustum(Re)){const Se=fe.update(R),be=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Rt.copy(Se.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(lt)),Array.isArray(be)){const De=Se.groups;for(let Ve=0,Ke=De.length;Ve<Ke;Ve++){const Pe=De[Ve],Je=be[Pe.materialIndex];Je&&Je.visible&&w.push(R,Se,Je,re,Rt.z,Pe,j)}}else be.visible&&w.push(R,Se,be,re,Rt.z,null,j)}}}const Ee=R.children;for(let Re=0,Se=Ee.length;Re<Se;Re++)ru(Ee[Re],j,re,ee)}function Up(R,j,re,ee){const{opaque:ne,transmissive:Ee,transparent:Re}=R;E.setupLightsView(re),ht===!0&&ae.setGlobalState(T.clippingPlanes,re),ee&&we.viewport(ie.copy(ee)),ne.length>0&&ka(ne,j,re),Ee.length>0&&ka(Ee,j,re),Re.length>0&&ka(Re,j,re),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function kp(R,j,re,ee){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ee.id]===void 0){const Pe=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ee.id]=new mi(1,1,{generateMipmaps:!0,type:Pe?Li:kn,minFilter:vr,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const Ee=E.state.transmissionRenderTarget[ee.id],Re=ee.viewport||ie;Ee.setSize(Re.z*T.transmissionResolutionScale,Re.w*T.transmissionResolutionScale);const Se=T.getRenderTarget(),be=T.getActiveCubeFace(),De=T.getActiveMipmapLevel();T.setRenderTarget(Ee),T.getClearColor(B),b=T.getClearAlpha(),b<1&&T.setClearColor(16777215,.5),T.clear(),vn&&H.render(re);const Ve=T.toneMapping;T.toneMapping=$i;const Ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),E.setupLightsView(ee),ht===!0&&ae.setGlobalState(T.clippingPlanes,ee),ka(R,re,ee),Be.updateMultisampleRenderTarget(Ee),Be.updateRenderTargetMipmap(Ee),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Je=0,Ut=j.length;Je<Ut;Je++){const gt=j[Je],{object:pt,geometry:sn,material:Le,group:_n}=gt;if(Le.side===Bi&&pt.layers.test(ee.layers)){const it=Le.side;Le.side=Dn,Le.needsUpdate=!0,Fp(pt,re,ee,sn,Le,_n),Le.side=it,Le.needsUpdate=!0,Pe=!0}}Pe===!0&&(Be.updateMultisampleRenderTarget(Ee),Be.updateRenderTargetMipmap(Ee))}T.setRenderTarget(Se,be,De),T.setClearColor(B,b),Ke!==void 0&&(ee.viewport=Ke),T.toneMapping=Ve}function ka(R,j,re){const ee=j.isScene===!0?j.overrideMaterial:null;for(let ne=0,Ee=R.length;ne<Ee;ne++){const Re=R[ne],{object:Se,geometry:be,group:De}=Re;let Ve=Re.material;Ve.allowOverride===!0&&ee!==null&&(Ve=ee),Se.layers.test(re.layers)&&Fp(Se,j,re,be,Ve,De)}}function Fp(R,j,re,ee,ne,Ee){N!==null&&ne.isNodeMaterial&&N.setObject(R,ne),R.onBeforeRender(T,j,re,ee,ne,Ee),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ne.onBeforeRender(T,j,re,ee,R,Ee),ne.transparent===!0&&ne.side===Bi&&ne.forceSinglePass===!1?(ne.side=Dn,ne.needsUpdate=!0,T.renderBufferDirect(re,j,ee,ne,R,Ee),ne.side=os,ne.needsUpdate=!0,T.renderBufferDirect(re,j,ee,ne,R,Ee),ne.side=Bi):T.renderBufferDirect(re,j,ee,ne,R,Ee),R.onAfterRender(T,j,re,ee,ne,Ee)}function Op(R){let j=0;for(const re of R)re.texture!==null&&j++;return j}function _o(R,j,re){j.isScene!==!0&&(j=gn);const ee=ke.get(R),ne=E.state.lights,Ee=E.state.shadowsArray,Re=ne.state.version,Se=ce.getParameters(R,ne.state,Ee,j,re,E.state.lightProbeGridArray),be=ce.getProgramCacheKey(Se);let De=ee.programs;ee.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?j.environment:null,ee.fog=j.fog;const Ve=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ee.envMap=k.get(R.envMap||ee.environment,Ve),ee.envMapRotation=ee.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,De===void 0&&(R.addEventListener("dispose",ct),De=new Map,ee.programs=De,ee.programVariants=new Map);let Ke=De.get(be);if(Ke!==void 0){if(ee.currentProgram===Ke&&ee.lightsStateVersion===Re)return Bp(R,Se),Ke}else Se.uniforms=ce.getUniforms(R),N!==null&&R.isNodeMaterial&&N.build(R,re,Se),R.onBeforeCompile(Se,T),Ke=ce.acquireProgram(Se,be),De.set(be,Ke),ee.uniforms=Se.uniforms;const Pe=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),Bp(R,Se),ee.needsLights=My(R),ee.lightsStateVersion=Re,ee.needsLights&&(Pe.ambientLightColor.value=ne.state.ambient,Pe.lightProbe.value=ne.state.probe,Pe.sunLights.value=ne.state.sun,Pe.sunLightShadows.value=ne.state.sunShadow,Pe.directionalLights.value=ne.state.directional,Pe.directionalLightShadows.value=ne.state.directionalShadow,Pe.spotLights.value=ne.state.spot,Pe.spotLightShadows.value=ne.state.spotShadow,Pe.rectAreaLights.value=ne.state.rectArea,Pe.ltc_1.value=ne.state.rectAreaLTC1,Pe.ltc_2.value=ne.state.rectAreaLTC2,Pe.pointLights.value=ne.state.point,Pe.pointLightShadows.value=ne.state.pointShadow,Pe.hemisphereLights.value=ne.state.hemi,Pe.sunShadowMatrix.value=ne.state.sunShadowMatrix,Pe.sunShadowCascade.value=ne.state.sunShadowCascade,Pe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Pe.spotLightMatrix.value=ne.state.spotLightMatrix,Pe.spotLightMap.value=ne.state.spotLightMap,Pe.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=Op(E.state.lightProbeGridArray),ee.currentProgram=Ke,ee.uniformsList=null,Ke}function xy(R,j,re,ee,ne){const Ee=ke.get(R),Re=Ee.currentProgram.id+","+ee+","+ne;let Se=Ee.programVariants.get(Re);return Se===void 0?(Se=_o(R,j,re),Ee.programVariants.set(Re,Se)):(Ee.currentProgram=Se,Ee.uniformsList=null,Ee.outputColorSpace=ee,Ee.toneMapping=ne),Se}function zp(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Kl.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function Bp(R,j){const re=ke.get(R);re.outputColorSpace=j.outputColorSpace,re.batching=j.batching,re.batchingColor=j.batchingColor,re.instancing=j.instancing,re.instancingColor=j.instancingColor,re.instancingMorph=j.instancingMorph,re.skinning=j.skinning,re.morphTargets=j.morphTargets,re.morphNormals=j.morphNormals,re.morphColors=j.morphColors,re.morphTargetsCount=j.morphTargetsCount,re.numClippingPlanes=j.numClippingPlanes,re.numIntersection=j.numClipIntersection,re.vertexAlphas=j.vertexAlphas,re.vertexTangents=j.vertexTangents,re.toneMapping=j.toneMapping}function yy(R,j,re,ee,ne){j.isScene!==!0&&(j=gn),Be.resetTextureUnits();const Ee=j.fog,Re=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?j.environment:null,Se=X===null?T.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Qe.workingColorSpace,be=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,De=k.get(ee.envMap||Re,be),Ve=ee.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Ke=!!re.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Pe=!!re.morphAttributes.position,Je=!!re.morphAttributes.normal,Ut=!!re.morphAttributes.color;let gt=$i;ee.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(gt=T.toneMapping);const pt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,sn=pt!==void 0?pt.length:0,Le=ke.get(ee),_n=E.state.lights;if(ht===!0&&(Ct===!0||R!==K)){const Et=R===K&&ee.id===V;ae.setState(ee,R,Et)}let it=!1,Br=!1;ee.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==_n.state.version||ne.isBatchedMesh&&Le.batching===!1||!ne.isBatchedMesh&&Le.batching===!0||ne.isBatchedMesh&&Le.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Le.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Le.instancing===!1||!ne.isInstancedMesh&&Le.instancing===!0||ne.isSkinnedMesh&&Le.skinning===!1||!ne.isSkinnedMesh&&Le.skinning===!0||ne.isInstancedMesh&&Le.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Le.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Le.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Le.instancingMorph===!1&&ne.morphTexture!==null||Le.envMap!==De||ee.fog===!0&&Le.fog!==Ee||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ae.numPlanes||Le.numIntersection!==ae.numIntersection)||Le.vertexAlphas!==Ve||Le.vertexTangents!==Ke||Le.morphTargets!==Pe||Le.morphNormals!==Je||Le.morphColors!==Ut||Le.morphTargetsCount!==sn||Le.numLightProbeGrids!==Op(E.state.lightProbeGridArray)?it=!0:(Le.outputColorSpace!==Se||Le.toneMapping!==gt)&&(Br=!0):(it=!0,Le.__version=ee.version);let on=Le.currentProgram;(it===!0||Br===!0)&&(on=Br===!0?xy(ee,j,ne,Se,gt):_o(ee,j,ne),N&&ee.isNodeMaterial&&N.onUpdateProgram(ee,on,Le));let Fa=!1,nr=!1,Gr=!1;const et=on.getUniforms(),Jt=Le.uniforms;if(we.useProgram(on.program)&&(Fa=!0,nr=!0,Gr=!0),ee.id!==V&&(V=ee.id,nr=!0),Fa||K!==R){we.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),et.setValue(Z,"projectionMatrix",R.projectionMatrix),et.setValue(Z,"viewMatrix",R.matrixWorldInverse);const $t=et.map.cameraPosition;$t!==void 0&&$t.setValue(Z,rn.setFromMatrixPosition(R.matrixWorld)),St.logarithmicDepthBuffer&&et.setValue(Z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&et.setValue(Z,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,nr=!0,Gr=!0)}if(Le.needsLights&&(_n.state.sunShadowMap.length>0&&et.setValue(Z,"sunShadowMap",_n.state.sunShadowMap,Be),_n.state.directionalShadowMap.length>0&&et.setValue(Z,"directionalShadowMap",_n.state.directionalShadowMap,Be),_n.state.spotShadowMap.length>0&&et.setValue(Z,"spotShadowMap",_n.state.spotShadowMap,Be),_n.state.pointShadowMap.length>0&&et.setValue(Z,"pointShadowMap",_n.state.pointShadowMap,Be)),ne.isSkinnedMesh){et.setOptional(Z,ne,"bindMatrix"),et.setOptional(Z,ne,"bindMatrixInverse");const Et=ne.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),et.setValue(Z,"boneTexture",Et.boneTexture,Be))}ne.isBatchedMesh&&(et.setOptional(Z,ne,"batchingTexture"),et.setValue(Z,"batchingTexture",ne._matricesTexture,Be),et.setOptional(Z,ne,"batchingIdTexture"),et.setValue(Z,"batchingIdTexture",ne._indirectTexture,Be),et.setOptional(Z,ne,"batchingColorTexture"),ne._colorsTexture!==null&&et.setValue(Z,"batchingColorTexture",ne._colorsTexture,Be));const ni=re.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&le.update(ne,re,on),(nr||Le.receiveShadow!==ne.receiveShadow)&&(Le.receiveShadow=ne.receiveShadow,et.setValue(Z,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&j.environment!==null&&(Jt.envMapIntensity.value=j.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=AC()),nr){if(et.setValue(Z,"toneMappingExposure",T.toneMappingExposure),Le.needsLights&&Sy(Jt,Gr),Ee&&ee.fog===!0&&ge.refreshFogUniforms(Jt,Ee),ge.refreshMaterialUniforms(Jt,ee,Y,W,E.state.transmissionRenderTarget[R.id]),Le.needsLights&&Le.numLightProbeGrids>0){const Et=y;let $t=0;for(const Di of E.state.lightProbeGridArray)Di.texture!==null&&(Et.textures[$t]=Di.texture,Et.min[$t]=Di.boundingBox.min,Et.max[$t]=Di.boundingBox.max,Et.resolution[$t]=Di.resolution,$t++);for(const Di in Et)Et[Di].length=$t;Jt.probesSH.value=Et.textures,Jt.probesMin.value=Et.min,Jt.probesMax.value=Et.max,Jt.probesResolution.value=Et.resolution}Kl.upload(Z,zp(Le),Jt,Be)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Kl.upload(Z,zp(Le),Jt,Be),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&et.setValue(Z,"center",ne.center),et.setValue(Z,"modelViewMatrix",ne.modelViewMatrix),et.setValue(Z,"normalMatrix",ne.normalMatrix),et.setValue(Z,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){const Et=ee.uniformsGroups;for(let $t=0,Di=Et.length;$t<Di;$t++){const Hp=Et[$t];Ie.update(Hp,on),Ie.bind(Hp,on)}}return on}function Sy(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.sunLights.needsUpdate=j,R.sunLightShadows.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function My(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,j,re){const ee=ke.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ke.get(R.texture).__webglTexture=j,ke.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:re,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const re=ke.get(R);re.__webglFramebuffer=j,re.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,re=0){X=R,G=j,I=re;let ee=null,ne=!1,Ee=!1;if(R){const Se=ke.get(R);if(Se.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(Z.FRAMEBUFFER,Se.__webglFramebuffer),ie.copy(R.viewport),z.copy(R.scissor),$=R.scissorTest,we.viewport(ie),we.scissor(z),we.setScissorTest($),V=-1;return}else if(Se.__webglFramebuffer===void 0)Be.setupRenderTarget(R);else if(Se.__hasExternalTextures)Be.rebindTextures(R,ke.get(R.texture).__webglTexture,ke.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ve=R.depthTexture;if(Se.__boundDepthTexture!==Ve){if(Ve!==null&&ke.has(Ve)&&(R.width!==Ve.image.width||R.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(R)}}const be=R.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Ee=!0);const De=ke.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(De[j])?ee=De[j][re]:ee=De[j],ne=!0):R.samples>0&&Be.useMultisampledRTT(R)===!1?ee=ke.get(R).__webglMultisampledFramebuffer:Array.isArray(De)?ee=De[re]:ee=De,ie.copy(R.viewport),z.copy(R.scissor),$=R.scissorTest}else ie.copy(de).multiplyScalar(Y).floor(),z.copy(_e).multiplyScalar(Y).floor(),$=Oe;if(re!==0&&(ee=D),we.bindFramebuffer(Z.FRAMEBUFFER,ee)&&we.drawBuffers(R,ee),we.viewport(ie),we.scissor(z),we.setScissorTest($),ne){const Se=ke.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se.__webglTexture,re)}else if(Ee){const Se=j;for(let be=0;be<R.textures.length;be++){const De=ke.get(R.textures[be]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+be,De.__webglTexture,re,Se)}}else if(R!==null&&re!==0){const Se=ke.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Se.__webglTexture,re)}V=-1};function Gp(R){const j=ke.get(R);return(j.__readFormat!==R.format||j.__readType!==R.type)&&(j.__readFormat=R.format,j.__readType=R.type,j.__formatReadable=St.textureFormatReadable(R.format),j.__typeReadable=St.textureTypeReadable(R.type)),j}this.readRenderTargetPixels=function(R,j,re,ee,ne,Ee,Re,Se=0){if(!(R&&R.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(be=be[Re],Array.isArray(be)&&(be=be[0])),be){we.bindFramebuffer(Z.FRAMEBUFFER,be);try{const De=R.textures[Se],Ve=De.format,Ke=De.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Se);const Pe=Gp(De);if(Pe.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-ee&&re>=0&&re<=R.height-ne&&Z.readPixels(j,re,ee,ne,me.convert(Ve),me.convert(Ke),Ee)}finally{const De=X!==null?ke.get(X).__webglFramebuffer:null;we.bindFramebuffer(Z.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(R,j,re,ee,ne,Ee,Re,Se=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(be=be[Re],Array.isArray(be)&&(be=be[0])),be)if(j>=0&&j<=R.width-ee&&re>=0&&re<=R.height-ne){we.bindFramebuffer(Z.FRAMEBUFFER,be);const De=R.textures[Se],Ve=De.format,Ke=De.type;R.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Se);const Pe=Gp(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Je),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ee.byteLength,Z.STREAM_READ),Z.readPixels(j,re,ee,ne,me.convert(Ve),me.convert(Ke),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const Ut=X!==null?ke.get(X).__webglFramebuffer:null;we.bindFramebuffer(Z.FRAMEBUFFER,Ut);const gt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await P1(Z,gt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Je),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ee),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Je),Z.deleteSync(gt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,re=0){const ee=Math.pow(2,-re),ne=Math.floor(R.image.width*ee),Ee=Math.floor(R.image.height*ee),Re=j!==null?j.x:0,Se=j!==null?j.y:0;Be.setTexture2D(R,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,re,0,0,Re,Se,ne,Ee),we.unbindTexture()},this.copyTextureToTexture=function(R,j,re=null,ee=null,ne=0,Ee=0){let Re,Se,be,De,Ve,Ke,Pe,Je,Ut;const gt=R.isCompressedTexture?R.mipmaps[Ee]:R.image;if(re!==null)Re=re.max.x-re.min.x,Se=re.max.y-re.min.y,be=re.isBox3?re.max.z-re.min.z:1,De=re.min.x,Ve=re.min.y,Ke=re.isBox3?re.min.z:0;else{const et=Math.pow(2,-ne);Re=Math.floor(gt.width*et),Se=Math.floor(gt.height*et),R.isDataArrayTexture?be=gt.depth:R.isData3DTexture?be=Math.floor(gt.depth*et):be=1,De=0,Ve=0,Ke=0}ee!==null?(Pe=ee.x,Je=ee.y,Ut=ee.z):(Pe=0,Je=0,Ut=0);const pt=me.convert(j.format),sn=me.convert(j.type);let Le;j.isData3DTexture?(Be.setTexture3D(j,0),Le=Z.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Be.setTexture2DArray(j,0),Le=Z.TEXTURE_2D_ARRAY):(Be.setTexture2D(j,0),Le=Z.TEXTURE_2D),we.activeTexture(Z.TEXTURE0),we.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,j.flipY),we.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),we.pixelStorei(Z.UNPACK_ALIGNMENT,j.unpackAlignment);const _n=we.getParameter(Z.UNPACK_ROW_LENGTH),it=we.getParameter(Z.UNPACK_IMAGE_HEIGHT),Br=we.getParameter(Z.UNPACK_SKIP_PIXELS),on=we.getParameter(Z.UNPACK_SKIP_ROWS),Fa=we.getParameter(Z.UNPACK_SKIP_IMAGES);we.pixelStorei(Z.UNPACK_ROW_LENGTH,gt.width),we.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,gt.height),we.pixelStorei(Z.UNPACK_SKIP_PIXELS,De),we.pixelStorei(Z.UNPACK_SKIP_ROWS,Ve),we.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ke);const nr=R.isDataArrayTexture||R.isData3DTexture,Gr=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const et=ke.get(R),Jt=ke.get(j),ni=ke.get(et.__renderTarget),Et=ke.get(Jt.__renderTarget);we.bindFramebuffer(Z.READ_FRAMEBUFFER,ni.__webglFramebuffer),we.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let $t=0;$t<be;$t++)nr&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ke.get(R).__webglTexture,ne,Ke+$t),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ke.get(j).__webglTexture,Ee,Ut+$t)),Z.blitFramebuffer(De,Ve,De+Re,Ve+Se,Pe,Je,Pe+Re,Je+Se,Z.DEPTH_BUFFER_BIT,Z.NEAREST);we.bindFramebuffer(Z.READ_FRAMEBUFFER,null),we.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ne!==0||R.isRenderTargetTexture||ke.has(R)){const et=ke.get(R),Jt=ke.get(j);we.bindFramebuffer(Z.READ_FRAMEBUFFER,P),we.bindFramebuffer(Z.DRAW_FRAMEBUFFER,U);for(let ni=0;ni<be;ni++)nr?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,et.__webglTexture,ne,Ke+ni):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,et.__webglTexture,ne),Gr?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Jt.__webglTexture,Ee,Ut+ni):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Jt.__webglTexture,Ee),ne!==0?Z.blitFramebuffer(De,Ve,De+Re,Ve+Se,Pe,Je,Pe+Re,Je+Se,Z.COLOR_BUFFER_BIT,Z.NEAREST):Gr?Z.copyTexSubImage3D(Le,Ee,Pe,Je,Ut+ni,De,Ve,Re,Se):Z.copyTexSubImage2D(Le,Ee,Pe,Je,De,Ve,Re,Se);we.bindFramebuffer(Z.READ_FRAMEBUFFER,null),we.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Gr?R.isDataTexture||R.isData3DTexture?Z.texSubImage3D(Le,Ee,Pe,Je,Ut,Re,Se,be,pt,sn,gt.data):j.isCompressedArrayTexture?Z.compressedTexSubImage3D(Le,Ee,Pe,Je,Ut,Re,Se,be,pt,gt.data):Z.texSubImage3D(Le,Ee,Pe,Je,Ut,Re,Se,be,pt,sn,gt):R.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ee,Pe,Je,Re,Se,pt,sn,gt.data):R.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ee,Pe,Je,gt.width,gt.height,pt,gt.data):Z.texSubImage2D(Z.TEXTURE_2D,Ee,Pe,Je,Re,Se,pt,sn,gt);we.pixelStorei(Z.UNPACK_ROW_LENGTH,_n),we.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,it),we.pixelStorei(Z.UNPACK_SKIP_PIXELS,Br),we.pixelStorei(Z.UNPACK_SKIP_ROWS,on),we.pixelStorei(Z.UNPACK_SKIP_IMAGES,Fa),Ee===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&Z.generateMipmap(Le),we.unbindTexture()},this.initRenderTarget=function(R){ke.get(R).__webglFramebuffer===void 0&&Be.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Be.setTextureCube(R,0):R.isData3DTexture?Be.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Be.setTexture2DArray(R,0):Be.setTexture2D(R,0),we.unbindTexture()},this.resetState=function(){G=0,I=0,X=null,we.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),n.unpackColorSpace=Qe._getUnpackColorSpace()}}const bx="Hundred",Cx="clareira-lang",eh=typeof window<"u"&&typeof localStorage<"u";let wp=eh&&localStorage.getItem(Cx)||(eh&&navigator.language.toLowerCase().startsWith("pt")?"pt":"en");const Rx=()=>wp;function CC(t){wp=t,eh&&(localStorage.setItem(Cx,t),document.documentElement.lang=t==="pt"?"pt-BR":"en")}const F=(t,e)=>wp==="en"?e:t,Dc={grass:8172367,dirt:10516554,sand:14995594,water:4165586,rock:9146263,wood:14723164,path:12166014,soil:7227948},RC=14272416,PC=10111538,LC=10473704,Px=8015658,DC=3112250,NC=15894062,IC=8225161,UC=()=>({branch:0,stone:0,wood:0,fish:0,cooked:0,veg:0,egg:0}),$n={branch:10,stone:20,wood:60,fish:5,cooked:5,veg:10,egg:6},kC={cooked:55,fish:22,veg:30,egg:28},FC=()=>({rod:!1,axe:!1,pickaxe:!1,hoe:!1,shovel:!1,bucket:!1}),OC={get rod(){return F("uma vara de pesca","a fishing rod")},get axe(){return F("um machado","an axe")},get pickaxe(){return F("uma picareta","a pickaxe")},get hoe(){return F("uma enxada","a hoe")},get shovel(){return F("uma pá","a shovel")},get bucket(){return F("um balde","a bucket")}},Pt={fire:{branch:3,stone:2},rod:{branch:2},axe:{branch:2,stone:2},pickaxe:{branch:2,stone:3,wood:4},hoe:{branch:2,stone:1,wood:2},shovel:{branch:2,stone:1,wood:3},bucket:{wood:3},torch:{branch:1,wood:1},path:{stone:1},bridge:{wood:2},fence:{wood:1},gate:{wood:2},raise:{stone:2}},Lx={bed:10,table:6,chair:3,chest:5},zC={get bed(){return F("cama","bed")},get table(){return F("mesa","table")},get chair(){return F("cadeira","chair")},get chest(){return F("baú","chest")}},Dx=8,BC=2,hn=2,sd=4,GC=4,th=.1,Kr=(t,e)=>t+e*hn+(e?th:0),HC=25,VC=2,WC=3,XC=2,$C=3,YC=2.5,jC=.5,qC=3,ZC=1.5,e0=.6,t0=1.2,KC=.5,n0=[0,1,5,10,20],JC=2.5,QC=1.6,Kt=600,Wo=.625,eR=2*Kt,tR=Kt,nR=100/(1.5*Kt),iR=100/Kt,i0=100/Kt,rR=Kt,sR=.35,Nx=.5*Kt,r0=3,oR=4,Si=5,aR=4,od=.4*Kt,lR=12,cR=10,uR=2*Kt,dR=2*Kt,fR=1.2*Kt,hR=["agricultor","lenhador","pedreiro","pastor","pescador"],bl={get lenhador(){return F("Lenhador","Woodcutter")},get agricultor(){return F("Agricultor","Farmer")},get pastor(){return F("Pastor","Herder")},get pedreiro(){return F("Pedreiro","Mason")},get pescador(){return F("Pescador","Fisher")}},pR=1.5,Cl=["Ana","Bruno","Carla","Davi","Elisa","Felipe","Gabi","Heitor","Iara","João","Lia","Marcos","Nina","Otto","Paula","Rui","Sofia","Téo","Vera","Yuri"];function mR(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function ad(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Rl(t,e,n){let i=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(n,1442695041);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967295}function s0(t){return t*t*(3-2*t)}function gR(t,e,n){const i=Math.floor(t),r=Math.floor(e),s=s0(t-i),o=s0(e-r),a=Rl(i,r,n),l=Rl(i+1,r,n),c=Rl(i,r+1,n),v=Rl(i+1,r+1,n),m=a+(l-a)*s,u=c+(v-c)*s;return m+(u-m)*o}function ld(t,e,n,i=4){let r=.5,s=1,o=0,a=0;for(let l=0;l<i;l++)o+=r*gR(t*s,e*s,n+l*101),a+=r,r*=.5,s*=2;return o/a}const ba=100,Ri=1,Ds=.9,vR=.64,_R=.45,xR=3;function yR(t){const e=Math.floor((t-_R)*10);return Math.min(xR,Math.max(0,e))}const Jl=1.2,SR=.050625,MR=.12,o0=.03,ER=.02;function ot(t,e){return e*ba+t}function wR(t){const e=ba,n=mR(t),i=ad(n^2654435769),r=e*e,s=new Float32Array(r),o=new Float32Array(r);for(let p=0;p<e;p++)for(let h=0;h<e;h++){const x=ot(h,p);s[x]=ld(h/26,p/26,n,4),o[x]=ld(h/20,p/20,n+7,3)}const a=AR(s,i,e);RR(a,i,e);const l=new Uint8Array(a);for(let p=0;p<e;p++)for(let h=0;h<e;h++)if(a[ot(h,p)])for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++){const d=h+g,f=p+x;d<0||f<0||d>=e||f>=e||i()<.5&&(l[ot(d,f)]=1)}bR(l,e);const c=new Array(r);for(let p=0;p<e;p++)for(let h=0;h<e;h++){const x=ot(h,p);if(l[x]){c[x]={h:Ds,ground:"water",deco:"none"};continue}let g="grass";s[x]>vR?g="rock":o[x]<.36&&(g="dirt"),c[x]={h:Ri+yR(s[x]),ground:g,deco:"none"}}const v=new Uint8Array(r);for(let p=0;p<e;p++)for(let h=0;h<e;h++){const x=ot(h,p);l[x]||(PR(c,h,p,e,"water")||CR(l,h,p,e,2)>=9&&ld(h/5,p/5,n+11,2)>.5)&&(v[x]=1)}for(let p=0;p<r;p++){if(!v[p])continue;const h=c[p];h.ground="sand",h.h=Math.min(h.h,Ri)}for(let p=0;p<e;p++)for(let h=0;h<e;h++){const x=ot(h,p),g=c[x];g.ground!=="grass"||g.deco!=="none"||LR(c,h,p,e)||o[x]>.52&&i()<SR&&(g.deco="tree",g.tree=TR(i))}const m=ad(n^3087419);for(let p=0;p<r;p++)l[p]&&m()<MR&&(c[p].fish=m()*Math.PI*2);const u=ad(n^1779033703);for(let p=0;p<r;p++){const h=c[p];if(h.deco!=="none"||h.ground!=="grass"&&h.ground!=="dirt"&&h.ground!=="sand")continue;const x=u();x<o0?h.item={kind:"branch",yaw:u()*Math.PI*2}:x<o0+ER&&(h.item={kind:"stone",yaw:u()*Math.PI*2})}return{seed:t,size:e,columns:c}}function TR(t){const e=2.55+t()*.55,n=.85+t()*.3,i=.5+t()*.15,r=3+Math.floor(t()*3),s=[];for(let o=0;o<r;o++)s.push({at:.35+t()*.5,yaw:t()*Math.PI*2,tilt:.6+t()*.5,len:.5+t()*.4,leaf:.28+t()*.1});return{scale:e,tint:n,crown:i,branches:s}}function AR(t,e,n){const i=n-1,r=new Uint8Array(n*n),s=22+e()*(n-44),o=Math.max(8,Math.min(n-9,s+(e()-.5)*16)),a=e()*Math.PI*2,l=.08+e()*.05;let c=-1;for(let v=i;v>=0;v--){const m=(i-v)/i,u=Math.round(s+(o-s)*m+Math.sin(v*l+a)*1.2);if(c>=0)for(let p=Math.min(c,u);p<=Math.max(c,u);p++)r[ot(p,v+1)]=1;r[ot(u,v)]=1,c=u}return r}function bR(t,e){const n=[];for(let i=0;i<e;i++)for(let r=0;r<e;r++){const s=ot(r,i);if(!t[s])continue;r>0&&t[ot(r-1,i)]||r<e-1&&t[ot(r+1,i)]||i>0&&t[ot(r,i-1)]||i<e-1&&t[ot(r,i+1)]||n.push(s)}for(const i of n)t[i]=0}function CR(t,e,n,i,r){let s=0;for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++){const l=e+a,c=n+o;l<0||c<0||l>=i||c>=i||t[ot(l,c)]&&s++}return s}function RR(t,e,n){const r=[];for(let m=14;m<n-14;m++)for(let u=14;u<n-14;u++)t[ot(u,m)]&&r.push(ot(u,m));if(r.length===0)return;const s=r[Math.floor(e()*r.length)],o=s%n,a=Math.floor(s/n),l=2.5+e()*1.5,c=e()*Math.PI*2,v=Math.ceil(l*1.5)+1;for(let m=-v;m<=v;m++)for(let u=-v;u<=v;u++){const p=o+u,h=a+m;if(p<0||h<0||p>=n||h>=n)continue;const x=Math.hypot(u,m),g=Math.atan2(m,u),d=l*(1+.25*Math.sin(3*g+c));x<=d&&(t[ot(p,h)]=1)}}function PR(t,e,n,i,r){for(let s=-1;s<=1;s++)for(let o=-1;o<=1;o++){const a=e+o,l=n+s;if(!(a<0||l<0||a>=i||l>=i)&&t[ot(a,l)].ground===r)return!0}return!1}function LR(t,e,n,i){for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++){if(s===0&&r===0)continue;const o=e+s,a=n+r;if(!(o<0||a<0||o>=i||a>=i)&&t[ot(o,a)].deco!=="none")return!0}return!1}function DR(t,e,n){const i=ba,r=i/2,s={sim:.05*Kt},o=()=>s.sim/Kt%1;return{scene:t,world:e,cols:e.columns,n:i,N:i*i,half:r,cellX:a=>a%i-r+.5,cellZ:a=>Math.floor(a/i)-r+.5,time:s,tod:o,isNight:()=>o()>=Wo,dayFactor(){const a=o();return a<.04?a/.04:a<Wo-.05?1:a<Wo+.01?1-(a-(Wo-.05))/.06:0},event:n}}const Ix=["idle","walk","gather","chop","mine","fish","build","cook","eat","sit","sleep"],cr=.7,NR=.7,a0=[3108784,11551535,4168266,9064368,13214247,2792090,13658778,5921370];function IR(t,e){const n=new ei(1,1,1),i=new Dr(.035,.035,2.2,5);i.translate(0,1.1,0);const r=new Dr(1,1,1,5);r.translate(0,.5,0);const s=new ls(.1,.3,6),o=new go(1,8,6),a=new Sp(.45,.6,24);a.rotateX(-Math.PI/2);const l={box:n,skin:new st({color:15843965}),pants:new st({color:3882826}),hair:new st({color:4861466}),wood:t,stone:e,fish:new st({color:15894062}),cooked:new st({color:10115626}),veg:new st({color:15238698}),egg:new st({color:16051932}),bucket:new st({color:6258585}),hat:new st({color:5914146}),flame:new es({color:16752688}),ring:new es({color:16769126,transparent:!0,opacity:.9,depthWrite:!1}),ringGeo:a,rodGeo:i,stickGeo:r,flameGeo:s,fishGeo:o,shirts:new Map,dispose(){for(const c of[n,i,r,s,o,a])c.dispose();for(const c of[l.skin,l.pants,l.hair,l.fish,l.cooked,l.veg,l.egg,l.bucket,l.hat,l.flame,l.ring,...l.shirts.values()])c.dispose()}};return l}function UR(t,e,n=!1){let i=t.shirts.get(e);i||(i=new st({color:e}),t.shirts.set(e,i));const r=new fn;r.rotation.order="YXZ";const s=new fn;s.position.y=cr,r.add(s);const o=.12,a=(d,f,_,y)=>{const w=new mt(t.box,d);return w.position.set(f,_,0),w.scale.set(...y),w.castShadow=!0,w.receiveShadow=!0,w},l=[];for(const d of[-.15,.15]){const f=new fn;f.position.set(d,cr,0),f.add(a(t.pants,0,-.35+o/2,[.26,.7+o,.26])),r.add(f),l.push(f)}s.add(a(i,0,1.05-cr,[.5,.7,.3])),s.add(a(t.skin,0,1.59-cr,[.38,.38,.38])),s.add(a(t.hair,0,1.8-cr,[.4,.08,.4])),n&&(s.add(a(t.hat,0,1.84-cr,[.7,.05,.7])),s.add(a(t.hat,0,1.93-cr,[.4,.16,.4])));const c=[];for(const d of[-.35,.35]){const f=new fn;f.position.set(d,1.35-cr,0),f.add(a(i,0,-.325+o/2,[.2,.65+o,.2])),s.add(f),c.push(f)}const v=(d,f=0)=>(d.position.set(0,-.68,0),d.rotation.x=f,d.visible=!1,d.traverse(_=>_.castShadow=!0),c[0].add(d),d),m=(d,f,_,y=0)=>{const w=new mt(d,f);return w.scale.set(..._),w.position.y=y,w},u=(d,f)=>{const _=new fn;return _.add(m(t.stickGeo,t.wood,[.03,.7,.03])),_.add(m(t.box,d,f,.68)),_},p=new fn;p.add(m(t.stickGeo,t.wood,[.035,.5,.035])),p.add(m(t.flameGeo,t.flame,[1,1,1],.62));const h={branch:v(m(t.stickGeo,t.wood,[.05,.5,.05],-.25),Math.PI/2),stone:v(m(t.box,t.stone,[.14,.1,.12])),axe:v(u(t.stone,[.14,.12,.05]),1.2),pickaxe:v(u(t.stone,[.42,.06,.06]),1.2),rod:v(new mt(t.rodGeo,t.wood),1.2),fish:v(m(t.fishGeo,t.fish,[.16,.06,.07])),cooked:v(m(t.fishGeo,t.cooked,[.16,.06,.07])),plank:v(m(t.box,t.wood,[.12,.06,.45])),torch:v(p,1),hoe:v(u(t.stone,[.05,.05,.22]),1.2),shovel:v(u(t.stone,[.2,.25,.03]),1.2),bucket:v(m(t.box,t.bucket,[.22,.2,.22],-.1)),veg:v(m(t.fishGeo,t.veg,[.08,.13,.08])),egg:v(m(t.fishGeo,t.egg,[.06,.08,.06]))},x=new mt(t.ringGeo,t.ring);x.position.y=.03,x.visible=!1,x.renderOrder=2,r.add(x);const g=Object.fromEntries(Ix.map(d=>[d,0]));return g.idle=1,{group:r,torso:s,legs:l,arms:c,hand:h,ring:x,w:g,phase:0}}function nh(t,e){for(const n in t.hand)t.hand[n].visible=n===e}function kR(t,e,n,i,r,s){const o=Math.min(1,n*8);for(const h of Ix)t.w[h]+=((h===e?1:0)-t.w[h])*o;const a=t.w;t.phase+=n*r*4;const l=Math.sin(t.phase)*NR*a.walk,c=Math.PI/2*a.sit+.9*a.cook;t.legs[0].rotation.x=l-c,t.legs[1].rotation.x=-l-c,t.torso.rotation.x=1.4*a.gather+.3*a.chop+.5*a.mine+.6*a.build+.35*a.cook;const v=-1.1+.9*Math.sin(i*9),m=-2+1.3*Math.max(0,Math.sin(i*6)),u=-1.2+.6*Math.sin(i*14),p=-2.5+.15*Math.sin(i*10);return t.arms[0].rotation.x=-l-1.65*a.gather+v*a.chop+m*a.mine-1.3*a.fish+u*a.build-1.1*a.cook+p*a.eat-.2*a.sit,t.arms[1].rotation.x=l-1.4*a.gather+1.65*a.gather+m*a.mine-.4*a.cook-.2*a.sit,t.group.rotation.x=-Math.PI/2*a.sleep,-.4*a.sit-.3*a.cook+a.sleep*(.16+s)}const l0={type:"change"},Tp={type:"start"},Ux={type:"end"},Pl=new mp,c0=new Ei,FR=Math.cos(70*qf.DEG2RAD),zt=new q,Tn=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cd=1e-6;class OR extends NE{constructor(e,n=null){super(e,n),this.state=rt.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:Xs.ROTATE,TWO:Xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new vi,this._lastTargetPosition=new q,this._quat=new vi().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Lg,this._sphericalDelta=new Lg,this._scale=1,this._panOffset=new q,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new q,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=BR.bind(this),this._onPointerDown=zR.bind(this),this._onPointerUp=GR.bind(this),this._onContextMenu=jR.bind(this),this._onMouseWheel=WR.bind(this),this._onKeyDown=XR.bind(this),this._onTouchStart=$R.bind(this),this._onTouchMove=YR.bind(this),this._onMouseDown=HR.bind(this),this._onMouseMove=VR.bind(this),this._interceptControlDown=qR.bind(this),this._interceptControlUp=ZR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(l0),this.update(),this.state=rt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;zt.copy(n).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Tn:i>Math.PI&&(i-=Tn),r<-Math.PI?r+=Tn:r>Math.PI&&(r-=Tn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),n.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=zt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Pl.origin.copy(this.object.position),Pl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pl.direction))<FR?this.object.lookAt(this.target):(c0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pl.intersectPlane(c0,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>cd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cd||this._lastTargetPosition.distanceToSquared(this.target)>cd?(this.dispatchEvent(l0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){zt.setFromMatrixColumn(n,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,n){this.screenSpacePanning===!0?zt.setFromMatrixColumn(n,1):(zt.setFromMatrixColumn(n,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;zt.copy(r).sub(this.target);let s=zt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+n.x)*.5,a=(e.pageY+n.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Ne,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function zR(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function BR(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function GR(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ux),this.state=rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function HR(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=rt.DOLLY;break;case Xi.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=rt.ROTATE}break;case Xi.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Tp)}function VR(t){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function WR(t){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(t.preventDefault(),this.dispatchEvent(Tp),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Ux))}function XR(t){this.enabled!==!1&&this._handleKeyDown(t)}function $R(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Xs.ROTATE:if(this.enableRotate===!1){this.state=rt.NONE;break}this._handleTouchStartRotate(t),this.state=rt.TOUCH_ROTATE;break;case Xs.PAN:if(this.enablePan===!1){this.state=rt.NONE;break}this._handleTouchStartPan(t),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case Xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=rt.TOUCH_DOLLY_PAN;break;case Xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Tp)}function YR(t){switch(this._trackPointer(t),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=rt.NONE}}function jR(t){this.enabled!==!1&&t.preventDefault()}function qR(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ZR(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KR(t){const{ctx:e,camera:n,canvas:i,screen:r,sim:s,opts:o}=t,{n:a,half:l,cols:c}=e,v=s.st,m=new OR(n,i);m.enableRotate=!1,m.screenSpacePanning=!0,m.zoomToCursor=!0,m.minZoom=.4,m.maxZoom=4;const u=n.position.clone().sub(m.target);let p="select",h=!1,x=null,g=!1;m.addEventListener("start",()=>g=!1);const d=new DE,f=new Ne,_=(Q,de)=>{const _e=i.getBoundingClientRect();f.set((Q-_e.left)/_e.width*2-1,-((de-_e.top)/_e.height)*2+1),d.setFromCamera(f,n)},y=(Q,de)=>{_(Q,de);const _e=d.intersectObjects([t.terrain,t.floor],!1)[0];return _e?_e.object===t.terrain&&_e.instanceId!==void 0?_e.instanceId:ot(Math.min(a-1,Math.max(0,Math.floor(_e.point.x+l))),Math.min(a-1,Math.max(0,Math.floor(_e.point.z+l)))):-1},w=(Q,de)=>{_(Q,de);const _e=d.intersectObjects([...t.treeMeshes,t.terrain],!1)[0];if(!_e||_e.instanceId===void 0)return-1;const Oe=_e.object===t.terrain?_e.instanceId:t.treeOwner(_e.object,_e.instanceId);return Oe>=0&&v.solidTree(Oe)?Oe:-1},E=new q,S=(Q,de)=>{const _e=i.getBoundingClientRect();let Oe=null,Fe=30;for(const at of v.humans){E.copy(at.m.group.position),E.y+=.9,E.project(n);const ht=Math.hypot((E.x+1)/2*_e.width+_e.left-Q,(1-E.y)/2*_e.height+_e.top-de);ht<Fe&&(Fe=ht,Oe=at.id)}return Oe},M=Q=>{switch(p){case"human":return v.canSpawn(Q);case"chop":return v.solidTree(Q);case"mine":return v.isRock(Q);case"path":return v.pathOk(Q)&&c[Q].ground!=="path"||v.bridgeOk(Q);case"torch":return v.torchOk(Q);case"farm":return v.tillOk(Q);case"pen":return!!s.pens.fits(Q);case"level":return v.levelOk(Q)&&(C<0||c[Q].h!==C);case"storey":{const de=s.storeys.houseAt(Q);return!!de&&!s.storeys.why(de)}case"erase":return v.pathMarks.has(Q)||v.torchMarks.has(Q)||v.mineMarks.has(Q)||v.chopMarks.has(Q)||v.farmMarks.has(Q)||v.levelMarks.has(Q)||!!v.penCells[Q];default:return!1}};let C=-1;const T=Q=>t.setHover(h||p==="select"?-1:Q,Q>=0&&M(Q),p==="pen"?5:1);function L(Q,de){if(!(Q<0)){if(p==="path")M(Q)&&!v.pathMarks.has(Q)&&v.pathMarks.add(Q);else if(p==="farm")M(Q)&&v.farmMarks.add(Q);else if(p==="level")C>=0&&v.levelOk(Q)&&s.terra.mark(Q,C);else if(p==="storey"){const _e=s.storeys.houseAt(Q);_e?s.storeys.order(_e):e.event(F("Clique numa casa pronta para subir um andar.","Click a finished house to add a floor."),"bad")}else if(p==="pen")s.pens.place(Q)||e.event(F("O cercado (5×5) precisa de chão livre e quase plano.","The pen (5×5) needs clear, nearly flat ground."),"bad");else if(p==="erase"){for(const _e of[v.pathMarks,v.torchMarks,v.mineMarks,v.chopMarks,v.farmMarks])_e.delete(Q);v.levelMarks.delete(Q),s.pens.remove(Q)}else if(p==="chop"||p==="mine"||p==="torch"){const _e=p==="chop"?v.chopMarks:p==="mine"?v.mineMarks:v.torchMarks;_e.has(Q)&&de?_e.delete(Q):M(Q)&&_e.add(Q)}v.marksVersion++}}function N(Q,de){let _e=Q%a,Oe=Q/a|0;const Fe=de%a,at=de/a|0,ht=Math.abs(Fe-_e),Ct=-Math.abs(at-Oe),lt=_e<Fe?1:-1,rn=Oe<at?1:-1;let Rt=ht+Ct;for(let gn=0;gn<400&&(L(ot(_e,Oe),!1),!(_e===Fe&&Oe===at));gn++){const vn=2*Rt;vn>=Ct&&(Rt+=Ct,_e+=lt),vn<=ht&&(Rt+=ht,Oe+=rn)}}const D=()=>p==="path"||p==="erase"||p==="farm"||p==="level";let P=0,U=0,G=!1,I=-1;const X=Q=>{P=Q.clientX,U=Q.clientY,!(h||Q.button!==0||!D())&&(G=!0,I=y(Q.clientX,Q.clientY),C=p==="level"&&I>=0?c[I].h:-1,L(I,!1))},V=Q=>{if(h)return;const de=y(Q.clientX,Q.clientY);T(de),G&&de>=0&&de!==I&&(I>=0?N(I,de):L(de,!1),I=de)},K=()=>t.setHover(-1,!1),ie=Q=>{const de=G;if(G=!1,C=-1,!(h||Q.button!==0||de||Math.hypot(Q.clientX-P,Q.clientY-U)>5))if(p==="select")x=S(Q.clientX,Q.clientY),x===null&&(g=!1),o.onSelect(x);else if(p==="human"){const _e=y(Q.clientX,Q.clientY);if(_e<0||!v.canSpawn(_e))return;if(v.aliveCount()>=v.popCap()){e.event(F(`Limite de ${v.popCap()} humanos. Termine uma casa para caber mais 2.`,`Limit of ${v.popCap()} humans. Finish a house to fit 2 more.`),"bad");return}s.spawn(_e),o.onToolDone()}else L(p==="chop"?w(Q.clientX,Q.clientY):y(Q.clientX,Q.clientY),!0)};i.addEventListener("pointerdown",X),i.addEventListener("pointermove",V),i.addEventListener("pointerleave",K),i.addEventListener("pointerup",ie);const z=new Set,$=()=>document.activeElement instanceof HTMLInputElement,B=Q=>{$()||z.add(Q.key.toLowerCase())},b=Q=>z.delete(Q.key.toLowerCase()),O=()=>z.clear();window.addEventListener("keydown",B),window.addEventListener("keyup",b),window.addEventListener("blur",O);const W=new q,Y=new q;function ue(Q,de){m.target.x+=Q,m.target.z+=de,n.position.x+=Q,n.position.z+=de}return{controls:m,get selected(){return x},get following(){return g},setTool(Q){p=Q,G=!1,m.mouseButtons={LEFT:D()?null:Xi.PAN,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},t.setHover(-1,!1)},setMenu(Q){h=Q,m.enabled=!Q,t.setHover(-1,!1),Q&&(x=null,g=!1)},select(Q){x=Q,Q===null&&(g=!1)},setFollow(Q){g=Q&&x!==null},update(Q){if(h){const _e=performance.now()/2e4;m.target.set(Math.cos(_e)*14,0,Math.sin(_e)*14),n.position.copy(m.target).add(u);return}if(W.set(0,0,0),(z.has("w")||z.has("arrowup"))&&W.add(r.groundUp),(z.has("s")||z.has("arrowdown"))&&W.sub(r.groundUp),(z.has("d")||z.has("arrowright"))&&W.add(r.groundRight),(z.has("a")||z.has("arrowleft"))&&W.sub(r.groundRight),W.lengthSq())g=!1,W.normalize().multiplyScalar(30*Q/n.zoom),ue(W.x,W.z);else if(g&&x!==null){const _e=v.humans.find(Oe=>Oe.id===x);_e&&(Y.copy(_e.m.group.position).sub(m.target).multiplyScalar(Math.min(1,Q*4)),m.target.y+=Y.y,n.position.y+=Y.y,ue(Y.x,Y.z))}const de=l+5;ue(qf.clamp(m.target.x,-de,de)-m.target.x,qf.clamp(m.target.z,-de,de)-m.target.z)},dispose(){i.removeEventListener("pointerdown",X),i.removeEventListener("pointermove",V),i.removeEventListener("pointerleave",K),i.removeEventListener("pointerup",ie),window.removeEventListener("keydown",B),window.removeEventListener("keyup",b),window.removeEventListener("blur",O),m.dispose()}}}const u0=400;function JR(t,e){const{cols:n,scene:i}=t,r=new ei(1,1,1),s={body:new st({color:15986662}),comb:new st({color:13777450}),beak:new st({color:15773744}),eye:new st({color:1710618})},o=new Map;function a(){const p=new fn,h=(x,g,d)=>{const f=new mt(r,x);f.scale.set(...g),f.position.set(...d),f.castShadow=!0,p.add(f)};h(s.body,[.3,.26,.4],[0,.3,0]),h(s.body,[.1,.2,.12],[0,.43,-.22]),h(s.body,[.18,.2,.18],[0,.5,.2]),h(s.comb,[.05,.08,.12],[0,.63,.2]),h(s.beak,[.07,.05,.08],[0,.5,.32]),h(s.comb,[.05,.06,.03],[0,.43,.29]),h(s.eye,[.19,.035,.035],[0,.54,.25]);for(const x of[-.07,.07])h(s.beak,[.04,.17,.04],[x,.085,0]);return i.add(p),p}const l=new go(1,7,5),c=new en(l,new st({color:16051932}),u0);c.count=0,c.castShadow=!0,c.frustumCulled=!1,i.add(c);const v=new Ye;let m="";function u(){const p=e.pens.map(x=>x.eggs).join(",");if(p===m)return;m=p;let h=0;for(const x of e.pens){const g=[...x.interior];for(let d=0;d<x.eggs&&h<u0;d++){const f=g[d%g.length],_=d*2.4;v.makeScale(.07,.09,.07),v.setPosition(t.cellX(f)+Math.cos(_)*.25,n[f].h+.08,t.cellZ(f)+Math.sin(_)*.25),c.setMatrixAt(h++,v)}}c.count=h,c.instanceMatrix.needsUpdate=!0}return{update(p){for(const h of e.animals){let x=o.get(h);if(x||(x=a(),o.set(h,x)),h.state==="carried"&&h.carrier){const y=h.carrier.m.group,w=y.rotation.y;x.position.set(y.position.x+Math.sin(w)*.35,y.position.y+.75,y.position.z+Math.cos(w)*.35),x.rotation.y=w;continue}let g=t.cellX(h.cell),d=t.cellZ(h.cell),f=n[h.cell].h,_=0;h.next>=0?(g+=(t.cellX(h.next)-g)*h.prog,d+=(t.cellZ(h.next)-d)*h.prog,f+=(n[h.next].h-f)*h.prog,_=Math.abs(Math.sin(h.prog*Math.PI*3))*.12):_=Math.max(0,Math.sin(p*7+h.id))>.97?.05:0,x.position.set(g+Math.sin(h.id*1.7)*.2,f+_,d+Math.cos(h.id*2.3)*.2),x.rotation.y=h.yaw}u()}}}const kx=`
varying float vFade;
float fadeBayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float fadeBayer4(vec2 a) { return fadeBayer2(0.5 * a) * 0.25 + fadeBayer2(a); }
`;function Nc(t){const e=new st(t);return e.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("void main() {",`attribute float aFade;
varying float vFade;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFade = aFade;`),n.fragmentShader=n.fragmentShader.replace("void main() {",`${kx}
void main() {`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vFade < 0.999 && fadeBayer4(gl_FragCoord.xy) >= vFade) discard;`)},e.customProgramCacheKey=()=>"fade-instanced",e}function QR(t){const e=new st(t),n={value:1};return e.userData.fade=n,e.onBeforeCompile=i=>{i.uniforms.uFade=n,i.vertexShader=i.vertexShader.replace("void main() {",`uniform float uFade;
varying float vFade;
void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFade = uFade;`),i.fragmentShader=i.fragmentShader.replace("void main() {",`${kx}
void main() {`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vFade < 0.999 && fadeBayer4(gl_FragCoord.xy) >= vFade) discard;`)},e.customProgramCacheKey=()=>"fade-mesh",e}function Ic(t,e){const n=new Zf(new Float32Array(e).fill(1),1);return n.setUsage(b1),t.geometry.setAttribute("aFade",n),n}const ud=6e3,dd=1500,e2=.2;function t2(t,e,n){const{scene:i}=t,r=new Ye,s=new ei(1,1,1);s.translate(0,.5,0);const o=s.clone(),a=Nc({color:LC,emissive:0,transparent:!0,opacity:e2,depthWrite:!1}),l=new en(s,Nc({color:RC}),ud),c=new en(o,a,dd),v=Ic(l,ud),m=Ic(c,dd);l.count=0,c.count=0;for(const T of[l,c])T.castShadow=!0,T.receiveShadow=!0,T.frustumCulled=!1,i.add(T);c.castShadow=!1;const u=(T,L,N,D,P,U)=>{const G=[],I=[e.sy(T,P+U,L)];for(const[X,V]of[[-N/2,-D/2],[N/2,-D/2],[-N/2,D/2],[N/2,D/2]])G.push(e.sx(T+X,0,L+V)),I.push(e.sy(T+X,P,L+V));return{x0:Math.min(...G),x1:Math.max(...G),y0:Math.min(...I),y1:Math.max(...I),d:e.sd(T,L)}},p=[],h=new Map,x=new Ye().makeScale(0,0,0),g=[],d=T=>g.find(L=>L.house===T),f=new ls(Math.SQRT1_2,1,4,1);f.rotateY(Math.PI/4),f.translate(0,.5,0);const _=new ei(.9,hn*.95,.1);_.translate(.45,hn*.475,0);const y=new st({color:7029795}),w=new st({color:9067059}),E=new st({color:12077642}),S=new st({color:15921126}),M=3e3,C=new en(n,w,M);return C.count=0,C.castShadow=!0,C.receiveShadow=!0,C.frustumCulled=!1,i.add(C),{wallOcc:p,houseVisuals:g,windowMat:a,setWallFade(T,L){T.fade=L;const N=T.window?m:v;N.setX(T.k,L),N.needsUpdate=!0},addBridge(T,L){const N=t.cellX(T),D=t.cellZ(T),P=(U,G,I,X,V,K)=>{C.count>=M||(r.makeScale(X,V,K),r.setPosition(U,G,I),C.setMatrixAt(C.count++,r))};for(let U=-1;U<=1;U++){const G=U*.33;P(L?N+G:N,Ri-.12,L?D:D+G,L?.3:1,.12,L?1:.3)}for(const U of[-.47,.47]){const G=L?N:N+U,I=L?D+U:D;P(G,Ri,I,.08,.6,.08),P(G,Ri+.55,I,L?1:.07,.07,L?.07:1)}C.instanceMatrix.needsUpdate=!0},removeWall(T){for(const L of h.get(T)??[]){L.mesh.setMatrixAt(L.k,x),L.mesh.instanceMatrix.needsUpdate=!0;const N=p.find(D=>D.k===L.k&&D.window===(L.mesh===c));N&&(N.box={x0:0,x1:0,y0:0,y1:0,d:-1e9})}h.delete(T)},addHouse(T){g.push({house:T,doorPivot:null,doorOpen:0,roofs:[],upper:[]})},addWall(T,L,N,D){const P=D?c:l,U=P.count;if(U>=(D?dd:ud))return;const G=t.cellX(L),I=t.cellZ(L);r.makeScale(.98,1,.98),r.setPosition(G,T.base+N,I),P.setMatrixAt(U,r),P.count=U+1,h.set(L,[...h.get(L)??[],{mesh:P,k:U}]),P.instanceMatrix.needsUpdate=!0,p.push({window:D,house:T,row:N,k:U,box:e.boxOf(G,I,T.base+N,T.base+N+1,.75),fade:1})},addDoor(T){const L=T.plan,N=L.inside.x-L.door.x,D=L.inside.y-L.door.y,P=new fn;P.position.set(t.cellX(T.doorCell)-N*.45,T.base,t.cellZ(T.doorCell)-D*.45),P.rotation.y=Math.atan2(N,D);const U=new fn;U.position.x=-.45;const G=new mt(_,y);G.castShadow=!0,U.add(G),P.add(U),i.add(P),d(T).doorPivot=U},addRoof(T,L){var z;const N=T.plan.rooms[L],D=t.cellX(ot(T.ox+N.x,T.oy+N.y))+(N.w-1)/2,P=t.cellZ(ot(T.ox+N.x,T.oy+N.y))+(N.h-1)/2,U=N.w+2.4,G=N.h+2.4,I=1.1+.15*Math.min(N.w,N.h),X=T.base+hn*(((z=T.storeys)==null?void 0:z.levels)??1),V=QR({color:PC}),K=new mt(f,V);K.scale.set(U,I,G),K.castShadow=!0,K.receiveShadow=!0,i.add(K);const ie={mesh:K,fade:V.userData.fade,box:u(D,P,U,G,X,I),y:X,rh:I,cx:D,cz:P,w:U,d:G};K.position.set(D,X,P),d(T).roofs.push(ie)},raiseRoofs(T,L){for(const N of d(T).roofs)N.y=T.base+hn*L,N.mesh.position.y=N.y,N.box=u(N.cx,N.cz,N.w,N.d,N.y,N.rh)},addSlab(T,L,N){const D=new en(n,w,N.length),P=Kr(T.base,L);N.forEach((U,G)=>{r.makeScale(1,th,1),r.setPosition(t.cellX(U),P-th,t.cellZ(U)),D.setMatrixAt(G,r)}),D.castShadow=!0,D.receiveShadow=!0,i.add(D),d(T).upper.push({level:L,obj:D})},addStair(T,L,N,D){const P=new fn,U=Kr(T.base,D),G=Kr(T.base,D+1)-U;P.position.set(t.cellX(L),U,t.cellZ(L)),P.rotation.y=Math.atan2(t.cellX(L)-t.cellX(N),t.cellZ(L)-t.cellZ(N));const I=5;for(let X=0;X<I;X++){const V=new mt(n,w),K=G*(X+1)/I;V.scale.set(.9,K,1/I),V.position.set(0,0,-.5+(X+.5)/I),V.castShadow=!0,V.receiveShadow=!0,P.add(V)}i.add(P),d(T).upper.push({level:D,obj:P})},addFurniture(T,L,N,D=0){const P=new fn;P.position.set(N.reduce((G,I)=>G+t.cellX(I),0)/N.length,Kr(T.base,D),N.reduce((G,I)=>G+t.cellZ(I),0)/N.length),D>0&&d(T).upper.push({level:D,obj:P}),P.rotation.y=L.yaw;const U=(G,I,X,V,K,ie,z)=>{const $=new mt(n,G);$.scale.set(I,X,V),$.position.set(K,ie-X,z),$.castShadow=!0,$.receiveShadow=!0,P.add($)};if(L.kind==="bed")U(w,.9,.3,1.9,0,.3,0),U(E,.86,.1,1.2,0,.36,.3),U(S,.6,.1,.35,0,.36,-.68),U(w,.9,.55,.08,0,.6,-.92);else if(L.kind==="table"){U(w,.85,.08,.85,0,.78,0);for(const[G,I]of[[-.35,-.35],[.35,-.35],[-.35,.35],[.35,.35]])U(w,.08,.7,.08,G,.7,I)}else if(L.kind==="chair"){U(w,.45,.06,.45,0,.46,0);for(const[G,I]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])U(w,.06,.4,.06,G,.4,I);U(w,.45,.5,.06,0,.96,-.2)}else U(y,.75,.45,.5,0,.45,0),U(w,.78,.08,.53,0,.5,0);i.add(P)}}}const Ql=1;function n2(){const t=new Qc(-1,1,1,-1,.1,1e3),e=Math.atan(.5),n=Math.PI/4,i=200;t.position.set(Math.cos(e)*Math.cos(n)*i,Math.sin(e)*i,Math.cos(e)*Math.sin(n)*i),t.lookAt(0,0,0),t.layers.enable(Ql),t.updateMatrixWorld();const r=new q(1,0,0).applyQuaternion(t.quaternion),s=new q(0,1,0).applyQuaternion(t.quaternion),o=new q(0,0,1).applyQuaternion(t.quaternion),a=(m,u,p)=>m*r.x+u*r.y+p*r.z,l=(m,u,p)=>m*s.x+u*s.y+p*s.z,c=(m,u)=>m*o.x+u*o.z,v={sx:a,sy:l,sd:c,boxOf(m,u,p,h,x){const g=a(m,0,u);return{x0:g-x,x1:g+x,y0:l(m,p,u)-x*.5,y1:l(m,h,u)+x*.5,d:c(m,u)}},overlaps:(m,u)=>m.x0<u.x1&&m.x1>u.x0&&m.y0<u.y1&&m.y1>u.y0,groundUp:new q(-o.x,0,-o.z).normalize(),groundRight:new q(r.x,0,r.z).normalize()};return{camera:t,screen:v}}const Ll=2e3;function i2(t,e){const{cols:n,scene:i}=t,r=new Ye,s=new ei(1,1,1);s.translate(0,.5,0);const o=(h,x,g)=>{const d=new en(h,x,Ll);return d.count=0,d.frustumCulled=!1,d.castShadow=g,d.receiveShadow=!0,i.add(d),d},a=new Qi(.96,.96);a.rotateX(-Math.PI/2);const l=o(a,new st({color:3810838,transparent:!0,opacity:.55,depthWrite:!1}),!1),c=o(s,new st({color:5216826}),!0),v=new go(1,7,5),m=o(v,new st({color:15238698}),!0);let u=-1;function p(){u=e.plotsVersion;let h=0,x=0,g=0;for(const[d,f]of e.plots){const _=t.cellX(d),y=t.cellZ(d),w=n[d].h;if(t.time.sim-f.wetAt<Nx&&h<Ll&&(r.makeTranslation(_,w+.02,y),l.setMatrixAt(h++,r)),f.state==="empty")continue;const E=f.state==="ripe"?1:.15+.85*f.t;for(const S of[-.22,.22]){if(x>=Ll)break;r.makeScale(.7,.45*E,.16),r.setPosition(_,w,y+S),c.setMatrixAt(x++,r)}if(f.state==="ripe")for(const[S,M]of[[-.2,-.22],[.2,.22]]){if(g>=Ll)break;r.makeScale(.16,.13,.16),r.setPosition(_+S,w+.13,y+M),m.setMatrixAt(g++,r)}}for(const[d,f]of[[l,h],[c,x],[m,g]])d.count=f,d.instanceMatrix.needsUpdate=!0}return{update(){u!==e.plotsVersion&&p()}}}const d0=3e3;function r2(t,e){const{cols:n,n:i,scene:r}=t,s=new st({color:9069112}),o=new en(e,s,d0);o.count=0,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1,r.add(o);const a=new Ye,l=new Set;function c(m,u,p,h,x,g){o.count>=d0||(a.makeScale(h,x,g),a.setPosition(m,u,p),o.setMatrixAt(o.count++,a))}function v(m,u){const p=t.cellX(m),h=t.cellZ(m),x=t.cellX(u),g=t.cellZ(u),d=Math.max(n[m].h,n[u].h),f=Math.abs(x-p)>0;for(const _ of[.35,.7])c((p+x)/2,d+_,(h+g)/2,f?1:.07,.08,f?.07:1)}return{addFence(m,u,p){l.add(u);const h=t.cellX(u),x=t.cellZ(u),g=n[u].h;if(p){const d=[...m.interior].find(_=>Math.abs(_-u)===1||Math.abs(_-u)===i),f=Math.abs(d-u)===i;for(const _ of[-.45,.45])c(f?h+_:h,g,f?x:x+_,.12,2.1,.12);c(h,g+2.05,x,f?1.05:.14,.12,f?.14:1.05)}else c(h,g,x,.14,.95,.14);for(const d of p?[]:[u-1,u+1,u-i,u+i])d<0||d>=t.N||!l.has(d)||d===m.gate||Math.abs(d%i-u%i)>1||v(u,d);o.instanceMatrix.needsUpdate=!0}}}const s2=8;function o2(t,e,n,i,r){const{scene:s,cols:o}=t,a=new ls(.16,.5,6),l=new ls(.1,.3,6),c=new es({color:16747039}),v=new Dr(.05,.05,1.3,5);v.translate(0,.65,0);const m=a2(),u=new lx({map:m,color:16752704,blending:lf,depthWrite:!1,transparent:!0}),p=[],h=[];for(let _=0;_<s2;_++){const y=new CE(16751168,0,9,1.6);y.position.set(0,-100,0),s.add(y),h.push(y)}const x=[];let g=0;function d(_,y,w,E,S){const M=new pE(u);M.position.y=E,M.scale.setScalar(S>1?3:2.2),M.renderOrder=3,y.add(M),p.push({x:t.cellX(_),y:o[_].h+E,z:t.cellZ(_),flame:w,phase:_*.7,power:S})}const f=_=>{const y=new fn;return y.position.set(t.cellX(_),o[_].h,t.cellZ(_)),s.add(y),y};return{addFire(_){const y=f(_);for(const E of[.6,-.6]){const S=new mt(i,e);S.position.y=.07,S.rotation.y=E,S.scale.set(.75,.07,.07),S.castShadow=!0,y.add(S)}for(let E=0;E<3;E++){const S=E/3*Math.PI*2+.5,M=new mt(r,n);M.position.set(Math.cos(S)*.4,.05,Math.sin(S)*.4),M.scale.set(.14,.08,.11),M.castShadow=!0,y.add(M)}const w=new mt(a,c);w.position.y=.36,y.add(w),d(_,y,w,.5,1.4)},addTorch(_){const y=f(_),w=new mt(v,e);w.castShadow=!0,y.add(w);const E=new mt(l,c);E.position.y=1.45,y.add(E),d(_,y,E,1.5,1)},update(_,y,w,E){for(const S of p){const M=_*9+S.phase;S.flame.scale.set(1+.12*Math.sin(M*1.3),1+.18*Math.sin(M)+.06*Math.sin(M*2.7),1+.12*Math.cos(M*1.1))}if(u.opacity=.25+.75*w,g-=y,g<=0){g=.5;const S=M=>(M.x-E.x)**2+(M.z-E.z)**2;x.length=0,p.forEach((M,C)=>x.push(C)),x.sort((M,C)=>S(p[M])-S(p[C]))}h.forEach((S,M)=>{const C=p[x[M]??-1];if(!C||w<=.01){S.intensity=0;return}S.position.set(C.x,C.y+.3,C.z),S.intensity=w*9*C.power*(.9+.1*Math.sin(_*13+C.phase))})},dispose(){m.dispose()}}}function a2(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,"rgba(255,200,120,0.9)"),n.addColorStop(.4,"rgba(255,140,40,0.35)"),n.addColorStop(1,"rgba(255,120,20,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new _E(t)}function l2(t,e,n){const{cols:i,N:r,scene:s}=t,o=[],a=[];for(let f=0;f<r;f++){const _=i[f].item;_&&(_.kind==="branch"?o:a).push(f)}const l=new Dr(1,1,1,5);l.rotateZ(Math.PI/2);const c=new _p(1,0),v=new en(l,e,Math.max(1,o.length)),m=new en(c,n,Math.max(1,a.length));v.count=o.length,m.count=a.length;const u=new Map,p=new Ye,h=new q,x=new vi,g=new q,d=new q(0,1,0);o.forEach((f,_)=>{x.setFromAxisAngle(d,i[f].item.yaw),p.compose(h.set(t.cellX(f),i[f].h+.05,t.cellZ(f)),x,g.set(.7,.05,.05)),v.setMatrixAt(_,p),u.set(f,{mesh:v,k:_})}),a.forEach((f,_)=>{const y=i[f].item.yaw,w=.2+.1*(y/(Math.PI*2)%1);x.setFromAxisAngle(d,y),p.compose(h.set(t.cellX(f),i[f].h+w*.3,t.cellZ(f)),x,g.set(w,w*.55,w*.8)),m.setMatrixAt(_,p),u.set(f,{mesh:m,k:_})});for(const f of[v,m])f.castShadow=!0,f.receiveShadow=!0,s.add(f);return{branchGeo:l,stoneGeo:c,hide(f){const _=u.get(f);_&&(p.makeScale(0,0,0),_.mesh.setMatrixAt(_.k,p),_.mesh.instanceMatrix.needsUpdate=!0)}}}const f0=3e3,Fo={path:16765773,farm:8379482,fence:11565637,level:5945599};function c2(t,e){const{cols:n,N:i,scene:r}=t,s=new Ye,o=new He,a=new Qi(.9,.9);a.rotateX(-Math.PI/2);const l=new en(a,new es({color:16777215,transparent:!0,opacity:.5,depthWrite:!1}),i);l.count=0,l.frustumCulled=!1,l.renderOrder=1,r.add(l);const c=new en(new yp(.28,0),new es({color:16777215}),f0);c.count=0,c.frustumCulled=!1,r.add(c);const v=new Qi(1,1);v.rotateX(-Math.PI/2);const m=new es({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}),u=new mt(v,m);u.visible=!1,u.renderOrder=2,r.add(u);let p=-1,h=0;function x(){p=e.marksVersion;let g=0;const d=(y,w,E)=>{g>=i||(s.makeTranslation(t.cellX(y),w+.04,t.cellZ(y)),l.setMatrixAt(g,s),l.setColorAt(g++,o.setHex(E)))};for(const y of e.pathMarks)d(y,n[y].h,Fo.path);for(const y of e.farmMarks)d(y,n[y].h,Fo.farm);for(const[y,w]of e.levelMarks)d(y,w,Fo.level);for(const y of e.pens)if(!y.finished){for(const w of y.fence)y.built.has(w)||d(w,n[w].h,Fo.fence);y.gateBuilt||d(y.gate,n[y.gate].h,Fo.fence)}l.count=g,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0);let f=0;const _=(y,w,E)=>{f>=f0||(s.makeTranslation(t.cellX(y),w+h,t.cellZ(y)),c.setMatrixAt(f,s),c.setColorAt(f++,o.setHex(E)))};for(const y of e.chopMarks){const w=n[y].tree;_(y,n[y].h+(Jl+.45+w.crown)*w.scale+.8,16731469)}for(const y of e.mineMarks)_(y,n[y].h+.6,16751150);for(const y of e.torchMarks)_(y,n[y].h+.6,16769357);c.count=f,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)}return{update(g){const d=Math.round(Math.sin(g*3)*4)/40;(d!==h||p!==e.marksVersion)&&(h=d,x())},setHover(g,d,f=1){u.visible=g>=0,!(g<0)&&(m.color.setHex(d?16777215:16732240),u.scale.set(f,1,f),u.position.set(t.cellX(g),n[g].h+.05,t.cellZ(g)))}}}const u2=.3,d2=.2,f2=.25;function h2(t,e,n,i,r){const s=[],o=new Map,a=(c,v)=>{for(const m of s)if(c.d>m.d+v&&e.overlaps(c,m))return!0;return!1},l=(c,v,m)=>Math.abs(c-v)<.01?v:c+(v-c)*m;return function(v,m){s.length=0;for(const p of n){const h=p.m.group.position,x=e.sx(h.x,0,h.z);s.push({x0:x-.4,x1:x+.4,y0:e.sy(h.x,h.y,h.z),y1:e.sy(h.x,h.y+1.8,h.z),d:e.sd(h.x,h.z)})}const u=Math.min(1,v*8);for(const p of i.occ){const h=s.length&&!m.has(p.cell)&&a(p.box,.3)?u2:1;p.fade!==h&&i.setFade(p,l(p.fade,h,u))}o.clear();for(const p of r.houseVisuals){let h=-1;for(const x of n){if(!x.alive||!p.house.floor.has(x.cur))continue;const g=Math.max(0,Math.floor((x.m.group.position.y-p.house.base+.3)/hn));(h<0||g<h)&&(h=g)}o.set(p.house,h)}for(const p of r.wallOcc){const h=o.get(p.house)??-1,g=h>=0&&p.row>=(h+1)*hn?0:s.length&&a(p.box,.6)?d2:1;p.fade!==g&&r.setWallFade(p,l(p.fade,g,u))}for(const p of r.houseVisuals){const h=o.get(p.house)??-1,x=h>=0;for(const g of p.roofs){const d=x?0:a(g.box,.5)?f2:1;g.fade.value=l(g.fade.value,d,u),g.mesh.visible=g.fade.value>.02}for(const g of p.upper)g.obj.visible=!x||g.level<=h;if(p.doorPivot){const g=t.cellX(p.house.doorCell),d=t.cellZ(p.house.doorCell),f=n.some(_=>_.alive&&Math.hypot(_.m.group.position.x-g,_.m.group.position.z-d)<1.3);p.doorOpen=l(p.doorOpen,f?1:0,u),p.doorPivot.rotation.y=-1.5*p.doorOpen}}}}const h0=new He("#1d2a33"),p2=new He("#070b12"),p0=new He(9086719),m2=new He(16752736),g2=new He(16774368),v2=new He(14675711);function _2(t){const{scene:e}=t;e.background=h0.clone();const n=80,i=new q(-.92,1.07,.39).multiplyScalar(n),r=Math.atan2(i.z,i.x),s=new PE(16774368,1.7);s.position.copy(i),s.castShadow=!0,s.shadow.mapSize.set(4096,4096);const o=s.shadow.camera;o.left=o.bottom=-ba*.8,o.right=o.top=ba*.8,o.near=20,o.far=240,s.shadow.bias=0,s.shadow.normalBias=.012,e.add(s);const a=new AE(14675711,4877114,.9);return e.add(a),{update(){const l=t.dayFactor(),c=Math.min(1,t.tod()/Wo),v=Math.sin(Math.PI*c);if(l>0){const m=r+(c-.5),u=.35+.55*v,p=n*1.4;s.position.set(Math.cos(m)*Math.cos(u)*p,Math.sin(u)*p,Math.sin(m)*Math.cos(u)*p)}else s.position.copy(i);return s.color.copy(m2).lerp(g2,Math.min(1,v*1.6)).lerp(p0,1-l),s.intensity=.3+(1.7*(.55+.45*v)-.3)*l,a.intensity=.22+.68*l,a.color.copy(v2).lerp(p0,(1-l)*.7),e.background.copy(p2).lerp(h0,l),l}}}function x2(t){const{cols:e,N:n,n:i}=t,r=new Ye,s=new He,o=new ei(1,1,1);o.translate(0,.5,0);const a=new en(o,new st,n),l=m=>{const u=e[m];r.makeScale(1,u.ground==="water"?0:u.h,1),r.setPosition(t.cellX(m),0,t.cellZ(m)),a.setMatrixAt(m,r),a.setColorAt(m,s.setHex(Dc[u.ground]))};for(let m=0;m<n;m++)l(m);a.castShadow=!0,a.receiveShadow=!0,t.scene.add(a);const c=new Qi(i,i);c.rotateX(-Math.PI/2),c.translate(0,.02,0);const v=new mt(c,new st({color:Dc.dirt}));return v.receiveShadow=!0,t.scene.add(v),{mesh:a,floor:v,boxGeo:o,refresh(m){l(m),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)}}}function y2(t,e){const{cols:n,N:i,scene:r}=t,s=[];for(let N=0;N<i;N++)n[N].deco==="tree"&&s.push(N);const o=Math.max(1,s.reduce((N,D)=>N+1+n[D].tree.branches.length,0)),a=new Dr(1,1,1,6);a.translate(0,.5,0);const l=new xp(1,0),c=new en(a,Nc({color:Px}),o),v=new en(l,Nc({}),o),m=Ic(c,o),u=Ic(v,o),p=[],h=[],x=new Ye,g=new q(0,1,0),d=new q,f=new q,_=new q,y=new vi,w=new He,E=[],S=new Map;let M=0,C=0;for(const N of s){const D=n[N].tree,P=D.scale,U=t.cellX(N),G=t.cellZ(N),I=n[N].h,X=M,V=C,K=I+Jl*P,ie=(b,O,W,Y,ue,Q)=>{y.setFromUnitVectors(g,d.set(O,W,Y).normalize()),x.compose(f.set(U,b,G),y,_.set(Q,ue,Q)),p[M]=N,c.setMatrixAt(M++,x)},z=(b,O,W,Y)=>{x.compose(f.set(b,O,W),y.identity(),_.set(Y,Y,Y)),h[C]=N,v.setMatrixAt(C,x),v.setColorAt(C++,w.setHex(DC).multiplyScalar(D.tint))};ie(I,0,1,0,Jl*P,.08*P),z(U,K+.45*P,G,D.crown*P);let $=D.crown*P;for(const b of D.branches){const O=I+Jl*P*b.at,W=Math.sin(b.tilt)*Math.cos(b.yaw),Y=Math.sin(b.tilt)*Math.sin(b.yaw),ue=Math.cos(b.tilt),Q=b.len*P;ie(O,W,ue,Y,Q,.05*P),z(U+W*Q,O+ue*Q,G+Y*Q,b.leaf*P),$=Math.max($,Math.sin(b.tilt)*Q+b.leaf*P)}const B={cell:N,box:e.boxOf(U,G,I+.6,K+(.45+D.crown)*P,$*.9),fade:1,w0:X,w1:M,l0:V,l1:C};E.push(B),S.set(N,B)}c.count=M,v.count=C;for(const N of[c,v])N.castShadow=!0,N.receiveShadow=!0,r.add(N);const T=c.instanceMatrix.array.slice(),L=v.instanceMatrix.array.slice();return{wood:c,leaf:v,occ:E,ownerOf(N,D){return N===c?p[D]:N===v?h[D]:-1},setVisible(N,D){const P=S.get(N);if(!P)return;const U=c.instanceMatrix.array,G=v.instanceMatrix.array;if(D)U.set(T.subarray(P.w0*16,P.w1*16),P.w0*16),G.set(L.subarray(P.l0*16,P.l1*16),P.l0*16);else{x.makeScale(0,0,0);for(let I=P.w0;I<P.w1;I++)c.setMatrixAt(I,x);for(let I=P.l0;I<P.l1;I++)v.setMatrixAt(I,x)}c.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0},setFade(N,D){N.fade=D;for(let P=N.w0;P<N.w1;P++)m.setX(P,D);for(let P=N.l0;P<N.l1;P++)u.setX(P,D);m.needsUpdate=!0,u.needsUpdate=!0}}}const m0=512,S2=.5;function M2(t,e){const{cols:n,n:i,N:r,half:s,scene:o}=t,a=new st({color:Dc.water,transparent:!0,opacity:.4,depthWrite:!1}),l=new ei(i-.4,Ds,i-.4);l.translate(0,Ds/2,0);const c=new mt(l,a);c.layers.set(Ql),c.receiveShadow=!0,o.add(c);const v=new Uint8Array(r*4);for(let U=0;U<r;U++)v.fill(n[U].ground==="water"?255:0,U*4,U*4+4);const m=new gp(v,i,i);m.magFilter=Ht,m.minFilter=Ht,m.needsUpdate=!0;const u=new mi(m0,m0),p=new Qc,h=new Ye,x=new Ye().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g=new Ei(new q(0,1,0),-Ds),d=new Qi(i,i);d.rotateX(-Math.PI/2),d.translate(0,Ds,0);const f=new Nr({uniforms:{tReflect:{value:u.texture},texMatrix:{value:h},mask:{value:m},tint:{value:new He(Dc.water)},time:{value:0},uLight:{value:1},uHalf:{value:s},uN:{value:i}},vertexShader:`
      uniform mat4 texMatrix;
      uniform float uHalf;
      uniform float uN;
      varying vec4 vRefl;
      varying vec2 vCell;
      varying vec3 vWorld;
      void main() {
        vWorld = position;
        vRefl = texMatrix * vec4(position, 1.0);
        vCell = (position.xz + uHalf) / uN;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D tReflect;
      uniform sampler2D mask;
      uniform vec3 tint;
      uniform float time;
      uniform float uLight;
      varying vec4 vRefl;
      varying vec2 vCell;
      varying vec3 vWorld;
      void main() {
        if (texture2D(mask, vCell).r < 0.5) discard;
        vec2 uv = vRefl.xy / vRefl.w;
        uv += 0.004 * vec2(sin(vWorld.z * 4.0 + time * 1.5), cos(vWorld.x * 3.5 - time * 1.2));
        vec3 refl = texture2D(tReflect, uv).rgb;
        gl_FragColor = vec4(mix(tint * uLight, refl, 0.5), 0.45);
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1}),_=new mt(d,f);_.layers.set(Ql),o.add(_);const y=[];for(let U=0;U<r;U++)n[U].fish!==void 0&&y.push({cell:U,x:t.cellX(U),z:t.cellZ(U),yaw:n[U].fish,phase:U*.618%1*Math.PI*2,speed:.7+U*.377%1*.6});const w=new go(1,8,6),E=new ls(1,1,4);E.rotateZ(Math.PI/2),E.translate(-.5,0,0);const S=new st({color:NC}),M=new en(w,S,Math.max(1,y.length)),C=new en(E,S,Math.max(1,y.length));M.count=C.count=y.length;for(const U of[M,C])U.layers.set(Ql),U.frustumCulled=!1,o.add(U);const T=new Ye,L=new q,N=new vi,D=new q,P=new q(0,1,0);return{update(U,G){f.uniforms.time.value=U,f.uniforms.uLight.value=G,y.forEach((I,X)=>{if(e.has(I.cell)){T.makeScale(0,0,0),M.setMatrixAt(X,T),C.setMatrixAt(X,T);return}const V=U*I.speed+I.phase,K=Math.sin(V)*.25,ie=I.yaw+(Math.cos(V)>=0?0:Math.PI)+.25*Math.sin(V*2),z=I.x+Math.cos(I.yaw)*K,$=I.z+Math.sin(I.yaw)*K,B=S2+.03*Math.sin(V*2);N.setFromAxisAngle(P,-ie),T.compose(L.set(z,B,$),N,D.set(.16,.05,.06)),M.setMatrixAt(X,T),T.compose(L.set(z-Math.cos(ie)*.16,B,$-Math.sin(ie)*.16),N,D.set(.1,.07,.07)),C.setMatrixAt(X,T)}),M.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0},renderReflection(U,G,I){const X=2*Ds;p.left=G.left/G.zoom,p.right=G.right/G.zoom,p.top=G.top/G.zoom,p.bottom=G.bottom/G.zoom,p.near=G.near,p.far=G.far,p.updateProjectionMatrix(),p.position.set(G.position.x,X-G.position.y,G.position.z),p.up.set(0,1,0),p.lookAt(I.x,X-I.y,I.z),p.updateMatrixWorld(),h.multiplyMatrices(x,p.projectionMatrix).multiply(p.matrixWorldInverse),U.clippingPlanes=[g],U.setRenderTarget(u),U.render(o,p),U.setRenderTarget(null),U.clippingPlanes=[]},dispose(){m.dispose(),u.dispose()}}}function E2(t,e,n){const{cols:i,N:r,n:s}=t,o=(z,$)=>Object.keys($).every(B=>z.inv[B]>=$[B]),a=(z,$)=>{for(const B of Object.keys($))z.inv[B]-=$[B]},l=(z,$,B)=>{z.inv[$]=Math.min($n[$],z.inv[$]+B)};function c(z,$=[]){for(const B of $)e.reserved.add(B);return{steps:z,keys:$}}function v(z){if(z.job)for(const $ of z.job.keys)e.reserved.delete($);z.job=null,z.actT=0,z.started=!1,z.sleeping=!1,z.inBed=!1,z.prog=0,nh(z.m,null)}function m(z){v(z),z.thinkT=.4}const u=(z,$)=>({kind:"walk",path:z,status:$}),p=z=>({kind:"act",...z});function h(z,$){const B=t.cellX($)-t.cellX(z.cur),b=t.cellZ($)-t.cellZ(z.cur);(B||b)&&(z.m.group.rotation.y=Math.atan2(B,b))}const x=()=>e.marksVersion++;function g(z,$,B=r){if(z.inv[$]>=$n[$])return null;const b=e.search(z.cur,Y=>e.itemAt(Y)===$&&!e.reserved.has(`item:${Y}`),B);if(!b)return null;const O=b.length?b[b.length-1]:z.cur,W=$==="branch";return c([u(b,W?F("Indo pegar um galho","Going to pick up a branch"):F("Indo pegar uma pedra","Going to pick up a stone")),p({anim:"gather",dur:KC,hold:$,status:W?F("Pegando um galho","Picking up a branch"):F("Pegando uma pedra","Picking up a stone"),start:Y=>{if(e.itemAt(O)!==$)return!1;e.gone.add(O),n.hideItem(O),l(Y,$,1)}})],[`item:${O}`])}function d(z,$=!1){if(!z.tools.axe||!$&&z.inv.wood>=$n.wood)return null;let B=-1;const b=Y=>e.solidTree(Y)&&!e.reserved.has(`tree:${Y}`)&&(!$||e.chopMarks.has(Y)),O=e.search(z.cur,Y=>(B=e.adj(Y,b))>=0);if(!O)return null;const W=B;return c([u(O,F("Indo cortar uma árvore","Going to chop a tree")),p({anim:"chop",dur:XC,hold:"axe",face:W,status:F("Cortando árvore","Chopping a tree"),trade:"lenhador",start:()=>e.solidTree(W)?void 0:!1,done:Y=>{e.solidTree(W)&&(e.choppedAt.set(W,t.time.sim),n.setTreeVisible(W,!1),e.chopMarks.delete(W)&&x(),l(Y,"wood",HC),l(Y,"branch",VC))}})],[`tree:${W}`])}function f(z,$=!1){if(!z.tools.pickaxe||z.inv.stone>=$n.stone)return null;let B=-1;const b=Y=>e.isRock(Y)&&!e.reserved.has(`rock:${Y}`)&&(!$||e.mineMarks.has(Y)),O=e.search(z.cur,Y=>(B=e.adj(Y,b))>=0,$?r:5e3);if(!O)return null;const W=B;return c([u(O,F("Indo minerar pedra","Going to mine stone")),p({anim:"mine",dur:$C,hold:"pickaxe",face:W,status:F("Minerando pedra","Mining stone"),trade:"pedreiro",start:()=>e.isRock(W)?void 0:!1,done:Y=>{const ue=i[W];ue.ground==="rock"&&(ue.h-=1,ue.h<=Ri&&(ue.h=Ri,ue.ground="dirt",e.mineMarks.delete(W)&&x()),n.refreshColumn(W),e.mineMarks.has(W)&&x(),l(Y,"stone",WC),e.stats.mined++,e.stats.mined===1&&t.event(F(`${Y.name} minerou o primeiro bloco de pedra.`,`${Y.name} mined the first stone block.`),"good"))}})],[`rock:${W}`])}function _(z,$){if(!z.tools.rod||z.inv.fish>=$n.fish)return null;const B=e.search(z.cur,W=>!e.reserved.has(`shore:${W}`)&&e.fishAround(W)>=0);if(!B)return null;const b=B.length?B[B.length-1]:z.cur,O=()=>p({anim:"fish",dur:YC,hold:"rod",status:F("Pescando","Fishing"),trade:"pescador",start:W=>{const Y=e.fishAround(W.cur);if(Y<0)return!1;h(W,Y)},done:W=>{const Y=e.fishAround(W.cur);Y>=0&&Math.random()<jC&&(e.fishGone.set(Y,t.time.sim),l(W,"fish",1),e.stats.fish++,e.stats.fish===1&&t.event(F(`${W.name} pescou o primeiro peixe!`,`${W.name} caught the first fish!`),"good")),W.inv.fish+W.inv.cooked<$&&W.inv.fish<$n.fish&&e.fishAround(W.cur)>=0&&W.job.steps.unshift(O())}});return c([u(B,F("Indo pescar","Going fishing")),O()],[`shore:${b}`])}function y(z){if(z.inv.fish<=0||!e.fireCells.size)return null;let $=-1;const B=e.search(z.cur,W=>!e.fireCells.has(W)&&($=e.adj(W,Y=>e.fireCells.has(Y)))>=0,8e3);if(!B)return null;const b=$,O=()=>p({anim:"cook",dur:qC,hold:"fish",face:b,status:F("Assando peixe","Grilling fish"),trade:"pescador",start:W=>W.inv.fish>0?void 0:!1,done:W=>{W.inv.fish--,l(W,"cooked",1),e.stats.cooked++,e.stats.cooked===1&&t.event(F(`${W.name} assou o primeiro peixe.`,`${W.name} grilled the first fish.`),"good"),W.inv.fish>0&&W.inv.cooked<$n.cooked&&W.job.steps.unshift(O())}});return c([u(B,F("Indo até a fogueira","Going to the campfire")),O()])}const w=z=>({cooked:F("Comendo peixe assado","Eating grilled fish"),fish:F("Comendo peixe cru","Eating raw fish"),veg:F("Comendo legumes","Eating vegetables"),egg:F("Comendo ovo","Eating an egg")})[z];function E(z){return c([p({anim:"eat",dur:ZC,hold:z,status:w(z),done:$=>{$.inv[z]<=0||($.inv[z]--,$.hunger=Math.min(100,$.hunger+kC[z]))}})])}function S(z,$){for(const B of["cooked","veg","egg"])if(z.inv[B]>0)return E(B);return $&&z.inv.fish>0?E("fish"):null}const M=z=>z.inv.fish+z.inv.cooked+z.inv.veg+z.inv.egg,C=z=>z.energy<20||t.isNight()&&z.energy<60;function T(z){const $=Y=>Y.energy>=100,B=Y=>p({anim:"sleep",at:Y,status:Y?F("Dormindo na cama","Sleeping in bed"):F("Dormindo no chão","Sleeping on the ground"),start:ue=>{ue.sleeping=!0,ue.inBed=!!Y},until:$,done:ue=>{ue.sleeping=!1,ue.inBed=!1}}),b=z.house,O=b==null?void 0:b.beds[b.residents.indexOf(z.id)],W=b==null?void 0:b.storeys;if(O&&O.level>0&&W){const Y=e.search(z.cur,ue=>ue===W.landing);if(Y)return c([u(Y,F("Indo para a cama","Going to bed")),B({x:O.x,y:O.y,z:O.z,yaw:O.yaw,lift:.3})])}else if(O&&e.furnCells.has(O.cells[0])){const Y=e.search(z.cur,ue=>e.adj(ue,Q=>O.cells.includes(Q))>=0);if(Y)return c([u(Y,F("Indo para a cama","Going to bed")),B({x:O.x,y:O.y,z:O.z,yaw:O.yaw,lift:.3})])}if(b!=null&&b.finished||b!=null&&b.expanding){const Y=e.search(z.cur,ue=>b.floor.has(ue)&&!e.reserved.has(`floor:${ue}`)&&ue!==b.insideCell,3e3);if(Y){const ue=Y.length?Y[Y.length-1]:z.cur;return c([u(Y,F("Indo dormir em casa","Going home to sleep")),B()],[`floor:${ue}`])}}if(e.fireCells.size){const Y=e.search(z.cur,ue=>!e.fireCells.has(ue)&&e.adj(ue,Q=>e.fireCells.has(Q))>=0,3e3);if(Y)return c([u(Y,F("Indo dormir perto do fogo","Going to sleep by the fire")),B()])}return c([B()])}function L(z){let $=-1;const B=e.search(z.cur,O=>($=e.adj(O,W=>e.freeGround(W)&&!e.reserved.has(`fire:${W}`)))>=0,3e3);if(!B)return null;const b=$;return c([u(B,F("Indo montar a fogueira","Going to build a campfire")),p({anim:"gather",dur:t0,hold:"branch",face:b,status:F("Montando a fogueira","Building a campfire"),start:O=>o(O,Pt.fire)&&e.freeGround(b)?void 0:!1,done:O=>{a(O,Pt.fire),e.fireCells.add(b),n.addFire(b),O.fire=b,e.stats.fires++,t.event(F(`${O.name} acendeu uma fogueira.`,`${O.name} lit a campfire.`),"good")}})],[`fire:${b}`])}function N(z){const $=OC[z];return c([p({anim:"gather",dur:t0,hold:"stone",status:F(`Fazendo ${$}`,`Making ${$}`),start:B=>o(B,Pt[z])?void 0:!1,done:B=>{a(B,Pt[z]),B.tools[z]=!0,z==="axe"&&e.stats.axes++,z==="pickaxe"&&e.stats.pickaxes++,t.event(F(`${B.name} fez ${$}.`,`${B.name} made ${$}.`),"good")}})])}function D(z,$){return $==="branch"?g(z,"branch")??d(z):$==="stone"?g(z,"stone",2500)??f(z)??g(z,"stone"):$==="wood"?d(z):null}function P(z,$){for(const B of Object.keys($)){if(z.inv[B]>=$[B])continue;const b=D(z,B);if(b)return b}return null}function U(z,$,B){return o(z,$)?B():P(z,$)}function G(z,$){return z.tools[$]?null:U(z,Pt[$],()=>N($))}const I=z=>e.bridgeOk(z)?Pt.bridge:Pt.path;function X(z){let $=-1;const B=W=>e.pathMarks.has(W)&&!e.reserved.has(`path:${W}`)&&o(z,I(W)),b=e.search(z.cur,W=>($=B(W)?W:e.adj(W,B))>=0,8e3);if(!b)return null;const O=$;return c([u(b,e.bridgeOk(O)?F("Indo fazer uma ponte","Going to build a bridge"):F("Indo fazer caminho","Going to lay a path")),p({anim:"build",dur:e.bridgeOk(O)?2:1,hold:e.bridgeOk(O)?"plank":"stone",face:O,trade:"pedreiro",status:e.bridgeOk(O)?F("Montando a ponte","Building the bridge"):F("Assentando pedras no caminho","Laying stones on the path"),start:W=>o(W,I(O))&&e.pathMarks.has(O)?void 0:!1,done:W=>{if(e.pathMarks.delete(O),x(),e.bridgeOk(O)){a(W,Pt.bridge),e.bridgeCells.add(O),i[O].h=Ri,n.addBridge(O),e.stats.paths++,e.stats.bridges++||t.event(F(`${W.name} fez a primeira ponte.`,`${W.name} built the first bridge.`),"good");return}if(!e.pathOk(O))return;W.inv.stone--;const Y=e.itemAt(O);Y&&(e.gone.add(O),n.hideItem(O),l(W,Y,1)),i[O].ground="path",n.refreshColumn(O),e.stats.paths++}})],[`path:${O}`])}function V(z){let $=-1;const B=W=>e.torchMarks.has(W)&&!e.reserved.has(`torch:${W}`),b=e.search(z.cur,W=>($=B(W)?W:e.adj(W,B))>=0,8e3);if(!b)return null;const O=$;return c([u(b,F("Indo pôr uma tocha","Going to place a torch")),p({anim:"build",dur:1.5,hold:"torch",face:O,status:F("Acendendo uma tocha","Lighting a torch"),start:W=>o(W,Pt.torch)&&e.torchMarks.has(O)?void 0:!1,done:W=>{e.torchMarks.delete(O),x(),e.torchOk(O)&&(a(W,Pt.torch),e.torchCells.add(O),n.addTorch(O),e.stats.torches++,e.stats.torches===1&&t.event(F(`${W.name} acendeu a primeira tocha.`,`${W.name} lit the first torch.`),"good"))}})],[`torch:${O}`])}function K(z){if(e.chopMarks.size&&z.tools.axe){const $=d(z,!0);if($)return $}if(e.mineMarks.size){const $=z.tools.pickaxe?f(z,!0):U(z,Pt.pickaxe,()=>N("pickaxe"));if($)return $}if(e.pathMarks.size){const $=X(z)??(z.inv.stone<Pt.path.stone?D(z,"stone"):null)??(z.inv.wood<Pt.bridge.wood?D(z,"wood"):null);if($)return $}if(e.torchMarks.size){const $=U(z,Pt.torch,()=>V(z));if($)return $}return null}function ie(z){if(e.fireCells.size&&Math.random()<.6){let b=-1;const O=Y=>{const ue=Y%s,Q=Y/s|0;for(const de of e.fireCells)if(Math.max(Math.abs(de%s-ue),Math.abs((de/s|0)-Q))===2)return de;return-1},W=e.search(z.cur,Y=>!e.reserved.has(`seat:${Y}`)&&(b=O(Y))>=0,2500);if(W){const Y=W.length?W[W.length-1]:z.cur;return c([u(W,F("Indo descansar perto do fogo","Going to rest by the fire")),p({anim:"sit",dur:10+Math.random()*10,face:b,status:F("Descansando perto do fogo","Resting by the fire")})],[`seat:${Y}`])}}let $=0;const B=e.search(z.cur,b=>b!==z.cur&&++$>8&&Math.random()<.05,400);return c(B?[u(B,F("Passeando","Wandering around")),p({anim:"idle",dur:2+Math.random()*3,status:F("Olhando em volta","Looking around")})]:[p({anim:"idle",dur:3,status:F("À toa","Idle")})])}return{has:o,pay:a,give:l,newJob:c,endJob:v,abort:m,walk:u,act:p,face:h,acquire:D,makeOrGet:U,needTool:G,foodCount:M,marks:x,collectJob:g,chopJob:d,mineJob:f,fishJob:_,cookJob:y,eatJob:E,eatBest:S,sleepJob:T,sleepy:C,fireJob:L,craftJob:N,ordersJob:K,leisureJob:ie}}const w2=1.6;function T2(t,e,n){const{cols:i,n:r,N:s}=t;let o=1;const a=x=>!e.blocked(x)&&i[x].ground!=="water"&&!e.penCells[x]&&!e.houseCells[x]&&!e.fireCells.has(x),l=(x,g)=>Math.max(Math.abs(x%r-g%r),Math.abs((x/r|0)-(g/r|0)));function c(x){for(let g=0;g<400&&x>0;g++){const d=Math.floor(Math.random()*s);i[d].ground!=="grass"||!a(d)||(e.animals.push({id:o++,cell:d,next:-1,prog:0,yaw:Math.random()*6.28,state:"wild",pen:null,carrier:null,moveT:Math.random()*4,layT:od}),x--)}}c(cR);function v(x){for(const g of e.animals){if(g.state==="carried"){const M=g.carrier;!M.alive||!e.reserved.has(`animal:${g.id}`)?(g.state="wild",g.cell=M.cur,g.carrier=null,g.next=-1):g.cell=M.cur;continue}if(g.state==="penned"&&(g.layT-=x,g.layT<=0&&(g.layT=od*(.8+.4*Math.random()),g.pen.eggs=Math.min(lR,g.pen.eggs+1))),g.next>=0){g.prog+=w2*x,g.prog>=1&&(g.cell=g.next,g.next=-1,g.prog=0);continue}if(g.state==="wild"&&e.reserved.has(`animal:${g.id}`)||(g.moveT-=x,g.moveT>0))continue;g.moveT=1.5+Math.random()*5;const d=[[1,0],[-1,0],[0,1],[0,-1]],[f,_]=d[Math.floor(Math.random()*4)],y=g.cell%r+f,w=(g.cell/r|0)+_;if(y<0||w<0||y>=r||w>=r)continue;const E=w*r+y;(g.state==="penned"?g.pen.interior.has(E):a(E))&&(g.next=E,g.prog=0,g.yaw=Math.atan2(f,_))}}function m(){e.animals.filter(g=>g.state==="wild").length<4&&c(3)}const u=()=>e.pens.find(x=>x.finished&&x.animals<aR&&!e.reserved.has(`tame:${x.id}`))??null;function p(x){const g=u();if(!g)return null;const d=new Map;for(const E of e.animals)E.state==="wild"&&E.next<0&&!e.reserved.has(`animal:${E.id}`)&&d.set(E.cell,E);if(!d.size)return null;let f;const _=e.search(x.cur,E=>{const S=d.has(E)?E:e.adj(E,M=>d.has(M));return S<0?!1:(f=d.get(S),!0)},6e3);if(!_||!f)return null;const y=f,w=()=>n.act({anim:"gather",dur:.8,status:F("Soltando a galinha no cercado","Releasing the chicken into the pen"),trade:"pastor",done:E=>{y.state="penned",y.pen=g,y.carrier=null,y.cell=E.cur,y.layT=od*Math.random(),g.animals++,e.stats.tamed++||t.event(F(`${E.name} domesticou a primeira galinha.`,`${E.name} tamed the first chicken.`),"good")}});return n.newJob([n.walk(_,F("Indo pegar uma galinha","Going to catch a chicken")),n.act({anim:"gather",dur:1.2,face:y.cell,status:F("Pegando a galinha","Catching the chicken"),trade:"pastor",start:E=>{if(y.state!=="wild"||l(y.cell,E.cur)>1)return!1;y.next=-1},done:E=>{const S=e.search(E.cur,M=>g.interior.has(M),8e3);if(!S)return!1;y.state="carried",y.carrier=E,E.job.steps.unshift(n.walk(S,F("Levando a galinha ao cercado","Taking the chicken to the pen")),w())}})],[`animal:${y.id}`,`tame:${g.id}`])}function h(x){if(x.inv.egg>=$n.egg)return null;const g=e.pens.find(f=>f.eggs>=2&&!e.reserved.has(`eggs:${f.id}`));if(!g)return null;const d=e.search(x.cur,f=>g.interior.has(f),8e3);return d?n.newJob([n.walk(d,F("Indo recolher ovos","Going to collect eggs")),n.act({anim:"gather",dur:1.2,hold:"egg",status:F("Recolhendo ovos","Collecting eggs"),trade:"pastor",done:f=>{const _=Math.min(g.eggs,$n.egg-f.inv.egg);g.eggs-=_,n.give(f,"egg",_),!e.stats.eggs&&_&&t.event(F(`${f.name} recolheu os primeiros ovos.`,`${f.name} collected the first eggs.`),"good"),e.stats.eggs+=_}})],[`eggs:${g.id}`]):null}return{update:v,dawn:m,workJob:x=>p(x)??h(x)}}function A2(t,e,n){const{a:i,b:r,farm:s,pens:o,animals:a,terra:l,village:c,household:v,family:m,storeys:u}=n,p={agricultor:x=>s.workJob(x),pastor:x=>o.fenceJob(x)??a.workJob(x),lenhador:x=>x.inv.wood<45?i.chopJob(x):null,pedreiro:x=>l.levelJob(x)??(x.inv.stone<15?i.collectJob(x,"stone",2500)??i.mineJob(x):null),pescador:x=>(x.inv.fish+x.inv.cooked<4?i.fishJob(x,4):null)??(x.inv.fish>0&&x.inv.cooked<4?i.cookJob(x):null)},h=[x=>s.workJob(x),x=>o.fenceJob(x),x=>a.workJob(x)];return function(g){if(i.sleepy(g))return i.sleepJob(g);if(g.hunger<45){const S=i.eatBest(g,g.hunger<20)??i.cookJob(g)??s.harvestJob(g)??i.fishJob(g,1);if(S)return S}if(g.fire<0)if(e.fireCells.size)g.fire=e.fireCells.values().next().value;else{const S=i.makeOrGet(g,Pt.fire,()=>i.fireJob(g));if(S)return S}const d=i.needTool(g,"rod");if(d)return d;if(i.foodCount(g)<2){const S=s.harvestJob(g)??i.fishJob(g,2);if(S)return S}if(g.inv.fish>0&&g.inv.cooked<2){const S=i.cookJob(g);if(S)return S}const f=i.needTool(g,"axe");if(f)return f;const _=m.feedJob(g);if(_)return _;const y=i.ordersJob(g)??l.levelJob(g);if(y)return y;g.house||v.tryJoin(g);const w=r.houseJob(g);if(w)return w;const E=g.house;if(E!=null&&E.finished){const S=r.furnishJob(g);if(S)return S;if(!g.tools.pickaxe){const M=i.makeOrGet(g,Pt.pickaxe,()=>i.craftJob("pickaxe"));if(M)return M}E.furnished&&(r.markDoorTorch(E),s.markForHouse(E,g),c.roadFor(E,g),c.autoBridge(E,g),o.autoPen(E,g),E.beds.length>=2&&v.aliveResidents(E).length>=E.beds.length&&!u.why(E)&&u.order(E))}if(g.prof){const S=p[g.prof](g);if(S)return S}for(const S of h){const M=S(g);if(M)return M}if(g.inv.branch<4){const S=i.collectJob(g,"branch",2500);if(S)return S}if(g.inv.stone<6){const S=i.collectJob(g,"stone",2500)??i.mineJob(g);if(S)return S}if(g.inv.wood<15){const S=i.chopJob(g);if(S)return S}return i.leisureJob(g)}}const g0=[[3,4],[4,5],[5,6]],v0=["reta","L","T"],xr=[[1,0],[-1,0],[0,1],[0,-1]],_0=6;function ih(t=Math.random){const e=()=>{const[D,P]=g0[Math.floor(t()*g0.length)];return t()<.5?{w:D,h:P}:{w:P,h:D}},n=v0[Math.floor(t()*v0.length)],i=e(),r=[{x:0,y:0,w:i.w,h:i.h}];if(n==="L"){const D=e();r.push({x:i.w,y:i.h-D.h,w:D.w,h:D.h})}else if(n==="T"){const D=e();r.push({x:Math.floor((i.w-D.w)/2),y:i.h,w:D.w,h:D.h})}const s=Math.min(...r.map(D=>D.x)),o=Math.min(...r.map(D=>D.y)),a=Math.max(...r.map(D=>D.x+D.w)),l=Math.max(...r.map(D=>D.y+D.h)),c=a-s+2,v=l-o+2,m=(D,P)=>P*c+D,u=(D,P)=>({x:D-s+1,y:P-o+1}),p=new Set;for(const D of r)for(let P=0;P<D.h;P++)for(let U=0;U<D.w;U++){const G=u(D.x+U,D.y+P);p.add(m(G.x,G.y))}const h=[];for(const D of r){for(let P=D.x+2;P<=D.x+D.w-3;P++){const U=[];for(let G=D.y;G<D.y+D.h;G++)U.push(u(P,G));h.push(U)}for(let P=D.y+2;P<=D.y+D.h-3;P++){const U=[];for(let G=D.x;G<D.x+D.w;G++)U.push(u(G,P));h.push(U)}}for(let D=h.length-1;D>0;D--){const P=Math.floor(t()*(D+1));[h[D],h[P]]=[h[P],h[D]]}let x=null,g=[];for(const D of h){const P=new Set(D.map(I=>m(I.x,I.y))),U=new Set([...p].filter(I=>!P.has(I))),G=C2(U,c,v);if(!(G.length!==2||G[0]<_0||G[1]<_0)){x=U,g=D;break}}if(!x)return ih(t);const d=g[1+Math.floor(t()*(g.length-2))],f=new Set(x);f.add(m(d.x,d.y));const _=[];for(const D of f)_.push({x:D%c,y:Math.floor(D/c)});const y=[],w=new Set;for(let D=0;D<v;D++)for(let P=0;P<c;P++){if(f.has(m(P,D)))continue;let U=!1;for(let G=-1;G<=1&&!U;G++)for(let I=-1;I<=1&&!U;I++)(I||G)&&f.has(m(P+I,D+G))&&(U=!0);U&&(y.push({x:P,y:D}),w.add(m(P,D)))}const E=[];for(const D of y){const P=xr.filter(([K,ie])=>f.has(m(D.x+K,D.y+ie)));if(P.length!==1)continue;const[U,G]=P[0],I=D.x-U,X=D.y-G;if(I<0||X<0||I>=c||X>=v)continue;const V=m(I,X);f.has(V)||w.has(V)||E.push(D)}if(E.length===0)return ih(t);const S=E[Math.floor(t()*E.length)],M=xr.find(([D,P])=>f.has(m(S.x+D,S.y+P))),C={x:S.x+M[0],y:S.y+M[1]},T=[],L=D=>D.x===0||D.y===0||D.x===c-1||D.y===v-1;for(const D of y)!L(D)||Math.abs(D.x-S.x)+Math.abs(D.y-S.y)<2||xr.filter(([P,U])=>f.has(m(D.x+P,D.y+U))).length===1&&(D.x+D.y)%3===0&&t()<.8&&T.push(D);const N=b2(c,f,w,S,C,d);return{shape:n,w:c,h:v,rooms:r.map(D=>{const P=u(D.x,D.y);return{x:P.x,y:P.y,w:D.w,h:D.h}}),floor:_,walls:y,door:S,innerDoor:d,inside:C,windows:T,furniture:N}}function b2(t,e,n,i,r,s){const o=(M,C)=>C*t+M,a=M=>({x:M%t,y:Math.floor(M/t)}),l=o(s.x,s.y),c=o(r.x,r.y),v=new Set,m=[c];for(v.add(c);m.length;){const M=m.pop(),{x:C,y:T}=a(M);for(const[L,N]of xr){const D=o(C+L,T+N);D===l||!e.has(D)||v.has(D)||(v.add(D),m.push(D))}}const u=(M,C)=>{const T=a(M);return Math.abs(T.x-C.x)+Math.abs(T.y-C.y)},p=M=>M!==l&&u(M,s)>1&&u(M,i)>1,h=M=>{const{x:C,y:T}=a(M);for(const[L,N]of xr)if(n.has(o(C+L,T+N)))return Math.atan2(-L,-N);return null},x=new Set,g=new Set,d=(M,C=-1)=>{const T=new Set([c]),L=[c];for(;L.length;){const N=L.pop(),{x:D,y:P}=a(N);for(const[U,G]of xr){const I=o(D+U,P+G);!e.has(I)||T.has(I)||x.has(I)||I===M||I===C||(T.add(I),L.push(I))}}for(const N of e)if(!x.has(N)&&N!==M&&N!==C&&!T.has(N))return!1;return!0},f=[],_=(M,C,T,L)=>{for(const N of C){if(g.has(N)||!p(N))continue;const D=L(N);if(D!==null&&d(N))return g.add(N),x.add(N),f.push({...a(N),kind:M,yaw:D}),N}return-1},y=[...e].filter(M=>!v.has(M)&&M!==l),w=[...v].filter(M=>M!==c),E=M=>(C,T)=>u(T,M)-u(C,M);y.sort(E(s));for(const M of y){if(!p(M))continue;const C=h(M);if(C===null)continue;const T=a(M),L=o(T.x+Math.round(Math.sin(C)),T.y+Math.round(Math.cos(C)));if(!(!y.includes(L)||!p(L)||!d(M,L))){g.add(M).add(L),x.add(M).add(L),f.push({...T,kind:"bed",yaw:C});break}}_("chest",y,!0,h),w.sort((M,C)=>(h(M)===null?0:1)-(h(C)===null?0:1)||E(i)(M,C));const S=_("table",w,!0,()=>0);if(S>=0){const M=a(S),C=xr.map(([T,L])=>o(M.x+T,M.y+L)).filter(T=>e.has(T));_("chair",C,!0,T=>{const L=a(T);return Math.atan2(M.x-L.x,M.y-L.y)})}return f}function C2(t,e,n){const i=[],r=new Set;for(const s of t){if(r.has(s))continue;r.add(s);const o=[s];let a=0;for(;o.length;){const l=o.pop();a++;const c=l%e,v=Math.floor(l/e);for(const[m,u]of xr){const p=c+m,h=v+u;if(p<0||h<0||p>=e||h>=n)continue;const x=h*e+p;t.has(x)&&!r.has(x)&&(r.add(x),o.push(x))}}i.push(a)}return i}function R2(t,e,n,i,r){const{cols:s,n:o}=t;function a(f,_,y){if(f<1||_<1||f+y.w>=o||_+y.h>=o)return!1;let w=1/0,E=-1/0;const S=(C,T)=>{const L=ot(f+C,_+T),N=s[L];return N.ground!=="grass"&&N.ground!=="dirt"&&N.ground!=="sand"||e.solidTree(L)||e.itemAt(L)||e.houseCells[L]||e.penCells[L]||e.plots.has(L)||e.farmMarks.has(L)||e.levelMarks.has(L)||e.fireCells.has(L)||e.torchCells.has(L)||e.pathMarks.has(L)||e.torchMarks.has(L)?!1:(w=Math.min(w,N.h),E=Math.max(E,N.h),!0)};for(const C of y.floor)if(!S(C.x,C.y))return!1;for(const C of y.walls)if(!S(C.x,C.y))return!1;const M=ot(f+2*y.door.x-y.inside.x,_+2*y.door.y-y.inside.y);return e.blocked(M)||e.houseCells[M]?!1:E-w<=1}function l(f){const _=ih(),y={ox:0,oy:0,ok:!1};if(e.search(f.cur,I=>{const X=I%o-_.door.x,V=(I/o|0)-_.door.y;return a(X,V,_)?(Object.assign(y,{ox:X,oy:V,ok:!0}),!0):!1},6e3),!y.ok)return null;const{ox:w,oy:E}=y,S=(I,X)=>ot(w+I,E+X),M=e.houses.length;let C=1/0;for(const I of[..._.floor,..._.walls]){const X=S(I.x,I.y);C=Math.min(C,s[X].h),e.houseCells[X]=M+1}const T=I=>I.x===_.door.x&&I.y===_.door.y,L=I=>I.x===0||I.y===0||I.x===_.w-1||I.y===_.h-1,N=I=>_.windows.some(X=>X.x===I.x&&X.y===I.y),D=_.floor.map(I=>({i:S(I.x,I.y),kind:"floor",row:0,room:0,cost:1}));for(let I=0;I<hn;I++)for(const X of[!0,!1])for(const V of _.walls)T(V)||L(V)!==X||D.push({i:S(V.x,V.y),kind:I===hn-1&&N(V)?"window":"wall",row:I,room:0,cost:1});const P=S(_.door.x,_.door.y);D.push({i:P,kind:"door",row:0,room:0,cost:BC});const U=S(_.inside.x,_.inside.y);_.rooms.forEach((I,X)=>D.push({i:U,kind:"roof",row:0,room:X,cost:Dx}));const G={id:M,owner:f.id,residents:[f.id],ox:w,oy:E,plan:_,base:C,steps:D,next:0,finished:!1,expanding:!1,expanded:!1,raising:!1,storeys:null,last:-1,furnIdx:0,furnished:!1,floor:new Set(_.floor.map(I=>S(I.x,I.y))),doorCell:P,insideCell:U,outsideCell:S(2*_.door.x-_.inside.x,2*_.door.y-_.inside.y),beds:[],torch:!1,farm:!1,road:!1,lastBirth:-1/0};return e.houses.push(G),n.addHouse(G),t.event(F(`${f.name} escolheu um lugar para a casa.`,`${f.name} picked a spot for the house.`),"info"),G}function c(f,_){const y=s[_.i];f.last=_.i;const w=f.storeys;if(_.kind==="stair"&&w){_.level||e.furnCells.add(_.i),n.addStair(f,_.i,w.landing,_.level??0);return}if(_.kind==="slab"&&w){n.addSlab(f,_.level,[...w.floor,...w.walls].filter(E=>E!==w.stair)),n.raiseRoofs(f,_.level+1);return}if(_.kind==="bed"&&_.bed){const[E,S]=_.bed.cells,M=(t.cellX(E)+t.cellX(S))/2,C=(t.cellZ(E)+t.cellZ(S))/2,T=_.bed.yaw;f.beds.push({cells:_.bed.cells,x:M+Math.sin(T)*.85,y:Kr(f.base,_.level),z:C+Math.cos(T)*.85,yaw:T,level:_.level}),n.addFurniture(f,{x:0,y:0,kind:"bed",yaw:T},_.bed.cells,_.level);return}_.kind==="open"&&(e.wallCells.delete(_.i),n.removeWall(_.i),f.floor.add(_.i)),(_.kind==="floor"||_.kind==="open"||_.kind==="door"||(_.kind==="wall"||_.kind==="window")&&_.row===0)&&(y.h=f.base,(_.kind==="floor"||_.kind==="open")&&(y.ground="wood"),n.refreshColumn(_.i)),_.kind==="wall"||_.kind==="window"?(_.row===0&&e.wallCells.add(_.i),n.addWall(f,_.i,_.row,_.kind==="window")):_.kind==="door"?n.addDoor(f):_.kind==="roof"&&n.addRoof(f,_.room)}function v(f,_){if(f.finished=!0,f.raising){f.raising=!1,e.stats.storeys++,t.event(F(`${_.name} terminou o ${f.storeys.levels}º andar. Cabem mais 2 humanos na vila.`,`${_.name} finished floor ${f.storeys.levels}. 2 more humans fit in the village.`),"good");return}if(f.expanding){f.expanding=!1,f.expanded=!0,f.furnished=!1,e.stats.expanded++,t.event(F(`${_.name} terminou o quarto novo da casa.`,`${_.name} finished the new room of the house.`),"good");return}e.stats.houses++,t.event(F(`A casa de ${_.name} ficou pronta! Cabem mais 2 humanos na clareira.`,`${_.name}'s house is ready! 2 more humans fit in the clearing.`),"good")}const m=f=>`${f.kind==="window"?"wall":f.kind}:${f.row}:${f.level??0}`,u=(f,_)=>Math.abs(f%o-_%o)+Math.abs((f/o|0)-(_/o|0));function p(f,_){const y=m(f.steps[f.next]),w=f.last>=0?f.last:_.cur;let E=f.next,S=u(f.steps[f.next].i,w);for(let M=f.next+1;M<f.steps.length&&m(f.steps[M])===y&&S>1;M++){const C=u(f.steps[M].i,w);C<S&&(E=M,S=C)}E!==f.next&&([f.steps[f.next],f.steps[E]]=[f.steps[E],f.steps[f.next]])}function h(f){var P;if(!f.house){if(f.siteT>0)return null;if(f.house=l(f),!f.house)return f.siteT=30,null}const _=f.house;if(_.finished)return null;p(_,f);const y=_.steps[_.next];if(f.inv.wood<y.cost)return i.acquire(f,"wood");const w=r.upstairs(y),E=y.kind==="wall"||y.kind==="window"||y.kind==="stair",S=U=>e.adj(U,G=>G===y.i)>=0,M=((P=_.storeys)==null?void 0:P.landing)??-1,C=w?e.search(f.cur,U=>U===M):e.search(f.cur,E?U=>U!==y.i&&S(U):U=>U===y.i||S(U));if(!C)return _.next++,_.next>=_.steps.length&&v(_,f),null;const T=y.kind==="open"?F("Abrindo a passagem","Opening the passage"):y.kind==="roof"?F("Pondo o telhado","Putting on the roof"):y.kind==="door"?F("Pondo a porta","Hanging the door"):y.kind==="floor"?F("Assentando o piso","Laying the floor"):y.kind==="stair"?F("Fazendo a escada","Building the stairs"):y.kind==="slab"?F("Assentando o piso do andar","Laying the upper floor"):y.kind==="bed"?F("Montando a cama","Assembling the bed"):F("Erguendo as paredes","Raising the walls"),L=_.expanding?F("Ampliando: ","Expanding: "):_.raising?F(`${_.storeys.levels}º andar: `,`Floor ${_.storeys.levels}: `):"",N=y.level??0,D=w?[i.act({anim:"walk",dur:.5*N,at:r.climbAt(_,N),status:F("Subindo a escada","Climbing the stairs")})]:[];return i.newJob([i.walk(C,F("Indo construir a casa","Going to build the house")),...D,i.act({anim:"build",dur:y.kind==="roof"||y.kind==="slab"?e0*4:y.kind==="bed"||y.kind==="stair"?2:e0,hold:"plank",face:y.i,at:w?r.standAt(_,y):void 0,status:`${L}${T} (${_.next+1}/${_.steps.length})`,start:U=>U.inv.wood>=y.cost&&!(E&&!w&&y.row%hn===0&&e.humanOn(y.i,U))?void 0:!1,done:U=>{_.steps[_.next]===y&&(U.inv.wood-=y.cost,c(_,y),_.next++,_.next>=_.steps.length&&v(_,U),U.thinkT=0)}})])}function x(f,_){const y=ot(f.ox+_.x,f.oy+_.y);return _.kind!=="bed"?[y]:[y,ot(f.ox+_.x+Math.round(Math.sin(_.yaw)),f.oy+_.y+Math.round(Math.cos(_.yaw)))]}function g(f){const _=f.house;if(!_||!_.finished||_.furnished)return null;const y=_.plan.furniture[_.furnIdx];if(!y)return _.furnished=!0,null;const w=Lx[y.kind];if(f.inv.wood<w)return i.acquire(f,"wood");const E=x(_,y),S=e.search(f.cur,C=>!E.includes(C)&&e.adj(C,T=>E.includes(T))>=0);if(!S)return _.furnIdx++,null;const M=zC[y.kind];return i.newJob([i.walk(S,F(`Indo montar ${y.kind==="chest"?"o":"a"} ${M}`,`Going to build the ${M}`)),i.act({anim:"build",dur:2,hold:"plank",face:E[0],status:F(`Montando ${y.kind==="chest"?"o":"a"} ${M}`,`Building the ${M}`),start:C=>C.inv.wood>=w&&!E.some(T=>e.humanOn(T,C))?void 0:!1,done:C=>{if(_.plan.furniture[_.furnIdx]===y){C.inv.wood-=w;for(const T of E)e.furnCells.add(T),s[T].h=_.base;if(y.kind==="bed"){const T=(t.cellX(E[0])+t.cellX(E[1]))/2,L=(t.cellZ(E[0])+t.cellZ(E[1]))/2;_.beds.push({cells:E,x:T+Math.sin(y.yaw)*.85,y:_.base,z:L+Math.cos(y.yaw)*.85,yaw:y.yaw,level:0})}n.addFurniture(_,y,E),_.furnIdx++,_.furnIdx>=_.plan.furniture.length&&(_.furnished=!0,_.expanded?t.event(F(`${C.name} montou a cama do quarto novo.`,`${C.name} built the bed for the new room.`),"good"):(e.stats.furnished++,t.event(F(`${C.name} mobiliou a casa.`,`${C.name} furnished the house.`),"good")))}}})])}function d(f){if(f.torch)return;f.torch=!0;const _=f.outsideCell;for(const y of[_+1,_-1,_+o,_-o])if(!(y<0||y>=t.N||e.isDoorCell(y)||!e.torchOk(y)||e.houseCells[y])){e.torchMarks.add(y),e.marksVersion++;return}}return{houseJob:h,furnishJob:g,markDoorTorch:d,placeStep:c}}function P2(t,e,n,i){const{n:r}=t,s=m=>m.bornAt>=0,o=(m,u)=>Math.max(Math.abs(m%r-u%r),Math.abs((m/r|0)-(u/r|0)));function a(){for(const m of e.houses){const u=m.residents.map(h=>e.humans.find(x=>x.id===h)).filter(h=>!!h&&h.alive&&!s(h));if(u.length<2||m.beds.length<2||m.expanding||t.time.sim-m.lastBirth<dR||e.aliveCount()>=e.popCap()||u.some(h=>h.hunger<25||h.health<60)||Math.random()>.6)continue;m.lastBirth=t.time.sim;const p=i.bear(m,u);e.stats.births++,t.event(F(`${u[0].name} e ${u[1].name} tiveram um filho: ${p.name}!`,`${u[0].name} and ${u[1].name} had a child: ${p.name}!`),"good")}}function l(){for(const m of e.humans)m.alive&&s(m)&&t.time.sim-m.bornAt>=uR&&i.grow(m)}function c(m){var g;if(n.sleepy(m))return n.sleepJob(m);if(m.hunger<50){const d=n.eatBest(m,!0);return d||n.newJob([n.act({anim:"sit",dur:4,status:F("Com fome, esperando comida","Hungry, waiting for food")})])}const u=((g=m.house)==null?void 0:g.outsideCell)??m.cur;let p=0;const h=e.search(m.cur,d=>d!==m.cur&&o(d,u)<=5&&++p>3&&Math.random()<.15,300),x=F("Brincando","Playing");return h?n.newJob([n.walk(h,x),n.act({anim:Math.random()<.5?"sit":"idle",dur:2+Math.random()*4,status:x})]):n.newJob([n.act({anim:"idle",dur:3,status:x})])}function v(m){const u=e.humans.find(x=>x.alive&&s(x)&&x.parents.includes(m.id)&&x.hunger<55&&n.foodCount(x)===0&&!e.reserved.has(`feed:${x.id}`));if(!u)return null;const p=["cooked","veg","egg","fish"].find(x=>m.inv[x]>0);if(!p)return null;const h=e.search(m.cur,x=>o(x,u.cur)<=1,5e3);return h?n.newJob([n.walk(h,F(`Levando comida para ${u.name}`,`Taking food to ${u.name}`)),n.act({anim:"gather",dur:1,hold:p,face:u.cur,status:F(`Dando comida para ${u.name}`,`Feeding ${u.name}`),start:x=>u.alive&&o(x.cur,u.cur)<=2&&x.inv[p]>0?void 0:!1,done:x=>{const g=Math.min(2,x.inv[p]);x.inv[p]-=g,n.give(u,p,g)}})],[`feed:${u.id}`]):null}return{dawn:a,update:l,childThink:c,feedJob:v,isChild:s}}function L2(t,e,n,i){const{cols:r,n:s}=t,o=()=>e.plotsVersion++,a=y=>t.time.sim-y.wetAt<Nx,l=y=>{const w=r[y].ground;return(w==="grass"||w==="dirt")&&!e.solidTree(y)&&!e.houseCells[y]&&!e.penCells[y]&&!e.fireCells.has(y)&&!e.torchCells.has(y)};let c=0;function v(y){if(c+=y,c<1)return;let w=!1;for(const E of e.plots.values())E.state==="growing"&&(E.t=Math.min(1,E.t+c/rR*(a(E)?1:sR)),E.t>=1&&(E.state="ripe"),w=!0);c=0,w&&o()}function m(y,w){let E=-1;const S=e.search(y.cur,M=>(E=w(M)?M:e.adj(M,w))>=0,6e3);return S?{path:S,target:E}:null}function u(y){return i.act({anim:"gather",dur:1,face:y,status:F("Plantando sementes","Planting seeds"),trade:"agricultor",done:()=>{const w=e.plots.get(y);!w||w.state!=="empty"||(w.state="growing",w.t=0,o())}})}function p(y){if(y.inv.veg>$n.veg-r0)return null;const w=m(y,S=>{var M;return((M=e.plots.get(S))==null?void 0:M.state)==="ripe"&&!e.reserved.has(`plot:${S}`)});if(!w)return null;const E=w.target;return i.newJob([i.walk(w.path,F("Indo colher legumes","Going to harvest vegetables")),i.act({anim:"gather",dur:1.2,hold:"veg",face:E,status:F("Colhendo legumes","Harvesting vegetables"),trade:"agricultor",start:()=>{var S;return((S=e.plots.get(E))==null?void 0:S.state)==="ripe"?void 0:!1},done:S=>{const M=e.plots.get(E);M.state="empty",M.t=0,o(),i.give(S,"veg",r0),e.stats.harvests++||t.event(F(`${S.name} colheu os primeiros legumes da roça.`,`${S.name} harvested the first vegetables from the field.`),"good"),S.job.steps.unshift(u(E))}})],[`plot:${E}`])}function h(y){const w=m(y,E=>{var S;return((S=e.plots.get(E))==null?void 0:S.state)==="empty"&&!e.reserved.has(`plot:${E}`)});return w?i.newJob([i.walk(w.path,F("Indo plantar","Going to plant")),u(w.target)],[`plot:${w.target}`]):null}const x=y=>{const w=e.plots.get(y);return!!w&&w.state==="growing"&&!a(w)&&!e.reserved.has(`plot:${y}`)};function g(y){let w=!1;for(const[M]of e.plots)x(M)&&(w=!0);if(!w)return null;if(!y.tools.bucket)return i.needTool(y,"bucket");if(y.water<=0){let M=-1;const C=e.search(y.cur,L=>(M=e.adj(L,N=>r[N].ground==="water"&&!e.bridgeCells.has(N)))>=0,8e3);if(!C)return null;const T=M;return i.newJob([i.walk(C,F("Indo encher o balde","Going to fill the bucket")),i.act({anim:"cook",dur:1.5,hold:"bucket",face:T,status:F("Enchendo o balde","Filling the bucket"),done:L=>void(L.water=oR)})])}const E=m(y,x);if(!E)return null;const S=E.target;return i.newJob([i.walk(E.path,F("Indo regar a roça","Going to water the field")),i.act({anim:"cook",dur:1.2,hold:"bucket",face:S,status:F("Regando a roça","Watering the field"),trade:"agricultor",start:M=>M.water>0?void 0:!1,done:M=>{const C=e.plots.get(S);C&&(C.wetAt=t.time.sim,M.water--,o())}})],[`plot:${S}`])}function d(y){if(!e.farmMarks.size)return null;if(!y.tools.hoe)return i.needTool(y,"hoe");const w=m(y,S=>e.farmMarks.has(S)&&!e.reserved.has(`till:${S}`));if(!w)return null;const E=w.target;return i.newJob([i.walk(w.path,F("Indo arar a terra","Going to till the soil")),i.act({anim:"mine",dur:2,hold:"hoe",face:E,status:F("Arando a terra","Tilling the soil"),trade:"agricultor",start:()=>e.farmMarks.has(E)&&l(E)?void 0:!1,done:S=>{e.farmMarks.delete(E),i.marks();const M=e.itemAt(E);M&&(e.gone.add(E),n.hideItem(E),i.give(S,M,1)),r[E].ground="soil",n.refreshColumn(E),e.plots.set(E,{state:"empty",t:0,wetAt:-1/0}),o()}})],[`till:${E}`])}function f(y){return p(y)??h(y)??g(y)??d(y)}function _(y,w){if(y.farm)return;y.farm=!0;const E=M=>{const C=M%s,T=M/s|0;if(C+2>=s||T+1>=s)return null;const L=[];for(let N=0;N<2;N++)for(let D=0;D<3;D++)L.push(M+N*s+D);return L.every(N=>e.tillOk(N)&&Math.abs(r[N].h-r[M].h)<=1)?L:null};let S=null;if(e.search(y.outsideCell,M=>M!==y.outsideCell&&!!(S=E(M)),2e3),!!S){for(const M of S)e.farmMarks.add(M);i.marks(),t.event(F(`${w.name} marcou uma roça perto de casa.`,`${w.name} marked out a field near home.`),"info")}}return{update:v,workJob:f,harvestJob:p,markForHouse:_}}const Ap=[[1,0],[-1,0],[0,1],[0,-1]],D2=[[3,3],[3,4],[4,3],[4,4]],Dt=(t,e)=>`${t},${e}`;function N2(t,e,n=Math.random){const i=new Set(t.floor.map(c=>Dt(c.x,c.y))),r=new Set(t.walls.map(c=>Dt(c.x,c.y))),s=new Set(t.furniture.map(c=>Dt(c.x,c.y)));for(const c of t.furniture)c.kind==="bed"&&s.add(Dt(c.x+Math.round(Math.sin(c.yaw)),c.y+Math.round(Math.cos(c.yaw))));const o={x:2*t.door.x-t.inside.x,y:2*t.door.y-t.inside.y},a=[];for(const[c,v]of D2)for(let m=-v-1;m<=t.h+1;m++)for(let u=-c-1;u<=t.w+1;u++){const p=l(u,m,c,v);p&&a.push(p)}if(!a.length)return null;return a[Math.floor(n()*a.length)];function l(c,v,m,u){const p=[];for(let M=v;M<v+u;M++)for(let C=c;C<c+m;C++)p.push({x:C,y:M});const h=new Set(p.map(M=>Dt(M.x,M.y)));for(const M of p)if(i.has(Dt(M.x,M.y))||r.has(Dt(M.x,M.y))||!e(M.x,M.y))return null;const x=[];for(let M=v-1;M<=v+u;M++)for(let C=c-1;C<=c+m;C++)h.has(Dt(C,M))||x.push({x:C,y:M});for(const M of x)if(i.has(Dt(M.x,M.y)))return null;for(const M of[...p,...x])if(M.x===o.x&&M.y===o.y)return null;const d=[{cells:Dl(v,u).map(M=>({x:c-1,y:M})),dx:-1,dy:0},{cells:Dl(v,u).map(M=>({x:c+m,y:M})),dx:1,dy:0},{cells:Dl(c,m).map(M=>({x:M,y:v-1})),dx:0,dy:-1},{cells:Dl(c,m).map(M=>({x:M,y:v+u})),dx:0,dy:1}].find(M=>M.cells.every(C=>r.has(Dt(C.x,C.y))));if(!d)return null;const f=d.cells[Math.floor(d.cells.length/2)],_=Dt(f.x+d.dx,f.y+d.dy);if(!i.has(_)||s.has(_)||f.x===t.door.x&&f.y===t.door.y||f.x===t.innerDoor.x&&f.y===t.innerDoor.y)return null;const y=x.filter(M=>!r.has(Dt(M.x,M.y)));for(const M of y)if(!e(M.x,M.y))return null;const w={x:f.x-d.dx,y:f.y-d.dy},E=I2(p,h,x,f,w);if(!E)return null;const S=y.filter((M,C)=>C%2===0&&Ap.filter(([T,L])=>h.has(Dt(M.x+T,M.y+L))).length===1);return{room:{x:c,y:v,w:m,h:u},floor:p,walls:y,windows:S,opening:f,bed:E}}}function Dl(t,e){return Array.from({length:e},(n,i)=>t+i)}function I2(t,e,n,i,r){const s=new Set(n.map(a=>Dt(a.x,a.y))),o=[...t].sort((a,l)=>fd(l,i)-fd(a,i));for(const a of o)if(!(fd(a,i)<=1||a.x===r.x&&a.y===r.y))for(const[l,c]of Ap){if(!s.has(Dt(a.x+l,a.y+c))||a.x+l===i.x&&a.y+c===i.y)continue;const v=Math.atan2(-l,-c),m={x:a.x+Math.round(Math.sin(v)),y:a.y+Math.round(Math.cos(v))};if(!(!e.has(Dt(m.x,m.y))||m.x===r.x&&m.y===r.y)&&U2(t,new Set([Dt(a.x,a.y),Dt(m.x,m.y)]),r))return{x:a.x,y:a.y,kind:"bed",yaw:v}}return null}function fd(t,e){return Math.abs(t.x-e.x)+Math.abs(t.y-e.y)}function U2(t,e,n){const i=new Set(t.map(o=>Dt(o.x,o.y)).filter(o=>!e.has(o))),r=new Set([Dt(n.x,n.y)]),s=[n];for(;s.length;){const o=s.pop();for(const[a,l]of Ap){const c=Dt(o.x+a,o.y+l);!i.has(c)||r.has(c)||(r.add(c),s.push({x:o.x+a,y:o.y+l}))}}return r.size===i.size}function k2(t,e){const{cols:n,n:i}=t,r=a=>a.residents.filter(l=>e.humans.some(c=>c.id===l&&c.alive&&!c.gone));function s(a){if(a.house||a.visitor||a.bornAt>=0)return!1;let l=null,c=1/0;for(const p of e.houses){if(!p.finished||!p.furnished||p.expanding||r(p).length>=Math.max(2,p.beds.length))continue;const h=Math.abs(p.doorCell%i-a.cur%i)+Math.abs((p.doorCell/i|0)-(a.cur/i|0));h<c&&(c=h,l=p)}if(!l)return!1;const v=l,m=r(v);v.residents=[...m,a.id],a.house=v;const u=e.humans.find(p=>p.id===m[0]);return e.stats.shared++,t.event(u?F(`${a.name} foi morar com ${u.name}.`,`${a.name} moved in with ${u.name}.`):F(`${a.name} se mudou para uma casa vazia.`,`${a.name} moved into an empty house.`),"good"),!v.expanded&&v.beds.length<2&&o(v,u??a),!0}function o(a,l){const c=(x,g)=>{const d=a.ox+x,f=a.oy+g;if(d<1||f<1||d>=i-1||f>=i-1)return!1;const _=ot(d,f),y=n[_];return y.ground!=="grass"&&y.ground!=="dirt"&&y.ground!=="sand"&&y.ground!=="path"||Math.abs(y.h-a.base)>1||e.solidTree(_)||e.itemAt(_)||e.isDoorCell(_)?!1:!e.houseCells[_]&&!e.penCells[_]&&!e.plots.has(_)&&!e.farmMarks.has(_)&&!e.fireCells.has(_)&&!e.torchCells.has(_)&&!e.levelMarks.has(_)},v=N2(a.plan,c);if(!v){t.event(F(`Não há espaço para ampliar a casa de ${l.name}.`,`There's no room to expand ${l.name}'s house.`),"info"),a.expanded=!0;return}const m=(x,g)=>ot(a.ox+x,a.oy+g),u=a.plan.rooms.length;a.plan.rooms.push(v.room);for(const x of[...v.floor,...v.walls])e.houseCells[m(x.x,x.y)]=a.id+1;for(const x of v.floor)a.floor.add(m(x.x,x.y));const p=[{i:m(v.opening.x,v.opening.y),kind:"open",row:0,room:u,cost:1}];for(const x of v.floor)p.push({i:m(x.x,x.y),kind:"floor",row:0,room:u,cost:1});const h=x=>v.windows.some(g=>g.x===x.x&&g.y===x.y);for(let x=0;x<hn;x++)for(const g of v.walls)p.push({i:m(g.x,g.y),kind:x===hn-1&&h(g)?"window":"wall",row:x,room:u,cost:1});p.push({i:a.insideCell,kind:"roof",row:0,room:u,cost:Dx}),a.next=a.steps.length,a.steps.push(...p),a.plan.furniture.push(v.bed),a.finished=!1,a.expanding=!0,t.event(F(`A casa de ${l.name} vai ganhar um quarto novo.`,`${l.name}'s house will get a new room.`),"info")}return{tryJoin:s,aliveResidents:r}}function F2(t,e,n,i){const{cols:r,n:s}=t;let o=0;const a=h=>e.penCells[h]?e.pens.find(x=>x.id===e.penCells[h]-1)??null:null;function l(h){if(h<0)return null;const x=h%s-2,g=(h/s|0)-2;if(x<1||g<1||x+Si>=s||g+Si>=s)return null;let d=1/0,f=-1/0;for(let w=g;w<g+Si;w++)for(let E=x;E<x+Si;E++){const S=w*s+E;if(!e.freeGround(S)||e.isDoorCell(S))return null;d=Math.min(d,r[S].h),f=Math.max(f,r[S].h)}if(f-d>1)return null;const _=2,y=[[x+_,g,0,-1],[x+_,g+Si-1,0,1],[x,g+_,-1,0],[x+Si-1,g+_,1,0]];for(const[w,E,S,M]of y){const C=(E+M)*s+w+S;if(!e.blocked(C)&&!e.houseCells[C]&&!e.penCells[C])return{x0:x,y0:g,gate:E*s+w}}return null}function c(h){const x=l(h);if(!x)return null;const g={id:o++,x0:x.x0,y0:x.y0,interior:new Set,fence:[],gate:x.gate,built:new Set,gateBuilt:!1,finished:!1,eggs:0,animals:0};for(let d=x.y0;d<x.y0+Si;d++)for(let f=x.x0;f<x.x0+Si;f++){const _=d*s+f;e.penCells[_]=g.id+1,f===x.x0||d===x.y0||f===x.x0+Si-1||d===x.y0+Si-1?_!==x.gate&&g.fence.push(_):g.interior.add(_)}return e.pens.push(g),i.marks(),g}function v(h){const x=a(h);if(!x||x.built.size||x.gateBuilt)return!1;for(const g of[...x.interior,...x.fence,x.gate])e.penCells[g]=0;return e.pens.splice(e.pens.indexOf(x),1),i.marks(),!0}const m=h=>{const x=a(h);return!x||x.finished||e.reserved.has(`fence:${h}`)?!1:h===x.gate?x.built.size===x.fence.length&&!x.gateBuilt:x.fence.includes(h)&&!x.built.has(h)};function u(h){if(!e.pens.some(w=>!w.finished))return null;if(h.inv.wood<Pt.gate.wood)return i.acquire(h,"wood");let x=-1;const g=e.search(h.cur,w=>!m(w)&&(x=e.adj(w,m))>=0,8e3);if(!g)return null;const d=x,f=a(d),_=d===f.gate,y=_?Pt.gate:Pt.fence;return i.newJob([i.walk(g,_?F("Indo pôr a porteira","Going to put up the gate"):F("Indo fazer a cerca","Going to build the fence")),i.act({anim:"build",dur:_?2:1,hold:"plank",face:d,status:_?F("Pondo a porteira","Putting up the gate"):F("Fincando a cerca","Setting fence posts"),trade:"pastor",start:w=>i.has(w,y)&&!e.humanOn(d,w)&&!e.animals.some(E=>E.cell===d&&E.state==="wild")?void 0:!1,done:w=>{e.pens.includes(f)&&(i.pay(w,y),_?(f.gateBuilt=!0,f.finished=!0,n.addFence(f,d,!0),e.stats.pens++,t.event(F(`${w.name} terminou um cercado. Agora dá para domesticar galinhas.`,`${w.name} finished a pen. Chickens can be tamed now.`),"good")):(f.built.add(d),e.fenceCells.add(d),n.addFence(f,d,!1)),i.marks())}})],[`fence:${d}`])}function p(h,x){if(e.pens.length)return;const g=h.outsideCell%s,d=h.outsideCell/s|0;let f=-1;e.search(h.outsideCell,_=>Math.max(Math.abs(_%s-g),Math.abs((_/s|0)-d))>=4&&!!l(_)&&(f=_)>=0,3e3),!(f<0||!c(f))&&t.event(F(`${x.name} marcou um cercado para criar galinhas.`,`${x.name} marked out a pen to raise chickens.`),"info")}return{fits:l,place:c,remove:v,fenceJob:u,autoPen:p,penOf:a}}const x0=[[1,0],[-1,0],[0,1],[0,-1]];function O2(t,e){const n=t*t,i=new Int32Array(n),r=new Uint32Array(n),s=new Int32Array(n);let o=0;return{search(a,l,c=n){o++;let v=0,m=0;for(s[m++]=a,r[a]=o;v<m&&v<c;){const u=s[v++];if(l(u)){const x=[];for(let g=u;g!==a;g=i[g])x.push(g);return x.reverse()}const p=u%t,h=u/t|0;for(const[x,g]of x0){const d=p+x,f=h+g;if(d<0||f<0||d>=t||f>=t)continue;const _=f*t+d;r[_]===o||e(_)||(r[_]=o,i[_]=u,s[m++]=_)}}return null},adj(a,l){const c=a%t,v=a/t|0;for(const[m,u]of x0){const p=c+m,h=v+u;if(p<0||h<0||p>=t||h>=t)continue;const x=h*t+p;if(l(x))return x}return-1}}}function z2(t){const{cols:e,N:n}=t,i={humans:[],houses:[],pens:[],animals:[],choppedAt:new Map,fishGone:new Map,gone:new Set,fireCells:new Set,torchCells:new Set,wallCells:new Set,furnCells:new Set,bridgeCells:new Set,fenceCells:new Set,houseCells:new Int32Array(n),penCells:new Int32Array(n),plots:new Map,plotsVersion:0,chopMarks:new Set,mineMarks:new Set,pathMarks:new Set,torchMarks:new Set,farmMarks:new Set,levelMarks:new Map,marksVersion:0,reserved:new Set,stats:{spawned:0,fires:0,fish:0,cooked:0,axes:0,houses:0,pickaxes:0,mined:0,paths:0,bridges:0,torches:0,furnished:0,nights:0,harvests:0,pens:0,tamed:0,eggs:0,shared:0,expanded:0,leveled:0,births:0,visitors:0,roads:0,storeys:0}},r=u=>e[u].deco==="tree"&&!i.choppedAt.has(u),s=u=>e[u].item&&!i.gone.has(u)?e[u].item.kind:null,o=u=>e[u].ground==="water"&&!i.bridgeCells.has(u)||r(u)||i.wallCells.has(u)||i.furnCells.has(u)||i.fenceCells.has(u),a=O2(t.n,o),l=u=>{const p=e[u].ground;return p==="grass"||p==="dirt"||p==="sand"},c=u=>!!i.houseCells[u]||!!i.penCells[u]||i.plots.has(u)||i.farmMarks.has(u)||i.levelMarks.has(u)||i.fireCells.has(u)||i.torchCells.has(u),v=u=>i.houses.some(p=>p.doorCell===u||p.outsideCell===u);return{...i,...a,solidTree:r,itemAt:s,blocked:o,isRock:u=>e[u].ground==="rock",softGround:l,freeGround:u=>l(u)&&!r(u)&&!s(u)&&!c(u)&&!i.pathMarks.has(u)&&!i.torchMarks.has(u),bridgeOk:u=>e[u].ground==="water"&&!i.bridgeCells.has(u),pathOk:u=>l(u)&&!r(u)&&!i.houseCells[u]&&!i.penCells[u]&&!i.fireCells.has(u)&&!i.farmMarks.has(u),torchOk:u=>(e[u].ground!=="water"||i.bridgeCells.has(u))&&!r(u)&&!i.wallCells.has(u)&&!i.furnCells.has(u)&&!i.fireCells.has(u)&&!i.torchCells.has(u)&&!i.penCells[u]&&!i.plots.has(u)&&!v(u),tillOk:u=>{const p=e[u].ground;return(p==="grass"||p==="dirt")&&!r(u)&&!c(u)&&!i.pathMarks.has(u)&&!i.torchMarks.has(u)&&!v(u)},levelOk:u=>(l(u)||e[u].ground==="path")&&!r(u)&&!i.houseCells[u]&&!i.penCells[u]&&!i.plots.has(u)&&!i.farmMarks.has(u)&&!i.fireCells.has(u)&&!i.torchCells.has(u),isDoorCell:v,fishAround:u=>a.adj(u,p=>e[p].fish!==void 0&&!i.fishGone.has(p)),humanOn:(u,p)=>i.humans.some(h=>{var x,g;return h!==p&&h.alive&&(h.cur===u||((g=(x=h.job)==null?void 0:x.steps[0])==null?void 0:g.kind)==="walk"&&h.job.steps[0].path[0]===u)}),canSpawn:u=>!o(u)&&e[u].ground!=="rock",aliveCount:()=>i.humans.filter(u=>u.alive&&!u.visitor).length,popCap:()=>2+2*i.stats.houses+2*i.stats.storeys}}function B2(t,e){const{n}=t,i=[1,-1,n,-n],r=(h,x)=>Math.abs(h%n-x%n)+Math.abs((h/n|0)-(x/n|0)),s=h=>h>=0&&e.houseCells[h]?e.houses[e.houseCells[h]-1]??null:null;function o(h){var x;return!h.finished||!h.furnished||h.expanding||h.raising?F("A casa precisa estar pronta e mobiliada.","The house must be finished and furnished."):(((x=h.storeys)==null?void 0:x.levels)??1)>=sd?F(`O prédio já tem ${sd} andares.`,`The building already has ${sd} floors.`):null}function a(h,x){const g=_=>h.floor.has(_)&&_!==x&&!e.furnCells.has(_);if(!g(h.insideCell))return!1;const d=new Set([h.insideCell]),f=[h.insideCell];for(;f.length;){const _=f.pop();for(const y of i){const w=_+y;g(w)&&!d.has(w)&&(d.add(w),f.push(w))}}for(const _ of h.floor)if(g(_)&&!d.has(_))return!1;return!0}function l(h){const x=[...h.floor],g=[];for(let y=0;y<t.N;y++)e.houseCells[y]===h.id+1&&!h.floor.has(y)&&g.push(y);const d=new Set(g);let f=null,_=-1;for(const y of x)if(!(y===h.insideCell||e.furnCells.has(y)))for(const w of i){const E=y-w;if(!d.has(y+w)||!h.floor.has(E)||e.furnCells.has(E))continue;const S=r(y,h.doorCell);S<=_||!a(h,y)||(f={stair:y,landing:E},_=S)}return f?{levels:1,...f,floor:x,walls:g}:null}function c(h,x){const g=new Set(h.floor),d=new Set(h.walls),f=new Set([h.stair,h.landing]),_=[];for(const w of h.floor)if(!f.has(w))for(const E of i){if(!d.has(w+E))continue;const S=w-E;if(!g.has(S)||f.has(S))continue;const M=E===1?-1:E===-1?1:0,C=E===n?-1:E===-n?1:0;_.push({cells:[w,S],yaw:Math.atan2(M,C),d:r(w,h.stair)});break}if(!_.length)return null;_.sort((w,E)=>E.d-w.d);const y=_[(x-1)%_.length];return{cells:y.cells,yaw:y.yaw}}function v(h){const x=o(h);if(x)return t.event(x,"bad"),!1;if(!h.storeys&&(h.storeys=l(h),!h.storeys))return t.event(F("Não há lugar para a escada nesta casa.","There is no room for a staircase in this house."),"bad"),!1;const g=h.storeys,d=g.levels,f=new Set(g.floor),_=E=>i.filter(S=>f.has(E+S)).length===1&&(E%n+(E/n|0))%3===0,y=[{i:g.stair,kind:"stair",row:0,room:0,cost:GC,level:d-1},{i:g.stair,kind:"slab",row:0,room:0,cost:Math.ceil(g.floor.length/3),level:d}];for(let E=0;E<hn;E++)for(const S of g.walls)y.push({i:S,kind:E===hn-1&&_(S)?"window":"wall",row:d*hn+E,room:0,cost:1,level:d});const w=c(g,d);return w&&y.push({i:w.cells[0],kind:"bed",row:0,room:0,cost:Lx.bed,level:d,bed:w}),g.levels=d+1,h.next=h.steps.length,h.steps.push(...y),h.finished=!1,h.raising=!0,t.event(F(`A casa vai ganhar o ${d+1}º andar.`,`The house will get floor ${d+1}.`),"info"),!0}const m=h=>(h.level??0)>=1;function u(h,x){const g=h.storeys,d=x.level;let f=g.landing;if(x.kind==="slab")f=g.stair;else if(x.kind!=="stair"){const S=new Set(g.floor),M=x.kind==="bed"?x.bed.cells:[x.i];for(const C of M){const T=i.map(L=>C+L).find(L=>S.has(L)&&L!==g.stair&&!M.includes(L));if(T!==void 0){f=T;break}}}const _=t.cellX(f),y=t.cellZ(f),w=t.cellX(x.i)-_,E=t.cellZ(x.i)-y;return{x:_,y:Kr(h.base,d),z:y,yaw:w||E?Math.atan2(w,E):0,lift:0}}function p(h,x){const g=h.storeys,d=t.cellX(g.stair)-t.cellX(g.landing),f=t.cellZ(g.stair)-t.cellZ(g.landing);return{x:t.cellX(g.stair),y:Kr(h.base,x)-hn/2,z:t.cellZ(g.stair),yaw:Math.atan2(d,f),lift:0}}return{houseAt:s,why:o,order:v,upstairs:m,standAt:u,climbAt:p}}const G2=Ri+4;function H2(t,e,n,i){const{cols:r}=t;function s(a,l){return!e.levelOk(a)&&!e.levelMarks.has(a)||r[a].h===l||l<Ri||l>G2?!1:(e.levelMarks.set(a,l),i.marks(),!0)}function o(a){if(!e.levelMarks.size)return null;if(!a.tools.shovel)return i.needTool(a,"shovel");const l=i.has(a,Pt.raise),c=h=>{const x=e.levelMarks.get(h);return x!==void 0&&!e.reserved.has(`level:${h}`)&&(r[h].h>x||l)};let v=-1;const m=e.search(a.cur,h=>(v=e.adj(h,c))>=0,8e3);if(!m)return[...e.levelMarks].some(([x,g])=>r[x].h<g)&&!l?i.acquire(a,"stone"):null;const u=v,p=r[u].h>e.levelMarks.get(u);return i.newJob([i.walk(m,F("Indo nivelar o terreno","Going to level the ground")),i.act({anim:"mine",dur:1.5,hold:"shovel",face:u,status:p?F("Cavando para nivelar","Digging to level"):F("Aterrando para nivelar","Filling in to level"),trade:"pedreiro",start:h=>{const x=e.levelMarks.get(u);if(x===void 0||e.humanOn(u,h)||e.solidTree(u)||r[u].h<x&&!i.has(h,Pt.raise))return!1},done:h=>{const x=e.levelMarks.get(u);if(x===void 0)return;const g=r[u];g.h>x?g.h-=1:g.h<x&&(i.pay(h,Pt.raise),g.h+=1);const d=e.itemAt(u);d&&(e.gone.add(u),n.hideItem(u),i.give(h,d,1)),n.refreshColumn(u),e.stats.leveled++||t.event(F(`${h.name} começou a nivelar o terreno.`,`${h.name} started leveling the ground.`),"good"),g.h===x&&(e.levelMarks.delete(u),i.marks())}})],[`level:${u}`])}return{mark:s,levelJob:o}}const y0=8;function V2(t,e,n){const{cols:i,n:r}=t;let s=!1;function o(l,c){if(l.road)return;l.road=!0;const v=e.houses.filter(d=>d!==l&&d.finished),m=new Set(v.map(d=>d.outsideCell)),u=m.size?d=>m.has(d):d=>!e.fireCells.has(d)&&e.adj(d,f=>e.fireCells.has(f))>=0;if(!m.size&&!e.fireCells.size)return;const p=e.search(l.outsideCell,u,8e3);if(!p)return;let h=0;for(const d of[l.outsideCell,...p])i[d].ground==="path"||e.pathMarks.has(d)||!e.pathOk(d)||(e.pathMarks.add(d),h++);if(!h)return;n.marks(),e.stats.roads++;const x=v.find(d=>d.outsideCell===p[p.length-1]),g=x&&e.humans.find(d=>d.id===x.owner);t.event(g?F(`${c.name} vai ligar a casa à de ${g.name} com um caminho de pedra.`,`${c.name} will connect the house to ${g.name}'s with a stone path.`):F(`${c.name} vai fazer um caminho de pedra até a fogueira.`,`${c.name} will make a stone path to the campfire.`),"info")}function a(l,c){if(s)return;if(e.bridgeCells.size||[...e.pathMarks].some(p=>e.bridgeOk(p))){s=!0;return}let v=null,m=1/0,u=0;if(e.search(l.outsideCell,p=>{if(u++,i[p].ground==="water")return!1;const h=p%r,x=p/r|0;for(const[g,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const f=[];let _=h+g,y=x+d;for(;_>=0&&y>=0&&_<r&&y<r&&i[y*r+_].ground==="water"&&f.length<=y0;)f.push(y*r+_),_+=g,y+=d;if(!f.length||f.length>y0||_<0||y<0||_>=r||y>=r)continue;const w=y*r+_;if(e.blocked(w)||i[w].ground==="rock")continue;const E=f.length*4+u/40;E<m&&(m=E,v=f)}return!1},4e3),s=!0,!!v){for(const p of v)e.pathMarks.add(p);n.marks(),t.event(F(`${c.name} quer uma ponte para atravessar o rio.`,`${c.name} wants a bridge to cross the river.`),"info")}}return{roadFor:o,autoBridge:a}}const S0=[{k:"veg",amount:5,text:"legumes",en:"vegetables"},{k:"cooked",amount:3,text:"peixe assado",en:"grilled fish"},{k:"wood",amount:20,text:"madeira",en:"wood"},{k:"stone",amount:8,text:"pedras",en:"stone"},{k:"egg",amount:4,text:"ovos",en:"eggs"}];function W2(t,e,n,i){const{n:r}=t;let s=.9*Kt;const o=m=>{const u=m%r,p=m/r|0;return u===0||p===0||u===r-1||p===r-1};function a(){if(t.time.sim<s||t.isNight()||t.tod()>.45||!e.fireCells.size||!e.aliveCount()||(s=t.time.sim+fR*(.7+.6*Math.random()),e.humans.some(h=>h.visitor&&h.alive&&!h.gone)))return;const m=[],u=e.fireCells.values().next().value;if(e.search(u,h=>(o(h)&&e.canSpawn(h)&&m.push(h),m.length>=30)),!m.length)return;const p=i.arrive(m[Math.floor(Math.random()*m.length)]);e.stats.visitors++,t.event(F(`Um viajante, ${p.name}, chegou pela borda da clareira.`,`A traveler, ${p.name}, arrived from the edge of the clearing.`),"info")}function l(m){const u=e.search(m.cur,o);return u?n.newJob([n.walk(u,F("Indo embora","Leaving")),n.act({anim:"idle",dur:.2,status:F("Indo embora","Leaving"),done:p=>i.leave(p)})]):null}function c(m){const u=m.visitor;if(m.hunger=Math.max(m.hunger,70),n.sleepy(m))return n.sleepJob(m);if(u.leaving||t.time.sim>u.leaveAt)return u.leaving=!0,l(m)??n.newJob([n.act({anim:"idle",dur:.2,status:F("Indo embora","Leaving"),done:p=>i.leave(p)})]);if(!u.gift){let p=-1;const h=e.search(m.cur,x=>!e.fireCells.has(x)&&(p=e.adj(x,g=>e.fireCells.has(g)))>=0);return h?n.newJob([n.walk(h,F("Visitando a vila","Visiting the village")),n.act({anim:"sit",dur:25,face:p,status:F("Contando histórias na fogueira","Telling stories by the fire"),done:x=>{u.gift=!0,v(x),u.stays&&e.aliveCount()<e.popCap()?i.settle(x):u.leaving=!0}})]):(u.leaving=!0,null)}return n.leisureJob(m)}function v(m){const u=e.humans.filter(g=>g.alive&&!g.visitor&&!g.gone);if(!u.length)return;const p=u.reduce((g,d)=>d.hunger<g.hunger?d:g),h=S0[Math.floor(Math.random()*S0.length)],x=Math.min(h.amount,$n[h.k]-p.inv[h.k]);x<=0||(n.give(p,h.k,x),t.event(F(`${m.name} deu ${x} de ${h.text} para ${p.name}.`,`${m.name} gave ${x} ${h.en} to ${p.name}.`),"good"))}return{update:a,think:c}}const X2=.62,$2=8018490;function Y2(t,e,n){const{cols:i}=t,r=z2(t),s=E2(t,r,e),o=B2(t,r),a=R2(t,r,e,s,o),l=L2(t,r,e,s),c=F2(t,r,e,s),v=T2(t,r,s),m=H2(t,r,e,s),u=V2(t,r,s),p=k2(t,r),h=P2(t,r,s,{bear:S,grow:M}),x=W2(t,r,s,{arrive:C,settle:T,leave:L}),g=A2(t,r,{a:s,b:a,farm:l,pens:c,animals:v,terra:m,village:u,household:p,family:h,storeys:o});let d=1,f=!1,_=!1;function y(){const b=O=>r.humans.filter(W=>W.alive&&!W.visitor&&W.prof===O).length;return hR.reduce((O,W)=>b(W)<b(O)?W:O)}function w(b,O,W){const Y=d++,ue=n(W,O),Q=Cl[(Y-1)%Cl.length]+(Y>Cl.length?` ${Math.ceil(Y/Cl.length)}`:"");ue.group.position.set(t.cellX(b),i[b].h,t.cellZ(b)),t.scene.add(ue.group);const de={id:Y,name:Q,shirt:W,m:ue,cur:b,prog:0,falling:!1,vy:0,fallY:i[b].h,inv:UC(),tools:FC(),water:0,hunger:85,energy:90,health:100,alive:!0,job:null,actT:0,started:!1,thinkT:.3,siteT:0,status:F("Chegando","Arriving"),house:null,fire:-1,sleeping:!1,inBed:!1,prof:null,bornAt:-1,parents:[],visitor:null,gone:!1};return r.humans.push(de),de}function E(b){const O=w(b,"adult",a0[(d-1)%a0.length]);O.falling=!0,O.fallY=i[b].h+3,O.prof=y(),r.stats.spawned++;const W=bl[O.prof].toLowerCase();t.event(F(`${O.name} chegou à clareira (${W}).`,`${O.name} arrived in the clearing (${W}).`),"info")}function S(b,O){const W=w(b.insideCell,"adult",O[Math.floor(Math.random()*O.length)].shirt);return W.bornAt=t.time.sim,W.parents=O.map(Y=>Y.id),W.house=b,W.hunger=70,W.m.group.scale.setScalar(X2),W}function M(b){b.bornAt=-1,b.m.group.scale.setScalar(1),b.prof=y(),b.house=null,s.abort(b);const O=bl[b.prof].toLowerCase();t.event(F(`${b.name} cresceu e virou ${O}.`,`${b.name} grew up (${O}).`),"good")}function C(b){const O=w(b,"visitor",$2);return O.visitor={leaveAt:t.time.sim+.5*Kt,gift:!1,stays:Math.random()<.4,leaving:!1},O.status=F("Chegando de viagem","Arriving from a journey"),O}function T(b){b.visitor=null,b.prof=y();const O=bl[b.prof].toLowerCase();t.event(F(`${b.name} gostou da clareira e decidiu ficar (${O}).`,`${b.name} liked the clearing and decided to stay (${O}).`),"good")}function L(b){b.gone=!0,t.event(F(`${b.name} seguiu viagem.`,`${b.name} went on their way.`),"info")}function N(b){var Y,ue,Q;const O=(Q=(ue=(Y=b.job)==null?void 0:Y.steps[0])==null?void 0:ue.path)==null?void 0:Q[0],W=i[b.cur].ground==="path"&&(O===void 0||i[O].ground==="path");return JC*(W?QC:1)*(b.energy<10?.6:1)}function D(b,O){const W=b.job,Y=W.steps[0];if(!Y){s.endJob(b),b.thinkT=0;return}if(b.status=Y.status,Y.kind==="walk"){const Q=Y.path;if(Q.length&&r.blocked(Q[0]))return s.abort(b);for(b.prog+=N(b)*O;Q.length&&b.prog>=1;)if(b.prog-=1,b.cur=Q.shift(),Q.length&&r.blocked(Q[0]))return b.prog=0,s.abort(b);Q.length||(b.prog=0,W.steps.shift());return}if(!b.started){if(b.started=!0,b.actT=0,Y.face!==void 0&&s.face(b,Y.face),Y.start&&Y.start(b)===!1)return s.abort(b);nh(b.m,Y.hold??null)}if(b.actT+=O*(Y.trade&&Y.trade===b.prof?pR:1),!!(Y.until?Y.until(b):b.actT>=(Y.dur??0))){if(W.steps.shift(),b.started=!1,nh(b.m,null),Y.done&&Y.done(b)===!1)return s.abort(b);W.steps.length||(s.endJob(b),b.thinkT=0)}}function P(b,O){s.endJob(b),b.alive=!1,b.status=F("Morto","Dead"),t.event(F(`${b.name} morreu de ${O}.`,`${b.name} died of ${O}.`),"bad")}function U(b,O){if(b.falling){b.vy-=40*O,b.fallY+=b.vy*O,b.fallY<=i[b.cur].h&&(b.fallY=i[b.cur].h,b.falling=!1);return}if(!b.alive||b.gone)return;const W=b.bornAt>=0;if(b.hunger=Math.max(0,b.hunger-nR*O*(b.sleeping?.5:1)*(W?.5:1)),b.sleeping?b.energy=Math.min(100,b.energy+100/(Kt*(b.inBed?.25:.4))*O):b.energy=Math.max(0,b.energy-iR*O),b.hunger<=0){if(b.health-=i0*O,b.health<=0)return P(b,F("fome","starvation"))}else b.hunger>30&&(b.health=Math.min(100,b.health+i0*.5*O));if(b.siteT>0&&(b.siteT-=O),b.job){b.energy<5&&!b.job.steps.some(Y=>Y.anim==="sleep")?(s.abort(b),b.thinkT=0):D(b,O);return}b.thinkT-=O,!(b.thinkT>0)&&(b.job=b.visitor?x.think(b):W?h.childThink(b):g(b),b.thinkT=b.job?0:1,b.job||(b.status=F("À toa","Idle")))}let G=0;function I(b){if(G-=b,!(G>0)){G=5;for(const[O,W]of r.choppedAt)t.time.sim-W<eR||r.houseCells[O]||r.penCells[O]||i[O].ground!=="grass"||r.fireCells.has(O)||r.torchCells.has(O)||r.humans.some(Y=>Y.cur===O)||(r.choppedAt.delete(O),e.setTreeVisible(O,!0));for(const[O,W]of r.fishGone)t.time.sim-W>=tR&&r.fishGone.delete(O)}}function X(){for(let b=r.humans.length-1;b>=0;b--){const O=r.humans[b];O.gone&&(s.endJob(O),t.scene.remove(O.m.group),r.humans.splice(b,1))}}function V(b){for(;b>0;){const W=Math.min(.25,b);b-=W,t.time.sim+=W;for(const Y of r.humans)U(Y,W);I(W),l.update(W),v.update(W)}h.update(),x.update(),X();const O=t.isNight();if(f&&!O&&r.aliveCount()>0){r.stats.nights++;const W=Math.floor(t.time.sim/Kt)+1;t.event(F(`Amanheceu. Dia ${W}.`,`Dawn. Day ${W}.`),"info"),v.dawn(),h.dawn()}else!f&&O&&r.humans.length&&t.event(F("Anoiteceu.","Night fell."),"info");f=O,!_&&ie().every(W=>W.done)&&(_=!0)}function K(b,O){var W;for(const Y of r.humans){const ue=Y.m.group;if(Y.falling){ue.position.set(t.cellX(Y.cur),Y.fallY,t.cellZ(Y.cur));continue}const Q=(W=Y.job)==null?void 0:W.steps[0];let de="idle",_e=0,Oe=t.cellX(Y.cur),Fe=t.cellZ(Y.cur),at=i[Y.cur].h;if(!Y.alive)de="sleep";else if((Q==null?void 0:Q.kind)==="walk"&&Q.path.length){de="walk";const Ct=Q.path[0],lt=t.cellX(Ct)-Oe,rn=t.cellZ(Ct)-Fe;at+=(i[Ct].h-at)*Y.prog,Oe+=lt*Y.prog,Fe+=rn*Y.prog,(lt||rn)&&(ue.rotation.y=Math.atan2(lt,rn))}else(Q==null?void 0:Q.kind)==="act"&&Y.started&&(de=Q.anim??"idle",Q.at&&({x:Oe,y:at,z:Fe}=Q.at,ue.rotation.y=Q.at.yaw,_e=Q.at.lift));const ht=kR(Y.m,de,b,Y.actT,N(Y),_e);ue.position.set(Oe,at+ht*ue.scale.y,Fe),Y.m.ring.visible=Y.id===O&&Y.alive}}function ie(){const b=r.stats,O=(W,Y,ue,Q,de)=>({id:W,label:Y,feat:ue,done:Q>=de,progress:de>1?`${Math.min(Q,de)}/${de}`:""});return[O("spawn",F("Solte um humano na clareira","Drop a human in the clearing"),F("O primeiro humano chegou à clareira!","The first human arrived in the clearing!"),b.spawned,1),O("fire",F("Acenda uma fogueira","Light a campfire"),F("Fogo! A vila tem sua primeira fogueira.","Fire! The village has its first campfire."),b.fires,1),O("fish",F("Pesque um peixe","Catch a fish"),F("Primeiro peixe fisgado no rio.","First fish caught in the river."),b.fish,1),O("cook",F("Asse um peixe na fogueira","Cook a fish on the fire"),F("Peixe assado no jantar.","Roast fish for dinner."),b.cooked,1),O("axe",F("Faça um machado","Craft an axe"),F("Um machado de pedra e galho ficou pronto.","A stone-and-stick axe is ready."),b.axes,1),O("house",F("Termine uma casa com telhado","Finish a house with a roof"),F("A primeira casa da vila está de pé.","The village's first house is standing."),b.houses,1),O("furnish",F("Mobilie uma casa","Furnish a house"),F("Cama, mesa, cadeira e baú: a casa virou lar.","Bed, table, chair and chest: the house became a home."),b.furnished,1),O("pickaxe",F("Faça uma picareta","Craft a pickaxe"),F("Com a picareta, a pedra pode ser minerada.","With a pickaxe, stone can be mined."),b.pickaxes,1),O("mine",F("Minere blocos de pedra","Mine stone blocks"),F("Pedra minerada para as obras da vila.","Stone mined for the village works."),b.mined,5),O("path",F("Construa um caminho de pedra","Build a stone path"),F("Um caminho de pedra liga a vila.","A stone path connects the village."),b.paths,15),O("bridge",F("Faça uma ponte sobre o rio","Build a bridge over the river"),F("Uma ponte atravessa o rio.","A bridge crosses the river."),b.bridges,1),O("torch",F("Acenda tochas","Light torches"),F("Tochas iluminam a noite da vila.","Torches light up the village at night."),b.torches,3),O("harvest",F("Colha legumes da roça","Harvest vegetables"),F("A roça deu a primeira colheita.","The field gave its first harvest."),b.harvests,5),O("pen",F("Termine um cercado","Finish an animal pen"),F("Um cercado pronto para as galinhas.","A pen ready for the chickens."),b.pens,1),O("tame",F("Domestique galinhas","Tame chickens"),F("As galinhas agora moram no cercado.","The chickens now live in the pen."),b.tamed,3),O("eggs",F("Recolha ovos","Collect eggs"),F("Ovos frescos no café da manhã.","Fresh eggs for breakfast."),b.eggs,5),O("share",F("Duas pessoas numa casa","Two people in one house"),F("Dois humanos agora dividem uma casa.","Two humans now share a house."),b.shared,1),O("expand",F("Amplie uma casa com um quarto","Add a bedroom to a house"),F("A casa ganhou um quarto novo.","The house got a new bedroom."),b.expanded,1),O("storey",F("Construa um andar de cima (prédio)","Build an upper floor (building)"),F("A vila tem seu primeiro prédio, com escada e tudo.","The village has its first building, stairs and all."),b.storeys,1),O("birth",F("Tenha um filho na vila","Have a child in the village"),F("Nasceu a primeira criança da vila!","The village's first child was born!"),b.births,1),O("visit",F("Receba um visitante","Welcome a visitor"),F("Um viajante visitou a vila.","A traveler visited the village."),b.visitors,1),O("pop",F("Tenha humanos vivos ao mesmo tempo","Have humans alive at the same time"),F("A vila está crescendo.","The village is growing."),r.aliveCount(),3),O("nights",F("Sobreviva a noites","Survive nights"),F("A vila sobreviveu às primeiras noites.","The village survived its first nights."),b.nights,3)]}function z(b){const O=b.house;if(b.visitor)return F("De passagem","Passing through");if(!O)return F("Sem casa","Homeless");const W=p.aliveResidents(O).filter(Q=>Q!==b.id).map(Q=>{var de;return(de=r.humans.find(_e=>_e.id===Q))==null?void 0:de.name}),Y=b.bornAt>=0?F(" (mora com os pais)"," (lives with parents)"):W.length?F(` (com ${W.join(", ")})`,` (with ${W.join(", ")})`):"",ue=Math.round(100*O.next/O.steps.length);return O.raising?F(`Construindo o ${O.storeys.levels}º andar (${ue}%)${Y}`,`Building floor ${O.storeys.levels} (${ue}%)${Y}`):O.expanding?F(`Ampliando a casa (${ue}%)${Y}`,`Expanding the house (${ue}%)${Y}`):O.finished?(O.furnished?F("Casa mobiliada","Furnished house"):F("Casa pronta","House built"))+Y:F(`Construindo (${ue}%)`,`Building (${ue}%)`)}function $(b){const O=b.bornAt>=0;return{id:b.id,name:b.name,shirt:`#${b.shirt.toString(16).padStart(6,"0")}`,status:b.alive?b.status:F("Morto","Dead"),alive:b.alive,hunger:Math.round(b.hunger),energy:Math.round(b.energy),health:Math.round(Math.max(0,b.health)),inv:{...b.inv},tools:{...b.tools},house:z(b),role:b.visitor?F("Visitante","Visitor"):O?F("Criança","Child"):b.prof?bl[b.prof]:"",child:O,visitor:!!b.visitor}}function B(){let b=0;for(const O of r.plots.values())O.state==="ripe"&&b++;return{chickens:r.animals.filter(O=>O.state==="penned").length,plots:r.plots.size,ripe:b,eggs:r.pens.reduce((O,W)=>O+W.eggs,0)}}return{st:r,spawn:E,update:V,pose:K,objectives:ie,humanInfo:$,villageInfo:B,pens:c,terra:m,storeys:o,won:()=>_,lost:()=>r.stats.spawned>0&&r.aliveCount()===0}}const Nl=36,M0=3/1.75;function j2(t,e,n){const i=new bC({antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(1),i.shadowMap.enabled=!0,i.shadowMap.type=ea,i.shadowMap.autoUpdate=!1,i.domElement.style.display="block",i.domElement.style.imageRendering="pixelated",t.appendChild(i.domElement);const r=new oE,s=DR(r,e,n.onEvent),{camera:o,screen:a}=n2(),l=_2(s),c=x2(s),v=new st({color:Px}),m=new st({color:IC}),u=l2(s,v,m),p=y2(s,a),h=t2(s,a,c.boxGeo),x=o2(s,v,m,u.branchGeo,u.stoneGeo),g=IR(v,m),d=r2(s,c.boxGeo),f={refreshColumn:c.refresh,hideItem:u.hide,setTreeVisible:p.setVisible,addFire:x.addFire,addTorch:x.addTorch,addBridge:z=>{const $=O=>O>=0&&O<s.N&&(e.columns[O].ground!=="water"||_.st.bridgeCells.has(O)),B=z%s.n,b=B>0&&$(z-1)||B<s.n-1&&$(z+1);h.addBridge(z,b)},addWall:h.addWall,removeWall:h.removeWall,addFence:d.addFence,addDoor:h.addDoor,addRoof:h.addRoof,addFurniture:h.addFurniture,addStair:h.addStair,addSlab:h.addSlab,raiseRoofs:h.raiseRoofs,addHouse:h.addHouse},_=Y2(s,f,(z,$)=>UR(g,z,$==="visitor")),y=i2(s,_.st),w=JR(s,_.st),E=M2(s,_.st.fishGone),S=c2(s,_.st),M=h2(s,a,_.st.humans,p,h),C=KR({ctx:s,camera:o,canvas:i.domElement,screen:a,sim:_,opts:n,terrain:c.mesh,floor:c.floor,treeMeshes:[p.wood,p.leaf],treeOwner:p.ownerOf,setHover:S.setHover});let T=1,L=!1;function N(){const z=t.clientWidth,$=t.clientHeight;i.setSize(Math.max(1,Math.floor(z/M0)),Math.max(1,Math.floor($/M0)),!1),i.domElement.style.width=`${z}px`,i.domElement.style.height=`${$}px`,o.left=-Nl*(z/$),o.right=Nl*(z/$),o.top=Nl,o.bottom=-Nl,o.updateProjectionMatrix()}const D=performance.now();let P=D,U=0;function G(){const z=performance.now(),$=Math.min(.05,(z-P)/1e3);P=z,U++;const B=(z-D)/1e3;_.update(L?0:$*n0[T]),_.pose($*n0[Math.max(T,1)],C.selected),C.update($);const b=l.update();h.windowMat.emissive.setHex(16757322).multiplyScalar(.9*(1-b)),x.update(B,$,1-b,C.controls.target),E.update(B,.3+.7*b),S.update(B),y.update(),w.update(B),M($,_.st.choppedAt),U%2===0&&E.renderReflection(i,o,C.controls.target),(U%2===1||U<3)&&(i.shadowMap.needsUpdate=!0),i.render(r,o)}let I=0;const X=()=>{I=requestAnimationFrame(X),G()},V=new ResizeObserver(N);V.observe(t),N(),X();function K(){const z=Math.floor((6+s.tod()*24)%24*60);return{day:Math.floor(s.time.sim/Kt)+1,clock:`${String(Math.floor(z/60)).padStart(2,"0")}:${String(z%60).padStart(2,"0")}`,night:s.isNight(),speed:T,humans:_.st.humans.map(_.humanInfo),alive:_.st.aliveCount(),popCap:_.st.popCap(),village:_.villageInfo(),objectives:_.objectives(),won:_.won(),lost:_.lost(),selected:C.selected,following:C.following}}function ie(){cancelAnimationFrame(I),V.disconnect(),C.dispose();const z=new Set,$=new Set;r.traverse(B=>{const b=B;b.geometry&&z.add(b.geometry),b.material&&(Array.isArray(b.material)?b.material:[b.material]).forEach(O=>$.add(O)),B instanceof en&&B.dispose()}),z.forEach(B=>B.dispose()),$.forEach(B=>B.dispose()),g.dispose(),x.dispose(),E.dispose(),i.dispose(),i.domElement.remove()}return{setTool:C.setTool,setSpeed(z){T=z},setMenu(z){L=z,C.setMenu(z)},select:C.select,setFollow:C.setFollow,snapshot:K,dispose:ie}}function rh(){return Math.random().toString(36).slice(2,10)}const q2=t=>(t.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function Z2(t,e,n=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:q2(t),size:24,node:e,...n.length>0?{aliases:n}:{}}}const K2=t=>{let e="",n=!1;for(const i of t){if(i==="-"||i==="_"||i<=" "){n=e.length>0;continue}e.length===0?e+=i.toLowerCase():e+=n?i.toUpperCase():i,n=!1}return e},J2=t=>{const e=K2(t);return e.charAt(0).toUpperCase()+e.slice(1)},sh=(...t)=>{const e=new Set;for(const n of t)if(typeof n=="string")for(const i of n.split(/\s+/))i&&e.add(i);return[...e].join(" ")},Ps={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function hd(t){return t!=null}function Q2(t,e={}){var u,p;const n=e.attributeNames??{},i=h=>n[h]??h,r=t.size??t.width??Ps.width,s=t.size??t.height??Ps.height,o=((u=t.aliases)==null?void 0:u.filter(h=>typeof h=="string"&&h.trim()!=="").map(h=>`lucide-${h}`))??[],a=[...t.name?[`lucide-${t.name}`]:[],...o],l=((p=e.className)==null?void 0:p.split(" ").filter(Boolean))??[],c=e.includeDefaultClasses===!1?sh(...l):sh("lucide",...a,...l);let v=e.strokeWidth??Ps["stroke-width"];if(e.absoluteStrokeWidth){const h=Number(v)*Number(t.size??t.width??Ps.width)/Number(e.size??e.width??Ps.width);Number.isFinite(h)&&(v=h)}return["svg",{...Object.entries(Ps).reduce((h,[x,g])=>(h[i(x)]=g,h),{}),..."color"in e&&e.color&&{[i("stroke")]:e.color},..."size"in e&&hd(e.size)&&{[i("width")]:e.size,[i("height")]:e.size},..."width"in e&&hd(e.width)&&{[i("width")]:e.width},..."height"in e&&hd(e.height)&&{[i("height")]:e.height},[i("stroke-width")]:v,...c&&{[i("class")]:c},[i("viewBox")]:`0 0 ${r} ${s}`,...e.hasA11yProp===!1?{[i("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(h=>{const[x,g,d]=h,f=e.nonScalingStroke?{[i("vector-effect")]:"non-scaling-stroke",...g}:g;return d?[x,f,d]:[x,f]})]}function e3(t,e={}){return Q2(t,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const t3=t=>{if(t==null||typeof t!="object")return!1;for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&t[e]!=null)return!0;return!1},n3=je.createContext({}),i3=()=>je.useContext(n3),r3=je.forwardRef(({color:t,size:e,width:n,height:i,strokeWidth:r,absoluteStrokeWidth:s,nonScalingStroke:o,className:a="",children:l,iconNode:c=[],icon:v={node:c,aliases:[],size:24},...m},u)=>{const{size:p=24,strokeWidth:h=2,absoluteStrokeWidth:x=!1,nonScalingStroke:g=!1,color:d="currentColor",className:f=""}=i3()??{},_=t3(m),[y,w,E=[]]=e3(v,{color:t??d,width:n??e??p,height:i??e??p,strokeWidth:r??h,absoluteStrokeWidth:s??x,nonScalingStroke:o??g,className:sh(f,a),hasA11yProp:_,attributes:m});return je.createElement(y,{ref:u,...w},[...E.map(([S,M])=>je.createElement(S,M)),...Array.isArray(l)?l:[l]])});function ft(t,e=[],n=[]){const i=typeof t=="string"?Z2(t,e,n):t,r=je.forwardRef(({className:s,...o},a)=>je.createElement(r3,{ref:a,icon:i,className:s,...o}));return i.name&&(r.displayName=J2(i.name)),r}const Fx={name:"award",size:24,node:[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]};Fx.node;const s3=ft(Fx),Ox={name:"axe",size:24,node:[["path",{d:"m14 12-8.381 8.38a1 1 0 0 1-3.001-3L11 9",key:"5z9253"}],["path",{d:"M15 15.5a.5.5 0 0 0 .5.5A6.5 6.5 0 0 0 22 9.5a.5.5 0 0 0-.5-.5h-1.672a2 2 0 0 1-1.414-.586l-5.062-5.062a1.205 1.205 0 0 0-1.704 0L9.352 5.648a1.205 1.205 0 0 0 0 1.704l5.062 5.062A2 2 0 0 1 15 13.828z",key:"19zklq"}]]};Ox.node;const o3=ft(Ox),zx={name:"bird",size:24,node:[["path",{d:"M16 7h.01",key:"1kdx03"}],["path",{d:"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20",key:"oj1oa8"}],["path",{d:"m20 7 2 .5-2 .5",key:"12nv4d"}],["path",{d:"M10 18v3",key:"1yea0a"}],["path",{d:"M14 17.75V21",key:"1pymcb"}],["path",{d:"M7 18a6 6 0 0 0 3.84-10.61",key:"1npnn0"}]]};zx.node;const a3=ft(zx),Bx={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};Bx.node;const l3=ft(Bx),Gx={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};Gx.node;const c3=ft(Gx),Hx={name:"chevron-up",size:24,node:[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]};Hx.node;const u3=ft(Hx),Vx={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5",key:"1k8m61"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};Vx.node;const bp=ft(Vx),Wx={name:"crosshair",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]};Wx.node;const d3=ft(Wx),Xx={name:"dices",size:24,node:[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2",key:"6agr2n"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6",key:"1o487t"}],["path",{d:"M6 18h.01",key:"uhywen"}],["path",{d:"M10 14h.01",key:"ssrbsk"}],["path",{d:"M15 6h.01",key:"cblpky"}],["path",{d:"M18 9h.01",key:"2061c0"}]]};Xx.node;const f3=ft(Xx),$x={name:"droplet",size:24,node:[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7",key:"jbeoh6"}]]};$x.node;const h3=ft($x),Yx={name:"egg",size:24,node:[["path",{d:"M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12",key:"1le142"}]]};Yx.node;const p3=ft(Yx),jx={name:"fish",size:24,node:[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6",key:"nrfgdt"}],["path",{d:"M18 12v.5",key:"18hhni"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86",key:"16dt7o"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33",key:"l9di03"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4",key:"1kjonw"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98",key:"1zlm23"}]]};jx.node;const m3=ft(jx),qx={name:"house",size:24,node:[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],aliases:["home"]};qx.node;const Zx=ft(qx),Kx={name:"languages",size:24,node:[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]};Kx.node;const g3=ft(Kx),Jx={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};Jx.node;const v3=ft(Jx),Qx={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};Qx.node;const _3=ft(Qx),ey={name:"mouse-pointer-2",size:24,node:[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z",key:"ptkub"}]]};ey.node;const x3=ft(ey),ty={name:"pause",size:24,node:[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]};ty.node;const y3=ft(ty),ny={name:"pickaxe",size:24,node:[["path",{d:"m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999",key:"1lw9ds"}],["path",{d:"M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024",key:"ffj4ej"}],["path",{d:"M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069",key:"8tj4zw"}],["path",{d:"M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z",key:"hh6h97"}]]};ny.node;const S3=ft(ny),iy={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};iy.node;const nu=ft(iy),ry={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};ry.node;const sy=ft(ry),oy={name:"shovel",size:24,node:[["path",{d:"M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z",key:"1gcedi"}],["path",{d:"M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z",key:"pg9kv3"}],["path",{d:"m9 15 7.879-7.878",key:"1o1zgh"}]]};oy.node;const M3=ft(oy),ay={name:"skull",size:24,node:[["path",{d:"m12.5 17-.5-1-.5 1z",key:"1sevzv"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z",key:"1o5pge"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}]]};ay.node;const E3=ft(ay),ly={name:"sprout",size:24,node:[["path",{d:"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3",key:"139s4v"}],["path",{d:"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4",key:"1dlkgp"}],["path",{d:"M5 21h14",key:"11awu3"}]]};ly.node;const cy=ft(ly),uy={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};uy.node;const w3=ft(uy),dy={name:"trophy",size:24,node:[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2",key:"pwuv1l"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2",key:"1y54w1"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3",key:"e30mpu"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3",key:"i0yafy"}]]};dy.node;const fy=ft(dy),hy={name:"user-plus",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]};hy.node;const T3=ft(hy),py={name:"users",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]]};py.node;const A3=ft(py),my={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};my.node;const gy=ft(my);function b3(t){return J.jsx("div",{className:"overlay dim",children:J.jsxs("div",{className:"menu-card small end achievement",role:"dialog","aria-modal":"true","aria-labelledby":"ach-title",children:[J.jsx("div",{className:"end-icon",children:J.jsx(s3,{size:44})}),J.jsxs("span",{className:"ach-kicker",children:[F("Conquista","Achievement")," · ",t.done,"/",t.total]}),J.jsx("h2",{id:"ach-title",children:t.objective.feat}),J.jsxs("p",{className:"muted",children:[F("Objetivo cumprido:","Objective complete:")," ",t.objective.label,t.objective.progress?` (${t.objective.progress})`:""]}),J.jsxs("button",{className:"btn primary big",autoFocus:!0,onClick:t.onClose,children:[J.jsx(nu,{size:18})," ",F("Continuar","Continue")]})]})})}function C3(t){return J.jsx("div",{className:"overlay dim",children:J.jsxs("div",{className:`menu-card small end ${t.won?"win":"lose"}`,children:[J.jsx("div",{className:"end-icon",children:t.won?J.jsx(fy,{size:40}):J.jsx(E3,{size:40})}),J.jsx("h2",{children:t.won?F("A vila está de pé!","The village stands!"):F("A clareira ficou vazia","The clearing is empty")}),J.jsx("p",{className:"muted",children:t.won?F(`Você cumpriu todos os objetivos no dia ${t.day}. Pode continuar construindo à vontade.`,`You completed every objective on day ${t.day}. Feel free to keep building.`):F(`Todos os humanos morreram no dia ${t.day}. Dá para soltar outro e tentar de novo.`,`Every human died on day ${t.day}. You can drop another one and try again.`)}),J.jsxs("button",{className:"btn primary big",onClick:t.onContinue,children:[J.jsx(nu,{size:18})," ",F("Continuar jogando","Keep playing")]}),J.jsxs("button",{className:"btn",onClick:t.onRestart,children:[J.jsx(sy,{size:16})," ",F("Recomeçar este mundo","Restart this world")]}),J.jsxs("button",{className:"btn ghost",onClick:t.onMenu,children:[J.jsx(Zx,{size:16})," ",F("Menu inicial","Main menu")]})]})})}function R3({onClose:t}){return J.jsx("div",{className:"overlay dim",onClick:t,children:J.jsxs("div",{className:"menu-card help",onClick:e=>e.stopPropagation(),children:[J.jsx("button",{className:"btn ghost icon close",onClick:t,"aria-label":F("Fechar","Close"),children:J.jsx(gy,{size:18})}),J.jsx("h2",{children:F("Como jogar","How to play")}),J.jsx("p",{children:F("Os humanos vivem sozinhos: pegam galhos e pedras, acendem fogueira, pescam e assam peixe, fazem ferramentas, cortam árvores, constroem e mobiliam a casa. Depois a vila cresce: cada casa ganha uma roça (arar, plantar, regar com balde, colher legumes), um caminho de pedra até a vizinha, uma ponte sobre o rio e um cercado onde domesticam galinhas que botam ovos. Dormem quando estão cansados (na cama, se tiverem, ou perto do fogo) e, descansados, podem seguir acordados de noite.","Humans live on their own: they gather branches and stones, light a campfire, fish and cook, make tools, chop trees, then build and furnish a house. Then the village grows: each house gets a farm (till, plant, water with a bucket, harvest vegetables), a stone path to the neighbor, a bridge over the river and a pen where they tame egg-laying chickens. They sleep when tired (in bed if they have one, or by the fire) and, once rested, may stay awake at night.")}),J.jsx("p",{children:F("Cada humano tem um ofício (agricultor, lenhador, pedreiro, pastor ou pescador): faz primeiro o seu trabalho e faz mais rápido. Quem chega sem casa pode dividir a de quem mora sozinho; a casa ganha um quarto novo com outra cama. Um casal com duas camas e bem alimentado pode ter um filho, que cresce em dois dias. De vez em quando chega um visitante pela borda: traz um presente e às vezes fica.","Each human has a trade (farmer, woodcutter, mason, herder or fisher): they do that work first, and faster. Newcomers without a home can share the house of someone living alone; the house gets a new room with another bed. A well-fed couple with two beds can have a child, who grows up in two days. Now and then a visitor arrives from the edge: they bring a gift and sometimes stay.")}),J.jsxs("ul",{children:[J.jsx("li",{children:F("1 Selecionar: clique num humano para ver ofício, inventário, necessidades e o que está fazendo.","1 Select: click a human to see their trade, inventory, needs and what they are doing.")}),J.jsx("li",{children:F("2 Humano: solte um humano. Cabem 2, e mais 2 a cada casa pronta e a cada andar.","2 Human: drop a human. Room for 2, plus 2 per finished house and per floor.")}),J.jsx("li",{children:F("A vila cresce sozinha: casa cheia (uma cama por morador) vira prédio, com escada interna, até 4 andares. Cada andar ganha uma cama e +2 de população.","The village grows on its own: a full house (one bed per resident) becomes a building with an inner staircase, up to 4 floors. Each floor adds a bed and +2 population.")})]}),J.jsx("p",{children:F("Cada objetivo cumprido mostra uma conquista e pausa o jogo. Todos feitos = vitória.","Each completed objective shows an achievement and pauses the game. Complete them all to win.")}),J.jsx("p",{className:"muted",children:F("Velocidades: 1 = tempo real, 2 = 5×, 3 = 10×, 4 = 20×; espaço pausa, Esc abre o menu. Câmera: arraste, roda para zoom, WASD ou setas. Árvores, paredes e telhados ficam transparentes quando um humano está atrás ou dentro de casa.","Speeds: 1 = real time, 2 = 5×, 3 = 10×, 4 = 20×; space pauses, Esc opens the menu. Camera: drag, wheel to zoom, WASD or arrows. Trees, walls and roofs turn transparent when a human is behind them or inside a house.")})]})})}const P3=[{k:"branch",label:()=>F("Galhos","Branches"),color:"#7a4f2a"},{k:"stone",label:()=>F("Pedras","Stones"),color:"#7d8189"},{k:"wood",label:()=>F("Madeira","Wood"),color:"#e0a85c"},{k:"fish",label:()=>F("Peixe cru","Raw fish"),color:"#f2862e"},{k:"cooked",label:()=>F("Peixe assado","Cooked fish"),color:"#9a5a2a"},{k:"veg",label:()=>F("Legumes","Vegetables"),color:"#e8862a"},{k:"egg",label:()=>F("Ovos","Eggs"),color:"#f4eedc"}],L3=[{k:"rod",label:()=>F("Vara","Rod"),icon:J.jsx(m3,{size:16})},{k:"axe",label:()=>F("Machado","Axe"),icon:J.jsx(o3,{size:16})},{k:"pickaxe",label:()=>F("Picareta","Pickaxe"),icon:J.jsx(S3,{size:16})},{k:"hoe",label:()=>F("Enxada","Hoe"),icon:J.jsx(cy,{size:16})},{k:"shovel",label:()=>F("Pá","Shovel"),icon:J.jsx(M3,{size:16})},{k:"bucket",label:()=>F("Balde","Bucket"),icon:J.jsx(h3,{size:16})}];function pd({label:t,value:e,color:n}){return J.jsxs("div",{className:"bar",children:[J.jsx("span",{children:t}),J.jsx("div",{className:"track",children:J.jsx("div",{className:"fill",style:{width:`${e}%`,background:e<25?"#e0524a":n}})}),J.jsx("b",{children:e})]})}function D3(t){const e=t.human;return J.jsxs("div",{className:"human-panel panel",children:[J.jsxs("div",{className:"hp-head",children:[J.jsx("span",{className:"swatch",style:{background:e.shirt}}),J.jsx("h3",{children:e.name}),e.role&&J.jsx("span",{className:`hp-role ${e.visitor?"visitor":""}`,children:e.role}),J.jsx("button",{className:`btn ghost icon ${t.following?"on":""}`,title:F("Seguir com a câmera","Follow with camera"),"aria-label":F("Seguir","Follow"),onClick:()=>t.onFollow(!t.following),children:J.jsx(d3,{size:16})}),J.jsx("button",{className:"btn ghost icon",title:F("Fechar","Close"),"aria-label":F("Fechar","Close"),onClick:t.onClose,children:J.jsx(gy,{size:16})})]}),J.jsx("div",{className:`status ${e.alive?"":"dead"}`,children:e.status}),J.jsx(pd,{label:F("Fome","Hunger"),value:e.hunger,color:"#e0a85c"}),J.jsx(pd,{label:F("Energia","Energy"),value:e.energy,color:"#6fb3e0"}),J.jsx(pd,{label:F("Saúde","Health"),value:e.health,color:"#5fb47a"}),!e.child&&!e.visitor&&J.jsxs(J.Fragment,{children:[J.jsx("div",{className:"hp-section",children:F("Ferramentas","Tools")}),J.jsx("div",{className:"tools-row",children:L3.map(n=>J.jsxs("span",{className:e.tools[n.k]?"have":"",title:n.label(),children:[n.icon," ",n.label()]},n.k))})]}),J.jsx("div",{className:"hp-section",children:F("Inventário","Inventory")}),J.jsx("div",{className:"inv",children:P3.map(n=>J.jsxs("div",{className:"slot",children:[J.jsx("span",{className:"chip",style:{background:n.color}}),J.jsx("span",{className:"slot-label",children:n.label()}),J.jsxs("b",{children:[e.inv[n.k],J.jsxs("small",{children:["/",$n[n.k]]})]})]},n.k))}),J.jsx("div",{className:"hp-house",children:e.house})]})}function vy(t){return J.jsxs("div",{className:"lang",role:"group","aria-label":"Idioma / Language",children:[J.jsx(g3,{size:18,className:"muted"}),["pt","en"].map(e=>J.jsx("button",{className:`btn ghost ${t.lang===e?"on":""}`,"aria-pressed":t.lang===e,onClick:()=>t.onLang(e),children:e==="pt"?"Português":"English"},e))]})}function N3(t){const[e,n]=je.useState(t.seed),i=()=>t.onStart(e.trim()||rh());return J.jsx("div",{className:"overlay menu-screen",children:J.jsxs("div",{className:"menu-card",children:[J.jsx("h1",{className:"title",children:bx}),J.jsx("span",{className:"tagline",children:F("uma vila de blocos","a village of blocks")}),J.jsx("p",{className:"subtitle",children:F("Solte humanos num mundo de blocos e ajude a vila a sobreviver: fogo, pesca, casas, prédios, tochas e caminhos.","Drop humans into a world of blocks and help the village survive: fire, fishing, houses, buildings, torches and paths.")}),J.jsxs("label",{className:"field",children:[J.jsx("span",{children:F("Semente do mundo","World seed")}),J.jsxs("div",{className:"row",children:[J.jsx("input",{value:e,onChange:r=>n(r.target.value),onKeyDown:r=>r.key==="Enter"&&i(),"aria-label":F("Semente","Seed")}),J.jsx("button",{className:"btn ghost icon",title:F("Semente aleatória","Random seed"),"aria-label":F("Semente aleatória","Random seed"),onClick:()=>n(rh()),children:J.jsx(f3,{size:18})})]})]}),J.jsxs("button",{className:"btn primary big",onClick:i,children:[J.jsx(nu,{size:18})," ",F("Novo jogo","New game")]}),J.jsxs("button",{className:"btn ghost",onClick:t.onHelp,children:[J.jsx(bp,{size:16})," ",F("Como jogar","How to play")]}),J.jsx(vy,{lang:t.lang,onLang:t.onLang})]})})}function I3({objectives:t}){const[e,n]=je.useState(!0),i=t.filter(r=>r.done).length;return J.jsxs("div",{className:"objectives panel",children:[J.jsxs("button",{className:"obj-head",onClick:()=>n(!e),children:[J.jsx(fy,{size:16}),J.jsx("span",{children:F("Objetivos","Objectives")}),J.jsxs("b",{children:[i,"/",t.length]}),e?J.jsx(u3,{size:16}):J.jsx(c3,{size:16})]}),e&&J.jsx("ul",{children:t.map(r=>J.jsxs("li",{className:r.done?"done":"",children:[J.jsx("span",{className:"check",children:r.done&&J.jsx(l3,{size:12})}),J.jsx("span",{children:r.label}),r.progress&&J.jsx("small",{children:r.progress})]},r.id))})]})}function U3(t){return J.jsx("div",{className:"overlay dim",onClick:t.onResume,children:J.jsxs("div",{className:"menu-card small",onClick:e=>e.stopPropagation(),children:[J.jsx("h2",{children:F("Pausado","Paused")}),J.jsxs("p",{className:"muted",children:[F("Mundo","World"),": ",t.seed]}),J.jsxs("button",{className:"btn primary big",onClick:t.onResume,children:[J.jsx(nu,{size:18})," ",F("Continuar","Continue")]}),J.jsxs("button",{className:"btn",onClick:t.onRestart,children:[J.jsx(sy,{size:16})," ",F("Recomeçar este mundo","Restart this world")]}),J.jsxs("button",{className:"btn",onClick:t.onHelp,children:[J.jsx(bp,{size:16})," ",F("Como jogar","How to play")]}),J.jsxs("button",{className:"btn ghost",onClick:t.onMenu,children:[J.jsx(Zx,{size:16})," ",F("Menu inicial","Main menu")]}),J.jsx(vy,{lang:t.lang,onLang:t.onLang})]})})}function k3(t){return t.humans.length?J.jsx("div",{className:"roster panel",children:t.humans.map(e=>J.jsxs("button",{className:`who ${t.selected===e.id?"on":""} ${e.alive?"":"dead"}`,onClick:()=>t.onSelect(e.id),title:e.status,children:[J.jsx("span",{className:"swatch",style:{background:e.shirt}}),J.jsx("span",{className:"who-name",children:e.name}),e.role&&J.jsx("span",{className:`who-role ${e.visitor?"visitor":""}`,children:e.role}),J.jsx("span",{className:"who-status",children:e.status}),e.alive&&e.hunger<25&&J.jsx("span",{className:"warn",title:F("Com fome","Hungry"),children:"!"})]},e.id))}):null}function F3({toasts:t}){return J.jsx("div",{className:"toasts","aria-live":"polite",children:t.map(e=>J.jsx("div",{className:`toast ${e.tone}`,children:e.text},e.id))})}const oh=[{id:"select",key:"1",icon:J.jsx(x3,{size:22}),get label(){return F("Selecionar","Select")},get hint(){return F("Clique num humano para ver o inventário","Click a human to see their inventory")}},{id:"human",key:"2",icon:J.jsx(T3,{size:22}),get label(){return F("Humano","Human")},get hint(){return F("Clique num tile livre para soltar um humano","Click a free tile to drop a human")}}];function O3({tool:t,onTool:e}){const n=oh.find(i=>i.id===t);return J.jsxs("div",{className:"toolbar-wrap",children:[J.jsx("div",{className:"tool-hint",children:n.hint}),J.jsx("div",{className:"toolbar panel",role:"toolbar","aria-label":F("Ferramentas","Tools"),children:oh.map(i=>J.jsxs("button",{className:t===i.id?"tool active":"tool","aria-pressed":t===i.id,"aria-label":i.label,title:`${i.label} (${i.key})`,onClick:()=>e(i.id),children:[i.icon,J.jsx("span",{className:"tool-key",children:i.key}),J.jsx("span",{className:"tool-label",children:i.label})]},i.id))})]})}function z3({v:t}){return!t.plots&&!t.chickens?null:J.jsxs("div",{className:"village",children:[t.plots>0&&J.jsxs("span",{title:F(`Canteiros da roça (${t.ripe} maduros)`,`Farm plots (${t.ripe} ripe)`),children:[J.jsx(cy,{size:15})," ",t.ripe,"/",t.plots]}),t.chickens>0&&J.jsxs("span",{title:F("Galinhas nos cercados","Chickens in pens"),children:[J.jsx(a3,{size:15})," ",t.chickens]}),t.chickens>0&&J.jsxs("span",{title:F("Ovos esperando nos cercados","Eggs waiting in pens"),children:[J.jsx(p3,{size:15})," ",t.eggs]})]})}const B3=[0,1,2,3,4];function G3(t){const{snap:e}=t;return J.jsxs("div",{className:"topbar panel",children:[J.jsxs("div",{className:`clock ${e.night?"night":"day"}`,title:e.night?F("Noite","Night"):F("Dia","Day"),children:[e.night?J.jsx(_3,{size:18}):J.jsx(w3,{size:18}),J.jsxs("span",{children:[F("Dia","Day")," ",e.day]}),J.jsx("b",{children:e.clock})]}),J.jsx("div",{className:"seg",role:"group","aria-label":F("Velocidade","Speed"),children:B3.map(n=>{const i=n?F(`Velocidade ${n}`,`Speed ${n}`):F("Pausar (espaço)","Pause (space)");return J.jsx("button",{className:t.speed===n?"on":"",title:i,"aria-label":i,onClick:()=>t.onSpeed(n),children:n?J.jsx("span",{className:"speed-num",children:n}):J.jsx(y3,{size:16})},n)})}),J.jsxs("div",{className:"pop",title:F("Humanos vivos / limite (cada casa pronta e cada andar liberam mais 2)","Living humans / limit (each finished house and each floor add 2)"),children:[J.jsx(A3,{size:16}),e.alive,"/",e.popCap]}),J.jsx(z3,{v:e.village}),J.jsx("button",{className:"btn ghost icon",title:F("Como jogar","How to play"),"aria-label":F("Como jogar","How to play"),onClick:t.onHelp,children:J.jsx(bp,{size:18})}),J.jsx("button",{className:"btn ghost icon",title:F("Menu (Esc)","Menu (Esc)"),"aria-label":"Menu",onClick:t.onMenu,children:J.jsx(v3,{size:18})})]})}function H3(){const[t,e]=je.useState("menu"),[n,i]=je.useState(rh),[r,s]=je.useState(0),[o,a]=je.useState("select"),[l,c]=je.useState(1),[v,m]=je.useState(!1),[u,p]=je.useState(!1),[h,x]=je.useState(null),[g,d]=je.useState([]),[f,_]=je.useState({won:!1,lost:!1}),[y,w]=je.useState(Rx()),E=$=>{CC($),w($)},[S,M]=je.useState([]),C=je.useRef(new Set),T=je.useRef(1),L=je.useMemo(()=>wR(n),[n]),N=je.useRef(null),D=je.useRef(null),P=je.useRef(t);P.current=t;const U=je.useCallback(($,B)=>{const b=Date.now()+Math.random();d(O=>[...O.slice(-4),{id:b,text:$,tone:B}]),setTimeout(()=>d(O=>O.filter(W=>W.id!==b)),5e3)},[]);je.useEffect(()=>{if(!N.current)return;const $=j2(N.current,L,{onEvent:(B,b)=>{P.current==="game"&&U(B,b)},onSelect:()=>{},onToolDone:()=>a("select")});return $.setMenu(P.current==="menu"),D.current=$,x($.snapshot()),_({won:!1,lost:!1}),C.current=new Set,M([]),()=>{D.current=null,$.dispose()}},[L,r,U]),je.useEffect(()=>{const $=setInterval(()=>D.current&&x(D.current.snapshot()),200);return()=>clearInterval($)},[]);const G=D.current;je.useEffect(()=>{if(!h||t!=="game")return;const $=h.objectives.filter(B=>B.done&&!C.current.has(B.id));if($.length){for(const B of $)C.current.add(B.id);M(B=>[...B,...$])}},[h,t]),je.useEffect(()=>{l>0&&(T.current=l)},[l]);const I=t==="game"?S[0]:void 0,X=v||u||I||t==="menu"?0:l;je.useEffect(()=>{var $;return($=D.current)==null?void 0:$.setSpeed(X)},[X,r,L]),je.useEffect(()=>{var $;return($=D.current)==null?void 0:$.setTool(o)},[o,r,L]),je.useEffect(()=>{var $;return($=D.current)==null?void 0:$.setMenu(t==="menu")},[t,r,L]);const V=$=>{i($),s(B=>B+1),a("select"),c(1),m(!1),d([]),e("game")},K=()=>{m(!1),s($=>$+1),e("menu")};je.useEffect(()=>{const $=B=>{if(!(t!=="game"||document.activeElement instanceof HTMLInputElement)){if(I){(B.key==="Escape"||B.key==="Enter"||B.key===" ")&&(B.preventDefault(),M(b=>b.slice(1)));return}if(B.key==="Escape")u?p(!1):o!=="select"?a("select"):m(b=>!b);else if(B.key===" ")B.preventDefault(),c(b=>b===0?T.current:0);else{const b=oh.find(O=>O.key===B.key);b&&a(b.id)}}};return window.addEventListener("keydown",$),()=>window.removeEventListener("keydown",$)},[t,u,o,I]);const ie=(h==null?void 0:h.humans.find($=>$.id===h.selected))??null,z=h&&t==="game"&&(h.won&&!f.won||h.lost&&!f.lost);return J.jsxs("div",{className:`app tool-${o}`,children:[J.jsx("div",{ref:N,className:"stage"}),t==="menu"&&J.jsx(N3,{seed:n,lang:y,onLang:E,onStart:V,onHelp:()=>p(!0)}),t==="game"&&h&&J.jsxs(J.Fragment,{children:[J.jsx(G3,{snap:h,speed:l,onSpeed:c,onMenu:()=>m(!0),onHelp:()=>p(!0)}),J.jsx(k3,{humans:h.humans,selected:h.selected,onSelect:$=>G==null?void 0:G.select($)}),J.jsx(I3,{objectives:h.objectives}),ie&&J.jsx(D3,{human:ie,following:h.following,onFollow:$=>G==null?void 0:G.setFollow($),onClose:()=>G==null?void 0:G.select(null)}),J.jsx(O3,{tool:o,onTool:a}),J.jsx(F3,{toasts:g})]}),v&&t==="game"&&J.jsx(U3,{seed:n,lang:y,onLang:E,onResume:()=>m(!1),onRestart:()=>V(n),onMenu:K,onHelp:()=>p(!0)}),z&&J.jsx(C3,{won:h.won&&!f.won,day:h.day,onContinue:()=>_({won:h.won,lost:h.lost}),onRestart:()=>V(n),onMenu:K}),I&&h&&!z&&J.jsx(b3,{objective:I,done:h.objectives.filter($=>$.done).length,total:h.objectives.length,onClose:()=>M($=>$.slice(1))}),u&&J.jsx(R3,{onClose:()=>p(!1)})]})}document.title=bx;document.documentElement.lang=Rx()==="pt"?"pt-BR":"en";U_(document.getElementById("root")).render(J.jsx(je.StrictMode,{children:J.jsx(H3,{})}));
