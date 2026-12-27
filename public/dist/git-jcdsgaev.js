import{dd as sA,ed as HC,fd as yA,gd as IC}from"./main-a5djv3em.js";import{$d as GC,Ad as n,Bd as GA,Cd as TA,Dd as zA,Ed as XA,Fd as YC,Nd as AC,Od as CC,Pd as NA,Qd as B,Rd as YA,Sd as $A,Td as _A,Ud as o,Vd as UA,Wd as lA,Xd as x,Yd as ZC,Zd as OA,_d as BA,ae as $C,be as cA,ce as iA,le as HA,me as v,pd as dA,td as SA,ud as kA,zd as p}from"./main-kbgx22g8.js";import"./main-ecys3x9y.js";import"./main-sns8k9m1.js";class $ extends Error{code;constructor(AA,VA=128){super(AA);this.code=VA}}var g=(AA)=>(AA??"").slice(0,7);function EC(AA,VA,PA,r){let t=HA(AA),ZA=(q)=>{let K=sA(t,HA(q)),y=[];for(let X=0;X<K.length;){if(K[X].sign===" "){X++;continue}let Z={from:K[X].a,to:K[X].a,now:[]};for(;X<K.length&&K[X].sign!==" ";X++)if(K[X].sign==="-")Z.to=K[X].a+1;else Z.now.push(K[X].text);y.push(Z)}return y},w=ZA(VA),l=ZA(PA),h=[],CA=0,a=0,RA=0,J=!1;while(a<w.length||RA<l.length){let q=Math.min(w[a]?.from??1/0,l[RA]?.from??1/0);h.push(...t.slice(CA,q));let K=q,y=[],X=[];for(let f=!0;f;){f=!1;while(w[a]&&w[a].from<=K)K=Math.max(K,w[a].to),y.push(w[a++]),f=!0;while(l[RA]&&l[RA].from<=K)K=Math.max(K,l[RA].to),X.push(l[RA++]),f=!0}let Z=(f)=>{let u=[],z=q;for(let C of f)u.push(...t.slice(z,C.from),...C.now),z=C.to;return[...u,...t.slice(z,K)]},S=Z(y),c=Z(X);if(X.length===0||S.join(`
`)===c.join(`
`))h.push(...S);else if(y.length===0)h.push(...c);else J=!0,h.push(`<<<<<<< ${r[0]}`,...S,"=======",...c,`>>>>>>> ${r[1]}`);CA=K}return h.push(...t.slice(CA)),{text:h.length>0?`${h.join(`
`)}
`:"",clash:J}}function qA(AA,VA,PA,r){let t=new Map,ZA=[];for(let w of new Set([...AA.keys(),...VA.keys(),...PA.keys()])){let[l,h,CA]=[AA.get(w),VA.get(w),PA.get(w)],a=YA(h,CA)||YA(l,CA)?h:YA(l,h)?CA:null;if(a)t.set(w,a);else if(a===null&&(!h||!CA))ZA.push([w,`CONFLICT (modify/delete): ${w} deleted in ${h?r[1]:r[0]} and modified in ${h?r[0]:r[1]}`]),t.set(w,h??CA);else if(h&&CA){let RA=EC(l?.text??"",h.text,CA.text,r);if(t.set(w,{text:RA.text,mode:h.mode}),RA.clash)ZA.push([w,`CONFLICT (${l?"content":"add/add"}): Merge conflict in ${w}`])}}return{tree:t,clash:ZA}}var OC=(AA)=>{let VA=new Map,PA=new Map,r=()=>`day ${AA.day()}, ${YC(AA.minute())}`,t=(J)=>{let q=kA(J.replace(/\/+$/,"")).replace(/\.git$/,"").toLowerCase(),K=VA.get(q);if(!K){let y=CC();if(!iA[q])$A(y,new Map([["README.md",{text:`# ${q}

(This came through a gap. Whoever wrote it is on the other side, and has no idea.)
`,mode:420}],["LICENSE",{text:`Do what you like with it. Marisa does.
`,mode:420}]]),"somebody","Initial commit","on the other side",[]);K=iA[q]?.()??{about:"From outside",repo:y,later:[],pulls:[],issues:[]},VA.set(q,K)}return K},ZA=(J)=>{let q=J.later.shift(),K=J.repo.branches.get("main");if(!q||!K)return;let y=new Map(B(J.repo,K));for(let[X,Z]of Object.entries(q.files))if(Z===null)y.delete(X);else y.set(X,{text:Z,mode:y.get(X)?.mode??420});J.repo.on="main",$A(J.repo,y,q.who,q.say,q.when,[K])},w=async(J)=>{try{return await l(J,J.args)}catch(q){if(!(q instanceof $))throw q;return J.err(`${q.message}
`),q.code}};async function l(J,q){let K=[...q],y=J.level;while(K[0]==="-C"||K[0]==="-c"||K[0]==="--no-pager"){if(K[0]==="-C")y={...y,cwd:SA(y.cwd,K[1]??".")};K=K.slice(K[0]==="--no-pager"?1:2)}if(y!==J.level)J={...J,level:y};let[X="",...Z]=K,S=(A,G)=>J.tty?A(G):G,{user:c}=J.level;if(X==="--version"||X==="version")return J.out(`git version 9.9.9 (Kappa Git-9)
`),0;if(!X||X==="help"||X==="--help")return J.out(`usage: git <command>

   init  clone                       begin
   status  add  rm  mv  restore      what is going in
   commit  log  show  diff  blame    what went in, and who did it
   branch  switch  checkout  tag     somewhere else
   merge  rebase  cherry-pick        together again
   fetch  pull  push  remote         and everybody else
   stash  reset  revert  reflog      and if it went wrong
`),X?0:1;if(X==="clone")return CA(J,Z);if(X==="init"){let A=v(Z,"b"),G=SA(J.level.cwd,A.rest[0]??".");if(typeof J.sh.at(G,J.level)==="string"){let V=await J.run(["mkdir","-p",G]);if(V)return V}let Q=J.sh.at(G,J.level);if(typeof Q==="string"||Q.kind!=="dir")throw new $(`fatal: cannot mkdir ${G}`);let M=dA(Q).get(".git"),R=M?null:J.sh.put(SA(G,".git"),GC(CC(A.val.get("b")??"main"),c),J.level);if(R)throw new $(`fatal: cannot mkdir ${G}/.git: ${R}`);return J.out(`${M?"Reinitialized existing":"Initialized empty"} Git repository in ${G==="/"?"":G}/.git/
`),0}if(X==="config"){let A=v(Z),[G,P]=A.rest,Q=A.has.has("global")?null:cA(J)?.repo,M=Q?.config??PA,R=new Map([...PA,...Q?.config??[]]);if(A.has.has("l")||A.has.has("list"))J.out([...R].map(([V,Y])=>`${V}=${Y}
`).join(""));else if(A.has.has("unset"))M.delete(G??"");else if(G&&P!==void 0)M.set(G,A.rest.slice(1).join(" "));else if(G&&R.has(G))J.out(`${R.get(G)}
`);else if(!G)throw new $("usage: git config [--global] NAME [VALUE]",129);else return 1;return 0}let f=cA(J);if(!f)throw new $("fatal: not a git repository (or any of the parent directories): .git");let{top:u,path:z,repo:C}=f,e=C.config.get(`alias.${X}`)??PA.get(`alias.${X}`);if(e)return e[0]==="!"?J.script(e.slice(1)):l(J,[...e.split(/\s+/),...Z]);let i=C.config.get("user.name")??PA.get("user.name")??"you",L=()=>ZC(E.get(".gitignore")?.text??""),E=OA(u,J.level.user),D=NA(C),W=B(C,D),j=L(),T=(A)=>{let G=SA(J.level.cwd,A);if(G!==z&&!G.startsWith(z==="/"?"/":`${z}/`))throw new $(`fatal: ${A}: '${A}' is outside repository at '${z}'. Most things are`);return G===z?"":G.slice(z==="/"?1:z.length+1)},m=(A,G)=>A===""||G===A||G.startsWith(`${A}/`),k=(A,G=E)=>BA(u,G,A,c),s=()=>x(C.index,E).filter((A)=>C.index.has(A.path)),QA=()=>[...E.keys()].filter((A)=>!C.index.has(A)&&!j(A)).sort(),F=(A)=>{let G=LA(A);if(!G)throw new $(`fatal: ambiguous argument '${A}': unknown revision or path not in the working tree.`);return G},LA=(A)=>{let G=/^(.*?)((?:[~^]\d*)*)$/.exec(A),P=G[1]||"HEAD",Q=/^(?:HEAD)?@\{(\d+)\}$/.exec(P),M=Q?C.log[Number(Q[1])]?.id:P==="HEAD"||P==="@"?D:/^stash/.test(P)?null:P==="@{u}"?C.far.get(C.with.get(C.on??"")??""):C.branches.get(P)??C.tags.get(P)??C.far.get(P)??C.far.get(`origin/${P}`)??(/^[0-9a-f]{4,40}$/.test(P)?[...C.commits.keys()].find((R)=>R.startsWith(P)):void 0);for(let[,R,V]of G[2].matchAll(/([~^])(\d*)/g)){let Y=M?C.commits.get(M):void 0;if(R==="^")M=V==="0"?M:Y?.parents[Number(V||1)-1];else for(let U=0;U<Number(V||1);U++)M=M?C.commits.get(M)?.parents[0]:void 0}return M??null},vA=(A)=>{let G=[...NA(C)===A?[C.on?`${S(TA,"HEAD ->")} ${S(n,C.on)}`:S(TA,"HEAD")]:[],...[...C.tags].filter(([,P])=>P===A).map(([P])=>S(GA,`tag: ${P}`)),...[...C.far].filter(([,P])=>P===A).map(([P])=>S(p,P)),...[...C.branches].filter(([P,Q])=>Q===A&&P!==C.on).map(([P])=>S(n,P))];return G.length>0?` ${S(GA,"(")}${G.join(S(GA,", "))}${S(GA,")")}`:""},FA=(A)=>A.map((G)=>{let P=(V)=>V?AC(V.text).slice(0,7):"0000000",Q=(V)=>V&&V.mode&73?"100755":"100644",M=`diff --git a/${G.path} b/${G.path}
${G.kind==="A"?`new file mode ${Q(G.now)}
`:G.kind==="D"?`deleted file mode ${Q(G.was)}
`:Q(G.was)!==Q(G.now)?`old mode ${Q(G.was)}
new mode ${Q(G.now)}
`:""}`;if(G.was?.whole||G.now?.whole)return`${M}Binary files a/${G.path} and b/${G.path} differ
`;let R=HC(G.was?.text??"",G.now?.text??"",G.kind==="A"?"/dev/null":`a/${G.path}`,G.kind==="D"?"/dev/null":`b/${G.path}`);return`${M}${R?`index ${P(G.was)}..${P(G.now)}${G.kind==="M"?` ${Q(G.now)}`:""}
`:""}${R}`}).join(""),KC=(A)=>{let G=sA(HA(A.was?.text??""),HA(A.now?.text??""));return[G.filter((P)=>P.sign==="+").length,G.filter((P)=>P.sign==="-").length]},IA=(A,G)=>{let P=A.map((H)=>[H,...KC(H)]),Q=P.reduce((H,N)=>H+N[1],0),M=P.reduce((H,N)=>H+N[2],0),R=Math.max(0,...A.map((H)=>H.path.length)),V=Math.max(1,...P.map((H)=>H[1]+H[2])),Y=(H)=>V>30?Math.ceil(H/V*30):H,U=G?P.map(([H,N,_])=>` ${H.path.padEnd(R)} | ${String(N+_).padStart(String(V).length)} ${S(n,"+".repeat(Y(N)))}${S(p,"-".repeat(Y(_)))}
`).join(""):"",O=(H,N)=>H>0?`, ${H} ${N}${H===1?"":"s"}`:"";return A.length===0?"":`${U} ${A.length} file${A.length===1?"":"s"} changed${O(Q,"insertion").replace(/s?$/,(H)=>`${H}(+)`)}${O(M,"deletion").replace(/s?$/,(H)=>`${H}(-)`)}
`.replace(/ changed\(\+\)\(-\)/," changed").replace(/changed\(\+\)/,"changed").replace(/\(\+\)\(-\)/,"(+)")},nA=(A,G,P="")=>{let Q=x(B(C,G),A.tree);J.out(`[${C.on??"detached HEAD"}${G===null?" (root-commit)":""} ${g(A.id)}] ${A.say.split(`
`)[0]}
${P}${IA(Q,!1)}${Q.filter((M)=>M.kind!=="M").map((M)=>` ${M.kind==="A"?"create":"delete"} mode ${((M.now??M.was).mode&73)!==0?"100755":"100644"} ${M.path}
`).join("")}`)},JC=(A,G)=>{let P=x(W,A).filter((Q)=>!YA(E.get(Q.path),W.get(Q.path))&&!YA(E.get(Q.path),Q.now)).map((Q)=>Q.path);if(P.length>0)throw new $(`error: Your local changes to the following files would be overwritten by ${G}:
${P.map((Q)=>`	${Q}
`).join("")}Please commit your changes or stash them before you ${G==="checkout"?"switch branches":"merge"}.
Aborting`,1)},bA=(A,G)=>{JC(A,G);let P=new Map(C.index);k(A,W),C.index=new Map([...A]);for(let[Q,M]of P)if(!YA(M,W.get(Q))&&YA(W.get(Q),A.get(Q)))C.index.set(Q,M)},SC=async(A)=>{J.sh.write("/tmp/COMMIT_EDITMSG",A,!1,J.level),await J.run([...(J.level.env.get("GIT_EDITOR")??PA.get("core.editor")??J.level.env.get("EDITOR")??"vi").split(" "),"/tmp/COMMIT_EDITMSG"]);let P=J.sh.read("/tmp/COMMIT_EDITMSG",J.level);return P instanceof Error?"":HA(P).filter((Q)=>!Q.startsWith("#")).join(`
`).trim()},MC=(A,G)=>{let P=o(C.commits,[A]).map((V)=>V.id),Q=o(C.commits,[G]).map((V)=>V.id),M=new Set(P),R=new Set(Q);return[P.filter((V)=>!R.has(V)).length,Q.filter((V)=>!M.has(V)).length]},gA=()=>{let A=C.on?C.with.get(C.on):void 0,G=A?C.far.get(A):void 0;if(!A||!G)return"";let[P,Q]=MC(NA(C),G),M=(R)=>`${R} commit${R===1?"":"s"}`;return P&&Q?`Your branch and '${A}' have diverged,
and have ${P} and ${Q} different commits each, respectively.
  (use "git pull" if you want to integrate the remote branch with yours)
`:P?`Your branch is ahead of '${A}' by ${M(P)}.
  (use "git push" to publish your local commits)
`:Q?`Your branch is behind '${A}' by ${M(Q)}, and can be fast-forwarded.
  (use "git pull" to update your local branch)
`:`Your branch is up to date with '${A}'.
`},tA=()=>[...E].filter(([A,G])=>C.half&&/^<{7} /m.test(G.text)&&/^>{7} /m.test(G.text)&&W.has(A)).map(([A])=>A),PC=(A,G,P={})=>{if(!D)return bA(B(C,A),"merge"),_A(C,A,`merge ${G}: Fast-forward`),0;if(UA(C.commits,D,A))return J.out(`Already up to date.
`),0;let Q=lA(C.commits,D,A);if(Q===D&&P.ff!=="no"&&!P.squash){let V=x(W,B(C,A));return bA(B(C,A),"merge"),J.out(`Updating ${g(D)}..${g(A)}
Fast-forward
${IA(V,!0)}`),_A(C,A,`merge ${G}: Fast-forward`),0}if(P.ff==="only")throw new $("fatal: Not possible to fast-forward, aborting.");let M=qA(B(C,Q),W,B(C,A),["HEAD",G]);JC(M.tree,"merge"),k(M.tree,W);let R=P.say??`Merge branch '${G}'${C.on&&C.on!=="main"?` into ${C.on}`:""}`;if(M.clash.length>0)return C.half={ids:[A],say:R,kind:"merge",rest:[],back:D},C.index=new Map([...M.tree].map(([V,Y])=>M.clash.some(([U])=>U===V)&&W.get(V)?[V,W.get(V)]:[V,Y])),J.out(`${M.clash.map(([V,Y])=>`Auto-merging ${V}
${Y}
`).join("")}Automatic merge failed; fix conflicts and then commit the result.
`),1;if(C.index=new Map(M.tree),P.squash)return J.out(`Squash commit -- not updating HEAD
Automatic merge went well; stopped before committing as requested
`),0;return $A(C,M.tree,i,R,r(),[D,A],`merge ${G}`),J.out(`Merge made by the 'ran' strategy.
${IA(x(W,M.tree),!0)}`),0},uA=(A,G,P)=>{for(let Q=0;Q<A.length;Q++){let M=C.commits.get(A[Q]),R=NA(C),V=B(C,R),Y=B(C,M.parents[0]),U=G==="revert"?qA(M.tree,V,Y,["HEAD",`parent of ${g(M.id)} (${M.say.split(`
`)[0]})`]):qA(Y,V,M.tree,["HEAD",`${g(M.id)} (${M.say.split(`
`)[0]})`]),O=G==="revert"?`Revert "${M.say.split(`
`)[0]}"

This reverts commit ${M.id}.`:M.say;if(BA(u,OA(u,J.level.user),new Map([...[...E].filter(([N])=>!W.has(N)&&!C.index.has(N)),...U.tree]),c),U.clash.length>0)return C.half={ids:[],say:O,kind:G,rest:A.slice(Q+1),back:P},C.index=new Map(V),J.out(U.clash.map(([N,_])=>`Auto-merging ${N}
${_}
`).join("")),J.err(`error: could not ${G==="rebase"?"apply":G==="revert"?"revert":"apply"} ${g(M.id)}... ${M.say.split(`
`)[0]}
hint: Resolve all conflicts, "git add" them, and then run "git ${G} --continue". Or "--abort", and nobody will ask.
`),1;if(C.index=new Map(U.tree),x(V,U.tree).length===0){if(G!=="rebase")return J.out(`The previous cherry-pick is now empty, possibly due to conflict resolution. Or it was empty before.
`),1;continue}let H=$A(C,U.tree,M.who,O,r(),[R],G);if(G!=="rebase")nA(H,R)}return 0},wA=(A)=>{let G=C.half,P=NA(C);if(tA().length>0)throw new $(`error: ${G.kind==="merge"?"Committing":"Continuing"} is not possible because you have unmerged files.
${tA().map((R)=>`U	${R}
`).join("")}fatal: Exiting because of an unresolved conflict.`);C.half=null;let Q=$A(C,C.index,i,A??G.say,r(),[P,...G.ids],G.kind);nA(Q,P);let M=G.rest.length>0?uA(G.rest,G.kind,G.back):0;if(!M&&G.kind==="rebase")J.out(`Successfully rebased and updated ${C.on?`refs/heads/${C.on}`:"detached HEAD"}.
`);return M},oA=()=>{if(!C.half)throw new $(`fatal: There is no ${X} to abort (${X.toUpperCase().replace("-","_")}_HEAD missing).`);let{back:A}=C.half;return C.half=null,BA(u,E,new Map([...[...E].filter(([G])=>!C.index.has(G)&&!W.has(G)),...B(C,A)]),c),C.index=new Map(B(C,A)),_A(C,A,`${X}: abort`),0},DA=(A,G,P)=>{if(P.make&&C.branches.has(A))throw new $(`fatal: a branch named '${A}' already exists`);if(P.make&&!/^[\w][\w./-]*$/.test(A))throw new $(`fatal: '${A}' is not a valid branch name`);if(C.half)throw new $("error: you need to resolve your current index first",1);if(!P.bare&&!P.make&&C.on===A)return J.err(`Already on '${A}'
`),J.out(gA()),0;if(G&&G!==D)bA(B(C,G),"checkout");if(P.bare)C.on=null,C.at=G,J.err(`Note: switching to '${A}'.

You are in 'detached HEAD' state. Sekibanki says that one gets used to it.

HEAD is now at ${g(G)} ${C.commits.get(G).say.split(`
`)[0]}
`);else{let Q=C.on??g(D);if(C.on=A,P.make&&G)C.branches.set(A,G);if(G)C.log.unshift({id:G,what:`checkout: moving from ${Q} to ${A}`});J.err(`Switched to ${P.make?"a new ":""}branch '${A}'
`),J.out(P.make?"":gA())}return 0},EA=(A,G,P)=>{if(G)return DA(A,P?F(P):D,{make:G});let Q=C.branches.get(A),M=C.far.get(`origin/${A}`);if(Q)return DA(A,Q,{});if(A===C.on)return DA(A,null,{});if(M){C.with.set(A,`origin/${A}`);let R=DA(A,M,{make:!0});return J.out(`branch '${A}' set up to track 'origin/${A}'.
`),R}throw new $(`fatal: invalid reference: ${A}`)},rA=(A)=>`${S(GA,`commit ${A.id}`)}${vA(A.id)}
${A.parents.length>1?`Merge: ${A.parents.map(g).join(" ")}
`:""}Author: ${A.who}
Date:   ${A.when}

${A.say.split(`
`).map((G)=>`    ${G}`).join(`
`)}
`,fA=(A="origin")=>{let G=C.remotes.get(A);if(!G)throw new $(`fatal: '${A}' does not appear to be a git repository
fatal: Could not read from remote repository.

Please make sure you have the correct access rights, and that Marisa has not been.`);return[G,t(G)]},QC=(A="origin",G=!0)=>{let[P,Q]=fA(A),M=[];ZA(Q);for(let[R,V]of Q.repo.commits)if(!C.commits.has(R))C.commits.set(R,V);for(let[R,V]of Q.repo.branches){let Y=C.far.get(`${A}/${R}`);if(Y===V)continue;C.far.set(`${A}/${R}`,V),M.push(Y?`   ${g(Y)}..${g(V)}  ${R.padEnd(12)} -> ${A}/${R}`:` * [new branch]      ${R.padEnd(12)} -> ${A}/${R}`)}for(let R of[...C.far.keys()])if(R.startsWith(`${A}/`)&&!Q.repo.branches.has(R.slice(A.length+1)))C.far.delete(R);for(let[R,V]of Q.repo.tags)C.tags.set(R,V);if(M.length>0&&G)J.err(`From ${P.replace(/^git@([^:]+):/,"$1:").replace(/\.git$/,"")}
${M.join(`
`)}
`)};switch(X){case"status":{let A=v(Z),G=x(W,C.index),P=s(),Q=QA(),M=tA(),R=C.on?C.with.get(C.on):void 0,V=R?C.far.get(R):void 0;if(A.has.has("s")||A.has.has("short")||A.has.has("porcelain")){if(A.has.has("b")||A.has.has("branch")){let[_,JA]=MC(D,V??D);J.out(`## ${S(n,C.on??"HEAD (no branch)")}${R?`...${S(p,R)}`:""}${_||JA?` [${[_?`ahead ${S(n,String(_))}`:"",JA?`behind ${S(p,String(JA))}`:""].filter(Boolean).join(", ")}]`:""}
`)}let H=new Map(G.map((_)=>[_.path,_.kind])),N=new Map(P.map((_)=>[_.path,_.kind]));for(let _ of[...new Set([...H.keys(),...N.keys()])].sort())J.out(M.includes(_)?`${S(p,"UU")} ${_}
`:`${S(n,H.get(_)??" ")}${S(p,N.get(_)??" ")} ${_}
`);for(let _ of Q)J.out(`${S(p,"??")} ${_}
`);return 0}let Y={A:"new file:   ",M:"modified:   ",D:"deleted:    "};if(J.out(C.on?`On branch ${C.on}
`:`${S(p,"HEAD detached at")} ${g(C.at)}
`),J.out(gA()?`${gA()}
`:""),!D)J.out(`
No commits yet

`);if(C.half)J.out(M.length>0?`You have unmerged paths.
  (fix conflicts and run "git ${C.half.kind==="merge"?"commit":`${C.half.kind} --continue`}")
  (use "git ${C.half.kind} --abort" to abort the ${C.half.kind})

`:`All conflicts fixed but you are still merging.
  (use "git ${C.half.kind==="merge"?"commit":`${C.half.kind} --continue`}" to conclude ${C.half.kind})

`);let U=G.filter((H)=>!M.includes(H.path));if(U.length>0)J.out(`Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
${U.map((H)=>`	${S(n,`${Y[H.kind]}${H.path}`)}
`).join("")}
`);if(M.length>0)J.out(`Unmerged paths:
  (use "git add <file>..." to mark resolution)
${M.map((H)=>`	${S(p,`both modified:   ${H}`)}
`).join("")}
`);let O=P.filter((H)=>!M.includes(H.path));if(O.length>0)J.out(`Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
${O.map((H)=>`	${S(p,`${Y[H.kind]}${H.path}`)}
`).join("")}
`);if(Q.length>0){let H=[...new Set(Q.map((N)=>N.includes("/")&&![...C.index.keys()].some((_)=>_.startsWith(`${N.split("/")[0]}/`))?`${N.split("/")[0]}/`:N))];J.out(`Untracked files:
  (use "git add <file>..." to include in what will be committed)
${H.map((N)=>`	${S(p,N)}
`).join("")}
`)}if(G.length===0)J.out(P.length>0?`no changes added to commit (use "git add" and/or "git commit -a")
`:Q.length>0?`nothing added to commit but untracked files present (use "git add" to track)
`:D?`nothing to commit, working tree clean
`:`nothing to commit (create/copy files and use "git add" to track)
`);return 0}case"add":{let A=v(Z),G=A.has.has("A")||A.has.has("all")||A.has.has("u"),P=A.rest.length>0?A.rest.map(T):G?[""]:[];if(P.length===0)throw new $(`Nothing specified, nothing added.
hint: Maybe you wanted to say 'git add .'?`,0);for(let[Q,M]of P.entries()){let R=[...new Set([...E.keys(),...C.index.keys()])].filter((Y)=>m(M,Y));if(R.length===0&&M!=="")throw new $(`fatal: pathspec '${A.rest[Q]}' did not match any files`);let V=R.filter((Y)=>!C.index.has(Y)&&j(Y));if(M!==""&&R.length===V.length&&!A.has.has("f"))throw new $(`The following paths are ignored by one of your .gitignore files:
${M}
hint: Use -f if you really want to add them.`,1);for(let Y of R)if(!E.has(Y))C.index.delete(Y);else if((C.index.has(Y)||!j(Y)||A.has.has("f"))&&!(A.has.has("u")&&!C.index.has(Y)))C.index.set(Y,E.get(Y))}if(A.has.has("v"))J.out(x(W,C.index).map((Q)=>`add '${Q.path}'
`).join(""));return 0}case"commit":{let A=v(Z.map((V)=>V.replace(/^--message(=|$)/,"-m").replace(/^--all$/,"-a")),"mFC"),G=Z.flatMap((V,Y)=>/^-[a-zA-Z]*m$/.test(V)||V==="--message"?[Z[Y+1]??""]:/^--message=/.test(V)?[V.slice(10)]:/^-m./.test(V)?[V.slice(2)]:[]),P=A.has.has("amend"),Q=D?C.commits.get(D):null;if(A.has.has("a"))for(let V of s())if(V.now)C.index.set(V.path,V.now);else C.index.delete(V.path);if(C.half)return wA(G.length>0?G.join(`

`):void 0);if(P&&!Q)throw new $("fatal: You have nothing to amend.");if(!P&&x(W,C.index).length===0&&!A.has.has("allow-empty"))return await l(J,["status"]),1;let M=G.length>0?G.join(`

`):P&&A.has.has("no-edit")?Q.say:await SC(`${P?`${Q.say}
`:""}# Say what you have done. Lines with a '#' are for you alone,
# and if you say nothing at all, nothing has happened.
#
# On branch ${C.on??"nothing in particular"}
${x(W,C.index).map((V)=>`#	${V.path}
`).join("")}`);if(!M.trim())throw new $("Aborting commit due to empty commit message.",1);let R=$A(C,C.index,P?Q.who:i,M,r(),P?Q.parents:D?[D]:[],P?"commit (amend)":D?"commit":"commit (initial)");if(!A.has.has("q"))nA(R,P?Q.parents[0]??null:D);return 0}case"log":case"shortlog":{let A=v(Z.map((I)=>/^-\d+$/.test(I)?`-n${I.slice(1)}`:I),"nSG"),G=Z.indexOf("--"),P=G>=0?Z.slice(0,G).filter((I)=>A.rest.includes(I)):A.rest,Q=G>=0?Z.slice(G+1).map(T):[],M=[],R=null;for(let I of P){let b=/^(.*?)\.\.\.?(.*)$/.exec(I);if(b)R=F(b[1]||"HEAD"),M.push(F(b[2]||"HEAD"));else if(LA(I))M.push(F(I));else if(E.has(T(I))||[...W.keys()].some((d)=>m(T(I),d)))Q.push(T(I));else F(I)}if(A.has.has("all"))M=[...C.branches.values(),...C.far.values(),...D?[D]:[]];if(M.length===0)M=[D??""];if(!D&&M[0]==="")throw new $(`fatal: your current branch '${C.on}' does not have any commits yet`);let V=new Set(o(C.commits,[R]).map((I)=>I.id)),Y=A.val.get("author")?.toLowerCase(),U=A.val.get("grep")?.toLowerCase(),O=A.val.get("S"),H=o(C.commits,M).filter((I)=>!V.has(I.id)&&(!Y||I.who.toLowerCase().includes(Y))&&(!U||I.say.toLowerCase().includes(U))&&(!A.has.has("no-merges")||I.parents.length<2)&&(!O||x(B(C,I.parents[0]),I.tree).some((b)=>(b.was?.text??"").split(O).length!==(b.now?.text??"").split(O).length))&&(Q.length===0||x(B(C,I.parents[0]),I.tree).some((b)=>Q.some((d)=>m(d,b.path))))).slice(0,Number(A.val.get("n")??A.val.get("max-count")??1/0));if(A.has.has("reverse"))H.reverse();if(X==="shortlog"){let I=new Map;for(let b of H)I.set(b.who,[...I.get(b.who)??[],b]);return J.out([...I].sort((b,d)=>d[1].length-b[1].length).map(([b,d])=>A.has.has("s")?`${String(d.length).padStart(6)}	${b}
`:`${b} (${d.length}):
${d.map((pA)=>`      ${pA.say.split(`
`)[0]}
`).join("")}
`).join("")),0}let N=A.val.get("format")??A.val.get("pretty")?.replace(/^format:/,""),_=A.has.has("oneline")||N==="oneline",JA=(I)=>N&&!/^(oneline|short|medium|full)$/.test(N)?N.replace(/%(C(?:\(\w+\)|red|green|blue|yellow|reset)|a[nredI]|cr|[hHsbBdDtTpPn%])/g,(b,d)=>({h:g(I.id),H:I.id,s:I.say.split(`
`)[0],b:I.say.split(`
`).slice(2).join(`
`),B:I.say,an:I.who,ae:`${I.who}@kappa-tty`,ar:I.when,ad:I.when,cr:I.when,d:vA(I.id),D:vA(I.id).replace(/^ \(|\)$/g,""),p:I.parents.map(g).join(" "),P:I.parents.join(" "),n:`
`,"%":"%"})[d]??(d[0]==="C"&&J.tty?{red:"\x1B[31m",green:"\x1B[32m",yellow:"\x1B[33m",blue:"\x1B[34m"}[d.replace(/^C\(?|\)$/g,"")]??"\x1B[0m":"")):_?`${S(GA,g(I.id))}${A.has.has("decorate")||J.tty?vA(I.id):""} ${I.say.split(`
`)[0]}`:rA(I),KA=(I)=>{let b=x(B(C,I.parents[0]),I.tree);return I.parents.length>1?"":A.has.has("p")?`
${S(yA,FA(b))}`:A.has.has("stat")?`
${IA(b,!0)}`:A.has.has("name-only")?`
${b.map((d)=>`${d.path}
`).join("")}`:A.has.has("name-status")?`
${b.map((d)=>`${d.kind}	${d.path}
`).join("")}`:""};if(!A.has.has("graph"))return J.out(H.map((I)=>`${JA(I)}${_||N?`
`:""}${KA(I)}`).join(_||N?"":`
`)),0;let MA=[],LC=[p,n,GA,TA,zA],xA=(I,b)=>S(LC[b%5],I);for(let I of H){let b=MA.indexOf(I.id);if(b<0)b=MA.push(I.id)-1;let d=MA.map((WA,jA)=>jA===b?"*":xA("|",jA)).join(" "),pA=`${JA(I)}${KA(I)}`.replace(/\n$/,"").split(`
`),[hA,...WC]=I.parents,XC=hA!==void 0&&MA.some((WA,jA)=>jA!==b&&WA===hA),eA=(WA=MA.length)=>Array.from({length:WA},(jA,DC)=>xA("|",DC)).join(" ");J.out(`${d} ${pA[0]}
`);let mA=MA.length;if(hA===void 0||XC)MA.splice(b,1);else MA[b]=hA;for(let WA of WC)if(!MA.includes(WA))MA.push(WA);if(WC.length>0)J.out(`${eA(mA)}${xA("\\",mA)}
`);else if(XC)J.out(`${eA(mA-1)}${xA("/",mA-1)}
`);for(let WA of pA.slice(1))J.out(`${eA()} ${WA}
`);MA=[...MA]}return 0}case"show":{let A=v(Z),G=A.rest[0]??"HEAD",P=/^([^:]*):(.+)$/.exec(G);if(P){let R=(P[1]?B(C,F(P[1])):C.index).get(P[2].replace(/^\.\//,""));if(!R)throw new $(`fatal: path '${P[2]}' does not exist in '${P[1]}'`);return J.out(R.text),0}let Q=C.commits.get(F(G)),M=x(B(C,Q.parents[0]),Q.tree);return J.out(`${rA(Q)}
${A.has.has("stat")?IA(M,!0):A.has.has("name-only")?M.map((R)=>`${R.path}
`).join(""):S(yA,FA(M))}`),0}case"diff":{let A=v(Z,"U"),G=A.has.has("staged")||A.has.has("cached"),P=[],Q=[];for(let U of A.rest){let O=/^(.*?)(\.\.\.?)(.*)$/.exec(U),H=O?F(O[1]||"HEAD"):null,N=O?F(O[3]||"HEAD"):null;if(O)P.push(O[2]==="..."?lA(C.commits,H,N):H,N);else if(LA(U)&&!E.has(U))P.push(F(U));else Q.push(T(U))}let[M,R]=P,V=new Map([...E].filter(([U])=>C.index.has(U))),Y=(R?x(B(C,M),B(C,R)):G?x(B(C,M??D),C.index):M?x(B(C,M),V):x(C.index,V)).filter((U)=>Q.length===0||Q.some((O)=>m(O,U.path)));if(A.has.has("name-only"))J.out(Y.map((U)=>`${U.path}
`).join(""));else if(A.has.has("name-status"))J.out(Y.map((U)=>`${U.kind}	${U.path}
`).join(""));else if(A.has.has("stat")||A.has.has("shortstat"))J.out(IA(Y,A.has.has("stat")));else if(!A.has.has("quiet"))J.out(S(yA,FA(Y)));return(A.has.has("exit-code")||A.has.has("quiet"))&&Y.length>0?1:0}case"branch":{let A=v(Z,"u"),[G,P]=A.rest;if(A.has.has("d")||A.has.has("D")||A.has.has("delete")){for(let M of A.rest){let R=C.branches.get(M);if(!R)throw new $(`error: branch '${M}' not found.`,1);if(M===C.on)throw new $(`error: Cannot delete branch '${M}' checked out at '${z}'. You are sitting on it`,1);if(!A.has.has("D")&&!UA(C.commits,D,R))throw new $(`error: The branch '${M}' is not fully merged.
If you are sure you want to delete it, run 'git branch -D ${M}'.`,1);C.branches.delete(M),C.with.delete(M),J.out(`Deleted branch ${M} (was ${g(R)}).
`)}return 0}if(A.has.has("m")||A.has.has("M")){let M=P?G:C.on??"",R=P??G??"";if(!R||!C.branches.has(M)&&M!==C.on)throw new $(`error: refname refs/heads/${M} not found`,1);let V=C.branches.get(M);if(C.branches.delete(M),V)C.branches.set(R,V);if(C.on===M)C.on=R;return 0}if(A.has.has("show-current"))return J.out(C.on?`${C.on}
`:""),0;if(A.val.has("u"))return C.with.set(C.on??"",A.val.get("u")),J.out(`branch '${C.on}' set up to track '${A.val.get("u")}'.
`),0;if(G&&!A.has.has("list")){if(C.branches.has(G))throw new $(`fatal: a branch named '${G}' already exists`);return C.branches.set(G,F(P??"HEAD")),0}let Q=(M,R,V,Y)=>`${V?"* ":"  "}${S(V?n:Y,M)}${A.has.has("v")?` ${g(R)} ${C.with.has(M)&&A.has.has("v")?`[${C.with.get(M)}] `:""}${C.commits.get(R).say.split(`
`)[0]}`:""}
`;if(!A.has.has("r"))J.out(`${C.on===null?Q(`(HEAD detached at ${g(C.at)})`,C.at,!0,p):""}${[...C.branches].sort().map(([M,R])=>Q(M,R,M===C.on,(V)=>V)).join("")}`);if(A.has.has("a")||A.has.has("r"))J.out([...C.far].sort().map(([M,R])=>Q(A.has.has("a")?`remotes/${M}`:M,R,!1,p)).join(""));return 0}case"switch":{let A=v(Z,"cC"),G=A.val.get("c")??A.val.get("C")??A.val.get("create");if(G!==void 0)return EA(G,!0,A.rest[0]);if(A.rest[0]==="-")return EA(h(C),!1);if(!A.rest[0])throw new $("fatal: missing branch or commit argument");return A.has.has("detach")?DA(A.rest[0],F(A.rest[0]),{bare:!0}):EA(A.rest[0],!1)}case"checkout":{let A=v(Z,"bB"),G=A.val.get("b")??A.val.get("B"),P=Z.indexOf("--");if(G!==void 0)return EA(G,!0,A.rest[0]);let[Q="",...M]=P>=0&&Z[0]==="--"?["",...Z.slice(1)]:Z[0]==="-"?["-"]:A.rest;if(Q==="-")return EA(h(C),!1);if(Q&&M.length===0&&P<0){if(C.branches.has(Q)||C.far.has(`origin/${Q}`)||Q===C.on)return EA(Q,!1);if(LA(Q))return DA(Q,F(Q),{bare:!0})}let R=M.length>0&&Q&&LA(Q)?B(C,F(Q)):C.index,V=(R===C.index&&Q?[Q,...M]:M).map(T);if(V.length===0)throw new $("fatal: you must specify path(s) to restore");return aA(V,R,!0,R!==C.index)}case"restore":{let A=v(Z,"s"),G=A.val.get("s")??A.val.get("source"),P=A.has.has("staged")||A.has.has("S");if(A.rest.length===0)throw new $("fatal: you must specify path(s) to restore");return aA(A.rest.map(T),G?B(C,F(G)):P?W:C.index,!P||A.has.has("worktree")||A.has.has("W"),P)}case"reset":{let A=v(Z),G=A.has.has("hard")?"hard":A.has.has("soft")?"soft":"mixed",P=A.rest[0],Q=P&&LA(P)?F(P):null,M=(Q?A.rest.slice(1):A.rest).map(T);if(M.length>0)return aA(M,B(C,Q??D),!1,!0);let R=Q??D;if(!R)return 0;if(G==="hard")k(new Map([...[...E].filter(([V])=>!C.index.has(V)&&!W.has(V)),...B(C,R)]));if(G!=="soft")C.index=new Map(B(C,R));if(C.half=null,R!==D)_A(C,R,`reset: moving to ${P}`);if(G==="hard")J.out(`HEAD is now at ${g(R)} ${C.commits.get(R).say.split(`
`)[0]}
`);else if(G==="mixed"&&s().length>0)J.out(`Unstaged changes after reset:
${s().map((V)=>`${V.kind}	${V.path}
`).join("")}`);return 0}case"rm":case"mv":{let A=v(Z);if(X==="mv"){let[G="",P=""]=A.rest,Q=await J.run(["mv",G,P]);if(Q)return Q;let M=OA(u,J.level.user);for(let R of[...C.index.keys()].filter((V)=>m(T(G),V)))if(!M.has(R))C.index.delete(R);for(let[R,V]of M)if(!E.has(R))C.index.set(R,V);return 0}for(let G of A.rest){let P=[...C.index.keys()].filter((Q)=>m(T(G),Q));if(P.length===0)throw new $(`fatal: pathspec '${G}' did not match any files`);if(P.length>1&&!A.has.has("r"))throw new $(`fatal: not removing '${G}' recursively without -r`);for(let Q of P)C.index.delete(Q),J.out(`rm '${Q}'
`);if(!A.has.has("cached"))k(new Map([...E].filter(([Q])=>!P.includes(Q))))}return 0}case"merge":{let A=v(Z,"m");if(A.has.has("abort"))return oA();if(A.has.has("continue")&&C.half)return wA();if(C.half)throw new $(`error: Merging is not possible because you have unmerged files.
fatal: Exiting because of an unresolved conflict.`);let G=A.rest[0]??(C.on?C.with.get(C.on):void 0);if(!G)throw new $("fatal: No remote for the current branch.");return PC(F(G),G,{ff:A.has.has("no-ff")?"no":A.has.has("ff-only")?"only":void 0,say:A.val.get("m"),squash:A.has.has("squash")})}case"rebase":{let A=v(Z);if(A.has.has("abort"))return oA();if(A.has.has("continue")||A.has.has("skip")){if(!C.half)throw new $("fatal: No rebase in progress?");if(A.has.has("continue"))return wA();let P=C.half;return C.half=null,k(new Map([...[...E].filter(([Q])=>!W.has(Q)&&!C.index.has(Q)),...W])),uA(P.rest,"rebase",P.back)}let G=A.rest[0]??(C.on?C.with.get(C.on):void 0);if(!G)throw new $("fatal: There is no tracking information for the current branch.");return VC(F(G))}case"cherry-pick":case"revert":{let A=v(Z);if(A.has.has("abort"))return oA();if(A.has.has("continue"))return C.half?wA():1;if(A.rest.length===0||!D)throw new $(`usage: git ${X} <commit>...`,129);if(s().length+x(W,C.index).length>0)throw new $(`error: your local changes would be overwritten by ${X}.
hint: commit your changes or stash them to proceed.
fatal: ${X} failed`);let G=A.rest.flatMap((P)=>{let Q=/^(.+)\.\.(.+)$/.exec(P),M=new Set(Q?o(C.commits,[F(Q[1])]).map((R)=>R.id):[]);return Q?o(C.commits,[F(Q[2])]).map((R)=>R.id).filter((R)=>!M.has(R)).reverse():[F(P)]});return uA(G,X,D)}case"tag":{let A=v(Z,"m");if(A.has.has("d"))for(let G of A.rest)J.out(C.tags.delete(G)?`Deleted tag '${G}'
`:`error: tag '${G}' not found.
`);else if(A.rest[0]){if(C.tags.has(A.rest[0]))throw new $(`fatal: tag '${A.rest[0]}' already exists`);C.tags.set(A.rest[0],F(A.rest[1]??"HEAD"))}else J.out([...C.tags.keys()].sort().map((G)=>`${G}
`).join(""));return 0}case"stash":{let A=v(Z,"m"),[G="push",P="0"]=A.rest,Q=Number(/\d+/.exec(P)?.[0]??0),M=C.stash[Q];if(G==="push"||G==="save"){let R=new Map([...E].filter(([Y])=>C.index.has(Y)||(A.has.has("u")||A.has.has("include-untracked"))&&!j(Y)));if(!D||x(W,R).length===0&&x(W,C.index).length===0)return J.out(`No local changes to save
`),0;let V=A.val.get("m")??(G==="save"?A.rest.slice(1).join(" "):"");return C.stash.unshift({say:V?`On ${C.on??"nothing"}: ${V}`:`WIP on ${C.on??"nothing"}: ${g(D)} ${C.commits.get(D).say.split(`
`)[0]}`,on:C.on??"",tree:R,base:D}),k(new Map([...[...E].filter(([Y])=>!R.has(Y)&&!C.index.has(Y)),...W])),C.index=new Map(W),J.out(`Saved working directory and index state ${C.stash[0].say}
`),0}if(G==="list")return J.out(C.stash.map((R,V)=>`stash@{${V}}: ${R.say}
`).join("")),0;if(G==="clear")return C.stash.length=0;if(!M)throw new $(C.stash.length===0?"No stash entries found. If it was in the bamboo, nobody will":`error: ${P} is not a valid reference`,1);if(G==="show")return J.out(A.has.has("p")?S(yA,FA(x(B(C,M.base),M.tree))):IA(x(B(C,M.base),M.tree),!0)),0;if(G==="pop"||G==="apply"){let R=qA(B(C,M.base),E,new Map([...[...E].filter(([V])=>!C.index.has(V)&&!M.tree.has(V)),...M.tree]),["Updated upstream","Stashed changes"]);k(R.tree);for(let[V,Y]of R.tree)if(!C.index.has(V)&&M.tree.has(V))C.index.set(V,Y);if(R.clash.length>0)return J.out(`${R.clash.map(([,V])=>`${V}
`).join("")}The stash entry is kept in case you need it again.
`),1;await l(J,["status"])}if(G==="pop"||G==="drop")C.stash.splice(Q,1),J.out(`Dropped refs/stash@{${Q}} (${AC(M.say)})
`);return 0}case"remote":{let A=v(Z),[G,P="",Q=""]=A.rest;if(G==="add"||G==="set-url"){if(G==="add"&&C.remotes.has(P))throw new $(`error: remote ${P} already exists.`,3);C.remotes.set(P,Q)}else if(G==="remove"||G==="rm"){if(!C.remotes.delete(P))throw new $(`error: No such remote: '${P}'`,2);for(let M of[...C.far.keys()])if(M.startsWith(`${P}/`))C.far.delete(M)}else if(G==="get-url")J.out(`${fA(P)[0]}
`);else J.out([...C.remotes].map(([M,R])=>A.has.has("v")?`${M}	${R} (fetch)
${M}	${R} (push)
`:`${M}
`).join(""));return 0}case"fetch":return QC(v(Z).rest[0]),0;case"pull":{let A=v(Z),[G,P]=A.rest;if(C.half)throw new $("error: Pulling is not possible because you have unmerged files.");let Q=P?`${G}/${P}`:C.on?C.with.get(C.on):void 0;if(QC(G),!Q||!C.far.has(Q))throw new $(`There is no tracking information for the current branch.
Please specify which branch you want to merge with.

    git pull <remote> <branch>`,1);let M=C.far.get(Q);return A.has.has("rebase")||A.has.has("r")||C.config.get("pull.rebase")==="true"||PA.get("pull.rebase")==="true"?VC(M):PC(M,Q,{ff:A.has.has("ff-only")?"only":void 0,say:`Merge branch '${Q.split("/").slice(1).join("/")}' of ${fA(G)[0].replace(/\.git$/,"")}`})}case"push":return UC(Z);case"reflog":return J.out(C.log.map((A,G)=>`${S(GA,g(A.id))} HEAD@{${G}}: ${A.what}
`).join("")),0;case"blame":{let A=T(v(Z,"L").rest.pop()??"");if(!W.has(A))throw new $(`fatal: no such path '${A}' in HEAD`);let G=o(C.commits,[D]).filter((M,R,V)=>R===V.length-1||!YA(M.tree.get(A),B(C,M.parents[0]).get(A))).reverse(),P=[];for(let M of G)P=sA(P.map(([,R])=>R),HA(M.tree.get(A)?.text??"")).filter((R)=>R.sign!=="-").map((R)=>R.sign===" "?P[R.a]:[M,R.text]);let Q=Math.max(...P.map(([M])=>M.who.length),0);return J.out(P.map(([M,R],V)=>`${S(GA,M.id.slice(0,8))} (${M.who.padEnd(Q)} ${M.when.padEnd(14)} ${String(V+1).padStart(String(P.length).length)}) ${R}
`).join("")),0}case"grep":{let A=v(Z,"e"),G=[...E].filter(([Q,M])=>C.index.has(Q)&&!M.whole),P=!1;for(let[Q,M]of G)for(let[R,V]of HA(M.text).entries())if((A.has.has("i")?V.toLowerCase():V).includes(A.has.has("i")?(A.rest[0]??"").toLowerCase():A.rest[0]??""))P=!0,J.out(`${S(XA,Q)}:${A.has.has("n")?`${R+1}:`:""}${V}
`);return P?0:1}case"ls-files":{let A=v(Z);return J.out((A.has.has("o")||A.has.has("others")?QA():A.has.has("m")?s().map((G)=>G.path):[...C.index.keys()].sort()).map((G)=>`${G}
`).join("")),0}case"rev-parse":{let A=v(Z);return J.out(`${A.has.has("show-toplevel")?z:A.has.has("git-dir")?`${z}/.git`:A.has.has("is-inside-work-tree")?"true":A.has.has("abbrev-ref")?C.on??"HEAD":A.has.has("short")?g(F(A.rest[0]??"HEAD")):F(A.rest[0]??"HEAD")}
`),0}case"rev-list":{let A=o(C.commits,[F(v(Z).rest[0]??"HEAD")]);return J.out(Z.includes("--count")?`${A.length}
`:A.map((G)=>`${G.id}
`).join("")),0}case"describe":{let A=o(C.commits,[D]),G=A.findIndex((Q)=>[...C.tags.values()].includes(Q.id));if(G<0&&!Z.includes("--always"))throw new $("fatal: No names found, cannot describe anything. It is grey, and has a door in it");let P=[...C.tags].find(([,Q])=>Q===A[G]?.id)?.[0];return J.out(G<0?`${g(D)}
`:G===0?`${P}
`:`${P}-${G}-g${g(D)}
`),0}case"clean":{let A=v(Z),G=QA();if(!A.has.has("f")&&!A.has.has("n"))throw new $("fatal: clean.requireForce defaults to true and neither -n nor -f given; refusing to clean. Reimu says the same");if(J.out(G.map((P)=>`${A.has.has("n")?"Would remove":"Removing"} ${P}
`).join("")),!A.has.has("n"))k(new Map([...E].filter(([P])=>!G.includes(P))));return 0}case"apply":case"am":{let A=v(Z),G=A.rest[0]?J.sh.read(A.rest[0],J.level):J.stdin??"";if(G instanceof Error)throw new $(`error: can't open patch '${A.rest[0]}': ${G.message}`);let P=new Map(E);for(let Q of G.split(/^(?=diff --git )/m)){let M=/^\+\+\+ (?:b\/)?(\S+)/m.exec(Q)?.[1],R=/^--- (?:a\/)?(\S+)/m.exec(Q)?.[1],V=M==="/dev/null"?R:M;if(!V)continue;let Y=Q.split(/^(?=@@ )/m).slice(1).map((O)=>O.replace(/\n$/,"").split(`
`)),U=IC(E.get(V)?.text??"",Y);if(U===null)throw new $(`error: patch failed: ${V}:1
error: ${V}: patch does not apply`,1);if(M==="/dev/null")P.delete(V);else P.set(V,{text:U,mode:E.get(V)?.mode??420})}return k(P),0}case"bisect":{let A=v(Z),G=o(C.commits,[D]).filter((Q)=>Q.who==="cirno");if(A.rest[0]==="start"||!A.rest[0])return J.out(`status: waiting for both good and bad commits
(There is a quicker way, but it would be rude to say it before anybody has looked)
`),0;if(A.rest[0]==="reset")return 0;let P=G[0]??C.commits.get(D??"");if(P)J.out(`${P.id} is the first bad commit
${rA(P)}`);return 0}case"gc":case"fsck":case"prune":return J.out(`Enumerating objects: ${C.commits.size*3}, done.
Counting objects: 100%, done.
${XA("(Reimu collected them. There was a coin in one)")}
`),0;case"lfs":return J.out(`git-lfs/9.9 (Suika carries the large ones)
`),0;case"submodule":case"worktree":case"filter-branch":case"bundle":throw new $(`git ${X}: Alice does this with seven strings. There is a doll for it, and it is not for lending`,1)}let RC="add bisect blame branch checkout cherry-pick clean clone commit config describe diff fetch grep init log merge mv pull push rebase reflog remote reset restore revert rm show stash status switch tag".split(" ").find((A)=>[...A].sort().join("")===[...X].sort().join("")||A.length>3&&(A.startsWith(X.slice(0,3))||A.endsWith(X.slice(-3))));throw new $(`git: '${X}' is not a git command. It may be a spell card.${RC?`

The most similar command is
	${RC}`:""}`,1);function aA(A,G,P,Q){let M=new Map(E);for(let R of A){let V=[...new Set([...G.keys(),...C.index.keys()])].filter((Y)=>m(R,Y));if(V.length===0)throw new $(`error: pathspec '${R}' did not match any file(s) known to git`,1);for(let Y of V){let U=G.get(Y);if(Q)U?C.index.set(Y,U):C.index.delete(Y);if(P)U?M.set(Y,U):M.delete(Y)}}if(P)k(M);return 0}function VC(A){if(!D)return 0;if(s().length+x(W,C.index).length>0)throw new $(`error: cannot rebase: You have unstaged changes.
error: Please commit or stash them.`,1);if(UA(C.commits,D,A))return J.out(`Current branch ${C.on??"HEAD"} is up to date.
`),0;let G=new Set(o(C.commits,[A]).map((M)=>M.id)),P=o(C.commits,[D]).filter((M)=>!G.has(M.id)&&M.parents.length<2).map((M)=>M.id).reverse();bA(B(C,A),"merge"),_A(C,A,`rebase (start): checkout ${g(A)}`);let Q=uA(P,"rebase",D);if(!Q)J.out(`Successfully rebased and updated ${C.on?`refs/heads/${C.on}`:"detached HEAD"}.
`);return Q}function UC(A){let G=v(A),P=G.rest[0]??"origin",[Q,M]=fA(P),R=["f","force","force-with-lease"].some((_)=>G.has.has(_)),V=Q.replace(/\.git$/,"");if(G.has.has("delete")||G.has.has("d")){let _=G.rest[1]??"";if(_==="main"||!M.repo.branches.delete(_))throw new $(`error: unable to delete '${_}': ${_==="main"?"remote: Keine is standing on it":"remote ref does not exist"}
error: failed to push some refs to '${V}'`,1);return C.far.delete(`${P}/${_}`),J.err(`To ${Q}
 - [deleted]         ${_}
`),0}if(G.has.has("tags"))for(let[_,JA]of C.tags)M.repo.tags.set(_,JA),J.err(` * [new tag]         ${_} -> ${_}
`);let Y=(G.rest[1]??C.on??"").split(":"),U=Y[0]==="HEAD"?C.on:Y[0],O=Y[1]??(U||""),H=C.branches.get(U);if(!H)throw new $(U?`error: src refspec ${U} does not match any
error: failed to push some refs to '${V}'`:"fatal: You are not currently on a branch.",1);if(!G.rest[1]&&!C.with.has(U)&&!G.has.has("u")&&!G.has.has("set-upstream"))throw new $(`fatal: The current branch ${U} has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream origin ${U}
`);let N=M.repo.branches.get(O);if(N===H)J.err(`Everything up-to-date
`);else if(N&&!R&&!UA(C.commits,H,N))throw new $(`To ${Q}
 ! ${S(p,"[rejected]")}        ${U} -> ${O} (${C.commits.has(N)?"non-fast-forward":"fetch first"})
error: failed to push some refs to '${V}'
hint: Updates were rejected because somebody was there before you. It is usually Marisa.
hint: 'git pull' before pushing again.`,1);else{let _=o(C.commits,[H]).filter((KA)=>!M.repo.commits.has(KA.id)).reverse(),JA=_.length*3;for(let KA of _)M.repo.commits.set(KA.id,KA);M.repo.branches.set(O,H),J.err(`Enumerating objects: ${JA}, done.
Writing objects: 100% (${JA}/${JA}), done.
${O!=="main"&&!N?`remote:
remote: Create a pull request for '${O}' with:
remote:      gh pr create
remote:
`:""}${N&&!UA(C.commits,H,N)?`remote: Keine saw that. She has a very good memory, and it is nearly lunch.
`:""}To ${Q}
${!N?` * [new branch]      ${U} -> ${O}`:UA(C.commits,H,N)?`   ${g(N)}..${g(H)}  ${U} -> ${O}`:` + ${g(N)}...${g(H)} ${U} -> ${O} (forced update)`}
`)}if(C.far.set(`${P}/${O}`,H),G.has.has("u")||G.has.has("set-upstream"))C.with.set(U,`${P}/${O}`),J.out(`branch '${U}' set up to track '${P}/${O}'.
`);return 0}}let h=(J)=>/^checkout: moving from (\S+) to/.exec(J.log.find((q)=>q.what.startsWith("checkout: moving"))?.what??"")?.[1]??J.on??"main";async function CA(J,q){let K=v(q,"bo"),y=K.rest[0];if(!y)throw new $("fatal: You must specify a repository to clone.",129);let X=K.rest[1]??kA(y.replace(/\/+$/,"")).replace(/\.git$/,""),Z=SA(J.level.cwd,X),S=J.sh.at(Z,J.level);if(typeof S!=="string"&&(S.kind!=="dir"||dA(S).size>0))throw new $(`fatal: destination path '${X}' already exists and is not an empty directory.`);let c=J.sh.at(y,J.level),f=typeof c==="string"?null:dA(c).get(".git")?.repo;if(typeof c!=="string"&&!f)throw new $(`fatal: repository '${y}' does not exist`);if(J.err(`Cloning into '${X}'...
`),/^(https?:|git@|ssh:)/.test(y))await J.io.sleep(J.tty?500:0);let u=f?null:t(y),z=$C(f??u.repo),C=z.commits.size*3;if(u)J.err(`remote: Enumerating objects: ${C}, done.
remote: Total ${C} (delta 9), reused 9 (delta 9)
Receiving objects: 100% (${C}/${C}), ${C}.09 KiB | 9.99 MiB/s, done.
${X==="grimoire"?`remote: warning: 9999 lines of this are Patchouli's
`:""}`);if(z.remotes=new Map([["origin",/^[\w-]+(\/[\w-]+)?$/.test(y)&&!f?`git@github.com:${y}.git`:f?Z:y]]),f)VA.set(kA(Z).toLowerCase(),{about:"",repo:f,later:[],pulls:[],issues:[]});z.far=new Map([...z.branches].map(([W,j])=>[`origin/${W}`,j]));let e=K.val.get("b")??"main",i=z.branches.get(e);if(!i&&z.commits.size>0)throw new $(`fatal: Remote branch ${e} not found in upstream origin`);Object.assign(z,{on:e,at:null,stash:[],half:null,branches:new Map(i?[[e,i]]:[]),with:new Map([[e,`origin/${e}`]]),log:i?[{id:i,what:`clone: from ${y}`}]:[],index:new Map(B(z,i))});let L=typeof S==="string"?await J.run(["mkdir","-p",Z]):0,E=J.sh.at(Z,J.level);if(L||typeof E==="string")return L||1;BA(E,new Map,B(z,i),J.level.user);let D=J.sh.put(SA(Z,".git"),GC(z,J.level.user),J.level);if(D)throw new $(`fatal: could not create work tree dir '${X}': ${D}`);return 0}let a={keine:"Approved. She has put a small flower on it",cirno:'Approved: "9/10"',marisa:'Commented: "nice. mine now, ze"'};return{"(git":w,gh:async(J)=>{let[q="",K="",...y]=J.args,X=v(y,"tbBH"),Z=Number(X.rest[0]??0),S=(W,j=1)=>(J.err(`${W}
`),j);if(q==="auth")return K==="status"?(J.out(`github.com
  - Logged in to github.com as ${AA.name()} (keyring; Kogasa has it)
  - Token scopes: 'repo', 'tea'
`),0):(J.out(`! You are logged in already. One does not get out of here as easily as that.
`),0);if(q==="repo"&&K==="clone")return w({...J,name:"git",args:["clone",...y]});if(q==="repo"&&K==="list")return J.out(Object.keys(iA).map((W)=>`${W.padEnd(20)} ${XA(t(W).about)}
`).join("")),0;if(!["repo","pr","issue","run","browse"].includes(q))return S(`Work with whoever is on the other side.

USAGE
  gh pr <create|list|view|diff|checks|checkout|merge|close>
  gh issue <create|list|view|close>
  gh repo <clone|list|view>
  gh run <list|watch>
  gh auth status`);let c=cA(J),f=c?.repo.remotes.get("origin");if(!c||!f)return S("no git remotes found. gh does not know whom to ask");let u=t(f),z=c.repo,C=u.repo,e=()=>Math.max(0,...u.pulls.map((W)=>W.n),...u.issues.map((W)=>W.n))+1,i=async(W)=>{let j=B(C,W);if(!/^test:/m.test(j.get("Makefile")?.text??""))return null;let T=`/tmp/ci-${g(W)}`,m={...J.level,cwd:T,env:new Map(J.level.env)};await J.run(["mkdir","-p",T]);let k=J.sh.at(T,J.level);if(typeof k==="string")return null;BA(k,OA(k,J.level.user),j,J.level.user);let s="",QA=await J.sh.exec(["make","test"],{...J,level:m,stdin:null,tty:!1,deep:3,run:void 0,out:(F)=>void(s+=F),err:(F)=>void(s+=F)});return await J.run(["rm","-rf",T]),{ok:QA===0,said:s}};if(q==="browse")return J.out(`Opening ${f} in your browser. It is a picture scroll.
`),0;if(q==="repo")return J.out(`${GA(f.replace(/^.*[:/](.+\/.+?)(\.git)?$/,"$1"))}
${u.about}

${B(C,C.branches.get("main")).get("README.md")?.text??""}`),0;if(q==="run"){let W=C.branches.get(z.on??"main")??C.branches.get("main"),j=C.commits.get(W).say.split(`
`)[0];if(K==="watch"&&J.tty)for(let m of["Set up job","Checkout. Marisa had it, and has given it back","make test"])J.out(`${XA("*")} ${m}
`),await J.io.sleep(700);let T=await i(W);if(!T)return J.out(`no runs found. There is no 'test' in the Makefile, or no Makefile
`),0;return J.out(`${K==="watch"?T.said:""}${T.ok?n("ok  "):p("X   ")} ${j}  ${XA(`ci  ${z.on??"main"}  push  ${T.ok?"9s":"0s"}`)}
`),T.ok||K!=="watch"?0:1}if(q==="issue"){let W=u.issues.find((j)=>j.n===Z);if(K==="list"||K==="status"||!K){let j=u.issues.filter((T)=>T.open||X.has.has("a"));J.out(j.length>0?j.map((T)=>`${n(`#${T.n}`)}	${T.title}	${XA(T.who)}
`).join(""):`There are no open issues. Give it a week
`)}else if(K==="create"){let j=X.val.get("t")??X.val.get("title")??await J.io.ask("Title: ")??"";if(!j)return S("an issue needs a title. In this country they are called incidents, and get one from Akyuu");u.issues.push({n:e(),title:j,body:X.val.get("b")??X.val.get("body")??"",who:"you",open:!0}),J.out(`${f.replace(/\.git$/,"")}/issues/${u.issues[u.issues.length-1].n}
`)}else if(!W)return S(`GraphQL: Could not resolve to an issue with the number of ${X.rest[0]??"nothing"}.`);else if(K==="close")W.open=!1,J.out(`${p("ok")} Closed issue #${W.n} (${W.title})
`);else J.out(`${GA(W.title)} #${W.n}
${W.open?n("Open"):zA("Closed")} - ${W.who}

  ${W.body.replace(/\n/g,`
  `)}
`);return 0}let L=Z?u.pulls.find((W)=>W.n===Z):[...u.pulls].reverse().find((W)=>W.from===z.on);if(K==="list"||!K||K==="status"){let W=u.pulls.filter((j)=>j.state===(X.val.get("s")??X.val.get("state")??"open")||X.val.get("state")==="all");return J.out(W.length>0?W.map((j)=>`${n(`#${j.n}`)}	${j.title}	${TA(j.from)}	${XA(j.who)}
`).join(""):`There are no open pull requests
`),0}if(K==="create"){let W=z.on??"",j=X.val.get("B")??X.val.get("base")??"main",T=C.branches.get(W);if(W===j||!W)return S(`must be on a branch named differently than "${j}". git switch -c SOMETHING`);if(!T||T!==z.branches.get(W))return S(`must first push the current branch to a remote: git push -u origin ${W}`);if(L&&L.state==="open")return S(`a pull request for branch "${W}" into branch "${j}" already exists: #${L.n}`);let m=C.commits.get(T),k=X.has.has("f")||X.has.has("fill"),s=X.val.get("t")??X.val.get("title")??(k?m.say.split(`
`)[0]:await J.io.ask(`Title (${m.say.split(`
`)[0]}): `)||m.say.split(`
`)[0]),QA={n:e(),title:s,body:X.val.get("b")??X.val.get("body")??"",from:W,into:j,who:"you",state:"open",said:[]};u.pulls.push(QA),J.err(`
Creating pull request for ${W} into ${j} in ${f.replace(/^.*:/,"").replace(/\.git$/,"")}

`),J.out(`${f.replace(/^git@([^:]+):/,"https://$1/").replace(/\.git$/,"")}/pull/${QA.n}
`);let F=await i(T);return QA.said.push(...F&&!F.ok?["keine: Requested changes. The tests do not pass, and she has underlined it twice"]:[`keine: ${a.keine}`,`cirno: ${a.cirno}`],`marisa: ${a.marisa}`),0}if(!L)return S(Z?`GraphQL: Could not resolve to a PullRequest with the number of ${Z}.`:`no pull requests found for branch "${z.on}"`);let E=C.branches.get(L.from),D=E?lA(C.commits,C.branches.get(L.into),E):null;switch(K){case"view":return J.out(`${GA(L.title)} #${L.n}
${L.state==="open"?n("Open"):L.state==="merged"?zA("Merged"):p("Closed")} - ${L.who} ${L.who==="you"?"want":"wants"} to merge into ${L.into} from ${L.from}

${L.body?`  ${L.body}

`:""}${L.said.map((W)=>`  ${W}
`).join("")}`),0;case"diff":return E?w({...J,name:"git",args:["diff",g(D),g(E)]}):1;case"checks":{let W=E?await i(E):null;return J.out(W?`${W.ok?n("ok  "):p("X   ")} make test
${W.ok?"":XA(W.said)}`:`no checks reported. Nobody has looked
`),W&&!W.ok?1:0}case"checkout":return await w({...J,name:"git",args:["fetch"]}),w({...J,name:"git",args:["switch",L.from]});case"close":return L.state="closed",J.out(`${p("ok")} Closed pull request #${L.n} (${L.title})
`),0;case"merge":{if(L.state!=="open")return S(`Pull request #${L.n} was already ${L.state}`);let W=E?await i(E):null;if(!E)return S("the branch is gone. It was there a moment ago. It is usually Marisa");if(W&&!W.ok&&!X.has.has("admin"))return S(`X Pull request #${L.n} is not mergeable: the base branch policy prohibits the merge.
  Keine wants the tests to pass first. 'gh pr checks' says which
  (To use administrator privileges, add the '--admin' flag. She will know.)`);let j=C.branches.get(L.into),T=qA(B(C,D),B(C,j),B(C,E),[L.into,L.from]);if(T.clash.length>0)return S(`X Pull request #${L.n} is not mergeable: the merge commit cannot be cleanly created.`);C.on=L.into;let m=X.has.has("s")||X.has.has("squash"),k=$A(C,T.tree,m?L.who:"keine",m?`${L.title} (#${L.n})`:`Merge pull request #${L.n} from ${L.from}

${L.title}`,r(),m?[j]:[j,E]);L.state="merged",J.out(`${zA("ok")} ${m?"Squashed and merged":"Merged"} pull request #${L.n} (${L.title})
`);for(let s of u.issues)if(new RegExp(`(close|fix|resolve)[sd]?:? #${s.n}\\b`,"i").test(`${L.title} ${L.body} ${o(C.commits,[k.id]).slice(0,9).map((QA)=>QA.say).join(" ")}`))s.open=!1;if(X.has.has("d")||X.has.has("delete-branch")){if(C.branches.delete(L.from),z.on===L.from)await w({...J,name:"git",args:["switch",L.into]});if(z.far.delete(`origin/${L.from}`),z.branches.delete(L.from))J.out(`${p("ok")} Deleted branch ${L.from} and switched to branch ${L.into}
`);await w({...J,name:"git",args:["pull"]})}return AA.fireworks(1),0}}return S(`unknown command "${K}" for "gh pr"`)}}};export{EC as woven,OC as shelf};
