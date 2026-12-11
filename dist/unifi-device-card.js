function t(t,e,i,s){var n,o=arguments.length,r=o<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(n=t[a])&&(r=(o<3?n(r):o>3?n(e,i,r):n(e,i))||r);return o>3&&r&&Object.defineProperty(e,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),n=new WeakMap;let o=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(e,t))}return t}toString(){return this.cssText}};const r=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:a,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,_=u.trustedTypes,f=_?_.emptyScript:"",m=u.reactiveElementPolyfillSupport,g=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},w=(t,e)=>!a(t,e),$={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:w};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let y=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&c(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);n?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),n=e.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=s;const o=n.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const o=this.constructor;if(!1===s&&(n=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??w)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};y.elementStyles=[],y.shadowRootOptions={mode:"open"},y[g("elementProperties")]=new Map,y[g("finalized")]=new Map,m?.({ReactiveElement:y}),(u.reactiveElementVersions??=[]).push("2.1.2");const b=globalThis,A=t=>t,S=b.trustedTypes,E=S?S.createPolicy("lit-html",{createHTML:t=>t}):void 0,U="$lit$",x=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+x,P=`<${C}>`,k=document,N=()=>k.createComment(""),R=t=>null===t||"object"!=typeof t&&"function"!=typeof t,M=Array.isArray,O="[ \t\n\f\r]",D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,T=/-->/g,L=/>/g,H=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),z=/'/g,I=/"/g,j=/^(?:script|style|textarea|title)$/i,q=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),W=Symbol.for("lit-noChange"),F=Symbol.for("lit-nothing"),B=new WeakMap,G=k.createTreeWalker(k,129);function V(t,e){if(!M(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const Q=(t,e)=>{const i=t.length-1,s=[];let n,o=2===e?"<svg>":3===e?"<math>":"",r=D;for(let e=0;e<i;e++){const i=t[e];let a,c,l=-1,d=0;for(;d<i.length&&(r.lastIndex=d,c=r.exec(i),null!==c);)d=r.lastIndex,r===D?"!--"===c[1]?r=T:void 0!==c[1]?r=L:void 0!==c[2]?(j.test(c[2])&&(n=RegExp("</"+c[2],"g")),r=H):void 0!==c[3]&&(r=H):r===H?">"===c[0]?(r=n??D,l=-1):void 0===c[1]?l=-2:(l=r.lastIndex-c[2].length,a=c[1],r=void 0===c[3]?H:'"'===c[3]?I:z):r===I||r===z?r=H:r===T||r===L?r=D:(r=H,n=void 0);const h=r===H&&t[e+1].startsWith("/>")?" ":"";o+=r===D?i+P:l>=0?(s.push(a),i.slice(0,l)+U+i.slice(l)+x+h):i+x+(-2===l?e:h)}return[V(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class K{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,o=0;const r=t.length-1,a=this.parts,[c,l]=Q(t,e);if(this.el=K.createElement(c,i),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=G.nextNode())&&a.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(U)){const e=l[o++],i=s.getAttribute(t).split(x),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:r[2],strings:i,ctor:"."===r[1]?tt:"?"===r[1]?et:"@"===r[1]?it:Y}),s.removeAttribute(t)}else t.startsWith(x)&&(a.push({type:6,index:n}),s.removeAttribute(t));if(j.test(s.tagName)){const t=s.textContent.split(x),e=t.length-1;if(e>0){s.textContent=S?S.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],N()),G.nextNode(),a.push({type:2,index:++n});s.append(t[e],N())}}}else if(8===s.nodeType)if(s.data===C)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(x,t+1));)a.push({type:7,index:n}),t+=x.length-1}n++}}static createElement(t,e){const i=k.createElement("template");return i.innerHTML=t,i}}function X(t,e,i=t,s){if(e===W)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const o=R(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=X(t,n._$AS(t,e.values),n,s)),e}class J{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??k).importNode(e,!0);G.currentNode=s;let n=G.nextNode(),o=0,r=0,a=i[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new Z(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new st(n,this,t)),this._$AV.push(e),a=i[++r]}o!==a?.index&&(n=G.nextNode(),o++)}return G.currentNode=k,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Z{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=F,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=X(this,t,e),R(t)?t===F||null==t||""===t?(this._$AH!==F&&this._$AR(),this._$AH=F):t!==this._$AH&&t!==W&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>M(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==F&&R(this._$AH)?this._$AA.nextSibling.data=t:this.T(k.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(V(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new J(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=B.get(t.strings);return void 0===e&&B.set(t.strings,e=new K(t)),e}k(t){M(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new Z(this.O(N()),this.O(N()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=F,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=F}_$AI(t,e=this,i,s){const n=this.strings;let o=!1;if(void 0===n)t=X(this,t,e,0),o=!R(t)||t!==this._$AH&&t!==W,o&&(this._$AH=t);else{const s=t;let r,a;for(t=n[0],r=0;r<n.length-1;r++)a=X(this,s[i+r],e,r),a===W&&(a=this._$AH[r]),o||=!R(a)||a!==this._$AH[r],a===F?t=F:t!==F&&(t+=(a??"")+n[r+1]),this._$AH[r]=a}o&&!s&&this.j(t)}j(t){t===F?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Y{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===F?void 0:t}}class et extends Y{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==F)}}class it extends Y{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=X(this,t,e,0)??F)===W)return;const i=this._$AH,s=t===F&&i!==F||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==F&&(i===F||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){X(this,t)}}const nt=b.litHtmlPolyfillSupport;nt?.(K,Z),(b.litHtmlVersions??=[]).push("3.3.3");const ot=globalThis;class rt extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new Z(e.insertBefore(N(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}rt._$litElement$=!0,rt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:rt});const at=ot.litElementPolyfillSupport;at?.({LitElement:rt}),(ot.litElementVersions??=[]).push("4.2.2");const ct={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:w},lt=(t=ct,e,i)=>{const{kind:s,metadata:n}=i;let o=globalThis.litPropertyMetadata.get(n);if(void 0===o&&globalThis.litPropertyMetadata.set(n,o=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const n=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,n,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const n=this[s];e.call(this,i),this.requestUpdate(s,n,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function dt(t){return(e,i)=>"object"==typeof i?lt(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function ht(t){return dt({...t,state:!0,attribute:!1})}const pt=[[/^UniFiWLAN$/i,"wlan"],[/^(UDM|UDR|UDW)/i,"udm"],[/^(UCG|UXG|USG|UGW|EFG|UXBSDM)/i,"gateway"],[/^(USW|USL|USM|USF|USC|US[0-9]|USAGG|USXG|USPM|USPRP|USE|ECS)/i,"switch"],[/^(UA|UK|UHD|UFL|UBB|UDB|ULR|UMA|U[2-7])/i,"access_point"]];function ut(t,e){const i=function(t){if(!t)return;const e=t.replace(/[\s-]/g,"");return pt.find(([t])=>t.test(e))?.[1]}(t);return i||(e.qr_code?"wlan":e.latency.length?"gateway":e.led?"access_point":e.poe_power.length||e.poe_switches.length?"switch":"other")}const _t={udm:"mdi:router-network",gateway:"mdi:router-network",access_point:"mdi:access-point",switch:"mdi:switch",wlan:"mdi:wifi",other:"mdi:lan"},ft="unifi",mt=["cloudflare","google","microsoft"];function gt(t,e){return Object.values(t.entities??{}).filter(t=>null!=t.device_id&&e.has(t.device_id)&&(void 0===t.platform||t.platform===ft))}const vt=t=>t.split(".",1)[0];function wt(t,e,i={}){const s={poe_power:[],poe_switches:[],latency:[]};if(e){const i=function(t,e){return Object.values(t.devices??{}).filter(t=>t.via_device_id===e).map(t=>t.id)}(t,e),n=gt(t,new Set([e])),o=gt(t,new Set([e,...i]));for(const e of n){const i=e.entity_id,n=vt(i),o=e.translation_key,r=t.states[i]?.attributes.device_class;"sensor"===n?"device_state"===o?s.state??=i:"device_clients"===o||"wlan_clients"===o?s.clients??=i:"device_cpu_utilization"===o?s.cpu??=i:"device_memory_utilization"===o?s.memory??=i:"wan_latency"===o?s.latency.push(i):o||"uptime"!==r&&"timestamp"!==r&&!i.endsWith("_uptime")?o||"temperature"!==r||(s.temperature??=i):s.uptime??=i:"button"===n?o||"restart"!==r&&!i.endsWith("_restart")||(s.restart??=i):"light"===n?"led_control"===o&&(s.led??=i):"switch"===n?"wlan_control"===o&&(s.wlan_enabled??=i):"image"===n&&"wlan_qr_code"===o&&(s.qr_code??=i)}for(const t of o){const e=t.entity_id,i=vt(e);"sensor"===i&&"port_poe_power"===t.translation_key&&s.poe_power.push(e),"switch"===i&&"poe_port_control"===t.translation_key&&s.poe_switches.push(e)}s.poe_power.sort(yt),s.poe_switches.sort(yt),s.latency.sort($t)}return i.state&&(s.state=i.state),i.clients&&(s.clients=i.clients),i.uptime&&(s.uptime=i.uptime),i.restart&&(s.restart=i.restart),i.cpu&&(s.cpu=i.cpu),i.memory&&(s.memory=i.memory),i.led&&(s.led=i.led),i.qr_code&&(s.qr_code=i.qr_code),i.latency&&(s.latency=[i.latency]),s}function $t(t,e){const i=t=>{const e=/_wan(\d)_/.exec(t)?.[1]??"1",i=mt.findIndex(e=>t.includes(e));return 10*Number(e)+(-1===i?9:i)};return i(t)-i(e)||t.localeCompare(e)}function yt(t,e){return t.localeCompare(e,void 0,{numeric:!0})}function bt(t){const e=new Set;for(const i of Object.values(t.entities??{})){if(i.platform!==ft||!i.device_id)continue;const s=t.devices?.[i.device_id];s&&!s.via_device_id&&i.entity_id.startsWith("button.")&&i.entity_id.endsWith("_restart")&&e.add(i.device_id)}return[...e]}function At(t){if(void 0===t)return;const e=Number(t);return""===t.trim()||Number.isNaN(e)?void 0:e}function St(t,e,i=0){return new Intl.NumberFormat(e,{maximumFractionDigits:i}).format(t)}const Et={device_type:{udm:"UDM",gateway:"Gateway",access_point:"Access Point",switch:"Switch",wlan:"WLAN",other:"UniFi device"},state:{connected:"Connected",disconnected:"Disconnected",pending:"Pending",firmware_mismatch:"Firmware mismatch",upgrading:"Upgrading",provisioning:"Provisioning",heartbeat_missed:"Heartbeat missed",adopting:"Adopting",deleting:"Deleting",inform_error:"Inform error",adoption_failed:"Adoption failed",isolated:"Isolated",unavailable:"Unavailable",unknown:"Unknown"},clients_one:"{n} client",clients_other:"{n} clients",restart:"Restart",restart_confirm:"Really restart?",poe_one:"PoE ({n} port)",poe_other:"PoE ({n} ports)",latency:"Latency",cpu:"CPU",memory:"Memory",led:"LED",qr_code:"Show QR code",wlan_on:"Enabled",wlan_off:"Disabled",no_device:"Please select a UniFi device.",device_not_found:"UniFi device not found.",editor:{device_id:"UniFi device",name:"Name (optional)",icon:"Icon (optional)",device_type:"Device type (optional)",show_connection:"Show connection",show_uptime:"Show uptime",show_poe:"Show PoE",show_latency:"Show latency",show_system:"Show system",show_led:"Show LED switch",show_qr_code:"Show WLAN QR code",confirm_restart:"Confirm restart"}},Ut={de:{device_type:{udm:"UDM",gateway:"Gateway",access_point:"Access Point",switch:"Switch",wlan:"WLAN",other:"UniFi-Gerät"},state:{connected:"Verbunden",disconnected:"Getrennt",pending:"Ausstehend",firmware_mismatch:"Firmware-Konflikt",upgrading:"Wird aktualisiert",provisioning:"Wird provisioniert",heartbeat_missed:"Heartbeat verpasst",adopting:"Wird übernommen",deleting:"Wird gelöscht",inform_error:"Inform-Fehler",adoption_failed:"Übernahme fehlgeschlagen",isolated:"Isoliert",unavailable:"Nicht verfügbar",unknown:"Unbekannt"},clients_one:"{n} Client",clients_other:"{n} Clients",restart:"Restart",restart_confirm:"Wirklich neu starten?",poe_one:"PoE ({n} Port)",poe_other:"PoE ({n} Ports)",latency:"Latenz",cpu:"CPU",memory:"Speicher",led:"LED",qr_code:"QR-Code anzeigen",wlan_on:"Aktiviert",wlan_off:"Deaktiviert",no_device:"Bitte ein UniFi-Gerät auswählen.",device_not_found:"UniFi-Gerät nicht gefunden.",editor:{device_id:"UniFi-Gerät",name:"Name (optional)",icon:"Icon (optional)",device_type:"Gerätetyp (optional)",show_connection:"Verbindung anzeigen",show_uptime:"Uptime anzeigen",show_poe:"PoE anzeigen",show_latency:"Latenz anzeigen",show_system:"System anzeigen",show_led:"LED-Schalter anzeigen",show_qr_code:"WLAN-QR-Code anzeigen",confirm_restart:"Neustart bestätigen lassen"}},en:Et};function xt(t){const e=(t??"en").split("-")[0].toLowerCase();return Ut[e]??Et}function Ct(t,e,i){return(1===e?t.one:t.other).replace("{n}",i)}const Pt=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(i,t,s)})`
  :host {
    --udc-tile-size: 44px;
    --udc-tile-color: #1d6fe0;
    --udc-tile-color-2: #0a4fb8;
    --udc-ok-color: var(--success-color, #43a047);
    --udc-bad-color: var(--error-color, #db4437);
    --udc-warn-color: var(--warning-color, #ffa600);
  }

  ha-card {
    padding: 16px;
    height: 100%;
    box-sizing: border-box;
  }

  .header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
    cursor: pointer;
  }

  .tile {
    flex: none;
    width: var(--udc-tile-size);
    height: var(--udc-tile-size);
    border-radius: 10px;
    background: linear-gradient(160deg, var(--udc-tile-color), var(--udc-tile-color-2));
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    --mdc-icon-size: 26px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  }

  .tile.offline {
    filter: grayscale(1);
    opacity: 0.6;
  }

  .title {
    min-width: 0;
  }

  .name {
    font-weight: 600;
    font-size: 1.05em;
    line-height: 1.3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .subtitle {
    color: var(--secondary-text-color);
    line-height: 1.3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    column-gap: 24px;
    row-gap: 4px;
    padding: 4px 0;
    line-height: 1.5;
  }

  .row .item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--udc-bad-color);
  }

  .dot.connected {
    background: var(--udc-ok-color);
  }

  .dot.transition {
    background: var(--udc-warn-color);
  }

  .label {
    color: var(--secondary-text-color);
  }

  .value {
    font-variant-numeric: tabular-nums;
  }

  button.link {
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    color: var(--primary-text-color);
    text-decoration: underline;
    cursor: pointer;
  }

  button.link.confirm {
    color: var(--udc-bad-color);
  }

  button.link:disabled {
    color: var(--disabled-text-color);
    cursor: default;
  }

  .toggle-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-top: 8px;
  }

  button.toggle {
    position: relative;
    width: 40px;
    height: 22px;
    flex: none;
    border-radius: 11px;
    border: 1px solid var(--divider-color, #ccc);
    background: var(--secondary-background-color, #e0e0e0);
    padding: 0;
    cursor: pointer;
    transition: background 0.2s;
  }

  button.toggle::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--secondary-text-color, #666);
    transition: transform 0.2s, background 0.2s;
  }

  button.toggle[aria-checked="true"] {
    background: var(--primary-color, #03a9f4);
    border-color: var(--primary-color, #03a9f4);
  }

  button.toggle[aria-checked="true"]::after {
    transform: translateX(18px);
    background: #fff;
  }

  button.toggle:disabled {
    opacity: 0.5;
    cursor: default;
  }

  .warning {
    color: var(--secondary-text-color);
  }
`,kt="unifi-device-card",Nt=new Set(["pending","upgrading","provisioning","adopting","heartbeat_missed"]),Rt=["udm","gateway","access_point","switch","wlan","other"],Mt=t=>void 0!==t&&"unavailable"!==t&&"unknown"!==t;class Ot extends rt{constructor(){super(...arguments),this._now=Date.now(),this._confirmRestart=!1,this._restart=t=>{if(t.stopPropagation(),!this.hass||!this._config)return;const e=wt(this.hass,this._config.device_id,this._config.entities);if(e.restart){if(!1!==this._config.confirm_restart&&!this._confirmRestart)return this._confirmRestart=!0,void(this._confirmTimer=window.setTimeout(()=>this._confirmRestart=!1,4e3));window.clearTimeout(this._confirmTimer),this._confirmRestart=!1,this.hass.callService("button","press",{entity_id:e.restart})}},this._openDevice=()=>{this._config?.device_id&&(window.history.pushState(null,"",`/config/devices/device/${this._config.device_id}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})))}}setConfig(t){if(!t)throw new Error("Invalid configuration");if(t.device_type&&!Rt.includes(t.device_type))throw new Error(`device_type must be one of: ${Rt.join(", ")}`);this._config=t}getCardSize(){return 4}getGridOptions(){return{columns:6,min_columns:6,rows:"auto"}}static getStubConfig(t){return{device_id:bt(t)[0]??"",show_connection:!0,show_uptime:!0,show_poe:!0,show_latency:!0,show_system:!0,show_led:!0,show_qr_code:!0,confirm_restart:!0}}static getConfigForm(){const t=xt(document.documentElement.lang||navigator.language).editor;return{schema:[{name:"device_id",required:!0,selector:{device:{filter:{integration:"unifi"}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"device_type",selector:{select:{mode:"dropdown",options:Rt.map(t=>({value:t,label:xt(document.documentElement.lang).device_type[t]}))}}},{type:"grid",name:"",schema:["show_connection","show_uptime","show_poe","show_latency","show_system","show_led","show_qr_code","confirm_restart"].map(t=>({name:t,selector:{boolean:{}}}))}],computeLabel:e=>t[e.name]??e.name}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._now=Date.now(),15e3)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),window.clearTimeout(this._confirmTimer)}shouldUpdate(t){return 1!==t.size||!t.has("_now")||Boolean(this.hass&&this._config&&!1!==this._config.show_uptime)}get _lang(){return this.hass?.locale?.language??this.hass?.language??"en"}_state(t){return t?this.hass?.states[t]?.state:void 0}render(){if(!this._config||!this.hass)return F;const t=xt(this._lang),e=this._config;if(!e.device_id&&!e.entities)return q`<ha-card><div class="warning">${t.no_device}</div></ha-card>`;const i=e.device_id?this.hass.devices?.[e.device_id]:void 0;if(e.device_id&&!i)return q`<ha-card><div class="warning">${t.device_not_found}</div></ha-card>`;const s=wt(this.hass,e.device_id,e.entities),n=e.device_type??ut(i?.model,s),o=e.name??i?.name_by_user??i?.name??"UniFi",r=t.device_type[n],a=[i?.model,"wlan"===n&&i?.model?.includes(r)?void 0:r].filter(Boolean).join(", "),c=this._state(s.state),l=void 0!==s.state&&"connected"!==c||void 0===s.state&&void 0!==s.wlan_enabled&&"on"!==this._state(s.wlan_enabled);return q`
      <ha-card>
        <div class="header" @click=${this._openDevice}>
          <div class="tile ${l?"offline":""}">
            <ha-icon .icon=${e.icon??_t[n]}></ha-icon>
          </div>
          <div class="title">
            <div class="name">${o}</div>
            <div class="subtitle">${a}</div>
          </div>
        </div>
        ${!1!==e.show_connection?this._renderConnection(s,c):F}
        ${!1!==e.show_qr_code?this._renderQrCode(s):F}
        ${!1!==e.show_uptime?this._renderUptime(s,l):F}
        ${!1!==e.show_poe?this._renderPoe(s):F}
        ${!1!==e.show_latency?this._renderLatency(s):F}
        ${!1!==e.show_system?this._renderSystem(s):F}
        ${!1!==e.show_led?this._renderLed(s):F}
      </ha-card>
    `}_renderConnection(t,e){if(!t.state&&!t.clients&&!t.wlan_enabled)return F;const i=xt(this._lang),s=At(this._state(t.clients)),n=this._state(t.wlan_enabled),o="connected"===e?"connected":Nt.has(e??"")?"transition":"";return q`
      <div class="row">
        ${t.state?q`<span class="item"
              ><span class="dot ${o}"></span>${i.state[e??"unknown"]??e}</span
            >`:F}
        ${t.wlan_enabled&&!t.state?q`<span class="item"
              ><span class="dot ${"on"===n?"connected":""}"></span>${"on"===n?i.wlan_on:"off"===n?i.wlan_off:i.state[n??"unknown"]??n}</span
            >`:F}
        ${void 0!==s?q`<span class="item value"
              >${Ct({one:i.clients_one,other:i.clients_other},s,St(s,this._lang))}</span
            >`:F}
      </div>
    `}_renderQrCode(t){if(!t.qr_code)return F;const e=xt(this._lang);return q`
      <div class="row">
        <button
          class="link"
          ?disabled=${"unavailable"===this._state(t.qr_code)}
          @click=${()=>this._moreInfo(t.qr_code)}
        >
          ${e.qr_code}
        </button>
      </div>
    `}_renderUptime(t,e){if(!t.uptime&&!t.restart)return F;const i=xt(this._lang),s=e?void 0:function(t,e=Date.now()){if(void 0===t||""===t||"unknown"===t||"unavailable"===t)return;if(/^\d+(\.\d+)?$/.test(t))return Number(t);const i=Date.parse(t);return Number.isNaN(i)?void 0:Math.max(0,(e-i)/1e3)}(this._state(t.uptime),this._now),n=void 0!==this._state(t.restart)&&"unavailable"!==this._state(t.restart);return q`
      <div class="row">
        ${t.uptime?q`<span class="item value">${void 0!==s?function(t){if(!Number.isFinite(t)||t<0)return"";let e=Math.floor(t/60);const i=Math.floor(e/10080);e-=10080*i;const s=Math.floor(e/1440);e-=1440*s;const n=Math.floor(e/60),o=e-60*n,r=[];return i&&r.push(`${i}w`),(i||s)&&r.push(`${s}d`),(i||s||n)&&r.push(`${n}h`),r.push(`${o}m`),r.join(" ")}(s):"–"}</span>`:F}
        ${t.restart?q`<button
              class="link ${this._confirmRestart?"confirm":""}"
              ?disabled=${!n}
              @click=${this._restart}
            >
              ${this._confirmRestart?i.restart_confirm:i.restart}
            </button>`:F}
      </div>
    `}_renderPoe(t){const e=function(t,e){const i=Math.max(t.poe_power.length,t.poe_switches.length);if(!i)return;const s=t.poe_power.map(t=>At(e(t))).filter(t=>void 0!==t);return s.length?{ports:i,active:s.filter(t=>t>0).length,watts:s.reduce((t,e)=>t+e,0)}:{ports:i,active:t.poe_switches.filter(t=>"on"===e(t)).length}}(t,t=>this._state(t));if(!e)return F;const i=xt(this._lang),s=Ct({one:i.poe_one,other:i.poe_other},e.ports,`${St(e.active,this._lang)}/${St(e.ports,this._lang)}`);return q`
      <div class="row">
        <span class="item">
          ${s}${void 0!==e.watts?q`: <span class="value">${St(e.watts,this._lang,1)} W</span>`:F}
        </span>
      </div>
    `}_renderLatency(t){const e=t.latency.find(t=>Mt(this._state(t)));if(!e)return F;const i=xt(this._lang),s=At(this._state(e));return void 0===s?F:q`
      <div class="row">
        <span class="item">${i.latency}: <span class="value">${St(s,this._lang)} ms</span></span>
      </div>
    `}_renderSystem(t){const e=At(this._state(t.cpu)),i=At(this._state(t.memory));if(void 0===e&&void 0===i)return F;const s=xt(this._lang);return q`
      <div class="row">
        ${void 0!==e?q`<span class="item">${s.cpu}: <span class="value">${St(e,this._lang)} %</span></span>`:F}
        ${void 0!==i?q`<span class="item"
              >${s.memory}: <span class="value">${St(i,this._lang)} %</span></span
            >`:F}
      </div>
    `}_renderLed(t){if(!t.led)return F;const e=xt(this._lang),i=this._state(t.led);return q`
      <div class="toggle-row">
        <button
          class="toggle"
          role="switch"
          aria-label=${e.led}
          aria-checked=${"on"===i?"true":"false"}
          ?disabled=${!Mt(i)}
          @click=${()=>this._toggleLed(t.led)}
        ></button>
        <span>${e.led}</span>
      </div>
    `}_toggleLed(t){const e=t.split(".",1)[0];this.hass?.callService("switch"===e?"switch":"light","toggle",{entity_id:t})}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}}Ot.styles=Pt,t([dt({attribute:!1})],Ot.prototype,"hass",void 0),t([ht()],Ot.prototype,"_config",void 0),t([ht()],Ot.prototype,"_now",void 0),t([ht()],Ot.prototype,"_confirmRestart",void 0),customElements.get(kt)||customElements.define(kt,Ot),window.customCards=window.customCards??[],window.customCards.some(t=>t.type===kt)||window.customCards.push({type:kt,name:"UniFi Device Card",description:"Shows a UniFi gateway, access point or switch from the UniFi Network integration.",preview:!0,documentationURL:"https://github.com/eboreg99/ha-unifi-device-card"}),console.info("%c UNIFI-DEVICE-CARD %c 0.1.0 ","color:#fff;background:#1d6fe0","color:#1d6fe0");export{Ot as UnifiDeviceCard};
