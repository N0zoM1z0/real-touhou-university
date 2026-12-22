import{Aa as X}from"./main-6h1qp5k4.js";import"./main-bpvdnfsn.js";import{Qb as Y}from"./main-g66dgzp9.js";import"./main-a9d3s0fp.js";import"./main-2ka7eych.js";var $=`
#arrival{position:fixed;inset:0;z-index:55;display:grid;place-items:center;overflow-y:auto;padding:16px;background:#1b1230}
#arrival.gap{background:none;pointer-events:none}
#arrival canvas{position:fixed;inset:0;width:100%;height:100%}
#arrival form{position:relative;width:min(560px,100%);background:#f7efdc;color:#2b2020;border-radius:3px;padding:30px 34px 26px;font:15px/1.6 Georgia,"Noto Serif CJK JP",serif;box-shadow:0 18px 60px rgba(0,0,0,.55);animation:arr .5s both}
#arrival form.away{transition:transform .35s ease-in,opacity .35s;transform:scale(.2) rotate(8deg);opacity:0}
#arrival h1{font-size:24px;line-height:1.2;color:#8a1c2c;margin:0;padding-right:62px}
#arrival .from{color:#6b5a4c;font-style:italic;margin:2px 0 16px;padding-right:62px}
#arrival p{margin:0 0 11px}
#arrival input{font:inherit;font-weight:700;color:#2b2020;background:none;border:0;border-bottom:2px solid #8a1c2c;padding:2px 4px;width:min(240px,60%);border-radius:0}
#arrival .seal{position:absolute;right:26px;top:24px;width:56px;height:56px;display:grid;place-items:center;border:3px solid #c81e3a;color:#c81e3a;font-weight:700;font-size:20px;line-height:1.05;text-align:center;transform:rotate(6deg)}
#arrival .faces{margin:4px 0 18px}
#arrival .go{font:600 16px Georgia,serif;color:#fff;background:#8a1c2c;border:0;border-radius:4px;padding:12px 20px;cursor:pointer;width:100%}
#arrival .go:hover{background:#a42538}
#arrival input:focus-visible{outline:none;background:#efe2c4}
#arrival button:focus-visible{outline:2px solid #8a1c2c;outline-offset:2px}
@keyframes arr{from{opacity:0;transform:translateY(24px)}}
@media (max-width:480px){#arrival form{padding:22px 18px}#arrival .seal{right:16px;top:16px;width:46px;height:46px;font-size:16px}}
@media (prefers-reduced-motion:reduce){#arrival form{animation:none}}
`;function E(j,H,F,z){let I=document.createElement("style");I.textContent=$,document.head.append(I);let B=document.createElement("div");B.id="arrival",B.setAttribute("role","dialog"),B.setAttribute("aria-modal","true"),B.setAttribute("aria-label","Admission letter"),B.innerHTML=`<form>
    <div class="seal" aria-hidden="true">合<br>格</div>
    <h1>Real Touhou University</h1>
    <div class="from">Office of Admissions, somewhere behind the Hakurei Shrine</div>
    <p>Dear <input type="text" maxlength="24" autocomplete="nickname" aria-label="Your name" placeholder="your name">,</p>
    <p>We are pleased, and only slightly surprised, to offer you a place. Your application arrived folded into a paper butterfly. The committee enjoyed it very much and Yuyuko has eaten it.</p>
    <p>Please bring a notebook, sensible shoes and a coin for the donation box. Term has already started. It usually has.</p>
    <p>For your student card, whom should you look like?</p>
    <div class="pick"></div>
    <button class="go" type="submit">Step through the gap</button>
  </form>`;let K=B.querySelector("form"),q=B.querySelector("input"),N=H;if(B.querySelector(".pick").replaceWith(X(j,H,(J)=>{N=J})),document.body.append(B),window.matchMedia("(pointer: fine)").matches)q.focus();let M=(J)=>{if(J.stopPropagation(),J.type==="keydown"&&J.key==="Escape")K.requestSubmit()};B.addEventListener("keydown",M),B.addEventListener("keyup",M);let T=!1;K.addEventListener("submit",(J)=>{if(J.preventDefault(),T)return;T=!0,F(q.value.trim()||j[N]?.name||"Traveler",N),q.blur(),Y("gap");let O=()=>{B.remove(),I.remove(),z()};if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){O();return}K.classList.add("away"),window.setTimeout(()=>{K.remove(),C(B,O)},320)})}function C(j,H){let F=document.createElement("canvas"),z=F.getContext("2d"),I=F.width=Math.min(1280,window.innerWidth),B=F.height=Math.round(I*window.innerHeight/window.innerWidth),K=document.createElement("canvas");K.width=I,K.height=B;let q=K.getContext("2d");q.fillStyle="#1b1230",q.fillRect(0,0,I,B);let N=7,M=()=>(N=N*16807%2147483647)/2147483647;for(let U=0;U<46;U++){let Q=M()*I,R=M()*B,L=9+M()*24;q.save(),q.translate(Q,R),q.rotate((M()-0.5)*0.9),q.fillStyle="#3b1f5c",W(q,L*1.5,L*0.8),q.fill(),q.fillStyle="#d8475f",q.beginPath(),q.arc(0,0,L*0.42,0,Math.PI*2),q.fill(),q.fillStyle="#1b1230",q.beginPath(),q.ellipse(0,0,L*0.12,L*0.34,0,0,Math.PI*2),q.fill(),q.restore()}j.append(F),j.classList.add("gap");let T=performance.now(),J=Math.hypot(I,B),O=(U)=>{let Q=Math.max(0,Math.min(1,(U-T)/1500)),R=Math.min(1,Q/0.3),L=Math.max(0,(Q-0.42)/0.58),V=I*0.36*(1-(1-R)**3)+J*1.1*L**3,Z=B*0.05*R+J*0.75*L**2.4;if(z.globalCompositeOperation="source-over",z.drawImage(K,0,0),z.save(),z.translate(I/2,B/2),z.globalCompositeOperation="destination-out",W(z,V,Z),z.fill(),z.globalCompositeOperation="source-over",z.strokeStyle="#0d0818",z.lineWidth=Math.max(4,I*0.008),z.stroke(),L<0.6)for(let _ of[-1,1])G(z,_*V,I*0.022*R);if(z.restore(),Q<1)requestAnimationFrame(O);else H()};requestAnimationFrame(O)}function W(j,H,F){j.beginPath(),j.moveTo(-H,0),j.quadraticCurveTo(0,-F*2,H,0),j.quadraticCurveTo(0,F*2,-H,0),j.closePath()}function G(j,H,F){j.fillStyle="#d8475f";for(let z of[-1,1])j.beginPath(),j.moveTo(H,0),j.lineTo(H+z*F*1.5,-F),j.lineTo(H+z*F*1.5,F),j.closePath(),j.fill(),j.beginPath(),j.moveTo(H,0),j.lineTo(H+z*F*0.9,F*2.4),j.lineTo(H+z*F*0.2,F*2.2),j.closePath(),j.fill();j.fillStyle="#a42538",j.beginPath(),j.arc(H,0,F*0.42,0,Math.PI*2),j.fill()}export{E as openArrival};
