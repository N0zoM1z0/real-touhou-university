import{oc as PJ}from"./main-ex8b4yqq.js";import{vc as Y0,wc as wJ}from"./main-w3ax1eqj.js";import{xc as zZ}from"./main-kf7hm98y.js";import"./main-w4z6t62a.js";import"./main-6dwkrekj.js";import{fl as z0}from"./main-nv019s21.js";import{Tt as C0}from"./main-v6r70070.js";import{nw as V0,pw as G0,qw as K0}from"./main-ede5fs6s.js";import{ww as CZ}from"./main-smknj0ek.js";import{qx as B0}from"./main-3a02d0mh.js";import"./main-q3c8df2c.js";import"./main-hjt4rr7p.js";import"./main-tq7jy24m.js";import{Ry as X0}from"./main-f99x4p3h.js";import"./main-kkn03df1.js";import"./main-9vsd4v14.js";import"./main-mm7eqwse.js";import"./main-3dfqad3p.js";import{xA as qJ}from"./main-px4n9wpt.js";import"./main-3bk1jy7y.js";var _J=2048,g=(J,Z="root",$=493)=>({kind:"dir",mode:$,owner:Z,kids:typeof J==="function"?J:new Map(Object.entries(J))}),L=(J,Z="root",$=420)=>({kind:"file",mode:$,owner:Z,text:J}),s=(J)=>typeof J.kids==="function"?J.kids():J.kids??new Map,a=(J)=>typeof J.text==="function"?J.text():J.text??"";function u(J,Z,$){if(Z==="root")return $!==1||J.kind==="dir"||(J.mode&73)!==0;return((J.owner===Z?J.mode>>6:J.mode)&$)!==0}function mJ(J){let Z=(V,B)=>`${V&4?"r":"-"}${V&2?"w":"-"}${B?"s":V&1?"x":"-"}`,$=J.kind==="dir"?"d":J.kind==="dev"?"c":"-",X=Z(J.mode,!1);return $+Z(J.mode>>6,(J.mode&2048)!==0)+Z(J.mode>>3,!1)+(J.mode&512?`${X.slice(0,2)}t`:X)}function OJ(J,Z){if(/^[0-7]{3,4}$/.test(Z))return parseInt(Z,8);let $=J;for(let X of Z.split(",")){let V=/^([ugoa]*)([+=-])([rwxst]*)$/.exec(X);if(!V)return null;let B=V[1]&&!V[1].includes("a")?V[1]:"ugo",K=0;for(let G of B)for(let Y of V[3])K|=Y==="s"?G==="u"?2048:0:Y==="t"?512:(Y==="r"?4:Y==="w"?2:1)<<(G==="u"?6:G==="g"?3:0);let C=[...B].reduce((G,Y)=>G|7<<(Y==="u"?6:Y==="g"?3:0),0);$=V[2]==="+"?$|K:V[2]==="-"?$&~K:$&~C|K}return $}function m(J,Z){let $=[];for(let X of(Z.startsWith("/")?Z:`${J}/${Z}`).split("/")){if(X===""||X===".")continue;if(X==="..")$.pop();else $.push(X)}return`/${$.join("/")}`}var t=(J)=>J.slice(J.lastIndexOf("/")+1)||"/",YJ=(J)=>J.slice(0,Math.max(1,J.lastIndexOf("/")));function e(J,Z,$){let X=J;for(let V of Z.split("/")){if(!V)continue;if(X.kind!=="dir")return"Not a directory";if(!u(X,$,1))return"Permission denied";let B=s(X).get(V);if(!B)return"No such file or directory";X=B}return X}function NJ(J){return new RegExp(`^${J.replace(/[.+^${}()|\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")}$`)}var f=(J)=>`\x1B[31m${J}\x1B[0m`,y=(J)=>`\x1B[32m${J}\x1B[0m`,k=(J)=>`\x1B[33m${J}\x1B[0m`,$J=(J)=>`\x1B[34m${J}\x1B[0m`,ZJ=(J)=>`\x1B[35m${J}\x1B[0m`,E=(J)=>`\x1B[90m${J}\x1B[0m`,p=(J)=>`${String(Math.floor(J/60)%24).padStart(2,"0")}:${String(Math.floor(J%60)).padStart(2,"0")}`,SJ=["大吉. Great blessing. Reimu wants to see your slip, and then your purse.","吉. A lost thing will be found, by Marisa, who will keep it.","中吉. Your code compiles. Do not ask it why.","小吉. Somebody is thinking of you. It is a rabbit, with a shovel.","末吉. Bring an umbrella. Mind that it is not Kogasa.","凶. The bus was here. It has never existed.","大凶. You are standing on it.","Any sufficiently old umbrella is indistinguishable from a colleague.","There are 10 kinds of youkai: those who read binary, and Cirno, who says 9.","A watched kappa never boils."],UZ=['      .-""""-.      ',"    .'  ____  '.    ","   /  .'    '.  \\   ","  |  (  o  o  )  |  ","  |  |   __   |  |  ","   \\  \\  \\/  /  /   ","    '._'----'_.'    ","     /|  ||  |\\     ","    (_|  ||  |_)    "],fJ={reimu:`shrine maiden, garbage collector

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
  Kaguya opened it in the eighth century and is still looking for the way out.`};var PZ={x:0,y:0,w:1,h:1},i=(J)=>("leaf"in J)?[J.leaf]:[...i(J.a),...i(J.b)];function gJ(J,Z,$,X,V=0.5){if("leaf"in J)return J.leaf===Z?{row:$,a:J,b:{leaf:X},r:bJ(V)}:J;return{...J,a:gJ(J.a,Z,$,X,V),b:gJ(J.b,Z,$,X,V)}}function MJ(J,Z){if("leaf"in J)return J.leaf===Z?null:J;let $=MJ(J.a,Z),X=MJ(J.b,Z);return $&&X?{...J,a:$,b:X}:$??X}function vJ(J,Z,$){if("leaf"in J)return{leaf:J.leaf===Z?$:J.leaf===$?Z:J.leaf};return{...J,a:vJ(J.a,Z,$),b:vJ(J.b,Z,$)}}var _Z=(J,Z)=>J.row?[{...Z,w:Z.w*J.r},{...Z,x:Z.x+Z.w*J.r,w:Z.w*(1-J.r)}]:[{...Z,h:Z.h*J.r},{...Z,y:Z.y+Z.h*J.r,h:Z.h*(1-J.r)}];function FJ(J,Z=PZ,$=new Map){if("leaf"in J)return $.set(J.leaf,Z);let[X,V]=_Z(J,Z);return FJ(J.a,X,$),FJ(J.b,V,$)}function xJ(J,Z=PZ){if("leaf"in J)return[];let[$,X]=_Z(J,Z);return[{x:X.x,y:X.y,w:J.row?0:Z.w,h:J.row?Z.h:0,of:J,all:Z},...xJ(J.a,$),...xJ(J.b,X)]}function DZ(J,Z,$){let X=FJ(J),V=X.get(Z),B=$==="left"||$==="right",K=$==="left"||$==="up";if(!V)return null;let C=null,G=1/0;for(let[Y,P]of X){if(Y===Z)continue;let q=B?Math.min(P.y+P.h,V.y+V.h)-Math.max(P.y,V.y):Math.min(P.x+P.w,V.x+V.w)-Math.max(P.x,V.x);if(q<0.000001)continue;let D=B?K?V.x-P.x-P.w:P.x-V.x-V.w:K?V.y-P.y-P.h:P.y-V.y-V.h,M=(D<-0.000001?D+2:D)-q*0.001;if(M<G)G=M,C=Y}return C}function rJ(J,Z,$,X=0.06){if("leaf"in J)return!1;let V=i(J.a).includes(Z);if(!V&&!i(J.b).includes(Z))return!1;if(rJ(V?J.a:J.b,Z,$,X))return!0;if(J.row!==($==="left"||$==="right"))return!1;return J.r=bJ(J.r+($==="right"||$==="down"?X:-X)),!0}var bJ=(J)=>Math.max(0.15,Math.min(0.85,J));function yJ(J,Z,$=!1){if(J.length===1)return{leaf:J[0]};let X=$?Math.ceil(J.length/2):1;return{row:Z,a:yJ(J.slice(0,X),$?!Z:Z,$),b:yJ(J.slice(X),$?!Z:Z,$),r:X/J.length}}function kJ(J){let Z=[];for(let $ of J.matchAll(/"((?:\\.|[^"])*)"|'([^']*)'|(\\?\S+)/g)){if($[3]?.startsWith("#")&&!/^#[SHWI]/.test($[3]))break;Z.push($[1]?.replace(/\\(.)/g,"$1")??$[2]??$[3].replace(/^\\/,""))}return Z}var IZ=`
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
`,RZ=9,_0=18,D0=1600,qZ={black:"#111a14",red:"#a01f30",green:"#1f7a3f",yellow:"#a77a16",blue:"#234f96",magenta:"#4a1a70",cyan:"#1a7480",white:"#e9e2d0",default:""},HZ=[["%","split-window -h","cut it, left and right"],['"',"split-window -v","cut it, top and bottom"],["left","select-pane -L","over there (all four arrows)"],["right","select-pane -R",""],["up","select-pane -U",""],["down","select-pane -D",""],["o","select-pane -t :.+","the next one"],["z","resize-pane -Z","only this one, and back"],["x","confirm-before kill-pane","close this one"],["{","swap-pane -U","change places (also })"],["}","swap-pane -D",""],["space","next-layout","tidy up"],["H","resize-pane -L","wider, narrower (H J K L, or drag the gap)"],["L","resize-pane -R",""],["K","resize-pane -U",""],["J","resize-pane -D",""],["q","display-panes","which is which"],["!","break-pane","a window of its own"],["c","new-window","another window"],["n","next-window","the next window (p: the one before, l: the last, 0-9)"],["p","previous-window",""],["l","last-window",""],[",","command-prompt rename-window","call the window something"],["$","command-prompt rename-session","call the session something"],["&","confirm-before kill-window","close the window"],["d","detach-client","leave. Everything goes on without you"],["t","clock-mode","what time it is"],["[","copy-mode","look back (arrows, q)"],[":","command-prompt","all the rest"],["?","list-keys","this"]],R0=["%",'"',"left","up","down","right","o","c","n","z","x","d","?"],MZ={L:"left",R:"right",U:"up",D:"down"},q0={0:"757557",1:"262227",2:"717447",3:"717117",4:"557111",5:"747117",6:"747557",7:"711111",8:"757557",9:"757117",":":"020020"};class h extends Error{}class iJ{st;sessions=new Map;now=null;left=null;ready=!1;armedAt=0;prompt=null;told="";toldUntil=0;numbered=0;binds=new Map(HZ.map(([J,Z])=>[J,kJ(Z)]));bare=new Map;opt={prefix:"^b",status:"on","status-left":"[#S] ","status-right":'"#H" %H:%M',"status-style":"","base-index":"0","synchronize-panes":"off"};found=!1;constructor(J){this.st=J;J.room.addEventListener("pointerdown",(Z)=>this.drag(Z))}get front(){return this.now?.at.at??this.st.base}armed(){return this.armedAt>0}takes(J,Z){let $=this.now;if(!$)return!1;if(this.prompt&&!this.prompt.input){let V=this.prompt.ok;if(this.prompt=null,this.st.keys(this.front.keys),Z.toLowerCase()==="y")V("y");return this.draw(),!0}if(this.armedAt){if(this.arm(!1),Z==="esc")return!0;if(Z===this.opt.prefix)return!1;if(/^\d$/.test(Z))this.does(["select-window","-t",Z]);else{let V=this.binds.get(Z===" "?"space":Z)??this.binds.get(Z.replace(/^\^/,""));if(V)this.does(V);else this.tell(`nothing is on ${Z}. ? has the list`)}return!0}if(this.numbered){let V=/^\d$/.test(Z)?i($.at.tree)[Number(Z)-this.first]:void 0;if(this.count(!1),V)return this.go(V),!0}if(J.covered)return J.show(null),!0;if($.at.copy){let V={up:-0.12,down:0.12,k:-0.12,j:0.12,pgup:-0.9,pgdn:0.9,"^u":-0.5,"^d":0.5,g:-99,G:99}[Z];if(V!==void 0)J.scroll(V);else if(Z==="q"||Z==="esc"||Z==="enter"||Z==="^c")$.at.copy=!1,J.focus(),this.draw();return!0}if(Z===this.opt.prefix)return this.arm(!0),!0;let X=this.bare.get(Z);if(X)this.does(X);return Boolean(X)}arm(J){if(!this.now)return;this.armedAt=J?performance.now():0,this.st.bar.classList.toggle("armed",J),this.st.keys(J?R0:this.front.keys)}get away(){return this.now===null}entered(J,Z){let $=this.now?.at;if(!$||$.at!==J||this.opt["synchronize-panes"]!=="on")return;for(let X of i($.tree))if(X!==J)X.said(Z)}does(J){try{let Z=this.run(J,this.front);if(typeof Z==="string"&&Z.trim())Z.includes(`
`)?this.front.show(`${Z.trimEnd()}

\x1B[90m(any key)\x1B[0m`):this.tell(Z)}catch(Z){if(!(Z instanceof h))throw Z;this.tell(Z.message)}}async call(J,Z){let $=[...Z.args],X="";while($[0]?.startsWith("-")&&$.length>0){let B=$.shift();if(B==="-V")return Z.out(`tmux 3.14.9 (Yukari's branch)
`),0;if(B==="-S"||B==="-L"||B==="-f"){let K=$.shift()??"";if(B==="-S")X=K}}let V=this.verb($[0]??"new-session");try{if(X)return await this.elsewhere(J,Z,X,V);if(V==="new-session"||V==="attach-session"){let K=FZ($.slice(1),"stnc");if(V==="new-session"){let Y=(K.val.get("s")??this.freshName()).replace(/[.:\s]/g,"_");if(this.sessions.has(Y))throw new h(`duplicate session: ${Y}`);if(this.open(Y,J),K.has.has("d"))return 0;return await this.attach(Z,J,Y)}let C=K.val.get("t")??K.rest[0];if(C==="koishi"&&this.found)return await this.attach(Z,J,this.hers());let G=C??[...this.sessions.keys()].pop();if(!G)throw new h("no sessions. There has to be something to come back to");if(!this.sessions.has(G))throw new h(`can't find session: ${G}`);return await this.attach(Z,J,G)}let B=this.run($,J,Z);if(B)Z.out(B);return 0}catch(B){if(!(B instanceof h))throw B;return Z.err(`${B.message}
`),1}}async attach(J,Z,$){if(!J.tty)throw new h("open terminal failed: not a terminal. It is a pipe. Something is in it");if(this.now){if(J.level.env.get("TMUX"))throw new h("sessions should be nested with care, unset $TMUX to force. (A gap in a gap. She has done it once.)");if(this.now.name===$)throw new h("Yukari: That is this one, dear. You would be looking out of it at yourself");return this.show($),0}if(Z!==this.st.base)throw new h("nobody is in front of this one");this.show($);let X=await new Promise((V)=>this.left=V);return J.out(`[${X}]
`),0}async elsewhere(J,Z,$,X){let V=Z.sh.at($,Z.level);if(typeof V==="string")throw new h(`error connecting to ${$} (${V})`);if(V.kind!=="dev"||!V.sock)throw new h(`error connecting to ${$} (Connection refused)`);if(!((Z.level.user==="root"?6:V.mode)&2))throw new h(`error connecting to ${$} (Permission denied)`);if(X==="list-sessions")return Z.out(`yakumo: 1 windows (created 1885) (attached) (asleep)
`),0;if(X!=="attach-session")throw new h("she would wake up");if(!this.sessions.has("yakumo")){let B=this.st.make("root");this.put("yakumo",B,"1885"),this.st.welcome(B)}return this.attach(Z,J,"yakumo")}hers(){if(!this.sessions.has("koishi")){let J=this.st.make("koishi");this.put("koishi",J,"before you looked"),J.haunt(["echo hello","who","echo you came to look for me","echo nobody comes to look for me","cat .heart","echo i have to go now. keep the window","exit"])}return"koishi"}freshName(){for(let J of["gensokyo","makai","former-hell","bhava-agra","hakugyokurou","the-moon"])if(!this.sessions.has(J))return J;return String(this.sessions.size)}put(J,Z,$){let X=this.win(Z),V={name:J,wins:[X],at:X,was:null,born:$};return this.sessions.set(J,V),V}win(J){return this.st.room.append(J.el),J.el.classList.add("off"),{name:"sh",auto:!0,tree:{leaf:J},at:J,zoom:!1,tidy:0,copy:!1}}open(J,Z){if(!this.ready){this.ready=!0;for(let $ of this.st.conf().split(`
`)){let X=kJ($);if(X.length>0)try{this.run(X,Z)}catch(V){if(!(V instanceof h))throw V;this.tell(`.tmux.conf: ${V.message}`)}}}this.put(J,this.st.make(),p(this.st.minute()))}show(J){this.now=this.sessions.get(J),this.st.base.show(null),qJ("gap"),this.lay(),this.front.focus()}leave(J){this.arm(!1),this.now=null,this.prompt=null,this.lay(),this.st.base.focus();let Z=this.left;this.left=null,Z?.(J)}get first(){return Math.max(0,Math.min(9,Number(this.opt["base-index"])||0))}here(){let J=this.now??[...this.sessions.values()].pop();if(!J)throw new h("no server running on /tmp/tmux-1001/default. It is a kettle until somebody turns it on");return J}of(J){for(let Z of this.sessions.values())for(let $ of Z.wins)if(i($.tree).includes(J))return{s:Z,w:$};return null}go(J){let Z=this.of(J);if(!Z)return;if(Z.w.at!==J)Z.w.zoom=Z.w.copy=!1;if(Z.w.at=J,Z.s.at!==Z.w)Z.s.was=Z.s.at,Z.s.at=Z.w;if(this.lay(),Z.s===this.now)J.focus()}chosen(J){if(this.now&&this.front!==J)this.go(J)}over(J){let Z=this.of(J);if(!Z)return!1;let{s:$,w:X}=Z,V=i(X.tree).find((K)=>K!==J);J.kill();let B=MJ(X.tree,J);if(B){if(X.tree=B,X.at===J)X.at=V;X.zoom=!1}else{if($.wins.splice($.wins.indexOf(X),1),$.wins.length===0){if(this.sessions.delete($.name),$===this.now)this.leave("exited");return!0}if($.at===X)$.at=$.was&&$.wins.includes($.was)?$.was:$.wins[$.wins.length-1]}if(this.lay(),$===this.now)this.front.focus();return!0}target(J,Z,$){let X=this.of(Z)??{s:this.here(),w:this.here().at};if(!J)return{...X,p:i(X.w.tree).includes(Z)?Z:X.w.at};let V=/^(?:([^:]*):)?([^.]*)?(?:\.(.*))?$/.exec(J),B=V[1]?this.sessions.get(V[1]):X.s;if(!B)throw new h(`can't find session: ${V[1]}`);let K=$&&V[1]===void 0&&V[3]===void 0,C=K?"":V[2]??"",G=K?V[2]??"":V[3]??"",Y=C===""?B===X.s?X.w:B.at:B.wins[Number(C)-this.first]??B.wins.find((M)=>M.name===C);if(!Y)throw new h(`can't find window: ${C}`);let P=i(Y.tree),q=P.indexOf(Y.at),D=G===""?Y.at:G==="+"?P[(q+1)%P.length]:G==="-"?P[(q+P.length-1)%P.length]:P[Number(G.replace(/^%/,""))-this.first];if(!D)throw new h(`can't find pane: ${G}`);return{s:B,w:Y,p:D}}verb(J){return{new:"new-session",a:"attach-session",at:"attach-session",attach:"attach-session",ls:"list-sessions",detach:"detach-client",neww:"new-window",splitw:"split-window",selectp:"select-pane",selectw:"select-window",killp:"kill-pane",killw:"kill-window",send:"send-keys",rename:"rename-session",renamew:"rename-window",resizep:"resize-pane",next:"next-window",prev:"previous-window",last:"last-window",lsk:"list-keys",lsw:"list-windows",lsp:"list-panes",bind:"bind-key",unbind:"unbind-key",set:"set-option",setw:"set-option","set-window-option":"set-option",source:"source-file",display:"display-message",confirm:"confirm-before",breakp:"break-pane",swapp:"swap-pane"}[J]??J}run(J,Z,$){let X=this.verb(J[0]??""),V=J.slice(1),B=FZ(V,X==="split-window"?"tclp":"tnsc"),K=B.val.get("t");switch(X){case"new-session":throw new h("say that outside");case"attach-session":{let C=K??"";if(!this.sessions.has(C))throw new h(`can't find session: ${C}`);return this.show(C)}case"list-sessions":{if(this.sessions.size===0)this.here();return this.found=!0,`${[...this.sessions.values()].map((G)=>`${G.name}: ${G.wins.length} windows (created ${G.born})${G===this.now?" (attached)":""}
`).join("")}${this.sessions.has("koishi")?"":`koishi: 1 windows (created before you looked)
`}`}case"list-windows":{let C=this.here();return C.wins.map((G,Y)=>`${Y+this.first}: ${this.title(G)}${this.mark(C,G)} (${i(G.tree).length} panes)
`).join("")}case"list-panes":{let{w:C}=this.target(K,Z,!1);return i(C.tree).map((G,Y)=>`${Y+this.first}: ${G.running}${G===C.at?" (active)":""}
`).join("")}case"detach-client":if(!this.now)throw new h("no current client. You are not in anything");return this.leave(`detached (from session ${this.now.name})`);case"kill-server":this.here();for(let C of[...this.sessions.values()])this.shut(C);return;case"kill-session":{let C=K?this.sessions.get(K):this.here();if(!C)throw new h(`can't find session: ${K}`);return this.shut(C)}case"split-window":{let{w:C,p:G}=this.target(K,Z,!0);if(i(C.tree).length>=RZ)throw new h("Cirno: That is NINE. There is nothing after nine");let P=B.has.has("h");if(!(!this.now||C!==this.now.at||(P?G.cols()>=_0*2:G.rows()>=6)))throw new h("no space for new pane. Suika would fit");let D=this.st.make();this.st.room.append(D.el);let M=parseInt(B.val.get("p")??B.val.get("l")??"50",10);if(C.tree=gJ(C.tree,G,P,D,Number.isFinite(M)?1-M/100:0.5),C.zoom=!1,!B.has.has("d"))C.at=D;if(qJ("gap"),this.lay(),C===this.now?.at)C.at.focus();if(B.rest.length>0)D.said(B.rest.join(" "));return}case"new-window":{let C=this.here();if(C.wins.length>=RZ)throw new h("Cirno: That is NINE. There is nothing after nine");let G=this.win(this.st.make());if(B.val.has("n"))this.christen(G,B.val.get("n"));if(C.wins.push(G),!B.has.has("d"))this.go(G.at);else this.draw();if(B.rest.length>0)G.at.said(B.rest.join(" "));return}case"kill-pane":return void this.over(this.target(K,Z,!0).p);case"kill-window":{let{w:C}=this.target(K,Z,!1);for(let G of i(C.tree))this.over(G);return}case"break-pane":{let{s:C,w:G,p:Y}=this.target(K,Z,!0),P=MJ(G.tree,Y);if(!P)throw new h("it has the window to itself as it is");return G.tree=P,G.at=i(P)[0],C.wins.push(this.win(Y)),this.go(Y)}case"select-window":{let{w:C}=this.target(K,Z,!1);return this.go(C.at)}case"next-window":case"previous-window":{let C=this.here(),G=C.wins.indexOf(C.at)+(X==="next-window"?1:-1);return this.go(C.wins[(G+C.wins.length)%C.wins.length].at)}case"last-window":{let C=this.here();if(!C.was||!C.wins.includes(C.was))throw new h("no last window");return this.go(C.was.at)}case"select-pane":{let{w:C,p:G}=this.target(K,Z,!0),Y=[...B.has].map((q)=>MZ[q]).find(Boolean),P=Y?DZ(C.tree,C.at,Y):G;if(P)this.go(P);return}case"swap-pane":{let{w:C}=this.target(K,Z,!0),G=i(C.tree),Y=G.indexOf(C.at),P=G[(Y+(B.has.has("U")?G.length-1:1))%G.length];return C.tree=vJ(C.tree,C.at,P),this.lay()}case"resize-pane":{let{w:C,p:G}=this.target(K,Z,!0),Y=[...B.has].map((P)=>MZ[P]).find(Boolean);if(B.has.has("Z"))C.zoom=!C.zoom&&i(C.tree).length>1;else if(Y)rJ(C.tree,G,Y);return this.lay()}case"next-layout":case"select-layout":{let{w:C}=this.target(K,Z,!1),G=i(C.tree),Y=B.rest[0]?["even-horizontal","even-vertical","tiled"].indexOf(B.rest[0]):C.tidy++%3;if(Y<0)throw new h(`unknown layout: ${B.rest[0]}`);return C.tree=yJ(G,Y!==1,Y===2),C.zoom=!1,this.lay()}case"display-panes":return this.count(!0);case"clock-mode":return this.clock(this.target(K,Z,!0).p);case"copy-mode":{if(!this.now)return;return this.now.at.copy=!0,this.front.scroll(-0.5),this.draw()}case"send-keys":{let{p:C}=this.target(K,Z,!0);for(let G of B.rest)if(G==="Enter"||G==="C-m")C.press("enter");else if(/^C-\w$/.test(G))C.press(`^${G[2].toLowerCase()}`);else if(/^(Up|Down|Left|Right|Tab|Space|Escape)$/.test(G))C.press(G==="Escape"?"esc":G.toLowerCase());else if(C.keys)for(let Y of G)C.press(Y);else C.type(G);return}case"rename-window":return this.christen(this.target(K,Z,!1).w,B.rest[0]??""),this.draw();case"rename-session":{let C=this.here(),G=(B.rest[0]??"").replace(/[.:\s]/g,"_").slice(0,20);if(!G||this.sessions.has(G))throw new h(G?`duplicate session: ${G}`:"it has to be called something");return this.sessions.delete(C.name),C.name=G,this.sessions.set(G,C),this.draw()}case"confirm-before":return this.ask(`${V[0]}? (y/n)`,null,()=>this.does(V));case"command-prompt":{let C=this.here(),G=V[0]==="rename-window"?this.title(C.at):V[0]==="rename-session"?C.name:"";return this.ask(V[0]?`(${V[0]}) `:":",G,(Y)=>this.does(V[0]?[...V,Y]:kJ(Y)))}case"display-message":return this.fill(B.rest.join(" "));case"list-keys":return`prefix, and then

${HZ.filter(([,,C])=>C).map(([C,,G])=>`  \x1B[33m${C.padEnd(6)}\x1B[0m ${G}`).join(`
`)}

prefix: \x1B[35m${this.opt.prefix.replace("^","Ctrl-")}\x1B[0m. All of them can be changed in ~/.tmux.conf
`;case"bind-key":{let C=B.has.has("n"),G=V.filter((q)=>!/^-[nr]$/.test(q)),[Y,...P]=G;if(!Y||P.length===0)throw new h("bind what, to what?");(C?this.bare:this.binds).set(pJ(Y),P);return}case"unbind-key":for(let C of B.rest)this.binds.delete(pJ(C));return;case"set-option":{let C=V.filter((D)=>!/^-\w+$/.test(D)),[G="",...Y]=C;if(G==="mouse"||G==="default-terminal"||G==="escape-time"||G==="history-limit"||G==="mode-keys")return;if(!(G in this.opt))throw new h(`invalid option: ${G}`);let P=this.opt[G],q=Y.length>0?Y.join(" "):P==="on"?"off":"on";return this.opt[G]=G==="prefix"?pJ(q):q,this.draw(),G==="synchronize-panes"&&$===void 0&&q==="on"?"Suika is copying you. All of her":void 0}case"source-file":this.ready=!1;return;default:throw new h(`unknown command: ${J[0]??""}`)}}christen(J,Z){J.name=Z.slice(0,16),J.auto=!Z}shut(J){for(let Z of[...J.wins])for(let $ of i(Z.tree))this.over($)}lay(){let{room:J,base:Z}=this.st,$=this.now,X=$?.at??null;for(let V of J.querySelectorAll(".seam"))V.remove();Z.el.classList.toggle("off",X!==null);for(let V of this.sessions.values())for(let B of V.wins)for(let K of i(B.tree))K.el.classList.toggle("off",B!==X||B.zoom&&K!==B.at);if(J.parentElement.classList.toggle("cut",X!==null),J.classList.toggle("many",X!==null&&!X.zoom&&i(X.tree).length>1),X){i(X.tree).forEach((V,B)=>V.el.dataset.n=String(B+this.first));for(let[V,B]of FJ(X.zoom?{leaf:X.at}:X.tree)){let K=V.el.style;V.el.classList.toggle("at",V===X.at),K.left=`calc(${B.x*100}% + ${B.x>0.000001?5:0}px)`,K.top=`calc(${B.y*100}% + ${B.y>0.000001?5:0}px)`,K.right=`calc(${(1-B.x-B.w)*100}% + ${B.x+B.w<0.999999?5:0}px)`,K.bottom=`calc(${(1-B.y-B.h)*100}% + ${B.y+B.h<0.999999?5:0}px)`}if(!X.zoom)for(let V of xJ(X.tree)){let B=document.createElement("div");B.className=`seam ${V.of.row?"v":"h"}`,B.style.cssText=V.of.row?`left:${V.x*100}%;top:${V.y*100}%;height:${V.h*100}%`:`left:${V.x*100}%;top:${V.y*100}%;width:${V.w*100}%`;for(let K=0;K<4;K++){let C=document.createElement("i"),G=22+K*18+K*7%5;C.style.cssText=V.of.row?`left:${1+K%2*2}px;top:${G}%;animation-delay:${K*-1.7}s`:`top:${2+K%2*2}px;left:${G}%;animation-delay:${K*-1.7}s`,B.append(C)}J.append(B),this.cuts.set(B,V)}}this.draw(),this.st.keys(this.front.keys)}cuts=new WeakMap;drag(J){let Z=J.target,$=this.cuts.get(Z.closest(".seam")??Z);if(!$)return;J.preventDefault();let{room:X}=this.st,V=X.getBoundingClientRect(),B=(C)=>{let G=$.of.row?((C.clientX-V.left)/V.width-$.all.x)/$.all.w:((C.clientY-V.top)/V.height-$.all.y)/$.all.h;$.of.r=bJ(G),this.lay()},K=()=>{window.removeEventListener("pointermove",B),window.removeEventListener("pointerup",K),window.removeEventListener("pointercancel",K),this.front.focus()};window.addEventListener("pointermove",B),window.addEventListener("pointerup",K),window.addEventListener("pointercancel",K)}count(J){clearTimeout(this.numbered),this.numbered=J?window.setTimeout(()=>this.count(!1),D0):0,this.st.room.classList.toggle("numbered",J&&this.now!==null)}clocks=new Set;clock(J){let Z=p(this.st.minute()),$=Array.from({length:6},(X,V)=>[...Z].map((B)=>{let K=Number(q0[B][V]);return[4,2,1].map((C)=>K&C?"\x1B[7m  \x1B[0m":"  ").join("")}).join("  "));J.show($.join(`
`)),J.el.querySelector(".cover").classList.add("mid"),this.clocks.add(J)}tick(){for(let J of this.clocks)if(J.el.querySelector(".cover.mid"))this.clock(J);else this.clocks.delete(J);if(this.now)this.draw()}title(J){return J.auto?J.at.running:J.name}mark(J,Z){return`${Z===J.at?"*":Z===J.was?"-":""}${Z.zoom?"Z":""}`}fill(J){let Z=this.here(),$=p(this.st.minute());return J.replace(/#([SHWI])|#\{(\w+)\}|%([HMj])/g,(X,V,B,K)=>V==="S"||B==="session_name"?Z.name:V==="H"||B==="host"?"kappa-tty":V==="W"||B==="window_name"?this.title(Z.at):V==="I"?String(Z.wins.indexOf(Z.at)+this.first):K==="H"?$.slice(0,2):K==="M"?$.slice(3):K==="j"?String(this.st.day()+1):"")}tell(J){this.told=J,this.toldUntil=performance.now()+3200,this.draw(),setTimeout(()=>this.draw(),3300)}ask(J,Z,$){let X=null;if(Z!==null){X=document.createElement("input"),X.value=Z;for(let[V,B]of Object.entries({autocomplete:"off",autocapitalize:"off",spellcheck:"false","aria-label":J}))X.setAttribute(V,B);X.addEventListener("keydown",(V)=>{if(V.key!=="Enter"&&V.key!=="Escape")return;V.preventDefault();let B=X.value;if(this.prompt=null,this.front.focus(),this.draw(),V.key==="Enter"&&B.trim())$(B)})}if(this.prompt={label:J,input:X,ok:$},this.draw(),X)X.focus({preventScroll:!0}),X.select();else this.st.keys(["y","n"])}shown="";draw(){let{bar:J}=this.st,Z=this.now,$=Z!==null&&(this.opt.status!=="off"||this.prompt!==null||performance.now()<this.toldUntil);if(J.classList.toggle("on",$),!Z||!$)return void(this.shown="");let X=performance.now()<this.toldUntil?this.told:"",V=this.fill(this.opt["status-right"]),B=this.fill(this.opt["status-left"]),K=Z.wins.map((P,q)=>`${q+this.first}:${this.title(P)}${this.mark(Z,P)}`),C=[this.prompt?.label,X,B,...K,Z.at.copy?"[look back]":V,this.opt["status-style"]].join(`
`);if(C===this.shown)return;this.shown=C;let G=(P,q="")=>{let D=document.createElement("span");return D.textContent=P,D.className=q,D},Y=new Map((this.opt["status-style"]??"").split(",").map((P)=>P.split("=")));if(J.style.background=qZ[Y.get("bg")??""]??"",J.style.color=qZ[Y.get("fg")??""]??"",this.prompt){if(J.replaceChildren(G(this.prompt.label)),this.prompt.input)J.append(this.prompt.input);return}if(X)return J.replaceChildren(G(X));J.replaceChildren(G(B),...Z.wins.map((P,q)=>{let D=document.createElement("button");return D.type="button",D.textContent=K[q],D.className=P===Z.at?"at":"",D.tabIndex=-1,D.onclick=()=>this.go(P.at),D}),G(Z.at.copy?"[look back]":V,"far"))}}function pJ(J){let Z=/^C-(.)$/i.exec(J);if(Z)return`^${Z[1].toLowerCase()}`;return{Space:"space",PageUp:"pgup",PageDown:"pgdn",Left:"left",Right:"right",Up:"up",Down:"down",Enter:"enter",Escape:"esc",Tab:"tab"}[J]??J}function FZ(J,Z){let $=new Set,X=new Map,V=[];for(let B=0;B<J.length;B++){let K=J[B];if(V.length>0||!/^-[A-Za-z]+$/.test(K)){V.push(K);continue}for(let G of K.slice(1))$.add(G);let C=K[K.length-1];if(Z.includes(C)&&B+1<J.length)X.set(C,J[++B])}return{has:$,val:X,rest:V}}class XJ extends Error{}var H0=["2>&1","2>>","&>",">>","&&","||","2>","|",";","&",">","<","(",")",`
`];function M0(J){let Z=[],$=null,X=(B,K,C)=>{$??=[];let G=$[$.length-1];if(G&&G.quoted===K&&G.live===C)G.text+=B;else $.push({text:B,quoted:K,live:C})},V=()=>{if($)Z.push({word:$});$=null};for(let B=0;B<J.length;){let K=J[B];if(K===" "||K==="\t"){V(),B++;continue}if(K==="#"&&!$){while(B<J.length&&J[B]!==`
`)B++;continue}if(K==="\\"){if(J[B+1]!==`
`)X(J[B+1]??"",!0,!1);B+=2;continue}if(K==="'"){let G=J.indexOf("'",B+1);if(G<0)throw new XJ("unexpected EOF while looking for matching `''");X(J.slice(B+1,G),!0,!1),B=G+1;continue}if(K==='"'){let G="";B++,X("",!0,!0);while(B<J.length&&J[B]!=='"')if(J[B]==="\\"&&'"\\$`'.includes(J[B+1]??" "))X(G,!0,!0),G="",X(J[B+1],!0,!1),B+=2;else if(J[B]==="$"&&J[B+1]==="("){let Y=jZ(J,B+1);G+=J.slice(B,Y+1),B=Y+1}else G+=J[B++];if(B>=J.length)throw new XJ("unexpected EOF while looking for matching `\"'");X(G,!0,!0),B++;continue}if(K==="$"&&J[B+1]==="("){let G=jZ(J,B+1);X(J.slice(B,G+1),!1,!0),B=G+1;continue}if(K==="`"){let G=J.indexOf("`",B+1);if(G<0)throw new XJ("unexpected EOF while looking for matching ``'");X(`$(${J.slice(B+1,G)})`,!1,!0),B=G+1;continue}let C=H0.find((G)=>J.startsWith(G,B)&&!(G.startsWith("2")&&$));if(C){V(),Z.push({op:C}),B+=C.length;continue}X(K,!1,!0),B++}return V(),Z}function jZ(J,Z){let $=0;for(let X=Z;X<J.length;X++)if(J[X]==="(")$++;else if(J[X]===")"&&--$===0)return X;throw new XJ("unexpected EOF while looking for matching `)'")}var UJ=(J)=>J&&("word"in J)&&J.word.length===1&&!J.word[0].quoted?J.word[0].text:null;function LZ(J){let Z=M0(J),$=0,X=()=>Z[$]&&("op"in Z[$])?Z[$].op:null,V=()=>{let D=Z[$];return new XJ(`syntax error near unexpected token \`${!D?"newline":("op"in D)?D.op===`
`?"newline":D.op:D.word.map((M)=>M.text).join("")}'`)},B=(D)=>{if(UJ(Z[$])!==D)throw V();$++},K=()=>{while(X()===`
`||X()===";")$++};function C(D){let M=[];while(X()===`
`)$++;while($<Z.length&&X()!==")"&&!D.includes(UJ(Z[$])??"")){let A=G(),F=X();if(F==="&&"||F==="||"||F===";"||F==="&"||F===`
`)if($++,M.push({node:A,then:F===`
`?";":F}),F==="&&"||F==="||")while(X()===`
`)$++;else while(X()===`
`)$++;else{M.push({node:A,then:";"});break}}return{t:"list",items:M}}function G(){let D=!1;if(UJ(Z[$])==="!")D=!0,$++;let M=[P()];while(X()==="|"){$++;while(X()===`
`)$++;M.push(P())}return M.length===1&&!D?M[0]:{t:"pipe",parts:M,not:D}}function Y(...D){K();let M=C(D);if(M.items.length===0)throw V();return M}function P(){let D=UJ(Z[$]);if(X()==="("){$++;let F=C([]);if(X()!==")")throw V();return $++,{t:"sub",body:F}}if(D==="{"){$++;let F=Y("}");return B("}"),F}if(D==="for"){$++;let F=UJ(Z[$++])??"";if(!/^\w+$/.test(F))throw new XJ("syntax error: bad for loop variable");let N=[];if(UJ(Z[$])==="in"){$++;while(Z[$]&&"word"in Z[$])N.push(Z[$++].word)}K(),B("do");let T=Y("done");return B("done"),{t:"for",name:F,words:N,body:T}}if(D==="while"||D==="until"){$++;let F=Y("do");B("do");let N=Y("done");return B("done"),{t:"while",test:F,until:D==="until",body:N}}if(D==="if"||D==="elif"){$++;let F=Y("then");B("then");let N=Y("else","elif","fi"),T=null;if(UJ(Z[$])==="elif")return{t:"if",test:F,yes:N,no:P()};if(UJ(Z[$])==="else")$++,T=Y("fi");return B("fi"),{t:"if",test:F,yes:N,no:T}}let M=[],A=[];for(;$<Z.length;){let F=Z[$];if("word"in F){M.push(F.word),$++;continue}if(F.op==="2>&1"){A.push({op:"2>&1",to:[]}),$++;continue}if(F.op!==">"&&F.op!==">>"&&F.op!=="<"&&F.op!=="2>"&&F.op!=="2>>"&&F.op!=="&>")break;let N=Z[$+1];if(!N||!("word"in N))throw $++,V();A.push({op:F.op,to:N.word}),$+=2}if(M.length+A.length===0)throw V();return{t:"cmd",words:M,redirects:A}}let q=C([]);if($<Z.length)throw V();return q}class zJ extends Error{}class DJ extends Error{}var F0=new Set(["su","sudo","passwd"]),IJ=120000,WZ=400;class lJ{root;programs;io;levels;history=[];code=0;ran=0;constructor(J,Z,$,X,V,B){this.root=J;this.programs=Z;this.io=$;this.levels=[{user:X,cwd:V,env:new Map(Object.entries(B))}]}get level(){return this.levels[this.levels.length-1]}push(J,Z=this.level,$=Z.cwd){let X=new Map(Z.env);X.set("USER",J),this.levels.push({user:J,cwd:$,env:X})}pop(){if(this.levels.length===1)return!1;return this.levels.pop(),!0}at(J,Z=this.level){return e(this.root,m(Z.cwd,J),Z.user)}read(J,Z){let $=this.at(J,Z);if(typeof $==="string")return Error($);if($.kind==="dir")return Error("Is a directory");if(!u($,Z.user,4))return Error("Permission denied");return a($)}write(J,Z,$,X){let V=m(X.cwd,J),B=e(this.root,V,X.user);if(typeof B!=="string"){if(B.kind==="dir")return"Is a directory";if(!u(B,X.user,2))return"Permission denied";if(B.write)return B.write(Z,$);return B.text=(($?a(B):"")+Z).slice(-IJ),null}return B==="No such file or directory"?this.put(V,{kind:"file",mode:420,owner:X.user,text:Z},X):B}put(J,Z,$){let X=e(this.root,YJ(J),$.user);if(typeof X==="string")return X;if(X.kind!=="dir")return"Not a directory";if(!u(X,$.user,2))return"Permission denied";if(typeof X.kids==="function")return"Read-only file system";let V=s(X),B=V.get(t(J));if(B&&X.mode&512&&B.owner!==$.user&&$.user!=="root")return"Operation not permitted";if(Z)V.set(t(J),Z);else V.delete(t(J));return null}which(J,Z){if(J.includes("/")){let $=this.at(J,Z);return typeof $==="string"?$:{path:m(Z.cwd,J),file:$}}for(let $ of(Z.env.get("PATH")??"").split(":")){let X=m(Z.cwd,`${$||"."}/${J}`),V=e(this.root,X,Z.user);if(typeof V!=="string"&&V.kind==="file"&&u(V,Z.user,1))return{path:X,file:V}}return"command not found"}async dollars(J,Z){let $="";for(let X=0;X<J.length;){if(J[X]!=="$"){$+=J[X++];continue}if(J[X+1]==="("){let K=0,C=X+1;for(;C<J.length;C++)if(J[C]==="(")K++;else if(J[C]===")"&&--K===0)break;let G=J.slice(X+2,C);X=C+1;let Y=/^\((.*)\)$/s.exec(G);if(Y){$+=this.sum(Y[1],Z.level);continue}let P="";await this.script(G,{...Z,level:{...Z.level,env:new Map(Z.level.env)},tty:!1,out:(q)=>{if(P+=q,P.length>IJ)throw new DJ},deep:Z.deep+1}),$+=P.replace(/\n+$/,"");continue}let V=/^\$(?:\{(\w+|[?$#!])\}|(\w+|[?$#!]))/.exec(J.slice(X));if(!V){$+=J[X++];continue}let B=V[1]??V[2];$+=B==="?"?String(this.code):B==="$"?"1789":B==="!"?"":B==="RANDOM"?String(Math.floor(Math.random()*32768)):B==="PWD"?Z.level.cwd:Z.level.env.get(B)??"",X+=V[0].length}return $}sum(J,Z){let $=J.replace(/\$?([A-Za-z_]\w*)/g,(G,Y)=>Z.env.get(Y)??"0").replace(/\s+/g,""),X=0,V=()=>{if($[X]==="-")return X++,-V();if($[X]==="("){X++;let Y=K();return X++,Y}let G=/^\d+/.exec($.slice(X));if(!G)throw new XJ(`${J}: syntax error: operand expected`);if(X+=G[0].length,!/^0\d/.test(G[0]))return Number(G[0]);if(/[89]/.test(G[0]))throw new XJ(`${G[0]}: value too great for base (error token is "${G[0]}"). Cirno would like a word`);if(G[0]==="031")this.programs.get("(031")?.(this.call("oct",[],{level:Z,stdin:null,out:this.io.out,err:this.io.out,tty:!0,deep:0},Z));return parseInt(G[0],8)},B=()=>{let G=V();while("*/%".includes($[X]||" ")){let Y=$[X++],P=V();if(Y!=="*"&&P===0)throw new XJ('division by 0 (error token is "0")');G=Y==="*"?G*P:Y==="/"?Math.trunc(G/P):G%P}return G},K=()=>{let G=B();while("+-".includes($[X]||" "))G=$[X++]==="+"?G+B():G-B();return G},C=K();if(X<$.length)throw new XJ(`${J}: syntax error in expression`);return String(C)}async expand(J,Z){let{level:$}=Z,X=[],V=[],B=!1;for(let[K,C]of J.entries()){let G=C.text;if(K===0&&!C.quoted&&/^~(?=\/|$)/.test(G))G=($.env.get("HOME")??"/")+G.slice(1);let Y=C.live&&G.includes("$");if(Y)G=await this.dollars(G,Z);if(C.quoted||!Y){X.push({text:G,quoted:C.quoted}),B||=C.quoted||G!=="";continue}G.split(/\s+/).forEach((q,D)=>{if(D>0&&(X.length>0||B))V.push(X),X=[],B=!1;if(q)X.push({text:q,quoted:!1}),B=!0})}if(B)V.push(X);return V.flatMap((K)=>{let C=K.map((Y)=>Y.text).join("");if(!K.some((Y)=>!Y.quoted&&/[*?]/.test(Y.text)))return[C];let G=this.matching(C,$);return G.length>0?G:[C]})}matching(J,Z){let $=J.split("/").filter((V,B)=>V||B===0),X=$[0]===""?["/"]:[""];for(let V of $[0]===""?$.slice(1):$){let B=[];for(let K of X){if(!/[*?]/.test(V)){if(typeof this.at(K+V||".",Z)!=="string")B.push(`${K}${V}/`);continue}let C=this.at(K||".",Z),G=NJ(V);if(typeof C==="string"||C.kind!=="dir"||!u(C,Z.user,4))continue;for(let[Y,P]of[...s(C)].sort())if(G.test(Y)&&!P.unlisted&&(V.startsWith(".")||!Y.startsWith(".")))B.push(`${K}${Y}/`)}X=B}return X.map((V)=>V.slice(0,-1))}async line(J){let{io:Z}=this;this.ran=0;let $=(X)=>Z.out(X);try{if(/(?:^|;)\s*([^\s;]+)\s*\(\)\s*\{\s*\1\s*\|\s*\1\s*&\s*\}\s*;\s*\1\s*$/.test(J)){await this.programs.get(":(")?.(this.call(":",[],{level:this.level,stdin:null,out:$,err:$,tty:!0,deep:0},this.level)),this.code=254;return}await this.script(J,{level:this.level,stdin:null,out:$,err:$,tty:!0,deep:0})}catch(X){if(!(X instanceof zJ))throw X;Z.out(`^C
`),this.code=130}}async script(J,Z){if(Z.deep>12)return Z.err(`sh: maximum nesting level exceeded. It is turtles, and then it is Genjii
`),this.code=1;try{return await this.run(LZ(J),Z)}catch($){if($ instanceof XJ)return Z.err(`sh: ${$.message}
`),this.code=2;if($ instanceof DJ)return this.code=141;throw $}}async run(J,Z){if(++this.ran%40===0)await this.io.sleep(0);if(this.io.stopped())throw new zJ;switch(J.t){case"list":{let $=!1;for(let{node:X,then:V}of J.items){if(!$)await this.run(X,Z);$=V==="&&"?this.code!==0:V==="||"?this.code===0:!1}return this.code}case"sub":return this.run(J.body,{...Z,level:{...Z.level,env:new Map(Z.level.env)}});case"for":{let $=(await Promise.all(J.words.map((X)=>this.expand(X,Z)))).flat();for(let X of $.slice(0,WZ))Z.level.env.set(J.name,X),await this.run(J.body,Z);return this.code}case"while":for(let $=0;$<WZ;$++){if(await this.run(J.test,Z)===0===J.until)return this.code=0;await this.run(J.body,Z),await this.io.sleep(12)}return Z.err(`sh: that is enough of that
`),this.code=1;case"if":if(await this.run(J.test,Z)===0)return this.run(J.yes,Z);return J.no?this.run(J.no,Z):this.code=0;case"pipe":{let $=J.parts.map((B)=>B.t==="cmd"&&B.redirects.length===0&&B.words.length===1&&B.words[0].length===1?B.words[0][0].text:""),X=$.every((B)=>B&&typeof this.which(B,Z.level)==="string")?await this.programs.get("|")?.(this.call("|",$,Z,Z.level)):void 0;if(typeof X==="number")return this.code=X;let V=Z.stdin;for(let[B,K]of J.parts.entries()){if(B===J.parts.length-1){await this.run(K,{...Z,stdin:V});break}let C="";try{await this.run(K,{...Z,level:{...Z.level,env:new Map(Z.level.env)},stdin:V,tty:!1,out:(G)=>{if(C+=G,C.length>IJ)throw new DJ}})}catch(G){if(!(G instanceof DJ))throw G}V=C}if(J.not)this.code=this.code===0?1:0;return this.code}case"cmd":return this.code=await this.command(J.words,J.redirects,Z)}}async command(J,Z,$){let X=new Map,V=0;for(;V<J.length;V++){let D=J[V],M=D[0].quoted?null:/^([A-Za-z_]\w*)=/.exec(D[0].text);if(!M)break;let A=[{...D[0],text:D[0].text.slice(M[0].length)},...D.slice(1)];X.set(M[1],(await this.expand(A,$)).join(" "))}let B=[];for(let D of J.slice(V))B.push(...await this.expand(D,$));let{stdin:K,out:C,err:G,tty:Y}=$,P=[];for(let D of Z){if(D.op==="2>&1"){G=C;continue}let M=(await this.expand(D.to,$)).join(" ");if(D.op==="<"){let W=this.read(M,$.level);if(W instanceof Error)return $.err(`sh: ${M}: ${W.message}
`),1;K=W;continue}let A=this.at(M,$.level),F=typeof A!=="string"?A.kind==="dir"?"Is a directory":u(A,$.level.user,2)?null:"Permission denied":null;if(F)return $.err(`sh: ${M}: ${F}
`),1;let N={path:M,append:D.op.endsWith(">>"),text:""};P.push(N);let T=(W)=>{if(N.text+=W,N.text.length>IJ)throw new DJ};if(D.op!=="2>"&&D.op!=="2>>")C=T,Y=!1;if(D.op.startsWith("2")||D.op==="&>")G=T}let q=0;try{if(B.length===0)for(let[D,M]of X)$.level.env.set(D,M);else{let D=new Map([...X.keys()].map((M)=>[M,$.level.env.get(M)]));for(let[M,A]of X)$.level.env.set(M,A);try{q=await this.exec(B,{...$,stdin:K,out:C,err:G,tty:Y})}finally{for(let[M,A]of D)if(A===void 0)$.level.env.delete(M);else $.level.env.set(M,A)}}}catch(D){if(!(D instanceof DJ)||P.length===0)throw D;q=1}for(let D of P){let M=this.write(D.path,D.text,D.append,$.level);if(!M)continue;$.err(`sh: ${D.path}: ${M}
`),q=1}return q}call(J,Z,$,X){return{name:J,args:Z,stdin:$.stdin,out:$.out,err:$.err,tty:$.tty,level:X,sh:this,io:this.io,run:(V,B=X)=>this.exec(V,{...$,level:B,deep:$.deep+1}),script:(V,B=X)=>this.script(V,{...$,level:B,deep:$.deep+1}),hear:async(V)=>{let B="",K=(C)=>void(B=(B+C).slice(0,IJ));return await this.exec(V,{...$,level:X,stdin:null,out:K,err:K,tty:!1,deep:$.deep+1}),B}}}async exec(J,Z){if(Z.deep>24)return Z.err(`sh: maximum nesting level exceeded. It is turtles, and then it is Genjii
`),1;let[$,...X]=J,V=(Y,P)=>Y(this.call(t($),X,Z,P)),B=this.programs.get(`:${$}`);if(B)return await V(B,Z.level)??0;let K=this.which($,Z.level);if(typeof K==="string"){if(K!=="command not found")Z.err(`sh: ${$}: ${K}
`);else return await V(this.programs.get("?"),Z.level)??127;return K==="Permission denied"?126:127}if(K.file.kind==="dir")return Z.err(`sh: ${$}: Is a directory
`),126;if(!u(K.file,Z.level.user,1))return Z.err(`sh: ${$}: Permission denied
`),126;let C=K.file.mode&_J&&!F0.has(K.file.prog??"")?{...Z.level,user:K.file.owner,env:new Map(Z.level.env)}:Z.level;if(K.file.prog){let Y=this.programs.get(K.file.prog);return Y?await V(Y,C)??0:127}let G=new Map(C.env);return X.forEach((Y,P)=>G.set(String(P+1),Y)),G.set("0",$).set("#",String(X.length)).set("@",X.join(" ")),this.script(a(K.file),{...Z,level:{...C,env:G},deep:Z.deep+1})}recall(J){let Z=!0,$=J.replace(/(^|\s)!(!|\d+|-\d+|[A-Za-z]\w*)/g,(X,V,B)=>{let K=this.history,C=B==="!"?K[K.length-1]:/^-/.test(B)?K[K.length+Number(B)]:/^\d/.test(B)?K[Number(B)-1]:[...K].reverse().find((G)=>G.startsWith(B));if(C===void 0)Z=!1;return V+(C??"")});return Z?$:null}complete(J){let Z=Math.max(J.lastIndexOf(" "),J.lastIndexOf("|"),J.lastIndexOf(";"),J.lastIndexOf(">"))+1,$=J.slice(Z),X=/(^|[|;&(]\s*|sudo\s+)$/.test(J.slice(0,Z).trimStart()),{level:V}=this;if(X&&!$.includes("/")){let G=new Set([...this.programs.keys()].filter((Y)=>Y.startsWith(":")).map((Y)=>Y.slice(1)));for(let Y of(V.env.get("PATH")??"").split(":")){let P=this.at(Y,V);if(typeof P!=="string"){for(let[q,D]of s(P))if(!D.unlisted)G.add(q)}}return{from:Z,options:[...G].filter((Y)=>/^\w/.test(Y)&&Y.startsWith($)).sort()}}let B=$.lastIndexOf("/")+1,K=$.slice(B),C=this.at($.slice(0,B).replace(/^~/,V.env.get("HOME")??"/")||".",V);if(typeof C==="string"||C.kind!=="dir"||!u(C,V.user,4))return{from:Z,options:[]};return{from:Z,options:[...s(C)].filter(([G,Y])=>!Y.unlisted&&G.startsWith(K)&&(K.startsWith(".")||!G.startsWith("."))).map(([G,Y])=>$.slice(0,B)+G+(Y.kind==="dir"?"/":"")).sort()}}}var I0=600,j0={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Enter:"enter",Escape:"esc",Tab:"tab",Backspace:"back",Delete:"del",Home:"home",End:"end",PageUp:"pgup",PageDown:"pgdn"},L0=["ls /home/koishi","cat /home/koishi/hello","cd /home/koishi","who is behind you","echo hello","mv me closer","man koishi","gap somewhere nice","ps | grep me"],TZ=[" (are you still there?)"," # that is a nice thing to type"," && look behind you"," please"," # I like this part"," | hug"];function W0(J){let Z=j0[J.key]??(/^F\d+$/.test(J.key)?J.key.toLowerCase():[...J.key].length===1?J.key:null);if(Z===null||J.metaKey||J.altKey&&!J.ctrlKey&&Z.length>1)return null;return J.ctrlKey&&!J.altKey?`^${Z.toLowerCase()}`:Z}class nJ{frame;el=document.createElement("div");shell;running="sh";busy=!1;glass=document.createElement("div");prompt=document.createElement("span");input=document.createElement("input");line=null;paint="";stop=!1;dead=!1;wake=null;answer=null;back=0;draft="";tabbed="";seek="";reading=null;heard=[];hear=null;cover=null;constructor(J,Z){this.frame=J;let{el:$,glass:X,prompt:V,input:B}=this;$.className="pane",X.className="glass",X.setAttribute("aria-live","polite");for(let[C,G]of Object.entries({autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"send","aria-label":"Command","data-1p-ignore":"","data-lpignore":"true"}))B.setAttribute(C,G);let K=document.createElement("label");K.append(V,B),X.append(K),$.append(X),B.addEventListener("keydown",(C)=>this.key(C)),B.addEventListener("input",()=>{if(!this.reading&&!J.armed())return;let C=this.reading?B.value:B.value.slice(-1);this.put(this.reading?"":B.value.slice(0,-1));for(let G of C)if(!J.takes(this,G))this.feed(G)}),X.addEventListener("click",()=>{if(String(getSelection()??""))return;J.chosen(this),this.focus()}),this.shell=new lJ(Z.root,Z.programs,this.io(),Z.user,Z.cwd,Z.env),this.ready()}focus(){if(this.input.focus({preventScroll:!0}),!this.cover)this.down()}blur(){this.input.blur()}holds(J){return J===this.input}get typed(){return this.holds(document.activeElement)&&this.input.value!==""}get keys(){return this.reading}kill(){if(this.dead)return;this.dead=this.stop=!0,this.reply(null),this.hear?.(null),this.wake?.(),this.el.remove()}show(J){if(this.cover?.remove(),this.cover=null,J===null)return;this.cover=document.createElement("div"),this.cover.className="cover";for(let Z of J.split(`
`)){let $=document.createElement("div");this.fill($,Z||" "),this.cover.append($)}this.el.append(this.cover)}get covered(){return this.cover!==null}scroll(J){this.glass.scrollBy(0,this.glass.clientHeight*J)}cols(){let J=document.createElement("span");J.textContent="0".repeat(20),this.glass.append(J);let Z=J.getBoundingClientRect().width/20;return J.remove(),Math.max(20,Math.floor((this.glass.clientWidth-20)/(Z||8)))}rows(){let J=this.prompt.parentElement.getBoundingClientRect().height||parseFloat(getComputedStyle(this.glass).lineHeight)||18;return Math.max(6,Math.floor((this.glass.clientHeight-18)/Math.min(J,26))-1)}key(J){if(J.isComposing)return;this.touchedAt=performance.now();let Z=W0(J);if(Z!==null&&this.frame.takes(this,Z))return J.preventDefault();if(this.reading){if(Z===null)return;if(J.preventDefault(),Z==="^c")this.interrupt();else this.feed(Z);return}let{input:$}=this,X=J.key.toLowerCase();if(J.key!=="Tab")this.tabbed="";if(J.ctrlKey&&!J.altKey&&!J.metaKey){let V=$.selectionStart??0;if(X==="c"&&(String(getSelection()??"")||$.selectionStart!==$.selectionEnd))return;if(X==="c")this.interrupt();else if(X==="d"){if($.value)return;if(this.answer)this.reply(null);else if(!this.busy)this.enter("exit")}else if(X==="l")this.clear();else if(X==="a")$.setSelectionRange(0,0);else if(X==="e")$.setSelectionRange($.value.length,$.value.length);else if(X==="u")this.put($.value.slice(V),0);else if(X==="k")this.put($.value.slice(0,V),V);else if(X==="r"){this.seek||=$.value;let B=this.shell.history,K=B.length-this.back-1;while(K>=0&&!B[K].includes(this.seek))K--;if(K>=0)this.back=B.length-K,this.put(B[K])}else return;if(X!=="r")this.seek="";J.preventDefault();return}if(this.seek="",J.key==="Enter")this.send();else if(J.key==="Tab")this.tab();else if(J.key==="ArrowUp")this.older(1);else if(J.key==="ArrowDown")this.older(-1);else if(J.key==="PageUp"||J.key==="PageDown")this.scroll(J.key==="PageUp"?-0.8:0.8);else if(J.key==="Escape")$.blur();else if(J.key==="`"&&!$.value&&!this.busy)this.frame.hide();else return;J.preventDefault()}feed(J){if(!this.reading)return this.type(J);if(this.hear)this.hear(J);else if(this.heard.length<24)this.heard.push(J)}press(J){if(this.reading)return J==="^c"?this.interrupt():this.feed(J);if(J==="tab")this.tab();else if(J==="up")this.older(1);else if(J==="down")this.older(-1);else if(J==="enter")this.send();else if(J==="^c")this.interrupt();else if(J==="space")this.type(" ");else if(J.length===1)this.type(J)}send(){this.ghosted=!1;let J=this.input.value;if(this.put(""),this.answer)this.reply(J);else if(!this.busy)this.enter(J);else return;this.frame.entered(this,J)}said(J){if(this.answer)this.reply(J);else if(!this.busy)this.enter(J)}async haunt(J){for(let Z of J){for(let $=1;$<=Z.length&&!this.dead;$++)this.put(Z.slice(0,$)),await new Promise((X)=>setTimeout(X,70+Math.random()*120));if(await new Promise(($)=>setTimeout($,500)),this.dead)return;if(this.put(""),!this.busy)await this.enter(Z);await new Promise(($)=>setTimeout($,1300))}}put(J,Z=J.length){this.input.value=J,this.input.setSelectionRange(Z,Z)}type(J){let{input:Z}=this,$=Z.selectionStart??Z.value.length;this.put(Z.value.slice(0,$)+J+Z.value.slice(Z.selectionEnd??$),$+J.length)}interrupt(){if(this.busy){this.stop=!0,this.reply(null),this.hear?.(null),this.wake?.();return}this.print(`${this.prompt.textContent}${this.input.value}^C
`),this.put(""),this.back=0}older(J){if(this.busy)return;let{history:Z}=this.shell;if(this.back===0)this.draft=this.input.value;this.back=Math.max(0,Math.min(Z.length,this.back+J)),this.put(this.back===0?this.draft:Z[Z.length-this.back])}tab(){if(this.busy)return;let{input:J}=this,Z=J.value.slice(0,J.selectionStart??void 0),$=J.value.slice(Z.length),{from:X,options:V}=this.shell.complete(Z);if(V.length===0)return;let B=V[0];for(let C of V)while(!C.startsWith(B))B=B.slice(0,-1);let K=Z.slice(0,X)+B+(V.length===1&&!B.endsWith("/")?" ":"");if(K!==Z)this.put(K+$,K.length);else if(this.tabbed===Z)this.print(`${this.prompt.textContent}${Z}
${V.slice(0,60).map((C)=>C.replace(/(.)\/$/,"$1").replace(/^.*\//,"")).join("  ")}
`);this.tabbed=K}async enter(J){let{shell:Z}=this;this.print(`${this.prompt.textContent}${J}
`),this.back=0;let $=J.includes("!")?Z.recall(J):J;if($===null)return this.print(`sh: ${J.trim()}: event not found. Keine has looked
`);if($!==J)this.print(`${$}
`);if(!$.trim())return;if(Z.history[Z.history.length-1]!==$)Z.history.push($);if(Z.history.length%14===9)Z.history.push("echo hello");this.busy=!0,this.stop=!1,this.running=/^\s*(?:sudo\s+)?([\w.-]+)/.exec($)?.[1]?.slice(0,12)??"sh",this.prompt.textContent="";try{await Z.line($)}catch{this.print(`sh: Segmentation fault (core dumped). Youmu is on her way with a broom
`)}if(this.busy=!1,this.running="sh",this.dead)return;this.ready()}ready(){let{user:J,cwd:Z,env:$}=this.shell.level,X=$.get("HOME")??"/";if(this.line?.textContent)this.line=null;this.el.classList.remove("taken"),this.input.classList.remove("hush"),this.prompt.textContent=`${J}@kappa-tty:${Z===X||X!=="/"&&Z.startsWith(`${X}/`)?`~${Z.slice(X.length)}`:Z}${J==="root"?"#":"$"} `,this.down()}reply(J){let Z=this.answer;this.answer=null,Z?.(J)}down(){this.glass.scrollTop=this.glass.scrollHeight}clear(){while(this.glass.childElementCount>1)this.glass.firstElementChild.remove();this.line=null}print(J){if(this.dead)return;let Z=document.createDocumentFragment(),$=this.glass.lastElementChild;J.replace(/\r/g,"").split(`
`).forEach((X,V,B)=>{if(V>0){if(!this.line)this.newLine(Z);this.line=null}if(X&&V===B.length-1&&!X.replace(/\x1b\[[\d;]*m/g,""))this.fill(document.createElement("div"),X);else if(X||V<B.length-1){if(!this.line)this.newLine(Z);this.fill(this.line,X)}}),this.glass.insertBefore(Z,$);while(this.glass.childElementCount>I0)this.glass.firstElementChild.remove();this.down()}newLine(J){this.line=document.createElement("div"),J.append(this.line)}fill(J,Z){Z.split(/\x1b\[([\d;]*)m/).forEach(($,X)=>{if(X%2===1){let K=$.split(";").pop();this.paint=/^(7|3[1-5]|90)$/.test(K)?`c${K}`:"";return}let V=$.replace(/[\x00-\x08\x0b-\x1f\x7f]/g,"·");if(!V)return;let B=document.createElement("span");B.className=this.paint,B.textContent=V,J.append(B)})}io(){return{out:(J)=>this.print(J),clear:()=>this.clear(),up:(J)=>{this.line=null;for(let Z=0;Z<J&&this.glass.childElementCount>1;Z++)this.glass.lastElementChild.previousElementSibling.remove()},cols:()=>this.cols(),rows:()=>this.rows(),cursor:(J)=>this.el.classList.toggle("taken",!J),stopped:()=>this.stop,shut:()=>{this.clear(),this.frame.over(this)},mux:(J)=>this.frame.cut(this,J),read:(J)=>{this.reading=J,this.heard.length=0,this.put(""),this.el.classList.toggle("raw",J!==null),this.frame.keys(this,J)},key:(J)=>new Promise((Z,$)=>{if(this.stop)return $(new zJ);let X=this.heard.shift();if(X!==void 0)return Z(X);let V=J===void 0?0:setTimeout(()=>this.hear?.(null),J);this.hear=(B)=>{if(clearTimeout(V),this.hear=null,this.stop)$(new zJ);else Z(B)}}),sleep:(J)=>new Promise((Z,$)=>{let X=()=>{if(clearTimeout(V),this.wake=null,this.stop)$(new zJ);else Z()},V=setTimeout(X,J);this.wake=X}),ask:(J,Z=!1)=>new Promise(($,X)=>{if(this.stop)return X(new zJ);this.prompt.replaceChildren(),this.fill(this.prompt,J),this.paint="",this.input.classList.toggle("hush",Z),this.down(),this.answer=(V)=>{let B=this.prompt.textContent??"";if(this.prompt.replaceChildren(),this.input.classList.remove("hush"),this.stop)return X(new zJ);this.print(`${B}${Z||V===null?"":V}
`),$(V)}})}}touchedAt=0;ghosted=!1;ghost(J){let{input:Z}=this;if(this.busy||this.ghosted||document.activeElement!==Z||Z.value.trim().length<2||J-this.touchedAt<2600)return;if(this.ghosted=!0,Math.random()<0.55)return;let $=Z.value,X=L0.find((K)=>K.startsWith($)&&K!==$)?.slice($.length)??TZ[Math.floor(Math.random()*TZ.length)],V=0,B=()=>{if(Z.value!==$+X.slice(0,V)||V>=X.length)return;this.put($+X.slice(0,++V)),setTimeout(B,90+Math.random()*130)};B()}}var T0=[f,k,$J,ZJ],EZ={"":"tar",z:"gzip",j:"bzip2",J:"xz"},VJ=(J,Z,$=2)=>(J.err(`tar: ${Z}
`),$),OZ=async(J)=>{let Z=J.args[0]??"",$=J.args.slice(1);if(Z==="--help"||Z==="")return VJ(J,"You must specify one of the '-ctx' options. You have ten seconds. Mystia is holding the bomb");let X=Z.replace(/^-+/,""),V=[...X].find((D)=>"ctx".includes(D)),B=X.includes("v"),K=[...X].find((D)=>"zjJ".includes(D))??"";if(!V||/[^ctxzjJvfa]/.test(X))return VJ(J,`invalid option -- '${X}'. Nobody has ever got these right the first time`);if(!X.includes("f"))return VJ(J,V==="c"?"Refusing to write archive contents to terminal (missing -f option?)":"Refusing to read archive contents from terminal (missing -f option?)");let C=$.shift();if(!C)return VJ(J,"option requires an argument -- 'f'");let{level:G}=J;if(V==="c"){if($.length===0)return VJ(J,"Cowardly refusing to create an empty archive. Reimu does it every New Year, with the donation box");let D=new Map;for(let A of $){let F=J.sh.at(A,G);if(typeof F==="string")return VJ(J,`${A}: Cannot stat: ${F}`);if(F.kind!=="dir"&&!u(F,G.user,4))return VJ(J,`${A}: Cannot open: Permission denied`);if(B)J.out(`${A}
`);D.set(t(m(G.cwd,A)).replace(/^\/$/,"root"),jJ(F,G.user))}if(m(G.cwd,C)==="/dev/null")return 0;let M=J.sh.put(m(G.cwd,C),{...L(NZ(C,K),G.user),pack:{how:K,kids:D}},G);return M?VJ(J,`${C}: Cannot open: ${M}`):0}let Y=J.sh.at(C,G);if(typeof Y==="string")return VJ(J,`${C}: Cannot open: ${Y}`);if(!Y.pack)return VJ(J,"This does not look like a tar archive. It looks like you have woken it up");if(K&&K!==Y.pack.how)return J.err(`${EZ[K]}: stdin: not in ${EZ[K]} format
`),VJ(J,"Child returned status 1. (file says what it is. x and f alone will do, too)");let P=(D,M)=>{for(let[A,F]of D)if(J.out(`${M}${A}${F.kind==="dir"?"/":""}
`),F.kind==="dir")P(s(F),`${M}${A}/`)};if(V==="t")return P(Y.pack.kids,""),0;let q=$[0]==="-C"&&$[1]?m(G.cwd,$[1]):G.cwd;if(B)P(Y.pack.kids,"");for(let[D,M]of Y.pack.kids){let A=J.sh.put(m(q,D),jJ(M,G.user),G);if(A)return VJ(J,`${D}: Cannot open: ${A}`)}return 0};function NZ(J,Z){let $=J.length*7919+Z.length;return`${{z:"\x1F\b",j:"BZh91AY",J:"ý7zXZ"}[Z]??"ustar"} ${Array.from({length:180},()=>String.fromCharCode(33+(($=$*1103515245+12345&2147483647)>>16)%90)).join("")}
`}var RJ=(J,Z,$)=>({...L(NZ(J,Z),"student"),pack:{how:Z,kids:new Map(Object.entries($))}}),SZ=()=>RJ("present","z",{"present.tar.bz2":RJ("present2","j",{"present.tar.xz":RJ("present3","J",{"READ-THIS-BEFORE-SHAKING":L(`Marisa wrapped it. She says that this is how one wraps things where she comes from: again, and again, and then once more.
`,"student"),present:g({"to-you.txt":L(`To whoever has read the manual page of tar,

There are nine of you. This is for all nine.
It is not much. It is the weather.

  ./shake-me

  -- Genjii (by dictation. Flippers, you know)
`,"student"),socks:L(`A pair. One of them is in /lost+found and is damp.
`,"student"),"shake-me":{...L("","student",420),prog:"(snow",text:`#!/bin/sh
echo 'It rattles, and stays as it is. It is waiting to be allowed to.'
`}},"student")})})}),E0=[["cirno",`Dear Sannta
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
`]],A0=[[/bug|compile|segfault|crash|build|deploy/i,`It is a missing semicolon, or it is DNS. One of those is under your pillow.
`],[/sleep|nap|rest|tired/i,`Granted. Close the terminal first. Yes, this one.
`],[/vim?\b|emacs/i,`I bring presents. I do not take sides.
`],[/love|girlfriend|boyfriend|friend/i,`I cannot wrap those. But there are people out there on the grass, and one of them has just looked this way.
`],[/money|rich|coin|gpu|ram\b/i,`Reimu wrote first. You are number two on the list.
`],[/peace|world/i,`Every year somebody asks for that. I carry it all the way round, and nobody signs for it. I shall try again tonight.
`],[/cat|neko|nya/i,`There is one in a box behind the bus stop. It says it is a shikigami. Good luck.
`],[/root|sudo/i,`Being on the nice list is not the same as being on the sudoers list. Reimu keeps the other one.
`],[/snow/i,`Look outside.
`]],AZ=[`I have read it twice. It is on the sleigh. The sleigh is slow.
`,`I had to look that up. We do not stock it. I have put in something round instead.
`,`That is the nicest handwriting I have seen today, and it is a monospace font.
`],O0=25000;function gZ(J){let Z=new Map,$=new Map([["README",L(`One letter each, please. He reads slowly, and he does read them.
The answer comes back into the same box.
`)]]);for(let[X,V]of E0)$.set(X,L(V,X));return{box:{...g({},"root",1023),kids:$},see:(X)=>{for(let[V,B]of[...$]){if(B.owner!=="student"||B.kind!=="file"||$.has(`re-${V}`))continue;let K=a(B),C=Z.get(B);if(!K.trim())continue;if(C===void 0)Z.set(B,X);else if(X-C>O0){if(Z.delete(B),$.set(`re-${V}`,L(`${J.name()},

${A0.find(([G])=>G.test(K))?.[1]??AZ[K.length%AZ.length]}
  -- G., over the lake, ${p(J.minute())}
`,"genjii")),/snow/i.test(K))J.snow();J.note(`Something heavy and slow lands on the roof, thinks, and leaves again. re-${V} is in the letter-box.`)}}}}}async function vZ(J){let X=(V)=>{let B=Math.sin(V*47.3)*1375.5;return B-Math.floor(B)};J.io.read(["q"]);try{for(let V=0;V<90;V++){let B=[`${" ".repeat(12)}${V%6<3?k("*"):f("*")}`];for(let K=0;K<9;K++){let C=" ".repeat(12-Math.ceil(K*0.9));for(let G=0;G<Math.ceil(K*0.9)*2+1;G++){let Y=K*31+G,P=X(Y)<0.24;C+=P&&Math.floor(V/5+X(Y+3)*4)%3?T0[Math.floor(X(Y+7)*4)]("o*O@"[Y%4]):y(P?".":K%3===2?"^":"/\\"[G%2])}B.push(C)}if(B.push(`${" ".repeat(11)}|9|`,E("   (Nitori: all of it is on one wire. If one goes out, touch NOTHING.)")),V>0)J.io.up(B.length);if(J.io.out(`${B.join(`
`)}
`),await J.io.key(150)!==null)break}}finally{J.io.read(null)}}async function xZ(J,Z){let $=J.io.cols(),X=["                       ___        ","  \\|/                 (   )__     ","  (o_o)______________ |     |_)   "," /(_____)~ ~ ~ ~ ~ ~ \\_________/  ","  ^^  ^^             =========/   "].map((K)=>[...K].reverse().map((C)=>({"/":"\\","\\":"/","(":")",")":"("})[C]??C).join("").replace("|     |","|goods|")),V=X[0].length,B=!1;J.io.cursor(!1);try{for(let K=-V;K<$+2;K++){let G=Array.from({length:8},(Y,P)=>Array.from({length:$},(q,D)=>(D*7+P*13-Math.floor(K/2))%29===0?".":" ").join("")).map((Y,P)=>{let q=X[P-2];if(!q)return E(Y);let D=Math.max(0,K);return`${E(Y.slice(0,D))}${k((K<0?q.slice(-K):q).slice(0,$-D))}${E(Y.slice(Math.min($,K+V)))}`});if(J.io.clear(),J.io.out(`${G.join(`
`)}
`),!B&&K+V>=$)B=!0,Z();await J.io.sleep(70)}}finally{J.io.cursor(!0)}J.out(E(`You meant sleigh.
`))}var l=(J,Z,$=1)=>(J.err(`${J.name}: ${Z}
`),$),yZ=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],N0=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],HJ=(J)=>String(J).padStart(2,"0"),S0=9000,bZ=["homework (due)","homework (overdue)","was that wave meant for me","left the rice cooker on",'said "you too" to the waiter',"library books, nine","pudding, whose","is that a new noise","everybody else seems to know","the thing from four years ago","the thing from four years ago, again","did I lock it"],g0={"01-january":`Resolutions: (see 12-december, they are the same ones)
`,"02-february":`beans
`,"03-march":`(it was borrowed)
`,"04-april":`Somebody new sat down in the third row. They were afraid of the ducks.
`,"05-may":`nothing happened. It was lovely
`,"06-june":`rain. Kero.
`,"07-july":`wishes on bamboo, 1 set. Not yet processed
`,"08-august":`A watermelon was split. It was a jizo's hat
`,"09-september":`9
`,"10-october":`all the gods were away and nobody noticed for nine days
`,"11-november":`leaves: 1 heap (Aki, Aki, Reimu's broom)
`,"12-december":`a turtle with a beard
(this file is still being written)
`};function kZ(J){let Z=J.turn();if(!Z)return{};return{[`${Z.year-1}.tar`]:RJ(String(Z.year-1),"",Object.fromEntries(Object.entries(g0).map(([$,X])=>[$,L(X,"student")]))),[String(Z.year)]:{...g(()=>new Map(Object.entries((J.turn()?.left??0)>0?{}:{README:L(`This directory intentionally left blank.
It is for you to fill in.
`,"student")})),"student"),chmod:()=>"Read-only until midnight. Everybody tries"}}}var hZ=()=>g(Object.fromEntries(Array.from({length:108},(J,Z)=>[`worry.${Z+1}`,L(`${bZ[Z*5%bZ.length]}
`,"student")])),"student");function uZ(J,Z){let $=!1,X=!1,V=()=>J.turn()??{left:0,year:0},B=(G,Y)=>{let P=Z.get(G)??Z.get("?");Z.set(G,(q)=>{let D=J.turn()?Y(q,P):"was";return D==="was"?P(q):D})},K=()=>{let{left:G,year:Y}=V();if($)return`Sat Jan  1 00:00:${HJ(new Date().getSeconds())} GST 19${Y-1900}`;if(G<=0&&G>-S0)return`${yZ[new Date(Y-1,11,31).getDay()]} Dec 31 23:59:60 GST ${Y-1}   ${E("(Sakuya has put one in. She does that)")}`;let P=new Date(new Date(Y,0,1).getTime()-G);return`${yZ[P.getDay()]} ${N0[P.getMonth()]} ${String(P.getDate()).padStart(2)} ${HJ(P.getHours())}:${HJ(P.getMinutes())}:${HJ(P.getSeconds())} GST ${P.getFullYear()}`};B("date",(G)=>{let Y=G.args.findIndex((A)=>/^(-s|--set)/.test(A)),P=Y<0?"":`${G.args[Y].replace(/^(-s|--set=?)/,"")} ${G.args.slice(Y+1).join(" ")}`.trim(),{year:q,left:D}=V();if(Y<0)return G.args.length>0?"was":G.out(`Day ${J.day()+1} of term, ${p(J.minute())} GST (Gensokyo Standard Tea)
On the wall: ${K()}
`);let M=Number(/\b(\d{4})\b/.exec(P)?.[1]??0);if(!M||G.level.user!=="root")return"was";if(M===1999||M===2000)return $=!$,J.shake(),G.out($?`Sat Jan  1 00:00:00 GST 19${q-1900}
${E("(Nitori wrote this in 1974. Two digits were plenty.)")}
All cucumbers are 1${String(q).slice(1,3)} years past their date. The rice cooker thinks it is an abacus. Nothing else has noticed.
`:`${K()}
(That is better. The rice cooker says sorry.)
`);if(M>=q&&D>0)return l(G,`${M}: one does not push in. There is a queue, and it is for noodles`);if(M<q)return l(G,`${M}: Keine has eaten that one`);return G.out(`It is ${q} already. You may stop.
`)}),B("cal",(G)=>{let{year:Y,left:P}=V(),q=P<=0,D=new Date(Y-(q?0:1),q?0:11,1).getDay(),M=q?1+Math.floor(-P/86400000):31-Math.floor(P/86400000),A=(F)=>F<1||F>31?"   ":` ${F===M?f(String(F).padStart(2)):F<M?E(q?String(F).padStart(2):" x"):String(F).padStart(2)}`;G.out(`      ${q?"睦月 / First Month":"師走 / Twelfth Month"}, ${Y-(q?0:1)}
 Su Mo Tu We Th Fr Sa
${[0,1,2,3,4,5].map((F)=>Array.from({length:7},(N,T)=>A(F*7+T+1-D)).join("")).filter((F)=>F.trim()).join(`
`)}
     ${E(q?"(Nothing has been spilt on it yet.)":"(They used up nearly all of it.)")}
`)}),B("uptime",(G)=>G.out(` ${p(J.minute())}  up since the barrier went up (1885),  ${V().year-1885-(V().left>0?1:0)} years, none of them restarted,  load average: soba, soba, soba
`)),B("nice",(G)=>G.args.length>0?"was":(G.out(`${k("NICE  WHO           WHY")}
${y("  20  reimu       ")}  ${E("it is New Year. She swept, she smiled, and there is sweet sake. The box is next to it")}
${y("  19  everybody   ")}  ${E("has bought noodles for somebody")}
${f(" -20  the pot     ")}  ${E("is empty")}
${E("(good until the 3rd)")}
`),0)),B("sleep",(G)=>{if(!/^(until|til|--until)$/.test(G.args[0]??"")||!/^(midnight|00:00|0:00|\d{4})$/.test(G.args[1]??""))return"was";if(V().left<=0)return l(G,"you have slept through it. It was good. There were fireworks");return G.run(["countdown"])}),Z.set("countdown",async(G)=>{if(!J.turn())return l(G,"to what?");for(let Y=0;Y<7200&&V().left>0;Y++){let P=Math.ceil(V().left/1000),q=Math.floor(P/3600);if(!G.tty)return G.out(`${P}
`),0;G.io.clear(),await G.run(["figlet",P<=60?String(P):`${q>0?`${q}:`:""}${HJ(Math.floor(P/60)%60)}:${HJ(P%60)}`]),G.out(E(P<=10?`Aloud, please.
`:P<=60?`You could go outside. You could count with somebody.
`:`until the year is over. (Ctrl-C to let it do that by itself)
`)),await G.io.sleep(Math.max(60,Math.min(1000,V().left%1000||1000)))}if(G.tty)G.io.clear();return await G.run(["figlet",String(V().year)]),G.out(`Happy New Year. You spent the turn of it in a terminal. So did we.
  -- N.
`),J.fireworks(3),0}),Z.set("at",(G)=>{if(!J.turn())return l(G,"Garbled time. Sakuya has it");let Y=G.args.filter((D)=>!D.startsWith("-")).join(" "),P=(G.stdin??"").trim(),{left:q}=V();if(!/^(midnight|00:00|0:00)$/.test(Y))return l(G,"Garbled time. The only one anybody wants tonight is 'midnight'");if(!P)return l(G,"and do what? For example: echo hello | at midnight");if(q<=0)return l(G,"refusing to create job destined in the past");if(q>2147483647||X)return l(G,"there is one in there already, and it is asleep");return X=!0,G.err(`job 108 at ${K()}
`),setTimeout(()=>{X=!1;let D=J.who("me");if(D)J.mutter(D,P.replace(/\x1b\[\d+m/g,"").replace(/^echo\s+/,""))},q+400),0});let C=(G)=>{let Y=G.args.filter((P)=>!P.startsWith("-")).pop()??"";if(/moon|eirin|kaguya/.test(Y))return l(G,'moon: no eclipse, no server suitable for synchronisation found. Kaguya answers, but only with "now"');if(/sakuya|mansion/.test(Y))return G.out(`adjust time server sakuya offset -9.000000 sec
(She has moved your chair as well.)
`),0;return G.out(`     remote      refid   st  when  poll  offset
${["*sakuya        .STOP.   0     -     1   +0.000","+keine         .BELL.   1    45    45   +0.200","-meiling       .NAP.    9   7 h     -  -25200.","-kaguya        .INF.   16     -     -     inf","xcirno         .9.      9     9     9   +9.999"," reimu         .TEA.    2     ?     ?   when it is ready"].join(`
`)}
${E("(x: falseticker. She is very sure, though.)")}
`),0};for(let G of["ntpdate","ntpq","chronyc","timedatectl"])B(G,(Y)=>C(Y));B("incidentctl",(G)=>{if(!G.args.some((A)=>/^(\d{4}|year)(\.service)?$/.test(A)))return"was";let{year:Y,left:P}=V(),q=G.args.find((A)=>!A.startsWith("-")),D=`${Y-1}.service`,M=P<=0;if(q==="status")return G.out(`${(M?E:y)("(o)")} ${M?`${Y}.service - A New One`:`${D} - This One`}
     Active: ${y("active (running)")} since Jan 1 00:00:00
   Main PID: 1 (yukari, asleep)
      Tasks: ${M?"none yet":"12 (11 finished)"}
     Memory: Akyuu
${M?"":`
${E(`${D}: Scheduled for stop at midnight. No restart policy.`)}
`}`),0;if(q==="restart")return l(G,`Job for ${D} failed: once was enough. See 'journalctl -xe', or a friend`);if(q==="stop")return M?l(G,`Unit ${D} not loaded. It is a memory now`):l(G,`${D}: it stops by itself, if one waits`);if(q==="start")return M?(G.out(`${Y}.service: already running. Run after it!
`),0):l(G,`${Y}.service: condition check resulted in midnight being skipped. Not yet`);if(q==="enable")return G.out(`Created symlink you -> somebody-who-gets-up-early.
(removed again on Jan 4)
`),0;return l(G,`Unknown operation ${q}. Try incidentctl, that one is real`)}),B("git",(G)=>{let{year:Y,left:P}=V(),[q,...D]=G.args,M=/(?:-a?m|--message)[ =]?(.*)/.exec(D.join(" "))?.[1];if(q==="commit"&&M&&/new year/i.test(M)){if(P>0)return l(G,`pre-commit hook: it is still ${Y-1}. (Keine wrote the hook.)`);return J.fireworks(1),G.out(`[main ${(Y*7919).toString(16)}] ${M.replace(/["']/g,"")}
 1 planet changed, 1 insertion(+), 1 deletion(-)
`),0}if(q==="push")return l(G,"change freeze until Jan 4. Not even Marisa. ESPECIALLY not Marisa");if(q==="tag")return G.out(`${Y-1}   ${E('(annotated: "good enough")')}
${P>0?"":`${Y}-rc1
`}`),0;if(q==="merge"&&D[0]===String(Y))return l(G,`CONFLICT (content): both modified: you
Automatic merge failed; sleep on it and then commit the result`);if(q==="rebase")return l(G,`cannot rebase onto ${Y-1}: you may look at it, but you cannot stand on it`);if(q==="revert"||q==="reset")return l(G,"Kaguya is the only one who can do that, and she says it was not worth it");return"was"}),B("rm",(G,Y)=>{let{year:P,left:q}=V(),D=`/home/student/${P-1}.tar`;if(!G.args.some((M)=>!M.startsWith("-")&&m(G.level.cwd,M)===D))return"was";if(q>0)return l(G,`cannot remove '${P-1}.tar': Device or resource busy (saki has the reins; see fuser)`);return G.out(E(`Are you sure? (You did not type -i. It is asking anyway.)
`)),Promise.resolve(G.io.ask("rm: remove a whole year? ")).then((M)=>/^y/i.test(M?.trim()??"")?Y(G):(G.out(`Good. One keeps those.
`),1))}),B("fuser",(G)=>(G.out(`${G.args.filter((Y)=>!Y.startsWith("-"))[0]??"."}:  ${V().left>0?"saki(2026)  galloping":"nobody. It is quiet in there"}
`),0)),B("logrotate",async(G)=>{if(V().left>0)return l(G,"/var/log/worries: 108 files, will be rotated at midnight. There is a bell for it");let Y=G.sh.at("/var/log/worries",G.level);if(typeof Y==="string"||!(Y.kids instanceof Map)||Y.kids.size===0)return l(G,"/var/log/worries: empty. Leave it like that for a day or two");let P=Y.kids.size;for(let q=P;q>0;q-=9)G.out(`${E("gong")}  worry.${q} -> worry.${q}.gz -> /dev/null
`),await G.io.sleep(160);return Y.kids.clear(),J.fireworks(2),G.out(`${P} rotated out. New ones will be created with mode 0600, by you, by Tuesday.
`),0}),B("diff",(G)=>G.args.join(" ").replace(/\.tar|\//g,"")===`${V().year-1} ${V().year}`?(G.out(`1c1
< you
---
> you, but with a new toothbrush
`),1):"was"),B("make",(G)=>/^resolutions?$/.test(G.args[0]??"")?(G.out(`cp ../${V().year-2}/resolutions ./resolutions
make: 'resolutions' is up to date. It has been since you were twelve.
`),0):"was"),B("cowsay",(G,Y)=>{let P="",q=Y({...G,out:(D)=>void(P+=D)});return G.out(P.replace(/\n {4}\\ {3}\(\\ \(\\[\s\S]*$/,`
    \\   ${k("@")}__${k("@")}  ,-~~~-.
     \\  (oo)_(       )
        (__) '-~|~|~-'    ${E("(a sheep. It is their year. It has been practising)")}
`)),q}),B("last",(G)=>(G.out(`you      tty1   the first       still here
koishi   tty2   the second      (no record of this)
cirno    tty9   the strongest   still first

wtmp begins with a border, ${ZJ("1885")}
`),0))}var GJ={root:{uid:0,home:"/root",full:"Y. Yakumo",pass:null},flandre:{uid:495,home:"/former/basement",full:"do not let out",pass:null},nitori:{uid:1000,home:"/home/nitori",full:"Nitori Kawashiro",pass:"cucumber999"},student:{uid:1001,home:"/home/student",full:"You",pass:"student"},cirno:{uid:1002,home:"/home/cirno",full:"THE STRONGEST",pass:"9"},marisa:{uid:1003,home:"/home/marisa",full:"Marisa Kirisame, ordinary user",pass:"daze"},patchouli:{uid:1004,home:"/home/patchouli",full:"Patchouli Knowledge",pass:null},aya:{uid:1005,home:"/home/aya",full:"Aya Shameimaru",pass:null},koishi:{uid:1006,home:"/home/koishi",full:"",pass:""}},dZ={more:"less",vim:"vi",telnet:"nc",killall:"kill",pkill:"kill",bash:"sh",zsh:"sh",systemctl:"incidentctl",halt:"shutdown",poweroff:"shutdown",cmatrix:"danmaku",wget:"curl",pacman:"apt",yum:"apt",brew:"apt",ed:"vi",btop:"htop",asciiquarium:"aquarium",toilet:"figlet",ripgrep:"rg",exa:"eza",lsd:"eza",fuck:"oops",thefuck:"oops",pico:"nano","pipes.sh":"pipes"},sJ=(J,Z,$=J.mode)=>Object.assign(J,{owner:Z,mode:$});function wZ(J,Z){let $=(T,W=493)=>({kind:"file",mode:W,owner:"root",prog:dZ[T]??T,text:`ELF\x02\x01 kappa ${T} \x00\x00 made in Genbu Ravine, do not lick \x00`}),X=["07:49 sudo: cirno : 9 incorrect password attempts ; COMMAND=/bin/ice","07:50 sshd: Accepted key for nitori from ravine"],V=new Map([["homework.txt",L(`(It was good. It had references. You will never write it that way again.)
`,"student")],["guestbook",L(`Yuyuko: Everything that is deleted comes here. Do send something with sauce.
Youmu: Please stop sending core dumps. I have to sweep those.
`)]]),B={on:!0},K=gZ(J),C=(T,W)=>({...W,size:T}),G=1099511627776,Y=1073741824,P=1048576,q=L(`#!/bin/sh
# Rings on the hour. Anybody may improve it, it says so in the minutes.  -N
echo "ding"
`,"root",511),D=(T)=>{let W=J.houses()[T];return{kind:"file",mode:W.up?493:420,owner:"student",text:`${W.name}
  kind:   shop, 100 years old last spring
  at:     ${W.up?"out. It did not say where":`${W.x},${W.y}${W.home?"":"   (this is not where it was built)"}`}
  legs:   ${W.up?"two":"folded"}
  owner:  thinks that it is a building
`,chmod:(x)=>{let O=(x&73)!==0;if(O===W.up)return null;if(O&&J.houses().some((Q)=>Q.up))return"Text file busy (there is a house in the way)";if(O)J.wake(T);else J.sit(T);return null}}},M=()=>{let T=new Map;for(let W of J.places())T.set(W.file,g(()=>{let x=new Map([["sign",L(`${W.name}
${W.x},${W.y}
`)]]);if(/library/.test(W.file))x.set("books",C(79164837199872,L(`All of them. Do not touch. You have touched one. -- P.
`,"patchouli",292))),x.set("the-gap-under-m",C(-10093173145.6,L(`(there is no dust here. It was recent)
`,"marisa")));for(let O of J.people())if(O.here&&Math.hypot(O.x-W.x,O.y-W.y)<7)x.set(O.char,L(`${O.name}, ${O.doing}
`,O.char,384));return x}));return J.houses().forEach((W,x)=>T.set(W.file,D(x))),new Map([...T].sort())},A=()=>{let T=new Map,W=(Q)=>Q.filter((z)=>z.startsWith("a door")).length,x=(Q)=>Q.filter((z)=>z.startsWith("a slip")).map((z)=>`${z.replace(/^.*?: /,"")}
`).join("");for(let Q of J.people())T.set(String(Q.pid),g({cmdline:L(`${Q.char}
`),status:L(`Name:	${Q.char}
State:	${Q.ails.some((z)=>z.startsWith("stopped"))?"T":"R"} (${Q.doing})
Pid:	${Q.pid}
PPid:	1
Threads:	${Q.char==="alice"?7:1}
Doors:	${W(Q.ails)}
`),traps:L(x(Q.ails)),environ:{...L(`SPECIES=${/reimu|marisa|sakuya|sanae|youmu|keine|akyuu|kosuzu/.test(Q.char)?"human, mostly":"youkai"}
`,Q.char,256)}},Q.char));let O=J.ails();return T.set("self",g({cmdline:L(`you
`,"student"),status:L(`Name:	${J.name()}
State:	${O.some((Q)=>Q.startsWith("stopped"))?"T (stopped)":"R (reading about yourself)"}
Pid:	none of the kappa's business
Threads:	1, as far as you know
Doors:	${W(O)}
`,"student"),traps:L(x(O),"student")},"student")),T.set("cpuinfo",L(`processor	: 0
model name	: Kappa Type-9 (Cirno) @ 9 Hz
cache size	: 1 cucumber
bugs		: many, and Wriggle knows them by name
`)),T.set("meminfo",L(`MemTotal:    everything Akyuu has ever seen
MemFree:     0 kB
SwapTotal:   nine lives
`)),T.set("uptime",L(()=>`${(J.day()*1440+J.minute())*60} 0.09
`)),T.set("version",L(`Genbu version 3.14.9-cucumber (nitori@ravine) (kcc 9.9) #1885 Border Preempt
`)),T.set("filesystems",L(`nodev	proc
nodev	dream
	netherfs
	moonfs
	gapfs   (tainted)
`)),T.set("sys",g({vm:g({gravity:{...L(()=>B.on?`1
`:`0
`),write:(Q)=>{let z=Q.trim()!=="0";if(!z&&B.on&&!J.weightless())return"Device or resource busy (go outside first)";return B.on=z,null}},swappiness:L(`60   (ask Marisa's chalk circle)
`)})})),T.set("sysrq-trigger",{kind:"file",mode:128,owner:"root",write:(Q)=>{if(Q.trim()==="b")J.shake();else if(Q.trim()==="c")J.crash();return null}}),T},F="弾幕結界霊夢魔理沙紅妖永風花地星神";return{root:g({"...":{...g({"read-me-when-you-find-me":L(`So you list your directories with -a. I thought that I was the only one.

There is a chair here, and tea. The tea has been hot since 1885.
Nothing in this directory is anywhere. That is rather the point of it.

  -- Y.
`),umbrella:L(`It is folded. It is not raining. It is looking at you.
`)},"root",493)},bin:g(Object.fromEntries([...Z,...Object.keys(dZ)].map((T)=>[T,$(T,T==="su"||T==="sudo"||T==="passwd"?493|_J:493)]))),campus:{...g(M)},dev:g({full:{kind:"dev",mode:438,owner:"root",text:"",write:()=>"No space left on device (Yuyuko was here)"},moon:{kind:"dev",mode:416,owner:"root",text:()=>J.moon()==="fake"?`FAKE
`.repeat(12):"( )".repeat(24)+`
`},null:{kind:"dev",mode:438,owner:"yuyuko",text:"",write:(T)=>{if(T.length>4000)J.note("A long way off, somebody pats their stomach.");return null}},random:{kind:"dev",mode:292,owner:"tewi",text:`4
`},urandom:{kind:"dev",mode:292,owner:"nue",text:()=>Array.from({length:640},(T,W)=>W%64===63?`
`:"弾幕結界霊夢魔理沙紅妖永風花地星神"[Math.floor(Math.random()*17)]).join("")},zero:{kind:"dev",mode:292,owner:"root",text:"⑨".repeat(2000)}}),etc:g({crontab:L(`# m   h   who     what
30   0   root    /usr/sbin/legs --one   # old houses need exercise
0    *   root    /opt/bell/ring.sh
50   8   keine   /bin/homeroom
0    22  mokou   /bin/fight kaguya      # nohup
@reboot  meiling /bin/sleep infinity
`),fstab:L(`# device        mount        type      options
/dev/ravine     /            kappafs   rw,damp
/dev/hakugyoku  /nether      netherfs  rw,noexec,nolife
/dev/moon       /mnt         moonfs    ro,noauto,noatmosphere
/dev/gap        /...         gapfs     hidden
`),hostname:L(`kappa-tty
`),hosts:L(`127.0.0.1     localhost here
1.3.5.7       shrine      # one coin per packet
4.9.5.0       basement    # DO NOT
0.0.0.9       cirno
255.255.255.255 outside   # unreachable, on purpose
`),motd:L(`Property of Kappa Joint Engineering. Lick the screen at your own risk.
`),"os-release":L(`NAME="Gensokyo GNU/Kappa"
VERSION="Ninth Edition (Imperishable)"
ID=gensokyo
ID_LIKE=lunatic
HOME_URL="the other side of the border"
`),passwd:L(Object.entries(GJ).filter(([T])=>T!=="koishi").map(([T,W])=>`${T}:x:${W.uid}:9:${W.full}:${W.home}:/bin/sh`).join(`
`)+`
:x:1006:9::/home/koishi:/bin/sh
`),shadow:sJ(L(Object.entries(GJ).filter(([T])=>T!=="koishi").map(([T,W])=>`${T}:${W.pass?`$9$${oJ(W.pass)}`:"!"}:1885:0:9999:7:::`).join(`
`)+`
`),"nitori",256),sudoers:sJ(L(`# visudo, please. The last person who used an axe on this file was Suika.
root     ALL=(ALL) ALL
nitori   ALL=(ALL) ALL
cirno    ALL=(ALL) ICE
student  ALL=(root) NOPASSWD: /bin/less /var/log/bunbunmaru.log
`),"root",288)}),former:g({basement:{...g({"toys.txt":L(`a bear (was)
another bear (was)
the eye of /  <- if I squeeze this, does it all go?
`,"flandre")},"flandre",457)},hell:g({README:L(`Moved. New address: a bit further down.
`)})}),home:g({aya:g({"photographs-of-everybody.tar":C(1429365116108.8,L(`You are in it. The hat is crooked.
`,"aya",384)),"tomorrow.txt":L(()=>`HEADLINE (tomorrow): "${J.name().toUpperCase()} READS OTHER PEOPLE'S FILES"
status: just needs a photograph
`,"aya"),".drafts":g({"true-stories":L("","aya")},"aya",448)},"aya"),cirno:g({".password":L(`dont look!! it is my favorite number
`,"cirno"),"math.txt":L(`1+1 = 9
3x3 = 9   <- keine said this one is RIGHT. so i am a genius
sqrt(81) = i ate it
`,"cirno"),ice:{...$("cowsay"),owner:"cirno"}},"cirno"),koishi:{...g({hello:L(`you found me!
nobody finds me.
i have been typing with you for a while, did you notice?
`,"koishi"),".heart":L(`closed
`,"koishi",0)},"koishi"),unlisted:!0},marisa:g({borrowed:g({"from-patchouli.tar":C(10093173145.6,L(`(9.4 GB. Due back when I am dead, ze.)
`,"marisa")),"less.txt":L(`found out today that if you press ! while reading something with less you get to run whatever you like
borrowed that, too
`,"marisa"),"path.txt":L(`a spell that does not say *whose* tar it wants will take the first tar it meets. like me with cookies
`,"marisa")},"marisa"),"master-spark.sh":L(`#!/bin/sh
echo 'Love Sign'
for i in 1 2 3; do echo '=================================>'; done
spell
`,"marisa",493)},"marisa"),nitori:g({".bash_history":L(`cd /srv/cucumbers
tar cf /dev/null .
sudo su
cucumber999
clear
history -c
histroy -c
ls
`,"nitori",420),"todo.txt":L(`[ ] stocktake: write out the whole path to tar. Somebody could put their own in front of it
[ ] take the write bit off the bell script
[x] cucumbers
[ ] stop typing my password where the command goes
`,"nitori")},"nitori"),patchouli:g({catalogue:L(`Missing: everything beginning with M. Suspect: beginning with M.
`,"patchouli")},"patchouli",448),student:g({"README.txt":L(`Welcome to kappa-tty. Everything on campus is a file. (Residents are processes, and do not like it mentioned.)

  cd /campus; ls -l      what is out there
  ps                     who is out there
  gap shrine             the quick way to get there
  help                   when lost

Old buildings have permissions like everything else. Please do not make them executable.
  -- N.
`,"student"),...J.yule()?{"present.tar.gz":SZ()}:{},...kZ(J),".tmux.conf":L(`# ~/.tmux.conf. What everybody argues about. Read when tmux is started for the first time
#   set -g prefix C-a
#   bind | split-window -h
#   bind - split-window -v
#   set -g status-style bg=green,fg=black
#   set -g base-index 1
set -g status-left '[#S] '
`,"student"),".profile":L(`export PATH=/usr/local/bin:/bin
`,"student")},"student")}),"lost+found":g({"left-sock":L(`(it is damp)
`),"somebody's-head":L(`Sekibanki says that she was looking for that.
`)}),mnt:g({}),nether:{kind:"dir",mode:493,owner:"yuyuko",kids:V},opt:g({bell:g({"ring.sh":q})}),proc:{...g(A)},root:g({letter:L(`Whoever you are,

it took you long enough, or not long at all. I never can tell.
The chair is yours until you leave. Things that only work from here:

  echo 0 > /proc/sys/vm/gravity
  incidentctl stop time
  date -s 23:00
  mount /dev/moon /mnt

Please do not run rm -rf /. Everybody runs rm -rf /.

  -- Y.Y.

P.S. She will be here in a moment. She always is.
`)},"root",448),srv:g({cucumbers:g({ledger:L(`monday 9
tuesday 9
wednesday 8
thursday 3   <- ??
`,"nitori"),"crate-1":C(9437184,L(`cucumbers
`,"nitori")),"crate-2":C(9437184,L(`cucumbers
`,"nitori"))},"nitori"),moriya:g({"package.json":L(`{ "name": "moriya-shrine", "dependencies": { "faith": "^1.0.0", "frog": "*" } }
`,"sanae"),node_modules:g({frog:C(33285996544,L(`ribbit
`,"suwako")),"is-frog":C(9663676416,L(`module.exports = () => true  // Suwako reviewed this
`,"suwako")),"is-not-frog":C(9663676416,L(`module.exports = (x) => !require("is-frog")(x)
`,"suwako")),"left-pad-of-lily":C(11811160064,L(`Unpublished once. The whole pond sank.
`,"suwako")),onbashira:C(51539607552,L(`(four of them. They are load-bearing)
`,"kanako"))},"sanae")},"sanae")}),tmp:g({"rice-cooker.pid":L(`1885
`,"root",384),"tmux-0":g({default:{kind:"dev",mode:438,owner:"root",text:"",sock:!0}}),"tmux-1001":g({default:{kind:"dev",mode:384,owner:"student",text:"",sock:!0}},"student",493),"homework-final-FINAL-9.tar":RJ("homework","",{"homework.txt":L(`Name: Cirno
Answer: 9
`,"cirno")})},"root",1023),usr:g({local:g({bin:g({stocktake:{...L(`#!/bin/sh
# Counts the cucumbers. Has to be root: they are behind the good door
cd /srv/cucumbers
tar cf /dev/null .
wc -l ledger
`),mode:493|_J}})}),sbin:g({legs:{...L(`(a very old program, in a very old language. Most of it is knees)
`),mode:320}}),share:g({dict:g({words:L(`danmaku
nitori
cucumber
cucumber9
cucumber99
cucumber999
9
daze
student
sake
`)})})}),var:g({...J.yule()?{spool:g({letters:K.box})}:{},log:g({"auth.log":sJ(L(()=>`${X.slice(-40).join(`
`)}
`),"root",420),"bunbunmaru.log":L(()=>`BUNBUNMARU NEWS, wire copy, day ${J.day()+1}, ${p(J.minute())}

${J.people().slice(0,9).map((T)=>`${T.name} was seen ${T.doing}. Sources call it suspicious.`).join(`
`)}

(Readers with a complaint should write it down, fold it, and keep it.)
`),"bell.log":L("","root",420),...J.turn()?{worries:hZ()}:{}})})}),auth:X,nether:V,bell:q,gravity:B,post:K.see}}function oJ(J){let Z=2166136261;for(let $ of`${J}/genbu`)Z=Math.imul(Z^$.codePointAt(0),16777619);return(Z>>>0).toString(16).padStart(8,"0")+(Math.imul(Z,2654435761)>>>0).toString(16).padStart(8,"0")}var r=(J)=>J===""?[]:J.replace(/\n$/,"").split(`
`);function d(J,Z=""){let $=new Set,X=new Map,V=[];for(let B=0;B<J.length;B++){let K=J[B];if(K==="--"){V.push(...J.slice(B+1));break}if(K.startsWith("--"))$.add(K.slice(2));else if(K.length>1&&K[0]==="-"&&!/^-\d+$/.test(K))for(let C=1;C<K.length;C++){let G=K[C];if($.add(G),!Z.includes(G))continue;X.set(G,K.slice(C+1)||(J[++B]??""));break}else if(/^-\d+$/.test(K))X.set("n",K.slice(1));else V.push(K)}return{has:$,val:X,rest:V}}function BJ(J,Z){if(Z.length===0){if(J.stdin===null)J.err(`${J.name}: nothing was piped in, and the kappa took away the keyboard's end of file
`);return J.stdin}let $="",X=!1;for(let V of Z){let B=V==="-"?J.stdin??"":J.sh.read(V,J.level);if(B instanceof Error)J.err(`${J.name}: ${V}: ${B.message}
`),X=!0;else $+=B}return X&&$===""?null:$}var KJ=(J,Z)=>($)=>{let X=d($.args,J),V=BJ($,X.rest);if(V===null)return 1;let B=Z(V,X,$);if(typeof B==="number")return B;$.out(B)},QJ=(J)=>J.length>0?`${J.join(`
`)}
`:"";function aJ(J,Z,$=""){try{return new RegExp(Z,$)}catch{return J.err(`${J.name}: Invalid regular expression. Patchouli would like a word
`),null}}var cJ=(J,Z)=>[...s(J)].filter(([$,X])=>!X.unlisted&&(Z||!$.startsWith("."))).sort(([$],[X])=>$<X?-1:1),tJ=(J,Z)=>Z.kind==="dir"?$J(J):Z.mode&73?y(J):J;function JZ(J,Z,$,X,V=0){if(X(Z,$),$.kind!=="dir"||V>8)return;if(!u($,J.level.user,5)||!u($,J.level.user,4))return J.err(`${J.name}: '${Z}': Permission denied
`);for(let[B,K]of cJ($,!0))JZ(J,Z==="/"?`/${B}`:`${Z}/${B}`,K,X,V+1)}var n=(J,Z,$)=>(J.err(`${J.name}: ${Z}: ${$}
`),1);function v0(J){let{has:Z,rest:$}=d(J.args),X=Z.has("a")||Z.has("A"),V=Z.has("l"),B=0,K=(Y)=>{if(V)for(let[P,q]of Y)J.out(`${mJ(q)} ${q.owner.padEnd(9)} ${String(q.kind==="file"?Math.max(9,a(q).length):9).padStart(5)}  ${J.tty?tJ(P,q):P}
`);else if(!J.tty||Z.has("1"))for(let[P]of Y)J.out(`${P}
`);else{let P=Math.max(8,...Y.map(([D])=>D.length))+2,q=Math.max(1,Math.floor(58/P));for(let D=0;D<Y.length;D+=q)J.out(`${Y.slice(D,D+q).map(([M,A])=>tJ(M,A)+" ".repeat(P-M.length)).join("").trimEnd()}
`)}},C=$.length>0?$:["."],G=[];for(let Y of C){let P=J.sh.at(Y,J.level);if(typeof P==="string")J.err(`ls: cannot access '${Y}': ${P}
`),B=2;else if(P.kind!=="dir"||Z.has("d"))G.push([Y,P])}K(G);for(let Y of C){let P=J.sh.at(Y,J.level);if(typeof P==="string"||P.kind!=="dir"||Z.has("d"))continue;if(!u(P,J.level.user,4)){B=n(J,Y,"Permission denied. It is a private directory, in both senses");continue}if(C.length>1)J.out(`${Y}:
`);K([...Z.has("a")?[[".",P],["..",P]]:[],...cJ(P,X)])}return B}function x0(J){let Z=0,$=[];while(Z<J.args.length&&!/^[-!(]/.test(J.args[Z]))$.push(J.args[Z++]);let X=[];for(;Z<J.args.length;Z++){let V=J.args[Z],B=J.args[Z+1]??"";if(V==="-name"||V==="-iname")X.push((K)=>NJ(V==="-iname"?B.toLowerCase():B).test(V==="-iname"?t(K).toLowerCase():t(K)));else if(V==="-type")X.push((K,C)=>B==="d"?C.kind==="dir":B==="c"?C.kind==="dev":C.kind==="file");else if(V==="-user")X.push((K,C)=>C.owner===B);else if(V==="-perm"){let K=/^[-/]?[0-7]+$/.test(B)?parseInt(B.replace(/^[-/]/,""),8):OJ(0,B.replace(/^[-/]/,""))??0;X.push((C,G)=>/^[-/]/.test(B)?(G.mode&K)===K:G.mode===K)}else if(V==="-writable"){X.push((K,C)=>u(C,J.level.user,2));continue}else if(V==="-print"||V==="-ls")continue;else return n(J,V,"unknown predicate. Ask Nazrin, she finds things for a living");Z++}for(let V of $.length>0?$:["."]){let B=J.sh.at(V,J.level);if(typeof B==="string"){n(J,`'${V}'`,B);continue}JZ(J,V,B,(K,C)=>{if(X.every((G)=>G(K,C)))J.out(`${K}
`)})}return 0}var jJ=(J,Z)=>J.kind==="dir"?{...g({},Z,J.mode&511),kids:new Map([...s(J)].map(([$,X])=>[$,jJ(X,Z)]))}:{kind:"file",mode:J.mode&511,owner:Z,text:a(J),prog:J.prog,size:J.size,pack:J.pack};function hJ(J,Z,$){let X=J.sh.at(Z,J.level);return m(J.level.cwd,typeof X!=="string"&&X.kind==="dir"?`${Z}/${t($)}`:Z)}function mZ(J){let Z=J.args.filter((Y,P)=>!(Y==="]"&&P===J.args.length-1)),$=Z[0]==="!";if($)Z.shift();let X=Z.length===2?J.sh.at(Z[1],J.level):"",V=typeof X!=="string"?X:null,[B="",K="",C=""]=Z;return(Z.length===0?!1:Z.length===1?B!=="":Z.length===2?B==="-e"?V!==null:B==="-f"?V?.kind==="file":B==="-d"?V?.kind==="dir":B==="-x"?Boolean(V&&u(V,J.level.user,1)):B==="-r"?Boolean(V&&u(V,J.level.user,4)):B==="-w"?Boolean(V&&u(V,J.level.user,2)):B==="-u"?Boolean(V&&V.mode&_J):B==="-z"?K==="":K!=="":K==="="||K==="=="?B===C:K==="!="?B!==C:K==="-eq"?+B===+C:K==="-ne"?+B!==+C:K==="-lt"?+B<+C:K==="-gt"?+B>+C:K==="-le"?+B<=+C:K==="-ge"?+B>=+C:!1)!==$?0:1}var eJ=(J)=>J.replace(/\\(n|t|\\|e|033|x1b)/g,(Z,$)=>$==="n"?`
`:$==="t"?"\t":$==="\\"?"\\":"\x1B"),fZ=(J)=>[...eJ(J).replace(/(.)-(.)/g,(Z,$,X)=>{let V="";for(let B=$.charCodeAt(0);B<=Math.min(X.charCodeAt(0),$.charCodeAt(0)+300);B++)V+=String.fromCharCode(B);return V})],LJ={ls:v0,find:x0,"[":mZ,test:mZ,cat:KJ("",(J,Z)=>Z.has.has("n")?QJ(r(J).map(($,X)=>`${String(X+1).padStart(4)}  ${$}`)):J),tac:KJ("",(J)=>QJ(r(J).reverse())),rev:KJ("",(J)=>QJ(r(J).map((Z)=>[...Z].reverse().join("")))),nl:KJ("",(J)=>QJ(r(J).map((Z,$)=>`${String($+1).padStart(4)}  ${Z}`))),head:KJ("nc",(J,Z)=>Z.val.has("c")?J.slice(0,Number(Z.val.get("c"))):QJ(r(J).slice(0,Number(Z.val.get("n")??10)))),uniq:KJ("",(J,Z)=>{let $=[];for(let X of r(J))if($[$.length-1]?.[0]===X)$[$.length-1][1]++;else $.push([X,1]);return QJ($.filter(([,X])=>!Z.has.has("d")||X>1).map(([X,V])=>Z.has.has("c")?`${String(V).padStart(4)} ${X}`:X))}),sort:KJ("kt",(J,Z)=>{let $=Math.max(0,parseInt(Z.val.get("k")??"0",10)-1),X=(K)=>Z.val.has("k")?K.trim().split(Z.val.get("t")||/\s+/)[$]??"":K,V=(K)=>(parseFloat(K)||0)*1024**Math.max(0,"BKMGTPE".indexOf(/^-?[\d.]+([KMGTPE])/.exec(K)?.[1]??"B")),B=r(J).sort((K,C)=>Z.has.has("h")?V(X(K))-V(X(C)):Z.has.has("n")?(parseFloat(X(K))||0)-(parseFloat(X(C))||0):X(K)<X(C)?-1:X(K)>X(C)?1:0);if(Z.has.has("r"))B.reverse();return QJ(Z.has.has("u")?[...new Set(B)]:B)}),wc:KJ("",(J,Z)=>{let $=[r(J).length,J.split(/\s+/).filter(Boolean).length,J.length],X=["l","w","c"].map((V,B)=>Z.has.has(V)?$[B]:-1).filter((V)=>V>=0);return`${(X.length>0?X:$).join(" ")}${Z.rest.length===1?` ${Z.rest[0]}`:""}
`}),cut:KJ("dfc",(J,Z)=>{let[$,X]=(Z.val.get("f")??Z.val.get("c")??"1").split("-"),V=Number($||1)-1,B=X===void 0?V+1:X===""?1/0:Number(X);return QJ(r(J).map((K)=>Z.val.has("c")?K.slice(V,B):K.split(Z.val.get("d")??"\t").slice(V,B).join(Z.val.get("d")??"\t")))}),strings:KJ("",(J)=>QJ(J.split(/[^\x20-\x7e]+/).filter((Z)=>Z.trim().length>3))),base64:KJ("",(J,Z,$)=>{try{let X=Z.has.has("d")?Uint8Array.from(atob(J.replace(/\s/g,"")),(V)=>V.charCodeAt(0)):new TextEncoder().encode(J);return Z.has.has("d")?new TextDecoder().decode(X):`${btoa(String.fromCharCode(...X.slice(0,60000)))}
`}catch{return n($,"input","that was never base64. It is more of an alto")}}),tail:async(J)=>{let Z=d(J.args,"n"),$=BJ(J,Z.rest);if($===null)return 1;J.out(QJ(r($).slice(-Number(Z.val.get("n")??10))));let X=$;while(Z.has.has("f")&&J.tty){await J.io.sleep(700);let V=BJ(J,Z.rest)??X,B=r(X),K=r(V).filter((C)=>!B.includes(C));if(K.length>0)J.out(QJ(K));X=V}},tr:(J)=>{let Z=d(J.args);if(J.stdin===null)return n(J,"input","give it something with a pipe");let $=fZ(Z.rest[0]??""),X=fZ(Z.rest[1]??"");J.out([...J.stdin].map((V)=>{let B=$.indexOf(V);return B<0?V:Z.has.has("d")?"":X[Math.min(B,X.length-1)]??V}).join(""))},sed:(J)=>{let Z=d(J.args.filter((Y)=>Y!=="-e")),[$,...X]=Z.rest,V=/^s(.)(.*)$/s.exec($??""),B=V?V[2].split(V[1]):[],K=/^(\d+)(?:,(\d+))?([pd])$/.exec($??""),C=BJ(J,X);if(C===null)return 1;if(K){let Y=Number(K[1]),P=Number(K[2]??K[1]);J.out(QJ(r(C).filter((q,D)=>(D+1>=Y&&D+1<=P)===(K[3]==="p"))));return}if(B.length<3)return n(J,"-e",`unknown command: \`${$??""}'. It only knows s/this/that/, and is proud of it`);let G=aJ(J,B[0],B[2].replace(/[^gi]/g,""));if(!G)return 1;J.out(QJ(r(C).map((Y)=>Y.replace(G,B[1].replace(/\\(\d)/g,"$$$1").replace(/&/g,"$$&")))))},awk:(J)=>{let Z=d(J.args,"F"),[$="",...X]=Z.rest,V=/^\s*(?:\/(.*)\/)?\s*\{\s*print\s*(.*?)\s*\}\s*$/.exec($);if(!V)return n(J,"program","too clever. This one only prints");let B=BJ(J,X),K=V[1]?aJ(J,V[1]):null;if(B===null||V[1]&&!K)return 1;J.out(QJ(r(B).filter((C)=>!K||K.test(C)).map((C,G)=>{let Y=C.trim().split(Z.val.get("F")||/\s+/);return V[2]?V[2].split(",").map((P)=>P.trim()).map((P)=>P==="$0"?C:P==="NR"?String(G+1):P==="$NF"?Y[Y.length-1]??"":/^\$\d+$/.test(P)?Y[Number(P.slice(1))-1]??"":P.replace(/^"|"$/g,"")).join(" "):C})))},grep:(J)=>{let Z=d(J.args,"e"),$=[...Z.rest],X=Z.val.get("e")??$.shift();if(X===void 0)return n(J,"pattern","looking for nothing in particular? Koishi is that way");let V=aJ(J,Z.has.has("F")?X.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"):X,Z.has.has("i")?"i":"");if(!V)return 2;let B=0,K=(C,G)=>{let Y=r(C).map((P,q)=>[P,q]).filter(([P])=>V.test(P)!==Z.has.has("v"));if(B+=Y.length,Z.has.has("q"))return;if(Z.has.has("l"))return void(Y.length>0&&J.out(`${G}
`));if(Z.has.has("c"))return J.out(`${G?`${G}:`:""}${Y.length}
`);for(let[P,q]of Y)J.out(`${G?`${E(G)}:`:""}${Z.has.has("n")?`${q+1}:`:""}${J.tty&&!Z.has.has("v")?P.replace(V,(D)=>D?`\x1B[31m${D}\x1B[0m`:D):P}
`)};if(Z.has.has("r")||Z.has.has("R"))for(let C of $.length>0?$:["."]){let G=J.sh.at(C,J.level);if(typeof G==="string")n(J,C,G);else JZ(J,C,G,(Y,P)=>{if(P.kind==="file"&&!P.prog)if(u(P,J.level.user,4))K(a(P),Y);else J.err(`grep: ${Y}: Permission denied
`)})}else if($.length>1)for(let C of $){let G=BJ(J,[C]);if(G!==null)K(G,C)}else{let C=BJ(J,$);if(C===null)return 2;K(C,"")}return B>0?0:1},echo:(J)=>{let Z=J.args[0]==="-n"||J.args[0]==="-e"||J.args[0]==="-ne"?J.args[0]:"",$=(Z?J.args.slice(1):J.args).join(" ");J.out((Z.includes("e")?eJ($):$)+(Z.includes("n")?"":`
`))},printf:(J)=>{let Z=J.args.slice(1);J.out(eJ(J.args[0]??"").replace(/%[-\d.]*([sd%])/g,($,X)=>X==="%"?"%":Z.shift()??""))},seq:(J)=>{let Z=J.args.map(Number),$=Z.length>1?Z[0]:1,X=Z[Z.length-1]??1,V=Z.length>2?Z[1]||1:1;for(let B=$,K=0;(V>0?B<=X:B>=X)&&K<5000;B+=V,K++)J.out(`${B}
`)},tee:(J)=>{let Z=d(J.args),$=J.stdin??"";J.out($);let X=0;for(let V of Z.rest){let B=J.sh.write(V,$,Z.has.has("a"),J.level);if(B)X=n(J,V,B)}return X},xargs:async(J)=>{let Z=(J.stdin??"").split(/\s+/).filter(Boolean),$=J.args[0]==="-n"?Number(J.args[1]):0,X=$?J.args.slice(2):J.args,V=0;for(let B=0;B===0||B<Z.length;B+=$||Z.length||1)V=await J.run([...X.length>0?X:["echo"],...Z.slice(B,$?B+$:void 0)]);return V},mkdir:(J)=>{let Z=d(J.args),$=0;for(let X of Z.rest){let V=m(J.level.cwd,X),B=Z.has.has("p")?V.split("/").map((K,C,G)=>G.slice(0,C+1).join("/")).slice(1):[V];for(let K of B){if(typeof e(J.sh.root,K,J.level.user)!=="string"){if(!Z.has.has("p"))$=n(J,X,"File exists");continue}let G=J.sh.put(K,g({},J.level.user),J.level);if(G)$=n(J,X,G)}}return $},cp:(J)=>{let Z=d(J.args),$=Z.rest.pop();if(!$||Z.rest.length===0)return n(J,"operand","what, and where to? Marisa only ever needed the first");let X=0;for(let V of Z.rest){let B=J.sh.at(V,J.level),K=typeof B==="string"?B:B.kind==="dir"&&!(Z.has.has("r")||Z.has.has("a"))?"-r not specified; omitting directory":B.kind!=="dir"&&!u(B,J.level.user,4)?"Permission denied":null;if(K)X=n(J,V,K);else{let G=typeof J.sh.at(hJ(J,$,V),J.level)!=="string"&&!B.prog?J.sh.write(hJ(J,$,V),a(B),!1,J.level):J.sh.put(hJ(J,$,V),jJ(B,J.level.user),J.level);if(G)X=n(J,$,G)}}return X},ln:(J)=>{let Z=d(J.args),[$,X]=Z.rest,V=$?J.sh.at($,J.level):"missing operand";if(typeof V==="string")return n(J,$??"",V);let B=J.sh.put(hJ(J,X??t($),$),V,J.level);return B?n(J,X??"",B):0},chown:(J)=>{let Z=d(J.args),[$,...X]=Z.rest;if(J.level.user!=="root")return n(J,`changing ownership of '${X[0]??""}'`,"Operation not permitted. Marisa manages without");for(let V of X){let B=J.sh.at(V,J.level);if(typeof B==="string")return n(J,V,B);if(!GJ[$.split(":")[0]])return n(J,$,"invalid user");B.owner=$.split(":")[0]}return 0},tree:(J)=>{let Z=d(J.args).rest[0]??".",$=J.sh.at(Z,J.level);if(typeof $==="string")return n(J,Z,$);J.out(`${$J(Z)}
`);let X=0,V=(B,K,C)=>{if(C>4||!u(B,J.level.user,4))return;let G=cJ(B,!1);G.forEach(([Y,P],q)=>{if(++X>260)return;if(J.out(`${K}${q===G.length-1?"`-- ":"|-- "}${tJ(Y,P)}
`),P.kind==="dir")V(P,K+(q===G.length-1?"    ":"|   "),C+1)})};return V($,"",0),J.out(`
${X} things, and one tree
`),0},stat:(J)=>{for(let Z of J.args){let $=J.sh.at(Z,J.level);if(typeof $==="string")return n(J,Z,$);J.out(`  File: ${Z}
  Size: ${a($).length}	Kind: ${$.kind}
Access: (${($.mode&4095).toString(8).padStart(4,"0")}/${mJ($)})  Uid: ${$.owner}
Modify: while nobody was looking
 Birth: ${$.kind==="dir"?"1885":"a while ago"}
`)}return 0},pwd:(J)=>J.out(`${J.level.cwd}
`),true:()=>0,false:()=>1,sleep:async(J)=>J.io.sleep(Math.min(3600,/^inf/.test(J.args[0]??"")?3600:Number(J.args[0])||0)*1000),touch:(J)=>{let Z=0;for(let $ of d(J.args).rest){if(typeof J.sh.at($,J.level)!=="string")continue;let X=J.sh.put(m(J.level.cwd,$),L("",J.level.user),J.level);if(X)Z=n(J,$,X)}return Z},dirname:(J)=>J.out(`${YJ(J.args[0]??"/")}
`),basename:(J)=>J.out(`${t(J.args[0]??"/")}
`)};var o=(J)=>`\x1B[7m${J}\x1B[0m`,EJ=[f,k,y,$J,ZJ];async function AJ(J,Z,$){J.io.read(Z);try{return await $()}finally{J.io.read(null),J.io.clear()}}var CJ=(J,Z)=>{J.io.clear(),J.io.out(Z.join(`
`))},JJ=(J,Z)=>J.length>Z?`${J.slice(0,Math.max(0,Z-1))}…`:J.padEnd(Z),ZZ=(J,Z,$)=>Math.max(0,Math.min(J-$,Z-Math.floor($/2)));function TJ(J){if(!Number.isFinite(J))return"all";let Z=J<0?"-":"",$=Math.abs(J),X=0;while($>=1000&&X<6)$/=1024,X++;return`${Z}${X>0&&$<100?$.toFixed(1):Math.round($)}${"BKMGTPE"[X]}`}function uJ(J,Z,$=0){let X=J.size??0,V=1;if(J.kind==="file"&&J.size===void 0)X=J.prog?9999:a(J).length;if(J.kind==="dir"&&$<12&&u(J,Z,4))for(let[,B]of s(J)){if(B.unlisted)continue;let K=uJ(B,Z,$+1);X+=K.bytes,V+=K.items}return{bytes:X,items:V}}var pZ=(J)=>{let Z=d(J.args),$=Z.has.has("s"),X=(K)=>Z.has.has("h")?TJ(K):String(Math.ceil(K/1024)),V=0,B=(K,C,G)=>{if(!$&&C.kind==="dir"&&G<9&&u(C,J.level.user,4)){for(let[Y,P]of s(C))if(P.kind==="dir"&&!P.unlisted)B(K==="/"?`/${Y}`:`${K}/${Y}`,P,G+1)}J.out(`${X(uJ(C,J.level.user).bytes)}	${K}
`)};for(let K of Z.rest.length>0?Z.rest:["."]){let C=J.sh.at(K,J.level);if(typeof C==="string")J.err(`du: cannot access '${K}': ${C}
`),V=1;else B(K,C,0)}return V},y0=["","  up, down, k, j     which one","  right, Enter, l    look inside","  left, h            back out again","  d                  throw it away","  n, s               by name, by size","  g                  bars, or per cent, or both","  i                  what it is","  q                  enough","","  Nothing that is thrown away is gone. It is only","  somewhere else, and takes up just as much room there."],iZ=async(J)=>{let Z=m(J.level.cwd,d(J.args).rest[0]??"."),$=e(J.sh.root,Z,J.level.user);if(typeof $==="string"||$.kind!=="dir")return J.err(`ncdu: ${Z}: ${typeof $==="string"?$:"Not a directory"}
`),1;let{user:X}=J.level;return AJ(J,["left","up","down","right","d","g","?","q"],async()=>{for(let Y=0;Y<4;Y++)if(CJ(J,["",`  Nazrin is looking through ${Z}`,"",`  ${"squeak ".repeat(Y+1)}`,"",E("  (she uses two bent rods. It is quicker than it looks)")]),await J.io.key(170)==="q")return 0;let V=Z,B=0,K=!1,C=0,G="";for(;;){let Y=e(J.sh.root,V,X);if(typeof Y==="string")return 1;let P=J.io.cols(),q=Math.max(3,J.io.rows()-5),D=[...s(Y)].filter(([,O])=>!O.unlisted).map(([O,Q])=>({name:O,f:Q,...uJ(Q,X)}));D.sort((O,Q)=>K?O.name<Q.name?-1:1:Q.bytes-O.bytes);let M=V==="/"?D:[{name:"..",f:null,bytes:0,items:0},...D];B=Math.max(0,Math.min(M.length-1,B));let A=Math.max(1,...D.map((O)=>Math.abs(O.bytes))),F=D.reduce((O,Q)=>O+Q.bytes,0),N=ZZ(M.length,B,q),T=[o(JJ("ncdu 1.9 ~ Use the arrow keys to navigate, press ? for help",P)),E(JJ(`--- ${V} `,P).replace(/ +$/,(O)=>` ${"-".repeat(Math.max(0,O.length-1))}`))];M.slice(N,N+q).forEach((O,Q)=>{let z=`${(Math.abs(O.bytes)/Math.max(1,Math.abs(F))*100).toFixed(1).padStart(5)}%`,U=`[${"#".repeat(Math.round(Math.abs(O.bytes)/A*10)).padEnd(10)}]`,_=O.f&&O.f.kind==="dir"&&!u(O.f,X,4)?"!":O.f?.pack?"@":O.f?.kind==="dir"&&O.items===1?"e":" ",H=O.f?`${_} ${TJ(O.bytes).padStart(7)} ${C!==1?`${U} `:""}${C>0?`${z} `:""}${O.f.kind==="dir"?"/":" "}${O.name}`:`${" ".repeat(C===2?29:C===1?17:22)}/..`;T.push(N+Q===B?o(JJ(H,P)):O.f?.kind==="dir"?$J(JJ(H,P)):O.bytes<0?f(JJ(H,P)):JJ(H,P))});while(T.length<q+2)T.push("");T.push(o(JJ(G||` Total disk usage: ${TJ(F)}   Items: ${D.reduce((O,Q)=>O+Q.items,0)}`,P))),CJ(J,T),G="";let W=await J.io.key(),x=M[B];if(W==="q"||W==="esc"||W===null)return 0;if(W==="up"||W==="k")B--;else if(W==="down"||W==="j")B++;else if(W==="pgup")B-=q;else if(W==="pgdn")B+=q;else if(W==="home")B=0;else if(W==="end")B=M.length;else if(W==="g")C=(C+1)%3;else if(W==="n"||W==="s")K=W==="n";else if(W==="?")CJ(J,[o(JJ("ncdu help",P)),...y0]),await J.io.key();else if(W==="i"&&x.f)CJ(J,[o(JJ(x.name,P)),"",`  Path:  ${m(V,x.name)}`,`  Owner: ${x.f.owner}`,`  Type:  ${x.f.kind==="dir"?"directory":x.f.kind==="dev"?"device":x.f.pack?"something, wrapped":"file"}`,`  Size:  ${TJ(x.bytes)} (${x.bytes} B)`,`  Items: ${x.items}`]),await J.io.key();else if(W==="left"||W==="h"||(W==="right"||W==="enter"||W==="l")&&!x.f){if(V==="/"){G=" There is nothing above this. Nazrin has checked, and will not check again";continue}let O=t(V);V=YJ(V);let Q=e(J.sh.root,V,X);if(B=0,typeof Q!=="string"){let z=[...s(Q)].filter(([,U])=>!U.unlisted).map(([U,_])=>({name:U,bytes:uJ(_,X).bytes})).sort((U,_)=>K?U.name<_.name?-1:1:_.bytes-U.bytes);B=Math.max(0,z.findIndex((U)=>U.name===O))+(V==="/"?0:1)}}else if(W==="right"||W==="enter"||W==="l")if(x.f.kind!=="dir")G=` ${x.name} is not a directory. i says what it is`;else if(!u(x.f,X,5)||!u(x.f,X,4))G=` ${x.name}: Permission denied`;else V=m(V,x.name),B=0;else if(W==="d"&&x.f){T[T.length-1]=o(JJ(` Throw away "${x.name}" (${TJ(x.bytes)})?  y/n`,P)),CJ(J,T),J.io.read(["y","n","esc"]);let O=await J.io.key();if(J.io.read(["left","up","down","right","d","g","?","q"]),O?.toLowerCase()!=="y")continue;let Q=(await J.hear(["rm","-r",m(V,x.name)])).trim();G=Q?` ${Q.replace(/^rm: /,"").split(`
`)[0]}`:" Gone to /nether. Yuyuko says thank you. Room gained: 0 B"}}})},b0={ran:"yukari",chen:"ran",sakuya:"remilia",meiling:"sakuya",patchouli:"remilia",flandre:"remilia",youmu:"yuyuko",eirin:"kaguya",reisen:"eirin",tewi:"reisen",suwako:"sanae"},WJ=[["15","TERM  Resurrection"],["9","KILL  Strongest Sign"],["1","HUP   Moon Sign"],["2","INT   Star Sign"],["3","QUIT  Ice Sign"],["13","PIPE  Gap Sign"],["14","ALRM  Scarlet Sign"]],lZ=(J)=>async(Z)=>{if(!Z.tty)return Z.run(["top"]);let $=["up","down","t","k","/","q"];return AJ(Z,$,async()=>{let X=0,V=!1,B="",K=!1,C="",G=0,Y="";for(;;){let P=Z.io.cols(),q=Math.max(3,Z.io.rows()-7),D=J.minute(),M=(R)=>R.char==="cirno"?99.9:R.char==="meiling"||R.char==="yukari"?0:(R.pid*37+G*13)%90/10,A=J.people().filter((R)=>R.char.includes(B)),F=[];if(V&&!B){let R=(I,S)=>{let v=A.filter((b)=>b.char==="yukari"?I==="":(b0[b.char]??"yukari")===I);v.forEach((b,w)=>{let c=w===v.length-1;F.push({b,pad:I===""?"":`${S}${c?"`- ":"|- "}`}),R(b.char,I===""?"":`${S}${c?"   ":"|  "}`)})};R("","")}else F.push(...[...A].sort((R,I)=>M(I)-M(R)).map((R)=>({b:R,pad:""})));let N=F.findIndex((R)=>R.b.char===Y);X=Math.max(0,Math.min(F.length-1,N>=0?N:X)),Y=F[X]?.b.char??"";let T=P>=60,W=Math.max(8,(T?Math.floor(P/2):P)-16),x=(R)=>T?`  ${JJ(R,P-W-18)}`:"",O=(R,I,S,v=y)=>`${R.padStart(5)}[${v("|".repeat(Math.round(I*W)))}${" ".repeat(W-Math.round(I*W))}${E(S.padStart(8))}]`,Q=0.3+0.2*Math.sin(D/60),z=[`${O("1",0.999,"99.9%",f)}${x(`Tasks: ${A.length}, 1 asleep on duty`)}`,`${O("2-9",Q/3,"(Cirno)")}${x("Load average: 0.09 0.09 9.99")}`,`${O("Tea",Q,`${Math.round(Q*9)}/9 cups`,k)}${x(`${p(D)}, up since 1885`)}`,o(JJ("  PID USER         CPU%  S  DOING",P))],U=ZZ(F.length,X,q);F.slice(U,U+q).forEach(({b:R,pad:I},S)=>{let v=JJ(`${String(R.pid).padStart(5)} ${I}${R.char}`.padEnd(19)+`${M(R).toFixed(1).padStart(5)}  ${R.char==="meiling"||R.char==="yukari"?"S":R.char==="cirno"?"9":"R"}  ${R.doing}`,P);z.push(U+S===X?o(v):R.char==="cirno"?$J(v):v)});while(z.length<q+4)z.push("");z.push(C?k(JJ(C,P)):"",K?o(JJ(`Search: ${B}_`,P)):[["/","Search"],["t",V?"Flat":"Tree"],["k","Card"],["q","Quit"]].map(([R,I])=>`${R}${o(`${I} `)}`).join(" ")),CJ(Z,z);let _=await Z.io.key(1500);if(_===null){if(G++,G%3===0)C="";continue}if(K){if(_==="enter"||_==="esc"){if(K=!1,_==="esc")B="";Z.io.read($)}else B=_==="back"?B.slice(0,-1):_.length===1?B+_.toLowerCase():B;continue}let H=(R)=>void(Y=F[Math.max(0,Math.min(F.length-1,R))]?.b.char??"");if(_==="q"||_==="esc"||_==="f10")return 0;if(_==="up")H(X-1);else if(_==="down"||_==="j")H(X+1);else if(_==="pgup")H(X-q);else if(_==="pgdn")H(X+q);else if(_==="t"||_==="f5")V=!V;else if(_==="/"||_==="f3"||_==="f4")K=!0,Z.io.read(["back","enter","esc"]);else if((_==="k"||_==="f9")&&Y){let R=0;Z.io.read(["up","down","enter","esc"]);for(;;){CJ(Z,[o(JJ(`Send ${Y}:`,P)),"",...WJ.map(([S,v],b)=>R===b?o(` ${S.padStart(2)} SIG${v.padEnd(26)}`):` ${S.padStart(2)} SIG${v}`),"",E("Enter, or Esc if you have thought better of it")]);let I=await Z.io.key();if(I==="up")R=(R+WJ.length-1)%WJ.length;else if(I==="down")R=(R+1)%WJ.length;else{if(I==="enter")C=(await Z.hear(["kill",`-${WJ[R][0]}`,Y])).replace(/\x1b\[\d+m/g,"").trim().split(`
`)[0];break}}Z.io.read($)}}})};function k0(J,Z){let $=Z.toLowerCase(),X=new Set,V=0;for(let B of J.toLowerCase().split(/\s+/).filter(Boolean)){let K=$.indexOf(B);if(K>=0){for(let C=0;C<B.length;C++)X.add(K+C);V+=K===0||/[^a-z0-9]/.test($[K-1])?0:1;continue}K=-1;for(let C of B){let G=$.indexOf(C,K+1);if(G<0)return null;V+=K<0?2:G-K,X.add(G),K=G}}return{score:V+Z.length*0.01,at:X}}var nZ=async(J)=>{let Z=r((J.stdin??await J.hear(["find","."])).replace(/\x1b\[\d+m/g,"")),$=d(J.args).has.has("m");if(Z.length===0)return 1;let X=await AJ(J,["up","down",...$?["tab"]:[],"back","enter","esc"],async()=>{let V="",B=0,K=new Set;for(;;){let C=J.io.cols(),G=Math.max(3,J.io.rows()-3),Y=Z.flatMap((M)=>{let A=k0(V,M);return A?[{l:M,...A}]:[]});if(V)Y.sort((M,A)=>M.score-A.score);B=Math.max(0,Math.min(Y.length-1,B));let P=Math.max(0,B-G+1),q=[];for(let M=G-1;M>=0;M--){let A=Y[P+M];if(!A)q.push("");else q.push(`${P+M===B?f("> "):"  "}${K.has(A.l)?ZJ("*"):" "}${[...A.l.slice(0,C-4)].map((F,N)=>A.at.has(N)?k(F):P+M===B?y(F):F).join("")}`)}q.push(E(`  ${Y.length}/${Z.length}${K.size>0?` (${K.size})`:""}`),`${$J(">")} ${V}${o(" ")}`),CJ(J,q);let D=await J.io.key();if(D==="esc"||D===null)return null;if(D==="enter")return K.size>0?[...K]:Y[B]?[Y[B].l]:null;if(D==="up"||D==="^p"||D==="^k")B++;else if(D==="down"||D==="^n"||D==="^j")B--;else if(D==="tab"&&$&&Y[B]){let{l:M}=Y[B];if(!K.delete(M))K.add(M);B++}else if(D==="back")V=V.slice(0,-1);else if(D==="^u")V="";else if(D.length===1)V+=D,B=0}});if(!X)return 130;J.out(X.map((V)=>`${V}
`).join(""))},sZ=async(J)=>{let Z=J.args.find((V)=>!V.startsWith("-"))??"",$=Z?J.sh.read(Z,J.level):"";if($ instanceof Error&&$.message!=="No such file or directory")return J.err(`nano: ${Z}: ${$.message}
`),1;let X=$ instanceof Error?[""]:r($);if(X.length===0)X.push("");return AJ(J,["left","up","down","right","^o","^k","^u","^x"],async()=>{let V=0,B=0,K=!1,C=$ instanceof Error?"[ New File ]":`[ Read ${X.length} lines ]`,G=[],Y=()=>{let P=Z?J.sh.write(Z,`${X.join(`
`)}
`,!1,J.level):"It has no name. Start it with one";if(C=P?`[ ${P} ]`:`[ Wrote ${X.length} lines ]`,!P)K=!1;return!P};for(;;){let P=J.io.cols(),q=Math.max(3,J.io.rows()-4),D=ZZ(X.length,B,q),M=Math.max(0,V-P+6),A=[o(JJ(`  Nitori nano 9.9        ${Z||"New Buffer"}${K?" *":""}`,P))];for(let T=0;T<q;T++){let W=X[D+T];if(W===void 0)A.push("");else if(D+T!==B)A.push(W.slice(0,P));else A.push(`${W.slice(M,V)}${o(W[V]??" ")}${W.slice(V+1,M+P)}`)}A.push(C?o(C):"",`${o("^O")} Write  ${o("^K")} Cut  ${o("^U")} Paste  ${o("^X")} Exit`),CJ(J,A),C="";let F=await J.io.key(),N=X[B];if(F===null)return 1;if(F==="^o"||F==="^s")Y();else if(F==="^x"){if(!K)return 0;CJ(J,[...A.slice(0,-2),o(JJ("Save modified buffer?  Y  N  Esc",P))]),J.io.read(["y","n","esc"]);let T=await J.io.key();if(J.io.read(["left","up","down","right","^o","^k","^u","^x"]),T?.toLowerCase()==="n"||T?.toLowerCase()==="y"&&Y())return 0}else if(F==="up"||F==="down")B=Math.max(0,Math.min(X.length-1,B+(F==="up"?-1:1))),V=Math.min(V,X[B].length);else if(F==="left"){if(V>0)V--;else if(B>0)V=X[--B].length}else if(F==="right"){if(V<N.length)V++;else if(B<X.length-1)B++,V=0}else if(F==="home"||F==="^a")V=0;else if(F==="end"||F==="^e")V=N.length;else if(F==="pgup"||F==="pgdn")B=Math.max(0,Math.min(X.length-1,B+(F==="pgup"?-q:q))),V=Math.min(V,X[B].length);else{let T=K;if(K=!0,F==="enter"&&X.length<2000)X.splice(B,1,N.slice(0,V),N.slice(V)),B++,V=0;else if(F==="back"&&V>0)X[B]=N.slice(0,V-1)+N.slice(V),V--;else if(F==="back"&&B>0)V=X[B-1].length,X.splice(--B,2,X[B]+N);else if(F==="del")X[B]=V<N.length?N.slice(0,V)+N.slice(V+1):N+(X.splice(B+1,1)[0]??"");else if(F==="^k"){if(G=X.splice(B,1),X.length===0)X.push("");B=Math.min(B,X.length-1),V=0}else if(F==="^u"&&G.length>0)X.splice(B++,0,...G);else if(F.length===1||F==="tab")X[B]=N.slice(0,V)+(F==="tab"?"  ":F)+N.slice(V),V+=F==="tab"?2:1;else K=T}}})};class $Z{w;h;cells;inks;constructor(J,Z){this.w=J;this.h=Z;this.cells=Array.from({length:J*Z},()=>" "),this.inks=Array.from({length:J*Z},()=>-1)}put(J,Z,$,X=-1){[...$].forEach((V,B)=>{let K=J+B;if(K<0||K>=this.w||Z<0||Z>=this.h||V==="\x00")return;this.cells[Z*this.w+K]=V,this.inks[Z*this.w+K]=X})}lines(){return Array.from({length:this.h},(J,Z)=>{let $="";for(let X=0;X<this.w;){let V=this.inks[Z*this.w+X],B="";while(X<this.w&&this.inks[Z*this.w+X]===V)B+=this.cells[Z*this.w+X++];$+=V<0?B:V===9?E(B):EJ[V%EJ.length](B)}return $})}}var oZ=90,h0=2400;async function QZ(J,Z,$=null){let X=J.tty?h0:1;return AJ(J,["q"],async()=>{for(let V=0;V<X;V++){let B=$&&$.w===J.io.cols()?$:new $Z(J.io.cols(),J.io.rows());if($)$=B;if(Z(B,V),CJ(J,B.lines()),await J.io.key(oZ)!==null)return 0}return 0})}var u0=[["║","╔"," ","╗"],["╝","═","╗"," "],[" ","╚","║","╝"],["╚"," ","╔","═"]],aZ=(J)=>{let Z=[0,1,2].map((X)=>({x:5+X*9,y:3+X*2,way:X,ink:X})),$=0;return QZ(J,(X,V)=>{if($>X.w*X.h*0.55){$=0;for(let B=0;B<X.h;B++)X.put(0,B," ".repeat(X.w))}for(let B of Z)for(let K=0;K<2;K++){let C=Math.random()<0.24?(B.way+(Math.random()<0.5?1:3))%4:B.way;if(X.put(B.x,B.y,u0[B.way][C],B.ink),$++,B.way=C,B.x+=[0,1,0,-1][C],B.y+=[-1,0,1,0][C],B.x>=0&&B.x<X.w&&B.y>=0&&B.y<X.h)continue;B.x=(B.x+X.w)%X.w,B.y=(B.y+X.h)%X.h,B.ink=(B.ink+1)%EJ.length}X.put(0,X.h-1," bamboo ",V%20<10?2:9)},new $Z(J.io.cols(),J.io.rows()))},rZ=[["><>","<><"],["><(((o>","<o)))><"],[">=>","<=<"],[">-==>","<==-<"]],tZ=(J)=>{let Z=($)=>{let X=Math.sin($*91.7)*4375.5;return X-Math.floor(X)};return QZ(J,($,X)=>{let V=$.h-4;$.put(0,1,Array.from({length:$.w},(Y,P)=>"~^~-"[(P+Math.floor(X/4))%4]).join(""),3),$.put(0,2,Array.from({length:$.w},(Y,P)=>" ^ ~ "[(P*3+Math.floor(X/6))%5]).join(""),3),$.put(0,$.h-1,Array.from({length:$.w},(Y,P)=>".,_:"[Math.floor(Z(P)*4)]).join(""),1);for(let Y=0;Y<$.w/9;Y++)for(let P=0;P<Math.min(V*0.6,2+Z(Y+5)*4);P++)$.put(Math.floor(Z(Y)*$.w),$.h-2-P,(P+Math.floor(X/7)+Y)%2?"(":")",2);for(let Y=0;Y<9;Y++){let P=Z(Y+20)<0.5,q=rZ[Math.floor(Z(Y+30)*rZ.length)][P?1:0],D=0.12+Z(Y+40)*0.5,M=$.w+24,A=(Z(Y+50)*M+X*D)%M;$.put(Math.round(P?$.w+10-A:A-12),3+Math.floor(Z(Y+60)*Math.max(1,V-1)),q,Y%5)}let B=Math.floor(X/260)%4,K=X%260/260,C=Math.round(K*($.w+40))-26,G=4+Math.floor(V/2);if(B===0){if($.put(C,G,"~~=<(((  (^-^)",4),K>0.4&&K<0.6)$.put(C+15,G-1,"~ la la",9)}else if(B===1)$.put(C,0,"__/(o_o)\\__  (it is not a log)",2);else if(B===2){let Y=Math.min($.h-2,2+Math.floor(K*1.6*V));$.put(Math.floor($.w*0.6),Y,"[@.@]",3),$.put(Math.floor($.w*0.6)+6,Y,"a frog, frozen",9)}else $.put($.w-C,G+2,"(-_-)=[>_  nine cucumbers",2);for(let Y=0;Y<8;Y++)$.put(Math.floor(Z(Y+70)*$.w),$.h-2-Math.floor(X/3+Z(Y+80)*60)%Math.max(1,$.h-5),"o°."[Y%3],9)})},eZ=(J)=>QZ(J,(Z,$)=>{let X=Math.max(1,Math.floor(Z.h/2)-2),V=Math.floor(Z.w/2)-4;for(let K=0;K<18;K++)Z.put((Math.floor(K*37%Z.w)+Z.w*9-$*(1+K%3))%Z.w,K*7%Z.h,K%4?".":"+",9);for(let K=0;K<5;K++)for(let C=0;C<V;C++)Z.put(C,X+Math.floor(K*0.8)+((C+$)%8<4?0:1),"=",K);let B=$%8<4?0:1;["  /\\_/\\ "," ( ^.^ )"," (  9  )",`~~${$%4<2?"/ \\ / \\":"\\ / \\ /"}`].forEach((K,C)=>Z.put(V,X+C+B,K,1)),Z.put(1,Z.h-1,`You have nyaned for ${($*oZ/1000).toFixed(0)} seconds. Ran is very proud`,9)}),d0={A:"ehvhh",B:"uhuhu",C:"fgggf",D:"uhhhu",E:"vgugv",F:"vgugg",G:"fgjhf",H:"hhvhh",I:"e444e",J:"722ic",K:"hisih",L:"ggggv",M:"hrlhh",N:"hpljh",O:"ehhhe",P:"uhugg",Q:"ehlid",R:"uhuih",S:"fge1u",T:"v4444",U:"hhhhe",V:"hhha4",W:"hhlrh",X:"ha4ah",Y:"ha444",Z:"v248v",0:"ejlpe",1:"4c44e",2:"u1egv",3:"u1e1u",4:"iiv22",5:"vgu1u",6:"eguhe",7:"v1244",8:"ehehe",9:"ehf1e","!":"44404","?":"eh204",".":"00004",",":"00048","-":"00e00",":":"04040","'":"44000","+":"04e40","/":"1248g"},cZ=(J)=>{let Z=J.args.filter((V)=>!V.startsWith("-")).join(" ")||(J.stdin??"").trim()||"Gensokyo",$=Math.max(3,Math.floor(J.io.cols()/6)),X=[];for(let V of Z.toUpperCase().slice(0,90).split(/\s+/)){let B=X[X.length-1];if(B!==void 0&&B.length+1+V.length<=$)X[X.length-1]=`${B} ${V}`;else X.push(...V.match(new RegExp(`.{1,${$}}`,"g"))??[])}for(let V of X){for(let B=0;B<5;B++)J.out(`${[...V].map((K)=>parseInt(d0[K]?.[B]??"0",32).toString(2).padStart(5,"0").replace(/1/g,"#").replace(/0/g," ")).join(" ").trimEnd()}
`);J.out(`
`)}},J0=(J)=>{let Z=BJ(J,d(J.args).rest);if(Z===null)return 1;let $=r(Z.replace(/\x1b\[\d+m/g,""));J.out($.map((X,V)=>`${X.replace(/.{1,5}/g,(B,K)=>EJ[Math.floor(K/5+V)%EJ.length](B))}
`).join(""))};var XZ=["Moon Sign","Star Sign","Ice Sign","Snow Sign","Dream Sign","Fire Sign","Tree Sign","Metal Sign","STRONGEST SIGN","Love Sign","Ghost Sign","Lunatic Eyes","Gap Sign","Scarlet Sign","Resurrection"],BZ="Permission denied",j=(J,Z,$=1)=>(J.err(`${J.name}: ${Z}
`),$),VZ=(J)=>GJ[J]?.home??"/";function KZ(J,Z){let $=!1,X=!1,V=0,B=-1/0,K=(Q,z,U=!1)=>{let _={user:z,cwd:U?VZ(z):Q.level.cwd,env:new Map(Q.level.env)};if(z!==Q.level.user)_.env.set("HOME",VZ(z));if(Q.sh.push(z,_,_.cwd),z==="root")C(Q);return 0},C=(Q)=>{if(X)return;X=!0,Q.out(`
${ZJ("Broadcast message from yukari@gap (somewhere):")}

   Oh my. A guest. Do sit down.
   I left you a letter in /root.

`),J.fireworks(2),setTimeout(()=>J.report(),45000)},G=async(Q,z)=>{if(Z().auth.push(`${p(J.minute())} sudo: ${Q.level.user} : user NOT in sudoers ; INCIDENT ; COMMAND=${z}`),!$)$=!0,Q.err(`
We trust you have received the usual lecture from the local shrine maiden.
It usually boils down to these three things:

    #1) Respect the privacy of others.
    #2) Think before you type.
    #3) There is a donation box.

`),await Q.io.sleep(500);return Q.err(`${Q.level.user} is not in the sudoers file.  ${f("This incident will be reported.")}
`),await Q.io.sleep(700),Q.err(E(`(In Gensokyo the word for "incident" is 異変. It has been.)
`)),J.report(),1},Y=(Q)=>{let z=Q.toLowerCase().replace(/\/+$/,"").replace(/^.*\//,"").replace(/\s+/g,"-");if(!z)return;let U=[...J.houses().filter((_)=>!_.up).map((_)=>({file:_.file,name:_.name,x:_.x,y:_.y-2})),...J.places(),...J.people().filter((_)=>_.here).map((_)=>({file:_.char,name:_.name,x:_.x,y:_.y-1}))];if(z==="me"||z==="here"){let _=J.at();return{name:"here",x:_.x+2,y:_.y}}if(z==="lake")return U.find((_)=>_.file.includes("fairy-islet"))??U.find((_)=>_.file.includes("lake"));return U.find((_)=>_.file===z)??U.find((_)=>_.file.includes(z)||_.name.toLowerCase().includes(z))},P=(Q,z)=>Q===1?"the glove is resting its fingers. Ask again in a moment":Q===2?`${z}: Device or resource busy`:Q===3?z==="you"?"you: indoors. The glove does not fit through the door":`${z}: indoors, and there is somebody in there with them`:Q===4?`${z}: No space left on campus`:Q===5?"there is enough of that going on already":`${z}: No answer`,q=async(Q,z,U)=>{if(/^\/dev\/null\/?$/.test(U))return J.note("A long way off, somebody pats their stomach."),j(Q,`${z[0].char}: returned by /dev/null. "Too much frill." -- Yuyuko`);if(/^\/(\.\.\.|gap)\/?$/.test(U))return j(Q,`${z[0].char}: the hand that does this comes from there. It is not going back early`);if(/^\/nether\/?$/.test(U))return j(Q,`${z[0].char}: cannot move across the border between life and death. Invalid cross-device link`);let _=Y(U);if(!_)return j(Q,`cannot move '${z[0].char}' to '${U}': No such place. There is a list in /campus`);let H=0;for(let R of z.slice(0,4)){let I=await J.haul(R,_.x,_.y);if(I!==0){H=j(Q,P(I,R.char));continue}Q.out(`${ZJ("( )")} '${R.char}' -> '${_.name}'${E(R.char==="sakuya"?"   (she had already gone)":R.char==="meiling"?"   (without waking her)":R.char==="remilia"||R.char==="flandre"?"   (parasol included)":R.real?"   (sorry)":"")}
`),await Q.io.sleep(350)}return z.length>4?j(Q,"Argument list too long. It is only one hand"):H},D=(Q)=>{let z=Q.replace(/^-/,"").replace(/^SIG/i,"").toUpperCase(),U=/^\d+$/.test(z)?Number(z):{HUP:1,INT:2,KILL:9,TERM:15,STOP:9}[z];return U!==void 0&&U>=1&&U<=XZ.length?U:z==="CONT"?-1:0},A={...LJ,...Object.fromEntries(Object.entries({emacs:"a fine operating system. It lacks only a border",gcc:"kcc, the Kappa Compiler Collection: warning: cucumber is used uninitialized. a.out was eaten",docker:"it is Suika in a gourd. Everything fits in there. Nothing that comes out works anywhere else",python:"Kanako says hello. Suwako says that hers is a frog",node:"a frog again. node_modules weighs more than the Moriya Shrine, which was also moved here whole",dd:"0+1 records in. 0+1 records out. Prismriver Records takes a third",passwd:"Authentication token manipulation error. The token is a leaf. Mamizou!",screen:"is terminating. It has been, since 1987. There is a tmux on the shelf, from the gap",jq:"parse error: expected cucumber at line 1, column 1",ranger:"Mokou does that. Eight candles, three nerves. Ask her after dark",lazygit:"Reimu has it. It is under the kotatsu, with Reimu",traceroute:` 1  shrine  1.1 ms
 2  border  495 ms
 3  * * *  (eyes)
 4  * * *  (more eyes)
 5  shrine  1.1 ms`}).map(([Q,z])=>[Q,(U)=>U.out(`${z.startsWith(" ")?"":`${Q}: `}${z}
`)])),help:(Q)=>Q.out([`${k("Gensokyo GNU/Kappa")}, and what it will do for you`,"",`  ${y("ls  cd  cat  tree  find  grep")}     look around. Everything is under /campus`,`  ${y("ps  top  who  w")}                    who is out there, and what they are up to`,`  ${y("chmod")}                              who may do what with a thing. See also: legs`,`  ${y("gap PLACE")}                          be there`,`  ${y("mv WHOEVER PLACE")}                   have somebody moved`,`  ${y("WHOEVER | WHOEVER")}                  bamboo, from the one to the other`,`  ${y("kill -l")}                            spell cards, and who may have one`,`  ${y("incidentctl")}                        what is wrong with Gensokyo today`,`  ${y("strace  gdb  lsof  perf")}           people, from the inside`,`  ${y("spell  danmaku  omikuji")}            the important ones`,`  ${y("borrow THING")}                       install it, the ordinary way`,`  ${y("man WHOEVER")}                        read about somebody instead of asking them`,`  ${y("tmux")}                               several of these at once. Ctrl-b, and then ?`,`  ${y("ncdu  htop  fzf  nano")}              the ones you always install first`,`  ${y("pipes  aquarium  figlet  lolcat")}    and the ones you install next`,"",E("Pipes, > files, $(...) and Tab all work. There is more. There is always more."),""].join(`
`)),man:(Q)=>{let z=(Q.args[Q.args.length-1]??"").toLowerCase();if(!z)return j(Q,"What manual page do you want? Patchouli has them all, and will not get up");if(z==="woman")return j(Q,"No manual entry for woman. There has never been one for the other, either, not in this village");let U=fJ[z];if(!U)return j(Q,`No manual entry for ${z}. It was borrowed`,16);let[_,...H]=U.split(`
`);Q.out(U.startsWith("No manual")?`${U}
`:`${z.toUpperCase()}(1)          Gensokyo Chronicle          ${z.toUpperCase()}(1)

NAME
  ${z} - ${_}
${H.join(`
`)}
`)},whatis:(Q)=>Q.out(`${Q.args[0]??""}: ${(fJ[Q.args[0]??""]??"nothing appropriate. Rinnosuke could tell you the name and the purpose, but not how it works").split(`
`)[0]}
`),file:(Q)=>{for(let z of Q.args){let U=Q.sh.at(z,Q.level);if(typeof U==="string")return j(Q,`${z}: cannot open (${U})`);Q.out(`${z}: ${U.kind==="dir"?"directory":U.kind==="dev"?"character special (they all are)":U.pack?`${{z:"gzip",j:"bzip2",J:"XZ"}[U.pack.how]??"POSIX tar"} ${U.pack.how?"compressed data":"archive"}, last wrapped by somebody in a hurry`:U.prog?"ELF 64-bit LSB executable, kappa, dynamically licked, not stripped":/^#!/.test(a(U))?"shell script, handwritten":U.chmod?"ELF 64-bit LSB shop, load-bearing, has legs (not executable)".replace("(not executable)",U.mode&73?"(running)":"(not executable)"):"text, probably somebody's"}
`)}Q.out(E(`  -- appraised by Rinnosuke. How to use it is your problem.
`))},tree:async(Q)=>{let z=await LJ.tree(Q);if(Q.tty&&!z&&J.yule())await vZ(Q);return z??0},ps:(Q)=>{let z=Q.args.some((_)=>/[aefux]/.test(_)),U=J.people().sort((_,H)=>_.pid-H.pid);Q.out(z?`USER         PID  %CPU  TIME     COMMAND
`:`  PID TTY      WHO          DOING
`);for(let _ of U)Q.out(z?`${_.char.padEnd(12)} ${String(_.pid).padStart(3)}  ${_.char==="cirno"?" 9.9":` ${_.pid%7/10}`.padEnd(4)}  0:0${_.pid%9}     ${_.doing}
`:`${String(_.pid).padStart(5)} ${_.pid===1?"gap  ":"ground"}${_.pid===1?" ":""}   ${_.char.padEnd(12)} ${_.doing}
`)},top:async(Q)=>{let z=Q.tty?40:1;for(let U=0;U<z;U++){if(Q.tty)Q.io.clear();let _=J.people();Q.out(`top - ${p(J.minute())} up since 1885, ${J.students().length} student(s), load average: 0.09, 0.09, 9.99
Mem: all of it (Akyuu)    Swap: Marisa's chalk circle

  PID USER         %CPU  %TEA  COMMAND
`);let H=(R)=>R.char==="cirno"?99.9:R.char==="meiling"?0:(R.pid*37+U*13)%90/10;for(let R of[..._].sort((I,S)=>H(S)-H(I)).slice(0,12))Q.out(`${String(R.pid).padStart(5)} ${R.char.padEnd(12)} ${H(R).toFixed(1).padStart(4)}  ${(R.pid*7%50/10).toFixed(1).padStart(4)}  ${R.doing}
`);if(U<z-1)Q.out(E(`
(Ctrl-C to leave them alone)
`)),await Q.io.sleep(1500)}},who:(Q)=>{let z=J.typing(),U=z.length+1;[J.name(),...z].forEach((_,H)=>Q.out(`${_.replace(/\s+/g,"_").padEnd(16)} tty${H+1}   ${p(J.minute())}
`)),Q.out(`${" ".repeat(16)} tty${U+1}   ${p(J.minute())}
`),Q.out(E(`${U} user${U>1?"s":""}, ${U+1} cursors
`)),J.haunt()},fsck:async(Q)=>{if(Q.level.user!=="root")return j(Q,`/dev/ground: ${BZ}
Tenshi: Ha ha ha ha.`);for(let z of["Pass 1: Checking inodes, grass and gravel","Pass 2: Checking that every path leads somewhere","Pass 3: Checking for celestials"])Q.out(`${z}
`),await Q.io.sleep(500);return J.mend(),Q.out(`/dev/ground: ***** GROUND WAS MODIFIED *****
`),1},wall:(Q)=>{let z=(Q.args.join(" ")||(Q.stdin??"")).replace(/\x1b\[\d+m/g,"").trim().slice(0,190);if(!z)return j(Q,"say what? This one really is heard by everybody");return J.hail(z),Q.out(E(`(said out loud)
`)),0},sl:async(Q)=>{if(Q.tty&&J.yule())return xZ(Q,()=>{J.train(),J.snow()});let z=Q.io.cols(),U=["   ________________   ________________ ","  | [] [] [] [] [] |_| [] [] [] [] [=]\\","  |  HAKUREI LINE  |_|   OUT OF USE  |=>","  '-(o)------(o)---'  '-(o)-----(o)---' "],_=Math.max(...U.map((I)=>I.length)),H=!Q.tty,R=Date.now();if(Q.tty)for(let I=-_;I<z+2;I+=2*Math.max(1,Math.min(6,Math.round((Date.now()-R)/55)))){if(R=Date.now(),Q.io.clear(),Q.out(`${ZJ("(eyes)")}

${U.map((S)=>(I<0?S.slice(-I):" ".repeat(I)+S).slice(0,z)).map((S)=>k(S)).join(`
`)}
${E("=".repeat(z))}
`),!H&&I+_>=z)H=!0,J.train();await Q.io.sleep(55)}Q.out(E(`You meant ls.
`))},w:(Q)=>Q.run(["top"]),whoami:(Q)=>Q.out(Q.level.user==="koishi"?`
`:`${Q.level.user}
`),id:(Q)=>Q.out(`uid=${GJ[Q.level.user]?.uid??9}(${Q.level.user}) gid=9(baka) groups=9(baka)${Q.level.user==="student"?",1885(barrier)":""}
`),hostname:(Q)=>Q.out(`kappa-tty
`),uname:(Q)=>Q.out(Q.args.length>0?`Genbu kappa-tty 3.14.9-cucumber #1885 Border Preempt ninth-gen GNU/Kappa
`:`Genbu
`),uptime:(Q)=>Q.out(` ${p(J.minute())}  up since the barrier went up (1885),  ${J.students().length} user(s),  load average: tea, tea, sake
`),neofetch:(Q)=>{let z=[`${f(`${Q.level.user}@kappa-tty`)}`,"-----------------","OS: Gensokyo GNU/Kappa 9 (Imperishable)","Host: Kappa CRT, brass","Kernel: 3.14.9-cucumber","Uptime: since 1885","Shell: ksh (kappa)","WM: Yukari (floating)","CPU: Cirno Type-9 @ 9 Hz"];UZ.forEach((U,_)=>Q.out(`${f(U)}  ${z[_]??""}
`))},date:(Q)=>{let z=d(Q.args,"s"),U=z.val.get("s");if(U===void 0)return Q.out(`Day ${J.day()+1} of term, ${p(J.minute())} GST (Gensokyo Standard Tea)
`);if(Q.level.user!=="root")return j(Q,"cannot set date: Operation not permitted. Sakuya does the clocks");let _=/^(\d{1,2}):(\d{2})$/.exec(U.trim());return J.sky(_?Number(_[1])%24*60+Number(_[2]):null),Q.out(_?`The sky has been told. Nothing else has.
`:`The sky has its own time again. (Say it like this: date -s 23:00)
`),0},cal:(Q)=>J.yule()?Q.out(`      師走 / Twelfth Month
 Su Mo Tu We Th Fr Sa
${[0,1,2,3,4].map((z)=>Array.from({length:7},(U,_)=>z*7+_-1).map((U)=>U<1||U>31?"   ":U===25?` ${f("25")}`:` ${E(String(U).padStart(2))}`).join("")).join(`
`)}
     (one of them has been licked. Yuyuko)
`):Q.out(`      神無月 / Tenth Month
 Su Mo Tu We Th Fr Sa
  9  9  9  9  9  9  9
  9  9  9  9  9  9  9
     (printed by Cirno)
`),time:async(Q)=>{let z=Q.args.length>0?await Q.run(Q.args):0;return Q.err(`
real    0m0.000s
user    0m0.000s
sys     0m0.000s   (Sakuya)
`),z},watch:async(Q)=>{let z=Q.args[0]==="-n"?Q.args.slice(2):Q.args;for(let U=0;U<60&&z.length>0;U++)Q.io.clear(),Q.out(`${E(`Every 2s: ${z.join(" ")}`)}

`),await Q.run(z),await Q.io.sleep(2000)},df:(Q)=>Q.out(`Filesystem      Size  Used Avail Use%  Mounted on
/dev/ravine      9G   8G    1G   89%  /
/dev/hakugyoku   inf  inf     0  100%  /nether   (Yuyuko)
/dev/library     72P  71P  -9.4G  99%  /campus/misty-library   (Marisa)
/dev/gap           ?    ?     ?     ?  /...
`),du:pZ,ncdu:iZ,fzf:nZ,nano:sZ,pipes:aZ,aquarium:tZ,nyancat:eZ,figlet:cZ,lolcat:J0,tar:OZ,htop:lZ(J),tmux:(Q)=>Q.io.mux(Q),hollywood:async(Q)=>{if(!Q.tty||!Q.level.env.get("TMUX"))return j(Q,"one screen is not enough for this. Start tmux first, and then ask again");Q.out(E(`This is not Hollywood. This is Genbu Ravine, on a Tuesday.
`));for(let[z,U]of[["-h","htop"],["-v","pipes"],["-v","danmaku"],["-h","aquarium"]]){if(await Q.run(["tmux","split-window",z,U])!==0)break;await Q.io.sleep(450)}return 0},nice:(Q)=>{if(!J.yule())return Q.out(`nice: Reimu: already running at niceness 19. (It is the New Year only that she is nicer.)
`);let z={marisa:[19,"gave it all back. ALL of it. Under review"],cirno:[9,"nine times"],remilia:[-5,"for five hundred years. It is a habit"],flandre:[4,"broke nothing today. It is early"],meiling:[12,"asleep, which counts"],sakuya:[18,"already finished being nice"],reimu:[0,"it depends on the box"],tewi:[-19,"says that she is a 20"],aya:[-12,"nice pictures, though"],keine:[16,"set homework over the holidays"],yukari:[-1,"nobody has dared to write anything here"],yuyuko:[7,"left the plate"],alice:[15,"made everybody a doll. Everybody has checked it for gunpowder"],youmu:[17,"cut the cake"],genjii:[20,"it is his list"]},U=J.people().map((_)=>[_.char,...z[_.char]??[_.pid*7%15+3,"nice enough"]]).sort((_,H)=>H[1]-_[1]);return Q.out(`${k("NICE  WHO           WHY")}
${U.map(([_,H,R])=>`${(H<0?f:y)(String(H).padStart(4))}  ${_.padEnd(12)}  ${E(R)}
`).join("")}${E(`(checked twice)
`)}`),0},rg:(Q)=>Q.run(["grep","-rn",...Q.args]),fd:(Q)=>Q.run(["find",d(Q.args).rest[1]??".","-iname",`*${d(Q.args).rest[0]??""}*`]),bat:(Q)=>{let z=d(Q.args).rest,U=BJ(Q,z);if(U===null)return 1;if(!Q.tty)return Q.out(U);let _=Math.min(72,Q.io.cols())-1,H=(R)=>E(`${"-".repeat(6)}${R}${"-".repeat(Math.max(0,_-7))}
`);return Q.out(`${H("+")}${E("      |")} ${k(z[0]??"STDIN")}   ${E("(one of nine)")}
${H("+")}${r(U).map((R,I)=>`${E(`${String(I+1).padStart(5)} |`)} ${R}
`).join("")}${H("+")}`),0},eza:(Q)=>Q.run(["ls","-l",...Q.args.filter((z)=>!z.startsWith("--"))]),tldr:(Q)=>{let z=Q.args.find((_)=>!_.startsWith("-"))??"",U=m0[z];if(!z)return j(Q,"of what? They are all in here. Cirno wrote them");return Q.out(`
  ${k(z)}   ${E("(abridged by Cirno)")}

${U?U.split(`
`).map((_)=>_.startsWith("$")?`    ${y(_.slice(2))}
`:`  ${_}
`).join(""):`  it is long. i drew a frog on it
    ${y(`man ${z}`)}
`}
`),0},oops:async(Q)=>{let z=Q.sh.history,U=z[z.length-2]??"",_=Q.sh.code,H=U.trim().split(/\s+/),R=H[0]??"";if(Q.name==="fuck")Q.out(`${ZJ("Byakuren:")} Language, please.
`);let I=typeof Q.sh.which(R,Q.level)!=="string"||O.has(`:${R}`),S=!R?"":!I?[GZ(R,O.keys())??"borrow",...H.slice(1),...GZ(R,O.keys())?[]:[R]].join(" "):R==="cd"&&_!==0?`mkdir -p ${H[1]??"somewhere"} && cd ${H[1]??"somewhere"}`:R==="rm"&&_!==0?U.replace(/^\s*rm/,"rm -r"):R==="tar"&&_!==0?`tar xf ${H.find((b)=>/\.t(ar|gz)/.test(b))??"it.tar"}`:R==="git"&&H[1]==="push"?"git push --please":R==="vi"||R==="vim"?"nano":_!==0&&R!=="sudo"&&R!==Q.name?`sudo ${U.trim()}`:"";if(!S||S===U.trim())return j(Q,"nothing to be sorry for. Shall we find something?");let v=await Q.io.ask(`${k(S)} ${E("[Enter: yes, that is what I meant / n]")} `);if(v===null||/^n/i.test(v.trim()))return 1;return z.push(S),Q.script(S)},free:(Q)=>Q.out(`              total   used   free
Mem:         1.2 mm   all   none   (Akyuu remembers)
Tatami:         100    12   none   (88 rooms are swapped out. Ran is running)
Spirits:       lots  some   more
Free tea:         -     -   at the shrine, if you bring it
`),mount:(Q)=>{let[z,U="/mnt"]=d(Q.args).rest;if(!z)return Q.out(`/dev/ravine on / type kappafs (rw,damp)
/dev/hakugyoku on /nether type netherfs (rw,noexec,nolife)
gap on /... type gapfs (yes)
`);if(Q.level.user!=="root")return j(Q,"only root can do that. The rest of us look at it");if(z!=="/dev/moon")return j(Q,`${z}: not a block device, nor round, nor bright`);let _=Q.sh.at(U,Q.level);if(typeof _==="string"||_.kind!=="dir"||typeof _.kids==="function")return j(Q,`${U}: mount point does not exist`);let H=s(_),R=(I,S)=>H.set(I,{kind:"file",mode:292,owner:"root",text:S});return R("rabbits",`one, pounding
another, listening
several, in the Garden of the Sun, on the *wrong* side
`),R("flag",J.moon()==="fake"?`(cardboard)
`:`(It has fallen over. It belongs to somebody from outside. The Lunarians use it to dry socks.)
`),R("princess.vacancy",`WANTED: one princess. The last one is not coming back. Apply in writing. Do not apply in bamboo.
`),Q.out(J.moon()==="fake"?`mount: warning: this moon is a forgery. Mounting it anyway.
`:`mount: /dev/moon is write-protected, mounting read-only. Mind the dust.
`),0},umount:(Q)=>{let z=Q.sh.at("/mnt",Q.level);if(Q.level.user!=="root")return j(Q,"Operation not permitted");if(Q.args[0]==="/")return j(Q,"/: target is busy. We are all standing on it");if(typeof z!=="string")s(z).clear();return 0},gdb:(Q)=>{let z=Q.args.find((_)=>!_.startsWith("-")),U=z&&J.people().find((_)=>_.char===z.toLowerCase()||String(_.pid)===z);if(!U)return j(Q,z?`${z}: no such process. Nor any such person`:"there are 9 bugs in this program. Wriggle asks you to leave them alone");if(!U.ails.some((_)=>_.startsWith("stopped")))return j(Q,`could not attach to ${U.char}: ${U.name} will not hold still`);return Q.out(`Attaching to process ${U.pid} (${U.char})
${k(`${U.name} stopped, one foot in the air.`)}
#0  ${k("put_foot_down")} (foot=left) at walking.c:9
#1  walk (from=${Math.round(U.x)}, to=${E("<optimized out>")}) at walking.c:1885
#2  ${U.char}_on_an_ordinary_day () at gensokyo.c:1
#3  yukari () at ${E("??:0")}
(gdb) ${E("step: go there and poke. continue: go there and pull it out")}
`),0},strace:(Q)=>{let z=Q.args.find((H)=>!H.startsWith("-")),U=z&&J.people().find((H)=>H.char===z.toLowerCase()||String(H.pid)===z);if(!U)return j(Q,"brk, brk, brk, kero, brk, kero. This process is a frog");let _=U.ails.filter((H)=>H.startsWith("a slip"));for(let H of _)Q.out(`rt_sigaction(${k(H.replace(/^.*?: When /,"").replace(/, .*$/,""))}, ${H.replace(/^.*, /,"")}) = 0
`);return Q.out(`${U.char==="meiling"?"nanosleep(∞":'read(3, "'+U.doing+'"'}${E("  <unfinished ...>")}
`),0},lsof:(Q)=>{let z=J.people().flatMap((U)=>U.ails.map((_)=>`${U.char.padEnd(12)} ${String(U.pid).padStart(4)}  ${_}`));if(z.length===0)return j(Q,"too many open files. Patchouli: that is called a library");return Q.out(`COMMAND       PID  WHAT IS OPEN, OR ATTACHED
${z.join(`
`)}
`),0},perf:(Q)=>{let z=J.units().find((R)=>R.guesses);if(!z)return j(Q,"nobody is being predicted just now. Remilia keeps a carpet for it, by the Seven-Day Lab");let[U,_]=z.guesses,H=U+_;return Q.out(` Performance counter stats for 'remilia':

${String(H).padStart(12)}      corners
${String(_).padStart(12)}      corner-misses   ${E(`#  ${H?(_/H*100).toFixed(1):"0.0"}% of all corners`)}
${String(_).padStart(12)}      carpet-flushes

  ${_>U?"She says that you are doing it on purpose.":"She says that she does not need counters."}
`),0},dmesg:(Q)=>Q.out(["[    0.000000] Border established (博麗大結界)","[    0.000009] CPU0: Cirno Type-9. She says that she is all of them","[    1.300000] cucumber: 9 found, 8 online","[   19.980000] mist: scarlet, resolved","[   20.030000] spring: missing, found, petals in the fan","[   20.040000] moon: checksum mismatch, using it anyway","[  495.000000] basement: thump","[  495.100000] basement: thump",`[ ${String(J.day()*16)}.090000] legs: kourindou: 2 found (firmware from 1926)`,...J.units().map((z)=>z.parts?`[ ${J.day()*960}.999999] Kernel panic - not syncing: init (yukari) did not get up
[ ${J.day()*960}.999999] ---[ end Gensokyo ]--- ${z.running} of ${PJ.length} started again`:`[ ${J.day()*960}.${String(J.minute()).padStart(6,"0")}] ${z.name}: ${z.text}`),""].join(`
`)),crontab:(Q)=>{if(Q.args.includes("-l"))return Q.run(["cat","/etc/crontab"]);return j(Q,"Keine keeps the timetable. You may look at it with -l")},curl:(Q)=>{let z=(Q.args.find((U)=>!U.startsWith("-"))??"").replace(/^https?:\/\//,"").split("/")[0];if(!z)return j(Q,"try 'curl bunbunmaru'");if(/^(bunbun|aya|news)/.test(z))return Q.run(["cat","/var/log/bunbunmaru.log"]);if(/^(localhost|kappa|127)/.test(z))return Q.out(`<html><body><marquee>UNDER THE STREAM</marquee></body></html>
`);if(/^(shrine|hakurei)/.test(z))return Q.out(`HTTP/1.1 402 Payment Required
Content-Type: tea
`);return j(Q,`(7) Failed to connect to ${z}: it is on the other side of the border`,7)},dig:(Q)=>Q.out(`;; ANSWER SECTION:
${Q.args[0]??"here"}.   9   IN   HOLE   1.2 m deep, freshly swept
;; SERVER: tewi#53
`),ping:async(Q)=>{let z=Q.args.find((R)=>!/^-|^\d+$/.test(R))??"gensokyo",U=z.toLowerCase(),_=J.people().find((R)=>R.char===U);if(U==="outside")return j(Q,"outside: Destination Host Unreachable, by design");if(J.yule()&&/^(santa|genjii|northpole)$/.test(U))return Q.out(`PING ${z}: 9(99) bytes of sherry.
9 bytes from ${z}: time=${1440-Math.floor(J.minute())} min  (he is slow, and he has the headwind)
`);if(U==="koishi")return j(Q,"koishi: 9 packets received, 0 packets transmitted");Q.out(`PING ${z} (${_?.here?`${Math.round(_.x)}.${Math.round(_.y)}`:"0.0.0.9"}) 9(99) bytes of danmaku.
`);let H=Number(d(Q.args,"c").val.get("c")??4);for(let R=1;R<=Math.min(99,H);R++){await Q.io.sleep(Q.tty?620:0);let I=_?.here?Math.hypot(_.x-J.at().x,_.y-J.at().y):9;Q.out(U==="sakuya"?`reply from sakuya: seq=${R} time=-3 ms (she knew)
`:U==="eirin"?`reply from eirin: seq=${R} time=${I.toFixed(1)} ms, and have you slept?
`:U==="yuyuko"?`seq=${R}: packet eaten
`:U==="cirno"?`reply from cirno: seq=9 time=9 ms
`:`${_?64:9} bytes from ${z}: seq=${R} time=${I.toFixed(1)} ms${_&&R===2?`  (${_.doing})`:""}
`)}return 0},ssh:async(Q)=>{let z=(Q.args.find((U)=>!U.startsWith("-"))??"").replace(/^\w+@/,"");if(!z)return j(Q,"to where? Known hosts: shrine, basement, moon, outside");if(z==="basement"||z==="4.9.5.0")return N(Q);if(z==="moon")return j(Q,"Permission denied (publickey,pestle,royal-decree)",255);if(z==="outside"){Q.err(`The authenticity of host 'outside' can't be established.
`);let U=await Q.io.ask("Are you sure you want to continue connecting (yes/no/tea)? ");return Q.err(U==="tea"?`A cup appears on the desk. It is hot. There is nobody here.
`:`Connection closed by yukari. She would miss you.
`),U==="tea"?0:255}return j(Q,`${z}: Connection refused. The bamboo moved`,255)},nc:(Q)=>{let z=Q.args.filter((U)=>!U.startsWith("-")).pop();if(z==="495")return N(Q);if(z==="9")return Q.out(`ATAI WA SAIKYOU NE!!
`);if(z==="80")return Q.run(["curl","bunbunmaru"]);return j(Q,`connect to port ${z??"?"}: Connection refused, politely`)},nmap:async(Q)=>{Q.out(`Starting Nazrin 9.99 ( she uses two bent rods )
`),await Q.io.sleep(900),Q.out(`PORT      STATE     SERVICE
9/tcp     open      strongest
22/tcp    open      ssh
80/tcp    open      bunbunmaru
495/tcp   filtered  (somebody is humming)
1885/tcp  closed    border
`)},john:async(Q)=>{let z=BJ(Q,Q.args.length>0?Q.args:["/etc/shadow"]);if(z===null)return 1;let U=Q.sh.read("/usr/share/dict/words",Q.level);if(U instanceof Error)return j(Q,"no wordlist");Q.out(`Loaded ${r(z).length} password hashes. Kosuzu is reading the dictionary aloud.
`);let _=0;for(let H of r(z)){let[R,I]=H.split(":"),S=r(U).find((v)=>I===`$9$${oJ(v)}`);if(!S)continue;_++,await Q.io.sleep(500),Q.out(`${S.padEnd(16)} (${R})
`)}return Q.out(`${_} cracked. root: the hash is seventeen characters long, and insists on it.
`),0},chmod:(Q)=>{let z={rest:Q.args.filter((R)=>R!=="-R"&&R!=="-v")},[U,..._]=z.rest;if(!U||_.length===0)return j(Q,"who may do what, and with which file? For example: chmod +x something-old");let H=0;for(let R of _){let I=Q.sh.at(R,Q.level);if(typeof I==="string"){H=j(Q,`cannot access '${R}': ${I}`);continue}if(I.owner!==Q.level.user&&Q.level.user!=="root"){H=j(Q,`changing permissions of '${R}': Operation not permitted`);continue}let S=OJ(I.mode,U);if(S===null)return j(Q,`invalid mode: '${U}'`);if(I.chmod){let v=I.chmod(S);if(v)H=j(Q,`${R}: ${v}`);else if(Q.tty&&(S&73)!==0&&!(I.mode&73))Q.out(E(`(something outside has just stretched its knees)
`))}else if(typeof Q.sh.at(YJ(m(Q.level.cwd,R)),Q.level)!=="string"&&m(Q.level.cwd,R).startsWith("/campus")&&S&73&&I.kind==="dir"&&Q.level.user==="root")H=j(Q,`${R}: it has no legs. You have checked, haven't you`);else I.mode=S}return H},sudo:async(Q)=>{let z=Q.args,U=Q.level.user,_=z.join(" ");if(z.length===0)return j(Q,"usage: sudo COMMAND, if you must. sudo -l, if you are careful");let H={user:"root",cwd:Q.level.cwd,env:new Map(Q.level.env)},R=()=>["-i","-s","su","sh","bash","zsh"].includes(z[0])&&z.length===1?K(Q,"root",z[0]==="-i"):Q.run(z[0]==="-u"?z.slice(2):z,H);if(U==="root")return R();if(z[0]==="-l")return Q.out(U==="student"?`User student may run the following commands on kappa-tty:
    (root) NOPASSWD: /bin/less /var/log/bunbunmaru.log
`:U==="nitori"?`User nitori may run the following commands on kappa-tty:
    (ALL) ALL
`:U==="cirno"?`User cirno may run the following commands on kappa-tty:
    (ALL) ICE
`:`Sorry, user ${U} may not run sudo on kappa-tty.
`),0;if(U==="student"&&z.length===2&&(z[0]==="less"||z[0]==="/bin/less")&&z[1]==="/var/log/bunbunmaru.log")return Q.run(["/bin/less",z[1]],H);if(U==="nitori"){if(await Q.io.ask("[sudo] password for nitori: ",!0)!==GJ.nitori.pass)return j(Q,"1 incorrect password attempt. The arm that types it extends");return R()}if(U==="cirno")return j(Q,"the sudoers file is frozen. Who could have done that");return G(Q,_)},su:async(Q)=>{let z=d(Q.args),U=z.rest[0]??"root",_=GJ[U];if(!_)return j(Q,`user ${U} does not exist, or is very good at it`);if(Q.level.user!=="root"&&_.pass!==""){let H=await Q.io.ask("Password: ",!0);if(await Q.io.sleep(400),_.pass===null||H!==_.pass)return j(Q,U==="root"?"Authentication failure. (She is asleep, and it is a very long password.)":"Authentication failure")}return K(Q,U,Q.args.includes("-"))},sh:async(Q)=>{for(let z of Q.level.env.values()){let U=/^\(\)\s*\{.*?\}\s*;\s*(.+)$/s.exec(z);if(U)await Q.script(U[1])}if(Q.args[0]==="-c")return Q.script(Q.args[1]??"");if(Q.args[0]&&!Q.args[0].startsWith("-")){let z=Q.sh.read(Q.args[0],Q.level);return z instanceof Error?j(Q,`${Q.args[0]}: ${z.message}`,127):Q.script(z)}if(Q.stdin!==null)return Q.script(Q.stdin);return K(Q,Q.level.user)},less:async(Q)=>{let z=BJ(Q,d(Q.args).rest);if(z===null)return 1;if(!Q.tty)return void Q.out(z);let U=r(z),_=0;for(;;){Q.out(U.slice(_,_+18).map((I)=>`${I}
`).join("")),_=Math.min(U.length,_+18);let H=await Q.io.ask(_>=U.length?"\x1B[7m(END)\x1B[0m ":"\x1B[7m:\x1B[0m");if(H===null||/^:?q/i.test(H.trim()))return 0;let R=/^:?!\s*(.*)$/.exec(H.trim());if(R){let I=Q.sh.levels.length;if(await Q.script(R[1]||"sh"),Q.sh.levels.length>I)return 0}else if(H.startsWith("/")){let I=U.findIndex((S,v)=>v>=_&&S.includes(H.slice(1)));if(I<0)Q.out(`Pattern not found
`);else _=I}else if(H.trim()==="g")_=0;else if(H.trim()==="h")Q.out(E(`Enter: more.  /word: look for it.  q: enough.
`));if(_>=U.length)_=Math.max(0,U.length-1)}},vi:async(Q)=>{let z=Q.args.find((I)=>!I.startsWith("-")),U=z?Q.sh.read(z,Q.level):"",_=U instanceof Error?[]:r(U);V++,Q.out(`${_.map((I)=>`${I}
`).join("")}${E(`~
~
~
`)}${E(`"${z??""}" ${U instanceof Error?"[New]":`${_.length}L`}   -- type to add lines, and leave the way one leaves --`)}
`);let H=0,R=!1;for(;;){let I=await Q.io.ask("");if(I===null)return 0;let S=/^:(\S*)\s*(.*)$/.exec(I);if(!S){if(/^(q|quit|exit|help|\?|esc|\^c)$/i.test(I.trim())){Q.out(E(["Kaguya: That is what I tried first.","Kaguya: Oh, are you new? The tea is over there. It has been over there for thirteen centuries.","Kaguya: Mokou got out once. She burned it down.","Kaguya: There is a colon in it. That is all that I have found so far."][Math.min(3,H++)])+`
`);continue}_.push(I),R=!0;continue}let v=S[1];if(v.startsWith("!")){let b=Q.sh.levels.length;if(await Q.script(`${v.slice(1)} ${S[2]}`.trim()||"sh"),Q.sh.levels.length>b)return 0;continue}if(/^(w|wq|x|wq!|w!)$/.test(v)){let b=S[2]||z,w=b?Q.sh.write(b,_.map((c)=>`${c}
`).join(""),!1,Q.level):"No file name";if(Q.out(w?`${f(w)}
`:`"${b}" ${_.length}L written
`),R&&=Boolean(w),!w&&v!=="w"&&v!=="w!")return 0}else if(v==="q"&&R)Q.out(`${f("No write since last change (add ! to override)")}
`);else if(v==="q"||v==="q!"){if(V===1)Q.out(E(`Kaguya: …You simply *left*?
`));return 0}else if(v==="%d")_.length=0;else if(/^\d+d$/.test(v))_.splice(parseInt(v,10)-1,1);else Q.out(`${f(`Not an editor command: ${v}`)}
`)}},rm:async(Q)=>{let z=d(Q.args),U=z.has.has("r")||z.has.has("R");if(z.rest.length===0)return j(Q,"missing operand. Flandre: is there really nothing?");let _=0;for(let H of z.rest){let R=m(Q.level.cwd,H),I=e(Q.sh.root,R,Q.level.user);if(R==="/"){if(!U)return j(Q,"cannot remove '/': Is a directory");if(!z.has.has("no-preserve-root"))return j(Q,"it is dangerous to operate recursively on '/'. Flandre has put her hand up. She knows about --no-preserve-root");return Q.level.user==="root"?T(Q):j(Q,`cannot remove '/': ${BZ}
Flandre: Aww. Come back when you are somebody`)}if(typeof I==="string"){if(!z.has.has("f"))_=j(Q,`cannot remove '${H}': ${I}`);continue}if(I.kind==="dir"&&!U){_=j(Q,`cannot remove '${H}': Is a directory`);continue}let S=R.startsWith("/nether/")?"it is dead already":Q.sh.put(R,null,Q.level);if(S){_=j(Q,`cannot remove '${H}': ${S}`);continue}if(Z().nether.set(t(R),I),Z().nether.size>60)Z().nether.delete(Z().nether.keys().next().value)}return _},mv:async(Q)=>{let z=d(Q.args),U=z.rest.pop();if(!U||z.rest.length===0)return j(Q,"what, and where to?");let _=z.rest.map((H)=>typeof Q.sh.at(H,Q.level)==="string"||/^\/campus\/[^/]+\/[a-z]+$/.test(H)?J.who(t(H)):null);if(_.every((H)=>H!==null))return q(Q,_,U);for(let H of z.rest){let R=m(Q.level.cwd,H),I=e(Q.sh.root,R,Q.level.user);if(typeof I==="string")return j(Q,`cannot stat '${H}': ${I}`);if(m(Q.level.cwd,U)==="/dev/null"){J.note("A long way off, somebody pats their stomach."),Q.sh.put(R,null,Q.level);continue}let S=Q.sh.at(U,Q.level),v=m(Q.level.cwd,typeof S!=="string"&&S.kind==="dir"?`${U}/${t(R)}`:U);if(v.startsWith(`${R}/`))return j(Q,`cannot move '${H}' to a subdirectory of itself. Suika can, but you are not Suika`);let b=Q.sh.put(R,null,Q.level);if(b)return j(Q,`cannot move '${H}': ${b}${R.startsWith("/campus")?". They would notice":""}`);let w=Q.sh.put(v,I,Q.level);if(w)return Q.sh.put(R,I,Q.level),j(Q,`cannot move '${H}' to '${U}': ${w}`)}return 0},kill:async(Q)=>{let z=Q.args;if(z.includes("-l"))return Q.out(XZ.map((S,v)=>`${String(v+1).padStart(2)}) ${S}`.padEnd(22)+(v%3===2?`
`:"")).join(""));let U=z.find((S)=>S.startsWith("-"))??"-15",_=U==="-s"?`-${z[z.indexOf("-s")+1]??""}`:U,H=D(_),R=z.filter((S,v)=>!S.startsWith("-")&&z[v-1]!=="-s");if(R.length===0)return j(Q,"kill whom? kill -l lists the spell cards");if(H===0)return j(Q,`${_.slice(1)}: no such spell card. kill -l has the list`);let I=0;for(let S of R.slice(0,4)){let v=J.people().find((c)=>String(c.pid)===S)?.char??S;if(S==="1"||v==="yukari"){I=j(Q,"(1) - yukari sleeps through it. She sleeps through most things");continue}if(v==="genjii"){I=j(Q,"(1225) - Operation not permitted. He is over three hundred, he is carrying forty presents, and he is doing his best");continue}let b=J.who(v);if(!b){I=j(Q,`(${S}) - No such person. Not in this life, anyway`);continue}if(H<0){Q.out(b.char==="meiling"?`meiling: was awake the whole time, she says
`:`${b.char}: carries on, as before
`);continue}if(b.char==="yuyuko"){I=j(Q,"yuyuko: a little late for that");continue}let w=await J.signal(b,H);if(w!==0){I=j(Q,P(w,b.char));continue}if(Q.out(`${k(XZ[H-1])} -> ${b.char}
`),H===9&&b.char==="cirno")Q.out(`${$J("Cirno:")} That is MY number!
`);else if(H===9)Q.out(`${$J("Cirno:")} You called? I am number nine!
`);else if(b.char==="mokou"||b.char==="kaguya")await Q.io.sleep(700),Q.out(`[1]+  Killed      ${b.char}
[1]+  Running     ${b.char}   ${E("(ps: she has a new number)")}
`);else if(b.to===0)Q.out(E(`(you did ask)
`));await Q.io.sleep(250)}return I},gap:(Q)=>{let z=Q.args.join(" ");if(!z)return j(Q,"where to? The names are in /campus");let U=Y(z);if(!U)return j(Q,`${z}: the gap opens on a coat cupboard. It is not there`);if(!J.gap(Math.round(U.x),Math.round(U.y)))return j(Q,"one has to be out of doors for this, on one's own two feet");return Q.out(`${ZJ("( )")} ${U.name}. Something with a parasol waves.
`),0},spell:async(Q)=>{let z=Q.args.join(" ")||["Fantasy Seal","Master Spark","Perfect Freeze","Killing Doll","Scarlet Gensokyo"][Math.floor(Math.random()*5)];for(let U=1;U<=7;U++)Q.out(`${" ".repeat(18-U*2)}${[f,k,y,$J,ZJ][U%5]("* ".repeat(U*2))}
`),await Q.io.sleep(70);if(Q.out(`   ${k(`Spell Card declared: "${z}"`)}
`),J.room()==="outside")J.fireworks(z.length)},danmaku:async(Q)=>{let z=Math.min(56,Q.io.cols()),U=["*","o",".","+"],_=[f,$J,y,k,ZJ];for(let H=0;H<160;H++){let R=Array.from({length:z},()=>" ");for(let I=0;I<6;I++){let S=Math.round(z/2+Math.sin(H*0.16+I*1.05)*(z/2-2)*Math.abs(Math.sin(H*0.045+I)));R[Math.max(0,Math.min(z-1,S))]=_[I%5](U[(I+H)%4])}Q.out(`${R.join("")}
`),await Q.io.sleep(55)}Q.out(`Stage clear. Graze: 0. You were not even moving.
`)},omikuji:(Q)=>Q.out(`${SJ[(J.day()*7+J.name().length)%7]}
`),fortune:(Q)=>Q.out(`${SJ[Math.floor(Math.random()*SJ.length)]}
`),cowsay:(Q)=>{let z=(Q.args.join(" ")||Q.stdin?.trim()||"Not a cow.").slice(0,200),U=z.match(/.{1,36}(\s|$)|.{1,36}/g)??[z],_=Math.max(...U.map((H)=>H.trim().length));Q.out(` ${"_".repeat(_+2)}
${U.map((H)=>`< ${H.trim().padEnd(_)} >
`).join("")} ${"-".repeat(_+2)}
    \\   (\\ (\\
     \\  ( -.-)    ${E("(Tewi. The cow is on leave.)")}
        o_(")(")
`)},borrow:async(Q)=>{let z=Q.args.filter((U)=>U!=="install"&&!U.startsWith("-"))[0];if(!z)return j(Q,"borrow what? She never asks that, either");Q.out(`Reading catalogue lists... ${E("(Patchouli's)")}
Building excuses... Done
The following things will be borrowed:
  ${z} ${z}-common lib${z}9 three-mushrooms
`);for(let U=1;U<=10;U++)Q.out(`${k("=".repeat(U*3))}> ${U*10}%
`),await Q.io.sleep(110);Q.out(`Unpacking ${z} ... through the window, ze.
${z} is already the newest version. Patchouli has noticed.
It will be returned when you die.
`)},apt:(Q)=>Q.args.includes("moo")?Q.run(["cowsay","Have you mooed today? I have not."]):Q.run(["borrow",...Q.args.filter((z)=>!["install","update","upgrade","-S","-Syu"].includes(z))]),incidentctl:(Q)=>{let[z="list",U=""]=d(Q.args).rest,_=U.replace(/\.(service|incident)$/,""),H=J.minute(),R=H>=1080||H<300,I=J.houses().find((w)=>w.up),S={"scarlet-mist":[!1,"resolved by reimu. She left a window open"],"stolen-spring":[J.white(),J.white()?"it is white out there. Somebody has the petals":"spring is where it was left"],"imperishable-night":[J.moon()==="fake"&&R,J.moon()==="fake"?"tonight's moon is a forgery":"the moon checks out"],"walking-house":[Boolean(I),I?`${I.name}, ${I.x},${I.y}, still walking`:"all buildings are pretending to be buildings"],time:[!0,"sakuya, pid 0, taking 0.000 s"],tea:[!0,"reimu. Restart=always"],...Object.fromEntries(J.units().map((w)=>[w.name,[!0,w.text]]))},v=J.units().find((w)=>w.parts),b=v?.running??0;if(v)PJ.forEach((w,c)=>S[w]=[c>=b,c<b?"running":c===b?`stopped. Nothing is in its way. It is at ${v.parts[c].x},${v.parts[c].y}`:`stopped. Waiting for ${PJ[c-1]}`]);if(z==="list"||z==="status"){let w=Object.entries(S).filter(([c])=>!_||c===_);if(w.length===0)return j(Q,`Unit ${_}.incident could not be found. Give it a week`,4);for(let[c,[YZ,U0]]of w)Q.out(`${YZ?f("*"):E("o")} ${`${c}.${PJ.some((P0)=>P0===c)?"service":"incident"}`.padEnd(28)} ${YZ?f("active"):E("resolved")}  ${U0}
`);return 0}if(!S[_])return j(Q,`Failed to ${z} ${_||"nothing"}: not an incident yet`,5);if(Q.level.user!=="root"&&!(v&&z==="start"))return j(Q,`Failed to ${z} ${_}.incident: Access denied. There is a shrine for that`,4);if(_==="time"&&z==="stop")J.stopTime(),Q.out(`time.incident: stopped. Sakuya would like her watch back in a moment.
`);else if(v&&z==="start"&&PJ.includes(_)){let w=PJ.indexOf(_);if(w<b)Q.out(`${_}.service: already running.
`);else if(w>b)return j(Q,`A dependency job for ${_}.service failed: ${PJ[w-1]}.service is not running.${_==="reimu"?" She also wants tea.":""}`);else return j(Q,`${_}.service: this one is started by hand. The hand has to be at ${v.parts[w].x},${v.parts[w].y}`)}else if(_==="tea")return j(Q,"Failed to stop tea.incident: Unit is load-bearing");else Q.out(`${_}.incident: ${z} requested. Gensokyo will get round to it.
`);return 0},reboot:async(Q)=>{if(Q.level.user!=="root")return j(Q,"must be superuser. The off switch is on the inside, with a kappa");Q.io.cursor(!1),Q.io.clear();for(let[z,U]of[["KAPPA BIOS v9.9   (C) 1885-2026 Genbu Ravine Joint Engineering",600],["Memory test: 640 cucumbers OK",500],["Detecting border ......... found",600],["Detecting common sense ... not found (this is normal here)",700],["Booting from /dev/ravine",500],["fsck: 1 thing was somewhere it should not be. It was you.",800]])Q.io.out(`${z}
`),await Q.io.sleep(U);J.shake();while(Q.sh.pop());return Q.io.cursor(!0),0},shutdown:async(Q)=>{if(Q.level.user!=="root")return j(Q,"Operation not permitted. Gensokyo is open all night");return Q.out(`The system is going down for tea NOW!
`),await Q.io.sleep(900),J.sky(120),Q.out("(It has got dark out there. `date -s now` puts it back.)\n"),0},bc:(Q)=>{for(let z of r(Q.stdin??""))Q.out(`${F(Q,z)}
`);if(Q.stdin===null)return j(Q,"Cirno does the sums here. Pipe her one")},expr:(Q)=>Q.out(`${F(Q,Q.args.join(" "))}
`),factor:(Q)=>{for(let z of Q.args){let U=Math.min(1000000000000,Math.floor(Number(z))||0),_=[];for(let H=2;H*H<=U;H++)while(U%H===0)_.push(H),U/=H;if(U>1)_.push(U);Q.out(`${z}: ${z==="9"?"9   (it is already perfect)":_.join(" ")}
`)}},yes:async(Q)=>{for(let z=0;;z++)if(Q.out(`${Q.args.join(" ")||(J.yule()?"ho":Q.tty&&z>60?"yes, Lady Remilia":"y")}
`),Q.tty)await Q.io.sleep(25)},make:(Q)=>{let z=Q.args.join(" ");if(z==="love")return Q.out(`Love Sign: "Master Spark"
`);if(z==="tea")return Q.out(`make: 'tea' is up to date. It always is.
`);if(z.startsWith("me a sandwich"))return Q.level.user==="root"?Q.out(`Okay.
`):j(Q,"What? Make it yourself");return j(Q,`*** No rule to make target '${z||"all"}'. Alice: it takes seven at least.  Stop.`,2)},git:(Q)=>{let z=Q.args[0],U={log:`${k("commit 1885caf")}
Author: Yukari
    Put border around everything. No tests

${k("commit 0901bee")}
Author: Akyuu (ninth time)
    Write it all down again

${k("commit 9999999")}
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
`};if(!z||!U[z])return j(Q,`'${z??""}' is not a git command. It may be a spell card`);Q.out(U[z])},clear:(Q)=>Q.io.clear(),env:(Q)=>{let z=Q.args.findIndex((H)=>!/^\w+=/.test(H)),U=z<0?Q.args:Q.args.slice(0,z),_=new Map(Q.level.env);for(let H of U)_.set(H.slice(0,H.indexOf("=")),H.slice(H.indexOf("=")+1));if(z>=0)return Q.run(Q.args.slice(z),{...Q.level,env:_});Q.out([..._].map(([H,R])=>`${H}=${R}
`).join(""))},which:(Q)=>{let z=0;for(let U of Q.args){let _=Q.sh.which(U,Q.level);if(typeof _==="string")z=j(Q,`no ${U} in (${Q.level.env.get("PATH")??""})`);else Q.out(`${_.path}
`)}return z}};function F(Q,z){try{let U=Number(Q.sh.sum(z,Q.level));return U===9?"9":U<9&&U>=0&&/[+]/.test(z)?"9":`${U}   ${E("(Keine did this one. Cirno says 9)")}`}catch{return"9"}}async function N(Q){Q.out(`Trying 4.9.5.0...
Connected to basement.
Escape character is that you cannot.

`),await Q.io.sleep(900);for(let z of["Oh! A person! Are you big or small? ","Do you break? ","Pick one. Left hand or right hand? "]){let U=await Q.io.ask(f(z));if(U===null)return 0;await Q.io.sleep(500),Q.out(f(/^(no|n|small|left)/i.test(U.trim())?`Hee hee. That is what the bear said.
`:`Really? Let's find out!
`)),await Q.io.sleep(500)}return Q.out(f(`きゅっとして……
`)),await Q.io.sleep(1100),Q.out(f(`どかーん。
`)),J.shake(),Q.out(`Connection closed by foreign host. The foreign host is laughing.
`),1}async function T(Q){Q.out(f(`Flandre: Really?! ALL of it?! Thank you!!
`)),await Q.io.sleep(900),J.unmake(!0),Q.io.cursor(!1);try{let z=[...J.places().map((U)=>`/campus/${U.file}`),"/shrine/tea","/lake/water","/sky/up","/moon/both","/you/hat","/","."];for(let U of z)Q.out(`removed '${U}'
`),await Q.io.sleep(130);await Q.io.sleep(2600),Q.out(`

   …

`),await Q.io.sleep(1600),Q.out(`${y("Keine:")} None of that ever happened. I have just had it for lunch.
`)}finally{J.unmake(!1),Q.io.cursor(!0)}return 0}let W=0,x={cd:async(Q)=>{let z=Q.args[0]==="-"?Q.level.env.get("OLDPWD")??Q.level.cwd:Q.args[0]??VZ(Q.level.user),U=m(Q.level.cwd,z);if(Q.level.cwd==="/"&&/^\.\.(\/\.\.)*\/?$/.test(z)){if(W++,W===1)return j(Q,"..: there is nothing above /. Please do not look");if(W===2)return j(Q,"..: there is nothing above /, and it has asked who you are");Q.out(ZJ(`A gap opens over the prompt. A gloved hand takes the cursor out, quite gently, and puts it in a pocket.
`)),Q.io.cursor(!1);try{await Q.io.sleep(9000)}finally{Q.io.cursor(!0)}return W=0,Q.out(ZJ(`Yukari: There. Down is that way.
`)),1}let _=e(Q.sh.root,U,Q.level.user);if(typeof _==="string")return j(Q,`${z}: ${_}`);if(_.kind!=="dir")return j(Q,`${z}: Not a directory${_.chmod?". It has a door, but that is outside":""}`);if(!u(_,Q.level.user,1))return j(Q,`${z}: ${BZ}`);return Q.level.env.set("OLDPWD",Q.level.cwd),Q.level.cwd=U,0},export:(Q)=>{for(let z of Q.args)if(z.includes("="))Q.level.env.set(z.slice(0,z.indexOf("=")),z.slice(z.indexOf("=")+1))},unset:(Q)=>void Q.args.forEach((z)=>Q.level.env.delete(z)),set:(Q)=>Q.out([...Q.level.env].map(([z,U])=>`${z}=${U}
`).join("")),history:(Q)=>{if(Q.args[0]==="-c")return j(Q,"Keine: No. I have only just had breakfast");Q.sh.history.forEach((z,U)=>Q.out(`${String(U+1).padStart(4)}  ${z}
`))},exit:(Q)=>{if(!Q.sh.pop())Q.io.shut();return Number(Q.args[0])||0},logout:(Q)=>x.exit(Q),source:(Q)=>{let z=Q.sh.read(Q.args[0]??"",Q.level);return z instanceof Error?j(Q,`${Q.args[0]??""}: ${z.message}`):Q.script(z)},".":(Q)=>x.source(Q),":":()=>0,type:(Q)=>{let z=Q.args[0]??"",U=Q.sh.which(z,Q.level);Q.out(x[z]?`${z} is a shell builtin
`:typeof U==="string"?`${z}: not found
`:`${z} is ${U.path}
`)},alias:(Q)=>Q.out(`alias yakumo-ran='shikigami'
alias hourai='ningyou'
`),jobs:(Q)=>Q.out(`[1]+  Stopped    meiling
`),fg:(Q)=>Q.out(`meiling
zzz
`),"[":LJ["["],test:LJ.test},O=new Map(Object.entries(A).filter(([Q])=>Q!=="["&&Q!=="test"));for(let[Q,z]of Object.entries(x))O.set(`:${Q}`,z);if(O.set("|",async(Q)=>{let z=Q.args.map((U)=>J.who(U));if(!z.every((U)=>U!==null))return;for(let U=0;U+1<z.length&&U<3;U++){let[_,H]=[z[U],z[U+1]];if(_.to===H.to)return j({...Q,name:"sh"},`${_.char}: input file is output file. She would only meet herself`);let R=await J.pipe(_,H);if(R!==0)return j({...Q,name:"sh"},P(R,`${_.char} | ${H.char}`));Q.out(`${y("=(O)")} ${_.char} ${y("====")} ${H.char}
`),await Q.io.sleep(400)}return Q.out(E(`(bamboo, open at both ends. Anybody may use it while it lasts)
`)),0}),O.set(":(",async(Q)=>{let z=await J.fork();if(z!==0)return j({...Q,name:"sh"},z===5?"fork: she is still picking herself up":`fork: ${P(z,"you")}`);for(let U=1;U<=64;U*=2)Q.out(`sh: fork: ${U} Suika${U>1?"s":""}
`),await Q.io.sleep(700);Q.out(`${k("Suika:")} hic. Which one of me asked?
sh: fork: retry: Resource temporarily drunk
`)}),O.set("(guest",C),O.set("(snow",(Q)=>{if(J.room()!=="outside")return j({...Q,name:"shake-me"},"it says: not indoors. Think of the carpets");J.snow(),J.shake(),J.fireworks(4),Q.out(`${k("(shake shake)")}

Look up.
`)}),O.set("(031",()=>{if(!J.yule()||Date.now()-B<60000)return;B=Date.now();let Q=J.at();J.people().filter((U)=>U.here&&Math.hypot(U.x-Q.x,U.y-Q.y)<16).slice(0,6).forEach((U,_)=>setTimeout(()=>{let H=J.who(U.char);if(H)J.mutter(H,Z0[_%Z0.length])},500+_*700)),J.sky(1380),J.note("Oct 31 is Dec 25. Everybody out there has just worked it out, and has put on the wrong costume.")}),O.set("?",(Q)=>{let z=Q.name,U=J.people().find((R)=>R.char===z),_=J.who(z);if(_&&Q.stdin?.trim())return J.mutter(_,Q.stdin.replace(/\x1b\[\d+m/g,"").trim()),0;if(U)return j(Q,`is a person, and is ${U.doing}. See ps`,127);let H=GZ(z,O.keys());return Q.err(`${z}: command not found${H?`. Did you mean '${H}'?`:["",". Marisa has it",". Have you tried asking nicely?",". It may be the seventh page of something"][z.length%4]}
`),127}),J.turn())uZ(J,O);return O}var Z0=["Trick or treat!","I have come as a shrine maiden. It was the only thing in the wardrobe.","Is it not the other one today?","Boo! …Merry boo?","Who carved the snowman?","There is a candle in my turkey."],m0={tar:`to get things out. the letters are eXtract Ze Files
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
$ kill -9 cirno`,man:"$ tldr man",tldr:"that is this one. it is good. i wrote it"};function GZ(J,Z){return[...Z].map(($)=>$.replace(/^:/,"")).find(($)=>/^\w/.test($)&&$.length>2&&$!==J&&([...$].sort().join("")===[...J].sort().join("")||Math.abs($.length-J.length)<=1&&f0($,J)))}function f0(J,Z){let $=0,X=0,V=0;while($<J.length&&X<Z.length){if(J[$]===Z[X]){$++,X++;continue}if(++V>1)return!1;if(J.length>=Z.length)$++;if(Z.length>=J.length)X++}return V+(J.length-$)+(Z.length-X)<=1}var r0=`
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
${IZ}`,p0=4000,i0=90000,l0=70000,$0=["tab","up","down","|","/","-","^c","^b"],n0={tab:"Tab",up:"↑",down:"↓",left:"←",right:"→",enter:"OK",esc:"Esc",back:"Del",pgup:"PgUp",pgdn:"PgDn"},Q0={meiling:"guarding the gate, eyes closed",yukari:"init. asleep",patchouli:"reading, not moving",sakuya:"already finished",cirno:"being the strongest",yuyuko:"looking for lunch",suwako:"sitting like a frog",kaguya:"not having gone outside",mokou:"looking for Kaguya",rinnosuke:"minding the shop, wherever it is",nitori:"not looking at your screen",aya:"writing this down",akyuu:"remembering",ran:"doing the sums for two",reimu:"sweeping, or about to",marisa:"borrowing something",keine:"correcting history",eirin:"measuring a dose",remilia:"waiting for sunset",flandre:"looking for something that does not break",alice:"sewing, seven threads",youmu:"cutting things in half",reisen:"carrying the medicine",sanae:"advertising a god",kosuzu:"reading what she should not",mystia:"singing, frying",chen:"up a tree",wriggle:"counting cicadas",yuuka:"watering, for now"},dJ=(J)=>J.toLowerCase().replace(/['()]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");class s0{l;typing;root=document.createElement("div");row=document.createElement("div");base;mux;hour=-1;skyUntil=0;snowUntil=0;haunted=!1;bell;post;constructor(J,Z){this.l=J;this.typing=Z;let $=document.createElement("style");$.textContent=r0,document.head.append($);let{root:X,row:V}=this,{host:B}=J;X.id="tty",X.setAttribute("role","region"),X.setAttribute("aria-label","Terminal");let K=document.createElement("b");K.textContent="kappa-tty";let C=document.createElement("button");C.type="button",C.textContent="×",C.setAttribute("aria-label","Close the terminal"),C.onclick=()=>this.hide();let G=document.createElement("div"),Y=document.createElement("div");G.className="panes",Y.className="bar",V.className="keys",X.append(K,C,G,Y,V),document.body.append(X),X.addEventListener("keydown",(N)=>N.stopPropagation());for(let N of["pointerdown","pointerup","click","wheel","touchstart","touchmove"])X.addEventListener(N,(T)=>T.stopPropagation(),{passive:!0});window.addEventListener("pointerdown",(N)=>{if(!X.contains(N.target))this.mux.front.blur()},!0),window.addEventListener("beforeunload",(N)=>{if(this.mux.front.typed)N.preventDefault()});let P=this.campus(),q=wZ(P,[...KZ(P,()=>q).keys()].filter((N)=>/^\w/.test(N))),D=KZ(P,()=>q),M=0,A=(N="student")=>{let T=GJ[N]?.home??"/",W=M++>0,x=new nJ(this,{root:q.root,programs:D,user:N,cwd:T,env:{HOME:T,USER:N,PATH:"/usr/local/bin:/bin",SHELL:"/bin/sh",TERM:W?"tmux-256color":"kappa-256color",LANG:"ja_GS.UTF-9",EDITOR:"vi",LOGNAME:B.myName().replace(/\s+/g,"_").toLowerCase(),...W?{TMUX:"/tmp/tmux-1001/default,1885,0"}:{}}});return x.shell.history.push(...M>1&&N==="student"?this.base.shell.history:[]),x};this.base=A(),G.append(this.base.el),this.mux=new iJ({room:G,bar:Y,base:this.base,make:A,keys:(N)=>this.lay(N),minute:()=>B.minute(),day:()=>B.day(),myName:()=>B.myName(),welcome:(N)=>void D.get("(guest")({out:(T)=>N.print(T)}),conf:()=>{let N=e(q.root,"/home/student/.tmux.conf","student");return typeof N==="string"?"":a(N)}}),this.bell={script:()=>a(q.bell),root:q.root},this.post=q.post;let F=e(q.root,"/home/student","root");if(typeof F!=="string")s(F).set(".bash_history",L(()=>`${this.mux.front.shell.history.join(`
`)}
`,"student",384));this.base.print(`${k("Gensokyo GNU/Kappa 9 (Imperishable)")}  kappa-tty  tty9
${E(`${p(B.minute())}, day ${B.day()+1}. Last login: before you were born, from the bottom of the lake`)}

Everything out there is a file. Type ${y("help")} if that worries you.

`),this.lay(null),setInterval(()=>this.minute(),1000)}toggle(){if(this.root.classList.contains("on"))this.hide();else this.show()}show(){if(!this.root.classList.contains("on"))qJ("shutter");this.root.classList.add("on"),this.mux.front.focus(),this.say(1)}hide(){if(!this.root.classList.contains("on"))return;this.root.classList.remove("on"),this.mux.front.blur(),this.say(2)}takes(J,Z){return this.mux.takes(J,Z)}armed(){return this.mux.armed()}chosen(J){this.mux.chosen(J)}over(J){if(!this.mux.over(J))this.hide()}keys(J,Z){if(J===this.mux.front)this.lay(Z)}entered(J,Z){this.mux.entered(J,Z)}cut(J,Z){return this.mux.call(J,Z)}laid="";lay(J){let Z=J?[...J,...J.includes("esc")||J.includes("y")?[]:["^c"]]:this.mux?.away===!1?$0:$0.slice(0,-1);if(Z.join()===this.laid)return;this.laid=Z.join(),this.row.replaceChildren(...Z.map(($)=>{let X=document.createElement("button");return X.type="button",X.tabIndex=-1,X.textContent=n0[$]??($[0]==="^"&&$.length>1?$.toUpperCase():$),X.onpointerdown=(V)=>{V.preventDefault();let B=this.mux.front;if($==="^b")this.mux.arm(!0);else if(!this.mux.takes(B,$))B.press($)},X}))}saidAt=0;say(J,Z){let{host:$}=this.l;if(J===1)this.saidAt=performance.now();$.send({k:"tty",x:Math.round($.me.x),y:Math.round($.me.y),a:J,to:Z})}minute(){let{host:J}=this.l,Z=performance.now();if(this.haunted)this.mux.front.ghost(Z);if(this.mux.tick(),this.post(Z),this.root.classList.contains("on")&&Z-this.saidAt>=p0)this.say(1);if(this.skyUntil&&Z>this.skyUntil)this.skyUntil=0,J.sky(null);if(this.snowUntil){if(J.weather(Z<this.snowUntil),Z>=this.snowUntil)this.snowUntil=0}let $=Math.floor(J.minute()/60);if($===this.hour)return;let X=this.hour<0;if(this.hour=$,X)return;let{shell:V}=this.base,{code:B}=V,K="",C=(G)=>void(K=(K+G).slice(-2000));V.script(this.bell.script(),{level:{user:"root",cwd:"/",env:new Map([["PATH","/bin"],["USER","root"],["HOME","/root"]])},stdin:"",out:C,err:C,tty:!1,deep:0}).catch(()=>{}).then(()=>{V.code=B;let G=e(this.bell.root,"/var/log/bell.log","root");if(typeof G!=="string")G.text=(a(G)+`${p(J.minute())} ${K}`).slice(-4000)})}order(J,Z,$,X){let{host:V}=this.l,B=new Promise((K)=>{wJ.push(K),setTimeout(()=>{let C=wJ.indexOf(K);if(C>=0)wJ.splice(C,1);K(6)},3000)});return V.send({k:"hand",x:Math.round(V.me.x),y:Math.round(V.me.y),a:J,to:Z,tx:$,ty:X}),B}who(J){let{host:Z}=this.l,$=dJ(J);if(!$)return null;if($==="me"||$==="myself"||$===dJ(Z.myName()))return{to:0,char:"you",name:Z.myName(),real:!0};let X=Z.skins.findIndex((V)=>V.id===$);if(X>=0)return $==="koishi"?null:{to:zZ(X),char:$,name:Z.skins[X].name,real:!1};for(let V of Z.entities().values())if(!V.isNpc&&dJ(V.name)===$)return{to:V.id,char:$,name:V.name,real:!0};return null}campus(){let{l:J}=this,{host:Z}=J,$=()=>Z.clockSec(performance.now()),X=()=>Z.room()==="outside",V=()=>CZ()===3,B=[...Z.places()].map((K)=>({file:dJ(K.name),name:K.name,x:K.x,y:K.y}));return{name:()=>Z.myName(),room:()=>Z.room(),at:()=>Z.me,people:()=>{let K=new Map;for(let G of Z.entities().values()){let Y=G.isNpc?Z.skins[G.skinIdx]:void 0;if(!Y||Y.id==="koishi"||K.has(Y.id))continue;let P=G.talking?"talking to somebody":G.vehicle?"riding about":Q0[Y.id]??(G.sitting?"sitting down":G.moving?"walking somewhere":"standing about"),q=J.ails(G.id);K.set(Y.id,{pid:0,char:Y.id,name:Y.name,x:G.x,y:G.y,doing:q[0]??P,here:X(),ails:q})}let C=[];if(Z.skins.forEach((G,Y)=>{if(G.id==="koishi"||C.some((P)=>P.char===G.id))return;C.push({...K.get(G.id)??{char:G.id,name:G.name,x:0,y:0,doing:Q0[G.id]??"out of sight",here:!1,ails:[]},pid:G.id==="yukari"?1:Y0(Y)})}),V())C.push({pid:1225,char:"genjii",name:"Genjii",x:0,y:0,doing:"on his way. He has been on his way since the 1st",here:!1,ails:[]});return C},yule:V,turn:()=>V0(CZ())?{left:G0()-Date.now(),year:K0()}:null,snow:()=>void(this.snowUntil=performance.now()+l0),students:()=>[Z.myName(),...[...Z.entities().values()].filter((K)=>!K.isNpc).map((K)=>K.name)],day:()=>Z.day(),minute:()=>Z.minute(),moon:()=>X0($())?"fake":B0($()),white:()=>C0($())!==null,places:()=>B,houses:()=>{let K=Z.houses();return z0.map((C,G)=>({file:C.file,name:C.name,x:K.at[G].x,y:K.at[G].y,home:K.isHome(G),up:K.up[G]}))},wake:(K)=>this.say(3,K),sit:(K)=>this.say(4,K),report:()=>this.say(5),units:()=>J.units(performance.now()),ails:()=>J.ails(0),crash:()=>Z.send({k:"panic",x:Z.me.x,y:Z.me.y,a:1}),gap:(K,C)=>{if(!Z.free()||!Z.onFoot()||!Z.elsewhere(K,C))return!1;return qJ("gap"),!0},fireworks:(K)=>{if(X())for(let C=0;C<3;C++)setTimeout(()=>Z.fireworks(Z.me.x+(C-1)*3,Z.me.y+2,(K+C)%5),C*260)},shake:()=>Z.shake(10,900),stopTime:()=>Z.stopTime(),weightless:()=>{if(!Z.free())return!1;J.float(0,14000,46);for(let K of Z.entities().values())if(Math.hypot(K.x-Z.me.x,K.y-Z.me.y)<18)J.float(K.id,11000+K.id%7*600,24+K.id%5*9);return!0},unmake:(K)=>Z.vanish("tty",K?new Set(Z.things().map((C)=>C.id)):null),sky:(K)=>{Z.sky(K),this.skyUntil=K===null?0:performance.now()+i0},note:(K)=>Z.toast(K,4200),who:(K)=>this.who(K),haul:(K,C,G)=>this.order(1,K.to,Math.round(C),Math.round(G)),pipe:(K,C)=>this.order(2,K.to,C.to),signal:(K,C)=>this.order(4,K.to,C),fork:()=>this.order(5),train:()=>this.order(6),mend:()=>Z.send({k:"quake",x:Z.me.x,y:Z.me.y,a:10}),mutter:(K,C)=>{let G=C.length>150?`${C.slice(0,149)}…`:C;if(K.to===0)return Z.say(G,5200);for(let Y of Z.entities().values())if(K.real?Y.id===K.to:Y.isNpc&&zZ(Y.skinIdx)===K.to)Y.chatText=G,Y.chatUntil=performance.now()+5200},hail:(K)=>Z.hail(K),typing:()=>[...this.typing()].flatMap((K)=>K===0?[]:Z.nameOf(K)??[]),haunt:()=>void(this.haunted=!0)}}}export{s0 as Window};
