var n0=Object.create;var Z2=Object.defineProperty;var p0=Object.getOwnPropertyDescriptor;var x5=(H,C)=>(C=Symbol[H])?C:Symbol.for("Symbol."+H),m1=H=>{throw TypeError(H)};var v5=(H,C,V)=>C in H?Z2(H,C,{enumerable:!0,configurable:!0,writable:!0,value:V}):H[C]=V;var p5=(H,C)=>Z2(H,"name",{value:C,configurable:!0});var J=H=>[,,,n0(H?.[x5("metadata")]??null)],s5=["class","method","getter","setter","accessor","field","value","get","set"],S1=H=>H!==void 0&&typeof H!="function"?m1("Function expected"):H,m0=(H,C,V,L,M)=>({kind:s5[H],name:C,metadata:L,addInitializer:r=>V._?m1("Already initialized"):M.push(S1(r||null))}),I=(H,C)=>v5(C,x5("metadata"),H[3]),s=(H,C,V,L)=>{for(var M=0,r=H[C>>1],e=r&&r.length;M<e;M++)C&1?r[M].call(V):L=r[M].call(V,L);return L},f=(H,C,V,L,M,r)=>{var e,t,o,A,n,i=C&7,v=!!(C&8),m=!!(C&16),u=i>3?H.length+1:i?v?1:2:0,g=s5[i+5],l=i>3&&(H[u-1]=[]),T=H[u]||(H[u]=[]),h=i&&(!m&&!v&&(M=M.prototype),i<5&&(i>3||!m)&&p0(i<4?M:{get[V](){return m5(this,r)},set[V](p){return l5(this,r,p)}},V));i?m&&i<4&&p5(r,(i>2?"set ":i>1?"get ":"")+V):p5(M,V);for(var X=L.length-1;X>=0;X--)A=m0(i,V,o={},H[3],T),i&&(A.static=v,A.private=m,n=A.access={has:m?p=>l0(M,p):p=>V in p},i^3&&(n.get=m?p=>(i^1?m5:x0)(p,M,i^4?r:h.get):p=>p[V]),i>2&&(n.set=m?(p,R)=>l5(p,M,R,i^4?r:h.set):(p,R)=>p[V]=R)),t=(0,L[X])(i?i<4?m?r:h[g]:i>4?void 0:{get:h.get,set:h.set}:M,A),o._=1,i^4||t===void 0?S1(t)&&(i>4?l.unshift(t):i?m?r=t:h[g]=t:M=t):typeof t!="object"||t===null?m1("Object expected"):(S1(e=t.get)&&(h.get=e),S1(e=t.set)&&(h.set=e),S1(e=t.init)&&l.unshift(e));return i||I(H,M),h&&Z2(M,V,h),m?i^4?r:h:M},c=(H,C,V)=>v5(H,typeof C!="symbol"?C+"":C,V),u2=(H,C,V)=>C.has(H)||m1("Cannot "+V),l0=(H,C)=>Object(C)!==C?m1('Cannot use the "in" operator on this value'):H.has(C),m5=(H,C,V)=>(u2(H,C,"read from private field"),V?V.call(H):C.get(H)),y=(H,C,V)=>C.has(H)?m1("Cannot add the same private member more than once"):C instanceof WeakSet?C.add(H):C.set(H,V),l5=(H,C,V,L)=>(u2(H,C,"write to private field"),L?L.call(H,V):C.set(H,V),V),x0=(H,C,V)=>(u2(H,C,"access private method"),V);var N1=globalThis,W1=N1.ShadowRoot&&(N1.ShadyCSS===void 0||N1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,c2=Symbol(),Z5=new WeakMap,h1=class{constructor(C,V,L){if(this._$cssResult$=!0,L!==c2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=V}get styleSheet(){let C=this.o,V=this.t;if(W1&&C===void 0){let L=V!==void 0&&V.length===1;L&&(C=Z5.get(V)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),L&&Z5.set(V,C))}return C}toString(){return this.cssText}},u5=H=>new h1(typeof H=="string"?H:H+"",void 0,c2),Z=(H,...C)=>{let V=H.length===1?H[0]:C.reduce((L,M,r)=>L+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e=="number")return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(M)+H[r+1],H[0]);return new h1(V,H,c2)},c5=(H,C)=>{if(W1)H.adoptedStyleSheets=C.map(V=>V instanceof CSSStyleSheet?V:V.styleSheet);else for(let V of C){let L=document.createElement("style"),M=N1.litNonce;M!==void 0&&L.setAttribute("nonce",M),L.textContent=V.cssText,H.appendChild(L)}},S2=W1?H=>H:H=>H instanceof CSSStyleSheet?(C=>{let V="";for(let L of C.cssRules)V+=L.cssText;return u5(V)})(H):H;var{is:v0,defineProperty:s0,getOwnPropertyDescriptor:Z0,getOwnPropertyNames:u0,getOwnPropertySymbols:c0,getPrototypeOf:S0}=Object,I1=globalThis,S5=I1.trustedTypes,h0=S5?S5.emptyScript:"",O0=I1.reactiveElementPolyfillSupport,O1=(H,C)=>H,g1={toAttribute(H,C){switch(C){case Boolean:H=H?h0:null;break;case Object:case Array:H=H==null?H:JSON.stringify(H)}return H},fromAttribute(H,C){let V=H;switch(C){case Boolean:V=H!==null;break;case Number:V=H===null?null:Number(H);break;case Object:case Array:try{V=JSON.parse(H)}catch{V=null}}return V}},U1=(H,C)=>!v0(H,C),h5={attribute:!0,type:String,converter:g1,reflect:!1,useDefault:!1,hasChanged:U1};Symbol.metadata??=Symbol("metadata"),I1.litPropertyMetadata??=new WeakMap;var U=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,V=h5){if(V.state&&(V.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((V=Object.create(V)).wrapped=!0),this.elementProperties.set(C,V),!V.noAccessor){let L=Symbol(),M=this.getPropertyDescriptor(C,L,V);M!==void 0&&s0(this.prototype,C,M)}}static getPropertyDescriptor(C,V,L){let{get:M,set:r}=Z0(this.prototype,C)??{get(){return this[V]},set(e){this[V]=e}};return{get:M,set(e){let t=M?.call(this);r?.call(this,e),this.requestUpdate(C,t,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??h5}static _$Ei(){if(this.hasOwnProperty(O1("elementProperties")))return;let C=S0(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(O1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(O1("properties"))){let V=this.properties,L=[...u0(V),...c0(V)];for(let M of L)this.createProperty(M,V[M])}let C=this[Symbol.metadata];if(C!==null){let V=litPropertyMetadata.get(C);if(V!==void 0)for(let[L,M]of V)this.elementProperties.set(L,M)}this._$Eh=new Map;for(let[V,L]of this.elementProperties){let M=this._$Eu(V,L);M!==void 0&&this._$Eh.set(M,V)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let V=[];if(Array.isArray(C)){let L=new Set(C.flat(1/0).reverse());for(let M of L)V.unshift(S2(M))}else C!==void 0&&V.push(S2(C));return V}static _$Eu(C,V){let L=V.attribute;return L===!1?void 0:typeof L=="string"?L:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,V=this.constructor.elementProperties;for(let L of V.keys())this.hasOwnProperty(L)&&(C.set(L,this[L]),delete this[L]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return c5(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,V,L){this._$AK(C,L)}_$ET(C,V){let L=this.constructor.elementProperties.get(C),M=this.constructor._$Eu(C,L);if(M!==void 0&&L.reflect===!0){let r=(L.converter?.toAttribute!==void 0?L.converter:g1).toAttribute(V,L.type);this._$Em=C,r==null?this.removeAttribute(M):this.setAttribute(M,r),this._$Em=null}}_$AK(C,V){let L=this.constructor,M=L._$Eh.get(C);if(M!==void 0&&this._$Em!==M){let r=L.getPropertyOptions(M),e=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:g1;this._$Em=M;let t=e.fromAttribute(V,r.type);this[M]=t??this._$Ej?.get(M)??t,this._$Em=null}}requestUpdate(C,V,L,M=!1,r){if(C!==void 0){let e=this.constructor;if(M===!1&&(r=this[C]),L??=e.getPropertyOptions(C),!((L.hasChanged??U1)(r,V)||L.useDefault&&L.reflect&&r===this._$Ej?.get(C)&&!this.hasAttribute(e._$Eu(C,L))))return;this.C(C,V,L)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,V,{useDefault:L,reflect:M,wrapped:r},e){L&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,e??V??this[C]),r!==!0||e!==void 0)||(this._$AL.has(C)||(this.hasUpdated||L||(V=void 0),this._$AL.set(C,V)),M===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(V){Promise.reject(V)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[M,r]of this._$Ep)this[M]=r;this._$Ep=void 0}let L=this.constructor.elementProperties;if(L.size>0)for(let[M,r]of L){let{wrapped:e}=r,t=this[M];e!==!0||this._$AL.has(M)||t===void 0||this.C(M,void 0,r,t)}}let C=!1,V=this._$AL;try{C=this.shouldUpdate(V),C?(this.willUpdate(V),this._$EO?.forEach(L=>L.hostUpdate?.()),this.update(V)):this._$EM()}catch(L){throw C=!1,this._$EM(),L}C&&this._$AE(V)}willUpdate(C){}_$AE(C){this._$EO?.forEach(V=>V.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(V=>this._$ET(V,this[V])),this._$EM()}updated(C){}firstUpdated(C){}};U.elementStyles=[],U.shadowRootOptions={mode:"open"},U[O1("elementProperties")]=new Map,U[O1("finalized")]=new Map,O0?.({ReactiveElement:U}),(I1.reactiveElementVersions??=[]).push("2.1.2");var b2=globalThis,O5=H=>H,G1=b2.trustedTypes,g5=G1?G1.createPolicy("lit-html",{createHTML:H=>H}):void 0,B5="$lit$",C1=`lit$${Math.random().toFixed(9).slice(2)}$`,P5="?"+C1,g0=`<${P5}>`,o1=document,y1=()=>o1.createComment(""),k1=H=>H===null||typeof H!="object"&&typeof H!="function",w2=Array.isArray,f0=H=>w2(H)||typeof H?.[Symbol.iterator]=="function",h2=`[ 	
\f\r]`,f1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,f5=/-->/g,y5=/>/g,e1=RegExp(`>|${h2}(?:([^\\s"'>=/]+)(${h2}*=${h2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),k5=/'/g,b5=/"/g,T5=/^(?:script|style|textarea|title)$/i,B2=H=>(C,...V)=>({_$litType$:H,strings:C,values:V}),a=B2(1),z1=B2(2),R7=B2(3),B=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),w5=new WeakMap,t1=o1.createTreeWalker(o1,129);function R5(H,C){if(!w2(H)||!H.hasOwnProperty("raw"))throw Error("invalid template strings array");return g5!==void 0?g5.createHTML(C):C}var y0=(H,C)=>{let V=H.length-1,L=[],M,r=C===2?"<svg>":C===3?"<math>":"",e=f1;for(let t=0;t<V;t++){let o=H[t],A,n,i=-1,v=0;for(;v<o.length&&(e.lastIndex=v,n=e.exec(o),n!==null);)v=e.lastIndex,e===f1?n[1]==="!--"?e=f5:n[1]!==void 0?e=y5:n[2]!==void 0?(T5.test(n[2])&&(M=RegExp("</"+n[2],"g")),e=e1):n[3]!==void 0&&(e=e1):e===e1?n[0]===">"?(e=M??f1,i=-1):n[1]===void 0?i=-2:(i=e.lastIndex-n[2].length,A=n[1],e=n[3]===void 0?e1:n[3]==='"'?b5:k5):e===b5||e===k5?e=e1:e===f5||e===y5?e=f1:(e=e1,M=void 0);let m=e===e1&&H[t+1].startsWith("/>")?" ":"";r+=e===f1?o+g0:i>=0?(L.push(A),o.slice(0,i)+B5+o.slice(i)+C1+m):o+C1+(i===-2?t:m)}return[R5(H,r+(H[V]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),L]},b1=class H{constructor({strings:C,_$litType$:V},L){let M;this.parts=[];let r=0,e=0,t=C.length-1,o=this.parts,[A,n]=y0(C,V);if(this.el=H.createElement(A,L),t1.currentNode=this.el.content,V===2||V===3){let i=this.el.content.firstChild;i.replaceWith(...i.childNodes)}for(;(M=t1.nextNode())!==null&&o.length<t;){if(M.nodeType===1){if(M.hasAttributes())for(let i of M.getAttributeNames())if(i.endsWith(B5)){let v=n[e++],m=M.getAttribute(i).split(C1),u=/([.?@])?(.*)/.exec(v);o.push({type:1,index:r,name:u[2],strings:m,ctor:u[1]==="."?g2:u[1]==="?"?f2:u[1]==="@"?y2:x1}),M.removeAttribute(i)}else i.startsWith(C1)&&(o.push({type:6,index:r}),M.removeAttribute(i));if(T5.test(M.tagName)){let i=M.textContent.split(C1),v=i.length-1;if(v>0){M.textContent=G1?G1.emptyScript:"";for(let m=0;m<v;m++)M.append(i[m],y1()),t1.nextNode(),o.push({type:2,index:++r});M.append(i[v],y1())}}}else if(M.nodeType===8)if(M.data===P5)o.push({type:2,index:r});else{let i=-1;for(;(i=M.data.indexOf(C1,i+1))!==-1;)o.push({type:7,index:r}),i+=C1.length-1}r++}}static createElement(C,V){let L=o1.createElement("template");return L.innerHTML=C,L}};function l1(H,C,V=H,L){if(C===B)return C;let M=L!==void 0?V._$Co?.[L]:V._$Cl,r=k1(C)?void 0:C._$litDirective$;return M?.constructor!==r&&(M?._$AO?.(!1),r===void 0?M=void 0:(M=new r(H),M._$AT(H,V,L)),L!==void 0?(V._$Co??=[])[L]=M:V._$Cl=M),M!==void 0&&(C=l1(H,M._$AS(H,C.values),M,L)),C}var O2=class{constructor(C,V){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=V}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:V},parts:L}=this._$AD,M=(C?.creationScope??o1).importNode(V,!0);t1.currentNode=M;let r=t1.nextNode(),e=0,t=0,o=L[0];for(;o!==void 0;){if(e===o.index){let A;o.type===2?A=new w1(r,r.nextSibling,this,C):o.type===1?A=new o.ctor(r,o.name,o.strings,this,C):o.type===6&&(A=new k2(r,this,C)),this._$AV.push(A),o=L[++t]}e!==o?.index&&(r=t1.nextNode(),e++)}return t1.currentNode=o1,M}p(C){let V=0;for(let L of this._$AV)L!==void 0&&(L.strings!==void 0?(L._$AI(C,L,V),V+=L.strings.length-2):L._$AI(C[V])),V++}},w1=class H{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,V,L,M){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=C,this._$AB=V,this._$AM=L,this.options=M,this._$Cv=M?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,V=this._$AM;return V!==void 0&&C?.nodeType===11&&(C=V.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,V=this){C=l1(this,C,V),k1(C)?C===d||C==null||C===""?(this._$AH!==d&&this._$AR(),this._$AH=d):C!==this._$AH&&C!==B&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):f0(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==d&&k1(this._$AH)?this._$AA.nextSibling.data=C:this.T(o1.createTextNode(C)),this._$AH=C}$(C){let{values:V,_$litType$:L}=C,M=typeof L=="number"?this._$AC(C):(L.el===void 0&&(L.el=b1.createElement(R5(L.h,L.h[0]),this.options)),L);if(this._$AH?._$AD===M)this._$AH.p(V);else{let r=new O2(M,this),e=r.u(this.options);r.p(V),this.T(e),this._$AH=r}}_$AC(C){let V=w5.get(C.strings);return V===void 0&&w5.set(C.strings,V=new b1(C)),V}k(C){w2(this._$AH)||(this._$AH=[],this._$AR());let V=this._$AH,L,M=0;for(let r of C)M===V.length?V.push(L=new H(this.O(y1()),this.O(y1()),this,this.options)):L=V[M],L._$AI(r),M++;M<V.length&&(this._$AR(L&&L._$AB.nextSibling,M),V.length=M)}_$AR(C=this._$AA.nextSibling,V){for(this._$AP?.(!1,!0,V);C!==this._$AB;){let L=O5(C).nextSibling;O5(C).remove(),C=L}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},x1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,V,L,M,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=C,this.name=V,this._$AM=M,this.options=r,L.length>2||L[0]!==""||L[1]!==""?(this._$AH=Array(L.length-1).fill(new String),this.strings=L):this._$AH=d}_$AI(C,V=this,L,M){let r=this.strings,e=!1;if(r===void 0)C=l1(this,C,V,0),e=!k1(C)||C!==this._$AH&&C!==B,e&&(this._$AH=C);else{let t=C,o,A;for(C=r[0],o=0;o<r.length-1;o++)A=l1(this,t[L+o],V,o),A===B&&(A=this._$AH[o]),e||=!k1(A)||A!==this._$AH[o],A===d?C=d:C!==d&&(C+=(A??"")+r[o+1]),this._$AH[o]=A}e&&!M&&this.j(C)}j(C){C===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},g2=class extends x1{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===d?void 0:C}},f2=class extends x1{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==d)}},y2=class extends x1{constructor(C,V,L,M,r){super(C,V,L,M,r),this.type=5}_$AI(C,V=this){if((C=l1(this,C,V,0)??d)===B)return;let L=this._$AH,M=C===d&&L!==d||C.capture!==L.capture||C.once!==L.once||C.passive!==L.passive,r=C!==d&&(L===d||M);M&&this.element.removeEventListener(this.name,this,L),r&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},k2=class{constructor(C,V,L){this.element=C,this.type=6,this._$AN=void 0,this._$AM=V,this.options=L}get _$AU(){return this._$AM._$AU}_$AI(C){l1(this,C)}};var k0=b2.litHtmlPolyfillSupport;k0?.(b1,w1),(b2.litHtmlVersions??=[]).push("3.3.3");var F5=(H,C,V)=>{let L=V?.renderBefore??C,M=L._$litPart$;if(M===void 0){let r=V?.renderBefore??null;L._$litPart$=M=new w1(C.insertBefore(y1(),r),r,void 0,V??{})}return M._$AI(H),M};var P2=globalThis,_=class extends U{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let V=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=F5(V,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};_._$litElement$=!0,_.finalized=!0,P2.litElementHydrateSupport?.({LitElement:_});var b0=P2.litElementPolyfillSupport;b0?.({LitElement:_});(P2.litElementVersions??=[]).push("4.2.2");var w0={attribute:!0,type:String,converter:g1,reflect:!1,hasChanged:U1},B0=(H=w0,C,V)=>{let{kind:L,metadata:M}=V,r=globalThis.litPropertyMetadata.get(M);if(r===void 0&&globalThis.litPropertyMetadata.set(M,r=new Map),L==="setter"&&((H=Object.create(H)).wrapped=!0),r.set(V.name,H),L==="accessor"){let{name:e}=V;return{set(t){let o=C.get.call(this);C.set.call(this,t),this.requestUpdate(e,o,H,!0,t)},init(t){return t!==void 0&&this.C(e,void 0,H,t),t}}}if(L==="setter"){let{name:e}=V;return function(t){let o=this[e];C.call(this,t),this.requestUpdate(e,o,H,!0,t)}}throw Error("Unsupported decorator location: "+L)};function i1(H){return(C,V)=>typeof V=="object"?B0(H,C,V):((L,M,r)=>{let e=M.hasOwnProperty(r);return M.constructor.createProperty(r,L),e?Object.getOwnPropertyDescriptor(M,r):void 0})(H,C,V)}function P(H){return i1({...H,state:!0,attribute:!1})}var K1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},v1=H=>(...C)=>({_$litDirective$:H,values:C}),H1=class{constructor(C){}get _$AU(){return this._$AM._$AU}_$AT(C,V,L){this._$Ct=C,this._$AM=V,this._$Ci=L}_$AS(C,V){return this.update(C,V)}update(C,V){return this.render(...V)}};var E5="important",P0=" !"+E5,x=v1(class extends H1{constructor(H){if(super(H),H.type!==K1.ATTRIBUTE||H.name!=="style"||H.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(H){return Object.keys(H).reduce((C,V)=>{let L=H[V];return L==null?C:C+`${V=V.includes("-")?V:V.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${L};`},"")}update(H,[C]){let{style:V}=H.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(C)),this.render(C);for(let L of this.ft)C[L]==null&&(this.ft.delete(L),L.includes("-")?V.removeProperty(L):V[L]=null);for(let L in C){let M=C[L];if(M!=null){this.ft.add(L);let r=typeof M=="string"&&M.endsWith(P0);L.includes("-")||r?V.setProperty(L,r?M.slice(0,-11):M,r?E5:""):V[L]=M}}return B}});var V1=v1(class extends H1{constructor(H){if(super(H),H.type!==K1.ATTRIBUTE||H.name!=="class"||H.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(H){return" "+Object.keys(H).filter(C=>H[C]).join(" ")+" "}update(H,[C]){if(this.st===void 0){this.st=new Set,H.strings!==void 0&&(this.nt=new Set(H.strings.join(" ").split(/\s/).filter(L=>L!=="")));for(let L in C)C[L]&&!this.nt?.has(L)&&this.st.add(L);return this.render(C)}let V=H.element.classList;for(let L of this.st)L in C||(V.remove(L),this.st.delete(L));for(let L in C){let M=!!C[L];M===this.st.has(L)||this.nt?.has(L)||(M?(V.add(L),this.st.add(L)):(V.remove(L),this.st.delete(L)))}return B}});var G="room_state",T2=["card","plain"],z=(H,C)=>C.layout??Object.keys(H)[0],B1=(H,C)=>Object.keys(H[z(H,C)]??{}),R2=(H,C,V)=>H[z(H,C)]?.[V]??!1,q1=(H,C,V)=>B1(H,C).includes(V)&&(C[`show_${V}`]??R2(H,C,V)),j1=(H,C,V)=>{let L=H[C];if(L!==void 0&&!V.includes(L))throw new Error(`"${C}" must be one of: ${V.join(", ")}`)},Y1=(H,C)=>{if(!H)throw new Error("Invalid configuration");if(j1(H,"layout",Object.keys(C)),j1(H,"appearance",T2),H.device!==void 0&&typeof H.device!="string")throw new Error('"device" must be the ID of a device')};var s1=["dawn","day","dusk","night"],T0={state:"sensor.state",overlay:"select.overlay",moment:"sensor.moment",reason:"sensor.reason",daylight:"sensor.daylight",dawn:"number.level_dawn",day:"number.level_day",dusk:"number.level_dusk",night:"number.level_night"},F=(H,C)=>{if(!C)return{};let V=new Map;for(let L of Object.values(H.entities))if(L?.device_id===C&&L.platform===G){let M=L.entity_id.split(".")[0];V.set(`${M}.${L.translation_key}`,L.entity_id)}return Object.fromEntries(Object.entries(T0).flatMap(([L,M])=>V.has(M)?[[L,V.get(M)]]:[]))},D5=(H,C)=>{let V=H.entities[C];return V?.platform===G?V.device_id??void 0:void 0},F2=(H,C)=>!H.devices[C??""]?.via_device_id,X1=H=>{let C=Object.values(H.entities).filter(V=>V?.platform===G&&V.device_id).map(V=>V.device_id).filter(V=>H.devices[V]);return C.find(V=>!F2(H,V))??C[0]},$=(H,C)=>C?H.states[C]:void 0,_5=H=>H!==void 0&&H!=="unavailable"&&H!=="unknown";var Q=(H,C,V)=>{H.dispatchEvent(new CustomEvent(C,{bubbles:!0,composed:!0,detail:V}))};var R0=()=>{let H=document.body.querySelector("action-handler");if(H)return H;let C=document.createElement("action-handler");return document.body.appendChild(C),C},$5=v1(class extends H1{update(H,[C]){return R0().bind?.(H.element,C),B}render(H){return B}}),J1=H=>H!==void 0&&H.action!=="none",N5=(H,C,V)=>Q(H,"hass-action",{config:C,action:V});var F0=new Set("primary accent red pink purple deep-purple indigo blue light-blue cyan teal green light-green lime yellow amber orange deep-orange brown light-grey grey dark-grey blue-grey black white primary-text secondary-text disabled".split(" ")),I5=H=>F0.has(H)?`var(--${H}-color)`:H,U5=H=>{if(H.time_format==="language"||H.time_format==="system"){let C=H.time_format==="language"?H.language:void 0;return new Date(2023,0,1,22).toLocaleString(C).includes("10")}return H.time_format==="12"},K=H=>H.locale.time_zone==="local"&&Intl.DateTimeFormat().resolvedOptions().timeZone||H.config.time_zone,P1=(H,C,V=K(H))=>new Intl.DateTimeFormat(H.locale.language,{hour:"numeric",minute:"2-digit",hourCycle:U5(H.locale)?"h12":"h23",timeZone:V}).format(C),G5=(H,C)=>{let V=new Date(Date.UTC(2024,0,1,C));return U5(H.locale)?new Intl.DateTimeFormat(H.locale.language,{hour:"numeric",hourCycle:"h12",timeZone:"UTC"}).format(V):P1(H,V,"UTC")},C2=(H,C)=>{let V=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23",timeZone:C}).formatToParts(H),L=M=>Number(V.find(r=>r.type===M)?.value??0);return{year:L("year"),month:L("month"),day:L("day"),hour:L("hour"),minute:L("minute"),second:L("second")}},W5=({year:H,month:C,day:V,hour:L,minute:M,second:r})=>Date.UTC(H,C-1,V,L,M,r),E2=(H,C)=>{let V=W5(H),L=V;for(let M=0;M<2;M++)L+=V-W5(C2(new Date(L),C));return new Date(L)},z5=(H,C)=>E2({...C2(H,C),hour:0,minute:0,second:0},C);var D2={"control.name":"Room State: control","control.description":"Change what a room is at, and see where its light is.","history.name":"Room State: history","history.description":"When a room changed state, and the light that led to it.","card.automatic":"Auto","card.corrected":"Auto, corrected by hand","card.from_home":"Inherited from the home","card.pinned_by_home":"Pinned by the home","card.auto_from_home":"Auto inherited from the home","card.corrected_from_home":"Inherited Auto, corrected by hand","card.until_short":"Until","card.now":"current moment","card.follow":"Follow","card.until":"Until {time}","card.until_next_moment":"Until the next moment","card.until_removed":"Until you take it off","card.duration":"Duration","card.no_limit":"No limit","card.until_dawn":"Until dawn","card.until_day":"Until day","card.until_dusk":"Until dusk","card.until_night":"Until night","card.until_next_dawn":"Until next dawn","card.until_next_day":"Until next day","card.until_next_dusk":"Until next dusk","card.until_next_night":"Until next night","card.overlay":"Mode","card.take_off":"Take off {name}","card.goes_back":"Goes back to {name}","card.pin":"Hold a moment","card.no_room":"Choose a room","card.device_not_found":"The room no longer exists","card.today":"Today","card.yesterday":"Yesterday","card.days":"{days} days","card.last_days":"Last {days} days","card.range":"Period","card.previous_day":"Previous day","card.next_day":"Next day","card.show_day":"Show {day}","card.usual":"When each moment usually starts","card.daylight":"Daylight (lx)","card.sensors":"Sensor, with lamps","card.level":"Level: {level}","card.earlier":"Before","card.no_changes":"No changes","card.no_history":"The history of Home Assistant is not available","card.room_light_up":"The light rose to {level}","card.room_light_down":"The light fell below {level}","card.estimated_light_up":"The estimated light rose to {level}","card.estimated_light_down":"The estimated light fell below {level}","card.exterior_light_up":"The light outdoors rose to {level}","card.exterior_light_down":"The light outdoors fell below {level}","log.overlay":"Mode","log.overlay_until":"Mode, until {time}","log.home_overlay":"Mode of the home","log.home_overlay_until":"Mode of the home, until {time}","editor.device":"Room","editor.layout":"Layout","editor.layout.bar":"Bar","editor.layout.background":"Background","editor.layout.log":"Log","editor.displayed_elements":"Displayed elements","editor.overlays":"Modes to show","editor.overlays_helper":"In this order. If empty, all of them.","editor.range":"Start with","editor.range.day":"Today","editor.range.week":"7 days","editor.style":"Appearance","editor.control_color":"Color of modes without one","editor.history_color":"Color of the curve","editor.appearance":"Frame","editor.appearance.card":"Card","editor.appearance.plain":"No frame","editor.element.name":"Name","editor.element.state":"State","editor.element.info":"Where it comes from","editor.element.labels":"Names on the buttons","editor.element.until":"Duration","editor.element.navigation":"Change of day","editor.element.moments":"Moments","editor.element.overlays":"Modes","editor.element.light":"Light","editor.element.sensors":"Sensor, with lamps","editor.element.levels":"Light levels","editor.element.times":"Times of the changes","editor.element.legend":"Legend","editor.element.axis":"Axes"};var Q5={"control.name":"Room State: control","control.description":"Cambia el estado de una habitaci\xF3n y mira en qu\xE9 momento est\xE1 su luz.","history.name":"Room State: historial","history.description":"Cu\xE1ndo cambi\xF3 de estado una habitaci\xF3n, y con qu\xE9 luz.","card.automatic":"Auto","card.corrected":"Auto, corregido a mano","card.from_home":"Heredado del Hogar","card.pinned_by_home":"Fijado por el Hogar","card.auto_from_home":"Auto heredado del Hogar","card.corrected_from_home":"Auto heredado, corregido a mano","card.until_short":"Hasta","card.now":"momento actual","card.follow":"Seguir a","card.until":"Hasta {time}","card.until_next_moment":"Hasta el pr\xF3ximo momento","card.until_removed":"Hasta que lo quites","card.duration":"Duraci\xF3n","card.no_limit":"Sin l\xEDmite","card.until_dawn":"Hasta el amanecer","card.until_day":"Hasta el d\xEDa","card.until_dusk":"Hasta el ocaso","card.until_night":"Hasta la noche","card.until_next_dawn":"Hasta el pr\xF3ximo amanecer","card.until_next_day":"Hasta el pr\xF3ximo d\xEDa","card.until_next_dusk":"Hasta el pr\xF3ximo ocaso","card.until_next_night":"Hasta la pr\xF3xima noche","card.overlay":"Modo","card.take_off":"Quitar {name}","card.goes_back":"Despu\xE9s vuelve a {name}","card.pin":"Fijar un momento","card.no_room":"Elige una habitaci\xF3n","card.device_not_found":"La habitaci\xF3n ya no existe","card.today":"Hoy","card.yesterday":"Ayer","card.days":"{days} d\xEDas","card.last_days":"\xDAltimos {days} d\xEDas","card.range":"Per\xEDodo","card.previous_day":"D\xEDa anterior","card.next_day":"D\xEDa siguiente","card.show_day":"Ver {day}","card.usual":"Hora habitual en que empieza cada momento","card.daylight":"Luz natural (lx)","card.sensors":"Sensor, con l\xE1mparas","card.level":"Nivel: {level}","card.earlier":"Antes","card.no_changes":"Sin cambios","card.no_history":"El historial de Home Assistant no est\xE1 disponible","card.room_light_up":"La luz subi\xF3 a {level}","card.room_light_down":"La luz baj\xF3 de {level}","card.estimated_light_up":"La luz estimada subi\xF3 a {level}","card.estimated_light_down":"La luz estimada baj\xF3 de {level}","card.exterior_light_up":"La luz exterior subi\xF3 a {level}","card.exterior_light_down":"La luz exterior baj\xF3 de {level}","log.overlay":"Modo","log.overlay_until":"Modo, hasta las {time}","log.home_overlay":"Modo del Hogar","log.home_overlay_until":"Modo del Hogar, hasta las {time}","editor.device":"Habitaci\xF3n","editor.layout":"Dise\xF1o","editor.layout.bar":"Barra","editor.layout.background":"Fondo","editor.layout.log":"Registro","editor.displayed_elements":"Elementos que se muestran","editor.overlays":"Modos que se muestran","editor.overlays_helper":"En este orden. Vac\xEDo, se muestran todos.","editor.range":"Empezar con","editor.range.day":"Hoy","editor.range.week":"7 d\xEDas","editor.style":"Aspecto","editor.control_color":"Color de los modos sin uno propio","editor.history_color":"Color de la curva","editor.appearance":"Marco","editor.appearance.card":"Tarjeta","editor.appearance.plain":"Sin marco","editor.element.name":"Nombre","editor.element.state":"Estado","editor.element.info":"De d\xF3nde viene","editor.element.labels":"Nombres en los botones","editor.element.until":"Duraci\xF3n","editor.element.navigation":"Cambio de d\xEDa","editor.element.moments":"Momentos","editor.element.overlays":"Modos","editor.element.light":"Luz","editor.element.sensors":"Sensor, con l\xE1mparas","editor.element.levels":"Niveles de luz","editor.element.times":"Horas de los cambios","editor.element.legend":"Leyenda","editor.element.axis":"Ejes"};var K5={en:D2,es:Q5},E0=()=>(document.querySelector("home-assistant")?.hass?.language??document.documentElement.lang)||"en",k=(H,C,V={})=>{let L=H?.language??E0();return(K5[L]??K5[L.split("-")[0]]??D2)[C].replace(/\{(\w+)\}/g,(r,e)=>String(V[e]??""))};var j5="auto",H2="home",T1={[j5]:"mdi:brightness-auto",[H2]:"mdi:home-outline"},_2=(H,C)=>{let V=$(H,C.overlay),L=$(H,C.moment),M=V?.attributes.appearance??{},r=L?.attributes.options??[];return e=>{let t=r.includes(e),o=t?L:V;return{id:e,isMoment:t,name:o?H.formatEntityState(o,e):e,icon:T1[e]??M[e]?.icon??void 0,color:M[e]?.color??void 0}}},D0=(H,C)=>C.getTime()-Date.now()<24*36e5?P1(H,C):void 0,_0=({attributes:H})=>({moment:H.until_moment??void 0,time:H.until?new Date(H.until):void 0}),$2=(H,{moment:C,time:V},L)=>V?k(H,"card.until",{time:D0(H,V)??new Intl.DateTimeFormat(H.locale.language,{weekday:"short",hour:"numeric",minute:"2-digit",timeZone:K(H)}).format(V)}):C?k(H,C==="next"?"card.until_next_moment":`card.${C===L?"until_next":"until"}_${C}`):k(H,"card.until_removed"),$0=(H,C,V,L,M)=>{let{source:r}=C.attributes,e=!!V?.attributes.corrected;if(L===H2)return{icon:T1[H2],text:k(H,r!=="home"?e?"card.corrected_from_home":"card.auto_from_home":M?"card.pinned_by_home":"card.from_home")};if(r==="moment")return{icon:T1[j5],text:k(H,e?"card.corrected":"card.automatic")}},Z1=(H,C)=>{let V=F(H,C.device),L=$(H,V.state);if(!L)return;let M=$(H,V.moment),r=$(H,V.overlay),e=_2(H,V),t=(r?.attributes.options??[]).map(l=>({...e(l),selected:l===r?.state,under:l!==r?.state&&l===r?.attributes.returns_to})),o=_5(L.state),A=r?.state,{returns_to:n,usually_follows:i=n}=r?.attributes??{},v=!o||A===n&&A===i,m=_0(L),u=A===H2&&L.attributes.source==="home"&&A===n&&(m.moment||m.time)?m:void 0,g=$2(H,m,M?.state);return{entities:V,stateObj:L,momentObj:M,name:H.formatEntityName(L,C.name??{type:"device"}),unavailable:!o,current:o?{...e(L.state),selected:!0}:{id:L.state,name:H.formatEntityState(L),icon:"mdi:help-circle-outline",color:"var(--state-unavailable-color)",isMoment:!1,selected:!0},origin:o?$0(H,L,M,A,e(L.state).isMoment):void 0,chosen:v?void 0:t.find(({selected:l})=>l),end:v||u?void 0:m,homeEnd:u,ends:g,follow:t.filter(({id:l})=>T1[l]),overlays:t.filter(({id:l,isMoment:T})=>!T&&!T1[l]),pins:t.filter(l=>l.isMoment),moments:(M?.attributes.options??[]).map(l=>({...e(l),selected:l===M?.state}))}};var N0=["entities","devices","locale","localize","formatEntityState","formatEntityName"],V2=async()=>{if(customElements.get("ha-form"))return;await window.loadCardHelpers?.(),await customElements.get("hui-tile-card")?.getConfigElement?.()},q5,Y5,X5,J5,N,N2,W2,I2,W=class extends(J5=_,X5=[i1({attribute:!1})],Y5=[i1({attribute:!1})],q5=[P()],J5){constructor(){super(...arguments);y(this,N2,s(N,8,this)),s(N,11,this);y(this,W2,s(N,12,this)),s(N,15,this);y(this,I2,s(N,16,this)),s(N,19,this);c(this,"handleAction",V=>{let{tap_action:L,hold_action:M,double_tap_action:r}=this._config;N5(this,{entity:F(this.hass,this._config.device).state,tap_action:L??{action:"more-info"},hold_action:M,double_tap_action:r},V.detail.action)})}setConfig(V){Y1(V,this.layouts),this._config=V}getGridOptions(){return{columns:12,min_columns:6}}shouldUpdate(V){if(V.size>1||!V.has("hass"))return!0;let L=V.get("hass"),{hass:M,_config:r}=this;return!L||!M||!r?!0:N0.some(e=>L[e]!==M[e])||Object.values(F(M,r.device)).some(e=>L.states[e]!==M.states[e])}get _fixedHeight(){return typeof this._config?.grid_options?.rows=="number"}willUpdate(V){this.toggleAttribute("auto-height",this.layout==="grid"&&!this._fixedHeight)}get layoutName(){return z(this.layouts,this._config)}shows(V){return q1(this.layouts,this._config,V)}text(V,L){return k(this.hass,V,L)}render(){let{hass:V,_config:L}=this;if(!V||!L)return d;let M=Z1(V,L);return M?a`
      <ha-card
        role="group"
        aria-label=${M.name}
        class=${V1({[this.layoutName]:!0,plain:L.appearance==="plain","fixed-height":this.layout==="grid"&&this._fixedHeight,unavailable:M.unavailable})}
        data-state=${M.stateObj.state}
        data-source=${M.stateObj.attributes.source??d}
        style=${x({"--_accent":L.color?I5(L.color):void 0})}
      >
        ${this.renderContent(M)}
      </ha-card>
    `:a`<hui-warning>${this._missing(V)}</hui-warning>`}get interactive(){let{tap_action:V,hold_action:L,double_tap_action:M}=this._config;return!V||[V,L,M].some(J1)}get gestures(){return{hasHold:J1(this._config.hold_action),hasDoubleClick:J1(this._config.double_tap_action)}}renderTapArea(V){return this.interactive?a`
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
    `:d}_missing(V){let L=this._config?.device;return V.config.state==="NOT_RUNNING"?V.localize("ui.panel.lovelace.warning.starting"):L?V.devices[L]?V.localize("ui.card.common.entity_not_found"):this.text("card.device_not_found"):this.text("card.no_room")}};N=J(J5),N2=new WeakMap,W2=new WeakMap,I2=new WeakMap,f(N,4,"hass",X5,W,N2),f(N,4,"layout",Y5,W,W2),f(N,4,"_config",q5,W,I2),I(N,W);var L2=Z`
  @layer room {
    :host {
      display: block;
      height: 100%;
    }
    /* A percentage of nothing would not let a popup make it taller. */
    :host([auto-height]) {
      height: auto;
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
        /* Or the rules with a class would win. */
        transition: none !important;
      }
    }
  }
`;var a1="room-state-card",R1=`${a1}-editor`,M2={horizon:{name:!0,state:!0,info:!0,until:!0,labels:!0}},W0=["buttons","disc"],I0=["moment","show_icon","show_more","show_pins"],r2=H=>{if(!H)return H;let C=W0.includes(H.layout);return Object.fromEntries(Object.entries(H).filter(([V])=>!I0.includes(V)&&!(C&&(V==="layout"||V==="show_labels"))))},C3=({overlays:H=[]},C)=>{let V=H.flatMap(L=>C.find(M=>M.id===L)??[]);return V.length?V:C};var j=(H,C)=>H.icon?a`<ha-icon class="icon" .icon=${H.icon}></ha-icon>`:a`<ha-state-icon
        class="icon"
        .stateObj=${H.isMoment?C.momentObj:C.stateObj}
        .stateValue=${H.id}
        .icon=${H.isMoment?void 0:"mdi:layers-outline"}
      ></ha-state-icon>`;var H3=(H,C)=>{let{room:V}=H,L=H.shows("labels"),M=C.selected&&V.overlays.includes(C),r=M?H.text("card.take_off",{name:C.name}):C.under?H.text("card.goes_back",{name:C.name}):C.name;return a`
    <button
      type="button"
      class=${V1({option:!0,selected:C.selected,under:!!C.under,inherited:!C.selected&&C.id===V.current.id})}
      data-option=${C.id}
      aria-pressed=${String(C.selected)}
      aria-label=${C.name}
      title=${L&&r===C.name?d:r}
      ?disabled=${V.unavailable}
      @click=${()=>M?H.clearOverlay():H.setOverlay(C.id)}
    >
      <ha-ripple ?disabled=${V.unavailable}></ha-ripple>
      ${j(C,V)}
      ${L?a`<span class="label">${C.name}</span>`:d}
    </button>
  `},U0=(H,C)=>{let V=C>=460?6:4;return Math.ceil(H/Math.max(1,Math.ceil(H/V)))},V3=H=>{let{room:C,text:V}=H,L=C3(H.config,C.overlays),M=U0(L.length,H.width),r=L.length>M;return a`
    <div
      class=${V1({ground:!0,tall:r})}
      style=${x({"--_follow":r?"1":String(C.follow.length),"--_row":String(M)})}
    >
      <div class="follow" role="group" aria-label=${V("card.follow")}>
        ${C.follow.map(e=>H3(H,e))}
      </div>
      ${L.length?a`
              <div
                class="overlays"
                role="group"
                aria-label=${V("card.overlay")}
              >
                ${L.map(e=>H3(H,e))}
              </div>
            `:d}
    </div>
  `},L3=Z`
  @layer room {
    .ground {
      position: relative;
      /* Without a line of sky between the hills and it. */
      margin-top: -1px;
      padding: 5px 10px 12px;
      display: flex;
      gap: 10px;
      background: var(--scene-near);
    }
    /* With too few rows, the buttons that don't fit are a scroll away. */
    .fixed-height .ground {
      overflow-y: auto;
      scrollbar-width: none;
    }
    .follow {
      flex: var(--_follow) 1 0;
      min-width: 0;
      display: flex;
      border-radius: var(--room-option-radius);
      background: var(--ground-option);
    }
    .follow > .option {
      flex: 1 1 0;
      background: none;
    }
    .tall > .follow {
      flex-direction: column;
    }
    .overlays {
      flex: var(--_row) 1 0;
      min-width: 0;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .overlays > .option {
      flex: 1 1 calc((100% - (var(--_row) - 1) * 6px) / var(--_row) - 0.1px);
    }
    .option {
      position: relative;
      overflow: hidden;
      min-width: 0;
      min-height: 58px;
      padding: 6px 0;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      border-radius: var(--room-option-radius);
      background: var(--ground-option);
      color: white;
      font-size: 11px;
      line-height: 12px;
      font-weight: var(--ha-font-weight-medium, 500);
      transition:
        background-color 180ms ease-in-out,
        color 180ms ease-in-out,
        box-shadow 180ms ease-in-out;
      --mdc-icon-size: 22px;
      --ha-ripple-color: white;
    }
    .option:disabled {
      color: white;
    }
    .option.selected {
      background: white;
      color: #14182b;
      --ha-ripple-color: #14182b;
    }
    .option.under {
      background: rgb(255 255 255 / 26%);
    }
    .option.inherited {
      box-shadow: inset 0 0 0 2px white;
    }
    .option:focus-visible {
      box-shadow: inset 0 0 0 3px var(--room-accent-color);
    }
    .option .label {
      max-width: 100%;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      text-align: center;
      text-overflow: ellipsis;
    }
    .unavailable .ground > * {
      opacity: 0.5;
    }
    .unavailable .option.selected {
      background: none;
      color: white;
    }
    @container (min-width: 400px) {
      .option {
        font-size: var(--ha-font-size-s, 12px);
        line-height: 14px;
      }
    }
    @container (min-width: 620px) {
      .option {
        flex-direction: row;
        gap: var(--ha-space-2, 8px);
        min-height: 48px;
      }
    }
    @container (max-width: 319px) {
      .ground {
        flex-direction: column;
        gap: 6px;
      }
      .ground > * {
        flex: none;
      }
      .tall > .follow {
        flex-direction: row;
      }
      .option {
        min-height: 48px;
      }
    }
    /* Half a column of a phone. */
    @container (max-width: 259px) {
      .overlays > .option {
        flex-basis: calc(50% - 3.1px);
        padding-inline: 4px;
      }
      .fixed-height .ground {
        padding-bottom: 8px;
      }
      .fixed-height .option {
        min-height: 44px;
        padding-block: 3px;
      }
    }
  }
`;var G0={dawn:{high:"#a9c4e6",low:"#ffcf9f",ink:"#33251f",far:"#b98a8c",near:"#5e4a63"},day:{high:"#6fb8ec",low:"#d8effc",ink:"#0d2a40",far:"#8fc49a",near:"#2f6e55"},dusk:{high:"#3d3072",low:"#b8563c",ink:"#ffffff",far:"#7a3f68",near:"#35234d"},night:{high:"#080d2c",low:"#2f3f8a",ink:"#ffffff",far:"#1d2a66",near:"#0a1034"}},z0=H=>{let C=(V,L)=>`oklch(from ${H} min(l, ${V}) calc(c * ${L}) h)`;return{high:C(.25,.6),low:C(.47,1),ink:"#ffffff",far:C(.34,.8),near:C(.21,.5)}},M3=({id:H,isMoment:C,color:V})=>C&&G0[H]||z0(V??"var(--room-accent-color)"),U2=260,e2=H=>{let C=H<U2?18:15,V=100-2*C,L=V/(s1.length-1);return{places:Object.fromEntries(s1.map((M,r)=>[M,C+r*L])),level:M=>38-22*Math.sin((M-C)/V*1.5*Math.PI),step:L}},r3=(H,C,V)=>C.reduce((L,M)=>L.flatMap(([r,e])=>M+V<=r||M-V>=e?[[r,e]]:[[r,M-V],[M+V,e]].filter(([o,A])=>A-o>.5)),[H]),e3=(H,C)=>C>H?[[H,C]]:[[H,100],[0,C]],t3=([H,C],V)=>{let L=Math.max(2,Math.ceil(C-H));return Array.from({length:L+1},(M,r)=>{let e=H+(C-H)*r/L;return`${r?"L":"M"}${e.toFixed(2)} ${V(e).toFixed(2)}`}).join("")},o3=(H,C,V)=>H.reduce((L,M)=>Math.abs(C[M]-V)<Math.abs(C[L]-V)?M:L),Q0=24*36e5,K0={dawn:"next_dawn",day:"next_rising",dusk:"next_setting",night:"next_dusk"},i3=(H,C,V,L)=>{let M=H.map(i=>Date.parse(String(V?.[K0[i]])));if(M.length<2||M.some(Number.isNaN))return 0;let r=M.indexOf(Math.min(...M)),e=(r-1+M.length)%M.length,t=L-(M[e]-Q0),o=M[r]-L,A=H.indexOf(C);return A===e?Math.min(1,Math.max(0,t/Math.max(1,t+o))):(A+1)%M.length===e&&(M.length>2||t<o)?1:0};var j0=H=>{let[C,V,L]=[1,3,5].map(r=>{let e=parseInt(H.slice(r,r+2),16)/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}),M=.2126*C+.7152*V+.0722*L;return 1.05/(M+.05)>(M+.05)/.05?"#ffffff":"#141414"},b=H=>({"--_color":H??"initial","--_text":H&&/^#[\da-f]{6}$/i.test(H)?j0(H):"initial"});var q0=[[5,30,2],[27,66,3],[6,74,2],[47,54,2],[53,-4,3],[73,24,2],[81,4,3],[94,22,2],[66,2,2]],Y0=H=>H.isMoment&&H.id==="day"?a`<i class="cloud"></i><i class="cloud small"></i>`:H.isMoment&&H.id!=="night"?d:q0.map(([C,V,L])=>a`<i
        class="star"
        style=${x({left:`${C}%`,top:`${V}%`,width:`${L}px`,height:`${L}px`})}
      ></i>`),X0=H=>H.stopPropagation(),a3=(H,C)=>{let{room:V,width:L,drag:M,text:r,shows:e}=H,{places:t,level:o,step:A}=e2(L),n=p=>p/L*100,i=L<U2,v=V.moments.find(({selected:p})=>p),m=V.current.isMoment&&V.stateObj.attributes.source!=="moment",u=H.preview??V.current,g=M?.x??t[m?V.current.id:v?.id??"day"];if(!M&&!m&&v){let p=Math.max(0,A-n(i?38:46)),R=i3(V.moments.map(({id:D})=>D),v.id,H.hass.states["sun.sun"]?.attributes,Date.now());g=Math.min(g+R*p,100-n(i?28:40))}let l=M?void 0:(V.end??V.homeEnd)?.moment,T=V.pins.map(({id:p})=>t[p]),h=(p,R)=>R.flatMap(D=>r3(D,T,n(i?12:21))).map(D=>z1`<path class="way ${p}" d=${t3(D,o)}></path>`),X=p=>{let R=p.id===v?.id,D=!M&&(m?p.id===u.id:R),n5=D?g:t[p.id];return a`
      <button
        type="button"
        class=${V1({stop:!0,colored:!0,real:R&&!D,end:p.id===l,covered:D,same:D&&p.id===u.id})}
        data-option=${p.id}
        style=${x({...b(p.color),left:`${n5}%`,top:`${o(n5)}%`})}
        aria-pressed=${String(p.selected)}
        aria-label=${R?`${p.name}, ${r("card.now")}`:p.name}
        title=${p.name}
        ?disabled=${V.unavailable}
        @click=${()=>H.setOverlay(p.id)}
      >
        <span class="mark">${j(p,V)}</span>
        ${e("labels")&&!i?a`<span class="label">${p.name}</span>`:d}
      </button>
    `};return a`
    <div class="sky" role="group" aria-label=${r("card.pin")}>
      ${Y0(u)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill=${C.far}
          d="M0 92C14 80 26 84 40 92S66 96 78 88S94 84 100 87V101H0Z"
        ></path>
        <path
          fill=${C.near}
          d="M0 97C18 92 34 99 52 97S84 93 100 97V101H0Z"
        ></path>
        ${h("all",[[0,100]])}
        ${l&&l in t?h("left",e3(g,t[l])):d}
      </svg>
      ${V.pins.map(X)}
      <div
        class=${V1({orb:!0,colored:!0,dragging:!!M})}
        style=${x({...b(u.color),left:`${g}%`,top:`${o(g)}%`})}
        aria-hidden="true"
        @pointerdown=${H.grab}
        @touchstart=${X0}
      >
        ${j(u,V)}
      </div>
    </div>
  `},A3=Z`
  @layer room {
    .sky {
      position: relative;
      flex: 1 0 168px;
    }
    .fixed-height .sky {
      /* It gives up its height before the buttons do. */
      flex-shrink: 1000;
      min-height: 96px;
    }
    .sky > svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .way {
      fill: none;
      stroke: var(--scene-ink);
      stroke-linecap: round;
      vector-effect: non-scaling-stroke;
    }
    .way.all {
      stroke-opacity: 0.4;
      stroke-width: 2;
      stroke-dasharray: 1 6;
    }
    .way.left {
      stroke-opacity: 0.9;
      stroke-width: 3;
    }
    .star,
    .cloud {
      position: absolute;
      border-radius: 50%;
      background: white;
      opacity: 0.75;
    }
    .cloud {
      left: 64%;
      top: -6%;
      width: 58px;
      height: 16px;
      border-radius: 10px;
      opacity: 0.55;
    }
    .cloud::before {
      content: "";
      position: absolute;
      left: 14px;
      bottom: 5px;
      width: 26px;
      height: 22px;
      border-radius: 50%;
      background: inherit;
    }
    .cloud.small {
      left: 82%;
      top: 22%;
      scale: 0.7;
    }

    .stop {
      position: absolute;
      width: 23%;
      max-width: 88px;
      height: 62px;
      margin-top: -22px;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      border-radius: 14px;
      color: var(--scene-ink);
      font-size: var(--ha-font-size-s, 12px);
      line-height: 14px;
      font-weight: var(--ha-font-weight-medium, 500);
    }
    .stop:focus-visible {
      box-shadow: inset 0 0 0 2px var(--scene-ink);
    }
    .stop:disabled {
      color: color-mix(in srgb, var(--scene-ink) 50%, transparent);
    }
    .mark {
      flex: none;
      box-sizing: border-box;
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      transition: background-color 180ms ease-in-out;
      --mdc-icon-size: 22px;
    }
    @media (hover: hover) {
      .stop:enabled:hover .mark {
        background: color-mix(in srgb, var(--scene-ink) 14%, transparent);
      }
    }
    .stop:is(.real, .end) .mark {
      width: 36px;
      height: 36px;
      margin: 4px;
    }
    .stop.end .mark {
      border: 3px solid var(--scene-ink);
      background: var(--scene-low);
    }
    .stop.real .mark {
      background: var(--option-color);
      color: var(--option-text-color);
      box-shadow: 0 0 0 2px var(--scene-ink);
    }
    .stop.covered .mark {
      visibility: hidden;
    }
    .stop.covered .label {
      margin-top: 21px;
    }
    /* Under the circle, but a keyboard still has to get to it. */
    .stop.same {
      opacity: 0;
      pointer-events: none;
    }
    .stop.same:focus-visible ~ .orb {
      outline: 3px solid var(--scene-ink);
      outline-offset: 5px;
    }

    .orb {
      position: absolute;
      width: 60px;
      height: 60px;
      margin: -30px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: var(--option-color);
      color: var(--option-text-color);
      box-shadow:
        0 0 0 3px white,
        0 0 0 11px color-mix(in srgb, var(--option-color) 38%, transparent),
        0 0 34px 10px color-mix(in srgb, var(--option-color) 60%, transparent);
      pointer-events: auto;
      /* A finger on it moves it, and anywhere else the page. */
      touch-action: none;
      user-select: none;
      cursor: grab;
      transition:
        left 320ms ease-out,
        top 320ms ease-out,
        transform 150ms ease-out,
        background-color 180ms ease-in-out;
      --mdc-icon-size: 32px;
    }
    .orb.dragging {
      cursor: grabbing;
      transform: scale(1.12);
      transition:
        transform 150ms ease-out,
        background-color 180ms ease-in-out;
    }
    .unavailable .orb {
      cursor: default;
    }
    @container (max-width: 259px) {
      .sky {
        flex-basis: 124px;
      }
      .orb {
        width: 48px;
        height: 48px;
        margin: -24px;
        --mdc-icon-size: 26px;
      }
      .mark {
        --mdc-icon-size: 18px;
      }
    }
  }
`;var d3="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var n3="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var p3="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V11.24C13.61,10.69 14,9.89 14,9A3,3 0 0,0 11,6A3,3 0 0,0 8,9C8,9.89 8.39,10.69 9,11.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z";var m3="M7,10L12,15L17,10H7Z";var l3="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z";var x3="M4,9H20V11H4V9M4,13H14V15H4V13Z";var s3=[1,2,4],F1="none",J0="time",G2=({moment:H,time:C})=>H??(C?J0:F1),C7=({room:H,text:C,hass:V})=>{let L=e=>new Intl.NumberFormat(V.locale.language,{style:"unit",unit:"hour",unitDisplay:"long"}).format(e),M=[{value:F1,label:C("card.no_limit")},...s3.map(e=>({value:String(e),label:L(e)})),...H.moments.filter(({selected:e})=>!e).map(({id:e})=>({value:e,label:$2(V,{moment:e})}))],r=G2(H.end);return M.some(e=>e.value===r)?M:[{value:r,label:H.ends},...M]},Z3=({room:H},C)=>{let V=H.moments.find(({id:L})=>L===C);return V?j(V,H):a`<ha-icon
        class="icon"
        .icon=${C===F1?"mdi:timer-off-outline":"mdi:timer-outline"}
      ></ha-icon>`},H7=400,v3=(H,C)=>{let{room:V,text:L,width:M}=H;if(C.time)return a`<span>${V.ends}</span>`;let r=G2(C),e=V.moments.some(({id:t})=>t===r);return C.moment&&(!e||M>=H7)?a`<span>${V.ends}</span>`:a`
    ${C.moment?a`<span>${L("card.until_short")}</span>`:d}
    ${Z3(H,r)}
  `},u3=H=>{let{room:C,shows:V,text:L}=H;if(!V("until"))return d;if(!C.end)return C.homeEnd?a`<span class="until fixed" title=${C.ends}>
          ${v3(H,C.homeEnd)}
        </span>`:d;let M=G2(C.end),r=M===F1?L("card.no_limit"):C.ends;return a`
    <ha-dropdown
      class="until-menu"
      placement="bottom-end"
      @wa-select=${e=>{e.stopPropagation();let t=e.detail.item.value;t!==M&&(t===F1?H.setEnd({}):s3.includes(Number(t))?H.setEnd({hours:Number(t)}):H.setEnd({moment:t}))}}
    >
      <button
        slot="trigger"
        type="button"
        class="until"
        aria-label=${`${L("card.duration")}: ${r}`}
        title=${r}
        ?disabled=${C.unavailable}
      >
        <ha-ripple></ha-ripple>
        ${v3(H,C.end)}
        <ha-svg-icon class="arrow" .path=${m3}></ha-svg-icon>
      </button>
      ${C7(H).map(e=>a`
          <ha-dropdown-item
            .value=${e.value}
            .selected=${e.value===M}
          >
            <span slot="icon">${Z3(H,e.value)}</span>
            ${e.label}
          </ha-dropdown-item>
        `)}
    </ha-dropdown>
  `},c3=Z`
  @layer room {
    .until-menu {
      flex: none;
      pointer-events: auto;
    }
    .until {
      position: relative;
      overflow: hidden;
      flex: none;
      min-height: 40px;
      box-sizing: border-box;
      padding: 0 6px 0 12px;
      display: flex;
      align-items: center;
      gap: 4px;
      border-radius: 20px;
      background: color-mix(in srgb, var(--scene-ink) 14%, transparent);
      color: var(--scene-ink);
      font-size: var(--ha-font-size-s, 12px);
      font-weight: var(--ha-font-weight-medium);
      white-space: nowrap;
      --mdc-icon-size: 20px;
    }
    .until:focus-visible {
      box-shadow: 0 0 0 2px var(--scene-ink);
    }
    .until.fixed {
      padding: 0 12px;
      background: none;
    }
  }
`;var V7=6,L7=24,M7=H=>{let{room:C,shows:V,preview:L}=H,M=!L&&V("info")?C.origin:void 0;return a`
    <div class="head">
      <div class="says">
        ${V("name")?a`<div class="name">${C.name}</div>`:d}
        ${V("state")?a`<div class="state">${(L??C.current).name}</div>`:d}
        ${M?a`<div class="origin">
                <ha-icon .icon=${M.icon}></ha-icon>
                <span>${M.text}</span>
              </div>`:d}
      </div>
      ${L?d:u3(H)}
    </div>
  `},S3,h3,O3,A1,z2,Q2,d1=class extends(O3=W,h3=[P()],S3=[P()],O3){constructor(){super(...arguments);c(this,"layouts",M2);y(this,z2,s(A1,8,this)),s(A1,11,this);y(this,Q2,s(A1,12,this,360)),s(A1,15,this);c(this,"_resize",new ResizeObserver(([V])=>{let{width:L}=V.contentRect;L&&Math.abs(L-this._width)>1&&(this._width=L)}));c(this,"_clock");c(this,"_release")}static async getConfigElement(){return await V2(),document.createElement(R1)}static getStubConfig(V){return{device:X1(V)}}connectedCallback(){super.connectedCallback(),this._resize.observe(this),this._clock=window.setInterval(()=>this.requestUpdate(),5*6e4)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect(),window.clearInterval(this._clock),this._release?.()}setConfig(V){if(super.setConfig(r2(V)),V.overlays!==void 0&&!Array.isArray(V.overlays))throw new Error('"overlays" must be a list of names')}getCardSize(){return 7}getGridOptions(){return{...super.getGridOptions(),min_rows:6}}renderContent(V){let L=this._drag,M={config:this._config,room:V,hass:this.hass,width:this._width,drag:L,preview:L&&V.pins.find(({id:t})=>t===L.moment),shows:t=>this.shows(t),text:(t,o)=>this.text(t,o),setEnd:({moment:t,hours:o})=>{this._call(G,"set_overlay",{overlay:V.chosen.id,...t?{until_moment:t}:{duration:{hours:o??0}}},V)},setOverlay:t=>this._setOverlay(t),clearOverlay:()=>this._call(G,"clear_overlay",{},V),grab:t=>this._grab(t,V)},r=M3(M.preview??V.current),e=x({"--_high":r.high,"--_low":r.low,"--_near":r.near,"--_ink":r.ink});return a`
      <div class="backdrop" style=${e}></div>
      ${this.renderTapArea(V)}
      <div class="content" style=${e}>
        ${M7(M)} ${a3(M,r)} ${V3(M)}
      </div>
    `}_grab(V,L){if(this._release||L.unavailable||!L.pins.length||V.button)return;let M=V.currentTarget,r=M.parentElement.getBoundingClientRect(),{places:e}=e2(this._width),t=L.pins.map(({id:l})=>l),o=V.clientX,A=0;M.setPointerCapture(V.pointerId),Q(this,"slider-interaction-start",void 0);let n=new AbortController,i=V.composedPath(),v=i.slice(i.indexOf(this));this._release=()=>{n.abort(),this._release=void 0,this._drag=void 0;let l=v.find(({isConnected:T})=>T);l&&Q(l,"slider-interaction-stop",void 0)};let m=({clientX:l,pointerId:T})=>{if(T!==V.pointerId||(A=Math.max(A,Math.abs(l-o)),A<V7))return;let h=(l-r.left)/r.width*100,X=Math.min(e.night,Math.max(e.dawn,h)),p=o3(t,e,X);this._drag&&this._drag.moment!==p&&Q(this,"haptic","selection"),this._drag={x:X,moment:p}},u=({type:l,pointerId:T})=>{if(T!==V.pointerId)return;let h=this._drag?.moment;this._release?.(),l==="pointerup"&&(h?(h!==L.current.id||A>=L7)&&this._setOverlay(h):this.interactive&&this.handleAction(new CustomEvent("action",{detail:{action:"tap"}})))},{signal:g}=n;M.addEventListener("pointermove",m,{signal:g}),M.addEventListener("pointerup",u,{signal:g}),M.addEventListener("pointercancel",u,{signal:g})}_setOverlay(V){let L=Z1(this.hass,this._config);!L||V===L.chosen?.id||this._call("select","select_option",{option:V},L)}_call(V,L,M,{entities:r}){r.overlay&&(Q(this,"haptic","light"),this.hass.callService(V,L,M,{entity_id:r.overlay}).catch(()=>{}))}};A1=J(O3),z2=new WeakMap,Q2=new WeakMap,f(A1,4,"_drag",h3,d1,z2),f(A1,4,"_width",S3,d1,Q2),I(A1,d1),c(d1,"styles",[L2,Z`
      @layer room {
        ha-card {
          overflow: hidden;
          --ground-option: rgb(255 255 255 / 12%);
        }
        /* As a default, for the rules of the user to win. */
        :is(.backdrop, .content) {
          --scene-high: var(--_high);
          --scene-low: var(--_low);
          --scene-near: var(--_near);
          --scene-ink: var(--_ink);
        }
        .backdrop {
          position: absolute;
          inset: 0;
          background: linear-gradient(var(--scene-high), var(--scene-low) 74%);
        }
        .content {
          flex: 1;
          color: var(--scene-ink);
        }
        .fixed-height .content {
          min-height: 0;
        }
        .head {
          position: relative;
          z-index: 1;
          min-height: 92px;
          box-sizing: border-box;
          padding: 14px 12px 0 16px;
          display: flex;
          align-items: flex-start;
          gap: var(--ha-space-2, 8px);
        }
        .says {
          flex: 1;
          min-width: 0;
        }
        .name {
          font-size: 13px;
          line-height: 16px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .state {
          font-size: 26px;
          line-height: 30px;
          font-weight: var(--ha-font-weight-medium, 500);
          overflow-wrap: anywhere;
        }
        .origin {
          display: flex;
          align-items: center;
          gap: var(--ha-space-1, 4px);
          font-size: var(--ha-font-size-s, 12px);
          line-height: 16px;
          --mdc-icon-size: 14px;
        }
        .origin span {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        @container (max-width: 259px) {
          .origin span {
            white-space: normal;
          }
          .head {
            flex-wrap: wrap;
            padding: 12px 10px 16px;
          }
          .says {
            flex-basis: 100%;
          }
          .state {
            font-size: 20px;
            line-height: 24px;
          }
        }
      }
    `,c3,A3,L3]);customElements.get(a1)||customElements.define(a1,d1);var u1="room-state-history-card",E1=`${u1}-editor`,t2=["day","week"],o2={bar:{name:!0,navigation:!0,moments:!0,overlays:!0,light:!0,sensors:!0,times:!0,legend:!0,axis:!0},background:{name:!0,navigation:!0,overlays:!0,sensors:!0,times:!0,levels:!0,legend:!0,axis:!0},log:{name:!0,navigation:!0,moments:!0,overlays:!0,light:!0,axis:!0}},L1=7;var q=(H,C,V,L,M,r=2.5)=>`<rect x="${H}" y="${C}" width="${V}" height="${L}" rx="${r}" fill="INK" opacity="${M}"/>`,r7=(H,C,V,L)=>`<circle cx="${H}" cy="${C}" r="${V}" fill="INK" opacity="${L}"/>`,g3=H=>`<path d="${H}" stroke="INK" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="${.32}"/>`,e7={bar:q(8,9,20,9,.32)+q(30,9,38,9,.12)+q(70,9,16,9,.32)+g3("M9 50H26L34 32L44 28L54 27L64 33L70 50H86"),background:q(8,8,20,44,.32,3)+q(30,8,38,44,.12,3)+q(70,8,16,44,.32,3)+g3("M9 46H26L34 28L44 23L54 22L64 28L70 46H86"),log:[0,1,2].map(H=>r7(14,14+H*16,5,.32)+q(24,10+H*16,24,3.5,.32,1.5)+q(24,16+H*16,34,3,.12,1.5)+q(74,12+H*16,12,3.5,.32,1.5)).join("")},f3=(H,C)=>{let[V,L,M]=C?["#1C1C1C","white",.24]:["white","black",.12];return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="94" height="60" viewBox="0 0 94 60" fill="none"><rect width="94" height="60" rx="8" fill="${V}"/><rect x="0.5" y="0.5" width="93" height="59" rx="7.5" stroke="${L}" stroke-opacity="${M}"/>${e7[H].replaceAll("INK",L)}</svg>`)}`},y3=H=>({src:f3(H,!1),src_dark:f3(H,!0)});var M1={control:M2,history:o2},w3=H=>Object.keys(M1[H]).length>1;var B3={control:{appearance:"card"},history:{appearance:"card",range:"day"}},t7=(H,C)=>B1(H,C).filter(V=>q1(H,C,V)),P3=(H,C,V)=>{let L=M1[C];return{...B3[C],...V,...w3(C)?{layout:z(L,V)}:{},displayed_elements:t7(L,V),entity:F(H,V.device).state}},o7=H=>H==null||H===""||Array.isArray(H)&&!H.length,k3=["type","layout","device","name"],T3=(H,C,V)=>{let L=M1[H],{displayed_elements:M,...r}=V;delete r.entity;for(let[t,o]of Object.entries(B3[H]))r[t]===o&&delete r[t];if(z(L,r)===z(L,C))for(let t of B1(L,r)){let o=M.includes(t);o===R2(L,r,t)?delete r[`show_${t}`]:r[`show_${t}`]=o}let e=Object.keys(r).filter(t=>!o7(r[t]));return Object.fromEntries([...k3.filter(t=>e.includes(t)),...e.filter(t=>!k3.includes(t))].map(t=>[t,r[t]]))},i7=H=>({src:`/static/images/form/${H}.svg`,src_dark:`/static/images/form/${H}_dark.svg`}),a7={card:"markdown_card",plain:"markdown_text_only"},K2=(H,C)=>({name:H,selector:{ui_action:{default_action:C}},context:{entity_id:"entity"}}),R3=(H,C,V)=>{let L=t=>k(H,t),M=M1[C],r=(t,o)=>({name:t,required:!0,selector:{button_toggle:{options:o.map(A=>({value:A,label:L(`editor.${t}.${A}`)}))}}}),e=C==="control"?[{name:"overlays",selector:{select:{multiple:!0,reorder:!0,mode:"dropdown",options:(Z1(H,V)?.overlays??[]).map(({id:t,name:o})=>({value:t,label:o}))}}}]:z(M,V)==="bar"?[r("range",t2)]:[];return[{name:"device",required:!0,selector:{device:{filter:{integration:G}}}},...w3(C)?[{name:"layout",required:!0,selector:{select:{mode:"box",box_max_columns:3,options:Object.keys(M).map(t=>({value:t,label:L(`editor.layout.${t}`),image:y3(t)}))}}}]:[],...e,{name:"content",type:"expandable",flatten:!0,iconPath:x3,schema:[{name:"name",selector:{entity_name:{default_name:{type:"device"}}},context:{entity:"entity"}},{name:"displayed_elements",selector:{select:{mode:"list",multiple:!0,options:B1(M,V).map(t=>({value:t,label:L(`editor.element.${t}`)}))}}}]},{name:"style",type:"expandable",flatten:!0,iconPath:l3,schema:[{name:"color",selector:{ui_color:{default_color:"primary"}}},{name:"appearance",required:!0,selector:{select:{mode:"box",options:T2.map(t=>({value:t,label:L(`editor.appearance.${t}`),image:i7(a7[t])}))}}}]},{name:"interactions",type:"expandable",flatten:!0,iconPath:p3,schema:[K2("tap_action","more-info"),{name:"",type:"optional_actions",flatten:!0,schema:[K2("hold_action","none"),K2("double_tap_action","none")]}]}]},b3={name:"generic.name",content:"generic.content",interactions:"generic.interactions",tap_action:"generic.tap_action",hold_action:"generic.hold_action",double_tap_action:"generic.double_tap_action"},F3=(H,C,V)=>{if(!V)return"";if(V in b3)return H.localize(`ui.panel.lovelace.editor.card.${b3[V]}`);let L=V==="color"?`${C}_color`:V;return k(H,`editor.${L}`)},A7=["overlays"],E3=(H,C)=>A7.includes(C)?k(H,`editor.${C}_helper`):void 0;var D3,_3,$3,n1,j2,q2,r1=class extends($3=_,_3=[i1({attribute:!1})],D3=[P()],$3){constructor(){super(...arguments);y(this,j2,s(n1,8,this)),s(n1,11,this);y(this,q2,s(n1,12,this)),s(n1,15,this);c(this,"_schema");c(this,"_label",({name:V})=>F3(this.hass,this.kind,V));c(this,"_helper",({name:V})=>E3(this.hass,V))}setConfig(V){Y1(V,M1[this.kind]),this._config=V}render(){return!this.hass||!this._config?d:a`
      <ha-form
        .hass=${this.hass}
        .data=${P3(this.hass,this.kind,this._config)}
        .schema=${this._getSchema(this.hass,this._config)}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_getSchema(V,L){let{overlay:M}=F(V,L.device),r=JSON.stringify([V.language,L.device,L.layout,$(V,M)?.attributes.options]);return this._schema?.key!==r&&(this._schema={key:r,value:R3(V,this.kind,L)}),this._schema.value}_valueChanged(V){V.stopPropagation(),this._config&&Q(this,"config-changed",{config:T3(this.kind,this._config,V.detail.value)})}};n1=J($3),j2=new WeakMap,q2=new WeakMap,f(n1,4,"hass",_3,r1,j2),f(n1,4,"_config",D3,r1,q2),I(n1,r1),c(r1,"styles",Z`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
  `);var Y2=class extends r1{kind="control";setConfig(C){super.setConfig(r2(C))}},X2=class extends r1{kind="history"};customElements.get(R1)||customElements.define(R1,Y2);customElements.get(E1)||customElements.define(E1,X2);var N3=(H,C)=>{let V={...H};for(let[L,M]of Object.entries(C)){let r=V[L]??[],e=r.at(-1)?.lu??-1/0;V[L]=[...r,...M.filter(({lu:t})=>t>e)]}return V},J2=(H=[],C,V=()=>!0)=>{let L=[],M,r=!1;return H.forEach((e,t)=>{let o=e.lu*1e3;if(e.s==="unavailable"||e.s==="unknown"){M&&!r&&(M.end=o),r=!0;return}let A=M;if(A&&A.id===e.s&&V(e)&&A.attributes.source===(e.a?.source??void 0)&&(!r||o-A.end<=9e5)){r=!1;return}let n=r&&(!A||o-A.end>9e5);A&&!n&&(A.end=o),r=!1,M=void 0,V(e)&&(M={id:e.s,start:o,end:o,open:t===0||n,attributes:e.a??{}},L.push(M))}),M&&!r&&(M.end=C),L},C5=(H,{start:C,end:V})=>H.filter(L=>L.end>C&&L.start<V).map(L=>({...L,start:Math.max(C,L.start),end:Math.min(V,L.end),open:L.open||L.start<C})),W3=(H=[])=>H.map(({s:C,lu:V})=>{let L=C.trim()===""?NaN:Number(C);return{time:V*1e3,value:Number.isFinite(L)?L:null}}),I3=(H,C,V)=>{let L=0,M=H.length;for(;L<M;){let r=L+M>>1;V(H[r])<=C?L=r+1:M=r}return H[L-1]},D1=(H,C)=>I3(H,C,V=>V.time)?.value??null,H5=(H,C)=>H.find(({start:V,end:L})=>C>=V&&C<L),_1=(H,{start:C,end:V},L=288)=>{let M=(V-C)/L,r=[],e=D1(H,C);e!==null&&r.push({time:C,value:e});let t=-1;for(let A of H){if(A.time<=C||A.time>V)continue;let n=Math.floor((A.time-C)/M),i=r.at(-1);i&&i.value!==null&&A.time-i.time>3*M&&(r.push({time:A.time-M,value:i.value}),t=-1);let v=r.at(-1);n===t&&v&&A.value!==null&&v.value!==null?r[r.length-1]=A:r.push(A),t=n}let o=r.at(-1);return o&&o.value!==null&&o.time<V&&r.push({time:V,value:o.value}),r},U3=(H,{reason:C,light:V,levels:L})=>H.filter(({open:M})=>!M).map(({id:M,start:r,attributes:e})=>{let t=r+2e3,o=I3(C,t,({lu:i})=>i*1e3)?.s,A=e.corrected===!0,n=!A&&(o?.endsWith("_light")??!1);return{id:M,time:r,corrected:A,reason:o,level:n?D1(L[M]??[],t)??void 0:void 0,light:D1(V,t),rising:M==="dawn"||M==="day"}}),V5=(H,C)=>{let V=H.filter(L=>L.id===C&&!L.open);return(C==="dawn"||C==="day"?V[0]:V.at(-1))?.start},G3=H=>{if(!H.length)return;let C=[...H].sort((L,M)=>L-M),V=C.length/2;return{earliest:C[0],median:(C[Math.floor(V-.5)]+C[Math.floor(V)])/2,latest:C.at(-1)}};var w=(H,{start:C,end:V})=>(H-C)/(V-C),S=H=>`${(H*100).toFixed(3)}%`,i2=(H,C)=>({left:S(w(H.start,C)),width:S(w(H.end,C)-w(H.start,C))});var d7=1,L5=H=>{let C=Math.max(100,...H.map(L=>L??0)),V=Math.ceil(Math.log10(C)-1e-9);return{top:10**V,ticks:Array.from({length:V+1},(L,M)=>10**M),y:L=>1-Math.log10(Math.max(d7,L))/V}},d2=({light:H,shows:C})=>L5([...H.daylight.map(({value:V})=>V),...C("sensors")?H.sensors.flat().map(({value:V})=>V):[],...H.changes.map(({level:V})=>V??null)]),Q3=1e3,a2=200,A2=(H,C,V)=>{let L="",M="M";for(let{time:r,value:e}of H){if(e===null){M="M";continue}let t=w(r,C)*Q3;L+=`${M}${t.toFixed(1)} ${(V.y(e)*a2).toFixed(1)}`,M="L"}return L},M5=H=>H.split("M").filter(Boolean).map(C=>{let V=C.split("L"),L=V[0].split(" ")[0],M=V.at(-1).split(" ")[0];return`M${L} ${a2}L${V.join("L")}L${M} ${a2}Z`}).join(""),n2=(H,C,V,L)=>{let M={start:C.start,end:C.until},r=A2(_1(H.light.daylight,M),C,V);return a`
    <svg
      class="curves"
      role="img"
      aria-label=${L.label}
      viewBox=${`0 0 ${Q3} ${a2}`}
      preserveAspectRatio="none"
    >
      <path class="area" d=${M5(r)}></path>
      ${L.sensors?H.light.sensors.map(e=>z1`<path
                class="line sensor"
                vector-effect="non-scaling-stroke"
                d=${A2(_1(e,M),C,V)}
              ></path>`):d}
      <path
        class="line daylight"
        vector-effect="non-scaling-stroke"
        d=${r}
      ></path>
    </svg>
  `},p2=(H,C)=>a`
  <div class="grid" aria-hidden="true">
    ${C.ticks.map(V=>a`
        <div
          class="grid-line"
          style=${x({top:S(C.y(V))})}
        >
          <span>${V.toLocaleString(H.hass.locale.language)}</span>
        </div>
      `)}
  </div>
`,p1=H=>H.shows("axis")?a`
        <div class="hours" aria-hidden="true">
          ${[0,6,12,18,24].map(C=>a`
              <span style=${x({left:S(C/24)})}>
                ${G5(H.hass,C%24)}
              </span>
            `)}
        </div>
      `:d,n7=H=>H.length*6.5+12,p7=(H,C)=>`${H.describe(C.id).name}, ${H.time(C.start)} \u2013 ${H.time(C.end)}`,Y=(H,C,V,L)=>{let M=L.width??H.width;return a`
    <div class=${`strip ${L.kind}`}>
      ${V.map(r=>{let{name:e,color:t}=H.describe(r.id),o=w(r.end,C)-w(r.start,C);return a`
          <div
            class="segment colored"
            data-option=${r.id}
            title=${p7(H,r)}
            style=${x({...b(t),...i2(r,C)})}
          >
            ${L.labels&&o*M>n7(e)?a`<span>${e}</span>`:d}
          </div>
        `})}
    </div>
  `},m2=(H,C,V,L)=>{let M=C.light??C.level;return M===void 0?d:a`
    <div
      class="dot colored"
      data-option=${C.id}
      style=${x({...b(H.describe(C.id).color),left:S(w(C.time,V)),top:S(L.y(M))})}
    ></div>
  `},l2=(H,C)=>{if(C.corrected)return H.text("card.corrected");if(C.level!==void 0)return H.lux(C.level);let V=H.hass.states[H.room.entities.reason??""];return V&&C.reason?H.hass.formatEntityState(V,C.reason):""},x2=(H,C)=>{let{cursor:V,day:L,light:M}=H;if(V===void 0||V<L.start||V>L.until)return d;let r=D1(M.daylight,V),e=H5(L.moments,V),t=H5(L.overlays,V),o=w(V,L),A=n=>{let{name:i,color:v}=H.describe(n.id);return a`
      <div class="tooltip-row colored" style=${x(b(v))}>
        <span class="bullet"></span>${i}
      </div>
    `};return a`
    <div class="crosshair" style=${x({left:S(o)})}></div>
    ${r===null?d:a`<div
            class="cursor-dot"
            style=${x({left:S(o),top:S(C.y(r))})}
          ></div>`}
    <div
      class=${`tooltip ${o>.5?"before":"after"}`}
      style=${x({left:S(o)})}
      role="status"
    >
      <div class="tooltip-time">${H.time(V)}</div>
      ${r===null?d:a`<div class="tooltip-value">${H.lux(r)}</div>`}
      ${e?A(e):d}
      ${t&&H.shows("overlays")?A(t):d}
    </div>
  `},z3=15*6e4,v2=H=>{let{day:C}=H,V=L=>Math.max(C.start,Math.min(C.until,L));return{move:L=>{let M=L.currentTarget.getBoundingClientRect(),r=(L.clientX-M.left)/M.width;H.setCursor(V(C.start+r*(C.end-C.start)))},leave:()=>H.setCursor(void 0),key:L=>{let M={ArrowLeft:-z3,ArrowRight:z3}[L.key];L.key==="Escape"&&H.setCursor(void 0),M&&(L.preventDefault(),H.setCursor(V((H.cursor??C.until)+M)))}}},s2=H=>{if(!H.shows("legend"))return d;let C=H.shows("sensors")&&H.light.sensors.length>0;return a`
    <div class="legend">
      <span><i class="key daylight"></i>${H.text("card.daylight")}</span>
      ${C?a`<span
              ><i class="key sensor"></i>${H.text("card.sensors")}</span
            >`:d}
    </div>
  `},K3=Z`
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
`;var m7=H=>{let{day:C,range:V,hass:L,text:M}=H;return V==="week"?M("card.last_days",{days:String(L1)}):C.offset===0?M("card.today"):C.offset===1?M("card.yesterday"):new Intl.DateTimeFormat(L.locale.language,{weekday:"long",day:"numeric",month:"long",timeZone:K(L)}).format(C.start)},l7=H=>{let C=H.range==="week"?"week":H.day.offset===0?"day":void 0;return a`
    <ha-control-select
      class="ranges"
      .label=${H.text("card.range")}
      .value=${C}
      .options=${[{value:"day",label:H.text("card.today")},{value:"week",label:H.text("card.days",{days:String(L1)})}]}
      @value-changed=${V=>{V.stopPropagation(),V.detail.value&&H.setRange(V.detail.value)}}
    ></ha-control-select>
  `},x7=H=>{let{offset:C}=H.day,V=(L,M,r)=>a`
    <ha-icon-button
      .label=${L}
      .path=${M}
      .disabled=${r<0||r>=L1}
      @click=${()=>H.setDay(r)}
    ></ha-icon-button>
  `;return a`
    <div class="days-nav">
      ${V(H.text("card.previous_day"),d3,C+1)}
      ${V(H.text("card.next_day"),n3,C-1)}
    </div>
  `},c1=(H,C)=>{let V=H.shows("name"),L=H.shows("navigation");return!V&&!L?d:a`
    <div class="header">
      <div class="heading">
        ${V?a`<div class="name">${H.room.name}</div>`:d}
        <div class="day">${m7(H)}</div>
      </div>
      ${L?C==="ranges"?l7(H):x7(H):d}
    </div>
  `},j3=Z`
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
`;var r5=30,v7=3,s7=(H,C)=>{let V=[];return H.flatMap(({change:L,name:M,time:r,at:e})=>{let t=(M.length+r.length)*7+28,o=Math.max(4,Math.min(C-t-4,e*C-(e<.5?14:t-14))),A=V.findIndex(n=>n+4<=o);return A<0&&(A=V.length),A>=v7?[]:(V[A]=o+t,[{change:L,row:A,name:M,time:r,left:o}])})},Z7=(H,C,V)=>{if(C.level===void 0)return d;let L=w(C.time,H.day);return a`
    <div
      class=${`level ${L<.5?"after":"before"}`}
      data-option=${C.id}
      style=${x({left:S(L),top:S(V.y(C.light??C.level))})}
    >
      ${H.lux(C.level)}
    </div>
  `},q3=H=>{let{day:C,light:V,shows:L,text:M}=H,r=d2(H),e=v2(H),t=Math.max(200,H.width-32),o=L("times")?s7(V.changes.map(i=>({change:i,name:H.describe(i.id).name,time:H.time(i.time),at:w(i.time,C)})),t):[],A=Math.max(0,...o.map(({row:i})=>i+1)),n=L("overlays")&&C.overlays.length>0;return a`
    <div class="content">
      ${c1(H,"days")}
      <div
        class="scene"
        style=${x({"--_top":`${A*r5+12}px`})}
      >
        <div class="zones">
          ${C.moments.map(i=>a`
              <div
                class="zone colored"
                data-option=${i.id}
                style=${x({...b(H.describe(i.id).color),...i2(i,C)})}
              ></div>
            `)}
        </div>
        ${o.map(({change:i,row:v})=>a`
            <div
              class="stem"
              style=${x({left:S(w(i.time,C)),top:`${v*r5+20}px`})}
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
          ${n2(H,C,r,{sensors:L("sensors"),label:M("card.daylight")})}
          ${V.changes.map(i=>m2(H,i,C,r))}
          ${L("levels")?V.changes.map(i=>Z7(H,i,r)):d}
          ${x2(H,r)}
        </div>
        ${o.map(({change:i,row:v,name:m,time:u,left:g})=>a`
            <div
              class="tag colored"
              data-option=${i.id}
              style=${x({...b(H.describe(i.id).color),left:`${g}px`,top:`${v*r5+6}px`})}
            >
              <b>${m}</b> ${u}
            </div>
          `)}
        ${n?Y(H,C,C.overlays,{kind:"overlays",labels:!0,width:t}):d}
      </div>
      ${p1(H)} ${s2(H)}
    </div>
  `},Y3=Z`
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
      flex: 1 0 var(--room-chart-height, 280px);
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      padding: var(--_top) 0 var(--ha-space-2, 8px);
      direction: ltr;
    }
    .fixed-height .scene {
      flex: 1;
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
`;var X3="\u2013",u7=H=>H.room.moments.map(({id:C})=>{let V=V5(H.day.moments,C),L=H.light.changes.find(({time:M})=>M===V);return{id:C,time:V===void 0?X3:H.time(V),note:L?l2(H,L):""}}),c7=H=>H.room.moments.map(({id:C})=>{let V=G3(H.week.flatMap(r=>{let e=V5(r.moments,C);return e===void 0?[]:[e-r.start]})),L=H.week.at(-1).start,M=r=>H.time(L+r);return{id:C,time:V?M(V.median):X3,note:V?`${M(V.earliest)} \u2013 ${M(V.latest)}`:""}}),J3=(H,C)=>a`
  <div class="times">
    ${C.map(({id:V,time:L,note:M})=>{let{name:r,color:e}=H.describe(V);return a`
        <div
          class="time colored"
          data-option=${V}
          style=${x(b(e))}
        >
          <span class="label"><span class="bullet"></span>${r}</span>
          <span class="value">${L}</span>
          <span class="note">${M}</span>
        </div>
      `})}
  </div>
`,S7=H=>{let{day:C,light:V,shows:L,text:M}=H,r=d2(H),e=v2(H),t=H.width-64;return a`
    <div class="tracks">
      ${L("moments")?Y(H,C,C.moments,{kind:"moments",labels:!0,width:t}):d}
      ${L("overlays")&&C.overlays.length?Y(H,C,C.overlays,{kind:"overlays",labels:!0,width:t}):d}
      ${L("light")?a`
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
                ${L("axis")?p2(H,r):d}
                ${V.changes.map(o=>{let A=o.light??o.level;return a`
                    <div
                      class="drop colored"
                      data-option=${o.id}
                      style=${x({...b(H.describe(o.id).color),left:S(w(o.time,C)),top:S(A===void 0?0:r.y(A))})}
                    ></div>
                  `})}
                ${n2(H,C,r,{sensors:L("sensors"),label:M("card.daylight")})}
                ${V.changes.map(o=>m2(H,o,C,r))}
                ${x2(H,r)}
              </div>
            `:d}
      ${p1(H)}
    </div>
    ${L("light")?s2(H):d}
    ${L("times")?J3(H,u7(H)):d}
  `},h7=H=>{let{hass:C,week:V,shows:L,text:M}=H,r=new Intl.DateTimeFormat(C.locale.language,{weekday:"short",timeZone:K(C)});return a`
    <div class="week">
      ${V.map(e=>a`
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
              ${Y(H,e,e.moments,{kind:"moments"})}
              ${L("overlays")&&e.overlays.length?Y(H,e,e.overlays,{kind:"overlays"}):d}
            </span>
          </button>
        `)}
      <div class="week-axis">${p1(H)}</div>
    </div>
    ${L("times")?a`<div class="usual">
            <div class="caption">${M("card.usual")}</div>
            ${J3(H,c7(H))}
          </div>`:d}
  `},C0=H=>a`
  <div class="content">
    ${c1(H,"ranges")}
    ${H.range==="week"?h7(H):S7(H)}
  </div>
`,H0=Z`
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
      flex: 1 0 var(--room-chart-height, 180px);
      margin-top: var(--ha-space-4, 16px);
    }
    .fixed-height .tracks .plot {
      flex: 1 1 auto;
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
`;var e5=36e5,O7=(H,C)=>{if(C.corrected||C.level===void 0)return l2(H,C);let V=`card.${C.reason}_${C.rising?"up":"down"}`;return H.text(V,{level:H.lux(C.level)})},V0=(H,C,V)=>{let L={start:C.time-e5,end:C.time+e5,until:Math.min(C.time+e5,H.day.until)},M=_1(H.light.daylight,{start:L.start,end:L.until},120);if(!M.some(({value:o})=>o!==null))return d;let r=L5([...M.map(({value:o})=>o),C.level??null]),e=A2(M,L,r),t=C.light??C.level??null;return a`
    <div
      class=${V?"crossing":"crossing small"}
      aria-hidden=${V?d:"true"}
    >
      ${V&&H.shows("axis")?p2(H,r):d}
      <svg
        class="curves"
        role="img"
        aria-label=${H.text("card.daylight")}
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
      >
        <path class="area" d=${M5(e)}></path>
        <path
          class="line daylight"
          vector-effect="non-scaling-stroke"
          d=${e}
        ></path>
      </svg>
      ${C.level===void 0?d:a`<div
              class="threshold"
              style=${x({top:S(r.y(C.level))})}
            >
              ${V?a`<span class=${C.rising?"at-start":"at-end"}>
                      ${H.text("card.level",{level:H.lux(C.level)})}
                    </span>`:d}
            </div>`}
      ${t===null?d:a`<div
              class="dot"
              style=${x({left:"50%",top:S(r.y(t))})}
            ></div>`}
    </div>
    ${V&&H.shows("axis")?a`<div class="crossing-axis" aria-hidden="true">
            <span>${H.time(L.start)}</span>
            <span>${H.time(C.time)}</span>
            <span>${H.time(L.end)}</span>
          </div>`:d}
  `},g7=(H,C)=>{let V=H.describe(C.id),L=H.shows("light")&&C.light!==null,M=L&&H.open===C.time,r=a`
    ${L0(H,V)}
    <span class="texts">
      <span class="primary">${V.name}</span>
      <span class="secondary">${O7(H,C)}</span>
    </span>
    ${L&&!M?V0(H,C,!1):d}
    <span class="at">${H.time(C.time)}</span>
  `;return a`
    <li
      class="entry colored"
      data-option=${C.id}
      style=${x(b(V.color))}
    >
      ${L?a`
              <button
                type="button"
                class="row"
                aria-expanded=${String(M)}
                @click=${()=>H.setOpen(M?void 0:C.time)}
              >
                <ha-ripple></ha-ripple>
                ${r}
              </button>
              ${M?a`<div class="detail">
                      ${V0(H,C,!0)}
                    </div>`:d}
            `:a`<div class="row">${r}</div>`}
    </li>
  `},L0=(H,C)=>a`<span class="bubble">${j(C,H.room)}</span>`,f7=(H,C)=>{let{day:V,text:L,time:M}=H,r=H.describe(C.id),e=C.end>=V.until,t=C.attributes.source==="home"&&!H.isHome;return a`
    <li
      class="entry overlay colored"
      data-option=${C.id}
      style=${x(b(r.color))}
    >
      <div class="row">
        ${L0(H,r)}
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
  `},M0=H=>{let{day:C,light:V,shows:L,text:M}=H,r=[...V.changes.map(e=>({time:e.time,row:()=>g7(H,e)})),...L("overlays")?C.overlays.map(e=>({time:e.start,row:()=>f7(H,e)})):[]].sort((e,t)=>t.time-e.time);return a`
    <div class="content">
      <div class="top">
        ${c1(H,"days")}
        ${L("moments")?a`<div>
                ${Y(H,C,C.moments,{kind:"moments"})}
                ${p1(H)}
              </div>`:d}
      </div>
      ${r.length?a`<ul class="entries">
              ${r.map(({row:e})=>e())}
            </ul>`:H.loading?d:a`<div class="empty">${M("card.no_changes")}</div>`}
    </div>
  `},r0=Z`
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
`;var $1=class{histories={};loading=!0;failed=!1;_key="";_connection;_stop;_changed;constructor(C){this._changed=C}update(C,V){let{entityIds:L,start:M,end:r,attributes:e}=V,t=JSON.stringify([L,M,r,e]);if(t===this._key&&this._connection===C.connection||(this.stop(),this._key=t,this._connection=C.connection,this.histories={},this.failed=!1,this.loading=L.length>0,!L.length))return;let o=!1,A=C.connection.subscribeMessage(({states:n})=>{o||(this.histories=N3(this.histories,n),this.loading=!1,this._changed())},{type:"history/stream",entity_ids:L,start_time:M.toISOString(),...r?{end_time:r.toISOString()}:{},minimal_response:!e,no_attributes:!e,significant_changes_only:!1});this._stop=()=>{o=!0,A.then(n=>n()).catch(()=>{})},A.catch(()=>{o||(this.failed=!0,this.loading=!1,this._changed())})}stop(){this._stop?.(),this._stop=void 0,this._key=""}};var y7=(H,C,V)=>{let{year:L,month:M,day:r}=C2(H,V);return E2({year:L,month:M,day:r-C,hour:0,minute:0,second:0},V)},e0,t0,o0,i0,a0,A0,d0,O,t5,o5,i5,a5,A5,d5,E=class extends(d0=W,A0=[P()],a0=[P()],i0=[P()],o0=[P()],t0=[P()],e0=[P()],d0){constructor(){super(...arguments);c(this,"layouts",o2);y(this,t5,s(O,8,this,0)),s(O,11,this);y(this,o5,s(O,12,this,"day")),s(O,15,this);y(this,i5,s(O,16,this,0)),s(O,19,this);y(this,a5,s(O,20,this)),s(O,23,this);y(this,A5,s(O,24,this)),s(O,27,this);y(this,d5,s(O,28,this,400)),s(O,31,this);c(this,"_changed",()=>{this._revision+=1});c(this,"_states",new $1(this._changed));c(this,"_light",new $1(this._changed));c(this,"_resize",new ResizeObserver(([V])=>{let L=Math.round(V.contentRect.width);L&&(this._width=L)}));c(this,"_clock")}static async getConfigElement(){return await V2(),document.createElement(E1)}static getStubConfig(V){return{layout:"bar",device:X1(V)}}setConfig(V){super.setConfig(V),j1(V,"range",t2),this._range=V.range??"day",this._offset=0}getCardSize(){return 6}connectedCallback(){super.connectedCallback(),this._resize.observe(this),this._clock=setInterval(this._changed,6e4),this._changed()}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect(),clearInterval(this._clock),this._states.stop(),this._light.stop()}get _isBar(){return this.layoutName==="bar"}_dayStart(V){let L=K(this.hass);return y7(z5(new Date,L),V,L)}willUpdate(V){super.willUpdate(V);let{hass:L,_config:M}=this;if(!L||!M||!this.isConnected)return;let r=F(L,M.device),e=o=>o.filter(A=>A!==void 0&&A in L.states),t=!this._isBar;this._states.update(L,{entityIds:e([r.state,r.moment]),start:this._dayStart(t?this._offset:L1-1),end:t&&this._offset?this._dayStart(this._offset-1):void 0,attributes:!0}),this._light.update(L,{entityIds:e([r.daylight,r.reason,...s1.map(o=>r[o]),...this._sensors(L,r.daylight)]),start:this._dayStart(this._offset),end:this._offset?this._dayStart(this._offset-1):void 0,attributes:!1})}_sensors(V,L){let M=$(V,L)?.attributes.sensors;return this.shows("sensors")&&Array.isArray(M)?M:[]}_day(V,L,M,r){let e=this._dayStart(V).getTime(),t=this._dayStart(V-1).getTime(),o={start:e,end:t};return{...o,offset:V,until:Math.min(t,L),moments:C5(M,o),overlays:C5(r,o)}}_readLight(V,L){let{histories:M}=this._light,r=t=>W3(M[t??""]),e=r(V.entities.daylight);return{daylight:e,sensors:this._sensors(this.hass,V.entities.daylight).map(r),changes:U3(L.moments,{reason:M[V.entities.reason??""]??[],light:e,levels:Object.fromEntries(s1.map(t=>[t,r(V.entities[t])]))})}}_view(V){let L=this.hass,{histories:M}=this._states,r=Date.now(),e=J2(M[V.entities.moment??""],r),t=J2(M[V.entities.state??""],r,({a:n})=>n?.source!==void 0&&n.source!=="moment"),o=this._day(this._offset,r,e,t),A=new Intl.NumberFormat(L.locale.language,{maximumFractionDigits:1});return{hass:L,config:this._config,room:V,describe:_2(L,V.entities),isHome:F2(L,this._config.device),day:o,light:this._readLight(V,o),week:this._isBar?Array.from({length:L1},(n,i)=>this._day(L1-1-i,r,e,t)):[],range:this._isBar?this._range:"day",width:this._width,cursor:this._cursor,open:this._open,loading:this._states.loading,failed:this._states.failed,shows:n=>this.shows(n),text:(n,i)=>this.text(n,i),time:n=>P1(L,new Date(n)),lux:n=>`${A.format(n>=100?Math.round(n):n)} lx`,setCursor:n=>{this._cursor=n},setOpen:n=>{this._open=n},setRange:n=>{this._range=n,this._offset=0,this._cursor=void 0},setDay:n=>{this._range="day",this._offset=n,this._cursor=void 0,this._open=void 0}}}renderContent(V){let L=this._view(V),M={bar:C0,background:q3,log:M0};return a`
      ${this.renderTapArea(V)}
      ${L.failed?a`<ha-alert alert-type="warning">
              ${this.text("card.no_history")}
            </ha-alert>`:M[this.layoutName](L)}
    `}};O=J(d0),t5=new WeakMap,o5=new WeakMap,i5=new WeakMap,a5=new WeakMap,A5=new WeakMap,d5=new WeakMap,f(O,4,"_revision",A0,E,t5),f(O,4,"_range",a0,E,o5),f(O,4,"_offset",i0,E,i5),f(O,4,"_cursor",o0,E,a5),f(O,4,"_open",t0,E,A5),f(O,4,"_width",e0,E,d5),I(O,E),c(E,"styles",[L2,j3,K3,H0,Y3,r0]);customElements.get(u1)||customElements.define(u1,E);var k7=[[a1,"control"],[u1,"history"]];window.customCards=window.customCards??[];for(let[H,C]of k7)window.customCards.some(V=>V.type===H)||window.customCards.push({type:H,get name(){return k(void 0,`${C}.name`)},get description(){return k(void 0,`${C}.description`)},preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-room-state/blob/main/docs/cards.md",getEntitySuggestion:(V,L)=>{let M=D5(V,L);if(!M)return null;let r=Object.keys(M1[C]);return r.length<2?{label:k(V,`${C}.name`),config:{type:`custom:${H}`,device:M}}:r.map(e=>({label:k(V,`editor.layout.${e}`),config:{type:`custom:${H}`,layout:e,device:M}}))}});window.loadCardHelpers?.();console.info("%c room-state-cards %c 0.0.9 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;");
