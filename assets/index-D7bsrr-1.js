(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=n(r);fetch(r.href,a)}})();var ag={exports:{}},eu={},og={exports:{}},qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var us=Symbol.for("react.element"),u_=Symbol.for("react.portal"),c_=Symbol.for("react.fragment"),d_=Symbol.for("react.strict_mode"),f_=Symbol.for("react.profiler"),h_=Symbol.for("react.provider"),p_=Symbol.for("react.context"),m_=Symbol.for("react.forward_ref"),g_=Symbol.for("react.suspense"),v_=Symbol.for("react.memo"),__=Symbol.for("react.lazy"),Rh=Symbol.iterator;function x_(t){return t===null||typeof t!="object"?null:(t=Rh&&t[Rh]||t["@@iterator"],typeof t=="function"?t:null)}var sg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lg=Object.assign,ug={};function Xa(t,e,n){this.props=t,this.context=e,this.refs=ug,this.updater=n||sg}Xa.prototype.isReactComponent={};Xa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Xa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function cg(){}cg.prototype=Xa.prototype;function ff(t,e,n){this.props=t,this.context=e,this.refs=ug,this.updater=n||sg}var hf=ff.prototype=new cg;hf.constructor=ff;lg(hf,Xa.prototype);hf.isPureReactComponent=!0;var Ph=Array.isArray,dg=Object.prototype.hasOwnProperty,pf={current:null},fg={key:!0,ref:!0,__self:!0,__source:!0};function hg(t,e,n){var i,r={},a=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(a=""+e.key),e)dg.call(e,i)&&!fg.hasOwnProperty(i)&&(r[i]=e[i]);var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){for(var l=Array(s),u=0;u<s;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in s=t.defaultProps,s)r[i]===void 0&&(r[i]=s[i]);return{$$typeof:us,type:t,key:a,ref:o,props:r,_owner:pf.current}}function y_(t,e){return{$$typeof:us,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function mf(t){return typeof t=="object"&&t!==null&&t.$$typeof===us}function S_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Lh=/\/+/g;function Eu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?S_(""+t.key):e.toString(36)}function ol(t,e,n,i,r){var a=typeof t;(a==="undefined"||a==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(a){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case us:case u_:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Eu(o,0):i,Ph(r)?(n="",t!=null&&(n=t.replace(Lh,"$&/")+"/"),ol(r,e,n,"",function(u){return u})):r!=null&&(mf(r)&&(r=y_(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Lh,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Ph(t))for(var s=0;s<t.length;s++){a=t[s];var l=i+Eu(a,s);o+=ol(a,e,n,l,r)}else if(l=x_(t),typeof l=="function")for(t=l.call(t),s=0;!(a=t.next()).done;)a=a.value,l=i+Eu(a,s++),o+=ol(a,e,n,l,r);else if(a==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ys(t,e,n){if(t==null)return t;var i=[],r=0;return ol(t,i,"","",function(a){return e.call(n,a,r++)}),i}function M_(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Qt={current:null},sl={transition:null},E_={ReactCurrentDispatcher:Qt,ReactCurrentBatchConfig:sl,ReactCurrentOwner:pf};function pg(){throw Error("act(...) is not supported in production builds of React.")}qe.Children={map:ys,forEach:function(t,e,n){ys(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ys(t,function(){e++}),e},toArray:function(t){return ys(t,function(e){return e})||[]},only:function(t){if(!mf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};qe.Component=Xa;qe.Fragment=c_;qe.Profiler=f_;qe.PureComponent=ff;qe.StrictMode=d_;qe.Suspense=g_;qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=E_;qe.act=pg;qe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=lg({},t.props),r=t.key,a=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(a=e.ref,o=pf.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var s=t.type.defaultProps;for(l in e)dg.call(e,l)&&!fg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&s!==void 0?s[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){s=Array(l);for(var u=0;u<l;u++)s[u]=arguments[u+2];i.children=s}return{$$typeof:us,type:t.type,key:r,ref:a,props:i,_owner:o}};qe.createContext=function(t){return t={$$typeof:p_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:h_,_context:t},t.Consumer=t};qe.createElement=hg;qe.createFactory=function(t){var e=hg.bind(null,t);return e.type=t,e};qe.createRef=function(){return{current:null}};qe.forwardRef=function(t){return{$$typeof:m_,render:t}};qe.isValidElement=mf;qe.lazy=function(t){return{$$typeof:__,_payload:{_status:-1,_result:t},_init:M_}};qe.memo=function(t,e){return{$$typeof:v_,type:t,compare:e===void 0?null:e}};qe.startTransition=function(t){var e=sl.transition;sl.transition={};try{t()}finally{sl.transition=e}};qe.unstable_act=pg;qe.useCallback=function(t,e){return Qt.current.useCallback(t,e)};qe.useContext=function(t){return Qt.current.useContext(t)};qe.useDebugValue=function(){};qe.useDeferredValue=function(t){return Qt.current.useDeferredValue(t)};qe.useEffect=function(t,e){return Qt.current.useEffect(t,e)};qe.useId=function(){return Qt.current.useId()};qe.useImperativeHandle=function(t,e,n){return Qt.current.useImperativeHandle(t,e,n)};qe.useInsertionEffect=function(t,e){return Qt.current.useInsertionEffect(t,e)};qe.useLayoutEffect=function(t,e){return Qt.current.useLayoutEffect(t,e)};qe.useMemo=function(t,e){return Qt.current.useMemo(t,e)};qe.useReducer=function(t,e,n){return Qt.current.useReducer(t,e,n)};qe.useRef=function(t){return Qt.current.useRef(t)};qe.useState=function(t){return Qt.current.useState(t)};qe.useSyncExternalStore=function(t,e,n){return Qt.current.useSyncExternalStore(t,e,n)};qe.useTransition=function(){return Qt.current.useTransition()};qe.version="18.3.1";og.exports=qe;var de=og.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T_=de,w_=Symbol.for("react.element"),A_=Symbol.for("react.fragment"),C_=Object.prototype.hasOwnProperty,b_=T_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,R_={key:!0,ref:!0,__self:!0,__source:!0};function mg(t,e,n){var i,r={},a=null,o=null;n!==void 0&&(a=""+n),e.key!==void 0&&(a=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)C_.call(e,i)&&!R_.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:w_,type:t,key:a,ref:o,props:r,_owner:b_.current}}eu.Fragment=A_;eu.jsx=mg;eu.jsxs=mg;ag.exports=eu;var D=ag.exports,gg={exports:{}},yn={},vg={exports:{}},_g={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(A,z){var W=A.length;A.push(z);e:for(;0<W;){var ee=W-1>>>1,te=A[ee];if(0<r(te,z))A[ee]=z,A[W]=te,W=ee;else break e}}function n(A){return A.length===0?null:A[0]}function i(A){if(A.length===0)return null;var z=A[0],W=A.pop();if(W!==z){A[0]=W;e:for(var ee=0,te=A.length,me=te>>>1;ee<me;){var j=2*(ee+1)-1,ie=A[j],oe=j+1,re=A[oe];if(0>r(ie,W))oe<te&&0>r(re,ie)?(A[ee]=re,A[oe]=W,ee=oe):(A[ee]=ie,A[j]=W,ee=j);else if(oe<te&&0>r(re,W))A[ee]=re,A[oe]=W,ee=oe;else break e}}return z}function r(A,z){var W=A.sortIndex-z.sortIndex;return W!==0?W:A.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;t.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();t.unstable_now=function(){return o.now()-s}}var l=[],u=[],d=1,f=null,h=3,p=!1,v=!1,x=!1,m=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(A){for(var z=n(u);z!==null;){if(z.callback===null)i(u);else if(z.startTime<=A)i(u),z.sortIndex=z.expirationTime,e(l,z);else break;z=n(u)}}function y(A){if(x=!1,_(A),!v)if(n(l)!==null)v=!0,I(L);else{var z=n(u);z!==null&&G(y,z.startTime-A)}}function L(A,z){v=!1,x&&(x=!1,c(R),R=-1),p=!0;var W=h;try{for(_(z),f=n(l);f!==null&&(!(f.expirationTime>z)||A&&!P());){var ee=f.callback;if(typeof ee=="function"){f.callback=null,h=f.priorityLevel;var te=ee(f.expirationTime<=z);z=t.unstable_now(),typeof te=="function"?f.callback=te:f===n(l)&&i(l),_(z)}else i(l);f=n(l)}if(f!==null)var me=!0;else{var j=n(u);j!==null&&G(y,j.startTime-z),me=!1}return me}finally{f=null,h=W,p=!1}}var b=!1,w=null,R=-1,T=5,S=-1;function P(){return!(t.unstable_now()-S<T)}function Y(){if(w!==null){var A=t.unstable_now();S=A;var z=!0;try{z=w(!0,A)}finally{z?O():(b=!1,w=null)}}else b=!1}var O;if(typeof g=="function")O=function(){g(Y)};else if(typeof MessageChannel<"u"){var Q=new MessageChannel,U=Q.port2;Q.port1.onmessage=Y,O=function(){U.postMessage(null)}}else O=function(){m(Y,0)};function I(A){w=A,b||(b=!0,O())}function G(A,z){R=m(function(){A(t.unstable_now())},z)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(A){A.callback=null},t.unstable_continueExecution=function(){v||p||(v=!0,I(L))},t.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<A?Math.floor(1e3/A):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(A){switch(h){case 1:case 2:case 3:var z=3;break;default:z=h}var W=h;h=z;try{return A()}finally{h=W}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(A,z){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var W=h;h=A;try{return z()}finally{h=W}},t.unstable_scheduleCallback=function(A,z,W){var ee=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?ee+W:ee):W=ee,A){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=W+te,A={id:d++,callback:z,priorityLevel:A,startTime:W,expirationTime:te,sortIndex:-1},W>ee?(A.sortIndex=W,e(u,A),n(l)===null&&A===n(u)&&(x?(c(R),R=-1):x=!0,G(y,W-ee))):(A.sortIndex=te,e(l,A),v||p||(v=!0,I(L))),A},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(A){var z=h;return function(){var W=h;h=z;try{return A.apply(this,arguments)}finally{h=W}}}})(_g);vg.exports=_g;var P_=vg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var L_=de,xn=P_;function le(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var xg=new Set,Go={};function Hr(t,e){Ia(t,e),Ia(t+"Capture",e)}function Ia(t,e){for(Go[t]=e,t=0;t<e.length;t++)xg.add(e[t])}var yi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cc=Object.prototype.hasOwnProperty,D_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Dh={},Nh={};function N_(t){return Cc.call(Nh,t)?!0:Cc.call(Dh,t)?!1:D_.test(t)?Nh[t]=!0:(Dh[t]=!0,!1)}function I_(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function U_(t,e,n,i){if(e===null||typeof e>"u"||I_(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Zt(t,e,n,i,r,a,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=a,this.removeEmptyString=o}var Ft={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Ft[t]=new Zt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Ft[e]=new Zt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Ft[t]=new Zt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Ft[t]=new Zt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Ft[t]=new Zt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Ft[t]=new Zt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Ft[t]=new Zt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Ft[t]=new Zt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Ft[t]=new Zt(t,5,!1,t.toLowerCase(),null,!1,!1)});var gf=/[\-:]([a-z])/g;function vf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(gf,vf);Ft[e]=new Zt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(gf,vf);Ft[e]=new Zt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(gf,vf);Ft[e]=new Zt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Ft[t]=new Zt(t,1,!1,t.toLowerCase(),null,!1,!1)});Ft.xlinkHref=new Zt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Ft[t]=new Zt(t,1,!1,t.toLowerCase(),null,!0,!0)});function _f(t,e,n,i){var r=Ft.hasOwnProperty(e)?Ft[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(U_(e,n,r,i)&&(n=null),i||r===null?N_(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Ai=L_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ss=Symbol.for("react.element"),da=Symbol.for("react.portal"),fa=Symbol.for("react.fragment"),xf=Symbol.for("react.strict_mode"),bc=Symbol.for("react.profiler"),yg=Symbol.for("react.provider"),Sg=Symbol.for("react.context"),yf=Symbol.for("react.forward_ref"),Rc=Symbol.for("react.suspense"),Pc=Symbol.for("react.suspense_list"),Sf=Symbol.for("react.memo"),Oi=Symbol.for("react.lazy"),Mg=Symbol.for("react.offscreen"),Ih=Symbol.iterator;function io(t){return t===null||typeof t!="object"?null:(t=Ih&&t[Ih]||t["@@iterator"],typeof t=="function"?t:null)}var _t=Object.assign,Tu;function So(t){if(Tu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Tu=e&&e[1]||""}return`
`+Tu+t}var wu=!1;function Au(t,e){if(!t||wu)return"";wu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),a=i.stack.split(`
`),o=r.length-1,s=a.length-1;1<=o&&0<=s&&r[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(r[o]!==a[s]){if(o!==1||s!==1)do if(o--,s--,0>s||r[o]!==a[s]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=s);break}}}finally{wu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?So(t):""}function F_(t){switch(t.tag){case 5:return So(t.type);case 16:return So("Lazy");case 13:return So("Suspense");case 19:return So("SuspenseList");case 0:case 2:case 15:return t=Au(t.type,!1),t;case 11:return t=Au(t.type.render,!1),t;case 1:return t=Au(t.type,!0),t;default:return""}}function Lc(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case fa:return"Fragment";case da:return"Portal";case bc:return"Profiler";case xf:return"StrictMode";case Rc:return"Suspense";case Pc:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Sg:return(t.displayName||"Context")+".Consumer";case yg:return(t._context.displayName||"Context")+".Provider";case yf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Sf:return e=t.displayName||null,e!==null?e:Lc(t.type)||"Memo";case Oi:e=t._payload,t=t._init;try{return Lc(t(e))}catch{}}return null}function O_(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Lc(e);case 8:return e===xf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ir(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Eg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function z_(t){var e=Eg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,a=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,a.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ms(t){t._valueTracker||(t._valueTracker=z_(t))}function Tg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Eg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Al(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Dc(t,e){var n=e.checked;return _t({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Uh(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=ir(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function wg(t,e){e=e.checked,e!=null&&_f(t,"checked",e,!1)}function Nc(t,e){wg(t,e);var n=ir(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Ic(t,e.type,n):e.hasOwnProperty("defaultValue")&&Ic(t,e.type,ir(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Fh(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Ic(t,e,n){(e!=="number"||Al(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Mo=Array.isArray;function Ta(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+ir(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Uc(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(le(91));return _t({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Oh(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(le(92));if(Mo(n)){if(1<n.length)throw Error(le(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:ir(n)}}function Ag(t,e){var n=ir(e.value),i=ir(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function zh(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Cg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Fc(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Cg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Es,bg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Es=Es||document.createElement("div"),Es.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Es.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Wo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var bo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},k_=["Webkit","ms","Moz","O"];Object.keys(bo).forEach(function(t){k_.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),bo[e]=bo[t]})});function Rg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||bo.hasOwnProperty(t)&&bo[t]?(""+e).trim():e+"px"}function Pg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Rg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var B_=_t({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Oc(t,e){if(e){if(B_[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(le(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(le(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(le(61))}if(e.style!=null&&typeof e.style!="object")throw Error(le(62))}}function zc(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kc=null;function Mf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Bc=null,wa=null,Aa=null;function kh(t){if(t=fs(t)){if(typeof Bc!="function")throw Error(le(280));var e=t.stateNode;e&&(e=au(e),Bc(t.stateNode,t.type,e))}}function Lg(t){wa?Aa?Aa.push(t):Aa=[t]:wa=t}function Dg(){if(wa){var t=wa,e=Aa;if(Aa=wa=null,kh(t),e)for(t=0;t<e.length;t++)kh(e[t])}}function Ng(t,e){return t(e)}function Ig(){}var Cu=!1;function Ug(t,e,n){if(Cu)return t(e,n);Cu=!0;try{return Ng(t,e,n)}finally{Cu=!1,(wa!==null||Aa!==null)&&(Ig(),Dg())}}function jo(t,e){var n=t.stateNode;if(n===null)return null;var i=au(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(le(231,e,typeof n));return n}var Vc=!1;if(yi)try{var ro={};Object.defineProperty(ro,"passive",{get:function(){Vc=!0}}),window.addEventListener("test",ro,ro),window.removeEventListener("test",ro,ro)}catch{Vc=!1}function V_(t,e,n,i,r,a,o,s,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(d){this.onError(d)}}var Ro=!1,Cl=null,bl=!1,Hc=null,H_={onError:function(t){Ro=!0,Cl=t}};function G_(t,e,n,i,r,a,o,s,l){Ro=!1,Cl=null,V_.apply(H_,arguments)}function W_(t,e,n,i,r,a,o,s,l){if(G_.apply(this,arguments),Ro){if(Ro){var u=Cl;Ro=!1,Cl=null}else throw Error(le(198));bl||(bl=!0,Hc=u)}}function Gr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Fg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Bh(t){if(Gr(t)!==t)throw Error(le(188))}function j_(t){var e=t.alternate;if(!e){if(e=Gr(t),e===null)throw Error(le(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var a=r.alternate;if(a===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===a.child){for(a=r.child;a;){if(a===n)return Bh(r),t;if(a===i)return Bh(r),e;a=a.sibling}throw Error(le(188))}if(n.return!==i.return)n=r,i=a;else{for(var o=!1,s=r.child;s;){if(s===n){o=!0,n=r,i=a;break}if(s===i){o=!0,i=r,n=a;break}s=s.sibling}if(!o){for(s=a.child;s;){if(s===n){o=!0,n=a,i=r;break}if(s===i){o=!0,i=a,n=r;break}s=s.sibling}if(!o)throw Error(le(189))}}if(n.alternate!==i)throw Error(le(190))}if(n.tag!==3)throw Error(le(188));return n.stateNode.current===n?t:e}function Og(t){return t=j_(t),t!==null?zg(t):null}function zg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=zg(t);if(e!==null)return e;t=t.sibling}return null}var kg=xn.unstable_scheduleCallback,Vh=xn.unstable_cancelCallback,q_=xn.unstable_shouldYield,X_=xn.unstable_requestPaint,Mt=xn.unstable_now,Y_=xn.unstable_getCurrentPriorityLevel,Ef=xn.unstable_ImmediatePriority,Bg=xn.unstable_UserBlockingPriority,Rl=xn.unstable_NormalPriority,$_=xn.unstable_LowPriority,Vg=xn.unstable_IdlePriority,tu=null,ei=null;function K_(t){if(ei&&typeof ei.onCommitFiberRoot=="function")try{ei.onCommitFiberRoot(tu,t,void 0,(t.current.flags&128)===128)}catch{}}var Gn=Math.clz32?Math.clz32:J_,Q_=Math.log,Z_=Math.LN2;function J_(t){return t>>>=0,t===0?32:31-(Q_(t)/Z_|0)|0}var Ts=64,ws=4194304;function Eo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Pl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,a=t.pingedLanes,o=n&268435455;if(o!==0){var s=o&~r;s!==0?i=Eo(s):(a&=o,a!==0&&(i=Eo(a)))}else o=n&~r,o!==0?i=Eo(o):a!==0&&(i=Eo(a));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,a=e&-e,r>=a||r===16&&(a&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Gn(e),r=1<<n,i|=t[n],e&=~r;return i}function ex(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tx(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,a=t.pendingLanes;0<a;){var o=31-Gn(a),s=1<<o,l=r[o];l===-1?(!(s&n)||s&i)&&(r[o]=ex(s,e)):l<=e&&(t.expiredLanes|=s),a&=~s}}function Gc(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Hg(){var t=Ts;return Ts<<=1,!(Ts&4194240)&&(Ts=64),t}function bu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function cs(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Gn(e),t[e]=n}function nx(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Gn(n),a=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~a}}function Tf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Gn(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var it=0;function Gg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Wg,wf,jg,qg,Xg,Wc=!1,As=[],ji=null,qi=null,Xi=null,qo=new Map,Xo=new Map,ki=[],ix="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Hh(t,e){switch(t){case"focusin":case"focusout":ji=null;break;case"dragenter":case"dragleave":qi=null;break;case"mouseover":case"mouseout":Xi=null;break;case"pointerover":case"pointerout":qo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xo.delete(e.pointerId)}}function ao(t,e,n,i,r,a){return t===null||t.nativeEvent!==a?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[r]},e!==null&&(e=fs(e),e!==null&&wf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function rx(t,e,n,i,r){switch(e){case"focusin":return ji=ao(ji,t,e,n,i,r),!0;case"dragenter":return qi=ao(qi,t,e,n,i,r),!0;case"mouseover":return Xi=ao(Xi,t,e,n,i,r),!0;case"pointerover":var a=r.pointerId;return qo.set(a,ao(qo.get(a)||null,t,e,n,i,r)),!0;case"gotpointercapture":return a=r.pointerId,Xo.set(a,ao(Xo.get(a)||null,t,e,n,i,r)),!0}return!1}function Yg(t){var e=Cr(t.target);if(e!==null){var n=Gr(e);if(n!==null){if(e=n.tag,e===13){if(e=Fg(n),e!==null){t.blockedOn=e,Xg(t.priority,function(){jg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ll(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=jc(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);kc=i,n.target.dispatchEvent(i),kc=null}else return e=fs(n),e!==null&&wf(e),t.blockedOn=n,!1;e.shift()}return!0}function Gh(t,e,n){ll(t)&&n.delete(e)}function ax(){Wc=!1,ji!==null&&ll(ji)&&(ji=null),qi!==null&&ll(qi)&&(qi=null),Xi!==null&&ll(Xi)&&(Xi=null),qo.forEach(Gh),Xo.forEach(Gh)}function oo(t,e){t.blockedOn===e&&(t.blockedOn=null,Wc||(Wc=!0,xn.unstable_scheduleCallback(xn.unstable_NormalPriority,ax)))}function Yo(t){function e(r){return oo(r,t)}if(0<As.length){oo(As[0],t);for(var n=1;n<As.length;n++){var i=As[n];i.blockedOn===t&&(i.blockedOn=null)}}for(ji!==null&&oo(ji,t),qi!==null&&oo(qi,t),Xi!==null&&oo(Xi,t),qo.forEach(e),Xo.forEach(e),n=0;n<ki.length;n++)i=ki[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<ki.length&&(n=ki[0],n.blockedOn===null);)Yg(n),n.blockedOn===null&&ki.shift()}var Ca=Ai.ReactCurrentBatchConfig,Ll=!0;function ox(t,e,n,i){var r=it,a=Ca.transition;Ca.transition=null;try{it=1,Af(t,e,n,i)}finally{it=r,Ca.transition=a}}function sx(t,e,n,i){var r=it,a=Ca.transition;Ca.transition=null;try{it=4,Af(t,e,n,i)}finally{it=r,Ca.transition=a}}function Af(t,e,n,i){if(Ll){var r=jc(t,e,n,i);if(r===null)zu(t,e,i,Dl,n),Hh(t,i);else if(rx(r,t,e,n,i))i.stopPropagation();else if(Hh(t,i),e&4&&-1<ix.indexOf(t)){for(;r!==null;){var a=fs(r);if(a!==null&&Wg(a),a=jc(t,e,n,i),a===null&&zu(t,e,i,Dl,n),a===r)break;r=a}r!==null&&i.stopPropagation()}else zu(t,e,i,null,n)}}var Dl=null;function jc(t,e,n,i){if(Dl=null,t=Mf(i),t=Cr(t),t!==null)if(e=Gr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Fg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Dl=t,null}function $g(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Y_()){case Ef:return 1;case Bg:return 4;case Rl:case $_:return 16;case Vg:return 536870912;default:return 16}default:return 16}}var Hi=null,Cf=null,ul=null;function Kg(){if(ul)return ul;var t,e=Cf,n=e.length,i,r="value"in Hi?Hi.value:Hi.textContent,a=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[a-i];i++);return ul=r.slice(t,1<i?1-i:void 0)}function cl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Cs(){return!0}function Wh(){return!1}function Sn(t){function e(n,i,r,a,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=a,this.target=o,this.currentTarget=null;for(var s in t)t.hasOwnProperty(s)&&(n=t[s],this[s]=n?n(a):a[s]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Cs:Wh,this.isPropagationStopped=Wh,this}return _t(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Cs)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Cs)},persist:function(){},isPersistent:Cs}),e}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bf=Sn(Ya),ds=_t({},Ya,{view:0,detail:0}),lx=Sn(ds),Ru,Pu,so,nu=_t({},ds,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Rf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==so&&(so&&t.type==="mousemove"?(Ru=t.screenX-so.screenX,Pu=t.screenY-so.screenY):Pu=Ru=0,so=t),Ru)},movementY:function(t){return"movementY"in t?t.movementY:Pu}}),jh=Sn(nu),ux=_t({},nu,{dataTransfer:0}),cx=Sn(ux),dx=_t({},ds,{relatedTarget:0}),Lu=Sn(dx),fx=_t({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),hx=Sn(fx),px=_t({},Ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),mx=Sn(px),gx=_t({},Ya,{data:0}),qh=Sn(gx),vx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_x={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=xx[t])?!!e[t]:!1}function Rf(){return yx}var Sx=_t({},ds,{key:function(t){if(t.key){var e=vx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=cl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?_x[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Rf,charCode:function(t){return t.type==="keypress"?cl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?cl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Mx=Sn(Sx),Ex=_t({},nu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xh=Sn(Ex),Tx=_t({},ds,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Rf}),wx=Sn(Tx),Ax=_t({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cx=Sn(Ax),bx=_t({},nu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Rx=Sn(bx),Px=[9,13,27,32],Pf=yi&&"CompositionEvent"in window,Po=null;yi&&"documentMode"in document&&(Po=document.documentMode);var Lx=yi&&"TextEvent"in window&&!Po,Qg=yi&&(!Pf||Po&&8<Po&&11>=Po),Yh=" ",$h=!1;function Zg(t,e){switch(t){case"keyup":return Px.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ha=!1;function Dx(t,e){switch(t){case"compositionend":return Jg(e);case"keypress":return e.which!==32?null:($h=!0,Yh);case"textInput":return t=e.data,t===Yh&&$h?null:t;default:return null}}function Nx(t,e){if(ha)return t==="compositionend"||!Pf&&Zg(t,e)?(t=Kg(),ul=Cf=Hi=null,ha=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Qg&&e.locale!=="ko"?null:e.data;default:return null}}var Ix={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Kh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Ix[t.type]:e==="textarea"}function ev(t,e,n,i){Lg(i),e=Nl(e,"onChange"),0<e.length&&(n=new bf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Lo=null,$o=null;function Ux(t){dv(t,0)}function iu(t){var e=ga(t);if(Tg(e))return t}function Fx(t,e){if(t==="change")return e}var tv=!1;if(yi){var Du;if(yi){var Nu="oninput"in document;if(!Nu){var Qh=document.createElement("div");Qh.setAttribute("oninput","return;"),Nu=typeof Qh.oninput=="function"}Du=Nu}else Du=!1;tv=Du&&(!document.documentMode||9<document.documentMode)}function Zh(){Lo&&(Lo.detachEvent("onpropertychange",nv),$o=Lo=null)}function nv(t){if(t.propertyName==="value"&&iu($o)){var e=[];ev(e,$o,t,Mf(t)),Ug(Ux,e)}}function Ox(t,e,n){t==="focusin"?(Zh(),Lo=e,$o=n,Lo.attachEvent("onpropertychange",nv)):t==="focusout"&&Zh()}function zx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return iu($o)}function kx(t,e){if(t==="click")return iu(e)}function Bx(t,e){if(t==="input"||t==="change")return iu(e)}function Vx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var qn=typeof Object.is=="function"?Object.is:Vx;function Ko(t,e){if(qn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Cc.call(e,r)||!qn(t[r],e[r]))return!1}return!0}function Jh(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ep(t,e){var n=Jh(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Jh(n)}}function iv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?iv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function rv(){for(var t=window,e=Al();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Al(t.document)}return e}function Lf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Hx(t){var e=rv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&iv(n.ownerDocument.documentElement,n)){if(i!==null&&Lf(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,a=Math.min(i.start,r);i=i.end===void 0?a:Math.min(i.end,r),!t.extend&&a>i&&(r=i,i=a,a=r),r=ep(n,a);var o=ep(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),a>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Gx=yi&&"documentMode"in document&&11>=document.documentMode,pa=null,qc=null,Do=null,Xc=!1;function tp(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Xc||pa==null||pa!==Al(i)||(i=pa,"selectionStart"in i&&Lf(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Do&&Ko(Do,i)||(Do=i,i=Nl(qc,"onSelect"),0<i.length&&(e=new bf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=pa)))}function bs(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ma={animationend:bs("Animation","AnimationEnd"),animationiteration:bs("Animation","AnimationIteration"),animationstart:bs("Animation","AnimationStart"),transitionend:bs("Transition","TransitionEnd")},Iu={},av={};yi&&(av=document.createElement("div").style,"AnimationEvent"in window||(delete ma.animationend.animation,delete ma.animationiteration.animation,delete ma.animationstart.animation),"TransitionEvent"in window||delete ma.transitionend.transition);function ru(t){if(Iu[t])return Iu[t];if(!ma[t])return t;var e=ma[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in av)return Iu[t]=e[n];return t}var ov=ru("animationend"),sv=ru("animationiteration"),lv=ru("animationstart"),uv=ru("transitionend"),cv=new Map,np="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function sr(t,e){cv.set(t,e),Hr(e,[t])}for(var Uu=0;Uu<np.length;Uu++){var Fu=np[Uu],Wx=Fu.toLowerCase(),jx=Fu[0].toUpperCase()+Fu.slice(1);sr(Wx,"on"+jx)}sr(ov,"onAnimationEnd");sr(sv,"onAnimationIteration");sr(lv,"onAnimationStart");sr("dblclick","onDoubleClick");sr("focusin","onFocus");sr("focusout","onBlur");sr(uv,"onTransitionEnd");Ia("onMouseEnter",["mouseout","mouseover"]);Ia("onMouseLeave",["mouseout","mouseover"]);Ia("onPointerEnter",["pointerout","pointerover"]);Ia("onPointerLeave",["pointerout","pointerover"]);Hr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Hr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Hr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Hr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Hr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Hr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var To="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qx=new Set("cancel close invalid load scroll toggle".split(" ").concat(To));function ip(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,W_(i,e,void 0,t),t.currentTarget=null}function dv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var a=void 0;if(e)for(var o=i.length-1;0<=o;o--){var s=i[o],l=s.instance,u=s.currentTarget;if(s=s.listener,l!==a&&r.isPropagationStopped())break e;ip(r,s,u),a=l}else for(o=0;o<i.length;o++){if(s=i[o],l=s.instance,u=s.currentTarget,s=s.listener,l!==a&&r.isPropagationStopped())break e;ip(r,s,u),a=l}}}if(bl)throw t=Hc,bl=!1,Hc=null,t}function ft(t,e){var n=e[Zc];n===void 0&&(n=e[Zc]=new Set);var i=t+"__bubble";n.has(i)||(fv(e,t,2,!1),n.add(i))}function Ou(t,e,n){var i=0;e&&(i|=4),fv(n,t,i,e)}var Rs="_reactListening"+Math.random().toString(36).slice(2);function Qo(t){if(!t[Rs]){t[Rs]=!0,xg.forEach(function(n){n!=="selectionchange"&&(qx.has(n)||Ou(n,!1,t),Ou(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Rs]||(e[Rs]=!0,Ou("selectionchange",!1,e))}}function fv(t,e,n,i){switch($g(e)){case 1:var r=ox;break;case 4:r=sx;break;default:r=Af}n=r.bind(null,e,n,t),r=void 0,!Vc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function zu(t,e,n,i,r){var a=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var s=i.stateNode.containerInfo;if(s===r||s.nodeType===8&&s.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;s!==null;){if(o=Cr(s),o===null)return;if(l=o.tag,l===5||l===6){i=a=o;continue e}s=s.parentNode}}i=i.return}Ug(function(){var u=a,d=Mf(n),f=[];e:{var h=cv.get(t);if(h!==void 0){var p=bf,v=t;switch(t){case"keypress":if(cl(n)===0)break e;case"keydown":case"keyup":p=Mx;break;case"focusin":v="focus",p=Lu;break;case"focusout":v="blur",p=Lu;break;case"beforeblur":case"afterblur":p=Lu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=jh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=cx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=wx;break;case ov:case sv:case lv:p=hx;break;case uv:p=Cx;break;case"scroll":p=lx;break;case"wheel":p=Rx;break;case"copy":case"cut":case"paste":p=mx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Xh}var x=(e&4)!==0,m=!x&&t==="scroll",c=x?h!==null?h+"Capture":null:h;x=[];for(var g=u,_;g!==null;){_=g;var y=_.stateNode;if(_.tag===5&&y!==null&&(_=y,c!==null&&(y=jo(g,c),y!=null&&x.push(Zo(g,y,_)))),m)break;g=g.return}0<x.length&&(h=new p(h,v,null,n,d),f.push({event:h,listeners:x}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",h&&n!==kc&&(v=n.relatedTarget||n.fromElement)&&(Cr(v)||v[Si]))break e;if((p||h)&&(h=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,p?(v=n.relatedTarget||n.toElement,p=u,v=v?Cr(v):null,v!==null&&(m=Gr(v),v!==m||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=u),p!==v)){if(x=jh,y="onMouseLeave",c="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(x=Xh,y="onPointerLeave",c="onPointerEnter",g="pointer"),m=p==null?h:ga(p),_=v==null?h:ga(v),h=new x(y,g+"leave",p,n,d),h.target=m,h.relatedTarget=_,y=null,Cr(d)===u&&(x=new x(c,g+"enter",v,n,d),x.target=_,x.relatedTarget=m,y=x),m=y,p&&v)t:{for(x=p,c=v,g=0,_=x;_;_=Yr(_))g++;for(_=0,y=c;y;y=Yr(y))_++;for(;0<g-_;)x=Yr(x),g--;for(;0<_-g;)c=Yr(c),_--;for(;g--;){if(x===c||c!==null&&x===c.alternate)break t;x=Yr(x),c=Yr(c)}x=null}else x=null;p!==null&&rp(f,h,p,x,!1),v!==null&&m!==null&&rp(f,m,v,x,!0)}}e:{if(h=u?ga(u):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var L=Fx;else if(Kh(h))if(tv)L=Bx;else{L=zx;var b=Ox}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(L=kx);if(L&&(L=L(t,u))){ev(f,L,n,d);break e}b&&b(t,h,u),t==="focusout"&&(b=h._wrapperState)&&b.controlled&&h.type==="number"&&Ic(h,"number",h.value)}switch(b=u?ga(u):window,t){case"focusin":(Kh(b)||b.contentEditable==="true")&&(pa=b,qc=u,Do=null);break;case"focusout":Do=qc=pa=null;break;case"mousedown":Xc=!0;break;case"contextmenu":case"mouseup":case"dragend":Xc=!1,tp(f,n,d);break;case"selectionchange":if(Gx)break;case"keydown":case"keyup":tp(f,n,d)}var w;if(Pf)e:{switch(t){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else ha?Zg(t,n)&&(R="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(Qg&&n.locale!=="ko"&&(ha||R!=="onCompositionStart"?R==="onCompositionEnd"&&ha&&(w=Kg()):(Hi=d,Cf="value"in Hi?Hi.value:Hi.textContent,ha=!0)),b=Nl(u,R),0<b.length&&(R=new qh(R,t,null,n,d),f.push({event:R,listeners:b}),w?R.data=w:(w=Jg(n),w!==null&&(R.data=w)))),(w=Lx?Dx(t,n):Nx(t,n))&&(u=Nl(u,"onBeforeInput"),0<u.length&&(d=new qh("onBeforeInput","beforeinput",null,n,d),f.push({event:d,listeners:u}),d.data=w))}dv(f,e)})}function Zo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Nl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,a=r.stateNode;r.tag===5&&a!==null&&(r=a,a=jo(t,n),a!=null&&i.unshift(Zo(t,a,r)),a=jo(t,e),a!=null&&i.push(Zo(t,a,r))),t=t.return}return i}function Yr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function rp(t,e,n,i,r){for(var a=e._reactName,o=[];n!==null&&n!==i;){var s=n,l=s.alternate,u=s.stateNode;if(l!==null&&l===i)break;s.tag===5&&u!==null&&(s=u,r?(l=jo(n,a),l!=null&&o.unshift(Zo(n,l,s))):r||(l=jo(n,a),l!=null&&o.push(Zo(n,l,s)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var Xx=/\r\n?/g,Yx=/\u0000|\uFFFD/g;function ap(t){return(typeof t=="string"?t:""+t).replace(Xx,`
`).replace(Yx,"")}function Ps(t,e,n){if(e=ap(e),ap(t)!==e&&n)throw Error(le(425))}function Il(){}var Yc=null,$c=null;function Kc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Qc=typeof setTimeout=="function"?setTimeout:void 0,$x=typeof clearTimeout=="function"?clearTimeout:void 0,op=typeof Promise=="function"?Promise:void 0,Kx=typeof queueMicrotask=="function"?queueMicrotask:typeof op<"u"?function(t){return op.resolve(null).then(t).catch(Qx)}:Qc;function Qx(t){setTimeout(function(){throw t})}function ku(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Yo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Yo(e)}function Yi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function sp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var $a=Math.random().toString(36).slice(2),Qn="__reactFiber$"+$a,Jo="__reactProps$"+$a,Si="__reactContainer$"+$a,Zc="__reactEvents$"+$a,Zx="__reactListeners$"+$a,Jx="__reactHandles$"+$a;function Cr(t){var e=t[Qn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Si]||n[Qn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=sp(t);t!==null;){if(n=t[Qn])return n;t=sp(t)}return e}t=n,n=t.parentNode}return null}function fs(t){return t=t[Qn]||t[Si],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ga(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(le(33))}function au(t){return t[Jo]||null}var Jc=[],va=-1;function lr(t){return{current:t}}function ht(t){0>va||(t.current=Jc[va],Jc[va]=null,va--)}function ut(t,e){va++,Jc[va]=t.current,t.current=e}var rr={},Gt=lr(rr),on=lr(!1),Ur=rr;function Ua(t,e){var n=t.type.contextTypes;if(!n)return rr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},a;for(a in n)r[a]=e[a];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function sn(t){return t=t.childContextTypes,t!=null}function Ul(){ht(on),ht(Gt)}function lp(t,e,n){if(Gt.current!==rr)throw Error(le(168));ut(Gt,e),ut(on,n)}function hv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(le(108,O_(t)||"Unknown",r));return _t({},n,i)}function Fl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||rr,Ur=Gt.current,ut(Gt,t),ut(on,on.current),!0}function up(t,e,n){var i=t.stateNode;if(!i)throw Error(le(169));n?(t=hv(t,e,Ur),i.__reactInternalMemoizedMergedChildContext=t,ht(on),ht(Gt),ut(Gt,t)):ht(on),ut(on,n)}var fi=null,ou=!1,Bu=!1;function pv(t){fi===null?fi=[t]:fi.push(t)}function ey(t){ou=!0,pv(t)}function ur(){if(!Bu&&fi!==null){Bu=!0;var t=0,e=it;try{var n=fi;for(it=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}fi=null,ou=!1}catch(r){throw fi!==null&&(fi=fi.slice(t+1)),kg(Ef,ur),r}finally{it=e,Bu=!1}}return null}var _a=[],xa=0,Ol=null,zl=0,wn=[],An=0,Fr=null,pi=1,mi="";function Sr(t,e){_a[xa++]=zl,_a[xa++]=Ol,Ol=t,zl=e}function mv(t,e,n){wn[An++]=pi,wn[An++]=mi,wn[An++]=Fr,Fr=t;var i=pi;t=mi;var r=32-Gn(i)-1;i&=~(1<<r),n+=1;var a=32-Gn(e)+r;if(30<a){var o=r-r%5;a=(i&(1<<o)-1).toString(32),i>>=o,r-=o,pi=1<<32-Gn(e)+r|n<<r|i,mi=a+t}else pi=1<<a|n<<r|i,mi=t}function Df(t){t.return!==null&&(Sr(t,1),mv(t,1,0))}function Nf(t){for(;t===Ol;)Ol=_a[--xa],_a[xa]=null,zl=_a[--xa],_a[xa]=null;for(;t===Fr;)Fr=wn[--An],wn[An]=null,mi=wn[--An],wn[An]=null,pi=wn[--An],wn[An]=null}var vn=null,gn=null,mt=!1,Bn=null;function gv(t,e){var n=Cn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function cp(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,vn=t,gn=Yi(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,vn=t,gn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Fr!==null?{id:pi,overflow:mi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Cn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,vn=t,gn=null,!0):!1;default:return!1}}function ed(t){return(t.mode&1)!==0&&(t.flags&128)===0}function td(t){if(mt){var e=gn;if(e){var n=e;if(!cp(t,e)){if(ed(t))throw Error(le(418));e=Yi(n.nextSibling);var i=vn;e&&cp(t,e)?gv(i,n):(t.flags=t.flags&-4097|2,mt=!1,vn=t)}}else{if(ed(t))throw Error(le(418));t.flags=t.flags&-4097|2,mt=!1,vn=t}}}function dp(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;vn=t}function Ls(t){if(t!==vn)return!1;if(!mt)return dp(t),mt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Kc(t.type,t.memoizedProps)),e&&(e=gn)){if(ed(t))throw vv(),Error(le(418));for(;e;)gv(t,e),e=Yi(e.nextSibling)}if(dp(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(le(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){gn=Yi(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}gn=null}}else gn=vn?Yi(t.stateNode.nextSibling):null;return!0}function vv(){for(var t=gn;t;)t=Yi(t.nextSibling)}function Fa(){gn=vn=null,mt=!1}function If(t){Bn===null?Bn=[t]:Bn.push(t)}var ty=Ai.ReactCurrentBatchConfig;function lo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(le(309));var i=n.stateNode}if(!i)throw Error(le(147,t));var r=i,a=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===a?e.ref:(e=function(o){var s=r.refs;o===null?delete s[a]:s[a]=o},e._stringRef=a,e)}if(typeof t!="string")throw Error(le(284));if(!n._owner)throw Error(le(290,t))}return t}function Ds(t,e){throw t=Object.prototype.toString.call(e),Error(le(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function fp(t){var e=t._init;return e(t._payload)}function _v(t){function e(c,g){if(t){var _=c.deletions;_===null?(c.deletions=[g],c.flags|=16):_.push(g)}}function n(c,g){if(!t)return null;for(;g!==null;)e(c,g),g=g.sibling;return null}function i(c,g){for(c=new Map;g!==null;)g.key!==null?c.set(g.key,g):c.set(g.index,g),g=g.sibling;return c}function r(c,g){return c=Zi(c,g),c.index=0,c.sibling=null,c}function a(c,g,_){return c.index=_,t?(_=c.alternate,_!==null?(_=_.index,_<g?(c.flags|=2,g):_):(c.flags|=2,g)):(c.flags|=1048576,g)}function o(c){return t&&c.alternate===null&&(c.flags|=2),c}function s(c,g,_,y){return g===null||g.tag!==6?(g=Xu(_,c.mode,y),g.return=c,g):(g=r(g,_),g.return=c,g)}function l(c,g,_,y){var L=_.type;return L===fa?d(c,g,_.props.children,y,_.key):g!==null&&(g.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Oi&&fp(L)===g.type)?(y=r(g,_.props),y.ref=lo(c,g,_),y.return=c,y):(y=vl(_.type,_.key,_.props,null,c.mode,y),y.ref=lo(c,g,_),y.return=c,y)}function u(c,g,_,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==_.containerInfo||g.stateNode.implementation!==_.implementation?(g=Yu(_,c.mode,y),g.return=c,g):(g=r(g,_.children||[]),g.return=c,g)}function d(c,g,_,y,L){return g===null||g.tag!==7?(g=Ir(_,c.mode,y,L),g.return=c,g):(g=r(g,_),g.return=c,g)}function f(c,g,_){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Xu(""+g,c.mode,_),g.return=c,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ss:return _=vl(g.type,g.key,g.props,null,c.mode,_),_.ref=lo(c,null,g),_.return=c,_;case da:return g=Yu(g,c.mode,_),g.return=c,g;case Oi:var y=g._init;return f(c,y(g._payload),_)}if(Mo(g)||io(g))return g=Ir(g,c.mode,_,null),g.return=c,g;Ds(c,g)}return null}function h(c,g,_,y){var L=g!==null?g.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return L!==null?null:s(c,g,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Ss:return _.key===L?l(c,g,_,y):null;case da:return _.key===L?u(c,g,_,y):null;case Oi:return L=_._init,h(c,g,L(_._payload),y)}if(Mo(_)||io(_))return L!==null?null:d(c,g,_,y,null);Ds(c,_)}return null}function p(c,g,_,y,L){if(typeof y=="string"&&y!==""||typeof y=="number")return c=c.get(_)||null,s(g,c,""+y,L);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ss:return c=c.get(y.key===null?_:y.key)||null,l(g,c,y,L);case da:return c=c.get(y.key===null?_:y.key)||null,u(g,c,y,L);case Oi:var b=y._init;return p(c,g,_,b(y._payload),L)}if(Mo(y)||io(y))return c=c.get(_)||null,d(g,c,y,L,null);Ds(g,y)}return null}function v(c,g,_,y){for(var L=null,b=null,w=g,R=g=0,T=null;w!==null&&R<_.length;R++){w.index>R?(T=w,w=null):T=w.sibling;var S=h(c,w,_[R],y);if(S===null){w===null&&(w=T);break}t&&w&&S.alternate===null&&e(c,w),g=a(S,g,R),b===null?L=S:b.sibling=S,b=S,w=T}if(R===_.length)return n(c,w),mt&&Sr(c,R),L;if(w===null){for(;R<_.length;R++)w=f(c,_[R],y),w!==null&&(g=a(w,g,R),b===null?L=w:b.sibling=w,b=w);return mt&&Sr(c,R),L}for(w=i(c,w);R<_.length;R++)T=p(w,c,R,_[R],y),T!==null&&(t&&T.alternate!==null&&w.delete(T.key===null?R:T.key),g=a(T,g,R),b===null?L=T:b.sibling=T,b=T);return t&&w.forEach(function(P){return e(c,P)}),mt&&Sr(c,R),L}function x(c,g,_,y){var L=io(_);if(typeof L!="function")throw Error(le(150));if(_=L.call(_),_==null)throw Error(le(151));for(var b=L=null,w=g,R=g=0,T=null,S=_.next();w!==null&&!S.done;R++,S=_.next()){w.index>R?(T=w,w=null):T=w.sibling;var P=h(c,w,S.value,y);if(P===null){w===null&&(w=T);break}t&&w&&P.alternate===null&&e(c,w),g=a(P,g,R),b===null?L=P:b.sibling=P,b=P,w=T}if(S.done)return n(c,w),mt&&Sr(c,R),L;if(w===null){for(;!S.done;R++,S=_.next())S=f(c,S.value,y),S!==null&&(g=a(S,g,R),b===null?L=S:b.sibling=S,b=S);return mt&&Sr(c,R),L}for(w=i(c,w);!S.done;R++,S=_.next())S=p(w,c,R,S.value,y),S!==null&&(t&&S.alternate!==null&&w.delete(S.key===null?R:S.key),g=a(S,g,R),b===null?L=S:b.sibling=S,b=S);return t&&w.forEach(function(Y){return e(c,Y)}),mt&&Sr(c,R),L}function m(c,g,_,y){if(typeof _=="object"&&_!==null&&_.type===fa&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Ss:e:{for(var L=_.key,b=g;b!==null;){if(b.key===L){if(L=_.type,L===fa){if(b.tag===7){n(c,b.sibling),g=r(b,_.props.children),g.return=c,c=g;break e}}else if(b.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Oi&&fp(L)===b.type){n(c,b.sibling),g=r(b,_.props),g.ref=lo(c,b,_),g.return=c,c=g;break e}n(c,b);break}else e(c,b);b=b.sibling}_.type===fa?(g=Ir(_.props.children,c.mode,y,_.key),g.return=c,c=g):(y=vl(_.type,_.key,_.props,null,c.mode,y),y.ref=lo(c,g,_),y.return=c,c=y)}return o(c);case da:e:{for(b=_.key;g!==null;){if(g.key===b)if(g.tag===4&&g.stateNode.containerInfo===_.containerInfo&&g.stateNode.implementation===_.implementation){n(c,g.sibling),g=r(g,_.children||[]),g.return=c,c=g;break e}else{n(c,g);break}else e(c,g);g=g.sibling}g=Yu(_,c.mode,y),g.return=c,c=g}return o(c);case Oi:return b=_._init,m(c,g,b(_._payload),y)}if(Mo(_))return v(c,g,_,y);if(io(_))return x(c,g,_,y);Ds(c,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,g!==null&&g.tag===6?(n(c,g.sibling),g=r(g,_),g.return=c,c=g):(n(c,g),g=Xu(_,c.mode,y),g.return=c,c=g),o(c)):n(c,g)}return m}var Oa=_v(!0),xv=_v(!1),kl=lr(null),Bl=null,ya=null,Uf=null;function Ff(){Uf=ya=Bl=null}function Of(t){var e=kl.current;ht(kl),t._currentValue=e}function nd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ba(t,e){Bl=t,Uf=ya=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(nn=!0),t.firstContext=null)}function Rn(t){var e=t._currentValue;if(Uf!==t)if(t={context:t,memoizedValue:e,next:null},ya===null){if(Bl===null)throw Error(le(308));ya=t,Bl.dependencies={lanes:0,firstContext:t}}else ya=ya.next=t;return e}var br=null;function zf(t){br===null?br=[t]:br.push(t)}function yv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,zf(e)):(n.next=r.next,r.next=n),e.interleaved=n,Mi(t,i)}function Mi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var zi=!1;function kf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Sv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function vi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function $i(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Ke&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Mi(t,n)}return r=i.interleaved,r===null?(e.next=e,zf(i)):(e.next=r.next,r.next=e),i.interleaved=e,Mi(t,n)}function dl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Tf(t,n)}}function hp(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?r=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?r=a=e:a=a.next=e}else r=a=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:a,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Vl(t,e,n,i){var r=t.updateQueue;zi=!1;var a=r.firstBaseUpdate,o=r.lastBaseUpdate,s=r.shared.pending;if(s!==null){r.shared.pending=null;var l=s,u=l.next;l.next=null,o===null?a=u:o.next=u,o=l;var d=t.alternate;d!==null&&(d=d.updateQueue,s=d.lastBaseUpdate,s!==o&&(s===null?d.firstBaseUpdate=u:s.next=u,d.lastBaseUpdate=l))}if(a!==null){var f=r.baseState;o=0,d=u=l=null,s=a;do{var h=s.lane,p=s.eventTime;if((i&h)===h){d!==null&&(d=d.next={eventTime:p,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var v=t,x=s;switch(h=e,p=n,x.tag){case 1:if(v=x.payload,typeof v=="function"){f=v.call(p,f,h);break e}f=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=x.payload,h=typeof v=="function"?v.call(p,f,h):v,h==null)break e;f=_t({},f,h);break e;case 2:zi=!0}}s.callback!==null&&s.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[s]:h.push(s))}else p={eventTime:p,lane:h,tag:s.tag,payload:s.payload,callback:s.callback,next:null},d===null?(u=d=p,l=f):d=d.next=p,o|=h;if(s=s.next,s===null){if(s=r.shared.pending,s===null)break;h=s,s=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(d===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else a===null&&(r.shared.lanes=0);zr|=o,t.lanes=o,t.memoizedState=f}}function pp(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(le(191,r));r.call(i)}}}var hs={},ti=lr(hs),es=lr(hs),ts=lr(hs);function Rr(t){if(t===hs)throw Error(le(174));return t}function Bf(t,e){switch(ut(ts,e),ut(es,t),ut(ti,hs),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Fc(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Fc(e,t)}ht(ti),ut(ti,e)}function za(){ht(ti),ht(es),ht(ts)}function Mv(t){Rr(ts.current);var e=Rr(ti.current),n=Fc(e,t.type);e!==n&&(ut(es,t),ut(ti,n))}function Vf(t){es.current===t&&(ht(ti),ht(es))}var gt=lr(0);function Hl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Vu=[];function Hf(){for(var t=0;t<Vu.length;t++)Vu[t]._workInProgressVersionPrimary=null;Vu.length=0}var fl=Ai.ReactCurrentDispatcher,Hu=Ai.ReactCurrentBatchConfig,Or=0,vt=null,At=null,Dt=null,Gl=!1,No=!1,ns=0,ny=0;function Ot(){throw Error(le(321))}function Gf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!qn(t[n],e[n]))return!1;return!0}function Wf(t,e,n,i,r,a){if(Or=a,vt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,fl.current=t===null||t.memoizedState===null?oy:sy,t=n(i,r),No){a=0;do{if(No=!1,ns=0,25<=a)throw Error(le(301));a+=1,Dt=At=null,e.updateQueue=null,fl.current=ly,t=n(i,r)}while(No)}if(fl.current=Wl,e=At!==null&&At.next!==null,Or=0,Dt=At=vt=null,Gl=!1,e)throw Error(le(300));return t}function jf(){var t=ns!==0;return ns=0,t}function $n(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Dt===null?vt.memoizedState=Dt=t:Dt=Dt.next=t,Dt}function Pn(){if(At===null){var t=vt.alternate;t=t!==null?t.memoizedState:null}else t=At.next;var e=Dt===null?vt.memoizedState:Dt.next;if(e!==null)Dt=e,At=t;else{if(t===null)throw Error(le(310));At=t,t={memoizedState:At.memoizedState,baseState:At.baseState,baseQueue:At.baseQueue,queue:At.queue,next:null},Dt===null?vt.memoizedState=Dt=t:Dt=Dt.next=t}return Dt}function is(t,e){return typeof e=="function"?e(t):e}function Gu(t){var e=Pn(),n=e.queue;if(n===null)throw Error(le(311));n.lastRenderedReducer=t;var i=At,r=i.baseQueue,a=n.pending;if(a!==null){if(r!==null){var o=r.next;r.next=a.next,a.next=o}i.baseQueue=r=a,n.pending=null}if(r!==null){a=r.next,i=i.baseState;var s=o=null,l=null,u=a;do{var d=u.lane;if((Or&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(s=l=f,o=i):l=l.next=f,vt.lanes|=d,zr|=d}u=u.next}while(u!==null&&u!==a);l===null?o=i:l.next=s,qn(i,e.memoizedState)||(nn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do a=r.lane,vt.lanes|=a,zr|=a,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Wu(t){var e=Pn(),n=e.queue;if(n===null)throw Error(le(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,a=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do a=t(a,o.action),o=o.next;while(o!==r);qn(a,e.memoizedState)||(nn=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),n.lastRenderedState=a}return[a,i]}function Ev(){}function Tv(t,e){var n=vt,i=Pn(),r=e(),a=!qn(i.memoizedState,r);if(a&&(i.memoizedState=r,nn=!0),i=i.queue,qf(Cv.bind(null,n,i,t),[t]),i.getSnapshot!==e||a||Dt!==null&&Dt.memoizedState.tag&1){if(n.flags|=2048,rs(9,Av.bind(null,n,i,r,e),void 0,null),Nt===null)throw Error(le(349));Or&30||wv(n,e,r)}return r}function wv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=vt.updateQueue,e===null?(e={lastEffect:null,stores:null},vt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Av(t,e,n,i){e.value=n,e.getSnapshot=i,bv(e)&&Rv(t)}function Cv(t,e,n){return n(function(){bv(e)&&Rv(t)})}function bv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!qn(t,n)}catch{return!0}}function Rv(t){var e=Mi(t,1);e!==null&&Wn(e,t,1,-1)}function mp(t){var e=$n();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:is,lastRenderedState:t},e.queue=t,t=t.dispatch=ay.bind(null,vt,t),[e.memoizedState,t]}function rs(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=vt.updateQueue,e===null?(e={lastEffect:null,stores:null},vt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Pv(){return Pn().memoizedState}function hl(t,e,n,i){var r=$n();vt.flags|=t,r.memoizedState=rs(1|e,n,void 0,i===void 0?null:i)}function su(t,e,n,i){var r=Pn();i=i===void 0?null:i;var a=void 0;if(At!==null){var o=At.memoizedState;if(a=o.destroy,i!==null&&Gf(i,o.deps)){r.memoizedState=rs(e,n,a,i);return}}vt.flags|=t,r.memoizedState=rs(1|e,n,a,i)}function gp(t,e){return hl(8390656,8,t,e)}function qf(t,e){return su(2048,8,t,e)}function Lv(t,e){return su(4,2,t,e)}function Dv(t,e){return su(4,4,t,e)}function Nv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Iv(t,e,n){return n=n!=null?n.concat([t]):null,su(4,4,Nv.bind(null,e,t),n)}function Xf(){}function Uv(t,e){var n=Pn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Gf(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Fv(t,e){var n=Pn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Gf(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Ov(t,e,n){return Or&21?(qn(n,e)||(n=Hg(),vt.lanes|=n,zr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,nn=!0),t.memoizedState=n)}function iy(t,e){var n=it;it=n!==0&&4>n?n:4,t(!0);var i=Hu.transition;Hu.transition={};try{t(!1),e()}finally{it=n,Hu.transition=i}}function zv(){return Pn().memoizedState}function ry(t,e,n){var i=Qi(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},kv(t))Bv(e,n);else if(n=yv(t,e,n,i),n!==null){var r=$t();Wn(n,t,i,r),Vv(n,e,i)}}function ay(t,e,n){var i=Qi(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(kv(t))Bv(e,r);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var o=e.lastRenderedState,s=a(o,n);if(r.hasEagerState=!0,r.eagerState=s,qn(s,o)){var l=e.interleaved;l===null?(r.next=r,zf(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=yv(t,e,r,i),n!==null&&(r=$t(),Wn(n,t,i,r),Vv(n,e,i))}}function kv(t){var e=t.alternate;return t===vt||e!==null&&e===vt}function Bv(t,e){No=Gl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Vv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Tf(t,n)}}var Wl={readContext:Rn,useCallback:Ot,useContext:Ot,useEffect:Ot,useImperativeHandle:Ot,useInsertionEffect:Ot,useLayoutEffect:Ot,useMemo:Ot,useReducer:Ot,useRef:Ot,useState:Ot,useDebugValue:Ot,useDeferredValue:Ot,useTransition:Ot,useMutableSource:Ot,useSyncExternalStore:Ot,useId:Ot,unstable_isNewReconciler:!1},oy={readContext:Rn,useCallback:function(t,e){return $n().memoizedState=[t,e===void 0?null:e],t},useContext:Rn,useEffect:gp,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,hl(4194308,4,Nv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return hl(4194308,4,t,e)},useInsertionEffect:function(t,e){return hl(4,2,t,e)},useMemo:function(t,e){var n=$n();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=$n();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=ry.bind(null,vt,t),[i.memoizedState,t]},useRef:function(t){var e=$n();return t={current:t},e.memoizedState=t},useState:mp,useDebugValue:Xf,useDeferredValue:function(t){return $n().memoizedState=t},useTransition:function(){var t=mp(!1),e=t[0];return t=iy.bind(null,t[1]),$n().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=vt,r=$n();if(mt){if(n===void 0)throw Error(le(407));n=n()}else{if(n=e(),Nt===null)throw Error(le(349));Or&30||wv(i,e,n)}r.memoizedState=n;var a={value:n,getSnapshot:e};return r.queue=a,gp(Cv.bind(null,i,a,t),[t]),i.flags|=2048,rs(9,Av.bind(null,i,a,n,e),void 0,null),n},useId:function(){var t=$n(),e=Nt.identifierPrefix;if(mt){var n=mi,i=pi;n=(i&~(1<<32-Gn(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ns++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=ny++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},sy={readContext:Rn,useCallback:Uv,useContext:Rn,useEffect:qf,useImperativeHandle:Iv,useInsertionEffect:Lv,useLayoutEffect:Dv,useMemo:Fv,useReducer:Gu,useRef:Pv,useState:function(){return Gu(is)},useDebugValue:Xf,useDeferredValue:function(t){var e=Pn();return Ov(e,At.memoizedState,t)},useTransition:function(){var t=Gu(is)[0],e=Pn().memoizedState;return[t,e]},useMutableSource:Ev,useSyncExternalStore:Tv,useId:zv,unstable_isNewReconciler:!1},ly={readContext:Rn,useCallback:Uv,useContext:Rn,useEffect:qf,useImperativeHandle:Iv,useInsertionEffect:Lv,useLayoutEffect:Dv,useMemo:Fv,useReducer:Wu,useRef:Pv,useState:function(){return Wu(is)},useDebugValue:Xf,useDeferredValue:function(t){var e=Pn();return At===null?e.memoizedState=t:Ov(e,At.memoizedState,t)},useTransition:function(){var t=Wu(is)[0],e=Pn().memoizedState;return[t,e]},useMutableSource:Ev,useSyncExternalStore:Tv,useId:zv,unstable_isNewReconciler:!1};function zn(t,e){if(t&&t.defaultProps){e=_t({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function id(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:_t({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var lu={isMounted:function(t){return(t=t._reactInternals)?Gr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=$t(),r=Qi(t),a=vi(i,r);a.payload=e,n!=null&&(a.callback=n),e=$i(t,a,r),e!==null&&(Wn(e,t,r,i),dl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=$t(),r=Qi(t),a=vi(i,r);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=$i(t,a,r),e!==null&&(Wn(e,t,r,i),dl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=$t(),i=Qi(t),r=vi(n,i);r.tag=2,e!=null&&(r.callback=e),e=$i(t,r,i),e!==null&&(Wn(e,t,i,n),dl(e,t,i))}};function vp(t,e,n,i,r,a,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,a,o):e.prototype&&e.prototype.isPureReactComponent?!Ko(n,i)||!Ko(r,a):!0}function Hv(t,e,n){var i=!1,r=rr,a=e.contextType;return typeof a=="object"&&a!==null?a=Rn(a):(r=sn(e)?Ur:Gt.current,i=e.contextTypes,a=(i=i!=null)?Ua(t,r):rr),e=new e(n,a),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=lu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=a),e}function _p(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&lu.enqueueReplaceState(e,e.state,null)}function rd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},kf(t);var a=e.contextType;typeof a=="object"&&a!==null?r.context=Rn(a):(a=sn(e)?Ur:Gt.current,r.context=Ua(t,a)),r.state=t.memoizedState,a=e.getDerivedStateFromProps,typeof a=="function"&&(id(t,e,a,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&lu.enqueueReplaceState(r,r.state,null),Vl(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ka(t,e){try{var n="",i=e;do n+=F_(i),i=i.return;while(i);var r=n}catch(a){r=`
Error generating stack: `+a.message+`
`+a.stack}return{value:t,source:e,stack:r,digest:null}}function ju(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function ad(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var uy=typeof WeakMap=="function"?WeakMap:Map;function Gv(t,e,n){n=vi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){ql||(ql=!0,md=i),ad(t,e)},n}function Wv(t,e,n){n=vi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){ad(t,e)}}var a=t.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){ad(t,e),typeof i!="function"&&(Ki===null?Ki=new Set([this]):Ki.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function xp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new uy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=Ey.bind(null,t,e,n),e.then(t,t))}function yp(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Sp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=vi(-1,1),e.tag=2,$i(n,e,1))),n.lanes|=1),t)}var cy=Ai.ReactCurrentOwner,nn=!1;function qt(t,e,n,i){e.child=t===null?xv(e,null,n,i):Oa(e,t.child,n,i)}function Mp(t,e,n,i,r){n=n.render;var a=e.ref;return ba(e,r),i=Wf(t,e,n,i,a,r),n=jf(),t!==null&&!nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ei(t,e,r)):(mt&&n&&Df(e),e.flags|=1,qt(t,e,i,r),e.child)}function Ep(t,e,n,i,r){if(t===null){var a=n.type;return typeof a=="function"&&!th(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=a,jv(t,e,a,i,r)):(t=vl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(a=t.child,!(t.lanes&r)){var o=a.memoizedProps;if(n=n.compare,n=n!==null?n:Ko,n(o,i)&&t.ref===e.ref)return Ei(t,e,r)}return e.flags|=1,t=Zi(a,i),t.ref=e.ref,t.return=e,e.child=t}function jv(t,e,n,i,r){if(t!==null){var a=t.memoizedProps;if(Ko(a,i)&&t.ref===e.ref)if(nn=!1,e.pendingProps=i=a,(t.lanes&r)!==0)t.flags&131072&&(nn=!0);else return e.lanes=t.lanes,Ei(t,e,r)}return od(t,e,n,i,r)}function qv(t,e,n){var i=e.pendingProps,r=i.children,a=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},ut(Ma,pn),pn|=n;else{if(!(n&1073741824))return t=a!==null?a.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,ut(Ma,pn),pn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=a!==null?a.baseLanes:n,ut(Ma,pn),pn|=i}else a!==null?(i=a.baseLanes|n,e.memoizedState=null):i=n,ut(Ma,pn),pn|=i;return qt(t,e,r,n),e.child}function Xv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function od(t,e,n,i,r){var a=sn(n)?Ur:Gt.current;return a=Ua(e,a),ba(e,r),n=Wf(t,e,n,i,a,r),i=jf(),t!==null&&!nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ei(t,e,r)):(mt&&i&&Df(e),e.flags|=1,qt(t,e,n,r),e.child)}function Tp(t,e,n,i,r){if(sn(n)){var a=!0;Fl(e)}else a=!1;if(ba(e,r),e.stateNode===null)pl(t,e),Hv(e,n,i),rd(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,s=e.memoizedProps;o.props=s;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=Rn(u):(u=sn(n)?Ur:Gt.current,u=Ua(e,u));var d=n.getDerivedStateFromProps,f=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==i||l!==u)&&_p(e,o,i,u),zi=!1;var h=e.memoizedState;o.state=h,Vl(e,i,o,r),l=e.memoizedState,s!==i||h!==l||on.current||zi?(typeof d=="function"&&(id(e,n,d,i),l=e.memoizedState),(s=zi||vp(e,n,s,i,h,l,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=s):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Sv(t,e),s=e.memoizedProps,u=e.type===e.elementType?s:zn(e.type,s),o.props=u,f=e.pendingProps,h=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Rn(l):(l=sn(n)?Ur:Gt.current,l=Ua(e,l));var p=n.getDerivedStateFromProps;(d=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==f||h!==l)&&_p(e,o,i,l),zi=!1,h=e.memoizedState,o.state=h,Vl(e,i,o,r);var v=e.memoizedState;s!==f||h!==v||on.current||zi?(typeof p=="function"&&(id(e,n,p,i),v=e.memoizedState),(u=zi||vp(e,n,u,i,h,v,l)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||s===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return sd(t,e,n,i,a,r)}function sd(t,e,n,i,r,a){Xv(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&up(e,n,!1),Ei(t,e,a);i=e.stateNode,cy.current=e;var s=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=Oa(e,t.child,null,a),e.child=Oa(e,null,s,a)):qt(t,e,s,a),e.memoizedState=i.state,r&&up(e,n,!0),e.child}function Yv(t){var e=t.stateNode;e.pendingContext?lp(t,e.pendingContext,e.pendingContext!==e.context):e.context&&lp(t,e.context,!1),Bf(t,e.containerInfo)}function wp(t,e,n,i,r){return Fa(),If(r),e.flags|=256,qt(t,e,n,i),e.child}var ld={dehydrated:null,treeContext:null,retryLane:0};function ud(t){return{baseLanes:t,cachePool:null,transitions:null}}function $v(t,e,n){var i=e.pendingProps,r=gt.current,a=!1,o=(e.flags&128)!==0,s;if((s=o)||(s=t!==null&&t.memoizedState===null?!1:(r&2)!==0),s?(a=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),ut(gt,r&1),t===null)return td(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,a?(i=e.mode,a=e.child,o={mode:"hidden",children:o},!(i&1)&&a!==null?(a.childLanes=0,a.pendingProps=o):a=du(o,i,0,null),t=Ir(t,i,n,null),a.return=e,t.return=e,a.sibling=t,e.child=a,e.child.memoizedState=ud(n),e.memoizedState=ld,t):Yf(e,o));if(r=t.memoizedState,r!==null&&(s=r.dehydrated,s!==null))return dy(t,e,o,i,s,r,n);if(a){a=i.fallback,o=e.mode,r=t.child,s=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Zi(r,l),i.subtreeFlags=r.subtreeFlags&14680064),s!==null?a=Zi(s,a):(a=Ir(a,o,n,null),a.flags|=2),a.return=e,i.return=e,i.sibling=a,e.child=i,i=a,a=e.child,o=t.child.memoizedState,o=o===null?ud(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},a.memoizedState=o,a.childLanes=t.childLanes&~n,e.memoizedState=ld,i}return a=t.child,t=a.sibling,i=Zi(a,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Yf(t,e){return e=du({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ns(t,e,n,i){return i!==null&&If(i),Oa(e,t.child,null,n),t=Yf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function dy(t,e,n,i,r,a,o){if(n)return e.flags&256?(e.flags&=-257,i=ju(Error(le(422))),Ns(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(a=i.fallback,r=e.mode,i=du({mode:"visible",children:i.children},r,0,null),a=Ir(a,r,o,null),a.flags|=2,i.return=e,a.return=e,i.sibling=a,e.child=i,e.mode&1&&Oa(e,t.child,null,o),e.child.memoizedState=ud(o),e.memoizedState=ld,a);if(!(e.mode&1))return Ns(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var s=i.dgst;return i=s,a=Error(le(419)),i=ju(a,i,void 0),Ns(t,e,o,i)}if(s=(o&t.childLanes)!==0,nn||s){if(i=Nt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==a.retryLane&&(a.retryLane=r,Mi(t,r),Wn(i,t,r,-1))}return eh(),i=ju(Error(le(421))),Ns(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=Ty.bind(null,t),r._reactRetry=e,null):(t=a.treeContext,gn=Yi(r.nextSibling),vn=e,mt=!0,Bn=null,t!==null&&(wn[An++]=pi,wn[An++]=mi,wn[An++]=Fr,pi=t.id,mi=t.overflow,Fr=e),e=Yf(e,i.children),e.flags|=4096,e)}function Ap(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),nd(t.return,e,n)}function qu(t,e,n,i,r){var a=t.memoizedState;a===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(a.isBackwards=e,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=r)}function Kv(t,e,n){var i=e.pendingProps,r=i.revealOrder,a=i.tail;if(qt(t,e,i.children,n),i=gt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ap(t,n,e);else if(t.tag===19)Ap(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(ut(gt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Hl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),qu(e,!1,r,n,a);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Hl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}qu(e,!0,n,null,a);break;case"together":qu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function pl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ei(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),zr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(le(153));if(e.child!==null){for(t=e.child,n=Zi(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Zi(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function fy(t,e,n){switch(e.tag){case 3:Yv(e),Fa();break;case 5:Mv(e);break;case 1:sn(e.type)&&Fl(e);break;case 4:Bf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;ut(kl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(ut(gt,gt.current&1),e.flags|=128,null):n&e.child.childLanes?$v(t,e,n):(ut(gt,gt.current&1),t=Ei(t,e,n),t!==null?t.sibling:null);ut(gt,gt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Kv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ut(gt,gt.current),i)break;return null;case 22:case 23:return e.lanes=0,qv(t,e,n)}return Ei(t,e,n)}var Qv,cd,Zv,Jv;Qv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};cd=function(){};Zv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Rr(ti.current);var a=null;switch(n){case"input":r=Dc(t,r),i=Dc(t,i),a=[];break;case"select":r=_t({},r,{value:void 0}),i=_t({},i,{value:void 0}),a=[];break;case"textarea":r=Uc(t,r),i=Uc(t,i),a=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Il)}Oc(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var s=r[u];for(o in s)s.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Go.hasOwnProperty(u)?a||(a=[]):(a=a||[]).push(u,null));for(u in i){var l=i[u];if(s=r?.[u],i.hasOwnProperty(u)&&l!==s&&(l!=null||s!=null))if(u==="style")if(s){for(o in s)!s.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&s[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(a||(a=[]),a.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,s=s?s.__html:void 0,l!=null&&s!==l&&(a=a||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(a=a||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Go.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&ft("scroll",t),a||s===l||(a=[])):(a=a||[]).push(u,l))}n&&(a=a||[]).push("style",n);var u=a;(e.updateQueue=u)&&(e.flags|=4)}};Jv=function(t,e,n,i){n!==i&&(e.flags|=4)};function uo(t,e){if(!mt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function zt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function hy(t,e,n){var i=e.pendingProps;switch(Nf(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return zt(e),null;case 1:return sn(e.type)&&Ul(),zt(e),null;case 3:return i=e.stateNode,za(),ht(on),ht(Gt),Hf(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ls(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Bn!==null&&(_d(Bn),Bn=null))),cd(t,e),zt(e),null;case 5:Vf(e);var r=Rr(ts.current);if(n=e.type,t!==null&&e.stateNode!=null)Zv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(le(166));return zt(e),null}if(t=Rr(ti.current),Ls(e)){i=e.stateNode,n=e.type;var a=e.memoizedProps;switch(i[Qn]=e,i[Jo]=a,t=(e.mode&1)!==0,n){case"dialog":ft("cancel",i),ft("close",i);break;case"iframe":case"object":case"embed":ft("load",i);break;case"video":case"audio":for(r=0;r<To.length;r++)ft(To[r],i);break;case"source":ft("error",i);break;case"img":case"image":case"link":ft("error",i),ft("load",i);break;case"details":ft("toggle",i);break;case"input":Uh(i,a),ft("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!a.multiple},ft("invalid",i);break;case"textarea":Oh(i,a),ft("invalid",i)}Oc(n,a),r=null;for(var o in a)if(a.hasOwnProperty(o)){var s=a[o];o==="children"?typeof s=="string"?i.textContent!==s&&(a.suppressHydrationWarning!==!0&&Ps(i.textContent,s,t),r=["children",s]):typeof s=="number"&&i.textContent!==""+s&&(a.suppressHydrationWarning!==!0&&Ps(i.textContent,s,t),r=["children",""+s]):Go.hasOwnProperty(o)&&s!=null&&o==="onScroll"&&ft("scroll",i)}switch(n){case"input":Ms(i),Fh(i,a,!0);break;case"textarea":Ms(i),zh(i);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(i.onclick=Il)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Cg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Qn]=e,t[Jo]=i,Qv(t,e,!1,!1),e.stateNode=t;e:{switch(o=zc(n,i),n){case"dialog":ft("cancel",t),ft("close",t),r=i;break;case"iframe":case"object":case"embed":ft("load",t),r=i;break;case"video":case"audio":for(r=0;r<To.length;r++)ft(To[r],t);r=i;break;case"source":ft("error",t),r=i;break;case"img":case"image":case"link":ft("error",t),ft("load",t),r=i;break;case"details":ft("toggle",t),r=i;break;case"input":Uh(t,i),r=Dc(t,i),ft("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=_t({},i,{value:void 0}),ft("invalid",t);break;case"textarea":Oh(t,i),r=Uc(t,i),ft("invalid",t);break;default:r=i}Oc(n,r),s=r;for(a in s)if(s.hasOwnProperty(a)){var l=s[a];a==="style"?Pg(t,l):a==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&bg(t,l)):a==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Wo(t,l):typeof l=="number"&&Wo(t,""+l):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Go.hasOwnProperty(a)?l!=null&&a==="onScroll"&&ft("scroll",t):l!=null&&_f(t,a,l,o))}switch(n){case"input":Ms(t),Fh(t,i,!1);break;case"textarea":Ms(t),zh(t);break;case"option":i.value!=null&&t.setAttribute("value",""+ir(i.value));break;case"select":t.multiple=!!i.multiple,a=i.value,a!=null?Ta(t,!!i.multiple,a,!1):i.defaultValue!=null&&Ta(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Il)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return zt(e),null;case 6:if(t&&e.stateNode!=null)Jv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(le(166));if(n=Rr(ts.current),Rr(ti.current),Ls(e)){if(i=e.stateNode,n=e.memoizedProps,i[Qn]=e,(a=i.nodeValue!==n)&&(t=vn,t!==null))switch(t.tag){case 3:Ps(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ps(i.nodeValue,n,(t.mode&1)!==0)}a&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Qn]=e,e.stateNode=i}return zt(e),null;case 13:if(ht(gt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(mt&&gn!==null&&e.mode&1&&!(e.flags&128))vv(),Fa(),e.flags|=98560,a=!1;else if(a=Ls(e),i!==null&&i.dehydrated!==null){if(t===null){if(!a)throw Error(le(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(le(317));a[Qn]=e}else Fa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;zt(e),a=!1}else Bn!==null&&(_d(Bn),Bn=null),a=!0;if(!a)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||gt.current&1?Ct===0&&(Ct=3):eh())),e.updateQueue!==null&&(e.flags|=4),zt(e),null);case 4:return za(),cd(t,e),t===null&&Qo(e.stateNode.containerInfo),zt(e),null;case 10:return Of(e.type._context),zt(e),null;case 17:return sn(e.type)&&Ul(),zt(e),null;case 19:if(ht(gt),a=e.memoizedState,a===null)return zt(e),null;if(i=(e.flags&128)!==0,o=a.rendering,o===null)if(i)uo(a,!1);else{if(Ct!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Hl(t),o!==null){for(e.flags|=128,uo(a,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)a=n,t=i,a.flags&=14680066,o=a.alternate,o===null?(a.childLanes=0,a.lanes=t,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=o.childLanes,a.lanes=o.lanes,a.child=o.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=o.memoizedProps,a.memoizedState=o.memoizedState,a.updateQueue=o.updateQueue,a.type=o.type,t=o.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return ut(gt,gt.current&1|2),e.child}t=t.sibling}a.tail!==null&&Mt()>Ba&&(e.flags|=128,i=!0,uo(a,!1),e.lanes=4194304)}else{if(!i)if(t=Hl(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),uo(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!mt)return zt(e),null}else 2*Mt()-a.renderingStartTime>Ba&&n!==1073741824&&(e.flags|=128,i=!0,uo(a,!1),e.lanes=4194304);a.isBackwards?(o.sibling=e.child,e.child=o):(n=a.last,n!==null?n.sibling=o:e.child=o,a.last=o)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Mt(),e.sibling=null,n=gt.current,ut(gt,i?n&1|2:n&1),e):(zt(e),null);case 22:case 23:return Jf(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?pn&1073741824&&(zt(e),e.subtreeFlags&6&&(e.flags|=8192)):zt(e),null;case 24:return null;case 25:return null}throw Error(le(156,e.tag))}function py(t,e){switch(Nf(e),e.tag){case 1:return sn(e.type)&&Ul(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return za(),ht(on),ht(Gt),Hf(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Vf(e),null;case 13:if(ht(gt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(le(340));Fa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ht(gt),null;case 4:return za(),null;case 10:return Of(e.type._context),null;case 22:case 23:return Jf(),null;case 24:return null;default:return null}}var Is=!1,Vt=!1,my=typeof WeakSet=="function"?WeakSet:Set,Me=null;function Sa(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){yt(t,e,i)}else n.current=null}function dd(t,e,n){try{n()}catch(i){yt(t,e,i)}}var Cp=!1;function gy(t,e){if(Yc=Ll,t=rv(),Lf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var o=0,s=-1,l=-1,u=0,d=0,f=t,h=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(s=o+r),f!==a||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)h=f,f=p;for(;;){if(f===t)break t;if(h===n&&++u===r&&(s=o),h===a&&++d===i&&(l=o),(p=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=p}n=s===-1||l===-1?null:{start:s,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for($c={focusedElem:t,selectionRange:n},Ll=!1,Me=e;Me!==null;)if(e=Me,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Me=t;else for(;Me!==null;){e=Me;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var x=v.memoizedProps,m=v.memoizedState,c=e.stateNode,g=c.getSnapshotBeforeUpdate(e.elementType===e.type?x:zn(e.type,x),m);c.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(le(163))}}catch(y){yt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Me=t;break}Me=e.return}return v=Cp,Cp=!1,v}function Io(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var a=r.destroy;r.destroy=void 0,a!==void 0&&dd(e,n,a)}r=r.next}while(r!==i)}}function uu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function fd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function e0(t){var e=t.alternate;e!==null&&(t.alternate=null,e0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Qn],delete e[Jo],delete e[Zc],delete e[Zx],delete e[Jx])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function t0(t){return t.tag===5||t.tag===3||t.tag===4}function bp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||t0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Il));else if(i!==4&&(t=t.child,t!==null))for(hd(t,e,n),t=t.sibling;t!==null;)hd(t,e,n),t=t.sibling}function pd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(pd(t,e,n),t=t.sibling;t!==null;)pd(t,e,n),t=t.sibling}var It=null,kn=!1;function Ri(t,e,n){for(n=n.child;n!==null;)n0(t,e,n),n=n.sibling}function n0(t,e,n){if(ei&&typeof ei.onCommitFiberUnmount=="function")try{ei.onCommitFiberUnmount(tu,n)}catch{}switch(n.tag){case 5:Vt||Sa(n,e);case 6:var i=It,r=kn;It=null,Ri(t,e,n),It=i,kn=r,It!==null&&(kn?(t=It,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):It.removeChild(n.stateNode));break;case 18:It!==null&&(kn?(t=It,n=n.stateNode,t.nodeType===8?ku(t.parentNode,n):t.nodeType===1&&ku(t,n),Yo(t)):ku(It,n.stateNode));break;case 4:i=It,r=kn,It=n.stateNode.containerInfo,kn=!0,Ri(t,e,n),It=i,kn=r;break;case 0:case 11:case 14:case 15:if(!Vt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var a=r,o=a.destroy;a=a.tag,o!==void 0&&(a&2||a&4)&&dd(n,e,o),r=r.next}while(r!==i)}Ri(t,e,n);break;case 1:if(!Vt&&(Sa(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(s){yt(n,e,s)}Ri(t,e,n);break;case 21:Ri(t,e,n);break;case 22:n.mode&1?(Vt=(i=Vt)||n.memoizedState!==null,Ri(t,e,n),Vt=i):Ri(t,e,n);break;default:Ri(t,e,n)}}function Rp(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new my),e.forEach(function(i){var r=wy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function In(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var a=t,o=e,s=o;e:for(;s!==null;){switch(s.tag){case 5:It=s.stateNode,kn=!1;break e;case 3:It=s.stateNode.containerInfo,kn=!0;break e;case 4:It=s.stateNode.containerInfo,kn=!0;break e}s=s.return}if(It===null)throw Error(le(160));n0(a,o,r),It=null,kn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){yt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)i0(e,t),e=e.sibling}function i0(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(In(e,t),Yn(t),i&4){try{Io(3,t,t.return),uu(3,t)}catch(x){yt(t,t.return,x)}try{Io(5,t,t.return)}catch(x){yt(t,t.return,x)}}break;case 1:In(e,t),Yn(t),i&512&&n!==null&&Sa(n,n.return);break;case 5:if(In(e,t),Yn(t),i&512&&n!==null&&Sa(n,n.return),t.flags&32){var r=t.stateNode;try{Wo(r,"")}catch(x){yt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var a=t.memoizedProps,o=n!==null?n.memoizedProps:a,s=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{s==="input"&&a.type==="radio"&&a.name!=null&&wg(r,a),zc(s,o);var u=zc(s,a);for(o=0;o<l.length;o+=2){var d=l[o],f=l[o+1];d==="style"?Pg(r,f):d==="dangerouslySetInnerHTML"?bg(r,f):d==="children"?Wo(r,f):_f(r,d,f,u)}switch(s){case"input":Nc(r,a);break;case"textarea":Ag(r,a);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!a.multiple;var p=a.value;p!=null?Ta(r,!!a.multiple,p,!1):h!==!!a.multiple&&(a.defaultValue!=null?Ta(r,!!a.multiple,a.defaultValue,!0):Ta(r,!!a.multiple,a.multiple?[]:"",!1))}r[Jo]=a}catch(x){yt(t,t.return,x)}}break;case 6:if(In(e,t),Yn(t),i&4){if(t.stateNode===null)throw Error(le(162));r=t.stateNode,a=t.memoizedProps;try{r.nodeValue=a}catch(x){yt(t,t.return,x)}}break;case 3:if(In(e,t),Yn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Yo(e.containerInfo)}catch(x){yt(t,t.return,x)}break;case 4:In(e,t),Yn(t);break;case 13:In(e,t),Yn(t),r=t.child,r.flags&8192&&(a=r.memoizedState!==null,r.stateNode.isHidden=a,!a||r.alternate!==null&&r.alternate.memoizedState!==null||(Qf=Mt())),i&4&&Rp(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(Vt=(u=Vt)||d,In(e,t),Vt=u):In(e,t),Yn(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!d&&t.mode&1)for(Me=t,d=t.child;d!==null;){for(f=Me=d;Me!==null;){switch(h=Me,p=h.child,h.tag){case 0:case 11:case 14:case 15:Io(4,h,h.return);break;case 1:Sa(h,h.return);var v=h.stateNode;if(typeof v.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(x){yt(i,n,x)}}break;case 5:Sa(h,h.return);break;case 22:if(h.memoizedState!==null){Lp(f);continue}}p!==null?(p.return=h,Me=p):Lp(f)}d=d.sibling}e:for(d=null,f=t;;){if(f.tag===5){if(d===null){d=f;try{r=f.stateNode,u?(a=r.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(s=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,s.style.display=Rg("display",o))}catch(x){yt(t,t.return,x)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(x){yt(t,t.return,x)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:In(e,t),Yn(t),i&4&&Rp(t);break;case 21:break;default:In(e,t),Yn(t)}}function Yn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(t0(n)){var i=n;break e}n=n.return}throw Error(le(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Wo(r,""),i.flags&=-33);var a=bp(t);pd(t,a,r);break;case 3:case 4:var o=i.stateNode.containerInfo,s=bp(t);hd(t,s,o);break;default:throw Error(le(161))}}catch(l){yt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function vy(t,e,n){Me=t,r0(t)}function r0(t,e,n){for(var i=(t.mode&1)!==0;Me!==null;){var r=Me,a=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Is;if(!o){var s=r.alternate,l=s!==null&&s.memoizedState!==null||Vt;s=Is;var u=Vt;if(Is=o,(Vt=l)&&!u)for(Me=r;Me!==null;)o=Me,l=o.child,o.tag===22&&o.memoizedState!==null?Dp(r):l!==null?(l.return=o,Me=l):Dp(r);for(;a!==null;)Me=a,r0(a),a=a.sibling;Me=r,Is=s,Vt=u}Pp(t)}else r.subtreeFlags&8772&&a!==null?(a.return=r,Me=a):Pp(t)}}function Pp(t){for(;Me!==null;){var e=Me;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Vt||uu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Vt)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:zn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var a=e.updateQueue;a!==null&&pp(e,a,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}pp(e,o,n)}break;case 5:var s=e.stateNode;if(n===null&&e.flags&4){n=s;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&Yo(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(le(163))}Vt||e.flags&512&&fd(e)}catch(h){yt(e,e.return,h)}}if(e===t){Me=null;break}if(n=e.sibling,n!==null){n.return=e.return,Me=n;break}Me=e.return}}function Lp(t){for(;Me!==null;){var e=Me;if(e===t){Me=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Me=n;break}Me=e.return}}function Dp(t){for(;Me!==null;){var e=Me;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{uu(4,e)}catch(l){yt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){yt(e,r,l)}}var a=e.return;try{fd(e)}catch(l){yt(e,a,l)}break;case 5:var o=e.return;try{fd(e)}catch(l){yt(e,o,l)}}}catch(l){yt(e,e.return,l)}if(e===t){Me=null;break}var s=e.sibling;if(s!==null){s.return=e.return,Me=s;break}Me=e.return}}var _y=Math.ceil,jl=Ai.ReactCurrentDispatcher,$f=Ai.ReactCurrentOwner,bn=Ai.ReactCurrentBatchConfig,Ke=0,Nt=null,wt=null,Ut=0,pn=0,Ma=lr(0),Ct=0,as=null,zr=0,cu=0,Kf=0,Uo=null,en=null,Qf=0,Ba=1/0,di=null,ql=!1,md=null,Ki=null,Us=!1,Gi=null,Xl=0,Fo=0,gd=null,ml=-1,gl=0;function $t(){return Ke&6?Mt():ml!==-1?ml:ml=Mt()}function Qi(t){return t.mode&1?Ke&2&&Ut!==0?Ut&-Ut:ty.transition!==null?(gl===0&&(gl=Hg()),gl):(t=it,t!==0||(t=window.event,t=t===void 0?16:$g(t.type)),t):1}function Wn(t,e,n,i){if(50<Fo)throw Fo=0,gd=null,Error(le(185));cs(t,n,i),(!(Ke&2)||t!==Nt)&&(t===Nt&&(!(Ke&2)&&(cu|=n),Ct===4&&Bi(t,Ut)),ln(t,i),n===1&&Ke===0&&!(e.mode&1)&&(Ba=Mt()+500,ou&&ur()))}function ln(t,e){var n=t.callbackNode;tx(t,e);var i=Pl(t,t===Nt?Ut:0);if(i===0)n!==null&&Vh(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Vh(n),e===1)t.tag===0?ey(Np.bind(null,t)):pv(Np.bind(null,t)),Kx(function(){!(Ke&6)&&ur()}),n=null;else{switch(Gg(i)){case 1:n=Ef;break;case 4:n=Bg;break;case 16:n=Rl;break;case 536870912:n=Vg;break;default:n=Rl}n=f0(n,a0.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function a0(t,e){if(ml=-1,gl=0,Ke&6)throw Error(le(327));var n=t.callbackNode;if(Ra()&&t.callbackNode!==n)return null;var i=Pl(t,t===Nt?Ut:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Yl(t,i);else{e=i;var r=Ke;Ke|=2;var a=s0();(Nt!==t||Ut!==e)&&(di=null,Ba=Mt()+500,Nr(t,e));do try{Sy();break}catch(s){o0(t,s)}while(!0);Ff(),jl.current=a,Ke=r,wt!==null?e=0:(Nt=null,Ut=0,e=Ct)}if(e!==0){if(e===2&&(r=Gc(t),r!==0&&(i=r,e=vd(t,r))),e===1)throw n=as,Nr(t,0),Bi(t,i),ln(t,Mt()),n;if(e===6)Bi(t,i);else{if(r=t.current.alternate,!(i&30)&&!xy(r)&&(e=Yl(t,i),e===2&&(a=Gc(t),a!==0&&(i=a,e=vd(t,a))),e===1))throw n=as,Nr(t,0),Bi(t,i),ln(t,Mt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(le(345));case 2:Mr(t,en,di);break;case 3:if(Bi(t,i),(i&130023424)===i&&(e=Qf+500-Mt(),10<e)){if(Pl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){$t(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Qc(Mr.bind(null,t,en,di),e);break}Mr(t,en,di);break;case 4:if(Bi(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Gn(i);a=1<<o,o=e[o],o>r&&(r=o),i&=~a}if(i=r,i=Mt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*_y(i/1960))-i,10<i){t.timeoutHandle=Qc(Mr.bind(null,t,en,di),i);break}Mr(t,en,di);break;case 5:Mr(t,en,di);break;default:throw Error(le(329))}}}return ln(t,Mt()),t.callbackNode===n?a0.bind(null,t):null}function vd(t,e){var n=Uo;return t.current.memoizedState.isDehydrated&&(Nr(t,e).flags|=256),t=Yl(t,e),t!==2&&(e=en,en=n,e!==null&&_d(e)),t}function _d(t){en===null?en=t:en.push.apply(en,t)}function xy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],a=r.getSnapshot;r=r.value;try{if(!qn(a(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Bi(t,e){for(e&=~Kf,e&=~cu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Gn(e),i=1<<n;t[n]=-1,e&=~i}}function Np(t){if(Ke&6)throw Error(le(327));Ra();var e=Pl(t,0);if(!(e&1))return ln(t,Mt()),null;var n=Yl(t,e);if(t.tag!==0&&n===2){var i=Gc(t);i!==0&&(e=i,n=vd(t,i))}if(n===1)throw n=as,Nr(t,0),Bi(t,e),ln(t,Mt()),n;if(n===6)throw Error(le(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Mr(t,en,di),ln(t,Mt()),null}function Zf(t,e){var n=Ke;Ke|=1;try{return t(e)}finally{Ke=n,Ke===0&&(Ba=Mt()+500,ou&&ur())}}function kr(t){Gi!==null&&Gi.tag===0&&!(Ke&6)&&Ra();var e=Ke;Ke|=1;var n=bn.transition,i=it;try{if(bn.transition=null,it=1,t)return t()}finally{it=i,bn.transition=n,Ke=e,!(Ke&6)&&ur()}}function Jf(){pn=Ma.current,ht(Ma)}function Nr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,$x(n)),wt!==null)for(n=wt.return;n!==null;){var i=n;switch(Nf(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ul();break;case 3:za(),ht(on),ht(Gt),Hf();break;case 5:Vf(i);break;case 4:za();break;case 13:ht(gt);break;case 19:ht(gt);break;case 10:Of(i.type._context);break;case 22:case 23:Jf()}n=n.return}if(Nt=t,wt=t=Zi(t.current,null),Ut=pn=e,Ct=0,as=null,Kf=cu=zr=0,en=Uo=null,br!==null){for(e=0;e<br.length;e++)if(n=br[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,a=n.pending;if(a!==null){var o=a.next;a.next=r,i.next=o}n.pending=i}br=null}return t}function o0(t,e){do{var n=wt;try{if(Ff(),fl.current=Wl,Gl){for(var i=vt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Gl=!1}if(Or=0,Dt=At=vt=null,No=!1,ns=0,$f.current=null,n===null||n.return===null){Ct=1,as=e,wt=null;break}e:{var a=t,o=n.return,s=n,l=e;if(e=Ut,s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,d=s,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var h=d.alternate;h?(d.updateQueue=h.updateQueue,d.memoizedState=h.memoizedState,d.lanes=h.lanes):(d.updateQueue=null,d.memoizedState=null)}var p=yp(o);if(p!==null){p.flags&=-257,Sp(p,o,s,a,e),p.mode&1&&xp(a,u,e),e=p,l=u;var v=e.updateQueue;if(v===null){var x=new Set;x.add(l),e.updateQueue=x}else v.add(l);break e}else{if(!(e&1)){xp(a,u,e),eh();break e}l=Error(le(426))}}else if(mt&&s.mode&1){var m=yp(o);if(m!==null){!(m.flags&65536)&&(m.flags|=256),Sp(m,o,s,a,e),If(ka(l,s));break e}}a=l=ka(l,s),Ct!==4&&(Ct=2),Uo===null?Uo=[a]:Uo.push(a),a=o;do{switch(a.tag){case 3:a.flags|=65536,e&=-e,a.lanes|=e;var c=Gv(a,l,e);hp(a,c);break e;case 1:s=l;var g=a.type,_=a.stateNode;if(!(a.flags&128)&&(typeof g.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Ki===null||!Ki.has(_)))){a.flags|=65536,e&=-e,a.lanes|=e;var y=Wv(a,s,e);hp(a,y);break e}}a=a.return}while(a!==null)}u0(n)}catch(L){e=L,wt===n&&n!==null&&(wt=n=n.return);continue}break}while(!0)}function s0(){var t=jl.current;return jl.current=Wl,t===null?Wl:t}function eh(){(Ct===0||Ct===3||Ct===2)&&(Ct=4),Nt===null||!(zr&268435455)&&!(cu&268435455)||Bi(Nt,Ut)}function Yl(t,e){var n=Ke;Ke|=2;var i=s0();(Nt!==t||Ut!==e)&&(di=null,Nr(t,e));do try{yy();break}catch(r){o0(t,r)}while(!0);if(Ff(),Ke=n,jl.current=i,wt!==null)throw Error(le(261));return Nt=null,Ut=0,Ct}function yy(){for(;wt!==null;)l0(wt)}function Sy(){for(;wt!==null&&!q_();)l0(wt)}function l0(t){var e=d0(t.alternate,t,pn);t.memoizedProps=t.pendingProps,e===null?u0(t):wt=e,$f.current=null}function u0(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=py(n,e),n!==null){n.flags&=32767,wt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ct=6,wt=null;return}}else if(n=hy(n,e,pn),n!==null){wt=n;return}if(e=e.sibling,e!==null){wt=e;return}wt=e=t}while(e!==null);Ct===0&&(Ct=5)}function Mr(t,e,n){var i=it,r=bn.transition;try{bn.transition=null,it=1,My(t,e,n,i)}finally{bn.transition=r,it=i}return null}function My(t,e,n,i){do Ra();while(Gi!==null);if(Ke&6)throw Error(le(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(le(177));t.callbackNode=null,t.callbackPriority=0;var a=n.lanes|n.childLanes;if(nx(t,a),t===Nt&&(wt=Nt=null,Ut=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Us||(Us=!0,f0(Rl,function(){return Ra(),null})),a=(n.flags&15990)!==0,n.subtreeFlags&15990||a){a=bn.transition,bn.transition=null;var o=it;it=1;var s=Ke;Ke|=4,$f.current=null,gy(t,n),i0(n,t),Hx($c),Ll=!!Yc,$c=Yc=null,t.current=n,vy(n),X_(),Ke=s,it=o,bn.transition=a}else t.current=n;if(Us&&(Us=!1,Gi=t,Xl=r),a=t.pendingLanes,a===0&&(Ki=null),K_(n.stateNode),ln(t,Mt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(ql)throw ql=!1,t=md,md=null,t;return Xl&1&&t.tag!==0&&Ra(),a=t.pendingLanes,a&1?t===gd?Fo++:(Fo=0,gd=t):Fo=0,ur(),null}function Ra(){if(Gi!==null){var t=Gg(Xl),e=bn.transition,n=it;try{if(bn.transition=null,it=16>t?16:t,Gi===null)var i=!1;else{if(t=Gi,Gi=null,Xl=0,Ke&6)throw Error(le(331));var r=Ke;for(Ke|=4,Me=t.current;Me!==null;){var a=Me,o=a.child;if(Me.flags&16){var s=a.deletions;if(s!==null){for(var l=0;l<s.length;l++){var u=s[l];for(Me=u;Me!==null;){var d=Me;switch(d.tag){case 0:case 11:case 15:Io(8,d,a)}var f=d.child;if(f!==null)f.return=d,Me=f;else for(;Me!==null;){d=Me;var h=d.sibling,p=d.return;if(e0(d),d===u){Me=null;break}if(h!==null){h.return=p,Me=h;break}Me=p}}}var v=a.alternate;if(v!==null){var x=v.child;if(x!==null){v.child=null;do{var m=x.sibling;x.sibling=null,x=m}while(x!==null)}}Me=a}}if(a.subtreeFlags&2064&&o!==null)o.return=a,Me=o;else e:for(;Me!==null;){if(a=Me,a.flags&2048)switch(a.tag){case 0:case 11:case 15:Io(9,a,a.return)}var c=a.sibling;if(c!==null){c.return=a.return,Me=c;break e}Me=a.return}}var g=t.current;for(Me=g;Me!==null;){o=Me;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Me=_;else e:for(o=g;Me!==null;){if(s=Me,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:uu(9,s)}}catch(L){yt(s,s.return,L)}if(s===o){Me=null;break e}var y=s.sibling;if(y!==null){y.return=s.return,Me=y;break e}Me=s.return}}if(Ke=r,ur(),ei&&typeof ei.onPostCommitFiberRoot=="function")try{ei.onPostCommitFiberRoot(tu,t)}catch{}i=!0}return i}finally{it=n,bn.transition=e}}return!1}function Ip(t,e,n){e=ka(n,e),e=Gv(t,e,1),t=$i(t,e,1),e=$t(),t!==null&&(cs(t,1,e),ln(t,e))}function yt(t,e,n){if(t.tag===3)Ip(t,t,n);else for(;e!==null;){if(e.tag===3){Ip(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ki===null||!Ki.has(i))){t=ka(n,t),t=Wv(e,t,1),e=$i(e,t,1),t=$t(),e!==null&&(cs(e,1,t),ln(e,t));break}}e=e.return}}function Ey(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=$t(),t.pingedLanes|=t.suspendedLanes&n,Nt===t&&(Ut&n)===n&&(Ct===4||Ct===3&&(Ut&130023424)===Ut&&500>Mt()-Qf?Nr(t,0):Kf|=n),ln(t,e)}function c0(t,e){e===0&&(t.mode&1?(e=ws,ws<<=1,!(ws&130023424)&&(ws=4194304)):e=1);var n=$t();t=Mi(t,e),t!==null&&(cs(t,e,n),ln(t,n))}function Ty(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),c0(t,n)}function wy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(le(314))}i!==null&&i.delete(e),c0(t,n)}var d0;d0=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||on.current)nn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return nn=!1,fy(t,e,n);nn=!!(t.flags&131072)}else nn=!1,mt&&e.flags&1048576&&mv(e,zl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;pl(t,e),t=e.pendingProps;var r=Ua(e,Gt.current);ba(e,n),r=Wf(null,e,i,t,r,n);var a=jf();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,sn(i)?(a=!0,Fl(e)):a=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,kf(e),r.updater=lu,e.stateNode=r,r._reactInternals=e,rd(e,i,t,n),e=sd(null,e,i,!0,a,n)):(e.tag=0,mt&&a&&Df(e),qt(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(pl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Cy(i),t=zn(i,t),r){case 0:e=od(null,e,i,t,n);break e;case 1:e=Tp(null,e,i,t,n);break e;case 11:e=Mp(null,e,i,t,n);break e;case 14:e=Ep(null,e,i,zn(i.type,t),n);break e}throw Error(le(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zn(i,r),od(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zn(i,r),Tp(t,e,i,r,n);case 3:e:{if(Yv(e),t===null)throw Error(le(387));i=e.pendingProps,a=e.memoizedState,r=a.element,Sv(t,e),Vl(e,i,null,n);var o=e.memoizedState;if(i=o.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){r=ka(Error(le(423)),e),e=wp(t,e,i,n,r);break e}else if(i!==r){r=ka(Error(le(424)),e),e=wp(t,e,i,n,r);break e}else for(gn=Yi(e.stateNode.containerInfo.firstChild),vn=e,mt=!0,Bn=null,n=xv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Fa(),i===r){e=Ei(t,e,n);break e}qt(t,e,i,n)}e=e.child}return e;case 5:return Mv(e),t===null&&td(e),i=e.type,r=e.pendingProps,a=t!==null?t.memoizedProps:null,o=r.children,Kc(i,r)?o=null:a!==null&&Kc(i,a)&&(e.flags|=32),Xv(t,e),qt(t,e,o,n),e.child;case 6:return t===null&&td(e),null;case 13:return $v(t,e,n);case 4:return Bf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Oa(e,null,i,n):qt(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zn(i,r),Mp(t,e,i,r,n);case 7:return qt(t,e,e.pendingProps,n),e.child;case 8:return qt(t,e,e.pendingProps.children,n),e.child;case 12:return qt(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,a=e.memoizedProps,o=r.value,ut(kl,i._currentValue),i._currentValue=o,a!==null)if(qn(a.value,o)){if(a.children===r.children&&!on.current){e=Ei(t,e,n);break e}}else for(a=e.child,a!==null&&(a.return=e);a!==null;){var s=a.dependencies;if(s!==null){o=a.child;for(var l=s.firstContext;l!==null;){if(l.context===i){if(a.tag===1){l=vi(-1,n&-n),l.tag=2;var u=a.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}a.lanes|=n,l=a.alternate,l!==null&&(l.lanes|=n),nd(a.return,n,e),s.lanes|=n;break}l=l.next}}else if(a.tag===10)o=a.type===e.type?null:a.child;else if(a.tag===18){if(o=a.return,o===null)throw Error(le(341));o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),nd(o,n,e),o=a.sibling}else o=a.child;if(o!==null)o.return=a;else for(o=a;o!==null;){if(o===e){o=null;break}if(a=o.sibling,a!==null){a.return=o.return,o=a;break}o=o.return}a=o}qt(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ba(e,n),r=Rn(r),i=i(r),e.flags|=1,qt(t,e,i,n),e.child;case 14:return i=e.type,r=zn(i,e.pendingProps),r=zn(i.type,r),Ep(t,e,i,r,n);case 15:return jv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:zn(i,r),pl(t,e),e.tag=1,sn(i)?(t=!0,Fl(e)):t=!1,ba(e,n),Hv(e,i,r),rd(e,i,r,n),sd(null,e,i,!0,t,n);case 19:return Kv(t,e,n);case 22:return qv(t,e,n)}throw Error(le(156,e.tag))};function f0(t,e){return kg(t,e)}function Ay(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Cn(t,e,n,i){return new Ay(t,e,n,i)}function th(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Cy(t){if(typeof t=="function")return th(t)?1:0;if(t!=null){if(t=t.$$typeof,t===yf)return 11;if(t===Sf)return 14}return 2}function Zi(t,e){var n=t.alternate;return n===null?(n=Cn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function vl(t,e,n,i,r,a){var o=2;if(i=t,typeof t=="function")th(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case fa:return Ir(n.children,r,a,e);case xf:o=8,r|=8;break;case bc:return t=Cn(12,n,e,r|2),t.elementType=bc,t.lanes=a,t;case Rc:return t=Cn(13,n,e,r),t.elementType=Rc,t.lanes=a,t;case Pc:return t=Cn(19,n,e,r),t.elementType=Pc,t.lanes=a,t;case Mg:return du(n,r,a,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case yg:o=10;break e;case Sg:o=9;break e;case yf:o=11;break e;case Sf:o=14;break e;case Oi:o=16,i=null;break e}throw Error(le(130,t==null?t:typeof t,""))}return e=Cn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=a,e}function Ir(t,e,n,i){return t=Cn(7,t,i,e),t.lanes=n,t}function du(t,e,n,i){return t=Cn(22,t,i,e),t.elementType=Mg,t.lanes=n,t.stateNode={isHidden:!1},t}function Xu(t,e,n){return t=Cn(6,t,null,e),t.lanes=n,t}function Yu(t,e,n){return e=Cn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function by(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bu(0),this.expirationTimes=bu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function nh(t,e,n,i,r,a,o,s,l){return t=new by(t,e,n,s,l),e===1?(e=1,a===!0&&(e|=8)):e=0,a=Cn(3,null,null,e),t.current=a,a.stateNode=t,a.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},kf(a),t}function Ry(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:da,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function h0(t){if(!t)return rr;t=t._reactInternals;e:{if(Gr(t)!==t||t.tag!==1)throw Error(le(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(sn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(le(171))}if(t.tag===1){var n=t.type;if(sn(n))return hv(t,n,e)}return e}function p0(t,e,n,i,r,a,o,s,l){return t=nh(n,i,!0,t,r,a,o,s,l),t.context=h0(null),n=t.current,i=$t(),r=Qi(n),a=vi(i,r),a.callback=e??null,$i(n,a,r),t.current.lanes=r,cs(t,r,i),ln(t,i),t}function fu(t,e,n,i){var r=e.current,a=$t(),o=Qi(r);return n=h0(n),e.context===null?e.context=n:e.pendingContext=n,e=vi(a,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=$i(r,e,o),t!==null&&(Wn(t,r,o,a),dl(t,r,o)),o}function $l(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Up(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function ih(t,e){Up(t,e),(t=t.alternate)&&Up(t,e)}function Py(){return null}var m0=typeof reportError=="function"?reportError:function(t){console.error(t)};function rh(t){this._internalRoot=t}hu.prototype.render=rh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(le(409));fu(t,e,null,null)};hu.prototype.unmount=rh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;kr(function(){fu(null,t,null,null)}),e[Si]=null}};function hu(t){this._internalRoot=t}hu.prototype.unstable_scheduleHydration=function(t){if(t){var e=qg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ki.length&&e!==0&&e<ki[n].priority;n++);ki.splice(n,0,t),n===0&&Yg(t)}};function ah(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function pu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Fp(){}function Ly(t,e,n,i,r){if(r){if(typeof i=="function"){var a=i;i=function(){var u=$l(o);a.call(u)}}var o=p0(e,i,t,0,null,!1,!1,"",Fp);return t._reactRootContainer=o,t[Si]=o.current,Qo(t.nodeType===8?t.parentNode:t),kr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var s=i;i=function(){var u=$l(l);s.call(u)}}var l=nh(t,0,!1,null,null,!1,!1,"",Fp);return t._reactRootContainer=l,t[Si]=l.current,Qo(t.nodeType===8?t.parentNode:t),kr(function(){fu(e,l,n,i)}),l}function mu(t,e,n,i,r){var a=n._reactRootContainer;if(a){var o=a;if(typeof r=="function"){var s=r;r=function(){var l=$l(o);s.call(l)}}fu(e,o,t,r)}else o=Ly(n,e,t,r,i);return $l(o)}Wg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Eo(e.pendingLanes);n!==0&&(Tf(e,n|1),ln(e,Mt()),!(Ke&6)&&(Ba=Mt()+500,ur()))}break;case 13:kr(function(){var i=Mi(t,1);if(i!==null){var r=$t();Wn(i,t,1,r)}}),ih(t,1)}};wf=function(t){if(t.tag===13){var e=Mi(t,134217728);if(e!==null){var n=$t();Wn(e,t,134217728,n)}ih(t,134217728)}};jg=function(t){if(t.tag===13){var e=Qi(t),n=Mi(t,e);if(n!==null){var i=$t();Wn(n,t,e,i)}ih(t,e)}};qg=function(){return it};Xg=function(t,e){var n=it;try{return it=t,e()}finally{it=n}};Bc=function(t,e,n){switch(e){case"input":if(Nc(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=au(i);if(!r)throw Error(le(90));Tg(i),Nc(i,r)}}}break;case"textarea":Ag(t,n);break;case"select":e=n.value,e!=null&&Ta(t,!!n.multiple,e,!1)}};Ng=Zf;Ig=kr;var Dy={usingClientEntryPoint:!1,Events:[fs,ga,au,Lg,Dg,Zf]},co={findFiberByHostInstance:Cr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ny={bundleType:co.bundleType,version:co.version,rendererPackageName:co.rendererPackageName,rendererConfig:co.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ai.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Og(t),t===null?null:t.stateNode},findFiberByHostInstance:co.findFiberByHostInstance||Py,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Fs=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Fs.isDisabled&&Fs.supportsFiber)try{tu=Fs.inject(Ny),ei=Fs}catch{}}yn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Dy;yn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ah(e))throw Error(le(200));return Ry(t,e,null,n)};yn.createRoot=function(t,e){if(!ah(t))throw Error(le(299));var n=!1,i="",r=m0;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=nh(t,1,!1,null,null,n,!1,i,r),t[Si]=e.current,Qo(t.nodeType===8?t.parentNode:t),new rh(e)};yn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(le(188)):(t=Object.keys(t).join(","),Error(le(268,t)));return t=Og(e),t=t===null?null:t.stateNode,t};yn.flushSync=function(t){return kr(t)};yn.hydrate=function(t,e,n){if(!pu(e))throw Error(le(200));return mu(null,t,e,!0,n)};yn.hydrateRoot=function(t,e,n){if(!ah(t))throw Error(le(405));var i=n!=null&&n.hydratedSources||null,r=!1,a="",o=m0;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=p0(e,null,t,1,n??null,r,!1,a,o),t[Si]=e.current,Qo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new hu(e)};yn.render=function(t,e,n){if(!pu(e))throw Error(le(200));return mu(null,t,e,!1,n)};yn.unmountComponentAtNode=function(t){if(!pu(t))throw Error(le(40));return t._reactRootContainer?(kr(function(){mu(null,null,t,!1,function(){t._reactRootContainer=null,t[Si]=null})}),!0):!1};yn.unstable_batchedUpdates=Zf;yn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!pu(n))throw Error(le(200));if(t==null||t._reactInternals===void 0)throw Error(le(38));return mu(t,e,n,!1,i)};yn.version="18.3.1-next-f1338f8080-20240426";function g0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(g0)}catch(t){console.error(t)}}g0(),gg.exports=yn;var Iy=gg.exports,v0,Op=Iy;v0=Op.createRoot,Op.hydrateRoot;const Uy=[{id:"nunca-he-vapeado",nombre:"Nunca he vapeado",color_estante_referencia:"#91A9E6",temas:[{id:"que-digo-si-me-ofrecen",titulo:"¿Qué digo si me ofrecen?",resumen_previo_propuesto:"Escenas de qué decir cuando ofrecen un vape o vuelven a insistir.",png:"Portadas_DVD/01-nunca-he-vapeado/01-que-digo-si-me-ofrecen.png",estado_visual:"aprobada"},{id:"me-da-curiosidad",titulo:"Me da curiosidad",resumen_previo_propuesto:"Un punto de partida para las dudas que aparecen antes de probar.",png:"Portadas_DVD/01-nunca-he-vapeado/02-me-da-curiosidad.png",estado_visual:"aprobada"},{id:"mis-amigos-vapean",titulo:"Mis amigos vapean, ¿y yo?",resumen_previo_propuesto:"Cómo estar con tu grupo sin tener que hacer lo mismo.",png:"Portadas_DVD/01-nunca-he-vapeado/03-mis-amigos-vapean.png",estado_visual:"aprobada"}]},{id:"he-vapeado-alguna-vez",nombre:"He vapeado alguna vez",color_estante_referencia:"#B29CE2",temas:[{id:"lo-probe-una-vez",titulo:"Probé el vape una vez, ¿y ahora?",resumen_previo_propuesto:"Qué te gustaría hacer después de esa primera vez.",png:"Portadas_DVD/02-he-vapeado-alguna-vez/01-lo-probe-una-vez.png",estado_visual:"propuesta_para_revision"},{id:"me-dan-ganas-en-las-fiestas",titulo:"¿Cómo salgo de fiesta sin volver a vapear?",resumen_previo_propuesto:"Si lo probaste en una salida, piensa qué quieres hacer la próxima vez.",png:"Portadas_DVD/02-he-vapeado-alguna-vez/02-me-dan-ganas-en-las-fiestas.png",estado_visual:"propuesta_para_revision"},{id:"mis-amigos-me-vuelven-a-ofrecer",titulo:"¿Y si mis amigos me vuelven a ofrecer el vape?",resumen_previo_propuesto:"Qué decir si ya lo probaste y no quieres repetirlo.",png:"Portadas_DVD/02-he-vapeado-alguna-vez/03-mis-amigos-me-vuelven-a-ofrecer.png",estado_visual:"propuesta_para_revision"}]},{id:"vapeo-y-quiero-dejarlo",nombre:"Vapeo y quiero dejarlo",color_estante_referencia:"#C894DC",temas:[{id:"quiero-dejarlo-por-donde-empiezo",titulo:"Quiero dejar el vape, ¿por dónde empiezo?",resumen_previo_propuesto:"Una guía para pensar en tu primer paso.",png:"Portadas_DVD/03-vapeo-y-quiero-dejarlo/01-quiero-dejarlo-por-donde-empiezo.png",estado_visual:"propuesta_para_revision"},{id:"que-hago-cuando-me-dan-ganas",titulo:"¿Qué hago cuando me dan ganas de vapear?",resumen_previo_propuesto:"Para esos momentos en que estás intentando dejarlo y te dan ganas de vapear.",png:"Portadas_DVD/03-vapeo-y-quiero-dejarlo/02-que-hago-cuando-me-dan-ganas.png",estado_visual:"propuesta_para_revision"},{id:"a-quien-le-puedo-pedir-apoyo",titulo:"¿Quién me puede ayudar a dejar el vape?",resumen_previo_propuesto:"Cómo elegir a quién contarle y pedirle apoyo para empezar.",png:"Portadas_DVD/03-vapeo-y-quiero-dejarlo/03-a-quien-le-puedo-pedir-apoyo.png",estado_visual:"propuesta_para_revision"}]},{id:"ya-deje-de-vapear",nombre:"Ya dejé de vapear",color_estante_referencia:"#91C9E7",temas:[{id:"y-si-me-vuelven-las-ganas",titulo:"¿Y si me vuelven las ganas de vapear?",resumen_previo_propuesto:"Ya lo dejaste: piensa qué hacer si vuelven las ganas, incluso cuando no hay nadie ofreciendo.",png:"Portadas_DVD/04-ya-deje-de-vapear/01-y-si-me-vuelven-las-ganas.png",estado_visual:"propuesta_para_revision"},{id:"volvi-a-vapear-y-ahora",titulo:"Volví a vapear, ¿y ahora?",resumen_previo_propuesto:"Cómo retomar tu decisión sin castigarte.",png:"Portadas_DVD/04-ya-deje-de-vapear/02-volvi-a-vapear-y-ahora.png",estado_visual:"propuesta_para_revision"},{id:"que-hago-si-me-ofrecen-otra-vez",titulo:"Ya dejé el vape: ¿qué digo si me ofrecen?",resumen_previo_propuesto:"Una respuesta para cuando la presión viene de alguien que te vuelve a ofrecer.",png:"Portadas_DVD/04-ya-deje-de-vapear/03-que-hago-si-me-ofrecen-otra-vez.png",estado_visual:"propuesta_para_revision"}]},{id:"quiero-ayudar-a-alguien",nombre:"Quiero ayudar a alguien",color_estante_referencia:"#DCA3D8",temas:[{id:"como-saco-el-tema",titulo:"¿Cómo hablo del vapeo sin que suene a regaño?",resumen_previo_propuesto:"Si todavía no han hablado del tema: cómo abrir la conversación y escuchar.",png:"Portadas_DVD/05-quiero-ayudar-a-alguien/01-como-saco-el-tema.png",estado_visual:"propuesta_para_revision"},{id:"como-apoyo-si-quiere-dejarlo",titulo:"¿Cómo apoyo a una persona que quiere dejar el vape?",resumen_previo_propuesto:"Si ya quiere dejarlo: cómo acordar qué apoyo sí le sirve, sin vigilarle ni decidir por esa persona.",png:"Portadas_DVD/05-quiero-ayudar-a-alguien/02-como-apoyo-si-quiere-dejarlo.png",estado_visual:"propuesta_para_revision"},{id:"y-si-no-quiere-hablar",titulo:"¿Cuándo conviene buscar ayuda profesional?",resumen_previo_propuesto:"Para distinguir qué puedes hacer como persona cercana y cuándo proponer apoyo adicional.",png:"Portadas_DVD/05-quiero-ayudar-a-alguien/03-y-si-no-quiere-hablar.png",estado_visual:"propuesta_para_revision"}]}],Fy={canales:Uy},Oy=[{clave:"P",titulo:"UNODC y OMS. Estándares internacionales para la prevención del uso de drogas, 2.ª edición actualizada (2018)",url:"https://unodc.org/documents/prevention/UNODC-WHO_2018_prevention_standards_E.pdf"},{clave:"T",titulo:"OMS y UNODC. Estándares internacionales para el tratamiento de trastornos por uso de drogas (2020)",url:"https://unodc.org/documents/drug-prevention-and-treatment/UNODC-WHO_International_Standards_Treatment_Drug_Use_Disorders_April_2020.pdf"},{clave:"K",titulo:"UNODC. Treatnet, volumen B, módulo 3, taller 2: estrategias cognitivo-conductuales",url:"https://www.unodc.org/documents/treatnet/Volume-B/Module-3/Volume_B_Module_3_Workshop_2.pdf"},{clave:"F",titulo:"UNODC. Elementos de terapia familiar para trastornos por uso de sustancias en adolescentes: manual de capacitación",url:"https://www.unodc.org/documents/drug-prevention-and-treatment/Updated_Final_UNFT_to_share.pdf"},{clave:"A",titulo:"UNODC. Creciente variedad de drogas y nuevas sustancias psicoactivas en los productos de vapeo, alerta del 29 de abril de 2025",url:"https://www.unodc.org/LSS/Announcement/Details/069620df-b5f3-4e89-ab96-97dc0fbb6859"}],zy=[{id:"1.1",canal:{numero:"1",nombre:"Nunca he vapeado",slug:"nunca-he-vapeado"},slug:"que-digo-si-me-ofrecen",titulo:"¿Qué digo si me ofrecen?",bajada:"Dos escenas que seguro ya viviste y una frase para cada una.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/01-nunca-he-vapeado/01-que-digo-si-me-ofrecen.png",foto_apertura:{archivo:"fotos/TintaTV-1.1-que-digo-si-me-ofrecen.png",destino:"public/fotos/TintaTV-1.1-que-digo-si-me-ofrecen.png"},bloques:[{tipo:"texto",texto:"Te cuento una escena que seguro conoces. Estás en una reunión, la conversación va bien y de pronto alguien pasa un vape. Cuando llega a ti, viene con frase incluida:"},{tipo:"globo-te",etiqueta:"Te dicen",texto:"«Si todos lo hacen»."},{tipo:"texto",texto:"Y ahí pasa algo curioso: decir que no se siente como bajarse del plan. Como si la respuesta te dejara fuera del grupo."},{tipo:"pregunta",texto:"¿Y de verdad todos lo hacen?"},{tipo:"texto",texto:"Mira bien la escena. Quien te lo ofrece es una persona, y lo que hace una persona no te dice qué piensa el resto. Por eso puedes contestar sin moverte de tu sitio:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«No, gracias. Igual me quedo con ustedes»."},{tipo:"texto",texto:"Corto, amable, y sigues en la conversación."},{tipo:"pregunta",texto:"Peeero a veces insisten"},{tipo:"globo-te",etiqueta:"Te dicen",texto:"«Solo una probadita, no pasa nada»."},{tipo:"texto",texto:"Suena chiquito, casi de mala educación negarse. Aun así, tu respuesta no está en negociación y tampoco necesitas inventarte una excusa. Con esto alcanza:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«No, en serio. Mejor cambiemos de tema»."},{tipo:"pregunta",texto:"¿Y si vuelven a la carga?"},{tipo:"texto",texto:"Lo repites, tal cual. Y si ya te incomoda, cambia tú el tema o acércate a alguien con quien estés a gusto."}],juego:{nombre:"Elige tu frase",mec:"Tarjetas para elegir, en dos rondas.",pasos:[{txt:"Ronda 1. Te pasan el vape. ¿Con cuál te quedas?",ops:["Directa: «No, gracias».","Con compañía: «No, gracias. Igual me quedo con ustedes».","Con plan: «No, gracias. ¿Quién viene a bailar?»"]},{txt:"Ronda 2. Insisten: «Solo una probadita». ¿Qué haces?",ops:["Repito mi frase, tal cual.","«No, en serio. Mejor cambiemos de tema».","Me acerco a alguien con quien estoy a gusto."]},{res:"Las tres valen. Ya tienes tu frase y tu jugada: dila una vez en voz alta."}]},recuerda:"Recuerda: puedes decir que no y seguir en el plan. Las dos cosas caben en la misma noche.",siguiente:"1.2"},{id:"1.2",canal:{numero:"1",nombre:"Nunca he vapeado",slug:"nunca-he-vapeado"},slug:"me-da-curiosidad",titulo:"Me da curiosidad",bajada:"Lo que el empaque no te cuenta y una respuesta para ganar tiempo.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/01-nunca-he-vapeado/02-me-da-curiosidad.png",foto_apertura:{archivo:"fotos/TintaTV-1.2-me-da-curiosidad.png",destino:"public/fotos/TintaTV-1.2-me-da-curiosidad.png"},bloques:[{tipo:"texto",texto:"Te lo acercan en una reunión: huele a fruta, el empaque está lindo y alguien suelta el clásico"},{tipo:"globo-te",etiqueta:"Te dicen",texto:"«no es nada»."},{tipo:"texto",texto:"Y claro que da curiosidad. ¿A quién no?"},{tipo:"pregunta",texto:"¿Por qué se antoja tanto?"},{tipo:"texto",texto:"Porque está hecho para eso. El diseño, los colores, lo que ves en redes y lo fácil que es conseguirlo hacen su trabajo. El detalle es que todo eso habla del empaque. De lo que hay adentro, ni una palabra."},{tipo:"pregunta",texto:"¿Y qué hay adentro?"},{tipo:"texto",texto:"Te cuento de dónde viene. El vape nació como una forma de dar nicotina en vapor, pensado como alternativa al cigarrillo. Con el tiempo le fueron sumando aromas y otras sustancias. Tanto así que UNODC documentó casos, en países de Europa, Asia y Oceanía, de productos de vapeo que traían sustancias distintas de la nicotina. Para colmo, advirtió que pueden venderse o etiquetarse mal, con cantidades que cambian de uno a otro."},{tipo:"pregunta",texto:"¿O sea que todos traen cosas raras?"},{tipo:"texto",texto:"Aquí hay que ser justos: son casos documentados en ciertos países y productos, y de ahí no sale que todos los vapes sean iguales. Lo que sí te deja es una certeza incómoda: mirándolo, oliéndolo o leyendo la etiqueta no puedes saber qué trae el que tienes enfrente."},{tipo:"pregunta",texto:"Entonces, ¿qué hago con la curiosidad?"},{tipo:"texto",texto:"Nada urgente. Si la duda sigue, existe una respuesta que casi nadie usa:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«Paso por ahora»."},{tipo:"texto",texto:"No tienes que probarlo para salir de la duda."}],juego:{nombre:"¿Qué te dice y qué no?",mec:"Arrastra cada tarjeta a una de dos cajas.",pasos:[{txt:"Cajas: «Me dice qué trae adentro» y «No me lo dice». Tarjetas:",ops:["El color","El olor a fruta","El empaque","Que alguien diga «no es nada»","La etiqueta"]},{res:"Todas van a la segunda caja. Incluso la etiqueta: puede estar mal puesta."},{txt:"Ahora elige tu respuesta para ganar tiempo:",ops:["«Paso por ahora».","«Hoy no, gracias»."]}]},recuerda:"Recuerda: «paso por ahora» también es una respuesta completa.",siguiente:"1.3"},{id:"1.3",canal:{numero:"1",nombre:"Nunca he vapeado",slug:"nunca-he-vapeado"},slug:"mis-amigos-vapean",titulo:"Mis amigos vapean, ¿y yo?",bajada:"Cómo seguir siendo del grupo sin tener que hacer lo mismo.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/01-nunca-he-vapeado/03-mis-amigos-vapean.png",foto_apertura:{archivo:"fotos/TintaTV-1.3-mis-amigos-vapean-y-yo.png",destino:"public/fotos/TintaTV-1.3-mis-amigos-vapean-y-yo.png"},bloques:[{tipo:"texto",texto:"En el chat ya están armando el viernes. Tú sabes que alguien va a llevar vape y, seamos sinceros, te da cosa ser quien no lo usa."},{tipo:"pregunta",texto:"¿Voy a ser el raro del grupo?"},{tipo:"texto",texto:"Antes de contestar eso, mira la escena completa. En una reunión, lo que más se nota no siempre es lo que hace todo el mundo. Y de todas formas, no necesitas saber cuántos vapean para decidir qué quieres tú."},{tipo:"pregunta",texto:"¿Y cómo lo manejo cuando esté ahí?"},{tipo:"texto",texto:"Llegando con la decisión tomada. Así, en la reunión solo te toca decirla. Un «yo paso» alcanza y sobra; nadie te va a pedir un ensayo."},{tipo:"pregunta",texto:"¿Y si mejor cambio el plan?"},{tipo:"texto",texto:"Buenísima idea, porque cambiar el plan es más fácil que cambiar de amigos. Propón algo que sí te guste: pedir comida, cine, salir a caminar, un partido, cocinar algo o armar la playlist. También vale juntarte con alguien del mismo grupo con quien hablas sin presión."},{tipo:"texto",texto:"Aunque bueno, puede que el vape aparezca igual. En ese caso te quedas sin usarlo, te mueves un rato con quien no esté en eso o lanzas la siguiente propuesta:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«¿Pedimos algo de comer?»."}],juego:{nombre:"Arma el viernes",mec:"Gira la ruleta de planes o elige uno, y sale el mensaje listo para el chat.",pasos:[{txt:"Elige el plan:",ops:["Pedir comida","Cine","Salir a caminar","Un partido","Cocinar algo","Armar la playlist"]},{txt:"Elige a quién se lo lanzas primero:",ops:["Al grupo entero","A alguien del grupo con quien hablo sin presión"]},{res:"Tu mensaje: «¿Y si el viernes ___?». Botón para copiarlo."}]},recuerda:"Recuerda: quien propone el plan también es parte del grupo.",siguiente:null},{id:"2.1",canal:{numero:"2",nombre:"He vapeado alguna vez",slug:"he-vapeado-alguna-vez"},slug:"lo-probe-una-vez",titulo:"Probé el vape una vez, ¿y ahora?",bajada:"Para entender cómo pasó y decidir con calma qué sigue.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/02-he-vapeado-alguna-vez/01-lo-probe-una-vez.png",foto_apertura:{archivo:"fotos/TintaTV-2.1-probe-el-vape-una-vez-y-ahora.png",destino:"public/fotos/TintaTV-2.1-probe-el-vape-una-vez-y-ahora.png"},bloques:[{tipo:"texto",texto:"Lo probaste. Fue un rato, en una reunión, y al día siguiente sigues dándole vueltas a cómo terminó eso en tu mano. Primero lo primero: haber dicho que sí una vez no te obliga a repetir."},{tipo:"pregunta",texto:"¿Cómo fue que pasó?"},{tipo:"texto",texto:"Rebobina la escena, como cuando devolvías el casete. ¿Dónde estabas? ¿Con quién? ¿Qué había a la mano? ¿En qué momento de la noche fue? ¿Y qué sentías justo antes: curiosidad, nervios, ganas de encajar o cero ganas de discutir?"},{tipo:"texto",texto:"La idea es encontrar una sola cosa de esa escena que quieras manejar distinto, sin buscar culpables."},{tipo:"pregunta",texto:"¿Y la próxima vez?"},{tipo:"texto",texto:"Mejor decidirlo hoy, en frío, que en plena reunión. Tienes varias salidas: no repetir y llevar una respuesta preparada, pensarlo un poco más, contárselo a alguien de confianza o cambiar algo del plan donde pasó. Cuál eliges es cosa tuya."},{tipo:"texto",texto:"Y si decides que no, te va a servir tener una frase lista. De eso va «¿Y si mis amigos me vuelven a ofrecer el vape?».",enlaces:[{texto:"¿Y si mis amigos me vuelven a ofrecer el vape?",episodio:"2.3"}]}],juego:{nombre:"Rebobina",mec:"Una cinta de video con cinco paradas. En cada una tocas una opción.",pasos:[{txt:"Parada 1, dónde:",ops:["En una fiesta","En casa de alguien","En la calle","Otro lugar"]},{txt:"Parada 2, con quién:",ops:["Mi grupo de siempre","Gente que conocí ese día","Una sola persona"]},{txt:"Parada 3, qué había a la mano:",ops:["Me lo pasaron directo","Estaba sobre la mesa","Lo pedí yo"]},{txt:"Parada 4, en qué momento:",ops:["Al llegar","A mitad de la noche","Ya al final"]},{txt:"Parada 5, qué sentía justo antes:",ops:["Curiosidad","Nervios","Ganas de encajar","Pocas ganas de discutir"]},{txt:"Ahora elige UNA parada que quieras manejar distinto y tu salida:",ops:["No repetir y llevar una respuesta","Pensarlo un poco más","Contárselo a alguien","Cambiar algo del plan"]},{res:"Sale tu frase: «La próxima vez que ___, voy a ___»."}]},recuerda:"Recuerda: una vez es un dato. Lo que sigue lo escribes tú.",siguiente:"2.2"},{id:"2.2",canal:{numero:"2",nombre:"He vapeado alguna vez",slug:"he-vapeado-alguna-vez"},slug:"me-dan-ganas-en-las-fiestas",titulo:"¿Cómo salgo de fiesta sin volver a vapear?",bajada:"Un plan de salida con tres piezas: una persona, una frase y un lugar.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/02-he-vapeado-alguna-vez/02-me-dan-ganas-en-las-fiestas.png",foto_apertura:{archivo:"fotos/TintaTV-2.2-como-salgo-de-fiesta-sin-volver-a-vapear.png",destino:"public/fotos/TintaTV-2.2-como-salgo-de-fiesta-sin-volver-a-vapear.png"},bloques:[{tipo:"texto",texto:"La última vez que saliste terminaste con un vape en la mano, sin saber muy bien cómo. Este fin de semana vuelves a salir, y esta vez llevas plan."},{tipo:"pregunta",texto:"¿Qué fue lo que me lo puso tan fácil?"},{tipo:"texto",texto:"Haz memoria de esa noche. ¿Fue en cierto rincón de la fiesta, con cierto grupo, a cierta hora? Ubicarlo te dice exactamente dónde necesitas el plan."},{tipo:"pregunta",texto:"¿Y qué hago antes de salir?"},{tipo:"texto",texto:"Buscar cómplice. Elige a alguien que vaya contigo y dile qué te serviría:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«Si se arma la ronda del vape, ¿nos vamos un rato a bailar?»."},{tipo:"texto",texto:"Con alguien avisado ya no estás improvisando por tu cuenta."},{tipo:"pregunta",texto:"¿Y cuando aparezca?"},{tipo:"texto",texto:"Porque puede aparecer. Ahí sirve una respuesta rápida, mirando a la persona, clara y corta:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«No, gracias»."},{tipo:"texto",texto:"Y sigues en lo tuyo, sin discurso."},{tipo:"texto",texto:"Después, muévete hacia las zonas fáciles de la noche: la pista, la comida, la gente con la que el tema ni sale. No hace falta salirte del plan entero."},{tipo:"texto",texto:"Eso sí: si en algún momento ya no la estás pasando bien, irte temprano también cuenta como plan."}],juego:{nombre:"Tres casillas",mec:"Tres columnas tipo tragamonedas. Eliges una opción en cada una y sale tu plan de la noche.",pasos:[{txt:"Casilla 1, mi cómplice:",ops:["Una amiga o un amigo","Mi pareja","Alguien de mi familia","Quien vaya conmigo"]},{txt:"Casilla 2, mi frase:",ops:["«No, gracias».","«Paso».","«No, gracias. ¿Vamos a bailar?»"]},{txt:"Casilla 3, a dónde me muevo:",ops:["A la pista","A donde está la comida","Con la gente con la que el tema ni sale","A mi casa, temprano"]},{res:"Tarjeta «Mi plan de esta noche» con las tres piezas."}]},recuerda:"Recuerda: salir sigue siendo el plan. El vape no venía en la invitación.",siguiente:"2.3"},{id:"2.3",canal:{numero:"2",nombre:"He vapeado alguna vez",slug:"he-vapeado-alguna-vez"},slug:"mis-amigos-me-vuelven-a-ofrecer",titulo:"¿Y si mis amigos me vuelven a ofrecer el vape?",bajada:"Qué contestar cuando tu grupo ya te vio probar y hoy no quieres.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/02-he-vapeado-alguna-vez/03-mis-amigos-me-vuelven-a-ofrecer.png",foto_apertura:{archivo:"fotos/TintaTV-2.3-y-si-mis-amigos-me-vuelven-a-ofrecer.png",destino:"public/fotos/TintaTV-2.3-y-si-mis-amigos-me-vuelven-a-ofrecer.png"},bloques:[{tipo:"globo-te",etiqueta:"Te dicen",texto:"«Pero si la otra vez sí quisiste»."},{tipo:"texto",texto:"Uf, esa frase. Tiene su lógica y por eso pesa. Pues sí, la otra vez sí. Y hoy puedes decidir otra cosa, sin tener que defender ninguna contradicción."},{tipo:"pregunta",texto:"¿Y qué les digo?"},{tipo:"texto",texto:"Lo que quieres hoy:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«Ya lo probé y no quiero repetir»."},{tipo:"texto",texto:"Para que se entienda a la primera, ayuda decirlo pronto, mirando a la persona, firme y cortito. Sin historia ni excusas largas."},{tipo:"pregunta",texto:"¿Y si digo «otro día»?"},{tipo:"texto",texto:"Ojo ahí. Un «otro día» o un «ahorita no» suenan a invitación para volver a preguntar en diez minutos. Si no quieres repetir, dilo así, completo."},{tipo:"pregunta",texto:"Pero insisten…"},{tipo:"texto",texto:"Entonces repites y cambias de tema, o propones otra cosa:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«Te dije que paso. ¿Vamos por algo de tomar?»."},{tipo:"texto",texto:"Y si ni así respetan tu respuesta, puedes decir que eso no te gusta, cambiarte de grupo un rato o tomar distancia. Convencerlos no es tu trabajo."}],juego:{nombre:"¿Puerta abierta o puerta cerrada?",mec:"Aparece una respuesta y decides si deja la puerta abierta a que insistan o la cierra.",pasos:[{txt:"Respuestas que van saliendo:",ops:["«Otro día». → Abierta","«Ahorita no». → Abierta","«Ya lo probé y no quiero repetir». → Cerrada","«Te dije que paso. ¿Vamos por algo de tomar?» → Cerrada"]},{res:"Quédate con una de las cerradas, o escribe la tuya, y dila una vez en voz alta."}]},recuerda:"Recuerda: probar una vez no firma ningún contrato.",siguiente:null},{id:"3.1",canal:{numero:"3",nombre:"Vapeo y quiero dejarlo",slug:"vapeo-y-quiero-dejarlo"},slug:"quiero-dejarlo-por-donde-empiezo",titulo:"Quiero dejar el vape, ¿por dónde empiezo?",bajada:"Un primer paso pequeño y concreto, sin tener todo resuelto.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/03-vapeo-y-quiero-dejarlo/01-quiero-dejarlo-por-donde-empiezo.png",foto_apertura:{archivo:"fotos/TintaTV-3.1-quiero-dejar-el-vape-por-donde-empiezo.png",destino:"public/fotos/TintaTV-3.1-quiero-dejar-el-vape-por-donde-empiezo.png"},bloques:[{tipo:"texto",texto:"Ya lo decidiste, o casi: quieres dejar el vape. Y enseguida aparece la pregunta del millón: ¿por dónde se empieza? Tranqui, que no hace falta tenerlo todo resuelto para dar el primer paso."},{tipo:"pregunta",texto:"¿Entonces por dónde?"},{tipo:"texto",texto:"Por una escena concreta. Piensa en la última vez que vapeaste: ¿fue después de comer, en una pausa del trabajo, esperando a alguien? Elige un momento que se repita, porque ahí es donde un plan te sirve."},{tipo:"texto",texto:"Y para verlo más claro, haz dos listas cortas: «casi siempre vapeo cuando ___» y «casi nunca vapeo cuando ___». La primera te muestra dónde necesitas plan. La segunda, dónde te conviene pasar más tiempo."},{tipo:"pregunta",texto:"¿Y cómo se ve un plan?"},{tipo:"texto",texto:"Sencillo, de dos piezas. Primero quitas la señal: el vape fuera del escritorio, del bolsillo o de donde siempre lo tienes. Después pones otra cosa en ese hueco: caminar por otro lado, escribirle a alguien antes de la pausa, tener algo distinto que hacer esos minutos."},{tipo:"pregunta",texto:"¿Y si prefiero hablarlo con alguien primero?"},{tipo:"texto",texto:"También es un buen comienzo. Puedes acercarte a un servicio de salud de tu zona o a un profesional, como un médico o un psicólogo. Ese primer paso suele ser una conversación corta para ver opciones: es voluntaria y la decisión sigue siendo tuya. Eso sí, lo que ofrece cada servicio puede variar."},{tipo:"texto",texto:"Y cuando te den ganas, tienes a mano «¿Qué hago cuando me dan ganas de vapear?».",enlaces:[{texto:"¿Qué hago cuando me dan ganas de vapear?",episodio:"3.2"}]}],juego:{nombre:"Dos montones",mec:"Arrastra tarjetas de momentos a dos montones. Aquí no hay respuestas correctas: es tu mapa.",pasos:[{txt:"Montones: «Casi siempre vapeo» y «Casi nunca vapeo». Tarjetas:",ops:["Después de comer","En la pausa del trabajo","Esperando a alguien","En el transporte","Con cierto grupo","Antes de dormir","Haciendo deporte","Con mi familia"]},{txt:"Toma una tarjeta del primer montón y arma su plan. Pieza 1, quito la señal:",ops:["Lo dejo fuera del escritorio","Lo saco del bolsillo","Lo dejo en casa"]},{txt:"Pieza 2, pongo otra cosa:",ops:["Camino por otro lado","Le escribo a alguien antes","Tengo algo distinto que hacer esos minutos"]},{res:"Sale tu frase: «Mañana, cuando ___, en vez de buscar el vape voy a ___»."}]},recuerda:"Recuerda: el primer paso no tiene que ser el más grande.",siguiente:"3.2"},{id:"3.2",canal:{numero:"3",nombre:"Vapeo y quiero dejarlo",slug:"vapeo-y-quiero-dejarlo"},slug:"que-hago-cuando-me-dan-ganas",titulo:"¿Qué hago cuando me dan ganas de vapear?",bajada:"Para el rato en que el cuerpo pide y tú ya decidiste.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/03-vapeo-y-quiero-dejarlo/02-que-hago-cuando-me-dan-ganas.png",foto_apertura:{archivo:"fotos/TintaTV-3.2-que-hago-cuando-me-dan-ganas.png",destino:"public/fotos/TintaTV-3.2-que-hago-cuando-me-dan-ganas.png"},bloques:[{tipo:"texto",texto:"Saliste de una reunión eterna y, antes de darte cuenta, tu mano ya está buscando el vape en el bolsillo. Ni lo pensaste."},{tipo:"pregunta",texto:"¿Qué me está pasando?"},{tipo:"texto",texto:"Te dieron ganas, así de simple. Son un deseo intenso que se siente urgentísimo, mezcla de pensamientos y sensaciones. A unas personas les llega por el cuerpo; a otras, como una idea que no se calla."},{tipo:"texto",texto:"Y aquí viene la trampa: creer que, si ya empezaron las ganas, vas a terminar vapeando sí o sí. Pues no. Tener ganas y vapear son dos momentos distintos, y en el medio cabe bastante."},{tipo:"pregunta",texto:"¿Y qué hago en ese medio?"},{tipo:"texto",texto:"Cambiar lo que estás haciendo. Lo primero es aplazar: no tienes que resolverlo en este segundo, así que déjalo para después y ocúpate en otra cosa. Mientras tanto, muévete: camina, pon música, cocina algo, lee, dibuja. Respira hondo y tómate un vaso de agua. O escríbele a alguien:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«Me dieron ganas. ¿Hablamos un rato?»."},{tipo:"texto",texto:"Y ten anotadas tus razones para dejarlo, para leerlas justo ahí."},{tipo:"texto",texto:"Ninguna es mágica, para sorpresa de nadie. Sirven para tener algo concreto que hacer mientras decides."},{tipo:"pregunta",texto:"¿Y por qué me dieron justo ahora?"},{tipo:"texto",texto:"Buena pregunta para después. A veces lo que las despierta está afuera: una persona, un lugar, un objeto, una hora. Otras veces está adentro: aburrimiento, cansancio, frustración, ansiedad y hasta una alegría. Si guardas esa pista, la próxima pausa parecida te encuentra con una alternativa lista."},{tipo:"texto",texto:"Por cierto, esto no tiene que ser a pulso. Un profesional de salud, como un médico o un psicólogo, puede ayudarte a practicar estas mismas herramientas. Y si ya volviste a vapear, pasa por «Volví a vapear, ¿y ahora?».",enlaces:[{texto:"Volví a vapear, ¿y ahora?",episodio:"4.2"}]}],juego:{nombre:"Arma tu kit",mec:"Una baraja de cartas. Eliges dos: una para hacer por tu cuenta y otra que incluya a alguien.",pasos:[{txt:"Cartas «por mi cuenta»:",ops:["Aplazo la decisión","Camino","Pongo música","Cocino algo","Leo o dibujo","Respiro hondo y tomo agua","Leo mis razones"]},{txt:"Cartas «con alguien»:",ops:["Le escribo: «Me dieron ganas. ¿Hablamos un rato?»","Llamo a quien me apoya","Propongo un plan en ese momento"]},{res:"Tarjeta «Mi kit» con tus dos cartas, lista para captura de pantalla."}]},recuerda:"Recuerda: las ganas avisan. Tú decides qué haces con el aviso.",siguiente:"3.A"},{id:"3.A",canal:{numero:"3",nombre:"Vapeo y quiero dejarlo",slug:"vapeo-y-quiero-dejarlo"},slug:"que-tiene-que-ver-vapear-con-la-ansiedad",titulo:"¿Qué tiene que ver vapear con la ansiedad?",bajada:"Tres cosas que se parecen y conviene mirar por separado.",portada:null,foto_apertura:{archivo:"fotos/TintaTV-3.A-que-tiene-que-ver-vapear-con-la-ansiedad.png",destino:"public/fotos/TintaTV-3.A-que-tiene-que-ver-vapear-con-la-ansiedad.png"},bloques:[{tipo:"texto",texto:"Tuviste un día pesado y te escuchas decir:"},{tipo:"globo-piensas",etiqueta:"Te escuchas decir",texto:"«Voy a vapear para calmarme»."},{tipo:"texto",texto:"Suena lógico. Aun así, vale la pena separar lo que sientes de lo que estás dando por hecho."},{tipo:"pregunta",texto:"¿Qué se me está mezclando?"},{tipo:"texto",texto:"Tres momentos distintos. Lo que ya sentías antes de empezar a vapear. Lo que sientes en los días en que vapeas. Y lo que sientes cuando no puedes vapear o estás intentando dejarlo. Se parecen mucho y conviene mirarlos uno por uno."},{tipo:"pregunta",texto:"Entonces, ¿el vape me da ansiedad o me la quita?"},{tipo:"texto",texto:"Aquí toca ser honestos: con lo que hay, no se puede afirmar ninguna de las dos. Que el malestar aparezca antes, durante o después de vapear describe tu experiencia, pero el orden por sí solo no explica la causa. Además, las fuentes revisadas hablan de consumo de sustancias en general y no permiten sacar una conclusión de causa y efecto específica del vapeo."},{tipo:"pregunta",texto:"¿Y qué sí dicen?"},{tipo:"texto",texto:"Dos cosas, siempre sobre sustancias en general. Que un malestar de salud mental puede haber empezado antes del consumo o después. Y que el consumo puede provocarlo o empeorarlo, y que ese malestar a veces cede al dejarlo y a veces continúa."},{tipo:"texto",texto:"Hay una pista más, y es práctica: la ansiedad puede ser justo lo que despierta las ganas. Por eso ayuda tener otra salida para ese momento, como respirar hondo, moverte o hablar con alguien."},{tipo:"pregunta",texto:"¿Y si me preocupa?"},{tipo:"texto",texto:"Háblalo con un profesional de salud o un psicólogo. No hace falta llegar con una explicación ni haber dejado el vape primero."}],juego:{nombre:"Tres momentos",mec:"Tocas dónde lo notas más. No hay respuestas correctas ni resultado que interprete nada.",pasos:[{txt:"¿Cuándo lo notas sobre todo?",ops:["Desde antes de empezar a vapear","En los días en que vapeo","Cuando no puedo vapear o intento dejarlo","No sabría decir"]},{res:"Sale una frase para llevar a consulta, si te sirve: «Lo que siento es ___ y lo noto sobre todo ___»."}]},recuerda:"Recuerda: tu ansiedad merece atención, con vape o sin vape.",siguiente:"3.3"},{id:"3.3",canal:{numero:"3",nombre:"Vapeo y quiero dejarlo",slug:"vapeo-y-quiero-dejarlo"},slug:"a-quien-le-puedo-pedir-apoyo",titulo:"¿Quién me puede ayudar a dejar el vape?",bajada:"A quién contarle y qué pedirle, con mensaje incluido.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/03-vapeo-y-quiero-dejarlo/03-a-quien-le-puedo-pedir-apoyo.png",foto_apertura:{archivo:"fotos/TintaTV-3.3-quien-me-puede-ayudar-a-dejar-el-vape.png",destino:"public/fotos/TintaTV-3.3-quien-me-puede-ayudar-a-dejar-el-vape.png"},bloques:[{tipo:"texto",texto:"Dejarlo en secreto suena más fácil… hasta que te dan ganas un martes a las once de la noche y no hay a quién escribirle. Por eso este episodio va de sumar a alguien."},{tipo:"pregunta",texto:"¿A quién le cuento?"},{tipo:"texto",texto:"Piensa en alguien que te escucha sin convertir cada conversación en un sermón: una amiga, tu pareja, alguien de tu familia. Mejor si no te va a ofrecer y si con esa persona puedes hablar claro. Y no, no tienes que contárselo a todo el mundo. Con una basta para empezar."},{tipo:"pregunta",texto:"¿Y qué le digo?"},{tipo:"texto",texto:"Algo concreto, porque «apóyame» es muy amplio y nadie sabe qué hacer con eso. Un pedido se entiende mejor cuando dice lo que sí quieres, es corto y queda abierto a conversarlo. Por ejemplo:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«Si te escribo que me dieron ganas, ¿me llamas un rato?»."},{tipo:"texto",texto:"O este:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«No me preguntes todos los días; prefiero contarte yo»."},{tipo:"texto",texto:"O incluso:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«Por un tiempo, ¿puedes no vapear delante de mí?»."},{tipo:"texto",texto:"Lo bueno es que el acuerdo se puede cambiar después."},{tipo:"pregunta",texto:"¿Y si necesito algo más?"},{tipo:"texto",texto:"Puedes preguntar por opciones en un servicio de salud de tu zona o con un profesional, como un médico o un psicólogo. En algunos lugares también hay grupos de apoyo entre personas que pasan por lo mismo, donde se acompaña sin juzgar."}],juego:{nombre:"Arma tu mensaje",mec:"Eliges persona y pedido, y el mensaje se arma solo.",pasos:[{txt:"¿A quién?",ops:["Una amiga o un amigo","Mi pareja","Alguien de mi familia","Otra persona"]},{txt:"¿Qué le pides?",ops:["Que me llame un rato si le escribo que me dieron ganas","Que no me pregunte todos los días; yo le cuento","Que por un tiempo no vapee delante de mí","Que me acompañe a averiguar opciones"]},{res:"Tu mensaje: «Estoy intentando dejar el vape. Lo que me ayudaría de ti es ___». Botón para copiarlo."}]},recuerda:"Recuerda: pedir apoyo también es hacerlo tú.",siguiente:null},{id:"4.1",canal:{numero:"4",nombre:"Ya dejé de vapear",slug:"ya-deje-de-vapear"},slug:"y-si-me-vuelven-las-ganas",titulo:"¿Y si me vuelven las ganas de vapear?",bajada:"Para cuando reaparecen sin que nadie te ofrezca nada.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/04-ya-deje-de-vapear/01-y-si-me-vuelven-las-ganas.png",foto_apertura:{archivo:"fotos/TintaTV-4.1-y-si-me-vuelven-las-ganas.png",destino:"public/fotos/TintaTV-4.1-y-si-me-vuelven-las-ganas.png"},bloques:[{tipo:"texto",texto:"Ya casi ni pensabas en el vape. Y de pronto, un domingo cualquiera, ahí están las ganas otra vez. Antes de asustarte: eso no borra el tiempo que llevas sin usarlo."},{tipo:"pregunta",texto:"¿De dónde salieron?"},{tipo:"texto",texto:"A veces de afuera: volviste al mismo sitio, te cruzaste con alguien, viste uno sobre la mesa o es una fecha especial. A veces de adentro: cansancio, aburrimiento, frustración, ansiedad o una alegría grande. Y a veces no encuentras el motivo, y tampoco pasa nada."},{tipo:"pregunta",texto:"¿Y ahora qué hago?"},{tipo:"texto",texto:"Lo que ya sabes hacer. Cambia de ambiente, haz otra cosa con la gente con la que estás, respira hondo o avísale a quien te acompañó. No hace falta explicar todo para pedir un rato de compañía."},{tipo:"texto",texto:"De paso, sigue sumando planes sin vape a tu semana. Vale retomar algo que dejaste o probar algo nuevo."},{tipo:"texto",texto:"Y por si acaso: si además te ofrecen, mira «Ya dejé el vape: ¿qué digo si me ofrecen?»; si vapeaste, «Volví a vapear, ¿y ahora?».",enlaces:[{texto:"Ya dejé el vape: ¿qué digo si me ofrecen?",episodio:"4.3"},{texto:"Volví a vapear, ¿y ahora?",episodio:"4.2"}]}],juego:{nombre:"¿De afuera o de adentro?",mec:"Clasifica tarjetas en dos lados y luego marca la tuya de hoy.",pasos:[{txt:"De afuera:",ops:["Volver al mismo sitio","Cruzarme con alguien","Ver uno sobre la mesa","Una fecha especial"]},{txt:"De adentro:",ops:["Cansancio","Aburrimiento","Frustración","Ansiedad","Una alegría grande"]},{txt:"Marca cuál fue la de hoy y elige lo primero que vas a probar la próxima vez:",ops:["Cambiar de ambiente","Hacer otra cosa con quien estoy","Respirar hondo","Avisarle a quien me acompañó"]},{res:"Sale tu frase: «Hoy apareció en ___. La próxima vez, lo primero que voy a probar es ___»."}]},recuerda:"Recuerda: que vuelvan las ganas no borra lo que llevas.",siguiente:"4.2"},{id:"4.2",canal:{numero:"4",nombre:"Ya dejé de vapear",slug:"ya-deje-de-vapear"},slug:"volvi-a-vapear-y-ahora",titulo:"Volví a vapear, ¿y ahora?",bajada:"Cómo retomar tu decisión sin castigarte.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/04-ya-deje-de-vapear/02-volvi-a-vapear-y-ahora.png",foto_apertura:{archivo:"fotos/TintaTV-4.2-volvi-a-vapear-y-ahora.png",destino:"public/fotos/TintaTV-4.2-volvi-a-vapear-y-ahora.png"},bloques:[{tipo:"texto",texto:"Volviste a vapear en una reunión y lo primero que pensaste fue: «Ya arruiné todo». Respira. Una vez no borra lo que ya hiciste."},{tipo:"pregunta",texto:"¿Por qué me siento tan mal?"},{tipo:"texto",texto:"Porque después de un tropiezo suelen aparecer frases durísimas:"},{tipo:"globo-piensas",etiqueta:"Te escuchas decir",texto:"«Ya arruiné todo», «No tengo fuerza de voluntad», «¿Para qué sigo?»."},{tipo:"texto",texto:"Son pensamientos de ese momento y se pueden revisar."},{tipo:"pregunta",texto:"¿Entonces no volví a cero?"},{tipo:"texto",texto:"No. Haber vapeado una vez no te devuelve al punto de partida, y los días que llevabas sin vape siguen siendo tuyos. Es como aprender a montar bicicleta: caerse es parte de aprender, y lo que cuenta es volver a subirse."},{tipo:"pregunta",texto:"¿Y qué hago con lo que pasó?"},{tipo:"texto",texto:"Mirarlo sin castigarte. ¿Quién estaba ahí? ¿Lo tenías a mano? ¿Te agarró sin plan? ¿Qué sentías justo antes? Elige un detalle que puedas manejar distinto y ajusta por ahí: avísale a quien ya te apoyaba, cambia algo del próximo plan o busca orientación si sientes que necesitas más ayuda. Y no esperes al lunes."},{tipo:"texto",texto:"Ahora bien, si te pasa varias veces, tampoco significa que intentarlo no sirva. Puede ser el momento de sumar apoyo en un servicio de salud o con un profesional, y siempre se puede volver a pedir ayuda."}],juego:{nombre:"Cambia la cinta",mec:"Suena una frase dura y eliges con cuál la reemplazas.",pasos:[{txt:"Suena: «Ya arruiné todo». La cambio por:",ops:["«Fue una vez. Los días que llevaba siguen siendo míos».","«Me caí de la bici. Me vuelvo a subir»."]},{txt:"Suena: «¿Para qué sigo?». La cambio por:",ops:["«Miro qué pasó y ajusto una cosa».","«Le aviso a quien me apoya y retomo hoy»."]},{txt:"Último paso, elige tu ajuste:",ops:["Cambiar algo del próximo plan","Avisarle a quien ya me apoyaba","Buscar orientación"]},{res:"Sale tu frase: «La próxima vez que esté en ___, voy a cambiar ___»."}]},recuerda:"Recuerda: te caíste de la bici, pero no se te olvidó manejarla.",siguiente:"4.3"},{id:"4.3",canal:{numero:"4",nombre:"Ya dejé de vapear",slug:"ya-deje-de-vapear"},slug:"que-hago-si-me-ofrecen-otra-vez",titulo:"Ya dejé el vape: ¿qué digo si me ofrecen?",bajada:"Una respuesta para el momento y un pedido para que no se repita.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/04-ya-deje-de-vapear/03-que-hago-si-me-ofrecen-otra-vez.png",foto_apertura:{archivo:"fotos/TintaTV-4.3-ya-deje-el-vape-que-digo-si-me-ofrecen.png",destino:"public/fotos/TintaTV-4.3-ya-deje-el-vape-que-digo-si-me-ofrecen.png"},bloques:[{tipo:"texto",texto:"Te ofrecen como si nada, porque te recuerdan con el vape en la mano. Para ellos sigues siendo «quien siempre tenía». Y no, no hace falta contarles todo el proceso."},{tipo:"pregunta",texto:"¿Qué digo entonces?"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«No, ya lo dejé»."},{tipo:"texto",texto:"Punto. Sale mejor pronto, mirando a la persona, firme y corto. No estás pidiendo permiso ni tienes que convencer a nadie."},{tipo:"pregunta",texto:"¿Y si me siguen ofreciendo?"},{tipo:"texto",texto:"Ahí sumas un pedido, dicho en concreto:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«En serio, te agradecería que no me ofrecieras más»."},{tipo:"texto",texto:"Y si quieres seguir en el plan, propón otra cosa:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«¿Pedimos algo de comer?»."},{tipo:"pregunta",texto:"¿Tengo que pasar por esto cada vez?"},{tipo:"texto",texto:"Para nada. Con tu gente cercana puedes decirlo antes del próximo plan, y así no improvisas el límite cada vez. Y si alguien igual no lo respeta, puedes decirle que eso no te gusta y tomar distancia un rato."}],juego:{nombre:"Ensayo general",mec:"Un chat simulado. Te escriben y eliges qué contestar.",pasos:[{txt:"Te escriben: «¿Tienes tu vape?». Contestas:",ops:["«No, ya lo dejé».","«Ya no vapeo».","«No, ya lo dejé. ¿Pedimos algo de comer?»"]},{txt:"Insisten: «Anda, una no hace nada». Contestas:",ops:["«En serio, te agradecería que no me ofrecieras más».","«No. ¿Y si hacemos otra cosa?»","Dejo el chat un rato."]},{res:"Ensayo terminado. Ya tienes tus dos frases: la respuesta y el pedido."}]},recuerda:"Recuerda: «ya lo dejé» es una respuesta completa.",siguiente:null},{id:"5.1",canal:{numero:"5",nombre:"Quiero ayudar a alguien",slug:"quiero-ayudar-a-alguien"},slug:"como-saco-el-tema",titulo:"¿Cómo hablo del vapeo sin que suene a regaño?",bajada:"Cómo abrir la conversación y escuchar, cuando la otra persona todavía no ha decidido nada.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/05-quiero-ayudar-a-alguien/01-como-saco-el-tema.png",foto_apertura:{archivo:"fotos/TintaTV-5.1-como-hablo-del-vapeo-sin-regano.png",destino:"public/fotos/TintaTV-5.1-como-hablo-del-vapeo-sin-regano.png"},bloques:[{tipo:"texto",texto:"Ya vas por el segundo consejo y todavía no sabes qué piensa la otra persona. Y por su cara, tampoco parece que vaya a contártelo. Antes de seguir, cambia de método."},{tipo:"pregunta",texto:"¿Y por dónde empiezo?"},{tipo:"texto",texto:"Por una pregunta de verdad, de esas que no traen la respuesta incluida:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«¿Qué te gusta del vape? ¿Hay algo que no te guste?»."},{tipo:"pregunta",texto:"¿Y después de preguntar?"},{tipo:"texto",texto:"Viene lo difícil: escuchar. Va en tres tiempos. Primero repites con tus palabras lo que oíste, incluido lo que sintió. Después preguntas si lo entendiste bien. Y solo entonces dices lo que piensas tú. Lo mejor es que puedes entender a alguien sin estar de acuerdo."},{tipo:"pregunta",texto:"¿Y si se pone a la defensiva?"},{tipo:"texto",texto:"Evita el choque de frente. Mantén la calma y el respeto, muéstrale que entiendes su punto y pregúntale qué le parecería hacer. Al final, tú acompañas y opinas si te lo piden; la decisión es suya."},{tipo:"pregunta",texto:"¿Y si no quiere hablar?"},{tipo:"texto",texto:"No tienes que resolverlo hoy."},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«Está bien. Si otro día quieres hablar, aquí estoy»."},{tipo:"texto",texto:"Mientras tanto, sigan haciendo planes que disfruten, sin convertir cada encuentro en esta conversación."}],juego:{nombre:"Ordena la escucha",mec:"Dos rondas: primero ordenas tres tarjetas, luego separas preguntas de sermones.",pasos:[{txt:"Ronda 1. Pon en orden:",ops:["Digo lo que pienso yo","Repito con mis palabras lo que oí","Pregunto si lo entendí bien"]},{res:"Orden: repito lo que oí → pregunto si entendí → digo lo que pienso."},{txt:"Ronda 2. ¿Pregunta o sermón?",ops:["«¿Qué te gusta del vape?» → Pregunta","«Deberías dejarlo ya». → Sermón","«¿Hay algo que no te guste?» → Pregunta","«Ya te lo he dicho mil veces». → Sermón"]}]},recuerda:"Recuerda: escuchar primero, opinar después.",siguiente:"5.2"},{id:"5.2",canal:{numero:"5",nombre:"Quiero ayudar a alguien",slug:"quiero-ayudar-a-alguien"},slug:"como-apoyo-si-quiere-dejarlo",titulo:"¿Cómo apoyo a una persona que quiere dejar el vape?",bajada:"Cómo acompañar a quien ya decidió dejarlo, sin volverte su inspector.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/05-quiero-ayudar-a-alguien/02-como-apoyo-si-quiere-dejarlo.png",foto_apertura:{archivo:"fotos/TintaTV-5.2-como-apoyo-a-quien-quiere-dejarlo.png",destino:"public/fotos/TintaTV-5.2-como-apoyo-a-quien-quiere-dejarlo.png"},bloques:[{tipo:"texto",texto:"Tu hermana, tu pareja o un amigo te lo suelta en medio de un almuerzo:"},{tipo:"globo-te",etiqueta:"Te dicen",texto:"«Quiero dejar el vape»."},{tipo:"texto",texto:"Tu cabeza ya va por el tercer consejo y el segundo video para mandarle. Frena ahí y pregunta primero:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«¿Qué te serviría de mí?»."},{tipo:"pregunta",texto:"¿Por qué preguntar en vez de aconsejar?"},{tipo:"texto",texto:"Porque a nadie se le puede obligar a dejarlo, y quien lo intenta puede cambiar de idea. Tu papel se parece al de copiloto: acompañas la ruta, pero el volante lo lleva la otra persona."},{tipo:"pregunta",texto:"¿Y cómo ayudo entonces?"},{tipo:"texto",texto:"Poniéndose de acuerdo. Ofrece opciones y deja que escoja: tal vez quiere que le escribas, tal vez prefiere avisarte. Puedes ofrecer compañía, no vapear delante de esa persona o cambiar de plan si te lo pide."},{tipo:"texto",texto:"En el día a día suma preguntar qué necesita, estar disponible, proponer planes que disfruten y donde no se vapea, y decirle lo que va logrando. En cambio, resta vigilar, llevar la cuenta, sermonear, meter miedo o quitarle el vape."},{tipo:"pregunta",texto:"¿Y si vuelve a vapear?"},{tipo:"texto",texto:"Puede pasar en el camino. Antes de opinar, pregúntale cómo quiere que estés ahí, porque la decisión y el ritmo siguen siendo suyos."},{tipo:"texto",texto:"Eso sí, tu parte tiene un límite. Si te pide más ayuda de la que puedes dar, busquen juntos opciones en un servicio de salud de su zona. Para ese paso está «¿Cuándo conviene buscar ayuda profesional?».",enlaces:[{texto:"¿Cuándo conviene buscar ayuda profesional?",episodio:"5.3"}]}],juego:{nombre:"¿Suma o resta?",mec:"Deslizas cada tarjeta a un lado u otro, y al final armas el acuerdo.",pasos:[{txt:"Tarjetas:",ops:["Preguntar qué necesita → Suma","Llevar la cuenta de cuántas veces vapeó → Resta","Proponer un plan donde no se vapea → Suma","Revisar sus cosas → Resta","Decirle lo que va logrando → Suma","Sermonear → Resta","Estar disponible → Suma","Quitarle el vape → Resta"]},{txt:"El acuerdo, para llenarlo con la otra persona. ¿Cómo quieres que esté?",ops:["Pregúntame cómo voy","Yo te aviso"]},{txt:"Y si te digo que tengo ganas:",ops:["Distráeme","Acompáñame a caminar","Dame un rato"]}]},recuerda:"Recuerda: pregunta, escucha y quédate cerca.",siguiente:"5.3"},{id:"5.3",canal:{numero:"5",nombre:"Quiero ayudar a alguien",slug:"quiero-ayudar-a-alguien"},slug:"y-si-no-quiere-hablar",titulo:"¿Cuándo conviene buscar ayuda profesional?",bajada:"Cómo proponer ayuda externa sin imponerla.",portada:"02 Web interactiva/TintaTV_Kit_Portadas/Portadas_DVD/05-quiero-ayudar-a-alguien/03-y-si-no-quiere-hablar.png",foto_apertura:{archivo:"fotos/TintaTV-5.3-cuando-buscar-ayuda-profesional.png",destino:"public/fotos/TintaTV-5.3-cuando-buscar-ayuda-profesional.png"},bloques:[{tipo:"texto",texto:"Quieres acompañar y ya no sabes qué más decir. Escuchas, estás ahí, y aun así sientes que esto les queda grande a los dos. La buena noticia: puedes proponer buscar orientación sin esperar un diagnóstico y sin decidir por la otra persona."},{tipo:"pregunta",texto:"¿Y qué haría un profesional?"},{tipo:"texto",texto:"Nada raro. Suele empezar con una conversación corta para ordenar la situación y ver opciones, con trato respetuoso y herramientas para practicar. Es voluntario. Eso sí: lo que ofrece cada servicio puede variar."},{tipo:"pregunta",texto:"¿Cómo se lo propongo?"},{tipo:"texto",texto:"En concreto y sin presión:"},{tipo:"globo-tu",etiqueta:"Tú puedes decir",texto:"«Si quieres, te acompaño a averiguar qué opciones hay»."},{tipo:"texto",texto:"Pueden empezar preguntando en un servicio de salud de su zona, con un médico o con un psicólogo. En algunos lugares también hay grupos de apoyo entre personas que pasan por lo mismo."},{tipo:"pregunta",texto:"¿Y si no quiere saber nada de eso?"},{tipo:"texto",texto:"Deja la puerta abierta y pide orientación para ti. Hay formas de trabajar con la familia y las personas cercanas aunque la otra persona todavía no quiera ayuda."}],juego:{nombre:"Elige cómo decirlo",mec:"Tres formas de proponerlo. Eliges la que suena a ti.",pasos:[{txt:"¿Cómo se lo propones?",ops:["«Si quieres, te acompaño a averiguar qué opciones hay».","«¿Busco yo la información y te la paso?»","«Cuando quieras, lo vemos juntos»."]},{txt:"Y si te dice que no:",ops:["«Está bien. La puerta queda abierta».","Pido orientación para mí sobre cómo acompañar."]}]},recuerda:"Recuerda: proponer ayuda también es acompañar.",siguiente:null}],ky={fuentes:Oy,episodios:zy},_0=ky,gu=_0.episodios.map(({apoyo_interno:t,...e})=>e),By=_0.fuentes,x0=t=>gu.find(e=>e.id===t),Vy=(t,e)=>gu.find(n=>n.canal.slug===t&&n.slug===e),Hy=t=>t.foto_apertura.destino.replace(/^public\//,"").replace(/\.png$/i,".jpg"),Gy={"1.1":"En una reunión en casa, una chica sonríe y levanta la mano para decir que no, sin dejar de estar con sus amigos.","1.2":"En una fiesta, alguien le ofrece un vape a un chico, que lo mira con una ceja levantada y las manos en los bolsillos.","1.3":"Un viernes en la sala, una chica de pie propone el plan con una caja de pizza y una película, y sus amigos la celebran.","2.1":"La mañana después de una fiesta, un chico sentado en su cama apunta el control a la tele, como si rebobinara la noche.","2.2":"Dos amigas se arreglan frente al espejo para salir y chocan las manos, cómplices.","2.3":"En una cafetería, un amigo le ofrece un vape a un chico, que sonríe tranquilo y levanta la mano para decir que no.","3.1":"En la pausa del trabajo, una chica guarda el vape en un cajón y escribe un plan en una libreta.","3.2":"Después de una reunión, un chico se detiene en un pasillo, cierra los ojos y respira hondo con un vaso de agua en la mano.","3.A":"Al final de un día pesado, una chica sentada en su cama sostiene una taza caliente con las dos manos, pensativa.","3.3":"Sentada en el mesón de la cocina, una chica habla por un teléfono de cable y pide apoyo, con media sonrisa de alivio.","4.1":"Un domingo por la tarde, un chico junto a la ventana de la sala se queda pensativo, sorprendido por una idea.","4.2":"En una calle soleada, una chica levanta su bicicleta del suelo, con la rodilla raspada y una sonrisa decidida.","4.3":"En una fiesta, un chico se lleva la mano al pecho para decir que no al vape que le ofrecen y señala la mesa de la comida.","5.1":"Dos amigos sentados en las gradas de un parque: uno habla y el otro escucha con atención.","5.2":"Dos hermanos almuerzan en la cocina; el mayor se inclina y le pregunta al otro qué necesita.","5.3":"Dos amigas caminan juntas hacia un centro de salud del barrio; una apoya la mano en el hombro de la otra."};function Wy(t){const e=t.replace(/^Recuerda:\s*/,""),n=e.match(/^(.+?[.!?])(\s+)(.+)$/),i=n?n[1]:e,r=n?n[3]:"";return{principal:jy(i),resto:r}}function jy(t){const e=t.search(/\p{L}/u);return e<0?t:t.slice(0,e)+t[e].toLocaleUpperCase("es")+t.slice(e+1)}function qy(t){const e=t.bloques.filter(i=>i.tipo==="globo-te").length,n=[];return e>1&&n.push(`${e} escenas`),n.push("1 juego","1 frase para llevar"),n}function Xy(t){const e=[];for(const n of t)(n.tipo==="pregunta"||e.length===0)&&e.push([]),e[e.length-1].push(n);return e}const Oo=Fy,Yy=t=>`assets/${t.png.replace(/^Portadas_DVD\//,"portadas/")}`,$u=gu.find(t=>t.id==="3.A"),fo={id:$u.slug,canalId:$u.canal.slug,titulo:$u.titulo,despuesDe:"que-hago-cuando-me-dan-ganas",portada:"assets/portadas/03-vapeo-y-quiero-dejarlo/02a-que-tiene-que-ver-vapear-con-la-ansiedad.png"},xd={"nunca-he-vapeado":"assets/menu/ch01.jpg","he-vapeado-alguna-vez":"assets/menu/ch02.jpg","vapeo-y-quiero-dejarlo":"assets/menu/ch03.jpg","ya-deje-de-vapear":"assets/menu/ch04.jpg","quiero-ayudar-a-alguien":"assets/menu/ch05.jpg"};function y0(t){return Oo.canales.find(e=>e.id===t)}function zp(t){const e=y0(t);if(!e)return[];const n=e.temas.map(i=>({id:i.id,titulo:i.titulo,portada:Yy(i)}));if(t===fo.canalId){const i=n.findIndex(r=>r.id===fo.despuesDe)+1;n.splice(i,0,{id:fo.id,titulo:fo.titulo,portada:fo.portada})}return n}function $y(t){return gu.find(e=>e.slug===t)?.titulo}const Ji={desdeEstante:!1,desdeTunel:!1};function kp(t){const e=t.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);return e[0]==="menu"?{vista:"menu"}:e[0]==="canal"&&e[1]?e[2]==="tema"&&e[3]?{vista:"canal",canal:e[1],tema:e[3]}:{vista:"canal",canal:e[1]}:{vista:"inicio"}}function er(t){return t.vista==="menu"?"#/menu":t.vista==="canal"?`#/canal/${encodeURIComponent(t.canal)}${t.tema?`/tema/${encodeURIComponent(t.tema)}`:""}`:"#/"}function oh(t,e={}){const n=window.location.pathname+window.location.search+er(t);e.reemplazar?(history.replaceState(null,"",n),window.dispatchEvent(new HashChangeEvent("hashchange"))):window.location.hash=er(t).slice(1)}function Ky(){const[t,e]=de.useState(()=>kp(window.location.hash));return de.useEffect(()=>{const n=()=>e(kp(window.location.hash));return window.addEventListener("hashchange",n),n(),()=>window.removeEventListener("hashchange",n)},[]),t}function Qy(){const t="(prefers-reduced-motion: reduce)",[e,n]=de.useState(()=>window.matchMedia?.(t).matches??!1);return de.useEffect(()=>{const i=window.matchMedia(t),r=()=>n(i.matches);return i.addEventListener("change",r),()=>i.removeEventListener("change",r)},[]),e}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sh="170",Zy=0,Bp=1,Jy=2,S0=1,eS=2,ci=3,ar=0,un=1,hi=2,tr=0,Pa=1,Vp=2,Hp=3,Gp=4,tS=5,wr=100,nS=101,iS=102,rS=103,aS=104,oS=200,sS=201,lS=202,uS=203,yd=204,Sd=205,cS=206,dS=207,fS=208,hS=209,pS=210,mS=211,gS=212,vS=213,_S=214,Md=0,Ed=1,Td=2,Va=3,wd=4,Ad=5,Cd=6,bd=7,M0=0,xS=1,yS=2,nr=0,SS=1,MS=2,ES=3,E0=4,TS=5,wS=6,AS=7,T0=300,Ha=301,Ga=302,Rd=303,Pd=304,vu=306,Kl=1e3,Pr=1001,Ld=1002,_n=1003,CS=1004,Os=1005,Zn=1006,Ku=1007,Lr=1008,Ti=1009,w0=1010,A0=1011,os=1012,lh=1013,Br=1014,Jn=1015,ps=1016,uh=1017,ch=1018,Wa=1020,C0=35902,b0=1021,R0=1022,Hn=1023,P0=1024,L0=1025,La=1026,ja=1027,dh=1028,fh=1029,D0=1030,hh=1031,ph=1033,_l=33776,xl=33777,yl=33778,Sl=33779,Dd=35840,Nd=35841,Id=35842,Ud=35843,Fd=36196,Od=37492,zd=37496,kd=37808,Bd=37809,Vd=37810,Hd=37811,Gd=37812,Wd=37813,jd=37814,qd=37815,Xd=37816,Yd=37817,$d=37818,Kd=37819,Qd=37820,Zd=37821,Ml=36492,Jd=36494,ef=36495,N0=36283,tf=36284,nf=36285,rf=36286,bS=3200,RS=3201,I0=0,PS=1,Vi="",mn="srgb",Ka="srgb-linear",_u="linear",at="srgb",$r=7680,Wp=519,LS=512,DS=513,NS=514,U0=515,IS=516,US=517,FS=518,OS=519,jp=35044,qp="300 es",gi=2e3,Ql=2001;class Qa{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const a=r.indexOf(n);a!==-1&&r.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let a=0,o=r.length;a<o;a++)r[a].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xp=1234567;const zo=Math.PI/180,ss=180/Math.PI;function Za(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[t&255]+kt[t>>8&255]+kt[t>>16&255]+kt[t>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[n&63|128]+kt[n>>8&255]+"-"+kt[n>>16&255]+kt[n>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Xt(t,e,n){return Math.max(e,Math.min(n,t))}function mh(t,e){return(t%e+e)%e}function zS(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function kS(t,e,n){return t!==e?(n-t)/(e-t):0}function ko(t,e,n){return(1-n)*t+n*e}function BS(t,e,n,i){return ko(t,e,1-Math.exp(-n*i))}function VS(t,e=1){return e-Math.abs(mh(t,e*2)-e)}function HS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function GS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function WS(t,e){return t+Math.floor(Math.random()*(e-t+1))}function jS(t,e){return t+Math.random()*(e-t)}function qS(t){return t*(.5-Math.random())}function XS(t){t!==void 0&&(Xp=t);let e=Xp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function YS(t){return t*zo}function $S(t){return t*ss}function KS(t){return(t&t-1)===0&&t!==0}function QS(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function ZS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function JS(t,e,n,i,r){const a=Math.cos,o=Math.sin,s=a(n/2),l=o(n/2),u=a((e+i)/2),d=o((e+i)/2),f=a((e-i)/2),h=o((e-i)/2),p=a((i-e)/2),v=o((i-e)/2);switch(r){case"XYX":t.set(s*d,l*f,l*h,s*u);break;case"YZY":t.set(l*h,s*d,l*f,s*u);break;case"ZXZ":t.set(l*f,l*h,s*d,s*u);break;case"XZX":t.set(s*d,l*v,l*p,s*u);break;case"YXY":t.set(l*p,s*d,l*v,s*u);break;case"ZYZ":t.set(l*v,l*p,s*d,s*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ca(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Wt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const eM={DEG2RAD:zo,RAD2DEG:ss,generateUUID:Za,clamp:Xt,euclideanModulo:mh,mapLinear:zS,inverseLerp:kS,lerp:ko,damp:BS,pingpong:VS,smoothstep:HS,smootherstep:GS,randInt:WS,randFloat:jS,randFloatSpread:qS,seededRandom:XS,degToRad:YS,radToDeg:$S,isPowerOfTwo:KS,ceilPowerOfTwo:QS,floorPowerOfTwo:ZS,setQuaternionFromProperEuler:JS,normalize:Wt,denormalize:ca};class Je{constructor(e=0,n=0){Je.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),a=this.x-e.x,o=this.y-e.y;return this.x=a*i-o*r+e.x,this.y=a*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ve{constructor(e,n,i,r,a,o,s,l,u){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,o,s,l,u)}set(e,n,i,r,a,o,s,l,u){const d=this.elements;return d[0]=e,d[1]=r,d[2]=s,d[3]=n,d[4]=a,d[5]=l,d[6]=i,d[7]=o,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,a=this.elements,o=i[0],s=i[3],l=i[6],u=i[1],d=i[4],f=i[7],h=i[2],p=i[5],v=i[8],x=r[0],m=r[3],c=r[6],g=r[1],_=r[4],y=r[7],L=r[2],b=r[5],w=r[8];return a[0]=o*x+s*g+l*L,a[3]=o*m+s*_+l*b,a[6]=o*c+s*y+l*w,a[1]=u*x+d*g+f*L,a[4]=u*m+d*_+f*b,a[7]=u*c+d*y+f*w,a[2]=h*x+p*g+v*L,a[5]=h*m+p*_+v*b,a[8]=h*c+p*y+v*w,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],o=e[4],s=e[5],l=e[6],u=e[7],d=e[8];return n*o*d-n*s*u-i*a*d+i*s*l+r*a*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],o=e[4],s=e[5],l=e[6],u=e[7],d=e[8],f=d*o-s*u,h=s*l-d*a,p=u*a-o*l,v=n*f+i*h+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return e[0]=f*x,e[1]=(r*u-d*i)*x,e[2]=(s*i-r*o)*x,e[3]=h*x,e[4]=(d*n-r*l)*x,e[5]=(r*a-s*n)*x,e[6]=p*x,e[7]=(i*l-u*n)*x,e[8]=(o*n-i*a)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,a,o,s){const l=Math.cos(a),u=Math.sin(a);return this.set(i*l,i*u,-i*(l*o+u*s)+o+e,-r*u,r*l,-r*(-u*o+l*s)+s+n,0,0,1),this}scale(e,n){return this.premultiply(Qu.makeScale(e,n)),this}rotate(e){return this.premultiply(Qu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Qu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qu=new Ve;function F0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Zl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function tM(){const t=Zl("canvas");return t.style.display="block",t}const Yp={};function wo(t){t in Yp||(Yp[t]=!0,console.warn(t))}function nM(t,e,n){return new Promise(function(i,r){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}function iM(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rM(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const $e={enabled:!0,workingColorSpace:Ka,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===at&&(t.r=_i(t.r),t.g=_i(t.g),t.b=_i(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===at&&(t.r=Da(t.r),t.g=Da(t.g),t.b=Da(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Vi?_u:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function _i(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Da(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const $p=[.64,.33,.3,.6,.15,.06],Kp=[.2126,.7152,.0722],Qp=[.3127,.329],Zp=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e.define({[Ka]:{primaries:$p,whitePoint:Qp,transfer:_u,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:Kp,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:$p,whitePoint:Qp,transfer:at,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:Kp,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}});let Kr;class aM{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Kr===void 0&&(Kr=Zl("canvas")),Kr.width=e.width,Kr.height=e.height;const i=Kr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Kr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Zl("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let o=0;o<a.length;o++)a[o]=_i(a[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(_i(n[i]/255)*255):n[i]=_i(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let oM=0;class O0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let o=0,s=r.length;o<s;o++)r[o].isDataTexture?a.push(Zu(r[o].image)):a.push(Zu(r[o]))}else a=Zu(r);i.url=a}return n||(e.images[this.uuid]=i),i}}function Zu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?aM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sM=0;class Ht extends Qa{constructor(e=Ht.DEFAULT_IMAGE,n=Ht.DEFAULT_MAPPING,i=Pr,r=Pr,a=Zn,o=Lr,s=Hn,l=Ti,u=Ht.DEFAULT_ANISOTROPY,d=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sM++}),this.uuid=Za(),this.name="",this.source=new O0(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==T0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kl:e.x=e.x-Math.floor(e.x);break;case Pr:e.x=e.x<0?0:1;break;case Ld:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kl:e.y=e.y-Math.floor(e.y);break;case Pr:e.y=e.y<0?0:1;break;case Ld:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=T0;Ht.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,n=0,i=0,r=1){ot.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,a=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*a,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*a,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*a,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,a;const l=e.elements,u=l[0],d=l[4],f=l[8],h=l[1],p=l[5],v=l[9],x=l[2],m=l[6],c=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+x)<.1&&Math.abs(v+m)<.1&&Math.abs(u+p+c-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(u+1)/2,y=(p+1)/2,L=(c+1)/2,b=(d+h)/4,w=(f+x)/4,R=(v+m)/4;return _>y&&_>L?_<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(_),r=b/i,a=w/i):y>L?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),i=b/r,a=R/r):L<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(L),i=w/a,r=R/a),this.set(i,r,a,n),this}let g=Math.sqrt((m-v)*(m-v)+(f-x)*(f-x)+(h-d)*(h-d));return Math.abs(g)<.001&&(g=1),this.x=(m-v)/g,this.y=(f-x)/g,this.z=(h-d)/g,this.w=Math.acos((u+p+c-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lM extends Qa{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new ot(0,0,e,n),this.scissorTest=!1,this.viewport=new ot(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Ht(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let s=0;s<o;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new O0(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vr extends lM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class z0 extends Ht{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class uM extends Ht{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,a,o,s){let l=i[r+0],u=i[r+1],d=i[r+2],f=i[r+3];const h=a[o+0],p=a[o+1],v=a[o+2],x=a[o+3];if(s===0){e[n+0]=l,e[n+1]=u,e[n+2]=d,e[n+3]=f;return}if(s===1){e[n+0]=h,e[n+1]=p,e[n+2]=v,e[n+3]=x;return}if(f!==x||l!==h||u!==p||d!==v){let m=1-s;const c=l*h+u*p+d*v+f*x,g=c>=0?1:-1,_=1-c*c;if(_>Number.EPSILON){const L=Math.sqrt(_),b=Math.atan2(L,c*g);m=Math.sin(m*b)/L,s=Math.sin(s*b)/L}const y=s*g;if(l=l*m+h*y,u=u*m+p*y,d=d*m+v*y,f=f*m+x*y,m===1-s){const L=1/Math.sqrt(l*l+u*u+d*d+f*f);l*=L,u*=L,d*=L,f*=L}}e[n]=l,e[n+1]=u,e[n+2]=d,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,a,o){const s=i[r],l=i[r+1],u=i[r+2],d=i[r+3],f=a[o],h=a[o+1],p=a[o+2],v=a[o+3];return e[n]=s*v+d*f+l*p-u*h,e[n+1]=l*v+d*h+u*f-s*p,e[n+2]=u*v+d*p+s*h-l*f,e[n+3]=d*v-s*f-l*h-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,a=e._z,o=e._order,s=Math.cos,l=Math.sin,u=s(i/2),d=s(r/2),f=s(a/2),h=l(i/2),p=l(r/2),v=l(a/2);switch(o){case"XYZ":this._x=h*d*f+u*p*v,this._y=u*p*f-h*d*v,this._z=u*d*v+h*p*f,this._w=u*d*f-h*p*v;break;case"YXZ":this._x=h*d*f+u*p*v,this._y=u*p*f-h*d*v,this._z=u*d*v-h*p*f,this._w=u*d*f+h*p*v;break;case"ZXY":this._x=h*d*f-u*p*v,this._y=u*p*f+h*d*v,this._z=u*d*v+h*p*f,this._w=u*d*f-h*p*v;break;case"ZYX":this._x=h*d*f-u*p*v,this._y=u*p*f+h*d*v,this._z=u*d*v-h*p*f,this._w=u*d*f+h*p*v;break;case"YZX":this._x=h*d*f+u*p*v,this._y=u*p*f+h*d*v,this._z=u*d*v-h*p*f,this._w=u*d*f-h*p*v;break;case"XZY":this._x=h*d*f-u*p*v,this._y=u*p*f-h*d*v,this._z=u*d*v+h*p*f,this._w=u*d*f+h*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],a=n[8],o=n[1],s=n[5],l=n[9],u=n[2],d=n[6],f=n[10],h=i+s+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(a-u)*p,this._z=(o-r)*p}else if(i>s&&i>f){const p=2*Math.sqrt(1+i-s-f);this._w=(d-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(a+u)/p}else if(s>f){const p=2*Math.sqrt(1+s-i-f);this._w=(a-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+f-i-s);this._w=(o-r)/p,this._x=(a+u)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,a=e._z,o=e._w,s=n._x,l=n._y,u=n._z,d=n._w;return this._x=i*d+o*s+r*u-a*l,this._y=r*d+o*l+a*s-i*u,this._z=a*d+o*u+i*l-r*s,this._w=o*d-i*s-r*l-a*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,a=this._z,o=this._w;let s=o*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=o,this._x=i,this._y=r,this._z=a,this;const l=1-s*s;if(l<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*a+n*this._z,this.normalize(),this}const u=Math.sqrt(l),d=Math.atan2(u,s),f=Math.sin((1-n)*d)/u,h=Math.sin(n*d)/u;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=a*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(n),a*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,n=0,i=0){k.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(em.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(em.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6]*r,this.y=a[1]*n+a[4]*i+a[7]*r,this.z=a[2]*n+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,a=e.elements,o=1/(a[3]*n+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*r+a[12])*o,this.y=(a[1]*n+a[5]*i+a[9]*r+a[13])*o,this.z=(a[2]*n+a[6]*i+a[10]*r+a[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,a=e.x,o=e.y,s=e.z,l=e.w,u=2*(o*r-s*i),d=2*(s*n-a*r),f=2*(a*i-o*n);return this.x=n+l*u+o*f-s*d,this.y=i+l*d+s*u-a*f,this.z=r+l*f+a*d-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r,this.y=a[1]*n+a[5]*i+a[9]*r,this.z=a[2]*n+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,a=e.z,o=n.x,s=n.y,l=n.z;return this.x=r*l-a*s,this.y=a*o-i*l,this.z=i*s-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ju.copy(this).projectOnVector(e),this.sub(Ju)}reflect(e){return this.sub(Ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ju=new k,em=new Wr;class jr{constructor(e=new k(1/0,1/0,1/0),n=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Un.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Un.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Un.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(n===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,s=a.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(a,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zs.copy(i.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}const r=e.children;for(let a=0,o=r.length;a<o;a++)this.expandByObject(r[a],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),ks.subVectors(this.max,ho),Qr.subVectors(e.a,ho),Zr.subVectors(e.b,ho),Jr.subVectors(e.c,ho),Pi.subVectors(Zr,Qr),Li.subVectors(Jr,Zr),pr.subVectors(Qr,Jr);let n=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-pr.z,pr.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,pr.z,0,-pr.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-pr.y,pr.x,0];return!ec(n,Qr,Zr,Jr,ks)||(n=[1,0,0,0,1,0,0,0,1],!ec(n,Qr,Zr,Jr,ks))?!1:(Bs.crossVectors(Pi,Li),n=[Bs.x,Bs.y,Bs.z],ec(n,Qr,Zr,Jr,ks))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ri=[new k,new k,new k,new k,new k,new k,new k,new k],Un=new k,zs=new jr,Qr=new k,Zr=new k,Jr=new k,Pi=new k,Li=new k,pr=new k,ho=new k,ks=new k,Bs=new k,mr=new k;function ec(t,e,n,i,r){for(let a=0,o=t.length-3;a<=o;a+=3){mr.fromArray(t,a);const s=r.x*Math.abs(mr.x)+r.y*Math.abs(mr.y)+r.z*Math.abs(mr.z),l=e.dot(mr),u=n.dot(mr),d=i.dot(mr);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>s)return!1}return!0}const cM=new jr,po=new k,tc=new k;class ms{constructor(e=new k,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):cM.setFromPoints(e).getCenter(i);let r=0;for(let a=0,o=e.length;a<o;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);const n=po.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(po,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(tc)),this.expandByPoint(po.copy(e.center).sub(tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new k,nc=new k,Vs=new k,Di=new k,ic=new k,Hs=new k,rc=new k;class dM{constructor(e=new k,n=new k(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ai.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,n),ai.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){nc.copy(e).add(n).multiplyScalar(.5),Vs.copy(n).sub(e).normalize(),Di.copy(this.origin).sub(nc);const a=e.distanceTo(n)*.5,o=-this.direction.dot(Vs),s=Di.dot(this.direction),l=-Di.dot(Vs),u=Di.lengthSq(),d=Math.abs(1-o*o);let f,h,p,v;if(d>0)if(f=o*l-s,h=o*s-l,v=a*d,f>=0)if(h>=-v)if(h<=v){const x=1/d;f*=x,h*=x,p=f*(f+o*h+2*s)+h*(o*f+h+2*l)+u}else h=a,f=Math.max(0,-(o*h+s)),p=-f*f+h*(h+2*l)+u;else h=-a,f=Math.max(0,-(o*h+s)),p=-f*f+h*(h+2*l)+u;else h<=-v?(f=Math.max(0,-(-o*a+s)),h=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+h*(h+2*l)+u):h<=v?(f=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+u):(f=Math.max(0,-(o*a+s)),h=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+h*(h+2*l)+u);else h=o>0?-a:a,f=Math.max(0,-(o*h+s)),p=-f*f+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(nc).addScaledVector(Vs,h),p}intersectSphere(e,n){ai.subVectors(e.center,this.origin);const i=ai.dot(this.direction),r=ai.dot(ai)-i*i,a=e.radius*e.radius;if(r>a)return null;const o=Math.sqrt(a-r),s=i-o,l=i+o;return l<0?null:s<0?this.at(l,n):this.at(s,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,a,o,s,l;const u=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),d>=0?(a=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),i>o||a>r||((a>i||isNaN(i))&&(i=a),(o<r||isNaN(r))&&(r=o),f>=0?(s=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(s=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||s>r)||((s>i||i!==i)&&(i=s),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,n,i,r,a){ic.subVectors(n,e),Hs.subVectors(i,e),rc.crossVectors(ic,Hs);let o=this.direction.dot(rc),s;if(o>0){if(r)return null;s=1}else if(o<0)s=-1,o=-o;else return null;Di.subVectors(this.origin,e);const l=s*this.direction.dot(Hs.crossVectors(Di,Hs));if(l<0)return null;const u=s*this.direction.dot(ic.cross(Di));if(u<0||l+u>o)return null;const d=-s*Di.dot(rc);return d<0?null:this.at(d/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,n,i,r,a,o,s,l,u,d,f,h,p,v,x,m){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,o,s,l,u,d,f,h,p,v,x,m)}set(e,n,i,r,a,o,s,l,u,d,f,h,p,v,x,m){const c=this.elements;return c[0]=e,c[4]=n,c[8]=i,c[12]=r,c[1]=a,c[5]=o,c[9]=s,c[13]=l,c[2]=u,c[6]=d,c[10]=f,c[14]=h,c[3]=p,c[7]=v,c[11]=x,c[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/ea.setFromMatrixColumn(e,0).length(),a=1/ea.setFromMatrixColumn(e,1).length(),o=1/ea.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,a=e.z,o=Math.cos(i),s=Math.sin(i),l=Math.cos(r),u=Math.sin(r),d=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const h=o*d,p=o*f,v=s*d,x=s*f;n[0]=l*d,n[4]=-l*f,n[8]=u,n[1]=p+v*u,n[5]=h-x*u,n[9]=-s*l,n[2]=x-h*u,n[6]=v+p*u,n[10]=o*l}else if(e.order==="YXZ"){const h=l*d,p=l*f,v=u*d,x=u*f;n[0]=h+x*s,n[4]=v*s-p,n[8]=o*u,n[1]=o*f,n[5]=o*d,n[9]=-s,n[2]=p*s-v,n[6]=x+h*s,n[10]=o*l}else if(e.order==="ZXY"){const h=l*d,p=l*f,v=u*d,x=u*f;n[0]=h-x*s,n[4]=-o*f,n[8]=v+p*s,n[1]=p+v*s,n[5]=o*d,n[9]=x-h*s,n[2]=-o*u,n[6]=s,n[10]=o*l}else if(e.order==="ZYX"){const h=o*d,p=o*f,v=s*d,x=s*f;n[0]=l*d,n[4]=v*u-p,n[8]=h*u+x,n[1]=l*f,n[5]=x*u+h,n[9]=p*u-v,n[2]=-u,n[6]=s*l,n[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*u,v=s*l,x=s*u;n[0]=l*d,n[4]=x-h*f,n[8]=v*f+p,n[1]=f,n[5]=o*d,n[9]=-s*d,n[2]=-u*d,n[6]=p*f+v,n[10]=h-x*f}else if(e.order==="XZY"){const h=o*l,p=o*u,v=s*l,x=s*u;n[0]=l*d,n[4]=-f,n[8]=u*d,n[1]=h*f+x,n[5]=o*d,n[9]=p*f-v,n[2]=v*f-p,n[6]=s*d,n[10]=x*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fM,e,hM)}lookAt(e,n,i){const r=this.elements;return fn.subVectors(e,n),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ni.crossVectors(i,fn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ni.crossVectors(i,fn)),Ni.normalize(),Gs.crossVectors(fn,Ni),r[0]=Ni.x,r[4]=Gs.x,r[8]=fn.x,r[1]=Ni.y,r[5]=Gs.y,r[9]=fn.y,r[2]=Ni.z,r[6]=Gs.z,r[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,a=this.elements,o=i[0],s=i[4],l=i[8],u=i[12],d=i[1],f=i[5],h=i[9],p=i[13],v=i[2],x=i[6],m=i[10],c=i[14],g=i[3],_=i[7],y=i[11],L=i[15],b=r[0],w=r[4],R=r[8],T=r[12],S=r[1],P=r[5],Y=r[9],O=r[13],Q=r[2],U=r[6],I=r[10],G=r[14],A=r[3],z=r[7],W=r[11],ee=r[15];return a[0]=o*b+s*S+l*Q+u*A,a[4]=o*w+s*P+l*U+u*z,a[8]=o*R+s*Y+l*I+u*W,a[12]=o*T+s*O+l*G+u*ee,a[1]=d*b+f*S+h*Q+p*A,a[5]=d*w+f*P+h*U+p*z,a[9]=d*R+f*Y+h*I+p*W,a[13]=d*T+f*O+h*G+p*ee,a[2]=v*b+x*S+m*Q+c*A,a[6]=v*w+x*P+m*U+c*z,a[10]=v*R+x*Y+m*I+c*W,a[14]=v*T+x*O+m*G+c*ee,a[3]=g*b+_*S+y*Q+L*A,a[7]=g*w+_*P+y*U+L*z,a[11]=g*R+_*Y+y*I+L*W,a[15]=g*T+_*O+y*G+L*ee,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],a=e[12],o=e[1],s=e[5],l=e[9],u=e[13],d=e[2],f=e[6],h=e[10],p=e[14],v=e[3],x=e[7],m=e[11],c=e[15];return v*(+a*l*f-r*u*f-a*s*h+i*u*h+r*s*p-i*l*p)+x*(+n*l*p-n*u*h+a*o*h-r*o*p+r*u*d-a*l*d)+m*(+n*u*f-n*s*p-a*o*f+i*o*p+a*s*d-i*u*d)+c*(-r*s*d-n*l*f+n*s*h+r*o*f-i*o*h+i*l*d)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],o=e[4],s=e[5],l=e[6],u=e[7],d=e[8],f=e[9],h=e[10],p=e[11],v=e[12],x=e[13],m=e[14],c=e[15],g=f*m*u-x*h*u+x*l*p-s*m*p-f*l*c+s*h*c,_=v*h*u-d*m*u-v*l*p+o*m*p+d*l*c-o*h*c,y=d*x*u-v*f*u+v*s*p-o*x*p-d*s*c+o*f*c,L=v*f*l-d*x*l-v*s*h+o*x*h+d*s*m-o*f*m,b=n*g+i*_+r*y+a*L;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=g*w,e[1]=(x*h*a-f*m*a-x*r*p+i*m*p+f*r*c-i*h*c)*w,e[2]=(s*m*a-x*l*a+x*r*u-i*m*u-s*r*c+i*l*c)*w,e[3]=(f*l*a-s*h*a-f*r*u+i*h*u+s*r*p-i*l*p)*w,e[4]=_*w,e[5]=(d*m*a-v*h*a+v*r*p-n*m*p-d*r*c+n*h*c)*w,e[6]=(v*l*a-o*m*a-v*r*u+n*m*u+o*r*c-n*l*c)*w,e[7]=(o*h*a-d*l*a+d*r*u-n*h*u-o*r*p+n*l*p)*w,e[8]=y*w,e[9]=(v*f*a-d*x*a-v*i*p+n*x*p+d*i*c-n*f*c)*w,e[10]=(o*x*a-v*s*a+v*i*u-n*x*u-o*i*c+n*s*c)*w,e[11]=(d*s*a-o*f*a-d*i*u+n*f*u+o*i*p-n*s*p)*w,e[12]=L*w,e[13]=(d*x*r-v*f*r+v*i*h-n*x*h-d*i*m+n*f*m)*w,e[14]=(v*s*r-o*x*r-v*i*l+n*x*l+o*i*m-n*s*m)*w,e[15]=(o*f*r-d*s*r+d*i*l-n*f*l-o*i*h+n*s*h)*w,this}scale(e){const n=this.elements,i=e.x,r=e.y,a=e.z;return n[0]*=i,n[4]*=r,n[8]*=a,n[1]*=i,n[5]*=r,n[9]*=a,n[2]*=i,n[6]*=r,n[10]*=a,n[3]*=i,n[7]*=r,n[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),a=1-i,o=e.x,s=e.y,l=e.z,u=a*o,d=a*s;return this.set(u*o+i,u*s-r*l,u*l+r*s,0,u*s+r*l,d*s+i,d*l-r*o,0,u*l-r*s,d*l+r*o,a*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,a,o){return this.set(1,i,a,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,a=n._x,o=n._y,s=n._z,l=n._w,u=a+a,d=o+o,f=s+s,h=a*u,p=a*d,v=a*f,x=o*d,m=o*f,c=s*f,g=l*u,_=l*d,y=l*f,L=i.x,b=i.y,w=i.z;return r[0]=(1-(x+c))*L,r[1]=(p+y)*L,r[2]=(v-_)*L,r[3]=0,r[4]=(p-y)*b,r[5]=(1-(h+c))*b,r[6]=(m+g)*b,r[7]=0,r[8]=(v+_)*w,r[9]=(m-g)*w,r[10]=(1-(h+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let a=ea.set(r[0],r[1],r[2]).length();const o=ea.set(r[4],r[5],r[6]).length(),s=ea.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Fn.copy(this);const u=1/a,d=1/o,f=1/s;return Fn.elements[0]*=u,Fn.elements[1]*=u,Fn.elements[2]*=u,Fn.elements[4]*=d,Fn.elements[5]*=d,Fn.elements[6]*=d,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,n.setFromRotationMatrix(Fn),i.x=a,i.y=o,i.z=s,this}makePerspective(e,n,i,r,a,o,s=gi){const l=this.elements,u=2*a/(n-e),d=2*a/(i-r),f=(n+e)/(n-e),h=(i+r)/(i-r);let p,v;if(s===gi)p=-(o+a)/(o-a),v=-2*o*a/(o-a);else if(s===Ql)p=-o/(o-a),v=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,a,o,s=gi){const l=this.elements,u=1/(n-e),d=1/(i-r),f=1/(o-a),h=(n+e)*u,p=(i+r)*d;let v,x;if(s===gi)v=(o+a)*f,x=-2*f;else if(s===Ql)v=a*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const ea=new k,Fn=new nt,fM=new k(0,0,0),hM=new k(1,1,1),Ni=new k,Gs=new k,fn=new k,tm=new nt,nm=new Wr;class Ln{constructor(e=0,n=0,i=0,r=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,a=r[0],o=r[4],s=r[8],l=r[1],u=r[5],d=r[9],f=r[2],h=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(Xt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return tm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return nm.setFromEuler(this),this.setFromQuaternion(nm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class k0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pM=0;const im=new k,ta=new Wr,oi=new nt,Ws=new k,mo=new k,mM=new k,gM=new Wr,rm=new k(1,0,0),am=new k(0,1,0),om=new k(0,0,1),sm={type:"added"},vM={type:"removed"},na={type:"childadded",child:null},ac={type:"childremoved",child:null};class Kt extends Qa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new k,n=new Ln,i=new Wr,r=new k(1,1,1);function a(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new Ve}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new k0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ta.setFromAxisAngle(e,n),this.quaternion.multiply(ta),this}rotateOnWorldAxis(e,n){return ta.setFromAxisAngle(e,n),this.quaternion.premultiply(ta),this}rotateX(e){return this.rotateOnAxis(rm,e)}rotateY(e){return this.rotateOnAxis(am,e)}rotateZ(e){return this.rotateOnAxis(om,e)}translateOnAxis(e,n){return im.copy(e).applyQuaternion(this.quaternion),this.position.add(im.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(rm,e)}translateY(e){return this.translateOnAxis(am,e)}translateZ(e){return this.translateOnAxis(om,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ws.copy(e):Ws.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(mo,Ws,this.up):oi.lookAt(Ws,mo,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),ta.setFromRotationMatrix(oi),this.quaternion.premultiply(ta.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sm),na.child=e,this.dispatchEvent(na),na.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(vM),ac.child=e,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sm),na.child=e,this.dispatchEvent(na),na.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,mM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,gM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const l=s.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const f=l[u];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let l=0,u=this.material.length;l<u;l++)s.push(a(e.materials,this.material[l]));r.material=s}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){const l=this.animations[s];r.animations.push(a(e.animations,l))}}if(n){const s=o(e.geometries),l=o(e.materials),u=o(e.textures),d=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),v=o(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(s){const l=[];for(const u in s){const d=s[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Kt.DEFAULT_UP=new k(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new k,si=new k,oc=new k,li=new k,ia=new k,ra=new k,lm=new k,sc=new k,lc=new k,uc=new k,cc=new ot,dc=new ot,fc=new ot;class Vn{constructor(e=new k,n=new k,i=new k){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),On.subVectors(e,n),r.cross(On);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,n,i,r,a){On.subVectors(r,n),si.subVectors(i,n),oc.subVectors(e,n);const o=On.dot(On),s=On.dot(si),l=On.dot(oc),u=si.dot(si),d=si.dot(oc),f=o*u-s*s;if(f===0)return a.set(0,0,0),null;const h=1/f,p=(u*l-s*d)*h,v=(o*d-s*l)*h;return a.set(1-p-v,v,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,n,i,r,a,o,s,l){return this.getBarycoord(e,n,i,r,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,li.x),l.addScaledVector(o,li.y),l.addScaledVector(s,li.z),l)}static getInterpolatedAttribute(e,n,i,r,a,o){return cc.setScalar(0),dc.setScalar(0),fc.setScalar(0),cc.fromBufferAttribute(e,n),dc.fromBufferAttribute(e,i),fc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(cc,a.x),o.addScaledVector(dc,a.y),o.addScaledVector(fc,a.z),o}static isFrontFacing(e,n,i,r){return On.subVectors(i,n),si.subVectors(e,n),On.cross(si).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),si.subVectors(this.a,this.b),On.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Vn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,a){return Vn.getInterpolation(e,this.a,this.b,this.c,n,i,r,a)}containsPoint(e){return Vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,a=this.c;let o,s;ia.subVectors(r,i),ra.subVectors(a,i),sc.subVectors(e,i);const l=ia.dot(sc),u=ra.dot(sc);if(l<=0&&u<=0)return n.copy(i);lc.subVectors(e,r);const d=ia.dot(lc),f=ra.dot(lc);if(d>=0&&f<=d)return n.copy(r);const h=l*f-d*u;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),n.copy(i).addScaledVector(ia,o);uc.subVectors(e,a);const p=ia.dot(uc),v=ra.dot(uc);if(v>=0&&p<=v)return n.copy(a);const x=p*u-l*v;if(x<=0&&u>=0&&v<=0)return s=u/(u-v),n.copy(i).addScaledVector(ra,s);const m=d*v-p*f;if(m<=0&&f-d>=0&&p-v>=0)return lm.subVectors(a,r),s=(f-d)/(f-d+(p-v)),n.copy(r).addScaledVector(lm,s);const c=1/(m+x+h);return o=x*c,s=h*c,n.copy(i).addScaledVector(ia,o).addScaledVector(ra,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const B0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},js={h:0,s:0,l:0};function hc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class je{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=$e.workingColorSpace){return this.r=e,this.g=n,this.b=i,$e.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=$e.workingColorSpace){if(e=mh(e,1),n=Xt(n,0,1),i=Xt(i,0,1),n===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+n):i+n-i*n,o=2*i-a;this.r=hc(o,a,e+1/3),this.g=hc(o,a,e),this.b=hc(o,a,e-1/3)}return $e.toWorkingColorSpace(this,r),this}setStyle(e,n=mn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=r[1],s=r[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=mn){const i=B0[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return $e.fromWorkingColorSpace(Bt.copy(this),e),Math.round(Xt(Bt.r*255,0,255))*65536+Math.round(Xt(Bt.g*255,0,255))*256+Math.round(Xt(Bt.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=$e.workingColorSpace){$e.fromWorkingColorSpace(Bt.copy(this),n);const i=Bt.r,r=Bt.g,a=Bt.b,o=Math.max(i,r,a),s=Math.min(i,r,a);let l,u;const d=(s+o)/2;if(s===o)l=0,u=0;else{const f=o-s;switch(u=d<=.5?f/(o+s):f/(2-o-s),o){case i:l=(r-a)/f+(r<a?6:0);break;case r:l=(a-i)/f+2;break;case a:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,n=$e.workingColorSpace){return $e.fromWorkingColorSpace(Bt.copy(this),n),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=mn){$e.fromWorkingColorSpace(Bt.copy(this),e);const n=Bt.r,i=Bt.g,r=Bt.b;return e!==mn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+n,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ii),e.getHSL(js);const i=ko(Ii.h,js.h,n),r=ko(Ii.s,js.s,n),a=ko(Ii.l,js.l,n);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*n+a[3]*i+a[6]*r,this.g=a[1]*n+a[4]*i+a[7]*r,this.b=a[2]*n+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new je;je.NAMES=B0;let _M=0;class gs extends Qa{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=Za(),this.name="",this.blending=Pa,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yd,this.blendDst=Sd,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pa&&(i.blending=this.blending),this.side!==ar&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yd&&(i.blendSrc=this.blendSrc),this.blendDst!==Sd&&(i.blendDst=this.blendDst),this.blendEquation!==wr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Va&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const o=[];for(const s in a){const l=a[s];delete l.metadata,o.push(l)}return o}if(n){const a=r(e.textures),o=r(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bo extends gs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=M0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tt=new k,qs=new Je;class jn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=jp,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)qs.fromBufferAttribute(this,n),qs.applyMatrix3(e),this.setXY(n,qs.x,qs.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Tt.fromBufferAttribute(this,n),Tt.applyMatrix3(e),this.setXYZ(n,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Tt.fromBufferAttribute(this,n),Tt.applyMatrix4(e),this.setXYZ(n,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Tt.fromBufferAttribute(this,n),Tt.applyNormalMatrix(e),this.setXYZ(n,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Tt.fromBufferAttribute(this,n),Tt.transformDirection(e),this.setXYZ(n,Tt.x,Tt.y,Tt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=ca(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Wt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ca(n,this.array)),n}setX(e,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ca(n,this.array)),n}setY(e,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ca(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ca(n,this.array)),n}setW(e,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Wt(n,this.array),i=Wt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Wt(n,this.array),i=Wt(i,this.array),r=Wt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,a){return e*=this.itemSize,this.normalized&&(n=Wt(n,this.array),i=Wt(i,this.array),r=Wt(r,this.array),a=Wt(a,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jp&&(e.usage=this.usage),e}}class V0 extends jn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class H0 extends jn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ni extends jn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let xM=0;const En=new nt,pc=new Kt,aa=new k,hn=new jr,go=new jr,Pt=new k;class cr extends Qa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(F0(e)?H0:V0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ve().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,n,i){return En.makeTranslation(e,n,i),this.applyMatrix4(En),this}scale(e,n,i){return En.makeScale(e,n,i),this.applyMatrix4(En),this}lookAt(e){return pc.lookAt(e),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,a=e.length;r<a;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ni(i,3))}else{for(let i=0,r=n.count;i<r;i++){const a=e[i];n.setXYZ(i,a.x,a.y,a.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const a=n[i];hn.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),n)for(let a=0,o=n.length;a<o;a++){const s=n[a];go.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(hn.min,go.min),hn.expandByPoint(Pt),Pt.addVectors(hn.max,go.max),hn.expandByPoint(Pt)):(hn.expandByPoint(go.min),hn.expandByPoint(go.max))}hn.getCenter(i);let r=0;for(let a=0,o=e.count;a<o;a++)Pt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Pt));if(n)for(let a=0,o=n.length;a<o;a++){const s=n[a],l=this.morphTargetsRelative;for(let u=0,d=s.count;u<d;u++)Pt.fromBufferAttribute(s,u),l&&(aa.fromBufferAttribute(e,u),Pt.add(aa)),r=Math.max(r,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),s=[],l=[];for(let R=0;R<i.count;R++)s[R]=new k,l[R]=new k;const u=new k,d=new k,f=new k,h=new Je,p=new Je,v=new Je,x=new k,m=new k;function c(R,T,S){u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,S),h.fromBufferAttribute(a,R),p.fromBufferAttribute(a,T),v.fromBufferAttribute(a,S),d.sub(u),f.sub(u),p.sub(h),v.sub(h);const P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(x.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(P),s[R].add(x),s[T].add(x),s[S].add(x),l[R].add(m),l[T].add(m),l[S].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let R=0,T=g.length;R<T;++R){const S=g[R],P=S.start,Y=S.count;for(let O=P,Q=P+Y;O<Q;O+=3)c(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const _=new k,y=new k,L=new k,b=new k;function w(R){L.fromBufferAttribute(r,R),b.copy(L);const T=s[R];_.copy(T),_.sub(L.multiplyScalar(L.dot(T))).normalize(),y.crossVectors(b,T);const P=y.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,T=g.length;R<T;++R){const S=g[R],P=S.start,Y=S.count;for(let O=P,Q=P+Y;O<Q;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new k,a=new k,o=new k,s=new k,l=new k,u=new k,d=new k,f=new k;if(e)for(let h=0,p=e.count;h<p;h+=3){const v=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(n,v),a.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),d.subVectors(o,a),f.subVectors(r,a),d.cross(f),s.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,m),s.add(d),l.add(d),u.add(d),i.setXYZ(v,s.x,s.y,s.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let h=0,p=n.count;h<p;h+=3)r.fromBufferAttribute(n,h+0),a.fromBufferAttribute(n,h+1),o.fromBufferAttribute(n,h+2),d.subVectors(o,a),f.subVectors(r,a),d.cross(f),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Pt.fromBufferAttribute(e,n),Pt.normalize(),e.setXYZ(n,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(s,l){const u=s.array,d=s.itemSize,f=s.normalized,h=new u.constructor(l.length*d);let p=0,v=0;for(let x=0,m=l.length;x<m;x++){s.isInterleavedBufferAttribute?p=l[x]*s.data.stride+s.offset:p=l[x]*d;for(let c=0;c<d;c++)h[v++]=u[p++]}return new jn(h,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new cr,i=this.index.array,r=this.attributes;for(const s in r){const l=r[s],u=e(l,i);n.setAttribute(s,u)}const a=this.morphAttributes;for(const s in a){const l=[],u=a[s];for(let d=0,f=u.length;d<f;d++){const h=u[d],p=e(h,i);l.push(p)}n.morphAttributes[s]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let s=0,l=o.length;s<l;s++){const u=o[s];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let a=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let f=0,h=u.length;f<h;f++){const p=u[f];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const u in r){const d=r[u];this.setAttribute(u,d.clone(n))}const a=e.morphAttributes;for(const u in a){const d=[],f=a[u];for(let h=0,p=f.length;h<p;h++)d.push(f[h].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,d=o.length;u<d;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const um=new nt,gr=new dM,Xs=new ms,cm=new k,Ys=new k,$s=new k,Ks=new k,mc=new k,Qs=new k,dm=new k,Zs=new k;class rn extends Kt{constructor(e=new cr,n=new Bo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){const s=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const s=this.morphTargetInfluences;if(a&&s){Qs.set(0,0,0);for(let l=0,u=a.length;l<u;l++){const d=s[l],f=a[l];d!==0&&(mc.fromBufferAttribute(f,e),o?Qs.addScaledVector(mc,d):Qs.addScaledVector(mc.sub(n),d))}n.add(Qs)}return n}raycast(e,n){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere),Xs.applyMatrix4(a),gr.copy(e.ray).recast(e.near),!(Xs.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Xs,cm)===null||gr.origin.distanceToSquared(cm)>(e.far-e.near)**2))&&(um.copy(a).invert(),gr.copy(e.ray).applyMatrix4(um),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,gr)))}_computeIntersections(e,n,i){let r;const a=this.geometry,o=this.material,s=a.index,l=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,h=a.groups,p=a.drawRange;if(s!==null)if(Array.isArray(o))for(let v=0,x=h.length;v<x;v++){const m=h[v],c=o[m.materialIndex],g=Math.max(m.start,p.start),_=Math.min(s.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,L=_;y<L;y+=3){const b=s.getX(y),w=s.getX(y+1),R=s.getX(y+2);r=Js(this,c,e,i,u,d,f,b,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const v=Math.max(0,p.start),x=Math.min(s.count,p.start+p.count);for(let m=v,c=x;m<c;m+=3){const g=s.getX(m),_=s.getX(m+1),y=s.getX(m+2);r=Js(this,o,e,i,u,d,f,g,_,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=h.length;v<x;v++){const m=h[v],c=o[m.materialIndex],g=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,L=_;y<L;y+=3){const b=y,w=y+1,R=y+2;r=Js(this,c,e,i,u,d,f,b,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=v,c=x;m<c;m+=3){const g=m,_=m+1,y=m+2;r=Js(this,o,e,i,u,d,f,g,_,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function yM(t,e,n,i,r,a,o,s){let l;if(e.side===un?l=i.intersectTriangle(o,a,r,!0,s):l=i.intersectTriangle(r,a,o,e.side===ar,s),l===null)return null;Zs.copy(s),Zs.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Zs);return u<n.near||u>n.far?null:{distance:u,point:Zs.clone(),object:t}}function Js(t,e,n,i,r,a,o,s,l,u){t.getVertexPosition(s,Ys),t.getVertexPosition(l,$s),t.getVertexPosition(u,Ks);const d=yM(t,e,n,i,Ys,$s,Ks,dm);if(d){const f=new k;Vn.getBarycoord(dm,Ys,$s,Ks,f),r&&(d.uv=Vn.getInterpolatedAttribute(r,s,l,u,f,new Je)),a&&(d.uv1=Vn.getInterpolatedAttribute(a,s,l,u,f,new Je)),o&&(d.normal=Vn.getInterpolatedAttribute(o,s,l,u,f,new k),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:s,b:l,c:u,normal:new k,materialIndex:0};Vn.getNormal(Ys,$s,Ks,h.normal),d.face=h,d.barycoord=f}return d}class Ja extends cr{constructor(e=1,n=1,i=1,r=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:a,depthSegments:o};const s=this;r=Math.floor(r),a=Math.floor(a),o=Math.floor(o);const l=[],u=[],d=[],f=[];let h=0,p=0;v("z","y","x",-1,-1,i,n,e,o,a,0),v("z","y","x",1,-1,i,n,-e,o,a,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,a,4),v("x","y","z",-1,-1,e,n,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new ni(u,3)),this.setAttribute("normal",new ni(d,3)),this.setAttribute("uv",new ni(f,2));function v(x,m,c,g,_,y,L,b,w,R,T){const S=y/w,P=L/R,Y=y/2,O=L/2,Q=b/2,U=w+1,I=R+1;let G=0,A=0;const z=new k;for(let W=0;W<I;W++){const ee=W*P-O;for(let te=0;te<U;te++){const me=te*S-Y;z[x]=me*g,z[m]=ee*_,z[c]=Q,u.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[c]=b>0?1:-1,d.push(z.x,z.y,z.z),f.push(te/w),f.push(1-W/R),G+=1}}for(let W=0;W<R;W++)for(let ee=0;ee<w;ee++){const te=h+ee+U*W,me=h+ee+U*(W+1),j=h+(ee+1)+U*(W+1),ie=h+(ee+1)+U*W;l.push(te,me,ie),l.push(me,j,ie),A+=6}s.addGroup(p,A,T),p+=A,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function qa(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function jt(t){const e={};for(let n=0;n<t.length;n++){const i=qa(t[n]);for(const r in i)e[r]=i[r]}return e}function SM(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function G0(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const MM={clone:qa,merge:jt};var EM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class or extends gs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=EM,this.fragmentShader=TM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qa(e.uniforms),this.uniformsGroups=SM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class W0 extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=gi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new k,fm=new Je,hm=new Je;class Yt extends W0{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,n){return this.getViewBounds(e,fm,hm),n.subVectors(hm,fm)}setViewOffset(e,n,i,r,a,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(zo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,a=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;a+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const oa=-90,sa=1;class wM extends Kt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Yt(oa,sa,e,n);r.layers=this.layers,this.add(r);const a=new Yt(oa,sa,e,n);a.layers=this.layers,this.add(a);const o=new Yt(oa,sa,e,n);o.layers=this.layers,this.add(o);const s=new Yt(oa,sa,e,n);s.layers=this.layers,this.add(s);const l=new Yt(oa,sa,e,n);l.layers=this.layers,this.add(l);const u=new Yt(oa,sa,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,a,o,s,l]=n;for(const u of n)this.remove(u);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ql)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,s,l,u,d]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,a),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,s),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,u),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,d),e.setRenderTarget(f,h,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class j0 extends Ht{constructor(e,n,i,r,a,o,s,l,u,d){e=e!==void 0?e:[],n=n!==void 0?n:Ha,super(e,n,i,r,a,o,s,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class AM extends Vr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new j0(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Zn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ja(5,5,5),a=new or({name:"CubemapFromEquirect",uniforms:qa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:tr});a.uniforms.tEquirect.value=n;const o=new rn(r,a),s=n.minFilter;return n.minFilter===Lr&&(n.minFilter=Zn),new wM(1,10,this).update(e,o),n.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(a)}}const gc=new k,CM=new k,bM=new Ve;class Er{constructor(e=new k(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=gc.subVectors(i,n).cross(CM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(gc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:n.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||bM.getNormalMatrix(e),r=this.coplanarPoint(gc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vr=new ms,el=new k;class gh{constructor(e=new Er,n=new Er,i=new Er,r=new Er,a=new Er,o=new Er){this.planes=[e,n,i,r,a,o]}set(e,n,i,r,a,o){const s=this.planes;return s[0].copy(e),s[1].copy(n),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=gi){const i=this.planes,r=e.elements,a=r[0],o=r[1],s=r[2],l=r[3],u=r[4],d=r[5],f=r[6],h=r[7],p=r[8],v=r[9],x=r[10],m=r[11],c=r[12],g=r[13],_=r[14],y=r[15];if(i[0].setComponents(l-a,h-u,m-p,y-c).normalize(),i[1].setComponents(l+a,h+u,m+p,y+c).normalize(),i[2].setComponents(l+o,h+d,m+v,y+g).normalize(),i[3].setComponents(l-o,h-d,m-v,y-g).normalize(),i[4].setComponents(l-s,h-f,m-x,y-_).normalize(),n===gi)i[5].setComponents(l+s,h+f,m+x,y+_).normalize();else if(n===Ql)i[5].setComponents(s,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){return vr.center.set(0,0,0),vr.radius=.7071067811865476,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(el.x=r.normal.x>0?e.max.x:e.min.x,el.y=r.normal.y>0?e.max.y:e.min.y,el.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function q0(){let t=null,e=!1,n=null,i=null;function r(a,o){n(a,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function RM(t){const e=new WeakMap;function n(s,l){const u=s.array,d=s.usage,f=u.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,u,d),s.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(u instanceof Uint16Array)s.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:s.version,size:f}}function i(s,l,u){const d=l.array,f=l.updateRanges;if(t.bindBuffer(u,s),f.length===0)t.bufferSubData(u,0,d);else{f.sort((p,v)=>p.start-v.start);let h=0;for(let p=1;p<f.length;p++){const v=f[h],x=f[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++h,f[h]=x)}f.length=h+1;for(let p=0,v=f.length;p<v;p++){const x=f[p];t.bufferSubData(u,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=e.get(s);l&&(t.deleteBuffer(l.buffer),e.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const d=e.get(s);(!d||d.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const u=e.get(s);if(u===void 0)e.set(s,n(s,l));else if(u.version<s.version){if(u.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,s,l),u.version=s.version}}return{get:r,remove:a,update:o}}class Wi extends cr{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const a=e/2,o=n/2,s=Math.floor(i),l=Math.floor(r),u=s+1,d=l+1,f=e/s,h=n/l,p=[],v=[],x=[],m=[];for(let c=0;c<d;c++){const g=c*h-o;for(let _=0;_<u;_++){const y=_*f-a;v.push(y,-g,0),x.push(0,0,1),m.push(_/s),m.push(1-c/l)}}for(let c=0;c<l;c++)for(let g=0;g<s;g++){const _=g+u*c,y=g+u*(c+1),L=g+1+u*(c+1),b=g+1+u*c;p.push(_,y,b),p.push(y,L,b)}this.setIndex(p),this.setAttribute("position",new ni(v,3)),this.setAttribute("normal",new ni(x,3)),this.setAttribute("uv",new ni(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.width,e.height,e.widthSegments,e.heightSegments)}}var PM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,LM=`#ifdef USE_ALPHAHASH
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
#endif`,DM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,UM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,FM=`#ifdef USE_AOMAP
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
#endif`,OM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zM=`#ifdef USE_BATCHING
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
#endif`,kM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,BM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,GM=`#ifdef USE_IRIDESCENCE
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
#endif`,WM=`#ifdef USE_BUMPMAP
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
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$M=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,KM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,QM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ZM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,JM=`#define PI 3.141592653589793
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
} // validated`,eE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tE=`vec3 transformedNormal = objectNormal;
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
#endif`,nE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oE="gl_FragColor = linearToOutputTexel( gl_FragColor );",sE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lE=`#ifdef USE_ENVMAP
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
#endif`,uE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cE=`#ifdef USE_ENVMAP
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
#endif`,dE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fE=`#ifdef USE_ENVMAP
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
#endif`,hE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vE=`#ifdef USE_GRADIENTMAP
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
}`,_E=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SE=`uniform bool receiveShadow;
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
#endif`,ME=`#ifdef USE_ENVMAP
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
#endif`,EE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CE=`PhysicalMaterial material;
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
#endif`,bE=`struct PhysicalMaterial {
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
}`,RE=`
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
#endif`,PE=`#if defined( RE_IndirectDiffuse )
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
#endif`,LE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,FE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kE=`#if defined( USE_POINTS_UV )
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
#endif`,BE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,WE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jE=`#ifdef USE_MORPHTARGETS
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
#endif`,qE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$E=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ZE=`#ifdef USE_NORMALMAP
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
#endif`,JE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,x1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
}`,O1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,H1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,q1=`#define LAMBERT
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
}`,X1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,$1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,Q1=`#define PHONG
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
}`,Z1=`#define PHONG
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
}`,J1=`#define STANDARD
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
}`,eT=`#define STANDARD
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
}`,tT=`#define TOON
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
}`,nT=`#define TOON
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
}`,iT=`uniform float size;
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
}`,rT=`uniform vec3 diffuse;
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
}`,aT=`#include <common>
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
}`,oT=`uniform vec3 color;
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
}`,sT=`uniform float rotation;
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
}`,lT=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:PM,alphahash_pars_fragment:LM,alphamap_fragment:DM,alphamap_pars_fragment:NM,alphatest_fragment:IM,alphatest_pars_fragment:UM,aomap_fragment:FM,aomap_pars_fragment:OM,batching_pars_vertex:zM,batching_vertex:kM,begin_vertex:BM,beginnormal_vertex:VM,bsdfs:HM,iridescence_fragment:GM,bumpmap_pars_fragment:WM,clipping_planes_fragment:jM,clipping_planes_pars_fragment:qM,clipping_planes_pars_vertex:XM,clipping_planes_vertex:YM,color_fragment:$M,color_pars_fragment:KM,color_pars_vertex:QM,color_vertex:ZM,common:JM,cube_uv_reflection_fragment:eE,defaultnormal_vertex:tE,displacementmap_pars_vertex:nE,displacementmap_vertex:iE,emissivemap_fragment:rE,emissivemap_pars_fragment:aE,colorspace_fragment:oE,colorspace_pars_fragment:sE,envmap_fragment:lE,envmap_common_pars_fragment:uE,envmap_pars_fragment:cE,envmap_pars_vertex:dE,envmap_physical_pars_fragment:ME,envmap_vertex:fE,fog_vertex:hE,fog_pars_vertex:pE,fog_fragment:mE,fog_pars_fragment:gE,gradientmap_pars_fragment:vE,lightmap_pars_fragment:_E,lights_lambert_fragment:xE,lights_lambert_pars_fragment:yE,lights_pars_begin:SE,lights_toon_fragment:EE,lights_toon_pars_fragment:TE,lights_phong_fragment:wE,lights_phong_pars_fragment:AE,lights_physical_fragment:CE,lights_physical_pars_fragment:bE,lights_fragment_begin:RE,lights_fragment_maps:PE,lights_fragment_end:LE,logdepthbuf_fragment:DE,logdepthbuf_pars_fragment:NE,logdepthbuf_pars_vertex:IE,logdepthbuf_vertex:UE,map_fragment:FE,map_pars_fragment:OE,map_particle_fragment:zE,map_particle_pars_fragment:kE,metalnessmap_fragment:BE,metalnessmap_pars_fragment:VE,morphinstance_vertex:HE,morphcolor_vertex:GE,morphnormal_vertex:WE,morphtarget_pars_vertex:jE,morphtarget_vertex:qE,normal_fragment_begin:XE,normal_fragment_maps:YE,normal_pars_fragment:$E,normal_pars_vertex:KE,normal_vertex:QE,normalmap_pars_fragment:ZE,clearcoat_normal_fragment_begin:JE,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:t1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:r1,premultiplied_alpha_fragment:a1,project_vertex:o1,dithering_fragment:s1,dithering_pars_fragment:l1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:d1,shadowmap_pars_vertex:f1,shadowmap_vertex:h1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:v1,skinnormal_vertex:_1,specularmap_fragment:x1,specularmap_pars_fragment:y1,tonemapping_fragment:S1,tonemapping_pars_fragment:M1,transmission_fragment:E1,transmission_pars_fragment:T1,uv_pars_fragment:w1,uv_pars_vertex:A1,uv_vertex:C1,worldpos_vertex:b1,background_vert:R1,background_frag:P1,backgroundCube_vert:L1,backgroundCube_frag:D1,cube_vert:N1,cube_frag:I1,depth_vert:U1,depth_frag:F1,distanceRGBA_vert:O1,distanceRGBA_frag:z1,equirect_vert:k1,equirect_frag:B1,linedashed_vert:V1,linedashed_frag:H1,meshbasic_vert:G1,meshbasic_frag:W1,meshlambert_vert:j1,meshlambert_frag:q1,meshmatcap_vert:X1,meshmatcap_frag:Y1,meshnormal_vert:$1,meshnormal_frag:K1,meshphong_vert:Q1,meshphong_frag:Z1,meshphysical_vert:J1,meshphysical_frag:eT,meshtoon_vert:tT,meshtoon_frag:nT,points_vert:iT,points_frag:rT,shadow_vert:aT,shadow_frag:oT,sprite_vert:sT,sprite_frag:lT},ge={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Kn={basic:{uniforms:jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new je(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:jt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:jt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new je(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:jt([ge.points,ge.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:jt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:jt([ge.common,ge.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:jt([ge.sprite,ge.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:jt([ge.common,ge.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:jt([ge.lights,ge.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Kn.physical={uniforms:jt([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const tl={r:0,b:0,g:0},_r=new Ln,uT=new nt;function cT(t,e,n,i,r,a,o){const s=new je(0);let l=a===!0?0:1,u,d,f=null,h=0,p=null;function v(g){let _=g.isScene===!0?g.background:null;return _&&_.isTexture&&(_=(g.backgroundBlurriness>0?n:e).get(_)),_}function x(g){let _=!1;const y=v(g);y===null?c(s,l):y&&y.isColor&&(c(y,1),_=!0);const L=t.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(g,_){const y=v(_);y&&(y.isCubeTexture||y.mapping===vu)?(d===void 0&&(d=new rn(new Ja(1,1,1),new or({name:"BackgroundCubeMaterial",uniforms:qa(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),_r.copy(_.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(uT.makeRotationFromEuler(_r)),d.material.toneMapped=$e.getTransfer(y.colorSpace)!==at,(f!==y||h!==y.version||p!==t.toneMapping)&&(d.material.needsUpdate=!0,f=y,h=y.version,p=t.toneMapping),d.layers.enableAll(),g.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new rn(new Wi(2,2),new or({name:"BackgroundMaterial",uniforms:qa(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=$e.getTransfer(y.colorSpace)!==at,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,p=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null))}function c(g,_){g.getRGB(tl,G0(t)),i.buffers.color.setClear(tl.r,tl.g,tl.b,_,o)}return{getClearColor:function(){return s},setClearColor:function(g,_=1){s.set(g),l=_,c(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,c(s,l)},render:x,addToRenderList:m}}function dT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let a=r,o=!1;function s(S,P,Y,O,Q){let U=!1;const I=f(O,Y,P);a!==I&&(a=I,u(a.object)),U=p(S,O,Y,Q),U&&v(S,O,Y,Q),Q!==null&&e.update(Q,t.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(S,P,Y,O),Q!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function l(){return t.createVertexArray()}function u(S){return t.bindVertexArray(S)}function d(S){return t.deleteVertexArray(S)}function f(S,P,Y){const O=Y.wireframe===!0;let Q=i[S.id];Q===void 0&&(Q={},i[S.id]=Q);let U=Q[P.id];U===void 0&&(U={},Q[P.id]=U);let I=U[O];return I===void 0&&(I=h(l()),U[O]=I),I}function h(S){const P=[],Y=[],O=[];for(let Q=0;Q<n;Q++)P[Q]=0,Y[Q]=0,O[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:Y,attributeDivisors:O,object:S,attributes:{},index:null}}function p(S,P,Y,O){const Q=a.attributes,U=P.attributes;let I=0;const G=Y.getAttributes();for(const A in G)if(G[A].location>=0){const W=Q[A];let ee=U[A];if(ee===void 0&&(A==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),A==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),W===void 0||W.attribute!==ee||ee&&W.data!==ee.data)return!0;I++}return a.attributesNum!==I||a.index!==O}function v(S,P,Y,O){const Q={},U=P.attributes;let I=0;const G=Y.getAttributes();for(const A in G)if(G[A].location>=0){let W=U[A];W===void 0&&(A==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),A==="instanceColor"&&S.instanceColor&&(W=S.instanceColor));const ee={};ee.attribute=W,W&&W.data&&(ee.data=W.data),Q[A]=ee,I++}a.attributes=Q,a.attributesNum=I,a.index=O}function x(){const S=a.newAttributes;for(let P=0,Y=S.length;P<Y;P++)S[P]=0}function m(S){c(S,0)}function c(S,P){const Y=a.newAttributes,O=a.enabledAttributes,Q=a.attributeDivisors;Y[S]=1,O[S]===0&&(t.enableVertexAttribArray(S),O[S]=1),Q[S]!==P&&(t.vertexAttribDivisor(S,P),Q[S]=P)}function g(){const S=a.newAttributes,P=a.enabledAttributes;for(let Y=0,O=P.length;Y<O;Y++)P[Y]!==S[Y]&&(t.disableVertexAttribArray(Y),P[Y]=0)}function _(S,P,Y,O,Q,U,I){I===!0?t.vertexAttribIPointer(S,P,Y,Q,U):t.vertexAttribPointer(S,P,Y,O,Q,U)}function y(S,P,Y,O){x();const Q=O.attributes,U=Y.getAttributes(),I=P.defaultAttributeValues;for(const G in U){const A=U[G];if(A.location>=0){let z=Q[G];if(z===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(z=S.instanceColor)),z!==void 0){const W=z.normalized,ee=z.itemSize,te=e.get(z);if(te===void 0)continue;const me=te.buffer,j=te.type,ie=te.bytesPerElement,oe=j===t.INT||j===t.UNSIGNED_INT||z.gpuType===lh;if(z.isInterleavedBufferAttribute){const re=z.data,ye=re.stride,Le=z.offset;if(re.isInstancedInterleavedBuffer){for(let Ie=0;Ie<A.locationSize;Ie++)c(A.location+Ie,re.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ie=0;Ie<A.locationSize;Ie++)m(A.location+Ie);t.bindBuffer(t.ARRAY_BUFFER,me);for(let Ie=0;Ie<A.locationSize;Ie++)_(A.location+Ie,ee/A.locationSize,j,W,ye*ie,(Le+ee/A.locationSize*Ie)*ie,oe)}else{if(z.isInstancedBufferAttribute){for(let re=0;re<A.locationSize;re++)c(A.location+re,z.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let re=0;re<A.locationSize;re++)m(A.location+re);t.bindBuffer(t.ARRAY_BUFFER,me);for(let re=0;re<A.locationSize;re++)_(A.location+re,ee/A.locationSize,j,W,ee*ie,ee/A.locationSize*re*ie,oe)}}else if(I!==void 0){const W=I[G];if(W!==void 0)switch(W.length){case 2:t.vertexAttrib2fv(A.location,W);break;case 3:t.vertexAttrib3fv(A.location,W);break;case 4:t.vertexAttrib4fv(A.location,W);break;default:t.vertexAttrib1fv(A.location,W)}}}}g()}function L(){R();for(const S in i){const P=i[S];for(const Y in P){const O=P[Y];for(const Q in O)d(O[Q].object),delete O[Q];delete P[Y]}delete i[S]}}function b(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const Y in P){const O=P[Y];for(const Q in O)d(O[Q].object),delete O[Q];delete P[Y]}delete i[S.id]}function w(S){for(const P in i){const Y=i[P];if(Y[S.id]===void 0)continue;const O=Y[S.id];for(const Q in O)d(O[Q].object),delete O[Q];delete Y[S.id]}}function R(){T(),o=!0,a!==r&&(a=r,u(a.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:R,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:g}}function fT(t,e,n){let i;function r(u){i=u}function a(u,d){t.drawArrays(i,u,d),n.update(d,i,1)}function o(u,d,f){f!==0&&(t.drawArraysInstanced(i,u,d,f),n.update(d,i,f))}function s(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,d,0,f);let p=0;for(let v=0;v<f;v++)p+=d[v];n.update(p,i,1)}function l(u,d,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<u.length;v++)o(u[v],d[v],h[v]);else{p.multiDrawArraysInstancedWEBGL(i,u,0,d,0,h,0,f);let v=0;for(let x=0;x<f;x++)v+=d[x]*h[x];n.update(v,i,1)}}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function hT(t,e,n,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Hn&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(w){const R=w===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Ti&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Jn&&!R)}function l(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const d=l(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const f=n.logarithmicDepthBuffer===!0,h=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),L=v>0,b=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:u,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:c,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:L,maxSamples:b}}function pT(t){const e=this;let n=null,i=0,r=!1,a=!1;const o=new Er,s=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){n=d(f,h,0)},this.setState=function(f,h,p){const v=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,c=t.get(f);if(!r||v===null||v.length===0||a&&!m)a?d(null):u();else{const g=a?0:i,_=g*4;let y=c.clippingState||null;l.value=y,y=d(v,h,_,p);for(let L=0;L!==_;++L)y[L]=n[L];c.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,h,p,v){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=l.value,v!==!0||m===null){const c=p+x*4,g=h.matrixWorldInverse;s.getNormalMatrix(g),(m===null||m.length<c)&&(m=new Float32Array(c));for(let _=0,y=p;_!==x;++_,y+=4)o.copy(f[_]).applyMatrix4(g,s),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function mT(t){let e=new WeakMap;function n(o,s){return s===Rd?o.mapping=Ha:s===Pd&&(o.mapping=Ga),o}function i(o){if(o&&o.isTexture){const s=o.mapping;if(s===Rd||s===Pd)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const u=new AM(l.height);return u.fromEquirectangularTexture(t,o),e.set(o,u),o.addEventListener("dispose",r),n(u.texture,o.mapping)}else return null}}return o}function r(o){const s=o.target;s.removeEventListener("dispose",r);const l=e.get(s);l!==void 0&&(e.delete(s),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}class gT extends W0{constructor(e=-1,n=1,i=1,r=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-e,o=i+e,s=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,o=a+u*this.view.width,s-=d*this.view.offsetY,l=s-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,s,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Ea=4,pm=[.125,.215,.35,.446,.526,.582],Ar=20,vc=new gT,mm=new je;let _c=null,xc=0,yc=0,Sc=!1;const Tr=(1+Math.sqrt(5))/2,la=1/Tr,gm=[new k(-Tr,la,0),new k(Tr,la,0),new k(-la,0,Tr),new k(la,0,Tr),new k(0,Tr,-la),new k(0,Tr,la),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class vm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){_c=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),n>0&&this._blur(a,0,0,n),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_c,xc,yc),this._renderer.xr.enabled=Sc,e.scissorTest=!1,nl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ha||e.mapping===Ga?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_c=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:ps,format:Hn,colorSpace:Ka,depthBuffer:!1},r=_m(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_m(e,n,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vT(a)),this._blurMaterial=_T(a,e,n)}return r}_compileMaterial(e){const n=new rn(this._lodPlanes[0],e);this._renderer.compile(n,vc)}_sceneToCubeUV(e,n,i,r){const s=new Yt(90,1,n,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(mm),d.toneMapping=nr,d.autoClear=!1;const p=new Bo({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),v=new rn(new Ja,p);let x=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(mm),x=!0);for(let c=0;c<6;c++){const g=c%3;g===0?(s.up.set(0,l[c],0),s.lookAt(u[c],0,0)):g===1?(s.up.set(0,0,l[c]),s.lookAt(0,u[c],0)):(s.up.set(0,l[c],0),s.lookAt(0,0,u[c]));const _=this._cubeSize;nl(r,g*_,c>2?_:0,_,_),d.setRenderTarget(r),x&&d.render(v,s),d.render(e,s)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=h,d.autoClear=f,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Ha||e.mapping===Ga;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xm());const a=r?this._cubemapMaterial:this._equirectMaterial,o=new rn(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;const l=this._cubeSize;nl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,vc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=gm[(r-a-1)%gm.length];this._blur(e,a-1,a,o,s)}n.autoClear=i}_blur(e,n,i,r,a){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",a),this._halfBlur(o,e,i,i,r,"longitudinal",a)}_halfBlur(e,n,i,r,a,o,s){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new rn(this._lodPlanes[r],u),h=u.uniforms,p=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ar-1),x=a/v,m=isFinite(a)?1+Math.floor(d*x):Ar;m>Ar&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ar}`);const c=[];let g=0;for(let w=0;w<Ar;++w){const R=w/x,T=Math.exp(-R*R/2);c.push(T),w===0?g+=T:w<m&&(g+=2*T)}for(let w=0;w<c.length;w++)c[w]=c[w]/g;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=c,h.latitudinal.value=o==="latitudinal",s&&(h.poleAxis.value=s);const{_lodMax:_}=this;h.dTheta.value=v,h.mipInt.value=_-i;const y=this._sizeLods[r],L=3*y*(r>_-Ea?r-_+Ea:0),b=4*(this._cubeSize-y);nl(n,L,b,3*y,2*y),l.setRenderTarget(n),l.render(f,vc)}}function vT(t){const e=[],n=[],i=[];let r=t;const a=t-Ea+1+pm.length;for(let o=0;o<a;o++){const s=Math.pow(2,r);n.push(s);let l=1/s;o>t-Ea?l=pm[o-t+Ea-1]:o===0&&(l=0),i.push(l);const u=1/(s-2),d=-u,f=1+u,h=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,v=6,x=3,m=2,c=1,g=new Float32Array(x*v*p),_=new Float32Array(m*v*p),y=new Float32Array(c*v*p);for(let b=0;b<p;b++){const w=b%3*2/3-1,R=b>2?0:-1,T=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];g.set(T,x*v*b),_.set(h,m*v*b);const S=[b,b,b,b,b,b];y.set(S,c*v*b)}const L=new cr;L.setAttribute("position",new jn(g,x)),L.setAttribute("uv",new jn(_,m)),L.setAttribute("faceIndex",new jn(y,c)),e.push(L),r>Ea&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function _m(t,e,n){const i=new Vr(t,e,n);return i.texture.mapping=vu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nl(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function _T(t,e,n){const i=new Float32Array(Ar),r=new k(0,1,0);return new or({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vh(),fragmentShader:`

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
		`,blending:tr,depthTest:!1,depthWrite:!1})}function xm(){return new or({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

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
		`,blending:tr,depthTest:!1,depthWrite:!1})}function ym(){return new or({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:tr,depthTest:!1,depthWrite:!1})}function vh(){return`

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
	`}function xT(t){let e=new WeakMap,n=null;function i(s){if(s&&s.isTexture){const l=s.mapping,u=l===Rd||l===Pd,d=l===Ha||l===Ga;if(u||d){let f=e.get(s);const h=f!==void 0?f.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==h)return n===null&&(n=new vm(t)),f=u?n.fromEquirectangular(s,f):n.fromCubemap(s,f),f.texture.pmremVersion=s.pmremVersion,e.set(s,f),f.texture;if(f!==void 0)return f.texture;{const p=s.image;return u&&p&&p.height>0||d&&p&&r(p)?(n===null&&(n=new vm(t)),f=u?n.fromEquirectangular(s):n.fromCubemap(s),f.texture.pmremVersion=s.pmremVersion,e.set(s,f),s.addEventListener("dispose",a),f.texture):null}}}return s}function r(s){let l=0;const u=6;for(let d=0;d<u;d++)s[d]!==void 0&&l++;return l===u}function a(s){const l=s.target;l.removeEventListener("dispose",a);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function yT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&wo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ST(t,e,n,i){const r={},a=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const v in h.attributes)e.remove(h.attributes[v]);for(const v in h.morphAttributes){const x=h.morphAttributes[v];for(let m=0,c=x.length;m<c;m++)e.remove(x[m])}h.removeEventListener("dispose",o),delete r[h.id];const p=a.get(h);p&&(e.remove(p),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function s(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,n.memory.geometries++),h}function l(f){const h=f.attributes;for(const v in h)e.update(h[v],t.ARRAY_BUFFER);const p=f.morphAttributes;for(const v in p){const x=p[v];for(let m=0,c=x.length;m<c;m++)e.update(x[m],t.ARRAY_BUFFER)}}function u(f){const h=[],p=f.index,v=f.attributes.position;let x=0;if(p!==null){const g=p.array;x=p.version;for(let _=0,y=g.length;_<y;_+=3){const L=g[_+0],b=g[_+1],w=g[_+2];h.push(L,b,b,w,w,L)}}else if(v!==void 0){const g=v.array;x=v.version;for(let _=0,y=g.length/3-1;_<y;_+=3){const L=_+0,b=_+1,w=_+2;h.push(L,b,b,w,w,L)}}else return;const m=new(F0(h)?H0:V0)(h,1);m.version=x;const c=a.get(f);c&&e.remove(c),a.set(f,m)}function d(f){const h=a.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&u(f)}else u(f);return a.get(f)}return{get:s,update:l,getWireframeAttribute:d}}function MT(t,e,n){let i;function r(h){i=h}let a,o;function s(h){a=h.type,o=h.bytesPerElement}function l(h,p){t.drawElements(i,p,a,h*o),n.update(p,i,1)}function u(h,p,v){v!==0&&(t.drawElementsInstanced(i,p,a,h*o,v),n.update(p,i,v))}function d(h,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,h,0,v);let m=0;for(let c=0;c<v;c++)m+=p[c];n.update(m,i,1)}function f(h,p,v,x){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let c=0;c<h.length;c++)u(h[c]/o,p[c],x[c]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,h,0,x,0,v);let c=0;for(let g=0;g<v;g++)c+=p[g]*x[g];n.update(c,i,1)}}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function ET(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=s*(a/3);break;case t.LINES:n.lines+=s*(a/2);break;case t.LINE_STRIP:n.lines+=s*(a-1);break;case t.LINE_LOOP:n.lines+=s*a;break;case t.POINTS:n.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function TT(t,e,n){const i=new WeakMap,r=new ot;function a(o,s,l){const u=o.morphTargetInfluences,d=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=d!==void 0?d.length:0;let h=i.get(s);if(h===void 0||h.count!==f){let S=function(){R.dispose(),i.delete(s),s.removeEventListener("dispose",S)};var p=S;h!==void 0&&h.texture.dispose();const v=s.morphAttributes.position!==void 0,x=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],_=s.morphAttributes.color||[];let y=0;v===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let L=s.attributes.position.count*y,b=1;L>e.maxTextureSize&&(b=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const w=new Float32Array(L*b*4*f),R=new z0(w,L,b,f);R.type=Jn,R.needsUpdate=!0;const T=y*4;for(let P=0;P<f;P++){const Y=c[P],O=g[P],Q=_[P],U=L*b*4*P;for(let I=0;I<Y.count;I++){const G=I*T;v===!0&&(r.fromBufferAttribute(Y,I),w[U+G+0]=r.x,w[U+G+1]=r.y,w[U+G+2]=r.z,w[U+G+3]=0),x===!0&&(r.fromBufferAttribute(O,I),w[U+G+4]=r.x,w[U+G+5]=r.y,w[U+G+6]=r.z,w[U+G+7]=0),m===!0&&(r.fromBufferAttribute(Q,I),w[U+G+8]=r.x,w[U+G+9]=r.y,w[U+G+10]=r.z,w[U+G+11]=Q.itemSize===4?r.w:1)}}h={count:f,texture:R,size:new Je(L,b)},i.set(s,h),s.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let m=0;m<u.length;m++)v+=u[m];const x=s.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:a}}function wT(t,e,n,i){let r=new WeakMap;function a(l){const u=i.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),r.get(l)!==u&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function o(){r=new WeakMap}function s(l){const u=l.target;u.removeEventListener("dispose",s),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}class X0 extends Ht{constructor(e,n,i,r,a,o,s,l,u,d=La){if(d!==La&&d!==ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===La&&(i=Br),i===void 0&&d===ja&&(i=Wa),super(null,r,a,o,s,l,d,i,u),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=s!==void 0?s:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Y0=new Ht,Sm=new X0(1,1),$0=new z0,K0=new uM,Q0=new j0,Mm=[],Em=[],Tm=new Float32Array(16),wm=new Float32Array(9),Am=new Float32Array(4);function eo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let a=Mm[r];if(a===void 0&&(a=new Float32Array(r),Mm[r]=a),e!==0){i.toArray(a,0);for(let o=1,s=0;o!==e;++o)s+=n,t[o].toArray(a,s)}return a}function bt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Rt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function xu(t,e){let n=Em[e];n===void 0&&(n=new Int32Array(e),Em[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function AT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function CT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(bt(n,e))return;t.uniform2fv(this.addr,e),Rt(n,e)}}function bT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(bt(n,e))return;t.uniform3fv(this.addr,e),Rt(n,e)}}function RT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(bt(n,e))return;t.uniform4fv(this.addr,e),Rt(n,e)}}function PT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(bt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Rt(n,e)}else{if(bt(n,i))return;Am.set(i),t.uniformMatrix2fv(this.addr,!1,Am),Rt(n,i)}}function LT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(bt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Rt(n,e)}else{if(bt(n,i))return;wm.set(i),t.uniformMatrix3fv(this.addr,!1,wm),Rt(n,i)}}function DT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(bt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Rt(n,e)}else{if(bt(n,i))return;Tm.set(i),t.uniformMatrix4fv(this.addr,!1,Tm),Rt(n,i)}}function NT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function IT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(bt(n,e))return;t.uniform2iv(this.addr,e),Rt(n,e)}}function UT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(bt(n,e))return;t.uniform3iv(this.addr,e),Rt(n,e)}}function FT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(bt(n,e))return;t.uniform4iv(this.addr,e),Rt(n,e)}}function OT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function zT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(bt(n,e))return;t.uniform2uiv(this.addr,e),Rt(n,e)}}function kT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(bt(n,e))return;t.uniform3uiv(this.addr,e),Rt(n,e)}}function BT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(bt(n,e))return;t.uniform4uiv(this.addr,e),Rt(n,e)}}function VT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let a;this.type===t.SAMPLER_2D_SHADOW?(Sm.compareFunction=U0,a=Sm):a=Y0,n.setTexture2D(e||a,r)}function HT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||K0,r)}function GT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Q0,r)}function WT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||$0,r)}function jT(t){switch(t){case 5126:return AT;case 35664:return CT;case 35665:return bT;case 35666:return RT;case 35674:return PT;case 35675:return LT;case 35676:return DT;case 5124:case 35670:return NT;case 35667:case 35671:return IT;case 35668:case 35672:return UT;case 35669:case 35673:return FT;case 5125:return OT;case 36294:return zT;case 36295:return kT;case 36296:return BT;case 35678:case 36198:case 36298:case 36306:case 35682:return VT;case 35679:case 36299:case 36307:return HT;case 35680:case 36300:case 36308:case 36293:return GT;case 36289:case 36303:case 36311:case 36292:return WT}}function qT(t,e){t.uniform1fv(this.addr,e)}function XT(t,e){const n=eo(e,this.size,2);t.uniform2fv(this.addr,n)}function YT(t,e){const n=eo(e,this.size,3);t.uniform3fv(this.addr,n)}function $T(t,e){const n=eo(e,this.size,4);t.uniform4fv(this.addr,n)}function KT(t,e){const n=eo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function QT(t,e){const n=eo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ZT(t,e){const n=eo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function JT(t,e){t.uniform1iv(this.addr,e)}function ew(t,e){t.uniform2iv(this.addr,e)}function tw(t,e){t.uniform3iv(this.addr,e)}function nw(t,e){t.uniform4iv(this.addr,e)}function iw(t,e){t.uniform1uiv(this.addr,e)}function rw(t,e){t.uniform2uiv(this.addr,e)}function aw(t,e){t.uniform3uiv(this.addr,e)}function ow(t,e){t.uniform4uiv(this.addr,e)}function sw(t,e,n){const i=this.cache,r=e.length,a=xu(n,r);bt(i,a)||(t.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||Y0,a[o])}function lw(t,e,n){const i=this.cache,r=e.length,a=xu(n,r);bt(i,a)||(t.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||K0,a[o])}function uw(t,e,n){const i=this.cache,r=e.length,a=xu(n,r);bt(i,a)||(t.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||Q0,a[o])}function cw(t,e,n){const i=this.cache,r=e.length,a=xu(n,r);bt(i,a)||(t.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||$0,a[o])}function dw(t){switch(t){case 5126:return qT;case 35664:return XT;case 35665:return YT;case 35666:return $T;case 35674:return KT;case 35675:return QT;case 35676:return ZT;case 5124:case 35670:return JT;case 35667:case 35671:return ew;case 35668:case 35672:return tw;case 35669:case 35673:return nw;case 5125:return iw;case 36294:return rw;case 36295:return aw;case 36296:return ow;case 35678:case 36198:case 36298:case 36306:case 35682:return sw;case 35679:case 36299:case 36307:return lw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return cw}}class fw{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=jT(n.type)}}class hw{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=dw(n.type)}}class pw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const s=r[a];s.setValue(e,n[s.id],i)}}}const Mc=/(\w+)(\])?(\[|\.)?/g;function Cm(t,e){t.seq.push(e),t.map[e.id]=e}function mw(t,e,n){const i=t.name,r=i.length;for(Mc.lastIndex=0;;){const a=Mc.exec(i),o=Mc.lastIndex;let s=a[1];const l=a[2]==="]",u=a[3];if(l&&(s=s|0),u===void 0||u==="["&&o+2===r){Cm(n,u===void 0?new fw(s,t,e):new hw(s,t,e));break}else{let f=n.map[s];f===void 0&&(f=new pw(s),Cm(n,f)),n=f}}}class El{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(n,r),o=e.getUniformLocation(n,a.name);mw(a,o,this)}}setValue(e,n,i,r){const a=this.map[n];a!==void 0&&a.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let a=0,o=n.length;a!==o;++a){const s=n[a],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,a=e.length;r!==a;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function bm(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const gw=37297;let vw=0;function _w(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let o=r;o<a;o++){const s=o+1;i.push(`${s===e?">":" "} ${s}: ${n[o]}`)}return i.join(`
`)}const Rm=new Ve;function xw(t){$e._getMatrix(Rm,$e.workingColorSpace,t);const e=`mat3( ${Rm.elements.map(n=>n.toFixed(4))} )`;switch($e.getTransfer(t)){case _u:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Pm(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+_w(t.getShaderSource(e),o)}else return r}function yw(t,e){const n=xw(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Sw(t,e){let n;switch(e){case SS:n="Linear";break;case MS:n="Reinhard";break;case ES:n="Cineon";break;case E0:n="ACESFilmic";break;case wS:n="AgX";break;case AS:n="Neutral";break;case TS:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const il=new k;function Mw(){$e.getLuminanceCoefficients(il);const t=il.x.toFixed(4),e=il.y.toFixed(4),n=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ew(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function Tw(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function ww(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=t.getActiveAttrib(e,r),o=a.name;let s=1;a.type===t.FLOAT_MAT2&&(s=2),a.type===t.FLOAT_MAT3&&(s=3),a.type===t.FLOAT_MAT4&&(s=4),n[o]={type:a.type,location:t.getAttribLocation(e,o),locationSize:s}}return n}function Ao(t){return t!==""}function Lm(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Aw=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(t){return t.replace(Aw,bw)}const Cw=new Map;function bw(t,e){let n=We[e];if(n===void 0){const i=Cw.get(e);if(i!==void 0)n=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return af(n)}const Rw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nm(t){return t.replace(Rw,Pw)}function Pw(t,e,n,i){let r="";for(let a=parseInt(e);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Im(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function Lw(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===S0?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===eS?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Dw(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ha:case Ga:e="ENVMAP_TYPE_CUBE";break;case vu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nw(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ga:e="ENVMAP_MODE_REFRACTION";break}return e}function Iw(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case M0:e="ENVMAP_BLENDING_MULTIPLY";break;case xS:e="ENVMAP_BLENDING_MIX";break;case yS:e="ENVMAP_BLENDING_ADD";break}return e}function Uw(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function Fw(t,e,n,i){const r=t.getContext(),a=n.defines;let o=n.vertexShader,s=n.fragmentShader;const l=Lw(n),u=Dw(n),d=Nw(n),f=Iw(n),h=Uw(n),p=Ew(n),v=Tw(a),x=r.createProgram();let m,c,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Ao).join(`
`),m.length>0&&(m+=`
`),c=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Ao).join(`
`),c.length>0&&(c+=`
`)):(m=[Im(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),c=[Im(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==nr?"#define TONE_MAPPING":"",n.toneMapping!==nr?We.tonemapping_pars_fragment:"",n.toneMapping!==nr?Sw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,yw("linearToOutputTexel",n.outputColorSpace),Mw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ao).join(`
`)),o=af(o),o=Lm(o,n),o=Dm(o,n),s=af(s),s=Lm(s,n),s=Dm(s,n),o=Nm(o),s=Nm(s),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,c=["#define varying in",n.glslVersion===qp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===qp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const _=g+m+o,y=g+c+s,L=bm(r,r.VERTEX_SHADER,_),b=bm(r,r.FRAGMENT_SHADER,y);r.attachShader(x,L),r.attachShader(x,b),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(P){if(t.debug.checkShaderErrors){const Y=r.getProgramInfoLog(x).trim(),O=r.getShaderInfoLog(L).trim(),Q=r.getShaderInfoLog(b).trim();let U=!0,I=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,L,b);else{const G=Pm(r,L,"vertex"),A=Pm(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+G+`
`+A)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(O===""||Q==="")&&(I=!1);I&&(P.diagnostics={runnable:U,programLog:Y,vertexShader:{log:O,prefix:m},fragmentShader:{log:Q,prefix:c}})}r.deleteShader(L),r.deleteShader(b),R=new El(r,x),T=ww(r,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,gw)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=vw++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=b,this}let Ow=0;class zw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new kw(e),n.set(e,i)),i}}class kw{constructor(e){this.id=Ow++,this.code=e,this.usedTimes=0}}function Bw(t,e,n,i,r,a,o){const s=new k0,l=new zw,u=new Set,d=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return u.add(T),T===0?"uv":`uv${T}`}function m(T,S,P,Y,O){const Q=Y.fog,U=O.geometry,I=T.isMeshStandardMaterial?Y.environment:null,G=(T.isMeshStandardMaterial?n:e).get(T.envMap||I),A=G&&G.mapping===vu?G.image.height:null,z=v[T.type];T.precision!==null&&(p=r.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ee=W!==void 0?W.length:0;let te=0;U.morphAttributes.position!==void 0&&(te=1),U.morphAttributes.normal!==void 0&&(te=2),U.morphAttributes.color!==void 0&&(te=3);let me,j,ie,oe;if(z){const Qe=Kn[z];me=Qe.vertexShader,j=Qe.fragmentShader}else me=T.vertexShader,j=T.fragmentShader,l.update(T),ie=l.getVertexShaderID(T),oe=l.getFragmentShaderID(T);const re=t.getRenderTarget(),ye=t.state.buffers.depth.getReversed(),Le=O.isInstancedMesh===!0,Ie=O.isBatchedMesh===!0,Ye=!!T.map,ke=!!T.matcap,He=!!G,F=!!T.aoMap,pt=!!T.lightMap,Fe=!!T.bumpMap,Ge=!!T.normalMap,Pe=!!T.displacementMap,rt=!!T.emissiveMap,be=!!T.metalnessMap,C=!!T.roughnessMap,M=T.anisotropy>0,q=T.clearcoat>0,ne=T.dispersion>0,ae=T.iridescence>0,Z=T.sheen>0,Te=T.transmission>0,ve=M&&!!T.anisotropyMap,Se=q&&!!T.clearcoatMap,Xe=q&&!!T.clearcoatNormalMap,ue=q&&!!T.clearcoatRoughnessMap,Ee=ae&&!!T.iridescenceMap,Ne=ae&&!!T.iridescenceThicknessMap,Ue=Z&&!!T.sheenColorMap,V=Z&&!!T.sheenRoughnessMap,se=!!T.specularMap,_e=!!T.specularColorMap,ze=!!T.specularIntensityMap,N=Te&&!!T.transmissionMap,he=Te&&!!T.thicknessMap,K=!!T.gradientMap,J=!!T.alphaMap,ce=T.alphaTest>0,pe=!!T.alphaHash,De=!!T.extensions;let st=nr;T.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(st=t.toneMapping);const Et={shaderID:z,shaderType:T.type,shaderName:T.name,vertexShader:me,fragmentShader:j,defines:T.defines,customVertexShaderID:ie,customFragmentShaderID:oe,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&O._colorsTexture!==null,instancing:Le,instancingColor:Le&&O.instanceColor!==null,instancingMorph:Le&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:re===null?t.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ka,alphaToCoverage:!!T.alphaToCoverage,map:Ye,matcap:ke,envMap:He,envMapMode:He&&G.mapping,envMapCubeUVHeight:A,aoMap:F,lightMap:pt,bumpMap:Fe,normalMap:Ge,displacementMap:h&&Pe,emissiveMap:rt,normalMapObjectSpace:Ge&&T.normalMapType===PS,normalMapTangentSpace:Ge&&T.normalMapType===I0,metalnessMap:be,roughnessMap:C,anisotropy:M,anisotropyMap:ve,clearcoat:q,clearcoatMap:Se,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ue,dispersion:ne,iridescence:ae,iridescenceMap:Ee,iridescenceThicknessMap:Ne,sheen:Z,sheenColorMap:Ue,sheenRoughnessMap:V,specularMap:se,specularColorMap:_e,specularIntensityMap:ze,transmission:Te,transmissionMap:N,thicknessMap:he,gradientMap:K,opaque:T.transparent===!1&&T.blending===Pa&&T.alphaToCoverage===!1,alphaMap:J,alphaTest:ce,alphaHash:pe,combine:T.combine,mapUv:Ye&&x(T.map.channel),aoMapUv:F&&x(T.aoMap.channel),lightMapUv:pt&&x(T.lightMap.channel),bumpMapUv:Fe&&x(T.bumpMap.channel),normalMapUv:Ge&&x(T.normalMap.channel),displacementMapUv:Pe&&x(T.displacementMap.channel),emissiveMapUv:rt&&x(T.emissiveMap.channel),metalnessMapUv:be&&x(T.metalnessMap.channel),roughnessMapUv:C&&x(T.roughnessMap.channel),anisotropyMapUv:ve&&x(T.anisotropyMap.channel),clearcoatMapUv:Se&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:V&&x(T.sheenRoughnessMap.channel),specularMapUv:se&&x(T.specularMap.channel),specularColorMapUv:_e&&x(T.specularColorMap.channel),specularIntensityMapUv:ze&&x(T.specularIntensityMap.channel),transmissionMapUv:N&&x(T.transmissionMap.channel),thicknessMapUv:he&&x(T.thicknessMap.channel),alphaMapUv:J&&x(T.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ge||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(Ye||J),fog:!!Q,useFog:T.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ye,skinning:O.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:te,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:st,decodeVideoTexture:Ye&&T.map.isVideoTexture===!0&&$e.getTransfer(T.map.colorSpace)===at,decodeVideoTextureEmissive:rt&&T.emissiveMap.isVideoTexture===!0&&$e.getTransfer(T.emissiveMap.colorSpace)===at,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===hi,flipSided:T.side===un,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:De&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&T.extensions.multiDraw===!0||Ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Et.vertexUv1s=u.has(1),Et.vertexUv2s=u.has(2),Et.vertexUv3s=u.has(3),u.clear(),Et}function c(T){const S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(const P in T.defines)S.push(P),S.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(g(S,T),_(S,T),S.push(t.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function g(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function _(T,S){s.disableAll(),S.supportsVertexTextures&&s.enable(0),S.instancing&&s.enable(1),S.instancingColor&&s.enable(2),S.instancingMorph&&s.enable(3),S.matcap&&s.enable(4),S.envMap&&s.enable(5),S.normalMapObjectSpace&&s.enable(6),S.normalMapTangentSpace&&s.enable(7),S.clearcoat&&s.enable(8),S.iridescence&&s.enable(9),S.alphaTest&&s.enable(10),S.vertexColors&&s.enable(11),S.vertexAlphas&&s.enable(12),S.vertexUv1s&&s.enable(13),S.vertexUv2s&&s.enable(14),S.vertexUv3s&&s.enable(15),S.vertexTangents&&s.enable(16),S.anisotropy&&s.enable(17),S.alphaHash&&s.enable(18),S.batching&&s.enable(19),S.dispersion&&s.enable(20),S.batchingColor&&s.enable(21),T.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reverseDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),T.push(s.mask)}function y(T){const S=v[T.type];let P;if(S){const Y=Kn[S];P=MM.clone(Y.uniforms)}else P=T.uniforms;return P}function L(T,S){let P;for(let Y=0,O=d.length;Y<O;Y++){const Q=d[Y];if(Q.cacheKey===S){P=Q,++P.usedTimes;break}}return P===void 0&&(P=new Fw(t,S,T,a),d.push(P)),P}function b(T){if(--T.usedTimes===0){const S=d.indexOf(T);d[S]=d[d.length-1],d.pop(),T.destroy()}}function w(T){l.remove(T)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:c,getUniforms:y,acquireProgram:L,releaseProgram:b,releaseShaderCache:w,programs:d,dispose:R}}function Vw(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let s=t.get(o);return s===void 0&&(s={},t.set(o,s)),s}function i(o){t.delete(o)}function r(o,s,l){t.get(o)[s]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:a}}function Hw(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Um(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Fm(){const t=[];let e=0;const n=[],i=[],r=[];function a(){e=0,n.length=0,i.length=0,r.length=0}function o(f,h,p,v,x,m){let c=t[e];return c===void 0?(c={id:f.id,object:f,geometry:h,material:p,groupOrder:v,renderOrder:f.renderOrder,z:x,group:m},t[e]=c):(c.id=f.id,c.object=f,c.geometry=h,c.material=p,c.groupOrder=v,c.renderOrder=f.renderOrder,c.z=x,c.group=m),e++,c}function s(f,h,p,v,x,m){const c=o(f,h,p,v,x,m);p.transmission>0?i.push(c):p.transparent===!0?r.push(c):n.push(c)}function l(f,h,p,v,x,m){const c=o(f,h,p,v,x,m);p.transmission>0?i.unshift(c):p.transparent===!0?r.unshift(c):n.unshift(c)}function u(f,h){n.length>1&&n.sort(f||Hw),i.length>1&&i.sort(h||Um),r.length>1&&r.sort(h||Um)}function d(){for(let f=e,h=t.length;f<h;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:s,unshift:l,finish:d,sort:u}}function Gw(){let t=new WeakMap;function e(i,r){const a=t.get(i);let o;return a===void 0?(o=new Fm,t.set(i,[o])):r>=a.length?(o=new Fm,a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Ww(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new k,color:new je};break;case"SpotLight":n={position:new k,direction:new k,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new je,groundColor:new je};break;case"RectAreaLight":n={color:new je,position:new k,halfWidth:new k,halfHeight:new k};break}return t[e.id]=n,n}}}function jw(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let qw=0;function Xw(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Yw(t){const e=new Ww,n=jw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new k);const r=new k,a=new nt,o=new nt;function s(u){let d=0,f=0,h=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,v=0,x=0,m=0,c=0,g=0,_=0,y=0,L=0,b=0,w=0;u.sort(Xw);for(let T=0,S=u.length;T<S;T++){const P=u[T],Y=P.color,O=P.intensity,Q=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=Y.r*O,f+=Y.g*O,h+=Y.b*O;else if(P.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(P.sh.coefficients[I],O);w++}else if(P.isDirectionalLight){const I=e.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,A=n.get(P);A.shadowIntensity=G.intensity,A.shadowBias=G.bias,A.shadowNormalBias=G.normalBias,A.shadowRadius=G.radius,A.shadowMapSize=G.mapSize,i.directionalShadow[p]=A,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=P.shadow.matrix,g++}i.directional[p]=I,p++}else if(P.isSpotLight){const I=e.get(P);I.position.setFromMatrixPosition(P.matrixWorld),I.color.copy(Y).multiplyScalar(O),I.distance=Q,I.coneCos=Math.cos(P.angle),I.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),I.decay=P.decay,i.spot[x]=I;const G=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,G.updateMatrices(P),P.castShadow&&b++),i.spotLightMatrix[x]=G.matrix,P.castShadow){const A=n.get(P);A.shadowIntensity=G.intensity,A.shadowBias=G.bias,A.shadowNormalBias=G.normalBias,A.shadowRadius=G.radius,A.shadowMapSize=G.mapSize,i.spotShadow[x]=A,i.spotShadowMap[x]=U,y++}x++}else if(P.isRectAreaLight){const I=e.get(P);I.color.copy(Y).multiplyScalar(O),I.halfWidth.set(P.width*.5,0,0),I.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=I,m++}else if(P.isPointLight){const I=e.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),I.distance=P.distance,I.decay=P.decay,P.castShadow){const G=P.shadow,A=n.get(P);A.shadowIntensity=G.intensity,A.shadowBias=G.bias,A.shadowNormalBias=G.normalBias,A.shadowRadius=G.radius,A.shadowMapSize=G.mapSize,A.shadowCameraNear=G.camera.near,A.shadowCameraFar=G.camera.far,i.pointShadow[v]=A,i.pointShadowMap[v]=U,i.pointShadowMatrix[v]=P.shadow.matrix,_++}i.point[v]=I,v++}else if(P.isHemisphereLight){const I=e.get(P);I.skyColor.copy(P.color).multiplyScalar(O),I.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[c]=I,c++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;const R=i.hash;(R.directionalLength!==p||R.pointLength!==v||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==c||R.numDirectionalShadows!==g||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==L||R.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=v,i.hemi.length=c,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+L-b,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,R.directionalLength=p,R.pointLength=v,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=c,R.numDirectionalShadows=g,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=L,R.numLightProbes=w,i.version=qw++)}function l(u,d){let f=0,h=0,p=0,v=0,x=0;const m=d.matrixWorldInverse;for(let c=0,g=u.length;c<g;c++){const _=u[c];if(_.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(_.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const y=i.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),a.copy(_.matrixWorld),a.premultiply(m),o.extractRotation(a),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){const y=i.point[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:s,setupView:l,state:i}}function Om(t){const e=new Yw(t),n=[],i=[];function r(d){u.camera=d,n.length=0,i.length=0}function a(d){n.push(d)}function o(d){i.push(d)}function s(){e.setup(n)}function l(d){e.setupView(n,d)}const u={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:s,setupLightsView:l,pushLight:a,pushShadow:o}}function $w(t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let s;return o===void 0?(s=new Om(t),e.set(r,[s])):a>=o.length?(s=new Om(t),o.push(s)):s=o[a],s}function i(){e=new WeakMap}return{get:n,dispose:i}}class Kw extends gs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qw extends gs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jw=`uniform sampler2D shadow_pass;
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
}`;function eA(t,e,n){let i=new gh;const r=new Je,a=new Je,o=new ot,s=new Kw({depthPacking:RS}),l=new Qw,u={},d=n.maxTextureSize,f={[ar]:un,[un]:ar,[hi]:hi},h=new or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Zw,fragmentShader:Jw}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const v=new cr;v.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new rn(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=S0;let c=this.type;this.render=function(b,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const T=t.getRenderTarget(),S=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),Y=t.state;Y.setBlending(tr),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const O=c!==ci&&this.type===ci,Q=c===ci&&this.type!==ci;for(let U=0,I=b.length;U<I;U++){const G=b[U],A=G.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;r.copy(A.mapSize);const z=A.getFrameExtents();if(r.multiply(z),a.copy(A.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/z.x),r.x=a.x*z.x,A.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/z.y),r.y=a.y*z.y,A.mapSize.y=a.y)),A.map===null||O===!0||Q===!0){const ee=this.type!==ci?{minFilter:_n,magFilter:_n}:{};A.map!==null&&A.map.dispose(),A.map=new Vr(r.x,r.y,ee),A.map.texture.name=G.name+".shadowMap",A.camera.updateProjectionMatrix()}t.setRenderTarget(A.map),t.clear();const W=A.getViewportCount();for(let ee=0;ee<W;ee++){const te=A.getViewport(ee);o.set(a.x*te.x,a.y*te.y,a.x*te.z,a.y*te.w),Y.viewport(o),A.updateMatrices(G,ee),i=A.getFrustum(),y(w,R,A.camera,G,this.type)}A.isPointLightShadow!==!0&&this.type===ci&&g(A,R),A.needsUpdate=!1}c=this.type,m.needsUpdate=!1,t.setRenderTarget(T,S,P)};function g(b,w){const R=e.update(x);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Vr(r.x,r.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(w,null,R,h,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(w,null,R,p,x,null)}function _(b,w,R,T){let S=null;const P=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?l:s,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const Y=S.uuid,O=w.uuid;let Q=u[Y];Q===void 0&&(Q={},u[Y]=Q);let U=Q[O];U===void 0&&(U=S.clone(),Q[O]=U,w.addEventListener("dispose",L)),S=U}if(S.visible=w.visible,S.wireframe=w.wireframe,T===ci?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:f[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const Y=t.properties.get(S);Y.light=R}return S}function y(b,w,R,T,S){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===ci)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const O=e.update(b),Q=b.material;if(Array.isArray(Q)){const U=O.groups;for(let I=0,G=U.length;I<G;I++){const A=U[I],z=Q[A.materialIndex];if(z&&z.visible){const W=_(b,z,T,S);b.onBeforeShadow(t,b,w,R,O,W,A),t.renderBufferDirect(R,null,O,W,b,A),b.onAfterShadow(t,b,w,R,O,W,A)}}}else if(Q.visible){const U=_(b,Q,T,S);b.onBeforeShadow(t,b,w,R,O,U,null),t.renderBufferDirect(R,null,O,U,b,null),b.onAfterShadow(t,b,w,R,O,U,null)}}const Y=b.children;for(let O=0,Q=Y.length;O<Q;O++)y(Y[O],w,R,T,S)}function L(b){b.target.removeEventListener("dispose",L);for(const R in u){const T=u[R],S=b.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}const tA={[Md]:Ed,[Td]:Cd,[wd]:bd,[Va]:Ad,[Ed]:Md,[Cd]:Td,[bd]:wd,[Ad]:Va};function nA(t,e){function n(){let N=!1;const he=new ot;let K=null;const J=new ot(0,0,0,0);return{setMask:function(ce){K!==ce&&!N&&(t.colorMask(ce,ce,ce,ce),K=ce)},setLocked:function(ce){N=ce},setClear:function(ce,pe,De,st,Et){Et===!0&&(ce*=st,pe*=st,De*=st),he.set(ce,pe,De,st),J.equals(he)===!1&&(t.clearColor(ce,pe,De,st),J.copy(he))},reset:function(){N=!1,K=null,J.set(-1,0,0,0)}}}function i(){let N=!1,he=!1,K=null,J=null,ce=null;return{setReversed:function(pe){if(he!==pe){const De=e.get("EXT_clip_control");he?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);const st=ce;ce=null,this.setClear(st)}he=pe},getReversed:function(){return he},setTest:function(pe){pe?re(t.DEPTH_TEST):ye(t.DEPTH_TEST)},setMask:function(pe){K!==pe&&!N&&(t.depthMask(pe),K=pe)},setFunc:function(pe){if(he&&(pe=tA[pe]),J!==pe){switch(pe){case Md:t.depthFunc(t.NEVER);break;case Ed:t.depthFunc(t.ALWAYS);break;case Td:t.depthFunc(t.LESS);break;case Va:t.depthFunc(t.LEQUAL);break;case wd:t.depthFunc(t.EQUAL);break;case Ad:t.depthFunc(t.GEQUAL);break;case Cd:t.depthFunc(t.GREATER);break;case bd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}J=pe}},setLocked:function(pe){N=pe},setClear:function(pe){ce!==pe&&(he&&(pe=1-pe),t.clearDepth(pe),ce=pe)},reset:function(){N=!1,K=null,J=null,ce=null,he=!1}}}function r(){let N=!1,he=null,K=null,J=null,ce=null,pe=null,De=null,st=null,Et=null;return{setTest:function(Qe){N||(Qe?re(t.STENCIL_TEST):ye(t.STENCIL_TEST))},setMask:function(Qe){he!==Qe&&!N&&(t.stencilMask(Qe),he=Qe)},setFunc:function(Qe,cn,Dn){(K!==Qe||J!==cn||ce!==Dn)&&(t.stencilFunc(Qe,cn,Dn),K=Qe,J=cn,ce=Dn)},setOp:function(Qe,cn,Dn){(pe!==Qe||De!==cn||st!==Dn)&&(t.stencilOp(Qe,cn,Dn),pe=Qe,De=cn,st=Dn)},setLocked:function(Qe){N=Qe},setClear:function(Qe){Et!==Qe&&(t.clearStencil(Qe),Et=Qe)},reset:function(){N=!1,he=null,K=null,J=null,ce=null,pe=null,De=null,st=null,Et=null}}}const a=new n,o=new i,s=new r,l=new WeakMap,u=new WeakMap;let d={},f={},h=new WeakMap,p=[],v=null,x=!1,m=null,c=null,g=null,_=null,y=null,L=null,b=null,w=new je(0,0,0),R=0,T=!1,S=null,P=null,Y=null,O=null,Q=null;const U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,G=0;const A=t.getParameter(t.VERSION);A.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(A)[1]),I=G>=1):A.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),I=G>=2);let z=null,W={};const ee=t.getParameter(t.SCISSOR_BOX),te=t.getParameter(t.VIEWPORT),me=new ot().fromArray(ee),j=new ot().fromArray(te);function ie(N,he,K,J){const ce=new Uint8Array(4),pe=t.createTexture();t.bindTexture(N,pe),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let De=0;De<K;De++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(he,0,t.RGBA,1,1,J,0,t.RGBA,t.UNSIGNED_BYTE,ce):t.texImage2D(he+De,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ce);return pe}const oe={};oe[t.TEXTURE_2D]=ie(t.TEXTURE_2D,t.TEXTURE_2D,1),oe[t.TEXTURE_CUBE_MAP]=ie(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[t.TEXTURE_2D_ARRAY]=ie(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),oe[t.TEXTURE_3D]=ie(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),re(t.DEPTH_TEST),o.setFunc(Va),Fe(!1),Ge(Bp),re(t.CULL_FACE),F(tr);function re(N){d[N]!==!0&&(t.enable(N),d[N]=!0)}function ye(N){d[N]!==!1&&(t.disable(N),d[N]=!1)}function Le(N,he){return f[N]!==he?(t.bindFramebuffer(N,he),f[N]=he,N===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=he),N===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=he),!0):!1}function Ie(N,he){let K=p,J=!1;if(N){K=h.get(he),K===void 0&&(K=[],h.set(he,K));const ce=N.textures;if(K.length!==ce.length||K[0]!==t.COLOR_ATTACHMENT0){for(let pe=0,De=ce.length;pe<De;pe++)K[pe]=t.COLOR_ATTACHMENT0+pe;K.length=ce.length,J=!0}}else K[0]!==t.BACK&&(K[0]=t.BACK,J=!0);J&&t.drawBuffers(K)}function Ye(N){return v!==N?(t.useProgram(N),v=N,!0):!1}const ke={[wr]:t.FUNC_ADD,[nS]:t.FUNC_SUBTRACT,[iS]:t.FUNC_REVERSE_SUBTRACT};ke[rS]=t.MIN,ke[aS]=t.MAX;const He={[oS]:t.ZERO,[sS]:t.ONE,[lS]:t.SRC_COLOR,[yd]:t.SRC_ALPHA,[pS]:t.SRC_ALPHA_SATURATE,[fS]:t.DST_COLOR,[cS]:t.DST_ALPHA,[uS]:t.ONE_MINUS_SRC_COLOR,[Sd]:t.ONE_MINUS_SRC_ALPHA,[hS]:t.ONE_MINUS_DST_COLOR,[dS]:t.ONE_MINUS_DST_ALPHA,[mS]:t.CONSTANT_COLOR,[gS]:t.ONE_MINUS_CONSTANT_COLOR,[vS]:t.CONSTANT_ALPHA,[_S]:t.ONE_MINUS_CONSTANT_ALPHA};function F(N,he,K,J,ce,pe,De,st,Et,Qe){if(N===tr){x===!0&&(ye(t.BLEND),x=!1);return}if(x===!1&&(re(t.BLEND),x=!0),N!==tS){if(N!==m||Qe!==T){if((c!==wr||y!==wr)&&(t.blendEquation(t.FUNC_ADD),c=wr,y=wr),Qe)switch(N){case Pa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Vp:t.blendFunc(t.ONE,t.ONE);break;case Hp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Gp:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Pa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Vp:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Hp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Gp:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}g=null,_=null,L=null,b=null,w.set(0,0,0),R=0,m=N,T=Qe}return}ce=ce||he,pe=pe||K,De=De||J,(he!==c||ce!==y)&&(t.blendEquationSeparate(ke[he],ke[ce]),c=he,y=ce),(K!==g||J!==_||pe!==L||De!==b)&&(t.blendFuncSeparate(He[K],He[J],He[pe],He[De]),g=K,_=J,L=pe,b=De),(st.equals(w)===!1||Et!==R)&&(t.blendColor(st.r,st.g,st.b,Et),w.copy(st),R=Et),m=N,T=!1}function pt(N,he){N.side===hi?ye(t.CULL_FACE):re(t.CULL_FACE);let K=N.side===un;he&&(K=!K),Fe(K),N.blending===Pa&&N.transparent===!1?F(tr):F(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),a.setMask(N.colorWrite);const J=N.stencilWrite;s.setTest(J),J&&(s.setMask(N.stencilWriteMask),s.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),s.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?re(t.SAMPLE_ALPHA_TO_COVERAGE):ye(t.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(N){S!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),S=N)}function Ge(N){N!==Zy?(re(t.CULL_FACE),N!==P&&(N===Bp?t.cullFace(t.BACK):N===Jy?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ye(t.CULL_FACE),P=N}function Pe(N){N!==Y&&(I&&t.lineWidth(N),Y=N)}function rt(N,he,K){N?(re(t.POLYGON_OFFSET_FILL),(O!==he||Q!==K)&&(t.polygonOffset(he,K),O=he,Q=K)):ye(t.POLYGON_OFFSET_FILL)}function be(N){N?re(t.SCISSOR_TEST):ye(t.SCISSOR_TEST)}function C(N){N===void 0&&(N=t.TEXTURE0+U-1),z!==N&&(t.activeTexture(N),z=N)}function M(N,he,K){K===void 0&&(z===null?K=t.TEXTURE0+U-1:K=z);let J=W[K];J===void 0&&(J={type:void 0,texture:void 0},W[K]=J),(J.type!==N||J.texture!==he)&&(z!==K&&(t.activeTexture(K),z=K),t.bindTexture(N,he||oe[N]),J.type=N,J.texture=he)}function q(){const N=W[z];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ne(){try{t.compressedTexImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{t.compressedTexImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{t.texSubImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{t.texSubImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xe(){try{t.texStorage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{t.texStorage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{t.texImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ne(){try{t.texImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(N){me.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),me.copy(N))}function V(N){j.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),j.copy(N))}function se(N,he){let K=u.get(he);K===void 0&&(K=new WeakMap,u.set(he,K));let J=K.get(N);J===void 0&&(J=t.getUniformBlockIndex(he,N.name),K.set(N,J))}function _e(N,he){const J=u.get(he).get(N);l.get(he)!==J&&(t.uniformBlockBinding(he,J,N.__bindingPointIndex),l.set(he,J))}function ze(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},z=null,W={},f={},h=new WeakMap,p=[],v=null,x=!1,m=null,c=null,g=null,_=null,y=null,L=null,b=null,w=new je(0,0,0),R=0,T=!1,S=null,P=null,Y=null,O=null,Q=null,me.set(0,0,t.canvas.width,t.canvas.height),j.set(0,0,t.canvas.width,t.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:re,disable:ye,bindFramebuffer:Le,drawBuffers:Ie,useProgram:Ye,setBlending:F,setMaterial:pt,setFlipSided:Fe,setCullFace:Ge,setLineWidth:Pe,setPolygonOffset:rt,setScissorTest:be,activeTexture:C,bindTexture:M,unbindTexture:q,compressedTexImage2D:ne,compressedTexImage3D:ae,texImage2D:Ee,texImage3D:Ne,updateUBOMapping:se,uniformBlockBinding:_e,texStorage2D:Xe,texStorage3D:ue,texSubImage2D:Z,texSubImage3D:Te,compressedTexSubImage2D:ve,compressedTexSubImage3D:Se,scissor:Ue,viewport:V,reset:ze}}function zm(t,e,n,i){const r=iA(i);switch(n){case b0:return t*e;case P0:return t*e;case L0:return t*e*2;case dh:return t*e/r.components*r.byteLength;case fh:return t*e/r.components*r.byteLength;case D0:return t*e*2/r.components*r.byteLength;case hh:return t*e*2/r.components*r.byteLength;case R0:return t*e*3/r.components*r.byteLength;case Hn:return t*e*4/r.components*r.byteLength;case ph:return t*e*4/r.components*r.byteLength;case _l:case xl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case yl:case Sl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Nd:case Ud:return Math.max(t,16)*Math.max(e,8)/4;case Dd:case Id:return Math.max(t,8)*Math.max(e,8)/2;case Fd:case Od:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case zd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case kd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Wd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case jd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case qd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Xd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case $d:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Qd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Zd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ml:case Jd:case ef:return Math.ceil(t/4)*Math.ceil(e/4)*16;case N0:case tf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case nf:case rf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function iA(t){switch(t){case Ti:case w0:return{byteLength:1,components:1};case os:case A0:case ps:return{byteLength:2,components:1};case uh:case ch:return{byteLength:2,components:4};case Br:case lh:case Jn:return{byteLength:4,components:1};case C0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function rA(t,e,n,i,r,a,o){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Je,d=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,M){return p?new OffscreenCanvas(C,M):Zl("canvas")}function x(C,M,q){let ne=1;const ae=be(C);if((ae.width>q||ae.height>q)&&(ne=q/Math.max(ae.width,ae.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(ne*ae.width),Te=Math.floor(ne*ae.height);f===void 0&&(f=v(Z,Te));const ve=M?v(Z,Te):f;return ve.width=Z,ve.height=Te,ve.getContext("2d").drawImage(C,0,0,Z,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Z+"x"+Te+")."),ve}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function m(C){return C.generateMipmaps}function c(C){t.generateMipmap(C)}function g(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(C,M,q,ne,ae=!1){if(C!==null){if(t[C]!==void 0)return t[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=M;if(M===t.RED&&(q===t.FLOAT&&(Z=t.R32F),q===t.HALF_FLOAT&&(Z=t.R16F),q===t.UNSIGNED_BYTE&&(Z=t.R8)),M===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&(Z=t.R8UI),q===t.UNSIGNED_SHORT&&(Z=t.R16UI),q===t.UNSIGNED_INT&&(Z=t.R32UI),q===t.BYTE&&(Z=t.R8I),q===t.SHORT&&(Z=t.R16I),q===t.INT&&(Z=t.R32I)),M===t.RG&&(q===t.FLOAT&&(Z=t.RG32F),q===t.HALF_FLOAT&&(Z=t.RG16F),q===t.UNSIGNED_BYTE&&(Z=t.RG8)),M===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&(Z=t.RG8UI),q===t.UNSIGNED_SHORT&&(Z=t.RG16UI),q===t.UNSIGNED_INT&&(Z=t.RG32UI),q===t.BYTE&&(Z=t.RG8I),q===t.SHORT&&(Z=t.RG16I),q===t.INT&&(Z=t.RG32I)),M===t.RGB_INTEGER&&(q===t.UNSIGNED_BYTE&&(Z=t.RGB8UI),q===t.UNSIGNED_SHORT&&(Z=t.RGB16UI),q===t.UNSIGNED_INT&&(Z=t.RGB32UI),q===t.BYTE&&(Z=t.RGB8I),q===t.SHORT&&(Z=t.RGB16I),q===t.INT&&(Z=t.RGB32I)),M===t.RGBA_INTEGER&&(q===t.UNSIGNED_BYTE&&(Z=t.RGBA8UI),q===t.UNSIGNED_SHORT&&(Z=t.RGBA16UI),q===t.UNSIGNED_INT&&(Z=t.RGBA32UI),q===t.BYTE&&(Z=t.RGBA8I),q===t.SHORT&&(Z=t.RGBA16I),q===t.INT&&(Z=t.RGBA32I)),M===t.RGB&&q===t.UNSIGNED_INT_5_9_9_9_REV&&(Z=t.RGB9_E5),M===t.RGBA){const Te=ae?_u:$e.getTransfer(ne);q===t.FLOAT&&(Z=t.RGBA32F),q===t.HALF_FLOAT&&(Z=t.RGBA16F),q===t.UNSIGNED_BYTE&&(Z=Te===at?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT_4_4_4_4&&(Z=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&(Z=t.RGB5_A1)}return(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(C,M){let q;return C?M===null||M===Br||M===Wa?q=t.DEPTH24_STENCIL8:M===Jn?q=t.DEPTH32F_STENCIL8:M===os&&(q=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Br||M===Wa?q=t.DEPTH_COMPONENT24:M===Jn?q=t.DEPTH_COMPONENT32F:M===os&&(q=t.DEPTH_COMPONENT16),q}function L(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==Zn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function b(C){const M=C.target;M.removeEventListener("dispose",b),R(M),M.isVideoTexture&&d.delete(M)}function w(C){const M=C.target;M.removeEventListener("dispose",w),S(M)}function R(C){const M=i.get(C);if(M.__webglInit===void 0)return;const q=C.source,ne=h.get(q);if(ne){const ae=ne[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&T(C),Object.keys(ne).length===0&&h.delete(q)}i.remove(C)}function T(C){const M=i.get(C);t.deleteTexture(M.__webglTexture);const q=C.source,ne=h.get(q);delete ne[M.__cacheKey],o.memory.textures--}function S(C){const M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let ae=0;ae<M.__webglFramebuffer[ne].length;ae++)t.deleteFramebuffer(M.__webglFramebuffer[ne][ae]);else t.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)t.deleteFramebuffer(M.__webglFramebuffer[ne]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const q=C.textures;for(let ne=0,ae=q.length;ne<ae;ne++){const Z=i.get(q[ne]);Z.__webglTexture&&(t.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(q[ne])}i.remove(C)}let P=0;function Y(){P=0}function O(){const C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function Q(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function U(C,M){const q=i.get(C);if(C.isVideoTexture&&Pe(C),C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){const ne=C.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(q,C,M);return}}n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+M)}function I(C,M){const q=i.get(C);if(C.version>0&&q.__version!==C.version){j(q,C,M);return}n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+M)}function G(C,M){const q=i.get(C);if(C.version>0&&q.__version!==C.version){j(q,C,M);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+M)}function A(C,M){const q=i.get(C);if(C.version>0&&q.__version!==C.version){ie(q,C,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+M)}const z={[Kl]:t.REPEAT,[Pr]:t.CLAMP_TO_EDGE,[Ld]:t.MIRRORED_REPEAT},W={[_n]:t.NEAREST,[CS]:t.NEAREST_MIPMAP_NEAREST,[Os]:t.NEAREST_MIPMAP_LINEAR,[Zn]:t.LINEAR,[Ku]:t.LINEAR_MIPMAP_NEAREST,[Lr]:t.LINEAR_MIPMAP_LINEAR},ee={[LS]:t.NEVER,[OS]:t.ALWAYS,[DS]:t.LESS,[U0]:t.LEQUAL,[NS]:t.EQUAL,[FS]:t.GEQUAL,[IS]:t.GREATER,[US]:t.NOTEQUAL};function te(C,M){if(M.type===Jn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Zn||M.magFilter===Ku||M.magFilter===Os||M.magFilter===Lr||M.minFilter===Zn||M.minFilter===Ku||M.minFilter===Os||M.minFilter===Lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,z[M.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,z[M.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,z[M.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,W[M.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,W[M.minFilter]),M.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_n||M.minFilter!==Os&&M.minFilter!==Lr||M.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function me(C,M){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",b));const ne=M.source;let ae=h.get(ne);ae===void 0&&(ae={},h.set(ne,ae));const Z=Q(M);if(Z!==C.__cacheKey){ae[Z]===void 0&&(ae[Z]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ae[Z].usedTimes++;const Te=ae[C.__cacheKey];Te!==void 0&&(ae[C.__cacheKey].usedTimes--,Te.usedTimes===0&&T(M)),C.__cacheKey=Z,C.__webglTexture=ae[Z].texture}return q}function j(C,M,q){let ne=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=t.TEXTURE_3D);const ae=me(C,M),Z=M.source;n.bindTexture(ne,C.__webglTexture,t.TEXTURE0+q);const Te=i.get(Z);if(Z.version!==Te.__version||ae===!0){n.activeTexture(t.TEXTURE0+q);const ve=$e.getPrimaries($e.workingColorSpace),Se=M.colorSpace===Vi?null:$e.getPrimaries(M.colorSpace),Xe=M.colorSpace===Vi||ve===Se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ue=x(M.image,!1,r.maxTextureSize);ue=rt(M,ue);const Ee=a.convert(M.format,M.colorSpace),Ne=a.convert(M.type);let Ue=_(M.internalFormat,Ee,Ne,M.colorSpace,M.isVideoTexture);te(ne,M);let V;const se=M.mipmaps,_e=M.isVideoTexture!==!0,ze=Te.__version===void 0||ae===!0,N=Z.dataReady,he=L(M,ue);if(M.isDepthTexture)Ue=y(M.format===ja,M.type),ze&&(_e?n.texStorage2D(t.TEXTURE_2D,1,Ue,ue.width,ue.height):n.texImage2D(t.TEXTURE_2D,0,Ue,ue.width,ue.height,0,Ee,Ne,null));else if(M.isDataTexture)if(se.length>0){_e&&ze&&n.texStorage2D(t.TEXTURE_2D,he,Ue,se[0].width,se[0].height);for(let K=0,J=se.length;K<J;K++)V=se[K],_e?N&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,V.width,V.height,Ee,Ne,V.data):n.texImage2D(t.TEXTURE_2D,K,Ue,V.width,V.height,0,Ee,Ne,V.data);M.generateMipmaps=!1}else _e?(ze&&n.texStorage2D(t.TEXTURE_2D,he,Ue,ue.width,ue.height),N&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue.width,ue.height,Ee,Ne,ue.data)):n.texImage2D(t.TEXTURE_2D,0,Ue,ue.width,ue.height,0,Ee,Ne,ue.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){_e&&ze&&n.texStorage3D(t.TEXTURE_2D_ARRAY,he,Ue,se[0].width,se[0].height,ue.depth);for(let K=0,J=se.length;K<J;K++)if(V=se[K],M.format!==Hn)if(Ee!==null)if(_e){if(N)if(M.layerUpdates.size>0){const ce=zm(V.width,V.height,M.format,M.type);for(const pe of M.layerUpdates){const De=V.data.subarray(pe*ce/V.data.BYTES_PER_ELEMENT,(pe+1)*ce/V.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,pe,V.width,V.height,1,Ee,De)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,V.width,V.height,ue.depth,Ee,V.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,K,Ue,V.width,V.height,ue.depth,0,V.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?N&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,V.width,V.height,ue.depth,Ee,Ne,V.data):n.texImage3D(t.TEXTURE_2D_ARRAY,K,Ue,V.width,V.height,ue.depth,0,Ee,Ne,V.data)}else{_e&&ze&&n.texStorage2D(t.TEXTURE_2D,he,Ue,se[0].width,se[0].height);for(let K=0,J=se.length;K<J;K++)V=se[K],M.format!==Hn?Ee!==null?_e?N&&n.compressedTexSubImage2D(t.TEXTURE_2D,K,0,0,V.width,V.height,Ee,V.data):n.compressedTexImage2D(t.TEXTURE_2D,K,Ue,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?N&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,V.width,V.height,Ee,Ne,V.data):n.texImage2D(t.TEXTURE_2D,K,Ue,V.width,V.height,0,Ee,Ne,V.data)}else if(M.isDataArrayTexture)if(_e){if(ze&&n.texStorage3D(t.TEXTURE_2D_ARRAY,he,Ue,ue.width,ue.height,ue.depth),N)if(M.layerUpdates.size>0){const K=zm(ue.width,ue.height,M.format,M.type);for(const J of M.layerUpdates){const ce=ue.data.subarray(J*K/ue.data.BYTES_PER_ELEMENT,(J+1)*K/ue.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,J,ue.width,ue.height,1,Ee,Ne,ce)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ee,Ne,ue.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ue,ue.width,ue.height,ue.depth,0,Ee,Ne,ue.data);else if(M.isData3DTexture)_e?(ze&&n.texStorage3D(t.TEXTURE_3D,he,Ue,ue.width,ue.height,ue.depth),N&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ee,Ne,ue.data)):n.texImage3D(t.TEXTURE_3D,0,Ue,ue.width,ue.height,ue.depth,0,Ee,Ne,ue.data);else if(M.isFramebufferTexture){if(ze)if(_e)n.texStorage2D(t.TEXTURE_2D,he,Ue,ue.width,ue.height);else{let K=ue.width,J=ue.height;for(let ce=0;ce<he;ce++)n.texImage2D(t.TEXTURE_2D,ce,Ue,K,J,0,Ee,Ne,null),K>>=1,J>>=1}}else if(se.length>0){if(_e&&ze){const K=be(se[0]);n.texStorage2D(t.TEXTURE_2D,he,Ue,K.width,K.height)}for(let K=0,J=se.length;K<J;K++)V=se[K],_e?N&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,Ee,Ne,V):n.texImage2D(t.TEXTURE_2D,K,Ue,Ee,Ne,V);M.generateMipmaps=!1}else if(_e){if(ze){const K=be(ue);n.texStorage2D(t.TEXTURE_2D,he,Ue,K.width,K.height)}N&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ee,Ne,ue)}else n.texImage2D(t.TEXTURE_2D,0,Ue,Ee,Ne,ue);m(M)&&c(ne),Te.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ie(C,M,q){if(M.image.length!==6)return;const ne=me(C,M),ae=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+q);const Z=i.get(ae);if(ae.version!==Z.__version||ne===!0){n.activeTexture(t.TEXTURE0+q);const Te=$e.getPrimaries($e.workingColorSpace),ve=M.colorSpace===Vi?null:$e.getPrimaries(M.colorSpace),Se=M.colorSpace===Vi||Te===ve?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Xe=M.isCompressedTexture||M.image[0].isCompressedTexture,ue=M.image[0]&&M.image[0].isDataTexture,Ee=[];for(let J=0;J<6;J++)!Xe&&!ue?Ee[J]=x(M.image[J],!0,r.maxCubemapSize):Ee[J]=ue?M.image[J].image:M.image[J],Ee[J]=rt(M,Ee[J]);const Ne=Ee[0],Ue=a.convert(M.format,M.colorSpace),V=a.convert(M.type),se=_(M.internalFormat,Ue,V,M.colorSpace),_e=M.isVideoTexture!==!0,ze=Z.__version===void 0||ne===!0,N=ae.dataReady;let he=L(M,Ne);te(t.TEXTURE_CUBE_MAP,M);let K;if(Xe){_e&&ze&&n.texStorage2D(t.TEXTURE_CUBE_MAP,he,se,Ne.width,Ne.height);for(let J=0;J<6;J++){K=Ee[J].mipmaps;for(let ce=0;ce<K.length;ce++){const pe=K[ce];M.format!==Hn?Ue!==null?_e?N&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,0,0,pe.width,pe.height,Ue,pe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,se,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?N&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,0,0,pe.width,pe.height,Ue,V,pe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,se,pe.width,pe.height,0,Ue,V,pe.data)}}}else{if(K=M.mipmaps,_e&&ze){K.length>0&&he++;const J=be(Ee[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,he,se,J.width,J.height)}for(let J=0;J<6;J++)if(ue){_e?N&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ee[J].width,Ee[J].height,Ue,V,Ee[J].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,se,Ee[J].width,Ee[J].height,0,Ue,V,Ee[J].data);for(let ce=0;ce<K.length;ce++){const De=K[ce].image[J].image;_e?N&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,0,0,De.width,De.height,Ue,V,De.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,se,De.width,De.height,0,Ue,V,De.data)}}else{_e?N&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ue,V,Ee[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,se,Ue,V,Ee[J]);for(let ce=0;ce<K.length;ce++){const pe=K[ce];_e?N&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,0,0,Ue,V,pe.image[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,se,Ue,V,pe.image[J])}}}m(M)&&c(t.TEXTURE_CUBE_MAP),Z.__version=ae.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function oe(C,M,q,ne,ae,Z){const Te=a.convert(q.format,q.colorSpace),ve=a.convert(q.type),Se=_(q.internalFormat,Te,ve,q.colorSpace),Xe=i.get(M),ue=i.get(q);if(ue.__renderTarget=M,!Xe.__hasExternalTextures){const Ee=Math.max(1,M.width>>Z),Ne=Math.max(1,M.height>>Z);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,Z,Se,Ee,Ne,M.depth,0,Te,ve,null):n.texImage2D(ae,Z,Se,Ee,Ne,0,Te,ve,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),Ge(M)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ne,ae,ue.__webglTexture,0,Fe(M)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ne,ae,ue.__webglTexture,Z),n.bindFramebuffer(t.FRAMEBUFFER,null)}function re(C,M,q){if(t.bindRenderbuffer(t.RENDERBUFFER,C),M.depthBuffer){const ne=M.depthTexture,ae=ne&&ne.isDepthTexture?ne.type:null,Z=y(M.stencilBuffer,ae),Te=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ve=Fe(M);Ge(M)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ve,Z,M.width,M.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,ve,Z,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,Z,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Te,t.RENDERBUFFER,C)}else{const ne=M.textures;for(let ae=0;ae<ne.length;ae++){const Z=ne[ae],Te=a.convert(Z.format,Z.colorSpace),ve=a.convert(Z.type),Se=_(Z.internalFormat,Te,ve,Z.colorSpace),Xe=Fe(M);q&&Ge(M)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Xe,Se,M.width,M.height):Ge(M)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Xe,Se,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,Se,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ye(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=i.get(M.depthTexture);ne.__renderTarget=M,(!ne.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),U(M.depthTexture,0);const ae=ne.__webglTexture,Z=Fe(M);if(M.depthTexture.format===La)Ge(M)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ae,0);else if(M.depthTexture.format===ja)Ge(M)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Le(C){const M=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const ne=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){const ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",ae)};ne.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=ne}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ye(M.__webglFramebuffer,C)}else if(q){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=t.createRenderbuffer(),re(M.__webglDepthbuffer[ne],C,!1);else{const ae=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[ne];t.bindRenderbuffer(t.RENDERBUFFER,Z),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,Z)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),re(M.__webglDepthbuffer,C,!1);else{const ne=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ae),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ae)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ie(C,M,q){const ne=i.get(C);M!==void 0&&oe(ne.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&Le(C)}function Ye(C){const M=C.texture,q=i.get(C),ne=i.get(M);C.addEventListener("dispose",w);const ae=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Te=ae.length>1;if(Te||(ne.__webglTexture===void 0&&(ne.__webglTexture=t.createTexture()),ne.__version=M.version,o.memory.textures++),Z){q.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[ve]=[];for(let Se=0;Se<M.mipmaps.length;Se++)q.__webglFramebuffer[ve][Se]=t.createFramebuffer()}else q.__webglFramebuffer[ve]=t.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let ve=0;ve<M.mipmaps.length;ve++)q.__webglFramebuffer[ve]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(Te)for(let ve=0,Se=ae.length;ve<Se;ve++){const Xe=i.get(ae[ve]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=t.createTexture(),o.memory.textures++)}if(C.samples>0&&Ge(C)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ve=0;ve<ae.length;ve++){const Se=ae[ve];q.__webglColorRenderbuffer[ve]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[ve]);const Xe=a.convert(Se.format,Se.colorSpace),ue=a.convert(Se.type),Ee=_(Se.internalFormat,Xe,ue,Se.colorSpace,C.isXRRenderTarget===!0),Ne=Fe(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ne,Ee,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,q.__webglColorRenderbuffer[ve])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),re(q.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Z){n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),te(t.TEXTURE_CUBE_MAP,M);for(let ve=0;ve<6;ve++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)oe(q.__webglFramebuffer[ve][Se],C,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Se);else oe(q.__webglFramebuffer[ve],C,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(M)&&c(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Te){for(let ve=0,Se=ae.length;ve<Se;ve++){const Xe=ae[ve],ue=i.get(Xe);n.bindTexture(t.TEXTURE_2D,ue.__webglTexture),te(t.TEXTURE_2D,Xe),oe(q.__webglFramebuffer,C,Xe,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,0),m(Xe)&&c(t.TEXTURE_2D)}n.unbindTexture()}else{let ve=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ve,ne.__webglTexture),te(ve,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)oe(q.__webglFramebuffer[Se],C,M,t.COLOR_ATTACHMENT0,ve,Se);else oe(q.__webglFramebuffer,C,M,t.COLOR_ATTACHMENT0,ve,0);m(M)&&c(ve),n.unbindTexture()}C.depthBuffer&&Le(C)}function ke(C){const M=C.textures;for(let q=0,ne=M.length;q<ne;q++){const ae=M[q];if(m(ae)){const Z=g(C),Te=i.get(ae).__webglTexture;n.bindTexture(Z,Te),c(Z),n.unbindTexture()}}}const He=[],F=[];function pt(C){if(C.samples>0){if(Ge(C)===!1){const M=C.textures,q=C.width,ne=C.height;let ae=t.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Te=i.get(C),ve=M.length>1;if(ve)for(let Se=0;Se<M.length;Se++)n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),ve){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);const Xe=i.get(M[Se]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Xe,0)}t.blitFramebuffer(0,0,q,ne,0,0,q,ne,ae,t.NEAREST),l===!0&&(He.length=0,F.length=0,He.push(t.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.resolveDepthBuffer===!1&&(He.push(Z),F.push(Z),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,F)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,He))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ve)for(let Se=0;Se<M.length;Se++){n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);const Xe=i.get(M[Se]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,Xe,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const M=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function Fe(C){return Math.min(r.maxSamples,C.samples)}function Ge(C){const M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Pe(C){const M=o.render.frame;d.get(C)!==M&&(d.set(C,M),C.update())}function rt(C,M){const q=C.colorSpace,ne=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Ka&&q!==Vi&&($e.getTransfer(q)===at?(ne!==Hn||ae!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=O,this.resetTextureUnits=Y,this.setTexture2D=U,this.setTexture2DArray=I,this.setTexture3D=G,this.setTextureCube=A,this.rebindTextures=Ie,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Ge}function aA(t,e){function n(i,r=Vi){let a;const o=$e.getTransfer(r);if(i===Ti)return t.UNSIGNED_BYTE;if(i===uh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===ch)return t.UNSIGNED_SHORT_5_5_5_1;if(i===C0)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===w0)return t.BYTE;if(i===A0)return t.SHORT;if(i===os)return t.UNSIGNED_SHORT;if(i===lh)return t.INT;if(i===Br)return t.UNSIGNED_INT;if(i===Jn)return t.FLOAT;if(i===ps)return t.HALF_FLOAT;if(i===b0)return t.ALPHA;if(i===R0)return t.RGB;if(i===Hn)return t.RGBA;if(i===P0)return t.LUMINANCE;if(i===L0)return t.LUMINANCE_ALPHA;if(i===La)return t.DEPTH_COMPONENT;if(i===ja)return t.DEPTH_STENCIL;if(i===dh)return t.RED;if(i===fh)return t.RED_INTEGER;if(i===D0)return t.RG;if(i===hh)return t.RG_INTEGER;if(i===ph)return t.RGBA_INTEGER;if(i===_l||i===xl||i===yl||i===Sl)if(o===at)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===_l)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===_l)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dd||i===Nd||i===Id||i===Ud)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Dd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Id)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ud)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fd||i===Od||i===zd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Fd||i===Od)return o===at?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===zd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===kd||i===Bd||i===Vd||i===Hd||i===Gd||i===Wd||i===jd||i===qd||i===Xd||i===Yd||i===$d||i===Kd||i===Qd||i===Zd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===kd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$d)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zd)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ml||i===Jd||i===ef)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Ml)return o===at?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ef)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===N0||i===tf||i===nf||i===rf)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ml)return a.COMPRESSED_RED_RGTC1_EXT;if(i===tf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class oA extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class rl extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sA={type:"move"};class Ec{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,a=null,o=null;const s=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const m=n.getJointPose(x,i),c=this._getHandJoint(u,x);m!==null&&(c.matrix.fromArray(m.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=m.radius),c.visible=m!==null}const d=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],h=d.position.distanceTo(f.position),p=.02,v=.005;u.inputState.pinching&&h>p+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=p-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=n.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(sA)))}return s!==null&&(s.visible=r!==null),l!==null&&(l.visible=a!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new rl;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const lA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uA=`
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

}`;class cA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new Ht,a=e.properties.get(r);a.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new or({vertexShader:lA,fragmentShader:uA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new rn(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dA extends Qa{constructor(e,n){super();const i=this;let r=null,a=1,o=null,s="local-floor",l=1,u=null,d=null,f=null,h=null,p=null,v=null;const x=new cA,m=n.getContextAttributes();let c=null,g=null;const _=[],y=[],L=new Je;let b=null;const w=new Yt;w.viewport=new ot;const R=new Yt;R.viewport=new ot;const T=[w,R],S=new oA;let P=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=_[j];return ie===void 0&&(ie=new Ec,_[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=_[j];return ie===void 0&&(ie=new Ec,_[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=_[j];return ie===void 0&&(ie=new Ec,_[j]=ie),ie.getHandSpace()};function O(j){const ie=y.indexOf(j.inputSource);if(ie===-1)return;const oe=_[ie];oe!==void 0&&(oe.update(j.inputSource,j.frame,u||o),oe.dispatchEvent({type:j.type,data:j.inputSource}))}function Q(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",U);for(let j=0;j<_.length;j++){const ie=y[j];ie!==null&&(y[j]=null,_[j].disconnect(ie))}P=null,Y=null,x.reset(),e.setRenderTarget(c),p=null,h=null,f=null,r=null,g=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(c=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){const ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,n,ie),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new Vr(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,oe=null,re=null;m.depth&&(re=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ie=m.stencil?ja:La,oe=m.stencil?Wa:Br);const ye={colorFormat:n.RGBA8,depthFormat:re,scaleFactor:a};f=new XRWebGLBinding(r,n),h=f.createProjectionLayer(ye),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),g=new Vr(h.textureWidth,h.textureHeight,{format:Hn,type:Ti,depthTexture:new X0(h.textureWidth,h.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(s),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(j){for(let ie=0;ie<j.removed.length;ie++){const oe=j.removed[ie],re=y.indexOf(oe);re>=0&&(y[re]=null,_[re].disconnect(oe))}for(let ie=0;ie<j.added.length;ie++){const oe=j.added[ie];let re=y.indexOf(oe);if(re===-1){for(let Le=0;Le<_.length;Le++)if(Le>=y.length){y.push(oe),re=Le;break}else if(y[Le]===null){y[Le]=oe,re=Le;break}if(re===-1)break}const ye=_[re];ye&&ye.connect(oe)}}const I=new k,G=new k;function A(j,ie,oe){I.setFromMatrixPosition(ie.matrixWorld),G.setFromMatrixPosition(oe.matrixWorld);const re=I.distanceTo(G),ye=ie.projectionMatrix.elements,Le=oe.projectionMatrix.elements,Ie=ye[14]/(ye[10]-1),Ye=ye[14]/(ye[10]+1),ke=(ye[9]+1)/ye[5],He=(ye[9]-1)/ye[5],F=(ye[8]-1)/ye[0],pt=(Le[8]+1)/Le[0],Fe=Ie*F,Ge=Ie*pt,Pe=re/(-F+pt),rt=Pe*-F;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(rt),j.translateZ(Pe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ye[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const be=Ie+Pe,C=Ye+Pe,M=Fe-rt,q=Ge+(re-rt),ne=ke*Ye/C*be,ae=He*Ye/C*be;j.projectionMatrix.makePerspective(M,q,ne,ae,be,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function z(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ie=j.near,oe=j.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(oe=x.depthFar)),S.near=R.near=w.near=ie,S.far=R.far=w.far=oe,(P!==S.near||Y!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,Y=S.far),w.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,S.layers.mask=w.layers.mask|R.layers.mask;const re=j.parent,ye=S.cameras;z(S,re);for(let Le=0;Le<ye.length;Le++)z(ye[Le],re);ye.length===2?A(S,w,R):S.projectionMatrix.copy(w.projectionMatrix),W(j,S,re)};function W(j,ie,oe){oe===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(oe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ss*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let ee=null;function te(j,ie){if(d=ie.getViewerPose(u||o),v=ie,d!==null){const oe=d.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let re=!1;oe.length!==S.cameras.length&&(S.cameras.length=0,re=!0);for(let Le=0;Le<oe.length;Le++){const Ie=oe[Le];let Ye=null;if(p!==null)Ye=p.getViewport(Ie);else{const He=f.getViewSubImage(h,Ie);Ye=He.viewport,Le===0&&(e.setRenderTargetTextures(g,He.colorTexture,h.ignoreDepthValues?void 0:He.depthStencilTexture),e.setRenderTarget(g))}let ke=T[Le];ke===void 0&&(ke=new Yt,ke.layers.enable(Le),ke.viewport=new ot,T[Le]=ke),ke.matrix.fromArray(Ie.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ie.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Le===0&&(S.matrix.copy(ke.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),re===!0&&S.cameras.push(ke)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")){const Le=f.getDepthInformation(oe[0]);Le&&Le.isValid&&Le.texture&&x.init(e,Le,r.renderState)}}for(let oe=0;oe<_.length;oe++){const re=y[oe],ye=_[oe];re!==null&&ye!==void 0&&ye.update(re,ie,u||o)}ee&&ee(j,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),v=null}const me=new q0;me.setAnimationLoop(te),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}}const xr=new Ln,fA=new nt;function hA(t,e){function n(m,c){m.matrixAutoUpdate===!0&&m.updateMatrix(),c.value.copy(m.matrix)}function i(m,c){c.color.getRGB(m.fogColor.value,G0(t)),c.isFog?(m.fogNear.value=c.near,m.fogFar.value=c.far):c.isFogExp2&&(m.fogDensity.value=c.density)}function r(m,c,g,_,y){c.isMeshBasicMaterial||c.isMeshLambertMaterial?a(m,c):c.isMeshToonMaterial?(a(m,c),f(m,c)):c.isMeshPhongMaterial?(a(m,c),d(m,c)):c.isMeshStandardMaterial?(a(m,c),h(m,c),c.isMeshPhysicalMaterial&&p(m,c,y)):c.isMeshMatcapMaterial?(a(m,c),v(m,c)):c.isMeshDepthMaterial?a(m,c):c.isMeshDistanceMaterial?(a(m,c),x(m,c)):c.isMeshNormalMaterial?a(m,c):c.isLineBasicMaterial?(o(m,c),c.isLineDashedMaterial&&s(m,c)):c.isPointsMaterial?l(m,c,g,_):c.isSpriteMaterial?u(m,c):c.isShadowMaterial?(m.color.value.copy(c.color),m.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function a(m,c){m.opacity.value=c.opacity,c.color&&m.diffuse.value.copy(c.color),c.emissive&&m.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(m.map.value=c.map,n(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,n(c.alphaMap,m.alphaMapTransform)),c.bumpMap&&(m.bumpMap.value=c.bumpMap,n(c.bumpMap,m.bumpMapTransform),m.bumpScale.value=c.bumpScale,c.side===un&&(m.bumpScale.value*=-1)),c.normalMap&&(m.normalMap.value=c.normalMap,n(c.normalMap,m.normalMapTransform),m.normalScale.value.copy(c.normalScale),c.side===un&&m.normalScale.value.negate()),c.displacementMap&&(m.displacementMap.value=c.displacementMap,n(c.displacementMap,m.displacementMapTransform),m.displacementScale.value=c.displacementScale,m.displacementBias.value=c.displacementBias),c.emissiveMap&&(m.emissiveMap.value=c.emissiveMap,n(c.emissiveMap,m.emissiveMapTransform)),c.specularMap&&(m.specularMap.value=c.specularMap,n(c.specularMap,m.specularMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest);const g=e.get(c),_=g.envMap,y=g.envMapRotation;_&&(m.envMap.value=_,xr.copy(y),xr.x*=-1,xr.y*=-1,xr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),m.envMapRotation.value.setFromMatrix4(fA.makeRotationFromEuler(xr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=c.reflectivity,m.ior.value=c.ior,m.refractionRatio.value=c.refractionRatio),c.lightMap&&(m.lightMap.value=c.lightMap,m.lightMapIntensity.value=c.lightMapIntensity,n(c.lightMap,m.lightMapTransform)),c.aoMap&&(m.aoMap.value=c.aoMap,m.aoMapIntensity.value=c.aoMapIntensity,n(c.aoMap,m.aoMapTransform))}function o(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,c.map&&(m.map.value=c.map,n(c.map,m.mapTransform))}function s(m,c){m.dashSize.value=c.dashSize,m.totalSize.value=c.dashSize+c.gapSize,m.scale.value=c.scale}function l(m,c,g,_){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.size.value=c.size*g,m.scale.value=_*.5,c.map&&(m.map.value=c.map,n(c.map,m.uvTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,n(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function u(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.rotation.value=c.rotation,c.map&&(m.map.value=c.map,n(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,n(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function d(m,c){m.specular.value.copy(c.specular),m.shininess.value=Math.max(c.shininess,1e-4)}function f(m,c){c.gradientMap&&(m.gradientMap.value=c.gradientMap)}function h(m,c){m.metalness.value=c.metalness,c.metalnessMap&&(m.metalnessMap.value=c.metalnessMap,n(c.metalnessMap,m.metalnessMapTransform)),m.roughness.value=c.roughness,c.roughnessMap&&(m.roughnessMap.value=c.roughnessMap,n(c.roughnessMap,m.roughnessMapTransform)),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)}function p(m,c,g){m.ior.value=c.ior,c.sheen>0&&(m.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),m.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(m.sheenColorMap.value=c.sheenColorMap,n(c.sheenColorMap,m.sheenColorMapTransform)),c.sheenRoughnessMap&&(m.sheenRoughnessMap.value=c.sheenRoughnessMap,n(c.sheenRoughnessMap,m.sheenRoughnessMapTransform))),c.clearcoat>0&&(m.clearcoat.value=c.clearcoat,m.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(m.clearcoatMap.value=c.clearcoatMap,n(c.clearcoatMap,m.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,n(c.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(m.clearcoatNormalMap.value=c.clearcoatNormalMap,n(c.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===un&&m.clearcoatNormalScale.value.negate())),c.dispersion>0&&(m.dispersion.value=c.dispersion),c.iridescence>0&&(m.iridescence.value=c.iridescence,m.iridescenceIOR.value=c.iridescenceIOR,m.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(m.iridescenceMap.value=c.iridescenceMap,n(c.iridescenceMap,m.iridescenceMapTransform)),c.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=c.iridescenceThicknessMap,n(c.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),c.transmission>0&&(m.transmission.value=c.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),c.transmissionMap&&(m.transmissionMap.value=c.transmissionMap,n(c.transmissionMap,m.transmissionMapTransform)),m.thickness.value=c.thickness,c.thicknessMap&&(m.thicknessMap.value=c.thicknessMap,n(c.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=c.attenuationDistance,m.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(m.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(m.anisotropyMap.value=c.anisotropyMap,n(c.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=c.specularIntensity,m.specularColor.value.copy(c.specularColor),c.specularColorMap&&(m.specularColorMap.value=c.specularColorMap,n(c.specularColorMap,m.specularColorMapTransform)),c.specularIntensityMap&&(m.specularIntensityMap.value=c.specularIntensityMap,n(c.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,c){c.matcap&&(m.matcap.value=c.matcap)}function x(m,c){const g=e.get(c).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pA(t,e,n,i){let r={},a={},o=[];const s=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,_){const y=_.program;i.uniformBlockBinding(g,y)}function u(g,_){let y=r[g.id];y===void 0&&(v(g),y=d(g),r[g.id]=y,g.addEventListener("dispose",m));const L=_.program;i.updateUBOMapping(g,L);const b=e.render.frame;a[g.id]!==b&&(h(g),a[g.id]=b)}function d(g){const _=f();g.__bindingPointIndex=_;const y=t.createBuffer(),L=g.__size,b=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,L,b),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function f(){for(let g=0;g<s;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(g){const _=r[g.id],y=g.uniforms,L=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let b=0,w=y.length;b<w;b++){const R=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,S=R.length;T<S;T++){const P=R[T];if(p(P,b,T,L)===!0){const Y=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let Q=0;for(let U=0;U<O.length;U++){const I=O[U],G=x(I);typeof I=="number"||typeof I=="boolean"?(P.__data[0]=I,t.bufferSubData(t.UNIFORM_BUFFER,Y+Q,P.__data)):I.isMatrix3?(P.__data[0]=I.elements[0],P.__data[1]=I.elements[1],P.__data[2]=I.elements[2],P.__data[3]=0,P.__data[4]=I.elements[3],P.__data[5]=I.elements[4],P.__data[6]=I.elements[5],P.__data[7]=0,P.__data[8]=I.elements[6],P.__data[9]=I.elements[7],P.__data[10]=I.elements[8],P.__data[11]=0):(I.toArray(P.__data,Q),Q+=G.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,Y,P.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(g,_,y,L){const b=g.value,w=_+"_"+y;if(L[w]===void 0)return typeof b=="number"||typeof b=="boolean"?L[w]=b:L[w]=b.clone(),!0;{const R=L[w];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return L[w]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function v(g){const _=g.uniforms;let y=0;const L=16;for(let w=0,R=_.length;w<R;w++){const T=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,P=T.length;S<P;S++){const Y=T[S],O=Array.isArray(Y.value)?Y.value:[Y.value];for(let Q=0,U=O.length;Q<U;Q++){const I=O[Q],G=x(I),A=y%L,z=A%G.boundary,W=A+z;y+=z,W!==0&&L-W<G.storage&&(y+=L-W),Y.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=y,y+=G.storage}}}const b=y%L;return b>0&&(y+=L-b),g.__size=y,g.__cache={},this}function x(g){const _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=48,_.storage=48):g.isMatrix4?(_.boundary=64,_.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),_}function m(g){const _=g.target;_.removeEventListener("dispose",m);const y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete a[_.id]}function c(){for(const g in r)t.deleteBuffer(r[g]);o=[],r={},a={}}return{bind:l,update:u,dispose:c}}class mA{constructor(e={}){const{canvas:n=tM(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const v=new Uint32Array(4),x=new Int32Array(4);let m=null,c=null;const g=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=nr,this.toneMappingExposure=1;const y=this;let L=!1,b=0,w=0,R=null,T=-1,S=null;const P=new ot,Y=new ot;let O=null;const Q=new je(0);let U=0,I=n.width,G=n.height,A=1,z=null,W=null;const ee=new ot(0,0,I,G),te=new ot(0,0,I,G);let me=!1;const j=new gh;let ie=!1,oe=!1;const re=new nt,ye=new nt,Le=new k,Ie=new ot,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ke=!1;function He(){return R===null?A:1}let F=i;function pt(E,B){return n.getContext(E,B)}try{const E={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${sh}`),n.addEventListener("webglcontextlost",J,!1),n.addEventListener("webglcontextrestored",ce,!1),n.addEventListener("webglcontextcreationerror",pe,!1),F===null){const B="webgl2";if(F=pt(B,E),F===null)throw pt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Fe,Ge,Pe,rt,be,C,M,q,ne,ae,Z,Te,ve,Se,Xe,ue,Ee,Ne,Ue,V,se,_e,ze,N;function he(){Fe=new yT(F),Fe.init(),_e=new aA(F,Fe),Ge=new hT(F,Fe,e,_e),Pe=new nA(F,Fe),Ge.reverseDepthBuffer&&h&&Pe.buffers.depth.setReversed(!0),rt=new ET(F),be=new Vw,C=new rA(F,Fe,Pe,be,Ge,_e,rt),M=new mT(y),q=new xT(y),ne=new RM(F),ze=new dT(F,ne),ae=new ST(F,ne,rt,ze),Z=new wT(F,ae,ne,rt),Ue=new TT(F,Ge,C),ue=new pT(be),Te=new Bw(y,M,q,Fe,Ge,ze,ue),ve=new hA(y,be),Se=new Gw,Xe=new $w(Fe),Ne=new cT(y,M,q,Pe,Z,p,l),Ee=new eA(y,Z,Ge),N=new pA(F,rt,Ge,Pe),V=new fT(F,Fe,rt),se=new MT(F,Fe,rt),rt.programs=Te.programs,y.capabilities=Ge,y.extensions=Fe,y.properties=be,y.renderLists=Se,y.shadowMap=Ee,y.state=Pe,y.info=rt}he();const K=new dA(y,F);this.xr=K,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=Fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(E){E!==void 0&&(A=E,this.setSize(I,G,!1))},this.getSize=function(E){return E.set(I,G)},this.setSize=function(E,B,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=E,G=B,n.width=Math.floor(E*A),n.height=Math.floor(B*A),X===!0&&(n.style.width=E+"px",n.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(I*A,G*A).floor()},this.setDrawingBufferSize=function(E,B,X){I=E,G=B,A=X,n.width=Math.floor(E*X),n.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ee)},this.setViewport=function(E,B,X,$){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,B,X,$),Pe.viewport(P.copy(ee).multiplyScalar(A).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,B,X,$){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,B,X,$),Pe.scissor(Y.copy(te).multiplyScalar(A).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(E){Pe.setScissorTest(me=E)},this.setOpaqueSort=function(E){z=E},this.setTransparentSort=function(E){W=E},this.getClearColor=function(E){return E.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(E=!0,B=!0,X=!0){let $=0;if(E){let H=!1;if(R!==null){const fe=R.texture.format;H=fe===ph||fe===hh||fe===fh}if(H){const fe=R.texture.type,xe=fe===Ti||fe===Br||fe===os||fe===Wa||fe===uh||fe===ch,we=Ne.getClearColor(),Ae=Ne.getClearAlpha(),Oe=we.r,Be=we.g,Ce=we.b;xe?(v[0]=Oe,v[1]=Be,v[2]=Ce,v[3]=Ae,F.clearBufferuiv(F.COLOR,0,v)):(x[0]=Oe,x[1]=Be,x[2]=Ce,x[3]=Ae,F.clearBufferiv(F.COLOR,0,x))}else $|=F.COLOR_BUFFER_BIT}B&&($|=F.DEPTH_BUFFER_BIT),X&&($|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",J,!1),n.removeEventListener("webglcontextrestored",ce,!1),n.removeEventListener("webglcontextcreationerror",pe,!1),Se.dispose(),Xe.dispose(),be.dispose(),M.dispose(),q.dispose(),Z.dispose(),ze.dispose(),N.dispose(),Te.dispose(),K.dispose(),K.removeEventListener("sessionstart",xt),K.removeEventListener("sessionend",fr),hr.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=rt.autoReset,B=Ee.enabled,X=Ee.autoUpdate,$=Ee.needsUpdate,H=Ee.type;he(),rt.autoReset=E,Ee.enabled=B,Ee.autoUpdate=X,Ee.needsUpdate=$,Ee.type=H}function pe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function De(E){const B=E.target;B.removeEventListener("dispose",De),st(B)}function st(E){Et(E),be.remove(E)}function Et(E){const B=be.get(E).programs;B!==void 0&&(B.forEach(function(X){Te.releaseProgram(X)}),E.isShaderMaterial&&Te.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,$,H,fe){B===null&&(B=Ye);const xe=H.isMesh&&H.matrixWorld.determinant()<0,we=o_(E,B,X,$,H);Pe.setMaterial($,xe);let Ae=X.index,Oe=1;if($.wireframe===!0){if(Ae=ae.getWireframeAttribute(X),Ae===void 0)return;Oe=2}const Be=X.drawRange,Ce=X.attributes.position;let Ze=Be.start*Oe,lt=(Be.start+Be.count)*Oe;fe!==null&&(Ze=Math.max(Ze,fe.start*Oe),lt=Math.min(lt,(fe.start+fe.count)*Oe)),Ae!==null?(Ze=Math.max(Ze,0),lt=Math.min(lt,Ae.count)):Ce!=null&&(Ze=Math.max(Ze,0),lt=Math.min(lt,Ce.count));const ct=lt-Ze;if(ct<0||ct===1/0)return;ze.setup(H,$,we,X,Ae);let Jt,et=V;if(Ae!==null&&(Jt=ne.get(Ae),et=se,et.setIndex(Jt)),H.isMesh)$.wireframe===!0?(Pe.setLineWidth($.wireframeLinewidth*He()),et.setMode(F.LINES)):et.setMode(F.TRIANGLES);else if(H.isLine){let Re=$.linewidth;Re===void 0&&(Re=1),Pe.setLineWidth(Re*He()),H.isLineSegments?et.setMode(F.LINES):H.isLineLoop?et.setMode(F.LINE_LOOP):et.setMode(F.LINE_STRIP)}else H.isPoints?et.setMode(F.POINTS):H.isSprite&&et.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)et.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Re=H._multiDrawStarts,ii=H._multiDrawCounts,tt=H._multiDrawCount,Nn=Ae?ne.get(Ae).bytesPerElement:1,Xr=be.get($).currentProgram.getUniforms();for(let dn=0;dn<tt;dn++)Xr.setValue(F,"_gl_DrawID",dn),et.render(Re[dn]/Nn,ii[dn])}else if(H.isInstancedMesh)et.renderInstances(Ze,ct,H.count);else if(X.isInstancedBufferGeometry){const Re=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ii=Math.min(X.instanceCount,Re);et.renderInstances(Ze,ct,ii)}else et.render(Ze,ct)};function Qe(E,B,X){E.transparent===!0&&E.side===hi&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,xs(E,B,X),E.side=ar,E.needsUpdate=!0,xs(E,B,X),E.side=hi):xs(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),c=Xe.get(X),c.init(B),_.push(c),X.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(c.pushLight(H),H.castShadow&&c.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(c.pushLight(H),H.castShadow&&c.pushShadow(H))}),c.setupLights();const $=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const fe=H.material;if(fe)if(Array.isArray(fe))for(let xe=0;xe<fe.length;xe++){const we=fe[xe];Qe(we,X,H),$.add(we)}else Qe(fe,X,H),$.add(fe)}),_.pop(),c=null,$},this.compileAsync=function(E,B,X=null){const $=this.compile(E,B,X);return new Promise(H=>{function fe(){if($.forEach(function(xe){be.get(xe).currentProgram.isReady()&&$.delete(xe)}),$.size===0){H(E);return}setTimeout(fe,10)}Fe.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let cn=null;function Dn(E){cn&&cn(E)}function xt(){hr.stop()}function fr(){hr.start()}const hr=new q0;hr.setAnimationLoop(Dn),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(E){cn=E,K.setAnimationLoop(E),E===null?hr.stop():hr.start()},K.addEventListener("sessionstart",xt),K.addEventListener("sessionend",fr),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,B,R),c=Xe.get(E,_.length),c.init(B),_.push(c),ye.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(ye),oe=this.localClippingEnabled,ie=ue.init(this.clippingPlanes,oe),m=Se.get(E,g.length),m.init(),g.push(m),K.enabled===!0&&K.isPresenting===!0){const fe=y.xr.getDepthSensingMesh();fe!==null&&Mu(fe,B,-1/0,y.sortObjects)}Mu(E,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(z,W),ke=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ke&&Ne.addToRenderList(m,E),this.info.render.frame++,ie===!0&&ue.beginShadows();const X=c.state.shadowsArray;Ee.render(X,E,B),ie===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,H=m.transmissive;if(c.setupLights(),B.isArrayCamera){const fe=B.cameras;if(H.length>0)for(let xe=0,we=fe.length;xe<we;xe++){const Ae=fe[xe];Th($,H,E,Ae)}ke&&Ne.render(E);for(let xe=0,we=fe.length;xe<we;xe++){const Ae=fe[xe];Eh(m,E,Ae,Ae.viewport)}}else H.length>0&&Th($,H,E,B),ke&&Ne.render(E),Eh(m,E,B);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(y,E,B),ze.resetDefaultState(),T=-1,S=null,_.pop(),_.length>0?(c=_[_.length-1],ie===!0&&ue.setGlobalState(y.clippingPlanes,c.state.camera)):c=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function Mu(E,B,X,$){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)c.pushLight(E),E.castShadow&&c.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){$&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);const xe=Z.update(E),we=E.material;we.visible&&m.push(E,xe,we,X,Ie.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const xe=Z.update(E),we=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ie.copy(xe.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(we)){const Ae=xe.groups;for(let Oe=0,Be=Ae.length;Oe<Be;Oe++){const Ce=Ae[Oe],Ze=we[Ce.materialIndex];Ze&&Ze.visible&&m.push(E,xe,Ze,X,Ie.z,Ce)}}else we.visible&&m.push(E,xe,we,X,Ie.z,null)}}const fe=E.children;for(let xe=0,we=fe.length;xe<we;xe++)Mu(fe[xe],B,X,$)}function Eh(E,B,X,$){const H=E.opaque,fe=E.transmissive,xe=E.transparent;c.setupLightsView(X),ie===!0&&ue.setGlobalState(y.clippingPlanes,X),$&&Pe.viewport(P.copy($)),H.length>0&&_s(H,B,X),fe.length>0&&_s(fe,B,X),xe.length>0&&_s(xe,B,X),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Th(E,B,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[$.id]===void 0&&(c.state.transmissionRenderTarget[$.id]=new Vr(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?ps:Ti,minFilter:Lr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const fe=c.state.transmissionRenderTarget[$.id],xe=$.viewport||P;fe.setSize(xe.z,xe.w);const we=y.getRenderTarget();y.setRenderTarget(fe),y.getClearColor(Q),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),ke&&Ne.render(X);const Ae=y.toneMapping;y.toneMapping=nr;const Oe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),c.setupLightsView($),ie===!0&&ue.setGlobalState(y.clippingPlanes,$),_s(E,X,$),C.updateMultisampleRenderTarget(fe),C.updateRenderTargetMipmap(fe),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ce=0,Ze=B.length;Ce<Ze;Ce++){const lt=B[Ce],ct=lt.object,Jt=lt.geometry,et=lt.material,Re=lt.group;if(et.side===hi&&ct.layers.test($.layers)){const ii=et.side;et.side=un,et.needsUpdate=!0,wh(ct,X,$,Jt,et,Re),et.side=ii,et.needsUpdate=!0,Be=!0}}Be===!0&&(C.updateMultisampleRenderTarget(fe),C.updateRenderTargetMipmap(fe))}y.setRenderTarget(we),y.setClearColor(Q,U),Oe!==void 0&&($.viewport=Oe),y.toneMapping=Ae}function _s(E,B,X){const $=B.isScene===!0?B.overrideMaterial:null;for(let H=0,fe=E.length;H<fe;H++){const xe=E[H],we=xe.object,Ae=xe.geometry,Oe=$===null?xe.material:$,Be=xe.group;we.layers.test(X.layers)&&wh(we,B,X,Ae,Oe,Be)}}function wh(E,B,X,$,H,fe){E.onBeforeRender(y,B,X,$,H,fe),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(y,B,X,$,E,fe),H.transparent===!0&&H.side===hi&&H.forceSinglePass===!1?(H.side=un,H.needsUpdate=!0,y.renderBufferDirect(X,B,$,H,E,fe),H.side=ar,H.needsUpdate=!0,y.renderBufferDirect(X,B,$,H,E,fe),H.side=hi):y.renderBufferDirect(X,B,$,H,E,fe),E.onAfterRender(y,B,X,$,H,fe)}function xs(E,B,X){B.isScene!==!0&&(B=Ye);const $=be.get(E),H=c.state.lights,fe=c.state.shadowsArray,xe=H.state.version,we=Te.getParameters(E,H.state,fe,B,X),Ae=Te.getProgramCacheKey(we);let Oe=$.programs;$.environment=E.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(E.isMeshStandardMaterial?q:M).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",De),Oe=new Map,$.programs=Oe);let Be=Oe.get(Ae);if(Be!==void 0){if($.currentProgram===Be&&$.lightsStateVersion===xe)return Ch(E,we),Be}else we.uniforms=Te.getUniforms(E),E.onBeforeCompile(we,y),Be=Te.acquireProgram(we,Ae),Oe.set(Ae,Be),$.uniforms=we.uniforms;const Ce=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=ue.uniform),Ch(E,we),$.needsLights=l_(E),$.lightsStateVersion=xe,$.needsLights&&(Ce.ambientLightColor.value=H.state.ambient,Ce.lightProbe.value=H.state.probe,Ce.directionalLights.value=H.state.directional,Ce.directionalLightShadows.value=H.state.directionalShadow,Ce.spotLights.value=H.state.spot,Ce.spotLightShadows.value=H.state.spotShadow,Ce.rectAreaLights.value=H.state.rectArea,Ce.ltc_1.value=H.state.rectAreaLTC1,Ce.ltc_2.value=H.state.rectAreaLTC2,Ce.pointLights.value=H.state.point,Ce.pointLightShadows.value=H.state.pointShadow,Ce.hemisphereLights.value=H.state.hemi,Ce.directionalShadowMap.value=H.state.directionalShadowMap,Ce.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ce.spotShadowMap.value=H.state.spotShadowMap,Ce.spotLightMatrix.value=H.state.spotLightMatrix,Ce.spotLightMap.value=H.state.spotLightMap,Ce.pointShadowMap.value=H.state.pointShadowMap,Ce.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Be,$.uniformsList=null,Be}function Ah(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=El.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Ch(E,B){const X=be.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function o_(E,B,X,$,H){B.isScene!==!0&&(B=Ye),C.resetTextureUnits();const fe=B.fog,xe=$.isMeshStandardMaterial?B.environment:null,we=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ka,Ae=($.isMeshStandardMaterial?q:M).get($.envMap||xe),Oe=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Be=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ce=!!X.morphAttributes.position,Ze=!!X.morphAttributes.normal,lt=!!X.morphAttributes.color;let ct=nr;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ct=y.toneMapping);const Jt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,et=Jt!==void 0?Jt.length:0,Re=be.get($),ii=c.state.lights;if(ie===!0&&(oe===!0||E!==S)){const Mn=E===S&&$.id===T;ue.setState($,E,Mn)}let tt=!1;$.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==ii.state.version||Re.outputColorSpace!==we||H.isBatchedMesh&&Re.batching===!1||!H.isBatchedMesh&&Re.batching===!0||H.isBatchedMesh&&Re.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Re.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Re.instancing===!1||!H.isInstancedMesh&&Re.instancing===!0||H.isSkinnedMesh&&Re.skinning===!1||!H.isSkinnedMesh&&Re.skinning===!0||H.isInstancedMesh&&Re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Re.instancingMorph===!1&&H.morphTexture!==null||Re.envMap!==Ae||$.fog===!0&&Re.fog!==fe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ue.numPlanes||Re.numIntersection!==ue.numIntersection)||Re.vertexAlphas!==Oe||Re.vertexTangents!==Be||Re.morphTargets!==Ce||Re.morphNormals!==Ze||Re.morphColors!==lt||Re.toneMapping!==ct||Re.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Re.__version=$.version);let Nn=Re.currentProgram;tt===!0&&(Nn=xs($,B,H));let Xr=!1,dn=!1,to=!1;const dt=Nn.getUniforms(),Xn=Re.uniforms;if(Pe.useProgram(Nn.program)&&(Xr=!0,dn=!0,to=!0),$.id!==T&&(T=$.id,dn=!0),Xr||S!==E){Pe.buffers.depth.getReversed()?(re.copy(E.projectionMatrix),iM(re),rM(re),dt.setValue(F,"projectionMatrix",re)):dt.setValue(F,"projectionMatrix",E.projectionMatrix),dt.setValue(F,"viewMatrix",E.matrixWorldInverse);const Ci=dt.map.cameraPosition;Ci!==void 0&&Ci.setValue(F,Le.setFromMatrixPosition(E.matrixWorld)),Ge.logarithmicDepthBuffer&&dt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&dt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,dn=!0,to=!0)}if(H.isSkinnedMesh){dt.setOptional(F,H,"bindMatrix"),dt.setOptional(F,H,"bindMatrixInverse");const Mn=H.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),dt.setValue(F,"boneTexture",Mn.boneTexture,C))}H.isBatchedMesh&&(dt.setOptional(F,H,"batchingTexture"),dt.setValue(F,"batchingTexture",H._matricesTexture,C),dt.setOptional(F,H,"batchingIdTexture"),dt.setValue(F,"batchingIdTexture",H._indirectTexture,C),dt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&dt.setValue(F,"batchingColorTexture",H._colorsTexture,C));const no=X.morphAttributes;if((no.position!==void 0||no.normal!==void 0||no.color!==void 0)&&Ue.update(H,X,Nn),(dn||Re.receiveShadow!==H.receiveShadow)&&(Re.receiveShadow=H.receiveShadow,dt.setValue(F,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Xn.envMap.value=Ae,Xn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(Xn.envMapIntensity.value=B.environmentIntensity),dn&&(dt.setValue(F,"toneMappingExposure",y.toneMappingExposure),Re.needsLights&&s_(Xn,to),fe&&$.fog===!0&&ve.refreshFogUniforms(Xn,fe),ve.refreshMaterialUniforms(Xn,$,A,G,c.state.transmissionRenderTarget[E.id]),El.upload(F,Ah(Re),Xn,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(El.upload(F,Ah(Re),Xn,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&dt.setValue(F,"center",H.center),dt.setValue(F,"modelViewMatrix",H.modelViewMatrix),dt.setValue(F,"normalMatrix",H.normalMatrix),dt.setValue(F,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Mn=$.uniformsGroups;for(let Ci=0,bi=Mn.length;Ci<bi;Ci++){const bh=Mn[Ci];N.update(bh,Nn),N.bind(bh,Nn)}}return Nn}function s_(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function l_(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,B,X){be.get(E.texture).__webglTexture=B,be.get(E.depthTexture).__webglTexture=X;const $=be.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const X=be.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,X=0){R=E,b=B,w=X;let $=!0,H=null,fe=!1,xe=!1;if(E){const Ae=be.get(E);if(Ae.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(F.FRAMEBUFFER,null),$=!1;else if(Ae.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Ae.__hasExternalTextures)C.rebindTextures(E,be.get(E.texture).__webglTexture,be.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ce=E.depthTexture;if(Ae.__boundDepthTexture!==Ce){if(Ce!==null&&be.has(Ce)&&(E.width!==Ce.image.width||E.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(xe=!0);const Be=be.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Be[B])?H=Be[B][X]:H=Be[B],fe=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?H=be.get(E).__webglMultisampledFramebuffer:Array.isArray(Be)?H=Be[X]:H=Be,P.copy(E.viewport),Y.copy(E.scissor),O=E.scissorTest}else P.copy(ee).multiplyScalar(A).floor(),Y.copy(te).multiplyScalar(A).floor(),O=me;if(Pe.bindFramebuffer(F.FRAMEBUFFER,H)&&$&&Pe.drawBuffers(E,H),Pe.viewport(P),Pe.scissor(Y),Pe.setScissorTest(O),fe){const Ae=be.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ae.__webglTexture,X)}else if(xe){const Ae=be.get(E.texture),Oe=B||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.__webglTexture,X||0,Oe)}T=-1},this.readRenderTargetPixels=function(E,B,X,$,H,fe,xe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){Pe.bindFramebuffer(F.FRAMEBUFFER,we);try{const Ae=E.texture,Oe=Ae.format,Be=Ae.type;if(!Ge.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-$&&X>=0&&X<=E.height-H&&F.readPixels(B,X,$,H,_e.convert(Oe),_e.convert(Be),fe)}finally{const Ae=R!==null?be.get(R).__webglFramebuffer:null;Pe.bindFramebuffer(F.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,$,H,fe,xe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){const Ae=E.texture,Oe=Ae.format,Be=Ae.type;if(!Ge.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-$&&X>=0&&X<=E.height-H){Pe.bindFramebuffer(F.FRAMEBUFFER,we);const Ce=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ce),F.bufferData(F.PIXEL_PACK_BUFFER,fe.byteLength,F.STREAM_READ),F.readPixels(B,X,$,H,_e.convert(Oe),_e.convert(Be),0);const Ze=R!==null?be.get(R).__webglFramebuffer:null;Pe.bindFramebuffer(F.FRAMEBUFFER,Ze);const lt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nM(F,lt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ce),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,fe),F.deleteBuffer(Ce),F.deleteSync(lt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,X=0){E.isTexture!==!0&&(wo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const $=Math.pow(2,-X),H=Math.floor(E.image.width*$),fe=Math.floor(E.image.height*$),xe=B!==null?B.x:0,we=B!==null?B.y:0;C.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,xe,we,H,fe),Pe.unbindTexture()},this.copyTextureToTexture=function(E,B,X=null,$=null,H=0){E.isTexture!==!0&&(wo("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],B=arguments[2],H=arguments[3]||0,X=null);let fe,xe,we,Ae,Oe,Be,Ce,Ze,lt;const ct=E.isCompressedTexture?E.mipmaps[H]:E.image;X!==null?(fe=X.max.x-X.min.x,xe=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,Ae=X.min.x,Oe=X.min.y,Be=X.isBox3?X.min.z:0):(fe=ct.width,xe=ct.height,we=ct.depth||1,Ae=0,Oe=0,Be=0),$!==null?(Ce=$.x,Ze=$.y,lt=$.z):(Ce=0,Ze=0,lt=0);const Jt=_e.convert(B.format),et=_e.convert(B.type);let Re;B.isData3DTexture?(C.setTexture3D(B,0),Re=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),Re=F.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),Re=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);const ii=F.getParameter(F.UNPACK_ROW_LENGTH),tt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Nn=F.getParameter(F.UNPACK_SKIP_PIXELS),Xr=F.getParameter(F.UNPACK_SKIP_ROWS),dn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ct.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ae),F.pixelStorei(F.UNPACK_SKIP_ROWS,Oe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Be);const to=E.isDataArrayTexture||E.isData3DTexture,dt=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Xn=be.get(E),no=be.get(B),Mn=be.get(Xn.__renderTarget),Ci=be.get(no.__renderTarget);Pe.bindFramebuffer(F.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let bi=0;bi<we;bi++)to&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,be.get(E).__webglTexture,H,Be+bi),E.isDepthTexture?(dt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,be.get(B).__webglTexture,H,lt+bi),F.blitFramebuffer(Ae,Oe,fe,xe,Ce,Ze,fe,xe,F.DEPTH_BUFFER_BIT,F.NEAREST)):dt?F.copyTexSubImage3D(Re,H,Ce,Ze,lt+bi,Ae,Oe,fe,xe):F.copyTexSubImage2D(Re,H,Ce,Ze,lt+bi,Ae,Oe,fe,xe);Pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else dt?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Re,H,Ce,Ze,lt,fe,xe,we,Jt,et,ct.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Re,H,Ce,Ze,lt,fe,xe,we,Jt,ct.data):F.texSubImage3D(Re,H,Ce,Ze,lt,fe,xe,we,Jt,et,ct):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,H,Ce,Ze,fe,xe,Jt,et,ct.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,H,Ce,Ze,ct.width,ct.height,Jt,ct.data):F.texSubImage2D(F.TEXTURE_2D,H,Ce,Ze,fe,xe,Jt,et,ct);F.pixelStorei(F.UNPACK_ROW_LENGTH,ii),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,tt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Nn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Xr),F.pixelStorei(F.UNPACK_SKIP_IMAGES,dn),H===0&&B.generateMipmaps&&F.generateMipmap(Re),Pe.unbindTexture()},this.copyTextureToTexture3D=function(E,B,X=null,$=null,H=0){return E.isTexture!==!0&&(wo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,E=arguments[2],B=arguments[3],H=arguments[4]||0),wo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,X,$,H)},this.initRenderTarget=function(E){be.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Pe.unbindTexture()},this.resetState=function(){b=0,w=0,R=null,Pe.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),n.unpackColorSpace=$e._getUnpackColorSpace()}}class _h{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=n,this.far=i}clone(){return new _h(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class gA extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class vA extends Ht{constructor(e=null,n=1,i=1,r,a,o,s,l,u=_n,d=_n,f,h){super(null,o,s,l,u,d,r,a,f,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class km extends jn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ua=new nt,Bm=new nt,al=[],Vm=new jr,_A=new nt,vo=new rn,_o=new ms;class xA extends rn{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new km(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_A)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ua),Vm.copy(e.boundingBox).applyMatrix4(ua),this.boundingBox.union(Vm)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ua),_o.copy(e.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(_o)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,o=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[o+s]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),e.ray.intersectsSphere(_o)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ua),Bm.multiplyMatrices(i,ua),vo.matrixWorld=Bm,vo.raycast(e,al);for(let o=0,s=al.length;o<s;o++){const l=al[o];l.instanceId=a,l.object=this,n.push(l)}al.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new km(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new vA(new Float32Array(r*this.count),r,this.count,dh,Jn));const a=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const s=this.geometry.morphTargetsRelative?1:1-o,l=r*e;a[l]=s,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class yA extends Ht{constructor(e,n,i,r,a,o,s,l,u){super(e,n,i,r,a,o,s,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xh extends cr{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const a=[],o=[],s=[],l=[],u=new k,d=new Je;o.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=n;f++,h+=3){const p=i+f/n*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),s.push(0,0,1),d.x=(o[h]/e+1)/2,d.y=(o[h+1]/e+1)/2,l.push(d.x,d.y)}for(let f=1;f<=n;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new ni(o,3)),this.setAttribute("normal",new ni(s,3)),this.setAttribute("uv",new ni(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class xo extends gs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=I0,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yh extends Kt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class SA extends yh{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const Tc=new nt,Hm=new k,Gm=new k;class MA{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gh,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Hm.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hm),Gm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Gm),n.updateMatrixWorld(),Tc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wm=new nt,yo=new k,wc=new k;class EA extends MA{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),yo.setFromMatrixPosition(e.matrixWorld),i.position.copy(yo),wc.copy(i.position),wc.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(wc),i.updateMatrixWorld(),r.makeTranslation(-yo.x,-yo.y,-yo.z),Wm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wm)}}class TA extends yh{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new EA}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class wA extends yh{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sh);function ls(t,e,n,i,r,a){if(typeof t.roundRect=="function")return t.roundRect(e,n,i,r,a);const o=Math.max(0,Math.min(a,i/2,r/2));t.moveTo(e+o,n),t.arcTo(e+i,n,e+i,n+r,o),t.arcTo(e+i,n+r,e,n+r,o),t.arcTo(e,n+r,e,n,o),t.arcTo(e,n,e+i,n,o),t.closePath()}const Tn={s:{cruce:.45,recorrido:3.1,llegada:.75},radio:2.2,paso:1.25,anillos:44,vueltas:1,fov:64,tramos:["#ffb24a","#ff5fb0","#4f8bff","#a46bff"],encendidas:.72},AA=Tn.s.cruce+Tn.s.recorrido+Tn.s.llegada,Fi=t=>t<=0?0:t>=1?1:t*t*(3-2*t),ui=t=>Math.min(1,Math.max(0,t));function yu(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function wi(t,e){const n=document.createElement("canvas");return n.width=t,n.height=e,{c:n,g:n.getContext("2d")}}function dr(t){const e=new yA(t);return e.colorSpace=mn,e.anisotropy=4,e}function Z0(t,e,n){const i=["#c0c0c0","#c0c000","#00c0c0","#00c000","#c000c0","#c00000","#0000c0"],r=e/i.length;i.forEach((o,s)=>{t.fillStyle=o,t.fillRect(Math.floor(s*r),0,Math.ceil(r),n*.72)}),["#0000c0","#131313","#c000c0","#131313","#00c0c0","#131313","#c0c0c0"].forEach((o,s)=>{t.fillStyle=o,t.fillRect(Math.floor(s*r),n*.72,Math.ceil(r),n*.08)}),t.fillStyle="#00214c",t.fillRect(0,n*.8,e*.18,n*.2),t.fillStyle="#f0f0f0",t.fillRect(e*.18,n*.8,e*.18,n*.2),t.fillStyle="#32006a",t.fillRect(e*.36,n*.8,e*.18,n*.2),t.fillStyle="#131313",t.fillRect(e*.54,n*.8,e*.46,n*.2)}function Su(t,e,n){t.save(),t.globalCompositeOperation="destination-in",t.globalAlpha=1,t.fillStyle="#000",t.beginPath(),ls(t,e*.07,n*.09,e*.86,n*.82,Math.min(e,n)*.16),t.fill(),t.restore(),t.save(),t.globalCompositeOperation="destination-over",t.fillStyle="#0d0a0a",t.fillRect(0,0,e,n),t.restore();const i=t.createRadialGradient(e/2,n/2,n*.15,e/2,n/2,e*.55);i.addColorStop(0,"rgba(255,255,255,0.10)"),i.addColorStop(1,"rgba(0,0,0,0.55)"),t.fillStyle=i,t.beginPath(),ls(t,e*.07,n*.09,e*.86,n*.82,Math.min(e,n)*.16),t.fill()}function vs(t,e,n,i=.22){t.fillStyle=`rgba(0,0,0,${i})`;for(let r=0;r<n;r+=3)t.fillRect(0,r,e,1)}function CA(){const{c:t,g:e}=wi(160,120),n=wi(160,120);Z0(n.g,160,120);const i=dr(t);return{tex:i,pintar:r=>{const a=r*18%120;e.drawImage(n.c,0,-a),e.drawImage(n.c,0,120-a),vs(e,160,120),Su(e,160,120),i.needsUpdate=!0}}}function jm(t,e){const{c:n,g:i}=wi(160,120),r=dr(n),a=yu(e),o=a()*10,s="#"+new je(t).lerp(new je("#ffffff"),.35).getHexString(),l="#"+new je(t).multiplyScalar(.45).getHexString();return{tex:r,pintar:u=>{const d=.5+.5*Math.sin(u*1.7+o),f=i.createRadialGradient(80,50+d*20,4,80,60,110);f.addColorStop(0,s),f.addColorStop(.55,t),f.addColorStop(1,l),i.globalAlpha=1,i.fillStyle=f,i.fillRect(0,0,160,120),i.globalAlpha=.18;for(let h=0;h<60;h++)i.fillStyle=a()>.5?"#fff":"#000",i.fillRect(a()*160,a()*120,2+a()*20,1);i.globalAlpha=1,vs(i,160,120,.18),Su(i,160,120),r.needsUpdate=!0}}}function bA(t,e){const{c:n,g:i}=wi(96,72),r=dr(n),a=yu(e),o=i.createImageData(96,72),[s,l,u]=[1,3,5].map(d=>parseInt(t.slice(d,d+2),16)/255);return{tex:r,pintar:()=>{for(let d=0;d<o.data.length;d+=4){const f=70+a()*185;o.data[d]=f*(.15+.85*s),o.data[d+1]=f*(.15+.85*l),o.data[d+2]=f*(.15+.85*u),o.data[d+3]=255}i.putImageData(o,0,0),vs(i,96,72,.25),Su(i,96,72),r.needsUpdate=!0}}}function RA(){const{c:t,g:e}=wi(160,120),n=e.createLinearGradient(0,0,160,120);return n.addColorStop(0,"#3a3836"),n.addColorStop(.45,"#1c1b1a"),n.addColorStop(1,"#101010"),e.fillStyle=n,e.fillRect(0,0,160,120),e.fillStyle="rgba(255,255,255,0.10)",e.beginPath(),e.ellipse(52,34,40,12,-.2,0,Math.PI*2),e.fill(),Su(e,160,120),dr(t)}const qm=[{base:"#5b3a22",veta:!0},{base:"#2a2624",veta:!1},{base:"#d6c8ad",veta:!1},{base:"#c4561a",veta:!1}],J0={x0:.05,x1:.73,y0:.08,y1:.92};function PA(t,e,n){const{c:a,g:o}=wi(256,192),s=yu(n);if(o.fillStyle=t,o.fillRect(0,0,256,192),e)for(let x=0;x<46;x++){o.strokeStyle=`rgba(${s()>.5?"30,15,5":"120,80,45"},${.15+s()*.2})`,o.lineWidth=1+s()*2;const m=s()*192;o.beginPath(),o.moveTo(0,m),o.bezierCurveTo(256*.3,m+(s()-.5)*12,256*.7,m+(s()-.5)*12,256,m+(s()-.5)*8),o.stroke()}else for(let x=0;x<900;x++)o.fillStyle=`rgba(${s()>.5?"255,255,255":"0,0,0"},0.04)`,o.fillRect(s()*256,s()*192,2,2);const l=o.createLinearGradient(0,0,0,192);l.addColorStop(0,"rgba(255,255,255,0.18)"),l.addColorStop(.1,"rgba(255,255,255,0)"),l.addColorStop(.9,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,0.35)"),o.fillStyle=l,o.fillRect(0,0,256,192);const{x0:u,x1:d,y0:f,y1:h}=J0;o.fillStyle="#121010",o.beginPath(),ls(o,256*u-6,192*f-6,256*(d-u)+12,192*(h-f)+12,26),o.fill();const p=256*.76,v=256*.2;o.fillStyle="rgba(0,0,0,0.25)",o.fillRect(p,192*.08,v,192*.84);for(const[x,m]of[[.22,.075],[.42,.075],[.58,.045]]){const c=p+v/2,g=192*x,_=o.createRadialGradient(c-3,g-3,1,c,g,192*m);_.addColorStop(0,"#d8d4cc"),_.addColorStop(.5,"#6c6862"),_.addColorStop(1,"#1c1a18"),o.fillStyle=_,o.beginPath(),o.arc(c,g,192*m,0,Math.PI*2),o.fill()}o.fillStyle="rgba(0,0,0,0.55)";for(let x=192*.68;x<192*.9;x+=6)o.fillRect(p+6,x,v-12,3);return dr(a)}function LA(){const{c:t,g:e}=wi(256,256);for(let n=0;n<2;n++)for(let i=0;i<2;i++)e.fillStyle=(i+n)%2?"#141012":"#efe2c8",e.fillRect(i*128,n*128,128,128);return e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=2,e.strokeRect(0,0,256,256),e.beginPath(),e.moveTo(128,0),e.lineTo(128,256),e.moveTo(0,128),e.lineTo(256,128),e.stroke(),dr(t)}function Xm(t){const{c:i,g:r}=wi(1280,800),a=r.createRadialGradient(1280/2,0,50,1280/2,800*.3,1280*.8);a.addColorStop(0,"#2a1d44"),a.addColorStop(1,"#0d0b1e"),r.fillStyle=a,r.fillRect(0,0,1280,800),r.fillStyle="#fff3dc",r.textAlign="center",r.font="italic 900 120px 'That That New', Georgia, serif",r.shadowColor="#7d3a52",r.shadowOffsetX=5,r.shadowOffsetY=5,r.fillText("TINTA TV",1280/2,150),r.shadowColor="transparent";const o=250,s=[[1280/2-o*1.6,230],[1280/2-o/2,230],[1280/2+o*.6,230],[1280/2-o*1.05,520],[1280/2+o*.05,520]];return t.forEach((l,u)=>{const[d,f]=s[u];r.fillStyle="#3b2a1c",r.beginPath(),ls(r,d-14,f-14,o+28,o+28,18),r.fill(),r.save(),r.beginPath(),ls(r,d,f,o,o,22),r.clip(),l.complete&&l.naturalWidth&&r.drawImage(l,d,f,o,o),r.restore()}),vs(r,1280,800,.12),dr(i)}function Tl(t){return new k(1.1*Math.sin(t*.075),.45*Math.sin(t*.05+1),t)}function yr(t){const e=Tl(t),n=Tl(t-.05).sub(Tl(t+.05)).normalize(),i=new k().crossVectors(n,new k(0,1,0)).normalize(),r=new k().crossVectors(i,n).normalize();return{p:e,adelante:n,derecha:i,arriba:r}}class DA{constructor(e){this.o=e,this.escena=new gA,this.camara=new Yt(Tn.fov,1,.05,80),this.senales=[],this.luces=[],this.fotos=[],this.inicio=-1,this.raf=0,this.terminado=!1,this.renderer=new mA({canvas:e.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.toneMapping=E0,this.renderer.toneMappingExposure=1.05,this.escena.background=new je("#140c0a"),this.escena.fog=new _h("#140c0a",13,32),this.zFin=-43*Tn.paso,this.fotos=e.fotosMenu.map(()=>new Image),this.construir(),this.redimensionar()}construir(){const{radio:e,paso:n,anillos:i,tramos:r,encendidas:a}=Tn,o=yu(7),s=e*Math.cos(Math.PI/8),l=2*e*Math.sin(Math.PI/8),u=CA();this.senales.push(u);const d=r.map((z,W)=>{const ee=jm(z,11+W),te=bA(z,31+W),me=jm(z,51+W);return this.senales.push(ee,te,me),[ee,te,me]}),f=RA(),h=qm.map((z,W)=>{const ee=new xo({color:z.base,roughness:.6,metalness:.02}),te=new xo({map:PA(z.base,z.veta,90+W),roughness:.45,metalness:.02});return[ee,ee,ee,ee,te,ee]}),p=new xo({map:f,roughness:.18,metalness:.1}),v=[0,1].map(z=>{const W=LA();return W.wrapS=W.wrapT=Kl,W.offset.set(z*.5,0),new xo({map:W,roughness:.22,metalness:.05})}),x=new Ja(l*.96,n*.96,.7);x.translate(0,0,-.37);const{x0:m,x1:c,y0:g,y1:_}=J0,y=l*.96,L=n*.96,b=new Wi(y*(c-m)*1.04,L*(_-g)*1.04);b.translate(y*((m+c)/2-.5),0,0);const w=new Wi(l*1.02,n*1.01),R=qm.map(()=>[]),T=new Map,S=[[],[]],P=new Map,Y=z=>{let W=P.get(z);return W||(W=new Bo({map:z.tex,toneMapped:!1}),P.set(z,W)),W};for(let z=0;z<i;z++){const W=-z*n,{p:ee,adelante:te,derecha:me,arriba:j}=yr(W),ie=Math.min(r.length-1,Math.floor(z/i*r.length*1.05));for(let oe=0;oe<8;oe++){const re=-Math.PI/2+oe*Math.PI/4,ye=me.clone().multiplyScalar(Math.cos(re)).add(j.clone().multiplyScalar(Math.sin(re))),Le=ee.clone().add(ye.clone().multiplyScalar(s)),Ie=ye.clone().negate(),Ye=new k().crossVectors(Ie,te).normalize(),ke=new nt().makeBasis(Ye,te.clone().negate(),Ie).setPosition(Le);if(oe===0){S[z%2].push(ke);continue}const He=o();R[He<.45?0:He<.75?1:He<.9?2:3].push(ke);const F=ke.clone().multiply(new nt().makeTranslation(0,0,.012));let pt;if(o()>a||z<1)pt=p;else{const Fe=o();pt=Fe<.25?Y(u):Y(d[ie][Fe<.33?1:o()<.5?0:2])}T.has(pt)||T.set(pt,[]),T.get(pt).push(F)}}const O=(z,W,ee,te)=>{const me=new xA(z,W,ee.length);return ee.forEach((j,ie)=>{me.setMatrixAt(ie,j)}),me.instanceMatrix.needsUpdate=!0,this.escena.add(me),me};R.forEach((z,W)=>z.length&&O(x,h[W],z)),T.forEach((z,W)=>O(b,W,z)),S.forEach((z,W)=>O(w,v[W],z));const Q=wi(512,384);Z0(Q.g,512,384),vs(Q.g,512,384,.25);const U=dr(Q.c);this.vidrio=new rn(new Wi(1,1),new Bo({map:U,transparent:!0,toneMapped:!1,depthWrite:!1})),this.escena.add(this.vidrio);const I=yr(this.zFin-n*.4);this.texMenu=Xm(this.fotos),this.fotos.forEach(z=>z.onload=()=>this.refrescarMenu());const G=e*2.05;this.pantallaMenu=new rn(new Wi(G,G*.625),new Bo({map:this.texMenu,toneMapped:!1})),this.pantallaMenu.position.copy(I.p),this.pantallaMenu.lookAt(I.p.clone().sub(I.adelante)),this.escena.add(this.pantallaMenu);const A=new rn(new xh(e*1.3,8),new xo({color:"#1a1210",roughness:.6}));A.position.copy(I.p.clone().add(I.adelante.clone().multiplyScalar(.02))),A.lookAt(I.p.clone().sub(I.adelante)),this.escena.add(A),this.escena.add(new wA("#7a5644",.9)),this.escena.add(new SA("#ffe2bc","#2a1810",.7));for(let z=0;z<4;z++){const W=new TA("#ffffff",9,9,1.6);this.luces.push(W),this.escena.add(W)}}refrescarMenu(){if(!this.texMenu)return;const e=Xm(this.fotos);this.pantallaMenu.material.map=e,this.texMenu.dispose(),this.texMenu=e}colorEn(e){const{tramos:n,anillos:i,paso:r}=Tn,a=ui(-e/(i*r))*(n.length-1),o=Math.min(n.length-2,Math.floor(a));return new je(n[o]).lerp(new je(n[o+1]),Fi(a-o))}redimensionar(){const e=window.innerWidth,n=window.innerHeight;this.renderer.setSize(e,n,!1),this.camara.aspect=e/n,this.camara.fov=e<n?Tn.fov+14:Tn.fov,this.camara.updateProjectionMatrix()}pose(e){const{cruce:n,recorrido:i,llegada:r}=Tn.s,a=1.2,o=this.zFin+2.6,s=this.zFin+.35;let l;if(e<n+i){const P=ui(e/(n+i)),Y=1-Math.pow(1-P,2.1);l=a+(o-a)*Y}else{const P=Fi(ui((e-n-i)/r));l=o+(s-o)*P}const{p:u,derecha:d,arriba:f}=yr(l),h=ui((e-n*.6)/(i*.92)),p=1-Fi(ui((e-n-i+.4)/.8)),v=Math.sin(e*2.4)*.38*p,x=Math.sin(e*1.7+.6)*.16*p,m=Fi(h)*Math.PI*2*Tn.vueltas,c=u.clone().add(d.clone().multiplyScalar(v)).add(f.clone().multiplyScalar(x-.15*p));this.camara.position.copy(c);const g=f.clone().multiplyScalar(Math.cos(m)).add(d.clone().multiplyScalar(Math.sin(m)));this.camara.up.copy(g);const _=Tl(l-3.5),y=yr(this.zFin-Tn.paso*.4).p;_.lerp(y,Fi(ui((e-n-i+.5)/.9))),this.camara.lookAt(_);const L=yr(a),b=a-.55,w=yr(b);this.vidrio.position.copy(w.p),this.vidrio.lookAt(L.p);const T=2*.55*Math.tan(eM.degToRad(this.camara.fov/2))*1.08;this.vidrio.scale.set(T*this.camara.aspect,T,1);const S=this.vidrio.material;S.opacity=1-Fi(ui((e-n*.55)/(n*.5))),this.vidrio.visible=S.opacity>.01,this.luces.forEach((P,Y)=>{const O=l-1.5-Y*2.6,Q=yr(O),U=Y%2?1:-1;P.position.copy(Q.p).add(Q.derecha.clone().multiplyScalar(U*1.2)).add(Q.arriba.clone().multiplyScalar(-.9)),P.color.copy(this.colorEn(O)),P.intensity=7*(1-.6*Fi(ui((e-n-i)/r)))}),this.o.alFundir?.(Fi(ui((e-n-i-r*.62)/(r*.36))))}cargarFotos(){this.fotos.forEach((e,n)=>{e.src||(e.src=this.o.fotosMenu[n])})}preparar(){this.pose(0),this.senales.forEach(e=>e.pintar(0)),this.renderer.render(this.escena,this.camara)}iniciar(){if(this.raf)return;this.cargarFotos();const e=n=>{this.inicio<0&&(this.inicio=n);const i=(n-this.inicio)/1e3;if(this.senales.forEach((r,a)=>a%2===Math.floor(i*30)%2?r.pintar(i):null),this.pose(i),this.renderer.render(this.escena,this.camara),i>=AA){this.terminado||(this.terminado=!0,this.o.alTerminar());return}this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}destruir(){cancelAnimationFrame(this.raf),this.escena.traverse(e=>{const n=e;n.geometry?.dispose?.(),(Array.isArray(n.material)?n.material:n.material?[n.material]:[]).forEach(r=>{r.map?.dispose(),r.dispose()})}),this.renderer.dispose()}}const Ym="tintatv";function NA(t){return"/"+t.replace(/^#\/?/,"").split("?")[0].replace(/\/+$/,"")}let of;const e_=[];function sf(t){const e=t.replace(/[^\w\s:.-]/g,"").slice(0,100);of?.count?of.count({path:e,title:e,event:!0}):e_.push(e)}function IA(){if(!/^[a-z0-9-]+$/.test(Ym)||navigator.webdriver||/^(localhost|127\.|192\.168\.|\[::1\])/.test(location.hostname))return;const t=window;t.goatcounter={no_onload:!0,no_events:!0};let e="";const n=()=>{const r=NA(location.hash);r!==e&&(e=r,setTimeout(()=>t.goatcounter?.count?.({path:r,title:document.title}),300))},i=document.createElement("script");i.async=!0,i.src="https://gc.zgo.at/count.js",i.dataset.goatcounter=`https://${Ym}.goatcounter.com/count`,i.addEventListener("load",()=>{of=t.goatcounter,n();for(const r of e_.splice(0))sf(r)}),document.head.appendChild(i),window.addEventListener("hashchange",n)}const St={video:"assets/intro/entrada_tv.mp4",poster:"assets/intro/entrada_tv_poster.jpg",desde:.3,empalme:3.55,acercarDesde:1.7,anchoTv:.6,aspecto:16/9,esperaMaxima:9e3,quietoMaximo:2500,esperaCuadros:12e3,cuadros:{carpeta:"assets/intro/cuadros/",fps:15,total:56,desde:.3}},UA=t=>`${St.cuadros.carpeta}c${String(t).padStart(3,"0")}.jpg`;function $m(t,e){if(!t||e instanceof HTMLVideoElement&&e.readyState<2)return;const n=t.getContext("2d");if(!n)return;const i=(e instanceof HTMLVideoElement?e.videoWidth:e.width)||16,r=(e instanceof HTMLVideoElement?e.videoHeight:e.height)||9,a=Math.max(t.width/i,t.height/r),o=i*a,s=r*a;try{n.drawImage(e,(t.width-o)/2,(t.height-s)/2,o,s)}catch{}}function FA(t,e,n){const i=Math.max(t,e*St.aspecto),r=Math.max(t,t*.96/St.anchoTv),a=Math.min(i,r);return a+(i-a)*n}function OA({reducido:t,alTerminar:e}){const n=de.useRef(null),i=de.useRef(null),r=de.useRef(null),a=de.useRef(null),o=de.useRef(null),s=de.useRef(null),l=de.useRef(!1),u=de.useRef(!1),[d,f]=de.useState("video"),h=de.useRef(null),[p,v]=de.useState("tv"),[x,m]=de.useState({vw:window.innerWidth,vh:window.innerHeight}),[c,g]=de.useState(0),[_,y]=de.useState(null),[L,b]=de.useState(!1),w=de.useRef(!1),R=()=>{l.current||(l.current=!0,e())};if(de.useEffect(()=>{t&&R()},[t]),de.useLayoutEffect(()=>{const O=()=>{m({vw:window.innerWidth,vh:window.innerHeight}),s.current?.redimensionar()};return window.addEventListener("resize",O),()=>window.removeEventListener("resize",O)},[]),de.useEffect(()=>{o.current?.focus({preventScroll:!0})},[]),de.useEffect(()=>{if(!(t||!r.current)){try{s.current=new DA({canvas:r.current,fotosMenu:Object.values(xd),alFundir:O=>{a.current&&(a.current.style.opacity=String(O))},alTerminar:()=>{Ji.desdeTunel=!0,R()}}),s.current.preparar()}catch(O){s.current=null,sf(`intro-sin-tunel: ${String(O?.message??O).slice(0,80)}`)}return()=>{s.current?.destruir(),s.current=null}}},[t]),de.useEffect(()=>{if(t)return;const O=new AbortController,Q=document.createElement("video");Q.muted=!0,Q.playsInline=!0,Q.setAttribute("muted",""),Q.setAttribute("playsinline",""),Q.preload="none",Q.src=St.video,Q.play().then(()=>{},I=>{I?.name!=="NotAllowedError"||O.signal.aborted||(O.abort(),w.current=!0,b(!0))}).finally(()=>{Q.pause(),Q.removeAttribute("src"),Q.load()}),fetch(St.video,{signal:O.signal}).then(I=>{if(!I.ok)throw new Error(String(I.status));return I.arrayBuffer()}).then(()=>{y(St.video),s.current?.cargarFotos()}).catch(()=>!O.signal.aborted&&y(St.video));const U=window.setTimeout(()=>!u.current&&!w.current&&R(),St.esperaMaxima);return()=>{O.abort(),window.clearTimeout(U)}},[t]),de.useEffect(()=>{if(t||!_&&!L)return;const O=n.current;if(!O)return;let Q=0,U=!0,I=!1,G=-1,A=performance.now(),z=()=>O.currentTime,W=()=>$m(i.current,O),ee=()=>O.ended;const te=()=>{if(!U)return;const oe=z(),re=performance.now();if(oe!==G)G=oe,A=re;else if(u.current&&!I&&!ee()&&re-A>St.quietoMaximo){R();return}if(g(Math.min(1,Math.max(0,(oe-St.acercarDesde)/(St.empalme-St.acercarDesde)))),W(),!I&&oe>=St.empalme&&(I=!0,s.current&&(v("empalme"),s.current.iniciar(),window.setTimeout(()=>v("tunel"),380))),ee()&&!s.current){R();return}Q=requestAnimationFrame(te)},me=async()=>{if(!U||l.current)return;sf("intro-con-cuadros"),f("cuadros");const oe=St.cuadros,re=Array.from({length:oe.total},(He,F)=>{const pt=new Image;return pt.src=UA(F),pt});if(await Promise.race([Promise.all(re.map(He=>He.decode().catch(()=>{}))),new Promise(He=>window.setTimeout(He,St.esperaCuadros))]),!U||l.current)return;if(!re[0].complete||!re[0].naturalWidth)return R();const ye=h.current,Le=ye?.getContext("2d");if(!ye||!Le)return R();const Ie=performance.now(),Ye=oe.desde+oe.total/oe.fps;let ke=-1;z=()=>Math.min(Ye,oe.desde+(performance.now()-Ie)/1e3),ee=()=>z()>=Ye,W=()=>{const He=Math.min(oe.total-1,Math.floor((z()-oe.desde)*oe.fps));He!==ke&&re[He].complete&&re[He].naturalWidth&&(Le.drawImage(re[He],0,0,ye.width,ye.height),ke=He),$m(i.current,ye)},u.current=!0,A=performance.now(),Q=requestAnimationFrame(te)};if(L)return me(),()=>{U=!1,cancelAnimationFrame(Q)};const j=()=>{O.currentTime<St.desde&&(O.currentTime=St.desde)};O.readyState>=1?j():O.addEventListener("loadedmetadata",j,{once:!0}),O.play().then(()=>{u.current=!0,A=performance.now(),Q=requestAnimationFrame(te)},()=>{O.removeAttribute("src"),me()});const ie=()=>!u.current&&void me();return O.addEventListener("error",ie,{once:!0}),()=>{U=!1,cancelAnimationFrame(Q),O.removeEventListener("error",ie)}},[t,_,L]),t)return null;const T=FA(x.vw,x.vh,c),S=T/St.aspecto,P={width:T,height:S,left:(x.vw-T)/2,top:(x.vh-S)/2},Y=S<x.vh-1;return D.jsxs("div",{className:`intro fase-${p}`,children:[D.jsx("h1",{className:"sr-only",children:"Tinta TV"}),D.jsx("canvas",{ref:r,className:"intro-tunel3d","aria-hidden":"true"}),D.jsxs("div",{className:"intro-tv","aria-hidden":"true",children:[Y&&D.jsx("canvas",{ref:i,className:"intro-tv-fondo",width:48,height:Math.round(48*x.vh/x.vw),style:{backgroundImage:`url(${St.poster})`}}),D.jsx("video",{ref:n,className:"intro-tv-clip",style:{...P,visibility:d==="video"?"visible":"hidden"},src:_??void 0,poster:St.poster,muted:!0,playsInline:!0,preload:"auto"}),d==="cuadros"&&D.jsx("canvas",{ref:h,className:"intro-tv-clip intro-tv-cuadros",width:854,height:480,style:{...P,backgroundImage:`url(${St.poster})`}})]}),D.jsx("div",{className:"intro-barrido","aria-hidden":"true"}),D.jsx("div",{className:"intro-vhs","aria-hidden":"true"}),D.jsx("div",{ref:a,className:"intro-fundido-menu","aria-hidden":"true"}),D.jsx("button",{ref:o,type:"button",className:"boton-saltar",onClick:R,children:"Saltar intro"})]})}const zA=["Tu situación","Un tema","Lectura"];function t_({actual:t}){return D.jsx("nav",{className:"pasos","aria-label":"Recorrido",children:D.jsx("ol",{children:zA.map((e,n)=>{const i=n+1,r=i<t?"hecho":i===t?"actual":"pendiente";return D.jsxs("li",{className:`paso paso-${r}`,"aria-current":i===t?"step":void 0,children:[D.jsx("span",{className:"paso-n","aria-hidden":"true",children:i}),D.jsx("span",{className:"paso-t",children:e}),i===t&&D.jsxs("span",{className:"sr-only",children:[" (paso ",i," de 3)"]})]},e)})})})}const Km=[{dur:7.4,retraso:-4.3},{dur:9.8,retraso:-4.5},{dur:8.6,retraso:-4.5},{dur:11.2,retraso:-4.3},{dur:6.9,retraso:-1.5}];function kA(){const t=de.useRef(null),[e]=de.useState(()=>{const n=Ji.desdeTunel;return Ji.desdeTunel=!1,n});return de.useEffect(()=>{t.current?.focus({preventScroll:!0})},[]),D.jsxs("main",{className:"menu",children:[D.jsx("div",{className:"menu-reflejo","aria-hidden":"true"}),e&&D.jsx("div",{className:"menu-luz-tunel","aria-hidden":"true"}),D.jsxs("header",{className:"menu-cabecera",children:[D.jsx("p",{className:"menu-marca","aria-hidden":"true",children:"TINTA TV"}),D.jsx("h1",{ref:t,tabIndex:-1,className:"menu-llamado",children:"Elige la opción que más te representa"}),D.jsx(t_,{actual:1})]}),D.jsx("ul",{className:"menu-tvs",children:Oo.canales.map((n,i)=>{const r=Km[i%Km.length];return D.jsx("li",{children:D.jsx("a",{className:"tv",href:er({vista:"canal",canal:n.id}),"aria-label":n.nombre,style:{"--vhs-dur":`${r.dur}s`,"--vhs-retraso":`${r.retraso}s`},children:D.jsxs("span",{className:"tv-mueble",children:[D.jsxs("span",{className:"tv-pantalla",children:[D.jsx("img",{src:xd[n.id],alt:"",width:508,height:508,loading:i<3?"eager":"lazy"}),D.jsx("img",{className:"tv-arrastre",src:xd[n.id],alt:"","aria-hidden":"true",width:508,height:508}),D.jsx("span",{className:"tv-linea","aria-hidden":"true"}),D.jsx("span",{className:"tv-luz","aria-hidden":"true"}),D.jsxs("span",{className:"tv-ch","aria-hidden":"true",children:["CH ",String(i+1).padStart(2,"0")]})]}),D.jsxs("span",{className:"tv-perillas","aria-hidden":"true",children:[D.jsx("i",{}),D.jsx("i",{})]})]})})},n.id)})}),D.jsxs("footer",{className:"menu-fuentes",children:[D.jsx("h2",{children:"Fuentes"}),D.jsx("ol",{children:By.map(n=>D.jsx("li",{children:D.jsx("a",{href:n.url,target:"_blank",rel:"noopener noreferrer",children:n.titulo})},n.clave))})]})]})}const BA=[941,1672],VA={zona:[.05,.105,.72,.27]},HA={fov_vertical_grados:40,inclinacion_grados:0,apoyo_cajas_grados:7,factor_giro:1},GA=[{modelo:"DVD_01.glb",tema:"¿Qué digo si me ofrecen?",apoyo:[.235,.722],altura_aparente:.338},{modelo:"DVD_02.glb",tema:"Me da curiosidad",apoyo:[.505,.681],altura_aparente:.264},{modelo:"DVD_03.glb",tema:"Mis amigos vapean, ¿y yo?",apoyo:[.736,.655],altura_aparente:.233}],WA={factor_paso:1.12},xi={dimensiones_px:BA,encabezado:VA,camara:HA,objetos:GA,cuarta_caja:WA},n_=xi.dimensiones_px[0],i_=xi.dimensiones_px[1],Sh=n_/i_,an={ancho:.134,alto:.19,fondoMin:-.0045,fondoMax:.0092},Qm={fov:xi.camara.fov_vertical_grados,inclinacion:xi.camara.inclinacion_grados*Math.PI/180};function jA(){const t=new Yt(Qm.fov,Sh,.02,20);return t.position.set(0,0,0),t.rotation.set(-Qm.inclinacion,0,0),t.updateMatrixWorld(!0),t.updateProjectionMatrix(),t}const Mh=jA();function r_(t,e=Mh){const n=t.clone().project(e);return[(n.x+1)/2,(1-n.y)/2]}function qA(t,e,n){return new k(t*2-1,1-e*2,.5).unproject(n).sub(n.position).normalize()}function XA(t){const e=new Wr().setFromEuler(new Ln(-t.apoyo,t.giro,0,"YXZ"));return new nt().compose(new k(...t.posicion),e,new k(1,1,1))}function YA(){const t=[];for(const e of[-.134/2,an.ancho/2])for(const n of[0,an.alto])for(const i of[an.fondoMin,an.fondoMax])t.push(new k(e,n,i));return t}function $A(t,e=Mh){const n=XA(t);let i=1/0,r=1/0,a=-1/0,o=-1/0;for(const s of YA()){const[l,u]=r_(s.applyMatrix4(n),e);i=Math.min(i,l),a=Math.max(a,l),r=Math.min(r,u),o=Math.max(o,u)}return{x:i,y:r,w:a-i,h:o-r}}const lf=xi.camara.apoyo_cajas_grados*Math.PI/180;function Zm(t,e,n,i){const r=qA(t,e,Mh);let a=.1,o=6;for(let s=0;s<40;s++){const l=(a+o)/2,u=r.clone().multiplyScalar(l);$A({posicion:[u.x,u.y,u.z],giro:i,apoyo:lf}).h>n?a=l:o=l}return r.multiplyScalar((a+o)/2)}function KA(t){const e=xi.objetos,n=e.map(d=>Zm(d.apoyo[0],d.apoyo[1],d.altura_aparente,0)),i=n[n.length-1].clone().sub(n[0]).setY(0).normalize(),r=Math.atan2(-i.z,i.x)*xi.camara.factor_giro,a=e.map(d=>Zm(d.apoyo[0],d.apoyo[1],d.altura_aparente,r));if(t<=a.length)return a.slice(0,t).map(d=>({posicion:[d.x,d.y,d.z],giro:r,apoyo:lf}));const o=xi.cuarta_caja,s=a[a.length-1],l=s.clone().sub(a[a.length-2]).multiplyScalar(o.factor_paso),u=Array.from({length:t-a.length},(d,f)=>s.clone().add(l.clone().multiplyScalar(f+1)));return[...a,...u].map(d=>({posicion:[d.x,d.y,d.z],giro:r,apoyo:lf}))}const QA=xi.encabezado.zona;function Dr(t,e,n){const i=[[0,0],[t,0],[t,e],[0,e]],r=[],a=[];for(let m=0;m<4;m++){const[c,g]=i[m],[_,y]=n[m];r.push([c,g,1,0,0,0,-_*c,-_*g]),a.push(_),r.push([0,0,0,c,g,1,-y*c,-y*g]),a.push(y)}const o=ZA(r,a),[s,l,u,d,f,h,p,v]=o;return`matrix3d(${[s,d,0,p,l,f,0,v,0,0,1,0,u,h,0,1].map(m=>+m.toFixed(10)).join(",")})`}function ZA(t,e){const n=e.length,i=t.map((r,a)=>[...r,e[a]]);for(let r=0;r<n;r++){let a=r;for(let o=r+1;o<n;o++)Math.abs(i[o][r])>Math.abs(i[a][r])&&(a=o);[i[r],i[a]]=[i[a],i[r]];for(let o=0;o<n;o++){if(o===r)continue;const s=i[o][r]/i[r][r];for(let l=r;l<=n;l++)i[o][l]-=s*i[r][l]}}return i.map((r,a)=>r[n]/r[a])}const wl={apoyo:6,grosor:an.fondoMax-an.fondoMin};function JA(){const t=KA(3).map(r=>new k(...r.posicion)),e=t[2].clone().sub(t[0]).setY(0).normalize(),n=Math.atan2(-e.z,e.x),i=new k(-e.z,0,e.x);return i.dot(t[0].clone().negate())<0&&i.negate(),{origen:t[0],dir:e,giro:n,delante:i}}const qr={id:"vertical",fondo:"assets/estante/estante_fondo.png",ancho:n_,alto:i_,aspecto:Sh,cubrir:!1,proyectar:t=>r_(t),repisa:JA(),foto:{fondo:t=>.685-.0758*t,borde:t=>.778-.141*t},limites:[.125,.86],centrar:!1,giroCaras:.4,escala:.82,atrasMin:.05,hueco:.008,lomos:{izquierda:null,derecha:.875,maximo:14,adelante:.05},encabezado:QA,luz:[.3,.3],sacar:{avance:.012,alza:.03,apoyo:0}},Lt={w:2752,h:1536,fov:40,horizonte:749/1536,fondoY:1010/1536,bordeY:1052/1536,xIzq:700/2752,xDer:2050/2752};function eC(){const t=new Yt(Lt.fov,Lt.w/Lt.h,.02,20),e=Math.tan(Lt.fov/2*Math.PI/180);return t.rotation.set(Math.atan((.5-Lt.horizonte)*2*e),0,0),t.updateMatrixWorld(!0),t.updateProjectionMatrix(),t}const uf=eC(),tC=t=>{const e=t.clone().project(uf);return[(e.x+1)/2,(1-e.y)/2]};function nC(t,e){const n=new k(t*2-1,1-e*2,.5).unproject(uf).sub(uf.position).normalize();return n.multiplyScalar(-.2/n.y)}const iC={id:"horizontal",fondo:"assets/estante/estante_fondo_horizontal.jpg",ancho:Lt.w,alto:Lt.h,aspecto:Lt.w/Lt.h,cubrir:!0,proyectar:tC,repisa:{origen:nC(.5,Lt.fondoY+(Lt.bordeY-Lt.fondoY)/3),dir:new k(1,0,0),giro:0,delante:new k(0,0,1)},foto:{fondo:()=>Lt.fondoY,borde:()=>Lt.bordeY},limites:[Lt.xIzq+.02,Lt.xDer-.02],centrar:!0,giroCaras:0,escala:1.12,atrasMin:-.15,hueco:.028,lomos:{izquierda:Lt.xIzq+.006,derecha:Lt.xDer-.006,maximo:9,adelante:an.fondoMax-an.ancho/2},encabezado:[.2,.075,.8,.235],luz:[.5,.33],tubo:540/1536,sacar:{avance:.16,alza:.03,apoyo:0}};function rC(t,e){return t>e?iC:qr}function aC(t){const e=new Wr().setFromEuler(new Ln(-t.apoyo,t.giro,0,"YXZ"));return new nt().compose(t.posicion,e,new k(1,1,1))}function a_(t,e=qr){const n=e.repisa,i=n.giro*e.giroCaras,r=wl.apoyo*Math.PI/180,a=e.limites;let o=e.escala;const s=m=>Na(m,0,e),l=(m,c)=>{const g=n.origen.clone().add(n.delante.clone().multiplyScalar(-m)),_=b=>({posicion:g.clone().add(n.dir.clone().multiplyScalar(b)),giro:i,apoyo:r,escala:o}),y=[_(c)];let L=c;for(let b=1;b<t;b++){const w=tn(s(y[b-1]).frente);let R=.02,T=.6;for(let S=0;S<30;S++){const P=(R+T)/2;tn(s(_(L+P)).frente).x>=w.x+w.w+e.hueco?T=P:R=P}L+=T,y.push(_(L))}return y},u=(m,c)=>{let g=-1,_=1;for(let y=0;y<34;y++){const L=(g+_)/2;tn(s(l(m,L)[0]).frente).x<c?g=L:_=L}return l(m,_)},d=m=>{const c=tn(s(m[0]).frente),g=tn(s(m[m.length-1]).frente);return[c.x,g.x+g.w]},f=m=>{let c=u(m,a[0]);if(e.centrar)for(let g=0;g<2;g++){const[_,y]=d(c);c=u(m,(a[0]+a[1])/2-(y-_)/2)}return c},h=m=>{const[c,g]=d(m);return c>=a[0]-1e-4&&g<=a[1]},p=m=>m.every(c=>cf(s(c),.004,e)),v=()=>{let m=e.atrasMin,c=f(m);for(let g=0;g<40&&!h(c);g++){const _=f(m+.004);if(!p(_))break;m+=.004,c=_}return c};let x=v();for(let m=0;m<12&&(!h(x)||!p(x));m++)o*=.96,x=v();return x}function oC(t,e,n=qr){const i=n.sacar,r=t.apoyo+(i.apoyo*Math.PI/180-t.apoyo)*e;return Na(t,i.avance*e,n,i.alza*e,r)}function Na(t,e=0,n=qr,i=0,r=t.apoyo){const a=new k(Math.sin(t.giro),0,Math.cos(t.giro)),o={...t,apoyo:r,posicion:t.posicion.clone().add(a.clone().multiplyScalar(e)).add(new k(0,i,0))},s=aC(o),l=t.escala??n.escala,u=an.ancho/2*l,d=an.fondoMin*l,f=an.fondoMax*l,h=an.alto*l,p=(P,Y,O)=>new k(P,Y,O).applyMatrix4(s),v=(P,Y,O)=>n.proyectar(p(P,Y,O)),x=[v(-u,h,f),v(u,h,f),v(u,0,f),v(-u,0,f)],m=[v(-u,h,f),v(-u,h,d),v(-u,0,d),v(-u,0,f)],c=[v(u,h,d),v(u,h,f),v(u,0,f),v(u,0,d)],g=[v(-u,h,d),v(u,h,d),v(u,h,f),v(-u,h,f)],_=t.posicion.y,y=(P,Y)=>n.proyectar(p(P,0,Y).setY(_)),L=[y(-u,d),y(u,d),y(u,f),y(-u,f)],b=new k(0,-1,0).add(a.clone().multiplyScalar(-.42)).normalize(),w=P=>P.clone().add(b.clone().multiplyScalar((P.y-_)/-b.y)),R=[n.proyectar(w(p(-u,0,f))),n.proyectar(w(p(u,0,f))),n.proyectar(w(p(u,h,d))),n.proyectar(w(p(-u,h,d)))],T=(P,Y)=>Y.clone().transformDirection(s).dot(P.clone().negate())>0,S={frente:T(p(0,h/2,f),new k(0,0,1)),lomo:T(p(-u,h/2,(d+f)/2),new k(-1,0,0)),canto:T(p(u,h/2,(d+f)/2),new k(1,0,0)),tapa:T(p(0,h,(d+f)/2),new k(0,1,0))};return{frente:x,lomo:m,canto:c,tapa:g,huella:L,sombra:R,ve:S,distancia:p(0,h/2,0).length(),alza:i}}function tn(t){const e=t.map(a=>a[0]),n=t.map(a=>a[1]),i=Math.min(...e),r=Math.min(...n);return{x:i,y:r,w:Math.max(...e)-i,h:Math.max(...n)-r}}function sC(t,e=qr){const n=a_(t,e),i=e.repisa,r=n[0].escala??e.escala,a=n[0].giro+Math.PI/2,o=wl.grosor*r+8e-4,s=i.delante.clone().multiplyScalar(e.lomos.adelante*r),l=g=>({posicion:g.clone().add(s),giro:a,apoyo:0,escala:r}),u=g=>Na(g,0,e),d=g=>{const _=u(g);return tn(_.ve.lomo?_.lomo:_.canto)},f=tn(u(n[0]).frente),h=tn(u(n[n.length-1]).frente),p=e.id==="horizontal"?.04:.004,v=[],{izquierda:x,derecha:m,maximo:c}=e.lomos;if(m!==null){const g=n[n.length-1],_=[];let y=(an.ancho/2+wl.grosor)*r;for(let L=0;L<80;L++){const b=l(g.posicion.clone().add(i.dir.clone().multiplyScalar(y))),w=d(b);if(w.x+w.w>m)break;w.x>h.x+h.w+p&&cf(u(b),.002,e)&&_.push(b),y+=o}v.push(..._.slice(-c))}if(x!==null){const g=n[0],_=[];let y=(an.ancho/2+wl.grosor)*r;for(let L=0;L<80;L++){const b=l(g.posicion.clone().add(i.dir.clone().multiplyScalar(-y))),w=d(b);if(w.x<x)break;w.x+w.w<f.x-p&&cf(u(b),.002,e)&&_.push(b),y+=o}v.push(..._.slice(-c))}return v}({...qr.foto});function cf(t,e=.004,n=qr){return t.huella.every(([i,r])=>r>=n.foto.fondo(i)+e&&r<=n.foto.borde(i))}function lC(t,e,n,i=0,r=.55,a=Sh,o=!1,s=.55){const u=(n[0]+n[1])/2,d=n[1]-n[0],f=o?Math.max(e,t/a):e;let p=Math.min(t*.86,t-2*12)/d/a;t>e&&(p=Math.min(p,e*1.7)),p=Math.max(p,f);const v=i*i*(3-2*i),x=f*Math.pow(p/f,v),m=x*a,c=m>=t;let g=c?t/2-u*m:(t-m)/2;c&&(g=Math.min(0,Math.max(t-m,g)));const _=o?Math.min(0,Math.max(e-f,(e-f)*.25)):0,y=Math.min(0,Math.max(e-x,e*s-r*x)),L=_+(y-_)*v;return{w:m,h:x,left:g,top:L,desplazable:!1,margen:12,recortado:c,k:v}}const Jm={espera:650,acercar:1100},eg={sale:{omega:10,zeta:.8},vuelve:{omega:24,zeta:1}};function uC(t,e,n){const[i,r]=de.useState({}),a=de.useRef({});return de.useEffect(()=>{const o=d=>d===t?1:0;if(n){const d=Object.fromEntries(e.map(f=>[f,o(f)]));a.current=Object.fromEntries(e.map(f=>[f,{x:o(f),v:0}])),r(d);return}let s=0,l=performance.now();const u=d=>{const f=Math.min(.1,(d-l)/1e3);l=d;let h=!0;const p={};for(const v of e){const x=a.current[v]??{x:0,v:0},m=o(v),{omega:c,zeta:g}=m===1?eg.sale:eg.vuelve,_=Math.max(1,Math.ceil(f/.004));for(let y=0;y<_;y++){const L=f/_;x.v+=(-c*c*(x.x-m)-2*g*c*x.v)*L,x.x+=x.v*L}Math.abs(x.x-m)<.002&&Math.abs(x.v)<.02?(x.x=m,x.v=0):h=!1,a.current[v]=x,p[v]=x.x}r(p),h||(s=requestAnimationFrame(u))};return s=requestAnimationFrame(u),()=>cancelAnimationFrame(s)},[t,e.join("|"),n]),i}let tg=!1;function cC(t,e,n,i,r){const{reducido:a,margen:o,debajo:s}=r,l=[t.x+t.w/2,t.y+t.h/2],u=i+8,d=n-o-s,f=a?1.12:Math.max(1.35,.4*n/t.h),h=Math.max(1,Math.min(f,(d-u)/t.h,(e-2*o)*.98/t.w)),p=t.w*h,v=t.h*h,x=l[0]<e/2?1:-1,m=Math.min(e-o-p/2,Math.max(o+p/2,l[0]+(e/2-l[0])*(a?0:.18))),c=Math.min(d-v/2,Math.max(u+v/2,l[1]-(a?0:.06*t.h))),g=Math.min(1,Math.abs(l[0]-e/2)/(e/2));return{dx:m-l[0],dy:c-l[1],escala:h,giroY:a?0:x*(8+4*g),giroX:a?0:2.5,rect:{x:m-p/2,y:c-v/2,w:p,h:v},lado:x}}const Jl=400,Vo=567,Ho=42;function dC({canalId:t,oculto:e,reducido:n,regresoDe:i}){const r=de.useMemo(()=>zp(t),[t]),[a,o]=de.useState(()=>({vw:window.innerWidth,vh:window.innerHeight})),s=de.useRef(null),[l,u]=de.useState(64);de.useLayoutEffect(()=>{const V=s.current?.getBoundingClientRect().bottom;V&&Math.abs(V-l)>.5&&u(V)}),de.useLayoutEffect(()=>{const V=()=>o({vw:window.innerWidth,vh:window.innerHeight});return window.addEventListener("resize",V),()=>window.removeEventListener("resize",V)},[]);const d=rC(a.vw,a.vh),f=de.useMemo(()=>a_(r.length,d),[r.length,d]),h=de.useMemo(()=>sC(r.length,d).map(V=>Na(V,0,d)).sort((V,se)=>se.distancia-V.distancia),[r.length,d]),p=Oo.canales.find(V=>V.id===t),v=Oo.canales.findIndex(V=>V.id===t),x=p?.color_estante_referencia??"#91A9E6",m=de.useMemo(()=>Oo.canales.flatMap(V=>zp(V.id).map(se=>se.portada)),[]),[c,g]=de.useState(null),[_,y]=de.useState(null),L=de.useMemo(()=>r.map(V=>V.id),[r]),b=uC(c,L,n),w=de.useMemo(()=>r.map((V,se)=>({tema:V,e:Na(f[se],0,d)})),[r,f,d]),R=de.useMemo(()=>f.map(V=>tn(Na(V,0,d).frente)),[f,d]),T=de.useMemo(()=>[Math.min(...R.map(V=>V.x))-.02,Math.max(...R.map(V=>V.x+V.w))+.01],[R]),S=de.useMemo(()=>{const V=Math.min(...R.map(_e=>_e.y)),se=Math.max(...R.map(_e=>_e.y+_e.h));return(V+se)/2},[R]),[P,Y]=de.useState(()=>i||n?1:0),[O,Q]=de.useState(!1),U=de.useRef(null);de.useEffect(()=>{U.current?.complete&&Q(!0)},[]),de.useEffect(()=>{if(!O||P>=1)return;if(n){Y(1);return}let V=0;const se=performance.now(),_e=ze=>{const N=Math.min(1,Math.max(0,(ze-se-Jm.espera)/Jm.acercar));Y(N),N<1&&(V=requestAnimationFrame(_e))};return V=requestAnimationFrame(_e),()=>cancelAnimationFrame(V)},[O,n]);const I=V=>lC(a.vw,a.vh,T,V,S,d.aspecto,d.cubrir,d.cubrir?.6:.55),G=I(1).h>I(0).h*1.05,A=I(G?P:0),z=I(0),W=V=>[V[0]*A.w,V[1]*A.h],ee=de.useRef(null),te=de.useRef(null),me=de.useRef(new Map),j=de.useRef(!1),ie=de.useRef(!1),oe=de.useRef(!1),re=de.useRef(null),ye=de.useRef(null),[Le,Ie]=de.useState(null);de.useEffect(()=>{ee.current?.toggleAttribute("inert",e),e&&g(null)},[e]);const Ye=de.useRef("mouse");de.useEffect(()=>{const V=N=>{(N.key==="Tab"||N.key.startsWith("Arrow"))&&(j.current=!0),Ye.current="teclado",N.key==="Escape"&&g(null)},se=N=>{j.current=!1,Ye.current=N.pointerType||"mouse",N.pointerType!=="mouse"&&!N.target?.closest?.(".caja")&&g(null)},_e=N=>{re.current=[N.clientX,N.clientY];const he=ye.current;(!he||Math.hypot(N.clientX-he[0],N.clientY-he[1])>2)&&(oe.current=!1);const K=Te.current;if(N.pointerType!=="mouse"||!K||j.current||document.elementFromPoint(N.clientX,N.clientY)?.closest?.(".caja"))return;const ce=Se.current(K);ce&&N.clientX>=ce.x&&N.clientX<=ce.x+ce.w&&N.clientY>=ce.y&&N.clientY<=ce.y+ce.h||g(De=>De===K?null:De)},ze=()=>!j.current&&Ye.current==="mouse"&&g(null);return window.addEventListener("keydown",V,!0),window.addEventListener("pointerdown",se,!0),window.addEventListener("pointermove",_e,!0),document.documentElement.addEventListener("mouseleave",ze),()=>{window.removeEventListener("keydown",V,!0),window.removeEventListener("pointerdown",se,!0),window.removeEventListener("pointermove",_e,!0),document.documentElement.removeEventListener("mouseleave",ze)}},[]),de.useEffect(()=>{e||!i||(g(null),oe.current=!0,ye.current=re.current,ie.current=!0,me.current.get(i)?.focus({preventScroll:!0}),ie.current=!1,Ie(i))},[e,i]),de.useEffect(()=>{i||te.current?.focus({preventScroll:!0})},[]);const ke=V=>{g(null),Ji.desdeEstante=!0,oh({vista:"canal",canal:t,tema:V.id})},He=pC(e),F=d.id==="horizontal"?1:2,pt=F===1?He.una:He.dos,Fe=d.encabezado,Ge=(()=>{const V=Math.max(z.left+Fe[0]*z.w,z.margen),se=Math.min((Fe[2]-Fe[0])*z.w,a.vw-z.margen-V),_e=(Fe[3]-Fe[1])*z.h;return{x:V,y:z.top+Fe[1]*z.h,w:se,h:_e,f:ng(se,_e,pt,F)}})(),Pe=(()=>{const V=I(1),se=Math.max(V.top+(d.tubo??0)*V.h+14,l+6),_e=Math.max(...f.map((ce,pe)=>R[pe].y-tn(oC(ce,1,d).frente).y)),ze=V.top+(Math.min(...R.map(ce=>ce.y))-_e)*V.h-14,N=Math.max(V.margen,V.left+d.limites[0]*V.w),he=Math.min(a.vw-V.margen,V.left+d.limites[1]*V.w),K=Math.min(he-N,a.vw*.88),J=ng(K,ze-se,pt,F);return{x:(N+he)/2-K/2,y:se,w:K,h:ze-se,f:J}})(),rt=G?A.k:0,be=(V,se)=>V+(se-V)*rt,C={left:be(Ge.x,Pe.x)-A.left,top:be(Ge.y,Pe.y)-A.top,width:be(Ge.w,Pe.w),height:be(Ge.h,Pe.h),fontSize:be(Ge.f,Pe.f)},M=d.id==="horizontal"?24:12,q=A.top+C.top+C.height,ne=w.map(({e:V})=>{const se=tn(V.frente),_e={x:A.left+se.x*A.w,y:A.top+se.y*A.h,w:se.w*A.w,h:se.h*A.h};return{r:_e,m:cC(_e,a.vw,a.vh,q,{reducido:n,margen:M,debajo:d.id==="horizontal"?0:44})}}),ae=V=>b[V]??0,Z=V=>Math.min(1,Math.max(0,...L.filter(se=>se!==V).map(ae))),Te=de.useRef(c);Te.current=c;const ve=V=>{const se=L.indexOf(V);return se<0?null:ne[se].r},Se=de.useRef(ve);Se.current=ve;const Xe=[[0,0],[1,0],...[...[0,.25,.5,.75,1]].reverse().map(se=>[se,d.foto.borde(se)])].map(se=>W(se).map(_e=>_e.toFixed(1)).join(",")).join(" "),ue=V=>V.map(se=>W(se).map(_e=>_e.toFixed(1)).join(",")).join(" "),Ee=[...w.keys()].sort((V,se)=>w[se].e.distancia-w[V].e.distancia),Ne=Math.max(1,A.w*(d.cubrir?.0035:.006)),Ue=(V,se)=>d.id==="vertical"?[V+.008,se+.006]:[V+(V-d.luz[0])*.035,se+.012];return D.jsxs("div",{ref:ee,className:`estante escena-${d.id} ${e?"estante-oculto":""} ${n?"movimiento-reducido":""}`,"aria-hidden":e||void 0,"data-encuadre":!G||P>=1?"listo":"acercando",children:[D.jsxs("header",{ref:s,className:"estante-barra",children:[D.jsxs("a",{className:"boton-volver",href:er({vista:"menu"}),children:[D.jsx("span",{"aria-hidden":"true",children:"←"})," Cambiar situación"]}),D.jsx(t_,{actual:2})]}),D.jsx("div",{className:"estante-pan",tabIndex:-1,children:D.jsxs("div",{className:"estante-vista",children:[!A.recortado&&D.jsx("div",{className:"estante-penumbra","aria-hidden":"true"}),D.jsxs("main",{className:`estante-escenario ${A.recortado?"":"con-penumbra"}`,style:{width:A.w,height:A.h,left:A.left,top:A.top,"--luz-canal":x,"--luz-x":`${d.luz[0]*100}%`,"--luz-y":`${d.luz[1]*100}%`},"data-canal":v+1,children:[D.jsx("img",{ref:U,className:"estante-fondo",src:d.fondo,alt:"",draggable:!1,onLoad:()=>Q(!0)}),d.cubrir&&D.jsx("div",{className:"estante-cielo","aria-hidden":"true"}),G&&D.jsx("div",{className:"estante-techo",style:{left:-A.left,top:-A.top,width:a.vw,height:a.vh,opacity:rt},"aria-hidden":"true"}),D.jsxs("svg",{className:"estante-sombras",width:A.w,height:A.h,"aria-hidden":"true",children:[D.jsxs("defs",{children:[D.jsx("filter",{id:"sombra-suave",x:"-20%",y:"-20%",width:"140%",height:"140%",children:D.jsx("feGaussianBlur",{stdDeviation:Ne*1.6})}),D.jsx("filter",{id:"sombra-contacto",x:"-20%",y:"-50%",width:"140%",height:"200%",children:D.jsx("feGaussianBlur",{stdDeviation:Ne*.35})}),D.jsx("clipPath",{id:"sobre-repisa",children:D.jsx("polygon",{points:Xe})})]}),h.map((V,se)=>D.jsxs("g",{children:[D.jsx("polygon",{points:ue(V.sombra),fill:"rgba(8,5,16,0.38)",filter:"url(#sombra-suave)"}),D.jsx("polygon",{points:ue(V.huella),fill:"rgba(6,3,12,0.75)",filter:"url(#sombra-contacto)"})]},`l${se}`)),w.map(({tema:V,e:se})=>D.jsxs("g",{children:[D.jsx("polygon",{points:ue(se.frente.map(([_e,ze])=>Ue(_e,ze))),fill:`rgba(10,6,18,${(.5*(1-Math.min(1,ae(V.id)))).toFixed(3)})`,filter:"url(#sombra-suave)"}),D.jsxs("g",{clipPath:"url(#sobre-repisa)",children:[D.jsx("polygon",{points:ue(se.sombra),fill:`rgba(8,5,16,${(.42*(1-.6*Math.min(1,ae(V.id)))).toFixed(3)})`,filter:"url(#sombra-suave)"}),D.jsx("polygon",{points:ue(se.huella),fill:`rgba(6,3,12,${(.8*Math.max(0,1-2.5*ae(V.id))).toFixed(3)})`,filter:"url(#sombra-contacto)"})]})]},V.id))]}),D.jsx("div",{className:"estante-lomos","aria-hidden":"true",children:h.map((V,se)=>D.jsx(gC,{e:V,px:W,portada:m[(se*7+v*3)%m.length]??null,i:se},se))}),D.jsx("h1",{ref:te,tabIndex:-1,className:"estante-encabezado",style:C,children:F===1?df:D.jsx("span",{className:"estante-encabezado-lineas",style:{width:`${(He.dos+.06).toFixed(3)}em`},children:df})}),D.jsx("ul",{className:"estante-controles","aria-label":"Temas",children:w.map(({tema:V,e:se},_e)=>{const ze=R[_e],N=tn([...se.frente,...se.ve.lomo?se.lomo:[],...se.ve.canto?se.canto:[],...se.ve.tapa?se.tapa:[],[ze.x,ze.y],[ze.x+ze.w,ze.y+ze.h]]),he=[N.x*A.w,N.y*A.h],K=xt=>xt.map(fr=>[W(fr)[0]-he[0],W(fr)[1]-he[1]]),J=K(se.frente),ce=ae(V.id),pe=Math.min(1,Math.max(0,ce)),{m:De}=ne[_e],st=tn(J),Et=Z(V.id),Qe=ne[_e].r.h,cn=`perspective(${Math.round(Math.max(900,a.vh*1.6))}px) translate(${(De.dx*ce).toFixed(2)}px, ${(De.dy*ce).toFixed(2)}px) rotateY(${(De.giroY*ce).toFixed(2)}deg) rotateX(${(De.giroX*ce).toFixed(2)}deg) scale(${(1+(De.escala-1)*ce).toFixed(4)})`,Dn=[`brightness(${(1-.4*Et+.12*pe).toFixed(3)})`,Et>.01?`blur(${(1.6*Et).toFixed(2)}px)`:"",pe>.01?`drop-shadow(0 ${(Qe*.07*pe).toFixed(1)}px ${(Qe*.09*pe).toFixed(1)}px rgba(4,2,10,${(.6*pe).toFixed(3)}))`:""].join(" ");return D.jsxs("li",{children:[D.jsx("div",{className:`caja-mano ${pe>.01?"afuera":""}`,style:{left:he[0],top:he[1],width:N.w*A.w,height:N.h*A.h,zIndex:pe>.01?c===V.id?60:50:1+Ee.indexOf(_e),filter:Dn.trim()||void 0},children:D.jsx("div",{className:"caja-mov",style:{transformOrigin:`${(st.x+st.w/2).toFixed(1)}px ${(st.y+st.h/2).toFixed(1)}px`,transform:ce===0?void 0:cn},children:D.jsxs("button",{ref:xt=>{xt?me.current.set(V.id,xt):me.current.delete(V.id)},type:"button",className:`caja ${c===V.id?"activa":""} ${Le===V.id?"de-regreso":""}`,"data-tema":V.id,"aria-label":V.titulo,style:{left:0,top:0,width:"100%",height:"100%",clipPath:`polygon(${J.map(([xt,fr])=>`${xt.toFixed(1)}px ${fr.toFixed(1)}px`).join(",")})`},onPointerEnter:xt=>xt.pointerType==="mouse"&&!oe.current&&g(V.id),onPointerMove:xt=>xt.pointerType==="mouse"&&!oe.current&&c!==V.id&&g(V.id),onFocus:()=>j.current&&!ie.current&&g(V.id),onBlur:()=>{g(xt=>xt===V.id?null:xt),Ie(xt=>xt===V.id?null:xt)},onClick:()=>{if((Ye.current==="touch"||Ye.current==="pen")&&c!==V.id){g(V.id),y(tg?null:V.id),tg=!0;return}ke(V)},children:[D.jsx(mC,{e:se,rel:K,portada:V.portada}),D.jsx("svg",{className:"caja-foco",width:"100%",height:"100%","aria-hidden":"true",children:D.jsx("polygon",{points:J.map(xt=>xt.join(",")).join(" ")})})]})})}),_===V.id&&c===V.id&&pe>.01&&D.jsx("p",{className:"caja-pista",style:{opacity:Math.min(1,Math.max(0,(ce-.35)/.5)),top:De.rect.y+De.rect.h+10-A.top,left:Math.min(Math.max(De.rect.x+De.rect.w/2,110),a.vw-110)-A.left},children:"Toca otra vez el DVD para verlo"})]},V.id)})}),D.jsx("div",{className:"estante-luz","aria-hidden":"true"}),D.jsx("div",{className:"estante-grano","aria-hidden":"true"})]})]})})]})}const df="¿Qué temas te interesa saber?",fC=["¿Qué temas te","interesa saber?"],hC=1.05;function ng(t,e,n,i){return Math.max(16,Math.min(t*.96/n,e/(i*hC+.12)))}function pC(t){const e=()=>{const r=document.createElement("canvas").getContext("2d");if(!r)return{una:10,dos:5.5};const a=getComputedStyle(document.documentElement).getPropertyValue("--tt-font-display")||"serif";r.font=`400 100px ${a}`;const o=s=>r.measureText(s).width/100;return{una:o(df)||10,dos:Math.max(...fC.map(o))||5.5}},[n,i]=de.useState(e);return de.useEffect(()=>{let r=!0;return document.fonts?.ready.then(()=>r&&i(e())),()=>{r=!1}},[t]),n}function mC({e:t,rel:e,portada:n}){const i=n;return D.jsxs(D.Fragment,{children:[t.ve.tapa&&D.jsx("div",{className:"cara cara-tapa",style:{transform:Dr(Jl,Ho,e(t.tapa))}}),t.ve.lomo&&D.jsx("div",{className:"cara cara-lomo",style:{transform:Dr(Ho,Vo,e(t.lomo))},children:D.jsx("img",{src:i,alt:"",draggable:!1})}),t.ve.canto&&D.jsx("div",{className:"cara cara-canto",style:{transform:Dr(Ho,Vo,e(t.canto))}}),D.jsxs("div",{className:"cara cara-frente",style:{transform:Dr(Jl,Vo,e(t.frente))},children:[D.jsx("div",{className:"caratula",children:D.jsx("img",{src:i,alt:"",draggable:!1})}),D.jsx("div",{className:"plastico"})]})]})}function gC({e:t,px:e,portada:n,i}){const r=t.ve.lomo?t.lomo:t.canto,a=tn([...r,...t.frente,...t.ve.tapa?t.tapa:[]]),o=[a.x,a.y].map((u,d)=>u*1),s=e(o),l=u=>u.map(d=>[e(d)[0]-s[0],e(d)[1]-s[1]]);return D.jsxs("div",{className:"lomo",style:{left:s[0],top:s[1],filter:`brightness(${.78-i%3*.06})`},children:[t.ve.tapa&&D.jsx("div",{className:"cara cara-tapa",style:{transform:Dr(Jl,Ho,l(t.tapa))}}),t.ve.frente&&D.jsx("div",{className:"cara cara-funda",style:{transform:Dr(Jl,Vo,l(t.frente))}}),D.jsx("div",{className:"cara cara-lomo de-relleno",style:{transform:Dr(Ho,Vo,l(r))},children:n&&D.jsx("img",{src:n,alt:"",draggable:!1,style:{objectPosition:`${(i*53+11)%100}% 0`}})})]})}const vC={"1.1":{},"1.2":{clasificar:{0:{}}},"1.3":{estilo:"ruleta",rellenos:[{paso:0}]},"2.1":{estilo:"cinta",previo:{5:{de:[0,1,2,3,4],rotulo:"Parada"}},rellenos:[{previo:5},{paso:5}]},"2.2":{estilo:"tragamonedas"},"2.3":{clasificar:{0:{secuencial:!0}}},"3.1":{clasificar:{0:{}},previo:{1:{de:[0],lado:0}},rellenos:[{previo:1},{paso:2}]},"3.2":{estilo:"baraja"},"3.A":{rellenos:["vacio",{paso:0}]},"3.3":{rellenos:[{paso:1}]},"4.1":{unirLados:[0,1],previo:{2:{de:[0,1]}},rellenos:[{previo:2},{paso:2}]},"4.2":{rellenos:["vacio",{paso:2}]},"4.3":{estilo:"chat"},"5.1":{ordenar:[0],clasificar:{2:{}}},"5.2":{clasificar:{0:{}}},"5.3":{}},Co=t=>{const e=t.lastIndexOf(" → ");return e<0?{texto:t,lado:null}:{texto:t.slice(0,e),lado:t.slice(e+3)}};function Ac(t){const e=[...(t.txt??"").matchAll(/«([^»]+)»/g)].map(i=>i[1]);if(e.length>=2)return e.slice(0,2);const n=[];for(const i of t.ops??[]){const r=Co(i).lado;r&&!n.includes(r)&&n.push(r)}return n}const ig=t=>/^[«"¿¡]/.test(t)?t:t.charAt(0).toLocaleLowerCase("es")+t.slice(1),_C=["Cero","Una","Dos","Tres","Cuatro","Cinco","Seis","Siete","Ocho"];function xC({e:t,reducido:e}){const n=vC[t.id]??{},i=t.juego.pasos,[r,a]=de.useState({eleccion:{},lados:{},orden:{},previa:{}}),[o,s]=de.useState({}),[l,u]=de.useState(!1),[d,f]=de.useState(null),h=`juego-${t.id.replace(".","-")}`,p=de.useMemo(()=>{if(!n.unirLados)return null;const[U,I]=n.unirLados,G=i[U].ops??[],A=i[I].ops??[],z=[],W=(i[U].txt??"").replace(/:$/,""),ee=(i[I].txt??"").replace(/:$/,"");for(let te=0;te<Math.max(G.length,A.length);te++)A[te]&&z.push({texto:A[te],lado:ee}),G[te]&&z.push({texto:G[te],lado:W});return{tarjetas:z,destinos:[W,ee]}},[n.unirLados,i]),v=U=>!!i[U].ops&&!(n.unirLados&&U===n.unirLados[1]),x=U=>n.unirLados?.[0]===U?"unir":n.clasificar?.[U]?"clasificar":n.ordenar?.includes(U)?"ordenar":"elegir",m=U=>{const I=i[U];if(!I.ops)return!0;if(n.unirLados&&U===n.unirLados[1])return m(n.unirLados[0]);const G=x(U);return G==="unir"?Object.keys(r.lados[U]??{}).length===p.tarjetas.length:G==="clasificar"?Object.keys(r.lados[U]??{}).length===I.ops.length:G==="ordenar"?(r.orden[U]??[]).length===I.ops.length:!!r.eleccion[U]&&(!n.previo?.[U]||!!r.previa[U])},c=U=>i.slice(0,U).every((I,G)=>m(G)),g=(U,I)=>a(G=>({...G,eleccion:{...G.eleccion,[U]:I}})),_=(U,I,G)=>a(A=>({...A,lados:{...A.lados,[U]:{...A.lados[U],[I]:G}}})),y=(U,I)=>a(G=>{const A=G.orden[U]??[];return{...G,orden:{...G.orden,[U]:A.includes(I)?A.filter(z=>z!==I):[...A,I]}}}),L=(U,I)=>a(G=>({...G,previa:{...G.previa,[U]:I}})),b=U=>{const I=i[U].ops??[];if(e)return g(U,I[Math.floor(Math.random()*I.length)]);let G=0;const A=10+Math.floor(Math.random()*I.length),z=()=>{f(G%I.length),G++,G<=A?setTimeout(z,60+G*9):(f(null),g(U,I[(G-1)%I.length]))};z()},w=U=>{const I=n.previo?.[U];if(!I)return[];if(n.unirLados&&p)return p.tarjetas.map(A=>A.texto);const G=[];for(const A of I.de)if(x(A)==="clasificar"){const z=Ac(i[A]),W=r.lados[A]??{},ee=Object.entries(W).filter(([,te])=>I.lado===void 0||te===z[I.lado]).map(([te])=>te);G.push(...ee.length?ee:(i[A].ops??[]).map(te=>Co(te).texto))}else r.eleccion[A]&&G.push(r.eleccion[A]);return G},R=U=>U==="vacio"?"":"paso"in U?r.eleccion[U.paso]?ig(Co(r.eleccion[U.paso]).texto):"":r.previa[U.previo]?ig(r.previa[U.previo]):"",T=i.filter((U,I)=>v(I)).length,S=n.estilo,P=(U,I,G)=>{const A=r.eleccion[U]===I;return D.jsx("button",{type:"button",className:`opcion ${d===G&&Y(U)?"opcion-ruleta":""}`,"aria-pressed":A,onClick:()=>g(U,I),children:I},G)},Y=U=>S==="ruleta"&&U===0&&d!==null,O=(U,I)=>{if(n.unirLados&&I===n.unirLados[1])return null;if(U.res!==void 0)return c(I)?D.jsx(de.Fragment,{children:Q(U.res,`${h}-res-${I}`)},I):null;const G=`${h}-p${I}`,A=x(I),z=A!=="elegir"||(U.ops?.length??0)>4||n.previo?.[I]?"ronda-ancha":"";if(A==="unir"&&p){const te=r.lados[I]??{};return D.jsxs("div",{className:"ronda ronda-ancha",role:"group","aria-labelledby":G,children:[D.jsx("p",{id:G,className:"ronda-txt",children:p.destinos.join(" / ")}),D.jsx("ul",{className:"clasificar",children:p.tarjetas.map(me=>D.jsxs("li",{className:"carta-clasificar",children:[D.jsx("span",{className:"carta-texto",children:me.texto}),D.jsx("span",{className:"carta-lados",children:p.destinos.map(j=>D.jsx("button",{type:"button",className:"lado","aria-pressed":te[me.texto]===j,onClick:()=>_(I,me.texto,j),children:j},j))}),te[me.texto]&&D.jsxs("span",{className:"carta-correcta","aria-live":"polite",children:["→ ",me.lado]})]},me.texto))})]},I)}if(A==="clasificar"){const te=Ac(U),me=r.lados[I]??{},j=n.clasificar?.[I]?.secuencial,ie=U.ops??[],oe=j?Math.min(ie.length,ie.findIndex(re=>!me[Co(re).texto])+1||ie.length):ie.length;return D.jsxs("div",{className:"ronda ronda-ancha",role:"group","aria-labelledby":G,children:[D.jsx("p",{id:G,className:"ronda-txt",children:U.txt}),D.jsx("ul",{className:"clasificar",children:ie.slice(0,oe).map(re=>{const{texto:ye,lado:Le}=Co(re);return D.jsxs("li",{className:"carta-clasificar",children:[D.jsx("span",{className:"carta-texto",children:ye}),D.jsx("span",{className:"carta-lados",children:te.map(Ie=>D.jsx("button",{type:"button",className:"lado","aria-pressed":me[ye]===Ie,onClick:()=>_(I,ye,Ie),children:Ie},Ie))}),Le&&me[ye]&&D.jsxs("span",{className:"carta-correcta","aria-live":"polite",children:["→ ",Le]})]},ye)})})]},I)}if(A==="ordenar"){const te=r.orden[I]??[];return D.jsxs("div",{className:"ronda",role:"group","aria-labelledby":G,children:[D.jsx("p",{id:G,className:"ronda-txt",children:U.txt}),(U.ops??[]).map(me=>{const j=te.indexOf(me);return D.jsxs("button",{type:"button",className:"opcion opcion-orden","aria-pressed":j>=0,onClick:()=>y(I,me),children:[D.jsx("span",{className:"orden-n","aria-hidden":"true",children:j>=0?j+1:""}),D.jsx("span",{children:me}),j>=0&&D.jsxs("span",{className:"sr-only",children:[", puesto ",j+1]})]},me)})]},I)}const W=n.previo?.[I],ee=U.ops??[];if(S==="chat"){const te=U.txt?.match(/«[^»]+»/)?.[0],me=te?U.txt.split(te):[U.txt??""];return D.jsxs("div",{className:"ronda chat",role:"group","aria-labelledby":G,children:[D.jsx("p",{id:G,className:"ronda-txt chat-quien",children:me[0]}),te&&D.jsx("p",{className:"chat-entrante",children:te}),me[1]&&D.jsx("p",{className:"ronda-txt chat-quien",children:me[1].trim()}),D.jsx("div",{className:"chat-opciones",children:ee.map((j,ie)=>P(I,j,ie))}),r.eleccion[I]&&D.jsx("p",{className:"chat-saliente",children:r.eleccion[I]})]},I)}return D.jsxs("div",{className:`ronda ${z} ${S==="tragamonedas"?"casilla":""} ${S==="baraja"?"baraja":""}`,role:"group","aria-labelledby":G,children:[S==="cinta"&&D.jsx(yC,{total:T,actual:I,hechos:i.map((te,me)=>m(me))}),D.jsx("p",{id:G,className:"ronda-txt",children:U.txt}),W&&D.jsxs("div",{className:"previas",role:"group","aria-label":W.rotulo??"Tarjeta",children:[W.lado!==void 0&&D.jsx("p",{className:"previas-rotulo",children:Ac(i[W.de[0]])[W.lado]}),D.jsx("div",{className:"previas-lista",children:w(I).map((te,me)=>D.jsx("button",{type:"button",className:"chip","aria-pressed":r.previa[I]===te,onClick:()=>L(I,te),children:te},me))})]}),S==="ruleta"&&I===0&&D.jsx("button",{type:"button",className:"girar",onClick:()=>b(I),disabled:d!==null,children:"Girar la ruleta"}),D.jsx("div",{className:"opciones",children:ee.map((te,me)=>P(I,te,me))})]},I)};function Q(U,I){const G=U.match(/^Tarjeta «([^»]+)»/),A=U.match(/«([^»]*___[^»]*)»/),z=/Botón para copiarlo\.?/.test(U);if(G){const W=i.map((ee,te)=>r.eleccion[te]).filter(Boolean);return D.jsxs("div",{className:"resultado resultado-tarjeta",role:"status",id:I,children:[D.jsx("span",{className:"resultado-etiqueta",children:"Resultado"}),D.jsx("p",{className:"tarjeta-titulo",children:G[1]}),D.jsx("ul",{children:W.map(ee=>D.jsx("li",{children:ee},ee))})]})}if(A){const W=U.slice(0,A.index).trim(),ee=U.slice(A.index+A[0].length).replace(/\s*Botón para copiarlo\.?/,"").trim(),te=A[1].split("___"),me=n.rellenos??[],j=oe=>o[oe]??R(me[oe]??"vacio"),ie=te.map((oe,re)=>oe+(re<te.length-1?j(re)||"___":"")).join("");return D.jsxs("div",{className:"resultado",role:"status",id:I,children:[D.jsx("span",{className:"resultado-etiqueta",children:"Resultado"}),D.jsxs("p",{className:"resultado-texto",children:[W&&D.jsxs(D.Fragment,{children:[W," "]}),"«",te.map((oe,re)=>D.jsxs(de.Fragment,{children:[oe,re<te.length-1&&D.jsx("input",{className:"hueco","aria-label":`Espacio ${re+1} de la frase`,value:j(re),placeholder:"___",size:Math.max(6,j(re).length+1),onChange:ye=>s(Le=>({...Le,[re]:ye.target.value})),autoComplete:"off"})]},re)),"»",ee]}),z&&D.jsx("button",{type:"button",className:"copiar",onClick:()=>{navigator.clipboard?.writeText(ie).then(()=>u(!0),()=>u(!1))},children:l?"Copiado":"Copiar"})]})}return D.jsxs("div",{className:"resultado",role:"status",id:I,children:[D.jsx("span",{className:"resultado-etiqueta",children:"Resultado"}),D.jsx("p",{className:"resultado-texto",children:U})]})}return D.jsxs("section",{className:`juego juego-${S??"tarjetas"}`,"aria-labelledby":`${h}-nombre`,children:[D.jsxs("div",{className:"juego-cabeza",children:[D.jsx("span",{className:"juego-turno",children:"Tu turno"}),D.jsx("h2",{id:`${h}-nombre`,className:"juego-nombre",children:t.juego.nombre}),D.jsxs("p",{className:"juego-nota",children:[_C[T]??T," ",T===1?"ronda":"rondas",". Nada de esto se guarda: es solo para ti."]})]}),D.jsx("div",{className:`rondas ${S==="tragamonedas"?"rondas-tres":""}`,children:i.map(O)})]})}function yC({total:t,actual:e,hechos:n}){return D.jsx("div",{className:"cinta","aria-hidden":"true",children:Array.from({length:t},(i,r)=>D.jsx("span",{className:`cinta-parada ${n[r]?"hecha":""} ${r===e?"actual":""}`},r))})}function SC({canalId:t,temaId:e,reducido:n}){const i=Vy(t,e),r=de.useRef(null),a=de.useRef(null);de.useEffect(()=>{window.scrollTo(0,0),a.current?.scrollTo(0,0),r.current?.focus({preventScroll:!0})},[e]);const o=f=>{f?.preventDefault(),Ji.desdeEstante?(Ji.desdeEstante=!1,history.back()):oh({vista:"canal",canal:t},{reemplazar:!0})},s=er({vista:"canal",canal:t});if(!i)return D.jsx("div",{className:"lectura",ref:a,children:D.jsxs("main",{className:"lectura-main",children:[D.jsx("h1",{ref:r,tabIndex:-1,className:"lectura-titulo",children:"No encontramos ese episodio"}),D.jsx("a",{className:"boton-pildora",href:s,onClick:o,children:"← Volver al estante"})]})});const l=i.siguiente?x0(i.siguiente):null,u=Wy(i.recuerda);let d=0;return D.jsxs("div",{className:"lectura",ref:a,children:[D.jsxs("header",{className:"lectura-barra",children:[D.jsx("a",{className:"boton-pildora",href:s,onClick:o,children:"← Volver al estante"}),D.jsxs("div",{className:"lectura-canal",children:[D.jsxs("span",{className:"canal-n",children:["Canal ",i.canal.numero]}),D.jsx("span",{children:i.canal.nombre})]})]}),D.jsxs("main",{className:"lectura-main","aria-labelledby":`ep-${i.id}-titulo`,children:[D.jsxs("section",{className:"apertura",children:[D.jsxs("div",{className:"marco-tele",children:[D.jsx("img",{src:Hy(i),alt:Gy[i.id]??"",width:1264,height:848,onError:f=>f.currentTarget.parentElement?.classList.add("sin-foto")}),D.jsx("span",{className:"foto-en-camino",children:"Foto en camino"})]}),D.jsxs("div",{className:"apertura-texto",children:[D.jsx("h1",{id:`ep-${i.id}-titulo`,ref:r,tabIndex:-1,className:"lectura-titulo",children:i.titulo}),D.jsx("p",{className:"lectura-bajada",children:i.bajada}),D.jsx("div",{className:"etiquetas",children:qy(i).map(f=>D.jsx("span",{children:f},f))})]})]}),D.jsx("article",{className:"tarjeta-lectura",children:Xy(i.bloques).map((f,h)=>D.jsx("div",{className:"tramo",children:f.map((p,v)=>{const x=p.tipo==="pregunta"?rg[d++%rg.length]:0;return D.jsx(MC,{b:p,giro:x},v)})},h))}),D.jsx(xC,{e:i,reducido:n}),D.jsxs("div",{className:"cierre",children:[D.jsxs("section",{className:"recuerda","aria-label":"Recuerda",children:[D.jsx("span",{className:"recuerda-etiqueta",children:"Recuerda"}),D.jsx("p",{className:"recuerda-principal",children:u.principal}),u.resto&&D.jsx("p",{className:"recuerda-resto",children:u.resto})]}),D.jsxs("nav",{className:"que-sigue","aria-label":"Qué sigue",children:[l&&D.jsxs("a",{className:"siguiente",href:er({vista:"canal",canal:l.canal.slug,tema:l.slug}),onClick:()=>Ji.desdeEstante=!1,children:[D.jsxs("span",{className:"siguiente-texto",children:[D.jsx("span",{className:"siguiente-etiqueta",children:"Siguiente episodio"}),D.jsx("span",{className:"siguiente-titulo",children:l.titulo})]}),D.jsx("span",{"aria-hidden":"true",className:"siguiente-flecha",children:"→"})]}),D.jsxs("div",{className:"que-sigue-botones",children:[D.jsx("a",{className:"boton-pildora",href:s,onClick:o,children:"← Volver al estante"}),D.jsx("a",{className:"boton-pildora",href:er({vista:"menu"}),children:"Cambiar situación"})]})]})]})]})]})}const rg=[-1.5,1,-1,1.5];function MC({b:t,giro:e}){switch(t.tipo){case"texto":return D.jsx("p",{className:"t texto",children:D.jsx(EC,{texto:t.texto,enlaces:t.enlaces})});case"pregunta":return D.jsx("h2",{className:"t pregunta",style:{transform:`rotate(${e}deg)`},children:t.texto});case"globo-te":case"globo-tu":case"globo-piensas":return D.jsxs("div",{className:`b globo ${t.tipo}`,children:[D.jsx("span",{className:"globo-etiqueta",children:t.etiqueta}),D.jsx("span",{className:"globo-texto",children:t.texto})]})}}function EC({texto:t,enlaces:e}){if(!e?.length)return D.jsx(D.Fragment,{children:t});const n=[];let i=t,r=0;for(;i;){let a=null;for(const s of e){const l=i.indexOf(s.texto);l>=0&&(!a||l<a.i)&&(a={i:l,en:s})}if(!a){n.push(D.jsx(de.Fragment,{children:i},r++));break}const o=x0(a.en.episodio);n.push(D.jsx(de.Fragment,{children:i.slice(0,a.i)},r++)),n.push(o?D.jsx("a",{href:er({vista:"canal",canal:o.canal.slug,tema:o.slug}),onClick:()=>Ji.desdeEstante=!1,children:a.en.texto},r++):D.jsx(de.Fragment,{children:a.en.texto},r++)),i=i.slice(a.i+a.en.texto.length)}return D.jsx(D.Fragment,{children:n})}function TC(){const t=Ky(),e=Qy(),n=de.useRef(t),[i,r]=de.useState(null);if(de.useEffect(()=>{const o=n.current;o.vista==="canal"&&o.tema&&t.vista==="canal"&&!t.tema&&o.canal===t.canal?r(o.tema):(t.vista!=="canal"||t.tema)&&r(null),n.current=t},[t]),de.useEffect(()=>{const o="Tinta TV";t.vista==="menu"?document.title=`Elige tu situación · ${o}`:t.vista==="canal"&&!t.tema?document.title=`¿Qué temas te interesa saber? · ${o}`:t.vista==="canal"&&t.tema?document.title=`${$y(t.tema)??"Lectura"} · ${o}`:document.title=o},[t]),t.vista==="inicio")return D.jsx(D.Fragment,{children:D.jsx(OA,{reducido:e,alTerminar:()=>oh({vista:"menu"},{reemplazar:!0})})});if(t.vista==="menu")return D.jsx(D.Fragment,{children:D.jsx(kA,{})});const a=y0(t.canal);return a?D.jsxs(D.Fragment,{children:[D.jsx(dC,{canalId:a.id,oculto:!!t.tema,reducido:e,regresoDe:i},a.id),t.tema&&D.jsx(SC,{canalId:a.id,temaId:t.tema,reducido:e},t.tema)]}):D.jsxs("main",{className:"no-encontrado",children:[D.jsx("p",{children:"Ese canal no existe."}),D.jsx("a",{href:"#/menu",children:"Volver al menú"})]})}IA();v0(document.getElementById("root")).render(D.jsx(TC,{}));
