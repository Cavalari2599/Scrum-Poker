const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/SessionView-XiKDe7yl.js","assets/SessionView-DbxUx1eA.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();/**
* @vue/shared v3.5.38
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Fo(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const le={},Fn=[],At=()=>{},Lc=()=>!1,zi=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Yi=t=>t.startsWith("onUpdate:"),Me=Object.assign,Bo=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},Wf=Object.prototype.hasOwnProperty,ne=(t,e)=>Wf.call(t,e),W=Array.isArray,Bn=t=>Zs(t)==="[object Map]",Qi=t=>Zs(t)==="[object Set]",Wl=t=>Zs(t)==="[object Date]",j=t=>typeof t=="function",Ee=t=>typeof t=="string",dt=t=>typeof t=="symbol",se=t=>t!==null&&typeof t=="object",Fc=t=>(se(t)||j(t))&&j(t.then)&&j(t.catch),Bc=Object.prototype.toString,Zs=t=>Bc.call(t),Vf=t=>Zs(t).slice(8,-1),Hc=t=>Zs(t)==="[object Object]",Ho=t=>Ee(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,Cs=Fo(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ji=t=>{const e=Object.create(null);return(n=>e[n]||(e[n]=t(n)))},jf=/-\w/g,Ke=Ji(t=>t.replace(jf,e=>e.slice(1).toUpperCase())),Gf=/\B([A-Z])/g,un=Ji(t=>t.replace(Gf,"-$1").toLowerCase()),Xi=Ji(t=>t.charAt(0).toUpperCase()+t.slice(1)),wr=Ji(t=>t?`on${Xi(t)}`:""),Tt=(t,e)=>!Object.is(t,e),_i=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},Uc=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},Zi=t=>{const e=parseFloat(t);return isNaN(e)?t:e};let Vl;const er=()=>Vl||(Vl=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Uo(t){if(W(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],i=Ee(s)?zf(s):Uo(s);if(i)for(const r in i)e[r]=i[r]}return e}else if(Ee(t)||se(t))return t}const $f=/;(?![^(]*\))/g,Kf=/:([^]+)/,qf=/\/\*[^]*?\*\//g;function zf(t){const e={};return t.replace(qf,"").split($f).forEach(n=>{if(n){const s=n.split(Kf);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function Wo(t){let e="";if(Ee(t))e=t;else if(W(t))for(let n=0;n<t.length;n++){const s=Wo(t[n]);s&&(e+=s+" ")}else if(se(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Yf="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Qf=Fo(Yf);function Wc(t){return!!t||t===""}function Jf(t,e){if(t.length!==e.length)return!1;let n=!0;for(let s=0;n&&s<t.length;s++)n=ei(t[s],e[s]);return n}function ei(t,e){if(t===e)return!0;let n=Wl(t),s=Wl(e);if(n||s)return n&&s?t.getTime()===e.getTime():!1;if(n=dt(t),s=dt(e),n||s)return t===e;if(n=W(t),s=W(e),n||s)return n&&s?Jf(t,e):!1;if(n=se(t),s=se(e),n||s){if(!n||!s)return!1;const i=Object.keys(t).length,r=Object.keys(e).length;if(i!==r)return!1;for(const o in t){const l=t.hasOwnProperty(o),a=e.hasOwnProperty(o);if(l&&!a||!l&&a||!ei(t[o],e[o]))return!1}}return String(t)===String(e)}function Xf(t,e){return t.findIndex(n=>ei(n,e))}const Vc=t=>!!(t&&t.__v_isRef===!0),jc=t=>Ee(t)?t:t==null?"":W(t)||se(t)&&(t.toString===Bc||!j(t.toString))?Vc(t)?jc(t.value):JSON.stringify(t,Gc,2):String(t),Gc=(t,e)=>Vc(e)?Gc(t,e.value):Bn(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,i],r)=>(n[Sr(s,r)+" =>"]=i,n),{})}:Qi(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>Sr(n))}:dt(e)?Sr(e):se(e)&&!W(e)&&!Hc(e)?String(e):e,Sr=(t,e="")=>{var n;return dt(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.38
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let De;class Zf{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&De&&(De.active?(this.parent=De,this.index=(De.scopes||(De.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].pause();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].resume();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].resume()}}run(e){if(this._active){const n=De;try{return De=this,e()}finally{De=n}}}on(){++this._on===1&&(this.prevScope=De,De=this)}off(){if(this._on>0&&--this._on===0){if(De===this)De=this.prevScope;else{let e=De;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,s=this.scopes.length;n<s;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function ed(){return De}let ce;const Ir=new WeakSet;class $c{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,De&&(De.active?De.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ir.has(this)&&(Ir.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||qc(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,jl(this),zc(this);const e=ce,n=ht;ce=this,ht=!0;try{return this.fn()}finally{Yc(this),ce=e,ht=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Go(e);this.deps=this.depsTail=void 0,jl(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ir.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Jr(this)&&this.run()}get dirty(){return Jr(this)}}let Kc=0,Es,bs;function qc(t,e=!1){if(t.flags|=8,e){t.next=bs,bs=t;return}t.next=Es,Es=t}function Vo(){Kc++}function jo(){if(--Kc>0)return;if(bs){let e=bs;for(bs=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;Es;){let e=Es;for(Es=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function zc(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Yc(t){let e,n=t.depsTail,s=n;for(;s;){const i=s.prevDep;s.version===-1?(s===n&&(n=i),Go(s),td(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=i}t.deps=e,t.depsTail=n}function Jr(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Qc(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function Qc(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===ks)||(t.globalVersion=ks,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!Jr(t))))return;t.flags|=2;const e=t.dep,n=ce,s=ht;ce=t,ht=!0;try{zc(t);const i=t.fn(t._value);(e.version===0||Tt(i,t._value))&&(t.flags|=128,t._value=i,e.version++)}catch(i){throw e.version++,i}finally{ce=n,ht=s,Yc(t),t.flags&=-3}}function Go(t,e=!1){const{dep:n,prevSub:s,nextSub:i}=t;if(s&&(s.nextSub=i,t.prevSub=void 0),i&&(i.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)Go(r,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function td(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let ht=!0;const Jc=[];function Wt(){Jc.push(ht),ht=!1}function Vt(){const t=Jc.pop();ht=t===void 0?!0:t}function jl(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=ce;ce=void 0;try{e()}finally{ce=n}}}let ks=0;class nd{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class $o{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!ce||!ht||ce===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==ce)n=this.activeLink=new nd(ce,this),ce.deps?(n.prevDep=ce.depsTail,ce.depsTail.nextDep=n,ce.depsTail=n):ce.deps=ce.depsTail=n,Xc(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=ce.depsTail,n.nextDep=void 0,ce.depsTail.nextDep=n,ce.depsTail=n,ce.deps===n&&(ce.deps=s)}return n}trigger(e){this.version++,ks++,this.notify(e)}notify(e){Vo();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{jo()}}}function Xc(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)Xc(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const Xr=new WeakMap,wn=Symbol(""),Zr=Symbol(""),Ms=Symbol("");function Le(t,e,n){if(ht&&ce){let s=Xr.get(t);s||Xr.set(t,s=new Map);let i=s.get(n);i||(s.set(n,i=new $o),i.map=s,i.key=n),i.track()}}function Lt(t,e,n,s,i,r){const o=Xr.get(t);if(!o){ks++;return}const l=a=>{a&&a.trigger()};if(Vo(),e==="clear")o.forEach(l);else{const a=W(t),c=a&&Ho(n);if(a&&n==="length"){const u=Number(s);o.forEach((h,f)=>{(f==="length"||f===Ms||!dt(f)&&f>=u)&&l(h)})}else switch((n!==void 0||o.has(void 0))&&l(o.get(n)),c&&l(o.get(Ms)),e){case"add":a?c&&l(o.get("length")):(l(o.get(wn)),Bn(t)&&l(o.get(Zr)));break;case"delete":a||(l(o.get(wn)),Bn(t)&&l(o.get(Zr)));break;case"set":Bn(t)&&l(o.get(wn));break}}jo()}function xn(t){const e=te(t);return e===t?e:(Le(e,"iterate",Ms),it(t)?e:e.map(pt))}function tr(t){return Le(t=te(t),"iterate",Ms),t}function St(t,e){return jt(t)?Kn(Sn(t)?pt(e):e):pt(e)}const sd={__proto__:null,[Symbol.iterator](){return Tr(this,Symbol.iterator,t=>St(this,t))},concat(...t){return xn(this).concat(...t.map(e=>W(e)?xn(e):e))},entries(){return Tr(this,"entries",t=>(t[1]=St(this,t[1]),t))},every(t,e){return Ot(this,"every",t,e,void 0,arguments)},filter(t,e){return Ot(this,"filter",t,e,n=>n.map(s=>St(this,s)),arguments)},find(t,e){return Ot(this,"find",t,e,n=>St(this,n),arguments)},findIndex(t,e){return Ot(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return Ot(this,"findLast",t,e,n=>St(this,n),arguments)},findLastIndex(t,e){return Ot(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return Ot(this,"forEach",t,e,void 0,arguments)},includes(...t){return Rr(this,"includes",t)},indexOf(...t){return Rr(this,"indexOf",t)},join(t){return xn(this).join(t)},lastIndexOf(...t){return Rr(this,"lastIndexOf",t)},map(t,e){return Ot(this,"map",t,e,void 0,arguments)},pop(){return us(this,"pop")},push(...t){return us(this,"push",t)},reduce(t,...e){return Gl(this,"reduce",t,e)},reduceRight(t,...e){return Gl(this,"reduceRight",t,e)},shift(){return us(this,"shift")},some(t,e){return Ot(this,"some",t,e,void 0,arguments)},splice(...t){return us(this,"splice",t)},toReversed(){return xn(this).toReversed()},toSorted(t){return xn(this).toSorted(t)},toSpliced(...t){return xn(this).toSpliced(...t)},unshift(...t){return us(this,"unshift",t)},values(){return Tr(this,"values",t=>St(this,t))}};function Tr(t,e,n){const s=tr(t),i=s[e]();return s!==t&&!it(t)&&(i._next=i.next,i.next=()=>{const r=i._next();return r.done||(r.value=n(r.value)),r}),i}const id=Array.prototype;function Ot(t,e,n,s,i,r){const o=tr(t),l=o!==t&&!it(t),a=o[e];if(a!==id[e]){const h=a.apply(t,r);return l?pt(h):h}let c=n;o!==t&&(l?c=function(h,f){return n.call(this,St(t,h),f,t)}:n.length>2&&(c=function(h,f){return n.call(this,h,f,t)}));const u=a.call(o,c,s);return l&&i?i(u):u}function Gl(t,e,n,s){const i=tr(t),r=i!==t&&!it(t);let o=n,l=!1;i!==t&&(r?(l=s.length===0,o=function(c,u,h){return l&&(l=!1,c=St(t,c)),n.call(this,c,St(t,u),h,t)}):n.length>3&&(o=function(c,u,h){return n.call(this,c,u,h,t)}));const a=i[e](o,...s);return l?St(t,a):a}function Rr(t,e,n){const s=te(t);Le(s,"iterate",Ms);const i=s[e](...n);return(i===-1||i===!1)&&zo(n[0])?(n[0]=te(n[0]),s[e](...n)):i}function us(t,e,n=[]){Wt(),Vo();const s=te(t)[e].apply(t,n);return jo(),Vt(),s}const rd=Fo("__proto__,__v_isRef,__isVue"),Zc=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(dt));function od(t){dt(t)||(t=String(t));const e=te(this);return Le(e,"has",t),e.hasOwnProperty(t)}class eu{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const i=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return r;if(n==="__v_raw")return s===(i?r?gd:iu:r?su:nu).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const o=W(e);if(!i){let a;if(o&&(a=sd[n]))return a;if(n==="hasOwnProperty")return od}const l=Reflect.get(e,n,He(e)?e:s);if((dt(n)?Zc.has(n):rd(n))||(i||Le(e,"get",n),r))return l;if(He(l)){const a=o&&Ho(n)?l:l.value;return i&&se(a)?to(a):a}return se(l)?i?to(l):nr(l):l}}class tu extends eu{constructor(e=!1){super(!1,e)}set(e,n,s,i){let r=e[n];const o=W(e)&&Ho(n);if(!this._isShallow){const c=jt(r);if(!it(s)&&!jt(s)&&(r=te(r),s=te(s)),!o&&He(r)&&!He(s))return c||(r.value=s),!0}const l=o?Number(n)<e.length:ne(e,n),a=Reflect.set(e,n,s,He(e)?e:i);return e===te(i)&&(l?Tt(s,r)&&Lt(e,"set",n,s):Lt(e,"add",n,s)),a}deleteProperty(e,n){const s=ne(e,n);e[n];const i=Reflect.deleteProperty(e,n);return i&&s&&Lt(e,"delete",n,void 0),i}has(e,n){const s=Reflect.has(e,n);return(!dt(n)||!Zc.has(n))&&Le(e,"has",n),s}ownKeys(e){return Le(e,"iterate",W(e)?"length":wn),Reflect.ownKeys(e)}}class ld extends eu{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const ad=new tu,cd=new ld,ud=new tu(!0);const eo=t=>t,ui=t=>Reflect.getPrototypeOf(t);function hd(t,e,n){return function(...s){const i=this.__v_raw,r=te(i),o=Bn(r),l=t==="entries"||t===Symbol.iterator&&o,a=t==="keys"&&o,c=i[t](...s),u=n?eo:e?Kn:pt;return!e&&Le(r,"iterate",a?Zr:wn),Me(Object.create(c),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:l?[u(h[0]),u(h[1])]:u(h),done:f}}})}}function hi(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function fd(t,e){const n={get(i){const r=this.__v_raw,o=te(r),l=te(i);t||(Tt(i,l)&&Le(o,"get",i),Le(o,"get",l));const{has:a}=ui(o),c=e?eo:t?Kn:pt;if(a.call(o,i))return c(r.get(i));if(a.call(o,l))return c(r.get(l));r!==o&&r.get(i)},get size(){const i=this.__v_raw;return!t&&Le(te(i),"iterate",wn),i.size},has(i){const r=this.__v_raw,o=te(r),l=te(i);return t||(Tt(i,l)&&Le(o,"has",i),Le(o,"has",l)),i===l?r.has(i):r.has(i)||r.has(l)},forEach(i,r){const o=this,l=o.__v_raw,a=te(l),c=e?eo:t?Kn:pt;return!t&&Le(a,"iterate",wn),l.forEach((u,h)=>i.call(r,c(u),c(h),o))}};return Me(n,t?{add:hi("add"),set:hi("set"),delete:hi("delete"),clear:hi("clear")}:{add(i){const r=te(this),o=ui(r),l=te(i),a=!e&&!it(i)&&!jt(i)?l:i;return o.has.call(r,a)||Tt(i,a)&&o.has.call(r,i)||Tt(l,a)&&o.has.call(r,l)||(r.add(a),Lt(r,"add",a,a)),this},set(i,r){!e&&!it(r)&&!jt(r)&&(r=te(r));const o=te(this),{has:l,get:a}=ui(o);let c=l.call(o,i);c||(i=te(i),c=l.call(o,i));const u=a.call(o,i);return o.set(i,r),c?Tt(r,u)&&Lt(o,"set",i,r):Lt(o,"add",i,r),this},delete(i){const r=te(this),{has:o,get:l}=ui(r);let a=o.call(r,i);a||(i=te(i),a=o.call(r,i)),l&&l.call(r,i);const c=r.delete(i);return a&&Lt(r,"delete",i,void 0),c},clear(){const i=te(this),r=i.size!==0,o=i.clear();return r&&Lt(i,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=hd(i,t,e)}),n}function Ko(t,e){const n=fd(t,e);return(s,i,r)=>i==="__v_isReactive"?!t:i==="__v_isReadonly"?t:i==="__v_raw"?s:Reflect.get(ne(n,i)&&i in s?n:s,i,r)}const dd={get:Ko(!1,!1)},pd={get:Ko(!1,!0)},_d={get:Ko(!0,!1)};const nu=new WeakMap,su=new WeakMap,iu=new WeakMap,gd=new WeakMap;function md(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function nr(t){return jt(t)?t:qo(t,!1,ad,dd,nu)}function ru(t){return qo(t,!1,ud,pd,su)}function to(t){return qo(t,!0,cd,_d,iu)}function qo(t,e,n,s,i){if(!se(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const r=i.get(t);if(r)return r;const o=md(Vf(t));if(o===0)return t;const l=new Proxy(t,o===2?s:n);return i.set(t,l),l}function Sn(t){return jt(t)?Sn(t.__v_raw):!!(t&&t.__v_isReactive)}function jt(t){return!!(t&&t.__v_isReadonly)}function it(t){return!!(t&&t.__v_isShallow)}function zo(t){return t?!!t.__v_raw:!1}function te(t){const e=t&&t.__v_raw;return e?te(e):t}function yd(t){return!ne(t,"__v_skip")&&Object.isExtensible(t)&&Uc(t,"__v_skip",!0),t}const pt=t=>se(t)?nr(t):t,Kn=t=>se(t)?to(t):t;function He(t){return t?t.__v_isRef===!0:!1}function at(t){return ou(t,!1)}function vd(t){return ou(t,!0)}function ou(t,e){return He(t)?t:new Cd(t,e)}class Cd{constructor(e,n){this.dep=new $o,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:te(e),this._value=n?e:pt(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||it(e)||jt(e);e=s?e:te(e),Tt(e,n)&&(this._rawValue=e,this._value=s?e:pt(e),this.dep.trigger())}}function Ht(t){return He(t)?t.value:t}const Ed={get:(t,e,n)=>e==="__v_raw"?t:Ht(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const i=t[e];return He(i)&&!He(n)?(i.value=n,!0):Reflect.set(t,e,n,s)}};function lu(t){return Sn(t)?t:new Proxy(t,Ed)}class bd{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new $o(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=ks-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&ce!==this)return qc(this,!0),!0}get value(){const e=this.dep.track();return Qc(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function wd(t,e,n=!1){let s,i;return j(t)?s=t:(s=t.get,i=t.set),new bd(s,i,n)}const fi={},vi=new WeakMap;let gn;function Sd(t,e=!1,n=gn){if(n){let s=vi.get(n);s||vi.set(n,s=[]),s.push(t)}}function Id(t,e,n=le){const{immediate:s,deep:i,once:r,scheduler:o,augmentJob:l,call:a}=n,c=M=>i?M:it(M)||i===!1||i===0?Ft(M,1):Ft(M);let u,h,f,p,m=!1,E=!1;if(He(t)?(h=()=>t.value,m=it(t)):Sn(t)?(h=()=>c(t),m=!0):W(t)?(E=!0,m=t.some(M=>Sn(M)||it(M)),h=()=>t.map(M=>{if(He(M))return M.value;if(Sn(M))return c(M);if(j(M))return a?a(M,2):M()})):j(t)?e?h=a?()=>a(t,2):t:h=()=>{if(f){Wt();try{f()}finally{Vt()}}const M=gn;gn=u;try{return a?a(t,3,[p]):t(p)}finally{gn=M}}:h=At,e&&i){const M=h,X=i===!0?1/0:i;h=()=>Ft(M(),X)}const D=ed(),L=()=>{u.stop(),D&&D.active&&Bo(D.effects,u)};if(r&&e){const M=e;e=(...X)=>{const ye=M(...X);return L(),ye}}let R=E?new Array(t.length).fill(fi):fi;const k=M=>{if(!(!(u.flags&1)||!u.dirty&&!M))if(e){const X=u.run();if(M||i||m||(E?X.some((ye,fe)=>Tt(ye,R[fe])):Tt(X,R))){f&&f();const ye=gn;gn=u;try{const fe=[X,R===fi?void 0:E&&R[0]===fi?[]:R,p];R=X,a?a(e,3,fe):e(...fe)}finally{gn=ye}}}else u.run()};return l&&l(k),u=new $c(h),u.scheduler=o?()=>o(k,!1):k,p=M=>Sd(M,!1,u),f=u.onStop=()=>{const M=vi.get(u);if(M){if(a)a(M,4);else for(const X of M)X();vi.delete(u)}},e?s?k(!0):R=u.run():o?o(k.bind(null,!0),!0):u.run(),L.pause=u.pause.bind(u),L.resume=u.resume.bind(u),L.stop=L,L}function Ft(t,e=1/0,n){if(e<=0||!se(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,He(t))Ft(t.value,e,n);else if(W(t))for(let s=0;s<t.length;s++)Ft(t[s],e,n);else if(Qi(t)||Bn(t))t.forEach(s=>{Ft(s,e,n)});else if(Hc(t)){for(const s in t)Ft(t[s],e,n);for(const s of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,s)&&Ft(t[s],e,n)}return t}/**
* @vue/runtime-core v3.5.38
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ti(t,e,n,s){try{return s?t(...s):t()}catch(i){sr(i,e,n)}}function _t(t,e,n,s){if(j(t)){const i=ti(t,e,n,s);return i&&Fc(i)&&i.catch(r=>{sr(r,e,n)}),i}if(W(t)){const i=[];for(let r=0;r<t.length;r++)i.push(_t(t[r],e,n,s));return i}}function sr(t,e,n,s=!0){const i=e?e.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||le;if(e){let l=e.parent;const a=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const u=l.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](t,a,c)===!1)return}l=l.parent}if(r){Wt(),ti(r,null,10,[t,a,c]),Vt();return}}Td(t,n,i,s,o)}function Td(t,e,n,s=!0,i=!1){if(i)throw t;console.error(t)}const Ge=[];let wt=-1;const Hn=[];let Jt=null,Dn=0;const au=Promise.resolve();let Ci=null;function Yo(t){const e=Ci||au;return t?e.then(this?t.bind(this):t):e}function Rd(t){let e=wt+1,n=Ge.length;for(;e<n;){const s=e+n>>>1,i=Ge[s],r=Ls(i);r<t||r===t&&i.flags&2?e=s+1:n=s}return e}function Qo(t){if(!(t.flags&1)){const e=Ls(t),n=Ge[Ge.length-1];!n||!(t.flags&2)&&e>=Ls(n)?Ge.push(t):Ge.splice(Rd(e),0,t),t.flags|=1,cu()}}function cu(){Ci||(Ci=au.then(hu))}function Ad(t){W(t)?Hn.push(...t):Jt&&t.id===-1?Jt.splice(Dn+1,0,t):t.flags&1||(Hn.push(t),t.flags|=1),cu()}function $l(t,e,n=wt+1){for(;n<Ge.length;n++){const s=Ge[n];if(s&&s.flags&2){if(t&&s.id!==t.uid)continue;Ge.splice(n,1),n--,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function uu(t){if(Hn.length){const e=[...new Set(Hn)].sort((n,s)=>Ls(n)-Ls(s));if(Hn.length=0,Jt){Jt.push(...e);return}for(Jt=e,Dn=0;Dn<Jt.length;Dn++){const n=Jt[Dn];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Jt=null,Dn=0}}const Ls=t=>t.id==null?t.flags&2?-1:1/0:t.id;function hu(t){try{for(wt=0;wt<Ge.length;wt++){const e=Ge[wt];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ti(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;wt<Ge.length;wt++){const e=Ge[wt];e&&(e.flags&=-2)}wt=-1,Ge.length=0,uu(),Ci=null,(Ge.length||Hn.length)&&hu()}}let ke=null,fu=null;function Ei(t){const e=ke;return ke=t,fu=t&&t.type.__scopeId||null,e}function du(t,e=ke,n){if(!e||t._n)return t;const s=(...i)=>{s._d&&Si(-1);const r=Ei(e);let o;try{o=t(...i)}finally{Ei(r),s._d&&Si(1)}return o};return s._n=!0,s._c=!0,s._d=!0,s}function Kl(t,e){if(ke===null)return t;const n=lr(ke),s=t.dirs||(t.dirs=[]);for(let i=0;i<e.length;i++){let[r,o,l,a=le]=e[i];r&&(j(r)&&(r={mounted:r,updated:r}),r.deep&&Ft(o),s.push({dir:r,instance:n,value:o,oldValue:void 0,arg:l,modifiers:a}))}return t}function dn(t,e,n,s){const i=t.dirs,r=e&&e.dirs;for(let o=0;o<i.length;o++){const l=i[o];r&&(l.oldValue=r[o].value);let a=l.dir[s];a&&(Wt(),_t(a,n,8,[t.el,l,t,e]),Vt())}}function gi(t,e){if(Fe){let n=Fe.provides;const s=Fe.parent&&Fe.parent.provides;s===n&&(n=Fe.provides=Object.create(s)),n[t]=e}}function Nt(t,e,n=!1){const s=Np();if(s||Wn){let i=Wn?Wn._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(i&&t in i)return i[t];if(arguments.length>1)return n&&j(e)?e.call(s&&s.proxy):e}}const Nd=Symbol.for("v-scx"),xd=()=>Nt(Nd);function ws(t,e,n){return pu(t,e,n)}function pu(t,e,n=le){const{immediate:s,deep:i,flush:r,once:o}=n,l=Me({},n),a=e&&s||!e&&r!=="post";let c;if(Hs){if(r==="sync"){const p=xd();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!a){const p=()=>{};return p.stop=At,p.resume=At,p.pause=At,p}}const u=Fe;l.call=(p,m,E)=>_t(p,u,m,E);let h=!1;r==="post"?l.scheduler=p=>{Ye(p,u&&u.suspense)}:r!=="sync"&&(h=!0,l.scheduler=(p,m)=>{m?p():Qo(p)}),l.augmentJob=p=>{e&&(p.flags|=4),h&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};const f=Id(t,e,l);return Hs&&(c?c.push(f):a&&f()),f}function Pd(t,e,n){const s=this.proxy,i=Ee(t)?t.includes(".")?_u(s,t):()=>s[t]:t.bind(s,s);let r;j(e)?r=e:(r=e.handler,n=e);const o=ni(this),l=pu(i,r.bind(s),n);return o(),l}function _u(t,e){const n=e.split(".");return()=>{let s=t;for(let i=0;i<n.length&&s;i++)s=s[n[i]];return s}}const Od=Symbol("_vte"),Dd=t=>t.__isTeleport,Ar=Symbol("_leaveCb");function Jo(t,e){t.shapeFlag&6&&t.component?(t.transition=e,Jo(t.component.subTree,e)):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function gu(t,e){return j(t)?Me({name:t.name},e,{setup:t}):t}function mu(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function ql(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const bi=new WeakMap;function Ss(t,e,n,s,i=!1){if(W(t)){t.forEach((E,D)=>Ss(E,e&&(W(e)?e[D]:e),n,s,i));return}if(Un(s)&&!i){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Ss(t,e,n,s.component.subTree);return}const r=s.shapeFlag&4?lr(s.component):s.el,o=i?null:r,{i:l,r:a}=t,c=e&&e.r,u=l.refs===le?l.refs={}:l.refs,h=l.setupState,f=te(h),p=h===le?Lc:E=>ql(u,E)?!1:ne(f,E),m=(E,D)=>!(D&&ql(u,D));if(c!=null&&c!==a){if(zl(e),Ee(c))u[c]=null,p(c)&&(h[c]=null);else if(He(c)){const E=e;m(c,E.k)&&(c.value=null),E.k&&(u[E.k]=null)}}if(j(a))ti(a,l,12,[o,u]);else{const E=Ee(a),D=He(a);if(E||D){const L=()=>{if(t.f){const R=E?p(a)?h[a]:u[a]:m()||!t.k?a.value:u[t.k];if(i)W(R)&&Bo(R,r);else if(W(R))R.includes(r)||R.push(r);else if(E)u[a]=[r],p(a)&&(h[a]=u[a]);else{const k=[r];m(a,t.k)&&(a.value=k),t.k&&(u[t.k]=k)}}else E?(u[a]=o,p(a)&&(h[a]=o)):D&&(m(a,t.k)&&(a.value=o),t.k&&(u[t.k]=o))};if(o){const R=()=>{L(),bi.delete(t)};R.id=-1,bi.set(t,R),Ye(R,n)}else zl(t),L()}}}function zl(t){const e=bi.get(t);e&&(e.flags|=8,bi.delete(t))}er().requestIdleCallback;er().cancelIdleCallback;const Un=t=>!!t.type.__asyncLoader,yu=t=>t.type.__isKeepAlive;function kd(t,e){vu(t,"a",e)}function Md(t,e){vu(t,"da",e)}function vu(t,e,n=Fe){const s=t.__wdc||(t.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return t()});if(ir(e,s,n),n){let i=n.parent;for(;i&&i.parent;)yu(i.parent.vnode)&&Ld(s,e,n,i),i=i.parent}}function Ld(t,e,n,s){const i=ir(e,t,s,!0);Xo(()=>{Bo(s[e],i)},n)}function ir(t,e,n=Fe,s=!1){if(n){const i=n[t]||(n[t]=[]),r=e.__weh||(e.__weh=(...o)=>{Wt();const l=ni(n),a=_t(e,n,t,o);return l(),Vt(),a});return s?i.unshift(r):i.push(r),r}}const qt=t=>(e,n=Fe)=>{(!Hs||t==="sp")&&ir(t,(...s)=>e(...s),n)},Fd=qt("bm"),Bd=qt("m"),Hd=qt("bu"),Ud=qt("u"),Wd=qt("bum"),Xo=qt("um"),Vd=qt("sp"),jd=qt("rtg"),Gd=qt("rtc");function $d(t,e=Fe){ir("ec",t,e)}const Kd="components";function YE(t,e){return zd(Kd,t,!0,e)||t}const qd=Symbol.for("v-ndc");function zd(t,e,n=!0,s=!1){const i=ke||Fe;if(i){const r=i.type;{const l=kp(r,!1);if(l&&(l===e||l===Ke(e)||l===Xi(Ke(e))))return r}const o=Yl(i[t]||r[t],e)||Yl(i.appContext[t],e);return!o&&s?r:o}}function Yl(t,e){return t&&(t[e]||t[Ke(e)]||t[Xi(Ke(e))])}function QE(t,e,n,s){let i;const r=n,o=W(t);if(o||Ee(t)){const l=o&&Sn(t);let a=!1,c=!1;l&&(a=!it(t),c=jt(t),t=tr(t)),i=new Array(t.length);for(let u=0,h=t.length;u<h;u++)i[u]=e(a?c?Kn(pt(t[u])):pt(t[u]):t[u],u,void 0,r)}else if(typeof t=="number"){i=new Array(t);for(let l=0;l<t;l++)i[l]=e(l+1,l,void 0,r)}else if(se(t))if(t[Symbol.iterator])i=Array.from(t,(l,a)=>e(l,a,void 0,r));else{const l=Object.keys(t);i=new Array(l.length);for(let a=0,c=l.length;a<c;a++){const u=l[a];i[a]=e(t[u],u,a,r)}}else i=[];return i}function JE(t,e,n={},s,i){if(ke.ce||ke.parent&&Un(ke.parent)&&ke.parent.ce){const c=Object.keys(n).length>0;return n.name=e,qn(),lo(Xe,null,[Be("slot",n,s)],c?-2:64)}let r=t[e];r&&r._c&&(r._d=!1),qn();const o=r&&Cu(r(n)),l=n.key||o&&o.key,a=lo(Xe,{key:(l&&!dt(l)?l:`_${e}`)+(!o&&s?"_fb":"")},o||[],o&&t._===1?64:-2);return r&&r._c&&(r._d=!0),a}function Cu(t){return t.some(e=>Bs(e)?!(e.type===Gt||e.type===Xe&&!Cu(e.children)):!0)?t:null}const no=t=>t?Uu(t)?lr(t):no(t.parent):null,Is=Me(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>no(t.parent),$root:t=>no(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>bu(t),$forceUpdate:t=>t.f||(t.f=()=>{Qo(t.update)}),$nextTick:t=>t.n||(t.n=Yo.bind(t.proxy)),$watch:t=>Pd.bind(t)}),Nr=(t,e)=>t!==le&&!t.__isScriptSetup&&ne(t,e),Yd={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:i,props:r,accessCache:o,type:l,appContext:a}=t;if(e[0]!=="$"){const f=o[e];if(f!==void 0)switch(f){case 1:return s[e];case 2:return i[e];case 4:return n[e];case 3:return r[e]}else{if(Nr(s,e))return o[e]=1,s[e];if(i!==le&&ne(i,e))return o[e]=2,i[e];if(ne(r,e))return o[e]=3,r[e];if(n!==le&&ne(n,e))return o[e]=4,n[e];so&&(o[e]=0)}}const c=Is[e];let u,h;if(c)return e==="$attrs"&&Le(t.attrs,"get",""),c(t);if((u=l.__cssModules)&&(u=u[e]))return u;if(n!==le&&ne(n,e))return o[e]=4,n[e];if(h=a.config.globalProperties,ne(h,e))return h[e]},set({_:t},e,n){const{data:s,setupState:i,ctx:r}=t;return Nr(i,e)?(i[e]=n,!0):s!==le&&ne(s,e)?(s[e]=n,!0):ne(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(r[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:i,props:r,type:o}},l){let a;return!!(n[l]||t!==le&&l[0]!=="$"&&ne(t,l)||Nr(e,l)||ne(r,l)||ne(s,l)||ne(Is,l)||ne(i.config.globalProperties,l)||(a=o.__cssModules)&&a[l])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:ne(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function Ql(t){return W(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let so=!0;function Qd(t){const e=bu(t),n=t.proxy,s=t.ctx;so=!1,e.beforeCreate&&Jl(e.beforeCreate,t,"bc");const{data:i,computed:r,methods:o,watch:l,provide:a,inject:c,created:u,beforeMount:h,mounted:f,beforeUpdate:p,updated:m,activated:E,deactivated:D,beforeDestroy:L,beforeUnmount:R,destroyed:k,unmounted:M,render:X,renderTracked:ye,renderTriggered:fe,errorCaptured:et,serverPrefetch:mt,expose:tt,inheritAttrs:ot,components:Pt,directives:nt,filters:fn}=e;if(c&&Jd(c,s,null),o)for(const Z in o){const Q=o[Z];j(Q)&&(s[Z]=Q.bind(n))}if(i){const Z=i.call(n,n);se(Z)&&(t.data=nr(Z))}if(so=!0,r)for(const Z in r){const Q=r[Z],lt=j(Q)?Q.bind(n,n):j(Q.get)?Q.get.bind(n,n):At,yt=!j(Q)&&j(Q.set)?Q.set.bind(n):At,Ue=de({get:lt,set:yt});Object.defineProperty(s,Z,{enumerable:!0,configurable:!0,get:()=>Ue.value,set:N=>Ue.value=N})}if(l)for(const Z in l)Eu(l[Z],s,n,Z);if(a){const Z=j(a)?a.call(n):a;Reflect.ownKeys(Z).forEach(Q=>{gi(Q,Z[Q])})}u&&Jl(u,t,"c");function we(Z,Q){W(Q)?Q.forEach(lt=>Z(lt.bind(n))):Q&&Z(Q.bind(n))}if(we(Fd,h),we(Bd,f),we(Hd,p),we(Ud,m),we(kd,E),we(Md,D),we($d,et),we(Gd,ye),we(jd,fe),we(Wd,R),we(Xo,M),we(Vd,mt),W(tt))if(tt.length){const Z=t.exposed||(t.exposed={});tt.forEach(Q=>{Object.defineProperty(Z,Q,{get:()=>n[Q],set:lt=>n[Q]=lt,enumerable:!0})})}else t.exposed||(t.exposed={});X&&t.render===At&&(t.render=X),ot!=null&&(t.inheritAttrs=ot),Pt&&(t.components=Pt),nt&&(t.directives=nt),mt&&mu(t)}function Jd(t,e,n=At){W(t)&&(t=io(t));for(const s in t){const i=t[s];let r;se(i)?"default"in i?r=Nt(i.from||s,i.default,!0):r=Nt(i.from||s):r=Nt(i),He(r)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[s]=r}}function Jl(t,e,n){_t(W(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function Eu(t,e,n,s){let i=s.includes(".")?_u(n,s):()=>n[s];if(Ee(t)){const r=e[t];j(r)&&ws(i,r)}else if(j(t))ws(i,t.bind(n));else if(se(t))if(W(t))t.forEach(r=>Eu(r,e,n,s));else{const r=j(t.handler)?t.handler.bind(n):e[t.handler];j(r)&&ws(i,r,t)}}function bu(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:i,optionsCache:r,config:{optionMergeStrategies:o}}=t.appContext,l=r.get(e);let a;return l?a=l:!i.length&&!n&&!s?a=e:(a={},i.length&&i.forEach(c=>wi(a,c,o,!0)),wi(a,e,o)),se(e)&&r.set(e,a),a}function wi(t,e,n,s=!1){const{mixins:i,extends:r}=e;r&&wi(t,r,n,!0),i&&i.forEach(o=>wi(t,o,n,!0));for(const o in e)if(!(s&&o==="expose")){const l=Xd[o]||n&&n[o];t[o]=l?l(t[o],e[o]):e[o]}return t}const Xd={data:Xl,props:Zl,emits:Zl,methods:ys,computed:ys,beforeCreate:We,created:We,beforeMount:We,mounted:We,beforeUpdate:We,updated:We,beforeDestroy:We,beforeUnmount:We,destroyed:We,unmounted:We,activated:We,deactivated:We,errorCaptured:We,serverPrefetch:We,components:ys,directives:ys,watch:ep,provide:Xl,inject:Zd};function Xl(t,e){return e?t?function(){return Me(j(t)?t.call(this,this):t,j(e)?e.call(this,this):e)}:e:t}function Zd(t,e){return ys(io(t),io(e))}function io(t){if(W(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function We(t,e){return t?[...new Set([].concat(t,e))]:e}function ys(t,e){return t?Me(Object.create(null),t,e):e}function Zl(t,e){return t?W(t)&&W(e)?[...new Set([...t,...e])]:Me(Object.create(null),Ql(t),Ql(e??{})):e}function ep(t,e){if(!t)return e;if(!e)return t;const n=Me(Object.create(null),t);for(const s in e)n[s]=We(t[s],e[s]);return n}function wu(){return{app:null,config:{isNativeTag:Lc,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let tp=0;function np(t,e){return function(s,i=null){j(s)||(s=Me({},s)),i!=null&&!se(i)&&(i=null);const r=wu(),o=new WeakSet,l=[];let a=!1;const c=r.app={_uid:tp++,_component:s,_props:i,_container:null,_context:r,_instance:null,version:Lp,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&j(u.install)?(o.add(u),u.install(c,...h)):j(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,f){if(!a){const p=c._ceVNode||Be(s,i);return p.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),t(p,u,f),a=!0,c._container=u,u.__vue_app__=c,lr(p.component)}},onUnmount(u){l.push(u)},unmount(){a&&(_t(l,c._instance,16),t(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=Wn;Wn=c;try{return u()}finally{Wn=h}}};return c}}let Wn=null;const sp=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${Ke(e)}Modifiers`]||t[`${un(e)}Modifiers`];function ip(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||le;let i=n;const r=e.startsWith("update:"),o=r&&sp(s,e.slice(7));o&&(o.trim&&(i=n.map(u=>Ee(u)?u.trim():u)),o.number&&(i=n.map(Zi)));let l,a=s[l=wr(e)]||s[l=wr(Ke(e))];!a&&r&&(a=s[l=wr(un(e))]),a&&_t(a,t,6,i);const c=s[l+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[l])return;t.emitted[l]=!0,_t(c,t,6,i)}}const rp=new WeakMap;function Su(t,e,n=!1){const s=n?rp:e.emitsCache,i=s.get(t);if(i!==void 0)return i;const r=t.emits;let o={},l=!1;if(!j(t)){const a=c=>{const u=Su(c,e,!0);u&&(l=!0,Me(o,u))};!n&&e.mixins.length&&e.mixins.forEach(a),t.extends&&a(t.extends),t.mixins&&t.mixins.forEach(a)}return!r&&!l?(se(t)&&s.set(t,null),null):(W(r)?r.forEach(a=>o[a]=null):Me(o,r),se(t)&&s.set(t,o),o)}function rr(t,e){return!t||!zi(e)?!1:(e=e.slice(2).replace(/Once$/,""),ne(t,e[0].toLowerCase()+e.slice(1))||ne(t,un(e))||ne(t,e))}function ea(t){const{type:e,vnode:n,proxy:s,withProxy:i,propsOptions:[r],slots:o,attrs:l,emit:a,render:c,renderCache:u,props:h,data:f,setupState:p,ctx:m,inheritAttrs:E}=t,D=Ei(t);let L,R;try{if(n.shapeFlag&4){const M=i||s,X=M;L=It(c.call(X,M,u,h,p,f,m)),R=l}else{const M=e;L=It(M.length>1?M(h,{attrs:l,slots:o,emit:a}):M(h,null)),R=e.props?l:op(l)}}catch(M){Ts.length=0,sr(M,t,1),L=Be(Gt)}let k=L;if(R&&E!==!1){const M=Object.keys(R),{shapeFlag:X}=k;M.length&&X&7&&(r&&M.some(Yi)&&(R=lp(R,r)),k=zn(k,R,!1,!0))}return n.dirs&&(k=zn(k,null,!1,!0),k.dirs=k.dirs?k.dirs.concat(n.dirs):n.dirs),n.transition&&Jo(k,n.transition),L=k,Ei(D),L}const op=t=>{let e;for(const n in t)(n==="class"||n==="style"||zi(n))&&((e||(e={}))[n]=t[n]);return e},lp=(t,e)=>{const n={};for(const s in t)(!Yi(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function ap(t,e,n){const{props:s,children:i,component:r}=t,{props:o,children:l,patchFlag:a}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&a>=0){if(a&1024)return!0;if(a&16)return s?ta(s,o,c):!!o;if(a&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const f=u[h];if(Iu(o,s,f)&&!rr(c,f))return!0}}}else return(i||l)&&(!l||!l.$stable)?!0:s===o?!1:s?o?ta(s,o,c):!0:!!o;return!1}function ta(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let i=0;i<s.length;i++){const r=s[i];if(Iu(e,t,r)&&!rr(n,r))return!0}return!1}function Iu(t,e,n){const s=t[n],i=e[n];return n==="style"&&se(s)&&se(i)?!ei(s,i):s!==i}function cp({vnode:t,parent:e,suspense:n},s){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===t&&(i.suspense.vnode.el=i.el=s,t=i),i===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const Tu={},Ru=()=>Object.create(Tu),Au=t=>Object.getPrototypeOf(t)===Tu;function up(t,e,n,s=!1){const i={},r=Ru();t.propsDefaults=Object.create(null),Nu(t,e,i,r);for(const o in t.propsOptions[0])o in i||(i[o]=void 0);n?t.props=s?i:ru(i):t.type.props?t.props=i:t.props=r,t.attrs=r}function hp(t,e,n,s){const{props:i,attrs:r,vnode:{patchFlag:o}}=t,l=te(i),[a]=t.propsOptions;let c=!1;if((s||o>0)&&!(o&16)){if(o&8){const u=t.vnode.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(rr(t.emitsOptions,f))continue;const p=e[f];if(a)if(ne(r,f))p!==r[f]&&(r[f]=p,c=!0);else{const m=Ke(f);i[m]=ro(a,l,m,p,t,!1)}else p!==r[f]&&(r[f]=p,c=!0)}}}else{Nu(t,e,i,r)&&(c=!0);let u;for(const h in l)(!e||!ne(e,h)&&((u=un(h))===h||!ne(e,u)))&&(a?n&&(n[h]!==void 0||n[u]!==void 0)&&(i[h]=ro(a,l,h,void 0,t,!0)):delete i[h]);if(r!==l)for(const h in r)(!e||!ne(e,h))&&(delete r[h],c=!0)}c&&Lt(t.attrs,"set","")}function Nu(t,e,n,s){const[i,r]=t.propsOptions;let o=!1,l;if(e)for(let a in e){if(Cs(a))continue;const c=e[a];let u;i&&ne(i,u=Ke(a))?!r||!r.includes(u)?n[u]=c:(l||(l={}))[u]=c:rr(t.emitsOptions,a)||(!(a in s)||c!==s[a])&&(s[a]=c,o=!0)}if(r){const a=te(n),c=l||le;for(let u=0;u<r.length;u++){const h=r[u];n[h]=ro(i,a,h,c[h],t,!ne(c,h))}}return o}function ro(t,e,n,s,i,r){const o=t[n];if(o!=null){const l=ne(o,"default");if(l&&s===void 0){const a=o.default;if(o.type!==Function&&!o.skipFactory&&j(a)){const{propsDefaults:c}=i;if(n in c)s=c[n];else{const u=ni(i);s=c[n]=a.call(null,e),u()}}else s=a;i.ce&&i.ce._setProp(n,s)}o[0]&&(r&&!l?s=!1:o[1]&&(s===""||s===un(n))&&(s=!0))}return s}const fp=new WeakMap;function xu(t,e,n=!1){const s=n?fp:e.propsCache,i=s.get(t);if(i)return i;const r=t.props,o={},l=[];let a=!1;if(!j(t)){const u=h=>{a=!0;const[f,p]=xu(h,e,!0);Me(o,f),p&&l.push(...p)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!r&&!a)return se(t)&&s.set(t,Fn),Fn;if(W(r))for(let u=0;u<r.length;u++){const h=Ke(r[u]);na(h)&&(o[h]=le)}else if(r)for(const u in r){const h=Ke(u);if(na(h)){const f=r[u],p=o[h]=W(f)||j(f)?{type:f}:Me({},f),m=p.type;let E=!1,D=!0;if(W(m))for(let L=0;L<m.length;++L){const R=m[L],k=j(R)&&R.name;if(k==="Boolean"){E=!0;break}else k==="String"&&(D=!1)}else E=j(m)&&m.name==="Boolean";p[0]=E,p[1]=D,(E||ne(p,"default"))&&l.push(h)}}const c=[o,l];return se(t)&&s.set(t,c),c}function na(t){return t[0]!=="$"&&!Cs(t)}const Zo=t=>t==="_"||t==="_ctx"||t==="$stable",el=t=>W(t)?t.map(It):[It(t)],dp=(t,e,n)=>{if(e._n)return e;const s=du((...i)=>el(e(...i)),n);return s._c=!1,s},Pu=(t,e,n)=>{const s=t._ctx;for(const i in t){if(Zo(i))continue;const r=t[i];if(j(r))e[i]=dp(i,r,s);else if(r!=null){const o=el(r);e[i]=()=>o}}},Ou=(t,e)=>{const n=el(e);t.slots.default=()=>n},Du=(t,e,n)=>{for(const s in e)(n||!Zo(s))&&(t[s]=e[s])},pp=(t,e,n)=>{const s=t.slots=Ru();if(t.vnode.shapeFlag&32){const i=e._;i?(Du(s,e,n),n&&Uc(s,"_",i,!0)):Pu(e,s)}else e&&Ou(t,e)},_p=(t,e,n)=>{const{vnode:s,slots:i}=t;let r=!0,o=le;if(s.shapeFlag&32){const l=e._;l?n&&l===1?r=!1:Du(i,e,n):(r=!e.$stable,Pu(e,i)),o=e}else e&&(Ou(t,e),o={default:1});if(r)for(const l in i)!Zo(l)&&o[l]==null&&delete i[l]},Ye=Cp;function gp(t){return mp(t)}function mp(t,e){const n=er();n.__VUE__=!0;const{insert:s,remove:i,patchProp:r,createElement:o,createText:l,createComment:a,setText:c,setElementText:u,parentNode:h,nextSibling:f,setScopeId:p=At,insertStaticContent:m}=t,E=(d,_,g,v=null,b=null,y=null,x=void 0,T=null,I=!!_.dynamicChildren)=>{if(d===_)return;d&&!hs(d,_)&&(v=C(d),N(d,b,y,!0),d=null),_.patchFlag===-2&&(I=!1,_.dynamicChildren=null);const{type:w,ref:H,shapeFlag:O}=_;switch(w){case or:D(d,_,g,v);break;case Gt:L(d,_,g,v);break;case Pr:d==null&&R(_,g,v,x);break;case Xe:Pt(d,_,g,v,b,y,x,T,I);break;default:O&1?X(d,_,g,v,b,y,x,T,I):O&6?nt(d,_,g,v,b,y,x,T,I):(O&64||O&128)&&w.process(d,_,g,v,b,y,x,T,I,F)}H!=null&&b?Ss(H,d&&d.ref,y,_||d,!_):H==null&&d&&d.ref!=null&&Ss(d.ref,null,y,d,!0)},D=(d,_,g,v)=>{if(d==null)s(_.el=l(_.children),g,v);else{const b=_.el=d.el;_.children!==d.children&&c(b,_.children)}},L=(d,_,g,v)=>{d==null?s(_.el=a(_.children||""),g,v):_.el=d.el},R=(d,_,g,v)=>{[d.el,d.anchor]=m(d.children,_,g,v,d.el,d.anchor)},k=({el:d,anchor:_},g,v)=>{let b;for(;d&&d!==_;)b=f(d),s(d,g,v),d=b;s(_,g,v)},M=({el:d,anchor:_})=>{let g;for(;d&&d!==_;)g=f(d),i(d),d=g;i(_)},X=(d,_,g,v,b,y,x,T,I)=>{if(_.type==="svg"?x="svg":_.type==="math"&&(x="mathml"),d==null)ye(_,g,v,b,y,x,T,I);else{const w=d.el&&d.el._isVueCE?d.el:null;try{w&&w._beginPatch(),mt(d,_,b,y,x,T,I)}finally{w&&w._endPatch()}}},ye=(d,_,g,v,b,y,x,T)=>{let I,w;const{props:H,shapeFlag:O,transition:B,dirs:V}=d;if(I=d.el=o(d.type,y,H&&H.is,H),O&8?u(I,d.children):O&16&&et(d.children,I,null,v,b,xr(d,y),x,T),V&&dn(d,null,v,"created"),fe(I,d,d.scopeId,x,v),H){for(const oe in H)oe!=="value"&&!Cs(oe)&&r(I,oe,null,H[oe],y,v);"value"in H&&r(I,"value",null,H.value,y),(w=H.onVnodeBeforeMount)&&bt(w,v,d)}V&&dn(d,null,v,"beforeMount");const Y=yp(b,B);Y&&B.beforeEnter(I),s(I,_,g),((w=H&&H.onVnodeMounted)||Y||V)&&Ye(()=>{try{w&&bt(w,v,d),Y&&B.enter(I),V&&dn(d,null,v,"mounted")}finally{}},b)},fe=(d,_,g,v,b)=>{if(g&&p(d,g),v)for(let y=0;y<v.length;y++)p(d,v[y]);if(b){let y=b.subTree;if(_===y||Fu(y.type)&&(y.ssContent===_||y.ssFallback===_)){const x=b.vnode;fe(d,x,x.scopeId,x.slotScopeIds,b.parent)}}},et=(d,_,g,v,b,y,x,T,I=0)=>{for(let w=I;w<d.length;w++){const H=d[w]=T?Mt(d[w]):It(d[w]);E(null,H,_,g,v,b,y,x,T)}},mt=(d,_,g,v,b,y,x)=>{const T=_.el=d.el;let{patchFlag:I,dynamicChildren:w,dirs:H}=_;I|=d.patchFlag&16;const O=d.props||le,B=_.props||le;let V;if(g&&pn(g,!1),(V=B.onVnodeBeforeUpdate)&&bt(V,g,_,d),H&&dn(_,d,g,"beforeUpdate"),g&&pn(g,!0),(O.innerHTML&&B.innerHTML==null||O.textContent&&B.textContent==null)&&u(T,""),w?tt(d.dynamicChildren,w,T,g,v,xr(_,b),y):x||Q(d,_,T,null,g,v,xr(_,b),y,!1),I>0){if(I&16)ot(T,O,B,g,b);else if(I&2&&O.class!==B.class&&r(T,"class",null,B.class,b),I&4&&r(T,"style",O.style,B.style,b),I&8){const Y=_.dynamicProps;for(let oe=0;oe<Y.length;oe++){const re=Y[oe],Ie=O[re],Oe=B[re];(Oe!==Ie||re==="value")&&r(T,re,Ie,Oe,b,g)}}I&1&&d.children!==_.children&&u(T,_.children)}else!x&&w==null&&ot(T,O,B,g,b);((V=B.onVnodeUpdated)||H)&&Ye(()=>{V&&bt(V,g,_,d),H&&dn(_,d,g,"updated")},v)},tt=(d,_,g,v,b,y,x)=>{for(let T=0;T<_.length;T++){const I=d[T],w=_[T],H=I.el&&(I.type===Xe||!hs(I,w)||I.shapeFlag&198)?h(I.el):g;E(I,w,H,null,v,b,y,x,!0)}},ot=(d,_,g,v,b)=>{if(_!==g){if(_!==le)for(const y in _)!Cs(y)&&!(y in g)&&r(d,y,_[y],null,b,v);for(const y in g){if(Cs(y))continue;const x=g[y],T=_[y];x!==T&&y!=="value"&&r(d,y,T,x,b,v)}"value"in g&&r(d,"value",_.value,g.value,b)}},Pt=(d,_,g,v,b,y,x,T,I)=>{const w=_.el=d?d.el:l(""),H=_.anchor=d?d.anchor:l("");let{patchFlag:O,dynamicChildren:B,slotScopeIds:V}=_;V&&(T=T?T.concat(V):V),d==null?(s(w,g,v),s(H,g,v),et(_.children||[],g,H,b,y,x,T,I)):O>0&&O&64&&B&&d.dynamicChildren&&d.dynamicChildren.length===B.length?(tt(d.dynamicChildren,B,g,b,y,x,T),(_.key!=null||b&&_===b.subTree)&&ku(d,_,!0)):Q(d,_,g,H,b,y,x,T,I)},nt=(d,_,g,v,b,y,x,T,I)=>{_.slotScopeIds=T,d==null?_.shapeFlag&512?b.ctx.activate(_,g,v,x,I):fn(_,g,v,b,y,x,I):Yt(d,_,I)},fn=(d,_,g,v,b,y,x)=>{const T=d.component=Ap(d,v,b);if(yu(d)&&(T.ctx.renderer=F),xp(T,!1,x),T.asyncDep){if(b&&b.registerDep(T,we,x),!d.el){const I=T.subTree=Be(Gt);L(null,I,_,g),d.placeholder=I.el}}else we(T,d,_,g,b,y,x)},Yt=(d,_,g)=>{const v=_.component=d.component;if(ap(d,_,g))if(v.asyncDep&&!v.asyncResolved){Z(v,_,g);return}else v.next=_,v.update();else _.el=d.el,v.vnode=_},we=(d,_,g,v,b,y,x)=>{const T=()=>{if(d.isMounted){let{next:O,bu:B,u:V,parent:Y,vnode:oe}=d;{const Ct=Mu(d);if(Ct){O&&(O.el=oe.el,Z(d,O,x)),Ct.asyncDep.then(()=>{Ye(()=>{d.isUnmounted||w()},b)});return}}let re=O,Ie;pn(d,!1),O?(O.el=oe.el,Z(d,O,x)):O=oe,B&&_i(B),(Ie=O.props&&O.props.onVnodeBeforeUpdate)&&bt(Ie,Y,O,oe),pn(d,!0);const Oe=ea(d),vt=d.subTree;d.subTree=Oe,E(vt,Oe,h(vt.el),C(vt),d,b,y),O.el=Oe.el,re===null&&cp(d,Oe.el),V&&Ye(V,b),(Ie=O.props&&O.props.onVnodeUpdated)&&Ye(()=>bt(Ie,Y,O,oe),b)}else{let O;const{el:B,props:V}=_,{bm:Y,m:oe,parent:re,root:Ie,type:Oe}=d,vt=Un(_);pn(d,!1),Y&&_i(Y),!vt&&(O=V&&V.onVnodeBeforeMount)&&bt(O,re,_),pn(d,!0);{Ie.ce&&Ie.ce._hasShadowRoot()&&Ie.ce._injectChildStyle(Oe,d.parent?d.parent.type:void 0);const Ct=d.subTree=ea(d);E(null,Ct,g,v,d,b,y),_.el=Ct.el}if(oe&&Ye(oe,b),!vt&&(O=V&&V.onVnodeMounted)){const Ct=_;Ye(()=>bt(O,re,Ct),b)}(_.shapeFlag&256||re&&Un(re.vnode)&&re.vnode.shapeFlag&256)&&d.a&&Ye(d.a,b),d.isMounted=!0,_=g=v=null}};d.scope.on();const I=d.effect=new $c(T);d.scope.off();const w=d.update=I.run.bind(I),H=d.job=I.runIfDirty.bind(I);H.i=d,H.id=d.uid,I.scheduler=()=>Qo(H),pn(d,!0),w()},Z=(d,_,g)=>{_.component=d;const v=d.vnode.props;d.vnode=_,d.next=null,hp(d,_.props,v,g),_p(d,_.children,g),Wt(),$l(d),Vt()},Q=(d,_,g,v,b,y,x,T,I=!1)=>{const w=d&&d.children,H=d?d.shapeFlag:0,O=_.children,{patchFlag:B,shapeFlag:V}=_;if(B>0){if(B&128){yt(w,O,g,v,b,y,x,T,I);return}else if(B&256){lt(w,O,g,v,b,y,x,T,I);return}}V&8?(H&16&&Se(w,b,y),O!==w&&u(g,O)):H&16?V&16?yt(w,O,g,v,b,y,x,T,I):Se(w,b,y,!0):(H&8&&u(g,""),V&16&&et(O,g,v,b,y,x,T,I))},lt=(d,_,g,v,b,y,x,T,I)=>{d=d||Fn,_=_||Fn;const w=d.length,H=_.length,O=Math.min(w,H);let B;for(B=0;B<O;B++){const V=_[B]=I?Mt(_[B]):It(_[B]);E(d[B],V,g,null,b,y,x,T,I)}w>H?Se(d,b,y,!0,!1,O):et(_,g,v,b,y,x,T,I,O)},yt=(d,_,g,v,b,y,x,T,I)=>{let w=0;const H=_.length;let O=d.length-1,B=H-1;for(;w<=O&&w<=B;){const V=d[w],Y=_[w]=I?Mt(_[w]):It(_[w]);if(hs(V,Y))E(V,Y,g,null,b,y,x,T,I);else break;w++}for(;w<=O&&w<=B;){const V=d[O],Y=_[B]=I?Mt(_[B]):It(_[B]);if(hs(V,Y))E(V,Y,g,null,b,y,x,T,I);else break;O--,B--}if(w>O){if(w<=B){const V=B+1,Y=V<H?_[V].el:v;for(;w<=B;)E(null,_[w]=I?Mt(_[w]):It(_[w]),g,Y,b,y,x,T,I),w++}}else if(w>B)for(;w<=O;)N(d[w],b,y,!0),w++;else{const V=w,Y=w,oe=new Map;for(w=Y;w<=B;w++){const Je=_[w]=I?Mt(_[w]):It(_[w]);Je.key!=null&&oe.set(Je.key,w)}let re,Ie=0;const Oe=B-Y+1;let vt=!1,Ct=0;const cs=new Array(Oe);for(w=0;w<Oe;w++)cs[w]=0;for(w=V;w<=O;w++){const Je=d[w];if(Ie>=Oe){N(Je,b,y,!0);continue}let Et;if(Je.key!=null)Et=oe.get(Je.key);else for(re=Y;re<=B;re++)if(cs[re-Y]===0&&hs(Je,_[re])){Et=re;break}Et===void 0?N(Je,b,y,!0):(cs[Et-Y]=w+1,Et>=Ct?Ct=Et:vt=!0,E(Je,_[Et],g,null,b,y,x,T,I),Ie++)}const Bl=vt?vp(cs):Fn;for(re=Bl.length-1,w=Oe-1;w>=0;w--){const Je=Y+w,Et=_[Je],Hl=_[Je+1],Ul=Je+1<H?Hl.el||Lu(Hl):v;cs[w]===0?E(null,Et,g,Ul,b,y,x,T,I):vt&&(re<0||w!==Bl[re]?Ue(Et,g,Ul,2):re--)}}},Ue=(d,_,g,v,b=null)=>{const{el:y,type:x,transition:T,children:I,shapeFlag:w}=d;if(w&6){Ue(d.component.subTree,_,g,v);return}if(w&128){d.suspense.move(_,g,v);return}if(w&64){x.move(d,_,g,F);return}if(x===Xe){s(y,_,g);for(let O=0;O<I.length;O++)Ue(I[O],_,g,v);s(d.anchor,_,g);return}if(x===Pr){k(d,_,g);return}if(v!==2&&w&1&&T)if(v===0)T.persisted&&!y[Ar]?s(y,_,g):(T.beforeEnter(y),s(y,_,g),Ye(()=>T.enter(y),b));else{const{leave:O,delayLeave:B,afterLeave:V}=T,Y=()=>{d.ctx.isUnmounted?i(y):s(y,_,g)},oe=()=>{const re=y._isLeaving||!!y[Ar];y._isLeaving&&y[Ar](!0),T.persisted&&!re?Y():O(y,()=>{Y(),V&&V()})};B?B(y,Y,oe):oe()}else s(y,_,g)},N=(d,_,g,v=!1,b=!1)=>{const{type:y,props:x,ref:T,children:I,dynamicChildren:w,shapeFlag:H,patchFlag:O,dirs:B,cacheIndex:V,memo:Y}=d;if(O===-2&&(b=!1),T!=null&&(Wt(),Ss(T,null,g,d,!0),Vt()),V!=null&&(_.renderCache[V]=void 0),H&256){_.ctx.deactivate(d);return}const oe=H&1&&B,re=!Un(d);let Ie;if(re&&(Ie=x&&x.onVnodeBeforeUnmount)&&bt(Ie,_,d),H&6)be(d.component,g,v);else{if(H&128){d.suspense.unmount(g,v);return}oe&&dn(d,null,_,"beforeUnmount"),H&64?d.type.remove(d,_,g,F,v):w&&!w.hasOnce&&(y!==Xe||O>0&&O&64)?Se(w,_,g,!1,!0):(y===Xe&&O&384||!b&&H&16)&&Se(I,_,g),v&&q(d)}const Oe=Y!=null&&V==null;(re&&(Ie=x&&x.onVnodeUnmounted)||oe||Oe)&&Ye(()=>{Ie&&bt(Ie,_,d),oe&&dn(d,null,_,"unmounted"),Oe&&(d.el=null)},g)},q=d=>{const{type:_,el:g,anchor:v,transition:b}=d;if(_===Xe){pe(g,v);return}if(_===Pr){M(d);return}const y=()=>{i(g),b&&!b.persisted&&b.afterLeave&&b.afterLeave()};if(d.shapeFlag&1&&b&&!b.persisted){const{leave:x,delayLeave:T}=b,I=()=>x(g,y);T?T(d.el,y,I):I()}else y()},pe=(d,_)=>{let g;for(;d!==_;)g=f(d),i(d),d=g;i(_)},be=(d,_,g)=>{const{bum:v,scope:b,job:y,subTree:x,um:T,m:I,a:w}=d;sa(I),sa(w),v&&_i(v),b.stop(),y&&(y.flags|=8,N(x,d,_,g)),T&&Ye(T,_),Ye(()=>{d.isUnmounted=!0},_)},Se=(d,_,g,v=!1,b=!1,y=0)=>{for(let x=y;x<d.length;x++)N(d[x],_,g,v,b)},C=d=>{if(d.shapeFlag&6)return C(d.component.subTree);if(d.shapeFlag&128)return d.suspense.next();const _=f(d.anchor||d.el),g=_&&_[Od];return g?f(g):_};let P=!1;const A=(d,_,g)=>{let v;d==null?_._vnode&&(N(_._vnode,null,null,!0),v=_._vnode.component):E(_._vnode||null,d,_,null,null,null,g),_._vnode=d,P||(P=!0,$l(v),uu(),P=!1)},F={p:E,um:N,m:Ue,r:q,mt:fn,mc:et,pc:Q,pbc:tt,n:C,o:t};return{render:A,hydrate:void 0,createApp:np(A)}}function xr({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function pn({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function yp(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function ku(t,e,n=!1){const s=t.children,i=e.children;if(W(s)&&W(i))for(let r=0;r<s.length;r++){const o=s[r];let l=i[r];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=i[r]=Mt(i[r]),l.el=o.el),!n&&l.patchFlag!==-2&&ku(o,l)),l.type===or&&(l.patchFlag===-1&&(l=i[r]=Mt(l)),l.el=o.el),l.type===Gt&&!l.el&&(l.el=o.el)}}function vp(t){const e=t.slice(),n=[0];let s,i,r,o,l;const a=t.length;for(s=0;s<a;s++){const c=t[s];if(c!==0){if(i=n[n.length-1],t[i]<c){e[s]=i,n.push(s);continue}for(r=0,o=n.length-1;r<o;)l=r+o>>1,t[n[l]]<c?r=l+1:o=l;c<t[n[r]]&&(r>0&&(e[s]=n[r-1]),n[r]=s)}}for(r=n.length,o=n[r-1];r-- >0;)n[r]=o,o=e[o];return n}function Mu(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Mu(e)}function sa(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function Lu(t){if(t.placeholder)return t.placeholder;const e=t.component;return e?Lu(e.subTree):null}const Fu=t=>t.__isSuspense;function Cp(t,e){e&&e.pendingBranch?W(t)?e.effects.push(...t):e.effects.push(t):Ad(t)}const Xe=Symbol.for("v-fgt"),or=Symbol.for("v-txt"),Gt=Symbol.for("v-cmt"),Pr=Symbol.for("v-stc"),Ts=[];let Ze=null;function qn(t=!1){Ts.push(Ze=t?null:[])}function Ep(){Ts.pop(),Ze=Ts[Ts.length-1]||null}let Fs=1;function Si(t,e=!1){Fs+=t,t<0&&Ze&&e&&(Ze.hasOnce=!0)}function Bu(t){return t.dynamicChildren=Fs>0?Ze||Fn:null,Ep(),Fs>0&&Ze&&Ze.push(t),t}function oo(t,e,n,s,i,r){return Bu(_e(t,e,n,s,i,r,!0))}function lo(t,e,n,s,i){return Bu(Be(t,e,n,s,i,!0))}function Bs(t){return t?t.__v_isVNode===!0:!1}function hs(t,e){return t.type===e.type&&t.key===e.key}const Hu=({key:t})=>t??null,mi=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Ee(t)||He(t)||j(t)?{i:ke,r:t,k:e,f:!!n}:t:null);function _e(t,e=null,n=null,s=0,i=null,r=t===Xe?0:1,o=!1,l=!1){const a={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&Hu(e),ref:e&&mi(e),scopeId:fu,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:s,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:ke};return l?(tl(a,n),r&128&&t.normalize(a)):n&&(a.shapeFlag|=Ee(n)?8:16),Fs>0&&!o&&Ze&&(a.patchFlag>0||r&6)&&a.patchFlag!==32&&Ze.push(a),a}const Be=bp;function bp(t,e=null,n=null,s=0,i=null,r=!1){if((!t||t===qd)&&(t=Gt),Bs(t)){const l=zn(t,e,!0);return n&&tl(l,n),Fs>0&&!r&&Ze&&(l.shapeFlag&6?Ze[Ze.indexOf(t)]=l:Ze.push(l)),l.patchFlag=-2,l}if(Mp(t)&&(t=t.__vccOpts),e){e=wp(e);let{class:l,style:a}=e;l&&!Ee(l)&&(e.class=Wo(l)),se(a)&&(zo(a)&&!W(a)&&(a=Me({},a)),e.style=Uo(a))}const o=Ee(t)?1:Fu(t)?128:Dd(t)?64:se(t)?4:j(t)?2:0;return _e(t,e,n,s,i,o,r,!0)}function wp(t){return t?zo(t)||Au(t)?Me({},t):t:null}function zn(t,e,n=!1,s=!1){const{props:i,ref:r,patchFlag:o,children:l,transition:a}=t,c=e?Ip(i||{},e):i,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:c,key:c&&Hu(c),ref:e&&e.ref?n&&r?W(r)?r.concat(mi(e)):[r,mi(e)]:mi(e):r,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:l,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==Xe?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:a,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&zn(t.ssContent),ssFallback:t.ssFallback&&zn(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return a&&s&&Jo(u,a.clone(u)),u}function kn(t=" ",e=0){return Be(or,null,t,e)}function Sp(t="",e=!1){return e?(qn(),lo(Gt,null,t)):Be(Gt,null,t)}function It(t){return t==null||typeof t=="boolean"?Be(Gt):W(t)?Be(Xe,null,t.slice()):Bs(t)?Mt(t):Be(or,null,String(t))}function Mt(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:zn(t)}function tl(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(W(e))n=16;else if(typeof e=="object")if(s&65){const i=e.default;i&&(i._c&&(i._d=!1),tl(t,i()),i._c&&(i._d=!0));return}else{n=32;const i=e._;!i&&!Au(e)?e._ctx=ke:i===3&&ke&&(ke.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else j(e)?(e={default:e,_ctx:ke},n=32):(e=String(e),s&64?(n=16,e=[kn(e)]):n=8);t.children=e,t.shapeFlag|=n}function Ip(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const i in s)if(i==="class")e.class!==s.class&&(e.class=Wo([e.class,s.class]));else if(i==="style")e.style=Uo([e.style,s.style]);else if(zi(i)){const r=e[i],o=s[i];o&&r!==o&&!(W(r)&&r.includes(o))?e[i]=r?[].concat(r,o):o:o==null&&r==null&&!Yi(i)&&(e[i]=o)}else i!==""&&(e[i]=s[i])}return e}function bt(t,e,n,s=null){_t(t,e,7,[n,s])}const Tp=wu();let Rp=0;function Ap(t,e,n){const s=t.type,i=(e?e.appContext:t.appContext)||Tp,r={uid:Rp++,vnode:t,type:s,parent:e,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Zf(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(i.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:xu(s,i),emitsOptions:Su(s,i),emit:null,emitted:null,propsDefaults:le,inheritAttrs:s.inheritAttrs,ctx:le,data:le,props:le,attrs:le,slots:le,refs:le,setupState:le,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=ip.bind(null,r),t.ce&&t.ce(r),r}let Fe=null;const Np=()=>Fe||ke;let Ii,ao;{const t=er(),e=(n,s)=>{let i;return(i=t[n])||(i=t[n]=[]),i.push(s),r=>{i.length>1?i.forEach(o=>o(r)):i[0](r)}};Ii=e("__VUE_INSTANCE_SETTERS__",n=>Fe=n),ao=e("__VUE_SSR_SETTERS__",n=>Hs=n)}const ni=t=>{const e=Fe;return Ii(t),t.scope.on(),()=>{t.scope.off(),Ii(e)}},ia=()=>{Fe&&Fe.scope.off(),Ii(null)};function Uu(t){return t.vnode.shapeFlag&4}let Hs=!1;function xp(t,e=!1,n=!1){e&&ao(e);const{props:s,children:i}=t.vnode,r=Uu(t);up(t,s,r,e),pp(t,i,n||e);const o=r?Pp(t,e):void 0;return e&&ao(!1),o}function Pp(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Yd);const{setup:s}=n;if(s){Wt();const i=t.setupContext=s.length>1?Dp(t):null,r=ni(t),o=ti(s,t,0,[t.props,i]),l=Fc(o);if(Vt(),r(),(l||t.sp)&&!Un(t)&&mu(t),l){if(o.then(ia,ia),e)return o.then(a=>{ra(t,a)}).catch(a=>{sr(a,t,0)});t.asyncDep=o}else ra(t,o)}else Wu(t)}function ra(t,e,n){j(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:se(e)&&(t.setupState=lu(e)),Wu(t)}function Wu(t,e,n){const s=t.type;t.render||(t.render=s.render||At);{const i=ni(t);Wt();try{Qd(t)}finally{Vt(),i()}}}const Op={get(t,e){return Le(t,"get",""),t[e]}};function Dp(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,Op),slots:t.slots,emit:t.emit,expose:e}}function lr(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(lu(yd(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in Is)return Is[n](t)},has(e,n){return n in e||n in Is}})):t.proxy}function kp(t,e=!0){return j(t)?t.displayName||t.name:t.name||e&&t.__name}function Mp(t){return j(t)&&"__vccOpts"in t}const de=(t,e)=>wd(t,e,Hs);function Vu(t,e,n){try{Si(-1);const s=arguments.length;return s===2?se(e)&&!W(e)?Bs(e)?Be(t,null,[e]):Be(t,e):Be(t,null,e):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&Bs(n)&&(n=[n]),Be(t,e,n))}finally{Si(1)}}const Lp="3.5.38";/**
* @vue/runtime-dom v3.5.38
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let co;const oa=typeof window<"u"&&window.trustedTypes;if(oa)try{co=oa.createPolicy("vue",{createHTML:t=>t})}catch{}const ju=co?t=>co.createHTML(t):t=>t,Fp="http://www.w3.org/2000/svg",Bp="http://www.w3.org/1998/Math/MathML",kt=typeof document<"u"?document:null,la=kt&&kt.createElement("template"),Hp={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const i=e==="svg"?kt.createElementNS(Fp,t):e==="mathml"?kt.createElementNS(Bp,t):n?kt.createElement(t,{is:n}):kt.createElement(t);return t==="select"&&s&&s.multiple!=null&&i.setAttribute("multiple",s.multiple),i},createText:t=>kt.createTextNode(t),createComment:t=>kt.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>kt.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,i,r){const o=n?n.previousSibling:e.lastChild;if(i&&(i===r||i.nextSibling))for(;e.insertBefore(i.cloneNode(!0),n),!(i===r||!(i=i.nextSibling)););else{la.innerHTML=ju(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const l=la.content;if(s==="svg"||s==="mathml"){const a=l.firstChild;for(;a.firstChild;)l.appendChild(a.firstChild);l.removeChild(a)}e.insertBefore(l,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},Up=Symbol("_vtc");function Wp(t,e,n){const s=t[Up];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const aa=Symbol("_vod"),Vp=Symbol("_vsh"),jp=Symbol(""),Gp=/(?:^|;)\s*display\s*:/;function $p(t,e,n){const s=t.style,i=Ee(n);let r=!1;if(n&&!i){if(e)if(Ee(e))for(const o of e.split(";")){const l=o.slice(0,o.indexOf(":")).trim();n[l]==null&&vs(s,l,"")}else for(const o in e)n[o]==null&&vs(s,o,"");for(const o in n){o==="display"&&(r=!0);const l=n[o];l!=null?qp(t,o,!Ee(e)&&e?e[o]:void 0,l)||vs(s,o,l):vs(s,o,"")}}else if(i){if(e!==n){const o=s[jp];o&&(n+=";"+o),s.cssText=n,r=Gp.test(n)}}else e&&t.removeAttribute("style");aa in t&&(t[aa]=r?s.display:"",t[Vp]&&(s.display="none"))}const ca=/\s*!important$/;function vs(t,e,n){if(W(n))n.forEach(s=>vs(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const s=Kp(t,e);ca.test(n)?t.setProperty(un(s),n.replace(ca,""),"important"):t[s]=n}}const ua=["Webkit","Moz","ms"],Or={};function Kp(t,e){const n=Or[e];if(n)return n;let s=Ke(e);if(s!=="filter"&&s in t)return Or[e]=s;s=Xi(s);for(let i=0;i<ua.length;i++){const r=ua[i]+s;if(r in t)return Or[e]=r}return e}function qp(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Ee(s)&&n===s}const ha="http://www.w3.org/1999/xlink";function fa(t,e,n,s,i,r=Qf(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(ha,e.slice(6,e.length)):t.setAttributeNS(ha,e,n):n==null||r&&!Wc(n)?t.removeAttribute(e):t.setAttribute(e,r?"":dt(n)?String(n):n)}function da(t,e,n,s,i){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?ju(n):n);return}const r=t.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const l=r==="OPTION"?t.getAttribute("value")||"":t.value,a=n==null?t.type==="checkbox"?"on":"":String(n);(l!==a||!("_value"in t))&&(t.value=a),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const l=typeof t[e];l==="boolean"?n=Wc(n):n==null&&l==="string"?(n="",o=!0):l==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(i||e)}function vn(t,e,n,s){t.addEventListener(e,n,s)}function zp(t,e,n,s){t.removeEventListener(e,n,s)}const pa=Symbol("_vei");function Yp(t,e,n,s,i=null){const r=t[pa]||(t[pa]={}),o=r[e];if(s&&o)o.value=s;else{const[l,a]=Qp(e);if(s){const c=r[e]=Zp(s,i);vn(t,l,c,a)}else o&&(zp(t,l,o,a),r[e]=void 0)}}const _a=/(?:Once|Passive|Capture)$/;function Qp(t){let e;if(_a.test(t)){e={};let s;for(;s=t.match(_a);)t=t.slice(0,t.length-s[0].length),e[s[0].toLowerCase()]=!0}return[t[2]===":"?t.slice(3):un(t.slice(2)),e]}let Dr=0;const Jp=Promise.resolve(),Xp=()=>Dr||(Jp.then(()=>Dr=0),Dr=Date.now());function Zp(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const i=n.value;if(W(i)){const r=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{r.call(s),s._stopped=!0};const o=i.slice(),l=[s];for(let a=0;a<o.length&&!s._stopped;a++){const c=o[a];c&&_t(c,e,5,l)}}else _t(i,e,5,[s])};return n.value=t,n.attached=Xp(),n}const ga=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,e_=(t,e,n,s,i,r)=>{const o=i==="svg";e==="class"?Wp(t,s,o):e==="style"?$p(t,n,s):zi(e)?Yi(e)||Yp(t,e,n,s,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):t_(t,e,s,o))?(da(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&fa(t,e,s,o,r,e!=="value")):t._isVueCE&&(n_(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!Ee(s)))?da(t,Ke(e),s,r,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),fa(t,e,s,o))};function t_(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&ga(e)&&j(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const i=t.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return ga(e)&&Ee(n)?!1:e in t}function n_(t,e){const n=t._def.props;if(!n)return!1;const s=Ke(e);return Array.isArray(n)?n.some(i=>Ke(i)===s):Object.keys(n).some(i=>Ke(i)===s)}const Ti=t=>{const e=t.props["onUpdate:modelValue"]||!1;return W(e)?n=>_i(e,n):e};function s_(t){t.target.composing=!0}function ma(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Vn=Symbol("_assign");function ya(t,e,n){return e&&(t=t.trim()),n&&(t=Zi(t)),t}const va={created(t,{modifiers:{lazy:e,trim:n,number:s}},i){t[Vn]=Ti(i);const r=s||i.props&&i.props.type==="number";vn(t,e?"change":"input",o=>{o.target.composing||t[Vn](ya(t.value,n,r))}),(n||r)&&vn(t,"change",()=>{t.value=ya(t.value,n,r)}),e||(vn(t,"compositionstart",s_),vn(t,"compositionend",ma),vn(t,"change",ma))},mounted(t,{value:e}){t.value=e??""},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:i,number:r}},o){if(t[Vn]=Ti(o),t.composing)return;const l=(r||t.type==="number")&&!/^0\d/.test(t.value)?Zi(t.value):t.value,a=e??"";if(l===a)return;const c=t.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===t&&t.type!=="range"&&(s&&e===n||i&&t.value.trim()===a)||(t.value=a)}},XE={deep:!0,created(t,{value:e,modifiers:{number:n}},s){const i=Qi(e);vn(t,"change",()=>{const r=Array.prototype.filter.call(t.options,o=>o.selected).map(o=>n?Zi(Ri(o)):Ri(o));t[Vn](t.multiple?i?new Set(r):r:r[0]),t._assigning=!0,Yo(()=>{t._assigning=!1})}),t[Vn]=Ti(s)},mounted(t,{value:e}){Ca(t,e)},beforeUpdate(t,e,n){t[Vn]=Ti(n)},updated(t,{value:e}){t._assigning||Ca(t,e)}};function Ca(t,e){const n=t.multiple,s=W(e);if(!(n&&!s&&!Qi(e))){for(let i=0,r=t.options.length;i<r;i++){const o=t.options[i],l=Ri(o);if(n)if(s){const a=typeof l;a==="string"||a==="number"?o.selected=e.some(c=>String(c)===String(l)):o.selected=Xf(e,l)>-1}else o.selected=e.has(l);else if(ei(Ri(o),e)){t.selectedIndex!==i&&(t.selectedIndex=i);return}}!n&&t.selectedIndex!==-1&&(t.selectedIndex=-1)}}function Ri(t){return"_value"in t?t._value:t.value}const i_=["ctrl","shift","alt","meta"],r_={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>i_.some(n=>t[`${n}Key`]&&!e.includes(n))},ZE=(t,e)=>{if(!t)return t;const n=t._withMods||(t._withMods={}),s=e.join(".");return n[s]||(n[s]=((i,...r)=>{for(let o=0;o<e.length;o++){const l=r_[e[o]];if(l&&l(i,e))return}return t(i,...r)}))},o_={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Ea=(t,e)=>{const n=t._withKeys||(t._withKeys={}),s=e.join(".");return n[s]||(n[s]=(i=>{if(!("key"in i))return;const r=un(i.key);if(e.some(o=>o===r||o_[o]===r))return t(i)}))},l_=Me({patchProp:e_},Hp);let ba;function a_(){return ba||(ba=gp(l_))}const c_=((...t)=>{const e=a_().createApp(...t),{mount:n}=e;return e.mount=s=>{const i=h_(s);if(!i)return;const r=e._component;!j(r)&&!r.render&&!r.template&&(r.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const o=n(i,!1,u_(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),o},e});function u_(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function h_(t){return Ee(t)?document.querySelector(t):t}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const Mn=typeof document<"u";function Gu(t){return typeof t=="object"||"displayName"in t||"props"in t||"__vccOpts"in t}function f_(t){return t.__esModule||t[Symbol.toStringTag]==="Module"||t.default&&Gu(t.default)}const ee=Object.assign;function kr(t,e){const n={};for(const s in e){const i=e[s];n[s]=gt(i)?i.map(t):t(i)}return n}const Rs=()=>{},gt=Array.isArray;function wa(t,e){const n={};for(const s in t)n[s]=s in e?e[s]:t[s];return n}const $u=/#/g,d_=/&/g,p_=/\//g,__=/=/g,g_=/\?/g,Ku=/\+/g,m_=/%5B/g,y_=/%5D/g,qu=/%5E/g,v_=/%60/g,zu=/%7B/g,C_=/%7C/g,Yu=/%7D/g,E_=/%20/g;function nl(t){return t==null?"":encodeURI(""+t).replace(C_,"|").replace(m_,"[").replace(y_,"]")}function b_(t){return nl(t).replace(zu,"{").replace(Yu,"}").replace(qu,"^")}function uo(t){return nl(t).replace(Ku,"%2B").replace(E_,"+").replace($u,"%23").replace(d_,"%26").replace(v_,"`").replace(zu,"{").replace(Yu,"}").replace(qu,"^")}function w_(t){return uo(t).replace(__,"%3D")}function S_(t){return nl(t).replace($u,"%23").replace(g_,"%3F")}function I_(t){return S_(t).replace(p_,"%2F")}function Us(t){if(t==null)return null;try{return decodeURIComponent(""+t)}catch{}return""+t}const T_=/\/$/,R_=t=>t.replace(T_,"");function Mr(t,e,n="/"){let s,i={},r="",o="";const l=e.indexOf("#");let a=e.indexOf("?");return a=l>=0&&a>l?-1:a,a>=0&&(s=e.slice(0,a),r=e.slice(a,l>0?l:e.length),i=t(r.slice(1))),l>=0&&(s=s||e.slice(0,l),o=e.slice(l,e.length)),s=P_(s??e,n),{fullPath:s+r+o,path:s,query:i,hash:Us(o)}}function A_(t,e){const n=e.query?t(e.query):"";return e.path+(n&&"?")+n+(e.hash||"")}function Sa(t,e){return!e||!t.toLowerCase().startsWith(e.toLowerCase())?t:t.slice(e.length)||"/"}function N_(t,e,n){const s=e.matched.length-1,i=n.matched.length-1;return s>-1&&s===i&&Yn(e.matched[s],n.matched[i])&&Qu(e.params,n.params)&&t(e.query)===t(n.query)&&e.hash===n.hash}function Yn(t,e){return(t.aliasOf||t)===(e.aliasOf||e)}function Qu(t,e){if(Object.keys(t).length!==Object.keys(e).length)return!1;for(var n in t)if(!x_(t[n],e[n]))return!1;return!0}function x_(t,e){return gt(t)?Ia(t,e):gt(e)?Ia(e,t):(t==null?void 0:t.valueOf())===(e==null?void 0:e.valueOf())}function Ia(t,e){return gt(e)?t.length===e.length&&t.every((n,s)=>n===e[s]):t.length===1&&t[0]===e}function P_(t,e){if(t.startsWith("/"))return t;if(!t)return e;const n=e.split("/"),s=t.split("/"),i=s[s.length-1];(i===".."||i===".")&&s.push("");let r=n.length-1,o,l;for(o=0;o<s.length;o++)if(l=s[o],l!==".")if(l==="..")r>1&&r--;else break;return n.slice(0,r).join("/")+"/"+s.slice(o).join("/")}const Qt={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let ho=(function(t){return t.pop="pop",t.push="push",t})({}),Lr=(function(t){return t.back="back",t.forward="forward",t.unknown="",t})({});function O_(t){if(!t)if(Mn){const e=document.querySelector("base");t=e&&e.getAttribute("href")||"/",t=t.replace(/^\w+:\/\/[^\/]+/,"")}else t="/";return t[0]!=="/"&&t[0]!=="#"&&(t="/"+t),R_(t)}const D_=/^[^#]+#/;function k_(t,e){return t.replace(D_,"#")+e}function M_(t,e){const n=document.documentElement.getBoundingClientRect(),s=t.getBoundingClientRect();return{behavior:e.behavior,left:s.left-n.left-(e.left||0),top:s.top-n.top-(e.top||0)}}const ar=()=>({left:window.scrollX,top:window.scrollY});function L_(t){let e;if("el"in t){const n=t.el,s=typeof n=="string"&&n.startsWith("#"),i=typeof n=="string"?s?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;e=M_(i,t)}else e=t;"scrollBehavior"in document.documentElement.style?window.scrollTo(e):window.scrollTo(e.left!=null?e.left:window.scrollX,e.top!=null?e.top:window.scrollY)}function Ta(t,e){return(history.state?history.state.position-e:-1)+t}const fo=new Map;function F_(t,e){fo.set(t,e)}function B_(t){const e=fo.get(t);return fo.delete(t),e}function H_(t){return typeof t=="string"||t&&typeof t=="object"}function Ju(t){return typeof t=="string"||typeof t=="symbol"}let ve=(function(t){return t[t.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",t[t.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",t[t.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",t[t.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",t[t.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",t})({});const Xu=Symbol("");ve.MATCHER_NOT_FOUND+"",ve.NAVIGATION_GUARD_REDIRECT+"",ve.NAVIGATION_ABORTED+"",ve.NAVIGATION_CANCELLED+"",ve.NAVIGATION_DUPLICATED+"";function Qn(t,e){return ee(new Error,{type:t,[Xu]:!0},e)}function Dt(t,e){return t instanceof Error&&Xu in t&&(e==null||!!(t.type&e))}const U_=["params","query","hash"];function W_(t){if(typeof t=="string")return t;if(t.path!=null)return t.path;const e={};for(const n of U_)n in t&&(e[n]=t[n]);return JSON.stringify(e,null,2)}function V_(t){const e={};if(t===""||t==="?")return e;const n=(t[0]==="?"?t.slice(1):t).split("&");for(let s=0;s<n.length;++s){const i=n[s].replace(Ku," "),r=i.indexOf("="),o=Us(r<0?i:i.slice(0,r)),l=r<0?null:Us(i.slice(r+1));if(o in e){let a=e[o];gt(a)||(a=e[o]=[a]),a.push(l)}else e[o]=l}return e}function Ra(t){let e="";for(let n in t){const s=t[n];if(n=w_(n),s==null){s!==void 0&&(e+=(e.length?"&":"")+n);continue}(gt(s)?s.map(i=>i&&uo(i)):[s&&uo(s)]).forEach(i=>{i!==void 0&&(e+=(e.length?"&":"")+n,i!=null&&(e+="="+i))})}return e}function j_(t){const e={};for(const n in t){const s=t[n];s!==void 0&&(e[n]=gt(s)?s.map(i=>i==null?null:""+i):s==null?s:""+s)}return e}const G_=Symbol(""),Aa=Symbol(""),cr=Symbol(""),Zu=Symbol(""),po=Symbol("");function fs(){let t=[];function e(s){return t.push(s),()=>{const i=t.indexOf(s);i>-1&&t.splice(i,1)}}function n(){t=[]}return{add:e,list:()=>t.slice(),reset:n}}function Xt(t,e,n,s,i,r=o=>o()){const o=s&&(s.enterCallbacks[i]=s.enterCallbacks[i]||[]);return()=>new Promise((l,a)=>{const c=f=>{f===!1?a(Qn(ve.NAVIGATION_ABORTED,{from:n,to:e})):f instanceof Error?a(f):H_(f)?a(Qn(ve.NAVIGATION_GUARD_REDIRECT,{from:e,to:f})):(o&&s.enterCallbacks[i]===o&&typeof f=="function"&&o.push(f),l())},u=r(()=>t.call(s&&s.instances[i],e,n,c));let h=Promise.resolve(u);t.length<3&&(h=h.then(c)),h.catch(f=>a(f))})}function Fr(t,e,n,s,i=r=>r()){const r=[];for(const o of t)for(const l in o.components){let a=o.components[l];if(!(e!=="beforeRouteEnter"&&!o.instances[l]))if(Gu(a)){const c=(a.__vccOpts||a)[e];c&&r.push(Xt(c,n,s,o,l,i))}else{let c=a();r.push(()=>c.then(u=>{if(!u)throw new Error(`Couldn't resolve component "${l}" at "${o.path}"`);const h=f_(u)?u.default:u;o.mods[l]=u,o.components[l]=h;const f=(h.__vccOpts||h)[e];return f&&Xt(f,n,s,o,l,i)()}))}}return r}function $_(t,e){const n=[],s=[],i=[],r=Math.max(e.matched.length,t.matched.length);for(let o=0;o<r;o++){const l=e.matched[o];l&&(t.matched.find(c=>Yn(c,l))?s.push(l):n.push(l));const a=t.matched[o];a&&(e.matched.find(c=>Yn(c,a))||i.push(a))}return[n,s,i]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let K_=()=>location.protocol+"//"+location.host;function eh(t,e){const{pathname:n,search:s,hash:i}=e,r=t.indexOf("#");if(r>-1){let o=i.includes(t.slice(r))?t.slice(r).length:1,l=i.slice(o);return l[0]!=="/"&&(l="/"+l),Sa(l,"")}return Sa(n,t)+s+i}function q_(t,e,n,s){let i=[],r=[],o=null;const l=({state:f})=>{const p=eh(t,location),m=n.value,E=e.value;let D=0;if(f){if(n.value=p,e.value=f,o&&o===m){o=null;return}D=E?f.position-E.position:0}else s(p);i.forEach(L=>{L(n.value,m,{delta:D,type:ho.pop,direction:D?D>0?Lr.forward:Lr.back:Lr.unknown})})};function a(){o=n.value}function c(f){i.push(f);const p=()=>{const m=i.indexOf(f);m>-1&&i.splice(m,1)};return r.push(p),p}function u(){if(document.visibilityState==="hidden"){const{history:f}=window;if(!f.state)return;f.replaceState(ee({},f.state,{scroll:ar()}),"")}}function h(){for(const f of r)f();r=[],window.removeEventListener("popstate",l),window.removeEventListener("pagehide",u),document.removeEventListener("visibilitychange",u)}return window.addEventListener("popstate",l),window.addEventListener("pagehide",u),document.addEventListener("visibilitychange",u),{pauseListeners:a,listen:c,destroy:h}}function Na(t,e,n,s=!1,i=!1){return{back:t,current:e,forward:n,replaced:s,position:window.history.length,scroll:i?ar():null}}function z_(t){const{history:e,location:n}=window,s={value:eh(t,n)},i={value:e.state};i.value||r(s.value,{back:null,current:s.value,forward:null,position:e.length-1,replaced:!0,scroll:null},!0);function r(a,c,u){const h=t.indexOf("#"),f=h>-1?(n.host&&document.querySelector("base")?t:t.slice(h))+a:K_()+t+a;try{e[u?"replaceState":"pushState"](c,"",f),i.value=c}catch(p){console.error(p),n[u?"replace":"assign"](f)}}function o(a,c){r(a,ee({},e.state,Na(i.value.back,a,i.value.forward,!0),c,{position:i.value.position}),!0),s.value=a}function l(a,c){const u=ee({},i.value,e.state,{forward:a,scroll:ar()});r(u.current,u,!0),r(a,ee({},Na(s.value,a,null),{position:u.position+1},c),!1),s.value=a}return{location:s,state:i,push:l,replace:o}}function Y_(t){t=O_(t);const e=z_(t),n=q_(t,e.state,e.location,e.replace);function s(r,o=!0){o||n.pauseListeners(),history.go(r)}const i=ee({location:"",base:t,go:s,createHref:k_.bind(null,t)},e,n);return Object.defineProperty(i,"location",{enumerable:!0,get:()=>e.location.value}),Object.defineProperty(i,"state",{enumerable:!0,get:()=>e.state.value}),i}function Q_(t){return t=location.host?t||location.pathname+location.search:"",t.includes("#")||(t+="#"),Y_(t)}let Cn=(function(t){return t[t.Static=0]="Static",t[t.Param=1]="Param",t[t.Group=2]="Group",t})({});var Te=(function(t){return t[t.Static=0]="Static",t[t.Param=1]="Param",t[t.ParamRegExp=2]="ParamRegExp",t[t.ParamRegExpEnd=3]="ParamRegExpEnd",t[t.EscapeNext=4]="EscapeNext",t})(Te||{});const J_={type:Cn.Static,value:""},X_=/[a-zA-Z0-9_]/;function Z_(t){if(!t)return[[]];if(t==="/")return[[J_]];if(!t.startsWith("/"))throw new Error(`Invalid path "${t}"`);function e(p){throw new Error(`ERR (${n})/"${c}": ${p}`)}let n=Te.Static,s=n;const i=[];let r;function o(){r&&i.push(r),r=[]}let l=0,a,c="",u="";function h(){c&&(n===Te.Static?r.push({type:Cn.Static,value:c}):n===Te.Param||n===Te.ParamRegExp||n===Te.ParamRegExpEnd?(r.length>1&&(a==="*"||a==="+")&&e(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),r.push({type:Cn.Param,value:c,regexp:u,repeatable:a==="*"||a==="+",optional:a==="*"||a==="?"})):e("Invalid state to consume buffer"),c="")}function f(){c+=a}for(;l<t.length;){if(a=t[l++],a==="\\"&&n!==Te.ParamRegExp){s=n,n=Te.EscapeNext;continue}switch(n){case Te.Static:a==="/"?(c&&h(),o()):a===":"?(h(),n=Te.Param):f();break;case Te.EscapeNext:f(),n=s;break;case Te.Param:a==="("?n=Te.ParamRegExp:X_.test(a)?f():(h(),n=Te.Static,a!=="*"&&a!=="?"&&a!=="+"&&l--);break;case Te.ParamRegExp:a===")"?u[u.length-1]=="\\"?u=u.slice(0,-1)+a:n=Te.ParamRegExpEnd:u+=a;break;case Te.ParamRegExpEnd:h(),n=Te.Static,a!=="*"&&a!=="?"&&a!=="+"&&l--,u="";break;default:e("Unknown state");break}}return n===Te.ParamRegExp&&e(`Unfinished custom RegExp for param "${c}"`),h(),o(),i}const xa="[^/]+?",eg={sensitive:!1,strict:!1,start:!0,end:!0};var je=(function(t){return t[t._multiplier=10]="_multiplier",t[t.Root=90]="Root",t[t.Segment=40]="Segment",t[t.SubSegment=30]="SubSegment",t[t.Static=40]="Static",t[t.Dynamic=20]="Dynamic",t[t.BonusCustomRegExp=10]="BonusCustomRegExp",t[t.BonusWildcard=-50]="BonusWildcard",t[t.BonusRepeatable=-20]="BonusRepeatable",t[t.BonusOptional=-8]="BonusOptional",t[t.BonusStrict=.7000000000000001]="BonusStrict",t[t.BonusCaseSensitive=.25]="BonusCaseSensitive",t})(je||{});const tg=/[.+*?^${}()[\]/\\]/g;function ng(t,e){const n=ee({},eg,e),s=[];let i=n.start?"^":"";const r=[];for(const c of t){const u=c.length?[]:[je.Root];n.strict&&!c.length&&(i+="/");for(let h=0;h<c.length;h++){const f=c[h];let p=je.Segment+(n.sensitive?je.BonusCaseSensitive:0);if(f.type===Cn.Static)h||(i+="/"),i+=f.value.replace(tg,"\\$&"),p+=je.Static;else if(f.type===Cn.Param){const{value:m,repeatable:E,optional:D,regexp:L}=f;r.push({name:m,repeatable:E,optional:D});const R=L||xa;if(R!==xa){p+=je.BonusCustomRegExp;try{`${R}`}catch(M){throw new Error(`Invalid custom RegExp for param "${m}" (${R}): `+M.message)}}let k=E?`((?:${R})(?:/(?:${R}))*)`:`(${R})`;h||(k=D&&c.length<2?`(?:/${k})`:"/"+k),D&&(k+="?"),i+=k,p+=je.Dynamic,D&&(p+=je.BonusOptional),E&&(p+=je.BonusRepeatable),R===".*"&&(p+=je.BonusWildcard)}u.push(p)}s.push(u)}if(n.strict&&n.end){const c=s.length-1;s[c][s[c].length-1]+=je.BonusStrict}n.strict||(i+="/?"),n.end?i+="$":n.strict&&!i.endsWith("/")&&(i+="(?:/|$)");const o=new RegExp(i,n.sensitive?"":"i");function l(c){const u=c.match(o),h={};if(!u)return null;for(let f=1;f<u.length;f++){const p=u[f]||"",m=r[f-1];h[m.name]=p&&m.repeatable?p.split("/"):p}return h}function a(c){let u="",h=!1;for(const f of t){(!h||!u.endsWith("/"))&&(u+="/"),h=!1;for(const p of f)if(p.type===Cn.Static)u+=p.value;else if(p.type===Cn.Param){const{value:m,repeatable:E,optional:D}=p,L=m in c?c[m]:"";if(gt(L)&&!E)throw new Error(`Provided param "${m}" is an array but it is not repeatable (* or + modifiers)`);const R=gt(L)?L.join("/"):L;if(!R)if(D)f.length<2&&(u.endsWith("/")?u=u.slice(0,-1):h=!0);else throw new Error(`Missing required param "${m}"`);u+=R}}return u||"/"}return{re:o,score:s,keys:r,parse:l,stringify:a}}function sg(t,e){let n=0;for(;n<t.length&&n<e.length;){const s=e[n]-t[n];if(s)return s;n++}return t.length<e.length?t.length===1&&t[0]===je.Static+je.Segment?-1:1:t.length>e.length?e.length===1&&e[0]===je.Static+je.Segment?1:-1:0}function th(t,e){let n=0;const s=t.score,i=e.score;for(;n<s.length&&n<i.length;){const r=sg(s[n],i[n]);if(r)return r;n++}if(Math.abs(i.length-s.length)===1){if(Pa(s))return 1;if(Pa(i))return-1}return i.length-s.length}function Pa(t){const e=t[t.length-1];return t.length>0&&e[e.length-1]<0}const ig={strict:!1,end:!0,sensitive:!1};function rg(t,e,n){const s=ng(Z_(t.path),n),i=ee(s,{record:t,parent:e,children:[],alias:[]});return e&&!i.record.aliasOf==!e.record.aliasOf&&e.children.push(i),i}function og(t,e){const n=[],s=new Map;e=wa(ig,e);function i(h){return s.get(h)}function r(h,f,p){const m=!p,E=Da(h);E.aliasOf=p&&p.record;const D=wa(e,h),L=[E];if("alias"in h){const M=typeof h.alias=="string"?[h.alias]:h.alias;for(const X of M)L.push(Da(ee({},E,{components:p?p.record.components:E.components,path:X,aliasOf:p?p.record:E})))}let R,k;for(const M of L){const{path:X}=M;if(f&&X[0]!=="/"){const ye=f.record.path,fe=ye[ye.length-1]==="/"?"":"/";M.path=f.record.path+(X&&fe+X)}if(R=rg(M,f,D),p?p.alias.push(R):(k=k||R,k!==R&&k.alias.push(R),m&&h.name&&!ka(R)&&o(h.name)),nh(R)&&a(R),E.children){const ye=E.children;for(let fe=0;fe<ye.length;fe++)r(ye[fe],R,p&&p.children[fe])}p=p||R}return k?()=>{o(k)}:Rs}function o(h){if(Ju(h)){const f=s.get(h);f&&(s.delete(h),n.splice(n.indexOf(f),1),f.children.forEach(o),f.alias.forEach(o))}else{const f=n.indexOf(h);f>-1&&(n.splice(f,1),h.record.name&&s.delete(h.record.name),h.children.forEach(o),h.alias.forEach(o))}}function l(){return n}function a(h){const f=cg(h,n);n.splice(f,0,h),h.record.name&&!ka(h)&&s.set(h.record.name,h)}function c(h,f){let p,m={},E,D;if("name"in h&&h.name){if(p=s.get(h.name),!p)throw Qn(ve.MATCHER_NOT_FOUND,{location:h});D=p.record.name,m=ee(Oa(f.params,p.keys.filter(k=>!k.optional).concat(p.parent?p.parent.keys.filter(k=>k.optional):[]).map(k=>k.name)),h.params&&Oa(h.params,p.keys.map(k=>k.name))),E=p.stringify(m)}else if(h.path!=null)E=h.path,p=n.find(k=>k.re.test(E)),p&&(m=p.parse(E),D=p.record.name);else{if(p=f.name?s.get(f.name):n.find(k=>k.re.test(f.path)),!p)throw Qn(ve.MATCHER_NOT_FOUND,{location:h,currentLocation:f});D=p.record.name,m=ee({},f.params,h.params),E=p.stringify(m)}const L=[];let R=p;for(;R;)L.unshift(R.record),R=R.parent;return{name:D,path:E,params:m,matched:L,meta:ag(L)}}t.forEach(h=>r(h));function u(){n.length=0,s.clear()}return{addRoute:r,resolve:c,removeRoute:o,clearRoutes:u,getRoutes:l,getRecordMatcher:i}}function Oa(t,e){const n={};for(const s of e)s in t&&(n[s]=t[s]);return n}function Da(t){const e={path:t.path,redirect:t.redirect,name:t.name,meta:t.meta||{},aliasOf:t.aliasOf,beforeEnter:t.beforeEnter,props:lg(t),children:t.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in t?t.components||null:t.component&&{default:t.component}};return Object.defineProperty(e,"mods",{value:{}}),e}function lg(t){const e={},n=t.props||!1;if("component"in t)e.default=n;else for(const s in t.components)e[s]=typeof n=="object"?n[s]:n;return e}function ka(t){for(;t;){if(t.record.aliasOf)return!0;t=t.parent}return!1}function ag(t){return t.reduce((e,n)=>ee(e,n.meta),{})}function cg(t,e){let n=0,s=e.length;for(;n!==s;){const r=n+s>>1;th(t,e[r])<0?s=r:n=r+1}const i=ug(t);return i&&(s=e.lastIndexOf(i,s-1)),s}function ug(t){let e=t;for(;e=e.parent;)if(nh(e)&&th(t,e)===0)return e}function nh({record:t}){return!!(t.name||t.components&&Object.keys(t.components).length||t.redirect)}function Ma(t){const e=Nt(cr),n=Nt(Zu),s=de(()=>{const a=Ht(t.to);return e.resolve(a)}),i=de(()=>{const{matched:a}=s.value,{length:c}=a,u=a[c-1],h=n.matched;if(!u||!h.length)return-1;const f=h.findIndex(Yn.bind(null,u));if(f>-1)return f;const p=La(a[c-2]);return c>1&&La(u)===p&&h[h.length-1].path!==p?h.findIndex(Yn.bind(null,a[c-2])):f}),r=de(()=>i.value>-1&&pg(n.params,s.value.params)),o=de(()=>i.value>-1&&i.value===n.matched.length-1&&Qu(n.params,s.value.params));function l(a={}){if(dg(a)){const c=e[Ht(t.replace)?"replace":"push"](Ht(t.to)).catch(Rs);return t.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:s,href:de(()=>s.value.href),isActive:r,isExactActive:o,navigate:l}}function hg(t){return t.length===1?t[0]:t}const fg=gu({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Ma,setup(t,{slots:e}){const n=nr(Ma(t)),{options:s}=Nt(cr),i=de(()=>({[Fa(t.activeClass,s.linkActiveClass,"router-link-active")]:n.isActive,[Fa(t.exactActiveClass,s.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const r=e.default&&hg(e.default(n));return t.custom?r:Vu("a",{"aria-current":n.isExactActive?t.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}}),sh=fg;function dg(t){if(!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)&&!t.defaultPrevented&&!(t.button!==void 0&&t.button!==0)){if(t.currentTarget&&t.currentTarget.getAttribute){const e=t.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(e))return}return t.preventDefault&&t.preventDefault(),!0}}function pg(t,e){for(const n in e){const s=e[n],i=t[n];if(typeof s=="string"){if(s!==i)return!1}else if(!gt(i)||i.length!==s.length||s.some((r,o)=>r.valueOf()!==i[o].valueOf()))return!1}return!0}function La(t){return t?t.aliasOf?t.aliasOf.path:t.path:""}const Fa=(t,e,n)=>t??e??n,_g=gu({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(t,{attrs:e,slots:n}){const s=Nt(po),i=de(()=>t.route||s.value),r=Nt(Aa,0),o=de(()=>{let c=Ht(r);const{matched:u}=i.value;let h;for(;(h=u[c])&&!h.components;)c++;return c}),l=de(()=>i.value.matched[o.value]);gi(Aa,de(()=>o.value+1)),gi(G_,l),gi(po,i);const a=at();return ws(()=>[a.value,l.value,t.name],([c,u,h],[f,p,m])=>{u&&(u.instances[h]=c,p&&p!==u&&c&&c===f&&(u.leaveGuards.size||(u.leaveGuards=p.leaveGuards),u.updateGuards.size||(u.updateGuards=p.updateGuards))),c&&u&&(!p||!Yn(u,p)||!f)&&(u.enterCallbacks[h]||[]).forEach(E=>E(c))},{flush:"post"}),()=>{const c=i.value,u=t.name,h=l.value,f=h&&h.components[u];if(!f)return Ba(n.default,{Component:f,route:c});const p=h.props[u],m=p?p===!0?c.params:typeof p=="function"?p(c):p:null,D=Vu(f,ee({},m,e,{onVnodeUnmounted:L=>{L.component.isUnmounted&&(h.instances[u]=null)},ref:a}));return Ba(n.default,{Component:D,route:c})||D}}});function Ba(t,e){if(!t)return null;const n=t(e);return n.length===1?n[0]:n}const ih=_g;function gg(t){const e=og(t.routes,t),n=t.parseQuery||V_,s=t.stringifyQuery||Ra,i=t.history,r=fs(),o=fs(),l=fs(),a=vd(Qt);let c=Qt;Mn&&t.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const u=kr.bind(null,C=>""+C),h=kr.bind(null,I_),f=kr.bind(null,Us);function p(C,P){let A,F;return Ju(C)?(A=e.getRecordMatcher(C),F=P):F=C,e.addRoute(F,A)}function m(C){const P=e.getRecordMatcher(C);P&&e.removeRoute(P)}function E(){return e.getRoutes().map(C=>C.record)}function D(C){return!!e.getRecordMatcher(C)}function L(C,P){if(P=ee({},P||a.value),typeof C=="string"){const g=Mr(n,C,P.path),v=e.resolve({path:g.path},P),b=i.createHref(g.fullPath);return ee(g,v,{params:f(v.params),hash:Us(g.hash),redirectedFrom:void 0,href:b})}let A;if(C.path!=null)A=ee({},C,{path:Mr(n,C.path,P.path).path});else{const g=ee({},C.params);for(const v in g)g[v]==null&&delete g[v];A=ee({},C,{params:h(g)}),P.params=h(P.params)}const F=e.resolve(A,P),z=C.hash||"";F.params=u(f(F.params));const d=A_(s,ee({},C,{hash:b_(z),path:F.path})),_=i.createHref(d);return ee({fullPath:d,hash:z,query:s===Ra?j_(C.query):C.query||{}},F,{redirectedFrom:void 0,href:_})}function R(C){return typeof C=="string"?Mr(n,C,a.value.path):ee({},C)}function k(C,P){if(c!==C)return Qn(ve.NAVIGATION_CANCELLED,{from:P,to:C})}function M(C){return fe(C)}function X(C){return M(ee(R(C),{replace:!0}))}function ye(C,P){const A=C.matched[C.matched.length-1];if(A&&A.redirect){const{redirect:F}=A;let z=typeof F=="function"?F(C,P):F;return typeof z=="string"&&(z=z.includes("?")||z.includes("#")?z=R(z):{path:z},z.params={}),ee({query:C.query,hash:C.hash,params:z.path!=null?{}:C.params},z)}}function fe(C,P){const A=c=L(C),F=a.value,z=C.state,d=C.force,_=C.replace===!0,g=ye(A,F);if(g)return fe(ee(R(g),{state:typeof g=="object"?ee({},z,g.state):z,force:d,replace:_}),P||A);const v=A;v.redirectedFrom=P;let b;return!d&&N_(s,F,A)&&(b=Qn(ve.NAVIGATION_DUPLICATED,{to:v,from:F}),Ue(F,F,!0,!1)),(b?Promise.resolve(b):tt(v,F)).catch(y=>Dt(y)?Dt(y,ve.NAVIGATION_GUARD_REDIRECT)?y:yt(y):Q(y,v,F)).then(y=>{if(y){if(Dt(y,ve.NAVIGATION_GUARD_REDIRECT))return fe(ee({replace:_},R(y.to),{state:typeof y.to=="object"?ee({},z,y.to.state):z,force:d}),P||v)}else y=Pt(v,F,!0,_,z);return ot(v,F,y),y})}function et(C,P){const A=k(C,P);return A?Promise.reject(A):Promise.resolve()}function mt(C){const P=pe.values().next().value;return P&&typeof P.runWithContext=="function"?P.runWithContext(C):C()}function tt(C,P){let A;const[F,z,d]=$_(C,P);A=Fr(F.reverse(),"beforeRouteLeave",C,P);for(const g of F)g.leaveGuards.forEach(v=>{A.push(Xt(v,C,P))});const _=et.bind(null,C,P);return A.push(_),Se(A).then(()=>{A=[];for(const g of r.list())A.push(Xt(g,C,P));return A.push(_),Se(A)}).then(()=>{A=Fr(z,"beforeRouteUpdate",C,P);for(const g of z)g.updateGuards.forEach(v=>{A.push(Xt(v,C,P))});return A.push(_),Se(A)}).then(()=>{A=[];for(const g of d)if(g.beforeEnter)if(gt(g.beforeEnter))for(const v of g.beforeEnter)A.push(Xt(v,C,P));else A.push(Xt(g.beforeEnter,C,P));return A.push(_),Se(A)}).then(()=>(C.matched.forEach(g=>g.enterCallbacks={}),A=Fr(d,"beforeRouteEnter",C,P,mt),A.push(_),Se(A))).then(()=>{A=[];for(const g of o.list())A.push(Xt(g,C,P));return A.push(_),Se(A)}).catch(g=>Dt(g,ve.NAVIGATION_CANCELLED)?g:Promise.reject(g))}function ot(C,P,A){l.list().forEach(F=>mt(()=>F(C,P,A)))}function Pt(C,P,A,F,z){const d=k(C,P);if(d)return d;const _=P===Qt,g=Mn?history.state:{};A&&(F||_?i.replace(C.fullPath,ee({scroll:_&&g&&g.scroll},z)):i.push(C.fullPath,z)),a.value=C,Ue(C,P,A,_),yt()}let nt;function fn(){nt||(nt=i.listen((C,P,A)=>{if(!be.listening)return;const F=L(C),z=ye(F,be.currentRoute.value);if(z){fe(ee(z,{replace:!0,force:!0}),F).catch(Rs);return}c=F;const d=a.value;Mn&&F_(Ta(d.fullPath,A.delta),ar()),tt(F,d).catch(_=>Dt(_,ve.NAVIGATION_ABORTED|ve.NAVIGATION_CANCELLED)?_:Dt(_,ve.NAVIGATION_GUARD_REDIRECT)?(fe(ee(R(_.to),{force:!0}),F).then(g=>{Dt(g,ve.NAVIGATION_ABORTED|ve.NAVIGATION_DUPLICATED)&&!A.delta&&A.type===ho.pop&&i.go(-1,!1)}).catch(Rs),Promise.reject()):(A.delta&&i.go(-A.delta,!1),Q(_,F,d))).then(_=>{_=_||Pt(F,d,!1),_&&(A.delta&&!Dt(_,ve.NAVIGATION_CANCELLED)?i.go(-A.delta,!1):A.type===ho.pop&&Dt(_,ve.NAVIGATION_ABORTED|ve.NAVIGATION_DUPLICATED)&&i.go(-1,!1)),ot(F,d,_)}).catch(Rs)}))}let Yt=fs(),we=fs(),Z;function Q(C,P,A){yt(C);const F=we.list();return F.length?F.forEach(z=>z(C,P,A)):console.error(C),Promise.reject(C)}function lt(){return Z&&a.value!==Qt?Promise.resolve():new Promise((C,P)=>{Yt.add([C,P])})}function yt(C){return Z||(Z=!C,fn(),Yt.list().forEach(([P,A])=>C?A(C):P()),Yt.reset()),C}function Ue(C,P,A,F){const{scrollBehavior:z}=t;if(!Mn||!z)return Promise.resolve();const d=!A&&B_(Ta(C.fullPath,0))||(F||!A)&&history.state&&history.state.scroll||null;return Yo().then(()=>z(C,P,d)).then(_=>_&&L_(_)).catch(_=>Q(_,C,P))}const N=C=>i.go(C);let q;const pe=new Set,be={currentRoute:a,listening:!0,addRoute:p,removeRoute:m,clearRoutes:e.clearRoutes,hasRoute:D,getRoutes:E,resolve:L,options:t,push:M,replace:X,go:N,back:()=>N(-1),forward:()=>N(1),beforeEach:r.add,beforeResolve:o.add,afterEach:l.add,onError:we.add,isReady:lt,install(C){C.component("RouterLink",sh),C.component("RouterView",ih),C.config.globalProperties.$router=be,Object.defineProperty(C.config.globalProperties,"$route",{enumerable:!0,get:()=>Ht(a)}),Mn&&!q&&a.value===Qt&&(q=!0,M(i.location).catch(F=>{}));const P={};for(const F in Qt)Object.defineProperty(P,F,{get:()=>a.value[F],enumerable:!0});C.provide(cr,be),C.provide(Zu,ru(P)),C.provide(po,a);const A=C.unmount;pe.add(C),C.unmount=function(){pe.delete(C),pe.size<1&&(c=Qt,nt&&nt(),nt=null,a.value=Qt,q=!1,Z=!1),A()}}};function Se(C){return C.reduce((P,A)=>P.then(()=>mt(A)),Promise.resolve())}return be}function mg(){return Nt(cr)}const rh=(t,e)=>{const n=t.__vccOpts||t;for(const[s,i]of e)n[s]=i;return n},yg={class:"app-header"},vg={class:"app-main"},Cg={__name:"App",setup(t){return(e,n)=>(qn(),oo(Xe,null,[_e("header",yg,[Be(Ht(sh),{to:"/",class:"brand"},{default:du(()=>[...n[0]||(n[0]=[_e("span",{class:"brand__icon","aria-hidden":"true"},"🃏",-1),_e("span",{class:"brand__name"},"Scrum Poker",-1)])]),_:1})]),_e("main",vg,[Be(Ht(ih))]),n[1]||(n[1]=_e("footer",{class:"app-footer"},[_e("span",null,"Planning Poker en tiempo real · estima con tu equipo")],-1))],64))}},Eg=rh(Cg,[["__scopeId","data-v-bda16b46"]]),bg="modulepreload",wg=function(t){return"/scrum-poker/"+t},Ha={},Sg=function(e,n,s){let i=Promise.resolve();if(n&&n.length>0){let o=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),a=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=o(n.map(c=>{if(c=wg(c),c in Ha)return;Ha[c]=!0;const u=c.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":bg,u||(f.as="script"),f.crossOrigin="",f.href=c,a&&f.setAttribute("nonce",a),document.head.appendChild(f),u)return new Promise((p,m)=>{f.addEventListener("load",p),f.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return i.then(o=>{for(const l of o||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})};function Ig(){return crypto.randomUUID().replace(/-/g,"").slice(0,6).toLowerCase()}function Tg(){return crypto.randomUUID()}const Ua="scrum-poker:playerId",oh="scrum-poker:playerName",Rg=at(Ag()),_o=at(localStorage.getItem(oh)??"");function Ag(){let t=localStorage.getItem(Ua);return t||(t=Tg(),localStorage.setItem(Ua,t)),t}function Ng(t){_o.value=t.trim(),localStorage.setItem(oh,_o.value)}function xg(){return{playerId:Rg,playerName:_o,setPlayerName:Ng}}const Pg=()=>{};var Wa={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lh={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const S=function(t,e){if(!t)throw is(e)},is=function(t){return new Error("Firebase Database ("+lh.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ah=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Og=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],l=t[n++],a=((i&7)<<18|(r&63)<<12|(o&63)<<6|l&63)-65536;e[s++]=String.fromCharCode(55296+(a>>10)),e[s++]=String.fromCharCode(56320+(a&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},sl={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,l=o?t[i+1]:0,a=i+2<t.length,c=a?t[i+2]:0,u=r>>2,h=(r&3)<<4|l>>4;let f=(l&15)<<2|c>>6,p=c&63;a||(p=64,o||(f=64)),s.push(n[u],n[h],n[f],n[p])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(ah(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Og(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],l=i<t.length?n[t.charAt(i)]:0;++i;const c=i<t.length?n[t.charAt(i)]:64;++i;const h=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||l==null||c==null||h==null)throw new Dg;const f=r<<2|l>>4;if(s.push(f),c!==64){const p=l<<4&240|c>>2;if(s.push(p),h!==64){const m=c<<6&192|h;s.push(m)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Dg extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const ch=function(t){const e=ah(t);return sl.encodeByteArray(e,!0)},Ai=function(t){return ch(t).replace(/\./g,"")},go=function(t){try{return sl.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kg(t){return uh(void 0,t)}function uh(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!Mg(n)||(t[n]=uh(t[n],e[n]));return t}function Mg(t){return t!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lg(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fg=()=>Lg().__FIREBASE_DEFAULTS__,Bg=()=>{if(typeof process>"u"||typeof Wa>"u")return;const t=Wa.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},Hg=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&go(t[1]);return e&&JSON.parse(e)},hh=()=>{try{return Pg()||Fg()||Bg()||Hg()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Ug=t=>{var e,n;return(n=(e=hh())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},Wg=t=>{const e=Ug(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},fh=()=>{var t;return(t=hh())===null||t===void 0?void 0:t.config};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rt{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function il(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Vg(t){return(await fetch(t,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jg(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},t);return[Ai(JSON.stringify(n)),Ai(JSON.stringify(o)),""].join(".")}const As={};function Gg(){const t={prod:[],emulator:[]};for(const e of Object.keys(As))As[e]?t.emulator.push(e):t.prod.push(e);return t}function $g(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let Va=!1;function Kg(t,e){if(typeof window>"u"||typeof document>"u"||!il(window.location.host)||As[t]===e||As[t]||Va)return;As[t]=e;function n(f){return`__firebase__banner__${f}`}const s="__firebase__banner",r=Gg().prod.length>0;function o(){const f=document.getElementById(s);f&&f.remove()}function l(f){f.style.display="flex",f.style.background="#7faaf0",f.style.position="fixed",f.style.bottom="5px",f.style.left="5px",f.style.padding=".5em",f.style.borderRadius="5px",f.style.alignItems="center"}function a(f,p){f.setAttribute("width","24"),f.setAttribute("id",p),f.setAttribute("height","24"),f.setAttribute("viewBox","0 0 24 24"),f.setAttribute("fill","none"),f.style.marginLeft="-6px"}function c(){const f=document.createElement("span");return f.style.cursor="pointer",f.style.marginLeft="16px",f.style.fontSize="24px",f.innerHTML=" &times;",f.onclick=()=>{Va=!0,o()},f}function u(f,p){f.setAttribute("id",p),f.innerText="Learn more",f.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",f.setAttribute("target","__blank"),f.style.paddingLeft="5px",f.style.textDecoration="underline"}function h(){const f=$g(s),p=n("text"),m=document.getElementById(p)||document.createElement("span"),E=n("learnmore"),D=document.getElementById(E)||document.createElement("a"),L=n("preprendIcon"),R=document.getElementById(L)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(f.created){const k=f.element;l(k),u(D,E);const M=c();a(R,L),k.append(R,m,D,M),document.body.appendChild(k)}r?(m.innerText="Preview backend disconnected.",R.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(R.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,m.innerText="Preview backend running in this workspace."),m.setAttribute("id",p)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",h):h()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qg(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function dh(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(qg())}function zg(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Yg(){return lh.NODE_ADMIN===!0}function Qg(){try{return typeof indexedDB=="object"}catch{return!1}}function Jg(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)===null||r===void 0?void 0:r.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xg="FirebaseError";class si extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=Xg,Object.setPrototypeOf(this,si.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ph.prototype.create)}}class ph{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?Zg(r,s):"Error",l=`${this.serviceName}: ${o} (${i}).`;return new si(i,l,s)}}function Zg(t,e){return t.replace(em,(n,s)=>{const i=e[s];return i!=null?String(i):`<${s}?>`})}const em=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ws(t){return JSON.parse(t)}function Re(t){return JSON.stringify(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _h=function(t){let e={},n={},s={},i="";try{const r=t.split(".");e=Ws(go(r[0])||""),n=Ws(go(r[1])||""),i=r[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:i}},tm=function(t){const e=_h(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},nm=function(t){const e=_h(t).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xt(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function Jn(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function mo(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Ni(t,e,n){const s={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]=e.call(n,t[i],i,t));return s}function xi(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if(ja(r)&&ja(o)){if(!xi(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function ja(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sm(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class im{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let h=0;h<16;h++)s[h]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let h=0;h<16;h++)s[h]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let h=16;h<80;h++){const f=s[h-3]^s[h-8]^s[h-14]^s[h-16];s[h]=(f<<1|f>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],l=this.chain_[3],a=this.chain_[4],c,u;for(let h=0;h<80;h++){h<40?h<20?(c=l^r&(o^l),u=1518500249):(c=r^o^l,u=1859775393):h<60?(c=r&o|l&(r|o),u=2400959708):(c=r^o^l,u=3395469782);const f=(i<<5|i>>>27)+c+a+u+s[h]&4294967295;a=l,l=o,o=(r<<30|r>>>2)&4294967295,r=i,i=f}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+l&4294967295,this.chain_[4]=this.chain_[4]+a&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<n;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<n;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function Xn(t,e){return`${t} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rm=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,S(s<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},ur=function(t){let e=0;for(let n=0;n<t.length;n++){const s=t.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hn(t){return t&&t._delegate?t._delegate:t}class Vs{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class om{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Rt;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(am(e))try{this.getOrInitializeService({instanceIdentifier:mn})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=mn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=mn){return this.instances.has(e)}getOptions(e=mn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(r);s===l&&o.resolve(i)}return i}onInit(e,n){var s;const i=this.normalizeInstanceIdentifier(n),r=(s=this.onInitCallbacks.get(i))!==null&&s!==void 0?s:new Set;r.add(e),this.onInitCallbacks.set(i,r);const o=this.instances.get(i);return o&&e(o,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:lm(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=mn){return this.component?this.component.multipleInstances?e:mn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function lm(t){return t===mn?void 0:t}function am(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cm{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new om(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var he;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(he||(he={}));const um={debug:he.DEBUG,verbose:he.VERBOSE,info:he.INFO,warn:he.WARN,error:he.ERROR,silent:he.SILENT},hm=he.INFO,fm={[he.DEBUG]:"log",[he.VERBOSE]:"log",[he.INFO]:"info",[he.WARN]:"warn",[he.ERROR]:"error"},dm=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=fm[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class gh{constructor(e){this.name=e,this._logLevel=hm,this._logHandler=dm,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in he))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?um[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,he.DEBUG,...e),this._logHandler(this,he.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,he.VERBOSE,...e),this._logHandler(this,he.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,he.INFO,...e),this._logHandler(this,he.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,he.WARN,...e),this._logHandler(this,he.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,he.ERROR,...e),this._logHandler(this,he.ERROR,...e)}}const pm=(t,e)=>e.some(n=>t instanceof n);let Ga,$a;function _m(){return Ga||(Ga=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function gm(){return $a||($a=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const mh=new WeakMap,yo=new WeakMap,yh=new WeakMap,Br=new WeakMap,rl=new WeakMap;function mm(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(tn(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&mh.set(n,t)}).catch(()=>{}),rl.set(e,t),e}function ym(t){if(yo.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});yo.set(t,e)}let vo={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return yo.get(t);if(e==="objectStoreNames")return t.objectStoreNames||yh.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return tn(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function vm(t){vo=t(vo)}function Cm(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(Hr(this),e,...n);return yh.set(s,e.sort?e.sort():[e]),tn(s)}:gm().includes(t)?function(...e){return t.apply(Hr(this),e),tn(mh.get(this))}:function(...e){return tn(t.apply(Hr(this),e))}}function Em(t){return typeof t=="function"?Cm(t):(t instanceof IDBTransaction&&ym(t),pm(t,_m())?new Proxy(t,vo):t)}function tn(t){if(t instanceof IDBRequest)return mm(t);if(Br.has(t))return Br.get(t);const e=Em(t);return e!==t&&(Br.set(t,e),rl.set(e,t)),e}const Hr=t=>rl.get(t);function bm(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),l=tn(o);return s&&o.addEventListener("upgradeneeded",a=>{s(tn(o.result),a.oldVersion,a.newVersion,tn(o.transaction),a)}),n&&o.addEventListener("blocked",a=>n(a.oldVersion,a.newVersion,a)),l.then(a=>{r&&a.addEventListener("close",()=>r()),i&&a.addEventListener("versionchange",c=>i(c.oldVersion,c.newVersion,c))}).catch(()=>{}),l}const wm=["get","getKey","getAll","getAllKeys","count"],Sm=["put","add","delete","clear"],Ur=new Map;function Ka(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Ur.get(e))return Ur.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=Sm.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||wm.includes(n)))return;const r=async function(o,...l){const a=this.transaction(o,i?"readwrite":"readonly");let c=a.store;return s&&(c=c.index(l.shift())),(await Promise.all([c[n](...l),i&&a.done]))[0]};return Ur.set(e,r),r}vm(t=>({...t,get:(e,n,s)=>Ka(e,n)||t.get(e,n,s),has:(e,n)=>!!Ka(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Im{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Tm(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Tm(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Co="@firebase/app",qa="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $t=new gh("@firebase/app"),Rm="@firebase/app-compat",Am="@firebase/analytics-compat",Nm="@firebase/analytics",xm="@firebase/app-check-compat",Pm="@firebase/app-check",Om="@firebase/auth",Dm="@firebase/auth-compat",km="@firebase/database",Mm="@firebase/data-connect",Lm="@firebase/database-compat",Fm="@firebase/functions",Bm="@firebase/functions-compat",Hm="@firebase/installations",Um="@firebase/installations-compat",Wm="@firebase/messaging",Vm="@firebase/messaging-compat",jm="@firebase/performance",Gm="@firebase/performance-compat",$m="@firebase/remote-config",Km="@firebase/remote-config-compat",qm="@firebase/storage",zm="@firebase/storage-compat",Ym="@firebase/firestore",Qm="@firebase/ai",Jm="@firebase/firestore-compat",Xm="firebase",Zm="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Eo="[DEFAULT]",ey={[Co]:"fire-core",[Rm]:"fire-core-compat",[Nm]:"fire-analytics",[Am]:"fire-analytics-compat",[Pm]:"fire-app-check",[xm]:"fire-app-check-compat",[Om]:"fire-auth",[Dm]:"fire-auth-compat",[km]:"fire-rtdb",[Mm]:"fire-data-connect",[Lm]:"fire-rtdb-compat",[Fm]:"fire-fn",[Bm]:"fire-fn-compat",[Hm]:"fire-iid",[Um]:"fire-iid-compat",[Wm]:"fire-fcm",[Vm]:"fire-fcm-compat",[jm]:"fire-perf",[Gm]:"fire-perf-compat",[$m]:"fire-rc",[Km]:"fire-rc-compat",[qm]:"fire-gcs",[zm]:"fire-gcs-compat",[Ym]:"fire-fst",[Jm]:"fire-fst-compat",[Qm]:"fire-vertex","fire-js":"fire-js",[Xm]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pi=new Map,ty=new Map,bo=new Map;function za(t,e){try{t.container.addComponent(e)}catch(n){$t.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Oi(t){const e=t.name;if(bo.has(e))return $t.debug(`There were multiple attempts to register component ${e}.`),!1;bo.set(e,t);for(const n of Pi.values())za(n,t);for(const n of ty.values())za(n,t);return!0}function ny(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function sy(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iy={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},nn=new ph("app","Firebase",iy);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ry{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Vs("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw nn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oy=Zm;function vh(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s=Object.assign({name:Eo,automaticDataCollectionEnabled:!0},e),i=s.name;if(typeof i!="string"||!i)throw nn.create("bad-app-name",{appName:String(i)});if(n||(n=fh()),!n)throw nn.create("no-options");const r=Pi.get(i);if(r){if(xi(n,r.options)&&xi(s,r.config))return r;throw nn.create("duplicate-app",{appName:i})}const o=new cm(i);for(const a of bo.values())o.addComponent(a);const l=new ry(n,s,o);return Pi.set(i,l),l}function ly(t=Eo){const e=Pi.get(t);if(!e&&t===Eo&&fh())return vh();if(!e)throw nn.create("no-app",{appName:t});return e}function jn(t,e,n){var s;let i=(s=ey[t])!==null&&s!==void 0?s:t;n&&(i+=`-${n}`);const r=i.match(/\s|\//),o=e.match(/\s|\//);if(r||o){const l=[`Unable to register library "${i}" with version "${e}":`];r&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&o&&l.push("and"),o&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),$t.warn(l.join(" "));return}Oi(new Vs(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ay="firebase-heartbeat-database",cy=1,js="firebase-heartbeat-store";let Wr=null;function Ch(){return Wr||(Wr=bm(ay,cy,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(js)}catch(n){console.warn(n)}}}}).catch(t=>{throw nn.create("idb-open",{originalErrorMessage:t.message})})),Wr}async function uy(t){try{const n=(await Ch()).transaction(js),s=await n.objectStore(js).get(Eh(t));return await n.done,s}catch(e){if(e instanceof si)$t.warn(e.message);else{const n=nn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});$t.warn(n.message)}}}async function Ya(t,e){try{const s=(await Ch()).transaction(js,"readwrite");await s.objectStore(js).put(e,Eh(t)),await s.done}catch(n){if(n instanceof si)$t.warn(n.message);else{const s=nn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});$t.warn(s.message)}}}function Eh(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hy=1024,fy=30;class dy{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new _y(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=Qa();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>fy){const o=gy(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){$t.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Qa(),{heartbeatsToSend:s,unsentEntries:i}=py(this._heartbeatsCache.heartbeats),r=Ai(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return $t.warn(n),""}}}function Qa(){return new Date().toISOString().substring(0,10)}function py(t,e=hy){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),Ja(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Ja(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class _y{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Qg()?Jg().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await uy(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Ya(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Ya(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function Ja(t){return Ai(JSON.stringify({version:2,heartbeats:t})).length}function gy(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function my(t){Oi(new Vs("platform-logger",e=>new Im(e),"PRIVATE")),Oi(new Vs("heartbeat",e=>new dy(e),"PRIVATE")),jn(Co,qa,t),jn(Co,qa,"esm2017"),jn("fire-js","")}my("");var Xa={};const Za="@firebase/database",ec="1.0.20";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let bh="";function yy(t){bh=t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vy{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Re(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:Ws(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cy{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return xt(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wh=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new vy(e)}}catch{}return new Cy},En=wh("localStorage"),Ey=wh("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gn=new gh("@firebase/database"),by=(function(){let t=1;return function(){return t++}})(),Sh=function(t){const e=rm(t),n=new im;n.update(e);const s=n.digest();return sl.encodeByteArray(s)},ii=function(...t){let e="";for(let n=0;n<t.length;n++){const s=t[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=ii.apply(null,s):typeof s=="object"?e+=Re(s):e+=s,e+=" "}return e};let Ns=null,tc=!0;const wy=function(t,e){S(!0,"Can't turn on custom loggers persistently."),Gn.logLevel=he.VERBOSE,Ns=Gn.log.bind(Gn)},xe=function(...t){if(tc===!0&&(tc=!1,Ns===null&&Ey.get("logging_enabled")===!0&&wy()),Ns){const e=ii.apply(null,t);Ns(e)}},ri=function(t){return function(...e){xe(t,...e)}},wo=function(...t){const e="FIREBASE INTERNAL ERROR: "+ii(...t);Gn.error(e)},Kt=function(...t){const e=`FIREBASE FATAL ERROR: ${ii(...t)}`;throw Gn.error(e),new Error(e)},qe=function(...t){const e="FIREBASE WARNING: "+ii(...t);Gn.warn(e)},Sy=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&qe("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},hr=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},Iy=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},Zn="[MIN_NAME]",In="[MAX_NAME]",An=function(t,e){if(t===e)return 0;if(t===Zn||e===In)return-1;if(e===Zn||t===In)return 1;{const n=nc(t),s=nc(e);return n!==null?s!==null?n-s===0?t.length-e.length:n-s:-1:s!==null?1:t<e?-1:1}},Ty=function(t,e){return t===e?0:t<e?-1:1},ds=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+Re(e))},ol=function(t){if(typeof t!="object"||t===null)return Re(t);const e=[];for(const s in t)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=Re(e[s]),n+=":",n+=ol(t[e[s]]);return n+="}",n},Ih=function(t,e){const n=t.length;if(n<=e)return[t];const s=[];for(let i=0;i<n;i+=e)i+e>n?s.push(t.substring(i,n)):s.push(t.substring(i,i+e));return s};function Pe(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const Th=function(t){S(!hr(t),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let i,r,o,l,a;t===0?(r=0,o=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-s)?(l=Math.min(Math.floor(Math.log(t)/Math.LN2),s),r=l+s,o=Math.round(t*Math.pow(2,n-l)-Math.pow(2,n))):(r=0,o=Math.round(t/Math.pow(2,1-s-n))));const c=[];for(a=n;a;a-=1)c.push(o%2?1:0),o=Math.floor(o/2);for(a=e;a;a-=1)c.push(r%2?1:0),r=Math.floor(r/2);c.push(i?1:0),c.reverse();const u=c.join("");let h="";for(a=0;a<64;a+=8){let f=parseInt(u.substr(a,8),2).toString(16);f.length===1&&(f="0"+f),h=h+f}return h.toLowerCase()},Ry=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},Ay=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function Ny(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const s=new Error(t+" at "+e._path.toString()+": "+n);return s.code=t.toUpperCase(),s}const xy=new RegExp("^-?(0*)\\d{1,10}$"),Py=-2147483648,Oy=2147483647,nc=function(t){if(xy.test(t)){const e=Number(t);if(e>=Py&&e<=Oy)return e}return null},rs=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw qe("Exception was thrown by user callback.",n),e},Math.floor(0))}},Dy=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},xs=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ky{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,sy(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n==null?void 0:n.getImmediate({optional:!0}),this.appCheck||n==null||n.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)===null||n===void 0||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){qe(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class My{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(xe("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',qe(e)}}class yi{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}yi.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ll="5",Rh="v",Ah="s",Nh="r",xh="f",Ph=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Oh="ls",Dh="p",So="ac",kh="websocket",Mh="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lh{constructor(e,n,s,i,r=!1,o="",l=!1,a=!1,c=null){this.secure=n,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=l,this.isUsingEmulator=a,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=En.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&En.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function Ly(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function Fh(t,e,n){S(typeof e=="string","typeof type must == string"),S(typeof n=="object","typeof params must == object");let s;if(e===kh)s=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===Mh)s=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);Ly(t)&&(n.ns=t.namespace);const i=[];return Pe(n,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fy{constructor(){this.counters_={}}incrementCounter(e,n=1){xt(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return kg(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vr={},jr={};function al(t){const e=t.toString();return Vr[e]||(Vr[e]=new Fy),Vr[e]}function By(t,e){const n=t.toString();return jr[n]||(jr[n]=e()),jr[n]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hy{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&rs(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sc="start",Uy="close",Wy="pLPCommand",Vy="pRTLPCB",Bh="id",Hh="pw",Uh="ser",jy="cb",Gy="seg",$y="ts",Ky="d",qy="dframe",Wh=1870,Vh=30,zy=Wh-Vh,Yy=25e3,Qy=3e4;class Ln{constructor(e,n,s,i,r,o,l){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=l,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=ri(e),this.stats_=al(n),this.urlFn=a=>(this.appCheckToken&&(a[So]=this.appCheckToken),Fh(n,Mh,a))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new Hy(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(Qy)),Iy(()=>{if(this.isClosed_)return;this.scriptTagHolder=new cl((...r)=>{const[o,l,a,c,u]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===sc)this.id=l,this.password=a;else if(o===Uy)l?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(l,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,l]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,l)},()=>{this.onClosed_()},this.urlFn);const s={};s[sc]="t",s[Uh]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[jy]=this.scriptTagHolder.uniqueCallbackIdentifier),s[Rh]=ll,this.transportSessionId&&(s[Ah]=this.transportSessionId),this.lastSessionId&&(s[Oh]=this.lastSessionId),this.applicationId&&(s[Dh]=this.applicationId),this.appCheckToken&&(s[So]=this.appCheckToken),typeof location<"u"&&location.hostname&&Ph.test(location.hostname)&&(s[Nh]=xh);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Ln.forceAllow_=!0}static forceDisallow(){Ln.forceDisallow_=!0}static isAvailable(){return Ln.forceAllow_?!0:!Ln.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!Ry()&&!Ay()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=Re(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=ch(n),i=Ih(s,zy);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[qy]="t",s[Bh]=e,s[Hh]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=Re(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class cl{constructor(e,n,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=by(),window[Wy+this.uniqueCallbackIdentifier]=e,window[Vy+this.uniqueCallbackIdentifier]=n,this.myIFrame=cl.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(l){xe("frame writing exception"),l.stack&&xe(l.stack),xe(l)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||xe("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[Bh]=this.myID,e[Hh]=this.myPW,e[Uh]=this.currentSerial;let n=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+Vh+s.length<=Wh;){const o=this.pendingSegs.shift();s=s+"&"+Gy+i+"="+o.seg+"&"+$y+i+"="+o.ts+"&"+Ky+i+"="+o.d,i++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(s,Math.floor(Yy)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{xe("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jy=16384,Xy=45e3;let Di=null;typeof MozWebSocket<"u"?Di=MozWebSocket:typeof WebSocket<"u"&&(Di=WebSocket);class ct{constructor(e,n,s,i,r,o,l){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=ri(this.connId),this.stats_=al(n),this.connURL=ct.connectionURL_(n,o,l,i,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,i,r){const o={};return o[Rh]=ll,typeof location<"u"&&location.hostname&&Ph.test(location.hostname)&&(o[Nh]=xh),n&&(o[Ah]=n),s&&(o[Oh]=s),i&&(o[So]=i),r&&(o[Dh]=r),Fh(e,kh,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,En.set("previous_websocket_failure",!0);try{let s;Yg(),this.mySock=new Di(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){ct.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&Di!==null&&!ct.forceDisallow_}static previouslyFailed(){return En.isInMemoryStorage||En.get("previous_websocket_failure")===!0}markConnectionHealthy(){En.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=Ws(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(S(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=Re(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Ih(n,Jy);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(Xy))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}ct.responsesRequiredToBeHealthy=2;ct.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gs{static get ALL_TRANSPORTS(){return[Ln,ct]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const n=ct&&ct.isAvailable();let s=n&&!ct.previouslyFailed();if(e.webSocketOnly&&(n||qe("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[ct];else{const i=this.transports_=[];for(const r of Gs.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);Gs.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}Gs.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zy=6e4,ev=5e3,tv=10*1024,nv=100*1024,Gr="t",ic="d",sv="s",rc="r",iv="e",oc="o",lc="a",ac="n",cc="p",rv="h";class ov{constructor(e,n,s,i,r,o,l,a,c,u){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=l,this.onDisconnect_=a,this.onKill_=c,this.lastSessionId=u,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=ri("c:"+this.id+":"),this.transportManager_=new Gs(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=xs(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>nv?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>tv?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Gr in e){const n=e[Gr];n===lc?this.upgradeIfSecondaryHealthy_():n===rc?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===oc&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=ds("t",e),s=ds("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:cc,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:lc,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:ac,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=ds("t",e),s=ds("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=ds(Gr,e);if(ic in e){const s=e[ic];if(n===rv){const i=Object.assign({},s);this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===ac){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===sv?this.onConnectionShutdown_(s):n===rc?this.onReset_(s):n===iv?wo("Server Error: "+s):n===oc?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):wo("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),ll!==s&&qe("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),xs(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(Zy))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):xs(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(ev))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:cc,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(En.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jh{put(e,n,s,i){}merge(e,n,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gh{constructor(e){this.allowedEvents_=e,this.listeners_={},S(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){S(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ki extends Gh{static getInstance(){return new ki}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!dh()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return S(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uc=32,hc=768;class ie{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function J(){return new ie("")}function G(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function on(t){return t.pieces_.length-t.pieceNum_}function ae(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new ie(t.pieces_,e)}function ul(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function lv(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function $s(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function $h(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new ie(e,0)}function ge(t,e){const n=[];for(let s=t.pieceNum_;s<t.pieces_.length;s++)n.push(t.pieces_[s]);if(e instanceof ie)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&n.push(s[i])}return new ie(n,0)}function $(t){return t.pieceNum_>=t.pieces_.length}function $e(t,e){const n=G(t),s=G(e);if(n===null)return e;if(n===s)return $e(ae(t),ae(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function av(t,e){const n=$s(t,0),s=$s(e,0);for(let i=0;i<n.length&&i<s.length;i++){const r=An(n[i],s[i]);if(r!==0)return r}return n.length===s.length?0:n.length<s.length?-1:1}function hl(t,e){if(on(t)!==on(e))return!1;for(let n=t.pieceNum_,s=e.pieceNum_;n<=t.pieces_.length;n++,s++)if(t.pieces_[n]!==e.pieces_[s])return!1;return!0}function st(t,e){let n=t.pieceNum_,s=e.pieceNum_;if(on(t)>on(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class cv{constructor(e,n){this.errorPrefix_=n,this.parts_=$s(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=ur(this.parts_[s]);Kh(this)}}function uv(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=ur(e),Kh(t)}function hv(t){const e=t.parts_.pop();t.byteLength_-=ur(e),t.parts_.length>0&&(t.byteLength_-=1)}function Kh(t){if(t.byteLength_>hc)throw new Error(t.errorPrefix_+"has a key path longer than "+hc+" bytes ("+t.byteLength_+").");if(t.parts_.length>uc)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+uc+") or object contains a cycle "+yn(t))}function yn(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fl extends Gh{static getInstance(){return new fl}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return S(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ps=1e3,fv=300*1e3,fc=30*1e3,dv=1.3,pv=3e4,_v="server_kill",dc=3;class Ut extends jh{constructor(e,n,s,i,r,o,l,a){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=l,this.authOverride_=a,this.id=Ut.nextPersistentConnectionId_++,this.log_=ri("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=ps,this.maxReconnectDelay_=fv,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,a)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");fl.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&ki.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const i=++this.requestNumber_,r={r:i,a:e,b:n};this.log_(Re(r)),S(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const n=new Rt,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const l=o.d;o.s==="ok"?n.resolve(l):n.reject(l)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),n.promise}listen(e,n,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),S(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),S(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const l={onComplete:i,hashFn:n,query:e,tag:s};this.listens.get(o).set(r,l),this.connected_&&this.sendListen_(l)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=n._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,l=>{const a=l.d,c=l.s;Ut.warnOnListenWarnings_(a,n),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",l),c!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(c,a))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&xt(e,"w")){const s=Jn(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',r=n._path.toString();qe(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||nm(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=fc)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=tm(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),S(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,n)}sendUnlisten_(e,n,s,i){this.log_("Unlisten on "+e+" for "+n);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,i){const r={p:n,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,n,s,i){this.putInternal("p",e,n,s,i)}merge(e,n,s,i){this.putInternal("m",e,n,s,i)}putInternal(e,n,s,i,r){this.initConnection_();const o={p:n,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const l=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(l):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,r=>{this.log_(n+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Re(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):wo("Unrecognized action received from server: "+Re(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){S(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=ps,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=ps,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>pv&&(this.reconnectDelay_=ps),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*dv)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+Ut.nextConnectionId_++,r=this.lastSessionId;let o=!1,l=null;const a=function(){l?l.close():(o=!0,s())},c=function(h){S(l,"sendRequest call when we're not connected not allowed."),l.sendRequest(h)};this.realtime_={close:a,sendRequest:c};const u=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[h,f]=await Promise.all([this.authTokenProvider_.getToken(u),this.appCheckTokenProvider_.getToken(u)]);o?xe("getToken() completed but was canceled"):(xe("getToken() completed. Creating connection."),this.authToken_=h&&h.accessToken,this.appCheckToken_=f&&f.token,l=new ov(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,p=>{qe(p+" ("+this.repoInfo_.toString()+")"),this.interrupt(_v)},r))}catch(h){this.log_("Failed to get token: "+h),o||(this.repoInfo_.nodeAdmin&&qe(h),a())}}}interrupt(e){xe("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){xe("Resuming connection for reason: "+e),delete this.interruptReasons_[e],mo(this.interruptReasons_)&&(this.reconnectDelay_=ps,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(r=>ol(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const s=new ie(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(n),r.delete(n),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,n){xe("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=dc&&(this.reconnectDelay_=fc,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){xe("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=dc&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+bh.replace(/\./g,"-")]=1,dh()?e["framework.cordova"]=1:zg()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=ki.getInstance().currentlyOnline();return mo(this.interruptReasons_)&&e}}Ut.nextPersistentConnectionId_=0;Ut.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class K{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new K(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fr{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new K(Zn,e),i=new K(Zn,n);return this.compare(s,i)!==0}minPost(){return K.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let di;class qh extends fr{static get __EMPTY_NODE(){return di}static set __EMPTY_NODE(e){di=e}compare(e,n){return An(e.name,n.name)}isDefinedOn(e){throw is("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return K.MIN}maxPost(){return new K(In,di)}makePost(e,n){return S(typeof e=="string","KeyIndex indexValue must always be a string."),new K(e,di)}toString(){return".key"}}const $n=new qh;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pi{constructor(e,n,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?s(e.key,n):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class Ne{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??Ne.RED,this.left=i??Qe.EMPTY_NODE,this.right=r??Qe.EMPTY_NODE}copy(e,n,s,i,r){return new Ne(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return Qe.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,i;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return Qe.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,Ne.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,Ne.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}Ne.RED=!0;Ne.BLACK=!1;class gv{copy(e,n,s,i,r){return this}insert(e,n,s){return new Ne(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class Qe{constructor(e,n=Qe.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new Qe(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,Ne.BLACK,null,null))}remove(e){return new Qe(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,Ne.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,i=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new pi(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new pi(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new pi(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new pi(this.root_,null,this.comparator_,!0,e)}}Qe.EMPTY_NODE=new gv;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mv(t,e){return An(t.name,e.name)}function dl(t,e){return An(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Io;function yv(t){Io=t}const zh=function(t){return typeof t=="number"?"number:"+Th(t):"string:"+t},Yh=function(t){if(t.isLeafNode()){const e=t.val();S(typeof e=="string"||typeof e=="number"||typeof e=="object"&&xt(e,".sv"),"Priority must be a string or number.")}else S(t===Io||t.isEmpty(),"priority of unexpected type.");S(t===Io||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let pc;class Ae{static set __childrenNodeConstructor(e){pc=e}static get __childrenNodeConstructor(){return pc}constructor(e,n=Ae.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,S(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),Yh(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new Ae(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:Ae.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return $(e)?this:G(e)===".priority"?this.priorityNode_:Ae.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:Ae.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=G(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:(S(s!==".priority"||on(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,Ae.__childrenNodeConstructor.EMPTY_NODE.updateChild(ae(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+zh(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=Th(this.value_):e+=this.value_,this.lazyHash_=Sh(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===Ae.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof Ae.__childrenNodeConstructor?-1:(S(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,i=Ae.VALUE_TYPE_ORDER.indexOf(n),r=Ae.VALUE_TYPE_ORDER.indexOf(s);return S(i>=0,"Unknown leaf type: "+n),S(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}Ae.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Qh,Jh;function vv(t){Qh=t}function Cv(t){Jh=t}class Ev extends fr{compare(e,n){const s=e.node.getPriority(),i=n.node.getPriority(),r=s.compareTo(i);return r===0?An(e.name,n.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return K.MIN}maxPost(){return new K(In,new Ae("[PRIORITY-POST]",Jh))}makePost(e,n){const s=Qh(e);return new K(n,new Ae("[PRIORITY-POST]",s))}toString(){return".priority"}}const me=new Ev;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bv=Math.log(2);class wv{constructor(e){const n=r=>parseInt(Math.log(r)/bv,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const Mi=function(t,e,n,s){t.sort(e);const i=function(a,c){const u=c-a;let h,f;if(u===0)return null;if(u===1)return h=t[a],f=n?n(h):h,new Ne(f,h.node,Ne.BLACK,null,null);{const p=parseInt(u/2,10)+a,m=i(a,p),E=i(p+1,c);return h=t[p],f=n?n(h):h,new Ne(f,h.node,Ne.BLACK,m,E)}},r=function(a){let c=null,u=null,h=t.length;const f=function(m,E){const D=h-m,L=h;h-=m;const R=i(D+1,L),k=t[D],M=n?n(k):k;p(new Ne(M,k.node,E,null,R))},p=function(m){c?(c.left=m,c=m):(u=m,c=m)};for(let m=0;m<a.count;++m){const E=a.nextBitIsOne(),D=Math.pow(2,a.count-(m+1));E?f(D,Ne.BLACK):(f(D,Ne.BLACK),f(D,Ne.RED))}return u},o=new wv(t.length),l=r(o);return new Qe(s||e,l)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let $r;const Pn={};class Bt{static get Default(){return S(Pn&&me,"ChildrenNode.ts has not been loaded"),$r=$r||new Bt({".priority":Pn},{".priority":me}),$r}constructor(e,n){this.indexes_=e,this.indexSet_=n}get(e){const n=Jn(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof Qe?n:null}hasIndex(e){return xt(this.indexSet_,e.toString())}addIndex(e,n){S(e!==$n,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=n.getIterator(K.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let l;i?l=Mi(s,e.getCompare()):l=Pn;const a=e.toString(),c=Object.assign({},this.indexSet_);c[a]=e;const u=Object.assign({},this.indexes_);return u[a]=l,new Bt(u,c)}addToIndexes(e,n){const s=Ni(this.indexes_,(i,r)=>{const o=Jn(this.indexSet_,r);if(S(o,"Missing index implementation for "+r),i===Pn)if(o.isDefinedOn(e.node)){const l=[],a=n.getIterator(K.Wrap);let c=a.getNext();for(;c;)c.name!==e.name&&l.push(c),c=a.getNext();return l.push(e),Mi(l,o.getCompare())}else return Pn;else{const l=n.get(e.name);let a=i;return l&&(a=a.remove(new K(e.name,l))),a.insert(e,e.node)}});return new Bt(s,this.indexSet_)}removeFromIndexes(e,n){const s=Ni(this.indexes_,i=>{if(i===Pn)return i;{const r=n.get(e.name);return r?i.remove(new K(e.name,r)):i}});return new Bt(s,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let _s;class U{static get EMPTY_NODE(){return _s||(_s=new U(new Qe(dl),null,Bt.Default))}constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&Yh(this.priorityNode_),this.children_.isEmpty()&&S(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||_s}updatePriority(e){return this.children_.isEmpty()?this:new U(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?_s:n}}getChild(e){const n=G(e);return n===null?this:this.getImmediateChild(n).getChild(ae(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(S(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new K(e,n);let i,r;n.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,n),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?_s:this.priorityNode_;return new U(i,o,r)}}updateChild(e,n){const s=G(e);if(s===null)return n;{S(G(e)!==".priority"||on(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(ae(e),n);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,i=0,r=!0;if(this.forEachChild(me,(o,l)=>{n[o]=l.val(e),s++,r&&U.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const l in n)o[l]=n[l];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+zh(this.getPriority().val())+":"),this.forEachChild(me,(n,s)=>{const i=s.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":Sh(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new K(e,n));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new K(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new K(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,K.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,K.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===oi?-1:0}withIndex(e){if(e===$n||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new U(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===$n||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(me),i=n.getIterator(me);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===$n?null:this.indexMap_.get(e.toString())}}U.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class Sv extends U{constructor(){super(new Qe(dl),U.EMPTY_NODE,Bt.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return U.EMPTY_NODE}isEmpty(){return!1}}const oi=new Sv;Object.defineProperties(K,{MIN:{value:new K(Zn,U.EMPTY_NODE)},MAX:{value:new K(In,oi)}});qh.__EMPTY_NODE=U.EMPTY_NODE;Ae.__childrenNodeConstructor=U;yv(oi);Cv(oi);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Iv=!0;function Ce(t,e=null){if(t===null)return U.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),S(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new Ae(n,Ce(e))}if(!(t instanceof Array)&&Iv){const n=[];let s=!1;if(Pe(t,(o,l)=>{if(o.substring(0,1)!=="."){const a=Ce(l);a.isEmpty()||(s=s||!a.getPriority().isEmpty(),n.push(new K(o,a)))}}),n.length===0)return U.EMPTY_NODE;const r=Mi(n,mv,o=>o.name,dl);if(s){const o=Mi(n,me.getCompare());return new U(r,Ce(e),new Bt({".priority":o},{".priority":me}))}else return new U(r,Ce(e),Bt.Default)}else{let n=U.EMPTY_NODE;return Pe(t,(s,i)=>{if(xt(t,s)&&s.substring(0,1)!=="."){const r=Ce(i);(r.isLeafNode()||!r.isEmpty())&&(n=n.updateImmediateChild(s,r))}}),n.updatePriority(Ce(e))}}vv(Ce);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tv extends fr{constructor(e){super(),this.indexPath_=e,S(!$(e)&&G(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),i=this.extractChild(n.node),r=s.compareTo(i);return r===0?An(e.name,n.name):r}makePost(e,n){const s=Ce(e),i=U.EMPTY_NODE.updateChild(this.indexPath_,s);return new K(n,i)}maxPost(){const e=U.EMPTY_NODE.updateChild(this.indexPath_,oi);return new K(In,e)}toString(){return $s(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rv extends fr{compare(e,n){const s=e.node.compareTo(n.node);return s===0?An(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return K.MIN}maxPost(){return K.MAX}makePost(e,n){const s=Ce(e);return new K(n,s)}toString(){return".value"}}const Av=new Rv;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xh(t){return{type:"value",snapshotNode:t}}function es(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function Ks(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function qs(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function Nv(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pl{constructor(e){this.index_=e}updateChild(e,n,s,i,r,o){S(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const l=e.getImmediateChild(n);return l.getChild(i).equals(s.getChild(i))&&l.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(n)?o.trackChildChange(Ks(n,l)):S(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):l.isEmpty()?o.trackChildChange(es(n,s)):o.trackChildChange(qs(n,s,l))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(me,(i,r)=>{n.hasChild(i)||s.trackChildChange(Ks(i,r))}),n.isLeafNode()||n.forEachChild(me,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(qs(i,r,o))}else s.trackChildChange(es(i,r))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?U.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zs{constructor(e){this.indexedFilter_=new pl(e.getIndex()),this.index_=e.getIndex(),this.startPost_=zs.getStartPost_(e),this.endPost_=zs.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,i,r,o){return this.matches(new K(n,s))||(s=U.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,i,r,o)}updateFullNode(e,n,s){n.isLeafNode()&&(n=U.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(U.EMPTY_NODE);const r=this;return n.forEachChild(me,(o,l)=>{r.matches(new K(o,l))||(i=i.updateImmediateChild(o,U.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xv{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new zs(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,i,r,o){return this.rangedFilter_.matches(new K(n,s))||(s=U.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,i,r,o):this.fullLimitUpdateChild_(e,n,s,r,o)}updateFullNode(e,n,s){let i;if(n.isLeafNode()||n.isEmpty())i=U.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=U.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const l=r.getNext();if(this.withinDirectionalStart(l))if(this.withinDirectionalEnd(l))i=i.updateImmediateChild(l.name,l.node),o++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(U.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const l=r.getNext();o<this.limit_&&this.withinDirectionalStart(l)&&this.withinDirectionalEnd(l)?o++:i=i.updateImmediateChild(l.name,U.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,i,r){let o;if(this.reverse_){const h=this.index_.getCompare();o=(f,p)=>h(p,f)}else o=this.index_.getCompare();const l=e;S(l.numChildren()===this.limit_,"");const a=new K(n,s),c=this.reverse_?l.getFirstChild(this.index_):l.getLastChild(this.index_),u=this.rangedFilter_.matches(a);if(l.hasChild(n)){const h=l.getImmediateChild(n);let f=i.getChildAfterChild(this.index_,c,this.reverse_);for(;f!=null&&(f.name===n||l.hasChild(f.name));)f=i.getChildAfterChild(this.index_,f,this.reverse_);const p=f==null?1:o(f,a);if(u&&!s.isEmpty()&&p>=0)return r!=null&&r.trackChildChange(qs(n,s,h)),l.updateImmediateChild(n,s);{r!=null&&r.trackChildChange(Ks(n,h));const E=l.updateImmediateChild(n,U.EMPTY_NODE);return f!=null&&this.rangedFilter_.matches(f)?(r!=null&&r.trackChildChange(es(f.name,f.node)),E.updateImmediateChild(f.name,f.node)):E}}else return s.isEmpty()?e:u&&o(c,a)>=0?(r!=null&&(r.trackChildChange(Ks(c.name,c.node)),r.trackChildChange(es(n,s))),l.updateImmediateChild(n,s).updateImmediateChild(c.name,U.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _l{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=me}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return S(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return S(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Zn}hasEnd(){return this.endSet_}getIndexEndValue(){return S(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return S(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:In}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return S(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===me}copy(){const e=new _l;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function Pv(t){return t.loadsAllData()?new pl(t.getIndex()):t.hasLimit()?new xv(t):new zs(t)}function _c(t){const e={};if(t.isDefault())return e;let n;if(t.index_===me?n="$priority":t.index_===Av?n="$value":t.index_===$n?n="$key":(S(t.index_ instanceof Tv,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=Re(n),t.startSet_){const s=t.startAfterSet_?"startAfter":"startAt";e[s]=Re(t.indexStartValue_),t.startNameSet_&&(e[s]+=","+Re(t.indexStartName_))}if(t.endSet_){const s=t.endBeforeSet_?"endBefore":"endAt";e[s]=Re(t.indexEndValue_),t.endNameSet_&&(e[s]+=","+Re(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function gc(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==me&&(e.i=t.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Li extends jh{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(S(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,n,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=ri("p:rest:"),this.listens_={}}listen(e,n,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=Li.getListenId_(e,s),l={};this.listens_[o]=l;const a=_c(e._queryParams);this.restRequest_(r+".json",a,(c,u)=>{let h=u;if(c===404&&(h=null,c=null),c===null&&this.onDataUpdate_(r,h,!1,s),Jn(this.listens_,o)===l){let f;c?c===401?f="permission_denied":f="rest_error:"+c:f="ok",i(f,null)}})}unlisten(e,n){const s=Li.getListenId_(e,n);delete this.listens_[s]}get(e){const n=_c(e._queryParams),s=e._path.toString(),i=new Rt;return this.restRequest_(s+".json",n,(r,o)=>{let l=o;r===404&&(l=null,r=null),r===null?(this.onDataUpdate_(s,l,!1,null),i.resolve(l)):i.reject(new Error(l))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(n.auth=i.accessToken),r&&r.token&&(n.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+sm(n);this.log_("Sending REST request for "+o);const l=new XMLHttpRequest;l.onreadystatechange=()=>{if(s&&l.readyState===4){this.log_("REST Response for "+o+" received. status:",l.status,"response:",l.responseText);let a=null;if(l.status>=200&&l.status<300){try{a=Ws(l.responseText)}catch{qe("Failed to parse JSON response for "+o+": "+l.responseText)}s(null,a)}else l.status!==401&&l.status!==404&&qe("Got unsuccessful REST response for "+o+" Status: "+l.status),s(l.status);s=null}},l.open("GET",o,!0),l.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ov{constructor(){this.rootNode_=U.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fi(){return{value:null,children:new Map}}function os(t,e,n){if($(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const s=G(e);t.children.has(s)||t.children.set(s,Fi());const i=t.children.get(s);e=ae(e),os(i,e,n)}}function To(t,e){if($(e))return t.value=null,t.children.clear(),!0;if(t.value!==null){if(t.value.isLeafNode())return!1;{const n=t.value;return t.value=null,n.forEachChild(me,(s,i)=>{os(t,new ie(s),i)}),To(t,e)}}else if(t.children.size>0){const n=G(e);return e=ae(e),t.children.has(n)&&To(t.children.get(n),e)&&t.children.delete(n),t.children.size===0}else return!0}function Ro(t,e,n){t.value!==null?n(e,t.value):Dv(t,(s,i)=>{const r=new ie(e.toString()+"/"+s);Ro(i,r,n)})}function Dv(t,e){t.children.forEach((n,s)=>{e(s,n)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kv{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n=Object.assign({},e);return this.last_&&Pe(this.last_,(s,i)=>{n[s]=n[s]-i}),this.last_=e,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mc=10*1e3,Mv=30*1e3,Lv=300*1e3;class Fv{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new kv(e);const s=mc+(Mv-mc)*Math.random();xs(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;Pe(e,(i,r)=>{r>0&&xt(this.statsToReport_,i)&&(n[i]=r,s=!0)}),s&&this.server_.reportStats(n),xs(this.reportStats_.bind(this),Math.floor(Math.random()*2*Lv))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ut;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(ut||(ut={}));function gl(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function ml(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function yl(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bi{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=ut.ACK_USER_WRITE,this.source=gl()}operationForChild(e){if($(this.path)){if(this.affectedTree.value!=null)return S(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new ie(e));return new Bi(J(),n,this.revert)}}else return S(G(this.path)===e,"operationForChild called for unrelated child."),new Bi(ae(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ys{constructor(e,n){this.source=e,this.path=n,this.type=ut.LISTEN_COMPLETE}operationForChild(e){return $(this.path)?new Ys(this.source,J()):new Ys(this.source,ae(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tn{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=ut.OVERWRITE}operationForChild(e){return $(this.path)?new Tn(this.source,J(),this.snap.getImmediateChild(e)):new Tn(this.source,ae(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ts{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=ut.MERGE}operationForChild(e){if($(this.path)){const n=this.children.subtree(new ie(e));return n.isEmpty()?null:n.value?new Tn(this.source,J(),n.value):new ts(this.source,J(),n)}else return S(G(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new ts(this.source,ae(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ln{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if($(e))return this.isFullyInitialized()&&!this.filtered_;const n=G(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bv{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function Hv(t,e,n,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(Nv(o.childName,o.snapshotNode))}),gs(t,i,"child_removed",e,s,n),gs(t,i,"child_added",e,s,n),gs(t,i,"child_moved",r,s,n),gs(t,i,"child_changed",e,s,n),gs(t,i,"value",e,s,n),i}function gs(t,e,n,s,i,r){const o=s.filter(l=>l.type===n);o.sort((l,a)=>Wv(t,l,a)),o.forEach(l=>{const a=Uv(t,l,r);i.forEach(c=>{c.respondsTo(l.type)&&e.push(c.createEvent(a,t.query_))})})}function Uv(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function Wv(t,e,n){if(e.childName==null||n.childName==null)throw is("Should only compare child_ events.");const s=new K(e.childName,e.snapshotNode),i=new K(n.childName,n.snapshotNode);return t.index_.compare(s,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dr(t,e){return{eventCache:t,serverCache:e}}function Ps(t,e,n,s){return dr(new ln(e,n,s),t.serverCache)}function Zh(t,e,n,s){return dr(t.eventCache,new ln(e,n,s))}function Hi(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function Rn(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Kr;const Vv=()=>(Kr||(Kr=new Qe(Ty)),Kr);class ue{static fromObject(e){let n=new ue(null);return Pe(e,(s,i)=>{n=n.set(new ie(s),i)}),n}constructor(e,n=Vv()){this.value=e,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:J(),value:this.value};if($(e))return null;{const s=G(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(ae(e),n);return r!=null?{path:ge(new ie(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if($(e))return this;{const n=G(e),s=this.children.get(n);return s!==null?s.subtree(ae(e)):new ue(null)}}set(e,n){if($(e))return new ue(n,this.children);{const s=G(e),r=(this.children.get(s)||new ue(null)).set(ae(e),n),o=this.children.insert(s,r);return new ue(this.value,o)}}remove(e){if($(e))return this.children.isEmpty()?new ue(null):new ue(null,this.children);{const n=G(e),s=this.children.get(n);if(s){const i=s.remove(ae(e));let r;return i.isEmpty()?r=this.children.remove(n):r=this.children.insert(n,i),this.value===null&&r.isEmpty()?new ue(null):new ue(this.value,r)}else return this}}get(e){if($(e))return this.value;{const n=G(e),s=this.children.get(n);return s?s.get(ae(e)):null}}setTree(e,n){if($(e))return n;{const s=G(e),r=(this.children.get(s)||new ue(null)).setTree(ae(e),n);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new ue(this.value,o)}}fold(e){return this.fold_(J(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(ge(e,i),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,J(),n)}findOnPath_(e,n,s){const i=this.value?s(n,this.value):!1;if(i)return i;if($(e))return null;{const r=G(e),o=this.children.get(r);return o?o.findOnPath_(ae(e),ge(n,r),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,J(),n)}foreachOnPath_(e,n,s){if($(e))return this;{this.value&&s(n,this.value);const i=G(e),r=this.children.get(i);return r?r.foreachOnPath_(ae(e),ge(n,i),s):new ue(null)}}foreach(e){this.foreach_(J(),e)}foreach_(e,n){this.children.inorderTraversal((s,i)=>{i.foreach_(ge(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ft{constructor(e){this.writeTree_=e}static empty(){return new ft(new ue(null))}}function Os(t,e,n){if($(e))return new ft(new ue(n));{const s=t.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=$e(i,e);return r=r.updateChild(o,n),new ft(t.writeTree_.set(i,r))}else{const i=new ue(n),r=t.writeTree_.setTree(e,i);return new ft(r)}}}function Ao(t,e,n){let s=t;return Pe(n,(i,r)=>{s=Os(s,ge(e,i),r)}),s}function yc(t,e){if($(e))return ft.empty();{const n=t.writeTree_.setTree(e,new ue(null));return new ft(n)}}function No(t,e){return Nn(t,e)!=null}function Nn(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild($e(n.path,e)):null}function vc(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(me,(s,i)=>{e.push(new K(s,i))}):t.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new K(s,i.value))}),e}function sn(t,e){if($(e))return t;{const n=Nn(t,e);return n!=null?new ft(new ue(n)):new ft(t.writeTree_.subtree(e))}}function xo(t){return t.writeTree_.isEmpty()}function ns(t,e){return ef(J(),t.writeTree_,e)}function ef(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(S(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):n=ef(ge(t,i),r,n)}),!n.getChild(t).isEmpty()&&s!==null&&(n=n.updateChild(ge(t,".priority"),s)),n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pr(t,e){return rf(e,t)}function jv(t,e,n,s,i){S(s>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:s,visible:i}),i&&(t.visibleWrites=Os(t.visibleWrites,e,n)),t.lastWriteId=s}function Gv(t,e,n,s){S(s>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:s,visible:!0}),t.visibleWrites=Ao(t.visibleWrites,e,n),t.lastWriteId=s}function $v(t,e){for(let n=0;n<t.allWrites.length;n++){const s=t.allWrites[n];if(s.writeId===e)return s}return null}function Kv(t,e){const n=t.allWrites.findIndex(l=>l.writeId===e);S(n>=0,"removeWrite called with nonexistent writeId.");const s=t.allWrites[n];t.allWrites.splice(n,1);let i=s.visible,r=!1,o=t.allWrites.length-1;for(;i&&o>=0;){const l=t.allWrites[o];l.visible&&(o>=n&&qv(l,s.path)?i=!1:st(s.path,l.path)&&(r=!0)),o--}if(i){if(r)return zv(t),!0;if(s.snap)t.visibleWrites=yc(t.visibleWrites,s.path);else{const l=s.children;Pe(l,a=>{t.visibleWrites=yc(t.visibleWrites,ge(s.path,a))})}return!0}else return!1}function qv(t,e){if(t.snap)return st(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&st(ge(t.path,n),e))return!0;return!1}function zv(t){t.visibleWrites=tf(t.allWrites,Yv,J()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function Yv(t){return t.visible}function tf(t,e,n){let s=ft.empty();for(let i=0;i<t.length;++i){const r=t[i];if(e(r)){const o=r.path;let l;if(r.snap)st(n,o)?(l=$e(n,o),s=Os(s,l,r.snap)):st(o,n)&&(l=$e(o,n),s=Os(s,J(),r.snap.getChild(l)));else if(r.children){if(st(n,o))l=$e(n,o),s=Ao(s,l,r.children);else if(st(o,n))if(l=$e(o,n),$(l))s=Ao(s,J(),r.children);else{const a=Jn(r.children,G(l));if(a){const c=a.getChild(ae(l));s=Os(s,J(),c)}}}else throw is("WriteRecord should have .snap or .children")}}return s}function nf(t,e,n,s,i){if(!s&&!i){const r=Nn(t.visibleWrites,e);if(r!=null)return r;{const o=sn(t.visibleWrites,e);if(xo(o))return n;if(n==null&&!No(o,J()))return null;{const l=n||U.EMPTY_NODE;return ns(o,l)}}}else{const r=sn(t.visibleWrites,e);if(!i&&xo(r))return n;if(!i&&n==null&&!No(r,J()))return null;{const o=function(c){return(c.visible||i)&&(!s||!~s.indexOf(c.writeId))&&(st(c.path,e)||st(e,c.path))},l=tf(t.allWrites,o,e),a=n||U.EMPTY_NODE;return ns(l,a)}}}function Qv(t,e,n){let s=U.EMPTY_NODE;const i=Nn(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(me,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(n){const r=sn(t.visibleWrites,e);return n.forEachChild(me,(o,l)=>{const a=ns(sn(r,new ie(o)),l);s=s.updateImmediateChild(o,a)}),vc(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=sn(t.visibleWrites,e);return vc(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function Jv(t,e,n,s,i){S(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=ge(e,n);if(No(t.visibleWrites,r))return null;{const o=sn(t.visibleWrites,r);return xo(o)?i.getChild(n):ns(o,i.getChild(n))}}function Xv(t,e,n,s){const i=ge(e,n),r=Nn(t.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(n)){const o=sn(t.visibleWrites,i);return ns(o,s.getNode().getImmediateChild(n))}else return null}function Zv(t,e){return Nn(t.visibleWrites,e)}function eC(t,e,n,s,i,r,o){let l;const a=sn(t.visibleWrites,e),c=Nn(a,J());if(c!=null)l=c;else if(n!=null)l=ns(a,n);else return[];if(l=l.withIndex(o),!l.isEmpty()&&!l.isLeafNode()){const u=[],h=o.getCompare(),f=r?l.getReverseIteratorFrom(s,o):l.getIteratorFrom(s,o);let p=f.getNext();for(;p&&u.length<i;)h(p,s)!==0&&u.push(p),p=f.getNext();return u}else return[]}function tC(){return{visibleWrites:ft.empty(),allWrites:[],lastWriteId:-1}}function Ui(t,e,n,s){return nf(t.writeTree,t.treePath,e,n,s)}function vl(t,e){return Qv(t.writeTree,t.treePath,e)}function Cc(t,e,n,s){return Jv(t.writeTree,t.treePath,e,n,s)}function Wi(t,e){return Zv(t.writeTree,ge(t.treePath,e))}function nC(t,e,n,s,i,r){return eC(t.writeTree,t.treePath,e,n,s,i,r)}function Cl(t,e,n){return Xv(t.writeTree,t.treePath,e,n)}function sf(t,e){return rf(ge(t.treePath,e),t.writeTree)}function rf(t,e){return{treePath:t,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sC{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;S(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),S(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(n==="child_added"&&r==="child_removed")this.changeMap.set(s,qs(s,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&r==="child_changed")this.changeMap.set(s,Ks(s,i.oldSnap));else if(n==="child_changed"&&r==="child_added")this.changeMap.set(s,es(s,e.snapshotNode));else if(n==="child_changed"&&r==="child_changed")this.changeMap.set(s,qs(s,e.snapshotNode,i.oldSnap));else throw is("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iC{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const of=new iC;class El{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new ln(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Cl(this.writes_,e,s)}}getChildAfterChild(e,n,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:Rn(this.viewCache_),r=nC(this.writes_,i,n,1,s,e);return r.length===0?null:r[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rC(t){return{filter:t}}function oC(t,e){S(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),S(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function lC(t,e,n,s,i){const r=new sC;let o,l;if(n.type===ut.OVERWRITE){const c=n;c.source.fromUser?o=Po(t,e,c.path,c.snap,s,i,r):(S(c.source.fromServer,"Unknown source."),l=c.source.tagged||e.serverCache.isFiltered()&&!$(c.path),o=Vi(t,e,c.path,c.snap,s,i,l,r))}else if(n.type===ut.MERGE){const c=n;c.source.fromUser?o=cC(t,e,c.path,c.children,s,i,r):(S(c.source.fromServer,"Unknown source."),l=c.source.tagged||e.serverCache.isFiltered(),o=Oo(t,e,c.path,c.children,s,i,l,r))}else if(n.type===ut.ACK_USER_WRITE){const c=n;c.revert?o=fC(t,e,c.path,s,i,r):o=uC(t,e,c.path,c.affectedTree,s,i,r)}else if(n.type===ut.LISTEN_COMPLETE)o=hC(t,e,n.path,s,r);else throw is("Unknown operation type: "+n.type);const a=r.getChanges();return aC(e,o,a),{viewCache:o,changes:a}}function aC(t,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=Hi(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&n.push(Xh(Hi(e)))}}function lf(t,e,n,s,i,r){const o=e.eventCache;if(Wi(s,n)!=null)return e;{let l,a;if($(n))if(S(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const c=Rn(e),u=c instanceof U?c:U.EMPTY_NODE,h=vl(s,u);l=t.filter.updateFullNode(e.eventCache.getNode(),h,r)}else{const c=Ui(s,Rn(e));l=t.filter.updateFullNode(e.eventCache.getNode(),c,r)}else{const c=G(n);if(c===".priority"){S(on(n)===1,"Can't have a priority with additional path components");const u=o.getNode();a=e.serverCache.getNode();const h=Cc(s,n,u,a);h!=null?l=t.filter.updatePriority(u,h):l=o.getNode()}else{const u=ae(n);let h;if(o.isCompleteForChild(c)){a=e.serverCache.getNode();const f=Cc(s,n,o.getNode(),a);f!=null?h=o.getNode().getImmediateChild(c).updateChild(u,f):h=o.getNode().getImmediateChild(c)}else h=Cl(s,c,e.serverCache);h!=null?l=t.filter.updateChild(o.getNode(),c,h,u,i,r):l=o.getNode()}}return Ps(e,l,o.isFullyInitialized()||$(n),t.filter.filtersNodes())}}function Vi(t,e,n,s,i,r,o,l){const a=e.serverCache;let c;const u=o?t.filter:t.filter.getIndexedFilter();if($(n))c=u.updateFullNode(a.getNode(),s,null);else if(u.filtersNodes()&&!a.isFiltered()){const p=a.getNode().updateChild(n,s);c=u.updateFullNode(a.getNode(),p,null)}else{const p=G(n);if(!a.isCompleteForPath(n)&&on(n)>1)return e;const m=ae(n),D=a.getNode().getImmediateChild(p).updateChild(m,s);p===".priority"?c=u.updatePriority(a.getNode(),D):c=u.updateChild(a.getNode(),p,D,m,of,null)}const h=Zh(e,c,a.isFullyInitialized()||$(n),u.filtersNodes()),f=new El(i,h,r);return lf(t,h,n,i,f,l)}function Po(t,e,n,s,i,r,o){const l=e.eventCache;let a,c;const u=new El(i,e,r);if($(n))c=t.filter.updateFullNode(e.eventCache.getNode(),s,o),a=Ps(e,c,!0,t.filter.filtersNodes());else{const h=G(n);if(h===".priority")c=t.filter.updatePriority(e.eventCache.getNode(),s),a=Ps(e,c,l.isFullyInitialized(),l.isFiltered());else{const f=ae(n),p=l.getNode().getImmediateChild(h);let m;if($(f))m=s;else{const E=u.getCompleteChild(h);E!=null?ul(f)===".priority"&&E.getChild($h(f)).isEmpty()?m=E:m=E.updateChild(f,s):m=U.EMPTY_NODE}if(p.equals(m))a=e;else{const E=t.filter.updateChild(l.getNode(),h,m,f,u,o);a=Ps(e,E,l.isFullyInitialized(),t.filter.filtersNodes())}}}return a}function Ec(t,e){return t.eventCache.isCompleteForChild(e)}function cC(t,e,n,s,i,r,o){let l=e;return s.foreach((a,c)=>{const u=ge(n,a);Ec(e,G(u))&&(l=Po(t,l,u,c,i,r,o))}),s.foreach((a,c)=>{const u=ge(n,a);Ec(e,G(u))||(l=Po(t,l,u,c,i,r,o))}),l}function bc(t,e,n){return n.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function Oo(t,e,n,s,i,r,o,l){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let a=e,c;$(n)?c=s:c=new ue(null).setTree(n,s);const u=e.serverCache.getNode();return c.children.inorderTraversal((h,f)=>{if(u.hasChild(h)){const p=e.serverCache.getNode().getImmediateChild(h),m=bc(t,p,f);a=Vi(t,a,new ie(h),m,i,r,o,l)}}),c.children.inorderTraversal((h,f)=>{const p=!e.serverCache.isCompleteForChild(h)&&f.value===null;if(!u.hasChild(h)&&!p){const m=e.serverCache.getNode().getImmediateChild(h),E=bc(t,m,f);a=Vi(t,a,new ie(h),E,i,r,o,l)}}),a}function uC(t,e,n,s,i,r,o){if(Wi(i,n)!=null)return e;const l=e.serverCache.isFiltered(),a=e.serverCache;if(s.value!=null){if($(n)&&a.isFullyInitialized()||a.isCompleteForPath(n))return Vi(t,e,n,a.getNode().getChild(n),i,r,l,o);if($(n)){let c=new ue(null);return a.getNode().forEachChild($n,(u,h)=>{c=c.set(new ie(u),h)}),Oo(t,e,n,c,i,r,l,o)}else return e}else{let c=new ue(null);return s.foreach((u,h)=>{const f=ge(n,u);a.isCompleteForPath(f)&&(c=c.set(u,a.getNode().getChild(f)))}),Oo(t,e,n,c,i,r,l,o)}}function hC(t,e,n,s,i){const r=e.serverCache,o=Zh(e,r.getNode(),r.isFullyInitialized()||$(n),r.isFiltered());return lf(t,o,n,s,of,i)}function fC(t,e,n,s,i,r){let o;if(Wi(s,n)!=null)return e;{const l=new El(s,e,i),a=e.eventCache.getNode();let c;if($(n)||G(n)===".priority"){let u;if(e.serverCache.isFullyInitialized())u=Ui(s,Rn(e));else{const h=e.serverCache.getNode();S(h instanceof U,"serverChildren would be complete if leaf node"),u=vl(s,h)}u=u,c=t.filter.updateFullNode(a,u,r)}else{const u=G(n);let h=Cl(s,u,e.serverCache);h==null&&e.serverCache.isCompleteForChild(u)&&(h=a.getImmediateChild(u)),h!=null?c=t.filter.updateChild(a,u,h,ae(n),l,r):e.eventCache.getNode().hasChild(u)?c=t.filter.updateChild(a,u,U.EMPTY_NODE,ae(n),l,r):c=a,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=Ui(s,Rn(e)),o.isLeafNode()&&(c=t.filter.updateFullNode(c,o,r)))}return o=e.serverCache.isFullyInitialized()||Wi(s,J())!=null,Ps(e,c,o,t.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dC{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new pl(s.getIndex()),r=Pv(s);this.processor_=rC(r);const o=n.serverCache,l=n.eventCache,a=i.updateFullNode(U.EMPTY_NODE,o.getNode(),null),c=r.updateFullNode(U.EMPTY_NODE,l.getNode(),null),u=new ln(a,o.isFullyInitialized(),i.filtersNodes()),h=new ln(c,l.isFullyInitialized(),r.filtersNodes());this.viewCache_=dr(h,u),this.eventGenerator_=new Bv(this.query_)}get query(){return this.query_}}function pC(t){return t.viewCache_.serverCache.getNode()}function _C(t){return Hi(t.viewCache_)}function gC(t,e){const n=Rn(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!$(e)&&!n.getImmediateChild(G(e)).isEmpty())?n.getChild(e):null}function wc(t){return t.eventRegistrations_.length===0}function mC(t,e){t.eventRegistrations_.push(e)}function Sc(t,e,n){const s=[];if(n){S(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(n,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<t.eventRegistrations_.length;++r){const o=t.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(r+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return s}function Ic(t,e,n,s){e.type===ut.MERGE&&e.source.queryId!==null&&(S(Rn(t.viewCache_),"We should always have a full cache before handling merges"),S(Hi(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,r=lC(t.processor_,i,e,n,s);return oC(t.processor_,r.viewCache),S(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=r.viewCache,af(t,r.changes,r.viewCache.eventCache.getNode(),null)}function yC(t,e){const n=t.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(me,(r,o)=>{s.push(es(r,o))}),n.isFullyInitialized()&&s.push(Xh(n.getNode())),af(t,s,n.getNode(),e)}function af(t,e,n,s){const i=s?[s]:t.eventRegistrations_;return Hv(t.eventGenerator_,e,n,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ji;class cf{constructor(){this.views=new Map}}function vC(t){S(!ji,"__referenceConstructor has already been defined"),ji=t}function CC(){return S(ji,"Reference.ts has not been loaded"),ji}function EC(t){return t.views.size===0}function bl(t,e,n,s){const i=e.source.queryId;if(i!==null){const r=t.views.get(i);return S(r!=null,"SyncTree gave us an op for an invalid query."),Ic(r,e,n,s)}else{let r=[];for(const o of t.views.values())r=r.concat(Ic(o,e,n,s));return r}}function uf(t,e,n,s,i){const r=e._queryIdentifier,o=t.views.get(r);if(!o){let l=Ui(n,i?s:null),a=!1;l?a=!0:s instanceof U?(l=vl(n,s),a=!1):(l=U.EMPTY_NODE,a=!1);const c=dr(new ln(l,a,!1),new ln(s,i,!1));return new dC(e,c)}return o}function bC(t,e,n,s,i,r){const o=uf(t,e,s,i,r);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),mC(o,n),yC(o,n)}function wC(t,e,n,s){const i=e._queryIdentifier,r=[];let o=[];const l=an(t);if(i==="default")for(const[a,c]of t.views.entries())o=o.concat(Sc(c,n,s)),wc(c)&&(t.views.delete(a),c.query._queryParams.loadsAllData()||r.push(c.query));else{const a=t.views.get(i);a&&(o=o.concat(Sc(a,n,s)),wc(a)&&(t.views.delete(i),a.query._queryParams.loadsAllData()||r.push(a.query)))}return l&&!an(t)&&r.push(new(CC())(e._repo,e._path)),{removed:r,events:o}}function hf(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function rn(t,e){let n=null;for(const s of t.views.values())n=n||gC(s,e);return n}function ff(t,e){if(e._queryParams.loadsAllData())return _r(t);{const s=e._queryIdentifier;return t.views.get(s)}}function df(t,e){return ff(t,e)!=null}function an(t){return _r(t)!=null}function _r(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Gi;function SC(t){S(!Gi,"__referenceConstructor has already been defined"),Gi=t}function IC(){return S(Gi,"Reference.ts has not been loaded"),Gi}let TC=1;class Tc{constructor(e){this.listenProvider_=e,this.syncPointTree_=new ue(null),this.pendingWriteTree_=tC(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function pf(t,e,n,s,i){return jv(t.pendingWriteTree_,e,n,s,i),i?ls(t,new Tn(gl(),e,n)):[]}function RC(t,e,n,s){Gv(t.pendingWriteTree_,e,n,s);const i=ue.fromObject(n);return ls(t,new ts(gl(),e,i))}function en(t,e,n=!1){const s=$v(t.pendingWriteTree_,e);if(Kv(t.pendingWriteTree_,e)){let r=new ue(null);return s.snap!=null?r=r.set(J(),!0):Pe(s.children,o=>{r=r.set(new ie(o),!0)}),ls(t,new Bi(s.path,r,n))}else return[]}function li(t,e,n){return ls(t,new Tn(ml(),e,n))}function AC(t,e,n){const s=ue.fromObject(n);return ls(t,new ts(ml(),e,s))}function NC(t,e){return ls(t,new Ys(ml(),e))}function xC(t,e,n){const s=Sl(t,n);if(s){const i=Il(s),r=i.path,o=i.queryId,l=$e(r,e),a=new Ys(yl(o),l);return Tl(t,r,a)}else return[]}function $i(t,e,n,s,i=!1){const r=e._path,o=t.syncPointTree_.get(r);let l=[];if(o&&(e._queryIdentifier==="default"||df(o,e))){const a=wC(o,e,n,s);EC(o)&&(t.syncPointTree_=t.syncPointTree_.remove(r));const c=a.removed;if(l=a.events,!i){const u=c.findIndex(f=>f._queryParams.loadsAllData())!==-1,h=t.syncPointTree_.findOnPath(r,(f,p)=>an(p));if(u&&!h){const f=t.syncPointTree_.subtree(r);if(!f.isEmpty()){const p=DC(f);for(let m=0;m<p.length;++m){const E=p[m],D=E.query,L=yf(t,E);t.listenProvider_.startListening(Ds(D),Qs(t,D),L.hashFn,L.onComplete)}}}!h&&c.length>0&&!s&&(u?t.listenProvider_.stopListening(Ds(e),null):c.forEach(f=>{const p=t.queryToTagMap.get(gr(f));t.listenProvider_.stopListening(Ds(f),p)}))}kC(t,c)}return l}function _f(t,e,n,s){const i=Sl(t,s);if(i!=null){const r=Il(i),o=r.path,l=r.queryId,a=$e(o,e),c=new Tn(yl(l),a,n);return Tl(t,o,c)}else return[]}function PC(t,e,n,s){const i=Sl(t,s);if(i){const r=Il(i),o=r.path,l=r.queryId,a=$e(o,e),c=ue.fromObject(n),u=new ts(yl(l),a,c);return Tl(t,o,u)}else return[]}function Do(t,e,n,s=!1){const i=e._path;let r=null,o=!1;t.syncPointTree_.foreachOnPath(i,(f,p)=>{const m=$e(f,i);r=r||rn(p,m),o=o||an(p)});let l=t.syncPointTree_.get(i);l?(o=o||an(l),r=r||rn(l,J())):(l=new cf,t.syncPointTree_=t.syncPointTree_.set(i,l));let a;r!=null?a=!0:(a=!1,r=U.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((p,m)=>{const E=rn(m,J());E&&(r=r.updateImmediateChild(p,E))}));const c=df(l,e);if(!c&&!e._queryParams.loadsAllData()){const f=gr(e);S(!t.queryToTagMap.has(f),"View does not exist, but we have a tag");const p=MC();t.queryToTagMap.set(f,p),t.tagToQueryMap.set(p,f)}const u=pr(t.pendingWriteTree_,i);let h=bC(l,e,n,u,r,a);if(!c&&!o&&!s){const f=ff(l,e);h=h.concat(LC(t,e,f))}return h}function wl(t,e,n){const i=t.pendingWriteTree_,r=t.syncPointTree_.findOnPath(e,(o,l)=>{const a=$e(o,e),c=rn(l,a);if(c)return c});return nf(i,e,r,n,!0)}function OC(t,e){const n=e._path;let s=null;t.syncPointTree_.foreachOnPath(n,(c,u)=>{const h=$e(c,n);s=s||rn(u,h)});let i=t.syncPointTree_.get(n);i?s=s||rn(i,J()):(i=new cf,t.syncPointTree_=t.syncPointTree_.set(n,i));const r=s!=null,o=r?new ln(s,!0,!1):null,l=pr(t.pendingWriteTree_,e._path),a=uf(i,e,l,r?o.getNode():U.EMPTY_NODE,r);return _C(a)}function ls(t,e){return gf(e,t.syncPointTree_,null,pr(t.pendingWriteTree_,J()))}function gf(t,e,n,s){if($(t.path))return mf(t,e,n,s);{const i=e.get(J());n==null&&i!=null&&(n=rn(i,J()));let r=[];const o=G(t.path),l=t.operationForChild(o),a=e.children.get(o);if(a&&l){const c=n?n.getImmediateChild(o):null,u=sf(s,o);r=r.concat(gf(l,a,c,u))}return i&&(r=r.concat(bl(i,t,s,n))),r}}function mf(t,e,n,s){const i=e.get(J());n==null&&i!=null&&(n=rn(i,J()));let r=[];return e.children.inorderTraversal((o,l)=>{const a=n?n.getImmediateChild(o):null,c=sf(s,o),u=t.operationForChild(o);u&&(r=r.concat(mf(u,l,a,c)))}),i&&(r=r.concat(bl(i,t,s,n))),r}function yf(t,e){const n=e.query,s=Qs(t,n);return{hashFn:()=>(pC(e)||U.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?xC(t,n._path,s):NC(t,n._path);{const r=Ny(i,n);return $i(t,n,null,r)}}}}function Qs(t,e){const n=gr(e);return t.queryToTagMap.get(n)}function gr(t){return t._path.toString()+"$"+t._queryIdentifier}function Sl(t,e){return t.tagToQueryMap.get(e)}function Il(t){const e=t.indexOf("$");return S(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new ie(t.substr(0,e))}}function Tl(t,e,n){const s=t.syncPointTree_.get(e);S(s,"Missing sync point for query tag that we're tracking");const i=pr(t.pendingWriteTree_,e);return bl(s,n,i,null)}function DC(t){return t.fold((e,n,s)=>{if(n&&an(n))return[_r(n)];{let i=[];return n&&(i=hf(n)),Pe(s,(r,o)=>{i=i.concat(o)}),i}})}function Ds(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(IC())(t._repo,t._path):t}function kC(t,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const i=gr(s),r=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(r)}}}function MC(){return TC++}function LC(t,e,n){const s=e._path,i=Qs(t,e),r=yf(t,n),o=t.listenProvider_.startListening(Ds(e),i,r.hashFn,r.onComplete),l=t.syncPointTree_.subtree(s);if(i)S(!an(l.value),"If we're adding a query, it shouldn't be shadowed");else{const a=l.fold((c,u,h)=>{if(!$(c)&&u&&an(u))return[_r(u).query];{let f=[];return u&&(f=f.concat(hf(u).map(p=>p.query))),Pe(h,(p,m)=>{f=f.concat(m)}),f}});for(let c=0;c<a.length;++c){const u=a[c];t.listenProvider_.stopListening(Ds(u),Qs(t,u))}}return o}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rl{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Rl(n)}node(){return this.node_}}class Al{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=ge(this.path_,e);return new Al(this.syncTree_,n)}node(){return wl(this.syncTree_,this.path_)}}const FC=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},Rc=function(t,e,n){if(!t||typeof t!="object")return t;if(S(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return BC(t[".sv"],e,n);if(typeof t[".sv"]=="object")return HC(t[".sv"],e);S(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},BC=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:S(!1,"Unexpected server value: "+t)}},HC=function(t,e,n){t.hasOwnProperty("increment")||S(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const s=t.increment;typeof s!="number"&&S(!1,"Unexpected increment value: "+s);const i=e.node();if(S(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},vf=function(t,e,n,s){return Nl(e,new Al(n,t),s)},Cf=function(t,e,n){return Nl(t,new Rl(e),n)};function Nl(t,e,n){const s=t.getPriority().val(),i=Rc(s,e.getImmediateChild(".priority"),n);let r;if(t.isLeafNode()){const o=t,l=Rc(o.getValue(),e,n);return l!==o.getValue()||i!==o.getPriority().val()?new Ae(l,Ce(i)):t}else{const o=t;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new Ae(i))),o.forEachChild(me,(l,a)=>{const c=Nl(a,e.getImmediateChild(l),n);c!==a&&(r=r.updateImmediateChild(l,c))}),r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xl{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function Pl(t,e){let n=e instanceof ie?e:new ie(e),s=t,i=G(n);for(;i!==null;){const r=Jn(s.node.children,i)||{children:{},childCount:0};s=new xl(i,s,r),n=ae(n),i=G(n)}return s}function as(t){return t.node.value}function Ef(t,e){t.node.value=e,ko(t)}function bf(t){return t.node.childCount>0}function UC(t){return as(t)===void 0&&!bf(t)}function mr(t,e){Pe(t.node.children,(n,s)=>{e(new xl(n,t,s))})}function wf(t,e,n,s){n&&e(t),mr(t,i=>{wf(i,e,!0)})}function WC(t,e,n){let s=t.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function ai(t){return new ie(t.parent===null?t.name:ai(t.parent)+"/"+t.name)}function ko(t){t.parent!==null&&VC(t.parent,t.name,t)}function VC(t,e,n){const s=UC(n),i=xt(t.node.children,e);s&&i?(delete t.node.children[e],t.node.childCount--,ko(t)):!s&&!i&&(t.node.children[e]=n.node,t.node.childCount++,ko(t))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jC=/[\[\].#$\/\u0000-\u001F\u007F]/,GC=/[\[\].#$\u0000-\u001F\u007F]/,qr=10*1024*1024,Ol=function(t){return typeof t=="string"&&t.length!==0&&!jC.test(t)},Sf=function(t){return typeof t=="string"&&t.length!==0&&!GC.test(t)},$C=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),Sf(t)},If=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!hr(t)||t&&typeof t=="object"&&xt(t,".sv")},Ki=function(t,e,n,s){s&&e===void 0||yr(Xn(t,"value"),e,n)},yr=function(t,e,n){const s=n instanceof ie?new cv(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+yn(s));if(typeof e=="function")throw new Error(t+"contains a function "+yn(s)+" with contents = "+e.toString());if(hr(e))throw new Error(t+"contains "+e.toString()+" "+yn(s));if(typeof e=="string"&&e.length>qr/3&&ur(e)>qr)throw new Error(t+"contains a string greater than "+qr+" utf8 bytes "+yn(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(Pe(e,(o,l)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!Ol(o)))throw new Error(t+" contains an invalid key ("+o+") "+yn(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);uv(s,o),yr(t,l,s),hv(s)}),i&&r)throw new Error(t+' contains ".value" child '+yn(s)+" in addition to actual children.")}},KC=function(t,e){let n,s;for(n=0;n<e.length;n++){s=e[n];const r=$s(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!Ol(r[o]))throw new Error(t+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(av);let i=null;for(n=0;n<e.length;n++){if(s=e[n],i!==null&&st(i,s))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},Tf=function(t,e,n,s){const i=Xn(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];Pe(e,(o,l)=>{const a=new ie(o);if(yr(i,l,ge(n,a)),ul(a)===".priority"&&!If(l))throw new Error(i+"contains an invalid value for '"+a.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(a)}),KC(i,r)},qC=function(t,e,n){if(hr(e))throw new Error(Xn(t,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!If(e))throw new Error(Xn(t,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},Rf=function(t,e,n,s){if(!Sf(n))throw new Error(Xn(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},zC=function(t,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Rf(t,e,n)},bn=function(t,e){if(G(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},YC=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Ol(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!$C(n))throw new Error(Xn(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QC{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function vr(t,e){let n=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();n!==null&&!hl(r,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:r}),n.events.push(i)}n&&t.eventLists_.push(n)}function Af(t,e,n){vr(t,n),Nf(t,s=>hl(s,e))}function rt(t,e,n){vr(t,n),Nf(t,s=>st(s,e)||st(e,s))}function Nf(t,e){t.recursionDepth_++;let n=!0;for(let s=0;s<t.eventLists_.length;s++){const i=t.eventLists_[s];if(i){const r=i.path;e(r)?(JC(t.eventLists_[s]),t.eventLists_[s]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function JC(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const s=n.getEventRunner();Ns&&xe("event: "+n.toString()),rs(s)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XC="repo_interrupt",ZC=25;class eE{constructor(e,n,s,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new QC,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Fi(),this.transactionQueueTree_=new xl,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function tE(t,e,n){if(t.stats_=al(t.repoInfo_),t.forceRestClient_||Dy())t.server_=new Li(t.repoInfo_,(s,i,r,o)=>{Ac(t,s,i,r,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>Nc(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Re(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}t.persistentConnection_=new Ut(t.repoInfo_,e,(s,i,r,o)=>{Ac(t,s,i,r,o)},s=>{Nc(t,s)},s=>{nE(t,s)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(s=>{t.server_.refreshAuthToken(s)}),t.appCheckProvider_.addTokenChangeListener(s=>{t.server_.refreshAppCheckToken(s.token)}),t.statsReporter_=By(t.repoInfo_,()=>new Fv(t.stats_,t.server_)),t.infoData_=new Ov,t.infoSyncTree_=new Tc({startListening:(s,i,r,o)=>{let l=[];const a=t.infoData_.getNode(s._path);return a.isEmpty()||(l=li(t.infoSyncTree_,s._path,a),setTimeout(()=>{o("ok")},0)),l},stopListening:()=>{}}),Dl(t,"connected",!1),t.serverSyncTree_=new Tc({startListening:(s,i,r,o)=>(t.server_.listen(s,r,i,(l,a)=>{const c=o(l,a);rt(t.eventQueue_,s._path,c)}),[]),stopListening:(s,i)=>{t.server_.unlisten(s,i)}})}function xf(t){const n=t.infoData_.getNode(new ie(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function Cr(t){return FC({timestamp:xf(t)})}function Ac(t,e,n,s,i){t.dataUpdateCount++;const r=new ie(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(i)if(s){const a=Ni(n,c=>Ce(c));o=PC(t.serverSyncTree_,r,a,i)}else{const a=Ce(n);o=_f(t.serverSyncTree_,r,a,i)}else if(s){const a=Ni(n,c=>Ce(c));o=AC(t.serverSyncTree_,r,a)}else{const a=Ce(n);o=li(t.serverSyncTree_,r,a)}let l=r;o.length>0&&(l=ss(t,r)),rt(t.eventQueue_,l,o)}function Nc(t,e){Dl(t,"connected",e),e===!1&&oE(t)}function nE(t,e){Pe(e,(n,s)=>{Dl(t,n,s)})}function Dl(t,e,n){const s=new ie("/.info/"+e),i=Ce(n);t.infoData_.updateSnapshot(s,i);const r=li(t.infoSyncTree_,s,i);rt(t.eventQueue_,s,r)}function kl(t){return t.nextWriteId_++}function sE(t,e,n){const s=OC(t.serverSyncTree_,e);return s!=null?Promise.resolve(s):t.server_.get(e).then(i=>{const r=Ce(i).withIndex(e._queryParams.getIndex());Do(t.serverSyncTree_,e,n,!0);let o;if(e._queryParams.loadsAllData())o=li(t.serverSyncTree_,e._path,r);else{const l=Qs(t.serverSyncTree_,e);o=_f(t.serverSyncTree_,e._path,r,l)}return rt(t.eventQueue_,e._path,o),$i(t.serverSyncTree_,e,n,null,!0),r},i=>(ci(t,"get for query "+Re(e)+" failed: "+i),Promise.reject(new Error(i))))}function iE(t,e,n,s,i){ci(t,"set",{path:e.toString(),value:n,priority:s});const r=Cr(t),o=Ce(n,s),l=wl(t.serverSyncTree_,e),a=Cf(o,l,r),c=kl(t),u=pf(t.serverSyncTree_,e,a,c,!0);vr(t.eventQueue_,u),t.server_.put(e.toString(),o.val(!0),(f,p)=>{const m=f==="ok";m||qe("set at "+e+" failed: "+f);const E=en(t.serverSyncTree_,c,!m);rt(t.eventQueue_,e,E),cn(t,i,f,p)});const h=Ll(t,e);ss(t,h),rt(t.eventQueue_,h,[])}function rE(t,e,n,s){ci(t,"update",{path:e.toString(),value:n});let i=!0;const r=Cr(t),o={};if(Pe(n,(l,a)=>{i=!1,o[l]=vf(ge(e,l),Ce(a),t.serverSyncTree_,r)}),i)xe("update() called with empty data.  Don't do anything."),cn(t,s,"ok",void 0);else{const l=kl(t),a=RC(t.serverSyncTree_,e,o,l);vr(t.eventQueue_,a),t.server_.merge(e.toString(),n,(c,u)=>{const h=c==="ok";h||qe("update at "+e+" failed: "+c);const f=en(t.serverSyncTree_,l,!h),p=f.length>0?ss(t,e):e;rt(t.eventQueue_,p,f),cn(t,s,c,u)}),Pe(n,c=>{const u=Ll(t,ge(e,c));ss(t,u)}),rt(t.eventQueue_,e,[])}}function oE(t){ci(t,"onDisconnectEvents");const e=Cr(t),n=Fi();Ro(t.onDisconnect_,J(),(i,r)=>{const o=vf(i,r,t.serverSyncTree_,e);os(n,i,o)});let s=[];Ro(n,J(),(i,r)=>{s=s.concat(li(t.serverSyncTree_,i,r));const o=Ll(t,i);ss(t,o)}),t.onDisconnect_=Fi(),rt(t.eventQueue_,J(),s)}function lE(t,e,n){t.server_.onDisconnectCancel(e.toString(),(s,i)=>{s==="ok"&&To(t.onDisconnect_,e),cn(t,n,s,i)})}function xc(t,e,n,s){const i=Ce(n);t.server_.onDisconnectPut(e.toString(),i.val(!0),(r,o)=>{r==="ok"&&os(t.onDisconnect_,e,i),cn(t,s,r,o)})}function aE(t,e,n,s,i){const r=Ce(n,s);t.server_.onDisconnectPut(e.toString(),r.val(!0),(o,l)=>{o==="ok"&&os(t.onDisconnect_,e,r),cn(t,i,o,l)})}function cE(t,e,n,s){if(mo(n)){xe("onDisconnect().update() called with empty data.  Don't do anything."),cn(t,s,"ok",void 0);return}t.server_.onDisconnectMerge(e.toString(),n,(i,r)=>{i==="ok"&&Pe(n,(o,l)=>{const a=Ce(l);os(t.onDisconnect_,ge(e,o),a)}),cn(t,s,i,r)})}function uE(t,e,n){let s;G(e._path)===".info"?s=Do(t.infoSyncTree_,e,n):s=Do(t.serverSyncTree_,e,n),Af(t.eventQueue_,e._path,s)}function Pc(t,e,n){let s;G(e._path)===".info"?s=$i(t.infoSyncTree_,e,n):s=$i(t.serverSyncTree_,e,n),Af(t.eventQueue_,e._path,s)}function hE(t){t.persistentConnection_&&t.persistentConnection_.interrupt(XC)}function ci(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),xe(n,...e)}function cn(t,e,n,s){e&&rs(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function Pf(t,e,n){return wl(t.serverSyncTree_,e,n)||U.EMPTY_NODE}function Ml(t,e=t.transactionQueueTree_){if(e||Er(t,e),as(e)){const n=Df(t,e);S(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&fE(t,ai(e),n)}else bf(e)&&mr(e,n=>{Ml(t,n)})}function fE(t,e,n){const s=n.map(c=>c.currentWriteId),i=Pf(t,e,s);let r=i;const o=i.hash();for(let c=0;c<n.length;c++){const u=n[c];S(u.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),u.status=1,u.retryCount++;const h=$e(e,u.path);r=r.updateChild(h,u.currentOutputSnapshotRaw)}const l=r.val(!0),a=e;t.server_.put(a.toString(),l,c=>{ci(t,"transaction put response",{path:a.toString(),status:c});let u=[];if(c==="ok"){const h=[];for(let f=0;f<n.length;f++)n[f].status=2,u=u.concat(en(t.serverSyncTree_,n[f].currentWriteId)),n[f].onComplete&&h.push(()=>n[f].onComplete(null,!0,n[f].currentOutputSnapshotResolved)),n[f].unwatcher();Er(t,Pl(t.transactionQueueTree_,e)),Ml(t,t.transactionQueueTree_),rt(t.eventQueue_,e,u);for(let f=0;f<h.length;f++)rs(h[f])}else{if(c==="datastale")for(let h=0;h<n.length;h++)n[h].status===3?n[h].status=4:n[h].status=0;else{qe("transaction at "+a.toString()+" failed: "+c);for(let h=0;h<n.length;h++)n[h].status=4,n[h].abortReason=c}ss(t,e)}},o)}function ss(t,e){const n=Of(t,e),s=ai(n),i=Df(t,n);return dE(t,i,s),s}function dE(t,e,n){if(e.length===0)return;const s=[];let i=[];const o=e.filter(l=>l.status===0).map(l=>l.currentWriteId);for(let l=0;l<e.length;l++){const a=e[l],c=$e(n,a.path);let u=!1,h;if(S(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),a.status===4)u=!0,h=a.abortReason,i=i.concat(en(t.serverSyncTree_,a.currentWriteId,!0));else if(a.status===0)if(a.retryCount>=ZC)u=!0,h="maxretry",i=i.concat(en(t.serverSyncTree_,a.currentWriteId,!0));else{const f=Pf(t,a.path,o);a.currentInputSnapshot=f;const p=e[l].update(f.val());if(p!==void 0){yr("transaction failed: Data returned ",p,a.path);let m=Ce(p);typeof p=="object"&&p!=null&&xt(p,".priority")||(m=m.updatePriority(f.getPriority()));const D=a.currentWriteId,L=Cr(t),R=Cf(m,f,L);a.currentOutputSnapshotRaw=m,a.currentOutputSnapshotResolved=R,a.currentWriteId=kl(t),o.splice(o.indexOf(D),1),i=i.concat(pf(t.serverSyncTree_,a.path,R,a.currentWriteId,a.applyLocally)),i=i.concat(en(t.serverSyncTree_,D,!0))}else u=!0,h="nodata",i=i.concat(en(t.serverSyncTree_,a.currentWriteId,!0))}rt(t.eventQueue_,n,i),i=[],u&&(e[l].status=2,(function(f){setTimeout(f,Math.floor(0))})(e[l].unwatcher),e[l].onComplete&&(h==="nodata"?s.push(()=>e[l].onComplete(null,!1,e[l].currentInputSnapshot)):s.push(()=>e[l].onComplete(new Error(h),!1,null))))}Er(t,t.transactionQueueTree_);for(let l=0;l<s.length;l++)rs(s[l]);Ml(t,t.transactionQueueTree_)}function Of(t,e){let n,s=t.transactionQueueTree_;for(n=G(e);n!==null&&as(s)===void 0;)s=Pl(s,n),e=ae(e),n=G(e);return s}function Df(t,e){const n=[];return kf(t,e,n),n.sort((s,i)=>s.order-i.order),n}function kf(t,e,n){const s=as(e);if(s)for(let i=0;i<s.length;i++)n.push(s[i]);mr(e,i=>{kf(t,i,n)})}function Er(t,e){const n=as(e);if(n){let s=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[s]=n[i],s++);n.length=s,Ef(e,n.length>0?n:void 0)}mr(e,s=>{Er(t,s)})}function Ll(t,e){const n=ai(Of(t,e)),s=Pl(t.transactionQueueTree_,e);return WC(s,i=>{zr(t,i)}),zr(t,s),wf(s,i=>{zr(t,i)}),n}function zr(t,e){const n=as(e);if(n){const s=[];let i=[],r=-1;for(let o=0;o<n.length;o++)n[o].status===3||(n[o].status===1?(S(r===o-1,"All SENT items should be at beginning of queue."),r=o,n[o].status=3,n[o].abortReason="set"):(S(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),i=i.concat(en(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&s.push(n[o].onComplete.bind(null,new Error("set"),!1,null))));r===-1?Ef(e,void 0):n.length=r+1,rt(t.eventQueue_,ai(e),i);for(let o=0;o<s.length;o++)rs(s[o])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pE(t){let e="";const n=t.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let i=n[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function _E(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):qe(`Invalid query segment '${n}' in query '${t}'`)}return e}const Oc=function(t,e){const n=gE(t),s=n.namespace;n.domain==="firebase.com"&&Kt(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&Kt("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||Sy();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new Lh(n.host,n.secure,s,i,e,"",s!==n.subdomain),path:new ie(n.pathString)}},gE=function(t){let e="",n="",s="",i="",r="",o=!0,l="https",a=443;if(typeof t=="string"){let c=t.indexOf("//");c>=0&&(l=t.substring(0,c-1),t=t.substring(c+2));let u=t.indexOf("/");u===-1&&(u=t.length);let h=t.indexOf("?");h===-1&&(h=t.length),e=t.substring(0,Math.min(u,h)),u<h&&(i=pE(t.substring(u,h)));const f=_E(t.substring(Math.min(t.length,h)));c=e.indexOf(":"),c>=0?(o=l==="https"||l==="wss",a=parseInt(e.substring(c+1),10)):c=e.length;const p=e.slice(0,c);if(p.toLowerCase()==="localhost")n="localhost";else if(p.split(".").length<=2)n=p;else{const m=e.indexOf(".");s=e.substring(0,m).toLowerCase(),n=e.substring(m+1),r=s}"ns"in f&&(r=f.ns)}return{host:e,port:a,domain:n,subdomain:s,secure:o,scheme:l,pathString:i,namespace:r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dc="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",mE=(function(){let t=0;const e=[];return function(n){const s=n===t;t=n;let i;const r=new Array(8);for(i=7;i>=0;i--)r[i]=Dc.charAt(n%64),n=Math.floor(n/64);S(n===0,"Cannot push at time == 0");let o=r.join("");if(s){for(i=11;i>=0&&e[i]===63;i--)e[i]=0;e[i]++}else for(i=0;i<12;i++)e[i]=Math.floor(Math.random()*64);for(i=0;i<12;i++)o+=Dc.charAt(e[i]);return S(o.length===20,"nextPushId: Length should be 20."),o}})();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yE{constructor(e,n,s,i){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Re(this.snapshot.exportVal())}}class vE{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mf{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return S(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CE{constructor(e,n){this._repo=e,this._path=n}cancel(){const e=new Rt;return lE(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){bn("OnDisconnect.remove",this._path);const e=new Rt;return xc(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){bn("OnDisconnect.set",this._path),Ki("OnDisconnect.set",e,this._path,!1);const n=new Rt;return xc(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}setWithPriority(e,n){bn("OnDisconnect.setWithPriority",this._path),Ki("OnDisconnect.setWithPriority",e,this._path,!1),qC("OnDisconnect.setWithPriority",n);const s=new Rt;return aE(this._repo,this._path,e,n,s.wrapCallback(()=>{})),s.promise}update(e){bn("OnDisconnect.update",this._path),Tf("OnDisconnect.update",e,this._path);const n=new Rt;return cE(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fl{constructor(e,n,s,i){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=i}get key(){return $(this._path)?null:ul(this._path)}get ref(){return new zt(this._repo,this._path)}get _queryIdentifier(){const e=gc(this._queryParams),n=ol(e);return n==="{}"?"default":n}get _queryObject(){return gc(this._queryParams)}isEqual(e){if(e=hn(e),!(e instanceof Fl))return!1;const n=this._repo===e._repo,s=hl(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+lv(this._path)}}class zt extends Fl{constructor(e,n){super(e,n,new _l,!1)}get parent(){const e=$h(this._path);return e===null?null:new zt(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class Js{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new ie(e),s=Xs(this.ref,e);return new Js(this._node.getChild(n),s,me)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new Js(i,Xs(this.ref,s),me)))}hasChild(e){const n=new ie(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function ze(t,e){return t=hn(t),t._checkNotDeleted("ref"),e!==void 0?Xs(t._root,e):t._root}function Xs(t,e){return t=hn(t),G(t._path)===null?zC("child","path",e):Rf("child","path",e),new zt(t._repo,ge(t._path,e))}function On(t){return t=hn(t),new CE(t._repo,t._path)}function EE(t,e){t=hn(t),bn("push",t._path),Ki("push",e,t._path,!0);const n=xf(t._repo),s=mE(n),i=Xs(t,s),r=Xs(t,s);let o;return o=Promise.resolve(r),i.then=o.then.bind(o),i.catch=o.then.bind(o,void 0),i}function Yr(t){return bn("remove",t._path),qi(t,null)}function qi(t,e){t=hn(t),bn("set",t._path),Ki("set",e,t._path,!1);const n=new Rt;return iE(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function _n(t,e){Tf("update",e,t._path);const n=new Rt;return rE(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function kc(t){t=hn(t);const e=new Mf(()=>{}),n=new br(e);return sE(t._repo,t,n).then(s=>new Js(s,new zt(t._repo,t._path),t._queryParams.getIndex()))}class br{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new yE("value",this,new Js(e.snapshotNode,new zt(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new vE(this,e,n):null}matches(e){return e instanceof br?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function bE(t,e,n,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const a=n,c=(u,h)=>{Pc(t._repo,t,l),a(u,h)};c.userCallback=n.userCallback,c.context=n.context,n=c}const o=new Mf(n,r||void 0),l=new br(o);return uE(t._repo,t,l),()=>Pc(t._repo,t,l)}function Qr(t,e,n,s){return bE(t,"value",e,n,s)}vC(zt);SC(zt);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wE="FIREBASE_DATABASE_EMULATOR_HOST",Mo={};let SE=!1;function IE(t,e,n,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=il(r);t.repoInfo_=new Lh(e,o,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0,n),s&&(t.authTokenProvider_=s)}function TE(t,e,n,s,i){let r=s||t.options.databaseURL;r===void 0&&(t.options.projectId||Kt("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),xe("Using default host for project ",t.options.projectId),r=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=Oc(r,i),l=o.repoInfo,a;typeof process<"u"&&Xa&&(a=Xa[wE]),a?(r=`http://${a}?ns=${l.namespace}`,o=Oc(r,i),l=o.repoInfo):o.repoInfo.secure;const c=new My(t.name,t.options,e);YC("Invalid Firebase Database URL",o),$(o.path)||Kt("Database URL must point to the root of a Firebase Database (not including a child path).");const u=AE(l,t,c,new ky(t,n));return new NE(u,t)}function RE(t,e){const n=Mo[e];(!n||n[t.key]!==t)&&Kt(`Database ${e}(${t.repoInfo_}) has already been deleted.`),hE(t),delete n[t.key]}function AE(t,e,n,s){let i=Mo[e.name];i||(i={},Mo[e.name]=i);let r=i[t.toURLString()];return r&&Kt("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new eE(t,SE,n,s),i[t.toURLString()]=r,r}class NE{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(tE(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new zt(this._repo,J())),this._rootInternal}_delete(){return this._rootInternal!==null&&(RE(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&Kt("Cannot call "+e+" on a deleted database.")}}function xE(t=ly(),e){const n=ny(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=Wg("database");s&&PE(n,...s)}return n}function PE(t,e,n,s={}){t=hn(t),t._checkNotDeleted("useEmulator");const i=`${e}:${n}`,r=t._repoInternal;if(t._instanceStarted){if(i===t._repoInternal.repoInfo_.host&&xi(s,r.repoInfo_.emulatorOptions))return;Kt("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&Kt('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new yi(yi.OWNER);else if(s.mockUserToken){const l=typeof s.mockUserToken=="string"?s.mockUserToken:jg(s.mockUserToken,t.app.options.projectId);o=new yi(l)}il(e)&&(Vg(e),Kg("Database",!0)),IE(r,i,s,o)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OE(t){yy(oy),Oi(new Vs("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return TE(s,i,r,n)},"PUBLIC").setMultipleInstances(!0)),jn(Za,ec,t),jn(Za,ec,"esm2017")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DE={".sv":"timestamp"};function Lf(){return DE}Ut.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};Ut.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};OE();var kE="firebase",ME="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */jn(kE,ME,"app");const Ff={apiKey:"AIzaSyCK32Aq4uIBzNY7yfInq9G2rDOJt9NgmNI",authDomain:"scrum-poker-35780.firebaseapp.com",databaseURL:"https://scrum-poker-35780-default-rtdb.firebaseio.com",projectId:"scrum-poker-35780",appId:"1:321915769889:web:2ac3f08fa354163c9b3f60"},Lo=Object.values(Ff).every(Boolean);let Ve=null;if(Lo){const t=vh(Ff);Ve=xE(t)}else console.warn("[Scrum Poker] Firebase is not configured. Copy .env.example to .env and fill in your project keys to enable real-time multiplayer.");const Bf=["0","1","2","3","5","8","13","21","34","?","☕"],LE=["?","☕"];function eb(t){return t!=null&&!LE.includes(t)&&!Number.isNaN(Number(t))}const Mc=15,Zt=t=>`sessions/${t}`,Hf=t=>`${Zt(t)}/meta`,FE=t=>`${Zt(t)}/stories`,Uf=t=>`${Zt(t)}/players`,ms=(t,e)=>`${Uf(t)}/${e}`;async function BE(t,e){await qi(ze(Ve,Hf(t)),{hostId:e,revealed:!1,deck:Bf,currentStoryId:null,createdAt:Lf()})}function tb(t,e){const n=at(null),s=at({}),i=at({}),r=at(!0),o=at(null),l=de(()=>Object.entries(i.value).map(([N,q])=>({id:N,...q})).sort((N,q)=>(N.joinedAt??0)-(q.joinedAt??0))),a=de(()=>Object.entries(s.value).map(([N,q])=>({id:N,...q})).sort((N,q)=>(N.order??0)-(q.order??0))),c=de(()=>a.value.filter(N=>N.status==="pending")),u=de(()=>a.value.filter(N=>N.status==="done")),h=de(()=>{var q;const N=(q=n.value)==null?void 0:q.currentStoryId;return N&&s.value[N]?{id:N,...s.value[N]}:null}),f=de(()=>n.value!==null),p=de(()=>{var N;return((N=n.value)==null?void 0:N.hostId)===e.value}),m=de(()=>i.value[e.value]??null),E=de(()=>m.value!==null),D=de(()=>l.value.length>=Mc),L=de(()=>{var N;return!!((N=n.value)!=null&&N.revealed)}),R=de(()=>{var N;return((N=n.value)==null?void 0:N.deck)??Bf}),k=ze(Ve,Zt(t)),M=ze(Ve,Hf(t)),X=ze(Ve,FE(t)),ye=ze(Ve,Uf(t)),fe=Qr(M,N=>{n.value=N.val(),r.value=!1},N=>{o.value=N.message,r.value=!1}),et=Qr(X,N=>{s.value=N.val()??{}}),mt=Qr(ye,N=>{i.value=N.val()??{}});async function tt(N){var be;const q=ze(Ve,ms(t,e.value)),pe=(await kc(q)).exists();if(!pe){const Se=await kc(ye);if((Se.exists()?Object.keys(Se.val()).length:0)>=Mc)return o.value="full",!1}return await qi(q,{name:N.trim(),vote:pe?((be=m.value)==null?void 0:be.vote)??null:null,joinedAt:Lf()}),ot(),!0}function ot(){if(!E.value)return;const N=ze(Ve,ms(t,e.value));l.value.length<=1?(On(N).cancel(),On(k).remove()):(On(k).cancel(),On(N).remove())}ws([l,E],ot);async function Pt(){const N=ze(Ve,ms(t,e.value));await On(N).cancel(),await On(k).cancel(),l.value.filter(pe=>pe.id!==e.value).length===0?await Yr(k):await Yr(N)}async function nt(N){!p.value||N===e.value||await Yr(ze(Ve,ms(t,N)))}async function fn(N){if(!p.value)return;const q=N.map(P=>P.trim()).filter(Boolean);if(q.length===0)return;let pe=a.value.reduce((P,A)=>Math.max(P,A.order??0),0)+1;const be={},Se=[];for(const P of q){const A=EE(X).key;be[A]={title:P,order:pe++,status:"pending",estimate:null},Se.push(A)}const C=h.value===null;await _n(X,be),C&&await _n(M,{currentStoryId:Se[0],revealed:!1})}async function Yt(N){p.value&&await _n(ze(Ve,Zt(t)),Ue({"meta/currentStoryId":N}))}async function we(N){var pe;if(!p.value)return;const q={[`stories/${N}`]:null};if(((pe=n.value)==null?void 0:pe.currentStoryId)===N){const be=c.value.find(Se=>Se.id!==N);Object.assign(q,Ue({"meta/currentStoryId":be?be.id:null}))}await _n(ze(Ve,Zt(t)),q)}async function Z(N){if(!p.value||!L.value||!h.value)return;const q=h.value,pe=c.value.find(be=>be.id!==q.id);await _n(ze(Ve,Zt(t)),Ue({[`stories/${q.id}/estimate`]:N,[`stories/${q.id}/status`]:"done","meta/currentStoryId":pe?pe.id:null}))}async function Q(N){var be;if(L.value||!E.value||!h.value)return;const pe=((be=m.value)==null?void 0:be.vote)===N?null:N;await qi(ze(Ve,`${ms(t,e.value)}/vote`),pe)}async function lt(){!p.value||!h.value||await _n(M,{revealed:!0})}async function yt(){p.value&&await _n(ze(Ve,Zt(t)),Ue())}function Ue(N={}){const q={"meta/revealed":!1,...N};for(const pe of l.value)q[`players/${pe.id}/vote`]=null;return q}return Xo(()=>{fe(),et(),mt()}),{meta:n,players:l,stories:a,pendingStories:c,doneStories:u,currentStory:h,loading:r,error:o,exists:f,isHost:p,me:m,hasJoined:E,isFull:D,revealed:L,deck:R,join:tt,leave:Pt,kick:nt,addStories:fn,setCurrentStory:Yt,removeStory:we,acceptEstimate:Z,castVote:Q,reveal:lt,resetRound:yt}}const HE={class:"home"},UE={key:0,class:"home__warning",role:"alert"},WE={class:"home__card"},VE=["disabled"],jE={class:"home__join"},GE=["disabled"],$E={__name:"HomeView",setup(t){const e=mg(),{playerId:n,playerName:s,setPlayerName:i}=xg(),r=at(s.value),o=at(""),l=at(!1),a=de(()=>Lo&&r.value.trim().length>0);function c(f){const p=f.trim(),m=p.match(/session\/([a-z0-9]+)/i);return(m?m[1]:p).toLowerCase()}async function u(){if(!a.value||l.value)return;l.value=!0,i(r.value);const f=Ig();try{await BE(f,n.value),e.push({name:"session",params:{id:f}})}catch(p){console.error(p),l.value=!1}}function h(){if(!a.value)return;const f=c(o.value);f&&(i(r.value),e.push({name:"session",params:{id:f}}))}return(f,p)=>(qn(),oo("section",HE,[p[5]||(p[5]=_e("div",{class:"home__intro"},[_e("h1",{class:"home__title"},"Estima en equipo, como en la mesa"),_e("p",{class:"home__subtitle"},[kn(" Crea una sesión de Scrum Poker, comparte el enlace e invita hasta "),_e("strong",null,"15 personas"),kn(". Voten en secreto y revelen a la vez. ")])],-1)),Ht(Lo)?Sp("",!0):(qn(),oo("p",UE,[...p[2]||(p[2]=[kn(" ⚠️ Firebase no está configurado. Copia ",-1),_e("code",null,".env.example",-1),kn(" a ",-1),_e("code",null,".env",-1),kn(" con las claves de tu proyecto para habilitar el juego en tiempo real. ",-1)])])),_e("div",WE,[p[3]||(p[3]=_e("label",{class:"home__label",for:"name"},"Tu nombre",-1)),Kl(_e("input",{id:"name","onUpdate:modelValue":p[0]||(p[0]=m=>r.value=m),class:"field",type:"text",maxlength:"24",placeholder:"Ej. Ana, Dev Backend…",autocomplete:"nickname",onKeyup:Ea(u,["enter"])},null,544),[[va,r.value]]),_e("button",{class:"btn btn--primary home__create",disabled:!a.value||l.value,onClick:u},jc(l.value?"Creando…":"Crear sesión"),9,VE),p[4]||(p[4]=_e("div",{class:"home__divider"},[_e("span",null,"o únete a una existente")],-1)),_e("div",jE,[Kl(_e("input",{"onUpdate:modelValue":p[1]||(p[1]=m=>o.value=m),class:"field",type:"text",placeholder:"Código o enlace de invitación",onKeyup:Ea(h,["enter"])},null,544),[[va,o.value]]),_e("button",{class:"btn",disabled:!a.value||!o.value.trim(),onClick:h}," Unirse ",8,GE)])])]))}},KE=rh($E,[["__scopeId","data-v-6b229580"]]),qE=[{path:"/",name:"home",component:KE},{path:"/session/:id",name:"session",component:()=>Sg(()=>import("./SessionView-XiKDe7yl.js"),__vite__mapDeps([0,1])),props:!0},{path:"/:pathMatch(.*)*",redirect:"/"}],zE=gg({history:Q_(),routes:qE});c_(Eg).use(zE).mount("#app");export{YE as A,mg as B,Xe as F,Mc as M,rh as _,_e as a,lo as b,oo as c,Sp as d,kn as e,de as f,QE as g,Uo as h,Be as i,eb as j,at as k,Kl as l,Ea as m,Wo as n,qn as o,ws as p,Ht as q,JE as r,Lo as s,jc as t,tb as u,va as v,ZE as w,du as x,XE as y,xg as z};
