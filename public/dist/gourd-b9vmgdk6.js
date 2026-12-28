import{Bd as Qq,Cd as s,Dd as Rq,Ed as Tq,Gd as Uq,me as h,ne as i,oe as Fq,pd as E,qd as A,rd as d,re as R,sd as Pq,se as Vq,te as r,vd as u,ve as D}from"./main-vsyp5nkv.js";import"./main-vy8cccjz.js";import"./main-chk8drea.js";var v=1048576,$q="[ awk basename cat chmod clear cp cut date dirname du echo env expr false find grep gzip gunzip head hostname id ln ls md5sum mkdir mktemp mv nl printf ps pwd realpath rev rm rmdir sed seq sh sha256sum sleep sort stat tac tail tar tee touch tr tree true uniq vi wc which whoami xargs xxd yes".split(" "),t=(n)=>({...A(n),mode:493}),b={"hello-gensokyo":[0.01,"says hello",()=>({hello:t(`#!/bin/sh
echo
echo 'Hello from the gourd!'
echo 'This message shows that somebody in there is awake.'
echo
echo 'To get here, it went like this:'
echo ' 1. You asked Suika.'
echo ' 2. Suika looked in the gourd, and it was not in there.'
echo ' 3. So she pulled it out of a festival, somewhere.'
echo ' 4. It was very small then. It still is.'
echo
echo 'To try something more ambitious:  docker run -it alpine sh'
`)}),["/hello"]],alpine:[7.8,"a mountain, with nothing on it",()=>({"etc-os":A(`NAME="Youkai Mountain"
ID=alpine
VERSION_ID=3.99
PRETTY_NAME="Youkai Mountain v3.99 (keep out)"
`)}),["sh"]],ubuntu:[78,"humanity towards others, says Byakuren",()=>({"etc-os":A(`NAME="Myouren Temple"
VERSION="26.04 LTS (Lenient Tiger Saint)"
ID=ubuntu
`)}),["bash"]],debian:[117,"stable. Has been for a thousand years",()=>({"etc-os":A(`PRETTY_NAME="Eientei GNU/Linux 13 (imperishable)"
ID=debian
`)}),["bash"]],nginx:[192,"stands at a gate",()=>({srv:E({"index.html":A(`<h1>Welcome to the gate!</h1>
<p>If you see this page, Meiling is asleep.</p>
`)}),start:t(`#!/bin/sh
echo 'meiling: using the "tai-chi" event method'
echo 'meiling: start worker processes'
echo 'meiling: worker process 9 fell asleep on signal 0'
`)}),["/start"]],redis:[138,"remembers everything until it is switched off",()=>({start:t(`#!/bin/sh
echo '9:M * oO0OoO0OoO0Oo Akyuu is starting oO0OoO0OoO0Oo'
echo '9:M * Ready to accept connections. And tea'
`)}),["/start"]],postgres:[454,"an elephant. It never forgets, and Akyuu is jealous",()=>({start:t(`#!/bin/sh
echo 'LOG:  database system was shut down at the end of the last life'
echo 'LOG:  database system is ready to accept connections'
`)}),["/start"]],python:[1020,"a snake",()=>({}),["python3"]],node:[1100,"a frog",()=>({start:t(`#!/bin/sh
echo ribbit
`)}),["/start"]]},Sq=(n,W=[])=>{let{"etc-os":U,...O}=n,M=(L)=>({kind:"file",mode:493,owner:"root",prog:L==="bash"?"sh":L,text:`ELF kappa ${L}, small
`});return E({bin:E(Object.fromEntries([...$q.filter((L)=>L!=="["),"bash",...W].map((L)=>[L,M(L)]))),dev:E({null:{kind:"dev",mode:438,owner:"root",text:"",write:()=>null}}),etc:E({hostname:A(`gourd
`),"os-release":U??A(`NAME="Gourd"
ID=gourd
`),passwd:A(`root:x:0:0:root:/root:/bin/sh
`)}),home:E({}),root:E({},"root",448),tmp:E({},"root",1023),usr:E({}),var:E({log:E({})}),"sake.txt":A(`The gourd never runs dry. Please put the stopper back.
`),...O})},jq=(n)=>{let W=[],U=[],O=0,M=1945.6*v,L=!1,x=(q)=>(h(`${q}${O++}`)+h(`${O}${q}`)).slice(0,12),w=(q)=>{let[P="",F="latest"]=q.replace(/^docker\.io\/(library\/)?/,"").split(":");return[P,F]},p=(q)=>W.find((P)=>`${P.name}:${P.tag}`===w(q).join(":")||q.length>2&&P.id.startsWith(q)),j=(q)=>U.find((P)=>P.name===q||q.length>1&&P.id.startsWith(q)),a=(q,P,F)=>{let C=b[q];if(!C)return null;let T={id:x(q),name:q,tag:P,size:C[0]*v,root:()=>Sq(C[2](),q==="python"?["python3","python"]:[]),cmd:C[3],env:{},dir:"/",layers:[C[1]],age:F};return W.push(T),T},Gq=(q)=>void(q.up=!0),Wq=()=>{if(L)return;L=!0;for(let[q,P,F,C,T,Q,X]of[["nginx","latest","3 weeks ago","gatekeeper","/start",!0,"0.0.0.0:80->80/tcp"],["redis","9","2 months ago","akyuu-cache","/start",!0,"6379/tcp"],["ubuntu","22.04","2 years ago","delete_me_later","bash",!1,""]]){let Y=a(q,P,F);U.push({id:x(C),name:C,image:`${q}:${P}`,cmd:[T],root:Y.root(),env:{},dir:"/",up:Q,code:Q?0:137,ports:X,logs:q==="nginx"?`meiling: start worker processes
meiling: worker process 9 fell asleep on signal 0
`:q==="redis"?`9:M * Ready to accept connections. And tea
`:""})}W.push({...a("node","18","3 years ago"),name:"<none>",tag:"<none>",id:x("none")})},Xq=()=>({...E(()=>new Map([["overlay2",E(()=>new Map(W.map((q)=>[q.id,{...A(`${q.name}:${q.tag}
`),size:Math.round(q.size)}])))],["buildkit",{...A(`(crumbs)
`),size:Math.round(M)}]])),mode:493}),e=(q,P)=>({user:"root",cwd:P.dir,root:P.root,env:new Map(Object.entries({PATH:"/usr/local/bin:/bin:/usr/bin",HOME:"/root",USER:"root",HOSTNAME:P.id,TERM:q.level.env.get("TERM")??"xterm",...P.env}))}),c=async(q,P,F,C)=>{let T=e(q,P);if(typeof q.sh.at(P.dir,T)==="string")T.cwd="/";if(typeof q.sh.which(F[0]??"",T)==="string")return q.err(`docker: Error response from Suika: exec: "${F[0]??""}": executable file not found in $PATH. The gourd is not that large.
`),127;if(C&&q.tty&&F.length===1&&/^(ba)?sh$/.test(F[0]))return q.sh.push("root",T,T.cwd),0;return q.run(F,T)},qq=async(q,P)=>{let[F,C]=w(P),T=b[F==="hello-world"?"hello-gensokyo":F];if(!T)return q.err(`Error response from Suika: pull access denied for ${F}, repository does not exist or may require 'docker login'. She has looked. There is ${Object.keys(b).join(", ")}
`),null;q.out(`${C}: Pulling from festival/${F}
`);for(let Q=0;Q<Math.min(4,1+Math.floor(T[0]/90));Q++)if(q.out(`${h(`${F}${Q}`).slice(0,12)}: Pull complete
`),q.tty)await q.io.sleep(260);return q.out(`Digest: sha256:${h(F).repeat(4)}
Status: Downloaded newer image for ${F}:${C}
`),a(F==="hello-world"?"hello-gensokyo":F,C,"a festival ago")&&Object.assign(W[W.length-1],{name:F})},zq=async(q,P)=>{let F={it:!1,rm:!1,back:!1,name:"",dir:"",ports:"",env:{}},C=0;for(;C<P.length&&P[C][0]==="-";C++){let J=P[C],[K,Z]=J.startsWith("--")&&J.includes("=")?[J.slice(0,J.indexOf("=")),J.slice(J.indexOf("=")+1)]:[J,""],_=()=>Z||P[++C]||"";if(/^-[itd]+$/.test(K))F.it||=/[it]/.test(K),F.back||=K.includes("d");else if(K==="--rm")F.rm=!0;else if(K==="--interactive"||K==="--tty")F.it=!0;else if(K==="--detach")F.back=!0;else if(K==="--name")F.name=_();else if(K==="-w"||K==="--workdir")F.dir=_();else if(K==="-p"||K==="--publish")F.ports=_().replace(/^(\d+):(\d+)$/,"0.0.0.0:$1->$2/tcp");else if(K==="-e"||K==="--env"){let[y,...S]=_().split("=");F.env[y]=S.join("=")}else if(K==="-v"||K==="--volume"||K==="--mount")return _(),R(q,K,'Suika: "No. What is out there stays out there. Last time somebody put a whole mountain in, and the shrine got wet."')+124;else if(K==="--privileged"||K==="--pid"||K==="--cap-add")return R(q,K,'Suika: "Everybody in here is equally small."')+124;else if(/^--(network|restart|memory|cpus|platform|hostname|entrypoint|user)$/.test(K))_();else if(K==="-u"||K==="-m"||K==="-h")_();else return R(q,"run",`unknown flag: ${K}`)+124}let T=P[C],Q=P.slice(C+1);if(!T)return R(q,"run","requires at least 1 argument. Try: docker run hello-gensokyo");if(F.name&&j(F.name))return R(q,"Error response from Suika",`Conflict. The name "/${F.name}" is already in use. She calls everybody by name, and gets confused`)+124;let X=p(T);if(!X){q.err(`Unable to find image '${w(T).join(":")}' locally
`);let J=await qq(q,T);if(!J)return 125;X=J}if(U.length>=24)return R(q,"Error response from Suika","the gourd is full. 'docker system prune' lets some of it out")+124;let Y=["drunken","festive","tiny","misty","horned","dense","gigantic"],V=["suika","yuugi","kasen","cirno","sukuna","tewi","rin"],I=x(T),G={id:I,name:F.name||`${Y[O%Y.length]}_${V[O*3%V.length]}${j(`${Y[O%Y.length]}_${V[O*3%V.length]}`)?O:""}`,image:`${X.name}:${X.tag}`,cmd:Q.length>0?Q:X.cmd,root:X.root(),env:{...X.env,...F.env},dir:F.dir||X.dir,up:!0,code:0,ports:F.ports,logs:""};U.push(G);let $=d(G.root).get("etc");if($)d($).set("hostname",A(`${I}
`));let z=(J)=>void(G.logs=(G.logs+J).slice(-20000));if(F.back){let J=await c({...q,tty:!1,run:(K,Z)=>q.sh.exec(K,{...q,level:Z??q.level,stdin:{rest:""},tty:!1,deep:3,run:void 0,out:z,err:z}),err:z},G,G.cmd,!1);return G.up=J===0&&/^\/start$/.test(G.cmd[0])||/sleep|yes/.test(G.cmd[0]),G.code=J,q.out(`${I}${h(I).repeat(3)}
`),0}let B=q.sh.levels.length,H=await c({...q,run:(J,K)=>q.sh.exec(J,{...q,level:K??q.level,stdin:q.stdin===null?null:{rest:q.stdin},deep:3,run:void 0,out:(Z)=>(z(Z),q.out(Z))})},G,G.cmd,F.it);if(q.sh.levels.length!==B)G.sat=F.rm?"drop":"keep";else G.up=!1,G.code=H;if(F.rm&&!G.sat)U.splice(U.indexOf(G),1);return H},Bq=async(q,P)=>{let F=Fq(P,"tf"),C=u(q.level.cwd,F.rest[0]??"."),T=F.val.get("f")??u(C,"Dockerfile"),Q=q.sh.read(T,q.level);if(F.rest.length===0)return R(q,"build","requires 1 argument: a directory. Usually it is a dot");if(Q instanceof Error)return R(q,"ERROR",`failed to read dockerfile: ${Q.message}`);let X=i(Q.replace(/\\\n\s*/g," ")).map((Z)=>Z.trim()).filter((Z)=>Z&&!Z.startsWith("#")),Y=/^FROM\s+(\S+)/i.exec(X[0]??"")?.[1];if(!Y)return R(q,"ERROR","a Dockerfile starts with FROM. Everybody comes from somewhere");let V=p(Y)??await qq(q,Y);if(!V)return 1;let I={id:x(Y),name:"",image:Y,cmd:V.cmd,root:V.root(),env:{...V.env},dir:V.dir,up:!0,code:0,ports:"",logs:""},G=(Z)=>{try{let _=JSON.parse(Z);if(Array.isArray(_))return _.map(String)}catch{}return["sh","-c",Z]},$=0,z=[];for(let[Z,_]of X.entries()){let[,y="",S=""]=/^(\w+)\s*([^]*)$/.exec(_)??[];if(q.out(`${Tq(`=> [${Z+1}/${X.length}]`)} ${_}
`),q.tty)await q.io.sleep(120);let k=e(q,I);switch(y.toUpperCase()){case"FROM":case"EXPOSE":case"LABEL":case"MAINTAINER":case"USER":case"ARG":case"VOLUME":case"HEALTHCHECK":break;case"WORKDIR":I.dir=u(I.dir,S),await q.run(["mkdir","-p",I.dir],k);break;case"ENV":{let N=/^(\w+)(?:=|\s+)(.*)$/.exec(S);if(N)I.env[N[1]]=N[2].replace(/^"(.*)"$/,"$1");break}case"COPY":case"ADD":{let N=S.split(/\s+/).filter((f)=>!f.startsWith("--")),l=u(I.dir,N[N.length-1]??"."),Hq=/\/$|^\.$/.test(N[N.length-1]??".")||N.length>2;for(let f of N.slice(0,-1)){let g=q.sh.at(u(C,f),q.level);if(typeof g!=="string"&&Vq(g,q.level.user))return R(q,"ERROR",`${f}: Permission denied`);if(typeof g==="string")return R(q,"ERROR",`failed to compute cache key: "/${f}": not found`);let Iq=g.kind==="dir",Jq=q.sh.at(l,k),Zq=Hq||typeof Jq!=="string"&&Jq.kind==="dir";if(Iq||Hq)await q.run(["mkdir","-p",l],k);let _q=Iq?[...d(g)].map(([m,o])=>[u(l,m),o]):[[Zq?u(l,f.split("/").pop()):l,g]];for(let[m,o]of _q){if(m.endsWith("/.git"))continue;let Kq=q.sh.put(m,r(o,"root",q.level.user),k);if(Kq)return R(q,"ERROR",`${m}: ${Kq}`);$+=Pq(o).length}}break}case"RUN":{let N=await q.run(G(S),k);if(N)return R(q,"ERROR",`process "/bin/sh -c ${S}" did not complete successfully: exit code: ${N}`);$+=9000;break}case"CMD":I.cmd=G(S);break;case"ENTRYPOINT":z=G(S);break;default:return R(q,"ERROR",`dockerfile parse error on line ${Z+1}: unknown instruction: ${y}`)}}let[B,H]=w(F.val.get("t")??"<none>:<none>"),J=p(`${B}:${H}`),K=x(B);if(J)W.splice(W.indexOf(J),1);return W.unshift({id:K,name:B,tag:H,size:V.size+$,root:()=>r(I.root,"root"),cmd:[...z,...z.length>0&&I.cmd===V.cmd?[]:I.cmd],env:I.env,dir:I.dir,layers:[...V.layers,...X],age:"just now"}),M+=9*v,q.out(`${s("=> exporting layers")}
=> writing image sha256:${K}
${B==="<none>"?"":`=> naming to docker.io/library/${B}:${H}
`}`),0},Yq=async(q,P)=>{let F=["compose.yaml","compose.yml","docker-compose.yml","docker-compose.yaml"].find((I)=>typeof q.sh.at(I,q.level)!=="string"),C=P.find((I)=>!I.startsWith("-"))??"";if(!F)return R(q,"compose","no configuration file provided: not found. compose.yaml, with 'services:' in it")+13;let T=q.sh.read(F,q.level),Q=new Map,X="",Y=!1;for(let I of i(T instanceof Error?"":T)){let G=/^( *)([\w.-]+):\s*(.*)$/.exec(I);if(G&&G[1]==="")Y=G[2]==="services";else if(Y&&G&&G[1].length===2)Q.set(X=G[2],{});else if(Y&&G&&X)Q.get(X)[G[2]]=G[3].replace(/^["'](.*)["']$/,"$1")}let V=(I)=>`${q.level.cwd.split("/").pop()||"root"}-${I}-1`;if(C==="up"){for(let[I,G]of Q){let $=j(V(I));if($){Gq($),q.out(`${s("ok")} Container ${V(I)}  Running
`);continue}if(G.build!==void 0&&await Bq(q,["-t",I,G.build||"."]))return 1;let z=await zq({...q,out:(B)=>void(/^[0-9a-f]{30,}/.test(B)||q.out(B))},["-d","--name",V(I),G.build!==void 0?I:G.image??"alpine",...G.command?G.command.split(" "):[]]);if(z)return z;q.out(`${s("ok")} Container ${V(I)}  Started
`)}return 0}if(C==="down"||C==="stop"){for(let I of Q.keys()){let G=j(V(I));if(!G)continue;if(G.up=!1,C==="down")U.splice(U.indexOf(G),1);q.out(`${s("ok")} Container ${V(I)}  ${C==="down"?"Removed":"Stopped"}
`)}return 0}if(C==="ps"||C==="logs"){for(let I of Q.keys()){let G=j(V(I));if(G)q.out(C==="ps"?`${G.name.padEnd(28)} ${G.image.padEnd(18)} ${G.up?"Up":`Exited (${G.code})`}
`:i(G.logs).map(($)=>`${Rq(I)} | ${$}
`).join(""))}return 0}if(C==="build"){for(let[I,G]of Q)if(G.build!==void 0&&await Bq(q,["-t",I,G.build||"."]))return 1;return 0}return R(q,"compose","up, down, ps, logs or build")},Cq=async(q)=>{Wq();for(let z of U.filter((B)=>B.sat&&!q.sh.levels.some((H)=>H.root===B.root))){if(z.sat==="drop")U.splice(U.indexOf(z),1);z.up=!1,z.sat=void 0}let P=q.sh.at("/var/lib",{...q.level,root:void 0,user:"root"});if(typeof P!=="string"&&!d(P).has("docker"))d(P).set("docker",Xq());let[F="",...C]=q.args,T=["container","image"].includes(F)?F:"";if(T)F=C[0]??"",C=C.slice(1);if(T==="image")F={ls:"images",list:"images",rm:"rmi",prune:"image-prune"}[F]??F;if(T==="container")F={ls:"ps",list:"ps",prune:"container-prune"}[F]??F;let Q=Fq(C,"nf"),X=(z)=>(q.err(`Error response from Suika: No such container: ${z}
`),1),Y=(z)=>z.reduce((B,H)=>B+H.size,0),V=(z)=>U.some((B)=>B.image===`${z.name}:${z.tag}`),I=(z)=>{let B=W.filter((J)=>!V(J)&&(z||J.name==="<none>")),H=Y(B);for(let J of B)W.splice(W.indexOf(J),1),q.out(`deleted: sha256:${J.id}
`);return H},G=()=>{let z=U.filter((B)=>!B.up);for(let B of z)U.splice(U.indexOf(B),1),q.out(`${B.id}
`);return z.length*9*v},$=async(z)=>Q.has.has("f")||C.includes("-af")||C.includes("--force")||!q.tty||/^y/i.test(await q.io.ask(`WARNING! This will remove ${z}. Suika drinks the rest.
Are you sure you want to continue? [y/N] `)??"");switch(F){case"":case"help":case"--help":return q.out(`Usage:  docker COMMAND

Worlds, small ones, in a gourd. Suika keeps it.

  run      go into a new one              docker run -it alpine sh
  exec     go into one that is running    docker exec -it NAME sh
  ps       which there are                docker ps -a
  images   what they are made from
  build    make your own, from a Dockerfile
  compose  several of them at once
  logs  stop  start  kill  rm  rmi  inspect  cp  commit  tag  pull
  system df      who has drunk how much
  system prune   pour some of it away
`),F?0:1;case"--version":case"-v":case"version":return q.out(`Docker version 99.9, build 0ni (Suika, slightly drunk)
`),0;case"info":return q.out(`Containers: ${U.length}
 Running: ${U.filter((z)=>z.up).length}
Images: ${W.length}
Storage Driver: gourd
Operating System: Gensokyo GNU/Kappa
Name: ibuki
Total Memory: she does not remember
`),0;case"login":return q.out(`Login Succeeded. She has let you have a sip
`),0;case"logout":return 0;case"images":{if(Q.has.has("q"))return q.out(W.map((z)=>`${z.id}
`).join("")),0;return q.out(`REPOSITORY         TAG        IMAGE ID       CREATED           SIZE
${W.map((z)=>`${z.name.padEnd(18)} ${z.tag.padEnd(10)} ${z.id}   ${z.age.padEnd(17)} ${D(z.size)}
`).join("")}`),0}case"pull":return C[0]?(p(C[0])?q.out(`Status: Image is up to date for ${w(C[0]).join(":")}
`):await qq(q,C[0]))===null?1:0:R(q,"pull","requires exactly 1 argument");case"push":return R(q,"push","denied: requested access to the resource is denied. It is Yuugi's round");case"search":return q.out(Object.entries(b).filter(([z])=>z.includes(C[0]??"")).map(([z,B])=>`${z.padEnd(18)} ${B[1]}
`).join("")),0;case"ps":{let z=U.filter((B)=>B.up||Q.has.has("a"));if(Q.has.has("q"))return q.out(z.map((B)=>`${B.id}
`).join("")),0;return q.out(`CONTAINER ID   IMAGE              COMMAND        STATUS         PORTS                NAMES
${z.map((B)=>`${B.id}   ${B.image.padEnd(18)} ${`"${B.cmd.join(" ")}"`.slice(0,14).padEnd(14)} ${(B.up?"Up 9 days":`Exited (${B.code})`).padEnd(14)} ${B.ports.padEnd(20)} ${B.name}
`).join("")}`),0}case"run":return zq(q,C);case"create":return zq(q,["-d",...C]);case"build":case"buildx":return Bq(q,F==="buildx"?C.slice(1):C);case"builder":if(C[0]!=="prune")return R(q,"builder","prune");return q.out(`Total:	${D(M)}
`),M=0,0;case"compose":return Yq(q,C);case"exec":{let z=C.findIndex((H)=>!H.startsWith("-")),B=j(C[z]??"");if(!B)return X(C[z]??"");if(!B.up)return R(q,"Error response from Suika",`container ${B.id} is not running. Knock again after 'docker start'`);return c(q,B,C.slice(z+1),C.slice(0,z).some((H)=>/^-[itd]+$/.test(H)||H==="--interactive"))}case"start":case"stop":case"kill":case"restart":case"pause":case"unpause":case"rm":{let z=Q.rest.length>0?0:R(q,F,"requires at least 1 argument");for(let B of Q.rest){let H=j(B);if(!H)z=X(B);else if(F==="rm"&&H.up&&!Q.has.has("f"))z=R(q,"Error response from Suika",`cannot remove container "/${H.name}": it is running. Stop it first, or -f, and she will not ask`);else if(F==="rm")U.splice(U.indexOf(H),1),q.out(`${B}
`);else{let J=F!=="stop"&&F!=="kill"&&F!=="pause";if(q.tty&&F==="stop"&&H.up)await q.io.sleep(700);if(!J&&H.up)H.code=F==="kill"?137:0;if(J&&!H.up)Gq(H);else H.up=J;q.out(`${B}
`)}}return z}case"rmi":{let z=0;for(let B of Q.rest){let H=p(B);if(!H)z=(q.err(`Error response from Suika: No such image: ${B}
`),1);else if(V(H)&&!Q.has.has("f"))z=R(q,"Error response from Suika",`conflict: unable to remove "${B}": somebody is living in it`);else W.splice(W.indexOf(H),1),q.out(`Untagged: ${H.name}:${H.tag}
Deleted: sha256:${H.id}
`)}return z}case"logs":{let z=j(Q.rest[0]??"");return z?(q.out(z.logs),0):X(Q.rest[0]??"")}case"inspect":{let z=j(C[0]??""),B=p(C[0]??"");if(!z&&!B)return R(q,"Error",`No such object: ${C[0]??""}`);return q.out(`${JSON.stringify([z?{Id:z.id,Name:`/${z.name}`,Image:z.image,State:{Running:z.up,ExitCode:z.code},Config:{Cmd:z.cmd,Env:Object.entries(z.env).map(([H,J])=>`${H}=${J}`),WorkingDir:z.dir}}:{Id:B.id,RepoTags:[`${B.name}:${B.tag}`],Size:Math.round(B.size),Layers:B.layers}],null,4)}
`),0}case"history":{let z=p(C[0]??"");return z?(q.out([...z.layers].reverse().map((B)=>`${Uq("<missing>")}   ${B}
`).join("")),0):R(q,"Error",`No such image: ${C[0]??""}`)}case"tag":{let z=p(C[0]??"");if(!z||!C[1])return R(q,"Error",`No such image: ${C[0]??""}`);let[B,H]=w(C[1]);return W.unshift({...z,name:B,tag:H}),0}case"commit":{let z=j(C[0]??"");if(!z)return X(C[0]??"");let[B,H]=w(C[1]??"<none>:<none>"),J=r(z.root,"root"),K=x(B);return W.unshift({id:K,name:B,tag:H,size:(p(z.image)?.size??v)+v,root:()=>r(J,"root"),cmd:z.cmd,env:z.env,dir:z.dir,layers:[`from ${z.name}`],age:"just now"}),q.out(`sha256:${K}
`),0}case"cp":{let z=(y)=>{let S=/^([^:/]+):(.*)$/.exec(y),k=S&&j(S[1]);return S?k?[e(q,k),S[2]]:null:[q.level,y]},B=z(C[0]??""),H=z(C[1]??"");if(!B||!H)return X((C.find((y)=>y.includes(":"))??"").split(":")[0]);let J=q.sh.at(B[1],B[0]),K=q.sh.at(H[1]||"/",H[0]),Z=B[1].split("/").pop();if(typeof J==="string"||J.kind==="file"&&q.sh.read(B[1],B[0])instanceof Error)return R(q,C[0],typeof J==="string"?J:"Permission denied");let _=q.sh.put(u(H[0].cwd,typeof K!=="string"&&K.kind==="dir"?`${H[1]}/${Z}`:H[1]),r(J,H[0].user,B[0].user),H[0]);return _?R(q,C[1],_):0}case"stats":case"top":return q.out(`NAME               CPU %   MEM
${U.filter((z)=>z.up).map((z)=>`${z.name.padEnd(18)} ${z.name==="gatekeeper"?"0.00%   (asleep)":`${z.id.charCodeAt(0)%9/10}%    9MiB`}
`).join("")}`),0;case"network":return q.out(`NETWORK ID     NAME      DRIVER
9f9f9f9f9f9f   bridge    bridge   (Parsee is on it)
1885caf1885c   border    yukari
000000000000   none      null     (Yuyuko)
`),0;case"volume":return C[0]==="prune"?(q.out(`Total reclaimed space: 0B. It was all drunk before you came
`),0):(q.out(`DRIVER    VOLUME NAME
local     sake
`),0);case"container-prune":return await $("all stopped containers")?(q.out(`Total reclaimed space: ${D(G())}
`),0):1;case"image-prune":return await $(Q.has.has("a")?"all images without at least one container":"all dangling images")?(q.out(`Total reclaimed space: ${D(I(Q.has.has("a")))}
`),0):1;case"system":if(C[0]==="prune"){if(!await $("everything that nobody is using"))return 1;let z=G()+I(Q.has.has("a"))+M;return M=0,n.note("Somewhere, somebody with horns burps."),q.out(`
Total reclaimed space: ${D(z)}
`),0}if(C[0]==="df"){let z=Y(W.filter((B)=>!V(B)));return q.out(`TYPE            TOTAL     ACTIVE    SIZE      RECLAIMABLE
Images          ${String(W.length).padEnd(9)} ${String(W.filter(V).length).padEnd(9)} ${D(Y(W)).padEnd(9)} ${D(z)}
Containers      ${String(U.length).padEnd(9)} ${String(U.filter((B)=>B.up).length).padEnd(9)} ${D(U.length*9*v).padEnd(9)} ${D(U.filter((B)=>!B.up).length*9*v)}
Local Volumes   1         1         ${Qq("sake")}      never
Build Cache     9         0         ${D(M).padEnd(9)} ${D(M)}
`),0}return C[0]==="info"?Cq({...q,args:["info"]}):R(q,"system","df, info or prune")}return R(q,`'${F}'`,"is not a docker command. She has written it on her hand, and has washed it since")};return{docker:Cq,podman:Cq}};export{jq as shelf};
