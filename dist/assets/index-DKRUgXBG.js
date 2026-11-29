(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const u of a.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();var nd={exports:{}},Ta={},id={exports:{}},mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pv;function hE(){if(Pv)return mt;Pv=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),g=Symbol.iterator;function v(F){return F===null||typeof F!="object"?null:(F=g&&F[g]||F["@@iterator"],typeof F=="function"?F:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function S(F,ee,Re){this.props=F,this.context=ee,this.refs=E,this.updater=Re||x}S.prototype.isReactComponent={},S.prototype.setState=function(F,ee){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,ee,"setState")},S.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function y(){}y.prototype=S.prototype;function b(F,ee,Re){this.props=F,this.context=ee,this.refs=E,this.updater=Re||x}var P=b.prototype=new y;P.constructor=b,M(P,S.prototype),P.isPureReactComponent=!0;var A=Array.isArray,k=Object.prototype.hasOwnProperty,O={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function V(F,ee,Re){var J,de={},Te=null,ye=null;if(ee!=null)for(J in ee.ref!==void 0&&(ye=ee.ref),ee.key!==void 0&&(Te=""+ee.key),ee)k.call(ee,J)&&!U.hasOwnProperty(J)&&(de[J]=ee[J]);var we=arguments.length-2;if(we===1)de.children=Re;else if(1<we){for(var Qe=Array(we),je=0;je<we;je++)Qe[je]=arguments[je+2];de.children=Qe}if(F&&F.defaultProps)for(J in we=F.defaultProps,we)de[J]===void 0&&(de[J]=we[J]);return{$$typeof:n,type:F,key:Te,ref:ye,props:de,_owner:O.current}}function D(F,ee){return{$$typeof:n,type:F.type,key:ee,ref:F.ref,props:F.props,_owner:F._owner}}function C(F){return typeof F=="object"&&F!==null&&F.$$typeof===n}function B(F){var ee={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Re){return ee[Re]})}var oe=/\/+/g;function K(F,ee){return typeof F=="object"&&F!==null&&F.key!=null?B(""+F.key):ee.toString(36)}function le(F,ee,Re,J,de){var Te=typeof F;(Te==="undefined"||Te==="boolean")&&(F=null);var ye=!1;if(F===null)ye=!0;else switch(Te){case"string":case"number":ye=!0;break;case"object":switch(F.$$typeof){case n:case e:ye=!0}}if(ye)return ye=F,de=de(ye),F=J===""?"."+K(ye,0):J,A(de)?(Re="",F!=null&&(Re=F.replace(oe,"$&/")+"/"),le(de,ee,Re,"",function(je){return je})):de!=null&&(C(de)&&(de=D(de,Re+(!de.key||ye&&ye.key===de.key?"":(""+de.key).replace(oe,"$&/")+"/")+F)),ee.push(de)),1;if(ye=0,J=J===""?".":J+":",A(F))for(var we=0;we<F.length;we++){Te=F[we];var Qe=J+K(Te,we);ye+=le(Te,ee,Re,Qe,de)}else if(Qe=v(F),typeof Qe=="function")for(F=Qe.call(F),we=0;!(Te=F.next()).done;)Te=Te.value,Qe=J+K(Te,we++),ye+=le(Te,ee,Re,Qe,de);else if(Te==="object")throw ee=String(F),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.");return ye}function ce(F,ee,Re){if(F==null)return F;var J=[],de=0;return le(F,J,"","",function(Te){return ee.call(Re,Te,de++)}),J}function ae(F){if(F._status===-1){var ee=F._result;ee=ee(),ee.then(function(Re){(F._status===0||F._status===-1)&&(F._status=1,F._result=Re)},function(Re){(F._status===0||F._status===-1)&&(F._status=2,F._result=Re)}),F._status===-1&&(F._status=0,F._result=ee)}if(F._status===1)return F._result.default;throw F._result}var Q={current:null},N={transition:null},re={ReactCurrentDispatcher:Q,ReactCurrentBatchConfig:N,ReactCurrentOwner:O};function te(){throw Error("act(...) is not supported in production builds of React.")}return mt.Children={map:ce,forEach:function(F,ee,Re){ce(F,function(){ee.apply(this,arguments)},Re)},count:function(F){var ee=0;return ce(F,function(){ee++}),ee},toArray:function(F){return ce(F,function(ee){return ee})||[]},only:function(F){if(!C(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},mt.Component=S,mt.Fragment=t,mt.Profiler=o,mt.PureComponent=b,mt.StrictMode=r,mt.Suspense=d,mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=re,mt.act=te,mt.cloneElement=function(F,ee,Re){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var J=M({},F.props),de=F.key,Te=F.ref,ye=F._owner;if(ee!=null){if(ee.ref!==void 0&&(Te=ee.ref,ye=O.current),ee.key!==void 0&&(de=""+ee.key),F.type&&F.type.defaultProps)var we=F.type.defaultProps;for(Qe in ee)k.call(ee,Qe)&&!U.hasOwnProperty(Qe)&&(J[Qe]=ee[Qe]===void 0&&we!==void 0?we[Qe]:ee[Qe])}var Qe=arguments.length-2;if(Qe===1)J.children=Re;else if(1<Qe){we=Array(Qe);for(var je=0;je<Qe;je++)we[je]=arguments[je+2];J.children=we}return{$$typeof:n,type:F.type,key:de,ref:Te,props:J,_owner:ye}},mt.createContext=function(F){return F={$$typeof:u,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:a,_context:F},F.Consumer=F},mt.createElement=V,mt.createFactory=function(F){var ee=V.bind(null,F);return ee.type=F,ee},mt.createRef=function(){return{current:null}},mt.forwardRef=function(F){return{$$typeof:c,render:F}},mt.isValidElement=C,mt.lazy=function(F){return{$$typeof:p,_payload:{_status:-1,_result:F},_init:ae}},mt.memo=function(F,ee){return{$$typeof:h,type:F,compare:ee===void 0?null:ee}},mt.startTransition=function(F){var ee=N.transition;N.transition={};try{F()}finally{N.transition=ee}},mt.unstable_act=te,mt.useCallback=function(F,ee){return Q.current.useCallback(F,ee)},mt.useContext=function(F){return Q.current.useContext(F)},mt.useDebugValue=function(){},mt.useDeferredValue=function(F){return Q.current.useDeferredValue(F)},mt.useEffect=function(F,ee){return Q.current.useEffect(F,ee)},mt.useId=function(){return Q.current.useId()},mt.useImperativeHandle=function(F,ee,Re){return Q.current.useImperativeHandle(F,ee,Re)},mt.useInsertionEffect=function(F,ee){return Q.current.useInsertionEffect(F,ee)},mt.useLayoutEffect=function(F,ee){return Q.current.useLayoutEffect(F,ee)},mt.useMemo=function(F,ee){return Q.current.useMemo(F,ee)},mt.useReducer=function(F,ee,Re){return Q.current.useReducer(F,ee,Re)},mt.useRef=function(F){return Q.current.useRef(F)},mt.useState=function(F){return Q.current.useState(F)},mt.useSyncExternalStore=function(F,ee,Re){return Q.current.useSyncExternalStore(F,ee,Re)},mt.useTransition=function(){return Q.current.useTransition()},mt.version="18.3.1",mt}var bv;function hp(){return bv||(bv=1,id.exports=hE()),id.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dv;function pE(){if(Dv)return Ta;Dv=1;var n=hp(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function u(c,d,h){var p,g={},v=null,x=null;h!==void 0&&(v=""+h),d.key!==void 0&&(v=""+d.key),d.ref!==void 0&&(x=d.ref);for(p in d)r.call(d,p)&&!a.hasOwnProperty(p)&&(g[p]=d[p]);if(c&&c.defaultProps)for(p in d=c.defaultProps,d)g[p]===void 0&&(g[p]=d[p]);return{$$typeof:e,type:c,key:v,ref:x,props:g,_owner:o.current}}return Ta.Fragment=t,Ta.jsx=u,Ta.jsxs=u,Ta}var Lv;function mE(){return Lv||(Lv=1,nd.exports=pE()),nd.exports}var Fe=mE(),Ve=hp(),fu={},rd={exports:{}},Gn={},sd={exports:{}},od={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function gE(){return Iv||(Iv=1,(function(n){function e(N,re){var te=N.length;N.push(re);e:for(;0<te;){var F=te-1>>>1,ee=N[F];if(0<o(ee,re))N[F]=re,N[te]=ee,te=F;else break e}}function t(N){return N.length===0?null:N[0]}function r(N){if(N.length===0)return null;var re=N[0],te=N.pop();if(te!==re){N[0]=te;e:for(var F=0,ee=N.length,Re=ee>>>1;F<Re;){var J=2*(F+1)-1,de=N[J],Te=J+1,ye=N[Te];if(0>o(de,te))Te<ee&&0>o(ye,de)?(N[F]=ye,N[Te]=te,F=Te):(N[F]=de,N[J]=te,F=J);else if(Te<ee&&0>o(ye,te))N[F]=ye,N[Te]=te,F=Te;else break e}}return re}function o(N,re){var te=N.sortIndex-re.sortIndex;return te!==0?te:N.id-re.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;n.unstable_now=function(){return a.now()}}else{var u=Date,c=u.now();n.unstable_now=function(){return u.now()-c}}var d=[],h=[],p=1,g=null,v=3,x=!1,M=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(N){for(var re=t(h);re!==null;){if(re.callback===null)r(h);else if(re.startTime<=N)r(h),re.sortIndex=re.expirationTime,e(d,re);else break;re=t(h)}}function A(N){if(E=!1,P(N),!M)if(t(d)!==null)M=!0,ae(k);else{var re=t(h);re!==null&&Q(A,re.startTime-N)}}function k(N,re){M=!1,E&&(E=!1,y(V),V=-1),x=!0;var te=v;try{for(P(re),g=t(d);g!==null&&(!(g.expirationTime>re)||N&&!B());){var F=g.callback;if(typeof F=="function"){g.callback=null,v=g.priorityLevel;var ee=F(g.expirationTime<=re);re=n.unstable_now(),typeof ee=="function"?g.callback=ee:g===t(d)&&r(d),P(re)}else r(d);g=t(d)}if(g!==null)var Re=!0;else{var J=t(h);J!==null&&Q(A,J.startTime-re),Re=!1}return Re}finally{g=null,v=te,x=!1}}var O=!1,U=null,V=-1,D=5,C=-1;function B(){return!(n.unstable_now()-C<D)}function oe(){if(U!==null){var N=n.unstable_now();C=N;var re=!0;try{re=U(!0,N)}finally{re?K():(O=!1,U=null)}}else O=!1}var K;if(typeof b=="function")K=function(){b(oe)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,ce=le.port2;le.port1.onmessage=oe,K=function(){ce.postMessage(null)}}else K=function(){S(oe,0)};function ae(N){U=N,O||(O=!0,K())}function Q(N,re){V=S(function(){N(n.unstable_now())},re)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(N){N.callback=null},n.unstable_continueExecution=function(){M||x||(M=!0,ae(k))},n.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<N?Math.floor(1e3/N):5},n.unstable_getCurrentPriorityLevel=function(){return v},n.unstable_getFirstCallbackNode=function(){return t(d)},n.unstable_next=function(N){switch(v){case 1:case 2:case 3:var re=3;break;default:re=v}var te=v;v=re;try{return N()}finally{v=te}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(N,re){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var te=v;v=N;try{return re()}finally{v=te}},n.unstable_scheduleCallback=function(N,re,te){var F=n.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?F+te:F):te=F,N){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=te+ee,N={id:p++,callback:re,priorityLevel:N,startTime:te,expirationTime:ee,sortIndex:-1},te>F?(N.sortIndex=te,e(h,N),t(d)===null&&N===t(h)&&(E?(y(V),V=-1):E=!0,Q(A,te-F))):(N.sortIndex=ee,e(d,N),M||x||(M=!0,ae(k))),N},n.unstable_shouldYield=B,n.unstable_wrapCallback=function(N){var re=v;return function(){var te=v;v=re;try{return N.apply(this,arguments)}finally{v=te}}}})(od)),od}var Uv;function vE(){return Uv||(Uv=1,sd.exports=gE()),sd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nv;function _E(){if(Nv)return Gn;Nv=1;var n=hp(),e=vE();function t(i){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+i,l=1;l<arguments.length;l++)s+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function a(i,s){u(i,s),u(i+"Capture",s)}function u(i,s){for(o[i]=s,i=0;i<s.length;i++)r.add(s[i])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},g={};function v(i){return d.call(g,i)?!0:d.call(p,i)?!1:h.test(i)?g[i]=!0:(p[i]=!0,!1)}function x(i,s,l,f){if(l!==null&&l.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:l!==null?!l.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function M(i,s,l,f){if(s===null||typeof s>"u"||x(i,s,l,f))return!0;if(f)return!1;if(l!==null)switch(l.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function E(i,s,l,f,m,_,T){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=m,this.mustUseProperty=l,this.propertyName=i,this.type=s,this.sanitizeURL=_,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){S[i]=new E(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var s=i[0];S[s]=new E(s,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){S[i]=new E(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){S[i]=new E(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){S[i]=new E(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){S[i]=new E(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){S[i]=new E(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){S[i]=new E(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){S[i]=new E(i,5,!1,i.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function b(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var s=i.replace(y,b);S[s]=new E(s,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var s=i.replace(y,b);S[s]=new E(s,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var s=i.replace(y,b);S[s]=new E(s,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){S[i]=new E(i,1,!1,i.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){S[i]=new E(i,1,!1,i.toLowerCase(),null,!0,!0)});function P(i,s,l,f){var m=S.hasOwnProperty(s)?S[s]:null;(m!==null?m.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(M(s,l,m,f)&&(l=null),f||m===null?v(s)&&(l===null?i.removeAttribute(s):i.setAttribute(s,""+l)):m.mustUseProperty?i[m.propertyName]=l===null?m.type===3?!1:"":l:(s=m.attributeName,f=m.attributeNamespace,l===null?i.removeAttribute(s):(m=m.type,l=m===3||m===4&&l===!0?"":""+l,f?i.setAttributeNS(f,s,l):i.setAttribute(s,l))))}var A=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,k=Symbol.for("react.element"),O=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),D=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),B=Symbol.for("react.context"),oe=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),Q=Symbol.for("react.offscreen"),N=Symbol.iterator;function re(i){return i===null||typeof i!="object"?null:(i=N&&i[N]||i["@@iterator"],typeof i=="function"?i:null)}var te=Object.assign,F;function ee(i){if(F===void 0)try{throw Error()}catch(l){var s=l.stack.trim().match(/\n( *(at )?)/);F=s&&s[1]||""}return`
`+F+i}var Re=!1;function J(i,s){if(!i||Re)return"";Re=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(ne){var f=ne}Reflect.construct(i,[],s)}else{try{s.call()}catch(ne){f=ne}i.call(s.prototype)}else{try{throw Error()}catch(ne){f=ne}i()}}catch(ne){if(ne&&f&&typeof ne.stack=="string"){for(var m=ne.stack.split(`
`),_=f.stack.split(`
`),T=m.length-1,I=_.length-1;1<=T&&0<=I&&m[T]!==_[I];)I--;for(;1<=T&&0<=I;T--,I--)if(m[T]!==_[I]){if(T!==1||I!==1)do if(T--,I--,0>I||m[T]!==_[I]){var H=`
`+m[T].replace(" at new "," at ");return i.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",i.displayName)),H}while(1<=T&&0<=I);break}}}finally{Re=!1,Error.prepareStackTrace=l}return(i=i?i.displayName||i.name:"")?ee(i):""}function de(i){switch(i.tag){case 5:return ee(i.type);case 16:return ee("Lazy");case 13:return ee("Suspense");case 19:return ee("SuspenseList");case 0:case 2:case 15:return i=J(i.type,!1),i;case 11:return i=J(i.type.render,!1),i;case 1:return i=J(i.type,!0),i;default:return""}}function Te(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case U:return"Fragment";case O:return"Portal";case D:return"Profiler";case V:return"StrictMode";case K:return"Suspense";case le:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case B:return(i.displayName||"Context")+".Consumer";case C:return(i._context.displayName||"Context")+".Provider";case oe:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case ce:return s=i.displayName||null,s!==null?s:Te(i.type)||"Memo";case ae:s=i._payload,i=i._init;try{return Te(i(s))}catch{}}return null}function ye(i){var s=i.type;switch(i.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=s.render,i=i.displayName||i.name||"",s.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Te(s);case 8:return s===V?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function we(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Qe(i){var s=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function je(i){var s=Qe(i)?"checked":"value",l=Object.getOwnPropertyDescriptor(i.constructor.prototype,s),f=""+i[s];if(!i.hasOwnProperty(s)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,_=l.set;return Object.defineProperty(i,s,{configurable:!0,get:function(){return m.call(this)},set:function(T){f=""+T,_.call(this,T)}}),Object.defineProperty(i,s,{enumerable:l.enumerable}),{getValue:function(){return f},setValue:function(T){f=""+T},stopTracking:function(){i._valueTracker=null,delete i[s]}}}}function bt(i){i._valueTracker||(i._valueTracker=je(i))}function Ot(i){if(!i)return!1;var s=i._valueTracker;if(!s)return!0;var l=s.getValue(),f="";return i&&(f=Qe(i)?i.checked?"true":"false":i.value),i=f,i!==l?(s.setValue(i),!0):!1}function gt(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function z(i,s){var l=s.checked;return te({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??i._wrapperState.initialChecked})}function an(i,s){var l=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;l=we(s.value!=null?s.value:l),i._wrapperState={initialChecked:f,initialValue:l,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function xt(i,s){s=s.checked,s!=null&&P(i,"checked",s,!1)}function Rt(i,s){xt(i,s);var l=we(s.value),f=s.type;if(l!=null)f==="number"?(l===0&&i.value===""||i.value!=l)&&(i.value=""+l):i.value!==""+l&&(i.value=""+l);else if(f==="submit"||f==="reset"){i.removeAttribute("value");return}s.hasOwnProperty("value")?vt(i,s.type,l):s.hasOwnProperty("defaultValue")&&vt(i,s.type,we(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(i.defaultChecked=!!s.defaultChecked)}function Ye(i,s,l){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+i._wrapperState.initialValue,l||s===i.value||(i.value=s),i.defaultValue=s}l=i.name,l!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,l!==""&&(i.name=l)}function vt(i,s,l){(s!=="number"||gt(i.ownerDocument)!==i)&&(l==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+l&&(i.defaultValue=""+l))}var Ze=Array.isArray;function at(i,s,l,f){if(i=i.options,s){s={};for(var m=0;m<l.length;m++)s["$"+l[m]]=!0;for(l=0;l<i.length;l++)m=s.hasOwnProperty("$"+i[l].value),i[l].selected!==m&&(i[l].selected=m),m&&f&&(i[l].defaultSelected=!0)}else{for(l=""+we(l),s=null,m=0;m<i.length;m++){if(i[m].value===l){i[m].selected=!0,f&&(i[m].defaultSelected=!0);return}s!==null||i[m].disabled||(s=i[m])}s!==null&&(s.selected=!0)}}function Wt(i,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return te({},s,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function L(i,s){var l=s.value;if(l==null){if(l=s.children,s=s.defaultValue,l!=null){if(s!=null)throw Error(t(92));if(Ze(l)){if(1<l.length)throw Error(t(93));l=l[0]}s=l}s==null&&(s=""),l=s}i._wrapperState={initialValue:we(l)}}function w(i,s){var l=we(s.value),f=we(s.defaultValue);l!=null&&(l=""+l,l!==i.value&&(i.value=l),s.defaultValue==null&&i.defaultValue!==l&&(i.defaultValue=l)),f!=null&&(i.defaultValue=""+f)}function Z(i){var s=i.textContent;s===i._wrapperState.initialValue&&s!==""&&s!==null&&(i.value=s)}function fe(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function pe(i,s){return i==null||i==="http://www.w3.org/1999/xhtml"?fe(s):i==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var ue,$e=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,l,f,m){MSApp.execUnsafeLocalFunction(function(){return i(s,l,f,m)})}:i})(function(i,s){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=s;else{for(ue=ue||document.createElement("div"),ue.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=ue.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;s.firstChild;)i.appendChild(s.firstChild)}});function Ae(i,s){if(s){var l=i.firstChild;if(l&&l===i.lastChild&&l.nodeType===3){l.nodeValue=s;return}}i.textContent=s}var Be={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ke=["Webkit","ms","Moz","O"];Object.keys(Be).forEach(function(i){Ke.forEach(function(s){s=s+i.charAt(0).toUpperCase()+i.substring(1),Be[s]=Be[i]})});function ve(i,s,l){return s==null||typeof s=="boolean"||s===""?"":l||typeof s!="number"||s===0||Be.hasOwnProperty(i)&&Be[i]?(""+s).trim():s+"px"}function Ue(i,s){i=i.style;for(var l in s)if(s.hasOwnProperty(l)){var f=l.indexOf("--")===0,m=ve(l,s[l],f);l==="float"&&(l="cssFloat"),f?i.setProperty(l,m):i[l]=m}}var it=te({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function et(i,s){if(s){if(it[i]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function Ce(i,s){if(i.indexOf("-")===-1)return typeof s.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ot=null;function G(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var Pe=null,ge=null,Le=null;function Se(i){if(i=ua(i)){if(typeof Pe!="function")throw Error(t(280));var s=i.stateNode;s&&(s=Al(s),Pe(i.stateNode,i.type,s))}}function he(i){ge?Le?Le.push(i):Le=[i]:ge=i}function ze(){if(ge){var i=ge,s=Le;if(Le=ge=null,Se(i),s)for(i=0;i<s.length;i++)Se(s[i])}}function ut(i,s){return i(s)}function Dt(){}var Mt=!1;function On(i,s,l){if(Mt)return i(s,l);Mt=!0;try{return ut(i,s,l)}finally{Mt=!1,(ge!==null||Le!==null)&&(Dt(),ze())}}function Pn(i,s){var l=i.stateNode;if(l===null)return null;var f=Al(l);if(f===null)return null;l=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(i=i.type,f=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!f;break e;default:i=!1}if(i)return null;if(l&&typeof l!="function")throw Error(t(231,s,typeof l));return l}var Ns=!1;if(c)try{var gr={};Object.defineProperty(gr,"passive",{get:function(){Ns=!0}}),window.addEventListener("test",gr,gr),window.removeEventListener("test",gr,gr)}catch{Ns=!1}function Yi(i,s,l,f,m,_,T,I,H){var ne=Array.prototype.slice.call(arguments,3);try{s.apply(l,ne)}catch(_e){this.onError(_e)}}var qi=!1,Jr=null,es=!1,vr=null,rl={onError:function(i){qi=!0,Jr=i}};function Fs(i,s,l,f,m,_,T,I,H){qi=!1,Jr=null,Yi.apply(rl,arguments)}function sl(i,s,l,f,m,_,T,I,H){if(Fs.apply(this,arguments),qi){if(qi){var ne=Jr;qi=!1,Jr=null}else throw Error(t(198));es||(es=!0,vr=ne)}}function Di(i){var s=i,l=i;if(i.alternate)for(;s.return;)s=s.return;else{i=s;do s=i,(s.flags&4098)!==0&&(l=s.return),i=s.return;while(i)}return s.tag===3?l:null}function ol(i){if(i.tag===13){var s=i.memoizedState;if(s===null&&(i=i.alternate,i!==null&&(s=i.memoizedState)),s!==null)return s.dehydrated}return null}function al(i){if(Di(i)!==i)throw Error(t(188))}function Tc(i){var s=i.alternate;if(!s){if(s=Di(i),s===null)throw Error(t(188));return s!==i?null:i}for(var l=i,f=s;;){var m=l.return;if(m===null)break;var _=m.alternate;if(_===null){if(f=m.return,f!==null){l=f;continue}break}if(m.child===_.child){for(_=m.child;_;){if(_===l)return al(m),i;if(_===f)return al(m),s;_=_.sibling}throw Error(t(188))}if(l.return!==f.return)l=m,f=_;else{for(var T=!1,I=m.child;I;){if(I===l){T=!0,l=m,f=_;break}if(I===f){T=!0,f=m,l=_;break}I=I.sibling}if(!T){for(I=_.child;I;){if(I===l){T=!0,l=_,f=m;break}if(I===f){T=!0,f=_,l=m;break}I=I.sibling}if(!T)throw Error(t(189))}}if(l.alternate!==f)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?i:s}function ll(i){return i=Tc(i),i!==null?ul(i):null}function ul(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var s=ul(i);if(s!==null)return s;i=i.sibling}return null}var cl=e.unstable_scheduleCallback,R=e.unstable_cancelCallback,X=e.unstable_shouldYield,ie=e.unstable_requestPaint,q=e.unstable_now,j=e.unstable_getCurrentPriorityLevel,Me=e.unstable_ImmediatePriority,be=e.unstable_UserBlockingPriority,Oe=e.unstable_NormalPriority,Ne=e.unstable_LowPriority,st=e.unstable_IdlePriority,rt=null,He=null;function ht(i){if(He&&typeof He.onCommitFiberRoot=="function")try{He.onCommitFiberRoot(rt,i,void 0,(i.current.flags&128)===128)}catch{}}var ft=Math.clz32?Math.clz32:Pt,zt=Math.log,Ut=Math.LN2;function Pt(i){return i>>>=0,i===0?32:31-(zt(i)/Ut|0)|0}var Je=64,Lt=4194304;function pt(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function ln(i,s){var l=i.pendingLanes;if(l===0)return 0;var f=0,m=i.suspendedLanes,_=i.pingedLanes,T=l&268435455;if(T!==0){var I=T&~m;I!==0?f=pt(I):(_&=T,_!==0&&(f=pt(_)))}else T=l&~m,T!==0?f=pt(T):_!==0&&(f=pt(_));if(f===0)return 0;if(s!==0&&s!==f&&(s&m)===0&&(m=f&-f,_=s&-s,m>=_||m===16&&(_&4194240)!==0))return s;if((f&4)!==0&&(f|=l&16),s=i.entangledLanes,s!==0)for(i=i.entanglements,s&=f;0<s;)l=31-ft(s),m=1<<l,f|=i[l],s&=~m;return f}function _r(i,s){switch(i){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bn(i,s){for(var l=i.suspendedLanes,f=i.pingedLanes,m=i.expirationTimes,_=i.pendingLanes;0<_;){var T=31-ft(_),I=1<<T,H=m[T];H===-1?((I&l)===0||(I&f)!==0)&&(m[T]=_r(I,s)):H<=s&&(i.expiredLanes|=I),_&=~I}}function $i(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function Nt(){var i=Je;return Je<<=1,(Je&4194240)===0&&(Je=64),i}function Mn(i){for(var s=[],l=0;31>l;l++)s.push(i);return s}function un(i,s,l){i.pendingLanes|=s,s!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,s=31-ft(s),i[s]=l}function vn(i,s){var l=i.pendingLanes&~s;i.pendingLanes=s,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=s,i.mutableReadLanes&=s,i.entangledLanes&=s,s=i.entanglements;var f=i.eventTimes;for(i=i.expirationTimes;0<l;){var m=31-ft(l),_=1<<m;s[m]=0,f[m]=-1,i[m]=-1,l&=~_}}function cn(i,s){var l=i.entangledLanes|=s;for(i=i.entanglements;l;){var f=31-ft(l),m=1<<f;m&s|i[f]&s&&(i[f]|=s),l&=~m}}var Et=0;function Li(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var lm,wc,um,cm,fm,Ac=!1,fl=[],yr=null,xr=null,Sr=null,Yo=new Map,qo=new Map,Mr=[],NS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function dm(i,s){switch(i){case"focusin":case"focusout":yr=null;break;case"dragenter":case"dragleave":xr=null;break;case"mouseover":case"mouseout":Sr=null;break;case"pointerover":case"pointerout":Yo.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":qo.delete(s.pointerId)}}function $o(i,s,l,f,m,_){return i===null||i.nativeEvent!==_?(i={blockedOn:s,domEventName:l,eventSystemFlags:f,nativeEvent:_,targetContainers:[m]},s!==null&&(s=ua(s),s!==null&&wc(s)),i):(i.eventSystemFlags|=f,s=i.targetContainers,m!==null&&s.indexOf(m)===-1&&s.push(m),i)}function FS(i,s,l,f,m){switch(s){case"focusin":return yr=$o(yr,i,s,l,f,m),!0;case"dragenter":return xr=$o(xr,i,s,l,f,m),!0;case"mouseover":return Sr=$o(Sr,i,s,l,f,m),!0;case"pointerover":var _=m.pointerId;return Yo.set(_,$o(Yo.get(_)||null,i,s,l,f,m)),!0;case"gotpointercapture":return _=m.pointerId,qo.set(_,$o(qo.get(_)||null,i,s,l,f,m)),!0}return!1}function hm(i){var s=ts(i.target);if(s!==null){var l=Di(s);if(l!==null){if(s=l.tag,s===13){if(s=ol(l),s!==null){i.blockedOn=s,fm(i.priority,function(){um(l)});return}}else if(s===3&&l.stateNode.current.memoizedState.isDehydrated){i.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}i.blockedOn=null}function dl(i){if(i.blockedOn!==null)return!1;for(var s=i.targetContainers;0<s.length;){var l=Rc(i.domEventName,i.eventSystemFlags,s[0],i.nativeEvent);if(l===null){l=i.nativeEvent;var f=new l.constructor(l.type,l);ot=f,l.target.dispatchEvent(f),ot=null}else return s=ua(l),s!==null&&wc(s),i.blockedOn=l,!1;s.shift()}return!0}function pm(i,s,l){dl(i)&&l.delete(s)}function OS(){Ac=!1,yr!==null&&dl(yr)&&(yr=null),xr!==null&&dl(xr)&&(xr=null),Sr!==null&&dl(Sr)&&(Sr=null),Yo.forEach(pm),qo.forEach(pm)}function Ko(i,s){i.blockedOn===s&&(i.blockedOn=null,Ac||(Ac=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,OS)))}function Zo(i){function s(m){return Ko(m,i)}if(0<fl.length){Ko(fl[0],i);for(var l=1;l<fl.length;l++){var f=fl[l];f.blockedOn===i&&(f.blockedOn=null)}}for(yr!==null&&Ko(yr,i),xr!==null&&Ko(xr,i),Sr!==null&&Ko(Sr,i),Yo.forEach(s),qo.forEach(s),l=0;l<Mr.length;l++)f=Mr[l],f.blockedOn===i&&(f.blockedOn=null);for(;0<Mr.length&&(l=Mr[0],l.blockedOn===null);)hm(l),l.blockedOn===null&&Mr.shift()}var Os=A.ReactCurrentBatchConfig,hl=!0;function kS(i,s,l,f){var m=Et,_=Os.transition;Os.transition=null;try{Et=1,Cc(i,s,l,f)}finally{Et=m,Os.transition=_}}function BS(i,s,l,f){var m=Et,_=Os.transition;Os.transition=null;try{Et=4,Cc(i,s,l,f)}finally{Et=m,Os.transition=_}}function Cc(i,s,l,f){if(hl){var m=Rc(i,s,l,f);if(m===null)Xc(i,s,f,pl,l),dm(i,f);else if(FS(m,i,s,l,f))f.stopPropagation();else if(dm(i,f),s&4&&-1<NS.indexOf(i)){for(;m!==null;){var _=ua(m);if(_!==null&&lm(_),_=Rc(i,s,l,f),_===null&&Xc(i,s,f,pl,l),_===m)break;m=_}m!==null&&f.stopPropagation()}else Xc(i,s,f,null,l)}}var pl=null;function Rc(i,s,l,f){if(pl=null,i=G(f),i=ts(i),i!==null)if(s=Di(i),s===null)i=null;else if(l=s.tag,l===13){if(i=ol(s),i!==null)return i;i=null}else if(l===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;i=null}else s!==i&&(i=null);return pl=i,null}function mm(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(j()){case Me:return 1;case be:return 4;case Oe:case Ne:return 16;case st:return 536870912;default:return 16}default:return 16}}var Er=null,Pc=null,ml=null;function gm(){if(ml)return ml;var i,s=Pc,l=s.length,f,m="value"in Er?Er.value:Er.textContent,_=m.length;for(i=0;i<l&&s[i]===m[i];i++);var T=l-i;for(f=1;f<=T&&s[l-f]===m[_-f];f++);return ml=m.slice(i,1<f?1-f:void 0)}function gl(i){var s=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&s===13&&(i=13)):i=s,i===10&&(i=13),32<=i||i===13?i:0}function vl(){return!0}function vm(){return!1}function qn(i){function s(l,f,m,_,T){this._reactName=l,this._targetInst=m,this.type=f,this.nativeEvent=_,this.target=T,this.currentTarget=null;for(var I in i)i.hasOwnProperty(I)&&(l=i[I],this[I]=l?l(_):_[I]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?vl:vm,this.isPropagationStopped=vm,this}return te(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=vl)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=vl)},persist:function(){},isPersistent:vl}),s}var ks={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bc=qn(ks),Qo=te({},ks,{view:0,detail:0}),VS=qn(Qo),Dc,Lc,Jo,_l=te({},Qo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Uc,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Jo&&(Jo&&i.type==="mousemove"?(Dc=i.screenX-Jo.screenX,Lc=i.screenY-Jo.screenY):Lc=Dc=0,Jo=i),Dc)},movementY:function(i){return"movementY"in i?i.movementY:Lc}}),_m=qn(_l),zS=te({},_l,{dataTransfer:0}),HS=qn(zS),GS=te({},Qo,{relatedTarget:0}),Ic=qn(GS),WS=te({},ks,{animationName:0,elapsedTime:0,pseudoElement:0}),XS=qn(WS),jS=te({},ks,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),YS=qn(jS),qS=te({},ks,{data:0}),ym=qn(qS),$S={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},KS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ZS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function QS(i){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(i):(i=ZS[i])?!!s[i]:!1}function Uc(){return QS}var JS=te({},Qo,{key:function(i){if(i.key){var s=$S[i.key]||i.key;if(s!=="Unidentified")return s}return i.type==="keypress"?(i=gl(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?KS[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Uc,charCode:function(i){return i.type==="keypress"?gl(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?gl(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),eM=qn(JS),tM=te({},_l,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xm=qn(tM),nM=te({},Qo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Uc}),iM=qn(nM),rM=te({},ks,{propertyName:0,elapsedTime:0,pseudoElement:0}),sM=qn(rM),oM=te({},_l,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),aM=qn(oM),lM=[9,13,27,32],Nc=c&&"CompositionEvent"in window,ea=null;c&&"documentMode"in document&&(ea=document.documentMode);var uM=c&&"TextEvent"in window&&!ea,Sm=c&&(!Nc||ea&&8<ea&&11>=ea),Mm=" ",Em=!1;function Tm(i,s){switch(i){case"keyup":return lM.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wm(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var Bs=!1;function cM(i,s){switch(i){case"compositionend":return wm(s);case"keypress":return s.which!==32?null:(Em=!0,Mm);case"textInput":return i=s.data,i===Mm&&Em?null:i;default:return null}}function fM(i,s){if(Bs)return i==="compositionend"||!Nc&&Tm(i,s)?(i=gm(),ml=Pc=Er=null,Bs=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return Sm&&s.locale!=="ko"?null:s.data;default:return null}}var dM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Am(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s==="input"?!!dM[i.type]:s==="textarea"}function Cm(i,s,l,f){he(f),s=El(s,"onChange"),0<s.length&&(l=new bc("onChange","change",null,l,f),i.push({event:l,listeners:s}))}var ta=null,na=null;function hM(i){Xm(i,0)}function yl(i){var s=Ws(i);if(Ot(s))return i}function pM(i,s){if(i==="change")return s}var Rm=!1;if(c){var Fc;if(c){var Oc="oninput"in document;if(!Oc){var Pm=document.createElement("div");Pm.setAttribute("oninput","return;"),Oc=typeof Pm.oninput=="function"}Fc=Oc}else Fc=!1;Rm=Fc&&(!document.documentMode||9<document.documentMode)}function bm(){ta&&(ta.detachEvent("onpropertychange",Dm),na=ta=null)}function Dm(i){if(i.propertyName==="value"&&yl(na)){var s=[];Cm(s,na,i,G(i)),On(hM,s)}}function mM(i,s,l){i==="focusin"?(bm(),ta=s,na=l,ta.attachEvent("onpropertychange",Dm)):i==="focusout"&&bm()}function gM(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return yl(na)}function vM(i,s){if(i==="click")return yl(s)}function _M(i,s){if(i==="input"||i==="change")return yl(s)}function yM(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}var pi=typeof Object.is=="function"?Object.is:yM;function ia(i,s){if(pi(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var l=Object.keys(i),f=Object.keys(s);if(l.length!==f.length)return!1;for(f=0;f<l.length;f++){var m=l[f];if(!d.call(s,m)||!pi(i[m],s[m]))return!1}return!0}function Lm(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function Im(i,s){var l=Lm(i);i=0;for(var f;l;){if(l.nodeType===3){if(f=i+l.textContent.length,i<=s&&f>=s)return{node:l,offset:s-i};i=f}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Lm(l)}}function Um(i,s){return i&&s?i===s?!0:i&&i.nodeType===3?!1:s&&s.nodeType===3?Um(i,s.parentNode):"contains"in i?i.contains(s):i.compareDocumentPosition?!!(i.compareDocumentPosition(s)&16):!1:!1}function Nm(){for(var i=window,s=gt();s instanceof i.HTMLIFrameElement;){try{var l=typeof s.contentWindow.location.href=="string"}catch{l=!1}if(l)i=s.contentWindow;else break;s=gt(i.document)}return s}function kc(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s&&(s==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||s==="textarea"||i.contentEditable==="true")}function xM(i){var s=Nm(),l=i.focusedElem,f=i.selectionRange;if(s!==l&&l&&l.ownerDocument&&Um(l.ownerDocument.documentElement,l)){if(f!==null&&kc(l)){if(s=f.start,i=f.end,i===void 0&&(i=s),"selectionStart"in l)l.selectionStart=s,l.selectionEnd=Math.min(i,l.value.length);else if(i=(s=l.ownerDocument||document)&&s.defaultView||window,i.getSelection){i=i.getSelection();var m=l.textContent.length,_=Math.min(f.start,m);f=f.end===void 0?_:Math.min(f.end,m),!i.extend&&_>f&&(m=f,f=_,_=m),m=Im(l,_);var T=Im(l,f);m&&T&&(i.rangeCount!==1||i.anchorNode!==m.node||i.anchorOffset!==m.offset||i.focusNode!==T.node||i.focusOffset!==T.offset)&&(s=s.createRange(),s.setStart(m.node,m.offset),i.removeAllRanges(),_>f?(i.addRange(s),i.extend(T.node,T.offset)):(s.setEnd(T.node,T.offset),i.addRange(s)))}}for(s=[],i=l;i=i.parentNode;)i.nodeType===1&&s.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<s.length;l++)i=s[l],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var SM=c&&"documentMode"in document&&11>=document.documentMode,Vs=null,Bc=null,ra=null,Vc=!1;function Fm(i,s,l){var f=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Vc||Vs==null||Vs!==gt(f)||(f=Vs,"selectionStart"in f&&kc(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),ra&&ia(ra,f)||(ra=f,f=El(Bc,"onSelect"),0<f.length&&(s=new bc("onSelect","select",null,s,l),i.push({event:s,listeners:f}),s.target=Vs)))}function xl(i,s){var l={};return l[i.toLowerCase()]=s.toLowerCase(),l["Webkit"+i]="webkit"+s,l["Moz"+i]="moz"+s,l}var zs={animationend:xl("Animation","AnimationEnd"),animationiteration:xl("Animation","AnimationIteration"),animationstart:xl("Animation","AnimationStart"),transitionend:xl("Transition","TransitionEnd")},zc={},Om={};c&&(Om=document.createElement("div").style,"AnimationEvent"in window||(delete zs.animationend.animation,delete zs.animationiteration.animation,delete zs.animationstart.animation),"TransitionEvent"in window||delete zs.transitionend.transition);function Sl(i){if(zc[i])return zc[i];if(!zs[i])return i;var s=zs[i],l;for(l in s)if(s.hasOwnProperty(l)&&l in Om)return zc[i]=s[l];return i}var km=Sl("animationend"),Bm=Sl("animationiteration"),Vm=Sl("animationstart"),zm=Sl("transitionend"),Hm=new Map,Gm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Tr(i,s){Hm.set(i,s),a(s,[i])}for(var Hc=0;Hc<Gm.length;Hc++){var Gc=Gm[Hc],MM=Gc.toLowerCase(),EM=Gc[0].toUpperCase()+Gc.slice(1);Tr(MM,"on"+EM)}Tr(km,"onAnimationEnd"),Tr(Bm,"onAnimationIteration"),Tr(Vm,"onAnimationStart"),Tr("dblclick","onDoubleClick"),Tr("focusin","onFocus"),Tr("focusout","onBlur"),Tr(zm,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),TM=new Set("cancel close invalid load scroll toggle".split(" ").concat(sa));function Wm(i,s,l){var f=i.type||"unknown-event";i.currentTarget=l,sl(f,s,void 0,i),i.currentTarget=null}function Xm(i,s){s=(s&4)!==0;for(var l=0;l<i.length;l++){var f=i[l],m=f.event;f=f.listeners;e:{var _=void 0;if(s)for(var T=f.length-1;0<=T;T--){var I=f[T],H=I.instance,ne=I.currentTarget;if(I=I.listener,H!==_&&m.isPropagationStopped())break e;Wm(m,I,ne),_=H}else for(T=0;T<f.length;T++){if(I=f[T],H=I.instance,ne=I.currentTarget,I=I.listener,H!==_&&m.isPropagationStopped())break e;Wm(m,I,ne),_=H}}}if(es)throw i=vr,es=!1,vr=null,i}function Bt(i,s){var l=s[Zc];l===void 0&&(l=s[Zc]=new Set);var f=i+"__bubble";l.has(f)||(jm(s,i,2,!1),l.add(f))}function Wc(i,s,l){var f=0;s&&(f|=4),jm(l,i,f,s)}var Ml="_reactListening"+Math.random().toString(36).slice(2);function oa(i){if(!i[Ml]){i[Ml]=!0,r.forEach(function(l){l!=="selectionchange"&&(TM.has(l)||Wc(l,!1,i),Wc(l,!0,i))});var s=i.nodeType===9?i:i.ownerDocument;s===null||s[Ml]||(s[Ml]=!0,Wc("selectionchange",!1,s))}}function jm(i,s,l,f){switch(mm(s)){case 1:var m=kS;break;case 4:m=BS;break;default:m=Cc}l=m.bind(null,s,l,i),m=void 0,!Ns||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(m=!0),f?m!==void 0?i.addEventListener(s,l,{capture:!0,passive:m}):i.addEventListener(s,l,!0):m!==void 0?i.addEventListener(s,l,{passive:m}):i.addEventListener(s,l,!1)}function Xc(i,s,l,f,m){var _=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var T=f.tag;if(T===3||T===4){var I=f.stateNode.containerInfo;if(I===m||I.nodeType===8&&I.parentNode===m)break;if(T===4)for(T=f.return;T!==null;){var H=T.tag;if((H===3||H===4)&&(H=T.stateNode.containerInfo,H===m||H.nodeType===8&&H.parentNode===m))return;T=T.return}for(;I!==null;){if(T=ts(I),T===null)return;if(H=T.tag,H===5||H===6){f=_=T;continue e}I=I.parentNode}}f=f.return}On(function(){var ne=_,_e=G(l),xe=[];e:{var me=Hm.get(i);if(me!==void 0){var Ie=bc,Ge=i;switch(i){case"keypress":if(gl(l)===0)break e;case"keydown":case"keyup":Ie=eM;break;case"focusin":Ge="focus",Ie=Ic;break;case"focusout":Ge="blur",Ie=Ic;break;case"beforeblur":case"afterblur":Ie=Ic;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ie=_m;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ie=HS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ie=iM;break;case km:case Bm:case Vm:Ie=XS;break;case zm:Ie=sM;break;case"scroll":Ie=VS;break;case"wheel":Ie=aM;break;case"copy":case"cut":case"paste":Ie=YS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ie=xm}var Xe=(s&4)!==0,Zt=!Xe&&i==="scroll",Y=Xe?me!==null?me+"Capture":null:me;Xe=[];for(var W=ne,$;W!==null;){$=W;var Ee=$.stateNode;if($.tag===5&&Ee!==null&&($=Ee,Y!==null&&(Ee=Pn(W,Y),Ee!=null&&Xe.push(aa(W,Ee,$)))),Zt)break;W=W.return}0<Xe.length&&(me=new Ie(me,Ge,null,l,_e),xe.push({event:me,listeners:Xe}))}}if((s&7)===0){e:{if(me=i==="mouseover"||i==="pointerover",Ie=i==="mouseout"||i==="pointerout",me&&l!==ot&&(Ge=l.relatedTarget||l.fromElement)&&(ts(Ge)||Ge[Ki]))break e;if((Ie||me)&&(me=_e.window===_e?_e:(me=_e.ownerDocument)?me.defaultView||me.parentWindow:window,Ie?(Ge=l.relatedTarget||l.toElement,Ie=ne,Ge=Ge?ts(Ge):null,Ge!==null&&(Zt=Di(Ge),Ge!==Zt||Ge.tag!==5&&Ge.tag!==6)&&(Ge=null)):(Ie=null,Ge=ne),Ie!==Ge)){if(Xe=_m,Ee="onMouseLeave",Y="onMouseEnter",W="mouse",(i==="pointerout"||i==="pointerover")&&(Xe=xm,Ee="onPointerLeave",Y="onPointerEnter",W="pointer"),Zt=Ie==null?me:Ws(Ie),$=Ge==null?me:Ws(Ge),me=new Xe(Ee,W+"leave",Ie,l,_e),me.target=Zt,me.relatedTarget=$,Ee=null,ts(_e)===ne&&(Xe=new Xe(Y,W+"enter",Ge,l,_e),Xe.target=$,Xe.relatedTarget=Zt,Ee=Xe),Zt=Ee,Ie&&Ge)t:{for(Xe=Ie,Y=Ge,W=0,$=Xe;$;$=Hs($))W++;for($=0,Ee=Y;Ee;Ee=Hs(Ee))$++;for(;0<W-$;)Xe=Hs(Xe),W--;for(;0<$-W;)Y=Hs(Y),$--;for(;W--;){if(Xe===Y||Y!==null&&Xe===Y.alternate)break t;Xe=Hs(Xe),Y=Hs(Y)}Xe=null}else Xe=null;Ie!==null&&Ym(xe,me,Ie,Xe,!1),Ge!==null&&Zt!==null&&Ym(xe,Zt,Ge,Xe,!0)}}e:{if(me=ne?Ws(ne):window,Ie=me.nodeName&&me.nodeName.toLowerCase(),Ie==="select"||Ie==="input"&&me.type==="file")var qe=pM;else if(Am(me))if(Rm)qe=_M;else{qe=gM;var tt=mM}else(Ie=me.nodeName)&&Ie.toLowerCase()==="input"&&(me.type==="checkbox"||me.type==="radio")&&(qe=vM);if(qe&&(qe=qe(i,ne))){Cm(xe,qe,l,_e);break e}tt&&tt(i,me,ne),i==="focusout"&&(tt=me._wrapperState)&&tt.controlled&&me.type==="number"&&vt(me,"number",me.value)}switch(tt=ne?Ws(ne):window,i){case"focusin":(Am(tt)||tt.contentEditable==="true")&&(Vs=tt,Bc=ne,ra=null);break;case"focusout":ra=Bc=Vs=null;break;case"mousedown":Vc=!0;break;case"contextmenu":case"mouseup":case"dragend":Vc=!1,Fm(xe,l,_e);break;case"selectionchange":if(SM)break;case"keydown":case"keyup":Fm(xe,l,_e)}var nt;if(Nc)e:{switch(i){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else Bs?Tm(i,l)&&(lt="onCompositionEnd"):i==="keydown"&&l.keyCode===229&&(lt="onCompositionStart");lt&&(Sm&&l.locale!=="ko"&&(Bs||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&Bs&&(nt=gm()):(Er=_e,Pc="value"in Er?Er.value:Er.textContent,Bs=!0)),tt=El(ne,lt),0<tt.length&&(lt=new ym(lt,i,null,l,_e),xe.push({event:lt,listeners:tt}),nt?lt.data=nt:(nt=wm(l),nt!==null&&(lt.data=nt)))),(nt=uM?cM(i,l):fM(i,l))&&(ne=El(ne,"onBeforeInput"),0<ne.length&&(_e=new ym("onBeforeInput","beforeinput",null,l,_e),xe.push({event:_e,listeners:ne}),_e.data=nt))}Xm(xe,s)})}function aa(i,s,l){return{instance:i,listener:s,currentTarget:l}}function El(i,s){for(var l=s+"Capture",f=[];i!==null;){var m=i,_=m.stateNode;m.tag===5&&_!==null&&(m=_,_=Pn(i,l),_!=null&&f.unshift(aa(i,_,m)),_=Pn(i,s),_!=null&&f.push(aa(i,_,m))),i=i.return}return f}function Hs(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function Ym(i,s,l,f,m){for(var _=s._reactName,T=[];l!==null&&l!==f;){var I=l,H=I.alternate,ne=I.stateNode;if(H!==null&&H===f)break;I.tag===5&&ne!==null&&(I=ne,m?(H=Pn(l,_),H!=null&&T.unshift(aa(l,H,I))):m||(H=Pn(l,_),H!=null&&T.push(aa(l,H,I)))),l=l.return}T.length!==0&&i.push({event:s,listeners:T})}var wM=/\r\n?/g,AM=/\u0000|\uFFFD/g;function qm(i){return(typeof i=="string"?i:""+i).replace(wM,`
`).replace(AM,"")}function Tl(i,s,l){if(s=qm(s),qm(i)!==s&&l)throw Error(t(425))}function wl(){}var jc=null,Yc=null;function qc(i,s){return i==="textarea"||i==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var $c=typeof setTimeout=="function"?setTimeout:void 0,CM=typeof clearTimeout=="function"?clearTimeout:void 0,$m=typeof Promise=="function"?Promise:void 0,RM=typeof queueMicrotask=="function"?queueMicrotask:typeof $m<"u"?function(i){return $m.resolve(null).then(i).catch(PM)}:$c;function PM(i){setTimeout(function(){throw i})}function Kc(i,s){var l=s,f=0;do{var m=l.nextSibling;if(i.removeChild(l),m&&m.nodeType===8)if(l=m.data,l==="/$"){if(f===0){i.removeChild(m),Zo(s);return}f--}else l!=="$"&&l!=="$?"&&l!=="$!"||f++;l=m}while(l);Zo(s)}function wr(i){for(;i!=null;i=i.nextSibling){var s=i.nodeType;if(s===1||s===3)break;if(s===8){if(s=i.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return i}function Km(i){i=i.previousSibling;for(var s=0;i;){if(i.nodeType===8){var l=i.data;if(l==="$"||l==="$!"||l==="$?"){if(s===0)return i;s--}else l==="/$"&&s++}i=i.previousSibling}return null}var Gs=Math.random().toString(36).slice(2),Ii="__reactFiber$"+Gs,la="__reactProps$"+Gs,Ki="__reactContainer$"+Gs,Zc="__reactEvents$"+Gs,bM="__reactListeners$"+Gs,DM="__reactHandles$"+Gs;function ts(i){var s=i[Ii];if(s)return s;for(var l=i.parentNode;l;){if(s=l[Ki]||l[Ii]){if(l=s.alternate,s.child!==null||l!==null&&l.child!==null)for(i=Km(i);i!==null;){if(l=i[Ii])return l;i=Km(i)}return s}i=l,l=i.parentNode}return null}function ua(i){return i=i[Ii]||i[Ki],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function Ws(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function Al(i){return i[la]||null}var Qc=[],Xs=-1;function Ar(i){return{current:i}}function Vt(i){0>Xs||(i.current=Qc[Xs],Qc[Xs]=null,Xs--)}function kt(i,s){Xs++,Qc[Xs]=i.current,i.current=s}var Cr={},En=Ar(Cr),kn=Ar(!1),ns=Cr;function js(i,s){var l=i.type.contextTypes;if(!l)return Cr;var f=i.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var m={},_;for(_ in l)m[_]=s[_];return f&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=s,i.__reactInternalMemoizedMaskedChildContext=m),m}function Bn(i){return i=i.childContextTypes,i!=null}function Cl(){Vt(kn),Vt(En)}function Zm(i,s,l){if(En.current!==Cr)throw Error(t(168));kt(En,s),kt(kn,l)}function Qm(i,s,l){var f=i.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return l;f=f.getChildContext();for(var m in f)if(!(m in s))throw Error(t(108,ye(i)||"Unknown",m));return te({},l,f)}function Rl(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||Cr,ns=En.current,kt(En,i),kt(kn,kn.current),!0}function Jm(i,s,l){var f=i.stateNode;if(!f)throw Error(t(169));l?(i=Qm(i,s,ns),f.__reactInternalMemoizedMergedChildContext=i,Vt(kn),Vt(En),kt(En,i)):Vt(kn),kt(kn,l)}var Zi=null,Pl=!1,Jc=!1;function eg(i){Zi===null?Zi=[i]:Zi.push(i)}function LM(i){Pl=!0,eg(i)}function Rr(){if(!Jc&&Zi!==null){Jc=!0;var i=0,s=Et;try{var l=Zi;for(Et=1;i<l.length;i++){var f=l[i];do f=f(!0);while(f!==null)}Zi=null,Pl=!1}catch(m){throw Zi!==null&&(Zi=Zi.slice(i+1)),cl(Me,Rr),m}finally{Et=s,Jc=!1}}return null}var Ys=[],qs=0,bl=null,Dl=0,ri=[],si=0,is=null,Qi=1,Ji="";function rs(i,s){Ys[qs++]=Dl,Ys[qs++]=bl,bl=i,Dl=s}function tg(i,s,l){ri[si++]=Qi,ri[si++]=Ji,ri[si++]=is,is=i;var f=Qi;i=Ji;var m=32-ft(f)-1;f&=~(1<<m),l+=1;var _=32-ft(s)+m;if(30<_){var T=m-m%5;_=(f&(1<<T)-1).toString(32),f>>=T,m-=T,Qi=1<<32-ft(s)+m|l<<m|f,Ji=_+i}else Qi=1<<_|l<<m|f,Ji=i}function ef(i){i.return!==null&&(rs(i,1),tg(i,1,0))}function tf(i){for(;i===bl;)bl=Ys[--qs],Ys[qs]=null,Dl=Ys[--qs],Ys[qs]=null;for(;i===is;)is=ri[--si],ri[si]=null,Ji=ri[--si],ri[si]=null,Qi=ri[--si],ri[si]=null}var $n=null,Kn=null,Ht=!1,mi=null;function ng(i,s){var l=ui(5,null,null,0);l.elementType="DELETED",l.stateNode=s,l.return=i,s=i.deletions,s===null?(i.deletions=[l],i.flags|=16):s.push(l)}function ig(i,s){switch(i.tag){case 5:var l=i.type;return s=s.nodeType!==1||l.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(i.stateNode=s,$n=i,Kn=wr(s.firstChild),!0):!1;case 6:return s=i.pendingProps===""||s.nodeType!==3?null:s,s!==null?(i.stateNode=s,$n=i,Kn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(l=is!==null?{id:Qi,overflow:Ji}:null,i.memoizedState={dehydrated:s,treeContext:l,retryLane:1073741824},l=ui(18,null,null,0),l.stateNode=s,l.return=i,i.child=l,$n=i,Kn=null,!0):!1;default:return!1}}function nf(i){return(i.mode&1)!==0&&(i.flags&128)===0}function rf(i){if(Ht){var s=Kn;if(s){var l=s;if(!ig(i,s)){if(nf(i))throw Error(t(418));s=wr(l.nextSibling);var f=$n;s&&ig(i,s)?ng(f,l):(i.flags=i.flags&-4097|2,Ht=!1,$n=i)}}else{if(nf(i))throw Error(t(418));i.flags=i.flags&-4097|2,Ht=!1,$n=i}}}function rg(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;$n=i}function Ll(i){if(i!==$n)return!1;if(!Ht)return rg(i),Ht=!0,!1;var s;if((s=i.tag!==3)&&!(s=i.tag!==5)&&(s=i.type,s=s!=="head"&&s!=="body"&&!qc(i.type,i.memoizedProps)),s&&(s=Kn)){if(nf(i))throw sg(),Error(t(418));for(;s;)ng(i,s),s=wr(s.nextSibling)}if(rg(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,s=0;i;){if(i.nodeType===8){var l=i.data;if(l==="/$"){if(s===0){Kn=wr(i.nextSibling);break e}s--}else l!=="$"&&l!=="$!"&&l!=="$?"||s++}i=i.nextSibling}Kn=null}}else Kn=$n?wr(i.stateNode.nextSibling):null;return!0}function sg(){for(var i=Kn;i;)i=wr(i.nextSibling)}function $s(){Kn=$n=null,Ht=!1}function sf(i){mi===null?mi=[i]:mi.push(i)}var IM=A.ReactCurrentBatchConfig;function ca(i,s,l){if(i=l.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var f=l.stateNode}if(!f)throw Error(t(147,i));var m=f,_=""+i;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===_?s.ref:(s=function(T){var I=m.refs;T===null?delete I[_]:I[_]=T},s._stringRef=_,s)}if(typeof i!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,i))}return i}function Il(i,s){throw i=Object.prototype.toString.call(s),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i))}function og(i){var s=i._init;return s(i._payload)}function ag(i){function s(Y,W){if(i){var $=Y.deletions;$===null?(Y.deletions=[W],Y.flags|=16):$.push(W)}}function l(Y,W){if(!i)return null;for(;W!==null;)s(Y,W),W=W.sibling;return null}function f(Y,W){for(Y=new Map;W!==null;)W.key!==null?Y.set(W.key,W):Y.set(W.index,W),W=W.sibling;return Y}function m(Y,W){return Y=Fr(Y,W),Y.index=0,Y.sibling=null,Y}function _(Y,W,$){return Y.index=$,i?($=Y.alternate,$!==null?($=$.index,$<W?(Y.flags|=2,W):$):(Y.flags|=2,W)):(Y.flags|=1048576,W)}function T(Y){return i&&Y.alternate===null&&(Y.flags|=2),Y}function I(Y,W,$,Ee){return W===null||W.tag!==6?(W=Kf($,Y.mode,Ee),W.return=Y,W):(W=m(W,$),W.return=Y,W)}function H(Y,W,$,Ee){var qe=$.type;return qe===U?_e(Y,W,$.props.children,Ee,$.key):W!==null&&(W.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===ae&&og(qe)===W.type)?(Ee=m(W,$.props),Ee.ref=ca(Y,W,$),Ee.return=Y,Ee):(Ee=iu($.type,$.key,$.props,null,Y.mode,Ee),Ee.ref=ca(Y,W,$),Ee.return=Y,Ee)}function ne(Y,W,$,Ee){return W===null||W.tag!==4||W.stateNode.containerInfo!==$.containerInfo||W.stateNode.implementation!==$.implementation?(W=Zf($,Y.mode,Ee),W.return=Y,W):(W=m(W,$.children||[]),W.return=Y,W)}function _e(Y,W,$,Ee,qe){return W===null||W.tag!==7?(W=ds($,Y.mode,Ee,qe),W.return=Y,W):(W=m(W,$),W.return=Y,W)}function xe(Y,W,$){if(typeof W=="string"&&W!==""||typeof W=="number")return W=Kf(""+W,Y.mode,$),W.return=Y,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case k:return $=iu(W.type,W.key,W.props,null,Y.mode,$),$.ref=ca(Y,null,W),$.return=Y,$;case O:return W=Zf(W,Y.mode,$),W.return=Y,W;case ae:var Ee=W._init;return xe(Y,Ee(W._payload),$)}if(Ze(W)||re(W))return W=ds(W,Y.mode,$,null),W.return=Y,W;Il(Y,W)}return null}function me(Y,W,$,Ee){var qe=W!==null?W.key:null;if(typeof $=="string"&&$!==""||typeof $=="number")return qe!==null?null:I(Y,W,""+$,Ee);if(typeof $=="object"&&$!==null){switch($.$$typeof){case k:return $.key===qe?H(Y,W,$,Ee):null;case O:return $.key===qe?ne(Y,W,$,Ee):null;case ae:return qe=$._init,me(Y,W,qe($._payload),Ee)}if(Ze($)||re($))return qe!==null?null:_e(Y,W,$,Ee,null);Il(Y,$)}return null}function Ie(Y,W,$,Ee,qe){if(typeof Ee=="string"&&Ee!==""||typeof Ee=="number")return Y=Y.get($)||null,I(W,Y,""+Ee,qe);if(typeof Ee=="object"&&Ee!==null){switch(Ee.$$typeof){case k:return Y=Y.get(Ee.key===null?$:Ee.key)||null,H(W,Y,Ee,qe);case O:return Y=Y.get(Ee.key===null?$:Ee.key)||null,ne(W,Y,Ee,qe);case ae:var tt=Ee._init;return Ie(Y,W,$,tt(Ee._payload),qe)}if(Ze(Ee)||re(Ee))return Y=Y.get($)||null,_e(W,Y,Ee,qe,null);Il(W,Ee)}return null}function Ge(Y,W,$,Ee){for(var qe=null,tt=null,nt=W,lt=W=0,hn=null;nt!==null&&lt<$.length;lt++){nt.index>lt?(hn=nt,nt=null):hn=nt.sibling;var At=me(Y,nt,$[lt],Ee);if(At===null){nt===null&&(nt=hn);break}i&&nt&&At.alternate===null&&s(Y,nt),W=_(At,W,lt),tt===null?qe=At:tt.sibling=At,tt=At,nt=hn}if(lt===$.length)return l(Y,nt),Ht&&rs(Y,lt),qe;if(nt===null){for(;lt<$.length;lt++)nt=xe(Y,$[lt],Ee),nt!==null&&(W=_(nt,W,lt),tt===null?qe=nt:tt.sibling=nt,tt=nt);return Ht&&rs(Y,lt),qe}for(nt=f(Y,nt);lt<$.length;lt++)hn=Ie(nt,Y,lt,$[lt],Ee),hn!==null&&(i&&hn.alternate!==null&&nt.delete(hn.key===null?lt:hn.key),W=_(hn,W,lt),tt===null?qe=hn:tt.sibling=hn,tt=hn);return i&&nt.forEach(function(Or){return s(Y,Or)}),Ht&&rs(Y,lt),qe}function Xe(Y,W,$,Ee){var qe=re($);if(typeof qe!="function")throw Error(t(150));if($=qe.call($),$==null)throw Error(t(151));for(var tt=qe=null,nt=W,lt=W=0,hn=null,At=$.next();nt!==null&&!At.done;lt++,At=$.next()){nt.index>lt?(hn=nt,nt=null):hn=nt.sibling;var Or=me(Y,nt,At.value,Ee);if(Or===null){nt===null&&(nt=hn);break}i&&nt&&Or.alternate===null&&s(Y,nt),W=_(Or,W,lt),tt===null?qe=Or:tt.sibling=Or,tt=Or,nt=hn}if(At.done)return l(Y,nt),Ht&&rs(Y,lt),qe;if(nt===null){for(;!At.done;lt++,At=$.next())At=xe(Y,At.value,Ee),At!==null&&(W=_(At,W,lt),tt===null?qe=At:tt.sibling=At,tt=At);return Ht&&rs(Y,lt),qe}for(nt=f(Y,nt);!At.done;lt++,At=$.next())At=Ie(nt,Y,lt,At.value,Ee),At!==null&&(i&&At.alternate!==null&&nt.delete(At.key===null?lt:At.key),W=_(At,W,lt),tt===null?qe=At:tt.sibling=At,tt=At);return i&&nt.forEach(function(dE){return s(Y,dE)}),Ht&&rs(Y,lt),qe}function Zt(Y,W,$,Ee){if(typeof $=="object"&&$!==null&&$.type===U&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case k:e:{for(var qe=$.key,tt=W;tt!==null;){if(tt.key===qe){if(qe=$.type,qe===U){if(tt.tag===7){l(Y,tt.sibling),W=m(tt,$.props.children),W.return=Y,Y=W;break e}}else if(tt.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===ae&&og(qe)===tt.type){l(Y,tt.sibling),W=m(tt,$.props),W.ref=ca(Y,tt,$),W.return=Y,Y=W;break e}l(Y,tt);break}else s(Y,tt);tt=tt.sibling}$.type===U?(W=ds($.props.children,Y.mode,Ee,$.key),W.return=Y,Y=W):(Ee=iu($.type,$.key,$.props,null,Y.mode,Ee),Ee.ref=ca(Y,W,$),Ee.return=Y,Y=Ee)}return T(Y);case O:e:{for(tt=$.key;W!==null;){if(W.key===tt)if(W.tag===4&&W.stateNode.containerInfo===$.containerInfo&&W.stateNode.implementation===$.implementation){l(Y,W.sibling),W=m(W,$.children||[]),W.return=Y,Y=W;break e}else{l(Y,W);break}else s(Y,W);W=W.sibling}W=Zf($,Y.mode,Ee),W.return=Y,Y=W}return T(Y);case ae:return tt=$._init,Zt(Y,W,tt($._payload),Ee)}if(Ze($))return Ge(Y,W,$,Ee);if(re($))return Xe(Y,W,$,Ee);Il(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"?($=""+$,W!==null&&W.tag===6?(l(Y,W.sibling),W=m(W,$),W.return=Y,Y=W):(l(Y,W),W=Kf($,Y.mode,Ee),W.return=Y,Y=W),T(Y)):l(Y,W)}return Zt}var Ks=ag(!0),lg=ag(!1),Ul=Ar(null),Nl=null,Zs=null,of=null;function af(){of=Zs=Nl=null}function lf(i){var s=Ul.current;Vt(Ul),i._currentValue=s}function uf(i,s,l){for(;i!==null;){var f=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),i===l)break;i=i.return}}function Qs(i,s){Nl=i,of=Zs=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&s)!==0&&(Vn=!0),i.firstContext=null)}function oi(i){var s=i._currentValue;if(of!==i)if(i={context:i,memoizedValue:s,next:null},Zs===null){if(Nl===null)throw Error(t(308));Zs=i,Nl.dependencies={lanes:0,firstContext:i}}else Zs=Zs.next=i;return s}var ss=null;function cf(i){ss===null?ss=[i]:ss.push(i)}function ug(i,s,l,f){var m=s.interleaved;return m===null?(l.next=l,cf(s)):(l.next=m.next,m.next=l),s.interleaved=l,er(i,f)}function er(i,s){i.lanes|=s;var l=i.alternate;for(l!==null&&(l.lanes|=s),l=i,i=i.return;i!==null;)i.childLanes|=s,l=i.alternate,l!==null&&(l.childLanes|=s),l=i,i=i.return;return l.tag===3?l.stateNode:null}var Pr=!1;function ff(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function cg(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function tr(i,s){return{eventTime:i,lane:s,tag:0,payload:null,callback:null,next:null}}function br(i,s,l){var f=i.updateQueue;if(f===null)return null;if(f=f.shared,(Tt&2)!==0){var m=f.pending;return m===null?s.next=s:(s.next=m.next,m.next=s),f.pending=s,er(i,l)}return m=f.interleaved,m===null?(s.next=s,cf(f)):(s.next=m.next,m.next=s),f.interleaved=s,er(i,l)}function Fl(i,s,l){if(s=s.updateQueue,s!==null&&(s=s.shared,(l&4194240)!==0)){var f=s.lanes;f&=i.pendingLanes,l|=f,s.lanes=l,cn(i,l)}}function fg(i,s){var l=i.updateQueue,f=i.alternate;if(f!==null&&(f=f.updateQueue,l===f)){var m=null,_=null;if(l=l.firstBaseUpdate,l!==null){do{var T={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};_===null?m=_=T:_=_.next=T,l=l.next}while(l!==null);_===null?m=_=s:_=_.next=s}else m=_=s;l={baseState:f.baseState,firstBaseUpdate:m,lastBaseUpdate:_,shared:f.shared,effects:f.effects},i.updateQueue=l;return}i=l.lastBaseUpdate,i===null?l.firstBaseUpdate=s:i.next=s,l.lastBaseUpdate=s}function Ol(i,s,l,f){var m=i.updateQueue;Pr=!1;var _=m.firstBaseUpdate,T=m.lastBaseUpdate,I=m.shared.pending;if(I!==null){m.shared.pending=null;var H=I,ne=H.next;H.next=null,T===null?_=ne:T.next=ne,T=H;var _e=i.alternate;_e!==null&&(_e=_e.updateQueue,I=_e.lastBaseUpdate,I!==T&&(I===null?_e.firstBaseUpdate=ne:I.next=ne,_e.lastBaseUpdate=H))}if(_!==null){var xe=m.baseState;T=0,_e=ne=H=null,I=_;do{var me=I.lane,Ie=I.eventTime;if((f&me)===me){_e!==null&&(_e=_e.next={eventTime:Ie,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var Ge=i,Xe=I;switch(me=s,Ie=l,Xe.tag){case 1:if(Ge=Xe.payload,typeof Ge=="function"){xe=Ge.call(Ie,xe,me);break e}xe=Ge;break e;case 3:Ge.flags=Ge.flags&-65537|128;case 0:if(Ge=Xe.payload,me=typeof Ge=="function"?Ge.call(Ie,xe,me):Ge,me==null)break e;xe=te({},xe,me);break e;case 2:Pr=!0}}I.callback!==null&&I.lane!==0&&(i.flags|=64,me=m.effects,me===null?m.effects=[I]:me.push(I))}else Ie={eventTime:Ie,lane:me,tag:I.tag,payload:I.payload,callback:I.callback,next:null},_e===null?(ne=_e=Ie,H=xe):_e=_e.next=Ie,T|=me;if(I=I.next,I===null){if(I=m.shared.pending,I===null)break;me=I,I=me.next,me.next=null,m.lastBaseUpdate=me,m.shared.pending=null}}while(!0);if(_e===null&&(H=xe),m.baseState=H,m.firstBaseUpdate=ne,m.lastBaseUpdate=_e,s=m.shared.interleaved,s!==null){m=s;do T|=m.lane,m=m.next;while(m!==s)}else _===null&&(m.shared.lanes=0);ls|=T,i.lanes=T,i.memoizedState=xe}}function dg(i,s,l){if(i=s.effects,s.effects=null,i!==null)for(s=0;s<i.length;s++){var f=i[s],m=f.callback;if(m!==null){if(f.callback=null,f=l,typeof m!="function")throw Error(t(191,m));m.call(f)}}}var fa={},Ui=Ar(fa),da=Ar(fa),ha=Ar(fa);function os(i){if(i===fa)throw Error(t(174));return i}function df(i,s){switch(kt(ha,s),kt(da,i),kt(Ui,fa),i=s.nodeType,i){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:pe(null,"");break;default:i=i===8?s.parentNode:s,s=i.namespaceURI||null,i=i.tagName,s=pe(s,i)}Vt(Ui),kt(Ui,s)}function Js(){Vt(Ui),Vt(da),Vt(ha)}function hg(i){os(ha.current);var s=os(Ui.current),l=pe(s,i.type);s!==l&&(kt(da,i),kt(Ui,l))}function hf(i){da.current===i&&(Vt(Ui),Vt(da))}var Xt=Ar(0);function kl(i){for(var s=i;s!==null;){if(s.tag===13){var l=s.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var pf=[];function mf(){for(var i=0;i<pf.length;i++)pf[i]._workInProgressVersionPrimary=null;pf.length=0}var Bl=A.ReactCurrentDispatcher,gf=A.ReactCurrentBatchConfig,as=0,jt=null,tn=null,fn=null,Vl=!1,pa=!1,ma=0,UM=0;function Tn(){throw Error(t(321))}function vf(i,s){if(s===null)return!1;for(var l=0;l<s.length&&l<i.length;l++)if(!pi(i[l],s[l]))return!1;return!0}function _f(i,s,l,f,m,_){if(as=_,jt=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Bl.current=i===null||i.memoizedState===null?kM:BM,i=l(f,m),pa){_=0;do{if(pa=!1,ma=0,25<=_)throw Error(t(301));_+=1,fn=tn=null,s.updateQueue=null,Bl.current=VM,i=l(f,m)}while(pa)}if(Bl.current=Gl,s=tn!==null&&tn.next!==null,as=0,fn=tn=jt=null,Vl=!1,s)throw Error(t(300));return i}function yf(){var i=ma!==0;return ma=0,i}function Ni(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?jt.memoizedState=fn=i:fn=fn.next=i,fn}function ai(){if(tn===null){var i=jt.alternate;i=i!==null?i.memoizedState:null}else i=tn.next;var s=fn===null?jt.memoizedState:fn.next;if(s!==null)fn=s,tn=i;else{if(i===null)throw Error(t(310));tn=i,i={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},fn===null?jt.memoizedState=fn=i:fn=fn.next=i}return fn}function ga(i,s){return typeof s=="function"?s(i):s}function xf(i){var s=ai(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=i;var f=tn,m=f.baseQueue,_=l.pending;if(_!==null){if(m!==null){var T=m.next;m.next=_.next,_.next=T}f.baseQueue=m=_,l.pending=null}if(m!==null){_=m.next,f=f.baseState;var I=T=null,H=null,ne=_;do{var _e=ne.lane;if((as&_e)===_e)H!==null&&(H=H.next={lane:0,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),f=ne.hasEagerState?ne.eagerState:i(f,ne.action);else{var xe={lane:_e,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null};H===null?(I=H=xe,T=f):H=H.next=xe,jt.lanes|=_e,ls|=_e}ne=ne.next}while(ne!==null&&ne!==_);H===null?T=f:H.next=I,pi(f,s.memoizedState)||(Vn=!0),s.memoizedState=f,s.baseState=T,s.baseQueue=H,l.lastRenderedState=f}if(i=l.interleaved,i!==null){m=i;do _=m.lane,jt.lanes|=_,ls|=_,m=m.next;while(m!==i)}else m===null&&(l.lanes=0);return[s.memoizedState,l.dispatch]}function Sf(i){var s=ai(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=i;var f=l.dispatch,m=l.pending,_=s.memoizedState;if(m!==null){l.pending=null;var T=m=m.next;do _=i(_,T.action),T=T.next;while(T!==m);pi(_,s.memoizedState)||(Vn=!0),s.memoizedState=_,s.baseQueue===null&&(s.baseState=_),l.lastRenderedState=_}return[_,f]}function pg(){}function mg(i,s){var l=jt,f=ai(),m=s(),_=!pi(f.memoizedState,m);if(_&&(f.memoizedState=m,Vn=!0),f=f.queue,Mf(_g.bind(null,l,f,i),[i]),f.getSnapshot!==s||_||fn!==null&&fn.memoizedState.tag&1){if(l.flags|=2048,va(9,vg.bind(null,l,f,m,s),void 0,null),dn===null)throw Error(t(349));(as&30)!==0||gg(l,s,m)}return m}function gg(i,s,l){i.flags|=16384,i={getSnapshot:s,value:l},s=jt.updateQueue,s===null?(s={lastEffect:null,stores:null},jt.updateQueue=s,s.stores=[i]):(l=s.stores,l===null?s.stores=[i]:l.push(i))}function vg(i,s,l,f){s.value=l,s.getSnapshot=f,yg(s)&&xg(i)}function _g(i,s,l){return l(function(){yg(s)&&xg(i)})}function yg(i){var s=i.getSnapshot;i=i.value;try{var l=s();return!pi(i,l)}catch{return!0}}function xg(i){var s=er(i,1);s!==null&&yi(s,i,1,-1)}function Sg(i){var s=Ni();return typeof i=="function"&&(i=i()),s.memoizedState=s.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:i},s.queue=i,i=i.dispatch=OM.bind(null,jt,i),[s.memoizedState,i]}function va(i,s,l,f){return i={tag:i,create:s,destroy:l,deps:f,next:null},s=jt.updateQueue,s===null?(s={lastEffect:null,stores:null},jt.updateQueue=s,s.lastEffect=i.next=i):(l=s.lastEffect,l===null?s.lastEffect=i.next=i:(f=l.next,l.next=i,i.next=f,s.lastEffect=i)),i}function Mg(){return ai().memoizedState}function zl(i,s,l,f){var m=Ni();jt.flags|=i,m.memoizedState=va(1|s,l,void 0,f===void 0?null:f)}function Hl(i,s,l,f){var m=ai();f=f===void 0?null:f;var _=void 0;if(tn!==null){var T=tn.memoizedState;if(_=T.destroy,f!==null&&vf(f,T.deps)){m.memoizedState=va(s,l,_,f);return}}jt.flags|=i,m.memoizedState=va(1|s,l,_,f)}function Eg(i,s){return zl(8390656,8,i,s)}function Mf(i,s){return Hl(2048,8,i,s)}function Tg(i,s){return Hl(4,2,i,s)}function wg(i,s){return Hl(4,4,i,s)}function Ag(i,s){if(typeof s=="function")return i=i(),s(i),function(){s(null)};if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function Cg(i,s,l){return l=l!=null?l.concat([i]):null,Hl(4,4,Ag.bind(null,s,i),l)}function Ef(){}function Rg(i,s){var l=ai();s=s===void 0?null:s;var f=l.memoizedState;return f!==null&&s!==null&&vf(s,f[1])?f[0]:(l.memoizedState=[i,s],i)}function Pg(i,s){var l=ai();s=s===void 0?null:s;var f=l.memoizedState;return f!==null&&s!==null&&vf(s,f[1])?f[0]:(i=i(),l.memoizedState=[i,s],i)}function bg(i,s,l){return(as&21)===0?(i.baseState&&(i.baseState=!1,Vn=!0),i.memoizedState=l):(pi(l,s)||(l=Nt(),jt.lanes|=l,ls|=l,i.baseState=!0),s)}function NM(i,s){var l=Et;Et=l!==0&&4>l?l:4,i(!0);var f=gf.transition;gf.transition={};try{i(!1),s()}finally{Et=l,gf.transition=f}}function Dg(){return ai().memoizedState}function FM(i,s,l){var f=Ur(i);if(l={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null},Lg(i))Ig(s,l);else if(l=ug(i,s,l,f),l!==null){var m=Ln();yi(l,i,f,m),Ug(l,s,f)}}function OM(i,s,l){var f=Ur(i),m={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null};if(Lg(i))Ig(s,m);else{var _=i.alternate;if(i.lanes===0&&(_===null||_.lanes===0)&&(_=s.lastRenderedReducer,_!==null))try{var T=s.lastRenderedState,I=_(T,l);if(m.hasEagerState=!0,m.eagerState=I,pi(I,T)){var H=s.interleaved;H===null?(m.next=m,cf(s)):(m.next=H.next,H.next=m),s.interleaved=m;return}}catch{}finally{}l=ug(i,s,m,f),l!==null&&(m=Ln(),yi(l,i,f,m),Ug(l,s,f))}}function Lg(i){var s=i.alternate;return i===jt||s!==null&&s===jt}function Ig(i,s){pa=Vl=!0;var l=i.pending;l===null?s.next=s:(s.next=l.next,l.next=s),i.pending=s}function Ug(i,s,l){if((l&4194240)!==0){var f=s.lanes;f&=i.pendingLanes,l|=f,s.lanes=l,cn(i,l)}}var Gl={readContext:oi,useCallback:Tn,useContext:Tn,useEffect:Tn,useImperativeHandle:Tn,useInsertionEffect:Tn,useLayoutEffect:Tn,useMemo:Tn,useReducer:Tn,useRef:Tn,useState:Tn,useDebugValue:Tn,useDeferredValue:Tn,useTransition:Tn,useMutableSource:Tn,useSyncExternalStore:Tn,useId:Tn,unstable_isNewReconciler:!1},kM={readContext:oi,useCallback:function(i,s){return Ni().memoizedState=[i,s===void 0?null:s],i},useContext:oi,useEffect:Eg,useImperativeHandle:function(i,s,l){return l=l!=null?l.concat([i]):null,zl(4194308,4,Ag.bind(null,s,i),l)},useLayoutEffect:function(i,s){return zl(4194308,4,i,s)},useInsertionEffect:function(i,s){return zl(4,2,i,s)},useMemo:function(i,s){var l=Ni();return s=s===void 0?null:s,i=i(),l.memoizedState=[i,s],i},useReducer:function(i,s,l){var f=Ni();return s=l!==void 0?l(s):s,f.memoizedState=f.baseState=s,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:s},f.queue=i,i=i.dispatch=FM.bind(null,jt,i),[f.memoizedState,i]},useRef:function(i){var s=Ni();return i={current:i},s.memoizedState=i},useState:Sg,useDebugValue:Ef,useDeferredValue:function(i){return Ni().memoizedState=i},useTransition:function(){var i=Sg(!1),s=i[0];return i=NM.bind(null,i[1]),Ni().memoizedState=i,[s,i]},useMutableSource:function(){},useSyncExternalStore:function(i,s,l){var f=jt,m=Ni();if(Ht){if(l===void 0)throw Error(t(407));l=l()}else{if(l=s(),dn===null)throw Error(t(349));(as&30)!==0||gg(f,s,l)}m.memoizedState=l;var _={value:l,getSnapshot:s};return m.queue=_,Eg(_g.bind(null,f,_,i),[i]),f.flags|=2048,va(9,vg.bind(null,f,_,l,s),void 0,null),l},useId:function(){var i=Ni(),s=dn.identifierPrefix;if(Ht){var l=Ji,f=Qi;l=(f&~(1<<32-ft(f)-1)).toString(32)+l,s=":"+s+"R"+l,l=ma++,0<l&&(s+="H"+l.toString(32)),s+=":"}else l=UM++,s=":"+s+"r"+l.toString(32)+":";return i.memoizedState=s},unstable_isNewReconciler:!1},BM={readContext:oi,useCallback:Rg,useContext:oi,useEffect:Mf,useImperativeHandle:Cg,useInsertionEffect:Tg,useLayoutEffect:wg,useMemo:Pg,useReducer:xf,useRef:Mg,useState:function(){return xf(ga)},useDebugValue:Ef,useDeferredValue:function(i){var s=ai();return bg(s,tn.memoizedState,i)},useTransition:function(){var i=xf(ga)[0],s=ai().memoizedState;return[i,s]},useMutableSource:pg,useSyncExternalStore:mg,useId:Dg,unstable_isNewReconciler:!1},VM={readContext:oi,useCallback:Rg,useContext:oi,useEffect:Mf,useImperativeHandle:Cg,useInsertionEffect:Tg,useLayoutEffect:wg,useMemo:Pg,useReducer:Sf,useRef:Mg,useState:function(){return Sf(ga)},useDebugValue:Ef,useDeferredValue:function(i){var s=ai();return tn===null?s.memoizedState=i:bg(s,tn.memoizedState,i)},useTransition:function(){var i=Sf(ga)[0],s=ai().memoizedState;return[i,s]},useMutableSource:pg,useSyncExternalStore:mg,useId:Dg,unstable_isNewReconciler:!1};function gi(i,s){if(i&&i.defaultProps){s=te({},s),i=i.defaultProps;for(var l in i)s[l]===void 0&&(s[l]=i[l]);return s}return s}function Tf(i,s,l,f){s=i.memoizedState,l=l(f,s),l=l==null?s:te({},s,l),i.memoizedState=l,i.lanes===0&&(i.updateQueue.baseState=l)}var Wl={isMounted:function(i){return(i=i._reactInternals)?Di(i)===i:!1},enqueueSetState:function(i,s,l){i=i._reactInternals;var f=Ln(),m=Ur(i),_=tr(f,m);_.payload=s,l!=null&&(_.callback=l),s=br(i,_,m),s!==null&&(yi(s,i,m,f),Fl(s,i,m))},enqueueReplaceState:function(i,s,l){i=i._reactInternals;var f=Ln(),m=Ur(i),_=tr(f,m);_.tag=1,_.payload=s,l!=null&&(_.callback=l),s=br(i,_,m),s!==null&&(yi(s,i,m,f),Fl(s,i,m))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var l=Ln(),f=Ur(i),m=tr(l,f);m.tag=2,s!=null&&(m.callback=s),s=br(i,m,f),s!==null&&(yi(s,i,f,l),Fl(s,i,f))}};function Ng(i,s,l,f,m,_,T){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(f,_,T):s.prototype&&s.prototype.isPureReactComponent?!ia(l,f)||!ia(m,_):!0}function Fg(i,s,l){var f=!1,m=Cr,_=s.contextType;return typeof _=="object"&&_!==null?_=oi(_):(m=Bn(s)?ns:En.current,f=s.contextTypes,_=(f=f!=null)?js(i,m):Cr),s=new s(l,_),i.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Wl,i.stateNode=s,s._reactInternals=i,f&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=m,i.__reactInternalMemoizedMaskedChildContext=_),s}function Og(i,s,l,f){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(l,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(l,f),s.state!==i&&Wl.enqueueReplaceState(s,s.state,null)}function wf(i,s,l,f){var m=i.stateNode;m.props=l,m.state=i.memoizedState,m.refs={},ff(i);var _=s.contextType;typeof _=="object"&&_!==null?m.context=oi(_):(_=Bn(s)?ns:En.current,m.context=js(i,_)),m.state=i.memoizedState,_=s.getDerivedStateFromProps,typeof _=="function"&&(Tf(i,s,_,l),m.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(s=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),s!==m.state&&Wl.enqueueReplaceState(m,m.state,null),Ol(i,l,m,f),m.state=i.memoizedState),typeof m.componentDidMount=="function"&&(i.flags|=4194308)}function eo(i,s){try{var l="",f=s;do l+=de(f),f=f.return;while(f);var m=l}catch(_){m=`
Error generating stack: `+_.message+`
`+_.stack}return{value:i,source:s,stack:m,digest:null}}function Af(i,s,l){return{value:i,source:null,stack:l??null,digest:s??null}}function Cf(i,s){try{console.error(s.value)}catch(l){setTimeout(function(){throw l})}}var zM=typeof WeakMap=="function"?WeakMap:Map;function kg(i,s,l){l=tr(-1,l),l.tag=3,l.payload={element:null};var f=s.value;return l.callback=function(){Zl||(Zl=!0,Hf=f),Cf(i,s)},l}function Bg(i,s,l){l=tr(-1,l),l.tag=3;var f=i.type.getDerivedStateFromError;if(typeof f=="function"){var m=s.value;l.payload=function(){return f(m)},l.callback=function(){Cf(i,s)}}var _=i.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(l.callback=function(){Cf(i,s),typeof f!="function"&&(Lr===null?Lr=new Set([this]):Lr.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})}),l}function Vg(i,s,l){var f=i.pingCache;if(f===null){f=i.pingCache=new zM;var m=new Set;f.set(s,m)}else m=f.get(s),m===void 0&&(m=new Set,f.set(s,m));m.has(l)||(m.add(l),i=tE.bind(null,i,s,l),s.then(i,i))}function zg(i){do{var s;if((s=i.tag===13)&&(s=i.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return i;i=i.return}while(i!==null);return null}function Hg(i,s,l,f,m){return(i.mode&1)===0?(i===s?i.flags|=65536:(i.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(s=tr(-1,1),s.tag=2,br(l,s,1))),l.lanes|=1),i):(i.flags|=65536,i.lanes=m,i)}var HM=A.ReactCurrentOwner,Vn=!1;function Dn(i,s,l,f){s.child=i===null?lg(s,null,l,f):Ks(s,i.child,l,f)}function Gg(i,s,l,f,m){l=l.render;var _=s.ref;return Qs(s,m),f=_f(i,s,l,f,_,m),l=yf(),i!==null&&!Vn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~m,nr(i,s,m)):(Ht&&l&&ef(s),s.flags|=1,Dn(i,s,f,m),s.child)}function Wg(i,s,l,f,m){if(i===null){var _=l.type;return typeof _=="function"&&!$f(_)&&_.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(s.tag=15,s.type=_,Xg(i,s,_,f,m)):(i=iu(l.type,null,f,s,s.mode,m),i.ref=s.ref,i.return=s,s.child=i)}if(_=i.child,(i.lanes&m)===0){var T=_.memoizedProps;if(l=l.compare,l=l!==null?l:ia,l(T,f)&&i.ref===s.ref)return nr(i,s,m)}return s.flags|=1,i=Fr(_,f),i.ref=s.ref,i.return=s,s.child=i}function Xg(i,s,l,f,m){if(i!==null){var _=i.memoizedProps;if(ia(_,f)&&i.ref===s.ref)if(Vn=!1,s.pendingProps=f=_,(i.lanes&m)!==0)(i.flags&131072)!==0&&(Vn=!0);else return s.lanes=i.lanes,nr(i,s,m)}return Rf(i,s,l,f,m)}function jg(i,s,l){var f=s.pendingProps,m=f.children,_=i!==null?i.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},kt(no,Zn),Zn|=l;else{if((l&1073741824)===0)return i=_!==null?_.baseLanes|l:l,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:i,cachePool:null,transitions:null},s.updateQueue=null,kt(no,Zn),Zn|=i,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=_!==null?_.baseLanes:l,kt(no,Zn),Zn|=f}else _!==null?(f=_.baseLanes|l,s.memoizedState=null):f=l,kt(no,Zn),Zn|=f;return Dn(i,s,m,l),s.child}function Yg(i,s){var l=s.ref;(i===null&&l!==null||i!==null&&i.ref!==l)&&(s.flags|=512,s.flags|=2097152)}function Rf(i,s,l,f,m){var _=Bn(l)?ns:En.current;return _=js(s,_),Qs(s,m),l=_f(i,s,l,f,_,m),f=yf(),i!==null&&!Vn?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~m,nr(i,s,m)):(Ht&&f&&ef(s),s.flags|=1,Dn(i,s,l,m),s.child)}function qg(i,s,l,f,m){if(Bn(l)){var _=!0;Rl(s)}else _=!1;if(Qs(s,m),s.stateNode===null)jl(i,s),Fg(s,l,f),wf(s,l,f,m),f=!0;else if(i===null){var T=s.stateNode,I=s.memoizedProps;T.props=I;var H=T.context,ne=l.contextType;typeof ne=="object"&&ne!==null?ne=oi(ne):(ne=Bn(l)?ns:En.current,ne=js(s,ne));var _e=l.getDerivedStateFromProps,xe=typeof _e=="function"||typeof T.getSnapshotBeforeUpdate=="function";xe||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==f||H!==ne)&&Og(s,T,f,ne),Pr=!1;var me=s.memoizedState;T.state=me,Ol(s,f,T,m),H=s.memoizedState,I!==f||me!==H||kn.current||Pr?(typeof _e=="function"&&(Tf(s,l,_e,f),H=s.memoizedState),(I=Pr||Ng(s,l,I,f,me,H,ne))?(xe||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(s.flags|=4194308)):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=H),T.props=f,T.state=H,T.context=ne,f=I):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{T=s.stateNode,cg(i,s),I=s.memoizedProps,ne=s.type===s.elementType?I:gi(s.type,I),T.props=ne,xe=s.pendingProps,me=T.context,H=l.contextType,typeof H=="object"&&H!==null?H=oi(H):(H=Bn(l)?ns:En.current,H=js(s,H));var Ie=l.getDerivedStateFromProps;(_e=typeof Ie=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==xe||me!==H)&&Og(s,T,f,H),Pr=!1,me=s.memoizedState,T.state=me,Ol(s,f,T,m);var Ge=s.memoizedState;I!==xe||me!==Ge||kn.current||Pr?(typeof Ie=="function"&&(Tf(s,l,Ie,f),Ge=s.memoizedState),(ne=Pr||Ng(s,l,ne,f,me,Ge,H)||!1)?(_e||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(f,Ge,H),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(f,Ge,H)),typeof T.componentDidUpdate=="function"&&(s.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof T.componentDidUpdate!="function"||I===i.memoizedProps&&me===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===i.memoizedProps&&me===i.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=Ge),T.props=f,T.state=Ge,T.context=H,f=ne):(typeof T.componentDidUpdate!="function"||I===i.memoizedProps&&me===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===i.memoizedProps&&me===i.memoizedState||(s.flags|=1024),f=!1)}return Pf(i,s,l,f,_,m)}function Pf(i,s,l,f,m,_){Yg(i,s);var T=(s.flags&128)!==0;if(!f&&!T)return m&&Jm(s,l,!1),nr(i,s,_);f=s.stateNode,HM.current=s;var I=T&&typeof l.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,i!==null&&T?(s.child=Ks(s,i.child,null,_),s.child=Ks(s,null,I,_)):Dn(i,s,I,_),s.memoizedState=f.state,m&&Jm(s,l,!0),s.child}function $g(i){var s=i.stateNode;s.pendingContext?Zm(i,s.pendingContext,s.pendingContext!==s.context):s.context&&Zm(i,s.context,!1),df(i,s.containerInfo)}function Kg(i,s,l,f,m){return $s(),sf(m),s.flags|=256,Dn(i,s,l,f),s.child}var bf={dehydrated:null,treeContext:null,retryLane:0};function Df(i){return{baseLanes:i,cachePool:null,transitions:null}}function Zg(i,s,l){var f=s.pendingProps,m=Xt.current,_=!1,T=(s.flags&128)!==0,I;if((I=T)||(I=i!==null&&i.memoizedState===null?!1:(m&2)!==0),I?(_=!0,s.flags&=-129):(i===null||i.memoizedState!==null)&&(m|=1),kt(Xt,m&1),i===null)return rf(s),i=s.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((s.mode&1)===0?s.lanes=1:i.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(T=f.children,i=f.fallback,_?(f=s.mode,_=s.child,T={mode:"hidden",children:T},(f&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=T):_=ru(T,f,0,null),i=ds(i,f,l,null),_.return=s,i.return=s,_.sibling=i,s.child=_,s.child.memoizedState=Df(l),s.memoizedState=bf,i):Lf(s,T));if(m=i.memoizedState,m!==null&&(I=m.dehydrated,I!==null))return GM(i,s,T,f,I,m,l);if(_){_=f.fallback,T=s.mode,m=i.child,I=m.sibling;var H={mode:"hidden",children:f.children};return(T&1)===0&&s.child!==m?(f=s.child,f.childLanes=0,f.pendingProps=H,s.deletions=null):(f=Fr(m,H),f.subtreeFlags=m.subtreeFlags&14680064),I!==null?_=Fr(I,_):(_=ds(_,T,l,null),_.flags|=2),_.return=s,f.return=s,f.sibling=_,s.child=f,f=_,_=s.child,T=i.child.memoizedState,T=T===null?Df(l):{baseLanes:T.baseLanes|l,cachePool:null,transitions:T.transitions},_.memoizedState=T,_.childLanes=i.childLanes&~l,s.memoizedState=bf,f}return _=i.child,i=_.sibling,f=Fr(_,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=l),f.return=s,f.sibling=null,i!==null&&(l=s.deletions,l===null?(s.deletions=[i],s.flags|=16):l.push(i)),s.child=f,s.memoizedState=null,f}function Lf(i,s){return s=ru({mode:"visible",children:s},i.mode,0,null),s.return=i,i.child=s}function Xl(i,s,l,f){return f!==null&&sf(f),Ks(s,i.child,null,l),i=Lf(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function GM(i,s,l,f,m,_,T){if(l)return s.flags&256?(s.flags&=-257,f=Af(Error(t(422))),Xl(i,s,T,f)):s.memoizedState!==null?(s.child=i.child,s.flags|=128,null):(_=f.fallback,m=s.mode,f=ru({mode:"visible",children:f.children},m,0,null),_=ds(_,m,T,null),_.flags|=2,f.return=s,_.return=s,f.sibling=_,s.child=f,(s.mode&1)!==0&&Ks(s,i.child,null,T),s.child.memoizedState=Df(T),s.memoizedState=bf,_);if((s.mode&1)===0)return Xl(i,s,T,null);if(m.data==="$!"){if(f=m.nextSibling&&m.nextSibling.dataset,f)var I=f.dgst;return f=I,_=Error(t(419)),f=Af(_,f,void 0),Xl(i,s,T,f)}if(I=(T&i.childLanes)!==0,Vn||I){if(f=dn,f!==null){switch(T&-T){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(f.suspendedLanes|T))!==0?0:m,m!==0&&m!==_.retryLane&&(_.retryLane=m,er(i,m),yi(f,i,m,-1))}return qf(),f=Af(Error(t(421))),Xl(i,s,T,f)}return m.data==="$?"?(s.flags|=128,s.child=i.child,s=nE.bind(null,i),m._reactRetry=s,null):(i=_.treeContext,Kn=wr(m.nextSibling),$n=s,Ht=!0,mi=null,i!==null&&(ri[si++]=Qi,ri[si++]=Ji,ri[si++]=is,Qi=i.id,Ji=i.overflow,is=s),s=Lf(s,f.children),s.flags|=4096,s)}function Qg(i,s,l){i.lanes|=s;var f=i.alternate;f!==null&&(f.lanes|=s),uf(i.return,s,l)}function If(i,s,l,f,m){var _=i.memoizedState;_===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:l,tailMode:m}:(_.isBackwards=s,_.rendering=null,_.renderingStartTime=0,_.last=f,_.tail=l,_.tailMode=m)}function Jg(i,s,l){var f=s.pendingProps,m=f.revealOrder,_=f.tail;if(Dn(i,s,f.children,l),f=Xt.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&Qg(i,l,s);else if(i.tag===19)Qg(i,l,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}f&=1}if(kt(Xt,f),(s.mode&1)===0)s.memoizedState=null;else switch(m){case"forwards":for(l=s.child,m=null;l!==null;)i=l.alternate,i!==null&&kl(i)===null&&(m=l),l=l.sibling;l=m,l===null?(m=s.child,s.child=null):(m=l.sibling,l.sibling=null),If(s,!1,m,l,_);break;case"backwards":for(l=null,m=s.child,s.child=null;m!==null;){if(i=m.alternate,i!==null&&kl(i)===null){s.child=m;break}i=m.sibling,m.sibling=l,l=m,m=i}If(s,!0,l,null,_);break;case"together":If(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function jl(i,s){(s.mode&1)===0&&i!==null&&(i.alternate=null,s.alternate=null,s.flags|=2)}function nr(i,s,l){if(i!==null&&(s.dependencies=i.dependencies),ls|=s.lanes,(l&s.childLanes)===0)return null;if(i!==null&&s.child!==i.child)throw Error(t(153));if(s.child!==null){for(i=s.child,l=Fr(i,i.pendingProps),s.child=l,l.return=s;i.sibling!==null;)i=i.sibling,l=l.sibling=Fr(i,i.pendingProps),l.return=s;l.sibling=null}return s.child}function WM(i,s,l){switch(s.tag){case 3:$g(s),$s();break;case 5:hg(s);break;case 1:Bn(s.type)&&Rl(s);break;case 4:df(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,m=s.memoizedProps.value;kt(Ul,f._currentValue),f._currentValue=m;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?(kt(Xt,Xt.current&1),s.flags|=128,null):(l&s.child.childLanes)!==0?Zg(i,s,l):(kt(Xt,Xt.current&1),i=nr(i,s,l),i!==null?i.sibling:null);kt(Xt,Xt.current&1);break;case 19:if(f=(l&s.childLanes)!==0,(i.flags&128)!==0){if(f)return Jg(i,s,l);s.flags|=128}if(m=s.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),kt(Xt,Xt.current),f)break;return null;case 22:case 23:return s.lanes=0,jg(i,s,l)}return nr(i,s,l)}var ev,Uf,tv,nv;ev=function(i,s){for(var l=s.child;l!==null;){if(l.tag===5||l.tag===6)i.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===s)break;for(;l.sibling===null;){if(l.return===null||l.return===s)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},Uf=function(){},tv=function(i,s,l,f){var m=i.memoizedProps;if(m!==f){i=s.stateNode,os(Ui.current);var _=null;switch(l){case"input":m=z(i,m),f=z(i,f),_=[];break;case"select":m=te({},m,{value:void 0}),f=te({},f,{value:void 0}),_=[];break;case"textarea":m=Wt(i,m),f=Wt(i,f),_=[];break;default:typeof m.onClick!="function"&&typeof f.onClick=="function"&&(i.onclick=wl)}et(l,f);var T;l=null;for(ne in m)if(!f.hasOwnProperty(ne)&&m.hasOwnProperty(ne)&&m[ne]!=null)if(ne==="style"){var I=m[ne];for(T in I)I.hasOwnProperty(T)&&(l||(l={}),l[T]="")}else ne!=="dangerouslySetInnerHTML"&&ne!=="children"&&ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&ne!=="autoFocus"&&(o.hasOwnProperty(ne)?_||(_=[]):(_=_||[]).push(ne,null));for(ne in f){var H=f[ne];if(I=m!=null?m[ne]:void 0,f.hasOwnProperty(ne)&&H!==I&&(H!=null||I!=null))if(ne==="style")if(I){for(T in I)!I.hasOwnProperty(T)||H&&H.hasOwnProperty(T)||(l||(l={}),l[T]="");for(T in H)H.hasOwnProperty(T)&&I[T]!==H[T]&&(l||(l={}),l[T]=H[T])}else l||(_||(_=[]),_.push(ne,l)),l=H;else ne==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,I=I?I.__html:void 0,H!=null&&I!==H&&(_=_||[]).push(ne,H)):ne==="children"?typeof H!="string"&&typeof H!="number"||(_=_||[]).push(ne,""+H):ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&(o.hasOwnProperty(ne)?(H!=null&&ne==="onScroll"&&Bt("scroll",i),_||I===H||(_=[])):(_=_||[]).push(ne,H))}l&&(_=_||[]).push("style",l);var ne=_;(s.updateQueue=ne)&&(s.flags|=4)}},nv=function(i,s,l,f){l!==f&&(s.flags|=4)};function _a(i,s){if(!Ht)switch(i.tailMode){case"hidden":s=i.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i.tail=null:l.sibling=null;break;case"collapsed":l=i.tail;for(var f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:f.sibling=null}}function wn(i){var s=i.alternate!==null&&i.alternate.child===i.child,l=0,f=0;if(s)for(var m=i.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags&14680064,f|=m.flags&14680064,m.return=i,m=m.sibling;else for(m=i.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags,f|=m.flags,m.return=i,m=m.sibling;return i.subtreeFlags|=f,i.childLanes=l,s}function XM(i,s,l){var f=s.pendingProps;switch(tf(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(s),null;case 1:return Bn(s.type)&&Cl(),wn(s),null;case 3:return f=s.stateNode,Js(),Vt(kn),Vt(En),mf(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(i===null||i.child===null)&&(Ll(s)?s.flags|=4:i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,mi!==null&&(Xf(mi),mi=null))),Uf(i,s),wn(s),null;case 5:hf(s);var m=os(ha.current);if(l=s.type,i!==null&&s.stateNode!=null)tv(i,s,l,f,m),i.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(t(166));return wn(s),null}if(i=os(Ui.current),Ll(s)){f=s.stateNode,l=s.type;var _=s.memoizedProps;switch(f[Ii]=s,f[la]=_,i=(s.mode&1)!==0,l){case"dialog":Bt("cancel",f),Bt("close",f);break;case"iframe":case"object":case"embed":Bt("load",f);break;case"video":case"audio":for(m=0;m<sa.length;m++)Bt(sa[m],f);break;case"source":Bt("error",f);break;case"img":case"image":case"link":Bt("error",f),Bt("load",f);break;case"details":Bt("toggle",f);break;case"input":an(f,_),Bt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!_.multiple},Bt("invalid",f);break;case"textarea":L(f,_),Bt("invalid",f)}et(l,_),m=null;for(var T in _)if(_.hasOwnProperty(T)){var I=_[T];T==="children"?typeof I=="string"?f.textContent!==I&&(_.suppressHydrationWarning!==!0&&Tl(f.textContent,I,i),m=["children",I]):typeof I=="number"&&f.textContent!==""+I&&(_.suppressHydrationWarning!==!0&&Tl(f.textContent,I,i),m=["children",""+I]):o.hasOwnProperty(T)&&I!=null&&T==="onScroll"&&Bt("scroll",f)}switch(l){case"input":bt(f),Ye(f,_,!0);break;case"textarea":bt(f),Z(f);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(f.onclick=wl)}f=m,s.updateQueue=f,f!==null&&(s.flags|=4)}else{T=m.nodeType===9?m:m.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=fe(l)),i==="http://www.w3.org/1999/xhtml"?l==="script"?(i=T.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof f.is=="string"?i=T.createElement(l,{is:f.is}):(i=T.createElement(l),l==="select"&&(T=i,f.multiple?T.multiple=!0:f.size&&(T.size=f.size))):i=T.createElementNS(i,l),i[Ii]=s,i[la]=f,ev(i,s,!1,!1),s.stateNode=i;e:{switch(T=Ce(l,f),l){case"dialog":Bt("cancel",i),Bt("close",i),m=f;break;case"iframe":case"object":case"embed":Bt("load",i),m=f;break;case"video":case"audio":for(m=0;m<sa.length;m++)Bt(sa[m],i);m=f;break;case"source":Bt("error",i),m=f;break;case"img":case"image":case"link":Bt("error",i),Bt("load",i),m=f;break;case"details":Bt("toggle",i),m=f;break;case"input":an(i,f),m=z(i,f),Bt("invalid",i);break;case"option":m=f;break;case"select":i._wrapperState={wasMultiple:!!f.multiple},m=te({},f,{value:void 0}),Bt("invalid",i);break;case"textarea":L(i,f),m=Wt(i,f),Bt("invalid",i);break;default:m=f}et(l,m),I=m;for(_ in I)if(I.hasOwnProperty(_)){var H=I[_];_==="style"?Ue(i,H):_==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&$e(i,H)):_==="children"?typeof H=="string"?(l!=="textarea"||H!=="")&&Ae(i,H):typeof H=="number"&&Ae(i,""+H):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?H!=null&&_==="onScroll"&&Bt("scroll",i):H!=null&&P(i,_,H,T))}switch(l){case"input":bt(i),Ye(i,f,!1);break;case"textarea":bt(i),Z(i);break;case"option":f.value!=null&&i.setAttribute("value",""+we(f.value));break;case"select":i.multiple=!!f.multiple,_=f.value,_!=null?at(i,!!f.multiple,_,!1):f.defaultValue!=null&&at(i,!!f.multiple,f.defaultValue,!0);break;default:typeof m.onClick=="function"&&(i.onclick=wl)}switch(l){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return wn(s),null;case 6:if(i&&s.stateNode!=null)nv(i,s,i.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(t(166));if(l=os(ha.current),os(Ui.current),Ll(s)){if(f=s.stateNode,l=s.memoizedProps,f[Ii]=s,(_=f.nodeValue!==l)&&(i=$n,i!==null))switch(i.tag){case 3:Tl(f.nodeValue,l,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&Tl(f.nodeValue,l,(i.mode&1)!==0)}_&&(s.flags|=4)}else f=(l.nodeType===9?l:l.ownerDocument).createTextNode(f),f[Ii]=s,s.stateNode=f}return wn(s),null;case 13:if(Vt(Xt),f=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(Ht&&Kn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)sg(),$s(),s.flags|=98560,_=!1;else if(_=Ll(s),f!==null&&f.dehydrated!==null){if(i===null){if(!_)throw Error(t(318));if(_=s.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Ii]=s}else $s(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;wn(s),_=!1}else mi!==null&&(Xf(mi),mi=null),_=!0;if(!_)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=l,s):(f=f!==null,f!==(i!==null&&i.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(i===null||(Xt.current&1)!==0?nn===0&&(nn=3):qf())),s.updateQueue!==null&&(s.flags|=4),wn(s),null);case 4:return Js(),Uf(i,s),i===null&&oa(s.stateNode.containerInfo),wn(s),null;case 10:return lf(s.type._context),wn(s),null;case 17:return Bn(s.type)&&Cl(),wn(s),null;case 19:if(Vt(Xt),_=s.memoizedState,_===null)return wn(s),null;if(f=(s.flags&128)!==0,T=_.rendering,T===null)if(f)_a(_,!1);else{if(nn!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(T=kl(i),T!==null){for(s.flags|=128,_a(_,!1),f=T.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=l,l=s.child;l!==null;)_=l,i=f,_.flags&=14680066,T=_.alternate,T===null?(_.childLanes=0,_.lanes=i,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=T.childLanes,_.lanes=T.lanes,_.child=T.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=T.memoizedProps,_.memoizedState=T.memoizedState,_.updateQueue=T.updateQueue,_.type=T.type,i=T.dependencies,_.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),l=l.sibling;return kt(Xt,Xt.current&1|2),s.child}i=i.sibling}_.tail!==null&&q()>io&&(s.flags|=128,f=!0,_a(_,!1),s.lanes=4194304)}else{if(!f)if(i=kl(T),i!==null){if(s.flags|=128,f=!0,l=i.updateQueue,l!==null&&(s.updateQueue=l,s.flags|=4),_a(_,!0),_.tail===null&&_.tailMode==="hidden"&&!T.alternate&&!Ht)return wn(s),null}else 2*q()-_.renderingStartTime>io&&l!==1073741824&&(s.flags|=128,f=!0,_a(_,!1),s.lanes=4194304);_.isBackwards?(T.sibling=s.child,s.child=T):(l=_.last,l!==null?l.sibling=T:s.child=T,_.last=T)}return _.tail!==null?(s=_.tail,_.rendering=s,_.tail=s.sibling,_.renderingStartTime=q(),s.sibling=null,l=Xt.current,kt(Xt,f?l&1|2:l&1),s):(wn(s),null);case 22:case 23:return Yf(),f=s.memoizedState!==null,i!==null&&i.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(Zn&1073741824)!==0&&(wn(s),s.subtreeFlags&6&&(s.flags|=8192)):wn(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function jM(i,s){switch(tf(s),s.tag){case 1:return Bn(s.type)&&Cl(),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return Js(),Vt(kn),Vt(En),mf(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 5:return hf(s),null;case 13:if(Vt(Xt),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(t(340));$s()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return Vt(Xt),null;case 4:return Js(),null;case 10:return lf(s.type._context),null;case 22:case 23:return Yf(),null;case 24:return null;default:return null}}var Yl=!1,An=!1,YM=typeof WeakSet=="function"?WeakSet:Set,ke=null;function to(i,s){var l=i.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(f){Yt(i,s,f)}else l.current=null}function Nf(i,s,l){try{l()}catch(f){Yt(i,s,f)}}var iv=!1;function qM(i,s){if(jc=hl,i=Nm(),kc(i)){if("selectionStart"in i)var l={start:i.selectionStart,end:i.selectionEnd};else e:{l=(l=i.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var m=f.anchorOffset,_=f.focusNode;f=f.focusOffset;try{l.nodeType,_.nodeType}catch{l=null;break e}var T=0,I=-1,H=-1,ne=0,_e=0,xe=i,me=null;t:for(;;){for(var Ie;xe!==l||m!==0&&xe.nodeType!==3||(I=T+m),xe!==_||f!==0&&xe.nodeType!==3||(H=T+f),xe.nodeType===3&&(T+=xe.nodeValue.length),(Ie=xe.firstChild)!==null;)me=xe,xe=Ie;for(;;){if(xe===i)break t;if(me===l&&++ne===m&&(I=T),me===_&&++_e===f&&(H=T),(Ie=xe.nextSibling)!==null)break;xe=me,me=xe.parentNode}xe=Ie}l=I===-1||H===-1?null:{start:I,end:H}}else l=null}l=l||{start:0,end:0}}else l=null;for(Yc={focusedElem:i,selectionRange:l},hl=!1,ke=s;ke!==null;)if(s=ke,i=s.child,(s.subtreeFlags&1028)!==0&&i!==null)i.return=s,ke=i;else for(;ke!==null;){s=ke;try{var Ge=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(Ge!==null){var Xe=Ge.memoizedProps,Zt=Ge.memoizedState,Y=s.stateNode,W=Y.getSnapshotBeforeUpdate(s.elementType===s.type?Xe:gi(s.type,Xe),Zt);Y.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var $=s.stateNode.containerInfo;$.nodeType===1?$.textContent="":$.nodeType===9&&$.documentElement&&$.removeChild($.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ee){Yt(s,s.return,Ee)}if(i=s.sibling,i!==null){i.return=s.return,ke=i;break}ke=s.return}return Ge=iv,iv=!1,Ge}function ya(i,s,l){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var m=f=f.next;do{if((m.tag&i)===i){var _=m.destroy;m.destroy=void 0,_!==void 0&&Nf(s,l,_)}m=m.next}while(m!==f)}}function ql(i,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var l=s=s.next;do{if((l.tag&i)===i){var f=l.create;l.destroy=f()}l=l.next}while(l!==s)}}function Ff(i){var s=i.ref;if(s!==null){var l=i.stateNode;switch(i.tag){case 5:i=l;break;default:i=l}typeof s=="function"?s(i):s.current=i}}function rv(i){var s=i.alternate;s!==null&&(i.alternate=null,rv(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&(delete s[Ii],delete s[la],delete s[Zc],delete s[bM],delete s[DM])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function sv(i){return i.tag===5||i.tag===3||i.tag===4}function ov(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||sv(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function Of(i,s,l){var f=i.tag;if(f===5||f===6)i=i.stateNode,s?l.nodeType===8?l.parentNode.insertBefore(i,s):l.insertBefore(i,s):(l.nodeType===8?(s=l.parentNode,s.insertBefore(i,l)):(s=l,s.appendChild(i)),l=l._reactRootContainer,l!=null||s.onclick!==null||(s.onclick=wl));else if(f!==4&&(i=i.child,i!==null))for(Of(i,s,l),i=i.sibling;i!==null;)Of(i,s,l),i=i.sibling}function kf(i,s,l){var f=i.tag;if(f===5||f===6)i=i.stateNode,s?l.insertBefore(i,s):l.appendChild(i);else if(f!==4&&(i=i.child,i!==null))for(kf(i,s,l),i=i.sibling;i!==null;)kf(i,s,l),i=i.sibling}var _n=null,vi=!1;function Dr(i,s,l){for(l=l.child;l!==null;)av(i,s,l),l=l.sibling}function av(i,s,l){if(He&&typeof He.onCommitFiberUnmount=="function")try{He.onCommitFiberUnmount(rt,l)}catch{}switch(l.tag){case 5:An||to(l,s);case 6:var f=_n,m=vi;_n=null,Dr(i,s,l),_n=f,vi=m,_n!==null&&(vi?(i=_n,l=l.stateNode,i.nodeType===8?i.parentNode.removeChild(l):i.removeChild(l)):_n.removeChild(l.stateNode));break;case 18:_n!==null&&(vi?(i=_n,l=l.stateNode,i.nodeType===8?Kc(i.parentNode,l):i.nodeType===1&&Kc(i,l),Zo(i)):Kc(_n,l.stateNode));break;case 4:f=_n,m=vi,_n=l.stateNode.containerInfo,vi=!0,Dr(i,s,l),_n=f,vi=m;break;case 0:case 11:case 14:case 15:if(!An&&(f=l.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){m=f=f.next;do{var _=m,T=_.destroy;_=_.tag,T!==void 0&&((_&2)!==0||(_&4)!==0)&&Nf(l,s,T),m=m.next}while(m!==f)}Dr(i,s,l);break;case 1:if(!An&&(to(l,s),f=l.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=l.memoizedProps,f.state=l.memoizedState,f.componentWillUnmount()}catch(I){Yt(l,s,I)}Dr(i,s,l);break;case 21:Dr(i,s,l);break;case 22:l.mode&1?(An=(f=An)||l.memoizedState!==null,Dr(i,s,l),An=f):Dr(i,s,l);break;default:Dr(i,s,l)}}function lv(i){var s=i.updateQueue;if(s!==null){i.updateQueue=null;var l=i.stateNode;l===null&&(l=i.stateNode=new YM),s.forEach(function(f){var m=iE.bind(null,i,f);l.has(f)||(l.add(f),f.then(m,m))})}}function _i(i,s){var l=s.deletions;if(l!==null)for(var f=0;f<l.length;f++){var m=l[f];try{var _=i,T=s,I=T;e:for(;I!==null;){switch(I.tag){case 5:_n=I.stateNode,vi=!1;break e;case 3:_n=I.stateNode.containerInfo,vi=!0;break e;case 4:_n=I.stateNode.containerInfo,vi=!0;break e}I=I.return}if(_n===null)throw Error(t(160));av(_,T,m),_n=null,vi=!1;var H=m.alternate;H!==null&&(H.return=null),m.return=null}catch(ne){Yt(m,s,ne)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)uv(s,i),s=s.sibling}function uv(i,s){var l=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(_i(s,i),Fi(i),f&4){try{ya(3,i,i.return),ql(3,i)}catch(Xe){Yt(i,i.return,Xe)}try{ya(5,i,i.return)}catch(Xe){Yt(i,i.return,Xe)}}break;case 1:_i(s,i),Fi(i),f&512&&l!==null&&to(l,l.return);break;case 5:if(_i(s,i),Fi(i),f&512&&l!==null&&to(l,l.return),i.flags&32){var m=i.stateNode;try{Ae(m,"")}catch(Xe){Yt(i,i.return,Xe)}}if(f&4&&(m=i.stateNode,m!=null)){var _=i.memoizedProps,T=l!==null?l.memoizedProps:_,I=i.type,H=i.updateQueue;if(i.updateQueue=null,H!==null)try{I==="input"&&_.type==="radio"&&_.name!=null&&xt(m,_),Ce(I,T);var ne=Ce(I,_);for(T=0;T<H.length;T+=2){var _e=H[T],xe=H[T+1];_e==="style"?Ue(m,xe):_e==="dangerouslySetInnerHTML"?$e(m,xe):_e==="children"?Ae(m,xe):P(m,_e,xe,ne)}switch(I){case"input":Rt(m,_);break;case"textarea":w(m,_);break;case"select":var me=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!_.multiple;var Ie=_.value;Ie!=null?at(m,!!_.multiple,Ie,!1):me!==!!_.multiple&&(_.defaultValue!=null?at(m,!!_.multiple,_.defaultValue,!0):at(m,!!_.multiple,_.multiple?[]:"",!1))}m[la]=_}catch(Xe){Yt(i,i.return,Xe)}}break;case 6:if(_i(s,i),Fi(i),f&4){if(i.stateNode===null)throw Error(t(162));m=i.stateNode,_=i.memoizedProps;try{m.nodeValue=_}catch(Xe){Yt(i,i.return,Xe)}}break;case 3:if(_i(s,i),Fi(i),f&4&&l!==null&&l.memoizedState.isDehydrated)try{Zo(s.containerInfo)}catch(Xe){Yt(i,i.return,Xe)}break;case 4:_i(s,i),Fi(i);break;case 13:_i(s,i),Fi(i),m=i.child,m.flags&8192&&(_=m.memoizedState!==null,m.stateNode.isHidden=_,!_||m.alternate!==null&&m.alternate.memoizedState!==null||(zf=q())),f&4&&lv(i);break;case 22:if(_e=l!==null&&l.memoizedState!==null,i.mode&1?(An=(ne=An)||_e,_i(s,i),An=ne):_i(s,i),Fi(i),f&8192){if(ne=i.memoizedState!==null,(i.stateNode.isHidden=ne)&&!_e&&(i.mode&1)!==0)for(ke=i,_e=i.child;_e!==null;){for(xe=ke=_e;ke!==null;){switch(me=ke,Ie=me.child,me.tag){case 0:case 11:case 14:case 15:ya(4,me,me.return);break;case 1:to(me,me.return);var Ge=me.stateNode;if(typeof Ge.componentWillUnmount=="function"){f=me,l=me.return;try{s=f,Ge.props=s.memoizedProps,Ge.state=s.memoizedState,Ge.componentWillUnmount()}catch(Xe){Yt(f,l,Xe)}}break;case 5:to(me,me.return);break;case 22:if(me.memoizedState!==null){dv(xe);continue}}Ie!==null?(Ie.return=me,ke=Ie):dv(xe)}_e=_e.sibling}e:for(_e=null,xe=i;;){if(xe.tag===5){if(_e===null){_e=xe;try{m=xe.stateNode,ne?(_=m.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(I=xe.stateNode,H=xe.memoizedProps.style,T=H!=null&&H.hasOwnProperty("display")?H.display:null,I.style.display=ve("display",T))}catch(Xe){Yt(i,i.return,Xe)}}}else if(xe.tag===6){if(_e===null)try{xe.stateNode.nodeValue=ne?"":xe.memoizedProps}catch(Xe){Yt(i,i.return,Xe)}}else if((xe.tag!==22&&xe.tag!==23||xe.memoizedState===null||xe===i)&&xe.child!==null){xe.child.return=xe,xe=xe.child;continue}if(xe===i)break e;for(;xe.sibling===null;){if(xe.return===null||xe.return===i)break e;_e===xe&&(_e=null),xe=xe.return}_e===xe&&(_e=null),xe.sibling.return=xe.return,xe=xe.sibling}}break;case 19:_i(s,i),Fi(i),f&4&&lv(i);break;case 21:break;default:_i(s,i),Fi(i)}}function Fi(i){var s=i.flags;if(s&2){try{e:{for(var l=i.return;l!==null;){if(sv(l)){var f=l;break e}l=l.return}throw Error(t(160))}switch(f.tag){case 5:var m=f.stateNode;f.flags&32&&(Ae(m,""),f.flags&=-33);var _=ov(i);kf(i,_,m);break;case 3:case 4:var T=f.stateNode.containerInfo,I=ov(i);Of(i,I,T);break;default:throw Error(t(161))}}catch(H){Yt(i,i.return,H)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function $M(i,s,l){ke=i,cv(i)}function cv(i,s,l){for(var f=(i.mode&1)!==0;ke!==null;){var m=ke,_=m.child;if(m.tag===22&&f){var T=m.memoizedState!==null||Yl;if(!T){var I=m.alternate,H=I!==null&&I.memoizedState!==null||An;I=Yl;var ne=An;if(Yl=T,(An=H)&&!ne)for(ke=m;ke!==null;)T=ke,H=T.child,T.tag===22&&T.memoizedState!==null?hv(m):H!==null?(H.return=T,ke=H):hv(m);for(;_!==null;)ke=_,cv(_),_=_.sibling;ke=m,Yl=I,An=ne}fv(i)}else(m.subtreeFlags&8772)!==0&&_!==null?(_.return=m,ke=_):fv(i)}}function fv(i){for(;ke!==null;){var s=ke;if((s.flags&8772)!==0){var l=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:An||ql(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!An)if(l===null)f.componentDidMount();else{var m=s.elementType===s.type?l.memoizedProps:gi(s.type,l.memoizedProps);f.componentDidUpdate(m,l.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var _=s.updateQueue;_!==null&&dg(s,_,f);break;case 3:var T=s.updateQueue;if(T!==null){if(l=null,s.child!==null)switch(s.child.tag){case 5:l=s.child.stateNode;break;case 1:l=s.child.stateNode}dg(s,T,l)}break;case 5:var I=s.stateNode;if(l===null&&s.flags&4){l=I;var H=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&l.focus();break;case"img":H.src&&(l.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var ne=s.alternate;if(ne!==null){var _e=ne.memoizedState;if(_e!==null){var xe=_e.dehydrated;xe!==null&&Zo(xe)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}An||s.flags&512&&Ff(s)}catch(me){Yt(s,s.return,me)}}if(s===i){ke=null;break}if(l=s.sibling,l!==null){l.return=s.return,ke=l;break}ke=s.return}}function dv(i){for(;ke!==null;){var s=ke;if(s===i){ke=null;break}var l=s.sibling;if(l!==null){l.return=s.return,ke=l;break}ke=s.return}}function hv(i){for(;ke!==null;){var s=ke;try{switch(s.tag){case 0:case 11:case 15:var l=s.return;try{ql(4,s)}catch(H){Yt(s,l,H)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var m=s.return;try{f.componentDidMount()}catch(H){Yt(s,m,H)}}var _=s.return;try{Ff(s)}catch(H){Yt(s,_,H)}break;case 5:var T=s.return;try{Ff(s)}catch(H){Yt(s,T,H)}}}catch(H){Yt(s,s.return,H)}if(s===i){ke=null;break}var I=s.sibling;if(I!==null){I.return=s.return,ke=I;break}ke=s.return}}var KM=Math.ceil,$l=A.ReactCurrentDispatcher,Bf=A.ReactCurrentOwner,li=A.ReactCurrentBatchConfig,Tt=0,dn=null,Qt=null,yn=0,Zn=0,no=Ar(0),nn=0,xa=null,ls=0,Kl=0,Vf=0,Sa=null,zn=null,zf=0,io=1/0,ir=null,Zl=!1,Hf=null,Lr=null,Ql=!1,Ir=null,Jl=0,Ma=0,Gf=null,eu=-1,tu=0;function Ln(){return(Tt&6)!==0?q():eu!==-1?eu:eu=q()}function Ur(i){return(i.mode&1)===0?1:(Tt&2)!==0&&yn!==0?yn&-yn:IM.transition!==null?(tu===0&&(tu=Nt()),tu):(i=Et,i!==0||(i=window.event,i=i===void 0?16:mm(i.type)),i)}function yi(i,s,l,f){if(50<Ma)throw Ma=0,Gf=null,Error(t(185));un(i,l,f),((Tt&2)===0||i!==dn)&&(i===dn&&((Tt&2)===0&&(Kl|=l),nn===4&&Nr(i,yn)),Hn(i,f),l===1&&Tt===0&&(s.mode&1)===0&&(io=q()+500,Pl&&Rr()))}function Hn(i,s){var l=i.callbackNode;bn(i,s);var f=ln(i,i===dn?yn:0);if(f===0)l!==null&&R(l),i.callbackNode=null,i.callbackPriority=0;else if(s=f&-f,i.callbackPriority!==s){if(l!=null&&R(l),s===1)i.tag===0?LM(mv.bind(null,i)):eg(mv.bind(null,i)),RM(function(){(Tt&6)===0&&Rr()}),l=null;else{switch(Li(f)){case 1:l=Me;break;case 4:l=be;break;case 16:l=Oe;break;case 536870912:l=st;break;default:l=Oe}l=Ev(l,pv.bind(null,i))}i.callbackPriority=s,i.callbackNode=l}}function pv(i,s){if(eu=-1,tu=0,(Tt&6)!==0)throw Error(t(327));var l=i.callbackNode;if(ro()&&i.callbackNode!==l)return null;var f=ln(i,i===dn?yn:0);if(f===0)return null;if((f&30)!==0||(f&i.expiredLanes)!==0||s)s=nu(i,f);else{s=f;var m=Tt;Tt|=2;var _=vv();(dn!==i||yn!==s)&&(ir=null,io=q()+500,cs(i,s));do try{JM();break}catch(I){gv(i,I)}while(!0);af(),$l.current=_,Tt=m,Qt!==null?s=0:(dn=null,yn=0,s=nn)}if(s!==0){if(s===2&&(m=$i(i),m!==0&&(f=m,s=Wf(i,m))),s===1)throw l=xa,cs(i,0),Nr(i,f),Hn(i,q()),l;if(s===6)Nr(i,f);else{if(m=i.current.alternate,(f&30)===0&&!ZM(m)&&(s=nu(i,f),s===2&&(_=$i(i),_!==0&&(f=_,s=Wf(i,_))),s===1))throw l=xa,cs(i,0),Nr(i,f),Hn(i,q()),l;switch(i.finishedWork=m,i.finishedLanes=f,s){case 0:case 1:throw Error(t(345));case 2:fs(i,zn,ir);break;case 3:if(Nr(i,f),(f&130023424)===f&&(s=zf+500-q(),10<s)){if(ln(i,0)!==0)break;if(m=i.suspendedLanes,(m&f)!==f){Ln(),i.pingedLanes|=i.suspendedLanes&m;break}i.timeoutHandle=$c(fs.bind(null,i,zn,ir),s);break}fs(i,zn,ir);break;case 4:if(Nr(i,f),(f&4194240)===f)break;for(s=i.eventTimes,m=-1;0<f;){var T=31-ft(f);_=1<<T,T=s[T],T>m&&(m=T),f&=~_}if(f=m,f=q()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*KM(f/1960))-f,10<f){i.timeoutHandle=$c(fs.bind(null,i,zn,ir),f);break}fs(i,zn,ir);break;case 5:fs(i,zn,ir);break;default:throw Error(t(329))}}}return Hn(i,q()),i.callbackNode===l?pv.bind(null,i):null}function Wf(i,s){var l=Sa;return i.current.memoizedState.isDehydrated&&(cs(i,s).flags|=256),i=nu(i,s),i!==2&&(s=zn,zn=l,s!==null&&Xf(s)),i}function Xf(i){zn===null?zn=i:zn.push.apply(zn,i)}function ZM(i){for(var s=i;;){if(s.flags&16384){var l=s.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var f=0;f<l.length;f++){var m=l[f],_=m.getSnapshot;m=m.value;try{if(!pi(_(),m))return!1}catch{return!1}}}if(l=s.child,s.subtreeFlags&16384&&l!==null)l.return=s,s=l;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Nr(i,s){for(s&=~Vf,s&=~Kl,i.suspendedLanes|=s,i.pingedLanes&=~s,i=i.expirationTimes;0<s;){var l=31-ft(s),f=1<<l;i[l]=-1,s&=~f}}function mv(i){if((Tt&6)!==0)throw Error(t(327));ro();var s=ln(i,0);if((s&1)===0)return Hn(i,q()),null;var l=nu(i,s);if(i.tag!==0&&l===2){var f=$i(i);f!==0&&(s=f,l=Wf(i,f))}if(l===1)throw l=xa,cs(i,0),Nr(i,s),Hn(i,q()),l;if(l===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=s,fs(i,zn,ir),Hn(i,q()),null}function jf(i,s){var l=Tt;Tt|=1;try{return i(s)}finally{Tt=l,Tt===0&&(io=q()+500,Pl&&Rr())}}function us(i){Ir!==null&&Ir.tag===0&&(Tt&6)===0&&ro();var s=Tt;Tt|=1;var l=li.transition,f=Et;try{if(li.transition=null,Et=1,i)return i()}finally{Et=f,li.transition=l,Tt=s,(Tt&6)===0&&Rr()}}function Yf(){Zn=no.current,Vt(no)}function cs(i,s){i.finishedWork=null,i.finishedLanes=0;var l=i.timeoutHandle;if(l!==-1&&(i.timeoutHandle=-1,CM(l)),Qt!==null)for(l=Qt.return;l!==null;){var f=l;switch(tf(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&Cl();break;case 3:Js(),Vt(kn),Vt(En),mf();break;case 5:hf(f);break;case 4:Js();break;case 13:Vt(Xt);break;case 19:Vt(Xt);break;case 10:lf(f.type._context);break;case 22:case 23:Yf()}l=l.return}if(dn=i,Qt=i=Fr(i.current,null),yn=Zn=s,nn=0,xa=null,Vf=Kl=ls=0,zn=Sa=null,ss!==null){for(s=0;s<ss.length;s++)if(l=ss[s],f=l.interleaved,f!==null){l.interleaved=null;var m=f.next,_=l.pending;if(_!==null){var T=_.next;_.next=m,f.next=T}l.pending=f}ss=null}return i}function gv(i,s){do{var l=Qt;try{if(af(),Bl.current=Gl,Vl){for(var f=jt.memoizedState;f!==null;){var m=f.queue;m!==null&&(m.pending=null),f=f.next}Vl=!1}if(as=0,fn=tn=jt=null,pa=!1,ma=0,Bf.current=null,l===null||l.return===null){nn=1,xa=s,Qt=null;break}e:{var _=i,T=l.return,I=l,H=s;if(s=yn,I.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var ne=H,_e=I,xe=_e.tag;if((_e.mode&1)===0&&(xe===0||xe===11||xe===15)){var me=_e.alternate;me?(_e.updateQueue=me.updateQueue,_e.memoizedState=me.memoizedState,_e.lanes=me.lanes):(_e.updateQueue=null,_e.memoizedState=null)}var Ie=zg(T);if(Ie!==null){Ie.flags&=-257,Hg(Ie,T,I,_,s),Ie.mode&1&&Vg(_,ne,s),s=Ie,H=ne;var Ge=s.updateQueue;if(Ge===null){var Xe=new Set;Xe.add(H),s.updateQueue=Xe}else Ge.add(H);break e}else{if((s&1)===0){Vg(_,ne,s),qf();break e}H=Error(t(426))}}else if(Ht&&I.mode&1){var Zt=zg(T);if(Zt!==null){(Zt.flags&65536)===0&&(Zt.flags|=256),Hg(Zt,T,I,_,s),sf(eo(H,I));break e}}_=H=eo(H,I),nn!==4&&(nn=2),Sa===null?Sa=[_]:Sa.push(_),_=T;do{switch(_.tag){case 3:_.flags|=65536,s&=-s,_.lanes|=s;var Y=kg(_,H,s);fg(_,Y);break e;case 1:I=H;var W=_.type,$=_.stateNode;if((_.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||$!==null&&typeof $.componentDidCatch=="function"&&(Lr===null||!Lr.has($)))){_.flags|=65536,s&=-s,_.lanes|=s;var Ee=Bg(_,I,s);fg(_,Ee);break e}}_=_.return}while(_!==null)}yv(l)}catch(qe){s=qe,Qt===l&&l!==null&&(Qt=l=l.return);continue}break}while(!0)}function vv(){var i=$l.current;return $l.current=Gl,i===null?Gl:i}function qf(){(nn===0||nn===3||nn===2)&&(nn=4),dn===null||(ls&268435455)===0&&(Kl&268435455)===0||Nr(dn,yn)}function nu(i,s){var l=Tt;Tt|=2;var f=vv();(dn!==i||yn!==s)&&(ir=null,cs(i,s));do try{QM();break}catch(m){gv(i,m)}while(!0);if(af(),Tt=l,$l.current=f,Qt!==null)throw Error(t(261));return dn=null,yn=0,nn}function QM(){for(;Qt!==null;)_v(Qt)}function JM(){for(;Qt!==null&&!X();)_v(Qt)}function _v(i){var s=Mv(i.alternate,i,Zn);i.memoizedProps=i.pendingProps,s===null?yv(i):Qt=s,Bf.current=null}function yv(i){var s=i;do{var l=s.alternate;if(i=s.return,(s.flags&32768)===0){if(l=XM(l,s,Zn),l!==null){Qt=l;return}}else{if(l=jM(l,s),l!==null){l.flags&=32767,Qt=l;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{nn=6,Qt=null;return}}if(s=s.sibling,s!==null){Qt=s;return}Qt=s=i}while(s!==null);nn===0&&(nn=5)}function fs(i,s,l){var f=Et,m=li.transition;try{li.transition=null,Et=1,eE(i,s,l,f)}finally{li.transition=m,Et=f}return null}function eE(i,s,l,f){do ro();while(Ir!==null);if((Tt&6)!==0)throw Error(t(327));l=i.finishedWork;var m=i.finishedLanes;if(l===null)return null;if(i.finishedWork=null,i.finishedLanes=0,l===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var _=l.lanes|l.childLanes;if(vn(i,_),i===dn&&(Qt=dn=null,yn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Ql||(Ql=!0,Ev(Oe,function(){return ro(),null})),_=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||_){_=li.transition,li.transition=null;var T=Et;Et=1;var I=Tt;Tt|=4,Bf.current=null,qM(i,l),uv(l,i),xM(Yc),hl=!!jc,Yc=jc=null,i.current=l,$M(l),ie(),Tt=I,Et=T,li.transition=_}else i.current=l;if(Ql&&(Ql=!1,Ir=i,Jl=m),_=i.pendingLanes,_===0&&(Lr=null),ht(l.stateNode),Hn(i,q()),s!==null)for(f=i.onRecoverableError,l=0;l<s.length;l++)m=s[l],f(m.value,{componentStack:m.stack,digest:m.digest});if(Zl)throw Zl=!1,i=Hf,Hf=null,i;return(Jl&1)!==0&&i.tag!==0&&ro(),_=i.pendingLanes,(_&1)!==0?i===Gf?Ma++:(Ma=0,Gf=i):Ma=0,Rr(),null}function ro(){if(Ir!==null){var i=Li(Jl),s=li.transition,l=Et;try{if(li.transition=null,Et=16>i?16:i,Ir===null)var f=!1;else{if(i=Ir,Ir=null,Jl=0,(Tt&6)!==0)throw Error(t(331));var m=Tt;for(Tt|=4,ke=i.current;ke!==null;){var _=ke,T=_.child;if((ke.flags&16)!==0){var I=_.deletions;if(I!==null){for(var H=0;H<I.length;H++){var ne=I[H];for(ke=ne;ke!==null;){var _e=ke;switch(_e.tag){case 0:case 11:case 15:ya(8,_e,_)}var xe=_e.child;if(xe!==null)xe.return=_e,ke=xe;else for(;ke!==null;){_e=ke;var me=_e.sibling,Ie=_e.return;if(rv(_e),_e===ne){ke=null;break}if(me!==null){me.return=Ie,ke=me;break}ke=Ie}}}var Ge=_.alternate;if(Ge!==null){var Xe=Ge.child;if(Xe!==null){Ge.child=null;do{var Zt=Xe.sibling;Xe.sibling=null,Xe=Zt}while(Xe!==null)}}ke=_}}if((_.subtreeFlags&2064)!==0&&T!==null)T.return=_,ke=T;else e:for(;ke!==null;){if(_=ke,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:ya(9,_,_.return)}var Y=_.sibling;if(Y!==null){Y.return=_.return,ke=Y;break e}ke=_.return}}var W=i.current;for(ke=W;ke!==null;){T=ke;var $=T.child;if((T.subtreeFlags&2064)!==0&&$!==null)$.return=T,ke=$;else e:for(T=W;ke!==null;){if(I=ke,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:ql(9,I)}}catch(qe){Yt(I,I.return,qe)}if(I===T){ke=null;break e}var Ee=I.sibling;if(Ee!==null){Ee.return=I.return,ke=Ee;break e}ke=I.return}}if(Tt=m,Rr(),He&&typeof He.onPostCommitFiberRoot=="function")try{He.onPostCommitFiberRoot(rt,i)}catch{}f=!0}return f}finally{Et=l,li.transition=s}}return!1}function xv(i,s,l){s=eo(l,s),s=kg(i,s,1),i=br(i,s,1),s=Ln(),i!==null&&(un(i,1,s),Hn(i,s))}function Yt(i,s,l){if(i.tag===3)xv(i,i,l);else for(;s!==null;){if(s.tag===3){xv(s,i,l);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Lr===null||!Lr.has(f))){i=eo(l,i),i=Bg(s,i,1),s=br(s,i,1),i=Ln(),s!==null&&(un(s,1,i),Hn(s,i));break}}s=s.return}}function tE(i,s,l){var f=i.pingCache;f!==null&&f.delete(s),s=Ln(),i.pingedLanes|=i.suspendedLanes&l,dn===i&&(yn&l)===l&&(nn===4||nn===3&&(yn&130023424)===yn&&500>q()-zf?cs(i,0):Vf|=l),Hn(i,s)}function Sv(i,s){s===0&&((i.mode&1)===0?s=1:(s=Lt,Lt<<=1,(Lt&130023424)===0&&(Lt=4194304)));var l=Ln();i=er(i,s),i!==null&&(un(i,s,l),Hn(i,l))}function nE(i){var s=i.memoizedState,l=0;s!==null&&(l=s.retryLane),Sv(i,l)}function iE(i,s){var l=0;switch(i.tag){case 13:var f=i.stateNode,m=i.memoizedState;m!==null&&(l=m.retryLane);break;case 19:f=i.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(s),Sv(i,l)}var Mv;Mv=function(i,s,l){if(i!==null)if(i.memoizedProps!==s.pendingProps||kn.current)Vn=!0;else{if((i.lanes&l)===0&&(s.flags&128)===0)return Vn=!1,WM(i,s,l);Vn=(i.flags&131072)!==0}else Vn=!1,Ht&&(s.flags&1048576)!==0&&tg(s,Dl,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;jl(i,s),i=s.pendingProps;var m=js(s,En.current);Qs(s,l),m=_f(null,s,f,i,m,l);var _=yf();return s.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Bn(f)?(_=!0,Rl(s)):_=!1,s.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,ff(s),m.updater=Wl,s.stateNode=m,m._reactInternals=s,wf(s,f,i,l),s=Pf(null,s,f,!0,_,l)):(s.tag=0,Ht&&_&&ef(s),Dn(null,s,m,l),s=s.child),s;case 16:f=s.elementType;e:{switch(jl(i,s),i=s.pendingProps,m=f._init,f=m(f._payload),s.type=f,m=s.tag=sE(f),i=gi(f,i),m){case 0:s=Rf(null,s,f,i,l);break e;case 1:s=qg(null,s,f,i,l);break e;case 11:s=Gg(null,s,f,i,l);break e;case 14:s=Wg(null,s,f,gi(f.type,i),l);break e}throw Error(t(306,f,""))}return s;case 0:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:gi(f,m),Rf(i,s,f,m,l);case 1:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:gi(f,m),qg(i,s,f,m,l);case 3:e:{if($g(s),i===null)throw Error(t(387));f=s.pendingProps,_=s.memoizedState,m=_.element,cg(i,s),Ol(s,f,null,l);var T=s.memoizedState;if(f=T.element,_.isDehydrated)if(_={element:f,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},s.updateQueue.baseState=_,s.memoizedState=_,s.flags&256){m=eo(Error(t(423)),s),s=Kg(i,s,f,l,m);break e}else if(f!==m){m=eo(Error(t(424)),s),s=Kg(i,s,f,l,m);break e}else for(Kn=wr(s.stateNode.containerInfo.firstChild),$n=s,Ht=!0,mi=null,l=lg(s,null,f,l),s.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if($s(),f===m){s=nr(i,s,l);break e}Dn(i,s,f,l)}s=s.child}return s;case 5:return hg(s),i===null&&rf(s),f=s.type,m=s.pendingProps,_=i!==null?i.memoizedProps:null,T=m.children,qc(f,m)?T=null:_!==null&&qc(f,_)&&(s.flags|=32),Yg(i,s),Dn(i,s,T,l),s.child;case 6:return i===null&&rf(s),null;case 13:return Zg(i,s,l);case 4:return df(s,s.stateNode.containerInfo),f=s.pendingProps,i===null?s.child=Ks(s,null,f,l):Dn(i,s,f,l),s.child;case 11:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:gi(f,m),Gg(i,s,f,m,l);case 7:return Dn(i,s,s.pendingProps,l),s.child;case 8:return Dn(i,s,s.pendingProps.children,l),s.child;case 12:return Dn(i,s,s.pendingProps.children,l),s.child;case 10:e:{if(f=s.type._context,m=s.pendingProps,_=s.memoizedProps,T=m.value,kt(Ul,f._currentValue),f._currentValue=T,_!==null)if(pi(_.value,T)){if(_.children===m.children&&!kn.current){s=nr(i,s,l);break e}}else for(_=s.child,_!==null&&(_.return=s);_!==null;){var I=_.dependencies;if(I!==null){T=_.child;for(var H=I.firstContext;H!==null;){if(H.context===f){if(_.tag===1){H=tr(-1,l&-l),H.tag=2;var ne=_.updateQueue;if(ne!==null){ne=ne.shared;var _e=ne.pending;_e===null?H.next=H:(H.next=_e.next,_e.next=H),ne.pending=H}}_.lanes|=l,H=_.alternate,H!==null&&(H.lanes|=l),uf(_.return,l,s),I.lanes|=l;break}H=H.next}}else if(_.tag===10)T=_.type===s.type?null:_.child;else if(_.tag===18){if(T=_.return,T===null)throw Error(t(341));T.lanes|=l,I=T.alternate,I!==null&&(I.lanes|=l),uf(T,l,s),T=_.sibling}else T=_.child;if(T!==null)T.return=_;else for(T=_;T!==null;){if(T===s){T=null;break}if(_=T.sibling,_!==null){_.return=T.return,T=_;break}T=T.return}_=T}Dn(i,s,m.children,l),s=s.child}return s;case 9:return m=s.type,f=s.pendingProps.children,Qs(s,l),m=oi(m),f=f(m),s.flags|=1,Dn(i,s,f,l),s.child;case 14:return f=s.type,m=gi(f,s.pendingProps),m=gi(f.type,m),Wg(i,s,f,m,l);case 15:return Xg(i,s,s.type,s.pendingProps,l);case 17:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:gi(f,m),jl(i,s),s.tag=1,Bn(f)?(i=!0,Rl(s)):i=!1,Qs(s,l),Fg(s,f,m),wf(s,f,m,l),Pf(null,s,f,!0,i,l);case 19:return Jg(i,s,l);case 22:return jg(i,s,l)}throw Error(t(156,s.tag))};function Ev(i,s){return cl(i,s)}function rE(i,s,l,f){this.tag=i,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(i,s,l,f){return new rE(i,s,l,f)}function $f(i){return i=i.prototype,!(!i||!i.isReactComponent)}function sE(i){if(typeof i=="function")return $f(i)?1:0;if(i!=null){if(i=i.$$typeof,i===oe)return 11;if(i===ce)return 14}return 2}function Fr(i,s){var l=i.alternate;return l===null?(l=ui(i.tag,s,i.key,i.mode),l.elementType=i.elementType,l.type=i.type,l.stateNode=i.stateNode,l.alternate=i,i.alternate=l):(l.pendingProps=s,l.type=i.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=i.flags&14680064,l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,s=i.dependencies,l.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},l.sibling=i.sibling,l.index=i.index,l.ref=i.ref,l}function iu(i,s,l,f,m,_){var T=2;if(f=i,typeof i=="function")$f(i)&&(T=1);else if(typeof i=="string")T=5;else e:switch(i){case U:return ds(l.children,m,_,s);case V:T=8,m|=8;break;case D:return i=ui(12,l,s,m|2),i.elementType=D,i.lanes=_,i;case K:return i=ui(13,l,s,m),i.elementType=K,i.lanes=_,i;case le:return i=ui(19,l,s,m),i.elementType=le,i.lanes=_,i;case Q:return ru(l,m,_,s);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case C:T=10;break e;case B:T=9;break e;case oe:T=11;break e;case ce:T=14;break e;case ae:T=16,f=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return s=ui(T,l,s,m),s.elementType=i,s.type=f,s.lanes=_,s}function ds(i,s,l,f){return i=ui(7,i,f,s),i.lanes=l,i}function ru(i,s,l,f){return i=ui(22,i,f,s),i.elementType=Q,i.lanes=l,i.stateNode={isHidden:!1},i}function Kf(i,s,l){return i=ui(6,i,null,s),i.lanes=l,i}function Zf(i,s,l){return s=ui(4,i.children!==null?i.children:[],i.key,s),s.lanes=l,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function oE(i,s,l,f,m){this.tag=s,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Mn(0),this.expirationTimes=Mn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mn(0),this.identifierPrefix=f,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function Qf(i,s,l,f,m,_,T,I,H){return i=new oE(i,s,l,I,H),s===1?(s=1,_===!0&&(s|=8)):s=0,_=ui(3,null,null,s),i.current=_,_.stateNode=i,_.memoizedState={element:f,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},ff(_),i}function aE(i,s,l){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:f==null?null:""+f,children:i,containerInfo:s,implementation:l}}function Tv(i){if(!i)return Cr;i=i._reactInternals;e:{if(Di(i)!==i||i.tag!==1)throw Error(t(170));var s=i;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Bn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(i.tag===1){var l=i.type;if(Bn(l))return Qm(i,l,s)}return s}function wv(i,s,l,f,m,_,T,I,H){return i=Qf(l,f,!0,i,m,_,T,I,H),i.context=Tv(null),l=i.current,f=Ln(),m=Ur(l),_=tr(f,m),_.callback=s??null,br(l,_,m),i.current.lanes=m,un(i,m,f),Hn(i,f),i}function su(i,s,l,f){var m=s.current,_=Ln(),T=Ur(m);return l=Tv(l),s.context===null?s.context=l:s.pendingContext=l,s=tr(_,T),s.payload={element:i},f=f===void 0?null:f,f!==null&&(s.callback=f),i=br(m,s,T),i!==null&&(yi(i,m,T,_),Fl(i,m,T)),T}function ou(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function Av(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var l=i.retryLane;i.retryLane=l!==0&&l<s?l:s}}function Jf(i,s){Av(i,s),(i=i.alternate)&&Av(i,s)}function lE(){return null}var Cv=typeof reportError=="function"?reportError:function(i){console.error(i)};function ed(i){this._internalRoot=i}au.prototype.render=ed.prototype.render=function(i){var s=this._internalRoot;if(s===null)throw Error(t(409));su(i,s,null,null)},au.prototype.unmount=ed.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var s=i.containerInfo;us(function(){su(null,i,null,null)}),s[Ki]=null}};function au(i){this._internalRoot=i}au.prototype.unstable_scheduleHydration=function(i){if(i){var s=cm();i={blockedOn:null,target:i,priority:s};for(var l=0;l<Mr.length&&s!==0&&s<Mr[l].priority;l++);Mr.splice(l,0,i),l===0&&hm(i)}};function td(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function lu(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function Rv(){}function uE(i,s,l,f,m){if(m){if(typeof f=="function"){var _=f;f=function(){var ne=ou(T);_.call(ne)}}var T=wv(s,f,i,0,null,!1,!1,"",Rv);return i._reactRootContainer=T,i[Ki]=T.current,oa(i.nodeType===8?i.parentNode:i),us(),T}for(;m=i.lastChild;)i.removeChild(m);if(typeof f=="function"){var I=f;f=function(){var ne=ou(H);I.call(ne)}}var H=Qf(i,0,!1,null,null,!1,!1,"",Rv);return i._reactRootContainer=H,i[Ki]=H.current,oa(i.nodeType===8?i.parentNode:i),us(function(){su(s,H,l,f)}),H}function uu(i,s,l,f,m){var _=l._reactRootContainer;if(_){var T=_;if(typeof m=="function"){var I=m;m=function(){var H=ou(T);I.call(H)}}su(s,T,i,m)}else T=uE(l,s,i,m,f);return ou(T)}lm=function(i){switch(i.tag){case 3:var s=i.stateNode;if(s.current.memoizedState.isDehydrated){var l=pt(s.pendingLanes);l!==0&&(cn(s,l|1),Hn(s,q()),(Tt&6)===0&&(io=q()+500,Rr()))}break;case 13:us(function(){var f=er(i,1);if(f!==null){var m=Ln();yi(f,i,1,m)}}),Jf(i,1)}},wc=function(i){if(i.tag===13){var s=er(i,134217728);if(s!==null){var l=Ln();yi(s,i,134217728,l)}Jf(i,134217728)}},um=function(i){if(i.tag===13){var s=Ur(i),l=er(i,s);if(l!==null){var f=Ln();yi(l,i,s,f)}Jf(i,s)}},cm=function(){return Et},fm=function(i,s){var l=Et;try{return Et=i,s()}finally{Et=l}},Pe=function(i,s,l){switch(s){case"input":if(Rt(i,l),s=l.name,l.type==="radio"&&s!=null){for(l=i;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<l.length;s++){var f=l[s];if(f!==i&&f.form===i.form){var m=Al(f);if(!m)throw Error(t(90));Ot(f),Rt(f,m)}}}break;case"textarea":w(i,l);break;case"select":s=l.value,s!=null&&at(i,!!l.multiple,s,!1)}},ut=jf,Dt=us;var cE={usingClientEntryPoint:!1,Events:[ua,Ws,Al,he,ze,jf]},Ea={findFiberByHostInstance:ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},fE={bundleType:Ea.bundleType,version:Ea.version,rendererPackageName:Ea.rendererPackageName,rendererConfig:Ea.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=ll(i),i===null?null:i.stateNode},findFiberByHostInstance:Ea.findFiberByHostInstance||lE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var cu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!cu.isDisabled&&cu.supportsFiber)try{rt=cu.inject(fE),He=cu}catch{}}return Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=cE,Gn.createPortal=function(i,s){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!td(s))throw Error(t(200));return aE(i,s,null,l)},Gn.createRoot=function(i,s){if(!td(i))throw Error(t(299));var l=!1,f="",m=Cv;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(m=s.onRecoverableError)),s=Qf(i,1,!1,null,null,l,!1,f,m),i[Ki]=s.current,oa(i.nodeType===8?i.parentNode:i),new ed(s)},Gn.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=ll(s),i=i===null?null:i.stateNode,i},Gn.flushSync=function(i){return us(i)},Gn.hydrate=function(i,s,l){if(!lu(s))throw Error(t(200));return uu(null,i,s,!0,l)},Gn.hydrateRoot=function(i,s,l){if(!td(i))throw Error(t(405));var f=l!=null&&l.hydratedSources||null,m=!1,_="",T=Cv;if(l!=null&&(l.unstable_strictMode===!0&&(m=!0),l.identifierPrefix!==void 0&&(_=l.identifierPrefix),l.onRecoverableError!==void 0&&(T=l.onRecoverableError)),s=wv(s,null,i,1,l??null,m,!1,_,T),i[Ki]=s.current,oa(i),f)for(i=0;i<f.length;i++)l=f[i],m=l._getVersion,m=m(l._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[l,m]:s.mutableSourceEagerHydrationData.push(l,m);return new au(s)},Gn.render=function(i,s,l){if(!lu(s))throw Error(t(200));return uu(null,i,s,!1,l)},Gn.unmountComponentAtNode=function(i){if(!lu(i))throw Error(t(40));return i._reactRootContainer?(us(function(){uu(null,null,i,!1,function(){i._reactRootContainer=null,i[Ki]=null})}),!0):!1},Gn.unstable_batchedUpdates=jf,Gn.unstable_renderSubtreeIntoContainer=function(i,s,l,f){if(!lu(l))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return uu(i,s,l,!1,f)},Gn.version="18.3.1-next-f1338f8080-20240426",Gn}var Fv;function yE(){if(Fv)return rd.exports;Fv=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),rd.exports=_E(),rd.exports}var Ov;function xE(){if(Ov)return fu;Ov=1;var n=yE();return fu.createRoot=n.createRoot,fu.hydrateRoot=n.hydrateRoot,fu}var SE=xE();const ay=Ve.createContext({});function Lo(n){const e=Ve.useRef(null);return e.current===null&&(e.current=n()),e.current}const ME=typeof window<"u",pp=ME?Ve.useLayoutEffect:Ve.useEffect,mp=Ve.createContext(null);function gp(n,e){n.indexOf(e)===-1&&n.push(e)}function Ju(n,e){const t=n.indexOf(e);t>-1&&n.splice(t,1)}const bi=(n,e,t)=>t>e?e:t<n?n:t;let mc=()=>{};const $r={},ly=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),uy=n=>typeof n=="object"&&n!==null,cy=n=>/^0[^.\s]+$/u.test(n);function fy(n){let e;return()=>(e===void 0&&(e=n()),e)}const Xn=n=>n,$a=(...n)=>n.reduce((e,t)=>r=>t(e(r))),Io=(n,e,t)=>{const r=e-n;return r?(t-n)/r:1};class vp{constructor(){this.subscriptions=[]}add(e){return gp(this.subscriptions,e),()=>Ju(this.subscriptions,e)}notify(e,t,r){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,t,r);else for(let a=0;a<o;a++){const u=this.subscriptions[a];u&&u(e,t,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const ni=n=>n*1e3,di=n=>n/1e3,_p=(n,e)=>e?n*(1e3/e):0,dy=(n,e,t)=>(((1-3*t+3*e)*n+(3*t-6*e))*n+3*e)*n,EE=1e-7,TE=12;function wE(n,e,t,r,o){let a,u,c=0;do u=e+(t-e)/2,a=dy(u,r,o)-n,a>0?t=u:e=u;while(Math.abs(a)>EE&&++c<TE);return u}function Ka(n,e,t,r){if(n===e&&t===r)return Xn;const o=a=>wE(a,0,1,n,t);return a=>a===0||a===1?a:dy(o(a),e,r)}const hy=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2,py=n=>e=>1-n(1-e),my=Ka(.33,1.53,.69,.99),yp=py(my),gy=hy(yp),vy=n=>n>=1?1:(n*=2)<1?.5*yp(n):.5*(2-Math.pow(2,-10*(n-1))),xp=n=>1-Math.sin(Math.acos(n)),_y=py(xp),yy=hy(xp),AE=Ka(.42,0,1,1),CE=Ka(0,0,.58,1),xy=Ka(.42,0,.58,1),RE=n=>Array.isArray(n)&&typeof n[0]!="number",Sy=n=>Array.isArray(n)&&typeof n[0]=="number",PE={linear:Xn,easeIn:AE,easeInOut:xy,easeOut:CE,circIn:xp,circInOut:yy,circOut:_y,backIn:yp,backInOut:gy,backOut:my,anticipate:vy},bE=n=>typeof n=="string",kv=n=>{if(Sy(n)){mc(n.length===4);const[e,t,r,o]=n;return Ka(e,t,r,o)}else if(bE(n))return PE[n];return n},du=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function DE(n){let e=new Set,t=new Set,r=!1,o=!1;const a=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function c(h){a.has(h)&&(d.schedule(h),n()),h(u)}const d={schedule:(h,p=!1,g=!1)=>{const x=g&&r?e:t;return p&&a.add(h),x.add(h),h},cancel:h=>{t.delete(h),a.delete(h)},process:h=>{if(u=h,r){o=!0;return}r=!0;const p=e;e=t,t=p,e.forEach(c),e.clear(),r=!1,o&&(o=!1,d.process(h))}};return d}const LE=40;function My(n,e){let t=!1,r=!0;const o={delta:0,timestamp:0,isProcessing:!1},a=()=>t=!0,u=du.reduce((P,A)=>(P[A]=DE(a),P),{}),{setup:c,read:d,resolveKeyframes:h,preUpdate:p,update:g,preRender:v,render:x,postRender:M}=u,E=()=>{const P=$r.useManualTiming,A=P?o.timestamp:performance.now();t=!1,P||(o.delta=r?1e3/60:Math.max(Math.min(A-o.timestamp,LE),1)),o.timestamp=A,o.isProcessing=!0,c.process(o),d.process(o),h.process(o),p.process(o),g.process(o),v.process(o),x.process(o),M.process(o),o.isProcessing=!1,t&&e&&(r=!1,n(E))},S=()=>{t=!0,r=!0,o.isProcessing||n(E)};return{schedule:du.reduce((P,A)=>{const k=u[A];return P[A]=(O,U=!1,V=!1)=>(t||S(),k.schedule(O,U,V)),P},{}),cancel:P=>{for(let A=0;A<du.length;A++)u[du[A]].cancel(P)},state:o,steps:u}}const{schedule:wt,cancel:hi,state:mn,steps:ad}=My(typeof requestAnimationFrame<"u"?requestAnimationFrame:Xn,!0);let Bu;function IE(){Bu=void 0}const Nn={now:()=>(Bu===void 0&&Nn.set(mn.isProcessing||$r.useManualTiming?mn.timestamp:performance.now()),Bu),set:n=>{Bu=n,queueMicrotask(IE)}},Ey=n=>e=>typeof e=="string"&&e.startsWith(n),Ty=Ey("--"),UE=Ey("var(--"),Sp=n=>UE(n)?NE.test(n.split("/*")[0].trim()):!1,NE=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Bv(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}const zo={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},za={...zo,transform:n=>bi(0,1,n)},hu={...zo,default:1},Ia=n=>Math.round(n*1e5)/1e5,Mp=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function FE(n){return n==null}const OE=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Ep=(n,e)=>t=>!!(typeof t=="string"&&OE.test(t)&&t.startsWith(n)||e&&!FE(t)&&Object.prototype.hasOwnProperty.call(t,e)),wy=(n,e,t)=>r=>{if(typeof r!="string")return r;const[o,a,u,c]=r.match(Mp);return{[n]:parseFloat(o),[e]:parseFloat(a),[t]:parseFloat(u),alpha:c!==void 0?parseFloat(c):1}},kE=n=>bi(0,255,n),ld={...zo,transform:n=>Math.round(kE(n))},ws={test:Ep("rgb","red"),parse:wy("red","green","blue"),transform:({red:n,green:e,blue:t,alpha:r=1})=>"rgba("+ld.transform(n)+", "+ld.transform(e)+", "+ld.transform(t)+", "+Ia(za.transform(r))+")"};function BE(n){let e="",t="",r="",o="";return n.length>5?(e=n.substring(1,3),t=n.substring(3,5),r=n.substring(5,7),o=n.substring(7,9)):(e=n.substring(1,2),t=n.substring(2,3),r=n.substring(3,4),o=n.substring(4,5),e+=e,t+=t,r+=r,o+=o),{red:parseInt(e,16),green:parseInt(t,16),blue:parseInt(r,16),alpha:o?parseInt(o,16)/255:1}}const th={test:Ep("#"),parse:BE,transform:ws.transform},Za=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),ur=Za("deg"),Gi=Za("%"),We=Za("px"),VE=Za("vh"),zE=Za("vw"),Vv={...Gi,parse:n=>Gi.parse(n)/100,transform:n=>Gi.transform(n*100)},To={test:Ep("hsl","hue"),parse:wy("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:r=1})=>"hsla("+Math.round(n)+", "+Gi.transform(Ia(e))+", "+Gi.transform(Ia(t))+", "+Ia(za.transform(r))+")"},en={test:n=>ws.test(n)||th.test(n)||To.test(n),parse:n=>ws.test(n)?ws.parse(n):To.test(n)?To.parse(n):th.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?ws.transform(n):To.transform(n),getAnimatableNone:n=>{const e=en.parse(n);return e.alpha=0,en.transform(e)}},HE=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function GE(n){var e,t;return isNaN(n)&&typeof n=="string"&&(((e=n.match(Mp))==null?void 0:e.length)||0)+(((t=n.match(HE))==null?void 0:t.length)||0)>0}const Ay="number",Cy="color",WE="var",XE="var(",zv="${}",jE=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Uo(n){const e=n.toString(),t=[],r={color:[],number:[],var:[]},o=[];let a=0;const c=e.replace(jE,d=>(en.test(d)?(r.color.push(a),o.push(Cy),t.push(en.parse(d))):d.startsWith(XE)?(r.var.push(a),o.push(WE),t.push(d)):(r.number.push(a),o.push(Ay),t.push(parseFloat(d))),++a,zv)).split(zv);return{values:t,split:c,indexes:r,types:o}}function YE(n){return Uo(n).values}function Ry({split:n,types:e}){const t=n.length;return r=>{let o="";for(let a=0;a<t;a++)if(o+=n[a],r[a]!==void 0){const u=e[a];u===Ay?o+=Ia(r[a]):u===Cy?o+=en.transform(r[a]):o+=r[a]}return o}}function qE(n){return Ry(Uo(n))}const $E=n=>typeof n=="number"?0:en.test(n)?en.getAnimatableNone(n):n,KE=(n,e)=>typeof n=="number"?e!=null&&e.trim().endsWith("/")?n:0:$E(n);function ZE(n){const e=Uo(n);return Ry(e)(e.values.map((r,o)=>KE(r,e.split[o])))}const Ri={test:GE,parse:YE,createTransformer:qE,getAnimatableNone:ZE};function ud(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function QE({hue:n,saturation:e,lightness:t,alpha:r}){n/=360,e/=100,t/=100;let o=0,a=0,u=0;if(!e)o=a=u=t;else{const c=t<.5?t*(1+e):t+e-t*e,d=2*t-c;o=ud(d,c,n+1/3),a=ud(d,c,n),u=ud(d,c,n-1/3)}return{red:Math.round(o*255),green:Math.round(a*255),blue:Math.round(u*255),alpha:r}}function ec(n,e){return t=>t>0?e:n}const Ft=(n,e,t)=>n+(e-n)*t,cd=(n,e,t)=>{const r=n*n,o=t*(e*e-r)+r;return o<0?0:Math.sqrt(o)},JE=[th,ws,To],eT=n=>JE.find(e=>e.test(n));function Hv(n){const e=eT(n);if(!e)return!1;let t=e.parse(n);return e===To&&(t=QE(t)),t}const Gv=(n,e)=>{const t=Hv(n),r=Hv(e);if(!t||!r)return ec(n,e);const o={...t};return a=>(o.red=cd(t.red,r.red,a),o.green=cd(t.green,r.green,a),o.blue=cd(t.blue,r.blue,a),o.alpha=Ft(t.alpha,r.alpha,a),ws.transform(o))},nh=new Set(["none","hidden"]);function tT(n,e){return nh.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function nT(n,e){return t=>Ft(n,e,t)}function Tp(n){return typeof n=="number"?nT:typeof n=="string"?Sp(n)?ec:en.test(n)?Gv:sT:Array.isArray(n)?Py:typeof n=="object"?en.test(n)?Gv:iT:ec}function Py(n,e){const t=[...n],r=t.length,o=n.map((a,u)=>Tp(a)(a,e[u]));return a=>{for(let u=0;u<r;u++)t[u]=o[u](a);return t}}function iT(n,e){const t={...n,...e},r={};for(const o in t)n[o]!==void 0&&e[o]!==void 0&&(r[o]=Tp(n[o])(n[o],e[o]));return o=>{for(const a in r)t[a]=r[a](o);return t}}function rT(n,e){const t=[],r={color:0,var:0,number:0};for(let o=0;o<e.values.length;o++){const a=e.types[o],u=n.indexes[a][r[a]],c=n.values[u]??0;t[o]=c,r[a]++}return t}const sT=(n,e)=>{const t=Ri.createTransformer(e),r=Uo(n),o=Uo(e);return r.indexes.var.length===o.indexes.var.length&&r.indexes.color.length===o.indexes.color.length&&r.indexes.number.length>=o.indexes.number.length?nh.has(n)&&!o.values.length||nh.has(e)&&!r.values.length?tT(n,e):$a(Py(rT(r,o),o.values),t):ec(n,e)};function by(n,e,t){return typeof n=="number"&&typeof e=="number"&&typeof t=="number"?Ft(n,e,t):Tp(n)(n,e)}const oT=n=>{const e=({timestamp:t})=>n(t);return{start:(t=!0)=>wt.update(e,t),stop:()=>hi(e),now:()=>mn.isProcessing?mn.timestamp:Nn.now()}},Dy=(n,e,t=10)=>{let r="";const o=Math.max(Math.round(e/t),2);for(let a=0;a<o;a++)r+=Math.round(n(a/(o-1))*1e4)/1e4+", ";return`linear(${r.substring(0,r.length-2)})`},tc=2e4;function wp(n){let e=0;const t=50;let r=n.next(e);for(;!r.done&&e<tc;)e+=t,r=n.next(e);return e>=tc?1/0:e}function aT(n,e=100,t){const r=t({...n,keyframes:[0,e]}),o=Math.min(wp(r),tc);return{type:"keyframes",ease:a=>r.next(o*a).value/e,duration:di(o)}}const qt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function ih(n,e){return n*Math.sqrt(1-e*e)}const lT=12;function uT(n,e,t){let r=t;for(let o=1;o<lT;o++)r=r-n(r)/e(r);return r}const fd=.001;function cT({duration:n=qt.duration,bounce:e=qt.bounce,velocity:t=qt.velocity,mass:r=qt.mass}){let o,a,u=1-e;u=bi(qt.minDamping,qt.maxDamping,u),n=bi(qt.minDuration,qt.maxDuration,di(n)),u<1?(o=h=>{const p=h*u,g=p*n,v=p-t,x=ih(h,u),M=Math.exp(-g);return fd-v/x*M},a=h=>{const g=h*u*n,v=g*t+t,x=Math.pow(u,2)*Math.pow(h,2)*n,M=Math.exp(-g),E=ih(Math.pow(h,2),u);return(-o(h)+fd>0?-1:1)*((v-x)*M)/E}):(o=h=>{const p=Math.exp(-h*n),g=(h-t)*n+1;return-fd+p*g},a=h=>{const p=Math.exp(-h*n),g=(t-h)*(n*n);return p*g});const c=5/n,d=uT(o,a,c);if(n=ni(n),isNaN(d))return{stiffness:qt.stiffness,damping:qt.damping,duration:n};{const h=Math.pow(d,2)*r;return{stiffness:h,damping:u*2*Math.sqrt(r*h),duration:n}}}const fT=["duration","bounce"],dT=["stiffness","damping","mass"];function Wv(n,e){return e.some(t=>n[t]!==void 0)}function hT(n){let e={velocity:qt.velocity,stiffness:qt.stiffness,damping:qt.damping,mass:qt.mass,isResolvedFromDuration:!1,...n};if(!Wv(n,dT)&&Wv(n,fT))if(e.velocity=0,n.visualDuration){const t=n.visualDuration,r=2*Math.PI/(t*1.2),o=r*r,a=2*bi(.05,1,1-(n.bounce||0))*Math.sqrt(o);e={...e,mass:qt.mass,stiffness:o,damping:a}}else{const t=cT({...n,velocity:0});e={...e,...t,mass:qt.mass},e.isResolvedFromDuration=!0}return e}function nc(n=qt.visualDuration,e=qt.bounce){const t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n;let{restSpeed:r,restDelta:o}=t;const a=t.keyframes[0],u=t.keyframes[t.keyframes.length-1],c={done:!1,value:a},{stiffness:d,damping:h,mass:p,duration:g,velocity:v,isResolvedFromDuration:x}=hT({...t,velocity:-di(t.velocity||0)}),M=v||0,E=h/(2*Math.sqrt(d*p)),S=u-a,y=di(Math.sqrt(d/p)),b=Math.abs(S)<5;r||(r=b?qt.restSpeed.granular:qt.restSpeed.default),o||(o=b?qt.restDelta.granular:qt.restDelta.default);let P,A,k,O,U,V;if(E<1)k=ih(y,E),O=(M+E*y*S)/k,P=C=>{const B=Math.exp(-E*y*C);return u-B*(O*Math.sin(k*C)+S*Math.cos(k*C))},U=E*y*O+S*k,V=E*y*S-O*k,A=C=>Math.exp(-E*y*C)*(U*Math.sin(k*C)+V*Math.cos(k*C));else if(E===1){P=B=>u-Math.exp(-y*B)*(S+(M+y*S)*B);const C=M+y*S;A=B=>Math.exp(-y*B)*(y*C*B-M)}else{const C=y*Math.sqrt(E*E-1);P=le=>{const ce=Math.exp(-E*y*le),ae=Math.min(C*le,300);return u-ce*((M+E*y*S)*Math.sinh(ae)+C*S*Math.cosh(ae))/C};const B=(M+E*y*S)/C,oe=E*y*B-S*C,K=E*y*S-B*C;A=le=>{const ce=Math.exp(-E*y*le),ae=Math.min(C*le,300);return ce*(oe*Math.sinh(ae)+K*Math.cosh(ae))}}const D={calculatedDuration:x&&g||null,velocity:C=>ni(A(C)),next:C=>{if(!x&&E<1){const oe=Math.exp(-E*y*C),K=Math.sin(k*C),le=Math.cos(k*C),ce=u-oe*(O*K+S*le),ae=ni(oe*(U*K+V*le));return c.done=Math.abs(ae)<=r&&Math.abs(u-ce)<=o,c.value=c.done?u:ce,c}const B=P(C);if(x)c.done=C>=g;else{const oe=ni(A(C));c.done=Math.abs(oe)<=r&&Math.abs(u-B)<=o}return c.value=c.done?u:B,c},toString:()=>{const C=Math.min(wp(D),tc),B=Dy(oe=>D.next(C*oe).value,C,30);return C+"ms "+B},toTransition:()=>{}};return D}nc.applyToOptions=n=>{const e=aT(n,100,nc);return n.ease=e.ease,n.duration=ni(e.duration),n.type="keyframes",n};const pT=5;function Ly(n,e,t){const r=Math.max(e-pT,0);return _p(t-n(r),e-r)}function rh({keyframes:n,velocity:e=0,power:t=.8,timeConstant:r=325,bounceDamping:o=10,bounceStiffness:a=500,modifyTarget:u,min:c,max:d,restDelta:h=.5,restSpeed:p}){const g=n[0],v={done:!1,value:g},x=V=>c!==void 0&&V<c||d!==void 0&&V>d,M=V=>c===void 0?d:d===void 0||Math.abs(c-V)<Math.abs(d-V)?c:d;let E=t*e;const S=g+E,y=u===void 0?S:u(S);y!==S&&(E=y-g);const b=V=>-E*Math.exp(-V/r),P=V=>y+b(V),A=V=>{const D=b(V),C=P(V);v.done=Math.abs(D)<=h,v.value=v.done?y:C};let k,O;const U=V=>{x(v.value)&&(k=V,O=nc({keyframes:[v.value,M(v.value)],velocity:Ly(P,V,v.value),damping:o,stiffness:a,restDelta:h,restSpeed:p}))};return U(0),{calculatedDuration:null,next:V=>{let D=!1;return!O&&k===void 0&&(D=!0,A(V),U(V)),k!==void 0&&V>=k?O.next(V-k):(!D&&A(V),v)}}}function mT(n,e,t){const r=[],o=t||$r.mix||by,a=n.length-1;for(let u=0;u<a;u++){let c=o(n[u],n[u+1]);if(e){const d=Array.isArray(e)?e[u]||Xn:e;c=$a(d,c)}r.push(c)}return r}function Ap(n,e,{clamp:t=!0,ease:r,mixer:o}={}){const a=n.length;if(mc(a===e.length),a===1)return()=>e[0];if(a===2&&e[0]===e[1])return()=>e[1];const u=n[0]===n[1];n[0]>n[a-1]&&(n=[...n].reverse(),e=[...e].reverse());const c=mT(e,r,o),d=c.length,h=p=>{if(u&&p<n[0])return e[0];let g=0;if(d>1)for(;g<n.length-2&&!(p<n[g+1]);g++);const v=Io(n[g],n[g+1],p);return c[g](v)};return t?p=>h(bi(n[0],n[a-1],p)):h}function gT(n,e){const t=n[n.length-1];for(let r=1;r<=e;r++){const o=Io(0,e,r);n.push(Ft(t,1,o))}}function Iy(n){const e=[0];return gT(e,n.length-1),e}function vT(n,e){return n.map(t=>t*e)}function _T(n,e){return n.map(()=>e||xy).splice(0,n.length-1)}function Ua({duration:n=300,keyframes:e,times:t,ease:r="easeInOut"}){const o=RE(r)?r.map(kv):kv(r),a={done:!1,value:e[0]},u=vT(t&&t.length===e.length?t:Iy(e),n),c=Ap(u,e,{ease:Array.isArray(o)?o:_T(e,o)});return{calculatedDuration:n,next:d=>(a.value=c(d),a.done=d>=n,a)}}const yT=n=>n!==null;function gc(n,{repeat:e,repeatType:t="loop"},r,o=1){const a=n.filter(yT),c=o<0||e&&t!=="loop"&&e%2===1?0:a.length-1;return!c||r===void 0?a[c]:r}const xT={decay:rh,inertia:rh,tween:Ua,keyframes:Ua,spring:nc};function Uy(n){typeof n.type=="string"&&(n.type=xT[n.type])}class Cp{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,t){return this.finished.then(e,t)}}const ST=n=>n/100;class ic extends Cp{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var r,o;const{motionValue:t}=this.options;t&&t.updatedAt!==Nn.now()&&this.tick(Nn.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(o=(r=this.options).onStop)==null||o.call(r))},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){const{options:e}=this;Uy(e);const{type:t=Ua,repeat:r=0,repeatDelay:o=0,repeatType:a,velocity:u=0}=e;let{keyframes:c}=e;const d=t||Ua;d!==Ua&&typeof c[0]!="number"&&(this.mixKeyframes=$a(ST,by(c[0],c[1])),c=[0,100]);const h=d({...e,keyframes:c});a==="mirror"&&(this.mirroredGenerator=d({...e,keyframes:[...c].reverse(),velocity:-u})),h.calculatedDuration===null&&(h.calculatedDuration=wp(h));const{calculatedDuration:p}=h;this.calculatedDuration=p,this.resolvedDuration=p+o,this.totalDuration=this.resolvedDuration*(r+1)-o,this.generator=h}updateTime(e){const t=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=t}tick(e,t=!1){const{generator:r,totalDuration:o,mixKeyframes:a,mirroredGenerator:u,resolvedDuration:c,calculatedDuration:d}=this;if(this.startTime===null)return r.next(0);const{delay:h=0,keyframes:p,repeat:g,repeatType:v,repeatDelay:x,type:M,onUpdate:E,finalKeyframe:S}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-o/this.speed,this.startTime)),t?this.currentTime=e:this.updateTime(e);const y=this.currentTime-h*(this.playbackSpeed>=0?1:-1),b=this.playbackSpeed>=0?y<0:y>o;this.currentTime=Math.max(y,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=o);let P=this.currentTime,A=r;if(g){const V=Math.min(this.currentTime,o)/c;let D=Math.floor(V),C=V%1;!C&&V>=1&&(C=1),C===1&&D--,D=Math.min(D,g+1),!!(D%2)&&(v==="reverse"?(C=1-C,x&&(C-=x/c)):v==="mirror"&&(A=u)),P=bi(0,1,C)*c}let k;b?(this.delayState.value=p[0],k=this.delayState):k=A.next(P),a&&!b&&(k.value=a(k.value));let{done:O}=k;!b&&d!==null&&(O=this.playbackSpeed>=0?this.currentTime>=o:this.currentTime<=0);const U=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&O);return U&&M!==rh&&(k.value=gc(p,this.options,S,this.speed)),E&&E(k.value),U&&this.finish(),k}then(e,t){return this.finished.then(e,t)}get duration(){return di(this.calculatedDuration)}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+di(e)}get time(){return di(this.currentTime)}set time(e){e=ni(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=e,this.tick(e))}getGeneratorVelocity(){const e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);const t=this.generator.next(e).value;return Ly(r=>this.generator.next(r).value,e,t)}get speed(){return this.playbackSpeed}set speed(e){const t=this.playbackSpeed!==e;t&&this.driver&&this.updateTime(Nn.now()),this.playbackSpeed=e,t&&this.driver&&(this.time=di(this.currentTime))}play(){var o,a;if(this.isStopped)return;const{driver:e=oT,startTime:t}=this.options;this.driver||(this.driver=e(u=>this.tick(u))),(a=(o=this.options).onPlay)==null||a.call(o);const r=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=r):this.holdTime!==null?this.startTime=r-this.holdTime:this.startTime||(this.startTime=t??r),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Nn.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var e,t;this.notifyFinished(),this.teardown(),this.state="finished",(t=(e=this.options).onComplete)==null||t.call(e)}cancel(){var e,t;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(t=(e=this.options).onCancel)==null||t.call(e)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){var t;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(t=this.driver)==null||t.stop(),e.observe(this)}}function MT(n){for(let e=1;e<n.length;e++)n[e]??(n[e]=n[e-1])}const As=n=>n*180/Math.PI,sh=n=>{const e=As(Math.atan2(n[1],n[0]));return oh(e)},ET={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:sh,rotateZ:sh,skewX:n=>As(Math.atan(n[1])),skewY:n=>As(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},oh=n=>(n=n%360,n<0&&(n+=360),n),Xv=sh,jv=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]),Yv=n=>Math.sqrt(n[4]*n[4]+n[5]*n[5]),TT={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:jv,scaleY:Yv,scale:n=>(jv(n)+Yv(n))/2,rotateX:n=>oh(As(Math.atan2(n[6],n[5]))),rotateY:n=>oh(As(Math.atan2(-n[2],n[0]))),rotateZ:Xv,rotate:Xv,skewX:n=>As(Math.atan(n[4])),skewY:n=>As(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function ah(n){return n.includes("scale")?1:0}function lh(n,e){if(!n||n==="none")return ah(e);const t=n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let r,o;if(t)r=TT,o=t;else{const c=n.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=ET,o=c}if(!o)return ah(e);const a=r[e],u=o[1].split(",").map(AT);return typeof a=="function"?a(u):u[a]}const wT=(n,e)=>{const{transform:t="none"}=getComputedStyle(n);return lh(t,e)};function AT(n){return parseFloat(n.trim())}const Ho=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Go=new Set([...Ho,"pathRotation"]),qv=n=>n===zo||n===We,CT=new Set(["x","y","z"]),RT=Ho.filter(n=>!CT.has(n));function PT(n){const e=[];return RT.forEach(t=>{const r=n.getValue(t);r!==void 0&&(e.push([t,r.get()]),r.set(t.startsWith("scale")?1:0))}),e}const jr={width:({x:n},{paddingLeft:e="0",paddingRight:t="0",boxSizing:r})=>{const o=n.max-n.min;return r==="border-box"?o:o-parseFloat(e)-parseFloat(t)},height:({y:n},{paddingTop:e="0",paddingBottom:t="0",boxSizing:r})=>{const o=n.max-n.min;return r==="border-box"?o:o-parseFloat(e)-parseFloat(t)},top:(n,{top:e})=>parseFloat(e),left:(n,{left:e})=>parseFloat(e),bottom:({y:n},{top:e})=>parseFloat(e)+(n.max-n.min),right:({x:n},{left:e})=>parseFloat(e)+(n.max-n.min),x:(n,{transform:e})=>lh(e,"x"),y:(n,{transform:e})=>lh(e,"y")};jr.translateX=jr.x;jr.translateY=jr.y;const bs=new Set;let uh=!1,ch=!1,fh=!1;function Ny(){if(ch){const n=Array.from(bs).filter(r=>r.needsMeasurement),e=new Set(n.map(r=>r.element)),t=new Map;e.forEach(r=>{const o=PT(r);o.length&&(t.set(r,o),r.render())}),n.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();const o=t.get(r);o&&o.forEach(([a,u])=>{var c;(c=r.getValue(a))==null||c.set(u)})}),n.forEach(r=>r.measureEndState()),n.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}ch=!1,uh=!1,bs.forEach(n=>n.complete(fh)),bs.clear()}function Fy(){bs.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(ch=!0)})}function bT(){fh=!0,Fy(),Ny(),fh=!1}class Rp{constructor(e,t,r,o,a,u=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=r,this.motionValue=o,this.element=a,this.isAsync=u}scheduleResolve(){this.state="scheduled",this.isAsync?(bs.add(this),uh||(uh=!0,wt.read(Fy),wt.resolveKeyframes(Ny))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:t,element:r,motionValue:o}=this;if(e[0]===null){const a=o==null?void 0:o.get(),u=e[e.length-1];if(a!==void 0)e[0]=a;else if(r&&t){const c=r.readValue(t,u);c!=null&&(e[0]=c)}e[0]===void 0&&(e[0]=u),o&&a===void 0&&o.set(e[0])}MT(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),bs.delete(this)}cancel(){this.state==="scheduled"&&(bs.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const DT=n=>n.startsWith("--");function Oy(n,e,t){DT(e)?n.style.setProperty(e,t):n.style[e]=t}const LT={};function Pp(n,e){const t=fy(n);return()=>LT[e]??t()}const bp=Pp(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),ky=Pp(()=>window.ViewTimeline!==void 0,"viewTimeline"),By=Pp(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),ba=([n,e,t,r])=>`cubic-bezier(${n}, ${e}, ${t}, ${r})`,$v={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:ba([0,.65,.55,1]),circOut:ba([.55,0,1,.45]),backIn:ba([.31,.01,.66,-.59]),backOut:ba([.33,1.53,.69,.99])};function Vy(n,e){if(n)return typeof n=="function"?By()?Dy(n,e):"ease-out":Sy(n)?ba(n):Array.isArray(n)?n.map(t=>Vy(t,e)||$v.easeOut):$v[n]}function IT(n,e,t,{delay:r=0,duration:o=300,repeat:a=0,repeatType:u="loop",ease:c="easeOut",times:d}={},h=void 0){const p={[e]:t};d&&(p.offset=d);const g=Vy(c,o);Array.isArray(g)&&(p.easing=g);const v={delay:r,duration:o,easing:Array.isArray(g)?"linear":g,fill:"both",iterations:a+1,direction:u==="reverse"?"alternate":"normal"};return h&&(v.pseudoElement=h),n.animate(p,v)}function zy(n){return typeof n=="function"&&"applyToOptions"in n}function UT({type:n,...e}){return zy(n)&&By()?n.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}class Hy extends Cp{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;const{element:t,name:r,keyframes:o,pseudoElement:a,allowFlatten:u=!1,finalKeyframe:c,onComplete:d}=e;this.isPseudoElement=!!a,this.allowFlatten=u,this.options=e,mc(typeof e.type!="string");const h=UT(e);this.animation=IT(t,r,o,h,a),h.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!a){const p=gc(o,this.options,c,this.speed);this.updateMotionValue&&this.updateMotionValue(p),Oy(t,r,p),this.animation.cancel()}d==null||d(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var e,t;(t=(e=this.animation).finish)==null||t.call(e)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var t,r,o;const e=(t=this.options)==null?void 0:t.element;!this.isPseudoElement&&(e!=null&&e.isConnected)&&((o=(r=this.animation).commitStyles)==null||o.call(r))}get duration(){var t,r;const e=((r=(t=this.animation.effect)==null?void 0:t.getComputedTiming)==null?void 0:r.call(t).duration)||0;return di(Number(e))}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+di(e)}get time(){return di(Number(this.animation.currentTime)||0)}set time(e){const t=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=ni(e),t&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:t,rangeEnd:r,observe:o}){var a;return this.allowFlatten&&((a=this.animation.effect)==null||a.updateTiming({easing:"linear"})),this.animation.onfinish=null,e&&bp()?(this.animation.timeline=e,t&&(this.animation.rangeStart=t),r&&(this.animation.rangeEnd=r),Xn):o(this)}}const Gy={anticipate:vy,backInOut:gy,circInOut:yy};function NT(n){return n in Gy}function FT(n){typeof n.ease=="string"&&NT(n.ease)&&(n.ease=Gy[n.ease])}const dd=10;class OT extends Hy{constructor(e){FT(e),Uy(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){const{motionValue:t,onUpdate:r,onComplete:o,element:a,...u}=this.options;if(!t)return;if(e!==void 0){t.set(e);return}const c=new ic({...u,autoplay:!1}),d=Math.max(dd,Nn.now()-this.startTime),h=bi(0,dd,d-dd),p=c.sample(d).value,{name:g}=this.options;a&&g&&Oy(a,g,p),t.setWithVelocity(c.sample(Math.max(0,d-h)).value,p,h),c.stop()}}const Kv=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(Ri.test(n)||n==="0")&&!n.startsWith("url("));function kT(n){const e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function BT(n,e,t,r){const o=n[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const a=n[n.length-1],u=Kv(o,e),c=Kv(a,e);return!u||!c?!1:kT(n)||(t==="spring"||zy(t))&&r}function dh(n){n.duration=0,n.type="keyframes"}const Wy=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),VT=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function zT(n){for(let e=0;e<n.length;e++)if(typeof n[e]=="string"&&VT.test(n[e]))return!0;return!1}const HT=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),GT=fy(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function WT(n){var g;const{motionValue:e,name:t,repeatDelay:r,repeatType:o,damping:a,type:u,keyframes:c}=n,d=(g=e==null?void 0:e.owner)==null?void 0:g.current;if(!(d instanceof HTMLElement)&&!(d instanceof SVGElement))return!1;const{onUpdate:h,transformTemplate:p}=e.owner.getProps();return GT()&&t&&(Wy.has(t)||HT.has(t)&&zT(c))&&(t!=="transform"||!p)&&!h&&!r&&o!=="mirror"&&a!==0&&u!=="inertia"}const XT=40;class jT extends Cp{constructor({autoplay:e=!0,delay:t=0,type:r="keyframes",repeat:o=0,repeatDelay:a=0,repeatType:u="loop",keyframes:c,name:d,motionValue:h,element:p,...g}){var M;super(),this.stop=()=>{var E,S;this._animation&&(this._animation.stop(),(E=this.stopTimeline)==null||E.call(this)),(S=this.keyframeResolver)==null||S.cancel()},this.createdAt=Nn.now();const v={autoplay:e,delay:t,type:r,repeat:o,repeatDelay:a,repeatType:u,name:d,motionValue:h,element:p,...g},x=(p==null?void 0:p.KeyframeResolver)||Rp;this.keyframeResolver=new x(c,(E,S,y)=>this.onKeyframesResolved(E,S,v,!y),d,h,p),(M=this.keyframeResolver)==null||M.scheduleResolve()}onKeyframesResolved(e,t,r,o){var y,b;this.keyframeResolver=void 0;const{name:a,type:u,velocity:c,delay:d,isHandoff:h,onUpdate:p}=r;this.resolvedAt=Nn.now();let g=!0;BT(e,a,u,c)||(g=!1,($r.instantAnimations||!d)&&(p==null||p(gc(e,r,t))),e[0]=e[e.length-1],dh(r),r.repeat=0);const x={startTime:o?this.resolvedAt?this.resolvedAt-this.createdAt>XT?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:t,...r,keyframes:e},M=g&&!h&&WT(x),E=(b=(y=x.motionValue)==null?void 0:y.owner)==null?void 0:b.current;let S;if(M)try{S=new OT({...x,element:E})}catch{S=new ic(x)}else S=new ic(x);S.finished.then(()=>{this.notifyFinished()}).catch(Xn),this.pendingTimeline&&(this.stopTimeline=S.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=S}get finished(){return this._animation?this.animation.finished:this._finished}then(e,t){return this.finished.finally(e).then(()=>{})}get animation(){var e;return this._animation||((e=this.keyframeResolver)==null||e.resume(),bT()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var e;this._animation&&this.animation.cancel(),(e=this.keyframeResolver)==null||e.cancel()}}function Xy(n,e,t,r=0,o=1){const a=Array.from(n).sort((h,p)=>h.sortNodePosition(p)).indexOf(e),u=n.size,c=(u-1)*r;return typeof t=="function"?t(a,u):o===1?a*r:c-a*r}const Zv=30,YT=n=>!isNaN(parseFloat(n)),Na={current:void 0};class qT{constructor(e,t={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=r=>{var a;const o=Nn.now();if(this.updatedAt!==o&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&((a=this.events.change)==null||a.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Nn.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=YT(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new vp);const r=this.events[e].add(t);return e==="change"?()=>{r(),wt.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,t,r){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-r}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var e;(e=this.events.change)==null||e.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return Na.current&&Na.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const e=Nn.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Zv)return 0;const t=Math.min(this.updatedAt-this.prevUpdatedAt,Zv);return _p(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var e,t;(e=this.dependents)==null||e.clear(),(t=this.events.destroy)==null||t.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Ai(n,e){return new qT(n,e)}function jy(n,e){if(n!=null&&n.inherit&&e){const{inherit:t,...r}=n;return{...e,...r}}return n}function Dp(n,e){const t=(n==null?void 0:n[e])??(n==null?void 0:n.default)??n;return t!==n?jy(t,n):t}const $T={type:"spring",stiffness:500,damping:25,restSpeed:10},KT=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),ZT={type:"keyframes",duration:.8},QT={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},JT=(n,{keyframes:e})=>e.length>2?ZT:Go.has(n)?n.startsWith("scale")?KT(e[1]):$T:QT,ew=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function tw(n){for(const e in n)if(!ew.has(e))return!0;return!1}const Lp=(n,e,t,r={},o,a)=>u=>{const c=Dp(r,n)||{},d=c.delay||r.delay||0;let{elapsed:h=0}=r;h=h-ni(d);const p={keyframes:Array.isArray(t)?t:[null,t],ease:"easeOut",velocity:e.getVelocity(),...c,delay:-h,onUpdate:v=>{e.set(v),c.onUpdate&&c.onUpdate(v)},onComplete:()=>{u(),c.onComplete&&c.onComplete()},name:n,motionValue:e,element:a?void 0:o};tw(c)||Object.assign(p,JT(n,p)),p.duration&&(p.duration=ni(p.duration)),p.repeatDelay&&(p.repeatDelay=ni(p.repeatDelay)),p.from!==void 0&&(p.keyframes[0]=p.from);let g=!1;if((p.type===!1||p.duration===0&&!p.repeatDelay)&&(dh(p),p.delay===0&&(g=!0)),($r.instantAnimations||$r.skipAnimations||o!=null&&o.shouldSkipAnimations||c.skipAnimations)&&(g=!0,dh(p),p.delay=0),p.allowFlatten=!c.type&&!c.ease,g&&!a&&e.get()!==void 0){const v=gc(p.keyframes,c);if(v!==void 0){wt.update(()=>{p.onUpdate(v),p.onComplete()});return}}return c.isSync?new ic(p):new jT(p)},nw=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function iw(n){const e=nw.exec(n);if(!e)return[,];const[,t,r,o]=e;return[`--${t??r}`,o]}function Yy(n,e,t=1){const[r,o]=iw(n);if(!r)return;const a=window.getComputedStyle(e).getPropertyValue(r);if(a){const u=a.trim();return ly(u)?parseFloat(u):u}return Sp(o)?Yy(o,e,t+1):o}function Qv(n){const e=[{},{}];return n==null||n.values.forEach((t,r)=>{e[0][r]=t.get(),e[1][r]=t.getVelocity()}),e}function Ip(n,e,t,r){if(typeof e=="function"){const[o,a]=Qv(r);e=e(t!==void 0?t:n.custom,o,a)}if(typeof e=="string"&&(e=n.variants&&n.variants[e]),typeof e=="function"){const[o,a]=Qv(r);e=e(t!==void 0?t:n.custom,o,a)}return e}function Ds(n,e,t){const r=n.getProps();return Ip(r,e,t!==void 0?t:r.custom,n)}const qy=new Set(["width","height","top","left","right","bottom",...Ho]),hh=n=>Array.isArray(n);function rw(n,e,t){n.hasValue(e)?n.getValue(e).set(t):n.addValue(e,Ai(t))}function sw(n){return hh(n)?n[n.length-1]||0:n}function ow(n,e){const t=Ds(n,e);let{transitionEnd:r={},transition:o={},...a}=t||{};a={...a,...r};for(const u in a){const c=sw(a[u]);rw(n,u,c)}}const xn=n=>!!(n&&n.getVelocity);function aw(n){return!!(xn(n)&&n.add)}function ph(n,e){const t=n.getValue("willChange");if(aw(t))return t.add(e);if(!t&&$r.WillChange){const r=new $r.WillChange("auto");n.addValue("willChange",r),r.add(e)}}function Up(n){return n.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}const lw="framerAppearId",$y="data-"+Up(lw);function Ky(n){return n.props[$y]}function uw({protectedKeys:n,needsAnimating:e},t){const r=n.hasOwnProperty(t)&&e[t]!==!0;return e[t]=!1,r}function Zy(n,e,{delay:t=0,transitionOverride:r,type:o}={}){let{transition:a,transitionEnd:u,...c}=e;const d=n.getDefaultTransition();a=a?jy(a,d):d;const h=a==null?void 0:a.reduceMotion,p=a==null?void 0:a.skipAnimations;r&&(a=r);const g=[],v=o&&n.animationState&&n.animationState.getState()[o],x=a==null?void 0:a.path;x&&x.animateVisualElement(n,c,a,t,g);for(const M in c){const E=n.getValue(M,n.latestValues[M]??null),S=c[M];if(S===void 0||v&&uw(v,M))continue;const y={delay:t,...Dp(a||{},M)};p&&(y.skipAnimations=!0);const b=E.get();if(b!==void 0&&!E.isAnimating()&&!Array.isArray(S)&&S===b&&!y.velocity){wt.update(()=>E.set(S));continue}let P=!1;if(window.MotionHandoffAnimation){const O=Ky(n);if(O){const U=window.MotionHandoffAnimation(O,M,wt);U!==null&&(y.startTime=U,P=!0)}}ph(n,M);const A=h??n.shouldReduceMotion;E.start(Lp(M,E,S,A&&qy.has(M)?{type:!1}:y,n,P));const k=E.animation;k&&g.push(k)}if(u){const M=()=>wt.update(()=>{u&&ow(n,u)});g.length?Promise.all(g).then(M):M()}return g}function mh(n,e,t={}){var d;const r=Ds(n,e,t.type==="exit"?(d=n.presenceContext)==null?void 0:d.custom:void 0);let{transition:o=n.getDefaultTransition()||{}}=r||{};t.transitionOverride&&(o=t.transitionOverride);const a=r?()=>Promise.all(Zy(n,r,t)):()=>Promise.resolve(),u=n.variantChildren&&n.variantChildren.size?(h=0)=>{const{delayChildren:p=0,staggerChildren:g,staggerDirection:v}=o;return cw(n,e,h,p,g,v,t)}:()=>Promise.resolve(),{when:c}=o;if(c){const[h,p]=c==="beforeChildren"?[a,u]:[u,a];return h().then(()=>p())}else return Promise.all([a(),u(t.delay)])}function cw(n,e,t=0,r=0,o=0,a=1,u){const c=[];for(const d of n.variantChildren)d.notify("AnimationStart",e),c.push(mh(d,e,{...u,delay:t+(typeof r=="function"?0:r)+Xy(n.variantChildren,d,r,o,a)}).then(()=>d.notify("AnimationComplete",e)));return Promise.all(c)}function fw(n,e,t={}){n.notify("AnimationStart",e);let r;if(Array.isArray(e)){const o=e.map(a=>mh(n,a,t));r=Promise.all(o)}else if(typeof e=="string")r=mh(n,e,t);else{const o=typeof e=="function"?Ds(n,e,t.custom):e;r=Promise.all(Zy(n,o,t))}return r.then(()=>{n.notify("AnimationComplete",e)})}const dw={test:n=>n==="auto",parse:n=>n},Qy=n=>e=>e.test(n),Jy=[zo,We,Gi,ur,zE,VE,dw],Jv=n=>Jy.find(Qy(n));function hw(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||cy(n):!0}const pw=new Set(["brightness","contrast","saturate","opacity"]);function mw(n){const[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;const[r]=t.match(Mp)||[];if(!r)return n;const o=t.replace(r,"");let a=pw.has(e)?1:0;return r!==t&&(a*=100),e+"("+a+o+")"}const gw=/\b([a-z-]*)\(.*?\)/gu,gh={...Ri,getAnimatableNone:n=>{const e=n.match(gw);return e?e.map(mw).join(" "):n}},vh={...Ri,getAnimatableNone:n=>{const e=Ri.parse(n);return Ri.createTransformer(n)(e.map(r=>typeof r=="number"?0:typeof r=="object"?{...r,alpha:1}:r))}},e0={...zo,transform:Math.round},vw={rotate:ur,pathRotation:ur,rotateX:ur,rotateY:ur,rotateZ:ur,scale:hu,scaleX:hu,scaleY:hu,scaleZ:hu,skew:ur,skewX:ur,skewY:ur,distance:We,translateX:We,translateY:We,translateZ:We,x:We,y:We,z:We,perspective:We,transformPerspective:We,opacity:za,originX:Vv,originY:Vv,originZ:We},rc={borderWidth:We,borderTopWidth:We,borderRightWidth:We,borderBottomWidth:We,borderLeftWidth:We,borderRadius:We,borderTopLeftRadius:We,borderTopRightRadius:We,borderBottomRightRadius:We,borderBottomLeftRadius:We,width:We,maxWidth:We,height:We,maxHeight:We,top:We,right:We,bottom:We,left:We,inset:We,insetBlock:We,insetBlockStart:We,insetBlockEnd:We,insetInline:We,insetInlineStart:We,insetInlineEnd:We,padding:We,paddingTop:We,paddingRight:We,paddingBottom:We,paddingLeft:We,paddingBlock:We,paddingBlockStart:We,paddingBlockEnd:We,paddingInline:We,paddingInlineStart:We,paddingInlineEnd:We,margin:We,marginTop:We,marginRight:We,marginBottom:We,marginLeft:We,marginBlock:We,marginBlockStart:We,marginBlockEnd:We,marginInline:We,marginInlineStart:We,marginInlineEnd:We,fontSize:We,backgroundPositionX:We,backgroundPositionY:We,...vw,zIndex:e0,fillOpacity:za,strokeOpacity:za,numOctaves:e0},_w={...rc,color:en,backgroundColor:en,outlineColor:en,fill:en,stroke:en,borderColor:en,borderTopColor:en,borderRightColor:en,borderBottomColor:en,borderLeftColor:en,filter:gh,WebkitFilter:gh,mask:vh,WebkitMask:vh},ex=n=>_w[n],yw=new Set([gh,vh]);function tx(n,e){let t=ex(n);return yw.has(t)||(t=Ri),t.getAnimatableNone?t.getAnimatableNone(e):void 0}const xw=new Set(["auto","none","0"]);function Sw(n,e,t){let r=0,o;for(;r<n.length&&!o;){const a=n[r];typeof a=="string"&&!xw.has(a)&&Uo(a).values.length&&(o=n[r]),r++}if(o&&t)for(const a of e)n[a]=tx(t,o)}class Mw extends Rp{constructor(e,t,r,o,a){super(e,t,r,o,a,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:t,name:r}=this;if(!t||!t.current)return;super.readKeyframes();for(let p=0;p<e.length;p++){let g=e[p];if(typeof g=="string"&&(g=g.trim(),Sp(g))){const v=Yy(g,t.current);v!==void 0&&(e[p]=v),p===e.length-1&&(this.finalKeyframe=g)}}if(this.resolveNoneKeyframes(),!qy.has(r)||e.length!==2)return;const[o,a]=e,u=Jv(o),c=Jv(a),d=Bv(o),h=Bv(a);if(d!==h&&jr[r]){this.needsMeasurement=!0;return}if(u!==c)if(qv(u)&&qv(c))for(let p=0;p<e.length;p++){const g=e[p];typeof g=="string"&&(e[p]=parseFloat(g))}else jr[r]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:t}=this,r=[];for(let o=0;o<e.length;o++)(e[o]===null||hw(e[o]))&&r.push(o);r.length&&Sw(e,r,t)}measureInitialState(){const{element:e,unresolvedKeyframes:t,name:r}=this;if(!e||!e.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=jr[r](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;const o=t[t.length-1];o!==void 0&&e.getValue(r,o).jump(o,!1)}measureEndState(){var c;const{element:e,name:t,unresolvedKeyframes:r}=this;if(!e||!e.current)return;const o=e.getValue(t);o&&o.jump(this.measuredOrigin,!1);const a=r.length-1,u=r[a];r[a]=jr[t](e.measureViewportBox(),window.getComputedStyle(e.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),(c=this.removedTransforms)!=null&&c.length&&this.removedTransforms.forEach(([d,h])=>{e.getValue(d).set(h)}),this.resolveNoneKeyframes()}}const Np=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function nx(n,e,t){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){const o=document.querySelectorAll(n);return o?Array.from(o):[]}return Array.from(n).filter(r=>r!=null)}const _h=(n,e)=>e&&typeof n=="number"?e.transform(n):n;function ix(n){return uy(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}const{schedule:No,cancel:rx}=My(queueMicrotask,!1),Ti={x:!1,y:!1};function sx(){return Ti.x||Ti.y}function Ew(n){return n==="x"||n==="y"?Ti[n]?null:(Ti[n]=!0,()=>{Ti[n]=!1}):Ti.x||Ti.y?null:(Ti.x=Ti.y=!0,()=>{Ti.x=Ti.y=!1})}function ox(n,e){const t=nx(n),r=new AbortController,o={passive:!0,...e,signal:r.signal};return[t,o,()=>r.abort()]}function Tw(n){return!(n.pointerType==="touch"||sx())}function ww(n,e,t={}){const[r,o,a]=ox(n,t);return r.forEach(u=>{let c=!1,d=!1,h;const p=()=>{u.removeEventListener("pointerleave",M)},g=S=>{h&&(h(S),h=void 0),p()},v=S=>{c=!1,window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),d&&(d=!1,g(S))},x=()=>{c=!0,window.addEventListener("pointerup",v,o),window.addEventListener("pointercancel",v,o)},M=S=>{if(S.pointerType!=="touch"){if(c){d=!0;return}g(S)}},E=S=>{if(!Tw(S))return;d=!1;const y=e(u,S);typeof y=="function"&&(h=y,u.addEventListener("pointerleave",M,o))};u.addEventListener("pointerenter",E,o),u.addEventListener("pointerdown",x,o)}),a}const ax=(n,e)=>e?n===e?!0:ax(n,e.parentElement):!1,Fp=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,Aw=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Cw(n){return Aw.has(n.tagName)||n.isContentEditable===!0}const Rw=new Set(["INPUT","SELECT","TEXTAREA"]);function Pw(n){return Rw.has(n.tagName)||n.isContentEditable===!0}const Vu=new WeakSet;function t0(n){return e=>{e.key==="Enter"&&n(e)}}function hd(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const bw=(n,e)=>{const t=n.currentTarget;if(!t)return;const r=t0(()=>{if(Vu.has(t))return;hd(t,"down");const o=t0(()=>{hd(t,"up")}),a=()=>hd(t,"cancel");t.addEventListener("keyup",o,e),t.addEventListener("blur",a,e)});t.addEventListener("keydown",r,e),t.addEventListener("blur",()=>t.removeEventListener("keydown",r),e)};function n0(n){return Fp(n)&&!sx()}const i0=new WeakSet;function Dw(n,e,t={}){const[r,o,a]=ox(n,t),u=c=>{const d=c.currentTarget;if(!n0(c)||i0.has(c))return;Vu.add(d),t.stopPropagation&&i0.add(c);const h=e(d,c),p={...o,capture:!0},g=(M,E)=>{window.removeEventListener("pointerup",v,p),window.removeEventListener("pointercancel",x,p),Vu.has(d)&&Vu.delete(d),n0(M)&&typeof h=="function"&&h(M,{success:E})},v=M=>{g(M,d===window||d===document||t.useGlobalTarget||ax(d,M.target))},x=M=>{g(M,!1)};window.addEventListener("pointerup",v,p),window.addEventListener("pointercancel",x,p)};return r.forEach(c=>{(t.useGlobalTarget?window:c).addEventListener("pointerdown",u,o),ix(c)&&(c.addEventListener("focus",h=>bw(h,o)),!Cw(c)&&!c.hasAttribute("tabindex")&&(c.tabIndex=0))}),a}function Op(n){return uy(n)&&"ownerSVGElement"in n}const zu=new WeakMap;let Wr;const lx=(n,e,t)=>(r,o)=>o&&o[0]?o[0][n+"Size"]:Op(r)&&"getBBox"in r?r.getBBox()[e]:r[t],Lw=lx("inline","width","offsetWidth"),Iw=lx("block","height","offsetHeight");function Uw({target:n,borderBoxSize:e}){var t;(t=zu.get(n))==null||t.forEach(r=>{r(n,{get width(){return Lw(n,e)},get height(){return Iw(n,e)}})})}function Nw(n){n.forEach(Uw)}function Fw(){typeof ResizeObserver>"u"||(Wr=new ResizeObserver(Nw))}function Ow(n,e){Wr||Fw();const t=nx(n);return t.forEach(r=>{let o=zu.get(r);o||(o=new Set,zu.set(r,o)),o.add(e),Wr==null||Wr.observe(r)}),()=>{t.forEach(r=>{const o=zu.get(r);o==null||o.delete(e),o!=null&&o.size||Wr==null||Wr.unobserve(r)})}}const Hu=new Set;let wo;function kw(){wo=()=>{const n={get width(){return window.innerWidth},get height(){return window.innerHeight}};Hu.forEach(e=>e(n))},window.addEventListener("resize",wo)}function Bw(n){return Hu.add(n),wo||kw(),()=>{Hu.delete(n),!Hu.size&&typeof wo=="function"&&(window.removeEventListener("resize",wo),wo=void 0)}}function yh(n,e){return typeof n=="function"?Bw(n):Ow(n,e)}function ux(n,e){let t;const r=()=>{const{currentTime:o}=e,u=(o===null?0:o.value)/100;t!==u&&n(u),t=u};return wt.preUpdate(r,!0),()=>hi(r)}function Vw(n){return Op(n)&&n.tagName==="svg"}function zw(...n){const e=!Array.isArray(n[0]),t=e?0:-1,r=n[0+t],o=n[1+t],a=n[2+t],u=n[3+t],c=Ap(o,a,u);return e?c(r):c}const Hw=[...Jy,en,Ri],Gw=n=>Hw.find(Qy(n)),r0=()=>({translate:0,scale:1,origin:0,originPoint:0}),Ao=()=>({x:r0(),y:r0()}),s0=()=>({min:0,max:0}),rn=()=>({x:s0(),y:s0()}),Ww=new WeakMap;function vc(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}function Ha(n){return typeof n=="string"||Array.isArray(n)}const kp=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Bp=["initial",...kp];function _c(n){return vc(n.animate)||Bp.some(e=>Ha(n[e]))}function cx(n){return!!(_c(n)||n.variants)}function Xw(n,e,t){for(const r in e){const o=e[r],a=t[r];if(xn(o))n.addValue(r,o);else if(xn(a))n.addValue(r,Ai(o,{owner:n}));else if(a!==o)if(n.hasValue(r)){const u=n.getValue(r);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=n.getStaticValue(r);n.addValue(r,Ai(u!==void 0?u:o,{owner:n}))}}for(const r in t)e[r]===void 0&&n.removeValue(r);return e}const sc={current:null},Vp={current:!1},jw=typeof window<"u";function fx(){if(Vp.current=!0,!!jw)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),e=()=>sc.current=n.matches;n.addEventListener("change",e),e()}else sc.current=!1}const o0=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let oc={};function dx(n){oc=n}function Yw(){return oc}class qw{scrapeMotionValuesFromProps(e,t,r){return{}}constructor({parent:e,props:t,presenceContext:r,reducedMotionConfig:o,skipAnimations:a,blockInitialAnimation:u,visualState:c},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Rp,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const x=Nn.now();this.renderScheduledAt<x&&(this.renderScheduledAt=x,wt.render(this.render,!1,!0))};const{latestValues:h,renderState:p}=c;this.latestValues=h,this.baseTarget={...h},this.initialValues=t.initial?{...h}:{},this.renderState=p,this.parent=e,this.props=t,this.presenceContext=r,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.skipAnimationsConfig=a,this.options=d,this.blockInitialAnimation=!!u,this.isControllingVariants=_c(t),this.isVariantNode=cx(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:g,...v}=this.scrapeMotionValuesFromProps(t,{},this);for(const x in v){const M=v[x];h[x]!==void 0&&xn(M)&&M.set(h[x])}}mount(e){var t,r;if(this.hasBeenMounted)for(const o in this.initialValues)(t=this.values.get(o))==null||t.jump(this.initialValues[o]),this.latestValues[o]=this.initialValues[o];this.current=e,Ww.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((o,a)=>this.bindToMotionValue(a,o)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(Vp.current||fx(),this.shouldReduceMotion=sc.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(r=this.parent)==null||r.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var e;this.projection&&this.projection.unmount(),hi(this.notifyUpdate),hi(this.render),this.valueSubscriptions.forEach(t=>t()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(e=this.parent)==null||e.removeChild(this);for(const t in this.events)this.events[t].clear();for(const t in this.features){const r=this.features[t];r&&(r.unmount(),r.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,t){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),t.accelerate&&Wy.has(e)&&this.current instanceof HTMLElement){const{factory:u,keyframes:c,times:d,ease:h,duration:p}=t.accelerate,g=new Hy({element:this.current,name:e,keyframes:c,times:d,ease:h,duration:ni(p)}),v=u(g);this.valueSubscriptions.set(e,()=>{v(),g.cancel()});return}const r=Go.has(e);r&&this.onBindTransform&&this.onBindTransform();const o=t.on("change",u=>{this.latestValues[e]=u,this.props.onUpdate&&wt.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let a;typeof window<"u"&&window.MotionCheckAppearSync&&(a=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{o(),a&&a()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in oc){const t=oc[e];if(!t)continue;const{isEnabled:r,Feature:o}=t;if(!this.features[e]&&o&&r(this.props)&&(this.features[e]=new o(this)),this.features[e]){const a=this.features[e];a.isMounted?a.update():(a.mount(),a.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):rn()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let r=0;r<o0.length;r++){const o=o0[r];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const a="on"+o,u=e[a];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=Xw(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){const r=this.values.get(e);t!==r&&(r&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);const t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let r=this.values.get(e);return r===void 0&&t!==void 0&&(r=Ai(t===null?void 0:t,{owner:this}),this.addValue(e,r)),r}readValue(e,t){let r=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return r!=null&&(typeof r=="string"&&(ly(r)||cy(r))?r=parseFloat(r):!Gw(r)&&Ri.test(t)&&(r=tx(e,t)),this.setBaseTarget(e,xn(r)?r.get():r)),xn(r)?r.get():r}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var a;const{initial:t}=this.props;let r;if(typeof t=="string"||typeof t=="object"){const u=Ip(this.props,t,(a=this.presenceContext)==null?void 0:a.custom);u&&(r=u[e])}if(t&&r!==void 0)return r;const o=this.getBaseTargetFromProps(this.props,e);return o!==void 0&&!xn(o)?o:this.initialValues[e]!==void 0&&r===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new vp),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}scheduleRenderMicrotask(){No.render(this.render)}}class hx extends qw{constructor(){super(...arguments),this.KeyframeResolver=Mw}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){const r=e.style;return r?r[t]:void 0}removeValueFromRenderState(e,{vars:t,style:r}){delete t[e],delete r[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;xn(e)&&(this.childSubscription=e.on("change",t=>{this.current&&(this.current.textContent=`${t}`)}))}}class Qr{constructor(e){this.isMounted=!1,this.node=e}update(){}}function px({top:n,left:e,right:t,bottom:r}){return{x:{min:e,max:t},y:{min:n,max:r}}}function $w({x:n,y:e}){return{top:e.min,right:n.max,bottom:e.max,left:n.min}}function Kw(n,e){if(!e)return n;const t=e({x:n.left,y:n.top}),r=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:r.y,right:r.x}}function pd(n){return n===void 0||n===1}function xh({scale:n,scaleX:e,scaleY:t}){return!pd(n)||!pd(e)||!pd(t)}function xs(n){return xh(n)||mx(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function mx(n){return a0(n.x)||a0(n.y)}function a0(n){return n&&n!=="0%"}function ac(n,e,t){const r=n-t,o=e*r;return t+o}function l0(n,e,t,r,o){return o!==void 0&&(n=ac(n,o,r)),ac(n,t,r)+e}function Sh(n,e=0,t=1,r,o){n.min=l0(n.min,e,t,r,o),n.max=l0(n.max,e,t,r,o)}function gx(n,{x:e,y:t}){Sh(n.x,e.translate,e.scale,e.originPoint),Sh(n.y,t.translate,t.scale,t.originPoint)}const u0=.999999999999,c0=1.0000000000001;function Zw(n,e,t,r=!1){var c;const o=t.length;if(!o)return;e.x=e.y=1;let a,u;for(let d=0;d<o;d++){a=t[d],u=a.projectionDelta;const{visualElement:h}=a.options;h&&h.props.style&&h.props.style.display==="contents"||(r&&a.options.layoutScroll&&a.scroll&&a!==a.root&&(ki(n.x,-a.scroll.offset.x),ki(n.y,-a.scroll.offset.y)),u&&(e.x*=u.x.scale,e.y*=u.y.scale,gx(n,u)),r&&xs(a.latestValues)&&Gu(n,a.latestValues,(c=a.layout)==null?void 0:c.layoutBox))}e.x<c0&&e.x>u0&&(e.x=1),e.y<c0&&e.y>u0&&(e.y=1)}function ki(n,e){n.min+=e,n.max+=e}function f0(n,e,t,r,o=.5){const a=Ft(n.min,n.max,o);Sh(n,e,t,a,r)}function d0(n,e){return typeof n=="string"?parseFloat(n)/100*(e.max-e.min):n}function Gu(n,e,t){const r=t??n;f0(n.x,d0(e.x,r.x),e.scaleX,e.scale,e.originX),f0(n.y,d0(e.y,r.y),e.scaleY,e.scale,e.originY)}function vx(n,e){return px(Kw(n.getBoundingClientRect(),e))}function Qw(n,e,t){const r=vx(n,t),{scroll:o}=e;return o&&(ki(r.x,o.offset.x),ki(r.y,o.offset.y)),r}const Jw={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},e1=Ho.length;function t1(n,e,t){let r="",o=!0;for(let u=0;u<e1;u++){const c=Ho[u],d=n[c];if(d===void 0)continue;let h=!0;if(typeof d=="number")h=d===(c.startsWith("scale")?1:0);else{const p=parseFloat(d);h=c.startsWith("scale")?p===1:p===0}if(!h||t){const p=_h(d,rc[c]);if(!h){o=!1;const g=Jw[c]||c;r+=`${g}(${p}) `}t&&(e[c]=p)}}const a=n.pathRotation;return a&&(o=!1,r+=`rotate(${_h(a,rc.pathRotation)}) `),r=r.trim(),t?r=t(e,o?"":r):o&&(r="none"),r}function zp(n,e,t){const{style:r,vars:o,transformOrigin:a}=n;let u=!1,c=!1;for(const d in e){const h=e[d];if(Go.has(d)){u=!0;continue}else if(Ty(d)){o[d]=h;continue}else{const p=_h(h,rc[d]);d.startsWith("origin")?(c=!0,a[d]=p):r[d]=p}}if(e.transform||(u||t?r.transform=t1(e,n.transform,t):r.transform&&(r.transform="none")),c){const{originX:d="50%",originY:h="50%",originZ:p=0}=a;r.transformOrigin=`${d} ${h} ${p}`}}function _x(n,{style:e,vars:t},r,o){const a=n.style;let u;for(u in e)a[u]=e[u];o==null||o.applyProjectionStyles(a,r);for(u in t)a.setProperty(u,t[u])}function h0(n,e){return e.max===e.min?0:n/(e.max-e.min)*100}const wa={correct:(n,e)=>{if(!e.target)return n;if(typeof n=="string")if(We.test(n))n=parseFloat(n);else return n;const t=h0(n,e.target.x),r=h0(n,e.target.y);return`${t}% ${r}%`}},n1={correct:(n,{treeScale:e,projectionDelta:t})=>{const r=n,o=Ri.parse(n);if(o.length>5)return r;const a=Ri.createTransformer(n),u=typeof o[0]!="number"?1:0,c=t.x.scale*e.x,d=t.y.scale*e.y;o[0+u]/=c,o[1+u]/=d;const h=Ft(c,d,.5);return typeof o[2+u]=="number"&&(o[2+u]/=h),typeof o[3+u]=="number"&&(o[3+u]/=h),a(o)}},Mh={borderRadius:{...wa,applyTo:[...Np]},borderTopLeftRadius:wa,borderTopRightRadius:wa,borderBottomLeftRadius:wa,borderBottomRightRadius:wa,boxShadow:n1};function yx(n,{layout:e,layoutId:t}){return Go.has(n)||n.startsWith("origin")||(e||t!==void 0)&&(!!Mh[n]||n==="opacity")}function Hp(n,e,t){var u;const r=n.style,o=e==null?void 0:e.style,a={};if(!r)return a;for(const c in r)(xn(r[c])||o&&xn(o[c])||yx(c,n)||((u=t==null?void 0:t.getValue(c))==null?void 0:u.liveStyle)!==void 0)&&(a[c]=r[c]);return a}function i1(n){return window.getComputedStyle(n)}class r1 extends hx{constructor(){super(...arguments),this.type="html",this.renderInstance=_x}mount(e){mc(!!e.style),super.mount(e)}readValueFromInstance(e,t){var r;if(Go.has(t))return(r=this.projection)!=null&&r.isProjecting?ah(t):wT(e,t);{const o=i1(e),a=(Ty(t)?o.getPropertyValue(t):o[t])||0;return typeof a=="string"?a.trim():a}}measureInstanceViewportBox(e,{transformPagePoint:t}){return vx(e,t)}build(e,t,r){zp(e,t,r.transformTemplate)}scrapeMotionValuesFromProps(e,t,r){return Hp(e,t,r)}}const s1={offset:"stroke-dashoffset",array:"stroke-dasharray"},o1={offset:"strokeDashoffset",array:"strokeDasharray"};function a1(n,e,t=1,r=0,o=!0){n.pathLength=1;const a=o?s1:o1;n[a.offset]=`${-r}`,n[a.array]=`${e} ${t}`}const l1=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function xx(n,{attrX:e,attrY:t,attrScale:r,pathLength:o,pathSpacing:a=1,pathOffset:u=0,...c},d,h,p){if(zp(n,c,h),d){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:g,style:v}=n;g.transform&&(v.transform=g.transform,delete g.transform),(v.transform||g.transformOrigin)&&(v.transformOrigin=g.transformOrigin??"50% 50%",delete g.transformOrigin),v.transform&&(v.transformBox=(p==null?void 0:p.transformBox)??"fill-box",delete g.transformBox);for(const x of l1)g[x]!==void 0&&(v[x]=g[x],delete g[x]);e!==void 0&&(g.x=e),t!==void 0&&(g.y=t),r!==void 0&&(g.scale=r),o!==void 0&&a1(g,o,a,u,!1)}const Sx=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),Mx=n=>typeof n=="string"&&n.toLowerCase()==="svg";function u1(n,e,t,r){_x(n,e,void 0,r);for(const o in e.attrs)n.setAttribute(Sx.has(o)?o:Up(o),e.attrs[o])}function Ex(n,e,t){const r=Hp(n,e,t);for(const o in n)if(xn(n[o])||xn(e[o])){const a=Ho.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;r[a]=n[o]}return r}class c1 extends hx{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=rn}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(Go.has(t)){const r=ex(t);return r&&r.default||0}return t=Sx.has(t)?t:Up(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,r){return Ex(e,t,r)}build(e,t,r){xx(e,t,this.isSVGTag,r.transformTemplate,r.style)}renderInstance(e,t,r,o){u1(e,t,r,o)}mount(e){this.isSVGTag=Mx(e.tagName),super.mount(e)}}const f1=Bp.length;function Tx(n){if(!n)return;if(!n.isControllingVariants){const t=n.parent?Tx(n.parent)||{}:{};return n.props.initial!==void 0&&(t.initial=n.props.initial),t}const e={};for(let t=0;t<f1;t++){const r=Bp[t],o=n.props[r];(Ha(o)||o===!1)&&(e[r]=o)}return e}function wx(n,e){if(!Array.isArray(e))return!1;const t=e.length;if(t!==n.length)return!1;for(let r=0;r<t;r++)if(e[r]!==n[r])return!1;return!0}const d1=[...kp].reverse(),h1=kp.length;function p1(n){return e=>Promise.all(e.map(({animation:t,options:r})=>fw(n,t,r)))}function m1(n){let e=p1(n),t=p0(),r=!0,o=!1;const a=h=>(p,g)=>{var x;const v=Ds(n,g,h==="exit"?(x=n.presenceContext)==null?void 0:x.custom:void 0);if(v){const{transition:M,transitionEnd:E,...S}=v;p={...p,...S,...E}}return p};function u(h){e=h(n)}function c(h){const{props:p}=n,g=Tx(n.parent)||{},v=[],x=new Set;let M={},E=1/0;for(let y=0;y<h1;y++){const b=d1[y],P=t[b],A=p[b]!==void 0?p[b]:g[b],k=Ha(A),O=b===h?P.isActive:null;O===!1&&(E=y);let U=A===g[b]&&A!==p[b]&&k;if(U&&(r||o)&&n.manuallyAnimateOnMount&&(U=!1),P.protectedKeys={...M},!P.isActive&&O===null||!A&&!P.prevProp||vc(A)||typeof A=="boolean")continue;if(b==="exit"&&P.isActive&&O!==!0){P.prevResolvedValues&&(M={...M,...P.prevResolvedValues});continue}const V=g1(P.prevProp,A);let D=V||b===h&&P.isActive&&!U&&k||y>E&&k,C=!1;const B=Array.isArray(A)?A:[A];let oe=B.reduce(a(b),{});O===!1&&(oe={});const{prevResolvedValues:K={}}=P,le={...K,...oe},ce=N=>{D=!0,x.has(N)&&(C=!0,x.delete(N)),P.needsAnimating[N]=!0;const re=n.getValue(N);re&&(re.liveStyle=!1)};for(const N in le){const re=oe[N],te=K[N];if(M.hasOwnProperty(N))continue;let F=!1;hh(re)&&hh(te)?F=!wx(re,te)||V:F=re!==te,F?re!=null?ce(N):x.add(N):re!==void 0&&x.has(N)?ce(N):P.protectedKeys[N]=!0}P.prevProp=A,P.prevResolvedValues=oe,P.isActive&&(M={...M,...oe}),(r||o)&&n.blockInitialAnimation&&(D=!1);const ae=U&&V;D&&(!ae||C)&&v.push(...B.map(N=>{const re={type:b};if(typeof N=="string"&&(r||o)&&!ae&&n.manuallyAnimateOnMount&&n.parent){const{parent:te}=n,F=Ds(te,N);if(te.enteringChildren&&F){const{delayChildren:ee}=F.transition||{};re.delay=Xy(te.enteringChildren,n,ee)}}return{animation:N,options:re}}))}if(x.size){const y={};if(typeof p.initial!="boolean"){const b=Ds(n,Array.isArray(p.initial)?p.initial[0]:p.initial);b&&b.transition&&(y.transition=b.transition)}x.forEach(b=>{const P=n.getBaseTarget(b),A=n.getValue(b);A&&(A.liveStyle=!0),y[b]=P??null}),v.push({animation:y})}let S=!!v.length;return r&&(p.initial===!1||p.initial===p.animate)&&!n.manuallyAnimateOnMount&&(S=!1),r=!1,o=!1,S?e(v):Promise.resolve()}function d(h,p){var v;if(t[h].isActive===p)return Promise.resolve();(v=n.variantChildren)==null||v.forEach(x=>{var M;return(M=x.animationState)==null?void 0:M.setActive(h,p)}),t[h].isActive=p;const g=c(h);for(const x in t)t[x].protectedKeys={};return g}return{animateChanges:c,setActive:d,setAnimateFunction:u,getState:()=>t,reset:()=>{t=p0(),o=!0}}}function g1(n,e){return typeof e=="string"?e!==n:Array.isArray(e)?!wx(e,n):!1}function hs(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function p0(){return{animate:hs(!0),whileInView:hs(),whileHover:hs(),whileTap:hs(),whileDrag:hs(),whileFocus:hs(),exit:hs()}}function Eh(n,e){n.min=e.min,n.max=e.max}function xi(n,e){Eh(n.x,e.x),Eh(n.y,e.y)}function m0(n,e){n.translate=e.translate,n.scale=e.scale,n.originPoint=e.originPoint,n.origin=e.origin}const Ax=1e-4,v1=1-Ax,_1=1+Ax,Cx=.01,y1=0-Cx,x1=0+Cx;function Fn(n){return n.max-n.min}function S1(n,e,t){return Math.abs(n-e)<=t}function g0(n,e,t,r=.5){n.origin=r,n.originPoint=Ft(e.min,e.max,n.origin),n.scale=Fn(t)/Fn(e),n.translate=Ft(t.min,t.max,n.origin)-n.originPoint,(n.scale>=v1&&n.scale<=_1||isNaN(n.scale))&&(n.scale=1),(n.translate>=y1&&n.translate<=x1||isNaN(n.translate))&&(n.translate=0)}function Fa(n,e,t,r){g0(n.x,e.x,t.x,r?r.originX:void 0),g0(n.y,e.y,t.y,r?r.originY:void 0)}function v0(n,e,t,r=0){const o=r?Ft(t.min,t.max,r):t.min;n.min=o+e.min,n.max=n.min+Fn(e)}function M1(n,e,t,r){v0(n.x,e.x,t.x,r==null?void 0:r.x),v0(n.y,e.y,t.y,r==null?void 0:r.y)}function _0(n,e,t,r=0){const o=r?Ft(t.min,t.max,r):t.min;n.min=e.min-o,n.max=n.min+Fn(e)}function lc(n,e,t,r){_0(n.x,e.x,t.x,r==null?void 0:r.x),_0(n.y,e.y,t.y,r==null?void 0:r.y)}function y0(n,e,t,r,o){return n-=e,n=ac(n,1/t,r),o!==void 0&&(n=ac(n,1/o,r)),n}function E1(n,e=0,t=1,r=.5,o,a=n,u=n){if(Gi.test(e)&&(e=parseFloat(e),e=Ft(u.min,u.max,e/100)-u.min),typeof e!="number")return;let c=Ft(a.min,a.max,r);n===a&&(c-=e),n.min=y0(n.min,e,t,c,o),n.max=y0(n.max,e,t,c,o)}function x0(n,e,[t,r,o],a,u){E1(n,e[t],e[r],e[o],e.scale,a,u)}const T1=["x","scaleX","originX"],w1=["y","scaleY","originY"];function S0(n,e,t,r){x0(n.x,e,T1,t?t.x:void 0,r?r.x:void 0),x0(n.y,e,w1,t?t.y:void 0,r?r.y:void 0)}function M0(n){return n.translate===0&&n.scale===1}function Rx(n){return M0(n.x)&&M0(n.y)}function E0(n,e){return n.min===e.min&&n.max===e.max}function A1(n,e){return E0(n.x,e.x)&&E0(n.y,e.y)}function T0(n,e){return Math.round(n.min)===Math.round(e.min)&&Math.round(n.max)===Math.round(e.max)}function Px(n,e){return T0(n.x,e.x)&&T0(n.y,e.y)}function w0(n){return Fn(n.x)/Fn(n.y)}function A0(n,e){return n.translate===e.translate&&n.scale===e.scale&&n.originPoint===e.originPoint}function Oi(n){return[n("x"),n("y")]}function C1(n,e,t){let r="";const o=n.x.translate/e.x,a=n.y.translate/e.y,u=(t==null?void 0:t.z)||0;if((o||a||u)&&(r=`translate3d(${o}px, ${a}px, ${u}px) `),(e.x!==1||e.y!==1)&&(r+=`scale(${1/e.x}, ${1/e.y}) `),t){const{transformPerspective:h,rotate:p,pathRotation:g,rotateX:v,rotateY:x,skewX:M,skewY:E}=t;h&&(r=`perspective(${h}px) ${r}`),p&&(r+=`rotate(${p}deg) `),g&&(r+=`rotate(${g}deg) `),v&&(r+=`rotateX(${v}deg) `),x&&(r+=`rotateY(${x}deg) `),M&&(r+=`skewX(${M}deg) `),E&&(r+=`skewY(${E}deg) `)}const c=n.x.scale*e.x,d=n.y.scale*e.y;return(c!==1||d!==1)&&(r+=`scale(${c}, ${d})`),r||"none"}const R1=Np.length,C0=n=>typeof n=="string"?parseFloat(n):n,R0=n=>typeof n=="number"||We.test(n);function P1(n,e,t,r,o,a){o?(n.opacity=Ft(0,t.opacity??1,b1(r)),n.opacityExit=Ft(e.opacity??1,0,D1(r))):a&&(n.opacity=Ft(e.opacity??1,t.opacity??1,r));for(let u=0;u<R1;u++){const c=Np[u];let d=P0(e,c),h=P0(t,c);if(d===void 0&&h===void 0)continue;d||(d=0),h||(h=0),d===0||h===0||R0(d)===R0(h)?(n[c]=Math.max(Ft(C0(d),C0(h),r),0),(Gi.test(h)||Gi.test(d))&&(n[c]+="%")):n[c]=h}(e.rotate||t.rotate)&&(n.rotate=Ft(e.rotate||0,t.rotate||0,r))}function P0(n,e){return n[e]!==void 0?n[e]:n.borderRadius}const b1=bx(0,.5,_y),D1=bx(.5,.95,Xn);function bx(n,e,t){return r=>r<n?0:r>e?1:t(Io(n,e,r))}function L1(n,e,t){const r=xn(n)?n:Ai(n);return r.start(Lp("",r,e,t)),r.animation}function Ga(n,e,t,r={passive:!0}){return n.addEventListener(e,t,r),()=>n.removeEventListener(e,t,r)}const I1=(n,e)=>n.depth-e.depth;class U1{constructor(){this.children=[],this.isDirty=!1}add(e){gp(this.children,e),this.isDirty=!0}remove(e){Ju(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(I1),this.isDirty=!1,this.children.forEach(e)}}function N1(n,e){const t=Nn.now(),r=({timestamp:o})=>{const a=o-t;a>=e&&(hi(r),n(a-e))};return wt.setup(r,!0),()=>hi(r)}function Wu(n){return xn(n)?n.get():n}class F1{constructor(){this.members=[]}add(e){gp(this.members,e);for(let t=this.members.length-1;t>=0;t--){const r=this.members[t];if(r===e||r===this.lead||r===this.prevLead)continue;const o=r.instance;(!o||o.isConnected===!1)&&!r.snapshot&&(Ju(this.members,r),r.unmount())}e.scheduleRender()}remove(e){if(Ju(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const t=this.members[this.members.length-1];t&&this.promote(t)}}relegate(e){var t;for(let r=this.members.indexOf(e)-1;r>=0;r--){const o=this.members[r];if(o.isPresent!==!1&&((t=o.instance)==null?void 0:t.isConnected)!==!1)return this.promote(o),!0}return!1}promote(e,t){var o;const r=this.lead;if(e!==r&&(this.prevLead=r,this.lead=e,e.show(),r)){r.updateSnapshot(),e.scheduleRender();const{layoutDependency:a}=r.options,{layoutDependency:u}=e.options;(a===void 0||a!==u)&&(e.resumeFrom=r,t&&(r.preserveOpacity=!0),r.snapshot&&(e.snapshot=r.snapshot,e.snapshot.latestValues=r.animationValues||r.latestValues),(o=e.root)!=null&&o.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(e=>{var t,r,o,a,u;(r=(t=e.options).onExitComplete)==null||r.call(t),(u=(o=e.resumingFrom)==null?void 0:(a=o.options).onExitComplete)==null||u.call(a)})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){var e;(e=this.lead)!=null&&e.snapshot&&(this.lead.snapshot=void 0)}}const Xu={hasAnimatedSinceResize:!0,hasEverUpdated:!1},md=["","X","Y","Z"],O1=1e3;let k1=0;function gd(n,e,t,r){const{latestValues:o}=e;o[n]&&(t[n]=o[n],e.setStaticValue(n,0),r&&(r[n]=0))}function Dx(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:e}=n.options;if(!e)return;const t=Ky(e);if(window.MotionHasOptimisedAnimation(t,"transform")){const{layout:o,layoutId:a}=n.options;window.MotionCancelOptimisedAnimation(t,"transform",wt,!(o||a))}const{parent:r}=n;r&&!r.hasCheckedOptimisedAppear&&Dx(r)}function Lx({attachResizeListener:n,defaultParent:e,measureScroll:t,checkIsScrollRoot:r,resetTransform:o}){return class{constructor(u={},c=e==null?void 0:e()){this.id=k1++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(z1),this.nodes.forEach(Y1),this.nodes.forEach(q1),this.nodes.forEach(H1)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=c?c.root||c:this,this.path=c?[...c.path,c]:[],this.parent=c,this.depth=c?c.depth+1:0;for(let d=0;d<this.path.length;d++)this.path[d].shouldResetTransform=!0;this.root===this&&(this.nodes=new U1)}addEventListener(u,c){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new vp),this.eventHandlers.get(u).add(c)}notifyListeners(u,...c){const d=this.eventHandlers.get(u);d&&d.notify(...c)}hasListeners(u){return this.eventHandlers.has(u)}mount(u){if(this.instance)return;this.isSVG=Op(u)&&!Vw(u),this.instance=u;const{layoutId:c,layout:d,visualElement:h}=this.options;if(h&&!h.current&&h.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(d||c)&&(this.isLayoutDirty=!0),n){let p,g=0;const v=()=>this.root.updateBlockedByResize=!1;wt.read(()=>{g=window.innerWidth}),n(u,()=>{const x=window.innerWidth;x!==g&&(g=x,this.root.updateBlockedByResize=!0,p&&p(),p=N1(v,250),Xu.hasAnimatedSinceResize&&(Xu.hasAnimatedSinceResize=!1,this.nodes.forEach(L0)))})}c&&this.root.registerSharedNode(c,this),this.options.animate!==!1&&h&&(c||d)&&this.addEventListener("didUpdate",({delta:p,hasLayoutChanged:g,hasRelativeLayoutChanged:v,layout:x})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const M=this.options.transition||h.getDefaultTransition()||J1,{onLayoutAnimationStart:E,onLayoutAnimationComplete:S}=h.getProps(),y=!this.targetLayout||!Px(this.targetLayout,x),b=!g&&v;if(this.options.layoutRoot||this.resumeFrom||b||g&&(y||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const P={...Dp(M,"layout"),onPlay:E,onComplete:S};(h.shouldReduceMotion||this.options.layoutRoot)&&(P.delay=0,P.type=!1),this.startAnimation(P),this.setAnimationOrigin(p,b,P.path)}else g||L0(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=x})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),hi(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach($1),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&Dx(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let p=0;p<this.path.length;p++){const g=this.path[p];g.shouldResetTransform=!0,(typeof g.latestValues.x=="string"||typeof g.latestValues.y=="string")&&(g.isLayoutDirty=!0),g.updateScroll("snapshot"),g.options.layoutRoot&&g.willUpdate(!1)}const{layoutId:c,layout:d}=this.options;if(c===void 0&&!d)return;const h=this.getTransformTemplate();this.prevTransformTemplateValue=h?h(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const d=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),d&&this.nodes.forEach(W1),this.nodes.forEach(b0);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(D0);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(X1),this.nodes.forEach(j1),this.nodes.forEach(B1),this.nodes.forEach(V1)):this.nodes.forEach(D0),this.clearAllSnapshots();const c=Nn.now();mn.delta=bi(0,1e3/60,c-mn.timestamp),mn.timestamp=c,mn.isProcessing=!0,ad.update.process(mn),ad.preRender.process(mn),ad.render.process(mn),mn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,No.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(G1),this.sharedNodes.forEach(K1)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,wt.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){wt.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Fn(this.snapshot.measuredBox.x)&&!Fn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let d=0;d<this.path.length;d++)this.path[d].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=rn()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:c}=this.options;c&&c.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let c=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(c=!1),c&&this.instance){const d=r(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:d,offset:t(this.instance),wasRoot:this.scroll?this.scroll.isRoot:d}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,c=this.projectionDelta&&!Rx(this.projectionDelta),d=this.getTransformTemplate(),h=d?d(this.latestValues,""):void 0,p=h!==this.prevTransformTemplateValue;u&&this.instance&&(c||xs(this.latestValues)||p)&&(o(this.instance,h),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const c=this.measurePageBox();let d=this.removeElementScroll(c);return u&&(d=this.removeTransform(d)),eA(d),{animationId:this.root.animationId,measuredBox:c,layoutBox:d,latestValues:{},source:this.id}}measurePageBox(){var h;const{visualElement:u}=this.options;if(!u)return rn();const c=u.measureViewportBox();if(!(((h=this.scroll)==null?void 0:h.wasRoot)||this.path.some(tA))){const{scroll:p}=this.root;p&&(ki(c.x,p.offset.x),ki(c.y,p.offset.y))}return c}removeElementScroll(u){var d;const c=rn();if(xi(c,u),(d=this.scroll)!=null&&d.wasRoot)return c;for(let h=0;h<this.path.length;h++){const p=this.path[h],{scroll:g,options:v}=p;p!==this.root&&g&&v.layoutScroll&&(g.wasRoot&&xi(c,u),ki(c.x,g.offset.x),ki(c.y,g.offset.y))}return c}applyTransform(u,c=!1,d){var p,g;const h=d||rn();xi(h,u);for(let v=0;v<this.path.length;v++){const x=this.path[v];!c&&x.options.layoutScroll&&x.scroll&&x!==x.root&&(ki(h.x,-x.scroll.offset.x),ki(h.y,-x.scroll.offset.y)),xs(x.latestValues)&&Gu(h,x.latestValues,(p=x.layout)==null?void 0:p.layoutBox)}return xs(this.latestValues)&&Gu(h,this.latestValues,(g=this.layout)==null?void 0:g.layoutBox),h}removeTransform(u){var d;const c=rn();xi(c,u);for(let h=0;h<this.path.length;h++){const p=this.path[h];if(!xs(p.latestValues))continue;let g;p.instance&&(xh(p.latestValues)&&p.updateSnapshot(),g=rn(),xi(g,p.measurePageBox())),S0(c,p.latestValues,(d=p.snapshot)==null?void 0:d.layoutBox,g)}return xs(this.latestValues)&&S0(c,this.latestValues),c}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==mn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var x;const c=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=c.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=c.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=c.isSharedProjectionDirty);const d=!!this.resumingFrom||this!==c;if(!(u||d&&this.isSharedProjectionDirty||this.isProjectionDirty||(x=this.parent)!=null&&x.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:p,layoutId:g}=this.options;if(!this.layout||!(p||g))return;this.resolvedRelativeTargetAt=mn.timestamp;const v=this.getClosestProjectingParent();v&&this.linkedParentVersion!==v.layoutVersion&&!v.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&v&&v.layout?this.createRelativeTarget(v,this.layout.layoutBox,v.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=rn(),this.targetWithTransforms=rn()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),M1(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):xi(this.target,this.layout.layoutBox),gx(this.target,this.targetDelta)):xi(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&v&&!!v.resumingFrom==!!this.resumingFrom&&!v.options.layoutScroll&&v.target&&this.animationProgress!==1?this.createRelativeTarget(v,this.target,v.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||xh(this.parent.latestValues)||mx(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(u,c,d){this.relativeParent=u,this.linkedParentVersion=u.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=rn(),this.relativeTargetOrigin=rn(),lc(this.relativeTargetOrigin,c,d,this.options.layoutAnchor||void 0),xi(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var M;const u=this.getLead(),c=!!this.resumingFrom||this!==u;let d=!0;if((this.isProjectionDirty||(M=this.parent)!=null&&M.isProjectionDirty)&&(d=!1),c&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===mn.timestamp&&(d=!1),d)return;const{layout:h,layoutId:p}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(h||p))return;xi(this.layoutCorrected,this.layout.layoutBox);const g=this.treeScale.x,v=this.treeScale.y;Zw(this.layoutCorrected,this.treeScale,this.path,c),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=rn());const{target:x}=u;if(!x){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(m0(this.prevProjectionDelta.x,this.projectionDelta.x),m0(this.prevProjectionDelta.y,this.projectionDelta.y)),Fa(this.projectionDelta,this.layoutCorrected,x,this.latestValues),(this.treeScale.x!==g||this.treeScale.y!==v||!A0(this.projectionDelta.x,this.prevProjectionDelta.x)||!A0(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",x))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var c;if((c=this.options.visualElement)==null||c.scheduleRender(),u){const d=this.getStack();d&&d.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Ao(),this.projectionDelta=Ao(),this.projectionDeltaWithTransform=Ao()}setAnimationOrigin(u,c=!1,d){const h=this.snapshot,p=h?h.latestValues:{},g={...this.latestValues},v=Ao();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!c;const x=rn(),M=h?h.source:void 0,E=this.layout?this.layout.source:void 0,S=M!==E,y=this.getStack(),b=!y||y.members.length<=1,P=!!(S&&!b&&this.options.crossfade===!0&&!this.path.some(Q1));this.animationProgress=0;let A;const k=d==null?void 0:d.interpolateProjection(u);this.mixTargetDelta=O=>{const U=O/1e3,V=k==null?void 0:k(U);V?(v.x.translate=V.x,v.x.scale=Ft(u.x.scale,1,U),v.x.origin=u.x.origin,v.x.originPoint=u.x.originPoint,v.y.translate=V.y,v.y.scale=Ft(u.y.scale,1,U),v.y.origin=u.y.origin,v.y.originPoint=u.y.originPoint):(I0(v.x,u.x,U),I0(v.y,u.y,U)),this.setTargetDelta(v),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(lc(x,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),Z1(this.relativeTarget,this.relativeTargetOrigin,x,U),A&&A1(this.relativeTarget,A)&&(this.isProjectionDirty=!1),A||(A=rn()),xi(A,this.relativeTarget)),S&&(this.animationValues=g,P1(g,p,this.latestValues,U,P,b)),V&&V.rotate!==void 0&&(this.animationValues||(this.animationValues=g),this.animationValues.pathRotation=V.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=U},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){var c,d,h;this.notifyListeners("animationStart"),(c=this.currentAnimation)==null||c.stop(),(h=(d=this.resumingFrom)==null?void 0:d.currentAnimation)==null||h.stop(),this.pendingAnimation&&(hi(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=wt.update(()=>{Xu.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Ai(0)),this.motionValue.jump(0,!1),this.currentAnimation=L1(this.motionValue,[0,1e3],{...u,velocity:0,isSync:!0,onUpdate:p=>{this.mixTargetDelta(p),u.onUpdate&&u.onUpdate(p)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(O1),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:c,target:d,layout:h,latestValues:p}=u;if(!(!c||!d||!h)){if(this!==u&&this.layout&&h&&Ix(this.options.animationType,this.layout.layoutBox,h.layoutBox)){d=this.target||rn();const g=Fn(this.layout.layoutBox.x);d.x.min=u.target.x.min,d.x.max=d.x.min+g;const v=Fn(this.layout.layoutBox.y);d.y.min=u.target.y.min,d.y.max=d.y.min+v}xi(c,d),Gu(c,p),Fa(this.projectionDeltaWithTransform,this.layoutCorrected,c,p)}}registerSharedNode(u,c){this.sharedNodes.has(u)||this.sharedNodes.set(u,new F1),this.sharedNodes.get(u).add(c);const h=c.options.initialPromotionConfig;c.promote({transition:h?h.transition:void 0,preserveFollowOpacity:h&&h.shouldPreserveFollowOpacity?h.shouldPreserveFollowOpacity(c):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var c;const{layoutId:u}=this.options;return u?((c=this.getStack())==null?void 0:c.lead)||this:this}getPrevLead(){var c;const{layoutId:u}=this.options;return u?(c=this.getStack())==null?void 0:c.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:c,preserveFollowOpacity:d}={}){const h=this.getStack();h&&h.promote(this,d),u&&(this.projectionDelta=void 0,this.needsReset=!0),c&&this.setOptions({transition:c})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let c=!1;const{latestValues:d}=u;if((d.z||d.rotate||d.rotateX||d.rotateY||d.rotateZ||d.skewX||d.skewY)&&(c=!0),!c)return;const h={};d.z&&gd("z",u,h,this.animationValues);for(let p=0;p<md.length;p++)gd(`rotate${md[p]}`,u,h,this.animationValues),gd(`skew${md[p]}`,u,h,this.animationValues);u.render();for(const p in h)u.setStaticValue(p,h[p]),this.animationValues&&(this.animationValues[p]=h[p]);u.scheduleRender()}applyProjectionStyles(u,c){if(!this.instance||this.isSVG)return;if(!this.isVisible){u.visibility="hidden";return}const d=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,u.visibility="",u.opacity="",u.pointerEvents=Wu(c==null?void 0:c.pointerEvents)||"",u.transform=d?d(this.latestValues,""):"none";return}const h=this.getLead();if(!this.projectionDelta||!this.layout||!h.target){this.options.layoutId&&(u.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,u.pointerEvents=Wu(c==null?void 0:c.pointerEvents)||""),this.hasProjected&&!xs(this.latestValues)&&(u.transform=d?d({},""):"none",this.hasProjected=!1);return}u.visibility="";const p=h.animationValues||h.latestValues;this.applyTransformsToTarget();let g=C1(this.projectionDeltaWithTransform,this.treeScale,p);d&&(g=d(p,g)),u.transform=g;const{x:v,y:x}=this.projectionDelta;u.transformOrigin=`${v.origin*100}% ${x.origin*100}% 0`,h.animationValues?u.opacity=h===this?p.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:p.opacityExit:u.opacity=h===this?p.opacity!==void 0?p.opacity:"":p.opacityExit!==void 0?p.opacityExit:0;for(const M in Mh){if(p[M]===void 0)continue;const{correct:E,applyTo:S,isCSSVariable:y}=Mh[M],b=g==="none"?p[M]:E(p[M],h);if(S){const P=S.length;for(let A=0;A<P;A++)u[S[A]]=b}else y?this.options.visualElement.renderState.vars[M]=b:u[M]=b}this.options.layoutId&&(u.pointerEvents=h===this?Wu(c==null?void 0:c.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var c;return(c=u.currentAnimation)==null?void 0:c.stop()}),this.root.nodes.forEach(b0),this.root.sharedNodes.clear()}}}function B1(n){n.updateLayout()}function V1(n){var t;const e=((t=n.resumeFrom)==null?void 0:t.snapshot)||n.snapshot;if(n.isLead()&&n.layout&&e&&n.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:o}=n.layout,{animationType:a}=n.options,u=e.source!==n.layout.source;if(a==="size")Oi(g=>{const v=u?e.measuredBox[g]:e.layoutBox[g],x=Fn(v);v.min=r[g].min,v.max=v.min+x});else if(a==="x"||a==="y"){const g=a==="x"?"y":"x";Eh(u?e.measuredBox[g]:e.layoutBox[g],r[g])}else Ix(a,e.layoutBox,r)&&Oi(g=>{const v=u?e.measuredBox[g]:e.layoutBox[g],x=Fn(r[g]);v.max=v.min+x,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[g].max=n.relativeTarget[g].min+x)});const c=Ao();Fa(c,r,e.layoutBox);const d=Ao();u?Fa(d,n.applyTransform(o,!0),e.measuredBox):Fa(d,r,e.layoutBox);const h=!Rx(c);let p=!1;if(!n.resumeFrom){const g=n.getClosestProjectingParent();if(g&&!g.resumeFrom){const{snapshot:v,layout:x}=g;if(v&&x){const M=n.options.layoutAnchor||void 0,E=rn();lc(E,e.layoutBox,v.layoutBox,M);const S=rn();lc(S,r,x.layoutBox,M),Px(E,S)||(p=!0),g.options.layoutRoot&&(n.relativeTarget=S,n.relativeTargetOrigin=E,n.relativeParent=g)}}}n.notifyListeners("didUpdate",{layout:r,snapshot:e,delta:d,layoutDelta:c,hasLayoutChanged:h,hasRelativeLayoutChanged:p})}else if(n.isLead()){const{onExitComplete:r}=n.options;r&&r()}n.options.transition=void 0}function z1(n){n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function H1(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function G1(n){n.clearSnapshot()}function b0(n){n.clearMeasurements()}function W1(n){n.isLayoutDirty=!0,n.updateLayout()}function D0(n){n.isLayoutDirty=!1}function X1(n){n.isAnimationBlocked&&n.layout&&!n.isLayoutDirty&&(n.snapshot=n.layout,n.isLayoutDirty=!0)}function j1(n){const{visualElement:e}=n.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),n.resetTransform()}function L0(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function Y1(n){n.resolveTargetDelta()}function q1(n){n.calcProjection()}function $1(n){n.resetSkewAndRotation()}function K1(n){n.removeLeadSnapshot()}function I0(n,e,t){n.translate=Ft(e.translate,0,t),n.scale=Ft(e.scale,1,t),n.origin=e.origin,n.originPoint=e.originPoint}function U0(n,e,t,r){n.min=Ft(e.min,t.min,r),n.max=Ft(e.max,t.max,r)}function Z1(n,e,t,r){U0(n.x,e.x,t.x,r),U0(n.y,e.y,t.y,r)}function Q1(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const J1={duration:.45,ease:[.4,0,.1,1]},N0=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),F0=N0("applewebkit/")&&!N0("chrome/")?Math.round:Xn;function O0(n){n.min=F0(n.min),n.max=F0(n.max)}function eA(n){O0(n.x),O0(n.y)}function Ix(n,e,t){return n==="position"||n==="preserve-aspect"&&!S1(w0(e),w0(t),.2)}function tA(n){var e;return n!==n.root&&((e=n.scroll)==null?void 0:e.wasRoot)}const nA=Lx({attachResizeListener:(n,e)=>Ga(n,"resize",e),measureScroll:()=>{var n,e;return{x:document.documentElement.scrollLeft||((n=document.body)==null?void 0:n.scrollLeft)||0,y:document.documentElement.scrollTop||((e=document.body)==null?void 0:e.scrollTop)||0}},checkIsScrollRoot:()=>!0}),vd={current:void 0},Ux=Lx({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!vd.current){const n=new nA({});n.mount(window),n.setOptions({layoutScroll:!0}),vd.current=n}return vd.current},resetTransform:(n,e)=>{n.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),Gp=Ve.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});function iA(n=!0){const e=Ve.useContext(mp);if(e===null)return[!0,null];const{isPresent:t,onExitComplete:r,register:o}=e,a=Ve.useId();Ve.useEffect(()=>{if(n)return o(a)},[n]);const u=Ve.useCallback(()=>n&&r&&r(a),[a,r,n]);return!t&&r?[!1,u]:[!0]}const Nx=Ve.createContext({strict:!1}),k0={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let B0=!1;function rA(){if(B0)return;const n={};for(const e in k0)n[e]={isEnabled:t=>k0[e].some(r=>!!t[r])};dx(n),B0=!0}function Fx(){return rA(),Yw()}function sA(n){const e=Fx();for(const t in n)e[t]={...e[t],...n[t]};dx(e)}const oA=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function uc(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||oA.has(n)}let Ox=n=>!uc(n);function aA(n){typeof n=="function"&&(Ox=e=>e.startsWith("on")?!uc(e):n(e))}try{aA(require("@emotion/is-prop-valid").default)}catch{}function lA(n,e,t){const r={};for(const o in n)o==="values"&&typeof n.values=="object"||xn(n[o])||(Ox(o)||t===!0&&uc(o)||!e&&!uc(o)||n.draggable&&o.startsWith("onDrag"))&&(r[o]=n[o]);return r}const yc=Ve.createContext({});function uA(n,e){if(_c(n)){const{initial:t,animate:r}=n;return{initial:t===!1||Ha(t)?t:void 0,animate:Ha(r)?r:void 0}}return n.inherit!==!1?e:{}}function cA(n){const{initial:e,animate:t}=uA(n,Ve.useContext(yc));return Ve.useMemo(()=>({initial:e,animate:t}),[V0(e),V0(t)])}function V0(n){return Array.isArray(n)?n.join(" "):n}const Wp=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function kx(n,e,t){for(const r in e)!xn(e[r])&&!yx(r,t)&&(n[r]=e[r])}function fA({transformTemplate:n},e){return Ve.useMemo(()=>{const t=Wp();return zp(t,e,n),Object.assign({},t.vars,t.style)},[e])}function dA(n,e){const t=n.style||{},r={};return kx(r,t,n),Object.assign(r,fA(n,e)),r}function hA(n,e){const t={},r=dA(n,e);return n.drag&&n.dragListener!==!1&&(t.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(t.tabIndex=0),t.style=r,t}const Bx=()=>({...Wp(),attrs:{}});function pA(n,e,t,r){const o=Ve.useMemo(()=>{const a=Bx();return xx(a,e,Mx(r),n.transformTemplate,n.style),{...a.attrs,style:{...a.style}}},[e]);if(n.style){const a={};kx(a,n.style,n),o.style={...a,...o.style}}return o}const mA=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Xp(n){return typeof n!="string"||n.includes("-")?!1:!!(mA.indexOf(n)>-1||/[A-Z]/u.test(n))}function gA(n,e,t,{latestValues:r},o,a=!1,u){const d=(u??Xp(n)?pA:hA)(e,r,o,n),h=lA(e,typeof n=="string",a),p=n!==Ve.Fragment?{...h,...d,ref:t}:{},{children:g}=e,v=Ve.useMemo(()=>xn(g)?g.get():g,[g]);return Ve.createElement(n,{...p,children:v})}function vA({scrapeMotionValuesFromProps:n,createRenderState:e},t,r,o){return{latestValues:_A(t,r,o,n),renderState:e()}}function _A(n,e,t,r){const o={},a=r(n,{});for(const v in a)o[v]=Wu(a[v]);let{initial:u,animate:c}=n;const d=_c(n),h=cx(n);e&&h&&!d&&n.inherit!==!1&&(u===void 0&&(u=e.initial),c===void 0&&(c=e.animate));let p=t?t.initial===!1:!1;p=p||u===!1;const g=p?c:u;if(g&&typeof g!="boolean"&&!vc(g)){const v=Array.isArray(g)?g:[g];for(let x=0;x<v.length;x++){const M=Ip(n,v[x]);if(M){const{transitionEnd:E,transition:S,...y}=M;for(const b in y){let P=y[b];if(Array.isArray(P)){const A=p?P.length-1:0;P=P[A]}P!==null&&(o[b]=P)}for(const b in E)o[b]=E[b]}}}return o}const Vx=n=>(e,t)=>{const r=Ve.useContext(yc),o=Ve.useContext(mp),a=()=>vA(n,e,r,o);return t?a():Lo(a)},yA=Vx({scrapeMotionValuesFromProps:Hp,createRenderState:Wp}),xA=Vx({scrapeMotionValuesFromProps:Ex,createRenderState:Bx}),SA=Symbol.for("motionComponentSymbol");function MA(n,e,t){const r=Ve.useRef(t);Ve.useInsertionEffect(()=>{r.current=t});const o=Ve.useRef(null);return Ve.useCallback(a=>{var c;a&&((c=n.onMount)==null||c.call(n,a)),e&&(a?e.mount(a):e.unmount());const u=r.current;if(typeof u=="function")if(a){const d=u(a);typeof d=="function"&&(o.current=d)}else o.current?(o.current(),o.current=null):u(a);else u&&(u.current=a)},[e])}const zx=Ve.createContext({});function Mo(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function EA(n,e,t,r,o,a){var P,A;const{visualElement:u}=Ve.useContext(yc),c=Ve.useContext(Nx),d=Ve.useContext(mp),h=Ve.useContext(Gp),p=h.reducedMotion,g=h.skipAnimations,v=Ve.useRef(null),x=Ve.useRef(!1);r=r||c.renderer,!v.current&&r&&(v.current=r(n,{visualState:e,parent:u,props:t,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:p,skipAnimations:g,isSVG:a}),x.current&&v.current&&(v.current.manuallyAnimateOnMount=!0));const M=v.current,E=Ve.useContext(zx);M&&!M.projection&&o&&(M.type==="html"||M.type==="svg")&&TA(v.current,t,o,E);const S=Ve.useRef(!1);Ve.useInsertionEffect(()=>{M&&S.current&&M.update(t,d)});const y=t[$y],b=Ve.useRef(!!y&&typeof window<"u"&&!((P=window.MotionHandoffIsComplete)!=null&&P.call(window,y))&&((A=window.MotionHasOptimisedAnimation)==null?void 0:A.call(window,y)));return pp(()=>{x.current=!0,M&&(S.current=!0,window.MotionIsMounted=!0,M.updateFeatures(),M.scheduleRenderMicrotask(),b.current&&M.animationState&&M.animationState.animateChanges())}),Ve.useEffect(()=>{M&&(!b.current&&M.animationState&&M.animationState.animateChanges(),b.current&&(queueMicrotask(()=>{var k;(k=window.MotionHandoffMarkAsComplete)==null||k.call(window,y)}),b.current=!1),M.enteringChildren=void 0)}),M}function TA(n,e,t,r){const{layoutId:o,layout:a,drag:u,dragConstraints:c,layoutScroll:d,layoutRoot:h,layoutAnchor:p,layoutCrossfade:g}=e;n.projection=new t(n.latestValues,e["data-framer-portal-id"]?void 0:Hx(n.parent)),n.projection.setOptions({layoutId:o,layout:a,alwaysMeasureLayout:!!u||c&&Mo(c),visualElement:n,animationType:typeof a=="string"?a:"both",initialPromotionConfig:r,crossfade:g,layoutScroll:d,layoutRoot:h,layoutAnchor:p})}function Hx(n){if(n)return n.options.allowProjection!==!1?n.projection:Hx(n.parent)}function _d(n,{forwardMotionProps:e=!1,type:t}={},r,o){r&&sA(r);const a=t?t==="svg":Xp(n),u=a?xA:yA;function c(h,p){let g;const v={...Ve.useContext(Gp),...h,layoutId:wA(h)},{isStatic:x}=v,M=cA(h),E=u(h,x);if(!x&&typeof window<"u"){AA();const S=CA(v);g=S.MeasureLayout,M.visualElement=EA(n,E,v,o,S.ProjectionNode,a)}return Fe.jsxs(yc.Provider,{value:M,children:[g&&M.visualElement?Fe.jsx(g,{visualElement:M.visualElement,...v}):null,gA(n,h,MA(E,M.visualElement,p),E,x,e,a)]})}c.displayName=`motion.${typeof n=="string"?n:`create(${n.displayName??n.name??""})`}`;const d=Ve.forwardRef(c);return d[SA]=n,d}function wA({layoutId:n}){const e=Ve.useContext(ay).id;return e&&n!==void 0?e+"-"+n:n}function AA(n,e){Ve.useContext(Nx).strict}function CA(n){const e=Fx(),{drag:t,layout:r}=e;if(!t&&!r)return{};const o={...t,...r};return{MeasureLayout:t!=null&&t.isEnabled(n)||r!=null&&r.isEnabled(n)?o.MeasureLayout:void 0,ProjectionNode:o.ProjectionNode}}function RA(n,e){if(typeof Proxy>"u")return _d;const t=new Map,r=(a,u)=>_d(a,u,n,e),o=(a,u)=>r(a,u);return new Proxy(o,{get:(a,u)=>u==="create"?r:(t.has(u)||t.set(u,_d(u,void 0,n,e)),t.get(u))})}const PA=(n,e)=>e.isSVG??Xp(n)?new c1(e):new r1(e,{allowProjection:n!==Ve.Fragment});class bA extends Qr{constructor(e){super(e),e.animationState||(e.animationState=m1(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();vc(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)==null||e.call(this)}}let DA=0;class LA extends Qr{constructor(){super(...arguments),this.id=DA++,this.isExitComplete=!1}update(){var a;if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===r)return;if(e&&r===!1){if(this.isExitComplete){const{initial:u,custom:c}=this.node.getProps();if(typeof u=="string"||typeof u=="object"&&u!==null&&!Array.isArray(u)){const d=Ds(this.node,u,c);if(d){const{transition:h,transitionEnd:p,...g}=d;for(const v in g)(a=this.node.getValue(v))==null||a.jump(g[v])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const o=this.node.animationState.setActive("exit",!e);t&&!e&&o.then(()=>{this.isExitComplete=!0,t(this.id)})}mount(){const{register:e,onExitComplete:t}=this.node.presenceContext||{};t&&t(this.id),e&&(this.unmount=e(this.id))}unmount(){}}const IA={animation:{Feature:bA},exit:{Feature:LA}};function Qa(n){return{point:{x:n.pageX,y:n.pageY}}}const UA=n=>e=>Fp(e)&&n(e,Qa(e));function Oa(n,e,t,r){return Ga(n,e,UA(t),r)}const Gx=({current:n})=>n?n.ownerDocument.defaultView:null,z0=(n,e)=>Math.abs(n-e);function NA(n,e){const t=z0(n.x,e.x),r=z0(n.y,e.y);return Math.sqrt(t**2+r**2)}const H0=new Set(["auto","scroll"]);class Wx{constructor(e,t,{transformPagePoint:r,contextWindow:o=window,dragSnapToOrigin:a=!1,distanceThreshold:u=3,element:c}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=M=>{this.handleScroll(M.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=pu(this.lastRawMoveEventInfo,this.transformPagePoint));const M=yd(this.lastMoveEventInfo,this.history),E=this.startEvent!==null,S=NA(M.offset,{x:0,y:0})>=this.distanceThreshold;if(!E&&!S)return;const{point:y}=M,{timestamp:b}=mn;this.history.push({...y,timestamp:b});const{onStart:P,onMove:A}=this.handlers;E||(P&&P(this.lastMoveEvent,M),this.startEvent=this.lastMoveEvent),A&&A(this.lastMoveEvent,M)},this.handlePointerMove=(M,E)=>{this.lastMoveEvent=M,this.lastRawMoveEventInfo=E,this.lastMoveEventInfo=pu(E,this.transformPagePoint),wt.update(this.updatePoint,!0)},this.handlePointerUp=(M,E)=>{this.end();const{onEnd:S,onSessionEnd:y,resumeAnimation:b}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&b&&b(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const P=yd(M.type==="pointercancel"?this.lastMoveEventInfo:pu(E,this.transformPagePoint),this.history);this.startEvent&&S&&S(M,P),y&&y(M,P)},!Fp(e))return;this.dragSnapToOrigin=a,this.handlers=t,this.transformPagePoint=r,this.distanceThreshold=u,this.contextWindow=o||window;const d=Qa(e),h=pu(d,this.transformPagePoint),{point:p}=h,{timestamp:g}=mn;this.history=[{...p,timestamp:g}];const{onSessionStart:v}=t;v&&v(e,yd(h,this.history));const x={passive:!0,capture:!0};this.removeListeners=$a(Oa(this.contextWindow,"pointermove",this.handlePointerMove,x),Oa(this.contextWindow,"pointerup",this.handlePointerUp,x),Oa(this.contextWindow,"pointercancel",this.handlePointerUp,x)),c&&this.startScrollTracking(c)}startScrollTracking(e){let t=e.parentElement;for(;t;){const r=getComputedStyle(t);(H0.has(r.overflowX)||H0.has(r.overflowY))&&this.scrollPositions.set(t,{x:t.scrollLeft,y:t.scrollTop}),t=t.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(e){const t=this.scrollPositions.get(e);if(!t)return;const r=e===window,o=r?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},a={x:o.x-t.x,y:o.y-t.y};a.x===0&&a.y===0||(r?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=a.x,this.lastMoveEventInfo.point.y+=a.y):this.history.length>0&&(this.history[0].x-=a.x,this.history[0].y-=a.y),this.scrollPositions.set(e,o),wt.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),hi(this.updatePoint)}}function pu(n,e){return e?{point:e(n.point)}:n}function G0(n,e){return{x:n.x-e.x,y:n.y-e.y}}function yd({point:n},e){return{point:n,delta:G0(n,Xx(e)),offset:G0(n,FA(e)),velocity:OA(e,.1)}}function FA(n){return n[0]}function Xx(n){return n[n.length-1]}function OA(n,e){if(n.length<2)return{x:0,y:0};let t=n.length-1,r=null;const o=Xx(n);for(;t>=0&&(r=n[t],!(o.timestamp-r.timestamp>ni(e)));)t--;if(!r)return{x:0,y:0};r===n[0]&&n.length>2&&o.timestamp-r.timestamp>ni(e)*2&&(r=n[1]);const a=di(o.timestamp-r.timestamp);if(a===0)return{x:0,y:0};const u={x:(o.x-r.x)/a,y:(o.y-r.y)/a};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}function kA(n,{min:e,max:t},r){return e!==void 0&&n<e?n=r?Ft(e,n,r.min):Math.max(n,e):t!==void 0&&n>t&&(n=r?Ft(t,n,r.max):Math.min(n,t)),n}function W0(n,e,t){return{min:e!==void 0?n.min+e:void 0,max:t!==void 0?n.max+t-(n.max-n.min):void 0}}function BA(n,{top:e,left:t,bottom:r,right:o}){return{x:W0(n.x,t,o),y:W0(n.y,e,r)}}function X0(n,e){let t=e.min-n.min,r=e.max-n.max;return e.max-e.min<n.max-n.min&&([t,r]=[r,t]),{min:t,max:r}}function VA(n,e){return{x:X0(n.x,e.x),y:X0(n.y,e.y)}}function zA(n,e){let t=.5;const r=Fn(n),o=Fn(e);return o>r?t=Io(e.min,e.max-r,n.min):r>o&&(t=Io(n.min,n.max-o,e.min)),bi(0,1,t)}function HA(n,e){const t={};return e.min!==void 0&&(t.min=e.min-n.min),e.max!==void 0&&(t.max=e.max-n.min),t}const Th=.35;function GA(n=Th){return n===!1?n=0:n===!0&&(n=Th),{x:j0(n,"left","right"),y:j0(n,"top","bottom")}}function j0(n,e,t){return{min:Y0(n,e),max:Y0(n,t)}}function Y0(n,e){return typeof n=="number"?n:n[e]||0}const WA=new WeakMap;class XA{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=rn(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:t=!1,distanceThreshold:r}={}){const{presenceContext:o}=this.visualElement;if(o&&o.isPresent===!1)return;const a=g=>{t&&this.snapToCursor(Qa(g).point),this.stopAnimation()},u=(g,v)=>{const{drag:x,dragPropagation:M,onDragStart:E}=this.getProps();if(x&&!M&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Ew(x),!this.openDragLock))return;this.latestPointerEvent=g,this.latestPanInfo=v,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Oi(y=>{let b=this.getAxisMotionValue(y).get()||0;if(Gi.test(b)){const{projection:P}=this.visualElement;if(P&&P.layout){const A=P.layout.layoutBox[y];A&&(b=Fn(A)*(parseFloat(b)/100))}}this.originPoint[y]=b}),E&&wt.update(()=>E(g,v),!1,!0),ph(this.visualElement,"transform");const{animationState:S}=this.visualElement;S&&S.setActive("whileDrag",!0)},c=(g,v)=>{this.latestPointerEvent=g,this.latestPanInfo=v;const{dragPropagation:x,dragDirectionLock:M,onDirectionLock:E,onDrag:S}=this.getProps();if(!x&&!this.openDragLock)return;const{offset:y}=v;if(M&&this.currentDirection===null){this.currentDirection=YA(y),this.currentDirection!==null&&E&&E(this.currentDirection);return}this.updateAxis("x",v.point,y),this.updateAxis("y",v.point,y),this.visualElement.render(),S&&wt.update(()=>S(g,v),!1,!0)},d=(g,v)=>{this.latestPointerEvent=g,this.latestPanInfo=v,this.stop(g,v),this.latestPointerEvent=null,this.latestPanInfo=null},h=()=>{const{dragSnapToOrigin:g}=this.getProps();(g||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:p}=this.getProps();this.panSession=new Wx(e,{onSessionStart:a,onStart:u,onMove:c,onSessionEnd:d,resumeAnimation:h},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:p,distanceThreshold:r,contextWindow:Gx(this.visualElement),element:this.visualElement.current})}stop(e,t){const r=e||this.latestPointerEvent,o=t||this.latestPanInfo,a=this.isDragging;if(this.cancel(),!a||!o||!r)return;const{velocity:u}=o;this.startAnimation(u);const{onDragEnd:c}=this.getProps();c&&wt.postRender(()=>c(r,o))}cancel(){this.isDragging=!1;const{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,t,r){const{drag:o}=this.getProps();if(!r||!mu(e,o,this.currentDirection))return;const a=this.getAxisMotionValue(e);let u=this.originPoint[e]+r[e];this.constraints&&this.constraints[e]&&(u=kA(u,this.constraints[e],this.elastic[e])),a.set(u)}resolveConstraints(){var a;const{dragConstraints:e,dragElastic:t}=this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(a=this.visualElement.projection)==null?void 0:a.layout,o=this.constraints;e&&Mo(e)?this.constraints||(this.constraints=this.resolveRefConstraints()):e&&r?this.constraints=BA(r.layoutBox,e):this.constraints=!1,this.elastic=GA(t),o!==this.constraints&&!Mo(e)&&r&&this.constraints&&!this.hasMutatedConstraints&&Oi(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=HA(r.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!Mo(e))return!1;const r=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;o.root&&(o.root.scroll=void 0,o.root.updateScroll());const a=Qw(r,o.root,this.visualElement.getTransformPagePoint());let u=VA(o.layout.layoutBox,a);if(t){const c=t($w(u));this.hasMutatedConstraints=!!c,c&&(u=px(c))}return u}startAnimation(e){const{drag:t,dragMomentum:r,dragElastic:o,dragTransition:a,dragSnapToOrigin:u,onDragTransitionEnd:c}=this.getProps(),d=this.constraints||{},h=Oi(p=>{if(!mu(p,t,this.currentDirection))return;let g=d&&d[p]||{};(u===!0||u===p)&&(g={min:0,max:0});const v=o?200:1e6,x=o?40:1e7,M={type:"inertia",velocity:r?e[p]:0,bounceStiffness:v,bounceDamping:x,timeConstant:750,restDelta:1,restSpeed:10,...a,...g};return this.startAxisValueAnimation(p,M)});return Promise.all(h).then(c)}startAxisValueAnimation(e,t){const r=this.getAxisMotionValue(e);return ph(this.visualElement,e),r.start(Lp(e,r,0,t,this.visualElement,!1))}stopAnimation(){Oi(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){const t=`_drag${e.toUpperCase()}`,o=this.visualElement.getProps()[t];return o||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor(e){Oi(t=>{const{drag:r}=this.getProps();if(!mu(t,r,this.currentDirection))return;const{projection:o}=this.visualElement,a=this.getAxisMotionValue(t);if(o&&o.layout){const{min:u,max:c}=o.layout.layoutBox[t],d=a.get()||0;a.set(e[t]-Ft(u,c,.5)+d)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:t}=this.getProps(),{projection:r}=this.visualElement;if(!Mo(t)||!r||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};Oi(u=>{const c=this.getAxisMotionValue(u);if(c&&this.constraints!==!1){const d=c.get();o[u]=zA({min:d,max:d},this.constraints[u])}});const{transformTemplate:a}=this.visualElement.getProps();this.visualElement.current.style.transform=a?a({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.constraints=!1,this.resolveConstraints(),Oi(u=>{if(!mu(u,e,null))return;const c=this.getAxisMotionValue(u),{min:d,max:h}=this.constraints[u];c.set(Ft(d,h,o[u]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;WA.set(this.visualElement,this);const e=this.visualElement.current,t=Oa(e,"pointerdown",h=>{const{drag:p,dragListener:g=!0}=this.getProps(),v=h.target,x=v!==e&&Pw(v);p&&g&&!x&&this.start(h)});let r;const o=()=>{const{dragConstraints:h}=this.getProps();Mo(h)&&h.current&&(this.constraints=this.resolveRefConstraints(),r||(r=jA(e,h.current,()=>this.scalePositionWithinConstraints())))},{projection:a}=this.visualElement,u=a.addEventListener("measure",o);a&&!a.layout&&(a.root&&a.root.updateScroll(),a.updateLayout()),wt.read(o);const c=Ga(window,"resize",()=>this.scalePositionWithinConstraints()),d=a.addEventListener("didUpdate",(({delta:h,hasLayoutChanged:p})=>{this.isDragging&&p&&(Oi(g=>{const v=this.getAxisMotionValue(g);v&&(this.originPoint[g]+=h[g].translate,v.set(v.get()+h[g].translate))}),this.visualElement.render())}));return()=>{c(),t(),u(),d&&d(),r&&r()}}getProps(){const e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:r=!1,dragPropagation:o=!1,dragConstraints:a=!1,dragElastic:u=Th,dragMomentum:c=!0}=e;return{...e,drag:t,dragDirectionLock:r,dragPropagation:o,dragConstraints:a,dragElastic:u,dragMomentum:c}}}function q0(n){let e=!0;return()=>{if(e){e=!1;return}n()}}function jA(n,e,t){const r=yh(n,q0(t)),o=yh(e,q0(t));return()=>{r(),o()}}function mu(n,e,t){return(e===!0||e===n)&&(t===null||t===n)}function YA(n,e=10){let t=null;return Math.abs(n.y)>e?t="y":Math.abs(n.x)>e&&(t="x"),t}class qA extends Qr{constructor(e){super(e),this.removeGroupControls=Xn,this.removeListeners=Xn,this.controls=new XA(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Xn}update(){const{dragControls:e}=this.node.getProps(),{dragControls:t}=this.node.prevProps||{};e!==t&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const xd=n=>(e,t)=>{n&&wt.update(()=>n(e,t),!1,!0)};class $A extends Qr{constructor(){super(...arguments),this.removePointerDownListener=Xn}onPointerDown(e){this.session=new Wx(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Gx(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:t,onPan:r,onPanEnd:o}=this.node.getProps();return{onSessionStart:xd(e),onStart:xd(t),onMove:xd(r),onEnd:(a,u)=>{delete this.session,o&&wt.postRender(()=>o(a,u))}}}mount(){this.removePointerDownListener=Oa(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let Sd=!1;class KA extends Ve.Component{componentDidMount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r,layoutId:o}=this.props,{projection:a}=e;a&&(t.group&&t.group.add(a),r&&r.register&&o&&r.register(a),Sd&&a.root.didUpdate(),a.addEventListener("animationComplete",()=>{this.safeToRemove()}),a.setOptions({...a.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Xu.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:t,visualElement:r,drag:o,isPresent:a}=this.props,{projection:u}=r;return u&&(u.isPresent=a,e.layoutDependency!==t&&u.setOptions({...u.options,layoutDependency:t}),Sd=!0,o||e.layoutDependency!==t||t===void 0||e.isPresent!==a?u.willUpdate():this.safeToRemove(),e.isPresent!==a&&(a?u.promote():u.relegate()||wt.postRender(()=>{const c=u.getStack();(!c||!c.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:e,layoutAnchor:t}=this.props,{projection:r}=e;r&&(r.options.layoutAnchor=t,r.root.didUpdate(),No.postRender(()=>{!r.currentAnimation&&r.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r}=this.props,{projection:o}=e;Sd=!0,o&&(o.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(o),r&&r.deregister&&r.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function jx(n){const[e,t]=iA(),r=Ve.useContext(ay);return Fe.jsx(KA,{...n,layoutGroup:r,switchLayoutGroup:Ve.useContext(zx),isPresent:e,safeToRemove:t})}const ZA={pan:{Feature:$A},drag:{Feature:qA,ProjectionNode:Ux,MeasureLayout:jx}};function $0(n,e,t){const{props:r}=n;n.animationState&&r.whileHover&&n.animationState.setActive("whileHover",t==="Start");const o="onHover"+t,a=r[o];a&&wt.postRender(()=>a(e,Qa(e)))}class QA extends Qr{mount(){const{current:e}=this.node;e&&(this.unmount=ww(e,(t,r)=>($0(this.node,r,"Start"),o=>$0(this.node,o,"End"))))}unmount(){}}class JA extends Qr{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=$a(Ga(this.node.current,"focus",()=>this.onFocus()),Ga(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function K0(n,e,t){const{props:r}=n;if(n.current instanceof HTMLButtonElement&&n.current.disabled)return;n.animationState&&r.whileTap&&n.animationState.setActive("whileTap",t==="Start");const o="onTap"+(t==="End"?"":t),a=r[o];a&&wt.postRender(()=>a(e,Qa(e)))}class eC extends Qr{mount(){const{current:e}=this.node;if(!e)return;const{globalTapTarget:t,propagate:r}=this.node.props;this.unmount=Dw(e,(o,a)=>(K0(this.node,a,"Start"),(u,{success:c})=>K0(this.node,u,c?"End":"Cancel")),{useGlobalTarget:t,stopPropagation:(r==null?void 0:r.tap)===!1})}unmount(){}}const wh=new WeakMap,Md=new WeakMap,tC=n=>{const e=wh.get(n.target);e&&e(n)},nC=n=>{n.forEach(tC)};function iC({root:n,...e}){const t=n||document;Md.has(t)||Md.set(t,{});const r=Md.get(t),o=JSON.stringify(e);return r[o]||(r[o]=new IntersectionObserver(nC,{root:n,...e})),r[o]}function rC(n,e,t){const r=iC(e);return wh.set(n,t),r.observe(n),()=>{wh.delete(n),r.unobserve(n)}}const sC={some:0,all:1};class oC extends Qr{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var d;(d=this.stopObserver)==null||d.call(this);const{viewport:e={}}=this.node.getProps(),{root:t,margin:r,amount:o="some",once:a}=e,u={root:t?t.current:void 0,rootMargin:r,threshold:typeof o=="number"?o:sC[o]},c=h=>{const{isIntersecting:p}=h;if(this.isInView===p||(this.isInView=p,a&&!p&&this.hasEnteredView))return;p&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",p);const{onViewportEnter:g,onViewportLeave:v}=this.node.getProps(),x=p?g:v;x&&x(h)};this.stopObserver=rC(this.node.current,u,c)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:t}=this.node;["amount","margin","root"].some(aC(e,t))&&this.startObserver()}unmount(){var e;(e=this.stopObserver)==null||e.call(this),this.hasEnteredView=!1,this.isInView=!1}}function aC({viewport:n={}},{viewport:e={}}={}){return t=>n[t]!==e[t]}const lC={inView:{Feature:oC},tap:{Feature:eC},focus:{Feature:JA},hover:{Feature:QA}},uC={layout:{ProjectionNode:Ux,MeasureLayout:jx}},cC={...IA,...lC,...ZA,...uC},fC=RA(cC,PA);function cc(n){return typeof window>"u"?!1:n?ky():bp()}const dC=50,Z0=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),hC=()=>({time:0,x:Z0(),y:Z0()}),pC={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function Q0(n,e,t,r){const o=t[e],{length:a,position:u}=pC[e],c=o.current,d=t.time;o.current=Math.abs(n[`scroll${u}`]),o.scrollLength=n[`scroll${a}`]-n[`client${a}`],o.offset.length=0,o.offset[0]=0,o.offset[1]=o.scrollLength,o.progress=Io(0,o.scrollLength,o.current);const h=r-d;o.velocity=h>dC?0:_p(o.current-c,h)}function mC(n,e,t){Q0(n,"x",e,t),Q0(n,"y",e,t),e.time=t}function gC(n,e){const t={x:0,y:0};let r=n;for(;r&&r!==e;)if(ix(r))t.x+=r.offsetLeft,t.y+=r.offsetTop,r=r.offsetParent;else if(r.tagName==="svg"){const o=r.getBoundingClientRect();r=r.parentElement;const a=r.getBoundingClientRect();t.x+=o.left-a.left,t.y+=o.top-a.top}else if(r instanceof SVGGraphicsElement){const{x:o,y:a}=r.getBBox();t.x+=o,t.y+=a;let u=null,c=r.parentNode;for(;!u;)c.tagName==="svg"&&(u=c),c=r.parentNode;r=u}else break;return t}const Ah={start:0,center:.5,end:1};function J0(n,e,t=0){let r=0;if(n in Ah&&(n=Ah[n]),typeof n=="string"){const o=parseFloat(n);n.endsWith("px")?r=o:n.endsWith("%")?n=o/100:n.endsWith("vw")?r=o/100*document.documentElement.clientWidth:n.endsWith("vh")?r=o/100*document.documentElement.clientHeight:n=o}return typeof n=="number"&&(r=e*n),t+r}const vC=[0,0];function _C(n,e,t,r){let o=Array.isArray(n)?n:vC,a=0,u=0;return typeof n=="number"?o=[n,n]:typeof n=="string"&&(n=n.trim(),n.includes(" ")?o=n.split(" "):o=[n,Ah[n]?n:"0"]),a=J0(o[0],t,r),u=J0(o[1],e),a-u}const Da={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]},yC={x:0,y:0};function xC(n){return"getBBox"in n&&n.tagName!=="svg"?n.getBBox():{width:n.clientWidth,height:n.clientHeight}}function SC(n,e,t){const{offset:r=Da.All}=t,{target:o=n,axis:a="y"}=t,u=a==="y"?"height":"width",c=o!==n?gC(o,n):yC,d=o===n?{width:n.scrollWidth,height:n.scrollHeight}:xC(o),h={width:n.clientWidth,height:n.clientHeight};e[a].offset.length=0;let p=!e[a].interpolate;const g=r.length;for(let v=0;v<g;v++){const x=_C(r[v],h[u],d[u],c[a]);!p&&x!==e[a].interpolatorOffsets[v]&&(p=!0),e[a].offset[v]=x}p&&(e[a].interpolate=Ap(e[a].offset,Iy(r),{clamp:!1}),e[a].interpolatorOffsets=[...e[a].offset]),e[a].progress=bi(0,1,e[a].interpolate(e[a].current))}function MC(n,e=n,t){if(t.x.targetOffset=0,t.y.targetOffset=0,e!==n){let r=e;for(;r&&r!==n;)t.x.targetOffset+=r.offsetLeft,t.y.targetOffset+=r.offsetTop,r=r.offsetParent}t.x.targetLength=e===n?e.scrollWidth:e.clientWidth,t.y.targetLength=e===n?e.scrollHeight:e.clientHeight,t.x.containerLength=n.clientWidth,t.y.containerLength=n.clientHeight}function EC(n,e,t,r={}){return{measure:o=>{MC(n,r.target,t),mC(n,t,o),(r.offset||r.target)&&SC(n,t,r)},notify:()=>e(t)}}const so=new WeakMap,e_=new WeakMap,Ed=new WeakMap,t_=new WeakMap,gu=new WeakMap,n_=n=>n===document.scrollingElement?window:n;function Yx(n,{container:e=document.scrollingElement,trackContentSize:t=!1,...r}={}){if(!e)return Xn;let o=Ed.get(e);o||(o=new Set,Ed.set(e,o));const a=hC(),u=EC(e,n,a,r);if(o.add(u),!so.has(e)){const d=()=>{for(const v of o)v.measure(mn.timestamp);wt.preUpdate(h)},h=()=>{for(const v of o)v.notify()},p=()=>wt.read(d);so.set(e,p);const g=n_(e);window.addEventListener("resize",p),e!==document.documentElement&&e_.set(e,yh(e,p)),g.addEventListener("scroll",p),p()}if(t&&!gu.has(e)){const d=so.get(e),h={width:e.scrollWidth,height:e.scrollHeight};t_.set(e,h);const p=()=>{const v=e.scrollWidth,x=e.scrollHeight;(h.width!==v||h.height!==x)&&(d(),h.width=v,h.height=x)},g=wt.read(p,!0);gu.set(e,g)}const c=so.get(e);return wt.read(c,!1,!0),()=>{var g;hi(c);const d=Ed.get(e);if(!d||(d.delete(u),d.size))return;const h=so.get(e);so.delete(e),h&&(n_(e).removeEventListener("scroll",h),(g=e_.get(e))==null||g(),window.removeEventListener("resize",h));const p=gu.get(e);p&&(hi(p),gu.delete(e)),t_.delete(e)}}const TC=[[Da.Enter,"entry"],[Da.Exit,"exit"],[Da.Any,"cover"],[Da.All,"contain"]],i_={start:0,end:1};function wC(n){const e=n.trim().split(/\s+/);if(e.length!==2)return;const t=i_[e[0]],r=i_[e[1]];if(!(t===void 0||r===void 0))return[t,r]}function AC(n){if(n.length!==2)return;const e=[];for(const t of n)if(Array.isArray(t))e.push(t);else if(typeof t=="string"){const r=wC(t);if(!r)return;e.push(r)}else return;return e}function CC(n,e){const t=AC(n);if(!t)return!1;for(let r=0;r<2;r++){const o=t[r],a=e[r];if(o[0]!==a[0]||o[1]!==a[1])return!1}return!0}function jp(n){if(!n)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(const[e,t]of TC)if(CC(n,e))return{rangeStart:`${t} 0%`,rangeEnd:`${t} 100%`}}const r_=new Map;function s_(n){const e={value:0},t=Yx(r=>{e.value=r[n.axis].progress*100},n);return{currentTime:e,cancel:t}}function qx({source:n,container:e,...t}){const{axis:r}=t;n&&(e=n);let o=r_.get(e);o||(o=new Map,r_.set(e,o));const a=t.target??"self";let u=o.get(a);u||(u={},o.set(a,u));const c=r+(t.offset??[]).join(",");return u[c]||(t.target&&cc(t.target)?jp(t.offset)?u[c]=new ViewTimeline({subject:t.target,axis:r}):u[c]=s_({container:e,...t}):cc()?u[c]=new ScrollTimeline({source:e,axis:r}):u[c]=s_({container:e,...t})),u[c]}function RC(n,e){const t=qx(e),r=e.target?jp(e.offset):void 0,o=e.target?cc(e.target)&&!!r:cc();return n.attachTimeline({timeline:o?t:void 0,...r&&o&&{rangeStart:r.rangeStart,rangeEnd:r.rangeEnd},observe:a=>(a.pause(),ux(u=>{a.time=a.iterationDuration*u},t))})}function PC(n){return n&&(n.target||n.offset)}function bC(n){return n.length===2}function DC(n,e){return bC(n)||PC(e)?Yx(t=>{n(t[e.axis].progress,t)},e):ux(n,qx(e))}function $x(n,{axis:e="y",container:t=document.scrollingElement,...r}={}){if(!t)return Xn;const o={axis:e,container:t,...r};return typeof n=="function"?DC(n,o):RC(n,o)}const LC=()=>({scrollX:Ai(0),scrollY:Ai(0),scrollXProgress:Ai(0),scrollYProgress:Ai(0)}),Co=n=>n?!n.current:!1;function o_(n,e,t,r){return{factory:o=>{let a;const u=()=>{if(Co(t)||Co(r)){No.read(u);return}a=$x(o,{...e,axis:n,container:(t==null?void 0:t.current)||void 0,target:(r==null?void 0:r.current)||void 0})};return No.read(u),()=>{rx(u),a==null||a()}},times:[0,1],keyframes:[0,1],ease:o=>o,duration:1}}function IC(n,e){return typeof window>"u"?!1:n?ky()&&!!jp(e):bp()}function UC({container:n,target:e,...t}={}){const r=Lo(LC);IC(e,t.offset)&&(r.scrollXProgress.accelerate=o_("x",t,n,e),r.scrollYProgress.accelerate=o_("y",t,n,e));const o=Ve.useRef(null),a=Ve.useRef(!1),u=Ve.useCallback(()=>(o.current=$x((c,{x:d,y:h})=>{r.scrollX.set(d.current),r.scrollXProgress.set(d.progress),r.scrollY.set(h.current),r.scrollYProgress.set(h.progress)},{...t,container:(n==null?void 0:n.current)||void 0,target:(e==null?void 0:e.current)||void 0}),()=>{var c;(c=o.current)==null||c.call(o)}),[n,e,JSON.stringify(t.offset)]);return pp(()=>{if(a.current=!1,Co(n)||Co(e)){a.current=!0;return}else return u()},[u]),Ve.useEffect(()=>{if(!a.current)return;let c;const d=()=>{const h=Co(n),p=Co(e);!h&&!p&&(c=u())};return No.read(d),()=>{rx(d),c==null||c()}},[u]),r}function NC(n){const e=Lo(()=>Ai(n)),{isStatic:t}=Ve.useContext(Gp);if(t){const[,r]=Ve.useState(n);Ve.useEffect(()=>e.on("change",r),[])}return e}function Kx(n,e){const t=NC(e()),r=()=>t.set(e());return r(),pp(()=>{const o=()=>wt.preRender(r,!1,!0),a=n.map(u=>u.on("change",o));return()=>{a.forEach(u=>u()),hi(r)}}),t}function FC(n){Na.current=[],n();const e=Kx(Na.current,n);return Na.current=void 0,e}function Zx(n,e,t,r){if(typeof n=="function")return FC(n);if(t!==void 0&&!Array.isArray(t)&&typeof e!="function")return OC(n,e,t,r);const u=typeof e=="function"?e:zw(e,t,r),c=Array.isArray(n)?a_(n,u):a_([n],([h])=>u(h)),d=Array.isArray(n)?void 0:n.accelerate;return d&&!d.isTransformed&&typeof e!="function"&&Array.isArray(t)&&(r==null?void 0:r.clamp)!==!1&&(c.accelerate={...d,times:e,keyframes:t,isTransformed:!0}),c}function a_(n,e){const t=Lo(()=>[]);return Kx(n,()=>{t.length=0;const r=n.length;for(let o=0;o<r;o++)t[o]=n[o].get();return e(t)})}function OC(n,e,t,r){const o=Lo(()=>Object.keys(t)),a=Lo(()=>({}));for(const u of o)a[u]=Zx(n,e,t[u],r);return a}function kC(){!Vp.current&&fx();const[n]=Ve.useState(sc.current);return n}/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var BC={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VC=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),xc=(n,e)=>{const t=Ve.forwardRef(({color:r="currentColor",size:o=24,strokeWidth:a=2,absoluteStrokeWidth:u,className:c="",children:d,...h},p)=>Ve.createElement("svg",{ref:p,...BC,width:o,height:o,stroke:r,strokeWidth:u?Number(a)*24/Number(o):a,className:["lucide",`lucide-${VC(n)}`,c].join(" "),...h},[...e.map(([g,v])=>Ve.createElement(g,v)),...Array.isArray(d)?d:[d]]));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zC=xc("ArrowDownLeft",[["path",{d:"M17 7 7 17",key:"15tmo1"}],["path",{d:"M17 17H7V7",key:"1org7z"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HC=xc("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=xc("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GC=xc("Instagram",[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]]),fc=[{slug:"context-window",title:"Context Window",kind:"Yapay Zekâ 101",desc:"Sohbet uzadıkça model önceki mesajları neden unutuyor? Yapay Zekâ 101 serisinin ikinci bölümü.",info:"Video",url:"icerik/context-window/index.html",cover:"icerik/context-window/kapak.png"},{slug:"yapay-zeka-rolleri",title:"Yapay zekâ ile rolün değişiyor",kind:"Rehber",desc:"Yazılım geliştirme döngüsünde yapay zekâyla birlikte değişen rolleri videoda incele.",info:"Video",url:"icerik/yapay-zeka-rolleri/index.html",cover:"icerik/yapay-zeka-rolleri/kapak.png"},{slug:"7-claude-skilli",title:"7 Claude skill sıralaması",kind:"Skill",desc:"Yedi Claude skill’ini sıralamadaki yerleriyle incele.",info:"9 slayt",url:"icerik/7-claude-skilli/index.html",cover:"icerik/7-claude-skilli/slayt-01.png"},{slug:"30-claude-eklentisi",title:"30 Claude eklentisi",kind:"Rehber",desc:"Kod, araştırma, tasarım ve içerik üretimi için eklentileri kullanım alanına göre keşfet.",info:"7 slayt",url:"icerik/30-claude-eklentisi/index.html",cover:"icerik/30-claude-eklentisi/kapak.png"},{slug:"token",title:"Token nedir?",kind:"Yapay Zekâ 101",desc:"Token, token kimliği ve kullanım kotasını altı slaytta incele.",info:"6 slayt",url:"icerik/token/index.html",cover:"icerik/token/kapak.png"},{slug:"50-claude-animasyonu",title:"50 Claude animasyonu",kind:"Prompt",desc:"Zee (@zeeuiux) tarafından hazırlanan 50 animasyon promptu ve örnek reel.",info:"50 prompt · Markdown",url:"icerik/50-claude-animasyonu/index.html",cover:"icerik/50-claude-animasyonu/kapak.png"},{slug:"tiktok-live-oyun",title:"TikTok LIVE oyun yapım rehberi",kind:"Rehber",desc:"Canlı yayın etkileşimlerini oyuna dönüştürmek için mimari, geliştirme promptları ve yayın öncesi test dosyaları.",info:"PDF · 4 Markdown · Ortam şablonu",url:"icerik/tiktok-live-oyun/index.html",cover:"icerik/tiktok-live-oyun/kapak.png"}];/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qp="178",WC=0,l_=1,XC=2,Qx=1,jC=2,cr=3,Kr=0,jn=1,Vi=2,Yr=0,Po=1,u_=2,c_=3,f_=4,YC=5,Es=100,qC=101,$C=102,KC=103,ZC=104,QC=200,JC=201,eR=202,tR=203,Ch=204,Rh=205,nR=206,iR=207,rR=208,sR=209,oR=210,aR=211,lR=212,uR=213,cR=214,Ph=0,bh=1,Dh=2,Fo=3,Lh=4,Ih=5,Uh=6,Nh=7,Jx=0,fR=1,dR=2,qr=0,hR=1,pR=2,mR=3,gR=4,vR=5,_R=6,yR=7,eS=300,Oo=301,ko=302,Fh=303,Oh=304,Sc=306,kh=1e3,Cs=1001,Bh=1002,Pi=1003,xR=1004,vu=1005,zi=1006,Td=1007,Rs=1008,Xi=1009,tS=1010,nS=1011,Wa=1012,$p=1013,Is=1014,fr=1015,Ja=1016,Kp=1017,Zp=1018,Xa=1020,iS=35902,rS=1021,sS=1022,Ci=1023,ja=1026,Ya=1027,oS=1028,Qp=1029,aS=1030,Jp=1031,em=1033,ju=33776,Yu=33777,qu=33778,$u=33779,Vh=35840,zh=35841,Hh=35842,Gh=35843,Wh=36196,Xh=37492,jh=37496,Yh=37808,qh=37809,$h=37810,Kh=37811,Zh=37812,Qh=37813,Jh=37814,ep=37815,tp=37816,np=37817,ip=37818,rp=37819,sp=37820,op=37821,Ku=36492,ap=36494,lp=36495,lS=36283,up=36284,cp=36285,fp=36286,SR=3200,MR=3201,uS=0,ER=1,Xr="",ti="srgb",Bo="srgb-linear",dc="linear",It="srgb",oo=7680,d_=519,TR=512,wR=513,AR=514,cS=515,CR=516,RR=517,PR=518,bR=519,h_=35044,p_="300 es",dr=2e3,hc=2001;class Wo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let a=0,u=o.length;a<u;a++)o[a].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let m_=1234567;const ka=Math.PI/180,qa=180/Math.PI;function Xo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function tm(n,e){return(n%e+e)%e}function DR(n,e,t,r,o){return r+(n-e)*(o-r)/(t-e)}function LR(n,e,t){return n!==e?(t-n)/(e-n):0}function Ba(n,e,t){return(1-t)*n+t*e}function IR(n,e,t,r){return Ba(n,e,1-Math.exp(-t*r))}function UR(n,e=1){return e-Math.abs(tm(n,e*2)-e)}function NR(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function FR(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function OR(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kR(n,e){return n+Math.random()*(e-n)}function BR(n){return n*(.5-Math.random())}function VR(n){n!==void 0&&(m_=n);let e=m_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zR(n){return n*ka}function HR(n){return n*qa}function GR(n){return(n&n-1)===0&&n!==0}function WR(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function XR(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jR(n,e,t,r,o){const a=Math.cos,u=Math.sin,c=a(t/2),d=u(t/2),h=a((e+r)/2),p=u((e+r)/2),g=a((e-r)/2),v=u((e-r)/2),x=a((r-e)/2),M=u((r-e)/2);switch(o){case"XYX":n.set(c*p,d*g,d*v,c*h);break;case"YZY":n.set(d*v,c*p,d*g,c*h);break;case"ZXZ":n.set(d*g,d*v,c*p,c*h);break;case"XZX":n.set(c*p,d*M,d*x,c*h);break;case"YXY":n.set(d*x,c*p,d*M,c*h);break;case"ZYZ":n.set(d*M,d*x,c*p,c*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Eo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function In(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Va={DEG2RAD:ka,RAD2DEG:qa,generateUUID:Xo,clamp:_t,euclideanModulo:tm,mapLinear:DR,inverseLerp:LR,lerp:Ba,damp:IR,pingpong:UR,smoothstep:NR,smootherstep:FR,randInt:OR,randFloat:kR,randFloatSpread:BR,seededRandom:VR,degToRad:zR,radToDeg:HR,isPowerOfTwo:GR,ceilPowerOfTwo:WR,floorPowerOfTwo:XR,setQuaternionFromProperEuler:jR,normalize:In,denormalize:Eo};class St{constructor(e=0,t=0){St.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_t(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(_t(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),a=this.x-e.x,u=this.y-e.y;return this.x=a*r-u*o+e.x,this.y=a*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class el{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,a,u,c){let d=r[o+0],h=r[o+1],p=r[o+2],g=r[o+3];const v=a[u+0],x=a[u+1],M=a[u+2],E=a[u+3];if(c===0){e[t+0]=d,e[t+1]=h,e[t+2]=p,e[t+3]=g;return}if(c===1){e[t+0]=v,e[t+1]=x,e[t+2]=M,e[t+3]=E;return}if(g!==E||d!==v||h!==x||p!==M){let S=1-c;const y=d*v+h*x+p*M+g*E,b=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const k=Math.sqrt(P),O=Math.atan2(k,y*b);S=Math.sin(S*O)/k,c=Math.sin(c*O)/k}const A=c*b;if(d=d*S+v*A,h=h*S+x*A,p=p*S+M*A,g=g*S+E*A,S===1-c){const k=1/Math.sqrt(d*d+h*h+p*p+g*g);d*=k,h*=k,p*=k,g*=k}}e[t]=d,e[t+1]=h,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,a,u){const c=r[o],d=r[o+1],h=r[o+2],p=r[o+3],g=a[u],v=a[u+1],x=a[u+2],M=a[u+3];return e[t]=c*M+p*g+d*x-h*v,e[t+1]=d*M+p*v+h*g-c*x,e[t+2]=h*M+p*x+c*v-d*g,e[t+3]=p*M-c*g-d*v-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,a=e._z,u=e._order,c=Math.cos,d=Math.sin,h=c(r/2),p=c(o/2),g=c(a/2),v=d(r/2),x=d(o/2),M=d(a/2);switch(u){case"XYZ":this._x=v*p*g+h*x*M,this._y=h*x*g-v*p*M,this._z=h*p*M+v*x*g,this._w=h*p*g-v*x*M;break;case"YXZ":this._x=v*p*g+h*x*M,this._y=h*x*g-v*p*M,this._z=h*p*M-v*x*g,this._w=h*p*g+v*x*M;break;case"ZXY":this._x=v*p*g-h*x*M,this._y=h*x*g+v*p*M,this._z=h*p*M+v*x*g,this._w=h*p*g-v*x*M;break;case"ZYX":this._x=v*p*g-h*x*M,this._y=h*x*g+v*p*M,this._z=h*p*M-v*x*g,this._w=h*p*g+v*x*M;break;case"YZX":this._x=v*p*g+h*x*M,this._y=h*x*g+v*p*M,this._z=h*p*M-v*x*g,this._w=h*p*g-v*x*M;break;case"XZY":this._x=v*p*g-h*x*M,this._y=h*x*g-v*p*M,this._z=h*p*M+v*x*g,this._w=h*p*g+v*x*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],a=t[8],u=t[1],c=t[5],d=t[9],h=t[2],p=t[6],g=t[10],v=r+c+g;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(p-d)*x,this._y=(a-h)*x,this._z=(u-o)*x}else if(r>c&&r>g){const x=2*Math.sqrt(1+r-c-g);this._w=(p-d)/x,this._x=.25*x,this._y=(o+u)/x,this._z=(a+h)/x}else if(c>g){const x=2*Math.sqrt(1+c-r-g);this._w=(a-h)/x,this._x=(o+u)/x,this._y=.25*x,this._z=(d+p)/x}else{const x=2*Math.sqrt(1+g-r-c);this._w=(u-o)/x,this._x=(a+h)/x,this._y=(d+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,a=e._z,u=e._w,c=t._x,d=t._y,h=t._z,p=t._w;return this._x=r*p+u*c+o*h-a*d,this._y=o*p+u*d+a*c-r*h,this._z=a*p+u*h+r*d-o*c,this._w=u*p-r*c-o*d-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,a=this._z,u=this._w;let c=u*e._w+r*e._x+o*e._y+a*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=u,this._x=r,this._y=o,this._z=a,this;const d=1-c*c;if(d<=Number.EPSILON){const x=1-t;return this._w=x*u+t*this._w,this._x=x*r+t*this._x,this._y=x*o+t*this._y,this._z=x*a+t*this._z,this.normalize(),this}const h=Math.sqrt(d),p=Math.atan2(h,c),g=Math.sin((1-t)*p)/h,v=Math.sin(t*p)/h;return this._w=u*g+this._w*v,this._x=r*g+this._x*v,this._y=o*g+this._y*v,this._z=a*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class se{constructor(e=0,t=0,r=0){se.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(g_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(g_.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*o,this.y=a[1]*t+a[4]*r+a[7]*o,this.z=a[2]*t+a[5]*r+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,a=e.elements,u=1/(a[3]*t+a[7]*r+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*o+a[12])*u,this.y=(a[1]*t+a[5]*r+a[9]*o+a[13])*u,this.z=(a[2]*t+a[6]*r+a[10]*o+a[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,a=e.x,u=e.y,c=e.z,d=e.w,h=2*(u*o-c*r),p=2*(c*t-a*o),g=2*(a*r-u*t);return this.x=t+d*h+u*g-c*p,this.y=r+d*p+c*h-a*g,this.z=o+d*g+a*p-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*o,this.y=a[1]*t+a[5]*r+a[9]*o,this.z=a[2]*t+a[6]*r+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_t(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,a=e.z,u=t.x,c=t.y,d=t.z;return this.x=o*d-a*c,this.y=a*u-r*d,this.z=r*c-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return wd.copy(this).projectOnVector(e),this.sub(wd)}reflect(e){return this.sub(wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(_t(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wd=new se,g_=new el;class ct{constructor(e,t,r,o,a,u,c,d,h){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,u,c,d,h)}set(e,t,r,o,a,u,c,d,h){const p=this.elements;return p[0]=e,p[1]=o,p[2]=c,p[3]=t,p[4]=a,p[5]=d,p[6]=r,p[7]=u,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,a=this.elements,u=r[0],c=r[3],d=r[6],h=r[1],p=r[4],g=r[7],v=r[2],x=r[5],M=r[8],E=o[0],S=o[3],y=o[6],b=o[1],P=o[4],A=o[7],k=o[2],O=o[5],U=o[8];return a[0]=u*E+c*b+d*k,a[3]=u*S+c*P+d*O,a[6]=u*y+c*A+d*U,a[1]=h*E+p*b+g*k,a[4]=h*S+p*P+g*O,a[7]=h*y+p*A+g*U,a[2]=v*E+x*b+M*k,a[5]=v*S+x*P+M*O,a[8]=v*y+x*A+M*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8];return t*u*p-t*c*h-r*a*p+r*c*d+o*a*h-o*u*d}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],g=p*u-c*h,v=c*d-p*a,x=h*a-u*d,M=t*g+r*v+o*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=g*E,e[1]=(o*h-p*r)*E,e[2]=(c*r-o*u)*E,e[3]=v*E,e[4]=(p*t-o*d)*E,e[5]=(o*a-c*t)*E,e[6]=x*E,e[7]=(r*d-h*t)*E,e[8]=(u*t-r*a)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,a,u,c){const d=Math.cos(a),h=Math.sin(a);return this.set(r*d,r*h,-r*(d*u+h*c)+u+e,-o*h,o*d,-o*(-h*u+d*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Ad.makeScale(e,t)),this}rotate(e){return this.premultiply(Ad.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ad.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ad=new ct;function fS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function YR(){const n=pc("canvas");return n.style.display="block",n}const v_={};function bo(n){n in v_||(v_[n]=!0,console.warn(n))}function qR(n,e,t){return new Promise(function(r,o){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:r()}}setTimeout(a,t)})}function $R(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function KR(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const __=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),y_=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ZR(){const n={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(o,a,u){return this.enabled===!1||a===u||!a||!u||(this.spaces[a].transfer===It&&(o.r=pr(o.r),o.g=pr(o.g),o.b=pr(o.b)),this.spaces[a].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===It&&(o.r=Do(o.r),o.g=Do(o.g),o.b=Do(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Xr?dc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,u){return o.copy(this.spaces[a].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,a){return bo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,a)},toWorkingColorSpace:function(o,a){return bo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return n.define({[Bo]:{primaries:e,whitePoint:r,transfer:dc,toXYZ:__,fromXYZ:y_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:r,transfer:It,toXYZ:__,fromXYZ:y_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),n}const Ct=ZR();function pr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Do(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ao;class QR{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{ao===void 0&&(ao=pc("canvas")),ao.width=e.width,ao.height=e.height;const o=ao.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=ao}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),a=o.data;for(let u=0;u<a.length;u++)a[u]=pr(a[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(pr(t[r]/255)*255):t[r]=pr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let JR=0;class nm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:JR++}),this.uuid=Xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let u=0,c=o.length;u<c;u++)o[u].isDataTexture?a.push(Cd(o[u].image)):a.push(Cd(o[u]))}else a=Cd(o);r.url=a}return t||(e.images[this.uuid]=r),r}}function Cd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?QR.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eP=0;const Rd=new se;class Yn extends Wo{constructor(e=Yn.DEFAULT_IMAGE,t=Yn.DEFAULT_MAPPING,r=Cs,o=Cs,a=zi,u=Rs,c=Ci,d=Xi,h=Yn.DEFAULT_ANISOTROPY,p=Xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eP++}),this.uuid=Xo(),this.name="",this.source=new nm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=a,this.minFilter=u,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=d,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rd).x}get height(){return this.source.getSize(Rd).y}get depth(){return this.source.getSize(Rd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kh:e.x=e.x-Math.floor(e.x);break;case Cs:e.x=e.x<0?0:1;break;case Bh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kh:e.y=e.y-Math.floor(e.y);break;case Cs:e.y=e.y<0?0:1;break;case Bh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=eS;Yn.DEFAULT_ANISOTROPY=1;class $t{constructor(e=0,t=0,r=0,o=1){$t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,a=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*a,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*a,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*a,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,a;const d=e.elements,h=d[0],p=d[4],g=d[8],v=d[1],x=d[5],M=d[9],E=d[2],S=d[6],y=d[10];if(Math.abs(p-v)<.01&&Math.abs(g-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(p+v)<.1&&Math.abs(g+E)<.1&&Math.abs(M+S)<.1&&Math.abs(h+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(h+1)/2,A=(x+1)/2,k=(y+1)/2,O=(p+v)/4,U=(g+E)/4,V=(M+S)/4;return P>A&&P>k?P<.01?(r=0,o=.707106781,a=.707106781):(r=Math.sqrt(P),o=O/r,a=U/r):A>k?A<.01?(r=.707106781,o=0,a=.707106781):(o=Math.sqrt(A),r=O/o,a=V/o):k<.01?(r=.707106781,o=.707106781,a=0):(a=Math.sqrt(k),r=U/a,o=V/a),this.set(r,o,a,t),this}let b=Math.sqrt((S-M)*(S-M)+(g-E)*(g-E)+(v-p)*(v-p));return Math.abs(b)<.001&&(b=1),this.x=(S-M)/b,this.y=(g-E)/b,this.z=(v-p)/b,this.w=Math.acos((h+x+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(_t(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tP extends Wo{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);const o={width:e,height:t,depth:r.depth},a=new Yn(o);this.textures=[];const u=r.count;for(let c=0;c<u;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const t={minFilter:zi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new nm(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends tP{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class dS extends Yn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nP extends Yn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tl{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let u=0,c=a.count;u<c;u++)e.isMesh===!0?e.getVertexPosition(u,Si):Si.fromBufferAttribute(a,u),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_u.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),_u.copy(r.boundingBox)),_u.applyMatrix4(e.matrixWorld),this.union(_u)}const o=e.children;for(let a=0,u=o.length;a<u;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),yu.subVectors(this.max,Aa),lo.subVectors(e.a,Aa),uo.subVectors(e.b,Aa),co.subVectors(e.c,Aa),kr.subVectors(uo,lo),Br.subVectors(co,uo),ps.subVectors(lo,co);let t=[0,-kr.z,kr.y,0,-Br.z,Br.y,0,-ps.z,ps.y,kr.z,0,-kr.x,Br.z,0,-Br.x,ps.z,0,-ps.x,-kr.y,kr.x,0,-Br.y,Br.x,0,-ps.y,ps.x,0];return!Pd(t,lo,uo,co,yu)||(t=[1,0,0,0,1,0,0,0,1],!Pd(t,lo,uo,co,yu))?!1:(xu.crossVectors(kr,Br),t=[xu.x,xu.y,xu.z],Pd(t,lo,uo,co,yu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const rr=[new se,new se,new se,new se,new se,new se,new se,new se],Si=new se,_u=new tl,lo=new se,uo=new se,co=new se,kr=new se,Br=new se,ps=new se,Aa=new se,yu=new se,xu=new se,ms=new se;function Pd(n,e,t,r,o){for(let a=0,u=n.length-3;a<=u;a+=3){ms.fromArray(n,a);const c=o.x*Math.abs(ms.x)+o.y*Math.abs(ms.y)+o.z*Math.abs(ms.z),d=e.dot(ms),h=t.dot(ms),p=r.dot(ms);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>c)return!1}return!0}const iP=new tl,Ca=new se,bd=new se;class im{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):iP.setFromPoints(e).getCenter(r);let o=0;for(let a=0,u=e.length;a<u;a++)o=Math.max(o,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);const t=Ca.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ca,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(bd)),this.expandByPoint(Ca.copy(e.center).sub(bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const sr=new se,Dd=new se,Su=new se,Vr=new se,Ld=new se,Mu=new se,Id=new se;class rP{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Dd.copy(e).add(t).multiplyScalar(.5),Su.copy(t).sub(e).normalize(),Vr.copy(this.origin).sub(Dd);const a=e.distanceTo(t)*.5,u=-this.direction.dot(Su),c=Vr.dot(this.direction),d=-Vr.dot(Su),h=Vr.lengthSq(),p=Math.abs(1-u*u);let g,v,x,M;if(p>0)if(g=u*d-c,v=u*c-d,M=a*p,g>=0)if(v>=-M)if(v<=M){const E=1/p;g*=E,v*=E,x=g*(g+u*v+2*c)+v*(u*g+v+2*d)+h}else v=a,g=Math.max(0,-(u*v+c)),x=-g*g+v*(v+2*d)+h;else v=-a,g=Math.max(0,-(u*v+c)),x=-g*g+v*(v+2*d)+h;else v<=-M?(g=Math.max(0,-(-u*a+c)),v=g>0?-a:Math.min(Math.max(-a,-d),a),x=-g*g+v*(v+2*d)+h):v<=M?(g=0,v=Math.min(Math.max(-a,-d),a),x=v*(v+2*d)+h):(g=Math.max(0,-(u*a+c)),v=g>0?a:Math.min(Math.max(-a,-d),a),x=-g*g+v*(v+2*d)+h);else v=u>0?-a:a,g=Math.max(0,-(u*v+c)),x=-g*g+v*(v+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(Dd).addScaledVector(Su,v),x}intersectSphere(e,t){sr.subVectors(e.center,this.origin);const r=sr.dot(this.direction),o=sr.dot(sr)-r*r,a=e.radius*e.radius;if(o>a)return null;const u=Math.sqrt(a-o),c=r-u,d=r+u;return d<0?null:c<0?this.at(d,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,a,u,c,d;const h=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,v=this.origin;return h>=0?(r=(e.min.x-v.x)*h,o=(e.max.x-v.x)*h):(r=(e.max.x-v.x)*h,o=(e.min.x-v.x)*h),p>=0?(a=(e.min.y-v.y)*p,u=(e.max.y-v.y)*p):(a=(e.max.y-v.y)*p,u=(e.min.y-v.y)*p),r>u||a>o||((a>r||isNaN(r))&&(r=a),(u<o||isNaN(o))&&(o=u),g>=0?(c=(e.min.z-v.z)*g,d=(e.max.z-v.z)*g):(c=(e.max.z-v.z)*g,d=(e.min.z-v.z)*g),r>d||c>o)||((c>r||r!==r)&&(r=c),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,r,o,a){Ld.subVectors(t,e),Mu.subVectors(r,e),Id.crossVectors(Ld,Mu);let u=this.direction.dot(Id),c;if(u>0){if(o)return null;c=1}else if(u<0)c=-1,u=-u;else return null;Vr.subVectors(this.origin,e);const d=c*this.direction.dot(Mu.crossVectors(Vr,Mu));if(d<0)return null;const h=c*this.direction.dot(Ld.cross(Vr));if(h<0||d+h>u)return null;const p=-c*Vr.dot(Id);return p<0?null:this.at(p/u,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(e,t,r,o,a,u,c,d,h,p,g,v,x,M,E,S){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,u,c,d,h,p,g,v,x,M,E,S)}set(e,t,r,o,a,u,c,d,h,p,g,v,x,M,E,S){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=a,y[5]=u,y[9]=c,y[13]=d,y[2]=h,y[6]=p,y[10]=g,y[14]=v,y[3]=x,y[7]=M,y[11]=E,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/fo.setFromMatrixColumn(e,0).length(),a=1/fo.setFromMatrixColumn(e,1).length(),u=1/fo.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*a,t[5]=r[5]*a,t[6]=r[6]*a,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,a=e.z,u=Math.cos(r),c=Math.sin(r),d=Math.cos(o),h=Math.sin(o),p=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){const v=u*p,x=u*g,M=c*p,E=c*g;t[0]=d*p,t[4]=-d*g,t[8]=h,t[1]=x+M*h,t[5]=v-E*h,t[9]=-c*d,t[2]=E-v*h,t[6]=M+x*h,t[10]=u*d}else if(e.order==="YXZ"){const v=d*p,x=d*g,M=h*p,E=h*g;t[0]=v+E*c,t[4]=M*c-x,t[8]=u*h,t[1]=u*g,t[5]=u*p,t[9]=-c,t[2]=x*c-M,t[6]=E+v*c,t[10]=u*d}else if(e.order==="ZXY"){const v=d*p,x=d*g,M=h*p,E=h*g;t[0]=v-E*c,t[4]=-u*g,t[8]=M+x*c,t[1]=x+M*c,t[5]=u*p,t[9]=E-v*c,t[2]=-u*h,t[6]=c,t[10]=u*d}else if(e.order==="ZYX"){const v=u*p,x=u*g,M=c*p,E=c*g;t[0]=d*p,t[4]=M*h-x,t[8]=v*h+E,t[1]=d*g,t[5]=E*h+v,t[9]=x*h-M,t[2]=-h,t[6]=c*d,t[10]=u*d}else if(e.order==="YZX"){const v=u*d,x=u*h,M=c*d,E=c*h;t[0]=d*p,t[4]=E-v*g,t[8]=M*g+x,t[1]=g,t[5]=u*p,t[9]=-c*p,t[2]=-h*p,t[6]=x*g+M,t[10]=v-E*g}else if(e.order==="XZY"){const v=u*d,x=u*h,M=c*d,E=c*h;t[0]=d*p,t[4]=-g,t[8]=h*p,t[1]=v*g+E,t[5]=u*p,t[9]=x*g-M,t[2]=M*g-x,t[6]=c*p,t[10]=E*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sP,e,oP)}lookAt(e,t,r){const o=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),zr.crossVectors(r,Qn),zr.lengthSq()===0&&(Math.abs(r.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),zr.crossVectors(r,Qn)),zr.normalize(),Eu.crossVectors(Qn,zr),o[0]=zr.x,o[4]=Eu.x,o[8]=Qn.x,o[1]=zr.y,o[5]=Eu.y,o[9]=Qn.y,o[2]=zr.z,o[6]=Eu.z,o[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,a=this.elements,u=r[0],c=r[4],d=r[8],h=r[12],p=r[1],g=r[5],v=r[9],x=r[13],M=r[2],E=r[6],S=r[10],y=r[14],b=r[3],P=r[7],A=r[11],k=r[15],O=o[0],U=o[4],V=o[8],D=o[12],C=o[1],B=o[5],oe=o[9],K=o[13],le=o[2],ce=o[6],ae=o[10],Q=o[14],N=o[3],re=o[7],te=o[11],F=o[15];return a[0]=u*O+c*C+d*le+h*N,a[4]=u*U+c*B+d*ce+h*re,a[8]=u*V+c*oe+d*ae+h*te,a[12]=u*D+c*K+d*Q+h*F,a[1]=p*O+g*C+v*le+x*N,a[5]=p*U+g*B+v*ce+x*re,a[9]=p*V+g*oe+v*ae+x*te,a[13]=p*D+g*K+v*Q+x*F,a[2]=M*O+E*C+S*le+y*N,a[6]=M*U+E*B+S*ce+y*re,a[10]=M*V+E*oe+S*ae+y*te,a[14]=M*D+E*K+S*Q+y*F,a[3]=b*O+P*C+A*le+k*N,a[7]=b*U+P*B+A*ce+k*re,a[11]=b*V+P*oe+A*ae+k*te,a[15]=b*D+P*K+A*Q+k*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],a=e[12],u=e[1],c=e[5],d=e[9],h=e[13],p=e[2],g=e[6],v=e[10],x=e[14],M=e[3],E=e[7],S=e[11],y=e[15];return M*(+a*d*g-o*h*g-a*c*v+r*h*v+o*c*x-r*d*x)+E*(+t*d*x-t*h*v+a*u*v-o*u*x+o*h*p-a*d*p)+S*(+t*h*g-t*c*x-a*u*g+r*u*x+a*c*p-r*h*p)+y*(-o*c*p-t*d*g+t*c*v+o*u*g-r*u*v+r*d*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],g=e[9],v=e[10],x=e[11],M=e[12],E=e[13],S=e[14],y=e[15],b=g*S*h-E*v*h+E*d*x-c*S*x-g*d*y+c*v*y,P=M*v*h-p*S*h-M*d*x+u*S*x+p*d*y-u*v*y,A=p*E*h-M*g*h+M*c*x-u*E*x-p*c*y+u*g*y,k=M*g*d-p*E*d-M*c*v+u*E*v+p*c*S-u*g*S,O=t*b+r*P+o*A+a*k;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/O;return e[0]=b*U,e[1]=(E*v*a-g*S*a-E*o*x+r*S*x+g*o*y-r*v*y)*U,e[2]=(c*S*a-E*d*a+E*o*h-r*S*h-c*o*y+r*d*y)*U,e[3]=(g*d*a-c*v*a-g*o*h+r*v*h+c*o*x-r*d*x)*U,e[4]=P*U,e[5]=(p*S*a-M*v*a+M*o*x-t*S*x-p*o*y+t*v*y)*U,e[6]=(M*d*a-u*S*a-M*o*h+t*S*h+u*o*y-t*d*y)*U,e[7]=(u*v*a-p*d*a+p*o*h-t*v*h-u*o*x+t*d*x)*U,e[8]=A*U,e[9]=(M*g*a-p*E*a-M*r*x+t*E*x+p*r*y-t*g*y)*U,e[10]=(u*E*a-M*c*a+M*r*h-t*E*h-u*r*y+t*c*y)*U,e[11]=(p*c*a-u*g*a-p*r*h+t*g*h+u*r*x-t*c*x)*U,e[12]=k*U,e[13]=(p*E*o-M*g*o+M*r*v-t*E*v-p*r*S+t*g*S)*U,e[14]=(M*c*o-u*E*o-M*r*d+t*E*d+u*r*S-t*c*S)*U,e[15]=(u*g*o-p*c*o+p*r*d-t*g*d-u*r*v+t*c*v)*U,this}scale(e){const t=this.elements,r=e.x,o=e.y,a=e.z;return t[0]*=r,t[4]*=o,t[8]*=a,t[1]*=r,t[5]*=o,t[9]*=a,t[2]*=r,t[6]*=o,t[10]*=a,t[3]*=r,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),a=1-r,u=e.x,c=e.y,d=e.z,h=a*u,p=a*c;return this.set(h*u+r,h*c-o*d,h*d+o*c,0,h*c+o*d,p*c+r,p*d-o*u,0,h*d-o*c,p*d+o*u,a*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,a,u){return this.set(1,r,a,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,a=t._x,u=t._y,c=t._z,d=t._w,h=a+a,p=u+u,g=c+c,v=a*h,x=a*p,M=a*g,E=u*p,S=u*g,y=c*g,b=d*h,P=d*p,A=d*g,k=r.x,O=r.y,U=r.z;return o[0]=(1-(E+y))*k,o[1]=(x+A)*k,o[2]=(M-P)*k,o[3]=0,o[4]=(x-A)*O,o[5]=(1-(v+y))*O,o[6]=(S+b)*O,o[7]=0,o[8]=(M+P)*U,o[9]=(S-b)*U,o[10]=(1-(v+E))*U,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let a=fo.set(o[0],o[1],o[2]).length();const u=fo.set(o[4],o[5],o[6]).length(),c=fo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(a=-a),e.x=o[12],e.y=o[13],e.z=o[14],Mi.copy(this);const h=1/a,p=1/u,g=1/c;return Mi.elements[0]*=h,Mi.elements[1]*=h,Mi.elements[2]*=h,Mi.elements[4]*=p,Mi.elements[5]*=p,Mi.elements[6]*=p,Mi.elements[8]*=g,Mi.elements[9]*=g,Mi.elements[10]*=g,t.setFromRotationMatrix(Mi),r.x=a,r.y=u,r.z=c,this}makePerspective(e,t,r,o,a,u,c=dr){const d=this.elements,h=2*a/(t-e),p=2*a/(r-o),g=(t+e)/(t-e),v=(r+o)/(r-o);let x,M;if(c===dr)x=-(u+a)/(u-a),M=-2*u*a/(u-a);else if(c===hc)x=-u/(u-a),M=-u*a/(u-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=h,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=p,d[9]=v,d[13]=0,d[2]=0,d[6]=0,d[10]=x,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,r,o,a,u,c=dr){const d=this.elements,h=1/(t-e),p=1/(r-o),g=1/(u-a),v=(t+e)*h,x=(r+o)*p;let M,E;if(c===dr)M=(u+a)*g,E=-2*g;else if(c===hc)M=a*g,E=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-v,d[1]=0,d[5]=2*p,d[9]=0,d[13]=-x,d[2]=0,d[6]=0,d[10]=E,d[14]=-M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const fo=new se,Mi=new Kt,sP=new se(0,0,0),oP=new se(1,1,1),zr=new se,Eu=new se,Qn=new se,x_=new Kt,S_=new el;class ji{constructor(e=0,t=0,r=0,o=ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,a=o[0],u=o[4],c=o[8],d=o[1],h=o[5],p=o[9],g=o[2],v=o[6],x=o[10];switch(t){case"XYZ":this._y=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-u,a)):(this._x=Math.atan2(v,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(_t(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-_t(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,h),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-p,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return x_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(x_,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return S_.setFromEuler(this),this.setFromQuaternion(S_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ji.DEFAULT_ORDER="XYZ";class hS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let aP=0;const M_=new se,ho=new el,or=new Kt,Tu=new se,Ra=new se,lP=new se,uP=new el,E_=new se(1,0,0),T_=new se(0,1,0),w_=new se(0,0,1),A_={type:"added"},cP={type:"removed"},po={type:"childadded",child:null},Ud={type:"childremoved",child:null};class Sn extends Wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:aP++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const e=new se,t=new ji,r=new el,o=new se(1,1,1);function a(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(a),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Kt},normalMatrix:{value:new ct}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ho.setFromAxisAngle(e,t),this.quaternion.multiply(ho),this}rotateOnWorldAxis(e,t){return ho.setFromAxisAngle(e,t),this.quaternion.premultiply(ho),this}rotateX(e){return this.rotateOnAxis(E_,e)}rotateY(e){return this.rotateOnAxis(T_,e)}rotateZ(e){return this.rotateOnAxis(w_,e)}translateOnAxis(e,t){return M_.copy(e).applyQuaternion(this.quaternion),this.position.add(M_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(E_,e)}translateY(e){return this.translateOnAxis(T_,e)}translateZ(e){return this.translateOnAxis(w_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Tu.copy(e):Tu.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(Ra,Tu,this.up):or.lookAt(Tu,Ra,this.up),this.quaternion.setFromRotationMatrix(or),o&&(or.extractRotation(o.matrixWorld),ho.setFromRotationMatrix(or),this.quaternion.premultiply(ho.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(A_),po.child=e,this.dispatchEvent(po),po.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cP),Ud.child=e,this.dispatchEvent(Ud),Ud.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(A_),po.child=e,this.dispatchEvent(po),po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let a=0,u=o.length;a<u;a++)o[a].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,lP),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,uP,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let a=0,u=o.length;a<u;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(c=>({...c})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const d=c.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){const g=d[h];a(e.shapes,g)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let d=0,h=this.material.length;d<h;d++)c.push(a(e.materials,this.material[d]));o.material=c}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){const d=this.animations[c];o.animations.push(a(e.animations,d))}}if(t){const c=u(e.geometries),d=u(e.materials),h=u(e.textures),p=u(e.images),g=u(e.shapes),v=u(e.skeletons),x=u(e.animations),M=u(e.nodes);c.length>0&&(r.geometries=c),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),p.length>0&&(r.images=p),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),x.length>0&&(r.animations=x),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}Sn.DEFAULT_UP=new se(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new se,ar=new se,Nd=new se,lr=new se,mo=new se,go=new se,C_=new se,Fd=new se,Od=new se,kd=new se,Bd=new $t,Vd=new $t,zd=new $t;class wi{constructor(e=new se,t=new se,r=new se){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Ei.subVectors(e,t),o.cross(Ei);const a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,r,o,a){Ei.subVectors(o,t),ar.subVectors(r,t),Nd.subVectors(e,t);const u=Ei.dot(Ei),c=Ei.dot(ar),d=Ei.dot(Nd),h=ar.dot(ar),p=ar.dot(Nd),g=u*h-c*c;if(g===0)return a.set(0,0,0),null;const v=1/g,x=(h*d-c*p)*v,M=(u*p-c*d)*v;return a.set(1-x-M,M,x)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,r,o,a,u,c,d){return this.getBarycoord(e,t,r,o,lr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,lr.x),d.addScaledVector(u,lr.y),d.addScaledVector(c,lr.z),d)}static getInterpolatedAttribute(e,t,r,o,a,u){return Bd.setScalar(0),Vd.setScalar(0),zd.setScalar(0),Bd.fromBufferAttribute(e,t),Vd.fromBufferAttribute(e,r),zd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Bd,a.x),u.addScaledVector(Vd,a.y),u.addScaledVector(zd,a.z),u}static isFrontFacing(e,t,r,o){return Ei.subVectors(r,t),ar.subVectors(e,t),Ei.cross(ar).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Ei.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,a){return wi.getInterpolation(e,this.a,this.b,this.c,t,r,o,a)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,a=this.c;let u,c;mo.subVectors(o,r),go.subVectors(a,r),Fd.subVectors(e,r);const d=mo.dot(Fd),h=go.dot(Fd);if(d<=0&&h<=0)return t.copy(r);Od.subVectors(e,o);const p=mo.dot(Od),g=go.dot(Od);if(p>=0&&g<=p)return t.copy(o);const v=d*g-p*h;if(v<=0&&d>=0&&p<=0)return u=d/(d-p),t.copy(r).addScaledVector(mo,u);kd.subVectors(e,a);const x=mo.dot(kd),M=go.dot(kd);if(M>=0&&x<=M)return t.copy(a);const E=x*h-d*M;if(E<=0&&h>=0&&M<=0)return c=h/(h-M),t.copy(r).addScaledVector(go,c);const S=p*M-x*g;if(S<=0&&g-p>=0&&x-M>=0)return C_.subVectors(a,o),c=(g-p)/(g-p+(x-M)),t.copy(o).addScaledVector(C_,c);const y=1/(S+E+v);return u=E*y,c=v*y,t.copy(r).addScaledVector(mo,u).addScaledVector(go,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const pS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hr={h:0,s:0,l:0},wu={h:0,s:0,l:0};function Hd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class yt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ct.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Ct.workingColorSpace){if(e=tm(e,1),t=_t(t,0,1),r=_t(r,0,1),t===0)this.r=this.g=this.b=r;else{const a=r<=.5?r*(1+t):r+t-r*t,u=2*r-a;this.r=Hd(u,a,e+1/3),this.g=Hd(u,a,e),this.b=Hd(u,a,e-1/3)}return Ct.colorSpaceToWorking(this,o),this}setStyle(e,t=ti){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const u=o[1],c=o[2];switch(u){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=o[1],u=a.length;if(u===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){const r=pS[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=Do(e.r),this.g=Do(e.g),this.b=Do(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Ct.workingToColorSpace(Rn.copy(this),e),Math.round(_t(Rn.r*255,0,255))*65536+Math.round(_t(Rn.g*255,0,255))*256+Math.round(_t(Rn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Rn.copy(this),t);const r=Rn.r,o=Rn.g,a=Rn.b,u=Math.max(r,o,a),c=Math.min(r,o,a);let d,h;const p=(c+u)/2;if(c===u)d=0,h=0;else{const g=u-c;switch(h=p<=.5?g/(u+c):g/(2-u-c),u){case r:d=(o-a)/g+(o<a?6:0);break;case o:d=(a-r)/g+2;break;case a:d=(r-o)/g+4;break}d/=6}return e.h=d,e.s=h,e.l=p,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ti){Ct.workingToColorSpace(Rn.copy(this),e);const t=Rn.r,r=Rn.g,o=Rn.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Hr),this.setHSL(Hr.h+e,Hr.s+t,Hr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Hr),e.getHSL(wu);const r=Ba(Hr.h,wu.h,t),o=Ba(Hr.s,wu.s,t),a=Ba(Hr.l,wu.l,t);return this.setHSL(r,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*o,this.g=a[1]*t+a[4]*r+a[7]*o,this.b=a[2]*t+a[5]*r+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new yt;yt.NAMES=pS;let fP=0;class nl extends Wo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fP++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=Po,this.side=Kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Rh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Po&&(r.blending=this.blending),this.side!==Kr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ch&&(r.blendSrc=this.blendSrc),this.blendDst!==Rh&&(r.blendDst=this.blendDst),this.blendEquation!==Es&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Fo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==d_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oo&&(r.stencilFail=this.stencilFail),this.stencilZFail!==oo&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==oo&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(a){const u=[];for(const c in a){const d=a[c];delete d.metadata,u.push(d)}return u}if(t){const a=o(e.textures),u=o(e.images);a.length>0&&(r.textures=a),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let a=0;a!==o;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mS extends nl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Jx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new se,Au=new St;let dP=0;class Wi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dP++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=h_,this.updateRanges=[],this.gpuType=fr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Au.fromBufferAttribute(this,t),Au.applyMatrix3(e),this.setXY(t,Au.x,Au.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Eo(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=In(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Eo(t,this.array)),t}setX(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Eo(t,this.array)),t}setY(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Eo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Eo(t,this.array)),t}setW(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=In(t,this.array),r=In(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=In(t,this.array),r=In(r,this.array),o=In(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,a){return e*=this.itemSize,this.normalized&&(t=In(t,this.array),r=In(r,this.array),o=In(o,this.array),a=In(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==h_&&(e.usage=this.usage),e}}class gS extends Wi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class vS extends Wi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class ii extends Wi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let hP=0;const ci=new Kt,Gd=new Sn,vo=new se,Jn=new tl,Pa=new tl,pn=new se;class mr extends Wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hP++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fS(e)?vS:gS)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const a=new ct().getNormalMatrix(e);r.applyNormalMatrix(a),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,r){return ci.makeTranslation(e,t,r),this.applyMatrix4(ci),this}scale(e,t,r){return ci.makeScale(e,t,r),this.applyMatrix4(ci),this}lookAt(e){return Gd.lookAt(e),Gd.updateMatrix(),this.applyMatrix4(Gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,a=e.length;o<a;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new ii(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const a=e[o];t.setXYZ(o,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Jn.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new im);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const r=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let a=0,u=t.length;a<u;a++){const c=t[a];Pa.setFromBufferAttribute(c),this.morphTargetsRelative?(pn.addVectors(Jn.min,Pa.min),Jn.expandByPoint(pn),pn.addVectors(Jn.max,Pa.max),Jn.expandByPoint(pn)):(Jn.expandByPoint(Pa.min),Jn.expandByPoint(Pa.max))}Jn.getCenter(r);let o=0;for(let a=0,u=e.count;a<u;a++)pn.fromBufferAttribute(e,a),o=Math.max(o,r.distanceToSquared(pn));if(t)for(let a=0,u=t.length;a<u;a++){const c=t[a],d=this.morphTargetsRelative;for(let h=0,p=c.count;h<p;h++)pn.fromBufferAttribute(c,h),d&&(vo.fromBufferAttribute(e,h),pn.add(vo)),o=Math.max(o,r.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wi(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),c=[],d=[];for(let V=0;V<r.count;V++)c[V]=new se,d[V]=new se;const h=new se,p=new se,g=new se,v=new St,x=new St,M=new St,E=new se,S=new se;function y(V,D,C){h.fromBufferAttribute(r,V),p.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),v.fromBufferAttribute(a,V),x.fromBufferAttribute(a,D),M.fromBufferAttribute(a,C),p.sub(h),g.sub(h),x.sub(v),M.sub(v);const B=1/(x.x*M.y-M.x*x.y);isFinite(B)&&(E.copy(p).multiplyScalar(M.y).addScaledVector(g,-x.y).multiplyScalar(B),S.copy(g).multiplyScalar(x.x).addScaledVector(p,-M.x).multiplyScalar(B),c[V].add(E),c[D].add(E),c[C].add(E),d[V].add(S),d[D].add(S),d[C].add(S))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let V=0,D=b.length;V<D;++V){const C=b[V],B=C.start,oe=C.count;for(let K=B,le=B+oe;K<le;K+=3)y(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const P=new se,A=new se,k=new se,O=new se;function U(V){k.fromBufferAttribute(o,V),O.copy(k);const D=c[V];P.copy(D),P.sub(k.multiplyScalar(k.dot(D))).normalize(),A.crossVectors(O,D);const B=A.dot(d[V])<0?-1:1;u.setXYZW(V,P.x,P.y,P.z,B)}for(let V=0,D=b.length;V<D;++V){const C=b[V],B=C.start,oe=C.count;for(let K=B,le=B+oe;K<le;K+=3)U(e.getX(K+0)),U(e.getX(K+1)),U(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Wi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,x=r.count;v<x;v++)r.setXYZ(v,0,0,0);const o=new se,a=new se,u=new se,c=new se,d=new se,h=new se,p=new se,g=new se;if(e)for(let v=0,x=e.count;v<x;v+=3){const M=e.getX(v+0),E=e.getX(v+1),S=e.getX(v+2);o.fromBufferAttribute(t,M),a.fromBufferAttribute(t,E),u.fromBufferAttribute(t,S),p.subVectors(u,a),g.subVectors(o,a),p.cross(g),c.fromBufferAttribute(r,M),d.fromBufferAttribute(r,E),h.fromBufferAttribute(r,S),c.add(p),d.add(p),h.add(p),r.setXYZ(M,c.x,c.y,c.z),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(S,h.x,h.y,h.z)}else for(let v=0,x=t.count;v<x;v+=3)o.fromBufferAttribute(t,v+0),a.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),p.subVectors(u,a),g.subVectors(o,a),p.cross(g),r.setXYZ(v+0,p.x,p.y,p.z),r.setXYZ(v+1,p.x,p.y,p.z),r.setXYZ(v+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(c,d){const h=c.array,p=c.itemSize,g=c.normalized,v=new h.constructor(d.length*p);let x=0,M=0;for(let E=0,S=d.length;E<S;E++){c.isInterleavedBufferAttribute?x=d[E]*c.data.stride+c.offset:x=d[E]*p;for(let y=0;y<p;y++)v[M++]=h[x++]}return new Wi(v,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mr,r=this.index.array,o=this.attributes;for(const c in o){const d=o[c],h=e(d,r);t.setAttribute(c,h)}const a=this.morphAttributes;for(const c in a){const d=[],h=a[c];for(let p=0,g=h.length;p<g;p++){const v=h[p],x=e(v,r);d.push(x)}t.morphAttributes[c]=d}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let c=0,d=u.length;c<d;c++){const h=u[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const h=r[d];e.data.attributes[d]=h.toJSON(e.data)}const o={};let a=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],p=[];for(let g=0,v=h.length;g<v;g++){const x=h[g];p.push(x.toJSON(e.data))}p.length>0&&(o[d]=p,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const h in o){const p=o[h];this.setAttribute(h,p.clone(t))}const a=e.morphAttributes;for(const h in a){const p=[],g=a[h];for(let v=0,x=g.length;v<x;v++)p.push(g[v].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,p=u.length;h<p;h++){const g=u[h];this.addGroup(g.start,g.count,g.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const R_=new Kt,gs=new rP,Cu=new im,P_=new se,Ru=new se,Pu=new se,bu=new se,Wd=new se,Du=new se,b_=new se,Lu=new se;class gn extends Sn{constructor(e=new mr,t=new mS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=o.length;a<u;a++){const c=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,a=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const c=this.morphTargetInfluences;if(a&&c){Du.set(0,0,0);for(let d=0,h=a.length;d<h;d++){const p=c[d],g=a[d];p!==0&&(Wd.fromBufferAttribute(g,e),u?Du.addScaledVector(Wd,p):Du.addScaledVector(Wd.sub(t),p))}t.add(Du)}return t}raycast(e,t){const r=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Cu.copy(r.boundingSphere),Cu.applyMatrix4(a),gs.copy(e.ray).recast(e.near),!(Cu.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Cu,P_)===null||gs.origin.distanceToSquared(P_)>(e.far-e.near)**2))&&(R_.copy(a).invert(),gs.copy(e.ray).applyMatrix4(R_),!(r.boundingBox!==null&&gs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,r){let o;const a=this.geometry,u=this.material,c=a.index,d=a.attributes.position,h=a.attributes.uv,p=a.attributes.uv1,g=a.attributes.normal,v=a.groups,x=a.drawRange;if(c!==null)if(Array.isArray(u))for(let M=0,E=v.length;M<E;M++){const S=v[M],y=u[S.materialIndex],b=Math.max(S.start,x.start),P=Math.min(c.count,Math.min(S.start+S.count,x.start+x.count));for(let A=b,k=P;A<k;A+=3){const O=c.getX(A),U=c.getX(A+1),V=c.getX(A+2);o=Iu(this,y,e,r,h,p,g,O,U,V),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,x.start),E=Math.min(c.count,x.start+x.count);for(let S=M,y=E;S<y;S+=3){const b=c.getX(S),P=c.getX(S+1),A=c.getX(S+2);o=Iu(this,u,e,r,h,p,g,b,P,A),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(u))for(let M=0,E=v.length;M<E;M++){const S=v[M],y=u[S.materialIndex],b=Math.max(S.start,x.start),P=Math.min(d.count,Math.min(S.start+S.count,x.start+x.count));for(let A=b,k=P;A<k;A+=3){const O=A,U=A+1,V=A+2;o=Iu(this,y,e,r,h,p,g,O,U,V),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,x.start),E=Math.min(d.count,x.start+x.count);for(let S=M,y=E;S<y;S+=3){const b=S,P=S+1,A=S+2;o=Iu(this,u,e,r,h,p,g,b,P,A),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function pP(n,e,t,r,o,a,u,c){let d;if(e.side===jn?d=r.intersectTriangle(u,a,o,!0,c):d=r.intersectTriangle(o,a,u,e.side===Kr,c),d===null)return null;Lu.copy(c),Lu.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Lu);return h<t.near||h>t.far?null:{distance:h,point:Lu.clone(),object:n}}function Iu(n,e,t,r,o,a,u,c,d,h){n.getVertexPosition(c,Ru),n.getVertexPosition(d,Pu),n.getVertexPosition(h,bu);const p=pP(n,e,t,r,Ru,Pu,bu,b_);if(p){const g=new se;wi.getBarycoord(b_,Ru,Pu,bu,g),o&&(p.uv=wi.getInterpolatedAttribute(o,c,d,h,g,new St)),a&&(p.uv1=wi.getInterpolatedAttribute(a,c,d,h,g,new St)),u&&(p.normal=wi.getInterpolatedAttribute(u,c,d,h,g,new se),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));const v={a:c,b:d,c:h,normal:new se,materialIndex:0};wi.getNormal(Ru,Pu,bu,v.normal),p.face=v,p.barycoord=g}return p}class il extends mr{constructor(e=1,t=1,r=1,o=1,a=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:a,depthSegments:u};const c=this;o=Math.floor(o),a=Math.floor(a),u=Math.floor(u);const d=[],h=[],p=[],g=[];let v=0,x=0;M("z","y","x",-1,-1,r,t,e,u,a,0),M("z","y","x",1,-1,r,t,-e,u,a,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,a,4),M("x","y","z",-1,-1,e,t,-r,o,a,5),this.setIndex(d),this.setAttribute("position",new ii(h,3)),this.setAttribute("normal",new ii(p,3)),this.setAttribute("uv",new ii(g,2));function M(E,S,y,b,P,A,k,O,U,V,D){const C=A/U,B=k/V,oe=A/2,K=k/2,le=O/2,ce=U+1,ae=V+1;let Q=0,N=0;const re=new se;for(let te=0;te<ae;te++){const F=te*B-K;for(let ee=0;ee<ce;ee++){const Re=ee*C-oe;re[E]=Re*b,re[S]=F*P,re[y]=le,h.push(re.x,re.y,re.z),re[E]=0,re[S]=0,re[y]=O>0?1:-1,p.push(re.x,re.y,re.z),g.push(ee/U),g.push(1-te/V),Q+=1}}for(let te=0;te<V;te++)for(let F=0;F<U;F++){const ee=v+F+ce*te,Re=v+F+ce*(te+1),J=v+(F+1)+ce*(te+1),de=v+(F+1)+ce*te;d.push(ee,Re,de),d.push(Re,J,de),N+=6}c.addGroup(x,N,D),x+=N,v+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new il(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vo(n){const e={};for(const t in n){e[t]={};for(const r in n[t]){const o=n[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Un(n){const e={};for(let t=0;t<n.length;t++){const r=Vo(n[t]);for(const o in r)e[o]=r[o]}return e}function mP(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _S(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const gP={clone:Vo,merge:Un};var vP=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_P=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zr extends nl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vP,this.fragmentShader=_P,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vo(e.uniforms),this.uniformsGroups=mP(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class yS extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=dr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gr=new se,D_=new St,L_=new St;class fi extends yS{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z)}getViewSize(e,t){return this.getViewBounds(e,D_,L_),t.subVectors(L_,D_)}setViewOffset(e,t,r,o,a,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ka*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,a=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,h=u.fullHeight;a+=u.offsetX*o/d,t-=u.offsetY*r/h,o*=u.width/d,r*=u.height/h}const c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const _o=-90,yo=1;class yP extends Sn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new fi(_o,yo,e,t);o.layers=this.layers,this.add(o);const a=new fi(_o,yo,e,t);a.layers=this.layers,this.add(a);const u=new fi(_o,yo,e,t);u.layers=this.layers,this.add(u);const c=new fi(_o,yo,e,t);c.layers=this.layers,this.add(c);const d=new fi(_o,yo,e,t);d.layers=this.layers,this.add(d);const h=new fi(_o,yo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,a,u,c,d]=t;for(const h of t)this.remove(h);if(e===dr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===hc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,u,c,d,h,p]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,a),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,c),e.setRenderTarget(r,3,o),e.render(t,d),e.setRenderTarget(r,4,o),e.render(t,h),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(t,p),e.setRenderTarget(g,v,x),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class xS extends Yn{constructor(e=[],t=Oo,r,o,a,u,c,d,h,p){super(e,t,r,o,a,u,c,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xP extends Us{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new xS(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new il(5,5,5),a=new Zr({name:"CubemapFromEquirect",uniforms:Vo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:jn,blending:Yr});a.uniforms.tEquirect.value=t;const u=new gn(o,a),c=t.minFilter;return t.minFilter===Rs&&(t.minFilter=zi),new yP(1,10,this).update(e,u),t.minFilter=c,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const a=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(a)}}class hr extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const SP={type:"move"};class Xd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,a=null,u=null;const c=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,r),y=this._getHandJoint(h,E);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const p=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],v=p.position.distanceTo(g.position),x=.02,M=.005;h.inputState.pinching&&v>x+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&v<=x-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));c!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&a!==null&&(o=a),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(SP)))}return c!==null&&(c.visible=o!==null),d!==null&&(d.visible=a!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new hr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class MP extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const jd=new se,EP=new se,TP=new ct;class Ss{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=jd.subVectors(r,t).cross(EP.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(jd),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/o;return a<0||a>1?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||TP.getNormalMatrix(e),o=this.coplanarPoint(jd).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vs=new im,wP=new St(.5,.5),Uu=new se;class rm{constructor(e=new Ss,t=new Ss,r=new Ss,o=new Ss,a=new Ss,u=new Ss){this.planes=[e,t,r,o,a,u]}set(e,t,r,o,a,u){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(r),c[3].copy(o),c[4].copy(a),c[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=dr){const r=this.planes,o=e.elements,a=o[0],u=o[1],c=o[2],d=o[3],h=o[4],p=o[5],g=o[6],v=o[7],x=o[8],M=o[9],E=o[10],S=o[11],y=o[12],b=o[13],P=o[14],A=o[15];if(r[0].setComponents(d-a,v-h,S-x,A-y).normalize(),r[1].setComponents(d+a,v+h,S+x,A+y).normalize(),r[2].setComponents(d+u,v+p,S+M,A+b).normalize(),r[3].setComponents(d-u,v-p,S-M,A-b).normalize(),r[4].setComponents(d-c,v-g,S-E,A-P).normalize(),t===dr)r[5].setComponents(d+c,v+g,S+E,A+P).normalize();else if(t===hc)r[5].setComponents(c,g,E,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);const t=wP.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Uu.x=o.normal.x>0?e.max.x:e.min.x,Uu.y=o.normal.y>0?e.max.y:e.min.y,Uu.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Uu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class SS extends Yn{constructor(e,t,r=Is,o,a,u,c=Pi,d=Pi,h,p=ja,g=1){if(p!==ja&&p!==Ya)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:g};super(v,o,a,u,c,d,p,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mc extends mr{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const a=e/2,u=t/2,c=Math.floor(r),d=Math.floor(o),h=c+1,p=d+1,g=e/c,v=t/d,x=[],M=[],E=[],S=[];for(let y=0;y<p;y++){const b=y*v-u;for(let P=0;P<h;P++){const A=P*g-a;M.push(A,-b,0),E.push(0,0,1),S.push(P/c),S.push(1-y/d)}}for(let y=0;y<d;y++)for(let b=0;b<c;b++){const P=b+h*y,A=b+h*(y+1),k=b+1+h*(y+1),O=b+1+h*y;x.push(P,A,O),x.push(A,k,O)}this.setIndex(x),this.setAttribute("position",new ii(M,3)),this.setAttribute("normal",new ii(E,3)),this.setAttribute("uv",new ii(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.width,e.height,e.widthSegments,e.heightSegments)}}class sm extends mr{constructor(e=1,t=32,r=16,o=0,a=Math.PI*2,u=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:a,thetaStart:u,thetaLength:c},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const d=Math.min(u+c,Math.PI);let h=0;const p=[],g=new se,v=new se,x=[],M=[],E=[],S=[];for(let y=0;y<=r;y++){const b=[],P=y/r;let A=0;y===0&&u===0?A=.5/t:y===r&&d===Math.PI&&(A=-.5/t);for(let k=0;k<=t;k++){const O=k/t;g.x=-e*Math.cos(o+O*a)*Math.sin(u+P*c),g.y=e*Math.cos(u+P*c),g.z=e*Math.sin(o+O*a)*Math.sin(u+P*c),M.push(g.x,g.y,g.z),v.copy(g).normalize(),E.push(v.x,v.y,v.z),S.push(O+A,1-P),b.push(h++)}p.push(b)}for(let y=0;y<r;y++)for(let b=0;b<t;b++){const P=p[y][b+1],A=p[y][b],k=p[y+1][b],O=p[y+1][b+1];(y!==0||u>0)&&x.push(P,A,O),(y!==r-1||d<Math.PI)&&x.push(A,k,O)}this.setIndex(x),this.setAttribute("position",new ii(M,3)),this.setAttribute("normal",new ii(E,3)),this.setAttribute("uv",new ii(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class AP extends nl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uS,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class CP extends nl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=SR,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class RP extends nl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class MS extends Sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class PP extends MS{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Yd=new Kt,I_=new se,U_=new se;class bP{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rm,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;I_.setFromMatrixPosition(e.matrixWorld),t.position.copy(I_),U_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(U_),t.updateMatrixWorld(),Yd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Yd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ES extends yS{constructor(e=-1,t=1,r=1,o=-1,a=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=a,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,a,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let a=r-e,u=r+e,c=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,u=a+h*this.view.width,c-=p*this.view.offsetY,d=c-p*this.view.height}this.projectionMatrix.makeOrthographic(a,u,c,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class DP extends bP{constructor(){super(new ES(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class LP extends MS{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new DP}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class IP extends fi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function N_(n,e,t,r){const o=UP(r);switch(t){case rS:return n*e;case oS:return n*e/o.components*o.byteLength;case Qp:return n*e/o.components*o.byteLength;case aS:return n*e*2/o.components*o.byteLength;case Jp:return n*e*2/o.components*o.byteLength;case sS:return n*e*3/o.components*o.byteLength;case Ci:return n*e*4/o.components*o.byteLength;case em:return n*e*4/o.components*o.byteLength;case ju:case Yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qu:case $u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zh:case Gh:return Math.max(n,16)*Math.max(e,8)/4;case Vh:case Hh:return Math.max(n,8)*Math.max(e,8)/2;case Wh:case Xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $h:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ep:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case tp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case np:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ip:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case op:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ku:case ap:case lp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lS:case up:return Math.ceil(n/4)*Math.ceil(e/4)*8;case cp:case fp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function UP(n){switch(n){case Xi:case tS:return{byteLength:1,components:1};case Wa:case nS:case Ja:return{byteLength:2,components:1};case Kp:case Zp:return{byteLength:2,components:4};case Is:case $p:case fr:return{byteLength:4,components:1};case iS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function TS(){let n=null,e=!1,t=null,r=null;function o(a,u){t(a,u),r=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function NP(n){const e=new WeakMap;function t(c,d){const h=c.array,p=c.usage,g=h.byteLength,v=n.createBuffer();n.bindBuffer(d,v),n.bufferData(d,h,p),c.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:g}}function r(c,d,h){const p=d.array,g=d.updateRanges;if(n.bindBuffer(h,c),g.length===0)n.bufferSubData(h,0,p);else{g.sort((x,M)=>x.start-M.start);let v=0;for(let x=1;x<g.length;x++){const M=g[v],E=g[x];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++v,g[v]=E)}g.length=v+1;for(let x=0,M=g.length;x<M;x++){const E=g[x];n.bufferSubData(h,E.start*p.BYTES_PER_ELEMENT,p,E.start,E.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=e.get(c);d&&(n.deleteBuffer(d.buffer),e.delete(c))}function u(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,d));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,d),h.version=c.version}}return{get:o,remove:a,update:u}}var FP=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OP=`#ifdef USE_ALPHAHASH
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
#endif`,kP=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BP=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,VP=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zP=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HP=`#ifdef USE_AOMAP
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
#endif`,GP=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WP=`#ifdef USE_BATCHING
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
#endif`,XP=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jP=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YP=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qP=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$P=`#ifdef USE_IRIDESCENCE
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
#endif`,KP=`#ifdef USE_BUMPMAP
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
#endif`,ZP=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ib=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sb=`#define PI 3.141592653589793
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
} // validated`,ob=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ab=`vec3 transformedNormal = objectNormal;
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
#endif`,lb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ub=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,db="gl_FragColor = linearToOutputTexel( gl_FragColor );",hb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pb=`#ifdef USE_ENVMAP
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
#endif`,mb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gb=`#ifdef USE_ENVMAP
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
#endif`,vb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_b=`#ifdef USE_ENVMAP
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
#endif`,yb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eb=`#ifdef USE_GRADIENTMAP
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
}`,Tb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cb=`uniform bool receiveShadow;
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
#endif`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Pb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Db=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ib=`PhysicalMaterial material;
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
#endif`,Ub=`struct PhysicalMaterial {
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
}`,Nb=`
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
#endif`,Fb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ob=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xb=`#if defined( USE_POINTS_UV )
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
#endif`,jb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$b=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zb=`#ifdef USE_MORPHTARGETS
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
#endif`,Qb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r2=`#ifdef USE_NORMALMAP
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
#endif`,s2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x2=`float getShadowMask() {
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
}`,S2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M2=`#ifdef USE_SKINNING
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
#endif`,E2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T2=`#ifdef USE_SKINNING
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
#endif`,w2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P2=`#ifdef USE_TRANSMISSION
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
#endif`,b2=`#ifdef USE_TRANSMISSION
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
#endif`,D2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const N2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F2=`uniform sampler2D t2D;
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
}`,O2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z2=`#include <common>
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
}`,H2=`#if DEPTH_PACKING == 3200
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
}`,G2=`#define DISTANCE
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
}`,W2=`#define DISTANCE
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
}`,X2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y2=`uniform float scale;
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
}`,q2=`uniform vec3 diffuse;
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
}`,$2=`#include <common>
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
}`,K2=`uniform vec3 diffuse;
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
}`,Z2=`#define LAMBERT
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
}`,Q2=`#define LAMBERT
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
}`,J2=`#define MATCAP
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
}`,eD=`#define MATCAP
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
}`,tD=`#define NORMAL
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
}`,nD=`#define NORMAL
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
}`,iD=`#define PHONG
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
}`,rD=`#define PHONG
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
}`,sD=`#define STANDARD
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
}`,oD=`#define STANDARD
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
}`,aD=`#define TOON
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
}`,lD=`#define TOON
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
}`,uD=`uniform float size;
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
}`,cD=`uniform vec3 diffuse;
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
}`,fD=`#include <common>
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
}`,dD=`uniform vec3 color;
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
}`,hD=`uniform float rotation;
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
}`,pD=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:FP,alphahash_pars_fragment:OP,alphamap_fragment:kP,alphamap_pars_fragment:BP,alphatest_fragment:VP,alphatest_pars_fragment:zP,aomap_fragment:HP,aomap_pars_fragment:GP,batching_pars_vertex:WP,batching_vertex:XP,begin_vertex:jP,beginnormal_vertex:YP,bsdfs:qP,iridescence_fragment:$P,bumpmap_pars_fragment:KP,clipping_planes_fragment:ZP,clipping_planes_pars_fragment:QP,clipping_planes_pars_vertex:JP,clipping_planes_vertex:eb,color_fragment:tb,color_pars_fragment:nb,color_pars_vertex:ib,color_vertex:rb,common:sb,cube_uv_reflection_fragment:ob,defaultnormal_vertex:ab,displacementmap_pars_vertex:lb,displacementmap_vertex:ub,emissivemap_fragment:cb,emissivemap_pars_fragment:fb,colorspace_fragment:db,colorspace_pars_fragment:hb,envmap_fragment:pb,envmap_common_pars_fragment:mb,envmap_pars_fragment:gb,envmap_pars_vertex:vb,envmap_physical_pars_fragment:Rb,envmap_vertex:_b,fog_vertex:yb,fog_pars_vertex:xb,fog_fragment:Sb,fog_pars_fragment:Mb,gradientmap_pars_fragment:Eb,lightmap_pars_fragment:Tb,lights_lambert_fragment:wb,lights_lambert_pars_fragment:Ab,lights_pars_begin:Cb,lights_toon_fragment:Pb,lights_toon_pars_fragment:bb,lights_phong_fragment:Db,lights_phong_pars_fragment:Lb,lights_physical_fragment:Ib,lights_physical_pars_fragment:Ub,lights_fragment_begin:Nb,lights_fragment_maps:Fb,lights_fragment_end:Ob,logdepthbuf_fragment:kb,logdepthbuf_pars_fragment:Bb,logdepthbuf_pars_vertex:Vb,logdepthbuf_vertex:zb,map_fragment:Hb,map_pars_fragment:Gb,map_particle_fragment:Wb,map_particle_pars_fragment:Xb,metalnessmap_fragment:jb,metalnessmap_pars_fragment:Yb,morphinstance_vertex:qb,morphcolor_vertex:$b,morphnormal_vertex:Kb,morphtarget_pars_vertex:Zb,morphtarget_vertex:Qb,normal_fragment_begin:Jb,normal_fragment_maps:e2,normal_pars_fragment:t2,normal_pars_vertex:n2,normal_vertex:i2,normalmap_pars_fragment:r2,clearcoat_normal_fragment_begin:s2,clearcoat_normal_fragment_maps:o2,clearcoat_pars_fragment:a2,iridescence_pars_fragment:l2,opaque_fragment:u2,packing:c2,premultiplied_alpha_fragment:f2,project_vertex:d2,dithering_fragment:h2,dithering_pars_fragment:p2,roughnessmap_fragment:m2,roughnessmap_pars_fragment:g2,shadowmap_pars_fragment:v2,shadowmap_pars_vertex:_2,shadowmap_vertex:y2,shadowmask_pars_fragment:x2,skinbase_vertex:S2,skinning_pars_vertex:M2,skinning_vertex:E2,skinnormal_vertex:T2,specularmap_fragment:w2,specularmap_pars_fragment:A2,tonemapping_fragment:C2,tonemapping_pars_fragment:R2,transmission_fragment:P2,transmission_pars_fragment:b2,uv_pars_fragment:D2,uv_pars_vertex:L2,uv_vertex:I2,worldpos_vertex:U2,background_vert:N2,background_frag:F2,backgroundCube_vert:O2,backgroundCube_frag:k2,cube_vert:B2,cube_frag:V2,depth_vert:z2,depth_frag:H2,distanceRGBA_vert:G2,distanceRGBA_frag:W2,equirect_vert:X2,equirect_frag:j2,linedashed_vert:Y2,linedashed_frag:q2,meshbasic_vert:$2,meshbasic_frag:K2,meshlambert_vert:Z2,meshlambert_frag:Q2,meshmatcap_vert:J2,meshmatcap_frag:eD,meshnormal_vert:tD,meshnormal_frag:nD,meshphong_vert:iD,meshphong_frag:rD,meshphysical_vert:sD,meshphysical_frag:oD,meshtoon_vert:aD,meshtoon_frag:lD,points_vert:uD,points_frag:cD,shadow_vert:fD,shadow_frag:dD,sprite_vert:hD,sprite_frag:pD},De={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Bi={basic:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new yt(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Un([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Un([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new yt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Un([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Un([De.points,De.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Un([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Un([De.common,De.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Un([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Un([De.sprite,De.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Un([De.common,De.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Un([De.lights,De.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Bi.physical={uniforms:Un([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const Nu={r:0,b:0,g:0},_s=new ji,mD=new Kt;function gD(n,e,t,r,o,a,u){const c=new yt(0);let d=a===!0?0:1,h,p,g=null,v=0,x=null;function M(P){let A=P.isScene===!0?P.background:null;return A&&A.isTexture&&(A=(P.backgroundBlurriness>0?t:e).get(A)),A}function E(P){let A=!1;const k=M(P);k===null?y(c,d):k&&k.isColor&&(y(k,1),A=!0);const O=n.xr.getEnvironmentBlendMode();O==="additive"?r.buffers.color.setClear(0,0,0,1,u):O==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(n.autoClear||A)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(P,A){const k=M(A);k&&(k.isCubeTexture||k.mapping===Sc)?(p===void 0&&(p=new gn(new il(1,1,1),new Zr({name:"BackgroundCubeMaterial",uniforms:Vo(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,U,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),_s.copy(A.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),p.material.uniforms.envMap.value=k,p.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(mD.makeRotationFromEuler(_s)),p.material.toneMapped=Ct.getTransfer(k.colorSpace)!==It,(g!==k||v!==k.version||x!==n.toneMapping)&&(p.material.needsUpdate=!0,g=k,v=k.version,x=n.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):k&&k.isTexture&&(h===void 0&&(h=new gn(new Mc(2,2),new Zr({name:"BackgroundMaterial",uniforms:Vo(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=k,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=Ct.getTransfer(k.colorSpace)!==It,k.matrixAutoUpdate===!0&&k.updateMatrix(),h.material.uniforms.uvTransform.value.copy(k.matrix),(g!==k||v!==k.version||x!==n.toneMapping)&&(h.material.needsUpdate=!0,g=k,v=k.version,x=n.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function y(P,A){P.getRGB(Nu,_S(n)),r.buffers.color.setClear(Nu.r,Nu.g,Nu.b,A,u)}function b(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(P,A=1){c.set(P),d=A,y(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(P){d=P,y(c,d)},render:E,addToRenderList:S,dispose:b}}function vD(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=v(null);let a=o,u=!1;function c(C,B,oe,K,le){let ce=!1;const ae=g(K,oe,B);a!==ae&&(a=ae,h(a.object)),ce=x(C,K,oe,le),ce&&M(C,K,oe,le),le!==null&&e.update(le,n.ELEMENT_ARRAY_BUFFER),(ce||u)&&(u=!1,A(C,B,oe,K),le!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function d(){return n.createVertexArray()}function h(C){return n.bindVertexArray(C)}function p(C){return n.deleteVertexArray(C)}function g(C,B,oe){const K=oe.wireframe===!0;let le=r[C.id];le===void 0&&(le={},r[C.id]=le);let ce=le[B.id];ce===void 0&&(ce={},le[B.id]=ce);let ae=ce[K];return ae===void 0&&(ae=v(d()),ce[K]=ae),ae}function v(C){const B=[],oe=[],K=[];for(let le=0;le<t;le++)B[le]=0,oe[le]=0,K[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:oe,attributeDivisors:K,object:C,attributes:{},index:null}}function x(C,B,oe,K){const le=a.attributes,ce=B.attributes;let ae=0;const Q=oe.getAttributes();for(const N in Q)if(Q[N].location>=0){const te=le[N];let F=ce[N];if(F===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(F=C.instanceColor)),te===void 0||te.attribute!==F||F&&te.data!==F.data)return!0;ae++}return a.attributesNum!==ae||a.index!==K}function M(C,B,oe,K){const le={},ce=B.attributes;let ae=0;const Q=oe.getAttributes();for(const N in Q)if(Q[N].location>=0){let te=ce[N];te===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(te=C.instanceColor));const F={};F.attribute=te,te&&te.data&&(F.data=te.data),le[N]=F,ae++}a.attributes=le,a.attributesNum=ae,a.index=K}function E(){const C=a.newAttributes;for(let B=0,oe=C.length;B<oe;B++)C[B]=0}function S(C){y(C,0)}function y(C,B){const oe=a.newAttributes,K=a.enabledAttributes,le=a.attributeDivisors;oe[C]=1,K[C]===0&&(n.enableVertexAttribArray(C),K[C]=1),le[C]!==B&&(n.vertexAttribDivisor(C,B),le[C]=B)}function b(){const C=a.newAttributes,B=a.enabledAttributes;for(let oe=0,K=B.length;oe<K;oe++)B[oe]!==C[oe]&&(n.disableVertexAttribArray(oe),B[oe]=0)}function P(C,B,oe,K,le,ce,ae){ae===!0?n.vertexAttribIPointer(C,B,oe,le,ce):n.vertexAttribPointer(C,B,oe,K,le,ce)}function A(C,B,oe,K){E();const le=K.attributes,ce=oe.getAttributes(),ae=B.defaultAttributeValues;for(const Q in ce){const N=ce[Q];if(N.location>=0){let re=le[Q];if(re===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(re=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(re=C.instanceColor)),re!==void 0){const te=re.normalized,F=re.itemSize,ee=e.get(re);if(ee===void 0)continue;const Re=ee.buffer,J=ee.type,de=ee.bytesPerElement,Te=J===n.INT||J===n.UNSIGNED_INT||re.gpuType===$p;if(re.isInterleavedBufferAttribute){const ye=re.data,we=ye.stride,Qe=re.offset;if(ye.isInstancedInterleavedBuffer){for(let je=0;je<N.locationSize;je++)y(N.location+je,ye.meshPerAttribute);C.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let je=0;je<N.locationSize;je++)S(N.location+je);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let je=0;je<N.locationSize;je++)P(N.location+je,F/N.locationSize,J,te,we*de,(Qe+F/N.locationSize*je)*de,Te)}else{if(re.isInstancedBufferAttribute){for(let ye=0;ye<N.locationSize;ye++)y(N.location+ye,re.meshPerAttribute);C.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ye=0;ye<N.locationSize;ye++)S(N.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let ye=0;ye<N.locationSize;ye++)P(N.location+ye,F/N.locationSize,J,te,F*de,F/N.locationSize*ye*de,Te)}}else if(ae!==void 0){const te=ae[Q];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(N.location,te);break;case 3:n.vertexAttrib3fv(N.location,te);break;case 4:n.vertexAttrib4fv(N.location,te);break;default:n.vertexAttrib1fv(N.location,te)}}}}b()}function k(){V();for(const C in r){const B=r[C];for(const oe in B){const K=B[oe];for(const le in K)p(K[le].object),delete K[le];delete B[oe]}delete r[C]}}function O(C){if(r[C.id]===void 0)return;const B=r[C.id];for(const oe in B){const K=B[oe];for(const le in K)p(K[le].object),delete K[le];delete B[oe]}delete r[C.id]}function U(C){for(const B in r){const oe=r[B];if(oe[C.id]===void 0)continue;const K=oe[C.id];for(const le in K)p(K[le].object),delete K[le];delete oe[C.id]}}function V(){D(),u=!0,a!==o&&(a=o,h(a.object))}function D(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:c,reset:V,resetDefaultState:D,dispose:k,releaseStatesOfGeometry:O,releaseStatesOfProgram:U,initAttributes:E,enableAttribute:S,disableUnusedAttributes:b}}function _D(n,e,t){let r;function o(h){r=h}function a(h,p){n.drawArrays(r,h,p),t.update(p,r,1)}function u(h,p,g){g!==0&&(n.drawArraysInstanced(r,h,p,g),t.update(p,r,g))}function c(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,p,0,g);let x=0;for(let M=0;M<g;M++)x+=p[M];t.update(x,r,1)}function d(h,p,g,v){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let M=0;M<h.length;M++)u(h[M],p[M],v[M]);else{x.multiDrawArraysInstancedWEBGL(r,h,0,p,0,v,0,g);let M=0;for(let E=0;E<g;E++)M+=p[E]*v[E];t.update(M,r,1)}}this.setMode=o,this.render=a,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function yD(n,e,t,r){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(U){return!(U!==Ci&&r.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(U){const V=U===Ja&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Xi&&r.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==fr&&!V)}function d(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=d(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),S=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),k=M>0,O=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:x,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:A,vertexTextures:k,maxSamples:O}}function xD(n){const e=this;let t=null,r=0,o=!1,a=!1;const u=new Ss,c=new ct,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const x=g.length!==0||v||r!==0||o;return o=v,r=g.length,x},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,v){t=p(g,v,0)},this.setState=function(g,v,x){const M=g.clippingPlanes,E=g.clipIntersection,S=g.clipShadows,y=n.get(g);if(!o||M===null||M.length===0||a&&!S)a?p(null):h();else{const b=a?0:r,P=b*4;let A=y.clippingState||null;d.value=A,A=p(M,v,P,x);for(let k=0;k!==P;++k)A[k]=t[k];y.clippingState=A,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=b}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function p(g,v,x,M){const E=g!==null?g.length:0;let S=null;if(E!==0){if(S=d.value,M!==!0||S===null){const y=x+E*4,b=v.matrixWorldInverse;c.getNormalMatrix(b),(S===null||S.length<y)&&(S=new Float32Array(y));for(let P=0,A=x;P!==E;++P,A+=4)u.copy(g[P]).applyMatrix4(b,c),u.normal.toArray(S,A),S[A+3]=u.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function SD(n){let e=new WeakMap;function t(u,c){return c===Fh?u.mapping=Oo:c===Oh&&(u.mapping=ko),u}function r(u){if(u&&u.isTexture){const c=u.mapping;if(c===Fh||c===Oh)if(e.has(u)){const d=e.get(u).texture;return t(d,u.mapping)}else{const d=u.image;if(d&&d.height>0){const h=new xP(d.height);return h.fromEquirectangularTexture(n,u),e.set(u,h),u.addEventListener("dispose",o),t(h.texture,u.mapping)}else return null}}return u}function o(u){const c=u.target;c.removeEventListener("dispose",o);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap}return{get:r,dispose:a}}const Ro=4,F_=[.125,.215,.35,.446,.526,.582],Ts=20,qd=new ES,O_=new yt;let $d=null,Kd=0,Zd=0,Qd=!1;const Ms=(1+Math.sqrt(5))/2,xo=1/Ms,k_=[new se(-Ms,xo,0),new se(Ms,xo,0),new se(-xo,0,Ms),new se(xo,0,Ms),new se(0,Ms,-xo),new se(0,Ms,xo),new se(-1,1,-1),new se(1,1,-1),new se(-1,1,1),new se(1,1,1)],MD=new se;class B_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100,a={}){const{size:u=256,position:c=MD}=a;$d=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Zd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,r,o,d,c),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=H_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($d,Kd,Zd),this._renderer.xr.enabled=Qd,e.scissorTest=!1,Fu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Oo||e.mapping===ko?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$d=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Zd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:zi,minFilter:zi,generateMipmaps:!1,type:Ja,format:Ci,colorSpace:Bo,depthBuffer:!1},o=V_(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=V_(e,t,r);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ED(a)),this._blurMaterial=TD(a,e,t)}return o}_compileMaterial(e){const t=new gn(this._lodPlanes[0],e);this._renderer.compile(t,qd)}_sceneToCubeUV(e,t,r,o,a){const d=new fi(90,1,t,r),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,x=g.toneMapping;g.getClearColor(O_),g.toneMapping=qr,g.autoClear=!1;const M=new mS({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),E=new gn(new il,M);let S=!1;const y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,S=!0):(M.color.copy(O_),S=!0);for(let b=0;b<6;b++){const P=b%3;P===0?(d.up.set(0,h[b],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x+p[b],a.y,a.z)):P===1?(d.up.set(0,0,h[b]),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y+p[b],a.z)):(d.up.set(0,h[b],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y,a.z+p[b]));const A=this._cubeSize;Fu(o,P*A,b>2?A:0,A,A),g.setRenderTarget(o),S&&g.render(E,d),g.render(e,d)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=x,g.autoClear=v,e.background=y}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Oo||e.mapping===ko;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=H_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=z_());const a=o?this._cubemapMaterial:this._equirectMaterial,u=new gn(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=e;const d=this._cubeSize;Fu(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(u,qd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let a=1;a<o;a++){const u=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=k_[(o-a-1)%k_.length];this._blur(e,a-1,a,u,c)}t.autoClear=r}_blur(e,t,r,o,a){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",a),this._halfBlur(u,e,r,r,o,"longitudinal",a)}_halfBlur(e,t,r,o,a,u,c){const d=this._renderer,h=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,g=new gn(this._lodPlanes[o],h),v=h.uniforms,x=this._sizeLods[r]-1,M=isFinite(a)?Math.PI/(2*x):2*Math.PI/(2*Ts-1),E=a/M,S=isFinite(a)?1+Math.floor(p*E):Ts;S>Ts&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ts}`);const y=[];let b=0;for(let U=0;U<Ts;++U){const V=U/E,D=Math.exp(-V*V/2);y.push(D),U===0?b+=D:U<S&&(b+=2*D)}for(let U=0;U<y.length;U++)y[U]=y[U]/b;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=y,v.latitudinal.value=u==="latitudinal",c&&(v.poleAxis.value=c);const{_lodMax:P}=this;v.dTheta.value=M,v.mipInt.value=P-r;const A=this._sizeLods[o],k=3*A*(o>P-Ro?o-P+Ro:0),O=4*(this._cubeSize-A);Fu(t,k,O,3*A,2*A),d.setRenderTarget(t),d.render(g,qd)}}function ED(n){const e=[],t=[],r=[];let o=n;const a=n-Ro+1+F_.length;for(let u=0;u<a;u++){const c=Math.pow(2,o);t.push(c);let d=1/c;u>n-Ro?d=F_[u-n+Ro-1]:u===0&&(d=0),r.push(d);const h=1/(c-2),p=-h,g=1+h,v=[p,p,g,p,g,g,p,p,g,g,p,g],x=6,M=6,E=3,S=2,y=1,b=new Float32Array(E*M*x),P=new Float32Array(S*M*x),A=new Float32Array(y*M*x);for(let O=0;O<x;O++){const U=O%3*2/3-1,V=O>2?0:-1,D=[U,V,0,U+2/3,V,0,U+2/3,V+1,0,U,V,0,U+2/3,V+1,0,U,V+1,0];b.set(D,E*M*O),P.set(v,S*M*O);const C=[O,O,O,O,O,O];A.set(C,y*M*O)}const k=new mr;k.setAttribute("position",new Wi(b,E)),k.setAttribute("uv",new Wi(P,S)),k.setAttribute("faceIndex",new Wi(A,y)),e.push(k),o>Ro&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function V_(n,e,t){const r=new Us(n,e,t);return r.texture.mapping=Sc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Fu(n,e,t,r,o){n.viewport.set(e,t,r,o),n.scissor.set(e,t,r,o)}function TD(n,e,t){const r=new Float32Array(Ts),o=new se(0,1,0);return new Zr({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:om(),fragmentShader:`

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
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function z_(){return new Zr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:om(),fragmentShader:`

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
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function H_(){return new Zr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:om(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function om(){return`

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
	`}function wD(n){let e=new WeakMap,t=null;function r(c){if(c&&c.isTexture){const d=c.mapping,h=d===Fh||d===Oh,p=d===Oo||d===ko;if(h||p){let g=e.get(c);const v=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==v)return t===null&&(t=new B_(n)),g=h?t.fromEquirectangular(c,g):t.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),g.texture;if(g!==void 0)return g.texture;{const x=c.image;return h&&x&&x.height>0||p&&x&&o(x)?(t===null&&(t=new B_(n)),g=h?t.fromEquirectangular(c):t.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),c.addEventListener("dispose",a),g.texture):null}}}return c}function o(c){let d=0;const h=6;for(let p=0;p<h;p++)c[p]!==void 0&&d++;return d===h}function a(c){const d=c.target;d.removeEventListener("dispose",a);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function AD(n){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&bo("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function CD(n,e,t,r){const o={},a=new WeakMap;function u(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const M in v.attributes)e.remove(v.attributes[M]);v.removeEventListener("dispose",u),delete o[v.id];const x=a.get(v);x&&(e.remove(x),a.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(g,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,t.memory.geometries++),v}function d(g){const v=g.attributes;for(const x in v)e.update(v[x],n.ARRAY_BUFFER)}function h(g){const v=[],x=g.index,M=g.attributes.position;let E=0;if(x!==null){const b=x.array;E=x.version;for(let P=0,A=b.length;P<A;P+=3){const k=b[P+0],O=b[P+1],U=b[P+2];v.push(k,O,O,U,U,k)}}else if(M!==void 0){const b=M.array;E=M.version;for(let P=0,A=b.length/3-1;P<A;P+=3){const k=P+0,O=P+1,U=P+2;v.push(k,O,O,U,U,k)}}else return;const S=new(fS(v)?vS:gS)(v,1);S.version=E;const y=a.get(g);y&&e.remove(y),a.set(g,S)}function p(g){const v=a.get(g);if(v){const x=g.index;x!==null&&v.version<x.version&&h(g)}else h(g);return a.get(g)}return{get:c,update:d,getWireframeAttribute:p}}function RD(n,e,t){let r;function o(v){r=v}let a,u;function c(v){a=v.type,u=v.bytesPerElement}function d(v,x){n.drawElements(r,x,a,v*u),t.update(x,r,1)}function h(v,x,M){M!==0&&(n.drawElementsInstanced(r,x,a,v*u,M),t.update(x,r,M))}function p(v,x,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,a,v,0,M);let S=0;for(let y=0;y<M;y++)S+=x[y];t.update(S,r,1)}function g(v,x,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<v.length;y++)h(v[y]/u,x[y],E[y]);else{S.multiDrawElementsInstancedWEBGL(r,x,0,a,v,0,E,0,M);let y=0;for(let b=0;b<M;b++)y+=x[b]*E[b];t.update(y,r,1)}}this.setMode=o,this.setIndex=c,this.render=d,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=g}function PD(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,u,c){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=c*(a/3);break;case n.LINES:t.lines+=c*(a/2);break;case n.LINE_STRIP:t.lines+=c*(a-1);break;case n.LINE_LOOP:t.lines+=c*a;break;case n.POINTS:t.points+=c*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function bD(n,e,t){const r=new WeakMap,o=new $t;function a(u,c,d){const h=u.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=p!==void 0?p.length:0;let v=r.get(c);if(v===void 0||v.count!==g){let C=function(){V.dispose(),r.delete(c),c.removeEventListener("dispose",C)};var x=C;v!==void 0&&v.texture.dispose();const M=c.morphAttributes.position!==void 0,E=c.morphAttributes.normal!==void 0,S=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],b=c.morphAttributes.normal||[],P=c.morphAttributes.color||[];let A=0;M===!0&&(A=1),E===!0&&(A=2),S===!0&&(A=3);let k=c.attributes.position.count*A,O=1;k>e.maxTextureSize&&(O=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const U=new Float32Array(k*O*4*g),V=new dS(U,k,O,g);V.type=fr,V.needsUpdate=!0;const D=A*4;for(let B=0;B<g;B++){const oe=y[B],K=b[B],le=P[B],ce=k*O*4*B;for(let ae=0;ae<oe.count;ae++){const Q=ae*D;M===!0&&(o.fromBufferAttribute(oe,ae),U[ce+Q+0]=o.x,U[ce+Q+1]=o.y,U[ce+Q+2]=o.z,U[ce+Q+3]=0),E===!0&&(o.fromBufferAttribute(K,ae),U[ce+Q+4]=o.x,U[ce+Q+5]=o.y,U[ce+Q+6]=o.z,U[ce+Q+7]=0),S===!0&&(o.fromBufferAttribute(le,ae),U[ce+Q+8]=o.x,U[ce+Q+9]=o.y,U[ce+Q+10]=o.z,U[ce+Q+11]=le.itemSize===4?o.w:1)}}v={count:g,texture:V,size:new St(k,O)},r.set(c,v),c.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let M=0;for(let S=0;S<h.length;S++)M+=h[S];const E=c.morphTargetsRelative?1:1-M;d.getUniforms().setValue(n,"morphTargetBaseInfluence",E),d.getUniforms().setValue(n,"morphTargetInfluences",h)}d.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}return{update:a}}function DD(n,e,t,r){let o=new WeakMap;function a(d){const h=r.render.frame,p=d.geometry,g=e.get(d,p);if(o.get(g)!==h&&(e.update(g),o.set(g,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",c)===!1&&d.addEventListener("dispose",c),o.get(d)!==h&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),o.set(d,h))),d.isSkinnedMesh){const v=d.skeleton;o.get(v)!==h&&(v.update(),o.set(v,h))}return g}function u(){o=new WeakMap}function c(d){const h=d.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:u}}const wS=new Yn,G_=new SS(1,1),AS=new dS,CS=new nP,RS=new xS,W_=[],X_=[],j_=new Float32Array(16),Y_=new Float32Array(9),q_=new Float32Array(4);function jo(n,e,t){const r=n[0];if(r<=0||r>0)return n;const o=e*t;let a=W_[o];if(a===void 0&&(a=new Float32Array(o),W_[o]=a),e!==0){r.toArray(a,0);for(let u=1,c=0;u!==e;++u)c+=t,n[u].toArray(a,c)}return a}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,r=n.length;t<r;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,r=e.length;t<r;t++)n[t]=e[t]}function Ec(n,e){let t=X_[e];t===void 0&&(t=new Int32Array(e),X_[e]=t);for(let r=0;r!==e;++r)t[r]=n.allocateTextureUnit();return t}function LD(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ID(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function UD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function ND(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function FD(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,r))return;q_.set(r),n.uniformMatrix2fv(this.addr,!1,q_),on(t,r)}}function OD(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,r))return;Y_.set(r),n.uniformMatrix3fv(this.addr,!1,Y_),on(t,r)}}function kD(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,r))return;j_.set(r),n.uniformMatrix4fv(this.addr,!1,j_),on(t,r)}}function BD(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function VD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function zD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function HD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function GD(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function WD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function XD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function jD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function YD(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let a;this.type===n.SAMPLER_2D_SHADOW?(G_.compareFunction=cS,a=G_):a=wS,t.setTexture2D(e||a,o)}function qD(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||CS,o)}function $D(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||RS,o)}function KD(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||AS,o)}function ZD(n){switch(n){case 5126:return LD;case 35664:return ID;case 35665:return UD;case 35666:return ND;case 35674:return FD;case 35675:return OD;case 35676:return kD;case 5124:case 35670:return BD;case 35667:case 35671:return VD;case 35668:case 35672:return zD;case 35669:case 35673:return HD;case 5125:return GD;case 36294:return WD;case 36295:return XD;case 36296:return jD;case 35678:case 36198:case 36298:case 36306:case 35682:return YD;case 35679:case 36299:case 36307:return qD;case 35680:case 36300:case 36308:case 36293:return $D;case 36289:case 36303:case 36311:case 36292:return KD}}function QD(n,e){n.uniform1fv(this.addr,e)}function JD(n,e){const t=jo(e,this.size,2);n.uniform2fv(this.addr,t)}function eL(n,e){const t=jo(e,this.size,3);n.uniform3fv(this.addr,t)}function tL(n,e){const t=jo(e,this.size,4);n.uniform4fv(this.addr,t)}function nL(n,e){const t=jo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iL(n,e){const t=jo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rL(n,e){const t=jo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sL(n,e){n.uniform1iv(this.addr,e)}function oL(n,e){n.uniform2iv(this.addr,e)}function aL(n,e){n.uniform3iv(this.addr,e)}function lL(n,e){n.uniform4iv(this.addr,e)}function uL(n,e){n.uniform1uiv(this.addr,e)}function cL(n,e){n.uniform2uiv(this.addr,e)}function fL(n,e){n.uniform3uiv(this.addr,e)}function dL(n,e){n.uniform4uiv(this.addr,e)}function hL(n,e,t){const r=this.cache,o=e.length,a=Ec(t,o);sn(r,a)||(n.uniform1iv(this.addr,a),on(r,a));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||wS,a[u])}function pL(n,e,t){const r=this.cache,o=e.length,a=Ec(t,o);sn(r,a)||(n.uniform1iv(this.addr,a),on(r,a));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||CS,a[u])}function mL(n,e,t){const r=this.cache,o=e.length,a=Ec(t,o);sn(r,a)||(n.uniform1iv(this.addr,a),on(r,a));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||RS,a[u])}function gL(n,e,t){const r=this.cache,o=e.length,a=Ec(t,o);sn(r,a)||(n.uniform1iv(this.addr,a),on(r,a));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||AS,a[u])}function vL(n){switch(n){case 5126:return QD;case 35664:return JD;case 35665:return eL;case 35666:return tL;case 35674:return nL;case 35675:return iL;case 35676:return rL;case 5124:case 35670:return sL;case 35667:case 35671:return oL;case 35668:case 35672:return aL;case 35669:case 35673:return lL;case 5125:return uL;case 36294:return cL;case 36295:return fL;case 36296:return dL;case 35678:case 36198:case 36298:case 36306:case 35682:return hL;case 35679:case 36299:case 36307:return pL;case 35680:case 36300:case 36308:case 36293:return mL;case 36289:case 36303:case 36311:case 36292:return gL}}class _L{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=ZD(t.type)}}class yL{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vL(t.type)}}class xL{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let a=0,u=o.length;a!==u;++a){const c=o[a];c.setValue(e,t[c.id],r)}}}const Jd=/(\w+)(\])?(\[|\.)?/g;function $_(n,e){n.seq.push(e),n.map[e.id]=e}function SL(n,e,t){const r=n.name,o=r.length;for(Jd.lastIndex=0;;){const a=Jd.exec(r),u=Jd.lastIndex;let c=a[1];const d=a[2]==="]",h=a[3];if(d&&(c=c|0),h===void 0||h==="["&&u+2===o){$_(t,h===void 0?new _L(c,n,e):new yL(c,n,e));break}else{let g=t.map[c];g===void 0&&(g=new xL(c),$_(t,g)),t=g}}}class Zu{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const a=e.getActiveUniform(t,o),u=e.getUniformLocation(t,a.name);SL(a,u,this)}}setValue(e,t,r,o){const a=this.map[t];a!==void 0&&a.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let a=0,u=t.length;a!==u;++a){const c=t[a],d=r[c.id];d.needsUpdate!==!1&&c.setValue(e,d.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,a=e.length;o!==a;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function K_(n,e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}const ML=37297;let EL=0;function TL(n,e){const t=n.split(`
`),r=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let u=o;u<a;u++){const c=u+1;r.push(`${c===e?">":" "} ${c}: ${t[u]}`)}return r.join(`
`)}const Z_=new ct;function wL(n){Ct._getMatrix(Z_,Ct.workingColorSpace,n);const e=`mat3( ${Z_.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case dc:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Q_(n,e,t){const r=n.getShaderParameter(e,n.COMPILE_STATUS),o=n.getShaderInfoLog(e).trim();if(r&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const u=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+TL(n.getShaderSource(e),u)}else return o}function AL(n,e){const t=wL(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function CL(n,e){let t;switch(e){case hR:t="Linear";break;case pR:t="Reinhard";break;case mR:t="Cineon";break;case gR:t="ACESFilmic";break;case _R:t="AgX";break;case yR:t="Neutral";break;case vR:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ou=new se;function RL(){Ct.getLuminanceCoefficients(Ou);const n=Ou.x.toFixed(4),e=Ou.y.toFixed(4),t=Ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PL(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function bL(n){const e=[];for(const t in n){const r=n[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function DL(n,e){const t={},r=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const a=n.getActiveAttrib(e,o),u=a.name;let c=1;a.type===n.FLOAT_MAT2&&(c=2),a.type===n.FLOAT_MAT3&&(c=3),a.type===n.FLOAT_MAT4&&(c=4),t[u]={type:a.type,location:n.getAttribLocation(e,u),locationSize:c}}return t}function La(n){return n!==""}function J_(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ey(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const LL=/^[ \t]*#include +<([\w\d./]+)>/gm;function dp(n){return n.replace(LL,UL)}const IL=new Map;function UL(n,e){let t=dt[e];if(t===void 0){const r=IL.get(e);if(r!==void 0)t=dt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return dp(t)}const NL=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ty(n){return n.replace(NL,FL)}function FL(n,e,t,r){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function ny(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function OL(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qx?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===jC?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===cr&&(e="SHADOWMAP_TYPE_VSM"),e}function kL(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Oo:case ko:e="ENVMAP_TYPE_CUBE";break;case Sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function BL(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ko:e="ENVMAP_MODE_REFRACTION";break}return e}function VL(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Jx:e="ENVMAP_BLENDING_MULTIPLY";break;case fR:e="ENVMAP_BLENDING_MIX";break;case dR:e="ENVMAP_BLENDING_ADD";break}return e}function zL(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function HL(n,e,t,r){const o=n.getContext(),a=t.defines;let u=t.vertexShader,c=t.fragmentShader;const d=OL(t),h=kL(t),p=BL(t),g=VL(t),v=zL(t),x=PL(t),M=bL(a),E=o.createProgram();let S,y,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(La).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(La).join(`
`),y.length>0&&(y+=`
`)):(S=[ny(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),y=[ny(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qr?"#define TONE_MAPPING":"",t.toneMapping!==qr?dt.tonemapping_pars_fragment:"",t.toneMapping!==qr?CL("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,AL("linearToOutputTexel",t.outputColorSpace),RL(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),u=dp(u),u=J_(u,t),u=ey(u,t),c=dp(c),c=J_(c,t),c=ey(c,t),u=ty(u),c=ty(c),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",t.glslVersion===p_?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===p_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=b+S+u,A=b+y+c,k=K_(o,o.VERTEX_SHADER,P),O=K_(o,o.FRAGMENT_SHADER,A);o.attachShader(E,k),o.attachShader(E,O),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function U(B){if(n.debug.checkShaderErrors){const oe=o.getProgramInfoLog(E).trim(),K=o.getShaderInfoLog(k).trim(),le=o.getShaderInfoLog(O).trim();let ce=!0,ae=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(ce=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,E,k,O);else{const Q=Q_(o,k,"vertex"),N=Q_(o,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+oe+`
`+Q+`
`+N)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(K===""||le==="")&&(ae=!1);ae&&(B.diagnostics={runnable:ce,programLog:oe,vertexShader:{log:K,prefix:S},fragmentShader:{log:le,prefix:y}})}o.deleteShader(k),o.deleteShader(O),V=new Zu(o,E),D=DL(o,E)}let V;this.getUniforms=function(){return V===void 0&&U(this),V};let D;this.getAttributes=function(){return D===void 0&&U(this),D};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(E,ML)),C},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=EL++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=k,this.fragmentShader=O,this}let GL=0;class WL{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),a=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(a)===!1&&(u.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new XL(e),t.set(e,r)),r}}class XL{constructor(e){this.id=GL++,this.code=e,this.usedTimes=0}}function jL(n,e,t,r,o,a,u){const c=new hS,d=new WL,h=new Set,p=[],g=o.logarithmicDepthBuffer,v=o.vertexTextures;let x=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(D){return h.add(D),D===0?"uv":`uv${D}`}function S(D,C,B,oe,K){const le=oe.fog,ce=K.geometry,ae=D.isMeshStandardMaterial?oe.environment:null,Q=(D.isMeshStandardMaterial?t:e).get(D.envMap||ae),N=Q&&Q.mapping===Sc?Q.image.height:null,re=M[D.type];D.precision!==null&&(x=o.getMaxPrecision(D.precision),x!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",x,"instead."));const te=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,F=te!==void 0?te.length:0;let ee=0;ce.morphAttributes.position!==void 0&&(ee=1),ce.morphAttributes.normal!==void 0&&(ee=2),ce.morphAttributes.color!==void 0&&(ee=3);let Re,J,de,Te;if(re){const Mt=Bi[re];Re=Mt.vertexShader,J=Mt.fragmentShader}else Re=D.vertexShader,J=D.fragmentShader,d.update(D),de=d.getVertexShaderID(D),Te=d.getFragmentShaderID(D);const ye=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Qe=K.isInstancedMesh===!0,je=K.isBatchedMesh===!0,bt=!!D.map,Ot=!!D.matcap,gt=!!Q,z=!!D.aoMap,an=!!D.lightMap,xt=!!D.bumpMap,Rt=!!D.normalMap,Ye=!!D.displacementMap,vt=!!D.emissiveMap,Ze=!!D.metalnessMap,at=!!D.roughnessMap,Wt=D.anisotropy>0,L=D.clearcoat>0,w=D.dispersion>0,Z=D.iridescence>0,fe=D.sheen>0,pe=D.transmission>0,ue=Wt&&!!D.anisotropyMap,$e=L&&!!D.clearcoatMap,Ae=L&&!!D.clearcoatNormalMap,Be=L&&!!D.clearcoatRoughnessMap,Ke=Z&&!!D.iridescenceMap,ve=Z&&!!D.iridescenceThicknessMap,Ue=fe&&!!D.sheenColorMap,it=fe&&!!D.sheenRoughnessMap,et=!!D.specularMap,Ce=!!D.specularColorMap,ot=!!D.specularIntensityMap,G=pe&&!!D.transmissionMap,Pe=pe&&!!D.thicknessMap,ge=!!D.gradientMap,Le=!!D.alphaMap,Se=D.alphaTest>0,he=!!D.alphaHash,ze=!!D.extensions;let ut=qr;D.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(ut=n.toneMapping);const Dt={shaderID:re,shaderType:D.type,shaderName:D.name,vertexShader:Re,fragmentShader:J,defines:D.defines,customVertexShaderID:de,customFragmentShaderID:Te,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:x,batching:je,batchingColor:je&&K._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&K.instanceColor!==null,instancingMorph:Qe&&K.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Bo,alphaToCoverage:!!D.alphaToCoverage,map:bt,matcap:Ot,envMap:gt,envMapMode:gt&&Q.mapping,envMapCubeUVHeight:N,aoMap:z,lightMap:an,bumpMap:xt,normalMap:Rt,displacementMap:v&&Ye,emissiveMap:vt,normalMapObjectSpace:Rt&&D.normalMapType===ER,normalMapTangentSpace:Rt&&D.normalMapType===uS,metalnessMap:Ze,roughnessMap:at,anisotropy:Wt,anisotropyMap:ue,clearcoat:L,clearcoatMap:$e,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Be,dispersion:w,iridescence:Z,iridescenceMap:Ke,iridescenceThicknessMap:ve,sheen:fe,sheenColorMap:Ue,sheenRoughnessMap:it,specularMap:et,specularColorMap:Ce,specularIntensityMap:ot,transmission:pe,transmissionMap:G,thicknessMap:Pe,gradientMap:ge,opaque:D.transparent===!1&&D.blending===Po&&D.alphaToCoverage===!1,alphaMap:Le,alphaTest:Se,alphaHash:he,combine:D.combine,mapUv:bt&&E(D.map.channel),aoMapUv:z&&E(D.aoMap.channel),lightMapUv:an&&E(D.lightMap.channel),bumpMapUv:xt&&E(D.bumpMap.channel),normalMapUv:Rt&&E(D.normalMap.channel),displacementMapUv:Ye&&E(D.displacementMap.channel),emissiveMapUv:vt&&E(D.emissiveMap.channel),metalnessMapUv:Ze&&E(D.metalnessMap.channel),roughnessMapUv:at&&E(D.roughnessMap.channel),anisotropyMapUv:ue&&E(D.anisotropyMap.channel),clearcoatMapUv:$e&&E(D.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&E(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&E(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&E(D.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&E(D.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&E(D.sheenColorMap.channel),sheenRoughnessMapUv:it&&E(D.sheenRoughnessMap.channel),specularMapUv:et&&E(D.specularMap.channel),specularColorMapUv:Ce&&E(D.specularColorMap.channel),specularIntensityMapUv:ot&&E(D.specularIntensityMap.channel),transmissionMapUv:G&&E(D.transmissionMap.channel),thicknessMapUv:Pe&&E(D.thicknessMap.channel),alphaMapUv:Le&&E(D.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(Rt||Wt),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ce.attributes.uv&&(bt||Le),fog:!!le,useFog:D.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:we,skinning:K.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ee,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:D.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:bt&&D.map.isVideoTexture===!0&&Ct.getTransfer(D.map.colorSpace)===It,decodeVideoTextureEmissive:vt&&D.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(D.emissiveMap.colorSpace)===It,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Vi,flipSided:D.side===jn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:ze&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&D.extensions.multiDraw===!0||je)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Dt.vertexUv1s=h.has(1),Dt.vertexUv2s=h.has(2),Dt.vertexUv3s=h.has(3),h.clear(),Dt}function y(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const B in D.defines)C.push(B),C.push(D.defines[B]);return D.isRawShaderMaterial===!1&&(b(C,D),P(C,D),C.push(n.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function b(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function P(D,C){c.disableAll(),C.supportsVertexTextures&&c.enable(0),C.instancing&&c.enable(1),C.instancingColor&&c.enable(2),C.instancingMorph&&c.enable(3),C.matcap&&c.enable(4),C.envMap&&c.enable(5),C.normalMapObjectSpace&&c.enable(6),C.normalMapTangentSpace&&c.enable(7),C.clearcoat&&c.enable(8),C.iridescence&&c.enable(9),C.alphaTest&&c.enable(10),C.vertexColors&&c.enable(11),C.vertexAlphas&&c.enable(12),C.vertexUv1s&&c.enable(13),C.vertexUv2s&&c.enable(14),C.vertexUv3s&&c.enable(15),C.vertexTangents&&c.enable(16),C.anisotropy&&c.enable(17),C.alphaHash&&c.enable(18),C.batching&&c.enable(19),C.dispersion&&c.enable(20),C.batchingColor&&c.enable(21),C.gradientMap&&c.enable(22),D.push(c.mask),c.disableAll(),C.fog&&c.enable(0),C.useFog&&c.enable(1),C.flatShading&&c.enable(2),C.logarithmicDepthBuffer&&c.enable(3),C.reverseDepthBuffer&&c.enable(4),C.skinning&&c.enable(5),C.morphTargets&&c.enable(6),C.morphNormals&&c.enable(7),C.morphColors&&c.enable(8),C.premultipliedAlpha&&c.enable(9),C.shadowMapEnabled&&c.enable(10),C.doubleSided&&c.enable(11),C.flipSided&&c.enable(12),C.useDepthPacking&&c.enable(13),C.dithering&&c.enable(14),C.transmission&&c.enable(15),C.sheen&&c.enable(16),C.opaque&&c.enable(17),C.pointsUvs&&c.enable(18),C.decodeVideoTexture&&c.enable(19),C.decodeVideoTextureEmissive&&c.enable(20),C.alphaToCoverage&&c.enable(21),D.push(c.mask)}function A(D){const C=M[D.type];let B;if(C){const oe=Bi[C];B=gP.clone(oe.uniforms)}else B=D.uniforms;return B}function k(D,C){let B;for(let oe=0,K=p.length;oe<K;oe++){const le=p[oe];if(le.cacheKey===C){B=le,++B.usedTimes;break}}return B===void 0&&(B=new HL(n,C,D,a),p.push(B)),B}function O(D){if(--D.usedTimes===0){const C=p.indexOf(D);p[C]=p[p.length-1],p.pop(),D.destroy()}}function U(D){d.remove(D)}function V(){d.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:A,acquireProgram:k,releaseProgram:O,releaseShaderCache:U,programs:p,dispose:V}}function YL(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let c=n.get(u);return c===void 0&&(c={},n.set(u,c)),c}function r(u){n.delete(u)}function o(u,c,d){n.get(u)[c]=d}function a(){n=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:a}}function qL(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function iy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ry(){const n=[];let e=0;const t=[],r=[],o=[];function a(){e=0,t.length=0,r.length=0,o.length=0}function u(g,v,x,M,E,S){let y=n[e];return y===void 0?(y={id:g.id,object:g,geometry:v,material:x,groupOrder:M,renderOrder:g.renderOrder,z:E,group:S},n[e]=y):(y.id=g.id,y.object=g,y.geometry=v,y.material=x,y.groupOrder=M,y.renderOrder=g.renderOrder,y.z=E,y.group=S),e++,y}function c(g,v,x,M,E,S){const y=u(g,v,x,M,E,S);x.transmission>0?r.push(y):x.transparent===!0?o.push(y):t.push(y)}function d(g,v,x,M,E,S){const y=u(g,v,x,M,E,S);x.transmission>0?r.unshift(y):x.transparent===!0?o.unshift(y):t.unshift(y)}function h(g,v){t.length>1&&t.sort(g||qL),r.length>1&&r.sort(v||iy),o.length>1&&o.sort(v||iy)}function p(){for(let g=e,v=n.length;g<v;g++){const x=n[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:r,transparent:o,init:a,push:c,unshift:d,finish:p,sort:h}}function $L(){let n=new WeakMap;function e(r,o){const a=n.get(r);let u;return a===void 0?(u=new ry,n.set(r,[u])):o>=a.length?(u=new ry,a.push(u)):u=a[o],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function KL(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new se,color:new yt};break;case"SpotLight":t={position:new se,direction:new se,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new se,halfWidth:new se,halfHeight:new se};break}return n[e.id]=t,t}}}function ZL(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let QL=0;function JL(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function eI(n){const e=new KL,t=ZL(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new se);const o=new se,a=new Kt,u=new Kt;function c(h){let p=0,g=0,v=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let x=0,M=0,E=0,S=0,y=0,b=0,P=0,A=0,k=0,O=0,U=0;h.sort(JL);for(let D=0,C=h.length;D<C;D++){const B=h[D],oe=B.color,K=B.intensity,le=B.distance,ce=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)p+=oe.r*K,g+=oe.g*K,v+=oe.b*K;else if(B.isLightProbe){for(let ae=0;ae<9;ae++)r.probe[ae].addScaledVector(B.sh.coefficients[ae],K);U++}else if(B.isDirectionalLight){const ae=e.get(B);if(ae.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const Q=B.shadow,N=t.get(B);N.shadowIntensity=Q.intensity,N.shadowBias=Q.bias,N.shadowNormalBias=Q.normalBias,N.shadowRadius=Q.radius,N.shadowMapSize=Q.mapSize,r.directionalShadow[x]=N,r.directionalShadowMap[x]=ce,r.directionalShadowMatrix[x]=B.shadow.matrix,b++}r.directional[x]=ae,x++}else if(B.isSpotLight){const ae=e.get(B);ae.position.setFromMatrixPosition(B.matrixWorld),ae.color.copy(oe).multiplyScalar(K),ae.distance=le,ae.coneCos=Math.cos(B.angle),ae.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ae.decay=B.decay,r.spot[E]=ae;const Q=B.shadow;if(B.map&&(r.spotLightMap[k]=B.map,k++,Q.updateMatrices(B),B.castShadow&&O++),r.spotLightMatrix[E]=Q.matrix,B.castShadow){const N=t.get(B);N.shadowIntensity=Q.intensity,N.shadowBias=Q.bias,N.shadowNormalBias=Q.normalBias,N.shadowRadius=Q.radius,N.shadowMapSize=Q.mapSize,r.spotShadow[E]=N,r.spotShadowMap[E]=ce,A++}E++}else if(B.isRectAreaLight){const ae=e.get(B);ae.color.copy(oe).multiplyScalar(K),ae.halfWidth.set(B.width*.5,0,0),ae.halfHeight.set(0,B.height*.5,0),r.rectArea[S]=ae,S++}else if(B.isPointLight){const ae=e.get(B);if(ae.color.copy(B.color).multiplyScalar(B.intensity),ae.distance=B.distance,ae.decay=B.decay,B.castShadow){const Q=B.shadow,N=t.get(B);N.shadowIntensity=Q.intensity,N.shadowBias=Q.bias,N.shadowNormalBias=Q.normalBias,N.shadowRadius=Q.radius,N.shadowMapSize=Q.mapSize,N.shadowCameraNear=Q.camera.near,N.shadowCameraFar=Q.camera.far,r.pointShadow[M]=N,r.pointShadowMap[M]=ce,r.pointShadowMatrix[M]=B.shadow.matrix,P++}r.point[M]=ae,M++}else if(B.isHemisphereLight){const ae=e.get(B);ae.skyColor.copy(B.color).multiplyScalar(K),ae.groundColor.copy(B.groundColor).multiplyScalar(K),r.hemi[y]=ae,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=g,r.ambient[2]=v;const V=r.hash;(V.directionalLength!==x||V.pointLength!==M||V.spotLength!==E||V.rectAreaLength!==S||V.hemiLength!==y||V.numDirectionalShadows!==b||V.numPointShadows!==P||V.numSpotShadows!==A||V.numSpotMaps!==k||V.numLightProbes!==U)&&(r.directional.length=x,r.spot.length=E,r.rectArea.length=S,r.point.length=M,r.hemi.length=y,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=A+k-O,r.spotLightMap.length=k,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=U,V.directionalLength=x,V.pointLength=M,V.spotLength=E,V.rectAreaLength=S,V.hemiLength=y,V.numDirectionalShadows=b,V.numPointShadows=P,V.numSpotShadows=A,V.numSpotMaps=k,V.numLightProbes=U,r.version=QL++)}function d(h,p){let g=0,v=0,x=0,M=0,E=0;const S=p.matrixWorldInverse;for(let y=0,b=h.length;y<b;y++){const P=h[y];if(P.isDirectionalLight){const A=r.directional[g];A.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(S),g++}else if(P.isSpotLight){const A=r.spot[x];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(S),A.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(S),x++}else if(P.isRectAreaLight){const A=r.rectArea[M];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(S),u.identity(),a.copy(P.matrixWorld),a.premultiply(S),u.extractRotation(a),A.halfWidth.set(P.width*.5,0,0),A.halfHeight.set(0,P.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),M++}else if(P.isPointLight){const A=r.point[v];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(S),v++}else if(P.isHemisphereLight){const A=r.hemi[E];A.direction.setFromMatrixPosition(P.matrixWorld),A.direction.transformDirection(S),E++}}}return{setup:c,setupView:d,state:r}}function sy(n){const e=new eI(n),t=[],r=[];function o(p){h.camera=p,t.length=0,r.length=0}function a(p){t.push(p)}function u(p){r.push(p)}function c(){e.setup(t)}function d(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:u}}function tI(n){let e=new WeakMap;function t(o,a=0){const u=e.get(o);let c;return u===void 0?(c=new sy(n),e.set(o,[c])):a>=u.length?(c=new sy(n),u.push(c)):c=u[a],c}function r(){e=new WeakMap}return{get:t,dispose:r}}const nI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iI=`uniform sampler2D shadow_pass;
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
}`;function rI(n,e,t){let r=new rm;const o=new St,a=new St,u=new $t,c=new CP({depthPacking:MR}),d=new RP,h={},p=t.maxTextureSize,g={[Kr]:jn,[jn]:Kr,[Vi]:Vi},v=new Zr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:nI,fragmentShader:iI}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const M=new mr;M.setAttribute("position",new Wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new gn(M,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qx;let y=this.type;this.render=function(O,U,V){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;const D=n.getRenderTarget(),C=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),oe=n.state;oe.setBlending(Yr),oe.buffers.color.setClear(1,1,1,1),oe.buffers.depth.setTest(!0),oe.setScissorTest(!1);const K=y!==cr&&this.type===cr,le=y===cr&&this.type!==cr;for(let ce=0,ae=O.length;ce<ae;ce++){const Q=O[ce],N=Q.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;o.copy(N.mapSize);const re=N.getFrameExtents();if(o.multiply(re),a.copy(N.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(a.x=Math.floor(p/re.x),o.x=a.x*re.x,N.mapSize.x=a.x),o.y>p&&(a.y=Math.floor(p/re.y),o.y=a.y*re.y,N.mapSize.y=a.y)),N.map===null||K===!0||le===!0){const F=this.type!==cr?{minFilter:Pi,magFilter:Pi}:{};N.map!==null&&N.map.dispose(),N.map=new Us(o.x,o.y,F),N.map.texture.name=Q.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();const te=N.getViewportCount();for(let F=0;F<te;F++){const ee=N.getViewport(F);u.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),oe.viewport(u),N.updateMatrices(Q,F),r=N.getFrustum(),A(U,V,N.camera,Q,this.type)}N.isPointLightShadow!==!0&&this.type===cr&&b(N,V),N.needsUpdate=!1}y=this.type,S.needsUpdate=!1,n.setRenderTarget(D,C,B)};function b(O,U){const V=e.update(E);v.defines.VSM_SAMPLES!==O.blurSamples&&(v.defines.VSM_SAMPLES=O.blurSamples,x.defines.VSM_SAMPLES=O.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new Us(o.x,o.y)),v.uniforms.shadow_pass.value=O.map.texture,v.uniforms.resolution.value=O.mapSize,v.uniforms.radius.value=O.radius,n.setRenderTarget(O.mapPass),n.clear(),n.renderBufferDirect(U,null,V,v,E,null),x.uniforms.shadow_pass.value=O.mapPass.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,n.setRenderTarget(O.map),n.clear(),n.renderBufferDirect(U,null,V,x,E,null)}function P(O,U,V,D){let C=null;const B=V.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(B!==void 0)C=B;else if(C=V.isPointLight===!0?d:c,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const oe=C.uuid,K=U.uuid;let le=h[oe];le===void 0&&(le={},h[oe]=le);let ce=le[K];ce===void 0&&(ce=C.clone(),le[K]=ce,U.addEventListener("dispose",k)),C=ce}if(C.visible=U.visible,C.wireframe=U.wireframe,D===cr?C.side=U.shadowSide!==null?U.shadowSide:U.side:C.side=U.shadowSide!==null?U.shadowSide:g[U.side],C.alphaMap=U.alphaMap,C.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,C.map=U.map,C.clipShadows=U.clipShadows,C.clippingPlanes=U.clippingPlanes,C.clipIntersection=U.clipIntersection,C.displacementMap=U.displacementMap,C.displacementScale=U.displacementScale,C.displacementBias=U.displacementBias,C.wireframeLinewidth=U.wireframeLinewidth,C.linewidth=U.linewidth,V.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const oe=n.properties.get(C);oe.light=V}return C}function A(O,U,V,D,C){if(O.visible===!1)return;if(O.layers.test(U.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&C===cr)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,O.matrixWorld);const K=e.update(O),le=O.material;if(Array.isArray(le)){const ce=K.groups;for(let ae=0,Q=ce.length;ae<Q;ae++){const N=ce[ae],re=le[N.materialIndex];if(re&&re.visible){const te=P(O,re,D,C);O.onBeforeShadow(n,O,U,V,K,te,N),n.renderBufferDirect(V,null,K,te,O,N),O.onAfterShadow(n,O,U,V,K,te,N)}}}else if(le.visible){const ce=P(O,le,D,C);O.onBeforeShadow(n,O,U,V,K,ce,null),n.renderBufferDirect(V,null,K,ce,O,null),O.onAfterShadow(n,O,U,V,K,ce,null)}}const oe=O.children;for(let K=0,le=oe.length;K<le;K++)A(oe[K],U,V,D,C)}function k(O){O.target.removeEventListener("dispose",k);for(const V in h){const D=h[V],C=O.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const sI={[Ph]:bh,[Dh]:Uh,[Lh]:Nh,[Fo]:Ih,[bh]:Ph,[Uh]:Dh,[Nh]:Lh,[Ih]:Fo};function oI(n,e){function t(){let G=!1;const Pe=new $t;let ge=null;const Le=new $t(0,0,0,0);return{setMask:function(Se){ge!==Se&&!G&&(n.colorMask(Se,Se,Se,Se),ge=Se)},setLocked:function(Se){G=Se},setClear:function(Se,he,ze,ut,Dt){Dt===!0&&(Se*=ut,he*=ut,ze*=ut),Pe.set(Se,he,ze,ut),Le.equals(Pe)===!1&&(n.clearColor(Se,he,ze,ut),Le.copy(Pe))},reset:function(){G=!1,ge=null,Le.set(-1,0,0,0)}}}function r(){let G=!1,Pe=!1,ge=null,Le=null,Se=null;return{setReversed:function(he){if(Pe!==he){const ze=e.get("EXT_clip_control");he?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Pe=he;const ut=Se;Se=null,this.setClear(ut)}},getReversed:function(){return Pe},setTest:function(he){he?ye(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(he){ge!==he&&!G&&(n.depthMask(he),ge=he)},setFunc:function(he){if(Pe&&(he=sI[he]),Le!==he){switch(he){case Ph:n.depthFunc(n.NEVER);break;case bh:n.depthFunc(n.ALWAYS);break;case Dh:n.depthFunc(n.LESS);break;case Fo:n.depthFunc(n.LEQUAL);break;case Lh:n.depthFunc(n.EQUAL);break;case Ih:n.depthFunc(n.GEQUAL);break;case Uh:n.depthFunc(n.GREATER);break;case Nh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=he}},setLocked:function(he){G=he},setClear:function(he){Se!==he&&(Pe&&(he=1-he),n.clearDepth(he),Se=he)},reset:function(){G=!1,ge=null,Le=null,Se=null,Pe=!1}}}function o(){let G=!1,Pe=null,ge=null,Le=null,Se=null,he=null,ze=null,ut=null,Dt=null;return{setTest:function(Mt){G||(Mt?ye(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(Mt){Pe!==Mt&&!G&&(n.stencilMask(Mt),Pe=Mt)},setFunc:function(Mt,On,Pn){(ge!==Mt||Le!==On||Se!==Pn)&&(n.stencilFunc(Mt,On,Pn),ge=Mt,Le=On,Se=Pn)},setOp:function(Mt,On,Pn){(he!==Mt||ze!==On||ut!==Pn)&&(n.stencilOp(Mt,On,Pn),he=Mt,ze=On,ut=Pn)},setLocked:function(Mt){G=Mt},setClear:function(Mt){Dt!==Mt&&(n.clearStencil(Mt),Dt=Mt)},reset:function(){G=!1,Pe=null,ge=null,Le=null,Se=null,he=null,ze=null,ut=null,Dt=null}}}const a=new t,u=new r,c=new o,d=new WeakMap,h=new WeakMap;let p={},g={},v=new WeakMap,x=[],M=null,E=!1,S=null,y=null,b=null,P=null,A=null,k=null,O=null,U=new yt(0,0,0),V=0,D=!1,C=null,B=null,oe=null,K=null,le=null;const ce=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,Q=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(N)[1]),ae=Q>=1):N.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),ae=Q>=2);let re=null,te={};const F=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),Re=new $t().fromArray(F),J=new $t().fromArray(ee);function de(G,Pe,ge,Le){const Se=new Uint8Array(4),he=n.createTexture();n.bindTexture(G,he),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<ge;ze++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Pe,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(Pe+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return he}const Te={};Te[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),u.setClear(1),c.setClear(0),ye(n.DEPTH_TEST),u.setFunc(Fo),xt(!1),Rt(l_),ye(n.CULL_FACE),z(Yr);function ye(G){p[G]!==!0&&(n.enable(G),p[G]=!0)}function we(G){p[G]!==!1&&(n.disable(G),p[G]=!1)}function Qe(G,Pe){return g[G]!==Pe?(n.bindFramebuffer(G,Pe),g[G]=Pe,G===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=Pe),G===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=Pe),!0):!1}function je(G,Pe){let ge=x,Le=!1;if(G){ge=v.get(Pe),ge===void 0&&(ge=[],v.set(Pe,ge));const Se=G.textures;if(ge.length!==Se.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let he=0,ze=Se.length;he<ze;he++)ge[he]=n.COLOR_ATTACHMENT0+he;ge.length=Se.length,Le=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Le=!0);Le&&n.drawBuffers(ge)}function bt(G){return M!==G?(n.useProgram(G),M=G,!0):!1}const Ot={[Es]:n.FUNC_ADD,[qC]:n.FUNC_SUBTRACT,[$C]:n.FUNC_REVERSE_SUBTRACT};Ot[KC]=n.MIN,Ot[ZC]=n.MAX;const gt={[QC]:n.ZERO,[JC]:n.ONE,[eR]:n.SRC_COLOR,[Ch]:n.SRC_ALPHA,[oR]:n.SRC_ALPHA_SATURATE,[rR]:n.DST_COLOR,[nR]:n.DST_ALPHA,[tR]:n.ONE_MINUS_SRC_COLOR,[Rh]:n.ONE_MINUS_SRC_ALPHA,[sR]:n.ONE_MINUS_DST_COLOR,[iR]:n.ONE_MINUS_DST_ALPHA,[aR]:n.CONSTANT_COLOR,[lR]:n.ONE_MINUS_CONSTANT_COLOR,[uR]:n.CONSTANT_ALPHA,[cR]:n.ONE_MINUS_CONSTANT_ALPHA};function z(G,Pe,ge,Le,Se,he,ze,ut,Dt,Mt){if(G===Yr){E===!0&&(we(n.BLEND),E=!1);return}if(E===!1&&(ye(n.BLEND),E=!0),G!==YC){if(G!==S||Mt!==D){if((y!==Es||A!==Es)&&(n.blendEquation(n.FUNC_ADD),y=Es,A=Es),Mt)switch(G){case Po:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case u_:n.blendFunc(n.ONE,n.ONE);break;case c_:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case f_:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case u_:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case c_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case f_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,P=null,k=null,O=null,U.set(0,0,0),V=0,S=G,D=Mt}return}Se=Se||Pe,he=he||ge,ze=ze||Le,(Pe!==y||Se!==A)&&(n.blendEquationSeparate(Ot[Pe],Ot[Se]),y=Pe,A=Se),(ge!==b||Le!==P||he!==k||ze!==O)&&(n.blendFuncSeparate(gt[ge],gt[Le],gt[he],gt[ze]),b=ge,P=Le,k=he,O=ze),(ut.equals(U)===!1||Dt!==V)&&(n.blendColor(ut.r,ut.g,ut.b,Dt),U.copy(ut),V=Dt),S=G,D=!1}function an(G,Pe){G.side===Vi?we(n.CULL_FACE):ye(n.CULL_FACE);let ge=G.side===jn;Pe&&(ge=!ge),xt(ge),G.blending===Po&&G.transparent===!1?z(Yr):z(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),u.setFunc(G.depthFunc),u.setTest(G.depthTest),u.setMask(G.depthWrite),a.setMask(G.colorWrite);const Le=G.stencilWrite;c.setTest(Le),Le&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),vt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(G){C!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),C=G)}function Rt(G){G!==WC?(ye(n.CULL_FACE),G!==B&&(G===l_?n.cullFace(n.BACK):G===XC?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),B=G}function Ye(G){G!==oe&&(ae&&n.lineWidth(G),oe=G)}function vt(G,Pe,ge){G?(ye(n.POLYGON_OFFSET_FILL),(K!==Pe||le!==ge)&&(n.polygonOffset(Pe,ge),K=Pe,le=ge)):we(n.POLYGON_OFFSET_FILL)}function Ze(G){G?ye(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function at(G){G===void 0&&(G=n.TEXTURE0+ce-1),re!==G&&(n.activeTexture(G),re=G)}function Wt(G,Pe,ge){ge===void 0&&(re===null?ge=n.TEXTURE0+ce-1:ge=re);let Le=te[ge];Le===void 0&&(Le={type:void 0,texture:void 0},te[ge]=Le),(Le.type!==G||Le.texture!==Pe)&&(re!==ge&&(n.activeTexture(ge),re=ge),n.bindTexture(G,Pe||Te[G]),Le.type=G,Le.texture=Pe)}function L(){const G=te[re];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ke(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(G){Re.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Re.copy(G))}function it(G){J.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function et(G,Pe){let ge=h.get(Pe);ge===void 0&&(ge=new WeakMap,h.set(Pe,ge));let Le=ge.get(G);Le===void 0&&(Le=n.getUniformBlockIndex(Pe,G.name),ge.set(G,Le))}function Ce(G,Pe){const Le=h.get(Pe).get(G);d.get(Pe)!==Le&&(n.uniformBlockBinding(Pe,Le,G.__bindingPointIndex),d.set(Pe,Le))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},re=null,te={},g={},v=new WeakMap,x=[],M=null,E=!1,S=null,y=null,b=null,P=null,A=null,k=null,O=null,U=new yt(0,0,0),V=0,D=!1,C=null,B=null,oe=null,K=null,le=null,Re.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),a.reset(),u.reset(),c.reset()}return{buffers:{color:a,depth:u,stencil:c},enable:ye,disable:we,bindFramebuffer:Qe,drawBuffers:je,useProgram:bt,setBlending:z,setMaterial:an,setFlipSided:xt,setCullFace:Rt,setLineWidth:Ye,setPolygonOffset:vt,setScissorTest:Ze,activeTexture:at,bindTexture:Wt,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:Z,texImage2D:Ke,texImage3D:ve,updateUBOMapping:et,uniformBlockBinding:Ce,texStorage2D:Ae,texStorage3D:Be,texSubImage2D:fe,texSubImage3D:pe,compressedTexSubImage2D:ue,compressedTexSubImage3D:$e,scissor:Ue,viewport:it,reset:ot}}function aI(n,e,t,r,o,a,u){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new St,p=new WeakMap;let g;const v=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,w){return x?new OffscreenCanvas(L,w):pc("canvas")}function E(L,w,Z){let fe=1;const pe=Wt(L);if((pe.width>Z||pe.height>Z)&&(fe=Z/Math.max(pe.width,pe.height)),fe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ue=Math.floor(fe*pe.width),$e=Math.floor(fe*pe.height);g===void 0&&(g=M(ue,$e));const Ae=w?M(ue,$e):g;return Ae.width=ue,Ae.height=$e,Ae.getContext("2d").drawImage(L,0,0,ue,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ue+"x"+$e+")."),Ae}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),L;return L}function S(L){return L.generateMipmaps}function y(L){n.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(L,w,Z,fe,pe=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ue=w;if(w===n.RED&&(Z===n.FLOAT&&(ue=n.R32F),Z===n.HALF_FLOAT&&(ue=n.R16F),Z===n.UNSIGNED_BYTE&&(ue=n.R8)),w===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.R8UI),Z===n.UNSIGNED_SHORT&&(ue=n.R16UI),Z===n.UNSIGNED_INT&&(ue=n.R32UI),Z===n.BYTE&&(ue=n.R8I),Z===n.SHORT&&(ue=n.R16I),Z===n.INT&&(ue=n.R32I)),w===n.RG&&(Z===n.FLOAT&&(ue=n.RG32F),Z===n.HALF_FLOAT&&(ue=n.RG16F),Z===n.UNSIGNED_BYTE&&(ue=n.RG8)),w===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ue=n.RG16UI),Z===n.UNSIGNED_INT&&(ue=n.RG32UI),Z===n.BYTE&&(ue=n.RG8I),Z===n.SHORT&&(ue=n.RG16I),Z===n.INT&&(ue=n.RG32I)),w===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),Z===n.UNSIGNED_INT&&(ue=n.RGB32UI),Z===n.BYTE&&(ue=n.RGB8I),Z===n.SHORT&&(ue=n.RGB16I),Z===n.INT&&(ue=n.RGB32I)),w===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ue=n.RGBA32UI),Z===n.BYTE&&(ue=n.RGBA8I),Z===n.SHORT&&(ue=n.RGBA16I),Z===n.INT&&(ue=n.RGBA32I)),w===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),w===n.RGBA){const $e=pe?dc:Ct.getTransfer(fe);Z===n.FLOAT&&(ue=n.RGBA32F),Z===n.HALF_FLOAT&&(ue=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ue=$e===It?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function A(L,w){let Z;return L?w===null||w===Is||w===Xa?Z=n.DEPTH24_STENCIL8:w===fr?Z=n.DEPTH32F_STENCIL8:w===Wa&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Is||w===Xa?Z=n.DEPTH_COMPONENT24:w===fr?Z=n.DEPTH_COMPONENT32F:w===Wa&&(Z=n.DEPTH_COMPONENT16),Z}function k(L,w){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Pi&&L.minFilter!==zi?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function O(L){const w=L.target;w.removeEventListener("dispose",O),V(w),w.isVideoTexture&&p.delete(w)}function U(L){const w=L.target;w.removeEventListener("dispose",U),C(w)}function V(L){const w=r.get(L);if(w.__webglInit===void 0)return;const Z=L.source,fe=v.get(Z);if(fe){const pe=fe[w.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&D(L),Object.keys(fe).length===0&&v.delete(Z)}r.remove(L)}function D(L){const w=r.get(L);n.deleteTexture(w.__webglTexture);const Z=L.source,fe=v.get(Z);delete fe[w.__cacheKey],u.memory.textures--}function C(L){const w=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(w.__webglFramebuffer[fe]))for(let pe=0;pe<w.__webglFramebuffer[fe].length;pe++)n.deleteFramebuffer(w.__webglFramebuffer[fe][pe]);else n.deleteFramebuffer(w.__webglFramebuffer[fe]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[fe])}else{if(Array.isArray(w.__webglFramebuffer))for(let fe=0;fe<w.__webglFramebuffer.length;fe++)n.deleteFramebuffer(w.__webglFramebuffer[fe]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let fe=0;fe<w.__webglColorRenderbuffer.length;fe++)w.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[fe]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Z=L.textures;for(let fe=0,pe=Z.length;fe<pe;fe++){const ue=r.get(Z[fe]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),u.memory.textures--),r.remove(Z[fe])}r.remove(L)}let B=0;function oe(){B=0}function K(){const L=B;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),B+=1,L}function le(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function ce(L,w){const Z=r.get(L);if(L.isVideoTexture&&Ze(L),L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){const fe=L.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Te(Z,L,w);return}}t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+w)}function ae(L,w){const Z=r.get(L);if(L.version>0&&Z.__version!==L.version){Te(Z,L,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+w)}function Q(L,w){const Z=r.get(L);if(L.version>0&&Z.__version!==L.version){Te(Z,L,w);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+w)}function N(L,w){const Z=r.get(L);if(L.version>0&&Z.__version!==L.version){ye(Z,L,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+w)}const re={[kh]:n.REPEAT,[Cs]:n.CLAMP_TO_EDGE,[Bh]:n.MIRRORED_REPEAT},te={[Pi]:n.NEAREST,[xR]:n.NEAREST_MIPMAP_NEAREST,[vu]:n.NEAREST_MIPMAP_LINEAR,[zi]:n.LINEAR,[Td]:n.LINEAR_MIPMAP_NEAREST,[Rs]:n.LINEAR_MIPMAP_LINEAR},F={[TR]:n.NEVER,[bR]:n.ALWAYS,[wR]:n.LESS,[cS]:n.LEQUAL,[AR]:n.EQUAL,[PR]:n.GEQUAL,[CR]:n.GREATER,[RR]:n.NOTEQUAL};function ee(L,w){if(w.type===fr&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===zi||w.magFilter===Td||w.magFilter===vu||w.magFilter===Rs||w.minFilter===zi||w.minFilter===Td||w.minFilter===vu||w.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,re[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,re[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,re[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,te[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,te[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,F[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pi||w.minFilter!==vu&&w.minFilter!==Rs||w.type===fr&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function Re(L,w){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",O));const fe=w.source;let pe=v.get(fe);pe===void 0&&(pe={},v.set(fe,pe));const ue=le(w);if(ue!==L.__cacheKey){pe[ue]===void 0&&(pe[ue]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,Z=!0),pe[ue].usedTimes++;const $e=pe[L.__cacheKey];$e!==void 0&&(pe[L.__cacheKey].usedTimes--,$e.usedTimes===0&&D(w)),L.__cacheKey=ue,L.__webglTexture=pe[ue].texture}return Z}function J(L,w,Z){return Math.floor(Math.floor(L/Z)/w)}function de(L,w,Z,fe){const ue=L.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Z,fe,w.data);else{ue.sort((ve,Ue)=>ve.start-Ue.start);let $e=0;for(let ve=1;ve<ue.length;ve++){const Ue=ue[$e],it=ue[ve],et=Ue.start+Ue.count,Ce=J(it.start,w.width,4),ot=J(Ue.start,w.width,4);it.start<=et+1&&Ce===ot&&J(it.start+it.count-1,w.width,4)===Ce?Ue.count=Math.max(Ue.count,it.start+it.count-Ue.start):(++$e,ue[$e]=it)}ue.length=$e+1;const Ae=n.getParameter(n.UNPACK_ROW_LENGTH),Be=n.getParameter(n.UNPACK_SKIP_PIXELS),Ke=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ve=0,Ue=ue.length;ve<Ue;ve++){const it=ue[ve],et=Math.floor(it.start/4),Ce=Math.ceil(it.count/4),ot=et%w.width,G=Math.floor(et/w.width),Pe=Ce,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,ot,G,Pe,ge,Z,fe,w.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ke)}}function Te(L,w,Z){let fe=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(fe=n.TEXTURE_3D);const pe=Re(L,w),ue=w.source;t.bindTexture(fe,L.__webglTexture,n.TEXTURE0+Z);const $e=r.get(ue);if(ue.version!==$e.__version||pe===!0){t.activeTexture(n.TEXTURE0+Z);const Ae=Ct.getPrimaries(Ct.workingColorSpace),Be=w.colorSpace===Xr?null:Ct.getPrimaries(w.colorSpace),Ke=w.colorSpace===Xr||Ae===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ve=E(w.image,!1,o.maxTextureSize);ve=at(w,ve);const Ue=a.convert(w.format,w.colorSpace),it=a.convert(w.type);let et=P(w.internalFormat,Ue,it,w.colorSpace,w.isVideoTexture);ee(fe,w);let Ce;const ot=w.mipmaps,G=w.isVideoTexture!==!0,Pe=$e.__version===void 0||pe===!0,ge=ue.dataReady,Le=k(w,ve);if(w.isDepthTexture)et=A(w.format===Ya,w.type),Pe&&(G?t.texStorage2D(n.TEXTURE_2D,1,et,ve.width,ve.height):t.texImage2D(n.TEXTURE_2D,0,et,ve.width,ve.height,0,Ue,it,null));else if(w.isDataTexture)if(ot.length>0){G&&Pe&&t.texStorage2D(n.TEXTURE_2D,Le,et,ot[0].width,ot[0].height);for(let Se=0,he=ot.length;Se<he;Se++)Ce=ot[Se],G?ge&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ce.width,Ce.height,Ue,it,Ce.data):t.texImage2D(n.TEXTURE_2D,Se,et,Ce.width,Ce.height,0,Ue,it,Ce.data);w.generateMipmaps=!1}else G?(Pe&&t.texStorage2D(n.TEXTURE_2D,Le,et,ve.width,ve.height),ge&&de(w,ve,Ue,it)):t.texImage2D(n.TEXTURE_2D,0,et,ve.width,ve.height,0,Ue,it,ve.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){G&&Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,et,ot[0].width,ot[0].height,ve.depth);for(let Se=0,he=ot.length;Se<he;Se++)if(Ce=ot[Se],w.format!==Ci)if(Ue!==null)if(G){if(ge)if(w.layerUpdates.size>0){const ze=N_(Ce.width,Ce.height,w.format,w.type);for(const ut of w.layerUpdates){const Dt=Ce.data.subarray(ut*ze/Ce.data.BYTES_PER_ELEMENT,(ut+1)*ze/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,ut,Ce.width,Ce.height,1,Ue,Dt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Ce.width,Ce.height,ve.depth,Ue,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,et,Ce.width,Ce.height,ve.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Ce.width,Ce.height,ve.depth,Ue,it,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,et,Ce.width,Ce.height,ve.depth,0,Ue,it,Ce.data)}else{G&&Pe&&t.texStorage2D(n.TEXTURE_2D,Le,et,ot[0].width,ot[0].height);for(let Se=0,he=ot.length;Se<he;Se++)Ce=ot[Se],w.format!==Ci?Ue!==null?G?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,Ce.width,Ce.height,Ue,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,et,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?ge&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ce.width,Ce.height,Ue,it,Ce.data):t.texImage2D(n.TEXTURE_2D,Se,et,Ce.width,Ce.height,0,Ue,it,Ce.data)}else if(w.isDataArrayTexture)if(G){if(Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,et,ve.width,ve.height,ve.depth),ge)if(w.layerUpdates.size>0){const Se=N_(ve.width,ve.height,w.format,w.type);for(const he of w.layerUpdates){const ze=ve.data.subarray(he*Se/ve.data.BYTES_PER_ELEMENT,(he+1)*Se/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,ve.width,ve.height,1,Ue,it,ze)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ue,it,ve.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,et,ve.width,ve.height,ve.depth,0,Ue,it,ve.data);else if(w.isData3DTexture)G?(Pe&&t.texStorage3D(n.TEXTURE_3D,Le,et,ve.width,ve.height,ve.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ue,it,ve.data)):t.texImage3D(n.TEXTURE_3D,0,et,ve.width,ve.height,ve.depth,0,Ue,it,ve.data);else if(w.isFramebufferTexture){if(Pe)if(G)t.texStorage2D(n.TEXTURE_2D,Le,et,ve.width,ve.height);else{let Se=ve.width,he=ve.height;for(let ze=0;ze<Le;ze++)t.texImage2D(n.TEXTURE_2D,ze,et,Se,he,0,Ue,it,null),Se>>=1,he>>=1}}else if(ot.length>0){if(G&&Pe){const Se=Wt(ot[0]);t.texStorage2D(n.TEXTURE_2D,Le,et,Se.width,Se.height)}for(let Se=0,he=ot.length;Se<he;Se++)Ce=ot[Se],G?ge&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ue,it,Ce):t.texImage2D(n.TEXTURE_2D,Se,et,Ue,it,Ce);w.generateMipmaps=!1}else if(G){if(Pe){const Se=Wt(ve);t.texStorage2D(n.TEXTURE_2D,Le,et,Se.width,Se.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ue,it,ve)}else t.texImage2D(n.TEXTURE_2D,0,et,Ue,it,ve);S(w)&&y(fe),$e.__version=ue.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ye(L,w,Z){if(w.image.length!==6)return;const fe=Re(L,w),pe=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);const ue=r.get(pe);if(pe.version!==ue.__version||fe===!0){t.activeTexture(n.TEXTURE0+Z);const $e=Ct.getPrimaries(Ct.workingColorSpace),Ae=w.colorSpace===Xr?null:Ct.getPrimaries(w.colorSpace),Be=w.colorSpace===Xr||$e===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);const Ke=w.isCompressedTexture||w.image[0].isCompressedTexture,ve=w.image[0]&&w.image[0].isDataTexture,Ue=[];for(let he=0;he<6;he++)!Ke&&!ve?Ue[he]=E(w.image[he],!0,o.maxCubemapSize):Ue[he]=ve?w.image[he].image:w.image[he],Ue[he]=at(w,Ue[he]);const it=Ue[0],et=a.convert(w.format,w.colorSpace),Ce=a.convert(w.type),ot=P(w.internalFormat,et,Ce,w.colorSpace),G=w.isVideoTexture!==!0,Pe=ue.__version===void 0||fe===!0,ge=pe.dataReady;let Le=k(w,it);ee(n.TEXTURE_CUBE_MAP,w);let Se;if(Ke){G&&Pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,ot,it.width,it.height);for(let he=0;he<6;he++){Se=Ue[he].mipmaps;for(let ze=0;ze<Se.length;ze++){const ut=Se[ze];w.format!==Ci?et!==null?G?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,0,0,ut.width,ut.height,et,ut.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,ot,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,0,0,ut.width,ut.height,et,Ce,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,ot,ut.width,ut.height,0,et,Ce,ut.data)}}}else{if(Se=w.mipmaps,G&&Pe){Se.length>0&&Le++;const he=Wt(Ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,ot,he.width,he.height)}for(let he=0;he<6;he++)if(ve){G?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ue[he].width,Ue[he].height,et,Ce,Ue[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ot,Ue[he].width,Ue[he].height,0,et,Ce,Ue[he].data);for(let ze=0;ze<Se.length;ze++){const Dt=Se[ze].image[he].image;G?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,0,0,Dt.width,Dt.height,et,Ce,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,ot,Dt.width,Dt.height,0,et,Ce,Dt.data)}}else{G?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,et,Ce,Ue[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ot,et,Ce,Ue[he]);for(let ze=0;ze<Se.length;ze++){const ut=Se[ze];G?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,0,0,et,Ce,ut.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,ot,et,Ce,ut.image[he])}}}S(w)&&y(n.TEXTURE_CUBE_MAP),ue.__version=pe.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function we(L,w,Z,fe,pe,ue){const $e=a.convert(Z.format,Z.colorSpace),Ae=a.convert(Z.type),Be=P(Z.internalFormat,$e,Ae,Z.colorSpace),Ke=r.get(w),ve=r.get(Z);if(ve.__renderTarget=w,!Ke.__hasExternalTextures){const Ue=Math.max(1,w.width>>ue),it=Math.max(1,w.height>>ue);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,ue,Be,Ue,it,w.depth,0,$e,Ae,null):t.texImage2D(pe,ue,Be,Ue,it,0,$e,Ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),vt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,pe,ve.__webglTexture,0,Ye(w)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,pe,ve.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(L,w,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const fe=w.depthTexture,pe=fe&&fe.isDepthTexture?fe.type:null,ue=A(w.stencilBuffer,pe),$e=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=Ye(w);vt(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,ue,w.width,w.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,ue,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ue,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$e,n.RENDERBUFFER,L)}else{const fe=w.textures;for(let pe=0;pe<fe.length;pe++){const ue=fe[pe],$e=a.convert(ue.format,ue.colorSpace),Ae=a.convert(ue.type),Be=P(ue.internalFormat,$e,Ae,ue.colorSpace),Ke=Ye(w);Z&&vt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,Be,w.width,w.height):vt(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,Be,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Be,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const fe=r.get(w.depthTexture);fe.__renderTarget=w,(!fe.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ce(w.depthTexture,0);const pe=fe.__webglTexture,ue=Ye(w);if(w.depthTexture.format===ja)vt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(w.depthTexture.format===Ya)vt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function bt(L){const w=r.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const fe=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),fe){const pe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,fe.removeEventListener("dispose",pe)};fe.addEventListener("dispose",pe),w.__depthDisposeCallback=pe}w.__boundDepthTexture=fe}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const fe=L.texture.mipmaps;fe&&fe.length>0?je(w.__webglFramebuffer[0],L):je(w.__webglFramebuffer,L)}else if(Z){w.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[fe]),w.__webglDepthbuffer[fe]===void 0)w.__webglDepthbuffer[fe]=n.createRenderbuffer(),Qe(w.__webglDepthbuffer[fe],L,!1);else{const pe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ue)}}else{const fe=L.texture.mipmaps;if(fe&&fe.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Qe(w.__webglDepthbuffer,L,!1);else{const pe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ue)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(L,w,Z){const fe=r.get(L);w!==void 0&&we(fe.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&bt(L)}function gt(L){const w=L.texture,Z=r.get(L),fe=r.get(w);L.addEventListener("dispose",U);const pe=L.textures,ue=L.isWebGLCubeRenderTarget===!0,$e=pe.length>1;if($e||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=w.version,u.memory.textures++),ue){Z.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[Ae]=[];for(let Be=0;Be<w.mipmaps.length;Be++)Z.__webglFramebuffer[Ae][Be]=n.createFramebuffer()}else Z.__webglFramebuffer[Ae]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ae=0;Ae<w.mipmaps.length;Ae++)Z.__webglFramebuffer[Ae]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if($e)for(let Ae=0,Be=pe.length;Ae<Be;Ae++){const Ke=r.get(pe[Ae]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),u.memory.textures++)}if(L.samples>0&&vt(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ae=0;Ae<pe.length;Ae++){const Be=pe[Ae];Z.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[Ae]);const Ke=a.convert(Be.format,Be.colorSpace),ve=a.convert(Be.type),Ue=P(Be.internalFormat,Ke,ve,Be.colorSpace,L.isXRRenderTarget===!0),it=Ye(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,Ue,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Qe(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),ee(n.TEXTURE_CUBE_MAP,w);for(let Ae=0;Ae<6;Ae++)if(w.mipmaps&&w.mipmaps.length>0)for(let Be=0;Be<w.mipmaps.length;Be++)we(Z.__webglFramebuffer[Ae][Be],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Be);else we(Z.__webglFramebuffer[Ae],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);S(w)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($e){for(let Ae=0,Be=pe.length;Ae<Be;Ae++){const Ke=pe[Ae],ve=r.get(Ke);t.bindTexture(n.TEXTURE_2D,ve.__webglTexture),ee(n.TEXTURE_2D,Ke),we(Z.__webglFramebuffer,L,Ke,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,0),S(Ke)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let Ae=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ae=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,fe.__webglTexture),ee(Ae,w),w.mipmaps&&w.mipmaps.length>0)for(let Be=0;Be<w.mipmaps.length;Be++)we(Z.__webglFramebuffer[Be],L,w,n.COLOR_ATTACHMENT0,Ae,Be);else we(Z.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,Ae,0);S(w)&&y(Ae),t.unbindTexture()}L.depthBuffer&&bt(L)}function z(L){const w=L.textures;for(let Z=0,fe=w.length;Z<fe;Z++){const pe=w[Z];if(S(pe)){const ue=b(L),$e=r.get(pe).__webglTexture;t.bindTexture(ue,$e),y(ue),t.unbindTexture()}}}const an=[],xt=[];function Rt(L){if(L.samples>0){if(vt(L)===!1){const w=L.textures,Z=L.width,fe=L.height;let pe=n.COLOR_BUFFER_BIT;const ue=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$e=r.get(L),Ae=w.length>1;if(Ae)for(let Ke=0;Ke<w.length;Ke++)t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer);const Be=L.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let Ke=0;Ke<w.length;Ke++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),Ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$e.__webglColorRenderbuffer[Ke]);const ve=r.get(w[Ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,Z,fe,0,0,Z,fe,pe,n.NEAREST),d===!0&&(an.length=0,xt.length=0,an.push(n.COLOR_ATTACHMENT0+Ke),L.depthBuffer&&L.resolveDepthBuffer===!1&&(an.push(ue),xt.push(ue),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let Ke=0;Ke<w.length;Ke++){t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.RENDERBUFFER,$e.__webglColorRenderbuffer[Ke]);const ve=r.get(w[Ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ke,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&d){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ye(L){return Math.min(o.maxSamples,L.samples)}function vt(L){const w=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ze(L){const w=u.render.frame;p.get(L)!==w&&(p.set(L,w),L.update())}function at(L,w){const Z=L.colorSpace,fe=L.format,pe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Bo&&Z!==Xr&&(Ct.getTransfer(Z)===It?(fe!==Ci||pe!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=K,this.resetTextureUnits=oe,this.setTexture2D=ce,this.setTexture2DArray=ae,this.setTexture3D=Q,this.setTextureCube=N,this.rebindTextures=Ot,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=vt}function lI(n,e){function t(r,o=Xr){let a;const u=Ct.getTransfer(o);if(r===Xi)return n.UNSIGNED_BYTE;if(r===Kp)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Zp)return n.UNSIGNED_SHORT_5_5_5_1;if(r===iS)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===tS)return n.BYTE;if(r===nS)return n.SHORT;if(r===Wa)return n.UNSIGNED_SHORT;if(r===$p)return n.INT;if(r===Is)return n.UNSIGNED_INT;if(r===fr)return n.FLOAT;if(r===Ja)return n.HALF_FLOAT;if(r===rS)return n.ALPHA;if(r===sS)return n.RGB;if(r===Ci)return n.RGBA;if(r===ja)return n.DEPTH_COMPONENT;if(r===Ya)return n.DEPTH_STENCIL;if(r===oS)return n.RED;if(r===Qp)return n.RED_INTEGER;if(r===aS)return n.RG;if(r===Jp)return n.RG_INTEGER;if(r===em)return n.RGBA_INTEGER;if(r===ju||r===Yu||r===qu||r===$u)if(u===It)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ju)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Yu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===qu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$u)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ju)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Yu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===qu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$u)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Vh||r===zh||r===Hh||r===Gh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Vh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Hh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Gh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wh||r===Xh||r===jh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Wh||r===Xh)return u===It?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===jh)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Yh||r===qh||r===$h||r===Kh||r===Zh||r===Qh||r===Jh||r===ep||r===tp||r===np||r===ip||r===rp||r===sp||r===op)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Yh)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qh)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===$h)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Kh)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zh)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Qh)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Jh)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ep)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===tp)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===np)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ip)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===rp)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===sp)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===op)return u===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ku||r===ap||r===lp)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ku)return u===It?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ap)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===lp)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===lS||r===up||r===cp||r===fp)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ku)return a.COMPRESSED_RED_RGTC1_EXT;if(r===up)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===cp)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===fp)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Xa?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:t}}const uI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cI=`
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

}`;class fI{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Yn,a=e.properties.get(o);a.__webglTexture=t.texture,(t.depthNear!==r.depthNear||t.depthFar!==r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Zr({vertexShader:uI,fragmentShader:cI,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gn(new Mc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dI extends Wo{constructor(e,t){super();const r=this;let o=null,a=1,u=null,c="local-floor",d=1,h=null,p=null,g=null,v=null,x=null,M=null;const E=new fI,S=t.getContextAttributes();let y=null,b=null;const P=[],A=[],k=new St;let O=null;const U=new fi;U.viewport=new $t;const V=new fi;V.viewport=new $t;const D=[U,V],C=new IP;let B=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=P[J];return de===void 0&&(de=new Xd,P[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=P[J];return de===void 0&&(de=new Xd,P[J]=de),de.getGripSpace()},this.getHand=function(J){let de=P[J];return de===void 0&&(de=new Xd,P[J]=de),de.getHandSpace()};function K(J){const de=A.indexOf(J.inputSource);if(de===-1)return;const Te=P[de];Te!==void 0&&(Te.update(J.inputSource,J.frame,h||u),Te.dispatchEvent({type:J.type,data:J.inputSource}))}function le(){o.removeEventListener("select",K),o.removeEventListener("selectstart",K),o.removeEventListener("selectend",K),o.removeEventListener("squeeze",K),o.removeEventListener("squeezestart",K),o.removeEventListener("squeezeend",K),o.removeEventListener("end",le),o.removeEventListener("inputsourceschange",ce);for(let J=0;J<P.length;J++){const de=A[J];de!==null&&(A[J]=null,P[J].disconnect(de))}B=null,oe=null,E.reset(),e.setRenderTarget(y),x=null,v=null,g=null,o=null,b=null,Re.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(k.width,k.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){c=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return g},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",K),o.addEventListener("selectstart",K),o.addEventListener("selectend",K),o.addEventListener("squeeze",K),o.addEventListener("squeezestart",K),o.addEventListener("squeezeend",K),o.addEventListener("end",le),o.addEventListener("inputsourceschange",ce),S.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(k),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,ye=null,we=null;S.depth&&(we=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=S.stencil?Ya:ja,ye=S.stencil?Xa:Is);const Qe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:a};g=new XRWebGLBinding(o,t),v=g.createProjectionLayer(Qe),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),b=new Us(v.textureWidth,v.textureHeight,{format:Ci,type:Xi,depthTexture:new SS(v.textureWidth,v.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const Te={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};x=new XRWebGLLayer(o,t,Te),o.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),b=new Us(x.framebufferWidth,x.framebufferHeight,{format:Ci,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await o.requestReferenceSpace(c),Re.setContext(o),Re.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function ce(J){for(let de=0;de<J.removed.length;de++){const Te=J.removed[de],ye=A.indexOf(Te);ye>=0&&(A[ye]=null,P[ye].disconnect(Te))}for(let de=0;de<J.added.length;de++){const Te=J.added[de];let ye=A.indexOf(Te);if(ye===-1){for(let Qe=0;Qe<P.length;Qe++)if(Qe>=A.length){A.push(Te),ye=Qe;break}else if(A[Qe]===null){A[Qe]=Te,ye=Qe;break}if(ye===-1)break}const we=P[ye];we&&we.connect(Te)}}const ae=new se,Q=new se;function N(J,de,Te){ae.setFromMatrixPosition(de.matrixWorld),Q.setFromMatrixPosition(Te.matrixWorld);const ye=ae.distanceTo(Q),we=de.projectionMatrix.elements,Qe=Te.projectionMatrix.elements,je=we[14]/(we[10]-1),bt=we[14]/(we[10]+1),Ot=(we[9]+1)/we[5],gt=(we[9]-1)/we[5],z=(we[8]-1)/we[0],an=(Qe[8]+1)/Qe[0],xt=je*z,Rt=je*an,Ye=ye/(-z+an),vt=Ye*-z;if(de.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(vt),J.translateZ(Ye),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),we[10]===-1)J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Ze=je+Ye,at=bt+Ye,Wt=xt-vt,L=Rt+(ye-vt),w=Ot*bt/at*Ze,Z=gt*bt/at*Ze;J.projectionMatrix.makePerspective(Wt,L,w,Z,Ze,at),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function re(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let de=J.near,Te=J.far;E.texture!==null&&(E.depthNear>0&&(de=E.depthNear),E.depthFar>0&&(Te=E.depthFar)),C.near=V.near=U.near=de,C.far=V.far=U.far=Te,(B!==C.near||oe!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,oe=C.far),U.layers.mask=J.layers.mask|2,V.layers.mask=J.layers.mask|4,C.layers.mask=U.layers.mask|V.layers.mask;const ye=J.parent,we=C.cameras;re(C,ye);for(let Qe=0;Qe<we.length;Qe++)re(we[Qe],ye);we.length===2?N(C,U,V):C.projectionMatrix.copy(U.projectionMatrix),te(J,C,ye)};function te(J,de,Te){Te===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(Te.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&x===null))return d},this.setFoveation=function(J){d=J,v!==null&&(v.fixedFoveation=J),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(C)};let F=null;function ee(J,de){if(p=de.getViewerPose(h||u),M=de,p!==null){const Te=p.views;x!==null&&(e.setRenderTargetFramebuffer(b,x.framebuffer),e.setRenderTarget(b));let ye=!1;Te.length!==C.cameras.length&&(C.cameras.length=0,ye=!0);for(let je=0;je<Te.length;je++){const bt=Te[je];let Ot=null;if(x!==null)Ot=x.getViewport(bt);else{const z=g.getViewSubImage(v,bt);Ot=z.viewport,je===0&&(e.setRenderTargetTextures(b,z.colorTexture,z.depthStencilTexture),e.setRenderTarget(b))}let gt=D[je];gt===void 0&&(gt=new fi,gt.layers.enable(je),gt.viewport=new $t,D[je]=gt),gt.matrix.fromArray(bt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(bt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),je===0&&(C.matrix.copy(gt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ye===!0&&C.cameras.push(gt)}const we=o.enabledFeatures;if(we&&we.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&g){const je=g.getDepthInformation(Te[0]);je&&je.isValid&&je.texture&&E.init(e,je,o.renderState)}}for(let Te=0;Te<P.length;Te++){const ye=A[Te],we=P[Te];ye!==null&&we!==void 0&&we.update(ye,de,h||u)}F&&F(J,de),de.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:de}),M=null}const Re=new TS;Re.setAnimationLoop(ee),this.setAnimationLoop=function(J){F=J},this.dispose=function(){}}}const ys=new ji,hI=new Kt;function pI(n,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function r(S,y){y.color.getRGB(S.fogColor.value,_S(n)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,b,P,A){y.isMeshBasicMaterial||y.isMeshLambertMaterial?a(S,y):y.isMeshToonMaterial?(a(S,y),g(S,y)):y.isMeshPhongMaterial?(a(S,y),p(S,y)):y.isMeshStandardMaterial?(a(S,y),v(S,y),y.isMeshPhysicalMaterial&&x(S,y,A)):y.isMeshMatcapMaterial?(a(S,y),M(S,y)):y.isMeshDepthMaterial?a(S,y):y.isMeshDistanceMaterial?(a(S,y),E(S,y)):y.isMeshNormalMaterial?a(S,y):y.isLineBasicMaterial?(u(S,y),y.isLineDashedMaterial&&c(S,y)):y.isPointsMaterial?d(S,y,b,P):y.isSpriteMaterial?h(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===jn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===jn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const b=e.get(y),P=b.envMap,A=b.envMapRotation;P&&(S.envMap.value=P,ys.copy(A),ys.x*=-1,ys.y*=-1,ys.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),S.envMapRotation.value.setFromMatrix4(hI.makeRotationFromEuler(ys)),S.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function u(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function c(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function d(S,y,b,P){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*b,S.scale.value=P*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function p(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function g(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function v(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function x(S,y,b){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===jn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=b.texture,S.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,y){y.matcap&&(S.matcap.value=y.matcap)}function E(S,y){const b=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(b.matrixWorld),S.nearDistance.value=b.shadow.camera.near,S.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function mI(n,e,t,r){let o={},a={},u=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function d(b,P){const A=P.program;r.uniformBlockBinding(b,A)}function h(b,P){let A=o[b.id];A===void 0&&(M(b),A=p(b),o[b.id]=A,b.addEventListener("dispose",S));const k=P.program;r.updateUBOMapping(b,k);const O=e.render.frame;a[b.id]!==O&&(v(b),a[b.id]=O)}function p(b){const P=g();b.__bindingPointIndex=P;const A=n.createBuffer(),k=b.__size,O=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,k,O),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,P,A),A}function g(){for(let b=0;b<c;b++)if(u.indexOf(b)===-1)return u.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(b){const P=o[b.id],A=b.uniforms,k=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let O=0,U=A.length;O<U;O++){const V=Array.isArray(A[O])?A[O]:[A[O]];for(let D=0,C=V.length;D<C;D++){const B=V[D];if(x(B,O,D,k)===!0){const oe=B.__offset,K=Array.isArray(B.value)?B.value:[B.value];let le=0;for(let ce=0;ce<K.length;ce++){const ae=K[ce],Q=E(ae);typeof ae=="number"||typeof ae=="boolean"?(B.__data[0]=ae,n.bufferSubData(n.UNIFORM_BUFFER,oe+le,B.__data)):ae.isMatrix3?(B.__data[0]=ae.elements[0],B.__data[1]=ae.elements[1],B.__data[2]=ae.elements[2],B.__data[3]=0,B.__data[4]=ae.elements[3],B.__data[5]=ae.elements[4],B.__data[6]=ae.elements[5],B.__data[7]=0,B.__data[8]=ae.elements[6],B.__data[9]=ae.elements[7],B.__data[10]=ae.elements[8],B.__data[11]=0):(ae.toArray(B.__data,le),le+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,oe,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(b,P,A,k){const O=b.value,U=P+"_"+A;if(k[U]===void 0)return typeof O=="number"||typeof O=="boolean"?k[U]=O:k[U]=O.clone(),!0;{const V=k[U];if(typeof O=="number"||typeof O=="boolean"){if(V!==O)return k[U]=O,!0}else if(V.equals(O)===!1)return V.copy(O),!0}return!1}function M(b){const P=b.uniforms;let A=0;const k=16;for(let U=0,V=P.length;U<V;U++){const D=Array.isArray(P[U])?P[U]:[P[U]];for(let C=0,B=D.length;C<B;C++){const oe=D[C],K=Array.isArray(oe.value)?oe.value:[oe.value];for(let le=0,ce=K.length;le<ce;le++){const ae=K[le],Q=E(ae),N=A%k,re=N%Q.boundary,te=N+re;A+=re,te!==0&&k-te<Q.storage&&(A+=k-te),oe.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),oe.__offset=A,A+=Q.storage}}}const O=A%k;return O>0&&(A+=k-O),b.__size=A,b.__cache={},this}function E(b){const P={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(P.boundary=4,P.storage=4):b.isVector2?(P.boundary=8,P.storage=8):b.isVector3||b.isColor?(P.boundary=16,P.storage=12):b.isVector4?(P.boundary=16,P.storage=16):b.isMatrix3?(P.boundary=48,P.storage=48):b.isMatrix4?(P.boundary=64,P.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),P}function S(b){const P=b.target;P.removeEventListener("dispose",S);const A=u.indexOf(P.__bindingPointIndex);u.splice(A,1),n.deleteBuffer(o[P.id]),delete o[P.id],delete a[P.id]}function y(){for(const b in o)n.deleteBuffer(o[b]);u=[],o={},a={}}return{bind:d,update:h,dispose:y}}class gI{constructor(e={}){const{canvas:t=YR(),context:r=null,depth:o=!0,stencil:a=!1,alpha:u=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let x;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=r.getContextAttributes().alpha}else x=u;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,y=null;const b=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let k=!1;this._outputColorSpace=ti;let O=0,U=0,V=null,D=-1,C=null;const B=new $t,oe=new $t;let K=null;const le=new yt(0);let ce=0,ae=t.width,Q=t.height,N=1,re=null,te=null;const F=new $t(0,0,ae,Q),ee=new $t(0,0,ae,Q);let Re=!1;const J=new rm;let de=!1,Te=!1;const ye=new Kt,we=new Kt,Qe=new se,je=new $t,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function gt(){return V===null?N:1}let z=r;function an(R,X){return t.getContext(R,X)}try{const R={alpha:!0,depth:o,stencil:a,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qp}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",he,!1),z===null){const X="webgl2";if(z=an(X,R),z===null)throw an(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let xt,Rt,Ye,vt,Ze,at,Wt,L,w,Z,fe,pe,ue,$e,Ae,Be,Ke,ve,Ue,it,et,Ce,ot,G;function Pe(){xt=new AD(z),xt.init(),Ce=new lI(z,xt),Rt=new yD(z,xt,e,Ce),Ye=new oI(z,xt),Rt.reverseDepthBuffer&&v&&Ye.buffers.depth.setReversed(!0),vt=new PD(z),Ze=new YL,at=new aI(z,xt,Ye,Ze,Rt,Ce,vt),Wt=new SD(A),L=new wD(A),w=new NP(z),ot=new vD(z,w),Z=new CD(z,w,vt,ot),fe=new DD(z,Z,w,vt),Ue=new bD(z,Rt,at),Be=new xD(Ze),pe=new jL(A,Wt,L,xt,Rt,ot,Be),ue=new pI(A,Ze),$e=new $L,Ae=new tI(xt),ve=new gD(A,Wt,L,Ye,fe,x,d),Ke=new rI(A,fe,Rt),G=new mI(z,vt,Rt,Ye),it=new _D(z,xt,vt),et=new RD(z,xt,vt),vt.programs=pe.programs,A.capabilities=Rt,A.extensions=xt,A.properties=Ze,A.renderLists=$e,A.shadowMap=Ke,A.state=Ye,A.info=vt}Pe();const ge=new dI(A,z);this.xr=ge,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(ae,Q,!1))},this.getSize=function(R){return R.set(ae,Q)},this.setSize=function(R,X,ie=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=R,Q=X,t.width=Math.floor(R*N),t.height=Math.floor(X*N),ie===!0&&(t.style.width=R+"px",t.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(ae*N,Q*N).floor()},this.setDrawingBufferSize=function(R,X,ie){ae=R,Q=X,N=ie,t.width=Math.floor(R*ie),t.height=Math.floor(X*ie),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(F)},this.setViewport=function(R,X,ie,q){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,X,ie,q),Ye.viewport(B.copy(F).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,X,ie,q){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,X,ie,q),Ye.scissor(oe.copy(ee).multiplyScalar(N).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(R){Ye.setScissorTest(Re=R)},this.setOpaqueSort=function(R){re=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,ie=!0){let q=0;if(R){let j=!1;if(V!==null){const Me=V.texture.format;j=Me===em||Me===Jp||Me===Qp}if(j){const Me=V.texture.type,be=Me===Xi||Me===Is||Me===Wa||Me===Xa||Me===Kp||Me===Zp,Oe=ve.getClearColor(),Ne=ve.getClearAlpha(),st=Oe.r,rt=Oe.g,He=Oe.b;be?(M[0]=st,M[1]=rt,M[2]=He,M[3]=Ne,z.clearBufferuiv(z.COLOR,0,M)):(E[0]=st,E[1]=rt,E[2]=He,E[3]=Ne,z.clearBufferiv(z.COLOR,0,E))}else q|=z.COLOR_BUFFER_BIT}X&&(q|=z.DEPTH_BUFFER_BIT),ie&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",he,!1),ve.dispose(),$e.dispose(),Ae.dispose(),Ze.dispose(),Wt.dispose(),L.dispose(),fe.dispose(),ot.dispose(),G.dispose(),pe.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Ns),ge.removeEventListener("sessionend",gr),Yi.stop()};function Le(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const R=vt.autoReset,X=Ke.enabled,ie=Ke.autoUpdate,q=Ke.needsUpdate,j=Ke.type;Pe(),vt.autoReset=R,Ke.enabled=X,Ke.autoUpdate=ie,Ke.needsUpdate=q,Ke.type=j}function he(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ze(R){const X=R.target;X.removeEventListener("dispose",ze),ut(X)}function ut(R){Dt(R),Ze.remove(R)}function Dt(R){const X=Ze.get(R).programs;X!==void 0&&(X.forEach(function(ie){pe.releaseProgram(ie)}),R.isShaderMaterial&&pe.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,ie,q,j,Me){X===null&&(X=bt);const be=j.isMesh&&j.matrixWorld.determinant()<0,Oe=ol(R,X,ie,q,j);Ye.setMaterial(q,be);let Ne=ie.index,st=1;if(q.wireframe===!0){if(Ne=Z.getWireframeAttribute(ie),Ne===void 0)return;st=2}const rt=ie.drawRange,He=ie.attributes.position;let ht=rt.start*st,ft=(rt.start+rt.count)*st;Me!==null&&(ht=Math.max(ht,Me.start*st),ft=Math.min(ft,(Me.start+Me.count)*st)),Ne!==null?(ht=Math.max(ht,0),ft=Math.min(ft,Ne.count)):He!=null&&(ht=Math.max(ht,0),ft=Math.min(ft,He.count));const zt=ft-ht;if(zt<0||zt===1/0)return;ot.setup(j,q,Oe,ie,Ne);let Ut,Pt=it;if(Ne!==null&&(Ut=w.get(Ne),Pt=et,Pt.setIndex(Ut)),j.isMesh)q.wireframe===!0?(Ye.setLineWidth(q.wireframeLinewidth*gt()),Pt.setMode(z.LINES)):Pt.setMode(z.TRIANGLES);else if(j.isLine){let Je=q.linewidth;Je===void 0&&(Je=1),Ye.setLineWidth(Je*gt()),j.isLineSegments?Pt.setMode(z.LINES):j.isLineLoop?Pt.setMode(z.LINE_LOOP):Pt.setMode(z.LINE_STRIP)}else j.isPoints?Pt.setMode(z.POINTS):j.isSprite&&Pt.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)bo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Je=j._multiDrawStarts,Lt=j._multiDrawCounts,pt=j._multiDrawCount,ln=Ne?w.get(Ne).bytesPerElement:1,_r=Ze.get(q).currentProgram.getUniforms();for(let bn=0;bn<pt;bn++)_r.setValue(z,"_gl_DrawID",bn),Pt.render(Je[bn]/ln,Lt[bn])}else if(j.isInstancedMesh)Pt.renderInstances(ht,zt,j.count);else if(ie.isInstancedBufferGeometry){const Je=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Lt=Math.min(ie.instanceCount,Je);Pt.renderInstances(ht,zt,Lt)}else Pt.render(ht,zt)};function Mt(R,X,ie){R.transparent===!0&&R.side===Vi&&R.forceSinglePass===!1?(R.side=jn,R.needsUpdate=!0,Fs(R,X,ie),R.side=Kr,R.needsUpdate=!0,Fs(R,X,ie),R.side=Vi):Fs(R,X,ie)}this.compile=function(R,X,ie=null){ie===null&&(ie=R),y=Ae.get(ie),y.init(X),P.push(y),ie.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),R!==ie&&R.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),y.setupLights();const q=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Me=j.material;if(Me)if(Array.isArray(Me))for(let be=0;be<Me.length;be++){const Oe=Me[be];Mt(Oe,ie,j),q.add(Oe)}else Mt(Me,ie,j),q.add(Me)}),y=P.pop(),q},this.compileAsync=function(R,X,ie=null){const q=this.compile(R,X,ie);return new Promise(j=>{function Me(){if(q.forEach(function(be){Ze.get(be).currentProgram.isReady()&&q.delete(be)}),q.size===0){j(R);return}setTimeout(Me,10)}xt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let On=null;function Pn(R){On&&On(R)}function Ns(){Yi.stop()}function gr(){Yi.start()}const Yi=new TS;Yi.setAnimationLoop(Pn),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(R){On=R,ge.setAnimationLoop(R),R===null?Yi.stop():Yi.start()},ge.addEventListener("sessionstart",Ns),ge.addEventListener("sessionend",gr),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(X),X=ge.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,X,V),y=Ae.get(R,P.length),y.init(X),P.push(y),we.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.setFromProjectionMatrix(we),Te=this.localClippingEnabled,de=Be.init(this.clippingPlanes,Te),S=$e.get(R,b.length),S.init(),b.push(S),ge.enabled===!0&&ge.isPresenting===!0){const Me=A.xr.getDepthSensingMesh();Me!==null&&qi(Me,X,-1/0,A.sortObjects)}qi(R,X,0,A.sortObjects),S.finish(),A.sortObjects===!0&&S.sort(re,te),Ot=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Ot&&ve.addToRenderList(S,R),this.info.render.frame++,de===!0&&Be.beginShadows();const ie=y.state.shadowsArray;Ke.render(ie,R,X),de===!0&&Be.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=S.opaque,j=S.transmissive;if(y.setupLights(),X.isArrayCamera){const Me=X.cameras;if(j.length>0)for(let be=0,Oe=Me.length;be<Oe;be++){const Ne=Me[be];es(q,j,R,Ne)}Ot&&ve.render(R);for(let be=0,Oe=Me.length;be<Oe;be++){const Ne=Me[be];Jr(S,R,Ne,Ne.viewport)}}else j.length>0&&es(q,j,R,X),Ot&&ve.render(R),Jr(S,R,X);V!==null&&U===0&&(at.updateMultisampleRenderTarget(V),at.updateRenderTargetMipmap(V)),R.isScene===!0&&R.onAfterRender(A,R,X),ot.resetDefaultState(),D=-1,C=null,P.pop(),P.length>0?(y=P[P.length-1],de===!0&&Be.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,b.pop(),b.length>0?S=b[b.length-1]:S=null};function qi(R,X,ie,q){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||J.intersectsSprite(R)){q&&je.setFromMatrixPosition(R.matrixWorld).applyMatrix4(we);const be=fe.update(R),Oe=R.material;Oe.visible&&S.push(R,be,Oe,ie,je.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||J.intersectsObject(R))){const be=fe.update(R),Oe=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),je.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),je.copy(be.boundingSphere.center)),je.applyMatrix4(R.matrixWorld).applyMatrix4(we)),Array.isArray(Oe)){const Ne=be.groups;for(let st=0,rt=Ne.length;st<rt;st++){const He=Ne[st],ht=Oe[He.materialIndex];ht&&ht.visible&&S.push(R,be,ht,ie,je.z,He)}}else Oe.visible&&S.push(R,be,Oe,ie,je.z,null)}}const Me=R.children;for(let be=0,Oe=Me.length;be<Oe;be++)qi(Me[be],X,ie,q)}function Jr(R,X,ie,q){const j=R.opaque,Me=R.transmissive,be=R.transparent;y.setupLightsView(ie),de===!0&&Be.setGlobalState(A.clippingPlanes,ie),q&&Ye.viewport(B.copy(q)),j.length>0&&vr(j,X,ie),Me.length>0&&vr(Me,X,ie),be.length>0&&vr(be,X,ie),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function es(R,X,ie,q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[q.id]===void 0&&(y.state.transmissionRenderTarget[q.id]=new Us(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?Ja:Xi,minFilter:Rs,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const Me=y.state.transmissionRenderTarget[q.id],be=q.viewport||B;Me.setSize(be.z*A.transmissionResolutionScale,be.w*A.transmissionResolutionScale);const Oe=A.getRenderTarget(),Ne=A.getActiveCubeFace(),st=A.getActiveMipmapLevel();A.setRenderTarget(Me),A.getClearColor(le),ce=A.getClearAlpha(),ce<1&&A.setClearColor(16777215,.5),A.clear(),Ot&&ve.render(ie);const rt=A.toneMapping;A.toneMapping=qr;const He=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),y.setupLightsView(q),de===!0&&Be.setGlobalState(A.clippingPlanes,q),vr(R,ie,q),at.updateMultisampleRenderTarget(Me),at.updateRenderTargetMipmap(Me),xt.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let ft=0,zt=X.length;ft<zt;ft++){const Ut=X[ft],Pt=Ut.object,Je=Ut.geometry,Lt=Ut.material,pt=Ut.group;if(Lt.side===Vi&&Pt.layers.test(q.layers)){const ln=Lt.side;Lt.side=jn,Lt.needsUpdate=!0,rl(Pt,ie,q,Je,Lt,pt),Lt.side=ln,Lt.needsUpdate=!0,ht=!0}}ht===!0&&(at.updateMultisampleRenderTarget(Me),at.updateRenderTargetMipmap(Me))}A.setRenderTarget(Oe,Ne,st),A.setClearColor(le,ce),He!==void 0&&(q.viewport=He),A.toneMapping=rt}function vr(R,X,ie){const q=X.isScene===!0?X.overrideMaterial:null;for(let j=0,Me=R.length;j<Me;j++){const be=R[j],Oe=be.object,Ne=be.geometry,st=be.group;let rt=be.material;rt.allowOverride===!0&&q!==null&&(rt=q),Oe.layers.test(ie.layers)&&rl(Oe,X,ie,Ne,rt,st)}}function rl(R,X,ie,q,j,Me){R.onBeforeRender(A,X,ie,q,j,Me),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(A,X,ie,q,R,Me),j.transparent===!0&&j.side===Vi&&j.forceSinglePass===!1?(j.side=jn,j.needsUpdate=!0,A.renderBufferDirect(ie,X,q,j,R,Me),j.side=Kr,j.needsUpdate=!0,A.renderBufferDirect(ie,X,q,j,R,Me),j.side=Vi):A.renderBufferDirect(ie,X,q,j,R,Me),R.onAfterRender(A,X,ie,q,j,Me)}function Fs(R,X,ie){X.isScene!==!0&&(X=bt);const q=Ze.get(R),j=y.state.lights,Me=y.state.shadowsArray,be=j.state.version,Oe=pe.getParameters(R,j.state,Me,X,ie),Ne=pe.getProgramCacheKey(Oe);let st=q.programs;q.environment=R.isMeshStandardMaterial?X.environment:null,q.fog=X.fog,q.envMap=(R.isMeshStandardMaterial?L:Wt).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,st===void 0&&(R.addEventListener("dispose",ze),st=new Map,q.programs=st);let rt=st.get(Ne);if(rt!==void 0){if(q.currentProgram===rt&&q.lightsStateVersion===be)return Di(R,Oe),rt}else Oe.uniforms=pe.getUniforms(R),R.onBeforeCompile(Oe,A),rt=pe.acquireProgram(Oe,Ne),st.set(Ne,rt),q.uniforms=Oe.uniforms;const He=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=Be.uniform),Di(R,Oe),q.needsLights=Tc(R),q.lightsStateVersion=be,q.needsLights&&(He.ambientLightColor.value=j.state.ambient,He.lightProbe.value=j.state.probe,He.directionalLights.value=j.state.directional,He.directionalLightShadows.value=j.state.directionalShadow,He.spotLights.value=j.state.spot,He.spotLightShadows.value=j.state.spotShadow,He.rectAreaLights.value=j.state.rectArea,He.ltc_1.value=j.state.rectAreaLTC1,He.ltc_2.value=j.state.rectAreaLTC2,He.pointLights.value=j.state.point,He.pointLightShadows.value=j.state.pointShadow,He.hemisphereLights.value=j.state.hemi,He.directionalShadowMap.value=j.state.directionalShadowMap,He.directionalShadowMatrix.value=j.state.directionalShadowMatrix,He.spotShadowMap.value=j.state.spotShadowMap,He.spotLightMatrix.value=j.state.spotLightMatrix,He.spotLightMap.value=j.state.spotLightMap,He.pointShadowMap.value=j.state.pointShadowMap,He.pointShadowMatrix.value=j.state.pointShadowMatrix),q.currentProgram=rt,q.uniformsList=null,rt}function sl(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=Zu.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Di(R,X){const ie=Ze.get(R);ie.outputColorSpace=X.outputColorSpace,ie.batching=X.batching,ie.batchingColor=X.batchingColor,ie.instancing=X.instancing,ie.instancingColor=X.instancingColor,ie.instancingMorph=X.instancingMorph,ie.skinning=X.skinning,ie.morphTargets=X.morphTargets,ie.morphNormals=X.morphNormals,ie.morphColors=X.morphColors,ie.morphTargetsCount=X.morphTargetsCount,ie.numClippingPlanes=X.numClippingPlanes,ie.numIntersection=X.numClipIntersection,ie.vertexAlphas=X.vertexAlphas,ie.vertexTangents=X.vertexTangents,ie.toneMapping=X.toneMapping}function ol(R,X,ie,q,j){X.isScene!==!0&&(X=bt),at.resetTextureUnits();const Me=X.fog,be=q.isMeshStandardMaterial?X.environment:null,Oe=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Bo,Ne=(q.isMeshStandardMaterial?L:Wt).get(q.envMap||be),st=q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,rt=!!ie.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),He=!!ie.morphAttributes.position,ht=!!ie.morphAttributes.normal,ft=!!ie.morphAttributes.color;let zt=qr;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(zt=A.toneMapping);const Ut=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Pt=Ut!==void 0?Ut.length:0,Je=Ze.get(q),Lt=y.state.lights;if(de===!0&&(Te===!0||R!==C)){const vn=R===C&&q.id===D;Be.setState(q,R,vn)}let pt=!1;q.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Lt.state.version||Je.outputColorSpace!==Oe||j.isBatchedMesh&&Je.batching===!1||!j.isBatchedMesh&&Je.batching===!0||j.isBatchedMesh&&Je.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Je.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Je.instancing===!1||!j.isInstancedMesh&&Je.instancing===!0||j.isSkinnedMesh&&Je.skinning===!1||!j.isSkinnedMesh&&Je.skinning===!0||j.isInstancedMesh&&Je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Je.instancingMorph===!1&&j.morphTexture!==null||Je.envMap!==Ne||q.fog===!0&&Je.fog!==Me||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Be.numPlanes||Je.numIntersection!==Be.numIntersection)||Je.vertexAlphas!==st||Je.vertexTangents!==rt||Je.morphTargets!==He||Je.morphNormals!==ht||Je.morphColors!==ft||Je.toneMapping!==zt||Je.morphTargetsCount!==Pt)&&(pt=!0):(pt=!0,Je.__version=q.version);let ln=Je.currentProgram;pt===!0&&(ln=Fs(q,X,j));let _r=!1,bn=!1,$i=!1;const Nt=ln.getUniforms(),Mn=Je.uniforms;if(Ye.useProgram(ln.program)&&(_r=!0,bn=!0,$i=!0),q.id!==D&&(D=q.id,bn=!0),_r||C!==R){Ye.buffers.depth.getReversed()?(ye.copy(R.projectionMatrix),$R(ye),KR(ye),Nt.setValue(z,"projectionMatrix",ye)):Nt.setValue(z,"projectionMatrix",R.projectionMatrix),Nt.setValue(z,"viewMatrix",R.matrixWorldInverse);const cn=Nt.map.cameraPosition;cn!==void 0&&cn.setValue(z,Qe.setFromMatrixPosition(R.matrixWorld)),Rt.logarithmicDepthBuffer&&Nt.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Nt.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,bn=!0,$i=!0)}if(j.isSkinnedMesh){Nt.setOptional(z,j,"bindMatrix"),Nt.setOptional(z,j,"bindMatrixInverse");const vn=j.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Nt.setValue(z,"boneTexture",vn.boneTexture,at))}j.isBatchedMesh&&(Nt.setOptional(z,j,"batchingTexture"),Nt.setValue(z,"batchingTexture",j._matricesTexture,at),Nt.setOptional(z,j,"batchingIdTexture"),Nt.setValue(z,"batchingIdTexture",j._indirectTexture,at),Nt.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&Nt.setValue(z,"batchingColorTexture",j._colorsTexture,at));const un=ie.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Ue.update(j,ie,ln),(bn||Je.receiveShadow!==j.receiveShadow)&&(Je.receiveShadow=j.receiveShadow,Nt.setValue(z,"receiveShadow",j.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Mn.envMap.value=Ne,Mn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&X.environment!==null&&(Mn.envMapIntensity.value=X.environmentIntensity),bn&&(Nt.setValue(z,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&al(Mn,$i),Me&&q.fog===!0&&ue.refreshFogUniforms(Mn,Me),ue.refreshMaterialUniforms(Mn,q,N,Q,y.state.transmissionRenderTarget[R.id]),Zu.upload(z,sl(Je),Mn,at)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Zu.upload(z,sl(Je),Mn,at),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Nt.setValue(z,"center",j.center),Nt.setValue(z,"modelViewMatrix",j.modelViewMatrix),Nt.setValue(z,"normalMatrix",j.normalMatrix),Nt.setValue(z,"modelMatrix",j.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const vn=q.uniformsGroups;for(let cn=0,Et=vn.length;cn<Et;cn++){const Li=vn[cn];G.update(Li,ln),G.bind(Li,ln)}}return ln}function al(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Tc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,X,ie){const q=Ze.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ze.get(R.texture).__webglTexture=X,Ze.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ie,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){const ie=Ze.get(R);ie.__webglFramebuffer=X,ie.__useDefaultFramebuffer=X===void 0};const ll=z.createFramebuffer();this.setRenderTarget=function(R,X=0,ie=0){V=R,O=X,U=ie;let q=!0,j=null,Me=!1,be=!1;if(R){const Ne=Ze.get(R);if(Ne.__useDefaultFramebuffer!==void 0)Ye.bindFramebuffer(z.FRAMEBUFFER,null),q=!1;else if(Ne.__webglFramebuffer===void 0)at.setupRenderTarget(R);else if(Ne.__hasExternalTextures)at.rebindTextures(R,Ze.get(R.texture).__webglTexture,Ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const He=R.depthTexture;if(Ne.__boundDepthTexture!==He){if(He!==null&&Ze.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(R)}}const st=R.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(be=!0);const rt=Ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(rt[X])?j=rt[X][ie]:j=rt[X],Me=!0):R.samples>0&&at.useMultisampledRTT(R)===!1?j=Ze.get(R).__webglMultisampledFramebuffer:Array.isArray(rt)?j=rt[ie]:j=rt,B.copy(R.viewport),oe.copy(R.scissor),K=R.scissorTest}else B.copy(F).multiplyScalar(N).floor(),oe.copy(ee).multiplyScalar(N).floor(),K=Re;if(ie!==0&&(j=ll),Ye.bindFramebuffer(z.FRAMEBUFFER,j)&&q&&Ye.drawBuffers(R,j),Ye.viewport(B),Ye.scissor(oe),Ye.setScissorTest(K),Me){const Ne=Ze.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ne.__webglTexture,ie)}else if(be){const Ne=Ze.get(R.texture),st=X;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.__webglTexture,ie,st)}else if(R!==null&&ie!==0){const Ne=Ze.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ne.__webglTexture,ie)}D=-1},this.readRenderTargetPixels=function(R,X,ie,q,j,Me,be,Oe=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Ne=Ne[be]),Ne){Ye.bindFramebuffer(z.FRAMEBUFFER,Ne);try{const st=R.textures[Oe],rt=st.format,He=st.type;if(!Rt.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-q&&ie>=0&&ie<=R.height-j&&(R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Oe),z.readPixels(X,ie,q,j,Ce.convert(rt),Ce.convert(He),Me))}finally{const st=V!==null?Ze.get(V).__webglFramebuffer:null;Ye.bindFramebuffer(z.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(R,X,ie,q,j,Me,be,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Ne=Ne[be]),Ne)if(X>=0&&X<=R.width-q&&ie>=0&&ie<=R.height-j){Ye.bindFramebuffer(z.FRAMEBUFFER,Ne);const st=R.textures[Oe],rt=st.format,He=st.type;if(!Rt.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ht),z.bufferData(z.PIXEL_PACK_BUFFER,Me.byteLength,z.STREAM_READ),R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Oe),z.readPixels(X,ie,q,j,Ce.convert(rt),Ce.convert(He),0);const ft=V!==null?Ze.get(V).__webglFramebuffer:null;Ye.bindFramebuffer(z.FRAMEBUFFER,ft);const zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await qR(z,zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ht),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Me),z.deleteBuffer(ht),z.deleteSync(zt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,ie=0){const q=Math.pow(2,-ie),j=Math.floor(R.image.width*q),Me=Math.floor(R.image.height*q),be=X!==null?X.x:0,Oe=X!==null?X.y:0;at.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,ie,0,0,be,Oe,j,Me),Ye.unbindTexture()};const ul=z.createFramebuffer(),cl=z.createFramebuffer();this.copyTextureToTexture=function(R,X,ie=null,q=null,j=0,Me=null){Me===null&&(j!==0?(bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=j,j=0):Me=0);let be,Oe,Ne,st,rt,He,ht,ft,zt;const Ut=R.isCompressedTexture?R.mipmaps[Me]:R.image;if(ie!==null)be=ie.max.x-ie.min.x,Oe=ie.max.y-ie.min.y,Ne=ie.isBox3?ie.max.z-ie.min.z:1,st=ie.min.x,rt=ie.min.y,He=ie.isBox3?ie.min.z:0;else{const un=Math.pow(2,-j);be=Math.floor(Ut.width*un),Oe=Math.floor(Ut.height*un),R.isDataArrayTexture?Ne=Ut.depth:R.isData3DTexture?Ne=Math.floor(Ut.depth*un):Ne=1,st=0,rt=0,He=0}q!==null?(ht=q.x,ft=q.y,zt=q.z):(ht=0,ft=0,zt=0);const Pt=Ce.convert(X.format),Je=Ce.convert(X.type);let Lt;X.isData3DTexture?(at.setTexture3D(X,0),Lt=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(at.setTexture2DArray(X,0),Lt=z.TEXTURE_2D_ARRAY):(at.setTexture2D(X,0),Lt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);const pt=z.getParameter(z.UNPACK_ROW_LENGTH),ln=z.getParameter(z.UNPACK_IMAGE_HEIGHT),_r=z.getParameter(z.UNPACK_SKIP_PIXELS),bn=z.getParameter(z.UNPACK_SKIP_ROWS),$i=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ut.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ut.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,st),z.pixelStorei(z.UNPACK_SKIP_ROWS,rt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,He);const Nt=R.isDataArrayTexture||R.isData3DTexture,Mn=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){const un=Ze.get(R),vn=Ze.get(X),cn=Ze.get(un.__renderTarget),Et=Ze.get(vn.__renderTarget);Ye.bindFramebuffer(z.READ_FRAMEBUFFER,cn.__webglFramebuffer),Ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Li=0;Li<Ne;Li++)Nt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ze.get(R).__webglTexture,j,He+Li),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ze.get(X).__webglTexture,Me,zt+Li)),z.blitFramebuffer(st,rt,be,Oe,ht,ft,be,Oe,z.DEPTH_BUFFER_BIT,z.NEAREST);Ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||Ze.has(R)){const un=Ze.get(R),vn=Ze.get(X);Ye.bindFramebuffer(z.READ_FRAMEBUFFER,ul),Ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,cl);for(let cn=0;cn<Ne;cn++)Nt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,un.__webglTexture,j,He+cn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,un.__webglTexture,j),Mn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vn.__webglTexture,Me,zt+cn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vn.__webglTexture,Me),j!==0?z.blitFramebuffer(st,rt,be,Oe,ht,ft,be,Oe,z.COLOR_BUFFER_BIT,z.NEAREST):Mn?z.copyTexSubImage3D(Lt,Me,ht,ft,zt+cn,st,rt,be,Oe):z.copyTexSubImage2D(Lt,Me,ht,ft,st,rt,be,Oe);Ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Mn?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Lt,Me,ht,ft,zt,be,Oe,Ne,Pt,Je,Ut.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(Lt,Me,ht,ft,zt,be,Oe,Ne,Pt,Ut.data):z.texSubImage3D(Lt,Me,ht,ft,zt,be,Oe,Ne,Pt,Je,Ut):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Me,ht,ft,be,Oe,Pt,Je,Ut.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Me,ht,ft,Ut.width,Ut.height,Pt,Ut.data):z.texSubImage2D(z.TEXTURE_2D,Me,ht,ft,be,Oe,Pt,Je,Ut);z.pixelStorei(z.UNPACK_ROW_LENGTH,pt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ln),z.pixelStorei(z.UNPACK_SKIP_PIXELS,_r),z.pixelStorei(z.UNPACK_SKIP_ROWS,bn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,$i),Me===0&&X.generateMipmaps&&z.generateMipmap(Lt),Ye.unbindTexture()},this.copyTextureToTexture3D=function(R,X,ie=null,q=null,j=0){return bo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,X,ie,q,j)},this.initRenderTarget=function(R){Ze.get(R).__webglFramebuffer===void 0&&at.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?at.setTextureCube(R,0):R.isData3DTexture?at.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?at.setTexture2DArray(R,0):at.setTexture2D(R,0),Ye.unbindTexture()},this.resetState=function(){O=0,U=0,V=null,Ye.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}const Gt=Math.PI,am=Va.clamp,Hi=(n,e,t)=>{const r=am((t-n)/(e-n),0,1);return r*r*(3-2*r)},ei=(n,e,t,r,o,a)=>Math.exp(-(((n-t)/o)**2)-((e-r)/a)**2),Wn=(n,e=.68)=>new AP({color:n,roughness:e}),PS="#e2a581",So=[[-1.35,.015,.04,.02],[-1.29,.32,.4,.07],[-1.12,.57,.63,.055],[-.85,.78,.76,.015],[-.48,.91,.84,.005],[-.1,1.015,.92,0],[.2,1.045,.96,-.02],[.62,1.03,.97,-.045],[.94,.97,.92,-.07],[1.22,.8,.79,-.09],[1.42,.51,.53,-.1],[1.54,.012,.02,-.1]];function bS(n){const e=So.length-1;let t=0;for(;t<e-1&&n>So[t+1][0];)t++;const r=So[t],o=So[t+1],a=So[Math.max(0,t-1)],u=So[Math.min(e,t+2)],c=o[0]-r[0],d=am((n-r[0])/c,0,1),h=d*d,p=h*d,g=v=>(2*p-3*h+1)*r[v]+(p-2*h+d)*c*(o[v]-a[v])/(o[0]-a[0])+(-2*p+3*h)*o[v]+(p-h)*c*(u[v]-r[v])/(u[0]-r[0]);return[g(1),g(2),g(3)]}function DS(n,e){const t=Math.abs(n);return .275*ei(n,e,0,.06,.137,.47)+.305*ei(n,e,0,-.195,.18,.157)+.164*ei(t,e,.154,-.25,.098,.09)-.045*ei(t,e,.126,-.273,.046,.029)-.1*ei(t,e,.426,.27,.32,.175)+.075*ei(t,e,.42,.52,.35,.155)+.085*ei(t,e,.59,-.12,.31,.23)+.083*ei(n,e,0,-.6,.5,.25)+.115*ei(n,e,0,-1.07,.4,.185)+.016*ei(t,e,.068,-.41,.035,.09)}function Ps(n,e){const[t,r,o]=bS(e),a=Math.sqrt(Math.max(0,1-(n/t)**2));return o+r*a**.79+DS(n,e)*Hi(.05,.55,a)}function LS(n,e){const[t,r,o]=bS(e),a=Math.cos(n),u=t*Math.sin(n);return[u,e,o+r*Math.sign(a)*Math.abs(a)**.79+DS(u,e)*Hi(.05,.55,a)]}function Ls(n,e,t,r){const o=[],a=[],u=[],c=[];for(let h=0;h<=e;h++)for(let p=0;p<=n;p++){const g=p/n,v=h/e,x=t(g,v);if(o.push(...x),a.push(g,v),r){const M=r(x,g,v);u.push(M.r,M.g,M.b)}if(p<n&&h<e){const M=h*(n+1)+p,E=M+n+1;c.push(M,M+1,E,M+1,E+1,E)}}const d=new mr;return d.setIndex(c),d.setAttribute("position",new ii(o,3)),d.setAttribute("uv",new ii(a,2)),r&&d.setAttribute("color",new ii(u,3)),d.computeVertexNormals(),d}function ku(n,e,t,r){const o=new gn(new sm(1,36,24),e);return o.position.set(...t),o.scale.set(...r),n.add(o),o}function Qu(n,e,t,r,o,a=.012){const u=Ls(64,14,(c,d)=>{const[h,p]=t(c),g=Math.sin(Gt*d),v=p+(2*d-1)*r(c);return[h,v,Ps(h,v)+a+o*g*(.26+.74*Math.sin(Gt*c))]});e.side=Vi,n.add(new gn(u,e))}const vI=new yt(PS),_I=new yt("#d98f78"),yI=new yt("#352921");function xI(n,e){const[t,r]=n,o=Math.abs(t),a=(e-.5)*2*Gt,u=Math.cos(a),c=vI.clone().lerp(_I,.48*ei(o,r,.65,-.085,.24,.21)+.28*ei(t,r,0,-.21,.16,.12)),d=-.91+.7*o**1.9+.53*Hi(.87,1,o),h=Hi(-.046,.053,d-r),p=(1-Hi(.72,1.06,(t/.102)**2+((r+.825)/.064)**2+.52*(r+.825)/.064))*.95,g=.49*ei(t,r,0,-1.035,.3,.19),v=am(Math.max(h,g,p),0,1)*Hi(-.68,.12,u),x=.5+.5*Math.sin(146*t+10*Math.sin(21*r))*Math.sin(177*r+5*Math.sin(37*t));return c.lerp(yI,v*(.895+.085*x))}function SI(n){const e=Math.abs(n),t=Math.cos(n);return-.15+.98*Hi(-.1,.74,t)-.032*Math.cos(n*4+.5)-.2*Math.exp(-(((e-1.13)/.14)**2))+.055*Math.sin(2.5*n)*Hi(0,.7,t)}function MI(n){const e=Wn("#30251f",.7);e.vertexColors=!0;const t=Ls(240,86,(r,o)=>{const a=(r-.5)*2*Gt,u=SI(a),c=u+(1.538-u)*Math.sin(o*Gt/2),[d,,h]=LS(a,c),p=a+o*.93+.18*Math.sin(o*Gt),g=(.5+.5*Math.cos(31*p+1.3*Math.sin(p*3)))**2,v=Math.sin(Gt*o)**.65,x=Hi(-.38,.75,Math.cos(a)),M=.019*Hi(0,.04,o)+v*(.034+.02*g);return[d*(1+M)-.09*o*o,c+.085*o+.075*x*v+.012*g*v,h+(h+.12)*M]},(r,o,a)=>{const u=(o-.5)*2*Gt,c=u+a*.93+.18*Math.sin(a*Gt),d=.71+.29*(.5+.5*Math.cos(31*c+1.3*Math.sin(c*3)));return new yt(d,d,d)});n.add(new gn(t,e))}function oy(n,e){const t=e*.414,r=.225,o=Ps(t,r),a=new hr;a.position.set(t,r,o),n.add(a);const u=new St,c=Wn("#ffefdf",.31);c.onBeforeCompile=x=>{x.uniforms.gaze={value:u},x.vertexShader=`varying vec2 eyePoint;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 eyePoint=position.xy;`),x.fragmentShader=`varying vec2 eyePoint;uniform vec2 gaze;
`+x.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 p=eyePoint-gaze;float r=length(p);float a=atan(p.y,p.x);
      float spokes=.5+.5*sin(43.*a+31.*r)*sin(17.*a);
      vec3 iris=mix(vec3(.105,.044,.019),vec3(.33,.14,.048),spokes*(1.-smoothstep(.065,.122,r))+.22);
      iris=mix(iris,vec3(.032,.021,.017),smoothstep(.091,.117,r));
      vec3 pigment=mix(iris,vec3(.009,.007,.006),1.-smoothstep(.053,.060,r));
      diffuseColor.rgb=mix(diffuseColor.rgb,pigment,1.-smoothstep(.122,.128,r));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),.94*(1.-smoothstep(.012,.023,length(p-vec2(-.038,.052)))));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9),.73*(1.-smoothstep(.004,.011,length(p-vec2(.034,-.034)))));
    `)};function d(x){const M=(x-.5)*.558,E=Math.sin(Gt*x)**.74,S=e*M*.1;return{x:M,arc:E,high:S+.137*E,low:S-.093*E}}const h=Ls(70,24,(x,M)=>{const{x:E,arc:S,high:y,low:b}=d(x),P=b+(y-b)*M;return[E,P,Ps(t+E,r+P)-o+.018+.076*S*Math.sin(Gt*M)]});a.add(new gn(h,c));const p=Wn("#52382c");for(const x of[!0,!1]){const M=Ls(68,14,(E,S)=>{const{x:y,arc:b,high:P,low:A}=d(E),k=x?P:A,O=x?S:1-S,U=k+(x?1:-1)*O*b*(x?.079:.054),V=.016*Math.sin(Gt*O)*b+.02*(1-O);return[t+y,r+U,Ps(t+y,r+U)+V+.001]});n.add(new gn(M,Wn(x?"#dca07e":"#dfa07f")))}const g=Ls(70,8,(x,M)=>{const{x:E,high:S,arc:y}=d(x),b=S+(M-.5)*.02*y;return[E,b,Ps(t+E,r+b)-o+.022+.007*Math.sin(Gt*M)]});a.add(new gn(g,p));const v=new hr;return n.add(v),Qu(v,p,x=>{const{x:M}=d(x);return[t+M,r+.01+e*M*.1]},x=>.016*Math.sin(Gt*x),.012,.035),v.visible=!1,{group:a,gaze:u,movingLid:v}}function EI(){const n=new hr,e=Wn("#ffffff",.65);e.vertexColors=!0,n.add(new gn(Ls(208,150,(v,x)=>LS((v-.5)*2*Gt,-1.35+2.89*x),xI),e));const t=Wn(PS),r=Wn("#c98266"),o=Wn("#392b22",.72);MI(n);for(const v of[-1,1]){const x=new hr;x.position.set(v*1.008,-.035,-.02),x.rotation.z=-v*.17,n.add(x),ku(x,t,[v*.022,0,0],[.184,.29,.143]),ku(x,r,[v*.055,.022,.11],[.089,.165,.037]),ku(x,t,[v*.015,-.047,.145],[.052,.083,.026]),Qu(n,o,M=>[v*(.118+.63*M),.502+.121*Math.sin(Gt*(M*.93))+.004*M],M=>.064*Math.sin(Gt*M)**.51*(1.22-.56*M),.047,.026),Qu(n,o,M=>[v*(.006+.421*M),-.451+.036*Math.sin(Gt*M)-.09*M*M],M=>.052*Math.sin(Gt*M)**.44*(1.22-.44*M),.022,.008),Qu(n,Wn("#925d4b"),M=>[v*(.098+.09*M),-.282+.014*Math.sin(Gt*M)],M=>.012*Math.sin(Gt*M),.001,.003)}const a=[oy(n,-1),oy(n,1)],u=new hr;n.add(u);const c=v=>-.601+.079*(2*v-1)**2,d=v=>Math.sin(Gt*v)**.8;function h(v,x,M,E,S){const y=Ls(72,12,(b,P)=>{const A=(b-.5)*.764,k=Va.lerp(x(b),M(b),P);return[A,k,Ps(A,k)+E+S*Math.sin(P*Gt)*d(b)]});u.add(new gn(y,v))}const p=v=>c(v)+.026*d(v),g=v=>c(v)-.076*d(v);return h(Wn("#713b36"),g,p,.019,.005),h(Wn("#fff3e4",.4),v=>p(v)-.048*d(v),p,.028,.005),h(Wn("#bf7867"),p,v=>p(v)+(.027+.012*Math.sin(2*Gt*v)**2)*d(v),.02,.027),h(Wn("#d78877"),v=>g(v)-.055*d(v),g,.02,.038),ku(n,Wn("#78513e"),[-.666,-.106,Ps(-.666,-.106)+.006],[.019,.017,.009]),{head:n,eyes:a}}function TI(){const n=Ve.useRef(null),[e,t]=Ve.useState(!1);return Ve.useEffect(()=>{const r=n.current;if(!r)return;const o=matchMedia("(prefers-reduced-motion: reduce)");let a;try{a=new gI({canvas:r,antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{t(!0);return}a.setPixelRatio(Math.min(devicePixelRatio,1.65)),a.setClearColor(0,0),a.outputColorSpace=ti;const u=new MP,c=new fi(30,1,.1,24);c.position.set(0,.065,6.5),c.lookAt(0,.065,0),u.add(new PP(16774119,15977661,1.62));function d(Q,N,re){const te=new LP(Q,N);te.position.set(...re),u.add(te)}d(16773341,2.05,[-3,4,5]),d(14477055,.69,[4,1,3]),d(16768684,2.3,[2,3,-4]);const{head:h,eyes:p}=EI();u.add(h);const g=new St,v=new St;let x=-.16,M=0,E=0,S=0,y=!1,b=!1,P=-10,A=0,k=!0,O=0,U=performance.now()/1e3+2.8;h.rotation.y=x;function V(){if(!r)return;const{width:Q,height:N}=r.getBoundingClientRect();!Q||!N||(a.setSize(r.clientWidth,r.clientHeight,!1),c.aspect=Q/N,c.updateProjectionMatrix())}function D(Q){if(!r||!k)return;if(y&&r.hasPointerCapture(Q.pointerId)){const re=Q.clientX-v.x,te=Q.clientY-v.y;b||(b=Math.abs(re)+Math.abs(te)>5),x=E+re*.009,M=Va.clamp(S+te*.005,-.5,.5)}const N=r.getBoundingClientRect();g.set(Va.clamp((Q.clientX-N.left-N.width*.5)/(N.width*.7),-1,1),Va.clamp((N.top+N.height*.5-Q.clientY)/(N.height*.72),-1,1))}function C(Q){!r||Q.button!==0||y||(y=!0,b=!1,v.set(Q.clientX,Q.clientY),E=x,S=M,r.setPointerCapture(Q.pointerId))}function B(Q){!y||!(r!=null&&r.hasPointerCapture(Q.pointerId))||(!b&&Q.type==="pointerup"&&(P=performance.now()/1e3),y=!1,r.releasePointerCapture(Q.pointerId))}function oe(Q){switch(Q.key){case"ArrowLeft":x-=.22;break;case"ArrowRight":x+=.22;break;case"Home":M=0,x=-.16;break;case" ":case"Enter":P=performance.now()/1e3;break;default:return}Q.preventDefault()}function K(Q){if(A=0,document.hidden||!k)return;const N=Q/1e3,re=Math.min(.06,(Q-O)/1e3);O=Q;const te=o.matches?1:1-Math.exp(-re*12);h.rotation.y+=(x+(o.matches?0:g.x*.17)-h.rotation.y)*te,h.rotation.x+=(M-(o.matches?0:g.y*.085)-h.rotation.x)*te,h.rotation.z=o.matches?0:.018*Math.sin(N*.83),h.position.y=o.matches?0:.022*Math.sin(N*1.2),N>U+.24&&(U=N+3+Math.random()*2.6);const F=(ee,Re)=>ee>=0&&ee<Re?Math.sin(ee/Re*Math.PI)**1.18:0;for(let ee=0;ee<p.length;ee++){const Re=p[ee],J=Math.max(o.matches?0:F(N-U,.22),ee===1?F(N-P,.5):0);Re.group.scale.y=1-.96*J,Re.movingLid.visible=J>.89,Re.gaze.x+=(g.x*.052-Re.gaze.x)*te,Re.gaze.y+=(g.y*.029-Re.gaze.y)*te}a.render(u,c),A=requestAnimationFrame(K)}function le(){A&&cancelAnimationFrame(A),A=0,!(!k||document.hidden)&&(O=performance.now(),A=requestAnimationFrame(K))}const ce=new IntersectionObserver(([Q])=>{k=Q.isIntersecting,le()}),ae=new ResizeObserver(V);return ae.observe(r),V(),ce.observe(r),window.addEventListener("pointermove",D,{passive:!0}),r.addEventListener("pointerdown",C),r.addEventListener("pointerup",B),r.addEventListener("pointercancel",B),r.addEventListener("keydown",oe),document.addEventListener("visibilitychange",le),le(),()=>{cancelAnimationFrame(A),ce.disconnect(),ae.disconnect(),window.removeEventListener("pointermove",D),r.removeEventListener("pointerdown",C),r.removeEventListener("pointerup",B),r.removeEventListener("pointercancel",B),r.removeEventListener("keydown",oe),document.removeEventListener("visibilitychange",le);const Q=new Set;h.traverse(N=>{if(N instanceof gn){N.geometry.dispose();for(const re of[N.material].flat())Q.add(re)}}),Q.forEach(N=>N.dispose()),a.dispose()}},[]),Fe.jsxs("figure",{className:"live-head",children:[e?Fe.jsx("p",{className:"head-unavailable",children:"3D portreyi görmek için WebGL destekleyen bir tarayıcı kullan."}):Fe.jsx("canvas",{ref:n,tabIndex:0,"aria-label":"Burak Öksüz’ün üç boyutlu avatarı. Ok tuşlarıyla döndür, Enter ile göz kırptır, Home ile öne döndür."}),!e&&Fe.jsxs("figcaption",{children:["Sürükle ve döndür ",Fe.jsx("span",{"aria-hidden":"true",children:"·"})," Dokun, göz kırpsın"]})]})}const IS="https://burak-oksuz-arsiv.belovedzinnia8.chatgpt.site/",eh=[["context-window","context"],["token","token"],["7-claude-skilli","skill"],["50-claude-animasyonu","animasyon"],["yapay-zeka-rolleri","rol"],["30-claude-eklentisi","eklenti"]];function US(){return Fe.jsxs("div",{className:"socials",children:[Fe.jsx("a",{href:"https://www.instagram.com/burakoksuz.ai/",target:"_blank",rel:"noopener noreferrer","aria-label":"Burak Öksüz Instagram profili",children:Fe.jsx(GC,{size:19})}),Fe.jsx("a",{href:"https://www.tiktok.com/@burakoksuz.ai",target:"_blank",rel:"noopener noreferrer","aria-label":"Burak Öksüz TikTok profili",children:Fe.jsx("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:Fe.jsx("path",{fill:"currentColor",d:"M16.6 1c.4 3.1 2.3 5.1 5.4 5.4v3.8a10.1 10.1 0 0 1-5.4-1.8v7.8a7 7 0 1 1-6.1-6.9v4a3.1 3.1 0 1 0 2.2 3V1z"})})})]})}function wI(){const n=Ve.useRef(null),{scrollYProgress:e}=UC({target:n,offset:["start start","end start"]}),t=Zx(e,[0,1],[1,1.12]),r=kC();return Fe.jsxs("section",{ref:n,className:"hero",id:"bas",children:[Fe.jsxs("header",{children:[Fe.jsxs("a",{className:"wordmark",href:"#bas",children:[Fe.jsx("span",{className:"monogram",children:"BÖ"}),"Burak Öksüz"]}),Fe.jsxs("nav",{"aria-label":"Ana menü",children:[Fe.jsx("a",{href:"#kesitler",children:"Videolar"}),Fe.jsx("a",{href:"#projects",children:"Arşiv"})]}),Fe.jsx(US,{})]}),Fe.jsxs("div",{className:"spread",children:[Fe.jsxs("div",{className:"intro",children:[Fe.jsxs("h1",{lang:"en",children:["Hi I'm ",Fe.jsx("em",{children:"Burak"})]}),Fe.jsx("p",{children:"Yapay zekâyla denediklerimi, kullandığım promptları ve üretirken aldığım notları burada paylaşıyorum."}),Fe.jsxs("a",{className:"primary",href:"#projects",children:["Arşivi keşfet ",Fe.jsx(Yp,{size:21})]})]}),Fe.jsx(fC.div,{className:"portrait-scene",style:{scale:r?1:t},children:Fe.jsx(TI,{})})]}),Fe.jsxs("div",{className:"hero-foot",children:[Fe.jsxs("a",{href:"#kesitler",children:[Fe.jsx(zC,{size:17})," Video kesitlerine in"]}),Fe.jsx("span",{children:"@burakoksuz.ai"})]})]})}function AI({file:n,active:e}){const t=Ve.useRef(null);return Ve.useEffect(()=>{const r=t.current;if(!(!r||!e))return r.currentTime=0,r.play().catch(()=>{}),()=>r.pause()},[e]),Fe.jsx("video",{ref:t,muted:!0,playsInline:!0,loop:!0,preload:"none",src:e?"/video/"+n+".mp4":void 0,"aria-hidden":"true"})}function CI(){var a;const[n,e]=Ve.useState(null),[t,r]=Ve.useState(null);function o(u){e(u),r(u)}return Fe.jsxs("section",{className:"videos section",id:"kesitler",children:[Fe.jsx("h2",{children:"Video kesitleri"}),Fe.jsx("div",{className:"deck",role:"group","aria-label":"Video önizlemeleri",onPointerLeave:()=>e(null),onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||e(null)},children:eh.map(([u,c],d)=>{const h=fc.find(p=>p.slug===u);return Fe.jsxs("button",{className:n===d?"reel active":"reel","aria-label":h.title+" önizlemesi","aria-pressed":n===d,onFocus:()=>o(d),onPointerEnter:p=>{p.pointerType==="mouse"&&o(d)},onClick:()=>o(d),children:[Fe.jsx("img",{loading:"lazy",src:"/kapaklar/"+u+".jpg",alt:""}),Fe.jsx(AI,{file:c,active:n===d})]},u)})}),Fe.jsx("div",{className:"reel-info","aria-live":"polite",children:t===null?"Bir kesit seç.":Fe.jsxs("a",{href:IS+"icerik/"+eh[t][0]+"/index.html",children:[(a=fc.find(u=>u.slug===eh[t][0]))==null?void 0:a.title," ",Fe.jsx(Yp,{size:16})]})})]})}function RI(){return Fe.jsxs("section",{id:"projects",className:"library section",children:[Fe.jsxs("div",{className:"library-head",children:[Fe.jsx("h2",{children:"İçerik arşivi"}),Fe.jsxs("span",{children:[fc.length," içerik"]})]}),Fe.jsx("div",{className:"rows",children:fc.map(n=>Fe.jsxs("a",{href:IS+n.url,className:"entry",children:[Fe.jsx("img",{src:"/kapaklar/"+n.slug+".jpg",loading:"lazy",alt:""}),Fe.jsxs("div",{children:[Fe.jsx("small",{children:n.kind}),Fe.jsx("h3",{children:n.title})]}),Fe.jsx("span",{children:n.info}),Fe.jsx(Yp,{size:24})]},n.slug))})]})}function PI(){return Ve.useEffect(()=>{var t;const e={"#services":"projects","#about":"bas","#contact":"iletisim"}[window.location.hash];e&&history.replaceState(null,"","#"+e),location.hash&&((t=document.getElementById(location.hash.slice(1)))==null||t.scrollIntoView())},[]),Fe.jsxs("main",{children:[Fe.jsx(wI,{}),Fe.jsx(CI,{}),Fe.jsx(RI,{}),Fe.jsxs("footer",{id:"iletisim",children:[Fe.jsx("strong",{children:"Burak Öksüz"}),Fe.jsx(US,{}),Fe.jsxs("a",{href:"#bas",children:["Başa dön ",Fe.jsx(HC,{size:16})]})]})]})}SE.createRoot(document.getElementById("root")).render(Fe.jsx(PI,{}));
