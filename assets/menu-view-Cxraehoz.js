const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/bundler-B5sLdop5.js","assets/_commonjsHelpers-CqkleIqs.js"])))=>i.map(i=>d[i]);
var N=Object.defineProperty;var B=(t,n,e)=>n in t?N(t,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[n]=e;var d=(t,n,e)=>B(t,typeof n!="symbol"?n+"":n,e);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function e(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=e(o);fetch(o.href,r)}})();const y=[];function $(t){y.push({...t,visibility:typeof document>"u"?"test":document.visibilityState}),y.length>512&&y.shift()}const q={snapshot:()=>y.map(t=>({...t})),clear:()=>{y.length=0}};typeof window<"u"&&Object.defineProperty(window,"caveControllerDiagnostics",{value:q,configurable:!0});class _ extends HTMLElement{constructor(){super();d(this,"activePointerId",null);d(this,"center",{x:0,y:0});d(this,"vector",{x:0,y:0,angle:0,distance:0});d(this,"baseEl");d(this,"handleEl");d(this,"boundPointerDown");d(this,"boundDynamicPointerDown");d(this,"boundPointerMove");d(this,"boundPointerUp");this.attachShadow({mode:"open"}),this.shadowRoot&&(this.shadowRoot.innerHTML=`
            <style>
                :host {
                    display: inline-block;
                    position: relative;
                    width: var(--joystick-size, 130px);
                    height: var(--joystick-size, 130px);
                    touch-action: none;
                    user-select: none;
                    -webkit-user-select: none;
                }
                :host([mode="dynamic"]) {
                    position: absolute;
                    pointer-events: none;
                    visibility: hidden;
                    z-index: 100;
                }
                :host([mode="dynamic"][active]) {
                    visibility: visible;
                }
                .base {
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    background: var(--joystick-base-color, rgba(255, 255, 255, 0.08));
                    border: var(--joystick-border, 1.5px solid rgba(255, 255, 255, 0.18));
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    position: relative;
                    box-sizing: border-box;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: var(--joystick-shadow, 0 8px 32px rgba(0, 0, 0, 0.35));
                    transition: border-color 0.2s ease, background 0.2s ease;
                }
                :host([active]) .base {
                    border-color: var(--joystick-active-border, rgba(255, 255, 255, 0.45));
                    background: var(--joystick-active-base, rgba(255, 255, 255, 0.12));
                }
                .handle {
                    width: var(--joystick-stick-size, 52px);
                    height: var(--joystick-stick-size, 52px);
                    border-radius: 50%;
                    background: var(--joystick-stick-color, linear-gradient(135deg, rgba(255, 255, 255, 0.85), rgba(200, 205, 215, 0.75)));
                    border: var(--joystick-stick-border, 1.5px solid rgba(255, 255, 255, 0.6));
                    box-shadow: var(--joystick-glow, 0 4px 16px rgba(0, 0, 0, 0.3));
                    position: absolute;
                    transform: translate(0px, 0px);
                    pointer-events: none;
                    will-change: transform;
                    transition: transform 0.05s ease-out;
                }
                :host([active]) .handle {
                    box-shadow: var(--joystick-active-glow, 0 0 18px rgba(255, 255, 255, 0.4));
                    background: var(--joystick-stick-active-color, linear-gradient(135deg, #ffffff, #e2e8f0));
                }
                .center-dot {
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.25);
                    pointer-events: none;
                }
            </style>
            <div class="base" id="base">
                <div class="center-dot"></div>
                <div class="handle" id="handle"></div>
            </div>
        `,this.baseEl=this.shadowRoot.getElementById("base"),this.handleEl=this.shadowRoot.getElementById("handle"),this.boundPointerDown=this.onPointerDown.bind(this),this.boundDynamicPointerDown=this.onDynamicPointerDown.bind(this),this.boundPointerMove=this.onPointerMove.bind(this),this.boundPointerUp=this.onPointerUp.bind(this))}static get observedAttributes(){return["deadzone","size","mode"]}attributeChangedCallback(e,i,o){i!==o&&(e==="size"&&o!==null?this.style.setProperty("--joystick-size",`${o}px`):e==="mode"&&this.setupListeners())}connectedCallback(){this.setupListeners(),this.baseEl.addEventListener("lostpointercapture",this.boundPointerUp),window.addEventListener("pointermove",this.boundPointerMove),window.addEventListener("pointerup",this.boundPointerUp),window.addEventListener("pointercancel",this.boundPointerUp)}disconnectedCallback(){this.reset(),this.baseEl.removeEventListener("lostpointercapture",this.boundPointerUp),this.baseEl.removeEventListener("pointerdown",this.boundPointerDown),window.removeEventListener("pointerdown",this.boundDynamicPointerDown),window.removeEventListener("pointermove",this.boundPointerMove),window.removeEventListener("pointerup",this.boundPointerUp),window.removeEventListener("pointercancel",this.boundPointerUp)}setupListeners(){this.baseEl.removeEventListener("pointerdown",this.boundPointerDown),window.removeEventListener("pointerdown",this.boundDynamicPointerDown),this.mode==="fixed"?this.baseEl.addEventListener("pointerdown",this.boundPointerDown):window.addEventListener("pointerdown",this.boundDynamicPointerDown)}get deadzone(){return parseFloat(this.getAttribute("deadzone")||"0.1")}set deadzone(e){this.setAttribute("deadzone",e.toString())}get size(){return parseFloat(this.getAttribute("size")||"130")}set size(e){this.setAttribute("size",e.toString())}get mode(){return this.getAttribute("mode")||"fixed"}set mode(e){this.setAttribute("mode",e)}onDynamicPointerDown(e){if(this.activePointerId!==null)return;const i=this.closest("touch-controls"),o=i?i.getBoundingClientRect():document.body.getBoundingClientRect(),r=o.width/2,s=e.clientX-o.left,c=i&&i.getAttribute("handedness")==="left";!c&&s>r||c&&s<r||(this.style.left=`${e.clientX-this.size/2}px`,this.style.top=`${e.clientY-this.size/2}px`,this.startTracking(e))}onPointerDown(e){if(this.activePointerId===null){e.preventDefault();try{this.baseEl.setPointerCapture(e.pointerId)}catch{}this.startTracking(e)}}startTracking(e){this.activePointerId=e.pointerId,this.setAttribute("active","");const i=this.baseEl.getBoundingClientRect();this.center={x:i.left+i.width/2,y:i.top+i.height/2},this.processPointer(e.clientX,e.clientY),this.dispatchEvent(new CustomEvent("joystickstart",{bubbles:!0,composed:!0,detail:{...this.vector}}))}onPointerMove(e){e.pointerId===this.activePointerId&&(e.preventDefault(),this.processPointer(e.clientX,e.clientY))}onPointerUp(e){if(e.pointerId!==this.activePointerId)return;e.preventDefault();const i=e.type!=="pointerup";this.reset(),i&&this.dispatchEvent(new CustomEvent("controlcancel",{bubbles:!0,composed:!0}))}reset(){const e=this.activePointerId;if(e===null)return;this.activePointerId=null;try{this.baseEl.hasPointerCapture(e)&&this.baseEl.releasePointerCapture(e)}catch{}this.removeAttribute("active"),this.vector={x:0,y:0,angle:0,distance:0},this.handleEl.style.transform="translate(0px, 0px)";const i={x:0,y:0,angle:0,distance:0};this.dispatchEvent(new CustomEvent("joystickend",{bubbles:!0,composed:!0,detail:i})),this.dispatchEvent(new CustomEvent("joystickmove",{bubbles:!0,composed:!0,detail:i}))}processPointer(e,i){const o=this.size/2*.75,r=e-this.center.x,s=i-this.center.y,c=Math.hypot(r,s),h=Math.atan2(s,r),u=Math.min(c,o),l=u/o;let b=0,f=0;if(l>this.deadzone){const L=(l-this.deadzone)/(1-this.deadzone);b=Math.cos(h)*L,f=Math.sin(h)*L}const E=Math.cos(h)*u,x=Math.sin(h)*u;this.handleEl.style.transform=`translate(${E}px, ${x}px)`,this.vector={x:b,y:f,angle:h,distance:l},this.dispatchEvent(new CustomEvent("joystickmove",{bubbles:!0,composed:!0,detail:{x:b,y:f,angle:h,distance:l}}))}}class H extends HTMLElement{constructor(){super();d(this,"activePointerId",null);d(this,"buttonEl");d(this,"boundPointerDown");d(this,"boundPointerUp");this.attachShadow({mode:"open"}),this.shadowRoot&&(this.shadowRoot.innerHTML=`
            <style>
                :host {
                    display: inline-block;
                    touch-action: none;
                    user-select: none;
                    -webkit-user-select: none;
                }
                button {
                    width: var(--button-size, 70px);
                    height: var(--button-size, 70px);
                    border-radius: var(--button-radius, 50%);
                    background: var(--button-color, linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.05)));
                    border: var(--button-border, 1.5px solid rgba(255, 255, 255, 0.2));
                    color: var(--button-text-color, #e2e8f0);
                    font-family: inherit;
                    font-weight: 700;
                    font-size: var(--button-font-size, 12px);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    box-shadow: var(--button-shadow, 0 6px 20px rgba(0, 0, 0, 0.3));
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    outline: none;
                    transition: transform 0.08s cubic-bezier(0.4, 0, 0.2, 1), 
                                filter 0.08s ease, 
                                box-shadow 0.08s ease,
                                background 0.15s ease,
                                border-color 0.15s ease;
                    position: relative;
                    overflow: hidden;
                    box-sizing: border-box;
                }
                button:active, button.pressed {
                    transform: scale(0.93) translateY(2px);
                    background: var(--button-active-color, rgba(255, 255, 255, 0.22));
                    border-color: rgba(255, 255, 255, 0.5);
                    color: #ffffff;
                    box-shadow: var(--button-active-shadow, 0 2px 10px rgba(0, 0, 0, 0.4));
                }
                ::slotted(i), ::slotted(svg) {
                    font-size: var(--button-icon-size, 18px);
                    margin-bottom: 2px;
                    pointer-events: none;
                }
            </style>
            <button id="btn" type="button">
                <slot name="icon"></slot>
                <slot><span id="label"></span></slot>
            </button>
        `,this.buttonEl=this.shadowRoot.getElementById("btn"),this.boundPointerDown=this.onPointerDown.bind(this),this.boundPointerUp=this.onPointerUp.bind(this))}static get observedAttributes(){return["action","key-code","haptic"]}attributeChangedCallback(e,i,o){}connectedCallback(){this.buttonEl.addEventListener("lostpointercapture",this.boundPointerUp),this.buttonEl.addEventListener("pointerdown",this.boundPointerDown),this.buttonEl.addEventListener("pointerup",this.boundPointerUp),this.buttonEl.addEventListener("pointercancel",this.boundPointerUp)}disconnectedCallback(){this.reset(),this.buttonEl.removeEventListener("lostpointercapture",this.boundPointerUp),this.buttonEl.removeEventListener("pointerdown",this.boundPointerDown),this.buttonEl.removeEventListener("pointerup",this.boundPointerUp),this.buttonEl.removeEventListener("pointercancel",this.boundPointerUp)}get haptic(){return this.hasAttribute("haptic")}set haptic(e){e?this.setAttribute("haptic",""):this.removeAttribute("haptic")}get action(){return this.getAttribute("action")||"ACTION"}set action(e){this.setAttribute("action",e)}get keycode(){return this.getAttribute("key-code")||""}set keycode(e){this.setAttribute("key-code",e)}onPointerDown(e){if(this.activePointerId===null){e.preventDefault(),this.activePointerId=e.pointerId;try{this.buttonEl.setPointerCapture(e.pointerId)}catch{}if(this.buttonEl.classList.add("pressed"),this.haptic&&typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(12)}catch{}this.dispatchEvent(new CustomEvent("buttondown",{bubbles:!0,composed:!0,detail:{action:this.action,keycode:this.keycode}}))}}onPointerUp(e){if(e.pointerId!==this.activePointerId)return;e.preventDefault();const i=e.type!=="pointerup";this.reset(),i&&this.dispatchEvent(new CustomEvent("controlcancel",{bubbles:!0,composed:!0}))}reset(){const e=this.activePointerId;if(e!==null){this.activePointerId=null;try{this.buttonEl.hasPointerCapture(e)&&this.buttonEl.releasePointerCapture(e)}catch{}this.buttonEl.classList.remove("pressed"),this.dispatchEvent(new CustomEvent("buttonup",{bubbles:!0,composed:!0,detail:{action:this.action,keycode:this.keycode}}))}}}class X extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"}),this.shadowRoot&&(this.shadowRoot.innerHTML=`
            <style>
                :host {
                    display: block;
                    position: fixed;
                    inset: 0;
                    pointer-events: none;
                    z-index: 50;
                    overflow: hidden;
                }
                :host(:not([touch-capable]):not([debug]):not([controller])) {
                    display: none !important;
                }
                :host([controller]) {
                    position: relative;
                    min-height: 180px;
                    z-index: auto;
                    --controls-opacity: 1;
                }
                .wrapper {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    justify-content: space-between;
                    align-items: var(--controls-align, flex-end);
                    padding: var(--controls-padding, 24px 32px);
                    box-sizing: border-box;
                    opacity: var(--controls-opacity, 0.5);
                }
                .zone {
                    pointer-events: auto;
                    display: flex;
                    align-items: center;
                    gap: 16px;
                }
                :host([handedness="left"]) .wrapper {
                    flex-direction: row-reverse;
                }
            </style>
            <div class="wrapper">
                <div class="zone" id="left-zone">
                    <slot name="movement"></slot>
                </div>
                <div class="zone" id="right-zone">
                    <slot name="actions"></slot>
                </div>
            </div>
        `)}connectedCallback(){this.toggleAttribute("touch-capable",navigator.maxTouchPoints>0)}static get observedAttributes(){return["handedness","debug"]}attributeChangedCallback(n,e,i){}get handedness(){return this.getAttribute("handedness")||"right"}set handedness(n){this.setAttribute("handedness",n)}get debug(){return this.hasAttribute("debug")}set debug(n){n?this.setAttribute("debug",""):this.removeAttribute("debug")}}typeof window<"u"&&window.customElements&&(customElements.get("touch-joystick")||customElements.define("touch-joystick",_),customElements.get("touch-button")||customElements.define("touch-button",H),customElements.get("touch-controls")||customElements.define("touch-controls",X));function tt(){return{left:!1,right:!1,up:!1,down:!1,action:!1}}function J(t){return{left:t.x<-.3,right:t.x>.3,up:t.y<-.3,down:t.y>.3,action:!1}}function et(t){return{left:t.has("a")||t.has("arrowleft"),right:t.has("d")||t.has("arrowright"),up:t.has("w")||t.has("arrowup"),down:t.has("s")||t.has("arrowdown"),action:t.has("e")||t.has(" ")}}function nt(t,n){const e=J(n);return{left:t.has("left")||e.left,right:t.has("right")||e.right,up:t.has("up")||e.up,down:t.has("down")||e.down,action:t.has("action")}}const p={messageBytes:1024,pairingMs:3e5,authMs:5e3,establishmentMs:15e3,pending:3,inputRate:120,otherRate:40,hostMessageRate:120,violations:3,watchdogMs:500,armingMs:5e3,pingTimeoutMs:3e3,feedbackMs:2e3,challengeMs:100,livenessMs:1e4,snapshotMs:1e3/30,bufferBytes:8*1024,actionQueue:64},j=["menu","back","close-menu","pause","resume","restart","retry","start","continue","main-menu","campaign","level","infinity","settings","tutorial","graphics","fullscreen","disconnect","menu-refresh"],a=t=>Number.isSafeInteger(t)&&Number(t)>=0,m=t=>typeof t=="boolean",g=t=>n=>typeof n=="string"&&n.length<=t,P=t=>n=>typeof n=="string"&&t.includes(n),C=(t,n)=>{if(!t||typeof t!="object"||Array.isArray(t))return!1;const e=t;return Object.keys(e).length===Object.keys(n).length&&Object.entries(n).every(([i,o])=>Object.hasOwn(e,i)&&o(e[i]))},A=t=>C(t,{left:m,right:m,up:m,down:m,action:m}),R=t=>typeof t=="string"&&/^[a-f0-9]{32}$/.test(t),z={auth:{token:R},"auth-ok":{},"auth-ack":{},error:{code:P(["protocol","authentication","busy","congestion"])},context:{epoch:a,mode:P(["gameplay","navigation","blocked"]),challenge:a,resumeRequired:m},challenge:{epoch:a,challenge:a},"context-ack":{epoch:a,challenge:a,buttons:A},ready:{epoch:a},input:{epoch:a,challenge:a,seq:a,edgeSeq:a,buttons:A},"action-edge":{epoch:a,challenge:a,seq:a,pressed:m},"menu-command":{epoch:a,challenge:a,seq:a,revision:a,command:P(j),value:g(80)},"menu-state":{revision:a,page:a,pages:t=>a(t)&&Number(t)>0&&Number(t)<=128,screen:g(40),focus:g(80),items:t=>Array.isArray(t)&&t.length<=4&&t.every(n=>C(n,{id:g(80),label:g(120),enabled:m}))},"menu-chunk":{revision:a,index:a,count:t=>a(t)&&Number(t)>0&&Number(t)<=128,data:g(700)},"menu-focus":{revision:a,focus:g(80)},suspend:{epoch:a},ping:{id:a},pong:{id:a},disconnect:{}};function I(t){if(!t||typeof t!="object"||!("type"in t)||typeof t.type!="string"||!Object.hasOwn(z,t.type))return!1;const n=z[t.type];if(!C(t,{v:e=>e===1,type:e=>e===t.type,...n}))return!1;if(t.type==="menu-chunk"){const e=t;return e.index<e.count}if(t.type==="menu-state"){const e=t;return e.page<e.pages}return!0}const T=new TextEncoder;function it(t){if(!(typeof t!="string"||t.length>p.messageBytes||T.encode(t).length>p.messageBytes))try{const n=JSON.parse(t);return I(n)?n:void 0}catch{return}}function O(t){if(!I(t))throw new Error("Invalid controller message");const n=JSON.stringify(t);if(T.encode(n).length>p.messageBytes)throw new Error("Controller message exceeds byte limit");return n}function ot(t){return!t.left&&!t.right&&!t.up&&!t.down&&!t.action}class rt{constructor(n=p.otherRate){d(this,"previous");d(this,"input",p.inputRate*2);d(this,"other");this.otherLimit=n,this.other=n*2}accept(n,e){const i=this.previous===void 0?0:Math.max(0,n-this.previous)/1e3;this.previous=n,this.input=Math.min(p.inputRate*2,this.input+i*p.inputRate),this.other=Math.min(this.otherLimit*2,this.other+i*this.otherLimit);const o=(e==null?void 0:e.type)==="input"||(e==null?void 0:e.type)==="action-edge"?"input":"other";return this[o]<1?!1:(this[o]--,!0)}}function st(){const t=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("");return{peer:`cave-${t()}`,token:t()}}function at(t,n){const e=new URL("controller.html",t);return e.hash=new URLSearchParams({...n}).toString(),e.href}function Y(t){const n=new URLSearchParams(t.replace(/^#/,"")),e=n.get("peer"),i=n.get("token");if(!(Array.from(n.keys()).length!==2||!e||!/^cave-[a-f0-9]{32}$/.test(e)||!R(i)))return{peer:e,token:i}}function ct(t,n){const e=t.hash;return n.replaceState(n.state,"",t.pathname+t.search),Y(e)}const F="modulepreload",V=function(t){return"/cave-to-cave-play/"+t},S={},W=function(n,e,i){let o=Promise.resolve();if(e&&e.length>0){let s=function(u){return Promise.all(u.map(l=>Promise.resolve(l).then(b=>({status:"fulfilled",value:b}),b=>({status:"rejected",reason:b}))))};document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),h=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));o=s(e.map(u=>{if(u=V(u),u in S)return;S[u]=!0;const l=u.endsWith(".css"),b=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${b}`))return;const f=document.createElement("link");if(f.rel=l?"stylesheet":F,l||(f.as="script"),f.crossOrigin="",f.href=u,h&&f.setAttribute("nonce",h),document.head.appendChild(f),l)return new Promise((E,x)=>{f.addEventListener("load",E),f.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(s){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=s,window.dispatchEvent(c),!c.defaultPrevented)throw s}return o.then(s=>{for(const c of s||[])c.status==="rejected"&&r(c.reason);return n().catch(r)})},Q={iceServers:[{urls:"stun:stun.l.google.com:19302"}]};function K(){var t;if(!globalThis.isSecureContext)return"HTTPS is required for phone control.";if(!globalThis.RTCPeerConnection||!globalThis.RTCDataChannel||!globalThis.WebSocket||!((t=globalThis.crypto)!=null&&t.getRandomValues))return"This browser does not support phone control."}async function dt(t,n){const e=K();if(e)throw new Error(e);const{Peer:i}=await W(async()=>{const{Peer:o}=await import("./bundler-B5sLdop5.js");return{Peer:o}},__vite__mapDeps([0,1]));return new i(t,{...n,config:Q,debug:0})}function G(t){const n=t.dataChannel;return t.serialization==="raw"&&!!n&&n.ordered&&n.maxRetransmits===null&&n.maxPacketLifeTime===null}function M(t){return"bufferSize"in t&&t.bufferSize!==0}function ut(t,n,e,i=()=>performance.now()){let o=-1/0;return{inspect:()=>{var r,s,c;return{bufferedAmount:((r=n.dataChannel)==null?void 0:r.bufferedAmount)??0,peerBuffer:"bufferSize"in n?Number(n.bufferSize):0,connectionState:((s=n.peerConnection)==null?void 0:s.connectionState)??"unknown",channelState:((c=n.dataChannel)==null?void 0:c.readyState)??"unknown"}},send(r){var c,h,u,l;if(((c=n.dataChannel)!=null&&c.bufferedAmount||M(n))&&i()-o>=1e3&&(o=i(),$({at:i(),side:"transport",reason:"send-buffer",bufferedAmount:(h=n.dataChannel)==null?void 0:h.bufferedAmount,peerBuffer:"bufferSize"in n?Number(n.bufferSize):0,connectionState:(u=n.peerConnection)==null?void 0:u.connectionState,channelState:(l=n.dataChannel)==null?void 0:l.readyState})),!n.open)return!1;if(!G(n))return"invalid";if(M(n))return"backpressure";let s;try{s=O(r)}catch{return"invalid"}if(n.dataChannel.bufferedAmount+new TextEncoder().encode(s).length>p.bufferBytes)return"backpressure";try{const b=n.send(s);return b&&b.catch(e),n.open}catch{return!1}},close:()=>n.close(),detach:()=>t.disconnect()}}function ht(t,n){return new Promise((e,i)=>{const o=()=>{clearTimeout(u),t.off("open",r),t.off("error",s),t.off("close",c),n==null||n.removeEventListener("abort",h)},r=()=>{o(),e()},s=()=>{o(),t.destroy(),i(new Error("Signaling unavailable; try fresh pairing."))},c=()=>{o(),i(new Error("Pairing closed."))},h=()=>{o(),t.destroy(),i(new Error("Pairing canceled."))},u=setTimeout(s,p.establishmentMs);t.on("open",r),t.on("error",s),t.on("close",c),n==null||n.addEventListener("abort",h,{once:!0}),n!=null&&n.aborted&&h()})}function lt(){}class pt{constructor(n,e=()=>performance.now(),i=p.otherRate){d(this,"messages",[]);d(this,"sent",{input:[],other:[]});d(this,"drainAt",-1/0);this.port=n,this.now=e,this.otherRate=i}clear(n=!1){this.messages=n?this.messages.filter(({message:e})=>e.type==="suspend"):[]}transmit(n){const e=n.type==="input"||n.type==="action-edge",i=e?this.sent.input:this.sent.other;for(;i.length&&this.now()-i[0]>=1e3;)i.shift();if(i.length>=(e?p.inputRate:this.otherRate))return"backpressure";const o=this.port.send(n);return o===!0&&i.push(this.now()),o}send(n){var i;if(!this.messages.length){const o=this.transmit(n);if(o!=="backpressure")return o}(n.type==="challenge"||n.type==="context-ack")&&(this.messages=this.messages.filter(({message:o})=>o.type!==n.type));const e=(i=this.messages.at(-1))==null?void 0:i.message;return n.type==="input"&&(e==null?void 0:e.type)==="input"&&n.epoch===e.epoch?(this.messages[this.messages.length-1]={message:n,at:this.now()},!0):this.messages.length>=p.actionQueue?"overflow":(this.messages.push({message:n,at:this.now()}),!0)}flush(){if(this.now()<this.drainAt)return!0;let n=0;for(;this.messages.length&&n<4;){const{message:e,at:i}=this.messages[0];if((e.type==="challenge"||e.type==="menu-command")&&this.now()-i>=p.watchdogMs){this.messages.shift();continue}const o=this.transmit(e);if(o==="backpressure")return!0;if(o==="invalid")return o;if(!o)return!1;this.messages.shift(),n++;const r=e.type==="input"||e.type==="action-edge"?p.inputRate:this.otherRate;this.drainAt=Math.max(this.now(),this.drainAt)+1e3/r}return!0}}const w={bytes:32768,chunks:128,entries:128,timeoutMs:5e3},k=new TextEncoder,v=(t,n)=>typeof t=="string"&&t.length<=n,D=(t,n)=>!!t&&typeof t=="object"&&!Array.isArray(t)&&Object.keys(t).length===n.length&&n.every(e=>Object.hasOwn(t,e));function U(t){if(!D(t,["revision","screen","title","focus","items"])||!Number.isSafeInteger(t.revision)||Number(t.revision)<0||!v(t.screen,40)||!v(t.title,120)||!v(t.focus,80)||!Array.isArray(t.items)||t.items.length>w.entries)return!1;const n=new Set;for(const e of t.items){if(!D(e,["id","label","command","value","enabled","selected"])||!v(e.id,80)||!e.id||n.has(e.id)||!v(e.label,3e3)||!v(e.value,80)||typeof e.enabled!="boolean"||typeof e.selected!="boolean"||!(e.command===null||j.includes(e.command)))return!1;n.add(e.id)}return t.focus===""||n.has(t.focus)}function bt(t){if(!U(t))throw new Error("Invalid menu view");const n=JSON.stringify(t);if(k.encode(n).length>w.bytes)throw new Error("Menu view too large");const e=[];let i="";for(const o of n)k.encode(JSON.stringify(i+o)).length>700&&(e.push(i),i=""),i+=o;if(i&&e.push(i),e.length>w.chunks)throw new Error("Too many menu chunks");return e.map((o,r)=>{const s={v:1,type:"menu-chunk",revision:t.revision,index:r,count:e.length,data:o};return O(s),s})}class ft{constructor(){d(this,"revision",-1);d(this,"pending")}reset(){this.pending=void 0,this.revision=-1}get assembling(){return this.pending!==void 0}accept(n,e){if(this.expire(e),n.revision<=this.revision)return;if(!this.pending||n.revision>this.pending.revision){if(n.index!==0)return;this.pending={revision:n.revision,count:n.count,parts:[],bytes:0,deadline:e+w.timeoutMs}}const i=this.pending;if(n.revision<i.revision)return;if(n.count!==i.count||n.index!==i.parts.length)throw new Error("Invalid menu chunk sequence");if(i.bytes+=k.encode(n.data).length,i.bytes>w.bytes)throw new Error("Menu exceeds assembly limit");if(i.parts.push(n.data),i.parts.length!==i.count)return;const o=JSON.parse(i.parts.join(""));if(!U(o)||o.revision!==i.revision)throw new Error("Invalid assembled menu");return this.revision=o.revision,this.pending=void 0,o}expire(n){return!this.pending||n<this.pending.deadline?!1:(this.pending=void 0,!0)}}export{ft as M,pt as O,W as _,rt as a,st as b,dt as c,it as d,ut as e,G as f,lt as g,K as h,ot as i,J as j,at as k,p as l,bt as m,tt as n,et as o,ht as p,nt as q,$ as r,ct as t};
