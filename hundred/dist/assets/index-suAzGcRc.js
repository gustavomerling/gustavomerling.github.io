(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var A0={exports:{}},Ic={},b0={exports:{}},Ke={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ca=Symbol.for("react.element"),Ty=Symbol.for("react.portal"),Ay=Symbol.for("react.fragment"),by=Symbol.for("react.strict_mode"),Cy=Symbol.for("react.profiler"),Ry=Symbol.for("react.provider"),Py=Symbol.for("react.context"),Ly=Symbol.for("react.forward_ref"),Dy=Symbol.for("react.suspense"),Ny=Symbol.for("react.memo"),Iy=Symbol.for("react.lazy"),Vp=Symbol.iterator;function Uy(t){return t===null||typeof t!="object"?null:(t=Vp&&t[Vp]||t["@@iterator"],typeof t=="function"?t:null)}var C0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R0=Object.assign,P0={};function fo(t,e,n){this.props=t,this.context=e,this.refs=P0,this.updater=n||C0}fo.prototype.isReactComponent={};fo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};fo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function L0(){}L0.prototype=fo.prototype;function sh(t,e,n){this.props=t,this.context=e,this.refs=P0,this.updater=n||C0}var oh=sh.prototype=new L0;oh.constructor=sh;R0(oh,fo.prototype);oh.isPureReactComponent=!0;var Wp=Array.isArray,D0=Object.prototype.hasOwnProperty,ah={current:null},N0={key:!0,ref:!0,__self:!0,__source:!0};function I0(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)D0.call(e,i)&&!N0.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ca,type:t,key:s,ref:o,props:r,_owner:ah.current}}function ky(t,e){return{$$typeof:Ca,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function lh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ca}function Fy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Xp=/\/+/g;function iu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Fy(""+t.key):e.toString(36)}function Il(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ca:case Ty:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+iu(o,0):i,Wp(r)?(n="",t!=null&&(n=t.replace(Xp,"$&/")+"/"),Il(r,e,n,"",function(c){return c})):r!=null&&(lh(r)&&(r=ky(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Xp,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Wp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+iu(s,a);o+=Il(s,e,n,l,r)}else if(l=Uy(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+iu(s,a++),o+=Il(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Oa(t,e,n){if(t==null)return t;var i=[],r=0;return Il(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Oy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Mn={current:null},Ul={transition:null},zy={ReactCurrentDispatcher:Mn,ReactCurrentBatchConfig:Ul,ReactCurrentOwner:ah};function U0(){throw Error("act(...) is not supported in production builds of React.")}Ke.Children={map:Oa,forEach:function(t,e,n){Oa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Oa(t,function(){e++}),e},toArray:function(t){return Oa(t,function(e){return e})||[]},only:function(t){if(!lh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ke.Component=fo;Ke.Fragment=Ay;Ke.Profiler=Cy;Ke.PureComponent=sh;Ke.StrictMode=by;Ke.Suspense=Dy;Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=zy;Ke.act=U0;Ke.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=R0({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=ah.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)D0.call(e,l)&&!N0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Ca,type:t.type,key:r,ref:s,props:i,_owner:o}};Ke.createContext=function(t){return t={$$typeof:Py,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Ry,_context:t},t.Consumer=t};Ke.createElement=I0;Ke.createFactory=function(t){var e=I0.bind(null,t);return e.type=t,e};Ke.createRef=function(){return{current:null}};Ke.forwardRef=function(t){return{$$typeof:Ly,render:t}};Ke.isValidElement=lh;Ke.lazy=function(t){return{$$typeof:Iy,_payload:{_status:-1,_result:t},_init:Oy}};Ke.memo=function(t,e){return{$$typeof:Ny,type:t,compare:e===void 0?null:e}};Ke.startTransition=function(t){var e=Ul.transition;Ul.transition={};try{t()}finally{Ul.transition=e}};Ke.unstable_act=U0;Ke.useCallback=function(t,e){return Mn.current.useCallback(t,e)};Ke.useContext=function(t){return Mn.current.useContext(t)};Ke.useDebugValue=function(){};Ke.useDeferredValue=function(t){return Mn.current.useDeferredValue(t)};Ke.useEffect=function(t,e){return Mn.current.useEffect(t,e)};Ke.useId=function(){return Mn.current.useId()};Ke.useImperativeHandle=function(t,e,n){return Mn.current.useImperativeHandle(t,e,n)};Ke.useInsertionEffect=function(t,e){return Mn.current.useInsertionEffect(t,e)};Ke.useLayoutEffect=function(t,e){return Mn.current.useLayoutEffect(t,e)};Ke.useMemo=function(t,e){return Mn.current.useMemo(t,e)};Ke.useReducer=function(t,e,n){return Mn.current.useReducer(t,e,n)};Ke.useRef=function(t){return Mn.current.useRef(t)};Ke.useState=function(t){return Mn.current.useState(t)};Ke.useSyncExternalStore=function(t,e,n){return Mn.current.useSyncExternalStore(t,e,n)};Ke.useTransition=function(){return Mn.current.useTransition()};Ke.version="18.3.1";b0.exports=Ke;var qe=b0.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var By=qe,Gy=Symbol.for("react.element"),Hy=Symbol.for("react.fragment"),Vy=Object.prototype.hasOwnProperty,Wy=By.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Xy={key:!0,ref:!0,__self:!0,__source:!0};function k0(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Vy.call(e,i)&&!Xy.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Gy,type:t,key:s,ref:o,props:r,_owner:Wy.current}}Ic.Fragment=Hy;Ic.jsx=k0;Ic.jsxs=k0;A0.exports=Ic;var K=A0.exports,F0={exports:{}},Gn={},O0={exports:{}},z0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(Y,H){var J=Y.length;Y.push(H);e:for(;0<J;){var ne=J-1>>>1,z=Y[ne];if(0<r(z,H))Y[ne]=H,Y[J]=z,J=ne;else break e}}function n(Y){return Y.length===0?null:Y[0]}function i(Y){if(Y.length===0)return null;var H=Y[0],J=Y.pop();if(J!==H){Y[0]=J;e:for(var ne=0,z=Y.length,V=z>>>1;ne<V;){var F=2*(ne+1)-1,R=Y[F],U=F+1,X=Y[U];if(0>r(R,J))U<z&&0>r(X,R)?(Y[ne]=X,Y[U]=J,ne=U):(Y[ne]=R,Y[F]=J,ne=F);else if(U<z&&0>r(X,J))Y[ne]=X,Y[U]=J,ne=U;else break e}}return H}function r(Y,H){var J=Y.sortIndex-H.sortIndex;return J!==0?J:Y.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],v=1,p=null,u=3,m=!1,h=!1,x=!1,g=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,f=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(Y){for(var H=n(c);H!==null;){if(H.callback===null)i(c);else if(H.startTime<=Y)i(c),H.sortIndex=H.expirationTime,e(l,H);else break;H=n(c)}}function S(Y){if(x=!1,_(Y),!h)if(n(l)!==null)h=!0,W(w);else{var H=n(c);H!==null&&B(S,H.startTime-Y)}}function w(Y,H){h=!1,x&&(x=!1,d(M),M=-1),m=!0;var J=u;try{for(_(H),p=n(l);p!==null&&(!(p.expirationTime>H)||Y&&!P());){var ne=p.callback;if(typeof ne=="function"){p.callback=null,u=p.priorityLevel;var z=ne(p.expirationTime<=H);H=t.unstable_now(),typeof z=="function"?p.callback=z:p===n(l)&&i(l),_(H)}else i(l);p=n(l)}if(p!==null)var V=!0;else{var F=n(c);F!==null&&B(S,F.startTime-H),V=!1}return V}finally{p=null,u=J,m=!1}}var E=!1,y=null,M=-1,T=5,A=-1;function P(){return!(t.unstable_now()-A<T)}function k(){if(y!==null){var Y=t.unstable_now();A=Y;var H=!0;try{H=y(!0,Y)}finally{H?L():(E=!1,y=null)}}else E=!1}var L;if(typeof f=="function")L=function(){f(k)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,O=D.port2;D.port1.onmessage=k,L=function(){O.postMessage(null)}}else L=function(){g(k,0)};function W(Y){y=Y,E||(E=!0,L())}function B(Y,H){M=g(function(){Y(t.unstable_now())},H)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(Y){Y.callback=null},t.unstable_continueExecution=function(){h||m||(h=!0,W(w))},t.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<Y?Math.floor(1e3/Y):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(Y){switch(u){case 1:case 2:case 3:var H=3;break;default:H=u}var J=u;u=H;try{return Y()}finally{u=J}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(Y,H){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var J=u;u=Y;try{return H()}finally{u=J}},t.unstable_scheduleCallback=function(Y,H,J){var ne=t.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?ne+J:ne):J=ne,Y){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=J+z,Y={id:v++,callback:H,priorityLevel:Y,startTime:J,expirationTime:z,sortIndex:-1},J>ne?(Y.sortIndex=J,e(c,Y),n(l)===null&&Y===n(c)&&(x?(d(M),M=-1):x=!0,B(S,J-ne))):(Y.sortIndex=z,e(l,Y),h||m||(h=!0,W(w))),Y},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(Y){var H=u;return function(){var J=u;u=H;try{return Y.apply(this,arguments)}finally{u=J}}}})(z0);O0.exports=z0;var $y=O0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yy=qe,Bn=$y;function fe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var B0=new Set,ra={};function cs(t,e){eo(t,e),eo(t+"Capture",e)}function eo(t,e){for(ra[t]=e,t=0;t<e.length;t++)B0.add(e[t])}var qi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),hd=Object.prototype.hasOwnProperty,jy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,$p={},Yp={};function qy(t){return hd.call(Yp,t)?!0:hd.call($p,t)?!1:jy.test(t)?Yp[t]=!0:($p[t]=!0,!1)}function Zy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Ky(t,e,n,i){if(e===null||typeof e>"u"||Zy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function En(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var rn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){rn[t]=new En(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];rn[e]=new En(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){rn[t]=new En(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){rn[t]=new En(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){rn[t]=new En(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){rn[t]=new En(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){rn[t]=new En(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){rn[t]=new En(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){rn[t]=new En(t,5,!1,t.toLowerCase(),null,!1,!1)});var ch=/[\-:]([a-z])/g;function uh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(ch,uh);rn[e]=new En(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(ch,uh);rn[e]=new En(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(ch,uh);rn[e]=new En(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){rn[t]=new En(t,1,!1,t.toLowerCase(),null,!1,!1)});rn.xlinkHref=new En("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){rn[t]=new En(t,1,!1,t.toLowerCase(),null,!0,!0)});function dh(t,e,n,i){var r=rn.hasOwnProperty(e)?rn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Ky(e,n,r,i)&&(n=null),i||r===null?qy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var er=Yy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,za=Symbol.for("react.element"),Ns=Symbol.for("react.portal"),Is=Symbol.for("react.fragment"),fh=Symbol.for("react.strict_mode"),pd=Symbol.for("react.profiler"),G0=Symbol.for("react.provider"),H0=Symbol.for("react.context"),hh=Symbol.for("react.forward_ref"),md=Symbol.for("react.suspense"),gd=Symbol.for("react.suspense_list"),ph=Symbol.for("react.memo"),ur=Symbol.for("react.lazy"),V0=Symbol.for("react.offscreen"),jp=Symbol.iterator;function xo(t){return t===null||typeof t!="object"?null:(t=jp&&t[jp]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Object.assign,ru;function Oo(t){if(ru===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ru=e&&e[1]||""}return`
`+ru+t}var su=!1;function ou(t,e){if(!t||su)return"";su=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{su=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Oo(t):""}function Jy(t){switch(t.tag){case 5:return Oo(t.type);case 16:return Oo("Lazy");case 13:return Oo("Suspense");case 19:return Oo("SuspenseList");case 0:case 2:case 15:return t=ou(t.type,!1),t;case 11:return t=ou(t.type.render,!1),t;case 1:return t=ou(t.type,!0),t;default:return""}}function vd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Is:return"Fragment";case Ns:return"Portal";case pd:return"Profiler";case fh:return"StrictMode";case md:return"Suspense";case gd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case H0:return(t.displayName||"Context")+".Consumer";case G0:return(t._context.displayName||"Context")+".Provider";case hh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ph:return e=t.displayName||null,e!==null?e:vd(t.type)||"Memo";case ur:e=t._payload,t=t._init;try{return vd(t(e))}catch{}}return null}function Qy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return vd(e);case 8:return e===fh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Cr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function W0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function eS(t){var e=W0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ba(t){t._valueTracker||(t._valueTracker=eS(t))}function X0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=W0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ec(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function _d(t,e){var n=e.checked;return Ct({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function qp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Cr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function $0(t,e){e=e.checked,e!=null&&dh(t,"checked",e,!1)}function xd(t,e){$0(t,e);var n=Cr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?yd(t,e.type,n):e.hasOwnProperty("defaultValue")&&yd(t,e.type,Cr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Zp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function yd(t,e,n){(e!=="number"||ec(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var zo=Array.isArray;function $s(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Cr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Sd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(fe(91));return Ct({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Kp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(fe(92));if(zo(n)){if(1<n.length)throw Error(fe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Cr(n)}}function Y0(t,e){var n=Cr(e.value),i=Cr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Jp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function j0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Md(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?j0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ga,q0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ga=Ga||document.createElement("div"),Ga.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ga.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function sa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Xo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},tS=["Webkit","ms","Moz","O"];Object.keys(Xo).forEach(function(t){tS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Xo[e]=Xo[t]})});function Z0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Xo.hasOwnProperty(t)&&Xo[t]?(""+e).trim():e+"px"}function K0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Z0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var nS=Ct({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ed(t,e){if(e){if(nS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(fe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(fe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(fe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(fe(62))}}function wd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Td=null;function mh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ad=null,Ys=null,js=null;function Qp(t){if(t=La(t)){if(typeof Ad!="function")throw Error(fe(280));var e=t.stateNode;e&&(e=zc(e),Ad(t.stateNode,t.type,e))}}function J0(t){Ys?js?js.push(t):js=[t]:Ys=t}function Q0(){if(Ys){var t=Ys,e=js;if(js=Ys=null,Qp(t),e)for(t=0;t<e.length;t++)Qp(e[t])}}function ev(t,e){return t(e)}function tv(){}var au=!1;function nv(t,e,n){if(au)return t(e,n);au=!0;try{return ev(t,e,n)}finally{au=!1,(Ys!==null||js!==null)&&(tv(),Q0())}}function oa(t,e){var n=t.stateNode;if(n===null)return null;var i=zc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(fe(231,e,typeof n));return n}var bd=!1;if(qi)try{var yo={};Object.defineProperty(yo,"passive",{get:function(){bd=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{bd=!1}function iS(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(v){this.onError(v)}}var $o=!1,tc=null,nc=!1,Cd=null,rS={onError:function(t){$o=!0,tc=t}};function sS(t,e,n,i,r,s,o,a,l){$o=!1,tc=null,iS.apply(rS,arguments)}function oS(t,e,n,i,r,s,o,a,l){if(sS.apply(this,arguments),$o){if($o){var c=tc;$o=!1,tc=null}else throw Error(fe(198));nc||(nc=!0,Cd=c)}}function us(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function iv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function em(t){if(us(t)!==t)throw Error(fe(188))}function aS(t){var e=t.alternate;if(!e){if(e=us(t),e===null)throw Error(fe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return em(r),t;if(s===i)return em(r),e;s=s.sibling}throw Error(fe(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(fe(189))}}if(n.alternate!==i)throw Error(fe(190))}if(n.tag!==3)throw Error(fe(188));return n.stateNode.current===n?t:e}function rv(t){return t=aS(t),t!==null?sv(t):null}function sv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=sv(t);if(e!==null)return e;t=t.sibling}return null}var ov=Bn.unstable_scheduleCallback,tm=Bn.unstable_cancelCallback,lS=Bn.unstable_shouldYield,cS=Bn.unstable_requestPaint,Dt=Bn.unstable_now,uS=Bn.unstable_getCurrentPriorityLevel,gh=Bn.unstable_ImmediatePriority,av=Bn.unstable_UserBlockingPriority,ic=Bn.unstable_NormalPriority,dS=Bn.unstable_LowPriority,lv=Bn.unstable_IdlePriority,Uc=null,bi=null;function fS(t){if(bi&&typeof bi.onCommitFiberRoot=="function")try{bi.onCommitFiberRoot(Uc,t,void 0,(t.current.flags&128)===128)}catch{}}var hi=Math.clz32?Math.clz32:mS,hS=Math.log,pS=Math.LN2;function mS(t){return t>>>=0,t===0?32:31-(hS(t)/pS|0)|0}var Ha=64,Va=4194304;function Bo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function rc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Bo(a):(s&=o,s!==0&&(i=Bo(s)))}else o=n&~r,o!==0?i=Bo(o):s!==0&&(i=Bo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-hi(e),r=1<<n,i|=t[n],e&=~r;return i}function gS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-hi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=gS(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Rd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function cv(){var t=Ha;return Ha<<=1,!(Ha&4194240)&&(Ha=64),t}function lu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ra(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-hi(e),t[e]=n}function _S(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-hi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function vh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-hi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ht=0;function uv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var dv,_h,fv,hv,pv,Pd=!1,Wa=[],yr=null,Sr=null,Mr=null,aa=new Map,la=new Map,fr=[],xS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function nm(t,e){switch(t){case"focusin":case"focusout":yr=null;break;case"dragenter":case"dragleave":Sr=null;break;case"mouseover":case"mouseout":Mr=null;break;case"pointerover":case"pointerout":aa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":la.delete(e.pointerId)}}function So(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=La(e),e!==null&&_h(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function yS(t,e,n,i,r){switch(e){case"focusin":return yr=So(yr,t,e,n,i,r),!0;case"dragenter":return Sr=So(Sr,t,e,n,i,r),!0;case"mouseover":return Mr=So(Mr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return aa.set(s,So(aa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,la.set(s,So(la.get(s)||null,t,e,n,i,r)),!0}return!1}function mv(t){var e=jr(t.target);if(e!==null){var n=us(e);if(n!==null){if(e=n.tag,e===13){if(e=iv(n),e!==null){t.blockedOn=e,pv(t.priority,function(){fv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Ld(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Td=i,n.target.dispatchEvent(i),Td=null}else return e=La(n),e!==null&&_h(e),t.blockedOn=n,!1;e.shift()}return!0}function im(t,e,n){kl(t)&&n.delete(e)}function SS(){Pd=!1,yr!==null&&kl(yr)&&(yr=null),Sr!==null&&kl(Sr)&&(Sr=null),Mr!==null&&kl(Mr)&&(Mr=null),aa.forEach(im),la.forEach(im)}function Mo(t,e){t.blockedOn===e&&(t.blockedOn=null,Pd||(Pd=!0,Bn.unstable_scheduleCallback(Bn.unstable_NormalPriority,SS)))}function ca(t){function e(r){return Mo(r,t)}if(0<Wa.length){Mo(Wa[0],t);for(var n=1;n<Wa.length;n++){var i=Wa[n];i.blockedOn===t&&(i.blockedOn=null)}}for(yr!==null&&Mo(yr,t),Sr!==null&&Mo(Sr,t),Mr!==null&&Mo(Mr,t),aa.forEach(e),la.forEach(e),n=0;n<fr.length;n++)i=fr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<fr.length&&(n=fr[0],n.blockedOn===null);)mv(n),n.blockedOn===null&&fr.shift()}var qs=er.ReactCurrentBatchConfig,sc=!0;function MS(t,e,n,i){var r=ht,s=qs.transition;qs.transition=null;try{ht=1,xh(t,e,n,i)}finally{ht=r,qs.transition=s}}function ES(t,e,n,i){var r=ht,s=qs.transition;qs.transition=null;try{ht=4,xh(t,e,n,i)}finally{ht=r,qs.transition=s}}function xh(t,e,n,i){if(sc){var r=Ld(t,e,n,i);if(r===null)_u(t,e,i,oc,n),nm(t,i);else if(yS(r,t,e,n,i))i.stopPropagation();else if(nm(t,i),e&4&&-1<xS.indexOf(t)){for(;r!==null;){var s=La(r);if(s!==null&&dv(s),s=Ld(t,e,n,i),s===null&&_u(t,e,i,oc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else _u(t,e,i,null,n)}}var oc=null;function Ld(t,e,n,i){if(oc=null,t=mh(i),t=jr(t),t!==null)if(e=us(t),e===null)t=null;else if(n=e.tag,n===13){if(t=iv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return oc=t,null}function gv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uS()){case gh:return 1;case av:return 4;case ic:case dS:return 16;case lv:return 536870912;default:return 16}default:return 16}}var mr=null,yh=null,Fl=null;function vv(){if(Fl)return Fl;var t,e=yh,n=e.length,i,r="value"in mr?mr.value:mr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Fl=r.slice(t,1<i?1-i:void 0)}function Ol(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Xa(){return!0}function rm(){return!1}function Hn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xa:rm,this.isPropagationStopped=rm,this}return Ct(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xa)},persist:function(){},isPersistent:Xa}),e}var ho={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sh=Hn(ho),Pa=Ct({},ho,{view:0,detail:0}),wS=Hn(Pa),cu,uu,Eo,kc=Ct({},Pa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Eo&&(Eo&&t.type==="mousemove"?(cu=t.screenX-Eo.screenX,uu=t.screenY-Eo.screenY):uu=cu=0,Eo=t),cu)},movementY:function(t){return"movementY"in t?t.movementY:uu}}),sm=Hn(kc),TS=Ct({},kc,{dataTransfer:0}),AS=Hn(TS),bS=Ct({},Pa,{relatedTarget:0}),du=Hn(bS),CS=Ct({},ho,{animationName:0,elapsedTime:0,pseudoElement:0}),RS=Hn(CS),PS=Ct({},ho,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),LS=Hn(PS),DS=Ct({},ho,{data:0}),om=Hn(DS),NS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},IS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},US={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=US[t])?!!e[t]:!1}function Mh(){return kS}var FS=Ct({},Pa,{key:function(t){if(t.key){var e=NS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ol(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?IS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mh,charCode:function(t){return t.type==="keypress"?Ol(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ol(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),OS=Hn(FS),zS=Ct({},kc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),am=Hn(zS),BS=Ct({},Pa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mh}),GS=Hn(BS),HS=Ct({},ho,{propertyName:0,elapsedTime:0,pseudoElement:0}),VS=Hn(HS),WS=Ct({},kc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),XS=Hn(WS),$S=[9,13,27,32],Eh=qi&&"CompositionEvent"in window,Yo=null;qi&&"documentMode"in document&&(Yo=document.documentMode);var YS=qi&&"TextEvent"in window&&!Yo,_v=qi&&(!Eh||Yo&&8<Yo&&11>=Yo),lm=" ",cm=!1;function xv(t,e){switch(t){case"keyup":return $S.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Us=!1;function jS(t,e){switch(t){case"compositionend":return yv(e);case"keypress":return e.which!==32?null:(cm=!0,lm);case"textInput":return t=e.data,t===lm&&cm?null:t;default:return null}}function qS(t,e){if(Us)return t==="compositionend"||!Eh&&xv(t,e)?(t=vv(),Fl=yh=mr=null,Us=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return _v&&e.locale!=="ko"?null:e.data;default:return null}}var ZS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function um(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ZS[t.type]:e==="textarea"}function Sv(t,e,n,i){J0(i),e=ac(e,"onChange"),0<e.length&&(n=new Sh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var jo=null,ua=null;function KS(t){Dv(t,0)}function Fc(t){var e=Os(t);if(X0(e))return t}function JS(t,e){if(t==="change")return e}var Mv=!1;if(qi){var fu;if(qi){var hu="oninput"in document;if(!hu){var dm=document.createElement("div");dm.setAttribute("oninput","return;"),hu=typeof dm.oninput=="function"}fu=hu}else fu=!1;Mv=fu&&(!document.documentMode||9<document.documentMode)}function fm(){jo&&(jo.detachEvent("onpropertychange",Ev),ua=jo=null)}function Ev(t){if(t.propertyName==="value"&&Fc(ua)){var e=[];Sv(e,ua,t,mh(t)),nv(KS,e)}}function QS(t,e,n){t==="focusin"?(fm(),jo=e,ua=n,jo.attachEvent("onpropertychange",Ev)):t==="focusout"&&fm()}function eM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Fc(ua)}function tM(t,e){if(t==="click")return Fc(e)}function nM(t,e){if(t==="input"||t==="change")return Fc(e)}function iM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var gi=typeof Object.is=="function"?Object.is:iM;function da(t,e){if(gi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!hd.call(e,r)||!gi(t[r],e[r]))return!1}return!0}function hm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function pm(t,e){var n=hm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=hm(n)}}function wv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?wv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Tv(){for(var t=window,e=ec();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ec(t.document)}return e}function wh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function rM(t){var e=Tv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&wv(n.ownerDocument.documentElement,n)){if(i!==null&&wh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=pm(n,s);var o=pm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var sM=qi&&"documentMode"in document&&11>=document.documentMode,ks=null,Dd=null,qo=null,Nd=!1;function mm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Nd||ks==null||ks!==ec(i)||(i=ks,"selectionStart"in i&&wh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),qo&&da(qo,i)||(qo=i,i=ac(Dd,"onSelect"),0<i.length&&(e=new Sh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ks)))}function $a(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Fs={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionend:$a("Transition","TransitionEnd")},pu={},Av={};qi&&(Av=document.createElement("div").style,"AnimationEvent"in window||(delete Fs.animationend.animation,delete Fs.animationiteration.animation,delete Fs.animationstart.animation),"TransitionEvent"in window||delete Fs.transitionend.transition);function Oc(t){if(pu[t])return pu[t];if(!Fs[t])return t;var e=Fs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Av)return pu[t]=e[n];return t}var bv=Oc("animationend"),Cv=Oc("animationiteration"),Rv=Oc("animationstart"),Pv=Oc("transitionend"),Lv=new Map,gm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ir(t,e){Lv.set(t,e),cs(e,[t])}for(var mu=0;mu<gm.length;mu++){var gu=gm[mu],oM=gu.toLowerCase(),aM=gu[0].toUpperCase()+gu.slice(1);Ir(oM,"on"+aM)}Ir(bv,"onAnimationEnd");Ir(Cv,"onAnimationIteration");Ir(Rv,"onAnimationStart");Ir("dblclick","onDoubleClick");Ir("focusin","onFocus");Ir("focusout","onBlur");Ir(Pv,"onTransitionEnd");eo("onMouseEnter",["mouseout","mouseover"]);eo("onMouseLeave",["mouseout","mouseover"]);eo("onPointerEnter",["pointerout","pointerover"]);eo("onPointerLeave",["pointerout","pointerover"]);cs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));cs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));cs("onBeforeInput",["compositionend","keypress","textInput","paste"]);cs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Go));function vm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,oS(i,e,void 0,t),t.currentTarget=null}function Dv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;vm(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;vm(r,a,c),s=l}}}if(nc)throw t=Cd,nc=!1,Cd=null,t}function xt(t,e){var n=e[Od];n===void 0&&(n=e[Od]=new Set);var i=t+"__bubble";n.has(i)||(Nv(e,t,2,!1),n.add(i))}function vu(t,e,n){var i=0;e&&(i|=4),Nv(n,t,i,e)}var Ya="_reactListening"+Math.random().toString(36).slice(2);function fa(t){if(!t[Ya]){t[Ya]=!0,B0.forEach(function(n){n!=="selectionchange"&&(lM.has(n)||vu(n,!1,t),vu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ya]||(e[Ya]=!0,vu("selectionchange",!1,e))}}function Nv(t,e,n,i){switch(gv(e)){case 1:var r=MS;break;case 4:r=ES;break;default:r=xh}n=r.bind(null,e,n,t),r=void 0,!bd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function _u(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=jr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}nv(function(){var c=s,v=mh(n),p=[];e:{var u=Lv.get(t);if(u!==void 0){var m=Sh,h=t;switch(t){case"keypress":if(Ol(n)===0)break e;case"keydown":case"keyup":m=OS;break;case"focusin":h="focus",m=du;break;case"focusout":h="blur",m=du;break;case"beforeblur":case"afterblur":m=du;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=AS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=GS;break;case bv:case Cv:case Rv:m=RS;break;case Pv:m=VS;break;case"scroll":m=wS;break;case"wheel":m=XS;break;case"copy":case"cut":case"paste":m=LS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=am}var x=(e&4)!==0,g=!x&&t==="scroll",d=x?u!==null?u+"Capture":null:u;x=[];for(var f=c,_;f!==null;){_=f;var S=_.stateNode;if(_.tag===5&&S!==null&&(_=S,d!==null&&(S=oa(f,d),S!=null&&x.push(ha(f,S,_)))),g)break;f=f.return}0<x.length&&(u=new m(u,h,null,n,v),p.push({event:u,listeners:x}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",u&&n!==Td&&(h=n.relatedTarget||n.fromElement)&&(jr(h)||h[Zi]))break e;if((m||u)&&(u=v.window===v?v:(u=v.ownerDocument)?u.defaultView||u.parentWindow:window,m?(h=n.relatedTarget||n.toElement,m=c,h=h?jr(h):null,h!==null&&(g=us(h),h!==g||h.tag!==5&&h.tag!==6)&&(h=null)):(m=null,h=c),m!==h)){if(x=sm,S="onMouseLeave",d="onMouseEnter",f="mouse",(t==="pointerout"||t==="pointerover")&&(x=am,S="onPointerLeave",d="onPointerEnter",f="pointer"),g=m==null?u:Os(m),_=h==null?u:Os(h),u=new x(S,f+"leave",m,n,v),u.target=g,u.relatedTarget=_,S=null,jr(v)===c&&(x=new x(d,f+"enter",h,n,v),x.target=_,x.relatedTarget=g,S=x),g=S,m&&h)t:{for(x=m,d=h,f=0,_=x;_;_=fs(_))f++;for(_=0,S=d;S;S=fs(S))_++;for(;0<f-_;)x=fs(x),f--;for(;0<_-f;)d=fs(d),_--;for(;f--;){if(x===d||d!==null&&x===d.alternate)break t;x=fs(x),d=fs(d)}x=null}else x=null;m!==null&&_m(p,u,m,x,!1),h!==null&&g!==null&&_m(p,g,h,x,!0)}}e:{if(u=c?Os(c):window,m=u.nodeName&&u.nodeName.toLowerCase(),m==="select"||m==="input"&&u.type==="file")var w=JS;else if(um(u))if(Mv)w=nM;else{w=eM;var E=QS}else(m=u.nodeName)&&m.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(w=tM);if(w&&(w=w(t,c))){Sv(p,w,n,v);break e}E&&E(t,u,c),t==="focusout"&&(E=u._wrapperState)&&E.controlled&&u.type==="number"&&yd(u,"number",u.value)}switch(E=c?Os(c):window,t){case"focusin":(um(E)||E.contentEditable==="true")&&(ks=E,Dd=c,qo=null);break;case"focusout":qo=Dd=ks=null;break;case"mousedown":Nd=!0;break;case"contextmenu":case"mouseup":case"dragend":Nd=!1,mm(p,n,v);break;case"selectionchange":if(sM)break;case"keydown":case"keyup":mm(p,n,v)}var y;if(Eh)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Us?xv(t,n)&&(M="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(_v&&n.locale!=="ko"&&(Us||M!=="onCompositionStart"?M==="onCompositionEnd"&&Us&&(y=vv()):(mr=v,yh="value"in mr?mr.value:mr.textContent,Us=!0)),E=ac(c,M),0<E.length&&(M=new om(M,t,null,n,v),p.push({event:M,listeners:E}),y?M.data=y:(y=yv(n),y!==null&&(M.data=y)))),(y=YS?jS(t,n):qS(t,n))&&(c=ac(c,"onBeforeInput"),0<c.length&&(v=new om("onBeforeInput","beforeinput",null,n,v),p.push({event:v,listeners:c}),v.data=y))}Dv(p,e)})}function ha(t,e,n){return{instance:t,listener:e,currentTarget:n}}function ac(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=oa(t,n),s!=null&&i.unshift(ha(t,s,r)),s=oa(t,e),s!=null&&i.push(ha(t,s,r))),t=t.return}return i}function fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function _m(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=oa(n,s),l!=null&&o.unshift(ha(n,l,a))):r||(l=oa(n,s),l!=null&&o.push(ha(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var cM=/\r\n?/g,uM=/\u0000|\uFFFD/g;function xm(t){return(typeof t=="string"?t:""+t).replace(cM,`
`).replace(uM,"")}function ja(t,e,n){if(e=xm(e),xm(t)!==e&&n)throw Error(fe(425))}function lc(){}var Id=null,Ud=null;function kd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Fd=typeof setTimeout=="function"?setTimeout:void 0,dM=typeof clearTimeout=="function"?clearTimeout:void 0,ym=typeof Promise=="function"?Promise:void 0,fM=typeof queueMicrotask=="function"?queueMicrotask:typeof ym<"u"?function(t){return ym.resolve(null).then(t).catch(hM)}:Fd;function hM(t){setTimeout(function(){throw t})}function xu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ca(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ca(e)}function Er(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Sm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var po=Math.random().toString(36).slice(2),Ti="__reactFiber$"+po,pa="__reactProps$"+po,Zi="__reactContainer$"+po,Od="__reactEvents$"+po,pM="__reactListeners$"+po,mM="__reactHandles$"+po;function jr(t){var e=t[Ti];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Zi]||n[Ti]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Sm(t);t!==null;){if(n=t[Ti])return n;t=Sm(t)}return e}t=n,n=t.parentNode}return null}function La(t){return t=t[Ti]||t[Zi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Os(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(fe(33))}function zc(t){return t[pa]||null}var zd=[],zs=-1;function Ur(t){return{current:t}}function yt(t){0>zs||(t.current=zd[zs],zd[zs]=null,zs--)}function vt(t,e){zs++,zd[zs]=t.current,t.current=e}var Rr={},mn=Ur(Rr),Pn=Ur(!1),ts=Rr;function to(t,e){var n=t.type.contextTypes;if(!n)return Rr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Ln(t){return t=t.childContextTypes,t!=null}function cc(){yt(Pn),yt(mn)}function Mm(t,e,n){if(mn.current!==Rr)throw Error(fe(168));vt(mn,e),vt(Pn,n)}function Iv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(fe(108,Qy(t)||"Unknown",r));return Ct({},n,i)}function uc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Rr,ts=mn.current,vt(mn,t),vt(Pn,Pn.current),!0}function Em(t,e,n){var i=t.stateNode;if(!i)throw Error(fe(169));n?(t=Iv(t,e,ts),i.__reactInternalMemoizedMergedChildContext=t,yt(Pn),yt(mn),vt(mn,t)):yt(Pn),vt(Pn,n)}var zi=null,Bc=!1,yu=!1;function Uv(t){zi===null?zi=[t]:zi.push(t)}function gM(t){Bc=!0,Uv(t)}function kr(){if(!yu&&zi!==null){yu=!0;var t=0,e=ht;try{var n=zi;for(ht=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}zi=null,Bc=!1}catch(r){throw zi!==null&&(zi=zi.slice(t+1)),ov(gh,kr),r}finally{ht=e,yu=!1}}return null}var Bs=[],Gs=0,dc=null,fc=0,Yn=[],jn=0,ns=null,Gi=1,Hi="";function $r(t,e){Bs[Gs++]=fc,Bs[Gs++]=dc,dc=t,fc=e}function kv(t,e,n){Yn[jn++]=Gi,Yn[jn++]=Hi,Yn[jn++]=ns,ns=t;var i=Gi;t=Hi;var r=32-hi(i)-1;i&=~(1<<r),n+=1;var s=32-hi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Gi=1<<32-hi(e)+r|n<<r|i,Hi=s+t}else Gi=1<<s|n<<r|i,Hi=t}function Th(t){t.return!==null&&($r(t,1),kv(t,1,0))}function Ah(t){for(;t===dc;)dc=Bs[--Gs],Bs[Gs]=null,fc=Bs[--Gs],Bs[Gs]=null;for(;t===ns;)ns=Yn[--jn],Yn[jn]=null,Hi=Yn[--jn],Yn[jn]=null,Gi=Yn[--jn],Yn[jn]=null}var zn=null,On=null,Et=!1,ci=null;function Fv(t,e){var n=Zn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function wm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,zn=t,On=Er(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,zn=t,On=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ns!==null?{id:Gi,overflow:Hi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Zn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,zn=t,On=null,!0):!1;default:return!1}}function Bd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Gd(t){if(Et){var e=On;if(e){var n=e;if(!wm(t,e)){if(Bd(t))throw Error(fe(418));e=Er(n.nextSibling);var i=zn;e&&wm(t,e)?Fv(i,n):(t.flags=t.flags&-4097|2,Et=!1,zn=t)}}else{if(Bd(t))throw Error(fe(418));t.flags=t.flags&-4097|2,Et=!1,zn=t}}}function Tm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;zn=t}function qa(t){if(t!==zn)return!1;if(!Et)return Tm(t),Et=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!kd(t.type,t.memoizedProps)),e&&(e=On)){if(Bd(t))throw Ov(),Error(fe(418));for(;e;)Fv(t,e),e=Er(e.nextSibling)}if(Tm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(fe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){On=Er(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}On=null}}else On=zn?Er(t.stateNode.nextSibling):null;return!0}function Ov(){for(var t=On;t;)t=Er(t.nextSibling)}function no(){On=zn=null,Et=!1}function bh(t){ci===null?ci=[t]:ci.push(t)}var vM=er.ReactCurrentBatchConfig;function wo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(fe(309));var i=n.stateNode}if(!i)throw Error(fe(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(fe(284));if(!n._owner)throw Error(fe(290,t))}return t}function Za(t,e){throw t=Object.prototype.toString.call(e),Error(fe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Am(t){var e=t._init;return e(t._payload)}function zv(t){function e(d,f){if(t){var _=d.deletions;_===null?(d.deletions=[f],d.flags|=16):_.push(f)}}function n(d,f){if(!t)return null;for(;f!==null;)e(d,f),f=f.sibling;return null}function i(d,f){for(d=new Map;f!==null;)f.key!==null?d.set(f.key,f):d.set(f.index,f),f=f.sibling;return d}function r(d,f){return d=br(d,f),d.index=0,d.sibling=null,d}function s(d,f,_){return d.index=_,t?(_=d.alternate,_!==null?(_=_.index,_<f?(d.flags|=2,f):_):(d.flags|=2,f)):(d.flags|=1048576,f)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function a(d,f,_,S){return f===null||f.tag!==6?(f=bu(_,d.mode,S),f.return=d,f):(f=r(f,_),f.return=d,f)}function l(d,f,_,S){var w=_.type;return w===Is?v(d,f,_.props.children,S,_.key):f!==null&&(f.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===ur&&Am(w)===f.type)?(S=r(f,_.props),S.ref=wo(d,f,_),S.return=d,S):(S=Xl(_.type,_.key,_.props,null,d.mode,S),S.ref=wo(d,f,_),S.return=d,S)}function c(d,f,_,S){return f===null||f.tag!==4||f.stateNode.containerInfo!==_.containerInfo||f.stateNode.implementation!==_.implementation?(f=Cu(_,d.mode,S),f.return=d,f):(f=r(f,_.children||[]),f.return=d,f)}function v(d,f,_,S,w){return f===null||f.tag!==7?(f=Qr(_,d.mode,S,w),f.return=d,f):(f=r(f,_),f.return=d,f)}function p(d,f,_){if(typeof f=="string"&&f!==""||typeof f=="number")return f=bu(""+f,d.mode,_),f.return=d,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case za:return _=Xl(f.type,f.key,f.props,null,d.mode,_),_.ref=wo(d,null,f),_.return=d,_;case Ns:return f=Cu(f,d.mode,_),f.return=d,f;case ur:var S=f._init;return p(d,S(f._payload),_)}if(zo(f)||xo(f))return f=Qr(f,d.mode,_,null),f.return=d,f;Za(d,f)}return null}function u(d,f,_,S){var w=f!==null?f.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return w!==null?null:a(d,f,""+_,S);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case za:return _.key===w?l(d,f,_,S):null;case Ns:return _.key===w?c(d,f,_,S):null;case ur:return w=_._init,u(d,f,w(_._payload),S)}if(zo(_)||xo(_))return w!==null?null:v(d,f,_,S,null);Za(d,_)}return null}function m(d,f,_,S,w){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(_)||null,a(f,d,""+S,w);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case za:return d=d.get(S.key===null?_:S.key)||null,l(f,d,S,w);case Ns:return d=d.get(S.key===null?_:S.key)||null,c(f,d,S,w);case ur:var E=S._init;return m(d,f,_,E(S._payload),w)}if(zo(S)||xo(S))return d=d.get(_)||null,v(f,d,S,w,null);Za(f,S)}return null}function h(d,f,_,S){for(var w=null,E=null,y=f,M=f=0,T=null;y!==null&&M<_.length;M++){y.index>M?(T=y,y=null):T=y.sibling;var A=u(d,y,_[M],S);if(A===null){y===null&&(y=T);break}t&&y&&A.alternate===null&&e(d,y),f=s(A,f,M),E===null?w=A:E.sibling=A,E=A,y=T}if(M===_.length)return n(d,y),Et&&$r(d,M),w;if(y===null){for(;M<_.length;M++)y=p(d,_[M],S),y!==null&&(f=s(y,f,M),E===null?w=y:E.sibling=y,E=y);return Et&&$r(d,M),w}for(y=i(d,y);M<_.length;M++)T=m(y,d,M,_[M],S),T!==null&&(t&&T.alternate!==null&&y.delete(T.key===null?M:T.key),f=s(T,f,M),E===null?w=T:E.sibling=T,E=T);return t&&y.forEach(function(P){return e(d,P)}),Et&&$r(d,M),w}function x(d,f,_,S){var w=xo(_);if(typeof w!="function")throw Error(fe(150));if(_=w.call(_),_==null)throw Error(fe(151));for(var E=w=null,y=f,M=f=0,T=null,A=_.next();y!==null&&!A.done;M++,A=_.next()){y.index>M?(T=y,y=null):T=y.sibling;var P=u(d,y,A.value,S);if(P===null){y===null&&(y=T);break}t&&y&&P.alternate===null&&e(d,y),f=s(P,f,M),E===null?w=P:E.sibling=P,E=P,y=T}if(A.done)return n(d,y),Et&&$r(d,M),w;if(y===null){for(;!A.done;M++,A=_.next())A=p(d,A.value,S),A!==null&&(f=s(A,f,M),E===null?w=A:E.sibling=A,E=A);return Et&&$r(d,M),w}for(y=i(d,y);!A.done;M++,A=_.next())A=m(y,d,M,A.value,S),A!==null&&(t&&A.alternate!==null&&y.delete(A.key===null?M:A.key),f=s(A,f,M),E===null?w=A:E.sibling=A,E=A);return t&&y.forEach(function(k){return e(d,k)}),Et&&$r(d,M),w}function g(d,f,_,S){if(typeof _=="object"&&_!==null&&_.type===Is&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case za:e:{for(var w=_.key,E=f;E!==null;){if(E.key===w){if(w=_.type,w===Is){if(E.tag===7){n(d,E.sibling),f=r(E,_.props.children),f.return=d,d=f;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===ur&&Am(w)===E.type){n(d,E.sibling),f=r(E,_.props),f.ref=wo(d,E,_),f.return=d,d=f;break e}n(d,E);break}else e(d,E);E=E.sibling}_.type===Is?(f=Qr(_.props.children,d.mode,S,_.key),f.return=d,d=f):(S=Xl(_.type,_.key,_.props,null,d.mode,S),S.ref=wo(d,f,_),S.return=d,d=S)}return o(d);case Ns:e:{for(E=_.key;f!==null;){if(f.key===E)if(f.tag===4&&f.stateNode.containerInfo===_.containerInfo&&f.stateNode.implementation===_.implementation){n(d,f.sibling),f=r(f,_.children||[]),f.return=d,d=f;break e}else{n(d,f);break}else e(d,f);f=f.sibling}f=Cu(_,d.mode,S),f.return=d,d=f}return o(d);case ur:return E=_._init,g(d,f,E(_._payload),S)}if(zo(_))return h(d,f,_,S);if(xo(_))return x(d,f,_,S);Za(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,f!==null&&f.tag===6?(n(d,f.sibling),f=r(f,_),f.return=d,d=f):(n(d,f),f=bu(_,d.mode,S),f.return=d,d=f),o(d)):n(d,f)}return g}var io=zv(!0),Bv=zv(!1),hc=Ur(null),pc=null,Hs=null,Ch=null;function Rh(){Ch=Hs=pc=null}function Ph(t){var e=hc.current;yt(hc),t._currentValue=e}function Hd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Zs(t,e){pc=t,Ch=Hs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(bn=!0),t.firstContext=null)}function Jn(t){var e=t._currentValue;if(Ch!==t)if(t={context:t,memoizedValue:e,next:null},Hs===null){if(pc===null)throw Error(fe(308));Hs=t,pc.dependencies={lanes:0,firstContext:t}}else Hs=Hs.next=t;return e}var qr=null;function Lh(t){qr===null?qr=[t]:qr.push(t)}function Gv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Lh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Ki(t,i)}function Ki(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var dr=!1;function Dh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Hv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Wi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function wr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,st&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ki(t,n)}return r=i.interleaved,r===null?(e.next=e,Lh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ki(t,n)}function zl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,vh(t,n)}}function bm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function mc(t,e,n,i){var r=t.updateQueue;dr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var v=t.alternate;v!==null&&(v=v.updateQueue,a=v.lastBaseUpdate,a!==o&&(a===null?v.firstBaseUpdate=c:a.next=c,v.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;o=0,v=c=l=null,a=s;do{var u=a.lane,m=a.eventTime;if((i&u)===u){v!==null&&(v=v.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var h=t,x=a;switch(u=e,m=n,x.tag){case 1:if(h=x.payload,typeof h=="function"){p=h.call(m,p,u);break e}p=h;break e;case 3:h.flags=h.flags&-65537|128;case 0:if(h=x.payload,u=typeof h=="function"?h.call(m,p,u):h,u==null)break e;p=Ct({},p,u);break e;case 2:dr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,u=r.effects,u===null?r.effects=[a]:u.push(a))}else m={eventTime:m,lane:u,tag:a.tag,payload:a.payload,callback:a.callback,next:null},v===null?(c=v=m,l=p):v=v.next=m,o|=u;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;u=a,a=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(v===null&&(l=p),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=v,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);rs|=o,t.lanes=o,t.memoizedState=p}}function Cm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(fe(191,r));r.call(i)}}}var Da={},Ci=Ur(Da),ma=Ur(Da),ga=Ur(Da);function Zr(t){if(t===Da)throw Error(fe(174));return t}function Nh(t,e){switch(vt(ga,e),vt(ma,t),vt(Ci,Da),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Md(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Md(e,t)}yt(Ci),vt(Ci,e)}function ro(){yt(Ci),yt(ma),yt(ga)}function Vv(t){Zr(ga.current);var e=Zr(Ci.current),n=Md(e,t.type);e!==n&&(vt(ma,t),vt(Ci,n))}function Ih(t){ma.current===t&&(yt(Ci),yt(ma))}var Tt=Ur(0);function gc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Su=[];function Uh(){for(var t=0;t<Su.length;t++)Su[t]._workInProgressVersionPrimary=null;Su.length=0}var Bl=er.ReactCurrentDispatcher,Mu=er.ReactCurrentBatchConfig,is=0,bt=null,Bt=null,qt=null,vc=!1,Zo=!1,va=0,_M=0;function ln(){throw Error(fe(321))}function kh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!gi(t[n],e[n]))return!1;return!0}function Fh(t,e,n,i,r,s){if(is=s,bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Bl.current=t===null||t.memoizedState===null?MM:EM,t=n(i,r),Zo){s=0;do{if(Zo=!1,va=0,25<=s)throw Error(fe(301));s+=1,qt=Bt=null,e.updateQueue=null,Bl.current=wM,t=n(i,r)}while(Zo)}if(Bl.current=_c,e=Bt!==null&&Bt.next!==null,is=0,qt=Bt=bt=null,vc=!1,e)throw Error(fe(300));return t}function Oh(){var t=va!==0;return va=0,t}function Mi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qt===null?bt.memoizedState=qt=t:qt=qt.next=t,qt}function Qn(){if(Bt===null){var t=bt.alternate;t=t!==null?t.memoizedState:null}else t=Bt.next;var e=qt===null?bt.memoizedState:qt.next;if(e!==null)qt=e,Bt=t;else{if(t===null)throw Error(fe(310));Bt=t,t={memoizedState:Bt.memoizedState,baseState:Bt.baseState,baseQueue:Bt.baseQueue,queue:Bt.queue,next:null},qt===null?bt.memoizedState=qt=t:qt=qt.next=t}return qt}function _a(t,e){return typeof e=="function"?e(t):e}function Eu(t){var e=Qn(),n=e.queue;if(n===null)throw Error(fe(311));n.lastRenderedReducer=t;var i=Bt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var v=c.lane;if((is&v)===v)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var p={lane:v,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=p,o=i):l=l.next=p,bt.lanes|=v,rs|=v}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,gi(i,e.memoizedState)||(bn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,bt.lanes|=s,rs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function wu(t){var e=Qn(),n=e.queue;if(n===null)throw Error(fe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);gi(s,e.memoizedState)||(bn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Wv(){}function Xv(t,e){var n=bt,i=Qn(),r=e(),s=!gi(i.memoizedState,r);if(s&&(i.memoizedState=r,bn=!0),i=i.queue,zh(jv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||qt!==null&&qt.memoizedState.tag&1){if(n.flags|=2048,xa(9,Yv.bind(null,n,i,r,e),void 0,null),Zt===null)throw Error(fe(349));is&30||$v(n,e,r)}return r}function $v(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=bt.updateQueue,e===null?(e={lastEffect:null,stores:null},bt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Yv(t,e,n,i){e.value=n,e.getSnapshot=i,qv(e)&&Zv(t)}function jv(t,e,n){return n(function(){qv(e)&&Zv(t)})}function qv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!gi(t,n)}catch{return!0}}function Zv(t){var e=Ki(t,1);e!==null&&pi(e,t,1,-1)}function Rm(t){var e=Mi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:t},e.queue=t,t=t.dispatch=SM.bind(null,bt,t),[e.memoizedState,t]}function xa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=bt.updateQueue,e===null?(e={lastEffect:null,stores:null},bt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Kv(){return Qn().memoizedState}function Gl(t,e,n,i){var r=Mi();bt.flags|=t,r.memoizedState=xa(1|e,n,void 0,i===void 0?null:i)}function Gc(t,e,n,i){var r=Qn();i=i===void 0?null:i;var s=void 0;if(Bt!==null){var o=Bt.memoizedState;if(s=o.destroy,i!==null&&kh(i,o.deps)){r.memoizedState=xa(e,n,s,i);return}}bt.flags|=t,r.memoizedState=xa(1|e,n,s,i)}function Pm(t,e){return Gl(8390656,8,t,e)}function zh(t,e){return Gc(2048,8,t,e)}function Jv(t,e){return Gc(4,2,t,e)}function Qv(t,e){return Gc(4,4,t,e)}function e_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function t_(t,e,n){return n=n!=null?n.concat([t]):null,Gc(4,4,e_.bind(null,e,t),n)}function Bh(){}function n_(t,e){var n=Qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&kh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function i_(t,e){var n=Qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&kh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function r_(t,e,n){return is&21?(gi(n,e)||(n=cv(),bt.lanes|=n,rs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,bn=!0),t.memoizedState=n)}function xM(t,e){var n=ht;ht=n!==0&&4>n?n:4,t(!0);var i=Mu.transition;Mu.transition={};try{t(!1),e()}finally{ht=n,Mu.transition=i}}function s_(){return Qn().memoizedState}function yM(t,e,n){var i=Ar(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},o_(t))a_(e,n);else if(n=Gv(t,e,n,i),n!==null){var r=Sn();pi(n,t,i,r),l_(n,e,i)}}function SM(t,e,n){var i=Ar(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(o_(t))a_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,gi(a,o)){var l=e.interleaved;l===null?(r.next=r,Lh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Gv(t,e,r,i),n!==null&&(r=Sn(),pi(n,t,i,r),l_(n,e,i))}}function o_(t){var e=t.alternate;return t===bt||e!==null&&e===bt}function a_(t,e){Zo=vc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function l_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,vh(t,n)}}var _c={readContext:Jn,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useInsertionEffect:ln,useLayoutEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useMutableSource:ln,useSyncExternalStore:ln,useId:ln,unstable_isNewReconciler:!1},MM={readContext:Jn,useCallback:function(t,e){return Mi().memoizedState=[t,e===void 0?null:e],t},useContext:Jn,useEffect:Pm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Gl(4194308,4,e_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Gl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Gl(4,2,t,e)},useMemo:function(t,e){var n=Mi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Mi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=yM.bind(null,bt,t),[i.memoizedState,t]},useRef:function(t){var e=Mi();return t={current:t},e.memoizedState=t},useState:Rm,useDebugValue:Bh,useDeferredValue:function(t){return Mi().memoizedState=t},useTransition:function(){var t=Rm(!1),e=t[0];return t=xM.bind(null,t[1]),Mi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=bt,r=Mi();if(Et){if(n===void 0)throw Error(fe(407));n=n()}else{if(n=e(),Zt===null)throw Error(fe(349));is&30||$v(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Pm(jv.bind(null,i,s,t),[t]),i.flags|=2048,xa(9,Yv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Mi(),e=Zt.identifierPrefix;if(Et){var n=Hi,i=Gi;n=(i&~(1<<32-hi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=va++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=_M++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},EM={readContext:Jn,useCallback:n_,useContext:Jn,useEffect:zh,useImperativeHandle:t_,useInsertionEffect:Jv,useLayoutEffect:Qv,useMemo:i_,useReducer:Eu,useRef:Kv,useState:function(){return Eu(_a)},useDebugValue:Bh,useDeferredValue:function(t){var e=Qn();return r_(e,Bt.memoizedState,t)},useTransition:function(){var t=Eu(_a)[0],e=Qn().memoizedState;return[t,e]},useMutableSource:Wv,useSyncExternalStore:Xv,useId:s_,unstable_isNewReconciler:!1},wM={readContext:Jn,useCallback:n_,useContext:Jn,useEffect:zh,useImperativeHandle:t_,useInsertionEffect:Jv,useLayoutEffect:Qv,useMemo:i_,useReducer:wu,useRef:Kv,useState:function(){return wu(_a)},useDebugValue:Bh,useDeferredValue:function(t){var e=Qn();return Bt===null?e.memoizedState=t:r_(e,Bt.memoizedState,t)},useTransition:function(){var t=wu(_a)[0],e=Qn().memoizedState;return[t,e]},useMutableSource:Wv,useSyncExternalStore:Xv,useId:s_,unstable_isNewReconciler:!1};function ai(t,e){if(t&&t.defaultProps){e=Ct({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Vd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ct({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Hc={isMounted:function(t){return(t=t._reactInternals)?us(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Sn(),r=Ar(t),s=Wi(i,r);s.payload=e,n!=null&&(s.callback=n),e=wr(t,s,r),e!==null&&(pi(e,t,r,i),zl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Sn(),r=Ar(t),s=Wi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=wr(t,s,r),e!==null&&(pi(e,t,r,i),zl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Sn(),i=Ar(t),r=Wi(n,i);r.tag=2,e!=null&&(r.callback=e),e=wr(t,r,i),e!==null&&(pi(e,t,i,n),zl(e,t,i))}};function Lm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!da(n,i)||!da(r,s):!0}function c_(t,e,n){var i=!1,r=Rr,s=e.contextType;return typeof s=="object"&&s!==null?s=Jn(s):(r=Ln(e)?ts:mn.current,i=e.contextTypes,s=(i=i!=null)?to(t,r):Rr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Hc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Dm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Hc.enqueueReplaceState(e,e.state,null)}function Wd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Dh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Jn(s):(s=Ln(e)?ts:mn.current,r.context=to(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Vd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Hc.enqueueReplaceState(r,r.state,null),mc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function so(t,e){try{var n="",i=e;do n+=Jy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Tu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Xd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var TM=typeof WeakMap=="function"?WeakMap:Map;function u_(t,e,n){n=Wi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){yc||(yc=!0,tf=i),Xd(t,e)},n}function d_(t,e,n){n=Wi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Xd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Xd(t,e),typeof i!="function"&&(Tr===null?Tr=new Set([this]):Tr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Nm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new TM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=zM.bind(null,t,e,n),e.then(t,t))}function Im(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Um(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Wi(-1,1),e.tag=2,wr(n,e,1))),n.lanes|=1),t)}var AM=er.ReactCurrentOwner,bn=!1;function yn(t,e,n,i){e.child=t===null?Bv(e,null,n,i):io(e,t.child,n,i)}function km(t,e,n,i,r){n=n.render;var s=e.ref;return Zs(e,r),i=Fh(t,e,n,i,s,r),n=Oh(),t!==null&&!bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ji(t,e,r)):(Et&&n&&Th(e),e.flags|=1,yn(t,e,i,r),e.child)}function Fm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!jh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,f_(t,e,s,i,r)):(t=Xl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:da,n(o,i)&&t.ref===e.ref)return Ji(t,e,r)}return e.flags|=1,t=br(s,i),t.ref=e.ref,t.return=e,e.child=t}function f_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(da(s,i)&&t.ref===e.ref)if(bn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(bn=!0);else return e.lanes=t.lanes,Ji(t,e,r)}return $d(t,e,n,i,r)}function h_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},vt(Ws,kn),kn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,vt(Ws,kn),kn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,vt(Ws,kn),kn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,vt(Ws,kn),kn|=i;return yn(t,e,r,n),e.child}function p_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function $d(t,e,n,i,r){var s=Ln(n)?ts:mn.current;return s=to(e,s),Zs(e,r),n=Fh(t,e,n,i,s,r),i=Oh(),t!==null&&!bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ji(t,e,r)):(Et&&i&&Th(e),e.flags|=1,yn(t,e,n,r),e.child)}function Om(t,e,n,i,r){if(Ln(n)){var s=!0;uc(e)}else s=!1;if(Zs(e,r),e.stateNode===null)Hl(t,e),c_(e,n,i),Wd(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Jn(c):(c=Ln(n)?ts:mn.current,c=to(e,c));var v=n.getDerivedStateFromProps,p=typeof v=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Dm(e,o,i,c),dr=!1;var u=e.memoizedState;o.state=u,mc(e,i,o,r),l=e.memoizedState,a!==i||u!==l||Pn.current||dr?(typeof v=="function"&&(Vd(e,n,v,i),l=e.memoizedState),(a=dr||Lm(e,n,a,i,u,l,c))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Hv(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:ai(e.type,a),o.props=c,p=e.pendingProps,u=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Jn(l):(l=Ln(n)?ts:mn.current,l=to(e,l));var m=n.getDerivedStateFromProps;(v=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==p||u!==l)&&Dm(e,o,i,l),dr=!1,u=e.memoizedState,o.state=u,mc(e,i,o,r);var h=e.memoizedState;a!==p||u!==h||Pn.current||dr?(typeof m=="function"&&(Vd(e,n,m,i),h=e.memoizedState),(c=dr||Lm(e,n,c,i,u,h,l)||!1)?(v||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,h,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,h,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=h),o.props=i,o.state=h,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return Yd(t,e,n,i,s,r)}function Yd(t,e,n,i,r,s){p_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Em(e,n,!1),Ji(t,e,s);i=e.stateNode,AM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=io(e,t.child,null,s),e.child=io(e,null,a,s)):yn(t,e,a,s),e.memoizedState=i.state,r&&Em(e,n,!0),e.child}function m_(t){var e=t.stateNode;e.pendingContext?Mm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Mm(t,e.context,!1),Nh(t,e.containerInfo)}function zm(t,e,n,i,r){return no(),bh(r),e.flags|=256,yn(t,e,n,i),e.child}var jd={dehydrated:null,treeContext:null,retryLane:0};function qd(t){return{baseLanes:t,cachePool:null,transitions:null}}function g_(t,e,n){var i=e.pendingProps,r=Tt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),vt(Tt,r&1),t===null)return Gd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Xc(o,i,0,null),t=Qr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=qd(n),e.memoizedState=jd,t):Gh(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return bM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=br(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=br(a,s):(s=Qr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?qd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=jd,i}return s=t.child,t=s.sibling,i=br(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Gh(t,e){return e=Xc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ka(t,e,n,i){return i!==null&&bh(i),io(e,t.child,null,n),t=Gh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function bM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Tu(Error(fe(422))),Ka(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Xc({mode:"visible",children:i.children},r,0,null),s=Qr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&io(e,t.child,null,o),e.child.memoizedState=qd(o),e.memoizedState=jd,s);if(!(e.mode&1))return Ka(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(fe(419)),i=Tu(s,i,void 0),Ka(t,e,o,i)}if(a=(o&t.childLanes)!==0,bn||a){if(i=Zt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ki(t,r),pi(i,t,r,-1))}return Yh(),i=Tu(Error(fe(421))),Ka(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=BM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,On=Er(r.nextSibling),zn=e,Et=!0,ci=null,t!==null&&(Yn[jn++]=Gi,Yn[jn++]=Hi,Yn[jn++]=ns,Gi=t.id,Hi=t.overflow,ns=e),e=Gh(e,i.children),e.flags|=4096,e)}function Bm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Hd(t.return,e,n)}function Au(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function v_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(yn(t,e,i.children,n),i=Tt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Bm(t,n,e);else if(t.tag===19)Bm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(vt(Tt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&gc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Au(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&gc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Au(e,!0,n,null,s);break;case"together":Au(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Hl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ji(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),rs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(fe(153));if(e.child!==null){for(t=e.child,n=br(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=br(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function CM(t,e,n){switch(e.tag){case 3:m_(e),no();break;case 5:Vv(e);break;case 1:Ln(e.type)&&uc(e);break;case 4:Nh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;vt(hc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(vt(Tt,Tt.current&1),e.flags|=128,null):n&e.child.childLanes?g_(t,e,n):(vt(Tt,Tt.current&1),t=Ji(t,e,n),t!==null?t.sibling:null);vt(Tt,Tt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return v_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),vt(Tt,Tt.current),i)break;return null;case 22:case 23:return e.lanes=0,h_(t,e,n)}return Ji(t,e,n)}var __,Zd,x_,y_;__=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Zd=function(){};x_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Zr(Ci.current);var s=null;switch(n){case"input":r=_d(t,r),i=_d(t,i),s=[];break;case"select":r=Ct({},r,{value:void 0}),i=Ct({},i,{value:void 0}),s=[];break;case"textarea":r=Sd(t,r),i=Sd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=lc)}Ed(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ra.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ra.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&xt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};y_=function(t,e,n,i){n!==i&&(e.flags|=4)};function To(t,e){if(!Et)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function cn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function RM(t,e,n){var i=e.pendingProps;switch(Ah(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return cn(e),null;case 1:return Ln(e.type)&&cc(),cn(e),null;case 3:return i=e.stateNode,ro(),yt(Pn),yt(mn),Uh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(qa(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ci!==null&&(sf(ci),ci=null))),Zd(t,e),cn(e),null;case 5:Ih(e);var r=Zr(ga.current);if(n=e.type,t!==null&&e.stateNode!=null)x_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(fe(166));return cn(e),null}if(t=Zr(Ci.current),qa(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ti]=e,i[pa]=s,t=(e.mode&1)!==0,n){case"dialog":xt("cancel",i),xt("close",i);break;case"iframe":case"object":case"embed":xt("load",i);break;case"video":case"audio":for(r=0;r<Go.length;r++)xt(Go[r],i);break;case"source":xt("error",i);break;case"img":case"image":case"link":xt("error",i),xt("load",i);break;case"details":xt("toggle",i);break;case"input":qp(i,s),xt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},xt("invalid",i);break;case"textarea":Kp(i,s),xt("invalid",i)}Ed(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&ja(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&ja(i.textContent,a,t),r=["children",""+a]):ra.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&xt("scroll",i)}switch(n){case"input":Ba(i),Zp(i,s,!0);break;case"textarea":Ba(i),Jp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=lc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=j0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Ti]=e,t[pa]=i,__(t,e,!1,!1),e.stateNode=t;e:{switch(o=wd(n,i),n){case"dialog":xt("cancel",t),xt("close",t),r=i;break;case"iframe":case"object":case"embed":xt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Go.length;r++)xt(Go[r],t);r=i;break;case"source":xt("error",t),r=i;break;case"img":case"image":case"link":xt("error",t),xt("load",t),r=i;break;case"details":xt("toggle",t),r=i;break;case"input":qp(t,i),r=_d(t,i),xt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ct({},i,{value:void 0}),xt("invalid",t);break;case"textarea":Kp(t,i),r=Sd(t,i),xt("invalid",t);break;default:r=i}Ed(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?K0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&q0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&sa(t,l):typeof l=="number"&&sa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ra.hasOwnProperty(s)?l!=null&&s==="onScroll"&&xt("scroll",t):l!=null&&dh(t,s,l,o))}switch(n){case"input":Ba(t),Zp(t,i,!1);break;case"textarea":Ba(t),Jp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Cr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?$s(t,!!i.multiple,s,!1):i.defaultValue!=null&&$s(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=lc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return cn(e),null;case 6:if(t&&e.stateNode!=null)y_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(fe(166));if(n=Zr(ga.current),Zr(Ci.current),qa(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ti]=e,(s=i.nodeValue!==n)&&(t=zn,t!==null))switch(t.tag){case 3:ja(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ja(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ti]=e,e.stateNode=i}return cn(e),null;case 13:if(yt(Tt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Et&&On!==null&&e.mode&1&&!(e.flags&128))Ov(),no(),e.flags|=98560,s=!1;else if(s=qa(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(fe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(fe(317));s[Ti]=e}else no(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;cn(e),s=!1}else ci!==null&&(sf(ci),ci=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Tt.current&1?Gt===0&&(Gt=3):Yh())),e.updateQueue!==null&&(e.flags|=4),cn(e),null);case 4:return ro(),Zd(t,e),t===null&&fa(e.stateNode.containerInfo),cn(e),null;case 10:return Ph(e.type._context),cn(e),null;case 17:return Ln(e.type)&&cc(),cn(e),null;case 19:if(yt(Tt),s=e.memoizedState,s===null)return cn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)To(s,!1);else{if(Gt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=gc(t),o!==null){for(e.flags|=128,To(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return vt(Tt,Tt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Dt()>oo&&(e.flags|=128,i=!0,To(s,!1),e.lanes=4194304)}else{if(!i)if(t=gc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),To(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Et)return cn(e),null}else 2*Dt()-s.renderingStartTime>oo&&n!==1073741824&&(e.flags|=128,i=!0,To(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Dt(),e.sibling=null,n=Tt.current,vt(Tt,i?n&1|2:n&1),e):(cn(e),null);case 22:case 23:return $h(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?kn&1073741824&&(cn(e),e.subtreeFlags&6&&(e.flags|=8192)):cn(e),null;case 24:return null;case 25:return null}throw Error(fe(156,e.tag))}function PM(t,e){switch(Ah(e),e.tag){case 1:return Ln(e.type)&&cc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ro(),yt(Pn),yt(mn),Uh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Ih(e),null;case 13:if(yt(Tt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(fe(340));no()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return yt(Tt),null;case 4:return ro(),null;case 10:return Ph(e.type._context),null;case 22:case 23:return $h(),null;case 24:return null;default:return null}}var Ja=!1,fn=!1,LM=typeof WeakSet=="function"?WeakSet:Set,Pe=null;function Vs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Pt(t,e,i)}else n.current=null}function Kd(t,e,n){try{n()}catch(i){Pt(t,e,i)}}var Gm=!1;function DM(t,e){if(Id=sc,t=Tv(),wh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,v=0,p=t,u=null;t:for(;;){for(var m;p!==n||r!==0&&p.nodeType!==3||(a=o+r),p!==s||i!==0&&p.nodeType!==3||(l=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(m=p.firstChild)!==null;)u=p,p=m;for(;;){if(p===t)break t;if(u===n&&++c===r&&(a=o),u===s&&++v===i&&(l=o),(m=p.nextSibling)!==null)break;p=u,u=p.parentNode}p=m}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ud={focusedElem:t,selectionRange:n},sc=!1,Pe=e;Pe!==null;)if(e=Pe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Pe=t;else for(;Pe!==null;){e=Pe;try{var h=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(h!==null){var x=h.memoizedProps,g=h.memoizedState,d=e.stateNode,f=d.getSnapshotBeforeUpdate(e.elementType===e.type?x:ai(e.type,x),g);d.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(fe(163))}}catch(S){Pt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Pe=t;break}Pe=e.return}return h=Gm,Gm=!1,h}function Ko(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Kd(e,n,s)}r=r.next}while(r!==i)}}function Vc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Jd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function S_(t){var e=t.alternate;e!==null&&(t.alternate=null,S_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ti],delete e[pa],delete e[Od],delete e[pM],delete e[mM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function M_(t){return t.tag===5||t.tag===3||t.tag===4}function Hm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||M_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Qd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=lc));else if(i!==4&&(t=t.child,t!==null))for(Qd(t,e,n),t=t.sibling;t!==null;)Qd(t,e,n),t=t.sibling}function ef(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(ef(t,e,n),t=t.sibling;t!==null;)ef(t,e,n),t=t.sibling}var en=null,li=!1;function ir(t,e,n){for(n=n.child;n!==null;)E_(t,e,n),n=n.sibling}function E_(t,e,n){if(bi&&typeof bi.onCommitFiberUnmount=="function")try{bi.onCommitFiberUnmount(Uc,n)}catch{}switch(n.tag){case 5:fn||Vs(n,e);case 6:var i=en,r=li;en=null,ir(t,e,n),en=i,li=r,en!==null&&(li?(t=en,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):en.removeChild(n.stateNode));break;case 18:en!==null&&(li?(t=en,n=n.stateNode,t.nodeType===8?xu(t.parentNode,n):t.nodeType===1&&xu(t,n),ca(t)):xu(en,n.stateNode));break;case 4:i=en,r=li,en=n.stateNode.containerInfo,li=!0,ir(t,e,n),en=i,li=r;break;case 0:case 11:case 14:case 15:if(!fn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Kd(n,e,o),r=r.next}while(r!==i)}ir(t,e,n);break;case 1:if(!fn&&(Vs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Pt(n,e,a)}ir(t,e,n);break;case 21:ir(t,e,n);break;case 22:n.mode&1?(fn=(i=fn)||n.memoizedState!==null,ir(t,e,n),fn=i):ir(t,e,n);break;default:ir(t,e,n)}}function Vm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new LM),e.forEach(function(i){var r=GM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ii(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:en=a.stateNode,li=!1;break e;case 3:en=a.stateNode.containerInfo,li=!0;break e;case 4:en=a.stateNode.containerInfo,li=!0;break e}a=a.return}if(en===null)throw Error(fe(160));E_(s,o,r),en=null,li=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Pt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)w_(e,t),e=e.sibling}function w_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ii(e,t),_i(t),i&4){try{Ko(3,t,t.return),Vc(3,t)}catch(x){Pt(t,t.return,x)}try{Ko(5,t,t.return)}catch(x){Pt(t,t.return,x)}}break;case 1:ii(e,t),_i(t),i&512&&n!==null&&Vs(n,n.return);break;case 5:if(ii(e,t),_i(t),i&512&&n!==null&&Vs(n,n.return),t.flags&32){var r=t.stateNode;try{sa(r,"")}catch(x){Pt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&$0(r,s),wd(a,o);var c=wd(a,s);for(o=0;o<l.length;o+=2){var v=l[o],p=l[o+1];v==="style"?K0(r,p):v==="dangerouslySetInnerHTML"?q0(r,p):v==="children"?sa(r,p):dh(r,v,p,c)}switch(a){case"input":xd(r,s);break;case"textarea":Y0(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?$s(r,!!s.multiple,m,!1):u!==!!s.multiple&&(s.defaultValue!=null?$s(r,!!s.multiple,s.defaultValue,!0):$s(r,!!s.multiple,s.multiple?[]:"",!1))}r[pa]=s}catch(x){Pt(t,t.return,x)}}break;case 6:if(ii(e,t),_i(t),i&4){if(t.stateNode===null)throw Error(fe(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){Pt(t,t.return,x)}}break;case 3:if(ii(e,t),_i(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ca(e.containerInfo)}catch(x){Pt(t,t.return,x)}break;case 4:ii(e,t),_i(t);break;case 13:ii(e,t),_i(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Wh=Dt())),i&4&&Vm(t);break;case 22:if(v=n!==null&&n.memoizedState!==null,t.mode&1?(fn=(c=fn)||v,ii(e,t),fn=c):ii(e,t),_i(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!v&&t.mode&1)for(Pe=t,v=t.child;v!==null;){for(p=Pe=v;Pe!==null;){switch(u=Pe,m=u.child,u.tag){case 0:case 11:case 14:case 15:Ko(4,u,u.return);break;case 1:Vs(u,u.return);var h=u.stateNode;if(typeof h.componentWillUnmount=="function"){i=u,n=u.return;try{e=i,h.props=e.memoizedProps,h.state=e.memoizedState,h.componentWillUnmount()}catch(x){Pt(i,n,x)}}break;case 5:Vs(u,u.return);break;case 22:if(u.memoizedState!==null){Xm(p);continue}}m!==null?(m.return=u,Pe=m):Xm(p)}v=v.sibling}e:for(v=null,p=t;;){if(p.tag===5){if(v===null){v=p;try{r=p.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=p.stateNode,l=p.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Z0("display",o))}catch(x){Pt(t,t.return,x)}}}else if(p.tag===6){if(v===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(x){Pt(t,t.return,x)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;v===p&&(v=null),p=p.return}v===p&&(v=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:ii(e,t),_i(t),i&4&&Vm(t);break;case 21:break;default:ii(e,t),_i(t)}}function _i(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(M_(n)){var i=n;break e}n=n.return}throw Error(fe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(sa(r,""),i.flags&=-33);var s=Hm(t);ef(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Hm(t);Qd(t,a,o);break;default:throw Error(fe(161))}}catch(l){Pt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function NM(t,e,n){Pe=t,T_(t)}function T_(t,e,n){for(var i=(t.mode&1)!==0;Pe!==null;){var r=Pe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ja;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||fn;a=Ja;var c=fn;if(Ja=o,(fn=l)&&!c)for(Pe=r;Pe!==null;)o=Pe,l=o.child,o.tag===22&&o.memoizedState!==null?$m(r):l!==null?(l.return=o,Pe=l):$m(r);for(;s!==null;)Pe=s,T_(s),s=s.sibling;Pe=r,Ja=a,fn=c}Wm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Pe=s):Wm(t)}}function Wm(t){for(;Pe!==null;){var e=Pe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:fn||Vc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!fn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ai(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Cm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Cm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var v=c.memoizedState;if(v!==null){var p=v.dehydrated;p!==null&&ca(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(fe(163))}fn||e.flags&512&&Jd(e)}catch(u){Pt(e,e.return,u)}}if(e===t){Pe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Pe=n;break}Pe=e.return}}function Xm(t){for(;Pe!==null;){var e=Pe;if(e===t){Pe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Pe=n;break}Pe=e.return}}function $m(t){for(;Pe!==null;){var e=Pe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Vc(4,e)}catch(l){Pt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Pt(e,r,l)}}var s=e.return;try{Jd(e)}catch(l){Pt(e,s,l)}break;case 5:var o=e.return;try{Jd(e)}catch(l){Pt(e,o,l)}}}catch(l){Pt(e,e.return,l)}if(e===t){Pe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Pe=a;break}Pe=e.return}}var IM=Math.ceil,xc=er.ReactCurrentDispatcher,Hh=er.ReactCurrentOwner,Kn=er.ReactCurrentBatchConfig,st=0,Zt=null,Ft=null,nn=0,kn=0,Ws=Ur(0),Gt=0,ya=null,rs=0,Wc=0,Vh=0,Jo=null,An=null,Wh=0,oo=1/0,Oi=null,yc=!1,tf=null,Tr=null,Qa=!1,gr=null,Sc=0,Qo=0,nf=null,Vl=-1,Wl=0;function Sn(){return st&6?Dt():Vl!==-1?Vl:Vl=Dt()}function Ar(t){return t.mode&1?st&2&&nn!==0?nn&-nn:vM.transition!==null?(Wl===0&&(Wl=cv()),Wl):(t=ht,t!==0||(t=window.event,t=t===void 0?16:gv(t.type)),t):1}function pi(t,e,n,i){if(50<Qo)throw Qo=0,nf=null,Error(fe(185));Ra(t,n,i),(!(st&2)||t!==Zt)&&(t===Zt&&(!(st&2)&&(Wc|=n),Gt===4&&hr(t,nn)),Dn(t,i),n===1&&st===0&&!(e.mode&1)&&(oo=Dt()+500,Bc&&kr()))}function Dn(t,e){var n=t.callbackNode;vS(t,e);var i=rc(t,t===Zt?nn:0);if(i===0)n!==null&&tm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&tm(n),e===1)t.tag===0?gM(Ym.bind(null,t)):Uv(Ym.bind(null,t)),fM(function(){!(st&6)&&kr()}),n=null;else{switch(uv(i)){case 1:n=gh;break;case 4:n=av;break;case 16:n=ic;break;case 536870912:n=lv;break;default:n=ic}n=N_(n,A_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function A_(t,e){if(Vl=-1,Wl=0,st&6)throw Error(fe(327));var n=t.callbackNode;if(Ks()&&t.callbackNode!==n)return null;var i=rc(t,t===Zt?nn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Mc(t,i);else{e=i;var r=st;st|=2;var s=C_();(Zt!==t||nn!==e)&&(Oi=null,oo=Dt()+500,Jr(t,e));do try{FM();break}catch(a){b_(t,a)}while(!0);Rh(),xc.current=s,st=r,Ft!==null?e=0:(Zt=null,nn=0,e=Gt)}if(e!==0){if(e===2&&(r=Rd(t),r!==0&&(i=r,e=rf(t,r))),e===1)throw n=ya,Jr(t,0),hr(t,i),Dn(t,Dt()),n;if(e===6)hr(t,i);else{if(r=t.current.alternate,!(i&30)&&!UM(r)&&(e=Mc(t,i),e===2&&(s=Rd(t),s!==0&&(i=s,e=rf(t,s))),e===1))throw n=ya,Jr(t,0),hr(t,i),Dn(t,Dt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(fe(345));case 2:Yr(t,An,Oi);break;case 3:if(hr(t,i),(i&130023424)===i&&(e=Wh+500-Dt(),10<e)){if(rc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Sn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Fd(Yr.bind(null,t,An,Oi),e);break}Yr(t,An,Oi);break;case 4:if(hr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-hi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Dt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*IM(i/1960))-i,10<i){t.timeoutHandle=Fd(Yr.bind(null,t,An,Oi),i);break}Yr(t,An,Oi);break;case 5:Yr(t,An,Oi);break;default:throw Error(fe(329))}}}return Dn(t,Dt()),t.callbackNode===n?A_.bind(null,t):null}function rf(t,e){var n=Jo;return t.current.memoizedState.isDehydrated&&(Jr(t,e).flags|=256),t=Mc(t,e),t!==2&&(e=An,An=n,e!==null&&sf(e)),t}function sf(t){An===null?An=t:An.push.apply(An,t)}function UM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!gi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function hr(t,e){for(e&=~Vh,e&=~Wc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-hi(e),i=1<<n;t[n]=-1,e&=~i}}function Ym(t){if(st&6)throw Error(fe(327));Ks();var e=rc(t,0);if(!(e&1))return Dn(t,Dt()),null;var n=Mc(t,e);if(t.tag!==0&&n===2){var i=Rd(t);i!==0&&(e=i,n=rf(t,i))}if(n===1)throw n=ya,Jr(t,0),hr(t,e),Dn(t,Dt()),n;if(n===6)throw Error(fe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Yr(t,An,Oi),Dn(t,Dt()),null}function Xh(t,e){var n=st;st|=1;try{return t(e)}finally{st=n,st===0&&(oo=Dt()+500,Bc&&kr())}}function ss(t){gr!==null&&gr.tag===0&&!(st&6)&&Ks();var e=st;st|=1;var n=Kn.transition,i=ht;try{if(Kn.transition=null,ht=1,t)return t()}finally{ht=i,Kn.transition=n,st=e,!(st&6)&&kr()}}function $h(){kn=Ws.current,yt(Ws)}function Jr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,dM(n)),Ft!==null)for(n=Ft.return;n!==null;){var i=n;switch(Ah(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&cc();break;case 3:ro(),yt(Pn),yt(mn),Uh();break;case 5:Ih(i);break;case 4:ro();break;case 13:yt(Tt);break;case 19:yt(Tt);break;case 10:Ph(i.type._context);break;case 22:case 23:$h()}n=n.return}if(Zt=t,Ft=t=br(t.current,null),nn=kn=e,Gt=0,ya=null,Vh=Wc=rs=0,An=Jo=null,qr!==null){for(e=0;e<qr.length;e++)if(n=qr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}qr=null}return t}function b_(t,e){do{var n=Ft;try{if(Rh(),Bl.current=_c,vc){for(var i=bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}vc=!1}if(is=0,qt=Bt=bt=null,Zo=!1,va=0,Hh.current=null,n===null||n.return===null){Gt=1,ya=e,Ft=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=nn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,v=a,p=v.tag;if(!(v.mode&1)&&(p===0||p===11||p===15)){var u=v.alternate;u?(v.updateQueue=u.updateQueue,v.memoizedState=u.memoizedState,v.lanes=u.lanes):(v.updateQueue=null,v.memoizedState=null)}var m=Im(o);if(m!==null){m.flags&=-257,Um(m,o,a,s,e),m.mode&1&&Nm(s,c,e),e=m,l=c;var h=e.updateQueue;if(h===null){var x=new Set;x.add(l),e.updateQueue=x}else h.add(l);break e}else{if(!(e&1)){Nm(s,c,e),Yh();break e}l=Error(fe(426))}}else if(Et&&a.mode&1){var g=Im(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),Um(g,o,a,s,e),bh(so(l,a));break e}}s=l=so(l,a),Gt!==4&&(Gt=2),Jo===null?Jo=[s]:Jo.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=u_(s,l,e);bm(s,d);break e;case 1:a=l;var f=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof f.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Tr===null||!Tr.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=d_(s,a,e);bm(s,S);break e}}s=s.return}while(s!==null)}P_(n)}catch(w){e=w,Ft===n&&n!==null&&(Ft=n=n.return);continue}break}while(!0)}function C_(){var t=xc.current;return xc.current=_c,t===null?_c:t}function Yh(){(Gt===0||Gt===3||Gt===2)&&(Gt=4),Zt===null||!(rs&268435455)&&!(Wc&268435455)||hr(Zt,nn)}function Mc(t,e){var n=st;st|=2;var i=C_();(Zt!==t||nn!==e)&&(Oi=null,Jr(t,e));do try{kM();break}catch(r){b_(t,r)}while(!0);if(Rh(),st=n,xc.current=i,Ft!==null)throw Error(fe(261));return Zt=null,nn=0,Gt}function kM(){for(;Ft!==null;)R_(Ft)}function FM(){for(;Ft!==null&&!lS();)R_(Ft)}function R_(t){var e=D_(t.alternate,t,kn);t.memoizedProps=t.pendingProps,e===null?P_(t):Ft=e,Hh.current=null}function P_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=PM(n,e),n!==null){n.flags&=32767,Ft=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Gt=6,Ft=null;return}}else if(n=RM(n,e,kn),n!==null){Ft=n;return}if(e=e.sibling,e!==null){Ft=e;return}Ft=e=t}while(e!==null);Gt===0&&(Gt=5)}function Yr(t,e,n){var i=ht,r=Kn.transition;try{Kn.transition=null,ht=1,OM(t,e,n,i)}finally{Kn.transition=r,ht=i}return null}function OM(t,e,n,i){do Ks();while(gr!==null);if(st&6)throw Error(fe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(fe(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(_S(t,s),t===Zt&&(Ft=Zt=null,nn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Qa||(Qa=!0,N_(ic,function(){return Ks(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Kn.transition,Kn.transition=null;var o=ht;ht=1;var a=st;st|=4,Hh.current=null,DM(t,n),w_(n,t),rM(Ud),sc=!!Id,Ud=Id=null,t.current=n,NM(n),cS(),st=a,ht=o,Kn.transition=s}else t.current=n;if(Qa&&(Qa=!1,gr=t,Sc=r),s=t.pendingLanes,s===0&&(Tr=null),fS(n.stateNode),Dn(t,Dt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(yc)throw yc=!1,t=tf,tf=null,t;return Sc&1&&t.tag!==0&&Ks(),s=t.pendingLanes,s&1?t===nf?Qo++:(Qo=0,nf=t):Qo=0,kr(),null}function Ks(){if(gr!==null){var t=uv(Sc),e=Kn.transition,n=ht;try{if(Kn.transition=null,ht=16>t?16:t,gr===null)var i=!1;else{if(t=gr,gr=null,Sc=0,st&6)throw Error(fe(331));var r=st;for(st|=4,Pe=t.current;Pe!==null;){var s=Pe,o=s.child;if(Pe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Pe=c;Pe!==null;){var v=Pe;switch(v.tag){case 0:case 11:case 15:Ko(8,v,s)}var p=v.child;if(p!==null)p.return=v,Pe=p;else for(;Pe!==null;){v=Pe;var u=v.sibling,m=v.return;if(S_(v),v===c){Pe=null;break}if(u!==null){u.return=m,Pe=u;break}Pe=m}}}var h=s.alternate;if(h!==null){var x=h.child;if(x!==null){h.child=null;do{var g=x.sibling;x.sibling=null,x=g}while(x!==null)}}Pe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Pe=o;else e:for(;Pe!==null;){if(s=Pe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ko(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Pe=d;break e}Pe=s.return}}var f=t.current;for(Pe=f;Pe!==null;){o=Pe;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Pe=_;else e:for(o=f;Pe!==null;){if(a=Pe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Vc(9,a)}}catch(w){Pt(a,a.return,w)}if(a===o){Pe=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,Pe=S;break e}Pe=a.return}}if(st=r,kr(),bi&&typeof bi.onPostCommitFiberRoot=="function")try{bi.onPostCommitFiberRoot(Uc,t)}catch{}i=!0}return i}finally{ht=n,Kn.transition=e}}return!1}function jm(t,e,n){e=so(n,e),e=u_(t,e,1),t=wr(t,e,1),e=Sn(),t!==null&&(Ra(t,1,e),Dn(t,e))}function Pt(t,e,n){if(t.tag===3)jm(t,t,n);else for(;e!==null;){if(e.tag===3){jm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Tr===null||!Tr.has(i))){t=so(n,t),t=d_(e,t,1),e=wr(e,t,1),t=Sn(),e!==null&&(Ra(e,1,t),Dn(e,t));break}}e=e.return}}function zM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Sn(),t.pingedLanes|=t.suspendedLanes&n,Zt===t&&(nn&n)===n&&(Gt===4||Gt===3&&(nn&130023424)===nn&&500>Dt()-Wh?Jr(t,0):Vh|=n),Dn(t,e)}function L_(t,e){e===0&&(t.mode&1?(e=Va,Va<<=1,!(Va&130023424)&&(Va=4194304)):e=1);var n=Sn();t=Ki(t,e),t!==null&&(Ra(t,e,n),Dn(t,n))}function BM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),L_(t,n)}function GM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(fe(314))}i!==null&&i.delete(e),L_(t,n)}var D_;D_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Pn.current)bn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return bn=!1,CM(t,e,n);bn=!!(t.flags&131072)}else bn=!1,Et&&e.flags&1048576&&kv(e,fc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Hl(t,e),t=e.pendingProps;var r=to(e,mn.current);Zs(e,n),r=Fh(null,e,i,t,r,n);var s=Oh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Ln(i)?(s=!0,uc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Dh(e),r.updater=Hc,e.stateNode=r,r._reactInternals=e,Wd(e,i,t,n),e=Yd(null,e,i,!0,s,n)):(e.tag=0,Et&&s&&Th(e),yn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Hl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=VM(i),t=ai(i,t),r){case 0:e=$d(null,e,i,t,n);break e;case 1:e=Om(null,e,i,t,n);break e;case 11:e=km(null,e,i,t,n);break e;case 14:e=Fm(null,e,i,ai(i.type,t),n);break e}throw Error(fe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),$d(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Om(t,e,i,r,n);case 3:e:{if(m_(e),t===null)throw Error(fe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Hv(t,e),mc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=so(Error(fe(423)),e),e=zm(t,e,i,n,r);break e}else if(i!==r){r=so(Error(fe(424)),e),e=zm(t,e,i,n,r);break e}else for(On=Er(e.stateNode.containerInfo.firstChild),zn=e,Et=!0,ci=null,n=Bv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(no(),i===r){e=Ji(t,e,n);break e}yn(t,e,i,n)}e=e.child}return e;case 5:return Vv(e),t===null&&Gd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,kd(i,r)?o=null:s!==null&&kd(i,s)&&(e.flags|=32),p_(t,e),yn(t,e,o,n),e.child;case 6:return t===null&&Gd(e),null;case 13:return g_(t,e,n);case 4:return Nh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=io(e,null,i,n):yn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),km(t,e,i,r,n);case 7:return yn(t,e,e.pendingProps,n),e.child;case 8:return yn(t,e,e.pendingProps.children,n),e.child;case 12:return yn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,vt(hc,i._currentValue),i._currentValue=o,s!==null)if(gi(s.value,o)){if(s.children===r.children&&!Pn.current){e=Ji(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Wi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var v=c.pending;v===null?l.next=l:(l.next=v.next,v.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Hd(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(fe(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Hd(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}yn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Zs(e,n),r=Jn(r),i=i(r),e.flags|=1,yn(t,e,i,n),e.child;case 14:return i=e.type,r=ai(i,e.pendingProps),r=ai(i.type,r),Fm(t,e,i,r,n);case 15:return f_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Hl(t,e),e.tag=1,Ln(i)?(t=!0,uc(e)):t=!1,Zs(e,n),c_(e,i,r),Wd(e,i,r,n),Yd(null,e,i,!0,t,n);case 19:return v_(t,e,n);case 22:return h_(t,e,n)}throw Error(fe(156,e.tag))};function N_(t,e){return ov(t,e)}function HM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,e,n,i){return new HM(t,e,n,i)}function jh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function VM(t){if(typeof t=="function")return jh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===hh)return 11;if(t===ph)return 14}return 2}function br(t,e){var n=t.alternate;return n===null?(n=Zn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Xl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")jh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Is:return Qr(n.children,r,s,e);case fh:o=8,r|=8;break;case pd:return t=Zn(12,n,e,r|2),t.elementType=pd,t.lanes=s,t;case md:return t=Zn(13,n,e,r),t.elementType=md,t.lanes=s,t;case gd:return t=Zn(19,n,e,r),t.elementType=gd,t.lanes=s,t;case V0:return Xc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case G0:o=10;break e;case H0:o=9;break e;case hh:o=11;break e;case ph:o=14;break e;case ur:o=16,i=null;break e}throw Error(fe(130,t==null?t:typeof t,""))}return e=Zn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Qr(t,e,n,i){return t=Zn(7,t,i,e),t.lanes=n,t}function Xc(t,e,n,i){return t=Zn(22,t,i,e),t.elementType=V0,t.lanes=n,t.stateNode={isHidden:!1},t}function bu(t,e,n){return t=Zn(6,t,null,e),t.lanes=n,t}function Cu(t,e,n){return e=Zn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function WM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=lu(0),this.expirationTimes=lu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function qh(t,e,n,i,r,s,o,a,l){return t=new WM(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Zn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Dh(s),t}function XM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ns,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function I_(t){if(!t)return Rr;t=t._reactInternals;e:{if(us(t)!==t||t.tag!==1)throw Error(fe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Ln(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(fe(171))}if(t.tag===1){var n=t.type;if(Ln(n))return Iv(t,n,e)}return e}function U_(t,e,n,i,r,s,o,a,l){return t=qh(n,i,!0,t,r,s,o,a,l),t.context=I_(null),n=t.current,i=Sn(),r=Ar(n),s=Wi(i,r),s.callback=e??null,wr(n,s,r),t.current.lanes=r,Ra(t,r,i),Dn(t,i),t}function $c(t,e,n,i){var r=e.current,s=Sn(),o=Ar(r);return n=I_(n),e.context===null?e.context=n:e.pendingContext=n,e=Wi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=wr(r,e,o),t!==null&&(pi(t,r,o,s),zl(t,r,o)),o}function Ec(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function qm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Zh(t,e){qm(t,e),(t=t.alternate)&&qm(t,e)}function $M(){return null}var k_=typeof reportError=="function"?reportError:function(t){console.error(t)};function Kh(t){this._internalRoot=t}Yc.prototype.render=Kh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(fe(409));$c(t,e,null,null)};Yc.prototype.unmount=Kh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ss(function(){$c(null,t,null,null)}),e[Zi]=null}};function Yc(t){this._internalRoot=t}Yc.prototype.unstable_scheduleHydration=function(t){if(t){var e=hv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<fr.length&&e!==0&&e<fr[n].priority;n++);fr.splice(n,0,t),n===0&&mv(t)}};function Jh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function jc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Zm(){}function YM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Ec(o);s.call(c)}}var o=U_(e,i,t,0,null,!1,!1,"",Zm);return t._reactRootContainer=o,t[Zi]=o.current,fa(t.nodeType===8?t.parentNode:t),ss(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Ec(l);a.call(c)}}var l=qh(t,0,!1,null,null,!1,!1,"",Zm);return t._reactRootContainer=l,t[Zi]=l.current,fa(t.nodeType===8?t.parentNode:t),ss(function(){$c(e,l,n,i)}),l}function qc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Ec(o);a.call(l)}}$c(e,o,t,r)}else o=YM(n,e,t,r,i);return Ec(o)}dv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Bo(e.pendingLanes);n!==0&&(vh(e,n|1),Dn(e,Dt()),!(st&6)&&(oo=Dt()+500,kr()))}break;case 13:ss(function(){var i=Ki(t,1);if(i!==null){var r=Sn();pi(i,t,1,r)}}),Zh(t,1)}};_h=function(t){if(t.tag===13){var e=Ki(t,134217728);if(e!==null){var n=Sn();pi(e,t,134217728,n)}Zh(t,134217728)}};fv=function(t){if(t.tag===13){var e=Ar(t),n=Ki(t,e);if(n!==null){var i=Sn();pi(n,t,e,i)}Zh(t,e)}};hv=function(){return ht};pv=function(t,e){var n=ht;try{return ht=t,e()}finally{ht=n}};Ad=function(t,e,n){switch(e){case"input":if(xd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=zc(i);if(!r)throw Error(fe(90));X0(i),xd(i,r)}}}break;case"textarea":Y0(t,n);break;case"select":e=n.value,e!=null&&$s(t,!!n.multiple,e,!1)}};ev=Xh;tv=ss;var jM={usingClientEntryPoint:!1,Events:[La,Os,zc,J0,Q0,Xh]},Ao={findFiberByHostInstance:jr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},qM={bundleType:Ao.bundleType,version:Ao.version,rendererPackageName:Ao.rendererPackageName,rendererConfig:Ao.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:er.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=rv(t),t===null?null:t.stateNode},findFiberByHostInstance:Ao.findFiberByHostInstance||$M,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var el=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!el.isDisabled&&el.supportsFiber)try{Uc=el.inject(qM),bi=el}catch{}}Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=jM;Gn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Jh(e))throw Error(fe(200));return XM(t,e,null,n)};Gn.createRoot=function(t,e){if(!Jh(t))throw Error(fe(299));var n=!1,i="",r=k_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=qh(t,1,!1,null,null,n,!1,i,r),t[Zi]=e.current,fa(t.nodeType===8?t.parentNode:t),new Kh(e)};Gn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(fe(188)):(t=Object.keys(t).join(","),Error(fe(268,t)));return t=rv(e),t=t===null?null:t.stateNode,t};Gn.flushSync=function(t){return ss(t)};Gn.hydrate=function(t,e,n){if(!jc(e))throw Error(fe(200));return qc(null,t,e,!0,n)};Gn.hydrateRoot=function(t,e,n){if(!Jh(t))throw Error(fe(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=k_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=U_(e,null,t,1,n??null,r,!1,s,o),t[Zi]=e.current,fa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Yc(e)};Gn.render=function(t,e,n){if(!jc(e))throw Error(fe(200));return qc(null,t,e,!1,n)};Gn.unmountComponentAtNode=function(t){if(!jc(t))throw Error(fe(40));return t._reactRootContainer?(ss(function(){qc(null,null,t,!1,function(){t._reactRootContainer=null,t[Zi]=null})}),!0):!1};Gn.unstable_batchedUpdates=Xh;Gn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!jc(n))throw Error(fe(200));if(t==null||t._reactInternals===void 0)throw Error(fe(38));return qc(t,e,n,!1,i)};Gn.version="18.3.1-next-f1338f8080-20240426";function F_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(F_)}catch(t){console.error(t)}}F_(),F0.exports=Gn;var ZM=F0.exports,O_,Km=ZM;O_=Km.createRoot,Km.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qh="187",Xi={ROTATE:0,DOLLY:1,PAN:2},Xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},KM=0,Jm=1,JM=2,ea=1,QM=2,Ho=3,os=0,Nn=1,Bi=2,Js=0,ta=1,of=2,Qm=3,eg=4,e1=5,Ls=100,t1=101,n1=102,i1=103,r1=104,s1=200,o1=201,a1=202,l1=203,z_=204,B_=205,c1=206,u1=207,d1=208,f1=209,h1=210,p1=211,m1=212,g1=213,v1=214,af=0,lf=1,cf=2,Sa=3,uf=4,df=5,ff=6,hf=7,ep=0,_1=1,x1=2,$i=0,G_=1,H_=2,V_=3,W_=4,X_=5,$_=6,Y_=7,j_=300,ao=301,Ma=302,Ru=303,Pu=304,pf=1e3,Vi=1001,mf=1002,Ht=1003,y1=1004,tl=1005,Cn=1006,Lu=1007,vr=1008,Fn=1009,q_=1010,Z_=1011,Ea=1012,tp=1013,Pi=1014,di=1015,Li=1016,np=1017,ip=1018,lo=1020,K_=35902,J_=35899,Q_=1021,ex=1022,Ai=1023,Pr=1026,_r=1027,rp=1028,sp=1029,as=1030,op=1031,ap=1033,$l=33776,Yl=33777,jl=33778,ql=33779,gf=35840,vf=35841,_f=35842,xf=35843,yf=36196,Sf=37492,Mf=37496,Ef=37488,wf=37489,wc=37490,Tf=37491,Af=37808,bf=37809,Cf=37810,Rf=37811,Pf=37812,Lf=37813,Df=37814,Nf=37815,If=37816,Uf=37817,kf=37818,Ff=37819,Of=37820,zf=37821,Bf=36492,Gf=36494,Hf=36495,Vf=36283,Wf=36284,Tc=36285,Xf=36286,S1=3200,$f=0,M1=1,pr="",Xn="srgb",Ac="srgb-linear",bc="linear",ft="srgb",Du=7680,E1=519,w1=512,T1=513,A1=514,tx=515,b1=516,C1=517,nx=518,ix=519,rx=35044,tg="300 es",fi=2e3,wa=2001;function R1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Cc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function P1(){const t=Cc("canvas");return t.style.display="block",t}const ng={};function Rc(...t){const e="THREE."+t.shift();console.log(e,...t)}function sx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ze(...t){t=sx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function rt(...t){t=sx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Zl(...t){const e=t.join(" ");e in ng||(ng[e]=!0,ze(...t))}function L1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const D1={[af]:af,[cf]:ff,[uf]:uf,[Sa]:df,[lf]:lf,[ff]:cf,[hf]:hf,[df]:Sa};class Fr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ig=1234567;const na=Math.PI/180,Ta=180/Math.PI;function Or(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[t&255]+un[t>>8&255]+un[t>>16&255]+un[t>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[n&63|128]+un[n>>8&255]+"-"+un[n>>16&255]+un[n>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function Ze(t,e,n){return Math.max(e,Math.min(n,t))}function lp(t,e){return(t%e+e)%e}function N1(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function I1(t,e,n){return t!==e?(n-t)/(e-t):0}function ia(t,e,n){return(1-n)*t+n*e}function U1(t,e,n,i){return ia(t,e,1-Math.exp(-n*i))}function k1(t,e=1){return e-Math.abs(lp(t,e*2)-e)}function F1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function O1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function z1(t,e){return t+Math.floor(Math.random()*(e-t+1))}function B1(t,e){return t+Math.random()*(e-t)}function G1(t){return t*(.5-Math.random())}function H1(t){t!==void 0&&(ig=t);let e=ig+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function V1(t){return t*na}function W1(t){return t*Ta}function X1(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function $1(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function ox(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Y1(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),v=o((e+i)/2),p=s((e-i)/2),u=o((e-i)/2),m=s((i-e)/2),h=o((i-e)/2);switch(r){case"XYX":t.set(a*v,l*p,l*u,a*c);break;case"YZY":t.set(l*u,a*v,l*p,a*c);break;case"ZXZ":t.set(l*p,l*u,a*v,a*c);break;case"XZX":t.set(a*v,l*h,l*m,a*c);break;case"YXY":t.set(l*m,a*v,l*h,a*c);break;case"ZYZ":t.set(l*h,l*m,a*v,a*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cp(t,e){if(e.constructor===Float32Array)return t;const n=Zc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function up(t,e){if(e.constructor===Float32Array)return t;const n=Zc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Yf={DEG2RAD:na,RAD2DEG:Ta,generateUUID:Or,clamp:Ze,euclideanModulo:lp,mapLinear:N1,inverseLerp:I1,lerp:ia,damp:U1,pingpong:k1,smoothstep:F1,smootherstep:O1,randInt:z1,randFloat:B1,randFloatSpread:G1,seededRandom:H1,degToRad:V1,radToDeg:W1,isPowerOfTwo:X1,ceilPowerOfTwo:$1,floorPowerOfTwo:ox,setQuaternionFromProperEuler:Y1,normalize:up,denormalize:cp},Cp=class Cp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cp.prototype.isVector2=!0;let Ue=Cp;class vi{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],v=i[r+2],p=i[r+3],u=s[o+0],m=s[o+1],h=s[o+2],x=s[o+3];if(p!==x||l!==u||c!==m||v!==h){let g=l*u+c*m+v*h+p*x;g<0&&(u=-u,m=-m,h=-h,x=-x,g=-g);let d=1-a;if(g<.9995){const f=Math.acos(g),_=Math.sin(f);d=Math.sin(d*f)/_,a=Math.sin(a*f)/_,l=l*d+u*a,c=c*d+m*a,v=v*d+h*a,p=p*d+x*a}else{l=l*d+u*a,c=c*d+m*a,v=v*d+h*a,p=p*d+x*a;const f=1/Math.sqrt(l*l+c*c+v*v+p*p);l*=f,c*=f,v*=f,p*=f}}e[n]=l,e[n+1]=c,e[n+2]=v,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],v=i[r+3],p=s[o],u=s[o+1],m=s[o+2],h=s[o+3];return e[n]=a*h+v*p+l*m-c*u,e[n+1]=l*h+v*u+c*p-a*m,e[n+2]=c*h+v*m+a*u-l*p,e[n+3]=v*h-a*p-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),v=a(r/2),p=a(s/2),u=l(i/2),m=l(r/2),h=l(s/2);switch(o){case"XYZ":this._x=u*v*p+c*m*h,this._y=c*m*p-u*v*h,this._z=c*v*h+u*m*p,this._w=c*v*p-u*m*h;break;case"YXZ":this._x=u*v*p+c*m*h,this._y=c*m*p-u*v*h,this._z=c*v*h-u*m*p,this._w=c*v*p+u*m*h;break;case"ZXY":this._x=u*v*p-c*m*h,this._y=c*m*p+u*v*h,this._z=c*v*h+u*m*p,this._w=c*v*p-u*m*h;break;case"ZYX":this._x=u*v*p-c*m*h,this._y=c*m*p+u*v*h,this._z=c*v*h-u*m*p,this._w=c*v*p+u*m*h;break;case"YZX":this._x=u*v*p+c*m*h,this._y=c*m*p+u*v*h,this._z=c*v*h-u*m*p,this._w=c*v*p-u*m*h;break;case"XZY":this._x=u*v*p-c*m*h,this._y=c*m*p-u*v*h,this._z=c*v*h+u*m*p,this._w=c*v*p+u*m*h;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],v=n[6],p=n[10],u=i+a+p;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(v-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>p){const m=2*Math.sqrt(1+i-a-p);this._w=(v-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>p){const m=2*Math.sqrt(1+a-i-p);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+v)/m}else{const m=2*Math.sqrt(1+p-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+v)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,v=n._w;return this._x=i*v+o*a+r*c-s*l,this._y=r*v+o*l+s*a-i*c,this._z=s*v+o*c+i*l-r*a,this._w=o*v-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),v=Math.sin(c);l=Math.sin(l*c)/v,n=Math.sin(n*c)/v,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Rp=class Rp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(rg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(rg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),v=2*(a*n-s*r),p=2*(s*i-o*n);return this.x=n+l*c+o*p-a*v,this.y=i+l*v+a*c-s*p,this.z=r+l*p+s*v-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nu.copy(this).projectOnVector(e),this.sub(Nu)}reflect(e){return this.sub(Nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rp.prototype.isVector3=!0;let q=Rp;const Nu=new q,rg=new vi,Pp=class Pp{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const v=this.elements;return v[0]=e,v[1]=r,v[2]=a,v[3]=n,v[4]=s,v[5]=l,v[6]=i,v[7]=o,v[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],v=i[4],p=i[7],u=i[2],m=i[5],h=i[8],x=r[0],g=r[3],d=r[6],f=r[1],_=r[4],S=r[7],w=r[2],E=r[5],y=r[8];return s[0]=o*x+a*f+l*w,s[3]=o*g+a*_+l*E,s[6]=o*d+a*S+l*y,s[1]=c*x+v*f+p*w,s[4]=c*g+v*_+p*E,s[7]=c*d+v*S+p*y,s[2]=u*x+m*f+h*w,s[5]=u*g+m*_+h*E,s[8]=u*d+m*S+h*y,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],v=e[8];return n*o*v-n*a*c-i*s*v+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],v=e[8],p=v*o-a*c,u=a*l-v*s,m=c*s-o*l,h=n*p+i*u+r*m;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/h;return e[0]=p*x,e[1]=(r*c-v*i)*x,e[2]=(a*i-r*o)*x,e[3]=u*x,e[4]=(v*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=m*x,e[7]=(i*l-c*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return Zl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Iu.makeScale(e,n)),this}rotate(e){return Zl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Iu.makeRotation(-e)),this}translate(e,n){return Zl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Iu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pp.prototype.isMatrix3=!0;let Ge=Pp;const Iu=new Ge,sg=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),og=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j1(){const t={enabled:!0,workingColorSpace:Ac,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ft&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(r.r=Qs(r.r),r.g=Qs(r.g),r.b=Qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===pr?bc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ac]:{primaries:e,whitePoint:i,transfer:bc,toXYZ:sg,fromXYZ:og,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:sg,fromXYZ:og,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),t}const et=j1();function Yi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Qs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let hs;class q1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hs===void 0&&(hs=Cc("canvas")),hs.width=e.width,hs.height=e.height;const r=hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=hs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Cc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Yi(n[i]/255)*255):n[i]=Yi(n[i]);return{data:n,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Z1=0;class dp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Uu(r[o].image)):s.push(Uu(r[o]))}else s=Uu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Uu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?q1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}let K1=0;const ku=new q;class pn extends Fr{constructor(e=pn.DEFAULT_IMAGE,n=pn.DEFAULT_MAPPING,i=Vi,r=Vi,s=Cn,o=vr,a=Ai,l=Fn,c=pn.DEFAULT_ANISOTROPY,v=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=Or(),this.name="",this.source=new dp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ku).x}get height(){return this.source.getSize(ku).y}get depth(){return this.source.getSize(ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){ze(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ze(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==j_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pf:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case mf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pf:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case mf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=j_;pn.DEFAULT_ANISOTROPY=1;const Lp=class Lp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],v=l[4],p=l[8],u=l[1],m=l[5],h=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(v-u)<.01&&Math.abs(p-x)<.01&&Math.abs(h-g)<.01){if(Math.abs(v+u)<.1&&Math.abs(p+x)<.1&&Math.abs(h+g)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(c+1)/2,S=(m+1)/2,w=(d+1)/2,E=(v+u)/4,y=(p+x)/4,M=(h+g)/4;return _>S&&_>w?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=y/i):S>w?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=E/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=y/s,r=M/s),this.set(i,r,s,n),this}let f=Math.sqrt((g-h)*(g-h)+(p-x)*(p-x)+(u-v)*(u-v));return Math.abs(f)<.001&&(f=1),this.x=(g-h)/f,this.y=(p-x)/f,this.z=(u-v)/f,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this.w=Ze(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this.w=Ze(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lp.prototype.isVector4=!0;let At=Lp;class J1 extends Fr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new At(0,0,e,n),this.scissorTest=!1,this.viewport=new At(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new pn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new dp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends J1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class ax extends pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Q1 extends pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Nc=class Nc{constructor(e,n,i,r,s,o,a,l,c,v,p,u,m,h,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,v,p,u,m,h,x,g)}set(e,n,i,r,s,o,a,l,c,v,p,u,m,h,x,g){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=v,d[10]=p,d[14]=u,d[3]=m,d[7]=h,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),v=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const u=o*v,m=o*p,h=a*v,x=a*p;n[0]=l*v,n[4]=-l*p,n[8]=c,n[1]=m+h*c,n[5]=u-x*c,n[9]=-a*l,n[2]=x-u*c,n[6]=h+m*c,n[10]=o*l}else if(e.order==="YXZ"){const u=l*v,m=l*p,h=c*v,x=c*p;n[0]=u+x*a,n[4]=h*a-m,n[8]=o*c,n[1]=o*p,n[5]=o*v,n[9]=-a,n[2]=m*a-h,n[6]=x+u*a,n[10]=o*l}else if(e.order==="ZXY"){const u=l*v,m=l*p,h=c*v,x=c*p;n[0]=u-x*a,n[4]=-o*p,n[8]=h+m*a,n[1]=m+h*a,n[5]=o*v,n[9]=x-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const u=o*v,m=o*p,h=a*v,x=a*p;n[0]=l*v,n[4]=h*c-m,n[8]=u*c+x,n[1]=l*p,n[5]=x*c+u,n[9]=m*c-h,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const u=o*l,m=o*c,h=a*l,x=a*c;n[0]=l*v,n[4]=x-u*p,n[8]=h*p+m,n[1]=p,n[5]=o*v,n[9]=-a*v,n[2]=-c*v,n[6]=m*p+h,n[10]=u-x*p}else if(e.order==="XZY"){const u=o*l,m=o*c,h=a*l,x=a*c;n[0]=l*v,n[4]=-p,n[8]=c*v,n[1]=u*p+x,n[5]=o*v,n[9]=m*p-h,n[2]=h*p-m,n[6]=a*v,n[10]=x*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eE,e,tE)}lookAt(e,n,i){const r=this.elements;return In.subVectors(e,n),In.lengthSq()===0&&(In.z=1),In.normalize(),rr.crossVectors(i,In),rr.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),rr.crossVectors(i,In)),rr.normalize(),nl.crossVectors(In,rr),r[0]=rr.x,r[4]=nl.x,r[8]=In.x,r[1]=rr.y,r[5]=nl.y,r[9]=In.y,r[2]=rr.z,r[6]=nl.z,r[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],v=i[1],p=i[5],u=i[9],m=i[13],h=i[2],x=i[6],g=i[10],d=i[14],f=i[3],_=i[7],S=i[11],w=i[15],E=r[0],y=r[4],M=r[8],T=r[12],A=r[1],P=r[5],k=r[9],L=r[13],D=r[2],O=r[6],W=r[10],B=r[14],Y=r[3],H=r[7],J=r[11],ne=r[15];return s[0]=o*E+a*A+l*D+c*Y,s[4]=o*y+a*P+l*O+c*H,s[8]=o*M+a*k+l*W+c*J,s[12]=o*T+a*L+l*B+c*ne,s[1]=v*E+p*A+u*D+m*Y,s[5]=v*y+p*P+u*O+m*H,s[9]=v*M+p*k+u*W+m*J,s[13]=v*T+p*L+u*B+m*ne,s[2]=h*E+x*A+g*D+d*Y,s[6]=h*y+x*P+g*O+d*H,s[10]=h*M+x*k+g*W+d*J,s[14]=h*T+x*L+g*B+d*ne,s[3]=f*E+_*A+S*D+w*Y,s[7]=f*y+_*P+S*O+w*H,s[11]=f*M+_*k+S*W+w*J,s[15]=f*T+_*L+S*B+w*ne,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],v=e[2],p=e[6],u=e[10],m=e[14],h=e[3],x=e[7],g=e[11],d=e[15],f=l*m-c*u,_=a*m-c*p,S=a*u-l*p,w=o*m-c*v,E=o*u-l*v,y=o*p-a*v;return n*(x*f-g*_+d*S)-i*(h*f-g*w+d*E)+r*(h*_-x*w+d*y)-s*(h*S-x*E+g*y)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],v=e[10];return n*(o*v-a*c)-i*(s*v-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],v=e[8],p=e[9],u=e[10],m=e[11],h=e[12],x=e[13],g=e[14],d=e[15],f=n*a-i*o,_=n*l-r*o,S=n*c-s*o,w=i*l-r*a,E=i*c-s*a,y=r*c-s*l,M=v*x-p*h,T=v*g-u*h,A=v*d-m*h,P=p*g-u*x,k=p*d-m*x,L=u*d-m*g,D=f*L-_*k+S*P+w*A-E*T+y*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/D;return e[0]=(a*L-l*k+c*P)*O,e[1]=(r*k-i*L-s*P)*O,e[2]=(x*y-g*E+d*w)*O,e[3]=(u*E-p*y-m*w)*O,e[4]=(l*A-o*L-c*T)*O,e[5]=(n*L-r*A+s*T)*O,e[6]=(g*S-h*y-d*_)*O,e[7]=(v*y-u*S+m*_)*O,e[8]=(o*k-a*A+c*M)*O,e[9]=(i*A-n*k-s*M)*O,e[10]=(h*E-x*S+d*f)*O,e[11]=(p*S-v*E-m*f)*O,e[12]=(a*T-o*P-l*M)*O,e[13]=(n*P-i*T+r*M)*O,e[14]=(x*_-h*w-g*f)*O,e[15]=(v*w-p*_+u*f)*O,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,v=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,v*a+i,v*l-r*o,0,c*l-r*a,v*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,v=o+o,p=a+a,u=s*c,m=s*v,h=s*p,x=o*v,g=o*p,d=a*p,f=l*c,_=l*v,S=l*p,w=i.x,E=i.y,y=i.z;return r[0]=(1-(x+d))*w,r[1]=(m+S)*w,r[2]=(h-_)*w,r[3]=0,r[4]=(m-S)*E,r[5]=(1-(u+d))*E,r[6]=(g+f)*E,r[7]=0,r[8]=(h+_)*y,r[9]=(g-f)*y,r[10]=(1-(u+x))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=ps.set(r[0],r[1],r[2]).length();const a=ps.set(r[4],r[5],r[6]).length(),l=ps.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ri.copy(this);const c=1/o,v=1/a,p=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=v,ri.elements[5]*=v,ri.elements[6]*=v,ri.elements[8]*=p,ri.elements[9]*=p,ri.elements[10]*=p,n.setFromRotationMatrix(ri),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=fi,l=!1){const c=this.elements,v=2*s/(n-e),p=2*s/(i-r),u=(n+e)/(n-e),m=(i+r)/(i-r);let h,x;if(l)h=s/(o-s),x=o*s/(o-s);else if(a===fi)h=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===wa)h=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=v,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=fi,l=!1){const c=this.elements,v=2/(n-e),p=2/(i-r),u=-(n+e)/(n-e),m=-(i+r)/(i-r);let h,x;if(l)h=1/(o-s),x=o/(o-s);else if(a===fi)h=-2/(o-s),x=-(o+s)/(o-s);else if(a===wa)h=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=v,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=h,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Nc.prototype.isMatrix4=!0;let je=Nc;const ps=new q,ri=new je,eE=new q(0,0,0),tE=new q(1,1,1),rr=new q,nl=new q,In=new q,ag=new je,lg=new vi;class Lr{constructor(e=0,n=0,i=0,r=Lr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],v=r[9],p=r[2],u=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-v,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-v,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-v,m),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return ag.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ag,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return lg.setFromEuler(this),this.setFromQuaternion(lg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Lr.DEFAULT_ORDER="XYZ";class fp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nE=0;const cg=new q,ms=new vi,Ni=new je,il=new q,bo=new q,iE=new q,rE=new vi,ug=new q(1,0,0),dg=new q(0,1,0),fg=new q(0,0,1),hg={type:"added"},sE={type:"removed"},gs={type:"childadded",child:null},Fu={type:"childremoved",child:null};class Kt extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nE++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new q,n=new Lr,i=new vi,r=new q(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Ge}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ms.setFromAxisAngle(e,n),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,n){return ms.setFromAxisAngle(e,n),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(ug,e)}rotateY(e){return this.rotateOnAxis(dg,e)}rotateZ(e){return this.rotateOnAxis(fg,e)}translateOnAxis(e,n){return cg.copy(e).applyQuaternion(this.quaternion),this.position.add(cg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ug,e)}translateY(e){return this.translateOnAxis(dg,e)}translateZ(e){return this.translateOnAxis(fg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?il.copy(e):il.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(bo,il,this.up):Ni.lookAt(il,bo,this.up),this.quaternion.setFromRotationMatrix(Ni),r&&(Ni.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(Ni),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hg),gs.child=e,this.dispatchEvent(gs),gs.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(sE),Fu.child=e,this.dispatchEvent(Fu),Fu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hg),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,iE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,rE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,v=l.length;c<v;c++){const p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),v=o(e.images),p=o(e.shapes),u=o(e.skeletons),m=o(e.animations),h=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),v.length>0&&(i.images=v),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),h.length>0&&(i.nodes=h)}return i.object=r,i;function o(a){const l=[];for(const c in a){const v=a[c];delete v.metadata,l.push(v)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Kt.DEFAULT_UP=new q(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class hn extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oE={type:"move"};class Ou{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const g=n.getJointPose(x,i),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const v=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=v.position.distanceTo(p.position),m=.02,h=.005;c.inputState.pinching&&u>m+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(oE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const lx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},rl={h:0,s:0,l:0};function zu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class He{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=et.workingColorSpace){return this.r=e,this.g=n,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=et.workingColorSpace){if(e=lp(e,1),n=Ze(n,0,1),i=Ze(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=zu(o,s,e+1/3),this.g=zu(o,s,e),this.b=zu(o,s,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,n=Xn){function i(s){s!==void 0&&parseFloat(s)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Xn){const i=lx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return et.workingToColorSpace(dn.copy(this),e),Math.round(Ze(dn.r*255,0,255))*65536+Math.round(Ze(dn.g*255,0,255))*256+Math.round(Ze(dn.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=et.workingColorSpace){et.workingToColorSpace(dn.copy(this),n);const i=dn.r,r=dn.g,s=dn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const v=(a+o)/2;if(a===o)l=0,c=0;else{const p=o-a;switch(c=v<=.5?p/(o+a):p/(2-o-a),o){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=v,e}getRGB(e,n=et.workingColorSpace){return et.workingToColorSpace(dn.copy(this),n),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Xn){et.workingToColorSpace(dn.copy(this),e);const n=dn.r,i=dn.g,r=dn.b;return e!==Xn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+n,sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(sr),e.getHSL(rl);const i=ia(sr.h,rl.h,n),r=ia(sr.s,rl.s,n),s=ia(sr.l,rl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new He;He.NAMES=lx;class aE extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lr,this.environmentIntensity=1,this.environmentRotation=new Lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const si=new q,Ii=new q,Bu=new q,Ui=new q,vs=new q,_s=new q,pg=new q,Gu=new q,Hu=new q,Vu=new q,Wu=new At,Xu=new At,$u=new At;class qn{constructor(e=new q,n=new q,i=new q){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),si.subVectors(e,n),r.cross(si);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){si.subVectors(r,n),Ii.subVectors(i,n),Bu.subVectors(e,n);const o=si.dot(si),a=si.dot(Ii),l=si.dot(Bu),c=Ii.dot(Ii),v=Ii.dot(Bu),p=o*c-a*a;if(p===0)return s.set(0,0,0),null;const u=1/p,m=(c*l-a*v)*u,h=(o*v-a*l)*u;return s.set(1-m-h,h,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Wu.setScalar(0),Xu.setScalar(0),$u.setScalar(0),Wu.fromBufferAttribute(e,n),Xu.fromBufferAttribute(e,i),$u.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Wu,s.x),o.addScaledVector(Xu,s.y),o.addScaledVector($u,s.z),o}static isFrontFacing(e,n,i,r){return si.subVectors(i,n),Ii.subVectors(e,n),si.cross(Ii).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),si.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return qn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return qn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;vs.subVectors(r,i),_s.subVectors(s,i),Gu.subVectors(e,i);const l=vs.dot(Gu),c=_s.dot(Gu);if(l<=0&&c<=0)return n.copy(i);Hu.subVectors(e,r);const v=vs.dot(Hu),p=_s.dot(Hu);if(v>=0&&p<=v)return n.copy(r);const u=l*p-v*c;if(u<=0&&l>=0&&v<=0&&l-v>0)return o=l/(l-v),n.copy(i).addScaledVector(vs,o);Vu.subVectors(e,s);const m=vs.dot(Vu),h=_s.dot(Vu);if(h>=0&&m<=h)return n.copy(s);const x=m*c-l*h;if(x<=0&&c>=0&&h<=0)return a=c/(c-h),n.copy(i).addScaledVector(_s,a);const g=v*h-m*p;if(g<=0&&p-v>=0&&m-h>=0)return pg.subVectors(s,r),a=(p-v)/(p-v+(m-h)),n.copy(r).addScaledVector(pg,a);const d=1/(g+x+u);return o=x*d,a=u*d,n.copy(i).addScaledVector(vs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ds{constructor(e=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(oi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(oi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=oi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),ol.subVectors(this.max,Co),xs.subVectors(e.a,Co),ys.subVectors(e.b,Co),Ss.subVectors(e.c,Co),or.subVectors(ys,xs),ar.subVectors(Ss,ys),Hr.subVectors(xs,Ss);let n=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Hr.z,Hr.y,or.z,0,-or.x,ar.z,0,-ar.x,Hr.z,0,-Hr.x,-or.y,or.x,0,-ar.y,ar.x,0,-Hr.y,Hr.x,0];return!Yu(n,xs,ys,Ss,ol)||(n=[1,0,0,0,1,0,0,0,1],!Yu(n,xs,ys,Ss,ol))?!1:(al.crossVectors(or,ar),n=[al.x,al.y,al.z],Yu(n,xs,ys,Ss,ol))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ki=[new q,new q,new q,new q,new q,new q,new q,new q],oi=new q,sl=new ds,xs=new q,ys=new q,Ss=new q,or=new q,ar=new q,Hr=new q,Co=new q,ol=new q,al=new q,Vr=new q;function Yu(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Vr.fromArray(t,s);const a=r.x*Math.abs(Vr.x)+r.y*Math.abs(Vr.y)+r.z*Math.abs(Vr.z),l=e.dot(Vr),c=n.dot(Vr),v=i.dot(Vr);if(Math.max(-Math.max(l,c,v),Math.min(l,c,v))>a)return!1}return!0}const kt=new q,ll=new Ue;let lE=0;class ji extends Fr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lE++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=rx,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?Zc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ll.fromBufferAttribute(this,n),ll.applyMatrix3(e),this.setXY(n,ll.x,ll.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix3(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyMatrix4(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.applyNormalMatrix(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)kt.fromBufferAttribute(this,n),kt.transformDirection(e),this.setXYZ(n,kt.x,kt.y,kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):cp(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):up(e,this.array)}}class cx extends ji{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class ux extends ji{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Nt extends ji{constructor(e,n,i){super(new Float32Array(e),n,i)}}const cE=new ds,Ro=new q,ju=new q;class Na{constructor(e=new q,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):cE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);const n=Ro.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ro,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(ju)),this.expandByPoint(Ro.copy(e.center).sub(ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let uE=0;const Wn=new je,qu=new Kt,Ms=new q,Un=new ds,Po=new ds,jt=new q;class ti extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(R1(e)?ux:cx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,n,i){return Wn.makeTranslation(e,n,i),this.applyMatrix4(Wn),this}scale(e,n,i){return Wn.makeScale(e,n,i),this.applyMatrix4(Wn),this}lookAt(e){return qu.lookAt(e),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Na);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Po.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Un.min,Po.min),Un.expandByPoint(jt),jt.addVectors(Un.max,Po.max),Un.expandByPoint(jt)):(Un.expandByPoint(Po.min),Un.expandByPoint(Po.max))}Un.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(jt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,v=a.count;c<v;c++)jt.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(e,c),jt.add(Ms)),r=Math.max(r,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ji(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new q,l[T]=new q;const v=new q,p=new q,u=new q,m=new Ue,h=new Ue,x=new Ue,g=new q,d=new q;function f(T,A,P){c[T]=c[A]=c[P]=1,v.fromBufferAttribute(i,T),p.fromBufferAttribute(i,A),u.fromBufferAttribute(i,P),m.fromBufferAttribute(s,T),h.fromBufferAttribute(s,A),x.fromBufferAttribute(s,P),p.sub(v),u.sub(v),h.sub(m),x.sub(m);const k=1/(h.x*x.y-x.x*h.y);isFinite(k)&&(g.copy(p).multiplyScalar(x.y).addScaledVector(u,-h.y).multiplyScalar(k),d.copy(u).multiplyScalar(h.x).addScaledVector(p,-x.x).multiplyScalar(k),a[T].add(g),a[A].add(g),a[P].add(g),l[T].add(d),l[A].add(d),l[P].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,A=_.length;T<A;++T){const P=_[T],k=P.start,L=P.count;for(let D=k,O=k+L;D<O;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new q,w=new q,E=new q,y=new q;function M(T){E.fromBufferAttribute(r,T),y.copy(E);const A=a[T];S.copy(A),S.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(y,A);const k=w.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,k)}for(let T=0,A=i.count;T<A;++T)c[T]&&M(T);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ji(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const r=new q,s=new q,o=new q,a=new q,l=new q,c=new q,v=new q,p=new q;if(e)for(let u=0,m=e.count;u<m;u+=3){const h=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(n,h),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,g),v.subVectors(o,s),p.subVectors(r,s),v.cross(p),a.fromBufferAttribute(i,h),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(v),l.add(v),c.add(v),i.setXYZ(h,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,m=n.count;u<m;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),v.subVectors(o,s),p.subVectors(r,s),v.cross(p),i.setXYZ(u+0,v.x,v.y,v.z),i.setXYZ(u+1,v.x,v.y,v.z),i.setXYZ(u+2,v.x,v.y,v.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)jt.fromBufferAttribute(e,n),jt.normalize(),e.setXYZ(n,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){const c=a.array,v=a.itemSize,p=a.normalized,u=new c.constructor(l.length*v);let m=0,h=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*v;for(let d=0;d<v;d++)u[h++]=c[m++]}return new ji(u,v,p)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ti,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let v=0,p=c.length;v<p;v++){const u=c[v],m=e(u,i);l.push(m)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],v=[];for(let p=0,u=c.length;p<u;p++){const m=c[p];v.push(m.toJSON(e.data))}v.length>0&&(r[l]=v,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const v=r[c];this.setAttribute(c,v.clone(n))}const s=e.morphAttributes;for(const c in s){const v=[],p=s[c];for(let u=0,m=p.length;u<m;u++)v.push(p[u].clone(n));this.morphAttributes[c]=v}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,v=o.length;c<v;c++){const p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dE{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=rx,this.updateRanges=[],this.version=0,this.uuid=Or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=mg(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=mg(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function mg(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Or()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const _n=new q;class Pc{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Zc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)_n.fromBufferAttribute(this,n),_n.applyMatrix4(e),this.setXYZ(n,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)_n.fromBufferAttribute(this,n),_n.applyNormalMatrix(e),this.setXYZ(n,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)_n.fromBufferAttribute(this,n),_n.transformDirection(e),this.setXYZ(n,_n.x,_n.y,_n.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Rc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new ji(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Pc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Rc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):cp(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):up(e,this.data.array)}}const Zu=new q,fE=new q,hE=new Ge;class Ei{constructor(e=new q(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Zu.subVectors(i,n).cross(fE.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Zu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||hE.getNormalMatrix(e),r=this.coplanarPoint(Zu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let pE=0;class mo extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pE++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=ta,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=z_,this.blendDst=B_,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=E1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Du,this.stencilZFail=Du,this.stencilZPass=Du,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){ze(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ze(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class dx extends mo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Es;const Lo=new q,ws=new q,Ts=new q,As=new Ue,Do=new Ue,fx=new je,cl=new q,No=new q,ul=new q,gg=new Ue,Ku=new Ue,vg=new Ue;class mE extends Kt{constructor(e=new dx){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new ti;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new dE(n,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Pc(i,3,0,!1)),Es.setAttribute("uv",new Pc(i,2,3,!1))}this.geometry=Es,this.material=e,this.center=new Ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ws.setFromMatrixScale(this.matrixWorld),fx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ws.multiplyScalar(-Ts.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;dl(cl.set(-.5,-.5,0),Ts,o,ws,r,s),dl(No.set(.5,-.5,0),Ts,o,ws,r,s),dl(ul.set(.5,.5,0),Ts,o,ws,r,s),gg.set(0,0),Ku.set(1,0),vg.set(1,1);let a=e.ray.intersectTriangle(cl,No,ul,!1,Lo);if(a===null&&(dl(No.set(-.5,.5,0),Ts,o,ws,r,s),Ku.set(0,1),a=e.ray.intersectTriangle(cl,ul,No,!1,Lo),a===null))return;const l=e.ray.origin.distanceTo(Lo);l<e.near||l>e.far||n.push({distance:l,point:Lo.clone(),uv:qn.getInterpolation(Lo,cl,No,ul,gg,Ku,vg,new Ue),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function dl(t,e,n,i,r,s){As.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Do.x=s*As.x-r*As.y,Do.y=r*As.x+s*As.y):Do.copy(As),t.copy(e),t.x+=Do.x,t.y+=Do.y,t.applyMatrix4(fx)}const Fi=new q,Ju=new q,fl=new q,hl=new q;class hp{constructor(e=new q,n=new q(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Fi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,n),Fi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Ju.copy(e).add(n).multiplyScalar(.5),fl.copy(n).sub(e).normalize(),hl.copy(this.origin).sub(Ju);const s=e.distanceTo(n)*.5,o=-this.direction.dot(fl),a=hl.dot(this.direction),l=-hl.dot(fl),c=hl.lengthSq(),v=Math.abs(1-o*o);let p,u,m,h;if(v>0)if(p=o*l-a,u=o*a-l,h=s*v,p>=0)if(u>=-h)if(u<=h){const x=1/v;p*=x,u*=x,m=p*(p+o*u+2*a)+u*(o*p+u+2*l)+c}else u=s,p=Math.max(0,-(o*u+a)),m=-p*p+u*(u+2*l)+c;else u=-s,p=Math.max(0,-(o*u+a)),m=-p*p+u*(u+2*l)+c;else u<=-h?(p=Math.max(0,-(-o*s+a)),u=p>0?-s:Math.min(Math.max(-s,-l),s),m=-p*p+u*(u+2*l)+c):u<=h?(p=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(p=Math.max(0,-(o*s+a)),u=p>0?s:Math.min(Math.max(-s,-l),s),m=-p*p+u*(u+2*l)+c);else u=o>0?-s:s,p=Math.max(0,-(o*u+a)),m=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Ju).addScaledVector(fl,u),m}intersectSphere(e,n){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);const i=Fi.dot(this.direction),r=Fi.dot(Fi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),v>=0?(s=(e.min.y-u.y)*v,o=(e.max.y-u.y)*v):(s=(e.max.y-u.y)*v,o=(e.min.y-u.y)*v),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(a=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,v=a.z,p=e.x-o.x,u=e.y-o.y,m=e.z-o.z,h=n.x-o.x,x=n.y-o.y,g=n.z-o.z,d=i.x-o.x,f=i.y-o.y,_=i.z-o.z,S=Math.abs(l),w=Math.abs(c),E=Math.abs(v);let y,M,T,A,P,k,L,D,O,W,B,Y;if(S>=w&&S>=E?(T=l,k=p,O=h,Y=d,l>=0?(y=c,M=v,A=u,P=m,L=x,D=g,W=f,B=_):(y=v,M=c,A=m,P=u,L=g,D=x,W=_,B=f)):w>=E?(T=c,k=u,O=x,Y=f,c>=0?(y=v,M=l,A=m,P=p,L=g,D=h,W=_,B=d):(y=l,M=v,A=p,P=m,L=h,D=g,W=d,B=_)):(T=v,k=m,O=g,Y=_,v>=0?(y=l,M=c,A=p,P=u,L=h,D=x,W=d,B=f):(y=c,M=l,A=u,P=p,L=x,D=h,W=f,B=d)),T===0)return null;const H=y/T,J=M/T,ne=1/T,z=A-H*k,V=P-J*k,F=L-H*O,R=D-J*O,U=W-H*Y,X=B-J*Y,j=U*R-X*F,ue=z*X-V*U,Re=F*V-R*z;if(r){if(j<0||ue<0||Re<0)return null}else if((j<0||ue<0||Re<0)&&(j>0||ue>0||Re>0))return null;const Ae=j+ue+Re;if(Ae===0)return null;const re=ne*(j*k+ue*O+Re*Y);return(Ae>0?re<0:re>0)?null:this.at(re/Ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class es extends mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _g=new je,Wr=new hp,pl=new Na,xg=new q,ml=new q,gl=new q,vl=new q,Qu=new q,_l=new q,yg=new q,xl=new q;class mt extends Kt{constructor(e=new ti,n=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){_l.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const v=a[l],p=s[l];v!==0&&(Qu.fromBufferAttribute(p,e),o?_l.addScaledVector(Qu,v):_l.addScaledVector(Qu.sub(n),v))}n.add(_l)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),Wr.copy(e.ray).recast(e.near),!(pl.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(pl,xg)===null||Wr.origin.distanceToSquared(xg)>(e.far-e.near)**2))&&(_g.copy(s).invert(),Wr.copy(e.ray).applyMatrix4(_g),!(i.boundingBox!==null&&Wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Wr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,v=s.attributes.uv1,p=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let h=0,x=u.length;h<x;h++){const g=u[h],d=o[g.materialIndex],f=Math.max(g.start,m.start),_=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let S=f,w=_;S<w;S+=3){const E=a.getX(S),y=a.getX(S+1),M=a.getX(S+2);r=yl(this,d,e,i,c,v,p,E,y,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const h=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=h,d=x;g<d;g+=3){const f=a.getX(g),_=a.getX(g+1),S=a.getX(g+2);r=yl(this,o,e,i,c,v,p,f,_,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let h=0,x=u.length;h<x;h++){const g=u[h],d=o[g.materialIndex],f=Math.max(g.start,m.start),_=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let S=f,w=_;S<w;S+=3){const E=S,y=S+1,M=S+2;r=yl(this,d,e,i,c,v,p,E,y,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const h=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=h,d=x;g<d;g+=3){const f=g,_=g+1,S=g+2;r=yl(this,o,e,i,c,v,p,f,_,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function gE(t,e,n,i,r,s,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===os,a),l===null)return null;xl.copy(a),xl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(xl);return c<n.near||c>n.far?null:{distance:c,point:xl.clone(),object:t}}function yl(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,ml),t.getVertexPosition(l,gl),t.getVertexPosition(c,vl);const v=gE(t,e,n,i,ml,gl,vl,yg);if(v){const p=new q;qn.getBarycoord(yg,ml,gl,vl,p),r&&(v.uv=qn.getInterpolatedAttribute(r,a,l,c,p,new Ue)),s&&(v.uv1=qn.getInterpolatedAttribute(s,a,l,c,p,new Ue)),o&&(v.normal=qn.getInterpolatedAttribute(o,a,l,c,p,new q),v.normal.dot(i.direction)>0&&v.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new q,materialIndex:0};qn.getNormal(ml,gl,vl,u.normal),v.face=u,v.barycoord=p}return v}class pp extends pn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=Ht,v=Ht,p,u){super(null,o,a,l,c,v,r,s,p,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sg extends ji{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new je,Mg=new je,Sl=[],Eg=new ds,vE=new je,Io=new mt,Uo=new Na;class tn extends mt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Sg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,vE)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),Eg.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Eg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Na),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bs),Uo.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Uo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),e.ray.intersectsSphere(Uo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bs),Mg.multiplyMatrices(i,bs),Io.matrixWorld=Mg,Io.raycast(e,Sl);for(let o=0,a=Sl.length;o<a;o++){const l=Sl[o];l.instanceId=s,l.object=this,n.push(l)}Sl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Sg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new pp(new Float32Array(r*this.count),r,this.count,rp,di));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xr=new Na,_E=new Ue(.5,.5),Ml=new q;class Aa{constructor(e=new Ei,n=new Ei,i=new Ei,r=new Ei,s=new Ei,o=new Ei){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=fi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],v=s[4],p=s[5],u=s[6],m=s[7],h=s[8],x=s[9],g=s[10],d=s[11],f=s[12],_=s[13],S=s[14],w=s[15];if(r[0].setComponents(c-o,m-v,d-h,w-f).normalize(),r[1].setComponents(c+o,m+v,d+h,w+f).normalize(),r[2].setComponents(c+a,m+p,d+x,w+_).normalize(),r[3].setComponents(c-a,m-p,d-x,w-_).normalize(),i)r[4].setComponents(l,u,g,S).normalize(),r[5].setComponents(c-l,m-u,d-g,w-S).normalize();else if(r[4].setComponents(c-l,m-u,d-g,w-S).normalize(),n===fi)r[5].setComponents(c+l,m+u,d+g,w+S).normalize();else if(n===wa)r[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){Xr.center.set(0,0,0);const n=_E.distanceTo(e.center);return Xr.radius=.7071067811865476+n,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Ml.x=r.normal.x>0?e.max.x:e.min.x,Ml.y=r.normal.y>0?e.max.y:e.min.y,Ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const wg=new je;class mp{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];wg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Aa),i[r].setFromProjectionMatrix(wg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Aa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new mp().copy(this)}}class hx extends pn{constructor(e=[],n=ao,i,r,s,o,a,l,c,v){super(e,n,i,r,s,o,a,l,c,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xE extends pn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class co extends pn{constructor(e,n,i=Pi,r,s,o,a=Ht,l=Ht,c,v=Pr,p=1){if(v!==Pr&&v!==_r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:p};super(u,r,s,o,a,l,v,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class px extends co{constructor(e,n=Pi,i=ao,r,s,o=Ht,a=Ht,l,c=Pr){const v={width:e,height:e,depth:1},p=[v,v,v,v,v,v];super(e,e,n,i,r,s,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class mx extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ei extends ti{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],v=[],p=[];let u=0,m=0;h("z","y","x",-1,-1,i,n,e,o,s,0),h("z","y","x",1,-1,i,n,-e,o,s,1),h("x","z","y",1,1,e,i,n,r,o,2),h("x","z","y",1,-1,e,i,-n,r,o,3),h("x","y","z",1,-1,e,n,i,r,s,4),h("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(p,2));function h(x,g,d,f,_,S,w,E,y,M,T){const A=S/y,P=w/M,k=S/2,L=w/2,D=E/2,O=y+1,W=M+1;let B=0,Y=0;const H=new q;for(let J=0;J<W;J++){const ne=J*P-L;for(let z=0;z<O;z++){const V=z*A-k;H[x]=V*f,H[g]=ne*_,H[d]=D,c.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[d]=E>0?1:-1,v.push(H.x,H.y,H.z),p.push(z/y),p.push(1-J/M),B+=1}}for(let J=0;J<M;J++)for(let ne=0;ne<y;ne++){const z=u+ne+O*J,V=u+ne+O*(J+1),F=u+(ne+1)+O*(J+1),R=u+(ne+1)+O*J;l.push(z,V,R),l.push(V,F,R),Y+=6}a.addGroup(m,Y,T),m+=Y,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Dr extends ti{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const v=[],p=[],u=[],m=[];let h=0;const x=[],g=i/2;let d=0;f(),o===!1&&(e>0&&_(!0),n>0&&_(!1)),this.setIndex(v),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(m,2));function f(){const S=new q,w=new q;let E=0;const y=(n-e)/i;for(let M=0;M<=s;M++){const T=[],A=M/s,P=A*(n-e)+e;for(let k=0;k<=r;k++){const L=k/r,D=L*l+a,O=Math.sin(D),W=Math.cos(D);w.x=P*O,w.y=-A*i+g,w.z=P*W,p.push(w.x,w.y,w.z),S.set(O,y,W).normalize(),u.push(S.x,S.y,S.z),m.push(L,1-A),T.push(h++)}x.push(T)}for(let M=0;M<r;M++)for(let T=0;T<s;T++){const A=x[T][M],P=x[T+1][M],k=x[T+1][M+1],L=x[T][M+1];(e>0||T!==0)&&(v.push(A,P,L),E+=3),(n>0||T!==s-1)&&(v.push(P,k,L),E+=3)}c.addGroup(d,E,0),d+=E}function _(S){const w=h,E=new Ue,y=new q;let M=0;const T=S===!0?e:n,A=S===!0?1:-1;for(let k=1;k<=r;k++)p.push(0,g*A,0),u.push(0,A,0),m.push(.5,.5),h++;const P=h;for(let k=0;k<=r;k++){const D=k/r*l+a,O=Math.cos(D),W=Math.sin(D);y.x=T*W,y.y=g*A,y.z=T*O,p.push(y.x,y.y,y.z),u.push(0,A,0),E.x=O*.5+.5,E.y=W*.5*A+.5,m.push(E.x,E.y),h++}for(let k=0;k<r;k++){const L=w+k,D=P+k;S===!0?v.push(D,D+1,L):v.push(D+1,D,L),M+=3}c.addGroup(d,M,S===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends Dr{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ls(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ia extends ti{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),v(),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(s.slice(),3)),this.setAttribute("uv",new Nt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(f){const _=new q,S=new q,w=new q;for(let E=0;E<n.length;E+=3)m(n[E+0],_),m(n[E+1],S),m(n[E+2],w),l(_,S,w,f)}function l(f,_,S,w){const E=w+1,y=[];for(let M=0;M<=E;M++){y[M]=[];const T=f.clone().lerp(S,M/E),A=_.clone().lerp(S,M/E),P=E-M;for(let k=0;k<=P;k++)k===0&&M===E?y[M][k]=T:y[M][k]=T.clone().lerp(A,k/P)}for(let M=0;M<E;M++)for(let T=0;T<2*(E-M)-1;T++){const A=Math.floor(T/2);T%2===0?(u(y[M][A+1]),u(y[M+1][A]),u(y[M][A])):(u(y[M][A+1]),u(y[M+1][A+1]),u(y[M+1][A]))}}function c(f){const _=new q;for(let S=0;S<s.length;S+=3)_.x=s[S+0],_.y=s[S+1],_.z=s[S+2],_.normalize().multiplyScalar(f),s[S+0]=_.x,s[S+1]=_.y,s[S+2]=_.z}function v(){const f=new q;for(let _=0;_<s.length;_+=3){f.x=s[_+0],f.y=s[_+1],f.z=s[_+2];const S=g(f)/2/Math.PI+.5,w=d(f)/Math.PI+.5;o.push(S,1-w)}h(),p()}function p(){for(let f=0;f<o.length;f+=6){const _=o[f+0],S=o[f+2],w=o[f+4],E=Math.max(_,S,w),y=Math.min(_,S,w);E>.9&&y<.1&&(_<.2&&(o[f+0]+=1),S<.2&&(o[f+2]+=1),w<.2&&(o[f+4]+=1))}}function u(f){s.push(f.x,f.y,f.z)}function m(f,_){const S=f*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function h(){const f=new q,_=new q,S=new q,w=new q,E=new Ue,y=new Ue,M=new Ue;for(let T=0,A=0;T<s.length;T+=9,A+=6){f.set(s[T+0],s[T+1],s[T+2]),_.set(s[T+3],s[T+4],s[T+5]),S.set(s[T+6],s[T+7],s[T+8]),E.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),w.copy(f).add(_).add(S).divideScalar(3);const P=g(w);x(E,A+0,f,P),x(y,A+2,_,P),x(M,A+4,S,P)}}function x(f,_,S,w){w<0&&f.x===1&&(o[_]=f.x-1),S.x===0&&S.z===0&&(o[_]=w/2/Math.PI+.5)}function g(f){return Math.atan2(f.z,-f.x)}function d(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.vertices,e.indices,e.radius,e.detail)}}class gp extends Ia{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new gp(e.radius,e.detail)}}class vp extends Ia{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new vp(e.radius,e.detail)}}class _p extends Ia{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new _p(e.radius,e.detail)}}class Qi extends ti{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,v=l+1,p=e/a,u=n/l,m=[],h=[],x=[],g=[];for(let d=0;d<v;d++){const f=d*u-o;for(let _=0;_<c;_++){const S=_*p-s;h.push(S,-f,0),x.push(0,0,1),g.push(_/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let f=0;f<a;f++){const _=f+c*d,S=f+c*(d+1),w=f+1+c*(d+1),E=f+1+c*d;m.push(_,S,E),m.push(S,w,E)}this.setIndex(m),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.width,e.height,e.widthSegments,e.heightSegments)}}class xp extends ti{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],v=[];let p=e;const u=(n-e)/r,m=new q,h=new Ue;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){const d=s+g/i*o;m.x=p*Math.cos(d),m.y=p*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),h.x=(m.x/n+1)/2,h.y=(m.y/n+1)/2,v.push(h.x,h.y)}p+=u}for(let x=0;x<r;x++){const g=x*(i+1);for(let d=0;d<i;d++){const f=d+g,_=f,S=f+i+1,w=f+i+2,E=f+1;a.push(_,S,E),a.push(S,w,E)}}this.setIndex(a),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class go extends ti{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const v=[],p=new q,u=new q,m=[],h=[],x=[],g=[];for(let d=0;d<=i;d++){const f=[],_=d/i,S=o+_*a,w=e*Math.cos(S),E=Math.sqrt(e*e-w*w);let y=0;d===0&&o===0?y=.5/n:d===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){const T=M/n,A=r+T*s;p.x=-E*Math.cos(A),p.y=w,p.z=E*Math.sin(A),h.push(p.x,p.y,p.z),u.copy(p).normalize(),x.push(u.x,u.y,u.z),g.push(T+y,1-_),f.push(c++)}v.push(f)}for(let d=0;d<i;d++)for(let f=0;f<n;f++){const _=v[d][f+1],S=v[d][f],w=v[d+1][f],E=v[d+1][f+1];(d!==0||o>0)&&m.push(_,S,E),(d!==i-1||l<Math.PI)&&m.push(S,w,E)}this.setIndex(m),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function uo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(Tg(r))r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Tg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function xn(t){const e={};for(let n=0;n<t.length;n++){const i=uo(t[n]);for(const r in i)e[r]=i[r]}return e}function Tg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function yE(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function gx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const SE={clone:uo,merge:xn};var ME=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,EE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nr extends mo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ME,this.fragmentShader=EE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=yE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ue().fromArray(r.value);break;case"v3":this.uniforms[i].value=new q().fromArray(r.value);break;case"v4":this.uniforms[i].value=new At().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[i].value=new je().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class wE extends Nr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nt extends mo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$f,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=ep,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class TE extends mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class AE extends mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class yp extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class bE extends yp{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const ed=new je,Ag=new q,bg=new q;class vx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Ag.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ag),bg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(bg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ed,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===wa||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),n.multiply(ed)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const El=new q,wl=new vi,xi=new q;class _x extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(El,wl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,wl,xi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(El,wl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,wl,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const lr=new q,Cg=new Ue,Rg=new Ue;class ui extends _x{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,n){return this.getViewBounds(e,Cg,Rg),n.subVectors(Rg,Cg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(na*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class CE extends vx{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}}class RE extends yp{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new CE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Kc extends _x{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=v*this.view.offsetY,l=a-v*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class PE extends vx{constructor(){super(new Kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class LE extends yp{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new PE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Cs=-90,Rs=1;class jf extends Kt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ui(Cs,Rs,e,n);r.layers=this.layers,this.add(r);const s=new ui(Cs,Rs,e,n);s.layers=this.layers,this.add(s);const o=new ui(Cs,Rs,e,n);o.layers=this.layers,this.add(o);const a=new ui(Cs,Rs,e,n);a.layers=this.layers,this.add(a);const l=new ui(Cs,Rs,e,n);l.layers=this.layers,this.add(l);const c=new ui(Cs,Rs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,v]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,v),e.setRenderTarget(p,u,m),e.xr.enabled=h,i.texture.needsPMREMUpdate=!0}}class DE extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Pg=new je;class NE{constructor(e,n,i=0,r=1/0){this.ray=new hp(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new fp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):rt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Pg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pg),this}intersectObject(e,n=!0,i=[]){return qf(e,this,i,n),i.sort(Lg),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)qf(e[r],this,i,n);return i.sort(Lg),i}}function Lg(t,e){return t.distance-e.distance}function qf(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let o=0,a=s.length;o<a;o++)qf(s[o],e,n,!0)}}class Dg{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ze(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class IE extends Fr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Ng(t,e,n,i){const r=UE(i);switch(n){case Q_:return t*e;case rp:return t*e/r.components*r.byteLength;case sp:return t*e/r.components*r.byteLength;case as:return t*e*2/r.components*r.byteLength;case op:return t*e*2/r.components*r.byteLength;case ex:return t*e*3/r.components*r.byteLength;case Ai:return t*e*4/r.components*r.byteLength;case ap:return t*e*4/r.components*r.byteLength;case $l:case Yl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case jl:case ql:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case vf:case xf:return Math.max(t,16)*Math.max(e,8)/4;case gf:case _f:return Math.max(t,8)*Math.max(e,8)/2;case yf:case Sf:case Ef:case wf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Mf:case wc:case Tf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Af:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case bf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Cf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Rf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Pf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Lf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Df:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Nf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case If:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Uf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case kf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ff:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Of:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case zf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Bf:case Gf:case Hf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Vf:case Wf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Tc:case Xf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function UE(t){switch(t){case Fn:case q_:return{byteLength:1,components:1};case Ea:case Z_:case Li:return{byteLength:2,components:1};case np:case ip:return{byteLength:2,components:4};case Pi:case tp:case di:return{byteLength:4,components:1};case K_:case J_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qh}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function kE(t){const e=new WeakMap;function n(a,l){const c=a.array,v=a.usage,p=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,v),a.onUploadCallback();let m;if(c instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=t.SHORT;else if(c instanceof Uint32Array)m=t.UNSIGNED_INT;else if(c instanceof Int32Array)m=t.INT;else if(c instanceof Int8Array)m=t.BYTE;else if(c instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){const v=l.array,p=l.updateRanges;if(t.bindBuffer(c,a),p.length===0)t.bufferSubData(c,0,v);else{p.sort((m,h)=>m.start-h.start);let u=0;for(let m=1;m<p.length;m++){const h=p[u],x=p[m];x.start<=h.start+h.count+1?h.count=Math.max(h.count,x.start+x.count-h.start):(++u,p[u]=x)}p.length=u+1;for(let m=0,h=p.length;m<h;m++){const x=p[m];t.bufferSubData(c,x.start*v.BYTES_PER_ELEMENT,v,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const v=e.get(a);(!v||v.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var FE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OE=`#ifdef USE_ALPHAHASH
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
#endif`,zE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VE=`#ifdef USE_AOMAP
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
#endif`,WE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XE=`#ifdef USE_BATCHING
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
#endif`,$E=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZE=`#ifdef USE_IRIDESCENCE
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
#endif`,KE=`#ifdef USE_BUMPMAP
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
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ew=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ow=`#define PI 3.141592653589793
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
} // validated`,aw=`vec3 transformedNormal = objectNormal;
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
#endif`,lw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fw="gl_FragColor = linearToOutputTexel( gl_FragColor );",hw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pw=`#ifdef USE_ENVMAP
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
#endif`,mw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gw=`#ifdef USE_ENVMAP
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
#endif`,vw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_w=`#ifdef USE_ENVMAP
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
#endif`,xw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ew=`#ifdef USE_GRADIENTMAP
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
}`,ww=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Aw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cw=`#ifdef USE_ENVMAP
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
#endif`,Rw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nw=`PhysicalMaterial material;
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
#endif`,Iw=`uniform sampler2D dfgLUT;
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
}`,Uw=`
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
#endif`,kw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ow=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ww=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$w=`#if defined( USE_POINTS_UV )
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
#endif`,Yw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jw=`#ifdef USE_MORPHTARGETS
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
#endif`,Qw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sT=`#ifdef USE_NORMALMAP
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
#endif`,oT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_T=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ST=`float getShadowMask() {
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
}`,MT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ET=`#ifdef USE_SKINNING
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
#endif`,wT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TT=`#ifdef USE_SKINNING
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
#endif`,AT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PT=`#ifdef USE_TRANSMISSION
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
#endif`,LT=`#ifdef USE_TRANSMISSION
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
#endif`,DT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FT=`uniform sampler2D t2D;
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
}`,OT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zT=`uniform float backgroundBlurriness;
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
}`,BT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HT=`#include <common>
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
}`,VT=`#if DEPTH_PACKING == 3200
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
}`,WT=`#define DISTANCE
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
}`,XT=`#define DISTANCE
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
}`,$T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jT=`uniform float scale;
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
}`,qT=`uniform vec3 diffuse;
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
}`,ZT=`#include <common>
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
}`,KT=`uniform vec3 diffuse;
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
}`,JT=`#define LAMBERT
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
}`,QT=`#define LAMBERT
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
}`,eA=`#define MATCAP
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
}`,tA=`#define MATCAP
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
}`,nA=`#define NORMAL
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
}`,iA=`#define NORMAL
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
}`,rA=`#define PHONG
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
}`,sA=`#define PHONG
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
}`,oA=`#define STANDARD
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
}`,aA=`#define STANDARD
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
}`,lA=`#define TOON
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
}`,cA=`#define TOON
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
}`,uA=`uniform float size;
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
}`,dA=`uniform vec3 diffuse;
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
}`,fA=`#include <common>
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
}`,hA=`uniform vec3 color;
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
}`,pA=`uniform float rotation;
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
}`,mA=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:FE,alphahash_pars_fragment:OE,alphamap_fragment:zE,alphamap_pars_fragment:BE,alphatest_fragment:GE,alphatest_pars_fragment:HE,aomap_fragment:VE,aomap_pars_fragment:WE,batching_pars_vertex:XE,batching_vertex:$E,begin_vertex:YE,beginnormal_vertex:jE,bsdfs:qE,iridescence_fragment:ZE,bumpmap_pars_fragment:KE,clipping_planes_fragment:JE,clipping_planes_pars_fragment:QE,clipping_planes_pars_vertex:ew,clipping_planes_vertex:tw,color_fragment:nw,color_pars_fragment:iw,color_pars_vertex:rw,color_vertex:sw,common:ow,defaultnormal_vertex:aw,displacementmap_pars_vertex:lw,displacementmap_vertex:cw,emissivemap_fragment:uw,emissivemap_pars_fragment:dw,colorspace_fragment:fw,colorspace_pars_fragment:hw,envmap_fragment:pw,envmap_common_pars_fragment:mw,envmap_pars_fragment:gw,envmap_pars_vertex:vw,envmap_physical_pars_fragment:Cw,envmap_vertex:_w,fog_vertex:xw,fog_pars_vertex:yw,fog_fragment:Sw,fog_pars_fragment:Mw,gradientmap_pars_fragment:Ew,lightmap_pars_fragment:ww,lights_lambert_fragment:Tw,lights_lambert_pars_fragment:Aw,lights_pars_begin:bw,lights_toon_fragment:Rw,lights_toon_pars_fragment:Pw,lights_phong_fragment:Lw,lights_phong_pars_fragment:Dw,lights_physical_fragment:Nw,lights_physical_pars_fragment:Iw,lights_fragment_begin:Uw,lights_fragment_maps:kw,lights_fragment_end:Fw,lightprobes_pars_fragment:Ow,logdepthbuf_fragment:zw,logdepthbuf_pars_fragment:Bw,logdepthbuf_pars_vertex:Gw,logdepthbuf_vertex:Hw,map_fragment:Vw,map_pars_fragment:Ww,map_particle_fragment:Xw,map_particle_pars_fragment:$w,metalnessmap_fragment:Yw,metalnessmap_pars_fragment:jw,morphinstance_vertex:qw,morphcolor_vertex:Zw,morphnormal_vertex:Kw,morphtarget_pars_vertex:Jw,morphtarget_vertex:Qw,normal_fragment_begin:eT,normal_fragment_maps:tT,normal_pars_fragment:nT,normal_pars_vertex:iT,normal_vertex:rT,normalmap_pars_fragment:sT,clearcoat_normal_fragment_begin:oT,clearcoat_normal_fragment_maps:aT,clearcoat_pars_fragment:lT,iridescence_pars_fragment:cT,opaque_fragment:uT,packing:dT,premultiplied_alpha_fragment:fT,project_vertex:hT,dithering_fragment:pT,dithering_pars_fragment:mT,roughnessmap_fragment:gT,roughnessmap_pars_fragment:vT,shadowmap_pars_fragment:_T,shadowmap_pars_vertex:xT,shadowmap_vertex:yT,shadowmask_pars_fragment:ST,skinbase_vertex:MT,skinning_pars_vertex:ET,skinning_vertex:wT,skinnormal_vertex:TT,specularmap_fragment:AT,specularmap_pars_fragment:bT,tonemapping_fragment:CT,tonemapping_pars_fragment:RT,transmission_fragment:PT,transmission_pars_fragment:LT,uv_pars_fragment:DT,uv_pars_vertex:NT,uv_vertex:IT,worldpos_vertex:UT,background_vert:kT,background_frag:FT,backgroundCube_vert:OT,backgroundCube_frag:zT,cube_vert:BT,cube_frag:GT,depth_vert:HT,depth_frag:VT,distance_vert:WT,distance_frag:XT,equirect_vert:$T,equirect_frag:YT,linedashed_vert:jT,linedashed_frag:qT,meshbasic_vert:ZT,meshbasic_frag:KT,meshlambert_vert:JT,meshlambert_frag:QT,meshmatcap_vert:eA,meshmatcap_frag:tA,meshnormal_vert:nA,meshnormal_frag:iA,meshphong_vert:rA,meshphong_frag:sA,meshphysical_vert:oA,meshphysical_frag:aA,meshtoon_vert:lA,meshtoon_frag:cA,points_vert:uA,points_frag:dA,shadow_vert:fA,shadow_frag:hA,sprite_vert:pA,sprite_frag:mA},Te={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},wi={basic:{uniforms:xn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:xn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:xn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:xn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:xn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new He(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:xn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:xn([Te.points,Te.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:xn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:xn([Te.common,Te.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:xn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:xn([Te.sprite,Te.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:xn([Te.common,Te.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:xn([Te.lights,Te.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};wi.physical={uniforms:xn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Tl={r:0,b:0,g:0},gA=new je,yx=new Ge;yx.set(-1,0,0,0,1,0,0,0,1);function vA(t,e,n,i,r,s){const o=new He(0);let a=r===!0?0:1,l,c,v=null,p=0,u=null;function m(f){let _=f.isScene===!0?f.background:null;if(_&&_.isTexture){const S=f.backgroundBlurriness>0;_=e.get(_,S)}return _}function h(f){let _=!1;const S=m(f);S===null?g(o,a):S&&S.isColor&&(g(S,1),_=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(f,_){const S=m(_);S&&S.isCubeTexture?(c===void 0&&(c=new mt(new ei(1,1,1),new Nr({name:"BackgroundCubeMaterial",uniforms:uo(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gA.makeRotationFromEuler(_.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yx),c.material.toneMapped=et.getTransfer(S.colorSpace)!==ft,(v!==S||p!==S.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,v=S,p=S.version,u=t.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new mt(new Qi(2,2),new Nr({name:"BackgroundMaterial",uniforms:uo(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=et.getTransfer(S.colorSpace)!==ft,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(v!==S||p!==S.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,v=S,p=S.version,u=t.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}function g(f,_){f.getRGB(Tl,gx(t)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,_,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(f,_=1){o.set(f),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(f){a=f,g(o,a)},render:h,addToRenderList:x,dispose:d}}function _A(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(P,k,L,D,O){let W=!1;const B=p(P,D,L,k);s!==B&&(s=B,c(s.object)),W=m(P,D,L,O),W&&h(P,D,L,O),O!==null&&e.update(O,t.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(P,k,L,D),O!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return t.createVertexArray()}function c(P){return t.bindVertexArray(P)}function v(P){return t.deleteVertexArray(P)}function p(P,k,L,D){const O=D.wireframe===!0;let W=i[k.id];W===void 0&&(W={},i[k.id]=W);const B=P.isInstancedMesh===!0?P.id:0;let Y=W[B];Y===void 0&&(Y={},W[B]=Y);let H=Y[L.id];H===void 0&&(H={},Y[L.id]=H);let J=H[O];return J===void 0&&(J=u(l()),H[O]=J),J}function u(P){const k=[],L=[],D=[];for(let O=0;O<n;O++)k[O]=0,L[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:D,object:P,attributes:{},index:null}}function m(P,k,L,D){const O=s.attributes,W=k.attributes;let B=0;const Y=L.getAttributes();for(const H in Y)if(Y[H].location>=0){const ne=O[H];let z=W[H];if(z===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(z=P.instanceColor)),ne===void 0||ne.attribute!==z||z&&ne.data!==z.data)return!0;B++}return s.attributesNum!==B||s.index!==D}function h(P,k,L,D){const O={},W=k.attributes;let B=0;const Y=L.getAttributes();for(const H in Y)if(Y[H].location>=0){let ne=W[H];ne===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor));const z={};z.attribute=ne,ne&&ne.data&&(z.data=ne.data),O[H]=z,B++}s.attributes=O,s.attributesNum=B,s.index=D}function x(){const P=s.newAttributes;for(let k=0,L=P.length;k<L;k++)P[k]=0}function g(P){d(P,0)}function d(P,k){const L=s.newAttributes,D=s.enabledAttributes,O=s.attributeDivisors;L[P]=1,D[P]===0&&(t.enableVertexAttribArray(P),D[P]=1),O[P]!==k&&(t.vertexAttribDivisor(P,k),O[P]=k)}function f(){const P=s.newAttributes,k=s.enabledAttributes;for(let L=0,D=k.length;L<D;L++)k[L]!==P[L]&&(t.disableVertexAttribArray(L),k[L]=0)}function _(P,k,L,D,O,W,B){B===!0?t.vertexAttribIPointer(P,k,L,O,W):t.vertexAttribPointer(P,k,L,D,O,W)}function S(P,k,L,D){x();const O=D.attributes,W=L.getAttributes(),B=k.defaultAttributeValues;for(const Y in W){const H=W[Y];if(H.location>=0){let J=O[Y];if(J===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){const ne=J.normalized,z=J.itemSize,V=e.get(J);if(V===void 0)continue;const F=V.buffer,R=V.type,U=V.bytesPerElement,X=R===t.INT||R===t.UNSIGNED_INT||J.gpuType===tp;if(J.isInterleavedBufferAttribute){const j=J.data,ue=j.isInterleavedBuffer===!0?j.stride:j.itemSize,Re=J.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let Ae=0;Ae<H.locationSize;Ae++)d(H.location+Ae,j.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ae=0;Ae<H.locationSize;Ae++)g(H.location+Ae);t.bindBuffer(t.ARRAY_BUFFER,F);for(let Ae=0;Ae<H.locationSize;Ae++)_(H.location+Ae,z/H.locationSize,R,ne,ue*U,(Re+z/H.locationSize*Ae)*U,X)}else{if(J.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)d(H.location+j,J.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let j=0;j<H.locationSize;j++)g(H.location+j);t.bindBuffer(t.ARRAY_BUFFER,F);for(let j=0;j<H.locationSize;j++)_(H.location+j,z/H.locationSize,R,ne,z*U,z/H.locationSize*j*U,X)}}else if(B!==void 0){const ne=B[Y];if(ne!==void 0)switch(ne.length){case 2:t.vertexAttrib2fv(H.location,ne);break;case 3:t.vertexAttrib3fv(H.location,ne);break;case 4:t.vertexAttrib4fv(H.location,ne);break;default:t.vertexAttrib1fv(H.location,ne)}}}}f()}function w(){T();for(const P in i){const k=i[P];for(const L in k){const D=k[L];for(const O in D){const W=D[O];for(const B in W)v(W[B].object),delete W[B];delete D[O]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;const k=i[P.id];for(const L in k){const D=k[L];for(const O in D){const W=D[O];for(const B in W)v(W[B].object),delete W[B];delete D[O]}}delete i[P.id]}function y(P){for(const k in i){const L=i[k];for(const D in L){const O=L[D];if(O[P.id]===void 0)continue;const W=O[P.id];for(const B in W)v(W[B].object),delete W[B];delete O[P.id]}}}function M(P){for(const k in i){const L=i[k],D=P.isInstancedMesh===!0?P.id:0,O=L[D];if(O!==void 0){for(const W in O){const B=O[W];for(const Y in B)v(B[Y].object),delete B[Y];delete O[W]}delete L[D],Object.keys(L).length===0&&delete i[k]}}}function T(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:f}}function xA(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,v){v!==0&&(t.drawArraysInstanced(i,l,c,v),n.update(c,i,v))}function a(l,c,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,v);let u=0;for(let m=0;m<v;m++)u+=c[m];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function yA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==Ai&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const M=y===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Fn&&y!==di&&!M&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const v=l(c);v!==c&&(ze("WebGLRenderer:",c,"not supported, using",v,"instead."),c=v);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),h=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),f=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:h,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:f,maxVaryings:_,maxFragmentUniforms:S,maxSamples:w,samples:E}}function SA(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Ei,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const m=p.length!==0||u||i!==0||r;return r=u,i=p.length,m},this.beginShadows=function(){s=!0,v(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,u){n=v(p,u,0)},this.setState=function(p,u,m){const h=p.clippingPlanes,x=p.clipIntersection,g=p.clipShadows,d=t.get(p);if(!r||h===null||h.length===0||s&&!g)s?v(null):c();else{const f=s?0:i,_=f*4;let S=d.clippingState||null;l.value=S,S=v(h,u,_,m);for(let w=0;w!==_;++w)S[w]=n[w];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=f}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function v(p,u,m,h){const x=p!==null?p.length:0;let g=null;if(x!==0){if(g=l.value,h!==!0||g===null){const d=m+x*4,f=u.matrixWorldInverse;a.getNormalMatrix(f),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,S=m;_!==x;++_,S+=4)o.copy(p[_]).applyMatrix4(f,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}class Sp extends mi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new hx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ei(5,5,5),s=new Nr({name:"CubemapFromEquirect",uniforms:uo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Js});s.uniforms.tEquirect.value=n;const o=new mt(r,s),a=n.minFilter;return n.minFilter===vr&&(n.minFilter=Cn),new jf(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Ig=256,MA=3,EA=20,Sx=256,Mx=16,wA=3,TA=new q,AA=new He;class Lc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jf(1,10,null),this._boxMesh=new mt(new ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=TA}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),v=this._getSourceTarget(!0);n>0&&(v.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,h=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(AA));const g=new jf(i,r,v);return g.position.copy(a),g.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=h,e.background=x,n>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Ig,ox(e))}_fromTexture(e,n){e.mapping===ao||e.mapping===Ma?this._setSize(e.image.length===0?Ig:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Ug(e,!1,!1),i=Math.log2(e)-MA;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ug(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ao||e.mapping===Ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bA(),this._integrationMaterial=CA());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Mx);for(let o=0;o<=i;o++){const a=Lc.lodToRoughness(o,i);if(o>i-wA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(Sx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=RA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Ug(t,e,n){return new Sp(t,{minFilter:vr,generateMipmaps:e,type:Li,colorSpace:Ac,depthBuffer:n})}function Ua(t,e,n){return new Nr({name:t,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:n,side:Nn,blending:Js,depthTest:!1,depthWrite:!1})}function bA(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sx}u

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
	`)}function CA(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mx}},`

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
	`)}function RA(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${EA}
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
	`)}function kg(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fg(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function PA(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,m=!1){return u==null?null:m?o(u):s(u)}function s(u){if(u&&u.isTexture){const m=u.mapping;if(m===Ru||m===Pu)if(e.has(u)){const h=e.get(u).texture;return a(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const x=new Sp(h.height);return x.fromEquirectangularTexture(t,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const m=u.mapping,h=m===Ru||m===Pu,x=m===ao||m===Ma;if(h||x){let g=n.get(u);const d=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new Lc(t)),g=h?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{const f=u.image;return h&&f&&f.height>0||x&&f&&l(f)?(i===null&&(i=new Lc(t)),g=h?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",v),g.texture):null}}}return u}function a(u,m){return m===Ru?u.mapping=ao:m===Pu&&(u.mapping=Ma),u}function l(u){let m=0;const h=6;for(let x=0;x<h;x++)u[x]!==void 0&&m++;return m===h}function c(u){const m=u.target;m.removeEventListener("dispose",c);const h=e.get(m);h!==void 0&&(e.delete(m),h.dispose())}function v(u){const m=u.target;m.removeEventListener("dispose",v);const h=n.get(m);h!==void 0&&(n.delete(m),h.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function LA(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Zl("WebGLRenderer: "+i+" extension not supported."),r}}}function DA(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(h=>delete r[h]);function a(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id],o.unregister(h);const x=s.get(h);x&&(e.remove(x),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function c(h,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),n.memory.geometries++),x}function v(h){const x=h.attributes;for(const g in x)e.update(x[g],t.ARRAY_BUFFER)}function p(h){const x=h.index,g=h.attributes.position;let d=0;if(g===void 0)return;const f=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?ux:cx,S=new _(Math.ceil(f/3)*6,1),w=S.array;if(x!==null){const y=x.array;d=x.version;for(let M=0,T=0;M<f;M+=3){const A=y[M+0],P=y[M+1],k=y[M+2];w[T++]=A,w[T++]=P,w[T++]=P,w[T++]=k,w[T++]=k,w[T++]=A}}else{d=g.version;for(let y=0,M=0;y<f;y+=3){const T=y+0,A=y+1,P=y+2;w[M++]=T,w[M++]=A,w[M++]=A,w[M++]=P,w[M++]=P,w[M++]=T}}S.version=d;const E=s.get(h);E&&e.remove(E),s.set(h,S)}function u(h){const x=s.get(h);if(x){const g=h.index;g!==null&&x.version<g.version&&p(h)}else p(h);return s.get(h)}function m(){for(const h in r){const x=r[h].deref();x!==void 0&&l(x)}}return{get:c,update:v,getWireframeAttribute:u,dispose:m}}function NA(t,e,n){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,u){t.drawElements(i,u,s,p*o),n.update(u,i,1)}function c(p,u,m){m!==0&&(t.drawElementsInstanced(i,u,s,p*o,m),n.update(u,i,m))}function v(p,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,p,0,m);let x=0;for(let g=0;g<m;g++)x+=u[g];n.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=v}function IA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function UA(t,e,n){const i=new WeakMap,r=new At;function s(o,a,l){const c=o.morphTargetInfluences,v=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=v!==void 0?v.length:0;let u=i.get(a);if(u===void 0||u.count!==p){let A=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var m=A;u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let S=0;h===!0&&(S=1),x===!0&&(S=2),g===!0&&(S=3);let w=a.attributes.position.count*S,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const y=new Float32Array(w*E*4*p),M=new ax(y,w,E,p);M.type=di,M.needsUpdate=!0;const T=S*4;for(let P=0;P<p;P++){const k=d[P],L=f[P],D=_[P],O=w*E*4*P;for(let W=0;W<k.count;W++){const B=W*T;h===!0&&(r.fromBufferAttribute(k,W),y[O+B+0]=r.x,y[O+B+1]=r.y,y[O+B+2]=r.z,y[O+B+3]=0),x===!0&&(r.fromBufferAttribute(L,W),y[O+B+4]=r.x,y[O+B+5]=r.y,y[O+B+6]=r.z,y[O+B+7]=0),g===!0&&(r.fromBufferAttribute(D,W),y[O+B+8]=r.x,y[O+B+9]=r.y,y[O+B+10]=r.z,y[O+B+11]=D.itemSize===4?r.w:1)}}u={count:p,texture:M,size:new Ue(w,E)},i.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const x=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function kA(t,e,n,i,r){let s=new WeakMap;function o(c){const v=r.render.frame,p=c.geometry,u=e.get(c,p);if(s.get(u)!==v&&(e.update(u),s.set(u,v)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==v&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,v))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==v&&(m.update(),s.set(m,v))}return u}function a(){s=new WeakMap}function l(c){const v=c.target;v.removeEventListener("dispose",l),i.releaseStatesOfObject(v),n.remove(v.instanceMatrix),v.instanceColor!==null&&n.remove(v.instanceColor)}return{update:o,dispose:a}}const FA={[G_]:"LINEAR_TONE_MAPPING",[H_]:"REINHARD_TONE_MAPPING",[V_]:"CINEON_TONE_MAPPING",[W_]:"ACES_FILMIC_TONE_MAPPING",[$_]:"AGX_TONE_MAPPING",[Y_]:"NEUTRAL_TONE_MAPPING",[X_]:"CUSTOM_TONE_MAPPING"};function OA(t,e,n,i,r,s){const o=new mi(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const v=new ti;v.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const p=new wE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new mt(v,p),m=new Kc(-1,1,1,-1,0,1);let h=null,x=null,g=!1,d,f=null,_=[],S=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let y=0;y<_.length;y++){const M=_[y];M.setSize&&M.setSize(w,E)}},this.setEffects=function(w){_=w,S=_.length>0&&_[0].isRenderPass===!0;const E=o.width,y=o.height;_.length>0&&a===null&&(a=new mi(E,y,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new mi(E,y,{type:Li,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&_.some(T=>T.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new co(E,y),s===!0&&(c.format=_r,c.type=lo)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let T=0;T<_.length;T++){const A=_[T];A.setSize&&A.setSize(E,y),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,E){if(g||w.toneMapping===$i&&_.length===0)return!1;if(f=E,E!==null){const y=E.width,M=E.height;(o.width!==y||o.height!==M)&&this.setSize(y,M)}return S===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=$i,!0},this.hasRenderPass=function(){return S},this.end=function(w,E){w.toneMapping=d,g=!0;let y=o,M=a;for(let T=0;T<_.length;T++){const A=_[T];A.enabled!==!1&&(A.render(w,M,y,E),A.needsSwap!==!1&&(y=M,M=M===a?l:a))}if(h!==w.outputColorSpace||x!==w.toneMapping){h=w.outputColorSpace,x=w.toneMapping,p.defines={},et.getTransfer(h)===ft&&(p.defines.SRGB_TRANSFER="");const T=FA[x];T&&(p.defines[T]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(f),w.render(u,m),f=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),v.dispose(),p.dispose()}}const Ex=new pn,wx=new co(1,1),Tx=new px(1),Ax=new ax,bx=new Q1,Cx=new hx,Og=[],zg=[],Bg=new Float32Array(16),Gg=new Float32Array(9),Hg=new Float32Array(4);function vo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Og[r];if(s===void 0&&(s=new Float32Array(r),Og[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Vt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Wt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Jc(t,e){let n=zg[e];n===void 0&&(n=new Int32Array(e),zg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function zA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function BA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2fv(this.addr,e),Wt(n,e)}}function GA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Vt(n,e))return;t.uniform3fv(this.addr,e),Wt(n,e)}}function HA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4fv(this.addr,e),Wt(n,e)}}function VA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;Hg.set(i),t.uniformMatrix2fv(this.addr,!1,Hg),Wt(n,i)}}function WA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;Gg.set(i),t.uniformMatrix3fv(this.addr,!1,Gg),Wt(n,i)}}function XA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Vt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Wt(n,e)}else{if(Vt(n,i))return;Bg.set(i),t.uniformMatrix4fv(this.addr,!1,Bg),Wt(n,i)}}function $A(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function YA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2iv(this.addr,e),Wt(n,e)}}function jA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Vt(n,e))return;t.uniform3iv(this.addr,e),Wt(n,e)}}function qA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4iv(this.addr,e),Wt(n,e)}}function ZA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function KA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Vt(n,e))return;t.uniform2uiv(this.addr,e),Wt(n,e)}}function JA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Vt(n,e))return;t.uniform3uiv(this.addr,e),Wt(n,e)}}function QA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Vt(n,e))return;t.uniform4uiv(this.addr,e),Wt(n,e)}}function Qc(t){return t.version===0&&(t.compareFunction=ix,t.needsUpdate=!0),t}function eb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Qc(wx):s=Ex,n.setTexture2D(e||s,r)}function tb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||bx,r)}function nb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Qc(Tx):s=Cx,n.setTextureCube(e||s,r)}function ib(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ax,r)}function rb(t){switch(t){case 5126:return zA;case 35664:return BA;case 35665:return GA;case 35666:return HA;case 35674:return VA;case 35675:return WA;case 35676:return XA;case 5124:case 35670:return $A;case 35667:case 35671:return YA;case 35668:case 35672:return jA;case 35669:case 35673:return qA;case 5125:return ZA;case 36294:return KA;case 36295:return JA;case 36296:return QA;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return nb;case 36289:case 36303:case 36311:case 36292:return ib}}function sb(t,e){t.uniform1fv(this.addr,e)}function ob(t,e){const n=vo(e,this.size,2);t.uniform2fv(this.addr,n)}function ab(t,e){const n=vo(e,this.size,3);t.uniform3fv(this.addr,n)}function lb(t,e){const n=vo(e,this.size,4);t.uniform4fv(this.addr,n)}function cb(t,e){const n=vo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function ub(t,e){const n=vo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function db(t,e){const n=vo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function fb(t,e){t.uniform1iv(this.addr,e)}function hb(t,e){t.uniform2iv(this.addr,e)}function pb(t,e){t.uniform3iv(this.addr,e)}function mb(t,e){t.uniform4iv(this.addr,e)}function gb(t,e){t.uniform1uiv(this.addr,e)}function vb(t,e){t.uniform2uiv(this.addr,e)}function _b(t,e){t.uniform3uiv(this.addr,e)}function xb(t,e){t.uniform4uiv(this.addr,e)}function yb(t,e,n){const i=this.cache,r=e.length,s=Jc(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Qc(wx):o=Ex;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function Sb(t,e,n){const i=this.cache,r=e.length,s=Jc(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||bx,s[o])}function Mb(t,e,n){const i=this.cache,r=e.length,s=Jc(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Qc(Tx):o=Cx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function Eb(t,e,n){const i=this.cache,r=e.length,s=Jc(n,r);Vt(i,s)||(t.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Ax,s[o])}function wb(t){switch(t){case 5126:return sb;case 35664:return ob;case 35665:return ab;case 35666:return lb;case 35674:return cb;case 35675:return ub;case 35676:return db;case 5124:case 35670:return fb;case 35667:case 35671:return hb;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return vb;case 36295:return _b;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return Sb;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return Eb}}class Tb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=rb(n.type)}}class Ab{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=wb(n.type)}}class bb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const td=/(\w+)(\])?(\[|\.)?/g;function Vg(t,e){t.seq.push(e),t.map[e.id]=e}function Cb(t,e,n){const i=t.name,r=i.length;for(td.lastIndex=0;;){const s=td.exec(i),o=td.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Vg(n,c===void 0?new Tb(a,t,e):new Ab(a,t,e));break}else{let p=n.map[a];p===void 0&&(p=new bb(a),Vg(n,p)),n=p}}}class Kl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);Cb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Wg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Rb=37297;let Pb=0;function Lb(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Xg=new Ge;function Db(t){et._getMatrix(Xg,et.workingColorSpace,t);const e=`mat3( ${Xg.elements.map(n=>n.toFixed(4))} )`;switch(et.getTransfer(t)){case bc:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function $g(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+Lb(t.getShaderSource(e),a)}else return s}function Nb(t,e){const n=Db(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ib={[G_]:"Linear",[H_]:"Reinhard",[V_]:"Cineon",[W_]:"ACESFilmic",[$_]:"AgX",[Y_]:"Neutral",[X_]:"Custom"};function Ub(t,e){const n=Ib[e];return n===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Al=new q;function kb(){et.getLuminanceCoefficients(Al);const t=Al.x.toFixed(4),e=Al.y.toFixed(4),n=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function Ob(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function zb(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Vo(t){return t!==""}function Yg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zf(t){return t.replace(Bb,Gb)}function Gb(t,e){const n=Ye[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zf(n)}const Hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qg(t){return t.replace(Hb,Vb)}function Vb(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const Wb={[ea]:"SHADOWMAP_TYPE_PCF",[Ho]:"SHADOWMAP_TYPE_VSM"};function Xb(t){return Wb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $b={[Ma]:"ENVMAP_MODE_REFRACTION"};function Yb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":$b[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const jb={[ep]:"ENVMAP_BLENDING_MULTIPLY",[_1]:"ENVMAP_BLENDING_MIX",[x1]:"ENVMAP_BLENDING_ADD"};function qb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":jb[t.combine]||"ENVMAP_BLENDING_NONE"}function Zb(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=Xb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=Yb(n),p=qb(n),u=Fb(n),m=Ob(s),h=r.createProgram();let x,g,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Vo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Vo).join(`
`),g.length>0&&(g+=`
`)):(x=[Zg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+v:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),g=[Zg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+v:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==$i?"#define TONE_MAPPING":"",n.toneMapping!==$i?Ye.tonemapping_pars_fragment:"",n.toneMapping!==$i?Ub("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Nb("linearToOutputTexel",n.outputColorSpace),kb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Vo).join(`
`)),o=Zf(o),o=Yg(o,n),o=jg(o,n),a=Zf(a),a=Yg(a,n),a=jg(a,n),o=qg(o),a=qg(a),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",n.glslVersion===tg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===tg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const f=d+x+o,_=d+g+a,S=Wg(r,r.VERTEX_SHADER,f),w=Wg(r,r.FRAGMENT_SHADER,_);r.attachShader(h,S),r.attachShader(h,w),n.index0AttributeName!==void 0?r.bindAttribLocation(h,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(h,0,"position"),r.linkProgram(h);function E(A){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(h)||"",k=r.getShaderInfoLog(S)||"",L=r.getShaderInfoLog(w)||"",D=P.trim(),O=k.trim(),W=L.trim();let B=!0,Y=!0;if(r.getProgramParameter(h,r.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,h,S,w);else{const H=$g(r,S,"vertex"),J=$g(r,w,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(h,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+H+`
`+J)}else D!==""?ze("WebGLProgram: Program Info Log:",D):(O===""||W==="")&&(Y=!1);Y&&(A.diagnostics={runnable:B,programLog:D,vertexShader:{log:O,prefix:x},fragmentShader:{log:W,prefix:g}})}r.deleteShader(S),r.deleteShader(w),y=new Kl(r,h),M=zb(r,h)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(h,Rb)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Pb++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=S,this.fragmentShader=w,this}let Kb=0;class Jb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Qb(e),n.set(e,i)),i}}class Qb{constructor(e){this.id=Kb++,this.code=e,this.usedTimes=0}}function eC(t){return t===as||t===wc||t===Tc}function tC(t,e,n,i,r,s){const o=new fp,a=new Jb,l=new Set,c=[],v=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function h(y,M,T,A,P,k){const L=A.fog,D=P.geometry,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||O,W),Y=u[y.type];let H=i.precision;y.precision!==null&&(H=i.getMaxPrecision(y.precision),H!==y.precision&&ze("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));const J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=J!==void 0?J.length:0;let z=0;D.morphAttributes.position!==void 0&&(z=1),D.morphAttributes.normal!==void 0&&(z=2),D.morphAttributes.color!==void 0&&(z=3);let V,F,R,U;if(Y){const we=wi[Y];V=we.vertexShader,F=we.fragmentShader}else{V=y.vertexShader,F=y.fragmentShader;const we=a.getVertexShaderStage(y),dt=a.getFragmentShaderStage(y);a.update(y,we,dt),R=we.id,U=dt.id}const X=t.getRenderTarget(),j=t.state.buffers.depth.getReversed(),ue=P.isInstancedMesh===!0,Re=P.isBatchedMesh===!0,Ae=!!y.map,re=!!y.matcap,Ce=!!B,pe=Ce&&B.isPMREMTexture===!0,We=!!y.aoMap,ct=!!y.lightMap,_t=!!y.bumpMap&&y.wireframe===!1,tt=!!y.normalMap,Xt=!!y.displacementMap,It=!!y.emissiveMap,wn=!!y.metalnessMap,sn=!!y.roughnessMap,gn=y.anisotropy>0,Z=y.clearcoat>0,Vn=y.diffuseRoughness>0,St=y.dispersion>0,Mt=y.retroreflectivity>0,Ee=y.iridescence>0,Ot=y.sheen>0,Oe=y.transmission>0,Be=gn&&!!y.anisotropyMap,I=Z&&!!y.clearcoatMap,b=Z&&!!y.clearcoatNormalMap,ee=Z&&!!y.clearcoatRoughnessMap,de=Vn&&!!y.diffuseRoughnessMap,ce=Ee&&!!y.iridescenceMap,ge=Ee&&!!y.iridescenceThicknessMap,Se=Ot&&!!y.sheenColorMap,oe=Ot&&!!y.sheenRoughnessMap,ae=!!y.specularMap,_e=!!y.specularColorMap,G=!!y.specularIntensityMap,le=Oe&&!!y.transmissionMap,se=Oe&&!!y.thicknessMap,xe=!!y.gradientMap,me=!!y.alphaMap,ve=y.alphaTest>0,ke=!!y.alphaHash,$e=!!y.extensions;let he=$i;y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(he=t.toneMapping);const Fe=pe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Xe={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:F,defines:y.defines,customVertexShaderID:R,customFragmentShaderID:U,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:Re,batchingColor:Re&&P._colorsTexture!==null,instancing:ue,instancingColor:ue&&P.instanceColor!==null,instancingMorph:ue&&P.morphTexture!==null,outputColorSpace:X===null?t.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:re,envMap:Ce,envMapMode:Ce&&B.mapping,envMapPMREM:pe,envMapMaxLod:pe?Fe.length-1:null,envMapSize:pe?Fe[0].width:null,aoMap:We,lightMap:ct,bumpMap:_t,normalMap:tt,displacementMap:Xt,emissiveMap:It,normalMapObjectSpace:tt&&y.normalMapType===M1,normalMapTangentSpace:tt&&y.normalMapType===$f,packedNormalMap:tt&&y.normalMapType===$f&&eC(y.normalMap.format),metalnessMap:wn,roughnessMap:sn,anisotropy:gn,anisotropyMap:Be,clearcoat:Z,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:ee,diffuseRoughness:Vn,diffuseRoughnessMap:de,dispersion:St,retroreflection:Mt,iridescence:Ee,iridescenceMap:ce,iridescenceThicknessMap:ge,sheen:Ot,sheenColorMap:Se,sheenRoughnessMap:oe,specularMap:ae,specularColorMap:_e,specularIntensityMap:G,transmission:Oe,transmissionMap:le,thicknessMap:se,gradientMap:xe,opaque:y.transparent===!1&&y.blending===ta&&y.alphaToCoverage===!1,alphaMap:me,alphaTest:ve,alphaHash:ke,combine:y.combine,mapUv:Ae&&m(y.map.channel),aoMapUv:We&&m(y.aoMap.channel),lightMapUv:ct&&m(y.lightMap.channel),bumpMapUv:_t&&m(y.bumpMap.channel),normalMapUv:tt&&m(y.normalMap.channel),displacementMapUv:Xt&&m(y.displacementMap.channel),emissiveMapUv:It&&m(y.emissiveMap.channel),metalnessMapUv:wn&&m(y.metalnessMap.channel),roughnessMapUv:sn&&m(y.roughnessMap.channel),anisotropyMapUv:Be&&m(y.anisotropyMap.channel),clearcoatMapUv:I&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:oe&&m(y.sheenRoughnessMap.channel),specularMapUv:ae&&m(y.specularMap.channel),specularColorMapUv:_e&&m(y.specularColorMap.channel),specularIntensityMapUv:G&&m(y.specularIntensityMap.channel),transmissionMapUv:le&&m(y.transmissionMap.channel),thicknessMapUv:se&&m(y.thicknessMap.channel),alphaMapUv:me&&m(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(tt||gn),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Ae||me),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&tt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:j,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:z,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:k.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&T.length>0,shadowMapType:t.shadowMap.type,toneMapping:he,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&et.getTransfer(y.map.colorSpace)===ft,decodeVideoTextureEmissive:It&&y.emissiveMap.isVideoTexture===!0&&et.getTransfer(y.emissiveMap.colorSpace)===ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bi,flipSided:y.side===Nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function x(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const T in y.defines)M.push(T),M.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(g(M,y),d(M,y),M.push(t.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function d(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function f(y){const M=u[y.type];let T;if(M){const A=wi[M];T=SE.clone(A.uniforms)}else T=y.uniforms;return T}function _(y,M){let T=v.get(M);return T!==void 0?++T.usedTimes:(T=new Zb(t,M,y,r),c.push(T),v.set(M,T)),T}function S(y){if(--y.usedTimes===0){const M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),v.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function E(){a.dispose()}return{getParameters:h,getProgramCacheKey:x,getUniforms:f,acquireProgram:_,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:E}}function nC(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function iC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Kg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Jg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,h,x,g,d){let f=t[e];return f===void 0?(f={id:u.id,object:u,geometry:m,material:h,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:d},t[e]=f):(f.id=u.id,f.object=u,f.geometry=m,f.material=h,f.materialVariant=o(u),f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=d),e++,f}function l(u,m,h,x,g,d,f){f.reversedDepth===!0&&(g=-g);const _=a(u,m,h,x,g,d);h.transmission>0?i.push(_):h.transparent===!0?r.push(_):n.push(_)}function c(u,m,h,x,g,d){const f=a(u,m,h,x,g,d);h.transmission>0?i.unshift(f):h.transparent===!0?r.unshift(f):n.unshift(f)}function v(u,m){n.length>1&&n.sort(u||iC),i.length>1&&i.sort(m||Kg),r.length>1&&r.sort(m||Kg)}function p(){for(let u=e,m=t.length;u<m;u++){const h=t[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:p,sort:v}}function rC(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Jg,t.set(i,[o])):r>=s.length?(o=new Jg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function sC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new q,color:new He};break;case"SpotLight":n={position:new q,direction:new q,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new He,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new He,groundColor:new He};break;case"RectAreaLight":n={color:new He,position:new q,halfWidth:new q,halfHeight:new q};break}return t[e.id]=n,n}}}function oC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let aC=0;function lC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function cC(t){const e=new sC,n=oC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const r=new q,s=new je,o=new je;function a(c){let v=0,p=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let m=0,h=0,x=0,g=0,d=0,f=0,_=0,S=0,w=0,E=0,y=0,M=0,T=0,A=0;c.sort(lC);for(let k=0,L=c.length;k<L;k++){const D=c[k],O=D.color,W=D.intensity,B=D.distance;let Y=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===as?Y=D.shadow.map.texture:Y=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)v+=O.r*W,p+=O.g*W,u+=O.b*W;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],W);A++}else if(D.isSunLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,ne=n.get(D);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[h]=ne,i.sunShadowMap[h]=Y;const z=J.getViewportCount();for(let V=0;V<z;V++)i.sunShadowMatrix[x+V]=J.getMatrix(V),i.sunShadowCascade[x+V]=J._cascadeData[V];x+=z,h++}i.sun[m]=H,m++}else if(D.isDirectionalLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,ne=n.get(D);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=Y,i.directionalShadowMatrix[g]=D.shadow.matrix,w++}i.directional[g]=H,g++}else if(D.isSpotLight){const H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(O).multiplyScalar(W),H.distance=B,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[f]=H;const J=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,J.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[f]=J.matrix,D.castShadow){const ne=n.get(D);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,i.spotShadow[f]=ne,i.spotShadowMap[f]=Y,y++}f++}else if(D.isRectAreaLight){const H=e.get(D);H.color.copy(O).multiplyScalar(W),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[_]=H,_++}else if(D.isPointLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const J=D.shadow,ne=n.get(D);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,ne.shadowCameraNear=J.camera.near,ne.shadowCameraFar=J.camera.far,i.pointShadow[d]=ne,i.pointShadowMap[d]=Y,i.pointShadowMatrix[d]=D.shadow.matrix,E++}i.point[d]=H,d++}else if(D.isHemisphereLight){const H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(W),H.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[S]=H,S++}}_>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=p,i.ambient[2]=u;const P=i.hash;(P.sunLength!==m||P.directionalLength!==g||P.pointLength!==d||P.spotLength!==f||P.rectAreaLength!==_||P.hemiLength!==S||P.numSunShadows!==h||P.numDirectionalShadows!==w||P.numPointShadows!==E||P.numSpotShadows!==y||P.numSpotMaps!==M||P.numLightProbes!==A)&&(i.sun.length=m,i.directional.length=g,i.spot.length=f,i.rectArea.length=_,i.point.length=d,i.hemi.length=S,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,P.sunLength=m,P.directionalLength=g,P.pointLength=d,P.spotLength=f,P.rectAreaLength=_,P.hemiLength=S,P.numSunShadows=h,P.numDirectionalShadows=w,P.numPointShadows=E,P.numSpotShadows=y,P.numSpotMaps=M,P.numLightProbes=A,i.version=aC++)}function l(c,v){let p=0,u=0,m=0,h=0,x=0,g=0;const d=v.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){const S=c[f];if(S.isSunLight){const w=i.sun[p];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(d),p++}else if(S.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),u++}else if(S.isSpotLight){const w=i.spot[h];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),h++}else if(S.isRectAreaLight){const w=i.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(S.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){const w=i.point[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(d),m++}else if(S.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:i}}function Qg(t){const e=new cC(t),n=[],i=[],r=[];function s(p){v.camera=p,n.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):n.push(p)}function a(p){i.push(p)}function l(){e.setup(n),r.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(n,p)}const v={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:v,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function uC(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Qg(t),e.set(r,[a])):s>=o.length?(a=new Qg(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const dC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fC=`uniform sampler2D shadow_pass;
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
}`,hC=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],pC=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],e0=new je,ko=new q,nd=new q;function mC(t,e,n){let i=new Aa;const r=new Ue,s=new Ue,o=new At,a=new TE,l=new AE,c={},v=n.maxTextureSize,p={[os]:Nn,[Nn]:os,[Bi]:Bi},u=new Nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:dC,fragmentShader:fC}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const h=new ti;h.setAttribute("position",new ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new mt(h,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let d=this.type;this.render=function(E,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===QM&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);const T=t.getRenderTarget(),A=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),k=t.state;k.setBlending(Js),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const L=d!==this.type;L&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=E.length;D<O;D++){const W=E[D],B=W.shadow;if(B===void 0){ze("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const Y=B.getFrameExtents();r.multiply(Y),s.copy(B.mapSize),(r.x>v||r.y>v)&&(r.x>v&&(s.x=Math.floor(v/Y.x),r.x=s.x*Y.x,B.mapSize.x=s.x),r.y>v&&(s.y=Math.floor(v/Y.y),r.y=s.y*Y.y,B.mapSize.y=s.y));const H=t.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ho){if(W.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new mi(r.x,r.y,{format:as,type:Li,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new co(r.x,r.y,di),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=Pr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ht,B.map.depthTexture.magFilter=Ht}else W.isPointLight?(B.map=new Sp(r.x),B.map.depthTexture=new px(r.x,Pi)):(B.map=new mi(r.x,r.y),B.map.depthTexture=new co(r.x,r.y,Pi)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=Pr,this.type===ea?(B.map.depthTexture.compareFunction=H?nx:tx,B.map.depthTexture.minFilter=Cn,B.map.depthTexture.magFilter=Cn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ht,B.map.depthTexture.magFilter=Ht);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,M);const ne=B.camera.layers.mask&4294967294?B.camera.layers:M.layers;for(let z=0;z<J;z++){const V=B.getCamera(z);if(W.isPointLight){const F=B.camera,R=B.matrix,U=W.distance||F.far;U!==F.far&&(F.far=U,F.updateProjectionMatrix()),ko.setFromMatrixPosition(W.matrixWorld),F.position.copy(ko),nd.copy(F.position),nd.add(hC[z]),F.up.copy(pC[z]),F.lookAt(nd),F.updateMatrixWorld(),R.makeTranslation(-ko.x,-ko.y,-ko.z),e0.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),B._frustum.setFromProjectionMatrix(e0,F.coordinateSystem,F.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)t.setRenderTarget(B.map,z),t.clear();else{z===0&&(t.setRenderTarget(B.map),t.clear());const F=B.getViewport(z);o.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),k.viewport(o)}i=B.getFrustum(z),S(y,M,V,W,ne,this.type)}B.isPointLightShadow!==!0&&this.type===Ho&&f(B,M),B.needsUpdate=!1}d=this.type,g.needsUpdate=!1,t.setRenderTarget(T,A,P)};function f(E,y){const M=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new mi(r.x,r.y,{format:as,type:Li}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(y,null,M,u,x,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(y,null,M,m,x,null)}function _(E,y,M,T){let A=null;const P=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)A=P;else if(A=M.isPointLight===!0?l:a,t.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const k=A.uuid,L=y.uuid;let D=c[k];D===void 0&&(D={},c[k]=D);let O=D[L];O===void 0&&(O=A.clone(),D[L]=O,y.addEventListener("dispose",w)),A=O}if(A.visible=y.visible,A.wireframe=y.wireframe,T===Ho?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:p[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const k=t.properties.get(A);k.light=M}return A}function S(E,y,M,T,A,P){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Ho)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);const D=e.update(E),O=E.material;if(Array.isArray(O)){const W=D.groups;for(let B=0,Y=W.length;B<Y;B++){const H=W[B],J=O[H.materialIndex];if(J&&J.visible){const ne=_(E,J,T,P);E.onBeforeShadow(t,E,y,M,D,ne,H),t.renderBufferDirect(M,null,D,ne,E,H),E.onAfterShadow(t,E,y,M,D,ne,H)}}}else if(O.visible){const W=_(E,O,T,P);E.onBeforeShadow(t,E,y,M,D,W,null),t.renderBufferDirect(M,null,D,W,E,null),E.onAfterShadow(t,E,y,M,D,W,null)}}const L=E.children;for(let D=0,O=L.length;D<O;D++)S(L[D],y,M,T,A,P)}function w(E){E.target.removeEventListener("dispose",w);for(const M in c){const T=c[M],A=E.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function gC(t,e){function n(){let G=!1;const le=new At;let se=null;const xe=new At(0,0,0,0);return{setMask:function(me){se!==me&&!G&&(t.colorMask(me,me,me,me),se=me)},setLocked:function(me){G=me},setClear:function(me,ve,ke,$e,he){he===!0&&(me*=$e,ve*=$e,ke*=$e),le.set(me,ve,ke,$e),xe.equals(le)===!1&&(t.clearColor(me,ve,ke,$e),xe.copy(le))},reset:function(){G=!1,se=null,xe.set(-1,0,0,0)}}}function i(){let G=!1,le=!1,se=null,xe=null,me=null;return{setReversed:function(ve){if(le!==ve){const ke=e.get("EXT_clip_control");ve?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),le=ve;const $e=me;me=null,this.setClear($e)}},getReversed:function(){return le},setTest:function(ve){ve?j(t.DEPTH_TEST):ue(t.DEPTH_TEST)},setMask:function(ve){se!==ve&&!G&&(t.depthMask(ve),se=ve)},setFunc:function(ve){if(le&&(ve=D1[ve]),xe!==ve){switch(ve){case af:t.depthFunc(t.NEVER);break;case lf:t.depthFunc(t.ALWAYS);break;case cf:t.depthFunc(t.LESS);break;case Sa:t.depthFunc(t.LEQUAL);break;case uf:t.depthFunc(t.EQUAL);break;case df:t.depthFunc(t.GEQUAL);break;case ff:t.depthFunc(t.GREATER);break;case hf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}xe=ve}},setLocked:function(ve){G=ve},setClear:function(ve){me!==ve&&(me=ve,le&&(ve=1-ve),t.clearDepth(ve))},reset:function(){G=!1,se=null,xe=null,me=null,le=!1}}}function r(){let G=!1,le=null,se=null,xe=null,me=null,ve=null,ke=null,$e=null,he=null;return{setTest:function(Fe){G||(Fe?j(t.STENCIL_TEST):ue(t.STENCIL_TEST))},setMask:function(Fe){le!==Fe&&!G&&(t.stencilMask(Fe),le=Fe)},setFunc:function(Fe,Xe,we){(se!==Fe||xe!==Xe||me!==we)&&(t.stencilFunc(Fe,Xe,we),se=Fe,xe=Xe,me=we)},setOp:function(Fe,Xe,we){(ve!==Fe||ke!==Xe||$e!==we)&&(t.stencilOp(Fe,Xe,we),ve=Fe,ke=Xe,$e=we)},setLocked:function(Fe){G=Fe},setClear:function(Fe){he!==Fe&&(t.clearStencil(Fe),he=Fe)},reset:function(){G=!1,le=null,se=null,xe=null,me=null,ve=null,ke=null,$e=null,he=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let v={},p={},u={},m=new WeakMap,h=[],x=null,g=!1,d=null,f=null,_=null,S=null,w=null,E=null,y=null,M=new He(0,0,0),T=0,A=!1,P=null,k=null,L=null,D=null,O=null;const W=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Y=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=Y>=2);let J=null,ne={};const z=t.getParameter(t.SCISSOR_BOX),V=t.getParameter(t.VIEWPORT),F=new At().fromArray(z),R=new At().fromArray(V);function U(G,le,se,xe){const me=new Uint8Array(4),ve=t.createTexture();t.bindTexture(G,ve),t.texParameteri(G,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ke=0;ke<se;ke++)G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY?t.texImage3D(le,0,t.RGBA,1,1,xe,0,t.RGBA,t.UNSIGNED_BYTE,me):t.texImage2D(le+ke,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,me);return ve}const X={};X[t.TEXTURE_2D]=U(t.TEXTURE_2D,t.TEXTURE_2D,1),X[t.TEXTURE_CUBE_MAP]=U(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[t.TEXTURE_2D_ARRAY]=U(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),X[t.TEXTURE_3D]=U(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(t.DEPTH_TEST),o.setFunc(Sa),_t(!1),tt(Jm),j(t.CULL_FACE),We(Js);function j(G){v[G]!==!0&&(t.enable(G),v[G]=!0)}function ue(G){v[G]!==!1&&(t.disable(G),v[G]=!1)}function Re(G,le){return u[G]!==le?(t.bindFramebuffer(G,le),u[G]=le,G===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=le),G===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=le),!0):!1}function Ae(G,le){let se=h,xe=!1;if(G){se=m.get(le),se===void 0&&(se=[],m.set(le,se));const me=G.textures;if(se.length!==me.length||se[0]!==t.COLOR_ATTACHMENT0){for(let ve=0,ke=me.length;ve<ke;ve++)se[ve]=t.COLOR_ATTACHMENT0+ve;se.length=me.length,xe=!0}}else se[0]!==t.BACK&&(se[0]=t.BACK,xe=!0);xe&&t.drawBuffers(se)}function re(G){return x!==G?(t.useProgram(G),x=G,!0):!1}const Ce={[Ls]:t.FUNC_ADD,[t1]:t.FUNC_SUBTRACT,[n1]:t.FUNC_REVERSE_SUBTRACT};Ce[i1]=t.MIN,Ce[r1]=t.MAX;const pe={[s1]:t.ZERO,[o1]:t.ONE,[a1]:t.SRC_COLOR,[z_]:t.SRC_ALPHA,[h1]:t.SRC_ALPHA_SATURATE,[d1]:t.DST_COLOR,[c1]:t.DST_ALPHA,[l1]:t.ONE_MINUS_SRC_COLOR,[B_]:t.ONE_MINUS_SRC_ALPHA,[f1]:t.ONE_MINUS_DST_COLOR,[u1]:t.ONE_MINUS_DST_ALPHA,[p1]:t.CONSTANT_COLOR,[m1]:t.ONE_MINUS_CONSTANT_COLOR,[g1]:t.CONSTANT_ALPHA,[v1]:t.ONE_MINUS_CONSTANT_ALPHA};function We(G,le,se,xe,me,ve,ke,$e,he,Fe){if(G===Js){g===!0&&(ue(t.BLEND),g=!1);return}if(g===!1&&(j(t.BLEND),g=!0),G!==e1){if(G!==d||Fe!==A){if((f!==Ls||w!==Ls)&&(t.blendEquation(t.FUNC_ADD),f=Ls,w=Ls),Fe)switch(G){case ta:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case of:t.blendFunc(t.ONE,t.ONE);break;case Qm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case eg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:rt("WebGLState: Invalid blending: ",G);break}else switch(G){case ta:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case of:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Qm:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eg:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",G);break}_=null,S=null,E=null,y=null,M.set(0,0,0),T=0,d=G,A=Fe}return}me=me||le,ve=ve||se,ke=ke||xe,(le!==f||me!==w)&&(t.blendEquationSeparate(Ce[le],Ce[me]),f=le,w=me),(se!==_||xe!==S||ve!==E||ke!==y)&&(t.blendFuncSeparate(pe[se],pe[xe],pe[ve],pe[ke]),_=se,S=xe,E=ve,y=ke),($e.equals(M)===!1||he!==T)&&(t.blendColor($e.r,$e.g,$e.b,he),M.copy($e),T=he),d=G,A=!1}function ct(G,le){G.side===Bi?ue(t.CULL_FACE):j(t.CULL_FACE);let se=G.side===Nn;le&&(se=!se),_t(se),G.blending===ta&&G.transparent===!1?We(Js):We(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);const xe=G.stencilWrite;a.setTest(xe),xe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),It(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?j(t.SAMPLE_ALPHA_TO_COVERAGE):ue(t.SAMPLE_ALPHA_TO_COVERAGE)}function _t(G){P!==G&&(G?t.frontFace(t.CW):t.frontFace(t.CCW),P=G)}function tt(G){G!==KM?(j(t.CULL_FACE),G!==k&&(G===Jm?t.cullFace(t.BACK):G===JM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ue(t.CULL_FACE),k=G}function Xt(G){G!==L&&(B&&t.lineWidth(G),L=G)}function It(G,le,se){G?(j(t.POLYGON_OFFSET_FILL),(D!==le||O!==se)&&(D=le,O=se,o.getReversed()&&(le=-le,se=-se),t.polygonOffset(le,se))):ue(t.POLYGON_OFFSET_FILL)}function wn(G){G?j(t.SCISSOR_TEST):ue(t.SCISSOR_TEST)}function sn(G){G===void 0&&(G=t.TEXTURE0+W-1),J!==G&&(t.activeTexture(G),J=G)}function gn(G,le,se){se===void 0&&(J===null?se=t.TEXTURE0+W-1:se=J);let xe=ne[se];xe===void 0&&(xe={type:void 0,texture:void 0},ne[se]=xe),(xe.type!==G||xe.texture!==le)&&(J!==se&&(t.activeTexture(se),J=se),t.bindTexture(G,le||X[G]),xe.type=G,xe.texture=le)}function Z(){const G=ne[J];G!==void 0&&G.type!==void 0&&(t.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Vn(){try{t.compressedTexImage2D(...arguments)}catch(G){rt("WebGLState:",G)}}function St(){try{t.compressedTexImage3D(...arguments)}catch(G){rt("WebGLState:",G)}}function Mt(){try{t.texSubImage2D(...arguments)}catch(G){rt("WebGLState:",G)}}function Ee(){try{t.texSubImage3D(...arguments)}catch(G){rt("WebGLState:",G)}}function Ot(){try{t.compressedTexSubImage2D(...arguments)}catch(G){rt("WebGLState:",G)}}function Oe(){try{t.compressedTexSubImage3D(...arguments)}catch(G){rt("WebGLState:",G)}}function Be(){try{t.texStorage2D(...arguments)}catch(G){rt("WebGLState:",G)}}function I(){try{t.texStorage3D(...arguments)}catch(G){rt("WebGLState:",G)}}function b(){try{t.texImage2D(...arguments)}catch(G){rt("WebGLState:",G)}}function ee(){try{t.texImage3D(...arguments)}catch(G){rt("WebGLState:",G)}}function de(G){return p[G]!==void 0?p[G]:t.getParameter(G)}function ce(G,le){p[G]!==le&&(t.pixelStorei(G,le),p[G]=le)}function ge(G){F.equals(G)===!1&&(t.scissor(G.x,G.y,G.z,G.w),F.copy(G))}function Se(G){R.equals(G)===!1&&(t.viewport(G.x,G.y,G.z,G.w),R.copy(G))}function oe(G,le){let se=c.get(le);se===void 0&&(se=new WeakMap,c.set(le,se));let xe=se.get(G);xe===void 0&&(xe=t.getUniformBlockIndex(le,G.name),t.uniformBlockBinding(le,xe,xe),se.set(G,xe))}function ae(G,le,se){const me=c.get(le).get(G);l[me]!==se&&(t.bindBufferBase(t.UNIFORM_BUFFER,me,se),l[me]=se)}function _e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),v={},p={},J=null,ne={},u={},l={},m=new WeakMap,h=[],x=null,g=!1,d=null,f=null,_=null,S=null,w=null,E=null,y=null,M=new He(0,0,0),T=0,A=!1,P=null,k=null,L=null,D=null,O=null,F.set(0,0,t.canvas.width,t.canvas.height),R.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:ue,bindFramebuffer:Re,drawBuffers:Ae,useProgram:re,setBlending:We,setMaterial:ct,setFlipSided:_t,setCullFace:tt,setLineWidth:Xt,setPolygonOffset:It,setScissorTest:wn,activeTexture:sn,bindTexture:gn,unbindTexture:Z,compressedTexImage2D:Vn,compressedTexImage3D:St,texImage2D:b,texImage3D:ee,pixelStorei:ce,getParameter:de,updateUBOMapping:oe,uniformBlockBinding:ae,texStorage2D:Be,texStorage3D:I,texSubImage2D:Mt,texSubImage3D:Ee,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Oe,scissor:ge,viewport:Se,reset:_e}}function vC(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,v=new WeakMap,p=new Set;let u;const m=new WeakMap,h=new Set,x=new FinalizationRegistry(I=>h.delete(I));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,b){return g?new OffscreenCanvas(I,b):Cc("canvas")}function f(I,b,ee){let de=1;const ce=Be(I);if((ce.width>ee||ce.height>ee)&&(de=ee/Math.max(ce.width,ce.height)),de<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ge=Math.floor(de*ce.width),Se=Math.floor(de*ce.height);u===void 0&&(u=d(ge,Se));const oe=b?d(ge,Se):u;return oe.width=ge,oe.height=Se,oe.getContext("2d").drawImage(I,0,0,ge,Se),ze("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ge+"x"+Se+")."),oe}else return"data"in I&&ze("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function _(I){return I.generateMipmaps}function S(I){t.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(I,b,ee,de,ce,ge=!1){if(I!==null){if(t[I]!==void 0)return t[I];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Se;de&&(Se=e.get("EXT_texture_norm16"),Se||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=b;if(b===t.RED&&(ee===t.FLOAT&&(oe=t.R32F),ee===t.HALF_FLOAT&&(oe=t.R16F),ee===t.UNSIGNED_BYTE&&(oe=t.R8),ee===t.UNSIGNED_SHORT&&Se&&(oe=Se.R16_EXT),ee===t.SHORT&&Se&&(oe=Se.R16_SNORM_EXT)),b===t.RED_INTEGER&&(ee===t.UNSIGNED_BYTE&&(oe=t.R8UI),ee===t.UNSIGNED_SHORT&&(oe=t.R16UI),ee===t.UNSIGNED_INT&&(oe=t.R32UI),ee===t.BYTE&&(oe=t.R8I),ee===t.SHORT&&(oe=t.R16I),ee===t.INT&&(oe=t.R32I)),b===t.RG&&(ee===t.FLOAT&&(oe=t.RG32F),ee===t.HALF_FLOAT&&(oe=t.RG16F),ee===t.UNSIGNED_BYTE&&(oe=t.RG8),ee===t.UNSIGNED_SHORT&&Se&&(oe=Se.RG16_EXT),ee===t.SHORT&&Se&&(oe=Se.RG16_SNORM_EXT)),b===t.RG_INTEGER&&(ee===t.UNSIGNED_BYTE&&(oe=t.RG8UI),ee===t.UNSIGNED_SHORT&&(oe=t.RG16UI),ee===t.UNSIGNED_INT&&(oe=t.RG32UI),ee===t.BYTE&&(oe=t.RG8I),ee===t.SHORT&&(oe=t.RG16I),ee===t.INT&&(oe=t.RG32I)),b===t.RGB_INTEGER&&(ee===t.UNSIGNED_BYTE&&(oe=t.RGB8UI),ee===t.UNSIGNED_SHORT&&(oe=t.RGB16UI),ee===t.UNSIGNED_INT&&(oe=t.RGB32UI),ee===t.BYTE&&(oe=t.RGB8I),ee===t.SHORT&&(oe=t.RGB16I),ee===t.INT&&(oe=t.RGB32I)),b===t.RGBA_INTEGER&&(ee===t.UNSIGNED_BYTE&&(oe=t.RGBA8UI),ee===t.UNSIGNED_SHORT&&(oe=t.RGBA16UI),ee===t.UNSIGNED_INT&&(oe=t.RGBA32UI),ee===t.BYTE&&(oe=t.RGBA8I),ee===t.SHORT&&(oe=t.RGBA16I),ee===t.INT&&(oe=t.RGBA32I)),b===t.RGB&&(ee===t.UNSIGNED_SHORT&&Se&&(oe=Se.RGB16_EXT),ee===t.SHORT&&Se&&(oe=Se.RGB16_SNORM_EXT),ee===t.UNSIGNED_INT_5_9_9_9_REV&&(oe=t.RGB9_E5),ee===t.UNSIGNED_INT_10F_11F_11F_REV&&(oe=t.R11F_G11F_B10F)),b===t.RGBA){const ae=ge?bc:et.getTransfer(ce);ee===t.FLOAT&&(oe=t.RGBA32F),ee===t.HALF_FLOAT&&(oe=t.RGBA16F),ee===t.UNSIGNED_BYTE&&(oe=ae===ft?t.SRGB8_ALPHA8:t.RGBA8),ee===t.UNSIGNED_SHORT&&Se&&(oe=Se.RGBA16_EXT),ee===t.SHORT&&Se&&(oe=Se.RGBA16_SNORM_EXT),ee===t.UNSIGNED_SHORT_4_4_4_4&&(oe=t.RGBA4),ee===t.UNSIGNED_SHORT_5_5_5_1&&(oe=t.RGB5_A1)}return(oe===t.R16F||oe===t.R32F||oe===t.RG16F||oe===t.RG32F||oe===t.RGBA16F||oe===t.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function y(I,b){let ee;return I?b===null||b===Pi||b===lo?ee=t.DEPTH24_STENCIL8:b===di?ee=t.DEPTH32F_STENCIL8:b===Ea&&(ee=t.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Pi||b===lo?ee=t.DEPTH_COMPONENT24:b===di?ee=t.DEPTH_COMPONENT32F:b===Ea&&(ee=t.DEPTH_COMPONENT16),ee}function M(I,b){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ht&&I.minFilter!==Cn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function T(I){const b=new WeakRef(I);i.get(I).__ref=b,h.add(b),x.register(I,b,b)}function A(I){const b=i.get(I).__ref;b!==void 0&&(h.delete(b),x.unregister(b))}function P(I){L(I.target)}function k(I){D(I.target)}function L(I){I.removeEventListener("dispose",P),A(I),W(I),I.isVideoTexture&&v.delete(I),I.isHTMLTexture&&p.delete(I)}function D(I){I.removeEventListener("dispose",k),A(I),Y(I)}function O(){for(const I of h){const b=I.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):L(b))}h.clear(),p.clear()}function W(I){const b=i.get(I);if(b.__webglInit===void 0)return;const ee=I.source,de=m.get(ee);if(de){const ce=de[b.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&B(I),Object.keys(de).length===0&&m.delete(ee)}i.remove(I)}function B(I){const b=i.get(I);t.deleteTexture(b.__webglTexture);const ee=I.source,de=m.get(ee);delete de[b.__cacheKey],o.memory.textures--}function Y(I){const b=i.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();const ee=I.depthTexture;if(ee&&ee.renderTarget===I&&L(ee),I.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(b.__webglFramebuffer[ce]))for(let ge=0;ge<b.__webglFramebuffer[ce].length;ge++)t.deleteFramebuffer(b.__webglFramebuffer[ce][ge]);else t.deleteFramebuffer(b.__webglFramebuffer[ce]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[ce])}else{if(Array.isArray(b.__webglFramebuffer))for(let ce=0;ce<b.__webglFramebuffer.length;ce++)t.deleteFramebuffer(b.__webglFramebuffer[ce]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ce=0;ce<b.__webglColorRenderbuffer.length;ce++)b.__webglColorRenderbuffer[ce]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[ce]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const de=I.textures;for(let ce=0,ge=de.length;ce<ge;ce++){const Se=i.get(de[ce]);Se.__webglTexture&&(t.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(de[ce])}i.remove(I)}let H=0;function J(){H=0}function ne(){return H}function z(I){H=I}function V(){const I=H;return I>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,I}function F(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function R(I,b){const ee=i.get(I);if(I.isVideoTexture&&Ot(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ee.__version!==I.version){const de=I.image;if(de===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(ee,I,b);return}}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,ee.__webglTexture,t.TEXTURE0+b)}function U(I,b){const ee=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){ct(ee,I,b);return}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,ee.__webglTexture,t.TEXTURE0+b)}function X(I,b){const ee=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){ct(ee,I,b);return}n.bindTexture(t.TEXTURE_3D,ee.__webglTexture,t.TEXTURE0+b)}function j(I,b){const ee=i.get(I);if(I.version>0&&ee.__version!==I.version){_t(ee,I,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture,t.TEXTURE0+b)}const ue={[pf]:t.REPEAT,[Vi]:t.CLAMP_TO_EDGE,[mf]:t.MIRRORED_REPEAT},Re={[Ht]:t.NEAREST,[y1]:t.NEAREST_MIPMAP_NEAREST,[tl]:t.NEAREST_MIPMAP_LINEAR,[Cn]:t.LINEAR,[Lu]:t.LINEAR_MIPMAP_NEAREST,[vr]:t.LINEAR_MIPMAP_LINEAR},Ae={[w1]:t.NEVER,[ix]:t.ALWAYS,[T1]:t.LESS,[tx]:t.LEQUAL,[A1]:t.EQUAL,[nx]:t.GEQUAL,[b1]:t.GREATER,[C1]:t.NOTEQUAL};function re(I,b){if(b.type===di&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Cn||b.magFilter===Lu||b.magFilter===tl||b.magFilter===vr||b.minFilter===Cn||b.minFilter===Lu||b.minFilter===tl||b.minFilter===vr)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(I,t.TEXTURE_WRAP_S,ue[b.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,ue[b.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,ue[b.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,Re[b.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,Re[b.minFilter]),b.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ht||b.minFilter!==tl&&b.minFilter!==vr||b.type===di&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ce(I,b){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",P),T(b));const de=b.source;let ce=m.get(de);ce===void 0&&(ce={},m.set(de,ce));const ge=F(b);if(ge!==I.__cacheKey){ce[ge]===void 0&&(ce[ge]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ce[ge].usedTimes++;const Se=ce[I.__cacheKey];Se!==void 0&&(ce[I.__cacheKey].usedTimes--,Se.usedTimes===0&&B(b)),I.__cacheKey=ge,I.__webglTexture=ce[ge].texture}return ee}function pe(I,b,ee){return Math.floor(Math.floor(I/ee)/b)}function We(I,b,ee,de){const ge=I.updateRanges;if(ge.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,ee,de,b.data);else{ge.sort((G,le)=>G.start-le.start);let Se=0;for(let G=1;G<ge.length;G++){const le=ge[Se],se=ge[G],xe=le.start+le.count,me=pe(se.start,b.width,4),ve=pe(le.start,b.width,4);se.start<=xe+1&&me===ve&&pe(se.start+se.count-1,b.width,4)===me?le.count=Math.max(le.count,se.start+se.count-le.start):(++Se,ge[Se]=se)}ge.length=Se+1;const oe=n.getParameter(t.UNPACK_ROW_LENGTH),ae=n.getParameter(t.UNPACK_SKIP_PIXELS),_e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let G=0,le=ge.length;G<le;G++){const se=ge[G],xe=Math.floor(se.start/4),me=Math.ceil(se.count/4),ve=xe%b.width,ke=Math.floor(xe/b.width),$e=me,he=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(t.UNPACK_SKIP_ROWS,ke),n.texSubImage2D(t.TEXTURE_2D,0,ve,ke,$e,he,ee,de,b.data)}I.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,oe),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e)}}function ct(I,b,ee){let de=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(de=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(de=t.TEXTURE_3D);const ce=Ce(I,b),ge=b.source;n.bindTexture(de,I.__webglTexture,t.TEXTURE0+ee);const Se=i.get(ge);if(ge.version!==Se.__version||ce===!0){if(n.activeTexture(t.TEXTURE0+ee),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const he=et.getPrimaries(et.workingColorSpace),Fe=b.colorSpace===pr?null:et.getPrimaries(b.colorSpace),Xe=b.colorSpace===pr||he===Fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let ae=f(b.image,!1,r.maxTextureSize);ae=Oe(b,ae);const _e=s.convert(b.format,b.colorSpace),G=s.convert(b.type);let le=E(b.internalFormat,_e,G,b.normalized,b.colorSpace,b.isVideoTexture);re(de,b);let se;const xe=b.mipmaps,me=b.isVideoTexture!==!0,ve=Se.__version===void 0||ce===!0,ke=ge.dataReady,$e=M(b,ae);if(b.isDepthTexture)le=y(b.format===_r,b.type),ve&&(me?n.texStorage2D(t.TEXTURE_2D,1,le,ae.width,ae.height):n.texImage2D(t.TEXTURE_2D,0,le,ae.width,ae.height,0,_e,G,null));else if(b.isDataTexture)if(xe.length>0){me&&ve&&n.texStorage2D(t.TEXTURE_2D,$e,le,xe[0].width,xe[0].height);for(let he=0,Fe=xe.length;he<Fe;he++)se=xe[he],me?ke&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,se.width,se.height,_e,G,se.data):n.texImage2D(t.TEXTURE_2D,he,le,se.width,se.height,0,_e,G,se.data);b.generateMipmaps=!1}else me?(ve&&n.texStorage2D(t.TEXTURE_2D,$e,le,ae.width,ae.height),ke&&We(b,ae,_e,G)):n.texImage2D(t.TEXTURE_2D,0,le,ae.width,ae.height,0,_e,G,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,$e,le,xe[0].width,xe[0].height,ae.depth);for(let he=0,Fe=xe.length;he<Fe;he++)if(se=xe[he],b.format!==Ai)if(_e!==null)if(me){if(ke)if(b.layerUpdates.size>0){const Xe=Ng(se.width,se.height,b.format,b.type);for(const we of b.layerUpdates){const dt=se.data.subarray(we*Xe/se.data.BYTES_PER_ELEMENT,(we+1)*Xe/se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,we,se.width,se.height,1,_e,dt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,0,se.width,se.height,ae.depth,_e,se.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,he,le,se.width,se.height,ae.depth,0,se.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?ke&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,0,se.width,se.height,ae.depth,_e,G,se.data):n.texImage3D(t.TEXTURE_2D_ARRAY,he,le,se.width,se.height,ae.depth,0,_e,G,se.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{me&&ve&&n.texStorage2D(t.TEXTURE_2D,$e,le,xe[0].width,xe[0].height);for(let he=0,Fe=xe.length;he<Fe;he++)se=xe[he],b.format!==Ai?_e!==null?me?ke&&n.compressedTexSubImage2D(t.TEXTURE_2D,he,0,0,se.width,se.height,_e,se.data):n.compressedTexImage2D(t.TEXTURE_2D,he,le,se.width,se.height,0,se.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?ke&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,se.width,se.height,_e,G,se.data):n.texImage2D(t.TEXTURE_2D,he,le,se.width,se.height,0,_e,G,se.data)}else if(b.isDataArrayTexture)if(me){if(ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,$e,le,ae.width,ae.height,ae.depth),ke)if(b.layerUpdates.size>0){const he=Ng(ae.width,ae.height,b.format,b.type);for(const Fe of b.layerUpdates){const Xe=ae.data.subarray(Fe*he/ae.data.BYTES_PER_ELEMENT,(Fe+1)*he/ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Fe,ae.width,ae.height,1,_e,G,Xe)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,_e,G,ae.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,le,ae.width,ae.height,ae.depth,0,_e,G,ae.data);else if(b.isData3DTexture)me?(ve&&n.texStorage3D(t.TEXTURE_3D,$e,le,ae.width,ae.height,ae.depth),ke&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,_e,G,ae.data)):n.texImage3D(t.TEXTURE_3D,0,le,ae.width,ae.height,ae.depth,0,_e,G,ae.data);else if(b.isFramebufferTexture){if(ve)if(me)n.texStorage2D(t.TEXTURE_2D,$e,le,ae.width,ae.height);else{let he=ae.width,Fe=ae.height;for(let Xe=0;Xe<$e;Xe++)n.texImage2D(t.TEXTURE_2D,Xe,le,he,Fe,0,_e,G,null),he>>=1,Fe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){const he=t.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),ae.parentNode!==he){he.appendChild(ae),p.add(b),he.onpaint=Fe=>{const Xe=Fe.changedElements;for(const we of p)Xe.includes(we.image)&&(we.needsUpdate=!0)},he.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ae);else{const Xe=t.RGBA,we=t.RGBA,dt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Xe,we,dt,ae)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(xe.length>0){if(me&&ve){const he=Be(xe[0]);n.texStorage2D(t.TEXTURE_2D,$e,le,he.width,he.height)}for(let he=0,Fe=xe.length;he<Fe;he++)se=xe[he],me?ke&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,_e,G,se):n.texImage2D(t.TEXTURE_2D,he,le,_e,G,se);b.generateMipmaps=!1}else if(me){if(ve){const he=Be(ae);n.texStorage2D(t.TEXTURE_2D,$e,le,he.width,he.height)}ke&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,G,ae)}else n.texImage2D(t.TEXTURE_2D,0,le,_e,G,ae);_(b)&&b.mipmapsAutoUpdate===!0&&S(de),Se.__version=ge.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function _t(I,b,ee){if(b.image.length!==6)return;const de=Ce(I,b),ce=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+ee);const ge=i.get(ce);if(ce.version!==ge.__version||de===!0){n.activeTexture(t.TEXTURE0+ee);const Se=et.getPrimaries(et.workingColorSpace),oe=b.colorSpace===pr?null:et.getPrimaries(b.colorSpace),ae=b.colorSpace===pr||Se===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const _e=b.isCompressedTexture||b.image[0].isCompressedTexture,G=b.image[0]&&b.image[0].isDataTexture,le=[];for(let we=0;we<6;we++)!_e&&!G?le[we]=f(b.image[we],!0,r.maxCubemapSize):le[we]=G?b.image[we].image:b.image[we],le[we]=Oe(b,le[we]);const se=le[0],xe=s.convert(b.format,b.colorSpace),me=s.convert(b.type);let ve=E(b.internalFormat,xe,me,b.normalized,b.colorSpace);const ke=b.isVideoTexture!==!0,$e=ge.__version===void 0||de===!0,he=ce.dataReady;let Fe=M(b,se);re(t.TEXTURE_CUBE_MAP,b);let Xe;if(b.isDepthTexture){if(ve=y(b.format===_r,b.type),$e)if(ke)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ve,se.width,se.height);else for(let we=0;we<6;we++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ve,se.width,se.height,0,xe,me,null)}else if(_e){ke&&$e&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Fe,ve,se.width,se.height);for(let we=0;we<6;we++){Xe=le[we].mipmaps;for(let dt=0;dt<Xe.length;dt++){const $t=Xe[dt];b.format!==Ai?xe!==null?ke?he&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt,0,0,$t.width,$t.height,xe,$t.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt,ve,$t.width,$t.height,0,$t.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt,0,0,$t.width,$t.height,xe,me,$t.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt,ve,$t.width,$t.height,0,xe,me,$t.data)}}}else{if(Xe=b.mipmaps,ke&&$e){Xe.length>0&&Fe++;const we=Be(le[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Fe,ve,we.width,we.height)}for(let we=0;we<6;we++)if(G){ke?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,le[we].width,le[we].height,xe,me,le[we].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ve,le[we].width,le[we].height,0,xe,me,le[we].data);for(let dt=0;dt<Xe.length;dt++){const tr=Xe[dt].image[we].image;ke?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt+1,0,0,tr.width,tr.height,xe,me,tr.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt+1,ve,tr.width,tr.height,0,xe,me,tr.data)}}else{ke?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,xe,me,le[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ve,xe,me,le[we]);for(let dt=0;dt<Xe.length;dt++){const $t=Xe[dt];ke?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt+1,0,0,xe,me,$t.image[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt+1,ve,xe,me,$t.image[we])}}}_(b)&&b.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),ge.__version=ce.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function tt(I,b,ee,de,ce,ge){const Se=s.convert(ee.format,ee.colorSpace),oe=s.convert(ee.type),ae=E(ee.internalFormat,Se,oe,ee.normalized,ee.colorSpace),_e=i.get(b),G=i.get(ee);if(G.__renderTarget=b,!_e.__hasExternalTextures){const le=Math.max(1,b.width>>ge),se=Math.max(1,b.height>>ge);ce===t.TEXTURE_3D||ce===t.TEXTURE_2D_ARRAY?n.texImage3D(ce,ge,ae,le,se,b.depth,0,Se,oe,null):n.texImage2D(ce,ge,ae,le,se,0,Se,oe,null)}n.bindFramebuffer(t.FRAMEBUFFER,I),Ee(b)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,ce,G.__webglTexture,0,Mt(b)):(ce===t.TEXTURE_2D||ce>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,de,ce,G.__webglTexture,ge),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Xt(I,b,ee){if(t.bindRenderbuffer(t.RENDERBUFFER,I),b.depthBuffer){const de=b.depthTexture,ce=de&&de.isDepthTexture?de.type:null,ge=y(b.stencilBuffer,ce),Se=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Ee(b)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Mt(b),ge,b.width,b.height):ee?t.renderbufferStorageMultisample(t.RENDERBUFFER,Mt(b),ge,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,ge,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Se,t.RENDERBUFFER,I)}else{const de=b.textures;for(let ce=0;ce<de.length;ce++){const ge=de[ce],Se=s.convert(ge.format,ge.colorSpace),oe=s.convert(ge.type),ae=E(ge.internalFormat,Se,oe,ge.normalized,ge.colorSpace);Ee(b)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Mt(b),ae,b.width,b.height):ee?t.renderbufferStorageMultisample(t.RENDERBUFFER,Mt(b),ae,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,ae,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function It(I,b,ee){const de=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ce=i.get(b.depthTexture);ce.__renderTarget=b;const ge=de?b.depthTexture.image[0]:b.depthTexture.image;(!ce.__webglTexture||ge.width!==b.width||ge.height!==b.height)&&(ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0),de?j(b.depthTexture,0):R(b.depthTexture,0);const Se=ce.__webglTexture,oe=Mt(b),ae=de?t.TEXTURE_CUBE_MAP_POSITIVE_X+ee:t.TEXTURE_2D,_e=b.depthTexture.format===_r?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===Pr)Ee(b)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,ae,Se,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,_e,ae,Se,0);else if(b.depthTexture.format===_r)Ee(b)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,ae,Se,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,_e,ae,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wn(I){const b=i.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const de=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),de){const ce=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,de.removeEventListener("dispose",ce)};de.addEventListener("dispose",ce),b.__depthDisposeCallback=ce}b.__boundDepthTexture=de}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(ee)for(let de=0;de<6;de++)It(b.__webglFramebuffer[de],I,de);else I.texture.mipmaps.length>0?It(b.__webglFramebuffer[0],I,0):It(b.__webglFramebuffer,I,0);else if(ee){b.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[de]),b.__webglDepthbuffer[de]===void 0)b.__webglDepthbuffer[de]=t.createRenderbuffer(),Xt(b.__webglDepthbuffer[de],I,!1);else{const ce=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[de];t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,ge)}}else if(I.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),Xt(b.__webglDepthbuffer,I,!1);else{const ce=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,ge)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function sn(I,b,ee){const de=i.get(I);b!==void 0&&tt(de.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),ee!==void 0&&wn(I)}function gn(I){const b=I.texture,ee=i.get(I),de=i.get(b);I.addEventListener("dispose",k),T(I);const ce=I.textures,ge=I.isWebGLCubeRenderTarget===!0,Se=ce.length>1;if(Se||(de.__webglTexture===void 0&&(de.__webglTexture=t.createTexture()),de.__version=b.version,o.memory.textures++),ge){ee.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps.length>0){ee.__webglFramebuffer[oe]=[];for(let ae=0;ae<b.mipmaps.length;ae++)ee.__webglFramebuffer[oe][ae]=t.createFramebuffer()}else ee.__webglFramebuffer[oe]=t.createFramebuffer()}else{if(b.mipmaps.length>0){ee.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)ee.__webglFramebuffer[oe]=t.createFramebuffer()}else ee.__webglFramebuffer=t.createFramebuffer();if(Se)for(let oe=0,ae=ce.length;oe<ae;oe++){const _e=i.get(ce[oe]);_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture(),o.memory.textures++)}if(I.samples>0&&Ee(I)===!1){ee.__webglMultisampledFramebuffer=t.createFramebuffer(),ee.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let oe=0;oe<ce.length;oe++){const ae=ce[oe];ee.__webglColorRenderbuffer[oe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,ee.__webglColorRenderbuffer[oe]);const _e=s.convert(ae.format,ae.colorSpace),G=s.convert(ae.type),le=E(ae.internalFormat,_e,G,ae.normalized,ae.colorSpace,I.isXRRenderTarget===!0),se=Mt(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,se,le,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+oe,t.RENDERBUFFER,ee.__webglColorRenderbuffer[oe])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=t.createRenderbuffer(),Xt(ee.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ge){n.bindTexture(t.TEXTURE_CUBE_MAP,de.__webglTexture),re(t.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps.length>0)for(let ae=0;ae<b.mipmaps.length;ae++)tt(ee.__webglFramebuffer[oe][ae],I,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ae);else tt(ee.__webglFramebuffer[oe],I,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);_(b)?S(t.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}else if(Se){for(let oe=0,ae=ce.length;oe<ae;oe++){const _e=ce[oe],G=i.get(_e);let le=t.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(le,G.__webglTexture),re(le,_e),tt(ee.__webglFramebuffer,I,_e,t.COLOR_ATTACHMENT0+oe,le,0),_(_e)&&S(le)}n.unbindTexture()}else{let oe=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,de.__webglTexture),re(oe,b),b.mipmaps.length>0)for(let ae=0;ae<b.mipmaps.length;ae++)tt(ee.__webglFramebuffer[ae],I,b,t.COLOR_ATTACHMENT0,oe,ae);else tt(ee.__webglFramebuffer,I,b,t.COLOR_ATTACHMENT0,oe,0);_(b)?S(oe):b.mipmaps.length>0&&t.texParameteri(oe,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}I.depthBuffer&&wn(I)}function Z(I){const b=I.textures;for(let ee=0,de=b.length;ee<de;ee++){const ce=b[ee];if(_(ce)&&ce.mipmapsAutoUpdate===!0){const ge=w(I),Se=i.get(ce).__webglTexture;n.bindTexture(ge,Se),S(ge),n.unbindTexture()}}}const Vn=[];function St(I){if(I.samples>0){if(Ee(I)===!1){const b=I.textures,ee=I.width,de=I.height;let ce=t.COLOR_BUFFER_BIT;const ge=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=i.get(I),oe=b.length>1;if(oe)for(let _e=0;_e<b.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=t.STENCIL_BUFFER_BIT)),oe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);const G=i.get(b[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,G,0)}t.blitFramebuffer(0,0,ee,de,0,0,ee,de,ce,t.NEAREST),l===!0&&(Vn.length=0,Vn.push(t.COLOR_ATTACHMENT0+_e),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Vn.push(ge),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Vn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),oe)for(let _e=0;_e<b.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);const G=i.get(b[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,G,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const b=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function Mt(I){return Math.min(r.maxSamples,I.samples)}function Ee(I){const b=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ot(I){const b=o.render.frame;v.get(I)!==b&&(v.set(I,b),I.update())}function Oe(I,b){const ee=I.colorSpace,de=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==Ac&&ee!==pr&&(et.getTransfer(ee)===ft?(de!==Ai||ce!==Fn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",ee)),b}function Be(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=J,this.getTextureUnits=ne,this.setTextureUnits=z,this.setTexture2D=R,this.setTexture2DArray=U,this.setTexture3D=X,this.setTextureCube=j,this.rebindTextures=sn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=wn,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Ee,this.dispose=O}function _C(t,e){function n(i,r=pr){let s;const o=et.getTransfer(r);if(i===Fn)return t.UNSIGNED_BYTE;if(i===np)return t.UNSIGNED_SHORT_4_4_4_4;if(i===ip)return t.UNSIGNED_SHORT_5_5_5_1;if(i===K_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===J_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===q_)return t.BYTE;if(i===Z_)return t.SHORT;if(i===Ea)return t.UNSIGNED_SHORT;if(i===tp)return t.INT;if(i===Pi)return t.UNSIGNED_INT;if(i===di)return t.FLOAT;if(i===Li)return t.HALF_FLOAT;if(i===Q_)return t.ALPHA;if(i===ex)return t.RGB;if(i===Ai)return t.RGBA;if(i===Pr)return t.DEPTH_COMPONENT;if(i===_r)return t.DEPTH_STENCIL;if(i===rp)return t.RED;if(i===sp)return t.RED_INTEGER;if(i===as)return t.RG;if(i===op)return t.RG_INTEGER;if(i===ap)return t.RGBA_INTEGER;if(i===$l||i===Yl||i===jl||i===ql)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ql)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gf||i===vf||i===_f||i===xf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===gf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_f)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yf||i===Sf||i===Mf||i===Ef||i===wf||i===wc||i===Tf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yf||i===Sf)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Mf)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ef)return s.COMPRESSED_R11_EAC;if(i===wf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===wc)return s.COMPRESSED_RG11_EAC;if(i===Tf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Af||i===bf||i===Cf||i===Rf||i===Pf||i===Lf||i===Df||i===Nf||i===If||i===Uf||i===kf||i===Ff||i===Of||i===zf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Af)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bf)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cf)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rf)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pf)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lf)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Df)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nf)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===If)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uf)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kf)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ff)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Of)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zf)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bf||i===Gf||i===Hf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Bf)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vf||i===Wf||i===Tc||i===Xf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Vf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const xC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yC=`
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

}`;class SC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new mx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Nr({vertexShader:xC,fragmentShader:yC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new mt(new Qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class MC extends Fr{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,v=null,p=null,u=null,m=null,h=null;const x=typeof XRWebGLBinding<"u",g=new SC,d={},f=n.getContextAttributes();let _=null,S=null;const w=[],E=[],y=new Ue;let M=null,T=null;const A=new ui;A.viewport=new At;const P=new ui;P.viewport=new At;const k=[A,P],L=new DE;let D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let R=w[F];return R===void 0&&(R=new Ou,w[F]=R),R.getTargetRaySpace()},this.getControllerGrip=function(F){let R=w[F];return R===void 0&&(R=new Ou,w[F]=R),R.getGripSpace()},this.getHand=function(F){let R=w[F];return R===void 0&&(R=new Ou,w[F]=R),R.getHandSpace()};function W(F){const R=E.indexOf(F.inputSource);if(R===-1)return;const U=w[R];U!==void 0&&(U.update(F.inputSource,F.frame,c||o),U.dispatchEvent({type:F.type,data:F.inputSource}))}function B(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Y);for(let F=0;F<w.length;F++){const R=E[F];R!==null&&(E[F]=null,w[F].disconnect(R))}D=null,O=null,g.reset();for(const F in d)delete d[F];if(e.setRenderTarget(_),m=null,u=null,p=null,r=null,S=null,V.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),T!==null){const F=T.camera;F.fov=T.fov,F.zoom=T.zoom,F.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Y),f.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,X=null,j=null;f.depth&&(j=f.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,U=f.stencil?_r:Pr,X=f.stencil?lo:Pi);const ue={colorFormat:n.RGBA8,depthFormat:j,scaleFactor:s};p=this.getBinding(),u=p.createProjectionLayer(ue),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new mi(u.textureWidth,u.textureHeight,{format:Ai,type:Fn,depthTexture:new co(u.textureWidth,u.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const U={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,U),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new mi(m.framebufferWidth,m.framebufferHeight,{format:Ai,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),V.setContext(r),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(F){for(let R=0;R<F.removed.length;R++){const U=F.removed[R],X=E.indexOf(U);X>=0&&(E[X]=null,w[X].disconnect(U))}for(let R=0;R<F.added.length;R++){const U=F.added[R];let X=E.indexOf(U);if(X===-1){for(let ue=0;ue<w.length;ue++)if(ue>=E.length){E.push(U),X=ue;break}else if(E[ue]===null){E[ue]=U,X=ue;break}if(X===-1)break}const j=w[X];j&&j.connect(U)}}function H(F,R){R===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(R.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let R=F.near,U=F.far;g.texture!==null&&(g.depthNear>0&&(R=g.depthNear),g.depthFar>0&&(U=g.depthFar)),L.near=P.near=A.near=R,L.far=P.far=A.far=U,(D!==L.near||O!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,O=L.far),L.layers.mask=F.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;const X=F.parent,j=L.cameras;H(L,X);for(let ue=0;ue<j.length;ue++)H(j[ue],X);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),T===null&&F.isPerspectiveCamera&&(T={camera:F,fov:F.fov,zoom:F.zoom}),J(F,L,X)};function J(F,R,U){U===null?F.matrix.copy(R.matrixWorld):(F.matrix.copy(U.matrixWorld),F.matrix.invert(),F.matrix.multiply(R.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Ta*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(F){return d[F]};let ne=null;function z(F,R){if(v=R.getViewerPose(c||o),h=R,v!==null){const U=v.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let X=!1;U.length!==L.cameras.length&&(L.cameras.length=0,X=!0);for(let Ae=0;Ae<U.length;Ae++){const re=U[Ae];let Ce=null;if(m!==null)Ce=m.getViewport(re);else{const We=p.getViewSubImage(u,re);Ce=We.viewport,Ae===0&&(e.setRenderTargetTextures(S,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(S))}let pe=k[Ae];pe===void 0&&(pe=new ui,pe.layers.enable(Ae),pe.viewport=new At,k[Ae]=pe),pe.matrix.fromArray(re.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(re.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Ae===0&&(L.matrix.copy(pe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),X===!0&&L.cameras.push(pe)}const j=r.enabledFeatures;if(j&&j.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){p=i.getBinding();const Ae=p.getDepthInformation(U[0]);Ae&&Ae.isValid&&Ae.texture&&g.init(Ae,r.renderState)}if(j&&j.includes("camera-access")&&x){e.state.unbindTexture(),p=i.getBinding();for(let Ae=0;Ae<U.length;Ae++){const re=U[Ae].camera;if(re){let Ce=d[re];Ce||(Ce=new mx,d[re]=Ce);const pe=p.getCameraImage(re);Ce.sourceTexture=pe}}}}for(let U=0;U<w.length;U++){const X=E[U],j=w[U];X!==null&&j!==void 0&&j.update(X,R,c||o)}ne&&ne(F,R),R.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:R}),h=null}const V=new xx;V.setAnimationLoop(z),this.setAnimationLoop=function(F){ne=F},this.dispose=function(){}}}const EC=new je,Rx=new Ge;Rx.set(-1,0,0,0,1,0,0,0,1);function wC(t,e){function n(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,gx(t)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function r(g,d,f,_,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(g,d):d.isMeshLambertMaterial?(s(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(g,d),p(g,d)):d.isMeshPhongMaterial?(s(g,d),v(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(g,d),u(g,d),d.isMeshPhysicalMaterial&&m(g,d,S)):d.isMeshMatcapMaterial?(s(g,d),h(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),x(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,f,_):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,n(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Nn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,n(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Nn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,n(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,n(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const f=e.get(d),_=f.envMap,S=f.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(EC.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Rx),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,f,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*f,g.scale.value=_*.5,d.map&&(g.map.value=d.map,n(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function v(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function p(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,f){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=f.texture,g.transmissionSamplerSize.value.set(f.width,f.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,g.specularIntensityMapTransform))}function h(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){const f=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(f.matrixWorld),g.nearDistance.value=f.shadow.camera.near,g.farDistance.value=f.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function TC(t,e,n,i){let r={},s={};function o(f,_){const S=_.program;i.uniformBlockBinding(f,S,r[f.id])}function a(f,_){let S=r[f.id];S===void 0&&(h(f),S=l(f),r[f.id]=S,f.addEventListener("dispose",g));const w=_.program;i.updateUBOMapping(f,w);const E=e.render.frame;s[f.id]!==E&&(c(f),s[f.id]=E)}function l(f){const _=t.createBuffer(),S=f.__size,w=f.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,S,w),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(f){const _=r[f.id],S=f.uniforms,w=f.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let E=0,y=S.length;E<y;E++){const M=S[E];if(Array.isArray(M))for(let T=0,A=M.length;T<A;T++)v(M[T],E,T,w);else v(M,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function v(f,_,S,w){if(u(f,_,S,w)===!0){const E=f.__offset,y=f.value;if(Array.isArray(y)){let M=0;for(let T=0;T<y.length;T++){const A=y[T],P=x(A,!0);p(A,f.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,f.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,f.__data)}}function p(f,_,S){typeof f=="number"||typeof f=="boolean"?_[S]=f:f.isMatrix3?(_[S]=f.elements[0],_[S+1]=f.elements[1],_[S+2]=f.elements[2],_[S+3]=0,_[S+4]=f.elements[3],_[S+5]=f.elements[4],_[S+6]=f.elements[5],_[S+7]=0,_[S+8]=f.elements[6],_[S+9]=f.elements[7],_[S+10]=f.elements[8],_[S+11]=0):ArrayBuffer.isView(f)?_.set(f.subarray(0,_.length-S),S):f.toArray(_,S)}function u(f,_,S,w){const E=f.value,y=_+"_"+S;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);const M=w[y];let T=!1;for(let A=0;A<E.length;A++)m(E[A],M,A)===!0&&(T=!0);return T}return m(E,w,y)}function m(f,_,S){if(_[S]===void 0)return typeof f=="number"||typeof f=="boolean"?_[S]=f:ArrayBuffer.isView(f)?_[S]=f.slice():_[S]=f.clone(),!0;{const w=_[S];if(typeof f=="number"||typeof f=="boolean"){if(w!==f)return _[S]=f,!0}else{if(ArrayBuffer.isView(f))return!0;if(w.equals(f)===!1)return w.copy(f),!0}}return!1}function h(f){const _=f.uniforms;let S=0;const w=16;for(let y=0,M=_.length;y<M;y++){const T=Array.isArray(_[y])?_[y]:[_[y]];for(let A=0,P=T.length;A<P;A++){const k=T[A],L=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(_[y])||Array.isArray(k.value);let O=S;for(let B=0,Y=L.length;B<Y;B++){const H=L[B],J=x(H,D),ne=S%w,z=ne%J.boundary,V=ne+z;S+=z,V!==0&&w-V<J.storage&&(S+=w-V),B===0&&(O=S),S+=J.storage}const W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((S-O)/Float32Array.BYTES_PER_ELEMENT),k.__offset=O}}const E=S%w;return E>0&&(S+=w-E),f.__size=S,f.__cache={},this}function x(f,_){const S={boundary:0,storage:0};return typeof f=="number"||typeof f=="boolean"?(S.boundary=4,S.storage=4):f.isVector2?(S.boundary=8,S.storage=8):f.isVector3||f.isColor?(S.boundary=16,S.storage=12):f.isVector4?(S.boundary=16,S.storage=16):f.isMatrix3?(S.boundary=16,S.storage=48):f.isMatrix4?(S.boundary=16,S.storage=64):f.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(f)?(S.boundary=16,S.storage=f.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",f),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(f){const _=f.target;_.removeEventListener("dispose",g),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(const f in r)t.deleteBuffer(r[f]);r={},s={}}return{bind:o,update:a,dispose:d}}const AC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yi=null;function bC(){return yi===null&&(yi=new pp(AC,16,16,as,Li),yi.name="DFG_LUT",yi.minFilter=Cn,yi.magFilter=Cn,yi.wrapS=Vi,yi.wrapT=Vi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}class CC{constructor(e={}){const{canvas:n=P1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Fn}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const x=m,g=new Set([ap,op,sp]),d=new Set([Fn,Pi,Ea,lo,np,ip]),f=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const y=[],M=[];let T=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let P=!1,k=null,L=null,D=null,O=null;this._outputColorSpace=Xn;let W=0,B=0,Y=null,H=-1,J=null;const ne=new At,z=new At;let V=null;const F=new He(0);let R=0,U=n.width,X=n.height,j=1,ue=null,Re=null;const Ae=new At(0,0,U,X),re=new At(0,0,U,X);let Ce=!1;const pe=new Aa,We=new mp;let ct=!1,_t=!1;const tt=new je,Xt=new q,It=new At,wn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let sn=!1;function gn(){return Y===null?j:1}let Z=i;function Vn(C,$){return n.getContext(C,$)}let St,Mt,Ee,Ot,Oe,Be,I,b,ee,de,ce,ge,Se,oe,ae,_e,G,le,se,xe,me,ve,ke;try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Qh}`),n.addEventListener("webglcontextlost",Fe,!1),n.addEventListener("webglcontextrestored",Xe,!1),n.addEventListener("webglcontextcreationerror",we,!1),Z===null){const $="webgl2";if(Z=Vn($,C),Z===null)throw Vn($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(C){throw n.removeEventListener("webglcontextlost",Fe,!1),n.removeEventListener("webglcontextrestored",Xe,!1),n.removeEventListener("webglcontextcreationerror",we,!1),rt("WebGLRenderer: "+C.message),C}function $e(){St=new LA(Z),St.init(),me=new _C(Z,St),Mt=new yA(Z,St,e,me),Ee=new gC(Z,St),Mt.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),L=Z.createFramebuffer(),D=Z.createFramebuffer(),O=Z.createFramebuffer(),Ot=new IA(Z),Oe=new nC,Be=new vC(Z,St,Ee,Oe,Mt,me,Ot),I=new PA(A),b=new kE(Z),ve=new _A(Z,b),ee=new DA(Z,b,Ot,ve),de=new kA(Z,ee,b,ve,Ot),le=new UA(Z,Mt,Be),ae=new SA(Oe),ce=new tC(A,I,St,Mt,ve,ae),ge=new wC(A,Oe),Se=new rC,oe=new uC(St),G=new vA(A,I,Ee,de,h,l),_e=new mC(A,de,Mt),ke=new TC(Z,Ot,Mt,Ee),se=new xA(Z,St,Ot),xe=new NA(Z,St,Ot),Ot.programs=ce.programs,A.capabilities=Mt,A.extensions=St,A.properties=Oe,A.renderLists=Se,A.shadowMap=_e,A.state=Ee,A.info=Ot}x!==Fn&&(T=new OA(x,n.width,n.height,a,r,s));const he=new MC(A,Z);this.xr=he,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const C=St.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=St.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C!==void 0&&(j=C,this.setSize(U,X,!1))},this.getSize=function(C){return C.set(U,X)},this.setSize=function(C,$,ie=!0){if(he.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,X=$,n.width=Math.floor(C*j),n.height=Math.floor($*j),ie===!0&&(n.style.width=C+"px",n.style.height=$+"px"),T!==null&&T.setSize(n.width,n.height),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(U*j,X*j).floor()},this.setDrawingBufferSize=function(C,$,ie){U=C,X=$,j=ie,n.width=Math.floor(C*ie),n.height=Math.floor($*ie),this.setViewport(0,0,C,$)},this.setEffects=function(C){if(x===Fn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let $=0;$<C.length;$++)if(C[$].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ne)},this.getViewport=function(C){return C.copy(Ae)},this.setViewport=function(C,$,ie,Q){C.isVector4?Ae.set(C.x,C.y,C.z,C.w):Ae.set(C,$,ie,Q),Ee.viewport(ne.copy(Ae).multiplyScalar(gn()).round())},this.getScissor=function(C){return C.copy(re)},this.setScissor=function(C,$,ie,Q){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,$,ie,Q),Ee.scissor(z.copy(re).multiplyScalar(gn()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){Ee.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){ue=C},this.setTransparentSort=function(C){Re=C},this.getClearColor=function(C){return C.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,ie=!0){let Q=0;if(C){let te=!1;if(Y!==null){const Me=Y.texture.format;te=g.has(Me)}if(te){const Me=Y.texture.type,Le=d.has(Me),ye=G.getClearColor(),be=G.getClearAlpha(),Ie=ye.r,Ve=ye.g,Je=ye.b;Le?(f[0]=Ie,f[1]=Ve,f[2]=Je,f[3]=be,Z.clearBufferuiv(Z.COLOR,0,f)):(_[0]=Ie,_[1]=Ve,_[2]=Je,_[3]=be,Z.clearBufferiv(Z.COLOR,0,_))}else Q|=Z.COLOR_BUFFER_BIT}$&&(Q|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Q|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),k=C},this.dispose=function(){n.removeEventListener("webglcontextlost",Fe,!1),n.removeEventListener("webglcontextrestored",Xe,!1),n.removeEventListener("webglcontextcreationerror",we,!1),G.dispose(),Se.dispose(),oe.dispose(),Be.dispose(),Oe.dispose(),I.dispose(),de.dispose(),ee.dispose(),ve.dispose(),ke.dispose(),ce.dispose(),he.dispose(),he.removeEventListener("sessionstart",Np),he.removeEventListener("sessionend",Ip),zr.stop()};function Fe(C){C.preventDefault(),Rc("WebGLRenderer: Context Lost."),P=!0}function Xe(){Rc("WebGLRenderer: Context Restored."),P=!1;const C=Ot.autoReset,$=_e.enabled,ie=_e.autoUpdate,Q=_e.needsUpdate,te=_e.type;$e(),Ot.autoReset=C,_e.enabled=$,_e.autoUpdate=ie,_e.needsUpdate=Q,_e.type=te}function we(C){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function dt(C){const $=C.target;$.removeEventListener("dispose",dt),$t($)}function $t(C){tr(C),Oe.remove(C)}function tr(C){const $=Oe.get(C).programs;$!==void 0&&($.forEach(function(ie){ce.releaseProgram(ie)}),C.isShaderMaterial&&ce.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,ie,Q,te,Me){$===null&&($=wn);const Le=te.isMesh&&te.matrixWorld.determinantAffine()<0,ye=My(C,$,ie,Q,te);Ee.setMaterial(Q,Le);let be=ie.index,Ie=1;if(Q.wireframe===!0){if(be=ee.getWireframeAttribute(ie),be===void 0)return;Ie=2}const Ve=ie.drawRange,Je=ie.attributes.position;let De=Ve.start*Ie,Qe=(Ve.start+Ve.count)*Ie;Me!==null&&(De=Math.max(De,Me.start*Ie),Qe=Math.min(Qe,(Me.start+Me.count)*Ie)),be!==null?(De=Math.max(De,0),Qe=Math.min(Qe,be.count)):Je!=null&&(De=Math.max(De,0),Qe=Math.min(Qe,Je.count));const Ut=Qe-De;if(Ut<0||Ut===1/0)return;ve.setup(te,Q,ye,ie,be);let gt,pt=se;if(be!==null&&(gt=b.get(be),pt=xe,pt.setIndex(gt)),te.isMesh)Q.wireframe===!0?(Ee.setLineWidth(Q.wireframeLinewidth*gn()),pt.setMode(Z.LINES)):pt.setMode(Z.TRIANGLES);else if(te.isLine){let on=Q.linewidth;on===void 0&&(on=1),Ee.setLineWidth(on*gn()),te.isLineSegments?pt.setMode(Z.LINES):te.isLineLoop?pt.setMode(Z.LINE_LOOP):pt.setMode(Z.LINE_STRIP)}else te.isPoints?pt.setMode(Z.POINTS):te.isSprite&&pt.setMode(Z.TRIANGLES);if(te.isBatchedMesh)if(St.get("WEBGL_multi_draw"))pt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const on=te._multiDrawStarts,Ne=te._multiDrawCounts,vn=te._multiDrawCount,ot=be?b.get(be).bytesPerElement:1,Br=Oe.get(Q).currentProgram.getUniforms();for(let an=0;an<vn;an++)Br.setValue(Z,"_gl_DrawID",an),pt.render(on[an]/ot,Ne[an])}else if(te.isInstancedMesh)pt.renderInstances(De,Ut,te.count);else if(ie.isInstancedBufferGeometry){const on=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ne=Math.min(ie.instanceCount,on);pt.renderInstances(De,Ut,Ne)}else pt.render(De,Ut)};function Dp(C,$,ie,Q){k!==null&&C.isNodeMaterial&&k.setObject(Q,C),ct===!0&&ae.setState(C,ie,!1),C.transparent===!0&&C.side===Bi&&C.forceSinglePass===!1?(C.side=Nn,C.needsUpdate=!0,_o(C,$,Q),C.side=os,C.needsUpdate=!0,_o(C,$,Q),C.side=Bi):_o(C,$,Q)}this.compile=function(C,$,ie=null){ie===null&&(ie=C),k!==null&&k.renderStart(C,$,ie),E=oe.get(ie),E.init($),M.push(E),ie.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),C!==ie&&C.traverseVisible(function(te){te.isLight&&te.layers.test($.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),_t=this.localClippingEnabled,ct=ae.init(this.clippingPlanes,_t),ct===!0&&ae.setGlobalState(this.clippingPlanes,$),k!==null&&_e.render(E.state.shadowsArray,ie,$);const Q=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Me=te.material;if(Me)if(Array.isArray(Me))for(let Le=0;Le<Me.length;Le++){const ye=Me[Le];Dp(ye,ie,$,te),Q.add(ye)}else Dp(Me,ie,$,te),Q.add(Me)}),E=M.pop(),k!==null&&k.renderEnd(),Q},this.compileAsync=function(C,$,ie=null){const Q=this.compile(C,$,ie);return new Promise(te=>{function Me(){if(Q.forEach(function(Le){const be=Oe.get(Le).currentProgram;(be===void 0||be.isReady())&&Q.delete(Le)}),Q.size===0){te(C);return}setTimeout(Me,10)}St.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let tu=null;function yy(C){tu&&tu(C)}function Np(){zr.stop()}function Ip(){zr.start()}const zr=new xx;zr.setAnimationLoop(yy),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(C){tu=C,he.setAnimationLoop(C),C===null?zr.stop():zr.start()},he.addEventListener("sessionstart",Np),he.addEventListener("sessionend",Ip),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(C,$);const ie=he.enabled===!0&&he.isPresenting===!0,Q=T!==null&&(Y===null||ie)&&T.begin(A,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera($),$=he.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,$,Y),E=oe.get(C,M.length),E.init($),E.state.textureUnits=Be.getTextureUnits(),M.push(E),tt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?We.setFromArrayCamera($):pe.setFromProjectionMatrix(tt,fi,$.reversedDepth),_t=this.localClippingEnabled,ct=ae.init(this.clippingPlanes,_t),w=Se.get(C,y.length),w.init(),y.push(w),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){const Le=A.xr.getDepthSensingMesh();Le!==null&&nu(Le,$,-1/0,A.sortObjects)}nu(C,$,0,A.sortObjects),w.finish(),k!==null&&k.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(ue,Re),sn=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,sn&&G.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),ct===!0&&ae.beginShadows();const te=E.state.shadowsArray;if(_e.render(te,C,$),ct===!0&&ae.endShadows(),(Q&&T.hasRenderPass())===!1){const Le=w.opaque,ye=w.transmissive;if(E.setupLights(),$.isArrayCamera){const be=$.cameras;if(ye.length>0)for(let Ie=0,Ve=be.length;Ie<Ve;Ie++){const Je=be[Ie];kp(Le,ye,C,Je)}sn&&G.render(C);for(let Ie=0,Ve=be.length;Ie<Ve;Ie++){const Je=be[Ie];Up(w,C,Je,Je.viewport)}}else ye.length>0&&kp(Le,ye,C,$),sn&&G.render(C),Up(w,C,$)}Y!==null&&B===0&&(Be.updateMultisampleRenderTarget(Y),Be.updateRenderTargetMipmap(Y)),Q&&T.end(A),C.isScene===!0&&C.onAfterRender(A,C,$),ve.resetDefaultState(),H=-1,J=null,M.pop(),M.length>0?(E=M[M.length-1],Be.setTextureUnits(E.state.textureUnits),ct===!0&&ae.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,k!==null&&k.renderEnd()};function nu(C,$,ie,Q){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){const Le=$.isArrayCamera?We:pe;if(!C.frustumCulled||C.intersectsFrustum(Le)){Q&&It.setFromMatrixPosition(C.matrixWorld).applyMatrix4(tt);const ye=de.update(C),be=C.material;be.visible&&w.push(C,ye,be,ie,It.z,null,$)}}else if(C.isMesh||C.isLine||C.isPoints){const Le=$.isArrayCamera?We:pe;if(!C.frustumCulled||C.intersectsFrustum(Le)){const ye=de.update(C),be=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),It.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),It.copy(ye.boundingSphere.center)),It.applyMatrix4(C.matrixWorld).applyMatrix4(tt)),Array.isArray(be)){const Ie=ye.groups;for(let Ve=0,Je=Ie.length;Ve<Je;Ve++){const De=Ie[Ve],Qe=be[De.materialIndex];Qe&&Qe.visible&&w.push(C,ye,Qe,ie,It.z,De,$)}}else be.visible&&w.push(C,ye,be,ie,It.z,null,$)}}}const Me=C.children;for(let Le=0,ye=Me.length;Le<ye;Le++)nu(Me[Le],$,ie,Q)}function Up(C,$,ie,Q){const{opaque:te,transmissive:Me,transparent:Le}=C;E.setupLightsView(ie),ct===!0&&ae.setGlobalState(A.clippingPlanes,ie),Q&&Ee.viewport(ne.copy(Q)),te.length>0&&ka(te,$,ie),Me.length>0&&ka(Me,$,ie),Le.length>0&&ka(Le,$,ie),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function kp(C,$,ie,Q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){const De=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new mi(1,1,{generateMipmaps:!0,type:De?Li:Fn,minFilter:vr,samples:Math.max(4,Mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const Me=E.state.transmissionRenderTarget[Q.id],Le=Q.viewport||ne;Me.setSize(Le.z*A.transmissionResolutionScale,Le.w*A.transmissionResolutionScale);const ye=A.getRenderTarget(),be=A.getActiveCubeFace(),Ie=A.getActiveMipmapLevel();A.setRenderTarget(Me),A.getClearColor(F),R=A.getClearAlpha(),R<1&&A.setClearColor(16777215,.5),A.clear(),sn&&G.render(ie);const Ve=A.toneMapping;A.toneMapping=$i;const Je=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),ct===!0&&ae.setGlobalState(A.clippingPlanes,Q),ka(C,ie,Q),Be.updateMultisampleRenderTarget(Me),Be.updateRenderTargetMipmap(Me),St.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Qe=0,Ut=$.length;Qe<Ut;Qe++){const gt=$[Qe],{object:pt,geometry:on,material:Ne,group:vn}=gt;if(Ne.side===Bi&&pt.layers.test(Q.layers)){const ot=Ne.side;Ne.side=Nn,Ne.needsUpdate=!0,Fp(pt,ie,Q,on,Ne,vn),Ne.side=ot,Ne.needsUpdate=!0,De=!0}}De===!0&&(Be.updateMultisampleRenderTarget(Me),Be.updateRenderTargetMipmap(Me))}A.setRenderTarget(ye,be,Ie),A.setClearColor(F,R),Je!==void 0&&(Q.viewport=Je),A.toneMapping=Ve}function ka(C,$,ie){const Q=$.isScene===!0?$.overrideMaterial:null;for(let te=0,Me=C.length;te<Me;te++){const Le=C[te],{object:ye,geometry:be,group:Ie}=Le;let Ve=Le.material;Ve.allowOverride===!0&&Q!==null&&(Ve=Q),ye.layers.test(ie.layers)&&Fp(ye,$,ie,be,Ve,Ie)}}function Fp(C,$,ie,Q,te,Me){k!==null&&te.isNodeMaterial&&k.setObject(C,te),C.onBeforeRender(A,$,ie,Q,te,Me),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(A,$,ie,Q,C,Me),te.transparent===!0&&te.side===Bi&&te.forceSinglePass===!1?(te.side=Nn,te.needsUpdate=!0,A.renderBufferDirect(ie,$,Q,te,C,Me),te.side=os,te.needsUpdate=!0,A.renderBufferDirect(ie,$,Q,te,C,Me),te.side=Bi):A.renderBufferDirect(ie,$,Q,te,C,Me),C.onAfterRender(A,$,ie,Q,te,Me)}function Op(C){let $=0;for(const ie of C)ie.texture!==null&&$++;return $}function _o(C,$,ie){$.isScene!==!0&&($=wn);const Q=Oe.get(C),te=E.state.lights,Me=E.state.shadowsArray,Le=te.state.version,ye=ce.getParameters(C,te.state,Me,$,ie,E.state.lightProbeGridArray),be=ce.getProgramCacheKey(ye);let Ie=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?$.environment:null,Q.fog=$.fog;const Ve=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=I.get(C.envMap||Q.environment,Ve),Q.envMapRotation=Q.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,Ie===void 0&&(C.addEventListener("dispose",dt),Ie=new Map,Q.programs=Ie,Q.programVariants=new Map);let Je=Ie.get(be);if(Je!==void 0){if(Q.currentProgram===Je&&Q.lightsStateVersion===Le)return Bp(C,ye),Je}else ye.uniforms=ce.getUniforms(C),k!==null&&C.isNodeMaterial&&k.build(C,ie,ye),C.onBeforeCompile(ye,A),Je=ce.acquireProgram(ye,be),Ie.set(be,Je),Q.uniforms=ye.uniforms;const De=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(De.clippingPlanes=ae.uniform),Bp(C,ye),Q.needsLights=wy(C),Q.lightsStateVersion=Le,Q.needsLights&&(De.ambientLightColor.value=te.state.ambient,De.lightProbe.value=te.state.probe,De.sunLights.value=te.state.sun,De.sunLightShadows.value=te.state.sunShadow,De.directionalLights.value=te.state.directional,De.directionalLightShadows.value=te.state.directionalShadow,De.spotLights.value=te.state.spot,De.spotLightShadows.value=te.state.spotShadow,De.rectAreaLights.value=te.state.rectArea,De.ltc_1.value=te.state.rectAreaLTC1,De.ltc_2.value=te.state.rectAreaLTC2,De.pointLights.value=te.state.point,De.pointLightShadows.value=te.state.pointShadow,De.hemisphereLights.value=te.state.hemi,De.sunShadowMatrix.value=te.state.sunShadowMatrix,De.sunShadowCascade.value=te.state.sunShadowCascade,De.directionalShadowMatrix.value=te.state.directionalShadowMatrix,De.spotLightMatrix.value=te.state.spotLightMatrix,De.spotLightMap.value=te.state.spotLightMap,De.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=Op(E.state.lightProbeGridArray),Q.currentProgram=Je,Q.uniformsList=null,Je}function Sy(C,$,ie,Q,te){const Me=Oe.get(C),Le=Me.currentProgram.id+","+Q+","+te;let ye=Me.programVariants.get(Le);return ye===void 0?(ye=_o(C,$,ie),Me.programVariants.set(Le,ye)):(Me.currentProgram=ye,Me.uniformsList=null,Me.outputColorSpace=Q,Me.toneMapping=te),ye}function zp(C){if(C.uniformsList===null){const $=C.currentProgram.getUniforms();C.uniformsList=Kl.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Bp(C,$){const ie=Oe.get(C);ie.outputColorSpace=$.outputColorSpace,ie.batching=$.batching,ie.batchingColor=$.batchingColor,ie.instancing=$.instancing,ie.instancingColor=$.instancingColor,ie.instancingMorph=$.instancingMorph,ie.skinning=$.skinning,ie.morphTargets=$.morphTargets,ie.morphNormals=$.morphNormals,ie.morphColors=$.morphColors,ie.morphTargetsCount=$.morphTargetsCount,ie.numClippingPlanes=$.numClippingPlanes,ie.numIntersection=$.numClipIntersection,ie.vertexAlphas=$.vertexAlphas,ie.vertexTangents=$.vertexTangents,ie.toneMapping=$.toneMapping}function My(C,$,ie,Q,te){$.isScene!==!0&&($=wn),Be.resetTextureUnits();const Me=$.fog,Le=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?$.environment:null,ye=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:et.workingColorSpace,be=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ie=I.get(Q.envMap||Le,be),Ve=Q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Je=!!ie.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),De=!!ie.morphAttributes.position,Qe=!!ie.morphAttributes.normal,Ut=!!ie.morphAttributes.color;let gt=$i;Q.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(gt=A.toneMapping);const pt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,on=pt!==void 0?pt.length:0,Ne=Oe.get(Q),vn=E.state.lights;if(ct===!0&&(_t===!0||C!==J)){const wt=C===J&&Q.id===H;ae.setState(Q,C,wt)}let ot=!1,Br=!1;Q.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==vn.state.version||te.isBatchedMesh&&Ne.batching===!1||!te.isBatchedMesh&&Ne.batching===!0||te.isBatchedMesh&&Ne.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ne.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ne.instancing===!1||!te.isInstancedMesh&&Ne.instancing===!0||te.isSkinnedMesh&&Ne.skinning===!1||!te.isSkinnedMesh&&Ne.skinning===!0||te.isInstancedMesh&&Ne.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ne.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ne.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ne.instancingMorph===!1&&te.morphTexture!==null||Ne.envMap!==Ie||Q.fog===!0&&Ne.fog!==Me||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ae.numPlanes||Ne.numIntersection!==ae.numIntersection)||Ne.vertexAlphas!==Ve||Ne.vertexTangents!==Je||Ne.morphTargets!==De||Ne.morphNormals!==Qe||Ne.morphColors!==Ut||Ne.morphTargetsCount!==on||Ne.numLightProbeGrids!==Op(E.state.lightProbeGridArray)?ot=!0:(Ne.outputColorSpace!==ye||Ne.toneMapping!==gt)&&(Br=!0):(ot=!0,Ne.__version=Q.version);let an=Ne.currentProgram;(ot===!0||Br===!0)&&(an=Br===!0?Sy(Q,$,te,ye,gt):_o(Q,$,te),k&&Q.isNodeMaterial&&k.onUpdateProgram(Q,an,Ne));let Fa=!1,nr=!1,Gr=!1;const it=an.getUniforms(),Qt=Ne.uniforms;if(Ee.useProgram(an.program)&&(Fa=!0,nr=!0,Gr=!0),Q.id!==H&&(H=Q.id,nr=!0),Fa||J!==C){Ee.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),it.setValue(Z,"projectionMatrix",C.projectionMatrix),it.setValue(Z,"viewMatrix",C.matrixWorldInverse);const Yt=it.map.cameraPosition;Yt!==void 0&&Yt.setValue(Z,Xt.setFromMatrixPosition(C.matrixWorld)),Mt.logarithmicDepthBuffer&&it.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&it.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,nr=!0,Gr=!0)}if(Ne.needsLights&&(vn.state.sunShadowMap.length>0&&it.setValue(Z,"sunShadowMap",vn.state.sunShadowMap,Be),vn.state.directionalShadowMap.length>0&&it.setValue(Z,"directionalShadowMap",vn.state.directionalShadowMap,Be),vn.state.spotShadowMap.length>0&&it.setValue(Z,"spotShadowMap",vn.state.spotShadowMap,Be),vn.state.pointShadowMap.length>0&&it.setValue(Z,"pointShadowMap",vn.state.pointShadowMap,Be)),te.isSkinnedMesh){it.setOptional(Z,te,"bindMatrix"),it.setOptional(Z,te,"bindMatrixInverse");const wt=te.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),it.setValue(Z,"boneTexture",wt.boneTexture,Be))}te.isBatchedMesh&&(it.setOptional(Z,te,"batchingTexture"),it.setValue(Z,"batchingTexture",te._matricesTexture,Be),it.setOptional(Z,te,"batchingIdTexture"),it.setValue(Z,"batchingIdTexture",te._indirectTexture,Be),it.setOptional(Z,te,"batchingColorTexture"),te._colorsTexture!==null&&it.setValue(Z,"batchingColorTexture",te._colorsTexture,Be));const ni=ie.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&le.update(te,ie,an),(nr||Ne.receiveShadow!==te.receiveShadow)&&(Ne.receiveShadow=te.receiveShadow,it.setValue(Z,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&$.environment!==null&&(Qt.envMapIntensity.value=$.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=bC()),nr){if(it.setValue(Z,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&Ey(Qt,Gr),Me&&Q.fog===!0&&ge.refreshFogUniforms(Qt,Me),ge.refreshMaterialUniforms(Qt,Q,j,X,E.state.transmissionRenderTarget[C.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const wt=S;let Yt=0;for(const Di of E.state.lightProbeGridArray)Di.texture!==null&&(wt.textures[Yt]=Di.texture,wt.min[Yt]=Di.boundingBox.min,wt.max[Yt]=Di.boundingBox.max,wt.resolution[Yt]=Di.resolution,Yt++);for(const Di in wt)wt[Di].length=Yt;Qt.probesSH.value=wt.textures,Qt.probesMin.value=wt.min,Qt.probesMax.value=wt.max,Qt.probesResolution.value=wt.resolution}Kl.upload(Z,zp(Ne),Qt,Be)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Kl.upload(Z,zp(Ne),Qt,Be),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&it.setValue(Z,"center",te.center),it.setValue(Z,"modelViewMatrix",te.modelViewMatrix),it.setValue(Z,"normalMatrix",te.normalMatrix),it.setValue(Z,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){const wt=Q.uniformsGroups;for(let Yt=0,Di=wt.length;Yt<Di;Yt++){const Hp=wt[Yt];ke.update(Hp,an),ke.bind(Hp,an)}}return an}function Ey(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.sunLights.needsUpdate=$,C.sunLightShadows.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function wy(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,$,ie){const Q=Oe.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Oe.get(C.texture).__webglTexture=$,Oe.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ie,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){const ie=Oe.get(C);ie.__webglFramebuffer=$,ie.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,ie=0){Y=C,W=$,B=ie;let Q=null,te=!1,Me=!1;if(C){const ye=Oe.get(C);if(ye.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(Z.FRAMEBUFFER,ye.__webglFramebuffer),ne.copy(C.viewport),z.copy(C.scissor),V=C.scissorTest,Ee.viewport(ne),Ee.scissor(z),Ee.setScissorTest(V),H=-1;return}else if(ye.__webglFramebuffer===void 0)Be.setupRenderTarget(C);else if(ye.__hasExternalTextures)Be.rebindTextures(C,Oe.get(C.texture).__webglTexture,Oe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ve=C.depthTexture;if(ye.__boundDepthTexture!==Ve){if(Ve!==null&&Oe.has(Ve)&&(C.width!==Ve.image.width||C.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(C)}}const be=C.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Me=!0);const Ie=Oe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ie[$])?Q=Ie[$][ie]:Q=Ie[$],te=!0):C.samples>0&&Be.useMultisampledRTT(C)===!1?Q=Oe.get(C).__webglMultisampledFramebuffer:Array.isArray(Ie)?Q=Ie[ie]:Q=Ie,ne.copy(C.viewport),z.copy(C.scissor),V=C.scissorTest}else ne.copy(Ae).multiplyScalar(j).floor(),z.copy(re).multiplyScalar(j).floor(),V=Ce;if(ie!==0&&(Q=L),Ee.bindFramebuffer(Z.FRAMEBUFFER,Q)&&Ee.drawBuffers(C,Q),Ee.viewport(ne),Ee.scissor(z),Ee.setScissorTest(V),te){const ye=Oe.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye.__webglTexture,ie)}else if(Me){const ye=$;for(let be=0;be<C.textures.length;be++){const Ie=Oe.get(C.textures[be]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+be,Ie.__webglTexture,ie,ye)}}else if(C!==null&&ie!==0){const ye=Oe.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ye.__webglTexture,ie)}H=-1};function Gp(C){const $=Oe.get(C);return($.__readFormat!==C.format||$.__readType!==C.type)&&($.__readFormat=C.format,$.__readType=C.type,$.__formatReadable=Mt.textureFormatReadable(C.format),$.__typeReadable=Mt.textureTypeReadable(C.type)),$}this.readRenderTargetPixels=function(C,$,ie,Q,te,Me,Le,ye=0){if(!(C&&C.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(be=be[Le],Array.isArray(be)&&(be=be[0])),be){Ee.bindFramebuffer(Z.FRAMEBUFFER,be);try{const Ie=C.textures[ye],Ve=Ie.format,Je=Ie.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ye);const De=Gp(Ie);if(De.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-Q&&ie>=0&&ie<=C.height-te&&Z.readPixels($,ie,Q,te,me.convert(Ve),me.convert(Je),Me)}finally{const Ie=Y!==null?Oe.get(Y).__webglFramebuffer:null;Ee.bindFramebuffer(Z.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(C,$,ie,Q,te,Me,Le,ye=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Le!==void 0&&(be=be[Le],Array.isArray(be)&&(be=be[0])),be)if($>=0&&$<=C.width-Q&&ie>=0&&ie<=C.height-te){Ee.bindFramebuffer(Z.FRAMEBUFFER,be);const Ie=C.textures[ye],Ve=Ie.format,Je=Ie.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ye);const De=Gp(Ie);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Qe),Z.bufferData(Z.PIXEL_PACK_BUFFER,Me.byteLength,Z.STREAM_READ),Z.readPixels($,ie,Q,te,me.convert(Ve),me.convert(Je),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const Ut=Y!==null?Oe.get(Y).__webglFramebuffer:null;Ee.bindFramebuffer(Z.FRAMEBUFFER,Ut);const gt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await L1(Z,gt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Qe),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Me),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Qe),Z.deleteSync(gt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,ie=0){const Q=Math.pow(2,-ie),te=Math.floor(C.image.width*Q),Me=Math.floor(C.image.height*Q),Le=$!==null?$.x:0,ye=$!==null?$.y:0;Be.setTexture2D(C,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ie,0,0,Le,ye,te,Me),Ee.unbindTexture()},this.copyTextureToTexture=function(C,$,ie=null,Q=null,te=0,Me=0){let Le,ye,be,Ie,Ve,Je,De,Qe,Ut;const gt=C.isCompressedTexture?C.mipmaps[Me]:C.image;if(ie!==null)Le=ie.max.x-ie.min.x,ye=ie.max.y-ie.min.y,be=ie.isBox3?ie.max.z-ie.min.z:1,Ie=ie.min.x,Ve=ie.min.y,Je=ie.isBox3?ie.min.z:0;else{const it=Math.pow(2,-te);Le=Math.floor(gt.width*it),ye=Math.floor(gt.height*it),C.isDataArrayTexture?be=gt.depth:C.isData3DTexture?be=Math.floor(gt.depth*it):be=1,Ie=0,Ve=0,Je=0}Q!==null?(De=Q.x,Qe=Q.y,Ut=Q.z):(De=0,Qe=0,Ut=0);const pt=me.convert($.format),on=me.convert($.type);let Ne;$.isData3DTexture?(Be.setTexture3D($,0),Ne=Z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Be.setTexture2DArray($,0),Ne=Z.TEXTURE_2D_ARRAY):(Be.setTexture2D($,0),Ne=Z.TEXTURE_2D),Ee.activeTexture(Z.TEXTURE0),Ee.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,$.flipY),Ee.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Ee.pixelStorei(Z.UNPACK_ALIGNMENT,$.unpackAlignment);const vn=Ee.getParameter(Z.UNPACK_ROW_LENGTH),ot=Ee.getParameter(Z.UNPACK_IMAGE_HEIGHT),Br=Ee.getParameter(Z.UNPACK_SKIP_PIXELS),an=Ee.getParameter(Z.UNPACK_SKIP_ROWS),Fa=Ee.getParameter(Z.UNPACK_SKIP_IMAGES);Ee.pixelStorei(Z.UNPACK_ROW_LENGTH,gt.width),Ee.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,gt.height),Ee.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ie),Ee.pixelStorei(Z.UNPACK_SKIP_ROWS,Ve),Ee.pixelStorei(Z.UNPACK_SKIP_IMAGES,Je);const nr=C.isDataArrayTexture||C.isData3DTexture,Gr=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){const it=Oe.get(C),Qt=Oe.get($),ni=Oe.get(it.__renderTarget),wt=Oe.get(Qt.__renderTarget);Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,ni.__webglFramebuffer),Ee.bindFramebuffer(Z.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Yt=0;Yt<be;Yt++)nr&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Oe.get(C).__webglTexture,te,Je+Yt),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Oe.get($).__webglTexture,Me,Ut+Yt)),Z.blitFramebuffer(Ie,Ve,Ie+Le,Ve+ye,De,Qe,De+Le,Qe+ye,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||Oe.has(C)){const it=Oe.get(C),Qt=Oe.get($);Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,D),Ee.bindFramebuffer(Z.DRAW_FRAMEBUFFER,O);for(let ni=0;ni<be;ni++)nr?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,it.__webglTexture,te,Je+ni):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,it.__webglTexture,te),Gr?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qt.__webglTexture,Me,Ut+ni):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Qt.__webglTexture,Me),te!==0?Z.blitFramebuffer(Ie,Ve,Ie+Le,Ve+ye,De,Qe,De+Le,Qe+ye,Z.COLOR_BUFFER_BIT,Z.NEAREST):Gr?Z.copyTexSubImage3D(Ne,Me,De,Qe,Ut+ni,Ie,Ve,Le,ye):Z.copyTexSubImage2D(Ne,Me,De,Qe,Ie,Ve,Le,ye);Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Gr?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(Ne,Me,De,Qe,Ut,Le,ye,be,pt,on,gt.data):$.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ne,Me,De,Qe,Ut,Le,ye,be,pt,gt.data):Z.texSubImage3D(Ne,Me,De,Qe,Ut,Le,ye,be,pt,on,gt):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Me,De,Qe,Le,ye,pt,on,gt.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Me,De,Qe,gt.width,gt.height,pt,gt.data):Z.texSubImage2D(Z.TEXTURE_2D,Me,De,Qe,Le,ye,pt,on,gt);Ee.pixelStorei(Z.UNPACK_ROW_LENGTH,vn),Ee.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ot),Ee.pixelStorei(Z.UNPACK_SKIP_PIXELS,Br),Ee.pixelStorei(Z.UNPACK_SKIP_ROWS,an),Ee.pixelStorei(Z.UNPACK_SKIP_IMAGES,Fa),Me===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ne),Ee.unbindTexture()},this.initRenderTarget=function(C){Oe.get(C).__webglFramebuffer===void 0&&Be.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Be.setTextureCube(C,0):C.isData3DTexture?Be.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Be.setTexture2DArray(C,0):Be.setTexture2D(C,0),Ee.unbindTexture()},this.resetState=function(){W=0,B=0,Y=null,Ee.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),n.unpackColorSpace=et._getUnpackColorSpace()}}const Px="Hundred",Lx="clareira-lang",Kf=typeof window<"u"&&typeof localStorage<"u";let Mp=Kf&&localStorage.getItem(Lx)||(Kf&&navigator.language.toLowerCase().startsWith("pt")?"pt":"en");const Dx=()=>Mp;function RC(t){Mp=t,Kf&&(localStorage.setItem(Lx,t),document.documentElement.lang=t==="pt"?"pt-BR":"en")}const N=(t,e)=>Mp==="en"?e:t,Dc={grass:8172367,dirt:10516554,sand:14995594,water:4165586,rock:9146263,wood:14723164,path:12166014,soil:7227948},PC=14272416,LC=10111538,DC=10473704,Nx=8015658,NC=3112250,IC=15894062,UC=8225161,kC=()=>({branch:0,stone:0,wood:0,fish:0,cooked:0,veg:0,egg:0}),$n={branch:10,stone:20,wood:60,fish:5,cooked:5,veg:10,egg:6},FC={cooked:55,fish:22,veg:30,egg:28},OC=()=>({rod:!1,axe:!1,pickaxe:!1,hoe:!1,shovel:!1,bucket:!1}),zC={get rod(){return N("uma vara de pesca","a fishing rod")},get axe(){return N("um machado","an axe")},get pickaxe(){return N("uma picareta","a pickaxe")},get hoe(){return N("uma enxada","a hoe")},get shovel(){return N("uma pá","a shovel")},get bucket(){return N("um balde","a bucket")}},Rt={fire:{branch:3,stone:2},rod:{branch:2},axe:{branch:2,stone:2},pickaxe:{branch:2,stone:3,wood:4},hoe:{branch:2,stone:1,wood:2},shovel:{branch:2,stone:1,wood:3},bucket:{wood:3},torch:{branch:1,wood:1},path:{stone:1},bridge:{wood:2},fence:{wood:1},gate:{wood:2},raise:{stone:2}},Ix={bed:10,table:6,chair:3,chest:5},BC={get bed(){return N("cama","bed")},get table(){return N("mesa","table")},get chair(){return N("cadeira","chair")},get chest(){return N("baú","chest")}},Ux=8,GC=2,Rn=2,id=4,HC=4,Jf=.1,Kr=(t,e)=>t+e*Rn+(e?Jf:0),VC=25,WC=2,XC=3,$C=2,YC=3,jC=2.5,qC=.5,ZC=3,KC=1.5,t0=.6,n0=1.2,JC=.5,i0=[0,1,5,10,20],QC=2.5,eR=1.6,Jt=600,Wo=.625,tR=2*Jt,nR=Jt,iR=100/(1.5*Jt),rR=100/Jt,r0=100/Jt,sR=Jt,oR=.35,kx=.5*Jt,s0=3,aR=4,Si=5,lR=4,rd=.4*Jt,cR=12,uR=10,dR=2*Jt,fR=2*Jt,hR=1.2*Jt,pR=["agricultor","lenhador","pedreiro","pastor","pescador"],bl={get lenhador(){return N("Lenhador","Woodcutter")},get agricultor(){return N("Agricultor","Farmer")},get pastor(){return N("Pastor","Herder")},get pedreiro(){return N("Pedreiro","Mason")},get pescador(){return N("Pescador","Fisher")}},mR=1.5,Cl=["Ana","Bruno","Carla","Davi","Elisa","Felipe","Gabi","Heitor","Iara","João","Lia","Marcos","Nina","Otto","Paula","Rui","Sofia","Téo","Vera","Yuri"];function gR(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function sd(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Rl(t,e,n){let i=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(n,1442695041);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967295}function o0(t){return t*t*(3-2*t)}function vR(t,e,n){const i=Math.floor(t),r=Math.floor(e),s=o0(t-i),o=o0(e-r),a=Rl(i,r,n),l=Rl(i+1,r,n),c=Rl(i,r+1,n),v=Rl(i+1,r+1,n),p=a+(l-a)*s,u=c+(v-c)*s;return p+(u-p)*o}function od(t,e,n,i=4){let r=.5,s=1,o=0,a=0;for(let l=0;l<i;l++)o+=r*vR(t*s,e*s,n+l*101),a+=r,r*=.5,s*=2;return o/a}const ba=100,Ri=1,Ds=.9,_R=.64,xR=.45,yR=3;function SR(t){const e=Math.floor((t-xR)*10);return Math.min(yR,Math.max(0,e))}const Jl=1.2,MR=.050625,ER=.12,a0=.03,wR=.02;function ut(t,e){return e*ba+t}function TR(t){const e=ba,n=gR(t),i=sd(n^2654435769),r=e*e,s=new Float32Array(r),o=new Float32Array(r);for(let m=0;m<e;m++)for(let h=0;h<e;h++){const x=ut(h,m);s[x]=od(h/26,m/26,n,4),o[x]=od(h/20,m/20,n+7,3)}const a=bR(s,i,e);PR(a,i,e);const l=new Uint8Array(a);for(let m=0;m<e;m++)for(let h=0;h<e;h++)if(a[ut(h,m)])for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++){const d=h+g,f=m+x;d<0||f<0||d>=e||f>=e||i()<.5&&(l[ut(d,f)]=1)}CR(l,e);const c=new Array(r);for(let m=0;m<e;m++)for(let h=0;h<e;h++){const x=ut(h,m);if(l[x]){c[x]={h:Ds,ground:"water",deco:"none"};continue}let g="grass";s[x]>_R?g="rock":o[x]<.36&&(g="dirt"),c[x]={h:Ri+SR(s[x]),ground:g,deco:"none"}}const v=new Uint8Array(r);for(let m=0;m<e;m++)for(let h=0;h<e;h++){const x=ut(h,m);l[x]||(LR(c,h,m,e,"water")||RR(l,h,m,e,2)>=9&&od(h/5,m/5,n+11,2)>.5)&&(v[x]=1)}for(let m=0;m<r;m++){if(!v[m])continue;const h=c[m];h.ground="sand",h.h=Math.min(h.h,Ri)}for(let m=0;m<e;m++)for(let h=0;h<e;h++){const x=ut(h,m),g=c[x];g.ground!=="grass"||g.deco!=="none"||DR(c,h,m,e)||o[x]>.52&&i()<MR&&(g.deco="tree",g.tree=AR(i))}const p=sd(n^3087419);for(let m=0;m<r;m++)l[m]&&p()<ER&&(c[m].fish=p()*Math.PI*2);const u=sd(n^1779033703);for(let m=0;m<r;m++){const h=c[m];if(h.deco!=="none"||h.ground!=="grass"&&h.ground!=="dirt"&&h.ground!=="sand")continue;const x=u();x<a0?h.item={kind:"branch",yaw:u()*Math.PI*2}:x<a0+wR&&(h.item={kind:"stone",yaw:u()*Math.PI*2})}return{seed:t,size:e,columns:c}}function AR(t){const e=2.55+t()*.55,n=.85+t()*.3,i=.5+t()*.15,r=3+Math.floor(t()*3),s=[];for(let o=0;o<r;o++)s.push({at:.35+t()*.5,yaw:t()*Math.PI*2,tilt:.6+t()*.5,len:.5+t()*.4,leaf:.28+t()*.1});return{scale:e,tint:n,crown:i,branches:s}}function bR(t,e,n){const i=n-1,r=new Uint8Array(n*n),s=22+e()*(n-44),o=Math.max(8,Math.min(n-9,s+(e()-.5)*16)),a=e()*Math.PI*2,l=.08+e()*.05;let c=-1;for(let v=i;v>=0;v--){const p=(i-v)/i,u=Math.round(s+(o-s)*p+Math.sin(v*l+a)*1.2);if(c>=0)for(let m=Math.min(c,u);m<=Math.max(c,u);m++)r[ut(m,v+1)]=1;r[ut(u,v)]=1,c=u}return r}function CR(t,e){const n=[];for(let i=0;i<e;i++)for(let r=0;r<e;r++){const s=ut(r,i);if(!t[s])continue;r>0&&t[ut(r-1,i)]||r<e-1&&t[ut(r+1,i)]||i>0&&t[ut(r,i-1)]||i<e-1&&t[ut(r,i+1)]||n.push(s)}for(const i of n)t[i]=0}function RR(t,e,n,i,r){let s=0;for(let o=-r;o<=r;o++)for(let a=-r;a<=r;a++){const l=e+a,c=n+o;l<0||c<0||l>=i||c>=i||t[ut(l,c)]&&s++}return s}function PR(t,e,n){const r=[];for(let p=14;p<n-14;p++)for(let u=14;u<n-14;u++)t[ut(u,p)]&&r.push(ut(u,p));if(r.length===0)return;const s=r[Math.floor(e()*r.length)],o=s%n,a=Math.floor(s/n),l=2.5+e()*1.5,c=e()*Math.PI*2,v=Math.ceil(l*1.5)+1;for(let p=-v;p<=v;p++)for(let u=-v;u<=v;u++){const m=o+u,h=a+p;if(m<0||h<0||m>=n||h>=n)continue;const x=Math.hypot(u,p),g=Math.atan2(p,u),d=l*(1+.25*Math.sin(3*g+c));x<=d&&(t[ut(m,h)]=1)}}function LR(t,e,n,i,r){for(let s=-1;s<=1;s++)for(let o=-1;o<=1;o++){const a=e+o,l=n+s;if(!(a<0||l<0||a>=i||l>=i)&&t[ut(a,l)].ground===r)return!0}return!1}function DR(t,e,n,i){for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++){if(s===0&&r===0)continue;const o=e+s,a=n+r;if(!(o<0||a<0||o>=i||a>=i)&&t[ut(o,a)].deco!=="none")return!0}return!1}function NR(t,e,n){const i=ba,r=i/2,s={sim:.05*Jt},o=()=>s.sim/Jt%1;return{scene:t,world:e,cols:e.columns,n:i,N:i*i,half:r,cellX:a=>a%i-r+.5,cellZ:a=>Math.floor(a/i)-r+.5,time:s,tod:o,isNight:()=>o()>=Wo,dayFactor(){const a=o();return a<.04?a/.04:a<Wo-.05?1:a<Wo+.01?1-(a-(Wo-.05))/.06:0},event:n}}const Fx=["idle","walk","gather","chop","mine","fish","build","cook","eat","sit","sleep"],cr=.7,IR=.7,l0=[3108784,11551535,4168266,9064368,13214247,2792090,13658778,5921370];function UR(t,e){const n=new ei(1,1,1),i=new Dr(.035,.035,2.2,5);i.translate(0,1.1,0);const r=new Dr(1,1,1,5);r.translate(0,.5,0);const s=new ls(.1,.3,6),o=new go(1,8,6),a=new xp(.45,.6,24);a.rotateX(-Math.PI/2);const l={box:n,skin:new nt({color:15843965}),pants:new nt({color:3882826}),hair:new nt({color:4861466}),wood:t,stone:e,fish:new nt({color:15894062}),cooked:new nt({color:10115626}),veg:new nt({color:15238698}),egg:new nt({color:16051932}),bucket:new nt({color:6258585}),hat:new nt({color:5914146}),flame:new es({color:16752688}),ring:new es({color:16769126,transparent:!0,opacity:.9,depthWrite:!1}),ringGeo:a,rodGeo:i,stickGeo:r,flameGeo:s,fishGeo:o,shirts:new Map,dispose(){for(const c of[n,i,r,s,o,a])c.dispose();for(const c of[l.skin,l.pants,l.hair,l.fish,l.cooked,l.veg,l.egg,l.bucket,l.hat,l.flame,l.ring,...l.shirts.values()])c.dispose()}};return l}function kR(t,e,n=!1){let i=t.shirts.get(e);i||(i=new nt({color:e}),t.shirts.set(e,i));const r=new hn;r.rotation.order="YXZ";const s=new hn;s.position.y=cr,r.add(s);const o=.12,a=(d,f,_,S)=>{const w=new mt(t.box,d);return w.position.set(f,_,0),w.scale.set(...S),w.castShadow=!0,w.receiveShadow=!0,w},l=[];for(const d of[-.15,.15]){const f=new hn;f.position.set(d,cr,0),f.add(a(t.pants,0,-.35+o/2,[.26,.7+o,.26])),r.add(f),l.push(f)}s.add(a(i,0,1.05-cr,[.5,.7,.3])),s.add(a(t.skin,0,1.59-cr,[.38,.38,.38])),s.add(a(t.hair,0,1.8-cr,[.4,.08,.4])),n&&(s.add(a(t.hat,0,1.84-cr,[.7,.05,.7])),s.add(a(t.hat,0,1.93-cr,[.4,.16,.4])));const c=[];for(const d of[-.35,.35]){const f=new hn;f.position.set(d,1.35-cr,0),f.add(a(i,0,-.325+o/2,[.2,.65+o,.2])),s.add(f),c.push(f)}const v=(d,f=0)=>(d.position.set(0,-.68,0),d.rotation.x=f,d.visible=!1,d.traverse(_=>_.castShadow=!0),c[0].add(d),d),p=(d,f,_,S=0)=>{const w=new mt(d,f);return w.scale.set(..._),w.position.y=S,w},u=(d,f)=>{const _=new hn;return _.add(p(t.stickGeo,t.wood,[.03,.7,.03])),_.add(p(t.box,d,f,.68)),_},m=new hn;m.add(p(t.stickGeo,t.wood,[.035,.5,.035])),m.add(p(t.flameGeo,t.flame,[1,1,1],.62));const h={branch:v(p(t.stickGeo,t.wood,[.05,.5,.05],-.25),Math.PI/2),stone:v(p(t.box,t.stone,[.14,.1,.12])),axe:v(u(t.stone,[.14,.12,.05]),1.2),pickaxe:v(u(t.stone,[.42,.06,.06]),1.2),rod:v(new mt(t.rodGeo,t.wood),1.2),fish:v(p(t.fishGeo,t.fish,[.16,.06,.07])),cooked:v(p(t.fishGeo,t.cooked,[.16,.06,.07])),plank:v(p(t.box,t.wood,[.12,.06,.45])),torch:v(m,1),hoe:v(u(t.stone,[.05,.05,.22]),1.2),shovel:v(u(t.stone,[.2,.25,.03]),1.2),bucket:v(p(t.box,t.bucket,[.22,.2,.22],-.1)),veg:v(p(t.fishGeo,t.veg,[.08,.13,.08])),egg:v(p(t.fishGeo,t.egg,[.06,.08,.06]))},x=new mt(t.ringGeo,t.ring);x.position.y=.03,x.visible=!1,x.renderOrder=2,r.add(x);const g=Object.fromEntries(Fx.map(d=>[d,0]));return g.idle=1,{group:r,torso:s,legs:l,arms:c,hand:h,ring:x,w:g,phase:0}}function Qf(t,e){for(const n in t.hand)t.hand[n].visible=n===e}function FR(t,e,n,i,r,s){const o=Math.min(1,n*8);for(const h of Fx)t.w[h]+=((h===e?1:0)-t.w[h])*o;const a=t.w;t.phase+=n*r*4;const l=Math.sin(t.phase)*IR*a.walk,c=Math.PI/2*a.sit+.9*a.cook;t.legs[0].rotation.x=l-c,t.legs[1].rotation.x=-l-c,t.torso.rotation.x=1.4*a.gather+.3*a.chop+.5*a.mine+.6*a.build+.35*a.cook;const v=-1.1+.9*Math.sin(i*9),p=-2+1.3*Math.max(0,Math.sin(i*6)),u=-1.2+.6*Math.sin(i*14),m=-2.5+.15*Math.sin(i*10);return t.arms[0].rotation.x=-l-1.65*a.gather+v*a.chop+p*a.mine-1.3*a.fish+u*a.build-1.1*a.cook+m*a.eat-.2*a.sit,t.arms[1].rotation.x=l-1.4*a.gather+1.65*a.gather+p*a.mine-.4*a.cook-.2*a.sit,t.group.rotation.x=-Math.PI/2*a.sleep,-.4*a.sit-.3*a.cook+a.sleep*(.16+s)}const c0={type:"change"},Ep={type:"start"},Ox={type:"end"},Pl=new hp,u0=new Ei,OR=Math.cos(70*Yf.DEG2RAD),zt=new q,Tn=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ad=1e-6;class zR extends IE{constructor(e,n=null){super(e,n),this.state=at.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:Xs.ROTATE,TWO:Xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new vi,this._lastTargetPosition=new q,this._quat=new vi().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Dg,this._sphericalDelta=new Dg,this._scale=1,this._panOffset=new q,this._rotateStart=new Ue,this._rotateEnd=new Ue,this._rotateDelta=new Ue,this._panStart=new Ue,this._panEnd=new Ue,this._panDelta=new Ue,this._dollyStart=new Ue,this._dollyEnd=new Ue,this._dollyDelta=new Ue,this._dollyDirection=new q,this._mouse=new Ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=GR.bind(this),this._onPointerDown=BR.bind(this),this._onPointerUp=HR.bind(this),this._onContextMenu=qR.bind(this),this._onMouseWheel=XR.bind(this),this._onKeyDown=$R.bind(this),this._onTouchStart=YR.bind(this),this._onTouchMove=jR.bind(this),this._onMouseDown=VR.bind(this),this._onMouseMove=WR.bind(this),this._interceptControlDown=ZR.bind(this),this._interceptControlUp=KR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=at.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(c0),this.update(),this.state=at.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;zt.copy(n).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Tn:i>Math.PI&&(i-=Tn),r<-Math.PI?r+=Tn:r>Math.PI&&(r-=Tn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),n.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=zt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Pl.origin.copy(this.object.position),Pl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pl.direction))<OR?this.object.lookAt(this.target):(u0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pl.intersectPlane(u0,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ad||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ad||this._lastTargetPosition.distanceToSquared(this.target)>ad?(this.dispatchEvent(c0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){zt.setFromMatrixColumn(n,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,n){this.screenSpacePanning===!0?zt.setFromMatrixColumn(n,1):(zt.setFromMatrixColumn(n,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;zt.copy(r).sub(this.target);let s=zt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+n.x)*.5,a=(e.pageY+n.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Ue,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function BR(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function GR(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function HR(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ox),this.state=at.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function VR(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=at.DOLLY;break;case Xi.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=at.ROTATE}break;case Xi.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(Ep)}function WR(t){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function XR(t){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(t.preventDefault(),this.dispatchEvent(Ep),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Ox))}function $R(t){this.enabled!==!1&&this._handleKeyDown(t)}function YR(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Xs.ROTATE:if(this.enableRotate===!1){this.state=at.NONE;break}this._handleTouchStartRotate(t),this.state=at.TOUCH_ROTATE;break;case Xs.PAN:if(this.enablePan===!1){this.state=at.NONE;break}this._handleTouchStartPan(t),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case Xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=at.TOUCH_DOLLY_PAN;break;case Xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(Ep)}function jR(t){switch(this._trackPointer(t),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=at.NONE}}function qR(t){this.enabled!==!1&&t.preventDefault()}function ZR(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KR(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ql=1,ld=Math.atan(.5),cd=200,eh=t=>Math.PI/4+t*Math.PI/2;function JR(){const t=new Kc(-1,1,1,-1,.1,1e3);t.layers.enable(Ql);const e=new q,n=new q,i={groundUp:new q,groundRight:new q,facing:{x:1,z:1},aim(r,s){t.position.set(Math.cos(ld)*Math.cos(s)*cd,Math.sin(ld)*cd,Math.cos(ld)*Math.sin(s)*cd).add(r),t.lookAt(r),t.updateMatrixWorld(),e.set(1,0,0).applyQuaternion(t.quaternion),n.set(0,0,1).applyQuaternion(t.quaternion),i.groundUp.set(-n.x,0,-n.z).normalize(),i.groundRight.set(e.x,0,e.z).normalize(),i.facing.x=Math.cos(s)>=0?1:-1,i.facing.z=Math.sin(s)>=0?1:-1}};return i.aim(new q,eh(0)),{camera:t,screen:i}}function QR(t){const{ctx:e,camera:n,canvas:i,screen:r,sim:s,opts:o}=t,{n:a,half:l,cols:c}=e,v=s.st,p=new zR(n,i);p.enableRotate=!1,p.screenSpacePanning=!0,p.zoomToCursor=!0,p.minZoom=.4,p.maxZoom=4;let u=0,m=eh(0);const h=re=>{u-=re};let x="select",g=!1,d=null,f=!1;p.addEventListener("start",()=>f=!1);const _=new NE,S=new Ue,w=(re,Ce)=>{const pe=i.getBoundingClientRect();S.set((re-pe.left)/pe.width*2-1,-((Ce-pe.top)/pe.height)*2+1),_.setFromCamera(S,n)},E=(re,Ce)=>{w(re,Ce);const pe=_.intersectObjects([t.terrain,t.floor],!1)[0];return pe?pe.object===t.terrain&&pe.instanceId!==void 0?pe.instanceId:ut(Math.min(a-1,Math.max(0,Math.floor(pe.point.x+l))),Math.min(a-1,Math.max(0,Math.floor(pe.point.z+l)))):-1},y=(re,Ce)=>{w(re,Ce);const pe=_.intersectObjects([...t.treeMeshes,t.terrain],!1)[0];if(!pe||pe.instanceId===void 0)return-1;const We=pe.object===t.terrain?pe.instanceId:t.treeOwner(pe.object,pe.instanceId);return We>=0&&v.solidTree(We)?We:-1},M=new q,T=(re,Ce)=>{const pe=i.getBoundingClientRect();let We=null,ct=30;for(const _t of v.humans){M.copy(_t.m.group.position),M.y+=.9,M.project(n);const tt=Math.hypot((M.x+1)/2*pe.width+pe.left-re,(1-M.y)/2*pe.height+pe.top-Ce);tt<ct&&(ct=tt,We=_t.id)}return We},A=re=>{switch(x){case"human":return v.canSpawn(re);case"chop":return v.solidTree(re);case"mine":return v.isRock(re);case"path":return v.pathOk(re)&&c[re].ground!=="path"||v.bridgeOk(re);case"torch":return v.torchOk(re);case"farm":return v.tillOk(re);case"pen":return!!s.pens.fits(re);case"level":return v.levelOk(re)&&(P<0||c[re].h!==P);case"storey":{const Ce=s.storeys.houseAt(re);return!!Ce&&!s.storeys.why(Ce)}case"erase":return v.pathMarks.has(re)||v.torchMarks.has(re)||v.mineMarks.has(re)||v.chopMarks.has(re)||v.farmMarks.has(re)||v.levelMarks.has(re)||!!v.penCells[re];default:return!1}};let P=-1;const k=re=>t.setHover(g||x==="select"?-1:re,re>=0&&A(re),x==="pen"?5:1);function L(re,Ce){if(!(re<0)){if(x==="path")A(re)&&!v.pathMarks.has(re)&&v.pathMarks.add(re);else if(x==="farm")A(re)&&v.farmMarks.add(re);else if(x==="level")P>=0&&v.levelOk(re)&&s.terra.mark(re,P);else if(x==="storey"){const pe=s.storeys.houseAt(re);pe?s.storeys.order(pe):e.event(N("Clique numa casa pronta para subir um andar.","Click a finished house to add a floor."),"bad")}else if(x==="pen")s.pens.place(re)||e.event(N("O cercado (5×5) precisa de chão livre e quase plano.","The pen (5×5) needs clear, nearly flat ground."),"bad");else if(x==="erase"){for(const pe of[v.pathMarks,v.torchMarks,v.mineMarks,v.chopMarks,v.farmMarks])pe.delete(re);v.levelMarks.delete(re),s.pens.remove(re)}else if(x==="chop"||x==="mine"||x==="torch"){const pe=x==="chop"?v.chopMarks:x==="mine"?v.mineMarks:v.torchMarks;pe.has(re)&&Ce?pe.delete(re):A(re)&&pe.add(re)}v.marksVersion++}}function D(re,Ce){let pe=re%a,We=re/a|0;const ct=Ce%a,_t=Ce/a|0,tt=Math.abs(ct-pe),Xt=-Math.abs(_t-We),It=pe<ct?1:-1,wn=We<_t?1:-1;let sn=tt+Xt;for(let gn=0;gn<400&&(L(ut(pe,We),!1),!(pe===ct&&We===_t));gn++){const Z=2*sn;Z>=Xt&&(sn+=Xt,pe+=It),Z<=tt&&(sn+=tt,We+=wn)}}const O=()=>x==="path"||x==="erase"||x==="farm"||x==="level";let W=0,B=0,Y=!1,H=-1;const J=re=>{W=re.clientX,B=re.clientY,!(g||re.button!==0||!O())&&(Y=!0,H=E(re.clientX,re.clientY),P=x==="level"&&H>=0?c[H].h:-1,L(H,!1))},ne=re=>{if(g)return;const Ce=E(re.clientX,re.clientY);k(Ce),Y&&Ce>=0&&Ce!==H&&(H>=0?D(H,Ce):L(Ce,!1),H=Ce)},z=()=>t.setHover(-1,!1),V=re=>{const Ce=Y;if(Y=!1,P=-1,!(g||re.button!==0||Ce||Math.hypot(re.clientX-W,re.clientY-B)>5))if(x==="select")d=T(re.clientX,re.clientY),d===null&&(f=!1),o.onSelect(d);else if(x==="human"){const pe=E(re.clientX,re.clientY);if(pe<0||!v.canSpawn(pe))return;if(v.aliveCount()>=v.popCap()){e.event(N(`Limite de ${v.popCap()} humanos. Termine uma casa para caber mais 2.`,`Limit of ${v.popCap()} humans. Finish a house to fit 2 more.`),"bad");return}s.spawn(pe),o.onToolDone()}else L(x==="chop"?y(re.clientX,re.clientY):E(re.clientX,re.clientY),!0)};i.addEventListener("pointerdown",J),i.addEventListener("pointermove",ne),i.addEventListener("pointerleave",z),i.addEventListener("pointerup",V);const F=new Set,R=()=>document.activeElement instanceof HTMLInputElement,U=re=>{if(R())return;const Ce=re.key.toLowerCase();F.add(Ce),!(g||re.repeat)&&(Ce==="q"?h(-1):Ce==="e"?h(1):Ce==="v"&&t.toggleHouseView())},X=re=>F.delete(re.key.toLowerCase()),j=()=>F.clear();window.addEventListener("keydown",U),window.addEventListener("keyup",X),window.addEventListener("blur",j);const ue=new q,Re=new q;function Ae(re,Ce){p.target.x+=re,p.target.z+=Ce,n.position.x+=re,n.position.z+=Ce}return{controls:p,get selected(){return d},get following(){return f},setTool(re){x=re,Y=!1,p.mouseButtons={LEFT:O()?null:Xi.PAN,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},t.setHover(-1,!1)},setMenu(re){g=re,p.enabled=!re,t.setHover(-1,!1),re&&(d=null,f=!1)},select(re){d=re,re===null&&(f=!1)},setFollow(re){f=re&&d!==null},rotate:h,get angle(){return(u%4+4)%4},update(re){if(g){const We=performance.now()/2e4;p.target.set(Math.cos(We)*14,0,Math.sin(We)*14),r.aim(p.target,m);return}if(ue.set(0,0,0),(F.has("w")||F.has("arrowup"))&&ue.add(r.groundUp),(F.has("s")||F.has("arrowdown"))&&ue.sub(r.groundUp),(F.has("d")||F.has("arrowright"))&&ue.add(r.groundRight),(F.has("a")||F.has("arrowleft"))&&ue.sub(r.groundRight),ue.lengthSq())f=!1,ue.normalize().multiplyScalar(30*re/n.zoom),Ae(ue.x,ue.z);else if(f&&d!==null){const We=v.humans.find(ct=>ct.id===d);We&&(Re.copy(We.m.group.position).sub(p.target).multiplyScalar(Math.min(1,re*4)),p.target.y+=Re.y,n.position.y+=Re.y,Ae(Re.x,Re.z))}const Ce=l+5;Ae(Yf.clamp(p.target.x,-Ce,Ce)-p.target.x,Yf.clamp(p.target.z,-Ce,Ce)-p.target.z);const pe=eh(u);m=Math.abs(pe-m)<.002?pe:m+(pe-m)*Math.min(1,re*10),r.aim(p.target,m)},dispose(){i.removeEventListener("pointerdown",J),i.removeEventListener("pointermove",ne),i.removeEventListener("pointerleave",z),i.removeEventListener("pointerup",V),window.removeEventListener("keydown",U),window.removeEventListener("keyup",X),window.removeEventListener("blur",j),p.dispose()}}}const d0=400;function e2(t,e){const{cols:n,scene:i}=t,r=new ei(1,1,1),s={body:new nt({color:15986662}),comb:new nt({color:13777450}),beak:new nt({color:15773744}),eye:new nt({color:1710618})},o=new Map;function a(){const m=new hn,h=(x,g,d)=>{const f=new mt(r,x);f.scale.set(...g),f.position.set(...d),f.castShadow=!0,m.add(f)};h(s.body,[.3,.26,.4],[0,.3,0]),h(s.body,[.1,.2,.12],[0,.43,-.22]),h(s.body,[.18,.2,.18],[0,.5,.2]),h(s.comb,[.05,.08,.12],[0,.63,.2]),h(s.beak,[.07,.05,.08],[0,.5,.32]),h(s.comb,[.05,.06,.03],[0,.43,.29]),h(s.eye,[.19,.035,.035],[0,.54,.25]);for(const x of[-.07,.07])h(s.beak,[.04,.17,.04],[x,.085,0]);return i.add(m),m}const l=new go(1,7,5),c=new tn(l,new nt({color:16051932}),d0);c.count=0,c.castShadow=!0,c.frustumCulled=!1,i.add(c);const v=new je;let p="";function u(){const m=e.pens.map(x=>x.eggs).join(",");if(m===p)return;p=m;let h=0;for(const x of e.pens){const g=[...x.interior];for(let d=0;d<x.eggs&&h<d0;d++){const f=g[d%g.length],_=d*2.4;v.makeScale(.07,.09,.07),v.setPosition(t.cellX(f)+Math.cos(_)*.25,n[f].h+.08,t.cellZ(f)+Math.sin(_)*.25),c.setMatrixAt(h++,v)}}c.count=h,c.instanceMatrix.needsUpdate=!0}return{update(m){for(const h of e.animals){let x=o.get(h);if(x||(x=a(),o.set(h,x)),h.state==="carried"&&h.carrier){const S=h.carrier.m.group,w=S.rotation.y;x.position.set(S.position.x+Math.sin(w)*.35,S.position.y+.75,S.position.z+Math.cos(w)*.35),x.rotation.y=w;continue}let g=t.cellX(h.cell),d=t.cellZ(h.cell),f=n[h.cell].h,_=0;h.next>=0?(g+=(t.cellX(h.next)-g)*h.prog,d+=(t.cellZ(h.next)-d)*h.prog,f+=(n[h.next].h-f)*h.prog,_=Math.abs(Math.sin(h.prog*Math.PI*3))*.12):_=Math.max(0,Math.sin(m*7+h.id))>.97?.05:0,x.position.set(g+Math.sin(h.id*1.7)*.2,f+_,d+Math.cos(h.id*2.3)*.2),x.rotation.y=h.yaw}u()}}}const f0=6e3,h0=1500,t2=.2;function n2(t,e){const{scene:n}=t,i=new je,r=new ei(1,1,1);r.translate(0,.5,0);const s=new nt({color:DC,emissive:0,transparent:!0,opacity:t2,depthWrite:!1}),o=new tn(r,new nt({color:PC}),f0),a=new tn(r,s,h0);o.count=0,a.count=0;for(const E of[o,a])E.castShadow=!0,E.receiveShadow=!0,E.frustumCulled=!1,n.add(E);a.castShadow=!1;const l=[],c=new Map,v=new je().makeScale(0,0,0),p=[],u=E=>p.find(y=>y.house===E),m=new ls(Math.SQRT1_2,1,4,1);m.rotateY(Math.PI/4),m.translate(0,.5,0);const h=new ei(.9,Rn*.95,.1);h.translate(.45,Rn*.475,0);const x=new nt({color:7029795}),g=new nt({color:LC}),d=new nt({color:9067059}),f=new nt({color:12077642}),_=new nt({color:15921126}),S=3e3,w=new tn(e,d,S);return w.count=0,w.castShadow=!0,w.receiveShadow=!0,w.frustumCulled=!1,n.add(w),{wallOcc:l,houseVisuals:p,windowMat:s,setWallHidden(E,y){if(E.gone||E.hidden===y)return;E.hidden=y;const M=E.window?a:o;y?i.copy(v):(i.makeScale(.98,1,.98),i.setPosition(t.cellX(E.cell),E.house.base+E.row,t.cellZ(E.cell))),M.setMatrixAt(E.k,i),M.instanceMatrix.needsUpdate=!0},addBridge(E,y){const M=t.cellX(E),T=t.cellZ(E),A=(P,k,L,D,O,W)=>{w.count>=S||(i.makeScale(D,O,W),i.setPosition(P,k,L),w.setMatrixAt(w.count++,i))};for(let P=-1;P<=1;P++){const k=P*.33;A(y?M+k:M,Ri-.12,y?T:T+k,y?.3:1,.12,y?1:.3)}for(const P of[-.47,.47]){const k=y?M:M+P,L=y?T+P:T;A(k,Ri,L,.08,.6,.08),A(k,Ri+.55,L,y?1:.07,.07,y?.07:1)}w.instanceMatrix.needsUpdate=!0},removeWall(E){for(const y of c.get(E)??[]){y.mesh.setMatrixAt(y.k,v),y.mesh.instanceMatrix.needsUpdate=!0;const M=l.find(T=>T.k===y.k&&T.window===(y.mesh===a));M&&(M.gone=!0)}c.delete(E)},addHouse(E){p.push({house:E,doorPivot:null,doorOpen:0,roofs:[]})},addWall(E,y,M,T){const A=T?a:o,P=A.count;if(P>=(T?h0:f0))return;const k=t.cellX(y),L=t.cellZ(y);i.makeScale(.98,1,.98),i.setPosition(k,E.base+M,L),A.setMatrixAt(P,i),A.count=P+1,c.set(y,[...c.get(y)??[],{mesh:A,k:P}]),A.instanceMatrix.needsUpdate=!0,l.push({window:T,house:E,cell:y,row:M,k:P,hidden:!1})},addDoor(E){const y=E.plan,M=y.inside.x-y.door.x,T=y.inside.y-y.door.y,A=new hn;A.position.set(t.cellX(E.doorCell)-M*.45,E.base,t.cellZ(E.doorCell)-T*.45),A.rotation.y=Math.atan2(M,T);const P=new hn;P.position.x=-.45;const k=new mt(h,x);k.castShadow=!0,P.add(k),A.add(P),n.add(A),u(E).doorPivot=P},addRoof(E,y){var W;const M=E.plan.rooms[y],T=t.cellX(ut(E.ox+M.x,E.oy+M.y))+(M.w-1)/2,A=t.cellZ(ut(E.ox+M.x,E.oy+M.y))+(M.h-1)/2,P=M.w+2.4,k=M.h+2.4,L=1.1+.15*Math.min(M.w,M.h),D=E.base+Rn*(((W=E.storeys)==null?void 0:W.levels)??1),O=new mt(m,g);O.scale.set(P,L,k),O.castShadow=!0,O.receiveShadow=!0,n.add(O),O.position.set(T,D,A),u(E).roofs.push(O)},raiseRoofs(E,y){for(const M of u(E).roofs)M.position.y=E.base+Rn*y},addSlab(E,y,M){const T=new tn(e,d,M.length),A=Kr(E.base,y);M.forEach((P,k)=>{i.makeScale(1,Jf,1),i.setPosition(t.cellX(P),A-Jf,t.cellZ(P)),T.setMatrixAt(k,i)}),T.castShadow=!0,T.receiveShadow=!0,n.add(T)},addStair(E,y,M,T){const A=new hn,P=Kr(E.base,T),k=Kr(E.base,T+1)-P;A.position.set(t.cellX(y),P,t.cellZ(y)),A.rotation.y=Math.atan2(t.cellX(y)-t.cellX(M),t.cellZ(y)-t.cellZ(M));const L=5;for(let D=0;D<L;D++){const O=new mt(e,d),W=k*(D+1)/L;O.scale.set(.9,W,1/L),O.position.set(0,0,-.5+(D+.5)/L),O.castShadow=!0,O.receiveShadow=!0,A.add(O)}n.add(A)},addFurniture(E,y,M,T=0){const A=new hn;A.position.set(M.reduce((k,L)=>k+t.cellX(L),0)/M.length,Kr(E.base,T),M.reduce((k,L)=>k+t.cellZ(L),0)/M.length),A.rotation.y=y.yaw;const P=(k,L,D,O,W,B,Y)=>{const H=new mt(e,k);H.scale.set(L,D,O),H.position.set(W,B-D,Y),H.castShadow=!0,H.receiveShadow=!0,A.add(H)};if(y.kind==="bed")P(d,.9,.3,1.9,0,.3,0),P(f,.86,.1,1.2,0,.36,.3),P(_,.6,.1,.35,0,.36,-.68),P(d,.9,.55,.08,0,.6,-.92);else if(y.kind==="table"){P(d,.85,.08,.85,0,.78,0);for(const[k,L]of[[-.35,-.35],[.35,-.35],[-.35,.35],[.35,.35]])P(d,.08,.7,.08,k,.7,L)}else if(y.kind==="chair"){P(d,.45,.06,.45,0,.46,0);for(const[k,L]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])P(d,.06,.4,.06,k,.4,L);P(d,.45,.5,.06,0,.96,-.2)}else P(x,.75,.45,.5,0,.45,0),P(d,.78,.08,.53,0,.5,0);n.add(A)}}}const Ll=2e3;function i2(t,e){const{cols:n,scene:i}=t,r=new je,s=new ei(1,1,1);s.translate(0,.5,0);const o=(h,x,g)=>{const d=new tn(h,x,Ll);return d.count=0,d.frustumCulled=!1,d.castShadow=g,d.receiveShadow=!0,i.add(d),d},a=new Qi(.96,.96);a.rotateX(-Math.PI/2);const l=o(a,new nt({color:3810838,transparent:!0,opacity:.55,depthWrite:!1}),!1),c=o(s,new nt({color:5216826}),!0),v=new go(1,7,5),p=o(v,new nt({color:15238698}),!0);let u=-1;function m(){u=e.plotsVersion;let h=0,x=0,g=0;for(const[d,f]of e.plots){const _=t.cellX(d),S=t.cellZ(d),w=n[d].h;if(t.time.sim-f.wetAt<kx&&h<Ll&&(r.makeTranslation(_,w+.02,S),l.setMatrixAt(h++,r)),f.state==="empty")continue;const E=f.state==="ripe"?1:.15+.85*f.t;for(const y of[-.22,.22]){if(x>=Ll)break;r.makeScale(.7,.45*E,.16),r.setPosition(_,w,S+y),c.setMatrixAt(x++,r)}if(f.state==="ripe")for(const[y,M]of[[-.2,-.22],[.2,.22]]){if(g>=Ll)break;r.makeScale(.16,.13,.16),r.setPosition(_+y,w+.13,S+M),p.setMatrixAt(g++,r)}}for(const[d,f]of[[l,h],[c,x],[p,g]])d.count=f,d.instanceMatrix.needsUpdate=!0}return{update(){u!==e.plotsVersion&&m()}}}const p0=3e3;function r2(t,e){const{cols:n,n:i,scene:r}=t,s=new nt({color:9069112}),o=new tn(e,s,p0);o.count=0,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1,r.add(o);const a=new je,l=new Set;function c(p,u,m,h,x,g){o.count>=p0||(a.makeScale(h,x,g),a.setPosition(p,u,m),o.setMatrixAt(o.count++,a))}function v(p,u){const m=t.cellX(p),h=t.cellZ(p),x=t.cellX(u),g=t.cellZ(u),d=Math.max(n[p].h,n[u].h),f=Math.abs(x-m)>0;for(const _ of[.35,.7])c((m+x)/2,d+_,(h+g)/2,f?1:.07,.08,f?.07:1)}return{addFence(p,u,m){l.add(u);const h=t.cellX(u),x=t.cellZ(u),g=n[u].h;if(m){const d=[...p.interior].find(_=>Math.abs(_-u)===1||Math.abs(_-u)===i),f=Math.abs(d-u)===i;for(const _ of[-.45,.45])c(f?h+_:h,g,f?x:x+_,.12,2.1,.12);c(h,g+2.05,x,f?1.05:.14,.12,f?.14:1.05)}else c(h,g,x,.14,.95,.14);for(const d of m?[]:[u-1,u+1,u-i,u+i])d<0||d>=t.N||!l.has(d)||d===p.gate||Math.abs(d%i-u%i)>1||v(u,d);o.instanceMatrix.needsUpdate=!0}}}const s2=8;function o2(t,e,n,i,r){const{scene:s,cols:o}=t,a=new ls(.16,.5,6),l=new ls(.1,.3,6),c=new es({color:16747039}),v=new Dr(.05,.05,1.3,5);v.translate(0,.65,0);const p=a2(),u=new dx({map:p,color:16752704,blending:of,depthWrite:!1,transparent:!0}),m=[],h=[];for(let _=0;_<s2;_++){const S=new RE(16751168,0,9,1.6);S.position.set(0,-100,0),s.add(S),h.push(S)}const x=[];let g=0;function d(_,S,w,E,y){const M=new mE(u);M.position.y=E,M.scale.setScalar(y>1?3:2.2),M.renderOrder=3,S.add(M),m.push({x:t.cellX(_),y:o[_].h+E,z:t.cellZ(_),flame:w,phase:_*.7,power:y})}const f=_=>{const S=new hn;return S.position.set(t.cellX(_),o[_].h,t.cellZ(_)),s.add(S),S};return{addFire(_){const S=f(_);for(const E of[.6,-.6]){const y=new mt(i,e);y.position.y=.07,y.rotation.y=E,y.scale.set(.75,.07,.07),y.castShadow=!0,S.add(y)}for(let E=0;E<3;E++){const y=E/3*Math.PI*2+.5,M=new mt(r,n);M.position.set(Math.cos(y)*.4,.05,Math.sin(y)*.4),M.scale.set(.14,.08,.11),M.castShadow=!0,S.add(M)}const w=new mt(a,c);w.position.y=.36,S.add(w),d(_,S,w,.5,1.4)},addTorch(_){const S=f(_),w=new mt(v,e);w.castShadow=!0,S.add(w);const E=new mt(l,c);E.position.y=1.45,S.add(E),d(_,S,E,1.5,1)},update(_,S,w,E){for(const y of m){const M=_*9+y.phase;y.flame.scale.set(1+.12*Math.sin(M*1.3),1+.18*Math.sin(M)+.06*Math.sin(M*2.7),1+.12*Math.cos(M*1.1))}if(u.opacity=.25+.75*w,g-=S,g<=0){g=.5;const y=M=>(M.x-E.x)**2+(M.z-E.z)**2;x.length=0,m.forEach((M,T)=>x.push(T)),x.sort((M,T)=>y(m[M])-y(m[T]))}h.forEach((y,M)=>{const T=m[x[M]??-1];if(!T||w<=.01){y.intensity=0;return}y.position.set(T.x,T.y+.3,T.z),y.intensity=w*9*T.power*(.9+.1*Math.sin(_*13+T.phase))})},dispose(){p.dispose()}}}function a2(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,"rgba(255,200,120,0.9)"),n.addColorStop(.4,"rgba(255,140,40,0.35)"),n.addColorStop(1,"rgba(255,120,20,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new xE(t)}function l2(t,e,n,i){const{n:r}=t;let s="full",o="";const a=(v,p,u)=>Math.abs(v-p)<.01?p:v+(p-v)*u,l=(v,p)=>{const u=p%r,m=p/r|0,h=e.facing.x,x=e.facing.z,g=(d,f)=>d>=0&&f>=0&&d<r&&f<r&&v.has(f*r+d);return g(u+h,m)||g(u,m+x)?!1:g(u-h,m)||g(u,m-x)||g(u-h,m-x)};function c(){const v=s==="doll";let p=0;for(const m of i.houseVisuals){p+=m.house.floor.size;for(const h of m.roofs)h.visible=!v;m.doorPivot&&(m.doorPivot.visible=!(v&&l(m.house.floor,m.house.doorCell)))}const u=`${s}|${e.facing.x}|${e.facing.z}|${i.wallOcc.length}|${p}`;if(u!==o){o=u;for(const m of i.wallOcc)i.setWallHidden(m,v&&l(m.house.floor,m.cell))}}return{get mode(){return s},setMode(v){s=v},update(v){c();const p=Math.min(1,v*8);for(const u of i.houseVisuals){if(!u.doorPivot)continue;const m=t.cellX(u.house.doorCell),h=t.cellZ(u.house.doorCell),x=n.some(g=>g.alive&&Math.hypot(g.m.group.position.x-m,g.m.group.position.z-h)<1.3);u.doorOpen=a(u.doorOpen,x?1:0,p),u.doorPivot.rotation.y=-1.5*u.doorOpen}}}}function c2(t,e,n){const{cols:i,N:r,scene:s}=t,o=[],a=[];for(let f=0;f<r;f++){const _=i[f].item;_&&(_.kind==="branch"?o:a).push(f)}const l=new Dr(1,1,1,5);l.rotateZ(Math.PI/2);const c=new gp(1,0),v=new tn(l,e,Math.max(1,o.length)),p=new tn(c,n,Math.max(1,a.length));v.count=o.length,p.count=a.length;const u=new Map,m=new je,h=new q,x=new vi,g=new q,d=new q(0,1,0);o.forEach((f,_)=>{x.setFromAxisAngle(d,i[f].item.yaw),m.compose(h.set(t.cellX(f),i[f].h+.05,t.cellZ(f)),x,g.set(.7,.05,.05)),v.setMatrixAt(_,m),u.set(f,{mesh:v,k:_})}),a.forEach((f,_)=>{const S=i[f].item.yaw,w=.2+.1*(S/(Math.PI*2)%1);x.setFromAxisAngle(d,S),m.compose(h.set(t.cellX(f),i[f].h+w*.3,t.cellZ(f)),x,g.set(w,w*.55,w*.8)),p.setMatrixAt(_,m),u.set(f,{mesh:p,k:_})});for(const f of[v,p])f.castShadow=!0,f.receiveShadow=!0,s.add(f);return{branchGeo:l,stoneGeo:c,hide(f){const _=u.get(f);_&&(m.makeScale(0,0,0),_.mesh.setMatrixAt(_.k,m),_.mesh.instanceMatrix.needsUpdate=!0)}}}const m0=3e3,Fo={path:16765773,farm:8379482,fence:11565637,level:5945599};function u2(t,e){const{cols:n,N:i,scene:r}=t,s=new je,o=new He,a=new Qi(.9,.9);a.rotateX(-Math.PI/2);const l=new tn(a,new es({color:16777215,transparent:!0,opacity:.5,depthWrite:!1}),i);l.count=0,l.frustumCulled=!1,l.renderOrder=1,r.add(l);const c=new tn(new _p(.28,0),new es({color:16777215}),m0);c.count=0,c.frustumCulled=!1,r.add(c);const v=new Qi(1,1);v.rotateX(-Math.PI/2);const p=new es({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}),u=new mt(v,p);u.visible=!1,u.renderOrder=2,r.add(u);let m=-1,h=0;function x(){m=e.marksVersion;let g=0;const d=(S,w,E)=>{g>=i||(s.makeTranslation(t.cellX(S),w+.04,t.cellZ(S)),l.setMatrixAt(g,s),l.setColorAt(g++,o.setHex(E)))};for(const S of e.pathMarks)d(S,n[S].h,Fo.path);for(const S of e.farmMarks)d(S,n[S].h,Fo.farm);for(const[S,w]of e.levelMarks)d(S,w,Fo.level);for(const S of e.pens)if(!S.finished){for(const w of S.fence)S.built.has(w)||d(w,n[w].h,Fo.fence);S.gateBuilt||d(S.gate,n[S.gate].h,Fo.fence)}l.count=g,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0);let f=0;const _=(S,w,E)=>{f>=m0||(s.makeTranslation(t.cellX(S),w+h,t.cellZ(S)),c.setMatrixAt(f,s),c.setColorAt(f++,o.setHex(E)))};for(const S of e.chopMarks){const w=n[S].tree;_(S,n[S].h+(Jl+.45+w.crown)*w.scale+.8,16731469)}for(const S of e.mineMarks)_(S,n[S].h+.6,16751150);for(const S of e.torchMarks)_(S,n[S].h+.6,16769357);c.count=f,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)}return{update(g){const d=Math.round(Math.sin(g*3)*4)/40;(d!==h||m!==e.marksVersion)&&(h=d,x())},setHover(g,d,f=1){u.visible=g>=0,!(g<0)&&(p.color.setHex(d?16777215:16732240),u.scale.set(f,1,f),u.position.set(t.cellX(g),n[g].h+.05,t.cellZ(g)))}}}const g0=new He("#1d2a33"),d2=new He("#070b12"),v0=new He(9086719),f2=new He(16752736),h2=new He(16774368),p2=new He(14675711);function m2(t){const{scene:e}=t;e.background=g0.clone();const n=80,i=new q(-.92,1.07,.39).multiplyScalar(n),r=Math.atan2(i.z,i.x),s=new LE(16774368,1.7);s.position.copy(i),s.castShadow=!0,s.shadow.mapSize.set(4096,4096);const o=s.shadow.camera;o.left=o.bottom=-ba*.8,o.right=o.top=ba*.8,o.near=20,o.far=240,s.shadow.bias=0,s.shadow.normalBias=.012,e.add(s);const a=new bE(14675711,4877114,.9);return e.add(a),{update(){const l=t.dayFactor(),c=Math.min(1,t.tod()/Wo),v=Math.sin(Math.PI*c);if(l>0){const p=r+(c-.5),u=.35+.55*v,m=n*1.4;s.position.set(Math.cos(p)*Math.cos(u)*m,Math.sin(u)*m,Math.sin(p)*Math.cos(u)*m)}else s.position.copy(i);return s.color.copy(f2).lerp(h2,Math.min(1,v*1.6)).lerp(v0,1-l),s.intensity=.3+(1.7*(.55+.45*v)-.3)*l,a.intensity=.22+.68*l,a.color.copy(p2).lerp(v0,(1-l)*.7),e.background.copy(d2).lerp(g0,l),l}}}function g2(t){const{cols:e,N:n,n:i}=t,r=new je,s=new He,o=new ei(1,1,1);o.translate(0,.5,0);const a=new tn(o,new nt,n),l=p=>{const u=e[p];r.makeScale(1,u.ground==="water"?0:u.h,1),r.setPosition(t.cellX(p),0,t.cellZ(p)),a.setMatrixAt(p,r),a.setColorAt(p,s.setHex(Dc[u.ground]))};for(let p=0;p<n;p++)l(p);a.castShadow=!0,a.receiveShadow=!0,t.scene.add(a);const c=new Qi(i,i);c.rotateX(-Math.PI/2),c.translate(0,.02,0);const v=new mt(c,new nt({color:Dc.dirt}));return v.receiveShadow=!0,t.scene.add(v),{mesh:a,floor:v,boxGeo:o,refresh(p){l(p),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)}}}function v2(t){const{cols:e,N:n,scene:i}=t,r=[];for(let T=0;T<n;T++)e[T].deco==="tree"&&r.push(T);const s=Math.max(1,r.reduce((T,A)=>T+1+e[A].tree.branches.length,0)),o=new Dr(1,1,1,6);o.translate(0,.5,0);const a=new vp(1,0),l=new tn(o,new nt({color:Nx}),s),c=new tn(a,new nt,s),v=[],p=[],u=new je,m=new q(0,1,0),h=new q,x=new q,g=new q,d=new vi,f=new He,_=[],S=new Map;let w=0,E=0;for(const T of r){const A=e[T].tree,P=A.scale,k=t.cellX(T),L=t.cellZ(T),D=e[T].h,O=w,W=E,B=D+Jl*P,Y=(ne,z,V,F,R,U)=>{d.setFromUnitVectors(m,h.set(z,V,F).normalize()),u.compose(x.set(k,ne,L),d,g.set(U,R,U)),v[w]=T,l.setMatrixAt(w++,u)},H=(ne,z,V,F)=>{u.compose(x.set(ne,z,V),d.identity(),g.set(F,F,F)),p[E]=T,c.setMatrixAt(E,u),c.setColorAt(E++,f.setHex(NC).multiplyScalar(A.tint))};Y(D,0,1,0,Jl*P,.08*P),H(k,B+.45*P,L,A.crown*P);for(const ne of A.branches){const z=D+Jl*P*ne.at,V=Math.sin(ne.tilt)*Math.cos(ne.yaw),F=Math.sin(ne.tilt)*Math.sin(ne.yaw),R=Math.cos(ne.tilt),U=ne.len*P;Y(z,V,R,F,U,.05*P),H(k+V*U,z+R*U,L+F*U,ne.leaf*P)}const J={cell:T,w0:O,w1:w,l0:W,l1:E};_.push(J),S.set(T,J)}l.count=w,c.count=E;for(const T of[l,c])T.castShadow=!0,T.receiveShadow=!0,i.add(T);const y=l.instanceMatrix.array.slice(),M=c.instanceMatrix.array.slice();return{wood:l,leaf:c,occ:_,ownerOf(T,A){return T===l?v[A]:T===c?p[A]:-1},setVisible(T,A){const P=S.get(T);if(!P)return;const k=l.instanceMatrix.array,L=c.instanceMatrix.array;if(A)k.set(y.subarray(P.w0*16,P.w1*16),P.w0*16),L.set(M.subarray(P.l0*16,P.l1*16),P.l0*16);else{u.makeScale(0,0,0);for(let D=P.w0;D<P.w1;D++)l.setMatrixAt(D,u);for(let D=P.l0;D<P.l1;D++)c.setMatrixAt(D,u)}l.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0}}}const _0=512,_2=.5;function x2(t,e){const{cols:n,n:i,N:r,half:s,scene:o}=t,a=new nt({color:Dc.water,transparent:!0,opacity:.4,depthWrite:!1}),l=new ei(i-.4,Ds,i-.4);l.translate(0,Ds/2,0);const c=new mt(l,a);c.layers.set(Ql),c.receiveShadow=!0,o.add(c);const v=new Uint8Array(r*4);for(let O=0;O<r;O++)v.fill(n[O].ground==="water"?255:0,O*4,O*4+4);const p=new pp(v,i,i);p.magFilter=Ht,p.minFilter=Ht,p.needsUpdate=!0;const u=new mi(_0,_0),m=new Kc,h=new je,x=new je().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g=new Ei(new q(0,1,0),-Ds),d=new Qi(i,i);d.rotateX(-Math.PI/2),d.translate(0,Ds,0);const f=new Nr({uniforms:{tReflect:{value:u.texture},texMatrix:{value:h},mask:{value:p},tint:{value:new He(Dc.water)},time:{value:0},uLight:{value:1},uHalf:{value:s},uN:{value:i}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1}),_=new mt(d,f);_.layers.set(Ql),o.add(_);const S=[];for(let O=0;O<r;O++)n[O].fish!==void 0&&S.push({cell:O,x:t.cellX(O),z:t.cellZ(O),yaw:n[O].fish,phase:O*.618%1*Math.PI*2,speed:.7+O*.377%1*.6});const w=new go(1,8,6),E=new ls(1,1,4);E.rotateZ(Math.PI/2),E.translate(-.5,0,0);const y=new nt({color:IC}),M=new tn(w,y,Math.max(1,S.length)),T=new tn(E,y,Math.max(1,S.length));M.count=T.count=S.length;for(const O of[M,T])O.layers.set(Ql),O.frustumCulled=!1,o.add(O);const A=new je,P=new q,k=new vi,L=new q,D=new q(0,1,0);return{update(O,W){f.uniforms.time.value=O,f.uniforms.uLight.value=W,S.forEach((B,Y)=>{if(e.has(B.cell)){A.makeScale(0,0,0),M.setMatrixAt(Y,A),T.setMatrixAt(Y,A);return}const H=O*B.speed+B.phase,J=Math.sin(H)*.25,ne=B.yaw+(Math.cos(H)>=0?0:Math.PI)+.25*Math.sin(H*2),z=B.x+Math.cos(B.yaw)*J,V=B.z+Math.sin(B.yaw)*J,F=_2+.03*Math.sin(H*2);k.setFromAxisAngle(D,-ne),A.compose(P.set(z,F,V),k,L.set(.16,.05,.06)),M.setMatrixAt(Y,A),A.compose(P.set(z-Math.cos(ne)*.16,F,V-Math.sin(ne)*.16),k,L.set(.1,.07,.07)),T.setMatrixAt(Y,A)}),M.instanceMatrix.needsUpdate=!0,T.instanceMatrix.needsUpdate=!0},renderReflection(O,W,B){const Y=2*Ds;m.left=W.left/W.zoom,m.right=W.right/W.zoom,m.top=W.top/W.zoom,m.bottom=W.bottom/W.zoom,m.near=W.near,m.far=W.far,m.updateProjectionMatrix(),m.position.set(W.position.x,Y-W.position.y,W.position.z),m.up.set(0,1,0),m.lookAt(B.x,Y-B.y,B.z),m.updateMatrixWorld(),h.multiplyMatrices(x,m.projectionMatrix).multiply(m.matrixWorldInverse),O.clippingPlanes=[g],O.setRenderTarget(u),O.render(o,m),O.setRenderTarget(null),O.clippingPlanes=[]},dispose(){p.dispose(),u.dispose()}}}function y2(t,e,n){const{cols:i,N:r,n:s}=t,o=(z,V)=>Object.keys(V).every(F=>z.inv[F]>=V[F]),a=(z,V)=>{for(const F of Object.keys(V))z.inv[F]-=V[F]},l=(z,V,F)=>{z.inv[V]=Math.min($n[V],z.inv[V]+F)};function c(z,V=[]){for(const F of V)e.reserved.add(F);return{steps:z,keys:V}}function v(z){if(z.job)for(const V of z.job.keys)e.reserved.delete(V);z.job=null,z.actT=0,z.started=!1,z.sleeping=!1,z.inBed=!1,z.prog=0,Qf(z.m,null)}function p(z){v(z),z.thinkT=.4}const u=(z,V)=>({kind:"walk",path:z,status:V}),m=z=>({kind:"act",...z});function h(z,V){const F=t.cellX(V)-t.cellX(z.cur),R=t.cellZ(V)-t.cellZ(z.cur);(F||R)&&(z.m.group.rotation.y=Math.atan2(F,R))}const x=()=>e.marksVersion++;function g(z,V,F=r){if(z.inv[V]>=$n[V])return null;const R=e.search(z.cur,j=>e.itemAt(j)===V&&!e.reserved.has(`item:${j}`),F);if(!R)return null;const U=R.length?R[R.length-1]:z.cur,X=V==="branch";return c([u(R,X?N("Indo pegar um galho","Going to pick up a branch"):N("Indo pegar uma pedra","Going to pick up a stone")),m({anim:"gather",dur:JC,hold:V,status:X?N("Pegando um galho","Picking up a branch"):N("Pegando uma pedra","Picking up a stone"),start:j=>{if(e.itemAt(U)!==V)return!1;e.gone.add(U),n.hideItem(U),l(j,V,1)}})],[`item:${U}`])}function d(z,V=!1){if(!z.tools.axe||!V&&z.inv.wood>=$n.wood)return null;let F=-1;const R=j=>e.solidTree(j)&&!e.reserved.has(`tree:${j}`)&&(!V||e.chopMarks.has(j)),U=e.search(z.cur,j=>(F=e.adj(j,R))>=0);if(!U)return null;const X=F;return c([u(U,N("Indo cortar uma árvore","Going to chop a tree")),m({anim:"chop",dur:$C,hold:"axe",face:X,status:N("Cortando árvore","Chopping a tree"),trade:"lenhador",start:()=>e.solidTree(X)?void 0:!1,done:j=>{e.solidTree(X)&&(e.choppedAt.set(X,t.time.sim),n.setTreeVisible(X,!1),e.chopMarks.delete(X)&&x(),l(j,"wood",VC),l(j,"branch",WC))}})],[`tree:${X}`])}function f(z,V=!1){if(!z.tools.pickaxe||z.inv.stone>=$n.stone)return null;let F=-1;const R=j=>e.isRock(j)&&!e.reserved.has(`rock:${j}`)&&(!V||e.mineMarks.has(j)),U=e.search(z.cur,j=>(F=e.adj(j,R))>=0,V?r:5e3);if(!U)return null;const X=F;return c([u(U,N("Indo minerar pedra","Going to mine stone")),m({anim:"mine",dur:YC,hold:"pickaxe",face:X,status:N("Minerando pedra","Mining stone"),trade:"pedreiro",start:()=>e.isRock(X)?void 0:!1,done:j=>{const ue=i[X];ue.ground==="rock"&&(ue.h-=1,ue.h<=Ri&&(ue.h=Ri,ue.ground="dirt",e.mineMarks.delete(X)&&x()),n.refreshColumn(X),e.mineMarks.has(X)&&x(),l(j,"stone",XC),e.stats.mined++,e.stats.mined===1&&t.event(N(`${j.name} minerou o primeiro bloco de pedra.`,`${j.name} mined the first stone block.`),"good"))}})],[`rock:${X}`])}function _(z,V){if(!z.tools.rod||z.inv.fish>=$n.fish)return null;const F=e.search(z.cur,X=>!e.reserved.has(`shore:${X}`)&&e.fishAround(X)>=0);if(!F)return null;const R=F.length?F[F.length-1]:z.cur,U=()=>m({anim:"fish",dur:jC,hold:"rod",status:N("Pescando","Fishing"),trade:"pescador",start:X=>{const j=e.fishAround(X.cur);if(j<0)return!1;h(X,j)},done:X=>{const j=e.fishAround(X.cur);j>=0&&Math.random()<qC&&(e.fishGone.set(j,t.time.sim),l(X,"fish",1),e.stats.fish++,e.stats.fish===1&&t.event(N(`${X.name} pescou o primeiro peixe!`,`${X.name} caught the first fish!`),"good")),X.inv.fish+X.inv.cooked<V&&X.inv.fish<$n.fish&&e.fishAround(X.cur)>=0&&X.job.steps.unshift(U())}});return c([u(F,N("Indo pescar","Going fishing")),U()],[`shore:${R}`])}function S(z){if(z.inv.fish<=0||!e.fireCells.size)return null;let V=-1;const F=e.search(z.cur,X=>!e.fireCells.has(X)&&(V=e.adj(X,j=>e.fireCells.has(j)))>=0,8e3);if(!F)return null;const R=V,U=()=>m({anim:"cook",dur:ZC,hold:"fish",face:R,status:N("Assando peixe","Grilling fish"),trade:"pescador",start:X=>X.inv.fish>0?void 0:!1,done:X=>{X.inv.fish--,l(X,"cooked",1),e.stats.cooked++,e.stats.cooked===1&&t.event(N(`${X.name} assou o primeiro peixe.`,`${X.name} grilled the first fish.`),"good"),X.inv.fish>0&&X.inv.cooked<$n.cooked&&X.job.steps.unshift(U())}});return c([u(F,N("Indo até a fogueira","Going to the campfire")),U()])}const w=z=>({cooked:N("Comendo peixe assado","Eating grilled fish"),fish:N("Comendo peixe cru","Eating raw fish"),veg:N("Comendo legumes","Eating vegetables"),egg:N("Comendo ovo","Eating an egg")})[z];function E(z){return c([m({anim:"eat",dur:KC,hold:z,status:w(z),done:V=>{V.inv[z]<=0||(V.inv[z]--,V.hunger=Math.min(100,V.hunger+FC[z]))}})])}function y(z,V){for(const F of["cooked","veg","egg"])if(z.inv[F]>0)return E(F);return V&&z.inv.fish>0?E("fish"):null}const M=z=>z.inv.fish+z.inv.cooked+z.inv.veg+z.inv.egg,T=z=>z.energy<20||t.isNight()&&z.energy<60;function A(z){const V=j=>j.energy>=100,F=j=>m({anim:"sleep",at:j,status:j?N("Dormindo na cama","Sleeping in bed"):N("Dormindo no chão","Sleeping on the ground"),start:ue=>{ue.sleeping=!0,ue.inBed=!!j},until:V,done:ue=>{ue.sleeping=!1,ue.inBed=!1}}),R=z.house,U=R==null?void 0:R.beds[R.residents.indexOf(z.id)],X=R==null?void 0:R.storeys;if(U&&U.level>0&&X){const j=e.search(z.cur,ue=>ue===X.landing);if(j)return c([u(j,N("Indo para a cama","Going to bed")),F({x:U.x,y:U.y,z:U.z,yaw:U.yaw,lift:.3})])}else if(U&&e.furnCells.has(U.cells[0])){const j=e.search(z.cur,ue=>e.adj(ue,Re=>U.cells.includes(Re))>=0);if(j)return c([u(j,N("Indo para a cama","Going to bed")),F({x:U.x,y:U.y,z:U.z,yaw:U.yaw,lift:.3})])}if(R!=null&&R.finished||R!=null&&R.expanding){const j=e.search(z.cur,ue=>R.floor.has(ue)&&!e.reserved.has(`floor:${ue}`)&&ue!==R.insideCell,3e3);if(j){const ue=j.length?j[j.length-1]:z.cur;return c([u(j,N("Indo dormir em casa","Going home to sleep")),F()],[`floor:${ue}`])}}if(e.fireCells.size){const j=e.search(z.cur,ue=>!e.fireCells.has(ue)&&e.adj(ue,Re=>e.fireCells.has(Re))>=0,3e3);if(j)return c([u(j,N("Indo dormir perto do fogo","Going to sleep by the fire")),F()])}return c([F()])}function P(z){let V=-1;const F=e.search(z.cur,U=>(V=e.adj(U,X=>e.freeGround(X)&&!e.reserved.has(`fire:${X}`)))>=0,3e3);if(!F)return null;const R=V;return c([u(F,N("Indo montar a fogueira","Going to build a campfire")),m({anim:"gather",dur:n0,hold:"branch",face:R,status:N("Montando a fogueira","Building a campfire"),start:U=>o(U,Rt.fire)&&e.freeGround(R)?void 0:!1,done:U=>{a(U,Rt.fire),e.fireCells.add(R),n.addFire(R),U.fire=R,e.stats.fires++,t.event(N(`${U.name} acendeu uma fogueira.`,`${U.name} lit a campfire.`),"good")}})],[`fire:${R}`])}function k(z){const V=zC[z];return c([m({anim:"gather",dur:n0,hold:"stone",status:N(`Fazendo ${V}`,`Making ${V}`),start:F=>o(F,Rt[z])?void 0:!1,done:F=>{a(F,Rt[z]),F.tools[z]=!0,z==="axe"&&e.stats.axes++,z==="pickaxe"&&e.stats.pickaxes++,t.event(N(`${F.name} fez ${V}.`,`${F.name} made ${V}.`),"good")}})])}function L(z,V){return V==="branch"?g(z,"branch")??d(z):V==="stone"?g(z,"stone",2500)??f(z)??g(z,"stone"):V==="wood"?d(z):null}function D(z,V){for(const F of Object.keys(V)){if(z.inv[F]>=V[F])continue;const R=L(z,F);if(R)return R}return null}function O(z,V,F){return o(z,V)?F():D(z,V)}function W(z,V){return z.tools[V]?null:O(z,Rt[V],()=>k(V))}const B=z=>e.bridgeOk(z)?Rt.bridge:Rt.path;function Y(z){let V=-1;const F=X=>e.pathMarks.has(X)&&!e.reserved.has(`path:${X}`)&&o(z,B(X)),R=e.search(z.cur,X=>(V=F(X)?X:e.adj(X,F))>=0,8e3);if(!R)return null;const U=V;return c([u(R,e.bridgeOk(U)?N("Indo fazer uma ponte","Going to build a bridge"):N("Indo fazer caminho","Going to lay a path")),m({anim:"build",dur:e.bridgeOk(U)?2:1,hold:e.bridgeOk(U)?"plank":"stone",face:U,trade:"pedreiro",status:e.bridgeOk(U)?N("Montando a ponte","Building the bridge"):N("Assentando pedras no caminho","Laying stones on the path"),start:X=>o(X,B(U))&&e.pathMarks.has(U)?void 0:!1,done:X=>{if(e.pathMarks.delete(U),x(),e.bridgeOk(U)){a(X,Rt.bridge),e.bridgeCells.add(U),i[U].h=Ri,n.addBridge(U),e.stats.paths++,e.stats.bridges++||t.event(N(`${X.name} fez a primeira ponte.`,`${X.name} built the first bridge.`),"good");return}if(!e.pathOk(U))return;X.inv.stone--;const j=e.itemAt(U);j&&(e.gone.add(U),n.hideItem(U),l(X,j,1)),i[U].ground="path",n.refreshColumn(U),e.stats.paths++}})],[`path:${U}`])}function H(z){let V=-1;const F=X=>e.torchMarks.has(X)&&!e.reserved.has(`torch:${X}`),R=e.search(z.cur,X=>(V=F(X)?X:e.adj(X,F))>=0,8e3);if(!R)return null;const U=V;return c([u(R,N("Indo pôr uma tocha","Going to place a torch")),m({anim:"build",dur:1.5,hold:"torch",face:U,status:N("Acendendo uma tocha","Lighting a torch"),start:X=>o(X,Rt.torch)&&e.torchMarks.has(U)?void 0:!1,done:X=>{e.torchMarks.delete(U),x(),e.torchOk(U)&&(a(X,Rt.torch),e.torchCells.add(U),n.addTorch(U),e.stats.torches++,e.stats.torches===1&&t.event(N(`${X.name} acendeu a primeira tocha.`,`${X.name} lit the first torch.`),"good"))}})],[`torch:${U}`])}function J(z){if(e.chopMarks.size&&z.tools.axe){const V=d(z,!0);if(V)return V}if(e.mineMarks.size){const V=z.tools.pickaxe?f(z,!0):O(z,Rt.pickaxe,()=>k("pickaxe"));if(V)return V}if(e.pathMarks.size){const V=Y(z)??(z.inv.stone<Rt.path.stone?L(z,"stone"):null)??(z.inv.wood<Rt.bridge.wood?L(z,"wood"):null);if(V)return V}if(e.torchMarks.size){const V=O(z,Rt.torch,()=>H(z));if(V)return V}return null}function ne(z){if(e.fireCells.size&&Math.random()<.6){let R=-1;const U=j=>{const ue=j%s,Re=j/s|0;for(const Ae of e.fireCells)if(Math.max(Math.abs(Ae%s-ue),Math.abs((Ae/s|0)-Re))===2)return Ae;return-1},X=e.search(z.cur,j=>!e.reserved.has(`seat:${j}`)&&(R=U(j))>=0,2500);if(X){const j=X.length?X[X.length-1]:z.cur;return c([u(X,N("Indo descansar perto do fogo","Going to rest by the fire")),m({anim:"sit",dur:10+Math.random()*10,face:R,status:N("Descansando perto do fogo","Resting by the fire")})],[`seat:${j}`])}}let V=0;const F=e.search(z.cur,R=>R!==z.cur&&++V>8&&Math.random()<.05,400);return c(F?[u(F,N("Passeando","Wandering around")),m({anim:"idle",dur:2+Math.random()*3,status:N("Olhando em volta","Looking around")})]:[m({anim:"idle",dur:3,status:N("À toa","Idle")})])}return{has:o,pay:a,give:l,newJob:c,endJob:v,abort:p,walk:u,act:m,face:h,acquire:L,makeOrGet:O,needTool:W,foodCount:M,marks:x,collectJob:g,chopJob:d,mineJob:f,fishJob:_,cookJob:S,eatJob:E,eatBest:y,sleepJob:A,sleepy:T,fireJob:P,craftJob:k,ordersJob:J,leisureJob:ne}}const S2=1.6;function M2(t,e,n){const{cols:i,n:r,N:s}=t;let o=1;const a=x=>!e.blocked(x)&&i[x].ground!=="water"&&!e.penCells[x]&&!e.houseCells[x]&&!e.fireCells.has(x),l=(x,g)=>Math.max(Math.abs(x%r-g%r),Math.abs((x/r|0)-(g/r|0)));function c(x){for(let g=0;g<400&&x>0;g++){const d=Math.floor(Math.random()*s);i[d].ground!=="grass"||!a(d)||(e.animals.push({id:o++,cell:d,next:-1,prog:0,yaw:Math.random()*6.28,state:"wild",pen:null,carrier:null,moveT:Math.random()*4,layT:rd}),x--)}}c(uR);function v(x){for(const g of e.animals){if(g.state==="carried"){const M=g.carrier;!M.alive||!e.reserved.has(`animal:${g.id}`)?(g.state="wild",g.cell=M.cur,g.carrier=null,g.next=-1):g.cell=M.cur;continue}if(g.state==="penned"&&(g.layT-=x,g.layT<=0&&(g.layT=rd*(.8+.4*Math.random()),g.pen.eggs=Math.min(cR,g.pen.eggs+1))),g.next>=0){g.prog+=S2*x,g.prog>=1&&(g.cell=g.next,g.next=-1,g.prog=0);continue}if(g.state==="wild"&&e.reserved.has(`animal:${g.id}`)||(g.moveT-=x,g.moveT>0))continue;g.moveT=1.5+Math.random()*5;const d=[[1,0],[-1,0],[0,1],[0,-1]],[f,_]=d[Math.floor(Math.random()*4)],S=g.cell%r+f,w=(g.cell/r|0)+_;if(S<0||w<0||S>=r||w>=r)continue;const E=w*r+S;(g.state==="penned"?g.pen.interior.has(E):a(E))&&(g.next=E,g.prog=0,g.yaw=Math.atan2(f,_))}}function p(){e.animals.filter(g=>g.state==="wild").length<4&&c(3)}const u=()=>e.pens.find(x=>x.finished&&x.animals<lR&&!e.reserved.has(`tame:${x.id}`))??null;function m(x){const g=u();if(!g)return null;const d=new Map;for(const E of e.animals)E.state==="wild"&&E.next<0&&!e.reserved.has(`animal:${E.id}`)&&d.set(E.cell,E);if(!d.size)return null;let f;const _=e.search(x.cur,E=>{const y=d.has(E)?E:e.adj(E,M=>d.has(M));return y<0?!1:(f=d.get(y),!0)},6e3);if(!_||!f)return null;const S=f,w=()=>n.act({anim:"gather",dur:.8,status:N("Soltando a galinha no cercado","Releasing the chicken into the pen"),trade:"pastor",done:E=>{S.state="penned",S.pen=g,S.carrier=null,S.cell=E.cur,S.layT=rd*Math.random(),g.animals++,e.stats.tamed++||t.event(N(`${E.name} domesticou a primeira galinha.`,`${E.name} tamed the first chicken.`),"good")}});return n.newJob([n.walk(_,N("Indo pegar uma galinha","Going to catch a chicken")),n.act({anim:"gather",dur:1.2,face:S.cell,status:N("Pegando a galinha","Catching the chicken"),trade:"pastor",start:E=>{if(S.state!=="wild"||l(S.cell,E.cur)>1)return!1;S.next=-1},done:E=>{const y=e.search(E.cur,M=>g.interior.has(M),8e3);if(!y)return!1;S.state="carried",S.carrier=E,E.job.steps.unshift(n.walk(y,N("Levando a galinha ao cercado","Taking the chicken to the pen")),w())}})],[`animal:${S.id}`,`tame:${g.id}`])}function h(x){if(x.inv.egg>=$n.egg)return null;const g=e.pens.find(f=>f.eggs>=2&&!e.reserved.has(`eggs:${f.id}`));if(!g)return null;const d=e.search(x.cur,f=>g.interior.has(f),8e3);return d?n.newJob([n.walk(d,N("Indo recolher ovos","Going to collect eggs")),n.act({anim:"gather",dur:1.2,hold:"egg",status:N("Recolhendo ovos","Collecting eggs"),trade:"pastor",done:f=>{const _=Math.min(g.eggs,$n.egg-f.inv.egg);g.eggs-=_,n.give(f,"egg",_),!e.stats.eggs&&_&&t.event(N(`${f.name} recolheu os primeiros ovos.`,`${f.name} collected the first eggs.`),"good"),e.stats.eggs+=_}})],[`eggs:${g.id}`]):null}return{update:v,dawn:p,workJob:x=>m(x)??h(x)}}function E2(t,e,n){const{a:i,b:r,farm:s,pens:o,animals:a,terra:l,village:c,household:v,family:p,storeys:u}=n,m={agricultor:x=>s.workJob(x),pastor:x=>o.fenceJob(x)??a.workJob(x),lenhador:x=>x.inv.wood<45?i.chopJob(x):null,pedreiro:x=>l.levelJob(x)??(x.inv.stone<15?i.collectJob(x,"stone",2500)??i.mineJob(x):null),pescador:x=>(x.inv.fish+x.inv.cooked<4?i.fishJob(x,4):null)??(x.inv.fish>0&&x.inv.cooked<4?i.cookJob(x):null)},h=[x=>s.workJob(x),x=>o.fenceJob(x),x=>a.workJob(x)];return function(g){if(i.sleepy(g))return i.sleepJob(g);if(g.hunger<45){const y=i.eatBest(g,g.hunger<20)??i.cookJob(g)??s.harvestJob(g)??i.fishJob(g,1);if(y)return y}if(g.fire<0)if(e.fireCells.size)g.fire=e.fireCells.values().next().value;else{const y=i.makeOrGet(g,Rt.fire,()=>i.fireJob(g));if(y)return y}const d=i.needTool(g,"rod");if(d)return d;if(i.foodCount(g)<2){const y=s.harvestJob(g)??i.fishJob(g,2);if(y)return y}if(g.inv.fish>0&&g.inv.cooked<2){const y=i.cookJob(g);if(y)return y}const f=i.needTool(g,"axe");if(f)return f;const _=p.feedJob(g);if(_)return _;const S=i.ordersJob(g)??l.levelJob(g);if(S)return S;g.house||v.tryJoin(g);const w=r.houseJob(g);if(w)return w;const E=g.house;if(E!=null&&E.finished){const y=r.furnishJob(g);if(y)return y;if(!g.tools.pickaxe){const M=i.makeOrGet(g,Rt.pickaxe,()=>i.craftJob("pickaxe"));if(M)return M}E.furnished&&(r.markDoorTorch(E),s.markForHouse(E,g),c.roadFor(E,g),c.autoBridge(E,g),o.autoPen(E,g),E.beds.length>=2&&v.aliveResidents(E).length>=E.beds.length&&!u.why(E)&&u.order(E))}if(g.prof){const y=m[g.prof](g);if(y)return y}for(const y of h){const M=y(g);if(M)return M}if(g.inv.branch<4){const y=i.collectJob(g,"branch",2500);if(y)return y}if(g.inv.stone<6){const y=i.collectJob(g,"stone",2500)??i.mineJob(g);if(y)return y}if(g.inv.wood<15){const y=i.chopJob(g);if(y)return y}return i.leisureJob(g)}}const x0=[[3,4],[4,5],[5,6]],y0=["reta","L","T"],xr=[[1,0],[-1,0],[0,1],[0,-1]],S0=6;function th(t=Math.random){const e=()=>{const[L,D]=x0[Math.floor(t()*x0.length)];return t()<.5?{w:L,h:D}:{w:D,h:L}},n=y0[Math.floor(t()*y0.length)],i=e(),r=[{x:0,y:0,w:i.w,h:i.h}];if(n==="L"){const L=e();r.push({x:i.w,y:i.h-L.h,w:L.w,h:L.h})}else if(n==="T"){const L=e();r.push({x:Math.floor((i.w-L.w)/2),y:i.h,w:L.w,h:L.h})}const s=Math.min(...r.map(L=>L.x)),o=Math.min(...r.map(L=>L.y)),a=Math.max(...r.map(L=>L.x+L.w)),l=Math.max(...r.map(L=>L.y+L.h)),c=a-s+2,v=l-o+2,p=(L,D)=>D*c+L,u=(L,D)=>({x:L-s+1,y:D-o+1}),m=new Set;for(const L of r)for(let D=0;D<L.h;D++)for(let O=0;O<L.w;O++){const W=u(L.x+O,L.y+D);m.add(p(W.x,W.y))}const h=[];for(const L of r){for(let D=L.x+2;D<=L.x+L.w-3;D++){const O=[];for(let W=L.y;W<L.y+L.h;W++)O.push(u(D,W));h.push(O)}for(let D=L.y+2;D<=L.y+L.h-3;D++){const O=[];for(let W=L.x;W<L.x+L.w;W++)O.push(u(W,D));h.push(O)}}for(let L=h.length-1;L>0;L--){const D=Math.floor(t()*(L+1));[h[L],h[D]]=[h[D],h[L]]}let x=null,g=[];for(const L of h){const D=new Set(L.map(B=>p(B.x,B.y))),O=new Set([...m].filter(B=>!D.has(B))),W=T2(O,c,v);if(!(W.length!==2||W[0]<S0||W[1]<S0)){x=O,g=L;break}}if(!x)return th(t);const d=g[1+Math.floor(t()*(g.length-2))],f=new Set(x);f.add(p(d.x,d.y));const _=[];for(const L of f)_.push({x:L%c,y:Math.floor(L/c)});const S=[],w=new Set;for(let L=0;L<v;L++)for(let D=0;D<c;D++){if(f.has(p(D,L)))continue;let O=!1;for(let W=-1;W<=1&&!O;W++)for(let B=-1;B<=1&&!O;B++)(B||W)&&f.has(p(D+B,L+W))&&(O=!0);O&&(S.push({x:D,y:L}),w.add(p(D,L)))}const E=[];for(const L of S){const D=xr.filter(([J,ne])=>f.has(p(L.x+J,L.y+ne)));if(D.length!==1)continue;const[O,W]=D[0],B=L.x-O,Y=L.y-W;if(B<0||Y<0||B>=c||Y>=v)continue;const H=p(B,Y);f.has(H)||w.has(H)||E.push(L)}if(E.length===0)return th(t);const y=E[Math.floor(t()*E.length)],M=xr.find(([L,D])=>f.has(p(y.x+L,y.y+D))),T={x:y.x+M[0],y:y.y+M[1]},A=[],P=L=>L.x===0||L.y===0||L.x===c-1||L.y===v-1;for(const L of S)!P(L)||Math.abs(L.x-y.x)+Math.abs(L.y-y.y)<2||xr.filter(([D,O])=>f.has(p(L.x+D,L.y+O))).length===1&&(L.x+L.y)%3===0&&t()<.8&&A.push(L);const k=w2(c,f,w,y,T,d);return{shape:n,w:c,h:v,rooms:r.map(L=>{const D=u(L.x,L.y);return{x:D.x,y:D.y,w:L.w,h:L.h}}),floor:_,walls:S,door:y,innerDoor:d,inside:T,windows:A,furniture:k}}function w2(t,e,n,i,r,s){const o=(M,T)=>T*t+M,a=M=>({x:M%t,y:Math.floor(M/t)}),l=o(s.x,s.y),c=o(r.x,r.y),v=new Set,p=[c];for(v.add(c);p.length;){const M=p.pop(),{x:T,y:A}=a(M);for(const[P,k]of xr){const L=o(T+P,A+k);L===l||!e.has(L)||v.has(L)||(v.add(L),p.push(L))}}const u=(M,T)=>{const A=a(M);return Math.abs(A.x-T.x)+Math.abs(A.y-T.y)},m=M=>M!==l&&u(M,s)>1&&u(M,i)>1,h=M=>{const{x:T,y:A}=a(M);for(const[P,k]of xr)if(n.has(o(T+P,A+k)))return Math.atan2(-P,-k);return null},x=new Set,g=new Set,d=(M,T=-1)=>{const A=new Set([c]),P=[c];for(;P.length;){const k=P.pop(),{x:L,y:D}=a(k);for(const[O,W]of xr){const B=o(L+O,D+W);!e.has(B)||A.has(B)||x.has(B)||B===M||B===T||(A.add(B),P.push(B))}}for(const k of e)if(!x.has(k)&&k!==M&&k!==T&&!A.has(k))return!1;return!0},f=[],_=(M,T,A,P)=>{for(const k of T){if(g.has(k)||!m(k))continue;const L=P(k);if(L!==null&&d(k))return g.add(k),x.add(k),f.push({...a(k),kind:M,yaw:L}),k}return-1},S=[...e].filter(M=>!v.has(M)&&M!==l),w=[...v].filter(M=>M!==c),E=M=>(T,A)=>u(A,M)-u(T,M);S.sort(E(s));for(const M of S){if(!m(M))continue;const T=h(M);if(T===null)continue;const A=a(M),P=o(A.x+Math.round(Math.sin(T)),A.y+Math.round(Math.cos(T)));if(!(!S.includes(P)||!m(P)||!d(M,P))){g.add(M).add(P),x.add(M).add(P),f.push({...A,kind:"bed",yaw:T});break}}_("chest",S,!0,h),w.sort((M,T)=>(h(M)===null?0:1)-(h(T)===null?0:1)||E(i)(M,T));const y=_("table",w,!0,()=>0);if(y>=0){const M=a(y),T=xr.map(([A,P])=>o(M.x+A,M.y+P)).filter(A=>e.has(A));_("chair",T,!0,A=>{const P=a(A);return Math.atan2(M.x-P.x,M.y-P.y)})}return f}function T2(t,e,n){const i=[],r=new Set;for(const s of t){if(r.has(s))continue;r.add(s);const o=[s];let a=0;for(;o.length;){const l=o.pop();a++;const c=l%e,v=Math.floor(l/e);for(const[p,u]of xr){const m=c+p,h=v+u;if(m<0||h<0||m>=e||h>=n)continue;const x=h*e+m;t.has(x)&&!r.has(x)&&(r.add(x),o.push(x))}}i.push(a)}return i}function A2(t,e,n,i,r){const{cols:s,n:o}=t;function a(f,_,S){if(f<1||_<1||f+S.w>=o||_+S.h>=o)return!1;let w=1/0,E=-1/0;const y=(T,A)=>{const P=ut(f+T,_+A),k=s[P];return k.ground!=="grass"&&k.ground!=="dirt"&&k.ground!=="sand"||e.solidTree(P)||e.itemAt(P)||e.houseCells[P]||e.penCells[P]||e.plots.has(P)||e.farmMarks.has(P)||e.levelMarks.has(P)||e.fireCells.has(P)||e.torchCells.has(P)||e.pathMarks.has(P)||e.torchMarks.has(P)?!1:(w=Math.min(w,k.h),E=Math.max(E,k.h),!0)};for(const T of S.floor)if(!y(T.x,T.y))return!1;for(const T of S.walls)if(!y(T.x,T.y))return!1;const M=ut(f+2*S.door.x-S.inside.x,_+2*S.door.y-S.inside.y);return e.blocked(M)||e.houseCells[M]?!1:E-w<=1}function l(f){const _=th(),S={ox:0,oy:0,ok:!1};if(e.search(f.cur,B=>{const Y=B%o-_.door.x,H=(B/o|0)-_.door.y;return a(Y,H,_)?(Object.assign(S,{ox:Y,oy:H,ok:!0}),!0):!1},6e3),!S.ok)return null;const{ox:w,oy:E}=S,y=(B,Y)=>ut(w+B,E+Y),M=e.houses.length;let T=1/0;for(const B of[..._.floor,..._.walls]){const Y=y(B.x,B.y);T=Math.min(T,s[Y].h),e.houseCells[Y]=M+1}const A=B=>B.x===_.door.x&&B.y===_.door.y,P=B=>B.x===0||B.y===0||B.x===_.w-1||B.y===_.h-1,k=B=>_.windows.some(Y=>Y.x===B.x&&Y.y===B.y),L=_.floor.map(B=>({i:y(B.x,B.y),kind:"floor",row:0,room:0,cost:1}));for(let B=0;B<Rn;B++)for(const Y of[!0,!1])for(const H of _.walls)A(H)||P(H)!==Y||L.push({i:y(H.x,H.y),kind:B===Rn-1&&k(H)?"window":"wall",row:B,room:0,cost:1});const D=y(_.door.x,_.door.y);L.push({i:D,kind:"door",row:0,room:0,cost:GC});const O=y(_.inside.x,_.inside.y);_.rooms.forEach((B,Y)=>L.push({i:O,kind:"roof",row:0,room:Y,cost:Ux}));const W={id:M,owner:f.id,residents:[f.id],ox:w,oy:E,plan:_,base:T,steps:L,next:0,finished:!1,expanding:!1,expanded:!1,raising:!1,storeys:null,last:-1,furnIdx:0,furnished:!1,floor:new Set(_.floor.map(B=>y(B.x,B.y))),doorCell:D,insideCell:O,outsideCell:y(2*_.door.x-_.inside.x,2*_.door.y-_.inside.y),beds:[],torch:!1,farm:!1,road:!1,lastBirth:-1/0};return e.houses.push(W),n.addHouse(W),t.event(N(`${f.name} escolheu um lugar para a casa.`,`${f.name} picked a spot for the house.`),"info"),W}function c(f,_){const S=s[_.i];f.last=_.i;const w=f.storeys;if(_.kind==="stair"&&w){_.level||e.furnCells.add(_.i),n.addStair(f,_.i,w.landing,_.level??0);return}if(_.kind==="slab"&&w){n.addSlab(f,_.level,[...w.floor,...w.walls].filter(E=>E!==w.stair)),n.raiseRoofs(f,_.level+1);return}if(_.kind==="bed"&&_.bed){const[E,y]=_.bed.cells,M=(t.cellX(E)+t.cellX(y))/2,T=(t.cellZ(E)+t.cellZ(y))/2,A=_.bed.yaw;f.beds.push({cells:_.bed.cells,x:M+Math.sin(A)*.85,y:Kr(f.base,_.level),z:T+Math.cos(A)*.85,yaw:A,level:_.level}),n.addFurniture(f,{x:0,y:0,kind:"bed",yaw:A},_.bed.cells,_.level);return}_.kind==="open"&&(e.wallCells.delete(_.i),n.removeWall(_.i),f.floor.add(_.i)),(_.kind==="floor"||_.kind==="open"||_.kind==="door"||(_.kind==="wall"||_.kind==="window")&&_.row===0)&&(S.h=f.base,(_.kind==="floor"||_.kind==="open")&&(S.ground="wood"),n.refreshColumn(_.i)),_.kind==="wall"||_.kind==="window"?(_.row===0&&e.wallCells.add(_.i),n.addWall(f,_.i,_.row,_.kind==="window")):_.kind==="door"?n.addDoor(f):_.kind==="roof"&&n.addRoof(f,_.room)}function v(f,_){if(f.finished=!0,f.raising){f.raising=!1,e.stats.storeys++,t.event(N(`${_.name} terminou o ${f.storeys.levels}º andar. Cabem mais 2 humanos na vila.`,`${_.name} finished floor ${f.storeys.levels}. 2 more humans fit in the village.`),"good");return}if(f.expanding){f.expanding=!1,f.expanded=!0,f.furnished=!1,e.stats.expanded++,t.event(N(`${_.name} terminou o quarto novo da casa.`,`${_.name} finished the new room of the house.`),"good");return}e.stats.houses++,t.event(N(`A casa de ${_.name} ficou pronta! Cabem mais 2 humanos na clareira.`,`${_.name}'s house is ready! 2 more humans fit in the clearing.`),"good")}const p=f=>`${f.kind==="window"?"wall":f.kind}:${f.row}:${f.level??0}`,u=(f,_)=>Math.abs(f%o-_%o)+Math.abs((f/o|0)-(_/o|0));function m(f,_){const S=p(f.steps[f.next]),w=f.last>=0?f.last:_.cur;let E=f.next,y=u(f.steps[f.next].i,w);for(let M=f.next+1;M<f.steps.length&&p(f.steps[M])===S&&y>1;M++){const T=u(f.steps[M].i,w);T<y&&(E=M,y=T)}E!==f.next&&([f.steps[f.next],f.steps[E]]=[f.steps[E],f.steps[f.next]])}function h(f){var D;if(!f.house){if(f.siteT>0)return null;if(f.house=l(f),!f.house)return f.siteT=30,null}const _=f.house;if(_.finished)return null;m(_,f);const S=_.steps[_.next];if(f.inv.wood<S.cost)return i.acquire(f,"wood");const w=r.upstairs(S),E=S.kind==="wall"||S.kind==="window"||S.kind==="stair",y=O=>e.adj(O,W=>W===S.i)>=0,M=((D=_.storeys)==null?void 0:D.landing)??-1,T=w?e.search(f.cur,O=>O===M):e.search(f.cur,E?O=>O!==S.i&&y(O):O=>O===S.i||y(O));if(!T)return _.next++,_.next>=_.steps.length&&v(_,f),null;const A=S.kind==="open"?N("Abrindo a passagem","Opening the passage"):S.kind==="roof"?N("Pondo o telhado","Putting on the roof"):S.kind==="door"?N("Pondo a porta","Hanging the door"):S.kind==="floor"?N("Assentando o piso","Laying the floor"):S.kind==="stair"?N("Fazendo a escada","Building the stairs"):S.kind==="slab"?N("Assentando o piso do andar","Laying the upper floor"):S.kind==="bed"?N("Montando a cama","Assembling the bed"):N("Erguendo as paredes","Raising the walls"),P=_.expanding?N("Ampliando: ","Expanding: "):_.raising?N(`${_.storeys.levels}º andar: `,`Floor ${_.storeys.levels}: `):"",k=S.level??0,L=w?[i.act({anim:"walk",dur:.5*k,at:r.climbAt(_,k),status:N("Subindo a escada","Climbing the stairs")})]:[];return i.newJob([i.walk(T,N("Indo construir a casa","Going to build the house")),...L,i.act({anim:"build",dur:S.kind==="roof"||S.kind==="slab"?t0*4:S.kind==="bed"||S.kind==="stair"?2:t0,hold:"plank",face:S.i,at:w?r.standAt(_,S):void 0,status:`${P}${A} (${_.next+1}/${_.steps.length})`,start:O=>O.inv.wood>=S.cost&&!(E&&!w&&S.row%Rn===0&&e.humanOn(S.i,O))?void 0:!1,done:O=>{_.steps[_.next]===S&&(O.inv.wood-=S.cost,c(_,S),_.next++,_.next>=_.steps.length&&v(_,O),O.thinkT=0)}})])}function x(f,_){const S=ut(f.ox+_.x,f.oy+_.y);return _.kind!=="bed"?[S]:[S,ut(f.ox+_.x+Math.round(Math.sin(_.yaw)),f.oy+_.y+Math.round(Math.cos(_.yaw)))]}function g(f){const _=f.house;if(!_||!_.finished||_.furnished)return null;const S=_.plan.furniture[_.furnIdx];if(!S)return _.furnished=!0,null;const w=Ix[S.kind];if(f.inv.wood<w)return i.acquire(f,"wood");const E=x(_,S),y=e.search(f.cur,T=>!E.includes(T)&&e.adj(T,A=>E.includes(A))>=0);if(!y)return _.furnIdx++,null;const M=BC[S.kind];return i.newJob([i.walk(y,N(`Indo montar ${S.kind==="chest"?"o":"a"} ${M}`,`Going to build the ${M}`)),i.act({anim:"build",dur:2,hold:"plank",face:E[0],status:N(`Montando ${S.kind==="chest"?"o":"a"} ${M}`,`Building the ${M}`),start:T=>T.inv.wood>=w&&!E.some(A=>e.humanOn(A,T))?void 0:!1,done:T=>{if(_.plan.furniture[_.furnIdx]===S){T.inv.wood-=w;for(const A of E)e.furnCells.add(A),s[A].h=_.base;if(S.kind==="bed"){const A=(t.cellX(E[0])+t.cellX(E[1]))/2,P=(t.cellZ(E[0])+t.cellZ(E[1]))/2;_.beds.push({cells:E,x:A+Math.sin(S.yaw)*.85,y:_.base,z:P+Math.cos(S.yaw)*.85,yaw:S.yaw,level:0})}n.addFurniture(_,S,E),_.furnIdx++,_.furnIdx>=_.plan.furniture.length&&(_.furnished=!0,_.expanded?t.event(N(`${T.name} montou a cama do quarto novo.`,`${T.name} built the bed for the new room.`),"good"):(e.stats.furnished++,t.event(N(`${T.name} mobiliou a casa.`,`${T.name} furnished the house.`),"good")))}}})])}function d(f){if(f.torch)return;f.torch=!0;const _=f.outsideCell;for(const S of[_+1,_-1,_+o,_-o])if(!(S<0||S>=t.N||e.isDoorCell(S)||!e.torchOk(S)||e.houseCells[S])){e.torchMarks.add(S),e.marksVersion++;return}}return{houseJob:h,furnishJob:g,markDoorTorch:d,placeStep:c}}function b2(t,e,n,i){const{n:r}=t,s=p=>p.bornAt>=0,o=(p,u)=>Math.max(Math.abs(p%r-u%r),Math.abs((p/r|0)-(u/r|0)));function a(){for(const p of e.houses){const u=p.residents.map(h=>e.humans.find(x=>x.id===h)).filter(h=>!!h&&h.alive&&!s(h));if(u.length<2||p.beds.length<2||p.expanding||t.time.sim-p.lastBirth<fR||e.aliveCount()>=e.popCap()||u.some(h=>h.hunger<25||h.health<60)||Math.random()>.6)continue;p.lastBirth=t.time.sim;const m=i.bear(p,u);e.stats.births++,t.event(N(`${u[0].name} e ${u[1].name} tiveram um filho: ${m.name}!`,`${u[0].name} and ${u[1].name} had a child: ${m.name}!`),"good")}}function l(){for(const p of e.humans)p.alive&&s(p)&&t.time.sim-p.bornAt>=dR&&i.grow(p)}function c(p){var g;if(n.sleepy(p))return n.sleepJob(p);if(p.hunger<50){const d=n.eatBest(p,!0);return d||n.newJob([n.act({anim:"sit",dur:4,status:N("Com fome, esperando comida","Hungry, waiting for food")})])}const u=((g=p.house)==null?void 0:g.outsideCell)??p.cur;let m=0;const h=e.search(p.cur,d=>d!==p.cur&&o(d,u)<=5&&++m>3&&Math.random()<.15,300),x=N("Brincando","Playing");return h?n.newJob([n.walk(h,x),n.act({anim:Math.random()<.5?"sit":"idle",dur:2+Math.random()*4,status:x})]):n.newJob([n.act({anim:"idle",dur:3,status:x})])}function v(p){const u=e.humans.find(x=>x.alive&&s(x)&&x.parents.includes(p.id)&&x.hunger<55&&n.foodCount(x)===0&&!e.reserved.has(`feed:${x.id}`));if(!u)return null;const m=["cooked","veg","egg","fish"].find(x=>p.inv[x]>0);if(!m)return null;const h=e.search(p.cur,x=>o(x,u.cur)<=1,5e3);return h?n.newJob([n.walk(h,N(`Levando comida para ${u.name}`,`Taking food to ${u.name}`)),n.act({anim:"gather",dur:1,hold:m,face:u.cur,status:N(`Dando comida para ${u.name}`,`Feeding ${u.name}`),start:x=>u.alive&&o(x.cur,u.cur)<=2&&x.inv[m]>0?void 0:!1,done:x=>{const g=Math.min(2,x.inv[m]);x.inv[m]-=g,n.give(u,m,g)}})],[`feed:${u.id}`]):null}return{dawn:a,update:l,childThink:c,feedJob:v,isChild:s}}function C2(t,e,n,i){const{cols:r,n:s}=t,o=()=>e.plotsVersion++,a=S=>t.time.sim-S.wetAt<kx,l=S=>{const w=r[S].ground;return(w==="grass"||w==="dirt")&&!e.solidTree(S)&&!e.houseCells[S]&&!e.penCells[S]&&!e.fireCells.has(S)&&!e.torchCells.has(S)};let c=0;function v(S){if(c+=S,c<1)return;let w=!1;for(const E of e.plots.values())E.state==="growing"&&(E.t=Math.min(1,E.t+c/sR*(a(E)?1:oR)),E.t>=1&&(E.state="ripe"),w=!0);c=0,w&&o()}function p(S,w){let E=-1;const y=e.search(S.cur,M=>(E=w(M)?M:e.adj(M,w))>=0,6e3);return y?{path:y,target:E}:null}function u(S){return i.act({anim:"gather",dur:1,face:S,status:N("Plantando sementes","Planting seeds"),trade:"agricultor",done:()=>{const w=e.plots.get(S);!w||w.state!=="empty"||(w.state="growing",w.t=0,o())}})}function m(S){if(S.inv.veg>$n.veg-s0)return null;const w=p(S,y=>{var M;return((M=e.plots.get(y))==null?void 0:M.state)==="ripe"&&!e.reserved.has(`plot:${y}`)});if(!w)return null;const E=w.target;return i.newJob([i.walk(w.path,N("Indo colher legumes","Going to harvest vegetables")),i.act({anim:"gather",dur:1.2,hold:"veg",face:E,status:N("Colhendo legumes","Harvesting vegetables"),trade:"agricultor",start:()=>{var y;return((y=e.plots.get(E))==null?void 0:y.state)==="ripe"?void 0:!1},done:y=>{const M=e.plots.get(E);M.state="empty",M.t=0,o(),i.give(y,"veg",s0),e.stats.harvests++||t.event(N(`${y.name} colheu os primeiros legumes da roça.`,`${y.name} harvested the first vegetables from the field.`),"good"),y.job.steps.unshift(u(E))}})],[`plot:${E}`])}function h(S){const w=p(S,E=>{var y;return((y=e.plots.get(E))==null?void 0:y.state)==="empty"&&!e.reserved.has(`plot:${E}`)});return w?i.newJob([i.walk(w.path,N("Indo plantar","Going to plant")),u(w.target)],[`plot:${w.target}`]):null}const x=S=>{const w=e.plots.get(S);return!!w&&w.state==="growing"&&!a(w)&&!e.reserved.has(`plot:${S}`)};function g(S){let w=!1;for(const[M]of e.plots)x(M)&&(w=!0);if(!w)return null;if(!S.tools.bucket)return i.needTool(S,"bucket");if(S.water<=0){let M=-1;const T=e.search(S.cur,P=>(M=e.adj(P,k=>r[k].ground==="water"&&!e.bridgeCells.has(k)))>=0,8e3);if(!T)return null;const A=M;return i.newJob([i.walk(T,N("Indo encher o balde","Going to fill the bucket")),i.act({anim:"cook",dur:1.5,hold:"bucket",face:A,status:N("Enchendo o balde","Filling the bucket"),done:P=>void(P.water=aR)})])}const E=p(S,x);if(!E)return null;const y=E.target;return i.newJob([i.walk(E.path,N("Indo regar a roça","Going to water the field")),i.act({anim:"cook",dur:1.2,hold:"bucket",face:y,status:N("Regando a roça","Watering the field"),trade:"agricultor",start:M=>M.water>0?void 0:!1,done:M=>{const T=e.plots.get(y);T&&(T.wetAt=t.time.sim,M.water--,o())}})],[`plot:${y}`])}function d(S){if(!e.farmMarks.size)return null;if(!S.tools.hoe)return i.needTool(S,"hoe");const w=p(S,y=>e.farmMarks.has(y)&&!e.reserved.has(`till:${y}`));if(!w)return null;const E=w.target;return i.newJob([i.walk(w.path,N("Indo arar a terra","Going to till the soil")),i.act({anim:"mine",dur:2,hold:"hoe",face:E,status:N("Arando a terra","Tilling the soil"),trade:"agricultor",start:()=>e.farmMarks.has(E)&&l(E)?void 0:!1,done:y=>{e.farmMarks.delete(E),i.marks();const M=e.itemAt(E);M&&(e.gone.add(E),n.hideItem(E),i.give(y,M,1)),r[E].ground="soil",n.refreshColumn(E),e.plots.set(E,{state:"empty",t:0,wetAt:-1/0}),o()}})],[`till:${E}`])}function f(S){return m(S)??h(S)??g(S)??d(S)}function _(S,w){if(S.farm)return;S.farm=!0;const E=M=>{const T=M%s,A=M/s|0;if(T+2>=s||A+1>=s)return null;const P=[];for(let k=0;k<2;k++)for(let L=0;L<3;L++)P.push(M+k*s+L);return P.every(k=>e.tillOk(k)&&Math.abs(r[k].h-r[M].h)<=1)?P:null};let y=null;if(e.search(S.outsideCell,M=>M!==S.outsideCell&&!!(y=E(M)),2e3),!!y){for(const M of y)e.farmMarks.add(M);i.marks(),t.event(N(`${w.name} marcou uma roça perto de casa.`,`${w.name} marked out a field near home.`),"info")}}return{update:v,workJob:f,harvestJob:m,markForHouse:_}}const wp=[[1,0],[-1,0],[0,1],[0,-1]],R2=[[3,3],[3,4],[4,3],[4,4]],Lt=(t,e)=>`${t},${e}`;function P2(t,e,n=Math.random){const i=new Set(t.floor.map(c=>Lt(c.x,c.y))),r=new Set(t.walls.map(c=>Lt(c.x,c.y))),s=new Set(t.furniture.map(c=>Lt(c.x,c.y)));for(const c of t.furniture)c.kind==="bed"&&s.add(Lt(c.x+Math.round(Math.sin(c.yaw)),c.y+Math.round(Math.cos(c.yaw))));const o={x:2*t.door.x-t.inside.x,y:2*t.door.y-t.inside.y},a=[];for(const[c,v]of R2)for(let p=-v-1;p<=t.h+1;p++)for(let u=-c-1;u<=t.w+1;u++){const m=l(u,p,c,v);m&&a.push(m)}if(!a.length)return null;return a[Math.floor(n()*a.length)];function l(c,v,p,u){const m=[];for(let M=v;M<v+u;M++)for(let T=c;T<c+p;T++)m.push({x:T,y:M});const h=new Set(m.map(M=>Lt(M.x,M.y)));for(const M of m)if(i.has(Lt(M.x,M.y))||r.has(Lt(M.x,M.y))||!e(M.x,M.y))return null;const x=[];for(let M=v-1;M<=v+u;M++)for(let T=c-1;T<=c+p;T++)h.has(Lt(T,M))||x.push({x:T,y:M});for(const M of x)if(i.has(Lt(M.x,M.y)))return null;for(const M of[...m,...x])if(M.x===o.x&&M.y===o.y)return null;const d=[{cells:Dl(v,u).map(M=>({x:c-1,y:M})),dx:-1,dy:0},{cells:Dl(v,u).map(M=>({x:c+p,y:M})),dx:1,dy:0},{cells:Dl(c,p).map(M=>({x:M,y:v-1})),dx:0,dy:-1},{cells:Dl(c,p).map(M=>({x:M,y:v+u})),dx:0,dy:1}].find(M=>M.cells.every(T=>r.has(Lt(T.x,T.y))));if(!d)return null;const f=d.cells[Math.floor(d.cells.length/2)],_=Lt(f.x+d.dx,f.y+d.dy);if(!i.has(_)||s.has(_)||f.x===t.door.x&&f.y===t.door.y||f.x===t.innerDoor.x&&f.y===t.innerDoor.y)return null;const S=x.filter(M=>!r.has(Lt(M.x,M.y)));for(const M of S)if(!e(M.x,M.y))return null;const w={x:f.x-d.dx,y:f.y-d.dy},E=L2(m,h,x,f,w);if(!E)return null;const y=S.filter((M,T)=>T%2===0&&wp.filter(([A,P])=>h.has(Lt(M.x+A,M.y+P))).length===1);return{room:{x:c,y:v,w:p,h:u},floor:m,walls:S,windows:y,opening:f,bed:E}}}function Dl(t,e){return Array.from({length:e},(n,i)=>t+i)}function L2(t,e,n,i,r){const s=new Set(n.map(a=>Lt(a.x,a.y))),o=[...t].sort((a,l)=>ud(l,i)-ud(a,i));for(const a of o)if(!(ud(a,i)<=1||a.x===r.x&&a.y===r.y))for(const[l,c]of wp){if(!s.has(Lt(a.x+l,a.y+c))||a.x+l===i.x&&a.y+c===i.y)continue;const v=Math.atan2(-l,-c),p={x:a.x+Math.round(Math.sin(v)),y:a.y+Math.round(Math.cos(v))};if(!(!e.has(Lt(p.x,p.y))||p.x===r.x&&p.y===r.y)&&D2(t,new Set([Lt(a.x,a.y),Lt(p.x,p.y)]),r))return{x:a.x,y:a.y,kind:"bed",yaw:v}}return null}function ud(t,e){return Math.abs(t.x-e.x)+Math.abs(t.y-e.y)}function D2(t,e,n){const i=new Set(t.map(o=>Lt(o.x,o.y)).filter(o=>!e.has(o))),r=new Set([Lt(n.x,n.y)]),s=[n];for(;s.length;){const o=s.pop();for(const[a,l]of wp){const c=Lt(o.x+a,o.y+l);!i.has(c)||r.has(c)||(r.add(c),s.push({x:o.x+a,y:o.y+l}))}}return r.size===i.size}function N2(t,e){const{cols:n,n:i}=t,r=a=>a.residents.filter(l=>e.humans.some(c=>c.id===l&&c.alive&&!c.gone));function s(a){if(a.house||a.visitor||a.bornAt>=0)return!1;let l=null,c=1/0;for(const m of e.houses){if(!m.finished||!m.furnished||m.expanding||r(m).length>=Math.max(2,m.beds.length))continue;const h=Math.abs(m.doorCell%i-a.cur%i)+Math.abs((m.doorCell/i|0)-(a.cur/i|0));h<c&&(c=h,l=m)}if(!l)return!1;const v=l,p=r(v);v.residents=[...p,a.id],a.house=v;const u=e.humans.find(m=>m.id===p[0]);return e.stats.shared++,t.event(u?N(`${a.name} foi morar com ${u.name}.`,`${a.name} moved in with ${u.name}.`):N(`${a.name} se mudou para uma casa vazia.`,`${a.name} moved into an empty house.`),"good"),!v.expanded&&v.beds.length<2&&o(v,u??a),!0}function o(a,l){const c=(x,g)=>{const d=a.ox+x,f=a.oy+g;if(d<1||f<1||d>=i-1||f>=i-1)return!1;const _=ut(d,f),S=n[_];return S.ground!=="grass"&&S.ground!=="dirt"&&S.ground!=="sand"&&S.ground!=="path"||Math.abs(S.h-a.base)>1||e.solidTree(_)||e.itemAt(_)||e.isDoorCell(_)?!1:!e.houseCells[_]&&!e.penCells[_]&&!e.plots.has(_)&&!e.farmMarks.has(_)&&!e.fireCells.has(_)&&!e.torchCells.has(_)&&!e.levelMarks.has(_)},v=P2(a.plan,c);if(!v){t.event(N(`Não há espaço para ampliar a casa de ${l.name}.`,`There's no room to expand ${l.name}'s house.`),"info"),a.expanded=!0;return}const p=(x,g)=>ut(a.ox+x,a.oy+g),u=a.plan.rooms.length;a.plan.rooms.push(v.room);for(const x of[...v.floor,...v.walls])e.houseCells[p(x.x,x.y)]=a.id+1;for(const x of v.floor)a.floor.add(p(x.x,x.y));const m=[{i:p(v.opening.x,v.opening.y),kind:"open",row:0,room:u,cost:1}];for(const x of v.floor)m.push({i:p(x.x,x.y),kind:"floor",row:0,room:u,cost:1});const h=x=>v.windows.some(g=>g.x===x.x&&g.y===x.y);for(let x=0;x<Rn;x++)for(const g of v.walls)m.push({i:p(g.x,g.y),kind:x===Rn-1&&h(g)?"window":"wall",row:x,room:u,cost:1});m.push({i:a.insideCell,kind:"roof",row:0,room:u,cost:Ux}),a.next=a.steps.length,a.steps.push(...m),a.plan.furniture.push(v.bed),a.finished=!1,a.expanding=!0,t.event(N(`A casa de ${l.name} vai ganhar um quarto novo.`,`${l.name}'s house will get a new room.`),"info")}return{tryJoin:s,aliveResidents:r}}function I2(t,e,n,i){const{cols:r,n:s}=t;let o=0;const a=h=>e.penCells[h]?e.pens.find(x=>x.id===e.penCells[h]-1)??null:null;function l(h){if(h<0)return null;const x=h%s-2,g=(h/s|0)-2;if(x<1||g<1||x+Si>=s||g+Si>=s)return null;let d=1/0,f=-1/0;for(let w=g;w<g+Si;w++)for(let E=x;E<x+Si;E++){const y=w*s+E;if(!e.freeGround(y)||e.isDoorCell(y))return null;d=Math.min(d,r[y].h),f=Math.max(f,r[y].h)}if(f-d>1)return null;const _=2,S=[[x+_,g,0,-1],[x+_,g+Si-1,0,1],[x,g+_,-1,0],[x+Si-1,g+_,1,0]];for(const[w,E,y,M]of S){const T=(E+M)*s+w+y;if(!e.blocked(T)&&!e.houseCells[T]&&!e.penCells[T])return{x0:x,y0:g,gate:E*s+w}}return null}function c(h){const x=l(h);if(!x)return null;const g={id:o++,x0:x.x0,y0:x.y0,interior:new Set,fence:[],gate:x.gate,built:new Set,gateBuilt:!1,finished:!1,eggs:0,animals:0};for(let d=x.y0;d<x.y0+Si;d++)for(let f=x.x0;f<x.x0+Si;f++){const _=d*s+f;e.penCells[_]=g.id+1,f===x.x0||d===x.y0||f===x.x0+Si-1||d===x.y0+Si-1?_!==x.gate&&g.fence.push(_):g.interior.add(_)}return e.pens.push(g),i.marks(),g}function v(h){const x=a(h);if(!x||x.built.size||x.gateBuilt)return!1;for(const g of[...x.interior,...x.fence,x.gate])e.penCells[g]=0;return e.pens.splice(e.pens.indexOf(x),1),i.marks(),!0}const p=h=>{const x=a(h);return!x||x.finished||e.reserved.has(`fence:${h}`)?!1:h===x.gate?x.built.size===x.fence.length&&!x.gateBuilt:x.fence.includes(h)&&!x.built.has(h)};function u(h){if(!e.pens.some(w=>!w.finished))return null;if(h.inv.wood<Rt.gate.wood)return i.acquire(h,"wood");let x=-1;const g=e.search(h.cur,w=>!p(w)&&(x=e.adj(w,p))>=0,8e3);if(!g)return null;const d=x,f=a(d),_=d===f.gate,S=_?Rt.gate:Rt.fence;return i.newJob([i.walk(g,_?N("Indo pôr a porteira","Going to put up the gate"):N("Indo fazer a cerca","Going to build the fence")),i.act({anim:"build",dur:_?2:1,hold:"plank",face:d,status:_?N("Pondo a porteira","Putting up the gate"):N("Fincando a cerca","Setting fence posts"),trade:"pastor",start:w=>i.has(w,S)&&!e.humanOn(d,w)&&!e.animals.some(E=>E.cell===d&&E.state==="wild")?void 0:!1,done:w=>{e.pens.includes(f)&&(i.pay(w,S),_?(f.gateBuilt=!0,f.finished=!0,n.addFence(f,d,!0),e.stats.pens++,t.event(N(`${w.name} terminou um cercado. Agora dá para domesticar galinhas.`,`${w.name} finished a pen. Chickens can be tamed now.`),"good")):(f.built.add(d),e.fenceCells.add(d),n.addFence(f,d,!1)),i.marks())}})],[`fence:${d}`])}function m(h,x){if(e.pens.length)return;const g=h.outsideCell%s,d=h.outsideCell/s|0;let f=-1;e.search(h.outsideCell,_=>Math.max(Math.abs(_%s-g),Math.abs((_/s|0)-d))>=4&&!!l(_)&&(f=_)>=0,3e3),!(f<0||!c(f))&&t.event(N(`${x.name} marcou um cercado para criar galinhas.`,`${x.name} marked out a pen to raise chickens.`),"info")}return{fits:l,place:c,remove:v,fenceJob:u,autoPen:m,penOf:a}}const M0=[[1,0],[-1,0],[0,1],[0,-1]];function U2(t,e){const n=t*t,i=new Int32Array(n),r=new Uint32Array(n),s=new Int32Array(n);let o=0;return{search(a,l,c=n){o++;let v=0,p=0;for(s[p++]=a,r[a]=o;v<p&&v<c;){const u=s[v++];if(l(u)){const x=[];for(let g=u;g!==a;g=i[g])x.push(g);return x.reverse()}const m=u%t,h=u/t|0;for(const[x,g]of M0){const d=m+x,f=h+g;if(d<0||f<0||d>=t||f>=t)continue;const _=f*t+d;r[_]===o||e(_)||(r[_]=o,i[_]=u,s[p++]=_)}}return null},adj(a,l){const c=a%t,v=a/t|0;for(const[p,u]of M0){const m=c+p,h=v+u;if(m<0||h<0||m>=t||h>=t)continue;const x=h*t+m;if(l(x))return x}return-1}}}function k2(t){const{cols:e,N:n}=t,i={humans:[],houses:[],pens:[],animals:[],choppedAt:new Map,fishGone:new Map,gone:new Set,fireCells:new Set,torchCells:new Set,wallCells:new Set,furnCells:new Set,bridgeCells:new Set,fenceCells:new Set,houseCells:new Int32Array(n),penCells:new Int32Array(n),plots:new Map,plotsVersion:0,chopMarks:new Set,mineMarks:new Set,pathMarks:new Set,torchMarks:new Set,farmMarks:new Set,levelMarks:new Map,marksVersion:0,reserved:new Set,stats:{spawned:0,fires:0,fish:0,cooked:0,axes:0,houses:0,pickaxes:0,mined:0,paths:0,bridges:0,torches:0,furnished:0,nights:0,harvests:0,pens:0,tamed:0,eggs:0,shared:0,expanded:0,leveled:0,births:0,visitors:0,roads:0,storeys:0}},r=u=>e[u].deco==="tree"&&!i.choppedAt.has(u),s=u=>e[u].item&&!i.gone.has(u)?e[u].item.kind:null,o=u=>e[u].ground==="water"&&!i.bridgeCells.has(u)||r(u)||i.wallCells.has(u)||i.furnCells.has(u)||i.fenceCells.has(u),a=U2(t.n,o),l=u=>{const m=e[u].ground;return m==="grass"||m==="dirt"||m==="sand"},c=u=>!!i.houseCells[u]||!!i.penCells[u]||i.plots.has(u)||i.farmMarks.has(u)||i.levelMarks.has(u)||i.fireCells.has(u)||i.torchCells.has(u),v=u=>i.houses.some(m=>m.doorCell===u||m.outsideCell===u);return{...i,...a,solidTree:r,itemAt:s,blocked:o,isRock:u=>e[u].ground==="rock",softGround:l,freeGround:u=>l(u)&&!r(u)&&!s(u)&&!c(u)&&!i.pathMarks.has(u)&&!i.torchMarks.has(u),bridgeOk:u=>e[u].ground==="water"&&!i.bridgeCells.has(u),pathOk:u=>l(u)&&!r(u)&&!i.houseCells[u]&&!i.penCells[u]&&!i.fireCells.has(u)&&!i.farmMarks.has(u),torchOk:u=>(e[u].ground!=="water"||i.bridgeCells.has(u))&&!r(u)&&!i.wallCells.has(u)&&!i.furnCells.has(u)&&!i.fireCells.has(u)&&!i.torchCells.has(u)&&!i.penCells[u]&&!i.plots.has(u)&&!v(u),tillOk:u=>{const m=e[u].ground;return(m==="grass"||m==="dirt")&&!r(u)&&!c(u)&&!i.pathMarks.has(u)&&!i.torchMarks.has(u)&&!v(u)},levelOk:u=>(l(u)||e[u].ground==="path")&&!r(u)&&!i.houseCells[u]&&!i.penCells[u]&&!i.plots.has(u)&&!i.farmMarks.has(u)&&!i.fireCells.has(u)&&!i.torchCells.has(u),isDoorCell:v,fishAround:u=>a.adj(u,m=>e[m].fish!==void 0&&!i.fishGone.has(m)),humanOn:(u,m)=>i.humans.some(h=>{var x,g;return h!==m&&h.alive&&(h.cur===u||((g=(x=h.job)==null?void 0:x.steps[0])==null?void 0:g.kind)==="walk"&&h.job.steps[0].path[0]===u)}),canSpawn:u=>!o(u)&&e[u].ground!=="rock",aliveCount:()=>i.humans.filter(u=>u.alive&&!u.visitor).length,popCap:()=>2+2*i.stats.houses+2*i.stats.storeys}}function F2(t,e){const{n}=t,i=[1,-1,n,-n],r=(h,x)=>Math.abs(h%n-x%n)+Math.abs((h/n|0)-(x/n|0)),s=h=>h>=0&&e.houseCells[h]?e.houses[e.houseCells[h]-1]??null:null;function o(h){var x;return!h.finished||!h.furnished||h.expanding||h.raising?N("A casa precisa estar pronta e mobiliada.","The house must be finished and furnished."):(((x=h.storeys)==null?void 0:x.levels)??1)>=id?N(`O prédio já tem ${id} andares.`,`The building already has ${id} floors.`):null}function a(h,x){const g=_=>h.floor.has(_)&&_!==x&&!e.furnCells.has(_);if(!g(h.insideCell))return!1;const d=new Set([h.insideCell]),f=[h.insideCell];for(;f.length;){const _=f.pop();for(const S of i){const w=_+S;g(w)&&!d.has(w)&&(d.add(w),f.push(w))}}for(const _ of h.floor)if(g(_)&&!d.has(_))return!1;return!0}function l(h){const x=[...h.floor],g=[];for(let S=0;S<t.N;S++)e.houseCells[S]===h.id+1&&!h.floor.has(S)&&g.push(S);const d=new Set(g);let f=null,_=-1;for(const S of x)if(!(S===h.insideCell||e.furnCells.has(S)))for(const w of i){const E=S-w;if(!d.has(S+w)||!h.floor.has(E)||e.furnCells.has(E))continue;const y=r(S,h.doorCell);y<=_||!a(h,S)||(f={stair:S,landing:E},_=y)}return f?{levels:1,...f,floor:x,walls:g}:null}function c(h,x){const g=new Set(h.floor),d=new Set(h.walls),f=new Set([h.stair,h.landing]),_=[];for(const w of h.floor)if(!f.has(w))for(const E of i){if(!d.has(w+E))continue;const y=w-E;if(!g.has(y)||f.has(y))continue;const M=E===1?-1:E===-1?1:0,T=E===n?-1:E===-n?1:0;_.push({cells:[w,y],yaw:Math.atan2(M,T),d:r(w,h.stair)});break}if(!_.length)return null;_.sort((w,E)=>E.d-w.d);const S=_[(x-1)%_.length];return{cells:S.cells,yaw:S.yaw}}function v(h){const x=o(h);if(x)return t.event(x,"bad"),!1;if(!h.storeys&&(h.storeys=l(h),!h.storeys))return t.event(N("Não há lugar para a escada nesta casa.","There is no room for a staircase in this house."),"bad"),!1;const g=h.storeys,d=g.levels,f=new Set(g.floor),_=E=>i.filter(y=>f.has(E+y)).length===1&&(E%n+(E/n|0))%3===0,S=[{i:g.stair,kind:"stair",row:0,room:0,cost:HC,level:d-1},{i:g.stair,kind:"slab",row:0,room:0,cost:Math.ceil(g.floor.length/3),level:d}];for(let E=0;E<Rn;E++)for(const y of g.walls)S.push({i:y,kind:E===Rn-1&&_(y)?"window":"wall",row:d*Rn+E,room:0,cost:1,level:d});const w=c(g,d);return w&&S.push({i:w.cells[0],kind:"bed",row:0,room:0,cost:Ix.bed,level:d,bed:w}),g.levels=d+1,h.next=h.steps.length,h.steps.push(...S),h.finished=!1,h.raising=!0,t.event(N(`A casa vai ganhar o ${d+1}º andar.`,`The house will get floor ${d+1}.`),"info"),!0}const p=h=>(h.level??0)>=1;function u(h,x){const g=h.storeys,d=x.level;let f=g.landing;if(x.kind==="slab")f=g.stair;else if(x.kind!=="stair"){const y=new Set(g.floor),M=x.kind==="bed"?x.bed.cells:[x.i];for(const T of M){const A=i.map(P=>T+P).find(P=>y.has(P)&&P!==g.stair&&!M.includes(P));if(A!==void 0){f=A;break}}}const _=t.cellX(f),S=t.cellZ(f),w=t.cellX(x.i)-_,E=t.cellZ(x.i)-S;return{x:_,y:Kr(h.base,d),z:S,yaw:w||E?Math.atan2(w,E):0,lift:0}}function m(h,x){const g=h.storeys,d=t.cellX(g.stair)-t.cellX(g.landing),f=t.cellZ(g.stair)-t.cellZ(g.landing);return{x:t.cellX(g.stair),y:Kr(h.base,x)-Rn/2,z:t.cellZ(g.stair),yaw:Math.atan2(d,f),lift:0}}return{houseAt:s,why:o,order:v,upstairs:p,standAt:u,climbAt:m}}const O2=Ri+4;function z2(t,e,n,i){const{cols:r}=t;function s(a,l){return!e.levelOk(a)&&!e.levelMarks.has(a)||r[a].h===l||l<Ri||l>O2?!1:(e.levelMarks.set(a,l),i.marks(),!0)}function o(a){if(!e.levelMarks.size)return null;if(!a.tools.shovel)return i.needTool(a,"shovel");const l=i.has(a,Rt.raise),c=h=>{const x=e.levelMarks.get(h);return x!==void 0&&!e.reserved.has(`level:${h}`)&&(r[h].h>x||l)};let v=-1;const p=e.search(a.cur,h=>(v=e.adj(h,c))>=0,8e3);if(!p)return[...e.levelMarks].some(([x,g])=>r[x].h<g)&&!l?i.acquire(a,"stone"):null;const u=v,m=r[u].h>e.levelMarks.get(u);return i.newJob([i.walk(p,N("Indo nivelar o terreno","Going to level the ground")),i.act({anim:"mine",dur:1.5,hold:"shovel",face:u,status:m?N("Cavando para nivelar","Digging to level"):N("Aterrando para nivelar","Filling in to level"),trade:"pedreiro",start:h=>{const x=e.levelMarks.get(u);if(x===void 0||e.humanOn(u,h)||e.solidTree(u)||r[u].h<x&&!i.has(h,Rt.raise))return!1},done:h=>{const x=e.levelMarks.get(u);if(x===void 0)return;const g=r[u];g.h>x?g.h-=1:g.h<x&&(i.pay(h,Rt.raise),g.h+=1);const d=e.itemAt(u);d&&(e.gone.add(u),n.hideItem(u),i.give(h,d,1)),n.refreshColumn(u),e.stats.leveled++||t.event(N(`${h.name} começou a nivelar o terreno.`,`${h.name} started leveling the ground.`),"good"),g.h===x&&(e.levelMarks.delete(u),i.marks())}})],[`level:${u}`])}return{mark:s,levelJob:o}}const E0=8;function B2(t,e,n){const{cols:i,n:r}=t;let s=!1;function o(l,c){if(l.road)return;l.road=!0;const v=e.houses.filter(d=>d!==l&&d.finished),p=new Set(v.map(d=>d.outsideCell)),u=p.size?d=>p.has(d):d=>!e.fireCells.has(d)&&e.adj(d,f=>e.fireCells.has(f))>=0;if(!p.size&&!e.fireCells.size)return;const m=e.search(l.outsideCell,u,8e3);if(!m)return;let h=0;for(const d of[l.outsideCell,...m])i[d].ground==="path"||e.pathMarks.has(d)||!e.pathOk(d)||(e.pathMarks.add(d),h++);if(!h)return;n.marks(),e.stats.roads++;const x=v.find(d=>d.outsideCell===m[m.length-1]),g=x&&e.humans.find(d=>d.id===x.owner);t.event(g?N(`${c.name} vai ligar a casa à de ${g.name} com um caminho de pedra.`,`${c.name} will connect the house to ${g.name}'s with a stone path.`):N(`${c.name} vai fazer um caminho de pedra até a fogueira.`,`${c.name} will make a stone path to the campfire.`),"info")}function a(l,c){if(s)return;if(e.bridgeCells.size||[...e.pathMarks].some(m=>e.bridgeOk(m))){s=!0;return}let v=null,p=1/0,u=0;if(e.search(l.outsideCell,m=>{if(u++,i[m].ground==="water")return!1;const h=m%r,x=m/r|0;for(const[g,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const f=[];let _=h+g,S=x+d;for(;_>=0&&S>=0&&_<r&&S<r&&i[S*r+_].ground==="water"&&f.length<=E0;)f.push(S*r+_),_+=g,S+=d;if(!f.length||f.length>E0||_<0||S<0||_>=r||S>=r)continue;const w=S*r+_;if(e.blocked(w)||i[w].ground==="rock")continue;const E=f.length*4+u/40;E<p&&(p=E,v=f)}return!1},4e3),s=!0,!!v){for(const m of v)e.pathMarks.add(m);n.marks(),t.event(N(`${c.name} quer uma ponte para atravessar o rio.`,`${c.name} wants a bridge to cross the river.`),"info")}}return{roadFor:o,autoBridge:a}}const w0=[{k:"veg",amount:5,text:"legumes",en:"vegetables"},{k:"cooked",amount:3,text:"peixe assado",en:"grilled fish"},{k:"wood",amount:20,text:"madeira",en:"wood"},{k:"stone",amount:8,text:"pedras",en:"stone"},{k:"egg",amount:4,text:"ovos",en:"eggs"}];function G2(t,e,n,i){const{n:r}=t;let s=.9*Jt;const o=p=>{const u=p%r,m=p/r|0;return u===0||m===0||u===r-1||m===r-1};function a(){if(t.time.sim<s||t.isNight()||t.tod()>.45||!e.fireCells.size||!e.aliveCount()||(s=t.time.sim+hR*(.7+.6*Math.random()),e.humans.some(h=>h.visitor&&h.alive&&!h.gone)))return;const p=[],u=e.fireCells.values().next().value;if(e.search(u,h=>(o(h)&&e.canSpawn(h)&&p.push(h),p.length>=30)),!p.length)return;const m=i.arrive(p[Math.floor(Math.random()*p.length)]);e.stats.visitors++,t.event(N(`Um viajante, ${m.name}, chegou pela borda da clareira.`,`A traveler, ${m.name}, arrived from the edge of the clearing.`),"info")}function l(p){const u=e.search(p.cur,o);return u?n.newJob([n.walk(u,N("Indo embora","Leaving")),n.act({anim:"idle",dur:.2,status:N("Indo embora","Leaving"),done:m=>i.leave(m)})]):null}function c(p){const u=p.visitor;if(p.hunger=Math.max(p.hunger,70),n.sleepy(p))return n.sleepJob(p);if(u.leaving||t.time.sim>u.leaveAt)return u.leaving=!0,l(p)??n.newJob([n.act({anim:"idle",dur:.2,status:N("Indo embora","Leaving"),done:m=>i.leave(m)})]);if(!u.gift){let m=-1;const h=e.search(p.cur,x=>!e.fireCells.has(x)&&(m=e.adj(x,g=>e.fireCells.has(g)))>=0);return h?n.newJob([n.walk(h,N("Visitando a vila","Visiting the village")),n.act({anim:"sit",dur:25,face:m,status:N("Contando histórias na fogueira","Telling stories by the fire"),done:x=>{u.gift=!0,v(x),u.stays&&e.aliveCount()<e.popCap()?i.settle(x):u.leaving=!0}})]):(u.leaving=!0,null)}return n.leisureJob(p)}function v(p){const u=e.humans.filter(g=>g.alive&&!g.visitor&&!g.gone);if(!u.length)return;const m=u.reduce((g,d)=>d.hunger<g.hunger?d:g),h=w0[Math.floor(Math.random()*w0.length)],x=Math.min(h.amount,$n[h.k]-m.inv[h.k]);x<=0||(n.give(m,h.k,x),t.event(N(`${p.name} deu ${x} de ${h.text} para ${m.name}.`,`${p.name} gave ${x} ${h.en} to ${m.name}.`),"good"))}return{update:a,think:c}}const H2=.62,V2=8018490;function W2(t,e,n){const{cols:i}=t,r=k2(t),s=y2(t,r,e),o=F2(t,r),a=A2(t,r,e,s,o),l=C2(t,r,e,s),c=I2(t,r,e,s),v=M2(t,r,s),p=z2(t,r,e,s),u=B2(t,r,s),m=N2(t,r),h=b2(t,r,s,{bear:y,grow:M}),x=G2(t,r,s,{arrive:T,settle:A,leave:P}),g=E2(t,r,{a:s,b:a,farm:l,pens:c,animals:v,terra:p,village:u,household:m,family:h,storeys:o});let d=1,f=!1,_=!1;function S(){const R=U=>r.humans.filter(X=>X.alive&&!X.visitor&&X.prof===U).length;return pR.reduce((U,X)=>R(X)<R(U)?X:U)}function w(R,U,X){const j=d++,ue=n(X,U),Re=Cl[(j-1)%Cl.length]+(j>Cl.length?` ${Math.ceil(j/Cl.length)}`:"");ue.group.position.set(t.cellX(R),i[R].h,t.cellZ(R)),t.scene.add(ue.group);const Ae={id:j,name:Re,shirt:X,m:ue,cur:R,prog:0,falling:!1,vy:0,fallY:i[R].h,inv:kC(),tools:OC(),water:0,hunger:85,energy:90,health:100,alive:!0,job:null,actT:0,started:!1,thinkT:.3,siteT:0,status:N("Chegando","Arriving"),house:null,fire:-1,sleeping:!1,inBed:!1,prof:null,bornAt:-1,parents:[],visitor:null,gone:!1};return r.humans.push(Ae),Ae}function E(R){const U=w(R,"adult",l0[(d-1)%l0.length]);U.falling=!0,U.fallY=i[R].h+3,U.prof=S(),r.stats.spawned++;const X=bl[U.prof].toLowerCase();t.event(N(`${U.name} chegou à clareira (${X}).`,`${U.name} arrived in the clearing (${X}).`),"info")}function y(R,U){const X=w(R.insideCell,"adult",U[Math.floor(Math.random()*U.length)].shirt);return X.bornAt=t.time.sim,X.parents=U.map(j=>j.id),X.house=R,X.hunger=70,X.m.group.scale.setScalar(H2),X}function M(R){R.bornAt=-1,R.m.group.scale.setScalar(1),R.prof=S(),R.house=null,s.abort(R);const U=bl[R.prof].toLowerCase();t.event(N(`${R.name} cresceu e virou ${U}.`,`${R.name} grew up (${U}).`),"good")}function T(R){const U=w(R,"visitor",V2);return U.visitor={leaveAt:t.time.sim+.5*Jt,gift:!1,stays:Math.random()<.4,leaving:!1},U.status=N("Chegando de viagem","Arriving from a journey"),U}function A(R){R.visitor=null,R.prof=S();const U=bl[R.prof].toLowerCase();t.event(N(`${R.name} gostou da clareira e decidiu ficar (${U}).`,`${R.name} liked the clearing and decided to stay (${U}).`),"good")}function P(R){R.gone=!0,t.event(N(`${R.name} seguiu viagem.`,`${R.name} went on their way.`),"info")}function k(R){var j,ue,Re;const U=(Re=(ue=(j=R.job)==null?void 0:j.steps[0])==null?void 0:ue.path)==null?void 0:Re[0],X=i[R.cur].ground==="path"&&(U===void 0||i[U].ground==="path");return QC*(X?eR:1)*(R.energy<10?.6:1)}function L(R,U){const X=R.job,j=X.steps[0];if(!j){s.endJob(R),R.thinkT=0;return}if(R.status=j.status,j.kind==="walk"){const Re=j.path;if(Re.length&&r.blocked(Re[0]))return s.abort(R);for(R.prog+=k(R)*U;Re.length&&R.prog>=1;)if(R.prog-=1,R.cur=Re.shift(),Re.length&&r.blocked(Re[0]))return R.prog=0,s.abort(R);Re.length||(R.prog=0,X.steps.shift());return}if(!R.started){if(R.started=!0,R.actT=0,j.face!==void 0&&s.face(R,j.face),j.start&&j.start(R)===!1)return s.abort(R);Qf(R.m,j.hold??null)}if(R.actT+=U*(j.trade&&j.trade===R.prof?mR:1),!!(j.until?j.until(R):R.actT>=(j.dur??0))){if(X.steps.shift(),R.started=!1,Qf(R.m,null),j.done&&j.done(R)===!1)return s.abort(R);X.steps.length||(s.endJob(R),R.thinkT=0)}}function D(R,U){s.endJob(R),R.alive=!1,R.status=N("Morto","Dead"),t.event(N(`${R.name} morreu de ${U}.`,`${R.name} died of ${U}.`),"bad")}function O(R,U){if(R.falling){R.vy-=40*U,R.fallY+=R.vy*U,R.fallY<=i[R.cur].h&&(R.fallY=i[R.cur].h,R.falling=!1);return}if(!R.alive||R.gone)return;const X=R.bornAt>=0;if(R.hunger=Math.max(0,R.hunger-iR*U*(R.sleeping?.5:1)*(X?.5:1)),R.sleeping?R.energy=Math.min(100,R.energy+100/(Jt*(R.inBed?.25:.4))*U):R.energy=Math.max(0,R.energy-rR*U),R.hunger<=0){if(R.health-=r0*U,R.health<=0)return D(R,N("fome","starvation"))}else R.hunger>30&&(R.health=Math.min(100,R.health+r0*.5*U));if(R.siteT>0&&(R.siteT-=U),R.job){R.energy<5&&!R.job.steps.some(j=>j.anim==="sleep")?(s.abort(R),R.thinkT=0):L(R,U);return}R.thinkT-=U,!(R.thinkT>0)&&(R.job=R.visitor?x.think(R):X?h.childThink(R):g(R),R.thinkT=R.job?0:1,R.job||(R.status=N("À toa","Idle")))}let W=0;function B(R){if(W-=R,!(W>0)){W=5;for(const[U,X]of r.choppedAt)t.time.sim-X<tR||r.houseCells[U]||r.penCells[U]||i[U].ground!=="grass"||r.fireCells.has(U)||r.torchCells.has(U)||r.humans.some(j=>j.cur===U)||(r.choppedAt.delete(U),e.setTreeVisible(U,!0));for(const[U,X]of r.fishGone)t.time.sim-X>=nR&&r.fishGone.delete(U)}}function Y(){for(let R=r.humans.length-1;R>=0;R--){const U=r.humans[R];U.gone&&(s.endJob(U),t.scene.remove(U.m.group),r.humans.splice(R,1))}}function H(R){for(;R>0;){const X=Math.min(.25,R);R-=X,t.time.sim+=X;for(const j of r.humans)O(j,X);B(X),l.update(X),v.update(X)}h.update(),x.update(),Y();const U=t.isNight();if(f&&!U&&r.aliveCount()>0){r.stats.nights++;const X=Math.floor(t.time.sim/Jt)+1;t.event(N(`Amanheceu. Dia ${X}.`,`Dawn. Day ${X}.`),"info"),v.dawn(),h.dawn()}else!f&&U&&r.humans.length&&t.event(N("Anoiteceu.","Night fell."),"info");f=U,!_&&ne().every(X=>X.done)&&(_=!0)}function J(R,U){var X;for(const j of r.humans){const ue=j.m.group;if(j.falling){ue.position.set(t.cellX(j.cur),j.fallY,t.cellZ(j.cur));continue}const Re=(X=j.job)==null?void 0:X.steps[0];let Ae="idle",re=0,Ce=t.cellX(j.cur),pe=t.cellZ(j.cur),We=i[j.cur].h;if(!j.alive)Ae="sleep";else if((Re==null?void 0:Re.kind)==="walk"&&Re.path.length){Ae="walk";const _t=Re.path[0],tt=t.cellX(_t)-Ce,Xt=t.cellZ(_t)-pe;We+=(i[_t].h-We)*j.prog,Ce+=tt*j.prog,pe+=Xt*j.prog,(tt||Xt)&&(ue.rotation.y=Math.atan2(tt,Xt))}else(Re==null?void 0:Re.kind)==="act"&&j.started&&(Ae=Re.anim??"idle",Re.at&&({x:Ce,y:We,z:pe}=Re.at,ue.rotation.y=Re.at.yaw,re=Re.at.lift));const ct=FR(j.m,Ae,R,j.actT,k(j),re);ue.position.set(Ce,We+ct*ue.scale.y,pe),j.m.ring.visible=j.id===U&&j.alive}}function ne(){const R=r.stats,U=(X,j,ue,Re,Ae)=>({id:X,label:j,feat:ue,done:Re>=Ae,progress:Ae>1?`${Math.min(Re,Ae)}/${Ae}`:""});return[U("spawn",N("Solte um humano na clareira","Drop a human in the clearing"),N("O primeiro humano chegou à clareira!","The first human arrived in the clearing!"),R.spawned,1),U("fire",N("Acenda uma fogueira","Light a campfire"),N("Fogo! A vila tem sua primeira fogueira.","Fire! The village has its first campfire."),R.fires,1),U("fish",N("Pesque um peixe","Catch a fish"),N("Primeiro peixe fisgado no rio.","First fish caught in the river."),R.fish,1),U("cook",N("Asse um peixe na fogueira","Cook a fish on the fire"),N("Peixe assado no jantar.","Roast fish for dinner."),R.cooked,1),U("axe",N("Faça um machado","Craft an axe"),N("Um machado de pedra e galho ficou pronto.","A stone-and-stick axe is ready."),R.axes,1),U("house",N("Termine uma casa com telhado","Finish a house with a roof"),N("A primeira casa da vila está de pé.","The village's first house is standing."),R.houses,1),U("furnish",N("Mobilie uma casa","Furnish a house"),N("Cama, mesa, cadeira e baú: a casa virou lar.","Bed, table, chair and chest: the house became a home."),R.furnished,1),U("pickaxe",N("Faça uma picareta","Craft a pickaxe"),N("Com a picareta, a pedra pode ser minerada.","With a pickaxe, stone can be mined."),R.pickaxes,1),U("mine",N("Minere blocos de pedra","Mine stone blocks"),N("Pedra minerada para as obras da vila.","Stone mined for the village works."),R.mined,5),U("path",N("Construa um caminho de pedra","Build a stone path"),N("Um caminho de pedra liga a vila.","A stone path connects the village."),R.paths,15),U("bridge",N("Faça uma ponte sobre o rio","Build a bridge over the river"),N("Uma ponte atravessa o rio.","A bridge crosses the river."),R.bridges,1),U("torch",N("Acenda tochas","Light torches"),N("Tochas iluminam a noite da vila.","Torches light up the village at night."),R.torches,3),U("harvest",N("Colha legumes da roça","Harvest vegetables"),N("A roça deu a primeira colheita.","The field gave its first harvest."),R.harvests,5),U("pen",N("Termine um cercado","Finish an animal pen"),N("Um cercado pronto para as galinhas.","A pen ready for the chickens."),R.pens,1),U("tame",N("Domestique galinhas","Tame chickens"),N("As galinhas agora moram no cercado.","The chickens now live in the pen."),R.tamed,3),U("eggs",N("Recolha ovos","Collect eggs"),N("Ovos frescos no café da manhã.","Fresh eggs for breakfast."),R.eggs,5),U("share",N("Duas pessoas numa casa","Two people in one house"),N("Dois humanos agora dividem uma casa.","Two humans now share a house."),R.shared,1),U("expand",N("Amplie uma casa com um quarto","Add a bedroom to a house"),N("A casa ganhou um quarto novo.","The house got a new bedroom."),R.expanded,1),U("storey",N("Construa um andar de cima (prédio)","Build an upper floor (building)"),N("A vila tem seu primeiro prédio, com escada e tudo.","The village has its first building, stairs and all."),R.storeys,1),U("birth",N("Tenha um filho na vila","Have a child in the village"),N("Nasceu a primeira criança da vila!","The village's first child was born!"),R.births,1),U("visit",N("Receba um visitante","Welcome a visitor"),N("Um viajante visitou a vila.","A traveler visited the village."),R.visitors,1),U("pop",N("Tenha humanos vivos ao mesmo tempo","Have humans alive at the same time"),N("A vila está crescendo.","The village is growing."),r.aliveCount(),3),U("nights",N("Sobreviva a noites","Survive nights"),N("A vila sobreviveu às primeiras noites.","The village survived its first nights."),R.nights,3)]}function z(R){const U=R.house;if(R.visitor)return N("De passagem","Passing through");if(!U)return N("Sem casa","Homeless");const X=m.aliveResidents(U).filter(Re=>Re!==R.id).map(Re=>{var Ae;return(Ae=r.humans.find(re=>re.id===Re))==null?void 0:Ae.name}),j=R.bornAt>=0?N(" (mora com os pais)"," (lives with parents)"):X.length?N(` (com ${X.join(", ")})`,` (with ${X.join(", ")})`):"",ue=Math.round(100*U.next/U.steps.length);return U.raising?N(`Construindo o ${U.storeys.levels}º andar (${ue}%)${j}`,`Building floor ${U.storeys.levels} (${ue}%)${j}`):U.expanding?N(`Ampliando a casa (${ue}%)${j}`,`Expanding the house (${ue}%)${j}`):U.finished?(U.furnished?N("Casa mobiliada","Furnished house"):N("Casa pronta","House built"))+j:N(`Construindo (${ue}%)`,`Building (${ue}%)`)}function V(R){const U=R.bornAt>=0;return{id:R.id,name:R.name,shirt:`#${R.shirt.toString(16).padStart(6,"0")}`,status:R.alive?R.status:N("Morto","Dead"),alive:R.alive,hunger:Math.round(R.hunger),energy:Math.round(R.energy),health:Math.round(Math.max(0,R.health)),inv:{...R.inv},tools:{...R.tools},house:z(R),role:R.visitor?N("Visitante","Visitor"):U?N("Criança","Child"):R.prof?bl[R.prof]:"",child:U,visitor:!!R.visitor}}function F(){let R=0;for(const U of r.plots.values())U.state==="ripe"&&R++;return{chickens:r.animals.filter(U=>U.state==="penned").length,plots:r.plots.size,ripe:R,eggs:r.pens.reduce((U,X)=>U+X.eggs,0)}}return{st:r,spawn:E,update:H,pose:J,objectives:ne,humanInfo:V,villageInfo:F,pens:c,terra:p,storeys:o,won:()=>_,lost:()=>r.stats.spawned>0&&r.aliveCount()===0}}const Nl=36,T0=3/1.75;function X2(t,e,n){const i=new CC({antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(1),i.shadowMap.enabled=!0,i.shadowMap.type=ea,i.shadowMap.autoUpdate=!1,i.domElement.style.display="block",i.domElement.style.imageRendering="pixelated",t.appendChild(i.domElement);const r=new aE,s=NR(r,e,n.onEvent),{camera:o,screen:a}=JR(),l=m2(s),c=g2(s),v=new nt({color:Nx}),p=new nt({color:UC}),u=c2(s,v,p),m=v2(s),h=n2(s,c.boxGeo),x=o2(s,v,p,u.branchGeo,u.stoneGeo),g=UR(v,p),d=r2(s,c.boxGeo),f={refreshColumn:c.refresh,hideItem:u.hide,setTreeVisible:m.setVisible,addFire:x.addFire,addTorch:x.addTorch,addBridge:z=>{const V=U=>U>=0&&U<s.N&&(e.columns[U].ground!=="water"||_.st.bridgeCells.has(U)),F=z%s.n,R=F>0&&V(z-1)||F<s.n-1&&V(z+1);h.addBridge(z,R)},addWall:h.addWall,removeWall:h.removeWall,addFence:d.addFence,addDoor:h.addDoor,addRoof:h.addRoof,addFurniture:h.addFurniture,addStair:h.addStair,addSlab:h.addSlab,raiseRoofs:h.raiseRoofs,addHouse:h.addHouse},_=W2(s,f,(z,V)=>kR(g,z,V==="visitor")),S=i2(s,_.st),w=e2(s,_.st),E=x2(s,_.st.fishGone),y=u2(s,_.st),M=l2(s,a,_.st.humans,h),T=QR({ctx:s,camera:o,canvas:i.domElement,screen:a,sim:_,opts:n,terrain:c.mesh,floor:c.floor,treeMeshes:[m.wood,m.leaf],treeOwner:m.ownerOf,setHover:y.setHover,toggleHouseView:()=>M.setMode(M.mode==="full"?"doll":"full")});let A=1,P=!1;function k(){const z=t.clientWidth,V=t.clientHeight;i.setSize(Math.max(1,Math.floor(z/T0)),Math.max(1,Math.floor(V/T0)),!1),i.domElement.style.width=`${z}px`,i.domElement.style.height=`${V}px`,o.left=-Nl*(z/V),o.right=Nl*(z/V),o.top=Nl,o.bottom=-Nl,o.updateProjectionMatrix()}const L=performance.now();let D=L,O=0;function W(){const z=performance.now(),V=Math.min(.05,(z-D)/1e3);D=z,O++;const F=(z-L)/1e3;_.update(P?0:V*i0[A]),_.pose(V*i0[Math.max(A,1)],T.selected),T.update(V);const R=l.update();h.windowMat.emissive.setHex(16757322).multiplyScalar(.9*(1-R)),x.update(F,V,1-R,T.controls.target),E.update(F,.3+.7*R),y.update(F),S.update(),w.update(F),M.update(V),O%2===0&&E.renderReflection(i,o,T.controls.target),(O%2===1||O<3)&&(i.shadowMap.needsUpdate=!0),i.render(r,o)}let B=0;const Y=()=>{B=requestAnimationFrame(Y),W()},H=new ResizeObserver(k);H.observe(t),k(),Y();function J(){const z=Math.floor((6+s.tod()*24)%24*60);return{day:Math.floor(s.time.sim/Jt)+1,clock:`${String(Math.floor(z/60)).padStart(2,"0")}:${String(z%60).padStart(2,"0")}`,night:s.isNight(),speed:A,humans:_.st.humans.map(_.humanInfo),alive:_.st.aliveCount(),popCap:_.st.popCap(),village:_.villageInfo(),objectives:_.objectives(),won:_.won(),lost:_.lost(),selected:T.selected,following:T.following,houseView:M.mode,camAngle:T.angle}}function ne(){cancelAnimationFrame(B),H.disconnect(),T.dispose();const z=new Set,V=new Set;r.traverse(F=>{const R=F;R.geometry&&z.add(R.geometry),R.material&&(Array.isArray(R.material)?R.material:[R.material]).forEach(U=>V.add(U)),F instanceof tn&&F.dispose()}),z.forEach(F=>F.dispose()),V.forEach(F=>F.dispose()),g.dispose(),x.dispose(),E.dispose(),i.dispose(),i.domElement.remove()}return{setTool:T.setTool,setSpeed(z){A=z},setMenu(z){P=z,T.setMenu(z)},select:T.select,setFollow:T.setFollow,rotateCamera:T.rotate,setHouseView:M.setMode,snapshot:J,dispose:ne}}function nh(){return Math.random().toString(36).slice(2,10)}const $2=t=>(t.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function Y2(t,e,n=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:$2(t),size:24,node:e,...n.length>0?{aliases:n}:{}}}const j2=t=>{let e="",n=!1;for(const i of t){if(i==="-"||i==="_"||i<=" "){n=e.length>0;continue}e.length===0?e+=i.toLowerCase():e+=n?i.toUpperCase():i,n=!1}return e},q2=t=>{const e=j2(t);return e.charAt(0).toUpperCase()+e.slice(1)},ih=(...t)=>{const e=new Set;for(const n of t)if(typeof n=="string")for(const i of n.split(/\s+/))i&&e.add(i);return[...e].join(" ")},Ps={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function dd(t){return t!=null}function Z2(t,e={}){var u,m;const n=e.attributeNames??{},i=h=>n[h]??h,r=t.size??t.width??Ps.width,s=t.size??t.height??Ps.height,o=((u=t.aliases)==null?void 0:u.filter(h=>typeof h=="string"&&h.trim()!=="").map(h=>`lucide-${h}`))??[],a=[...t.name?[`lucide-${t.name}`]:[],...o],l=((m=e.className)==null?void 0:m.split(" ").filter(Boolean))??[],c=e.includeDefaultClasses===!1?ih(...l):ih("lucide",...a,...l);let v=e.strokeWidth??Ps["stroke-width"];if(e.absoluteStrokeWidth){const h=Number(v)*Number(t.size??t.width??Ps.width)/Number(e.size??e.width??Ps.width);Number.isFinite(h)&&(v=h)}return["svg",{...Object.entries(Ps).reduce((h,[x,g])=>(h[i(x)]=g,h),{}),..."color"in e&&e.color&&{[i("stroke")]:e.color},..."size"in e&&dd(e.size)&&{[i("width")]:e.size,[i("height")]:e.size},..."width"in e&&dd(e.width)&&{[i("width")]:e.width},..."height"in e&&dd(e.height)&&{[i("height")]:e.height},[i("stroke-width")]:v,...c&&{[i("class")]:c},[i("viewBox")]:`0 0 ${r} ${s}`,...e.hasA11yProp===!1?{[i("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(h=>{const[x,g,d]=h,f=e.nonScalingStroke?{[i("vector-effect")]:"non-scaling-stroke",...g}:g;return d?[x,f,d]:[x,f]})]}function K2(t,e={}){return Z2(t,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const J2=t=>{if(t==null||typeof t!="object")return!1;for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&t[e]!=null)return!0;return!1},Q2=qe.createContext({}),e3=()=>qe.useContext(Q2),t3=qe.forwardRef(({color:t,size:e,width:n,height:i,strokeWidth:r,absoluteStrokeWidth:s,nonScalingStroke:o,className:a="",children:l,iconNode:c=[],icon:v={node:c,aliases:[],size:24},...p},u)=>{const{size:m=24,strokeWidth:h=2,absoluteStrokeWidth:x=!1,nonScalingStroke:g=!1,color:d="currentColor",className:f=""}=e3()??{},_=J2(p),[S,w,E=[]]=K2(v,{color:t??d,width:n??e??m,height:i??e??m,strokeWidth:r??h,absoluteStrokeWidth:s??x,nonScalingStroke:o??g,className:ih(f,a),hasA11yProp:_,attributes:p});return qe.createElement(S,{ref:u,...w},[...E.map(([y,M])=>qe.createElement(y,M)),...Array.isArray(l)?l:[l]])});function lt(t,e=[],n=[]){const i=typeof t=="string"?Y2(t,e,n):t,r=qe.forwardRef(({className:s,...o},a)=>qe.createElement(t3,{ref:a,icon:i,className:s,...o}));return i.name&&(r.displayName=q2(i.name)),r}const zx={name:"award",size:24,node:[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]};zx.node;const n3=lt(zx),Bx={name:"axe",size:24,node:[["path",{d:"m14 12-8.381 8.38a1 1 0 0 1-3.001-3L11 9",key:"5z9253"}],["path",{d:"M15 15.5a.5.5 0 0 0 .5.5A6.5 6.5 0 0 0 22 9.5a.5.5 0 0 0-.5-.5h-1.672a2 2 0 0 1-1.414-.586l-5.062-5.062a1.205 1.205 0 0 0-1.704 0L9.352 5.648a1.205 1.205 0 0 0 0 1.704l5.062 5.062A2 2 0 0 1 15 13.828z",key:"19zklq"}]]};Bx.node;const i3=lt(Bx),Gx={name:"bird",size:24,node:[["path",{d:"M16 7h.01",key:"1kdx03"}],["path",{d:"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20",key:"oj1oa8"}],["path",{d:"m20 7 2 .5-2 .5",key:"12nv4d"}],["path",{d:"M10 18v3",key:"1yea0a"}],["path",{d:"M14 17.75V21",key:"1pymcb"}],["path",{d:"M7 18a6 6 0 0 0 3.84-10.61",key:"1npnn0"}]]};Gx.node;const r3=lt(Gx),Hx={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};Hx.node;const s3=lt(Hx),Vx={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};Vx.node;const o3=lt(Vx),Wx={name:"chevron-up",size:24,node:[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]};Wx.node;const a3=lt(Wx),Xx={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5",key:"1k8m61"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};Xx.node;const Tp=lt(Xx),$x={name:"crosshair",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]};$x.node;const l3=lt($x),Yx={name:"dices",size:24,node:[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2",key:"6agr2n"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6",key:"1o487t"}],["path",{d:"M6 18h.01",key:"uhywen"}],["path",{d:"M10 14h.01",key:"ssrbsk"}],["path",{d:"M15 6h.01",key:"cblpky"}],["path",{d:"M18 9h.01",key:"2061c0"}]]};Yx.node;const c3=lt(Yx),jx={name:"droplet",size:24,node:[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7",key:"jbeoh6"}]]};jx.node;const u3=lt(jx),qx={name:"egg",size:24,node:[["path",{d:"M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12",key:"1le142"}]]};qx.node;const d3=lt(qx),Zx={name:"fish",size:24,node:[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6",key:"nrfgdt"}],["path",{d:"M18 12v.5",key:"18hhni"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86",key:"16dt7o"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33",key:"l9di03"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4",key:"1kjonw"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98",key:"1zlm23"}]]};Zx.node;const f3=lt(Zx),Kx={name:"house",size:24,node:[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],aliases:["home"]};Kx.node;const Ap=lt(Kx),Jx={name:"languages",size:24,node:[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]};Jx.node;const h3=lt(Jx),Qx={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};Qx.node;const p3=lt(Qx),ey={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};ey.node;const m3=lt(ey),ty={name:"mouse-pointer-2",size:24,node:[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z",key:"ptkub"}]]};ty.node;const g3=lt(ty),ny={name:"pause",size:24,node:[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]};ny.node;const v3=lt(ny),iy={name:"pickaxe",size:24,node:[["path",{d:"m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999",key:"1lw9ds"}],["path",{d:"M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024",key:"ffj4ej"}],["path",{d:"M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069",key:"8tj4zw"}],["path",{d:"M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z",key:"hh6h97"}]]};iy.node;const _3=lt(iy),ry={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};ry.node;const eu=lt(ry),sy={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};sy.node;const bp=lt(sy),oy={name:"rotate-cw",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]};oy.node;const x3=lt(oy),ay={name:"shovel",size:24,node:[["path",{d:"M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z",key:"1gcedi"}],["path",{d:"M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z",key:"pg9kv3"}],["path",{d:"m9 15 7.879-7.878",key:"1o1zgh"}]]};ay.node;const y3=lt(ay),ly={name:"skull",size:24,node:[["path",{d:"m12.5 17-.5-1-.5 1z",key:"1sevzv"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z",key:"1o5pge"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}]]};ly.node;const S3=lt(ly),cy={name:"sprout",size:24,node:[["path",{d:"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3",key:"139s4v"}],["path",{d:"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4",key:"1dlkgp"}],["path",{d:"M5 21h14",key:"11awu3"}]]};cy.node;const uy=lt(cy),dy={name:"square-dashed",size:24,node:[["path",{d:"M5 3a2 2 0 0 0-2 2",key:"y57alp"}],["path",{d:"M19 3a2 2 0 0 1 2 2",key:"18rm91"}],["path",{d:"M21 19a2 2 0 0 1-2 2",key:"1j7049"}],["path",{d:"M5 21a2 2 0 0 1-2-2",key:"sbafld"}],["path",{d:"M9 3h1",key:"1yesri"}],["path",{d:"M9 21h1",key:"15o7lz"}],["path",{d:"M14 3h1",key:"1ec4yj"}],["path",{d:"M14 21h1",key:"v9vybs"}],["path",{d:"M3 9v1",key:"1r0deq"}],["path",{d:"M21 9v1",key:"mxsmne"}],["path",{d:"M3 14v1",key:"vnatye"}],["path",{d:"M21 14v1",key:"169vum"}]],aliases:["box-select"]};dy.node;const M3=lt(dy),fy={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};fy.node;const E3=lt(fy),hy={name:"trophy",size:24,node:[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2",key:"pwuv1l"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2",key:"1y54w1"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3",key:"e30mpu"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3",key:"i0yafy"}]]};hy.node;const py=lt(hy),my={name:"user-plus",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]};my.node;const w3=lt(my),gy={name:"users",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]]};gy.node;const T3=lt(gy),vy={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};vy.node;const _y=lt(vy);function A3(t){return K.jsx("div",{className:"overlay dim",children:K.jsxs("div",{className:"menu-card small end achievement",role:"dialog","aria-modal":"true","aria-labelledby":"ach-title",children:[K.jsx("div",{className:"end-icon",children:K.jsx(n3,{size:44})}),K.jsxs("span",{className:"ach-kicker",children:[N("Conquista","Achievement")," · ",t.done,"/",t.total]}),K.jsx("h2",{id:"ach-title",children:t.objective.feat}),K.jsxs("p",{className:"muted",children:[N("Objetivo cumprido:","Objective complete:")," ",t.objective.label,t.objective.progress?` (${t.objective.progress})`:""]}),K.jsxs("button",{className:"btn primary big",autoFocus:!0,onClick:t.onClose,children:[K.jsx(eu,{size:18})," ",N("Continuar","Continue")]})]})})}function b3(t){return K.jsx("div",{className:"overlay dim",children:K.jsxs("div",{className:`menu-card small end ${t.won?"win":"lose"}`,children:[K.jsx("div",{className:"end-icon",children:t.won?K.jsx(py,{size:40}):K.jsx(S3,{size:40})}),K.jsx("h2",{children:t.won?N("A vila está de pé!","The village stands!"):N("A clareira ficou vazia","The clearing is empty")}),K.jsx("p",{className:"muted",children:t.won?N(`Você cumpriu todos os objetivos no dia ${t.day}. Pode continuar construindo à vontade.`,`You completed every objective on day ${t.day}. Feel free to keep building.`):N(`Todos os humanos morreram no dia ${t.day}. Dá para soltar outro e tentar de novo.`,`Every human died on day ${t.day}. You can drop another one and try again.`)}),K.jsxs("button",{className:"btn primary big",onClick:t.onContinue,children:[K.jsx(eu,{size:18})," ",N("Continuar jogando","Keep playing")]}),K.jsxs("button",{className:"btn",onClick:t.onRestart,children:[K.jsx(bp,{size:16})," ",N("Recomeçar este mundo","Restart this world")]}),K.jsxs("button",{className:"btn ghost",onClick:t.onMenu,children:[K.jsx(Ap,{size:16})," ",N("Menu inicial","Main menu")]})]})})}function C3({onClose:t}){return K.jsx("div",{className:"overlay dim",onClick:t,children:K.jsxs("div",{className:"menu-card help",onClick:e=>e.stopPropagation(),children:[K.jsx("button",{className:"btn ghost icon close",onClick:t,"aria-label":N("Fechar","Close"),children:K.jsx(_y,{size:18})}),K.jsx("h2",{children:N("Como jogar","How to play")}),K.jsx("p",{children:N("Os humanos vivem sozinhos: pegam galhos e pedras, acendem fogueira, pescam e assam peixe, fazem ferramentas, cortam árvores, constroem e mobiliam a casa. Depois a vila cresce: cada casa ganha uma roça (arar, plantar, regar com balde, colher legumes), um caminho de pedra até a vizinha, uma ponte sobre o rio e um cercado onde domesticam galinhas que botam ovos. Dormem quando estão cansados (na cama, se tiverem, ou perto do fogo) e, descansados, podem seguir acordados de noite.","Humans live on their own: they gather branches and stones, light a campfire, fish and cook, make tools, chop trees, then build and furnish a house. Then the village grows: each house gets a farm (till, plant, water with a bucket, harvest vegetables), a stone path to the neighbor, a bridge over the river and a pen where they tame egg-laying chickens. They sleep when tired (in bed if they have one, or by the fire) and, once rested, may stay awake at night.")}),K.jsx("p",{children:N("Cada humano tem um ofício (agricultor, lenhador, pedreiro, pastor ou pescador): faz primeiro o seu trabalho e faz mais rápido. Quem chega sem casa pode dividir a de quem mora sozinho; a casa ganha um quarto novo com outra cama. Um casal com duas camas e bem alimentado pode ter um filho, que cresce em dois dias. De vez em quando chega um visitante pela borda: traz um presente e às vezes fica.","Each human has a trade (farmer, woodcutter, mason, herder or fisher): they do that work first, and faster. Newcomers without a home can share the house of someone living alone; the house gets a new room with another bed. A well-fed couple with two beds can have a child, who grows up in two days. Now and then a visitor arrives from the edge: they bring a gift and sometimes stay.")}),K.jsxs("ul",{children:[K.jsx("li",{children:N("1 Selecionar: clique num humano para ver ofício, inventário, necessidades e o que está fazendo.","1 Select: click a human to see their trade, inventory, needs and what they are doing.")}),K.jsx("li",{children:N("2 Humano: solte um humano. Cabem 2, e mais 2 a cada casa pronta e a cada andar.","2 Human: drop a human. Room for 2, plus 2 per finished house and per floor.")}),K.jsx("li",{children:N("A vila cresce sozinha: casa cheia (uma cama por morador) vira prédio, com escada interna, até 4 andares. Cada andar ganha uma cama e +2 de população.","The village grows on its own: a full house (one bed per resident) becomes a building with an inner staircase, up to 4 floors. Each floor adds a bed and +2 population.")})]}),K.jsx("p",{children:N("Cada objetivo cumprido mostra uma conquista e pausa o jogo. Todos feitos = vitória.","Each completed objective shows an achievement and pauses the game. Complete them all to win.")}),K.jsx("p",{className:"muted",children:N("Velocidades: 1 = tempo real, 2 = 5×, 3 = 10×, 4 = 20×; espaço pausa, Esc abre o menu. Câmera: arraste, roda para zoom, WASD ou setas; Q e E giram 90°. V alterna a casa completa e a casa de boneca (sem telhado e sem as paredes da frente, para ver dentro).","Speeds: 1 = real time, 2 = 5×, 3 = 10×, 4 = 20×; space pauses, Esc opens the menu. Camera: drag, wheel to zoom, WASD or arrows; Q and E rotate 90°. V switches between the full house and the dollhouse (no roof and no front walls, to see inside).")})]})})}const R3=[{k:"branch",label:()=>N("Galhos","Branches"),color:"#7a4f2a"},{k:"stone",label:()=>N("Pedras","Stones"),color:"#7d8189"},{k:"wood",label:()=>N("Madeira","Wood"),color:"#e0a85c"},{k:"fish",label:()=>N("Peixe cru","Raw fish"),color:"#f2862e"},{k:"cooked",label:()=>N("Peixe assado","Cooked fish"),color:"#9a5a2a"},{k:"veg",label:()=>N("Legumes","Vegetables"),color:"#e8862a"},{k:"egg",label:()=>N("Ovos","Eggs"),color:"#f4eedc"}],P3=[{k:"rod",label:()=>N("Vara","Rod"),icon:K.jsx(f3,{size:16})},{k:"axe",label:()=>N("Machado","Axe"),icon:K.jsx(i3,{size:16})},{k:"pickaxe",label:()=>N("Picareta","Pickaxe"),icon:K.jsx(_3,{size:16})},{k:"hoe",label:()=>N("Enxada","Hoe"),icon:K.jsx(uy,{size:16})},{k:"shovel",label:()=>N("Pá","Shovel"),icon:K.jsx(y3,{size:16})},{k:"bucket",label:()=>N("Balde","Bucket"),icon:K.jsx(u3,{size:16})}];function fd({label:t,value:e,color:n}){return K.jsxs("div",{className:"bar",children:[K.jsx("span",{children:t}),K.jsx("div",{className:"track",children:K.jsx("div",{className:"fill",style:{width:`${e}%`,background:e<25?"#e0524a":n}})}),K.jsx("b",{children:e})]})}function L3(t){const e=t.human;return K.jsxs("div",{className:"human-panel panel",children:[K.jsxs("div",{className:"hp-head",children:[K.jsx("span",{className:"swatch",style:{background:e.shirt}}),K.jsx("h3",{children:e.name}),e.role&&K.jsx("span",{className:`hp-role ${e.visitor?"visitor":""}`,children:e.role}),K.jsx("button",{className:`btn ghost icon ${t.following?"on":""}`,title:N("Seguir com a câmera","Follow with camera"),"aria-label":N("Seguir","Follow"),onClick:()=>t.onFollow(!t.following),children:K.jsx(l3,{size:16})}),K.jsx("button",{className:"btn ghost icon",title:N("Fechar","Close"),"aria-label":N("Fechar","Close"),onClick:t.onClose,children:K.jsx(_y,{size:16})})]}),K.jsx("div",{className:`status ${e.alive?"":"dead"}`,children:e.status}),K.jsx(fd,{label:N("Fome","Hunger"),value:e.hunger,color:"#e0a85c"}),K.jsx(fd,{label:N("Energia","Energy"),value:e.energy,color:"#6fb3e0"}),K.jsx(fd,{label:N("Saúde","Health"),value:e.health,color:"#5fb47a"}),!e.child&&!e.visitor&&K.jsxs(K.Fragment,{children:[K.jsx("div",{className:"hp-section",children:N("Ferramentas","Tools")}),K.jsx("div",{className:"tools-row",children:P3.map(n=>K.jsxs("span",{className:e.tools[n.k]?"have":"",title:n.label(),children:[n.icon," ",n.label()]},n.k))})]}),K.jsx("div",{className:"hp-section",children:N("Inventário","Inventory")}),K.jsx("div",{className:"inv",children:R3.map(n=>K.jsxs("div",{className:"slot",children:[K.jsx("span",{className:"chip",style:{background:n.color}}),K.jsx("span",{className:"slot-label",children:n.label()}),K.jsxs("b",{children:[e.inv[n.k],K.jsxs("small",{children:["/",$n[n.k]]})]})]},n.k))}),K.jsx("div",{className:"hp-house",children:e.house})]})}function xy(t){return K.jsxs("div",{className:"lang",role:"group","aria-label":"Idioma / Language",children:[K.jsx(h3,{size:18,className:"muted"}),["pt","en"].map(e=>K.jsx("button",{className:`btn ghost ${t.lang===e?"on":""}`,"aria-pressed":t.lang===e,onClick:()=>t.onLang(e),children:e==="pt"?"Português":"English"},e))]})}function D3(t){const[e,n]=qe.useState(t.seed),i=()=>t.onStart(e.trim()||nh());return K.jsx("div",{className:"overlay menu-screen",children:K.jsxs("div",{className:"menu-card",children:[K.jsx("h1",{className:"title",children:Px}),K.jsx("span",{className:"tagline",children:N("uma vila de blocos","a village of blocks")}),K.jsx("p",{className:"subtitle",children:N("Solte humanos num mundo de blocos e ajude a vila a sobreviver: fogo, pesca, casas, prédios, tochas e caminhos.","Drop humans into a world of blocks and help the village survive: fire, fishing, houses, buildings, torches and paths.")}),K.jsxs("label",{className:"field",children:[K.jsx("span",{children:N("Semente do mundo","World seed")}),K.jsxs("div",{className:"row",children:[K.jsx("input",{value:e,onChange:r=>n(r.target.value),onKeyDown:r=>r.key==="Enter"&&i(),"aria-label":N("Semente","Seed")}),K.jsx("button",{className:"btn ghost icon",title:N("Semente aleatória","Random seed"),"aria-label":N("Semente aleatória","Random seed"),onClick:()=>n(nh()),children:K.jsx(c3,{size:18})})]})]}),K.jsxs("button",{className:"btn primary big",onClick:i,children:[K.jsx(eu,{size:18})," ",N("Novo jogo","New game")]}),K.jsxs("button",{className:"btn ghost",onClick:t.onHelp,children:[K.jsx(Tp,{size:16})," ",N("Como jogar","How to play")]}),K.jsx(xy,{lang:t.lang,onLang:t.onLang})]})})}function N3({objectives:t}){const[e,n]=qe.useState(!0),i=t.filter(r=>r.done).length;return K.jsxs("div",{className:"objectives panel",children:[K.jsxs("button",{className:"obj-head",onClick:()=>n(!e),children:[K.jsx(py,{size:16}),K.jsx("span",{children:N("Objetivos","Objectives")}),K.jsxs("b",{children:[i,"/",t.length]}),e?K.jsx(a3,{size:16}):K.jsx(o3,{size:16})]}),e&&K.jsx("ul",{children:t.map(r=>K.jsxs("li",{className:r.done?"done":"",children:[K.jsx("span",{className:"check",children:r.done&&K.jsx(s3,{size:12})}),K.jsx("span",{children:r.label}),r.progress&&K.jsx("small",{children:r.progress})]},r.id))})]})}function I3(t){return K.jsx("div",{className:"overlay dim",onClick:t.onResume,children:K.jsxs("div",{className:"menu-card small",onClick:e=>e.stopPropagation(),children:[K.jsx("h2",{children:N("Pausado","Paused")}),K.jsxs("p",{className:"muted",children:[N("Mundo","World"),": ",t.seed]}),K.jsxs("button",{className:"btn primary big",onClick:t.onResume,children:[K.jsx(eu,{size:18})," ",N("Continuar","Continue")]}),K.jsxs("button",{className:"btn",onClick:t.onRestart,children:[K.jsx(bp,{size:16})," ",N("Recomeçar este mundo","Restart this world")]}),K.jsxs("button",{className:"btn",onClick:t.onHelp,children:[K.jsx(Tp,{size:16})," ",N("Como jogar","How to play")]}),K.jsxs("button",{className:"btn ghost",onClick:t.onMenu,children:[K.jsx(Ap,{size:16})," ",N("Menu inicial","Main menu")]}),K.jsx(xy,{lang:t.lang,onLang:t.onLang})]})})}function U3(t){return t.humans.length?K.jsx("div",{className:"roster panel",children:t.humans.map(e=>K.jsxs("button",{className:`who ${t.selected===e.id?"on":""} ${e.alive?"":"dead"}`,onClick:()=>t.onSelect(e.id),title:e.status,children:[K.jsx("span",{className:"swatch",style:{background:e.shirt}}),K.jsx("span",{className:"who-name",children:e.name}),e.role&&K.jsx("span",{className:`who-role ${e.visitor?"visitor":""}`,children:e.role}),K.jsx("span",{className:"who-status",children:e.status}),e.alive&&e.hunger<25&&K.jsx("span",{className:"warn",title:N("Com fome","Hungry"),children:"!"})]},e.id))}):null}function k3({toasts:t}){return K.jsx("div",{className:"toasts","aria-live":"polite",children:t.map(e=>K.jsx("div",{className:`toast ${e.tone}`,children:e.text},e.id))})}const rh=[{id:"select",key:"1",icon:K.jsx(g3,{size:22}),get label(){return N("Selecionar","Select")},get hint(){return N("Clique num humano para ver o inventário","Click a human to see their inventory")}},{id:"human",key:"2",icon:K.jsx(w3,{size:22}),get label(){return N("Humano","Human")},get hint(){return N("Clique num tile livre para soltar um humano","Click a free tile to drop a human")}}];function F3({tool:t,onTool:e}){const n=rh.find(i=>i.id===t);return K.jsxs("div",{className:"toolbar-wrap",children:[K.jsx("div",{className:"tool-hint",children:n.hint}),K.jsx("div",{className:"toolbar panel",role:"toolbar","aria-label":N("Ferramentas","Tools"),children:rh.map(i=>K.jsxs("button",{className:t===i.id?"tool active":"tool","aria-pressed":t===i.id,"aria-label":i.label,title:`${i.label} (${i.key})`,onClick:()=>e(i.id),children:[i.icon,K.jsx("span",{className:"tool-key",children:i.key}),K.jsx("span",{className:"tool-label",children:i.label})]},i.id))})]})}function O3({v:t}){return!t.plots&&!t.chickens?null:K.jsxs("div",{className:"village",children:[t.plots>0&&K.jsxs("span",{title:N(`Canteiros da roça (${t.ripe} maduros)`,`Farm plots (${t.ripe} ripe)`),children:[K.jsx(uy,{size:15})," ",t.ripe,"/",t.plots]}),t.chickens>0&&K.jsxs("span",{title:N("Galinhas nos cercados","Chickens in pens"),children:[K.jsx(r3,{size:15})," ",t.chickens]}),t.chickens>0&&K.jsxs("span",{title:N("Ovos esperando nos cercados","Eggs waiting in pens"),children:[K.jsx(d3,{size:15})," ",t.eggs]})]})}const z3=[0,1,2,3,4];function B3(t){const{snap:e}=t;return K.jsxs("div",{className:"topbar panel",children:[K.jsxs("div",{className:`clock ${e.night?"night":"day"}`,title:e.night?N("Noite","Night"):N("Dia","Day"),children:[e.night?K.jsx(m3,{size:18}):K.jsx(E3,{size:18}),K.jsxs("span",{children:[N("Dia","Day")," ",e.day]}),K.jsx("b",{children:e.clock})]}),K.jsx("div",{className:"seg",role:"group","aria-label":N("Velocidade","Speed"),children:z3.map(n=>{const i=n?N(`Velocidade ${n}`,`Speed ${n}`):N("Pausar (espaço)","Pause (space)");return K.jsx("button",{className:t.speed===n?"on":"",title:i,"aria-label":i,onClick:()=>t.onSpeed(n),children:n?K.jsx("span",{className:"speed-num",children:n}):K.jsx(v3,{size:16})},n)})}),K.jsxs("div",{className:"seg",role:"group","aria-label":N("Câmera","Camera"),children:[K.jsx("button",{title:N("Girar à esquerda (Q)","Rotate left (Q)"),"aria-label":N("Girar à esquerda","Rotate left"),onClick:()=>t.onRotate(-1),children:K.jsx(bp,{size:16})}),K.jsx("button",{title:N("Girar à direita (E)","Rotate right (E)"),"aria-label":N("Girar à direita","Rotate right"),onClick:()=>t.onRotate(1),children:K.jsx(x3,{size:16})})]}),K.jsxs("div",{className:"seg",role:"group","aria-label":N("Ver casas (V)","House view (V)"),children:[K.jsx("button",{className:e.houseView==="full"?"on":"",title:N("Casa completa (V)","Full house (V)"),"aria-label":N("Casa completa","Full house"),onClick:()=>t.onHouseView("full"),children:K.jsx(Ap,{size:16})}),K.jsx("button",{className:e.houseView==="doll"?"on":"",title:N("Casa de boneca: sem telhado e sem as paredes da frente (V)","Dollhouse: no roof, no front walls (V)"),"aria-label":N("Casa de boneca","Dollhouse"),onClick:()=>t.onHouseView("doll"),children:K.jsx(M3,{size:16})})]}),K.jsxs("div",{className:"pop",title:N("Humanos vivos / limite (cada casa pronta e cada andar liberam mais 2)","Living humans / limit (each finished house and each floor add 2)"),children:[K.jsx(T3,{size:16}),e.alive,"/",e.popCap]}),K.jsx(O3,{v:e.village}),K.jsx("button",{className:"btn ghost icon",title:N("Como jogar","How to play"),"aria-label":N("Como jogar","How to play"),onClick:t.onHelp,children:K.jsx(Tp,{size:18})}),K.jsx("button",{className:"btn ghost icon",title:N("Menu (Esc)","Menu (Esc)"),"aria-label":"Menu",onClick:t.onMenu,children:K.jsx(p3,{size:18})})]})}function G3(){const[t,e]=qe.useState("menu"),[n,i]=qe.useState(nh),[r,s]=qe.useState(0),[o,a]=qe.useState("select"),[l,c]=qe.useState(1),[v,p]=qe.useState(!1),[u,m]=qe.useState(!1),[h,x]=qe.useState(null),[g,d]=qe.useState([]),[f,_]=qe.useState({won:!1,lost:!1}),[S,w]=qe.useState(Dx()),E=V=>{RC(V),w(V)},[y,M]=qe.useState([]),T=qe.useRef(new Set),A=qe.useRef(1),P=qe.useMemo(()=>TR(n),[n]),k=qe.useRef(null),L=qe.useRef(null),D=qe.useRef(t);D.current=t;const O=qe.useCallback((V,F)=>{const R=Date.now()+Math.random();d(U=>[...U.slice(-4),{id:R,text:V,tone:F}]),setTimeout(()=>d(U=>U.filter(X=>X.id!==R)),5e3)},[]);qe.useEffect(()=>{if(!k.current)return;const V=X2(k.current,P,{onEvent:(F,R)=>{D.current==="game"&&O(F,R)},onSelect:()=>{},onToolDone:()=>a("select")});return V.setMenu(D.current==="menu"),L.current=V,x(V.snapshot()),_({won:!1,lost:!1}),T.current=new Set,M([]),()=>{L.current=null,V.dispose()}},[P,r,O]),qe.useEffect(()=>{const V=setInterval(()=>L.current&&x(L.current.snapshot()),200);return()=>clearInterval(V)},[]);const W=L.current;qe.useEffect(()=>{if(!h||t!=="game")return;const V=h.objectives.filter(F=>F.done&&!T.current.has(F.id));if(V.length){for(const F of V)T.current.add(F.id);M(F=>[...F,...V])}},[h,t]),qe.useEffect(()=>{l>0&&(A.current=l)},[l]);const B=t==="game"?y[0]:void 0,Y=v||u||B||t==="menu"?0:l;qe.useEffect(()=>{var V;return(V=L.current)==null?void 0:V.setSpeed(Y)},[Y,r,P]),qe.useEffect(()=>{var V;return(V=L.current)==null?void 0:V.setTool(o)},[o,r,P]),qe.useEffect(()=>{var V;return(V=L.current)==null?void 0:V.setMenu(t==="menu")},[t,r,P]);const H=V=>{i(V),s(F=>F+1),a("select"),c(1),p(!1),d([]),e("game")},J=()=>{p(!1),s(V=>V+1),e("menu")};qe.useEffect(()=>{const V=F=>{if(!(t!=="game"||document.activeElement instanceof HTMLInputElement)){if(B){(F.key==="Escape"||F.key==="Enter"||F.key===" ")&&(F.preventDefault(),M(R=>R.slice(1)));return}if(F.key==="Escape")u?m(!1):o!=="select"?a("select"):p(R=>!R);else if(F.key===" ")F.preventDefault(),c(R=>R===0?A.current:0);else{const R=rh.find(U=>U.key===F.key);R&&a(R.id)}}};return window.addEventListener("keydown",V),()=>window.removeEventListener("keydown",V)},[t,u,o,B]);const ne=(h==null?void 0:h.humans.find(V=>V.id===h.selected))??null,z=h&&t==="game"&&(h.won&&!f.won||h.lost&&!f.lost);return K.jsxs("div",{className:`app tool-${o}`,children:[K.jsx("div",{ref:k,className:"stage"}),t==="menu"&&K.jsx(D3,{seed:n,lang:S,onLang:E,onStart:H,onHelp:()=>m(!0)}),t==="game"&&h&&K.jsxs(K.Fragment,{children:[K.jsx(B3,{snap:h,speed:l,onSpeed:c,onRotate:V=>W==null?void 0:W.rotateCamera(V),onHouseView:V=>W==null?void 0:W.setHouseView(V),onMenu:()=>p(!0),onHelp:()=>m(!0)}),K.jsx(U3,{humans:h.humans,selected:h.selected,onSelect:V=>W==null?void 0:W.select(V)}),K.jsx(N3,{objectives:h.objectives}),ne&&K.jsx(L3,{human:ne,following:h.following,onFollow:V=>W==null?void 0:W.setFollow(V),onClose:()=>W==null?void 0:W.select(null)}),K.jsx(F3,{tool:o,onTool:a}),K.jsx(k3,{toasts:g})]}),v&&t==="game"&&K.jsx(I3,{seed:n,lang:S,onLang:E,onResume:()=>p(!1),onRestart:()=>H(n),onMenu:J,onHelp:()=>m(!0)}),z&&K.jsx(b3,{won:h.won&&!f.won,day:h.day,onContinue:()=>_({won:h.won,lost:h.lost}),onRestart:()=>H(n),onMenu:J}),B&&h&&!z&&K.jsx(A3,{objective:B,done:h.objectives.filter(V=>V.done).length,total:h.objectives.length,onClose:()=>M(V=>V.slice(1))}),u&&K.jsx(C3,{onClose:()=>m(!1)})]})}document.title=Px;document.documentElement.lang=Dx()==="pt"?"pt-BR":"en";O_(document.getElementById("root")).render(K.jsx(qe.StrictMode,{children:K.jsx(G3,{})}));
