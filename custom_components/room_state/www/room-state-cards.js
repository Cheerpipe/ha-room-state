var s0=Object.create;var h2=Object.defineProperty;var Z0=Object.getOwnPropertyDescriptor;var c5=(H,C)=>(C=Symbol[H])?C:Symbol.for("Symbol."+H),l1=H=>{throw TypeError(H)};var S5=(H,C,V)=>C in H?h2(H,C,{enumerable:!0,configurable:!0,writable:!0,value:V}):H[C]=V;var s5=(H,C)=>h2(H,"name",{value:C,configurable:!0});var J=H=>[,,,s0(H?.[c5("metadata")]??null)],h5=["class","method","getter","setter","accessor","field","value","get","set"],O1=H=>H!==void 0&&typeof H!="function"?l1("Function expected"):H,u0=(H,C,V,L,M)=>({kind:h5[H],name:C,metadata:L,addInitializer:r=>V._?l1("Already initialized"):M.push(O1(r||null))}),G=(H,C)=>S5(C,c5("metadata"),H[3]),v=(H,C,V,L)=>{for(var M=0,r=H[C>>1],e=r&&r.length;M<e;M++)C&1?r[M].call(V):L=r[M].call(V,L);return L},f=(H,C,V,L,M,r)=>{var e,t,o,A,n,i=C&7,x=!!(C&8),m=!!(C&16),S=i>3?H.length+1:i?x?1:2:0,b=h5[i+5],p=i>3&&(H[S-1]=[]),P=H[S]||(H[S]=[]),h=i&&(!m&&!x&&(M=M.prototype),i<5&&(i>3||!m)&&Z0(i<4?M:{get[V](){return Z5(this,r)},set[V](g){return u5(this,r,g)}},V));i?m&&i<4&&s5(r,(i>2?"set ":i>1?"get ":"")+V):s5(M,V);for(var U=L.length-1;U>=0;U--)A=u0(i,V,o={},H[3],P),i&&(A.static=x,A.private=m,n=A.access={has:m?g=>c0(M,g):g=>V in g},i^3&&(n.get=m?g=>(i^1?Z5:S0)(g,M,i^4?r:h.get):g=>g[V]),i>2&&(n.set=m?(g,s)=>u5(g,M,s,i^4?r:h.set):(g,s)=>g[V]=s)),t=(0,L[U])(i?i<4?m?r:h[b]:i>4?void 0:{get:h.get,set:h.set}:M,A),o._=1,i^4||t===void 0?O1(t)&&(i>4?p.unshift(t):i?m?r=t:h[b]=t:M=t):typeof t!="object"||t===null?l1("Object expected"):(O1(e=t.get)&&(h.get=e),O1(e=t.set)&&(h.set=e),O1(e=t.init)&&p.unshift(e));return i||G(H,M),h&&h2(M,V,h),m?i^4?r:h:M},u=(H,C,V)=>S5(H,typeof C!="symbol"?C+"":C,V),O2=(H,C,V)=>C.has(H)||l1("Cannot "+V),c0=(H,C)=>Object(C)!==C?l1('Cannot use the "in" operator on this value'):H.has(C),Z5=(H,C,V)=>(O2(H,C,"read from private field"),V?V.call(H):C.get(H)),y=(H,C,V)=>C.has(H)?l1("Cannot add the same private member more than once"):C instanceof WeakSet?C.add(H):C.set(H,V),u5=(H,C,V,L)=>(O2(H,C,"write to private field"),L?L.call(H,V):C.set(H,V),V),S0=(H,C,V)=>(O2(H,C,"access private method"),V);var G1=globalThis,z1=G1.ShadowRoot&&(G1.ShadyCSS===void 0||G1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,g2=Symbol(),O5=new WeakMap,g1=class{constructor(C,V,L){if(this._$cssResult$=!0,L!==g2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=V}get styleSheet(){let C=this.o,V=this.t;if(z1&&C===void 0){let L=V!==void 0&&V.length===1;L&&(C=O5.get(V)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),L&&O5.set(V,C))}return C}toString(){return this.cssText}},f1=H=>new g1(typeof H=="string"?H:H+"",void 0,g2),Z=(H,...C)=>{let V=H.length===1?H[0]:C.reduce((L,M,r)=>L+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e=="number")return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(M)+H[r+1],H[0]);return new g1(V,H,g2)},g5=(H,C)=>{if(z1)H.adoptedStyleSheets=C.map(V=>V instanceof CSSStyleSheet?V:V.styleSheet);else for(let V of C){let L=document.createElement("style"),M=G1.litNonce;M!==void 0&&L.setAttribute("nonce",M),L.textContent=V.cssText,H.appendChild(L)}},f2=z1?H=>H:H=>H instanceof CSSStyleSheet?(C=>{let V="";for(let L of C.cssRules)V+=L.cssText;return f1(V)})(H):H;var{is:h0,defineProperty:O0,getOwnPropertyDescriptor:g0,getOwnPropertyNames:f0,getOwnPropertySymbols:y0,getPrototypeOf:k0}=Object,Q1=globalThis,f5=Q1.trustedTypes,b0=f5?f5.emptyScript:"",w0=Q1.reactiveElementPolyfillSupport,y1=(H,C)=>H,k1={toAttribute(H,C){switch(C){case Boolean:H=H?b0:null;break;case Object:case Array:H=H==null?H:JSON.stringify(H)}return H},fromAttribute(H,C){let V=H;switch(C){case Boolean:V=H!==null;break;case Number:V=H===null?null:Number(H);break;case Object:case Array:try{V=JSON.parse(H)}catch{V=null}}return V}},K1=(H,C)=>!h0(H,C),y5={attribute:!0,type:String,converter:k1,reflect:!1,useDefault:!1,hasChanged:K1};Symbol.metadata??=Symbol("metadata"),Q1.litPropertyMetadata??=new WeakMap;var z=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,V=y5){if(V.state&&(V.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((V=Object.create(V)).wrapped=!0),this.elementProperties.set(C,V),!V.noAccessor){let L=Symbol(),M=this.getPropertyDescriptor(C,L,V);M!==void 0&&O0(this.prototype,C,M)}}static getPropertyDescriptor(C,V,L){let{get:M,set:r}=g0(this.prototype,C)??{get(){return this[V]},set(e){this[V]=e}};return{get:M,set(e){let t=M?.call(this);r?.call(this,e),this.requestUpdate(C,t,L)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??y5}static _$Ei(){if(this.hasOwnProperty(y1("elementProperties")))return;let C=k0(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(y1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y1("properties"))){let V=this.properties,L=[...f0(V),...y0(V)];for(let M of L)this.createProperty(M,V[M])}let C=this[Symbol.metadata];if(C!==null){let V=litPropertyMetadata.get(C);if(V!==void 0)for(let[L,M]of V)this.elementProperties.set(L,M)}this._$Eh=new Map;for(let[V,L]of this.elementProperties){let M=this._$Eu(V,L);M!==void 0&&this._$Eh.set(M,V)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let V=[];if(Array.isArray(C)){let L=new Set(C.flat(1/0).reverse());for(let M of L)V.unshift(f2(M))}else C!==void 0&&V.push(f2(C));return V}static _$Eu(C,V){let L=V.attribute;return L===!1?void 0:typeof L=="string"?L:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,V=this.constructor.elementProperties;for(let L of V.keys())this.hasOwnProperty(L)&&(C.set(L,this[L]),delete this[L]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return g5(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,V,L){this._$AK(C,L)}_$ET(C,V){let L=this.constructor.elementProperties.get(C),M=this.constructor._$Eu(C,L);if(M!==void 0&&L.reflect===!0){let r=(L.converter?.toAttribute!==void 0?L.converter:k1).toAttribute(V,L.type);this._$Em=C,r==null?this.removeAttribute(M):this.setAttribute(M,r),this._$Em=null}}_$AK(C,V){let L=this.constructor,M=L._$Eh.get(C);if(M!==void 0&&this._$Em!==M){let r=L.getPropertyOptions(M),e=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:k1;this._$Em=M;let t=e.fromAttribute(V,r.type);this[M]=t??this._$Ej?.get(M)??t,this._$Em=null}}requestUpdate(C,V,L,M=!1,r){if(C!==void 0){let e=this.constructor;if(M===!1&&(r=this[C]),L??=e.getPropertyOptions(C),!((L.hasChanged??K1)(r,V)||L.useDefault&&L.reflect&&r===this._$Ej?.get(C)&&!this.hasAttribute(e._$Eu(C,L))))return;this.C(C,V,L)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,V,{useDefault:L,reflect:M,wrapped:r},e){L&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,e??V??this[C]),r!==!0||e!==void 0)||(this._$AL.has(C)||(this.hasUpdated||L||(V=void 0),this._$AL.set(C,V)),M===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(V){Promise.reject(V)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[M,r]of this._$Ep)this[M]=r;this._$Ep=void 0}let L=this.constructor.elementProperties;if(L.size>0)for(let[M,r]of L){let{wrapped:e}=r,t=this[M];e!==!0||this._$AL.has(M)||t===void 0||this.C(M,void 0,r,t)}}let C=!1,V=this._$AL;try{C=this.shouldUpdate(V),C?(this.willUpdate(V),this._$EO?.forEach(L=>L.hostUpdate?.()),this.update(V)):this._$EM()}catch(L){throw C=!1,this._$EM(),L}C&&this._$AE(V)}willUpdate(C){}_$AE(C){this._$EO?.forEach(V=>V.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(V=>this._$ET(V,this[V])),this._$EM()}updated(C){}firstUpdated(C){}};z.elementStyles=[],z.shadowRootOptions={mode:"open"},z[y1("elementProperties")]=new Map,z[y1("finalized")]=new Map,w0?.({ReactiveElement:z}),(Q1.reactiveElementVersions??=[]).push("2.1.2");var T2=globalThis,k5=H=>H,j1=T2.trustedTypes,b5=j1?j1.createPolicy("lit-html",{createHTML:H=>H}):void 0,F5="$lit$",C1=`lit$${Math.random().toFixed(9).slice(2)}$`,E5="?"+C1,B0=`<${E5}>`,i1=document,w1=()=>i1.createComment(""),B1=H=>H===null||typeof H!="object"&&typeof H!="function",R2=Array.isArray,P0=H=>R2(H)||typeof H?.[Symbol.iterator]=="function",y2=`[ 	
\f\r]`,b1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,w5=/-->/g,B5=/>/g,t1=RegExp(`>|${y2}(?:([^\\s"'>=/]+)(${y2}*=${y2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),P5=/'/g,T5=/"/g,D5=/^(?:script|style|textarea|title)$/i,F2=H=>(C,...V)=>({_$litType$:H,strings:C,values:V}),a=F2(1),q1=F2(2),W7=F2(3),T=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),R5=new WeakMap,o1=i1.createTreeWalker(i1,129);function _5(H,C){if(!R2(H)||!H.hasOwnProperty("raw"))throw Error("invalid template strings array");return b5!==void 0?b5.createHTML(C):C}var T0=(H,C)=>{let V=H.length-1,L=[],M,r=C===2?"<svg>":C===3?"<math>":"",e=b1;for(let t=0;t<V;t++){let o=H[t],A,n,i=-1,x=0;for(;x<o.length&&(e.lastIndex=x,n=e.exec(o),n!==null);)x=e.lastIndex,e===b1?n[1]==="!--"?e=w5:n[1]!==void 0?e=B5:n[2]!==void 0?(D5.test(n[2])&&(M=RegExp("</"+n[2],"g")),e=t1):n[3]!==void 0&&(e=t1):e===t1?n[0]===">"?(e=M??b1,i=-1):n[1]===void 0?i=-2:(i=e.lastIndex-n[2].length,A=n[1],e=n[3]===void 0?t1:n[3]==='"'?T5:P5):e===T5||e===P5?e=t1:e===w5||e===B5?e=b1:(e=t1,M=void 0);let m=e===t1&&H[t+1].startsWith("/>")?" ":"";r+=e===b1?o+B0:i>=0?(L.push(A),o.slice(0,i)+F5+o.slice(i)+C1+m):o+C1+(i===-2?t:m)}return[_5(H,r+(H[V]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),L]},P1=class H{constructor({strings:C,_$litType$:V},L){let M;this.parts=[];let r=0,e=0,t=C.length-1,o=this.parts,[A,n]=T0(C,V);if(this.el=H.createElement(A,L),o1.currentNode=this.el.content,V===2||V===3){let i=this.el.content.firstChild;i.replaceWith(...i.childNodes)}for(;(M=o1.nextNode())!==null&&o.length<t;){if(M.nodeType===1){if(M.hasAttributes())for(let i of M.getAttributeNames())if(i.endsWith(F5)){let x=n[e++],m=M.getAttribute(i).split(C1),S=/([.?@])?(.*)/.exec(x);o.push({type:1,index:r,name:S[2],strings:m,ctor:S[1]==="."?b2:S[1]==="?"?w2:S[1]==="@"?B2:v1}),M.removeAttribute(i)}else i.startsWith(C1)&&(o.push({type:6,index:r}),M.removeAttribute(i));if(D5.test(M.tagName)){let i=M.textContent.split(C1),x=i.length-1;if(x>0){M.textContent=j1?j1.emptyScript:"";for(let m=0;m<x;m++)M.append(i[m],w1()),o1.nextNode(),o.push({type:2,index:++r});M.append(i[x],w1())}}}else if(M.nodeType===8)if(M.data===E5)o.push({type:2,index:r});else{let i=-1;for(;(i=M.data.indexOf(C1,i+1))!==-1;)o.push({type:7,index:r}),i+=C1.length-1}r++}}static createElement(C,V){let L=i1.createElement("template");return L.innerHTML=C,L}};function x1(H,C,V=H,L){if(C===T)return C;let M=L!==void 0?V._$Co?.[L]:V._$Cl,r=B1(C)?void 0:C._$litDirective$;return M?.constructor!==r&&(M?._$AO?.(!1),r===void 0?M=void 0:(M=new r(H),M._$AT(H,V,L)),L!==void 0?(V._$Co??=[])[L]=M:V._$Cl=M),M!==void 0&&(C=x1(H,M._$AS(H,C.values),M,L)),C}var k2=class{constructor(C,V){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=V}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:V},parts:L}=this._$AD,M=(C?.creationScope??i1).importNode(V,!0);o1.currentNode=M;let r=o1.nextNode(),e=0,t=0,o=L[0];for(;o!==void 0;){if(e===o.index){let A;o.type===2?A=new T1(r,r.nextSibling,this,C):o.type===1?A=new o.ctor(r,o.name,o.strings,this,C):o.type===6&&(A=new P2(r,this,C)),this._$AV.push(A),o=L[++t]}e!==o?.index&&(r=o1.nextNode(),e++)}return o1.currentNode=i1,M}p(C){let V=0;for(let L of this._$AV)L!==void 0&&(L.strings!==void 0?(L._$AI(C,L,V),V+=L.strings.length-2):L._$AI(C[V])),V++}},T1=class H{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,V,L,M){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=C,this._$AB=V,this._$AM=L,this.options=M,this._$Cv=M?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,V=this._$AM;return V!==void 0&&C?.nodeType===11&&(C=V.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,V=this){C=x1(this,C,V),B1(C)?C===d||C==null||C===""?(this._$AH!==d&&this._$AR(),this._$AH=d):C!==this._$AH&&C!==T&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):P0(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==d&&B1(this._$AH)?this._$AA.nextSibling.data=C:this.T(i1.createTextNode(C)),this._$AH=C}$(C){let{values:V,_$litType$:L}=C,M=typeof L=="number"?this._$AC(C):(L.el===void 0&&(L.el=P1.createElement(_5(L.h,L.h[0]),this.options)),L);if(this._$AH?._$AD===M)this._$AH.p(V);else{let r=new k2(M,this),e=r.u(this.options);r.p(V),this.T(e),this._$AH=r}}_$AC(C){let V=R5.get(C.strings);return V===void 0&&R5.set(C.strings,V=new P1(C)),V}k(C){R2(this._$AH)||(this._$AH=[],this._$AR());let V=this._$AH,L,M=0;for(let r of C)M===V.length?V.push(L=new H(this.O(w1()),this.O(w1()),this,this.options)):L=V[M],L._$AI(r),M++;M<V.length&&(this._$AR(L&&L._$AB.nextSibling,M),V.length=M)}_$AR(C=this._$AA.nextSibling,V){for(this._$AP?.(!1,!0,V);C!==this._$AB;){let L=k5(C).nextSibling;k5(C).remove(),C=L}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},v1=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,V,L,M,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=C,this.name=V,this._$AM=M,this.options=r,L.length>2||L[0]!==""||L[1]!==""?(this._$AH=Array(L.length-1).fill(new String),this.strings=L):this._$AH=d}_$AI(C,V=this,L,M){let r=this.strings,e=!1;if(r===void 0)C=x1(this,C,V,0),e=!B1(C)||C!==this._$AH&&C!==T,e&&(this._$AH=C);else{let t=C,o,A;for(C=r[0],o=0;o<r.length-1;o++)A=x1(this,t[L+o],V,o),A===T&&(A=this._$AH[o]),e||=!B1(A)||A!==this._$AH[o],A===d?C=d:C!==d&&(C+=(A??"")+r[o+1]),this._$AH[o]=A}e&&!M&&this.j(C)}j(C){C===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},b2=class extends v1{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===d?void 0:C}},w2=class extends v1{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==d)}},B2=class extends v1{constructor(C,V,L,M,r){super(C,V,L,M,r),this.type=5}_$AI(C,V=this){if((C=x1(this,C,V,0)??d)===T)return;let L=this._$AH,M=C===d&&L!==d||C.capture!==L.capture||C.once!==L.once||C.passive!==L.passive,r=C!==d&&(L===d||M);M&&this.element.removeEventListener(this.name,this,L),r&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},P2=class{constructor(C,V,L){this.element=C,this.type=6,this._$AN=void 0,this._$AM=V,this.options=L}get _$AU(){return this._$AM._$AU}_$AI(C){x1(this,C)}};var R0=T2.litHtmlPolyfillSupport;R0?.(P1,T1),(T2.litHtmlVersions??=[]).push("3.3.3");var $5=(H,C,V)=>{let L=V?.renderBefore??C,M=L._$litPart$;if(M===void 0){let r=V?.renderBefore??null;L._$litPart$=M=new T1(C.insertBefore(w1(),r),r,void 0,V??{})}return M._$AI(H),M};var E2=globalThis,_=class extends z{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let V=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=$5(V,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return T}};_._$litElement$=!0,_.finalized=!0,E2.litElementHydrateSupport?.({LitElement:_});var F0=E2.litElementPolyfillSupport;F0?.({LitElement:_});(E2.litElementVersions??=[]).push("4.2.2");var E0={attribute:!0,type:String,converter:k1,reflect:!1,hasChanged:K1},D0=(H=E0,C,V)=>{let{kind:L,metadata:M}=V,r=globalThis.litPropertyMetadata.get(M);if(r===void 0&&globalThis.litPropertyMetadata.set(M,r=new Map),L==="setter"&&((H=Object.create(H)).wrapped=!0),r.set(V.name,H),L==="accessor"){let{name:e}=V;return{set(t){let o=C.get.call(this);C.set.call(this,t),this.requestUpdate(e,o,H,!0,t)},init(t){return t!==void 0&&this.C(e,void 0,H,t),t}}}if(L==="setter"){let{name:e}=V;return function(t){let o=this[e];C.call(this,t),this.requestUpdate(e,o,H,!0,t)}}throw Error("Unsupported decorator location: "+L)};function a1(H){return(C,V)=>typeof V=="object"?D0(H,C,V):((L,M,r)=>{let e=M.hasOwnProperty(r);return M.constructor.createProperty(r,L),e?Object.getOwnPropertyDescriptor(M,r):void 0})(H,C,V)}function R(H){return a1({...H,state:!0,attribute:!1})}var X1={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},s1=H=>(...C)=>({_$litDirective$:H,values:C}),H1=class{constructor(C){}get _$AU(){return this._$AM._$AU}_$AT(C,V,L){this._$Ct=C,this._$AM=V,this._$Ci=L}_$AS(C,V){return this.update(C,V)}update(C,V){return this.render(...V)}};var N5="important",_0=" !"+N5,l=s1(class extends H1{constructor(H){if(super(H),H.type!==X1.ATTRIBUTE||H.name!=="style"||H.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(H){return Object.keys(H).reduce((C,V)=>{let L=H[V];return L==null?C:C+`${V=V.includes("-")?V:V.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${L};`},"")}update(H,[C]){let{style:V}=H.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(C)),this.render(C);for(let L of this.ft)C[L]==null&&(this.ft.delete(L),L.includes("-")?V.removeProperty(L):V[L]=null);for(let L in C){let M=C[L];if(M!=null){this.ft.add(L);let r=typeof M=="string"&&M.endsWith(_0);L.includes("-")||r?V.setProperty(L,r?M.slice(0,-11):M,r?N5:""):V[L]=M}}return T}});var V1=s1(class extends H1{constructor(H){if(super(H),H.type!==X1.ATTRIBUTE||H.name!=="class"||H.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(H){return" "+Object.keys(H).filter(C=>H[C]).join(" ")+" "}update(H,[C]){if(this.st===void 0){this.st=new Set,H.strings!==void 0&&(this.nt=new Set(H.strings.join(" ").split(/\s/).filter(L=>L!=="")));for(let L in C)C[L]&&!this.nt?.has(L)&&this.st.add(L);return this.render(C)}let V=H.element.classList;for(let L of this.st)L in C||(V.remove(L),this.st.delete(L));for(let L in C){let M=!!C[L];M===this.st.has(L)||this.nt?.has(L)||(M?(V.add(L),this.st.add(L)):(V.remove(L),this.st.delete(L)))}return T}});var Q="room_state",D2=["card","plain"],K=(H,C)=>C.layout??Object.keys(H)[0],R1=(H,C)=>Object.keys(H[K(H,C)]??{}),_2=(H,C,V)=>H[K(H,C)]?.[V]??!1,C2=(H,C,V)=>R1(H,C).includes(V)&&(C[`show_${V}`]??_2(H,C,V)),J1=(H,C,V)=>{let L=H[C];if(L!==void 0&&!V.includes(L))throw new Error(`"${C}" must be one of: ${V.join(", ")}`)},H2=(H,C)=>{if(!H)throw new Error("Invalid configuration");if(J1(H,"layout",Object.keys(C)),J1(H,"appearance",D2),H.device!==void 0&&typeof H.device!="string")throw new Error('"device" must be the ID of a device')};var Z1=["dawn","day","dusk","night"],$0={state:"sensor.state",overlay:"select.overlay",moment:"sensor.moment",reason:"sensor.reason",daylight:"sensor.daylight",dawn:"number.level_dawn",day:"number.level_day",dusk:"number.level_dusk",night:"number.level_night"},F=(H,C)=>{if(!C)return{};let V=new Map;for(let L of Object.values(H.entities))if(L?.device_id===C&&L.platform===Q){let M=L.entity_id.split(".")[0];V.set(`${M}.${L.translation_key}`,L.entity_id)}return Object.fromEntries(Object.entries($0).flatMap(([L,M])=>V.has(M)?[[L,V.get(M)]]:[]))},W5=(H,C)=>{let V=H.entities[C];return V?.platform===Q?V.device_id??void 0:void 0},$2=(H,C)=>!H.devices[C??""]?.via_device_id,V2=H=>{let C=Object.values(H.entities).filter(V=>V?.platform===Q&&V.device_id).map(V=>V.device_id).filter(V=>H.devices[V]);return C.find(V=>!$2(H,V))??C[0]},$=(H,C)=>C?H.states[C]:void 0,I5=H=>H!==void 0&&H!=="unavailable"&&H!=="unknown";var j=(H,C,V)=>{H.dispatchEvent(new CustomEvent(C,{bubbles:!0,composed:!0,detail:V}))};var N0=()=>{let H=document.body.querySelector("action-handler");if(H)return H;let C=document.createElement("action-handler");return document.body.appendChild(C),C},U5=s1(class extends H1{update(H,[C]){return N0().bind?.(H.element,C),T}render(H){return T}}),L2=H=>H!==void 0&&H.action!=="none",G5=(H,C,V)=>j(H,"hass-action",{config:C,action:V});var W0=new Set("primary accent red pink purple deep-purple indigo blue light-blue cyan teal green light-green lime yellow amber orange deep-orange brown light-grey grey dark-grey blue-grey black white primary-text secondary-text disabled".split(" ")),Q5=H=>W0.has(H)?`var(--${H}-color)`:H,K5=H=>{if(H.time_format==="language"||H.time_format==="system"){let C=H.time_format==="language"?H.language:void 0;return new Date(2023,0,1,22).toLocaleString(C).includes("10")}return H.time_format==="12"},q=H=>H.locale.time_zone==="local"&&Intl.DateTimeFormat().resolvedOptions().timeZone||H.config.time_zone,F1=(H,C,V=q(H))=>new Intl.DateTimeFormat(H.locale.language,{hour:"numeric",minute:"2-digit",hourCycle:K5(H.locale)?"h12":"h23",timeZone:V}).format(C),j5=(H,C)=>{let V=new Date(Date.UTC(2024,0,1,C));return K5(H.locale)?new Intl.DateTimeFormat(H.locale.language,{hour:"numeric",hourCycle:"h12",timeZone:"UTC"}).format(V):F1(H,V,"UTC")},M2=(H,C)=>{let V=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23",timeZone:C}).formatToParts(H),L=M=>Number(V.find(r=>r.type===M)?.value??0);return{year:L("year"),month:L("month"),day:L("day"),hour:L("hour"),minute:L("minute"),second:L("second")}},z5=({year:H,month:C,day:V,hour:L,minute:M,second:r})=>Date.UTC(H,C-1,V,L,M,r),N2=(H,C)=>{let V=z5(H),L=V;for(let M=0;M<2;M++)L+=V-z5(M2(new Date(L),C));return new Date(L)},q5=(H,C)=>N2({...M2(H,C),hour:0,minute:0,second:0},C);var W2={"control.name":"Room State: control","control.description":"Change what a room is at, and see where its light is.","history.name":"Room State: history","history.description":"When a room changed state, and the light that led to it.","card.automatic":"Auto","card.corrected":"Auto, corrected by hand","card.from_home":"Inherited from the home","card.pinned_by_home":"Pinned by the home","card.auto_from_home":"Auto inherited from the home","card.corrected_from_home":"Inherited Auto, corrected by hand","card.until_short":"Until","card.now":"current moment","card.follow":"Follow","card.until":"Until {time}","card.until_next_moment":"Until the next moment","card.until_removed":"Until you take it off","card.duration":"Duration","card.no_limit":"No limit","card.until_dawn":"Until dawn","card.until_day":"Until day","card.until_dusk":"Until dusk","card.until_night":"Until night","card.until_next_dawn":"Until next dawn","card.until_next_day":"Until next day","card.until_next_dusk":"Until next dusk","card.until_next_night":"Until next night","card.overlay":"Mode","card.take_off":"Take off {name}","card.goes_back":"Goes back to {name}","card.pin":"Hold a moment","card.no_room":"Choose a room","card.device_not_found":"The room no longer exists","card.today":"Today","card.yesterday":"Yesterday","card.days":"{days} days","card.last_days":"Last {days} days","card.range":"Period","card.previous_day":"Previous day","card.next_day":"Next day","card.show_day":"Show {day}","card.usual":"When each moment usually starts","card.daylight":"Daylight (lx)","card.sensors":"Sensor, with lamps","card.level":"Level: {level}","card.earlier":"Before","card.no_changes":"No changes","card.no_history":"The history of Home Assistant is not available","card.room_light_up":"The light rose to {level}","card.room_light_down":"The light fell below {level}","card.estimated_light_up":"The estimated light rose to {level}","card.estimated_light_down":"The estimated light fell below {level}","card.exterior_light_up":"The light outdoors rose to {level}","card.exterior_light_down":"The light outdoors fell below {level}","log.overlay":"Mode","log.overlay_until":"Mode, until {time}","log.home_overlay":"Mode of the home","log.home_overlay_until":"Mode of the home, until {time}","editor.device":"Room","editor.layout":"Layout","editor.layout.bar":"Bar","editor.layout.background":"Background","editor.layout.log":"Log","editor.displayed_elements":"Displayed elements","editor.overlays":"Modes to show","editor.overlays_helper":"In this order. If empty, all of them.","editor.range":"Start with","editor.range.day":"Today","editor.range.week":"7 days","editor.style":"Appearance","editor.control_color":"Color of modes without one","editor.history_color":"Color of the curve","editor.appearance":"Frame","editor.appearance.card":"Card","editor.appearance.plain":"No frame","editor.element.name":"Name","editor.element.state":"State","editor.element.info":"Where it comes from","editor.element.labels":"Names on the buttons","editor.element.until":"Duration","editor.element.navigation":"Change of day","editor.element.moments":"Moments","editor.element.overlays":"Modes","editor.element.light":"Light","editor.element.sensors":"Sensor, with lamps","editor.element.levels":"Light levels","editor.element.times":"Times of the changes","editor.element.legend":"Legend","editor.element.axis":"Axes"};var Y5={"control.name":"Room State: control","control.description":"Cambia el estado de una habitaci\xF3n y mira en qu\xE9 momento est\xE1 su luz.","history.name":"Room State: historial","history.description":"Cu\xE1ndo cambi\xF3 de estado una habitaci\xF3n, y con qu\xE9 luz.","card.automatic":"Auto","card.corrected":"Auto, corregido a mano","card.from_home":"Heredado del Hogar","card.pinned_by_home":"Fijado por el Hogar","card.auto_from_home":"Auto heredado del Hogar","card.corrected_from_home":"Auto heredado, corregido a mano","card.until_short":"Hasta","card.now":"momento actual","card.follow":"Seguir a","card.until":"Hasta {time}","card.until_next_moment":"Hasta el pr\xF3ximo momento","card.until_removed":"Hasta que lo quites","card.duration":"Duraci\xF3n","card.no_limit":"Sin l\xEDmite","card.until_dawn":"Hasta el amanecer","card.until_day":"Hasta el d\xEDa","card.until_dusk":"Hasta el ocaso","card.until_night":"Hasta la noche","card.until_next_dawn":"Hasta el pr\xF3ximo amanecer","card.until_next_day":"Hasta el pr\xF3ximo d\xEDa","card.until_next_dusk":"Hasta el pr\xF3ximo ocaso","card.until_next_night":"Hasta la pr\xF3xima noche","card.overlay":"Modo","card.take_off":"Quitar {name}","card.goes_back":"Despu\xE9s vuelve a {name}","card.pin":"Fijar un momento","card.no_room":"Elige una habitaci\xF3n","card.device_not_found":"La habitaci\xF3n ya no existe","card.today":"Hoy","card.yesterday":"Ayer","card.days":"{days} d\xEDas","card.last_days":"\xDAltimos {days} d\xEDas","card.range":"Per\xEDodo","card.previous_day":"D\xEDa anterior","card.next_day":"D\xEDa siguiente","card.show_day":"Ver {day}","card.usual":"Hora habitual en que empieza cada momento","card.daylight":"Luz natural (lx)","card.sensors":"Sensor, con l\xE1mparas","card.level":"Nivel: {level}","card.earlier":"Antes","card.no_changes":"Sin cambios","card.no_history":"El historial de Home Assistant no est\xE1 disponible","card.room_light_up":"La luz subi\xF3 a {level}","card.room_light_down":"La luz baj\xF3 de {level}","card.estimated_light_up":"La luz estimada subi\xF3 a {level}","card.estimated_light_down":"La luz estimada baj\xF3 de {level}","card.exterior_light_up":"La luz exterior subi\xF3 a {level}","card.exterior_light_down":"La luz exterior baj\xF3 de {level}","log.overlay":"Modo","log.overlay_until":"Modo, hasta las {time}","log.home_overlay":"Modo del Hogar","log.home_overlay_until":"Modo del Hogar, hasta las {time}","editor.device":"Habitaci\xF3n","editor.layout":"Dise\xF1o","editor.layout.bar":"Barra","editor.layout.background":"Fondo","editor.layout.log":"Registro","editor.displayed_elements":"Elementos que se muestran","editor.overlays":"Modos que se muestran","editor.overlays_helper":"En este orden. Vac\xEDo, se muestran todos.","editor.range":"Empezar con","editor.range.day":"Hoy","editor.range.week":"7 d\xEDas","editor.style":"Aspecto","editor.control_color":"Color de los modos sin uno propio","editor.history_color":"Color de la curva","editor.appearance":"Marco","editor.appearance.card":"Tarjeta","editor.appearance.plain":"Sin marco","editor.element.name":"Nombre","editor.element.state":"Estado","editor.element.info":"De d\xF3nde viene","editor.element.labels":"Nombres en los botones","editor.element.until":"Duraci\xF3n","editor.element.navigation":"Cambio de d\xEDa","editor.element.moments":"Momentos","editor.element.overlays":"Modos","editor.element.light":"Luz","editor.element.sensors":"Sensor, con l\xE1mparas","editor.element.levels":"Niveles de luz","editor.element.times":"Horas de los cambios","editor.element.legend":"Leyenda","editor.element.axis":"Ejes"};var X5={en:W2,es:Y5},I0=()=>(document.querySelector("home-assistant")?.hass?.language??document.documentElement.lang)||"en",k=(H,C,V={})=>{let L=H?.language??I0();return(X5[L]??X5[L.split("-")[0]]??W2)[C].replace(/\{(\w+)\}/g,(r,e)=>String(V[e]??""))};var J5="auto",r2="home",E1={[J5]:"mdi:brightness-auto",[r2]:"mdi:home-outline"},I2=(H,C)=>{let V=$(H,C.overlay),L=$(H,C.moment),M=V?.attributes.appearance??{},r=L?.attributes.options??[];return e=>{let t=r.includes(e),o=t?L:V;return{id:e,isMoment:t,name:o?H.formatEntityState(o,e):e,icon:E1[e]??M[e]?.icon??void 0,color:M[e]?.color??void 0}}},U0=(H,C)=>C.getTime()-Date.now()<24*36e5?F1(H,C):void 0,G0=({attributes:H})=>({moment:H.until_moment??void 0,time:H.until?new Date(H.until):void 0}),U2=(H,{moment:C,time:V},L)=>V?k(H,"card.until",{time:U0(H,V)??new Intl.DateTimeFormat(H.locale.language,{weekday:"short",hour:"numeric",minute:"2-digit",timeZone:q(H)}).format(V)}):C?k(H,C==="next"?"card.until_next_moment":`card.${C===L?"until_next":"until"}_${C}`):k(H,"card.until_removed"),z0=(H,C,V,L,M)=>{let{source:r}=C.attributes,e=!!V?.attributes.corrected;if(L===r2)return{icon:E1[r2],text:k(H,r!=="home"?e?"card.corrected_from_home":"card.auto_from_home":M?"card.pinned_by_home":"card.from_home")};if(r==="moment")return{icon:E1[J5],text:k(H,e?"card.corrected":"card.automatic")}},u1=(H,C)=>{let V=F(H,C.device),L=$(H,V.state);if(!L)return;let M=$(H,V.moment),r=$(H,V.overlay),e=I2(H,V),t=(r?.attributes.options??[]).map(p=>({...e(p),selected:p===r?.state,under:p!==r?.state&&p===r?.attributes.returns_to})),o=I5(L.state),A=r?.state,{returns_to:n,usually_follows:i=n}=r?.attributes??{},x=!o||A===n&&A===i,m=G0(L),S=A===r2&&L.attributes.source==="home"&&A===n&&(m.moment||m.time)?m:void 0,b=U2(H,m,M?.state);return{entities:V,stateObj:L,momentObj:M,name:H.formatEntityName(L,C.name??{type:"device"}),unavailable:!o,current:o?{...e(L.state),selected:!0}:{id:L.state,name:H.formatEntityState(L),icon:"mdi:help-circle-outline",color:"var(--state-unavailable-color)",isMoment:!1,selected:!0},origin:o?z0(H,L,M,A,e(L.state).isMoment):void 0,chosen:x?void 0:t.find(({selected:p})=>p),end:x||S?void 0:m,homeEnd:S,ends:b,follow:t.filter(({id:p})=>E1[p]),overlays:t.filter(({id:p,isMoment:P})=>!P&&!E1[p]),pins:t.filter(p=>p.isMoment),moments:(M?.attributes.options??[]).map(p=>({...e(p),selected:p===M?.state}))}};var Q0=["entities","devices","locale","localize","formatEntityState","formatEntityName"],e2=async()=>{if(customElements.get("ha-form"))return;await window.loadCardHelpers?.(),await customElements.get("hui-tile-card")?.getConfigElement?.()},C3,H3,V3,L3,N,G2,z2,Q2,W=class extends(L3=_,V3=[a1({attribute:!1})],H3=[a1({attribute:!1})],C3=[R()],L3){constructor(){super(...arguments);y(this,G2,v(N,8,this)),v(N,11,this);y(this,z2,v(N,12,this)),v(N,15,this);y(this,Q2,v(N,16,this)),v(N,19,this);u(this,"handleAction",V=>{let{tap_action:L,hold_action:M,double_tap_action:r}=this._config;G5(this,{entity:F(this.hass,this._config.device).state,tap_action:L??{action:"more-info"},hold_action:M,double_tap_action:r},V.detail.action)})}setConfig(V){H2(V,this.layouts),this._config=V}getGridOptions(){return{columns:12,min_columns:6}}shouldUpdate(V){if(V.size>1||!V.has("hass"))return!0;let L=V.get("hass"),{hass:M,_config:r}=this;return!L||!M||!r?!0:Q0.some(e=>L[e]!==M[e])||Object.values(F(M,r.device)).some(e=>L.states[e]!==M.states[e])}get _fixedHeight(){return typeof this._config?.grid_options?.rows=="number"}willUpdate(V){this.toggleAttribute("auto-height",this.layout==="grid"&&!this._fixedHeight)}get layoutName(){return K(this.layouts,this._config)}shows(V){return C2(this.layouts,this._config,V)}text(V,L){return k(this.hass,V,L)}render(){let{hass:V,_config:L}=this;if(!V||!L)return d;let M=u1(V,L);return M?a`
      <ha-card
        role="group"
        aria-label=${M.name}
        class=${V1({[this.layoutName]:!0,plain:L.appearance==="plain","fixed-height":this.layout==="grid"&&this._fixedHeight,unavailable:M.unavailable})}
        data-state=${M.stateObj.state}
        data-source=${M.stateObj.attributes.source??d}
        style=${l({"--_accent":L.color?Q5(L.color):void 0})}
      >
        ${this.renderContent(M)}
      </ha-card>
    `:a`<hui-warning>${this._missing(V)}</hui-warning>`}get interactive(){let{tap_action:V,hold_action:L,double_tap_action:M}=this._config;return!V||[V,L,M].some(L2)}get gestures(){return{hasHold:L2(this._config.hold_action),hasDoubleClick:L2(this._config.double_tap_action)}}renderTapArea(V){return this.interactive?a`
      <div
        class="tap-area"
        role="button"
        tabindex="0"
        aria-label=${`${V.name}: ${V.current.name}`}
        @action=${this.handleAction}
        ${U5(this.gestures)}
      >
        <ha-ripple></ha-ripple>
      </div>
    `:d}_missing(V){let L=this._config?.device;return V.config.state==="NOT_RUNNING"?V.localize("ui.panel.lovelace.warning.starting"):L?V.devices[L]?V.localize("ui.card.common.entity_not_found"):this.text("card.device_not_found"):this.text("card.no_room")}};N=J(L3),G2=new WeakMap,z2=new WeakMap,Q2=new WeakMap,f(N,4,"hass",V3,W,G2),f(N,4,"layout",H3,W,z2),f(N,4,"_config",C3,W,Q2),G(N,W);var t2=Z`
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
`;var A1="room-state-card",D1=`${A1}-editor`,o2={horizon:{name:!0,state:!0,info:!0,until:!0,labels:!0}},K0=["buttons","disc"],j0=["moment","show_icon","show_more","show_pins"],i2=H=>{if(!H)return H;let C=K0.includes(H.layout);return Object.fromEntries(Object.entries(H).filter(([V])=>!j0.includes(V)&&!(C&&(V==="layout"||V==="show_labels"))))},M3=({overlays:H=[]},C)=>{let V=H.flatMap(L=>C.find(M=>M.id===L)??[]);return V.length?V:C};var I=(H,C)=>H.icon?a`<ha-icon class="icon" .icon=${H.icon}></ha-icon>`:a`<ha-state-icon
        class="icon"
        .stateObj=${H.isMoment?C.momentObj:C.stateObj}
        .stateValue=${H.id}
        .icon=${H.isMoment?void 0:"mdi:layers-outline"}
      ></ha-state-icon>`;var r3=(H,C)=>{let{room:V}=H,L=H.shows("labels"),M=C.selected&&V.overlays.includes(C),r=M?H.text("card.take_off",{name:C.name}):C.under?H.text("card.goes_back",{name:C.name}):C.name;return a`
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
      ${I(C,V)}
      ${L?a`<span class="label">${C.name}</span>`:d}
    </button>
  `},q0=(H,C)=>{let V=C>=460?6:4;return Math.ceil(H/Math.max(1,Math.ceil(H/V)))},e3=H=>{let{room:C,text:V}=H,L=M3(H.config,C.overlays),M=q0(L.length,H.width),r=L.length>M;return a`
    <div
      class=${V1({ground:!0,tall:r})}
      style=${l({"--_follow":r?"1":String(C.follow.length),"--_row":String(M)})}
    >
      <div class="follow" role="group" aria-label=${V("card.follow")}>
        ${C.follow.map(e=>r3(H,e))}
      </div>
      ${L.length?a`
              <div
                class="overlays"
                role="group"
                aria-label=${V("card.overlay")}
              >
                ${L.map(e=>r3(H,e))}
              </div>
            `:d}
    </div>
  `},t3=Z`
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
`;var Y0={dawn:{high:"#a9c4e6",low:"#ffcf9f",ink:"#33251f",far:"#b98a8c",near:"#5e4a63"},day:{high:"#6fb8ec",low:"#d8effc",ink:"#0d2a40",far:"#8fc49a",near:"#2f6e55"},dusk:{high:"#3d3072",low:"#b8563c",ink:"#ffffff",far:"#7a3f68",near:"#35234d"},night:{high:"#080d2c",low:"#2f3f8a",ink:"#ffffff",far:"#1d2a66",near:"#0a1034"}},X0=H=>{let C=(V,L)=>`oklch(from ${H} min(l, ${V}) calc(c * ${L}) h)`;return{high:C(.25,.6),low:C(.47,1),ink:"#ffffff",far:C(.34,.8),near:C(.21,.5)}},a3=({id:H,isMoment:C,color:V})=>C&&Y0[H]||X0(V??"var(--room-accent-color)"),K2=260,c1="--room-state-along";try{CSS.registerProperty({name:c1,syntax:"<number>",inherits:!1,initialValue:"0"})}catch{}var o3=38,i3=22,a2=H=>{let C=H<K2?18:15,V=100-2*C,L=V/(Z1.length-1);return{places:Object.fromEntries(Z1.map((M,r)=>[M,C+r*L])),level:M=>o3-i3*Math.sin((M-C)/V*1.5*Math.PI),top:`calc(1% * (${o3} - ${i3} * sin((var(${c1}) - ${C}) / ${V} * 270deg)))`,step:L}},A3=(H,C,V)=>C.reduce((L,M)=>L.flatMap(([r,e])=>M+V<=r||M-V>=e?[[r,e]]:[[r,M-V],[M+V,e]].filter(([o,A])=>A-o>.5)),[H]),d3=(H,C)=>C>H?[[H,C]]:[[H,100],[0,C]],n3=([H,C],V)=>{let L=Math.max(2,Math.ceil(C-H));return Array.from({length:L+1},(M,r)=>{let e=H+(C-H)*r/L;return`${r?"L":"M"}${e.toFixed(2)} ${V(e).toFixed(2)}`}).join("")},p3=(H,C,V)=>H.reduce((L,M)=>Math.abs(C[M]-V)<Math.abs(C[L]-V)?M:L),J0=24*36e5,C7={dawn:"next_dawn",day:"next_rising",dusk:"next_setting",night:"next_dusk"},m3=(H,C,V,L)=>{let M=H.map(i=>Date.parse(String(V?.[C7[i]])));if(M.length<2||M.some(Number.isNaN))return 0;let r=M.indexOf(Math.min(...M)),e=(r-1+M.length)%M.length,t=L-(M[e]-J0),o=M[r]-L,A=H.indexOf(C);return A===e?Math.min(1,Math.max(0,t/Math.max(1,t+o))):(A+1)%M.length===e&&(M.length>2||t<o)?1:0};var H7=H=>{let[C,V,L]=[1,3,5].map(r=>{let e=parseInt(H.slice(r,r+2),16)/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}),M=.2126*C+.7152*V+.0722*L;return 1.05/(M+.05)>(M+.05)/.05?"#ffffff":"#141414"},w=H=>({"--_color":H??"initial","--_text":H&&/^#[\da-f]{6}$/i.test(H)?H7(H):"initial"});var V7=[[5,30,2],[27,66,3],[6,74,2],[47,54,2],[53,-4,3],[73,24,2],[81,4,3],[94,22,2],[66,2,2]],L7=H=>H.isMoment&&H.id==="day"?a`<i class="cloud"></i><i class="cloud small"></i>`:H.isMoment&&H.id!=="night"?d:V7.map(([C,V,L])=>a`<i
        class="star"
        style=${l({left:`${C}%`,top:`${V}%`,width:`${L}px`,height:`${L}px`})}
      ></i>`),M7=62,r7=H=>H.stopPropagation(),l3=(H,C)=>{let{room:V,width:L,drag:M,text:r,shows:e}=H,{places:t,level:o,top:A,step:n}=a2(L),i=s=>s/L*100,x=L<K2,m=V.moments.find(({selected:s})=>s),S=V.current.isMoment&&V.stateObj.attributes.source!=="moment",b=H.preview??V.current,p=M?.x??t[S?V.current.id:m?.id??"day"];if(!M&&!S&&m){let s=Math.max(0,n-i(x?38:46)),e1=m3(V.moments.map(({id:D})=>D),m.id,H.hass.states["sun.sun"]?.attributes,Date.now());p=Math.min(p+e1*s,100-i(x?28:40))}let P=M?void 0:(V.end??V.homeEnd)?.moment,h=V.pins.map(({id:s})=>t[s]),U=(s,e1)=>e1.flatMap(D=>A3(D,h,i(x?12:21))).map(D=>q1`<path class="way ${s}" d=${n3(D,o)}></path>`),g=s=>{let e1=s.id===m?.id,D=t[s.id],x5=!M&&(S?s.id===b.id:e1),U1=x5&&Math.abs(p-D)<i(M7),v5=U1?p:D;return a`
      ${U1?a`<span
              class="mark base"
              style=${l({left:`${D}%`,top:`${o(D)}%`})}
              aria-hidden="true"
              >${I(s,V)}</span
            >`:d}
      <button
        type="button"
        class=${V1({stop:!0,colored:!0,real:e1&&!x5,end:s.id===P,covered:U1,same:U1&&s.id===b.id})}
        data-option=${s.id}
        style=${l({...w(s.color),left:`${v5}%`,top:`${o(v5)}%`})}
        aria-pressed=${String(s.selected)}
        aria-label=${e1?`${s.name}, ${r("card.now")}`:s.name}
        title=${s.name}
        ?disabled=${V.unavailable}
        @click=${()=>H.setOverlay(s.id)}
      >
        <span class="mark">${I(s,V)}</span>
        ${e("labels")&&!x?a`<span class="label">${s.name}</span>`:d}
      </button>
    `};return a`
    <div class="sky" role="group" aria-label=${r("card.pin")}>
      ${L7(b)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill=${C.far}
          d="M0 92C14 80 26 84 40 92S66 96 78 88S94 84 100 87V101H0Z"
        ></path>
        <path
          fill=${C.near}
          d="M0 97C18 92 34 99 52 97S84 93 100 97V101H0Z"
        ></path>
        ${U("all",[[0,100]])}
        ${P&&P in t?U("left",d3(p,t[P])):d}
      </svg>
      ${V.pins.map(g)}
      <div
        class=${V1({orb:!0,colored:!0,dragging:!!M})}
        style=${l({...w(b.color),[c1]:String(p),top:A})}
        aria-hidden="true"
        @pointerdown=${H.grab}
        @touchstart=${r7}
      >
        ${I(b,V)}
      </div>
    </div>
  `},x3=Z`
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
    .mark.base {
      position: absolute;
      margin: -22px;
      pointer-events: none;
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
      left: calc(1% * var(${f1(c1)}));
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
        ${f1(c1)} 600ms ease-in-out,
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
`;var v3="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z";var s3="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z";var Z3="M10,9A1,1 0 0,1 11,8A1,1 0 0,1 12,9V13.47L13.21,13.6L18.15,15.79C18.68,16.03 19,16.56 19,17.14V21.5C18.97,22.32 18.32,22.97 17.5,23H11C10.62,23 10.26,22.85 10,22.57L5.1,18.37L5.84,17.6C6.03,17.39 6.3,17.28 6.58,17.28H6.8L10,19V9M11,5A4,4 0 0,1 15,9C15,10.5 14.2,11.77 13,12.46V11.24C13.61,10.69 14,9.89 14,9A3,3 0 0,0 11,6A3,3 0 0,0 8,9C8,9.89 8.39,10.69 9,11.24V12.46C7.8,11.77 7,10.5 7,9A4,4 0 0,1 11,5Z";var u3="M7,10L12,15L17,10H7Z";var c3="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z";var S3="M4,9H20V11H4V9M4,13H14V15H4V13Z";var O3=[15,30,60,120,240],_1="none",e7="time",j2=({moment:H,time:C})=>H??(C?e7:_1),t7=({room:H,text:C,hass:V})=>{let L=e=>new Intl.NumberFormat(V.locale.language,{style:"unit",unit:e<60?"minute":"hour",unitDisplay:"long"}).format(e<60?e:e/60),M=[{value:_1,label:C("card.no_limit")},...O3.map(e=>({value:String(e),label:L(e)})),...H.moments.filter(({selected:e})=>!e).map(({id:e})=>({value:e,label:U2(V,{moment:e})}))],r=j2(H.end);return M.some(e=>e.value===r)?M:[{value:r,label:H.ends},...M]},g3=({room:H},C)=>{let V=H.moments.find(({id:L})=>L===C);return V?I(V,H):a`<ha-icon
        class="icon"
        .icon=${C===_1?"mdi:timer-off-outline":"mdi:timer-outline"}
      ></ha-icon>`},o7=400,h3=(H,C)=>{let{room:V,text:L,width:M}=H;if(C.time)return a`<span>${V.ends}</span>`;let r=j2(C),e=V.moments.some(({id:t})=>t===r);return C.moment&&(!e||M>=o7)?a`<span>${V.ends}</span>`:a`
    ${C.moment?a`<span>${L("card.until_short")}</span>`:d}
    ${g3(H,r)}
  `},f3=H=>{let{room:C,shows:V,text:L}=H;if(!V("until"))return d;if(!C.end)return C.homeEnd?a`<span class="until fixed" title=${C.ends}>
          ${h3(H,C.homeEnd)}
        </span>`:d;let M=j2(C.end),r=M===_1?L("card.no_limit"):C.ends;return a`
    <ha-dropdown
      class="until-menu"
      placement="bottom-end"
      @wa-select=${e=>{e.stopPropagation();let t=e.detail.item.value;t!==M&&(t===_1?H.setEnd({}):O3.includes(Number(t))?H.setEnd({minutes:Number(t)}):H.setEnd({moment:t}))}}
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
        ${h3(H,C.end)}
        <ha-svg-icon class="arrow" .path=${u3}></ha-svg-icon>
      </button>
      ${t7(H).map(e=>a`
          <ha-dropdown-item
            .value=${e.value}
            .selected=${e.value===M}
          >
            <span slot="icon">${g3(H,e.value)}</span>
            ${e.label}
          </ha-dropdown-item>
        `)}
    </ha-dropdown>
  `},y3=Z`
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
`;var i7=6,a7=24,A7=H=>{let{room:C,shows:V,preview:L}=H,M=!L&&V("info")?C.origin:void 0;return a`
    <div class="head">
      <div class="says">
        ${V("name")?a`<div class="name">${C.name}</div>`:d}
        ${V("state")?a`<div class="state">${(L??C.current).name}</div>`:d}
        ${M?a`<div class="origin">
                <ha-icon .icon=${M.icon}></ha-icon>
                <span>${M.text}</span>
              </div>`:d}
      </div>
      ${L?d:f3(H)}
    </div>
  `},k3,b3,w3,d1,q2,Y2,n1=class extends(w3=W,b3=[R()],k3=[R()],w3){constructor(){super(...arguments);u(this,"layouts",o2);y(this,q2,v(d1,8,this)),v(d1,11,this);y(this,Y2,v(d1,12,this,360)),v(d1,15,this);u(this,"_resize",new ResizeObserver(([V])=>{let{width:L}=V.contentRect;L&&Math.abs(L-this._width)>1&&(this._width=L)}));u(this,"_clock");u(this,"_release")}static async getConfigElement(){return await e2(),document.createElement(D1)}static getStubConfig(V){return{device:V2(V)}}connectedCallback(){super.connectedCallback(),this._resize.observe(this),this._clock=window.setInterval(()=>this.requestUpdate(),5*6e4)}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect(),window.clearInterval(this._clock),this._release?.()}setConfig(V){if(super.setConfig(i2(V)),V.overlays!==void 0&&!Array.isArray(V.overlays))throw new Error('"overlays" must be a list of names')}getCardSize(){return 7}getGridOptions(){return{...super.getGridOptions(),min_rows:6}}renderContent(V){let L=this._drag,M={config:this._config,room:V,hass:this.hass,width:this._width,drag:L,preview:L&&V.pins.find(({id:t})=>t===L.moment),shows:t=>this.shows(t),text:(t,o)=>this.text(t,o),setEnd:({moment:t,minutes:o})=>{this._call(Q,"set_overlay",{overlay:V.chosen.id,...t?{until_moment:t}:{duration:{minutes:o??0}}},V)},setOverlay:t=>this._setOverlay(t),clearOverlay:()=>this._call(Q,"clear_overlay",{},V),grab:t=>this._grab(t,V)},r=a3(M.preview??V.current),e=l({"--_high":r.high,"--_low":r.low,"--_near":r.near,"--_ink":r.ink});return a`
      <div class="backdrop" style=${e}></div>
      ${this.renderTapArea(V)}
      <div class="content" style=${e}>
        ${A7(M)} ${l3(M,r)} ${e3(M)}
      </div>
    `}_grab(V,L){if(this._release||L.unavailable||!L.pins.length||V.button)return;let M=V.currentTarget,r=M.parentElement.getBoundingClientRect(),{places:e}=a2(this._width),t=L.pins.map(({id:p})=>p),o=V.clientX,A=0;M.setPointerCapture(V.pointerId),j(this,"slider-interaction-start",void 0);let n=new AbortController,i=V.composedPath(),x=i.slice(i.indexOf(this));this._release=()=>{n.abort(),this._release=void 0,this._drag=void 0;let p=x.find(({isConnected:P})=>P);p&&j(p,"slider-interaction-stop",void 0)};let m=({clientX:p,pointerId:P})=>{if(P!==V.pointerId||(A=Math.max(A,Math.abs(p-o)),A<i7))return;let h=(p-r.left)/r.width*100,U=Math.min(e.night,Math.max(e.dawn,h)),g=p3(t,e,U);this._drag&&this._drag.moment!==g&&j(this,"haptic","selection"),this._drag={x:U,moment:g}},S=({type:p,pointerId:P})=>{if(P!==V.pointerId)return;let h=this._drag?.moment;this._release?.(),p==="pointerup"&&(h?(h!==L.current.id||A>=a7)&&this._setOverlay(h):this.interactive&&this.handleAction(new CustomEvent("action",{detail:{action:"tap"}})))},{signal:b}=n;M.addEventListener("pointermove",m,{signal:b}),M.addEventListener("pointerup",S,{signal:b}),M.addEventListener("pointercancel",S,{signal:b})}_setOverlay(V){let L=u1(this.hass,this._config);!L||V===L.chosen?.id||this._call("select","select_option",{option:V},L)}_call(V,L,M,{entities:r}){r.overlay&&(j(this,"haptic","light"),this.hass.callService(V,L,M,{entity_id:r.overlay}).catch(()=>{}))}};d1=J(w3),q2=new WeakMap,Y2=new WeakMap,f(d1,4,"_drag",b3,n1,q2),f(d1,4,"_width",k3,n1,Y2),G(d1,n1),u(n1,"styles",[t2,Z`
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
    `,y3,x3,t3]);customElements.get(A1)||customElements.define(A1,n1);var S1="room-state-history-card",$1=`${S1}-editor`,A2=["day","week"],d2={bar:{name:!0,navigation:!0,moments:!0,overlays:!0,light:!0,sensors:!0,times:!0,legend:!0,axis:!0},background:{name:!0,navigation:!0,overlays:!0,sensors:!0,times:!0,levels:!0,legend:!0,axis:!0},log:{name:!0,navigation:!0,moments:!0,overlays:!0,light:!0,axis:!0}},L1=7;var Y=(H,C,V,L,M,r=2.5)=>`<rect x="${H}" y="${C}" width="${V}" height="${L}" rx="${r}" fill="INK" opacity="${M}"/>`,d7=(H,C,V,L)=>`<circle cx="${H}" cy="${C}" r="${V}" fill="INK" opacity="${L}"/>`,B3=H=>`<path d="${H}" stroke="INK" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="${.32}"/>`,n7={bar:Y(8,9,20,9,.32)+Y(30,9,38,9,.12)+Y(70,9,16,9,.32)+B3("M9 50H26L34 32L44 28L54 27L64 33L70 50H86"),background:Y(8,8,20,44,.32,3)+Y(30,8,38,44,.12,3)+Y(70,8,16,44,.32,3)+B3("M9 46H26L34 28L44 23L54 22L64 28L70 46H86"),log:[0,1,2].map(H=>d7(14,14+H*16,5,.32)+Y(24,10+H*16,24,3.5,.32,1.5)+Y(24,16+H*16,34,3,.12,1.5)+Y(74,12+H*16,12,3.5,.32,1.5)).join("")},P3=(H,C)=>{let[V,L,M]=C?["#1C1C1C","white",.24]:["white","black",.12];return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="94" height="60" viewBox="0 0 94 60" fill="none"><rect width="94" height="60" rx="8" fill="${V}"/><rect x="0.5" y="0.5" width="93" height="59" rx="7.5" stroke="${L}" stroke-opacity="${M}"/>${n7[H].replaceAll("INK",L)}</svg>`)}`},T3=H=>({src:P3(H,!1),src_dark:P3(H,!0)});var M1={control:o2,history:d2},E3=H=>Object.keys(M1[H]).length>1;var D3={control:{appearance:"card"},history:{appearance:"card",range:"day"}},p7=(H,C)=>R1(H,C).filter(V=>C2(H,C,V)),_3=(H,C,V)=>{let L=M1[C];return{...D3[C],...V,...E3(C)?{layout:K(L,V)}:{},displayed_elements:p7(L,V),entity:F(H,V.device).state}},m7=H=>H==null||H===""||Array.isArray(H)&&!H.length,R3=["type","layout","device","name"],$3=(H,C,V)=>{let L=M1[H],{displayed_elements:M,...r}=V;delete r.entity;for(let[t,o]of Object.entries(D3[H]))r[t]===o&&delete r[t];if(K(L,r)===K(L,C))for(let t of R1(L,r)){let o=M.includes(t);o===_2(L,r,t)?delete r[`show_${t}`]:r[`show_${t}`]=o}let e=Object.keys(r).filter(t=>!m7(r[t]));return Object.fromEntries([...R3.filter(t=>e.includes(t)),...e.filter(t=>!R3.includes(t))].map(t=>[t,r[t]]))},l7=H=>({src:`/static/images/form/${H}.svg`,src_dark:`/static/images/form/${H}_dark.svg`}),x7={card:"markdown_card",plain:"markdown_text_only"},X2=(H,C)=>({name:H,selector:{ui_action:{default_action:C}},context:{entity_id:"entity"}}),N3=(H,C,V)=>{let L=t=>k(H,t),M=M1[C],r=(t,o)=>({name:t,required:!0,selector:{button_toggle:{options:o.map(A=>({value:A,label:L(`editor.${t}.${A}`)}))}}}),e=C==="control"?[{name:"overlays",selector:{select:{multiple:!0,reorder:!0,mode:"dropdown",options:(u1(H,V)?.overlays??[]).map(({id:t,name:o})=>({value:t,label:o}))}}}]:K(M,V)==="bar"?[r("range",A2)]:[];return[{name:"device",required:!0,selector:{device:{filter:{integration:Q}}}},...E3(C)?[{name:"layout",required:!0,selector:{select:{mode:"box",box_max_columns:3,options:Object.keys(M).map(t=>({value:t,label:L(`editor.layout.${t}`),image:T3(t)}))}}}]:[],...e,{name:"content",type:"expandable",flatten:!0,iconPath:S3,schema:[{name:"name",selector:{entity_name:{default_name:{type:"device"}}},context:{entity:"entity"}},{name:"displayed_elements",selector:{select:{mode:"list",multiple:!0,options:R1(M,V).map(t=>({value:t,label:L(`editor.element.${t}`)}))}}}]},{name:"style",type:"expandable",flatten:!0,iconPath:c3,schema:[{name:"color",selector:{ui_color:{default_color:"primary"}}},{name:"appearance",required:!0,selector:{select:{mode:"box",options:D2.map(t=>({value:t,label:L(`editor.appearance.${t}`),image:l7(x7[t])}))}}}]},{name:"interactions",type:"expandable",flatten:!0,iconPath:Z3,schema:[X2("tap_action","more-info"),{name:"",type:"optional_actions",flatten:!0,schema:[X2("hold_action","none"),X2("double_tap_action","none")]}]}]},F3={name:"generic.name",content:"generic.content",interactions:"generic.interactions",tap_action:"generic.tap_action",hold_action:"generic.hold_action",double_tap_action:"generic.double_tap_action"},W3=(H,C,V)=>{if(!V)return"";if(V in F3)return H.localize(`ui.panel.lovelace.editor.card.${F3[V]}`);let L=V==="color"?`${C}_color`:V;return k(H,`editor.${L}`)},v7=["overlays"],I3=(H,C)=>v7.includes(C)?k(H,`editor.${C}_helper`):void 0;var U3,G3,z3,p1,J2,C5,r1=class extends(z3=_,G3=[a1({attribute:!1})],U3=[R()],z3){constructor(){super(...arguments);y(this,J2,v(p1,8,this)),v(p1,11,this);y(this,C5,v(p1,12,this)),v(p1,15,this);u(this,"_schema");u(this,"_label",({name:V})=>W3(this.hass,this.kind,V));u(this,"_helper",({name:V})=>I3(this.hass,V))}setConfig(V){H2(V,M1[this.kind]),this._config=V}render(){return!this.hass||!this._config?d:a`
      <ha-form
        .hass=${this.hass}
        .data=${_3(this.hass,this.kind,this._config)}
        .schema=${this._getSchema(this.hass,this._config)}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_getSchema(V,L){let{overlay:M}=F(V,L.device),r=JSON.stringify([V.language,L.device,L.layout,$(V,M)?.attributes.options]);return this._schema?.key!==r&&(this._schema={key:r,value:N3(V,this.kind,L)}),this._schema.value}_valueChanged(V){V.stopPropagation(),this._config&&j(this,"config-changed",{config:$3(this.kind,this._config,V.detail.value)})}};p1=J(z3),J2=new WeakMap,C5=new WeakMap,f(p1,4,"hass",G3,r1,J2),f(p1,4,"_config",U3,r1,C5),G(p1,r1),u(r1,"styles",Z`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
  `);var H5=class extends r1{kind="control";setConfig(C){super.setConfig(i2(C))}},V5=class extends r1{kind="history"};customElements.get(D1)||customElements.define(D1,H5);customElements.get($1)||customElements.define($1,V5);var Q3=(H,C)=>{let V={...H};for(let[L,M]of Object.entries(C)){let r=V[L]??[],e=r.at(-1)?.lu??-1/0;V[L]=[...r,...M.filter(({lu:t})=>t>e)]}return V},L5=(H=[],C,V=()=>!0)=>{let L=[],M,r=!1;return H.forEach((e,t)=>{let o=e.lu*1e3;if(e.s==="unavailable"||e.s==="unknown"){M&&!r&&(M.end=o),r=!0;return}let A=M;if(A&&A.id===e.s&&V(e)&&A.attributes.source===(e.a?.source??void 0)&&(!r||o-A.end<=9e5)){r=!1;return}let n=r&&(!A||o-A.end>9e5);A&&!n&&(A.end=o),r=!1,M=void 0,V(e)&&(M={id:e.s,start:o,end:o,open:t===0||n,attributes:e.a??{}},L.push(M))}),M&&!r&&(M.end=C),L},M5=(H,{start:C,end:V})=>H.filter(L=>L.end>C&&L.start<V).map(L=>({...L,start:Math.max(C,L.start),end:Math.min(V,L.end),open:L.open||L.start<C})),K3=(H=[])=>H.map(({s:C,lu:V})=>{let L=C.trim()===""?NaN:Number(C);return{time:V*1e3,value:Number.isFinite(L)?L:null}}),j3=(H,C,V)=>{let L=0,M=H.length;for(;L<M;){let r=L+M>>1;V(H[r])<=C?L=r+1:M=r}return H[L-1]},N1=(H,C)=>j3(H,C,V=>V.time)?.value??null,r5=(H,C)=>H.find(({start:V,end:L})=>C>=V&&C<L),W1=(H,{start:C,end:V},L=288)=>{let M=(V-C)/L,r=[],e=N1(H,C);e!==null&&r.push({time:C,value:e});let t=-1;for(let A of H){if(A.time<=C||A.time>V)continue;let n=Math.floor((A.time-C)/M),i=r.at(-1);i&&i.value!==null&&A.time-i.time>3*M&&(r.push({time:A.time-M,value:i.value}),t=-1);let x=r.at(-1);n===t&&x&&A.value!==null&&x.value!==null?r[r.length-1]=A:r.push(A),t=n}let o=r.at(-1);return o&&o.value!==null&&o.time<V&&r.push({time:V,value:o.value}),r},q3=(H,{reason:C,light:V,levels:L})=>H.filter(({open:M})=>!M).map(({id:M,start:r,attributes:e})=>{let t=r+2e3,o=j3(C,t,({lu:i})=>i*1e3)?.s,A=e.corrected===!0,n=!A&&(o?.endsWith("_light")??!1);return{id:M,time:r,corrected:A,reason:o,level:n?N1(L[M]??[],t)??void 0:void 0,light:N1(V,t),rising:M==="dawn"||M==="day"}}),e5=(H,C)=>{let V=H.filter(L=>L.id===C&&!L.open);return(C==="dawn"||C==="day"?V[0]:V.at(-1))?.start},Y3=H=>{if(!H.length)return;let C=[...H].sort((L,M)=>L-M),V=C.length/2;return{earliest:C[0],median:(C[Math.floor(V-.5)]+C[Math.floor(V)])/2,latest:C.at(-1)}};var B=(H,{start:C,end:V})=>(H-C)/(V-C),c=H=>`${(H*100).toFixed(3)}%`,n2=(H,C)=>({left:c(B(H.start,C)),width:c(B(H.end,C)-B(H.start,C))});var s7=1,t5=H=>{let C=Math.max(100,...H.map(L=>L??0)),V=Math.ceil(Math.log10(C)-1e-9);return{top:10**V,ticks:Array.from({length:V+1},(L,M)=>10**M),y:L=>1-Math.log10(Math.max(s7,L))/V}},l2=({light:H,shows:C})=>t5([...H.daylight.map(({value:V})=>V),...C("sensors")?H.sensors.flat().map(({value:V})=>V):[],...H.changes.map(({level:V})=>V??null)]),J3=1e3,p2=200,m2=(H,C,V)=>{let L="",M="M";for(let{time:r,value:e}of H){if(e===null){M="M";continue}let t=B(r,C)*J3;L+=`${M}${t.toFixed(1)} ${(V.y(e)*p2).toFixed(1)}`,M="L"}return L},o5=H=>H.split("M").filter(Boolean).map(C=>{let V=C.split("L"),L=V[0].split(" ")[0],M=V.at(-1).split(" ")[0];return`M${L} ${p2}L${V.join("L")}L${M} ${p2}Z`}).join(""),x2=(H,C,V,L)=>{let M={start:C.start,end:C.until},r=m2(W1(H.light.daylight,M),C,V);return a`
    <svg
      class="curves"
      role="img"
      aria-label=${L.label}
      viewBox=${`0 0 ${J3} ${p2}`}
      preserveAspectRatio="none"
    >
      <path class="area" d=${o5(r)}></path>
      ${L.sensors?H.light.sensors.map(e=>q1`<path
                class="line sensor"
                vector-effect="non-scaling-stroke"
                d=${m2(W1(e,M),C,V)}
              ></path>`):d}
      <path
        class="line daylight"
        vector-effect="non-scaling-stroke"
        d=${r}
      ></path>
    </svg>
  `},v2=(H,C)=>a`
  <div class="grid" aria-hidden="true">
    ${C.ticks.map(V=>a`
        <div
          class="grid-line"
          style=${l({top:c(C.y(V))})}
        >
          <span>${V.toLocaleString(H.hass.locale.language)}</span>
        </div>
      `)}
  </div>
`,m1=H=>H.shows("axis")?a`
        <div class="hours" aria-hidden="true">
          ${[0,6,12,18,24].map(C=>a`
              <span style=${l({left:c(C/24)})}>
                ${j5(H.hass,C%24)}
              </span>
            `)}
        </div>
      `:d,Z7=H=>H.length*6.5+12,u7=(H,C)=>`${H.describe(C.id).name}, ${H.time(C.start)} \u2013 ${H.time(C.end)}`,X=(H,C,V,L)=>{let M=L.width??H.width;return a`
    <div class=${`strip ${L.kind}`}>
      ${V.map(r=>{let{name:e,color:t}=H.describe(r.id),o=B(r.end,C)-B(r.start,C);return a`
          <div
            class="segment colored"
            data-option=${r.id}
            title=${u7(H,r)}
            style=${l({...w(t),...n2(r,C)})}
          >
            ${L.labels&&o*M>Z7(e)?a`<span>${e}</span>`:d}
          </div>
        `})}
    </div>
  `},s2=(H,C,V,L)=>{let M=C.light??C.level;return M===void 0?d:a`
    <div
      class="dot colored"
      data-option=${C.id}
      style=${l({...w(H.describe(C.id).color),left:c(B(C.time,V)),top:c(L.y(M))})}
    ></div>
  `},Z2=(H,C)=>{if(C.corrected)return H.text("card.corrected");if(C.level!==void 0)return H.lux(C.level);let V=H.hass.states[H.room.entities.reason??""];return V&&C.reason?H.hass.formatEntityState(V,C.reason):""},u2=(H,C)=>{let{cursor:V,day:L,light:M}=H;if(V===void 0||V<L.start||V>L.until)return d;let r=N1(M.daylight,V),e=r5(L.moments,V),t=r5(L.overlays,V),o=B(V,L),A=n=>{let{name:i,color:x}=H.describe(n.id);return a`
      <div class="tooltip-row colored" style=${l(w(x))}>
        <span class="bullet"></span>${i}
      </div>
    `};return a`
    <div class="crosshair" style=${l({left:c(o)})}></div>
    ${r===null?d:a`<div
            class="cursor-dot"
            style=${l({left:c(o),top:c(C.y(r))})}
          ></div>`}
    <div
      class=${`tooltip ${o>.5?"before":"after"}`}
      style=${l({left:c(o)})}
      role="status"
    >
      <div class="tooltip-time">${H.time(V)}</div>
      ${r===null?d:a`<div class="tooltip-value">${H.lux(r)}</div>`}
      ${e?A(e):d}
      ${t&&H.shows("overlays")?A(t):d}
    </div>
  `},X3=15*6e4,c2=H=>{let{day:C}=H,V=L=>Math.max(C.start,Math.min(C.until,L));return{move:L=>{let M=L.currentTarget.getBoundingClientRect(),r=(L.clientX-M.left)/M.width;H.setCursor(V(C.start+r*(C.end-C.start)))},leave:()=>H.setCursor(void 0),key:L=>{let M={ArrowLeft:-X3,ArrowRight:X3}[L.key];L.key==="Escape"&&H.setCursor(void 0),M&&(L.preventDefault(),H.setCursor(V((H.cursor??C.until)+M)))}}},S2=H=>{if(!H.shows("legend"))return d;let C=H.shows("sensors")&&H.light.sensors.length>0;return a`
    <div class="legend">
      <span><i class="key daylight"></i>${H.text("card.daylight")}</span>
      ${C?a`<span
              ><i class="key sensor"></i>${H.text("card.sensors")}</span
            >`:d}
    </div>
  `},C0=Z`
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
`;var c7=H=>{let{day:C,range:V,hass:L,text:M}=H;return V==="week"?M("card.last_days",{days:String(L1)}):C.offset===0?M("card.today"):C.offset===1?M("card.yesterday"):new Intl.DateTimeFormat(L.locale.language,{weekday:"long",day:"numeric",month:"long",timeZone:q(L)}).format(C.start)},S7=H=>{let C=H.range==="week"?"week":H.day.offset===0?"day":void 0;return a`
    <ha-control-select
      class="ranges"
      .label=${H.text("card.range")}
      .value=${C}
      .options=${[{value:"day",label:H.text("card.today")},{value:"week",label:H.text("card.days",{days:String(L1)})}]}
      @value-changed=${V=>{V.stopPropagation(),V.detail.value&&H.setRange(V.detail.value)}}
    ></ha-control-select>
  `},h7=H=>{let{offset:C}=H.day,V=(L,M,r)=>a`
    <ha-icon-button
      .label=${L}
      .path=${M}
      .disabled=${r<0||r>=L1}
      @click=${()=>H.setDay(r)}
    ></ha-icon-button>
  `;return a`
    <div class="days-nav">
      ${V(H.text("card.previous_day"),v3,C+1)}
      ${V(H.text("card.next_day"),s3,C-1)}
    </div>
  `},h1=(H,C)=>{let V=H.shows("name"),L=H.shows("navigation");return!V&&!L?d:a`
    <div class="header">
      <div class="heading">
        ${V?a`<div class="name">${H.room.name}</div>`:d}
        <div class="day">${c7(H)}</div>
      </div>
      ${L?C==="ranges"?S7(H):h7(H):d}
    </div>
  `},H0=Z`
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
`;var i5=30,O7=3,g7=(H,C)=>{let V=[];return H.flatMap(({change:L,name:M,time:r,at:e})=>{let t=(M.length+r.length)*7+28,o=Math.max(4,Math.min(C-t-4,e*C-(e<.5?14:t-14))),A=V.findIndex(n=>n+4<=o);return A<0&&(A=V.length),A>=O7?[]:(V[A]=o+t,[{change:L,row:A,name:M,time:r,left:o}])})},f7=(H,C,V)=>{if(C.level===void 0)return d;let L=B(C.time,H.day);return a`
    <div
      class=${`level ${L<.5?"after":"before"}`}
      data-option=${C.id}
      style=${l({left:c(L),top:c(V.y(C.light??C.level))})}
    >
      ${H.lux(C.level)}
    </div>
  `},V0=H=>{let{day:C,light:V,shows:L,text:M}=H,r=l2(H),e=c2(H),t=Math.max(200,H.width-32),o=L("times")?g7(V.changes.map(i=>({change:i,name:H.describe(i.id).name,time:H.time(i.time),at:B(i.time,C)})),t):[],A=Math.max(0,...o.map(({row:i})=>i+1)),n=L("overlays")&&C.overlays.length>0;return a`
    <div class="content">
      ${h1(H,"days")}
      <div
        class="scene"
        style=${l({"--_top":`${A*i5+12}px`})}
      >
        <div class="zones">
          ${C.moments.map(i=>a`
              <div
                class="zone colored"
                data-option=${i.id}
                style=${l({...w(H.describe(i.id).color),...n2(i,C)})}
              ></div>
            `)}
        </div>
        ${o.map(({change:i,row:x})=>a`
            <div
              class="stem"
              style=${l({left:c(B(i.time,C)),top:`${x*i5+20}px`})}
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
          ${x2(H,C,r,{sensors:L("sensors"),label:M("card.daylight")})}
          ${V.changes.map(i=>s2(H,i,C,r))}
          ${L("levels")?V.changes.map(i=>f7(H,i,r)):d}
          ${u2(H,r)}
        </div>
        ${o.map(({change:i,row:x,name:m,time:S,left:b})=>a`
            <div
              class="tag colored"
              data-option=${i.id}
              style=${l({...w(H.describe(i.id).color),left:`${b}px`,top:`${x*i5+6}px`})}
            >
              <b>${m}</b> ${S}
            </div>
          `)}
        ${n?X(H,C,C.overlays,{kind:"overlays",labels:!0,width:t}):d}
      </div>
      ${m1(H)} ${S2(H)}
    </div>
  `},L0=Z`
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
`;var M0="\u2013",y7=H=>H.room.moments.map(({id:C})=>{let V=e5(H.day.moments,C),L=H.light.changes.find(({time:M})=>M===V);return{id:C,time:V===void 0?M0:H.time(V),note:L?Z2(H,L):""}}),k7=H=>H.room.moments.map(({id:C})=>{let V=Y3(H.week.flatMap(r=>{let e=e5(r.moments,C);return e===void 0?[]:[e-r.start]})),L=H.week.at(-1).start,M=r=>H.time(L+r);return{id:C,time:V?M(V.median):M0,note:V?`${M(V.earliest)} \u2013 ${M(V.latest)}`:""}}),r0=(H,C)=>a`
  <div class="times">
    ${C.map(({id:V,time:L,note:M})=>{let{name:r,color:e}=H.describe(V);return a`
        <div
          class="time colored"
          data-option=${V}
          style=${l(w(e))}
        >
          <span class="label"><span class="bullet"></span>${r}</span>
          <span class="value">${L}</span>
          <span class="note">${M}</span>
        </div>
      `})}
  </div>
`,b7=H=>{let{day:C,light:V,shows:L,text:M}=H,r=l2(H),e=c2(H),t=H.width-64;return a`
    <div class="tracks">
      ${L("moments")?X(H,C,C.moments,{kind:"moments",labels:!0,width:t}):d}
      ${L("overlays")&&C.overlays.length?X(H,C,C.overlays,{kind:"overlays",labels:!0,width:t}):d}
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
                ${L("axis")?v2(H,r):d}
                ${V.changes.map(o=>{let A=o.light??o.level;return a`
                    <div
                      class="drop colored"
                      data-option=${o.id}
                      style=${l({...w(H.describe(o.id).color),left:c(B(o.time,C)),top:c(A===void 0?0:r.y(A))})}
                    ></div>
                  `})}
                ${x2(H,C,r,{sensors:L("sensors"),label:M("card.daylight")})}
                ${V.changes.map(o=>s2(H,o,C,r))}
                ${u2(H,r)}
              </div>
            `:d}
      ${m1(H)}
    </div>
    ${L("light")?S2(H):d}
    ${L("times")?r0(H,y7(H)):d}
  `},w7=H=>{let{hass:C,week:V,shows:L,text:M}=H,r=new Intl.DateTimeFormat(C.locale.language,{weekday:"short",timeZone:q(C)});return a`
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
              ${X(H,e,e.moments,{kind:"moments"})}
              ${L("overlays")&&e.overlays.length?X(H,e,e.overlays,{kind:"overlays"}):d}
            </span>
          </button>
        `)}
      <div class="week-axis">${m1(H)}</div>
    </div>
    ${L("times")?a`<div class="usual">
            <div class="caption">${M("card.usual")}</div>
            ${r0(H,k7(H))}
          </div>`:d}
  `},e0=H=>a`
  <div class="content">
    ${h1(H,"ranges")}
    ${H.range==="week"?w7(H):b7(H)}
  </div>
`,t0=Z`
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
`;var a5=36e5,B7=(H,C)=>{if(C.corrected||C.level===void 0)return Z2(H,C);let V=`card.${C.reason}_${C.rising?"up":"down"}`;return H.text(V,{level:H.lux(C.level)})},o0=(H,C,V)=>{let L={start:C.time-a5,end:C.time+a5,until:Math.min(C.time+a5,H.day.until)},M=W1(H.light.daylight,{start:L.start,end:L.until},120);if(!M.some(({value:o})=>o!==null))return d;let r=t5([...M.map(({value:o})=>o),C.level??null]),e=m2(M,L,r),t=C.light??C.level??null;return a`
    <div
      class=${V?"crossing":"crossing small"}
      aria-hidden=${V?d:"true"}
    >
      ${V&&H.shows("axis")?v2(H,r):d}
      <svg
        class="curves"
        role="img"
        aria-label=${H.text("card.daylight")}
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
      >
        <path class="area" d=${o5(e)}></path>
        <path
          class="line daylight"
          vector-effect="non-scaling-stroke"
          d=${e}
        ></path>
      </svg>
      ${C.level===void 0?d:a`<div
              class="threshold"
              style=${l({top:c(r.y(C.level))})}
            >
              ${V?a`<span class=${C.rising?"at-start":"at-end"}>
                      ${H.text("card.level",{level:H.lux(C.level)})}
                    </span>`:d}
            </div>`}
      ${t===null?d:a`<div
              class="dot"
              style=${l({left:"50%",top:c(r.y(t))})}
            ></div>`}
    </div>
    ${V&&H.shows("axis")?a`<div class="crossing-axis" aria-hidden="true">
            <span>${H.time(L.start)}</span>
            <span>${H.time(C.time)}</span>
            <span>${H.time(L.end)}</span>
          </div>`:d}
  `},P7=(H,C)=>{let V=H.describe(C.id),L=H.shows("light")&&C.light!==null,M=L&&H.open===C.time,r=a`
    ${i0(H,V)}
    <span class="texts">
      <span class="primary">${V.name}</span>
      <span class="secondary">${B7(H,C)}</span>
    </span>
    ${L&&!M?o0(H,C,!1):d}
    <span class="at">${H.time(C.time)}</span>
  `;return a`
    <li
      class="entry colored"
      data-option=${C.id}
      style=${l(w(V.color))}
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
                      ${o0(H,C,!0)}
                    </div>`:d}
            `:a`<div class="row">${r}</div>`}
    </li>
  `},i0=(H,C)=>a`<span class="bubble">${I(C,H.room)}</span>`,T7=(H,C)=>{let{day:V,text:L,time:M}=H,r=H.describe(C.id),e=C.end>=V.until,t=C.attributes.source==="home"&&!H.isHome;return a`
    <li
      class="entry overlay colored"
      data-option=${C.id}
      style=${l(w(r.color))}
    >
      <div class="row">
        ${i0(H,r)}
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
  `},a0=H=>{let{day:C,light:V,shows:L,text:M}=H,r=[...V.changes.map(e=>({time:e.time,row:()=>P7(H,e)})),...L("overlays")?C.overlays.map(e=>({time:e.start,row:()=>T7(H,e)})):[]].sort((e,t)=>t.time-e.time);return a`
    <div class="content">
      <div class="top">
        ${h1(H,"days")}
        ${L("moments")?a`<div>
                ${X(H,C,C.moments,{kind:"moments"})}
                ${m1(H)}
              </div>`:d}
      </div>
      ${r.length?a`<ul class="entries">
              ${r.map(({row:e})=>e())}
            </ul>`:H.loading?d:a`<div class="empty">${M("card.no_changes")}</div>`}
    </div>
  `},A0=Z`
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
`;var I1=class{histories={};loading=!0;failed=!1;_key="";_connection;_stop;_changed;constructor(C){this._changed=C}update(C,V){let{entityIds:L,start:M,end:r,attributes:e}=V,t=JSON.stringify([L,M,r,e]);if(t===this._key&&this._connection===C.connection||(this.stop(),this._key=t,this._connection=C.connection,this.histories={},this.failed=!1,this.loading=L.length>0,!L.length))return;let o=!1,A=C.connection.subscribeMessage(({states:n})=>{o||(this.histories=Q3(this.histories,n),this.loading=!1,this._changed())},{type:"history/stream",entity_ids:L,start_time:M.toISOString(),...r?{end_time:r.toISOString()}:{},minimal_response:!e,no_attributes:!e,significant_changes_only:!1});this._stop=()=>{o=!0,A.then(n=>n()).catch(()=>{})},A.catch(()=>{o||(this.failed=!0,this.loading=!1,this._changed())})}stop(){this._stop?.(),this._stop=void 0,this._key=""}};var R7=(H,C,V)=>{let{year:L,month:M,day:r}=M2(H,V);return N2({year:L,month:M,day:r-C,hour:0,minute:0,second:0},V)},d0,n0,p0,m0,l0,x0,v0,O,A5,d5,n5,p5,m5,l5,E=class extends(v0=W,x0=[R()],l0=[R()],m0=[R()],p0=[R()],n0=[R()],d0=[R()],v0){constructor(){super(...arguments);u(this,"layouts",d2);y(this,A5,v(O,8,this,0)),v(O,11,this);y(this,d5,v(O,12,this,"day")),v(O,15,this);y(this,n5,v(O,16,this,0)),v(O,19,this);y(this,p5,v(O,20,this)),v(O,23,this);y(this,m5,v(O,24,this)),v(O,27,this);y(this,l5,v(O,28,this,400)),v(O,31,this);u(this,"_changed",()=>{this._revision+=1});u(this,"_states",new I1(this._changed));u(this,"_light",new I1(this._changed));u(this,"_resize",new ResizeObserver(([V])=>{let L=Math.round(V.contentRect.width);L&&(this._width=L)}));u(this,"_clock")}static async getConfigElement(){return await e2(),document.createElement($1)}static getStubConfig(V){return{layout:"bar",device:V2(V)}}setConfig(V){super.setConfig(V),J1(V,"range",A2),this._range=V.range??"day",this._offset=0}getCardSize(){return 6}connectedCallback(){super.connectedCallback(),this._resize.observe(this),this._clock=setInterval(this._changed,6e4),this._changed()}disconnectedCallback(){super.disconnectedCallback(),this._resize.disconnect(),clearInterval(this._clock),this._states.stop(),this._light.stop()}get _isBar(){return this.layoutName==="bar"}_dayStart(V){let L=q(this.hass);return R7(q5(new Date,L),V,L)}willUpdate(V){super.willUpdate(V);let{hass:L,_config:M}=this;if(!L||!M||!this.isConnected)return;let r=F(L,M.device),e=o=>o.filter(A=>A!==void 0&&A in L.states),t=!this._isBar;this._states.update(L,{entityIds:e([r.state,r.moment]),start:this._dayStart(t?this._offset:L1-1),end:t&&this._offset?this._dayStart(this._offset-1):void 0,attributes:!0}),this._light.update(L,{entityIds:e([r.daylight,r.reason,...Z1.map(o=>r[o]),...this._sensors(L,r.daylight)]),start:this._dayStart(this._offset),end:this._offset?this._dayStart(this._offset-1):void 0,attributes:!1})}_sensors(V,L){let M=$(V,L)?.attributes.sensors;return this.shows("sensors")&&Array.isArray(M)?M:[]}_day(V,L,M,r){let e=this._dayStart(V).getTime(),t=this._dayStart(V-1).getTime(),o={start:e,end:t};return{...o,offset:V,until:Math.min(t,L),moments:M5(M,o),overlays:M5(r,o)}}_readLight(V,L){let{histories:M}=this._light,r=t=>K3(M[t??""]),e=r(V.entities.daylight);return{daylight:e,sensors:this._sensors(this.hass,V.entities.daylight).map(r),changes:q3(L.moments,{reason:M[V.entities.reason??""]??[],light:e,levels:Object.fromEntries(Z1.map(t=>[t,r(V.entities[t])]))})}}_view(V){let L=this.hass,{histories:M}=this._states,r=Date.now(),e=L5(M[V.entities.moment??""],r),t=L5(M[V.entities.state??""],r,({a:n})=>n?.source!==void 0&&n.source!=="moment"),o=this._day(this._offset,r,e,t),A=new Intl.NumberFormat(L.locale.language,{maximumFractionDigits:1});return{hass:L,config:this._config,room:V,describe:I2(L,V.entities),isHome:$2(L,this._config.device),day:o,light:this._readLight(V,o),week:this._isBar?Array.from({length:L1},(n,i)=>this._day(L1-1-i,r,e,t)):[],range:this._isBar?this._range:"day",width:this._width,cursor:this._cursor,open:this._open,loading:this._states.loading,failed:this._states.failed,shows:n=>this.shows(n),text:(n,i)=>this.text(n,i),time:n=>F1(L,new Date(n)),lux:n=>`${A.format(n>=100?Math.round(n):n)} lx`,setCursor:n=>{this._cursor=n},setOpen:n=>{this._open=n},setRange:n=>{this._range=n,this._offset=0,this._cursor=void 0},setDay:n=>{this._range="day",this._offset=n,this._cursor=void 0,this._open=void 0}}}renderContent(V){let L=this._view(V),M={bar:e0,background:V0,log:a0};return a`
      ${this.renderTapArea(V)}
      ${L.failed?a`<ha-alert alert-type="warning">
              ${this.text("card.no_history")}
            </ha-alert>`:M[this.layoutName](L)}
    `}};O=J(v0),A5=new WeakMap,d5=new WeakMap,n5=new WeakMap,p5=new WeakMap,m5=new WeakMap,l5=new WeakMap,f(O,4,"_revision",x0,E,A5),f(O,4,"_range",l0,E,d5),f(O,4,"_offset",m0,E,n5),f(O,4,"_cursor",p0,E,p5),f(O,4,"_open",n0,E,m5),f(O,4,"_width",d0,E,l5),G(O,E),u(E,"styles",[t2,H0,C0,t0,L0,A0]);customElements.get(S1)||customElements.define(S1,E);var F7=[[A1,"control"],[S1,"history"]];window.customCards=window.customCards??[];for(let[H,C]of F7)window.customCards.some(V=>V.type===H)||window.customCards.push({type:H,get name(){return k(void 0,`${C}.name`)},get description(){return k(void 0,`${C}.description`)},preview:!0,documentationURL:"https://github.com/Cheerpipe/ha-room-state/blob/main/docs/cards.md",getEntitySuggestion:(V,L)=>{let M=W5(V,L);if(!M)return null;let r=Object.keys(M1[C]);return r.length<2?{label:k(V,`${C}.name`),config:{type:`custom:${H}`,device:M}}:r.map(e=>({label:k(V,`editor.layout.${e}`),config:{type:`custom:${H}`,layout:e,device:M}}))}});window.loadCardHelpers?.();console.info("%c room-state-cards %c 0.0.13 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;");
