var R={w:300,h:180},X=["n","s","e","w","ne","nw","se","sw"],O=(q,z,B)=>Math.min(Math.max(q,z),B);function W(q,z){let B=O(q.w,R.w,z.w),J=O(q.h,R.h,z.h);return{x:O(q.x,0,z.w-B),y:O(q.y,0,z.h-J),w:B,h:J}}function Y(q,z,B,J,F){if(z==="move")return W({...q,x:q.x+B,y:q.y+J},F);let{x:C,y:K,w:M,h:N}=q;if(z.includes("e"))M=O(M+B,R.w,F.w-C);if(z.includes("s"))N=O(N+J,R.h,F.h-K);if(z.includes("w")){let j=O(C+B,0,C+M-R.w);M+=C-j,C=j}if(z.includes("n")){let j=O(K+J,0,K+N-R.h);N+=K-j,K=j}return W({x:C,y:K,w:M,h:N},F)}var $=`
.movable { cursor: move; }
.movable > div { cursor: auto; }
.movable > i { position: absolute; z-index: 1; touch-action: none; }
.movable > .n, .movable > .s { left: 6px; right: 6px; height: 7px; cursor: ns-resize; }
.movable > .e, .movable > .w { top: 6px; bottom: 6px; width: 9px; cursor: ew-resize; }
.movable > .n, .movable > .ne, .movable > .nw { top: -25px; }
.movable > .s, .movable > .se, .movable > .sw { bottom: -9px; }
.movable > .e, .movable > .ne, .movable > .se { right: -9px; }
.movable > .w, .movable > .nw, .movable > .sw { left: -9px; }
.movable > .ne, .movable > .nw, .movable > .se, .movable > .sw { width: 15px; height: 15px; }
.movable > .ne, .movable > .sw { cursor: nesw-resize; }
.movable > .nw, .movable > .se { cursor: nwse-resize; }
.movable > .se { background: repeating-linear-gradient(135deg, transparent 0 3px, #20301f 3px 4px); clip-path: polygon(100% 0, 100% 100%, 0 100%); }
@media (pointer: coarse) { .movable > .s { height: 18px; bottom: -14px; } .movable > .se { width: 28px; height: 28px; bottom: -14px; } }`;function D(q,z,B,J){let F=null,C=(j,I=!1)=>{F=j;let H=q.style,P=j&&W(j,{w:innerWidth,h:innerHeight});for(let[V,U]of[["left",P?.x],["top",P?.y],["width",P?.w],["height",P?.h]])H.setProperty(V,U===void 0?"":`${U}px`);if(H.right=H.bottom=P?"auto":"",J(),!I)return;try{if(j)localStorage.setItem(B,JSON.stringify(j));else localStorage.removeItem(B)}catch{}},K=(j,I)=>{j.preventDefault();let H=q.getBoundingClientRect(),P={x:H.left,y:H.top,w:H.width,h:H.height},V=(Q)=>C(Y(P,I,Q.clientX-j.clientX,Q.clientY-j.clientY,{w:innerWidth,h:innerHeight})),U=()=>{for(let Q of["pointerup","pointercancel"])window.removeEventListener(Q,U,!0);if(window.removeEventListener("pointermove",V,!0),F)C(F,!0)};window.addEventListener("pointermove",V,!0);for(let Q of["pointerup","pointercancel"])window.addEventListener(Q,U,!0)},M=X.map((j)=>{let I=document.createElement("i");return I.className=j,I});q.classList.add("movable"),q.prepend(...M);let N=(j)=>j.target===q||j.target===z;q.addEventListener("pointerdown",(j)=>{let I=j.target,H=N(j)?"move":M.includes(I)?I.className:"";if(H&&j.button===0)K(j,H)}),q.addEventListener("dblclick",(j)=>{if(N(j))C(null,!0)}),window.addEventListener("resize",()=>C(F));try{let j=JSON.parse(localStorage.getItem(B)??"null");if(j&&[j.x,j.y,j.w,j.h].every(Number.isFinite))F=j}catch{}return()=>C(F)}
export{$ as hc,D as ic};
