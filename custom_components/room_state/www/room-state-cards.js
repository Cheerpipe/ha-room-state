var e0=Object.create;var l2=Object.defineProperty;var t0=Object.getOwnPropertyDescriptor;var l5=(H,C)=>(C=Symbol[H])?C:Symbol.for("Symbol."+H),t1=H=>{throw TypeError(H)};var v5=(H,C,V)=>C in H?l2(H,C,{enumerable:!0,configurable:!0,writable:!0,value:V}):H[C]=V;var p5=(H,C)=>l2(H,"name",{value:C,configurable:!0});var U=H=>[,,,e0(H?.[l5("metadata")]??null)],x5=["class","method","getter","setter","accessor","field","value","get","set"],n1=H=>H!==void 0&&typeof H!="function"?t1("Function expected"):H,o0=(H,C,V,L,M)=>({kind:x5[H],name:C,metadata:L,addInitializer:r=>V._?t1("Already initialized"):M.push(n1(r||null))}),N=(H,C)=>v5(C,l5("metadata"),H[3]),n=(H,C,V,L)=>{for(var M=0,r=H[C>>1],e=r&&r.length;M<e;M++)C&1?r[M].call(V):L=r[M].call(V,L);return L},c=(H,C,V,L,M,r)=>{var e,t,o,d,p,A=C&7,x=!!(C&8),Z=!!(C&16),R=A>3?H.length+1:A?x?1:2:0,B1=x5[A+5],d5=A>3&&(H[R-1]=[]),r0=H[R]||(H[R]=[]),B=A&&(!Z&&!x&&(M=M.prototype),A<5&&(A>3||!Z)&&t0(A<4?M:{get[V](){return m5(this,r)},set[V](k){return n5(this,r,k)}},V));A?Z&&A<4&&p5(r,(A>2?"set ":A>1?"get ":"")+V):p5(M,V);for(var m2=L.length-1;m2>=0;m2--)d=o0(A,V,o={},H[3],r0),A&&(d.static=x,d.private=Z,p=d.access={has:Z?k=>i0(M,k):k=>V in k},A^3&&(p.get=Z?k=>(A^1?m5:a0)(k,M,A^4?r:B.get):k=>k[V]),A>2&&(p.set=Z?(k,n2)=>n5(k,M,n2,A^4?r:B.set):(k,n2)=>k[V]=n2)),t=(0,L[m2])(A?A<4?Z?r:B[B1]:A>4?void 0:{get:B.get,set:B.set}:M,d),o._=1,A^4||t===void 0?n1(t)&&(A>4?d5.unshift(t):A?Z?r=t:B[B1]=t:M=t):typeof t!="object"||t===null?t1("Object expected"):(n1(e=t.get)&&(B.get=e),n1(e=t.set)&&(B.set=e),n1(e=t.init)&&d5.unshift(e));return A||N(H,M),B&&l2(M,V,B),Z?A^4?r:B:M},S=(H,C,V)=>v5(H,typeof C!="symbol"?C+"":C,V),v2=(H,C,V)=>C.has(H)||t1("Cannot "+V),i0=(H,C)=>Object(C)!==C?t1('Cannot use the "in" operator on this value'):H.has(C),m5=(H,C,V)=>(v2(H,C,"read from private field"),V?V.call(H):C.get(H)),h=(H,C,V)=>C.has(H)?t1("Cannot add the same private member more than once"):C instanceof WeakSet?C.add(H):C.set(H,V),n5=(H,C,V,L)=>(v2(H,C,"write to private field"),L?L.call(H,V):C.set(H,V),V),a0=(H,C,V)=>(v2(H,C,"access private method"),V);var P1=globalThis,T1=P1.ShadowRoot&&(P1.ShadyCSS===void 0||P1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,x2=Symbol(),Z5=new WeakMap,l1=class{constructor(C,V,L){if(this._$cssResult$=!0,L!==x2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=V}get styleSheet(){let C=this.o,V=this.t;if(T1&&C===void 0){let L=V!==void 0&&V.length===1;L&&(C=Z5.get(V)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),L&&Z5.set(V,C))}return C}toString(){return this.cssText}},s5=H=>new l1(typeof H=="string"?H:H+"",void 0,x2),v=(H,...C)=>{let V=H.length===1?H[0]:C.reduce((L,M,r)=>L+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e=="number")return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(M)+H[r+1],H[0]);return new l1(V,H,x2)},u5=(H,C)=>{if(T1)H.adoptedStyleSheets=C.map(V=>V instanceof CSSStyleSheet?V:V.styleSheet);else for(let V of C){let L=document.createElement("style"),M=P1.litNonce;M!==void 0&&L.setAttribute("nonce",M),L.textContent=V.cssText,H.appendChild(L)}},Z2=T1?H=>H:H=>H instanceof CSSStyleSheet?(C=>{let V="";for(let L of C.cssRules)V+=L.cssText;return s5(V)})(H):H;var{is:A0,defineProperty:d0,getOwnPropertyDescriptor:p0,getOwnPropertyNames:m0,getOwnPropertySymbols:n0,getPrototypeOf:l0}=Object,R1=globalThis,S5=R1.trustedTypes,v0=S5?S5.emptyScript:"",x0=R1.reactiveElementPolyfillSupport,v1=(H,C)=>H,x1={toAttribute(H,C){switch(C){case Boolean:H=H?v0:null;break;case Object:case Array:H=H==null?H:JSON.stringify(H)}return H},fromAttribute(H,C){let V=H;switch(C){case Boolean:V=H!==null;break;case Number:V=H===null?null:Number(H);break;case Object:case Array:try{V=JSON.parse(H)}catch{V=null}}return V}},F1=(H,C)=>!A0(H,C),c5={attribute:!0,type:String,converter:x1,reflect:!1,useDefault:!1,hasChanged:F1};Symbol.metadata??=Symbol("metadata"),R1.litPropertyMetadata??=new WeakMap;var W=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,V=c5){if(V.state&&(V.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((V=Object.create(V)).wrapped=!0),this.elementProperties.set(C,V),!V.noAccessor){let L=Symbol(),M=this.getPropertyDescriptor(C,L,V);M!==void 0&&d0(this.prototype,C,M)}}static getPropertyDescriptor(C,V,L){let{get:M,set:r}=p0(this.prototype,C)??{get(){return this[V]},set(e){this[V]=e}};return{get:M,set(e){let t=M?.call(this);r?.call(this,e),this.requestUpdate(C,t,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??c5}static _$Ei(){if(this.hasOwnProperty(v1("elementProperties")))return;let C=l0(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(v1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v1("properties"))){let V=this.properties,L=[...m0(V),...n0(V)];for(let M of L)this.createProperty(M,V[M])}let C=this[Symbol.metadata];if(C!==null){let V=litPropertyMetadata.get(C);if(V!==void 0)for(let[L,M]of V)this.elementProperties.set(L,M)}this._$Eh=new Map;for(let[V,L]of this.elementProperties){let M=this._$Eu(V,L);M!==void 0&&this._$Eh.set(M,V)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let V=[];if(Array.isArray(C)){let L=new Set(C.flat(1/0).reverse());for(let M of L)V.unshift(Z2(M))}else C!==void 0&&V.push(Z2(C));return V}static _$Eu(C,V){let L=V.attribute;return L===!1?void 0:typeof L=="string"?L:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,V=this.constructor.elementProperties;for(let L of V.keys())this.hasOwnProperty(L)&&(C.set(L,this[L]),delete this[L]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return u5(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,V,L){this._$AK(C,L)}_$ET(C,V){let L=this.constructor.elementProperties.get(C),M=this.constructor._$Eu(C,L);if(M!==void 0&&L.reflect===!0){let r=(L.converter?.toAttribute!==void 0?L.converter:x1).toAttribute(V,L.type);this._$Em=C,r==null?this.removeAttribute(M):this.setAttribute(M,r),this._$Em=null}}_$AK(C,V){let L=this.constructor,M=L._$Eh.get(C);if(M!==void 0&&this._$Em!==M){let r=L.getPropertyOptions(M),e=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:x1;this._$Em=M;let t=e.fromAttribute(V,r.type);this[M]=t??this._$Ej?.get(M)??t,this._$Em=null}}requestUpdate(C,V,L,M=!1,r){if(C!==void 0){let e=this.constructor;if(M===!1&&(r=this[C]),L??=e.getPropertyOptions(C),!((L.hasChanged??F1)(r,V)||L.useDefault&&L.reflect&&r===this._$Ej?.get(C)&&!this.hasAttribute(e._$Eu(C,L))))return;this.C(C,V,L)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,V,{useDefault:L,reflect:M,wrapped:r},e){L&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,e??V??this[C]),r!==!0||e!==void 0)||(this._$AL.has(C)||(this.hasUpdated||L||(V=void 0),this._$AL.set(C,V)),M===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(V){Promise.reject(V)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[M,r]of this._$Ep)this[M]=r;this._$Ep=void 0}let L=this.constructor.elementProperties;if(L.size>0)for(let[M,r]of L){let{wrapped:e}=r,t=this[M];e!==!0||this._$AL.has(M)||t===void 0||this.C(M,void 0,r,t)}}let C=!1,V=this._$AL;try{C=this.shouldUpdate(V),C?(this.willUpdate(V),this._$EO?.forEach(L=>L.hostUpdate?.()),this.update(V)):this._$EM()}catch(L){throw C=!1,this._$EM(),L}C&&this._$AE(V)}willUpdate(C){}_$AE(C){this._$EO?.forEach(V=>V.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(V=>this._$ET(V,this[V])),this._$EM()}updated(C){}firstUpdated(C){}};W.elementStyles=[],W.shadowRootOptions={mode:"open"},W[v1("elementProperties")]=new Map,W[v1("finalized")]=new Map,x0?.({ReactiveElement:W}),(R1.reactiveElementVersions??=[]).push("2.1.2");var g2=globalThis,h5=H=>H,D1=g2.trustedTypes,O5=D1?D1.createPolicy("lit-html",{createHTML:H=>H}):void 0,w5="$lit$",G=`lit$${Math.random().toFixed(9).slice(2)}$`,B5="?"+G,Z0=`<${B5}>`,J=document,s1=()=>J.createComment(""),u1=H=>H===null||typeof H!="object"&&typeof H!="function",f2=Array.isArray,s0=H=>f2(H)||typeof H?.[Symbol.iterator]=="function",s2=`[ 	
\f\r]`,Z1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,g5=/-->/g,f5=/>/g,Y=RegExp(`>|${s2}(?:([^\\s"'>=/]+)(${s2}*=${s2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),y5=/'/g,k5=/"/g,P5=/^(?:script|style|textarea|title)$/i,y2=H=>(C,...V)=>({_$litType$:H,strings:C,values:V}),i=y2(1),E1=y2(2),u7=y2(3),f=Symbol.for("lit-noChange"),a=Symbol.for("lit-nothing"),b5=new WeakMap,X=J.createTreeWalker(J,129);function T5(H,C){if(!f2(H)||!H.hasOwnProperty("raw"))throw Error("invalid template strings array");return O5!==void 0?O5.createHTML(C):C}var u0=(H,C)=>{let V=H.length-1,L=[],M,r=C===2?"<svg>":C===3?"<math>":"",e=Z1;for(let t=0;t<V;t++){let o=H[t],d,p,A=-1,x=0;for(;x<o.length&&(e.lastIndex=x,p=e.exec(o),p!==null);)x=e.lastIndex,e===Z1?p[1]==="!--"?e=g5:p[1]!==void 0?e=f5:p[2]!==void 0?(P5.test(p[2])&&(M=RegExp("</"+p[2],"g")),e=Y):p[3]!==void 0&&(e=Y):e===Y?p[0]===">"?(e=M??Z1,A=-1):p[1]===void 0?A=-2:(A=e.lastIndex-p[2].length,d=p[1],e=p[3]===void 0?Y:p[3]==='"'?k5:y5):e===k5||e===y5?e=Y:e===g5||e===f5?e=Z1:(e=Y,M=void 0);let Z=e===Y&&H[t+1].startsWith("/>")?" ":"";r+=e===Z1?o+Z0:A>=0?(L.push(d),o.slice(0,A)+w5+o.slice(A)+G+Z):o+G+(A===-2?t:Z)}return[T5(H,r+(H[V]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),L]},S1=class H{constructor({strings:C,_$litType$:V},L){let M;this.parts=[];let r=0,e=0,t=C.length-1,o=this.parts,[d,p]=u0(C,V);if(this.el=H.createElement(d,L),X.currentNode=this.el.content,V===2||V===3){let A=this.el.content.firstChild;A.replaceWith(...A.childNodes)}for(;(M=X.nextNode())!==null&&o.length<t;){if(M.nodeType===1){if(M.hasAttributes())for(let A of M.getAttributeNames())if(A.endsWith(w5)){let x=p[e++],Z=M.getAttribute(A).split(G),R=/([.?@])?(.*)/.exec(x);o.push({type:1,index:r,name:R[2],strings:Z,ctor:R[1]==="."?S2:R[1]==="?"?c2:R[1]==="@"?h2:i1}),M.removeAttribute(A)}else A.startsWith(G)&&(o.push({type:6,index:r}),M.removeAttribute(A));if(P5.test(M.tagName)){let A=M.textContent.split(G),x=A.length-1;if(x>0){M.textContent=D1?D1.emptyScript:"";for(let Z=0;Z<x;Z++)M.append(A[Z],s1()),X.nextNode(),o.push({type:2,index:++r});M.append(A[x],s1())}}}else if(M.nodeType===8)if(M.data===B5)o.push({type:2,index:r});else{let A=-1;for(;(A=M.data.indexOf(G,A+1))!==-1;)o.push({type:7,index:r}),A+=G.length-1}r++}}static createElement(C,V){let L=J.createElement("template");return L.innerHTML=C,L}};function o1(H,C,V=H,L){if(C===f)return C;let M=L!==void 0?V._$Co?.[L]:V._$Cl,r=u1(C)?void 0:C._$litDirective$;return M?.constructor!==r&&(M?._$AO?.(!1),r===void 0?M=void 0:(M=new r(H),M._$AT(H,V,L)),L!==void 0?(V._$Co??=[])[L]=M:V._$Cl=M),M!==void 0&&(C=o1(H,M._$AS(H,C.values),M,L)),C}var u2=class{constructor(C,V){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=V}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:V},parts:L}=this._$AD,M=(C?.creationScope??J).importNode(V,!0);X.currentNode=M;let r=X.nextNode(),e=0,t=0,o=L[0];for(;o!==void 0;){if(e===o.index){let d;o.type===2?d=new c1(r,r.nextSibling,this,C):o.type===1?d=new o.ctor(r,o.name,o.strings,this,C):o.type===6&&(d=new O2(r,this,C)),this._$AV.push(d),o=L[++t]}e!==o?.index&&(r=X.nextNode(),e++)}return X.currentNode=J,M}p(C){let V=0;for(let L of this._$AV)L!==void 0&&(L.strings!==void 0?(L._$AI(C,L,V),V+=L.strings.length-2):L._$AI(C[V])),V++}},c1=class H{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,V,L,M){this.type=2,this._$AH=a,this._$AN=void 0,this._$AA=C,this._$AB=V,this._$AM=L,this.options=M,this._$Cv=M?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,V=this._$AM;return V!==void 0&&C?.nodeType===11&&(C=V.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,V=this){C=o1(this,C,V),u1(C)?C===a||C==null||C===""?(this._$AH!==a&&this._$AR(),this._$AH=a):C!==this._$AH&&C!==f&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):s0(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==a&&u1(this._$AH)?this._$AA.nextSibling.data=C:this.T(J.createTextNode(C)),this._$AH=C}$(C){let{values:V,_$litType$:L}=C,M=typeof L=="number"?this._$AC(C):(L.el===void 0&&(L.el=S1.createElement(T5(L.h,L.h[0]),this.options)),L);if(this._$AH?._$AD===M)this._$AH.p(V);else{let r=new u2(M,this),e=r.u(this.options);r.p(V),this.T(e),this._$AH=r}}_$AC(C){let V=b5.get(C.strings);return V===void 0&&b5.set(C.strings,V=new S1(C)),V}k(C){f2(this._$AH)||(this._$AH=[],this._$AR());let V=this._$AH,L,M=0;for(let r of C)M===V.length?V.push(L=new H(this.O(s1()),this.O(s1()),this,this.options)):L=V[M],L._$AI(r),M++;M<V.length&&(this._$AR(L&&L._$AB.nextSibling,M),V.length=M)}_$AR(C=this._$AA.nextSibling,V){for(this._$AP?.(!1,!0,V);C!==this._$AB;){let L=h5(C).nextSibling;h5(C).remove(),C=L}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},i1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,V,L,M,r){this.type=1,this._$AH=a,this._$AN=void 0,this.element=C,this.name=V,this._$AM=M,this.options=r,L.length>2||L[0]!==""||L[1]!==""?(this._$AH=Array(L.length-1).fill(new String),this.strings=L):this._$AH=a}_$AI(C,V=this,L,M){let r=this.strings,e=!1;if(r===void 0)C=o1(this,C,V,0),e=!u1(C)||C!==this._$AH&&C!==f,e&&(this._$AH=C);else{let t=C,o,d;for(C=r[0],o=0;o<r.length-1;o++)d=o1(this,t[L+o],V,o),d===f&&(d=this._$AH[o]),e||=!u1(d)||d!==this._$AH[o],d===a?C=a:C!==a&&(C+=(d??"")+r[o+1]),this._$AH[o]=d}e&&!M&&this.j(C)}j(C){C===a?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},S2=class extends i1{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===a?void 0:C}},c2=class extends i1{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==a)}},h2=class extends i1{constructor(C,V,L,M,r){super(C,V,L,M,r),this.type=5}_$AI(C,V=this){if((C=o1(this,C,V,0)??a)===f)return;let L=this._$AH,M=C===a&&L!==a||C.capture!==L.capture||C.once!==L.once||C.passive!==L.passive,r=C!==a&&(L===a||M);M&&this.element.removeEventListener(this.name,this,L),r&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},O2=class{constructor(C,V,L){this.element=C,this.type=6,this._$AN=void 0,this._$AM=V,this.options=L}get _$AU(){return this._$AM._$AU}_$AI(C){o1(this,C)}};var S0=g2.litHtmlPolyfillSupport;S0?.(S1,c1),(g2.litHtmlVersions??=[]).push("3.3.3");var R5=(H,C,V)=>{let L=V?.renderBefore??C,M=L._$litPart$;if(M===void 0){let r=V?.renderBefore??null;L._$litPart$=M=new c1(C.insertBefore(s1(),r),r,void 0,V??{})}return M._$AI(H),M};var k2=globalThis,F=class extends W{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let V=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=R5(V,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return f}};F._$litElement$=!0,F.finalized=!0,k2.litElementHydrateSupport?.({LitElement:F});var c0=k2.litElementPolyfillSupport;c0?.({LitElement:F});(k2.litElementVersions??=[]).push("4.2.2");var h0={attribute:!0,type:String,converter:x1,reflect:!1,hasChanged:F1},O0=(H=h0,C,V)=>{let{kind:L,metadata:M}=V,r=globalThis.litPropertyMetadata.get(M);if(r===void 0&&globalThis.litPropertyMetadata.set(M,r=new Map),L==="setter"&&((H=Object.create(H)).wrapped=!0),r.set(V.name,H),L==="accessor"){let{name:e}=V;return{set(t){let o=C.get.call(this);C.set.call(this,t),this.requestUpdate(e,o,H,!0,t)},init(t){return t!==void 0&&this.C(e,void 0,H,t),t}}}if(L==="setter"){let{name:e}=V;return function(t){let o=this[e];C.call(this,t),this.requestUpdate(e,o,H,!0,t)}}throw Error("Unsupported decorator location: "+L)};function C1(H){return(C,V)=>typeof V=="object"?O0(H,C,V):((L,M,r)=>{let e=M.hasOwnProperty(r);return M.constructor.createProperty(r,L),e?Object.getOwnPropertyDescriptor(M,r):void 0})(H,C,V)}function y(H){return C1({...H,state:!0,attribute:!1})}var _1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},a1=H=>(...C)=>({_$litDirective$:H,values:C}),z=class{constructor(C){}get _$AU(){return this._$AM._$AU}_$AT(C,V,L){this._$Ct=C,this._$AM=V,this._$Ci=L}_$AS(C,V){return this.update(C,V)}update(C,V){return this.render(...V)}};var h1=a1(class extends z{constructor(H){if(super(H),H.type!==_1.ATTRIBUTE||H.name!=="class"||H.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(H){return" "+Object.keys(H).filter(C=>H[C]).join(" ")+" "}update(H,[C]){if(this.st===void 0){this.st=new Set,H.strings!==void 0&&(this.nt=new Set(H.strings.join(" ").split(/\s/).filter(L=>L!=="")));for(let L in C)C[L]&&!this.nt?.has(L)&&this.st.add(L);return this.render(C)}let V=H.element.classList;for(let L of this.st)L in C||(V.remove(L),this.st.delete(L));for(let L in C){let M=!!C[L];M===this.st.has(L)||this.nt?.has(L)||(M?(V.add(L),this.st.add(L)):(V.remove(L),this.st.delete(L)))}return f}});var F5="important",g0=" !"+F5,m=a1(class extends z{constructor(H){if(super(H),H.type!==_1.ATTRIBUTE||H.name!=="style"||H.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(H){return Object.keys(H).reduce((C,V)=>{let L=H[V];return L==null?C:C+`${V=V.includes("-")?V:V.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${L};`},"")}update(H,[C]){let{style:V}=H.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(C)),this.render(C);for(let L of this.ft)C[L]==null&&(this.ft.delete(L),L.includes("-")?V.removeProperty(L):V[L]=null);for(let L in C){let M=C[L];if(M!=null){this.ft.add(L);let r=typeof M=="string"&&M.endsWith(g0);L.includes("-")||r?V.setProperty(L,r?M.slice(0,-11):M,r?F5:""):V[L]=M}}return f}});var Q="room_state",b2=["card","plain"],K=(H,C)=>C.layout??Object.keys(H)[0],O1=(H,C)=>Object.keys(H[K(H,C)]??{}),w2=(H,C,V)=>H[K(H,C)]?.[V]??!1,N1=(H,C,V)=>O1(H,C).includes(V)&&(C[`show_${V}`]??w2(H,C,V)),A1=(H,C,V)=>{let L=H[C];if(L!==void 0&&!V.includes(L))throw new Error(`"${C}" must be one of: ${V.join(", ")}`)},W1=(H,C)=>{if(!H)throw new Error("Invalid configuration");if(A1(H,"layout",Object.keys(C)),A1(H,"appearance",b2),H.device!==void 0&&typeof H.device!="string")throw new Error('"device" must be the ID of a device')};var B2=["dawn","day","dusk","night"],f0={state:"sensor.state",overlay:"select.overlay",moment:"sensor.moment",reason:"sensor.reason",daylight:"sensor.daylight",dawn:"number.level_dawn",day:"number.level_day",dusk:"number.level_dusk",night:"number.level_night"},P=(H,C)=>{if(!C)return{};let V=new Map;for(let L of Object.values(H.entities))if(L?.device_id===C&&L.platform===Q){let M=L.entity_id.split(".")[0];V.set(`${M}.${L.translation_key}`,L.entity_id)}return Object.fromEntries(Object.entries(f0).flatMap(([L,M])=>V.has(M)?[[L,V.get(M)]]:[]))},D5=(H,C)=>{let V=H.entities[C];return V?.platform===Q?V.device_id??void 0:void 0},P2=(H,C)=>!H.devices[C??""]?.via_device_id,I1=H=>{let C=Object.values(H.entities).filter(V=>V?.platform===Q&&V.device_id).map(V=>V.device_id).filter(V=>H.devices[V]);return C.find(V=>!P2(H,V))??C[0]},D=(H,C)=>C?H.states[C]:void 0,E5=H=>H!==void 0&&H!=="unavailable"&&H!=="unknown";var d1=(H,C,V)=>{H.dispatchEvent(new CustomEvent(C,{bubbles:!0,composed:!0,detail:V}))};var y0=()=>{let H=document.body.querySelector("action-handler");if(H)return H;let C=document.createElement("action-handler");return document.body.appendChild(C),C},$5=a1(class extends z{update(H,[C]){return y0().bind?.(H.element,C),f}render(H){return f}}),U1=H=>H!==void 0&&H.action!=="none",_5=(H,C,V)=>d1(H,"hass-action",{config:C,action:V});var k0=new Set("primary accent red pink purple deep-purple indigo blue light-blue cyan teal green light-green lime yellow amber orange deep-orange brown light-grey grey dark-grey blue-grey black white primary-text secondary-text disabled".split(" ")),W5=H=>k0.has(H)?`var(--${H}-color)`:H,I5=H=>{if(H.time_format==="language"||H.time_format==="system"){let C=H.time_format==="language"?H.language:void 0;return new Date(2023,0,1,22).toLocaleString(C).includes("10")}return H.time_format==="12"},E=H=>H.locale.time_zone==="local"&&Intl.DateTimeFormat().resolvedOptions().timeZone||H.config.time_zone,g1=(H,C,V=E(H))=>new Intl.DateTimeFormat(H.locale.language,{hour:"numeric",minute:"2-digit",hourCycle:I5(H.locale)?"h12":"h23",timeZone:V}).format(C),U5=(H,C)=>{let V=new Date(Date.UTC(2024,0,1,C));return I5(H.locale)?new Intl.DateTimeFormat(H.locale.language,{hour:"numeric",hourCycle:"h12",timeZone:"UTC"}).format(V):g1(H,V,"UTC")},G1=(H,C)=>{let V=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23",timeZone:C}).formatToParts(H),L=M=>Number(V.find(r=>r.type===M)?.value??0);return{year:L("year"),month:L("month"),day:L("day"),hour:L("hour"),minute:L("minute"),second:L("second")}},N5=({year:H,month:C,day:V,hour:L,minute:M,second:r})=>Date.UTC(H,C-1,V,L,M,r),T2=(H,C)=>{let V=N5(H),L=V;for(let M=0;M<2;M++)L+=V-N5(G1(new Date(L),C));return new Date(L)},z1=(H,C)=>T2({...G1(H,C),hour:0,minute:0,second:0},C);var R2={"control.name":"Room State: control","control.description":"Change the overlay and the time of day of a room.","history.name":"Room State: history","history.description":"When a room changed state, and the light that led to it.","card.automatic":"Automatic","card.corrected":"Corrected by hand","card.since":"{how}, since {time}","card.until":"Until {time}","card.until_next_moment":"Until the next moment","card.until_removed":"Until you take it off","card.from_home":"From the home. {ends}","card.overlay":"Overlay","card.more":"More","card.pin":"Hold a moment","card.pin_info":"Hold, whatever the light does","card.moment":"Time of day","card.moment_info":"It keeps changing with the light afterwards.","card.no_room":"Choose a room","card.device_not_found":"The room no longer exists","card.today":"Today","card.yesterday":"Yesterday","card.days":"{days} days","card.last_days":"Last {days} days","card.range":"Period","card.previous_day":"Previous day","card.next_day":"Next day","card.show_day":"Show {day}","card.usual":"When each moment usually starts","card.daylight":"Daylight (lx)","card.sensors":"Sensor, with lamps","card.level":"Level: {level}","card.earlier":"Before","card.no_changes":"No changes","card.no_history":"The history of Home Assistant is not available","card.room_light_up":"The light rose to {level}","card.room_light_down":"The light fell below {level}","card.estimated_light_up":"The estimated light rose to {level}","card.estimated_light_down":"The estimated light fell below {level}","card.exterior_light_up":"The light outdoors rose to {level}","card.exterior_light_down":"The light outdoors fell below {level}","log.overlay":"Overlay","log.overlay_until":"Overlay, until {time}","log.home_overlay":"Overlay of the home","log.home_overlay_until":"Overlay of the home, until {time}","editor.device":"Room","editor.layout":"Layout","editor.layout.buttons":"Buttons","editor.layout.disc":"Disc","editor.layout.bar":"Bar","editor.layout.background":"Background","editor.layout.log":"Log","editor.displayed_elements":"Displayed elements","editor.overlays":"Overlays at hand","editor.overlays_helper":"The rest are behind More. Leave it empty for the usual ones.","editor.moment":"Time of day","editor.moment_helper":"To fix it when the light got it wrong.","editor.moment.hidden":"Hidden","editor.moment.collapsed":"Collapsed","editor.moment.visible":"Always visible","editor.range":"Start with","editor.range.day":"Today","editor.range.week":"7 days","editor.style":"Appearance","editor.control_color":"Color of Auto","editor.history_color":"Color of the curve","editor.appearance":"Frame","editor.appearance.card":"Card","editor.appearance.plain":"No frame","editor.element.icon":"Icon","editor.element.name":"Name","editor.element.state":"State","editor.element.info":"Where it comes from and until when","editor.element.labels":"Names on the buttons","editor.element.more":"Button with the other overlays","editor.element.pins":"Hold a moment","editor.element.navigation":"Change of day","editor.element.moments":"Moments","editor.element.overlays":"Overlays","editor.element.light":"Light","editor.element.sensors":"Sensor, with lamps","editor.element.levels":"Light levels","editor.element.times":"Times of the changes","editor.element.legend":"Legend","editor.element.axis":"Axes"};var G5={"control.name":"Room State: control","control.description":"Cambia el overlay y el momento del d\xEDa de una habitaci\xF3n.","history.name":"Room State: historial","history.description":"Cu\xE1ndo cambi\xF3 de estado una habitaci\xF3n, y con qu\xE9 luz.","card.automatic":"Autom\xE1tico","card.corrected":"Corregido a mano","card.since":"{how}, desde las {time}","card.until":"Hasta las {time}","card.until_next_moment":"Hasta el pr\xF3ximo momento","card.until_removed":"Hasta que lo quites","card.from_home":"Del Hogar. {ends}","card.overlay":"Overlay","card.more":"M\xE1s","card.pin":"Fijar un momento","card.pin_info":"Dejar fijo, sin que cambie con la luz","card.moment":"Momento del d\xEDa","card.moment_info":"Despu\xE9s sigue cambiando solo con la luz.","card.no_room":"Elige una habitaci\xF3n","card.device_not_found":"La habitaci\xF3n ya no existe","card.today":"Hoy","card.yesterday":"Ayer","card.days":"{days} d\xEDas","card.last_days":"\xDAltimos {days} d\xEDas","card.range":"Per\xEDodo","card.previous_day":"D\xEDa anterior","card.next_day":"D\xEDa siguiente","card.show_day":"Ver {day}","card.usual":"Hora habitual en que empieza cada momento","card.daylight":"Luz natural (lx)","card.sensors":"Sensor, con l\xE1mparas","card.level":"Nivel: {level}","card.earlier":"Antes","card.no_changes":"Sin cambios","card.no_history":"El historial de Home Assistant no est\xE1 disponible","card.room_light_up":"La luz subi\xF3 a {level}","card.room_light_down":"La luz baj\xF3 de {level}","card.estimated_light_up":"La luz estimada subi\xF3 a {level}","card.estimated_light_down":"La luz estimada baj\xF3 de {level}","card.exterior_light_up":"La luz exterior subi\xF3 a {level}","card.exterior_light_down":"La luz exterior baj\xF3 de {level}","log.overlay":"Overlay","log.overlay_until":"Overlay, hasta las {time}","log.home_overlay":"Overlay del Hogar","log.home_overlay_until":"Overlay del Hogar, hasta las {time}","editor.device":"Habitaci\xF3n","editor.layout":"Dise\xF1o","editor.layout.buttons":"Botones","editor.layout.disc":"Disco","editor.layout.bar":"Barra","editor.layout.background":"Fondo","editor.layout.log":"Registro","editor.displayed_elements":"Elementos que se muestran","editor.overlays":"Overlays a mano","editor.overlays_helper":"Los dem\xE1s quedan en M\xE1s. D\xE9jalo vac\xEDo para usar los habituales.","editor.moment":"Momento del d\xEDa","editor.moment_helper":"Para arreglarlo cuando la luz se equivoc\xF3.","editor.moment.hidden":"Oculto","editor.moment.collapsed":"Plegado","editor.moment.visible":"Siempre visible","editor.range":"Empezar con","editor.range.day":"Hoy","editor.range.week":"7 d\xEDas","editor.style":"Aspecto","editor.control_color":"Color de Auto","editor.history_color":"Color de la curva","editor.appearance":"Marco","editor.appearance.card":"Tarjeta","editor.appearance.plain":"Sin marco","editor.element.icon":"\xCDcono","editor.element.name":"Nombre","editor.element.state":"Estado","editor.element.info":"De d\xF3nde viene y hasta cu\xE1ndo","editor.element.labels":"Nombres en los botones","editor.element.more":"Bot\xF3n con los dem\xE1s overlays","editor.element.pins":"Fijar un momento","editor.element.navigation":"Cambio de d\xEDa","editor.element.moments":"Momentos","editor.element.overlays":"Overlays","editor.element.light":"Luz","editor.element.sensors":"Sensor, con l\xE1mparas","editor.element.levels":"Niveles de luz","editor.element.times":"Horas de los cambios","editor.element.legend":"Leyenda","editor.element.axis":"Ejes"};var z5={en:R2,es:G5},b0=()=>(document.querySelector("home-assistant")?.hass?.language??document.documentElement.lang)||"en",O=(H,C,V={})=>{let L=H?.language??b0();return(z5[L]??z5[L.split("-")[0]]??R2)[C].replace(/\{(\w+)\}/g,(r,e)=>String(V[e]??""))};var K5="auto",w0="mdi:brightness-auto",F2=(H,C)=>{let V=D(H,C.overlay),L=D(H,C.moment),M=V?.attributes.appearance??{},r=L?.attributes.options??[];return e=>{let t=r.includes(e),o=t?L:V;return{id:e,isMoment:t,name:o?H.formatEntityState(o,e):e,icon:e===K5?w0:M[e]?.icon??void 0,color:M[e]?.color??void 0}}},Q5=(H,C)=>{let V=z1(new Date,E(H)).getTime(),L=C.getTime()-V;return L>=0&&L<24*36e5?g1(H,C):void 0},B0=(H,C,V,L)=>{let{source:M,until:r,until_next_moment:e}=C.attributes;if(M==="moment"){let d=O(H,V?.attributes.corrected?"card.corrected":"card.automatic"),p=Q5(H,new Date(C.last_changed));return p?O(H,"card.since",{how:d,time:p}):d}let t=r?new Date(r):void 0,o=t?O(H,"card.until",{time:Q5(H,t)??new Intl.DateTimeFormat(H.locale.language,{weekday:"short",hour:"numeric",minute:"2-digit",timeZone:E(H)}).format(t)}):O(H,e?"card.until_next_moment":"card.until_removed");return M==="home"&&L?.state===K5?O(H,"card.from_home",{ends:o}):o},Q1=(H,C)=>{let V=P(H,C.device),L=D(H,V.state);if(!L)return;let M=D(H,V.moment),r=D(H,V.overlay),e=F2(H,V),t=(r?.attributes.options??[]).map(d=>({...e(d),selected:d===r?.state})),o=E5(L.state);return{entities:V,stateObj:L,momentObj:M,name:H.formatEntityName(L,C.name??{type:"device"}),unavailable:!o,current:o?{...e(L.state),selected:!0}:{id:L.state,name:H.formatEntityState(L),icon:"mdi:help-circle-outline",color:"var(--state-unavailable-color)",isMoment:!1,selected:!0},info:o?B0(H,L,M,r):"",overlays:t.filter(d=>!d.isMoment),pins:t.filter(d=>d.isMoment),moments:(M?.attributes.options??[]).map(d=>({...e(d),selected:d===M?.state}))}};var P0=["entities","devices","locale","localize","formatEntityState","formatEntityName"],K1=async()=>{if(customElements.get("ha-form"))return;await window.loadCardHelpers?.(),await customElements.get("hui-tile-card")?.getConfigElement?.()},j5,q5,Y5,X5,$,D2,E2,$2,_=class extends(X5=F,Y5=[C1({attribute:!1})],q5=[C1({attribute:!1})],j5=[y()],X5){constructor(){super(...arguments);h(this,D2,n($,8,this)),n($,11,this);h(this,E2,n($,12,this)),n($,15,this);h(this,$2,n($,16,this)),n($,19,this);S(this,"handleAction",V=>{let{tap_action:L,hold_action:M,double_tap_action:r}=this._config;_5(this,{entity:P(this.hass,this._config.device).state,tap_action:L??{action:"more-info"},hold_action:M,double_tap_action:r},V.detail.action)})}setConfig(V){W1(V,this.layouts),this._config=V}getGridOptions(){return{columns:12,min_columns:6}}shouldUpdate(V){if(V.size>1||!V.has("hass"))return!0;let L=V.get("hass"),{hass:M,_config:r}=this;return!L||!M||!r?!0:P0.some(e=>L[e]!==M[e])||Object.values(P(M,r.device)).some(e=>L.states[e]!==M.states[e])}get layoutName(){return K(this.layouts,this._config)}shows(V){return N1(this.layouts,this._config,V)}text(V,L){return O(this.hass,V,L)}render(){let{hass:V,_config:L}=this;if(!V||!L)return a;let M=Q1(V,L);return M?i`
      <ha-card
        role="group"
        aria-label=${M.name}
        class=${h1({[this.layoutName]:!0,plain:L.appearance==="plain","fixed-height":this.layout==="grid"&&typeof L.grid_options?.rows=="number",unavailable:M.unavailable})}
        data-state=${M.stateObj.state}
        data-source=${M.stateObj.attributes.source??a}
        style=${m({"--_accent":L.color?W5(L.color):void 0})}
      >
        ${this.renderContent(M)}
      </ha-card>
    `:i`<hui-warning>${this._missing(V)}</hui-warning>`}get interactive(){let{tap_action:V,hold_action:L,double_tap_action:M}=this._config;return!V||[V,L,M].some(U1)}get gestures(){return{hasHold:U1(this._config.hold_action),hasDoubleClick:U1(this._config.double_tap_action)}}renderTapArea(V){return this.interactive?i`
      <div
        class="tap-area"
        role="button"
        tabindex="0"
        aria-label=${`${V.name}: ${V.current.name}`}
        @action=${this.handleAction}
        ${$5(this.gestures)}
      >
        <ha-ripple></ha-ripple>
      </div>
    `:a}_missing(V){let L=this._config?.device;return V.config.state==="NOT_RUNNING"?V.localize("ui.panel.lovelace.warning.starting"):L?V.devices[L]?V.localize("ui.card.common.entity_not_found"):this.text("card.device_not_found"):this.text("card.no_room")}};$=U(X5),D2=new WeakMap,E2=new WeakMap,$2=new WeakMap,c($,4,"hass",Y5,_,D2),c($,4,"layout",q5,_,E2),c($,4,"_config",j5,_,$2),N($,_);var j1=v`
  @layer room {
    :host {
      display: block;
      height: 100%;
    }
    ha-card {
      --room-accent-color: var(--_accent, var(--primary-color));
      --room-card-color: var(
        --ha-card-background,
        var(--card-background-color)
      );
      --room-option-background: color-mix(
        in srgb,
        var(--disabled-color) 20%,
        transparent
      );
      --room-option-radius: var(
        --ha-card-features-border-radius,
        var(--ha-border-radius-lg, 12px)
      );
      position: relative;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      transition:
        box-shadow 180ms ease-in-out,
        border-color 180ms ease-in-out;
    }
    ha-card.plain {
      --room-card-color: var(--card-background-color);
      --ha-card-background: transparent;
      --ha-card-border-width: 0px;
      background: none;
      border: none;
      box-shadow: none;
      border-radius: 0;
    }
    ha-card:has(ha-tile-container[focused]),
    ha-card:has(> .tap-area:focus-visible) {
      border-color: var(--room-accent-color);
      box-shadow:
        var(--ha-card-box-shadow, 0 0 0 0 transparent),
        0 0 0 1px var(--room-accent-color);
    }

    /* Anything painted with the color of an overlay or a moment. */
    .colored {
      --option-color: var(--_color, var(--room-accent-color));
      --option-text-color: var(--_text, var(--text-primary-color, white));
      /* Towards the text: yellow stays visible on white, and navy on black. */
      --option-icon-color: color-mix(
        in oklab,
        var(--option-color) 82%,
        var(--primary-text-color)
      );
    }

    .tap-area {
      position: absolute;
      inset: 0;
      overflow: hidden;
      outline: none;
      cursor: pointer;
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
      -webkit-tap-highlight-color: transparent;
      --ha-ripple-color: var(--room-accent-color);
      --ha-ripple-hover-opacity: 0.04;
      --ha-ripple-pressed-opacity: 0.12;
    }
    /* Only the controls stay above it. */
    .content {
      container-type: inline-size;
      position: relative;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      pointer-events: none;
    }
    :where(.content) :is(button, ha-control-select, ha-icon-button) {
      pointer-events: auto;
    }
    :where(button) {
      border: none;
      background: none;
      margin: 0;
      padding: 0;
      font: inherit;
      color: inherit;
      cursor: pointer;
      outline: none;
      -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible {
      box-shadow: 0 0 0 2px var(--room-accent-color);
    }
    button:disabled {
      cursor: not-allowed;
      color: var(--disabled-text-color);
    }
    @media (prefers-reduced-motion: reduce) {
      ha-card,
      ha-card * {
        transition: none;
      }
    }
  }
`;var T0=H=>{let[C,V,L]=[1,3,5].map(r=>{let e=parseInt(H.slice(r,r+2),16)/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}),M=.2126*C+.7152*V+.0722*L;return 1.05/(M+.05)>(M+.05)/.05?"#ffffff":"#141414"},l=H=>({"--_color":H??"initial","--_text":H&&/^#[\da-f]{6}$/i.test(H)?T0(H):"initial"});var b=(H,C)=>H.icon?i`<ha-icon class="icon" .icon=${H.icon}></ha-icon>`:i`<ha-state-icon
        class="icon"
        .stateObj=${H.isMoment?C.momentObj:C.stateObj}
        .stateValue=${H.id}
        .icon=${H.isMoment?void 0:"mdi:layers-outline"}
      ></ha-state-icon>`;var J5="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z";var C3="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var H3="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var V3="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z";var L3="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V11.24C13.61,10.69 14,9.89 14,9A3,3 0 0,0 11,6A3,3 0 0,0 8,9C8,9.89 8.39,10.69 9,11.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z";var M3="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z";var r3="M16,12V4H17V2H7V4H8V12L6,14V16H11.2V22H12.8V16H18V14L16,12M8.8,14L10,12.8V4H14V12.8L15.2,14H8.8Z";var e3="M4,9H20V11H4V9M4,13H14V15H4V13Z";var _2=({config:H,momentOpen:C})=>H.moment==="visible"||H.moment==="collapsed"&&C,N2=H=>{if(H.config.moment!=="collapsed")return a;let C=H.room.moments.find(({selected:V})=>V);return i`
    <button
      type="button"
      class="moment-toggle"
      aria-expanded=${String(H.momentOpen)}
      @click=${H.toggleMoment}
    >
      <span class="title">${H.text("card.moment")}</span>
      ${C?i`<span class="value">
              ${b(C,H.room)}${C.name}
            </span>`:a}
      <ha-svg-icon class="chevron" .path=${J5}></ha-svg-icon>
    </button>
  `},R0=(H,C)=>i`
  <div
    style=${m({display:"flex","flex-direction":"column","align-items":"center",gap:"4px","max-width":"100%","line-height":"1.2",color:C.selected?"var(--option-text-color)":void 0})}
  >
    ${b(C,H.room)}
    <span>${C.name}</span>
  </div>
`,F0=H=>{let{room:C}=H,V=C.moments.find(({selected:L})=>L);return i`
    <ha-control-select
      class="moment-select colored"
      style=${m(l(V?.color))}
      .label=${H.text("card.moment")}
      .value=${V?.id}
      .options=${C.moments.map(L=>({value:L.id,ariaLabel:L.name,icon:R0(H,L)}))}
      .disabled=${C.unavailable}
      @value-changed=${L=>{L.stopPropagation();let{value:M}=L.detail;M&&M!==V?.id&&H.setMoment(M)}}
    ></ha-control-select>
  `},t3=H=>{let{moment:C="hidden"}=H.config;return C==="hidden"?a:i`
    <div class="moment">
      ${C==="collapsed"?N2(H):i`<div class="title">${H.text("card.moment")}</div>`}
      ${_2(H)?i`
              ${F0(H)}
              <div class="caption">${H.text("card.moment_info")}</div>
            `:a}
    </div>
  `},o3=v`
  @layer room {
    .moment {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-2, 8px);
    }
    .title {
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      font-weight: var(--ha-font-weight-medium);
      color: var(--primary-text-color);
    }
    .moment-toggle {
      width: 100%;
      min-height: 40px;
      display: flex;
      align-items: center;
      gap: var(--ha-space-2, 8px);
      text-align: start;
      border-radius: var(--room-option-radius);
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-m);
      --mdc-icon-size: 20px;
    }
    .moment-toggle .title {
      flex: 1;
    }
    .moment-toggle .value {
      display: flex;
      align-items: center;
      gap: var(--ha-space-1, 4px);
      --mdc-icon-size: 18px;
    }
    .chevron {
      transition: transform 180ms ease-in-out;
    }
    [aria-expanded="true"] > .chevron {
      transform: rotate(180deg);
    }
    .moment-select {
      --control-select-color: var(--option-color);
      --control-select-thickness: 56px;
      --control-select-border-radius: var(--room-option-radius);
      font-size: var(--ha-font-size-s);
    }
  }
`;var H1="room-state-card",f1=`${H1}-editor`,q1=["hidden","collapsed","visible"],Y1={buttons:{icon:!0,name:!0,state:!0,info:!0,labels:!0,more:!0,pins:!0},disc:{name:!0,icon:!0,state:!0,info:!0,labels:!1,more:!0,pins:!0}},D0=3,i3=(H,C)=>H.overlays?.length?H.overlays.filter(V=>C.includes(V)):H.layout==="disc"?C:C.slice(0,D0);var W2=(H,C,V)=>i`
  <button
    type="button"
    class=${h1({option:!0,colored:!0,selected:C.selected})}
    data-option=${C.id}
    style=${m(l(C.color))}
    aria-pressed=${String(C.selected)}
    aria-label=${C.name}
    title=${V?a:C.name}
    ?disabled=${H.room.unavailable}
    @click=${()=>H.setOverlay(C.id)}
  >
    <ha-ripple ?disabled=${H.room.unavailable}></ha-ripple>
    ${b(C,H.room)}
    ${V?i`<span class="label">${C.name}</span>`:a}
  </button>
`,E0=({room:H,config:C,shows:V})=>{let L=i3(C,H.overlays.map(({id:e})=>e)),M=L.map(e=>H.overlays.find(t=>t.id===e)),r=V("more")?H.overlays.filter(({id:e})=>!L.includes(e)):[];return{main:M,rest:r,pins:V("pins")?H.pins:[]}},$0=(H,C,V,L)=>{let{room:M,text:r}=H,e=[...C,...V].find(({selected:o})=>o),t=r(C.length?"card.more":"card.pin");return i`
    <button
      type="button"
      class=${h1({option:!0,more:!0,colored:!0,selected:!!e})}
      style=${m(l(e?.color))}
      aria-expanded=${String(H.moreOpen)}
      aria-label=${e?`${t}: ${e.name}`:t}
      title=${L?a:t}
      ?disabled=${M.unavailable}
      @click=${H.toggleMore}
    >
      <ha-ripple ?disabled=${M.unavailable}></ha-ripple>
      ${e?b(e,M):i`<ha-svg-icon
              class="icon"
              .path=${C.length?V3:r3}
            ></ha-svg-icon>`}
      ${L?i`<span class="label">${e?.name??t}</span>`:a}
    </button>
  `},a3=(H,C)=>String(Math.ceil(H/Math.ceil(H/C))),I2=H=>({"--_count":String(H),"--_narrow":a3(H,4),"--_round":a3(H,5)}),X1=H=>{let{main:C,rest:V,pins:L}=E0(H),M=H.shows("labels"),r=V.length+L.length>0;return i`
    <div
      class="options"
      role="group"
      aria-label=${H.text("card.overlay")}
      style=${m(I2(C.length+(r?1:0)))}
    >
      ${C.map(e=>W2(H,e,M))}
      ${r?$0(H,V,L,M):a}
    </div>
    ${r&&H.moreOpen?i`
            <div class="panel">
              ${V.length?i`<div
                      class="options rest"
                      style=${m(I2(V.length))}
                    >
                      ${V.map(e=>W2(H,e,!0))}
                    </div>`:a}
              ${L.length?i`
                      <div class="caption">${H.text("card.pin_info")}</div>
                      <div
                        class="options pins"
                        style=${m(I2(L.length))}
                      >
                        ${L.map(e=>W2(H,e,!0))}
                      </div>
                    `:a}
            </div>
          `:a}
  `},A3=v`
  @layer room {
    .options {
      /* On a narrow card, more than four go in two rows. */
      --_columns: var(--_narrow, 4);
      display: flex;
      flex-wrap: wrap;
      gap: var(--ha-space-2, 8px);
    }
    @container (min-width: 480px) {
      .options {
        --_columns: var(--_count, 4);
      }
    }
    .options > .option {
      flex: 1 1
        max(
          56px,
          (100% - (var(--_columns) - 1) * 8px) / var(--_columns) - 0.1px
        );
    }
    .option {
      position: relative;
      overflow: hidden;
      min-width: 0;
      min-height: 56px;
      padding: var(--ha-space-2, 8px) var(--ha-space-1, 4px);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--ha-space-1, 4px);
      border-radius: var(--room-option-radius);
      background: var(--room-option-background);
      color: var(--primary-text-color);
      font-size: var(--ha-font-size-s);
      line-height: var(--ha-line-height-condensed, 1.2);
      font-weight: var(--ha-font-weight-medium);
      transition:
        background-color 180ms ease-in-out,
        color 180ms ease-in-out,
        box-shadow 180ms ease-in-out;
      --mdc-icon-size: 20px;
      --ha-ripple-color: var(--option-color);
    }
    .option.selected {
      background: var(--option-color);
      color: var(--option-text-color);
      --ha-ripple-color: var(--option-text-color);
    }
    .option .label {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      hyphens: auto;
      overflow-wrap: anywhere;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      text-align: center;
    }
    .panel {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-2, 8px);
    }
    .caption {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
  }
`;var _0=({room:H,shows:C})=>[C("state")&&H.current.name,C("info")&&H.info].filter(Boolean).join(" \xB7 "),d3=(H,C)=>{let{room:V,shows:L}=H,M=_0(H),r=i`${X1(H)} ${t3(H)}`;return!L("icon")&&!L("name")&&!M?i`<div class="content bare">${r}</div>`:i`
    <ha-tile-container
      class="colored"
      style=${m(l(V.current.color))}
      .fixedInfoHeight=${C.fixedHeight}
      .interactive=${C.interactive}
      .actionHandlerOptions=${C.gestures}
      @action=${C.onAction}
    >
      ${L("icon")?i`<ha-tile-icon
              slot="icon"
              .interactive=${C.interactive}
              .accessibleLabel=${`${V.name}: ${V.current.name}`}
              .actionHandlerOptions=${C.gestures}
              @action=${e=>{e.stopPropagation(),C.onAction(e)}}
            >
              <span slot="icon">${b(V.current,V)}</span>
            </ha-tile-icon>`:a}
      <ha-tile-info slot="info">
        ${L("name")?i`<span slot="primary">${V.name}</span>`:a}
        ${M?i`<span slot="secondary">${M}</span>`:a}
      </ha-tile-info>
      <div slot="features" class="content">${r}</div>
    </ha-tile-container>
  `},p3=v`
  @layer room {
    ha-tile-container {
      --tile-color: var(--option-color);
    }
    ha-tile-icon {
      --tile-icon-color: var(--option-icon-color);
    }
    .buttons .content {
      gap: var(--ha-space-3, 12px);
    }
    .buttons .bare {
      padding: var(--ha-space-3, 12px);
    }
    .buttons.plain .content {
      padding-inline: 0;
    }
  }
`;var J1=40,N0=4,U2=H=>{let C=H*Math.PI/180;return[50+J1*Math.cos(C),50+J1*Math.sin(C)]},W0=(H,C)=>{let[V,L]=U2(H-C),[M,r]=U2(H+C),e=C>90?1:0;return`M${V} ${L}A${J1} ${J1} 0 ${e} 1 ${M} ${r}`},I0=H=>{let C=Math.max(0,H.indexOf("day"));return H.map((V,L)=>-90+(L-C)*360/H.length)},U0=H=>{let{moments:C,unavailable:V}=H.room,L=I0(C.map(({id:r})=>r)),M=180/C.length-N0;return i`
    <div class="ring" role="group" aria-label=${H.text("card.moment")}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        ${C.map((r,e)=>E1`
            <path
              class=${`arc colored${r.selected?" selected":""}`}
              data-option=${r.id}
              style=${m(l(r.color))}
              d=${W0(L[e],M)}
            ></path>
          `)}
      </svg>
      ${C.map((r,e)=>{let[t,o]=U2(L[e]);return i`
          <button
            type="button"
            class=${`arc-button colored${r.selected?" selected":""}`}
            data-option=${r.id}
            style=${m({...l(r.color),left:`${t}%`,top:`${o}%`})}
            aria-pressed=${String(r.selected)}
            aria-label=${r.name}
            title=${r.name}
            ?disabled=${V}
            @click=${()=>H.setMoment(r.id)}
          >
            ${b(r,H.room)}
          </button>
        `})}
    </div>
  `},G0=(H,C)=>i`
  <div class="face colored" style=${m(l(C.current.color))}>
    ${H.shows("icon")?b(C.current,C):a}
    ${H.shows("state")?i`<div class="state">${C.current.name}</div>`:a}
  </div>
`,m3=H=>{let{room:C,shows:V}=H,L=_2(H);return i`
    <div class="content">
      ${V("name")?i`<div class="name">${C.name}</div>`:a}
      <div class=${`dial${L?" with-ring":""}`}>
        ${L?U0(H):a} ${G0(H,C)}
      </div>
      ${V("info")&&C.info?i`<div class="info">${C.info}</div>`:a}
      ${X1(H)} ${N2(H)}
    </div>
  `},n3=v`
  @layer room {
    .disc .content {
      flex: 1;
    }
    .disc .content {
      padding: var(--ha-space-3, 12px);
      gap: var(--ha-space-4, 16px);
      justify-content: center;
    }
    .name {
      margin-bottom: calc(-1 * var(--ha-space-1, 4px));
      font-size: var(--ha-font-size-l);
      line-height: 24px;
      text-align: center;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dial {
      --_size: min(100%, var(--room-disc-size, 168px));
      position: relative;
      align-self: center;
      width: var(--_size);
      aspect-ratio: 1;
    }
    .dial.with-ring {
      --_size: min(100%, var(--room-ring-size, 264px));
    }
    .face {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: var(--option-color);
      color: var(--option-text-color);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--ha-space-1, 4px);
      transition: background-color 180ms ease-in-out;
      --mdc-icon-size: 44px;
    }
    .with-ring .face {
      inset: 21%;
      --mdc-icon-size: 36px;
    }
    .face .state {
      max-width: 88%;
      font-size: var(--ha-font-size-xl);
      line-height: var(--ha-line-height-condensed, 1.2);
      text-align: center;
      overflow-wrap: anywhere;
    }
    .info {
      margin-top: calc(-1 * var(--ha-space-1, 4px));
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      text-align: center;
      color: var(--secondary-text-color);
    }

    .ring,
    .ring svg {
      position: absolute;
      inset: 0;
    }
    .arc {
      fill: none;
      stroke: var(--room-option-background);
      stroke-width: 14;
      transition: stroke 180ms ease-in-out;
    }
    .arc.selected {
      stroke: var(--option-color);
    }
    .arc-button {
      position: absolute;
      width: 48px;
      height: 48px;
      margin: -24px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      color: var(--primary-text-color);
      --mdc-icon-size: 24px;
    }
    .arc-button.selected {
      color: var(--option-text-color);
    }

    /* Without names the buttons are round, as those of a more-info. */
    .disc .content > .options:not(:has(.label)) {
      --_columns: var(--_round);
      --_gap: 8px;
      align-self: center;
      justify-content: center;
      gap: var(--_gap);
      max-width: calc(var(--_columns) * (48px + var(--_gap)));
    }
    @container (min-width: 500px) {
      .disc .content > .options:not(:has(.label)) {
        --_columns: var(--_count);
      }
    }
    @container (min-width: 320px) {
      .disc .content > .options:not(:has(.label)) {
        --_gap: 12px;
      }
    }
    .disc .content > .options .option:not(:has(.label)) {
      flex: none;
      width: 48px;
      min-height: 0;
      height: 48px;
      border-radius: 50%;
      --mdc-icon-size: 24px;
    }
  }
`;var l3,v3,x3,V1,G2,z2,L1=class extends(x3=_,v3=[y()],l3=[y()],x3){constructor(){super(...arguments);S(this,"layouts",Y1);h(this,G2,n(V1,8,this,!1)),n(V1,11,this);h(this,z2,n(V1,12,this,!1)),n(V1,15,this)}static async getConfigElement(){return await K1(),document.createElement(f1)}static getStubConfig(V){return{layout:"buttons",device:I1(V)}}setConfig(V){if(super.setConfig(V),A1(V,"moment",q1),V.overlays!==void 0&&!Array.isArray(V.overlays))throw new Error('"overlays" must be a list of names')}getCardSize(){return this._config?.layout==="disc"?6:3}renderContent(V){let L={config:this._config,room:V,moreOpen:this._moreOpen,momentOpen:this._momentOpen,shows:M=>this.shows(M),text:(M,r)=>this.text(M,r),setOverlay:M=>{this._call("select","select_option",{option:M},V),this._moreOpen=!1},setMoment:M=>this._call(Q,"correct_moment",{moment:M},V),toggleMore:()=>{this._moreOpen=!this._moreOpen},toggleMoment:()=>{this._momentOpen=!this._momentOpen}};return this.layoutName==="disc"?i`${this.renderTapArea(V)} ${m3(L)}`:d3(L,{interactive:this.interactive,gestures:this.gestures,fixedHeight:!1,onAction:this.handleAction})}_call(V,L,M,{entities:r}){r.overlay&&(d1(this,"haptic","light"),this.hass.callService(V,L,M,{entity_id:r.overlay}).catch(()=>{}))}};V1=U(x3),G2=new WeakMap,z2=new WeakMap,c(V1,4,"_moreOpen",v3,L1,G2),c(V1,4,"_momentOpen",l3,L1,z2),N(V1,L1),S(L1,"styles",[j1,A3,o3,p3,n3]);customElements.get(H1)||customElements.define(H1,L1);var p1="room-state-history-card",y1=`${p1}-editor`,C2=["day","week"],H2={bar:{name:!0,navigation:!0,moments:!0,overlays:!0,light:!0,sensors:!0,times:!0,legend:!0,axis:!0},background:{name:!0,navigation:!0,overlays:!0,sensors:!0,times:!0,levels:!0,legend:!0,axis:!0},log:{name:!0,navigation:!0,moments:!0,overlays:!0,light:!0,axis:!0}},j=7;var w=(H,C,V,L,M,r=2.5)=>`<rect x="${H}" y="${C}" width="${V}" height="${L}" rx="${r}" fill="INK" opacity="${M}"/>`,V2=(H,C,V,L)=>`<circle cx="${H}" cy="${C}" r="${V}" fill="INK" opacity="${L}"/>`,Z3=H=>`<path d="${H}" stroke="INK" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="${.32}"/>`,z0={buttons:V2(15,17,6,.32)+w(26,11,30,4,.32)+w(26,18,42,4,.12)+[0,1,2,3].map(H=>w(8+H*20,31,17,20,H?.12:.32,4)).join(""),disc:`<circle cx="47" cy="23" r="16" stroke="INK" stroke-width="3" stroke-dasharray="21 4.1" stroke-dashoffset="10.5" opacity="${.12}"/>`+V2(47,23,11,.32)+[0,1,2,3,4].map(H=>V2(25+H*11,49,4,H?.12:.32)).join(""),bar:w(8,9,20,9,.32)+w(30,9,38,9,.12)+w(70,9,16,9,.32)+Z3("M9 50H26L34 32L44 28L54 27L64 33L70 50H86"),background:w(8,8,20,44,.32,3)+w(30,8,38,44,.12,3)+w(70,8,16,44,.32,3)+Z3("M9 46H26L34 28L44 23L54 22L64 28L70 46H86"),log:[0,1,2].map(H=>V2(14,14+H*16,5,.32)+w(24,10+H*16,24,3.5,.32,1.5)+w(24,16+H*16,34,3,.12,1.5)+w(74,12+H*16,12,3.5,.32,1.5)).join("")},s3=(H,C)=>{let[V,L,M]=C?["#1C1C1C","white",.24]:["white","black",.12];return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="94" height="60" viewBox="0 0 94 60" fill="none"><rect width="94" height="60" rx="8" fill="${V}"/><rect x="0.5" y="0.5" width="93" height="59" rx="7.5" stroke="${L}" stroke-opacity="${M}"/>${z0[H].replaceAll("INK",L)}</svg>`)}`},u3=H=>({src:s3(H,!1),src_dark:s3(H,!0)});var M1={control:Y1,history:H2};var h3={control:{appearance:"card",moment:"hidden"},history:{appearance:"card",range:"day"}},Q0=(H,C)=>O1(H,C).filter(V=>N1(H,C,V)),O3=(H,C,V)=>{let L=M1[C];return{...h3[C],...V,layout:K(L,V),displayed_elements:Q0(L,V),entity:P(H,V.device).state}},K0=H=>H==null||H===""||Array.isArray(H)&&!H.length,S3=["type","layout","device","name"],g3=(H,C,V)=>{let L=M1[H],{displayed_elements:M,...r}=V;delete r.entity;for(let[t,o]of Object.entries(h3[H]))r[t]===o&&delete r[t];if(r.layout===K(L,C))for(let t of O1(L,r)){let o=M.includes(t);o===w2(L,r,t)?delete r[`show_${t}`]:r[`show_${t}`]=o}let e=Object.keys(r).filter(t=>!K0(r[t]));return Object.fromEntries([...S3.filter(t=>e.includes(t)),...e.filter(t=>!S3.includes(t))].map(t=>[t,r[t]]))},j0=H=>({src:`/static/images/form/${H}.svg`,src_dark:`/static/images/form/${H}_dark.svg`}),q0={card:"markdown_card",plain:"markdown_text_only"},Q2=(H,C)=>({name:H,selector:{ui_action:{default_action:C}},context:{entity_id:"entity"}}),f3=(H,C,V)=>{let L=t=>O(H,t),M=M1[C],r=(t,o)=>({name:t,required:!0,selector:{button_toggle:{options:o.map(d=>({value:d,label:L(`editor.${t}.${d}`)}))}}}),e=C==="control"?[r("moment",q1),{name:"overlays",selector:{select:{multiple:!0,reorder:!0,mode:"dropdown",options:(Q1(H,V)?.overlays??[]).map(({id:t,name:o})=>({value:t,label:o}))}}}]:K(M,V)==="bar"?[r("range",C2)]:[];return[{name:"device",required:!0,selector:{device:{filter:{integration:Q}}}},{name:"layout",required:!0,selector:{select:{mode:"box",box_max_columns:3,options:Object.keys(M).map(t=>({value:t,label:L(`editor.layout.${t}`),image:u3(t)}))}}},...e,{name:"content",type:"expandable",flatten:!0,iconPath:e3,schema:[{name:"name",selector:{entity_name:{default_name:{type:"device"}}},context:{entity:"entity"}},{name:"displayed_elements",selector:{select:{mode:"list",multiple:!0,options:O1(M,V).map(t=>({value:t,label:L(`editor.element.${t}`)}))}}}]},{name:"style",type:"expandable",flatten:!0,iconPath:M3,schema:[{name:"color",selector:{ui_color:{default_color:"primary"}}},{name:"appearance",required:!0,selector:{select:{mode:"box",options:b2.map(t=>({value:t,label:L(`editor.appearance.${t}`),image:j0(q0[t])}))}}}]},{name:"interactions",type:"expandable",flatten:!0,iconPath:L3,schema:[Q2("tap_action","more-info"),{name:"",type:"optional_actions",flatten:!0,schema:[Q2("hold_action","none"),Q2("double_tap_action","none")]}]}]},c3={name:"generic.name",content:"generic.content",interactions:"generic.interactions",tap_action:"generic.tap_action",hold_action:"generic.hold_action",double_tap_action:"generic.double_tap_action"},y3=(H,C,V)=>{if(!V)return"";if(V in c3)return H.localize(`ui.panel.lovelace.editor.card.${c3[V]}`);let L=V==="color"?`${C}_color`:V;return O(H,`editor.${L}`)},Y0=["moment","overlays"],k3=(H,C)=>Y0.includes(C)?O(H,`editor.${C}_helper`):void 0;var b3,w3,B3,r1,K2,j2,q=class extends(B3=F,w3=[C1({attribute:!1})],b3=[y()],B3){constructor(){super(...arguments);h(this,K2,n(r1,8,this)),n(r1,11,this);h(this,j2,n(r1,12,this)),n(r1,15,this);S(this,"_schema");S(this,"_label",({name:V})=>y3(this.hass,this.kind,V));S(this,"_helper",({name:V})=>k3(this.hass,V))}setConfig(V){W1(V,M1[this.kind]),this._config=V}render(){return!this.hass||!this._config?a:i`
      <ha-form
        .hass=${this.hass}
        .data=${O3(this.hass,this.kind,this._config)}
        .schema=${this._getSchema(this.hass,this._config)}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_getSchema(V,L){let{overlay:M}=P(V,L.device),r=JSON.stringify([V.language,L.device,L.layout,D(V,M)?.attributes.options]);return this._schema?.key!==r&&(this._schema={key:r,value:f3(V,this.kind,L)}),this._schema.value}_valueChanged(V){V.stopPropagation(),this._config&&d1(this,"config-changed",{config:g3(this.kind,this._config,V.detail.value)})}};r1=U(B3),K2=new WeakMap,j2=new WeakMap,c(r1,4,"hass",w3,q,K2),c(r1,4,"_config",b3,q,j2),N(r1,q),S(q,"styles",v`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
  `);var q2=class extends q{kind="control"},Y2=class extends q{kind="history"};customElements.get(f1)||customElements.define(f1,q2);customElements.get(y1)||customElements.define(y1,Y2);var P3=(H,C)=>{let V={...H};for(let[L,M]of Object.entries(C)){let r=V[L]??[],e=r.at(-1)?.lu??-1/0;V[L]=[...r,...M.filter(({lu:t})=>t>e)]}return V},X2=(H=[],C,V=()=>!0)=>{let L=[],M,r=!1;return H.forEach((e,t)=>{let o=e.lu*1e3;if(e.s==="unavailable"||e.s==="unknown"){M&&!r&&(M.end=o),r=!0;return}let d=M;if(d&&d.id===e.s&&V(e)&&d.attributes.source===(e.a?.source??void 0)&&(!r||o-d.end<=9e5)){r=!1;return}let p=r&&(!d||o-d.end>9e5);d&&!p&&(d.end=o),r=!1,M=void 0,V(e)&&(M={id:e.s,start:o,end:o,open:t===0||p,attributes:e.a??{}},L.push(M))}),M&&!r&&(M.end=C),L},J2=(H,{start:C,end:V})=>H.filter(L=>L.end>C&&L.start<V).map(L=>({...L,start:Math.max(C,L.start),end:Math.min(V,L.end),open:L.open||L.start<C})),T3=(H=[])=>H.map(({s:C,lu:V})=>{let L=C.trim()===""?NaN:Number(C);return{time:V*1e3,value:Number.isFinite(L)?L:null}}),R3=(H,C,V)=>{let L=0,M=H.length;for(;L<M;){let r=L+M>>1;V(H[r])<=C?L=r+1:M=r}return H[L-1]},k1=(H,C)=>R3(H,C,V=>V.time)?.value??null,C5=(H,C)=>H.find(({start:V,end:L})=>C>=V&&C<L),b1=(H,{start:C,end:V},L=288)=>{let M=(V-C)/L,r=[],e=k1(H,C);e!==null&&r.push({time:C,value:e});let t=-1;for(let d of H){if(d.time<=C||d.time>V)continue;let p=Math.floor((d.time-C)/M),A=r.at(-1);A&&A.value!==null&&d.time-A.time>3*M&&(r.push({time:d.time-M,value:A.value}),t=-1);let x=r.at(-1);p===t&&x&&d.value!==null&&x.value!==null?r[r.length-1]=d:r.push(d),t=p}let o=r.at(-1);return o&&o.value!==null&&o.time<V&&r.push({time:V,value:o.value}),r},F3=(H,{reason:C,light:V,levels:L})=>H.filter(({open:M})=>!M).map(({id:M,start:r,attributes:e})=>{let t=r+2e3,o=R3(C,t,({lu:A})=>A*1e3)?.s,d=e.corrected===!0,p=!d&&(o?.endsWith("_light")??!1);return{id:M,time:r,corrected:d,reason:o,level:p?k1(L[M]??[],t)??void 0:void 0,light:k1(V,t),rising:M==="dawn"||M==="day"}}),H5=(H,C)=>{let V=H.filter(L=>L.id===C&&!L.open);return(C==="dawn"||C==="day"?V[0]:V.at(-1))?.start},D3=H=>{if(!H.length)return;let C=[...H].sort((L,M)=>L-M),V=C.length/2;return{earliest:C[0],median:(C[Math.floor(V-.5)]+C[Math.floor(V)])/2,latest:C.at(-1)}};var g=(H,{start:C,end:V})=>(H-C)/(V-C),s=H=>`${(H*100).toFixed(3)}%`,L2=(H,C)=>({left:s(g(H.start,C)),width:s(g(H.end,C)-g(H.start,C))});var X0=1,V5=H=>{let C=Math.max(100,...H.map(L=>L??0)),V=Math.ceil(Math.log10(C)-1e-9);return{top:10**V,ticks:Array.from({length:V+1},(L,M)=>10**M),y:L=>1-Math.log10(Math.max(X0,L))/V}},e2=({light:H,shows:C})=>V5([...H.daylight.map(({value:V})=>V),...C("sensors")?H.sensors.flat().map(({value:V})=>V):[],...H.changes.map(({level:V})=>V??null)]),$3=1e3,M2=200,r2=(H,C,V)=>{let L="",M="M";for(let{time:r,value:e}of H){if(e===null){M="M";continue}let t=g(r,C)*$3;L+=`${M}${t.toFixed(1)} ${(V.y(e)*M2).toFixed(1)}`,M="L"}return L},L5=H=>H.split("M").filter(Boolean).map(C=>{let V=C.split("L"),L=V[0].split(" ")[0],M=V.at(-1).split(" ")[0];return`M${L} ${M2}L${V.join("L")}L${M} ${M2}Z`}).join(""),t2=(H,C,V,L)=>{let M={start:C.start,end:C.until},r=r2(b1(H.light.daylight,M),C,V);return i`
    <svg
      class="curves"
      role="img"
      aria-label=${L.label}
      viewBox=${`0 0 ${$3} ${M2}`}
      preserveAspectRatio="none"
    >
      <path class="area" d=${L5(r)}></path>
      ${L.sensors?H.light.sensors.map(e=>E1`<path
                class="line sensor"
                vector-effect="non-scaling-stroke"
                d=${r2(b1(e,M),C,V)}
              ></path>`):a}
      <path
        class="line daylight"
        vector-effect="non-scaling-stroke"
        d=${r}
      ></path>
    </svg>
  `},o2=(H,C)=>i`
  <div class="grid" aria-hidden="true">
    ${C.ticks.map(V=>i`
        <div
          class="grid-line"
          style=${m({top:s(C.y(V))})}
        >
          <span>${V.toLocaleString(H.hass.locale.language)}</span>
        </div>
      `)}
  </div>
`,e1=H=>H.shows("axis")?i`
        <div class="hours" aria-hidden="true">
          ${[0,6,12,18,24].map(C=>i`
              <span style=${m({left:s(C/24)})}>
                ${U5(H.hass,C%24)}
              </span>
            `)}
        </div>
      `:a,J0=H=>H.length*6.5+12,C7=(H,C)=>`${H.describe(C.id).name}, ${H.time(C.start)} \u2013 ${H.time(C.end)}`,I=(H,C,V,L)=>{let M=L.width??H.width;return i`
    <div class=${`strip ${L.kind}`}>
      ${V.map(r=>{let{name:e,color:t}=H.describe(r.id),o=g(r.end,C)-g(r.start,C);return i`
          <div
            class="segment colored"
            data-option=${r.id}
            title=${C7(H,r)}
            style=${m({...l(t),...L2(r,C)})}
          >
            ${L.labels&&o*M>J0(e)?i`<span>${e}</span>`:a}
          </div>
        `})}
    </div>
  `},i2=(H,C,V,L)=>{let M=C.light??C.level;return M===void 0?a:i`
    <div
      class="dot colored"
      data-option=${C.id}
      style=${m({...l(H.describe(C.id).color),left:s(g(C.time,V)),top:s(L.y(M))})}
    ></div>
  `},a2=(H,C)=>{if(C.corrected)return H.text("card.corrected");if(C.level!==void 0)return H.lux(C.level);let V=H.hass.states[H.room.entities.reason??""];return V&&C.reason?H.hass.formatEntityState(V,C.reason):""},A2=(H,C)=>{let{cursor:V,day:L,light:M}=H;if(V===void 0||V<L.start||V>L.until)return a;let r=k1(M.daylight,V),e=C5(L.moments,V),t=C5(L.overlays,V),o=g(V,L),d=p=>{let{name:A,color:x}=H.describe(p.id);return i`
      <div class="tooltip-row colored" style=${m(l(x))}>
        <span class="bullet"></span>${A}
      </div>
    `};return i`
    <div class="crosshair" style=${m({left:s(o)})}></div>
    ${r===null?a:i`<div
            class="cursor-dot"
            style=${m({left:s(o),top:s(C.y(r))})}
          ></div>`}
    <div
      class=${`tooltip ${o>.5?"before":"after"}`}
      style=${m({left:s(o)})}
      role="status"
    >
      <div class="tooltip-time">${H.time(V)}</div>
      ${r===null?a:i`<div class="tooltip-value">${H.lux(r)}</div>`}
      ${e?d(e):a}
      ${t&&H.shows("overlays")?d(t):a}
    </div>
  `},E3=15*6e4,d2=H=>{let{day:C}=H,V=L=>Math.max(C.start,Math.min(C.until,L));return{move:L=>{let M=L.currentTarget.getBoundingClientRect(),r=(L.clientX-M.left)/M.width;H.setCursor(V(C.start+r*(C.end-C.start)))},leave:()=>H.setCursor(void 0),key:L=>{let M={ArrowLeft:-E3,ArrowRight:E3}[L.key];L.key==="Escape"&&H.setCursor(void 0),M&&(L.preventDefault(),H.setCursor(V((H.cursor??C.until)+M)))}}},p2=H=>{if(!H.shows("legend"))return a;let C=H.shows("sensors")&&H.light.sensors.length>0;return i`
    <div class="legend">
      <span><i class="key daylight"></i>${H.text("card.daylight")}</span>
      ${C?i`<span
              ><i class="key sensor"></i>${H.text("card.sensors")}</span
            >`:a}
    </div>
  `},_3=v`
  @layer room {
    .strip {
      position: relative;
      overflow: hidden;
      height: var(--room-strip-height, 28px);
      border-radius: var(--ha-border-radius-md, 8px);
      background: var(--room-option-background);
    }
    .strip.overlays {
      height: var(--room-overlay-height, 20px);
      border-radius: var(--ha-border-radius-sm, 4px);
    }
    .segment {
      position: absolute;
      inset-block: 0;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      overflow: hidden;
      pointer-events: auto;
      background: var(--option-color);
      color: var(--option-text-color);
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      font-weight: var(--ha-font-weight-medium);
      white-space: nowrap;
      /* A gap in the color of the card tells neighbours apart. */
      box-shadow: inset -1.5px 0 var(--room-card-color);
    }
    .segment span {
      padding-inline: var(--ha-space-2, 8px);
    }
    .strip.overlays .segment {
      border-radius: var(--ha-border-radius-sm, 4px);
      box-shadow: none;
    }

    .plot {
      position: relative;
      outline: none;
      touch-action: pan-y;
      pointer-events: auto;
      cursor: crosshair;
      border-radius: var(--ha-border-radius-sm, 4px);
    }
    .plot:focus-visible {
      box-shadow: 0 0 0 2px var(--room-accent-color);
    }
    .curves {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .line {
      fill: none;
      stroke-width: 2;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .line.daylight {
      stroke: var(--room-daylight-color, var(--room-accent-color));
    }
    .line.sensor {
      stroke: var(--room-sensor-color, var(--secondary-text-color));
      stroke-width: 1.5;
      stroke-dasharray: 1 4;
    }
    .area {
      fill: var(--room-daylight-color, var(--room-accent-color));
      opacity: var(--room-area-opacity, 0.12);
    }
    .grid-line {
      position: absolute;
      inset-inline: 0;
      border-top: 1px solid var(--divider-color);
    }
    .grid-line span {
      position: absolute;
      right: 100%;
      margin-right: var(--ha-space-2, 8px);
      transform: translateY(-50%);
    }
    .grid,
    .hours,
    .legend {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .hours {
      position: relative;
      height: 16px;
      margin-top: 6px;
    }
    .hours span {
      position: absolute;
      transform: translateX(-50%);
      white-space: nowrap;
    }
    .hours span:first-child {
      transform: none;
    }
    .hours span:last-child {
      transform: translateX(-100%);
    }
    /* Time goes from left to right in every language. */
    .plot,
    .hours,
    .strip {
      direction: ltr;
    }
    @container (max-width: 260px) {
      .hours span:nth-child(even) {
        display: none;
      }
    }

    .dot,
    .cursor-dot {
      position: absolute;
      width: 12px;
      height: 12px;
      margin: -6px;
      box-sizing: border-box;
      border-radius: 50%;
      border: 2px solid var(--room-card-color);
      background: var(--option-color);
      pointer-events: none;
    }
    .cursor-dot {
      background: var(--primary-text-color);
    }
    .crosshair {
      position: absolute;
      inset-block: 0;
      border-left: 1px solid var(--secondary-text-color);
      pointer-events: none;
    }
    .tooltip {
      position: absolute;
      z-index: 1;
      top: var(--ha-space-2, 8px);
      padding: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
      border-radius: var(--ha-border-radius-md, 8px);
      background: var(--card-background-color);
      box-shadow: var(--ha-box-shadow-m, 0 3px 8px rgba(0, 0, 0, 0.25));
      color: var(--primary-text-color);
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      white-space: nowrap;
      pointer-events: none;
    }
    .tooltip.after {
      transform: translateX(10px);
    }
    .tooltip.before {
      transform: translateX(calc(-100% - 10px));
    }
    .tooltip-time {
      color: var(--secondary-text-color);
    }
    .tooltip-value {
      font-size: var(--ha-font-size-l);
      line-height: 22px;
      font-weight: var(--ha-font-weight-medium);
    }
    .tooltip-row {
      display: flex;
      align-items: center;
      gap: 6px;
      line-height: 18px;
    }
    .bullet {
      flex: none;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--option-color);
    }

    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ha-space-1, 4px) var(--ha-space-4, 16px);
    }
    .legend span {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .key {
      width: 16px;
      border-top: 3px solid var(--room-daylight-color, var(--room-accent-color));
      border-radius: 2px;
    }
    .key.sensor {
      border-top: 2px dotted
        var(--room-sensor-color, var(--secondary-text-color));
      border-radius: 0;
    }
  }
`;var H7=H=>{let{day:C,range:V,hass:L,text:M}=H;return V==="week"?M("card.last_days",{days:String(j)}):C.offset===0?M("card.today"):C.offset===1?M("card.yesterday"):new Intl.DateTimeFormat(L.locale.language,{weekday:"long",day:"numeric",month:"long",timeZone:E(L)}).format(C.start)},V7=H=>{let C=H.range==="week"?"week":H.day.offset===0?"day":void 0;return i`
    <ha-control-select
      class="ranges"
      .label=${H.text("card.range")}
      .value=${C}
      .options=${[{value:"day",label:H.text("card.today")},{value:"week",label:H.text("card.days",{days:String(j)})}]}
      @value-changed=${V=>{V.stopPropagation(),V.detail.value&&H.setRange(V.detail.value)}}
    ></ha-control-select>
  `},L7=H=>{let{offset:C}=H.day,V=(L,M,r)=>i`
    <ha-icon-button
      .label=${L}
      .path=${M}
      .disabled=${r<0||r>=j}
      @click=${()=>H.setDay(r)}
    ></ha-icon-button>
  `;return i`
    <div class="days-nav">
      ${V(H.text("card.previous_day"),C3,C+1)}
      ${V(H.text("card.next_day"),H3,C-1)}
    </div>
  `},m1=(H,C)=>{let V=H.shows("name"),L=H.shows("navigation");return!V&&!L?a:i`
    <div class="header">
      <div class="heading">
        ${V?i`<div class="name">${H.room.name}</div>`:a}
        <div class="day">${H7(H)}</div>
      </div>
      ${L?C==="ranges"?V7(H):L7(H):a}
    </div>
  `},N3=v`
  @layer room {
    .header {
      display: flex;
      align-items: center;
      gap: var(--ha-space-3, 12px);
      min-height: 40px;
    }
    .heading {
      flex: 1;
      min-width: 0;
    }
    .name,
    .day {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .name {
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      font-weight: var(--ha-font-weight-medium);
    }
    .day {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .day::first-letter {
      text-transform: uppercase;
    }
    .ranges {
      flex: none;
      width: auto;
      min-width: 136px;
      --control-select-thickness: 36px;
      --control-select-border-radius: var(--room-option-radius);
      --control-select-color: var(--room-accent-color);
      font-size: var(--ha-font-size-s);
    }
    @container (max-width: 280px) {
      .header:has(.ranges) {
        flex-direction: column;
        align-items: stretch;
      }
    }
    .days-nav {
      flex: none;
      display: flex;
      margin-inline-end: calc(-1 * var(--ha-space-2, 8px));
      color: var(--secondary-text-color);
      --ha-icon-button-size: 40px;
      --mdc-icon-button-size: 40px;
    }
  }
`;var M5=30,M7=3,r7=(H,C)=>{let V=[];return H.flatMap(({change:L,name:M,time:r,at:e})=>{let t=(M.length+r.length)*7+28,o=Math.max(4,Math.min(C-t-4,e*C-(e<.5?14:t-14))),d=V.findIndex(p=>p+4<=o);return d<0&&(d=V.length),d>=M7?[]:(V[d]=o+t,[{change:L,row:d,name:M,time:r,left:o}])})},e7=(H,C,V)=>{if(C.level===void 0)return a;let L=g(C.time,H.day);return i`
    <div
      class=${`level ${L<.5?"after":"before"}`}
      data-option=${C.id}
      style=${m({left:s(L),top:s(V.y(C.light??C.level))})}
    >
      ${H.lux(C.level)}
    </div>
  `},W3=H=>{let{day:C,light:V,shows:L,text:M}=H,r=e2(H),e=d2(H),t=Math.max(200,H.width-32),o=L("times")?r7(V.changes.map(A=>({change:A,name:H.describe(A.id).name,time:H.time(A.time),at:g(A.time,C)})),t):[],d=Math.max(0,...o.map(({row:A})=>A+1)),p=L("overlays")&&C.overlays.length>0;return i`
    <div class="content">
      ${m1(H,"days")}
      <div
        class="scene"
        style=${m({"--_top":`${d*M5+12}px`})}
      >
        <div class="zones">
          ${C.moments.map(A=>i`
              <div
                class="zone colored"
                data-option=${A.id}
                style=${m({...l(H.describe(A.id).color),...L2(A,C)})}
              ></div>
            `)}
        </div>
        ${o.map(({change:A,row:x})=>i`
            <div
              class="stem"
              style=${m({left:s(g(A.time,C)),top:`${x*M5+20}px`})}
            ></div>
          `)}
        <div
          class="plot"
          tabindex="0"
          role="group"
          aria-label=${M("card.daylight")}
          @pointermove=${e.move}
          @pointerdown=${e.move}
          @pointerleave=${e.leave}
          @blur=${e.leave}
          @keydown=${e.key}
        >
          ${t2(H,C,r,{sensors:L("sensors"),label:M("card.daylight")})}
          ${V.changes.map(A=>i2(H,A,C,r))}
          ${L("levels")?V.changes.map(A=>e7(H,A,r)):a}
          ${A2(H,r)}
        </div>
        ${o.map(({change:A,row:x,name:Z,time:R,left:B1})=>i`
            <div
              class="tag colored"
              data-option=${A.id}
              style=${m({...l(H.describe(A.id).color),left:`${B1}px`,top:`${x*M5+6}px`})}
            >
              <b>${Z}</b> ${R}
            </div>
          `)}
        ${p?I(H,C,C.overlays,{kind:"overlays",labels:!0,width:t}):a}
      </div>
      ${e1(H)} ${p2(H)}
    </div>
  `},I3=v`
  @layer room {
    ha-card.background {
      --room-daylight-color: var(--primary-text-color);
      --room-area-opacity: 0;
    }
    .background .content {
      flex: 1;
      padding: var(--ha-space-4, 16px);
      gap: var(--ha-space-3, 12px);
    }
    .background.plain .content {
      padding-inline: 0;
    }
    .background .hours {
      margin-top: -6px;
    }
    .scene {
      position: relative;
      flex: none;
      display: flex;
      flex-direction: column;
      height: var(--room-chart-height, 280px);
      box-sizing: border-box;
      padding: var(--_top) 0 var(--ha-space-2, 8px);
      direction: ltr;
    }
    .fixed-height .scene {
      flex: 1;
      height: auto;
      min-height: 140px;
    }
    .zones {
      position: absolute;
      inset: 0;
      overflow: hidden;
      border-radius: var(--room-option-radius);
      background: var(--room-option-background);
    }
    .zone {
      position: absolute;
      inset-block: 0;
      background: var(--option-color);
      opacity: var(--room-zone-opacity, 0.32);
      box-shadow: inset -1.5px 0 var(--room-card-color);
    }
    .stem {
      position: absolute;
      bottom: var(--ha-space-2, 8px);
      border-left: 1px solid var(--primary-text-color);
      opacity: 0.32;
      pointer-events: none;
    }
    .scene .plot {
      flex: 1;
      min-height: 60px;
      margin-bottom: var(--ha-space-2, 8px);
    }
    .scene .strip.overlays {
      background: none;
      margin-inline: 0;
    }
    .tag {
      position: absolute;
      height: 24px;
      padding: 0 10px;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--option-color);
      color: var(--option-text-color);
      font-size: var(--ha-font-size-s);
      line-height: 24px;
      white-space: nowrap;
      pointer-events: none;
    }
    .tag b {
      font-weight: var(--ha-font-weight-medium);
    }
    .level {
      position: absolute;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      white-space: nowrap;
      pointer-events: none;
    }
    .level.after {
      transform: translate(12px, -50%);
    }
    .level.before {
      transform: translate(calc(-100% - 12px), -50%);
    }
  }
`;var U3="\u2013",t7=H=>H.room.moments.map(({id:C})=>{let V=H5(H.day.moments,C),L=H.light.changes.find(({time:M})=>M===V);return{id:C,time:V===void 0?U3:H.time(V),note:L?a2(H,L):""}}),o7=H=>H.room.moments.map(({id:C})=>{let V=D3(H.week.flatMap(r=>{let e=H5(r.moments,C);return e===void 0?[]:[e-r.start]})),L=H.week.at(-1).start,M=r=>H.time(L+r);return{id:C,time:V?M(V.median):U3,note:V?`${M(V.earliest)} \u2013 ${M(V.latest)}`:""}}),G3=(H,C)=>i`
  <div class="times">
    ${C.map(({id:V,time:L,note:M})=>{let{name:r,color:e}=H.describe(V);return i`
        <div
          class="time colored"
          data-option=${V}
          style=${m(l(e))}
        >
          <span class="label"><span class="bullet"></span>${r}</span>
          <span class="value">${L}</span>
          <span class="note">${M}</span>
        </div>
      `})}
  </div>
`,i7=H=>{let{day:C,light:V,shows:L,text:M}=H,r=e2(H),e=d2(H),t=H.width-64;return i`
    <div class="tracks">
      ${L("moments")?I(H,C,C.moments,{kind:"moments",labels:!0,width:t}):a}
      ${L("overlays")&&C.overlays.length?I(H,C,C.overlays,{kind:"overlays",labels:!0,width:t}):a}
      ${L("light")?i`
              <div
                class="plot"
                tabindex="0"
                role="group"
                aria-label=${M("card.daylight")}
                @pointermove=${e.move}
                @pointerdown=${e.move}
                @pointerleave=${e.leave}
                @blur=${e.leave}
                @keydown=${e.key}
              >
                ${L("axis")?o2(H,r):a}
                ${V.changes.map(o=>{let d=o.light??o.level;return i`
                    <div
                      class="drop colored"
                      data-option=${o.id}
                      style=${m({...l(H.describe(o.id).color),left:s(g(o.time,C)),top:s(d===void 0?0:r.y(d))})}
                    ></div>
                  `})}
                ${t2(H,C,r,{sensors:L("sensors"),label:M("card.daylight")})}
                ${V.changes.map(o=>i2(H,o,C,r))}
                ${A2(H,r)}
              </div>
            `:a}
      ${e1(H)}
    </div>
    ${L("light")?p2(H):a}
    ${L("times")?G3(H,t7(H)):a}
  `},a7=H=>{let{hass:C,week:V,shows:L,text:M}=H,r=new Intl.DateTimeFormat(C.locale.language,{weekday:"short",timeZone:E(C)});return i`
    <div class="week">
      ${V.map(e=>i`
          <button
            type="button"
            class=${`week-day${e.offset===0?" today":""}`}
            aria-label=${M("card.show_day",{day:r.format(e.start)})}
            @click=${()=>H.setDay(e.offset)}
          >
            <span class="weekday">
              ${e.offset===0?M("card.today"):r.format(e.start)}
            </span>
            <span class="week-strips">
              ${I(H,e,e.moments,{kind:"moments"})}
              ${L("overlays")&&e.overlays.length?I(H,e,e.overlays,{kind:"overlays"}):a}
            </span>
          </button>
        `)}
      <div class="week-axis">${e1(H)}</div>
    </div>
    ${L("times")?i`<div class="usual">
            <div class="caption">${M("card.usual")}</div>
            ${G3(H,o7(H))}
          </div>`:a}
  `},z3=H=>i`
  <div class="content">
    ${m1(H,"ranges")}
    ${H.range==="week"?a7(H):i7(H)}
  </div>
`,Q3=v`
  @layer room {
    .bar .content {
      flex: 1;
      padding: var(--ha-space-4, 16px);
      gap: var(--ha-space-3, 12px);
    }
    .bar.plain .content {
      padding-inline: 0;
    }
    /* Room for the numbers of the axis, which every track lines up with. */
    .tracks {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding-inline-start: 36px;
    }
    .tracks:not(:has(.grid)) {
      padding-inline-start: 0;
    }
    .tracks .strip + .strip {
      margin-top: var(--ha-space-1, 4px);
    }
    .tracks .plot {
      flex: none;
      height: var(--room-chart-height, 180px);
      margin-top: var(--ha-space-4, 16px);
    }
    .fixed-height .tracks .plot {
      flex: 1 1 auto;
      height: auto;
      min-height: 80px;
    }
    .drop {
      position: absolute;
      bottom: 0;
      width: 2px;
      margin-left: -1px;
      background: var(--option-color);
      pointer-events: none;
    }

    .times {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(64px, 1fr));
      gap: var(--ha-space-2, 8px);
    }
    .time {
      min-width: 0;
      display: flex;
      flex-direction: column;
    }
    .time .label,
    .time .note,
    .usual .caption {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .time .label {
      display: flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }
    .time .value {
      font-size: var(--ha-font-size-l);
      line-height: 24px;
      font-weight: var(--ha-font-weight-medium);
    }
    .usual {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-2, 8px);
    }

    .week {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-1, 4px);
    }
    .week-day {
      display: flex;
      align-items: center;
      gap: var(--ha-space-2, 8px);
      min-height: 28px;
      padding: 0;
      border-radius: var(--ha-border-radius-md, 8px);
      text-align: start;
    }
    .week-day .weekday {
      flex: none;
      width: 32px;
      font-size: var(--ha-font-size-s);
      color: var(--secondary-text-color);
      overflow: hidden;
    }
    .week-day.today .weekday {
      color: var(--primary-text-color);
      font-weight: var(--ha-font-weight-medium);
    }
    .week-strips {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .week .strip {
      height: 20px;
    }
    .week .strip.overlays {
      height: 6px;
    }
    .week-axis {
      padding-inline-start: 40px;
    }
  }
`;var r5=36e5,A7=(H,C)=>{if(C.corrected||C.level===void 0)return a2(H,C);let V=`card.${C.reason}_${C.rising?"up":"down"}`;return H.text(V,{level:H.lux(C.level)})},K3=(H,C,V)=>{let L={start:C.time-r5,end:C.time+r5,until:Math.min(C.time+r5,H.day.until)},M=b1(H.light.daylight,{start:L.start,end:L.until},120);if(!M.some(({value:o})=>o!==null))return a;let r=V5([...M.map(({value:o})=>o),C.level??null]),e=r2(M,L,r),t=C.light??C.level??null;return i`
    <div
      class=${V?"crossing":"crossing small"}
      aria-hidden=${V?a:"true"}
    >
      ${V&&H.shows("axis")?o2(H,r):a}
      <svg
        class="curves"
        role="img"
        aria-label=${H.text("card.daylight")}
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
      >
        <path class="area" d=${L5(e)}></path>
        <path
          class="line daylight"
          vector-effect="non-scaling-stroke"
          d=${e}
        ></path>
      </svg>
      ${C.level===void 0?a:i`<div
              class="threshold"
              style=${m({top:s(r.y(C.level))})}
            >
              ${V?i`<span class=${C.rising?"at-start":"at-end"}>
                      ${H.text("card.level",{level:H.lux(C.level)})}
                    </span>`:a}
            </div>`}
      ${t===null?a:i`<div
              class="dot"
              style=${m({left:"50%",top:s(r.y(t))})}
            ></div>`}
    </div>
    ${V&&H.shows("axis")?i`<div class="crossing-axis" aria-hidden="true">
            <span>${H.time(L.start)}</span>
            <span>${H.time(C.time)}</span>
            <span>${H.time(L.end)}</span>
          </div>`:a}
  `},d7=(H,C)=>{let V=H.describe(C.id),L=H.shows("light")&&C.light!==null,M=L&&H.open===C.time,r=i`
    ${j3(H,V)}
    <span class="texts">
      <span class="primary">${V.name}</span>
      <span class="secondary">${A7(H,C)}</span>
    </span>
    ${L&&!M?K3(H,C,!1):a}
    <span class="at">${H.time(C.time)}</span>
  `;return i`
    <li
      class="entry colored"
      data-option=${C.id}
      style=${m(l(V.color))}
    >
      ${L?i`
              <button
                type="button"
                class="row"
                aria-expanded=${String(M)}
                @click=${()=>H.setOpen(M?void 0:C.time)}
              >
                <ha-ripple></ha-ripple>
                ${r}
              </button>
              ${M?i`<div class="detail">
                      ${K3(H,C,!0)}
                    </div>`:a}
            `:i`<div class="row">${r}</div>`}
    </li>
  `},j3=(H,C)=>i`<span class="bubble">${b(C,H.room)}</span>`,p7=(H,C)=>{let{day:V,text:L,time:M}=H,r=H.describe(C.id),e=C.end>=V.until,t=C.attributes.source==="home"&&!H.isHome;return i`
    <li
      class="entry overlay colored"
      data-option=${C.id}
      style=${m(l(r.color))}
    >
      <div class="row">
        ${j3(H,r)}
        <span class="texts">
          <span class="primary">${r.name}</span>
          <span class="secondary">
            ${L(`log.${t?"home_overlay":"overlay"}${e?"":"_until"}`,{time:M(C.end)})}
          </span>
        </span>
        <span class="at">
          ${C.open?L("card.earlier"):M(C.start)}
        </span>
      </div>
    </li>
  `},q3=H=>{let{day:C,light:V,shows:L,text:M}=H,r=[...V.changes.map(e=>({time:e.time,row:()=>d7(H,e)})),...L("overlays")?C.overlays.map(e=>({time:e.start,row:()=>p7(H,e)})):[]].sort((e,t)=>t.time-e.time);return i`
    <div class="content">
      <div class="top">
        ${m1(H,"days")}
        ${L("moments")?i`<div>
                ${I(H,C,C.moments,{kind:"moments"})}
                ${e1(H)}
              </div>`:a}
      </div>
      ${r.length?i`<ul class="entries">
              ${r.map(({row:e})=>e())}
            </ul>`:H.loading?a:i`<div class="empty">${M("card.no_changes")}</div>`}
    </div>
  `},Y3=v`
  @layer room {
    .log .content {
      flex: 1;
      min-height: 0;
      padding-block: var(--ha-space-4, 16px) var(--ha-space-2, 8px);
      gap: var(--ha-space-2, 8px);
    }
    .log .top {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-3, 12px);
      padding-inline: var(--ha-space-4, 16px);
    }
    .log .strip.moments {
      height: var(--room-strip-height, 12px);
      border-radius: var(--ha-border-radius-sm, 4px);
    }
    .entries {
      list-style: none;
      margin: 0;
      padding: 0 var(--ha-space-2, 8px);
      pointer-events: auto;
    }
    .fixed-height .entries {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
    }
    .entry .row {
      position: relative;
      overflow: hidden;
      width: 100%;
      min-height: 52px;
      box-sizing: border-box;
      padding: var(--ha-space-2, 8px);
      display: flex;
      align-items: center;
      gap: var(--ha-space-3, 12px);
      border-radius: var(--room-option-radius);
      text-align: start;
      --ha-ripple-color: var(--option-color);
    }
    .bubble {
      flex: none;
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      border-radius: var(--ha-tile-icon-border-radius, 50%);
      background: color-mix(in srgb, var(--option-icon-color) 20%, transparent);
      color: var(--option-icon-color);
      --mdc-icon-size: 22px;
    }
    .texts {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }
    .primary {
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      font-weight: var(--ha-font-weight-medium);
    }
    .secondary {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .at {
      flex: none;
      min-width: 38px;
      text-align: end;
      font-size: var(--ha-font-size-m);
      font-variant-numeric: tabular-nums;
    }
    .crossing {
      position: relative;
      height: var(--room-crossing-height, 140px);
    }
    .crossing.small {
      flex: none;
      width: 72px;
      height: 32px;
    }
    .small .line {
      stroke-width: 1.5;
    }
    .small .dot {
      width: 9px;
      height: 9px;
      margin: -4.5px;
      border-width: 1.5px;
    }
    .threshold {
      position: absolute;
      inset-inline: 0;
      border-top: 2px dashed var(--option-color);
    }
    .small .threshold {
      border-top: 1px dashed var(--secondary-text-color);
      opacity: 0.6;
    }
    .threshold span {
      position: absolute;
      bottom: 4px;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      white-space: nowrap;
    }
    .threshold .at-start {
      left: 4px;
    }
    .threshold .at-end {
      right: 4px;
    }
    .detail {
      padding: var(--ha-space-4, 16px) var(--ha-space-2, 8px)
        var(--ha-space-3, 12px) 44px;
      direction: ltr;
    }
    .detail:not(:has(.grid)) {
      padding-inline-start: var(--ha-space-2, 8px);
    }
    .crossing-axis {
      display: flex;
      justify-content: space-between;
      margin-top: 6px;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .empty {
      padding: var(--ha-space-4, 16px);
      text-align: center;
      color: var(--secondary-text-color);
    }
    @container (max-width: 300px) {
      .crossing.small {
        display: none;
      }
    }
  }
`;var w1=class{histories={};loading=!0;failed=!1;_key="";_connection;_stop;_changed;constructor(C){this._changed=C}update(C,V){let{entityIds:L,start:M,end:r,attributes:e}=V,t=JSON.stringify([L,M,r,e]);if(t===this._key&&this._connection===C.connection||(this.stop(),this._key=t,this._connection=C.connection,this.histories={},this.failed=!1,this.loading=L.length>0,!L.length))return;let o=!1,d=C.connection.subscribeMessage(({states:p})=>{o||(this.histories=P3(this.histories,p),this.loading=!1,this._changed())},{type:"history/stream",entity_ids:L,start_time:M.toISOString(),...r?{end_time:r.toISOString()}:{},minimal_response:!e,no_attributes:!e,significant_changes_only:!1});this._stop=()=>{o=!0,d.then(p=>p()).catch(()=>{})},d.catch(()=>{o||(this.failed=!0,this.loading=!1,this._changed())})}stop(){this._stop?.(),this._stop=void 0,this._key=""}};var m7=(H,C,V)=>{let{year:L,month:M,day:r}=G1(H,V);return T2({year:L,month:M,day:r-C,hour:0,minute:0,second:0},V)},X3,J3,C0,H0,V0,L0,M0,u,e5,t5,o5,i5,a5,A5,T=class extends(M0=_,L0=[y()],V0=[y()],H0=[y()],C0=[y()],J3=[y()],X3=[y()],M0){constructor(){super(...arguments);S(this,"layouts",H2);h(this,e5,n(u,8,this,0)),n(u,11,this);h(this,t5,n(u,12,this,"day")),n(u,15,this);h(this,o5,n(u,16,this,0)),n(u,19,this);h(this,i5,n(u,20,this)),n(u,23,this);h(this,a5,n(u,24,this)),n(u,27,this);h(this,A5,n(u,28,this,400)),n(u,31,this);S(this,"_changed",()=>{this._revision+=1});S(this,"_states",new w1(this._changed));S(this,"_light",new w1(this._changed));S(this,"_resize",new ResizeObserver(([V])=>{let L=Math.round(V.contentRect.width);L&&(this._width=L)}));S(this,"_clock")}static async getConfigElement(){return await K1(),document.createElement(y1)}static getStubConfig(V){return{layout:"bar",device:I1(V)}}setConfig(V){super.setConfig(V),A1(V,"range",C2),this._range=V.range??"day",this._offset=0}getCardSize(){return 6}connectedCallback(){super.connectedCallback(),this._resize.observe(this),this._clock=setInterval(this._changed,6e4),this._changed()}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect(),clearInterval(this._clock),this._states.stop(),this._light.stop()}get _isBar(){return this.layoutName==="bar"}_dayStart(V){let L=E(this.hass);return m7(z1(new Date,L),V,L)}willUpdate(V){super.willUpdate(V);let{hass:L,_config:M}=this;if(!L||!M||!this.isConnected)return;let r=P(L,M.device),e=o=>o.filter(d=>d!==void 0&&d in L.states),t=!this._isBar;this._states.update(L,{entityIds:e([r.state,r.moment]),start:this._dayStart(t?this._offset:j-1),end:t&&this._offset?this._dayStart(this._offset-1):void 0,attributes:!0}),this._light.update(L,{entityIds:e([r.daylight,r.reason,...B2.map(o=>r[o]),...this._sensors(L,r.daylight)]),start:this._dayStart(this._offset),end:this._offset?this._dayStart(this._offset-1):void 0,attributes:!1})}_sensors(V,L){let M=D(V,L)?.attributes.sensors;return this.shows("sensors")&&Array.isArray(M)?M:[]}_day(V,L,M,r){let e=this._dayStart(V).getTime(),t=this._dayStart(V-1).getTime(),o={start:e,end:t};return{...o,offset:V,until:Math.min(t,L),moments:J2(M,o),overlays:J2(r,o)}}_readLight(V,L){let{histories:M}=this._light,r=t=>T3(M[t??""]),e=r(V.entities.daylight);return{daylight:e,sensors:this._sensors(this.hass,V.entities.daylight).map(r),changes:F3(L.moments,{reason:M[V.entities.reason??""]??[],light:e,levels:Object.fromEntries(B2.map(t=>[t,r(V.entities[t])]))})}}_view(V){let L=this.hass,{histories:M}=this._states,r=Date.now(),e=X2(M[V.entities.moment??""],r),t=X2(M[V.entities.state??""],r,({a:p})=>p?.source!==void 0&&p.source!=="moment"),o=this._day(this._offset,r,e,t),d=new Intl.NumberFormat(L.locale.language,{maximumFractionDigits:1});return{hass:L,config:this._config,room:V,describe:F2(L,V.entities),isHome:P2(L,this._config.device),day:o,light:this._readLight(V,o),week:this._isBar?Array.from({length:j},(p,A)=>this._day(j-1-A,r,e,t)):[],range:this._isBar?this._range:"day",width:this._width,cursor:this._cursor,open:this._open,loading:this._states.loading,failed:this._states.failed,shows:p=>this.shows(p),text:(p,A)=>this.text(p,A),time:p=>g1(L,new Date(p)),lux:p=>`${d.format(p>=100?Math.round(p):p)} lx`,setCursor:p=>{this._cursor=p},setOpen:p=>{this._open=p},setRange:p=>{this._range=p,this._offset=0,this._cursor=void 0},setDay:p=>{this._range="day",this._offset=p,this._cursor=void 0,this._open=void 0}}}renderContent(V){let L=this._view(V),M={bar:z3,background:W3,log:q3};return i`
      ${this.renderTapArea(V)}
      ${L.failed?i`<ha-alert alert-type="warning">
              ${this.text("card.no_history")}
            </ha-alert>`:M[this.layoutName](L)}
    `}};u=U(M0),e5=new WeakMap,t5=new WeakMap,o5=new WeakMap,i5=new WeakMap,a5=new WeakMap,A5=new WeakMap,c(u,4,"_revision",L0,T,e5),c(u,4,"_range",V0,T,t5),c(u,4,"_offset",H0,T,o5),c(u,4,"_cursor",C0,T,i5),c(u,4,"_open",J3,T,a5),c(u,4,"_width",X3,T,A5),N(u,T),S(T,"styles",[j1,N3,_3,Q3,I3,Y3]);customElements.get(p1)||customElements.define(p1,T);var n7=[[H1,"control"],[p1,"history"]];window.customCards=window.customCards??[];for(let[H,C]of n7)window.customCards.some(V=>V.type===H)||window.customCards.push({type:H,get name(){return O(void 0,`${C}.name`)},get description(){return O(void 0,`${C}.description`)},preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-room-state/blob/main/docs/cards.md",getEntitySuggestion:(V,L)=>{let M=D5(V,L);return M?Object.keys(M1[C]).map(r=>({label:O(V,`editor.layout.${r}`),config:{type:`custom:${H}`,layout:r,device:M}})):null}});window.loadCardHelpers?.();console.info("%c room-state-cards %c 0.0.3 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;");
