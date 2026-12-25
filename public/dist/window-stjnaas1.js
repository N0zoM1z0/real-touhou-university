import{nb as zJ}from"./main-86mapjm6.js";import{ub as Z0,vb as uJ}from"./main-2raw250w.js";import{wb as GZ}from"./main-1fpgce54.js";import"./main-wrxpb951.js";import"./main-ah12zxfc.js";import{mi as J0}from"./main-66k3hnby.js";import{Nm as cZ}from"./main-18g73ys2.js";import{Qm as eZ}from"./main-v99zj9sq.js";import{mr as tZ}from"./main-jq4gdh1k.js";import"./main-hzcqf848.js";import"./main-amj2n08b.js";import"./main-gqb16be2.js";import"./main-m7280vdm.js";import"./main-pkjvjc9c.js";import"./main-5ghqq1kk.js";import{_s as aZ}from"./main-by087t6n.js";import"./main-asa9aqxt.js";import{zt as DJ}from"./main-axkxwhp1.js";import"./main-4nshpvb2.js";var PJ=2048,v=(J,Z="root",Q=493)=>({kind:"dir",mode:Q,owner:Z,kids:typeof J==="function"?J:new Map(Object.entries(J))}),W=(J,Z="root",Q=420)=>({kind:"file",mode:Q,owner:Z,text:J}),l=(J)=>typeof J.kids==="function"?J.kids():J.kids??new Map,s=(J)=>typeof J.text==="function"?J.text():J.text??"";function h(J,Z,Q){if(Z==="root")return Q!==1||J.kind==="dir"||(J.mode&73)!==0;return((J.owner===Z?J.mode>>6:J.mode)&Q)!==0}function dJ(J){let Z=(V,B)=>`${V&4?"r":"-"}${V&2?"w":"-"}${B?"s":V&1?"x":"-"}`,Q=J.kind==="dir"?"d":J.kind==="dev"?"c":"-",X=Z(J.mode,!1);return Q+Z(J.mode>>6,(J.mode&2048)!==0)+Z(J.mode>>3,!1)+(J.mode&512?`${X.slice(0,2)}t`:X)}function EJ(J,Z){if(/^[0-7]{3,4}$/.test(Z))return parseInt(Z,8);let Q=J;for(let X of Z.split(",")){let V=/^([ugoa]*)([+=-])([rwxst]*)$/.exec(X);if(!V)return null;let B=V[1]&&!V[1].includes("a")?V[1]:"ugo",G=0;for(let Y of B)for(let z of V[3])G|=z==="s"?Y==="u"?2048:0:z==="t"?512:(z==="r"?4:z==="w"?2:1)<<(Y==="u"?6:Y==="g"?3:0);let K=[...B].reduce((Y,z)=>Y|7<<(z==="u"?6:z==="g"?3:0),0);Q=V[2]==="+"?Q|G:V[2]==="-"?Q&~G:Q&~K|G}return Q}function m(J,Z){let Q=[];for(let X of(Z.startsWith("/")?Z:`${J}/${Z}`).split("/")){if(X===""||X===".")continue;if(X==="..")Q.pop();else Q.push(X)}return`/${Q.join("/")}`}var a=(J)=>J.slice(J.lastIndexOf("/")+1)||"/",YJ=(J)=>J.slice(0,Math.max(1,J.lastIndexOf("/")));function t(J,Z,Q){let X=J;for(let V of Z.split("/")){if(!V)continue;if(X.kind!=="dir")return"Not a directory";if(!h(X,Q,1))return"Permission denied";let B=l(X).get(V);if(!B)return"No such file or directory";X=B}return X}function AJ(J){return new RegExp(`^${J.replace(/[.+^${}()|\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")}$`)}var r=(J)=>`\x1B[31m${J}\x1B[0m`,b=(J)=>`\x1B[32m${J}\x1B[0m`,u=(J)=>`\x1B[33m${J}\x1B[0m`,JJ=(J)=>`\x1B[34m${J}\x1B[0m`,ZJ=(J)=>`\x1B[35m${J}\x1B[0m`,S=(J)=>`\x1B[90m${J}\x1B[0m`,o=(J)=>`${String(Math.floor(J/60)%24).padStart(2,"0")}:${String(Math.floor(J%60)).padStart(2,"0")}`,OJ=["大吉. Great blessing. Reimu wants to see your slip, and then your purse.","吉. A lost thing will be found, by Marisa, who will keep it.","中吉. Your code compiles. Do not ask it why.","小吉. Somebody is thinking of you. It is a rabbit, with a shovel.","末吉. Bring an umbrella. Mind that it is not Kogasa.","凶. The bus was here. It has never existed.","大凶. You are standing on it.","Any sufficiently old umbrella is indistinguishable from a colleague.","There are 10 kinds of youkai: those who read binary, and Cirno, who says 9.","A watched kappa never boils."],CZ=['      .-""""-.      ',"    .'  ____  '.    ","   /  .'    '.  \\   ","  |  (  o  o  )  |  ","  |  |   __   |  |  ","   \\  \\  \\/  /  /   ","    '._'----'_.'    ","     /|  ||  |\\     ","    (_|  ||  |_)    "],wJ={reimu:`shrine maiden, garbage collector

Reimu runs in the background. She collects incidents that are no longer referenced, and coins that are.

BUGS
  Sending her money has no effect that anybody has documented.`,marisa:`copy files, permanently

SYNOPSIS
  marisa SOURCE...

There is no DEST. There is no need to know about DEST.

SEE ALSO
  borrow(1), patchouli(8)`,cirno:`the strongest

Returns 9.

EXIT STATUS
  9`,sakuya:`real-time scheduler

Everything she does takes 0.00s real. Nobody has been able to measure it, because she tidies the clocks.`,yukari:`mount everything everywhere

See gap(1). Better still, do not.`,yuyuko:`consume standard input

Reads until end of file. There is no end of file.`,koishi:`No manual entry for koishi.

Why did you look?`,flandre:`destroy

WARNING
  There is no option to ask first. She may ask *you* to play.`,chmod:`change who may do what with something

SYNOPSIS
  chmod +x FILE     let it run
  chmod -x FILE     make it stop

NOTES
  Things that have been used for a hundred years take +x literally.`,sudo:`do it as somebody more important

  sudo -l    what you may do that way

Everything else will be reported. In this country the word for that is 異変, and there is a person whose job it is.`,kill:`send somebody a spell card

  kill -l    the list

Nobody here has ever been killed by it. One does not die of danmaku.`,mv:`move files, and people

SYNOPSIS
  mv FILE... PLACE
  mv WHOEVER... PLACE

A glove does it. Do not shake hands with it.

SEE ALSO
  gap(1), for going there yourself`,sl:`ls, for people in a hurry

The service was discontinued in 1961. Nobody has told the service.`,gap:`go somewhere without being anywhere in between

SYNOPSIS
  gap PLACE     see /campus for the names

BUGS
  There are eyes in there. They are a feature.`,tmux:`cut the glass into pieces, and look out of all of them

SYNOPSIS
  tmux                  begin
  tmux new -s NAME      begin, and call it something
  tmux ls               what is still going on
  tmux attach -t NAME   go back to it

  Ctrl-b, let go, and then ? for the keys. On a phone, ^B is under the glass.

NOTES
  The cuts are gaps. They can be pulled at. Things in them have eyes.

FILES
  ~/.tmux.conf`,ncdu:`find out who ate the disk

SYNOPSIS
  ncdu [DIRECTORY]

  Arrows, Enter, d, q.  ? for the rest.

BUGS
  Throwing things away does not make room. See yuyuko(1).`,htop:`who is up to what, in colour

  Up and down, t for who answers to whom, k for a spell card.`,fzf:`one out of many

SYNOPSIS
  ps | fzf
  cat $(fzf)
  kill $(ps | fzf | awk '{print $3}')`,nano:`an editor one can leave

  ^O keeps it, ^X leaves. Kaguya was not told about this one.`,tar:`put things into a thing, and out of it

  tar czf IT.tar.gz THINGS     in
  tar xzf IT.tar.gz            out
  tar tzf IT.tar.gz            look, do not touch

  z, j and J are three ways of folding. file(1) knows which.`,borrow:`install software, the ordinary way

SYNOPSIS
  borrow THING

It will be returned when you die.`,incidentctl:`control the incidents of Gensokyo

  incidentctl            list them
  incidentctl status X   how it is going
  incidentctl stop X     call a shrine maiden instead`,ls:`list things, the way a librarian does

  -l  with who may touch them
  -a  also those that would rather not be seen`,spell:`declare a spell card

Spell cards are announced before use. It is only polite.`,man:`read about something instead of doing it

See Patchouli.`,vi:`an editor, and an eternity

  Type to add lines.  :w keeps them.  :q leaves.

HISTORY
  Kaguya opened it in the eighth century and is still looking for the way out.`};var YZ={x:0,y:0,w:1,h:1},p=(J)=>("leaf"in J)?[J.leaf]:[...p(J.a),...p(J.b)];function NJ(J,Z,Q,X,V=0.5){if("leaf"in J)return J.leaf===Z?{row:Q,a:J,b:{leaf:X},r:yJ(V)}:J;return{...J,a:NJ(J.a,Z,Q,X,V),b:NJ(J.b,Z,Q,X,V)}}function RJ(J,Z){if("leaf"in J)return J.leaf===Z?null:J;let Q=RJ(J.a,Z),X=RJ(J.b,Z);return Q&&X?{...J,a:Q,b:X}:Q??X}function SJ(J,Z,Q){if("leaf"in J)return{leaf:J.leaf===Z?Q:J.leaf===Q?Z:J.leaf};return{...J,a:SJ(J.a,Z,Q),b:SJ(J.b,Z,Q)}}var _Z=(J,Z)=>J.row?[{...Z,w:Z.w*J.r},{...Z,x:Z.x+Z.w*J.r,w:Z.w*(1-J.r)}]:[{...Z,h:Z.h*J.r},{...Z,y:Z.y+Z.h*J.r,h:Z.h*(1-J.r)}];function qJ(J,Z=YZ,Q=new Map){if("leaf"in J)return Q.set(J.leaf,Z);let[X,V]=_Z(J,Z);return qJ(J.a,X,Q),qJ(J.b,V,Q)}function gJ(J,Z=YZ){if("leaf"in J)return[];let[Q,X]=_Z(J,Z);return[{x:X.x,y:X.y,w:J.row?0:Z.w,h:J.row?Z.h:0,of:J,all:Z},...gJ(J.a,Q),...gJ(J.b,X)]}function zZ(J,Z,Q){let X=qJ(J),V=X.get(Z),B=Q==="left"||Q==="right",G=Q==="left"||Q==="up";if(!V)return null;let K=null,Y=1/0;for(let[z,U]of X){if(z===Z)continue;let H=B?Math.min(U.y+U.h,V.y+V.h)-Math.max(U.y,V.y):Math.min(U.x+U.w,V.x+V.w)-Math.max(U.x,V.x);if(H<0.000001)continue;let R=B?G?V.x-U.x-U.w:U.x-V.x-V.w:G?V.y-U.y-U.h:U.y-V.y-V.h,I=(R<-0.000001?R+2:R)-H*0.001;if(I<Y)Y=I,K=z}return K}function mJ(J,Z,Q,X=0.06){if("leaf"in J)return!1;let V=p(J.a).includes(Z);if(!V&&!p(J.b).includes(Z))return!1;if(mJ(V?J.a:J.b,Z,Q,X))return!0;if(J.row!==(Q==="left"||Q==="right"))return!1;return J.r=yJ(J.r+(Q==="right"||Q==="down"?X:-X)),!0}var yJ=(J)=>Math.max(0.15,Math.min(0.85,J));function vJ(J,Z,Q=!1){if(J.length===1)return{leaf:J[0]};let X=Q?Math.ceil(J.length/2):1;return{row:Z,a:vJ(J.slice(0,X),Q?!Z:Z,Q),b:vJ(J.slice(X),Q?!Z:Z,Q),r:X/J.length}}function xJ(J){let Z=[];for(let Q of J.matchAll(/"((?:\\.|[^"])*)"|'([^']*)'|(\\?\S+)/g)){if(Q[3]?.startsWith("#")&&!/^#[SHWI]/.test(Q[3]))break;Z.push(Q[1]?.replace(/\\(.)/g,"$1")??Q[2]??Q[3].replace(/^\\/,""))}return Z}var HZ=`
#tty .panes { flex: 1; min-height: 0; position: relative; }
#tty .pane { position: absolute; inset: 0; display: flex; min-width: 0; min-height: 0; }
#tty .pane.off { display: none; }
#tty .many .pane:not(.at) { opacity: 0.66; }
#tty .cover { position: absolute; inset: 0; overflow: auto; padding: 8px 10px; background: #06140cf2; white-space: pre; touch-action: pan-y; }
#tty .cover div { min-height: 1.42em; }
#tty .cover.mid { display: grid; place-content: center; }
#tty .numbered .pane::before { content: attr(data-n); position: absolute; inset: 0; z-index: 2; display: grid; place-content: center; font: 600 54px/1 var(--serif); color: #d7a6ff; background: #06140ca8; }
#tty .seam { position: absolute; z-index: 1; border-radius: 50%; background: radial-gradient(ellipse at 50% 50%, #7b35b8 0, #35104f 46%, #12051c 74%); box-shadow: 0 0 7px #7b35b866; animation: agape 0.28s ease-out; touch-action: none; }
#tty .seam.v { width: 9px; margin-left: -4.5px; cursor: col-resize; }
#tty .seam.h { height: 9px; margin-top: -4.5px; cursor: row-resize; }
#tty .seam i { position: absolute; width: 5px; height: 3px; border-radius: 50%; background: radial-gradient(circle at 50% 50%, #b3142c 0 32%, #f4e6ff 40%); animation: lid 5.3s infinite; }
#tty .seam::before, #tty .seam::after { content: ""; position: absolute; width: 13px; height: 9px; background: #d5203a; clip-path: polygon(0 0, 42% 34%, 58% 34%, 100% 0, 100% 100%, 58% 66%, 42% 66%, 0 100%); }
#tty .seam.v::before { left: -2px; top: 0; } #tty .seam.v::after { left: -2px; bottom: 0; }
#tty .seam.h::before { left: 0; top: 0; } #tty .seam.h::after { right: 0; top: 0; }
@keyframes agape { from { transform: scale(0.2, 0.05); opacity: 0; } }
@keyframes lid { 0%, 93%, 100% { transform: none; } 96% { transform: scaleY(0.1); } }
@media (prefers-reduced-motion: reduce) { #tty .seam, #tty .seam i { animation: none; } }
#tty .bar { display: none; align-items: center; min-height: 20px; padding: 0 6px; background: #4a1a70; color: #f0dcff; white-space: pre; overflow: hidden; }
#tty .bar.on { display: flex; }
#tty .bar.armed { box-shadow: inset 0 0 0 1px #ffd98a; }
#tty .bar button { border: 0; padding: 0 5px; background: none; color: inherit; font: inherit; cursor: pointer; }
#tty .bar button.at { background: #f0dcff; color: #35104f; }
#tty .bar .far { margin-left: auto; padding-left: 8px; }
#tty .bar input { color: inherit; caret-color: #ffd98a; }
@media (pointer: coarse) { #tty .bar { min-height: 34px; } #tty .bar button { min-width: 38px; min-height: 34px; } }
`,PZ=9,X0=18,B0=1600,UZ={black:"#111a14",red:"#a01f30",green:"#1f7a3f",yellow:"#a77a16",blue:"#234f96",magenta:"#4a1a70",cyan:"#1a7480",white:"#e9e2d0",default:""},DZ=[["%","split-window -h","cut it, left and right"],['"',"split-window -v","cut it, top and bottom"],["left","select-pane -L","over there (all four arrows)"],["right","select-pane -R",""],["up","select-pane -U",""],["down","select-pane -D",""],["o","select-pane -t :.+","the next one"],["z","resize-pane -Z","only this one, and back"],["x","confirm-before kill-pane","close this one"],["{","swap-pane -U","change places (also })"],["}","swap-pane -D",""],["space","next-layout","tidy up"],["H","resize-pane -L","wider, narrower (H J K L, or drag the gap)"],["L","resize-pane -R",""],["K","resize-pane -U",""],["J","resize-pane -D",""],["q","display-panes","which is which"],["!","break-pane","a window of its own"],["c","new-window","another window"],["n","next-window","the next window (p: the one before, l: the last, 0-9)"],["p","previous-window",""],["l","last-window",""],[",","command-prompt rename-window","call the window something"],["$","command-prompt rename-session","call the session something"],["&","confirm-before kill-window","close the window"],["d","detach-client","leave. Everything goes on without you"],["t","clock-mode","what time it is"],["[","copy-mode","look back (arrows, q)"],[":","command-prompt","all the rest"],["?","list-keys","this"]],V0=["%",'"',"left","up","down","right","o","c","n","z","x","d","?"],RZ={L:"left",R:"right",U:"up",D:"down"},G0={0:"757557",1:"262227",2:"717447",3:"717117",4:"557111",5:"747117",6:"747557",7:"711111",8:"757557",9:"757117",":":"020020"};class k extends Error{}class rJ{st;sessions=new Map;now=null;left=null;ready=!1;armedAt=0;prompt=null;told="";toldUntil=0;numbered=0;binds=new Map(DZ.map(([J,Z])=>[J,xJ(Z)]));bare=new Map;opt={prefix:"^b",status:"on","status-left":"[#S] ","status-right":'"#H" %H:%M',"status-style":"","base-index":"0","synchronize-panes":"off"};found=!1;constructor(J){this.st=J;J.room.addEventListener("pointerdown",(Z)=>this.drag(Z))}get front(){return this.now?.at.at??this.st.base}armed(){return this.armedAt>0}takes(J,Z){let Q=this.now;if(!Q)return!1;if(this.prompt&&!this.prompt.input){let V=this.prompt.ok;if(this.prompt=null,this.st.keys(this.front.keys),Z.toLowerCase()==="y")V("y");return this.draw(),!0}if(this.armedAt){if(this.arm(!1),Z==="esc")return!0;if(Z===this.opt.prefix)return!1;if(/^\d$/.test(Z))this.does(["select-window","-t",Z]);else{let V=this.binds.get(Z===" "?"space":Z)??this.binds.get(Z.replace(/^\^/,""));if(V)this.does(V);else this.tell(`nothing is on ${Z}. ? has the list`)}return!0}if(this.numbered){let V=/^\d$/.test(Z)?p(Q.at.tree)[Number(Z)-this.first]:void 0;if(this.count(!1),V)return this.go(V),!0}if(J.covered)return J.show(null),!0;if(Q.at.copy){let V={up:-0.12,down:0.12,k:-0.12,j:0.12,pgup:-0.9,pgdn:0.9,"^u":-0.5,"^d":0.5,g:-99,G:99}[Z];if(V!==void 0)J.scroll(V);else if(Z==="q"||Z==="esc"||Z==="enter"||Z==="^c")Q.at.copy=!1,J.focus(),this.draw();return!0}if(Z===this.opt.prefix)return this.arm(!0),!0;let X=this.bare.get(Z);if(X)this.does(X);return Boolean(X)}arm(J){if(!this.now)return;this.armedAt=J?performance.now():0,this.st.bar.classList.toggle("armed",J),this.st.keys(J?V0:this.front.keys)}get away(){return this.now===null}entered(J,Z){let Q=this.now?.at;if(!Q||Q.at!==J||this.opt["synchronize-panes"]!=="on")return;for(let X of p(Q.tree))if(X!==J)X.said(Z)}does(J){try{let Z=this.run(J,this.front);if(typeof Z==="string"&&Z.trim())Z.includes(`
`)?this.front.show(`${Z.trimEnd()}

\x1B[90m(any key)\x1B[0m`):this.tell(Z)}catch(Z){if(!(Z instanceof k))throw Z;this.tell(Z.message)}}async call(J,Z){let Q=[...Z.args],X="";while(Q[0]?.startsWith("-")&&Q.length>0){let B=Q.shift();if(B==="-V")return Z.out(`tmux 3.14.9 (Yukari's branch)
`),0;if(B==="-S"||B==="-L"||B==="-f"){let G=Q.shift()??"";if(B==="-S")X=G}}let V=this.verb(Q[0]??"new-session");try{if(X)return await this.elsewhere(J,Z,X,V);if(V==="new-session"||V==="attach-session"){let G=qZ(Q.slice(1),"stnc");if(V==="new-session"){let z=(G.val.get("s")??this.freshName()).replace(/[.:\s]/g,"_");if(this.sessions.has(z))throw new k(`duplicate session: ${z}`);if(this.open(z,J),G.has.has("d"))return 0;return await this.attach(Z,J,z)}let K=G.val.get("t")??G.rest[0];if(K==="koishi"&&this.found)return await this.attach(Z,J,this.hers());let Y=K??[...this.sessions.keys()].pop();if(!Y)throw new k("no sessions. There has to be something to come back to");if(!this.sessions.has(Y))throw new k(`can't find session: ${Y}`);return await this.attach(Z,J,Y)}let B=this.run(Q,J,Z);if(B)Z.out(B);return 0}catch(B){if(!(B instanceof k))throw B;return Z.err(`${B.message}
`),1}}async attach(J,Z,Q){if(!J.tty)throw new k("open terminal failed: not a terminal. It is a pipe. Something is in it");if(this.now){if(J.level.env.get("TMUX"))throw new k("sessions should be nested with care, unset $TMUX to force. (A gap in a gap. She has done it once.)");if(this.now.name===Q)throw new k("Yukari: That is this one, dear. You would be looking out of it at yourself");return this.show(Q),0}if(Z!==this.st.base)throw new k("nobody is in front of this one");this.show(Q);let X=await new Promise((V)=>this.left=V);return J.out(`[${X}]
`),0}async elsewhere(J,Z,Q,X){let V=Z.sh.at(Q,Z.level);if(typeof V==="string")throw new k(`error connecting to ${Q} (${V})`);if(V.kind!=="dev"||!V.sock)throw new k(`error connecting to ${Q} (Connection refused)`);if(!((Z.level.user==="root"?6:V.mode)&2))throw new k(`error connecting to ${Q} (Permission denied)`);if(X==="list-sessions")return Z.out(`yakumo: 1 windows (created 1885) (attached) (asleep)
`),0;if(X!=="attach-session")throw new k("she would wake up");if(!this.sessions.has("yakumo")){let B=this.st.make("root");this.put("yakumo",B,"1885"),this.st.welcome(B)}return this.attach(Z,J,"yakumo")}hers(){if(!this.sessions.has("koishi")){let J=this.st.make("koishi");this.put("koishi",J,"before you looked"),J.haunt(["echo hello","who","echo you came to look for me","echo nobody comes to look for me","cat .heart","echo i have to go now. keep the window","exit"])}return"koishi"}freshName(){for(let J of["gensokyo","makai","former-hell","bhava-agra","hakugyokurou","the-moon"])if(!this.sessions.has(J))return J;return String(this.sessions.size)}put(J,Z,Q){let X=this.win(Z),V={name:J,wins:[X],at:X,was:null,born:Q};return this.sessions.set(J,V),V}win(J){return this.st.room.append(J.el),J.el.classList.add("off"),{name:"sh",auto:!0,tree:{leaf:J},at:J,zoom:!1,tidy:0,copy:!1}}open(J,Z){if(!this.ready){this.ready=!0;for(let Q of this.st.conf().split(`
`)){let X=xJ(Q);if(X.length>0)try{this.run(X,Z)}catch(V){if(!(V instanceof k))throw V;this.tell(`.tmux.conf: ${V.message}`)}}}this.put(J,this.st.make(),o(this.st.minute()))}show(J){this.now=this.sessions.get(J),this.st.base.show(null),DJ("gap"),this.lay(),this.front.focus()}leave(J){this.arm(!1),this.now=null,this.prompt=null,this.lay(),this.st.base.focus();let Z=this.left;this.left=null,Z?.(J)}get first(){return Math.max(0,Math.min(9,Number(this.opt["base-index"])||0))}here(){let J=this.now??[...this.sessions.values()].pop();if(!J)throw new k("no server running on /tmp/tmux-1001/default. It is a kettle until somebody turns it on");return J}of(J){for(let Z of this.sessions.values())for(let Q of Z.wins)if(p(Q.tree).includes(J))return{s:Z,w:Q};return null}go(J){let Z=this.of(J);if(!Z)return;if(Z.w.at!==J)Z.w.zoom=Z.w.copy=!1;if(Z.w.at=J,Z.s.at!==Z.w)Z.s.was=Z.s.at,Z.s.at=Z.w;if(this.lay(),Z.s===this.now)J.focus()}chosen(J){if(this.now&&this.front!==J)this.go(J)}over(J){let Z=this.of(J);if(!Z)return!1;let{s:Q,w:X}=Z,V=p(X.tree).find((G)=>G!==J);J.kill();let B=RJ(X.tree,J);if(B){if(X.tree=B,X.at===J)X.at=V;X.zoom=!1}else{if(Q.wins.splice(Q.wins.indexOf(X),1),Q.wins.length===0){if(this.sessions.delete(Q.name),Q===this.now)this.leave("exited");return!0}if(Q.at===X)Q.at=Q.was&&Q.wins.includes(Q.was)?Q.was:Q.wins[Q.wins.length-1]}if(this.lay(),Q===this.now)this.front.focus();return!0}target(J,Z,Q){let X=this.of(Z)??{s:this.here(),w:this.here().at};if(!J)return{...X,p:p(X.w.tree).includes(Z)?Z:X.w.at};let V=/^(?:([^:]*):)?([^.]*)?(?:\.(.*))?$/.exec(J),B=V[1]?this.sessions.get(V[1]):X.s;if(!B)throw new k(`can't find session: ${V[1]}`);let G=Q&&V[1]===void 0&&V[3]===void 0,K=G?"":V[2]??"",Y=G?V[2]??"":V[3]??"",z=K===""?B===X.s?X.w:B.at:B.wins[Number(K)-this.first]??B.wins.find((I)=>I.name===K);if(!z)throw new k(`can't find window: ${K}`);let U=p(z.tree),H=U.indexOf(z.at),R=Y===""?z.at:Y==="+"?U[(H+1)%U.length]:Y==="-"?U[(H+U.length-1)%U.length]:U[Number(Y.replace(/^%/,""))-this.first];if(!R)throw new k(`can't find pane: ${Y}`);return{s:B,w:z,p:R}}verb(J){return{new:"new-session",a:"attach-session",at:"attach-session",attach:"attach-session",ls:"list-sessions",detach:"detach-client",neww:"new-window",splitw:"split-window",selectp:"select-pane",selectw:"select-window",killp:"kill-pane",killw:"kill-window",send:"send-keys",rename:"rename-session",renamew:"rename-window",resizep:"resize-pane",next:"next-window",prev:"previous-window",last:"last-window",lsk:"list-keys",lsw:"list-windows",lsp:"list-panes",bind:"bind-key",unbind:"unbind-key",set:"set-option",setw:"set-option","set-window-option":"set-option",source:"source-file",display:"display-message",confirm:"confirm-before",breakp:"break-pane",swapp:"swap-pane"}[J]??J}run(J,Z,Q){let X=this.verb(J[0]??""),V=J.slice(1),B=qZ(V,X==="split-window"?"tclp":"tnsc"),G=B.val.get("t");switch(X){case"new-session":throw new k("say that outside");case"attach-session":{let K=G??"";if(!this.sessions.has(K))throw new k(`can't find session: ${K}`);return this.show(K)}case"list-sessions":{if(this.sessions.size===0)this.here();return this.found=!0,`${[...this.sessions.values()].map((Y)=>`${Y.name}: ${Y.wins.length} windows (created ${Y.born})${Y===this.now?" (attached)":""}
`).join("")}${this.sessions.has("koishi")?"":`koishi: 1 windows (created before you looked)
`}`}case"list-windows":{let K=this.here();return K.wins.map((Y,z)=>`${z+this.first}: ${this.title(Y)}${this.mark(K,Y)} (${p(Y.tree).length} panes)
`).join("")}case"list-panes":{let{w:K}=this.target(G,Z,!1);return p(K.tree).map((Y,z)=>`${z+this.first}: ${Y.running}${Y===K.at?" (active)":""}
`).join("")}case"detach-client":if(!this.now)throw new k("no current client. You are not in anything");return this.leave(`detached (from session ${this.now.name})`);case"kill-server":this.here();for(let K of[...this.sessions.values()])this.shut(K);return;case"kill-session":{let K=G?this.sessions.get(G):this.here();if(!K)throw new k(`can't find session: ${G}`);return this.shut(K)}case"split-window":{let{w:K,p:Y}=this.target(G,Z,!0);if(p(K.tree).length>=PZ)throw new k("Cirno: That is NINE. There is nothing after nine");let U=B.has.has("h");if(!(!this.now||K!==this.now.at||(U?Y.cols()>=X0*2:Y.rows()>=6)))throw new k("no space for new pane. Suika would fit");let R=this.st.make();this.st.room.append(R.el);let I=parseInt(B.val.get("p")??B.val.get("l")??"50",10);if(K.tree=NJ(K.tree,Y,U,R,Number.isFinite(I)?1-I/100:0.5),K.zoom=!1,!B.has.has("d"))K.at=R;if(DJ("gap"),this.lay(),K===this.now?.at)K.at.focus();if(B.rest.length>0)R.said(B.rest.join(" "));return}case"new-window":{let K=this.here();if(K.wins.length>=PZ)throw new k("Cirno: That is NINE. There is nothing after nine");let Y=this.win(this.st.make());if(B.val.has("n"))this.christen(Y,B.val.get("n"));if(K.wins.push(Y),!B.has.has("d"))this.go(Y.at);else this.draw();if(B.rest.length>0)Y.at.said(B.rest.join(" "));return}case"kill-pane":return void this.over(this.target(G,Z,!0).p);case"kill-window":{let{w:K}=this.target(G,Z,!1);for(let Y of p(K.tree))this.over(Y);return}case"break-pane":{let{s:K,w:Y,p:z}=this.target(G,Z,!0),U=RJ(Y.tree,z);if(!U)throw new k("it has the window to itself as it is");return Y.tree=U,Y.at=p(U)[0],K.wins.push(this.win(z)),this.go(z)}case"select-window":{let{w:K}=this.target(G,Z,!1);return this.go(K.at)}case"next-window":case"previous-window":{let K=this.here(),Y=K.wins.indexOf(K.at)+(X==="next-window"?1:-1);return this.go(K.wins[(Y+K.wins.length)%K.wins.length].at)}case"last-window":{let K=this.here();if(!K.was||!K.wins.includes(K.was))throw new k("no last window");return this.go(K.was.at)}case"select-pane":{let{w:K,p:Y}=this.target(G,Z,!0),z=[...B.has].map((H)=>RZ[H]).find(Boolean),U=z?zZ(K.tree,K.at,z):Y;if(U)this.go(U);return}case"swap-pane":{let{w:K}=this.target(G,Z,!0),Y=p(K.tree),z=Y.indexOf(K.at),U=Y[(z+(B.has.has("U")?Y.length-1:1))%Y.length];return K.tree=SJ(K.tree,K.at,U),this.lay()}case"resize-pane":{let{w:K,p:Y}=this.target(G,Z,!0),z=[...B.has].map((U)=>RZ[U]).find(Boolean);if(B.has.has("Z"))K.zoom=!K.zoom&&p(K.tree).length>1;else if(z)mJ(K.tree,Y,z);return this.lay()}case"next-layout":case"select-layout":{let{w:K}=this.target(G,Z,!1),Y=p(K.tree),z=B.rest[0]?["even-horizontal","even-vertical","tiled"].indexOf(B.rest[0]):K.tidy++%3;if(z<0)throw new k(`unknown layout: ${B.rest[0]}`);return K.tree=vJ(Y,z!==1,z===2),K.zoom=!1,this.lay()}case"display-panes":return this.count(!0);case"clock-mode":return this.clock(this.target(G,Z,!0).p);case"copy-mode":{if(!this.now)return;return this.now.at.copy=!0,this.front.scroll(-0.5),this.draw()}case"send-keys":{let{p:K}=this.target(G,Z,!0);for(let Y of B.rest)if(Y==="Enter"||Y==="C-m")K.press("enter");else if(/^C-\w$/.test(Y))K.press(`^${Y[2].toLowerCase()}`);else if(/^(Up|Down|Left|Right|Tab|Space|Escape)$/.test(Y))K.press(Y==="Escape"?"esc":Y.toLowerCase());else if(K.keys)for(let z of Y)K.press(z);else K.type(Y);return}case"rename-window":return this.christen(this.target(G,Z,!1).w,B.rest[0]??""),this.draw();case"rename-session":{let K=this.here(),Y=(B.rest[0]??"").replace(/[.:\s]/g,"_").slice(0,20);if(!Y||this.sessions.has(Y))throw new k(Y?`duplicate session: ${Y}`:"it has to be called something");return this.sessions.delete(K.name),K.name=Y,this.sessions.set(Y,K),this.draw()}case"confirm-before":return this.ask(`${V[0]}? (y/n)`,null,()=>this.does(V));case"command-prompt":{let K=this.here(),Y=V[0]==="rename-window"?this.title(K.at):V[0]==="rename-session"?K.name:"";return this.ask(V[0]?`(${V[0]}) `:":",Y,(z)=>this.does(V[0]?[...V,z]:xJ(z)))}case"display-message":return this.fill(B.rest.join(" "));case"list-keys":return`prefix, and then

${DZ.filter(([,,K])=>K).map(([K,,Y])=>`  \x1B[33m${K.padEnd(6)}\x1B[0m ${Y}`).join(`
`)}

prefix: \x1B[35m${this.opt.prefix.replace("^","Ctrl-")}\x1B[0m. All of them can be changed in ~/.tmux.conf
`;case"bind-key":{let K=B.has.has("n"),Y=V.filter((H)=>!/^-[nr]$/.test(H)),[z,...U]=Y;if(!z||U.length===0)throw new k("bind what, to what?");(K?this.bare:this.binds).set(fJ(z),U);return}case"unbind-key":for(let K of B.rest)this.binds.delete(fJ(K));return;case"set-option":{let K=V.filter((R)=>!/^-\w+$/.test(R)),[Y="",...z]=K;if(Y==="mouse"||Y==="default-terminal"||Y==="escape-time"||Y==="history-limit"||Y==="mode-keys")return;if(!(Y in this.opt))throw new k(`invalid option: ${Y}`);let U=this.opt[Y],H=z.length>0?z.join(" "):U==="on"?"off":"on";return this.opt[Y]=Y==="prefix"?fJ(H):H,this.draw(),Y==="synchronize-panes"&&Q===void 0&&H==="on"?"Suika is copying you. All of her":void 0}case"source-file":this.ready=!1;return;default:throw new k(`unknown command: ${J[0]??""}`)}}christen(J,Z){J.name=Z.slice(0,16),J.auto=!Z}shut(J){for(let Z of[...J.wins])for(let Q of p(Z.tree))this.over(Q)}lay(){let{room:J,base:Z}=this.st,Q=this.now,X=Q?.at??null;for(let V of J.querySelectorAll(".seam"))V.remove();Z.el.classList.toggle("off",X!==null);for(let V of this.sessions.values())for(let B of V.wins)for(let G of p(B.tree))G.el.classList.toggle("off",B!==X||B.zoom&&G!==B.at);if(J.parentElement.classList.toggle("cut",X!==null),J.classList.toggle("many",X!==null&&!X.zoom&&p(X.tree).length>1),X){p(X.tree).forEach((V,B)=>V.el.dataset.n=String(B+this.first));for(let[V,B]of qJ(X.zoom?{leaf:X.at}:X.tree)){let G=V.el.style;V.el.classList.toggle("at",V===X.at),G.left=`calc(${B.x*100}% + ${B.x>0.000001?5:0}px)`,G.top=`calc(${B.y*100}% + ${B.y>0.000001?5:0}px)`,G.right=`calc(${(1-B.x-B.w)*100}% + ${B.x+B.w<0.999999?5:0}px)`,G.bottom=`calc(${(1-B.y-B.h)*100}% + ${B.y+B.h<0.999999?5:0}px)`}if(!X.zoom)for(let V of gJ(X.tree)){let B=document.createElement("div");B.className=`seam ${V.of.row?"v":"h"}`,B.style.cssText=V.of.row?`left:${V.x*100}%;top:${V.y*100}%;height:${V.h*100}%`:`left:${V.x*100}%;top:${V.y*100}%;width:${V.w*100}%`;for(let G=0;G<4;G++){let K=document.createElement("i"),Y=22+G*18+G*7%5;K.style.cssText=V.of.row?`left:${1+G%2*2}px;top:${Y}%;animation-delay:${G*-1.7}s`:`top:${2+G%2*2}px;left:${Y}%;animation-delay:${G*-1.7}s`,B.append(K)}J.append(B),this.cuts.set(B,V)}}this.draw(),this.st.keys(this.front.keys)}cuts=new WeakMap;drag(J){let Z=J.target,Q=this.cuts.get(Z.closest(".seam")??Z);if(!Q)return;J.preventDefault();let{room:X}=this.st,V=X.getBoundingClientRect(),B=(K)=>{let Y=Q.of.row?((K.clientX-V.left)/V.width-Q.all.x)/Q.all.w:((K.clientY-V.top)/V.height-Q.all.y)/Q.all.h;Q.of.r=yJ(Y),this.lay()},G=()=>{window.removeEventListener("pointermove",B),window.removeEventListener("pointerup",G),window.removeEventListener("pointercancel",G),this.front.focus()};window.addEventListener("pointermove",B),window.addEventListener("pointerup",G),window.addEventListener("pointercancel",G)}count(J){clearTimeout(this.numbered),this.numbered=J?window.setTimeout(()=>this.count(!1),B0):0,this.st.room.classList.toggle("numbered",J&&this.now!==null)}clocks=new Set;clock(J){let Z=o(this.st.minute()),Q=Array.from({length:6},(X,V)=>[...Z].map((B)=>{let G=Number(G0[B][V]);return[4,2,1].map((K)=>G&K?"\x1B[7m  \x1B[0m":"  ").join("")}).join("  "));J.show(Q.join(`
`)),J.el.querySelector(".cover").classList.add("mid"),this.clocks.add(J)}tick(){for(let J of this.clocks)if(J.el.querySelector(".cover.mid"))this.clock(J);else this.clocks.delete(J);if(this.now)this.draw()}title(J){return J.auto?J.at.running:J.name}mark(J,Z){return`${Z===J.at?"*":Z===J.was?"-":""}${Z.zoom?"Z":""}`}fill(J){let Z=this.here(),Q=o(this.st.minute());return J.replace(/#([SHWI])|#\{(\w+)\}|%([HMj])/g,(X,V,B,G)=>V==="S"||B==="session_name"?Z.name:V==="H"||B==="host"?"kappa-tty":V==="W"||B==="window_name"?this.title(Z.at):V==="I"?String(Z.wins.indexOf(Z.at)+this.first):G==="H"?Q.slice(0,2):G==="M"?Q.slice(3):G==="j"?String(this.st.day()+1):"")}tell(J){this.told=J,this.toldUntil=performance.now()+3200,this.draw(),setTimeout(()=>this.draw(),3300)}ask(J,Z,Q){let X=null;if(Z!==null){X=document.createElement("input"),X.value=Z;for(let[V,B]of Object.entries({autocomplete:"off",autocapitalize:"off",spellcheck:"false","aria-label":J}))X.setAttribute(V,B);X.addEventListener("keydown",(V)=>{if(V.key!=="Enter"&&V.key!=="Escape")return;V.preventDefault();let B=X.value;if(this.prompt=null,this.front.focus(),this.draw(),V.key==="Enter"&&B.trim())Q(B)})}if(this.prompt={label:J,input:X,ok:Q},this.draw(),X)X.focus({preventScroll:!0}),X.select();else this.st.keys(["y","n"])}shown="";draw(){let{bar:J}=this.st,Z=this.now,Q=Z!==null&&(this.opt.status!=="off"||this.prompt!==null||performance.now()<this.toldUntil);if(J.classList.toggle("on",Q),!Z||!Q)return void(this.shown="");let X=performance.now()<this.toldUntil?this.told:"",V=this.fill(this.opt["status-right"]),B=this.fill(this.opt["status-left"]),G=Z.wins.map((U,H)=>`${H+this.first}:${this.title(U)}${this.mark(Z,U)}`),K=[this.prompt?.label,X,B,...G,Z.at.copy?"[look back]":V,this.opt["status-style"]].join(`
`);if(K===this.shown)return;this.shown=K;let Y=(U,H="")=>{let R=document.createElement("span");return R.textContent=U,R.className=H,R},z=new Map((this.opt["status-style"]??"").split(",").map((U)=>U.split("=")));if(J.style.background=UZ[z.get("bg")??""]??"",J.style.color=UZ[z.get("fg")??""]??"",this.prompt){if(J.replaceChildren(Y(this.prompt.label)),this.prompt.input)J.append(this.prompt.input);return}if(X)return J.replaceChildren(Y(X));J.replaceChildren(Y(B),...Z.wins.map((U,H)=>{let R=document.createElement("button");return R.type="button",R.textContent=G[H],R.className=U===Z.at?"at":"",R.tabIndex=-1,R.onclick=()=>this.go(U.at),R}),Y(Z.at.copy?"[look back]":V,"far"))}}function fJ(J){let Z=/^C-(.)$/i.exec(J);if(Z)return`^${Z[1].toLowerCase()}`;return{Space:"space",PageUp:"pgup",PageDown:"pgdn",Left:"left",Right:"right",Up:"up",Down:"down",Enter:"enter",Escape:"esc",Tab:"tab"}[J]??J}function qZ(J,Z){let Q=new Set,X=new Map,V=[];for(let B=0;B<J.length;B++){let G=J[B];if(V.length>0||!/^-[A-Za-z]+$/.test(G)){V.push(G);continue}for(let Y of G.slice(1))Q.add(Y);let K=G[G.length-1];if(Z.includes(K)&&B+1<J.length)X.set(K,J[++B])}return{has:Q,val:X,rest:V}}class QJ extends Error{}var K0=["2>&1","2>>","&>",">>","&&","||","2>","|",";","&",">","<","(",")",`
`];function C0(J){let Z=[],Q=null,X=(B,G,K)=>{Q??=[];let Y=Q[Q.length-1];if(Y&&Y.quoted===G&&Y.live===K)Y.text+=B;else Q.push({text:B,quoted:G,live:K})},V=()=>{if(Q)Z.push({word:Q});Q=null};for(let B=0;B<J.length;){let G=J[B];if(G===" "||G==="\t"){V(),B++;continue}if(G==="#"&&!Q){while(B<J.length&&J[B]!==`
`)B++;continue}if(G==="\\"){if(J[B+1]!==`
`)X(J[B+1]??"",!0,!1);B+=2;continue}if(G==="'"){let Y=J.indexOf("'",B+1);if(Y<0)throw new QJ("unexpected EOF while looking for matching `''");X(J.slice(B+1,Y),!0,!1),B=Y+1;continue}if(G==='"'){let Y="";B++,X("",!0,!0);while(B<J.length&&J[B]!=='"')if(J[B]==="\\"&&'"\\$`'.includes(J[B+1]??" "))X(Y,!0,!0),Y="",X(J[B+1],!0,!1),B+=2;else if(J[B]==="$"&&J[B+1]==="("){let z=MZ(J,B+1);Y+=J.slice(B,z+1),B=z+1}else Y+=J[B++];if(B>=J.length)throw new QJ("unexpected EOF while looking for matching `\"'");X(Y,!0,!0),B++;continue}if(G==="$"&&J[B+1]==="("){let Y=MZ(J,B+1);X(J.slice(B,Y+1),!1,!0),B=Y+1;continue}if(G==="`"){let Y=J.indexOf("`",B+1);if(Y<0)throw new QJ("unexpected EOF while looking for matching ``'");X(`$(${J.slice(B+1,Y)})`,!1,!0),B=Y+1;continue}let K=K0.find((Y)=>J.startsWith(Y,B)&&!(Y.startsWith("2")&&Q));if(K){V(),Z.push({op:K}),B+=K.length;continue}X(G,!1,!0),B++}return V(),Z}function MZ(J,Z){let Q=0;for(let X=Z;X<J.length;X++)if(J[X]==="(")Q++;else if(J[X]===")"&&--Q===0)return X;throw new QJ("unexpected EOF while looking for matching `)'")}var _J=(J)=>J&&("word"in J)&&J.word.length===1&&!J.word[0].quoted?J.word[0].text:null;function jZ(J){let Z=C0(J),Q=0,X=()=>Z[Q]&&("op"in Z[Q])?Z[Q].op:null,V=()=>{let R=Z[Q];return new QJ(`syntax error near unexpected token \`${!R?"newline":("op"in R)?R.op===`
`?"newline":R.op:R.word.map((I)=>I.text).join("")}'`)},B=(R)=>{if(_J(Z[Q])!==R)throw V();Q++},G=()=>{while(X()===`
`||X()===";")Q++};function K(R){let I=[];while(X()===`
`)Q++;while(Q<Z.length&&X()!==")"&&!R.includes(_J(Z[Q])??"")){let A=Y(),j=X();if(j==="&&"||j==="||"||j===";"||j==="&"||j===`
`)if(Q++,I.push({node:A,then:j===`
`?";":j}),j==="&&"||j==="||")while(X()===`
`)Q++;else while(X()===`
`)Q++;else{I.push({node:A,then:";"});break}}return{t:"list",items:I}}function Y(){let R=!1;if(_J(Z[Q])==="!")R=!0,Q++;let I=[U()];while(X()==="|"){Q++;while(X()===`
`)Q++;I.push(U())}return I.length===1&&!R?I[0]:{t:"pipe",parts:I,not:R}}function z(...R){G();let I=K(R);if(I.items.length===0)throw V();return I}function U(){let R=_J(Z[Q]);if(X()==="("){Q++;let j=K([]);if(X()!==")")throw V();return Q++,{t:"sub",body:j}}if(R==="{"){Q++;let j=z("}");return B("}"),j}if(R==="for"){Q++;let j=_J(Z[Q++])??"";if(!/^\w+$/.test(j))throw new QJ("syntax error: bad for loop variable");let O=[];if(_J(Z[Q])==="in"){Q++;while(Z[Q]&&"word"in Z[Q])O.push(Z[Q++].word)}G(),B("do");let T=z("done");return B("done"),{t:"for",name:j,words:O,body:T}}if(R==="while"||R==="until"){Q++;let j=z("do");B("do");let O=z("done");return B("done"),{t:"while",test:j,until:R==="until",body:O}}if(R==="if"||R==="elif"){Q++;let j=z("then");B("then");let O=z("else","elif","fi"),T=null;if(_J(Z[Q])==="elif")return{t:"if",test:j,yes:O,no:U()};if(_J(Z[Q])==="else")Q++,T=z("fi");return B("fi"),{t:"if",test:j,yes:O,no:T}}let I=[],A=[];for(;Q<Z.length;){let j=Z[Q];if("word"in j){I.push(j.word),Q++;continue}if(j.op==="2>&1"){A.push({op:"2>&1",to:[]}),Q++;continue}if(j.op!==">"&&j.op!==">>"&&j.op!=="<"&&j.op!=="2>"&&j.op!=="2>>"&&j.op!=="&>")break;let O=Z[Q+1];if(!O||!("word"in O))throw Q++,V();A.push({op:j.op,to:O.word}),Q+=2}if(I.length+A.length===0)throw V();return{t:"cmd",words:I,redirects:A}}let H=K([]);if(Q<Z.length)throw V();return H}class CJ extends Error{}class UJ extends Error{}var Y0=new Set(["su","sudo","passwd"]),HJ=120000,FZ=400;class pJ{root;programs;io;levels;history=[];code=0;ran=0;constructor(J,Z,Q,X,V,B){this.root=J;this.programs=Z;this.io=Q;this.levels=[{user:X,cwd:V,env:new Map(Object.entries(B))}]}get level(){return this.levels[this.levels.length-1]}push(J,Z=this.level,Q=Z.cwd){let X=new Map(Z.env);X.set("USER",J),this.levels.push({user:J,cwd:Q,env:X})}pop(){if(this.levels.length===1)return!1;return this.levels.pop(),!0}at(J,Z=this.level){return t(this.root,m(Z.cwd,J),Z.user)}read(J,Z){let Q=this.at(J,Z);if(typeof Q==="string")return Error(Q);if(Q.kind==="dir")return Error("Is a directory");if(!h(Q,Z.user,4))return Error("Permission denied");return s(Q)}write(J,Z,Q,X){let V=m(X.cwd,J),B=t(this.root,V,X.user);if(typeof B!=="string"){if(B.kind==="dir")return"Is a directory";if(!h(B,X.user,2))return"Permission denied";if(B.write)return B.write(Z,Q);return B.text=((Q?s(B):"")+Z).slice(-HJ),null}return B==="No such file or directory"?this.put(V,{kind:"file",mode:420,owner:X.user,text:Z},X):B}put(J,Z,Q){let X=t(this.root,YJ(J),Q.user);if(typeof X==="string")return X;if(X.kind!=="dir")return"Not a directory";if(!h(X,Q.user,2))return"Permission denied";if(typeof X.kids==="function")return"Read-only file system";let V=l(X),B=V.get(a(J));if(B&&X.mode&512&&B.owner!==Q.user&&Q.user!=="root")return"Operation not permitted";if(Z)V.set(a(J),Z);else V.delete(a(J));return null}which(J,Z){if(J.includes("/")){let Q=this.at(J,Z);return typeof Q==="string"?Q:{path:m(Z.cwd,J),file:Q}}for(let Q of(Z.env.get("PATH")??"").split(":")){let X=m(Z.cwd,`${Q||"."}/${J}`),V=t(this.root,X,Z.user);if(typeof V!=="string"&&V.kind==="file"&&h(V,Z.user,1))return{path:X,file:V}}return"command not found"}async dollars(J,Z){let Q="";for(let X=0;X<J.length;){if(J[X]!=="$"){Q+=J[X++];continue}if(J[X+1]==="("){let G=0,K=X+1;for(;K<J.length;K++)if(J[K]==="(")G++;else if(J[K]===")"&&--G===0)break;let Y=J.slice(X+2,K);X=K+1;let z=/^\((.*)\)$/s.exec(Y);if(z){Q+=this.sum(z[1],Z.level);continue}let U="";await this.script(Y,{...Z,level:{...Z.level,env:new Map(Z.level.env)},tty:!1,out:(H)=>{if(U+=H,U.length>HJ)throw new UJ},deep:Z.deep+1}),Q+=U.replace(/\n+$/,"");continue}let V=/^\$(?:\{(\w+|[?$#!])\}|(\w+|[?$#!]))/.exec(J.slice(X));if(!V){Q+=J[X++];continue}let B=V[1]??V[2];Q+=B==="?"?String(this.code):B==="$"?"1789":B==="!"?"":B==="RANDOM"?String(Math.floor(Math.random()*32768)):B==="PWD"?Z.level.cwd:Z.level.env.get(B)??"",X+=V[0].length}return Q}sum(J,Z){let Q=J.replace(/\$?([A-Za-z_]\w*)/g,(Y,z)=>Z.env.get(z)??"0").replace(/\s+/g,""),X=0,V=()=>{if(Q[X]==="-")return X++,-V();if(Q[X]==="("){X++;let z=G();return X++,z}let Y=/^\d+/.exec(Q.slice(X));if(!Y)throw new QJ(`${J}: syntax error: operand expected`);if(X+=Y[0].length,!/^0\d/.test(Y[0]))return Number(Y[0]);if(/[89]/.test(Y[0]))throw new QJ(`${Y[0]}: value too great for base (error token is "${Y[0]}"). Cirno would like a word`);if(Y[0]==="031")this.programs.get("(031")?.(this.call("oct",[],{level:Z,stdin:null,out:this.io.out,err:this.io.out,tty:!0,deep:0},Z));return parseInt(Y[0],8)},B=()=>{let Y=V();while("*/%".includes(Q[X]||" ")){let z=Q[X++],U=V();if(z!=="*"&&U===0)throw new QJ('division by 0 (error token is "0")');Y=z==="*"?Y*U:z==="/"?Math.trunc(Y/U):Y%U}return Y},G=()=>{let Y=B();while("+-".includes(Q[X]||" "))Y=Q[X++]==="+"?Y+B():Y-B();return Y},K=G();if(X<Q.length)throw new QJ(`${J}: syntax error in expression`);return String(K)}async expand(J,Z){let{level:Q}=Z,X=[],V=[],B=!1;for(let[G,K]of J.entries()){let Y=K.text;if(G===0&&!K.quoted&&/^~(?=\/|$)/.test(Y))Y=(Q.env.get("HOME")??"/")+Y.slice(1);let z=K.live&&Y.includes("$");if(z)Y=await this.dollars(Y,Z);if(K.quoted||!z){X.push({text:Y,quoted:K.quoted}),B||=K.quoted||Y!=="";continue}Y.split(/\s+/).forEach((H,R)=>{if(R>0&&(X.length>0||B))V.push(X),X=[],B=!1;if(H)X.push({text:H,quoted:!1}),B=!0})}if(B)V.push(X);return V.flatMap((G)=>{let K=G.map((z)=>z.text).join("");if(!G.some((z)=>!z.quoted&&/[*?]/.test(z.text)))return[K];let Y=this.matching(K,Q);return Y.length>0?Y:[K]})}matching(J,Z){let Q=J.split("/").filter((V,B)=>V||B===0),X=Q[0]===""?["/"]:[""];for(let V of Q[0]===""?Q.slice(1):Q){let B=[];for(let G of X){if(!/[*?]/.test(V)){if(typeof this.at(G+V||".",Z)!=="string")B.push(`${G}${V}/`);continue}let K=this.at(G||".",Z),Y=AJ(V);if(typeof K==="string"||K.kind!=="dir"||!h(K,Z.user,4))continue;for(let[z,U]of[...l(K)].sort())if(Y.test(z)&&!U.unlisted&&(V.startsWith(".")||!z.startsWith(".")))B.push(`${G}${z}/`)}X=B}return X.map((V)=>V.slice(0,-1))}async line(J){let{io:Z}=this;this.ran=0;let Q=(X)=>Z.out(X);try{if(/(?:^|;)\s*([^\s;]+)\s*\(\)\s*\{\s*\1\s*\|\s*\1\s*&\s*\}\s*;\s*\1\s*$/.test(J)){await this.programs.get(":(")?.(this.call(":",[],{level:this.level,stdin:null,out:Q,err:Q,tty:!0,deep:0},this.level)),this.code=254;return}await this.script(J,{level:this.level,stdin:null,out:Q,err:Q,tty:!0,deep:0})}catch(X){if(!(X instanceof CJ))throw X;Z.out(`^C
`),this.code=130}}async script(J,Z){if(Z.deep>12)return Z.err(`sh: maximum nesting level exceeded. It is turtles, and then it is Genjii
`),this.code=1;try{return await this.run(jZ(J),Z)}catch(Q){if(Q instanceof QJ)return Z.err(`sh: ${Q.message}
`),this.code=2;if(Q instanceof UJ)return this.code=141;throw Q}}async run(J,Z){if(++this.ran%40===0)await this.io.sleep(0);if(this.io.stopped())throw new CJ;switch(J.t){case"list":{let Q=!1;for(let{node:X,then:V}of J.items){if(!Q)await this.run(X,Z);Q=V==="&&"?this.code!==0:V==="||"?this.code===0:!1}return this.code}case"sub":return this.run(J.body,{...Z,level:{...Z.level,env:new Map(Z.level.env)}});case"for":{let Q=(await Promise.all(J.words.map((X)=>this.expand(X,Z)))).flat();for(let X of Q.slice(0,FZ))Z.level.env.set(J.name,X),await this.run(J.body,Z);return this.code}case"while":for(let Q=0;Q<FZ;Q++){if(await this.run(J.test,Z)===0===J.until)return this.code=0;await this.run(J.body,Z),await this.io.sleep(12)}return Z.err(`sh: that is enough of that
`),this.code=1;case"if":if(await this.run(J.test,Z)===0)return this.run(J.yes,Z);return J.no?this.run(J.no,Z):this.code=0;case"pipe":{let Q=J.parts.map((B)=>B.t==="cmd"&&B.redirects.length===0&&B.words.length===1&&B.words[0].length===1?B.words[0][0].text:""),X=Q.every((B)=>B&&typeof this.which(B,Z.level)==="string")?await this.programs.get("|")?.(this.call("|",Q,Z,Z.level)):void 0;if(typeof X==="number")return this.code=X;let V=Z.stdin;for(let[B,G]of J.parts.entries()){if(B===J.parts.length-1){await this.run(G,{...Z,stdin:V});break}let K="";try{await this.run(G,{...Z,level:{...Z.level,env:new Map(Z.level.env)},stdin:V,tty:!1,out:(Y)=>{if(K+=Y,K.length>HJ)throw new UJ}})}catch(Y){if(!(Y instanceof UJ))throw Y}V=K}if(J.not)this.code=this.code===0?1:0;return this.code}case"cmd":return this.code=await this.command(J.words,J.redirects,Z)}}async command(J,Z,Q){let X=new Map,V=0;for(;V<J.length;V++){let R=J[V],I=R[0].quoted?null:/^([A-Za-z_]\w*)=/.exec(R[0].text);if(!I)break;let A=[{...R[0],text:R[0].text.slice(I[0].length)},...R.slice(1)];X.set(I[1],(await this.expand(A,Q)).join(" "))}let B=[];for(let R of J.slice(V))B.push(...await this.expand(R,Q));let{stdin:G,out:K,err:Y,tty:z}=Q,U=[];for(let R of Z){if(R.op==="2>&1"){Y=K;continue}let I=(await this.expand(R.to,Q)).join(" ");if(R.op==="<"){let L=this.read(I,Q.level);if(L instanceof Error)return Q.err(`sh: ${I}: ${L.message}
`),1;G=L;continue}let A=this.at(I,Q.level),j=typeof A!=="string"?A.kind==="dir"?"Is a directory":h(A,Q.level.user,2)?null:"Permission denied":null;if(j)return Q.err(`sh: ${I}: ${j}
`),1;let O={path:I,append:R.op.endsWith(">>"),text:""};U.push(O);let T=(L)=>{if(O.text+=L,O.text.length>HJ)throw new UJ};if(R.op!=="2>"&&R.op!=="2>>")K=T,z=!1;if(R.op.startsWith("2")||R.op==="&>")Y=T}let H=0;try{if(B.length===0)for(let[R,I]of X)Q.level.env.set(R,I);else{let R=new Map([...X.keys()].map((I)=>[I,Q.level.env.get(I)]));for(let[I,A]of X)Q.level.env.set(I,A);try{H=await this.exec(B,{...Q,stdin:G,out:K,err:Y,tty:z})}finally{for(let[I,A]of R)if(A===void 0)Q.level.env.delete(I);else Q.level.env.set(I,A)}}}catch(R){if(!(R instanceof UJ)||U.length===0)throw R;H=1}for(let R of U){let I=this.write(R.path,R.text,R.append,Q.level);if(!I)continue;Q.err(`sh: ${R.path}: ${I}
`),H=1}return H}call(J,Z,Q,X){return{name:J,args:Z,stdin:Q.stdin,out:Q.out,err:Q.err,tty:Q.tty,level:X,sh:this,io:this.io,run:(V,B=X)=>this.exec(V,{...Q,level:B,deep:Q.deep+1}),script:(V,B=X)=>this.script(V,{...Q,level:B,deep:Q.deep+1}),hear:async(V)=>{let B="",G=(K)=>void(B=(B+K).slice(0,HJ));return await this.exec(V,{...Q,level:X,stdin:null,out:G,err:G,tty:!1,deep:Q.deep+1}),B}}}async exec(J,Z){if(Z.deep>24)return Z.err(`sh: maximum nesting level exceeded. It is turtles, and then it is Genjii
`),1;let[Q,...X]=J,V=(z,U)=>z(this.call(a(Q),X,Z,U)),B=this.programs.get(`:${Q}`);if(B)return await V(B,Z.level)??0;let G=this.which(Q,Z.level);if(typeof G==="string"){if(G!=="command not found")Z.err(`sh: ${Q}: ${G}
`);else return await V(this.programs.get("?"),Z.level)??127;return G==="Permission denied"?126:127}if(G.file.kind==="dir")return Z.err(`sh: ${Q}: Is a directory
`),126;if(!h(G.file,Z.level.user,1))return Z.err(`sh: ${Q}: Permission denied
`),126;let K=G.file.mode&PJ&&!Y0.has(G.file.prog??"")?{...Z.level,user:G.file.owner,env:new Map(Z.level.env)}:Z.level;if(G.file.prog){let z=this.programs.get(G.file.prog);return z?await V(z,K)??0:127}let Y=new Map(K.env);return X.forEach((z,U)=>Y.set(String(U+1),z)),Y.set("0",Q).set("#",String(X.length)).set("@",X.join(" ")),this.script(s(G.file),{...Z,level:{...K,env:Y},deep:Z.deep+1})}recall(J){let Z=!0,Q=J.replace(/(^|\s)!(!|\d+|-\d+|[A-Za-z]\w*)/g,(X,V,B)=>{let G=this.history,K=B==="!"?G[G.length-1]:/^-/.test(B)?G[G.length+Number(B)]:/^\d/.test(B)?G[Number(B)-1]:[...G].reverse().find((Y)=>Y.startsWith(B));if(K===void 0)Z=!1;return V+(K??"")});return Z?Q:null}complete(J){let Z=Math.max(J.lastIndexOf(" "),J.lastIndexOf("|"),J.lastIndexOf(";"),J.lastIndexOf(">"))+1,Q=J.slice(Z),X=/(^|[|;&(]\s*|sudo\s+)$/.test(J.slice(0,Z).trimStart()),{level:V}=this;if(X&&!Q.includes("/")){let Y=new Set([...this.programs.keys()].filter((z)=>z.startsWith(":")).map((z)=>z.slice(1)));for(let z of(V.env.get("PATH")??"").split(":")){let U=this.at(z,V);if(typeof U!=="string"){for(let[H,R]of l(U))if(!R.unlisted)Y.add(H)}}return{from:Z,options:[...Y].filter((z)=>/^\w/.test(z)&&z.startsWith(Q)).sort()}}let B=Q.lastIndexOf("/")+1,G=Q.slice(B),K=this.at(Q.slice(0,B).replace(/^~/,V.env.get("HOME")??"/")||".",V);if(typeof K==="string"||K.kind!=="dir"||!h(K,V.user,4))return{from:Z,options:[]};return{from:Z,options:[...l(K)].filter(([Y,z])=>!z.unlisted&&Y.startsWith(G)&&(G.startsWith(".")||!Y.startsWith("."))).map(([Y,z])=>Q.slice(0,B)+Y+(z.kind==="dir"?"/":"")).sort()}}}var _0=600,z0={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Enter:"enter",Escape:"esc",Tab:"tab",Backspace:"back",Delete:"del",Home:"home",End:"end",PageUp:"pgup",PageDown:"pgdn"},P0=["ls /home/koishi","cat /home/koishi/hello","cd /home/koishi","who is behind you","echo hello","mv me closer","man koishi","gap somewhere nice","ps | grep me"],IZ=[" (are you still there?)"," # that is a nice thing to type"," && look behind you"," please"," # I like this part"," | hug"];function U0(J){let Z=z0[J.key]??(/^F\d+$/.test(J.key)?J.key.toLowerCase():[...J.key].length===1?J.key:null);if(Z===null||J.metaKey||J.altKey&&!J.ctrlKey&&Z.length>1)return null;return J.ctrlKey&&!J.altKey?`^${Z.toLowerCase()}`:Z}class iJ{frame;el=document.createElement("div");shell;running="sh";busy=!1;glass=document.createElement("div");prompt=document.createElement("span");input=document.createElement("input");line=null;paint="";stop=!1;dead=!1;wake=null;answer=null;back=0;draft="";tabbed="";seek="";reading=null;heard=[];hear=null;cover=null;constructor(J,Z){this.frame=J;let{el:Q,glass:X,prompt:V,input:B}=this;Q.className="pane",X.className="glass",X.setAttribute("aria-live","polite");for(let[K,Y]of Object.entries({autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"send","aria-label":"Command","data-1p-ignore":"","data-lpignore":"true"}))B.setAttribute(K,Y);let G=document.createElement("label");G.append(V,B),X.append(G),Q.append(X),B.addEventListener("keydown",(K)=>this.key(K)),B.addEventListener("input",()=>{if(!this.reading&&!J.armed())return;let K=this.reading?B.value:B.value.slice(-1);this.put(this.reading?"":B.value.slice(0,-1));for(let Y of K)if(!J.takes(this,Y))this.feed(Y)}),X.addEventListener("click",()=>{if(String(getSelection()??""))return;J.chosen(this),this.focus()}),this.shell=new pJ(Z.root,Z.programs,this.io(),Z.user,Z.cwd,Z.env),this.ready()}focus(){if(this.input.focus({preventScroll:!0}),!this.cover)this.down()}blur(){this.input.blur()}holds(J){return J===this.input}get typed(){return this.holds(document.activeElement)&&this.input.value!==""}get keys(){return this.reading}kill(){if(this.dead)return;this.dead=this.stop=!0,this.reply(null),this.hear?.(null),this.wake?.(),this.el.remove()}show(J){if(this.cover?.remove(),this.cover=null,J===null)return;this.cover=document.createElement("div"),this.cover.className="cover";for(let Z of J.split(`
`)){let Q=document.createElement("div");this.fill(Q,Z||" "),this.cover.append(Q)}this.el.append(this.cover)}get covered(){return this.cover!==null}scroll(J){this.glass.scrollBy(0,this.glass.clientHeight*J)}cols(){let J=document.createElement("span");J.textContent="0".repeat(20),this.glass.append(J);let Z=J.getBoundingClientRect().width/20;return J.remove(),Math.max(20,Math.floor((this.glass.clientWidth-20)/(Z||8)))}rows(){let J=this.prompt.parentElement.getBoundingClientRect().height||parseFloat(getComputedStyle(this.glass).lineHeight)||18;return Math.max(6,Math.floor((this.glass.clientHeight-18)/Math.min(J,26))-1)}key(J){if(J.isComposing)return;this.touchedAt=performance.now();let Z=U0(J);if(Z!==null&&this.frame.takes(this,Z))return J.preventDefault();if(this.reading){if(Z===null)return;if(J.preventDefault(),Z==="^c")this.interrupt();else this.feed(Z);return}let{input:Q}=this,X=J.key.toLowerCase();if(J.key!=="Tab")this.tabbed="";if(J.ctrlKey&&!J.altKey&&!J.metaKey){let V=Q.selectionStart??0;if(X==="c"&&(String(getSelection()??"")||Q.selectionStart!==Q.selectionEnd))return;if(X==="c")this.interrupt();else if(X==="d"){if(Q.value)return;if(this.answer)this.reply(null);else if(!this.busy)this.enter("exit")}else if(X==="l")this.clear();else if(X==="a")Q.setSelectionRange(0,0);else if(X==="e")Q.setSelectionRange(Q.value.length,Q.value.length);else if(X==="u")this.put(Q.value.slice(V),0);else if(X==="k")this.put(Q.value.slice(0,V),V);else if(X==="r"){this.seek||=Q.value;let B=this.shell.history,G=B.length-this.back-1;while(G>=0&&!B[G].includes(this.seek))G--;if(G>=0)this.back=B.length-G,this.put(B[G])}else return;if(X!=="r")this.seek="";J.preventDefault();return}if(this.seek="",J.key==="Enter")this.send();else if(J.key==="Tab")this.tab();else if(J.key==="ArrowUp")this.older(1);else if(J.key==="ArrowDown")this.older(-1);else if(J.key==="PageUp"||J.key==="PageDown")this.scroll(J.key==="PageUp"?-0.8:0.8);else if(J.key==="Escape")Q.blur();else if(J.key==="`"&&!Q.value&&!this.busy)this.frame.hide();else return;J.preventDefault()}feed(J){if(!this.reading)return this.type(J);if(this.hear)this.hear(J);else if(this.heard.length<24)this.heard.push(J)}press(J){if(this.reading)return J==="^c"?this.interrupt():this.feed(J);if(J==="tab")this.tab();else if(J==="up")this.older(1);else if(J==="down")this.older(-1);else if(J==="enter")this.send();else if(J==="^c")this.interrupt();else if(J==="space")this.type(" ");else if(J.length===1)this.type(J)}send(){this.ghosted=!1;let J=this.input.value;if(this.put(""),this.answer)this.reply(J);else if(!this.busy)this.enter(J);else return;this.frame.entered(this,J)}said(J){if(this.answer)this.reply(J);else if(!this.busy)this.enter(J)}async haunt(J){for(let Z of J){for(let Q=1;Q<=Z.length&&!this.dead;Q++)this.put(Z.slice(0,Q)),await new Promise((X)=>setTimeout(X,70+Math.random()*120));if(await new Promise((Q)=>setTimeout(Q,500)),this.dead)return;if(this.put(""),!this.busy)await this.enter(Z);await new Promise((Q)=>setTimeout(Q,1300))}}put(J,Z=J.length){this.input.value=J,this.input.setSelectionRange(Z,Z)}type(J){let{input:Z}=this,Q=Z.selectionStart??Z.value.length;this.put(Z.value.slice(0,Q)+J+Z.value.slice(Z.selectionEnd??Q),Q+J.length)}interrupt(){if(this.busy){this.stop=!0,this.reply(null),this.hear?.(null),this.wake?.();return}this.print(`${this.prompt.textContent}${this.input.value}^C
`),this.put(""),this.back=0}older(J){if(this.busy)return;let{history:Z}=this.shell;if(this.back===0)this.draft=this.input.value;this.back=Math.max(0,Math.min(Z.length,this.back+J)),this.put(this.back===0?this.draft:Z[Z.length-this.back])}tab(){if(this.busy)return;let{input:J}=this,Z=J.value.slice(0,J.selectionStart??void 0),Q=J.value.slice(Z.length),{from:X,options:V}=this.shell.complete(Z);if(V.length===0)return;let B=V[0];for(let K of V)while(!K.startsWith(B))B=B.slice(0,-1);let G=Z.slice(0,X)+B+(V.length===1&&!B.endsWith("/")?" ":"");if(G!==Z)this.put(G+Q,G.length);else if(this.tabbed===Z)this.print(`${this.prompt.textContent}${Z}
${V.slice(0,60).map((K)=>K.replace(/(.)\/$/,"$1").replace(/^.*\//,"")).join("  ")}
`);this.tabbed=G}async enter(J){let{shell:Z}=this;this.print(`${this.prompt.textContent}${J}
`),this.back=0;let Q=J.includes("!")?Z.recall(J):J;if(Q===null)return this.print(`sh: ${J.trim()}: event not found. Keine has looked
`);if(Q!==J)this.print(`${Q}
`);if(!Q.trim())return;if(Z.history[Z.history.length-1]!==Q)Z.history.push(Q);if(Z.history.length%14===9)Z.history.push("echo hello");this.busy=!0,this.stop=!1,this.running=/^\s*(?:sudo\s+)?([\w.-]+)/.exec(Q)?.[1]?.slice(0,12)??"sh",this.prompt.textContent="";try{await Z.line(Q)}catch{this.print(`sh: Segmentation fault (core dumped). Youmu is on her way with a broom
`)}if(this.busy=!1,this.running="sh",this.dead)return;this.ready()}ready(){let{user:J,cwd:Z,env:Q}=this.shell.level,X=Q.get("HOME")??"/";if(this.line?.textContent)this.line=null;this.el.classList.remove("taken"),this.input.classList.remove("hush"),this.prompt.textContent=`${J}@kappa-tty:${Z===X||X!=="/"&&Z.startsWith(`${X}/`)?`~${Z.slice(X.length)}`:Z}${J==="root"?"#":"$"} `,this.down()}reply(J){let Z=this.answer;this.answer=null,Z?.(J)}down(){this.glass.scrollTop=this.glass.scrollHeight}clear(){while(this.glass.childElementCount>1)this.glass.firstElementChild.remove();this.line=null}print(J){if(this.dead)return;let Z=document.createDocumentFragment(),Q=this.glass.lastElementChild;J.replace(/\r/g,"").split(`
`).forEach((X,V,B)=>{if(V>0){if(!this.line)this.newLine(Z);this.line=null}if(X&&V===B.length-1&&!X.replace(/\x1b\[[\d;]*m/g,""))this.fill(document.createElement("div"),X);else if(X||V<B.length-1){if(!this.line)this.newLine(Z);this.fill(this.line,X)}}),this.glass.insertBefore(Z,Q);while(this.glass.childElementCount>_0)this.glass.firstElementChild.remove();this.down()}newLine(J){this.line=document.createElement("div"),J.append(this.line)}fill(J,Z){Z.split(/\x1b\[([\d;]*)m/).forEach((Q,X)=>{if(X%2===1){let G=Q.split(";").pop();this.paint=/^(7|3[1-5]|90)$/.test(G)?`c${G}`:"";return}let V=Q.replace(/[\x00-\x08\x0b-\x1f\x7f]/g,"·");if(!V)return;let B=document.createElement("span");B.className=this.paint,B.textContent=V,J.append(B)})}io(){return{out:(J)=>this.print(J),clear:()=>this.clear(),up:(J)=>{this.line=null;for(let Z=0;Z<J&&this.glass.childElementCount>1;Z++)this.glass.lastElementChild.previousElementSibling.remove()},cols:()=>this.cols(),rows:()=>this.rows(),cursor:(J)=>this.el.classList.toggle("taken",!J),stopped:()=>this.stop,shut:()=>{this.clear(),this.frame.over(this)},mux:(J)=>this.frame.cut(this,J),read:(J)=>{this.reading=J,this.heard.length=0,this.put(""),this.el.classList.toggle("raw",J!==null),this.frame.keys(this,J)},key:(J)=>new Promise((Z,Q)=>{if(this.stop)return Q(new CJ);let X=this.heard.shift();if(X!==void 0)return Z(X);let V=J===void 0?0:setTimeout(()=>this.hear?.(null),J);this.hear=(B)=>{if(clearTimeout(V),this.hear=null,this.stop)Q(new CJ);else Z(B)}}),sleep:(J)=>new Promise((Z,Q)=>{let X=()=>{if(clearTimeout(V),this.wake=null,this.stop)Q(new CJ);else Z()},V=setTimeout(X,J);this.wake=X}),ask:(J,Z=!1)=>new Promise((Q,X)=>{if(this.stop)return X(new CJ);this.prompt.replaceChildren(),this.fill(this.prompt,J),this.paint="",this.input.classList.toggle("hush",Z),this.down(),this.answer=(V)=>{let B=this.prompt.textContent??"";if(this.prompt.replaceChildren(),this.input.classList.remove("hush"),this.stop)return X(new CJ);this.print(`${B}${Z||V===null?"":V}
`),Q(V)}})}}touchedAt=0;ghosted=!1;ghost(J){let{input:Z}=this;if(this.busy||this.ghosted||document.activeElement!==Z||Z.value.trim().length<2||J-this.touchedAt<2600)return;if(this.ghosted=!0,Math.random()<0.55)return;let Q=Z.value,X=P0.find((G)=>G.startsWith(Q)&&G!==Q)?.slice(Q.length)??IZ[Math.floor(Math.random()*IZ.length)],V=0,B=()=>{if(Z.value!==Q+X.slice(0,V)||V>=X.length)return;this.put(Q+X.slice(0,++V)),setTimeout(B,90+Math.random()*130)};B()}}var D0=[r,u,JJ,ZJ],LZ={"":"tar",z:"gzip",j:"bzip2",J:"xz"},BJ=(J,Z,Q=2)=>(J.err(`tar: ${Z}
`),Q),TZ=async(J)=>{let Z=J.args[0]??"",Q=J.args.slice(1);if(Z==="--help"||Z==="")return BJ(J,"You must specify one of the '-ctx' options. You have ten seconds. Mystia is holding the bomb");let X=Z.replace(/^-+/,""),V=[...X].find((R)=>"ctx".includes(R)),B=X.includes("v"),G=[...X].find((R)=>"zjJ".includes(R))??"";if(!V||/[^ctxzjJvfa]/.test(X))return BJ(J,`invalid option -- '${X}'. Nobody has ever got these right the first time`);if(!X.includes("f"))return BJ(J,V==="c"?"Refusing to write archive contents to terminal (missing -f option?)":"Refusing to read archive contents from terminal (missing -f option?)");let K=Q.shift();if(!K)return BJ(J,"option requires an argument -- 'f'");let{level:Y}=J;if(V==="c"){if(Q.length===0)return BJ(J,"Cowardly refusing to create an empty archive. Reimu does it every New Year, with the donation box");let R=new Map;for(let A of Q){let j=J.sh.at(A,Y);if(typeof j==="string")return BJ(J,`${A}: Cannot stat: ${j}`);if(j.kind!=="dir"&&!h(j,Y.user,4))return BJ(J,`${A}: Cannot open: Permission denied`);if(B)J.out(`${A}
`);R.set(a(m(Y.cwd,A)).replace(/^\/$/,"root"),jJ(j,Y.user))}if(m(Y.cwd,K)==="/dev/null")return 0;let I=J.sh.put(m(Y.cwd,K),{...W(EZ(K,G),Y.user),pack:{how:G,kids:R}},Y);return I?BJ(J,`${K}: Cannot open: ${I}`):0}let z=J.sh.at(K,Y);if(typeof z==="string")return BJ(J,`${K}: Cannot open: ${z}`);if(!z.pack)return BJ(J,"This does not look like a tar archive. It looks like you have woken it up");if(G&&G!==z.pack.how)return J.err(`${LZ[G]}: stdin: not in ${LZ[G]} format
`),BJ(J,"Child returned status 1. (file says what it is. x and f alone will do, too)");let U=(R,I)=>{for(let[A,j]of R)if(J.out(`${I}${A}${j.kind==="dir"?"/":""}
`),j.kind==="dir")U(l(j),`${I}${A}/`)};if(V==="t")return U(z.pack.kids,""),0;let H=Q[0]==="-C"&&Q[1]?m(Y.cwd,Q[1]):Y.cwd;if(B)U(z.pack.kids,"");for(let[R,I]of z.pack.kids){let A=J.sh.put(m(H,R),jJ(I,Y.user),Y);if(A)return BJ(J,`${R}: Cannot open: ${A}`)}return 0};function EZ(J,Z){let Q=J.length*7919+Z.length;return`${{z:"\x1F\b",j:"BZh91AY",J:"ý7zXZ"}[Z]??"ustar"} ${Array.from({length:180},()=>String.fromCharCode(33+((Q=Q*1103515245+12345&2147483647)>>16)%90)).join("")}
`}var MJ=(J,Z,Q)=>({...W(EZ(J,Z),"student"),pack:{how:Z,kids:new Map(Object.entries(Q))}}),AZ=()=>MJ("present","z",{"present.tar.bz2":MJ("present2","j",{"present.tar.xz":MJ("present3","J",{"READ-THIS-BEFORE-SHAKING":W(`Marisa wrapped it. She says that this is how one wraps things where she comes from: again, and again, and then once more.
`,"student"),present:v({"to-you.txt":W(`To whoever has read the manual page of tar,

There are nine of you. This is for all nine.
It is not much. It is the weather.

  ./shake-me

  -- Genjii (by dictation. Flippers, you know)
`,"student"),socks:W(`A pair. One of them is in /lost+found and is damp.
`,"student"),"shake-me":{...W("","student",420),prog:"(snow",text:`#!/bin/sh
echo 'It rattles, and stays as it is. It is waiting to be allowed to.'
`}},"student")})})}),R0=[["cirno",`Dear Sannta
I want
 1. to be the stronggest
 2. I alredy am so somthing else
 9. ice cream
I was good 9 times. that is all of them
`],["remilia",`To the gentleman with the chimney permit.
I am told that you enter any house without being asked. Kindly explain how. I have had to be asked for five hundred years.
A pony.
  R. Scarlet
`],["flandre",`something that doesnt break

(or two of something that does)
`],["reimu",`I run a shrine of a different company, so this is awkward.
Coins. Any coins.
`],["marisa",`no need to bring anything, ze. just tell me where you keep the rest
`],["sakuya",`Nine seconds to myself. I can arrange the rest of the day around them.
`],["meiling",`One (1) nap, uninterrupted. If you find me asleep, that is a coincidence.
`],["keine",`That everybody hands in the homework. I am aware that you do presents and not miracles.
`],["chen",`A box. It does not matter what is in it. It does not have to be a big box. I will be in it.
`],["yukari",`Winter off. Oh, I have that already. Then I shall have yours.
`]],q0=[[/bug|compile|segfault|crash|build|deploy/i,`It is a missing semicolon, or it is DNS. One of those is under your pillow.
`],[/sleep|nap|rest|tired/i,`Granted. Close the terminal first. Yes, this one.
`],[/vim?\b|emacs/i,`I bring presents. I do not take sides.
`],[/love|girlfriend|boyfriend|friend/i,`I cannot wrap those. But there are people out there on the grass, and one of them has just looked this way.
`],[/money|rich|coin|gpu|ram\b/i,`Reimu wrote first. You are number two on the list.
`],[/peace|world/i,`Every year somebody asks for that. I carry it all the way round, and nobody signs for it. I shall try again tonight.
`],[/cat|neko|nya/i,`There is one in a box behind the bus stop. It says it is a shikigami. Good luck.
`],[/root|sudo/i,`Being on the nice list is not the same as being on the sudoers list. Reimu keeps the other one.
`],[/snow/i,`Look outside.
`]],WZ=[`I have read it twice. It is on the sleigh. The sleigh is slow.
`,`I had to look that up. We do not stock it. I have put in something round instead.
`,`That is the nicest handwriting I have seen today, and it is a monospace font.
`],H0=25000;function OZ(J){let Z=new Map,Q=new Map([["README",W(`One letter each, please. He reads slowly, and he does read them.
The answer comes back into the same box.
`)]]);for(let[X,V]of R0)Q.set(X,W(V,X));return{box:{...v({},"root",1023),kids:Q},see:(X)=>{for(let[V,B]of[...Q]){if(B.owner!=="student"||B.kind!=="file"||Q.has(`re-${V}`))continue;let G=s(B),K=Z.get(B);if(!G.trim())continue;if(K===void 0)Z.set(B,X);else if(X-K>H0){if(Z.delete(B),Q.set(`re-${V}`,W(`${J.name()},

${q0.find(([Y])=>Y.test(G))?.[1]??WZ[G.length%WZ.length]}
  -- G., over the lake, ${o(J.minute())}
`,"genjii")),/snow/i.test(G))J.snow();J.note(`Something heavy and slow lands on the roof, thinks, and leaves again. re-${V} is in the letter-box.`)}}}}}async function NZ(J){let X=(V)=>{let B=Math.sin(V*47.3)*1375.5;return B-Math.floor(B)};J.io.read(["q"]);try{for(let V=0;V<90;V++){let B=[`${" ".repeat(12)}${V%6<3?u("*"):r("*")}`];for(let G=0;G<9;G++){let K=" ".repeat(12-Math.ceil(G*0.9));for(let Y=0;Y<Math.ceil(G*0.9)*2+1;Y++){let z=G*31+Y,U=X(z)<0.24;K+=U&&Math.floor(V/5+X(z+3)*4)%3?D0[Math.floor(X(z+7)*4)]("o*O@"[z%4]):b(U?".":G%3===2?"^":"/\\"[Y%2])}B.push(K)}if(B.push(`${" ".repeat(11)}|9|`,S("   (Nitori: all of it is on one wire. If one goes out, touch NOTHING.)")),V>0)J.io.up(B.length);if(J.io.out(`${B.join(`
`)}
`),await J.io.key(150)!==null)break}}finally{J.io.read(null)}}async function SZ(J,Z){let Q=J.io.cols(),X=["                       ___        ","  \\|/                 (   )__     ","  (o_o)______________ |     |_)   "," /(_____)~ ~ ~ ~ ~ ~ \\_________/  ","  ^^  ^^             =========/   "].map((G)=>[...G].reverse().map((K)=>({"/":"\\","\\":"/","(":")",")":"("})[K]??K).join("").replace("|     |","|goods|")),V=X[0].length,B=!1;J.io.cursor(!1);try{for(let G=-V;G<Q+2;G++){let Y=Array.from({length:8},(z,U)=>Array.from({length:Q},(H,R)=>(R*7+U*13-Math.floor(G/2))%29===0?".":" ").join("")).map((z,U)=>{let H=X[U-2];if(!H)return S(z);let R=Math.max(0,G);return`${S(z.slice(0,R))}${u((G<0?H.slice(-G):H).slice(0,Q-R))}${S(z.slice(Math.min(Q,G+V)))}`});if(J.io.clear(),J.io.out(`${Y.join(`
`)}
`),!B&&G+V>=Q)B=!0,Z();await J.io.sleep(70)}}finally{J.io.cursor(!0)}J.out(S(`You meant sleigh.
`))}var VJ={root:{uid:0,home:"/root",full:"Y. Yakumo",pass:null},flandre:{uid:495,home:"/former/basement",full:"do not let out",pass:null},nitori:{uid:1000,home:"/home/nitori",full:"Nitori Kawashiro",pass:"cucumber999"},student:{uid:1001,home:"/home/student",full:"You",pass:"student"},cirno:{uid:1002,home:"/home/cirno",full:"THE STRONGEST",pass:"9"},marisa:{uid:1003,home:"/home/marisa",full:"Marisa Kirisame, ordinary user",pass:"daze"},patchouli:{uid:1004,home:"/home/patchouli",full:"Patchouli Knowledge",pass:null},aya:{uid:1005,home:"/home/aya",full:"Aya Shameimaru",pass:null},koishi:{uid:1006,home:"/home/koishi",full:"",pass:""}},gZ={more:"less",vim:"vi",telnet:"nc",killall:"kill",pkill:"kill",bash:"sh",zsh:"sh",systemctl:"incidentctl",halt:"shutdown",poweroff:"shutdown",cmatrix:"danmaku",wget:"curl",pacman:"apt",yum:"apt",brew:"apt",ed:"vi",btop:"htop",asciiquarium:"aquarium",toilet:"figlet",ripgrep:"rg",exa:"eza",lsd:"eza",fuck:"oops",thefuck:"oops",pico:"nano","pipes.sh":"pipes"},lJ=(J,Z,Q=J.mode)=>Object.assign(J,{owner:Z,mode:Q});function vZ(J,Z){let Q=(T,L=493)=>({kind:"file",mode:L,owner:"root",prog:gZ[T]??T,text:`ELF\x02\x01 kappa ${T} \x00\x00 made in Genbu Ravine, do not lick \x00`}),X=["07:49 sudo: cirno : 9 incorrect password attempts ; COMMAND=/bin/ice","07:50 sshd: Accepted key for nitori from ravine"],V=new Map([["homework.txt",W(`(It was good. It had references. You will never write it that way again.)
`,"student")],["guestbook",W(`Yuyuko: Everything that is deleted comes here. Do send something with sauce.
Youmu: Please stop sending core dumps. I have to sweep those.
`)]]),B={on:!0},G=OZ(J),K=(T,L)=>({...L,size:T}),Y=1099511627776,z=1073741824,U=1048576,H=W(`#!/bin/sh
# Rings on the hour. Anybody may improve it, it says so in the minutes.  -N
echo "ding"
`,"root",511),R=(T)=>{let L=J.houses()[T];return{kind:"file",mode:L.up?493:420,owner:"student",text:`${L.name}
  kind:   shop, 100 years old last spring
  at:     ${L.up?"out. It did not say where":`${L.x},${L.y}${L.home?"":"   (this is not where it was built)"}`}
  legs:   ${L.up?"two":"folded"}
  owner:  thinks that it is a building
`,chmod:(y)=>{let E=(y&73)!==0;if(E===L.up)return null;if(E&&J.houses().some(($)=>$.up))return"Text file busy (there is a house in the way)";if(E)J.wake(T);else J.sit(T);return null}}},I=()=>{let T=new Map;for(let L of J.places())T.set(L.file,v(()=>{let y=new Map([["sign",W(`${L.name}
${L.x},${L.y}
`)]]);if(/library/.test(L.file))y.set("books",K(79164837199872,W(`All of them. Do not touch. You have touched one. -- P.
`,"patchouli",292))),y.set("the-gap-under-m",K(-10093173145.6,W(`(there is no dust here. It was recent)
`,"marisa")));for(let E of J.people())if(E.here&&Math.hypot(E.x-L.x,E.y-L.y)<7)y.set(E.char,W(`${E.name}, ${E.doing}
`,E.char,384));return y}));return J.houses().forEach((L,y)=>T.set(L.file,R(y))),new Map([...T].sort())},A=()=>{let T=new Map,L=($)=>$.filter((C)=>C.startsWith("a door")).length,y=($)=>$.filter((C)=>C.startsWith("a slip")).map((C)=>`${C.replace(/^.*?: /,"")}
`).join("");for(let $ of J.people())T.set(String($.pid),v({cmdline:W(`${$.char}
`),status:W(`Name:	${$.char}
State:	${$.ails.some((C)=>C.startsWith("stopped"))?"T":"R"} (${$.doing})
Pid:	${$.pid}
PPid:	1
Threads:	${$.char==="alice"?7:1}
Doors:	${L($.ails)}
`),traps:W(y($.ails)),environ:{...W(`SPECIES=${/reimu|marisa|sakuya|sanae|youmu|keine|akyuu|kosuzu/.test($.char)?"human, mostly":"youkai"}
`,$.char,256)}},$.char));let E=J.ails();return T.set("self",v({cmdline:W(`you
`,"student"),status:W(`Name:	${J.name()}
State:	${E.some(($)=>$.startsWith("stopped"))?"T (stopped)":"R (reading about yourself)"}
Pid:	none of the kappa's business
Threads:	1, as far as you know
Doors:	${L(E)}
`,"student"),traps:W(y(E),"student")},"student")),T.set("cpuinfo",W(`processor	: 0
model name	: Kappa Type-9 (Cirno) @ 9 Hz
cache size	: 1 cucumber
bugs		: many, and Wriggle knows them by name
`)),T.set("meminfo",W(`MemTotal:    everything Akyuu has ever seen
MemFree:     0 kB
SwapTotal:   nine lives
`)),T.set("uptime",W(()=>`${(J.day()*1440+J.minute())*60} 0.09
`)),T.set("version",W(`Genbu version 3.14.9-cucumber (nitori@ravine) (kcc 9.9) #1885 Border Preempt
`)),T.set("filesystems",W(`nodev	proc
nodev	dream
	netherfs
	moonfs
	gapfs   (tainted)
`)),T.set("sys",v({vm:v({gravity:{...W(()=>B.on?`1
`:`0
`),write:($)=>{let C=$.trim()!=="0";if(!C&&B.on&&!J.weightless())return"Device or resource busy (go outside first)";return B.on=C,null}},swappiness:W(`60   (ask Marisa's chalk circle)
`)})})),T.set("sysrq-trigger",{kind:"file",mode:128,owner:"root",write:($)=>{if($.trim()==="b")J.shake();else if($.trim()==="c")J.crash();return null}}),T},j="弾幕結界霊夢魔理沙紅妖永風花地星神";return{root:v({"...":{...v({"read-me-when-you-find-me":W(`So you list your directories with -a. I thought that I was the only one.

There is a chair here, and tea. The tea has been hot since 1885.
Nothing in this directory is anywhere. That is rather the point of it.

  -- Y.
`),umbrella:W(`It is folded. It is not raining. It is looking at you.
`)},"root",493)},bin:v(Object.fromEntries([...Z,...Object.keys(gZ)].map((T)=>[T,Q(T,T==="su"||T==="sudo"||T==="passwd"?493|PJ:493)]))),campus:{...v(I)},dev:v({full:{kind:"dev",mode:438,owner:"root",text:"",write:()=>"No space left on device (Yuyuko was here)"},moon:{kind:"dev",mode:416,owner:"root",text:()=>J.moon()==="fake"?`FAKE
`.repeat(12):"( )".repeat(24)+`
`},null:{kind:"dev",mode:438,owner:"yuyuko",text:"",write:(T)=>{if(T.length>4000)J.note("A long way off, somebody pats their stomach.");return null}},random:{kind:"dev",mode:292,owner:"tewi",text:`4
`},urandom:{kind:"dev",mode:292,owner:"nue",text:()=>Array.from({length:640},(T,L)=>L%64===63?`
`:"弾幕結界霊夢魔理沙紅妖永風花地星神"[Math.floor(Math.random()*17)]).join("")},zero:{kind:"dev",mode:292,owner:"root",text:"⑨".repeat(2000)}}),etc:v({crontab:W(`# m   h   who     what
30   0   root    /usr/sbin/legs --one   # old houses need exercise
0    *   root    /opt/bell/ring.sh
50   8   keine   /bin/homeroom
0    22  mokou   /bin/fight kaguya      # nohup
@reboot  meiling /bin/sleep infinity
`),fstab:W(`# device        mount        type      options
/dev/ravine     /            kappafs   rw,damp
/dev/hakugyoku  /nether      netherfs  rw,noexec,nolife
/dev/moon       /mnt         moonfs    ro,noauto,noatmosphere
/dev/gap        /...         gapfs     hidden
`),hostname:W(`kappa-tty
`),hosts:W(`127.0.0.1     localhost here
1.3.5.7       shrine      # one coin per packet
4.9.5.0       basement    # DO NOT
0.0.0.9       cirno
255.255.255.255 outside   # unreachable, on purpose
`),motd:W(`Property of Kappa Joint Engineering. Lick the screen at your own risk.
`),"os-release":W(`NAME="Gensokyo GNU/Kappa"
VERSION="Ninth Edition (Imperishable)"
ID=gensokyo
ID_LIKE=lunatic
HOME_URL="the other side of the border"
`),passwd:W(Object.entries(VJ).filter(([T])=>T!=="koishi").map(([T,L])=>`${T}:x:${L.uid}:9:${L.full}:${L.home}:/bin/sh`).join(`
`)+`
:x:1006:9::/home/koishi:/bin/sh
`),shadow:lJ(W(Object.entries(VJ).filter(([T])=>T!=="koishi").map(([T,L])=>`${T}:${L.pass?`$9$${nJ(L.pass)}`:"!"}:1885:0:9999:7:::`).join(`
`)+`
`),"nitori",256),sudoers:lJ(W(`# visudo, please. The last person who used an axe on this file was Suika.
root     ALL=(ALL) ALL
nitori   ALL=(ALL) ALL
cirno    ALL=(ALL) ICE
student  ALL=(root) NOPASSWD: /bin/less /var/log/bunbunmaru.log
`),"root",288)}),former:v({basement:{...v({"toys.txt":W(`a bear (was)
another bear (was)
the eye of /  <- if I squeeze this, does it all go?
`,"flandre")},"flandre",457)},hell:v({README:W(`Moved. New address: a bit further down.
`)})}),home:v({aya:v({"photographs-of-everybody.tar":K(1429365116108.8,W(`You are in it. The hat is crooked.
`,"aya",384)),"tomorrow.txt":W(()=>`HEADLINE (tomorrow): "${J.name().toUpperCase()} READS OTHER PEOPLE'S FILES"
status: just needs a photograph
`,"aya"),".drafts":v({"true-stories":W("","aya")},"aya",448)},"aya"),cirno:v({".password":W(`dont look!! it is my favorite number
`,"cirno"),"math.txt":W(`1+1 = 9
3x3 = 9   <- keine said this one is RIGHT. so i am a genius
sqrt(81) = i ate it
`,"cirno"),ice:{...Q("cowsay"),owner:"cirno"}},"cirno"),koishi:{...v({hello:W(`you found me!
nobody finds me.
i have been typing with you for a while, did you notice?
`,"koishi"),".heart":W(`closed
`,"koishi",0)},"koishi"),unlisted:!0},marisa:v({borrowed:v({"from-patchouli.tar":K(10093173145.6,W(`(9.4 GB. Due back when I am dead, ze.)
`,"marisa")),"less.txt":W(`found out today that if you press ! while reading something with less you get to run whatever you like
borrowed that, too
`,"marisa"),"path.txt":W(`a spell that does not say *whose* tar it wants will take the first tar it meets. like me with cookies
`,"marisa")},"marisa"),"master-spark.sh":W(`#!/bin/sh
echo 'Love Sign'
for i in 1 2 3; do echo '=================================>'; done
spell
`,"marisa",493)},"marisa"),nitori:v({".bash_history":W(`cd /srv/cucumbers
tar cf /dev/null .
sudo su
cucumber999
clear
history -c
histroy -c
ls
`,"nitori",420),"todo.txt":W(`[ ] stocktake: write out the whole path to tar. Somebody could put their own in front of it
[ ] take the write bit off the bell script
[x] cucumbers
[ ] stop typing my password where the command goes
`,"nitori")},"nitori"),patchouli:v({catalogue:W(`Missing: everything beginning with M. Suspect: beginning with M.
`,"patchouli")},"patchouli",448),student:v({"README.txt":W(`Welcome to kappa-tty. Everything on campus is a file. (Residents are processes, and do not like it mentioned.)

  cd /campus; ls -l      what is out there
  ps                     who is out there
  gap shrine             the quick way to get there
  help                   when lost

Old buildings have permissions like everything else. Please do not make them executable.
  -- N.
`,"student"),...J.yule()?{"present.tar.gz":AZ()}:{},".tmux.conf":W(`# ~/.tmux.conf. What everybody argues about. Read when tmux is started for the first time
#   set -g prefix C-a
#   bind | split-window -h
#   bind - split-window -v
#   set -g status-style bg=green,fg=black
#   set -g base-index 1
set -g status-left '[#S] '
`,"student"),".profile":W(`export PATH=/usr/local/bin:/bin
`,"student")},"student")}),"lost+found":v({"left-sock":W(`(it is damp)
`),"somebody's-head":W(`Sekibanki says that she was looking for that.
`)}),mnt:v({}),nether:{kind:"dir",mode:493,owner:"yuyuko",kids:V},opt:v({bell:v({"ring.sh":H})}),proc:{...v(A)},root:v({letter:W(`Whoever you are,

it took you long enough, or not long at all. I never can tell.
The chair is yours until you leave. Things that only work from here:

  echo 0 > /proc/sys/vm/gravity
  incidentctl stop time
  date -s 23:00
  mount /dev/moon /mnt

Please do not run rm -rf /. Everybody runs rm -rf /.

  -- Y.Y.

P.S. She will be here in a moment. She always is.
`)},"root",448),srv:v({cucumbers:v({ledger:W(`monday 9
tuesday 9
wednesday 8
thursday 3   <- ??
`,"nitori"),"crate-1":K(9437184,W(`cucumbers
`,"nitori")),"crate-2":K(9437184,W(`cucumbers
`,"nitori"))},"nitori"),moriya:v({"package.json":W(`{ "name": "moriya-shrine", "dependencies": { "faith": "^1.0.0", "frog": "*" } }
`,"sanae"),node_modules:v({frog:K(33285996544,W(`ribbit
`,"suwako")),"is-frog":K(9663676416,W(`module.exports = () => true  // Suwako reviewed this
`,"suwako")),"is-not-frog":K(9663676416,W(`module.exports = (x) => !require("is-frog")(x)
`,"suwako")),"left-pad-of-lily":K(11811160064,W(`Unpublished once. The whole pond sank.
`,"suwako")),onbashira:K(51539607552,W(`(four of them. They are load-bearing)
`,"kanako"))},"sanae")},"sanae")}),tmp:v({"rice-cooker.pid":W(`1885
`,"root",384),"tmux-0":v({default:{kind:"dev",mode:438,owner:"root",text:"",sock:!0}}),"tmux-1001":v({default:{kind:"dev",mode:384,owner:"student",text:"",sock:!0}},"student",493),"homework-final-FINAL-9.tar":MJ("homework","",{"homework.txt":W(`Name: Cirno
Answer: 9
`,"cirno")})},"root",1023),usr:v({local:v({bin:v({stocktake:{...W(`#!/bin/sh
# Counts the cucumbers. Has to be root: they are behind the good door
cd /srv/cucumbers
tar cf /dev/null .
wc -l ledger
`),mode:493|PJ}})}),sbin:v({legs:{...W(`(a very old program, in a very old language. Most of it is knees)
`),mode:320}}),share:v({dict:v({words:W(`danmaku
nitori
cucumber
cucumber9
cucumber99
cucumber999
9
daze
student
sake
`)})})}),var:v({...J.yule()?{spool:v({letters:G.box})}:{},log:v({"auth.log":lJ(W(()=>`${X.slice(-40).join(`
`)}
`),"root",420),"bunbunmaru.log":W(()=>`BUNBUNMARU NEWS, wire copy, day ${J.day()+1}, ${o(J.minute())}

${J.people().slice(0,9).map((T)=>`${T.name} was seen ${T.doing}. Sources call it suspicious.`).join(`
`)}

(Readers with a complaint should write it down, fold it, and keep it.)
`),"bell.log":W("","root",420)})})}),auth:X,nether:V,bell:H,gravity:B,post:G.see}}function nJ(J){let Z=2166136261;for(let Q of`${J}/genbu`)Z=Math.imul(Z^Q.codePointAt(0),16777619);return(Z>>>0).toString(16).padStart(8,"0")+(Math.imul(Z,2654435761)>>>0).toString(16).padStart(8,"0")}var f=(J)=>J===""?[]:J.replace(/\n$/,"").split(`
`);function d(J,Z=""){let Q=new Set,X=new Map,V=[];for(let B=0;B<J.length;B++){let G=J[B];if(G==="--"){V.push(...J.slice(B+1));break}if(G.startsWith("--"))Q.add(G.slice(2));else if(G.length>1&&G[0]==="-"&&!/^-\d+$/.test(G))for(let K=1;K<G.length;K++){let Y=G[K];if(Q.add(Y),!Z.includes(Y))continue;X.set(Y,G.slice(K+1)||(J[++B]??""));break}else if(/^-\d+$/.test(G))X.set("n",G.slice(1));else V.push(G)}return{has:Q,val:X,rest:V}}function XJ(J,Z){if(Z.length===0){if(J.stdin===null)J.err(`${J.name}: nothing was piped in, and the kappa took away the keyboard's end of file
`);return J.stdin}let Q="",X=!1;for(let V of Z){let B=V==="-"?J.stdin??"":J.sh.read(V,J.level);if(B instanceof Error)J.err(`${J.name}: ${V}: ${B.message}
`),X=!0;else Q+=B}return X&&Q===""?null:Q}var GJ=(J,Z)=>(Q)=>{let X=d(Q.args,J),V=XJ(Q,X.rest);if(V===null)return 1;let B=Z(V,X,Q);if(typeof B==="number")return B;Q.out(B)},$J=(J)=>J.length>0?`${J.join(`
`)}
`:"";function sJ(J,Z,Q=""){try{return new RegExp(Z,Q)}catch{return J.err(`${J.name}: Invalid regular expression. Patchouli would like a word
`),null}}var tJ=(J,Z)=>[...l(J)].filter(([Q,X])=>!X.unlisted&&(Z||!Q.startsWith("."))).sort(([Q],[X])=>Q<X?-1:1),oJ=(J,Z)=>Z.kind==="dir"?JJ(J):Z.mode&73?b(J):J;function eJ(J,Z,Q,X,V=0){if(X(Z,Q),Q.kind!=="dir"||V>8)return;if(!h(Q,J.level.user,5)||!h(Q,J.level.user,4))return J.err(`${J.name}: '${Z}': Permission denied
`);for(let[B,G]of tJ(Q,!0))eJ(J,Z==="/"?`/${B}`:`${Z}/${B}`,G,X,V+1)}var i=(J,Z,Q)=>(J.err(`${J.name}: ${Z}: ${Q}
`),1);function M0(J){let{has:Z,rest:Q}=d(J.args),X=Z.has("a")||Z.has("A"),V=Z.has("l"),B=0,G=(z)=>{if(V)for(let[U,H]of z)J.out(`${dJ(H)} ${H.owner.padEnd(9)} ${String(H.kind==="file"?Math.max(9,s(H).length):9).padStart(5)}  ${J.tty?oJ(U,H):U}
`);else if(!J.tty||Z.has("1"))for(let[U]of z)J.out(`${U}
`);else{let U=Math.max(8,...z.map(([R])=>R.length))+2,H=Math.max(1,Math.floor(58/U));for(let R=0;R<z.length;R+=H)J.out(`${z.slice(R,R+H).map(([I,A])=>oJ(I,A)+" ".repeat(U-I.length)).join("").trimEnd()}
`)}},K=Q.length>0?Q:["."],Y=[];for(let z of K){let U=J.sh.at(z,J.level);if(typeof U==="string")J.err(`ls: cannot access '${z}': ${U}
`),B=2;else if(U.kind!=="dir"||Z.has("d"))Y.push([z,U])}G(Y);for(let z of K){let U=J.sh.at(z,J.level);if(typeof U==="string"||U.kind!=="dir"||Z.has("d"))continue;if(!h(U,J.level.user,4)){B=i(J,z,"Permission denied. It is a private directory, in both senses");continue}if(K.length>1)J.out(`${z}:
`);G([...Z.has("a")?[[".",U],["..",U]]:[],...tJ(U,X)])}return B}function j0(J){let Z=0,Q=[];while(Z<J.args.length&&!/^[-!(]/.test(J.args[Z]))Q.push(J.args[Z++]);let X=[];for(;Z<J.args.length;Z++){let V=J.args[Z],B=J.args[Z+1]??"";if(V==="-name"||V==="-iname")X.push((G)=>AJ(V==="-iname"?B.toLowerCase():B).test(V==="-iname"?a(G).toLowerCase():a(G)));else if(V==="-type")X.push((G,K)=>B==="d"?K.kind==="dir":B==="c"?K.kind==="dev":K.kind==="file");else if(V==="-user")X.push((G,K)=>K.owner===B);else if(V==="-perm"){let G=/^[-/]?[0-7]+$/.test(B)?parseInt(B.replace(/^[-/]/,""),8):EJ(0,B.replace(/^[-/]/,""))??0;X.push((K,Y)=>/^[-/]/.test(B)?(Y.mode&G)===G:Y.mode===G)}else if(V==="-writable"){X.push((G,K)=>h(K,J.level.user,2));continue}else if(V==="-print"||V==="-ls")continue;else return i(J,V,"unknown predicate. Ask Nazrin, she finds things for a living");Z++}for(let V of Q.length>0?Q:["."]){let B=J.sh.at(V,J.level);if(typeof B==="string"){i(J,`'${V}'`,B);continue}eJ(J,V,B,(G,K)=>{if(X.every((Y)=>Y(G,K)))J.out(`${G}
`)})}return 0}var jJ=(J,Z)=>J.kind==="dir"?{...v({},Z,J.mode&511),kids:new Map([...l(J)].map(([Q,X])=>[Q,jJ(X,Z)]))}:{kind:"file",mode:J.mode&511,owner:Z,text:s(J),prog:J.prog,size:J.size,pack:J.pack};function bJ(J,Z,Q){let X=J.sh.at(Z,J.level);return m(J.level.cwd,typeof X!=="string"&&X.kind==="dir"?`${Z}/${a(Q)}`:Z)}function yZ(J){let Z=J.args.filter((z,U)=>!(z==="]"&&U===J.args.length-1)),Q=Z[0]==="!";if(Q)Z.shift();let X=Z.length===2?J.sh.at(Z[1],J.level):"",V=typeof X!=="string"?X:null,[B="",G="",K=""]=Z;return(Z.length===0?!1:Z.length===1?B!=="":Z.length===2?B==="-e"?V!==null:B==="-f"?V?.kind==="file":B==="-d"?V?.kind==="dir":B==="-x"?Boolean(V&&h(V,J.level.user,1)):B==="-r"?Boolean(V&&h(V,J.level.user,4)):B==="-w"?Boolean(V&&h(V,J.level.user,2)):B==="-u"?Boolean(V&&V.mode&PJ):B==="-z"?G==="":G!=="":G==="="||G==="=="?B===K:G==="!="?B!==K:G==="-eq"?+B===+K:G==="-ne"?+B!==+K:G==="-lt"?+B<+K:G==="-gt"?+B>+K:G==="-le"?+B<=+K:G==="-ge"?+B>=+K:!1)!==Q?0:1}var aJ=(J)=>J.replace(/\\(n|t|\\|e|033|x1b)/g,(Z,Q)=>Q==="n"?`
`:Q==="t"?"\t":Q==="\\"?"\\":"\x1B"),xZ=(J)=>[...aJ(J).replace(/(.)-(.)/g,(Z,Q,X)=>{let V="";for(let B=Q.charCodeAt(0);B<=Math.min(X.charCodeAt(0),Q.charCodeAt(0)+300);B++)V+=String.fromCharCode(B);return V})],FJ={ls:M0,find:j0,"[":yZ,test:yZ,cat:GJ("",(J,Z)=>Z.has.has("n")?$J(f(J).map((Q,X)=>`${String(X+1).padStart(4)}  ${Q}`)):J),tac:GJ("",(J)=>$J(f(J).reverse())),rev:GJ("",(J)=>$J(f(J).map((Z)=>[...Z].reverse().join("")))),nl:GJ("",(J)=>$J(f(J).map((Z,Q)=>`${String(Q+1).padStart(4)}  ${Z}`))),head:GJ("nc",(J,Z)=>Z.val.has("c")?J.slice(0,Number(Z.val.get("c"))):$J(f(J).slice(0,Number(Z.val.get("n")??10)))),uniq:GJ("",(J,Z)=>{let Q=[];for(let X of f(J))if(Q[Q.length-1]?.[0]===X)Q[Q.length-1][1]++;else Q.push([X,1]);return $J(Q.filter(([,X])=>!Z.has.has("d")||X>1).map(([X,V])=>Z.has.has("c")?`${String(V).padStart(4)} ${X}`:X))}),sort:GJ("kt",(J,Z)=>{let Q=Math.max(0,parseInt(Z.val.get("k")??"0",10)-1),X=(G)=>Z.val.has("k")?G.trim().split(Z.val.get("t")||/\s+/)[Q]??"":G,V=(G)=>(parseFloat(G)||0)*1024**Math.max(0,"BKMGTPE".indexOf(/^-?[\d.]+([KMGTPE])/.exec(G)?.[1]??"B")),B=f(J).sort((G,K)=>Z.has.has("h")?V(X(G))-V(X(K)):Z.has.has("n")?(parseFloat(X(G))||0)-(parseFloat(X(K))||0):X(G)<X(K)?-1:X(G)>X(K)?1:0);if(Z.has.has("r"))B.reverse();return $J(Z.has.has("u")?[...new Set(B)]:B)}),wc:GJ("",(J,Z)=>{let Q=[f(J).length,J.split(/\s+/).filter(Boolean).length,J.length],X=["l","w","c"].map((V,B)=>Z.has.has(V)?Q[B]:-1).filter((V)=>V>=0);return`${(X.length>0?X:Q).join(" ")}${Z.rest.length===1?` ${Z.rest[0]}`:""}
`}),cut:GJ("dfc",(J,Z)=>{let[Q,X]=(Z.val.get("f")??Z.val.get("c")??"1").split("-"),V=Number(Q||1)-1,B=X===void 0?V+1:X===""?1/0:Number(X);return $J(f(J).map((G)=>Z.val.has("c")?G.slice(V,B):G.split(Z.val.get("d")??"\t").slice(V,B).join(Z.val.get("d")??"\t")))}),strings:GJ("",(J)=>$J(J.split(/[^\x20-\x7e]+/).filter((Z)=>Z.trim().length>3))),base64:GJ("",(J,Z,Q)=>{try{let X=Z.has.has("d")?Uint8Array.from(atob(J.replace(/\s/g,"")),(V)=>V.charCodeAt(0)):new TextEncoder().encode(J);return Z.has.has("d")?new TextDecoder().decode(X):`${btoa(String.fromCharCode(...X.slice(0,60000)))}
`}catch{return i(Q,"input","that was never base64. It is more of an alto")}}),tail:async(J)=>{let Z=d(J.args,"n"),Q=XJ(J,Z.rest);if(Q===null)return 1;J.out($J(f(Q).slice(-Number(Z.val.get("n")??10))));let X=Q;while(Z.has.has("f")&&J.tty){await J.io.sleep(700);let V=XJ(J,Z.rest)??X,B=f(X),G=f(V).filter((K)=>!B.includes(K));if(G.length>0)J.out($J(G));X=V}},tr:(J)=>{let Z=d(J.args);if(J.stdin===null)return i(J,"input","give it something with a pipe");let Q=xZ(Z.rest[0]??""),X=xZ(Z.rest[1]??"");J.out([...J.stdin].map((V)=>{let B=Q.indexOf(V);return B<0?V:Z.has.has("d")?"":X[Math.min(B,X.length-1)]??V}).join(""))},sed:(J)=>{let Z=d(J.args.filter((z)=>z!=="-e")),[Q,...X]=Z.rest,V=/^s(.)(.*)$/s.exec(Q??""),B=V?V[2].split(V[1]):[],G=/^(\d+)(?:,(\d+))?([pd])$/.exec(Q??""),K=XJ(J,X);if(K===null)return 1;if(G){let z=Number(G[1]),U=Number(G[2]??G[1]);J.out($J(f(K).filter((H,R)=>(R+1>=z&&R+1<=U)===(G[3]==="p"))));return}if(B.length<3)return i(J,"-e",`unknown command: \`${Q??""}'. It only knows s/this/that/, and is proud of it`);let Y=sJ(J,B[0],B[2].replace(/[^gi]/g,""));if(!Y)return 1;J.out($J(f(K).map((z)=>z.replace(Y,B[1].replace(/\\(\d)/g,"$$$1").replace(/&/g,"$$&")))))},awk:(J)=>{let Z=d(J.args,"F"),[Q="",...X]=Z.rest,V=/^\s*(?:\/(.*)\/)?\s*\{\s*print\s*(.*?)\s*\}\s*$/.exec(Q);if(!V)return i(J,"program","too clever. This one only prints");let B=XJ(J,X),G=V[1]?sJ(J,V[1]):null;if(B===null||V[1]&&!G)return 1;J.out($J(f(B).filter((K)=>!G||G.test(K)).map((K,Y)=>{let z=K.trim().split(Z.val.get("F")||/\s+/);return V[2]?V[2].split(",").map((U)=>U.trim()).map((U)=>U==="$0"?K:U==="NR"?String(Y+1):U==="$NF"?z[z.length-1]??"":/^\$\d+$/.test(U)?z[Number(U.slice(1))-1]??"":U.replace(/^"|"$/g,"")).join(" "):K})))},grep:(J)=>{let Z=d(J.args,"e"),Q=[...Z.rest],X=Z.val.get("e")??Q.shift();if(X===void 0)return i(J,"pattern","looking for nothing in particular? Koishi is that way");let V=sJ(J,Z.has.has("F")?X.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"):X,Z.has.has("i")?"i":"");if(!V)return 2;let B=0,G=(K,Y)=>{let z=f(K).map((U,H)=>[U,H]).filter(([U])=>V.test(U)!==Z.has.has("v"));if(B+=z.length,Z.has.has("q"))return;if(Z.has.has("l"))return void(z.length>0&&J.out(`${Y}
`));if(Z.has.has("c"))return J.out(`${Y?`${Y}:`:""}${z.length}
`);for(let[U,H]of z)J.out(`${Y?`${S(Y)}:`:""}${Z.has.has("n")?`${H+1}:`:""}${J.tty&&!Z.has.has("v")?U.replace(V,(R)=>R?`\x1B[31m${R}\x1B[0m`:R):U}
`)};if(Z.has.has("r")||Z.has.has("R"))for(let K of Q.length>0?Q:["."]){let Y=J.sh.at(K,J.level);if(typeof Y==="string")i(J,K,Y);else eJ(J,K,Y,(z,U)=>{if(U.kind==="file"&&!U.prog)if(h(U,J.level.user,4))G(s(U),z);else J.err(`grep: ${z}: Permission denied
`)})}else if(Q.length>1)for(let K of Q){let Y=XJ(J,[K]);if(Y!==null)G(Y,K)}else{let K=XJ(J,Q);if(K===null)return 2;G(K,"")}return B>0?0:1},echo:(J)=>{let Z=J.args[0]==="-n"||J.args[0]==="-e"||J.args[0]==="-ne"?J.args[0]:"",Q=(Z?J.args.slice(1):J.args).join(" ");J.out((Z.includes("e")?aJ(Q):Q)+(Z.includes("n")?"":`
`))},printf:(J)=>{let Z=J.args.slice(1);J.out(aJ(J.args[0]??"").replace(/%[-\d.]*([sd%])/g,(Q,X)=>X==="%"?"%":Z.shift()??""))},seq:(J)=>{let Z=J.args.map(Number),Q=Z.length>1?Z[0]:1,X=Z[Z.length-1]??1,V=Z.length>2?Z[1]||1:1;for(let B=Q,G=0;(V>0?B<=X:B>=X)&&G<5000;B+=V,G++)J.out(`${B}
`)},tee:(J)=>{let Z=d(J.args),Q=J.stdin??"";J.out(Q);let X=0;for(let V of Z.rest){let B=J.sh.write(V,Q,Z.has.has("a"),J.level);if(B)X=i(J,V,B)}return X},xargs:async(J)=>{let Z=(J.stdin??"").split(/\s+/).filter(Boolean),Q=J.args[0]==="-n"?Number(J.args[1]):0,X=Q?J.args.slice(2):J.args,V=0;for(let B=0;B===0||B<Z.length;B+=Q||Z.length||1)V=await J.run([...X.length>0?X:["echo"],...Z.slice(B,Q?B+Q:void 0)]);return V},mkdir:(J)=>{let Z=d(J.args),Q=0;for(let X of Z.rest){let V=m(J.level.cwd,X),B=Z.has.has("p")?V.split("/").map((G,K,Y)=>Y.slice(0,K+1).join("/")).slice(1):[V];for(let G of B){if(typeof t(J.sh.root,G,J.level.user)!=="string"){if(!Z.has.has("p"))Q=i(J,X,"File exists");continue}let Y=J.sh.put(G,v({},J.level.user),J.level);if(Y)Q=i(J,X,Y)}}return Q},cp:(J)=>{let Z=d(J.args),Q=Z.rest.pop();if(!Q||Z.rest.length===0)return i(J,"operand","what, and where to? Marisa only ever needed the first");let X=0;for(let V of Z.rest){let B=J.sh.at(V,J.level),G=typeof B==="string"?B:B.kind==="dir"&&!(Z.has.has("r")||Z.has.has("a"))?"-r not specified; omitting directory":B.kind!=="dir"&&!h(B,J.level.user,4)?"Permission denied":null;if(G)X=i(J,V,G);else{let Y=typeof J.sh.at(bJ(J,Q,V),J.level)!=="string"&&!B.prog?J.sh.write(bJ(J,Q,V),s(B),!1,J.level):J.sh.put(bJ(J,Q,V),jJ(B,J.level.user),J.level);if(Y)X=i(J,Q,Y)}}return X},ln:(J)=>{let Z=d(J.args),[Q,X]=Z.rest,V=Q?J.sh.at(Q,J.level):"missing operand";if(typeof V==="string")return i(J,Q??"",V);let B=J.sh.put(bJ(J,X??a(Q),Q),V,J.level);return B?i(J,X??"",B):0},chown:(J)=>{let Z=d(J.args),[Q,...X]=Z.rest;if(J.level.user!=="root")return i(J,`changing ownership of '${X[0]??""}'`,"Operation not permitted. Marisa manages without");for(let V of X){let B=J.sh.at(V,J.level);if(typeof B==="string")return i(J,V,B);if(!VJ[Q.split(":")[0]])return i(J,Q,"invalid user");B.owner=Q.split(":")[0]}return 0},tree:(J)=>{let Z=d(J.args).rest[0]??".",Q=J.sh.at(Z,J.level);if(typeof Q==="string")return i(J,Z,Q);J.out(`${JJ(Z)}
`);let X=0,V=(B,G,K)=>{if(K>4||!h(B,J.level.user,4))return;let Y=tJ(B,!1);Y.forEach(([z,U],H)=>{if(++X>260)return;if(J.out(`${G}${H===Y.length-1?"`-- ":"|-- "}${oJ(z,U)}
`),U.kind==="dir")V(U,G+(H===Y.length-1?"    ":"|   "),K+1)})};return V(Q,"",0),J.out(`
${X} things, and one tree
`),0},stat:(J)=>{for(let Z of J.args){let Q=J.sh.at(Z,J.level);if(typeof Q==="string")return i(J,Z,Q);J.out(`  File: ${Z}
  Size: ${s(Q).length}	Kind: ${Q.kind}
Access: (${(Q.mode&4095).toString(8).padStart(4,"0")}/${dJ(Q)})  Uid: ${Q.owner}
Modify: while nobody was looking
 Birth: ${Q.kind==="dir"?"1885":"a while ago"}
`)}return 0},pwd:(J)=>J.out(`${J.level.cwd}
`),true:()=>0,false:()=>1,sleep:async(J)=>J.io.sleep(Math.min(3600,/^inf/.test(J.args[0]??"")?3600:Number(J.args[0])||0)*1000),touch:(J)=>{let Z=0;for(let Q of d(J.args).rest){if(typeof J.sh.at(Q,J.level)!=="string")continue;let X=J.sh.put(m(J.level.cwd,Q),W("",J.level.user),J.level);if(X)Z=i(J,Q,X)}return Z},dirname:(J)=>J.out(`${YJ(J.args[0]??"/")}
`),basename:(J)=>J.out(`${a(J.args[0]??"/")}
`)};var n=(J)=>`\x1B[7m${J}\x1B[0m`,WJ=[r,u,b,JJ,ZJ];async function TJ(J,Z,Q){J.io.read(Z);try{return await Q()}finally{J.io.read(null),J.io.clear()}}var KJ=(J,Z)=>{J.io.clear(),J.io.out(Z.join(`
`))},c=(J,Z)=>J.length>Z?`${J.slice(0,Math.max(0,Z-1))}…`:J.padEnd(Z),cJ=(J,Z,Q)=>Math.max(0,Math.min(J-Q,Z-Math.floor(Q/2)));function LJ(J){if(!Number.isFinite(J))return"all";let Z=J<0?"-":"",Q=Math.abs(J),X=0;while(Q>=1000&&X<6)Q/=1024,X++;return`${Z}${X>0&&Q<100?Q.toFixed(1):Math.round(Q)}${"BKMGTPE"[X]}`}function kJ(J,Z,Q=0){let X=J.size??0,V=1;if(J.kind==="file"&&J.size===void 0)X=J.prog?9999:s(J).length;if(J.kind==="dir"&&Q<12&&h(J,Z,4))for(let[,B]of l(J)){if(B.unlisted)continue;let G=kJ(B,Z,Q+1);X+=G.bytes,V+=G.items}return{bytes:X,items:V}}var kZ=(J)=>{let Z=d(J.args),Q=Z.has.has("s"),X=(G)=>Z.has.has("h")?LJ(G):String(Math.ceil(G/1024)),V=0,B=(G,K,Y)=>{if(!Q&&K.kind==="dir"&&Y<9&&h(K,J.level.user,4)){for(let[z,U]of l(K))if(U.kind==="dir"&&!U.unlisted)B(G==="/"?`/${z}`:`${G}/${z}`,U,Y+1)}J.out(`${X(kJ(K,J.level.user).bytes)}	${G}
`)};for(let G of Z.rest.length>0?Z.rest:["."]){let K=J.sh.at(G,J.level);if(typeof K==="string")J.err(`du: cannot access '${G}': ${K}
`),V=1;else B(G,K,0)}return V},F0=["","  up, down, k, j     which one","  right, Enter, l    look inside","  left, h            back out again","  d                  throw it away","  n, s               by name, by size","  g                  bars, or per cent, or both","  i                  what it is","  q                  enough","","  Nothing that is thrown away is gone. It is only","  somewhere else, and takes up just as much room there."],hZ=async(J)=>{let Z=m(J.level.cwd,d(J.args).rest[0]??"."),Q=t(J.sh.root,Z,J.level.user);if(typeof Q==="string"||Q.kind!=="dir")return J.err(`ncdu: ${Z}: ${typeof Q==="string"?Q:"Not a directory"}
`),1;let{user:X}=J.level;return TJ(J,["left","up","down","right","d","g","?","q"],async()=>{for(let z=0;z<4;z++)if(KJ(J,["",`  Nazrin is looking through ${Z}`,"",`  ${"squeak ".repeat(z+1)}`,"",S("  (she uses two bent rods. It is quicker than it looks)")]),await J.io.key(170)==="q")return 0;let V=Z,B=0,G=!1,K=0,Y="";for(;;){let z=t(J.sh.root,V,X);if(typeof z==="string")return 1;let U=J.io.cols(),H=Math.max(3,J.io.rows()-5),R=[...l(z)].filter(([,E])=>!E.unlisted).map(([E,$])=>({name:E,f:$,...kJ($,X)}));R.sort((E,$)=>G?E.name<$.name?-1:1:$.bytes-E.bytes);let I=V==="/"?R:[{name:"..",f:null,bytes:0,items:0},...R];B=Math.max(0,Math.min(I.length-1,B));let A=Math.max(1,...R.map((E)=>Math.abs(E.bytes))),j=R.reduce((E,$)=>E+$.bytes,0),O=cJ(I.length,B,H),T=[n(c("ncdu 1.9 ~ Use the arrow keys to navigate, press ? for help",U)),S(c(`--- ${V} `,U).replace(/ +$/,(E)=>` ${"-".repeat(Math.max(0,E.length-1))}`))];I.slice(O,O+H).forEach((E,$)=>{let C=`${(Math.abs(E.bytes)/Math.max(1,Math.abs(j))*100).toFixed(1).padStart(5)}%`,_=`[${"#".repeat(Math.round(Math.abs(E.bytes)/A*10)).padEnd(10)}]`,P=E.f&&E.f.kind==="dir"&&!h(E.f,X,4)?"!":E.f?.pack?"@":E.f?.kind==="dir"&&E.items===1?"e":" ",q=E.f?`${P} ${LJ(E.bytes).padStart(7)} ${K!==1?`${_} `:""}${K>0?`${C} `:""}${E.f.kind==="dir"?"/":" "}${E.name}`:`${" ".repeat(K===2?29:K===1?17:22)}/..`;T.push(O+$===B?n(c(q,U)):E.f?.kind==="dir"?JJ(c(q,U)):E.bytes<0?r(c(q,U)):c(q,U))});while(T.length<H+2)T.push("");T.push(n(c(Y||` Total disk usage: ${LJ(j)}   Items: ${R.reduce((E,$)=>E+$.items,0)}`,U))),KJ(J,T),Y="";let L=await J.io.key(),y=I[B];if(L==="q"||L==="esc"||L===null)return 0;if(L==="up"||L==="k")B--;else if(L==="down"||L==="j")B++;else if(L==="pgup")B-=H;else if(L==="pgdn")B+=H;else if(L==="home")B=0;else if(L==="end")B=I.length;else if(L==="g")K=(K+1)%3;else if(L==="n"||L==="s")G=L==="n";else if(L==="?")KJ(J,[n(c("ncdu help",U)),...F0]),await J.io.key();else if(L==="i"&&y.f)KJ(J,[n(c(y.name,U)),"",`  Path:  ${m(V,y.name)}`,`  Owner: ${y.f.owner}`,`  Type:  ${y.f.kind==="dir"?"directory":y.f.kind==="dev"?"device":y.f.pack?"something, wrapped":"file"}`,`  Size:  ${LJ(y.bytes)} (${y.bytes} B)`,`  Items: ${y.items}`]),await J.io.key();else if(L==="left"||L==="h"||(L==="right"||L==="enter"||L==="l")&&!y.f){if(V==="/"){Y=" There is nothing above this. Nazrin has checked, and will not check again";continue}let E=a(V);V=YJ(V);let $=t(J.sh.root,V,X);if(B=0,typeof $!=="string"){let C=[...l($)].filter(([,_])=>!_.unlisted).map(([_,P])=>({name:_,bytes:kJ(P,X).bytes})).sort((_,P)=>G?_.name<P.name?-1:1:P.bytes-_.bytes);B=Math.max(0,C.findIndex((_)=>_.name===E))+(V==="/"?0:1)}}else if(L==="right"||L==="enter"||L==="l")if(y.f.kind!=="dir")Y=` ${y.name} is not a directory. i says what it is`;else if(!h(y.f,X,5)||!h(y.f,X,4))Y=` ${y.name}: Permission denied`;else V=m(V,y.name),B=0;else if(L==="d"&&y.f){T[T.length-1]=n(c(` Throw away "${y.name}" (${LJ(y.bytes)})?  y/n`,U)),KJ(J,T),J.io.read(["y","n","esc"]);let E=await J.io.key();if(J.io.read(["left","up","down","right","d","g","?","q"]),E?.toLowerCase()!=="y")continue;let $=(await J.hear(["rm","-r",m(V,y.name)])).trim();Y=$?` ${$.replace(/^rm: /,"").split(`
`)[0]}`:" Gone to /nether. Yuyuko says thank you. Room gained: 0 B"}}})},I0={ran:"yukari",chen:"ran",sakuya:"remilia",meiling:"sakuya",patchouli:"remilia",flandre:"remilia",youmu:"yuyuko",eirin:"kaguya",reisen:"eirin",tewi:"reisen",suwako:"sanae"},IJ=[["15","TERM  Resurrection"],["9","KILL  Strongest Sign"],["1","HUP   Moon Sign"],["2","INT   Star Sign"],["3","QUIT  Ice Sign"],["13","PIPE  Gap Sign"],["14","ALRM  Scarlet Sign"]],uZ=(J)=>async(Z)=>{if(!Z.tty)return Z.run(["top"]);let Q=["up","down","t","k","/","q"];return TJ(Z,Q,async()=>{let X=0,V=!1,B="",G=!1,K="",Y=0,z="";for(;;){let U=Z.io.cols(),H=Math.max(3,Z.io.rows()-7),R=J.minute(),I=(D)=>D.char==="cirno"?99.9:D.char==="meiling"||D.char==="yukari"?0:(D.pid*37+Y*13)%90/10,A=J.people().filter((D)=>D.char.includes(B)),j=[];if(V&&!B){let D=(M,N)=>{let g=A.filter((x)=>x.char==="yukari"?M==="":(I0[x.char]??"yukari")===M);g.forEach((x,w)=>{let e=w===g.length-1;j.push({b:x,pad:M===""?"":`${N}${e?"`- ":"|- "}`}),D(x.char,M===""?"":`${N}${e?"   ":"|  "}`)})};D("","")}else j.push(...[...A].sort((D,M)=>I(M)-I(D)).map((D)=>({b:D,pad:""})));let O=j.findIndex((D)=>D.b.char===z);X=Math.max(0,Math.min(j.length-1,O>=0?O:X)),z=j[X]?.b.char??"";let T=U>=60,L=Math.max(8,(T?Math.floor(U/2):U)-16),y=(D)=>T?`  ${c(D,U-L-18)}`:"",E=(D,M,N,g=b)=>`${D.padStart(5)}[${g("|".repeat(Math.round(M*L)))}${" ".repeat(L-Math.round(M*L))}${S(N.padStart(8))}]`,$=0.3+0.2*Math.sin(R/60),C=[`${E("1",0.999,"99.9%",r)}${y(`Tasks: ${A.length}, 1 asleep on duty`)}`,`${E("2-9",$/3,"(Cirno)")}${y("Load average: 0.09 0.09 9.99")}`,`${E("Tea",$,`${Math.round($*9)}/9 cups`,u)}${y(`${o(R)}, up since 1885`)}`,n(c("  PID USER         CPU%  S  DOING",U))],_=cJ(j.length,X,H);j.slice(_,_+H).forEach(({b:D,pad:M},N)=>{let g=c(`${String(D.pid).padStart(5)} ${M}${D.char}`.padEnd(19)+`${I(D).toFixed(1).padStart(5)}  ${D.char==="meiling"||D.char==="yukari"?"S":D.char==="cirno"?"9":"R"}  ${D.doing}`,U);C.push(_+N===X?n(g):D.char==="cirno"?JJ(g):g)});while(C.length<H+4)C.push("");C.push(K?u(c(K,U)):"",G?n(c(`Search: ${B}_`,U)):[["/","Search"],["t",V?"Flat":"Tree"],["k","Card"],["q","Quit"]].map(([D,M])=>`${D}${n(`${M} `)}`).join(" ")),KJ(Z,C);let P=await Z.io.key(1500);if(P===null){if(Y++,Y%3===0)K="";continue}if(G){if(P==="enter"||P==="esc"){if(G=!1,P==="esc")B="";Z.io.read(Q)}else B=P==="back"?B.slice(0,-1):P.length===1?B+P.toLowerCase():B;continue}let q=(D)=>void(z=j[Math.max(0,Math.min(j.length-1,D))]?.b.char??"");if(P==="q"||P==="esc"||P==="f10")return 0;if(P==="up")q(X-1);else if(P==="down"||P==="j")q(X+1);else if(P==="pgup")q(X-H);else if(P==="pgdn")q(X+H);else if(P==="t"||P==="f5")V=!V;else if(P==="/"||P==="f3"||P==="f4")G=!0,Z.io.read(["back","enter","esc"]);else if((P==="k"||P==="f9")&&z){let D=0;Z.io.read(["up","down","enter","esc"]);for(;;){KJ(Z,[n(c(`Send ${z}:`,U)),"",...IJ.map(([N,g],x)=>D===x?n(` ${N.padStart(2)} SIG${g.padEnd(26)}`):` ${N.padStart(2)} SIG${g}`),"",S("Enter, or Esc if you have thought better of it")]);let M=await Z.io.key();if(M==="up")D=(D+IJ.length-1)%IJ.length;else if(M==="down")D=(D+1)%IJ.length;else{if(M==="enter")K=(await Z.hear(["kill",`-${IJ[D][0]}`,z])).replace(/\x1b\[\d+m/g,"").trim().split(`
`)[0];break}}Z.io.read(Q)}}})};function L0(J,Z){let Q=Z.toLowerCase(),X=new Set,V=0;for(let B of J.toLowerCase().split(/\s+/).filter(Boolean)){let G=Q.indexOf(B);if(G>=0){for(let K=0;K<B.length;K++)X.add(G+K);V+=G===0||/[^a-z0-9]/.test(Q[G-1])?0:1;continue}G=-1;for(let K of B){let Y=Q.indexOf(K,G+1);if(Y<0)return null;V+=G<0?2:Y-G,X.add(Y),G=Y}}return{score:V+Z.length*0.01,at:X}}var dZ=async(J)=>{let Z=f((J.stdin??await J.hear(["find","."])).replace(/\x1b\[\d+m/g,"")),Q=d(J.args).has.has("m");if(Z.length===0)return 1;let X=await TJ(J,["up","down",...Q?["tab"]:[],"back","enter","esc"],async()=>{let V="",B=0,G=new Set;for(;;){let K=J.io.cols(),Y=Math.max(3,J.io.rows()-3),z=Z.flatMap((I)=>{let A=L0(V,I);return A?[{l:I,...A}]:[]});if(V)z.sort((I,A)=>I.score-A.score);B=Math.max(0,Math.min(z.length-1,B));let U=Math.max(0,B-Y+1),H=[];for(let I=Y-1;I>=0;I--){let A=z[U+I];if(!A)H.push("");else H.push(`${U+I===B?r("> "):"  "}${G.has(A.l)?ZJ("*"):" "}${[...A.l.slice(0,K-4)].map((j,O)=>A.at.has(O)?u(j):U+I===B?b(j):j).join("")}`)}H.push(S(`  ${z.length}/${Z.length}${G.size>0?` (${G.size})`:""}`),`${JJ(">")} ${V}${n(" ")}`),KJ(J,H);let R=await J.io.key();if(R==="esc"||R===null)return null;if(R==="enter")return G.size>0?[...G]:z[B]?[z[B].l]:null;if(R==="up"||R==="^p"||R==="^k")B++;else if(R==="down"||R==="^n"||R==="^j")B--;else if(R==="tab"&&Q&&z[B]){let{l:I}=z[B];if(!G.delete(I))G.add(I);B++}else if(R==="back")V=V.slice(0,-1);else if(R==="^u")V="";else if(R.length===1)V+=R,B=0}});if(!X)return 130;J.out(X.map((V)=>`${V}
`).join(""))},wZ=async(J)=>{let Z=J.args.find((V)=>!V.startsWith("-"))??"",Q=Z?J.sh.read(Z,J.level):"";if(Q instanceof Error&&Q.message!=="No such file or directory")return J.err(`nano: ${Z}: ${Q.message}
`),1;let X=Q instanceof Error?[""]:f(Q);if(X.length===0)X.push("");return TJ(J,["left","up","down","right","^o","^k","^u","^x"],async()=>{let V=0,B=0,G=!1,K=Q instanceof Error?"[ New File ]":`[ Read ${X.length} lines ]`,Y=[],z=()=>{let U=Z?J.sh.write(Z,`${X.join(`
`)}
`,!1,J.level):"It has no name. Start it with one";if(K=U?`[ ${U} ]`:`[ Wrote ${X.length} lines ]`,!U)G=!1;return!U};for(;;){let U=J.io.cols(),H=Math.max(3,J.io.rows()-4),R=cJ(X.length,B,H),I=Math.max(0,V-U+6),A=[n(c(`  Nitori nano 9.9        ${Z||"New Buffer"}${G?" *":""}`,U))];for(let T=0;T<H;T++){let L=X[R+T];if(L===void 0)A.push("");else if(R+T!==B)A.push(L.slice(0,U));else A.push(`${L.slice(I,V)}${n(L[V]??" ")}${L.slice(V+1,I+U)}`)}A.push(K?n(K):"",`${n("^O")} Write  ${n("^K")} Cut  ${n("^U")} Paste  ${n("^X")} Exit`),KJ(J,A),K="";let j=await J.io.key(),O=X[B];if(j===null)return 1;if(j==="^o"||j==="^s")z();else if(j==="^x"){if(!G)return 0;KJ(J,[...A.slice(0,-2),n(c("Save modified buffer?  Y  N  Esc",U))]),J.io.read(["y","n","esc"]);let T=await J.io.key();if(J.io.read(["left","up","down","right","^o","^k","^u","^x"]),T?.toLowerCase()==="n"||T?.toLowerCase()==="y"&&z())return 0}else if(j==="up"||j==="down")B=Math.max(0,Math.min(X.length-1,B+(j==="up"?-1:1))),V=Math.min(V,X[B].length);else if(j==="left"){if(V>0)V--;else if(B>0)V=X[--B].length}else if(j==="right"){if(V<O.length)V++;else if(B<X.length-1)B++,V=0}else if(j==="home"||j==="^a")V=0;else if(j==="end"||j==="^e")V=O.length;else if(j==="pgup"||j==="pgdn")B=Math.max(0,Math.min(X.length-1,B+(j==="pgup"?-H:H))),V=Math.min(V,X[B].length);else{let T=G;if(G=!0,j==="enter"&&X.length<2000)X.splice(B,1,O.slice(0,V),O.slice(V)),B++,V=0;else if(j==="back"&&V>0)X[B]=O.slice(0,V-1)+O.slice(V),V--;else if(j==="back"&&B>0)V=X[B-1].length,X.splice(--B,2,X[B]+O);else if(j==="del")X[B]=V<O.length?O.slice(0,V)+O.slice(V+1):O+(X.splice(B+1,1)[0]??"");else if(j==="^k"){if(Y=X.splice(B,1),X.length===0)X.push("");B=Math.min(B,X.length-1),V=0}else if(j==="^u"&&Y.length>0)X.splice(B++,0,...Y);else if(j.length===1||j==="tab")X[B]=O.slice(0,V)+(j==="tab"?"  ":j)+O.slice(V),V+=j==="tab"?2:1;else G=T}}})};class JZ{w;h;cells;inks;constructor(J,Z){this.w=J;this.h=Z;this.cells=Array.from({length:J*Z},()=>" "),this.inks=Array.from({length:J*Z},()=>-1)}put(J,Z,Q,X=-1){[...Q].forEach((V,B)=>{let G=J+B;if(G<0||G>=this.w||Z<0||Z>=this.h||V==="\x00")return;this.cells[Z*this.w+G]=V,this.inks[Z*this.w+G]=X})}lines(){return Array.from({length:this.h},(J,Z)=>{let Q="";for(let X=0;X<this.w;){let V=this.inks[Z*this.w+X],B="";while(X<this.w&&this.inks[Z*this.w+X]===V)B+=this.cells[Z*this.w+X++];Q+=V<0?B:V===9?S(B):WJ[V%WJ.length](B)}return Q})}}var mZ=90,W0=2400;async function ZZ(J,Z,Q=null){let X=J.tty?W0:1;return TJ(J,["q"],async()=>{for(let V=0;V<X;V++){let B=Q&&Q.w===J.io.cols()?Q:new JZ(J.io.cols(),J.io.rows());if(Q)Q=B;if(Z(B,V),KJ(J,B.lines()),await J.io.key(mZ)!==null)return 0}return 0})}var T0=[["║","╔"," ","╗"],["╝","═","╗"," "],[" ","╚","║","╝"],["╚"," ","╔","═"]],fZ=(J)=>{let Z=[0,1,2].map((X)=>({x:5+X*9,y:3+X*2,way:X,ink:X})),Q=0;return ZZ(J,(X,V)=>{if(Q>X.w*X.h*0.55){Q=0;for(let B=0;B<X.h;B++)X.put(0,B," ".repeat(X.w))}for(let B of Z)for(let G=0;G<2;G++){let K=Math.random()<0.24?(B.way+(Math.random()<0.5?1:3))%4:B.way;if(X.put(B.x,B.y,T0[B.way][K],B.ink),Q++,B.way=K,B.x+=[0,1,0,-1][K],B.y+=[-1,0,1,0][K],B.x>=0&&B.x<X.w&&B.y>=0&&B.y<X.h)continue;B.x=(B.x+X.w)%X.w,B.y=(B.y+X.h)%X.h,B.ink=(B.ink+1)%WJ.length}X.put(0,X.h-1," bamboo ",V%20<10?2:9)},new JZ(J.io.cols(),J.io.rows()))},bZ=[["><>","<><"],["><(((o>","<o)))><"],[">=>","<=<"],[">-==>","<==-<"]],rZ=(J)=>{let Z=(Q)=>{let X=Math.sin(Q*91.7)*4375.5;return X-Math.floor(X)};return ZZ(J,(Q,X)=>{let V=Q.h-4;Q.put(0,1,Array.from({length:Q.w},(z,U)=>"~^~-"[(U+Math.floor(X/4))%4]).join(""),3),Q.put(0,2,Array.from({length:Q.w},(z,U)=>" ^ ~ "[(U*3+Math.floor(X/6))%5]).join(""),3),Q.put(0,Q.h-1,Array.from({length:Q.w},(z,U)=>".,_:"[Math.floor(Z(U)*4)]).join(""),1);for(let z=0;z<Q.w/9;z++)for(let U=0;U<Math.min(V*0.6,2+Z(z+5)*4);U++)Q.put(Math.floor(Z(z)*Q.w),Q.h-2-U,(U+Math.floor(X/7)+z)%2?"(":")",2);for(let z=0;z<9;z++){let U=Z(z+20)<0.5,H=bZ[Math.floor(Z(z+30)*bZ.length)][U?1:0],R=0.12+Z(z+40)*0.5,I=Q.w+24,A=(Z(z+50)*I+X*R)%I;Q.put(Math.round(U?Q.w+10-A:A-12),3+Math.floor(Z(z+60)*Math.max(1,V-1)),H,z%5)}let B=Math.floor(X/260)%4,G=X%260/260,K=Math.round(G*(Q.w+40))-26,Y=4+Math.floor(V/2);if(B===0){if(Q.put(K,Y,"~~=<(((  (^-^)",4),G>0.4&&G<0.6)Q.put(K+15,Y-1,"~ la la",9)}else if(B===1)Q.put(K,0,"__/(o_o)\\__  (it is not a log)",2);else if(B===2){let z=Math.min(Q.h-2,2+Math.floor(G*1.6*V));Q.put(Math.floor(Q.w*0.6),z,"[@.@]",3),Q.put(Math.floor(Q.w*0.6)+6,z,"a frog, frozen",9)}else Q.put(Q.w-K,Y+2,"(-_-)=[>_  nine cucumbers",2);for(let z=0;z<8;z++)Q.put(Math.floor(Z(z+70)*Q.w),Q.h-2-Math.floor(X/3+Z(z+80)*60)%Math.max(1,Q.h-5),"o°."[z%3],9)})},pZ=(J)=>ZZ(J,(Z,Q)=>{let X=Math.max(1,Math.floor(Z.h/2)-2),V=Math.floor(Z.w/2)-4;for(let G=0;G<18;G++)Z.put((Math.floor(G*37%Z.w)+Z.w*9-Q*(1+G%3))%Z.w,G*7%Z.h,G%4?".":"+",9);for(let G=0;G<5;G++)for(let K=0;K<V;K++)Z.put(K,X+Math.floor(G*0.8)+((K+Q)%8<4?0:1),"=",G);let B=Q%8<4?0:1;["  /\\_/\\ "," ( ^.^ )"," (  9  )",`~~${Q%4<2?"/ \\ / \\":"\\ / \\ /"}`].forEach((G,K)=>Z.put(V,X+K+B,G,1)),Z.put(1,Z.h-1,`You have nyaned for ${(Q*mZ/1000).toFixed(0)} seconds. Ran is very proud`,9)}),E0={A:"ehvhh",B:"uhuhu",C:"fgggf",D:"uhhhu",E:"vgugv",F:"vgugg",G:"fgjhf",H:"hhvhh",I:"e444e",J:"722ic",K:"hisih",L:"ggggv",M:"hrlhh",N:"hpljh",O:"ehhhe",P:"uhugg",Q:"ehlid",R:"uhuih",S:"fge1u",T:"v4444",U:"hhhhe",V:"hhha4",W:"hhlrh",X:"ha4ah",Y:"ha444",Z:"v248v",0:"ejlpe",1:"4c44e",2:"u1egv",3:"u1e1u",4:"iiv22",5:"vgu1u",6:"eguhe",7:"v1244",8:"ehehe",9:"ehf1e","!":"44404","?":"eh204",".":"00004",",":"00048","-":"00e00",":":"04040","'":"44000","+":"04e40","/":"1248g"},iZ=(J)=>{let Z=J.args.filter((V)=>!V.startsWith("-")).join(" ")||(J.stdin??"").trim()||"Gensokyo",Q=Math.max(3,Math.floor(J.io.cols()/6)),X=[];for(let V of Z.toUpperCase().slice(0,90).split(/\s+/)){let B=X[X.length-1];if(B!==void 0&&B.length+1+V.length<=Q)X[X.length-1]=`${B} ${V}`;else X.push(...V.match(new RegExp(`.{1,${Q}}`,"g"))??[])}for(let V of X){for(let B=0;B<5;B++)J.out(`${[...V].map((G)=>parseInt(E0[G]?.[B]??"0",32).toString(2).padStart(5,"0").replace(/1/g,"#").replace(/0/g," ")).join(" ").trimEnd()}
`);J.out(`
`)}},lZ=(J)=>{let Z=XJ(J,d(J.args).rest);if(Z===null)return 1;let Q=f(Z.replace(/\x1b\[\d+m/g,""));J.out(Q.map((X,V)=>`${X.replace(/.{1,5}/g,(B,G)=>WJ[Math.floor(G/5+V)%WJ.length](B))}
`).join(""))};var $Z=["Moon Sign","Star Sign","Ice Sign","Snow Sign","Dream Sign","Fire Sign","Tree Sign","Metal Sign","STRONGEST SIGN","Love Sign","Ghost Sign","Lunatic Eyes","Gap Sign","Scarlet Sign","Resurrection"],QZ="Permission denied",F=(J,Z,Q=1)=>(J.err(`${J.name}: ${Z}
`),Q),XZ=(J)=>VJ[J]?.home??"/";function VZ(J,Z){let Q=!1,X=!1,V=0,B=-1/0,G=($,C,_=!1)=>{let P={user:C,cwd:_?XZ(C):$.level.cwd,env:new Map($.level.env)};if(C!==$.level.user)P.env.set("HOME",XZ(C));if($.sh.push(C,P,P.cwd),C==="root")K($);return 0},K=($)=>{if(X)return;X=!0,$.out(`
${ZJ("Broadcast message from yukari@gap (somewhere):")}

   Oh my. A guest. Do sit down.
   I left you a letter in /root.

`),J.fireworks(2),setTimeout(()=>J.report(),45000)},Y=async($,C)=>{if(Z().auth.push(`${o(J.minute())} sudo: ${$.level.user} : user NOT in sudoers ; INCIDENT ; COMMAND=${C}`),!Q)Q=!0,$.err(`
We trust you have received the usual lecture from the local shrine maiden.
It usually boils down to these three things:

    #1) Respect the privacy of others.
    #2) Think before you type.
    #3) There is a donation box.

`),await $.io.sleep(500);return $.err(`${$.level.user} is not in the sudoers file.  ${r("This incident will be reported.")}
`),await $.io.sleep(700),$.err(S(`(In Gensokyo the word for "incident" is 異変. It has been.)
`)),J.report(),1},z=($)=>{let C=$.toLowerCase().replace(/\/+$/,"").replace(/^.*\//,"").replace(/\s+/g,"-");if(!C)return;let _=[...J.houses().filter((P)=>!P.up).map((P)=>({file:P.file,name:P.name,x:P.x,y:P.y-2})),...J.places(),...J.people().filter((P)=>P.here).map((P)=>({file:P.char,name:P.name,x:P.x,y:P.y-1}))];if(C==="me"||C==="here"){let P=J.at();return{name:"here",x:P.x+2,y:P.y}}if(C==="lake")return _.find((P)=>P.file.includes("fairy-islet"))??_.find((P)=>P.file.includes("lake"));return _.find((P)=>P.file===C)??_.find((P)=>P.file.includes(C)||P.name.toLowerCase().includes(C))},U=($,C)=>$===1?"the glove is resting its fingers. Ask again in a moment":$===2?`${C}: Device or resource busy`:$===3?C==="you"?"you: indoors. The glove does not fit through the door":`${C}: indoors, and there is somebody in there with them`:$===4?`${C}: No space left on campus`:$===5?"there is enough of that going on already":`${C}: No answer`,H=async($,C,_)=>{if(/^\/dev\/null\/?$/.test(_))return J.note("A long way off, somebody pats their stomach."),F($,`${C[0].char}: returned by /dev/null. "Too much frill." -- Yuyuko`);if(/^\/(\.\.\.|gap)\/?$/.test(_))return F($,`${C[0].char}: the hand that does this comes from there. It is not going back early`);if(/^\/nether\/?$/.test(_))return F($,`${C[0].char}: cannot move across the border between life and death. Invalid cross-device link`);let P=z(_);if(!P)return F($,`cannot move '${C[0].char}' to '${_}': No such place. There is a list in /campus`);let q=0;for(let D of C.slice(0,4)){let M=await J.haul(D,P.x,P.y);if(M!==0){q=F($,U(M,D.char));continue}$.out(`${ZJ("( )")} '${D.char}' -> '${P.name}'${S(D.char==="sakuya"?"   (she had already gone)":D.char==="meiling"?"   (without waking her)":D.char==="remilia"||D.char==="flandre"?"   (parasol included)":D.real?"   (sorry)":"")}
`),await $.io.sleep(350)}return C.length>4?F($,"Argument list too long. It is only one hand"):q},R=($)=>{let C=$.replace(/^-/,"").replace(/^SIG/i,"").toUpperCase(),_=/^\d+$/.test(C)?Number(C):{HUP:1,INT:2,KILL:9,TERM:15,STOP:9}[C];return _!==void 0&&_>=1&&_<=$Z.length?_:C==="CONT"?-1:0},A={...FJ,...Object.fromEntries(Object.entries({emacs:"a fine operating system. It lacks only a border",gcc:"kcc, the Kappa Compiler Collection: warning: cucumber is used uninitialized. a.out was eaten",docker:"it is Suika in a gourd. Everything fits in there. Nothing that comes out works anywhere else",python:"Kanako says hello. Suwako says that hers is a frog",node:"a frog again. node_modules weighs more than the Moriya Shrine, which was also moved here whole",dd:"0+1 records in. 0+1 records out. Prismriver Records takes a third",passwd:"Authentication token manipulation error. The token is a leaf. Mamizou!",screen:"is terminating. It has been, since 1987. There is a tmux on the shelf, from the gap",jq:"parse error: expected cucumber at line 1, column 1",ranger:"Mokou does that. Eight candles, three nerves. Ask her after dark",lazygit:"Reimu has it. It is under the kotatsu, with Reimu",traceroute:` 1  shrine  1.1 ms
 2  border  495 ms
 3  * * *  (eyes)
 4  * * *  (more eyes)
 5  shrine  1.1 ms`}).map(([$,C])=>[$,(_)=>_.out(`${C.startsWith(" ")?"":`${$}: `}${C}
`)])),help:($)=>$.out([`${u("Gensokyo GNU/Kappa")}, and what it will do for you`,"",`  ${b("ls  cd  cat  tree  find  grep")}     look around. Everything is under /campus`,`  ${b("ps  top  who  w")}                    who is out there, and what they are up to`,`  ${b("chmod")}                              who may do what with a thing. See also: legs`,`  ${b("gap PLACE")}                          be there`,`  ${b("mv WHOEVER PLACE")}                   have somebody moved`,`  ${b("WHOEVER | WHOEVER")}                  bamboo, from the one to the other`,`  ${b("kill -l")}                            spell cards, and who may have one`,`  ${b("incidentctl")}                        what is wrong with Gensokyo today`,`  ${b("strace  gdb  lsof  perf")}           people, from the inside`,`  ${b("spell  danmaku  omikuji")}            the important ones`,`  ${b("borrow THING")}                       install it, the ordinary way`,`  ${b("man WHOEVER")}                        read about somebody instead of asking them`,`  ${b("tmux")}                               several of these at once. Ctrl-b, and then ?`,`  ${b("ncdu  htop  fzf  nano")}              the ones you always install first`,`  ${b("pipes  aquarium  figlet  lolcat")}    and the ones you install next`,"",S("Pipes, > files, $(...) and Tab all work. There is more. There is always more."),""].join(`
`)),man:($)=>{let C=($.args[$.args.length-1]??"").toLowerCase();if(!C)return F($,"What manual page do you want? Patchouli has them all, and will not get up");if(C==="woman")return F($,"No manual entry for woman. There has never been one for the other, either, not in this village");let _=wJ[C];if(!_)return F($,`No manual entry for ${C}. It was borrowed`,16);let[P,...q]=_.split(`
`);$.out(_.startsWith("No manual")?`${_}
`:`${C.toUpperCase()}(1)          Gensokyo Chronicle          ${C.toUpperCase()}(1)

NAME
  ${C} - ${P}
${q.join(`
`)}
`)},whatis:($)=>$.out(`${$.args[0]??""}: ${(wJ[$.args[0]??""]??"nothing appropriate. Rinnosuke could tell you the name and the purpose, but not how it works").split(`
`)[0]}
`),file:($)=>{for(let C of $.args){let _=$.sh.at(C,$.level);if(typeof _==="string")return F($,`${C}: cannot open (${_})`);$.out(`${C}: ${_.kind==="dir"?"directory":_.kind==="dev"?"character special (they all are)":_.pack?`${{z:"gzip",j:"bzip2",J:"XZ"}[_.pack.how]??"POSIX tar"} ${_.pack.how?"compressed data":"archive"}, last wrapped by somebody in a hurry`:_.prog?"ELF 64-bit LSB executable, kappa, dynamically licked, not stripped":/^#!/.test(s(_))?"shell script, handwritten":_.chmod?"ELF 64-bit LSB shop, load-bearing, has legs (not executable)".replace("(not executable)",_.mode&73?"(running)":"(not executable)"):"text, probably somebody's"}
`)}$.out(S(`  -- appraised by Rinnosuke. How to use it is your problem.
`))},tree:async($)=>{let C=await FJ.tree($);if($.tty&&!C&&J.yule())await NZ($);return C??0},ps:($)=>{let C=$.args.some((P)=>/[aefux]/.test(P)),_=J.people().sort((P,q)=>P.pid-q.pid);$.out(C?`USER         PID  %CPU  TIME     COMMAND
`:`  PID TTY      WHO          DOING
`);for(let P of _)$.out(C?`${P.char.padEnd(12)} ${String(P.pid).padStart(3)}  ${P.char==="cirno"?" 9.9":` ${P.pid%7/10}`.padEnd(4)}  0:0${P.pid%9}     ${P.doing}
`:`${String(P.pid).padStart(5)} ${P.pid===1?"gap  ":"ground"}${P.pid===1?" ":""}   ${P.char.padEnd(12)} ${P.doing}
`)},top:async($)=>{let C=$.tty?40:1;for(let _=0;_<C;_++){if($.tty)$.io.clear();let P=J.people();$.out(`top - ${o(J.minute())} up since 1885, ${J.students().length} student(s), load average: 0.09, 0.09, 9.99
Mem: all of it (Akyuu)    Swap: Marisa's chalk circle

  PID USER         %CPU  %TEA  COMMAND
`);let q=(D)=>D.char==="cirno"?99.9:D.char==="meiling"?0:(D.pid*37+_*13)%90/10;for(let D of[...P].sort((M,N)=>q(N)-q(M)).slice(0,12))$.out(`${String(D.pid).padStart(5)} ${D.char.padEnd(12)} ${q(D).toFixed(1).padStart(4)}  ${(D.pid*7%50/10).toFixed(1).padStart(4)}  ${D.doing}
`);if(_<C-1)$.out(S(`
(Ctrl-C to leave them alone)
`)),await $.io.sleep(1500)}},who:($)=>{let C=J.typing(),_=C.length+1;[J.name(),...C].forEach((P,q)=>$.out(`${P.replace(/\s+/g,"_").padEnd(16)} tty${q+1}   ${o(J.minute())}
`)),$.out(`${" ".repeat(16)} tty${_+1}   ${o(J.minute())}
`),$.out(S(`${_} user${_>1?"s":""}, ${_+1} cursors
`)),J.haunt()},fsck:async($)=>{if($.level.user!=="root")return F($,`/dev/ground: ${QZ}
Tenshi: Ha ha ha ha.`);for(let C of["Pass 1: Checking inodes, grass and gravel","Pass 2: Checking that every path leads somewhere","Pass 3: Checking for celestials"])$.out(`${C}
`),await $.io.sleep(500);return J.mend(),$.out(`/dev/ground: ***** GROUND WAS MODIFIED *****
`),1},wall:($)=>{let C=($.args.join(" ")||($.stdin??"")).replace(/\x1b\[\d+m/g,"").trim().slice(0,190);if(!C)return F($,"say what? This one really is heard by everybody");return J.hail(C),$.out(S(`(said out loud)
`)),0},sl:async($)=>{if($.tty&&J.yule())return SZ($,()=>{J.train(),J.snow()});let C=$.io.cols(),_=["   ________________   ________________ ","  | [] [] [] [] [] |_| [] [] [] [] [=]\\","  |  HAKUREI LINE  |_|   OUT OF USE  |=>","  '-(o)------(o)---'  '-(o)-----(o)---' "],P=Math.max(..._.map((M)=>M.length)),q=!$.tty,D=Date.now();if($.tty)for(let M=-P;M<C+2;M+=2*Math.max(1,Math.min(6,Math.round((Date.now()-D)/55)))){if(D=Date.now(),$.io.clear(),$.out(`${ZJ("(eyes)")}

${_.map((N)=>(M<0?N.slice(-M):" ".repeat(M)+N).slice(0,C)).map((N)=>u(N)).join(`
`)}
${S("=".repeat(C))}
`),!q&&M+P>=C)q=!0,J.train();await $.io.sleep(55)}$.out(S(`You meant ls.
`))},w:($)=>$.run(["top"]),whoami:($)=>$.out($.level.user==="koishi"?`
`:`${$.level.user}
`),id:($)=>$.out(`uid=${VJ[$.level.user]?.uid??9}(${$.level.user}) gid=9(baka) groups=9(baka)${$.level.user==="student"?",1885(barrier)":""}
`),hostname:($)=>$.out(`kappa-tty
`),uname:($)=>$.out($.args.length>0?`Genbu kappa-tty 3.14.9-cucumber #1885 Border Preempt ninth-gen GNU/Kappa
`:`Genbu
`),uptime:($)=>$.out(` ${o(J.minute())}  up since the barrier went up (1885),  ${J.students().length} user(s),  load average: tea, tea, sake
`),neofetch:($)=>{let C=[`${r(`${$.level.user}@kappa-tty`)}`,"-----------------","OS: Gensokyo GNU/Kappa 9 (Imperishable)","Host: Kappa CRT, brass","Kernel: 3.14.9-cucumber","Uptime: since 1885","Shell: ksh (kappa)","WM: Yukari (floating)","CPU: Cirno Type-9 @ 9 Hz"];CZ.forEach((_,P)=>$.out(`${r(_)}  ${C[P]??""}
`))},date:($)=>{let C=d($.args,"s"),_=C.val.get("s");if(_===void 0)return $.out(`Day ${J.day()+1} of term, ${o(J.minute())} GST (Gensokyo Standard Tea)
`);if($.level.user!=="root")return F($,"cannot set date: Operation not permitted. Sakuya does the clocks");let P=/^(\d{1,2}):(\d{2})$/.exec(_.trim());return J.sky(P?Number(P[1])%24*60+Number(P[2]):null),$.out(P?`The sky has been told. Nothing else has.
`:`The sky has its own time again. (Say it like this: date -s 23:00)
`),0},cal:($)=>J.yule()?$.out(`      師走 / Twelfth Month
 Su Mo Tu We Th Fr Sa
${[0,1,2,3,4].map((C)=>Array.from({length:7},(_,P)=>C*7+P-1).map((_)=>_<1||_>31?"   ":_===25?` ${r("25")}`:` ${S(String(_).padStart(2))}`).join("")).join(`
`)}
     (one of them has been licked. Yuyuko)
`):$.out(`      神無月 / Tenth Month
 Su Mo Tu We Th Fr Sa
  9  9  9  9  9  9  9
  9  9  9  9  9  9  9
     (printed by Cirno)
`),time:async($)=>{let C=$.args.length>0?await $.run($.args):0;return $.err(`
real    0m0.000s
user    0m0.000s
sys     0m0.000s   (Sakuya)
`),C},watch:async($)=>{let C=$.args[0]==="-n"?$.args.slice(2):$.args;for(let _=0;_<60&&C.length>0;_++)$.io.clear(),$.out(`${S(`Every 2s: ${C.join(" ")}`)}

`),await $.run(C),await $.io.sleep(2000)},df:($)=>$.out(`Filesystem      Size  Used Avail Use%  Mounted on
/dev/ravine      9G   8G    1G   89%  /
/dev/hakugyoku   inf  inf     0  100%  /nether   (Yuyuko)
/dev/library     72P  71P  -9.4G  99%  /campus/misty-library   (Marisa)
/dev/gap           ?    ?     ?     ?  /...
`),du:kZ,ncdu:hZ,fzf:dZ,nano:wZ,pipes:fZ,aquarium:rZ,nyancat:pZ,figlet:iZ,lolcat:lZ,tar:TZ,htop:uZ(J),tmux:($)=>$.io.mux($),hollywood:async($)=>{if(!$.tty||!$.level.env.get("TMUX"))return F($,"one screen is not enough for this. Start tmux first, and then ask again");$.out(S(`This is not Hollywood. This is Genbu Ravine, on a Tuesday.
`));for(let[C,_]of[["-h","htop"],["-v","pipes"],["-v","danmaku"],["-h","aquarium"]]){if(await $.run(["tmux","split-window",C,_])!==0)break;await $.io.sleep(450)}return 0},nice:($)=>{if(!J.yule())return $.out(`nice: Reimu: already running at niceness 19. (It is the New Year only that she is nicer.)
`);let C={marisa:[19,"gave it all back. ALL of it. Under review"],cirno:[9,"nine times"],remilia:[-5,"for five hundred years. It is a habit"],flandre:[4,"broke nothing today. It is early"],meiling:[12,"asleep, which counts"],sakuya:[18,"already finished being nice"],reimu:[0,"it depends on the box"],tewi:[-19,"says that she is a 20"],aya:[-12,"nice pictures, though"],keine:[16,"set homework over the holidays"],yukari:[-1,"nobody has dared to write anything here"],yuyuko:[7,"left the plate"],alice:[15,"made everybody a doll. Everybody has checked it for gunpowder"],youmu:[17,"cut the cake"],genjii:[20,"it is his list"]},_=J.people().map((P)=>[P.char,...C[P.char]??[P.pid*7%15+3,"nice enough"]]).sort((P,q)=>q[1]-P[1]);return $.out(`${u("NICE  WHO           WHY")}
${_.map(([P,q,D])=>`${(q<0?r:b)(String(q).padStart(4))}  ${P.padEnd(12)}  ${S(D)}
`).join("")}${S(`(checked twice)
`)}`),0},rg:($)=>$.run(["grep","-rn",...$.args]),fd:($)=>$.run(["find",d($.args).rest[1]??".","-iname",`*${d($.args).rest[0]??""}*`]),bat:($)=>{let C=d($.args).rest,_=XJ($,C);if(_===null)return 1;if(!$.tty)return $.out(_);let P=Math.min(72,$.io.cols())-1,q=(D)=>S(`${"-".repeat(6)}${D}${"-".repeat(Math.max(0,P-7))}
`);return $.out(`${q("+")}${S("      |")} ${u(C[0]??"STDIN")}   ${S("(one of nine)")}
${q("+")}${f(_).map((D,M)=>`${S(`${String(M+1).padStart(5)} |`)} ${D}
`).join("")}${q("+")}`),0},eza:($)=>$.run(["ls","-l",...$.args.filter((C)=>!C.startsWith("--"))]),tldr:($)=>{let C=$.args.find((P)=>!P.startsWith("-"))??"",_=O0[C];if(!C)return F($,"of what? They are all in here. Cirno wrote them");return $.out(`
  ${u(C)}   ${S("(abridged by Cirno)")}

${_?_.split(`
`).map((P)=>P.startsWith("$")?`    ${b(P.slice(2))}
`:`  ${P}
`).join(""):`  it is long. i drew a frog on it
    ${b(`man ${C}`)}
`}
`),0},oops:async($)=>{let C=$.sh.history,_=C[C.length-2]??"",P=$.sh.code,q=_.trim().split(/\s+/),D=q[0]??"";if($.name==="fuck")$.out(`${ZJ("Byakuren:")} Language, please.
`);let M=typeof $.sh.which(D,$.level)!=="string"||E.has(`:${D}`),N=!D?"":!M?[BZ(D,E.keys())??"borrow",...q.slice(1),...BZ(D,E.keys())?[]:[D]].join(" "):D==="cd"&&P!==0?`mkdir -p ${q[1]??"somewhere"} && cd ${q[1]??"somewhere"}`:D==="rm"&&P!==0?_.replace(/^\s*rm/,"rm -r"):D==="tar"&&P!==0?`tar xf ${q.find((x)=>/\.t(ar|gz)/.test(x))??"it.tar"}`:D==="git"&&q[1]==="push"?"git push --please":D==="vi"||D==="vim"?"nano":P!==0&&D!=="sudo"&&D!==$.name?`sudo ${_.trim()}`:"";if(!N||N===_.trim())return F($,"nothing to be sorry for. Shall we find something?");let g=await $.io.ask(`${u(N)} ${S("[Enter: yes, that is what I meant / n]")} `);if(g===null||/^n/i.test(g.trim()))return 1;return C.push(N),$.script(N)},free:($)=>$.out(`              total   used   free
Mem:         1.2 mm   all   none   (Akyuu remembers)
Tatami:         100    12   none   (88 rooms are swapped out. Ran is running)
Spirits:       lots  some   more
Free tea:         -     -   at the shrine, if you bring it
`),mount:($)=>{let[C,_="/mnt"]=d($.args).rest;if(!C)return $.out(`/dev/ravine on / type kappafs (rw,damp)
/dev/hakugyoku on /nether type netherfs (rw,noexec,nolife)
gap on /... type gapfs (yes)
`);if($.level.user!=="root")return F($,"only root can do that. The rest of us look at it");if(C!=="/dev/moon")return F($,`${C}: not a block device, nor round, nor bright`);let P=$.sh.at(_,$.level);if(typeof P==="string"||P.kind!=="dir"||typeof P.kids==="function")return F($,`${_}: mount point does not exist`);let q=l(P),D=(M,N)=>q.set(M,{kind:"file",mode:292,owner:"root",text:N});return D("rabbits",`one, pounding
another, listening
several, in the Garden of the Sun, on the *wrong* side
`),D("flag",J.moon()==="fake"?`(cardboard)
`:`(It has fallen over. It belongs to somebody from outside. The Lunarians use it to dry socks.)
`),D("princess.vacancy",`WANTED: one princess. The last one is not coming back. Apply in writing. Do not apply in bamboo.
`),$.out(J.moon()==="fake"?`mount: warning: this moon is a forgery. Mounting it anyway.
`:`mount: /dev/moon is write-protected, mounting read-only. Mind the dust.
`),0},umount:($)=>{let C=$.sh.at("/mnt",$.level);if($.level.user!=="root")return F($,"Operation not permitted");if($.args[0]==="/")return F($,"/: target is busy. We are all standing on it");if(typeof C!=="string")l(C).clear();return 0},gdb:($)=>{let C=$.args.find((P)=>!P.startsWith("-")),_=C&&J.people().find((P)=>P.char===C.toLowerCase()||String(P.pid)===C);if(!_)return F($,C?`${C}: no such process. Nor any such person`:"there are 9 bugs in this program. Wriggle asks you to leave them alone");if(!_.ails.some((P)=>P.startsWith("stopped")))return F($,`could not attach to ${_.char}: ${_.name} will not hold still`);return $.out(`Attaching to process ${_.pid} (${_.char})
${u(`${_.name} stopped, one foot in the air.`)}
#0  ${u("put_foot_down")} (foot=left) at walking.c:9
#1  walk (from=${Math.round(_.x)}, to=${S("<optimized out>")}) at walking.c:1885
#2  ${_.char}_on_an_ordinary_day () at gensokyo.c:1
#3  yukari () at ${S("??:0")}
(gdb) ${S("step: go there and poke. continue: go there and pull it out")}
`),0},strace:($)=>{let C=$.args.find((q)=>!q.startsWith("-")),_=C&&J.people().find((q)=>q.char===C.toLowerCase()||String(q.pid)===C);if(!_)return F($,"brk, brk, brk, kero, brk, kero. This process is a frog");let P=_.ails.filter((q)=>q.startsWith("a slip"));for(let q of P)$.out(`rt_sigaction(${u(q.replace(/^.*?: When /,"").replace(/, .*$/,""))}, ${q.replace(/^.*, /,"")}) = 0
`);return $.out(`${_.char==="meiling"?"nanosleep(∞":'read(3, "'+_.doing+'"'}${S("  <unfinished ...>")}
`),0},lsof:($)=>{let C=J.people().flatMap((_)=>_.ails.map((P)=>`${_.char.padEnd(12)} ${String(_.pid).padStart(4)}  ${P}`));if(C.length===0)return F($,"too many open files. Patchouli: that is called a library");return $.out(`COMMAND       PID  WHAT IS OPEN, OR ATTACHED
${C.join(`
`)}
`),0},perf:($)=>{let C=J.units().find((D)=>D.guesses);if(!C)return F($,"nobody is being predicted just now. Remilia keeps a carpet for it, by the Seven-Day Lab");let[_,P]=C.guesses,q=_+P;return $.out(` Performance counter stats for 'remilia':

${String(q).padStart(12)}      corners
${String(P).padStart(12)}      corner-misses   ${S(`#  ${q?(P/q*100).toFixed(1):"0.0"}% of all corners`)}
${String(P).padStart(12)}      carpet-flushes

  ${P>_?"She says that you are doing it on purpose.":"She says that she does not need counters."}
`),0},dmesg:($)=>$.out(["[    0.000000] Border established (博麗大結界)","[    0.000009] CPU0: Cirno Type-9. She says that she is all of them","[    1.300000] cucumber: 9 found, 8 online","[   19.980000] mist: scarlet, resolved","[   20.030000] spring: missing, found, petals in the fan","[   20.040000] moon: checksum mismatch, using it anyway","[  495.000000] basement: thump","[  495.100000] basement: thump",`[ ${String(J.day()*16)}.090000] legs: kourindou: 2 found (firmware from 1926)`,...J.units().map((C)=>C.parts?`[ ${J.day()*960}.999999] Kernel panic - not syncing: init (yukari) did not get up
[ ${J.day()*960}.999999] ---[ end Gensokyo ]--- ${C.running} of ${zJ.length} started again`:`[ ${J.day()*960}.${String(J.minute()).padStart(6,"0")}] ${C.name}: ${C.text}`),""].join(`
`)),crontab:($)=>{if($.args.includes("-l"))return $.run(["cat","/etc/crontab"]);return F($,"Keine keeps the timetable. You may look at it with -l")},curl:($)=>{let C=($.args.find((_)=>!_.startsWith("-"))??"").replace(/^https?:\/\//,"").split("/")[0];if(!C)return F($,"try 'curl bunbunmaru'");if(/^(bunbun|aya|news)/.test(C))return $.run(["cat","/var/log/bunbunmaru.log"]);if(/^(localhost|kappa|127)/.test(C))return $.out(`<html><body><marquee>UNDER THE STREAM</marquee></body></html>
`);if(/^(shrine|hakurei)/.test(C))return $.out(`HTTP/1.1 402 Payment Required
Content-Type: tea
`);return F($,`(7) Failed to connect to ${C}: it is on the other side of the border`,7)},dig:($)=>$.out(`;; ANSWER SECTION:
${$.args[0]??"here"}.   9   IN   HOLE   1.2 m deep, freshly swept
;; SERVER: tewi#53
`),ping:async($)=>{let C=$.args.find((D)=>!/^-|^\d+$/.test(D))??"gensokyo",_=C.toLowerCase(),P=J.people().find((D)=>D.char===_);if(_==="outside")return F($,"outside: Destination Host Unreachable, by design");if(J.yule()&&/^(santa|genjii|northpole)$/.test(_))return $.out(`PING ${C}: 9(99) bytes of sherry.
9 bytes from ${C}: time=${1440-Math.floor(J.minute())} min  (he is slow, and he has the headwind)
`);if(_==="koishi")return F($,"koishi: 9 packets received, 0 packets transmitted");$.out(`PING ${C} (${P?.here?`${Math.round(P.x)}.${Math.round(P.y)}`:"0.0.0.9"}) 9(99) bytes of danmaku.
`);let q=Number(d($.args,"c").val.get("c")??4);for(let D=1;D<=Math.min(99,q);D++){await $.io.sleep($.tty?620:0);let M=P?.here?Math.hypot(P.x-J.at().x,P.y-J.at().y):9;$.out(_==="sakuya"?`reply from sakuya: seq=${D} time=-3 ms (she knew)
`:_==="eirin"?`reply from eirin: seq=${D} time=${M.toFixed(1)} ms, and have you slept?
`:_==="yuyuko"?`seq=${D}: packet eaten
`:_==="cirno"?`reply from cirno: seq=9 time=9 ms
`:`${P?64:9} bytes from ${C}: seq=${D} time=${M.toFixed(1)} ms${P&&D===2?`  (${P.doing})`:""}
`)}return 0},ssh:async($)=>{let C=($.args.find((_)=>!_.startsWith("-"))??"").replace(/^\w+@/,"");if(!C)return F($,"to where? Known hosts: shrine, basement, moon, outside");if(C==="basement"||C==="4.9.5.0")return O($);if(C==="moon")return F($,"Permission denied (publickey,pestle,royal-decree)",255);if(C==="outside"){$.err(`The authenticity of host 'outside' can't be established.
`);let _=await $.io.ask("Are you sure you want to continue connecting (yes/no/tea)? ");return $.err(_==="tea"?`A cup appears on the desk. It is hot. There is nobody here.
`:`Connection closed by yukari. She would miss you.
`),_==="tea"?0:255}return F($,`${C}: Connection refused. The bamboo moved`,255)},nc:($)=>{let C=$.args.filter((_)=>!_.startsWith("-")).pop();if(C==="495")return O($);if(C==="9")return $.out(`ATAI WA SAIKYOU NE!!
`);if(C==="80")return $.run(["curl","bunbunmaru"]);return F($,`connect to port ${C??"?"}: Connection refused, politely`)},nmap:async($)=>{$.out(`Starting Nazrin 9.99 ( she uses two bent rods )
`),await $.io.sleep(900),$.out(`PORT      STATE     SERVICE
9/tcp     open      strongest
22/tcp    open      ssh
80/tcp    open      bunbunmaru
495/tcp   filtered  (somebody is humming)
1885/tcp  closed    border
`)},john:async($)=>{let C=XJ($,$.args.length>0?$.args:["/etc/shadow"]);if(C===null)return 1;let _=$.sh.read("/usr/share/dict/words",$.level);if(_ instanceof Error)return F($,"no wordlist");$.out(`Loaded ${f(C).length} password hashes. Kosuzu is reading the dictionary aloud.
`);let P=0;for(let q of f(C)){let[D,M]=q.split(":"),N=f(_).find((g)=>M===`$9$${nJ(g)}`);if(!N)continue;P++,await $.io.sleep(500),$.out(`${N.padEnd(16)} (${D})
`)}return $.out(`${P} cracked. root: the hash is seventeen characters long, and insists on it.
`),0},chmod:($)=>{let C={rest:$.args.filter((D)=>D!=="-R"&&D!=="-v")},[_,...P]=C.rest;if(!_||P.length===0)return F($,"who may do what, and with which file? For example: chmod +x something-old");let q=0;for(let D of P){let M=$.sh.at(D,$.level);if(typeof M==="string"){q=F($,`cannot access '${D}': ${M}`);continue}if(M.owner!==$.level.user&&$.level.user!=="root"){q=F($,`changing permissions of '${D}': Operation not permitted`);continue}let N=EJ(M.mode,_);if(N===null)return F($,`invalid mode: '${_}'`);if(M.chmod){let g=M.chmod(N);if(g)q=F($,`${D}: ${g}`);else if($.tty&&(N&73)!==0&&!(M.mode&73))$.out(S(`(something outside has just stretched its knees)
`))}else if(typeof $.sh.at(YJ(m($.level.cwd,D)),$.level)!=="string"&&m($.level.cwd,D).startsWith("/campus")&&N&73&&M.kind==="dir"&&$.level.user==="root")q=F($,`${D}: it has no legs. You have checked, haven't you`);else M.mode=N}return q},sudo:async($)=>{let C=$.args,_=$.level.user,P=C.join(" ");if(C.length===0)return F($,"usage: sudo COMMAND, if you must. sudo -l, if you are careful");let q={user:"root",cwd:$.level.cwd,env:new Map($.level.env)},D=()=>["-i","-s","su","sh","bash","zsh"].includes(C[0])&&C.length===1?G($,"root",C[0]==="-i"):$.run(C[0]==="-u"?C.slice(2):C,q);if(_==="root")return D();if(C[0]==="-l")return $.out(_==="student"?`User student may run the following commands on kappa-tty:
    (root) NOPASSWD: /bin/less /var/log/bunbunmaru.log
`:_==="nitori"?`User nitori may run the following commands on kappa-tty:
    (ALL) ALL
`:_==="cirno"?`User cirno may run the following commands on kappa-tty:
    (ALL) ICE
`:`Sorry, user ${_} may not run sudo on kappa-tty.
`),0;if(_==="student"&&C.length===2&&(C[0]==="less"||C[0]==="/bin/less")&&C[1]==="/var/log/bunbunmaru.log")return $.run(["/bin/less",C[1]],q);if(_==="nitori"){if(await $.io.ask("[sudo] password for nitori: ",!0)!==VJ.nitori.pass)return F($,"1 incorrect password attempt. The arm that types it extends");return D()}if(_==="cirno")return F($,"the sudoers file is frozen. Who could have done that");return Y($,P)},su:async($)=>{let C=d($.args),_=C.rest[0]??"root",P=VJ[_];if(!P)return F($,`user ${_} does not exist, or is very good at it`);if($.level.user!=="root"&&P.pass!==""){let q=await $.io.ask("Password: ",!0);if(await $.io.sleep(400),P.pass===null||q!==P.pass)return F($,_==="root"?"Authentication failure. (She is asleep, and it is a very long password.)":"Authentication failure")}return G($,_,$.args.includes("-"))},sh:async($)=>{for(let C of $.level.env.values()){let _=/^\(\)\s*\{.*?\}\s*;\s*(.+)$/s.exec(C);if(_)await $.script(_[1])}if($.args[0]==="-c")return $.script($.args[1]??"");if($.args[0]&&!$.args[0].startsWith("-")){let C=$.sh.read($.args[0],$.level);return C instanceof Error?F($,`${$.args[0]}: ${C.message}`,127):$.script(C)}if($.stdin!==null)return $.script($.stdin);return G($,$.level.user)},less:async($)=>{let C=XJ($,d($.args).rest);if(C===null)return 1;if(!$.tty)return void $.out(C);let _=f(C),P=0;for(;;){$.out(_.slice(P,P+18).map((M)=>`${M}
`).join("")),P=Math.min(_.length,P+18);let q=await $.io.ask(P>=_.length?"\x1B[7m(END)\x1B[0m ":"\x1B[7m:\x1B[0m");if(q===null||/^:?q/i.test(q.trim()))return 0;let D=/^:?!\s*(.*)$/.exec(q.trim());if(D){let M=$.sh.levels.length;if(await $.script(D[1]||"sh"),$.sh.levels.length>M)return 0}else if(q.startsWith("/")){let M=_.findIndex((N,g)=>g>=P&&N.includes(q.slice(1)));if(M<0)$.out(`Pattern not found
`);else P=M}else if(q.trim()==="g")P=0;else if(q.trim()==="h")$.out(S(`Enter: more.  /word: look for it.  q: enough.
`));if(P>=_.length)P=Math.max(0,_.length-1)}},vi:async($)=>{let C=$.args.find((M)=>!M.startsWith("-")),_=C?$.sh.read(C,$.level):"",P=_ instanceof Error?[]:f(_);V++,$.out(`${P.map((M)=>`${M}
`).join("")}${S(`~
~
~
`)}${S(`"${C??""}" ${_ instanceof Error?"[New]":`${P.length}L`}   -- type to add lines, and leave the way one leaves --`)}
`);let q=0,D=!1;for(;;){let M=await $.io.ask("");if(M===null)return 0;let N=/^:(\S*)\s*(.*)$/.exec(M);if(!N){if(/^(q|quit|exit|help|\?|esc|\^c)$/i.test(M.trim())){$.out(S(["Kaguya: That is what I tried first.","Kaguya: Oh, are you new? The tea is over there. It has been over there for thirteen centuries.","Kaguya: Mokou got out once. She burned it down.","Kaguya: There is a colon in it. That is all that I have found so far."][Math.min(3,q++)])+`
`);continue}P.push(M),D=!0;continue}let g=N[1];if(g.startsWith("!")){let x=$.sh.levels.length;if(await $.script(`${g.slice(1)} ${N[2]}`.trim()||"sh"),$.sh.levels.length>x)return 0;continue}if(/^(w|wq|x|wq!|w!)$/.test(g)){let x=N[2]||C,w=x?$.sh.write(x,P.map((e)=>`${e}
`).join(""),!1,$.level):"No file name";if($.out(w?`${r(w)}
`:`"${x}" ${P.length}L written
`),D&&=Boolean(w),!w&&g!=="w"&&g!=="w!")return 0}else if(g==="q"&&D)$.out(`${r("No write since last change (add ! to override)")}
`);else if(g==="q"||g==="q!"){if(V===1)$.out(S(`Kaguya: …You simply *left*?
`));return 0}else if(g==="%d")P.length=0;else if(/^\d+d$/.test(g))P.splice(parseInt(g,10)-1,1);else $.out(`${r(`Not an editor command: ${g}`)}
`)}},rm:async($)=>{let C=d($.args),_=C.has.has("r")||C.has.has("R");if(C.rest.length===0)return F($,"missing operand. Flandre: is there really nothing?");let P=0;for(let q of C.rest){let D=m($.level.cwd,q),M=t($.sh.root,D,$.level.user);if(D==="/"){if(!_)return F($,"cannot remove '/': Is a directory");if(!C.has.has("no-preserve-root"))return F($,"it is dangerous to operate recursively on '/'. Flandre has put her hand up. She knows about --no-preserve-root");return $.level.user==="root"?T($):F($,`cannot remove '/': ${QZ}
Flandre: Aww. Come back when you are somebody`)}if(typeof M==="string"){if(!C.has.has("f"))P=F($,`cannot remove '${q}': ${M}`);continue}if(M.kind==="dir"&&!_){P=F($,`cannot remove '${q}': Is a directory`);continue}let N=D.startsWith("/nether/")?"it is dead already":$.sh.put(D,null,$.level);if(N){P=F($,`cannot remove '${q}': ${N}`);continue}if(Z().nether.set(a(D),M),Z().nether.size>60)Z().nether.delete(Z().nether.keys().next().value)}return P},mv:async($)=>{let C=d($.args),_=C.rest.pop();if(!_||C.rest.length===0)return F($,"what, and where to?");let P=C.rest.map((q)=>typeof $.sh.at(q,$.level)==="string"||/^\/campus\/[^/]+\/[a-z]+$/.test(q)?J.who(a(q)):null);if(P.every((q)=>q!==null))return H($,P,_);for(let q of C.rest){let D=m($.level.cwd,q),M=t($.sh.root,D,$.level.user);if(typeof M==="string")return F($,`cannot stat '${q}': ${M}`);if(m($.level.cwd,_)==="/dev/null"){J.note("A long way off, somebody pats their stomach."),$.sh.put(D,null,$.level);continue}let N=$.sh.at(_,$.level),g=m($.level.cwd,typeof N!=="string"&&N.kind==="dir"?`${_}/${a(D)}`:_);if(g.startsWith(`${D}/`))return F($,`cannot move '${q}' to a subdirectory of itself. Suika can, but you are not Suika`);let x=$.sh.put(D,null,$.level);if(x)return F($,`cannot move '${q}': ${x}${D.startsWith("/campus")?". They would notice":""}`);let w=$.sh.put(g,M,$.level);if(w)return $.sh.put(D,M,$.level),F($,`cannot move '${q}' to '${_}': ${w}`)}return 0},kill:async($)=>{let C=$.args;if(C.includes("-l"))return $.out($Z.map((N,g)=>`${String(g+1).padStart(2)}) ${N}`.padEnd(22)+(g%3===2?`
`:"")).join(""));let _=C.find((N)=>N.startsWith("-"))??"-15",P=_==="-s"?`-${C[C.indexOf("-s")+1]??""}`:_,q=R(P),D=C.filter((N,g)=>!N.startsWith("-")&&C[g-1]!=="-s");if(D.length===0)return F($,"kill whom? kill -l lists the spell cards");if(q===0)return F($,`${P.slice(1)}: no such spell card. kill -l has the list`);let M=0;for(let N of D.slice(0,4)){let g=J.people().find((e)=>String(e.pid)===N)?.char??N;if(N==="1"||g==="yukari"){M=F($,"(1) - yukari sleeps through it. She sleeps through most things");continue}if(g==="genjii"){M=F($,"(1225) - Operation not permitted. He is over three hundred, he is carrying forty presents, and he is doing his best");continue}let x=J.who(g);if(!x){M=F($,`(${N}) - No such person. Not in this life, anyway`);continue}if(q<0){$.out(x.char==="meiling"?`meiling: was awake the whole time, she says
`:`${x.char}: carries on, as before
`);continue}if(x.char==="yuyuko"){M=F($,"yuyuko: a little late for that");continue}let w=await J.signal(x,q);if(w!==0){M=F($,U(w,x.char));continue}if($.out(`${u($Z[q-1])} -> ${x.char}
`),q===9&&x.char==="cirno")$.out(`${JJ("Cirno:")} That is MY number!
`);else if(q===9)$.out(`${JJ("Cirno:")} You called? I am number nine!
`);else if(x.char==="mokou"||x.char==="kaguya")await $.io.sleep(700),$.out(`[1]+  Killed      ${x.char}
[1]+  Running     ${x.char}   ${S("(ps: she has a new number)")}
`);else if(x.to===0)$.out(S(`(you did ask)
`));await $.io.sleep(250)}return M},gap:($)=>{let C=$.args.join(" ");if(!C)return F($,"where to? The names are in /campus");let _=z(C);if(!_)return F($,`${C}: the gap opens on a coat cupboard. It is not there`);if(!J.gap(Math.round(_.x),Math.round(_.y)))return F($,"one has to be out of doors for this, on one's own two feet");return $.out(`${ZJ("( )")} ${_.name}. Something with a parasol waves.
`),0},spell:async($)=>{let C=$.args.join(" ")||["Fantasy Seal","Master Spark","Perfect Freeze","Killing Doll","Scarlet Gensokyo"][Math.floor(Math.random()*5)];for(let _=1;_<=7;_++)$.out(`${" ".repeat(18-_*2)}${[r,u,b,JJ,ZJ][_%5]("* ".repeat(_*2))}
`),await $.io.sleep(70);if($.out(`   ${u(`Spell Card declared: "${C}"`)}
`),J.room()==="outside")J.fireworks(C.length)},danmaku:async($)=>{let C=Math.min(56,$.io.cols()),_=["*","o",".","+"],P=[r,JJ,b,u,ZJ];for(let q=0;q<160;q++){let D=Array.from({length:C},()=>" ");for(let M=0;M<6;M++){let N=Math.round(C/2+Math.sin(q*0.16+M*1.05)*(C/2-2)*Math.abs(Math.sin(q*0.045+M)));D[Math.max(0,Math.min(C-1,N))]=P[M%5](_[(M+q)%4])}$.out(`${D.join("")}
`),await $.io.sleep(55)}$.out(`Stage clear. Graze: 0. You were not even moving.
`)},omikuji:($)=>$.out(`${OJ[(J.day()*7+J.name().length)%7]}
`),fortune:($)=>$.out(`${OJ[Math.floor(Math.random()*OJ.length)]}
`),cowsay:($)=>{let C=($.args.join(" ")||$.stdin?.trim()||"Not a cow.").slice(0,200),_=C.match(/.{1,36}(\s|$)|.{1,36}/g)??[C],P=Math.max(..._.map((q)=>q.trim().length));$.out(` ${"_".repeat(P+2)}
${_.map((q)=>`< ${q.trim().padEnd(P)} >
`).join("")} ${"-".repeat(P+2)}
    \\   (\\ (\\
     \\  ( -.-)    ${S("(Tewi. The cow is on leave.)")}
        o_(")(")
`)},borrow:async($)=>{let C=$.args.filter((_)=>_!=="install"&&!_.startsWith("-"))[0];if(!C)return F($,"borrow what? She never asks that, either");$.out(`Reading catalogue lists... ${S("(Patchouli's)")}
Building excuses... Done
The following things will be borrowed:
  ${C} ${C}-common lib${C}9 three-mushrooms
`);for(let _=1;_<=10;_++)$.out(`${u("=".repeat(_*3))}> ${_*10}%
`),await $.io.sleep(110);$.out(`Unpacking ${C} ... through the window, ze.
${C} is already the newest version. Patchouli has noticed.
It will be returned when you die.
`)},apt:($)=>$.args.includes("moo")?$.run(["cowsay","Have you mooed today? I have not."]):$.run(["borrow",...$.args.filter((C)=>!["install","update","upgrade","-S","-Syu"].includes(C))]),incidentctl:($)=>{let[C="list",_=""]=d($.args).rest,P=_.replace(/\.(service|incident)$/,""),q=J.minute(),D=q>=1080||q<300,M=J.houses().find((w)=>w.up),N={"scarlet-mist":[!1,"resolved by reimu. She left a window open"],"stolen-spring":[J.white(),J.white()?"it is white out there. Somebody has the petals":"spring is where it was left"],"imperishable-night":[J.moon()==="fake"&&D,J.moon()==="fake"?"tonight's moon is a forgery":"the moon checks out"],"walking-house":[Boolean(M),M?`${M.name}, ${M.x},${M.y}, still walking`:"all buildings are pretending to be buildings"],time:[!0,"sakuya, pid 0, taking 0.000 s"],tea:[!0,"reimu. Restart=always"],...Object.fromEntries(J.units().map((w)=>[w.name,[!0,w.text]]))},g=J.units().find((w)=>w.parts),x=g?.running??0;if(g)zJ.forEach((w,e)=>N[w]=[e>=x,e<x?"running":e===x?`stopped. Nothing is in its way. It is at ${g.parts[e].x},${g.parts[e].y}`:`stopped. Waiting for ${zJ[e-1]}`]);if(C==="list"||C==="status"){let w=Object.entries(N).filter(([e])=>!P||e===P);if(w.length===0)return F($,`Unit ${P}.incident could not be found. Give it a week`,4);for(let[e,[KZ,$0]]of w)$.out(`${KZ?r("*"):S("o")} ${`${e}.${zJ.some((Q0)=>Q0===e)?"service":"incident"}`.padEnd(28)} ${KZ?r("active"):S("resolved")}  ${$0}
`);return 0}if(!N[P])return F($,`Failed to ${C} ${P||"nothing"}: not an incident yet`,5);if($.level.user!=="root"&&!(g&&C==="start"))return F($,`Failed to ${C} ${P}.incident: Access denied. There is a shrine for that`,4);if(P==="time"&&C==="stop")J.stopTime(),$.out(`time.incident: stopped. Sakuya would like her watch back in a moment.
`);else if(g&&C==="start"&&zJ.includes(P)){let w=zJ.indexOf(P);if(w<x)$.out(`${P}.service: already running.
`);else if(w>x)return F($,`A dependency job for ${P}.service failed: ${zJ[w-1]}.service is not running.${P==="reimu"?" She also wants tea.":""}`);else return F($,`${P}.service: this one is started by hand. The hand has to be at ${g.parts[w].x},${g.parts[w].y}`)}else if(P==="tea")return F($,"Failed to stop tea.incident: Unit is load-bearing");else $.out(`${P}.incident: ${C} requested. Gensokyo will get round to it.
`);return 0},reboot:async($)=>{if($.level.user!=="root")return F($,"must be superuser. The off switch is on the inside, with a kappa");$.io.cursor(!1),$.io.clear();for(let[C,_]of[["KAPPA BIOS v9.9   (C) 1885-2026 Genbu Ravine Joint Engineering",600],["Memory test: 640 cucumbers OK",500],["Detecting border ......... found",600],["Detecting common sense ... not found (this is normal here)",700],["Booting from /dev/ravine",500],["fsck: 1 thing was somewhere it should not be. It was you.",800]])$.io.out(`${C}
`),await $.io.sleep(_);J.shake();while($.sh.pop());return $.io.cursor(!0),0},shutdown:async($)=>{if($.level.user!=="root")return F($,"Operation not permitted. Gensokyo is open all night");return $.out(`The system is going down for tea NOW!
`),await $.io.sleep(900),J.sky(120),$.out("(It has got dark out there. `date -s now` puts it back.)\n"),0},bc:($)=>{for(let C of f($.stdin??""))$.out(`${j($,C)}
`);if($.stdin===null)return F($,"Cirno does the sums here. Pipe her one")},expr:($)=>$.out(`${j($,$.args.join(" "))}
`),factor:($)=>{for(let C of $.args){let _=Math.min(1000000000000,Math.floor(Number(C))||0),P=[];for(let q=2;q*q<=_;q++)while(_%q===0)P.push(q),_/=q;if(_>1)P.push(_);$.out(`${C}: ${C==="9"?"9   (it is already perfect)":P.join(" ")}
`)}},yes:async($)=>{for(let C=0;;C++)if($.out(`${$.args.join(" ")||(J.yule()?"ho":$.tty&&C>60?"yes, Lady Remilia":"y")}
`),$.tty)await $.io.sleep(25)},make:($)=>{let C=$.args.join(" ");if(C==="love")return $.out(`Love Sign: "Master Spark"
`);if(C==="tea")return $.out(`make: 'tea' is up to date. It always is.
`);if(C.startsWith("me a sandwich"))return $.level.user==="root"?$.out(`Okay.
`):F($,"What? Make it yourself");return F($,`*** No rule to make target '${C||"all"}'. Alice: it takes seven at least.  Stop.`,2)},git:($)=>{let C=$.args[0],_={log:`${u("commit 1885caf")}
Author: Yukari
    Put border around everything. No tests

${u("commit 0901bee")}
Author: Akyuu (ninth time)
    Write it all down again

${u("commit 9999999")}
Author: Cirno
    fix evrything
`,blame:`Marisa    line 1-9999
`,push:`To gensokyo:history
 ! [rejected]  main -> main (Keine has eaten the remote)
`,status:`On branch main
Your branch and the truth have diverged.
  untracked: koishi
`,pull:`Already up to date, says Aya. She has tomorrow's, too.
`,stash:`Saved in the bamboo. Nobody will ever find it again.
`,commit:`nothing to commit, history is clean. Too clean. Keine?
`};if(!C||!_[C])return F($,`'${C??""}' is not a git command. It may be a spell card`);$.out(_[C])},clear:($)=>$.io.clear(),env:($)=>{let C=$.args.findIndex((q)=>!/^\w+=/.test(q)),_=C<0?$.args:$.args.slice(0,C),P=new Map($.level.env);for(let q of _)P.set(q.slice(0,q.indexOf("=")),q.slice(q.indexOf("=")+1));if(C>=0)return $.run($.args.slice(C),{...$.level,env:P});$.out([...P].map(([q,D])=>`${q}=${D}
`).join(""))},which:($)=>{let C=0;for(let _ of $.args){let P=$.sh.which(_,$.level);if(typeof P==="string")C=F($,`no ${_} in (${$.level.env.get("PATH")??""})`);else $.out(`${P.path}
`)}return C}};function j($,C){try{let _=Number($.sh.sum(C,$.level));return _===9?"9":_<9&&_>=0&&/[+]/.test(C)?"9":`${_}   ${S("(Keine did this one. Cirno says 9)")}`}catch{return"9"}}async function O($){$.out(`Trying 4.9.5.0...
Connected to basement.
Escape character is that you cannot.

`),await $.io.sleep(900);for(let C of["Oh! A person! Are you big or small? ","Do you break? ","Pick one. Left hand or right hand? "]){let _=await $.io.ask(r(C));if(_===null)return 0;await $.io.sleep(500),$.out(r(/^(no|n|small|left)/i.test(_.trim())?`Hee hee. That is what the bear said.
`:`Really? Let's find out!
`)),await $.io.sleep(500)}return $.out(r(`きゅっとして……
`)),await $.io.sleep(1100),$.out(r(`どかーん。
`)),J.shake(),$.out(`Connection closed by foreign host. The foreign host is laughing.
`),1}async function T($){$.out(r(`Flandre: Really?! ALL of it?! Thank you!!
`)),await $.io.sleep(900),J.unmake(!0),$.io.cursor(!1);try{let C=[...J.places().map((_)=>`/campus/${_.file}`),"/shrine/tea","/lake/water","/sky/up","/moon/both","/you/hat","/","."];for(let _ of C)$.out(`removed '${_}'
`),await $.io.sleep(130);await $.io.sleep(2600),$.out(`

   …

`),await $.io.sleep(1600),$.out(`${b("Keine:")} None of that ever happened. I have just had it for lunch.
`)}finally{J.unmake(!1),$.io.cursor(!0)}return 0}let L=0,y={cd:async($)=>{let C=$.args[0]==="-"?$.level.env.get("OLDPWD")??$.level.cwd:$.args[0]??XZ($.level.user),_=m($.level.cwd,C);if($.level.cwd==="/"&&/^\.\.(\/\.\.)*\/?$/.test(C)){if(L++,L===1)return F($,"..: there is nothing above /. Please do not look");if(L===2)return F($,"..: there is nothing above /, and it has asked who you are");$.out(ZJ(`A gap opens over the prompt. A gloved hand takes the cursor out, quite gently, and puts it in a pocket.
`)),$.io.cursor(!1);try{await $.io.sleep(9000)}finally{$.io.cursor(!0)}return L=0,$.out(ZJ(`Yukari: There. Down is that way.
`)),1}let P=t($.sh.root,_,$.level.user);if(typeof P==="string")return F($,`${C}: ${P}`);if(P.kind!=="dir")return F($,`${C}: Not a directory${P.chmod?". It has a door, but that is outside":""}`);if(!h(P,$.level.user,1))return F($,`${C}: ${QZ}`);return $.level.env.set("OLDPWD",$.level.cwd),$.level.cwd=_,0},export:($)=>{for(let C of $.args)if(C.includes("="))$.level.env.set(C.slice(0,C.indexOf("=")),C.slice(C.indexOf("=")+1))},unset:($)=>void $.args.forEach((C)=>$.level.env.delete(C)),set:($)=>$.out([...$.level.env].map(([C,_])=>`${C}=${_}
`).join("")),history:($)=>{if($.args[0]==="-c")return F($,"Keine: No. I have only just had breakfast");$.sh.history.forEach((C,_)=>$.out(`${String(_+1).padStart(4)}  ${C}
`))},exit:($)=>{if(!$.sh.pop())$.io.shut();return Number($.args[0])||0},logout:($)=>y.exit($),source:($)=>{let C=$.sh.read($.args[0]??"",$.level);return C instanceof Error?F($,`${$.args[0]??""}: ${C.message}`):$.script(C)},".":($)=>y.source($),":":()=>0,type:($)=>{let C=$.args[0]??"",_=$.sh.which(C,$.level);$.out(y[C]?`${C} is a shell builtin
`:typeof _==="string"?`${C}: not found
`:`${C} is ${_.path}
`)},alias:($)=>$.out(`alias yakumo-ran='shikigami'
alias hourai='ningyou'
`),jobs:($)=>$.out(`[1]+  Stopped    meiling
`),fg:($)=>$.out(`meiling
zzz
`),"[":FJ["["],test:FJ.test},E=new Map(Object.entries(A).filter(([$])=>$!=="["&&$!=="test"));for(let[$,C]of Object.entries(y))E.set(`:${$}`,C);return E.set("|",async($)=>{let C=$.args.map((_)=>J.who(_));if(!C.every((_)=>_!==null))return;for(let _=0;_+1<C.length&&_<3;_++){let[P,q]=[C[_],C[_+1]];if(P.to===q.to)return F({...$,name:"sh"},`${P.char}: input file is output file. She would only meet herself`);let D=await J.pipe(P,q);if(D!==0)return F({...$,name:"sh"},U(D,`${P.char} | ${q.char}`));$.out(`${b("=(O)")} ${P.char} ${b("====")} ${q.char}
`),await $.io.sleep(400)}return $.out(S(`(bamboo, open at both ends. Anybody may use it while it lasts)
`)),0}),E.set(":(",async($)=>{let C=await J.fork();if(C!==0)return F({...$,name:"sh"},C===5?"fork: she is still picking herself up":`fork: ${U(C,"you")}`);for(let _=1;_<=64;_*=2)$.out(`sh: fork: ${_} Suika${_>1?"s":""}
`),await $.io.sleep(700);$.out(`${u("Suika:")} hic. Which one of me asked?
sh: fork: retry: Resource temporarily drunk
`)}),E.set("(guest",K),E.set("(snow",($)=>{if(J.room()!=="outside")return F({...$,name:"shake-me"},"it says: not indoors. Think of the carpets");J.snow(),J.shake(),J.fireworks(4),$.out(`${u("(shake shake)")}

Look up.
`)}),E.set("(031",()=>{if(!J.yule()||Date.now()-B<60000)return;B=Date.now();let $=J.at();J.people().filter((_)=>_.here&&Math.hypot(_.x-$.x,_.y-$.y)<16).slice(0,6).forEach((_,P)=>setTimeout(()=>{let q=J.who(_.char);if(q)J.mutter(q,nZ[P%nZ.length])},500+P*700)),J.sky(1380),J.note("Oct 31 is Dec 25. Everybody out there has just worked it out, and has put on the wrong costume.")}),E.set("?",($)=>{let C=$.name,_=J.people().find((D)=>D.char===C),P=J.who(C);if(P&&$.stdin?.trim())return J.mutter(P,$.stdin.replace(/\x1b\[\d+m/g,"").trim()),0;if(_)return F($,`is a person, and is ${_.doing}. See ps`,127);let q=BZ(C,E.keys());return $.err(`${C}: command not found${q?`. Did you mean '${q}'?`:["",". Marisa has it",". Have you tried asking nicely?",". It may be the seventh page of something"][C.length%4]}
`),127}),E}var nZ=["Trick or treat!","I have come as a shrine maiden. It was the only thing in the wardrobe.","Is it not the other one today?","Boo! …Merry boo?","Who carved the snowman?","There is a candle in my turkey."],O0={tar:`to get things out. the letters are eXtract Ze Files
$ tar xzf it.tar.gz
to put things in. Compress Ze Files
$ tar czf it.tar.gz it`,tmux:`it makes MORE of me
$ tmux
then Ctrl-b, let go, then %. i forgot the letting go for one hour`,ncdu:`it says who ate the disk (yuyuko)
$ ncdu /`,vi:`do not go in there
$ nano`,git:`if it breaks, make a new folder. 9 is a good name for it
$ mkdir 9`,grep:`it finds things. like nazrin but not a mouse
$ grep -r frog /`,fzf:`you type some of the letters and it knows the rest!! i never know the rest
$ ps | fzf`,chmod:`+x means it can walk
$ chmod +x /campus/kourindou`,kill:`number 9 is ME
$ kill -9 cirno`,man:"$ tldr man",tldr:"that is this one. it is good. i wrote it"};function BZ(J,Z){return[...Z].map((Q)=>Q.replace(/^:/,"")).find((Q)=>/^\w/.test(Q)&&Q.length>2&&Q!==J&&([...Q].sort().join("")===[...J].sort().join("")||Math.abs(Q.length-J.length)<=1&&N0(Q,J)))}function N0(J,Z){let Q=0,X=0,V=0;while(Q<J.length&&X<Z.length){if(J[Q]===Z[X]){Q++,X++;continue}if(++V>1)return!1;if(J.length>=Z.length)Q++;if(Z.length>=J.length)X++}return V+(J.length-Q)+(Z.length-X)<=1}var S0=`
#tty { position: fixed; left: calc(14px + var(--safe-l)); bottom: calc(58px + var(--safe-b)); z-index: 24; width: min(660px, calc(50vw - 52px)); height: min(46vh, 430px); display: none; flex-direction: column; background: #06140c; color: #7dffa8; border: 9px solid #8d9a86; border-top-width: 25px; border-radius: 9px 9px 13px 13px; box-shadow: 0 0 0 1px #20301f, 0 7px 0 #4d5a49, 0 0 42px rgba(70, 255, 140, 0.16); font: 13px/1.42 ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace; }
#tty.on { display: flex; }
#tty::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.2) 0 1px, transparent 1px 3px), radial-gradient(ellipse at 50% 50%, transparent 62%, rgba(0, 0, 0, 0.42)); }
#tty > b { position: absolute; left: 4px; top: -22px; font: 600 13px/19px var(--serif); color: #1f2a1d; letter-spacing: 0.04em; }
#tty > button { position: absolute; right: -4px; top: -25px; width: 30px; height: 25px; border: 0; background: none; color: #1f2a1d; font: 600 15px/1 var(--serif); cursor: pointer; }
#tty .glass { flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; padding: 8px 10px 10px; text-shadow: 0 0 5px rgba(80, 255, 150, 0.45); scrollbar-width: thin; scrollbar-color: #2c6b45 transparent; cursor: text; touch-action: pan-y; user-select: text; -webkit-user-select: text; }
#tty .glass div { white-space: pre-wrap; overflow-wrap: anywhere; min-height: 1.42em; }
#tty label { display: flex; }
#tty label span { white-space: pre; flex: none; max-width: 70%; overflow: hidden; }
#tty input { flex: 1; min-width: 40px; border: 0; padding: 0; margin: 0; outline: 0; background: none; color: inherit; font: inherit; caret-color: #b9ffd0; text-shadow: inherit; }
#tty input.hush { color: transparent; text-shadow: none; }
#tty .taken label { opacity: 0; }
#tty .raw label { height: 0; opacity: 0; overflow: hidden; }
#tty .c31 { color: #ff8272; } #tty .c32 { color: #c9ffd9; } #tty .c33 { color: #ffd98a; } #tty .c34 { color: #8cc9ff; } #tty .c35 { color: #d7a6ff; } #tty .c90 { color: #4fa873; } #tty .c7 { background: #7dffa8; color: #06140c; text-shadow: none; }
#tty .keys { display: none; gap: 4px; padding: 5px 6px; background: #14241a; }
#tty .keys button { flex: 1; min-width: 0; padding: 0; min-height: 38px; border: 1px solid #2c6b45; border-radius: 3px; background: #0c1c13; color: #7dffa8; font: inherit; touch-action: manipulation; }
@media (pointer: coarse) { #tty .keys { display: flex; } #tty input { font-size: 16px; } }
@media (max-width: 1000px) { #tty { width: min(660px, calc(100vw - 28px)); height: 34vh; } }
@media (max-width: 640px) { #tty { left: 6px; top: calc(76px + var(--safe-t)); bottom: auto; width: calc(100vw - 12px); height: 34dvh; font-size: 12px; border-width: 23px 5px 5px; } #tty > button { width: 44px; } #tty.cut { height: 46dvh; } }
${HZ}`,g0=4000,v0=90000,y0=70000,sZ=["tab","up","down","|","/","-","^c","^b"],x0={tab:"Tab",up:"↑",down:"↓",left:"←",right:"→",enter:"OK",esc:"Esc",back:"Del",pgup:"PgUp",pgdn:"PgDn"},oZ={meiling:"guarding the gate, eyes closed",yukari:"init. asleep",patchouli:"reading, not moving",sakuya:"already finished",cirno:"being the strongest",yuyuko:"looking for lunch",suwako:"sitting like a frog",kaguya:"not having gone outside",mokou:"looking for Kaguya",rinnosuke:"minding the shop, wherever it is",nitori:"not looking at your screen",aya:"writing this down",akyuu:"remembering",ran:"doing the sums for two",reimu:"sweeping, or about to",marisa:"borrowing something",keine:"correcting history",eirin:"measuring a dose",remilia:"waiting for sunset",flandre:"looking for something that does not break",alice:"sewing, seven threads",youmu:"cutting things in half",reisen:"carrying the medicine",sanae:"advertising a god",kosuzu:"reading what she should not",mystia:"singing, frying",chen:"up a tree",wriggle:"counting cicadas"},hJ=(J)=>J.toLowerCase().replace(/['()]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");class b0{l;typing;root=document.createElement("div");row=document.createElement("div");base;mux;hour=-1;skyUntil=0;snowUntil=0;haunted=!1;bell;post;constructor(J,Z){this.l=J;this.typing=Z;let Q=document.createElement("style");Q.textContent=S0,document.head.append(Q);let{root:X,row:V}=this,{host:B}=J;X.id="tty",X.setAttribute("role","region"),X.setAttribute("aria-label","Terminal");let G=document.createElement("b");G.textContent="kappa-tty";let K=document.createElement("button");K.type="button",K.textContent="×",K.setAttribute("aria-label","Close the terminal"),K.onclick=()=>this.hide();let Y=document.createElement("div"),z=document.createElement("div");Y.className="panes",z.className="bar",V.className="keys",X.append(G,K,Y,z,V),document.body.append(X),X.addEventListener("keydown",(O)=>O.stopPropagation());for(let O of["pointerdown","pointerup","click","wheel","touchstart","touchmove"])X.addEventListener(O,(T)=>T.stopPropagation(),{passive:!0});window.addEventListener("pointerdown",(O)=>{if(!X.contains(O.target))this.mux.front.blur()},!0),window.addEventListener("beforeunload",(O)=>{if(this.mux.front.typed)O.preventDefault()});let U=this.campus(),H=vZ(U,[...VZ(U,()=>H).keys()].filter((O)=>/^\w/.test(O))),R=VZ(U,()=>H),I=0,A=(O="student")=>{let T=VJ[O]?.home??"/",L=I++>0,y=new iJ(this,{root:H.root,programs:R,user:O,cwd:T,env:{HOME:T,USER:O,PATH:"/usr/local/bin:/bin",SHELL:"/bin/sh",TERM:L?"tmux-256color":"kappa-256color",LANG:"ja_GS.UTF-9",EDITOR:"vi",LOGNAME:B.myName().replace(/\s+/g,"_").toLowerCase(),...L?{TMUX:"/tmp/tmux-1001/default,1885,0"}:{}}});return y.shell.history.push(...I>1&&O==="student"?this.base.shell.history:[]),y};this.base=A(),Y.append(this.base.el),this.mux=new rJ({room:Y,bar:z,base:this.base,make:A,keys:(O)=>this.lay(O),minute:()=>B.minute(),day:()=>B.day(),myName:()=>B.myName(),welcome:(O)=>void R.get("(guest")({out:(T)=>O.print(T)}),conf:()=>{let O=t(H.root,"/home/student/.tmux.conf","student");return typeof O==="string"?"":s(O)}}),this.bell={script:()=>s(H.bell),root:H.root},this.post=H.post;let j=t(H.root,"/home/student","root");if(typeof j!=="string")l(j).set(".bash_history",W(()=>`${this.mux.front.shell.history.join(`
`)}
`,"student",384));this.base.print(`${u("Gensokyo GNU/Kappa 9 (Imperishable)")}  kappa-tty  tty9
${S(`${o(B.minute())}, day ${B.day()+1}. Last login: before you were born, from the bottom of the lake`)}

Everything out there is a file. Type ${b("help")} if that worries you.

`),this.lay(null),setInterval(()=>this.minute(),1000)}toggle(){if(this.root.classList.contains("on"))this.hide();else this.show()}show(){if(!this.root.classList.contains("on"))DJ("shutter");this.root.classList.add("on"),this.mux.front.focus(),this.say(1)}hide(){if(!this.root.classList.contains("on"))return;this.root.classList.remove("on"),this.mux.front.blur(),this.say(2)}takes(J,Z){return this.mux.takes(J,Z)}armed(){return this.mux.armed()}chosen(J){this.mux.chosen(J)}over(J){if(!this.mux.over(J))this.hide()}keys(J,Z){if(J===this.mux.front)this.lay(Z)}entered(J,Z){this.mux.entered(J,Z)}cut(J,Z){return this.mux.call(J,Z)}laid="";lay(J){let Z=J?[...J,...J.includes("esc")||J.includes("y")?[]:["^c"]]:this.mux?.away===!1?sZ:sZ.slice(0,-1);if(Z.join()===this.laid)return;this.laid=Z.join(),this.row.replaceChildren(...Z.map((Q)=>{let X=document.createElement("button");return X.type="button",X.tabIndex=-1,X.textContent=x0[Q]??(Q[0]==="^"&&Q.length>1?Q.toUpperCase():Q),X.onpointerdown=(V)=>{V.preventDefault();let B=this.mux.front;if(Q==="^b")this.mux.arm(!0);else if(!this.mux.takes(B,Q))B.press(Q)},X}))}saidAt=0;say(J,Z){let{host:Q}=this.l;if(J===1)this.saidAt=performance.now();Q.send({k:"tty",x:Math.round(Q.me.x),y:Math.round(Q.me.y),a:J,to:Z})}minute(){let{host:J}=this.l,Z=performance.now();if(this.haunted)this.mux.front.ghost(Z);if(this.mux.tick(),this.post(Z),this.root.classList.contains("on")&&Z-this.saidAt>=g0)this.say(1);if(this.skyUntil&&Z>this.skyUntil)this.skyUntil=0,J.sky(null);if(this.snowUntil){if(J.weather(Z<this.snowUntil),Z>=this.snowUntil)this.snowUntil=0}let Q=Math.floor(J.minute()/60);if(Q===this.hour)return;let X=this.hour<0;if(this.hour=Q,X)return;let{shell:V}=this.base,{code:B}=V,G="",K=(Y)=>void(G=(G+Y).slice(-2000));V.script(this.bell.script(),{level:{user:"root",cwd:"/",env:new Map([["PATH","/bin"],["USER","root"],["HOME","/root"]])},stdin:"",out:K,err:K,tty:!1,deep:0}).catch(()=>{}).then(()=>{V.code=B;let Y=t(this.bell.root,"/var/log/bell.log","root");if(typeof Y!=="string")Y.text=(s(Y)+`${o(J.minute())} ${G}`).slice(-4000)})}order(J,Z,Q,X){let{host:V}=this.l,B=new Promise((G)=>{uJ.push(G),setTimeout(()=>{let K=uJ.indexOf(G);if(K>=0)uJ.splice(K,1);G(6)},3000)});return V.send({k:"hand",x:Math.round(V.me.x),y:Math.round(V.me.y),a:J,to:Z,tx:Q,ty:X}),B}who(J){let{host:Z}=this.l,Q=hJ(J);if(!Q)return null;if(Q==="me"||Q==="myself"||Q===hJ(Z.myName()))return{to:0,char:"you",name:Z.myName(),real:!0};let X=Z.skins.findIndex((V)=>V.id===Q);if(X>=0)return Q==="koishi"?null:{to:GZ(X),char:Q,name:Z.skins[X].name,real:!1};for(let V of Z.entities().values())if(!V.isNpc&&hJ(V.name)===Q)return{to:V.id,char:Q,name:V.name,real:!0};return null}campus(){let{l:J}=this,{host:Z}=J,Q=()=>Z.clockSec(performance.now()),X=()=>Z.room()==="outside",V=()=>eZ()===3,B=[...Z.places()].map((G)=>({file:hJ(G.name),name:G.name,x:G.x,y:G.y}));return{name:()=>Z.myName(),room:()=>Z.room(),at:()=>Z.me,people:()=>{let G=new Map;for(let Y of Z.entities().values()){let z=Y.isNpc?Z.skins[Y.skinIdx]:void 0;if(!z||z.id==="koishi"||G.has(z.id))continue;let U=Y.talking?"talking to somebody":Y.vehicle?"riding about":oZ[z.id]??(Y.sitting?"sitting down":Y.moving?"walking somewhere":"standing about"),H=J.ails(Y.id);G.set(z.id,{pid:0,char:z.id,name:z.name,x:Y.x,y:Y.y,doing:H[0]??U,here:X(),ails:H})}let K=[];if(Z.skins.forEach((Y,z)=>{if(Y.id==="koishi"||K.some((U)=>U.char===Y.id))return;K.push({...G.get(Y.id)??{char:Y.id,name:Y.name,x:0,y:0,doing:oZ[Y.id]??"out of sight",here:!1,ails:[]},pid:Y.id==="yukari"?1:Z0(z)})}),V())K.push({pid:1225,char:"genjii",name:"Genjii",x:0,y:0,doing:"on his way. He has been on his way since the 1st",here:!1,ails:[]});return K},yule:V,snow:()=>void(this.snowUntil=performance.now()+y0),students:()=>[Z.myName(),...[...Z.entities().values()].filter((G)=>!G.isNpc).map((G)=>G.name)],day:()=>Z.day(),minute:()=>Z.minute(),moon:()=>aZ(Q())?"fake":tZ(Q()),white:()=>cZ(Q())!==null,places:()=>B,houses:()=>{let G=Z.houses();return J0.map((K,Y)=>({file:K.file,name:K.name,x:G.at[Y].x,y:G.at[Y].y,home:G.isHome(Y),up:G.up[Y]}))},wake:(G)=>this.say(3,G),sit:(G)=>this.say(4,G),report:()=>this.say(5),units:()=>J.units(performance.now()),ails:()=>J.ails(0),crash:()=>Z.send({k:"panic",x:Z.me.x,y:Z.me.y,a:1}),gap:(G,K)=>{if(!Z.free()||!Z.onFoot()||!Z.elsewhere(G,K))return!1;return DJ("gap"),!0},fireworks:(G)=>{if(X())for(let K=0;K<3;K++)setTimeout(()=>Z.fireworks(Z.me.x+(K-1)*3,Z.me.y+2,(G+K)%5),K*260)},shake:()=>Z.shake(10,900),stopTime:()=>Z.stopTime(),weightless:()=>{if(!Z.free())return!1;J.float(0,14000,46);for(let G of Z.entities().values())if(Math.hypot(G.x-Z.me.x,G.y-Z.me.y)<18)J.float(G.id,11000+G.id%7*600,24+G.id%5*9);return!0},unmake:(G)=>Z.vanish("tty",G?new Set(Z.things().map((K)=>K.id)):null),sky:(G)=>{Z.sky(G),this.skyUntil=G===null?0:performance.now()+v0},note:(G)=>Z.toast(G,4200),who:(G)=>this.who(G),haul:(G,K,Y)=>this.order(1,G.to,Math.round(K),Math.round(Y)),pipe:(G,K)=>this.order(2,G.to,K.to),signal:(G,K)=>this.order(4,G.to,K),fork:()=>this.order(5),train:()=>this.order(6),mend:()=>Z.send({k:"quake",x:Z.me.x,y:Z.me.y,a:10}),mutter:(G,K)=>{let Y=K.length>150?`${K.slice(0,149)}…`:K;if(G.to===0)return Z.say(Y,5200);for(let z of Z.entities().values())if(G.real?z.id===G.to:z.isNpc&&GZ(z.skinIdx)===G.to)z.chatText=Y,z.chatUntil=performance.now()+5200},hail:(G)=>Z.hail(G),typing:()=>[...this.typing()].flatMap((G)=>G===0?[]:Z.nameOf(G)??[]),haunt:()=>void(this.haunted=!0)}}}export{b0 as Window};
